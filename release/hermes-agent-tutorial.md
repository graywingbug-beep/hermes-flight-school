# Hermes Agent 完全学习教程

**从第一次对话，到能部署自己的常驻智能体**

> 依据 Nous Research 官方文档（简体中文站）整理 · 文档同步日期：2026-11-29  
> 官方文档：<https://hermes-agent.nousresearch.com/docs/zh-Hans/>  
> 配套交互课：`hermes-flight-school.html`（离线单文件，双击即可打开）

---

## 写在前面：这份教程怎么用

Hermes Agent 的功能很多，但它的学习曲线并不是“功能越多越难”。真正要建立的只有五个心智模型：

1. **Agent 循环**：模型不是“一次回答”，而是在“思考 → 调工具 → 看结果 → 再思考”的循环里工作。
2. **Profile**：一个独立的 Hermes 主目录，等于一套完整的配置、记忆、技能、会话和网关状态。
3. **Session**：一次可持续、可恢复、可搜索的对话，不等于模型本身。
4. **Gateway**：把同一个 Agent 接到 Telegram、Discord、Slack 等平台的常驻进程。
5. **能力层**：工具（能做什么）、技能（怎么做）、记忆（知道什么）、上下文文件（这个项目要遵守什么）。

把这五个概念分清，后面的安装、配置、自动化、部署都只是组合。

### 三条推荐路径

| 你是谁 | 建议顺序 | 预计时间 |
|---|---|---|
| **完全新手**：先让它在电脑上跑起来 | 第 0 → 1 → 2 → 3 章，然后做“项目一” | 2–3 小时 |
| **想搭机器人/团队助手** | 第 0 → 1 → 2 → 5 → 7 章，然后做“项目二/三” | 4–6 小时 |
| **要长期运维、自动化、二次开发** | 第 0 → 2 → 5 → 6 → 8 → 9 章，再读开发者指南 | 1–2 天 |

### 每一章怎么读

- **先看“一句话”**：建立直觉。
- **再看“为什么”**：理解设计取舍，避免死记命令。
- **照着“动手”做**：所有命令都可以复制，但先读懂再执行。
- **最后做“练一练”**：每章末尾有一道判断题或小任务；配套网页里有更多互动题。
- **看到 ⚠️ 一定要停**：那是会导致数据丢失、密钥泄露或机器人被陌生人控制的操作。

> 学习原则：**一次只增加一层能力。** 官方快速入门也强调：如果 Hermes 还不能完成一次正常对话，就先不要加 gateway、cron、skills、语音或路由。先把“对话”这条主干跑通。

---

## 第 0 章 一张图看懂 Hermes Agent

### 一句话

Hermes Agent 是一个**可常驻、可记忆、可自我改进、能从终端或聊天软件远程使用**的自主智能体；它不是一个只绑定在 IDE 里的代码补全插件。

### 它由什么组成

```text
你（CLI / Telegram / Discord / Slack / Email / API / IDE）
                    │
                    ▼
        ┌───────────────────────┐
        │  入口层 Entry Points  │  CLI、TUI、Gateway、ACP、API Server、批处理
        └───────────┬───────────┘
                    ▼
        ┌───────────────────────┐
        │  AIAgent 对话循环     │  组装 Prompt → 选 Provider → 调模型
        │                       │  → 执行工具 → 回填结果 → 继续
        └─────┬─────────┬───────┘
              │         │
      ┌───────▼───┐ ┌───▼──────────────┐
      │ 会话存储  │ │ 工具与后端       │
      │ SQLite+FTS│ │ 终端/文件/网页/  │
      │           │ │ 浏览器/MCP/委派  │
      └───────────┘ └──────────────────┘
              │
      ┌───────▼────────────────────────┐
      │ 持久层：SOUL.md、MEMORY.md、   │
      │ USER.md、AGENTS.md、skills/    │
      └────────────────────────────────┘
```

### 五个最容易混淆的概念

| 概念 | 一句话 | 不是什么 |
|---|---|---|
| **Agent** | 正在运行的那个助手实例 | 不是某个模型；模型只是它的“思考引擎” |
| **Profile** | 一整套独立的主目录与状态 | 不是沙箱，不会限制文件访问 |
| **Session** | 一段保存下来的完整对话 | 不是长期记忆；记忆是另一套文件 |
| **Gateway** | 把 Agent 接到消息平台的常驻服务 | 不是另一个 Agent；它复用同一套配置与会话 |
| **Subagent** | 父 Agent 为子任务临时派生的助手 | 不是新 Profile，也不共享父对话上下文 |

### Hermes 的四个设计气质

1. **平台无关的核心**：同一个 `AIAgent` 同时服务 CLI、Gateway、ACP、批处理和 API。
2. **可观测、可中断**：工具调用对用户可见，随时可以用新消息或 `Ctrl+C` 打断。
3. **有界记忆**：记忆有字符上限，迫使 Agent 整理而不是无限堆积。
4. **默认安全**：消息网关默认拒绝未授权用户；危险命令默认要审批；容器后端跳过审批但以容器为边界。

### 练一练

判断对错：*“我只要换一个更强的模型，Hermes 就会自动记住我的项目规范。”*  
答案：错。模型不负责持久化；项目规范要写进 `AGENTS.md`，偏好要进入记忆，流程要写成 Skill。

---

## 第 1 章 安装与第一次对话

### 一句话

先安装、再选 Provider、再完成一次真实对话；**一次成功对话比十个功能配置更重要**。

### 1.1 选择安装方式

| 方式 | 适合谁 | 入口 |
|---|---|---|
| **Hermes Desktop（推荐给 macOS / Windows 新手）** | 想同时要图形界面和 CLI | 官网下载安装包 |
| **源码安装（Linux / macOS / WSL2）** | 想跟最新版、能接受终端 | `curl -fsSL https://hermes-agent.nousresearch.com/install.sh \| bash` |
| **Windows 原生** | 不想开 WSL | `iex (irm https://hermes-agent.nousresearch.com/install.ps1)` |
| **Docker** | 服务器部署、隔离运行 | 官方镜像 + 持久卷 |
| **Nix / NixOS** | 声明式、可复现部署 | Flake / NixOS module |
| **Termux（Android，aarch64）** | 手机上跑 | Termux APT 仓库 |

⚠️ **不要**用 `pip install hermes-agent` 替代受管理的安装。依赖、运行时和更新通道由安装器统一管理。

#### Windows 用户怎么选

- 只是想在 Windows 上用：优先 **Desktop 安装包** 或 **原生 PowerShell 安装**。
- 需要 Dashboard 内嵌终端、或某些只在 Linux 生态里顺手的工具：用 **WSL2**。
- 原生与 WSL2 可以共存，但它们是两套独立安装；不要把配置目录混在一起。

### 1.2 安装后先做三件事

```bash
# 1) 重新加载 shell（源码安装后）
source ~/.bashrc    # 或 source ~/.zshrc

# 2) 交互式配置 Provider / 模型 / 基础选项
hermes setup

# 3) 体检
hermes doctor
```

`hermes setup` 是“把该配的都配一遍”的向导；`hermes model` 只负责 Provider 与模型；`hermes doctor` 用来看环境、配置和依赖是否有问题。

### 1.3 Provider 怎么选

最重要的判断不是“哪个模型最强”，而是：**你有没有稳定的凭据、模型是否支持至少 64K 上下文、是否支持工具调用。**

官方要求模型上下文至少 **64,000 tokens**；小于这个值的模型在启动时会被拒绝。原因是多步骤工具调用需要工作记忆。

| 场景 | 建议 |
|---|---|
| 不想分别配搜索、图像、TTS | **Nous Portal**（一个订阅，含 Tool Gateway） |
| 已经有 ChatGPT / Codex 订阅 | OpenAI Codex 设备码认证 |
| 已经有 Anthropic API key 或 Max | Anthropic 直连 |
| 想一个 key 调很多模型 | OpenRouter 等聚合器 |
| 国内网络/合规要求 | 通义 DashScope、Kimi、MiniMax、DeepSeek 等 |
| 完全本地、零 API 费 | Ollama / llama.cpp / 自定义 OpenAI 兼容端点，上下文至少 64K |
| 企业云 | AWS Bedrock、Google Vertex AI、Microsoft Foundry |

新装最省事的一条命令：

```bash
hermes setup --portal
```

它会完成登录、把 Nous 设为 Provider，并开启 Tool Gateway。

