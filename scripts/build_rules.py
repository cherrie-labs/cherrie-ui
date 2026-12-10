#!/usr/bin/env python3
"""규칙 요약 파일 dist/AGENTS.armatura.md 를 만든다. CLI(cherrie init·add)가 이 파일을 제품의 cherrie/AGENTS.cherrie.md 로 넣는다.
저장소 안 파일 이름(AGENTS.armatura.md)은 dist 파일 이름을 바꾸는 작업이 함께 바꾼다. CLI 는 dist/AGENTS.cherrie.md 를 먼저 찾고 없으면 이 이름을 읽는다(cli/bundle.mjs 의 AGENTS_CANDIDATES).

원천은 USING.md 와 docs/ 의 규칙 파일(docs/principles.md, docs/foundations/*.md)의 절이다(SOURCES). 옮기는 법은 둘이다.
  verbatim  절 본문을 그대로 옮긴다. USING.md 의 절 전부와 「간격 — 그릇이 정한다」(space.md)「상태 색」(color.md)
  first     목록 항목마다 첫 문장만 옮긴다. 첫 문장이 30자 이하로 짧거나 다음 문장이 예외·대신을 말하면 둘째 문장까지,
            항목 안에 들여 쓴 표가 있으면 표도 옮긴다. 「글자」(type.md)와 원칙 절(principles.md 의 내용·조립·사람이 짠 화면처럼, 접근성·아이콘)
이 파일은 가져다 쓰는 프로젝트의 루트에 놓이므로, 글 속 `docs/principles.md`·`components/…` 같은 원본 경로(원본에 실제로 있는 것)는
`<Cherrie 원본>/docs/principles.md` 처럼 앞에 원본 표시를 붙인다. 코드 블록 안은 건드리지 않는다.
글을 손으로 다시 쓰지 않으니 원천을 고치면 이 파일도 다시 만들어야 한다. 원천 절의 제목이 바뀌어 못 찾으면 종료 코드 1이다.

  python3 scripts/build_rules.py            # dist/AGENTS.armatura.md 를 쓴다(build_dist.py 도 함께 쓴다)
  python3 scripts/build_rules.py --check    # 쓰지 않고, dist/ 의 파일이 원천과 다르면 종료 코드 1
  python3 scripts/build_rules.py -o <폴더>  # 다른 폴더에 쓴다
"""
from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
from versioning import REPO  # noqa: E402  저장소 주소는 scripts/versioning.py 한 곳에 있다
DIST = ROOT / "dist"
NAME = "AGENTS.armatura.md"
GENERATED = "손으로 고치지 않는다"

ORIGIN = "<Cherrie 원본>"
# 제품 폴더에 놓이는 이름(CLI 가 이 이름으로 넣는다). 글 속에서 제품 쪽 파일을 부를 때 쓴다
PRODUCT_NAME = "AGENTS.cherrie.md"

# (원천, 절 제목, 절 단계, 이 파일의 절 제목, 옮기는 법)
SOURCES = [
    ("USING.md", "먼저 읽을 것", 2, "먼저 읽을 것", "verbatim"),
    ("USING.md", "3. 프로젝트에 넣는다", 3, "프로젝트에 넣을 때", "verbatim"),
    ("USING.md", "4. 밀도와 폭을 고른다", 3, "밀도와 폭", "verbatim"),
    ("USING.md", "5. 화면을 짠다", 3, "화면을 짤 때", "verbatim"),
    ("docs/foundations/space.md", "간격 — 그릇이 정한다", 2, "간격", "verbatim"),
    ("docs/foundations/color.md", "상태 색 — 색 하나에 뜻 하나", 2, "상태 색", "verbatim"),
    ("docs/foundations/type.md", "글자", 2, "글자", "first"),
    ("docs/principles.md", "내용 원칙", 2, "문구", "first"),
    ("docs/principles.md", "조립 원칙", 2, "조립", "first"),
    ("docs/principles.md", "사람이 짠 화면처럼", 2, "사람이 짠 화면처럼", "first"),
    ("docs/foundations/accessibility.md", "접근성", 2, "접근성", "first"),
    ("docs/foundations/icons.md", "아이콘", 2, "아이콘", "first"),
    ("USING.md", "하지 말 것", 2, "하지 말 것", "verbatim"),
]
# 첫 문장 뒤 문장이 이 말을 담으면 앞 문장의 예외·대안을 설명하는 것이라 함께 옮긴다
EXTEND = re.compile(r"예외|대신|다만|^단,")
SHORT = 30
PATH_EXT = (".md", ".py", ".css", ".js", ".mjs", ".json", ".html")


class SourceError(Exception):
    pass


