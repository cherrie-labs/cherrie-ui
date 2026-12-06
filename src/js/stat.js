(() => {
  const nf = {};
  /* 숫자 꼴은 묶음(.ui-stat-group)의 data-format 이 정한다. 한 묶음 안의 숫자는 모두 같은 꼴이다.
     exact(기본): 3,012,345 · compact: 301.2만(영어 화면은 3M). data-decimals 는 exact 의 소수 자릿수, compact 의 줄임 소수 자릿수(기본 1)다 */
  function groupFormat(el) {
    const g = el.closest(".ui-stat-group");
    return g && g.getAttribute("data-format") === "compact" ? "compact" : "exact";
  }
  function format(el, value) {
    if (typeof value !== "number") return String(value);
    const dAttr = el.getAttribute("data-decimals");
    if (groupFormat(el) === "compact") {
      const locale = document.documentElement.lang || "ko";
      return Armatura.format.compact(value, { locale, decimals: dAttr === null ? 1 : Number(dAttr), trim: true });
    }
    const d = Number(dAttr || 0);
    nf[d] = nf[d] || new Intl.NumberFormat("ko-KR", { minimumFractionDigits: d, maximumFractionDigits: d });
    return nf[d].format(value);
  }
  /* 마크업에 쓴 「3,012,345」를 수로 읽는다. 수가 아니면(「—」 등) null */
  function parse(text) {
    const n = Number(text.replace(/,/g, ""));
    return text !== "" && Number.isFinite(n) ? n : null;
  }

  /* 글자 하나가 한 칸이다. animate 면 칸마다 data-pop 을 달아 튀어 오르게 한다 */
  function render(el, text, animate) {
    const pop = animate && !Armatura.motion.reduced();
    el.textContent = "";
    const sr = document.createElement("span");
    sr.className = "ui-sr-only";
    sr.textContent = text;
    el.appendChild(sr);
    for (let i = 0; i < text.length; i++) {
      const s = document.createElement("span");
      s.className = "ui-stat__digit";
      s.setAttribute("aria-hidden", "true");
      s.style.setProperty("--_i", String(i));
      if (pop) s.setAttribute("data-pop", "");
      s.textContent = text.charAt(i);
      el.appendChild(s);
    }
  }

  function set(idOrEl, value) {
    const el = Armatura.byId(idOrEl);
    if (!el) return;
    /* 줄여 쓴 숫자는 정확한 값을 title 로 남긴다 */
    if (groupFormat(el) === "compact" && typeof value === "number") el.setAttribute("title", new Intl.NumberFormat("ko-KR").format(value));
    render(el, format(el, value), true);
  }

  /* data-ui="stat" 는 큰 숫자 요소(.ui-stat__number)에 단다. 처음 글자를 칸으로 쪼갠다(움직임 없이) */
  Armatura.register("stat", el => {
    const text = el.textContent.trim();
    const n = groupFormat(el) === "compact" ? parse(text) : null;
    if (n !== null) el.setAttribute("title", text);
    render(el, n === null ? text : format(el, n), false);
  });

  Armatura.stat = { set };
})();