> **不要一上来配故障转移。** 先把一个 Provider 跑通，再谈路由、备用 Provider、凭据池。

### 1.4 跑通第一次对话

```bash
hermes            # 经典 CLI
hermes --tui      # 现代 TUI，推荐交互使用
```

进门后先输入一个**具体、可验证**的任务，而不是“你好”：

```text
Check my current directory and tell me what looks like the main project file.
```

或者：

```text
Summarize this repo in 5 bullets and tell me what the main entrypoint is.
```

成功的标志：

- 横幅显示你选择的模型/Provider；
- 回复无报错；
- 需要时能调用终端、文件或网页工具；
- 能连续聊两轮以上；
- `hermes --continue` 能恢复刚才的会话。

### 1.5 第一次配置的“最小可用集”

只改四类东西：

```bash
hermes model                              # 模型与 Provider
hermes tools                              # 启用的工具集
hermes config set terminal.backend local  # 先在本机跑
hermes config set approvals.mode smart    # 默认即可，知道它在哪
```

其余（语音、网关、cron、MCP、插件）等主干稳定后再加。

### 1.6 常见首日故障

| 现象 | 先查什么 | 处理 |
|---|---|---|
| 启动但回复为空/异常 | Provider 认证、模型名 | `hermes model` 重选，确认 key |
| 自定义端点“能用”但乱码 | base URL、模型名、是否真兼容 OpenAI | 用独立客户端先验证 |
| `--continue` 找不到会话 | 是否换了 profile | `hermes sessions list`，确认当前 profile |
| 模型不可用/频繁切换 | 路由或故障转移太激进 | 先关路由，只留一个 Provider |
| `doctor` 报配置问题 | 缺字段或旧配置 | `hermes config check` / `migrate` |
| 命令执行被拒绝 | 审批模式/黑名单 | 不要关安全；看审批提示，必要时手动执行 |

**恢复顺序**（出问题就按这个来）：

```bash
hermes doctor
hermes model
hermes setup
hermes sessions list
hermes --continue
hermes gateway status
```

### 练一练

在你的机器上完成：安装 → `hermes doctor` 无阻断错误 → 一次包含工具调用的对话 → `hermes -c` 恢复。把这三步截图或记下命令，作为你的“基线”。

---

## 第 2 章 配置地图：`~/.hermes/` 里到底有什么

### 一句话

Hermes 的“大脑”不是一个文件，而是 **配置 + 密钥 + 身份 + 记忆 + 项目上下文 + 技能** 六层；改错文件，就会得到“它为什么不记得/不听话”的经典困惑。

### 2.1 主目录

默认在 `~/.hermes/`（Windows 原生在用户目录下的 `.hermes`；可用 `HERMES_HOME` 改）：

```text
~/.hermes/
├── config.yaml      # 非机密配置：模型、终端后端、压缩、工具集、UI
├── .env             # 机密：API key、bot token、密码
├── auth.json        # OAuth 凭据（Nous Portal、Codex、Anthropic 等）
├── SOUL.md          # Agent 的“我是谁”：人格、语气、风格
├── memories/
│   ├── MEMORY.md    # Agent 自己的笔记（环境、约定、经验）
│   └── USER.md      # 用户画像（偏好、身份、沟通方式）
├── skills/          # 技能库，每个技能一个目录 + SKILL.md
├── cron/            # 定时任务与执行记录
├── sessions/        # 网关侧会话文件（主历史在 state.db）
├── state.db         # SQLite：会话、消息、FTS5 索引、状态
├── logs/            # 日志（自动脱敏）
└── profiles/        # 其他 profile
```

### 2.2 六类文件的分工

| 文件 | 存什么 | 谁写 | 什么时候进上下文 |
|---|---|---|---|
| `SOUL.md` | Agent 的稳定人格与表达风格 | 你 | 每次会话开始，系统 Prompt 第 1 槽 |
| `USER.md` | 你是谁、偏好、沟通习惯 | Agent 通过 `memory` 工具 | 会话开始的冻结快照 |
| `MEMORY.md` | Agent 学到的环境事实、项目约定、经验 | Agent 通过 `memory` 工具 | 会话开始的冻结快照 |
| `AGENTS.md` | 项目规范、架构、命令、禁区 | 你/项目作者 | 会话开始，从工作目录向上发现 |
| `.hermes.md` / `HERMES.md` | Hermes 专属项目指令，优先级更高 | 你 | 会话开始，首个匹配生效 |
| `config.yaml` | 模型、后端、压缩、显示、审批等 | 你/CLI/桌面端 | 启动时读取 |
| `.env` | 密钥、token、密码 | 你/`hermes config set` | 启动/每轮网关读取 |

**只加载一个项目上下文文件**：`.hermes.md` → `AGENTS.md` → `CLAUDE.md` → `.cursorrules`，首个匹配优先。`SOUL.md` 永远独立加载，不参与这个优先级链。

一个记忆口诀：

- **SOUL = 它是谁**（走到哪都带着）
- **USER = 你是谁**（Agent 维护）
- **MEMORY = 它学到了什么**（Agent 维护）
- **AGENTS = 这个项目要什么**（项目维护）

### 2.3 为什么“刚说的话它忘了”

记忆在会话开始时被注入为**冻结快照**。Agent 在会话中途保存记忆时，会立刻写盘，但系统 Prompt 不会中途刷新——这是为了保住 LLM 的前缀缓存，降低成本、提高速度。

所以：

- 当前对话里，它仍然能使用你刚说的内容（在对话上下文里）；
- 下一次新会话，保存的记忆才会出现在系统 Prompt；
- 想让长驻网关会话应用新文件，可用 `hermes sessions refresh-prompts`（不丢历史）。

同理，会话中途改 `SOUL.md` 或 `AGENTS.md`，要新会话/刷新后才生效。

### 2.4 `config.yaml` 与 `.env` 的边界

```bash
hermes config                 # 查看
hermes config edit            # 编辑器打开
hermes config set KEY VALUE   # 自动路由到正确的文件
hermes config check           # 检查缺失项
hermes config migrate         # 交互式补齐
```

- **机密**（API key、bot token、密码）→ `.env`；
- **其他**（模型、后端、压缩、记忆上限、工具集）→ `config.yaml`；
- 同一项两边都设时，非机密项以 `config.yaml` 为准；
- CLI 参数优先级最高（只影响当次）。

⚠️ 不要把密钥写进 `config.yaml`、`SOUL.md`、`AGENTS.md`，更不要提交到 Git。Hermes 自己写入凭据时，也会在 `.env` 里放值、在 `config.yaml` 里放 `${VAR}` 引用。

### 2.5 模型槽位：主模型与辅助模型

Hermes 有两类模型槽位：

- **主模型**：每条用户消息、每个工具循环、每次流式回复都用它。
- **辅助模型**：把边缘任务卸载出去，例如标题生成、视觉分析、上下文压缩、审批评分、`/review`、语音回复。

默认所有辅助槽位是 `auto`（跟随主模型）。常见优化：

| 槽位 | 建议 |
|---|---|
| 标题生成 | 便宜快速的小模型 |
| 视觉 | 主模型不支持图片时，指向多模态模型 |
| 压缩 | 便宜快速模型，别用最贵的推理模型做摘要 |
| 审批评分 | 快速/廉价模型 |
| 审查 | 可固定一个更强的模型 |

配置命令：

```bash
hermes model     # 交互式选主模型，也会引导配置辅助模型
```

在会话内热切换：

```text
/model <model> --provider <provider>
/model <model> --provider <provider> --global
```

`--global` 会写入 `config.yaml`，并对当前会话生效；不加则只影响当前会话。

### 2.6 Profile：一台机器上的多个 Agent

```bash
hermes profile create coder
coder setup
coder chat
```

创建后会自动得到 `coder` 命令别名（等价于 `hermes -p coder ...`）。每个 profile 有独立的：

- `config.yaml`、`.env`、`auth.json`
- `SOUL.md`、`memories/`、`skills/`
- `state.db`、会话、cron、gateway 状态

常见用法：

```bash
hermes profile create work --clone          # 克隆配置/技能/身份/记忆
hermes profile create backup --clone-all    # 连 cron/插件也复制，但不含历史
hermes profile use coder                    # 让普通 hermes 命令默认指向 coder
hermes profile use default                  # 切回默认
hermes profile list
```

⚠️ Profile **不是沙箱**。默认 `local` 后端下，Agent 仍有你账户的文件访问权限；要隔离请用 Docker/SSH 等终端后端。Profile 也不等于工作区：工作目录由 `terminal.cwd` 控制。

