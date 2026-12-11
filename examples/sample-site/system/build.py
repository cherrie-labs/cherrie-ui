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

from tokens_lib import contrast, load, presets, resolve, themes, with_preset  # noqa: E402
from check_contrast import pairs  # noqa: E402
from build_catalog import GROUP_KO, GROUP_ORDER  # noqa: E402
from usage import block, components_in, used_in, own_stems  # noqa: E402
from build_dist import subject_classes  # noqa: E402
import shell  # noqa: E402
import agents  # noqa: E402
import react_doc  # noqa: E402
import state_table  # noqa: E402
from public_scope import clean_md  # noqa: E402
from component_doc import api_tables, component_doc, contrast_rows, css_rule_index, rule_tokens, section_name_issues, when_issues  # noqa: E402
from guides import build as guides  # noqa: E402
from density import role_tokens  # noqa: E402
import build_themes  # noqa: E402
import playground  # noqa: E402
import samples as sample_sites  # noqa: E402

COMP = ROOT / "components"
SKIP = {"Cover", "Catalog"}
# 화면 견본(미리보기 1행 group="Templates")은 컴포넌트 목록에서 빼고 템플릿 쪽(templates.html)에 따로 싣는다.
TEMPLATE_GROUP = "Templates"
# 템플릿 분류: README 첫 줄 바로 아래 「<!-- template: category=<값> -->」 한 줄. 차례는 템플릿 쪽 분류 탭과 왼쪽 탐색의 차례다.
# 새 템플릿은 이 값 가운데 하나를 고른다. 목록 파일을 따로 두지 않고 README 주석을 읽어, 폴더를 더하면 build.py 재실행만으로 쪽에 나타난다
TEMPLATE_CATEGORIES = [
    ("dashboard", "대시보드"), ("table", "표"), ("form", "입력 폼"), ("settings", "설정"), ("auth", "로그인"),
    ("tools", "도구"), ("content", "콘텐츠"), ("ai", "AI"), ("gallery", "갤러리"), ("shell", "앱 틀"), ("state", "상태 화면"),
]
TEMPLATE_MARK = re.compile(r"^<!-- template: category=([a-z]+) -->$")
# 화면에 보이는 템플릿 이름: 폴더 이름에서 앞의 「Template」을 뗀 것(TemplateDashboard → Dashboard). 부품 이름처럼 영어 PascalCase 다.
# 폴더 이름은 그대로 둔다 — Calendar·Chat·Table 은 부품 폴더와 겹친다. 주소(component.html?name=)·썸네일 파일·놀이터 ?template= 은 폴더 이름을 쓴다
TEMPLATE_PREFIX = "Template"


def template_label(name):
    return name[len(TEMPLATE_PREFIX):] if name.startswith(TEMPLATE_PREFIX) and len(name) > len(TEMPLATE_PREFIX) else name


# <html data-density> 값 → 화면 이름. 속성이 없으면 regular(docs/foundations/space.md 「밀도」)
DENSITY_KO = {"compact": "촘촘", "regular": "보통", "spacious": "여유"}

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
        # 제목 줄과 한 줄짜리 HTML 주석(템플릿 분류 표시)은 요약 글이 아니다
        if line.startswith("#") or re.fullmatch(r"\s*<!--.*-->\s*", line):
            continue
        lines.append(line.strip())
    return " ".join(lines)


def template_meta(name, source, preview):
    """템플릿 README 의 분류 주석과 미리보기 <html> 의 밀도. 분류 주석이 없거나 모르는 값이면 멈춘다 — 템플릿 쪽에서 갈 곳이 없다."""
    lines = source.split("\n")
    m = TEMPLATE_MARK.match(lines[1].strip()) if len(lines) > 1 else None
    known = [c for c, _ in TEMPLATE_CATEGORIES]
    if not m:
        raise SystemExit(f"components/{name}/README.md 둘째 줄(첫 줄 바로 아래)에 「<!-- template: category=<값> -->」이 없다. "
                         f"값은 {' · '.join(known)} 가운데 하나다.")
    if m.group(1) not in known:
        raise SystemExit(f"components/{name}/README.md 의 분류 「{m.group(1)}」을 모른다. 값은 {' · '.join(known)} 가운데 하나다.")
    html_tag = re.search(r"<html\b[^>]*>", preview)
    d = re.search(r'data-density="([a-z]+)"', html_tag.group(0)) if html_tag else None
    return {"category": m.group(1), "density": d.group(1) if d else "regular", "densitySet": bool(d)}


