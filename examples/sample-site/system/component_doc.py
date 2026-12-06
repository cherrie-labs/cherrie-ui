"""컴포넌트 상세 쪽(component.html)의 표준 절을 만든다(build.py 가 부른다). 표준 라이브러리만 쓴다.

부품마다 README 절 이름이 달라도 상세 쪽은 같은 차례로 보인다.
  개요 → 언제 쓰나 → 구성 → 변형과 상태 → 해야 할 것과 하지 말 것 → 접근성과 키보드 → 휴대폰 모양 → 코드
  → 클래스·속성·이벤트·토큰 → 관련 부품 → 샘플에서 쓴 곳 → 변경 기록 → 더 읽기
글은 모두 원천(README.md·preview.html·src/css·src/js·tokens.json·CHANGELOG.md)에서 뽑는다. 원천이 없는 절은 비워 두고 화면이 숨긴다.
README 절 → 표준 절 이어 붙이기는 SECTION_MAP 이고, 여기에 없는 절은 「더 읽기」에 남는다."""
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
    "마크업": None,
    "클래스": "code",
    "해야 할 것": "do",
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
        if not line.strip():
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

# ── 미리보기의 절(pv-cap) ──
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}


class _Tree(HTMLParser):
    def __init__(self, text):
        super().__init__(convert_charrefs=True)
        self.text = text
        self.line_at = [0]
        for ln in text.split("\n"):
            self.line_at.append(self.line_at[-1] + len(ln) + 1)
        self.root = {"tag": "#root", "attrs": {}, "children": [], "parent": None, "start": 0, "end": len(text)}
        self.cur = self.root

    def _pos(self):
        line, col = self.getpos()
        return self.line_at[line - 1] + col

    def handle_starttag(self, tag, attrs):
        start = self._pos()
        end = self.text.index(">", start) + 1
        node = {"tag": tag, "attrs": dict(attrs), "children": [], "parent": self.cur, "start": start, "end": end}
        self.cur["children"].append(node)
        if tag not in VOID:
            self.cur = node

    def handle_startendtag(self, tag, attrs):
        start = self._pos()
        end = self.text.index(">", start) + 1
        self.cur["children"].append({"tag": tag, "attrs": dict(attrs), "children": [], "parent": self.cur, "start": start, "end": end})

    def handle_endtag(self, tag):
        node = self.cur
        while node is not self.root and node["tag"] != tag:
            node = node["parent"]
        if node is self.root:
            return
        node["end"] = self.text.index(">", self._pos()) + 1
        self.cur = node["parent"]


def _classes(n):
    return (n["attrs"].get("class") or "").split()


def _walk(n):
    for c in n["children"]:
        yield c
        yield from _walk(c)


def _is_label(n):
    """절 이름표 후보: pv-cap 이면서 표 제목(<caption>)이 아닌 것."""
    return "pv-cap" in _classes(n) and n["tag"] != "caption"


def preview_sections(html):
    """preview.html 의 절 이름표마다 {caption, source}. components/standalone.js 의 ?section=<번호> 와 같은 규칙으로 절을 고른다:
    절 이름표는 <caption> 이 아니고, 앞선 이름표의 절 안에 들지 않은 pv-cap 이다(절 안의 그림 이름표·줄 안 이름표는 내용이다).
    부모의 바로 아래 이름표가 그것 하나뿐이면 부모 전체, 여럿이면 이름표부터 다음 이름표 앞까지의 형제들이 절이다.
    코드(source)는 그 마크업에서 이름표를 빼고, 미리보기 배치용 감싸개(class 가 pv-* 뿐이거나 없는 section·div) 하나만 있으면 벗긴다.
    코드가 비는 절은 만들지 않는다."""
    if "<body" not in html:
        return []
    tree = _Tree(html)
    tree.feed(html)
    claimed, out = [], []
    labels = (n for n in _walk(tree.root) if _is_label(n))
    index = 0
    for cap in labels:
        if any(k is cap or _contains(k, cap) for k in claimed):
            continue
        parent = cap["parent"]
        sib = parent["children"]
        if sum(1 for c in sib if _is_label(c)) == 1:
            nodes = [parent]
        else:
            nodes = [cap]
            for n in sib[sib.index(cap) + 1:]:
                if _is_label(n):
                    break
                nodes.append(n)
        claimed += nodes
        source = _source(html, nodes, cap)
        # index 는 ?section=<번호> 의 번호다. 코드가 빈 절도 차례는 센다(standalone.js 와 맞춘다)
        if source.strip():
            out.append({"caption": _caption(html, cap), "source": source, "index": index})
        index += 1
    return out


def _caption(html, cap):
    inner = html[cap["start"]:cap["end"]]
    inner = re.sub(r"<[^>]+>", "", inner)
    return re.sub(r"\s+", " ", inner).strip()


