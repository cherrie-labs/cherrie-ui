"""모든 테마에서 README 가 약속한 글자·경계 대비를 잰다. 미달이 있으면 종료 코드 1."""
import sys

from tokens_lib import contrast, load, themes

STATUS = ("success", "warning", "danger", "info")
SURFACES = ("bg", "bg-subtle", "surface", "surface-raised", "surface-sunken", "surface-hover")


def pairs():
    for fg in ("text", "text-2", "text-3"):
        for bg in SURFACES:
            yield fg, bg, 4.5
    yield "text", "accent-soft", 4.5
    for bg in ("bg", "surface", "surface-raised", "accent-soft"):
        yield "accent-text", bg, 4.5
    for bg in ("accent", "accent-hover", "accent-pressed", "danger"):
        yield "text-on-accent", bg, 4.5
    yield "tooltip-text", "tooltip-bg", 4.5
    # Avatar 이니셜(accent-text / accent-soft, 24px 에서 11px 600)과 「+3」 더보기 아바타(text-2 / surface-sunken)
    yield "accent-text", "accent-soft", 4.5
    yield "text-2", "surface-sunken", 4.5
    for bg in ("key-solid", "key-solid-hover"):
        yield "text-on-key", bg, 4.5
    for bg in ("bg", "surface"):
        yield "key-text", bg, 4.5
    for bg in ("bg", "surface", "surface-raised", "surface-sunken", "accent-soft"):
        yield "key", bg, 3  # 진행 막대·선택 밑줄·현재 위치 아이콘
    for bg in ("bg", "surface", "surface-raised", "surface-sunken"):
        yield "focus-ring", bg, 3
        yield "accent", bg, 3
        # border-strong 은 옅게 두기로 했다(README 「접근성」) — 3:1 을 요구하지 않는다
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


def main():
    doc = load()
    fails = 0
    total = 0
    for theme in themes(doc):
        for fg, bg, need in pairs():
            total += 1
            r = contrast(fg, bg, theme, doc)
            if r < need:
                fails += 1
                print(f"미달 {theme:6} {fg:16} / {bg:16} {r:5.2f} < {need}")
    print(f"{total}쌍 중 미달 {fails}")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
