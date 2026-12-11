"""tokens.json 의 density(밀도 역할 토큰) → tokens.css 블록, 그리고 빌드 검사 일곱.

블록 순서: 기본 단계(regular) → 나머지 단계 → 미디어 셋(좁은 폭 · 손가락 · 글자 좁은 폭) → 틀 블록 → data-width 규칙.
선택자 세기가 같으므로 뒤 블록이 이긴다. html[data-density="compact"]는 :root 에도 맞으므로
한 블록 묶음 안의 세 단계는 언제나 같은 변수 집합을 선언한다(검사 1).

블록 묶음은 범위가 둘이다.
- 상자 범위(box): 어느 요소에 단 data-density 에도 걸린다. 섬(안쪽 상자에 단 data-density)도 이 값을 받는다.
- 쪽 범위(page): scope 가 "page"인 역할(page-gutter · page-pad-*). :root, html, .cherrie-page 에 단 data-density 에만 걸린다.
  섬은 이 값을 다시 선언하지 않고 바깥 값을 물려받는다. Container · AppShell 본문이 자기 안에서 정한 여백을
  섬 안에서도 그대로 써야, 끝까지 붙는 표 · 목록의 음수 여백이 가장자리에 맞는다.

틀 블록(.cherrie-page[data-frame="read"])은 frames 에서 만든다. 단계마다 값이 다를 수 있으므로 상자 범위 블록이
도움 변수 --cherrie-<틀>-<역할>(예: --cherrie-read-copy-lead)을 선언하고, 틀 블록은 --cherrie-<역할>: var(--cherrie-<틀>-<역할>)로 바꿔 낀다.
검사 5 · 7 은 낸 블록의 선언을 따라가 글자 크기를 구하므로, tokens.css 에 나간 값을 그대로 본다.
"""
import re

from tokens_lib import ROOT, prefix_vars

PX = re.compile(r"^(-?\d+(?:\.\d+)?)px$")
REF = re.compile(r"^\{(.+)\}$")
VAR = re.compile(r"^var\(--cherrie-([a-z0-9-]+)\)$")
MEDIA_ORDER = ("narrow", "touch", "typeNarrow")
# 검사 5 가 보는 폭(넓은 폭 · 640px 미만)
HEADING_WIDTHS = (False, True)


# ── 값 풀기 ──

def raw_tokens(doc):
    """원시 토큰 이름 → (묶음, 토큰). 역할 값의 {이름} 참조가 가리키는 곳."""
    out = {}
    for fam, body in doc.items():
        if fam in ("color", "density", "type") or not isinstance(body, dict):
            continue
        for t in body.get("tokens", []):
            out[t["name"]] = (fam, t)
    return out


def type_styles(doc):
    """글자 스타일 이름 → (스타일, 글꼴 묶음 이름)."""
    return {st["name"]: (st, st.get("family", g["family"])) for g in doc["type"]["groups"] for st in g["styles"]}


def css_value(v):
    m = REF.match(v)
    return f"var(--cherrie-{m.group(1)})" if m else prefix_vars(v)


def px_of(value, raw, depth=0):
    """{space-12}·44px·var(--cherrie-space-16) → 숫자(px). 풀 수 없으면 None."""
    if depth > 8:
        return None
    m = PX.match(value)
    if m:
        return float(m.group(1))
    m = REF.match(value) or VAR.match(value)
    if m and m.group(1) in raw:
        return px_of(raw[m.group(1)][1]["value"], raw, depth + 1)
    return None


def style_spec(value):
    """글자 역할 값: "body" 또는 {"style": "title", "weight": 400}."""
    return (value, None) if isinstance(value, str) else (value["style"], value.get("weight"))


def type_decls(name, value, styles):
    """글자 역할 하나 → 축약값 · -size · -line · -tracking 네 변수."""
    sname, weight = style_spec(value)
    st, fam = styles[sname]
    short = f"var(--cherrie-type-{sname})" if weight is None else \
        f"{weight} var(--cherrie-type-{sname}-size)/var(--cherrie-type-{sname}-line) var(--cherrie-font-{fam})"
    track = f"var(--cherrie-type-{sname}-tracking)" if "letterSpacing" in st else "0"
    return [(f"--cherrie-{name}", short), (f"--cherrie-{name}-size", f"var(--cherrie-type-{sname}-size)"),
            (f"--cherrie-{name}-line", f"var(--cherrie-type-{sname}-line)"), (f"--cherrie-{name}-tracking", track)]


