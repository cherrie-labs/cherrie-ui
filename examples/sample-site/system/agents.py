"""문서 사이트 쪽마다 짝을 이루는 에이전트용 마크다운(agents/**/*.md)과 llms.txt 를 만든다. build.py 가 data.js 를 쓴 뒤 부른다.

사람은 문서 사이트 쪽 주소(component.html?name=Button 같은)를 에이전트에게 주며 「이 컴포넌트로 만들어 달라」고 한다.
에이전트는 그 주소를 아래 규칙(ADDRESS_RULES)으로 짝 문서 주소로 바꿔 읽고 그대로 구현한다. 짝 문서는 공개 주소 하나만 받은
에이전트(저장소를 내려받지 못하는 앱 포함)가 다른 파일을 열지 않고도 일할 수 있게, 불러올 파일 · 마크업 · 규칙 · 확인 방법을 한 파일에 담는다.

손으로 쓴 사본을 두지 않는다. 내용은 모두 원천에서 옮긴다:
- 컴포넌트·템플릿: components/<이름>/README.md(절 이름 그대로), 예시 묶음 코드와 키 표·색 대비·관련 부품은 component_doc.py 의 상세 데이터,
  쓰는 CSS·스크립트·아이콘은 dist/components.json, 템플릿 전체 마크업은 preview.html.
- 기초: docs/foundations/<쪽>.md 와 tokens.json(data.js 의 토큰 값, 검색 색인이 정한 토큰 → 기초 쪽 짝).
- 안내: USING.md · docs/extending.md · docs/principles.md · patterns.md · copy.md.
- 샘플 사이트: examples/sample-site/<폴더>/README.md 와 samples.py 가 읽은 쪽 목록.

저장소를 고치는 사람용 글(빌드·시험·캡처 도구, CHANGELOG.md · docs/maintaining.md · docs/repository.md)은 옮기지 않는다.
원천 마크다운은 rebase_md 가 public_scope.clean_md 로 걷어 낸 뒤 옮긴다.
- 테마: themes/themes.json · themes/README.md.

원천 마크다운의 상대 링크는 공개 주소로 바꾼다. 짝 문서가 있는 원천(컴포넌트 README, 기초 글, 문서 사이트 쪽)은 짝 문서 주소로 바꾼다.
짝 문서끼리는 절대 주소(https://cherrie-labs.github.io/cherrie-ui/…)로 잇는다 — 파일 하나만 받아 읽어도 링크가 산다.
쪽 HTML 의 <head> 에 둘 <link rel="alternate" type="text/markdown"> 목록(head_links)도 여기서 정한다. shell.py 가 쓴다.
"""
import json
import os
import re
from pathlib import Path
import sys
from urllib.parse import parse_qs, urlsplit

from public_scope import clean_md, strip_dev_attrs

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "scripts"))
from versioning import DEV_LINE, RELEASES, REPO, read_version  # noqa: E402
from tokens_lib import prefix_vars  # noqa: E402  tokens.json 의 var(--이름)을 CSS 에 나가는 var(--cherrie-이름)으로 적는다
import react_doc  # noqa: E402  부품마다 「React로 쓰기」 절
import parts  # noqa: E402  묶음 주소 규칙(scripts/parts.py). 문서 사이트의 assets/parts-url.js 와 같은 규칙이다

MINOR = read_version(ROOT)  # VERSION 파일의 주·부 판(0.1)
SYS = "examples/sample-site/system"
# 저장소 이름이 바뀌면 scripts/versioning.py 의 REPO 한 줄만 고친다. 공개 주소(Pages) · 저장소 주소 · jsDelivr 주소가 모두 여기서 나온다
OWNER, REPO_NAME = REPO.split("/")
PUBLIC = f"https://{OWNER}.github.io/{REPO_NAME}/"
REPO_URL = f"https://github.com/{REPO}"
AGENTS = "agents"
SITE = PUBLIC + SYS + "/"
TEMPLATE_PREFIX = "Template"
# 폴더 주소는 GitHub Pages 가 목록을 보여 주지 않아(index.html 이 없으면 404) 저장소 폴더 보기로 잇는다
REPO_TREE = f"{REPO_URL}/tree/main/"

# 문서 사이트 주소 → 짝 문서 주소 규칙. llms.txt · 루트 AGENTS.md · skills/cherrie/SKILL.md 의 표가 이 목록에서 만들어진다
ADDRESS_RULES = [
    ("`…/system/component.html?name=<이름>` (컴포넌트)", "`…/system/agents/components/<이름>.md`"),
    ("`…/system/component.html?name=Template<이름>` (템플릿)", "`…/system/agents/templates/<이름>.md` (앞의 `Template`을 뗀다)"),
    ("`…/system/templates.html#preview=Template<이름>` (템플릿 보기 창)", "`…/system/agents/templates/<이름>.md` (앞의 `Template`을 뗀다)"),
    (f"`{PUBLIC}components/<이름>/preview.html` (미리보기만 연 창)",
     "`…/system/agents/components/<이름>.md`. 이름이 `Template`으로 시작하면 그 말을 뗀 `…/system/agents/templates/<이름>.md`"),
    ("`…/system/foundations-<쪽>.html` (기초)", "`…/system/agents/foundations/<쪽>.md`"),
    ("`…/system/samples.html?site=<폴더>` (샘플 사이트 설명)", "`…/system/agents/samples/<폴더>.md`"),
    (f"`{PUBLIC}examples/sample-site/<폴더>/<쪽>.html` (샘플 사이트의 쪽)", "`…/system/agents/samples/<폴더>.md`"),
    ("`…/system/component.html` (이름 없음)", "`…/system/agents/components.md`"),
    ("`…/system/theme-preview.html` (테마 쪽 안의 견본 화면)", "`…/system/agents/themes.md`"),
    ("`…/system/<쪽>.html` (위에 없는 쪽)", "`…/system/agents/<쪽>.md`"),
    (f"`{PUBLIC}` · `{PUBLIC}examples/sample-site/` · `…/system/` (첫 화면)", "`…/system/agents/index.md`"),
]
ADDRESS_NOTE = (f"`…/system/`은 `{SITE}`이다. "
                "`file://`로 받은 저장소 안 주소도 같은 규칙으로 바꾸고, 그 저장소의 `examples/sample-site/system/agents/` 파일을 연다. "
                "`#preview=`는 그 값(템플릿 이름)만 쓰고 뒤의 `&width=`·`&theme=`는 뗀다. "
                "그 밖의 `#…` 절 주소와 `scenario`·`theme`·`example` 같은 다른 쿼리는 떼고 연다.")

# README 절 이름 → 짝 문서의 자리. 묶음 안 차례는 README 차례다. 어느 묶음에도 없는 절은 「그 밖의 README 절」 자리에 이름 그대로 둔다
WHEN = ("푸는 문제", "언제 쓰나")
MARKUP = ("마크업",)
ORDER_TPL = ("화면 순서", "화면 순서 (위에서 아래로)")
PARTS_TPL = ("쓰는 부품", "쓰는 컴포넌트")
CONSUMER = ("소비자가 주는 것",)
KEEP_TPL = ("바꿔 쓸 때 지킬 것",)
DO = ("해야 할 것",)
DONT = ("하지 말 것",)
NARROW = ("좁은 폭", "좁은 폭·손가락 화면", "좁은 폭과 넘침", "반응형")
A11Y = ("접근성", "접근성과 움직임")
BEHAVIOR = ("행동", "움직임")

LINK = re.compile(r"(!?\[[^\]]*\]\()([^)\s]+)(\))")
KEEP_URL = re.compile(r"^(?:[a-z][a-z0-9+.-]*:|//|#)", re.I)
URL_ATTR = re.compile(r'(\s(?:src|href)=")([^"]*)(")')
STANDALONE = re.compile(r'<script src="\.\./standalone\.js"></script>\s*')
CARD_LINE = re.compile(r"^<!-- @dsCard[^\n]*-->\n")
COMMENT_LINE = re.compile(r"^\s*<!--.*-->\s*$")


# ── 주소 ──

def pub(repo_rel):
    return PUBLIC + repo_rel


def pinned(repo_rel, tag=f"v{MINOR}.<N>"):
    """판을 고정한 jsDelivr 주소. 태그(v<주>.<부>.<N>)는 PR 이 병합될 때마다 .github/workflows/release.yml 이 단다"""
    return f"https://cdn.jsdelivr.net/gh/{REPO}@{tag}/{repo_rel}"


# 「불러올 파일」 머리 설명. 공개 주소는 main 을 따라 바뀌고, 판 고정 주소는 태그 하나에 묶인다
LOAD_NOTE = [
    "전체 파일은 시험하거나 여러 부품을 넓게 쓸 때 부른다. 공개 주소는 저장소 `main`을 내보내므로 PR이 병합될 때마다 바뀐다. "
    "제품에는 판을 고정한 주소를 부르거나 그 판의 파일을 내려받는다.",
    "",
    f"판은 `v{MINOR}.<N>` 꼴이고, PR이 병합될 때마다 N이 하나씩 오른다. 판 목록과 판마다 바뀐 내용은 <{RELEASES}>에 있다. "
    "판 고정 주소의 `<N>`에 고른 판 번호를 넣는다. "
    f"내려받으려면 `curl -fsSLO {RELEASES}/download/v{MINOR}.<N>/cherrie.min.css`(스크립트는 `cherrie.min.js`, 주석이 있는 원본은 `.min`을 뺀 이름)로 그 판의 릴리스 파일을 받는다. "
    f"릴리스 파일은 첫 줄에 판 머리(`/* Cherrie @v{MINOR}.<N> …`)가 찍혀 있다.",
]
# CLI(npm 패키지 cherrie 의 bin). 받은 판·부품은 cherrie/cherrie.json 에 남는다
INSTALL = "npx @cherrie-labs/ui"
INSTALL_NOTE = ("CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, "
                "받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. "
                "두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. "
                "화면은 `<link rel=\"stylesheet\" href=\"cherrie/cherrie.css\">`와 `<script src=\"cherrie/cherrie.js\" defer></script>`로 부른다(경로는 제품에 맞춘다). "
                "부품 짝 문서는 `npx @cherrie-labs/ui docs <부품>`으로도 읽는다.")
