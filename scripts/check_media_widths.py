"""화면 폭 미디어 쿼리가 정해진 폭 목록만 쓰는지 본다. 어긋나면 종료 코드 1.

화면 분기점은 Tailwind v4 기본값(sm 640 · md 768 · lg 1024 · xl 1280px)과 같다. `max-width` 쪽은 소수 폭에서 Tailwind 의
`max-sm:`·`max-md:` 와 어긋나지 않게 `.98` 꼴(639.98·767.98·1023.98·1279.98px)로 쓰고, `min-width` 쪽은 640·768·1024·1280px 로 쓴다.
휴대폰 안의 더 좁은 경계(479.98 · 419.98 · 359.98px)도 쓸 수 있다. 목록 밖의 값(599.98 · 600 · 767 · 1023 같은 옛 꼴 포함)은 실패다.

보는 곳: `@media` 조건(범위 문법 `(width < 640px)` 포함), `matchMedia("…")`·`matchMedia?.("…")`, tokens.json 의 `"query"`, 따옴표 문자열 안의 폭 조건(상수·객체 속성·인자),
JS 폭 숫자 비교(`getBoundingClientRect().width < 640` · `innerWidth < 640` · `FOLD_BELOW = 640`). em·rem 단위는 실패다(px 로 쓴다).
tokens.json 의 폭 기준 토큰(bp-sm·md·lg·xl)이 640·768·1024·1280px 인지도 본다.

보지 않는 것: `@container` 조건(상자 폭 기준이라 부품마다 값이 다르다), 생성물(dist/ · components/bundle.* · tokens.css · 문서 사이트 data.js 등),
CHANGELOG.md(지난 일의 기록)와 ROADMAP.md.
EXCEPTIONS 는 목록에 없지만 일부러 둔 화면 폭 값이다. 새로 더하려면 이유를 적는다."""
import json
import re
import sys

from tokens_lib import ROOT

# 화면 분기점. max 쪽은 .98, min 쪽은 정수 폭이다
SCREEN = {"639.98", "640", "767.98", "768", "1023.98", "1024", "1279.98", "1280"}
# 휴대폰 안의 경계. 다른 경계처럼 「미만」 꼴(.98)로 쓴다
PHONE = {"479.98", "419.98", "359.98"}
ALLOWED = SCREEN | PHONE
BREAKPOINT_TOKENS = {"bp-sm": "640px", "bp-md": "768px", "bp-lg": "1024px", "bp-xl": "1280px"}

# (파일, 값): 이유. 목록 밖 값을 그 파일에서만 허용한다
EXCEPTIONS = {
    ("src/css/chat.css", "499.98"): "ChatPanel 이 500px 미만에서 화면 전체를 덮는 휴대폰 안 경계",
    ("examples/sample-site/system/assets/theme-preview.css", "899.98"): "견본 상품 카드가 900px 미만(iframe 폭)에서 2열이 되는 견본 안 경계",
    ("examples/sample-site/system/assets/app.css", "1100"): "문서 사이트 테마 쪽에서 목록 칸이 옆으로 붙는 쪽 폭",
    ("examples/sample-site/store/assets/app.css", "1200"): "샘플 상점 상품 카드가 4열이 되는 쪽 폭",
    ("tools/capture/audit.mjs", "1200"): "쪽 검사 「표 가로 스크롤」이 넓은 화면(1200 이상)에서만 표 감싸개를 보는 검사 기준",
}