def section(text: str, title: str, level: int, source: str) -> str:
    """제목이 정확히 title 인 절의 본문. 같은 단계 이상의 다음 제목에서 끝난다"""
    lines = text.split("\n")
    head = "#" * level + " " + title
    in_code = False
    start = None
    for i, line in enumerate(lines):
        if line.startswith("```"):
            in_code = not in_code
        if in_code:
            continue
        if start is None:
            if line.rstrip() == head:
                start = i + 1
            continue
        m = re.match(r"(#+) ", line)
        if m and len(m.group(1)) <= level:
            return "\n".join(lines[start:i]).strip("\n")
    if start is None:
        raise SourceError(f"{source} 에 「{head}」 절이 없다. 원천 제목이 바뀌었으면 scripts/build_rules.py 의 SOURCES 를 고친다")
    return "\n".join(lines[start:]).strip("\n")


def items(body: str) -> list[str]:
    """맨 앞 「- 」 목록 항목. 들여 쓴 이어지는 줄(빈 줄 뒤 들여 쓴 표 포함)은 항목에 붙인다.
    굵은 글자만 있는 줄(묶음 이름)은 「**」 그대로 따로 둔다"""
    out: list[str] = []
    cur: list[str] | None = None
    blank = False
    for line in body.split("\n"):
        if line.startswith("- "):
            if cur:
                out.append("\n".join(cur))
            cur, blank = [line], False
        elif cur is not None and line.startswith("  ") and line.strip():
            cur += ([""] if blank else []) + [line]
            blank = False
        elif cur is not None and not line.strip():
            blank = True
        else:
            if cur:
                out.append("\n".join(cur))
            cur, blank = None, False
            if re.fullmatch(r"\*\*[^*]+\*\*", line.strip()):
                out.append(line.strip())
    if cur:
        out.append("\n".join(cur))
    return out


def sentence_end(text: str, start: int = 0) -> int:
    """start 뒤 첫 문장의 끝 자리. 코드(`…`)·낫표(「…」)·괄호 안의 마침표는 넘기고, 마침표(와 닫는 **) 뒤에 빈칸이나 끝이 오는 자리에서 자른다"""
    tick, depth = False, 0
    i = start
    while i < len(text):
        c = text[i]
        if c == "`":
            tick = not tick
        elif not tick and c in "「(":
            depth += 1
        elif not tick and c in "」)" and depth:
            depth -= 1
        elif c == "." and not tick and not depth:
            j = i + 1
            while j < len(text) and text[j] == "*":
                j += 1
            if j >= len(text) or text[j] == " ":
                return j
        i += 1
    return len(text)


def first_sentence(item: str) -> str:
    """「- 」 항목의 첫 문장. 다음 셋이면 둘째 문장까지 옮긴다 — 첫 문장이 굵은 머리말(**…**)뿐일 때,
    첫 문장이 SHORT 자 이하라 따를 행동이 안 읽힐 때, 둘째 문장이 예외·대신을 말할 때(EXTEND).
    항목 안에 들여 쓴 표가 있으면 빈 줄 뒤에 그대로 붙인다"""
    lines = item[2:].split("\n")
    prose = [ln.strip() for ln in lines if ln.strip() and not ln.strip().startswith("|")]
    table = [ln for ln in lines if ln.strip().startswith("|")]
    text = " ".join(prose)
    end = sentence_end(text)
    if end < len(text):
        nxt = sentence_end(text, end + 1)
        bold_only = text.startswith("**") and text[:end].endswith("**")
        short = len(re.sub(r"[`*]", "", text[:end])) <= SHORT
        if bold_only or short or EXTEND.search(text[end:nxt].strip()):
            end = nxt
    return "- " + text[:end] + ("\n\n" + "\n".join(table) + "\n" if table else "")


def repo_path(code: str) -> bool:
    """인라인 코드가 원본 저장소의 경로인가. `components/<이름>/README.md` 의 <…> 는 아무 이름으로 본다"""
    if "://" in code or code[0] in "/~<-.$@" or " " in code:
        return False
    if "/" not in code and not code.endswith(PATH_EXT):
        return False
    pattern = re.sub(r"<[^>]+>", "*", code).rstrip("/")
    return bool(pattern) and any(ROOT.glob(pattern))


def origin_paths(body: str) -> str:
    """코드 블록 밖의 인라인 코드 가운데 원본 경로 앞에 「<Cherrie 원본>/」을 붙인다"""
    out, fence = [], False
    for line in body.split("\n"):
        if line.lstrip().startswith("```"):
            fence = not fence
        if not fence:
            line = re.sub(r"`([^`]+)`", lambda m: f"`{ORIGIN}/{m.group(1)}`" if repo_path(m.group(1)) else m.group(0), line)
        out.append(line)
    return "\n".join(out)


def intro(using: str) -> list[str]:
    """USING.md 첫 제목 앞의 목록(원본 주소 · 둘러보기 · 브라우저 하한)"""
    before = using.split("\n## ", 1)[0]
    found = items(before)
    if not found:
        raise SourceError("USING.md 첫 절 앞에 원본 주소 목록이 없다")
    return found