# React 앱이 받는 길. 부품마다의 부위와 prop 은 짝 문서 「React로 쓰기」가 적는다(react_doc.py)
REACT_NOTE = ("React 앱은 `npm i @cherrie-labs/ui` 뒤 진입 파일에서 `import \"@cherrie-labs/ui/css\";`로 CSS를 한 번 불러오고 `@cherrie-labs/ui/react`의 부품을 쓴다(React 18 이상). "
              "이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.")
# 부품 여럿을 한 묶음으로 합치는 규칙. scripts/parts.py 머리 설명 1~4를 에이전트가 손으로 따라 할 수 있게 줄인 글이다
PARTS_MERGE = ("부품을 여럿 쓰면 부품마다 줄을 따로 넣지 않고 한 묶음으로 합친다. 각 부품 짝 문서의 묶음 주소에서 쉼표로 가른 `gh/…` 항목을 모아 같은 항목은 한 번만 두고, "
               "CSS 는 `tokens.min.css`를 맨 앞에 두고 나머지 `css/…`를 파일 이름 차례로, "
               "JS 는 `js/00-core.min.js`, `icons/…`(이름 차례), `js/01-icons.min.js`, 나머지 `js/…`(파일 이름 차례) 순으로 잇는다. "
               "한 주소가 8,000자를 넘으면 차례를 지킨 채 두 주소로 나눠 `<link>`·`<script>`를 한 줄씩 더 둔다. "
               "CSS 와 JS 를 한 주소에 섞지 않는다(jsDelivr 가 400 을 돌려준다).")
# 묶음에 드는 아이콘의 한계와 더하는 길. 부품의 아이콘은 그 부품 미리보기에 나온 것뿐이다
PARTS_ICONS = ("묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon=\"<이름>\"`)을 쓰면 "
               "CLI에는 `npx @cherrie-labs/ui add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). "
               "더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Cherrie: 없는 아이콘 <이름>`)만 찍힌다. "
               "저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, "
               "문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.")


def parts_pinned(names):
    """판 자리(<N>)를 둔 묶음 주소. 판 번호 자리 글자 수가 달라도 jsDelivr 상한(8,192자 안팎) 안에 든다(parts.json limit 8000)"""
    u = parts.urls(names, PARTS_DATA, f"v{MINOR}.0")
    swap = lambda x: x.replace(f"@v{MINOR}.0/", f"@v{MINOR}.<N>/")
    return {**u, "css": [swap(x) for x in u["css"]], "js": [swap(x) for x in u["js"]]}


def kb(n):
    return f"{n / 1024:.1f}KB"


PARTS_DATA = parts.load()


def pair_url(md_rel):
    """짝 문서(system 폴더 기준 상대 경로) → 공개 절대 주소"""
    return SITE + md_rel


def page_md(key):
    return f"{AGENTS}/foundations/{key[len('foundations-'):]}.md" if key.startswith("foundations-") else f"{AGENTS}/{key}.md"


def template_label(name):
    return name[len(TEMPLATE_PREFIX):] if name.startswith(TEMPLATE_PREFIX) and len(name) > len(TEMPLATE_PREFIX) else name


def html_title(file):
    m = re.search(r"<title>([^<]+)</title>", (HERE / file).read_text())
    return m.group(1).split(" — ")[0].strip() if m else file


def pages(data):
    """문서 사이트의 쪽 전부: 탐색의 쪽(있는 것) + 컴포넌트 상세 + 템플릿 상세 + 샘플 사이트 설명. 쪽 하나에 짝 문서 하나다"""
    out = []
    for g in data["nav"]["groups"]:
        for i in g["items"]:
            if i["exists"]:
                out.append({"kind": "page", "key": i["key"], "html": i["href"], "md": page_md(i["key"]),
                            "title": html_title(i["href"]), "group": g["id"]})
    for c in data["components"]:
        out.append({"kind": "component", "key": c["name"], "html": f"component.html?name={c['name']}",
                    "md": f"{AGENTS}/components/{c['name']}.md", "title": c["name"], "summary": c.get("summary", "")})
    for t in data["templates"]:
        label = template_label(t["name"])
        out.append({"kind": "template", "key": t["name"], "html": f"component.html?name={t['name']}",
                    "md": f"{AGENTS}/templates/{label}.md", "title": label, "summary": t.get("summary", "")})
    for s in data["samples"]:
        out.append({"kind": "sample", "key": s["dir"], "html": f"samples.html?site={s['dir']}",
                    "md": f"{AGENTS}/samples/{s['dir']}.md", "title": s["name"], "summary": s.get("desc", "")})
    mds = [p["md"] for p in out]
    if len(mds) != len(set(mds)):
        raise SystemExit("agents.py: 짝 문서 경로가 겹친다: " + ", ".join(sorted({m for m in mds if mds.count(m) > 1})))
    return out


class Index:
    """문서 사이트 주소 · 저장소 파일 → 짝 문서"""

    def __init__(self, plist):
        self.by_html = {p["html"]: p for p in plist}
        self.by_file = {}
        for p in plist:
            if p["kind"] in ("component", "template"):
                self.by_file[f"components/{p['key']}/README.md"] = p
            elif p["kind"] == "sample":
                self.by_file[f"examples/sample-site/{p['key']}/README.md"] = p
            elif p["key"].startswith("foundations-"):
                self.by_file[f"docs/foundations/{p['key'][len('foundations-'):]}.md"] = p
        for file, key in (("USING.md", "getting-started"), ("docs/principles.md", "principles"), ("patterns.md", "patterns"),
                          ("copy.md", "content"), ("docs/extending.md", "getting-started"), ("themes/README.md", "themes"),
                          ("docs/headless.md", "headless"), ("docs/tailwind.md", "tailwind")):
            if f"{key}.html" in self.by_html:
                self.by_file[file] = self.by_html[f"{key}.html"]

    def site(self, url):
        """문서 사이트 쪽 주소(system 기준) → 짝 문서 항목. 모르는 쪽이면 None"""
        parts = urlsplit(url)
        q = parse_qs(parts.query)
        path = parts.path or "index.html"
        if path == "component.html" and q.get("name"):
            return self.by_html.get(f"component.html?name={q['name'][0]}")
        if path == "samples.html" and q.get("site"):
            return self.by_html.get(f"samples.html?site={q['site'][0]}")
        return self.by_html.get(path)

    def link(self, name):
        p = self.by_html.get(f"component.html?name={name}")
        return f"[{p['title']}]({pair_url(p['md'])})" if p else f"`{name}`"


def abs_link(url, src_dir, index):
    """원천 마크다운의 상대 링크 → 공개 절대 주소. 짝 문서가 있는 대상이면 짝 문서 주소"""
    if not url or KEEP_URL.match(url):
        return url
    path, _, anchor = url.partition("#")
    path, _, query = path.partition("?")
    target = os.path.normpath(os.path.join(src_dir, path)).replace(os.sep, "/") if path else src_dir
    if target.startswith(SYS + "/") and target.endswith(".html"):
        p = index.site(target[len(SYS) + 1:] + (f"?{query}" if query else ""))
        if p:
            return pair_url(p["md"])
    if target in index.by_file:
        return pair_url(index.by_file[target]["md"])
    return pub(target) + (f"?{query}" if query else "") + (f"#{anchor}" if anchor else "")


def rebase_md(text, src_dir, index):
    """코드 울타리 밖 마크다운 링크만 바꾼다. 울타리 안 글은 따라 쓸 코드라 그대로 둔다.
    저장소 개발용 글(빌드·시험·캡처 도구, 저장소에 들이는 절차)은 먼저 걷어 낸다(public_scope.py)"""
    out, fence = [], False
    for line in clean_md(text).split("\n"):
        if line.lstrip().startswith("```"):
            fence = not fence
        elif not fence:
            # 줄 안 코드(`…`) 속 링크 꼴은 글의 예시라 그대로 둔다
            spans = [m.span() for m in re.finditer(r"`[^`\n]*`", line)]
            line = LINK.sub(lambda m: m.group(0) if any(a <= m.start() < b for a, b in spans)
                            else m.group(1) + abs_link(m.group(2), src_dir, index) + m.group(3), line)
        out.append(line)
    return "\n".join(out)


def rebase_html(html, folder):
    """components/<이름>/ 기준 상대 주소(src·href)를 공개 절대 주소로 바꾼다"""
    def sub(m):
        url = m.group(2)
        if not url or KEEP_URL.match(url) or url.startswith("${"):
            return m.group(0)
        path, sep, rest = url.partition("?") if "?" in url else url.partition("#")
        target = os.path.normpath(os.path.join(folder, path)).replace(os.sep, "/")
        return f"{m.group(1)}{pub(target)}{sep}{rest}{m.group(3)}"
    return URL_ATTR.sub(sub, html)


# ── 원천 읽기 ──

