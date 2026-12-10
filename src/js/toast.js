/* Toast — 쌓기, 자동 닫힘, 멈춤, 되돌리기 단추. */
(() => {
  const ICONS = { success: "check-circle", danger: "warning-circle", warning: "warning", info: "info" };
  const CLOSE = "x";
  function mark(name) { return `<i class="cherrie-icon" data-icon="${name}"></i>`; }

  function region() {
    let r = document.querySelector(".cherrie-toast-region");
    if (!r) {
      r = document.createElement("div");
      r.className = "cherrie-toast-region";
      document.body.appendChild(r);
    }
    home(r);
    // 낭독 영역 둘: 알림은 polite, 오류는 assertive
    const lists = {};
    ["status", "alert"].forEach(role => {
      let l = r.querySelector(`[data-role="${role}"]`);
      if (!l) {
        l = document.createElement("div");
        l.className = "cherrie-toast-region__list";
        l.setAttribute("data-role", role);
        l.setAttribute("role", role);
        r.appendChild(l);
      }
      lists[role] = l;
    });
    return lists;
  }

  /* 모달이 열려 있으면 그 바깥은 비활성이라 토스트를 누를 수 없다. 영역을 맨 위 모달 안으로 옮기고, 그 모달이 닫히면 다시 옮긴다 */
  function home(r) {
    const host = Cherrie.modal.top() || document.body;
    if (r.parentNode === host) return;
    host.appendChild(r);
    if (host !== document.body) {
      host.addEventListener("close", function off() {
        host.removeEventListener("close", off);
        if (r.parentNode === host) home(r);
      });
    }
  }

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function show(opts) {
    opts ??= {};
    const tone = ICONS[opts.tone] ? opts.tone : "info";
    const lists = region();
    const list = tone === "danger" ? lists.alert : lists.status;
    const duration = opts.duration != null ? opts.duration : (tone === "danger" ? 0 : 5000);

    const t = el("div", `cherrie-toast cherrie-toast--${tone}`);
    t.insertAdjacentHTML("beforeend", mark(ICONS[tone]));
    const body = el("div", "cherrie-toast__body");
    if (opts.title) body.appendChild(el("div", "cherrie-toast__title", opts.title));
    if (opts.text) body.appendChild(el("div", "cherrie-toast__text", opts.text));
    let closed = false, timer = null, left = duration, started = 0;

    function dismiss() {
      if (closed) return;
      closed = true;
      clearTimeout(timer);
      Cherrie.motion.leave(t, () => { t.remove(); });
    }
    if (opts.action && opts.action.label) {
      const a = el("button", "cherrie-toast__action", opts.action.label);
      a.type = "button";
      a.addEventListener("click", () => {
        if (typeof opts.action.onClick === "function") opts.action.onClick();
        dismiss();
      });
      body.appendChild(a);
    }
    t.appendChild(body);
    const x = el("button", "cherrie-toast__close");
    x.type = "button";
    x.setAttribute("aria-label", "닫기");
    x.insertAdjacentHTML("beforeend", mark(CLOSE));
    x.addEventListener("click", dismiss);
    t.appendChild(x);

    function start() {
      if (!duration || closed) return;
      started = Date.now();
      clearTimeout(timer);
      timer = setTimeout(dismiss, left);
    }
    function pause() {
      if (!duration || closed) return;
      clearTimeout(timer);
      left = Math.max(1000, left - (Date.now() - started));
    }
    t.addEventListener("mouseenter", pause);
    t.addEventListener("mouseleave", start);
    t.addEventListener("focusin", pause);
    t.addEventListener("focusout", e => { if (!t.contains(e.relatedTarget)) start(); });

    list.appendChild(t);
    start();
    return { el: t, close: dismiss };
  }

  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-cherrie-toast]");
    if (!b) return;
    let opts;
    try { opts = JSON.parse(b.getAttribute("data-cherrie-toast")); } catch (err) { return; }
    show(opts);
  });

  Cherrie.toast = { show };
})();
