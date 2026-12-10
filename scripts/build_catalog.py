"""components/Catalog — 전체 컴포넌트 목록 카드를 만든다(build_bundle.py 가 부른다).

각 미리보기 1행의 group 과 README 첫 문장으로 묶음별 목록을 그린다. 카드는 링크이고,
누르면 문서 사이트의 그 컴포넌트 쪽(examples/sample-site/system/component.html?name=<이름>)으로 간다."""
import html
import json
import re

from tokens_lib import ROOT

COMP = ROOT / "components"
THUMBS = COMP / "Catalog" / "thumbs"
GROUP_ORDER = ["Overview", "Foundations", "Layout", "Navigation", "Actions", "Forms", "Feedback",
               "Overlays", "Data", "Content", "Identity", "Templates"]
GROUP_KO = {"Overview": "둘러보기", "Foundations": "기본 요소", "Layout": "배치", "Navigation": "탐색", "Actions": "동작",
            "Forms": "입력", "Feedback": "상태", "Overlays": "겹침", "Data": "데이터", "Content": "내용",
            "Identity": "사람", "Templates": "화면 견본"}
SKIP = {"Cover", "Catalog"}
# 카드 링크: components/Catalog/preview.html 에서 문서 사이트 컴포넌트 상세 쪽까지
DOC_PAGE = "../../examples/sample-site/system/component.html?name="
README = ROOT / "README.md"
COUNT_MARK = re.compile(r"(<!-- count:(components|templates) -->)\d*(<!-- /count -->)")


def component_count():
    """루트 README.md 첫 문단의 컴포넌트 수 셈법: components/ 아래 README.md 가 있는 폴더 수에서 전체 목록 카드 Catalog 하나를 뺀다.
    Template* 템플릿과 Cover 도 센다."""
    return sum(1 for d in COMP.iterdir() if d.is_dir() and d.name != "Catalog" and (d / "README.md").exists())


def template_count():
    """화면 견본 수: components/Template* 가운데 README.md 가 있는 폴더 수. 여러 단계가 견본을 더해도 손으로 고치지 않게 센다."""
    return sum(1 for d in COMP.iterdir() if d.is_dir() and d.name.startswith("Template") and (d / "README.md").exists())


def update_readme_count():
    """README.md 의 <!-- count:components -->N<!-- /count -->(부품 수)와 <!-- count:templates -->N<!-- /count -->(화면 견본 수)
    표식 안 숫자를 실제 수로 채운다. 부품 수 표식이 없으면 경고만 내고 README 는 고치지 않는다(표식은 문서 쪽에서 넣는다)."""
    text = README.read_text()
    counts = {"components": component_count(), "templates": template_count()}
    if "<!-- count:components -->" not in text:
        print("경고: README.md 에 <!-- count:components --> 표식이 없어 부품 수를 채우지 않았다")
        return
    new = COUNT_MARK.sub(lambda m: f"{m.group(1)}{counts[m.group(2)]}{m.group(3)}", text)
    if new != text:
        README.write_text(new)
        print(f"썼다: README.md 부품 수 {counts['components']} · 화면 견본 수 {counts['templates']}")


def entries():
    out = []
    for d in sorted(p for p in COMP.iterdir() if p.is_dir() and p.name not in SKIP):
        pv = d / "preview.html"
        if not pv.exists():
            continue
        m = re.search(r'group="([^"]+)"', pv.read_text().split("\n", 1)[0])
        group = m.group(1) if m else "Content"
        first = ""
        rd = d / "README.md"
        if rd.exists():
            line = rd.read_text().strip().split("\n")[0]
            first = re.split(r"(?<=다\.)\s|(?<=\.)\s", line)[0].strip()
            first = re.sub(r"`([^`]*)`", r"\1", first)
        out.append({"name": d.name, "group": group, "summary": first})
    return out


def ordered_names():
    """페이지의 컴포넌트 순서: 목록 카드 → 묶음 순서 → 이름 순."""
    rank = {g: i for i, g in enumerate(GROUP_ORDER)}
    es = sorted(entries(), key=lambda e: (rank.get(e["group"], 99), e["name"]))
    return ["Catalog"] + [e["name"] for e in es]