def split_sections(text):
    """README → (머리글, [(절 이름, 본문)]). 울타리 안 「## 」는 절이 아니다"""
    intro, secs, cur, fence = [], [], None, False
    for line in text.split("\n"):
        if line.lstrip().startswith("```"):
            fence = not fence
        if not fence and line.startswith("## "):
            cur = [line[3:].strip(), []]
            secs.append(cur)
            continue
        (cur[1] if cur else intro).append(line)
    return "\n".join(intro).strip(), [(n, "\n".join(b).strip()) for n, b in secs]


def intro_rest(intro):
    """머리글에서 첫 문단(요약, 쪽 머리 설명과 같다)과 제목·주석 줄을 뺀 나머지"""
    lines = [l for l in intro.split("\n") if not l.startswith("# ") and not COMMENT_LINE.match(l)]
    paras = "\n".join(lines).strip().split("\n\n")
    return "\n\n".join(paras[1:]).strip()


def strip_title(md):
    """원천 글의 맨 앞 「# 제목」 줄과 첫 문단(쪽 설명)을 떼어 (첫 문단, 나머지)"""
    body = re.sub(r"\A# [^\n]*\n+", "", md.strip())
    first, _, rest = body.partition("\n\n")
    return first.strip(), rest.strip()


def font_links():
    """USING.md 「3. 프로젝트에 넣는다」가 적은 글꼴 링크 두 개(Pretendard, IBM Plex Mono)"""
    text = (ROOT / "USING.md").read_text()
    pre = re.search(r"https://cdn\.jsdelivr\.net/npm/pretendard[^\s`]+", text)
    mono = re.search(r"https://fonts\.googleapis\.com/css2\?family=IBM\+Plex\+Mono[^\s`]+", text)
    if not pre or not mono:
        raise SystemExit("agents.py: USING.md 에서 글꼴 링크 두 개(Pretendard npm 경로, IBM Plex Mono)를 찾지 못했다")
    return pre.group(0), mono.group(0)


# ── 공통 절 ──

class Common:
    def __init__(self, data, index):
        self.data, self.index = data, index
        self.fonts = font_links()
        # 컴포넌트 폴더마다 「React로 쓰기」 자료(src/react/index.d.ts + src/partmap). 이어진 React 부품이 없는 폴더는 그 절을 싣지 않는다
        self.react = react_doc.build()
        self.levels = [l["id"] for l in (data.get("density") or {}).get("levels", [])]
        self.themes = [t for t in data.get("sampleThemes", []) if t.get("file")]
        self.groups = {g["id"]: g["label"] for g in data["componentGroups"]}
        self.categories = {c["id"]: c["label"] for c in data["templateCategories"]}
        self.dist = json.loads((ROOT / "dist" / "components.json").read_text())
        self.icons = sorted(json.loads(re.search(r"const ICONS = (\{.*?\});\n", (ROOT / "src/js/01-icons.js").read_text(), re.S).group(1)))

    def foundation(self, key):
        p = self.index.by_html.get(f"{key}.html")
        return f"[{p['title']}]({pair_url(p['md'])})" if p else f"`{key}.html`"

    def load(self, name=None, density=None, template=False):
        pre, mono = self.fonts
        rows = [
            "| 무엇 | 공개 주소(시험용) | 판 고정 주소(제품용) | 원본 저장소 안 경로 |",
            "| --- | --- | --- | --- |",
            f"| CSS(토큰 포함) | {pub('dist/cherrie.css')} | {pinned('dist/cherrie.css')} | `dist/cherrie.css` |",
            f"| 스크립트 | {pub('dist/cherrie.js')} | {pinned('dist/cherrie.js')} | `dist/cherrie.js` |",
            f"| CSS 압축판(토큰 포함, 주석·빈칸 없음) | {pub('dist/cherrie.min.css')} | {pinned('dist/cherrie.min.css')} | `dist/cherrie.min.css` |",
            f"| 스크립트 압축판 | {pub('dist/cherrie.min.js')} | {pinned('dist/cherrie.min.js')} | `dist/cherrie.min.js` |",
            f"| 본문 글꼴 Pretendard | {pre} | 왼쪽과 같다 | 없음(CDN) |",
            f"| 코드 글꼴 IBM Plex Mono | {mono} | 왼쪽과 같다 | 없음(CDN) |",
        ]
        out = ["## 불러올 파일", ""] + self.parts_lines(name, template) + LOAD_NOTE + [""]
        out += rows + [""]
        if not template:
            out += ["```html", "<!doctype html>", f'<html lang="ko" data-theme="light" data-density="{density or "regular"}">', "<head>",
                    '<meta charset="utf-8">', '<meta name="viewport" content="width=device-width, initial-scale=1">',
                    f'<link rel="stylesheet" href="{pre}">', f'<link rel="stylesheet" href="{mono}">',
                    '<link rel="stylesheet" href="cherrie/cherrie.css">', "</head>", '<body class="cherrie-root">',
                    '  <main class="cherrie-page">', '    <header class="cherrie-page-header">',
                    '      <div class="cherrie-page-header__row">', '        <h1 class="cherrie-page-header__title">쪽 제목</h1>',
                    '        <div class="cherrie-page-header__actions"><!-- 쪽 동작 단추(있으면) --></div>', "      </div>",
                    '      <p class="cherrie-page-header__desc">쪽 설명 한 줄</p>', "    </header>",
                    "    <!-- 아래 「마크업」을 여기에 둔다. 절이 여럿이면 Section, 입력 칸 묶음은 FormLayout 으로 묶는다 -->",
                    "  </main>", '  <script src="cherrie/cherrie.js" defer></script>', "</body>", "</html>", "```", "",
                    f"한 쪽 화면은 쪽 틀 `cherrie-page`(쪽 머리 `cherrie-page-header`)에 담는다. 쪽 틀과 절의 마크업은 {self.index.link('Page')}·{self.index.link('Section')} README 「마크업」 첫 코드 그대로다:", ""]
            for part in ("Page", "Section"):
                code = readme_first_code(part)
                if code:
                    out += [f"`{part}`:", "", "```html", code, "```", ""]
        theme_names = " · ".join(f"`{t['id']}`({t['name']})" for t in self.themes)
        roles = (self.data.get("density") or {}).get("roles", [])
        layout = [c["name"] for c in self.data["components"] if c["group"] == "Layout"]
        out += [f"- `class=\"cherrie-root\"`를 앱 바깥 요소에 단다. `data-theme`은 `light`·`dark`이고, 없으면 시스템 설정을 따른다.",
                f"- `data-density`는 {' · '.join(f'`{l}`' for l in self.levels)}다. 사이트 하나에 밀도 하나다({self.foundation('foundations-space')}).",
                f"- 견본 테마({theme_names})를 쓰려면 Cherrie CSS 뒤에 `{pub('themes/<id>.css')}`를 더 불러온다({self.index.link_page('themes')})."]
        if name and name in self.dist:
            d = self.dist[name]
            out.append(f"- 묶음 주소에 든 원천 파일. CSS 조각: {', '.join(f'`{x}`' for x in d.get('css', [])) or '없음'}. "
                       f"전용 스크립트: {', '.join(f'`{x}`' for x in d.get('js', [])) or '없음'}. "
                       f"아이콘: {', '.join(f'`{x}`' for x in d.get('icons', [])) or '없음'}.")
        out += [f"- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 {self.index.link_page('tokens')}에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.",
                f"- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 {len(roles)}개다: {' · '.join(f'`{r['name']}`' for r in roles)}. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다({self.foundation('foundations-space')}).",
                f"- 배치 분류 부품: {', '.join(self.index.link(c) for c in layout)}. 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.",
                f"- 아이콘(`<i class=\"cherrie-icon\" data-icon=\"<이름>\"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `@cherrie-labs/ui/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 {len(self.icons)}개: {' · '.join(f'`{n}`' for n in self.icons)}."]
        return out

    def parts_lines(self, name, template):
        """「불러올 파일」 첫 묶음: 이 부품(템플릿)만 담은 묶음 주소 두 줄. 이름이 없는 쪽은 받는 법만 적는다"""
        full = PARTS_DATA["size"]
        whole = f"전체 압축판은 CSS {kb(full[PARTS_DATA['full']['css']])} · JS {kb(full[PARTS_DATA['full']['js']])}"
        if not (name and name in PARTS_DATA["components"]):
            return [f"쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.", "",
                    "```bash", f"{INSTALL} add <부품 이름…>", "```", "", INSTALL_NOTE, "", REACT_NOTE, "",
                    f"파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 부품 짝 문서마다 「불러올 파일」에 그 부품만 담은 `<link>`·`<script>` 두 줄이 있다. {PARTS_MERGE} "
                    f"문서 사이트 {self.index.link_page('getting-started')}의 「쓰는 부품만 불러오기」 칸이 같은 규칙으로 주소를 만든다. "
                    f"부품마다 쓰는 파일 목록은 <{pub('dist/parts.json')}>의 `components`다. {whole}(brotli)이다.", "",
                    PARTS_ICONS, ""]
        u = parts_pinned([name])
        r = parts.resolve([name], PARTS_DATA)
        what = "템플릿" if template else "부품"
        icons = sum(1 for p in r["js"] if p.startswith("icons/"))
        return [f"쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.", "",
                "```bash", f"{INSTALL} add {name}", "```", "", INSTALL_NOTE, "", REACT_NOTE, "",
                f"파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 {what}이 쓰는 CSS 파일 {len(r['css'])}개(토큰 포함)와 스크립트 {len(r['js']) - icons}개 · 아이콘 {icons}개를 "
                f"jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 {kb(u['br']['css'])} · JS 약 {kb(u['br']['js'])}다({whole}). "
                f"`<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <{RELEASES}>에 있다.", "",
                "```html", *parts.html(u), "```", "",
                f"이 묶음에 든 아이콘: {', '.join(f'`{p[6:-7]}`' for p in r['js'] if p.startswith('icons/')) or '없음'}. {PARTS_ICONS}", "",
                PARTS_MERGE, ""]

    def check(self, extra=()):
        out = ["## 끝나면 확인할 것", "",
               "1. 콘솔 오류가 0개인지 본다.",
               "2. 아이콘 자리가 모두 그려졌는지 본다. 콘솔에서 `document.querySelectorAll('i.cherrie-icon[data-icon]').length`가 `0`이면 Cherrie 스크립트가 모두 svg 로 바꿨다. "
               "0이 아니거나 콘솔에 경고 `Cherrie: 없는 아이콘 <이름>`이 있으면, 묶음 주소에 그 아이콘(`icons/<이름>.min.js`)이 빠진 것이다. 「불러올 파일」의 아이콘 더하기대로 더한다.",
               "3. `<html data-theme>`을 `light`와 `dark`로 바꿔 한 번씩 연다. 글자가 바탕에 묻히지 않는지 본다.",
               "4. 색을 Cherrie 토큰(`var(--cherrie-text)` 같은)으로만 칠했는지 본다. 토큰끼리의 대비는 원본 검사 `scripts/check_contrast.py`(글자 4.5:1, 선·큰 글자 3:1)를 통과한 값이다. "
               "제품이 새 색을 더했으면 그 글자·바탕 쌍을 같은 기준으로 잰다.",
               "5. 창 폭을 390px로 줄여 연다. 콘솔에서 `document.documentElement.scrollWidth <= innerWidth`가 `true`여야 가로 넘침이 없다. "
               "이 문서의 「좁은 폭」 절대로 배치가 바뀌는지 본다.",
               "6. 키보드 Tab 으로 조작 요소를 모두 지나가 본다. 포커스 윤곽(2px `focus-ring`)이 보이고, 글자 없는 단추에는 `aria-label`이 있어야 한다.",
               "7. 간격 규칙을 검사한다. 검사기는 `tokens.json`을 한 폴더 위에서 읽는다:",
               "",
               "   ```sh",
               "   mkdir -p .cherrie-check/scripts",
               f"   curl -fsSL -o .cherrie-check/scripts/check_spacing.py {pub('scripts/check_spacing.py')}",
               f"   curl -fsSL -o .cherrie-check/tokens.json {pub('tokens.json')}",
               "   python3 .cherrie-check/scripts/check_spacing.py --root <화면 폴더> --verbose",
               "   ```",
               "",
               "   나온 경고(원시 간격 `padding: 13px`, `data-density` 없음 등)를 고친다."]
        for i, line in enumerate(extra, start=8):
            out.append(f"{i}. {line}")
        out += ["", "브라우저나 웹을 쓸 수 없어 위 번호 가운데 돌리지 못한 것이 있으면, 그 대신 글로 대조한다. 쓴 `cherrie-` 클래스가 모두 이 문서나 관련 짝 문서에 나오는지, "
                "`style`과 `<style>`의 색·간격이 모두 `var(--…)`인지, 글자 없는 단추에 `aria-label`이 있는지 본다. 돌리지 못한 확인은 결과 보고에 적는다."]
        return out


