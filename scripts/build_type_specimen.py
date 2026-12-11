"""components/Typography — 글자 스타일 견본 카드를 tokens.json 에서 만든다(build_bundle.py 가 부른다).

한글 견본 문장으로 한글과 라틴·숫자의 높이·굵기가 맞는지 이 카드에서 본다.
스타일마다: 한글 견본 문장 · 라틴·숫자 · 그 스타일의 실제 쓰임 예(tokens 의 sample)."""
import html
import json

from build_tokens import NARROW_MEDIA
from tokens_lib import ROOT, TOKENS

COMP = ROOT / "components"
KO = "다람쥐 헌 쳇바퀴에 타고파"
LATIN = "Armatura Aa Bb 0123456789"


def narrow_lines(doc):
    """좁은 폭에서 바뀌는 글자 크기. tokens.json 의 narrow 값(화면 폭 기준)과 src/css/heading.css 의 제목 규칙."""
    styles = [st for g in doc["type"]["groups"] for st in g["styles"]]
    lines = [f'- `{st["name"]}`: {st["fontSize"]} / {st["lineHeight"]} → {st["narrow"]["fontSize"]} / {st["narrow"]["lineHeight"]}. '
             f'`tokens.css`가 `{NARROW_MEDIA}`에서 `--cherrie-type-{st["name"]}-size`·`--cherrie-type-{st["name"]}-line`을 바꾼다.'
             for st in styles if "narrow" in st]
    # 아래 셋은 토큰이 아니라 src/css/heading.css 의 cherrie-heading 규칙이다. 그 파일을 바꾸면 여기도 고친다
    lines += [
        "- `cherrie-heading--display-lg`: 640px 미만에서 `display` 크기(36 / 44)로 내린다. 56px로는 휴대폰 한 줄에 네댓 글자만 들어간다.",
        "- `cherrie-heading--display`: 500px 이하에서 `display`와 `heading-1`의 가운데 크기(31 / 38)로 내린다.",
        "- `cherrie-heading--1`: 500px 이하에서 22 / 28로 내린다.",
    ]
    return lines


def readme(doc):
    return (
        "글자 스타일 전부를 한글·라틴·숫자로 함께 보는 견본이다. 한글과 라틴·숫자가 어울리는지는 이 카드로 확인한다.\n\n"
        "`scripts/build_type_specimen.py`가 `tokens.json`의 `type`에서 만든다. 스타일을 바꾸면 빌드가 다시 만든다 — 손으로 고치지 않는다.\n\n"
        "## 볼 것\n\n- 한글과 라틴·숫자가 같은 줄 높이 안에서 높이와 굵기가 어긋나지 않는지.\n"
        "- 제목 계열(`display`, `heading-*`)의 음수 자간이 한글을 너무 좁히지 않는지.\n"
        "- 고정폭 글꼴은 `code`만 쓴다. IBM Plex Mono에는 한글이 없어 한글이 대체 글꼴로 넘어갈 때 크기가 튀지 않는지 본다.\n"
        "- `numeric`은 본문 글꼴에 `tabular-nums`를 켠 스타일이다. 표 숫자의 자릿수가 줄마다 맞는지 본다. `overline`도 본문 글꼴이다.\n\n"
        "## 좁은 폭\n\n"
        "견본 카드는 넓은 화면 값을 보여 준다. 좁은 화면에서는 다음 크기가 바뀐다.\n\n"
        + "\n".join(narrow_lines(doc)) + "\n")


