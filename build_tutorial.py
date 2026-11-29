from pathlib import Path
import re
from markdown_it import MarkdownIt

root = Path(__file__).resolve().parent
src = (root / "Hermes-Agent-完全学习教程.md").read_text(encoding="utf-8")
md = MarkdownIt("commonmark", {"html": True, "linkify": True, "typographer": False})
md.enable(["table", "strikethrough"])
body = md.render(src)
# The reading page already has a title header; drop the duplicate Markdown H1
# and the bold subtitle directly under it.
body = re.sub(r"^<h1>.*?</h1>\s*<p><strong>.*?</strong></p>\s*", "", body, count=1, flags=re.S)

toc = []
counter = [0]


def add_id(m):
    level, inner = m.group(1), m.group(2)
    counter[0] += 1
    hid = f"sec-{counter[0]}"
    text = re.sub(r"<[^>]+>", "", inner)
    text = re.sub(r"&[a-z]+;", "", text)
    toc.append((level, hid, text.strip()))
    return f'<h{level} id="{hid}">{inner}</h{level}>'


body = re.sub(r"<h([23])>(.*?)</h\1>", add_id, body, flags=re.S)
toc_html = "\n".join(
    f'<a class="toc-l{lv}" href="#{hid}">{text}</a>'
    for lv, hid, text in toc if lv == "2"
)