def folder_entries(comp_dir=None):
    """components/ 의 폴더 → (컴포넌트, 템플릿) 항목. 템플릿은 미리보기 1행 group="Templates" 인 폴더다."""
    comp_dir = comp_dir or COMP
    thumbs = comp_dir / "Catalog" / "thumbs"
    comps, templates = [], []
    for d in sorted(p for p in comp_dir.iterdir() if p.is_dir() and p.name not in SKIP):
        pv = d / "preview.html"
        if not pv.exists():
            continue
        preview = pv.read_text()
        head = preview.split("\n", 1)[0]
        m = re.search(r'group="([^"]+)"', head)
        group = m.group(1) if m else "Content"
        h = re.search(r"height=(\d+)", head)
        rd = d / "README.md"
        source = rd.read_text() if rd.exists() else ""
        e = {
            "name": d.name, "group": group,
            "summary": first_paragraph(clean_md(source)),
            "readme": rd.exists(),
            "readmeSource": source,
            "previewHeight": int(h.group(1)) if h else 480,
            "thumb": (thumbs / f"{d.name}-light.jpg").exists() and (thumbs / f"{d.name}-dark.jpg").exists(),
        }
        if group == TEMPLATE_GROUP:
            e.update(template_meta(d.name, source, preview))
            e["label"] = template_label(d.name)
            e["densityLabel"] = DENSITY_KO.get(e["density"], e["density"])
            templates.append(e)
        else:
            comps.append(e)
    rank = {c: i for i, (c, _) in enumerate(TEMPLATE_CATEGORIES)}
    return comps, sorted(templates, key=lambda e: (rank[e["category"]], e["name"]))


def template_categories(templates):
    """분류 탭: 견본이 있는 분류만, TEMPLATE_CATEGORIES 차례로."""
    return [{"id": c, "label": label, "count": sum(1 for t in templates if t["category"] == c)}
            for c, label in TEMPLATE_CATEGORIES if any(t["category"] == c for t in templates)]


def components():
    out, templates = folder_entries()
    rank = {g: i for i, g in enumerate(GROUP_ORDER)}
    out = sorted(out, key=lambda e: (rank.get(e["group"], 99), e["name"]))
    names = [e["name"] for e in out]
    usage, marks = used_in(names)
    base = load()
    tokens = token_table(base)
    pair_list = list(pairs())
    rule_index = css_rule_index(ROOT / "src" / "css")
    claimed = set().union(*(m["blocks"] for m in marks.values()))
    color_names = {n for n, v in tokens.items() if v["kind"] == TOKEN_KIND["color"]}

    def contrast_pack(used):
        return used, contrast_rows(used, pair_list, lambda fg, bg: {t: round(contrast(fg, bg, t, base), 2) for t in themes(base)})
    docs = {}
    react = react_doc.build()
    helpers = {
        "api": lambda n, stems, blocks, texts: api_tables(n, stems, blocks, texts, set(tokens), lambda v: tokens[v]["kind"],
                                                          subject_classes, block),
        # 접근성 절의 대비 표: 부품 몫 CSS 규칙이 읽는 색 토큰(component_doc.rule_tokens)의 조합 가운데 check_contrast.py 의 pairs() 에 든 것.
        # 같은 계산식으로 기본 프리셋 두 테마에서 잰다. (색 토큰, 대비 행)을 돌려준다
        "contrast": lambda stems, blocks: contrast_pack(rule_tokens(rule_index, stems, blocks, claimed, color_names)),
    }
    for e in out:
        e["usedIn"] = usage[e["name"]]  # None 이면 셀 표지(자기 클래스·data-cherrie·API)가 없는 컴포넌트
        docs[e["name"]] = component_doc(e["name"], e["readmeSource"], (COMP / e["name"] / "preview.html").read_text(),
                                 names, marks[e["name"]], own_stems(e["name"]), helpers)
        for t in docs[e["name"]]["api"]["tokens"]:
            t["href"] = tokens[t["name"]]["href"]
        # 「React로 쓰기」 절: 이 폴더에 이어진 @cherrie-labs/ui/react 부품마다 부위 구조·부위 표·공급자 prop 을 싣는다(react_doc.py). 없으면 빈 목록
        docs[e["name"]]["react"] = react_doc.blocks(e["name"], react[e["name"]]) if e["name"] in react else []
        del e["readmeSource"]
    # 템플릿 상세도 같은 표준 절(component.html)을 쓴다. 자기 클래스·스크립트가 없어 쓰임·API 는 빈다.
    # 미리보기는 묶음(data-example)으로 나누지 않은 한 화면이고, 「하지 말 것」은 그림 칸 없는 목록으로 보이므로(component-page.js)
    # 예시 묶음 표시 검사와 DoDont 그림 칸 검사는 템플릿에 걸지 않는다
    # 템플릿의 「쓰는 부품」은 README 글이 아니라 미리보기에 실제로 나오는 부품 표지(블록 클래스·data-cherrie·API)에서 찾는다
    for e in templates:
        preview = (COMP / e["name"] / "preview.html").read_text()
        d = component_doc(e["name"], e["readmeSource"], preview, names, {}, set(), helpers)
        d["problems"] = []
        d["related"] = components_in(preview, marks)
        docs[e["name"]] = d
        del e["readmeSource"]
    return out, templates, marks, docs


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
    # 밀도 역할(tokens.json density): 부품이 읽는 --cherrie-page-gutter·--cherrie-gap-block 등. 「간격과 밀도」 쪽의 역할 표로 간다
    for kind, t in role_tokens(doc):
        out[t["name"]] = {"kind": "밀도 역할", "href": role_href(t["name"])}
    return out


