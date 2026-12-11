#!/usr/bin/env python3
"""간격 정적 검사 — 샘플 사이트(또는 제품 폴더)의 마크업·CSS 글자를 읽어 밀도 규칙을 어긴 자리를 센다.

판정 일곱(명세 7절 「정적 검사」 여섯 + 옛 쪽 여백 이름). 아래 표는 제품 폴더에도 맞는 설명이라 규칙 요약 파일과 문서 사이트가 그대로 옮긴다.
  밀도 속성      사이트의 `<html>`에 `data-density`가 없거나 값이 `compact`·`regular`·`spacious` 밖이다
  원시 간격      `gap`·`padding`·`margin`에 px 숫자가 있다. 0, ±1px(선 겹침), 44·48·56px(누를 영역)는 뺀다
  역할 건너뛰기  `gap`·`padding`·`margin`이 `--cherrie-space-16` 이상을 직접 읽는다. 줄에 `/* spacing: 이유 */`가 있으면 뺀다
  숫자 변형      마크업이 `cherrie-stack--16` 이상, `cherrie-grid--gap-16` 이상을 쓴다. `cherrie-cluster`의 숫자 변형은 뺀다 —
                 글자 단추·글자 링크 줄은 밀도와 관계없이 16이라 `cherrie-cluster--16`을 쓴다
  역할 토큰 덮기 CSS·`style` 속성·`setProperty`가 밀도 역할(`tokens.json`의 `density.roles`)과 `measure`·`content-max`를 다시 선언한다
  작은 변형      `compact` 사이트의 마크업에 `cherrie-btn--sm`·`cherrie-table--compact`·`cherrie-card--compact`가 있다
  옛 쪽 여백     쪽 틀(`cherrie-page`) 이전의 이름 `--cherrie-page-bottom`을 선언한다. 쪽 틀로 옮긴 뒤 지울 선언이다

샘플 메모(샘플 사이트에만 맞는 덧붙임. 문서 사이트 기초 쪽 표에만 붙고 규칙 요약 파일로는 옮기지 않는다)
  숫자 변형      그 밖의 `cherrie-cluster` 숫자 변형은 이 검사가 세지 않으니 샘플 README에 남긴 이유를 적는다
                 (CHANGELOG 「글자 단추와 아이콘 도구 단추를 나눴다」)
  옛 쪽 여백     샘플을 쪽 틀로 옮긴 2026-12-07부터 샘플에서 실패다

「역할 토큰 덮기」와 「옛 쪽 여백」은 샘플 사이트에서 실패(종료 코드 1)이고, 나머지는 경고다. 제품 폴더(--root)를 볼 때는 모두 경고다.

제품 폴더(--root)에서
  읽는 파일: .html·.css·.scss·.js·.jsx·.ts·.tsx·.vue·.svelte. .scss 의 // 줄 주석은 빈칸으로 보고 읽는다.
  스크립트·.vue·.svelte 에서 읽는 꼴: style="…" 문자열, .style.x = 대입, 객체 속성(style={{ padding: 16 }} ·
    :style="{ padding: '13px' }" · const s = { gap: '24px' }. 따옴표 없는 숫자는 px 로 본다), styled-components·emotion 의
    styled.x`…`·css`…` 템플릿 글자, Svelte 의 style:padding="…".
  읽지 않는 꼴: 변수·계산으로 만든 값(padding: base * 2), 유틸리티 클래스(Tailwind p-4), 실행할 때 만드는 스타일.
  보지 않는 폴더: node_modules·vendor·dist·build·.git·.next·.nuxt·.svelte-kit. lib(src/lib)는 화면 코드라 본다.
  보지 않는 파일: 복사해 온 Cherrie(0.1 판은 Armatura). 이름이 cherrie.css·cherrie.js(0.1 판은 armatura.css·armatura.js)이거나, 첫 세 줄에 「/* Armatura @」·「/* Armatura —」·
    「/* @ds-bundle」 머리가 있거나, CSS 가 @layer cherrie { 블록을 연다(tokens.css·bundle.css 를 따로 복사했거나 이름을 바꾼 파일).
  밀도: --density 로 준다. 주지 않으면 --root 에서 위로 올라가며(package.json·.git 이 있는 폴더까지) index.html·public/index.html·
    src/app.html·app.html 의 <html data-density> 를 찾는다. 못 찾으면 그렇다고 한 줄 알리고 「작은 변형」을 세지 않는다.

  python3 scripts/check_spacing.py                 # 샘플 사이트 열 곳 + 샘플 폴더 바로 아래 파일(portal: 문서 사이트로 넘기는 첫 쪽)
  python3 scripts/check_spacing.py --verbose       # 자리마다 한 줄
  python3 scripts/check_spacing.py --json          # 사이트별 수(PR 본문의 기준값)
  python3 scripts/check_spacing.py --root ../my-app/src   # 제품 폴더. 모두 경고
  python3 scripts/check_spacing.py --root ../my-app/src --density compact --strict   # 경고가 하나라도 있으면 종료 코드 1
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SAMPLES = ROOT / "examples" / "sample-site"
LEVELS = ("compact", "regular", "spacious")
CHECKS = ("밀도 속성", "원시 간격", "역할 건너뛰기", "숫자 변형", "역할 토큰 덮기", "작은 변형", "옛 쪽 여백")
FAIL_IN_SAMPLES = {"역할 토큰 덮기", "옛 쪽 여백"}
# 샘플 폴더에서 보지 않는 것: 바깥 라이브러리(샘플의 lib/), 빌드가 만든 파일(머리에 「손으로 고치지 않는다」가 있는 system 의 data.js·component-docs.js)
SKIP_PARTS = {"lib", "node_modules"}
GENERATED = "손으로 고치지 않는다"
# 제품 폴더(--root)에서 더 보는 파일과 보지 않는 폴더·파일. 샘플용 SKIP_PARTS 는 물려받지 않는다 — SvelteKit 등은 화면 부품을 src/lib 에 둔다.
# 복사해 온 Armatura 묶음은 역할 토큰을 선언하니 세면 안 된다
SITE_SUFFIXES = (".html", ".css", ".js")
PRODUCT_SUFFIXES = SITE_SUFFIXES + (".scss", ".jsx", ".ts", ".tsx", ".vue", ".svelte")
PRODUCT_SKIP_PARTS = {"node_modules", "vendor", "dist", "build", ".git", ".next", ".nuxt", ".svelte-kit"}
ARMATURA_COPIES = {"cherrie.css", "cherrie.js", "armatura.css", "armatura.js"}
# 원본이 만드는 머리(tokens.css·dist/cherrie.css 「/* Cherrie — generated」, bundle.css 「/* Cherrie — 컴포넌트」,
# bundle.js·dist/cherrie.js 「/* @ds-bundle」. 0.1 사본은 「/* Armatura —」)와 USING 이 적으라는 「/* Armatura @<sha> */」
ARMATURA_MARK = re.compile(r"^\s*/\*\s*(?:(?:Armatura|Cherrie)\s*(?:@|—)|@ds-bundle)")
ARMATURA_LAYER = re.compile(r"@layer\s+(?:cherrie|armatura)\s*\{")
# jsDelivr 묶음 주소(combine)로 받은 파일. jsDelivr 가 맨 위에 「Combined by jsDelivr.」와 원래 파일 목록을 단다
JSDELIVR_MARK = re.compile(r"Combined by jsDelivr\.[\s\S]{0,300}?/gh/cherrie-labs/cherrie-ui@")
DENSITY_FILES = ("index.html", "public/index.html", "src/app.html", "app.html")
CSS_LIKE = (".css", ".scss")
MARKUP_LIKE = (".html", ".vue", ".svelte")
SCRIPT_LIKE = (".js", ".jsx", ".ts", ".tsx", ".vue", ".svelte")

SPACE_PROP = re.compile(r"(?<![-\w])((?:row-|column-)?gap|padding(?:-[a-z]+)*|margin(?:-[a-z]+)*)\s*:\s*([^;{}\"'`]+)")
PX = re.compile(r"(-?\d*\.?\d+)px")
SPACE_VAR = re.compile(r"var\(\s*--cherrie-space-(\d+)\s*[,)]")
NUM_VARIANT = re.compile(r"\bcherrie-(stack--|grid--gap-)(\d+)\b")
SMALL_VARIANT = re.compile(r"\bcherrie-(?:btn--sm|table--compact|card--compact)\b")
HTML_TAG = re.compile(r"<html\b([^>]*)>", re.I)
DENSITY_ATTR = re.compile(r"\bdata-density\s*=\s*[\"']?([\w-]*)")
STYLE_BLOCK = re.compile(r"<style\b[^>]*>(.*?)</style>", re.S | re.I)
# 스크립트의 객체 속성: { padding: 16 } · { gap: '24px' } · { 'margin-top': "8px" }. 따옴표 없는 숫자는 React 처럼 px 로 본다
OBJ_PROP = re.compile(
    r"(?<![-\w$])(gap|rowGap|columnGap|padding\w*|margin\w*|[\"'](?:(?:row-|column-)?gap|padding[-a-z]*|margin[-a-z]*)[\"'])"
    r"\s*:\s*(?:([\"'`])([^\"'`\n]*)\2|(-?\d+(?:\.\d+)?)(?![\w%.]))")
# CSS-in-JS 템플릿 글자: styled.div`…` · styled(Box)`…` · css`…` · createGlobalStyle`…`
CSS_TEMPLATE = re.compile(r"(?:\bstyled(?:\.\w+|\([^()`]*\))(?:\.attrs\([^`]*?\))?|\b(?:css|createGlobalStyle|injectGlobal|keyframes))\s*`([^`]*)`")
SVELTE_STYLE = re.compile(r"\bstyle:((?:row-|column-)?gap|padding[-a-z]*|margin[-a-z]*)\s*=\s*([\"'])([^\"']*)\2")
SCSS_LINE_COMMENT = re.compile(r"(?<![:\w\"'/(])//[^\n]*")
SPACING_NOTE = re.compile(r"/\*\s*spacing:\s*\S")
ALLOWED_PX = {0.0, 1.0, 44.0, 48.0, 56.0}
# 쪽 틀 이전에 main 이 선언하던 이름. ActionBar 가 읽던 아래 여백(--cherrie-page-bottom)이다. 지금 역할은 page-pad-bottom
LEGACY_DECL = re.compile(r"(?:(?<![-\w])--cherrie-(page-bottom)\s*:(?!:))|(?:setProperty\(\s*[\"'`]--cherrie-(page-bottom)[\"'`])")


def role_names() -> list[str]:
    """덮으면 안 되는 이름. 밀도 역할 전부와 폭 원시 토큰 둘. 글자 역할은 -size·-line·-tracking, 쪽 여백은 -narrow 를 함께 낸다"""
    tokens = json.loads((ROOT / "tokens.json").read_text(encoding="utf-8"))
    names = [r["name"] for r in tokens["density"]["roles"]]
    return names + ["measure", "content-max"]


def role_decl_pattern(names: list[str]) -> re.Pattern:
    alt = "|".join(sorted((re.escape(n) for n in names), key=len, reverse=True))
    suffix = r"(?:-narrow|-size|-line|-tracking)?"
    # CSS 선언(--x:), style 속성 안 선언, JS 의 setProperty("--x", …)
    return re.compile(rf"(?:(?<![-\w])--cherrie-({alt}){suffix}\s*:(?!:))|(?:setProperty\(\s*[\"'`]--cherrie-({alt}){suffix}[\"'`])")


def line_of(text: str, pos: int) -> int:
    return text.count("\n", 0, pos) + 1


def kebab(name: str) -> str:
    return re.sub(r"([A-Z])", lambda c: "-" + c.group(1).lower(), name.strip("\"'"))


def css_regions(path: Path, text: str):
    """CSS 로 읽을 글자 조각과 그 시작 위치. .css·.scss 는 통째로, .html·.vue·.svelte 는 <style> 안과 style 속성,
    스크립트(.js·.jsx·.ts·.tsx·.vue·.svelte)는 .style.x = 대입 · 객체 속성 · CSS-in-JS 템플릿 글자, .svelte 는 style:x= 도"""
    if path.suffix in CSS_LIKE:
        yield 0, text
        return
    if path.suffix in MARKUP_LIKE:
        for m in STYLE_BLOCK.finditer(text):
            yield m.start(1), m.group(1)
    for m in re.finditer(r"\bstyle\s*=\s*(\"[^\"]*\"|'[^']*')", text):
        yield m.start(1), m.group(1)[1:-1]
    if path.suffix == ".svelte":
        for m in SVELTE_STYLE.finditer(text):
            yield m.start(), f"{m.group(1)}: {m.group(3)}"
    if path.suffix in SCRIPT_LIKE:
        for m in re.finditer(r"\.style\.(gap|padding\w*|margin\w*)\s*=\s*([\"'`][^\"'`]*[\"'`])", text):
            yield m.start(), f"{kebab(m.group(1))}: {m.group(2)[1:-1]}"
        for m in OBJ_PROP.finditer(text):
            value = m.group(3) if m.group(2) else m.group(4) + "px"
            yield m.start(), f"{kebab(m.group(1))}: {value}"
        for m in CSS_TEMPLATE.finditer(text):
            yield m.start(1), m.group(1)


def blank_scss_comments(text: str) -> str:
    """.scss 의 // 줄 주석을 같은 길이의 빈칸으로 바꾼다(줄 번호와 자리는 그대로). url(//…)·http:// 는 건드리지 않는다"""
    return SCSS_LINE_COMMENT.sub(lambda m: " " * len(m.group(0)), text)


