"""tokens.json 을 읽는 공용 함수 — 별칭 풀기, 프리셋 덧씌우기, 색 → 휘도·색상각, 대비."""
import json
import math
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOKENS = ROOT / "tokens.json"


VAR_REF = re.compile(r"var\(--(?!cherrie-)([a-z0-9][a-z0-9-]*)")


def prefix_vars(v):
    """tokens.json 은 접두 없이 var(--measure) 로 적는다. CSS 로 낼 때 var(--cherrie-measure) 로 바꾼다(이미 붙은 것·--_ 안쪽 변수는 그대로)."""
    return VAR_REF.sub(lambda m: "var(--cherrie-" + m.group(1), v) if isinstance(v, str) else v


def load():
    return json.loads(TOKENS.read_text())


def themes(doc):
    return [t["id"] for t in doc["color"]["themes"]]


def color_map(doc):
    return {t["name"]: t["value"] for t in doc["color"]["tokens"]}


def presets(doc):
    """tokens.json 의 presets 절에 있는 프리셋 id 목록."""
    return [p["id"] for p in doc.get("presets", {}).get("items", [])]


def with_preset(doc, preset_id):
    """프리셋이 덮어쓰는 색 토큰을 바꾼 새 doc 을 돌려준다. preset_id 가 None 이면 doc 그대로다."""
    if preset_id is None:
        return doc
    item = next(p for p in doc["presets"]["items"] if p["id"] == preset_id)
    over = item["values"]
    tokens = [{**t, "value": over[t["name"]]} if t["name"] in over else t for t in doc["color"]["tokens"]]
    return {**doc, "color": {**doc["color"], "tokens": tokens}}


def raw(value, theme, first):
    if isinstance(value, dict):
        return value.get(theme, value[first])
    return value


def resolve(name, theme, doc, depth=0):
    """별칭({이름})을 끝까지 따라가 실제 색 값을 돌려준다."""
    if depth > 16:
        raise ValueError(f"별칭이 너무 깊다: {name}")
    by = color_map(doc)
    v = raw(by[name], theme, themes(doc)[0])
    m = re.fullmatch(r"\{(.+)\}", v)
    return resolve(m.group(1), theme, doc, depth + 1) if m else v


def _oklch_parts(s):
    m = re.match(r"oklch\(([\d.]+)%\s+([\d.]+)\s+([\d.]+)", s)
    return float(m.group(1)) / 100, float(m.group(2)), float(m.group(3))


def hex_to_oklch(h):
    """#rrggbb → (명도 %, 채도, 색상각 도)."""
    h = h.lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    r, g, b = _hex_lin(h)
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l_, m_, s_ = l ** (1 / 3), m ** (1 / 3), s ** (1 / 3)
    L = 0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_
    A = 1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_
    B = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_
    return L * 100, math.hypot(A, B), math.degrees(math.atan2(B, A)) % 360


def hue(value):
    """색 값(oklch 또는 hex)의 OKLCH 색상각(도)."""
    return hex_to_oklch(value)[2] if value.startswith("#") else _oklch_parts(value)[2]


def hue_gap(name_a, name_b, theme, doc):
    """두 색 토큰의 색상각 차이(0~180도). 키 컬러가 위험 빨강과 헷갈리지 않는지 재는 데 쓴다."""
    d = abs(hue(resolve(name_a, theme, doc)) - hue(resolve(name_b, theme, doc))) % 360
    return min(d, 360 - d)


def _oklch_lin(s):
    L, C, H = _oklch_parts(s)
    a, b = C * math.cos(math.radians(H)), C * math.sin(math.radians(H))
    l_ = L + 0.3963377774 * a + 0.2158037573 * b
    m_ = L - 0.1055613458 * a - 0.0638541728 * b
    s_ = L - 0.0894841775 * a - 1.2914855480 * b
    l, mm, ss = l_ ** 3, m_ ** 3, s_ ** 3
    rgb = (4.0767416621 * l - 3.3077115913 * mm + 0.2309699292 * ss,
           -1.2684380046 * l + 2.6097574011 * mm - 0.3413193965 * ss,
           -0.0041960863 * l - 0.7034186147 * mm + 1.7076147010 * ss)
    return [min(1, max(0, x)) for x in rgb]  # 선형 sRGB, 색역 밖은 잘라낸다


def _hex_lin(h):
    h = h.lstrip("#")
    vals = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in vals]


def luminance(value):
    lin = _hex_lin(value) if value.startswith("#") else _oklch_lin(value)
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]


def contrast(a, b, theme, doc):
    la, lb = luminance(resolve(a, theme, doc)), luminance(resolve(b, theme, doc))
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)