# ── 블록 만들기 ──

def levels(den):
    """기본 단계가 먼저인 단계 id 목록."""
    ids = [lv["id"] for lv in den["levels"]]
    return [den["default"]] + [i for i in ids if i != den["default"]]


def base_decls(den, level, styles):
    out = []
    for role in den["roles"]:
        n, kind = role["name"], role["kind"]
        if kind in ("space", "size"):
            out.append((f"--cherrie-{n}", css_value(role["values"][level])))
            if role.get("exposeNarrow"):
                out.append((f"--cherrie-{n}-narrow", css_value(role["narrow"][level])))
        elif kind == "type":
            out += type_decls(n, role["values"][level], styles)
        elif kind == "sum":
            parts = [css_value(p) if REF.match(p) else f"var(--cherrie-{p})" for p in role["of"]]
            out.append((f"--cherrie-{n}", "calc(" + " + ".join(parts) + ")"))
    return out


def media_decls(den, media, level, styles):
    out = []
    for role in den["roles"]:
        n, kind = role["name"], role["kind"]
        if media == "narrow" and kind in ("space", "size") and "narrow" in role:
            out.append((f"--cherrie-{n}", f"var(--cherrie-{n}-narrow)" if role.get("exposeNarrow") else css_value(role["narrow"][level])))
        elif media == "touch" and "touch" in role:
            out.append((f"--cherrie-{n}", css_value(role["touch"][level])))
        elif media == "typeNarrow" and kind == "type" and "narrow" in role:
            # 이 역할을 바꿔 끼우는 단계가 하나라도 있으면 세 단계 모두 선언한다(검사 1). 바꾸지 않는 단계는 넓은 폭 스타일 그대로다
            out += type_decls(n, role["narrow"].get(level, role["values"][level]), styles)
    return out


def page_roles(den):
    return {r["name"] for r in den["roles"] if r.get("scope") == "page"}


def floating_selector(den, level):
    """뜨는 면을 floating.level 값으로 그리는 선택자. 가장 가까운 data-density 조상이 inside 단계이고
    요소 자신에 data-density 가 없을 때만 맞는다. compact 사이트 안 spacious 섬의 뜨는 면도 regular 로 그린다."""
    attr, fl = den["attribute"], den["floating"]
    out = []
    for lv in fl["inside"]:
        out.append(f'[{attr}="{lv}"] :is({", ".join(fl["selectors"])})'
                   f':not([{attr}]):not([{attr}="{lv}"] [{attr}]:not([{attr}="{lv}"]) *)')
    return out if level == fl["level"] else []


def selector(den, level, scope="box"):
    attr = den["attribute"]
    if scope == "page":
        sel = [f'html[{attr}="{level}"]', f'.cherrie-page[{attr}="{level}"]']
        return ",\n".join(([":root"] if level == den["default"] else []) + sel)
    if level != den["default"]:
        return f'[{attr}="{level}"]'
    return ",\n".join([":root", f'[{attr}="{level}"]'] + floating_selector(den, level))


def frame_decls(den, frame):
    """틀 블록 선언: --cherrie-역할 · -size · -line · -tracking 을 도움 변수 --cherrie-<틀>-<역할>로 바꿔 낀다."""
    out = []
    for rn in den["frames"][frame]["roles"]:
        for suffix in ("", "-size", "-line", "-tracking"):
            out.append((f"--cherrie-{rn}{suffix}", f"var(--cherrie-{frame}-{rn}{suffix})"))
    return out


def frame_value(den, frame, rn, level):
    v = den["frames"][frame]["roles"][rn]
    return v if isinstance(v, str) else v[level]


def frame_helper_decls(den, level, styles):
    """상자 범위 기본 블록에 넣는 도움 변수. 값이 역할 이름이면 그 역할의 네 변수를 가리키고, 글자 스타일 이름이면 그 스타일이다."""
    roles = {r["name"] for r in den["roles"]}
    out = []
    for frame in den.get("frames", {}):
        for rn in den["frames"][frame]["roles"]:
            v = frame_value(den, frame, rn, level)
            if isinstance(v, str) and v in roles:
                out += [(f"--cherrie-{frame}-{rn}{sx}", f"var(--cherrie-{v}{sx})") for sx in ("", "-size", "-line", "-tracking")]
            else:
                pre = "--cherrie-"  # f 문자열 안에 같은 따옴표를 쓰면 Python 3.12 앞 판에서 문법 오류다
                out += [(f"{pre}{frame}-{k[len(pre):]}", val) for k, val in type_decls(rn, v, styles)]
    return out