MEDIA = re.compile(r"@media\b([^{`@]*)")
# matchMedia("…") · matchMedia?.("…") · window.matchMedia ("…")
MATCH_MEDIA = re.compile(r"matchMedia\s*(?:\?\.)?\s*\(\s*[`'\"]([^`'\"]*)")
QUERY_KEY = re.compile(r'"query"\s*:\s*"([^"]*)"')
# 괄호로 싼 폭 조건: 상수 · 객체 속성 · 인자 · 글 속 코드 어디든 `(max-width: 640px)` · `(width < 640px)` 꼴이면 본다.
# 단위가 있어야 한다(`fn(width < 3)` 같은 코드는 폭 조건이 아니다). `@container` 뒤의 괄호는 상자 폭이라 conditions() 가 거른다
QUOTED_QUERY = re.compile(
    r"\(\s*(?:(?:min|max)-)?width\s*[:<>=]\s*[0-9.]+\s*(?:px|r?em)[^)`'\"\n]*\)"
    r"|\(\s*[0-9.]+\s*(?:px|r?em)\s*[<>]=?\s*width[^)`'\"\n]*\)"
)
# `(min-width: 640px)` · `(max-width: 40em)`
WIDTH = re.compile(r"\b(min|max)-width\s*:\s*([0-9.]+)\s*(px|rem|em)?")
# 범위 문법: `(width < 640px)` · `(width >= 40rem)` · `(640px <= width)` · `(400px <= width < 640px)`
RANGE_AFTER = re.compile(r"\bwidth\s*(<=|>=|<|>|=)\s*([0-9.]+)\s*(px|rem|em)?")
RANGE_BEFORE = re.compile(r"([0-9.]+)\s*(px|rem|em)?\s*(<=|>=|<|>)\s*width\b")
# JS 에서 폭 숫자를 직접 견주는 꼴: `el.getBoundingClientRect().width < 640` · `innerWidth < 640` · `const FOLD_BELOW = 640`
JS_COMPARE = re.compile(
    r"(?:getBoundingClientRect\(\)\.width|\b(?:inner|outer)Width|\.(?:clientWidth|offsetWidth)|visualViewport\??\.width|\bscreen\.width|\bstate\.width)"
    r"\s*(<=|>=|<|>)\s*([0-9]{3,4}(?:\.[0-9]+)?)(?![0-9.])"
)
JS_CONST = re.compile(r"\b[A-Z][A-Z0-9_]*(?:BELOW|ABOVE|BREAKPOINT|NARROW|WIDE|_BP)[A-Z0-9_]*\s*=\s*([0-9]{3,4})\b")
# 숫자 비교에서 `<`·`>=` 는 경계 값 자체(640)를, `<=`·`>` 는 .98 꼴을 쓴다
RANGE_INT = {"640", "768", "1024", "1280", "480", "420", "360"}

SUFFIXES = {".css", ".js", ".mjs", ".html", ".md", ".py", ".json"}
SKIP_PREFIXES = ("dist/", "out/", "node_modules/", ".git/", "examples/sample-site/shared/lib/", "examples/sample-site/system/agents/")
SKIP_FILES = {
    "components/bundle.css", "components/bundle.js", "tokens.css", "CHANGELOG.md", "ROADMAP.md", "llms.txt",
    "examples/sample-site/system/assets/data.js", "examples/sample-site/system/assets/component-docs.js",
    "examples/sample-site/system/assets/playground-assets.js", "examples/sample-site/system/assets/playground-data.js", "examples/sample-site/system/assets/parts-data.js",
    # 이 검사와 그 시험은 값을 예로 든다
    "scripts/check_media_widths.py", "scripts/test_check_media_widths.py",
    # migrate 시험은 옛 값(599.98 · 600px)을 입력으로 넣어 알림이 뜨는지 본다
    "scripts/migrate/test_migrate.py", "cli/test/migrate.test.mjs",
}


def sources():
    for f in sorted(ROOT.rglob("*")):
        if f.suffix not in SUFFIXES or not f.is_file():
            continue
        rel = f.relative_to(ROOT).as_posix()
        if rel in SKIP_FILES or rel.startswith(SKIP_PREFIXES) or "/node_modules/" in rel or rel.endswith(".min.js"):
            continue
        yield rel, f.read_text(encoding="utf-8", errors="replace")


