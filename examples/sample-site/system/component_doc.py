"""컴포넌트 상세 쪽(component.html)의 표준 절을 만든다(build.py 가 부른다). 표준 라이브러리만 쓴다.

부품마다 README 절 이름이 달라도 상세 쪽은 같은 차례로 보인다.
  개요 → 언제 쓰나 → 구성 요소 → 변형과 상태 → (표준 절에 잇지 못한 README 절) → 행동과 움직임 → 해야 할 것과 하지 말 것
  → 접근성과 키보드 → 휴대폰 모양 → 코드 → 클래스·속성·이벤트·토큰 → 관련 부품 → 샘플에서 쓴 곳 → 변경 기록
글은 모두 원천(README.md·preview.html·src/css·src/js·tokens.json·CHANGELOG.md)에서 뽑는다. 원천이 없는 절은 비워 두고 화면이 숨긴다.
README 절 → 표준 절 이어 붙이기는 SECTION_MAP 이고, 여기에 없는 절(more)은 「변형과 상태」 뒤에 README 절 이름 그대로 하나씩 선다.
「행동」에서 키·접근성 문장을 뺀 나머지(behavior)와 「움직임」(motion)은 「행동과 움직임」 절, 「해야 할 것」「하지 말 것」 절의 목록·첫 그림 밖 글(doMore·dontMore)은 그 절 안이다."""
import json
import re
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
SRC = ROOT / "src"

# README 의 ## 절 이름 → 표준 절. 값이 None 인 절은 따로 다룬다(첫 문단, 언제 쓰나, 마크업, 행동).
SECTION_MAP = {
    "푸는 문제": "overview",
    "언제 쓰나": None,
    "쓰는 컴포넌트": "anatomy",
    "쓰는 부품": "anatomy",  # 템플릿 README 규약(푸는 문제 · 화면 순서 · 쓰는 부품 · 하지 말 것)의 이름
    "마크업": None,
    "클래스": "code",
    "해야 할 것": "do",
    "바꿔 쓸 때 지킬 것": "do",  # 템플릿 README: 복사해 고칠 때 지킬 규칙. 「하지 말 것」과 나란히 둔다
    "화면 순서": "anatomy",  # 템플릿 README 규약의 절. 「화면 순서 (위에서 아래로)」처럼 괄호 덧말은 떼고 찾는다
    "하지 말 것": "dont",
    "접근성": "a11y",
    "접근성과 움직임": "a11y",
    "좁은 폭": "narrow",
    "좁은 폭·손가락 화면": "narrow",
    "좁은 폭과 넘침": "narrow",
    "반응형": "narrow",
    "소비자가 주는 것": "code",
    "행동": None,
}

# ── 마크다운을 블록으로 ──


def parse_blocks(text):
    """README 절 본문 → [{t: p|ul|ol|code|table|h3, …}]. 목록 항목은 한 단계 하위 목록(sub)까지 읽는다."""
    lines = text.split("\n")
    out, i = [], 0
    while i < len(lines):
        line = lines[i]
        if not line.strip() or re.fullmatch(r"\s*<!--.*-->\s*", line):
            # 빈 줄과 한 줄짜리 HTML 주석(「언제 쓰나」의 `<!-- 쓰지 않을 때: 없음 -->` 표시 등)은 화면에 내지 않는다
            i += 1
            continue
        fence = re.match(r"^\s*```(\w*)", line)
        if fence:
            body = []
            i += 1
            while i < len(lines) and not re.match(r"^\s*```", lines[i]):
                body.append(lines[i])
                i += 1
            i += 1
            out.append({"t": "code", "lang": fence.group(1) or "text", "text": dedent("\n".join(body))})
            continue
        h = re.match(r"^#{3,4} (.+)", line)
        if h:
            out.append({"t": "h3", "text": h.group(1).strip()})
            i += 1
            continue
        if line.lstrip().startswith("|"):
            rows = []
            while i < len(lines) and lines[i].lstrip().startswith("|"):
                cells = [c.strip() for c in re.split(r"(?<!\\)\|", lines[i].strip().strip("|"))]
                if not all(re.fullmatch(r":?-{2,}:?", c) for c in cells):
                    rows.append([c.replace("\\|", "|") for c in cells])
                i += 1
            if rows:
                out.append({"t": "table", "head": rows[0], "rows": rows[1:]})
            continue
        item = re.match(r"^(\s*)(- |\d+\. )(.*)", line)
        if item and not item.group(1):
            kind = "ol" if item.group(2)[0].isdigit() else "ul"
            items = []
            while i < len(lines):
                m = re.match(r"^(\s*)(- |\d+\. )(.*)", lines[i])
                if m and not m.group(1):
                    items.append({"text": m.group(3).strip(), "sub": []})
                elif m and items:
                    # 하위 목록의 모양(- 글머리표·1. 번호)은 첫 하위 항목이 정한다
                    if not items[-1]["sub"]:
                        items[-1]["subOrdered"] = m.group(2)[0].isdigit()
                    items[-1]["sub"].append(m.group(3).strip())
                elif lines[i].strip() and lines[i].startswith((" ", "\t")) and items:
                    if items[-1]["sub"]:
                        items[-1]["sub"][-1] += " " + lines[i].strip()
                    else:
                        items[-1]["text"] += " " + lines[i].strip()
                else:
                    break
                i += 1
            out.append({"t": kind, "items": items})
            continue
        para = []
        while i < len(lines) and lines[i].strip() and not re.match(r"^\s*(```|- |\d+\. |\||#)", lines[i]):
            para.append(lines[i].strip())
            i += 1
        if para:
            out.append({"t": "p", "text": " ".join(para)})
        else:
            i += 1
    return out


def dedent(text):
    rows = text.split("\n")
    pad = min((len(r) - len(r.lstrip()) for r in rows if r.strip()), default=0)
    return "\n".join(r[pad:] for r in rows).strip("\n")


def split_readme(source):
    """README → (첫 문단 뒤 머리글 블록들, [(절 이름, 본문)])."""
    parts = re.split(r"^## (.+)$", source, flags=re.M)
    head = parts[0]
    sections = [(parts[i].strip(), parts[i + 1]) for i in range(1, len(parts), 2)]
    # 첫 문단은 쪽 머리의 설명으로 이미 보인다. 그 뒤 문단만 개요에 둔다
    rest = re.split(r"\n\s*\n", head.strip(), maxsplit=1)
    intro = parse_blocks(rest[1]) if len(rest) > 1 else []
    intro = [b for b in intro if not (b["t"] == "h3" and b["text"].startswith("#"))]
    return intro, sections


WHEN_NONE = "<!-- 쓰지 않을 때: 없음 -->"


def when_issues(source):
    """README 「언제 쓰나」 규약을 본다. 목록 항목이 있는데 「### 쓰지 않을 때」 소제목도, 없다는 표시(WHEN_NONE)도 없으면 한 건이다.
    소제목이 없으면 상세 쪽이 항목을 차례대로 보이므로 「쓰지 않을 때」 성격의 문장이 「쓸 때」와 섞여도 드러나지 않는다."""
    for title, body in split_readme(source)[1]:
        if title != "언제 쓰나":
            continue
        has_items = any(b["t"] in ("ul", "ol") for b in parse_blocks(body))
        has_sub = re.search(r"^### 쓰지 않을 때\s*$", body, flags=re.M)
        if has_items and not has_sub and WHEN_NONE not in body:
            return [f"「언제 쓰나」에 목록이 있는데 「### 쓰지 않을 때」 소제목도 `{WHEN_NONE}` 표시도 없다"]
    return []


# README ## 절 이름 규약(같은 절은 이름 하나). 지금은 빌드 경고만 낸다
SECTION_ALIASES = {"좁은 폭·손가락 화면": "좁은 폭", "좁은 폭과 넘침": "좁은 폭", "반응형": "좁은 폭", "쓰는 부품": "쓰는 컴포넌트"}


def section_name_issues(source):
    """README ## 절 이름이 규약과 다른 곳: 같은 절의 다른 이름(SECTION_ALIASES), 괄호 덧말이 붙은 「화면 순서」,
    움직임이 없다는 한 문장뿐인 「움직임」 절(움직임 절은 움직임이 있을 때만 둔다)."""
    out = []
    for title, body in split_readme(source)[1]:
        if title in SECTION_ALIASES:
            out.append(f"「{title}」 절의 이름은 「{SECTION_ALIASES[title]}」이다")
        elif title.startswith("화면 순서 "):
            out.append(f"「{title}」 절의 이름은 괄호 덧말 없이 「화면 순서」다")
        elif title == "움직임" and re.fullmatch(r"\s*(?:- )?없다\.\s*", body):
            out.append("「움직임」 절이 「없다.」뿐이다. 움직임이 없으면 절을 두지 않는다")
    return out


def items_of(blocks):
    """목록 블록의 항목만(하위 목록은 「— 」로 이어 붙이지 않고 그대로 둔다)."""
    return [it for b in blocks if b["t"] in ("ul", "ol") for it in b["items"]]


def sentences(text):
    return [s for s in re.split(r"(?<=다\.)\s+|(?<=\.)\s+(?=[가-힣`(「A-Z])", text) if s.strip()]


# ── 키보드 ──
# Shift+방향키·Enter 같은 조합은 한 키로 먼저 잡는다(「Shift+↑·↓」는 Shift+↑ 와 Shift+↓ 둘이다).
COMBO = re.compile(r"Shift\+(↑|↓|←|→|Enter|Tab|F10|PageUp|PageDown|Home|End)((?:·(?:↑|↓|←|→))*)")
KEY = re.compile(r"(?<![A-Za-z])(⌘K|Ctrl\+K|Shift\+F10|Shift\+Tab|PageUp|PageDown|Backspace|Delete|Enter|Space|Esc|Tab|Home|End|Shift)(?![A-Za-z+])"
                 r"|메뉴 키|방향키|화살표|[↑↓←→]")
# 「15px → 17px」「제목 → 설명」처럼 앞뒤가 공백이고 양옆이 글인 화살표는 흐름 표시다
FLOW_ARROW = re.compile(r"(?<=[\w가-힣)」\]%'\"] )[↑↓←→](?= [\w가-힣(「])")
# 「화살표」는 아이콘을 부를 때도 쓴다. 같은 조각에 키·방향·누르기·옮기기가 있거나 「화살표로」일 때만 키로 센다
ARROW_WORD_OK = re.compile(r"키|방향|누르|누른|좌우|옮기|옮긴|화살표로")
NAMED_KEY = re.compile(r"^(⌘K|Ctrl\+K|Shift\+.+|PageUp|PageDown|Backspace|Delete|Enter|Space|Esc|Tab|Home|End|Shift|메뉴 키)$")