PRINCIPLES = "docs/principles.md"
PRINCIPLE_SECTIONS = ("내용 원칙", "조립 원칙", "사람이 짠 화면처럼")


def principles():
    """docs/principles.md 의 원칙 절을 {title, intro, groups:[{title, items}]} 로 옮긴다.
    글은 마크다운 그대로 둔다(**굵게**, `코드`). 묶음 제목은 한 줄 전체가 **굵게**인 줄이다."""
    text = (ROOT / PRINCIPLES).read_text()
    out = []
    for title in PRINCIPLE_SECTIONS:
        m = re.search(r"^## " + re.escape(title) + r"\n(.*?)(?=^## |\Z)", text, flags=re.S | re.M)
        if not m:
            sys.exit(f"build.py: {PRINCIPLES} 에 「{title}」 절이 없다(PRINCIPLE_SECTIONS)")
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
        # 두 겹 가운데 헤드리스 층(docs/headless.md)과 Tailwind 와 함께 쓰는 법(docs/tailwind.md). 시작하기가 이 두 쪽을 가리킨다
        ("headless", "headless.html", "헤드리스 층"),
        ("tailwind", "tailwind.html", "Tailwind"),
        ("principles", "principles.html", "원칙"),
    ]),
    ("foundations", "기초", [
        ("foundations-color", "foundations-color.html", "색"),
        ("foundations-type", "foundations-type.html", "글자"),
        ("foundations-space", "foundations-space.html", "간격과 밀도"),
        ("foundations-radius", "foundations-radius.html", "모서리"),
        ("foundations-shadow", "foundations-shadow.html", "그림자"),
        ("foundations-motion", "foundations-motion.html", "움직임"),
        ("foundations-icons", "foundations-icons.html", "아이콘"),
        ("foundations-layout", "foundations-layout.html", "레이아웃"),
        ("foundations-accessibility", "foundations-accessibility.html", "접근성"),
        # 토큰 쪽은 위 쪽들이 저마다 다루는 토큰 값을 한곳에 모은 찾아보기다. 기초의 상위가 아니므로(접근성·레이아웃·아이콘은 토큰만이 아니다) 맨 끝에 둔다
        ("tokens", "tokens.html", {"fixed": "토큰 전체"}),
    ]),
    ("components", "컴포넌트", [
        ("components", "components.html", {"fixed": "전체 목록"}),
    ]),
    # 템플릿: 전체 목록(templates.html) 뒤에 분류마다 접히는 묶음(app.js 가 data.templates 로 그린다)
    ("templates", "템플릿", [
        ("templates", "templates.html", {"fixed": "전체 목록"}),
    ]),
    # 견본 테마: 왼쪽 테마 목록 · 오른쪽 같은 견본 화면(theme-preview.html)이 고른 테마로 바뀐다
    ("themes", "테마", [
        ("themes", "themes.html", {"fixed": "견본 테마"}),
    ]),
    # 놀이터: 왼쪽 HTML 편집 · 오른쪽 미리보기. 템플릿·예시 불러오기 목록은 playground.py 가 만든다(assets/playground-data.js)
    ("playground", "놀이터", [
        ("playground", "playground.html", {"fixed": "HTML 편집과 미리보기"}),
    ]),
    # 샘플: 전체 목록(samples.html) 뒤에 사이트마다 한 줄(app.js 가 data.samples 로 그린다, samples.py 가 사이트 폴더를 읽는다)
    ("samples", "샘플", [
        ("samples", "samples.html", {"fixed": "전체 목록"}),
    ]),
    # 화면을 짤 때 되풀이해 찾는 해법(패턴)과 표준 문구(문구)
    # 저장소를 고치는 사람용 쪽(변경 기록 changelog.html · 고치는 법 contributing.html)은 두지 않는다. 옛 주소는 그 쪽 HTML(<meta name="armatura-moved">)이 개요로 넘긴다
    ("guides", "가이드", [
        ("patterns", "patterns.html", "패턴"),
        ("content", "content.html", "문구"),
    ]),
]