def conditions(text):
    """(조건 문자열, 시작 위치) 쌍. 화면 폭을 가르는 자리만 센다."""
    for pattern in (MEDIA, MATCH_MEDIA, QUERY_KEY):
        for m in pattern.finditer(text):
            yield m.group(1), m.start(1)
    for m in QUOTED_QUERY.finditer(text):
        before = text[text.rfind("\n", 0, m.start()) + 1:m.start()]
        if before.rfind("@container") > before.rfind("@media"):
            continue  # 컨테이너 쿼리는 상자 폭 기준이다
        yield m.group(0), m.start()


def _range_ok(op, value):
    """범위 문법·숫자 비교의 값이 목록 안인지. `<`·`>=` 는 경계 정수, `<=`·`>` 는 .98 꼴이다."""
    if op in ("<", ">="):
        return value in RANGE_INT
    if op in ("<=", ">"):
        return value in ALLOWED and value.endswith(".98")
    return False


def violations(rel, text):
    """목록 밖 값을 쓴 자리를 「파일:줄 값」 문자열로 돌려준다."""
    out, seen = [], set()

    def report(pos, label, why="화면 폭 목록 밖의 값"):
        line = text.count("\n", 0, pos) + 1
        key = (line, label)
        if key not in seen:
            seen.add(key)
            out.append(f"{rel}:{line}: {label} — {why}")

    for cond, pos in conditions(text):
        for kind, value, unit in WIDTH.findall(cond):
            if unit in ("em", "rem"):
                report(pos, f"{kind}-width: {value}{unit}", "px 로 쓴다(Tailwind 는 rem, Cherrie 는 px 라 기본 글자 크기가 16px 가 아니면 갈린다)")
            elif value in ALLOWED or (rel, value) in EXCEPTIONS:
                continue
            else:
                report(pos, f"{kind}-width: {value}px")
        for op, value, unit in RANGE_AFTER.findall(cond):
            if unit in ("em", "rem"):
                report(pos, f"width {op} {value}{unit}", "px 로 쓴다")
            elif not (_range_ok(op, value) or (rel, value) in EXCEPTIONS):
                report(pos, f"width {op} {value}px")
        for value, unit, op in RANGE_BEFORE.findall(cond):
            flipped = {"<": ">", ">": "<", "<=": ">=", ">=": "<="}[op]
            if unit in ("em", "rem"):
                report(pos, f"{value}{unit} {op} width", "px 로 쓴다")
            elif not (_range_ok(flipped, value) or (rel, value) in EXCEPTIONS):
                report(pos, f"{value}px {op} width")
    if rel.endswith((".js", ".mjs", ".html", ".md")):
        for m in JS_COMPARE.finditer(text):
            op, value = m.group(1), m.group(2)
            if not (_range_ok(op, value) or (rel, value) in EXCEPTIONS):
                report(m.start(), f"폭 {op} {value}", "JS 폭 비교가 목록 밖이다")
        for m in JS_CONST.finditer(text):
            value = m.group(1)
            if value not in RANGE_INT and (rel, value) not in EXCEPTIONS:
                report(m.start(), f"폭 상수 = {value}", "JS 폭 상수가 목록 밖이다")
    return out


def token_violations():
    doc = json.loads((ROOT / "tokens.json").read_text(encoding="utf-8"))
    got = {t["name"]: t["value"] for t in doc["breakpoint"]["tokens"]}
    return [f"tokens.json: {n} 는 {want} 여야 한다(지금 {got.get(n)})" for n, want in BREAKPOINT_TOKENS.items() if got.get(n) != want]


def main():
    bad = token_violations()
    for rel, text in sources():
        bad.extend(violations(rel, text))
    if bad:
        print("\n".join(bad))
        print(f"\n화면 폭 값 {len(bad)}곳이 목록 밖이다. 639.98/640 · 767.98/768 · 1023.98/1024 · 1279.98/1280 과 휴대폰 안 경계(479.98 · 419.98 · 359.98)만 쓴다.")
        sys.exit(1)
    print("화면 폭 미디어 쿼리가 모두 정해진 목록 안이다")


if __name__ == "__main__":
    main()