def split(decls, page):
    """선언을 (상자 범위, 쪽 범위)로 나눈다. 쪽 역할의 좁은 값(-narrow)도 쪽 범위다."""
    names = {f"--cherrie-{n}" for n in page} | {f"--cherrie-{n}-narrow" for n in page}
    return [d for d in decls if d[0] not in names], [d for d in decls if d[0] in names]


def build(doc):
    """tokens.css 에 넣을 줄과, 검사에 쓰는 블록 구조를 돌려준다.
    블록은 (묶음, 단계, 선언 목록)이다. 묶음은 base · narrow · touch · typeNarrow(상자 범위)와
    그 뒤에 :page 를 붙인 쪽 범위, 그리고 frame:<틀>(단계 None)이다."""
    den = doc["density"]
    styles = type_styles(doc)
    page = page_roles(den)
    blocks = []
    for group in ("base",) + MEDIA_ORDER:
        for lv in levels(den):
            decls = base_decls(den, lv, styles) + frame_helper_decls(den, lv, styles) if group == "base" \
                else media_decls(den, group, lv, styles)
            box, pg = split(decls, page)
            blocks.append((group, lv, box))
            blocks.append((group + ":page", lv, pg))
    for frame in den.get("frames", {}):
        blocks.append((f"frame:{frame}", None, frame_decls(den, frame)))

    lines = ["/* 밀도 — 역할 토큰. tokens.json 의 density 에서 만든다. 사이트 최상위 요소에 data-density 를 단다(없으면 "
             f"{den['default']}). 안쪽 상자에 달면 그 상자만 바뀌는 섬이다. 쪽 여백 역할(page-gutter · page-pad-*)은 "
             ":root · html · .cherrie-page 의 data-density 만 따른다 */"]

    def emit(group, scope, indent):
        out = []
        for g, lv, decls in blocks:
            if g != (group if scope == "box" else group + ":page") or not decls:
                continue
            sel = selector(den, lv, scope).replace("\n", "\n" + indent)
            out.append(f"{indent}{sel} {{")
            out += [f"{indent}  {k}: {v};" for k, v in decls]
            out.append(f"{indent}}}")
        return out

    for group in ("base",) + MEDIA_ORDER:
        indent = "" if group == "base" else "  "
        body = emit(group, "box", indent) + emit(group, "page", indent)
        if not body:
            continue
        if group != "base":
            lines.append(f"/* {den['media'][group]['usage']} */")
            lines.append(f"@media {den['media'][group]['query']} {{")
        lines += body
        if group != "base":
            lines.append("}")
        lines.append("")
    for frame, body in den.get("frames", {}).items():
        lines.append(f"/* 틀 — data-frame=\"{frame}\" 안에서 다시 선언하는 글자 역할. tokens.json 의 density.frames.{frame} 에서 만든다. "
                     f"단계마다 다른 값은 밀도 블록의 --cherrie-{frame}-<역할> 이 준다 */")
        lines.append(f'.cherrie-page[data-frame="{frame}"] {{')
        lines += [f"  {k}: {v};" for k, v in frame_decls(den, frame)]
        lines.append("}")
        lines.append("")
    lines.append(f"/* 폭 — {den['width']['attribute']}. 밀도 블록 뒤에 둔다 */")
    for rule in den["width"]["rules"]:
        lines.append(rule["selector"] + " { " + " ".join(f"--cherrie-{k}: {prefix_vars(v)};" for k, v in rule["values"].items()) + " }")
    lines.append("")
    return lines, blocks


# ── 검사 일곱 ──

def floating_in_base():
    """00-base.css 의 모달 층(:where(dialog…))과 떠 있는 층(:is(…)[popover]) 목록의 클래스."""
    css = (ROOT / "src" / "css" / "00-base.css").read_text()
    found = set()
    for pat in (r":where\(([^)]*dialog\.cherrie-overlay[^)]*)\)", r":is\(([^)]*\.cherrie-popover[^)]*)\)\[popover\]"):
        for m in re.finditer(pat, css):
            found |= set(re.findall(r"\.(cherrie-[a-z0-9_-]+)", m.group(1)))
    return found


