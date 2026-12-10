/* Chart 동작 — 범례로 계열 켜고 끄기, 키보드로 값 훑기. 그리기(chart.js)가 단 data-cherrie-part·data-key·data-count·data-chart-id 로 찾는다.
   문서에 위임으로 붙으므로 그리기보다 먼저 붙어도 된다. 헤드리스에서는 코어 chart 가 같은 일을 한다.
   알림: cherrie-chart:series { hidden: 꺼진 계열[] }, cherrie-chart:active { index(풀면 -1), key }. 그리기가 받아 다시 그리고 툴팁을 띄운다.
   그리기가 가리킨 점은 cherrie-chart:ask { name: "point"|"clear", index } 로 온다. */
(() => {
  const states = new WeakMap();
  const KEYS = ["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown", "Home", "End", "Escape"];

  /** 그 차트의 상태. 다시 그리면(data-chart-id 가 바뀌면) 처음으로 */
  function stateOf(root) {
    const id = root.getAttribute("data-chart-id") || "";
    let st = states.get(root);
    if (!st || st.id !== id) { st = { id, hidden: {}, active: -1 }; states.set(root, st); }
    return st;
  }
  const items = root => Array.prototype.slice.call(root.querySelectorAll('[data-cherrie-part="legend-item"]'));
  const count = root => {
    const plot = root.querySelector('[data-cherrie-part="plot"]');
    return plot ? Number(plot.getAttribute("data-count")) || 0 : 0;
  };
  function emit(root, name, detail) { root.dispatchEvent(new CustomEvent(`cherrie-chart:${name}`, { detail, bubbles: true })); }
  function move(root, index, key) {
    const st = stateOf(root);
    if (index === st.active && !key) return;
    st.active = index;
    emit(root, "active", { index, key });
  }

  function syncLegend(root) {
    const st = stateOf(root);
    const bs = items(root);
    const vis = bs.filter(b => !st.hidden[b.getAttribute("data-key")]);
    bs.forEach(b => {
      const hid = !!st.hidden[b.getAttribute("data-key")];
      b.setAttribute("aria-pressed", hid ? "false" : "true");
      if (!hid && vis.length === 1) b.setAttribute("aria-disabled", "true"); else b.removeAttribute("aria-disabled");
    });
  }
  function toggle(root, key, isolate) {
    const st = stateOf(root);
    const keys = items(root).map(b => b.getAttribute("data-key"));
    const vis = keys.filter(k => !st.hidden[k]);
    const h = {};
    if (isolate) {
      const only = vis.length === 1 && vis[0] === key;
      keys.forEach(k => { h[k] = only ? false : k !== key; });
    } else {
      if (!st.hidden[key] && vis.length === 1) return; // 마지막 하나는 끄지 않는다
      Object.keys(st.hidden).forEach(k => { h[k] = st.hidden[k]; });
      h[key] = !h[key];
    }
    st.hidden = h;
    st.active = -1;
    syncLegend(root);
    emit(root, "series", { hidden: keys.filter(k => h[k]) });
  }

  const chartOf = el => el.closest('[data-chart-id]');
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest('[data-cherrie-part="legend-item"]');
    const root = b && chartOf(b);
    if (root) toggle(root, b.getAttribute("data-key"), e.shiftKey);
  });
  document.addEventListener("keydown", e => {
    const plot = e.target.closest && e.target.closest('[data-cherrie-part="plot"]');
    const root = plot && chartOf(plot);
    if (!root || KEYS.indexOf(e.key) < 0) return;
    const n = count(root), cur = stateOf(root).active;
    if (!n) return;
    if (e.key === "Escape") { if (cur >= 0) { e.preventDefault(); move(root, -1, true); } return; }
    const next = { ArrowLeft: cur < 0 ? n - 1 : Math.max(0, cur - 1), ArrowUp: cur < 0 ? n - 1 : Math.max(0, cur - 1),
      ArrowRight: cur < 0 ? 0 : Math.min(n - 1, cur + 1), ArrowDown: cur < 0 ? 0 : Math.min(n - 1, cur + 1), Home: 0, End: n - 1 }[e.key];
    e.preventDefault();
    move(root, next, true);
  });
  document.addEventListener("focusout", e => {
    const plot = e.target.closest && e.target.closest('[data-cherrie-part="plot"]');
    if (plot && plot === e.target && chartOf(plot) && stateOf(chartOf(plot)).active >= 0) move(chartOf(plot), -1, false);
  });
  document.addEventListener("cherrie-chart:ask", e => {
    const root = e.target, d = e.detail || {};
    if (d.name === "point") { if (d.index >= 0 && d.index < count(root)) move(root, d.index, false); }
    else if (d.name === "clear" && stateOf(root).active >= 0) move(root, -1, false);
  });
})();
