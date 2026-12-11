"""docs/headless.md 의 상태 속성 표를 헤드리스 코어에서 만든다(build.py 가 부른다). 표준 라이브러리만 쓴다.

표의 「이 속성을 내는 부품」 칸을 손으로 적지 않는다. 코어 파일(src/headless/core/*.js)이 속성 묶음에 적는 열쇠("data-open" 처럼 따옴표로 싼 이름)를 읽고,
그 파일이 가져다 쓰는 공용 조각(./listbox.js 처럼 명세를 내지 않는 코어 파일)이 내는 것도 함께 센다. 다른 명세 파일을 가져다 쓴 것은 세지 않는다. 파일과 부품은 코어 진입 파일(index.js)의 가져오기와
부위 대응표(src/partmap/*.json 의 headless · component)로 잇는다. 대응표가 없는 코어 명세(배치 틀 같은 것)는 표에 싣지 않는다.

docs/headless.md 의 `<!-- states:begin -->` 과 `<!-- states:end -->` 사이를 이 표로 바꿔 쓴다.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
CORE = ROOT / "src" / "headless" / "core"
PARTMAP = ROOT / "src" / "partmap"
DOC = ROOT / "docs" / "headless.md"
BEGIN, END = "<!-- states:begin -->", "<!-- states:end -->"

# (상태, ARIA·브라우저 상태, 헤드리스가 내는 data-* 이름들, 값 표기)
ROWS = [
    ("열림", "`[open]` · `:popover-open`", ["open"], None),
    ("펼침(여는 단추)", '`aria-expanded="true"`', ["expanded"], None),
    ("닫는 중", "없음", ["closing"], None),
    ("고름", '`aria-selected="true"`', ["selected"], None),
    ("체크", "`aria-checked`", ["checked", "indeterminate"], None),
    ("눌림", '`aria-pressed="true"`', ["pressed"], None),
    ("지금 위치", '`aria-current="page"` 등', ["current"], None),
    ("강조(키보드)", "없음", ["highlighted"], None),
    ("꺼짐", '`:disabled` · `aria-disabled="true"`', ["disabled"], None),
    ("틀림", '`aria-invalid="true"`', ["invalid"], None),
    ("바쁨", '`aria-busy="true"`', ["busy"], None),
    ("놓인 쪽", "없음", ["side", "align"], {"side": "top·bottom·left·right", "align": "start·center·end"}),
    ("진행 단계", "없음", ["status"], {"status": "<값>"}),
]

IMPORT = re.compile(r'^import\s*\{([^}]*)\}\s*from\s*"\./([\w-]+)\.js"', re.M)
ALIAS = re.compile(r"(\w+)\s+as\s+(\w+)")


def kebab(name):
    return re.sub(r"(?<!^)([A-Z])", r"-\1", name).lower()


def spec_files():
    """코어 명세 이름(대응표의 headless 값 꼴) → 코어 파일 이름"""
    text = (CORE / "index.js").read_text()
    files = {}
    for names, stem in IMPORT.findall(text):
        for n in names.split(","):
            n = n.strip().split(" as ")[-1].strip()
            if n:
                files[kebab(n)] = stem
    for line in re.findall(r"^export\s*\{([^}]*)\}\s*;", text, re.M):
        for src, alias in ALIAS.findall(line):
            if kebab(src) in files:
                files[kebab(alias)] = files[kebab(src)]
    return files


def emitted(spec_stems):
    """코어 파일 → 그 파일과 그 파일이 가져다 쓰는 공용 조각(명세를 내지 않는 파일)이 내는 data-* 이름"""
    own, uses = {}, {}
    for f in CORE.glob("*.js"):
        text = f.read_text()
        own[f.stem] = set(re.findall(r"[\"']data-([a-z-]+)[\"']", text))
        uses[f.stem] = {m for _, m in IMPORT.findall(text)} - {f.stem}
    def all_of(stem, seen):
        if stem in seen or stem not in own:
            return set()
        seen.add(stem)
        out = set(own[stem])
        for u in uses[stem]:
            if u not in spec_stems:
                out |= all_of(u, seen)
        return out
    return {stem: all_of(stem, set()) for stem in own}


def components():
    """data-* 이름 → 그 속성을 내는 부품 이름(가나다·알파벳 순)"""
    files = spec_files()
    attrs = emitted(set(files.values()))
    out = {}
    for f in sorted(PARTMAP.glob("*.json")):
        data = json.loads(f.read_text())
        spec = data.get("headless")
        if not spec:
            continue
        if spec not in files:
            raise SystemExit(f"state_table.py: 대응표 {f.name} 의 headless \"{spec}\" 를 내는 코어 파일을 src/headless/core/index.js 에서 못 찾았다")
        for a in attrs.get(files[spec], ()):
            out.setdefault(a, set()).add(data["component"])
    return {a: sorted(v) for a, v in out.items()}


def table():
    by = components()
    lines = ["| 상태 | ARIA·브라우저 상태 | 헤드리스가 함께 내는 것 | 이 속성을 내는 부품 |", "| --- | --- | --- | --- |"]
    for label, aria, names, values in ROWS:
        shown = " · ".join(f'`data-{n}="{values[n]}"`' if values and n in values else f"`data-{n}`" for n in names)
        if len(names) == 1:
            who = ", ".join(by.get(names[0], [])) or "없음"
        else:
            who = " ".join(f"`data-{n}`: {', '.join(by.get(n, [])) or '없음'}." for n in names)
        lines.append(f"| {label} | {aria} | {shown} | {who} |")
    return "\n".join(lines)


def write():
    """docs/headless.md 의 표지 사이를 새 표로 바꾼다. 바뀌었으면 True"""
    text = DOC.read_text()
    if BEGIN not in text or END not in text:
        raise SystemExit(f"state_table.py: docs/headless.md 에 표지({BEGIN} … {END})가 없다")
    head, rest = text.split(BEGIN, 1)
    _, tail = rest.split(END, 1)
    new = f"{head}{BEGIN}\n{table()}\n{END}{tail}"
    if new != text:
        DOC.write_text(new)
    return new != text


if __name__ == "__main__":
    print(table())
