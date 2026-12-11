"""tokens.json → tokens.css."""
import re
import sys

import build_themes
import density
from tokens_lib import ROOT, load, prefix_vars, themes

OUT = ROOT / "tokens.css"
LENGTH_KEYS = ("fontSize", "lineHeight", "letterSpacing")
NARROW_MEDIA = "(max-width: 639.98px)"  # :root 토큰은 컨테이너 쿼리로 바꿀 수 없어 화면 폭으로 나눈다
COARSE_MEDIA = "(pointer: coarse)"


def css_value(v):
    m = re.fullmatch(r"\{(.+)\}", v)
    return f"var(--cherrie-{m.group(1)})" if m else prefix_vars(v)


def per_theme(doc, families):
    """색·그림자처럼 테마마다 값이 다른 토큰을 테마별로 모은다."""
    ids = themes(doc)
    out = {t: [] for t in ids}
    for fam in families:
        for tok in doc.get(fam, {}).get("tokens", []):
            v = tok["value"]
            for t in ids:
                if isinstance(v, dict):
                    if t in v:
                        out[t].append((tok["name"], v[t]))
                elif t == ids[0]:
                    out[t].append((tok["name"], v))
    return out


def preset_blocks(doc):
    """프리셋마다 [data-preset] 블록 하나. 값이 토큰 참조라 테마가 바뀌어도 같은 블록이 맞다."""
    out = []
    for item in doc.get("presets", {}).get("items", []):
        # :root[...] 를 함께 써서 시스템 어두운 테마 블록(:root:not([data-theme]))보다 우선한다.
        # 프리셋 안에 data-theme 상자(Example 캔버스 등)가 있으면 그 상자의 테마 블록이 값을 되돌리므로 그 상자에도 다시 건다
        pid = item["id"]
        out.append(f':root[data-preset="{pid}"], [data-preset="{pid}"], [data-preset="{pid}"] [data-theme] {{')
        out += [f"  --cherrie-{n}: {css_value(v)};" for n, v in item["values"].items()]
        out += ["}", ""]
    return out


def narrow_decls(st):
    """글자 스타일의 좁은 폭 값. 크기·줄 높이에 더해 굵기·자간도 받는다(heading-2 는 600, -0.01em)."""
    n, nw = st["name"], st["narrow"]
    out = [f"--cherrie-type-{n}-size: {nw['fontSize']}", f"--cherrie-type-{n}-line: {nw['lineHeight']}"]
    if "fontWeight" in nw:
        out.append(f"--cherrie-type-{n}-weight: {nw['fontWeight']}")
    if "letterSpacing" in nw:
        out.append(f"--cherrie-type-{n}-tracking: {nw['letterSpacing']}")
    return out


def media_block(query, decls):
    """@media 안 :root 한 블록. 선언이 없으면 아무것도 내지 않는다."""
    if not decls:
        return []
    return [f"@media {query} {{", "  :root {"] + [f"    {d};" for d in decls] + ["  }", "}", ""]


def layout_blocks(doc):
    """배치 원시 블록의 변수. 매개변수(params)는 @property 로 물려주지 않게(inherits: false) 등록하고,
    맥락 변수(context)는 :root 에 기본값을 둔다. 둘 다 tokens.json 의 layout 에서 온다(docs/layout.md 「맥락 계약」)."""
    lay = doc.get("layout")
    if not lay:
        return []
    out = ["/* 배치 블록 매개변수 — 블록 하나에만 준다. 물려주면 바깥 블록의 값이 안쪽 블록까지 내려간다(tokens.json layout.params) */"]
    out += [f'@property --cherrie-{p["name"]} {{ syntax: "*"; inherits: false; }}' for p in lay.get("params", [])]
    out += ["", "/* 배치 맥락 변수 — 부모 블록이 내보내고 자식이 읽는다(tokens.json layout.context) */", ":root {"]
    out += [f"  --cherrie-{c['name']}: {prefix_vars(c['value'])};" for c in lay.get("context", [])]
    return out + ["}", ""]


