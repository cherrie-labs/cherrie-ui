"""문서 사이트 쪽마다 겉 틀 뼈대(정적 HTML)를 다시 쓴다. build.py 가 data.js 를 쓴 뒤 부른다.

스크립트가 그리기 전(첫 그리기, 자바스크립트를 끈 화면)에도 위 막대 · 왼쪽 탐색 · 쪽 머리 · 본문 칸 · 목차 칸이
그린 뒤와 같은 자리에 서게 한다. 전에는 쪽 HTML 에 본문 뼈대(cherrie-skeleton)만 있어, 1440px 에서 뼈대가 x=120 폭 1200 으로
그려졌다가 x=272 폭 848 로 옮겨 갔다(글자 쪽 CLS 0.28). app.js 의 renderShell · renderFrame 이 같은 자리의 정적 요소를 진짜 틀로 바꾼다.
마크업은 app.js 의 renderShell · tree · sectionLinks 를 옮긴 것이고, 아이콘은 src/js/01-icons.js 의 svg 와 app.js 의 아이콘 표를 읽어 그대로 그린다.
둘이 어긋나면 tools/capture/test-docs-shell.mjs 가 그리기 전·후 상자 좌표(4px)로 잡는다.

쪽 HTML 에서 다시 쓰는 곳은 「본문으로 건너뛰기」 링크부터 쪽 틀(data-shell="frame")의 닫는 태그까지다. <main> 여는 태그와
#view 안의 본문 뼈대(덩어리)는 쪽 HTML 에 있는 그대로 둔다.
"""
import html
import json
import re
import sys
from pathlib import Path

import agents

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "scripts"))
from versioning import DEV_HTML as DEV_VERSION  # noqa: E402

# 목차가 셋 미만이라 app.js 가 옆 칸을 숨기는 읽는 쪽. 목차 뼈대를 두지 않는다(두면 그린 뒤 목차 자리가 비어 뼈대만 사라진다. 본문 칸 폭은 쪽 틀의 data-aside="reserve" 가 목차 유무와 상관없이 같게 둔다)
NO_TOC = {"foundations-shadow.html"}

BRAND_MARK = ('<svg class="app-brand__mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M14.5 24.5H23a0 0 0 0 1 0 0V33.0a6.5 6.5 0 0 1 -6.5 6.5H14.5a6.5 6.5 0 0 1 -6.5 -6.5V31.0a6.5 6.5 0 0 1 6.5 -6.5Z" fill="#C7304F"/><path d="M25 24.5H33.5a6.5 6.5 0 0 1 6.5 6.5V33.0a6.5 6.5 0 0 1 -6.5 6.5H31.5a6.5 6.5 0 0 1 -6.5 -6.5V24.5a0 0 0 0 1 0 0Z" fill="#E64885"/><path d="M31.5 8.5H40a0 0 0 0 1 0 0V16.0a6.5 6.5 0 0 1 -6.5 6.5H25a0 0 0 0 1 0 0V15.0a6.5 6.5 0 0 1 6.5 -6.5Z" fill="currentColor"/></svg>')

REGION = re.compile(r'<a class="cherrie-app-shell__skip" href="#main">본문으로 건너뛰기</a>\n.*?\n  </main>\n</div>\n', re.S)
# 본문 뼈대 첫머리의 제목·설명 줄은 쪽 머리 뼈대(head)로 옮겼다. 본문 뼈대에는 덩어리만 남긴다
VIEW_HEAD = re.compile(r'^ *<span class="cherrie-skeleton cherrie-skeleton--(?:title|text)"></span>\n', re.M)
MAIN = re.compile(r'<main id="main"[^>]*>')
VIEW = re.compile(r'    <div id="view" class="cherrie-page__body">\n.*?\n    </div>\n(?=  </main>)', re.S)
# 지난 빌드가 #view 뒤에 둔 샘플 쪽 스크립트(SAMPLE_SCRIPT). 다시 쓸 때 걷어 낸다
SAMPLE_SCRIPT_RE = re.compile(r'    <script>/\* shell\.py: 주소의 \?site= .*?</script>\n', re.S)
STATIC_LINE = re.compile(r'    <(?:header|aside) class="cherrie-page(?:-header|__aside)"[^\n]*data-shell-static[^\n]*\n')
SK = '<span class="cherrie-skeleton cherrie-skeleton--text"></span>'
# 지난 빌드가 <main> 맨 앞에 둔 짝 문서 안내(agent_noscript). 다시 쓸 때 걷어 낸다
NOSCRIPT_LINE = re.compile(r'    <noscript><p class="cherrie-page-header__meta">이 쪽은 스크립트로 그린다[^\n]*\n')