def link_page(self, key):
    p = self.by_html.get(f"{key}.html")
    return f"[{p['title']}]({pair_url(p['md'])})" if p else f"`{key}.html`"


Index.link_page = link_page


def meta_block(p, sources):
    out = [f"- 사람이 보는 쪽: <{SITE}{p['html']}>",
           f"- 원천: {', '.join(f'<{x}>' for x in sources)}",
           f"- 짝 문서 전체 목록: <{pub('llms.txt')}>"]
    return out


def section(name, body):
    return [f"## {name}", "", body.strip(), ""] if body and body.strip() else []


# ── 컴포넌트 · 템플릿 ──

def keys_table(doc):
    rows = doc.get("keys") or []
    if not rows:
        return []
    out = ["| 키 | 동작 |", "| --- | --- |"]
    for r in rows:
        out.append(f"| {' · '.join(r['keys'])} | {r['text'].replace('|', '\\|')} |")
    return out + [""]


def contrast_line(doc):
    rows = doc.get("contrast") or []
    if not rows:
        return []
    fails = [r for r in rows if r["light"] < r["need"] or r["dark"] < r["need"]]
    low = min(rows, key=lambda r: min(r["light"], r["dark"]) - r["need"])
    return [f"이 부품 CSS가 읽는 색 토큰끼리의 쌍 {len(rows)}개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). "
            f"기준 미달 {len(fails)}쌍. 여유가 가장 적은 쌍은 `{low['fg']}` / `{low['on']}`(밝음 {low['light']}:1 · 어두움 {low['dark']}:1, 기준 {low['need']}:1)이다.", ""]


def foundation_links(doc, common):
    keys = []
    for t in (doc.get("api") or {}).get("tokens", []):
        k = t.get("href", "").split(".html")[0]
        if k and k not in keys:
            keys.append(k)
    if "foundations-accessibility" not in keys:
        keys.append("foundations-accessibility")
    return [common.foundation(k) for k in keys]


def example_blocks(name, doc):
    out = []
    for e in doc.get("examples") or []:
        out += [f"### {e['title']}", ""]
        if e.get("note"):
            out += [e["note"], ""]
        if e.get("figure"):
            out += ["(열린 모양을 멈춰 그린 그림 묶음이다. 실제로 여는 코드는 위 「마크업」과 「행동」을 따른다.)", ""]
        out += ["```html", rebase_html(e["source"], f"components/{name}").rstrip(), "```", ""]
    return out


def ordered(secs, names):
    return [(n, b) for n, b in secs if n in names]


def do_dont(secs, take, common):
    """「해야 할 것」「하지 말 것」은 README에 없어도 절을 세우고, 없다는 사실과 따를 공통 규칙을 적는다"""
    out = []
    for names in (DO, DONT):
        got = take(names)
        if got:
            for n, b in got:
                out += section(n, b)
        else:
            out += [f"## {names[0]}", "", f"README에 「{names[0]}」 절이 없다. 공통 규칙은 {common.index.link_page('principles')}와 규칙 요약 <{pub('dist/AGENTS.cherrie.md')}>를 따른다.", ""]
    return out


def component_doc(p, c, common, docs):
    name = c["name"]
    readme = (ROOT / "components" / name / "README.md").read_text()
    doc = docs.get(name, {})
    intro, secs = split_sections(rebase_md(readme, f"components/{name}", common.index))
    used = set()

    def take(names):
        got = ordered(secs, names)
        used.update(n for n, _ in got)
        return got

    group = common.groups.get(c["group"], c["group"])
    out = [f"# {name}", "", f"Cherrie 컴포넌트(분류: {group}). {c.get('summary', '')}", ""]
    rest = intro_rest(intro)
    if rest:
        out += [rest, ""]
    out += meta_block(p, [f"{pub(f'components/{name}/README.md')}", f"{pub(f'components/{name}/preview.html')}"]) + [""]
    out += common.load(name=name) + [""]
    for n, b in take(WHEN):
        out += section(n, b)
    for n, b in take(MARKUP):
        out += section(n, b)
    react = common.react.get(name)
    if react:
        out += react_doc.markdown(name, react, common.index.link_page("headless"))
    ex = example_blocks(name, doc)
    if ex:
        out += ["## 예시 묶음", "",
                f"`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `{pub(f'components/{name}/preview.html')}?example=<이름>`을 연다.", ""] + ex
    for n, b in take(CONSUMER):
        out += section(n, b)
    out += do_dont(secs, take, common)
    narrow = take(NARROW)
    out += ["## 좁은 폭", ""]
    if narrow:
        for n, b in narrow:
            out += ([f"### {n}", ""] if n != "좁은 폭" else []) + [b.strip(), ""]
    else:
        out += [f"README에 좁은 폭 절이 없다. 공통 규칙은 {common.foundation('foundations-layout')}와 {common.foundation('foundations-space')}를 따른다. 390px에서 가로 넘침이 없어야 한다.", ""]
    out += ["## 접근성", ""] + keys_table(doc) + contrast_line(doc)
    for n, b in take(A11Y):
        out += [f"### {n}", "", b.strip(), ""]
    for n, b in take(BEHAVIOR):
        out += section(n, b)
    for n, b in secs:
        if n not in used:
            out += section(n, b)
    related = [r for r in doc.get("related") or [] if r != name]
    out += ["## 관련", ""]
    if related:
        out += [f"- 관련 부품(README 글에 나온 차례): {', '.join(common.index.link(r) for r in related)}"]
    out += [f"- 기초 규칙(이 부품이 읽는 토큰의 쪽): {', '.join(foundation_links(doc, common))}",
            f"- 원칙: {common.index.link_page('principles')} · 문구: {common.index.link_page('content')} · 패턴: {common.index.link_page('patterns')}", ""]
    extra = []
    if doc.get("keys"):
        extra.append("위 「접근성」 키 표의 키를 하나씩 눌러 같은 동작이 일어나는지 본다.")
    extra.append("「하지 말 것」 목록을 한 줄씩 결과와 대조한다.")
    out += common.check(extra)
    return out


