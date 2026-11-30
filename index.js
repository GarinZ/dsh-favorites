/**
 * dsh-favorites — Host half.
 *
 * Stores a small, structured JSON collection of saved assistant answers and
 * selected passages. The browser half is a global favorites page plus the two
 * entry points the user asked for: the star on a finalized assistant message
 * and the floating star on a text selection.
 *
 * No session events are written, no model prompt is injected, and no tool is
 * registered. The only integration with a conversation is reading its log
 * through SessionQuery when a favorite is created.
 */
import { randomBytes } from 'node:crypto'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { basename, dirname, join } from 'node:path'
import { homedir } from 'node:os'

export const name = '@garinz/dsh-favorites'
export const inject = ['webServer', 'sessionQuery']

const DSH_HOME = process.env.DSH_HOME || join(homedir(), '.dsh')
const DB_FILE = join(DSH_HOME, 'storages', 'dsh-favorites', 'items.json')
const MAX_TEXT = 200_000
const MAX_QUOTE = 20_000
const MAX_ITEMS = 2_000

let writeQueue = Promise.resolve()

class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

function httpError(status, message) {
  return new HttpError(status, message)
}

function safeString(value, max = 500) {
  return typeof value === 'string' ? value.slice(0, max) : ''
}

function safeTags(value) {
  if (!Array.isArray(value)) return []
  const seen = new Set()
  const tags = []
  for (const raw of value) {
    const tag = safeString(raw, 32).trim()
    if (!tag) continue
    const key = tag.toLocaleLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    tags.push(tag)
    if (tags.length >= 12) break
  }
  return tags
}

function isFiniteInt(value) {
  return typeof value === 'number' && Number.isFinite(value) && Number.isInteger(value) && value >= 0
}

async function readDbFile() {
  let raw
  try {
    raw = await readFile(DB_FILE, 'utf8')
  } catch (error) {
    if (error && error.code === 'ENOENT') return { version: 1, items: [] }
    throw error
  }
  try {
    const parsed = JSON.parse(raw)
    const items = Array.isArray(parsed?.items) ? parsed.items.filter(isStoredItem) : []
    return { version: 1, items }
  } catch (error) {
    // Keep the unreadable file instead of silently overwriting it. The next
    // successful write starts a fresh collection; the backup remains for
    // manual recovery.
    try {
      await rename(DB_FILE, DB_FILE + '.broken-' + Date.now())
    } catch { /* best effort */ }
    console.error('[dsh-favorites] items.json was not valid JSON; backed it up and started empty', error)
    return { version: 1, items: [] }
  }
}

function isStoredItem(item) {
  return Boolean(item)
    && typeof item.id === 'string'
    && typeof item.sessionId === 'string'
    && (item.kind === 'message' || item.kind === 'quote')
    && typeof item.markdown === 'string'
}

async function loadDb() {
  try { await writeQueue } catch { /* an earlier write failure is reported to its caller */ }
  return readDbFile()
}

async function saveDb(db) {
  await mkdir(dirname(DB_FILE), { recursive: true })
  const tmp = DB_FILE + '.tmp-' + process.pid + '-' + Date.now() + '-' + randomBytes(3).toString('hex')
  await writeFile(tmp, JSON.stringify(db, null, 2), 'utf8')
  await rename(tmp, DB_FILE)
}

/** Serialize every mutation so two clicks cannot overwrite each other's item. */
function mutate(fn) {
  const run = writeQueue.then(async () => {
    const db = await readDbFile()
    const result = await fn(db)
    if (db.items.length > MAX_ITEMS) db.items = db.items.slice(0, MAX_ITEMS)
    await saveDb(db)
    return result
  })
  writeQueue = run.then(() => undefined, () => undefined)
  return run
}

function json(res, status, data) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(data))
}

async function readBody(req) {
  let out = ''
  for await (const chunk of req) {
    out += typeof chunk === 'string' ? chunk : Buffer.from(chunk).toString('utf8')
    if (out.length > 1_000_000) throw httpError(413, 'request body too large')
  }
  return out
}

async function readJsonBody(req) {
  const raw = (await readBody(req)).trim()
  if (!raw) return {}
  try {
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('not an object')
    return parsed
  } catch {
    throw httpError(400, 'invalid JSON body')
  }
}

function assistantText(content) {
  if (!Array.isArray(content)) return ''
  return content
    .filter(block => block && block.type === 'text' && typeof block.text === 'string')
    .map(block => block.text)
    .join('\n\n')
    .trim()
}