def esc(s):
    return html.escape(str(s if s is not None else ""), quote=True)


class Icons:
    """01-icons.js 의 Phosphor svg 와 app.js 의 아이콘 표(NAV_ICON · GROUP_ICON · CATEGORY_ICON)"""

    def __init__(self, root):
        src = (root / "src/js/01-icons.js").read_text()
        self.paths = json.loads(re.search(r"const ICONS = (\{.*?\});\n", src, re.S).group(1))
        app = (root / "examples/sample-site/system/assets/app.js").read_text()

        def table(name):
            body = re.search(rf"const {name} = \{{(.*?)\}};", app, re.S).group(1)
            return dict(re.findall(r'"?([\w-]+)"?: icon\("([\w-]+)"\)', body))
        self.nav, self.group, self.category = table("NAV_ICON"), table("GROUP_ICON"), table("CATEGORY_ICON")

    def svg(self, name):
        if not name:
            return ""
        if name not in self.paths:
            raise SystemExit(f"shell.py: 없는 아이콘 {name}")
        return (f'<svg viewBox="0 0 256 256" fill="currentColor" class="cherrie-icon" data-icon="{name}" data-weight="regular" aria-hidden="true">'
                f'{self.paths[name]["regular"]}</svg>')


def section_of(nav, key):
    gid = "samples" if key.startswith("sample:") else next((g["id"] for g in nav["groups"] if any(i["key"] == key for i in g["items"])), None)
    return next((s for s in nav["sections"] if gid in s["groups"]), None)


def side_groups(data, section):
    return [g for g in data["nav"]["groups"] if section and g["id"] in section["groups"]]


def has_side(data, groups):
    n = 0
    for g in groups:
        n += sum(1 for i in g["items"] if i["exists"])
        n += len(data["components"]) if g["components"] else 0
        n += len(data["templates"]) if g["templates"] else 0
        n += len(data["samples"]) if g["samples"] else 0
    return n > 1


def tree(data, ic, groups, key, untitled):
    """app.js 의 tree("s", …) 와 같은 마크업. 접히는 묶음은 닫힌 채 두고, 상세 쪽은 쪽 안 짧은 스크립트(DETAIL_SCRIPT)가 지금 묶음을 연다"""
    cur = lambda k: ' aria-current="page"' if k == key else ""

    def fold(fid, icon, label, lst):
        subs = "".join(f'<li><a class="cherrie-sidebar__sublink" href="component.html?name={esc(c["name"])}">{esc(c.get("label") or c["name"])}</a></li>' for c in lst)
        return (f'<li><button type="button" class="cherrie-sidebar__item" aria-expanded="false" aria-controls="{fid}" tabindex="-1">{ic.svg(icon)}'
                f'<span class="cherrie-sidebar__label">{esc(label)}</span><span class="cherrie-sidebar__count">{len(lst)}</span>'
                f'<span class="cherrie-sidebar__chevron" aria-hidden="true">{ic.svg("caret-right")}</span></button><ul class="cherrie-sidebar__sub" id="{fid}" hidden>{subs}</ul></li>')

    out = []
    for g in groups:
        items = [f'<li><a class="cherrie-sidebar__item" href="{esc(i["href"])}"{cur(i["key"])}>{ic.svg(ic.nav.get(i["key"]))}<span class="cherrie-sidebar__label">{esc(i["label"])}</span></a></li>'
                 for i in g["items"] if i["exists"]]
        if g["components"]:
            for cg in data["componentGroups"]:
                lst = [c for c in data["components"] if c["group"] == cg["id"]]
                if lst:
                    items.append(fold(f'shell-cg-{cg["id"]}', ic.group.get(cg["id"]), cg["label"], lst))
        if g["templates"] and items:
            for tc in data["templateCategories"]:
                lst = [t for t in data["templates"] if t["category"] == tc["id"]]
                if lst:
                    items.append(fold(f'shell-tc-{tc["id"]}', ic.category.get(tc["id"]), tc["label"], lst))
        if g["samples"] and items:
            for x in data["samples"]:
                items.append(f'<li><a class="cherrie-sidebar__item" href="samples.html?site={esc(x["dir"])}"{cur("sample:" + x["dir"])}>{ic.svg(x.get("icon"))}<span class="cherrie-sidebar__label">{esc(x["name"])}</span></a></li>')
        if not items:
            continue
        filt = ""
        if g["components"] and data["components"]:
            filt = (f'<div class="app-side-filter"><div class="cherrie-input-wrap">{ic.svg("magnifying-glass")}'
                    '<input class="cherrie-input cherrie-input--sm" type="search" placeholder="컴포넌트 거르기" aria-label="컴포넌트 이름 거르기" tabindex="-1" disabled></div></div>')
        title = f'<p class="cherrie-sidebar__group-title">{esc(g["label"])}</p>' if g["label"] and not untitled else ""
        out.append(f'<div class="cherrie-sidebar__group">{title}{filt}<ul class="cherrie-sidebar__list">{"".join(items)}</ul></div>')
    return "".join(out)


