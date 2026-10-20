"""참조 복사용 묶음을 만든다.

  python3 scripts/build_dist.py                         # dist/ 전체 묶음 + dist/components.json
  python3 scripts/build_dist.py --pick Button,DataTable -o <폴더>   # 고른 컴포넌트와 그 의존만 담은 최소 묶음

전체 묶음: dist/armatura.css(tokens.css + bundle.css), dist/armatura.js(bundle.js).
최소 묶음: <폴더>/armatura.css · armatura.js · USED.md(무엇이 왜 들어갔는지).
의존은 미리보기 마크업에서 찾는다 — 쓰는 ui- 클래스가 정의된 CSS, data-ui 행동을 등록하는 JS, data-icon 아이콘."""
import argparse
import json
import re
import sys
from pathlib import Path

from build_icons import TEMPLATE as ICON_TEMPLATE, VENDOR, WEIGHTS, inner
from tokens_lib import ROOT

SRC = ROOT / "src"
COMP = ROOT / "components"
DIST = ROOT / "dist"
ALWAYS_CSS = ("00-base.css", "icon.css", "zz-reduced-motion.css")
ALWAYS_JS = ("00-core.js",)
CLASS_DEF = re.compile(r"\.(ui-[a-z0-9-]+(?:__[a-z0-9-]+)?(?:--[a-z0-9-]+)?)")
CLASS_USE = re.compile(r"\b(ui-[a-z0-9-]+(?:__[a-z0-9-]+)?(?:--[a-z0-9-]+)?)")
DATA_UI = re.compile(r'data-ui="([^"]+)"')
REGISTER = re.compile(r'Armatura\.register\(\s*"([a-z0-9-]+)"')
API_DEF = re.compile(r'Armatura\.([a-zA-Z]+)\s*=')
API_USE = re.compile(r'Armatura\.([a-zA-Z]+)\b')
ICON = re.compile(r'data-icon="([a-z0-9-]+)"')
JS_ICON = re.compile(r'icon\(\s*["\']([a-z0-9-]+)["\']')


def css_index():
    owner = {}
    for f in sorted((SRC / "css").glob("*.css")):
        text = f.read_text()
        if f.name in ALWAYS_CSS:
            # 늘 담는 파일의 공용 규칙은 :is()·:where() 안에서 컴포넌트 클래스를 이름만 부른다. 그 클래스의 주인은 컴포넌트 CSS 다
            text = re.sub(r":(?:is|where)\([^)]*\)", "", text)
        for c in set(CLASS_DEF.findall(text)):
            owner.setdefault(c, f.name)
    # 다른 CSS 가 조합 선택자로 먼저 부른 클래스도 이름이 같은 파일이 주인이다(.ui-popover → popover.css)
    for c in owner:
        same = SRC / "css" / (c[3:].split("__")[0].split("--")[0] + ".css")
        if same.exists():
            owner[c] = same.name
    return owner


def js_index():
    owner = {}
    for f in sorted((SRC / "js").glob("*.js")):
        for n in REGISTER.findall(f.read_text()):
            owner.setdefault(n, f.name)
    return owner


def needs(comp, cidx, jidx):
    text = (COMP / comp / "preview.html").read_text()
    text = re.sub(r"<style>.*?</style>", "", text, flags=re.S)  # 미리보기 배치용 스타일은 빼고 본다
    css = {cidx[c] for c in CLASS_USE.findall(text) if c in cidx}
    names = {n for v in DATA_UI.findall(text) for n in v.split()}
    js = {jidx[n] for n in names if n in jidx}
    # data-ui 없이 API 로만 쓰는 컴포넌트(Armatura.toast.show 등)도 그 API 를 정의한 JS 를 담는다
    aidx = api_index()
    js |= {aidx[n] for n in API_USE.findall(text) if n in aidx}
    icons = set(ICON.findall(text))
    return css, js, icons


def api_index():
    owner = {}
    for f in sorted((SRC / "js").glob("*.js")):
        for n in API_DEF.findall(f.read_text()):
            owner.setdefault(n, f.name)
    return owner


