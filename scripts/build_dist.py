"""참조 복사용 묶음을 만든다.

  python3 scripts/build_dist.py [-o <폴더>]                # 전체 묶음 + components.json (기본 dist/)
  python3 scripts/build_dist.py --pick Button,DataTable -o <폴더>   # 고른 컴포넌트와 그 의존만 담은 최소 묶음

전체 묶음: dist/cherrie.css(tokens.css + bundle.css), dist/cherrie.js(bundle.js).
압축판: dist/cherrie.min.css·cherrie.min.js(주석·빈칸을 걷은 같은 내용).
부품별 압축 파일: dist/parts/(tokens.min.css, css/<원천>.min.css, js/<원천>.min.js, icons/<아이콘>.min.js)와
  그 차례·크기·부품별 의존을 담은 dist/parts.json. 묶음 주소는 scripts/parts.py 가 이 파일에서 만든다.
  압축은 tools/capture 의 esbuild(개발 의존, npm ci --prefix tools/capture)가 한다(minify.mjs).
최소 묶음: <폴더>/cherrie.css · cherrie.js · USED.md(무엇이 왜 들어갔는지).
두 묶음 모두 규칙 요약 파일 AGENTS.cherrie.md(scripts/build_rules.py)를 함께 쓴다.
의존은 미리보기 마크업에서 찾는다 — 쓰는 cherrie- 클래스가 정의된 CSS, data-cherrie 행동을 등록하는 JS, data-icon 아이콘."""
import argparse
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

import build_rules
from check_vars import check as check_vars
from js_sources import RUNTIME, chunk_map, js_names, js_text, shipped_js
from build_icons import TEMPLATE as ICON_TEMPLATE, VENDOR, WEIGHTS, inner
from tokens_lib import ROOT

SRC = ROOT / "src"
COMP = ROOT / "components"
DIST = ROOT / "dist"
ALWAYS_CSS = ("00-base.css", "icon.css", "zz-reduced-motion.css")
ALWAYS_JS = ("00-core.js",)
CLASS_PREFIX = "cherrie-"  # 클래스 접두. 이름에서 접두를 뗄 때 길이를 이 값에서 얻는다
CLASS_DEF = re.compile(r"\.(cherrie-[a-z0-9-]+(?:__[a-z0-9-]+)?(?:--[a-z0-9-]+)?)")
CLASS_USE = re.compile(r"\b(cherrie-[a-z0-9-]+(?:__[a-z0-9-]+)?(?:--[a-z0-9-]+)?)")
DATA_UI = re.compile(r'data-cherrie="([^"]+)"')
# 헤드리스 코어가 그려 넣는 중첩 부품: VNode 속성 { "data-cherrie": "menu" }
DATA_UI_PROP = re.compile(r'"data-cherrie":\s*"([a-z0-9-]+)"')
# 스크립트가 실행 중에 붙이는 중첩 부품: el.setAttribute("data-cherrie", "segmented")
DATA_UI_SET = re.compile(r'setAttribute\(\s*["\']data-cherrie["\']\s*,\s*["\']([a-z0-9- ]+)["\']')
# 미리보기 스크립트가 자료에서 아이콘을 그리는 꼴(data-icon="${f[2]}")과 그 자료의 글자
ICON_FROM_DATA = re.compile(r'data-icon="\$\{')
QUOTED = re.compile(r'["\']([a-z][a-z0-9-]*)["\']')
SCRIPT = re.compile(r"<script\b[^>]*>(.*?)</script>", re.S)
REGISTER = re.compile(r'Cherrie\.register\(\s*"([a-z0-9-]+)"')
# data-cherrie 없이 선택자로 붙는 행동: Cherrie.register("select", setup, { selector: "select.cherrie-select" }) → cherrie-select 를 쓰면 담는다
REGISTER_SELECTOR = re.compile(r'Cherrie\.register\([^;]*?selector:\s*"([^"]+)"')
API_DEF = re.compile(r'Cherrie\.([a-zA-Z]+)\s*=')
API_USE = re.compile(r'Cherrie\.([a-zA-Z]+)\b')
DATA_UI_ATTR = re.compile(r'\b(data-cherrie-[a-z]+)')
# data-cherrie-part 는 부위 표시라 모든 부품이 쓴다
SHARED_ATTRS = {"data-cherrie-open", "data-cherrie-close", "data-cherrie-toggle", "data-cherrie-part"}
ICON = re.compile(r'data-icon="([a-z0-9-]+)"')
JS_ICON = re.compile(r'icon\(\s*["\']([a-z0-9-]+)["\']')