def rel_path(path: Path, base: Path = ROOT) -> str:
    try:
        return str(path.relative_to(base))
    except ValueError:
        return str(path)


def scan_file(path: Path, text: str, roles: re.Pattern, site_density: str | None, out: list[dict], base: Path = ROOT):
    rel = rel_path(path, base)
    if path.suffix == ".scss":
        text = blank_scss_comments(text)
    lines = text.split("\n")

    def add(check: str, pos: int, what: str):
        n = line_of(text, pos)
        out.append({"check": check, "file": rel, "line": n, "what": what.strip()[:120]})

    # 역할 토큰 덮기: CSS 선언·style 속성·setProperty
    for m in roles.finditer(text):
        add("역할 토큰 덮기", m.start(), m.group(0))
    for m in LEGACY_DECL.finditer(text):
        add("옛 쪽 여백", m.start(), m.group(0))

    # gap·padding·margin 값
    for start, chunk in css_regions(path, text):
        for m in SPACE_PROP.finditer(chunk):
            pos = start + m.start()
            value = m.group(2)
            line = lines[line_of(text, pos) - 1]
            for px in PX.finditer(value):
                if abs(float(px.group(1))) not in ALLOWED_PX:
                    add("원시 간격", pos, f"{m.group(1)}: {value}")
                    break
            if SPACING_NOTE.search(line):
                continue
            for sv in SPACE_VAR.finditer(value):
                if int(sv.group(1)) >= 16:
                    add("역할 건너뛰기", pos, f"{m.group(1)}: {value}")
                    break

    if path.suffix in MARKUP_LIKE + SCRIPT_LIKE:
        for m in NUM_VARIANT.finditer(text):
            if int(m.group(2)) >= 16:
                add("숫자 변형", m.start(), m.group(0))
        if site_density == "compact":
            for m in SMALL_VARIANT.finditer(text):
                add("작은 변형", m.start(), m.group(0))


