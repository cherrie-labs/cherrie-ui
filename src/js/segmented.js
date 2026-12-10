/* SegmentedControl — 알약이 고른 칸으로 미끄러진다. 선택·키보드는 실제 radio input 이 맡는다.
   마크업: <div class="cherrie-segmented" data-cherrie="segmented" role="radiogroup" aria-label="…">
             <span class="cherrie-segmented__thumb" aria-hidden="true"></span>
             <label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="…" value="…"><span>…</span></label> … */
(() => {
  const inst = new WeakMap();

  function setup(root) {
    if (!root.querySelector(".cherrie-segmented__thumb")) {
      const t = document.createElement("span");
      t.className = "cherrie-segmented__thumb";
      t.setAttribute("aria-hidden", "true");
      root.insertBefore(t, root.firstChild);
    }
    if (!root.getAttribute("role")) root.setAttribute("role", "radiogroup");

    function inputs() { return Array.prototype.slice.call(root.querySelectorAll(".cherrie-segmented__input")); }

    /* 알약은 고른 칸의 실제 자리와 폭에 놓는다. 칸이 넘쳐 가로로 밀릴 때도 맞는다 */
    function place(reveal) {
      const list = inputs();
      let idx = 0;
      list.forEach((inp, i) => { if (inp.checked) idx = i; });
      root.style.setProperty("--_n", String(list.length || 1));
      root.style.setProperty("--_i", String(idx));
      const item = list[idx] && list[idx].closest(".cherrie-segmented__item");
      if (!item || !item.offsetWidth) return;
      /* 소수점 폭까지 잰다(offsetWidth 는 정수로 반올림해 알약이 칸보다 0.5px 넓거나 좁아진다).
         누르는 동안 칸이 97% 로 줄어 있으면(scale) 화면 상자가 작으니 offset 값을 쓴다 */
      const ir = item.getBoundingClientRect(), rr = root.getBoundingClientRect();
      const exact = Math.abs(ir.width - item.offsetWidth) <= 1;
      root.style.setProperty("--_x", `${exact ? ir.left - rr.left - root.clientLeft + root.scrollLeft : item.offsetLeft}px`);
      root.style.setProperty("--_w", `${exact ? ir.width : item.offsetWidth}px`);
      if (reveal && root.scrollWidth > root.clientWidth) {
        /* 고른 칸을 틀의 안쪽 여백 안으로 들인다. 상자는 최소 8px 비켜 둔다.
           화면 끝까지 밀린 띠는 CSS 가 scroll-padding 으로 준 값(시작 = 쪽 여백 − 칸 여백, 끝 = 흐림 24)을 그대로 써서 고른 칸 글자가 쪽 여백선에 온다 */
        const cs = getComputedStyle(root);
        const edge = (scrollPad, pad) => {
          const sp = parseFloat(scrollPad);
          return Number.isFinite(sp) ? sp : Math.max(8, parseFloat(pad) || 0);
        };
        const padStart = edge(cs.scrollPaddingInlineStart, cs.paddingInlineStart);
        const padEnd = edge(cs.scrollPaddingInlineEnd, cs.paddingInlineEnd);
        const left = item.offsetLeft, right = left + item.offsetWidth;
        if (left - padStart < root.scrollLeft) root.scrollLeft = left - padStart;
        else if (right + padEnd > root.scrollLeft + root.clientWidth) root.scrollLeft = right + padEnd - root.clientWidth;
      }
    }
    /* 처음 자리는 움직임 없이 잡고, 그다음 변화부터 미끄러지게 한다 */
    place(true);
    requestAnimationFrame(() => { requestAnimationFrame(() => { place(true); root.setAttribute("data-ready", ""); }); });
    /* 글꼴이 늦게 들어오거나, 고른 칸이 굵어지거나, 건수 글자가 바뀌면 칸 폭도 바뀌므로 다시 잰다.
       ResizeObserver 는 틀과 지금 있는 칸을 본다. 칸이 다시 그려지거나 새로 들어오면 MutationObserver 가 새 칸을 관찰에 넣는다 */
    const ro = window.ResizeObserver ? new ResizeObserver(() => { place(false); }) : null;
    const observed = new Set();
    function observeItems() {
      if (!ro) return;
      Array.prototype.forEach.call(root.querySelectorAll(".cherrie-segmented__item"), it => {
        if (!observed.has(it)) { observed.add(it); ro.observe(it); }
      });
      observed.forEach(it => { if (!root.contains(it)) { observed.delete(it); ro.unobserve(it); } });
    }
    if (ro) { ro.observe(root); observeItems(); }
    const mo = window.MutationObserver ? new MutationObserver(() => { observeItems(); place(false); }) : null;
    if (mo) mo.observe(root, { childList: true, subtree: true, characterData: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { place(false); });
    if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", onFonts);
    function onFonts() { place(false); }

    function onChange(e) {
      if (!e.target.matches || !e.target.matches(".cherrie-segmented__input")) return;
      place(true);
      root.dispatchEvent(new CustomEvent("cherrie-segmented:change", { bubbles: true, detail: { value: e.target.value } }));
    }
    root.addEventListener("change", onChange);

    inst.set(root, {
      value() { const c = inputs().filter(i => i.checked)[0]; return c ? c.value : null; },
      set(v) { inputs().forEach(i => { i.checked = i.value === v; }); place(true); }
    });
    return function cleanup() {
      root.removeEventListener("change", onChange);
      if (ro) ro.disconnect();
      if (mo) mo.disconnect();
      if (document.fonts && document.fonts.removeEventListener) document.fonts.removeEventListener("loadingdone", onFonts);
      inst.delete(root);
    };
  }

  function get(idOrEl) {
    const r = Cherrie.byId(idOrEl);
    if (r && !inst.get(r)) Cherrie.init(r.parentNode || document);
    return r && inst.get(r);
  }

  Cherrie.register("segmented", setup);
  Cherrie.segmented = {
    value(idOrEl) { const a = get(idOrEl); return a ? a.value() : null; },
    set(idOrEl, v) { const a = get(idOrEl); if (a) a.set(v); }
  };
})();