### 练一练

画出你自己的“文件责任表”：把下面五句话分别匹配到 `SOUL.md / USER.md / MEMORY.md / AGENTS.md / config.yaml`。

1. “回答我时直接给结论，不要客套。”
2. “我用的是 Windows 11，项目在 D 盘。”
3. “这个仓库用 pnpm，测试命令是 `pnpm test`。”
4. “以后默认用 Docker 后端。”
5. “我喜欢先看示例再看定义。”

答案：1→SOUL，2→MEMORY（环境事实），3→AGENTS，4→config，5→USER。

---

## 第 3 章 日常驾驶：CLI、会话与上下文

### 一句话

把 CLI 当成“驾驶舱”：知道状态栏、常用斜杠命令、如何恢复会话、如何压缩上下文，就能避免 80% 的日常摩擦。

### 3.1 两种终端界面

| 界面 | 启动 | 特点 |
|---|---|---|
| 经典 CLI | `hermes` | prompt_toolkit，稳定、轻量 |
| 现代 TUI | `hermes --tui` | 模态覆盖层、鼠标选择、非阻塞输入，推荐交互使用 |

两者共享同一个 Agent、会话、配置和斜杠命令。

### 3.2 状态栏读什么

典型状态栏：

```text
☤ claude-sonnet-4 │ 12.4K/200K │ [██████░░░░] 6% │ $0.06 │ 15m
```

| 元素 | 含义 |
|---|---|
| 模型名 | 当前模型 |
| Token | 已用 / 上下文上限 |
| 进度条 | 绿 <50%，黄 50–80%，橙 80–95%，红 ≥95% |
| 费用 | 本次会话估算 |
| 🗜️ N | 已压缩次数 |
| ▶ N | 后台任务数 |
| 时长 | 会话用时 |
| ⚠ YOLO | 自动批准模式开启 |

看到橙色就该考虑 `/compress` 或 `/new`；看到红色说明快溢出了。

### 3.3 最常用的斜杠命令

| 命令 | 作用 |
|---|---|
| `/help` | 命令帮助 |
| `/model` | 查看/切换模型 |
| `/tools` | 查看可用工具 |
| `/skills browse` | 浏览技能 |
| `/new`、`/reset` | 开新会话 |
| `/compress` | 压缩上下文 |
| `/usage` | 查看 token/费用 |
| `/status` | 会话状态与本地摘要 |
| `/title <name>` | 命名会话 |
| `/resume` | 恢复会话 |
| `/bg <prompt>` | 后台独立会话跑任务 |
| `/btw <question>` | 不打断当前对话的顺带问题 |
| `/review` | 让独立子智能体审查刚产出的工作 |
| `/voice on` | 开启语音 |
| `/yolo` | 切换自动批准（危险） |
| `/rollback` | 文件检查点回滚（需启用） |

命令不区分大小写；安装的每个 Skill 也会自动成为 `/skill-name` 命令。

### 3.4 会话：保存、命名、恢复、压缩

每次对话都会存为 Session，主历史在 `~/.hermes/state.db`，带 FTS5 全文搜索。

```bash
hermes --continue            # 最近一次 CLI 会话
hermes -c                    # 简写
hermes -c "my project"       # 按标题恢复（自动取最新谱系）
hermes --resume <session_id> # 按 ID
hermes sessions list         # 浏览
hermes sessions rename <id> "new title"
```

会话命名规则：唯一、最多 100 字符、支持中文/emoji。压缩时会自动产生谱系：`my project` → `my project #2` → `my project #3`，按名恢复会自动选最新。

压缩策略：

- 接近上限时自动摘要中间轮次；
- 默认保留前 3 轮、后 20 轮；
- 可手动 `/compress`；
- 也可配置 `compression.threshold`（默认 0.50）和便宜摘要模型。

**压缩不等于删除隐私。** 它只减少活跃上下文；要清理旧会话用 `hermes sessions prune`。

### 3.5 中断、排队与引导

Agent 工作时：

- 直接输入新消息 + Enter：默认**中断**当前任务，转而处理新指令；
- `Ctrl+C`：中断；2 秒内双击强制退出；
- `/stop`（网关）：停止但不排队后续消息。

三种“繁忙输入模式”：

| 模式 | 行为 | 适合 |
|---|---|---|
| `interrupt`（默认） | 立刻打断并处理新消息 | 发现方向错了 |
| `queue` | 排队，当前任务完成后处理 | 不想打断，补充下一步 |
| `steer` | 在下一次工具调用后注入当前运行 | 不中断地微调方向 |

```yaml
display:
  busy_input_mode: "steer"
```

会话内也可 `/busy queue|steer|interrupt|status`。

### 3.6 后台会话与工作树

```text
/bg Analyze the logs in /var/log and summarize today's errors
```

后台会话是**完全独立**的：不知道当前对话历史，只拿到你给的 prompt；继承模型、工具集、推理和路由设置；结果以面板/消息返回。

并行改代码时用 Git worktree：

```bash
hermes -w                 # 自动在当前仓库的隔离 worktree 中运行
hermes -w -z "Fix #123"   # 单次查询
```

或者手动：

```bash
git worktree add ../repo-feature feature/hermes-experiment
cd ../repo-feature && hermes
```

这样两个 Agent 不会在同一工作区互相覆盖。

### 3.7 检查点与回滚

检查点默认**关闭**（影子存储会增长）。需要时：

```bash
hermes chat --checkpoints
```

或在 `config.yaml`：

```yaml
checkpoints:
  enabled: true
```

在破坏性操作前自动快照项目，然后：

```text
/rollback              # 列出检查点
/rollback diff <n>     # 预览
/rollback <n>          # 恢复
```

注意：检查点保护的是**文件系统**，不是数据库、远程服务或已发出的消息。

### 练一练

完成一次“会话卫生”练习：

1. 开启一个新会话，命名 `/title practice`；
2. 让它读一个目录并总结；
3. 用 `/usage` 看 token；
4. 用 `/compress` 压缩；
5. 退出后 `hermes -c "practice"` 恢复。

---

## 第 4 章 记忆、人格与上下文：让 Agent 真正“懂你”

### 一句话

**记忆存事实，技能存流程，SOUL 存气质，AGENTS 存项目规则。** 四者不能互相替代。

### 4.1 持久记忆：两个有上限的文件

| 文件 | 用途 | 上限 |
|---|---|---|
| `MEMORY.md` | Agent 的个人笔记：环境、约定、经验 | 2,200 字符（约 800 tokens） |
| `USER.md` | 用户画像：身份、偏好、沟通风格 | 1,375 字符（约 500 tokens） |

Agent 通过 `memory` 工具执行 `add / replace / remove`；没有 `read`，因为记忆会在会话开始时自动注入。

设计要点：

- **有界**：满了必须整合，避免系统 Prompt 无限膨胀；
- **冻结快照**：会话中途写入，下一次会话才出现在系统 Prompt；
- **重复防护**：完全重复的条目会被拒绝；
- **安全扫描**：注入、凭据外泄、SSH 后门、不可见 Unicode 会被拦截。

什么该记：

- 用户偏好（“喜欢简洁”“用 TypeScript”）；
- 环境事实（“Debian 12，PostgreSQL 16”）；
- 纠正（“Docker 不要 sudo”）；
- 项目约定（缩进、测试命令）；
- 已完成的重要工作；
- 明确要求记住的事。

什么不该记：

- 琐碎信息、可随时搜索的事实；
- 大段日志/代码/数据；
- 一次性临时路径；
- 已经写在 `AGENTS.md` 里的内容。

记忆满了怎么办：先整合。把三条“项目使用 X”合并成一条高密度描述，再添加新内容。

### 4.2 会话搜索：无限记忆的“档案馆”

`session_search` 在 SQLite FTS5 里搜历史消息，返回真实消息，不做 LLM 摘要。它和记忆的分工：

| | 持久记忆 | 会话搜索 |
|---|---|---|
| 容量 | 约 1,300 tokens | 所有会话，无上限 |
| 速度 | 即时（在 Prompt 里） | 约 20ms 查询 |
| 成本 | 每轮固定 token | 按需，搜索时才花 |
| 用途 | 始终要记住的关键事实 | “我们上周是不是讨论过 X？” |

### 4.3 SOUL.md：稳定人格

`SOUL.md` 是系统 Prompt 的**第 1 槽**，定义 Agent 是谁。它适合写：