def top_nav(data, ic, section, page_file, key):
    """app.js renderShell 의 위 막대. 검색·테마·메뉴 단추는 스크립트가 붙기 전에는 동작이 없어 누를 수 없게(tabindex -1) 둔다"""
    links = []
    for s in data["nav"]["sections"]:
        on = section and s["id"] == section["id"]
        current = (' aria-current="page"' if s["href"] == page_file else ' aria-current="true"') if on else ""
        links.append(f'<a class="cherrie-top-nav__link" href="{esc(s["href"])}" data-shell-section="{esc(s["id"])}"{current}>{esc(s["label"])}</a>')
    start_cur = ' aria-current="page"' if key == "getting-started" else ""
    btn = 'class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon'
    return ('<header class="cherrie-top-nav cherrie-top-nav--full cherrie-top-nav--center" data-shell-static><div class="cherrie-top-nav__inner">'
            f'<button type="button" {btn} cherrie-top-nav__toggle" aria-hidden="true" tabindex="-1">{ic.svg("list")}</button>'
            f'<a class="cherrie-top-nav__brand app-brand" href="index.html">{BRAND_MARK}Cherrie UI</a>'
            f'<nav class="cherrie-top-nav__links" aria-label="구역">{"".join(links)}</nav>'
            # 판 표기 자리. 공개 사이트에 올릴 사본에서만 scripts/versioning.py stamp 가 app.js 와 같은 링크로 바꾼다
            f'<div class="cherrie-top-nav__actions">{DEV_VERSION}'
            f'<span class="cherrie-tooltip-anchor"><button type="button" {btn} app-top-search" aria-hidden="true" tabindex="-1">{ic.svg("magnifying-glass")}</button></span>'
            f'<span class="cherrie-tooltip-anchor"><button type="button" {btn} app-top-theme" aria-hidden="true" tabindex="-1"><span class="app-top-theme__icon">{ic.svg("moon")}</span></button></span>'
            f'<span class="cherrie-tooltip-anchor"><a {btn} app-top-repo" href="{agents.REPO_URL}" aria-hidden="true" tabindex="-1">{ic.svg("github-logo")}</a></span>'
            f'<a class="cherrie-btn cherrie-btn--primary cherrie-btn--pill app-top-start" href="getting-started.html"{start_cur}>시작하기</a>'
            '</div></div></header>')


def side_nav(data, ic, section, key, attrs=""):
    groups = side_groups(data, section)
    if not has_side(data, groups):
        return ""
    return (f'  <nav class="cherrie-page-shell__nav" aria-label="{esc(section["label"])} 탐색" data-shell-static{attrs}>'
            f'<div class="cherrie-sidebar">{tree(data, ic, groups, key, len(groups) == 1)}</div></nav>\n')


# 쪽 머리 맨 아래 「에이전트용 문서」 줄(app.js 의 placeAgentLink 가 따로 두는 줄)의 자리. 그린 뒤 이 줄이 생겨 본문이 30px 내려가던 것을
# 그리기 전에도 같은 높이로 둔다(test-docs-shell CLS 0.1 초과 11 → 17쪽을 막는다). 뼈대는 aria-hidden 이라 링크 대신 같은 글자만 둔다
AGENT_LINE = '<p class="cherrie-page-header__meta app-agent-line"><span class="app-agent-link">에이전트용 문서</span></p>'


