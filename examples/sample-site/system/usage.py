"""컴포넌트마다 「샘플 사이트에서 쓴 곳」을 찾는다(build.py 가 부른다). 표준 라이브러리만 쓴다.

1. 컴포넌트의 자기 표지를 정한다. scripts/build_dist.py 와 같은 색인(src/css 가 정의하는 cherrie- 클래스,
   src/js 의 Cherrie.register 이름과 Cherrie.<api> 정의, 헤드리스 조각이 등록하는 명세 이름)을 쓰고, 그중 컴포넌트 자기 파일의 것만 고른다.
   - 자기 파일: 이름이 같은 src/css·src/js 파일과 헤드리스 조각(DataTable → datatable.css, h-datatable.js). 이름이 다르면 OWN_FILES 로 잇는다.
   - 클래스는 블록(cherrie-btn, cherrie-tag-group 처럼 __·-- 앞)으로 센다. 미리보기에 나오는 블록 가운데
     정의가 가장 많이 든 파일(home)이 자기 파일인 것만 자기 블록이다. cherrie-btn 은 table.css 에도 나오지만 home 은 button.css 다.
   - 두 컴포넌트가 한 파일을 나눠 쓰면(check.css 의 Checkbox·Radio) 겹치는 블록은 자기만의 블록이 따로 있는 쪽에서 뺀다.
2. 사이트 쪽마다 HTML 과 그 쪽이 불러오는 사이트 안 JS(assets/**/*.js, 다른 사이트 폴더 포함)를 합쳐 글자로 훑는다.
   JS 문자열 안 클래스(`'<span class="cherrie-badge ...'`, `"cherrie-badge--" + tone`)와 data-cherrie 이름, setAttribute("data-cherrie", …),
   Cherrie.<api> 호출을 센다. 주석 속 이름도 걸릴 수 있다(추정치)."""
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SAMPLES = HERE.parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "scripts"))

from js_sources import chunk_map  # noqa: E402
from build_dist import CLASS_USE, DATA_UI, REGISTER, API_DEF, API_USE, SRC, COMP, css_index, subject_classes  # noqa: E402

# 이름이 파일과 다른 컴포넌트 → 자기 파일 줄기(css·js 공통)
OWN_FILES = {
    "Checkbox": ["check"], "Radio": ["check"], "Switch": ["switch"],
    "EmptyState": ["empty"], "FileUpload": ["upload"], "Markdown": ["prose", "markdown"],
    "Select": ["field"], "TextField": ["field"], "SegmentedControl": ["segmented"],
    "SidebarNav": ["sidebar"], "Diagram": ["diagram", "diagram-render"],
}
# cherrie-overlay 는 Dialog·Drawer·BottomSheet 가 함께 쓰는 막이라 어느 하나의 표지로 세지 않는다
IGNORE_BLOCKS = {"cherrie-root", "cherrie-sr-only", "cherrie-overlay"}
IGNORE_UI = {"overlay-opener"}
SET_DATA_UI = re.compile(r'setAttribute\(\s*["\']data-cherrie["\']\s*,\s*["\']([a-z0-9 -]+)["\']')
SCRIPT_SRC = re.compile(r'<script[^>]+src="([^"]+)"')


def norm(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())


def block(cls):
    return re.split(r"__|--", cls.rstrip("-"))[0]


def block_homes():
    """블록 → 그 블록의 정의(블록 자신·__부분·--변형)가 가장 많이 든 css 파일 줄기."""
    count = {}
    for f in sorted((SRC / "css").glob("*.css")):
        own, _context = subject_classes(f.read_text())  # 다른 부품 안에서 꾸미는 문맥 클래스는 그 파일의 블록으로 세지 않는다
        for c in own:
            count.setdefault(block(c), {}).setdefault(f.stem, 0)
            count[block(c)][f.stem] += 1
    return {b: max(fs.items(), key=lambda kv: (kv[1], -len(kv[0])))[0] for b, fs in count.items()}


def own_stems(name):
    if name in OWN_FILES:
        return set(OWN_FILES[name])
    stems = {p.stem for p in (SRC / "css").glob("*.css")} | {p.stem for p in (SRC / "js").glob("*.js")}
    return {s for s in stems if norm(s) == norm(name)}