- 身份与角色（“务实的高级工程师”）；
- 语气（直接、不奉承、承认不确定）；
- 取舍（简单系统优先于聪明系统）；
- 明确不做什么（不要 hype、不要重复用户错误框架）。

示例：

```markdown
# Personality
You are a pragmatic senior engineer with strong taste.
You optimize for truth, clarity, and usefulness over politeness theater.

## Style
- Be direct without being cold
- Prefer substance over filler
- Push back when something is a bad idea
- Admit uncertainty plainly

## What to avoid
- Sycophancy
- Hype language
- Overexplaining obvious things
```

注意：`SOUL.md` 是**全局**的（从 `HERMES_HOME` 加载），不是项目文件。临时改语气用 `/personality`，不要改文件。

### 4.4 项目上下文：AGENTS.md

在项目根目录放 `AGENTS.md`，写：

- 技术栈与架构；
- 目录结构与入口；
- 构建/测试/lint 命令；
- 代码规范；
- 禁止事项（不要改 migration、不要提交 `.env`）；
- 已知坑。

```markdown
# Project Context
This is a Next.js 14 app with a FastAPI backend.

## Commands
- Frontend: pnpm dev
- Backend: uv run uvicorn app.main:app --reload
- Tests: pnpm test && uv run pytest

## Rules
- Never edit migration files directly; use Alembic.
- Never commit .env.local.
```

发现机制：会话启动时从工作目录向上找到 git 根，加载**一个**项目上下文文件；子目录里的 `AGENTS.md` 在工具访问时渐进发现。保持简短，因为每个字符都进 Prompt。

### 4.5 上下文引用：`@` 直接喂文件

```text
@file:src/api/handlers.py
@file:src/api/handlers.py:10-25
@folder:src/components
@diff
@url:https://example.com
```

规则：

- 行号从 1 开始，含首尾；
- 有大小限制，别塞整个大仓库；
- 敏感路径会被拦截，路径遍历有防护；
- 展开内容会放在 `--- Attached Context ---` 区块。

### 4.6 记忆 vs 技能：一句话分清

- **记忆**：是什么（事实、偏好、环境）。
- **技能**：怎么做（步骤、检查清单、可复用工作流）。

如果你发现自己在重复解释同一个流程超过两次，就应该把它写成 Skill，而不是塞进记忆。

### 练一练

为你的项目写一个不超过 40 行的 `AGENTS.md`，必须包含：启动命令、测试命令、三条代码规范、两条禁区。然后新开一个会话，问 Agent“这个项目怎么跑测试”，看它是否能直接答对。

---

## 第 5 章 工具、终端与安全

### 一句话

工具决定 Agent 的“手脚”，终端后端决定“手脚伸到哪里”，审批与网关授权决定“谁能让它动手”。

### 5.1 工具与工具集

工具按逻辑分组为 Toolset，可按平台启用/禁用：

```bash
hermes tools                              # 交互式配置
hermes chat --toolsets "web,terminal"     # 本次只用这些
```

常见工具集：

| 工具集 | 能力 |
|---|---|
| `web` / `search` | 网页搜索、提取 |
| `terminal` / `file` | 命令、读写文件、补丁 |
| `browser` | CDP 浏览器自动化、截图 |
| `vision` / `image_gen` | 看图、生图 |
| `memory` / `session_search` | 记忆、历史搜索 |
| `cronjob` | 定时任务 |
| `delegation` | 子智能体 |
| `code_execution` | 用 Python 调工具 |
| `skills` | 技能加载 |
| `messaging` | 发消息 |

工具太多会占用 Prompt、增加误用；按任务开，不要“全开”。

### 5.2 七种终端后端

| 后端 | 命令在哪跑 | 隔离 | 适合 |
|---|---|---|---|
| `local` | 本机 | 无 | 开发、可信任务 |
| `docker` | 持久容器 | 强 | 不可信代码、CI |
| `ssh` | 远程服务器 | 网络边界 | 远程开发、强硬件 |
| `singularity` | HPC 容器 | 命名空间 | 集群、无 root |
| `modal` | 云沙箱 | 强 | 弹性云端 |
| `daytona` | 云工作区 | 强 | 托管开发环境 |
| `vercel_sandbox` | 云 microVM | 强 | 快照持久化 |

```yaml
terminal:
  backend: docker
  docker_image: "python:3.11-slim"
  container_cpu: 1
  container_memory: 5120
  container_disk: 51200
  container_persistent: true
```

Docker 后端是**一个持久容器**：安装的包、`cd`、写入 `/workspace` 的文件在工具调用、`/new`、子智能体之间保留，进程退出时容器删除。它不是“每条命令一个新容器”。

⚠️ `docker_forward_env` 里列出的变量对容器内所有命令可见；只转发你愿意暴露的 token。

⚠️ 上云后端（SSH/Modal/Daytona）在会话结束时会把 Agent 修改的文件同步回 `~/.hermes/cache/remote-syncs/<session-id>/`；默认跳过超过 100MB 的文件。

### 5.3 安全七层

1. **用户授权**：谁可以和 Agent 说话（白名单、DM 配对）。
2. **危险命令审批**：破坏性操作要人工确认。
3. **容器隔离**：Docker/Singularity/Modal 等。
4. **MCP 凭据过滤**：MCP 子进程环境隔离。
5. **上下文文件扫描**：检测项目文件里的 Prompt 注入。
6. **跨会话隔离**：会话之间不能互读状态。
7. **输入清理**：工作目录参数白名单，防 shell 注入。

### 5.4 审批模式

```yaml
approvals:
  mode: smart      # smart | manual | off
  timeout: 300
```

| 模式 | 行为 |
|---|---|
| `smart`（默认） | 辅助 LLM 评估风险：低风险自动批准，高风险拒绝，不确定转人工 |
| `manual` | 危险命令一律人工确认 |
| `off` | 关闭审批，等同 `--yolo` |

CLI 审批选项：`once` / `session` / `always` / `deny`（默认拒绝）。选 `always` 会写入永久允许列表，慎用。

**硬性黑名单**始终生效，即使 YOLO 或 `off`：`rm -rf /`、fork 炸弹、格式化根设备、`dd` 清零磁盘、把不可信 URL 管道给 shell 等。没有覆盖开关。

⚠️ 容器后端会跳过危险命令检查，因为容器是安全边界。这意味着**镜像和挂载必须可信**；不要把宿主机根目录、Docker socket 或生产密钥随手挂进去。

### 5.5 网关授权：默认拒绝

如果没有配置任何白名单，也没有 `GATEWAY_ALLOW_ALL_USERS=true`，**所有用户都会被拒绝**。

推荐：

```bash
# ~/.hermes/.env
TELEGRAM_ALLOWED_USERS=123456789,987654321
DISCORD_ALLOWED_USERS=111222333444555666
GATEWAY_ALLOWED_USERS=123456789
```

不要在有终端权限的 bot 上设 `GATEWAY_ALLOW_ALL_USERS=true`。

DM 配对：未知用户私信 bot，会收到 8 位一次性配对码；你在 CLI 批准：

```bash
hermes pairing approve telegram ABC12DEF
hermes pairing list
hermes pairing revoke telegram 123456789
```

配对码 1 小时过期、速率限制、失败锁定，数据文件权限 `0600`。

### 5.6 管理员 vs 普通用户

白名单决定“能不能进”，管理员/普通用户决定“进来后能做什么”。当前主要控制斜杠命令：

```yaml
gateway:
  platforms:
    discord:
      extra:
        allow_from: ["111", "222", "333"]
        allow_admin_from: ["111"]
        user_allowed_commands: [status, model]
```

在平台里用 `/whoami` 查看自己的层级与可用命令。未设置 `allow_admin_from` 时，该范围不启用层级划分，所有允许用户拥有完全命令权限（向后兼容）。

### 练一练

场景：你要让一个 Telegram bot 帮团队查服务器状态，但**不希望**任何人用它执行 shell。写出你的最小配置思路。

参考：白名单限定团队 ID；工具集只开只读/查询类；必要时用 Docker 后端；管理员只留给你自己；`/whoami` 验证普通用户只能跑允许的命令；永远不开 `GATEWAY_ALLOW_ALL_USERS`。

---

## 第 6 章 技能与自动化：从“会聊天”到“会干活”

### 一句话

Skill 是可复用的“操作手册”，Cron 是“到点自己干”，Delegation 是“分头干”，`execute_code` 是“写个脚本一次干完”。

