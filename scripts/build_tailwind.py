"""tokens.json → dist/tailwind.css (Tailwind v4 연결 파일).

Cherrie 토큰(--cherrie-*)을 Tailwind 테마 이름 공간에 잇고(@theme inline), 상태 별칭 변형(@custom-variant)을 정한다.
값을 복사하지 않고 var(--cherrie-*)를 가리킨다. 그래서 data-theme·data-density 가 바뀌면 유틸리티도 따라간다.

  python3 scripts/build_tailwind.py            dist/tailwind.css 를 다시 쓴다
  python3 scripts/build_tailwind.py --check    파일이 원천과 맞는지만 본다(다르면 종료 코드 1)

이름공간 대응(토큰 → Tailwind 변수 → 유틸리티 예)은 NAMESPACES 표와 docs/tailwind.md 에 있다."""
import re
import sys

from tokens_lib import ROOT, load, prefix_vars

OUT = ROOT / "dist" / "tailwind.css"

# 날것 색 단계. 의미 토큰이 가리키는 값이라 화면 코드에서 직접 쓰지 않는다. neutral-* 는 Tailwind 기본 팔레트(neutral-50~950)와 이름이 겹친다
RAW_COLOR = re.compile(r"^(neutral|brand)-\d+$")

# 토큰 묶음 → (Tailwind 변수 접두, 토큰 이름에서 뗄 접두, 설명). 뗄 접두가 비어 있으면 이름을 그대로 쓴다
NAMESPACES = [
    ("color", "--color-", "", "bg-surface · text-text-2 · border-border (날것 neutral-*·brand-* 는 뺀다)"),
    ("spacing", "--spacing-", "", "p-space-8 · gap-gap-block (space-*, 역할 gap-*·pad-*, distance-*)"),
    ("size", "--spacing-", "", "h-control-md · w-side-width · max-w-measure (max-w 도 --spacing-* 를 읽는다)"),
    ("radius", "--radius-", "radius-", "rounded-md · rounded-full"),
    ("shadow", "--shadow-", "shadow-", "shadow-md · shadow-photo-ring"),
    ("duration", "--transition-duration-", "duration-", "duration-fast"),
    ("easing", "--ease-", "ease-", "ease-smooth-out · ease-out"),
    ("scale", "--scale-", "scale-", "scale-small"),
    ("blur", "--blur-", "blur-", "blur-small · backdrop-blur-large"),
    ("zIndex", "--z-index-", "z-", "z-modal · z-tooltip"),
    ("distance", "--spacing-", "", "translate-y-distance-small"),
    ("breakpoint", "--breakpoint-", "bp-", "md:flex (값은 숫자 그대로, @media 가 var() 를 못 읽는다)"),
]

# 상태 별칭 변형: (별칭, 선택자). 설계의 공통 상태 사전이 정한 값 없는 data-* 와 값 있는 data-side·data-align 이다.
# 디자인 CSS 는 ARIA·브라우저 상태를 읽고, 헤드리스 코어가 같은 뜻의 data-* 를 함께 낸다. 이 변형은 그 data-* 를 읽는다
BOOLEAN_STATES = [
    "open", "closing", "expanded", "selected", "checked", "indeterminate", "pressed",
    "current", "highlighted", "disabled", "invalid", "busy",
]
VALUED_STATES = [("side", ["top", "bottom", "left", "right"]), ("align", ["start", "center", "end"])]


def variants():
    """(별칭, 선택자) 목록. 값 없는 상태는 &[data-<이름>], 값 있는 상태는 &[data-<이름>="<값>"]."""
    out = [(f"cherrie-{s}", f"&[data-{s}]") for s in BOOLEAN_STATES]
    for name, values in VALUED_STATES:
        out += [(f"cherrie-{name}-{v}", f'&[data-{name}="{v}"]') for v in values]
    return out


def literal(value):
    """@media 안에서 쓰는 값은 var() 일 수 없다. 숫자 값만 받는다."""
    value = prefix_vars(value)
    if not re.fullmatch(r"[\d.]+(px|rem|em)", value):
        raise ValueError(f"브레이크포인트 값이 숫자 길이가 아니다: {value}")
    return value


