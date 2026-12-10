"""화면 폭 미디어 쿼리가 정해진 폭 목록만 쓰는지 본다. 어긋나면 종료 코드 1.

화면 분기점은 Tailwind v4 기본값(sm 640 · md 768 · lg 1024 · xl 1280px)과 같다. `max-width` 쪽은 소수 폭에서 Tailwind 의
`max-sm:`·`max-md:` 와 어긋나지 않게 `.98` 꼴(639.98·767.98·1023.98·1279.98px)로 쓰고, `min-width` 쪽은 640·768·1024·1280px 로 쓴다.
휴대폰 안의 더 좁은 경계(480 · 479.98 · 419.98 · 359.98px)도 쓸 수 있다. 목록 밖의 값(599.98 · 600 · 767 · 1023 같은 옛 꼴 포함)은 실패다.

보는 곳: `@media` 조건, `matchMedia("…")`, tokens.json 의 `"query"`, 따옴표 문자열을 `(min-width: …)` 로 시작하는 상수(예: `PHONE = "(max-width: 639.98px) and (pointer: coarse)"`).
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
# 휴대폰 안의 경계. 480 은 480 을 포함하는 `max-width: 480px` 꼴로 쓴다
PHONE = {"480", "479.98", "419.98", "359.98"}
ALLOWED = SCREEN | PHONE
BREAKPOINT_TOKENS = {"bp-sm": "640px", "bp-md": "768px", "bp-lg": "1024px", "bp-xl": "1280px"}

# (파일, 값): 이유. 목록 밖 값을 그 파일에서만 허용한다
EXCEPTIONS = {
    ("src/css/chat.css", "500"): "ChatPanel 이 500px 이하에서 화면 전체를 덮는 휴대폰 안 경계",
    ("examples/sample-site/system/assets/theme-preview.css", "899.98"): "견본 상품 카드가 900px 미만(iframe 폭)에서 2열이 되는 견본 안 경계",
    ("examples/sample-site/system/assets/app.css", "1100"): "문서 사이트 테마 쪽에서 목록 칸이 옆으로 붙는 쪽 폭",
    ("examples/sample-site/store/assets/app.css", "1200"): "샘플 상점 상품 카드가 4열이 되는 쪽 폭",
}

MEDIA = re.compile(r"@media\b([^{`@]*)")
MATCH_MEDIA = re.compile(r"matchMedia\(\s*[`'\"]([^`'\"]*)")
QUERY_KEY = re.compile(r'"query"\s*:\s*"([^"]*)"')
QUERY_CONST = re.compile(r"=\s*[`'\"](\(\s*(?:min|max)-width[^`'\"]*)")
WIDTH = re.compile(r"\b(min|max)-width\s*:\s*([0-9.]+)px")

SUFFIXES = {".css", ".js", ".mjs", ".html", ".md", ".py", ".json"}
SKIP_PREFIXES = ("dist/", "out/", "node_modules/", ".git/", "examples/sample-site/shared/lib/", "examples/sample-site/system/agents/")
SKIP_FILES = {
    "components/bundle.css", "components/bundle.js", "tokens.css", "CHANGELOG.md", "ROADMAP.md", "llms.txt",
    "examples/sample-site/system/assets/data.js", "examples/sample-site/system/assets/component-docs.js",
    "examples/sample-site/system/assets/playground-assets.js", "examples/sample-site/system/assets/playground-data.js", "examples/sample-site/system/assets/parts-data.js",
    # 이 검사와 그 시험은 값을 예로 든다
    "scripts/check_media_widths.py", "scripts/test_check_media_widths.py",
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
    for pattern in (MEDIA, MATCH_MEDIA, QUERY_KEY, QUERY_CONST):
        for m in pattern.finditer(text):
            yield m.group(1), m.start(1)


def violations(rel, text):
    """목록 밖 값을 쓴 자리를 「파일:줄 값」 문자열로 돌려준다."""
    out = []
    for cond, pos in conditions(text):
        for kind, value in WIDTH.findall(cond):
            if value in ALLOWED or (rel, value) in EXCEPTIONS:
                continue
            line = text.count("\n", 0, pos) + 1
            out.append(f"{rel}:{line}: {kind}-width: {value}px — 화면 폭 목록 밖의 값")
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
        print(f"\n화면 폭 값 {len(bad)}곳이 목록 밖이다. 639.98/640 · 767.98/768 · 1023.98/1024 · 1279.98/1280 과 휴대폰 안 경계(480 · 479.98 · 419.98 · 359.98)만 쓴다.")
        sys.exit(1)
    print("화면 폭 미디어 쿼리가 모두 정해진 목록 안이다")


if __name__ == "__main__":
    main()