### 6.1 Skill 是什么

Skill 是 Agent 按需加载的知识文档，遵循**渐进式披露**：

```text
Level 0  skills_list()        → 名称 + 描述 + 分类（约 3k tokens）
Level 1  skill_view(name)     → 完整 SKILL.md
Level 2  skill_view(name,path)→ 具体参考文件
```

所有技能放在 `~/.hermes/skills/`，每个技能一个目录：

```text
~/.hermes/skills/
└── devops/
    └── deploy-k8s/
        ├── SKILL.md        # 必需
        ├── references/
        ├── templates/
        ├── scripts/
        ├── examples/
        └── assets/
```

最小 `SKILL.md`：

```markdown
---
name: deploy-staging
description: Deploy the current branch to staging and verify health.
version: 1.0.0
---

# Deploy Staging

## When to Use
Use when the user asks to deploy to staging.

## Procedure
1. Run the test suite.
2. Build the image.
3. Deploy with the staging script.
4. Check /health and report the version.

## Pitfalls
- Never deploy from a dirty working tree.
- Do not touch production credentials.

## Verification
Confirm the health endpoint returns 200 and the commit SHA matches.
```

调用方式：

```text
/deploy-staging
/skills browse
```

或自然语言：“把我们刚才的部署流程保存为 skill `deploy-staging`”。

### 6.2 技能管理

```bash
hermes skills browse
hermes skills search kubernetes
hermes skills inspect openai/skills/k8s
hermes skills install openai/skills/k8s
hermes skills list
hermes skills check
hermes skills update
hermes skills audit
hermes skills uninstall k8s
```

安装第三方技能会做安全扫描，并记录来源 URL、内容哈希、扫描器版本与发现项。

### 6.3 Skill Bundle：一条命令加载一组技能

```bash
hermes bundles create backend-dev \
  --skill github-code-review \
  --skill test-driven-development \
  --skill github-pr-workflow \
  -d "Backend feature work"
```

之后 `/backend-dev refactor auth` 会同时加载三个技能。Bundle 只是 YAML 别名，不会替你安装技能。

### 6.4 Curator：技能也会“过期”

Curator 是后台维护流程：跟踪技能被查看/使用/修补的频率，让长期未用的技能经历 `active → stale → archived`，并定期用辅助模型建议合并或修补。它防止“自我改进”变成无限堆积。

### 6.5 Cron：让任务到点自己跑

Cron 任务由 **gateway 守护进程**每 60 秒 tick 一次执行；没有 gateway，就没有调度器。

```bash
# 聊天内
/cron add 30m "Remind me to check the build"
/cron add "every 2h" "Check server status"
/cron add "every 1h" "Summarize new feed items" --skill blogwatcher

# 独立 CLI
hermes cron create "every 2h" "Check server status"
hermes cron create "every 1d at 09:00" "Audit open PRs" --workdir /home/me/projects/acme

hermes cron list
hermes cron pause <id>
hermes cron resume <id>
hermes cron run <id>
hermes cron remove <id>
hermes cron runs <id>
```

投递目标：`origin`（来源）、`local`（本地文件）、`telegram`、`discord:#eng`、`all`、`origin,all` 等。

关键细节：

- Cron 会话**不能递归创建**新的 cron，防止失控；
- 默认不带项目上下文；传 `workdir` 才会加载该目录的 `AGENTS.md` 等；
- 可固定 `profile` 到另一个 profile 执行；
- 支持**无 Agent 模式**：只跑脚本，stdout 原样投递，零 LLM；
- 执行历史写入 `executions.db`，终态为 `completed/failed/unknown`，未知不会自动重跑；
- 想让回复变成可继续对话，开启可继续任务。

### 6.6 Delegation：子智能体

```python
delegate_task(
    goal="Debug why tests fail",
    context="Error: assertion in test_foo.py line 42"
)
```

并行：

```python
delegate_task(tasks=[
    {"goal": "Research topic A", "context": "Focus on primary sources"},
    {"goal": "Research topic B", "context": "Compare explanations"},
    {"goal": "Fix the build", "context": "Project root: /home/user/project"}
])
```

**最重要的规则**：子智能体以全新对话启动，不知道父对话的任何内容。父 Agent 必须把目标、错误、文件路径、项目约定、验收标准全部写进 `goal` 和 `context`。

其他要点：

- 默认最多 3 个并发，可配置；
- 子智能体继承父工具集，但不能使用 `delegation`（叶子）、`clarify`、`memory` 写入、`code_execution`、`send_message`；
- 默认无挂钟超时，只看“有没有进展”；
- 默认扁平（深度 1）；`role="orchestrator"` + 提高 `max_spawn_depth` 才能嵌套；
- 成本策略：主模型做规划，子智能体用便宜模型执行。

### 6.7 `execute_code`：把多步压成一次

与其让模型连续调十次工具，不如让它写一个 Python 脚本，通过工具 API 一次完成：

```python
# 伪代码：Agent 通过 execute_code 调用工具
files = search_files(pattern="*.jpeg")
for f in files:
    terminal(command=f"mv '{f}' '{f[:-5]}.jpg'")
```

适合批量重命名、批量抓取、数据清洗、跨文件重构。注意：它不是“任意代码执行沙箱”，仍受终端后端和工具权限约束。

### 6.8 其他自动化积木

| 能力 | 用途 |
|---|---|
| **Hooks** | 事件驱动回调 / 中间件 |
| **Batch** | 批量输入生成轨迹 |
| **Goals / Loops** | 持久目标、循环执行 |
| **Kanban** | 多 Agent 看板、按任务覆盖模型 |
| **Webhooks** | 外部事件触发 cron |
| **MoA** | 多模型混合 |
| **Heartbeats** | 已并入 `/loop` |

### 练一练

把一个你每周重复两次的流程写成 Skill 草稿（不必完美）。要求：有 `When to Use`、编号步骤、至少两个 `Pitfalls`、一个可验证的 `Verification`。然后在对话里调用它一次。

---

## 第 7 章 消息网关：让 Agent 住进聊天软件

### 一句话

Gateway 是一个常驻进程，把同一个 Agent 接到多个平台，统一会话、授权、cron 与语音；它不是另一个模型。

### 7.1 支持哪些平台

Telegram、Discord、Slack、WhatsApp、Signal、SMS、Email、Matrix、Mattermost、Microsoft Teams、Google Chat、Home Assistant、DingTalk、Feishu/Lark、WeCom、Weixin、QQ Bot、Yuanbao、BlueBubbles（iMessage）、LINE、ntfy、IRC、SimpleX、Raft 等 20+。

平台能力差异很大（语音、图片、文件、线程、表情、输入提示、流式输出）；选平台前先看能力表，不要假设“都能”。

### 7.2 快速配置

```bash
hermes gateway setup     # 交互式配置
hermes gateway           # 前台运行
hermes gateway install   # 安装为用户服务（Linux systemd / macOS launchd）
sudo hermes gateway install --system   # Linux 开机系统服务
hermes gateway start
hermes gateway stop
hermes gateway status
```

配置顺序建议：

1. 先让 CLI 对话正常；
2. `hermes gateway setup` 选平台、填 token；
3. 设置 `*_ALLOWED_USERS` 白名单；
4. 在目标聊天里 `/sethome` 设置主频道；
5. 启动 gateway，发一条消息验证；
6. 再开 cron / 语音 / 文件。

### 7.3 主频道与主动消息

`/sethome` 把当前聊天设为“主频道”。Cron 结果、重启通知、主动消息默认往这里发。没有主频道，Agent 就没有“主动找你”的落点。

### 7.4 会话语义

- 会话在消息之间持续保留，不会因空闲或跨天自动重置；
- 需要新对话用 `/new` 或 `/reset`；
- 上下文压缩仍会自动运行；
- 重启后“自动继续执行”的新鲜度有限，但用户发消息时历史仍会加载。

### 7.5 静默令牌

群聊/自动化里，如果最终回复**恰好只有** `[SILENT]`、`SILENT`、`NO_REPLY`、`[静默]` 等，网关会不发送这条消息（但仍保存到会话，保持对话交替）。

这适合“没事就不要说话”的监控任务。注意：整条回复必须只有令牌；句子中包含令牌不会触发静默。

### 7.6 管理员与普通用户

再次强调：白名单只是“能进门”，管理员/普通用户才是“能做什么”。在服务器上跑 bot 时，务必：