def defined_classes():
    out = set()
    for f in (ROOT / "src" / "css").glob("*.css"):
        out |= set(re.findall(r"\.(cherrie-[a-z0-9_-]+)", f.read_text()))
    return out


def check_refs(doc):
    """검사 3. 참조하는 토큰·글자 스타일·역할이 있고, space 역할 값이 spacing 눈금 안이다.
    블록을 만들기 전에 돈다 — 없는 이름이 있으면 블록을 만들 수 없다."""
    den = doc["density"]
    raw = raw_tokens(doc)
    styles = type_styles(doc)
    lvs = levels(den)
    roles = {r["name"]: r for r in den["roles"]}
    errors = []
    scale = {px_of(t["value"], raw) for t in doc["spacing"]["tokens"]}
    for r in den["roles"]:
        n, kind = r["name"], r["kind"]
        for key in ("values", "narrow", "touch"):
            for lv, v in r.get(key, {}).items():
                if lv not in lvs:
                    errors.append(f"[3 참조] {n}.{key}: 없는 단계 {lv}")
                if kind == "type":
                    s = style_spec(v)[0]
                    if s not in styles:
                        errors.append(f"[3 참조] {n}.{key}.{lv}: 없는 글자 스타일 {s}")
                    continue
                m = REF.match(v)
                if m and m.group(1) not in raw:
                    errors.append(f"[3 참조] {n}.{key}.{lv}: 없는 토큰 {v}")
                elif px_of(v, raw) is None:
                    errors.append(f"[3 참조] {n}.{key}.{lv}: px 로 풀 수 없다 {v}")
                elif kind == "space" and px_of(v, raw) not in scale:
                    errors.append(f"[3 참조] {n}.{key}.{lv}: {v} 가 spacing 눈금 밖이다")
        missing = [lv for lv in lvs if kind != "sum" and lv not in r.get("values", {})]
        if missing:
            errors.append(f"[3 참조] {n}: 단계 값이 없다 {missing}")
        for p in r.get("of", []):
            m = REF.match(p)
            if (m and m.group(1) not in raw) or (not m and p not in roles):
                errors.append(f"[3 참조] {n}.of: 없는 토큰·역할 {p}")
    for fname, frame in den.get("frames", {}).items():
        for rn, vals in frame["roles"].items():
            if rn not in roles or roles[rn]["kind"] != "type":
                errors.append(f"[3 참조] frames.{fname}: 글자 역할이 아니다 {rn}")
            per = {lv: vals for lv in lvs} if isinstance(vals, str) else vals
            for lv in lvs:
                if lv not in per:
                    errors.append(f"[3 참조] frames.{fname}.{rn}: 단계 값이 없다 {lv}")
                    continue
                v = per[lv]
                if isinstance(v, str) and v in roles:
                    if roles[v]["kind"] != "type":
                        errors.append(f"[3 참조] frames.{fname}.{rn}.{lv}: 글자 역할이 아니다 {v}")
                elif style_spec(v)[0] not in styles:
                    errors.append(f"[3 참조] frames.{fname}.{rn}.{lv}: 없는 글자 스타일 · 역할 {v}")
    clash = set(roles) & set(styles)
    if clash:
        errors.append(f"[3 참조] 역할 이름과 글자 스타일 이름이 겹친다 {sorted(clash)}")
    for r in den["roles"]:
        if r.get("scope") not in (None, "page"):
            errors.append(f"[3 참조] {r['name']}.scope: page 만 쓴다 {r['scope']}")
    return errors