def markers(names):
    """컴포넌트 이름 → {blocks, dataUi, api}. 셀 표지가 하나도 없으면 빈 집합들."""
    homes = block_homes()
    out = {}
    for name in names:
        stems = own_stems(name)
        text = re.sub(r"<style>.*?</style>", "", (COMP / name / "preview.html").read_text(), flags=re.S)
        blocks = {block(c) for c in CLASS_USE.findall(text)} - IGNORE_BLOCKS
        own = {b for b in blocks if homes.get(b) in stems}
        js = [SRC / "js" / f"{s}.js" for s in stems if (SRC / "js" / f"{s}.js").exists()]
        ui = {n for f in js for n in REGISTER.findall(f.read_text())}
        # 헤드리스 조각이 등록하는 명세 이름이 data-cherrie 이름이다(조각 하나가 여럿을 등록하기도 해 이름으로 고른다: h-dialog.js 의 dialog·drawer)
        ui |= {n for c in chunk_map().values() for n in c["specs"] if n in stems or norm(n) == norm(name)}
        ui -= IGNORE_UI
        api = {n for f in js for n in API_DEF.findall(f.read_text())}
        out[name] = {"blocks": own, "dataUi": ui, "api": api}
    # 한 파일을 나눠 쓰는 컴포넌트: 겹치는 블록은 자기만의 블록이 있는 쪽에서 뺀다
    for key in ("blocks", "dataUi", "api"):
        for name, m in out.items():
            others = set().union(*(o[key] for n, o in out.items() if n != name))
            if m[key] & others and (m[key] - others or any(m[k] for k in ("blocks", "dataUi", "api") if k != key)):
                m[key] = m[key] - others
    return out


def sites():
    """examples/sample-site/README.md 「사이트」 표의 순서와 이름(샘플 쪽 samples.py 와 같은 원천). system·shared 는 뺀다."""
    from samples import readme_rows
    return [(d, row[0]) for d, row in readme_rows().items() if d not in ("system", "shared") and (SAMPLES / d).is_dir()]


def page_text(html):
    """쪽 HTML 과 그 쪽이 불러오는 샘플 모음 안 스크립트(외부·components/ 는 뺀다)."""
    text = html.read_text()
    parts = [text]
    for src in SCRIPT_SRC.findall(text):
        if re.match(r"https?:", src):
            continue
        f = (html.parent / src).resolve()
        if f.is_file() and SAMPLES in f.parents and "shared" not in f.relative_to(SAMPLES).parts[:1]:
            parts.append(f.read_text())
    return "\n".join(parts)


def title_of(html):
    m = re.search(r"<title>([^<]+)</title>", html.read_text())
    return m.group(1).split(" — ")[0].strip() if m else html.stem


def scan(text):
    blocks = {block(c) for c in CLASS_USE.findall(text)}
    ui = {n for v in DATA_UI.findall(text) + SET_DATA_UI.findall(text) for n in v.split()}
    return blocks, ui, set(API_USE.findall(text))


def used_in(names):
    """컴포넌트 이름 → [{site, name, pages: [{file, title}]}]. 셀 표지가 없는 컴포넌트는 None."""
    mk = markers(names)
    pages = []
    for d, label in sites():
        for html in sorted((SAMPLES / d).glob("*.html")):
            pages.append((d, label, html, scan(page_text(html))))
    out = {}
    for name in names:
        m = mk[name]
        if not (m["blocks"] or m["dataUi"] or m["api"]):
            out[name] = None
            continue
        hits = {}
        for d, label, html, (blocks, ui, api) in pages:
            if m["blocks"] & blocks or m["dataUi"] & ui or m["api"] & api:
                hits.setdefault((d, label), []).append({"file": html.name, "title": title_of(html)})
        out[name] = [{"site": d, "name": label, "pages": ps} for (d, label), ps in hits.items()]
    return out, mk


def components_in(html, mk):
    """한 쪽(템플릿 미리보기) HTML 에 자기 표지(블록 클래스·data-cherrie·Cherrie API)가 나오는 컴포넌트 → 처음 나온 차례의 이름 목록.
    <style> 안 제품 CSS 는 세지 않는다. 주석 속 이름도 걸릴 수 있다(추정치)."""
    text = re.sub(r"<style>.*?</style>", "", html, flags=re.S)
    blocks, ui, api = scan(text)
    found = []
    for name, m in mk.items():
        marks = [re.compile(r"(?<![a-z0-9-])" + re.escape(b) + r"(?![a-z0-9])") for b in m["blocks"] & blocks]
        marks += [re.compile(r"data-cherrie=[\"'][^\"']*(?<![a-z0-9-])" + re.escape(u) + r"(?![a-z0-9-])") for u in m["dataUi"] & ui]
        marks += [re.compile(r"Cherrie\." + re.escape(a) + r"\b") for a in m["api"] & api]
        at = [x.start() for x in (r.search(text) for r in marks) if x]
        if at:
            found.append((min(at), name, frozenset(r.pattern for r in marks)))
    # 한 파일을 나눠 쓰는 컴포넌트(Checkbox·Radio 의 cherrie-check)는 같은 표지로 함께 걸린다.
    # 그때는 이름이 쪽 글자에 나오는 쪽(type="checkbox" · type="radio")만 남기고, 아무도 안 나오면 둘 다 둔다
    lower = text.lower()
    keep = []
    for at, name, key in found:
        same = [n for _, n, k in found if k == key]
        named = [n for n in same if norm(n) in lower]
        if len(same) == 1 or not named or name in named:
            keep.append((at, name))
    return [n for _, n in sorted(keep)]
