"""Phosphor 아이콘을 저장소에 들이고(add), src/js/01-icons.js 를 만든다(generate).

  python3 scripts/build_icons.py add --from <@phosphor-icons/core 의 assets 폴더> caret-down trash ...
  python3 scripts/build_icons.py            # 01-icons.js 만 다시 만든다(build_bundle.py 가 부른다)
  python3 scripts/build_icons.py prune      # 어디서도 안 쓰는 아이콘을 vendor 에서 지운다

vendor/phosphor/<굵기>/<이름>.svg 에 쓰는 아이콘만 둔다. 굵기는 regular·bold·fill 셋.
미리보기·스크립트가 쓰는 data-icon 이름이 vendor 에 없으면 실패한다."""
import argparse
import json
import re
import shutil
import sys

from tokens_lib import ROOT

VENDOR = ROOT / "vendor" / "phosphor"
WEIGHTS = ("regular", "bold", "fill")
OUT = ROOT / "src" / "js" / "01-icons.js"
USE = re.compile(r'data-icon="([a-z0-9-]+)"')
JS_USE = re.compile(r'icon\(\s*["\']([a-z0-9-]+)["\']')


def inner(svg_text):
    m = re.search(r"<svg[^>]*>(.*)</svg>", svg_text, re.S)
    return m.group(1).strip()


def add(src, names):
    for w in WEIGHTS:
        (VENDOR / w).mkdir(parents=True, exist_ok=True)
    for n in names:
        for w in WEIGHTS:
            fname = f"{n}.svg" if w == "regular" else f"{n}-{w}.svg"
            f = src / w / fname
            if not f.exists():
                sys.exit(f"없는 아이콘: {w}/{fname}")
            shutil.copy(f, VENDOR / w / f"{n}.svg")
    print(f"들였다: {len(names)}개")


def used_names():
    names = set()
    for f in list((ROOT / "components").rglob("preview.html")) + list((ROOT / "src" / "js").glob("*.js")):
        if f.name == OUT.name:
            continue
        text = f.read_text()
        names |= set(USE.findall(text)) | set(JS_USE.findall(text))
    return names


def generate():
    have = sorted(p.stem for p in (VENDOR / "regular").glob("*.svg"))
    missing = sorted(used_names() - set(have))
    if missing:
        sys.exit("vendor/phosphor 에 없는 아이콘: " + ", ".join(missing) + "\n  → python3 scripts/build_icons.py add --from <assets> " + " ".join(missing))
    data = {n: {w: inner((VENDOR / w / f"{n}.svg").read_text()) for w in WEIGHTS} for n in have}
    body = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    OUT.write_text(TEMPLATE.replace("__DATA__", body))
    print(f"썼다: {OUT.relative_to(ROOT)} (아이콘 {len(have)}개)")


TEMPLATE = """/* Phosphor 아이콘(MIT, @phosphor-icons/core 2.1.1) — scripts/build_icons.py 가 만든다. 고치지 않는다.
   <i class="cherrie-icon" data-icon="trash"></i> 를 실제 svg 로 바꾼다. 굵기는 data-weight="regular|bold|fill".
   이름(aria-label)이 있으면 role="img", 없으면 장식으로 aria-hidden 이다. */
(function () {
  const ICONS = __DATA__;
  const NS = "http://www.w3.org/2000/svg";

  function icon(name, opts) {
    opts ??= {};
    const set = ICONS[name];
    /* 묶음 주소(dist/parts)로 받으면 부품 미리보기에 나온 아이콘만 든다. 빠진 아이콘을 더하는 길을 경고에 적는다 */
    if (!set) { console.warn(`Armatura: 없는 아이콘 ${name} — 묶음 주소로 받았으면 JS 묶음의 01-icons 앞에 icons/${name}.min.js 를 더한다`); return null; }
    const weight = set[opts.weight] ? opts.weight : "regular";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 256 256");
    svg.setAttribute("fill", "currentColor");
    svg.setAttribute("class", `cherrie-icon${opts.className ? ` ${opts.className}` : ""}`);
    svg.setAttribute("data-icon", name);
    svg.setAttribute("data-weight", weight);
    svg.innerHTML = set[weight];
    if (opts.label) { svg.setAttribute("role", "img"); svg.setAttribute("aria-label", opts.label); }
    else svg.setAttribute("aria-hidden", "true");
    return svg;
  }

  Cherrie.register("icon", el => {
    if (el.namespaceURI === NS) return;
    const cls = (el.getAttribute("class") || "").split(/\\s+/).filter(c => c && c !== "cherrie-icon").join(" ");
    const svg = icon(el.getAttribute("data-icon"), {
      weight: el.getAttribute("data-weight"),
      label: el.getAttribute("aria-label"),
      className: cls
    });
    if (svg && el.hasAttribute("data-fill-on")) svg.setAttribute("data-fill-on", el.getAttribute("data-fill-on")); // ToggleButton 이 켤 때 채울지
    // 헤드리스가 부위를 찾는 표시(data-cherrie-part="caret" 등)는 그림으로 바꿔도 남긴다
    if (svg && el.hasAttribute("data-cherrie-part")) svg.setAttribute("data-cherrie-part", el.getAttribute("data-cherrie-part"));
    if (svg) el.replaceWith(svg);
  }, { selector: "i[data-icon], span[data-icon]" });

  Cherrie.icon = icon;
  Cherrie.icons = Object.keys(ICONS);
})();
"""


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("cmd", nargs="?", default="generate", choices=["generate", "add", "prune"])
    ap.add_argument("names", nargs="*")
    ap.add_argument("--from", dest="src")
    a = ap.parse_args()
    if a.cmd == "prune":
        # 이름을 문자열 값으로 넘기는 곳({icon: "minus"} 등)도 쓰는 것으로 센다
        texts = [f.read_text() for f in list((ROOT / "components").rglob("*.html")) + list((ROOT / "src" / "js").glob("*.js")) if f.name != OUT.name]
        have = {p.stem for p in (VENDOR / "regular").glob("*.svg")}
        quoted = {n for n in have if any(re.search(r"[\"']" + re.escape(n) + r"[\"']", t) for t in texts)}
        unused = sorted(have - used_names() - quoted)
        for n in unused:
            for w in WEIGHTS:
                (VENDOR / w / f"{n}.svg").unlink(missing_ok=True)
        print("지웠다(안 쓰는 아이콘): " + (", ".join(unused) or "없음"))
    if a.cmd == "add":
        from pathlib import Path
        add(Path(a.src), a.names)
    generate()