def check(doc, lines, blocks):
    den = doc["density"]
    raw = raw_tokens(doc)
    styles = type_styles(doc)
    lvs = levels(den)
    roles = {r["name"]: r for r in den["roles"]}
    errors = []

    # 1. 한 묶음(기본 · 미디어 셋, 상자 범위 · 쪽 범위) 안의 세 단계가 같은 변수 집합을 선언한다
    for group in sorted({g for g, lv, _ in blocks if lv is not None}):
        sets = {lv: {k for k, _ in decls} for g, lv, decls in blocks if g == group}
        first = sets[lvs[0]]
        for lv, s in sets.items():
            if s != first:
                errors.append(f"[1 변수 집합] {group}: {lv} 가 {lvs[0]} 와 다르다 — 빠짐 {sorted(first - s)}, 더함 {sorted(s - first)}")

    # 2. 블록 순서: 기본 단계가 먼저, data-width 규칙은 밀도 블록 뒤
    def at(prefix):
        return next((i for i, l in enumerate(lines) if l.lstrip().startswith(prefix)), -1)
    first_default, first_other = at(":root,"), min(at(f'[{den["attribute"]}="{lv}"]') for lv in lvs[1:])
    last_density = max(i for i, l in enumerate(lines) if f'[{den["attribute"]}="' in l)
    width_at = [at(r["selector"]) for r in den["width"]["rules"]]
    if not 0 <= first_default < first_other:
        errors.append("[2 순서] 기본 단계 블록이 다른 단계 블록보다 앞에 있지 않다")
    if any(w <= last_density for w in width_at):
        errors.append("[2 순서] data-width 규칙이 밀도 블록보다 앞에 있다")

    errors += check_refs(doc)

    def space_px(name, lv, media):
        r = roles[name]
        v = r["values"][lv]
        if media == "narrow" and "narrow" in r:
            v = r["narrow"][lv]
        if media == "touch" and "touch" in r:
            v = r["touch"][lv]
        return px_of(v, raw)

    # 4. 모든 단계·폭에서 gap-section = 2 × gap-block
    for lv in lvs:
        for media in ("base", "narrow", "touch"):
            b, s = space_px("gap-block", lv, media), space_px("gap-section", lv, media)
            if b is None or s is None or s != 2 * b:
                errors.append(f"[4 1:2] {lv} {media}: gap-section {s} ≠ 2 × gap-block {b}")

    # 5 · 7 의 글자 크기: 낸 블록의 선언을 CSS 처럼 따라간다.
    # 틀 블록이 선언한 변수는 그 요소에서 풀고, 틀 블록에 없는 변수는 조상(:root)의 값을 물려받는다
    by_group = {(g, lv): dict(decls) for g, lv, decls in blocks}

    def declared(name, lv, narrow):
        """:root 에서 본 --name 값. 좁은 폭이면 640px 미만의 미디어 블록(좁은 폭 · 손가락 · 글자 좁은 폭)이 뒤에서 이긴다."""
        groups = ("base",) + (MEDIA_ORDER if narrow else ())
        v = None
        for g in groups:
            for scope in ("", ":page"):
                v = by_group.get((g + scope, lv), {}).get(name, v)
        return v

    def style_size(sname, narrow):
        st = styles[sname][0]
        size = st.get("narrow", {}).get("fontSize", st["fontSize"]) if narrow else st["fontSize"]
        return px_of(size, raw)

    def size_of(name, lv, narrow, frame=None, depth=0):
        """--name-size 의 px. name 은 역할이나 도움 변수 이름이다."""
        key = f"--cherrie-{name}-size"
        fdecls = by_group.get((f"frame:{frame}", None), {}) if frame else {}
        v = fdecls.get(key) if key in fdecls else declared(key, lv, narrow)
        if key not in fdecls:
            frame = None
        if v is None or depth > 8:
            return None
        m = re.match(r"^var\(--cherrie-type-([a-z0-9-]+)-size\)$", v)
        if m and m.group(1) in styles:
            return style_size(m.group(1), narrow)
        m = re.match(r"^var\(--cherrie-([a-z0-9-]+)-size\)$", v)
        return size_of(m.group(1), lv, narrow, frame, depth + 1) if m else None

    frames = [None] + list(den.get("frames", {}))

    # 5. 제목 순서. 틀이 없는 쪽과 틀마다, 넓은 폭과 좁은 폭에서 본다
    for frame in frames:
        for lv in lvs:
            for narrow in HEADING_WIDTHS:
                w = ("좁은 폭" if narrow else "넓은 폭") if frame is None else f"{frame} 틀 {'좁은 폭' if narrow else '넓은 폭'}"
                t = {n: size_of(n, lv, narrow, frame) for n, r in roles.items() if r["kind"] == "type"}
                if not t["heading-page"] > t["heading-section"] > t["heading-card"]:
                    errors.append(f"[5 제목 순서] {lv} {w}: heading-page {t['heading-page']} > heading-section {t['heading-section']} > heading-card {t['heading-card']} 가 아니다")
                if not t["heading-card"] >= t["copy-card"]:
                    errors.append(f"[5 제목 순서] {lv} {w}: heading-card {t['heading-card']} ≥ copy-card {t['copy-card']} 가 아니다")
                if not t["heading-prose-2"] > t["heading-prose-3"] > t["copy-prose"]:
                    errors.append(f"[5 제목 순서] {lv} {w}: heading-prose-2 {t['heading-prose-2']} > heading-prose-3 {t['heading-prose-3']} > copy-prose {t['copy-prose']} 가 아니다")
                if not t["heading-section"] >= t["copy-body"]:
                    errors.append(f"[5 제목 순서] {lv} {w}: heading-section {t['heading-section']} ≥ copy-body {t['copy-body']} 가 아니다")

    # 6. 뜨는 면 목록 = 00-base.css 의 모달 층 · 떠 있는 층 목록 ∪ floating.outsideBase.
    #    outsideBase 는 00-base.css 밖에서 뜨는 면(대화상자 · 서랍 상자, 토스트, 툴팁, 컨텍스트 메뉴)이다. 목록의 클래스는 src/css 에 있어야 한다
    listed = {s.lstrip(".") for s in den["floating"]["selectors"]}
    outside = {s.lstrip(".") for s in den["floating"].get("outsideBase", [])}
    base = floating_in_base()
    if not base:
        errors.append("[6 뜨는 면] 00-base.css 에서 모달 층·떠 있는 층 목록을 찾지 못했다")
    for c in sorted(base - listed):
        errors.append(f"[6 뜨는 면] 00-base.css 의 .{c} 가 density.floating.selectors 에 없다")
    for c in sorted(listed - base - outside):
        errors.append(f"[6 뜨는 면] density.floating.selectors 의 .{c} 가 00-base.css 목록에도 floating.outsideBase 에도 없다")
    for c in sorted(outside - listed):
        errors.append(f"[6 뜨는 면] floating.outsideBase 의 .{c} 가 density.floating.selectors 에 없다")
    for c in sorted(outside & base):
        errors.append(f"[6 뜨는 면] floating.outsideBase 의 .{c} 는 00-base.css 목록에 있다. outsideBase 에서 뺀다")
    known = defined_classes()
    for c in sorted(listed - known):
        errors.append(f"[6 뜨는 면] density.floating.selectors 의 .{c} 가 src/css 에 없다")

    # 7. 읽는 쪽 틀(read) 안에서 copy-lead ≥ copy-prose. tokens.css 에 낸 틀 블록을 따라간다
    if not any(l.startswith('.cherrie-page[data-frame="read"]') for l in lines):
        errors.append('[7 읽는 쪽] tokens.css 에 .cherrie-page[data-frame="read"] 블록이 없다')
    else:
        for lv in lvs:
            for narrow in (False, True):
                lead, prose = size_of("copy-lead", lv, narrow, "read"), size_of("copy-prose", lv, narrow, "read")
                if lead is None or prose is None or not lead >= prose:
                    errors.append(f"[7 읽는 쪽] {lv} {'좁은 폭' if narrow else '넓은 폭'}: copy-lead {lead} ≥ copy-prose {prose} 가 아니다")
    return errors


def run(doc):
    """tokens.css 에 넣을 줄과 검사 오류. 참조 오류가 있으면 블록을 만들지 않고 그 오류만 돌려준다."""
    errors = check_refs(doc)
    if errors:
        return [], errors
    lines, blocks = build(doc)
    return lines, check(doc, lines, blocks)


# ── 문서 사이트가 쓰는 꼴 ──

# 역할 종류 → 원시 토큰 묶음 키. 문서 사이트가 역할을 그 묶음의 기초 쪽·종류 이름으로 보인다
ROLE_FAMILY = {"space": "spacing", "size": "size", "sum": "size", "type": "type"}


def role_tokens(doc):
    """밀도 역할 → (원시 토큰 묶음 키, {name, value, usage}). value 는 기본 단계 값을 CSS 꼴로 쓴 것이다."""
    den = doc.get("density")
    if not den:
        return []
    out = []
    for r in den["roles"]:
        v = r.get("values", {}).get(den["default"], "")
        value = css_value(v) if isinstance(v, str) else ""
        out.append((ROLE_FAMILY[r["kind"]], {"name": r["name"], "value": value, "usage": r.get("usage", "")}))
    return out
