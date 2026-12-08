"""놀이터 쪽(playground.html)이 불러오는 코드와 테마 목록(assets/playground-data.js, 전역 window.PlaygroundData)을 만든다.

build.py 가 부른다. 목록 파일을 따로 두지 않는다.
- 템플릿: build.py 가 components/Template*(미리보기 1행 group="Templates")에서 찾은 견본 전부. 폴더를 더하면 build.py 재실행만으로 들어간다.
- 예시: 컴포넌트 상세 「변형과 상태」의 예시 묶음(data-example) 전부. 코드는 상세 쪽 예시 틀의 코드와 같다.
- 견본 테마: themes/themes.json 이 있으면 그 목록. 없으면 빈 목록이고 놀이터는 기본 스타일만 보인다.

놀이터의 편집 칸은 HTML 문서 한 벌을 통째로 담는다. 내려받은 파일과 공유한 주소가 편집 칸 글 그대로다.
템플릿 미리보기(preview.html)는 components/standalone.js 로 Armatura 를 불러오는데, 놀이터 iframe(srcdoc)에서는
그 스크립트의 상대 경로가 맞지 않는다. 그래서 standalone.js 줄을 tokens.css · bundle.css · bundle.js 세 줄로 바꾸고,
나머지 상대 경로(images.js 등)를 놀이터 쪽 기준으로 다시 적는다. srcdoc 문서의 기준 주소는 놀이터 쪽 주소다."""
import json
import os
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]

# 놀이터 쪽에서 본 저장소 파일 주소. 편집 칸 코드의 <link>·<script> 가 이 주소를 쓴다
def site_path(repo_rel):
    return os.path.relpath(ROOT / repo_rel, HERE).replace(os.sep, "/")


ASSETS = {
    "tokens": site_path("tokens.css"),
    "bundleCss": site_path("components/bundle.css"),
    "bundleJs": site_path("components/bundle.js"),
}
ARMATURA_HEAD = (f'<link rel="stylesheet" href="{ASSETS["tokens"]}">\n'
                 f'<link rel="stylesheet" href="{ASSETS["bundleCss"]}">\n'
                 f'<script src="{ASSETS["bundleJs"]}"></script>\n')

STANDALONE = re.compile(r'<script src="\.\./standalone\.js"></script>\s*')
CARD_LINE = re.compile(r"^<!-- @dsCard[^\n]*-->\n")
# 상대 주소를 다시 적을 속성. 쪽 안 이동(#…)·바깥 주소·data:·javascript: 는 그대로 둔다
URL_ATTR = re.compile(r'(\s(?:src|href)=")([^"]*)(")')
KEEP = re.compile(r"^(?:[a-z][a-z0-9+.-]*:|//|#|\$\{)", re.I)


def rebase(html, folder):
    """components/<이름>/ 기준 상대 주소를 놀이터 쪽 기준으로 바꾼다."""
    def sub(m):
        url = m.group(2)
        if not url or KEEP.match(url):
            return m.group(0)
        path, sep, rest = url.partition("?") if "?" in url else url.partition("#")
        target = os.path.normpath(os.path.join(folder, path))
        return f"{m.group(1)}{os.path.relpath(target, HERE).replace(os.sep, '/')}{sep}{rest}{m.group(3)}"
    return URL_ATTR.sub(sub, html)


def template_code(name, preview, comp_dir):
    """템플릿 미리보기 → 놀이터 편집 칸에 넣을 HTML 문서. standalone.js 가 없으면 멈춘다(어디에 Armatura 를 넣을지 모른다)."""
    text = CARD_LINE.sub("", preview, count=1)
    if not STANDALONE.search(text):
        raise SystemExit(f"components/{name}/preview.html 에 <script src=\"../standalone.js\"></script> 가 없다. 놀이터가 Armatura 를 넣을 자리를 모른다.")
    text = STANDALONE.sub("", text, count=1)
    text = rebase(text, comp_dir / name)
    # Armatura 세 줄은 <head> 의 첫 <style> 앞(글꼴 링크 뒤), 없으면 </head> 앞이다. bundle.js 를 head 에 두는 것은
    # standalone.js 와 같다: 본문 안 스크립트가 Armatura 를 바로 부를 수 있다
    head_end = text.find("</head>")
    style = text.find("<style", 0, head_end if head_end >= 0 else None)
    at = style if style >= 0 else head_end
    if at < 0:
        raise SystemExit(f"components/{name}/preview.html 에 </head> 가 없다")
    return text[:at] + ARMATURA_HEAD + text[at:]


def sample_themes(root=ROOT):
    """themes/themes.json 의 견본 테마. 각 테마 CSS(themes/<id>.css)가 있는 것만 싣는다. 주소는 놀이터 쪽 기준이다."""
    src = root / "themes" / "themes.json"
    if not src.exists():
        return []
    out = []
    for it in json.loads(src.read_text()).get("items", []):
        css = root / "themes" / f"{it['id']}.css"
        if css.exists():
            out.append({"id": it["id"], "name": it["name"], "summary": it.get("summary", ""), "href": site_path(f"themes/{it['id']}.css")})
    return out


def build(templates, comps, docs, comp_dir, group_ko):
    """templates·comps 는 build.py folder_entries 의 항목, docs 는 상세 절 데이터(예시 묶음 코드)다."""
    tpl = []
    for t in templates:
        preview = (comp_dir / t["name"] / "preview.html").read_text()
        tpl.append({"name": t["name"], "label": t.get("label", t["name"]), "category": t["category"], "summary": t["summary"],
                    "code": template_code(t["name"], preview, comp_dir)})
    examples = []
    for c in comps:
        for e in docs.get(c["name"], {}).get("examples", []):
            # 그림만 보이는 묶음(data-example-figure: 열린 대화상자를 멈춘 채 그린 것)은 따라 쓸 코드가 없어 놀이터에 넣지 않는다
            if e.get("figure"):
                continue
            examples.append({"component": c["name"], "group": group_ko.get(c["group"], c["group"]), "name": e["name"],
                             "title": e["title"], "source": e["source"]})
    return {"assets": ASSETS, "themes": sample_themes(), "templates": tpl, "examples": examples}
