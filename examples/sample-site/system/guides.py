"""안내 쪽(시작하기·기초·패턴·문구·변경 기록·기여)의 데이터를 만든다(build.py 가 부른다). 표준 라이브러리만 쓴다.

글은 모두 저장소 원천에서 옮긴다. 이 파일은 마크다운을 블록 목록으로 바꾸고, 원천에서 사실을 뽑아 붙이기만 한다.
  - 시작하기: USING.md 전체와 규칙 요약 파일(scripts/build_rules.py 가 만드는 dist/AGENTS.armatura.md 의 글)
  - 기초: README.md 「시각 원칙」의 절과 「접근성」「아이콘」, tokens.json, CHANGELOG.md 의 새 토큰 줄,
          src/css(토큰을 읽는 부품), vendor/phosphor(아이콘), dist 색인(아이콘을 쓰는 부품)
  - 패턴: patterns.md 의 절. 절 글에 나오는 부품·화면 견본·샘플 이름, 그 패턴을 「」로 부르는 부품 README
  - 문구: copy.md 의 절. 「쓴다」「쓰지 않는다」「대신」 열이 있는 표만 해야 할 것·하지 말 것 짝으로 바꾼다
  - 변경 기록: CHANGELOG.md 의 판(## 절)
  - 기여: SYNC.md, README.md 「저장소 지도」「변형하고 확장하는 법」, 부품 README 절 이름 통계, preview.html 첫 줄

블록 꼴: {"t": "h", "level", "text", "id"} · {"t": "p", "text"} · {"t": "ul"|"ol", "items": [{"num"?, "blocks"}]}
        · {"t": "table", "head", "rows"} · {"t": "code", "lang", "text", "file"?, "label"?} · {"t": "quote", "blocks"}
        · {"t": "dodont", "context"?, "rows": [{"context"?, "do", "dont"}]}"""
import re
import sys
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
SAMPLES = HERE.parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "scripts"))

from build_dist import manifest  # noqa: E402
from usage import block, own_stems  # noqa: E402
from density import role_tokens  # noqa: E402

LIST_ITEM = re.compile(r"^(\s*)([-*]|(\d+)\.)\s+(.*)$")


# ── 마크다운 → 블록 ─────────────────────────────

def split_row(line):
    """표 한 줄을 칸으로. 백틱 안의 | 는 칸 경계가 아니다."""
    cells, cur, code = [], "", False
    body = line.strip()
    if body.startswith("|"):
        body = body[1:]
    if body.endswith("|"):
        body = body[:-1]
    for ch in body:
        if ch == "`":
            code = not code
        if ch == "|" and not code:
            cells.append(cur.strip())
            cur = ""
        else:
            cur += ch
    cells.append(cur.strip())
    return cells


def is_start(line):
    s = line.lstrip()
    return bool(re.match(r"#{1,6}\s", line) or s.startswith("```") or line.startswith("|")
                or LIST_ITEM.match(line) or line.startswith(">"))


def blocks(text):
    lines = text.split("\n")
    out, i = [], 0
    while i < len(lines):
        line = lines[i]
        if not line.strip():
            i += 1
            continue
        m = re.match(r"^(#{1,6})\s+(.*)$", line)
        if m:
            out.append({"t": "h", "level": len(m.group(1)), "text": m.group(2).strip()})
            i += 1
            continue
        if line.lstrip().startswith("```"):
            ind = len(line) - len(line.lstrip())
            lang = line.strip()[3:].strip()
            body = []
            i += 1
            while i < len(lines) and not lines[i].strip().startswith("```"):
                body.append(lines[i][ind:] if lines[i][:ind].strip() == "" else lines[i])
                i += 1
            i += 1
            out.append({"t": "code", "lang": lang, "text": "\n".join(body)})
            continue
        if line.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                rows.append(split_row(lines[i]))
                i += 1
            head = rows[0]
            body = [r for r in rows[1:] if not all(re.fullmatch(r":?-{3,}:?", c) for c in r)]
            out.append({"t": "table", "head": head, "rows": body})
            continue
        if line.startswith(">"):
            quote = []
            while i < len(lines) and lines[i].startswith(">"):
                quote.append(re.sub(r"^>\s?", "", lines[i]))
                i += 1
            out.append({"t": "quote", "blocks": blocks("\n".join(quote))})
            continue
        lm = LIST_ITEM.match(line)
        if lm and not lm.group(1):
            items, i = list_items(lines, i)
            ordered = lm.group(3) is not None
            out.append({"t": "ol" if ordered else "ul", "items": items})
            continue
        para = [line.strip()]
        i += 1
        while i < len(lines) and lines[i].strip() and not is_start(lines[i]):
            para.append(lines[i].strip())
            i += 1
        out.append({"t": "p", "text": " ".join(para)})
    return out