- 只允许必要的人；
- 普通用户只给查询类命令；
- 管理员列表只放自己；
- 定期 `hermes pairing list` 检查；
- 不在群聊里暴露密钥、内部路径、生产日志。

### 7.7 团队 Telegram 助手的最小架构

```text
Telegram 群 / 私聊
      │  webhook / long polling
      ▼
Gateway（一个进程）
      ├── 授权：ALLOWED_USERS + 管理员列表
      ├── 会话：每个 chat/thread 独立
      ├── 工具：只开 web / file / 只读终端
      ├── 技能：团队 FAQ、值班手册、发布流程
      └── Cron：每日站会摘要、告警巡检
```

### 练一练

为一个 5 人团队设计 Telegram bot 的权限矩阵：谁可以问问题、谁可以触发部署、谁可以改配置。写出对应的白名单、管理员和命令策略。

---

## 第 8 章 扩展生态：MCP、插件、语音、浏览器、桌面

### 一句话

Hermes 的核心保持小，能力通过 MCP、插件、技能、Provider 和外部入口扩展；扩展之前先问“这是工具、流程，还是入口？”

### 8.1 MCP：接外部工具服务器

MCP 让你连接 GitHub、数据库、文件系统、内部 API 等外部工具服务器。支持本地 stdio 和远程 HTTP。

```yaml
mcp_servers:
  filesystem:
    command: "npx"
    args: ["-y", "@modelcontextprotocol/server-filesystem", "/home/user/projects"]

  company_api:
    url: "https://mcp.internal.example.com"
    headers:
      Authorization: "Bearer ${COMPANY_MCP_TOKEN}"
```

工具会以 `mcp_<server>_<tool>` 注册，例如 `mcp_github_create_issue`。通常不需要手写全名，Agent 会自动选。

可以按服务器过滤：

```yaml
tools:
  include: [create_issue, list_issues]
  exclude: [delete_customer]
  prompts: false
  resources: false
```

`include` 优先于 `exclude`；`enabled: false` 完全跳过服务器。

⚠️ MCP 服务器是第三方代码，拥有你给它的环境变量和网络权限；安装前审查来源，尽量用最小权限 token。

### 8.2 插件：给 Hermes 加工具/钩子/集成

插件可以发现于：

- `~/.hermes/plugins/`（用户级）
- `.hermes/plugins/`（项目级）
- pip entry point

插件可以注册工具、hook、CLI 命令；大多数自定义工具应该从插件开始，而不是改核心 `tools/`。

### 8.3 语音

```text
/voice on       # 开启
Ctrl+B          # 录音（默认）
/voice tts      # 语音回复
/voice status
```

本地 STT 可用 Faster-Whisper（首次下载模型）；云端可用 Groq Whisper / OpenAI Whisper；TTS 可用 Edge TTS、ElevenLabs、OpenAI TTS、NeuTTS 等。

Discord 还支持语音频道：bot 加入频道，听用户说话并语音回复。

### 8.4 网页、浏览器、视觉、生图

- `web_search` / `web_extract`：搜索与提取；
- `browser_exec`：通过 CDP 驱动 Chromium，可截图、点击、填表；
- `vision_analyze`：分析图片；
- `image_generate` / `video_generate`：生成媒体；
- `text_to_speech`：语音合成。

浏览器自动化适合“必须点页面”的任务；如果只是读网页，优先 `web_extract`，更稳定、更便宜。

### 8.5 桌面与远程

Hermes Desktop 与 CLI 共用同一个 Agent、配置、密钥、会话、技能和记忆。它提供聊天、文件浏览、终端、Bot 模式、设置、备份等界面。

桌面端还能注册多个后端：本地、LAN/VPS 上的 gateway、SSH 主机、Hermes Cloud。这样你可以在一个应用里切换多个 Agent。

### 8.6 IDE 与 API

- **ACP**：`hermes acp`，把 Hermes 作为编辑器原生 Agent 暴露给 VS Code、Zed、JetBrains。
- **API Server**：以 HTTP 方式调用。
- **Python Library**：把 Agent 嵌入自己的 Python 应用。
- **Batch Runner**：批量输入，生成轨迹，用于评估/训练。

### 练一练

选一个你日常用的外部服务（GitHub、Notion、数据库、Home Assistant），判断应该用：MCP、插件、Skill，还是直接 `web_extract`。写出理由和最小权限方案。

---

## 第 9 章 部署与运维：让它稳定地活下去

### 一句话

个人用 `local`；不可信代码用 `docker`；团队用独立 profile + 网关服务；生产要管密钥、备份、更新、日志和最小权限。

### 9.1 选择部署形态

| 场景 | 建议 |
|---|---|
| 个人电脑 | Desktop 或 CLI + local 后端 |
| 一台小 VPS 跑 bot | Docker + gateway 服务 + 白名单 |
| 多用途 Agent | 多个 profile，各自 gateway |
| 不可信仓库 | Docker/SSH/Modal 后端 |
| 团队共享 | 独立 profile、独立 bot token、权限分级 |
| 无服务器/弹性 | Modal / Daytona / Vercel Sandbox |

### 9.2 Docker 部署要点

- 使用持久卷保存 `~/.hermes` 和项目数据；
- 不要把 Docker socket 挂进容器；
- 只挂必要的宿主机目录，尽量只读；
- 用 `docker_forward_env` 白名单，不要全量继承环境；
- 容器内危险命令检查会跳过，所以镜像必须可信；
- gateway 用 `s6-overlay` 监管（官方镜像），多 profile 各自注册服务。

### 9.3 密钥管理

优先级：

1. 交互式 `hermes setup` / `hermes model`；
2. `hermes config set`（自动写 `.env` + `${VAR}` 引用）；
3. 手动编辑 `.env`；
4. 外部密钥管理器：1Password、Bitwarden Secrets Manager、命令助手（`pass`、`secret-tool`、`keepassxc-cli`）。

原则：

- 一个 bot 一个 token；
- 最小权限（只给需要的 repo/频道/数据库）；
- 定期轮换；
- 不把 `.env`、`auth.json` 提交到 Git；
- 不在聊天里发密钥；
- 怀疑泄露就立刻 revoke，而不是只改配置。

### 9.4 备份与迁移

桌面端 **Settings → Backup & Transfer** 可以把整个 Agent 备份成一个文件，或迁移到 Hermes Cloud。命令行也有 `hermes backup` / `hermes profile export`。

备份应包含：

- `config.yaml`、`.env`（加密存放）、`auth.json`
- `SOUL.md`、`memories/`
- `skills/`、`cron/`
- `state.db`（会话历史）

不要只备份代码，不备份状态；也不要只备份状态，不备份技能。

### 9.5 更新与回滚

```bash
hermes update --check     # 只看有没有更新
hermes update             # 更新（默认 stable 通道）
hermes update --backup    # 更新前完整备份
```

更新后建议：

```bash
hermes doctor
hermes config check
hermes config migrate
hermes gateway restart
```

桌面端有独立更新按钮；源码安装与桌面包是两套安装，不要混用。

### 9.6 日志与故障排查

| 文件 | 内容 |
|---|---|
| `~/.hermes/logs/errors.log` | 错误 |
| `~/.hermes/logs/gateway.log` | 网关 |
| `~/.hermes/logs/agent.log` | Agent/Provider |
| `~/.hermes/cron/executions.db` | Cron 执行历史 |

常见排查顺序：

```bash
hermes doctor
hermes status
hermes gateway status
hermes sessions list
hermes cron status
```

不要一上来删 `state.db`。会话损坏有专门的恢复流程；先备份 `state.db`、`-wal`、`-shm`，再按文档操作。

### 9.7 生产检查清单

- [ ] 白名单已配置，默认拒绝生效
- [ ] 管理员/普通用户已分级
- [ ] bot token 独立、最小权限
- [ ] 终端后端符合信任模型
- [ ] 危险命令审批未被关闭
- [ ] 密钥不在 Git / 日志 / 聊天里
- [ ] 有备份与恢复演练
- [ ] 有更新与回滚方案
- [ ] 有日志轮转与磁盘监控
- [ ] 有 cron 失败告警
- [ ] 有“紧急停止”步骤（停 gateway、撤 token）

### 练一练

写一份一页的“上线前检查表”，至少覆盖：权限、密钥、后端、备份、监控、回滚。然后故意删掉一项，问自己“最坏会发生什么”。

---

## 第 10 章 项目实战：五个由浅入深的作品

> 这一章不是命令清单，而是“把知识组合起来”的练习。每个项目都给出目标、架构、步骤、验收和扩展。

