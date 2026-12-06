"""대표색 하나로 brand-50~900 열 단계를 만들어 tokens.json 에 쓴다.

  python3 scripts/brand.py "#3b5bdb"          # 바꾸고 대비 검사까지
  python3 scripts/brand.py "#3b5bdb" --dry    # 쓰지 않고 값만 보기
  python3 scripts/brand.py "#e03131" --force  # 위험 빨강과 색상각이 가까워도 쓴다

색상(hue)과 채도는 대표색에서 가져오고, 명도 사다리는 기본 스타일(체리 캔디)과 같게 둔다.
대표색이 brand-400(키 컬러)이 된다. 그다음 세 조건을 맞출 때까지 명도를 옮긴다:
  brand-400 이 neutral-950 위 4.5:1 이상, brand-500 이 흰 글자와 4.5:1 이상,
  brand-600 이 흰 바탕 위 4.5:1 이상.
흰 글자 조건을 지키는 안에서 brand-500 을 어두운 테마 surface-raised 위 3:1 까지 밝힌다(소비자 프리셋의 accent).

쓰기 전에 키 컬러(brand-400)와 위험 색(danger)의 색상각 차이를 두 테마에서 잰다.
30도 미만이면 키 컬러 강조가 오류 표시로 읽히므로 쓰지 않고 종료 코드 1로 끝낸다."""
import argparse
import json
import subprocess
import sys

from tokens_lib import ROOT, TOKENS, hex_to_oklch, hue_gap, luminance, resolve, themes

STEPS = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900"]
LIGHT = [97.5, 94, 87, 77, 64, 58, 51, 44, 36, 28]                  # 기본 스타일과 같은 명도 사다리(400 은 대표색으로 바뀐다)
CHROMA = [0.016, 0.036, 0.08, 0.135, 0.2, 0.212, 0.19, 0.165, 0.13, 0.095]  # 체리 캔디의 채도 곡선(400 이 0.2)
MIN_HUE_GAP = 30  # 키 컬러(brand-400)와 danger 사이 최소 색상각(도)


def fmt(L, C, H):
    return f"oklch({L:.1f}% {C:.3f} {H:.0f})"


def contrast(c1, c2):
    a, b = luminance(c1), luminance(c2)
    return (max(a, b) + 0.05) / (min(a, b) + 0.05)


def build(hex_color):
    L0, c0, hue = hex_to_oklch(hex_color)
    k = min(c0 / 0.2, 1.6)  # 대표색이 얼마나 짙은지에 따라 채도 곡선을 늘이고 줄인다
    light = LIGHT[:]
    scale = {s: [light[i], CHROMA[i] * k] for i, s in enumerate(STEPS)}
    scale["400"] = [L0, c0]  # 대표색이 곧 키 컬러
    white = "oklch(100% 0 0)"
    doc = json.loads(TOKENS.read_text())
    ink = resolve("neutral-950", "light", doc)
    while contrast(fmt(*scale["600"], hue), white) < 4.5 and scale["600"][0] > 20:
        scale["600"][0] -= 0.5
    while contrast(fmt(*scale["500"], hue), white) < 4.5 and scale["500"][0] > 20:
        scale["500"][0] -= 0.5
    # 소비자 프리셋은 brand-500 을 accent 로 쓰므로, 흰 글자 4.5:1 을 지키는 안에서 어두운 떠 있는 면 위 3:1 까지 밝힌다
    raised = resolve("surface-raised", themes(doc)[-1], doc)
    while (contrast(fmt(*scale["500"], hue), raised) < 3
           and contrast(fmt(scale["500"][0] + 0.5, scale["500"][1], hue), white) >= 4.5):
        scale["500"][0] += 0.5
    while contrast(fmt(*scale["400"], hue), ink) < 4.5 and scale["400"][0] < 90:
        scale["400"][0] += 0.5
    return {s: fmt(L, C, hue) for s, (L, C) in scale.items()}, hue, c0


def with_brand(doc, values):
    """brand-* 값만 바꾼 새 doc 을 돌려준다."""
    tokens = [{**t, "value": values[t["name"][6:]]} if t["name"].startswith("brand-") else t
              for t in doc["color"]["tokens"]]
    return {**doc, "color": {**doc["color"], "tokens": tokens}}


def hue_gaps(doc):
    """테마마다 key 와 danger 의 색상각 차이."""
    return {t: hue_gap("key", "danger", t, doc) for t in themes(doc)}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("color", help='대표색 hex, 예: "#3b5bdb"')
    ap.add_argument("--dry", action="store_true")
    ap.add_argument("--force", action="store_true", help="key 와 danger 의 색상각이 30도 미만이어도 쓴다")
    a = ap.parse_args()
    values, hue, c0 = build(a.color)
    print(f"대표색 {a.color} → 색상 {hue:.0f}°, 채도 {c0:.3f}")
    for s in STEPS:
        print(f"  brand-{s:3} {values[s]}")
    doc = with_brand(json.loads(TOKENS.read_text()), values)
    near = {t: g for t, g in hue_gaps(doc).items() if g < MIN_HUE_GAP}
    for t, g in near.items():
        print(f"키 컬러가 위험 빨강과 {g:.0f}도 차이({t} 테마, {MIN_HUE_GAP}도 이상이어야 한다)")
    if near and not a.force:
        print("쓰지 않았다. 대표색의 색상을 옮기거나 --force 로 쓴다.")
        return 1
    if a.dry:
        return 0
    label = f"(대표색 {a.color})"
    tokens = [{**t, "usage": t["usage"].replace("(기본 스타일: 체리 캔디)", label)} if t["name"].startswith("brand-") else t
              for t in doc["color"]["tokens"]]
    out = {**doc, "color": {**doc["color"], "tokens": tokens}}
    TOKENS.write_text(json.dumps(out, ensure_ascii=False, indent=2) + "\n")
    sys.stdout.flush()
    subprocess.run([sys.executable, str(ROOT / "scripts" / "build_tokens.py")], check=True)
    return subprocess.run([sys.executable, str(ROOT / "scripts" / "check_contrast.py")]).returncode


if __name__ == "__main__":
    sys.exit(main())
