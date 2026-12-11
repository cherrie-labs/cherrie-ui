"""JS 는 ES2022 문법으로 쓴다(docs/platform.md 「행동(스크립트)」). 다시 var 가 들어오면 종료 코드 1.
검사 대상: src/js/*.js, src/headless·design·react·vue/**/*.js, components/standalone.js, components/*/preview.html 의 인라인 <script>,
examples/sample-site 의 JS 와 HTML 인라인 <script>(외부 묶음 shared/lib 와 생성물 system/assets/data.js·component-docs.js 는 뺀다).
src/ 아래 낯선 파일도 막는다: src/css 에는 .css, src/js 에는 .js, src/headless 에는 .js·.d.ts·.md·package.json, src/partmap 에는 .json·.md, src/classic 에는 .js …(SRC_ALLOWED)만 둔다
(sed -i 백업 *-E 같은 파일이 묶음에 섞이지 않게)."""
import re
import sys

from tokens_lib import ROOT

# var 선언만 잡는다. 문자열 속 CSS 의 var(--x) 나 .var 같은 속성 접근은 걸리지 않는다.
VAR = re.compile(r"(?<![-\w$.])var\s+[\w$\[{]")
INLINE_SCRIPT = re.compile(r"<script>(.*?)</script>", re.S)


def sources():
    for f in sorted((ROOT / "src" / "js").glob("*.js")):
        yield f, f.read_text()
    for d in ("headless", "design", "react", "vue"):
        for f in sorted((ROOT / "src" / d).rglob("*.js")):
            yield f, f.read_text()
    yield ROOT / "components" / "standalone.js", (ROOT / "components" / "standalone.js").read_text()
    for f in sorted((ROOT / "components").glob("*/preview.html")):
        for m in INLINE_SCRIPT.finditer(f.read_text()):
            yield f, m.group(1)
    samples = ROOT / "examples" / "sample-site"
    for f in sorted(samples.rglob("*.js")):
        # playground-assets.js 는 빌드가 묶음(components/bundle.js)을 글자로 품은 파일이다. 묶음의 헤드리스 조각은 esbuild 가 var 로 낸다
        if "shared/lib" in f.as_posix() or f.name in ("data.js", "component-docs.js", "playground-assets.js"):
            continue
        yield f, f.read_text()
    for f in sorted(samples.rglob("*.html")):
        for m in INLINE_SCRIPT.finditer(f.read_text()):
            yield f, m.group(1)


# src/ 아래 폴더별로 둘 수 있는 확장자. 여기 없는 폴더나 확장자는 낯선 파일이다.
SRC_ALLOWED = {
    "css": (".css",), "js": (".js",), "headless": (".js", ".d.ts", ".md", "package.json"),
    # 부위 대응표 원천과 그 생성물(scripts/gen/build.mjs): 디자인 묶음, 스타일 입힌 React·Vue 부품
    "partmap": (".json", ".md"), "design": (".js", ".d.ts"), "react": (".js", ".d.ts"), "vue": (".js",),
    # 스크립트 태그 묶음의 시작 조각(scripts/build_classic.mjs 가 헤드리스 조각 앞뒤에 붙인다)
    "classic": (".js",),
}


def stray_src_files():
    out = []
    for f in sorted((ROOT / "src").rglob("*")):
        if f.is_dir() or f.name == ".DS_Store":
            continue
        rel = f.relative_to(ROOT / "src")
        allowed = SRC_ALLOWED.get(rel.parts[0]) if len(rel.parts) > 1 else None
        if allowed is None or not f.name.endswith(allowed):
            out.append(f"{f.relative_to(ROOT)}: src/ 에 둘 수 없는 파일 — 폴더별로 둘 수 있는 확장자는 scripts/check_js_syntax.py 의 SRC_ALLOWED")
    return out


def main():
    bad = stray_src_files()
    for f, text in sources():
        for m in VAR.finditer(text):
            line = text.count("\n", 0, m.start()) + 1
            bad.append(f"{f.relative_to(ROOT)}: 스크립트 {line}째 줄 근처에 var — let/const 로 쓴다")
    if bad:
        print("\n".join(bad))
        sys.exit(1)
    print("var 없음, src/ 에 낯선 파일 없음")


if __name__ == "__main__":
    main()