def head(detail, agent_line=False):
    """쪽 머리 뼈대: 제목 한 줄(heading-page 줄 높이) + 설명(copy-lead 줄). 제목 x·y 가 그린 뒤와 같다. 설명 줄 수는 쪽마다 달라 본문 칸 y 는 맞추지 않는다.
    상세 쪽(component.html)은 제목 위 경로 한 줄과 설명 아래 메타 한 줄이 있고 설명이 한 줄이다(component-page.js 의 쪽 머리)"""
    crumb = f'<div class="app-shell-crumb">{SK}</div>' if detail else ""
    meta = f'<p class="cherrie-page-header__meta">{SK}</p>' if detail else ""
    return ('    <header class="cherrie-page-header" data-shell-static aria-hidden="true">' + crumb +
            '<div class="cherrie-page-header__row"><div class="cherrie-page-header__title app-shell-line"><span class="cherrie-skeleton cherrie-skeleton--title"></span></div></div>'
            f'<div class="cherrie-page-header__desc app-shell-desc">{SK * (1 if detail else 2)}</div>{meta}{AGENT_LINE if agent_line else ""}</header>\n')


def toc(ic):
    """목차 뼈대: 옆에 설 때는 제목 + 항목 줄 다섯, 접히는 폭(쪽 안쪽 968 미만)에서는 접힌 단추 한 줄(TableOfContents 의 data-folded 모양).
    둘 중 어느 쪽을 보일지는 app.css 의 컨테이너 쿼리가 page.css 의 접힘 경계와 같은 값으로 고른다"""
    return ('    <aside class="cherrie-page__aside" data-shell-static aria-hidden="true">'
            f'<div class="cherrie-toc cherrie-toc--sticky app-shell-toc"><p class="cherrie-toc__title">이 쪽 목차</p><div class="app-shell-toc__lines">{SK * 5}</div></div>'
            '<div class="cherrie-toc app-shell-toc-folded" data-folded><button type="button" class="cherrie-toc__toggle" tabindex="-1"><span class="cherrie-toc__toggle-label">이 쪽 목차</span>'
            f'<span class="cherrie-toc__toggle-current"></span>{ic.svg("caret-down")}</button></div></aside>\n')


# 상세 쪽(component.html)은 파일 하나가 모든 컴포넌트·템플릿을 보인다. 주소의 ?name= 으로 구역(컴포넌트 · 템플릿)과 지금 항목을 고른다.
# data.js(1MB)를 읽기 전에 돌아, 첫 그리기부터 그린 뒤와 같은 탐색을 보인다. 자바스크립트를 끈 화면은 컴포넌트 구역이다
DETAIL_SCRIPT = ('<script>/* shell.py: 주소의 ?name= 으로 정적 탐색의 지금 구역·항목을 고른다(app.js 가 진짜 틀로 바꾸기 전) */(function () {\n'
                 '  let n = new URLSearchParams(location.search).get("name") || "", navs = document.querySelectorAll(".cherrie-page-shell__nav[data-shell-static]"), pick = null;\n'
                 '  navs.forEach(function (nav) { let a = n && !pick && nav.querySelector(\'a[href="component.html?name=\' + n.replace(/["\\\\]/g, "") + \'"]\'); if (a) pick = { nav: nav, a: a }; });\n'
                 '  let sec = pick ? pick.nav.getAttribute("data-shell-for") : "components";\n'
                 '  navs.forEach(function (nav) { if (nav.getAttribute("data-shell-for") === sec) nav.removeAttribute("hidden"); else nav.remove(); });\n'
                 '  document.querySelectorAll(".cherrie-top-nav[data-shell-static] [data-shell-section]").forEach(function (l) { if (l.getAttribute("data-shell-section") === sec) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current"); });\n'
                 '  if (!pick) return;\n'
                 '  pick.a.setAttribute("aria-current", "page");\n'
                 '  let sub = pick.a.closest(".cherrie-sidebar__sub"); if (sub) { sub.hidden = false; let b = sub.previousElementSibling; if (b) b.setAttribute("aria-expanded", "true"); }\n'
                 '})();</script>\n')