def list_items(lines, i):
    """들여쓰기 없는 목록 항목들. 들여 쓴 줄과 빈 줄 뒤의 들여 쓴 덩어리는 그 항목의 안이다."""
    first = LIST_ITEM.match(lines[i])
    ordered = first.group(3) is not None
    items = []
    while i < len(lines):
        m = LIST_ITEM.match(lines[i])
        if not m or m.group(1) or (m.group(3) is not None) != ordered:
            break
        body = [m.group(4)]
        i += 1
        while i < len(lines):
            ln = lines[i]
            if not ln.strip():
                # 빈 줄 뒤가 들여 쓴 줄이면 같은 항목, 아니면 항목 끝
                j = i
                while j < len(lines) and not lines[j].strip():
                    j += 1
                if j < len(lines) and lines[j].startswith("  "):
                    body += [""] * (j - i)
                    i = j
                    continue
                break
            if ln.startswith("  "):
                body.append(ln)
                i += 1
                continue
            if is_start(ln):
                break
            body.append(ln.strip())  # 게으른 이어 쓰기
            i += 1
        item = {"blocks": blocks("\n".join(dedent(body)))}
        if ordered:
            item["num"] = int(m.group(3))
        items.append(item)
        # 빈 줄 하나를 사이에 둔 다음 항목(느슨한 목록)
        j = i
        while j < len(lines) and not lines[j].strip():
            j += 1
        if j < len(lines) and j != i:
            nm = LIST_ITEM.match(lines[j])
            if nm and not nm.group(1) and (nm.group(3) is not None) == ordered:
                i = j
                continue
        if j == i:
            continue
        break
    return items, i


def dedent(lines):
    """항목 본문의 공통 들여쓰기를 걷는다(첫 줄은 표지 뒤 글이라 빼고 잰다)."""
    rest = [ln for ln in lines[1:] if ln.strip()]
    if not rest:
        return lines
    n = min(len(ln) - len(ln.lstrip()) for ln in rest)
    return [lines[0]] + [ln[n:] if ln.strip() else ln for ln in lines[1:]]


def slug(text):
    """GitHub 식 제목 고리(patterns.md 의 차례 링크가 쓰는 꼴)."""
    s = text.strip().lower()
    s = re.sub(r"[^\w\- ]", "", s)
    return s.replace(" ", "-")


def sections(text, level=2, prefix="s", fixed=None):
    """문서를 {title, intro, sections:[{title, id, blocks}]} 로. 제목 고리 → 절 id 표도 돌려준다.
    fixed(제목 → id)에 든 절은 그 id 를 쓰고 번호를 세지 않는다. 문서 중간에 절을 더해도 다른 절의 번호 id 가 밀리지 않는다."""
    bl = blocks(text)
    title = ""
    if bl and bl[0]["t"] == "h" and bl[0]["level"] == 1:
        title = bl.pop(0)["text"]
    intro, secs, anchors = [], [], {}
    fixed = fixed or {}
    numbered = 0
    for b in bl:
        if b["t"] == "h" and b["level"] == level:
            if b["text"] in fixed:
                sid = fixed[b["text"]]
            else:
                numbered += 1
                sid = f"{prefix}-{numbered}"
            anchors[slug(b["text"])] = sid
            secs.append({"title": b["text"], "id": sid, "blocks": []})
        elif secs:
            secs[-1]["blocks"].append(b)
        else:
            intro.append(b)
    # 절 안 소제목에 id 를 단다(목차 3단)
    for s in secs:
        n = 0
        for b in s["blocks"]:
            if b["t"] == "h":
                n += 1
                b["id"] = f"{s['id']}-{n}"
    return {"title": title, "intro": intro, "sections": secs}, anchors


def relink(node, anchors, page=""):
    """[글](#고리) 를 그 절의 id 로 바꾼다."""
    def fix(s):
        return re.sub(r"\]\(#([^)]+)\)", lambda m: f"]({page}#{anchors.get(m.group(1), m.group(1))})", s)
    if isinstance(node, dict):
        return {k: (fix(v) if isinstance(v, str) and k in ("text",) else relink(v, anchors, page)) for k, v in node.items()}
    if isinstance(node, list):
        return [fix(x) if isinstance(x, str) else relink(x, anchors, page) for x in node]
    return node


def readme_section(title, level):
    """README.md 에서 제목이 title 인 절의 본문(같은 단계 다음 제목 앞까지)을 블록으로."""
    text = (ROOT / "README.md").read_text()
    hashes = "#" * level
    m = re.search(rf"^{hashes} {re.escape(title)}\n(.*?)(?=^#{{1,{level}}} )", text, flags=re.S | re.M)
    if not m:
        raise SystemExit(f"README.md 에 「{title}」 절({hashes})이 없다. guides.py 의 FOUNDATION_RULES 를 고친다.")
    return blocks(m.group(1))


