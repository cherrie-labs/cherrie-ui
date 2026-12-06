"""tokens.json → tokens.css. 디자인 시스템 페이지가 만드는 tokens.css 와 같은 모양으로 쓴다."""
import re

from tokens_lib import ROOT, load, themes

OUT = ROOT / "tokens.css"
LENGTH_KEYS = ("fontSize", "lineHeight", "letterSpacing")


def css_value(v):
    m = re.fullmatch(r"\{(.+)\}", v)
    return f"var(--{m.group(1)})" if m else v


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


def main():
    doc = load()
    ids = themes(doc)
    lines = [f"/* {doc['name']} — generated from tokens.json */", ""]
    themed = per_theme(doc, ("color", "shadow"))
    for i, t in enumerate(ids):
        sel = f':root, [data-theme="{t}"]' if i == 0 else f'[data-theme="{t}"]'
        block = [f"  --{n}: {css_value(v)};" for n, v in themed[t]]
        scheme = "  color-scheme: dark;" if t == "dark" else "  color-scheme: light;"
        lines += [sel + " {", scheme] + block + ["}", ""]
        if t == "dark":
            # 속성이 없으면 시스템 설정을 따른다. data-theme="light" 로 고정할 수 있다.
            lines += ['@media (prefers-color-scheme: dark) {', '  :root:not([data-theme]) {', "  " + scheme]
            lines += ["  " + b for b in block] + ["  }", "}", ""]
    lines.append(":root {")
    for fam, body in doc.items():
        if fam in ("name", "version", "color", "type", "shadow") or not isinstance(body, dict):
            continue
        lines += [f"  --{t['name']}: {t['value']};" for t in body.get("tokens", [])]
    for key, stack in doc["type"]["families"].items():
        lines.append(f"  --font-{key}: {stack};")
    fams = doc["type"]["families"]
    styles = []
    for group in doc["type"]["groups"]:
        for st in group["styles"]:
            styles.append((st, st.get("family", group["family"])))
    # 글자 스타일: 클래스와 제품 CSS 가 같은 값을 쓰도록 변수로도 낸다(테마·폭에 따라 바뀌지 않는다).
    for st, fam in styles:
        n = st["name"]
        lines += [f"  --type-{n}-size: {st['fontSize']};", f"  --type-{n}-line: {st['lineHeight']};",
                  f"  --type-{n}-weight: {st['fontWeight']};"]
        if "letterSpacing" in st:
            lines.append(f"  --type-{n}-tracking: {st['letterSpacing']};")
        lines.append(f"  --type-{n}: var(--type-{n}-weight) var(--type-{n}-size)/var(--type-{n}-line) var(--font-{fam});")
    lines += ["}", ""]
    # 글자 클래스는 ui-type- 접두를 달고 @layer armatura 안에 둔다. 제품의 .title·.label 같은 이름과 부딪치지 않고, 제품 CSS 가 늘 이긴다
    lines.append("@layer armatura {")
    for st, fam in styles:
        n = st["name"]
        decl = [f"font-family: var(--font-{fam})" if fam in fams else ""]
        decl += [f"font-size: var(--type-{n}-size)", f"line-height: var(--type-{n}-line)", f"font-weight: var(--type-{n}-weight)"]
        if "letterSpacing" in st:
            decl.append(f"letter-spacing: var(--type-{n}-tracking)")
        lines.append(f"  .ui-type-{n} {{ " + "; ".join(d for d in decl if d) + "; }")
    lines.append("}")
    OUT.write_text("\n".join(l for l in lines if l is not None) + "\n")
    print(f"썼다: {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
