"""src/css/*.css → components/bundle.css, src/js/*.js 와 헤드리스 통째 조각 → components/bundle.js.
CSS 와 src/js 는 파일 이름 순서로 잇는다. 00- 은 맨 앞, zz- 는 맨 뒤다. 헤드리스 코어는 그 뒤에 통째 조각 하나(h-headless.js, js_sources.py)로 싣는다."""
import json
import re
import sys

from build_catalog import build as build_catalog, ordered_names
from build_icons import generate as build_icons
from build_type_specimen import build as build_type_specimen
from check_vars import check as check_vars
from js_sources import bundle_names, js_text
from tokens_lib import ROOT

SRC = ROOT / "src"
OUT = ROOT / "components"
NAMESPACE = "Cherrie"


def css_text():
    """src/css 를 이은 bundle.css 글. 시험(test_build_dist.py)이 커밋된 묶음과 견줄 때도 쓴다."""
    parts = []
    for f in sorted((SRC / "css").glob("*.css")):
        parts.append(f"/* ── {f.name} ── */\n" + f.read_text().strip())
    body = "\n\n".join(parts)
    head = (
        "/* Cherrie — 컴포넌트 스타일시트(뼈대 + 기본 스타일). src/css 에서 만든다 — 이 파일을 고치지 않는다.\n"
        "   값은 전부 tokens.css 의 변수에서 온다. 전부 @layer cherrie 안에 있어 층 밖의 제품 CSS 가 늘 이긴다.\n"
        "   제품 쪽 순서 선언 예: @layer cherrie, product; */\n"
    )
    text = head + "@layer cherrie {\n\n" + body + "\n\n} /* @layer cherrie */\n"
    if re.search(r"</style", text, re.I):
        sys.exit("bundle.css 에 </style 이 있다")
    return text


def build_css():
    text = css_text()
    # 부품은 tokens.css 와 함께 쓴다(USING.md). 둘을 이은 글에서 선언 없는 var() 를 찾는다
    check_vars((ROOT / "tokens.css").read_text() + "\n" + text, "bundle.css")
    (OUT / "bundle.css").write_text(text)


def build_js():
    comps = ordered_names()  # 목록 카드 → 묶음 순 → 이름 순(페이지 표시 순서)
    header = {"format": 4, "namespace": NAMESPACE, "components": [{"name": c} for c in comps]}
    parts = []
    for name in bundle_names():  # src/js 다음에 헤드리스 통째 조각(js_sources.py)
        parts.append(f"/* ── {name} ── */\n" + js_text(name).strip())
    text = "/* @ds-bundle: " + json.dumps(header, ensure_ascii=False) + " */\n" \
        "/* Cherrie — 컴포넌트 행동. src/js 와 헤드리스 코어(src/headless·src/design·src/classic)에서 만든다 — 이 파일을 고치지 않는다. */\n" \
        + "\n\n".join(parts) + "\n"
    if re.search(r"</script|<!--", text, re.I):
        sys.exit("bundle.js 에 </script 나 <!-- 가 있다")
    (OUT / "bundle.js").write_text(text)


if __name__ == "__main__":
    build_type_specimen()
    build_catalog()
    build_icons()
    build_css()
    build_js()
    print("썼다: components/bundle.css, components/bundle.js")
