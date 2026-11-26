window.__ModuleLoader__.load({id:"@garinz/dsh-favorites",factory:require=>{var module={exports:{}};var exports=module.exports;
;try{console.info('[dsh-favorites] build 2026-11-26T13:29:00.440Z')}catch(e){}
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);
var React = __toESM(require("react"), 1);
var import_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");

// src/client/styles.module.css
var styles_default = {
  page: "styles_page",
  pageHeader: "styles_pageHeader",
  pageHeading: "styles_pageHeading",
  backButton: "styles_backButton",
  pageMark: "styles_pageMark",
  pageTitle: "styles_pageTitle",
  pageSubtitle: "styles_pageSubtitle",
  pageHeaderActions: "styles_pageHeaderActions",
  columns: "styles_columns",
  facets: "styles_facets",
  viewTabs: "styles_viewTabs",
  viewTab: "styles_viewTab",
  viewTabOn: "styles_viewTabOn",
  facetScroll: "styles_facetScroll",
  facetSection: "styles_facetSection",
  facetTitleRow: "styles_facetTitleRow",
  facetTitle: "styles_facetTitle",
  facetClear: "styles_facetClear",
  clearAll: "styles_clearAll",
  facetList: "styles_facetList",
  facetItem: "styles_facetItem",
  facetItemOn: "styles_facetItemOn",
  facetLabel: "styles_facetLabel",
  facetCount: "styles_facetCount",
  listPane: "styles_listPane",
  listToolbar: "styles_listToolbar",
  searchWrap: "styles_searchWrap",
  searchIcon: "styles_searchIcon",
  searchInput: "styles_searchInput",
  searchClear: "styles_searchClear",
  sortSelect: "styles_sortSelect",
  listSummary: "styles_listSummary",
  listScroll: "styles_listScroll",
  card: "styles_card",
  cardOn: "styles_cardOn",
  cardTop: "styles_cardTop",
  cardTitle: "styles_cardTitle",
  cardSnippet: "styles_cardSnippet",
  cardMeta: "styles_cardMeta",
  cardProject: "styles_cardProject",
  cardSession: "styles_cardSession",
  cardTime: "styles_cardTime",
  dot: "styles_dot",
  cardTags: "styles_cardTags",
  badge: "styles_badge",
  badgeQuote: "styles_badgeQuote",
  tag: "styles_tag",
  tagMore: "styles_tagMore",
  empty: "styles_empty",
  detailEmpty: "styles_detailEmpty",
  emptyIcon: "styles_emptyIcon",
  errorPanel: "styles_errorPanel",
  detailPane: "styles_detailPane",
  detail: "styles_detail",
  detailHeader: "styles_detailHeader",
  detailTitleWrap: "styles_detailTitleWrap",
  detailTitle: "styles_detailTitle",
  detailBadges: "styles_detailBadges",
  detailActions: "styles_detailActions",
  primaryButton: "styles_primaryButton",
  dangerButton: "styles_dangerButton",
  iconButton: "styles_iconButton",
  iconTextButton: "styles_iconTextButton",
  textButton: "styles_textButton",
  dangerButtonOn: "styles_dangerButtonOn",
  detailScroll: "styles_detailScroll",
  metaDetails: "styles_metaDetails",
  metaGrid: "styles_metaGrid",
  pathCode: "styles_pathCode",
  contentSection: "styles_contentSection",
  sectionHead: "styles_sectionHead",
  markdown: "styles_markdown",
  quoteBlock: "styles_quoteBlock",
  plainText: "styles_plainText",
  editorSection: "styles_editorSection",
  field: "styles_field",
  fieldLabel: "styles_fieldLabel",
  input: "styles_input",
  textarea: "styles_textarea",
  editorActions: "styles_editorActions",
  starAction: "styles_starAction",
  starActionOn: "styles_starActionOn",
  footerButton: "styles_footerButton",
  footerIcon: "styles_footerIcon",
  footerCount: "styles_footerCount",
  selectionStar: "styles_selectionStar",
  "favorites-pop": "styles_favorites-pop",
  toast: "styles_toast",
  toastError: "styles_toastError",
  toastWarning: "styles_toastWarning",
  jumpFlash: "styles_jumpFlash",
  "favorites-flash": "styles_favorites-flash"
};

// src/client/index.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var inject = ["slots", "sessions", "layout", "uiWorkspace", "uiSession"];
var PANEL_ID = "favorites";
var QUOTE_MAX = 2e4;
var returnPanelId = null;
var returnSessionId = null;
var MARKDOWN_LABELS = {
  code: { copyLabel: "复制", copiedLabel: "已复制" },
  footnotes: "脚注"
};
var favoriteListeners = /* @__PURE__ */ new Set();
var favoriteState = { items: [], loading: false, loaded: false, error: null };
var loadPromise = null;
function emitFavorites() {
  for (const listener of favoriteListeners) listener();
}
function setFavoriteState(patch) {
  favoriteState = { ...favoriteState, ...patch };
  emitFavorites();
}
function subscribeFavorites(listener) {
  favoriteListeners.add(listener);
  return () => {
    favoriteListeners.delete(listener);
  };
}
function getFavoritesSnapshot() {
  return favoriteState;
}
function useFavorites() {
  return React.useSyncExternalStore(subscribeFavorites, getFavoritesSnapshot, getFavoritesSnapshot);
}
function upsertFavorite(item) {
  const items = favoriteState.items.slice();
  const index = items.findIndex((candidate) => candidate.id === item.id);
  if (index === -1) items.unshift(item);
  else items[index] = item;
  setFavoriteState({ items, loaded: true, error: null });
}
function removeFavoriteFromState(id) {
  setFavoriteState({ items: favoriteState.items.filter((item) => item.id !== id) });
}
async function api(path, body) {
  const response = await fetch(path, body === void 0 ? { method: "GET" } : {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body)
  });
  let data = null;
  try {
    data = await response.json();
  } catch {
  }
  if (!response.ok || data?.ok === false) {
    throw new Error(data?.error || "请求失败 (" + response.status + ")");
  }
  return data;
}
function loadFavorites(force = false) {
  if (loadPromise) return loadPromise;
  if (favoriteState.loaded && !force) return Promise.resolve();
  setFavoriteState({ loading: true, error: null });
  loadPromise = api("/api/favorites/list").then((data) => {
    setFavoriteState({
      items: Array.isArray(data?.items) ? data.items : [],
      loaded: true,
      loading: false,
      error: null
    });
  }).catch((error) => {
    setFavoriteState({ loading: false, error: String(error?.message || error) });
  }).finally(() => {
    loadPromise = null;
  });
  return loadPromise;
}
async function addFavorite(payload) {
  const data = await api("/api/favorites/add", payload);
  const item = data?.item;
  if (!item) throw new Error("服务端没有返回收藏内容");
  upsertFavorite(item);
  return item;
}
async function updateFavorite(id, patch) {
  const data = await api("/api/favorites/update", { id, ...patch });
  const item = data?.item;
  if (!item) throw new Error("服务端没有返回收藏内容");
  upsertFavorite(item);
  return item;
}
async function deleteFavorite(id) {
  await api("/api/favorites/remove", { id });
  removeFavoriteFromState(id);
}
var toastListeners = /* @__PURE__ */ new Set();
var toastState = null;
var toastSeq = 0;
var toastTimer = null;
function emitToast() {
  for (const listener of toastListeners) listener();
}
function notify(message, tone = "info") {
  toastState = { id: ++toastSeq, message, tone };
  if (toastTimer !== null) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastState = null;
    toastTimer = null;
    emitToast();
  }, 3600);
  emitToast();
}
function useToast() {
  return React.useSyncExternalStore(
    (listener) => {
      toastListeners.add(listener);
      return () => {
        toastListeners.delete(listener);
      };
    },
    () => toastState,
    () => toastState
  );
}
var jumpListeners = /* @__PURE__ */ new Set();
var pendingJump = null;
var jumpSeq = 0;
function emitJump() {
  for (const listener of jumpListeners) listener();
}
function requestJump(jump) {
  pendingJump = { ...jump, nonce: ++jumpSeq };
  emitJump();
}
function clearJump(nonce) {
  if (nonce !== void 0 && pendingJump?.nonce !== nonce) return;
  pendingJump = null;
  emitJump();
}
function usePendingJump() {
  return React.useSyncExternalStore(
    (listener) => {
      jumpListeners.add(listener);
      return () => {
        jumpListeners.delete(listener);
      };
    },
    () => pendingJump,
    () => pendingJump
  );
}
function cx(...values) {
  return values.filter(Boolean).join(" ");
}
function formatDate(value) {
  if (value === null || value === void 0 || value === "") return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function relativeDate(value) {
  const date = new Date(value);
  const diff = Date.now() - date.getTime();
  if (Number.isNaN(date.getTime())) return "—";
  if (diff < 6e4) return "刚刚";
  if (diff < 36e5) return Math.floor(diff / 6e4) + " 分钟前";
  if (diff < 864e5) return Math.floor(diff / 36e5) + " 小时前";
  if (diff < 7 * 864e5) return Math.floor(diff / 864e5) + " 天前";
  return formatDate(value);
}
function timeBucket(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "older";
  const now = /* @__PURE__ */ new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const day = 864e5;
  if (date.getTime() >= startOfToday) return "today";
  if (date.getTime() >= startOfToday - day) return "yesterday";
  if (date.getTime() >= startOfToday - 7 * day) return "week";
  if (date.getTime() >= startOfToday - 30 * day) return "month";
  return "older";
}
function parseTags(raw) {
  const seen = /* @__PURE__ */ new Set();
  const tags = [];
  for (const part of raw.split(/[,，]/)) {
    const tag = part.trim().slice(0, 32);
    if (!tag) continue;
    const key = tag.toLocaleLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    tags.push(tag);
    if (tags.length >= 12) break;
  }
  return tags;
}
function plainText(value) {
  return value.replace(/```[\s\S]*?```/g, " ").replace(/`([^`]+)`/g, "$1").replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/^\s{0,3}#{1,6}\s+/gm, "").replace(/^\s{0,3}>\s?/gm, "").replace(/^\s{0,3}[-*+]\s+/gm, "").replace(/^\s{0,3}\d+[.)]\s+/gm, "").replace(/^\s*\|.*\|?\s*$/gm, " ").replace(/^\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/gm, " ").replace(/[*_~]/g, "").replace(/\s+/g, " ").trim();
}
function snippetOf(item) {
  const text = plainText(item.kind === "quote" ? item.quote || item.markdown : item.markdown);
  if (item.kind === "quote") {
    if (item.note.trim()) return plainText(item.note).slice(0, 180);
    return text.length > 80 ? "…" + text.slice(-180) : text;
  }
  const title = plainText(item.title);
  if (text.startsWith(title.slice(0, 24))) {
    let cut = Math.min(text.length, Math.max(24, title.length));
    while (cut < text.length && !/[\s，。；：,.!?、]/.test(text[cut])) cut += 1;
    const rest = text.slice(cut).replace(/^[\s—–:：,，.。;；、-]+/, "");
    if (rest.length >= 20) return rest.slice(0, 180);
  }
  return text.slice(0, 180);
}
function searchBlob(item) {
  return [
    item.title,
    item.markdown,
    item.quote,
    item.note,
    item.sessionTitle,
    item.project,
    item.cwd,
    item.tags.join(" ")
  ].filter(Boolean).join("\n").toLocaleLowerCase();
}
function currentSessionId(ctx) {
  try {
    const value = ctx.get("uiSession")?.current?.getSnapshot?.();
    return typeof value?.key === "string" ? value.key : "";
  } catch {
    return "";
  }
}
function countFacet(map) {
  return [...map.entries()].map(([key, value]) => ({ key, label: value.label, count: value.count })).sort((left, right) => right.count - left.count || left.label.localeCompare(right.label, "zh-CN"));
}
function openOriginal(ctx, item) {
  if (!item.sessionId) {
    notify("这条收藏没有关联会话", "warning");
    return;
  }
  const workspace = ctx.get("uiWorkspace");
  if (!workspace || typeof workspace.openSession !== "function") {
    notify("当前客户端不支持打开原会话", "error");
    return;
  }
  requestJump({
    sessionId: item.sessionId,
    seq: item.seq ?? null,
    turn: item.turn ?? null,
    messageId: item.messageId ?? null
  });
  try {
    workspace.openSession(item.sessionId);
  } catch (error) {
    clearJump();
    notify("打开会话失败：" + String(error?.message || error), "error");
  }
}
function StarIcon({ filled = false, size = 16 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: filled ? "currentColor" : "none",
      stroke: "currentColor",
      strokeWidth: "1.7",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 3.55l2.62 5.31 5.86.85-4.24 4.13 1 5.84L12 16.93l-5.24 2.75 1-5.84-4.24-4.13 5.86-.85L12 3.55z" })
    }
  );
}
function BackIcon({ size = 15 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15 18l-6-6 6-6" })
    }
  );
}
function RefreshIcon({ size = 15 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.7",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20 11a8 8 0 1 0-2.34 5.66" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20 4v7h-7" })
      ]
    }
  );
}
function ArchiveIcon({ size = 15 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.7",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 7h16v13H4z" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 4h18v3H3z" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 11h6" })
      ]
    }
  );
}
function StarAction(props) {
  const { messageId, sessionId } = props;
  const state = useFavorites();
  const [busy, setBusy] = React.useState(false);
  React.useEffect(() => {
    void loadFavorites();
  }, []);
  const existing = React.useMemo(() => state.items.find((item) => item.kind === "message" && item.sessionId === sessionId && item.messageId === messageId), [state.items, sessionId, messageId]);
  if (!messageId || !sessionId) return null;
  const toggle = async () => {
    if (busy) return;
    setBusy(true);
    try {
      if (existing) {
        await deleteFavorite(existing.id);
        notify("已取消收藏", "success");
      } else {
        await addFavorite({ sessionId, messageId, origin: "star" });
        notify("已加入收藏夹", "success");
      }
    } catch (error) {
      notify(String(error?.message || error), "error");
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "button",
    {
      type: "button",
      className: cx(styles_default.starAction, existing && styles_default.starActionOn),
      "aria-label": existing ? "取消收藏这条回答" : "收藏这条回答",
      "aria-pressed": Boolean(existing),
      title: existing ? "取消收藏" : "收藏这条回答",
      disabled: busy,
      onClick: toggle,
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StarIcon, { filled: Boolean(existing), size: 15 })
    }
  );
}
function makeFooterButton(ctx) {
  return function FavoritesFooterButton() {
    const state = useFavorites();
    React.useEffect(() => {
      void loadFavorites();
    }, []);
    const active = state.items.filter((item) => !item.archived).length;
    const label = active > 0 ? `收藏夹（${active} 条）` : "收藏夹";
    const open = () => {
      const layout = ctx.get("layout");
      try {
        const current = layout?.panelInfo?.getSnapshot?.()?.activePanelId ?? null;
        if (current !== PANEL_ID) {
          returnPanelId = current;
          returnSessionId = ctx.get("uiSession")?.current?.getSnapshot?.()?.key ?? null;
        }
        layout?.selectPanel?.(PANEL_ID);
      } catch (error) {
        notify("打开收藏夹失败：" + String(error?.message || error), "error");
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        type: "button",
        className: styles_default.footerButton,
        onClick: open,
        title: label,
        "aria-label": `打开${label}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: styles_default.footerIcon, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StarIcon, { size: 18 }) }),
          active > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: styles_default.footerCount, children: active > 99 ? "99+" : active }) : null
        ]
      }
    );
  };
}
function FacetSection({ title, entries, active, onPick }) {
  if (entries.length === 0) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: styles_default.facetSection, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.facetTitleRow, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: styles_default.facetTitle, children: title }),
      active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: styles_default.facetClear, onClick: () => onPick(active), children: "清除" }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: styles_default.facetList, children: entries.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        type: "button",
        className: cx(styles_default.facetItem, active === entry.key && styles_default.facetItemOn),
        onClick: () => onPick(entry.key),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: styles_default.facetLabel, children: entry.label }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: styles_default.facetCount, children: entry.count })
        ]
      },
      entry.key
    )) })
  ] });
}
function FavoriteCard({ item, selected, onClick }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      role: "button",
      tabIndex: 0,
      className: cx(styles_default.card, selected && styles_default.cardOn),
      onClick,
      onKeyDown: (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick();
        }
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.cardTop, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: styles_default.cardTitle, children: item.title }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cx(styles_default.badge, item.kind === "quote" && styles_default.badgeQuote), children: item.kind === "quote" ? "划选" : "整条" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: styles_default.cardSnippet, children: snippetOf(item) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.cardMeta, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: styles_default.cardProject, children: item.project || "未知项目" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: styles_default.dot, children: "·" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: styles_default.cardSession, children: item.sessionTitle || item.sessionId.slice(0, 8) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: styles_default.cardTime, children: relativeDate(item.createdAt) })
        ] }),
        item.tags.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.cardTags, children: [
          item.tags.slice(0, 4).map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: styles_default.tag, children: tag }, tag)),
          item.tags.length > 4 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: styles_default.tagMore, children: [
            "+",
            item.tags.length - 4
          ] }) : null
        ] }) : null
      ]
    }
  );
}
function DetailPane({ item, ctx, onRestored }) {
  const [tags, setTags] = React.useState(item.tags.join(", "));
  const [note, setNote] = React.useState(item.note);
  const [busy, setBusy] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [confirmingDelete, setConfirmingDelete] = React.useState(false);
  React.useEffect(() => {
    setTags(item.tags.join(", "));
    setNote(item.note);
    setConfirmingDelete(false);
  }, [item.id, item.tags, item.note]);
  React.useEffect(() => {
    if (!confirmingDelete) return;
    const timer = setTimeout(() => setConfirmingDelete(false), 5e3);
    return () => clearTimeout(timer);
  }, [confirmingDelete]);
  const save = async () => {
    setSaving(true);
    try {
      await updateFavorite(item.id, { tags: parseTags(tags), note });
      notify("已保存标签和备注", "success");
    } catch (error) {
      notify(String(error?.message || error), "error");
    } finally {
      setSaving(false);
    }
  };
  const archive = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await updateFavorite(item.id, { archived: !item.archived });
      if (item.archived) {
        notify("已移回收藏夹", "success");
        onRestored?.();
      } else {
        notify("已归档", "success");
      }
    } catch (error) {
      notify(String(error?.message || error), "error");
    } finally {
      setBusy(false);
    }
  };
  const remove = async () => {
    if (busy) return;
    if (!confirmingDelete) {
      setConfirmingDelete(true);
      return;
    }
    setBusy(true);
    try {
      await deleteFavorite(item.id);
      setConfirmingDelete(false);
      notify("已删除", "success");
    } catch (error) {
      notify(String(error?.message || error), "error");
    } finally {
      setBusy(false);
    }
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(item.markdown);
      notify("Markdown 已复制", "success");
    } catch {
      notify("复制失败，请手动选择内容", "warning");
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.detail, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.detailHeader, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.detailTitleWrap, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: styles_default.detailTitle, children: item.title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.detailBadges, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cx(styles_default.badge, item.kind === "quote" && styles_default.badgeQuote), children: item.kind === "quote" ? "划选片段" : "整条回答" }),
          item.tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: styles_default.tag, children: tag }, tag))
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.detailActions, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: styles_default.primaryButton, onClick: () => openOriginal(ctx, item), children: "打开原会话" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            className: styles_default.iconButton,
            onClick: archive,
            disabled: busy,
            title: item.archived ? "取消归档" : "归档",
            "aria-label": item.archived ? "取消归档" : "归档",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArchiveIcon, {})
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            className: cx(styles_default.dangerButton, confirmingDelete && styles_default.dangerButtonOn),
            onClick: remove,
            onBlur: () => setConfirmingDelete(false),
            disabled: busy,
            children: confirmingDelete ? "确认删除" : "删除"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.detailScroll, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.contentSection, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.sectionHead, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "内容" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: styles_default.textButton, onClick: copy, children: "复制 Markdown" })
        ] }),
        item.kind === "quote" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", { className: styles_default.quoteBlock, children: item.quote || item.markdown }) : import_dsh_client_ui_primitives.MarkdownText ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: styles_default.markdown, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.MarkdownText, { text: item.markdown, labels: MARKDOWN_LABELS }) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { className: styles_default.plainText, children: item.markdown })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.editorSection, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: styles_default.field, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: styles_default.fieldLabel, children: "标签" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              className: styles_default.input,
              value: tags,
              onChange: (event) => setTags(event.target.value),
              placeholder: "用逗号分隔，例如：启动命令, 项目路径"
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: styles_default.field, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: styles_default.fieldLabel, children: "备注" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "textarea",
            {
              className: styles_default.textarea,
              value: note,
              onChange: (event) => setNote(event.target.value),
              rows: 4,
              placeholder: "以后看到这条收藏时，想提醒自己什么？"
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: styles_default.editorActions, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: styles_default.primaryButton, onClick: save, disabled: saving, children: saving ? "保存中…" : "保存" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { className: styles_default.metaDetails, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: "消息信息" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", { className: styles_default.metaGrid, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "项目" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: [
              item.project || "未知项目",
              item.cwd ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { className: styles_default.pathCode, children: item.cwd }) : null
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "会话" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: item.sessionTitle || item.sessionId.slice(0, 8) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "收藏时间" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: formatDate(item.createdAt) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "消息时间" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: formatDate(item.messageTime) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "位置" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: [
              item.turn === null || item.turn === void 0 ? "—" : "第 " + item.turn + " 轮",
              item.seq === null || item.seq === void 0 ? "" : " · seq " + item.seq
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "来源" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: item.origin === "quote" ? "划选保存" : "助手消息星标" })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function makeFavoritesPage(ctx) {
  return function FavoritesPage() {
    const state = useFavorites();
    const [view, setView] = React.useState("active");
    const [query, setQuery] = React.useState("");
    const [sort, setSort] = React.useState("newest");
    const [filters, setFilters] = React.useState({});
    const [selectedId, setSelectedId] = React.useState(null);
    React.useEffect(() => {
      void loadFavorites();
    }, []);
    const activeCount = state.items.filter((item) => !item.archived).length;
    const archivedCount = state.items.filter((item) => item.archived).length;
    const viewItems = state.items.filter((item) => view === "archived" ? item.archived : !item.archived);
    const normalizedQuery = query.trim().toLocaleLowerCase();
    const searched = normalizedQuery ? viewItems.filter((item) => searchBlob(item).includes(normalizedQuery)) : viewItems;
    const projectMap = /* @__PURE__ */ new Map();
    const sessionMap = /* @__PURE__ */ new Map();
    const tagMap = /* @__PURE__ */ new Map();
    const originMap = /* @__PURE__ */ new Map();
    const timeMap = /* @__PURE__ */ new Map();
    const timeLabels = {
      today: "今天",
      yesterday: "昨天",
      week: "近 7 天",
      month: "近 30 天",
      older: "更早"
    };
    for (const item of searched) {
      const projectKey = item.cwd || item.project || "unknown";
      const project = projectMap.get(projectKey) || { label: item.project || "未知项目", count: 0 };
      project.count += 1;
      projectMap.set(projectKey, project);
      const sessionKey = item.sessionId;
      const session = sessionMap.get(sessionKey) || { label: item.sessionTitle || item.sessionId.slice(0, 8), count: 0 };
      session.count += 1;
      sessionMap.set(sessionKey, session);
      for (const tag of item.tags) {
        const entry = tagMap.get(tag) || { label: tag, count: 0 };
        entry.count += 1;
        tagMap.set(tag, entry);
      }
      const originKey = item.origin;
      const origin = originMap.get(originKey) || { label: originKey === "quote" ? "划选片段" : "整条回答", count: 0 };
      origin.count += 1;
      originMap.set(originKey, origin);
      const bucket = timeBucket(item.createdAt);
      const time = timeMap.get(bucket) || { label: timeLabels[bucket] || "更早", count: 0 };
      time.count += 1;
      timeMap.set(bucket, time);
    }
    const filtered = searched.filter((item) => {
      if (filters.project && (item.cwd || item.project || "unknown") !== filters.project) return false;
      if (filters.session && item.sessionId !== filters.session) return false;
      if (filters.tag && !item.tags.includes(filters.tag)) return false;
      if (filters.origin && item.origin !== filters.origin) return false;
      if (filters.time && timeBucket(item.createdAt) !== filters.time) return false;
      return true;
    }).slice().sort((left, right) => {
      if (sort === "oldest") return String(left.createdAt).localeCompare(String(right.createdAt));
      if (sort === "project") return (left.project || "").localeCompare(right.project || "", "zh-CN") || String(right.createdAt).localeCompare(String(left.createdAt));
      if (sort === "session") return (left.sessionTitle || "").localeCompare(right.sessionTitle || "", "zh-CN") || String(right.createdAt).localeCompare(String(left.createdAt));
      return String(right.createdAt).localeCompare(String(left.createdAt));
    });
    const selected = filtered.find((item) => item.id === selectedId) || filtered[0] || null;
    const hasFilters = Object.values(filters).some(Boolean);
    const setFacet = (key, value) => {
      setFilters((current) => ({ ...current, [key]: current[key] === value ? void 0 : value }));
    };
    const clearFilters = () => setFilters({});
    const goBack = () => {
      const layout = ctx.get("layout");
      if (!layout || typeof layout.selectPanel !== "function") return;
      const target = returnPanelId === PANEL_ID ? null : returnPanelId;
      if (returnSessionId && (target === null || target === "conversation")) {
        const currentSession = ctx.get("uiSession")?.current?.getSnapshot?.()?.key ?? null;
        if (currentSession !== returnSessionId) {
          try {
            ctx.get("uiWorkspace")?.openSession?.(returnSessionId);
          } catch {
          }
        }
      }
      try {
        layout.selectPanel(target);
      } catch {
        layout.selectPanel(null);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.page, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: styles_default.pageHeader, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.pageHeading, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: styles_default.backButton, onClick: goBack, title: "返回上一页", "aria-label": "返回上一页", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackIcon, {}),
            " 返回"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: styles_default.pageMark, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StarIcon, { filled: true, size: 18 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: styles_default.pageTitle, children: "收藏夹" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: styles_default.pageSubtitle, children: [
              activeCount,
              " 条收藏",
              archivedCount > 0 ? " · " + archivedCount + " 条已归档" : ""
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: styles_default.pageHeaderActions, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: styles_default.iconTextButton, onClick: () => {
          void loadFavorites(true);
        }, title: "刷新", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshIcon, {}),
          " 刷新"
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.columns, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", { className: styles_default.facets, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.viewTabs, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                type: "button",
                className: cx(styles_default.viewTab, view === "active" && styles_default.viewTabOn),
                onClick: () => {
                  setView("active");
                  setSelectedId(null);
                },
                children: [
                  "收藏 ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: activeCount })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                type: "button",
                className: cx(styles_default.viewTab, view === "archived" && styles_default.viewTabOn),
                onClick: () => {
                  setView("archived");
                  setSelectedId(null);
                },
                children: [
                  "归档 ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: archivedCount })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.facetScroll, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              FacetSection,
              {
                title: "项目",
                entries: countFacet(projectMap),
                active: filters.project,
                onPick: (key) => setFacet("project", key)
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              FacetSection,
              {
                title: "会话",
                entries: countFacet(sessionMap),
                active: filters.session,
                onPick: (key) => setFacet("session", key)
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              FacetSection,
              {
                title: "标签",
                entries: countFacet(tagMap),
                active: filters.tag,
                onPick: (key) => setFacet("tag", key)
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              FacetSection,
              {
                title: "来源",
                entries: countFacet(originMap),
                active: filters.origin,
                onPick: (key) => setFacet("origin", key)
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              FacetSection,
              {
                title: "时间",
                entries: countFacet(timeMap),
                active: filters.time,
                onPick: (key) => setFacet("time", key)
              }
            ),
            hasFilters ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: styles_default.clearAll, onClick: clearFilters, children: "清除全部筛选" }) : null
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: styles_default.listPane, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.listToolbar, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.searchWrap, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "svg",
                {
                  className: styles_default.searchIcon,
                  width: "15",
                  height: "15",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "1.8",
                  strokeLinecap: "round",
                  "aria-hidden": "true",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "11", cy: "11", r: "7" }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20 20l-4-4" })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  className: styles_default.searchInput,
                  value: query,
                  onChange: (event) => setQuery(event.target.value),
                  placeholder: "搜索标题、内容、标签、项目…",
                  "aria-label": "搜索收藏"
                }
              ),
              query ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: styles_default.searchClear, onClick: () => setQuery(""), "aria-label": "清空搜索", children: "×" }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", { className: styles_default.sortSelect, value: sort, onChange: (event) => setSort(event.target.value), "aria-label": "排序", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "newest", children: "最新收藏" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "oldest", children: "最早收藏" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "project", children: "按项目" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: "session", children: "按会话" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.listSummary, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
              filtered.length,
              " 条"
            ] }),
            hasFilters ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: styles_default.textButton, onClick: clearFilters, children: "清除筛选" }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.listScroll, children: [
            state.loading && !state.loaded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: styles_default.empty, children: "正在读取收藏…" }) : null,
            state.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.errorPanel, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: state.error }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: styles_default.primaryButton, onClick: () => {
                void loadFavorites(true);
              }, children: "重试" })
            ] }) : null,
            !state.loading && !state.error && filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.empty, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: styles_default.emptyIcon, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StarIcon, { size: 28 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: query || hasFilters ? "没有匹配的收藏" : view === "archived" ? "还没有归档的收藏" : "还没有收藏" }),
              !query && !hasFilters && view === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "在助手回答下方点星标，或划选一段文字后点浮星。" }) : null
            ] }) : null,
            filtered.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              FavoriteCard,
              {
                item,
                selected: selected?.id === item.id,
                onClick: () => setSelectedId(item.id)
              },
              item.id
            ))
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", { className: styles_default.detailPane, children: selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          DetailPane,
          {
            item: selected,
            ctx,
            onRestored: () => {
              setView("active");
              setSelectedId(null);
            }
          },
          selected.id
        ) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: styles_default.detailEmpty, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: styles_default.emptyIcon, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StarIcon, { size: 30 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "选择一条收藏查看全文" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "内容会用 DSH 自带的 Markdown 渲染，代码块和链接都保留。" })
        ] }) })
      ] })
    ] });
  };
}
function makeOverlay(ctx) {
  return function FavoritesOverlay() {
    const jump = usePendingJump();
    const toast = useToast();
    const [selection, setSelection] = React.useState(null);
    const [savingQuote, setSavingQuote] = React.useState(false);
    React.useEffect(() => {
      let timer = null;
      const hide = () => setSelection(null);
      const update = () => {
        if (timer !== null) clearTimeout(timer);
        timer = setTimeout(() => {
          try {
            const selected = window.getSelection();
            if (!selected || selected.isCollapsed || selected.rangeCount === 0) {
              setSelection(null);
              return;
            }
            const quote = selected.toString().trim();
            if (!quote) {
              setSelection(null);
              return;
            }
            const range = selected.getRangeAt(0);
            const start = range.startContainer;
            const startElement = start.nodeType === Node.ELEMENT_NODE ? start : start.parentElement;
            const anchor = startElement?.closest('[data-chat-flow-kind="assistant-step"]');
            if (!anchor) {
              setSelection(null);
              return;
            }
            const sessionId = currentSessionId(ctx);
            if (!sessionId) {
              setSelection(null);
              return;
            }
            const rect = range.getBoundingClientRect();
            if (rect.width === 0 && rect.height === 0) {
              setSelection(null);
              return;
            }
            const turnValue = Number.parseInt(anchor.getAttribute("data-chat-turn") || "", 10);
            setSelection({
              quote: quote.slice(0, QUOTE_MAX),
              sessionId,
              turn: Number.isFinite(turnValue) ? turnValue : null,
              flowKey: anchor.getAttribute("data-chat-anchor-key") || anchor.getAttribute("data-chat-flow-key") || "",
              rect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height, bottom: rect.bottom }
            });
          } catch {
            setSelection(null);
          }
        }, 60);
      };
      document.addEventListener("selectionchange", update);
      window.addEventListener("scroll", hide, true);
      window.addEventListener("resize", hide);
      return () => {
        if (timer !== null) clearTimeout(timer);
        document.removeEventListener("selectionchange", update);
        window.removeEventListener("scroll", hide, true);
        window.removeEventListener("resize", hide);
      };
    }, []);
    React.useEffect(() => {
      if (!jump) return;
      let cancelled = false;
      const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
      const run = async () => {
        const deadline = Date.now() + 25e3;
        let binding = null;
        while (!cancelled && Date.now() < deadline) {
          try {
            binding = ctx.get("sessions")?.binding?.(jump.sessionId);
          } catch {
          }
          if (binding?.session) break;
          await sleep(100);
        }
        if (cancelled) return;
        if (!binding?.session) {
          clearJump(jump.nonce);
          notify("会话没有在预期时间内打开", "warning");
          return;
        }
        if (jump.seq !== null) {
          for (let attempt = 0; attempt < 3 && !cancelled; attempt += 1) {
            try {
              await binding.session.loadThrough(jump.seq);
              break;
            } catch {
              await sleep(250);
            }
          }
        }
        if (jump.turn === null) {
          clearJump(jump.nonce);
          return;
        }
        let target = null;
        while (!cancelled && Date.now() < deadline) {
          const root = document.querySelector('[data-conversation-session="' + jump.sessionId + '"]');
          if (root) {
            const nodes = Array.from(root.querySelectorAll('[data-chat-turn="' + jump.turn + '"]'));
            const assistants = nodes.filter((node) => node.getAttribute("data-chat-flow-kind") === "assistant-step");
            target = assistants.length > 0 ? assistants[assistants.length - 1] : nodes.length > 0 ? nodes[nodes.length - 1] : null;
            if (target) break;
          }
          await sleep(100);
        }
        if (cancelled) return;
        if (target) {
          const scroller = target.closest("[data-conversation-scroll]");
          if (scroller) {
            const row = target.getBoundingClientRect();
            const box = scroller.getBoundingClientRect();
            scroller.scrollTo({
              top: scroller.scrollTop + row.top - box.top - Math.max(0, (scroller.clientHeight - row.height) / 2),
              behavior: "smooth"
            });
          } else {
            target.scrollIntoView({ block: "center", behavior: "smooth" });
          }
          target.classList.add(styles_default.jumpFlash);
          setTimeout(() => target?.classList.remove(styles_default.jumpFlash), 3200);
        } else {
          notify("已打开会话，但没定位到原消息", "warning");
        }
        clearJump(jump.nonce);
      };
      void run();
      return () => {
        cancelled = true;
      };
    }, [jump]);
    const saveQuote = async () => {
      if (!selection || savingQuote) return;
      setSavingQuote(true);
      try {
        await addFavorite({
          sessionId: selection.sessionId,
          quote: selection.quote,
          turn: selection.turn,
          flowKey: selection.flowKey,
          origin: "quote"
        });
        notify("已收藏所选片段", "success");
        window.getSelection()?.removeAllRanges();
        setSelection(null);
      } catch (error) {
        notify(String(error?.message || error), "error");
      } finally {
        setSavingQuote(false);
      }
    };
    const buttonStyle = selection === null ? void 0 : (() => {
      const left = Math.max(8, Math.min(window.innerWidth - 48, selection.rect.left + selection.rect.width / 2 - 20));
      const top = selection.rect.top > 56 ? selection.rect.top - 44 : selection.rect.bottom + 8;
      return { left, top };
    })();
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      selection ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          type: "button",
          className: styles_default.selectionStar,
          style: buttonStyle,
          onMouseDown: (event) => event.preventDefault(),
          onClick: saveQuote,
          disabled: savingQuote,
          title: "收藏所选片段",
          "aria-label": "收藏所选片段",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StarIcon, { filled: true, size: 16 }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: savingQuote ? "保存中" : "收藏" })
          ]
        }
      ) : null,
      toast ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "div",
        {
          className: cx(styles_default.toast, toast.tone === "error" && styles_default.toastError, toast.tone === "warning" && styles_default.toastWarning),
          role: "status",
          children: toast.message
        }
      ) : null
    ] });
  };
}
function apply(ctx) {
  const slots = ctx.get("slots");
  if (!slots || typeof slots.register !== "function" || typeof slots.inject !== "function") {
    console.warn("[dsh-favorites] slots service unavailable; plugin disabled");
    return;
  }
  const FavoritesPage = makeFavoritesPage(ctx);
  const FavoritesFooterButton = makeFooterButton(ctx);
  const FavoritesOverlay = makeOverlay(ctx);
  slots.inject("main", () => slots.register({
    name: "main",
    key: PANEL_ID
  }, FavoritesPage));
  slots.inject("sidebar.footer.action", () => slots.register({
    name: "sidebar.footer.action",
    id: "dsh-favorites",
    order: -30
  }, FavoritesFooterButton));
  slots.inject("conversation.chat.assistant-actions", () => slots.register({
    name: "conversation.chat.assistant-actions",
    id: "dsh-favorites",
    order: 20
  }, StarAction));
  slots.inject("shell.overlay", () => slots.register({
    name: "shell.overlay",
    id: "dsh-favorites.overlay",
    order: 80
  }, FavoritesOverlay));
}

