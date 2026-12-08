"""참조 복사용 묶음을 만든다.

  python3 scripts/build_dist.py [-o <폴더>]                # 전체 묶음 + components.json (기본 dist/)
  python3 scripts/build_dist.py --pick Button,DataTable -o <폴더>   # 고른 컴포넌트와 그 의존만 담은 최소 묶음

전체 묶음: dist/armatura.css(tokens.css + bundle.css), dist/armatura.js(bundle.js).
최소 묶음: <폴더>/armatura.css · armatura.js · USED.md(무엇이 왜 들어갔는지).
두 묶음 모두 규칙 요약 파일 AGENTS.armatura.md(scripts/build_rules.py)를 함께 쓴다.
의존은 미리보기 마크업에서 찾는다 — 쓰는 ui- 클래스가 정의된 CSS, data-ui 행동을 등록하는 JS, data-icon 아이콘."""
import argparse
import json
import re
import sys
from pathlib import Path

import build_rules
from check_vars import check as check_vars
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
# data-ui 없이 선택자로 붙는 행동: Armatura.register("select", setup, { selector: "select.ui-select" }) → ui-select 를 쓰면 담는다
REGISTER_SELECTOR = re.compile(r'Armatura\.register\([^;]*?selector:\s*"([^"]+)"')
API_DEF = re.compile(r'Armatura\.([a-zA-Z]+)\s*=')
API_USE = re.compile(r'Armatura\.([a-zA-Z]+)\b')
DATA_UI_ATTR = re.compile(r'\b(data-ui-[a-z]+)')
SHARED_ATTRS = {"data-ui-open", "data-ui-close", "data-ui-toggle"}
ICON = re.compile(r'data-icon="([a-z0-9-]+)"')
JS_ICON = re.compile(r'icon\(\s*["\']([a-z0-9-]+)["\']')


def _index(folder, pattern):
    """이름 -> 그 이름을 정의한 파일 전부(정렬 순서 첫 파일만 잡으면 다른 파일의 정의를 놓친다)."""
    owner = {}
    for f in sorted((SRC / folder).glob("*." + folder)):
        for n in set(pattern.findall(f.read_text())):
            owner.setdefault(n, set()).add(f.name)
    return owner


def _block(c):
    """ui-tree__caret → ui-tree, ui-btn--sm → ui-btn"""
    return c.split("__")[0].split("--")[0]


def subject_classes(css):
    """파일이 정의하는 ui- 클래스를 (소유, 문맥) 두 묶음으로 돌려준다.

    주어 조각은 ui- 클래스가 있는 가장 오른쪽 복합 선택자다(`.ui-switch input` 이면 `.ui-switch`).
    소유: 주어 조각의 클래스이고, 그 앞 조각에 다른 ui- 클래스가 없을 때다(`.ui-btn`, `.ui-btn:hover`).
    문맥: 앞 조각에 ui- 클래스가 있으면(`.ui-chat__actions .ui-btn`, `.ui-code-block__more .ui-btn svg`)
    다른 부품 안에서 꾸미는 규칙이라 주어 클래스는 이 파일의 소유가 아니다 — 소유로 세면 Button 이 chat.css 까지 끌고 온다.
    주어 조각에 블록이 다른 클래스가 붙어 있으면(`.ui-tree__caret.ui-icon`) 첫 클래스의 블록만 소유이고 나머지는 문맥이다.
    주어 조각의 :has(...) 안에 블록이 다른 ui- 클래스가 있어도 문맥이다
    (`body.ui-root:has(> .ui-page, > .ui-page-shell)` 는 쪽을 담은 바탕만 꾸민다 — 소유로 세면 .ui-root 를 쓰는 모든 부품이 page.css 를 끌고 온다).
    :not(...) 안은 문맥으로 보지 않는다 — `.ui-x:not(.ui-y)` 는 .ui-x 자체를 꾸미는 규칙이다."""
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    own, context = set(), set()
    for m in re.finditer(r"([^{}]+)\{", css):
        prelude = m.group(1).strip()
        if prelude.startswith("@"):
            continue
        groups = []  # :has(...) :not(...) 안은 주어가 아니다. 괄호째 (번호) 로 바꿔 두고 주어 조각의 :has 괄호 안만 따로 본다

        def keep(g):
            groups.append(g.group(0) if g.string[: g.start()].endswith(":has") else "")
            return f"({len(groups) - 1})"

        prelude = re.sub(r"\([^()]*(?:\([^()]*\)[^()]*)*\)", keep, prelude)
        for sel in prelude.split(","):
            parts = [x for x in re.split(r"[\s>+~]+", sel.strip()) if x]
            if not parts:
                continue
            at = next((i for i in range(len(parts) - 1, -1, -1) if CLASS_DEF.search(parts[i])), None)
            if at is None:
                continue
            subject = CLASS_DEF.findall(parts[at])
            block = _block(subject[0])
            inside = {c for n in re.findall(r"\((\d+)\)", parts[at]) for c in CLASS_DEF.findall(groups[int(n)])}
            before = set(CLASS_DEF.findall(" ".join(parts[:at])))
            if before or any(_block(c) != block for c in inside):
                context |= set(subject)
                continue
            own |= {c for c in subject if _block(c) == block}
            context |= {c for c in subject if _block(c) != block}
    return own, context