def readme_first_code(name):
    """부품 README 「마크업」 절의 첫 html 코드 블록"""
    f = ROOT / "components" / name / "README.md"
    if not f.exists():
        return ""
    _, secs = split_sections(f.read_text())
    body = next((b for n, b in secs if n in MARKUP), "")
    m = re.search(r"```html\n(.*?)\n```", body, re.S)
    return m.group(1) if m else ""


def first_sentence(text):
    """항목 글의 첫 문장. 문장 끝은 마침표 뒤 빈칸이나 글 끝이다(「…마다 」의 「다」에서 끊지 않는다)"""
    m = re.match(r"(.+?\.)(?:\s|$)", text.strip())
    return (m.group(1) if m else text.strip())


def parts_dont(parts, common):
    """템플릿에 쓰인 부품마다 README 「하지 말 것」 항목의 첫 문장. 짝 문서 하나만 받은 에이전트도 부품 규칙을 지키게 한다"""
    out = ["## 쓰인 부품의 하지 말 것", "", "부품마다 README 「하지 말 것」 항목의 첫 문장이다. 전문과 예시는 그 부품의 짝 문서에 있다.", ""]
    for c in parts:
        f = ROOT / "components" / c / "README.md"
        if not f.exists():
            continue
        _, secs = split_sections(f.read_text())
        body = next((b for n, b in secs if n in DONT), "")
        items = [first_sentence(l[2:]) for l in body.split("\n") if l.startswith("- ")]
        if items:
            out += [f"### {c}", ""] + [f"- {x}" for x in items] + [""]
    return out


def template_code(name):
    """템플릿 preview.html → 그대로 저장해 열면 공개 주소의 Cherrie 로 그려지는 HTML 문서"""
    text = strip_dev_attrs(strip_agent_head(CARD_LINE.sub("", (ROOT / "components" / name / "preview.html").read_text(), count=1)))
    if not STANDALONE.search(text):
        raise SystemExit(f"agents.py: components/{name}/preview.html 에 <script src=\"../standalone.js\"></script> 가 없다")
    text = rebase_html(STANDALONE.sub("", text, count=1), f"components/{name}")
    head_end = text.find("</head>")
    style = text.find("<style", 0, head_end if head_end >= 0 else None)
    at = style if style >= 0 else head_end
    arm = (f'<link rel="stylesheet" href="{pub("dist/cherrie.css")}">\n'
           f'<script src="{pub("dist/cherrie.js")}"></script>\n')
    return text[:at] + arm + text[at:]


def template_parts(name, common, search_classes, listed=()):
    """README 「쓰는 부품」(상세 데이터의 related) 차례에 미리보기 마크업의 cherrie- 블록이 가리키는 부품을 더한다.
    배치 부품(분류 Layout)과 그 밖으로 가른다"""
    owner = {c["name"]: c["component"] for c in search_classes}
    groups = {c["name"]: c["group"] for c in common.data["components"]}
    seen = [c for c in listed if c in groups]
    for cls in re.findall(r"\bcherrie-[a-z0-9-]+(?:__[a-z0-9-]+)?(?:--[a-z0-9-]+)?", (ROOT / "components" / name / "preview.html").read_text()):
        comp = owner.get(cls) or owner.get(cls.split("--")[0]) or owner.get(cls.split("__")[0])
        if comp and comp not in seen:
            seen.append(comp)
    layout = [c for c in seen if groups.get(c) == "Layout"]
    other = [c for c in seen if groups.get(c) != "Layout"]
    return layout, other


def template_doc(p, t, common, docs, search_classes):
    name = t["name"]
    label = template_label(name)
    readme = (ROOT / "components" / name / "README.md").read_text()
    doc = docs.get(name, {})
    intro, secs = split_sections(rebase_md(readme, f"components/{name}", common.index))
    used = set()

    def take(names):
        got = ordered(secs, names)
        used.update(n for n, _ in got)
        return got

    cat = common.categories.get(t["category"], t["category"])
    out = [f"# {label}", "", f"Cherrie 템플릿(화면 견본, 분류: {cat}, 밀도: `{t['density']}`). {t.get('summary', '')}", ""]
    rest = intro_rest(intro)
    if rest:
        out += [rest, ""]
    out += meta_block(p, [f"{pub(f'components/{name}/README.md')}", f"{pub(f'components/{name}/preview.html')}"]) + [""]
    layout, other = template_parts(name, common, search_classes, doc.get("related") or [])
    out += ["## 이 템플릿 스타일로 만들기", "",
            "1. 아래 「전체 마크업」을 새 HTML 파일로 저장한다. Cherrie 두 줄(`cherrie.css`·`cherrie.js`)은 공개 주소로 넣어 두었다.",
            "2. 제품이면 두 줄을 「불러올 파일」의 이 템플릿 묶음 주소 두 줄(판 고정)로 바꾼다. 부품을 더 쓰면 그 부품까지 합친 묶음으로 바꾼다.",
            f"3. 바깥 틀은 그대로 둔다. 이 견본의 배치 부품은 {', '.join(common.index.link(c) for c in layout) or '없음'}이다.",
            "4. 「화면 순서」의 자리마다 글과 데이터를 제품 것으로 바꿔 끼운다. 본문 글, 표·목록 행, `<script>` 안 데이터 배열이 바꿀 자리다.",
            "5. 클래스 이름, `data-*`·`aria-*` 속성 이름과 키워드 값(`data-cherrie=\"…\"`, `aria-expanded` 등), `<style>`의 배치 규칙은 바꾸지 않는다. 사람이 읽는 속성 값(`aria-label`, 오류 문구 `data-error-*`)은 제품 글로 바꾼다. 새 자리가 필요하면 아래 부품의 짝 문서에서 마크업을 옮긴다.",
            f"6. 쓰인 부품: {', '.join(common.index.link(c) for c in other) or '없음'}. 부품마다 짝 문서의 「하지 말 것」을 지킨다.",
            "7. 「바꿔 쓸 때 지킬 것」과 「하지 말 것」을 지킨다.",
            "8. 「끝나면 확인할 것」을 돈다.", ""]
    out += common.load(name=name, density=t["density"], template=True) + [""]
    for n, b in take(WHEN) + take(ORDER_TPL):
        out += section(n, b)
    for n, b in take(PARTS_TPL):
        out += section(n, b)
    for n, b in take(BEHAVIOR) + take(KEEP_TPL) + take(CONSUMER):
        out += section(n, b)
    out += do_dont(secs, take, common)
    narrow = take(NARROW)
    out += ["## 좁은 폭", ""]
    if narrow:
        for n, b in narrow:
            out += ([f"### {n}", ""] if n != "좁은 폭" else []) + [b.strip(), ""]
    else:
        out += [f"README에 좁은 폭 절이 없다. 공통 규칙은 {common.foundation('foundations-layout')}를 따른다.", ""]
    out += ["## 접근성", ""] + keys_table(doc)
    for n, b in take(A11Y):
        out += [f"### {n}", "", b.strip(), ""]
    out += [f"부품마다의 키와 낭독 규칙은 각 부품 짝 문서의 「접근성」에 있다. 공통 규칙은 {common.foundation('foundations-accessibility')}.", ""]
    for n, b in secs:
        if n not in used and n not in MARKUP:
            out += section(n, b)
    out += parts_dont(layout + other, common)
    out += ["## 전체 마크업", "",
            f"`components/{name}/preview.html` 그대로다. 미리보기용 `standalone.js` 한 줄만 Cherrie 두 줄로 바꾸고, 상대 주소를 공개 주소로 바꿨다. "
            f"그려진 모양: <{pub(f'components/{name}/preview.html')}>", "",
            "```html", template_code(name).rstrip(), "```", ""]
    out += ["## 관련", "",
            f"- 쓰인 부품: {', '.join(common.index.link(c) for c in layout + other)}",
            f"- 기초 규칙: {common.foundation('foundations-layout')} · {common.foundation('foundations-space')} · {common.foundation('foundations-accessibility')}",
            f"- 다른 템플릿: {common.index.link_page('templates')} · 원칙: {common.index.link_page('principles')} · 패턴: {common.index.link_page('patterns')}", ""]
    out += common.check(["「화면 순서」의 자리가 모두 있고, 바꿔 끼운 글이 `copy.md` 문구 규칙(동사 단추, 「확인」 단추 금지)을 따르는지 본다.",
                         "넓은 폭(1440px)과 390px에서 각각 「반응형」·「좁은 폭」 절에 적힌 대로 배치가 바뀌는지 본다."])
    return out


# ── 기초 ──

def token_values(data):
    """토큰 이름 → (값 글, 쓰임). 색은 두 테마 값을 함께 적는다"""
    out = {}
    for c in data["colors"]:
        v = c["values"]
        val = v["light"]["resolved"] if not c["themed"] else f"밝음 `{v['light']['resolved']}` · 어두움 `{v['dark']['resolved']}`"
        out[c["name"]] = (val if c["themed"] else f"`{val}`", c.get("usage", ""))
    for k in ("spacing", "radius", "shadow", "size", "duration", "easing", "distance", "scale", "blur", "zIndex", "breakpoint"):
        for t in (data.get(k) or {}).get("tokens", []):
            v = t["value"]
            val = " · ".join(f"{th} `{x}`" for th, x in v.items()) if isinstance(v, dict) else f"`{prefix_vars(v)}`"
            if t.get("coarse"):
                val += f" (손가락 화면 `{prefix_vars(t['coarse'])}`)"
            out[t["name"]] = (val, t.get("usage", ""))
    for r in (data.get("density") or {}).get("roles", []):
        vals = r.get("values") or r.get("value") or {}
        val = " · ".join(f"{k} `{x}`" for k, x in vals.items()) if isinstance(vals, dict) else f"`{vals}`"
        if r.get("of"):
            val = "합: " + " + ".join(f"`{x}`" for x in r["of"])
        out.setdefault(r["name"], (val, r.get("usage", "")))
    ty = data.get("type") or {}
    for k, v in (ty.get("families") or {}).items():
        out.setdefault(f"font-{k}", (f"`{v}`", ""))
    for g in ty.get("groups") or []:
        for st in g.get("styles", []):
            val = " · ".join(f"{k} `{st[k]}`" for k in ("fontSize", "lineHeight", "fontWeight", "letterSpacing") if k in st)
            out.setdefault(f"type-{st['name']}", (val, st.get("usage", "") or g.get("name", "")))
    return out