def walk_text(bl):
    """블록 목록 속 모든 글자(코드 제외)."""
    out = []
    for b in bl:
        if b["t"] in ("p", "h"):
            out.append(b["text"])
        elif b["t"] in ("ul", "ol"):
            for it in b["items"]:
                out += walk_text(it["blocks"])
        elif b["t"] == "table":
            out += b["head"] + [c for r in b["rows"] for c in r]
        elif b["t"] == "quote":
            out += walk_text(b["blocks"])
    return out


# ── 시작하기 ─────────────────────────────

# 시작하기 쪽이 맨 위로 올리거나 덧붙이는 USING.md 절. 제목이 바뀌면 빌드가 멈춘다.
# 두 절은 번호 대신 고정 id 를 써서, 전부터 있던 절의 id(u-1 먼저 읽을 것 · u-2 절차 · u-3 아티팩트에서 · u-4 하지 말 것)가 그대로다
USING_PASTE = "AI 도구에 붙여 넣기"
USING_CHECK = "내 코드가 규칙을 지키나"
USING_FIXED_IDS = {USING_PASTE: "u-paste", USING_CHECK: "u-check"}


def using():
    """USING.md 전체 + 절마다 쓰임(role) + 규칙 요약 파일(scripts/build_rules.py 가 만드는 글 그대로)."""
    import build_rules
    doc, anchors = sections((ROOT / "USING.md").read_text(), prefix="u", fixed=USING_FIXED_IDS)
    doc = relink(doc, anchors)
    roles = {USING_PASTE: "paste", USING_CHECK: "check"}
    for sec in doc["sections"]:
        sec["role"] = roles.get(sec["title"], "")
    for title, role in roles.items():
        if not any(sec["role"] == role for sec in doc["sections"]):
            raise SystemExit(f"USING.md 에 「## {title}」 절이 없다. guides.py 의 USING_PASTE·USING_CHECK 를 고친다.")
    # 붙여 넣기 절의 안내문(```text)은 언어 이름 대신 무엇인지 적은 머리줄로 보인다. 파일 이름이 아니라 한글 설명이라
    # 고정폭 글꼴의 data-file 대신 본문 글꼴의 data-lang-label 로 단다
    paste = next(sec for sec in doc["sections"] if sec["role"] == "paste")
    prompts = [b for b in paste["blocks"] if b["t"] == "code" and b["lang"] == "text"]
    if len(prompts) != 1:
        raise SystemExit(f"USING.md 「{USING_PASTE}」 절에 안내문 코드 블록(```text)이 하나여야 한다. 지금 {len(prompts)}개")
    prompts[0].update({"lang": "", "label": "AI 도구에 붙여 넣을 안내문"})
    text = build_rules.render()
    doc["rules"] = {"file": f"dist/{build_rules.NAME}", "name": build_rules.NAME, "text": text,
                    "lines": text.count("\n"), "sections": re.findall(r"^## (.+)$", text, flags=re.M)}
    return doc


# ── 패턴 ─────────────────────────────

def sample_link(word):
    """`orders` · `workspace` · `examples/sample-site/…` 같은 샘플 이름을 샘플 쪽 주소로. 없으면 None."""
    w = word.strip("`")
    if w.startswith("examples/sample-site/"):
        rel = w[len("examples/sample-site/"):]
        return (f"../{rel}", rel) if (SAMPLES / rel).exists() else None
    if re.fullmatch(r"[a-z]+", w):
        if (SAMPLES / w / "index.html").exists() and w not in ("system", "shared"):
            return (f"../{w}/index.html", f"{w}/")
        hits = [p for p in SAMPLES.glob(f"*/{w}.html") if p.parent.name not in ("system", "shared")]
        if len(hits) == 1:
            rel = f"{hits[0].parent.name}/{hits[0].name}"
            return (f"../{rel}", rel)
    return None


UI_CLASS = re.compile(r"ui-[a-z0-9]+(?:-[a-z0-9]+)*(?:__[a-z0-9-]+)?(?:--[a-z0-9*-]+)?")


def class_component(code, classes):
    """글 속 코드의 ui- 클래스 → 부품 이름(build.py 검색 색인의 클래스 표). 정의된 클래스가 아니면 블록으로 찾는다."""
    exact = {c["name"]: c["component"] for c in classes}
    by_block = {}
    for c in classes:
        by_block.setdefault(block(c["name"]), c["component"])
    out = []
    for m in UI_CLASS.findall(code):
        comp = exact.get(m) or by_block.get(block(m.rstrip("*-")))
        if comp and comp not in out:
            out.append(comp)
    return out


