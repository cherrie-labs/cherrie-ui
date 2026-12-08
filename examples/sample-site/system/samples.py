"""샘플 쪽(samples.html) 데이터: examples/sample-site/ 의 사이트 폴더를 읽어 사이트 목록을 만든다.

사이트 폴더는 capture.json 이 있는 폴더다(이 문서 사이트 system/ 과 함께 쓰는 shared/ 는 뺀다). 폴더를 더하고
build.py 를 다시 돌리면 샘플 쪽 카드·왼쪽 탐색·검색에 나타난다. 사이트마다 읽는 것:
  - 이름·분야·주로 보는 것: examples/sample-site/README.md 「사이트」 표의 그 폴더 행
  - 아이콘·한 줄 설명·주로 쓰는 부품: 그 폴더 capture.json 의 "site"
  - 쪽: 폴더의 *.html 을 capture.json 에 처음 나오는 차례로(capture.json 에 없는 쪽은 뒤에 이름순). 쪽 이름은 <title> 의 「 — 」 앞
  - 상태: capture.json 의 경로 가운데 쿼리(?)나 앵커(#)가 붙은 것과 그 note
  - 밀도: index.html 의 <html data-density>(없으면 regular)
  - 썸네일: assets/sample-thumbs/<폴더>-<테마>.jpg(카드 880×550) · <폴더>-<테마>-large.jpg(설명 화면 2040×1275). tools/capture/sample-thumbs.mjs 가 찍는다
표 행·"site" 가 빠졌으면 멈춘다 — 샘플 쪽에서 이름이나 설명이 빈 카드가 된다."""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
SAMPLES = HERE.parent
THUMBS = HERE / "assets" / "sample-thumbs"
SKIP = {"system", "shared"}
ICONS = HERE.parents[2] / "vendor" / "phosphor" / "regular"
SITE_KEYS = ("icon", "desc", "parts")


def readme_rows():
    """README 「사이트」 표: 폴더 → (사이트, 분야, 주로 보는 것)"""
    text = (SAMPLES / "README.md").read_text()
    m = re.search(r"^## 사이트\n(.*?)(?=^## )", text, flags=re.S | re.M)
    rows = {}
    for line in (m.group(1) if m else "").splitlines():
        cells = [c.strip() for c in line.strip().strip("|").split("|")] if line.startswith("|") else []
        if len(cells) >= 4 and cells[0].startswith("`") and cells[0].endswith("/`"):
            rows[cells[0].strip("`/")] = (cells[1], cells[2], cells[3])
    return rows


def title_of(f):
    m = re.search(r"<title>([^<]+)</title>", f.read_text())
    return m.group(1).split(" — ")[0].strip() if m else f.stem


def density_of(f):
    tag = re.search(r"<html\b[^>]*>", f.read_text()) if f.exists() else None
    m = re.search(r'data-density="([a-z]+)"', tag.group(0)) if tag else None
    return m.group(1) if m else "regular"


def site(d, row):
    manifest = json.loads((d / "capture.json").read_text())
    meta = manifest.get("site") or {}
    missing = [k for k in SITE_KEYS if not meta.get(k)]
    if missing:
        raise SystemExit(f"examples/sample-site/{d.name}/capture.json 의 \"site\" 에 {', '.join(missing)} 가 없다. "
                         f"샘플 쪽 카드가 쓴다(\"site\": {{\"icon\": …, \"desc\": …, \"parts\": [...]}}).")
    if not (ICONS / f"{meta['icon']}.svg").exists():
        raise SystemExit(f"examples/sample-site/{d.name}/capture.json 의 아이콘 「{meta['icon']}」이 vendor/phosphor 에 없다. "
                         "있는 이름을 고르거나 python3 scripts/build_icons.py add 로 들인다.")
    order = []
    for p in manifest["pages"]:
        f = re.split(r"[?#]", p["path"], maxsplit=1)[0]
        if f not in order and (d / f).exists():
            order.append(f)
    order += sorted(f.name for f in d.glob("*.html") if f.name not in order)
    pages = [{"file": f, "title": title_of(d / f)} for f in order]
    states = [{"path": p["path"], "file": re.split(r"[?#]", p["path"], maxsplit=1)[0], "note": p.get("note", "")}
              for p in manifest["pages"] if re.search(r"[?#]", p["path"])]
    name, field, focus = row
    return {
        "dir": d.name, "name": name, "kind": field, "focus": focus,
        "icon": meta["icon"], "desc": meta["desc"], "parts": meta["parts"],
        "density": density_of(d / "index.html"),
        "pages": pages, "states": states,
        "thumb": all((THUMBS / f"{d.name}-{t}{z}.jpg").exists() for t in ("light", "dark") for z in ("", "-large")),
    }


def build():
    rows = readme_rows()
    dirs = sorted(p for p in SAMPLES.iterdir() if p.is_dir() and p.name not in SKIP and (p / "capture.json").exists())
    unlisted = [d.name for d in dirs if d.name not in rows]
    if unlisted:
        raise SystemExit(f"examples/sample-site/README.md 「사이트」 표에 {', '.join(unlisted)} 행이 없다. 폴더·사이트·분야·주로 보는 것을 한 행 더한다.")
    gone = [k for k in rows if k not in SKIP and not (SAMPLES / k / "capture.json").exists()]
    if gone:
        raise SystemExit(f"examples/sample-site/README.md 「사이트」 표의 {', '.join(gone)} 폴더에 capture.json 이 없다.")
    # 차례는 README 표의 행 차례다(포털에 있던 차례: 업무 화면부터)
    rank = {k: i for i, k in enumerate(rows)}
    return [site(d, rows[d.name]) for d in sorted(dirs, key=lambda d: rank[d.name])]