def main():
    doc = load()
    ids = themes(doc)
    # 머리 이름은 제품 이름 Cherrie 로 고정한다(tokens.json 의 name 은 0.1 의 이름이다). 0.1 사본(Armatura —)은 check_spacing.py 가 함께 알아본다
    lines = ["/* Cherrie — generated from tokens.json */", ""]
    lines += layout_blocks(doc)
    themed = per_theme(doc, ("color", "shadow"))
    for i, t in enumerate(ids):
        sel = f':root, [data-theme="{t}"]' if i == 0 else f'[data-theme="{t}"]'
        block = [f"  --cherrie-{n}: {css_value(v)};" for n, v in themed[t]]
        scheme = "  color-scheme: dark;" if t == "dark" else "  color-scheme: light;"
        lines += [sel + " {", scheme] + block + ["}", ""]
        if t == "dark":
            # 속성이 없으면 시스템 설정을 따른다. data-theme="light" 로 고정할 수 있다.
            lines += ['@media (prefers-color-scheme: dark) {', '  :root:not([data-theme]) {', "  " + scheme]
            lines += ["  " + b for b in block] + ["  }", "}", ""]
    lines.append(":root {")
    for fam, body in doc.items():
        if fam in ("name", "color", "presets", "type", "shadow", "density") or not isinstance(body, dict):
            continue
        lines += [f"  --cherrie-{t['name']}: {prefix_vars(t['value'])};" for t in body.get("tokens", [])]
    for key, stack in doc["type"]["families"].items():
        lines.append(f"  --cherrie-font-{key}: {stack};")
    fams = doc["type"]["families"]
    styles = []
    for group in doc["type"]["groups"]:
        for st in group["styles"]:
            styles.append((st, st.get("family", group["family"])))
    # 글자 스타일: 클래스와 제품 CSS 가 같은 값을 쓰도록 변수로도 낸다(테마·폭에 따라 바뀌지 않는다).
    for st, fam in styles:
        n = st["name"]
        lines += [f"  --cherrie-type-{n}-size: {st['fontSize']};", f"  --cherrie-type-{n}-line: {st['lineHeight']};",
                  f"  --cherrie-type-{n}-weight: {st['fontWeight']};"]
        if "letterSpacing" in st:
            lines.append(f"  --cherrie-type-{n}-tracking: {st['letterSpacing']};")
        lines.append(f"  --cherrie-type-{n}: var(--cherrie-type-{n}-weight) var(--cherrie-type-{n}-size)/var(--cherrie-type-{n}-line) var(--cherrie-font-{fam});")
    lines += ["}", ""]
    lines += preset_blocks(doc)
    lines += media_block(NARROW_MEDIA, [decl for st, _ in styles if "narrow" in st for decl in narrow_decls(st)])
    lines += media_block(COARSE_MEDIA, [
        f"--cherrie-{t['name']}: {prefix_vars(t['coarse'])}" for body in doc.values() if isinstance(body, dict)
        for t in body.get("tokens", []) if "coarse" in t])
    # 밀도 역할 토큰과 폭 규칙. 검사 일곱 가운데 하나라도 어기면 tokens.css 를 쓰지 않고 멈춘다
    den_lines, errors = density.run(doc)
    if errors:
        print("밀도 검사 실패:", file=sys.stderr)
        for e in errors:
            print("  " + e, file=sys.stderr)
        sys.exit(1)
    lines += den_lines
    # 글자 클래스는 cherrie-type- 접두를 달고 @layer cherrie 안에 둔다. 제품의 .title·.label 같은 이름과 부딪치지 않고, 제품 CSS 가 늘 이긴다
    lines.append("@layer cherrie {")
    for st, fam in styles:
        n = st["name"]
        decl = [f"font-family: var(--cherrie-font-{fam})" if fam in fams else ""]
        decl += [f"font-size: var(--cherrie-type-{n}-size)", f"line-height: var(--cherrie-type-{n}-line)", f"font-weight: var(--cherrie-type-{n}-weight)"]
        if "letterSpacing" in st:
            decl.append(f"letter-spacing: var(--cherrie-type-{n}-tracking)")
        if "fontVariantNumeric" in st:
            decl.append(f"font-variant-numeric: {st['fontVariantNumeric']}")
        lines.append(f"  .cherrie-type-{n} {{ " + "; ".join(d for d in decl if d) + "; }")
    lines.append("}")
    OUT.write_text("\n".join(l for l in lines if l is not None) + "\n")
    print(f"썼다: {OUT.relative_to(ROOT)} (밀도 {len(doc['density']['levels'])}단계 · 역할 {len(doc['density']['roles'])}개, 검사 일곱 통과)")
    # 견본 테마의 브랜드 열 단계는 tokens.json 의 회색 값에 맞춰 계산하므로 토큰을 다시 만들 때 함께 다시 쓴다
    build_themes.write()


if __name__ == "__main__":
    main()