def keys_in(text, keyboard=False):
    """글 조각에 나오는 키를 나온 차례대로(같은 키는 한 번). keyboard 는 「키보드:」 문장의 조각이라 화살표가 늘 키라는 뜻이다."""
    plain = re.sub(r"`[^`]*`", "", text)
    found, spans = [], []
    for m in COMBO.finditer(plain):
        spans.append(m.span())
        found.append((m.start(), "Shift+" + m.group(1)))
        for extra in re.finditer(r"[↑↓←→]", m.group(2)):
            found.append((m.start(2) + extra.start(), "Shift+" + extra.group(0)))
    flow = {m.start() for m in FLOW_ARROW.finditer(plain)}
    for m in KEY.finditer(plain):
        if any(a <= m.start() < b for a, b in spans) or m.start() in flow:
            continue
        if m.group(0) == "화살표" and not keyboard and not ARROW_WORD_OK.search(plain):
            continue
        found.append((m.start(), m.group(0)))
    out = []
    for _, k in sorted(found):
        if k not in out:
            out.append(k)
    return out


def keyboard_rows(text, named_only=False):
    """「키보드: A, B. C」 문장은 쉼표·마침표로 나눈 조각마다 한 행이다. 그 밖의 문장은 문장마다 한 행이다.
    키가 없는 조각은 앞 행에 이어 붙인다. named_only 는 좁은 폭 절용이다: 이름 있는 키(Esc·Enter 등)가 나오는 문장만 행이 되고,
    화살표·방향키만 있는 문장과 캡처 점검 메모는 뺀다(화살표 아이콘·화면 흐름 설명이 키로 잡힌다)."""
    rows = []
    m = re.match(r"^\s*키보드\s*[:：]\s*(.*)", text)
    pieces = re.split(r"(?<=[.,])\s+", m.group(1)) if m else sentences(text)
    for p in pieces:
        p = p.strip()
        if not p:
            continue
        ks = keys_in(p, keyboard=bool(m))
        if named_only and (re.search(r"캡처에서", p) or not any(NAMED_KEY.match(k) for k in ks)):
            ks = []
        if ks:
            rows.append({"keys": ks, "text": p.rstrip(",")})
        elif rows and m:
            rows[-1]["text"] += " " + p.rstrip(",")
    return rows


A11Y = re.compile(r"aria-|낭독|포커스|초점|role=|inert|고대비|forced-colors|움직임 줄이기|reduced-motion|대비")

# ── 미리보기의 예시 묶음(data-example) ──
# preview.html 의 예시 묶음마다 경계 요소에 data-example="<제목>" 을 단다. 묶음 하나가 상세 쪽의 Example 틀 하나다.
# 틀에는 그 묶음만 남긴 미리보기(preview.html?example=<제목>, components/standalone.js), 마크업 코드, 한 줄 설명이 든다.
# 단추가 여는 대화상자처럼 묶음 밖에 둔 짝 요소는 data-example-with="<id> …" 로 이어 코드에 함께 적는다.
# 마크업이 아니라 스크립트로 그리는 예시는 묶음 안 <template data-example-code> 에 코드를 직접 적는다.
# 열린 대화상자·토스트처럼 실제로는 스크립트가 띄우는 모양을 멈춘 채 그린 묶음은 data-example-figure 를 단다. 그 묶음은 그림만 보이고
# 코드 칸이 없다(따라 쓰면 닫기·포커스 가두기가 없는 가짜 부품이 된다). 같은 묶음에 inert·aria-hidden 을 달아 낭독·포커스에서도 뺀다.
# 한 줄 설명은 data-example-note, 없으면 묶음 이름표(pv-cap)의 「제목 — 」 뒤 글이다. 그 뒤에 코드에서 뽑은 부품 클래스·속성이 붙는다.
# 코드에서 거르는 것: 이름표, 실행 스크립트, 이름표·설명 글 pv-* 요소(LABELS), pv-control(미리보기 조작부)·pv-out·pv-result(결과 칸).
# 부품을 감싼 pv-* 요소는 벗기고, 미리보기 <style> 의 규칙이 Cluster·Stack 과 같으면 그 클래스로 바꿔 적는다.
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}


class _Tree(HTMLParser):
    def __init__(self, text):
        super().__init__(convert_charrefs=True)
        self.text = text
        self.line_at = [0]
        for ln in text.split("\n"):
            self.line_at.append(self.line_at[-1] + len(ln) + 1)
        self.root = {"tag": "#root", "attrs": {}, "children": [], "parent": None, "start": 0, "end": len(text),
                     "open_end": 0, "close_start": len(text)}
        self.cur = self.root

    def _pos(self):
        line, col = self.getpos()
        return self.line_at[line - 1] + col

    def handle_starttag(self, tag, attrs):
        start = self._pos()
        end = self.text.index(">", start) + 1
        node = {"tag": tag, "attrs": dict(attrs), "children": [], "parent": self.cur, "start": start, "end": end,
                "open_end": end, "close_start": end}
        self.cur["children"].append(node)
        if tag not in VOID:
            self.cur = node

    def handle_startendtag(self, tag, attrs):
        start = self._pos()
        end = self.text.index(">", start) + 1
        self.cur["children"].append({"tag": tag, "attrs": dict(attrs), "children": [], "parent": self.cur,
                                     "start": start, "end": end, "open_end": end, "close_start": end})

    def handle_endtag(self, tag):
        node = self.cur
        while node is not self.root and node["tag"] != tag:
            node = node["parent"]
        if node is self.root:
            return
        node["close_start"] = self._pos()
        node["end"] = self.text.index(">", node["close_start"]) + 1
        self.cur = node["parent"]


def _classes(n):
    return (n["attrs"].get("class") or "").split()


def _walk(n):
    for c in n["children"]:
        yield c
        yield from _walk(c)


def _contains(n, target):
    return any(d is target for d in _walk(n))


def _is_label(n):
    """이름표: pv-cap 이면서 표 제목(<caption>)이 아닌 것."""
    return "pv-cap" in _classes(n) and n["tag"] != "caption"


def _is_ui(n):
    """부품 마크업: ui- 클래스나 data-ui 가 있거나, 사람이 조작하는 요소."""
    return any(c.startswith("ui-") for c in _classes(n)) or "data-ui" in n["attrs"] or n["tag"] in ("button", "input", "select", "textarea")


def _text(html, n):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", html[n["start"]:n["end"]])).strip()


def example_label(ex):
    """예시의 이름표: 예시 안에서 부품 마크업보다 먼저 나오는 첫 이름표. standalone.js 가 같은 규칙으로 숨긴다."""
    for n in _walk(ex):
        if _is_label(n):
            return n
        if _is_ui(n):
            return None
    return None


# 미리보기 <style> 의 pv-* 배치 규칙 가운데 Armatura 배치 부품과 같은 것. 코드에는 그 부품 클래스로 바꿔 적는다(붙여 그려도 같은 배치)
STEPS = {"2", "4", "8", "12", "16", "24", "32"}


def _decls(text):
    out = {}
    for d in text.split(";"):
        if ":" in d:
            k, v = d.split(":", 1)
            out[k.strip().lower()] = re.sub(r"\s+", " ", v.strip())
    return out


# 미리보기 상자의 숨 쉴 여백(padding·min-width)은 배치가 아니므로 견줄 때 뺀다
LOOSE = {"padding", "min-width", "margin", "margin-top", "margin-bottom", "margin-block", "margin-block-start", "margin-block-end"}


def _layout_of(decls, loose=False):
    """선언이 Cluster·Stack 의 한 간격 단계와 같은 배치이면 그 클래스를 돌려준다"""
    if loose:
        decls = {k: v for k, v in decls.items() if k not in LOOSE}
    # 쪽 바탕과 같은 바탕(밀도 상자가 다시 까는 bg)은 보이지 않으므로 배치 판단에서 뺀다
    if decls.get("background") == "var(--bg)":
        decls = {k: v for k, v in decls.items() if k != "background"}
    gap = re.fullmatch(r"var\(--space-(\d+)\)", decls.get("gap", ""))
    if not gap or gap.group(1) not in STEPS:
        return None
    n = gap.group(1)
    rest = {k: v for k, v in decls.items() if k not in ("display", "gap", "flex-wrap", "align-items", "justify-content", "flex-direction",
                                                        "grid-template-columns", "justify-items")}
    if rest:
        return None
    d = decls.get("display")
    if d == "flex" and decls.get("flex-direction", "row") == "row" and "justify-items" not in decls and "grid-template-columns" not in decls:
        out = ["ui-cluster", f"ui-cluster--{n}"]
        if decls.get("flex-wrap", "nowrap") != "wrap":
            out.append("ui-cluster--nowrap")
        align = {"center": None, "flex-start": "top", "start": "top", "flex-end": "bottom", "end": "bottom", "baseline": "baseline"}
        if decls.get("align-items", "center") not in align:
            return None
        if align[decls.get("align-items", "center")]:
            out.append("ui-cluster--" + align[decls.get("align-items", "center")])
        justify = {"flex-start": None, "start": None, "center": "center", "flex-end": "end", "end": "end", "space-between": "between"}
        if decls.get("justify-content", "flex-start") not in justify:
            return None
        if justify[decls.get("justify-content", "flex-start")]:
            out.append("ui-cluster--" + justify[decls.get("justify-content", "flex-start")])
        return " ".join(out)
    column = d == "flex" and decls.get("flex-direction") == "column" and "flex-wrap" not in decls
    grid = d == "grid" and decls.get("grid-template-columns", "minmax(0, 1fr)") == "minmax(0, 1fr)" and "flex-wrap" not in decls and "flex-direction" not in decls
    if column or grid:
        out = ["ui-stack", f"ui-stack--{n}"]
        cross = decls.get("align-items" if column else "justify-items", "stretch")
        side = {"stretch": None, "start": "start", "flex-start": "start", "center": "center", "end": "end", "flex-end": "end"}
        if cross not in side or "justify-content" in decls or (grid and "align-items" in decls):
            return None
        if side[cross]:
            out.append("ui-stack--" + side[cross])
        return " ".join(out)
    return None


