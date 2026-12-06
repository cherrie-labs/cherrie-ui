"""모든 테마·프리셋에서 README 가 약속한 글자·경계 대비, 상태 짝 구분, 키 컬러와 위험 색의 색상각을 잰다.
미달이 하나라도 있으면 종료 코드 1."""
import sys

from tokens_lib import contrast, hue_gap, load, presets, resolve, themes, with_preset

STATUS = ("success", "warning", "danger", "info")
SURFACES = ("bg", "bg-subtle", "bg-side", "bg-side-hover", "surface", "surface-raised", "surface-sunken", "surface-hover")
MIN_HUE_GAP = 30  # key 와 danger 사이 최소 색상각(도). brand.py 와 같은 값
# 상태 짝: 같은 자리의 기본·hover·누름 값이 같으면 상태 변화가 보이지 않는다
STATE_SETS = (
    ("border-subtle", "border"),  # 선 두 단계: 묶음 안 행 선과 묶음 틀 선이 같으면 한 단계로 무너진다
    ("border", "border-strong"),
    ("control-border", "border-hover"),  # 옅은 평소 선과 마우스를 올린 선이 같으면 hover 가 보이지 않는다
    ("accent", "accent-hover", "accent-pressed"),
    ("key-solid", "key-solid-hover", "key-solid-pressed"),
    ("danger", "danger-hover", "danger-pressed"),
    ("surface-hover", "surface-pressed"),
    ("bg-side", "bg-side-hover"),
)


def pairs():
    for fg in ("text", "text-2", "text-3"):
        for bg in SURFACES:
            yield fg, bg, 4.5
    yield "text", "accent-soft", 4.5
    for bg in ("bg", "surface", "surface-raised", "accent-soft"):
        yield "accent-text", bg, 4.5
    for bg in ("accent", "accent-hover", "accent-pressed"):
        yield "text-on-accent", bg, 4.5
    for bg in ("danger", "danger-hover", "danger-pressed"):
        yield "text-on-danger", bg, 4.5
    yield "tooltip-text", "tooltip-bg", 4.5
    # Avatar 이니셜(accent-text / accent-soft, 24px 에서 11px 600)과 「+3」 더보기 아바타(text-2 / surface-sunken)
    yield "accent-text", "accent-soft", 4.5
    yield "text-2", "surface-sunken", 4.5
    for bg in ("key-solid", "key-solid-hover", "key-solid-pressed"):
        yield "text-on-key", bg, 4.5
    for bg in ("bg", "surface"):
        yield "key-text", bg, 4.5
    for bg in ("bg", "surface", "surface-raised", "surface-sunken", "accent-soft"):
        yield "key", bg, 3  # 진행 막대·선택 밑줄·현재 위치 아이콘
    for bg in ("bg", "surface", "surface-raised", "surface-sunken"):
        yield "focus-ring", bg, 3
        yield "accent", bg, 3
    # 입력 칸·선택 상자·보조 단추의 평소 테두리(control-border)는 일부러 옅어 3:1 을 요구하지 않는다(README 「색」 절).
    # 대신 그 칸에 마우스를 올린 테두리(border-hover)와 포커스 때 테두리(accent)·윤곽(focus-ring)이 3:1 이상이어야 한다.
    # 체크박스·라디오·스위치처럼 테두리가 곧 모양인 표식(check-border)은 평소에도 3:1 이다(WCAG 1.4.11)
    for bg in ("bg", "surface", "surface-raised", "surface-sunken", "bg-side"):
        yield "border-hover", bg, 3
        yield "check-border", bg, 3
    yield "focus-ring", "bg-side", 3
    yield "accent", "bg-side", 3
    # 선택 표시(체크박스·라디오·스위치·선택 카드). 프리셋이 accent 를 바꿔도 이 짝은 그대로여야 한다
    yield "check-mark", "check-fill", 3
    yield "check-fill", "bg", 3
    for s in STATUS:
        for bg in (f"{s}-soft", "surface", "bg"):
            yield f"{s}-text", bg, 4.5
        yield s, "surface", 3
        for bg in ("surface", "bg"):
            yield f"{s}-fill", bg, 3  # StatusBar 칸
    for fg in ("code-text", "code-comment", "code-keyword", "code-string", "code-number", "code-function", "code-type"):
        for bg in ("code-bg", "code-line-highlight", "code-added-bg", "code-removed-bg"):
            yield fg, bg, 4.5
    # data-* 차트 색은 dataviz 의 validate_palette 로 따로 검증한다(대비 3:1 미만 일부는 직접 라벨·표 보기로 보완)


def check_contrast(doc, label):
    fails, total = 0, 0
    for theme in themes(doc):
        for fg, bg, need in pairs():
            total += 1
            r = contrast(fg, bg, theme, doc)
            if r < need:
                fails += 1
                print(f"미달 {label:8} {theme:6} {fg:16} / {bg:16} {r:5.2f} < {need}")
    return fails, total


def check_states(doc):
    fails = 0
    for theme in themes(doc):
        for names in STATE_SETS:
            vals = [resolve(n, theme, doc) for n in names]
            if len(set(vals)) < len(vals):
                fails += 1
                print(f"상태 짝 값 같음 {theme:6} {' / '.join(names)}: {' / '.join(vals)}")
    return fails


PRESET_FIXED = ("check-fill", "check-mark")  # 프리셋이 바꾸면 선택 표시가 주 단추 색을 따라간다


def check_preset_fixed(doc):
    fails = 0
    for item in doc.get("presets", {}).get("items", []):
        for n in PRESET_FIXED:
            if n in item["values"]:
                fails += 1
                print(f"프리셋 {item['id']}이 {n}을 바꾼다(선택 표시는 프리셋과 상관없이 잉크로 둔다)")
    return fails


def check_hue(doc):
    fails = 0
    for theme in themes(doc):
        g = hue_gap("key", "danger", theme, doc)
        if g < MIN_HUE_GAP:
            fails += 1
            print(f"키 컬러가 위험 빨강과 {g:.0f}도 차이({theme} 테마, {MIN_HUE_GAP}도 이상이어야 한다)")
    return fails


def main():
    doc = load()
    fails, total = 0, 0
    for preset in (None, *presets(doc)):
        f, t = check_contrast(with_preset(doc, preset), preset or "기본")
        fails, total = fails + f, total + t
    print(f"대비 {total}쌍 중 미달 {fails}")
    state_fails = check_states(doc)
    hue_fails = check_hue(doc) + check_preset_fixed(doc)
    print(f"상태 짝 미달 {state_fails}, 색상각·프리셋 미달 {hue_fails}")
    return 1 if fails + state_fails + hue_fails else 0


if __name__ == "__main__":
    sys.exit(main())
