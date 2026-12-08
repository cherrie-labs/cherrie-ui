"""모든 테마·프리셋에서 README 가 약속한 글자·경계 대비, 상태 짝 구분, 키 컬러와 위험 색의 색상각을 잰다.
견본 테마(themes/themes.json)도 브랜드 열 단계를 넣은 값으로 두 테마 × 프리셋 대비와 색상각을 다시 잰다.
미달이 하나라도 있으면 종료 코드 1."""
import sys

import build_themes
from tokens_lib import contrast, hue_gap, load, presets, resolve, themes, with_preset

STATUS = ("success", "warning", "danger", "info")
SURFACES = ("bg", "bg-subtle", "bg-side", "bg-side-hover", "surface", "surface-raised", "surface-sunken", "surface-hover")
MIN_HUE_GAP = 30  # key 와 danger 사이 최소 색상각(도). brand.py 와 같은 값
# 상태 짝: 같은 자리의 기본·hover·누름 값이 같으면 상태 변화가 보이지 않는다
STATE_SETS = (
    ("border-subtle", "border"),  # 선 두 단계: 묶음 안 행 선과 묶음 틀 선이 같으면 한 단계로 무너진다
    ("border", "border-strong"),
    ("accent", "accent-hover", "accent-pressed"),
    ("key-solid", "key-solid-hover", "key-solid-pressed"),
    ("danger", "danger-hover", "danger-pressed"),
    ("surface-hover", "surface-pressed"),
    ("bg-side", "bg-side-hover"),
)