def _pv_rules(html):
    """미리보기 <style> 의 한 클래스 규칙(.pv-x { … })마다 선언 사전. 같은 클래스 규칙이 여럿이면 차례대로 합친다."""
    out = {}
    for m in re.finditer(r"(?m)^\s*\.(pv-[a-z0-9-]+)\s*\{([^}]*)\}", "\n".join(re.findall(r"<style[^>]*>(.*?)</style>", html, flags=re.S))):
        out[m.group(1)] = {**out.get(m.group(1), {}), **_decls(m.group(2))}
    return out


def layout_map(html):
    out = {}
    for cls, decls in _pv_rules(html).items():
        mapped = _layout_of({k: v for k, v in decls.items() if k != "min-width"})
        if mapped:
            out[cls] = mapped
    return out


def arranged(html):
    """자식을 줄·격자로 늘어놓는 pv-* 클래스(display: flex·grid). 벗기면 배치가 사라진다"""
    return {c for c, d in _pv_rules(html).items() if re.match(r"(inline-)?(flex|grid)$", d.get("display", ""))}


LABELS = {"pv-cap", "pv-dcap", "pv-name", "pv-code", "pv-title", "pv-hint", "pv-note", "pv-lead", "pv-status"}
PV_CONTROL = {"pv-control", "pv-controls", "pv-out", "pv-result", "pv-filler"}
ATTR = re.compile(r"""\s([^\s=/>"']+)(?:\s*=\s*("[^"]*"|'[^']*'|[^\s>]+))?""")
PLAIN_ATTRS = {"class", "style", "id"}
# 미리보기 스크립트만 읽는 고리 속성. 부품은 읽지 않는다(data-pv-*·data-preview-* 는 접두어로 거른다)
PREVIEW_HOOKS = {"data-example", "data-example-note", "data-example-with", "data-example-lib", "data-example-unwrap", "data-example-figure", "data-demo", "data-ago"}
# 벗기면 구조가 깨지는 태그: 목록·표·정의 목록과 그 칸. pv-* 클래스만 걷고 태그는 남긴다
STRUCTURAL = {"ul", "ol", "li", "dl", "dt", "dd", "table", "thead", "tbody", "tfoot", "tr", "td", "th", "caption", "colgroup", "col"}
# 실행하지 않는 <script type>(자료): 부품이 읽는 원문(Mermaid text/plain, JSON 등)이라 코드에 남는다
RUN_TYPES = {"", "text/javascript", "application/javascript", "module"}


def _hook(name):
    return name in PREVIEW_HOOKS or name.startswith(("data-pv-", "data-preview-"))


def _runs(n):
    return (n["attrs"].get("type") or "").strip().lower() in RUN_TYPES


def _rewrite(raw, drop, classes=None):
    """시작 태그 글자에서 drop 속성을 빼고, classes 가 있으면 class 값을 바꾼다. 남은 속성의 원래 글자는 그대로 둔다."""
    m = re.match(r"<([a-zA-Z0-9-]+)", raw)
    head, rest = m.group(0), raw[m.end():]
    tail = re.search(r"\s*/?>$", rest)
    body, close = rest[:tail.start()], rest[tail.start():].strip()
    parts = []
    for a in ATTR.finditer(body):
        name = a.group(1).lower()
        if name in drop:
            continue
        if name == "class" and classes is not None:
            if classes:
                parts.append(f' class="{" ".join(classes)}"')
            continue
        parts.append(a.group(0) if a.group(0)[0] == " " else " " + a.group(0).lstrip())
    return head + "".join(" " + p.strip() for p in parts) + close


class _Emit:
    def __init__(self, html, root, label):
        self.html, self.root, self.label = html, root, label
        self.layout = layout_map(html)
        self.arranged = arranged(html)
        self.rules = _pv_rules(html)
        # 미리보기 <style> 이 꾸미는 pv-* 클래스(자손 선택자 포함)
        self.styled = set(re.findall(r"\.(pv-[a-z0-9-]+)", "\n".join(re.findall(r"<style[^>]*>(.*?)</style>", html, flags=re.S))))
        self.problems = []

    def unwrap(self, n, pv, kids):
        """부품을 품은 pv-* 상자를 벗긴다. 자식을 줄·격자로 늘어놓던 상자(flex·grid)를 벗기면 붙여 그린 배치가 달라지므로 문제로 센다"""
        style = _decls(n["attrs"].get("style") or "")
        lays = [c for c in pv if c in self.arranged] or (["style"] if re.match(r"(inline-)?(flex|grid)$", style.get("display", "")) else [])
        # data-example-unwrap: 늘어놓기가 미리보기의 보여 주기(아이콘 목록 격자, 대화 칸 높이를 주는 상자)라 코드에는 부품만 적는다고 미리보기가 밝힌 상자
        if lays and len(kids) > 1 and "data-example-unwrap" not in n["attrs"]:
            self.problems.append(f"<{n['tag']} class=\"{' '.join(pv)}\"> 가 자식 {len(kids)}개를 늘어놓는 배치({lays[0]})인데 Stack·Cluster 로 바꿀 수 없다")
        return self.inner(n)

    def text(self, a, b):
        return re.sub(r"<!--.*?-->", "", self.html[a:b], flags=re.S)

    def inner(self, n):
        out, pos = [], n["open_end"]
        for c in n["children"]:
            out.append(self.text(pos, c["start"]))
            out.append(self.node(c))
            pos = c["end"]
        out.append(self.text(pos, n["close_start"]))
        return "".join(out)

    def keep(self, n, drop, classes=None):
        start = _rewrite(self.html[n["start"]:n["open_end"]], drop, classes)
        if n["tag"] in VOID or n["open_end"] == n["end"]:
            return start
        return start + self.inner(n) + self.html[n["close_start"]:n["end"]]

    def has_ui(self, n):
        return _is_ui(n) or any(_is_ui(d) for d in _walk(n))

    def node(self, n):
        # 실행하는 스크립트와 미리보기 스타일은 코드가 아니다. 부품이 읽는 자료(<script type="application/json">·
        # Mermaid 원문 <script type="text/plain"> 처럼 실행하지 않는 스크립트)와 그 예시를 채우는 스크립트
        # (<script data-example-script>: 표에 행을 넣는 setRows, 차트를 그리는 Armatura.chart 등)는 코드다
        if n["tag"] == "script" and ("data-example-script" in n["attrs"] or "data-example-lib" in n["attrs"]):
            return self.keep(n, {"data-example-script", "data-example-lib"})
        if n["tag"] == "script" and not _runs(n):
            return self.keep(n, set())
        if n is self.label or n["tag"] in ("style", "script") or (n["tag"] == "template" and "data-example-code" in n["attrs"]):
            return ""
        # 미리보기 조작부(pv-control: 폭 바꾸기 단추 등), 결과 칸(pv-out·pv-result: 이벤트·값을 찍는 줄), 채움 글(pv-filler: 스크롤을 만드는 본문)은 부품 마크업이 아니다
        if PV_CONTROL & set(_classes(n)):
            return ""
        cls = _classes(n)
        pv = [c for c in cls if c.startswith("pv-")]
        other = [c for c in cls if not c.startswith("pv-")]
        # 미리보기 스크립트가 잡는 고리(data-pv-*·data-preview-*·data-demo·data-ago)는 부품이 읽지 않는다
        drop = {k for k in n["attrs"] if _hook(k)}
        # 미리보기 이름표(pv- id)를 가리키는 고리만 있는 상자는 배치용이다
        meaningful = [k for k, v in n["attrs"].items() if k not in PLAIN_ATTRS | drop
                      and not (k in ("aria-labelledby", "aria-describedby") and (v or "").startswith("pv-"))]
        if n is self.root and not other and not meaningful and n["tag"] in ("div", "section"):
            # 묶음 상자가 자식 여럿을 한 간격으로 쌓는 배치(인라인 style 포함)이면 같은 간격의 Stack·Cluster 로 남긴다
            kids = [c for c in n["children"] if self.node(c).strip()]
            mapped = next((self.layout[c] for c in pv if c in self.layout), None) or _layout_of(_decls(n["attrs"].get("style") or ""), loose=True)
            if mapped and len(kids) > 1:
                return self.keep(n, drop | {"style"}, classes=mapped.split())
            return self.unwrap(n, pv, kids)
        if pv and not other:
            if n["tag"] in STRUCTURAL:
                # 목록·표(<ul class="pv-list">·<caption class="pv-cap">)는 벗기면 틀린 HTML 이 되거나 표 이름이 사라진다. 클래스만 걷는다.
                # 다만 미리보기 클래스가 꾸미던 목록(점 없음·줄 배치)은 클래스를 걷으면 점 목록이 되므로 List 같은 부품으로 바꿔야 한다
                if n["tag"] in ("ul", "ol", "dl") and any(c in self.styled for c in pv):
                    self.problems.append(f"<{n['tag']} class=\"{' '.join(pv)}\"> 는 미리보기 클래스가 꾸민 목록이다. List·MetadataList 같은 부품 클래스로 바꾼다")
                return self.keep(n, drop | {"style"}, classes=[])
            kids = [c for c in n["children"] if self.node(c).strip()]
            mapped = next((self.layout[c] for c in pv if c in self.layout), None)
            if meaningful:
                # 속성이 뜻을 가진 상자(data-density 를 단 밀도 상자 등)도 자식 여럿을 쌓는 배치면 같은 간격의 Stack·Cluster 로 남긴다
                if mapped and len(kids) > 1:
                    return self.keep(n, drop | {"style"}, classes=mapped.split())
                if [c for c in pv if c in self.arranged] and len(kids) > 1:
                    self.unwrap(n, pv, kids)
                return self.keep(n, drop | {"style"}, classes=[])
            if not self.has_ui(n):
                # 이름표·설명 글(pv-cap·pv-name 등)은 뺀다. 그 밖의 부품 없는 pv-* 요소는 내용 자리(파일 이름 등)라 클래스만 걷고 남긴다
                if LABELS & set(pv):
                    return ""
                # 바탕·테두리를 칠하던 칸(격자 칸 등)은 클래스를 걷으면 맨 글자가 된다. Card 같은 부품으로 바꿔야 한다
                if any(k.startswith(("background", "border")) and v not in ("0", "none") for c in pv for k, v in self.rules.get(c, {}).items()):
                    self.problems.append(f"<{n['tag']} class=\"{' '.join(pv)}\"> 는 미리보기 클래스가 바탕·테두리를 칠한 칸이다. Card 같은 부품 클래스로 바꾼다")
                return self.keep(n, drop | {"style"}, classes=[])
            if mapped and len(kids) > 1:
                return self.keep(n, drop, classes=mapped.split())
            # 글자를 직접 품은 상자(<p class="pv-text">글 <a>링크</a> 글</p>)는 벗기면 문단이 사라진다. 클래스만 걷는다
            if self.text(n["open_end"], n["close_start"]) and re.sub(r"<[^>]*>", "", self.direct_text(n)).strip():
                return self.keep(n, drop | {"style"}, classes=[])
            return self.unwrap(n, pv, kids)
        return self.keep(n, drop, classes=other if pv else None)

    def direct_text(self, n):
        out, pos = [], n["open_end"]
        for c in n["children"]:
            out.append(self.html[pos:c["start"]])
            pos = c["end"]
        out.append(self.html[pos:n["close_start"]])
        return re.sub(r"<!--.*?-->", "", "".join(out), flags=re.S)