def _index(folder, pattern):
    """이름 -> 그 이름을 정의한 파일 전부(정렬 순서 첫 파일만 잡으면 다른 파일의 정의를 놓친다)."""
    owner = {}
    for f in (shipped_js() if folder == "js" else sorted((SRC / folder).glob("*." + folder))):
        for n in set(pattern.findall(f.read_text())):
            owner.setdefault(n, set()).add(f.name)
    return owner


def _block(c):
    """cherrie-tree__caret → cherrie-tree, cherrie-btn--sm → cherrie-btn"""
    return c.split("__")[0].split("--")[0]


def subject_classes(css):
    """파일이 정의하는 cherrie- 클래스를 (소유, 문맥) 두 묶음으로 돌려준다.

    주어 조각은 cherrie- 클래스가 있는 가장 오른쪽 복합 선택자다(`.cherrie-switch input` 이면 `.cherrie-switch`).
    소유: 주어 조각의 클래스이고, 그 앞 조각에 다른 cherrie- 클래스가 없을 때다(`.cherrie-btn`, `.cherrie-btn:hover`).
    문맥: 앞 조각에 cherrie- 클래스가 있으면(`.cherrie-chat__actions .cherrie-btn`, `.cherrie-code-block__more .cherrie-btn svg`)
    다른 부품 안에서 꾸미는 규칙이라 주어 클래스는 이 파일의 소유가 아니다 — 소유로 세면 Button 이 chat.css 까지 끌고 온다.
    주어 조각에 블록이 다른 클래스가 붙어 있으면(`.cherrie-tree__caret.cherrie-icon`) 첫 클래스의 블록만 소유이고 나머지는 문맥이다.
    주어 조각의 :has(...) 안에 블록이 다른 cherrie- 클래스가 있어도 문맥이다
    (`body.cherrie-root:has(> .cherrie-page, > .cherrie-page-shell)` 는 쪽을 담은 바탕만 꾸민다 — 소유로 세면 .cherrie-root 를 쓰는 모든 부품이 page.css 를 끌고 온다).
    :not(...) 안은 문맥으로 보지 않는다 — `.cherrie-x:not(.cherrie-y)` 는 .cherrie-x 자체를 꾸미는 규칙이다."""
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
    # 다른 CSS 가 조합 선택자로만 부른 클래스도 이름이 같은 파일을 늘 담는다(.cherrie-popover → popover.css)
    for c, files in owner.items():
        same = SRC / "css" / (_block(c)[len(CLASS_PREFIX):] + ".css")
        if same.exists():
            files.add(same.name)
    return owner


def js_index():
    """data-cherrie 이름 -> 그 이름에 붙는 스크립트. 디자인 층 스크립트는 Cherrie.register("이름"), 헤드리스 조각은 그 조각이 등록하는 명세 이름이다.
    한 이름에 둘 다 붙기도 한다(chart: 그리기 chart.js 와 명세 조각 h-chart.js)"""
    owner = _index("js", REGISTER)
    for c in chunk_map().values():
        for n in c["specs"]:
            owner.setdefault(n, set()).add(c["name"])
    return owner


def selector_index():
    """선택자로 붙는 행동의 cherrie- 클래스 -> 그 행동을 등록한 JS(00-core.js 는 늘 들어가므로 뺀다)."""
    owner = {}
    for f in shipped_js():
        if f.name in ALWAYS_JS:
            continue
        for sel in REGISTER_SELECTOR.findall(f.read_text()):
            for c in CLASS_USE.findall(sel):
                owner.setdefault(c, set()).add(f.name)
    return owner


# 스크립트 태그 묶음의 실행 조각(src/classic/runtime.js)이 두는 편의 가운데 특정 명세가 있어야 도는 것: API 이름·속성 -> 명세 이름
RUNTIME_API = {"toast": "toast"}
RUNTIME_ATTR = {"data-cherrie-toast": "toast"}


def _spec_chunks(table):
    """{이름: 명세 이름} -> {이름: 그 명세의 조각}"""
    by_spec = {n: c["name"] for c in chunk_map().values() for n in c["specs"]}
    return {k: {by_spec[v]} for k, v in table.items() if v in by_spec}