def site_files(folder: Path, recursive: bool = True, product: bool = False):
    pattern = "**/*" if recursive else "*"
    suffixes = PRODUCT_SUFFIXES if product else SITE_SUFFIXES
    skip = PRODUCT_SKIP_PARTS if product else SKIP_PARTS
    for p in sorted(folder.glob(pattern)):
        if not p.is_file() or p.suffix not in suffixes:
            continue
        if skip & set(p.relative_to(folder).parts):
            continue
        if p.suffix == ".js" and GENERATED in p.read_text(encoding="utf-8")[:400]:
            continue
        if product and armatura_copy(p):
            continue
        yield p


def armatura_copy(path: Path) -> bool:
    """복사해 온 Cherrie 파일인가(0.1 판 Armatura 포함). 이름(cherrie.css·cherrie.js·armatura.css·armatura.js), 첫 세 줄의 원본 머리, jsDelivr 묶음 머리, CSS 의 @layer cherrie { 블록 중 하나"""
    if path.name in ARMATURA_COPIES:
        return True
    text = path.read_text(encoding="utf-8", errors="replace")
    if any(ARMATURA_MARK.match(line) for line in text.split("\n", 3)[:3]):
        return True
    if JSDELIVR_MARK.search(text[:600]):
        return True
    return path.suffix in CSS_LIKE and bool(ARMATURA_LAYER.search(text))