def patterns(comp_names, classes):
    doc, anchors = sections((ROOT / "patterns.md").read_text(), prefix="pt")
    # 머리의 차례 목록(절 링크만 있는 목록)은 쪽 목차가 대신한다
    doc["intro"] = [b for b in doc["intro"] if not (b["t"] == "ul" and all(
        re.fullmatch(r"\[[^\]]+\]\(#[^)]+\)", it["blocks"][0]["text"]) for it in b["items"] if it["blocks"]))]
    doc = relink(doc, anchors)
    readmes = {d.name: (d / "README.md").read_text() for d in sorted((ROOT / "components").iterdir())
               if (d / "README.md").exists()}
    for s in doc["sections"]:
        text = " ".join(walk_text(s["blocks"])) + " " + s["title"]
        names = re.findall(r"`([^`]+)`", text) + re.findall(r"\b(Template[A-Z][A-Za-z]+)\b", text)
        comps, templates, samples = [], [], []
        for n in names:
            if n in comp_names:
                if n not in comps:
                    comps.append(n)
            elif n.startswith("ui-") or " ui-" in n or '"ui-' in n:
                comps += [c for c in class_component(n, classes) if c not in comps]
            elif n.startswith("Template") and (ROOT / "components" / n / "preview.html").exists() and n not in templates:
                templates.append(n)
            else:
                link = sample_link(n)
                if link and link not in samples:
                    samples.append(link)
        s["components"] = comps
        s["templates"] = [{"name": t, "href": f"../../../components/{t}/preview.html"} for t in templates]
        s["samples"] = [{"href": h, "label": lab} for h, lab in samples]
        # 이 패턴을 「제목」으로 부르는 부품 README(제목의 「 — 」 앞만으로도 찾는다)
        short = s["title"].split(" — ")[0]
        s["citedBy"] = [n for n, t in readmes.items() if f"「{s['title']}」" in t or f"「{short}」" in t]
    return doc


# ── 문구 ─────────────────────────────

DO_COLS = ("쓴다", "대신")
DONT_COLS = ("쓰지 않는다",)


def dodont(b):
    """「쓴다」·「대신」과 「쓰지 않는다」 열이 함께 있는 표만 짝 목록으로 바꾼다. 아니면 None."""
    head = b["head"]
    do = next((i for i, h in enumerate(head) if h in DO_COLS), None)
    dont = next((i for i, h in enumerate(head) if h in DONT_COLS), None)
    if do is None or dont is None:
        return None
    ctx = next((i for i in range(len(head)) if i not in (do, dont)), None)
    return {"t": "dodont", "context": head[ctx] if ctx is not None else "",
            "doLabel": head[do], "dontLabel": head[dont],
            "rows": [{"context": r[ctx] if ctx is not None else "", "do": r[do], "dont": r[dont]} for r in b["rows"]]}


def copy_doc():
    doc, anchors = sections((ROOT / "copy.md").read_text(), prefix="c")
    for s in doc["sections"]:
        s["blocks"] = [(dodont(b) or b) if b["t"] == "table" else b for b in s["blocks"]]
    return relink(doc, anchors)


# ── 변경 기록 ─────────────────────────────

def changelog():
    doc, _ = sections((ROOT / "CHANGELOG.md").read_text(), prefix="v")
    for s in doc["sections"]:
        m = re.fullmatch(r"(.+?) — (\d{4}-\d{2}-\d{2})", s["title"])
        s["version"], s["date"] = (m.group(1), m.group(2)) if m else (s["title"], "")
        # 절 id 는 판 번호에서 만든다(낸 판 `v2`, 미출시 `next`). 위에서 매긴 순번이면 새 판을 열 때마다 밖에서 걸어 둔 고리가 다른 판을 가리킨다
        old, s["id"] = s["id"], f"v{s['version']}" if s["date"] else "next"
        for b in s["blocks"]:
            if b["t"] == "h" and b.get("id", "").startswith(old + "-"):
                b["id"] = s["id"] + b["id"][len(old):]
        parts, intro = [], []
        for b in s["blocks"]:
            if b["t"] == "h" and b["level"] == 3:
                parts.append({"title": b["text"], "id": b["id"], "blocks": []})
            elif parts:
                parts[-1]["blocks"].append(b)
            else:
                intro.append(b)
        for p in parts:
            p["count"] = sum(len(b["rows"]) if b["t"] == "table" else len(b["items"]) if b["t"] in ("ul", "ol") else 0
                             for b in p["blocks"])
        s["intro"], s["parts"] = intro, parts
        del s["blocks"]
    return doc


# ── 기여 ─────────────────────────────

def item_text(bl, needle):
    """블록 목록(목록 안까지)에서 needle 이 든 첫 글 덩어리. 목록 항목이면 그 항목의 첫 문단이다."""
    for b in bl:
        if b["t"] == "p" and needle in b["text"]:
            return b["text"]
        if b["t"] in ("ul", "ol"):
            for it in b["items"]:
                hit = item_text(it["blocks"], needle)
                if hit:
                    return hit
        if b["t"] == "table":
            for r in b["rows"]:
                if needle in r[0]:
                    return f"{r[0]}: {r[-1]}"
    return ""