def foundation_doc(p, common, comps_readme):
    stem = p["key"][len("foundations-"):]
    src = f"docs/foundations/{stem}.md"
    text = rebase_md((ROOT / src).read_text(), "docs/foundations", common.index)
    first, rest = strip_title(text)
    out = [f"# {p['title']}", "", f"Cherrie 기초 규칙. {first}", ""]
    out += meta_block(p, [pub(src), pub("tokens.json")]) + [""]
    out += common.load() + [""]
    out += ["## 규칙", "", f"`{src}` 그대로다.", "", rest, ""]
    vals = token_values(common.data)
    toks = [t for t in common.data["search"]["tokens"] if t["href"].split("#")[0] == p["html"]]
    if toks:
        out += ["## 토큰", "", f"이 쪽 묶음의 토큰 {len(toks)}개다. CSS 에서는 `var(--cherrie-<이름>)`으로 읽는다. 원천은 <{pub('tokens.json')}>.", "",
                "| 토큰 | 값 | 쓰임 |", "| --- | --- | --- |"]
        for t in toks:
            v, usage = vals.get(t["name"], ("", t.get("hint", "")))
            out.append(f"| `{t['name']}` | {v} | {(usage or t.get('hint', '')).replace('|', '\\|').replace(chr(10), ' ')} |")
        out.append("")
    if stem == "icons":
        names = sorted(json.loads(re.search(r"const ICONS = (\{.*?\});\n", (ROOT / "src/js/01-icons.js").read_text(), re.S).group(1)))
        out += ["## 아이콘 이름", "", f"`<i class=\"cherrie-icon\" data-icon=\"<이름>\"></i>`의 이름 {len(names)}개(`src/js/01-icons.js`):", "",
                " · ".join(f"`{n}`" for n in names), ""]
    users = [n for n, txt in comps_readme.items() if src in txt]
    others = [x for x in common.index.by_html.values() if x["kind"] == "page" and x["key"].startswith("foundations-") and x["key"] != p["key"]]
    out += ["## 관련", ""]
    if users:
        out.append(f"- README가 `{src}`를 부르는 부품: {', '.join(common.index.link(n) for n in users)}")
    out += [f"- 다른 기초 규칙: {', '.join(f'[{x['title']}]({pair_url(x['md'])})' for x in others)}",
            f"- 원칙: {common.index.link_page('principles')} · 시작하기: {common.index.link_page('getting-started')}", ""]
    out += common.check()
    return out


def tokens_doc(p, common):
    out = [f"# {p['title']}", "", "Cherrie 토큰 개요. 토큰 값과 규칙은 기초 쪽 아홉으로 나뉜다.", ""]
    out += meta_block(p, [pub("tokens.json"), pub("tokens.css")]) + [""]
    out += common.load() + [""]
    out += ["## 기초 쪽", "", "| 쪽 | 토큰 수 | 짝 문서 |", "| --- | --- | --- |"]
    for x in common.index.by_html.values():
        if x["kind"] == "page" and x["key"].startswith("foundations-"):
            n = sum(1 for t in common.data["search"]["tokens"] if t["href"].split("#")[0] == x["html"])
            out.append(f"| {x['title']} | {n} | {pair_url(x['md'])} |")
    out += ["", "토큰 이름과 값의 원천은 `tokens.json`이고, `tokens.css`는 그 파일에서 만든 CSS 변수다. 제품 CSS 는 원시 값 대신 `var(--cherrie-<이름>)`을 쓴다.", ""]
    out += common.check()
    return out


# ── 안내 · 목록 쪽 ──

def guide_doc(p, common, files, lead):
    out = [f"# {p['title']}", "", lead, ""]
    out += meta_block(p, [pub(f) for f in files]) + [""]
    for f in files:
        # 빌드가 채우는 자리의 표지 주석(<!-- states:begin --> 같은 줄)은 싣지 않는다
        text = rebase_md(re.sub(r"^<!-- [\w:-]+ -->\n", "", (ROOT / f).read_text(), flags=re.M), os.path.dirname(f), common.index)
        body = re.sub(r"\A# [^\n]*\n+", "", text.strip())
        # 원천의 ## 절을 그대로 두되, 여러 파일을 이을 때는 파일마다 절을 하나 연다
        if len(files) > 1:
            out += [f"## `{f}`", "", re.sub(r"^(#{2,5}) ", r"#\1 ", body, flags=re.M), ""]
        else:
            out += [body, ""]
    return out


def index_doc(p, common, plist):
    readme = (ROOT / "README.md").read_text()
    intro, secs = split_sections(rebase_md(readme, "", common.index))
    what = next((l for l in intro.split("\n\n") if not l.startswith("<") and l.strip()), "")
    what = re.sub(r"<!-- count:\w+ -->(\d+)<!-- /count -->", r"\1", what)
    out = [f"# Cherrie UI", "", what.strip(), ""]
    out += meta_block(p, [pub("README.md")]) + [f"- {DEV_LINE}", ""]
    out += start_order(common)
    out += ["## 문서 사이트 주소 → 짝 문서", "", "문서 사이트 쪽마다 에이전트용 짝 문서가 하나씩 있다. 받은 쪽 주소를 아래 규칙으로 바꿔 연다.", ""] + address_table() + [""]
    out += [f"전체 목록은 <{pub('llms.txt')}>에 종류별로 있다. 짝 문서는 {len(plist)}개다.", ""]
    for n, b in secs:
        if n == "쓰는 법":
            out += section(n, re.sub(r"^### ", "### ", b, flags=re.M))
    out += common.check()
    return out


def start_order(common):
    ix = common.index
    return ["## 시작 순서", "",
            f"1. 받은 쪽의 짝 문서를 연다(「문서 사이트 주소 → 짝 문서」 표). 링크를 받지 않았으면 {ix.link_page('templates')}에서 가장 가까운 화면 견본을 고른다.",
            f"2. 길을 고른다. React 앱이면 `npm i @cherrie-labs/ui` 뒤 `import \"@cherrie-labs/ui/css\";`와 `@cherrie-labs/ui/react`의 부품을 쓴다(짝 문서 「React로 쓰기」). "
            f"프레임워크 없는 HTML이면 CLI `{INSTALL} add <부품 이름…>`으로 제품 폴더 `cherrie/`에 고른 부품만 담은 `cherrie.css`·`cherrie.js`를 넣는다(짝 문서 「불러올 파일」 첫 코드). "
            "파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 「불러올 파일」의 묶음 주소를 쓰고, 부품이 여럿이면 합치기 규칙대로 한 묶음으로 합친다. "
            f"모양을 직접 정하려면 헤드리스 층만 쓴다({ix.link_page('headless')}, Tailwind는 {ix.link_page('tailwind')}). 어느 길이든 글꼴 두 줄을 넣는다.",
            f"3. 규칙 요약을 읽는다. CLI(`{INSTALL} init`·`add`)가 `cherrie/AGENTS.cherrie.md`로 함께 넣고, 공개 주소는 <{pub('dist/AGENTS.cherrie.md')}>다. 제품 `AGENTS.md`(없으면 `CLAUDE.md`)가 그 파일을 가리키게 한다.",
            f"4. 짝 문서의 「마크업」(React면 「React로 쓰기」)을 옮긴다. 쓰는 부품마다 그 부품 짝 문서의 「하지 말 것」을 지킨다. 원칙은 {ix.link_page('principles')}, 문구는 {ix.link_page('content')}.",
            "5. 짝 문서의 「끝나면 확인할 것」을 돈다.", ""]


def address_table():
    return ["| 받은 주소 | 열 짝 문서 |", "| --- | --- |"] + [f"| {a} | {b} |" for a, b in ADDRESS_RULES] + ["", ADDRESS_NOTE]


def components_doc(p, common, plist):
    out = [f"# {p['title']}", "", f"Cherrie 컴포넌트 {sum(1 for x in plist if x['kind'] == 'component')}개의 목록. 분류마다 이름 · 한 줄 설명 · 짝 문서다.", ""]
    out += meta_block(p, [pub("dist/components.json"), REPO_TREE + "components"]) + [""]
    for g in common.data["componentGroups"]:
        out += [f"## {g['label']}", "", "| 컴포넌트 | 무엇 |", "| --- | --- |"]
        for c in common.data["components"]:
            if c["group"] == g["id"]:
                out.append(f"| {common.index.link(c['name'])} | {c.get('summary', '').replace('|', '\\|')} |")
        out.append("")
    out += [f"화면 하나를 통째로 시작하려면 템플릿 목록 {common.index.link_page('templates')}에서 고른다.", ""]
    return out


