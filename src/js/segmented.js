/* SegmentedControl — 알약이 고른 칸으로 미끄러진다. 선택·키보드는 실제 radio input 이 맡는다.
   마크업: <div class="ui-segmented" data-ui="segmented" role="radiogroup" aria-label="…">
             <span class="ui-segmented__thumb" aria-hidden="true"></span>
             <label class="ui-segmented__item"><input class="ui-segmented__input" type="radio" name="…" value="…"><span>…</span></label> … */
(function () {
  var inst = new WeakMap();

  function setup(root) {
    if (!root.querySelector(".ui-segmented__thumb")) {
      var t = document.createElement("span");
      t.className = "ui-segmented__thumb";
      t.setAttribute("aria-hidden", "true");
      root.insertBefore(t, root.firstChild);
    }
    if (!root.getAttribute("role")) root.setAttribute("role", "radiogroup");

    function inputs() { return Array.prototype.slice.call(root.querySelectorAll(".ui-segmented__input")); }

    /* 알약은 고른 칸의 실제 자리와 폭에 놓는다. 칸이 넘쳐 가로로 밀릴 때도 맞는다 */
    function place(reveal) {
      var list = inputs(), idx = 0;
      list.forEach(function (inp, i) { if (inp.checked) idx = i; });
      root.style.setProperty("--_n", String(list.length || 1));
      root.style.setProperty("--_i", String(idx));
      var item = list[idx] && list[idx].closest(".ui-segmented__item");
      if (!item || !item.offsetWidth) return;
      root.style.setProperty("--_x", item.offsetLeft + "px");
      root.style.setProperty("--_w", item.offsetWidth + "px");
      if (reveal && root.scrollWidth > root.clientWidth) {
        var left = item.offsetLeft, right = left + item.offsetWidth;
        if (left < root.scrollLeft) root.scrollLeft = left - 8;
        else if (right > root.scrollLeft + root.clientWidth) root.scrollLeft = right - root.clientWidth + 8;
      }
    }
    /* 처음 자리는 움직임 없이 잡고, 그다음 변화부터 미끄러지게 한다 */
    place(true);
    requestAnimationFrame(function () { requestAnimationFrame(function () { place(true); root.setAttribute("data-ready", ""); }); });
    /* 글꼴이 늦게 들어오거나 폭이 바뀌면 칸 폭도 바뀌므로 다시 잰다 */
    var ro = window.ResizeObserver ? new ResizeObserver(function () { place(false); }) : null;
    if (ro) { ro.observe(root); inputs().forEach(function (i) { var it = i.closest(".ui-segmented__item"); if (it) ro.observe(it); }); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { place(false); });

    function onChange(e) {
      if (!e.target.matches || !e.target.matches(".ui-segmented__input")) return;
      place(true);
      root.dispatchEvent(new CustomEvent("ui-segmented:change", { bubbles: true, detail: { value: e.target.value } }));
    }
    root.addEventListener("change", onChange);

    inst.set(root, {
      value: function () { var c = inputs().filter(function (i) { return i.checked; })[0]; return c ? c.value : null; },
      set: function (v) { inputs().forEach(function (i) { i.checked = i.value === v; }); place(true); }
    });
    return function cleanup() { root.removeEventListener("change", onChange); if (ro) ro.disconnect(); inst.delete(root); };
  }

  function get(idOrEl) {
    var r = Armatura.byId(idOrEl);
    if (r && !inst.get(r)) Armatura.init(r.parentNode || document);
    return r && inst.get(r);
  }

  Armatura.register("segmented", setup);
  Armatura.segmented = {
    value: function (idOrEl) { var a = get(idOrEl); return a ? a.value() : null; },
    set: function (idOrEl, v) { var a = get(idOrEl); if (a) a.set(v); }
  };
})();
