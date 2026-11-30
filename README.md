# 收藏夹 · dsh-favorites

简体中文 | [English](README.en.md)

[![npm](https://img.shields.io/npm/v/@garinz/dsh-favorites)](https://www.npmjs.com/package/@garinz/dsh-favorites)
[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-0.2.3--alpha.2-4c6ef5)](https://github.com/GarinZ/dsh-favorites)

把 DSH 对话里**最终返回的那条助手回答**，或**随手划选的一段文字**，收进一个全局收藏页。以后不用翻会话，也不用重新问一遍 Agent。

适合记住那些“问过一次就够了，但总忘”的信息：项目路径、启动命令、部署步骤、一段配置、一个结论。

![收藏夹概览](https://raw.githubusercontent.com/GarinZ/dsh-favorites/main/docs/screenshots/overview.png)

## 功能

- **两个入口** — 助手最终回答下方的星标；在回答里划选文字后出现的浮星。
- **全局收藏页** — 左下角星形图标进入，悬停显示名称和数量；不绑定某个会话，左上角「返回」回到进入前的页面和会话。
- **完整渲染** — 整条回答用 DSH 自带 Markdown 渲染，代码块、表格、链接、公式都保留。
- **分组筛选** — 按项目、会话、标签、来源、时间筛选；支持最新、最早、按项目、按会话排序。
- **关键词搜索** — 标题、正文、划选内容、备注、标签、项目路径、会话标题。
- **标签和备注** — 给收藏补上“启动命令”“项目路径”之类的线索。
- **归档** — 暂时不看的收藏移到归档，不删除。
- **跳回原消息** — 打开原会话，滚动到收藏的那一轮并短暂高亮。
- **消息信息默认收起** — 项目路径、会话、时间、轮次等放在详情底部，需要时再展开。

## 解决什么问题

| 以前 | 现在 |
| --- | --- |
| 启动命令散在某个会话里，靠记忆和搜索翻回去 | 星标一下，全局收藏页按项目/标签找到 |
| 只记得“好像问过部署步骤” | 关键词搜标题、正文、备注和路径 |
| 找到收藏却不知道是哪次对话 | 打开原会话，直接滚到那一轮 |
| 收藏越积越多，没法整理 | 标签、备注、归档、按项目分组 |

## 安装

要求 DSH `>=0.2.3-alpha.2 <0.3.0`，Node `>=22.15`。

从 npm 安装：

```bash
dsh plugin --profile desktop add @garinz/dsh-favorites
```

从 GitHub 安装：

```bash
dsh plugin --profile desktop add github:GarinZ/dsh-favorites
```

本地开发时用目录：

```bash
dsh plugin --profile desktop add /absolute/path/to/dsh-favorites
```

安装后需要**完整退出并重新打开 DSH**，让 Host 半区和浏览器半区都重新加载。

## 使用

1. 助手回答完成后，点回答下方的 ☆，整条回答进入收藏夹；再点一次取消。
2. 在助手回答里划选一段文字，点浮出的「收藏」按钮，只保存这段文字。
3. 点左下角星形图标打开全局页。左栏按项目/会话/标签/来源/时间筛选，中间搜索和排序，右栏看全文、补标签备注、打开原会话、归档或删除。
4. 左上角「返回」回到进入收藏夹前的页面和会话。

> 星标只对“一轮里最终返回的助手回答”生效。点在中间过程或工具调用上会提示只能收藏最终回答。

## 兼容性

| 环境 | 结果 |
| --- | --- |
| DSH 0.2.3-alpha.2 · macOS Desktop | 已测试（2026-11-26）：星标、划选、全局页、搜索、筛选、归档、删除、跳回 |
| DSH 0.2.3-alpha.2 · Web profile（隔离 DSH_HOME） | 已测试（2026-11-26）：同一套功能 |
| DSH 0.2.3-alpha.3 | 声明兼容，未实测 |
| DSH 0.2.2 及更早 | 不支持：没有 WebServer 路由鉴权 |
| Windows / Linux | 未实测 |

跳回原消息依赖 DSH 的客户端 DOM 锚点（`data-chat-turn`、`data-chat-flow-kind`、`[data-conversation-scroll]`）。这些不是公开 API，DSH 升级后需要回归测试；找不到目标时会退回“只打开会话”。

## 数据

收藏保存在本机：

```
$DSH_HOME/storages/dsh-favorites/items.json
```

每条收藏包含会话 id、消息 id、轮次、seq、项目路径、会话标题、正文、标签、备注、归档状态和时间。数据不上传，不写入会话事件，也不会发给模型。

删除插件不会自动删除这个文件；确认不再需要时可以手动删除。

## 安全

- `/api/favorites/*` 的 5 条路由都显式声明 `auth: 'required'`，并只接受 `peer.principal.kind === 'owner'` 的本机所有者；未登录请求由 DSH 返回 401，非所有者请求返回 403。
- 这依赖 DSH 0.2.3 起的 WebServer 路由鉴权和 Host/Origin 校验。`engines.dsh` 从 `0.2.3-alpha.2` 开始，旧版本不会加载插件。
- 收藏只落在本机 JSON，不上传、不写入会话事件、不进入模型上下文。

## 实现方式

- Host 半区只做三件事：通过 `sessionQuery` 读取被收藏的那条回答、维护 JSON 存储、注册 `/api/favorites/*` 路由。
- 浏览器半区注册四个位置：左下角入口、全局 `main` 页、助手回答星标、选区浮星。它不替换任何内置插件，也不 fork 内置 store。
- 跳回时先 `loadThrough(seq)` 补齐历史，再按 turn 找到对话 DOM 锚点，滚动并高亮。

## 已知限制

- 只收藏助手最终回答的文本；工具调用、思考过程、中间步骤不收藏。
- 回答里只有图片没有文字时，没有可收藏的文本。
- 不收藏用户消息：DSH 的 `conversation.chat.user.before` 没有 messageId，无法稳定定位；可以用划选保存覆盖这个场景。
- 暂不做语义搜索、语音搜索、跨设备同步。
- 全局页只有一个入口，不支持多标签页并排。

## 开发

```bash
node build.mjs
```

`build.mjs` 把 `src/client/index.tsx` 编成 `client.js`，CSS 内联，先做注册冒烟测试再原子替换。Host 半区是 `index.js`。

发布检查：

```bash
node /path/to/dsh-plugin-pipeline/scripts/check-manifest.mjs .
npm pack --dry-run
```

## License

MIT