def templates_doc(p, common, plist):
    out = [f"# {p['title']}", "", f"Cherrie 화면 견본(템플릿) {len(common.data['templates'])}개의 목록. 새 화면은 가장 가까운 견본의 짝 문서에서 시작한다.", ""]
    out += meta_block(p, [REPO_TREE + "components"]) + [""]
    for cat in common.data["templateCategories"]:
        out += [f"## {cat['label']}", "", "| 템플릿 | 밀도 | 무엇 |", "| --- | --- | --- |"]
        for t in common.data["templates"]:
            if t["category"] == cat["id"]:
                out.append(f"| {common.index.link(t['name'])} | `{t['density']}` | {t.get('summary', '').replace('|', '\\|')} |")
        out.append("")
    return out


def themes_doc(p, common):
    out = [f"# {p['title']}", "", "Cherrie 견본 테마. 브랜드 색 열 단계 · 글꼴 · 모서리 · 그림자만 바꾸는 덮어쓰기 CSS 다.", ""]
    out += meta_block(p, [pub("themes/themes.json"), pub("themes/README.md")]) + [""]
    out += common.load() + [""]
    out += ["## 견본 테마", "", "| id | 이름 | 무엇 | CSS(`cherrie.css` 뒤에 불러온다) |", "| --- | --- | --- | --- |"]
    for t in common.themes:
        out.append(f"| `{t['id']}` | {t['name']} | {t.get('summary', '')} | {pub(f'themes/{t['id']}.css')} |")
    items = {i["id"]: i for i in json.loads((ROOT / "themes/themes.json").read_text()).get("items", [])}
    imports = [(i, items[i["id"]].get("import")) for i in common.themes if items.get(i["id"], {}).get("import")]
    if imports:
        out += ["", "테마 글꼴은 그 테마 CSS 앞에 따로 불러온다:", ""] + [f"- `{t['id']}`: {u}" for t, u in imports]
    text = rebase_md((ROOT / "themes/README.md").read_text(), "themes", common.index)
    out += ["", "## `themes/README.md`", "", re.sub(r"^(#{2,5}) ", r"#\1 ", re.sub(r"\A# [^\n]*\n+", "", text.strip()), flags=re.M), ""]
    out += common.check()
    return out


def playground_doc(p, common):
    out = [f"# {p['title']}", "",
           "사람이 HTML 을 고치며 바로 미리 보는 쪽이다. 에이전트가 따를 규칙은 이 쪽에 없다.", "",
           *meta_block(p, [f"{SITE}playground.html"]), "",
           f"- 템플릿 코드는 {common.index.link_page('templates')}의 각 템플릿 짝 문서 「전체 마크업」에 있다.",
           f"- 부품 예시 코드는 {common.index.link_page('components')}의 각 컴포넌트 짝 문서 「예시 묶음」에 있다.",
           "- 놀이터 주소 `playground.html?template=<이름>`·`?component=<부품>&example=<묶음>`을 받았으면 그 템플릿·부품의 짝 문서를 연다.", ""]
    return out


def samples_doc(p, common):
    out = [f"# {p['title']}", "", f"Cherrie 부품으로 만든 샘플 사이트 {len(common.data['samples'])}곳. 분야와 밀도가 다르다.", ""]
    out += meta_block(p, [pub("examples/sample-site/README.md")]) + [""]
    out += ["| 사이트 | 분야 | 밀도 | 무엇 | 짝 문서 |", "| --- | --- | --- | --- | --- |"]
    for s in common.data["samples"]:
        x = common.index.by_html[f"samples.html?site={s['dir']}"]
        out.append(f"| {s['name']} | {s.get('kind', '')} | `{s.get('density', '')}` | {s.get('desc', '')} | {pair_url(x['md'])} |")
    return out + [""]


def sample_doc(p, s, common):
    d = s["dir"]
    src = f"examples/sample-site/{d}/README.md"
    text = rebase_md((ROOT / src).read_text(), f"examples/sample-site/{d}", common.index)
    out = [f"# {s['name']}", "", f"Cherrie 샘플 사이트(분야: {s.get('kind', '')}, 밀도: `{s.get('density', '')}`). {s.get('desc', '')}", ""]
    out += meta_block(p, [pub(src)]) + [""]
    out += ["## 쪽", "", "| 쪽 | 공개 주소 |", "| --- | --- |"]
    for pg in s.get("pages", []):
        out.append(f"| {pg['title']} | {pub(f'examples/sample-site/{d}/{pg['file']}')} |")
    out += ["", f"주로 쓰는 부품: {', '.join(common.index.link(c) for c in s.get('parts', []))}.", "",
            "## 이 사이트 스타일로 만들기", "",
            "1. 위 쪽 가운데 가장 가까운 쪽의 HTML 을 공개 주소에서 받아 마크업을 옮긴다.",
            f"2. 쪽 HTML 의 `../../../tokens.css`·`../../../components/bundle.css`·`bundle.js` 줄은 `cherrie.css`·`cherrie.js` 두 줄로 바꾼다(「불러올 파일」).",
            "3. 사이트 스크립트(`assets/*.js`)는 화면 데모용 데이터와 그리기다. 제품 데이터로 바꾸고, 부품 마크업과 클래스는 주로 쓰는 부품의 짝 문서를 따른다.",
            f"4. `<html data-density=\"{s.get('density', 'regular')}\">`를 그대로 둔다.", ""]
    out += common.load(density=s.get("density")) + [""]
    out += [f"## `{src}`", "", re.sub(r"^(#{2,5}) ", r"#\1 ", re.sub(r"\A# [^\n]*\n+", "", text.strip()), flags=re.M), ""]
    out += common.check()
    return out


# ── 쓰기 ──

GUIDES = {
    "getting-started": (["USING.md", "docs/extending.md"], "Cherrie 를 제품에 넣는 네 길과 절차(`USING.md`), 제품 층에서 변형·테마·부품을 더하는 법(`docs/extending.md`)이다."),
    "headless": (["docs/headless.md"], "Cherrie 헤드리스 층이다(`docs/headless.md` 그대로). 붙이는 속성, 상태 속성 사전, 사건, 제어 값, React 에서 쓰는 법을 적는다."),
    "tailwind": (["docs/tailwind.md"], "Tailwind v4 와 함께 쓰는 법이다(`docs/tailwind.md` 그대로). 시작 CSS, 토큰과 유틸리티 이름의 대응, 상태 별칭 변형을 적는다."),
    "principles": (["docs/principles.md"], "Cherrie 원칙이다(`docs/principles.md` 그대로). 모든 화면이 따른다."),
    "patterns": (["patterns.md"], "되풀이되는 문제의 해법이다(`patterns.md` 그대로)."),
    "content": (["copy.md"], "화면 문구 규칙과 표준 문구다(`copy.md` 그대로). 원칙의 「내용 원칙」은 원칙 짝 문서에 있다."),
}


def render_all(data, docs, plist):
    index = Index(plist)
    common = Common(data, index)
    search_classes = data["search"]["classes"]
    comps_by = {c["name"]: c for c in data["components"]}
    tpl_by = {t["name"]: t for t in data["templates"]}
    samples_by = {s["dir"]: s for s in data["samples"]}
    readmes = {c["name"]: (ROOT / "components" / c["name"] / "README.md").read_text() for c in data["components"]}
    files = {}
    for p in plist:
        k = p["kind"]
        if k == "component":
            lines = component_doc(p, comps_by[p["key"]], common, docs)
        elif k == "template":
            lines = template_doc(p, tpl_by[p["key"]], common, docs, search_classes)
        elif k == "sample":
            lines = sample_doc(p, samples_by[p["key"]], common)
        elif p["key"].startswith("foundations-"):
            lines = foundation_doc(p, common, readmes)
        elif p["key"] == "tokens":
            lines = tokens_doc(p, common)
        elif p["key"] == "index":
            lines = index_doc(p, common, plist)
        elif p["key"] == "components":
            lines = components_doc(p, common, plist)
        elif p["key"] == "templates":
            lines = templates_doc(p, common, plist)
        elif p["key"] == "themes":
            lines = themes_doc(p, common)
        elif p["key"] == "playground":
            lines = playground_doc(p, common)
        elif p["key"] == "samples":
            lines = samples_doc(p, common)
        elif p["key"] in GUIDES:
            src, lead = GUIDES[p["key"]]
            lines = guide_doc(p, common, src, lead)
        else:
            raise SystemExit(f"agents.py: 쪽 {p['html']} 의 짝 문서를 만드는 법을 모른다. agents.py 의 render_all 에 더한다")
        text = "\n".join(lines)
        files[p["md"]] = re.sub(r"\n{3,}", "\n\n", text).strip() + "\n"
    return files, common