# 빈 줄과 들여쓰기가 뜻을 갖는 글: pre·textarea 와 마크다운 원문. 줄을 고치지 않고 그대로 둔다
VERBATIM = re.compile(r"<(pre|textarea)\b.*?</\1>|<script\b[^>]*type=\"text/markdown\"[^>]*>.*?</script>", re.S)


def _verbatim(start):
    return start.startswith(("<pre", "<textarea")) or (start.startswith("<script") and 'type="text/markdown"' in start)


def _tidy(code):
    kept = []

    def hold(m):
        kept.append(m.group(0))
        return f"\0{len(kept) - 1}\0"
    code = VERBATIM.sub(hold, code)
    code = re.sub(r"\n[ \t]*(?=\n)", "\n", code)
    code = re.sub(r"\n{2,}", "\n", code).strip("\n")
    code = re.sub(r"\0(\d+)\0", lambda m: kept[int(m.group(1))], code)
    # 코드 안에 없는 id 를 가리키는 이름표 고리(aria-labelledby·aria-describedby)는 뺀다(이름표 요소를 걸렀다)
    ids = set(re.findall(r'\sid="([^"]+)"', code))
    code = re.sub(r'\s(?:aria-labelledby|aria-describedby)="([^"]+)"',
                  lambda m: m.group(0) if all(i in ids for i in m.group(1).split()) else "", code)
    # 쓰는 곳이 없는 pv- id 는 미리보기 전용이다
    for m in set(re.findall(r'\sid="(pv-[^"]+)"', code)):
        if len(re.findall(r'(?<![\w-])' + re.escape(m) + r'(?![\w-])', code)) == 1:
            code = code.replace(f' id="{m}"', "")
    return dedent(code)


def code_problems(source):
    """붙여 넣어도 돌지 않는 코드의 흔적: 미리보기 고리(pv-·data-preview-*·data-demo·data-ago)가 남음,
    스크립트가 채우던 빈 자리만 남음(속성도 내용도 없는 요소), 줄인 주소(…·...)"""
    out = []
    leaks = sorted(set(re.findall(r"(?<![\w-])(pv-[a-z0-9-]+|data-preview-[a-z-]+|data-demo|data-ago)(?![\w-])", source)))
    if leaks:
        out.append("미리보기 고리가 코드에 남았다: " + ", ".join(leaks))
    tree = _Tree(source)
    tree.feed(source)
    scripts = " ".join(source[n["open_end"]:n["close_start"]] for n in _walk(tree.root) if n["tag"] == "script")
    # 코드 안 스크립트가 행·내용을 채우는 예시(setRows 로 채우는 빈 <tbody> 등)는 빈 자리가 정상이다
    filled = any(n["tag"] == "script" and _runs(n) and "src" not in n["attrs"] for n in _walk(tree.root))
    for n in ([] if filled else _walk(tree.root)):
        if n["tag"] not in ("div", "section", "article", "figure", "ul", "ol", "dl", "table", "tbody", "p", "main", "nav", "aside"):
            continue
        if set(n["attrs"]) - {"id", "style"} or n["children"] or source[n["open_end"]:n["close_start"]].strip():
            continue
        if n["attrs"].get("id") and re.search(r"(?<![\w-])" + re.escape(n["attrs"]["id"]) + r"(?![\w-])", scripts):
            continue
        out.append(f"속성도 내용도 없는 빈 <{n['tag']}> 가 있다(스크립트가 채우던 자리라면 그 스크립트를 data-example-script 로 묶음 안에 둔다)")
        break
    if re.search(r"""\ssrc=["'][^"']*(\.\.\.|…)""", source):
        out.append("줄인 주소(...)가 있다")
    return out


def _lead_label(ex):
    """묶음 바로 앞 형제가 이름표면 그 묶음의 이름표다(「이름표 + 틀」을 나란히 둔 미리보기)."""
    sib = ex["parent"]["children"]
    i = next(k for k, c in enumerate(sib) if c is ex)
    return sib[i - 1] if i and _is_label(sib[i - 1]) else None


def _note(cap, name):
    """이름표 글 → 한 줄 설명. 제목과 겹치는 앞부분(「제목 — 」「눌러 보기 — 제목 (」)과 괄호를 걷는다."""
    t = cap
    if " — " in t and not t.startswith(name):
        t = t.split(" — ", 1)[1]
    # 제목 바로 뒤가 띄어쓰기·구분표·괄호일 때만 제목을 걷는다(「간격과 정렬을 바꾸고」는 문장 그대로 둔다)
    if t.startswith(name) and re.match(r"(\s|[—·:(.,]|$)", t[len(name):]):
        t = t[len(name):]
    t = re.sub(r"^\([^)]*\)\s*[—·]\s*", "", t.strip(" —-·:.,"))
    if t.startswith("(") and t.endswith(")"):
        t = t[1:-1]
    return "" if t.strip() == name else t.strip()


def preview_examples(html):
    """preview.html 의 data-example 묶음마다 {name, title, note, source}. 두 번째 값은 표시 문제 목록이다.
    문제: 묶음이 하나도 없음, 이름이 비거나 겹침, 묶음 안 묶음, 코드가 빔, 묶음 밖에 남은 부품 마크업·이름표."""
    problems = []
    if "<body" not in html:
        return [], ["<body> 가 없다"]
    tree = _Tree(html)
    tree.feed(html)
    body = next((n for n in _walk(tree.root) if n["tag"] == "body"), tree.root)
    exs = [n for n in _walk(body) if "data-example" in n["attrs"]]
    if not exs:
        problems.append("data-example 묶음이 하나도 없다")
    out, names, partners = [], set(), []
    libs = [_rewrite(html[n["start"]:n["open_end"]], {"data-example-lib"}) + "</script>"
            for n in _walk(tree.root) if n["tag"] == "script" and "data-example-lib" in n["attrs"]]
    for ex in exs:
        name = (ex["attrs"].get("data-example") or "").strip()
        if not name:
            problems.append(f"{ex['start']}번째 글자의 data-example 값이 비었다")
            continue
        if name in names:
            problems.append(f"data-example=\"{name}\" 이 둘 이상이다")
        names.add(name)
        if any(e is not ex and _contains(e, ex) for e in exs):
            problems.append(f"data-example=\"{name}\" 이 다른 묶음 안에 있다")
            continue
        label = example_label(ex)
        lead = _lead_label(ex)
        note = (ex["attrs"].get("data-example-note") or "").strip()
        if not note and (label or lead) is not None:
            note = _note(_text(html, label or lead), name)
        # data-example-with="<id> …": 묶음 밖에 둔 짝 요소(단추가 여는 대화상자·서랍·메뉴)도 이 예시의 코드다
        withs = []
        for wid in (ex["attrs"].get("data-example-with") or "").split():
            w = next((n for n in _walk(body) if n["attrs"].get("id") == wid), None)
            if w is None:
                problems.append(f"data-example=\"{name}\" 의 data-example-with 가 가리키는 id={wid} 가 없다")
            else:
                withs.append(w)
        partners.extend(withs)
        # data-example-figure: 그림만 보이는 묶음. 코드를 만들지 않는다. 설명(note)은 꼭 있어야 한다(무엇을 그렸고 실제로는 어떻게 띄우는지)
        if "data-example-figure" in ex["attrs"]:
            if not note:
                problems.append(f"data-example=\"{name}\" 은 그림만 보이는 묶음이라 data-example-note 가 있어야 한다")
            if "inert" not in ex["attrs"] or ex["attrs"].get("aria-hidden") != "true":
                problems.append(f"data-example=\"{name}\" 은 그림만 보이는 묶음이라 inert 와 aria-hidden=\"true\" 를 단다")
            out.append({"name": name, "title": name, "note": note, "source": "", "figure": True})
            continue
        # <template data-example-code> 가 있으면 그 글이 코드다(스크립트로 그리는 부품: 원문을 Armatura.markdown.render 로 넣는 글 등)
        given = next((n for n in _walk(ex) if n["tag"] == "template" and "data-example-code" in n["attrs"]), None)
        if given is not None:
            source = dedent(html[given["open_end"]:given["close_start"]])
        else:
            emit = _Emit(html, ex, label)
            source = format_html(_tidy("\n".join(emit.node(n) for n in [ex] + withs)))
            for p in dict.fromkeys(emit.problems):
                problems.append(f"data-example=\"{name}\": {p}")
        if not source.strip():
            problems.append(f"data-example=\"{name}\" 의 코드가 비었다")
            continue
        # 부품이 기대는 바깥 라이브러리(<head> 의 <script src data-example-lib>: mermaid·marked)는 코드 맨 앞에 둔다. 없으면 붙여 넣어도 그려지지 않는다
        if libs and not all(l in source for l in libs):
            source = "\n".join(libs) + "\n" + source
        problems += [f"data-example=\"{name}\": {p}" for p in code_problems(source)]
        out.append({"name": name, "title": name, "note": note, "source": source})
    inside = lambda n: any(e is n or _contains(e, n) for e in exs + partners)
    skip = {"script", "style", "template", "head"}

    def loose(n):
        for c in n["children"]:
            if c["tag"] in skip or inside(c) or PV_CONTROL & set(_classes(c)):
                continue
            if _is_ui(c) or _is_label(c):
                yield c
                continue
            yield from loose(c)
    leads = [l for l in (_lead_label(e) for e in exs) if l is not None]
    for n in loose(body):
        if any(n is l for l in leads):
            continue
        what = "이름표" if _is_label(n) else "부품 마크업"
        problems.append(f"묶음 밖 {what}: {_text(html, n)[:40] or html[n['start']:n['open_end']][:60]}")
    return out, problems