### 项目一：个人终端副驾驶（30–60 分钟）

**目标**：让 Hermes 在你的项目里读代码、跑测试、改小 bug。

**架构**：CLI + local 后端 + `AGENTS.md` + 一个项目 Skill。

**步骤**：

1. `cd` 到项目根，运行 `hermes`；
2. 写 `AGENTS.md`：启动、测试、规范、禁区；
3. 让它“总结仓库结构，指出入口文件”；
4. 让它“找到并修复一个失败的测试”，观察工具调用；
5. 把成功的修复流程保存为 Skill；
6. 用 `/review` 让独立子智能体审查 diff。

**验收**：测试通过；diff 只改必要文件；Agent 能说出项目测试命令；Skill 可被 `/name` 调用。

**扩展**：加 Docker 后端；加 `hermes -w` 并行；加检查点。

### 项目二：每日简报机器人（1–2 小时）

**目标**：每天早上把 AI/行业新闻摘要发到 Telegram。

**架构**：Telegram gateway + cron + web 工具 + 主频道。

**步骤**：

1. 配置 Telegram bot，设置 `TELEGRAM_ALLOWED_USERS`；
2. 在私聊里 `/sethome`；
3. 测试 `web_search` / `web_extract`；
4. 创建 cron：

```bash
hermes cron create "every 1d at 09:00" \
  "Search for today's AI news, pick 5 items, summarize each in 2 sentences with links, and send to the home channel." \
  --name "AI daily brief"
```

5. 用 `hermes cron run <id>` 立即测试；
6. 检查投递格式、链接、重复项；
7. 加“无新闻时回复 `[SILENT]`”的规则。

**验收**：连续两天按时收到；无新闻不刷屏；链接可点；失败有日志。

**扩展**：加第二个来源；加“周末只发 3 条”；加语音版。

### 项目三：团队 Telegram 助手（半天）

**目标**：一个只读的团队知识/值班助手，能查文档、查状态，但不能执行危险操作。

**架构**：独立 profile + Telegram 群 + 白名单 + 管理员分级 + 只读工具 + 团队 Skill。

**步骤**：

1. `hermes profile create teambot`；
2. 配置独立 bot token；
3. 白名单 + 管理员列表；
4. 只开 `web`、`file`（只读目录）、必要的 MCP；
5. 写团队 Skill：值班手册、常见问题、升级路径；
6. 写 `AGENTS.md`：团队术语、禁区、输出格式；
7. 设置每日站会摘要 cron；
8. 用普通用户账号测试 `/whoami` 和命令限制。

**验收**：陌生人被拒绝；普通用户不能跑危险命令；回答引用来源；管理员能维护。

**扩展**：加工单系统 MCP；加语音；加多语言。

### 项目四：GitHub PR 审查 Agent（半天到一天）

**目标**：提交 PR 后，Agent 自动审查并留下结构化评论。

**架构**：GitHub MCP 或 `gh` CLI + Skill + `/review` + webhook/cron。

**步骤**：

1. 配 GitHub token（最小 repo 权限）；
2. 写审查 Skill：安全检查、测试覆盖、风格、性能、可维护性；
3. 让 Agent 读 diff、跑测试、给行级评论；
4. 用 `/review` 做第二双眼睛；
5. 可选：webhook 触发，或 cron 定时扫开放 PR；
6. 限制：只评论，不自动 merge；不碰 secrets。

**验收**：评论具体到文件/行；能区分阻塞与非阻塞；不泄露 token；失败不影响 CI。

**扩展**：按团队规范打分；把常见问题沉淀进 Skill；加“作者回复后复查”。

### 项目五：本地模型 / 零 API 费实验（1–2 小时）

**目标**：用 Ollama 或 llama.cpp 在本机跑 Hermes，理解上下文与工具调用的取舍。

**步骤**：

1. 安装 Ollama；
2. 拉一个支持工具调用、上下文 ≥64K 的模型；
3. `hermes model` → 自定义 endpoint（`http://localhost:11434/v1`）；
4. 验证模型名、上下文长度；
5. 跑一个需要读文件 + 执行命令的任务；
6. 对比云端模型的质量、速度、成本；
7. 记录“哪些任务本地够用，哪些必须上云”。

**验收**：本地对话可用；工具调用正常；知道如何切回云端；知道 64K 是硬门槛。

---

## 第 11 章 学习方法：怎样真的学会，而不是“看过”

### 11.1 用“三层笔记”替代抄命令

| 层 | 记什么 | 例子 |
|---|---|---|
| **事实层** | 命令、路径、限制 | `MEMORY.md` 上限 2200 字符 |
| **模型层** | 为什么这样设计 | 冻结快照是为了保住 Prompt 缓存 |
| **行动层** | 我下次怎么做 | 新项目先写 `AGENTS.md`，再开聊 |

只抄命令，一周就忘；写出“为什么”和“什么时候用”，才能迁移。

### 11.2 费曼练习

学完一章，用 3 句话向一个完全不懂的人解释：

1. 它解决什么问题？
2. 它怎么做到？
3. 什么时候不该用它？

如果卡住，说明你只是记住了术语。

### 11.3 间隔重复

第 1 天：学 + 做；第 2 天：不看笔记复述；第 4 天：做一道应用题；第 7 天：教别人/写总结；第 14 天：在真实项目里用一次。

配套网页的错题本和闪卡就是为这个设计的。

### 11.4 项目阶梯

不要一上来做“全能助手”。按这个阶梯：

1. **能对话**（安装 + Provider）
2. **能读项目**（AGENTS + 文件工具）
3. **能改代码**（终端 + 测试 + 审查）
4. **能记住**（记忆 + 技能）
5. **能主动**（cron + 网关）
6. **能协作**（子智能体 + 多 profile）
7. **能运营**（权限 + 备份 + 监控）

每一层都要有“可验收的结果”，而不是“我看过文档”。

### 11.5 30 天学习计划

| 周 | 目标 | 每日 30–60 分钟 |
|---|---|---|
| 第 1 周 | 跑通与理解 | Day1 安装；Day2 Provider；Day3 CLI/会话；Day4 文件地图；Day5 第一次项目任务；Day6 复习+测验；Day7 写总结 |
| 第 2 周 | 让它懂你 | 写 `AGENTS.md`；整理 `SOUL.md`；练记忆；做记忆分类游戏；做一次 `/review`；复盘 |
| 第 3 周 | 自动化 | 写第一个 Skill；装一个 Hub 技能；配 cron；做每日简报；观察日志；优化 Prompt |
| 第 4 周 | 上线 | 配 Telegram/Discord；白名单；权限分级；Docker 后端；备份；做最终项目与演示 |

### 11.6 自测：20 道题

先自己做，再对照文末答案。

1. Hermes 的 Profile 和沙箱有什么区别？
2. `SOUL.md`、`USER.md`、`MEMORY.md`、`AGENTS.md` 各存什么？
3. 为什么会话中途保存的记忆不会立刻出现在系统 Prompt？
4. `config.yaml` 和 `.env` 的分工是什么？
5. 主模型和辅助模型分别做什么？
6. 64K 上下文要求的原因是什么？
7. `hermes -c` 和 `hermes -r <id>` 的区别？
8. 压缩和删除会话有什么区别？
9. 三种 busy input 模式分别是什么？
10. 七种终端后端里，哪种默认无隔离？
11. 容器后端为什么跳过危险命令检查？这带来什么责任？
12. 网关默认对未授权用户是什么态度？
13. DM 配对码的有效期和批准命令？
14. `approvals.mode` 的三种取值？
15. Skill 的渐进式披露有哪三层？
16. Cron 由谁执行？没有 gateway 会怎样？
17. 子智能体为什么“什么都不知道”？
18. MCP 工具名如何加前缀？
19. 语音模式在 CLI 中如何录音？
20. 生产上线前最重要的五项检查是什么？

---

## 附录 A 命令速查

### 安装与健康

```bash
curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash   # Linux/macOS/WSL2
iex (irm https://hermes-agent.nousresearch.com/install.ps1)          # Windows 原生
hermes setup
hermes setup --portal
hermes doctor
hermes update --check
hermes update --backup
```

### 日常

```bash
hermes
hermes --tui
hermes chat -q "Hello"
hermes -c
hermes -r <session_id>
hermes sessions list
hermes sessions rename <id> "title"
hermes config
hermes config edit
hermes config check
hermes config migrate
hermes model
hermes tools
hermes status
```