# hover 가 보이는지: 평소 선과 마우스를 올린 선의 대비 하한. 경계 대비(3:1)가 아니라 「바뀐 것이 보이는가」만 본다
HOVER_STEPS = (
    ("border-hover", "control-border", 1.4),
)
# 분할 선택처럼 선 없이 바탕만으로 묶는 틀. 틀 바탕이 놓인 바탕과 같아지면 틀이 사라진다(대비 하한은 「다른 색인가」 수준)
FRAMES = (
    ("surface-sunken", ("bg", "surface", "surface-raised")),
    ("surface-pressed", ("bg-side", "bg-subtle", "surface-sunken")),
)
FRAME_MIN = 1.05
# 상태 면: 고른 칸·꺼진 칸·옆 띠·자리 표시가 면만으로 상태를 보일 때 놓인 면과 1.1:1 이상(두 테마 모두).
# 캡처 검사(tools/capture/audit.mjs 의 「상태 면 대비」)가 그린 화면에서 같은 하한을 잰다
STATE_SURFACES = (
    ("control-selected", ("surface-sunken",)),       # 분할 단추·분할 탭의 고른 알약 / 틀
    ("accent-soft", ("bg", "surface")),               # 고른 행·눌린 토글·고른 칩 / 놓인 면
    ("control-disabled", ("surface",)),               # 꺼진·읽기 전용 칸 / 보통 칸. 칸 안 태그(surface)도 같은 짝이다
    ("bg-side", ("bg",)),                              # 앱 틀 옆 띠 / 본문
    ("surface-raised", ("bg-side",)),                  # 옆 띠의 지금 항목 알약 / 옆 띠
    ("surface-hover", ("bg", "surface", "surface-raised")),  # 탭 안 중립 개수 원 / 쪽·카드·대화상자
    ("surface-pressed", ("surface-sunken",)),         # 분할 탭에서 고르지 않은 탭의 개수 원 / 틀
    ("surface-skeleton", ("bg", "surface", "surface-raised")),
)
STATE_MIN = 1.1
# 상태 세기 순서: 같은 목록 안에서 지금 항목(앞)이 hover(뒤)보다 놓인 면과 더 갈려야 한다.
# 어두운 테마에서 hover(26%)가 알약(surface 24.5%)보다 밝아 마우스를 올린 항목이 지금 항목보다 눈에 띈 적이 있다
SIDE_ORDER = (
    ("surface-raised", "bg-side-hover", "bg-side"),   # 사이드바 지금 알약 / hover / 옆 띠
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
    # 포커스 윤곽(focus-ring)은 모든 바탕 위에서 3:1 이다(hover 바탕 위 행·탭도 포커스를 받는다).
    # 포커스 때 입력 칸 테두리(accent)는 칸이 놓이는 바탕 위에서 3:1 이다. hover 바탕(surface-hover·bg-side-hover)에는 입력 칸이 놓이지 않는다
    for bg in SURFACES:
        yield "focus-ring", bg, 3
        if not bg.endswith("-hover"):
            yield "accent", bg, 3
    # 입력 칸·선택 상자·보조 단추의 평소 테두리(control-border)는 일부러 옅어 WCAG 1.4.11 을 채우지 않는다.
    # 사용자 결정에 따른 예외다(docs/foundations/color.md 「색 — 두 층」, 이유는 docs/decisions.md). hover 선은 경계 대비를 대신하지 못하므로 여기서 재지 않고 HOVER_STEPS 로 「보이는가」만 본다.
    # 체크박스·라디오·스위치·선택 카드 표식처럼 테두리가 곧 모양인 표식(check-border)은 평소에도 3:1 이다
    for bg in ("bg", "surface", "surface-raised", "surface-sunken", "bg-side"):
        yield "check-border", bg, 3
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


def check_states(doc, label=""):
    fails = 0
    for theme in themes(doc):
        for names in STATE_SETS:
            vals = [resolve(n, theme, doc) for n in names]
            if len(set(vals)) < len(vals):
                fails += 1
                print(f"{label}상태 짝 값 같음 {theme:6} {' / '.join(names)}: {' / '.join(vals)}")
    return fails


def check_steps(doc, label=""):
    """hover 선이 평소 선과 구별되는지, 바탕만으로 묶는 틀이 놓인 바탕과 구별되는지 본다(3:1 경계 대비와는 다른 검사)."""
    fails = 0
    for theme in themes(doc):
        for a, b, need in HOVER_STEPS:
            r = contrast(a, b, theme, doc)
            if r < need:
                fails += 1
                print(f"{label}hover 안 보임 {theme:6} {a} / {b} {r:4.2f} < {need}")
        for frame, bgs in FRAMES:
            for bg in bgs:
                r = contrast(frame, bg, theme, doc)
                if r < FRAME_MIN:
                    fails += 1
                    print(f"{label}틀 사라짐 {theme:6} {frame} / {bg} {r:5.3f} < {FRAME_MIN}")
        for face, bgs in STATE_SURFACES:
            for bg in bgs:
                r = contrast(face, bg, theme, doc)
                if r < STATE_MIN:
                    fails += 1
                    print(f"{label}상태 면 안 보임 {theme:6} {face} / {bg} {r:5.3f} < {STATE_MIN}")
        for current, hover, bg in SIDE_ORDER:
            rc, rh = contrast(current, bg, theme, doc), contrast(hover, bg, theme, doc)
            if rc <= rh:
                fails += 1
                print(f"{label}상태 순서 뒤집힘 {theme:6} {current} {rc:5.3f} <= {hover} {rh:5.3f} (놓인 면 {bg})")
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


def check_hue(doc, label=""):
    fails = 0
    for theme in themes(doc):
        g = hue_gap("key", "danger", theme, doc)
        if g < MIN_HUE_GAP:
            fails += 1
            print(f"{label}키 컬러가 위험 빨강과 {g:.0f}도 차이({theme} 테마, {MIN_HUE_GAP}도 이상이어야 한다)")
    return fails


def check_sample_themes(doc):
    """견본 테마마다 기본·프리셋 대비, 상태 짝·hover·틀 단계, 색상각을 다시 잰다.
    상태 짝도 다시 잰다 — key-solid·hover·pressed 는 프리셋에서 brand-500·600·700 별칭이라, 대표색이 아주 어둡거나 밝으면 세 값이 겹칠 수 있다.
    반환: (대비 미달, 대비 쌍 수, 상태 짝·단계 미달, 색상각 미달)"""
    fails, total, state_fails, hue_fails = 0, 0, 0, 0
    for item in build_themes.items():
        tdoc = build_themes.with_theme(doc, item)
        for preset in (None, *presets(doc)):
            pdoc = with_preset(tdoc, preset)
            name = f"{item['id']}" + (f"·{preset}" if preset else "")
            f, t = check_contrast(pdoc, name)
            fails, total = fails + f, total + t
            state_fails += check_states(pdoc, f"견본 테마 {name}: ") + check_steps(pdoc, f"견본 테마 {name}: ")
        hue_fails += check_hue(tdoc, f"견본 테마 {item['id']}: ")
    return fails, total, state_fails, hue_fails


def main():
    doc = load()
    fails, total = 0, 0
    for preset in (None, *presets(doc)):
        f, t = check_contrast(with_preset(doc, preset), preset or "기본")
        fails, total = fails + f, total + t
    print(f"대비 {total}쌍 중 미달 {fails}")
    state_fails = check_states(doc) + check_steps(doc)
    hue_fails = check_hue(doc) + check_preset_fixed(doc)
    print(f"상태 짝 미달 {state_fails}, 색상각·프리셋 미달 {hue_fails}")
    s_fails, s_total, s_state, s_hue = check_sample_themes(doc)
    print(f"견본 테마 {len(build_themes.items())}벌 대비 {s_total}쌍 중 미달 {s_fails}, 상태 짝 미달 {s_state}, 색상각 미달 {s_hue}")
    return 1 if fails + state_fails + hue_fails + s_fails + s_state + s_hue else 0


if __name__ == "__main__":
    sys.exit(main())
