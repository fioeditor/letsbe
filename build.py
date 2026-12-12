"""Builds every dist/<file>.js from src/pages/<page>/page.json.

page.json fields:
  out         file name in dist/ (the loader and the jsDelivr purge depend on it: do not rename)
  js          files under src/, in order: core/ first, then components/, then the page file.
              They are joined inside one IIFE, so they share one scope.
  standalone  true when "js" is a single file that is already a complete script (the home).
  css         files under src/, in order. The order is the cascade: components, then the page.
  scope       page class (lb-pj, lb-tr) that replaces .lb-page in the CSS of shared components.
  html        optional file under src/. With <!-- @block --> sections it fills __HTML_<BLOCK>__,
              otherwise it fills __HTML__.

Placeholders in the JS: '__ASSETS__' (quoted) becomes the assets URL, __CSS__ the CSS string.
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent
SRC = ROOT / "src"
ASSETS = "https://cdn.jsdelivr.net/gh/fioeditor/letsbe@1/assets"


def read(rel):
    path = SRC / rel
    if not path.is_file():
        sys.exit("missing file: src/" + rel)
    return path.read_text(encoding="utf-8").replace("\r\n", "\n")


def minify_css(css):
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    return re.sub(r"\s*\n\s*", "\n", css).strip()


def html_parts(rel):
    text = read(rel)
    parts = {}
    for name, body in re.findall(r"<!-- @(\w+) -->\n(.*?)(?=<!-- @\w+ -->|\Z)", text, re.S):
        parts["__HTML_" + name.upper() + "__"] = body.strip() + "\n"
    return parts or {"__HTML__": text}


def indent(code):
    return "\n".join(("    " + line) if line.strip() else "" for line in code.split("\n"))


def build(page_json, assets):
    spec = json.loads(page_json.read_text(encoding="utf-8"))
    files = spec["js"]
    if spec.get("standalone"):
        if len(files) != 1:
            sys.exit(page_json.name + ": standalone takes exactly one js file")
        js = read(files[0])
    else:
        body = "\n\n".join(read(f).strip("\n") for f in files)
        js = "(function () {\n    'use strict';\n\n" + indent(body) + "\n})();\n"
    css = "\n".join(read(f) for f in spec.get("css", []))
    if spec.get("scope"):
        css = re.sub(r"\blb-page\b", spec["scope"], css)
    elif "lb-page" in css:
        sys.exit(page_json.name + ": CSS uses .lb-page but page.json has no scope")
    css = minify_css(css)
    out = js.replace("'__ASSETS__'", json.dumps(assets)).replace("__CSS__", json.dumps(css, ensure_ascii=False))
    if spec.get("html"):
        for token, body in html_parts(spec["html"]).items():
            if token not in out:
                sys.exit("%s: %s is not used by the js" % (page_json, token))
            out = out.replace(token, json.dumps(body, ensure_ascii=False))
    if "__CSS__" in out or re.search(r"__HTML(_\w+)?__", out) or "'__ASSETS__'" in out:
        sys.exit("dist/%s: placeholder left in output" % spec["out"])
    dist = ROOT / "dist"
    dist.mkdir(exist_ok=True)
    (dist / spec["out"]).write_text(out, encoding="utf-8", newline="\n")
    print("dist/" + spec["out"], len(out.encode("utf-8")), "bytes")


def main():
    assets = ASSETS
    if "--assets" in sys.argv:
        assets = sys.argv[sys.argv.index("--assets") + 1].rstrip("/")
    pages = sorted(SRC.glob("pages/*/page.json"))
    if not pages:
        sys.exit("no src/pages/*/page.json found")
    print("assets:", assets)
    for page in pages:
        build(page, assets)


if __name__ == "__main__":
    main()
