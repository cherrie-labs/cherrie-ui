/* Toast — 쌓기, 자동 닫힘, 멈춤, 되돌리기 단추. */
(function () {
  var ICONS = {
    success: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    danger: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    warning: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>'
  };
  var CLOSE = '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>';
  var SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';

  function region() {
    var r = document.querySelector(".ui-toast-region");
    if (!r) {
      r = document.createElement("div");
      r.className = "ui-toast-region";
      document.body.appendChild(r);
    }
    // 낭독 영역 둘: 알림은 polite, 오류는 assertive
    var lists = {};
    ["status", "alert"].forEach(function (role) {
      var l = r.querySelector('[data-role="' + role + '"]');
      if (!l) {
        l = document.createElement("div");
        l.className = "ui-toast-region__list";
        l.setAttribute("data-role", role);
        l.setAttribute("role", role);
        r.appendChild(l);
      }
      lists[role] = l;
    });
    return lists;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function show(opts) {
    opts = opts || {};
    var tone = ICONS[opts.tone] ? opts.tone : "info";
    var lists = region();
    var list = tone === "danger" ? lists.alert : lists.status;
    var duration = opts.duration != null ? opts.duration : (tone === "danger" ? 0 : 5000);

    var t = el("div", "ui-toast ui-toast--" + tone);
    t.insertAdjacentHTML("beforeend", SVG + ICONS[tone] + "</svg>");
    var body = el("div", "ui-toast__body");
    if (opts.title) body.appendChild(el("div", "ui-toast__title", opts.title));
    if (opts.text) body.appendChild(el("div", "ui-toast__text", opts.text));
    var closed = false, timer = null, left = duration, started = 0;

    function dismiss() {
      if (closed) return;
      closed = true;
      clearTimeout(timer);
      Armatura.motion.leave(t, function () { t.remove(); });
    }
    if (opts.action && opts.action.label) {
      var a = el("button", "ui-toast__action", opts.action.label);
      a.type = "button";
      a.addEventListener("click", function () {
        if (typeof opts.action.onClick === "function") opts.action.onClick();
        dismiss();
      });
      body.appendChild(a);
    }
    t.appendChild(body);
    var x = el("button", "ui-toast__close");
    x.type = "button";
    x.setAttribute("aria-label", "닫기");
    x.insertAdjacentHTML("beforeend", SVG + CLOSE + "</svg>");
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
    t.addEventListener("focusout", function (e) { if (!t.contains(e.relatedTarget)) start(); });

    list.appendChild(t);
    start();
    return { el: t, close: dismiss };
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-ui-toast]");
    if (!b) return;
    var opts;
    try { opts = JSON.parse(b.getAttribute("data-ui-toast")); } catch (err) { return; }
    show(opts);
  });

  Armatura.toast = { show: show };
})();
