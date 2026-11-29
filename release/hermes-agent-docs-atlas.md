# Hermes Agent 官方中文文档 · 全景索引

> 共 252 个页面 · 同步日期 2026-11-29 · 按官方栏目组织
> 官方入口：<https://hermes-agent.nousresearch.com/docs/zh-Hans/>

这份索引由配套教程的抓取结果生成，用于离线查阅页面标题、栏目与关键小节；点击标题可打开官方原文。网站内的「文档全景」支持搜索与筛选。

## 起步（8 页）

| # | 页面 | 关键小节 |
| --- | --- | --- |
| 1 | [安装](https://hermes-agent.nousresearch.com/docs/zh-Hans/getting-started/installation) | 快速安装 · 一行安装命令（Linux / macOS / WSL2） · Windows（原生，PowerShell） |
| 2 | [快速入门](https://hermes-agent.nousresearch.com/docs/zh-Hans/getting-started/quickstart) | 更喜欢看视频？ · 适用人群 · 最快路径 |
| 3 | [学习路径](https://hermes-agent.nousresearch.com/docs/zh-Hans/getting-started/learning-path) | 如何使用本页 · 按经验水平 · 按使用场景 |
| 4 | [更新与卸载](https://hermes-agent.nousresearch.com/docs/zh-Hans/getting-started/updating) | 更新 · 捆绑桌面应用更新 · 更新过程 |
| 5 | [Nix & NixOS 安装配置](https://hermes-agent.nousresearch.com/docs/zh-Hans/getting-started/nix-setup) | PM 固定版本 · 前提条件 · 快速开始（任意 Nix 用户） |
| 6 | [Official Domains & Phishing Safety](https://hermes-agent.nousresearch.com/docs/zh-Hans/getting-started/official-domains) | Official sources · Installing from an official source · Not official |
| 7 | [Platform Support](https://hermes-agent.nousresearch.com/docs/zh-Hans/getting-started/platform-support) | Tier 1 · Tier 2 · Build targets and support priority |
| 8 | [Android / Termux](https://hermes-agent.nousresearch.com/docs/zh-Hans/getting-started/termux) | 在 Android 上使用 Termux · 安装 · 数据、更新和卸载 |

## 使用 Hermes（33 页）

| # | 页面 | 关键小节 |
| --- | --- | --- |
| 1 | [CLI 界面](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/cli) | 运行 CLI · 界面布局 · 状态栏 |
| 2 | [TUI](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/tui) | 启动 · 为什么选择 TUI · 可折叠的 banner 区块 |
| 3 | [配置](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/configuration) | 目录结构 · 管理配置 · 配置优先级 |
| 4 | [配置模型](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/configuring-models) | Models 页面 · 设置主模型 · 设置辅助模型 |
| 5 | [Sessions（会话）](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/sessions) | Session 的工作原理 · 哪些内容计入上下文 · Session 来源 |
| 6 | [Profiles：运行多个 Agent](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/profiles) | 什么是 profile？ · Profile、agent 与 bot · 快速开始 |
| 7 | [Git Worktrees](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/git-worktrees) | 为什么在 Hermes 中使用 Worktrees？ · 快速开始：创建 Worktree · 并行运行多个 Agent |
| 8 | [Docker](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/docker) | Hermes Agent — Docker · 镜像标签和更新 · 快速开始 |
| 9 | [安全](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/security) | 概述 · 危险命令审批 · 审批模式 |
| 10 | [检查点与 /rollback](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/checkpoints-and-rollback) | 触发检查点的条件 · 快速参考 · 检查点的工作原理 |
| 11 | [Backup & Transfer](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/backup-and-transfer) | Back up · Transfer to Hermes Cloud · From the command line |
| 12 | [Bot 模式](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/bot-mode) | Bots 面板 · 把 Bot 整理进分区 · 创建一个 Bot |
| 13 | [Hermes Desktop](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/desktop) | Install · Use the Desktop workspace from a browser · Open it from your phone or another computer |
| 14 | [Egress proxy](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/egress) |  |
| 15 | [Egress credential-injection proxy (iron-proxy)](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/egress/iron-proxy) | What it is · What it is not · Quick start |
| 16 | [Network Egress Isolation (Docker)](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/egress/network-isolation) | Network Egress Isolation for Docker Deployments · Threat Model · Architecture |
| 17 | [Import from Other Agents](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/import-from-other-agents) | The easy way: hermes setup · By hand · What gets imported |
| 18 | [Local Models](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/local-models) | Desktop availability and downloads · Getting started · How Hermes picks what to download |
| 19 | [Managed Scope](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/managed-scope) | Where it lives · Relocating the directory · Precedence |
| 20 | [Connecting Desktop to Many Hermes Instances](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/multi-connection-desktop) | Where to find it · The gateway registry · Organizing session groups |
| 21 | [Running Many Gateways at Once](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/multi-profile-gateways) | When to use this · Quick start · Alternative: one gateway for all profiles (multiplexing) |
| 22 | [Profile 分发：共享完整 Agent](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/profile-distributions) | 这意味着什么 · 为什么选择 git？ · 什么时候应该使用分发？ |
| 23 | [Remote Config](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/remote-config) | Turning it on · What changes · Managed scope |
| 24 | [Secrets](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/secrets) |  |
| 25 | [Bitwarden Secrets Manager](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/secrets/bitwarden) | 工作原理 · 为什么使用机器账户（以及为什么没有双因素认证提示） · 设置 |
| 26 | [Command Helper Secret Source](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/secrets/command) | How it works · Config · Security model |
| 27 | [1Password](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/secrets/onepassword) | How it works · Authentication · Bootstrap token |
| 28 | [Session Storage Recovery](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/session-storage-recovery) | Session storage recovery · The fix in three steps · Do not |
| 29 | [Google Workspace — Gmail、Calendar、Drive、Sheets 与 Docs](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/skills/google-workspace) | Google Workspace Skill · 配置 · Gmail |
| 30 | [Switching to a Source Install](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/switching-to-source) | Switching to a source install · 1. Back up and stop the old runtime · 2. Clone an independent checkout |
| 31 | [Which File Does What?](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/which-file-does-what) | The Master Table · "Why did it forget what I just said?" · Common Mix-Ups |
| 32 | [Windows（原生）指南](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/windows-native) | 快速安装 · MSIX / App Installer 和 Microsoft Store · 源码安装程序实际做了什么 |
| 33 | [Windows (WSL2) 指南](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/windows-wsl-quickstart) | 为什么选择 WSL2（而非原生 Windows） · 安装 WSL2 · 发行版选择 |

## 核心功能（36 页）

| # | 页面 | 关键小节 |
| --- | --- | --- |
| 1 | [功能概览](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/overview) | 核心功能 · 自动化 · 媒体与网络 |
| 2 | [工具与工具集](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/tools) | 可用工具 · 使用工具集 · 终端后端 |
| 3 | [Skills 系统](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/skills) | 使用 Skills · 渐进式披露 · SKILL.md 格式 |
| 4 | [Curator](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/curator) | 运行方式 · 配置 · 在更便宜的辅助模型上运行审查 |
| 5 | [持久化记忆](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/memory) | 工作原理 · 记忆在系统 Prompt 中的呈现方式 · Memory 工具操作 |
| 6 | [Memory Providers](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/memory-providers) | 快速开始 · 工作原理 · 可用提供者 |
| 7 | [上下文文件](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/context-files) | 支持的上下文文件 · AGENTS.md · 渐进式子目录发现 |
| 8 | [Context References](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/context-references) | 支持的引用类型 · 使用示例 · CLI Tab 补全 |
| 9 | [个性与 SOUL.md](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/personality) | SOUL.md 的工作方式 · 重要行为 · 此设计的原因 |
| 10 | [Plugins](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/plugins) | 快速概览 · 最小可运行示例 · 插件能做什么 |
| 11 | [内置插件](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/built-in-plugins) | 发现机制 · 内置插件默认不启用 · 当前附带的插件 |
| 12 | [Bot Screen](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/bot-screen) | Requirements · Baking the packages into a container image · Using it |
| 13 | [Codex App-Server 运行时（可选）](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/codex-app-server-runtime) | Codex App-Server 运行时 · 为什么使用 · 模型实际拥有哪些工具 |
| 14 | [电脑操控](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/computer-use) | 电脑操控（macOS） · 工作原理 · 启用 |
| 15 | [Passwords & Logins](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/credential-vault) | What it looks like · Desktop preview or managed browser · Two-factor codes |
| 16 | [可交付成果模式（聊天中的 Artifacts）](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/deliverable-mode) | 可交付成果模式 · 工作原理 · 支持的文件扩展名 |
| 17 | [Document Extraction](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/document-extraction) | Supported formats · Scanned PDFs: the coverage warning |
| 18 | [扩展 Dashboard](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/extending-the-dashboard) | 目录 · 主题 · 快速上手——你的第一个主题 |
| 19 | [Session Heartbeats](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/heartbeat) | Session Heartbeats (now /loop ) · Heartbeats you already set |
| 20 | [Kanban Multi-Gateway Deployment](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/kanban-multi-gateway) | Multi-gateway deployment · Single-dispatcher posture · Configuration |
| 21 | [Kanban worker lanes（工作者通道）](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/kanban-worker-lanes) | 层级结构 · 通道需提供的内容 · 1. assignee 字符串 |
| 22 | [Language Packs](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/language-packs) | Where languages come from · Using a pack · Writing a pack |
| 23 | [Recurring Loops](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/loops) | Recurring Loops ( /loop ) · When to use it · Quick start |
| 24 | [LSP — 语义诊断](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/lsp) | 语言服务器协议（LSP） · LSP 的触发时机 · 工作区信任 |
| 25 | [Mixture of Agents](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/mixture-of-agents) | Select a MoA preset as your model · Slash command shortcut · How it works in the agent loop |
| 26 | [Pets (Petdex Mascots)](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/pets) | Pets · How it works · Rendering |
| 27 | [Plugin Catalog](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/plugin-catalog) | What's in an entry · Trust model · Installing from the catalog |
| 28 | [皮肤与主题](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/skins) | 切换皮肤 · 内置皮肤 · 可配置键完整列表 |
| 29 | [Spotify](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/spotify) | 安装 · 前提条件 · 设置 |
| 30 | [订阅代理](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/subscription-proxy) | 快速开始 · 1. 登录你的提供商（仅需一次） · 2. 启动代理 |
| 31 | [Nous Tool Gateway（工具网关）](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/tool-gateway) | 包含能力 · 资格与账号 · 如何启用 Tool Gateway |
| 32 | [Tool Search](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/tool-search) | How it works · When does it activate? · Configuration |
| 33 | [Wake Word](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/wake-word) | Wake Word ("Hey Hermes") · How it works · Remote desktop (client capture) |
| 34 | [Web Dashboard](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/web-dashboard) | 快速开始 · 选项 · 前置条件 |
| 35 | [网页搜索与提取](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/web-search) | 后端 · web_extract 如何处理长页面 · 当截断带来不便时 |
| 36 | [X (Twitter) 搜索](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/x-search) | 认证 · 启用工具 · 配置 |

## 自动化（8 页）

| # | 页面 | 关键小节 |
| --- | --- | --- |
| 1 | [定时任务（Cron）](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/cron) | Cron 当前能做什么 · 创建定时任务 · 在聊天中使用 /cron |
| 2 | [子智能体委派](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/delegation) | 后台进程的生命周期 · 单任务 · 并行批处理 |
| 3 | [Kanban（多 Agent 看板）](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/kanban) | Kanban — 多 Agent 配置文件协作 · 两个操作界面：模型通过工具交互，你通过 CLI 交互 · Kanban 与 delegate_task 的对比 |
| 4 | [Kanban 教程](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/kanban-tutorial) | 准备工作 · 看板概览 · 平铺视图 |
| 5 | [持久目标](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/goals) | 持久目标（ /goal ） · 适用场景 · 快速开始 |
| 6 | [代码执行](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/code-execution) | 代码执行（程序化工具调用） · 工作原理 · Agent 何时使用此功能 |
| 7 | [Event Hooks](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/hooks) | Gateway Event Hooks · 创建 Hook · 可用事件 |
| 8 | [批量处理](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/batch-processing) | 概述 · 快速开始 · 数据集格式 |

## 媒体与网页（5 页）

| # | 页面 | 关键小节 |
| --- | --- | --- |
| 1 | [语音模式](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/voice-mode) | 前提条件 · 概览 · 环境要求 |
| 2 | [浏览器自动化](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/browser) | browser_exec 的工作方式 · 本地 Chromium（默认） · 有头模式（可见浏览器窗口） |
| 3 | [视觉与图像粘贴](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/vision) | 工作原理 · 粘贴方式 · /paste 命令 |
| 4 | [文生图（Image Generation）](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/image-generation) | 支持的模型 · 配置 · 获取 FAL API Key |
| 5 | [语音与 TTS](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/tts) | 文字转语音（TTS） · 平台投递方式 · 配置 |

## 消息平台（35 页）

| # | 页面 | 关键小节 |
| --- | --- | --- |
| 1 | [消息网关](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging) | 平台对比 · 架构 · 有意静默令牌 |
| 2 | [Telegram](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/telegram) | Telegram 设置 · 第一步：通过 BotFather 创建机器人 · 第二步：自定义机器人（可选） |
| 3 | [Discord](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/discord) | Discord 设置 · Hermes 的行为方式 · Discord Gateway（网关）模型 |
| 4 | [Slack](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/slack) | Slack 设置 · 概述 · 第一步：创建 Slack 应用 |
| 5 | [WhatsApp](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/whatsapp) | WhatsApp 配置 · 两种模式 · 前置条件 |
| 6 | [Signal](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/signal) | Signal 配置 · 前提条件 · 安装 signal-cli |
| 7 | [电子邮件](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/email) | 电子邮件设置 · 前提条件 · Gmail 设置 |
| 8 | [SMS (Twilio)](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/sms) | SMS 设置（Twilio） · 前提条件 · 第一步：获取 Twilio 凭据 |
| 9 | [Matrix](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/matrix) | Matrix 设置 · Hermes 的行为方式 · Matrix 中的会话模型 |
| 10 | [Mattermost](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/mattermost) | Mattermost 配置 · Hermes 的行为方式 · Mattermost 中的会话模型 |
| 11 | [Home Assistant](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/homeassistant) | Home Assistant 集成 · 安装 · 配置 |
| 12 | [Webhooks](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/webhooks) | 视频教程 · 快速开始 · 设置 |
| 13 | [A2A (Agent-to-Agent)](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/a2a) | When to use A2A · Enable · Outbound: calling other agents |
| 14 | [BlueBubbles（iMessage）](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/bluebubbles) | 前提条件 · 配置步骤 · 1. 安装 BlueBubbles Server |
| 15 | [Buzz](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/buzz) | Prerequisites · Configure Hermes · Option A — config.yaml |
| 16 | [DingTalk](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/dingtalk) | 安装 |
| 17 | [飞书 / Lark](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/feishu) | 安装 |
| 18 | [Google Chat](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/google_chat) | Google Chat 设置 · 概览 · 第一步：创建或选择 GCP 项目 |
| 19 | [IRC](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/irc) | Prerequisites · Configure Hermes · Option A — config.yaml |
| 20 | [LINE](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/line) | LINE 配置 · 机器人响应方式 · 第一步：创建 LINE Messaging API 频道 |
| 21 | [Microsoft Graph Webhook 监听器](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/msgraph-webhook) | 前提条件 · 快速开始 · 配置 |
| 22 | [ntfy](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/ntfy) | 前提条件 · 配置 Hermes · 通过设置向导 |
| 23 | [Open WebUI](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/open-webui) | Open WebUI 集成 · 架构 · 快速设置 |
| 24 | [Photon iMessage](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/photon) | Architecture · Prerequisites · First-time setup |
| 25 | [QQ Bot](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/qqbot) | 安装 |
| 26 | [Raft](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/raft) | Raft Setup · Prerequisites · Setup |
| 27 | [Hermes Relay](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/relay) | Hermes Relay (Connector) · When to use Relay · Enrollment |
| 28 | [SimpleX Chat](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/simplex) | 前提条件 · 安装 simplex-chat · 启动守护进程 |
| 29 | [Microsoft Teams](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/teams) | Microsoft Teams 设置 · 机器人的响应方式 · 第一步：安装 Teams CLI |
| 30 | [Teams 会议](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/teams-meetings) | Microsoft Teams 会议 · 功能说明 · 前提条件 |
| 31 | [WeCom（企业微信）](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/wecom) | 安装 |
| 32 | [WeCom 回调（自建应用）](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/wecom-callback) | 安装 |
| 33 | [Weixin（微信）](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/weixin) | 安装 · 配置 |
| 34 | [WhatsApp Business (Cloud API)](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/whatsapp-cloud) | WhatsApp Business Cloud API Setup · Quick start · Prerequisites |
| 35 | [Yuanbao](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/yuanbao) | 安装 |

## 集成（12 页）

| # | 页面 | 关键小节 |
| --- | --- | --- |
| 1 | [集成](https://hermes-agent.nousresearch.com/docs/zh-Hans/integrations) | AI 提供商与路由 · 工具服务器（MCP） · 网页搜索后端 |
| 2 | [AI 提供商](https://hermes-agent.nousresearch.com/docs/zh-Hans/integrations/providers) | 推理提供商 · Nous Portal · 模型管理的两个命令 |
| 3 | [MCP（模型上下文协议）](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/mcp) | MCP 能给你带来什么 · 快速开始 · 两种 MCP 服务器 |
| 4 | [ACP 宿主集成](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/acp) | Hermes 在 ACP 模式下暴露的内容 · 安装 · 启动 ACP 服务器 |
| 5 | [API 服务器](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/api-server) | 快速开始 · 1. 启用 API 服务器 · 2. 启动 gateway |
| 6 | [Honcho Memory](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/honcho) | Honcho 新增了什么 · 设置 · 架构 |
| 7 | [Provider Routing](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/provider-routing) | 配置 · 选项 · sort |
| 8 | [备用提供商](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/fallback-providers) | 主模型备用 · 配置 · 支持的提供商 |
| 9 | [凭证池](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/credential-pools) | 工作原理 · 快速开始 · 交互式管理 |
| 10 | [Buzz 集成](https://hermes-agent.nousresearch.com/docs/zh-Hans/integrations/buzz) | ① Buzz Desktop 托管运行时 · ② 中继桥接（buzz-acp + ACP） · ③ 原生网关平台（完整 Hermes 推荐） |
| 11 | [NeMo Relay](https://hermes-agent.nousresearch.com/docs/zh-Hans/integrations/nemo-relay) | What gets recorded · Reading one run · What is not automatically recorded |
| 12 | [Nous Portal](https://hermes-agent.nousresearch.com/docs/zh-Hans/integrations/nous-portal) | 订阅包含的内容 · 300+ 前沿模型，统一账单 · Nous Tool Gateway |

## 指南与教程（35 页）

| # | 页面 | 关键小节 |
| --- | --- | --- |
| 1 | [技巧与最佳实践](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/tips) | 获得最佳结果 · 明确说明你的需求 · 预先提供上下文 |
| 2 | [在 Mac 上运行本地 LLM](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/local-llm-on-mac) | 选择模型 · 方案 A：llama.cpp · 安装 |
| 3 | [教程：每日简报机器人](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/daily-briefing-bot) | 教程：构建每日简报机器人 · 我们要构建什么 · 前提条件 |
| 4 | [教程：团队 Telegram 助手](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/team-telegram-assistant) | 搭建团队 Telegram 助手 · 我们要构建什么 · 前提条件 |
| 5 | [将 Hermes 作为 Python 库使用](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/python-library) | 安装 · 基本用法 · 完整对话控制 |
| 6 | [在 Hermes 中使用 MCP](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/use-mcp-with-hermes) | 何时应该使用 MCP？ · 心智模型 · 第一步：安装 MCP 支持 |
| 7 | [在 Hermes 中使用语音模式](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/use-voice-mode-with-hermes) | 语音模式适合哪些场景 · 选择你的语音模式方案 · 第一步：确保普通 Hermes 先正常运行 |
| 8 | [在 Hermes 中使用 SOUL.md](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/use-soul-with-hermes) | SOUL.md 的用途 · SOUL.md 不适用的内容 · 文件位置 |
| 9 | [用 Cron 自动化一切](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/automate-with-cron) | 模式一：网站变更监控 · 模式二：每周报告 · 模式三：GitHub 仓库监控 |
| 10 | [使用 Skills](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/work-with-skills) | 查找 Skills · 搜索 Skill · Skills Hub |
| 11 | [委托与并行工作](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/delegation-patterns) | 何时委托 · 模式：并行研究 · 模式：代码审查 |
| 12 | [教程：GitHub PR 审查 Agent](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/github-pr-review-agent) | 教程：构建 GitHub PR 审查 Agent · 前提条件 · 第一步：验证配置 |
| 13 | [Give Your Agent Its Own Email Address](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/agent-email-address) | 1. Create a dedicated account · 2. Install and configure Himalaya · 3. Poll the inbox on a schedule |
| 14 | [自动化蓝图](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/automation-blueprints) | 开发工作流 · 每晚待办事项分类 · 自动 PR 代码审查 |
| 15 | [AWS Bedrock](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/aws-bedrock) | 前提条件 · 快速开始 · 配置 |
| 16 | [Microsoft Foundry](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/azure-foundry) | 前提条件 · 快速开始 · Microsoft Entra ID（无密钥，RBAC）——推荐 |
| 17 | [纯脚本 Cron 任务（无 LLM）](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/cron-script-only) | 纯脚本 Cron 任务 · 适用场景 · 通过聊天创建 |
| 18 | [Cron 故障排查](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/cron-troubleshooting) | 任务未触发 · 检查 1：确认任务存在且处于活跃状态 · 检查 2：确认调度表达式正确 |
| 19 | [Desktop Native Sign-In (RFC 8252)](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/desktop-native-signin) | Why native sign-in · How it works · Capability detection & fallback |
| 20 | [Google Gemini](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/google-gemini) | 前提条件 · 快速开始 · 配置 |
| 21 | [Google Vertex AI](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/google-vertex) | Prerequisites · Quick Start · Configuration |
| 22 | [使用 Ollama 在本地运行 Hermes — 零 API 费用](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/local-ollama-setup) | 问题所在 · 本指南解决什么 · 所需条件 |
| 23 | [Manage Hermes Cloud with MCP](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/manage-hermes-cloud-with-mcp) | What you can do with it · Prerequisites · Step 1: add the server |
| 24 | [注册 Microsoft Graph 应用程序](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/microsoft-graph-app-registration) | 前提条件 · 步骤 1：创建应用注册 · 步骤 2：创建客户端密钥 |
| 25 | [从 OpenClaw 迁移](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/migrate-from-openclaw) | 快速开始 · 选项 · 迁移内容 |
| 26 | [MiniMax OAuth](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/minimax-oauth) | 概览 · 前提条件 · 快速开始 |
| 27 | [SSH / 远程主机上的 OAuth](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/oauth-over-ssh) | 快速概览 · 哪些提供商需要此操作 · 为什么监听器不能直接绑定 0.0.0.0 |
| 28 | [操作 Teams 会议流水线](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/operate-teams-meeting-pipeline) | 核心操作员命令 · 验证配置快照 · 检查 token 健康状态 |
| 29 | [将脚本输出推送到消息平台](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/pipe-script-output) | 快速开始 · 参数参考 · 目标格式 |
| 30 | [通过 Nous Portal 运行 Hermes Agent](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/run-hermes-with-nous-portal) | 前提条件 · 1. 获取订阅 · 2. 运行一键配置 |
| 31 | [Run Nemotron 3 Ultra free in Hermes Agent](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/run-nemotron-3-ultra-free) | Option A — Desktop app (recommended) · 1. Download and install · 2. Connect Nous Portal |
| 32 | [Running Hermes on a Personal or Work Machine](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/secure-hermes-on-a-work-machine) | What the Defaults Already Protect · Tightening for a Shared or Work Machine · Switch approvals to manual |
| 33 | [Troubleshooting: "My Agent Feels Dumber"](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/troubleshooting-agent-quality) | 1. Check which model the session is actually using · 2. Check context usage · 3. Verify the detected context length |
| 34 | [使用 Webhook 自动发布 GitHub PR 评论](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/webhook-github-pr-review) | 前提条件 · 第一步——启用 webhook 平台 · 第二步——启动 gateway |
| 35 | [xAI Grok OAuth（SuperGrok / X Premium+）](https://hermes-agent.nousresearch.com/docs/zh-Hans/guides/xai-grok-oauth) | 概览 · 前提条件 · 快速开始 |

## 开发者指南（65 页）

| # | 页面 | 关键小节 |
| --- | --- | --- |
| 1 | [贡献指南](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/contributing) | 贡献优先级 · 常见贡献路径 · 开发环境配置 |
| 2 | [架构](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/architecture) | 系统概览 · 目录结构 · 数据流 |
| 3 | [Agent Loop 内部机制](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/agent-loop) | 核心职责 · 两个入口点 · API 模式 |
| 4 | [Prompt 组装](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/prompt-assembly) | 已缓存的系统 prompt 层 · 具体示例：组装后的系统 prompt · SOUL.md 在 prompt 中的位置 |
| 5 | [上下文压缩与缓存](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/context-compression-and-caching) | 可插拔上下文引擎 · 双重压缩系统 · 1. Gateway 会话清理（85% 阈值） |
| 6 | [Gateway 内部机制](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/gateway-internals) | 关键文件 · 架构概览 · 消息流程 |
| 7 | [会话存储](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/session-storage) | Hermes home 与 profile 隔离 · 测试隔离守卫 · 架构概览 |
| 8 | [Provider 运行时解析](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/provider-runtime) | 解析优先级 · Provider · 运行时解析的输出 |
| 9 | [添加工具](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/adding-tools) | 概述 · 第一步：创建内置工具文件 · 关键规则 |
| 10 | [添加 Provider](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/adding-providers) | 心智模型 · 首先选择实现路径 · 路径 A——OpenAI 兼容 provider |
| 11 | [添加平台适配器](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/adding-platform-adapters) | 架构概览 · Plugin 路径（推荐） · plugin.yaml |
| 12 | [创建 Skill](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/creating-skills) | 应该创建 Skill 还是 Tool？ · Skill 目录结构 · SKILL.md 格式 |
| 13 | [扩展 CLI](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/extending-the-cli) | 扩展点 · 快速开始：包装 CLI · Hook 参考 |
| 14 | [ACP 内部机制](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/acp-internals) | 启动流程 · 主要组件 · HermesACPAgent |
| 15 | [Billing Lifecycle (TUI)](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/billing-lifecycle) | Billing lifecycle: client-side state, errors, and recovery · 1. billing.state shapes → render · 2. Refusal codes ( renderBillingError , in code order) |
| 16 | [Browser Provider Plugins](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/browser-provider-plugin) | Building a Browser Provider Plugin · How it fits together · Discovery |
| 17 | [Browser CDP Supervisor — 设计文档](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/browser-supervisor) | 问题 · 后端能力矩阵（2026-04-23 实测验证） · 架构 |
| 18 | [Browser Vault Plugins](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/browser-vault-plugin) | Registering a backend · Who can register a backend · Isolation rules |
| 19 | [Chronos Managed-Cron Contract](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/chronos-managed-cron-contract) | Chronos managed-cron — agent ↔ NAS wire contract · Trust model (read this first) · Endpoint 1 — POST /api/agent-cron/provision (agent → NAS) |
| 20 | [CLI Internals](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/cli-internals) | Update pipeline · Nous sign-in · Guest handoff after a sign-in |
| 21 | [Codebase Ownership Map](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/codebase-ownership) |  |
| 22 | [Background completion backlogs](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/completion-backlog-delivery) | Consumers and ownership · Local validation and its limits |
| 23 | [Config Backend Seam](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/config-backend) | Helpers · Lints |
| 24 | [Context Engine 插件](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/context-engine-plugin) | 构建 Context Engine 插件 · 工作原理 · 目录结构 |
| 25 | [Cron 内部机制](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/cron-internals) | 关键文件 · 调度模型 · 任务存储 |
| 26 | [Delegation Provider Plugins](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/delegation-provider-plugin) | Skeleton · The interface · Routes |
| 27 | [Desktop Plugin SDK (@hermes/plugin-sdk)](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/desktop-plugin-sdk) | Desktop Plugin SDK · Mental model · Two delivery modes |
| 28 | [Egress proxy internals](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/egress-internals) | Module layout · Lifecycle · Security invariants |
| 29 | [Classic gateway client](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/gateway-classic-cli) | Classic gateway client (initial migration) · Launch options · Current parity limits — not full classic CLI parity |
| 30 | [Gateway command parity](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/gateway-command-parity) | Gateway command parity (local sessions) |
| 31 | [Gateway local sessions](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/gateway-local-sessions) | Gateway-owned fresh local sessions · Naming the client · Deliberate behavior change: shared operator access |
| 32 | [Gateway Monitoring](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/gateway-monitoring) | What gets exported · Enabling · Collecting into DataDog |
| 33 | [Gateway Session Lifecycle](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/gateway-session-lifecycle) | Session Lifecycle · Overview · 1. SessionSource — Message Origin Descriptor |
| 34 | [Gateway over SSH: client contract](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/gateway-ssh-clients) | hermes gateway tickets --probe --json · hermes gateway tickets --serve --json · Profiles |
| 35 | [Hosted rooms across local profile owners](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/hosted-profile-owners) |  |
| 36 | [图像生成 Provider 插件](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/image-gen-provider-plugin) | 构建图像生成 Provider 插件 · 发现机制 · 目录结构 |
| 37 | [macOS bundle updates](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/macos-bundle-updates) | Feed contract · Client lifecycle · Release environment |
| 38 | [Memory Provider 插件](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/memory-provider-plugin) | 构建 Memory Provider 插件 · 目录结构 · MemoryProvider 抽象基类 |
| 39 | [Micro-compaction](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/micro-compaction) | What it does · Your messages are never compacted · What it never touches |
| 40 | [Middleware](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/middleware) | Hermes Middleware · Contract · Execution Order |
| 41 | [模型提供商插件](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/model-provider-plugin) | 构建模型提供商插件 · 发现机制 · 目录结构 |
| 42 | [Multiplexing Gateway Internals](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/multiplexing-gateway) | Multiplexing Gateway · Overview · The mode flag |
| 43 | [Observer Hooks](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/observer-hooks) | Hermes Observer Hooks · Contract · Correlation IDs |
| 44 | [Plugin LLM 访问](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/plugin-llm-access) | 最简调用 · 更完整的对话示例 · 结构化输出 |
| 45 | [构建 Hermes 插件](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/plugins) | hermes_state 已弃用：改用存储接口 · 你将构建什么 · 第一步：创建插件目录 |
| 46 | [Application declarations](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/plugins/application-declarations) | app — how to find the application on each OS · requires — what the server needs before it is offered · Availability: the one evaluation every reader uses |
| 47 | [Submitting to the Plugin Catalog](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/plugins/catalog-submission) | Before you submit · Opening the PR · Admission rules |
| 48 | [Public plugin API](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/plugins/public-api) |  |
| 49 | [PM audit remediation status](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/pm-audit-status) | Runtime repairs after the documentation audit · Implemented repairs · Closure implementation |
| 50 | [程序化集成](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/programmatic-integration) | ACP（Agent Client Protocol） · TUI Gateway JSON-RPC · 方法目录（精选） |
| 51 | [Relay ↔ Connector Contract](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/relay-connector-contract) | Relay ↔ Connector Contract (v1, EXPERIMENTAL) · 1. Handshake · 2. CapabilityDescriptor (handshake payload) |
| 52 | [Relay Shared Metrics](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/relay-shared-metrics) | NeMo Relay Shared Metrics · Runtime Dependency and Data Boundary · Session-Span Segmentation for Continuous Sessions |
| 53 | [Secret Source Plugins](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/secret-source-plugin) | Building a Secret Source Plugin · First-process bootstrap timing · What the framework owns vs. what you own |
| 54 | [Shared bundle builds](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/shared-bundle-builds) | Providers, products, and distributions · Build and packaging entrypoints · Split desktop preparation and consumption |
| 55 | [Source update completion ownership](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/source-update-completion) | Phase seam · New-code owner · After the commit point nothing fails the update |
| 56 | [Stable release admission and promotion](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/stable-releases) | Order · Run, publish, or abandon a stable release · Lanes |
| 57 | [State DB Recovery](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/state-db-recovery) | State database and FTS recovery · Live behavior when FTS is corrupt · Live behavior when the file itself is corrupt |
| 58 | [Streaming TTS Internals](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/streaming-tts) | Streaming TTS · Architecture · How to pick a provider |
| 59 | [Public Subagent Lifecycle API](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/subagent-lifecycle-api) | Routing |
| 60 | [Terminal Environment Provider Plugins](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/terminal-environment-plugin) | What a provider controls · Minimal provider · Rules |
| 61 | [工具运行时](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/tools-runtime) | 工具注册模型 · registry.register() 的工作原理 · 发现机制： discover_builtin_tools() |
| 62 | [轨迹格式](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/trajectory-format) | 文件命名规范 · JSONL 条目格式 · CLI/交互式格式（来自 _save_trajectory ） |
| 63 | [视频生成 Provider 插件](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/video-gen-provider-plugin) | 构建视频生成 Provider 插件 · 统一接口（一个工具，两种模态） · 发现机制 |
| 64 | [网页搜索提供商插件](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/web-search-provider-plugin) | 构建网页搜索提供商插件 · 发现机制 · 目录结构 |
| 65 | [TUI & Desktop from Worktrees](https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/worktree-ui-dev) | The deps-sharing model · htui — TUI from the worktree · hgui — desktop app from the worktree |

## 参考（14 页）

| # | 页面 | 关键小节 |
| --- | --- | --- |
| 1 | [CLI 命令参考](https://hermes-agent.nousresearch.com/docs/zh-Hans/reference/cli-commands) | 全局入口 · 全局选项 · 顶级命令 |
| 2 | [斜杠命令参考](https://hermes-agent.nousresearch.com/docs/zh-Hans/reference/slash-commands) | 权限与管理员/用户分级 · 交互式 CLI 斜杠命令 · 会话 |
| 3 | [Profile 命令参考](https://hermes-agent.nousresearch.com/docs/zh-Hans/reference/profile-commands) | hermes profile · hermes profile list · hermes profile use |
| 4 | [环境变量](https://hermes-agent.nousresearch.com/docs/zh-Hans/reference/environment-variables) | 环境变量参考 · LLM 提供商 · 提供商认证（OAuth） |
| 5 | [内置工具参考](https://hermes-agent.nousresearch.com/docs/zh-Hans/reference/tools-reference) | browser 工具集 · clarify 工具集 · code_execution 工具集 |
| 6 | [工具集参考](https://hermes-agent.nousresearch.com/docs/zh-Hans/reference/toolsets-reference) | 工具集的工作原理 · 配置工具集 · 按会话（CLI） |
| 7 | [MCP 配置参考](https://hermes-agent.nousresearch.com/docs/zh-Hans/reference/mcp-config-reference) | 根配置结构 · 服务器键 · tools 策略键 |
| 8 | [模型目录](https://hermes-agent.nousresearch.com/docs/zh-Hans/reference/model-catalog) | 线上清单 URL · Schema（模式） · 获取行为 |
| 9 | [内置技能目录](https://hermes-agent.nousresearch.com/docs/zh-Hans/reference/skills-catalog) | apple · autonomous-ai-agents · creative |
| 10 | [可选技能目录](https://hermes-agent.nousresearch.com/docs/zh-Hans/reference/optional-skills-catalog) | autonomous-ai-agents · blockchain · communication |
| 11 | [常见问题与故障排查](https://hermes-agent.nousresearch.com/docs/zh-Hans/reference/faq) | 常见问题 · Hermes 支持哪些 LLM 提供商？ · 支持 Windows 吗？ |
| 12 | [Automation Blueprints Catalog](https://hermes-agent.nousresearch.com/docs/zh-Hans/reference/automation-blueprints-catalog) | Automation Blueprints · Blueprints from plugins · Writing your own |
| 13 | [CLI Symbols Glossary](https://hermes-agent.nousresearch.com/docs/zh-Hans/reference/cli-symbols) | Transcript symbols · Status-bar symbols · Notices |
| 14 | [Package Management](https://hermes-agent.nousresearch.com/docs/zh-Hans/reference/package-management) | Package management · Pins, installed state, and runtime selection · Source installs and packaged builds |

## 更多（1 页）

| # | 页面 | 关键小节 |
| --- | --- | --- |
| 1 | [用户故事与使用案例](https://hermes-agent.nousresearch.com/docs/zh-Hans/user-stories) | User Stories & Use Cases · Hermes built a local safety system with panic buttons for his 89-year-old grandfather · A GTM team builds verified contact lists from one Slack message, on one shared subscription |

---

**说明**：页面标题以中文文档实际标题为准；少数页面官方尚未翻译，标题保留英文。链接指向官方简体中文路径。本文档不复制原文全文，只做导航索引。