# ── 예시 코드 줄 맞춤 ──
# 미리보기 원문은 한 줄로 이어 쓴 곳도 있고 들여쓰기가 제각각이다. 코드 칸에는 덩어리 요소마다 한 줄, 두 칸 들여쓰기로 다시 적는다.
# 글자 사이 공백은 있고 없음만 지킨다(여러 칸·줄바꿈은 한 칸). pre·textarea·script 안은 원문 그대로다.
BLOCK = {"address", "article", "aside", "blockquote", "body", "caption", "colgroup", "col", "dd", "details", "dialog", "div", "dl", "dt",
         "fieldset", "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "header", "hr", "legend", "li",
         "main", "menu", "nav", "ol", "optgroup", "option", "p", "pre", "section", "select", "summary", "table", "tbody", "td",
         "template", "textarea", "tfoot", "th", "thead", "tr", "ul", "button", "input", "label", "img", "svg", "script", "progress", "meter",
         "picture", "video", "audio", "iframe", "canvas", "output"}
RAW = {"pre", "textarea", "script", "svg"}


class _Fmt(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.root = {"tag": "#root", "kids": [], "raw": ""}
        self.stack = [self.root]
        self.raw_depth = 0

    def _add(self, item):
        self.stack[-1]["kids"].append(item)

    def handle_starttag(self, tag, attrs):
        text = self.get_starttag_text()
        if self.raw_depth:
            self._add(text)
            if tag == self.stack[-1]["tag"] and tag in RAW:
                self.raw_depth += 1
            return
        node = {"tag": tag, "start": text, "kids": []}
        self._add(node)
        if tag not in VOID:
            self.stack.append(node)
            if tag in RAW:
                self.raw_depth = 1

    def handle_startendtag(self, tag, attrs):
        text = self.get_starttag_text()
        self._add(text if self.raw_depth else {"tag": tag, "start": text, "kids": []})

    def handle_endtag(self, tag):
        if self.raw_depth:
            if tag == self.stack[-1]["tag"]:
                self.raw_depth -= 1
                if not self.raw_depth:
                    self.stack.pop()
                    return
            self._add(f"</{tag}>")
            return
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i]["tag"] == tag:
                del self.stack[i:]
                return

    def handle_data(self, data):
        self._add(data)

    def handle_entityref(self, name):
        self._add(f"&{name};")

    def handle_charref(self, name):
        self._add(f"&#{name};")


def _is_block(k):
    return isinstance(k, dict) and (k["tag"] in BLOCK or any(_is_block(c) for c in k["kids"]))


def _inline(k):
    if isinstance(k, str):
        return k
    if k["tag"] in VOID:
        return k["start"]
    return k["start"] + "".join(_inline(c) for c in k["kids"]) + f"</{k['tag']}>"


def _squash(s):
    return re.sub(r"\s+", " ", s)


def _lines(k, depth, out):
    pad = "  " * depth
    if k["tag"] in RAW:
        body = "".join(c if isinstance(c, str) else _inline(c) for c in k["kids"])
        if _verbatim(k["start"]) or "\n" not in body.strip():
            out.append(pad + k["start"] + body + f"</{k['tag']}>")
        else:
            out.append(pad + k["start"])
            out += [pad + "  " + ln for ln in dedent(body).split("\n")]
            out.append(pad + f"</{k['tag']}>")
        return
    if k["tag"] in VOID:
        out.append(pad + k["start"])
        return
    elems = [c for c in k["kids"] if isinstance(c, dict)]
    bare = "".join(c for c in k["kids"] if isinstance(c, str))
    if not any(_is_block(c) for c in k["kids"]) and k["tag"] in BLOCK and len(elems) > 1 and "\n" in bare and not bare.strip():
        # 원문에서 줄을 나눠 적은 글자 요소들(배지 줄 등)은 요소마다 한 줄로 둔다
        out.append(pad + _squash(k["start"]))
        out += [pad + "  " + _squash(_inline(c)) for c in elems]
        out.append(pad + f"</{k['tag']}>")
        return
    if not any(_is_block(c) for c in k["kids"]):
        inner = _squash("".join(_inline(c) for c in k["kids"]))
        if k["tag"] in BLOCK:  # 덩어리·단추 안 앞뒤 공백은 그려지지 않는다
            inner = inner.strip()
        out.append(pad + _squash(k["start"]) + inner + f"</{k['tag']}>")
        return
    out.append(pad + _squash(k["start"]))
    _children(k["kids"], depth + 1, out)
    out.append(pad + f"</{k['tag']}>")


def _children(kids, depth, out):
    run = []

    def flush():
        text = _squash("".join(_inline(c) for c in run)).strip()
        if text:
            out.append("  " * depth + text)
        run.clear()
    for c in kids:
        if isinstance(c, dict) and _is_block(c):
            flush()
            _lines(c, depth, out)
        else:
            run.append(c)
    flush()


def format_html(code):
    p = _Fmt()
    p.feed(code)
    p.close()
    out = []
    _children(p.root["kids"], 0, out)
    return "\n".join(out)


SHAPE_NATIVE = ("disabled", "checked", "readonly", "required", "open", "selected", "multiple", "hidden")


def example_shape(source, own_classes, own_attrs):
    """예시 코드에서 모양을 정하는 이름: 부품 자기 클래스(블록·변형)와 부품이 읽는 속성. 나온 차례대로."""
    classes, attrs = [], []
    # API 표에 요소 클래스(ui-tabs__list)만 있고 블록·변형(ui-tabs·ui-tabs--segmented)이 빠진 부품도 있다. 요소 클래스의 앞 이름을 블록으로 본다
    stems = {c.split("__")[0] for c in own_classes}
    for m in re.finditer(r'\sclass="([^"]*)"', source):
        for c in m.group(1).split():
            if (c in own_classes or c.split("--")[0] in stems) and c not in classes and "__" not in c:
                classes.append(c)
    # 스크립트 안 템플릿 글(행을 그리는 문자열)은 마크업이 아니다
    tags = re.sub(r"<script\b[^>]*>.*?</script>", "", source, flags=re.S)
    values = {}
    for m in re.finditer(r"""\s([a-z][a-z0-9-]*)(?:\s*=\s*("[^"]*"|'[^']*'))?""", " ".join(re.findall(r"<[a-z][^>]*>", tags))):
        a, v = m.group(1), m.group(2)
        if a in ("class", "id", "style", "type") or not (a in own_attrs or a in SHAPE_NATIVE):
            continue
        if a not in values:
            values[a] = []
            attrs.append(a)
        # 값은 모양을 고르는 짧은 낱말(compact·open 등)일 때만 보인다. 행마다 다른 자료 값(data-value·data-key 등)은 이름만 둔다
        if v and re.fullmatch(r"""["'][a-z0-9-]{1,16}["']""", v) and a not in SHAPE_CONTENT and v not in values[a]:
            values[a].append(v)
    attrs = [a if not values[a] or len(values[a]) > 3 else " · ".join(f"{a}={v}" for v in values[a]) for a in attrs]
    # data-ui 값은 어떤 행동이 붙는지 말한다(API 표의 속성 목록에 data-ui 가 없는 부품도 있다)
    for v in re.findall(r'\sdata-ui="([a-z0-9-]+)"', tags):
        if f"data-ui={v}" not in attrs:
            attrs.append(f"data-ui={v}")
    if any(a.startswith("data-ui=") for a in attrs):
        attrs = [a for a in attrs if a != "data-ui" and not a.startswith("data-ui · ")]
    # 차트 명세(<script type="application/json" data-chart-spec>)의 맨 위 type 이 그림 종류다
    for m in re.finditer(r"<script\b[^>]*data-chart-spec[^>]*>(.*?)</script>", source, flags=re.S):
        try:
            kind = json.loads(m.group(1)).get("type")
        except (ValueError, AttributeError):
            kind = None
        if kind and f"type: {kind}" not in attrs:
            attrs.append(f"type: {kind}")
    # 부품 자기 이름이 하나도 없으면(다른 부품을 엮은 예시) 코드에 나온 부품 블록 클래스와 요소 클래스를 보인다. 배치 부품은 뺀다
    if not classes:
        for m in re.finditer(r'\sclass="([^"]*)"', tags):
            for c in m.group(1).split():
                block = c.split("__")[0].split("--")[0]
                if c.startswith("ui-") and block not in LAYOUT_BLOCKS and c not in classes and ("__" not in c or block in stems):
                    classes.append(c)
    return {"classes": classes, "attrs": attrs}


# 모양을 말하지 않는 배치·글자 부품. 다른 이름이 없을 때 끌어오는 클래스에서 뺀다
LAYOUT_BLOCKS = {"ui-stack", "ui-cluster", "ui-grid", "ui-text", "ui-icon", "ui-sr-only", "ui-root"}


# 행·칸마다 다른 자료를 담는 속성. 모양이 아니므로 값을 보이지 않는다
SHAPE_CONTENT = {"data-value", "data-key", "data-ui-open", "data-action", "data-col", "data-label", "data-detail-for", "data-for", "data-copy", "data-name",
                 "aria-label", "aria-labelledby", "aria-describedby", "aria-controls"}


# ── src/css·src/js 에서 뽑는 표 ──
CLASS_DEF = re.compile(r"\.(ui-[a-z0-9-]+(?:__[a-z0-9-]+)?(?:--[a-z0-9-]+)?)")
ATTR_CSS = re.compile(r"\[((?:data|aria)-[a-z0-9-]+)")
ATTR_JS = re.compile(r"""(?:get|set|has|remove|toggle)Attribute\(\s*["'`]((?:data|aria)-[a-z0-9-]+)|["'`\[]((?:data|aria)-[a-z0-9-]+)(?:[=\]"'`])""")
EVENT = re.compile(r"""["'`](ui-[a-z0-9-]+:[a-z0-9-]+)["'`]""")
VAR = re.compile(r"var\(--([a-z0-9-]+)")


def natural(s):
    return [int(p) if p.isdigit() else p for p in re.split(r"(\d+)", s)]


