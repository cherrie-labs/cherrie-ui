"""디자인 시스템 사이트의 데이터(assets/data.js, 전역 window.SystemData)를 만든다.

    python3 examples/sample-site/system/build.py

file:// 로 연 쪽은 JSON 을 fetch 할 수 없어서, 저장소의 tokens.json·components/*/README.md 와 샘플 사이트의 쓰임(usage.py)을
.js 한 파일로 옮겨 둔다. 표준 라이브러리만 쓴다. 대비 계산과 컴포넌트 묶음 이름은
scripts/ 의 tokens_lib·check_contrast·build_catalog 를 그대로 불러 저장소 검사와 같은 값을 낸다.
디자인 시스템(tokens.json, components/)을 바꾸면 이 파일을 다시 실행한다."""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "scripts"))

from tokens_lib import contrast, load, resolve, themes  # noqa: E402
from check_contrast import pairs  # noqa: E402
from build_catalog import GROUP_KO, GROUP_ORDER  # noqa: E402
from usage import block, used_in, own_stems  # noqa: E402
from build_dist import subject_classes  # noqa: E402
from component_doc import api_tables, changelog_entries, component_doc, when_issues  # noqa: E402
from guides import build as guides  # noqa: E402
from density import role_tokens  # noqa: E402

COMP = ROOT / "components"
THUMBS = COMP / "Catalog" / "thumbs"
SKIP = {"Cover", "Catalog"}
# 화면 견본(Template*)은 목록에서 뺀다. 화면 단위 예시는 샘플 모음의 사이트가 맡는다.
SKIP_GROUPS = {"Templates"}

# 의미 토큰을 쓰임별로 묶는다. 앞에서부터 맞는 첫 묶음에 들어간다.
COLOR_GROUPS = [
    ("palette-neutral", "원시 회색", lambda n: n.startswith("neutral-")),
    ("palette-brand", "원시 브랜드", lambda n: n.startswith("brand-")),
    ("surface", "바탕", lambda n: n.startswith(("bg", "surface"))),
    ("text", "글자", lambda n: n.startswith("text")),
    ("border", "선", lambda n: n.startswith("border")),
    ("accent", "강조·포커스·선택", lambda n: n.startswith(("accent", "focus", "check"))),
    # 묶음 이름은 tokens.json usage 의 말이다(control-track 「조작 요소의 빈 바탕」, key 「브랜드 키 컬러」)
    ("control", "조작 요소", lambda n: n.startswith("control-")),
    ("key", "키 컬러", lambda n: n == "key" or n.startswith("key-")),
    ("status", "상태", lambda n: n.split("-")[0] in ("success", "warning", "danger", "info")),
    ("overlay", "겹침", lambda n: n.startswith(("overlay", "tooltip"))),
    ("data", "차트", lambda n: n.startswith("data-")),
    ("code", "코드", lambda n: n.startswith("code-")),
]


def color_group(name):
    """tokens.html 은 COLOR_GROUPS 의 묶음만 그린다. 어느 묶음에도 안 맞는 토큰은 쪽에 행이 없어
    검색에서 골라도 갈 곳이 없으므로, 새 접두어가 생기면 여기서 멈추고 묶음을 더하게 한다."""
    for gid, _, test in COLOR_GROUPS:
        if test(name):
            return gid
    raise SystemExit(f"색 토큰 {name} 이 COLOR_GROUPS 어느 묶음에도 맞지 않는다. build.py 의 COLOR_GROUPS 에 묶음을 더한다.")


def colors(doc):
    ths = themes(doc)
    checks = {}
    for fg, bg, need in pairs():
        checks.setdefault(fg, []).append({
            "on": bg, "need": need,
            **{t: round(contrast(fg, bg, t, doc), 2) for t in ths}})
    out = []
    for t in doc["color"]["tokens"]:
        v = t["value"]
        values = {th: {"raw": (v.get(th, v[ths[0]]) if isinstance(v, dict) else v),
                       "resolved": resolve(t["name"], th, doc)} for th in ths}
        out.append({"name": t["name"], "group": color_group(t["name"]), "usage": t.get("usage", ""), "summary": t.get("summary", ""),
                    "themed": isinstance(v, dict), "values": values, "contrast": checks.get(t["name"], [])})
    return out


