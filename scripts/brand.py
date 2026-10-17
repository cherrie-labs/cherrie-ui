"""대표색 하나로 brand-50~900 열 단계를 만들어 tokens.json 에 쓴다.

  python3 scripts/brand.py "#3b5bdb"          # 바꾸고 대비 검사까지
  python3 scripts/brand.py "#3b5bdb" --dry    # 쓰지 않고 값만 보기

색상(hue)과 채도는 대표색에서 가져오고, 명도 사다리는 기본 스타일(코발트)과 같게 둔다.
그다음 두 조건을 맞출 때까지 600·400 의 명도를 옮긴다:
  brand-600 이 흰 바탕 위 4.5:1 이상, brand-400 이 neutral-950 위 4.5:1 이상."""
import argparse
import json
import math
import subprocess
import sys

from tokens_lib import ROOT, TOKENS, luminance, resolve

STEPS = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900"]
LIGHT = [96.5, 93, 86.5, 77.5, 68.5, 60, 52, 45, 37.5, 28]          # 기본 스타일과 같은 명도 사다리
CHROMA = [0.02, 0.04, 0.075, 0.12, 0.16, 0.19, 0.19, 0.17, 0.14, 0.09]  # 코발트의 채도 곡선(최대 0.19)


def hex_to_oklch(h):
    h = h.lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    rgb = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    r, g, b = [v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in rgb]
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l_, m_, s_ = l ** (1 / 3), m ** (1 / 3), s ** (1 / 3)
    L = 0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_
    A = 1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_
    B = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_
    C = math.hypot(A, B)
    H = math.degrees(math.atan2(B, A)) % 360
    return L * 100, C, H


def fmt(L, C, H):
    return f"oklch({L:.1f}% {C:.3f} {H:.0f})"


def contrast(c1, c2):
    a, b = luminance(c1), luminance(c2)
    return (max(a, b) + 0.05) / (min(a, b) + 0.05)


def build(hex_color):
    _, c0, hue = hex_to_oklch(hex_color)
    k = min(c0 / 0.19, 1.6)  # 대표색이 얼마나 짙은지에 따라 채도 곡선을 늘이고 줄인다
    light = LIGHT[:]
    scale = {s: [light[i], CHROMA[i] * k] for i, s in enumerate(STEPS)}
    white = "oklch(100% 0 0)"
    doc = json.loads(TOKENS.read_text())
    ink = resolve("neutral-950", "light", doc)
    while contrast(fmt(*scale["600"], hue), white) < 4.5 and scale["600"][0] > 20:
        scale["600"][0] -= 0.5
    while contrast(fmt(*scale["400"], hue), ink) < 4.5 and scale["400"][0] < 90:
        scale["400"][0] += 0.5
    return {s: fmt(L, C, hue) for s, (L, C) in scale.items()}, hue, c0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("color", help='대표색 hex, 예: "#3b5bdb"')
    ap.add_argument("--dry", action="store_true")
    a = ap.parse_args()
    values, hue, c0 = build(a.color)
    print(f"대표색 {a.color} → 색상 {hue:.0f}°, 채도 {c0:.3f}")
    for s in STEPS:
        print(f"  brand-{s:3} {values[s]}")
    if a.dry:
        return 0
    doc = json.loads(TOKENS.read_text())
    for t in doc["color"]["tokens"]:
        if t["name"].startswith("brand-"):
            t["value"] = values[t["name"][6:]]
            t["usage"] = t["usage"].replace("(기본 스타일: 코발트)", f"(대표색 {a.color})")
    TOKENS.write_text(json.dumps(doc, ensure_ascii=False, indent=2) + "\n")
    sys.stdout.flush()
    subprocess.run([sys.executable, str(ROOT / "scripts" / "build_tokens.py")], check=True)
    return subprocess.run([sys.executable, str(ROOT / "scripts" / "check_contrast.py")]).returncode


if __name__ == "__main__":
    sys.exit(main())