def build():
    es = entries()
    rank = {g: i for i, g in enumerate(GROUP_ORDER)}
    groups = {}
    for e in sorted(es, key=lambda e: (rank.get(e["group"], 99), e["name"])):
        groups.setdefault(e["group"], []).append(e)
    sections = []
    for g, items in groups.items():
        cells = "".join(
            f'<li><a class="pv-item" href="{DOC_PAGE}{html.escape(e["name"])}" target="_top">'
            + (f'<span class="pv-thumb" aria-hidden="true">'
               f'<img class="pv-thumb-light" src="../../components/Catalog/thumbs/{e["name"]}-light.jpg" alt="" loading="lazy" width="440" height="275">'
               f'<img class="pv-thumb-dark" src="../../components/Catalog/thumbs/{e["name"]}-dark.jpg" alt="" loading="lazy" width="440" height="275"></span>'
               if (THUMBS / f'{e["name"]}-light.jpg').exists() else '')
            + f'<span class="pv-name">{html.escape(e["name"])}</span>'
            f'<span class="pv-sum">{html.escape(e["summary"])}</span></a></li>'
            for e in items)
        sections.append(
            f'<section class="pv-group" data-group="{g}"><h2 class="pv-head">{GROUP_KO.get(g, g)}'
            f' <span class="pv-count">{len(items)}</span></h2><ul class="pv-list">{cells}</ul></section>')
    rows = sum(max(1, -(-len(v) // 4)) for v in groups.values())
    height = 120 + len(groups) * 56 + rows * 218
    page = f'''<!-- @dsCard group="Overview" height={height} subtitle="전체 목록 — 이름을 누르면 문서 사이트의 그 컴포넌트 쪽으로 갑니다" -->
<!doctype html>
<html lang="ko">
<head>
<script src="../standalone.js"></script>
<meta charset="utf-8">
<title>Catalog — preview</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<style>
  body {{ margin: 0; padding: var(--cherrie-space-16); background: var(--cherrie-bg); }}
  .pv-top {{ display: flex; flex-wrap: wrap; align-items: center; gap: var(--cherrie-space-12); margin-bottom: var(--cherrie-space-16); }}
  .pv-top .cherrie-input-wrap {{ flex: 1 1 240px; max-width: 360px; }}
  .pv-total {{ font: 500 12px/16px var(--cherrie-font-mono); color: var(--cherrie-text-3); }}
  .pv-group {{ margin-bottom: var(--cherrie-space-16); }}
  .pv-group[hidden] {{ display: none; }}
  .pv-head {{ margin: 0 0 var(--cherrie-space-8); font: 500 11px/16px var(--cherrie-font-mono); letter-spacing: .06em; color: var(--cherrie-text-3); }}
  .pv-count {{ color: var(--cherrie-text-3); font-variant-numeric: tabular-nums; }}
  .pv-list {{ list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: var(--cherrie-space-12); }}
  .pv-list li[hidden] {{ display: none; }}
  .pv-item {{ display: grid; gap: var(--cherrie-space-2); box-sizing: border-box; width: 100%; text-decoration: none; min-height: 56px; padding: 0 0 var(--cherrie-space-8); text-align: left; cursor: pointer; overflow: hidden;
    background: var(--cherrie-surface); color: var(--cherrie-text); border: 1px solid var(--cherrie-border); border-radius: var(--cherrie-radius-md); font: inherit;
    transition: border-color var(--cherrie-duration-quick) var(--cherrie-ease-smooth-out); }}
  .pv-item:hover {{ border-color: var(--cherrie-border-strong); }}
  .pv-item:focus-visible {{ outline: 2px solid var(--cherrie-focus-ring); outline-offset: 2px; }}
  .pv-thumb {{ display: block; aspect-ratio: 16 / 10; margin-bottom: var(--cherrie-space-6); background: var(--cherrie-surface-sunken); border-bottom: 1px solid var(--cherrie-border); overflow: hidden; }}
  .pv-thumb img {{ display: block; width: 100%; height: 100%; object-fit: cover; }}
  .pv-thumb-dark {{ display: none !important; }}
  :root[data-theme="dark"] .pv-thumb-light {{ display: none !important; }}
  :root[data-theme="dark"] .pv-thumb-dark {{ display: block !important; }}
  @media (prefers-color-scheme: dark) {{ :root:not([data-theme]) .pv-thumb-light {{ display: none !important; }} :root:not([data-theme]) .pv-thumb-dark {{ display: block !important; }} }}
  .pv-name {{ padding: 0 var(--cherrie-space-12); font: 600 14px/20px var(--cherrie-font-sans); }}
  .pv-sum {{ padding: 0 var(--cherrie-space-12); font: 400 12px/16px var(--cherrie-font-sans); color: var(--cherrie-text-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }}
</style>
</head>
<body class="cherrie-root">
<div class="pv-top">
  <div class="cherrie-input-wrap"><i class="cherrie-icon" data-icon="magnifying-glass"></i><input class="cherrie-input" id="pv-q" type="search" placeholder="이름이나 설명으로 찾기" aria-label="컴포넌트 찾기"></div>
  <span class="pv-total" id="pv-total" aria-live="polite">{len(es)}개</span>
</div>
{"".join(sections)}
<script>
(function () {{
  const q = document.getElementById("pv-q"), total = document.getElementById("pv-total");
  q.addEventListener("input", () => {{
    const v = q.value.trim().toLowerCase();
    let n = 0;
    document.querySelectorAll(".pv-group").forEach(g => {{
      let shown = 0;
      g.querySelectorAll("li").forEach(li => {{
        const hit = !v || li.textContent.toLowerCase().includes(v);
        li.hidden = !hit; if (hit) shown++;
      }});
      g.hidden = shown === 0; n += shown;
    }});
    total.textContent = `${{n}}개`;
  }});
}})();
</script>
</body>
</html>
'''
    d = COMP / "Catalog"
    d.mkdir(exist_ok=True)
    (d / "preview.html").write_text(page)
    (d / "README.md").write_text(
        "전체 컴포넌트를 묶음별로 한눈에 보는 목록이다. 카드를 누르면 문서 사이트의 그 컴포넌트 쪽으로 간다.\n\n"
        "`scripts/build_catalog.py`가 각 미리보기의 묶음과 README 첫 문장으로 만든다. 손으로 고치지 않는다.\n")
    print(f"썼다: components/Catalog ({len(es)}개)")
    update_readme_count()


if __name__ == "__main__":
    build()