def first_paragraph(text):
    lines = []
    for line in text.strip().split("\n"):
        if not line.strip():
            break
        if line.startswith("#"):
            continue
        lines.append(line.strip())
    return " ".join(lines)


def components():
    out = []
    for d in sorted(p for p in COMP.iterdir() if p.is_dir() and p.name not in SKIP):
        pv = d / "preview.html"
        if not pv.exists():
            continue
        head = pv.read_text().split("\n", 1)[0]
        m = re.search(r'group="([^"]+)"', head)
        group = m.group(1) if m else "Content"
        if group in SKIP_GROUPS:
            continue
        h = re.search(r"height=(\d+)", head)
        rd = d / "README.md"
        source = rd.read_text() if rd.exists() else ""
        out.append({
            "name": d.name, "group": group,
            "summary": first_paragraph(source),
            "readme": rd.exists(),
            "readmeSource": source,
            "previewHeight": int(h.group(1)) if h else 480,
            "thumb": (THUMBS / f"{d.name}-light.jpg").exists() and (THUMBS / f"{d.name}-dark.jpg").exists(),
        })
    rank = {g: i for i, g in enumerate(GROUP_ORDER)}
    out = sorted(out, key=lambda e: (rank.get(e["group"], 99), e["name"]))
    names = [e["name"] for e in out]
    usage, marks = used_in(names)
    tokens = token_table(load())
    entries = changelog_entries()
    docs = {}
    helpers = {
        "api": lambda n, stems, blocks, texts: api_tables(n, stems, blocks, texts, set(tokens), lambda v: tokens[v]["kind"],
                                                          subject_classes, block),
        "changes": entries,
    }
    for e in out:
        e["usedIn"] = usage[e["name"]]  # None 이면 셀 표지(자기 클래스·data-ui·API)가 없는 컴포넌트
        docs[e["name"]] = component_doc(e["name"], e["readmeSource"], (COMP / e["name"] / "preview.html").read_text(),
                                 names, marks[e["name"]], own_stems(e["name"]), helpers)
        for t in docs[e["name"]]["api"]["tokens"]:
            t["href"] = tokens[t["name"]]["href"]
        del e["readmeSource"]
    return out, marks, docs


def token_table(doc):
    """CSS 변수 이름(-- 뒤) → {kind, href}. 상세 쪽의 「토큰 의존」 표가 쓴다."""
    out = {}
    for t in doc["color"]["tokens"]:
        out[t["name"]] = {"kind": TOKEN_KIND["color"], "href": token_href("color", t["name"])}
    for fam in doc["type"]["families"]:
        out[f"font-{fam}"] = {"kind": TOKEN_KIND["font"], "href": token_href("font", f"font-{fam}")}
    for g in doc["type"]["groups"]:
        for st in g["styles"]:
            n = f"type-{st['name']}"
            out[n] = {"kind": TOKEN_KIND["type"], "href": token_href("type", n)}
    for kind in ("spacing", "radius", "shadow", "size", "duration", "easing", "distance", "scale", "blur", "zIndex", "breakpoint"):
        for t in doc[kind]["tokens"]:
            out[t["name"]] = {"kind": TOKEN_KIND[kind], "href": token_href(kind, t["name"])}
    # 밀도 역할(tokens.json density): 부품이 읽는 --page-gutter·--gap-block 등. 「간격과 밀도」 쪽의 역할 표로 간다
    for kind, t in role_tokens(doc):
        out[t["name"]] = {"kind": "밀도 역할", "href": role_href(t["name"])}
    return out


PRINCIPLE_SECTIONS = ("내용 원칙", "조립 원칙", "사람이 짠 화면처럼")


def principles():
    """저장소 README.md 의 원칙 절을 {title, intro, groups:[{title, items}]} 로 옮긴다.
    글은 마크다운 그대로 둔다(**굵게**, `코드`). 묶음 제목은 한 줄 전체가 **굵게**인 줄이다."""
    text = (ROOT / "README.md").read_text()
    out = []
    for title in PRINCIPLE_SECTIONS:
        m = re.search(r"^## " + re.escape(title) + r"\n(.*?)(?=^## )", text, flags=re.S | re.M)
        if not m:
            continue
        intro, groups, cur = [], [], None
        for block in re.split(r"\n\s*\n", m.group(1).strip()):
            block = block.strip()
            head = re.fullmatch(r"\*\*(.+)\*\*", block)
            if head:
                cur = {"title": head.group(1), "items": []}
                groups.append(cur)
            elif block.startswith("- "):
                if cur is None:
                    cur = {"title": "", "items": []}
                    groups.append(cur)
                cur["items"] += [re.sub(r"\s*\n\s*", " ", i).strip() for i in re.split(r"^- ", block, flags=re.M) if i.strip()]
            elif cur is None:
                intro.append(re.sub(r"\s*\n\s*", " ", block))
        out.append({"title": title, "intro": intro, "groups": groups})
    return out