def check_lines() -> list[str]:
    sys.path.insert(0, str(ROOT / "scripts"))
    import check_spacing as cs
    notes = cs.check_notes()  # 제품용 설명만. 샘플 메모는 옮기지 않는다
    return [origin_paths(f"- **{n}** — {notes[n]}") for n in cs.CHECKS]


def render() -> str:
    texts = {name: (ROOT / name).read_text(encoding="utf-8") for name in {s[0] for s in SOURCES} | {"USING.md"}}
    # 이 요약이 어느 원본까지 옮겼는지는 CHANGELOG.md 맨 위 날짜 절로 적는다. 판(v0.1.N)은 커밋된 파일에 적지 않는다(scripts/versioning.py)
    latest = re.search(r"^## (\d{4}-\d{2}-\d{2})$", (ROOT / "CHANGELOG.md").read_text(encoding="utf-8"), flags=re.M)
    if not latest:
        raise SystemExit("CHANGELOG.md 에 날짜 절(## YYYY-MM-DD)이 없다")
    date = latest.group(1)
    out = [
        "# Cherrie 규칙 요약",
        "",
        f"<!-- {GENERATED}. Cherrie 원본의 USING.md·docs/ 에서 만든 요약이다. 원본 CHANGELOG.md {date} 절까지. -->",
        "",
        "이 프로젝트의 화면은 Cherrie의 토큰과 `cherrie-` 부품으로 짠다. "
        "아래는 원본의 `USING.md` 절과 「간격」「상태 색」 절은 그대로, 나머지 `docs/` 규칙 절은 항목마다 첫 문장(짧거나 예외를 말하면 둘째 문장까지)만 옮긴 것이다.",
        "",
        f"`{ORIGIN}/`로 시작하는 경로와 글 속의 `docs/foundations/type.md` 「글자」 같은 문서 이름은 이 프로젝트가 아니라 Cherrie 원본 저장소(<https://github.com/{REPO}>)를 가리킨다. "
        "부품마다의 마크업과 React 쓰는 법은 `npx cherrie docs <부품>`으로 읽는다.",
    ]
    for source, title, level, label, how in SOURCES:
        body = section(texts[source], title, level, source)
        out += ["", f"## {label}", "", f"원천: `{source}` 「{title}」" + (" · 항목마다 첫 문장" if how == "first" else ""), ""]
        if how == "verbatim":
            out.append(origin_paths(body))
            continue
        found = items(body)
        if not found:
            raise SourceError(f"{source} 「{title}」 절에 목록 항목이 없다")
        for it in found:
            if it.startswith("**"):
                out += ["", it, ""]
            else:
                out.append(origin_paths(first_sentence(it)))
    out += ["", "## 원본과 브라우저 하한", "", "원천: `USING.md` 첫 절 앞 목록", ""] + [origin_paths(x) for x in intro(texts["USING.md"])]
    out += [
        "",
        "## 검사",
        "",
        "원본의 간격 정적 검사를 이 프로젝트 폴더에 돌린다. 판정은 아래 일곱이고, 다른 폴더를 볼 때는 모두 경고다. "
        "`--strict`를 붙이면 경고가 하나라도 있을 때 종료 코드 1이다. 읽는 파일과 꼴, 밀도를 찾는 법은 원본 `USING.md` 「내 코드가 규칙을 지키나」에 있다.",
        "",
        "```bash",
        f"python3 {ORIGIN}/scripts/check_spacing.py --root <화면 코드 폴더> --verbose",
        "```",
        "",
    ]
    out += check_lines()
    text = "\n".join(out)
    return re.sub(r"\n{3,}", "\n\n", text).rstrip("\n") + "\n"


def write(folder: Path) -> Path:
    folder.mkdir(parents=True, exist_ok=True)
    path = folder / NAME
    path.write_text(render(), encoding="utf-8")
    return path


def stale(path: Path) -> bool:
    return not path.exists() or path.read_text(encoding="utf-8") != render()


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--check", action="store_true", help="쓰지 않고, 파일이 원천과 다르면 종료 코드 1")
    ap.add_argument("-o", "--out", type=Path, help="쓸 폴더(기본 dist/)")
    args = ap.parse_args(argv)
    folder = args.out or DIST
    try:
        if args.check:
            path = folder / NAME
            if stale(path):
                print(f"낡았다: {path} 가 USING.md·docs/ 와 다르다. python3 scripts/build_rules.py 로 다시 만든다", file=sys.stderr)
                return 1
            print(f"맞다: {path}")
            return 0
        path = write(folder)
    except SourceError as e:
        print(f"원천을 못 읽었다: {e}", file=sys.stderr)
        return 1
    print(f"썼다: {path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