def site_density(folder: Path) -> str | None:
    """사이트 밀도: index.html 의 <html data-density>. 없으면 None(regular 로 그려진다)"""
    index = folder / "index.html"
    if not index.exists():
        return None
    m = HTML_TAG.search(index.read_text(encoding="utf-8"))
    d = DENSITY_ATTR.search(m.group(1)) if m else None
    return d.group(1) if d else None


def check_html_density(path: Path, text: str, out: list[dict], base: Path = ROOT):
    m = HTML_TAG.search(text)
    if not m:
        return
    d = DENSITY_ATTR.search(m.group(1))
    rel = rel_path(path, base)
    if not d:
        out.append({"check": "밀도 속성", "file": rel, "line": line_of(text, m.start()), "what": "<html> 에 data-density 가 없다"})
    elif d.group(1) not in LEVELS:
        out.append({"check": "밀도 속성", "file": rel, "line": line_of(text, m.start()), "what": f"data-density=\"{d.group(1)}\" 는 세 단계 밖이다"})


def scan_samples(roles: re.Pattern) -> dict[str, list[dict]]:
    """사이트 이름 → 판정 목록. 샘플 폴더 바로 아래 파일(portal, 문서 사이트로 넘기는 index.html)과 공용(shared)도 따로 센다"""
    result: dict[str, list[dict]] = {}
    sites = sorted(p for p in SAMPLES.iterdir() if p.is_dir() and p.name != "shared" and (p / "index.html").exists())
    for folder in sites:
        found: list[dict] = []
        density = site_density(folder)
        for p in site_files(folder):
            text = p.read_text(encoding="utf-8")
            if p.suffix == ".html":
                check_html_density(p, text, found)
            scan_file(p, text, roles, density, found)
        result[folder.name] = found
    portal: list[dict] = []
    for p in site_files(SAMPLES, recursive=False):
        text = p.read_text(encoding="utf-8")
        if p.suffix == ".html":
            check_html_density(p, text, portal)
        scan_file(p, text, roles, site_density(SAMPLES), portal)
    result["portal"] = portal
    shared: list[dict] = []
    for p in site_files(SAMPLES / "shared"):
        scan_file(p, p.read_text(encoding="utf-8"), roles, None, shared)
    result["shared"] = shared
    return result


