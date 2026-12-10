(() => {
  const STATUS = { done: "완료", current: "진행 중", upcoming: "예정" };
  /* 낭독 문구는 루트의 data-label-done · data-label-current · data-label-upcoming 으로 바꾼다. 없으면 위 기본값 */
  const ATTR = { done: "data-label-done", current: "data-label-current", upcoming: "data-label-upcoming" };
  function label(el, kind) {
    const v = el.getAttribute(ATTR[kind]);
    return v == null || v === "" ? STATUS[kind] : v;
  }

  function steps(el) { return Array.prototype.slice.call(el.querySelectorAll(".cherrie-stepper__step")); }

  /* index 앞 단계는 끝남, index 는 현재, 뒤는 예정. steps.length 를 주면 모두 끝난다. */
  function set(idOrEl, index) {
    const el = Cherrie.byId(idOrEl);
    if (!el) return;
    const list = steps(el);
    index = Math.max(0, Math.min(list.length, index));
    list.forEach((s, i) => {
      const kind = i < index ? "done" : i === index ? "current" : "upcoming";
      if (kind === "done") s.setAttribute("data-status", "done"); else s.removeAttribute("data-status");
      if (kind === "current") s.setAttribute("aria-current", "step"); else s.removeAttribute("aria-current");
      const st = s.querySelector(".cherrie-stepper__status");
      if (st) st.textContent = ` (${label(el, kind)})`;
    });
    el.setAttribute("data-current", String(index));
    el.dispatchEvent(new CustomEvent("cherrie-stepper:change", { bubbles: true, detail: { index } }));
  }

  function get(idOrEl) {
    const el = Cherrie.byId(idOrEl);
    return el ? parseInt(el.getAttribute("data-current"), 10) || 0 : 0;
  }

  Cherrie.register("stepper", el => {
    const cur = el.querySelector('.cherrie-stepper__step[aria-current="step"]');
    const idx = cur ? steps(el).indexOf(cur) : parseInt(el.getAttribute("data-current"), 10) || 0;
    set(el, idx);
  });

  Cherrie.stepper = { set, get };
})();
