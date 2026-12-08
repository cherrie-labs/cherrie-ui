"""안내 쪽(시작하기·기초·패턴·문구·변경 기록·고치는 법)의 데이터를 만든다(build.py 가 부른다). 표준 라이브러리만 쓴다.

글은 모두 저장소 원천에서 옮긴다. 이 파일은 마크다운을 블록 목록으로 바꾸고, 원천에서 사실을 뽑아 붙이기만 한다.
  - 시작하기: USING.md 전체와 규칙 요약 파일(scripts/build_rules.py 가 만드는 dist/AGENTS.armatura.md 의 글)
  - 기초: docs/foundations/<쪽>.md 의 절, tokens.json,
          vendor/phosphor(아이콘), dist 색인(아이콘을 쓰는 부품)
  - 패턴: patterns.md 의 절. 절 글에 나오는 부품·화면 견본·샘플 이름, 그 패턴을 「」로 부르는 부품 README
  - 문구: copy.md 의 절. 「쓴다」「쓰지 않는다」「대신」 열이 있는 표만 해야 할 것·하지 말 것 짝으로 바꾼다
  - 변경 기록: CHANGELOG.md 의 날짜(## 절)
  - 고치는 법: docs/maintaining.md, docs/repository.md 「저장소 지도」, docs/extending.md 「변형하고 확장하는 법」, 부품 README 절 이름 통계, preview.html 첫 줄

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
from usage import block  # noqa: E402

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


def doc_section(path, title, level=2):
    """저장소 문서 path 에서 제목이 title 인 절의 본문(같은 단계 이상의 다음 제목 앞까지, 없으면 파일 끝까지)을 블록으로."""
    text = (ROOT / path).read_text()
    hashes = "#" * level
    m = re.search(rf"^{hashes} {re.escape(title)}\n(.*?)(?=^#{{1,{level}}} |\Z)", text, flags=re.S | re.M)
    if not m:
        raise SystemExit(f"{path} 에 「{title}」 절({hashes})이 없다. guides.py 를 고친다.")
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
    """CHANGELOG.md 의 ## 절은 날짜(2026-12-08) 하나다. 판(v0.1.N)마다의 변경은 GitHub 릴리스가 따로 쌓으므로 절 제목에 판을 쓰지 않는다.
    절 id 는 날짜에서 만든다(`d-2026-12-08`). 위에서 매긴 순번이면 새 날짜 절을 열 때마다 밖에서 걸어 둔 고리가 다른 날을 가리킨다."""
    doc, _ = sections((ROOT / "CHANGELOG.md").read_text(), prefix="v")
    for s in doc["sections"]:
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", s["title"]):
            raise SystemExit(f"CHANGELOG.md 의 ## 절 제목은 날짜(YYYY-MM-DD)다: 「{s['title']}」")
        s["date"] = s["title"]
        old, s["id"] = s["id"], f"d-{s['date']}"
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


# ── 고치는 법 ─────────────────────────────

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


def add_steps(doc):
    """부품을 더하는 순서. 단계마다 원천 문장을 그대로 옮기고 원천 위치를 단다. 명령은 그 문장의 백틱 속 명령이다."""
    extend = doc_section("docs/extending.md", "변형하고 확장하는 법")
    repo_map = doc_section("docs/repository.md", "저장소 지도")
    comp_dir = doc_section("docs/repository.md", "컴포넌트 폴더")
    after = next(x for x in doc["sections"] if x["title"] == "바꾼 뒤 할 일")
    plan = [
        (extend, "**새 컴포넌트 만들기:**", "docs/extending.md 「변형하고 확장하는 법」", None),
        (repo_map, "`src/css`·`src/js`", "docs/repository.md 「저장소 지도」", None),
        (comp_dir, "컴포넌트마다 `components/<이름>/README.md`", "docs/repository.md 「컴포넌트 폴더」", "k-readme"),
        (after["blocks"], "`src/`를 바꿨으면", "docs/maintaining.md 「바꾼 뒤 할 일」", after["id"]),
        (after["blocks"], "JS를 바꿨으면", "docs/maintaining.md 「바꾼 뒤 할 일」", after["id"]),
        (after["blocks"], "check_contrast.py", "docs/maintaining.md 「바꾼 뒤 할 일」", after["id"]),
        (after["blocks"], "capture.mjs", "docs/maintaining.md 「바꾼 뒤 할 일」", after["id"]),
        (after["blocks"], "thumbs.mjs", "docs/maintaining.md 「바꾼 뒤 할 일」", after["id"]),
    ]
    lines = []
    for bl, needle, source, anchor in plan:
        text = item_text(bl, needle)
        if not text:
            raise SystemExit(f"{source}에 「{needle}」 줄이 없다. guides.py 의 add_steps 를 고친다.")
        lines.append({"text": text, "source": source, "anchor": anchor or ""})
    # 한 줄이 한 단계다
    steps = [[x] for x in lines]
    return [{"lines": st, "commands": [c for x in st for c in COMMAND.findall(x["text"]) if not c.startswith("npm ")]}
            for st in steps]


def contributing(groups):
    doc, anchors = sections((ROOT / "docs" / "maintaining.md").read_text(), prefix="y")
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
    doc = relink(doc, anchors)
    return {
        "doc": doc,
        "addSteps": add_steps(doc),
        "map": doc_section("docs/repository.md", "저장소 지도"),
        "extend": doc_section("docs/extending.md", "변형하고 확장하는 법"),
        # 건수가 같으면 이름 순(set 순서는 실행마다 달라 data.js 가 재현되지 않는다)
        "readmeHeads": [{"title": t, "count": n} for t, n in sorted(heads.items(), key=lambda kv: (-kv[1], kv[0])) if n >= 3],
        "readmeTotal": total,
        "previewHead": first_lines.get("Button", ""),
        "groups": groups,
    }


# ── 기초 ─────────────────────────────

# 기초 쪽마다 원천 파일 docs/foundations/<쪽>.md 의 절을 낱개(문단·표·목록 항목)로 쪼개 쪽의 어느 절에 둘지 정한다.
# 쪽 끝에 원문 절을 통째로 덧붙이지 않고, 규칙 문장을 그 규칙을 보여 주는 절 안에 둔다.
#   file:    원천 파일. sources: 그 파일에서 읽는 ## 절 제목. prefix: 옛 주소(<prefix>-rule-<번호>)를 새 자리로 옮길 때 쓴다
#   titles:  원천 글만으로 새로 만드는 절의 id → 제목. moved: 옛 주소의 새 자리를 직접 정할 때(없으면 그 원천 절의 낱개가 처음 놓인 절)
#   place:   (낱개의 첫 글자, 자리). 표는 「표:첫 열 머리」로 부른다. 자리는
#              "lead"      쪽 머리 설명(첫 낱개)과 첫 절 앞 글
#              "s-id"      그 절의 시각화 뒤
#              "s-id^"     그 절의 시각화 앞(절 설명 자리)
#              None        뺀다. 같은 말을 쪽의 시각화(토큰 표·견본)가 이미 보인다
#            자리 뒤에 「 -표」를 붙이면 그 항목 안의 표를 뺀다(쪽의 토큰 표와 같은 값).
# 원천에 낱개가 늘거나 첫 글자가 바뀌어 짝이 맞지 않으면 빌드가 멈춘다. 새 낱개의 자리를 여기서 정한다.
FOUNDATION_FLOW = {
    "color": {
        "file": "docs/foundations/color.md",
        "prefix": "c",
        "sources": ["색 — 두 층", "상태 색 — 색 하나에 뜻 하나"],
        "titles": {},
        "place": [
            ("토큰은 두 층이다.", "lead"),
            ("바탕은 흰색 한 장이 기본이다.", "s-surface"),
            ("앱 틀(`AppShell`)의 사이드 영역만", "s-surface"),
            ("글자는 세 단계다.", "s-text"),
            ("화면의 대부분은 회색이다.", "lead"),
            ("`accent`(검정)는 주 동작 색이다.", "s-accent"),
            ("`key`(체리 캔디", "s-key"),
            ("**체리는 한 화면 세 자리까지다.**", "s-key"),
            ("체리를 넓은 면·제목", "s-key"),
            ("`key`와 `danger`는 색상각", "s-key"),
            ("**소비자 화면 프리셋.**", "s-key"),
            ("**선은 두 단계다.**", "s-border"),
            ("**누르거나 입력하는 요소의 테두리는", "s-control"),
            ("**조작 요소 테두리를 3:1 로", "s-control"),
            ("선택 표시(켜진 체크박스", "s-accent"),
            ("차트 색은 하는 일로 고른다.", "s-data"),
            ("**차트 막대는 가볍게 그린다.**", "s-data"),
            ("**집계가 끝나지 않은 구간", "s-data"),
            ("**차트의 상태는 글자 라벨로", "s-data"),
            ("표:상태", "s-status"),
            ("자리마다 낱말이 달라도", "s-status"),
            ("상태 색은 브랜드 색을 따라", "s-status"),
            ("색만으로 상태를 말하지 않는다.", "s-status"),
            ("분류(종류·출처·부서)는 상태가 아니다.", "s-status"),
            ("상태 색은 두 벌이다.", "s-status"),
            ("상태를 더 나눠야 하면", "s-status"),
        ],
    },
    "type": {
        "file": "docs/foundations/type.md",
        "prefix": "t",
        "sources": ["글자"],
        "titles": {"s-narrow": "좁은 화면의 글자", "s-wrap": "줄 길이와 줄바꿈", "s-css": "CSS 변수와 클래스"},
        "place": [
            ("세 역할이다.", "s-family^"),
            ("**제목 굵기는 크기로 정한다.**", "s-type-0"),
            # 표(스타일·크기·굵기·좁은 폭·쓰는 곳)는 쪽의 글자 스타일 표가 같은 값을 tokens.json 에서 보인다
            ("스타일은 아래 표에서 고른다.", "lead -표"),
            ("**요약 숫자는 제목보다 한 단계 가볍다.**", "s-type-0"),
            ("**좁은 폭에서 절 제목은 본문보다 크다.**", "s-narrow"),
            ("제품 CSS 는 글자 크기·줄 높이를", "s-css"),
            ("**좁은 화면(599px 이하)에서는", "s-narrow^"),
            ("마크업에서 스타일을 통째로 입히는 클래스는", "s-css"),
            ("`hidden` 속성은", "s-css"),
            ("한글 본문에는 `word-break: keep-all`", "s-wrap"),
            ("**줄바꿈 단위.**", "s-wrap"),
            ("읽는 글의 폭은 본문 칸이 정한다.", "s-wrap^"),
        ],
    },
    "space": {
        "file": "docs/foundations/space.md",
        "prefix": "sp",
        "sources": ["간격 — 그릇이 정한다", "밀도 — 사이트 성격에 맞춘다"],
        "titles": {},
        "place": [
            ("간격은 원시 값(`space-*`)이 아니라", "lead"),
            ("**묶음 안은 가깝게, 묶음 사이는 멀게.**", "s-nest^"),
            ("한 그릇 안의 형제 사이는 한 값이다.", "s-nest"),
            # 「역할 표」의 `pad-box-*`·`pad-row-block` 행 설명(tokens.json usage)이 같은 말을 한다
            ("카드·타일 안쪽은 `pad-box-block`", None),
            ("부품 안쪽의 고정 치수", "s-scale^"),
            ("사이트 최상위 요소에 `data-density`를 단다.", "s-pick^"),
            # 문장은 바로 아래 「밀도 단계」 표의 「고르는 화면」 칸이, 표(밀도마다 간격·여백·행 높이·글자 값)는 「역할 표」가 tokens.json 에서 같은 말을 한다
            ("행을 훑고 고치는 업무 화면은 `compact`", None),
            ("본문 폭(`content-max` 1200)과 읽는 폭", "s-roles"),
            ("사이트 하나에 밀도 하나다.", "s-mix^"),
            ("`compact` 사이트에서는 `ui-btn--sm`", "s-rows"),
            ("768px 미만에서는 쪽 좌우 16", "s-narrow^"),
            ("제품 CSS가 역할 토큰 값을 다시 선언하지 않는다.", "s-roles"),
            ("띄운 화면은 `tools/capture/capture.mjs`의", "s-check"),
        ],
    },
    "radius": {
        "file": "docs/foundations/radius.md",
        "prefix": "r",
        "sources": ["모양 — 모양 하나에 뜻 하나"],
        "titles": {"s-shape": "역할별 모양", "s-height": "한 줄의 높이"},
        "place": [
            ("모서리·높이·테두리가 그 요소가", "lead"),
            ("표:역할", "s-shape"),
            ("**한 줄에 놓이는 조작 요소는 같은 높이**", "s-height"),
            ("**「+N」은 옆 항목의 모양을 따른다.**", "s-shape"),
            ("표식은 조작보다 진해 보이지 않는다.", "s-shape"),
            ("손가락으로 누르는 화면의 주 동작은", "s-height"),
            ("**손가락 화면(`pointer: coarse`)에서는 높이 토큰 둘이", "s-height"),
            ("**손가락 화면과 600px 미만 화면에서 작은 컨트롤도", "s-height"),
        ],
    },
    "shadow": {
        "file": "docs/foundations/shadow.md",
        "prefix": "sh",
        "sources": ["면과 그림자", "사진"],
        "titles": {"s-photo": "사진"},
        "place": [
            ("평소 면은 그림자 없이 `border`로 가른다.", "lead"),
            ("**상자 안에 상자를 넣지 않는다.**", "lead"),
            ("그림자는 떠 있는 것에만 쓰고", "s-panels^"),
            ("어두운 테마에서는 뜨는 면을", "s-panels^"),
            # 겹침 순서는 레이아웃 쪽 「겹침 순서」 표가 z 값 순서로 보인다
            ("겹침 순서는 `z-sticky`", None),
            ("사람은 머리글자 아바타가 기본이다", "s-photo"),
            ("상품 사진은 실제 상품과 맞는 것만", "s-photo"),
            ("사진에는 무엇이 찍혔는지 `alt`를", "s-photo"),
            ("현재 상태: 샘플 사이트의 상품 사진은", "s-photo"),
        ],
    },
    "motion": {
        "file": "docs/foundations/motion.md",
        "prefix": "m",
        "sources": ["움직임"],
        "titles": {"s-pairs": "부품별 열림과 닫힘", "s-how": "움직임을 거는 법"},
        "moved": {"m-rule-0": "s-pairs"},
        "place": [
            ("움직임은 [transitions.dev]", "lead"),
            # 길이 일곱과 거리·크기·흐림 값은 쪽의 토큰 표가 재생 견본과 함께 보인다
            ("**길이:**", None),
            ("**곡선:**", "s-easing^"),
            ("**거리·크기·흐림:**", None),
            ("표:무엇", "s-pairs"),
            ("닫을 때가 열 때보다 빠르다.", "s-pairs^"),
            ("`opacity`·`transform`·`filter`만 움직인다.", "s-how"),
            ("움직이는 것은 상태가 바뀐 것뿐이다.", "s-how"),
            ("나가는 움직임은 `data-state=\"closing\"`", "s-how"),
        ],
    },
    "icons": {
        "file": "docs/foundations/icons.md",
        "prefix": "i",
        "sources": ["아이콘"],
        "titles": {"s-use": "마크업과 쓰는 법"},
        "place": [
            ("아이콘은 [Phosphor]", "lead"),
            ("마크업은 `<i class=\"ui-icon\"", "s-use"),
            ("굵기는 `regular`가 기본이다.", "s-grid^"),
            ("색은 글자색을 따르고", "s-grid^"),
            ("크기는 `icon-sm`(16px)", "s-size^"),
            ("다른 스택에서는 같은 아이콘을", "s-use"),
            ("체크박스의 체크 선, 단계 표시의 체크", "s-use"),
            ("글자 없는 아이콘 단추(`ui-btn--icon`)", "s-use"),
            ("로고와 마스코트는 뼈대에 없다.", "s-use"),
        ],
    },
    "layout": {
        "file": "docs/foundations/layout.md",
        "prefix": "l",
        "sources": ["배치", "정렬 — 선을 잇는다", "덜 그리기 — 업무용 대시보드"],
        "titles": {"s-align": "줄 맞추기", "s-less": "업무 화면에서 덜 그리기"},
        "place": [
            ("**새 화면의 큰 칸은 영역 틀(`Frame`)과 폭 선(`Lines`)으로 짠다.**", "s-frames^"),
            ("폭 기준은 `bp-sm`(480px)", "s-grid"),
            ("본문 영역은 `content-max`(1200px)에서 멈춘다.", "s-frames"),
            # 「덜 그리기」의 「접지 않는다」와 같은 말이다
            ("내용을 접어 숨기지 않는 것이 기본이다.", None),
            # 「간격과 밀도」 쪽 「그릇 다섯 겹」의 「한 그릇 안의 형제 사이는 한 값이다」와 같은 말이다
            ("묶음 간격은 요소마다 margin을 주지 않고", None),
            ("**600px 미만에서 목록·표·요약 묶음은 화면 끝까지 붙는다.**", "s-gutter"),
            ("좁은 폭 규칙은 부품 기본값에 들어 있다.", "s-grid"),
            ("**세로선:**", "s-lines^"),
            ("**한 사이트의 시작선은 하나다.**", "lead"),
            ("**상자 밖 덩어리의 글자는", "s-lines"),
            ("**보이는 시작으로 맞춘다.**", "s-lines"),
            ("**끝선은 하나다.**", "s-lines"),
            ("**옆 칸은 본문에 붙인다.**", "s-read"),
            ("**가로선:**", "s-frames"),
            ("**끝 맞추기:**", "s-align"),
            ("**머리 한 줄:**", "s-align"),
            ("**성격이 다르면 간격도 다르다:**", "s-align"),
            ("**최대 폭:**", "s-frames"),
            ("숫자 열은 오른쪽 정렬", "s-align"),
            ("**키·값, 라벨·글처럼 옆으로 놓인 글은", "s-align"),
            ("회색 화면이 깔끔하게 읽히는 것은", "s-less^"),
            ("큰 막대는 화면 맨 위에 하나만 둔다", "s-less"),
            ("단추·변화량 글자 옆에 덧붙이는 장식 아이콘은", "s-less"),
            ("표는 테두리 하나로 감싼다.", "s-less"),
            ("묶음은 간격(`gap-block`·`gap-section`", "s-less"),
            ("접지 않는다.", "s-less"),
        ],
    },
    "accessibility": {
        "file": "docs/foundations/accessibility.md",
        "prefix": "a",
        "sources": ["접근성", "상태 표시(조작 요소)"],
        "titles": {"s-feedback": "조작 요소의 상태 표시", "s-markup": "마크업과 누름 범위"},
        "moved": {"a-rule-0": "s-markup", "a-rule-1": "s-feedback"},
        "place": [
            ("글자 대비는 두 테마 모두 4.5:1 이상", "lead"),
            ("체크박스·라디오·스위치·슬라이더 손잡이의 꺼진 윤곽은", "s-contrast^"),
            ("입력 칸·선택 상자·보조 단추의 평소 테두리", "s-contrast^"),
            ("고대비 모드(`forced-colors: active`)", "s-focus"),
            ("손가락 화면(`pointer: coarse`)과 600px 미만", "s-markup"),
            ("**정보를 `title` 말풍선에만 두지 않는다", "s-markup"),
            ("움직임 줄이기(`prefers-reduced-motion: reduce`)에서는", "s-reduce^"),
            ("누르는 것은 실제 `button`", "s-markup^"),
            ("모든 입력 칸에는 보이는 `label`이 있다.", "s-markup^"),
            ("대화상자·서랍·시트는 `<dialog>`를", "s-markup"),
            ("토스트 영역은 `role=\"status\"`", "s-markup"),
            ("hover는 바탕을 한 단계", "s-states^"),
            ("**hover는 hover가 되는 기기에서만 그린다.**", "s-feedback"),
            ("**누름은 작게 줄어든다.**", "s-feedback"),
            ("키보드 포커스는 모든 요소가 같다", "s-focus^"),
            ("꺼짐은 `text-disabled` 글자로 알린다.", "s-feedback"),
            ("**상태 면은 놓인 면과 1.1:1 이상이다", "s-states"),
            ("오류는 `aria-invalid=\"true\"`로 걸고", "s-feedback"),
            ("불러오는 중은 자리 모양을 아는 곳이면", "s-feedback"),
        ],
    },
}


def unit_key(b):
    """원천 낱개의 머리 글자: 문단은 글, 표는 「표:첫 열 머리」, 목록 항목은 첫 문단."""
    if b["t"] == "table":
        return f"표:{b['head'][0]}"
    if b["t"] == "item":
        first = b["blocks"][0] if b["blocks"] else {}
        return first.get("text", "")
    return b.get("text", "")


def foundation_flow(kind, spec):
    """원천 파일의 절을 낱개로 쪼개 쪽의 자리마다 블록 목록으로 모은다. 짝이 맞지 않는 낱개나 머리 글자가 있으면 멈춘다.
    돌려주는 것: file(원천 파일) · readme(원문 절 제목) · lead(쪽 머리 설명 + 첫 절 앞 글) · slots(자리 → {before, after}) · titles · moved(옛 주소 → 새 절)."""
    units = []
    for si, title in enumerate(spec["sources"]):
        for b in doc_section(spec["file"], title):
            if b["t"] in ("ul", "ol"):
                units += [(si, b["t"], {"t": "item", "blocks": it["blocks"]}) for it in b["items"]]
            else:
                units.append((si, None, b))
    used = [False] * len(spec["place"])
    slots, lead, moved, dropped = {}, [], {}, []
    for si, list_t, b in units:
        key = unit_key(b)
        hits = [i for i, (k, _) in enumerate(spec["place"]) if key.startswith(k)]
        if len(hits) != 1:
            why = "자리가 없다" if not hits else f"머리 글자 {len(hits)}개와 맞는다"
            raise SystemExit(f"{spec['file']} 「{spec['sources'][si]}」의 낱개 「{key[:40]}」에 {why}. guides.py 의 FOUNDATION_FLOW[\"{kind}\"] 를 고친다.")
        i = hits[0]
        if used[i]:
            raise SystemExit(f"FOUNDATION_FLOW[\"{kind}\"] 의 「{spec['place'][i][0]}」가 낱개 둘과 맞는다. 머리 글자를 늘린다.")
        used[i] = True
        target = spec["place"][i][1]
        if target is None:
            dropped.append(key)
            continue
        where, *flags = target.split(" ")
        if b["t"] == "item" and "-표" in flags:
            b = {"t": "item", "blocks": [x for x in b["blocks"] if x["t"] != "table"]}
        if where == "lead":
            dest = lead
        else:
            sid, part = (where[:-1], "before") if where.endswith("^") else (where, "after")
            dest = slots.setdefault(sid, {"before": [], "after": []})[part]
            # 옛 주소 #<prefix>-rule-<절 번호> 는 그 원천 절의 낱개가 처음 놓인 절로 간다
            moved.setdefault(f"{spec['prefix']}-rule-{si}", sid)
        # 이어진 목록 항목은 한 목록으로 묶는다(원문 차례 그대로)
        if b["t"] == "item":
            if dest and dest[-1]["t"] == (list_t or "ul") and dest[-1].get("_src") == si:
                dest[-1]["items"].append({"blocks": b["blocks"]})
            else:
                dest.append({"t": list_t or "ul", "items": [{"blocks": b["blocks"]}], "_src": si})
        else:
            dest.append(b)
    unused = [spec["place"][i][0] for i, u in enumerate(used) if not u]
    if unused:
        raise SystemExit(f"FOUNDATION_FLOW[\"{kind}\"] 의 머리 글자 「{unused[0]}」와 맞는 {spec['file']} 낱개가 없다. 원천을 고쳤으면 여기도 고친다.")
    strip = lambda bl: [{k: v for k, v in x.items() if k != "_src"} for x in bl]
    return {
        "file": spec["file"],
        "readme": list(spec["sources"]),
        "lead": strip(lead),
        "slots": {k: {"before": strip(v["before"]), "after": strip(v["after"])} for k, v in slots.items()},
        "titles": spec["titles"],
        "moved": {**moved, **spec.get("moved", {})},
        "dropped": len(dropped),
    }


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


def foundations(doc):
    return {
        "flow": {k: foundation_flow(k, v) for k, v in FOUNDATION_FLOW.items()},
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
    <html> 의 data-density·data-width, 쪽 틀(ui-page 의 data-frame, data-width="full"·"fill"), 겉 틀.
    샘플 묶음 첫 쪽(examples/sample-site/index.html)은 문서 사이트로 넘기는 쪽이라 표에 넣지 않는다."""
    rows = []
    text = (SAMPLES / "README.md").read_text()
    m = re.search(r"^## 사이트\n(.*?)(?=^## )", text, flags=re.S | re.M)
    for line in (m.group(1) if m else "").splitlines():
        cells = split_row(line) if line.startswith("|") else []
        if len(cells) >= 3 and cells[0].startswith("`") and cells[0].endswith("/`"):
            rows.append((cells[0].strip("`/"), cells[1], cells[2]))
    out = []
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
        "foundations": foundations(doc),
    }