def llms_txt(plist, common, size):
    ix = common.index
    readme = (ROOT / "README.md").read_text()
    intro, _ = split_sections(readme)
    what = next((l for l in intro.split("\n\n") if not l.startswith("<") and l.strip()), "")
    what = re.sub(r"<!-- count:\w+ -->(\d+)<!-- /count -->", r"\1", what).strip()
    out = ["# Cherrie", "", f"> {what}", "",
           "이 파일은 에이전트가 Cherrie 로 화면을 만들 때 여는 목록이다. 문서 사이트 쪽마다 짝을 이루는 에이전트용 마크다운(짝 문서)이 있다. "
           f"짝 문서 하나에 불러올 파일 · 마크업 · 해야 할 것과 하지 말 것 · 좁은 폭 · 접근성 · 끝나면 확인할 것이 다 있다. "
           f"저장소 진입 안내는 <{pub('AGENTS.md')}>.", "",
           DEV_LINE, "",
           f"짝 문서를 모두 이은 llms-full.txt 는 두지 않는다. {len(plist)}개를 이으면 {size // 1024:,}KB 라 한 번에 읽기에 크다. 일에 필요한 짝 문서만 연다.", ""]
    out += start_order(common)
    out += ["## 문서 사이트 주소 → 짝 문서", ""] + address_table() + [""]
    kinds = [("시작과 안내", lambda p: p["kind"] == "page" and not p["key"].startswith("foundations-") and p["key"] not in ("tokens",)),
             ("기초 규칙", lambda p: p["kind"] == "page" and (p["key"].startswith("foundations-") or p["key"] == "tokens")),
             ("컴포넌트", lambda p: p["kind"] == "component"),
             ("템플릿(화면 견본)", lambda p: p["kind"] == "template"),
             ("샘플 사이트", lambda p: p["kind"] == "sample")]
    for title, test in kinds:
        items = [p for p in plist if test(p)]
        out += [f"## {title}", ""]
        for p in items:
            desc = p.get("summary") or ""
            out.append(f"- [{p['title']}]({pair_url(p['md'])}){': ' + desc if desc else ''}")
        out.append("")
    out += ["## Optional", "",
            f"- [규칙 요약 dist/AGENTS.cherrie.md]({pub('dist/AGENTS.cherrie.md')}): CLI가 제품의 `cherrie/AGENTS.cherrie.md`로 넣는 한 파일 규칙 요약",
            f"- [Tailwind 연결 파일 dist/tailwind.css]({pub('dist/tailwind.css')}): `@cherrie-labs/ui/tailwind.css`의 내용. `@theme inline`과 별칭 변형",
            f"- [컴포넌트 의존 목록 dist/components.json]({pub('dist/components.json')}): 부품마다 CSS 조각 · 스크립트 · 아이콘",
            f"- [부품별 압축 파일 목록 dist/parts.json]({pub('dist/parts.json')}): 묶음 주소를 만드는 차례 · 파일마다 brotli 크기 · 부품마다 쓰는 파일",
            f"- [토큰 원천 tokens.json]({pub('tokens.json')})", ""]
    return "\n".join(out)


def mapping_block():
    """루트 AGENTS.md · skills/cherrie/SKILL.md 의 주소 규칙 표(표지 주석 사이를 이 글로 바꾼다)"""
    return "\n".join(address_table())


MAP_START = "<!-- agents.py: 주소 규칙 표. 손으로 고치지 않는다(examples/sample-site/system/agents.py 의 ADDRESS_RULES) -->"
MAP_END = "<!-- /agents.py -->"


def write_map(path):
    if not path.exists():
        return False
    text = path.read_text()
    if MAP_START not in text or MAP_END not in text:
        raise SystemExit(f"agents.py: {path.relative_to(ROOT)} 에 주소 규칙 표의 표지 주석 두 줄이 없다")
    a, rest = text.split(MAP_START, 1)
    _, b = rest.split(MAP_END, 1)
    new = f"{a}{MAP_START}\n{mapping_block()}\n{MAP_END}{b}"
    if new != text:
        path.write_text(new)
        return True
    return False


# 공개 HTML 에 남는 표지라 빌드 이야기를 적지 않는다. 옛 표지(「…: build.py(agents.py)가 쪽마다 다시 쓴다 …」)도 찾아 바꾼다
AGENT_START = "<!-- 에이전트용 짝 문서 -->"
AGENT_END = "<!-- /에이전트용 짝 문서 -->"
AGENT_HEAD = re.compile(r"<!-- 에이전트용 짝 문서(?::[^>]*)? -->" + r".*?" + re.escape(AGENT_END) + r"\n", re.S)


def agent_head(text, links, llms):
    """<head> 끝의 짝 문서 링크 묶음(표지 주석 두 줄 사이)을 다시 쓴다. llms 는 그 파일에서 본 llms.txt 상대 주소다"""
    block = "\n".join([AGENT_START, *links, f'<link rel="alternate" type="text/plain" href="{llms}" title="llms.txt — 짝 문서 전체 목록">', AGENT_END]) + "\n"
    if AGENT_HEAD.search(text):
        return AGENT_HEAD.sub(lambda m: block, text, count=1)
    if "</head>" not in text:
        raise SystemExit("agents.py: </head> 가 없는 HTML 에 짝 문서 링크를 둘 수 없다")
    return text.replace("</head>", block + "</head>", 1)


def strip_agent_head(text):
    """미리보기 마크업을 옮겨 쓰는 곳(템플릿 전체 마크업, 놀이터)은 짝 문서 링크 묶음을 뺀다. 옮긴 자리에서는 상대 주소가 틀린다"""
    return AGENT_HEAD.sub("", text)


def alt_link(href, title="에이전트용 문서", agent_for=""):
    attr = f' data-agent-for="{agent_for}"' if agent_for else ""
    return f'<link rel="alternate" type="text/markdown" href="{href}" title="{title}"{attr}>'


def head_links(page_file, plist):
    """쪽 HTML 하나의 <head> 에 둘 짝 문서 링크. 쿼리로 내용이 바뀌는 쪽(component.html · samples.html)은 이름마다 한 줄이고
    data-agent-for 에 쿼리 값을 적는다. app.js 가 주소에 맞는 줄을 골라 쪽 머리의 「에이전트용 문서」 링크로 보인다.
    templates.html 은 템플릿 보기 창(#preview=Template<이름>)이 쓰도록 템플릿마다 한 줄을 더 둔다(template-viewer.js 가 읽는다).
    theme-preview.html(테마 쪽 iframe 안의 견본 화면)은 테마 짝 문서를 가리킨다"""
    out = []
    for p in plist:
        base = p["html"].split("?")[0]
        if base != page_file:
            continue
        q = p["html"].split("=", 1)[1] if "?" in p["html"] else ""
        out.append(alt_link(p["md"], f"{p['title']} 에이전트용 문서" if q else "에이전트용 문서", q))
    by_html = {p["html"]: p for p in plist}
    if page_file == "component.html" and not any("data-agent-for" not in l for l in out) and "components.html" in by_html:
        out.insert(0, alt_link(by_html["components.html"]["md"]))
    if page_file == "templates.html":
        out += [alt_link(p["md"], f"{p['title']} 에이전트용 문서", p["key"]) for p in plist if p["kind"] == "template"]
    if page_file == "theme-preview.html" and "themes.html" in by_html:
        out.append(alt_link(by_html["themes.html"]["md"]))
    return out


def pair_for_preview(name, plist):
    """components/<이름>/preview.html → 짝 문서(system 기준). 짝 문서가 없는 폴더면 None"""
    return next((p["md"] for p in plist if p["kind"] in ("component", "template") and p["key"] == name), None)


def write_heads(plist, data):
    """문서 사이트 밖 HTML 의 <head> 짝 문서 링크: 부품 미리보기(components/<이름>/preview.html),
    샘플 사이트의 쪽(examples/sample-site/<폴더>/*.html), 저장소 첫 주소(index.html)와 샘플 묶음 첫 주소(examples/sample-site/index.html).
    「미리보기만 따로 열기」·「새 탭에서 열기」·샘플 사이트 링크를 받은 에이전트가 HTML 만 읽고도 짝 문서를 찾는다. 바뀐 파일 수를 돌려준다"""
    targets = []
    for d in sorted((ROOT / "components").iterdir()):
        md = pair_for_preview(d.name, plist)
        if md and (d / "preview.html").exists():
            targets.append((d / "preview.html", [alt_link(f"../../{SYS}/{md}")], "../../llms.txt"))
    for s in data["samples"]:
        md = f"{AGENTS}/samples/{s['dir']}.md"
        for f in sorted((ROOT / "examples" / "sample-site" / s["dir"]).glob("*.html")):
            targets.append((f, [alt_link(f"../system/{md}", f"{s['name']} 에이전트용 문서")], "../../../llms.txt"))
    targets.append((ROOT / "index.html", [alt_link(f"{SYS}/{AGENTS}/index.md")], "llms.txt"))
    targets.append((ROOT / "examples" / "sample-site" / "index.html", [alt_link(f"system/{AGENTS}/index.md")], "../../llms.txt"))
    changed = 0
    for path, links, llms in targets:
        text = path.read_text()
        new = agent_head(text, links, llms)
        if new != text:
            path.write_text(new)
            changed += 1
    return changed


def write(data, docs):
    """짝 문서 · llms.txt 를 쓰고 (쪽 목록, 바뀐 파일 수)를 돌려준다. 짝 문서가 아닌 옛 파일은 지운다"""
    plist = pages(data)
    files, common = render_all(data, docs, plist)
    size = sum(len(t.encode()) for t in files.values())
    llms = llms_txt(plist, common, size)
    targets = {HERE / rel: text for rel, text in files.items()}
    targets[ROOT / "llms.txt"] = llms
    targets[HERE / "llms.txt"] = llms
    changed = 0
    for path, text in targets.items():
        path.parent.mkdir(parents=True, exist_ok=True)
        if not path.exists() or path.read_text() != text:
            path.write_text(text)
            changed += 1
    keep = {HERE / rel for rel in files}
    for f in (HERE / AGENTS).rglob("*.md"):
        if f not in keep:
            f.unlink()
            changed += 1
    for f in (ROOT / "AGENTS.md", ROOT / "skills" / "armatura" / "SKILL.md"):
        changed += write_map(f)
    changed += write_heads(plist, data)
    return plist, changed, size
