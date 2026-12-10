/* ToggleButton — 켜고 끄는 단추. aria-pressed 를 바꾸고, 모양 아이콘(별·하트·종 …)은 켜지면 fill 굵기로 다시 그린다.
   글자·정렬 아이콘(text-italic, text-align-left …)은 fill 굵기가 속이 찬 네모라 알아볼 수 없으므로 regular 로 둔다.
   켜짐은 단추 바탕(accent-soft)이 보여 준다. 목록 밖 아이콘을 채우려면 아이콘에 data-fill-on 을 단다.
   마크업: <button class="cherrie-toggle-button" aria-pressed="false"><i class="cherrie-icon" data-icon="text-b"></i></button>
   ToggleGroup 안의 단추는 묶음이 켜짐을 맡는다. DateRangeInput 의 미리 정한 기간 단추(data-preset)는
   DateRangeInput 이 고른 기간에 맞춰 aria-pressed 를 정하므로, 이 스크립트가 붙잡지 않는다(누름을 뒤집지 않고 cherrie-toggle-button:change 도 보내지 않는다). */
(() => {
  const SVGNS = "http://www.w3.org/2000/svg";
  /* 채워도 모양이 그대로 읽히는 아이콘만 켜질 때 fill 로 바꾼다 */
  /* 아이콘 묶음(src/js/01-icons.js)에 있는 이름만 적는다. 새 모양 아이콘을 더하면 여기에도 적고, test-audit-marks.mjs 가
     목록의 모든 아이콘이 묶음에 있고 fill 칠 면적이 75% 이하인지 본다(네모에 가까운 아이콘은 넣지 않는다) */
  const FILL_ON = new Set(["star", "heart", "bell", "eye", "lock-simple"]);

  function fillsOn(n) {
    const opt = n.getAttribute("data-fill-on");
    if (opt !== null) return opt !== "false";
    return FILL_ON.has(n.getAttribute("data-icon"));
  }

  function redraw(btn, weight) {
    const nodes = btn.querySelectorAll("[data-icon]");
    Array.prototype.forEach.call(nodes, n => {
      const w = weight === "fill" && !fillsOn(n) ? "regular" : weight;
      if (n.getAttribute("data-weight") === w) return;
      if (n.namespaceURI === SVGNS && Cherrie.icon) {
        const cls = (n.getAttribute("class") || "").split(/\s+/).filter(c => c && c !== "cherrie-icon").join(" ");
        const svg = Cherrie.icon(n.getAttribute("data-icon"), { weight: w, className: cls, label: n.getAttribute("aria-label") });
        if (svg && n.hasAttribute("data-fill-on")) svg.setAttribute("data-fill-on", n.getAttribute("data-fill-on"));
        if (svg) n.replaceWith(svg);
      } else {
        n.setAttribute("data-weight", w); // 아직 svg 가 되기 전이면 속성만 바꾼다
      }
    });
  }

  function isOn(btn) {
    return btn.getAttribute("aria-pressed") === "true" || btn.getAttribute("aria-checked") === "true";
  }

  /* 켜짐 상태를 맞춘다. 단추가 radio 역할이면 aria-checked 를 쓴다. */
  function setPressed(btn, on) {
    const attr = btn.getAttribute("role") === "radio" ? "aria-checked" : "aria-pressed";
    btn.setAttribute(attr, on ? "true" : "false");
    redraw(btn, on ? "fill" : "regular");
  }

  Cherrie.register("toggle-button", btn => {
    redraw(btn, isOn(btn) ? "fill" : "regular");
    if (btn.closest(".cherrie-toggle-group")) return;
    function onClick() {
      if (btn.disabled || btn.getAttribute("aria-disabled") === "true") return;
      const next = !isOn(btn);
      setPressed(btn, next);
      btn.dispatchEvent(new CustomEvent("cherrie-toggle-button:change", { bubbles: true, detail: { pressed: next } }));
    }
    btn.addEventListener("click", onClick);
    return function cleanup() { btn.removeEventListener("click", onClick); };
  }, { selector: ".cherrie-toggle-button[aria-pressed]:not([data-preset])" });

  Cherrie.toggleButton = {
    set(idOrEl, on) { const b = Cherrie.byId(idOrEl); if (b) setPressed(b, !!on); },
    toggle(idOrEl) { const b = Cherrie.byId(idOrEl); if (b) setPressed(b, !isOn(b)); },
    isOn(idOrEl) { const b = Cherrie.byId(idOrEl); return !!b && isOn(b); },
    fillOn: [...FILL_ON]   // 켜질 때 fill 로 바꾸는 아이콘 이름(읽기용 사본)
  };
})();
