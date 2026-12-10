/* Mermaid 동작 — 보기 탭, 확대·축소·맞추기, 원문 복사. 그리기(mermaid.js)가 단 data-cherrie-part 로 조작부를 찾는다.
   문서에 위임으로 붙으므로 그리기보다 먼저 붙어도 된다. 헤드리스에서는 코어 mermaid 가 같은 일을 한다.
   알림: cherrie-mermaid:view { view }·zoom { zoom }·fit. 그리기가 받아 칸을 바꾸고 배율을 적용한다. 배율은 뿌리 data-zoom 에 있다. */
(() => {
  const MIN = 0.25, MAX = 3, STEP = 0.25;
  const part = (root, name) => root.querySelector(`[data-cherrie-part="${name}"]`);
  const rootOf = el => el.closest('[data-cherrie~="mermaid"]');
  function emit(root, name, detail) { root.dispatchEvent(new CustomEvent(`cherrie-mermaid:${name}`, { detail, bubbles: true })); }

  /* 복사: 권한 창이 열린 채 답이 없는 환경에서도 1초 뒤엔 글자 선택으로 넘어간다 */
  function writeClip(text) {
    if (!(navigator.clipboard && navigator.clipboard.writeText)) return Promise.reject(new Error("no clipboard"));
    return Promise.race([
      navigator.clipboard.writeText(text),
      new Promise((_, no) => { setTimeout(() => { no(new Error("timeout")); }, 1000); })
    ]);
  }

  function setView(root, v, focusTab) {
    const tabs = Array.prototype.slice.call(root.querySelectorAll('[data-cherrie-part="tab"]'));
    tabs.forEach(t => {
      const on = t.getAttribute("data-mermaid-view") === v;
      t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1;
      if (on && focusTab) t.focus();
    });
    if (root.getAttribute("data-view") === v) return;
    root.setAttribute("data-view", v);
    emit(root, "view", { view: v });
  }
  /** 배율 글자와 끝에 닿은 단추. 그리기가 맞춘 배율(data-zoom)이 바뀔 때도 부른다 */
  function syncZoom(root) {
    const z = Number(root.getAttribute("data-zoom")) || 1;
    const label = part(root, "zoom-label"), out = part(root, "zoom-out"), inn = part(root, "zoom-in");
    if (label) label.textContent = `${Math.round(z * 100)}%`;
    if (out) out.disabled = z <= MIN;
    if (inn) inn.disabled = z >= MAX;
  }
  function zoomBy(root, d) {
    const z = Number(root.getAttribute("data-zoom")) || 1;
    emit(root, "zoom", { zoom: Math.min(MAX, Math.max(MIN, Math.round((z + d) * 100) / 100)) });
  }

  const timers = new WeakMap();
  function flash(root, msg) {
    const status = part(root, "status"), btn = part(root, "copy");
    status.textContent = msg;
    // 옛 버릇: 복사하지 못했어도 check 를 띄웠다(헤드리스는 성공할 때만)
    btn.replaceChildren(Cherrie.icon("check"));
    clearTimeout(timers.get(root));
    timers.set(root, setTimeout(() => { status.textContent = ""; btn.replaceChildren(Cherrie.icon("copy")); }, 1500));
  }
  function copy(root) {
    const src = part(root, "source");
    writeClip(src.textContent).then(() => { flash(root, "원문을 복사했습니다."); }, () => {
      setView(root, "source");
      const r = document.createRange(); r.selectNodeContents(src);
      const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
      flash(root, "복사하지 못했습니다. 선택된 원문을 직접 복사해 주세요.");
    });
  }

  document.addEventListener("click", e => {
    const el = e.target.closest && e.target.closest("[data-cherrie-part]");
    const root = el && rootOf(el);
    if (!root) return;
    const name = el.getAttribute("data-cherrie-part");
    if (name === "tab") setView(root, el.getAttribute("data-mermaid-view"));
    else if (name === "zoom-in") zoomBy(root, STEP);
    else if (name === "zoom-out") zoomBy(root, -STEP);
    else if (name === "fit") emit(root, "fit");
    else if (name === "copy") copy(root);
  });
  document.addEventListener("keydown", e => {
    const el = e.target.closest && e.target.closest('[data-cherrie-part="tablist"], [data-cherrie-part="viewport"]');
    const root = el && rootOf(el);
    if (!root) return;
    if (el.getAttribute("data-cherrie-part") === "tablist") {
      if (["ArrowRight", "ArrowLeft", "Home", "End"].indexOf(e.key) < 0) return;
      e.preventDefault();
      setView(root, e.key === "ArrowLeft" || e.key === "Home" ? "diagram" : "source", true);
      return;
    }
    if (e.key === "+" || e.key === "=") zoomBy(root, STEP);
    else if (e.key === "-") zoomBy(root, -STEP);
    else if (e.key === "0") emit(root, "fit");
  });
  new MutationObserver(records => {
    records.forEach(r => { if (r.target.matches && r.target.matches('[data-cherrie~="mermaid"]')) syncZoom(r.target); });
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-zoom"], subtree: true });
})();