# ── 탐색 나무 ──
# 왼쪽 탐색·휴대폰 메뉴·⌘K 검색·쪽 끝 이전/다음이 같은 순서를 쓴다. 파일 이름은 고정이다.
# 아직 없는 쪽은 exists: false 로 남겨 두고 화면(app.js)이 거른다 — 쪽 파일을 만들고 build.py 를 다시 돌리면 탐색에 나타난다.
# 이름은 쪽이 있으면 그 쪽 <title> 의 「 — 」 앞, 없으면 아래 이름이다. label 을 고정한 항목(전체 목록)은 title 을 읽지 않는다.
NAV = [
    ("start", "시작하기", [
        ("index", "index.html", "개요"),
        ("getting-started", "getting-started.html", "시작하기"),
        ("principles", "principles.html", "원칙"),
    ]),
    ("foundations", "기초", [
        ("tokens", "tokens.html", "토큰"),
        ("foundations-color", "foundations-color.html", "색"),
        ("foundations-type", "foundations-type.html", "글자"),
        ("foundations-space", "foundations-space.html", "간격과 밀도"),
        ("foundations-radius", "foundations-radius.html", "모서리"),
        ("foundations-shadow", "foundations-shadow.html", "그림자"),
        ("foundations-motion", "foundations-motion.html", "움직임"),
        ("foundations-icons", "foundations-icons.html", "아이콘"),
        ("foundations-layout", "foundations-layout.html", "레이아웃"),
        ("foundations-accessibility", "foundations-accessibility.html", "접근성"),
    ]),
    ("components", "컴포넌트", [
        ("components", "components.html", {"fixed": "전체 목록"}),
    ]),
    # 묶음 이름이 원천에 없어 머리 없이 둔다(맡은 범위가 넷을 따로 불렀다). 탐색은 묶음 제목 없이 네 줄, 이전·다음은 쪽 이름만 적는다
    ("guides", "", [
        ("patterns", "patterns.html", "패턴"),
        ("content", "content.html", "문구"),
        ("changelog", "changelog.html", "변경 기록"),
        ("contributing", "contributing.html", "기여"),
    ]),
]


def page_title(path):
    m = re.search(r"<title>([^<]+)</title>", path.read_text())
    return m.group(1).split(" — ")[0].strip() if m else None


def nav():
    groups = []
    for gid, label, items in NAV:
        out = []
        for key, href, name in items:
            f = HERE / href
            exists = f.exists()
            if isinstance(name, dict):
                text = name["fixed"]
            else:
                text = (page_title(f) if exists else None) or name
            out.append({"key": key, "href": href, "label": text, "exists": exists})
        groups.append({"id": gid, "label": label, "items": out, "components": gid == "components"})
    return {"groups": groups}


# 밀도 역할(tokens.json density)은 종류와 상관없이 「간격과 밀도」 쪽의 역할 표에 한 행씩 있다(id="token-<이름>")
ROLE_PAGE = "foundations-space.html"


def role_href(name):
    target = ROLE_PAGE if (HERE / ROLE_PAGE).exists() else "tokens.html"
    return f"{target}#token-{name}"


# 토큰 묶음 → 그 값을 자세히 보이는 기초 쪽. 쪽이 아직 없으면 tokens.html 의 같은 행(id="token-<이름>")으로 간다.
TOKEN_PAGES = {
    "color": "foundations-color.html", "type": "foundations-type.html", "font": "foundations-type.html",
    "spacing": "foundations-space.html", "radius": "foundations-radius.html", "shadow": "foundations-shadow.html",
    "duration": "foundations-motion.html", "easing": "foundations-motion.html", "distance": "foundations-motion.html",
    "scale": "foundations-motion.html", "blur": "foundations-motion.html",
    "size": "foundations-layout.html", "breakpoint": "foundations-layout.html", "zIndex": "foundations-layout.html",
}
TOKEN_KIND = {
    "color": "색", "type": "글자 스타일", "font": "글꼴", "spacing": "간격", "radius": "모서리", "shadow": "그림자",
    "duration": "움직임 길이", "easing": "움직임 곡선", "distance": "움직임 거리", "scale": "크기 비율", "blur": "흐림",
    "size": "크기", "breakpoint": "폭 기준", "zIndex": "겹침 순서",
}


