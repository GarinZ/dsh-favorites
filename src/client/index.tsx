import * as React from 'react'
import { MarkdownText } from '@deepseek-ai/dsh-client-ui-primitives'
import css from './styles.module.css'

export const inject = ['slots', 'sessions', 'layout', 'uiWorkspace', 'uiSession']

const PANEL_ID = 'favorites'
const QUOTE_MAX = 20000

// The global page replaces the conversation, so remember what was open before
// it; the header's back button returns there instead of always dropping to the
// current conversation.
let returnPanelId: string | null = null
let returnSessionId: string | null = null
const MARKDOWN_LABELS = {
  code: { copyLabel: '复制', copiedLabel: '已复制' },
  footnotes: '脚注',
}

type FavoriteItem = {
  id: string
  kind: 'message' | 'quote'
  sessionId: string
  sessionTitle: string
  cwd: string
  project: string
  messageId?: string | null
  seq?: number | null
  turn?: number | null
  step?: number | null
  role: string
  origin: 'star' | 'quote'
  title: string
  markdown: string
  quote?: string | null
  flowKey?: string | null
  tags: string[]
  note: string
  createdAt: string
  messageTime?: number | null
  archived: boolean
  archivedAt?: string | null
}

type FavoritesState = {
  items: FavoriteItem[]
  loading: boolean
  loaded: boolean
  error: string | null
}

type Toast = { id: number; message: string; tone: 'info' | 'success' | 'warning' | 'error' }
type PendingJump = {
  sessionId: string
  seq: number | null
  turn: number | null
  messageId?: string | null
  nonce: number
}
type SelectionState = {
  quote: string
  sessionId: string
  turn: number | null
  flowKey: string
  rect: { left: number; top: number; width: number; height: number; bottom: number }
}
type FacetEntry = { key: string; label: string; count: number }
type Filters = {
  project?: string
  session?: string
  tag?: string
  origin?: string
  time?: string
}

/* ------------------------------------------------------------------ *
 * Shared client state
 * ------------------------------------------------------------------ */

const favoriteListeners = new Set<() => void>()
let favoriteState: FavoritesState = { items: [], loading: false, loaded: false, error: null }
let loadPromise: Promise<void> | null = null

function emitFavorites(): void {
  for (const listener of favoriteListeners) listener()
}

function setFavoriteState(patch: Partial<FavoritesState>): void {
  favoriteState = { ...favoriteState, ...patch }
  emitFavorites()
}

function subscribeFavorites(listener: () => void): () => void {
  favoriteListeners.add(listener)
  return () => { favoriteListeners.delete(listener) }
}

function getFavoritesSnapshot(): FavoritesState {
  return favoriteState
}

function useFavorites(): FavoritesState {
  return React.useSyncExternalStore(subscribeFavorites, getFavoritesSnapshot, getFavoritesSnapshot)
}

function upsertFavorite(item: FavoriteItem): void {
  const items = favoriteState.items.slice()
  const index = items.findIndex(candidate => candidate.id === item.id)
  if (index === -1) items.unshift(item)
  else items[index] = item
  setFavoriteState({ items, loaded: true, error: null })
}

function removeFavoriteFromState(id: string): void {
  setFavoriteState({ items: favoriteState.items.filter(item => item.id !== id) })
}

async function api(path: string, body?: unknown): Promise<any> {
  const response = await fetch(path, body === undefined
    ? { method: 'GET' }
    : {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    })
  let data: any = null
  try { data = await response.json() } catch { /* a non-JSON error response */ }
  if (!response.ok || data?.ok === false) {
    throw new Error(data?.error || ('请求失败 (' + response.status + ')'))
  }
  return data
}

function loadFavorites(force = false): Promise<void> {
  if (loadPromise) return loadPromise
  if (favoriteState.loaded && !force) return Promise.resolve()
  setFavoriteState({ loading: true, error: null })
  loadPromise = api('/api/favorites/list')
    .then((data: any) => {
      setFavoriteState({
        items: Array.isArray(data?.items) ? data.items : [],
        loaded: true,
        loading: false,
        error: null,
      })
    })
    .catch((error: any) => {
      setFavoriteState({ loading: false, error: String(error?.message || error) })
    })
    .finally(() => { loadPromise = null })
  return loadPromise
}

async function addFavorite(payload: Record<string, unknown>): Promise<FavoriteItem> {
  const data = await api('/api/favorites/add', payload)
  const item = data?.item as FavoriteItem
  if (!item) throw new Error('服务端没有返回收藏内容')
  upsertFavorite(item)
  return item
}

async function updateFavorite(id: string, patch: Record<string, unknown>): Promise<FavoriteItem> {
  const data = await api('/api/favorites/update', { id, ...patch })
  const item = data?.item as FavoriteItem
  if (!item) throw new Error('服务端没有返回收藏内容')
  upsertFavorite(item)
  return item
}

