"""견본 테마 원천(themes/themes.json) → 덮어쓰기 CSS(themes/<id>.css).

  python3 scripts/build_themes.py          # 쓴다(build_tokens.py 도 끝에서 부른다)
  python3 scripts/build_themes.py --check  # 쓰지 않고, 파일이 원천과 같은지만 본다. 다르면 종료 코드 1

견본 테마는 토큰의 값 네 묶음만 바꾼다: 브랜드 색 열 단계(brand-50~900), 글꼴(font-sans·display·mono),
모서리(radius-xs~xl), 그림자(shadow-xs~lg). 의미 토큰(bg·text·accent·key …)의 이름과 별칭은 그대로라
부품 CSS 를 고치지 않아도 화면 전체가 따라온다(docs/principles.md 「뼈대와 살」). 이 네 묶음 밖의 토큰을 적으면 멈춘다.

브랜드 열 단계는 대표색(brand) 하나에서 scripts/brand.py 의 build 로 만든다 — 같은 명도 사다리와 대비 조건을 지킨다.
대비·색상각 검사는 check_contrast.py 가 견본 테마마다 두 테마(밝음·어두움)×프리셋으로 다시 잰다.

CSS 는 tokens.css 다음에 불러온다. 선택자는 tokens.css 와 같은 자리(:root·[data-theme]·시스템 어두운 테마)라
뒤에 온 이 파일이 이긴다. 글꼴을 내려받는 테마는 맨 위 @import 한 줄이 있다 — 제품 CSS 에 붙일 때도 맨 위에 둔다."""
import argparse
import json
import re
import sys

from brand import STEPS, build as brand_build, with_brand
from tokens_lib import ROOT, load, themes

DIR = ROOT / "themes"
SOURCE = DIR / "themes.json"
ID = re.compile(r"[a-z][a-z0-9-]*")
HEX = re.compile(r"#[0-9a-fA-F]{6}")
FONTS = ("sans", "display", "mono")
RADIUS = ("radius-xs", "radius-sm", "radius-md", "radius-lg", "radius-xl")  # radius-none(0)·radius-full(알약)은 뜻이 고정이라 바꾸지 않는다
SHADOW = ("shadow-xs", "shadow-sm", "shadow-md", "shadow-lg")  # photo-ring 은 그림자가 아니라 사진 안쪽 고리다
FIELDS = {"id", "name", "summary", "brand", "import", "fonts", "radius", "shadow"}
MARK = "themes/themes.json 에서 만든 파일이다"  # 만든 파일의 머리줄. 이 줄이 있는 파일만 낡으면 지운다
# 2026-12-08 전 머리줄. 테마 CSS 는 문서 사이트 테마 쪽에 글 그대로 보여, 저장소 스크립트 이름을 머리줄에서 뺐다. 옛 머리줄 파일도 만든 파일로 본다
OLD_MARKS = ("themes/themes.json 에서 scripts/build_themes.py 가 만들었다",)


def items():
    """themes.json 의 견본 테마 목록. 규칙을 어기면 무엇이 틀렸는지 적고 멈춘다."""
    doc = json.loads(SOURCE.read_text())
    out, seen = [], set()
    for it in doc["items"]:
        where = f"themes/themes.json 「{it.get('id', '?')}」"
        extra = set(it) - FIELDS
        if extra:
            sys.exit(f"{where}: 모르는 칸 {sorted(extra)}. 견본 테마는 브랜드 색·글꼴·모서리·그림자만 바꾼다.")
        if not ID.fullmatch(it["id"]) or it["id"] in seen or it["id"] == "base":
            sys.exit(f"{where}: id 는 영문 소문자로 시작하는 겹치지 않는 이름이다(base 는 기본 스타일 자리).")
        seen.add(it["id"])
        if not HEX.fullmatch(it["brand"]):
            sys.exit(f"{where}: brand 는 #rrggbb 대표색이다.")
        for key, allowed in (("fonts", FONTS), ("radius", RADIUS), ("shadow", SHADOW)):
            bad = set(it.get(key, {})) - set(allowed)
            if bad:
                sys.exit(f"{where}: {key} 에 바꿀 수 없는 토큰 {sorted(bad)}. 바꾸는 자리는 {' · '.join(allowed)} 이다.")
        for name, v in it.get("shadow", {}).items():
            if set(v) != {"light", "dark"}:
                sys.exit(f"{where}: {name} 은 light·dark 두 값을 다 적는다(어두운 테마 그림자는 고리가 따로다).")
        if it.get("import") and not it["import"].startswith("https://"):
            sys.exit(f"{where}: import 는 https 글꼴 주소다.")
        out.append(it)
    return out


def brand_values(item):
    """대표색 → brand-50~900 값(oklch 문자열)."""
    values, _hue, _chroma = brand_build(item["brand"])
    return values


