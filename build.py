"""Builds dist/<product>.js for every src/<product>.js (with its .css and .html).

    python build.py                 # assets from the published jsDelivr version (@1)
    python build.py --assets URL    # another base URL for assets/ (tests)
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent
ASSETS = "https://cdn.jsdelivr.net/gh/fioeditor/letsbe@1/assets"


def blocks(name, text):
    parts = {}
    for block, body in re.findall(r"<!-- @(\w+) -->\n(.*?)(?=<!-- @\w+ -->|\Z)", text, re.S):
        parts[block] = body.strip() + "\n"
    for needed in ("buy", "main", "end"):
        if needed not in parts:
            sys.exit("src/%s.html: missing block @%s" % (name, needed))
    return parts


def build(name, assets):
    src = ROOT / "src"
    js = (src / (name + ".js")).read_text(encoding="utf-8")
    css = (src / (name + ".css")).read_text(encoding="utf-8")
    parts = blocks(name, (src / (name + ".html")).read_text(encoding="utf-8"))
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    css = re.sub(r"\s*\n\s*", "\n", css).strip()
    out = (js.replace("'__ASSETS__'", json.dumps(assets))
             .replace("__CSS__", json.dumps(css, ensure_ascii=False))
             .replace("__HTML_BUY__", json.dumps(parts["buy"], ensure_ascii=False))
             .replace("__HTML_MAIN__", json.dumps(parts["main"], ensure_ascii=False))
             .replace("__HTML_END__", json.dumps(parts["end"], ensure_ascii=False)))
    if "__CSS__" in out or "__HTML_" in out or "'__ASSETS__'" in out:
        sys.exit("dist/%s.js: placeholder left in output" % name)
    dist = ROOT / "dist"
    dist.mkdir(exist_ok=True)
    (dist / (name + ".js")).write_text(out, encoding="utf-8", newline="\n")
    print("dist/%s.js" % name, len(out.encode("utf-8")), "bytes, assets:", assets)


def main():
    assets = ASSETS
    if "--assets" in sys.argv:
        assets = sys.argv[sys.argv.index("--assets") + 1].rstrip("/")
    names = sorted(p.stem for p in (ROOT / "src").glob("*.js"))
    if not names:
        sys.exit("no src/*.js found")
    for name in names:
        build(name, assets)


if __name__ == "__main__":
    main()