COMMAND = re.compile(r"`((?:python3|node|npm) [^`]+)`")


def add_steps(sync):
    """부품을 더하는 순서. 단계마다 원천 문장을 그대로 옮기고 원천 위치를 단다. 명령은 그 문장의 백틱 속 명령이다."""
    readme = blocks((ROOT / "README.md").read_text())
    extend = readme_section("변형하고 확장하는 법", 2)
    repo_map = readme_section("저장소 지도", 2)
    files = next(x for x in sync["sections"] if x["title"] == "파일이 놓이는 자리")
    after = next(x for x in sync["sections"] if x["title"] == "바꾼 뒤 할 일")
    plan = [
        (extend, "**새 컴포넌트 만들기:**", "README.md 「변형하고 확장하는 법」", None),
        (repo_map, "`src/css`·`src/js`", "README.md 「저장소 지도」", None),
        (files["blocks"], "`src/css/*.css`", "SYNC.md 「파일이 놓이는 자리」", files["id"]),
        (readme, "컴포넌트마다 `components/<이름>/README.md`", "README.md 「빨리 시작하기」", "k-readme"),
        (after["blocks"], "`src/`를 바꿨으면", "SYNC.md 「바꾼 뒤 할 일」", after["id"]),
        (after["blocks"], "JS를 바꿨으면", "SYNC.md 「바꾼 뒤 할 일」", after["id"]),
        (after["blocks"], "check_contrast.py", "SYNC.md 「바꾼 뒤 할 일」", after["id"]),
        (after["blocks"], "capture.mjs", "SYNC.md 「바꾼 뒤 할 일」", after["id"]),
        (after["blocks"], "thumbs.mjs", "SYNC.md 「바꾼 뒤 할 일」", after["id"]),
    ]
    lines = []
    for bl, needle, source, anchor in plan:
        text = item_text(bl, needle)
        if not text:
            raise SystemExit(f"{source}에 「{needle}」 줄이 없다. guides.py 의 add_steps 를 고친다.")
        lines.append({"text": text, "source": source, "anchor": anchor or ""})
    # 저장소 지도·파일 자리 두 줄은 한 단계(원본 파일)다. 나머지는 한 줄이 한 단계
    steps = [[lines[0]], [lines[1], lines[2]]] + [[x] for x in lines[3:]]
    return [{"lines": st, "commands": [c for x in st for c in COMMAND.findall(x["text"]) if not c.startswith("npm ")]}
            for st in steps]


def contributing(groups):
    sync, anchors = sections((ROOT / "SYNC.md").read_text(), prefix="y")
    # 부품 README 의 ## 절 이름이 몇 개 부품에 나오는가(많은 순)
    heads, total = Counter(), 0
    for d in sorted((ROOT / "components").iterdir()):
        rd = d / "README.md"
        if not rd.exists() or d.name in ("Cover", "Catalog"):
            continue
        total += 1
        heads.update(set(re.findall(r"^## (.+)$", rd.read_text(), flags=re.M)))
    first_lines = {}
    for d in sorted((ROOT / "components").iterdir()):
        pv = d / "preview.html"
        if pv.exists():
            first_lines.setdefault(d.name, pv.read_text().split("\n", 1)[0])
    sync = relink(sync, anchors)
    return {
        "sync": sync,
        "addSteps": add_steps(sync),
        "map": readme_section("저장소 지도", 2),
        "extend": readme_section("변형하고 확장하는 법", 2),
        # 건수가 같으면 이름 순(set 순서는 실행마다 달라 data.js 가 재현되지 않는다)
        "readmeHeads": [{"title": t, "count": n} for t, n in sorted(heads.items(), key=lambda kv: (-kv[1], kv[0])) if n >= 3],
        "readmeTotal": total,
        "previewHead": first_lines.get("Button", ""),
        "groups": groups,
    }


# ── 기초 ─────────────────────────────

# 기초 쪽 → README.md 의 절(제목, 단계). 쪽의 「규칙」 절이 이 글을 그대로 보인다
FOUNDATION_RULES = {
    "color": [("색 — 두 층", 3), ("상태 색 — 색 하나에 뜻 하나", 3)],
    "type": [("글자", 3)],
    "space": [("간격 — 그릇이 정한다", 3), ("밀도 — 사이트 성격에 맞춘다", 3)],
    "radius": [("모양 — 모양 하나에 뜻 하나", 3)],
    "shadow": [("면과 그림자", 3), ("사진", 2)],
    "motion": [("움직임", 3)],
    "icons": [("아이콘", 2)],
    "layout": [("배치", 3), ("정렬 — 선을 잇는다", 3), ("덜 그리기 — 업무용 대시보드", 3)],
    "accessibility": [("접근성", 2), ("상태 표시(조작 요소)", 3)],
}


