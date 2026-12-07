#!/usr/bin/env python3
"""간격 정적 검사 — 샘플 사이트(또는 제품 폴더)의 마크업·CSS 글자를 읽어 밀도 규칙을 어긴 자리를 센다.

판정 일곱(명세 7절 「정적 검사」 여섯 + 옛 쪽 여백 이름).
  밀도 속성      사이트의 <html> 에 data-density 가 없거나 값이 compact·regular·spacious 밖이다
  원시 간격      gap·padding·margin 에 px 숫자가 있다. 0, ±1px(선 겹침), 44·48·56px(누를 영역)는 뺀다
  역할 건너뛰기  gap·padding·margin 이 --space-16 이상을 직접 읽는다. 줄에 /* spacing: 이유 */ 가 있으면 뺀다
  숫자 변형      마크업이 ui-stack--16 이상, ui-grid--gap-16 이상을 쓴다. ui-cluster 의 숫자 변형은 뺀다 —
                 글자 단추·글자 링크 줄은 부품 바닥처럼 밀도와 관계없이 16 이라 ui-cluster--16 을 쓴다(CHANGELOG 「글자 단추와 아이콘 도구 단추를 나눴다」).
                 그 밖의 ui-cluster 숫자 변형은 이 검사가 세지 않으니 샘플 README 에 남긴 이유를 적는다
  역할 토큰 덮기 CSS·style 속성·setProperty 가 밀도 역할(tokens.json density.roles)과 measure·content-max 를 다시 선언한다
  작은 변형      compact 사이트의 마크업에 ui-btn--sm·ui-table--compact·ui-card--compact 가 있다
  옛 쪽 여백     쪽 틀(ui-page) 이전의 이름 --page-bottom 을 선언한다. 쪽 틀로 옮긴 뒤 지울 선언이다
                 (샘플을 쪽 틀로 옮긴 2026-12-07부터 샘플에서 실패다)

「역할 토큰 덮기」와 「옛 쪽 여백」은 샘플 사이트에서 실패(종료 코드 1)이고, 나머지는 경고다. 제품 폴더(--root)를 볼 때는 모두 경고다.
제품 폴더에서는 .html·.css 와 함께 .scss·.jsx·.ts·.tsx·.vue·.svelte 도 읽는다. node_modules·vendor·dist·build·.git 폴더와,
복사해 온 Armatura 묶음(armatura.css·armatura.js, 첫 줄이 「/* Armatura @」인 파일)은 보지 않는다.

  python3 scripts/check_spacing.py                 # 샘플 사이트 열 곳 + 포털
  python3 scripts/check_spacing.py --verbose       # 자리마다 한 줄
  python3 scripts/check_spacing.py --json          # 사이트별 수(PR 본문의 기준값)
  python3 scripts/check_spacing.py --root ../my-app/src   # 제품 폴더. 모두 경고
  python3 scripts/check_spacing.py --root ../my-app/src --strict   # 경고가 하나라도 있으면 종료 코드 1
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
# 샘플 폴더에서 보지 않는 것: 바깥 라이브러리, 빌드가 만든 파일(머리에 「손으로 고치지 않는다」가 있는 system 의 data.js·component-docs.js)
SKIP_PARTS = {"lib", "node_modules"}
GENERATED = "손으로 고치지 않는다"
# 제품 폴더(--root)에서 더 보는 파일과 보지 않는 폴더·파일. 복사해 온 Armatura 묶음은 역할 토큰을 선언하니 세면 안 된다
SITE_SUFFIXES = (".html", ".css", ".js")
PRODUCT_SUFFIXES = SITE_SUFFIXES + (".scss", ".jsx", ".ts", ".tsx", ".vue", ".svelte")
PRODUCT_SKIP_PARTS = SKIP_PARTS | {"vendor", "dist", "build", ".git", ".next", ".svelte-kit"}
ARMATURA_COPIES = {"armatura.css", "armatura.js"}
ARMATURA_MARK = re.compile(r"^\s*/\*\s*Armatura @")
CSS_LIKE = (".css", ".scss")
MARKUP_LIKE = (".html", ".vue", ".svelte")
SCRIPT_LIKE = (".js", ".jsx", ".ts", ".tsx", ".vue", ".svelte")

SPACE_PROP = re.compile(r"(?<![-\w])((?:row-|column-)?gap|padding(?:-[a-z]+)*|margin(?:-[a-z]+)*)\s*:\s*([^;{}\"'`]+)")
PX = re.compile(r"(-?\d*\.?\d+)px")
SPACE_VAR = re.compile(r"var\(\s*--space-(\d+)\s*[,)]")
NUM_VARIANT = re.compile(r"\bui-(stack--|grid--gap-)(\d+)\b")
SMALL_VARIANT = re.compile(r"\bui-(?:btn--sm|table--compact|card--compact)\b")
HTML_TAG = re.compile(r"<html\b([^>]*)>", re.I)
DENSITY_ATTR = re.compile(r"\bdata-density\s*=\s*[\"']?([\w-]*)")
STYLE_BLOCK = re.compile(r"<style\b[^>]*>(.*?)</style>", re.S | re.I)
SPACING_NOTE = re.compile(r"/\*\s*spacing:\s*\S")
ALLOWED_PX = {0.0, 1.0, 44.0, 48.0, 56.0}
# 쪽 틀 이전에 main 이 선언하던 이름. ActionBar 가 읽던 아래 여백(--page-bottom)이다. 지금 역할은 page-pad-bottom
LEGACY_DECL = re.compile(r"(?:(?<![-\w])--(page-bottom)\s*:(?!:))|(?:setProperty\(\s*[\"'`]--(page-bottom)[\"'`])")


def role_names() -> list[str]:
    """덮으면 안 되는 이름. 밀도 역할 전부와 폭 원시 토큰 둘. 글자 역할은 -size·-line·-tracking, 쪽 여백은 -narrow 를 함께 낸다"""
    tokens = json.loads((ROOT / "tokens.json").read_text(encoding="utf-8"))
    names = [r["name"] for r in tokens["density"]["roles"]]
    return names + ["measure", "content-max"]


def role_decl_pattern(names: list[str]) -> re.Pattern:
    alt = "|".join(sorted((re.escape(n) for n in names), key=len, reverse=True))
    suffix = r"(?:-narrow|-size|-line|-tracking)?"
    # CSS 선언(--x:), style 속성 안 선언, JS 의 setProperty("--x", …)
    return re.compile(rf"(?:(?<![-\w])--({alt}){suffix}\s*:(?!:))|(?:setProperty\(\s*[\"'`]--({alt}){suffix}[\"'`])")


def line_of(text: str, pos: int) -> int:
    return text.count("\n", 0, pos) + 1


def css_regions(path: Path, text: str):
    """CSS 로 읽을 글자 조각과 그 시작 위치. .css 는 통째로, .html 은 <style> 안과 style 속성, .js 는 문자열 속 style 조각"""
    if path.suffix in CSS_LIKE:
        yield 0, text
        return
    if path.suffix in MARKUP_LIKE:
        for m in STYLE_BLOCK.finditer(text):
            yield m.start(1), m.group(1)
    for m in re.finditer(r"\bstyle\s*=\s*(\"[^\"]*\"|'[^']*')", text):
        yield m.start(1), m.group(1)[1:-1]
    if path.suffix in SCRIPT_LIKE:
        for m in re.finditer(r"\.style\.(gap|padding\w*|margin\w*)\s*=\s*([\"'`][^\"'`]*[\"'`])", text):
            prop = re.sub(r"([A-Z])", lambda c: "-" + c.group(1).lower(), m.group(1))
            yield m.start(), f"{prop}: {m.group(2)[1:-1]}"


def rel_path(path: Path, base: Path = ROOT) -> str:
    try:
        return str(path.relative_to(base))
    except ValueError:
        return str(path)


def scan_file(path: Path, text: str, roles: re.Pattern, site_density: str | None, out: list[dict], base: Path = ROOT):
    rel = rel_path(path, base)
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
        if product and (p.name in ARMATURA_COPIES or ARMATURA_MARK.match(p.read_text(encoding="utf-8", errors="replace")[:200])):
            continue
        yield p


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
    """사이트 이름 → 판정 목록. 포털(샘플 폴더 바로 아래 파일)과 공용(shared)도 따로 센다"""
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


def scan_root(root: Path, roles: re.Pattern) -> dict[str, list[dict]]:
    """제품 폴더 하나. 파일 이름은 그 폴더에서 센 상대 경로다"""
    found: list[dict] = []
    density = site_density(root)
    for p in site_files(root, product=True):
        text = p.read_text(encoding="utf-8", errors="replace")
        if p.suffix == ".html":
            check_html_density(p, text, found, root)
        scan_file(p, text, roles, density, found, root)
    return {root.name: found}


def check_notes() -> dict[str, str]:
    """판정 이름 → 설명. 이 모듈 설명의 판정 표(「  <판정 이름> <설명>」 줄과 더 깊이 들인 이어지는 줄)를 읽는다.
    문서 사이트(guides.py)와 규칙 요약 파일(build_rules.py)이 손으로 옮겨 적지 않게 여기 하나만 둔다"""
    notes: dict[str, str] = {}
    cur = None
    for line in (__doc__ or "").splitlines():
        name = next((n for n in CHECKS if line.startswith("  " + n + " ")), None)
        if name:
            cur = name
            notes[name] = line[len(name) + 2:].strip()
        elif cur and line.startswith(" " * 10) and line.strip():
            notes[cur] += " " + line.strip()
        else:
            cur = None
    return notes


def counts(found: list[dict]) -> dict[str, int]:
    return {c: sum(1 for f in found if f["check"] == c) for c in CHECKS}


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--root", type=Path, help="샘플 대신 볼 제품 폴더. 모든 판정이 경고다")
    ap.add_argument("--verbose", action="store_true", help="자리마다 한 줄")
    ap.add_argument("--json", action="store_true", help="사이트별 판정 수를 JSON 으로")
    ap.add_argument("--strict", action="store_true", help="제품 폴더에서 경고가 하나라도 있으면 종료 코드 1")
    args = ap.parse_args(argv)

    roles = role_decl_pattern(role_names())
    product = args.root is not None
    if product and not args.root.is_dir():
        print(f"폴더가 없다: {args.root}", file=sys.stderr)
        return 2
    result = scan_root(args.root.resolve(), roles) if product else scan_samples(roles)

    if product:
        failures = sum(len(found) for found in result.values()) if args.strict else 0
    else:
        failures = sum(1 for found in result.values() for f in found if f["check"] in FAIL_IN_SAMPLES)
    if args.json:
        print(json.dumps({site: counts(found) for site, found in result.items()}, ensure_ascii=False, indent=2))
        return 1 if failures else 0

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
