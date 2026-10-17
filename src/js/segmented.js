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

    function place() {
      var list = inputs(), idx = 0;
      list.forEach(function (inp, i) { if (inp.checked) idx = i; });
      root.style.setProperty("--_n", String(list.length || 1));
      root.style.setProperty("--_i", String(idx));
    }
    /* 처음 자리는 움직임 없이 잡고, 그다음 변화부터 미끄러지게 한다 */
    place();
    requestAnimationFrame(function () { requestAnimationFrame(function () { root.setAttribute("data-ready", ""); }); });

    function onChange(e) {
      if (!e.target.matches || !e.target.matches(".ui-segmented__input")) return;
      place();
      root.dispatchEvent(new CustomEvent("ui-segmented:change", { bubbles: true, detail: { value: e.target.value } }));
    }
    root.addEventListener("change", onChange);

    inst.set(root, {
      value: function () { var c = inputs().filter(function (i) { return i.checked; })[0]; return c ? c.value : null; },
      set: function (v) { inputs().forEach(function (i) { i.checked = i.value === v; }); place(); }
    });
    return function cleanup() { root.removeEventListener("change", onChange); inst.delete(root); };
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