def api_index():
    """Cherrie.<이름> -> 그것을 정의한 스크립트. Cherrie.toast(…) 는 알림 명세 조각을 부른다"""
    owner = _index("js", API_DEF)
    for k, fs in _spec_chunks(RUNTIME_API).items():
        owner.setdefault(k, set()).update(fs)
    return owner


def attr_index():
    """data-cherrie-toast 처럼 이름 하나가 행동 하나를 가리키는 속성 -> 그것을 읽는 JS. open/close/toggle 은 여러 행동이 공유하므로 뺀다."""
    owner = {n: fs for n, fs in _index("js", DATA_UI_ATTR).items() if n not in SHARED_ATTRS}
    for k, fs in _spec_chunks(RUNTIME_ATTR).items():
        owner.setdefault(k, set()).update(fs)
    return owner


def union(index, names):
    return set().union(*(index[n] for n in names if n in index))


def preview_text(comp):
    """의존을 거둘 미리보기 마크업. 미리보기 배치용 <style> 과
    <!-- pv-demo --> … <!-- /pv-demo --> 사이의 시연용 조작부(OverflowList 의 너비 막대 등)는 부품이 쓰는 것이 아니므로 뺀다."""
    text = (COMP / comp / "preview.html").read_text()
    text = re.sub(r"<style>.*?</style>", "", text, flags=re.S)
    return re.sub(r"<!--\s*pv-demo\s*-->.*?<!--\s*/pv-demo\s*-->", "", text, flags=re.S)


def data_icons(text):
    """미리보기 스크립트가 자료 배열의 이름으로 그리는 아이콘(data-icon="${f[2]}"). 그런 스크립트 안의 따옴표 글자 가운데 아이콘 이름인 것을 담는다.
    아이콘 이름과 같은 다른 글자(예: "star" 라는 열쇠)도 담기지만 아이콘 조각 하나가 더 실릴 뿐이다"""
    known = {f.stem for f in (VENDOR / WEIGHTS[0]).glob("*.svg")}
    return {n for body in SCRIPT.findall(text) if ICON_FROM_DATA.search(body) for n in QUOTED.findall(body) if n in known}


def needs(comp, cidx, jidx):
    text = preview_text(comp)
    css = union(cidx, CLASS_USE.findall(text))
    names = {n for v in DATA_UI.findall(text) + DATA_UI_SET.findall(text) for n in v.split()}
    js = union(jidx, names)
    js |= union(selector_index(), CLASS_USE.findall(text))
    js |= union(attr_index(), DATA_UI_ATTR.findall(text))
    # data-cherrie 없이 API 로만 쓰는 컴포넌트(<script> 안의 Cherrie.toast.show 등)도 그 API 를 정의한 JS 를 담는다
    js |= union(api_index(), API_USE.findall(text))
    icons = set(ICON.findall(text)) | data_icons(text)
    return css, js, icons


def close_js(js, cidx):
    """JS 가 쓰는 아이콘·클래스·다른 행동·다른 API(Cherrie.format 등)를 따라간다(더 늘지 않을 때까지).
    헤드리스 조각은 먼저 실려야 하는 조각(deps: 실행 조각, 가져다 쓰는 코어 조각, 시작 조각)도 따라간다.
    실행 조각(h-runtime.js)의 글은 훑지 않는다. 모든 부품이 함께 쓰는 실행부라 거기 나온 이름이 부품의 의존은 아니다"""
    jidx, aidx, xidx, sidx = js_index(), api_index(), attr_index(), selector_index()
    cmap = chunk_map()
    icons, css = set(), set()
    while True:
        more = set()
        for f in list(js):
            t = js_text(f)
            if f in cmap:
                # 헤드리스 조각: 먼저 실릴 조각, 그려 넣는 중첩 부품, 대응표 몫의 클래스만 따라간다
                more |= set(cmap[f]["deps"])
                if f != RUNTIME:
                    more |= union(jidx, DATA_UI_PROP.findall(t))
                    css |= union(cidx, CLASS_USE.findall(t))
                continue
            icons |= set(JS_ICON.findall(t)) | set(ICON.findall(t))
            css |= union(cidx, CLASS_USE.findall(t))
            more |= union(jidx, [n for v in DATA_UI.findall(t) + DATA_UI_SET.findall(t) for n in v.split()])
            more |= union(xidx, DATA_UI_ATTR.findall(t))
            more |= union(aidx, API_USE.findall(t))
            more |= union(sidx, CLASS_USE.findall(t))  # 다른 행동이 만든 마크업(cherrie-select)도 그 행동을 부른다
        if more <= js:
            return js, icons, css
        js = js | more