def first_sentence(text, limit=80):
    text = re.sub(r"`([^`]*)`", r"\1", re.sub(r"\*\*([^*]+)\*\*", r"\1", text or "")).strip()
    m = re.match(r"(.+?(?:다\.|\.))(\s|$)", text)
    s = m.group(1) if m else text
    return s if len(s) <= limit else s[: limit - 1] + "…"


def token_href(kind, name):
    page = TOKEN_PAGES[kind]
    target = page if (HERE / page).exists() else "tokens.html"
    return f"{target}#token-{name}"


def search_index(doc, comps, marks):
    """⌘K 검색 색인. 쪽은 app.js 가 탐색 나무에서 더한다(있는 쪽만). 여기서는 컴포넌트·토큰·클래스를 만든다."""
    tokens = []
    for t in doc["color"]["tokens"]:
        tokens.append({"name": t["name"], "kind": TOKEN_KIND["color"], "hint": t.get("summary") or first_sentence(t.get("usage", "")),
                       "href": token_href("color", t["name"])})
    for fam in doc["type"]["families"]:
        tokens.append({"name": f"font-{fam}", "kind": TOKEN_KIND["font"], "hint": "", "href": token_href("font", f"font-{fam}")})
    for g in doc["type"]["groups"]:
        for st in g["styles"]:
            tokens.append({"name": f"type-{st['name']}", "kind": TOKEN_KIND["type"], "hint": first_sentence(st.get("usage", "")),
                           "href": token_href("type", f"type-{st['name']}")})
    for kind in ("spacing", "radius", "shadow", "size", "duration", "easing", "distance", "scale", "blur", "zIndex", "breakpoint"):
        for t in doc[kind]["tokens"]:
            tokens.append({"name": t["name"], "kind": TOKEN_KIND[kind], "hint": first_sentence(t.get("usage", "")),
                           "href": token_href(kind, t["name"])})
    for kind, t in role_tokens(doc):
        tokens.append({"name": t["name"], "kind": "밀도 역할", "hint": first_sentence(t["usage"]), "href": role_href(t["name"])})
    # 클래스: src/css 가 정의하는 ui- 클래스 가운데, 블록이 어느 컴포넌트의 자기 블록(usage.py 의 표지)인 것만
    owner = {}
    for name, m in marks.items():
        for b in m["blocks"]:
            owner.setdefault(b, name)
    classes = set()
    for f in sorted((ROOT / "src" / "css").glob("*.css")):
        own, _ctx = subject_classes(f.read_text())
        classes |= own
    cls = [{"name": c, "component": owner[block(c)]} for c in sorted(classes) if block(c) in owner]
    return {
        "components": [{"name": c["name"], "group": GROUP_KO.get(c["group"], c["group"]), "hint": first_sentence(c["summary"])}
                       for c in comps],
        "tokens": tokens,
        "classes": cls,
    }


# 「간격과 밀도」·「레이아웃」 쪽이 예시 틀로 보이는 미리보기 예시 묶음(부품, data-example 이름). 코드는 상세 쪽과 같은 것이다
FOUNDATION_EXAMPLES = [
    ("Table", "밀도 세 단계"), ("DataTable", "밀도 세 단계"), ("Card", "밀도 세 단계"), ("Section", "밀도 세 단계"),
    ("FormLayout", "밀도 세 단계"), ("Page", "쪽 머리 자리 넷과 밀도"), ("Page", "앱 틀 안의 읽는 쪽"),
    ("Page", "상단 막대 사이트의 한 열 쪽"), ("Page", "왼쪽 탐색이 있는 문서 사이트"), ("Page", "띠 쪽"),
]


def foundation_examples(docs):
    out = {}
    for comp, name in FOUNDATION_EXAMPLES:
        e = next((x for x in docs[comp]["examples"] if x["name"] == name), None)
        if e is None:
            sys.exit(f"build.py: components/{comp}/preview.html 에 data-example=\"{name}\" 이 없다(FOUNDATION_EXAMPLES)")
        out[f"{comp}/{name}"] = {"component": comp, **e}
    return out