def _layout_only(n):
    cls = _classes(n)
    return n["tag"] in ("section", "div") and all(c.startswith("pv-") for c in cls) and not any(k != "class" for k in n["attrs"])


def _source(html, nodes, cap):
    # 감싸개 하나뿐이면 벗긴다(이름표는 빼고 센다)
    while len(nodes) == 1 and _layout_only(nodes[0]):
        kids = [c for c in nodes[0]["children"] if c is not cap and c["tag"] not in ("script", "style")]
        if not kids:
            break
        nodes = kids
    parts = []
    for n in nodes:
        if n is cap or n["tag"] in ("script", "style"):
            continue
        piece = html[n["start"]:n["end"]]
        if _contains(n, cap):
            piece = html[n["start"]:cap["start"]] + html[cap["end"]:n["end"]]
        lead = html.rfind("\n", 0, n["start"]) + 1
        parts.append(html[lead:n["start"]].replace(html[lead:n["start"]].lstrip(), "") + piece)
    text = "\n".join(parts)
    text = re.sub(r"\n[ \t]*\n", "\n", text)
    return dedent(text)


def _contains(n, target):
    return any(d is target for d in _walk(n))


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


# ── CHANGELOG ──


def changelog_entries():
    text = (ROOT / "CHANGELOG.md").read_text()
    release, section, head, out = "", "", None, []
    for line in text.split("\n"):
        if line.startswith("## "):
            release, section, head = line[3:].strip(), "", None
            continue
        if line.startswith("### "):
            section, head = line[4:].strip(), None
            continue
        if not release:
            continue
        if line.startswith("|"):
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            if all(re.fullmatch(r":?-{2,}:?", c) for c in cells):
                continue
            if head is None:
                head = cells
                continue
            out.append({"release": release, "section": section, "text": cells[0],
                        "action": cells[1] if len(cells) > 1 else "", "actionLabel": head[1] if len(head) > 1 else ""})
        elif line.startswith("- "):
            out.append({"release": release, "section": section, "text": line[2:].strip(), "action": "", "actionLabel": ""})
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
    doc = {k: [] for k in ("overview", "when", "anatomy", "variantNotes", "do", "dont",
                           "keys", "a11y", "narrow", "code", "codeNotes", "consumer", "more")}
    doc["overview"] += intro
    behavior_texts = []
    readme_texts = []

    for title, body in sections:
        blocks = parse_blocks(body)
        for it in items_of(blocks):
            readme_texts.append(it["text"])
            readme_texts += it["sub"]
        readme_texts += [b["text"] for b in blocks if b["t"] == "p"]
        readme_texts += [" ".join(r) for b in blocks if b["t"] == "table" for r in b["rows"]]
        if title == "언제 쓰나":
            # 「쓸 때」와 「쓰지 않을 때」로 가르지 않는다. 한 항목에 둘이 섞이는 README 가 많아 가르면 추정이 된다. README 차례 그대로 둔다
            doc["when"] += blocks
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
                doc["more"].append({"title": "행동", "blocks": rest})
        elif SECTION_MAP.get(title) in ("do", "dont"):
            doc[SECTION_MAP[title]] += items_of(blocks)
            extra = [b for b in blocks if b["t"] not in ("ul", "ol")]
            if extra:
                doc["more"].append({"title": title, "blocks": extra})
        elif SECTION_MAP.get(title) == "a11y":
            for it in items_of(blocks):
                doc["keys"] += keyboard_rows(it["text"])
                doc["a11y"].append(it)
            for b in blocks:
                if b["t"] == "p":
                    doc["keys"] += keyboard_rows(b["text"])
                    doc["a11y"].append({"text": b["text"], "sub": []})
        elif SECTION_MAP.get(title) == "narrow":
            # 좁은 폭 절은 화면 모양을 말한다. 이름 있는 키가 나오는 문장만 키 행이 된다(화살표 아이콘·점검 메모는 뺀다)
            doc["narrow"] += blocks
            for it in items_of(blocks):
                doc["keys"] += keyboard_rows(it["text"], named_only=True)
        elif SECTION_MAP.get(title) == "overview":
            doc["overview"] += blocks
        elif SECTION_MAP.get(title) == "anatomy":
            doc["anatomy"] += items_of(blocks) + [{"text": b["text"], "sub": []} for b in blocks if b["t"] == "p"]
        elif title == "소비자가 주는 것":
            doc["consumer"] += blocks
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

    doc["sections"] = preview_sections(preview_html)
    readme_all = readme_texts + [b["text"] for b in intro if b["t"] == "p"]
    doc["api"] = helpers["api"](name, stems, marks.get("blocks", set()), readme_all)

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