def theme_lines(doc):
    """@theme inline 안의 선언 목록. (이름공간 이름, 선언 줄) 쌍."""
    out = []
    for fam, prefix, strip, _ in NAMESPACES:
        for tok in doc[fam]["tokens"]:
            name = tok["name"]
            if fam == "color" and RAW_COLOR.match(name):
                continue
            short = name[len(strip):] if strip and name.startswith(strip) else name
            value = literal(tok["value"]) if fam == "breakpoint" else f"var(--cherrie-{name})"
            out.append((fam, f"{prefix}{short}: {value};"))
    # 밀도 역할: 간격·크기·합은 spacing, 글자는 text
    for role in doc["density"]["roles"]:
        n, kind = role["name"], role["kind"]
        if kind in ("space", "size", "sum"):
            out.append(("density", f"--spacing-{n}: var(--cherrie-{n});"))
        elif kind == "type":
            out += [("density", f"--text-{n}: var(--cherrie-{n}-size);"),
                    ("density", f"--text-{n}--line-height: var(--cherrie-{n}-line);"),
                    ("density", f"--text-{n}--letter-spacing: var(--cherrie-{n}-tracking);")]
    # 글꼴
    for key in doc["type"]["families"]:
        out.append(("font", f"--font-{key}: var(--cherrie-font-{key});"))
    # 글자 스타일: 크기가 값이고 줄 높이·굵기·자간은 곁 변수다
    for group in doc["type"]["groups"]:
        for st in group["styles"]:
            n = st["name"]
            out += [("text", f"--text-{n}: var(--cherrie-type-{n}-size);"),
                    ("text", f"--text-{n}--line-height: var(--cherrie-type-{n}-line);"),
                    ("text", f"--text-{n}--font-weight: var(--cherrie-type-{n}-weight);")]
            if "letterSpacing" in st:
                out.append(("text", f"--text-{n}--letter-spacing: var(--cherrie-type-{n}-tracking);"))
    return out


def check_names(pairs):
    """같은 Tailwind 변수를 두 번 내면 뒤의 것이 앞의 것을 조용히 덮는다. 그 일을 막는다."""
    seen = {}
    for fam, line in pairs:
        key = line.split(":")[0]
        if key in seen:
            raise ValueError(f"Tailwind 변수가 겹친다: {key} ({seen[key]} 와 {fam})")
        seen[key] = fam


def build(doc):
    pairs = theme_lines(doc)
    check_names(pairs)
    lines = [
        "/* Cherrie — Tailwind v4 연결 파일. tokens.json 에서 만든다(scripts/build_tailwind.py) */",
        "/* 쓰는 곳: @import \"cherrie/tailwind.css\"; 층 순서는 docs/tailwind.md 「층 순서」 */",
        "",
        "/* inline 이라 유틸리티가 var(--cherrie-*)를 쓰는 요소에서 바로 읽는다. data-theme·data-density 를 건 안쪽 상자에서도 맞는다.",
        "   inline 이 아니면 :root 에서 값이 정해져 안쪽 상자의 테마·밀도가 유틸리티에 닿지 않는다 */",
        "@theme inline {",
    ]
    group = None
    for fam, line in pairs:
        if fam != group:
            group = fam
            lines.append(f"  /* {fam} */")
        lines.append("  " + line)
    lines += ["}", "", "/* 상태 별칭 변형. group-cherrie-open: · peer-cherrie-selected: 처럼 group-·peer-·has-·not- 와 겹쳐 쓴다 */"]
    lines += [f"@custom-variant {alias} ({sel});" for alias, sel in variants()]
    return "\n".join(lines) + "\n"


def main():
    text = build(load())
    if "--check" in sys.argv:
        if not OUT.exists() or OUT.read_text() != text:
            print("dist/tailwind.css 가 tokens.json 과 다르다. python3 scripts/build_tailwind.py 를 돌린다", file=sys.stderr)
            return 1
        return 0
    OUT.write_text(text)
    print(f"썼다: {OUT.relative_to(ROOT)} (변수 {sum(1 for l in text.splitlines() if l.strip().startswith('--'))}개 · 변형 {len(variants())}개)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