def first_mention(text_items, needle):
    """README 문장 가운데 needle 을 `코드`로 처음 부르는 문장."""
    # 먼저 그 이름만 든 `코드`(값을 붙인 `aria-busy="true"`·`.ui-x` 꼴 포함), 없으면 이름이 섞인 `코드`
    exact = re.compile(r"`\.?" + re.escape(needle) + r"(?:=[^`]*)?`")
    loose = re.compile(r"`[^`]*" + re.escape(needle) + r"(?![a-z0-9_-])[^`]*`")
    pats = [exact]
    short = re.search(r"(?:__|--)[a-z0-9-]+$", needle) if needle.startswith("ui-") else None
    if short:  # README 가 부분·변형을 줄여 부르는 꼴(`__close`, `--sm`)
        pats.append(re.compile(r"`" + re.escape(short.group(0)) + r"`"))
    pats.append(loose)
    # 「부분: `__a`, `__b`」처럼 이름만 늘어놓은 문장은 다른 문장이 하나도 없을 때만 쓴다
    listing = re.compile(r"^\s*부분\s*[:：]")
    for allow_listing in (False, True):
        for pat in pats:
            for t in text_items:
                for s in sentences(t):
                    if pat.search(s) and (allow_listing or not listing.match(s)):
                        return s.strip()
    return ""


def api_tables(name, stems, own_blocks, readme_texts, token_names, token_kind, subject_classes, block_of):
    css_files = [SRC / "css" / f"{s}.css" for s in sorted(stems) if (SRC / "css" / f"{s}.css").exists()]
    js_files = [SRC / "js" / f"{s}.js" for s in sorted(stems) if (SRC / "js" / f"{s}.js").exists()]
    css = "\n".join(re.sub(r"/\*.*?\*/", "", f.read_text(), flags=re.S) for f in css_files)
    js = "\n".join(f.read_text() for f in js_files)

    own = set()
    for f in css_files:
        o, _ = subject_classes(f.read_text())
        own |= o
    if own_blocks:
        own = {c for c in own if block_of(c) in own_blocks}
    classes = [{"name": c, "text": first_mention(readme_texts, c)} for c in sorted(own, key=lambda c: (block_of(c), c != block_of(c), "--" in c, c))]

    attrs = set(ATTR_CSS.findall(css))
    for a, b in ATTR_JS.findall(js):
        attrs.add(a or b)
    attrs -= {"data-ui", "data-theme"}
    attributes = [{"name": a, "text": first_mention(readme_texts, a)} for a in sorted(attrs)]

    events = sorted(set(EVENT.findall(js)))
    events = [{"name": e, "text": first_mention(readme_texts, e)} for e in events]

    methods = []
    for t in readme_texts:
        m = re.match(r"^\s*명령형\s*[:：]\s*(.*)", t)
        if not m:
            continue
        base = None
        for code in re.findall(r"`([^`]+)`", m.group(1)):
            full = re.match(r"(Armatura\.[A-Za-z]+)\.", code)
            if full:
                base = full.group(1)
            elif code.startswith(".") and base:
                code = base + code
            if code.startswith("Armatura.") and code not in methods:
                methods.append(code)

    used = []
    for v in VAR.findall(css):
        if v in token_names and v not in used:
            used.append(v)
    tokens = [{"name": v, "kind": token_kind(v)} for v in sorted(used, key=lambda v: (token_kind(v), natural(v)))]
    return {"classes": classes, "attributes": attributes, "events": events, "methods": methods, "tokens": tokens,
            "files": [f"src/css/{f.name}" for f in css_files] + [f"src/js/{f.name}" for f in js_files]}


# ── 구성 요소 표 ──
# 원천 둘 가운데 하나에서만 만든다. 지어낸 이름·역할 글은 없다.
#   1. README 에 부분 클래스(`__부분`)를 행 머리에 둔 표(머리가 「클래스·요소·부분 | 뜻·하는 일·역할·설명」)가 있으면 그 표의 행.
#      첫 칸이 클래스 이름(태그를 앞에 붙인 꼴 포함)만으로 된 행만 옮긴다. 속성 선택자가 든 행(상태: `tbody[aria-busy="true"]`)과
#      첫 칸에 설명 글이 붙은 행(「`td.ui-table__primary`와 같은 행의 …」)은 부분이 아니라 쓰는 법이라 뺀다.
#      `ui-table__truncate` 같은 도우미 클래스도 BEM 부분(`__`)이라 남긴다.
#   2. 없으면 「마크업」 절의 html 코드 블록. 자기 블록의 부분 클래스(ui-x__y)를 나온 차례로, 부분 안 부분은 한 단계 들여 적는다.
#      코드에 없어도 README 「부분:」 목록에 있거나 README 가 이름·역할을 준 자기 부분은 끝에 더한다(깊이 0, 요소 칸 —).
#      이름 칸은 README 가 그 부분을 「이름(`__부분`)」·「이름은 `__부분`이다」 꼴로 부른 낱말이다(표 칸·번호 목록의 글에서도 찾는다).
#      역할 칸은 그 부분이 주어인 문장(「`__foot`은 …」 「발(`__foot`)은 …」)이나 그 부분을 정의하는 문장(「날짜 구분은 `ui-chat__day`」),
#      없으면 이 부품의 부분 가운데 그 부분 하나만 부르는 문장을 「언급」으로 적는다.
#      문장 원천은 README 문단과 글머리표 항목뿐이다. 표 칸(좁은 폭 동작 표 등)과 번호 목록(순서를 말한다)의 조각은 쓰지 않는다.
#   줄인 이름(`__foot`)은 그 접미사를 가진 자기 부분이 하나뿐이고, 부품 블록이 하나이거나 그 부분이 주된 블록(코드에 먼저 나온 블록)의 것일 때 그 부분이다.
# 이름이나 역할이 있는 부분이 둘 미만이거나, 이름도 역할도 없는 행이 절반을 넘으면 표를 만들지 않는다(구성 메모 목록만 남는다).
ANATOMY_HEADS = ("클래스", "요소", "부분")
ANATOMY_ROLE_HEADS = ("뜻", "하는 일", "역할", "설명", "내용")
ANATOMY_MIN = 2
ANATOMY_EMPTY_MAX = 0.5
LISTING = re.compile(r"^\s*부분\s*[:：]")
# 「서랍 안 사이드바(`…`)」처럼 앞 낱말이 자리를 말하는 꼴은 뒤 낱말만 이름이다
PLACE_WORDS = {"안", "밖", "위", "아래", "옆", "뒤", "앞", "속", "끝의", "각"}
PARTICLE_END = re.compile(r"(은|는|이|가|을|를|의|에|와|과|로|도|만|고|며|면|서|다|해|한|된|인|게|어|아|여)$")
# README 표 첫 칸의 클래스 하나: `ui-table__sub` · `tr.ui-table__detail` · `__node--store` · `--external`
TABLE_CLASS = re.compile(r"(?:[a-z]+\.)?(?:ui-[a-z0-9-]+)?(?:__|--)[a-z0-9-]+(?:__[a-z0-9-]+)?(?:--[a-z0-9-]+)?|(?:[a-z]+\.)?ui-[a-z0-9-]+")


def anatomy_texts(sections, intro):
    """구성 요소 표의 이름·역할을 찾을 README 문장 원천: 문단, 글머리표 항목과 그 글머리표 하위 항목. 표 칸과 번호 목록은 뺀다."""
    out = []

    def take(blocks):
        for b in blocks:
            if b["t"] == "p":
                out.append(b["text"])
            elif b["t"] == "ul":
                for it in b["items"]:
                    out.append(it["text"])
                    if not it.get("subOrdered"):
                        out.extend(it["sub"])
    for _title, body in sections:
        take(parse_blocks(body))
    take(intro)
    return out


def _short_ok(part, parts, primary=""):
    """줄인 이름(`__foot`)이 이 부분 하나만 가리키는가. 자기 부분 가운데 그 접미사가 하나뿐이고, 부품의 블록이 하나이거나
    그 부분이 주된 블록(「마크업」 코드에 먼저 나온 블록, Chat 의 ui-chat)의 것일 때다.
    블록이 여럿인 부품의 README 는 다른 블록이나 다른 부품의 같은 이름 부분도 줄여 부른다(Page 의 `__row` 는 FormLayout 의 줄이다)."""
    tail = part.split("__", 1)[1]
    if sum(1 for p in parts if p.split("__", 1)[1] == tail) != 1:
        return False
    return len({p.split("__")[0] for p in parts}) == 1 or part.split("__")[0] == primary


def _part_code(part, short_ok, variants=True):
    """README 가 부분 하나만 부르는 `코드` 꼴: `ui-card__foot` · `.ui-card__foot` · `a.ui-list__row` · 변형 붙은 꼴, short_ok 이면 `__foot` 도."""
    names = [re.escape(part)]
    if short_ok:
        names.append(re.escape("__" + part.split("__", 1)[1]))
    tail = r"(?:--[a-z0-9-]+)?(?:\[[^\]`]*\])?" if variants else ""
    return r"`(?:[a-z]+)?\.?(?:" + "|".join(names) + r")" + tail + "`"


def _name_words(words):
    words = words.split(" ")
    if len(words) == 3:  # 「한 줄 설명」: 앞 수 관형사는 낱말과 한 이름이다
        return " ".join(words) if not PARTICLE_END.search(words[1]) else " ".join(words[2:])
    if len(words) == 2 and (words[0] in PLACE_WORDS or PARTICLE_END.search(words[0]) or not re.fullmatch(r"[가-힣]+", words[0])):
        words = words[1:]
    return " ".join(words)


def _define_pat(part, short_ok):
    """「날짜 구분은 `ui-chat__day`」「근거는 `ui-chat__cite` 단추다」처럼 낱말이 그 부분을 정의하는 꼴. 변형 붙은 꼴(`--success`)은 아니다."""
    return re.compile(r"(?:^|(?<=[\s(「,]))((?:[가-힣]+ )?[가-힣]+(?:·[가-힣]+)*)(?:은|는) " + _part_code(part, short_ok, variants=False)
                      + r"(?=(?:이)?다(?:\.|\s|$)|,| [가-힣]+(?:이)?다(?:\.|$))")


def part_name(texts, part, short_ok):
    """「발(`__foot`)」「가격(`ui-card__price`)은」처럼 괄호 안이 이 부분의 코드 하나뿐인 자리의 앞 낱말(둘까지),
    없으면 「날짜 구분은 `ui-chat__day`」처럼 그 부분을 정의하는 낱말."""
    code = _part_code(part, short_ok)
    pat = re.compile(r"(?:^|(?<=[\s(「,]))((?:(?:한|두|세|네) )?(?:[가-힣A-Za-z]+ )?[가-힣]+(?:·[가-힣]+)*)\(" + code + r"(?:,[^)`]*)?\)")
    for t in texts:
        m = pat.search(t)
        if m:
            return _name_words(m.group(1))
    define = _define_pat(part, short_ok)
    for t in texts:
        m = define.search(t)
        if m:
            return _name_words(m.group(1))
    return ""