# 위 막대 가운데의 구역 링크. 구역 하나가 위 NAV 묶음 몇 개를 맡는다. 왼쪽 탐색은 지금 쪽이 든 구역의 묶음만 보인다.
# 구역 링크는 그 구역의 첫 쪽으로 간다. 맡은 묶음이 없는 구역은 이 사이트 밖의 쪽이다(external, 지금은 없다).
SECTIONS = [
    ("docs", "문서", "index.html", ["start", "foundations", "guides"]),
    ("components", "컴포넌트", "components.html", ["components"]),
    ("templates", "템플릿", "templates.html", ["templates"]),
    ("themes", "테마", "themes.html", ["themes"]),
    ("playground", "놀이터", "playground.html", ["playground"]),
    ("samples", "샘플", "samples.html", ["samples"]),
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
        groups.append({"id": gid, "label": label, "items": out, "components": gid == "components", "templates": gid == "templates",
                       "samples": gid == "samples"})
    known = {g["id"] for g in groups}
    sections = []
    for sid, label, href, gids in SECTIONS:
        missing = [g for g in gids if g not in known]
        if missing:
            raise SystemExit(f"SECTIONS 의 {sid} 가 없는 묶음을 맡는다: {missing}")
        sections.append({"id": sid, "label": label, "href": href, "groups": gids, "external": not gids})
    owned = [g for _, _, _, gids in SECTIONS for g in gids]
    if sorted(owned) != sorted(known):
        raise SystemExit(f"NAV 묶음마다 구역이 꼭 하나여야 한다: {sorted(owned)} / {sorted(known)}")
    return {"groups": groups, "sections": sections}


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


def search_index(doc, comps, marks, templates=()):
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
    # 클래스: src/css 가 정의하는 cherrie- 클래스 가운데, 블록이 어느 컴포넌트의 자기 블록(usage.py 의 표지)인 것만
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
        "templates": [{"name": t["name"], "label": t["label"], "category": dict(TEMPLATE_CATEGORIES)[t["category"]], "hint": first_sentence(t["summary"])}
                      for t in templates],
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


def base_style_summary():
    """docs/principles.md 「뼈대와 살」 표의 기본 스타일(Base) 행 둘째 칸. 테마 쪽 목록의 첫 항목 설명이다."""
    m = re.search(r"^\| 기본 스타일\(Base\) \| (.+?) \|", (ROOT / PRINCIPLES).read_text(), flags=re.M)
    if not m:
        sys.exit(f"build.py: {PRINCIPLES} 「뼈대와 살」 표에 「기본 스타일(Base)」 행이 없다(테마 쪽 첫 항목 설명)")
    return m.group(1).strip()


def theme_contrast(doc):
    """대비 검사(check_contrast.pairs)를 두 테마 × (기본 + 프리셋)으로 잰 쌍 수·미달 수·가장 낮은 여유."""
    total, fails, low = 0, 0, None
    for preset in (None, *presets(doc)):
        d = with_preset(doc, preset)
        for theme in themes(d):
            for fg, bg, need in pairs():
                r = contrast(fg, bg, theme, d)
                total += 1
                fails += r < need
                if low is None or r / need < low["margin"]:
                    low = {"fg": fg, "bg": bg, "theme": theme, "preset": preset, "ratio": round(r, 2), "need": need, "margin": r / need}
    return {"pairs": total, "fails": fails, "lowest": low}


def sample_themes(doc):
    """테마 쪽 데이터: 기본 스타일 + themes/themes.json 의 견본 테마. CSS 글은 themes/<id>.css 그대로다(복사 단추가 쓴다)."""
    fam = doc["type"]["families"]
    radius = {t["name"]: t["value"] for t in doc["radius"]["tokens"]}
    brand = lambda d: {t["name"][6:]: t["value"] for t in d["color"]["tokens"] if t["name"].startswith("brand-")}
    out = [{"id": "base", "name": "기본 스타일", "summary": base_style_summary(), "file": None, "css": "", "brandHex": None,
            "brand": brand(doc), "fonts": fam, "import": None,
            "radius": {k: radius[k] for k in build_themes.RADIUS}, "contrast": theme_contrast(doc)}]
    for it in build_themes.items():
        tdoc = build_themes.with_theme(doc, it)
        f = build_themes.DIR / f"{it['id']}.css"
        if not f.exists():
            sys.exit(f"build.py: {f.relative_to(ROOT)} 이 없다. python3 scripts/build_themes.py 를 먼저 실행한다")
        out.append({"id": it["id"], "name": it["name"], "summary": it["summary"], "file": str(f.relative_to(ROOT)), "css": f.read_text(),
                    "brandHex": it["brand"], "brand": brand(tdoc), "fonts": {**fam, **it.get("fonts", {})}, "import": it.get("import"),
                    "radius": {k: it.get("radius", {}).get(k, radius[k]) for k in build_themes.RADIUS},
                    "contrast": theme_contrast(tdoc)})
    return out


def build():
    # docs/headless.md 의 상태 속성 표를 코어에서 다시 만든다(안내 쪽과 짝 문서가 이 파일을 읽기 전에)
    if state_table.write():
        print("썼다: docs/headless.md 상태 속성 표")
    doc = load()
    comps, templates, marks, docs = components()
    used = {c["group"] for c in comps}
    search = search_index(doc, comps, marks, templates)
    data = {
        # 저장소·공개 사이트 주소. scripts/versioning.py 의 REPO 한 곳에서 나온다(쪽 스크립트가 주소를 따로 적지 않는다)
        "repo": {"name": agents.REPO, "url": agents.REPO_URL, "pages": agents.PUBLIC},
        "source": "tokens.json, components/*/README.md(템플릿은 둘째 줄 분류 주석), components/*/preview.html 1행·<html data-density>, themes/themes.json·themes/*.css, examples/sample-site/<사이트>/(capture.json 의 site·pages), examples/sample-site/README.md 「사이트」 표",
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
        "templateCategories": template_categories(templates),
        "templates": templates,
        "principles": principles(),
        "sampleThemes": sample_themes(doc),
        "nav": nav(),
        # 샘플 쪽(samples.html)의 사이트 카드와 상세. 왼쪽 탐색·검색도 쓴다
        "samples": sample_sites.build(),
        "search": search,
        # 안내 쪽(시작하기·기초·패턴·문구·변경 기록·고치는 법)의 글과 원천에서 뽑은 사실(guides.py)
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
    # 묶음 주소 규칙의 자료(dist/parts.json 그대로, 약 70KB). 상세 쪽 「이 부품만 불러오기」와 시작하기 쪽 「쓰는 부품만 불러오기」만
    # assets/parts-url.js 로 읽으므로, 모든 쪽이 받는 data.js 에 넣지 않고 따로 둔다(component.html·getting-started.html 만 부른다)
    parts_target = HERE / "assets" / "parts-data.js"
    parts_target.write_text(
        "/* build.py 가 dist/parts.json 을 옮긴 파일. 손으로 고치지 않는다 — scripts/build_dist.py 뒤에\n"
        "   python3 examples/sample-site/system/build.py 를 다시 실행한다. */\n"
        f"window.SystemParts = {json.dumps(json.loads((ROOT / 'dist' / 'parts.json').read_text()), ensure_ascii=False, separators=(',', ':'))};\n")
    # 놀이터만 읽는 코드(템플릿 문서 · 예시 묶음 코드 · 견본 테마). 다른 쪽이 읽지 않게 따로 둔다
    pg = playground.build(templates, comps, docs, COMP, GROUP_KO)
    pg_target = HERE / "assets" / "playground-data.js"
    pg_target.write_text(
        "/* build.py(playground.py)가 만든 파일. 손으로 고치지 않는다 — components/Template*·preview.html·themes/ 를 바꾸면\n"
        "   python3 examples/sample-site/system/build.py 를 다시 실행한다. */\n"
        f"window.PlaygroundData = {json.dumps(pg, ensure_ascii=False, separators=(',', ':'))};\n")
    # 놀이터 미리보기에 글로 넣을 파일(tokens.css · bundle.css · bundle.js · 견본 테마 · 템플릿·예시가 부르는 파일).
    # 미리보기는 sandbox srcdoc 이라 file:// 에서 저장소 파일을 부르지 못한다(playground.py 머리 설명)
    pg_assets = playground.build_assets(pg)
    pga_target = HERE / "assets" / "playground-assets.js"
    pga_target.write_text(
        "/* build.py(playground.py)가 만든 파일. 손으로 고치지 않는다 — tokens.css·components/bundle.*·themes/·템플릿이 부르는 파일을 바꾸면\n"
        "   python3 examples/sample-site/system/build.py 를 다시 실행한다. */\n"
        f"window.PlaygroundAssets = {json.dumps(pg_assets, ensure_ascii=False, separators=(',', ':'))};\n")
    # 쪽 HTML 의 겉 틀 뼈대(위 막대 · 왼쪽 탐색 · 쪽 머리 · 목차 칸). 스크립트가 그리기 전에도 그린 뒤와 같은 자리에 선다(shell.py)
    # 쪽마다 짝을 이루는 에이전트용 마크다운(agents/**/*.md)과 llms.txt. 쪽 HTML <head> 의 짝 문서 링크는 shell.py 가 쓴다
    agent_pages, agent_changed, agent_size = agents.write(data, docs)
    print(f"에이전트용 짝 문서: {len(agent_pages)}개({agent_size // 1024}KB), 바뀐 파일 {agent_changed}개, llms.txt")
    rewritten = shell.write(data, HERE, {f.name: agents.head_links(f.name, agent_pages) for f in HERE.glob("*.html")})
    print(f"겉 틀 뼈대: 쪽 {len(rewritten)}개를 다시 썼다{(': ' + ', '.join(rewritten)) if rewritten else ''}")
    # 미리보기 예시 묶음(data-example) 표시 검사: 빠진 부품이 하나라도 있으면 쓴 뒤 종료 코드 1로 끝낸다
    problems = [(n, p) for n, d in docs.items() for p in d.pop("problems")]
    examples = sum(len(d["examples"]) for d in docs.values())
    unused = [c["name"] for c in comps if c["usedIn"] == []]
    pages = sum(1 for g in data["nav"]["groups"] for i in g["items"] if i["exists"])
    planned = sum(1 for g in data["nav"]["groups"] for i in g["items"] if not i["exists"])
    idx = data["search"]
    print(f"썼다: {target.relative_to(ROOT)} (색 {len(data['colors'])}개, 컴포넌트 {len(comps)}개, 샘플에서 안 쓴 것 {len(unused)}개, "
          f"템플릿 {len(templates)}개(분류 {len(data['templateCategories'])}), 상세 절 {doc_target.name}, "
          f"놀이터 {pg_target.name}(템플릿 {len(pg['templates'])}·예시 {len(pg['examples'])}·견본 테마 {len(pg['themes'])}, 미리보기에 넣을 파일 {len(pg_assets)}개 {pga_target.stat().st_size // 1024}KB), "
          f"샘플 사이트 {len(data['samples'])}개(썸네일 없는 것 {sum(1 for x in data['samples'] if not x['thumb'])}개), 탐색 쪽 {pages}개·아직 없는 쪽 {planned}개, 검색 색인 토큰 {len(idx['tokens'])}개·클래스 {len(idx['classes'])}개)")
    print(f"미리보기 예시 묶음 {examples}개, 표시 누락 {len(problems)}건")
    # README 「언제 쓰나」 규약(쓸 때·쓰지 않을 때를 소제목으로 가른다)은 경고만 한다. 복사해 간 제품의 README 가 어겨도 빌드는 된다
    when = [(n, p) for n in sorted(p.name for p in COMP.iterdir() if (p / "README.md").exists())
            for p in when_issues((COMP / n / "README.md").read_text())]
    print(f"「언제 쓰나」 소제목 규약 경고 {len(when)}건")
    for n, p in when:
        print(f"  components/{n}/README.md: {p}", file=sys.stderr)
    # README ## 절 이름 규약(같은 절은 이름 하나, 「움직임」은 움직임이 있을 때만)도 경고만 한다. 정리가 끝나면 실패로 올린다
    names = [(n, p) for n in sorted(p.name for p in COMP.iterdir() if (p / "README.md").exists())
             for p in section_name_issues((COMP / n / "README.md").read_text())]
    print(f"README 절 이름 규약 경고 {len(names)}건")
    for n, p in names:
        print(f"  components/{n}/README.md: {p}", file=sys.stderr)
    if problems:
        for n, p in problems:
            print(f"  components/{n}: {p}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    build()
