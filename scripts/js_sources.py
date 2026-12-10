"""묶음(components/bundle.js, dist/)에 싣는 src/js 파일 목록. build_bundle.py 와 build_dist.py 가 함께 쓴다.

헤드리스 코어 위에서만 도는 그리기 스크립트는 같은 일을 하는 옛 스크립트와 한 묶음에 함께 실으면
공개 API(Cherrie.datatable 등)가 파일 차례에 따라 덮인다. 그래서 전환 전까지는 옛 스크립트만 싣고 그리기 스크립트는 뺀다.
헤드리스 시험 서버(tools/headless/serve.mjs)는 이 목록을 쓰지 않고 src/js 에서 바로 읽는다(옛 스크립트를 빼고 그리기를 싣는다).
옛 스크립트를 지우는 전환 PR 에서 그 줄을 이 표에서 지운다."""
from tokens_lib import ROOT

SRC_JS = ROOT / "src" / "js"

# 그리기 스크립트 → 그것이 대신할 옛 스크립트. 둘 중 하나만 싣는다(지금은 옛 것)
HEADLESS_DRAW = {
    "datatable-draw.js": "datatable.js",
}


def shipped_js():
    """묶음에 싣는 src/js 파일(이름 순). 옛 스크립트가 남아 있는 그리기 스크립트는 뺀다"""
    return sorted(p for p in SRC_JS.glob("*.js") if not (p.name in HEADLESS_DRAW and (SRC_JS / HEADLESS_DRAW[p.name]).exists()))


def check_exclusive(files, where):
    """한 묶음에 그리기 스크립트와 그 옛 스크립트가 함께 있으면 멈춘다"""
    names = set(files)
    both = [f"{d} + {o}" for d, o in HEADLESS_DRAW.items() if d in names and o in names]
    if both:
        raise SystemExit(f"{where}: 그리기 스크립트와 옛 스크립트가 한 묶음에 함께 있다({', '.join(both)}). 공개 API 가 덮인다")