# 샘플 쪽(samples.html)도 파일 하나가 목록과 사이트 설명(?site=<폴더>)을 보인다. 주소의 ?site= 가 왼쪽 탐색의 사이트 줄과 맞으면
# 지금 항목을 그 줄로 옮기고, 쪽 머리 뼈대를 설명 쪽 모양(제목 위 경로 한 줄 · 제목 줄 단추 자리 · 설명(쪽 안쪽 600 미만 두 줄, 넓으면 한 줄) · 메타 한 줄)으로, 본문 뼈대를 첫 화면 그림 자리(16:10)로 바꾼다.
# 없는 폴더 이름이면 목록 쪽(경고 + 카드 격자)이 그려지므로 그대로 둔다. #view 뒤에 두어 쪽 머리 · 본문 뼈대가 이미 있을 때 돈다
SAMPLE_HEAD = f'<div class="app-shell-crumb">{SK}</div>'
SAMPLE_META = f'<p class="cherrie-page-header__meta">{SK}</p>'
# 제목 줄 오른쪽 README · 사이트 열기 단추 자리. 좁은 화면(390)에서는 제목 아래 줄로 꺾여 본문 칸을 내리므로 뼈대에도 둔다
SAMPLE_ACTIONS = '<div class="cherrie-page-header__actions app-shell-actions"><span class="cherrie-skeleton"></span></div>'
SAMPLE_BODY = ('<div class="cherrie-stack cherrie-stack--block" aria-hidden="true"><div class="cherrie-aspect app-sample__shot" style="--_ratio: 16 / 10">'
               '<span class="cherrie-skeleton"></span></div></div><span class="cherrie-sr-only">불러오는 중</span>')
SAMPLE_SCRIPT = ('    <script>/* shell.py: 주소의 ?site= 로 정적 탐색의 지금 항목과 쪽 머리 · 본문 뼈대를 사이트 설명 모양으로 바꾼다(app.js 가 진짜 틀로 바꾸기 전) */(function () {\n'
                 '      let s = (new URLSearchParams(location.search).get("site") || "").replace(/["\\\\]/g, ""), nav = document.querySelector(".cherrie-page-shell__nav[data-shell-static]");\n'
                 '      let a = s && nav && nav.querySelector(\'a[href="samples.html?site=\' + s + \'"]\'), h = document.querySelector(".cherrie-page > .cherrie-page-header[data-shell-static]"), v = document.getElementById("view");\n'
                 '      if (!a || !h || !v) return;\n'
                 '      nav.querySelectorAll("[aria-current]").forEach(function (c) { c.removeAttribute("aria-current"); }); a.setAttribute("aria-current", "page");\n'
                 f'      h.insertAdjacentHTML("afterbegin", {json.dumps(SAMPLE_HEAD, ensure_ascii=False)}); let d = h.querySelector(".app-shell-desc"); d.classList.add("app-shell-desc--site"); d.innerHTML = {json.dumps(SK * 2, ensure_ascii=False)}; d.insertAdjacentHTML("afterend", {json.dumps(SAMPLE_META, ensure_ascii=False)});\n'
                 f'      h.querySelector(".cherrie-page-header__row").insertAdjacentHTML("beforeend", {json.dumps(SAMPLE_ACTIONS, ensure_ascii=False)});\n'
                 f'      v.innerHTML = {json.dumps(SAMPLE_BODY, ensure_ascii=False)};\n'
                 '    })();</script>\n')


LLMS = "../../../llms.txt"


def agent_head(text, links):
    """<head> 끝의 짝 문서 링크 묶음을 다시 쓴다(agents.agent_head). 자바스크립트 없이 쪽 HTML 을 읽는 에이전트가 <head> 에서 짝 문서를 찾는다"""
    return agents.agent_head(text, links, LLMS)


