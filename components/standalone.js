/* 미리보기를 그대로 열 때(파일로 열거나, 샘플 사이트가 iframe 으로 넣을 때) 토큰·컴포넌트 스타일과 스크립트를 불러온다.
   캡처 도구처럼 스스로 넣는 곳에서는 이미 Armatura 나 토큰이 있으므로 아무것도 하지 않는다.
   각 preview.html 의 <head> 바로 뒤에 <script src="../standalone.js"></script> 로 둔다. */
if (!window.Cherrie && !getComputedStyle(document.documentElement).getPropertyValue("--cherrie-bg").trim()) {
  document.write(
    '<link rel="stylesheet" href="../../tokens.css">' +
    '<link rel="stylesheet" href="../bundle.css">' +
    '<style>html{background:var(--cherrie-bg);color:var(--cherrie-text)}</style>' +
    '<script src="../bundle.js"><\/script>'
  );
}

/* 주소의 ?theme=light|dark 를 문서 테마로 건다. 문서 사이트가 고른 테마를 iframe 미리보기에 넘길 때 쓴다(file:// 에서도 된다). */
(() => {
  const params = new URLSearchParams(location.search);
  const theme = params.get("theme");
  if (theme === "light" || theme === "dark") document.documentElement.setAttribute("data-theme", theme);
  /* 절 하나만 남긴다: 지킬 요소(keep)와 그 조상만 두고 조상의 다른 자식은 숨긴다.
     대화상자·팝오버·스크립트처럼 절 밖에서 절을 돕는 요소는 남긴다. */
  function only(keep, label) {
    const ancestors = new Set();
    keep.forEach(k => { for (let e = k.parentElement; e; e = e.parentElement) ancestors.add(e); });
    ancestors.forEach(a => {
      if (a === document.documentElement) return;
      Array.prototype.forEach.call(a.children, c => {
        if (keep.indexOf(c) >= 0 || ancestors.has(c) || c.matches("script, style, template, link, meta, dialog, [popover]")) return;
        c.style.display = "none";
      });
    });
    if (label) label.style.display = "none";
  }
  const isLabel = e => e.matches(".pv-cap") && e.tagName !== "CAPTION";
  const isUi = e => Array.prototype.some.call(e.classList, c => c.indexOf("cherrie-") === 0) || e.hasAttribute("data-cherrie") || /^(BUTTON|INPUT|SELECT|TEXTAREA)$/.test(e.tagName);
  /* ?example=<제목>: data-example="<제목>" 묶음 하나만 남긴다. 문서 사이트 컴포넌트 상세의 「변형과 상태」 예시 틀이 쓴다.
     묶음의 이름표는 예시 틀의 제목이 대신하므로 숨긴다. 이름표는 묶음 안에서 부품 마크업보다 먼저 나오는 첫 .pv-cap 이다
     (examples/sample-site/system/component_doc.py 의 example_label 과 같은 규칙) */
  const example = params.get("example");
  if (example) {
    document.addEventListener("DOMContentLoaded", () => {
      const hit = Array.prototype.find.call(document.querySelectorAll("[data-example]"), e => e.getAttribute("data-example") === example);
      if (!hit) return;
      let label = null;
      const walk = document.createTreeWalker(hit, NodeFilter.SHOW_ELEMENT);
      for (let n = walk.nextNode(); n; n = walk.nextNode()) {
        /* 부품보다 앞의 절 제목(.pv-title)도 예시 틀 제목과 겹치므로 숨긴다(코드에서도 빠진다) */
        if (n.matches(".pv-title")) { n.style.display = "none"; continue; }
        if (isLabel(n)) { label = n; break; }
        if (isUi(n)) break;
      }
      /* data-example-with="<id> …": 묶음 밖의 짝 요소(단추가 여는 대화상자 등)도 남긴다 */
      const withs = (hit.getAttribute("data-example-with") || "").split(/\s+/).map(id => id && document.getElementById(id)).filter(Boolean);
      only([hit].concat(withs), label);
    });
  }
  /* ?section=<번호>: 2026-12-07 전의 주소. 절 이름표 가운데 그 번째 절만 남긴다.
     절 이름표는 <caption> 이 아니고, 앞선 이름표의 절 안에 들지 않은 .pv-cap 이다(절 안의 그림 이름표·줄 안 이름표는 내용이다).
     부모의 바로 아래 이름표가 그것 하나뿐이면 부모 전체, 여럿이면 이름표부터 다음 이름표 앞까지의 형제들이 절이다. */
  const section = params.get("section");
  if (section !== null && /^\d+$/.test(section)) {
    document.addEventListener("DOMContentLoaded", () => {
      const labels = [];
      let claimed = [];
      Array.prototype.forEach.call(document.querySelectorAll(".pv-cap"), cap => {
        if (!isLabel(cap) || claimed.some(k => k.contains(cap))) return;
        const parent = cap.parentElement;
        let nodes;
        if (Array.prototype.filter.call(parent.children, isLabel).length === 1) nodes = [parent];
        else {
          nodes = [cap];
          for (let n = cap.nextElementSibling; n && !isLabel(n); n = n.nextElementSibling) nodes.push(n);
        }
        claimed = claimed.concat(nodes);
        labels.push({ cap, nodes });
      });
      const hit = labels[Number(section)];
      if (hit) only(hit.nodes, hit.cap);
    });
  }
  /* iframe 안이면 내용 높이를 부모에게 알린다. 다른 출처(file://)라 부모가 안을 읽지 못해도 postMessage 는 닿는다. */
  if (window.parent === window) return;
  /* 초점이 이 문서 안에 있으면 ⌘K·Ctrl+K 가 부모 문서로 가지 않는다. 이 문서에 단축키를 받는 CommandPalette 가 없으면
     armatura:shortcut 메시지로 부모에게 넘긴다. 부모의 CommandPalette 가 받아 검색을 연다. */
  document.addEventListener("keydown", e => {
    if (!(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey || e.isComposing || String(e.key).toLowerCase() !== "k") return;
    if (document.querySelector('[data-cherrie~="command-palette"]:not([data-shortcut="off"])')) return;
    e.preventDefault();
    window.parent.postMessage({ type: "armatura:shortcut", key: "k" }, "*");
  });
  function post() {
    /* 문서 높이(scrollHeight)는 iframe 보다 작아지지 않아 줄어들 수 없다. body 상자 높이를 보낸다. */
    const r = document.body.getBoundingClientRect();
    window.parent.postMessage({ type: "armatura:preview-height", height: r.bottom + window.scrollY }, "*");
  }
  window.addEventListener("load", () => {
    post();
    if (window.ResizeObserver) new ResizeObserver(post).observe(document.body);
  });
})();
