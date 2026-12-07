#!/usr/bin/env python3
"""규칙 요약 파일 AGENTS.armatura.md 를 만든다 — 가져다 쓰는 프로젝트의 루트에 두는 파일이다.

원천은 README.md 와 USING.md 의 절이다. USING.md 의 절은 그대로 옮기고, README.md 의 원칙 절은 항목마다 첫 문장만 옮긴다.
글을 손으로 다시 쓰지 않으니 원천을 고치면 이 파일도 다시 만들어야 한다. 원천 절의 제목이 바뀌어 못 찾으면 종료 코드 1이다.

  python3 scripts/build_rules.py            # dist/AGENTS.armatura.md 를 쓴다(build_dist.py 도 함께 쓴다)
  python3 scripts/build_rules.py --check    # 쓰지 않고, dist/ 의 파일이 원천과 다르면 종료 코드 1
  python3 scripts/build_rules.py -o <폴더>  # 다른 폴더에 쓴다
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
NAME = "AGENTS.armatura.md"
GENERATED = "손으로 고치지 않는다"

# (원천, 절 제목, 절 단계, 이 파일의 절 제목, 옮기는 법)
#   verbatim: 절 본문 그대로 · bullets: 목록 항목 그대로 · first: 목록 항목마다 첫 문장
SOURCES = [
    ("USING.md", "먼저 읽을 것", 2, "먼저 읽을 것", "verbatim"),
    ("USING.md", "3. 프로젝트에 넣는다", 3, "프로젝트에 넣을 때", "bullets"),
    ("USING.md", "4. 밀도와 폭을 고른다", 3, "밀도와 폭", "verbatim"),
    ("USING.md", "5. 화면을 짠다", 3, "화면을 짤 때", "bullets"),
    ("README.md", "내용 원칙", 2, "문구", "first"),
    ("README.md", "조립 원칙", 2, "조립", "first"),
    ("README.md", "사람이 짠 화면처럼", 2, "사람이 짠 화면처럼", "first"),
    ("README.md", "접근성", 2, "접근성", "first"),
    ("README.md", "아이콘", 2, "아이콘", "first"),
    ("USING.md", "하지 말 것", 2, "하지 말 것", "bullets"),
]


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
    """맨 앞 「- 」 목록 항목. 들여 쓴 이어지는 줄은 항목에 붙인다. 굵은 글자만 있는 줄(묶음 이름)은 「**」 그대로 따로 둔다"""
    out: list[str] = []
    cur: list[str] | None = None
    for line in body.split("\n"):
        if line.startswith("- "):
            if cur:
                out.append("\n".join(cur))
            cur = [line]
        elif cur is not None and line.startswith("  ") and line.strip():
            cur.append(line)
        else:
            if cur:
                out.append("\n".join(cur))
            cur = None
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
    """「- 」 항목의 첫 문장. 첫 문장이 굵은 머리말(**…**)뿐이면 다음 문장까지 옮긴다 — 머리말만으로는 규칙이 읽히지 않는다"""
    text = " ".join(part.strip() for part in item[2:].split("\n"))
    end = sentence_end(text)
    if text.startswith("**") and text[:end].endswith("**") and end < len(text):
        end = sentence_end(text, end + 1)
    return "- " + text[:end]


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
    notes = cs.check_notes()
    # 판정 설명의 <html> 같은 태그는 마크다운에서 사라지지 않게 코드로 감싼다
    return [f"- **{n}** — " + re.sub(r"(?<!`)(<[a-z]+>)", r"`\1`", notes[n]) for n in cs.CHECKS]


def render() -> str:
    texts = {name: (ROOT / name).read_text(encoding="utf-8") for name in {s[0] for s in SOURCES}}
    version = json.loads((ROOT / "tokens.json").read_text(encoding="utf-8"))["version"]
    out = [
        "# Armatura 규칙 요약",
        "",
        f"<!-- {GENERATED}. Armatura 원본의 scripts/build_rules.py 가 README.md·USING.md 에서 만든다. 원본 판 {version}. -->",
        "",
        f"이 프로젝트의 화면은 Armatura 판 {version}의 토큰과 `ui-` 부품으로 짠다. "
        "아래는 원본의 `USING.md` 절은 그대로, `README.md` 원칙 절은 항목마다 첫 문장만 옮긴 것이다. "
        "규칙 전문과 부품마다의 마크업은 원본 저장소에서 읽는다.",
        "",
    ]
    out += intro(texts["USING.md"])
    for source, title, level, label, how in SOURCES:
        body = section(texts[source], title, level, source)
        out += ["", f"## {label}", "", f"원천: `{source}` 「{title}」" + (" · 항목마다 첫 문장" if how == "first" else ""), ""]
        if how == "verbatim":
            out.append(body)
            continue
        found = items(body)
        if not found:
            raise SourceError(f"{source} 「{title}」 절에 목록 항목이 없다")
        for it in found:
            if it.startswith("**"):
                out += ["", it, ""]
            else:
                out.append(first_sentence(it) if how == "first" else it)
    out += [
        "",
        "## 검사",
        "",
        "원본의 간격 정적 검사를 이 프로젝트 폴더에 돌린다. 판정은 아래 일곱이고, 다른 폴더를 볼 때는 모두 경고다. "
        "`--strict`를 붙이면 경고가 하나라도 있을 때 종료 코드 1이다.",
        "",
        "```bash",
        "python3 <Armatura 원본>/scripts/check_spacing.py --root <화면 코드 폴더> --verbose",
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
                print(f"낡았다: {path} 가 README.md·USING.md 와 다르다. python3 scripts/build_rules.py 로 다시 만든다", file=sys.stderr)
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