html = f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hermes Agent 完全学习教程 · 阅读版</title>
<meta name="description" content="基于 Nous Research Hermes Agent 官方中文文档的中文系统教程，含学习路径、命令、实战与自测。">
<style>
:root {{
  --bg:#f3ecdd; --paper:#fbf6e8; --ink:#18211f; --ink2:#3b4843; --muted:#6c786f;
  --faint:#98a197; --line:rgba(24,33,31,.14); --line2:rgba(24,33,31,.075);
  --aegean:#0e6570; --coral:#d85b3e; --gold:#b3843c; --ok:#2f7356;
  --serif:"Iowan Old Style","Palatino Linotype","Noto Serif SC","Songti SC","STSong",serif;
  --sans:"Inter","Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;
  --mono:"SFMono-Regular","Cascadia Code","JetBrains Mono","Consolas",monospace;
}}
* {{ box-sizing:border-box; }}
html {{ scroll-behavior:smooth; }}
body {{
  margin:0; background:
    radial-gradient(700px 460px at 12% -4%, rgba(216,91,62,.09), transparent 62%),
    radial-gradient(800px 520px at 96% 8%, rgba(14,101,112,.10), transparent 64%),
    var(--bg);
  color:var(--ink); font-family:var(--sans); font-size:15px; line-height:1.8;
  -webkit-font-smoothing:antialiased;
}}
a {{ color:var(--aegean); text-decoration:none; }}
a:hover {{ text-decoration:underline; text-underline-offset:3px; }}
.layout {{ display:grid; grid-template-columns:270px minmax(0,860px); gap:52px; max-width:1240px; margin:0 auto; padding:0 34px; }}
aside {{
  position:sticky; top:0; align-self:start; height:100vh; overflow-y:auto;
  padding:34px 0 30px; border-right:1px solid var(--line);
  scrollbar-width:thin;
}}
.brand {{ display:flex; align-items:center; gap:10px; padding-bottom:22px; }}
.mark {{ width:38px; height:38px; border:1px solid var(--line); border-radius:50%; display:grid; place-items:center; color:var(--coral); font-size:22px; }}
.brand b {{ display:block; font-size:15px; letter-spacing:.18em; }}
.brand span {{ display:block; font-size:7.5px; letter-spacing:.22em; color:var(--faint); margin-top:4px; }}
.aside-kicker {{ font-size:8px; letter-spacing:.2em; color:var(--coral); font-weight:700; margin:8px 0 9px; }}
nav a {{ display:block; padding:5px 0 5px 9px; border-left:1px solid var(--line2); color:var(--ink2); font-size:11px; line-height:1.5; }}
nav a:hover {{ color:var(--coral); border-left-color:var(--coral); text-decoration:none; }}
.aside-actions {{ margin-top:22px; display:grid; gap:7px; }}
.aside-actions a, .aside-actions button {{
  display:block; width:100%; text-align:left; padding:7px 9px; border:1px solid var(--line);
  border-radius:7px; background:rgba(255,255,255,.25); color:var(--ink2); font-size:10px;
}}
.aside-actions a:hover, .aside-actions button:hover {{ border-color:var(--aegean); color:var(--aegean); text-decoration:none; }}
main {{ padding:52px 0 90px; min-width:0; }}
.doc-head {{ border-bottom:1px solid var(--line); padding-bottom:26px; margin-bottom:34px; }}
.doc-head .kicker {{ display:flex; align-items:center; gap:9px; font-size:8.5px; letter-spacing:.22em; color:var(--coral); font-weight:700; }}
.doc-head .kicker::before {{ content:""; width:22px; height:1px; background:currentColor; }}
.doc-head h1 {{ font-family:var(--serif); font-size:clamp(38px,5vw,60px); line-height:1.05; letter-spacing:-.04em; margin:14px 0 12px; }}
.doc-head p {{ margin:0; color:var(--muted); font-size:12px; }}
h1,h2,h3,h4 {{ font-family:var(--serif); font-weight:600; letter-spacing:-.02em; line-height:1.2; }}
h2 {{ font-size:30px; margin:54px 0 14px; padding-top:18px; border-top:1px solid var(--line); }}
h3 {{ font-size:21px; margin:32px 0 9px; }}
h4 {{ font-size:17px; margin:22px 0 6px; }}
p {{ margin:0 0 1em; color:var(--ink2); }}
strong {{ color:var(--ink); font-weight:650; }}
ul,ol {{ padding-left:1.35em; margin:0 0 1.1em; }}
li {{ margin:5px 0; color:var(--ink2); }}
hr {{ border:0; border-top:1px solid var(--line); margin:36px 0; }}
blockquote {{
  margin:18px 0; padding:14px 17px; border-left:3px solid var(--coral);
  background:rgba(216,91,62,.07); border-radius:0 8px 8px 0; color:var(--ink2);
}}
blockquote p {{ margin:0; font-size:13px; }}
code {{ font-family:var(--mono); font-size:.86em; background:rgba(14,101,112,.08); color:var(--aegean); padding:.13em .35em; border-radius:4px; }}
pre {{
  margin:16px 0; padding:16px 17px; border-radius:10px; overflow-x:auto;
  background:#101815; color:#ece6d8; border:1px solid rgba(24,33,31,.2);
  font-size:11.5px; line-height:1.75;
}}
pre code {{ background:none; color:inherit; padding:0; font-size:inherit; }}
table {{ width:100%; border-collapse:collapse; margin:16px 0; font-size:11.5px; border:1px solid var(--line); border-radius:8px; overflow:hidden; }}
th {{ text-align:left; padding:9px 11px; background:rgba(255,255,255,.28); border-bottom:1px solid var(--line); font-size:9px; letter-spacing:.08em; color:var(--faint); }}
td {{ padding:9px 11px; border-bottom:1px solid var(--line2); color:var(--ink2); vertical-align:top; }}
tr:last-child td {{ border-bottom:0; }}
img {{ max-width:100%; }}
.footer-note {{ margin-top:50px; padding-top:20px; border-top:1px solid var(--line); color:var(--faint); font-size:9.5px; }}
@media (max-width: 900px) {{
  .layout {{ grid-template-columns:1fr; gap:0; padding:0 20px; }}
  aside {{ position:static; height:auto; border-right:0; border-bottom:1px solid var(--line); padding:22px 0 16px; }}
  nav {{ display:none; }}
  .aside-actions {{ grid-template-columns:1fr 1fr; }}
  main {{ padding:30px 0 60px; }}
  h2 {{ font-size:26px; }}
}}
@media print {{
  body {{ background:#fff; font-size:11pt; }}
  .layout {{ display:block; max-width:none; padding:0; }}
  aside, .no-print {{ display:none !important; }}
  main {{ padding:0; }}
  a {{ color:inherit; }}
  h2 {{ break-after:avoid; }}
  pre, table, blockquote {{ break-inside:avoid; }}
}}
</style>
</head>
<body>
<div class="layout">
  <aside>
    <div class="brand"><div class="mark">☤</div><div><b>HERMES</b><span>FLIGHT SCHOOL</span></div></div>
    <div class="aside-kicker">教程目录 · CONTENTS</div>
    <nav>{toc_html}</nav>
    <div class="aside-actions">
      <a href="./hermes-flight-school.html">打开交互学习网站 →</a>
      <a href="./Hermes-Agent-文档全景索引.md">252 页文档索引</a>
      <a href="https://hermes-agent.nousresearch.com/docs/zh-Hans/" target="_blank" rel="noopener">官方中文文档 ↗</a>
      <button type="button" onclick="window.print()">打印 / 导出 PDF</button>
    </div>
  </aside>
  <main>
    <div class="doc-head">
      <div class="kicker">FIELD MANUAL · 阅读版</div>
      <h1>Hermes Agent 完全学习教程</h1>
      <p>从第一次对话，到能部署自己的常驻智能体 · 依据 252 页官方中文文档整理 · 2026-11-29</p>
    </div>
    {body}
    <div class="footer-note">本教程为学习化二次创作，非官方翻译；命令与行为以你安装的版本及官方文档为准。配套文件：hermes-flight-school.html（交互学习站）、Hermes-Agent-文档全景索引.md（252 页索引）。</div>
  </main>
</div>
</body>
</html>
"""

out = root / "Hermes-Agent-完全学习教程.html"
out.write_text(html, encoding="utf-8")
print("written", out, f"{out.stat().st_size/1024:.1f} KB", "toc", len([x for x in toc if x[0] == '2']))