def agent_noscript(page_file, links):
    """스크립트 없이 본문만 글로 바꿔 읽는 도구(<head> 를 버리는 변환기)도 짝 문서를 찾게 본문 맨 앞에 둔다. 스크립트가 켜진 화면에는 보이지 않는다"""
    if page_file == "component.html":
        body = ('이 쪽은 스크립트로 그린다. 에이전트용 문서(마크다운): <code>component.html?name=&lt;이름&gt;</code> → '
                '<code>agents/components/&lt;이름&gt;.md</code>, 템플릿 <code>?name=Template&lt;이름&gt;</code> → <code>agents/templates/&lt;이름&gt;.md</code>.')
    elif page_file == "samples.html":
        body = (f'이 쪽은 스크립트로 그린다. 에이전트용 문서(마크다운): <a href="{links[0]}">{links[0]}</a>, '
                '사이트 설명 <code>samples.html?site=&lt;폴더&gt;</code> → <code>agents/samples/&lt;폴더&gt;.md</code>.')
    elif page_file == "templates.html":
        body = (f'이 쪽은 스크립트로 그린다. 에이전트용 문서(마크다운): <a href="{links[0]}">{links[0]}</a>, '
                '템플릿 보기 창 <code>#preview=Template&lt;이름&gt;</code> → <code>agents/templates/&lt;이름&gt;.md</code>.')
    else:
        body = f'이 쪽은 스크립트로 그린다. 에이전트용 문서(마크다운): <a href="{links[0]}">{links[0]}</a>.'
    return f'    <noscript><p class="cherrie-page-header__meta">{body} 전체 목록: <a href="{LLMS}">llms.txt</a></p></noscript>\n'


def render(data, ic, page_file, text, agent_links=()):
    """쪽 HTML 하나의 겉 틀 뼈대를 다시 쓴 글을 돌려준다. 틀이 없는 쪽(theme-preview)은 그대로 돌려준다"""
    if 'data-shell="frame"' not in text:
        # 틀이 없는 쪽(theme-preview)도 <head> 의 짝 문서 링크는 둔다
        return agent_head(text, agent_links) if agent_links else text
    hrefs = [re.search(r'href="([^"]+)"', l).group(1) for l in agent_links if "data-agent-for" not in l]
    if agent_links:
        text = agent_head(text, agent_links)
    m = REGION.search(text)
    if not m:
        raise SystemExit(f"shell.py: {page_file} 의 쪽 틀 모양이 README 「쪽 틀」 뼈대와 다르다(</main> · </div> 를 줄마다 둔다)")
    block = m.group(0)
    main = MAIN.search(block).group(0)
    view = VIEW.search(SAMPLE_SCRIPT_RE.sub("", STATIC_LINE.sub("", NOSCRIPT_LINE.sub("", block))))
    if not view:
        raise SystemExit(f"shell.py: {page_file} 의 #view 를 찾지 못했다")
    key = re.search(r'<body[^>]*data-page="([^"]+)"', text).group(1)
    sections = {s["id"]: s for s in data["nav"]["sections"]}
    if page_file == "component.html":
        top = top_nav(data, ic, sections["components"], page_file, "component:")
        nav = (side_nav(data, ic, sections["components"], "component:", ' data-shell-for="components"')
               + side_nav(data, ic, sections["templates"], "component:", ' data-shell-for="templates" hidden') + DETAIL_SCRIPT)
    else:
        section = section_of(data["nav"], key)
        top = top_nav(data, ic, section, page_file, key)
        nav = side_nav(data, ic, section, key)
    header = head(page_file == "component.html", bool(hrefs) and page_file != "component.html")
    body = VIEW_HEAD.sub("", view.group(0))
    if page_file == "samples.html":
        body += SAMPLE_SCRIPT
    aside = toc(ic) if 'data-frame="read"' in main and page_file not in NO_TOC else ""
    out = ('<a class="cherrie-app-shell__skip" href="#main">본문으로 건너뛰기</a>\n'
           '<!-- 겉 틀 뼈대: 스크립트가 그리기 전에 보이는 틀이다. app.js 가 같은 자리의 진짜 틀로 바꾼다 -->\n'
           f'{top}\n<div class="cherrie-page-shell cherrie-page-shell--fold-lg" data-shell="frame">\n{nav}'
           f'  {main}\n{agent_noscript(page_file, hrefs) if hrefs else ""}{header}{body}{aside}  </main>\n</div>\n')
    return text[:m.start()] + out + text[m.end():]


def write(data, here, agent_links=None):
    """agent_links: 쪽 파일 이름 → <head> 에 둘 짝 문서 <link> 줄 목록(agents.head_links)"""
    ic = Icons(here.parents[2])
    changed = []
    for f in sorted(here.glob("*.html")):
        text = f.read_text()
        new = render(data, ic, f.name, text, (agent_links or {}).get(f.name, ()))
        if new != text:
            f.write_text(new)
            changed.append(f.name)
    return changed