async function deleteFavorite(id: string): Promise<void> {
  await api('/api/favorites/remove', { id })
  removeFavoriteFromState(id)
}

const toastListeners = new Set<() => void>()
let toastState: Toast | null = null
let toastSeq = 0
let toastTimer: ReturnType<typeof setTimeout> | null = null

function emitToast(): void {
  for (const listener of toastListeners) listener()
}

function notify(message: string, tone: Toast['tone'] = 'info'): void {
  toastState = { id: ++toastSeq, message, tone }
  if (toastTimer !== null) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastState = null
    toastTimer = null
    emitToast()
  }, 3600)
  emitToast()
}

function useToast(): Toast | null {
  return React.useSyncExternalStore(
    listener => { toastListeners.add(listener); return () => { toastListeners.delete(listener) } },
    () => toastState,
    () => toastState,
  )
}

const jumpListeners = new Set<() => void>()
let pendingJump: PendingJump | null = null
let jumpSeq = 0

function emitJump(): void {
  for (const listener of jumpListeners) listener()
}

function requestJump(jump: Omit<PendingJump, 'nonce'>): void {
  pendingJump = { ...jump, nonce: ++jumpSeq }
  emitJump()
}

function clearJump(nonce?: number): void {
  if (nonce !== undefined && pendingJump?.nonce !== nonce) return
  pendingJump = null
  emitJump()
}

function usePendingJump(): PendingJump | null {
  return React.useSyncExternalStore(
    listener => { jumpListeners.add(listener); return () => { jumpListeners.delete(listener) } },
    () => pendingJump,
    () => pendingJump,
  )
}

/* ------------------------------------------------------------------ *
 * Small helpers
 * ------------------------------------------------------------------ */

function cx(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ')
}

function formatDate(value: string | number | null | undefined): string {
  if (value === null || value === undefined || value === '') return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleString('zh-CN', {
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
  })
}

function relativeDate(value: string): string {
  const date = new Date(value)
  const diff = Date.now() - date.getTime()
  if (Number.isNaN(date.getTime())) return '—'
  if (diff < 60_000) return '刚刚'
  if (diff < 3_600_000) return Math.floor(diff / 60_000) + ' 分钟前'
  if (diff < 86_400_000) return Math.floor(diff / 3_600_000) + ' 小时前'
  if (diff < 7 * 86_400_000) return Math.floor(diff / 86_400_000) + ' 天前'
  return formatDate(value)
}

function timeBucket(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'older'
  const now = new Date()
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const day = 86_400_000
  if (date.getTime() >= startOfToday) return 'today'
  if (date.getTime() >= startOfToday - day) return 'yesterday'
  if (date.getTime() >= startOfToday - 7 * day) return 'week'
  if (date.getTime() >= startOfToday - 30 * day) return 'month'
  return 'older'
}

function parseTags(raw: string): string[] {
  const seen = new Set<string>()
  const tags: string[] = []
  for (const part of raw.split(/[,，]/)) {
    const tag = part.trim().slice(0, 32)
    if (!tag) continue
    const key = tag.toLocaleLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    tags.push(tag)
    if (tags.length >= 12) break
  }
  return tags
}

function plainText(value: string): string {
  return value
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s{0,3}>\s?/gm, '')
    .replace(/^\s{0,3}[-*+]\s+/gm, '')
    .replace(/^\s{0,3}\d+[.)]\s+/gm, '')
    .replace(/^\s*\|.*\|?\s*$/gm, ' ')
    .replace(/^\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/gm, ' ')
    .replace(/[*_~]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function snippetOf(item: FavoriteItem): string {
  const text = plainText(item.kind === 'quote' ? (item.quote || item.markdown) : item.markdown)
  if (item.kind === 'quote') {
    if (item.note.trim()) return plainText(item.note).slice(0, 180)
    return text.length > 80 ? '…' + text.slice(-180) : text
  }
  // The card title is the first markdown line; do not repeat it in the snippet.
  const title = plainText(item.title)
  if (text.startsWith(title.slice(0, 24))) {
    let cut = Math.min(text.length, Math.max(24, title.length))
    while (cut < text.length && !/[\s，。；：,.!?、]/.test(text[cut])) cut += 1
    const rest = text.slice(cut).replace(/^[\s—–:：,，.。;；、-]+/, '')
    if (rest.length >= 20) return rest.slice(0, 180)
  }
  return text.slice(0, 180)
}

function searchBlob(item: FavoriteItem): string {
  return [
    item.title, item.markdown, item.quote, item.note,
    item.sessionTitle, item.project, item.cwd, item.tags.join(' '),
  ].filter(Boolean).join('\n').toLocaleLowerCase()
}

function currentSessionId(ctx: any): string {
  try {
    const value = ctx.get('uiSession')?.current?.getSnapshot?.()
    return typeof value?.key === 'string' ? value.key : ''
  } catch {
    return ''
  }
}

function countFacet(map: Map<string, { label: string; count: number }>): FacetEntry[] {
  return [...map.entries()]
    .map(([key, value]) => ({ key, label: value.label, count: value.count }))
    .sort((left, right) => right.count - left.count || left.label.localeCompare(right.label, 'zh-CN'))
}

function openOriginal(ctx: any, item: FavoriteItem): void {
  if (!item.sessionId) {
    notify('这条收藏没有关联会话', 'warning')
    return
  }
  const workspace = ctx.get('uiWorkspace')
  if (!workspace || typeof workspace.openSession !== 'function') {
    notify('当前客户端不支持打开原会话', 'error')
    return
  }
  requestJump({
    sessionId: item.sessionId,
    seq: item.seq ?? null,
    turn: item.turn ?? null,
    messageId: item.messageId ?? null,
  })
  try {
    workspace.openSession(item.sessionId)
  } catch (error: any) {
    clearJump()
    notify('打开会话失败：' + String(error?.message || error), 'error')
  }
}

/* ------------------------------------------------------------------ *
 * Icons
 * ------------------------------------------------------------------ */

function StarIcon({ filled = false, size = 16 }: { filled?: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3.55l2.62 5.31 5.86.85-4.24 4.13 1 5.84L12 16.93l-5.24 2.75 1-5.84-4.24-4.13 5.86-.85L12 3.55z" />
    </svg>
  )
}

function BackIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  )
}

function RefreshIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 11a8 8 0 1 0-2.34 5.66" />
      <path d="M20 4v7h-7" />
    </svg>
  )
}

function ArchiveIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 7h16v13H4z" />
      <path d="M3 4h18v3H3z" />
      <path d="M9 11h6" />
    </svg>
  )
}

/* ------------------------------------------------------------------ *
 * Entry: assistant message star
 * ------------------------------------------------------------------ */

function StarAction(props: any) {
  const { messageId, sessionId } = props
  const state = useFavorites()
  const [busy, setBusy] = React.useState(false)
  React.useEffect(() => { void loadFavorites() }, [])
  const existing = React.useMemo(() => state.items.find(item =>
    item.kind === 'message'
    && item.sessionId === sessionId
    && item.messageId === messageId), [state.items, sessionId, messageId])

  if (!messageId || !sessionId) return null

  const toggle = async () => {
    if (busy) return
    setBusy(true)
    try {
      if (existing) {
        await deleteFavorite(existing.id)
        notify('已取消收藏', 'success')
      } else {
        await addFavorite({ sessionId, messageId, origin: 'star' })
        notify('已加入收藏夹', 'success')
      }
    } catch (error: any) {
      notify(String(error?.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }

  return (
    <button type="button" className={cx(css.starAction, existing && css.starActionOn)}
      aria-label={existing ? '取消收藏这条回答' : '收藏这条回答'}
      aria-pressed={Boolean(existing)} title={existing ? '取消收藏' : '收藏这条回答'}
      disabled={busy} onClick={toggle}>
      <StarIcon filled={Boolean(existing)} size={15} />
    </button>
  )
}

/* ------------------------------------------------------------------ *
 * Left-bottom sidebar entry
 * ------------------------------------------------------------------ */

function makeFooterButton(ctx: any) {
  return function FavoritesFooterButton() {
    const state = useFavorites()
    React.useEffect(() => { void loadFavorites() }, [])
    const active = state.items.filter(item => !item.archived).length
    const label = active > 0 ? `收藏夹（${active} 条）` : '收藏夹'
    const open = () => {
      const layout = ctx.get('layout')
      try {
        const current = layout?.panelInfo?.getSnapshot?.()?.activePanelId ?? null
        if (current !== PANEL_ID) {
          returnPanelId = current
          returnSessionId = ctx.get('uiSession')?.current?.getSnapshot?.()?.key ?? null
        }
        layout?.selectPanel?.(PANEL_ID)
      } catch (error: any) {
        notify('打开收藏夹失败：' + String(error?.message || error), 'error')
      }
    }
    return (
      <button type="button" className={css.footerButton} onClick={open}
        title={label} aria-label={`打开${label}`}>
        <span className={css.footerIcon}><StarIcon size={18} /></span>
        {active > 0 ? <span className={css.footerCount}>{active > 99 ? '99+' : active}</span> : null}
      </button>
    )
  }
}

/* ------------------------------------------------------------------ *
 * Facets and cards
 * ------------------------------------------------------------------ */

function FacetSection({ title, entries, active, onPick }: {
  title: string
  entries: FacetEntry[]
  active?: string
  onPick: (key: string) => void
}) {
  if (entries.length === 0) return null
  return (
    <section className={css.facetSection}>
      <div className={css.facetTitleRow}>
        <h3 className={css.facetTitle}>{title}</h3>
        {active ? <button type="button" className={css.facetClear} onClick={() => onPick(active)}>清除</button> : null}
      </div>
      <div className={css.facetList}>
        {entries.map(entry => (
          <button type="button" key={entry.key}
            className={cx(css.facetItem, active === entry.key && css.facetItemOn)}
            onClick={() => onPick(entry.key)}>
            <span className={css.facetLabel}>{entry.label}</span>
            <span className={css.facetCount}>{entry.count}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

function FavoriteCard({ item, selected, onClick }: { item: FavoriteItem; selected: boolean; onClick: () => void }) {
  return (
    <div role="button" tabIndex={0} className={cx(css.card, selected && css.cardOn)}
      onClick={onClick}
      onKeyDown={event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onClick()
        }
      }}>
      <div className={css.cardTop}>
        <span className={css.cardTitle}>{item.title}</span>
        <span className={cx(css.badge, item.kind === 'quote' && css.badgeQuote)}>
          {item.kind === 'quote' ? '划选' : '整条'}
        </span>
      </div>
      <p className={css.cardSnippet}>{snippetOf(item)}</p>
      <div className={css.cardMeta}>
        <span className={css.cardProject}>{item.project || '未知项目'}</span>
        <span className={css.dot}>·</span>
        <span className={css.cardSession}>{item.sessionTitle || item.sessionId.slice(0, 8)}</span>
        <span className={css.cardTime}>{relativeDate(item.createdAt)}</span>
      </div>
      {item.tags.length > 0 ? (
        <div className={css.cardTags}>
          {item.tags.slice(0, 4).map(tag => <span className={css.tag} key={tag}>{tag}</span>)}
          {item.tags.length > 4 ? <span className={css.tagMore}>+{item.tags.length - 4}</span> : null}
        </div>
      ) : null}
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Detail pane
 * ------------------------------------------------------------------ */

function DetailPane({ item, ctx, onRestored }: { item: FavoriteItem; ctx: any; onRestored?: () => void }) {
  const [tags, setTags] = React.useState(item.tags.join(', '))
  const [note, setNote] = React.useState(item.note)
  const [busy, setBusy] = React.useState(false)
  const [saving, setSaving] = React.useState(false)
  const [confirmingDelete, setConfirmingDelete] = React.useState(false)

  React.useEffect(() => {
    setTags(item.tags.join(', '))
    setNote(item.note)
    setConfirmingDelete(false)
  }, [item.id, item.tags, item.note])

  React.useEffect(() => {
    if (!confirmingDelete) return
    const timer = setTimeout(() => setConfirmingDelete(false), 5000)
    return () => clearTimeout(timer)
  }, [confirmingDelete])

  const save = async () => {
    setSaving(true)
    try {
      await updateFavorite(item.id, { tags: parseTags(tags), note })
      notify('已保存标签和备注', 'success')
    } catch (error: any) {
      notify(String(error?.message || error), 'error')
    } finally {
      setSaving(false)
    }
  }

  const archive = async () => {
    if (busy) return
    setBusy(true)
    try {
      await updateFavorite(item.id, { archived: !item.archived })
      if (item.archived) {
        notify('已移回收藏夹', 'success')
        onRestored?.()
      } else {
        notify('已归档', 'success')
      }
    } catch (error: any) {
      notify(String(error?.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }

  const remove = async () => {
    if (busy) return
    if (!confirmingDelete) {
      setConfirmingDelete(true)
      return
    }
    setBusy(true)
    try {
      await deleteFavorite(item.id)
      setConfirmingDelete(false)
      notify('已删除', 'success')
    } catch (error: any) {
      notify(String(error?.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(item.markdown)
      notify('Markdown 已复制', 'success')
    } catch {
      notify('复制失败，请手动选择内容', 'warning')
    }
  }

  return (
    <div className={css.detail}>
      <div className={css.detailHeader}>
        <div className={css.detailTitleWrap}>
          <h2 className={css.detailTitle}>{item.title}</h2>
          <div className={css.detailBadges}>
            <span className={cx(css.badge, item.kind === 'quote' && css.badgeQuote)}>
              {item.kind === 'quote' ? '划选片段' : '整条回答'}
            </span>
            {item.tags.map(tag => <span className={css.tag} key={tag}>{tag}</span>)}
          </div>
        </div>
        <div className={css.detailActions}>
          <button type="button" className={css.primaryButton} onClick={() => openOriginal(ctx, item)}>
            打开原会话
          </button>
          <button type="button" className={css.iconButton} onClick={archive} disabled={busy}
            title={item.archived ? '取消归档' : '归档'}
            aria-label={item.archived ? '取消归档' : '归档'}>
            <ArchiveIcon />
          </button>
          <button type="button" className={cx(css.dangerButton, confirmingDelete && css.dangerButtonOn)}
            onClick={remove} onBlur={() => setConfirmingDelete(false)} disabled={busy}>
            {confirmingDelete ? '确认删除' : '删除'}
          </button>
        </div>
      </div>

      <div className={css.detailScroll}>
        <div className={css.contentSection}>
          <div className={css.sectionHead}>
            <h3>内容</h3>
            <button type="button" className={css.textButton} onClick={copy}>复制 Markdown</button>
          </div>
          {item.kind === 'quote' ? (
            <blockquote className={css.quoteBlock}>{item.quote || item.markdown}</blockquote>
          ) : MarkdownText ? (
            <div className={css.markdown}>
              <MarkdownText text={item.markdown} labels={MARKDOWN_LABELS} />
            </div>
          ) : (
            <pre className={css.plainText}>{item.markdown}</pre>
          )}
        </div>

        <div className={css.editorSection}>
          <label className={css.field}>
            <span className={css.fieldLabel}>标签</span>
            <input className={css.input} value={tags} onChange={event => setTags(event.target.value)}
              placeholder="用逗号分隔，例如：启动命令, 项目路径" />
          </label>
          <label className={css.field}>
            <span className={css.fieldLabel}>备注</span>
            <textarea className={css.textarea} value={note} onChange={event => setNote(event.target.value)}
              rows={4} placeholder="以后看到这条收藏时，想提醒自己什么？" />
          </label>
          <div className={css.editorActions}>
            <button type="button" className={css.primaryButton} onClick={save} disabled={saving}>
              {saving ? '保存中…' : '保存'}
            </button>
          </div>
        </div>

        <details className={css.metaDetails}>
          <summary>消息信息</summary>
          <dl className={css.metaGrid}>
            <div><dt>项目</dt><dd>{item.project || '未知项目'}{item.cwd ? <code className={css.pathCode}>{item.cwd}</code> : null}</dd></div>
            <div><dt>会话</dt><dd>{item.sessionTitle || item.sessionId.slice(0, 8)}</dd></div>
            <div><dt>收藏时间</dt><dd>{formatDate(item.createdAt)}</dd></div>
            <div><dt>消息时间</dt><dd>{formatDate(item.messageTime)}</dd></div>
            <div><dt>位置</dt><dd>{item.turn === null || item.turn === undefined ? '—' : '第 ' + item.turn + ' 轮'}{item.seq === null || item.seq === undefined ? '' : ' · seq ' + item.seq}</dd></div>
            <div><dt>来源</dt><dd>{item.origin === 'quote' ? '划选保存' : '助手消息星标'}</dd></div>
          </dl>
        </details>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Global page
 * ------------------------------------------------------------------ */

function makeFavoritesPage(ctx: any) {
  return function FavoritesPage() {
    const state = useFavorites()
    const [view, setView] = React.useState<'active' | 'archived'>('active')
    const [query, setQuery] = React.useState('')
    const [sort, setSort] = React.useState<'newest' | 'oldest' | 'project' | 'session'>('newest')
    const [filters, setFilters] = React.useState<Filters>({})
    const [selectedId, setSelectedId] = React.useState<string | null>(null)

    React.useEffect(() => { void loadFavorites() }, [])

    const activeCount = state.items.filter(item => !item.archived).length
    const archivedCount = state.items.filter(item => item.archived).length
    const viewItems = state.items.filter(item => view === 'archived' ? item.archived : !item.archived)
    const normalizedQuery = query.trim().toLocaleLowerCase()
    const searched = normalizedQuery
      ? viewItems.filter(item => searchBlob(item).includes(normalizedQuery))
      : viewItems

    const projectMap = new Map<string, { label: string; count: number }>()
    const sessionMap = new Map<string, { label: string; count: number }>()
    const tagMap = new Map<string, { label: string; count: number }>()
    const originMap = new Map<string, { label: string; count: number }>()
    const timeMap = new Map<string, { label: string; count: number }>()
    const timeLabels: Record<string, string> = {
      today: '今天', yesterday: '昨天', week: '近 7 天', month: '近 30 天', older: '更早',
    }
    for (const item of searched) {
      const projectKey = item.cwd || item.project || 'unknown'
      const project = projectMap.get(projectKey) || { label: item.project || '未知项目', count: 0 }
      project.count += 1
      projectMap.set(projectKey, project)
      const sessionKey = item.sessionId
      const session = sessionMap.get(sessionKey) || { label: item.sessionTitle || item.sessionId.slice(0, 8), count: 0 }
      session.count += 1
      sessionMap.set(sessionKey, session)
      for (const tag of item.tags) {
        const entry = tagMap.get(tag) || { label: tag, count: 0 }
        entry.count += 1
        tagMap.set(tag, entry)
      }
      const originKey = item.origin
      const origin = originMap.get(originKey) || { label: originKey === 'quote' ? '划选片段' : '整条回答', count: 0 }
      origin.count += 1
      originMap.set(originKey, origin)
      const bucket = timeBucket(item.createdAt)
      const time = timeMap.get(bucket) || { label: timeLabels[bucket] || '更早', count: 0 }
      time.count += 1
      timeMap.set(bucket, time)
    }

    const filtered = searched.filter(item => {
      if (filters.project && (item.cwd || item.project || 'unknown') !== filters.project) return false
      if (filters.session && item.sessionId !== filters.session) return false
      if (filters.tag && !item.tags.includes(filters.tag)) return false
      if (filters.origin && item.origin !== filters.origin) return false
      if (filters.time && timeBucket(item.createdAt) !== filters.time) return false
      return true
    }).slice().sort((left, right) => {
      if (sort === 'oldest') return String(left.createdAt).localeCompare(String(right.createdAt))
      if (sort === 'project') return (left.project || '').localeCompare(right.project || '', 'zh-CN') || String(right.createdAt).localeCompare(String(left.createdAt))
      if (sort === 'session') return (left.sessionTitle || '').localeCompare(right.sessionTitle || '', 'zh-CN') || String(right.createdAt).localeCompare(String(left.createdAt))
      return String(right.createdAt).localeCompare(String(left.createdAt))
    })

    const selected = filtered.find(item => item.id === selectedId) || filtered[0] || null
    const hasFilters = Object.values(filters).some(Boolean)
    const setFacet = (key: keyof Filters, value: string) => {
      setFilters(current => ({ ...current, [key]: current[key] === value ? undefined : value }))
    }
    const clearFilters = () => setFilters({})
    const goBack = () => {
      const layout = ctx.get('layout')
      if (!layout || typeof layout.selectPanel !== 'function') return
      const target = returnPanelId === PANEL_ID ? null : returnPanelId
      // Back restores the session the page was opened from, not just whichever
      // session happens to be current now.
      if (returnSessionId && (target === null || target === 'conversation')) {
        const currentSession = ctx.get('uiSession')?.current?.getSnapshot?.()?.key ?? null
        if (currentSession !== returnSessionId) {
          try { ctx.get('uiWorkspace')?.openSession?.(returnSessionId) } catch { /* ignore */ }
        }
      }
      try {
        layout.selectPanel(target)
      } catch {
        layout.selectPanel(null)
      }
    }

    return (
      <div className={css.page}>
        <header className={css.pageHeader}>
          <div className={css.pageHeading}>
            <button type="button" className={css.backButton} onClick={goBack} title="返回上一页" aria-label="返回上一页">
              <BackIcon /> 返回
            </button>
            <span className={css.pageMark}><StarIcon filled size={18} /></span>
            <div>
              <h1 className={css.pageTitle}>收藏夹</h1>
              <p className={css.pageSubtitle}>{activeCount} 条收藏{archivedCount > 0 ? ' · ' + archivedCount + ' 条已归档' : ''}</p>
            </div>
          </div>
          <div className={css.pageHeaderActions}>
            <button type="button" className={css.iconTextButton} onClick={() => { void loadFavorites(true) }} title="刷新">
              <RefreshIcon /> 刷新
            </button>
          </div>
        </header>

        <div className={css.columns}>
          <aside className={css.facets}>
            <div className={css.viewTabs}>
              <button type="button" className={cx(css.viewTab, view === 'active' && css.viewTabOn)}
                onClick={() => { setView('active'); setSelectedId(null) }}>
                收藏 <span>{activeCount}</span>
              </button>
              <button type="button" className={cx(css.viewTab, view === 'archived' && css.viewTabOn)}
                onClick={() => { setView('archived'); setSelectedId(null) }}>
                归档 <span>{archivedCount}</span>
              </button>
            </div>
            <div className={css.facetScroll}>
              <FacetSection title="项目" entries={countFacet(projectMap)} active={filters.project}
                onPick={key => setFacet('project', key)} />
              <FacetSection title="会话" entries={countFacet(sessionMap)} active={filters.session}
                onPick={key => setFacet('session', key)} />
              <FacetSection title="标签" entries={countFacet(tagMap)} active={filters.tag}
                onPick={key => setFacet('tag', key)} />
              <FacetSection title="来源" entries={countFacet(originMap)} active={filters.origin}
                onPick={key => setFacet('origin', key)} />
              <FacetSection title="时间" entries={countFacet(timeMap)} active={filters.time}
                onPick={key => setFacet('time', key)} />
              {hasFilters ? (
                <button type="button" className={css.clearAll} onClick={clearFilters}>清除全部筛选</button>
              ) : null}
            </div>
          </aside>

          <section className={css.listPane}>
            <div className={css.listToolbar}>
              <div className={css.searchWrap}>
                <svg className={css.searchIcon} width="15" height="15" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" />
                </svg>
                <input className={css.searchInput} value={query} onChange={event => setQuery(event.target.value)}
                  placeholder="搜索标题、内容、标签、项目…" aria-label="搜索收藏" />
                {query ? <button type="button" className={css.searchClear} onClick={() => setQuery('')} aria-label="清空搜索">×</button> : null}
              </div>
              <select className={css.sortSelect} value={sort} onChange={event => setSort(event.target.value as any)} aria-label="排序">
                <option value="newest">最新收藏</option>
                <option value="oldest">最早收藏</option>
                <option value="project">按项目</option>
                <option value="session">按会话</option>
              </select>
            </div>
            <div className={css.listSummary}>
              <span>{filtered.length} 条</span>
              {hasFilters ? <button type="button" className={css.textButton} onClick={clearFilters}>清除筛选</button> : null}
            </div>
            <div className={css.listScroll}>
              {state.loading && !state.loaded ? <div className={css.empty}>正在读取收藏…</div> : null}
              {state.error ? (
                <div className={css.errorPanel}>
                  <p>{state.error}</p>
                  <button type="button" className={css.primaryButton} onClick={() => { void loadFavorites(true) }}>重试</button>
                </div>
              ) : null}
              {!state.loading && !state.error && filtered.length === 0 ? (
                <div className={css.empty}>
                  <div className={css.emptyIcon}><StarIcon size={28} /></div>
                  <p>{query || hasFilters ? '没有匹配的收藏' : (view === 'archived' ? '还没有归档的收藏' : '还没有收藏')}</p>
                  {!query && !hasFilters && view === 'active' ? (
                    <span>在助手回答下方点星标，或划选一段文字后点浮星。</span>
                  ) : null}
                </div>
              ) : null}
              {filtered.map(item => (
                <FavoriteCard key={item.id} item={item} selected={selected?.id === item.id}
                  onClick={() => setSelectedId(item.id)} />
              ))}
            </div>
          </section>

          <aside className={css.detailPane}>
            {selected ? (
              <DetailPane key={selected.id} item={selected} ctx={ctx}
                onRestored={() => { setView('active'); setSelectedId(null) }} />
            ) : (
              <div className={css.detailEmpty}>
                <div className={css.emptyIcon}><StarIcon size={30} /></div>
                <p>选择一条收藏查看全文</p>
                <span>内容会用 DSH 自带的 Markdown 渲染，代码块和链接都保留。</span>
              </div>
            )}
          </aside>
        </div>
      </div>
    )
  }
}

/* ------------------------------------------------------------------ *
 * Root overlay: selection star, jump bridge, toast
 * ------------------------------------------------------------------ */

function makeOverlay(ctx: any) {
  return function FavoritesOverlay() {
    const jump = usePendingJump()
    const toast = useToast()
    const [selection, setSelection] = React.useState<SelectionState | null>(null)
    const [savingQuote, setSavingQuote] = React.useState(false)

    React.useEffect(() => {
      let timer: ReturnType<typeof setTimeout> | null = null
      const hide = () => setSelection(null)
      const update = () => {
        if (timer !== null) clearTimeout(timer)
        timer = setTimeout(() => {
          try {
            const selected = window.getSelection()
            if (!selected || selected.isCollapsed || selected.rangeCount === 0) {
              setSelection(null)
              return
            }
            const quote = selected.toString().trim()
            if (!quote) {
              setSelection(null)
              return
            }
            const range = selected.getRangeAt(0)
            const start = range.startContainer
            const startElement = start.nodeType === Node.ELEMENT_NODE
              ? start as Element
              : start.parentElement
            const anchor = startElement?.closest('[data-chat-flow-kind="assistant-step"]') as HTMLElement | null
            if (!anchor) {
              setSelection(null)
              return
            }
            const sessionId = currentSessionId(ctx)
            if (!sessionId) {
              setSelection(null)
              return
            }
            const rect = range.getBoundingClientRect()
            if (rect.width === 0 && rect.height === 0) {
              setSelection(null)
              return
            }
            const turnValue = Number.parseInt(anchor.getAttribute('data-chat-turn') || '', 10)
            setSelection({
              quote: quote.slice(0, QUOTE_MAX),
              sessionId,
              turn: Number.isFinite(turnValue) ? turnValue : null,
              flowKey: anchor.getAttribute('data-chat-anchor-key') || anchor.getAttribute('data-chat-flow-key') || '',
              rect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height, bottom: rect.bottom },
            })
          } catch {
            setSelection(null)
          }
        }, 60)
      }
      document.addEventListener('selectionchange', update)
      window.addEventListener('scroll', hide, true)
      window.addEventListener('resize', hide)
      return () => {
        if (timer !== null) clearTimeout(timer)
        document.removeEventListener('selectionchange', update)
        window.removeEventListener('scroll', hide, true)
        window.removeEventListener('resize', hide)
      }
    }, [])

    React.useEffect(() => {
      if (!jump) return
      let cancelled = false
      const sleep = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))
      const run = async () => {
        const deadline = Date.now() + 25000
        let binding: any = null
        while (!cancelled && Date.now() < deadline) {
          // Do not gate on uiSession: after openSession the binding can exist
          // before the current-session observable flips to the new session.
          try { binding = ctx.get('sessions')?.binding?.(jump.sessionId) } catch { /* retry */ }
          if (binding?.session) break
          await sleep(100)
        }
        if (cancelled) return
        if (!binding?.session) {
          clearJump(jump.nonce)
          notify('会话没有在预期时间内打开', 'warning')
          return
        }
        if (jump.seq !== null) {
          for (let attempt = 0; attempt < 3 && !cancelled; attempt += 1) {
            try {
              await binding.session.loadThrough(jump.seq)
              break
            } catch {
              await sleep(250)
            }
          }
        }
        if (jump.turn === null) {
          clearJump(jump.nonce)
          return
        }
        let target: HTMLElement | null = null
        while (!cancelled && Date.now() < deadline) {
          const root = document.querySelector('[data-conversation-session="' + jump.sessionId + '"]') as HTMLElement | null
          if (root) {
            const nodes = Array.from(root.querySelectorAll('[data-chat-turn="' + jump.turn + '"]')) as HTMLElement[]
            const assistants = nodes.filter(node => node.getAttribute('data-chat-flow-kind') === 'assistant-step')
            target = assistants.length > 0 ? assistants[assistants.length - 1] : (nodes.length > 0 ? nodes[nodes.length - 1] : null)
            if (target) break
          }
          await sleep(100)
        }
        if (cancelled) return
        if (target) {
          // The chat scrolls inside [data-conversation-scroll], not the window;
          // center the row there so landing works even in a nested scrollport.
          const scroller = target.closest('[data-conversation-scroll]') as HTMLElement | null
          if (scroller) {
            const row = target.getBoundingClientRect()
            const box = scroller.getBoundingClientRect()
            scroller.scrollTo({
              top: scroller.scrollTop + row.top - box.top - Math.max(0, (scroller.clientHeight - row.height) / 2),
              behavior: 'smooth',
            })
          } else {
            target.scrollIntoView({ block: 'center', behavior: 'smooth' })
          }
          target.classList.add(css.jumpFlash)
          setTimeout(() => target?.classList.remove(css.jumpFlash), 3200)
        } else {
          notify('已打开会话，但没定位到原消息', 'warning')
        }
        clearJump(jump.nonce)
      }
      void run()
      return () => { cancelled = true }
    }, [jump])

    const saveQuote = async () => {
      if (!selection || savingQuote) return
      setSavingQuote(true)
      try {
        await addFavorite({
          sessionId: selection.sessionId,
          quote: selection.quote,
          turn: selection.turn,
          flowKey: selection.flowKey,
          origin: 'quote',
        })
        notify('已收藏所选片段', 'success')
        window.getSelection()?.removeAllRanges()
        setSelection(null)
      } catch (error: any) {
        notify(String(error?.message || error), 'error')
      } finally {
        setSavingQuote(false)
      }
    }

    const buttonStyle = selection === null ? undefined : (() => {
      const left = Math.max(8, Math.min(window.innerWidth - 48, selection.rect.left + selection.rect.width / 2 - 20))
      const top = selection.rect.top > 56 ? selection.rect.top - 44 : selection.rect.bottom + 8
      return { left, top }
    })()

    return (
      <>
        {selection ? (
          <button type="button" className={css.selectionStar} style={buttonStyle}
            onMouseDown={event => event.preventDefault()} onClick={saveQuote}
            disabled={savingQuote} title="收藏所选片段" aria-label="收藏所选片段">
            <StarIcon filled size={16} />
            <span>{savingQuote ? '保存中' : '收藏'}</span>
          </button>
        ) : null}
        {toast ? (
          <div className={cx(css.toast, toast.tone === 'error' && css.toastError, toast.tone === 'warning' && css.toastWarning)}
            role="status">
            {toast.message}
          </div>
        ) : null}
      </>
    )
  }
}

/* ------------------------------------------------------------------ *
 * Apply
 * ------------------------------------------------------------------ */

export function apply(ctx: any): void {
  const slots = ctx.get('slots')
  if (!slots || typeof slots.register !== 'function' || typeof slots.inject !== 'function') {
    console.warn('[dsh-favorites] slots service unavailable; plugin disabled')
    return
  }

  const FavoritesPage = makeFavoritesPage(ctx)
  const FavoritesFooterButton = makeFooterButton(ctx)
  const FavoritesOverlay = makeOverlay(ctx)

  slots.inject('main', () => slots.register({
    name: 'main',
    key: PANEL_ID,
  }, FavoritesPage))

  slots.inject('sidebar.footer.action', () => slots.register({
    name: 'sidebar.footer.action',
    id: 'dsh-favorites',
    order: -30,
  }, FavoritesFooterButton))

  slots.inject('conversation.chat.assistant-actions', () => slots.register({
    name: 'conversation.chat.assistant-actions',
    id: 'dsh-favorites',
    order: 20,
  }, StarAction))

  slots.inject('shell.overlay', () => slots.register({
    name: 'shell.overlay',
    id: 'dsh-favorites.overlay',
    order: 80,
  }, FavoritesOverlay))
}