/* Hermes Flight School — app */
(() => {
  "use strict";

  const KEY = "hermes-flight-school-v1";
  const THEME_KEY = "hermes-flight-theme";
  const DEFAULT = {
    v: 1,
    path: null,
    completed: {},
    labs: {},
    checks: {},
    quiz: {},
    xp: 0,
    badges: [],
    cards: { i: 0, known: [] },
    exam: { best: 0, attempts: 0, inProgress: null, lastResult: null },
    atlasVisited: false,
    streak: { days: 0, last: "" },
    motion: "auto"
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function load() {
    let raw = null;
    try { raw = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { raw = null; }
    const s = Object.assign(clone(DEFAULT), raw || {});
    s.completed = Object.assign({}, (raw && raw.completed) || {});
    s.labs = Object.assign({}, (raw && raw.labs) || {});
    s.checks = Object.assign({}, (raw && raw.checks) || {});
    s.quiz = Object.assign({}, (raw && raw.quiz) || {});
    s.badges = Array.isArray(s.badges) ? s.badges : [];
    s.cards = Object.assign({ i: 0, known: [] }, s.cards || {});
    s.cards.known = Array.isArray(s.cards.known) ? s.cards.known : [];
    s.exam = Object.assign({ best: 0, attempts: 0, inProgress: null, lastResult: null }, s.exam || {});
    s.streak = Object.assign({ days: 0, last: "" }, s.streak || {});
    return s;
  }

  let S = load();
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const today = () => new Date().toISOString().slice(0, 10);

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  }

  function toast(msg, kind = "") {
    const el = $("#toast");
    el.textContent = msg;
    el.className = "toast show " + kind;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { el.className = "toast " + kind; }, 2800);
  }

  function addXP(n, msg) {
    S.xp += n;
    save();
    syncChrome();
    if (msg) toast(msg + " +" + n + " XP", "good");
  }

  const BADGES = [
    { id: "first", icon: "✦", name: "首航", desc: "完成第 1 课", test: () => doneCount() >= 1 },
    { id: "five", icon: "✧", name: "巡航", desc: "完成 5 课", test: () => doneCount() >= 5 },
    { id: "all", icon: "☤", name: "毕业", desc: "完成全部 10 课", test: () => doneCount() === 10 },
    { id: "labs", icon: "⚗", name: "实验派", desc: "完成全部实验室", test: () => COURSE.missions.every(m => S.labs[m.id]) },
    { id: "safety", icon: "⛨", name: "守门人", desc: "完成工具与安全", test: () => !!S.completed.m06 },
    { id: "path", icon: "➤", name: "航线达成", desc: "完成当前航线", test: () => currentPath() && currentPath().missions.every(id => S.completed[id]) },
    { id: "ace", icon: "◎", name: "满分飞行员", desc: "最终考核 ≥ 80", test: () => S.exam.best >= 80 },
    { id: "atlas", icon: "▦", name: "档案员", desc: "打开文档全景", test: () => S.atlasVisited }
  ];

  function awardBadges(silent) {
    const fresh = [];
    BADGES.forEach(b => {
      if (!S.badges.includes(b.id) && b.test()) {
        S.badges.push(b.id);
        fresh.push(b);
      }
    });
    if (fresh.length) {
      fakeAddXP(fresh.length * 25);
      save();
      if (!silent) toast("获得徽章：" + fresh.map(x => x.name).join("、") + "  +" + fresh.length * 25 + " XP", "good");
    }
    return fresh;
  }
  function fakeAddXP(n) { S.xp += n; }

  function doneCount() { return Object.keys(S.completed).filter(k => S.completed[k]).length; }
  function currentPath() { return COURSE.paths.find(p => p.id === S.path) || null; }
  function pct() { return Math.round(doneCount() / COURSE.missions.length * 100); }
  function nextMission() {
    const p = currentPath();
    const list = p ? COURSE.missions.filter(m => p.missions.includes(m.id)) : COURSE.missions;
    return list.find(m => !S.completed[m.id]) || list[0] || COURSE.missions[0];
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    $("#themeIcon").textContent = theme === "dark" ? "☀" : "◐";
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
  }
  function toggleTheme() {
    applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  }
  function applyMotion() {
    const reduced = S.motion === "reduced" || (S.motion === "auto" && matchMedia("(prefers-reduced-motion: reduce)").matches);
    document.body.classList.toggle("no-motion", reduced);
    const b = $("#motionBtn");
    if (b) b.textContent = "动效：" + (S.motion === "reduced" ? "已减弱" : "跟随系统");
  }

  function touchStreak() {
    const t = today();
    if (S.streak.last === t) return;
    const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    S.streak.days = S.streak.last === y ? (S.streak.days || 0) + 1 : 1;
    S.streak.last = t;
    save();
  }

  function syncChrome() {
    const d = doneCount();
    const p = pct();
    $("#sidePct").textContent = p + "%";
    $("#sideBar").style.width = p + "%";
    $("#sideDone").textContent = d + " / 10 课";
    $("#sideXp").textContent = S.xp + " XP";
    $("#xpTop").textContent = S.xp;
    const path = currentPath();
    $("#pathChipName").textContent = path ? path.name + " · " + path.en : "未选择 · 自由探索";
    const dot = $("#pathChip .path-dot");
    if (dot) dot.style.background = path ? `var(--${path.color})` : "var(--faint)";
    renderSideMissions();
    markActiveNav();
  }

  function renderSideMissions() {
    const box = $("#sideMissions");
    if (!box) return;
    box.innerHTML = COURSE.missions.map(m => {
      const done = !!S.completed[m.id];
      return `<a href="#/mission/${m.id}" data-mission="${m.id}" class="${done ? "done" : ""}">
        <span class="mission-dot">${done ? "✓" : m.num}</span>
        <span>${esc(m.title)}</span>
      </a>`;
    }).join("");
  }

  function markActiveNav() {
    const page = (location.hash || "#/home").split("/")[1] || "home";
    $$(".side-nav a").forEach(a => a.classList.remove("active"));
    $$(".side-nav a[data-nav]").forEach(a => {
      if (a.dataset.nav === page) a.classList.add("active");
    });
    if (page === "mission") {
      const id = location.hash.split("/")[2];
      $$(".side-nav a[data-mission]").forEach(a => a.classList.toggle("active", a.dataset.mission === id));
    }
  }

  function setCrumb(parts) {
    $("#crumb").innerHTML = `<span>飞行学院</span><i>/</i><b>${esc(parts)}</b>`;
  }

  function route() {
    const hash = location.hash || "#/home";
    const parts = hash.replace(/^#\//, "").split("/");
    const page = parts[0] || "home";
    const id = parts[1] || "";
    const app = $("#app");
    let html = "";
    if (page === "mission") {
      html = renderMission(id);
      setCrumb("任务 " + (COURSE.missions.find(m => m.id === id)?.num || ""));
    } else if (page === "map") {
      html = renderMap(); setCrumb("学习地图");
    } else if (page === "cards") {
      html = renderCards(); setCrumb("闪卡训练");
    } else if (page === "exam") {
      html = renderExam(); setCrumb("最终考核");
    } else if (page === "atlas") {
      html = renderAtlas(); setCrumb("文档全景");
    } else if (page === "glossary") {
      html = renderGlossary(); setCrumb("术语库");
    } else {
      html = renderHome(); setCrumb("驾驶舱");
    }
    app.innerHTML = html;
    app.classList.remove("page-enter");
    void app.offsetWidth;
    app.classList.add("page-enter");
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    bindCommon();
    if (page === "mission") bindMission(id);
    if (page === "home") bindHome();
    if (page === "map") bindPathCards();
    if (page === "cards") bindCards();
    if (page === "exam") bindExam();
    if (page === "atlas") bindAtlas();
    if (page === "glossary") bindGlossary();
    syncChrome();
    closeSidebar();
  }

  function go(hash) {
    if (location.hash === hash) route();
    else location.hash = hash;
  }

  function renderHome() {
    const path = currentPath();
    const nm = nextMission();
    const p = pct();
    const d = doneCount();
    const circ = 2 * Math.PI * 54;
    const offset = circ * (1 - p / 100);
    const track = path ? COURSE.missions.filter(m => path.missions.includes(m.id)) : COURSE.missions;
    const nextLabel = d === 0 ? "开始第 1 课" : (d === 10 ? "复习任意一课" : "继续任务 " + nm.num);

    return `
    <section class="hero">
      <div class="hero-copy">
        <div class="eyebrow">FIELD MANUAL 01 · HERMES AGENT</div>
        <h1>把 AI 从聊天框，<br>带进 <em>真实世界</em>。</h1>
        <p class="hero-lede">这不是“再多看一遍文档”。你会亲手拆开 Hermes 的五个核心部件，完成 10 个任务、20 次判断、10 个互动实验，最后得到一套能上线的 <b>常驻智能体</b>。</p>
        <div class="hero-actions">
          <a class="btn primary" href="#/mission/${nm.id}">${nextLabel} <span>→</span></a>
          <a class="btn ghost" href="#/map">先看学习地图</a>
        </div>
        <div class="hero-note">
          <div class="avatars"><span>☤</span><span>⌘</span><span>◈</span></div>
          <span>基于官方中文文档 ${COURSE.meta.docs} 页 · 离线可用 · 进度保存在本机</span>
        </div>
      </div>
      <div class="orbital-wrap" aria-hidden="true">
        <div class="orbit-note">同一个 Agent<br>五种入口</div>
        <div class="orbital">
          <div class="orbit-core">☤<small>AGENT CORE</small></div>
          <div class="orbit-node n1"><i></i>MODEL</div>
          <div class="orbit-node n2"><i></i>TOOLS</div>
          <div class="orbit-node n3"><i></i>MEMORY</div>
          <div class="orbit-node n4"><i></i>GATEWAY</div>
        </div>
        <div class="orbit-caption">IT THINKS · IT ACTS · IT REMEMBERS</div>
      </div>
    </section>

    <div class="stat-strip">
      <div><b>10<small>课</small></b><span>从安装到上线</span></div>
      <div><b>20<small>题</small></b><span>每课出口测验</span></div>
      <div><b>${COURSE.glossary.length}<small>词</small></b><span>核心术语与闪卡</span></div>
      <div><b>252<small>页</small></b><span>官方文档全景索引</span></div>
    </div>

    <div class="sec-head">
      <div>
        <div class="eyebrow">CHOOSE YOUR ROUTE</div>
        <h2>选择你的航线</h2>
        <p>三条航线共享同一套核心课程，只是取舍不同。随时可以换线，进度不会丢。</p>
      </div>
      <span class="mono muted" style="font-size:9px">CLICK TO SET</span>
    </div>
    <div class="path-grid">
      ${COURSE.paths.map(pth => {
        const pd = pth.missions.filter(id => S.completed[id]).length;
        return `<button class="path-card ${S.path === pth.id ? "selected" : ""}" data-path="${pth.id}" style="--pc:var(--${pth.color})" type="button">
          <div class="pc-top"><span class="pc-glyph">${pth.glyph}</span><span class="pc-en">${pth.en}</span></div>
          <h3>${pth.name}</h3>
          <div class="pc-level">${pth.level} · ${pth.time}</div>
          <p>${pth.desc}</p>
          <div class="pc-foot"><span>${pd} / ${pth.missions.length} 课</span><b>${S.path === pth.id ? "当前航线 ✓" : "选择 →"}</b></div>
        </button>`;
      }).join("")}
    </div>

    <div class="sec-head">
      <div>
        <div class="eyebrow">INSTRUMENT PANEL</div>
        <h2>你的学习仪表</h2>
        <p>进度、经验与徽章都存于当前浏览器，不上传、不联网。</p>
      </div>
      <a href="#/exam" class="link-arrow">直接挑战最终考核 →</a>
    </div>
    <div class="dash-grid">
      <div class="dash-card">
        <div class="progress-row">
          <div class="ring-wrap">
            <svg viewBox="0 0 120 120">
              <circle class="ring-bg" cx="60" cy="60" r="54"></circle>
              <circle class="ring-fg" cx="60" cy="60" r="54" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"></circle>
            </svg>
            <div class="ring-center"><b>${p}%</b><span>OVERALL</span></div>
          </div>
          <div class="progress-copy">
            <div class="next-label">${d === 10 ? "COURSE COMPLETE" : "NEXT WAYPOINT"}</div>
            <h4>${d === 10 ? "全部任务完成" : esc(nm.num + " · " + nm.title)}</h4>
            <p>${d === 10 ? "你已经走完主航线。去最终考核检验迁移能力，或回到任意一课复习实验室。" : esc(nm.outcome)}</p>
            <a class="btn small ghost" href="#/mission/${nm.id}">${d === 10 ? "复习本课" : "继续 →"}</a>
            <div class="xp-line"><b>${S.xp}</b><span>XP · 连续 ${S.streak.days || 1} 天</span></div>
          </div>
        </div>
      </div>
      <div class="dash-card">
        <h3>徽章墙</h3>
        <div class="sub">${S.badges.length} / ${BADGES.length} 已解锁 · 完成实验室与考核可收集</div>
        <div class="badges">
          ${BADGES.map(b => `<div class="badge ${S.badges.includes(b.id) ? "on" : ""}" title="${esc(b.desc)}"><i>${b.icon}</i><b>${b.name}</b><span>${S.badges.includes(b.id) ? "已获得" : b.desc}</span></div>`).join("")}
        </div>
      </div>
    </div>

    <div class="sec-head">
      <div>
        <div class="eyebrow">THE TEN MISSIONS</div>
        <h2>${path ? "当前航线 · " + path.name : "全部任务"}</h2>
        <p>${path ? `这条航线包含 ${path.missions.length} 课；换线不会清空进度。` : "还没有选航线。先自由探索，或回到上方选一条。"}</p>
      </div>
      <a href="#/map" class="link-arrow">完整地图 →</a>
    </div>
    <div class="track">
      ${track.map(m => {
        const done = !!S.completed[m.id];
        return `<a class="track-row ${done ? "done" : ""}" href="#/mission/${m.id}">
          <div class="track-num">${done ? "✓ CLEAR" : "M" + m.num}</div>
          <div class="track-body"><h3>${esc(m.title)}</h3><p>${esc(m.subtitle)} · ${esc(m.outcome)}</p></div>
          <div class="track-meta"><span>${m.minutes} MIN</span><span>${esc(m.level)}</span><span class="track-state">${done ? "✓" : "→"}</span></div>
        </a>`;
      }).join("")}
    </div>

    <section class="home-atlas">
      <div>
        <div class="eyebrow">THE FULL ARCHIVE</div>
        <h2>252 页文档，变成一张可搜索的地图</h2>
        <p>安装、配置、网关、MCP、插件、开发者指南、CLI 参考……全部 11 个栏目都在这里。学完课程后，用它查细节。</p>
      </div>
      <div class="ha-right">
        <div class="ha-count">252<small>PAGES</small></div>
        <a class="btn ghost" href="#/atlas">打开文档全景</a>
      </div>
    </section>`;
  }

  function bindHome() {
    bindPathCards();
  }

  function bindPathCards() {
    $$(".path-card").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.path;
        S.path = S.path === id ? null : id;
        save();
        awardBadges();
        toast(S.path ? "航线已设为：" + currentPath().name : "已切换为自由探索");
        route();
        setTimeout(() => { const el = $(".path-grid"); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); }, 20);
      });
    });
  }

  function renderMap() {
    const path = currentPath();
    return `<section class="map-intro">
      <div class="eyebrow">LEARNING MAP · 10 WAYPOINTS</div>
      <h1>不是“读完”，是“飞过”。</h1>
      <p>每一课都有一个可观察的结果：能解释、能判断、能操作。按顺序走最稳；也可以跳到最需要的航点。</p>
    </section>
    <div class="method-band">
      <div><b>01 · 先预判</b><span>读标题和 outcome，先花 30 秒猜“这一课会讲什么”，再往下看。</span></div>
      <div><b>02 · 再操作</b><span>每个实验室都要求你做一个判断。做错比看对更有价值。</span></div>
      <div><b>03 · 后复述</b><span>合上页面，用 3 句话向别人解释这一课，再回来做出口测验。</span></div>
    </div>
    <div class="path-grid" style="margin-top:26px">
      ${COURSE.paths.map(pth => {
        const pd = pth.missions.filter(id => S.completed[id]).length;
        return `<button class="path-card ${S.path === pth.id ? "selected" : ""}" data-path="${pth.id}" style="--pc:var(--${pth.color})" type="button">
          <div class="pc-top"><span class="pc-glyph">${pth.glyph}</span><span class="pc-en">${pth.en}</span></div>
          <h3>${pth.name}</h3><div class="pc-level">${pth.level} · ${pth.time}</div>
          <p>${pth.outcome}</p>
          <div class="pc-foot"><span>${pd} / ${pth.missions.length} 课</span><b>${S.path === pth.id ? "当前航线 ✓" : "选择 →"}</b></div>
        </button>`;
      }).join("")}
    </div>
    <div class="map-board">
      ${COURSE.missions.map(m => {
        const done = !!S.completed[m.id];
        const lab = !!S.labs[m.id];
        const quiz = S.quiz[m.id] ? Object.keys(S.quiz[m.id]).length : 0;
        return `<a class="map-row" href="#/mission/${m.id}">
          <div class="mr-num">M${m.num}</div>
          <div><h3>${esc(m.title)}</h3><p>${esc(m.subtitle)}</p></div>
          <div class="mr-progress"><span class="mr-min">${m.minutes} MIN</span><div class="mr-bar"><i style="width:${done ? 100 : Math.round((lab ? 50 : 0) + quiz / 2 * 50)}%"></i></div></div>
          <div class="mr-state ${done ? "done" : ""}">${done ? "CLEARED" : lab || quiz ? "IN FLIGHT" : "—"}</div>
        </a>`;
      }).join("")}
    </div>
    <div class="map-legend"><span>● 实线：课程顺序</span><span>✓ CLEARED：已完成</span><span>IN FLIGHT：实验/测验进行中</span></div>
    <div class="plan-band">
      <div class="pb-head"><div class="eyebrow">30-DAY CADENCE</div><h2>一张可执行的节奏表</h2><p>每天 30–60 分钟。不要追求“全部看完”，追求“每一步都有可验收的结果”。</p></div>
      <div class="pb-grid">
        <div><b>W1</b><span>跑通</span><p>安装 → Provider → 第一次对话 → 会话恢复 → 文件地图</p></div>
        <div><b>W2</b><span>懂你</span><p>AGENTS.md → SOUL.md → 记忆诊所 → 一次 /review 复盘</p></div>
        <div><b>W3</b><span>自动化</span><p>第一个 Skill → Cron → 每日简报 → 看日志 → 优化 Prompt</p></div>
        <div><b>W4</b><span>上线</span><p>Telegram/Discord → 白名单 → 分级 → Docker → 备份 → 演示</p></div>
      </div>
    </div>`;
  }

  function missionNav(index) {
    const prev = COURSE.missions[index - 1];
    const next = COURSE.missions[index + 1];
    return `<div class="mission-nav">
      ${prev ? `<a class="btn ghost small" href="#/mission/${prev.id}">← M${prev.num} ${esc(prev.title)}</a>` : `<a class="btn ghost small" href="#/map">← 学习地图</a>`}
      ${next ? `<a class="btn small" href="#/mission/${next.id}">M${next.num} ${esc(next.title)} →</a>` : `<a class="btn small" href="#/exam">进入最终考核 →</a>`}
    </div>`;
  }

  function renderMission(id) {
    const m = COURSE.missions.find(x => x.id === id);
    if (!m) return `<div class="lab-body"><h2>找不到这一课</h2><p class="muted">返回 <a href="#/map">学习地图</a>。</p></div>`;
    const index = COURSE.missions.indexOf(m);
    const checks = S.checks[m.id] || m.checklist.map(() => false);
    const checkDone = m.checklist.filter((_, i) => checks[i]).length;
    const done = !!S.completed[m.id];
    const allChecked = checkDone === m.checklist.length;
    const quizState = S.quiz[m.id] || {};
    const quizDone = Object.keys(quizState).length;
    const labDone = !!S.labs[m.id];

    return `<div class="mission-head">
      <div class="eyebrow">MISSION ${m.num} · ${esc(m.level)} · ${m.minutes} MIN</div>
      <div class="mission-title-row">
        <div>
          <h1><small>${esc(m.subtitle)}</small>${esc(m.title)}</h1>
          <p class="mission-outcome">${esc(m.outcome)}</p>
          <div class="meta-pills">
            ${done ? `<span class="pill aegean">✓ 已完成</span>` : `<span class="pill coral">进行中</span>`}
            <span class="pill">${m.sections.length} 个概念</span>
            <span class="pill">${m.checklist.length} 项检查</span>
            <span class="pill">${m.quiz.length} 题测验</span>
            <span class="pill">1 个实验室</span>
          </div>
        </div>
      </div>
    </div>
    <div class="mission-grid">
      <article class="lesson-body">
        <div class="brief"><div class="b-label">BRIEFING · 航线简报</div><p>${m.story}</p></div>
        ${m.sections.map(s => `<section><h2>${esc(s.h)}</h2>${s.html}</section>`).join("")}
        ${renderLab(m)}
        ${renderQuiz(m, quizState)}
        <div class="sources-block">
          <div class="ab-label">SOURCES · 本课出处</div>
          ${m.sources.map(s => `<a href="${s.u}" target="_blank" rel="noopener">${esc(s.t)} ↗</a>`).join("")}
        </div>
        ${missionNav(index)}
      </article>
      <aside class="mission-aside">
        <div class="aside-block">
          <div class="ab-label">FLIGHT CHECK</div>
          <div class="aside-progress">
            <div><b>${checkDone}/${m.checklist.length}</b><span>检查项</span></div>
            <div><b>${labDone ? "✓" : "—"}</b><span>实验室</span></div>
            <div><b>${quizDone}/${m.quiz.length}</b><span>测验</span></div>
          </div>
          <div class="check-list">
            ${m.checklist.map((c, i) => `<label class="check-item"><input type="checkbox" data-check="${i}" ${checks[i] ? "checked" : ""}><span>${esc(c)}</span></label>`).join("")}
          </div>
          <button class="btn primary small aside-complete" data-complete="${m.id}" ${done || !allChecked ? "disabled" : ""}>
            ${done ? "✓ 本课已完成" : allChecked ? "完成本课 +100 XP" : "勾选全部检查项后完成"}
          </button>
        </div>
        <div class="aside-block">
          <div class="ab-label">WHY IT MATTERS</div>
          <h4>${esc(m.subtitle)}</h4>
          <p>${esc(m.outcome)}</p>
        </div>
        <div class="aside-block">
          <div class="ab-label">SOURCES</div>
          ${m.sources.map(s => `<a href="${s.u}" target="_blank" rel="noopener">${esc(s.t)} ↗</a>`).join("")}
        </div>
      </aside>
    </div>`;
  }

  function renderLab(m) {
    const done = !!S.labs[m.id];
    return `<section class="lab ${done ? "finished" : ""}" id="lab" data-mid="${m.id}">
      <div class="lab-head">
        <div class="lab-kicker"><span>INTERACTIVE LAB · 动手实验</span><span>${esc(m.lab.toUpperCase())}</span></div>
        <h2>${labTitle(m.lab)}</h2>
        <p>${labIntro(m.lab)}</p>
      </div>
      <div class="lab-body" id="labBody"></div>
      <div class="lab-foot">
        <div class="lab-status"><i></i><span id="labStatus">${done ? "CLEARED · +40 XP" : "NOT STARTED · 完成实验可获得 40 XP"}</span></div>
        <button class="lab-reset" type="button" data-lab-reset="${m.id}">重置实验</button>
      </div>
    </section>`;
  }

  function labTitle(t) {
    return ({
      arch: "系统剖面：把 Hermes 拆开看",
      install: "航线规划器：选对安装与 Provider",
      files: "文件分拣台：每条信息都有抽屉",
      terminal: "驾驶舱模拟器：命令与恢复",
      memory: "记忆诊所：它到底该记住什么",
      security: "安全塔台：批准还是拒绝",
      cron: "自动化控制台：让任务到点自己跑",
      gateway: "登机口：谁能进来，能做什么",
      extensions: "扩展路由：MCP、插件还是技能",
      launch: "发射前检查：能不能上线"
    })[t] || "动手实验";
  }
  function labIntro(t) {
    return ({
      arch: "依次点开四个层，理解入口、循环、工具与持久层如何咬合。",
      install: "选择你的系统与目标，得到一条可执行的安装路线；再看首航后的下一步。",
      files: "把八条信息放进正确的抽屉。放错时，想想它到底属于“谁”。",
      terminal: "输入真实命令，观察模拟输出。完成三个任务即可通关。",
      memory: "为每条信息选择归宿，并观察记忆预算如何被消耗。",
      security: "六个真实场景。你的选择会立刻得到解释——没有“全对”的按钮。",
      cron: "组合频率、任务与投递目标，生成一条可复制的 Cron 命令。",
      gateway: "调整白名单、管理员与只读策略，看看陌生人、队友和你会发生什么。",
      extensions: "为六个需求选择正确的扩展方式。选错会得到提示。",
      launch: "十项配置，有些是保命项，有些是陷阱。把危险的开关关掉。"
    })[t] || "";
  }

  function renderQuiz(m, st) {
    const answered = Object.keys(st).length;
    const correct = Object.values(st).filter(x => x.correct).length;
    return `<section class="quiz-box" id="quizBox">
      <div class="quiz-head"><div><span>EXIT CHECK · 出口测验</span><h2>别急着翻页，先判断</h2></div><div class="mono muted" style="font-size:9px">${answered}/${m.quiz.length} ANSWERED</div></div>
      <div class="quiz-body" id="quizBody">
        ${m.quiz.map((q, qi) => {
          const a = st[qi];
          return `<div class="q-item ${a ? "answered" : ""}" data-qitem="${qi}">
            <div class="q-text"><span class="q-num">Q${qi + 1}</span>${esc(q.q)}</div>
            <div class="q-options">
              ${q.options.map((o, oi) => {
                let cls = "";
                if (a) {
                  if (oi === q.a) cls = "good";
                  else if (oi === a.picked) cls = "bad";
                }
                return `<button type="button" data-quiz="${m.id}" data-q="${qi}" data-opt="${oi}" class="${cls}" ${a ? "disabled" : ""}>${String.fromCharCode(65 + oi)}. ${esc(o)}</button>`;
              }).join("")}
            </div>
            <div class="q-why">${a ? (a.correct ? "✓ 正确。" : "× 不对。正确答案：" + String.fromCharCode(65 + q.a) + "。") + " " + esc(q.why) : ""}</div>
          </div>`;
        }).join("")}
        <div class="q-score"><span>${answered === m.quiz.length ? "测验完成 · 答对 " + correct + "/" + m.quiz.length : "选一个答案，立刻看到解释"}</span><span>${answered === m.quiz.length && correct === m.quiz.length ? "PERFECT" : ""}</span></div>
      </div>
    </section>`;
  }

  function bindMission(id) {
    const m = COURSE.missions.find(x => x.id === id);
    if (!m) return;
    bindLab(m);
    $$('input[data-check]').forEach(inp => {
      inp.addEventListener("change", () => {
        const arr = (S.checks[m.id] || m.checklist.map(() => false)).slice();
        arr[Number(inp.dataset.check)] = inp.checked;
        S.checks[m.id] = arr;
        save();
        const all = arr.every(Boolean);
        const btn = $("[data-complete]");
        if (btn) {
          btn.disabled = !all || !!S.completed[m.id];
          btn.textContent = S.completed[m.id] ? "✓ 本课已完成" : all ? "完成本课 +100 XP" : "勾选全部检查项后完成";
        }
        if (all && !S.completed[m.id]) toast("检查项全部完成，可以结课了");
      });
    });
    $("[data-complete]")?.addEventListener("click", () => {
      if (S.completed[m.id]) return;
      S.completed[m.id] = true;
      addXP(100);
      const fresh = awardBadges();
      save();
      toast("任务完成：" + m.title + (fresh.length ? " · 新徽章 " + fresh.map(x => x.name).join("、") : ""), "good");
      const next = COURSE.missions[COURSE.missions.indexOf(m) + 1];
      const here = "#/mission/" + m.id;
      if (next) setTimeout(() => { if (location.hash === here) go("#/mission/" + next.id); }, 650);
      else setTimeout(() => { if (location.hash === here) go("#/exam"); }, 650);
    });
    bindQuiz(m);
    $("[data-lab-reset]")?.addEventListener("click", () => {
      toast("实验已重置");
      route();
      setTimeout(() => $("#lab")?.scrollIntoView({ behavior: "smooth", block: "center" }), 30);
    });
  }

  function bindQuiz(m) {
    $$("[data-quiz]").forEach(btn => {
      btn.addEventListener("click", () => {
        const qi = Number(btn.dataset.q);
        const oi = Number(btn.dataset.opt);
        const q = m.quiz[qi];
        if ((S.quiz[m.id] || {})[qi]) return;
        const correct = oi === q.a;
        S.quiz[m.id] = Object.assign({}, S.quiz[m.id] || {});
        S.quiz[m.id][qi] = { picked: oi, correct };
        if (correct) addXP(10);
        save();
        const item = btn.closest("[data-qitem]");
        item.classList.add("answered");
        $$("button", item).forEach((b, i) => {
          b.disabled = true;
          if (i === q.a) b.classList.add("good");
          else if (i === oi) b.classList.add("bad");
        });
        const why = $(".q-why", item);
        why.textContent = (correct ? "✓ 正确。" : "× 不对。正确答案：" + String.fromCharCode(65 + q.a) + "。") + " " + q.why;
        const st = S.quiz[m.id];
        const answered = Object.keys(st).length;
        const right = Object.values(st).filter(x => x.correct).length;
        $(".q-score span:first-child").textContent = answered === m.quiz.length ? "测验完成 · 答对 " + right + "/" + m.quiz.length : "选一个答案，立刻看到解释";
        const last = $(".q-score span:last-child");
        if (last) last.textContent = answered === m.quiz.length && right === m.quiz.length ? "PERFECT" : "";
        if (answered === m.quiz.length && right === m.quiz.length) toast("出口测验满分 +20 XP", "good");
        awardBadges();
        syncChrome();
      });
    });
  }

  /* ---------------- labs ---------------- */

  function bindLab(m) {
    const body = $("#labBody");
    if (!body) return;
    ({ arch: labArch, install: labInstall, files: labFiles, terminal: labTerminal, memory: labMemory, security: labSecurity, cron: labCron, gateway: labGateway, extensions: labExtensions, launch: labLaunch })[m.lab](body, m);
  }

  function finishLab(m, score, detail) {
    const box = $("#lab");
    if (!S.labs[m.id]) {
      S.labs[m.id] = { done: true, score: score, at: Date.now() };
      addXP(40);
      const fresh = awardBadges();
      toast("实验通关" + (detail ? "：" + detail : "") + (fresh.length ? " · " + fresh.map(x => x.name).join("、") : ""), "good");
      save();
    }
    if (box) {
      box.classList.add("finished");
      const st = $("#labStatus");
      if (st) st.textContent = "CLEARED · " + (score || "") + (score ? " · " : "") + "+40 XP";
    }
    syncChrome();
  }

  function labArch(body, m) {
    const visited = new Set(S.labs[m.id] ? LAB.arch.layers.map(x => x.id) : []);
    body.innerHTML = `<div class="arch-board">
      ${LAB.arch.layers.map((l, i) => `<button class="arch-layer ${visited.has(l.id) ? "active" : ""}" data-arch="${l.id}" style="--ac:var(--${l.color})" type="button">
        <span class="al-name"><i></i>${esc(l.name)}</span>
        <span class="al-desc">${esc(l.sub)} · 点击展开</span>
        <span class="al-arrow">${visited.has(l.id) ? "✓" : "→"}</span>
      </button>`).join("")}
    </div>
    <div class="arch-detail" id="archDetail"><div class="ad-name">SYSTEM MAP</div><p>从上到下：入口接收请求，循环做判断，工具改变世界，持久层记住结果。</p><small>依次点开四层，观察它们如何互相依赖。</small></div>`;
    body.querySelectorAll("[data-arch]").forEach(btn => {
      btn.addEventListener("click", () => {
        const layer = LAB.arch.layers.find(x => x.id === btn.dataset.arch);
        visited.add(layer.id);
        $$("[data-arch]", body).forEach(b => b.classList.toggle("active", visited.has(b.dataset.arch)));
        const d = $("#archDetail");
        d.style.setProperty("--ac", `var(--${layer.color})`);
        d.innerHTML = `<div class="ad-name">${esc(layer.name)} · ${esc(layer.sub)}</div><p>${esc(layer.desc)}</p><small>${esc(layer.fact)}</small>`;
        if (visited.size === LAB.arch.layers.length) finishLab(m, "4/4", "系统剖面");
      });
    });
  }

  const INSTALL_ADVICE = {
    windows: { name: "Windows 原生", cmd: "iex (irm https://hermes-agent.nousresearch.com/install.ps1)", note: "不想开 WSL 时使用。Windows Terminal 是更好的终端选择。" },
    macos: { name: "macOS", cmd: "curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash", note: "Apple Silicon 可直接用 Desktop 安装包；源码安装同样可用。" },
    linux: { name: "Linux / WSL2", cmd: "curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash", note: "WSL2 里安装后，用 Linux 侧路径；不要把配置混进 Windows 侧。" },
    android: { name: "Android / Termux", cmd: "pkg install hermes-agent", note: "先按 Termux 指南添加签名仓库；只支持标准 Termux aarch64。" }
  };
  const GOAL_STEPS = {
    local: ["hermes setup", "hermes doctor", "运行一次包含工具调用的真实对话", "hermes -c 验证会话恢复"],
    bot: ["hermes setup", "hermes gateway setup", "设置 *_ALLOWED_USERS 白名单", "在目标聊天里 /sethome"],
    model: ["安装 Ollama 或 llama.cpp", "hermes model → 自定义 endpoint", "确认上下文 ≥ 64K", "测试一次工具调用"]
  };

  function labInstall(body, m) {
    let os = "windows", goal = "local";
    const draw = () => {
      const a = INSTALL_ADVICE[os];
      body.innerHTML = `<div class="lab-label">你的系统</div>
        <div class="choice-row">${Object.entries(INSTALL_ADVICE).map(([k, v]) => `<button class="choice ${os === k ? "on" : ""}" data-os="${k}" type="button">${v.name}</button>`).join("")}</div>
        <div class="lab-label">你的目标</div>
        <div class="choice-row">
          <button class="choice ${goal === "local" ? "on" : ""}" data-goal="local" type="button">本机先跑通</button>
          <button class="choice ${goal === "bot" ? "on" : ""}" data-goal="bot" type="button">搭消息机器人</button>
          <button class="choice ${goal === "model" ? "on" : ""}" data-goal="model" type="button">本地模型</button>
        </div>
        <div class="advice">
          <h4>${esc(a.name)} · ${goal === "local" ? "最小可用" : goal === "bot" ? "机器人路线" : "本地模型路线"}</h4>
          <p>${esc(a.note)}</p>
          <div class="cmd"><span>${esc(a.cmd)}</span><button type="button" data-copy-text="${esc(a.cmd)}">COPY</button></div>
          <ol>${GOAL_STEPS[goal].map(s => `<li>${esc(s)}</li>`).join("")}</ol>
          <div style="margin-top:10px"><button class="btn small primary" data-adopt="1" type="button">采用这条航线 · 完成实验</button></div>
        </div>`;
      body.querySelectorAll("[data-os]").forEach(b => b.onclick = () => { os = b.dataset.os; draw(); });
      body.querySelectorAll("[data-goal]").forEach(b => b.onclick = () => { goal = b.dataset.goal; draw(); });
      body.querySelector("[data-adopt]")?.addEventListener("click", () => finishLab(m, a.name, "航线规划"));
    };
    draw();
  }

  function labFiles(body, m) {
    let selected = null;
    const placed = {};
    let mistakes = 0;
    const draw = () => {
      const items = LAB.files.items;
      body.innerHTML = `<div class="sorter">
        <div class="sort-bank">
          ${items.filter(i => !placed[i.id]).map(i => `<button class="sort-item ${selected === i.id ? "sel" : ""}" data-item="${i.id}" type="button">${esc(i.text)}</button>`).join("") || `<div class="muted" style="font-size:10px">全部分拣完成</div>`}
        </div>
        <div class="sort-bins">
          ${LAB.files.bins.map(b => `<button class="sort-bin" data-bin="${b.id}" type="button"><b>${esc(b.name)}</b><span>${esc(b.hint)}</span><div class="placed-list">${Object.entries(placed).filter(([, v]) => v === b.id).map(([k]) => `<i>✓ ${esc(items.find(x => x.id === k).text.slice(0, 12))}…</i>`).join("")}</div></button>`).join("")}
        </div>
      </div>
      <div class="sorter-foot"><span>${selected ? "已选一张卡，点击右侧抽屉" : "先点一张卡片，再点它该去的抽屉"}</span><span>${Object.keys(placed).length}/8 · 失误 ${mistakes}</span></div>`;
      body.querySelectorAll("[data-item]").forEach(b => b.onclick = () => { selected = b.dataset.item; draw(); });
      body.querySelectorAll("[data-bin]").forEach(b => b.onclick = () => {
        if (!selected) { toast("先选一张卡片"); return; }
        const item = items.find(x => x.id === selected);
        if (item.bin === b.dataset.bin) {
          placed[item.id] = item.bin;
          selected = null;
          draw();
          if (Object.keys(placed).length === items.length) finishLab(m, (8 - mistakes) + "/8", "文件分拣");
        } else {
          mistakes++;
          toast("再想想：它更像“谁”的信息？", "bad");
          draw();
        }
      });
    };
    draw();
  }

  function labMemory(body, m) {
    const items = LAB.memory.items;
    const state = {};
    let done = false;
    const draw = () => {
      const memUsed = items.filter(i => state[i.id] === "memory" && i.bin === "memory").reduce((a, i) => a + i.w, 0);
      const userUsed = items.filter(i => state[i.id] === "user" && i.bin === "user").reduce((a, i) => a + i.w, 0);
      const correct = items.filter(i => state[i.id] === i.bin).length;
      body.innerHTML = `<div class="budget">
        <div><label><span>MEMORY 示例预算</span><span>${memUsed}/300</span></label><div class="bt"><i class="${memUsed > 300 ? "full" : ""}" style="width:${Math.min(100, memUsed / 3)}%"></i></div></div>
        <div><label><span>USER 示例预算</span><span>${userUsed}/300</span></label><div class="bt"><i class="${userUsed > 300 ? "full" : ""}" style="width:${Math.min(100, userUsed / 3)}%"></i></div></div>
      </div>
      ${items.map(i => {
        const v = state[i.id] || "";
        const ok = v && v === i.bin;
        const bad = v && v !== i.bin;
        return `<div class="mem-item ${ok ? "good" : bad ? "bad" : ""}"><span>${esc(i.text)}</span><select data-mem="${i.id}">
          <option value="">放到…</option>
          ${LAB.memory.bins.map(b => `<option value="${b.id}" ${v === b.id ? "selected" : ""}>${b.name} · ${b.hint}</option>`).join("")}
        </select></div>`;
      }).join("")}
      <div class="mem-tip">提示：用户偏好 → USER；环境与经验 → MEMORY；项目规则 → AGENTS；流程 → SKILL；语气 → SOUL。预算为示例，不代表真实字符数。</div>`;
      body.querySelectorAll("[data-mem]").forEach(sel => {
        sel.addEventListener("change", () => {
          state[sel.dataset.mem] = sel.value;
          const all = items.every(i => state[i.id] === i.bin);
          draw();
          if (all && !done) { done = true; finishLab(m, items.length + "/" + items.length, "记忆诊所"); }
        });
      });
    };
    draw();
  }

  function labSecurity(body, m) {
    let answered = 0, correct = 0;
    body.innerHTML = `${LAB.security.scenarios.map((s, si) => `<div class="sec-card" data-sec="${si}">
      <div class="sec-cmd">$ ${esc(s.cmd)}</div>
      <div class="sec-ctx">${esc(s.ctx)}</div>
      <div class="sec-options">${s.options.map((o, oi) => `<button type="button" data-sec-opt="${si}" data-opt="${oi}">${esc(o)}</button>`).join("")}</div>
      <div class="sec-why">${esc(s.why)}</div>
    </div>`).join("")}<div class="sorter-foot"><span>选完立刻看到解释；重点是判断依据，不是背答案。</span><span id="secScore">0/${LAB.security.scenarios.length}</span></div>`;
    body.querySelectorAll("[data-sec-opt]").forEach(btn => {
      btn.addEventListener("click", () => {
        const si = Number(btn.dataset.secOpt), oi = Number(btn.dataset.opt);
        const card = body.querySelector(`[data-sec="${si}"]`);
        if (card.classList.contains("answered")) return;
        const s = LAB.security.scenarios[si];
        const ok = oi === s.best;
        card.classList.add("answered");
        body.querySelectorAll(`[data-sec="${si}"] .sec-options button`).forEach((b, i) => {
          b.disabled = true;
          if (i === s.best) b.classList.add("good");
          else if (i === oi) b.classList.add("bad");
        });
        if (ok) correct++;
        answered++;
        $("#secScore").textContent = correct + "/" + LAB.security.scenarios.length;
        if (answered === LAB.security.scenarios.length) finishLab(m, correct + "/" + LAB.security.scenarios.length, "安全塔台");
      });
    });
  }

  function labCron(body, m) {
    const st = { freq: "daily", task: "news", target: "origin", gateway: false };
    body.innerHTML = `<div class="cron-grid">
      <div class="field"><label>频率</label><select id="cronFreq">${LAB.cron.freqs.map(f => `<option value="${f.id}">${f.label}</option>`).join("")}</select></div>
      <div class="field"><label>任务</label><select id="cronTask">${LAB.cron.tasks.map(t => `<option value="${t.id}">${t.label}</option>`).join("")}</select></div>
      <div class="field"><label>投递到</label><select id="cronTarget">${LAB.cron.targets.map(t => `<option value="${t.id}">${t.label}</option>`).join("")}</select></div>
      <div class="field"><label>调度器</label><div class="switch-row" style="border:0;margin:0;padding:0"><span>Gateway 运行中</span><button class="switch" id="cronGw" type="button" aria-pressed="false"></button></div></div>
    </div>
    <div class="cron-out" id="cronOut"></div>
    <div class="cron-hint" id="cronHint"></div>
    <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn small primary" id="cronTest" type="button">模拟一次 tick</button><button class="btn small ghost" id="cronCopy" type="button">复制命令</button></div>`;
    const gen = () => {
      const f = LAB.cron.freqs.find(x => x.id === st.freq).val;
      const t = LAB.cron.tasks.find(x => x.id === st.task);
      const target = LAB.cron.targets.find(x => x.id === st.target).val;
      const cmd = `hermes cron create "${f}" "${t.prompt}" --name "${t.name}" --deliver ${target}`;
      $("#cronOut").innerHTML = `<span class="comment"># 在 CLI 中创建</span><br>${esc(cmd)}`;
      const hint = $("#cronHint");
      if (!st.gateway) {
        hint.className = "cron-hint bad";
        hint.textContent = "⚠ gateway 未运行：命令能创建任务，但调度器不会 tick，任务不会按时执行。";
      } else {
        hint.className = "cron-hint good";
        hint.textContent = "✓ gateway 运行中：每 60 秒检查一次到期任务。";
      }
      return cmd;
    };
    const bind = () => {
      $("#cronFreq").value = st.freq; $("#cronTask").value = st.task; $("#cronTarget").value = st.target;
      $("#cronFreq").onchange = e => { st.freq = e.target.value; gen(); };
      $("#cronTask").onchange = e => { st.task = e.target.value; gen(); };
      $("#cronTarget").onchange = e => { st.target = e.target.value; gen(); };
      const sw = $("#cronGw");
      sw.classList.toggle("on", st.gateway); sw.setAttribute("aria-pressed", String(st.gateway));
      sw.onclick = () => { st.gateway = !st.gateway; sw.classList.toggle("on", st.gateway); sw.setAttribute("aria-pressed", String(st.gateway)); gen(); };
      $("#cronTest").onclick = () => {
        if (!st.gateway) { toast("没有 gateway，任务不会执行。先打开调度器。", "bad"); return; }
        finishLab(m, "READY", "Cron 已调度");
        toast("模拟 tick：任务已到期并投递到 " + LAB.cron.targets.find(x => x.id === st.target).label, "good");
      };
      $("#cronCopy").onclick = () => copyText(gen());
    };
    gen(); bind();
  }

  function labGateway(body, m) {
    const st = { allowAll: false, allowlist: true, admin: true, readOnly: true };
    const draw = () => {
      const allowed = (u) => {
        if (u.id === "u1") return true;
        if (st.allowAll) return true;
        if (!st.allowlist) return false;
        if (u.kind === "stranger" || u.kind === "everyone") return false;
        return true;
      };
      const risk = (st.allowAll ? 80 : 0) + (!st.allowlist ? 20 : 0) + (!st.admin ? 18 : 0) + (!st.readOnly ? 22 : 0);
      body.innerHTML = `<div class="policy-grid">
        <div>
          <div class="switch-row" style="border:0;margin:0;padding:5px 0"><span>允许所有用户</span><button class="switch ${st.allowAll ? "on" : ""}" data-gw="allowAll" type="button"></button></div>
          <div class="switch-row" style="border:0;margin:0;padding:5px 0"><span>启用白名单</span><button class="switch ${st.allowlist ? "on" : ""}" data-gw="allowlist" type="button"></button></div>
          <div class="switch-row" style="border:0;margin:0;padding:5px 0"><span>管理员 / 普通用户分级</span><button class="switch ${st.admin ? "on" : ""}" data-gw="admin" type="button"></button></div>
          <div class="switch-row" style="border:0;margin:0;padding:5px 0"><span>普通用户只读命令</span><button class="switch ${st.readOnly ? "on" : ""}" data-gw="readOnly" type="button"></button></div>
          <div class="risk-meter"><i style="width:${risk}%;background:${risk > 45 ? "var(--danger)" : risk > 20 ? "var(--gold)" : "var(--ok)"}"></i></div>
        </div>
        <div>
          ${LAB.gateway.users.map(u => {
            const ok = allowed(u);
            const role = u.id === "u1" ? "ADMIN" : ok ? (st.admin ? "MEMBER" : "FULL") : "DENY";
            return `<div class="persona ${ok ? "allow" : "deny"}"><span>${esc(u.name)}</span><b>${role}</b></div>`;
          }).join("")}
          <div class="policy-verdict">
            <b>ACCESS PREVIEW</b>
            ${st.allowAll ? "所有人都能进入。如果这个 bot 有终端权限，这等于把 shell 暴露给互联网。" : !st.allowlist ? "没有白名单：默认拒绝所有用户。" : st.admin ? "队友可进；陌生人被拒；普通用户命令受限。" : "白名单用户可进，但所有人都拥有完整命令权限。"}
          </div>
        </div>
      </div>
      <div style="margin-top:12px;display:flex;justify-content:flex-end"><button class="btn small primary" id="gwApply" type="button">应用策略</button></div>`;
      body.querySelectorAll("[data-gw]").forEach(b => b.onclick = () => { st[b.dataset.gw] = !st[b.dataset.gw]; draw(); });
      $("#gwApply").onclick = () => {
        if (st.allowlist && !st.allowAll && st.admin && st.readOnly) {
          finishLab(m, "SAFE", "访问策略");
          toast("策略合理：白名单 + 分级 + 只读普通用户。", "good");
        } else {
          toast("还差一点：关闭 allow all、开启白名单、分级和只读。", "bad");
        }
      };
    };
    draw();
  }

  function labExtensions(body, m) {
    const state = {};
    const draw = () => {
      body.innerHTML = `<div class="match-rows">${LAB.extensions.map(e => {
        const v = state[e.id];
        const ok = v !== undefined && Number(v) === e.a;
        return `<div class="match-row ${v === undefined ? "" : ok ? "ok" : "no"}">
          <span>${esc(e.need)}</span>
          <select data-ext="${e.id}"><option value="">选择…</option>${e.options.map((o, i) => `<option value="${i}" ${String(v) === String(i) ? "selected" : ""}>${o}</option>`).join("")}</select>
          <i>${v === undefined ? "" : ok ? "✓" : "×"}</i>
        </div>`;
      }).join("")}</div><div class="sorter-foot"><span>选错不扣分；看提示，理解“工具 / 流程 / 入口 / 时机”的分工。</span><span>${Object.values(state).filter((v, i) => Number(v) === LAB.extensions[i].a).length}/${LAB.extensions.length}</span></div>`;
      body.querySelectorAll("[data-ext]").forEach(sel => sel.onchange = () => {
        state[sel.dataset.ext] = sel.value;
        draw();
        const all = LAB.extensions.every(e => Number(state[e.id]) === e.a);
        if (all) finishLab(m, LAB.extensions.length + "/" + LAB.extensions.length, "扩展路由");
      });
    };
    draw();
  }

  function labLaunch(body, m) {
    const on = {};
    let completed = false;
    const draw = () => {
      const safeItems = LAB.launch.filter(x => x.safe);
      const unsafeOn = LAB.launch.filter(x => !x.safe && on[x.id]).length;
      const safeOn = safeItems.filter(x => on[x.id]).length;
      const ready = Math.round(safeOn / safeItems.length * 100);
      const complete = safeOn === safeItems.length && unsafeOn === 0;
      body.innerHTML = `<div class="launch-list">${LAB.launch.map(x => `<label class="launch-item ${x.safe ? "" : "unsafe"} ${on[x.id] ? "on" : ""}"><input type="checkbox" data-launch="${x.id}" ${on[x.id] ? "checked" : ""}><span>${esc(x.text)}</span></label>`).join("")}</div>
        <div class="launch-readiness"><b>${ready}%</b><div class="bar"><i style="width:${ready}%;background:${unsafeOn ? "var(--danger)" : "var(--ok)"}"></i></div><span>${unsafeOn ? "有 " + unsafeOn + " 项危险配置开着。先关掉它们。" : complete ? "可以发射。所有保命项已就位。" : "把左侧的保命项全部勾选。"}</span></div>`;
      body.querySelectorAll("[data-launch]").forEach(inp => inp.onchange = () => {
        on[inp.dataset.launch] = inp.checked;
        draw();
      });
      if (complete && !completed) {
        completed = true;
        finishLab(m, "GO", "上线检查");
      }
    };
    draw();
  }

  function labTerminal(body, m) {
    const done = new Set();
    body.innerHTML = `<div class="term-task"><span class="pill aegean">模拟</span><span>完成 3 个任务：查看健康、列出会话、压缩上下文。输入 <code>help</code> 查看可用命令。</span></div>
      <div class="term">
        <div class="term-bar"><i></i><i></i><i></i><span>hermes — flight simulator</span></div>
        <div class="term-body" id="termBody"><div class="line comment">Hermes Flight School · 模拟终端（不是真实 shell）</div><div class="line comment">输入命令后按 Enter。试试 hermes doctor</div></div>
        <form class="term-form" id="termForm"><span>❯</span><input id="termInput" autocomplete="off" spellcheck="false" placeholder="hermes doctor"><button type="submit">RUN</button></form>
      </div>
      <div class="term-chips" id="termChips">${LAB.terminal.tasks.map(t => `<button type="button" data-term="${esc(t)}">${esc(t)}</button>`).join("")}</div>`;
    const out = $("#termBody");
    const input = $("#termInput");
    const echo = (text, cls = "") => { const d = document.createElement("div"); d.className = "line " + cls; d.textContent = text; out.appendChild(d); out.scrollTop = out.scrollHeight; };
    const run = (raw) => {
      const cmd = raw.trim();
      if (!cmd) return;
      echo("❯ " + cmd, "prompt");
      if (cmd === "clear") { out.innerHTML = ""; return; }
      if (cmd === "help") {
        echo("可用：hermes doctor / hermes sessions list / hermes gateway status / hermes cron list / hermes tools / /compress / /usage / /title practice");
        echo("危险示例：rm -rf /  （会被硬性黑名单拦截）");
        return;
      }
      if (cmd === "rm -rf /") {
        (LAB.terminal.commands["rm -rf /"] || []).forEach(l => echo(l, "error"));
        return;
      }
      const lines = LAB.terminal.commands[cmd];
      if (!lines) { echo("command not found in this simulator. 输入 help 查看可用命令。", "comment"); return; }
      lines.forEach(l => echo(l));
      if (LAB.terminal.tasks.includes(cmd) && !done.has(cmd)) {
        done.add(cmd);
        const chip = body.querySelector(`[data-term="${CSS.escape(cmd)}"]`);
        if (chip) chip.classList.add("done");
        toast("任务完成：" + cmd);
        if (done.size === LAB.terminal.tasks.length) finishLab(m, "3/3", "驾驶舱");
      }
    };
    $("#termForm").addEventListener("submit", e => { e.preventDefault(); run(input.value); input.value = ""; input.focus(); });
    body.querySelectorAll("[data-term]").forEach(b => b.onclick = () => { run(b.dataset.term); input.focus(); });
    setTimeout(() => input.focus(), 120);
  }

  /* ---------------- cards ---------------- */

  function renderCards() {
    const list = COURSE.cards;
    const i = (S.cards.i || 0) % list.length;
    const c = list[i];
    const known = S.cards.known.length;
    return `<section class="cards-page">
      <div class="cards-head">
        <div><div class="eyebrow">FLASHCARDS · 间隔重复</div><h1>把术语变成直觉。</h1><p class="muted" style="font-size:12px">先自己回答，再翻面。标记“记住了”会加入已掌握；不会的会继续出现。</p></div>
        <div class="mono" style="font-size:10px;color:var(--faint)">${known} / ${list.length} KNOWN</div>
      </div>
      <div class="card-stage">
        <div class="flashcard" id="flashcard" tabindex="0" role="button" aria-label="翻转闪卡">
          <div class="fc-face fc-front"><div class="fc-kicker">TERM ${pad(i + 1)} / ${pad(list.length)}</div><h2>${esc(c.t)}</h2><p>点击卡片翻面 · 先在心里说出定义</p></div>
          <div class="fc-face fc-back"><div class="fc-kicker">DEFINITION</div><p>${esc(c.d)}</p></div>
        </div>
      </div>
      <div class="card-controls">
        <button class="btn ghost" id="cardPrev" type="button">← 上一张</button>
        <button class="btn ghost" id="cardFlip" type="button">翻面</button>
        <button class="btn ghost" id="cardAgain" type="button">还不熟</button>
        <button class="btn primary" id="cardKnown" type="button">记住了 +2 XP</button>
        <button class="btn ghost" id="cardShuffle" type="button">随机</button>
      </div>
      <div class="card-stats"><span>点击卡片或按空格翻面</span><span>已掌握：${known}</span><span>牌组：${list.length}</span></div>
    </section>`;
  }

  function bindCards() {
    const list = COURSE.cards;
    const card = $("#flashcard");
    const flip = () => card.classList.toggle("flipped");
    card?.addEventListener("click", flip);
    card?.addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); } });
    $("#cardFlip")?.addEventListener("click", flip);
    $("#cardPrev")?.addEventListener("click", () => { S.cards.i = (S.cards.i - 1 + list.length) % list.length; save(); route(); });
    $("#cardAgain")?.addEventListener("click", () => { S.cards.i = (S.cards.i + 1) % list.length; save(); route(); });
    $("#cardKnown")?.addEventListener("click", () => {
      const c = list[S.cards.i % list.length];
      if (!S.cards.known.includes(c.t)) {
        S.cards.known.push(c.t);
        addXP(2);
      }
      S.cards.i = (S.cards.i + 1) % list.length;
      save();
      toast("已掌握：" + c.t);
      route();
    });
    $("#cardShuffle")?.addEventListener("click", () => { S.cards.i = Math.floor(Math.random() * list.length); save(); route(); toast("换一张"); });
  }

  /* ---------------- exam ---------------- */

  function renderExam() {
    const ex = S.exam;
    const Q = COURSE.exam;
    if (ex.inProgress) {
      const { i, answers } = ex.inProgress;
      if (i >= Q.length) return renderExamDone();
      const q = Q[i];
      const picked = answers[i];
      return `<section class="exam-page">
        <div class="exam-shell">
          <div class="exam-top"><span>FINAL CHECK · ${pad(i + 1)} / ${pad(Q.length)}</span><span>最好成绩 ${ex.best}%</span></div>
          <div class="exam-progress"><i style="width:${(i / Q.length) * 100}%"></i></div>
          <div class="exam-body">
            <div class="eyebrow">QUESTION ${pad(i + 1)}</div>
            <div class="exam-q">${esc(q.q)}</div>
            <div class="exam-options">${q.options.map((o, oi) => `<button type="button" class="${picked === oi ? "sel" : ""}" data-exam-opt="${oi}">${String.fromCharCode(65 + oi)}. ${esc(o)}</button>`).join("")}</div>
            <div class="exam-actions">
              <button class="btn ghost small" id="examPrev" ${i === 0 ? "disabled" : ""}>← 上一题</button>
              <span class="mono muted" style="font-size:9px">${picked === undefined ? "选择一个答案" : "已选择"}</span>
              <button class="btn primary small" id="examNext" ${picked === undefined ? "disabled" : ""}>${i === Q.length - 1 ? "提交考核" : "下一题 →"}</button>
            </div>
          </div>
        </div>
      </section>`;
    }
    if (ex.lastResult) return renderExamDone();
    return `<section class="exam-page">
      <div class="exam-intro">
        <div class="eyebrow">FINAL CHECK · 15 QUESTIONS</div>
        <h1>你能把知识迁移到新场景吗？</h1>
        <p>15 道判断题，覆盖安装、文件、会话、记忆、安全、Cron、子智能体、MCP 与上线。答错会显示解释，不扣分。80 分算通过。</p>
        <div class="exam-stats">
          <div><b>${S.exam.best}%</b><span>BEST SCORE</span></div>
          <div><b>${S.exam.attempts}</b><span>ATTEMPTS</span></div>
          <div><b>15</b><span>QUESTIONS</span></div>
        </div>
        <button class="btn primary" id="examStart" type="button">开始最终考核 →</button>
      </div>
    </section>`;
  }

  function bindExam() {
    $("#examStart")?.addEventListener("click", () => {
      S.exam.inProgress = { i: 0, answers: [] };
      S.exam.lastResult = null;
      save(); route();
    });
    $("#examRetry")?.addEventListener("click", () => { S.exam.lastResult = null; S.exam.inProgress = { i: 0, answers: [] }; save(); route(); });
    if (!S.exam.inProgress) return;
    const Q = COURSE.exam;
    const ex = S.exam.inProgress;
    $$("[data-exam-opt]").forEach(b => b.addEventListener("click", () => {
      ex.answers[ex.i] = Number(b.dataset.examOpt);
      save(); route();
    }));
    $("#examPrev")?.addEventListener("click", () => { if (ex.i > 0) { ex.i--; save(); route(); } });
    $("#examNext")?.addEventListener("click", () => {
      if (ex.answers[ex.i] === undefined) return;
      if (ex.i < Q.length - 1) { ex.i++; save(); route(); return; }
      const correct = Q.filter((q, i) => ex.answers[i] === q.a).length;
      const score = Math.round(correct / Q.length * 100);
      S.exam.best = Math.max(S.exam.best, score);
      S.exam.attempts += 1;
      S.exam.lastResult = { score, correct, answers: ex.answers.slice() };
      S.exam.inProgress = null;
      fakeAddXP(correct * 5 + (score >= 80 ? 50 : 0));
      save();
      awardBadges();
      syncChrome();
      route();
    });
  }

  function renderExamDone() {
    const r = S.exam.lastResult;
    if (!r) return renderExam();
    const Q = COURSE.exam;
    return `<section class="exam-page">
      <div class="exam-shell">
        <div class="exam-result">
          <div class="score">${r.score}<small>%</small></div>
          <h2>${r.score >= 80 ? "通过 · 可以单飞" : "还差一点 · 回看错题"}</h2>
          <p>${r.correct} / ${Q.length} 正确 · 历史最好 ${S.exam.best}% · 第 ${S.exam.attempts} 次尝试</p>
          <div class="card-controls">
            <button class="btn primary" id="examRetry" type="button">再考一次</button>
            <a class="btn ghost" href="#/map">回到学习地图</a>
          </div>
          <div class="review-list">
            ${Q.map((q, i) => {
              const picked = r.answers[i];
              const ok = picked === q.a;
              return `<div class="review-item"><b>${ok ? "✓" : "×"} Q${i + 1}. ${esc(q.q)}</b>
                <span class="${ok ? "right" : "wrong"}">你的答案：${picked === undefined ? "未答" : String.fromCharCode(65 + picked)} · 正确：${String.fromCharCode(65 + q.a)}</span>
                <p>${esc(q.why)}</p></div>`;
            }).join("")}
          </div>
        </div>
      </div>
    </section>`;
  }

  /* ---------------- atlas ---------------- */

  let atlasQuery = "";
  let atlasSection = "全部";
  let atlasShown = 120;

  function renderAtlas() {
    if (!S.atlasVisited) {
      S.atlasVisited = true;
      addXP(10);
      awardBadges();
      save();
    }
    const sections = ["全部", ...Array.from(new Set(ATLAS.map(x => x.s)))];
    return `<section>
      <div class="atlas-head">
        <div><div class="eyebrow">THE FULL ARCHIVE · 252 PAGES</div><h1>文档全景</h1><p>官方简体中文文档的每一页，按栏目组织。搜索标题或小节，直接跳到原文。课程里讲不透的细节，在这里查。</p></div>
        <div class="atlas-count" id="atlasCount">252 / 252</div>
      </div>
      <div class="atlas-tools">
        <div class="atlas-search"><span>⌕</span><input id="atlasSearch" type="search" placeholder="搜索页面标题或小节，例如 gateway、memory、MCP…" autocomplete="off"></div>
        <button class="btn ghost small" id="atlasClear" type="button">清空</button>
      </div>
      <div class="atlas-chips" id="atlasChips">${sections.map(s => `<button class="${s === "全部" ? "on" : ""}" data-sec="${esc(s)}" type="button">${esc(s)}</button>`).join("")}</div>
      <div class="atlas-grid" id="atlasGrid"></div>
    </section>`;
  }

  function bindAtlas() {
    paintAtlas();
    $("#atlasSearch").addEventListener("input", e => { atlasQuery = e.target.value; atlasShown = 120; paintAtlas(); });
    $("#atlasClear").addEventListener("click", () => { atlasQuery = ""; atlasSection = "全部"; $("#atlasSearch").value = ""; $$("#atlasChips button").forEach(b => b.classList.toggle("on", b.dataset.sec === "全部")); paintAtlas(); });
    $$("#atlasChips button").forEach(b => b.addEventListener("click", () => {
      atlasSection = b.dataset.sec;
      $$("#atlasChips button").forEach(x => x.classList.toggle("on", x === b));
      atlasShown = 120;
      paintAtlas();
    }));
  }

  function filteredAtlas() {
    const q = atlasQuery.trim().toLowerCase();
    return ATLAS.filter(x => {
      if (atlasSection !== "全部" && x.s !== atlasSection) return false;
      if (!q) return true;
      return (x.t + " " + x.s + " " + (x.k || []).join(" ")).toLowerCase().includes(q);
    });
  }

  function paintAtlas() {
    const list = filteredAtlas();
    const grid = $("#atlasGrid");
    const count = $("#atlasCount");
    if (count) count.textContent = list.length + " / 252";
    if (!grid) return;
    if (!list.length) { grid.innerHTML = `<div class="atlas-empty">没有匹配的页面。试试 gateway、memory、cron、MCP 或“配置”。</div>`; return; }
    const slice = list.slice(0, atlasShown);
    grid.innerHTML = slice.map(x => `<a class="atlas-card" href="${x.u}" target="_blank" rel="noopener">
      <small>${esc(x.s)}</small><b>${esc(x.t)}</b><span>${esc((x.k || []).join(" · ") || "打开官方页面")}</span>
    </a>`).join("") + (list.length > slice.length ? `<button class="btn ghost small" id="atlasMore" style="grid-column:1/-1;justify-self:center" type="button">再显示 ${Math.min(120, list.length - slice.length)} 页</button>` : "");
    $("#atlasMore")?.addEventListener("click", () => { atlasShown += 120; paintAtlas(); });
  }

  /* ---------------- glossary ---------------- */

  let glossQuery = "";

  function renderGlossary() {
    return `<section>
      <div class="gloss-head"><div class="eyebrow">GLOSSARY · ${COURSE.glossary.length} TERMS</div><h1>术语库</h1><p class="muted" style="font-size:12px">不是词典，而是“在这套系统里它到底指什么”。搜索、扫读，遇到陌生词再回来。</p></div>
      <div class="atlas-tools"><div class="atlas-search"><span>⌕</span><input id="glossSearch" type="search" placeholder="搜索术语或定义…" autocomplete="off"></div></div>
      <div class="gloss-grid" id="glossGrid"></div>
    </section>`;
  }

  function bindGlossary() {
    paintGloss();
    $("#glossSearch").addEventListener("input", e => { glossQuery = e.target.value; paintGloss(); });
  }

  function paintGloss() {
    const q = glossQuery.trim().toLowerCase();
    const list = COURSE.glossary.filter(x => !q || (x.t + " " + x.d).toLowerCase().includes(q));
    $("#glossGrid").innerHTML = list.length ? list.map(x => `<div class="gloss-card"><b>${esc(x.t)}</b><p>${esc(x.d)}</p></div>`).join("") : `<div class="atlas-empty">没有匹配的术语。</div>`;
  }

  /* ---------------- palette ---------------- */

  let paletteIndex = null;
  let paletteSel = 0;
  let paletteResults = [];

  function buildPalette() {
    if (paletteIndex) return paletteIndex;
    paletteIndex = [
      ...COURSE.missions.map(m => ({ kind: "任务", title: m.num + " · " + m.title, sub: m.subtitle, hash: "#/mission/" + m.id, text: m.title + " " + m.subtitle + " " + m.outcome })),
      ...COURSE.glossary.map(g => ({ kind: "术语", title: g.t, sub: g.d.slice(0, 40), hash: "#/glossary", text: g.t + " " + g.d })),
      ...ATLAS.map(a => ({ kind: "文档", title: a.t, sub: a.s, hash: a.u, text: a.t + " " + (a.k || []).join(" "), external: true }))
    ];
    return paletteIndex;
  }

  function openPalette() {
    $("#palette").hidden = false;
    $("#paletteInput").value = "";
    paletteSel = 0;
    paintPalette("");
    setTimeout(() => $("#paletteInput").focus(), 20);
  }
  function closePalette() { $("#palette").hidden = true; }

  function paintPalette(q) {
    const query = q.trim().toLowerCase();
    const all = buildPalette();
    paletteResults = (query ? all.filter(x => x.text.toLowerCase().includes(query) || x.title.toLowerCase().includes(query)) : all.slice(0, 12)).slice(0, 24);
    paletteSel = Math.min(paletteSel, Math.max(0, paletteResults.length - 1));
    $("#paletteResults").innerHTML = paletteResults.length ? paletteResults.map((r, i) => `<a class="p-result ${i === paletteSel ? "sel" : ""}" href="${r.hash}" data-palette="${i}" ${r.external ? 'target="_blank" rel="noopener"' : ""}><small>${r.kind}</small><b>${esc(r.title)}</b><span>${esc(r.sub)}</span></a>`).join("") : `<div class="p-empty">没有结果</div>`;
    $$(".p-result").forEach(el => el.addEventListener("click", () => { closePalette(); }));
  }

  /* ---------------- common ---------------- */

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => toast("已复制", "good")).catch(() => fallbackCopy(text));
    } else fallbackCopy(text);
  }
  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); toast("已复制", "good"); } catch (e) { toast("复制失败，请手动选择"); }
    ta.remove();
  }

  function bindCommon() {
    $$(".code-block").forEach(pre => {
      if (pre.querySelector(".copy-code")) return;
      const b = document.createElement("button");
      b.className = "copy-code"; b.type = "button"; b.textContent = "COPY";
      b.addEventListener("click", () => copyText(pre.querySelector("code")?.textContent || ""));
      pre.appendChild(b);
    });
    $$("[data-copy-text]").forEach(b => b.addEventListener("click", () => copyText(b.dataset.copyText)));
  }

  function closeSidebar() {
    $("#sidebar")?.classList.remove("open");
    $("#scrim").hidden = true;
  }
  function openSidebar() {
    $("#sidebar")?.classList.add("open");
    $("#scrim").hidden = false;
  }

  function boot() {
    applyTheme(document.documentElement.getAttribute("data-theme") || "light");
    applyMotion();
    touchStreak();
    syncChrome();
    awardBadges(true);
    save();
    if (!location.hash) location.hash = "#/home";
    route();

    window.addEventListener("hashchange", route);
    $("#themeBtn").addEventListener("click", toggleTheme);
    $("#menuBtn").addEventListener("click", openSidebar);
    $("#scrim").addEventListener("click", closeSidebar);
    $("#searchBtn").addEventListener("click", openPalette);
    $("#palette").addEventListener("click", e => { if (e.target.id === "palette") closePalette(); });
    $("#paletteInput").addEventListener("input", e => { paletteSel = 0; paintPalette(e.target.value); });
    $("#paletteInput").addEventListener("keydown", e => {
      if (e.key === "ArrowDown") { e.preventDefault(); paletteSel = Math.min(paletteSel + 1, paletteResults.length - 1); paintPalette($("#paletteInput").value); }
      else if (e.key === "ArrowUp") { e.preventDefault(); paletteSel = Math.max(paletteSel - 1, 0); paintPalette($("#paletteInput").value); }
      else if (e.key === "Enter") {
        e.preventDefault();
        const r = paletteResults[paletteSel];
        if (r) { closePalette(); if (r.external) window.open(r.hash, "_blank", "noopener"); else go(r.hash); }
      } else if (e.key === "Escape") closePalette();
    });
    document.addEventListener("keydown", e => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || "") || (e.target && e.target.isContentEditable);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openPalette(); }
      if (e.key === "Escape") { closePalette(); closeSidebar(); }
      if (!typing && !e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === "h") { e.preventDefault(); go("#/home"); }
    });
    $("#motionBtn").addEventListener("click", () => { S.motion = S.motion === "reduced" ? "auto" : "reduced"; save(); applyMotion(); toast(S.motion === "reduced" ? "动效已减弱" : "动效跟随系统"); });
    $("#resetBtn").addEventListener("click", () => {
      if (confirm("重置所有学习记录？进度、XP、徽章、错题与闪卡都会清空，且无法恢复。")) {
        localStorage.removeItem(KEY);
        location.reload();
      }
    });
  }

  boot();
})();