def close_js(js, cidx):
    """JS 가 쓰는 아이콘·클래스·다른 행동·다른 API(Armatura.listbox 등)를 따라간다(더 늘지 않을 때까지)."""
    jidx = js_index()
    aidx = api_index()
    icons, css = set(), set()
    while True:
        more = set()
        for f in list(js):
            t = (SRC / "js" / f).read_text()
            icons |= set(JS_ICON.findall(t)) | set(ICON.findall(t))
            css |= {cidx[c] for c in CLASS_USE.findall(t) if c in cidx}
            more |= {jidx[n] for v in DATA_UI.findall(t) for n in v.split() if n in jidx}
            more |= {aidx[n] for n in API_USE.findall(t) if n in aidx and aidx[n] != f}
        if more <= js:
            return js, icons, css
        js = js | more


def icon_js(names):
    data = {n: {w: inner((VENDOR / w / f"{n}.svg").read_text()) for w in WEIGHTS} for n in sorted(names)}
    return ICON_TEMPLATE.replace("__DATA__", json.dumps(data, ensure_ascii=False, separators=(",", ":")))


def pack(css_files, js_files, icons):
    css = (ROOT / "tokens.css").read_text() + "\n@layer armatura {\n\n"
    for f in sorted(set(css_files) | set(ALWAYS_CSS)):
        css += f"/* ── {f} ── */\n" + (SRC / "css" / f).read_text().strip() + "\n\n"
    css += "} /* @layer armatura */\n"
    js = "/* Armatura — 참조 복사용 최소 묶음 */\n"
    for f in sorted(set(js_files) | set(ALWAYS_JS)):
        if f == "01-icons.js":
            continue
        js += f"/* ── {f} ── */\n" + (SRC / "js" / f).read_text().strip() + "\n\n"
        if f == "00-core.js":
            js += "/* ── icons(필요한 것만) ── */\n" + icon_js(icons) + "\n"
    return css, js


def manifest():
    cidx, jidx = css_index(), js_index()
    out = {}
    for d in sorted(p for p in COMP.iterdir() if p.is_dir() and p.name not in ("Cover", "Catalog", "Typography")):
        if not (d / "preview.html").exists():
            continue
        css, js, icons = needs(d.name, cidx, jidx)
        js, more_icons, more_css = close_js(js, cidx)
        out[d.name] = {"css": sorted(css | more_css), "js": sorted(js), "icons": sorted(icons | more_icons)}
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--pick")
    ap.add_argument("-o", "--out")
    a = ap.parse_args()
    man = manifest()
    if a.pick:
        picked = [p.strip() for p in a.pick.split(",") if p.strip()]
        unknown = [p for p in picked if p not in man]
        if unknown:
            sys.exit("없는 컴포넌트: " + ", ".join(unknown) + "\n있는 것: " + ", ".join(man))
        css, js, icons = set(), set(), set()
        for p in picked:
            css |= set(man[p]["css"]); js |= set(man[p]["js"]); icons |= set(man[p]["icons"])
        out = Path(a.out) if a.out else DIST / "pick"
        out.mkdir(parents=True, exist_ok=True)
        c, j = pack(css, js, icons)
        (out / "armatura.css").write_text(c)
        (out / "armatura.js").write_text(j)
        (out / "USED.md").write_text(
            "# 최소 묶음\n\n고른 컴포넌트: " + ", ".join(picked) + "\n\n"
            + f"- CSS: {', '.join(sorted(css | set(ALWAYS_CSS)))}\n- JS: {', '.join(sorted(js | set(ALWAYS_JS)))}\n"
            + f"- 아이콘: {', '.join(sorted(icons)) or '없음'}\n")
        print(f"썼다: {out} (css {len(c)//1024}KB, js {len(j)//1024}KB)")
        return
    DIST.mkdir(exist_ok=True)
    (DIST / "armatura.css").write_text((ROOT / "tokens.css").read_text() + "\n" + (COMP / "bundle.css").read_text())
    (DIST / "armatura.js").write_text((COMP / "bundle.js").read_text())
    (DIST / "components.json").write_text(json.dumps(man, ensure_ascii=False, indent=2) + "\n")
    print(f"썼다: dist/armatura.css · armatura.js · components.json ({len(man)}개 컴포넌트)")


if __name__ == "__main__":
    main()
