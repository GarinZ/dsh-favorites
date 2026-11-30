# Favorites · dsh-favorites

[简体中文](README.md) | English

[![npm](https://img.shields.io/npm/v/@garinz/dsh-favorites)](https://www.npmjs.com/package/@garinz/dsh-favorites)
[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-0.2.3--alpha.2-4c6ef5)](https://github.com/GarinZ/dsh-favorites)

Save the **final assistant reply** from a DeepSeek Harness conversation, or **a passage you select**, into one global favorites page. Stop scrolling back through sessions — or asking the agent the same thing twice.

It is built for the things you only need to ask once but keep forgetting: project paths, start commands, deploy steps, a config snippet, a conclusion.

![Favorites overview](https://raw.githubusercontent.com/GarinZ/dsh-favorites/main/docs/screenshots/overview.png)

## What it does

- **Two entry points** — a star under each final assistant reply; a floating star after you select text inside a reply.
- **Global page** — open it from the star icon at the bottom of the left sidebar. The tooltip shows the name and count. It is not tied to a session; the **Back** button returns to the page and session you came from.
- **Full rendering** — entire replies render with DSH's own Markdown renderer, so code blocks, tables, links and math stay intact.
- **Facets and filters** — filter by project, session, tag, source and time; sort by newest, oldest, project or session.
- **Keyword search** — title, body, selected text, note, tags, project path and session title.
- **Tags and notes** — add the clues you will actually search for later.
- **Archive** — move items out of the way without deleting them.
- **Jump back** — open the original session, scroll to the saved turn and flash it briefly.
- **Collapsed message info** — path, session, time and turn live at the bottom of the detail pane, closed by default.

## Why

| Before | After |
| --- | --- |
| Start commands are buried in one of many sessions | Star it once, find it by project or tag |
| You only remember "I asked about deployment" | Search title, body, note and path |
| You find a favorite but not the conversation | Open the original session and land on the turn |
| Favorites pile up with no structure | Tags, notes, archive and project grouping |

## Install

Requires DSH `>=0.2.3-alpha.2 <0.3.0` and Node `>=22.15`.

From npm:

```bash
dsh plugin --profile desktop add @garinz/dsh-favorites
```

From GitHub:

```bash
dsh plugin --profile desktop add github:GarinZ/dsh-favorites
```

From a local checkout:

```bash
dsh plugin --profile desktop add /absolute/path/to/dsh-favorites
```

After installing, **quit and reopen DSH completely** so both the host and browser halves reload.

## Usage

1. When an assistant reply finishes, click the ☆ below it to save the whole reply; click again to remove it.
2. Select text inside an assistant reply and click the floating **Save** star to save just that passage.
3. Click the star icon at the bottom of the sidebar to open the global page. Filter on the left, search and sort in the middle, read and annotate on the right.
4. **Back** returns to the page and session you came from.

> The star only accepts the final assistant reply of a turn. Clicking it on an intermediate step or tool call shows a hint instead.

## Compatibility

| Environment | Result |
| --- | --- |
| DSH 0.2.3-alpha.2 · macOS Desktop | Tested 2026-11-26: star, selection, global page, search, filters, archive, delete, jump back |
| DSH 0.2.3-alpha.2 · Web profile (isolated DSH_HOME) | Tested 2026-11-26: same feature set |
| DSH 0.2.3-alpha.3 | Declared compatible, not tested |
| DSH 0.2.2 and earlier | Not supported: no WebServer route authentication |
| Windows / Linux | Not tested |

Jumping back relies on DSH client DOM anchors (`data-chat-turn`, `data-chat-flow-kind`, `[data-conversation-scroll]`). They are not a public API, so re-test after DSH upgrades. When the target cannot be found, it falls back to opening the session only.

## Data

Favorites are stored locally:

```
$DSH_HOME/storages/dsh-favorites/items.json
```

Each item records the session id, message id, turn, seq, project path, session title, body, tags, note, archive state and timestamps. Nothing is uploaded, written into session events, or sent to a model.

Removing the plugin does not delete this file; delete it manually if you no longer need it.

## Security

- All five `/api/favorites/*` routes declare `auth: 'required'` and accept only the local owner Peer (`peer.principal.kind === 'owner'`). DSH rejects unauthenticated requests with 401 and other principals with 403.
- This relies on DSH 0.2.3 WebServer route authentication and its Host/Origin checks. `engines.dsh` starts at `0.2.3-alpha.2`; older hosts refuse to load the plugin.
- Favorites stay in a local JSON file: no upload, no session events, no model context.

## How it works

- The host half does three things: uses `sessionQuery` to read the saved reply, maintains a JSON store, and registers `/api/favorites/*` routes.
- The browser half registers four slots: the sidebar footer icon, a global `main` page, the assistant-reply star, and the selection overlay. It does not replace a shipped plugin or fork a built-in store.
- Jump-back calls `loadThrough(seq)` first, then finds the turn's DOM anchor, scrolls it into view and flashes it.

## Known limitations

- Only the text of a final assistant reply is saved; tool calls, reasoning and intermediate steps are not.
- An image-only reply has no text to save.
- User messages cannot be starred: DSH's `conversation.chat.user.before` does not expose a message id. Selection saving covers that case.
- No semantic search, voice search, or cross-device sync yet.
- One global page; no side-by-side tabs.

## Development

```bash
node build.mjs
```

`build.mjs` bundles `src/client/index.tsx` into `client.js`, inlines the CSS, runs a registration smoke test and atomically replaces the bundle. The host half is `index.js`.

Release check:

```bash
node /path/to/dsh-plugin-pipeline/scripts/check-manifest.mjs .
npm pack --dry-run
```

## License

MIT