def stem_owners(comp_names):
    """src/css 파일 줄기 → 그 파일을 자기 파일로 갖는 부품들(usage.py 의 own_stems)."""
    owners = {}
    for n in comp_names:
        for s in own_stems(n):
            owners.setdefault(s, []).append(n)
    return owners


def token_users(var, owners):
    """var(--이름) 을 읽는 src/css 파일 → 부품 이름(자기 파일이 없는 공용 파일은 파일 이름으로)."""
    pat = re.compile(rf"var\(--{re.escape(var)}[,)]")
    count, files = Counter(), []
    for f in sorted((ROOT / "src" / "css").glob("*.css")):
        n = len(pat.findall(f.read_text()))
        if n:
            if f.stem in owners:
                for c in owners[f.stem]:
                    count[c] += n
            else:
                files.append(f.name)
    # 많이 읽는 부품이 앞이다. 맨 앞 부품의 미리보기를 쪽의 예시로 쓴다
    return [c for c, _ in sorted(count.items(), key=lambda kv: (-kv[1], kv[0]))], files


def new_tokens(doc, comp_names):
    """CHANGELOG.md 「새로 생긴 것」의 **토큰…:** 줄과 **밀도 역할…:** 줄에 나온 이름. 판은 그 줄이 든 ## 절 제목이다.
    같은 이름이 여러 판에 나오면 가장 새 판 하나만 남기고, 앞 판은 earlier 에 적는다
    (page-gutter: 판 2에 원시 간격으로 더하고 판 3에 밀도 역할로 옮겼다)."""
    log = changelog()
    color = {t["name"]: t for t in doc["color"]["tokens"]}
    styles = {s["name"]: s for g in doc["type"]["groups"] for s in g["styles"]}
    others = {t["name"]: (k, t) for k in ("spacing", "radius", "shadow", "size") for t in doc[k]["tokens"]}
    # 밀도 역할(tokens.json density)은 종류 role 이고 「간격과 밀도」 쪽(foundations-space)의 역할 표에 있다
    roles = {t["name"]: t for _, t in role_tokens(doc)}
    owners = stem_owners(comp_names)
    # 아직 내지 않은 「다음 판(미출시)」 절은 tokens.json version 다음 번호로 부른다(version 3 이면 판 4(미출시))
    unreleased = f"판 {int(doc['version']) + 1}(미출시)"
    out = []
    for v in log["sections"]:
        for p in v["parts"]:
            for b in p["blocks"]:
                if b["t"] != "ul":
                    continue
                for it in b["items"]:
                    text = it["blocks"][0]["text"] if it["blocks"] else ""
                    m = re.match(r"\*\*((?:토큰|밀도 역할)[^*]*?):\*\*", text)
                    if not m:
                        continue
                    for name in subject_names(text):
                        if name in roles:
                            kind, usage, var = "role", roles[name].get("usage", ""), name
                        elif name in color:
                            kind, usage, var = "color", color[name].get("usage", ""), name
                        elif name in styles:
                            kind, usage, var = "type", styles[name].get("usage", ""), f"type-{name}"
                        elif name in others:
                            kind, usage, var = others[name][0], others[name][1].get("usage", ""), name
                        else:
                            continue
                        comps, files = token_users(var, owners)
                        if kind == "type":
                            # 글자 스타일은 축약 변수 말고 -size·-weight 로도 읽는다
                            more, mf = token_users(f"type-{name}-size", owners)
                            comps += [c for c in more if c not in comps]
                            files += [f for f in mf if f not in files]
                        release = f"판 {v['version']}" if v["date"] else unreleased
                        seen = next((t for t in out if t["name"] == name), None)
                        if seen:
                            # 위(새 판) 절에서 이미 만났다. 이 판은 그 이름이 처음 들어온 앞 판이다
                            if release != seen["release"] and release not in seen["earlier"]:
                                seen["earlier"].append(release)
                            continue
                        out.append({"name": name, "kind": kind, "var": var, "usage": usage,
                                    "release": release, "releaseId": v["id"], "line": m.group(1), "earlier": [],
                                    "components": comps, "files": files})
    return out


def subject_names(text):
    """줄의 주어 토큰 이름. 괄호 속 설명과 검사 스크립트 문장(`….py`가 …)에 나온 이름은 뺀다."""
    prev = None
    while prev != text:
        prev, text = text, re.sub(r"\([^()]*\)", "", text)
    keep = [s for s in re.split(r"(?<=[.다])\s+", text) if ".py`" not in s]
    return list(dict.fromkeys(n for s in keep for n in re.findall(r"`([a-z0-9-]+)`", s)))