def build():
    doc = json.loads(TOKENS.read_text())
    fams = doc["type"]["families"]
    rows, count = [], 0
    for g in doc["type"]["groups"]:
        rows.append(f'<h2 class="pv-group">{html.escape(g["name"])} <span>· font-{g["family"]}</span></h2>')
        for st in g["styles"]:
            count += 1
            fam = st.get("family", g["family"])
            meta = f'{st["fontSize"]} / {st["lineHeight"]} · {st["fontWeight"]}' + (f' · {st["letterSpacing"]}' if "letterSpacing" in st else "")
            rows.append(
                # 문서 사이트는 행마다 예시 틀 하나로 나눈다(data-example). 코드는 그 스타일 클래스를 건 한 줄이다
                f'<div class="pv-row" data-example="{st["name"]}" data-example-note="{html.escape(meta + ". " + st.get("usage", ""), quote=True)}">'
                f'<template data-example-code><p class="cherrie-type-{st["name"]}">{html.escape(st.get("sample", "") or KO)}</p></template>'
                f'<div class="pv-meta"><code class="pv-name">{st["name"]}</code>'
                f'<span class="pv-spec cherrie-text--meta">{"".join(f"<span>{html.escape(x)}</span>" for x in meta.split(" · "))}</span></div>'
                f'<div class="pv-samples cherrie-type-{st["name"]}" style="font-family: var(--cherrie-font-{fam})">'
                f'<p class="pv-ko">{KO}</p><p class="pv-sample">{html.escape(st.get("sample", ""))}</p>'
                f'<p class="pv-latin">{LATIN}</p></div>'
                f'<p class="pv-usage">{html.escape(st.get("usage", ""))}</p></div>')
    height = 140 + count * 150
    page = f'''<!-- @dsCard group="Foundations" height={height} subtitle="한글·라틴·숫자를 함께 보는 글자 스타일 견본" -->
<!doctype html>
<html lang="ko">
<head>
<script src="../standalone.js"></script>
<meta charset="utf-8">
<title>Typography — preview</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<style>
  body {{ margin: 0; padding: var(--cherrie-space-16); background: var(--cherrie-bg); color: var(--cherrie-text); }}
  .pv-group {{ margin: var(--cherrie-space-24) 0 var(--cherrie-space-8); font: 500 11px/16px var(--cherrie-font-mono); letter-spacing: .06em; color: var(--cherrie-text-3); }}
  .pv-group:first-child {{ margin-top: 0; }}
  .pv-group span {{ letter-spacing: 0; }}
  .pv-row {{ display: grid; grid-template-columns: 160px minmax(0, 1fr); gap: var(--cherrie-space-4) var(--cherrie-space-16); padding: var(--cherrie-space-12) 0; border-top: 1px solid var(--cherrie-border); }}
  .pv-meta {{ display: grid; gap: var(--cherrie-space-2); align-content: start; }}
  .pv-name {{ font: 600 13px/20px var(--cherrie-font-mono); color: var(--cherrie-text); }}
  .pv-spec {{ font: 400 12px/16px var(--cherrie-font-mono); color: var(--cherrie-text-3); font-variant-numeric: tabular-nums; }}
  .pv-samples {{ display: grid; gap: var(--cherrie-space-4); min-width: 0; }}
  .pv-samples p {{ margin: 0; overflow-wrap: anywhere; }}
  .pv-samples .pv-latin {{ color: var(--cherrie-text-2); }}
  .pv-usage {{ grid-column: 2; margin: 0; font: 400 12px/16px var(--cherrie-font-sans); color: var(--cherrie-text-3); }}
  @media (max-width: 639.98px) {{ .pv-row {{ grid-template-columns: minmax(0, 1fr); }} .pv-usage {{ grid-column: 1; }} }}
</style>
</head>
<body class="cherrie-root" data-audit-skip="같은 관계의 다른 단계: 글자 단계 견본표다. 행은 선으로 이어 붙이고 묶음 머리만 띄운다">
{"".join(rows)}
</body>
</html>
'''
    d = COMP / "Typography"
    d.mkdir(exist_ok=True)
    (d / "preview.html").write_text(page)
    (d / "README.md").write_text(readme(doc))
    print(f"썼다: components/Typography ({count}개 스타일)")


if __name__ == "__main__":
    build()