def part_role(texts, part, short_ok, parts=(), primary=""):
    """(문장, 종류). 종류 role 은 그 부분이 주어인 문장(「`__foot`은 …」「발(`__foot`)은 …」)이나 정의하는 문장(「날짜 구분은 `ui-chat__day`」),
    mention 은 이 부품의 부분 가운데 그 부분 하나만 부르는 문장이다. 「부분: …」처럼 이름만 늘어놓은 문장은 쓰지 않는다."""
    code = _part_code(part, short_ok)
    # 「`__foot`은」 「`__foot`(설명)은」 「발(`__foot`)은」
    subject = re.compile(code + r"(?:\([^)]*\))?\)?(?:은|는|이|가)(?=\s|$)")
    define = _define_pat(part, short_ok)
    plain = re.compile(code)
    others = [re.compile(_part_code(p, _short_ok(p, parts, primary))) for p in parts if p != part]
    cands = [s.strip() for t in texts for s in sentences(t) if not LISTING.match(s)]
    for s in cands:
        if subject.search(s) or define.search(s):
            return s, "role"
    for s in cands:
        if plain.search(s) and not any(o.search(s) for o in others):
            return s, "mention"
    return "", ""


def _code_parts(code, parts):
    """html 코드 블록에서 parts(자기 부분 클래스)를 나온 차례로 [(부분, 태그, 깊이)]. 깊이는 감싼 부분의 수다."""
    tree = _Tree(code)
    try:
        tree.feed(code)
    except (AssertionError, ValueError):
        return []
    out, seen = [], set()

    def visit(n, depth):
        mine = [c.split("--")[0] for c in _classes(n) if c.split("--")[0] in parts]
        for p in mine:
            if p not in seen:
                seen.add(p)
                out.append((p, n["tag"], depth))
        for c in n["children"]:
            visit(c, depth + 1 if mine else depth)
    visit(tree.root, 0)
    return out


def _table_row_classes(cell):
    """README 표 첫 칸이 클래스 이름만으로 되어 있으면 그 이름들, 아니면 None(상태 선택자·설명 글이 든 행)."""
    codes = re.findall(r"`([^`]+)`", cell)
    rest = re.sub(r"`[^`]+`", "", cell)
    if not codes or re.sub(r"[\s·,]", "", rest) or not all(TABLE_CLASS.fullmatch(c) for c in codes):
        return None
    if "__" not in codes[0]:
        return None
    return codes


def _listed_parts(texts, parts, primary=""):
    """README 「부분: `ui-card__head` · …」 목록에 든 자기 부분, 적힌 차례."""
    out = []
    for t in texts:
        for s in sentences(t):
            if not LISTING.match(s):
                continue
            for code in re.findall(r"`([^`]+)`", s):
                code = re.sub(r"^[a-z]+\.|^\.", "", code)
                hit = code if code in parts else next((p for p in parts if code.startswith("__") and p.endswith(code) and _short_ok(p, parts, primary)), None)
                if hit and hit not in out:
                    out.append(hit)
    return out


def anatomy_table(sections, own_classes, texts, name_texts=None):
    """구성 요소 표 {source, rows} 또는 None.
    README 표면 head 와 rows [{cell, text, classes}], 마크업이면 rows [{part, tag, depth, name, text, kind}](kind 는 role·mention·빈 값)."""
    parts = sorted({c.split("--")[0] for c in own_classes if "__" in c})
    if not parts:
        return None
    # 1. README 의 부분 표
    block_name = {p.split("__")[0] for p in parts}
    one_block = next(iter(block_name)) if len(block_name) == 1 else ""
    for title, body in sections:
        for b in parse_blocks(body):
            if b["t"] != "table" or len(b["head"]) < 2 or b["head"][0].strip() not in ANATOMY_HEADS or b["head"][1].strip() not in ANATOMY_ROLE_HEADS:
                continue
            rows = []
            for r in b["rows"]:
                if len(r) < 2:
                    continue
                codes = _table_row_classes(r[0])
                if codes is None:
                    continue
                # 복사 값은 태그를 뗀 클래스 이름. 줄인 이름(`__node`)은 블록이 하나인 부품에서 온 이름으로 채운다
                copy = []
                for code in codes:
                    cls = re.sub(r"^[a-z]+\.", "", code)
                    if cls.startswith("__") and one_block:
                        cls = one_block + cls
                    copy.append({"show": code, "copy": cls})
                rows.append({"cell": r[0], "text": r[1], "classes": copy})
            if len(rows) >= ANATOMY_MIN:
                return {"source": f"README 「{title}」 절의 표", "head": b["head"][:2], "rows": rows}
    # 2. 마크업 코드 블록
    found = []
    for title, body in sections:
        if title != "마크업":
            continue
        for b in parse_blocks(body):
            if b["t"] == "code" and b["lang"] == "html":
                for p, tag, depth in _code_parts(b["text"], set(parts)):
                    if p not in [f[0] for f in found]:
                        found.append((p, tag, depth))

    primary = found[0][0].split("__")[0] if found else ""

    def row(p, tag, depth):
        ok = _short_ok(p, parts, primary)
        text, kind = part_role(texts, p, ok, parts, primary)
        return {"part": p, "tag": tag, "depth": min(depth, 3), "name": part_name(name_texts or texts, p, ok), "text": text, "kind": kind}
    rows = [row(p, tag, depth) for p, tag, depth in found]
    have = {r["part"] for r in rows}
    # 코드에 없는 부분: README 「부분:」 목록에 있는 것, 그다음 README 가 이름·역할을 준 것(이름 차례)
    for p in _listed_parts(texts, parts, primary):
        if p not in have:
            rows.append(row(p, "", 0))
            have.add(p)
    for p in parts:
        if p not in have:
            r = row(p, "", 0)
            if r["name"] or r["kind"] == "role":
                rows.append(r)
                have.add(p)
    told = [r for r in rows if r["name"] or r["text"]]
    if len(told) < ANATOMY_MIN or len(rows) - len(told) > len(rows) * ANATOMY_EMPTY_MAX:
        return None
    # 이름·역할이 없는 부분도 행으로 둔다. 감싸는 부분을 빼면 들여쓰기(안에 든 관계)가 읽히지 않는다
    return {"source": "README 「마크업」 절의 코드와 문장", "rows": rows}


def anatomy_notes(items, table):
    """구성 메모: 표가 있으면 「부분:」 목록 문장과 표의 역할 칸에 들어간 문장을 문장 단위로 뺀다. 남은 글이 없는 항목은 지운다."""
    if not table:
        return items
    used = {(r.get("text") or "").strip() for r in table["rows"]} - {""}
    out = []
    for it in items:
        if LISTING.match(it["text"]):
            continue
        whole = sentences(it["text"])
        kept = [s for s in whole if s.strip() not in used]
        if not kept and not it.get("sub"):
            continue
        if len(kept) == len(whole):
            out.append(it)
            continue
        # 뺀 문장이 부른 부분 이름은 이름표 줄(parts)로 이어 받는다. 남은 문장만으로는 어느 부분 이야기인지 흐려진다
        gone = " ".join(s for s in whole if s.strip() in used)
        names = []
        for code in re.findall(r"`([^`]+)`", gone):
            for v in re.findall(r"(?:ui-[a-z0-9-]+)?__[a-z0-9-]+", code):
                if v not in names:
                    names.append(v)
        out.append({**it, "text": " ".join(s.strip() for s in kept), "parts": names})
    return out


# ── 색 대비 ──
# 부품의 CSS 규칙이 읽는 색 토큰 가운데 scripts/check_contrast.py 의 pairs() 가 짝으로 재는 조합.
# 규칙의 몫: 주어 조각의 첫 클래스 블록이 다른 부품의 블록이면 그 부품 몫이다(tooltip.css 의 `.ui-kbd` 는 Kbd).
# 다른 부품 클래스 안에서 꾸미는 문맥 규칙(`.ui-tooltip .ui-kbd`)과 클래스가 없는 규칙은 그 파일 부품의 몫이다.
# 글자·선 토큰과 바탕 토큰이 같은 부품 규칙에 나오면 짝으로 넣는다(두 색이 실제로 한 자리에서 겹치는지는 보지 않는다).
# 글자·선 토큰의 짝 바탕이 그 부품 규칙에 하나도 없으면 쪽 바탕(PAGE_BG) 위에서 잰다(page: true).
# 값은 같은 계산식(tokens_lib.contrast)으로 기본 프리셋의 두 테마에서 잰다.
WCAG = {4.5: ("1.4.3", "글자 대비(최소)"), 3: ("1.4.11", "텍스트 아닌 대비")}
PAGE_BG = ("bg", "surface")
CSS_RULE = re.compile(r"([^{}]+)\{([^{}]*)\}")
CLASS_SEL = re.compile(r"\.(ui-[a-z0-9_-]+)")


def _block(cls):
    return re.split(r"__|--", cls.rstrip("-"))[0]


def rule_owners(prelude):
    """규칙 선택자마다 몫: 주어 조각 첫 클래스의 블록, 문맥 규칙·클래스 없는 규칙은 None(파일 몫)."""
    p = re.sub(r"\([^()]*(?:\([^()]*\)[^()]*)*\)", "", prelude)
    owners = set()
    for sel in p.split(","):
        bits = [x for x in re.split(r"[\s>+~]+", sel.strip()) if x]
        at = next((i for i in range(len(bits) - 1, -1, -1) if CLASS_SEL.search(bits[i])), None)
        if at is None or CLASS_SEL.search(" ".join(bits[:at])):
            owners.add(None)
        else:
            owners.add(_block(CLASS_SEL.findall(bits[at])[0]))
    return owners


def css_rule_index(css_dir):
    """src/css 의 가장 안쪽 규칙마다 (파일 줄기, 몫 집합, 읽는 토큰). @media 안 규칙도 든다."""
    out = []
    for f in sorted(Path(css_dir).glob("*.css")):
        css = re.sub(r"/\*.*?\*/", "", f.read_text(), flags=re.S)
        for m in CSS_RULE.finditer(css):
            prelude = m.group(1).strip()
            if not prelude or prelude.startswith("@"):
                continue
            toks = VAR.findall(m.group(2))
            if toks:
                out.append((f.stem, rule_owners(prelude), toks))
    return out


