from pathlib import Path
import re

root = Path(__file__).resolve().parent
site = root / "site"
html = (site / "index.html").read_text(encoding="utf-8")

css = (site / "styles.css").read_text(encoding="utf-8")
html = html.replace('<link rel="stylesheet" href="styles.css">', "<style>\n" + css + "\n</style>")

for name in ("data.js", "atlas.js", "app.js"):
    code = (site / name).read_text(encoding="utf-8")
    if "</script" in code.lower():
        raise SystemExit(f"{name} contains a closing script tag")
    html = html.replace(f'<script src="{name}"></script>', "<script>\n" + code + "\n</script>")

out = root / "hermes-flight-school.html"
out.write_text(html, encoding="utf-8")
print(f"built {out} ({out.stat().st_size/1024:.1f} KB)")
assert 'src="data.js"' not in html
assert 'href="styles.css"' not in html