;(function () {
  var id = "@garinz/dsh-favorites"
  var styles = document.querySelectorAll('style[data-plugin="' + id + '"]')
  var el = styles.length > 0 ? styles[0] : document.createElement('style')
  el.setAttribute('data-plugin', id)
  el.textContent = "/* src/client/styles.module.css */\n.styles_page,\n.styles_page *,\n.styles_page *::before,\n.styles_page *::after {\n  box-sizing: border-box;\n}\n.styles_page {\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  height: 100%;\n  min-height: 0;\n  overflow: hidden;\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-bg-base);\n  font-size: 13px;\n}\n.styles_pageHeader {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  flex: none;\n  min-height: 64px;\n  padding: 12px 20px;\n  border-bottom: 1px solid var(--dsw-alias-border-l1);\n  background: var(--dsw-alias-bg-base);\n}\n.styles_pageHeading {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n}\n.styles_backButton {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  flex: none;\n  height: 30px;\n  padding: 0 9px 0 7px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-md, 8px);\n  color: var(--dsw-alias-label-secondary);\n  background: transparent;\n  font: inherit;\n  font-size: 12px;\n  cursor: pointer;\n}\n.styles_backButton:hover {\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.styles_pageMark {\n  display: grid;\n  place-items: center;\n  width: 34px;\n  height: 34px;\n  flex: none;\n  border-radius: var(--dsw-radius-md, 8px);\n  color: var(--dsw-alias-state-business-primary);\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);\n}\n.styles_pageTitle {\n  margin: 0;\n  font-size: 17px;\n  font-weight: 600;\n  line-height: 1.3;\n  letter-spacing: 0.01em;\n}\n.styles_pageSubtitle {\n  margin: 2px 0 0;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n  line-height: 1.3;\n}\n.styles_pageHeaderActions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.styles_columns {\n  display: grid;\n  grid-template-columns: minmax(190px, 232px) minmax(300px, 1fr) minmax(340px, 420px);\n  flex: 1;\n  min-height: 0;\n}\n.styles_facets {\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n  border-right: 1px solid var(--dsw-alias-border-l1);\n  background: var(--dsw-alias-bg-layer-1);\n}\n.styles_viewTabs {\n  display: flex;\n  gap: 6px;\n  flex: none;\n  padding: 14px 12px 10px;\n}\n.styles_viewTab {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  flex: 1;\n  min-width: 0;\n  padding: 7px 10px;\n  border: 1px solid transparent;\n  border-radius: var(--dsw-radius-md, 8px);\n  color: var(--dsw-alias-label-secondary);\n  background: transparent;\n  font: inherit;\n  font-size: 12px;\n  cursor: pointer;\n}\n.styles_viewTab span {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n}\n.styles_viewTab:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.styles_viewTabOn {\n  color: var(--dsw-alias-label-primary);\n  border-color: var(--dsw-alias-border-l2);\n  background: var(--dsw-alias-bg-layer-2);\n  font-weight: 600;\n}\n.styles_facetScroll {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  padding: 2px 10px 18px;\n  scrollbar-width: thin;\n}\n.styles_facetSection {\n  margin-top: 14px;\n}\n.styles_facetTitleRow {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 0 4px 6px;\n}\n.styles_facetTitle {\n  margin: 0;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.styles_facetClear,\n.styles_clearAll {\n  border: 0;\n  padding: 0;\n  color: var(--dsw-alias-label-tertiary);\n  background: none;\n  font: inherit;\n  font-size: 11px;\n  cursor: pointer;\n}\n.styles_facetClear:hover,\n.styles_clearAll:hover {\n  color: var(--dsw-alias-label-primary);\n}\n.styles_facetList {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  max-height: 190px;\n  overflow-y: auto;\n  scrollbar-width: thin;\n}\n.styles_facetItem {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  width: 100%;\n  padding: 6px 8px;\n  border: 0;\n  border-radius: var(--dsw-radius-sm, 6px);\n  color: var(--dsw-alias-label-secondary);\n  background: none;\n  font: inherit;\n  font-size: 12px;\n  text-align: left;\n  cursor: pointer;\n}\n.styles_facetItem:hover {\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.styles_facetItemOn {\n  color: var(--dsw-alias-label-primary);\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 13%, transparent);\n  font-weight: 600;\n}\n.styles_facetLabel {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.styles_facetCount {\n  flex: none;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n  font-variant-numeric: tabular-nums;\n}\n.styles_clearAll {\n  display: block;\n  margin: 18px 4px 0;\n  color: var(--dsw-alias-label-secondary);\n}\n.styles_listPane {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n  background: var(--dsw-alias-bg-base);\n}\n.styles_listToolbar {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex: none;\n  padding: 14px 16px 8px;\n}\n.styles_searchWrap {\n  position: relative;\n  display: flex;\n  align-items: center;\n  flex: 1;\n  min-width: 0;\n}\n.styles_searchIcon {\n  position: absolute;\n  left: 10px;\n  color: var(--dsw-alias-label-tertiary);\n  pointer-events: none;\n}\n.styles_searchInput {\n  width: 100%;\n  height: 34px;\n  padding: 0 30px 0 32px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-md, 8px);\n  outline: none;\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-bg-layer-1);\n  font: inherit;\n  font-size: 12px;\n}\n.styles_searchInput:focus {\n  border-color: var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-business-primary) 16%, transparent);\n}\n.styles_searchInput::placeholder {\n  color: var(--dsw-alias-label-tertiary);\n}\n.styles_searchClear {\n  position: absolute;\n  right: 7px;\n  display: grid;\n  place-items: center;\n  width: 20px;\n  height: 20px;\n  border: 0;\n  border-radius: 50%;\n  color: var(--dsw-alias-label-tertiary);\n  background: transparent;\n  font-size: 15px;\n  line-height: 1;\n  cursor: pointer;\n}\n.styles_searchClear:hover {\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.styles_sortSelect {\n  flex: none;\n  height: 34px;\n  max-width: 112px;\n  padding: 0 8px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-md, 8px);\n  color: var(--dsw-alias-label-secondary);\n  background: var(--dsw-alias-bg-layer-1);\n  font: inherit;\n  font-size: 12px;\n  cursor: pointer;\n}\n.styles_listSummary {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex: none;\n  padding: 0 18px 8px;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n}\n.styles_listScroll {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  padding: 0 12px 22px;\n  scrollbar-width: thin;\n}\n.styles_card {\n  display: block;\n  width: 100%;\n  margin: 0 0 8px;\n  padding: 12px 13px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-lg, 10px);\n  color: inherit;\n  background: var(--dsw-alias-bg-layer-1);\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  transition: border-color 120ms var(--ds-ease-in-out, ease), background 120ms var(--ds-ease-in-out, ease);\n}\n.styles_card:hover {\n  background: var(--dsw-alias-bg-layer-2);\n  border-color: var(--dsw-alias-border-l2);\n}\n.styles_cardOn {\n  border-color: var(--dsw-alias-state-business-primary);\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 7%, var(--dsw-alias-bg-layer-1));\n}\n.styles_cardTop {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 10px;\n}\n.styles_cardTitle {\n  display: -webkit-box;\n  overflow: hidden;\n  color: var(--dsw-alias-label-primary);\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 1.45;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 2;\n}\n.styles_cardSnippet {\n  display: -webkit-box;\n  margin: 6px 0 8px;\n  overflow: hidden;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 1.55;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 2;\n}\n.styles_cardMeta {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  min-width: 0;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n}\n.styles_cardProject,\n.styles_cardSession {\n  min-width: 0;\n  max-width: 42%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.styles_cardProject {\n  color: var(--dsw-alias-label-secondary);\n}\n.styles_cardTime {\n  margin-left: auto;\n  flex: none;\n}\n.styles_dot {\n  flex: none;\n  opacity: 0.6;\n}\n.styles_cardTags {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n  margin-top: 8px;\n}\n.styles_badge {\n  display: inline-flex;\n  align-items: center;\n  flex: none;\n  padding: 2px 6px;\n  border-radius: 999px;\n  color: var(--dsw-alias-label-secondary);\n  background: var(--dsw-alias-bg-skeleton);\n  font-size: 10px;\n  line-height: 1.4;\n  white-space: nowrap;\n}\n.styles_badgeQuote {\n  color: var(--dsw-alias-state-business-primary);\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);\n}\n.styles_tag {\n  display: inline-flex;\n  align-items: center;\n  max-width: 150px;\n  padding: 2px 6px;\n  overflow: hidden;\n  border-radius: 999px;\n  color: var(--dsw-alias-label-secondary);\n  background: var(--dsw-alias-bg-layer-2);\n  font-size: 10px;\n  line-height: 1.4;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.styles_tagMore {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 10px;\n  line-height: 1.6;\n}\n.styles_empty,\n.styles_detailEmpty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  min-height: 220px;\n  padding: 24px;\n  color: var(--dsw-alias-label-tertiary);\n  text-align: center;\n}\n.styles_empty p,\n.styles_detailEmpty p {\n  margin: 4px 0 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 13px;\n}\n.styles_empty span,\n.styles_detailEmpty span {\n  max-width: 280px;\n  font-size: 11px;\n  line-height: 1.6;\n}\n.styles_emptyIcon {\n  display: grid;\n  place-items: center;\n  width: 50px;\n  height: 50px;\n  margin-bottom: 4px;\n  border-radius: 50%;\n  color: var(--dsw-alias-label-tertiary);\n  background: var(--dsw-alias-bg-layer-2);\n}\n.styles_errorPanel {\n  margin: 20px 6px;\n  padding: 14px;\n  border: 1px solid var(--dsw-alias-state-error-primary);\n  border-radius: var(--dsw-radius-md, 8px);\n  color: var(--dsw-alias-state-error-primary);\n  font-size: 12px;\n}\n.styles_errorPanel p {\n  margin: 0 0 10px;\n}\n.styles_detailPane {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n  border-left: 1px solid var(--dsw-alias-border-l1);\n  background: var(--dsw-alias-bg-layer-1);\n}\n.styles_detail {\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n  height: 100%;\n}\n.styles_detailHeader {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  flex: none;\n  padding: 18px 18px 12px;\n  border-bottom: 1px solid var(--dsw-alias-border-l1);\n}\n.styles_detailTitleWrap {\n  min-width: 0;\n}\n.styles_detailTitle {\n  margin: 0;\n  color: var(--dsw-alias-label-primary);\n  font-size: 16px;\n  font-weight: 600;\n  line-height: 1.45;\n  overflow-wrap: anywhere;\n}\n.styles_detailBadges {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 5px;\n  margin-top: 8px;\n}\n.styles_detailActions {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n}\n.styles_primaryButton,\n.styles_dangerButton,\n.styles_iconButton,\n.styles_iconTextButton,\n.styles_textButton {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  border-radius: var(--dsw-radius-md, 8px);\n  font: inherit;\n  font-size: 12px;\n  cursor: pointer;\n}\n.styles_primaryButton {\n  min-height: 30px;\n  padding: 0 12px;\n  border: 1px solid transparent;\n  color: #fff;\n  background: var(--dsw-alias-state-business-primary);\n}\n.styles_primaryButton:hover {\n  filter: brightness(1.05);\n}\n.styles_primaryButton:disabled,\n.styles_dangerButton:disabled,\n.styles_iconButton:disabled {\n  opacity: 0.55;\n  cursor: default;\n}\n.styles_dangerButton {\n  min-height: 30px;\n  padding: 0 10px;\n  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 35%, transparent);\n  color: var(--dsw-alias-state-error-primary);\n  background: transparent;\n}\n.styles_dangerButton:hover {\n  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 9%, transparent);\n}\n.styles_dangerButtonOn {\n  color: #fff;\n  border-color: var(--dsw-alias-state-error-primary);\n  background: var(--dsw-alias-state-error-primary);\n}\n.styles_dangerButtonOn:hover {\n  color: #fff;\n  background: var(--dsw-alias-state-error-primary);\n  filter: brightness(1.05);\n}\n.styles_iconButton {\n  width: 30px;\n  height: 30px;\n  padding: 0;\n  border: 1px solid var(--dsw-alias-border-l2);\n  color: var(--dsw-alias-label-secondary);\n  background: transparent;\n}\n.styles_iconButton:hover {\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.styles_iconTextButton {\n  min-height: 30px;\n  padding: 0 9px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  color: var(--dsw-alias-label-secondary);\n  background: transparent;\n}\n.styles_iconTextButton:hover {\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.styles_textButton {\n  padding: 1px 2px;\n  border: 0;\n  color: var(--dsw-alias-link);\n  background: transparent;\n  font-size: 11px;\n}\n.styles_textButton:hover {\n  text-decoration: underline;\n}\n.styles_detailScroll {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  padding: 16px 18px 28px;\n  scrollbar-width: thin;\n}\n.styles_metaDetails {\n  margin-top: 18px;\n  border-top: 1px solid var(--dsw-alias-border-l1);\n  padding-top: 10px;\n}\n.styles_metaDetails summary {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n  line-height: 1.5;\n  cursor: pointer;\n  user-select: none;\n}\n.styles_metaDetails summary:hover {\n  color: var(--dsw-alias-label-secondary);\n}\n.styles_metaDetails[open] summary {\n  margin-bottom: 10px;\n}\n.styles_metaGrid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px 14px;\n  margin: 0 0 18px;\n  padding: 12px;\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-md, 8px);\n  background: var(--dsw-alias-bg-base);\n}\n.styles_metaDetails .styles_metaGrid {\n  margin: 0;\n}\n.styles_metaGrid div {\n  min-width: 0;\n}\n.styles_metaGrid dt {\n  margin-bottom: 3px;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 10px;\n}\n.styles_metaGrid dd {\n  margin: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  line-height: 1.5;\n  overflow-wrap: anywhere;\n}\n.styles_pathCode {\n  display: block;\n  margin-top: 2px;\n  color: var(--dsw-alias-label-tertiary);\n  font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\n  font-size: 10px;\n  overflow-wrap: anywhere;\n}\n.styles_contentSection {\n  margin-bottom: 20px;\n}\n.styles_sectionHead {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-bottom: 8px;\n}\n.styles_sectionHead h3 {\n  margin: 0;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: 0.04em;\n}\n.styles_markdown {\n  color: var(--dsw-alias-label-primary);\n  font-size: 13px;\n  line-height: 1.68;\n  overflow-wrap: anywhere;\n}\n.styles_markdown pre {\n  border-radius: var(--dsw-radius-md, 8px);\n}\n.styles_markdown table {\n  display: block;\n  max-width: 100%;\n  overflow-x: auto;\n}\n.styles_quoteBlock {\n  margin: 0;\n  padding: 12px 14px;\n  border-left: 3px solid var(--dsw-alias-state-business-primary);\n  border-radius: 0 var(--dsw-radius-md, 8px) var(--dsw-radius-md, 8px) 0;\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-bg-base);\n  font-size: 13px;\n  line-height: 1.7;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n.styles_plainText {\n  margin: 0;\n  padding: 12px;\n  overflow-x: auto;\n  border-radius: var(--dsw-radius-md, 8px);\n  background: var(--dsw-alias-bg-base);\n  font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\n  font-size: 12px;\n  line-height: 1.6;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n.styles_editorSection {\n  padding-top: 16px;\n  border-top: 1px solid var(--dsw-alias-border-l1);\n}\n.styles_field {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  margin-bottom: 12px;\n}\n.styles_fieldLabel {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n}\n.styles_input,\n.styles_textarea {\n  width: 100%;\n  padding: 7px 9px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-md, 8px);\n  outline: none;\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-bg-base);\n  font: inherit;\n  font-size: 12px;\n}\n.styles_textarea {\n  resize: vertical;\n  min-height: 78px;\n  line-height: 1.55;\n}\n.styles_input:focus,\n.styles_textarea:focus {\n  border-color: var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-business-primary) 14%, transparent);\n}\n.styles_editorActions {\n  display: flex;\n  justify-content: flex-end;\n}\n.styles_detailEmpty {\n  flex: 1;\n}\n.styles_starAction {\n  display: inline-grid;\n  place-items: center;\n  width: 24px;\n  height: 24px;\n  padding: 0;\n  border: 0;\n  border-radius: var(--dsw-radius-sm, 6px);\n  color: var(--dsw-alias-label-tertiary);\n  background: transparent;\n  cursor: pointer;\n  opacity: 0.78;\n}\n.styles_starAction:hover {\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-interactive-bg-hover);\n  opacity: 1;\n}\n.styles_starActionOn {\n  color: var(--dsw-alias-state-business-primary);\n  opacity: 1;\n}\n.styles_starActionOn:hover {\n  color: var(--dsw-alias-state-business-primary);\n}\n.styles_footerButton {\n  position: relative;\n  box-sizing: border-box;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  width: 36px;\n  height: 36px;\n  min-height: 36px;\n  margin: 4px 2px;\n  padding: 0;\n  border: 0;\n  border-radius: 12px;\n  color: var(--dsw-alias-label-secondary);\n  background: transparent;\n  font: inherit;\n  cursor: pointer;\n}\n.styles_footerButton:hover {\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.styles_footerIcon {\n  display: grid;\n  place-items: center;\n  flex: none;\n  width: 18px;\n  height: 18px;\n}\n.styles_footerCount {\n  position: absolute;\n  top: -2px;\n  right: -2px;\n  display: grid;\n  place-items: center;\n  box-sizing: border-box;\n  min-width: 15px;\n  height: 15px;\n  padding: 0 4px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 999px;\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-bg-layer-2);\n  font-size: 9px;\n  line-height: 1;\n  font-variant-numeric: tabular-nums;\n}\n.styles_selectionStar {\n  position: fixed;\n  z-index: 90;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 32px;\n  padding: 0 10px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 999px;\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-bg-layer-1);\n  box-shadow: var(--dsw-elevation-prominent, 0 8px 24px rgba(0, 0, 0, 0.18));\n  font: inherit;\n  font-size: 11px;\n  cursor: pointer;\n  animation: styles_favorites-pop 120ms var(--ds-ease-in-out, ease-out);\n}\n.styles_selectionStar:hover {\n  border-color: var(--dsw-alias-state-business-primary);\n  color: var(--dsw-alias-state-business-primary);\n}\n.styles_selectionStar:disabled {\n  opacity: 0.6;\n  cursor: default;\n}\n@keyframes styles_favorites-pop {\n  from {\n    opacity: 0;\n    transform: translateY(3px) scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n.styles_toast {\n  position: fixed;\n  z-index: 120;\n  left: 50%;\n  bottom: 30px;\n  transform: translateX(-50%);\n  max-width: min(420px, calc(100vw - 40px));\n  padding: 9px 14px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-lg, 10px);\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-bg-layer-1);\n  box-shadow: var(--dsw-elevation-prominent, 0 8px 24px rgba(0, 0, 0, 0.18));\n  font-size: 12px;\n  line-height: 1.5;\n  text-align: center;\n  pointer-events: none;\n  animation: styles_favorites-pop 140ms var(--ds-ease-in-out, ease-out);\n}\n.styles_toastError {\n  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 45%, transparent);\n  color: var(--dsw-alias-state-error-primary);\n}\n.styles_toastWarning {\n  border-color: color-mix(in srgb, #d99b2b 45%, transparent);\n  color: #b7791f;\n}\n.styles_jumpFlash {\n  animation: styles_favorites-flash 3.2s var(--ds-ease-in-out, ease-out);\n  outline: 2px solid var(--dsw-alias-state-business-primary);\n  outline-offset: 6px;\n  border-radius: var(--dsw-radius-lg, 10px);\n}\n@keyframes styles_favorites-flash {\n  0% {\n    background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 24%, transparent);\n  }\n  55% {\n    background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);\n  }\n  100% {\n    background: transparent;\n  }\n}\n@media (max-width: 1180px) {\n  .styles_columns {\n    grid-template-columns: minmax(170px, 205px) minmax(270px, 1fr) minmax(320px, 370px);\n  }\n  .styles_metaGrid {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 920px) {\n  .styles_columns {\n    grid-template-columns: minmax(280px, 1fr) minmax(320px, 400px);\n  }\n  .styles_facets {\n    display: none;\n  }\n}\n"
  for (var i = 1; i < styles.length; i++) styles[i].remove()
  if (styles.length === 0) document.head.append(el)
})();

;return module.exports}})
