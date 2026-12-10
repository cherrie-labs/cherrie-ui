"""상태 속성 규칙을 지킨다(설계: 상태 규칙·공통 상태 사전). 어기면 종료 코드 1.

1. data-state 는 어디에도 남기지 않는다. 열림은 data-open, 닫는 중은 data-closing, 진행 단계는 data-status="…"로 쓴다.
2. 옛 이름 data-loading(→ aria-busy)과 data-active(→ data-highlighted, 토글 단추는 aria-pressed)는 쓰지 않는다(data-loading-text 같은 다른 속성은 괜찮다).
3. 디자인 CSS(src/css)는 ARIA·브라우저 상태와 뜻이 같은 data-*(selected·checked·indeterminate·expanded·pressed·current·invalid·busy·disabled)를
   선택자로 읽지 않는다. 옛 키보드 강조 data-active 도 읽지 않는다(→ data-highlighted).
   스크립트가 뜨기 전에도, 스크립트 없는 부품에서도 화면이 맞게 칠해지려면 aria-*·:checked·[open] 을 읽어야 한다.

검사 대상(1·2): src/, components/ 의 README·preview·standalone, docs/, themes/, scripts/, examples/sample-site 의 손으로 쓴 파일, tools/capture, tools/headless.
옛 이름에는 JS 의 dataset.state·loading·active 와 값을 단 data-open="true"·"false" 도 든다. scripts/test_*.py 는 시험 자료라 뺀다.
만든 파일(components/bundle.*, dist/, 짝 문서 agents/, assets/data.js 등)은 원천에서 다시 만들어지므로 뺀다.
옛 이름을 규칙으로 적는 scripts/migrate 와 변경 기록 CHANGELOG.md 도 뺀다."""
import re
import sys

from tokens_lib import ROOT

# CSS 가 읽지 못하는, ARIA·브라우저 상태와 뜻이 같은 data-*
SAME_AS_ARIA = ("selected", "checked", "indeterminate", "expanded", "pressed", "current", "invalid", "busy", "disabled")

# 예외: 뜻이 같아 보여도 ARIA 를 달 수 없어 남긴 것. 파일 이름 → 읽어도 되는 속성.
# date-range-input 의 칸 둘레(div)는 입력 칸이 아니라 disabled·aria-disabled 를 그대로 둘 수 없다(설계 미결 「wrapper disabled」).
CSS_ALLOWED = {"date-range-input.css": {"data-disabled"}}

OLD_NAMES = (
    (re.compile(r"data-state(?![-\w])"), "data-state 는 없앴다 — 열림 data-open · 닫는 중 data-closing · 진행 단계 data-status=\"…\""),
    (re.compile(r"data-loading(?![-\w])"), "data-loading 은 없앴다 — aria-busy=\"true\" 로 쓴다"),
    (re.compile(r"dataset\.(?:state|loading|active)(?![\w])|dataset\[\s*[\"'](?:state|loading|active)[\"']"), "dataset.state·loading·active 는 없앴다 — data-closing·data-status·aria-busy·data-highlighted 를 읽는다"),
    (re.compile(r"data-open=[\"']?(?:true|false)"), "data-open 은 값 없는 속성이다 — data-open=\"true\"·\"false\" 로 쓰지 않는다(값이 false 여도 [data-open] 이 걸린다)"),
    (re.compile(r"data-active(?![-\w])"), "data-active 는 없앴다 — 키보드 강조는 data-highlighted, 토글 단추의 눌림은 aria-pressed"),
)

SKIP_DIRS = {"node_modules", "out", "dist", "agents", "lib", "migrate"}
SKIP_FILES = {"bundle.css", "bundle.js", "data.js", "component-docs.js", "playground-data.js", "playground-assets.js", "CHANGELOG.md"}
TEXT_SUFFIX = {".css", ".js", ".mjs", ".html", ".md", ".py"}
# 이 검사 자신과 시험은 옛 이름을 문자열로 적는다
SELF = {"check_state_attrs.py", "test_check_state_attrs.py"}
# 이 검사를 설명하는 문서는 옛 이름을 적는다
DOCS_ABOUT_CHECK = {"docs/maintaining.md"}

CSS_COMMENT = re.compile(r"/\*.*?\*/", re.S)
CSS_ATTR = re.compile(r"\[\s*(data-[a-z-]+)")


def check_css(name: str, text: str) -> list[tuple[int, str]]:
    """디자인 CSS 한 파일에서 ARIA·브라우저 상태와 뜻이 같은 data-* 선택자를 (줄, 설명)으로 돌려준다."""
    blanked = CSS_COMMENT.sub(lambda m: re.sub(r"[^\n]", " ", m.group(0)), text)
    banned = {f"data-{s}" for s in SAME_AS_ARIA} | {"data-active"}
    out = []
    for m in CSS_ATTR.finditer(blanked):
        attr = m.group(1)
        if attr in banned and attr not in CSS_ALLOWED.get(name, set()):
            hint = "키보드 강조는 data-highlighted" if attr == "data-active" else "ARIA·브라우저 상태(aria-*, :checked, [open], :disabled)를 읽는다"
            out.append((blanked.count("\n", 0, m.start()) + 1, f"{attr} 를 선택자로 읽는다 — {hint}"))
    return out


def check_old_names(text: str) -> list[tuple[int, str]]:
    out = []
    for pat, why in OLD_NAMES:
        for m in pat.finditer(text):
            out.append((text.count("\n", 0, m.start()) + 1, why))
    return out


def source_files():
    roots = [ROOT / "src", ROOT / "components", ROOT / "docs", ROOT / "themes", ROOT / "examples" / "sample-site",
             ROOT / "tools" / "capture", ROOT / "tools" / "headless", ROOT / "scripts"]
    for base in roots:
        for f in sorted(base.rglob("*")):
            if not f.is_file() or f.suffix not in TEXT_SUFFIX or f.name in SKIP_FILES or f.name in SELF or f.relative_to(ROOT).as_posix() in DOCS_ABOUT_CHECK:
                continue
            # scripts/test_*.py 는 옛 이름을 고정 글자로 적는다(다른 검사의 시험 자료)
            if base.name == "scripts" and f.name.startswith("test_"):
                continue
            if SKIP_DIRS & set(f.relative_to(ROOT).parts):
                continue
            yield f


def main():
    bad = []
    for f in source_files():
        text = f.read_text(errors="ignore")
        rel = f.relative_to(ROOT)
        for line, why in check_old_names(text):
            bad.append(f"{rel}:{line}: {why}")
        if f.parent == ROOT / "src" / "css":
            for line, why in check_css(f.name, text):
                bad.append(f"{rel}:{line}: {why}")
    if bad:
        print("\n".join(bad))
        sys.exit(1)
    print("data-state·data-loading·data-active 없음, 디자인 CSS 는 ARIA·브라우저 상태와 같은 뜻의 data-* 를 읽지 않음")


if __name__ == "__main__":
    main()
