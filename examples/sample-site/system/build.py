"""디자인 시스템 사이트의 데이터(assets/data.js, 전역 window.SystemData)를 만든다.

    python3 examples/sample-site/system/build.py

file:// 로 연 쪽은 JSON 을 fetch 할 수 없어서, 저장소의 tokens.json·components/*/README.md 와 샘플 사이트의 쓰임(usage.py)을
.js 한 파일로 옮겨 둔다. 표준 라이브러리만 쓴다. 대비 계산과 컴포넌트 묶음 이름은
scripts/ 의 tokens_lib·check_contrast·build_catalog 를 그대로 불러 저장소 검사와 같은 값을 낸다.
디자인 시스템(tokens.json, components/)을 바꾸면 이 파일을 다시 실행한다."""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "scripts"))

from tokens_lib import contrast, load, resolve, themes  # noqa: E402
from check_contrast import pairs  # noqa: E402
from build_catalog import GROUP_KO, GROUP_ORDER  # noqa: E402
from usage import used_in  # noqa: E402

COMP = ROOT / "components"
THUMBS = COMP / "Catalog" / "thumbs"
SKIP = {"Cover", "Catalog"}
# 화면 견본(Template*)은 목록에서 뺀다. 화면 단위 예시는 샘플 모음의 사이트가 맡는다.
SKIP_GROUPS = {"Templates"}

# 의미 토큰을 쓰임별로 묶는다. 앞에서부터 맞는 첫 묶음에 들어간다.
COLOR_GROUPS = [
    ("palette-neutral", "원시 회색", lambda n: n.startswith("neutral-")),
    ("palette-brand", "원시 브랜드", lambda n: n.startswith("brand-")),
    ("surface", "바탕", lambda n: n.startswith(("bg", "surface"))),
    ("text", "글자", lambda n: n.startswith("text")),
    ("border", "선", lambda n: n.startswith("border")),
    ("accent", "강조·포커스·선택", lambda n: n.startswith(("accent", "focus", "check"))),
    ("status", "상태", lambda n: n.split("-")[0] in ("success", "warning", "danger", "info")),
    ("overlay", "겹침", lambda n: n.startswith(("overlay", "tooltip"))),
    ("data", "차트", lambda n: n.startswith("data-")),
    ("code", "코드", lambda n: n.startswith("code-")),
]


def color_group(name):
    for gid, _, test in COLOR_GROUPS:
        if test(name):
            return gid
    return "other"


def colors(doc):
    ths = themes(doc)
    checks = {}
    for fg, bg, need in pairs():
        checks.setdefault(fg, []).append({
            "on": bg, "need": need,
            **{t: round(contrast(fg, bg, t, doc), 2) for t in ths}})
    out = []
    for t in doc["color"]["tokens"]:
        v = t["value"]
        values = {th: {"raw": (v.get(th, v[ths[0]]) if isinstance(v, dict) else v),
                       "resolved": resolve(t["name"], th, doc)} for th in ths}
        out.append({"name": t["name"], "group": color_group(t["name"]), "usage": t.get("usage", ""),
                    "themed": isinstance(v, dict), "values": values, "contrast": checks.get(t["name"], [])})
    return out


def first_paragraph(text):
    lines = []
    for line in text.strip().split("\n"):
        if not line.strip():
            break
        if line.startswith("#"):
            continue
        lines.append(line.strip())
    return " ".join(lines)


def components():
    out = []
    for d in sorted(p for p in COMP.iterdir() if p.is_dir() and p.name not in SKIP):
        pv = d / "preview.html"
        if not pv.exists():
            continue
        head = pv.read_text().split("\n", 1)[0]
        m = re.search(r'group="([^"]+)"', head)
        group = m.group(1) if m else "Content"
        if group in SKIP_GROUPS:
            continue
        h = re.search(r"height=(\d+)", head)
        rd = d / "README.md"
        source = rd.read_text() if rd.exists() else ""
        out.append({
            "name": d.name, "group": group,
            "summary": first_paragraph(source),
            "readme": rd.exists(),
            "readmeSource": source,
            "previewHeight": int(h.group(1)) if h else 480,
            "thumb": (THUMBS / f"{d.name}-light.jpg").exists() and (THUMBS / f"{d.name}-dark.jpg").exists(),
        })
    rank = {g: i for i, g in enumerate(GROUP_ORDER)}
    out = sorted(out, key=lambda e: (rank.get(e["group"], 99), e["name"]))
    usage, _ = used_in([e["name"] for e in out])
    for e in out:
        e["usedIn"] = usage[e["name"]]  # None 이면 셀 표지(자기 클래스·data-ui·API)가 없는 컴포넌트
    return out


PRINCIPLE_SECTIONS = ("내용 원칙", "조립 원칙", "사람이 짠 화면처럼")


def principles():
    """저장소 README.md 의 원칙 절을 {title, intro, groups:[{title, items}]} 로 옮긴다.
    글은 마크다운 그대로 둔다(**굵게**, `코드`). 묶음 제목은 한 줄 전체가 **굵게**인 줄이다."""
    text = (ROOT / "README.md").read_text()
    out = []
    for title in PRINCIPLE_SECTIONS:
        m = re.search(r"^## " + re.escape(title) + r"\n(.*?)(?=^## )", text, flags=re.S | re.M)
        if not m:
            continue
        intro, groups, cur = [], [], None
        for block in re.split(r"\n\s*\n", m.group(1).strip()):
            block = block.strip()
            head = re.fullmatch(r"\*\*(.+)\*\*", block)
            if head:
                cur = {"title": head.group(1), "items": []}
                groups.append(cur)
            elif block.startswith("- "):
                if cur is None:
                    cur = {"title": "", "items": []}
                    groups.append(cur)
                cur["items"] += [re.sub(r"\s*\n\s*", " ", i).strip() for i in re.split(r"^- ", block, flags=re.M) if i.strip()]
            elif cur is None:
                intro.append(re.sub(r"\s*\n\s*", " ", block))
        out.append({"title": title, "intro": intro, "groups": groups})
    return out


def build():
    doc = load()
    comps = components()
    used = {c["group"] for c in comps}
    data = {
        "source": "tokens.json, components/*/README.md, components/*/preview.html 1행, examples/sample-site/<사이트>/",
        "themes": doc["color"]["themes"],
        "colorGroups": [{"id": g, "label": label} for g, label, _ in COLOR_GROUPS],
        "colors": colors(doc),
        "type": doc["type"],
        **{k: doc[k] for k in ("spacing", "radius", "shadow", "size", "duration", "easing",
                               "distance", "scale", "blur", "zIndex", "breakpoint")},
        "componentGroups": [{"id": g, "label": GROUP_KO.get(g, g),
                             "count": sum(1 for c in comps if c["group"] == g)}
                            for g in GROUP_ORDER if g in used],
        "components": comps,
        "principles": principles(),
    }
    body = json.dumps(data, ensure_ascii=False, indent=1)
    target = HERE / "assets" / "data.js"
    target.parent.mkdir(exist_ok=True)
    target.write_text(
        "/* build.py 가 만든 파일. 손으로 고치지 않는다 — 디자인 시스템을 바꾸면\n"
        "   python3 examples/sample-site/system/build.py 를 다시 실행한다. */\n"
        f"window.SystemData = {body};\n")
    unused = [c["name"] for c in comps if c["usedIn"] == []]
    print(f"썼다: {target.relative_to(ROOT)} (색 {len(data['colors'])}개, 컴포넌트 {len(comps)}개, 샘플에서 안 쓴 것 {len(unused)}개)")


if __name__ == "__main__":
    build()