def with_theme(doc, item):
    """견본 테마의 브랜드 열 단계를 넣은 새 tokens doc. 대비 검사·문서 사이트가 쓴다(글꼴·모서리·그림자는 대비와 상관없다)."""
    return with_brand(doc, brand_values(item))


def declarations(item):
    """{"root": [...], "light": [...], "dark": [...]} — 블록마다 (이름, 값)."""
    root = [(f"font-{k}", v) for k, v in item.get("fonts", {}).items()]
    root += list(item.get("radius", {}).items())
    light = [(f"brand-{s}", v) for s, v in brand_values(item).items()]
    light += [(n, v["light"]) for n, v in item.get("shadow", {}).items()]
    dark = [(n, v["dark"]) for n, v in item.get("shadow", {}).items()]
    return {"root": root, "light": light, "dark": dark}


def css(item, doc=None):
    doc = doc or load()
    light_id, dark_id = themes(doc)[0], themes(doc)[-1]
    d = declarations(item)
    block = lambda decls, pad="  ": [f"{pad}--cherrie-{n}: {v};" for n, v in decls]
    lines = []
    if item.get("import"):
        lines += [f'@import url("{item["import"]}");', ""]
    lines += [
        f"/* Armatura 견본 테마 「{item['name']}」({item['id']}) — {MARK}. 손으로 고치지 않는다.",
        f"   {item['summary']}",
        f"   대표색 {item['brand']} → brand-{STEPS[0]}~{STEPS[-1]}. tokens.css 다음에 불러온다. 바꾸는 값: 브랜드 색 · 글꼴 · 모서리 · 그림자. */",
        "",
        # 브랜드 열 단계는 tokens.css 처럼 밝은 테마 블록에 둔다. 상자 안에서 data-theme="light" 로 되돌린 곳도 이 값을 다시 받는다
        f':root, [data-theme="{light_id}"] {{',
    ] + block(d["light"]) + ["}", ""]
    if d["dark"]:
        lines += [f'[data-theme="{dark_id}"] {{'] + block(d["dark"]) + ["}", ""]
        lines += ["@media (prefers-color-scheme: dark) {", "  :root:not([data-theme]) {"] + block(d["dark"], "    ") + ["  }", "}", ""]
    if d["root"]:
        lines += [":root {"] + block(d["root"]) + ["}", ""]
    return "\n".join(lines)


def outputs():
    doc = load()
    return {DIR / f"{it['id']}.css": css(it, doc) for it in items()}


def generated(path):
    """build_themes.py 가 만든 파일인가(머리줄은 @import 다음 몇 줄 안에 있다)."""
    head = "\n".join(path.read_text().splitlines()[:6])
    return any(m in head for m in (MARK, *OLD_MARKS))


def leftovers(files):
    """원천에 없는 themes/*.css 를 (만든 파일, 손으로 둔 파일) 로 나눈다."""
    extra = sorted(p for p in DIR.glob("*.css") if p not in files)
    return [p.name for p in extra if generated(p)], [p.name for p in extra if not generated(p)]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true", help="쓰지 않고 themes/*.css 가 원천과 같은지 본다")
    a = ap.parse_args()
    files = outputs()
    stale, mine = leftovers(files)
    if a.check:
        bad = [p.name for p, text in files.items() if not p.exists() or p.read_text() != text]
        for n in bad:
            print(f"낡음: themes/{n} — python3 scripts/build_themes.py 를 다시 실행한다")
        for n in stale:
            print(f"원천에서 빠진 테마의 낡은 파일: themes/{n} — python3 scripts/build_themes.py 가 지운다")
        for n in mine:
            print(f"알림: themes/{n} 은 themes.json 에 없고 build_themes.py 가 만든 파일도 아니다. 그대로 둔다")
        return 1 if bad or stale else 0
    write(files)
    return 0


def write(files=None):
    """만든 파일을 쓰고, 원천에서 빠진 테마의 낡은 파일(머리줄이 있는 것)만 지운다.
    머리줄이 없는 themes/*.css(손으로 만든 테마·실험 파일)는 지우지 않고 알린다 — build_tokens.py 가 이 함수를 부르므로 조용히 사라지면 안 된다."""
    files = files if files is not None else outputs()
    stale, mine = leftovers(files)
    for p, text in files.items():
        p.write_text(text)
    for n in stale:
        (DIR / n).unlink()
    for n in mine:
        print(f"알림: themes/{n} 은 themes.json 에 없는 손으로 둔 파일이라 그대로 둔다")
    print(f"썼다: themes/ 견본 테마 {len(files)}벌({', '.join(p.stem for p in files)})" + (f", 지운 낡은 파일 {len(stale)}개" if stale else ""))


if __name__ == "__main__":
    sys.exit(main())