def css_index():
    owner, context = {}, {}
    for f in sorted((SRC / "css").glob("*.css")):
        own, ctx = subject_classes(f.read_text())
        for c in own:
            owner.setdefault(c, set()).add(f.name)
        for c in ctx:
            context.setdefault(c, set()).add(f.name)
    # 문맥 규칙으로만 나오는 클래스는(혼자 선 정의가 어디에도 없으면) 그 문맥 파일을 정의로 본다
    for c, files in context.items():
        if c not in owner:
            owner[c] = set(files)
    # 다른 CSS 가 조합 선택자로만 부른 클래스도 이름이 같은 파일을 늘 담는다(.ui-popover → popover.css)
    for c, files in owner.items():
        same = SRC / "css" / (_block(c)[3:] + ".css")
        if same.exists():
            files.add(same.name)
    return owner


def js_index():
    return _index("js", REGISTER)


def selector_index():
    """선택자로 붙는 행동의 ui- 클래스 -> 그 행동을 등록한 JS(00-core.js 는 늘 들어가므로 뺀다)."""
    owner = {}
    for f in sorted((SRC / "js").glob("*.js")):
        if f.name in ALWAYS_JS:
            continue
        for sel in REGISTER_SELECTOR.findall(f.read_text()):
            for c in CLASS_USE.findall(sel):
                owner.setdefault(c, set()).add(f.name)
    return owner


def api_index():
    return _index("js", API_DEF)


def attr_index():
    """data-ui-toast 처럼 이름 하나가 행동 하나를 가리키는 속성 -> 그것을 읽는 JS. open/close/toggle 은 여러 행동이 공유하므로 뺀다."""
    return {n: fs for n, fs in _index("js", DATA_UI_ATTR).items() if n not in SHARED_ATTRS}


def union(index, names):
    return set().union(*(index[n] for n in names if n in index))


def preview_text(comp):
    """의존을 거둘 미리보기 마크업. 미리보기 배치용 <style> 과
    <!-- pv-demo --> … <!-- /pv-demo --> 사이의 시연용 조작부(OverflowList 의 너비 막대 등)는 부품이 쓰는 것이 아니므로 뺀다."""
    text = (COMP / comp / "preview.html").read_text()
    text = re.sub(r"<style>.*?</style>", "", text, flags=re.S)
    return re.sub(r"<!--\s*pv-demo\s*-->.*?<!--\s*/pv-demo\s*-->", "", text, flags=re.S)


def needs(comp, cidx, jidx):
    text = preview_text(comp)
    css = union(cidx, CLASS_USE.findall(text))
    names = {n for v in DATA_UI.findall(text) for n in v.split()}
    js = union(jidx, names)
    js |= union(selector_index(), CLASS_USE.findall(text))
    js |= union(attr_index(), DATA_UI_ATTR.findall(text))
    # data-ui 없이 API 로만 쓰는 컴포넌트(<script> 안의 Armatura.toast.show 등)도 그 API 를 정의한 JS 를 담는다
    js |= union(api_index(), API_USE.findall(text))
    icons = set(ICON.findall(text))
    return css, js, icons


def close_js(js, cidx):
    """JS 가 쓰는 아이콘·클래스·다른 행동·다른 API(Armatura.listbox 등)를 따라간다(더 늘지 않을 때까지)."""
    jidx, aidx, xidx, sidx = js_index(), api_index(), attr_index(), selector_index()
    icons, css = set(), set()
    while True:
        more = set()
        for f in list(js):
            t = (SRC / "js" / f).read_text()
            icons |= set(JS_ICON.findall(t)) | set(ICON.findall(t))
            css |= union(cidx, CLASS_USE.findall(t))
            more |= union(jidx, [n for v in DATA_UI.findall(t) for n in v.split()])
            more |= union(xidx, DATA_UI_ATTR.findall(t))
            more |= union(aidx, API_USE.findall(t))
            more |= union(sidx, CLASS_USE.findall(t))  # 다른 행동이 만든 마크업(ui-select)도 그 행동을 부른다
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
        check_vars(c, f"{out}/armatura.css")
        (out / "armatura.css").write_text(c)
        (out / "armatura.js").write_text(j)
        (out / "USED.md").write_text(
            "# 최소 묶음\n\n고른 컴포넌트: " + ", ".join(picked) + "\n\n"
            + f"- CSS: {', '.join(sorted(css | set(ALWAYS_CSS)))}\n- JS: {', '.join(sorted(js | set(ALWAYS_JS)))}\n"
            + f"- 아이콘: {', '.join(sorted(icons)) or '없음'}\n")
        build_rules.write(out)
        print(f"썼다: {out} (css {len(c)//1024}KB, js {len(j)//1024}KB, {build_rules.NAME})")
        return
    out = Path(a.out) if a.out else DIST
    out.mkdir(parents=True, exist_ok=True)
    full = (ROOT / "tokens.css").read_text() + "\n" + (COMP / "bundle.css").read_text()
    check_vars(full, f"{out}/armatura.css")
    (out / "armatura.css").write_text(full)
    (out / "armatura.js").write_text((COMP / "bundle.js").read_text())
    (out / "components.json").write_text(json.dumps(man, ensure_ascii=False, indent=2) + "\n")
    build_rules.write(out)
    print(f"썼다: {out}/armatura.css · armatura.js · components.json · {build_rules.NAME} ({len(man)}개 컴포넌트)")


if __name__ == "__main__":
    main()