def find_density(root: Path) -> tuple[str | None, Path | None]:
    """제품의 밀도와 그 값을 읽은 파일. --root 에서 위로 올라가며 DENSITY_FILES 의 <html data-density> 를 찾는다.
    package.json·.git 이 있는 폴더(프로젝트 루트)에서 멈춘다. 못 찾으면 (None, None)"""
    for folder in (root, *root.parents):
        for name in DENSITY_FILES:
            f = folder / name
            if f.is_file():
                m = HTML_TAG.search(f.read_text(encoding="utf-8", errors="replace"))
                d = DENSITY_ATTR.search(m.group(1)) if m else None
                if d:
                    return d.group(1), f
        if (folder / "package.json").exists() or (folder / ".git").exists():
            break
    return None, None


def scan_root(root: Path, roles: re.Pattern, density: str | None) -> dict[str, list[dict]]:
    """제품 폴더 하나. 파일 이름은 그 폴더에서 센 상대 경로다"""
    found: list[dict] = []
    for p in site_files(root, product=True):
        text = p.read_text(encoding="utf-8", errors="replace")
        if p.suffix == ".html":
            check_html_density(p, text, found, root)
        scan_file(p, text, roles, density, found, root)
    return {root.name: found}


def doc_table(title: str | None) -> dict[str, str]:
    """모듈 설명의 판정 표 하나. title 이 None 이면 첫 표(판정 일곱), 아니면 그 머리줄로 시작하는 표.
    「  <판정 이름> <설명>」 줄과 더 깊이 들인 이어지는 줄을 읽고, 빈 줄에서 끝난다"""
    lines = (__doc__ or "").splitlines()
    if title is not None:
        lines = lines[next(i for i, line in enumerate(lines) if line.startswith(title)) + 1:]
    notes: dict[str, str] = {}
    cur = None
    for line in lines:
        name = next((n for n in CHECKS if line.startswith("  " + n + " ")), None)
        if name:
            cur = name
            notes[name] = line[len(name) + 2:].strip()
        elif cur and line.startswith(" " * 10) and line.strip():
            notes[cur] += ("" if line.strip().startswith("(") else " ") + line.strip()
        elif notes and not line.strip():
            break
        else:
            cur = None
    return notes