function makeTitle(text) {
  const lines = String(text || '').split(/\r?\n/)
  let first = ''
  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed) continue
    if (trimmed.startsWith('```')) continue
    first = trimmed
    break
  }
  const plain = first
    .replace(/^#{1,6}\s+/, '')
    .replace(/^>\s?/, '')
    .replace(/^[-*+]\s+/, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[`*_~]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  const title = plain || '收藏'
  return title.length > 80 ? title.slice(0, 79) + '…' : title
}

function normalizeForMatch(text) {
  return String(text || '').replace(/\s+/g, '')
}

function assistantEvents(events) {
  return events.filter(event => event && event.type === 'assistant/message' && event.data && event.data.message)
}

function finalAssistantEvent(events, turn) {
  let found
  for (const event of assistantEvents(events)) {
    if (turn === undefined || event.data.turn === turn) found = event
  }
  return found
}

function findQuoteEvent(events, turn, quote) {
  const candidates = assistantEvents(events).filter(event => turn === undefined || event.data.turn === turn)
  const needle = normalizeForMatch(quote)
  if (needle) {
    for (const event of candidates) {
      if (normalizeForMatch(assistantText(event.data.message.content)).includes(needle)) return event
    }
  }
  return finalAssistantEvent(events, turn)
}

async function readSessionProjection(ctx, sessionId) {
  let title = ''
  let cwd = ''
  try {
    const snapshot = await ctx.sessionQuery.readTitleSnapshot(sessionId)
    title = safeString(snapshot?.title?.title, 300)
    cwd = safeString(snapshot?.session?.cwd, 1_000)
  } catch {
    // A title is optional metadata; the message log is the source of truth.
  }
  return { title, cwd }
}

async function buildFavorite(ctx, body) {
  const origin = body.origin === 'quote' ? 'quote' : 'star'
  const sessionId = safeString(body.sessionId, 300).trim()
  if (!sessionId) throw httpError(400, '缺少 sessionId')

  let snapshot
  try {
    snapshot = await ctx.sessionQuery.readSession(sessionId)
  } catch (error) {
    throw httpError(404, '找不到会话：' + (error && error.message ? error.message : String(error)))
  }
  const events = Array.isArray(snapshot.events) ? snapshot.events : []
  const { title: sessionTitle, cwd } = await readSessionProjection(ctx, sessionId)

  let event
  let messageId = ''
  let seq = null
  let turn = null
  let step = null
  let markdown = ''
  let quote = ''

  if (origin === 'star') {
    messageId = safeString(body.messageId, 300).trim()
    if (!messageId) throw httpError(400, '缺少 messageId')
    event = assistantEvents(events).find(candidate => candidate.data.message.id === messageId)
    if (!event) throw httpError(404, '找不到这条回答的消息记录')
    const final = finalAssistantEvent(events, event.data.turn)
    if (!final || final.data.message.id !== messageId) {
      throw httpError(409, '只能收藏一轮对话里最终返回的那条回答')
    }
    markdown = assistantText(event.data.message.content)
    if (!markdown) throw httpError(422, '这条回答没有可收藏的文本内容')
  } else {
    quote = safeString(body.quote, MAX_QUOTE).trim()
    if (!quote) throw httpError(400, '划选内容为空')
    const askedTurn = isFiniteInt(body.turn) ? body.turn : undefined
    event = findQuoteEvent(events, askedTurn, quote)
    markdown = quote
  }

  if (event) {
    if (!messageId) messageId = safeString(event.data?.message?.id, 300)
    seq = isFiniteInt(event.seq) ? event.seq : null
    turn = isFiniteInt(event.data?.turn) ? event.data.turn : null
    step = isFiniteInt(event.data?.step) ? event.data.step : null
  }

  markdown = markdown.slice(0, MAX_TEXT).trim()
  if (!markdown) throw httpError(422, '没有可收藏的内容')

  const now = new Date().toISOString()
  const item = {
    id: 'fav_' + Date.now().toString(36) + '_' + randomBytes(5).toString('hex'),
    version: 1,
    kind: origin === 'star' ? 'message' : 'quote',
    sessionId,
    sessionTitle: sessionTitle || sessionId.slice(0, 8),
    cwd,
    project: cwd ? basename(cwd) : '未知项目',
    messageId: messageId || null,
    seq,
    turn,
    step,
    role: 'assistant',
    origin,
    title: makeTitle(markdown),
    markdown,
    quote: origin === 'quote' ? quote : null,
    flowKey: safeString(body.flowKey, 500) || null,
    tags: safeTags(body.tags),
    note: safeString(body.note, 4000),
    createdAt: now,
    messageTime: event && isFiniteInt(event.time) ? event.time : null,
    archived: false,
    archivedAt: null,
  }

  return mutate(db => {
    // A star is one durable message: clicking it again must not create a
    // second card. Keep the user's tags/note/archive state on refresh.
    if (origin === 'star' && messageId) {
      const existing = db.items.find(candidate =>
        candidate.kind === 'message'
        && candidate.sessionId === sessionId
        && candidate.messageId === messageId)
      if (existing) {
        Object.assign(existing, {
          sessionTitle: item.sessionTitle,
          cwd: item.cwd,
          project: item.project,
          seq: item.seq,
          turn: item.turn,
          step: item.step,
          title: item.title,
          markdown: item.markdown,
          messageTime: item.messageTime,
        })
        return { ok: true, item: existing, existed: true }
      }
    }
    if (origin === 'quote') {
      const existing = db.items.find(candidate =>
        candidate.kind === 'quote'
        && candidate.sessionId === sessionId
        && candidate.quote === quote
        && candidate.flowKey === item.flowKey)
      if (existing) return { ok: true, item: existing, existed: true }
    }
    db.items.unshift(item)
    return { ok: true, item, existed: false }
  })
}

async function updateFavorite(body) {
  const id = safeString(body.id, 300).trim()
  if (!id) throw httpError(400, '缺少 id')
  return mutate(db => {
    const item = db.items.find(candidate => candidate.id === id)
    if (!item) throw httpError(404, '收藏不存在')
    if (Array.isArray(body.tags)) item.tags = safeTags(body.tags)
    if (typeof body.note === 'string') item.note = body.note.slice(0, 4000)
    if (typeof body.title === 'string' && body.title.trim()) item.title = body.title.trim().slice(0, 120)
    if (typeof body.archived === 'boolean') {
      item.archived = body.archived
      item.archivedAt = body.archived ? (item.archivedAt || new Date().toISOString()) : null
    }
    return { ok: true, item }
  })
}

async function removeFavorite(body) {
  const id = safeString(body.id, 300).trim()
  if (!id) throw httpError(400, '缺少 id')
  return mutate(db => {
    const index = db.items.findIndex(candidate => candidate.id === id)
    if (index === -1) throw httpError(404, '收藏不存在')
    db.items.splice(index, 1)
    return { ok: true }
  })
}

function route(handler) {
  return async (req, res, peer) => {
    try {
      // DSH >= 0.2.3 authenticates every webServer route by default and passes
      // the admitted Peer as the last handler argument. Check the principal as
      // well, so the routes stay owner-only even if a host or future release
      // ever relaxes the route policy.
      if (!peer || peer.principal?.kind !== 'owner') {
        throw httpError(403, '仅允许本机所有者访问收藏夹')
      }
      const data = await handler(req, res)
      json(res, 200, data)
    } catch (error) {
      const status = error instanceof HttpError ? error.status : 500
      if (status >= 500) console.error('[dsh-favorites] request failed', error)
      json(res, status, { ok: false, error: error && error.message ? error.message : String(error) })
    }
  }
}

export function apply(ctx) {
  const routes = [
    {
      kind: 'exact',
      auth: 'required',
      path: '/api/favorites/list',
      handler: route(async () => {
        const db = await loadDb()
        return { ok: true, items: db.items.slice().sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))) }
      }),
    },
    {
      kind: 'exact',
      auth: 'required',
      path: '/api/favorites/add',
      handler: route(async req => buildFavorite(ctx, await readJsonBody(req))),
    },
    {
      kind: 'exact',
      auth: 'required',
      path: '/api/favorites/update',
      handler: route(async req => updateFavorite(await readJsonBody(req))),
    },
    {
      kind: 'exact',
      auth: 'required',
      path: '/api/favorites/remove',
      handler: route(async req => removeFavorite(await readJsonBody(req))),
    },
    {
      kind: 'exact',
      auth: 'required',
      path: '/api/favorites/health',
      handler: route(async () => {
        const db = await loadDb()
        return { ok: true, count: db.items.length, file: DB_FILE }
      }),
    },
  ]
  const disposers = routes.map(entry => ctx.webServer.register(entry))
  ctx.effect(() => () => {
    for (const dispose of disposers) {
      try { dispose() } catch { /* ignore */ }
    }
  }, 'dsh-favorites: HTTP routes')
}
