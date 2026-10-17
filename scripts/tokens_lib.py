"""tokens.json 을 읽는 공용 함수 — 별칭 풀기, 색 → 휘도, 대비."""
import json
import math
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOKENS = ROOT / "tokens.json"


def load():
    return json.loads(TOKENS.read_text())


def themes(doc):
    return [t["id"] for t in doc["color"]["themes"]]


def color_map(doc):
    return {t["name"]: t["value"] for t in doc["color"]["tokens"]}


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


def _oklch_lin(s):
    m = re.match(r"oklch\(([\d.]+)%\s+([\d.]+)\s+([\d.]+)", s)
    L, C, H = float(m.group(1)) / 100, float(m.group(2)), float(m.group(3))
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