def build():
    doc = load()
    comps, marks, docs = components()
    used = {c["group"] for c in comps}
    search = search_index(doc, comps, marks)
    data = {
        "source": "tokens.json, components/*/README.md, components/*/preview.html 1행, examples/sample-site/<사이트>/",
        "themes": doc["color"]["themes"],
        "colorGroups": [{"id": g, "label": label} for g, label, _ in COLOR_GROUPS],
        "colors": colors(doc),
        "type": doc["type"],
        **{k: doc[k] for k in ("spacing", "radius", "shadow", "size", "duration", "easing",
                               "distance", "scale", "blur", "zIndex", "breakpoint")},
        "density": doc.get("density"),
        "componentGroups": [{"id": g, "label": GROUP_KO.get(g, g),
                             "count": sum(1 for c in comps if c["group"] == g)}
                            for g in GROUP_ORDER if g in used],
        "components": comps,
        "principles": principles(),
        "nav": nav(),
        "search": search,
        # 안내 쪽(시작하기·기초·패턴·문구·변경 기록·기여)의 글과 원천에서 뽑은 사실(guides.py)
        "guides": guides(doc, comps, [{"id": g, "label": GROUP_KO.get(g, g)} for g in GROUP_ORDER], search["classes"]),
    }
    data["guides"]["foundations"]["examples"] = foundation_examples(docs)
    body = json.dumps(data, ensure_ascii=False, indent=1)
    target = HERE / "assets" / "data.js"
    target.parent.mkdir(exist_ok=True)
    target.write_text(
        "/* build.py 가 만든 파일. 손으로 고치지 않는다 — 디자인 시스템을 바꾸면\n"
        "   python3 examples/sample-site/system/build.py 를 다시 실행한다. */\n"
        f"window.SystemData = {body};\n")
    # 상세 쪽(component.html)만 읽는 표준 절 데이터는 따로 둔다. 다른 쪽이 1MB 가까운 글을 읽지 않게
    doc_target = HERE / "assets" / "component-docs.js"
    doc_target.write_text(
        "/* build.py(component_doc.py)가 만든 파일. 손으로 고치지 않는다 — README·preview·src·CHANGELOG 를 바꾸면\n"
        "   python3 examples/sample-site/system/build.py 를 다시 실행한다. */\n"
        f"window.SystemComponentDocs = {json.dumps(docs, ensure_ascii=False, separators=(',', ':'))};\n")
    # 미리보기 예시 묶음(data-example) 표시 검사: 빠진 부품이 하나라도 있으면 쓴 뒤 종료 코드 1로 끝낸다
    problems = [(n, p) for n, d in docs.items() for p in d.pop("problems")]
    examples = sum(len(d["examples"]) for d in docs.values())
    unused = [c["name"] for c in comps if c["usedIn"] == []]
    pages = sum(1 for g in data["nav"]["groups"] for i in g["items"] if i["exists"])
    planned = sum(1 for g in data["nav"]["groups"] for i in g["items"] if not i["exists"])
    idx = data["search"]
    print(f"썼다: {target.relative_to(ROOT)} (색 {len(data['colors'])}개, 컴포넌트 {len(comps)}개, 샘플에서 안 쓴 것 {len(unused)}개, "
          f"상세 절 {doc_target.name}, 탐색 쪽 {pages}개·아직 없는 쪽 {planned}개, 검색 색인 토큰 {len(idx['tokens'])}개·클래스 {len(idx['classes'])}개)")
    print(f"미리보기 예시 묶음 {examples}개, 표시 누락 {len(problems)}건")
    # README 「언제 쓰나」 규약(쓸 때·쓰지 않을 때를 소제목으로 가른다)은 경고만 한다. 복사해 간 제품의 README 가 어겨도 빌드는 된다
    when = [(n, p) for n in sorted(p.name for p in COMP.iterdir() if (p / "README.md").exists())
            for p in when_issues((COMP / n / "README.md").read_text())]
    print(f"「언제 쓰나」 소제목 규약 경고 {len(when)}건")
    for n, p in when:
        print(f"  components/{n}/README.md: {p}", file=sys.stderr)
    if problems:
        for n, p in problems:
            print(f"  components/{n}: {p}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    build()