def icons():
    base = ROOT / "vendor" / "phosphor"
    weights = [w.name for w in sorted(base.iterdir()) if w.is_dir()]
    names = sorted({p.stem for w in weights for p in (base / w).glob("*.svg")})
    used = {}
    for comp, need in manifest().items():
        for ic in need["icons"]:
            used.setdefault(ic, []).append(comp)
    return {"weights": weights,
            "items": [{"name": n, "weights": [w for w in weights if (base / w / f"{n}.svg").exists()],
                       "components": sorted(used.get(n, []))} for n in names]}


def css_rule(path, start_marker, end_marker):
    """src/css 파일에서 표지 줄부터 표지 줄까지(둘 다 포함)를 그대로 옮긴다."""
    text = (ROOT / "src" / "css" / path).read_text()
    a = text.index(start_marker)
    b = text.index(end_marker, a) + len(end_marker)
    return text[a:b]


def contrast_report(doc):
    """scripts/check_contrast.py 가 재는 것 전부: 프리셋마다 대비 쌍, 상태 짝, 키·위험 색상각, 프리셋이 고정 토큰을 바꾸는지."""
    import check_contrast as cc
    from tokens_lib import contrast, hue_gap, presets, resolve, themes, with_preset
    ths = themes(doc)
    items = {p["id"]: p for p in doc.get("presets", {}).get("items", [])}
    sets = []
    for pid in (None, *presets(doc)):
        d = with_preset(doc, pid)
        over = set(items[pid]["values"]) if pid else set()
        rows = []
        for fg, bg, need in cc.pairs():
            row = {"fg": fg, "on": bg, "need": need, **{t: round(contrast(fg, bg, t, d), 2) for t in ths}}
            if fg in over or bg in over:
                row["changed"] = True  # 이 프리셋이 바꾸는 토큰이 든 쌍
            rows.append(row)
        sets.append({"id": pid or "", "name": items[pid]["name"] if pid else "기본",
                     "usage": items[pid].get("usage", "") if pid else "", "pairs": rows})
    states = [{"names": list(names), "values": {t: [resolve(n, t, doc) for n in names] for t in ths},
               "ok": {t: len(set(resolve(n, t, doc) for n in names)) == len(names) for t in ths}} for names in cc.STATE_SETS]
    hue = [{"theme": t, "gap": round(hue_gap("key", "danger", t, doc), 1), "min": cc.MIN_HUE_GAP} for t in ths]
    fixed = [{"preset": p["id"], "name": p["name"], "token": n, "ok": n not in p["values"]}
             for p in items.values() for n in cc.PRESET_FIXED]
    return {"presets": sets, "states": states, "hue": hue, "presetFixed": fixed}


def foundations(doc, comp_names):
    rules = {k: [{"title": t, "blocks": readme_section(t, lv)} for t, lv in v] for k, v in FOUNDATION_RULES.items()}
    return {
        "rules": rules,
        "newTokens": new_tokens(doc, comp_names),
        "icons": icons(),
        "contrast": contrast_report(doc),
        "focusCss": css_rule("00-base.css", "/* 포커스", "outline-offset: 2px;\n}"),
        "reducedMotionCss": (ROOT / "src" / "css" / "zz-reduced-motion.css").read_text().strip(),
        "layout": {n: readme_component(n) for n in ("Container", "Grid")},
        # 레이아웃 쪽이 옮기는 Page README 의 ### 절: 쪽 틀과 겉 틀 · 읽는 쪽 · 띠(Band)
        "page": component_parts("Page", ("쪽 틀과 겉 틀", "읽는 쪽(`read`)", "Band")),
        "sites": sample_sites(),
        "checks": checks(),
    }


def component_parts(name, titles):
    """components/<name>/README.md 의 ### 절 본문(다음 #·##·### 제목 앞까지)을 블록으로. 제목 → 블록."""
    text = (ROOT / "components" / name / "README.md").read_text()
    out = {}
    for title in titles:
        m = re.search(rf"^### {re.escape(title)}\n(.*?)(?=^#{{1,3}} |\Z)", text, flags=re.S | re.M)
        if not m:
            raise SystemExit(f"components/{name}/README.md 에 「{title}」 절(###)이 없다. guides.py 의 foundations() 를 고친다.")
        out[title] = blocks(m.group(1))
    return out


# 샘플 사이트의 겉 틀: 쪽 HTML 에 그 부품의 바깥 요소가 있는가. 둘 다 없으면 상단 막대(TopNav)다.
# 상단 막대를 스크립트로 그리는 사이트가 많아 TopNav 는 남은 경우로 정한다. tools/capture/test-foundation-pages.mjs 가 띄운 쪽과 견준다
SHELL_MARKS = (("AppShell", re.compile(r'class="ui-app-shell[\s"]')), ("page-shell", re.compile(r'class="ui-page-shell[\s"]')))
PAGE_TAG = re.compile(r'<(?:main|div)\b[^>]*\bclass="(?:[^"]*\s)?ui-page(?:\s[^"]*)?"[^>]*>')


