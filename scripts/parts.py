"""부품 이름 목록 → 그 부품들이 쓰는 압축 파일(dist/parts/)을 순서대로 이은 묶음 주소(jsDelivr combine).

  python3 scripts/parts.py Button,Dialog              # 판 없이: Pages 전체 압축판 주소(대신 쓰는 주소)
  python3 scripts/parts.py Button,Dialog --tag v0.1.12  # 판 고정 묶음 주소. CSS 한 줄, JS 한 줄(길면 여러 줄)
  python3 scripts/parts.py Button --files             # 묶음에 드는 파일 목록만

규칙과 자료는 dist/parts.json 하나에서 온다(scripts/build_dist.py 가 만든다). 문서 사이트의 같은 함수
(examples/sample-site/system/assets/parts-url.js)도 같은 파일을 읽어 같은 순서로 잇는다. 두 구현이 같은 답을 내는지는
tools/capture/test-parts.mjs 가 본다. 규칙:
  1. CSS 파일 = 늘 드는 파일(always.css) ∪ 고른 부품마다 components[이름].css. JS 파일 = always.js ∪ 부품마다 .js.
     아이콘 = 부품마다 .icons 의 합.
  2. CSS 주소 차례: tokens 하나, 그 뒤 order.css(src/css 파일 이름 차례 = 합본 차례) 가운데 든 것. 캐스케이드가 합본과 같다.
  3. JS 주소 차례: order.js 를 따라가다 아이콘 실행 파일(iconRuntime) 자리에서 아이콘 자료(이름 차례)를 먼저, 그 뒤 실행 파일을 둔다.
     아이콘 자료는 실행 파일이 data-icon 을 그리기 전에 있어야 한다(defer 로 불러도 빠지지 않게).
  4. 판(v<주>.<부>.<N>)이 있으면 주소마다 gh/<repo>@<판>/<dir><파일>을 쉼표로 이어 <cdn> 뒤에 둔다.
     한 주소가 limit 글자를 넘으면 차례를 지킨 채 다음 주소로 나눈다(jsDelivr 는 8,192자 안팎에서 414 를 돌려준다).
  5. 판이 없으면(개발 사본·file://) Pages 의 전체 압축판(full) 두 주소로 대신한다.
  6. 받는 크기는 파일마다 잰 brotli 크기(size)의 합이다. 이어 붙인 뒤 한 번에 압축하면 이보다 조금 작다(추정)."""
import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "dist" / "parts.json"
TAG = re.compile(r"^v\d+\.\d+\.\d+$")


def load(path=DATA):
    return json.loads(Path(path).read_text(encoding="utf-8"))


def _stem(f):
    return f.rsplit(".", 1)[0]


def resolve(names, data):
    """고른 부품 → {"css": [파일 경로], "js": [파일 경로], "unknown": [모르는 이름]}. 경로는 data["dir"] 기준"""
    comps = data["components"]
    unknown = [n for n in names if n not in comps]
    picked = [n for n in names if n in comps]
    css = set(data["always"]["css"])
    js = set(data["always"]["js"])
    icons = set()
    for n in picked:
        css |= set(comps[n]["css"])
        js |= set(comps[n]["js"])
        icons |= set(comps[n]["icons"])
    css_paths = [data["tokens"]] + [f"css/{_stem(f)}.min.css" for f in data["order"]["css"] if f in css]
    js_paths = []
    for f in data["order"]["js"]:
        if f == data["iconRuntime"]:
            js_paths += [f"icons/{n}.min.js" for n in sorted(icons)] + [f"js/{_stem(f)}.min.js"]
        elif f in js:
            js_paths.append(f"js/{_stem(f)}.min.js")
    return {"css": css_paths, "js": js_paths, "unknown": unknown}


def _chunk(entries, data):
    out, cur = [], []
    for e in entries:
        if cur and len(data["cdn"] + ",".join(cur + [e])) > data["limit"]:
            out.append(data["cdn"] + ",".join(cur))
            cur = []
        cur.append(e)
    if cur:
        out.append(data["cdn"] + ",".join(cur))
    return out


def urls(names, data, tag=None):
    """{"css": [주소], "js": [주소], "br": {"css": 바이트, "js": 바이트}, "pinned": 판 고정인가, "unknown": [...]}"""
    r = resolve(names, data)
    if not (tag and TAG.match(tag)):
        full = data["full"]
        return {"css": [data["pages"] + full["css"]], "js": [data["pages"] + full["js"]],
                "br": {"css": data["size"][full["css"]], "js": data["size"][full["js"]]}, "pinned": False, "unknown": r["unknown"]}
    base = f"gh/{data['repo']}@{tag}/{data['dir']}"
    return {"css": _chunk([base + p for p in r["css"]], data), "js": _chunk([base + p for p in r["js"]], data),
            "br": {k: sum(data["size"][data["dir"] + p] for p in r[k]) for k in ("css", "js")}, "pinned": True, "unknown": r["unknown"]}


def html(u):
    """주소 → 붙여 넣을 줄(<link> 다음 <script>)"""
    return ([f'<link rel="stylesheet" href="{x}">' for x in u["css"]]
            + [f'<script src="{x}"></script>' for x in u["js"]])


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("names", help="쉼표로 가른 부품 이름(Button,Dialog). 템플릿은 폴더 이름(TemplateTable)")
    ap.add_argument("--tag", help="판(v0.1.N). 없으면 Pages 전체 압축판 주소")
    ap.add_argument("--files", action="store_true", help="주소 대신 파일 목록")
    ap.add_argument("--json", action="store_true", help="결과를 JSON 으로(시험용)")
    a = ap.parse_args(argv)
    data = load()
    names = [n.strip() for n in a.names.split(",") if n.strip()]
    out = resolve(names, data) if a.files else urls(names, data, a.tag)
    if out["unknown"] and not a.json:
        print("없는 부품: " + ", ".join(out["unknown"]), file=sys.stderr)
        return 1
    if a.json:
        print(json.dumps(out, ensure_ascii=False))
    elif a.files:
        print("\n".join(out["css"] + out["js"]))
    else:
        print("\n".join(html(out)))
        print(f"받는 크기(brotli 추정): CSS {out['br']['css'] / 1024:.1f}KB · JS {out['br']['js'] / 1024:.1f}KB", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