def icon_js(names):
    data = {n: {w: inner((VENDOR / w / f"{n}.svg").read_text()) for w in WEIGHTS} for n in sorted(names)}
    return ICON_TEMPLATE.replace("__DATA__", json.dumps(data, ensure_ascii=False, separators=(",", ":")))


def pack(css_files, js_files, icons):
    css = (ROOT / "tokens.css").read_text() + "\n@layer cherrie {\n\n"
    for f in sorted(set(css_files) | set(ALWAYS_CSS)):
        css += f"/* ── {f} ── */\n" + (SRC / "css" / f).read_text().strip() + "\n\n"
    css += "} /* @layer cherrie */\n"
    js = "/* Cherrie — 참조 복사용 최소 묶음 */\n"
    want = set(js_files) | set(ALWAYS_JS)
    for f in (n for n in js_names() if n in want):  # 실을 차례(js_sources.py)
        if f == "01-icons.js":
            continue
        js += f"/* ── {f} ── */\n" + js_text(f).strip() + "\n\n"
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


PARTS = "dist/parts/"
MINIFY = ROOT / "tools" / "capture" / "minify.mjs"
ICON_RUNTIME = "01-icons.js"
# 부품별 아이콘 파일은 아이콘 하나에 하나다. 실행 파일(js/01-icons.min.js)보다 먼저 와서 이 자리에 모아 둔다
ICON_DATA = "(Cherrie.iconData||(Cherrie.iconData={}))[NAME]=DATA;\n"
PARTS_NOTE = ("scripts/build_dist.py 가 만든다. 묶음 주소 규칙은 scripts/parts.py 머리 설명에 있고, 문서 사이트의 assets/parts-url.js 가 같은 규칙으로 이 파일을 읽는다. "
              "size 는 파일마다 잰 brotli(품질 11) 바이트다.")
# jsDelivr combine 한 주소의 글자 상한. 8,192자 안팎에서 414 를 돌려주어(2026-12-08 실측) 판 번호가 몇 자리 늘어도 남게 잡는다
URL_LIMIT = 8000


def minify(items):
    """[(종류, 글)] → [{"text", "raw", "gzip", "br"}]. measure=True 인 항목은 압축하지 않고 크기만 잰다"""
    if not (ROOT / "tools/capture/node_modules/esbuild").exists():
        sys.exit("esbuild 가 없다. npm ci --prefix tools/capture 로 개발 의존을 설치한다(tools/capture/README.md)")
    payload = [{"kind": k, "text": t, "measureOnly": m} for k, t, m in items]
    r = subprocess.run(["node", str(MINIFY)], input=json.dumps(payload, ensure_ascii=False), capture_output=True, text=True)
    if r.returncode:
        sys.exit("minify.mjs 실패:\n" + r.stderr)
    return json.loads(r.stdout)


def icon_runtime():
    """01-icons.js 의 실행 부분만. 아이콘 자료는 Cherrie.iconData 에 먼저 모인 것을 쓴다"""
    return ICON_TEMPLATE.replace("__DATA__", "Cherrie.iconData || (Cherrie.iconData = {})")


def icon_part(name):
    data = {w: inner((VENDOR / w / f"{name}.svg").read_text()) for w in WEIGHTS}
    return ICON_DATA.replace("NAME", json.dumps(name)).replace("DATA", json.dumps(data, ensure_ascii=False, separators=(",", ":")))


def parts_txt(data, icons):
    """install.sh 가 jq·Python 없이 읽는 parts.json 요약. 한 줄에 한 항목, 칸은 탭, 칸 안의 목록은 빈칸으로 가른다.
    빈 목록은 「-」다(sh 의 read 가 탭 둘을 하나로 줄이지 않게)"""
    j = lambda xs: " ".join(xs) or "-"
    rows = ["# scripts/build_dist.py 가 parts.json 에서 만든다. install.sh 가 읽는다. 손으로 고치지 않는다",
            f"always\t{j(data['always']['css'])}\t{j(data['always']['js'])}",
            f"order\t{j(data['order']['css'])}\t{j(data['order']['js'])}",
            f"iconRuntime\t{data['iconRuntime']}",
            f"icons\t{j(icons)}"]
    rows += [f"c\t{n}\t{j(c['css'])}\t{j(c['js'])}\t{j(c['icons'])}" for n, c in sorted(data["components"].items())]
    return "\n".join(rows) + "\n"


