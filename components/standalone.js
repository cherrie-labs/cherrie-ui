/* 미리보기를 그대로 열 때(파일로 열거나, 샘플 사이트가 iframe 으로 넣을 때) 토큰·컴포넌트 스타일과 스크립트를 불러온다.
   디자인 시스템 페이지와 캡처 도구처럼 스스로 넣는 곳에서는 이미 Armatura 나 토큰이 있으므로 아무것도 하지 않는다.
   각 preview.html 의 <head> 바로 뒤에 <script src="../standalone.js"></script> 로 둔다. */
if (!window.Armatura && !getComputedStyle(document.documentElement).getPropertyValue("--bg").trim()) {
  document.write(
    '<link rel="stylesheet" href="../../tokens.css">' +
    '<link rel="stylesheet" href="../bundle.css">' +
    '<style>html{background:var(--bg);color:var(--text)}</style>' +
    '<script src="../bundle.js"><\/script>'
  );
}

/* 주소의 ?theme=light|dark 를 문서 테마로 건다. 문서 사이트가 고른 테마를 iframe 미리보기에 넘길 때 쓴다(file:// 에서도 된다). */
(() => {
  const params = new URLSearchParams(location.search);
  const theme = params.get("theme");
  if (theme === "light" || theme === "dark") document.documentElement.setAttribute("data-theme", theme);
  /* ?section=<번호>: 미리보기의 이름표(.pv-cap) 가운데 그 번째 절만 남긴다. 문서 사이트의 「변형과 상태」 예시가 쓴다.
     절은 이름표의 부모 안에 이름표가 하나뿐이면 부모 전체, 여럿이면 이름표부터 다음 이름표 앞까지의 형제들이다
     (examples/sample-site/system/component_doc.py 의 preview_sections 와 같은 규칙). 이름표 글은 예시 틀의 제목이 대신하므로 숨긴다.
     대화상자·팝오버·스크립트처럼 절 밖에서 절을 돕는 요소는 남긴다. */
  const section = params.get("section");
  if (section !== null && /^\d+$/.test(section)) {
    document.addEventListener("DOMContentLoaded", () => {
      const caps = Array.prototype.slice.call(document.querySelectorAll(".pv-cap"));
      const cap = caps[Number(section)];
      if (!cap) return;
      const parent = cap.parentElement;
      let keep;
      if (parent.querySelectorAll(".pv-cap").length === 1) keep = [parent];
      else {
        keep = [cap];
        for (let n = cap.nextElementSibling; n && !(n.matches(".pv-cap") || n.querySelector(".pv-cap")); n = n.nextElementSibling) keep.push(n);
      }
      const ancestors = new Set();
      keep.forEach(k => { for (let e = k.parentElement; e; e = e.parentElement) ancestors.add(e); });
      ancestors.forEach(a => {
        if (a === document.documentElement) return;
        Array.prototype.forEach.call(a.children, c => {
          if (keep.indexOf(c) >= 0 || ancestors.has(c) || c.matches("script, style, template, link, meta, dialog, [popover]")) return;
          c.style.display = "none";
        });
      });
      cap.style.display = "none";
    });
  }
  /* iframe 안이면 내용 높이를 부모에게 알린다. 다른 출처(file://)라 부모가 안을 읽지 못해도 postMessage 는 닿는다. */
  if (window.parent === window) return;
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