def sample_sites():
    """샘플 모음의 사이트: examples/sample-site/README.md 「사이트」 표(폴더·사이트·분야)와, 쪽 HTML 마다
    <html> 의 data-density·data-width, 쪽 틀(ui-page 의 data-frame, data-width="full"·"fill"), 겉 틀. 포털(index.html)이 맨 앞이다."""
    rows = []
    text = (SAMPLES / "README.md").read_text()
    m = re.search(r"^## 사이트\n(.*?)(?=^## )", text, flags=re.S | re.M)
    for line in (m.group(1) if m else "").splitlines():
        cells = split_row(line) if line.startswith("|") else []
        if len(cells) >= 3 and cells[0].startswith("`") and cells[0].endswith("/`"):
            rows.append((cells[0].strip("`/"), cells[1], cells[2]))
    out = [{"folder": "", "name": "샘플 모음 포털", "field": "포털", **site_pages(SAMPLES, ["index.html"])}]
    for folder, name, field in rows:
        d = SAMPLES / folder
        out.append({"folder": folder, "name": name, "field": field, **site_pages(d, sorted(f.name for f in d.glob("*.html")))})
    return out


def site_pages(d, files):
    pages = []
    for f in files:
        t = (d / f).read_text()
        html = re.search(r"<html\b[^>]*>", t)
        attr = dict(re.findall(r'(data-density|data-width)="([^"]*)"', html.group(0))) if html else {}
        tag = PAGE_TAG.search(t)
        frame = (re.search(r'data-frame="([a-z]+)"', tag.group(0)) or [None, "content"])[1] if tag else ""
        full = bool(tag and re.search(r'data-width="full"', tag.group(0)))
        fill = bool(tag and re.search(r'data-width="fill"', tag.group(0)))
        narrow = bool(tag and re.search(r'data-width="narrow"', tag.group(0)))
        shell = next((n for n, rx in SHELL_MARKS if rx.search(t)), "TopNav")
        pages.append({"file": f, "title": page_title_of(t), "density": attr.get("data-density", ""), "width": attr.get("data-width", ""),
                      "frame": frame, "full": full, "fill": fill, "narrow": narrow, "shell": shell, "aside": "ui-page__aside" in t})
    first = pages[0] if pages else {}
    return {"density": first.get("density", ""), "pages": pages}


def page_title_of(t):
    m = re.search(r"<title>([^<]+)</title>", t)
    return m.group(1).split(" — ")[0].strip() if m else ""


def checks():
    """검사기 셋의 판정 이름: 빌드 검사(scripts/density.py 의 번호 주석), 정적 검사(scripts/check_spacing.py),
    쪽 단위 검사(tools/capture/audit.mjs 의 PAGE_GATES·PAGE_WARNINGS). 문서가 손으로 적은 목록을 두지 않는다."""
    import check_spacing as cs
    dens = (ROOT / "scripts" / "density.py").read_text()
    build = [{"num": int(n), "text": t.strip()} for n, t in re.findall(r"^\s*# ([1-9])\. (.+)$", dens, flags=re.M)]
    doc3 = re.search(r'"""검사 3\. (.+?)\n', dens)
    if doc3 and not any(b["num"] == 3 for b in build):
        build.append({"num": 3, "text": doc3.group(1).strip()})
    build.sort(key=lambda b: b["num"])
    # 모듈 설명의 판정 표(check_spacing.check_notes). text 는 샘플 메모까지(기초 쪽), product 는 제품용 설명만(시작하기 쪽)
    notes, product = cs.check_notes(samples=True), cs.check_notes()
    spacing = [{"name": n, "text": notes.get(n, ""), "product": product.get(n, ""), "fail": n in cs.FAIL_IN_SAMPLES} for n in cs.CHECKS]
    audit = (ROOT / "tools" / "capture" / "audit.mjs").read_text()
    def names(const):
        mm = re.search(rf"^export const {const} = \[(.*?)\];", audit, flags=re.M)
        return re.findall(r"'([^']+)'", mm.group(1)) if mm else []
    return {"build": build, "spacing": spacing, "gates": names("PAGE_GATES"), "warnings": names("PAGE_WARNINGS")}


def readme_component(name):
    text = (ROOT / "components" / name / "README.md").read_text()
    m = re.search(r"^## 마크업\n(.*?)(?=^## )", text, flags=re.S | re.M)
    first = text.strip().split("\n\n", 1)[0]
    return {"summary": first, "markup": blocks(m.group(1)) if m else []}


def build(doc, comps, groups, classes):
    names = [c["name"] for c in comps]
    return {
        "using": using(),
        "patterns": patterns(set(names), classes),
        "copy": copy_doc(),
        "changelog": changelog(),
        "contributing": contributing(groups),
        "foundations": foundations(doc, names),
    }