def rule_tokens(rules, stems, blocks, claimed, keep):
    """이 부품 몫 규칙이 읽는 토큰(keep 에 든 것만, 처음 나온 차례). claimed 는 어느 부품이든 미리보기에서 쓴 블록."""
    used = []
    for stem, owners, toks in rules:
        mine = any((o in blocks) if (o is not None and o in claimed) else (stem in stems) for o in owners)
        if mine:
            used += [t for t in toks if t in keep and t not in used]
    return used


def contrast_rows(color_tokens, pairs, measure):
    used = set(color_tokens)
    out, seen = [], set()

    def put(fg, bg, need, page):
        seen.add((fg, bg))
        sc, title = WCAG.get(need, ("", ""))
        out.append({"fg": fg, "on": bg, "need": need, "wcag": sc, "wcagTitle": title, "page": page, **measure(fg, bg)})
    for fg, bg, need in pairs:
        if fg in used and bg in used and (fg, bg) not in seen:
            put(fg, bg, need, False)
    partners = {}
    for fg, bg, need in pairs:
        partners.setdefault(fg, []).append((bg, need))
    for fg in [p[0] for p in pairs]:
        if fg not in used or any(bg in used for bg, _ in partners[fg]):
            continue
        for bg, need in partners[fg]:
            if bg in PAGE_BG and (fg, bg) not in seen:
                put(fg, bg, need, True)
    return out


# ── CHANGELOG ──


def changelog_entries():
    text = (ROOT / "CHANGELOG.md").read_text()
    date, section, head, out = "", "", None, []
    for line in text.split("\n"):
        if line.startswith("## "):
            # ## 절 제목은 날짜(2026-12-08)다. 변경 기록 쪽(guides.py changelog)과 같은 이름이다
            date, section, head = line[3:].strip(), "", None
            continue
        if line.startswith("### "):
            section, head = line[4:].strip(), None
            continue
        if not date:
            continue
        if line.startswith("|"):
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            if all(re.fullmatch(r":?-{2,}:?", c) for c in cells):
                continue
            if head is None:
                head = cells
                continue
            out.append({"date": date, "section": section, "text": cells[0],
                        "action": cells[1] if len(cells) > 1 else "", "actionLabel": head[1] if len(head) > 1 else ""})
        elif line.startswith("- "):
            out.append({"date": date, "section": section, "text": line[2:].strip(), "action": "", "actionLabel": ""})
        elif line.startswith("  ") and out and line.strip():
            out[-1]["text"] += " " + line.strip()
        elif not line.strip():
            head = None if not line.startswith("|") else head
    return out


def changes_for(name, blocks, entries):
    pats = [re.compile(r"`" + re.escape(name) + r"`"), re.compile(r"\*\*" + re.escape(name) + r"[:：]")]
    # 블록 자신·__부분·--변형(ui-btn, ui-btn--sm). ui-btn-group 같은 다른 블록은 걸리지 않는다
    pats += [re.compile(r"(?<![a-z0-9-])" + re.escape(b) + r"(?=--|__|[^a-z0-9-]|$)") for b in blocks]
    return [e for e in entries if any(p.search(e["text"]) or p.search(e["action"]) for p in pats)]


# ── 한 부품의 상세 ──


def component_doc(name, source, preview_html, names, marks, stems, helpers):
    intro, sections = split_readme(source)
    doc = {k: [] for k in ("overview", "when", "whenNot", "whenRest", "anatomy", "variantNotes", "do", "dont",
                           "keys", "a11y", "narrow", "code", "codeNotes", "consumer", "more",
                           "behavior", "motion", "doMore", "dontMore")}
    doc["doExample"] = doc["dontExample"] = ""
    doc["overview"] += intro
    behavior_texts = []
    readme_texts = []

    for title, body in sections:
        blocks = parse_blocks(body)
        key = re.sub(r"\s*\([^)]*\)\s*$", "", title)
        for it in items_of(blocks):
            readme_texts.append(it["text"])
            readme_texts += it["sub"]
        readme_texts += [b["text"] for b in blocks if b["t"] == "p"]
        readme_texts += [" ".join(r) for b in blocks if b["t"] == "table" for r in b["rows"]]
        if title == "언제 쓰나":
            # README 가 「### 쓰지 않을 때」 소제목으로 직접 가른 것만 두 칸으로 나눈다. 글을 읽어 짐작하지 않는다.
            # 소제목 앞은 쓸 때, 뒤는 다음 소제목(Diagram 「그리기 전에」)까지 쓰지 않을 때, 그 뒤는 소제목째 남는다
            part = "when"
            for b in blocks:
                if b["t"] == "h3":
                    part = "whenNot" if b["text"] == "쓰지 않을 때" else "whenRest"
                    if part == "whenNot":
                        continue
                doc[part].append(b)
        elif title == "마크업" or title == "클래스":
            for b in blocks:
                if b["t"] in ("ul", "ol"):
                    for it in b["items"]:
                        t = it["text"]
                        if re.search(r"`[^`]*__[a-z]", t) and not re.match(r"^\s*(변형|크기)\s*[:：]", t):
                            doc["anatomy"].append(it)
                        elif re.search(r"`[^`]*--[a-z]|aria-|disabled|data-state|변형|상태", t):
                            doc["variantNotes"].append(it)
                        else:
                            doc["codeNotes"].append({"t": "ul", "items": [it]})
                elif b["t"] == "code":
                    doc["code"].append(b)
                else:
                    doc["codeNotes"].append(b)
        elif title == "행동":
            rest = []
            for b in blocks:
                if b["t"] not in ("ul", "ol"):
                    rest.append(b)
                    continue
                kept = []
                for it in b["items"]:
                    t = it["text"]
                    rows = keyboard_rows(t)
                    doc["keys"] += rows
                    behavior_texts.append(t)
                    if re.match(r"^\s*키보드\s*[:：]", t):
                        continue
                    if A11Y.search(t) and not re.match(r"^\s*명령형", t):
                        doc["a11y"].append(it)
                        continue
                    kept.append(it)
                if kept:
                    rest.append({"t": b["t"], "items": kept})
            if rest:
                doc["behavior"] += rest
        elif SECTION_MAP.get(key) in ("do", "dont"):
            kind = SECTION_MAP[key]
            doc[kind] += items_of(blocks)
            doc.setdefault(kind + "Title", title)
            # 절 안의 ```html 덩어리는 DoDont 그림 칸(__example)에 그릴 예시 마크업이다. 목록 첫 항목을 그린다
            figs = [b for b in blocks if b["t"] == "code" and b["lang"] == "html"]
            if figs:
                doc[kind + "Example"] = figs[0]["text"]
            extra = [b for b in blocks if b["t"] not in ("ul", "ol") and b not in figs[:1]]
            if extra:
                doc[kind + "More"] += extra
        elif SECTION_MAP.get(key) == "a11y":
            for it in items_of(blocks):
                doc["keys"] += keyboard_rows(it["text"])
                doc["a11y"].append(it)
            for b in blocks:
                if b["t"] == "p":
                    doc["keys"] += keyboard_rows(b["text"])
                    doc["a11y"].append({"text": b["text"], "sub": []})
        elif SECTION_MAP.get(key) == "narrow":
            # 좁은 폭 절은 화면 모양을 말한다. 이름 있는 키가 나오는 문장만 키 행이 된다(화살표 아이콘·점검 메모는 뺀다)
            doc["narrow"] += blocks
            for it in items_of(blocks):
                doc["keys"] += keyboard_rows(it["text"], named_only=True)
        elif SECTION_MAP.get(key) == "overview":
            doc["overview"] += blocks
        elif SECTION_MAP.get(key) == "anatomy":
            doc["anatomy"] += items_of(blocks) + [{"text": b["text"], "sub": []} for b in blocks if b["t"] == "p"]
        elif title == "소비자가 주는 것":
            doc["consumer"] += blocks
        elif title == "움직임":
            doc["motion"] += blocks
        else:
            doc["more"].append({"title": title, "blocks": blocks})

    # 같은 문장에서 나온 같은 키 행은 하나로
    seen, keys = set(), []
    for r in doc["keys"]:
        k = (tuple(r["keys"]), r["text"])
        if k not in seen:
            seen.add(k)
            keys.append(r)
    doc["keys"] = keys

    readme_all = readme_texts + [b["text"] for b in intro if b["t"] == "p"]
    doc["api"] = helpers["api"](name, stems, marks.get("blocks", set()), readme_all)
    doc["parts"] = anatomy_table(sections, [c["name"] for c in doc["api"]["classes"]], anatomy_texts(sections, intro), readme_all)
    doc["anatomy"] = anatomy_notes(doc["anatomy"], doc["parts"])
    if "contrast" in helpers:
        doc["colorTokens"], doc["contrast"] = helpers["contrast"](stems, marks.get("blocks", set()))
    examples, problems = preview_examples(preview_html)
    own_classes = {c["name"] for c in doc["api"]["classes"]}
    own_attrs = {a["name"] for a in doc["api"]["attributes"]}
    for e in examples:
        e["shape"] = example_shape(e["source"], own_classes, own_attrs)
        # 예시 틀의 한 줄 설명은 이름표 설명이나 모양 이름 중 하나는 있어야 한다
        if not e.get("note") and not e["shape"]["classes"] and not e["shape"]["attrs"]:
            problems.append(f'data-example="{e["name"]}": 한 줄 설명이 비었다. data-example-note 를 달거나 부품 클래스·속성이 코드에 보이게 한다')
    doc["examples"] = examples
    # DoDont 그림 칸: 목록이 있는 칸은 예시 마크업도 있어야 한다
    for kind, title in (("do", "해야 할 것"), ("dont", "하지 말 것")):
        if doc[kind] and not doc[kind + "Example"]:
            problems.append(f"README 「{title}」 절에 그림 칸 예시 마크업(```html)이 없다")
    doc["problems"] = problems

    # 관련 부품: README 글(코드 블록 밖)에 나오는 다른 부품 이름, 처음 나온 차례
    plain = re.sub(r"```.*?```", "", source, flags=re.S)
    found = []
    for m in re.finditer(r"(?<![A-Za-z])(" + "|".join(sorted((re.escape(n) for n in names if n != name), key=len, reverse=True)) + r")(?![A-Za-z])", plain):
        if m.group(1) not in found:
            found.append(m.group(1))
    doc["related"] = found
    doc["changes"] = changes_for(name, sorted(marks.get("blocks", set())), helpers["changes"])
    doc["mappedFrom"] = [t for t, _ in sections]
    return doc