def build_parts(out, man, full_css, full_js):
    """압축판 두 파일과 dist/parts/ 를 쓰고 parts.json 을 돌려준다. 크기 표에 쓸 원본·압축판 크기도 함께"""
    css_files = sorted(p.name for p in (SRC / "css").glob("*.css"))
    js_files = js_names()
    icons = sorted(p.stem for p in (VENDOR / "regular").glob("*.svg"))
    jobs = [("full.css", "css", full_css, False), ("full.js", "js", full_js, False),
            ("raw.css", "css", full_css, True), ("raw.js", "js", full_js, True),
            ("tokens.min.css", "css", (ROOT / "tokens.css").read_text(), False)]
    jobs += [(f"css/{f[:-4]}.min.css", "css", "@layer cherrie {\n" + (SRC / "css" / f).read_text() + "\n}\n", False) for f in css_files]
    jobs += [(f"js/{f[:-3]}.min.js", "js", icon_runtime() if f == ICON_RUNTIME else js_text(f), False) for f in js_files]
    jobs += [(f"icons/{n}.min.js", "js", icon_part(n), False) for n in icons]
    done = dict(zip([j[0] for j in jobs], minify([(k, t, m) for _, k, t, m in jobs])))
    (out / "cherrie.min.css").write_text(done["full.css"]["text"])
    (out / "cherrie.min.js").write_text(done["full.js"]["text"])
    parts = out / "parts"
    if parts.exists():
        shutil.rmtree(parts)  # 지운 원천의 파일이 남지 않게 늘 새로 쓴다
    size = {"dist/cherrie.min.css": done["full.css"]["br"], "dist/cherrie.min.js": done["full.js"]["br"]}
    for rel, r in done.items():
        if "/" not in rel and rel != "tokens.min.css":
            continue
        (parts / rel).parent.mkdir(parents=True, exist_ok=True)
        (parts / rel).write_text(r["text"])
        size[PARTS + rel] = r["br"]
    data = {
        "note": PARTS_NOTE,
        "repo": "cherrie-labs/cherrie-ui",
        "cdn": "https://cdn.jsdelivr.net/combine/",
        "pages": "https://cherrie-labs.github.io/cherrie-ui/",
        "dir": PARTS,
        "limit": URL_LIMIT,
        "tokens": "tokens.min.css",
        "always": {"css": list(ALWAYS_CSS), "js": list(ALWAYS_JS)},
        "iconRuntime": ICON_RUNTIME,
        "full": {"css": "dist/cherrie.min.css", "js": "dist/cherrie.min.js"},
        "order": {"css": css_files, "js": js_files},
        "size": size,
        "components": man,
    }
    (out / "parts.json").write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n")
    (out / "parts.txt").write_text(parts_txt(data, icons))
    table = {k: {"raw": done[k]["raw"], "gzip": done[k]["gzip"], "br": done[k]["br"]} for k in ("raw.css", "raw.js", "full.css", "full.js")}
    return data, table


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
        check_vars(c, f"{out}/cherrie.css")
        (out / "cherrie.css").write_text(c)
        (out / "cherrie.js").write_text(j)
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
    check_vars(full, f"{out}/cherrie.css")
    (out / "cherrie.css").write_text(full)
    (out / "cherrie.js").write_text((COMP / "bundle.js").read_text())
    (out / "components.json").write_text(json.dumps(man, ensure_ascii=False, indent=2) + "\n")
    data, t = build_parts(out, man, full, (COMP / "bundle.js").read_text())
    build_rules.write(out)
    kb = lambda n: f"{n / 1024:.0f}KB"
    print(f"썼다: {out}/cherrie.css · cherrie.js · components.json · {build_rules.NAME} ({len(man)}개 컴포넌트)")
    print(f"압축판: CSS {kb(t['raw.css']['raw'])} → {kb(t['full.css']['raw'])}(brotli {kb(t['raw.css']['br'])} → {kb(t['full.css']['br'])}), "
          f"JS {kb(t['raw.js']['raw'])} → {kb(t['full.js']['raw'])}(brotli {kb(t['raw.js']['br'])} → {kb(t['full.js']['br'])}), "
          f"부품별 파일 {len(data['size']) - 2}개(dist/parts/)")
    if not a.out:  # npm 패키지의 값 진입점(dist/headless · dist/react · dist/design)은 따로 만든다
        subprocess.run(["node", str(ROOT / "scripts" / "build_packages.mjs")], check=True)


if __name__ == "__main__":
    main()