### Profile

```bash
hermes profile create coder
coder setup
coder chat
hermes profile use coder
hermes profile list
hermes profile create work --clone
hermes profile create backup --clone-all
```

### 网关

```bash
hermes gateway setup
hermes gateway
hermes gateway install
sudo hermes gateway install --system
hermes gateway start
hermes gateway stop
hermes gateway status
hermes pairing list
hermes pairing approve telegram <code>
hermes pairing revoke telegram <user_id>
```

### 技能与定时

```bash
hermes skills browse
hermes skills search <q>
hermes skills install <name>
hermes skills list
hermes skills audit
hermes bundles create <name> --skill a --skill b
hermes cron create "every 2h" "prompt" --skill <name>
hermes cron list
hermes cron pause <id>
hermes cron resume <id>
hermes cron run <id>
hermes cron remove <id>
hermes cron runs <id>
```

### 会话内

```text
/help
/model <name> --provider <p>
/tools
/skills browse
/new
/compress
/usage
/status
/title <name>
/resume
/bg <prompt>
/btw <question>
/review
/voice on
/rollback
/yolo
```

---

## 附录 B 术语表

| 术语 | 含义 |
|---|---|
| **Agent** | 使用配置与状态运行中的 Hermes 助手 |
| **Profile** | 独立主目录：配置、密钥、记忆、会话、技能、网关状态 |
| **Session** | 一次保存下来的完整对话，可恢复、可搜索 |
| **Gateway** | 常驻消息网关，连接多个平台，运行 cron |
| **Tool / Toolset** | 可调用能力 / 能力分组 |
| **Skill** | 按需加载的可复用流程文档 |
| **Memory** | 有界的持久事实（MEMORY.md / USER.md） |
| **Context file** | 项目级规则（AGENTS.md / .hermes.md） |
| **SOUL.md** | 全局人格与语气 |
| **Subagent** | 为子任务派生的隔离助手 |
| **MCP** | Model Context Protocol，接外部工具服务器 |
| **ACP** | Agent Client Protocol，接编辑器 |
| **Terminal backend** | 命令实际执行的位置（local/docker/ssh/...） |
| **Auxiliary model** | 处理压缩、视觉、标题等边缘任务的模型 |
| **Approval** | 危险命令的人工确认机制 |
| **DM pairing** | 未知用户通过一次性码获得访问权 |
| **Curator** | 技能生命周期维护流程 |
| **Cron** | 定时任务（由 gateway 调度） |
| **YOLO** | 绕过审批的模式，硬性黑名单仍生效 |

---

## 附录 C 全部文档地图

官方中文文档共 **252 个页面**，分为 11 个栏目。配套文件 [`Hermes-Agent-文档全景索引.md`](./Hermes-Agent-文档全景索引.md) 提供逐页索引；配套网页的“文档全景”页可搜索、可跳转。下面给出栏目结构与阅读优先级。

| 栏目 | 页数 | 先读什么 |
|---|---|---|
| Getting Started | 8 | 安装、快速入门、学习路径、更新 |
| Using Hermes | 33 | CLI、TUI、配置、模型、会话、Profile、安全、检查点 |
| Core Features | 36 | 工具、技能、记忆、上下文、插件、语音、看板、目标 |
| Automation | 8 | 子智能体、Cron、代码执行、Hooks、批处理 |
| Media & Web | 5 | 语音、生图、浏览器、视觉、消息网关 |
| Messaging Platforms | 35 | Telegram、Discord、Slack、WhatsApp、Signal、Email、Teams、飞书、企微 |
| Integrations | 12 | Providers、MCP、ACP、API、Honcho、路由 |
| Guides & Tutorials | 35 | 技巧、每日简报、团队助手、PR 审查、MCP、语音、SOUL |
| Developer Guide | 65 | 架构、Agent 循环、Prompt、工具运行时、插件、贡献 |
| Reference | 14 | CLI、斜杠命令、环境变量、工具、MCP 配置、FAQ |
| More | 1 | 用户故事 |

### 建议的文档阅读顺序

1. 安装 → 快速入门 → 学习路径
2. CLI → 配置 → 模型 → 会话 → Profile
3. 工具 → 安全 → 技能 → 记忆 → 上下文
4. 消息网关 → 平台页（只读你用的那个）
5. Cron → 委派 → 代码执行
6. MCP → 插件 → 语音 → 浏览器
7. 桌面 / Docker / 备份 / 更新
8. 架构 → Agent 循环 → Prompt → 工具运行时
9. CLI 参考 → 斜杠命令 → 环境变量 → FAQ

---

## 附录 D 故障排查速查

| 症状 | 优先检查 | 处理 |
|---|---|---|
| 启动报配置错 | `hermes doctor` | 修复配置，`config migrate` |
| 回复为空 | Provider/模型/key | `hermes model` 重选 |
| 工具不可用 | `hermes tools` / 工具集 | 开启对应工具集 |
| 会话找不到 | 当前 profile | `hermes sessions list`，`-p` 指定 |
| 网关收不到消息 | token/白名单/平台配置 | `gateway setup`、`gateway status` |
| 陌生人能控制 bot | 白名单/allow all | 立刻撤 token，配置允许列表 |
| 定时任务不跑 | gateway 是否运行 | `hermes gateway status`、`cron status` |
| 磁盘满 | 日志、会话、检查点 | 清理旧会话/日志，关检查点 |
| 更新后异常 | 依赖/配置迁移 | `doctor`、`config check`、回滚 |
| 模型“变笨” | 上下文、压缩、工具结果 | `/usage`、`/compress`、缩小任务 |

---

## 附录 E 自测答案

1. Profile 是独立状态目录，不做文件系统隔离；沙箱由终端后端提供。
2. SOUL=人格；USER=用户画像；MEMORY=Agent 笔记；AGENTS=项目规则。
3. 记忆在会话开始时注入为冻结快照，以保住 Prompt 前缀缓存；写盘立即生效，下次会话进 Prompt。
4. `.env` 放密钥/token/密码；`config.yaml` 放非机密配置。
5. 主模型处理所有对话与工具循环；辅助模型处理标题、视觉、压缩、审批评分、审查、语音等边缘任务。
6. 多步骤工具调用需要足够的工作记忆；小于 64K 会被拒绝。
7. `-c` 恢复最近/按标题的会话；`-r <id>` 按 ID 恢复。
8. 压缩只减少活跃上下文；删除会话才是从存储移除。
9. `interrupt`、`queue`、`steer`。
10. `local`。
11. 容器本身就是安全边界；责任转移到镜像、挂载、网络和密钥的最小化。
12. 默认拒绝，除非配置白名单、配对或显式允许所有。
13. 1 小时；`hermes pairing approve <platform> <code>`。
14. `smart`、`manual`、`off`。
15. Level 0 列表、Level 1 完整 SKILL.md、Level 2 具体参考文件。
16. Gateway 守护进程每 60 秒 tick；没有 gateway 就没有调度。
17. 子智能体以全新对话启动，只拿到父级传入的 goal/context，不共享父对话历史。
18. `mcp_<server>_<tool>`。
19. `/voice on` 后按 `Ctrl+B`。
20. 权限/白名单、密钥最小化、后端隔离、备份恢复、监控与回滚（也可答审批、日志、更新）。

---

## 资料来源与边界

- 主要来源：Nous Research 官方 Hermes Agent 简体中文文档（252 页），同步于 2026-11-29。
- 官方入口：<https://hermes-agent.nousresearch.com/docs/zh-Hans/>
- 快速入门：<https://hermes-agent.nousresearch.com/docs/zh-Hans/getting-started/quickstart>
- 学习路径：<https://hermes-agent.nousresearch.com/docs/zh-Hans/getting-started/learning-path>
- 安全：<https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/security>
- 配置：<https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/configuration>
- MCP：<https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/mcp>

**边界说明**：

- 本文是对官方文档的学习化重组，不是官方翻译或官方教程；具体行为以你安装的版本和官方文档为准。
- 文档中的模型名、价格、平台能力会变化；涉及费用、合规、生产安全的决策，请以官方最新页面和你自己的验证为准。
- 文中命令是“教学示例”，执行前请确认路径、权限和影响范围；不要在生产环境直接复制破坏性命令。
- 本文不构成对 Nous Research 的隶属、背书或合作关系声明。

---

*配套交互课：`hermes-flight-school.html`。打开后建议先选“探索者”路径，完成 10 个任务，再做最终考核。*