def check_notes(samples: bool = False) -> dict[str, str]:
    """판정 이름 → 설명. 이 모듈 설명의 판정 표를 읽는다. 문서 사이트(guides.py)와 규칙 요약 파일(build_rules.py)이
    손으로 옮겨 적지 않게 여기 하나만 둔다. samples=True 면 「샘플 메모」를 설명 뒤에 붙인다(문서 사이트 기초 쪽)"""
    notes = doc_table(None)
    if samples:
        for name, memo in doc_table("샘플 메모").items():
            notes[name] += ". 샘플: " + memo
    return notes


def counts(found: list[dict]) -> dict[str, int]:
    return {c: sum(1 for f in found if f["check"] == c) for c in CHECKS}


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--root", type=Path, help="샘플 대신 볼 제품 폴더. 모든 판정이 경고다")
    ap.add_argument("--verbose", action="store_true", help="자리마다 한 줄")
    ap.add_argument("--json", action="store_true", help="사이트별 판정 수를 JSON 으로")
    ap.add_argument("--strict", action="store_true", help="제품 폴더에서 경고가 하나라도 있으면 종료 코드 1")
    ap.add_argument("--density", choices=LEVELS, help="제품 폴더의 밀도. 주지 않으면 --root 에서 위로 올라가며 index.html·app.html 에서 찾는다")
    args = ap.parse_args(argv)

    roles = role_decl_pattern(role_names())
    product = args.root is not None
    if product and not args.root.is_dir():
        print(f"폴더가 없다: {args.root}", file=sys.stderr)
        return 2
    density_note = ""
    if product:
        root = args.root.resolve()
        density, source = (args.density, None) if args.density else find_density(root)
        if args.density:
            density_note = f"밀도: {density} (--density)"
        elif density:
            density_note = f"밀도: {density} ({rel_path(source, root) if source.is_relative_to(root) else source} 의 <html data-density>)"
        else:
            density_note = ("밀도: 모른다 — --root 와 그 위 폴더의 index.html·public/index.html·src/app.html·app.html 에 "
                            "<html data-density> 가 없다. 「작은 변형」을 세지 않는다. --density compact 처럼 준다")
        result = scan_root(root, roles, density)
    else:
        result = scan_samples(roles)

    if product:
        failures = sum(len(found) for found in result.values()) if args.strict else 0
    else:
        failures = sum(1 for found in result.values() for f in found if f["check"] in FAIL_IN_SAMPLES)
    if args.json:
        if density_note:
            print(density_note, file=sys.stderr)
        print(json.dumps({site: counts(found) for site, found in result.items()}, ensure_ascii=False, indent=2))
        return 1 if failures else 0

    if density_note:
        print(density_note)
    width = max(len(s) for s in result)
    print(f"{'사이트'.ljust(width)}  " + "  ".join(CHECKS))
    for site, found in result.items():
        c = counts(found)
        print(f"{site.ljust(width)}  " + "  ".join(str(c[k]).rjust(len(k)) for k in CHECKS))
        if args.verbose:
            for f in found:
                level = "실패" if (not product and f["check"] in FAIL_IN_SAMPLES) or (product and args.strict) else "경고"
                print(f"  {level} {f['check']}: {f['file']}:{f['line']}  {f['what']}")
    warn = sum(len(found) for found in result.values()) - failures
    note = (" (--strict: 제품 폴더의 경고를 실패로 센다)" if args.strict else " (제품 폴더: 모두 경고)") if product else " (실패는 샘플의 「역할 토큰 덮기」·「옛 쪽 여백」만)"
    print(f"실패 {failures} · 경고 {warn}" + note)
    if failures and not args.verbose and not product:
        for found in result.values():
            for f in found:
                if f["check"] in FAIL_IN_SAMPLES:
                    print(f"  실패 {f['check']}: {f['file']}:{f['line']}  {f['what']}")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
