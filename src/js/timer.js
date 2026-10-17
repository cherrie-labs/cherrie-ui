(function () {
  var instances = new WeakMap();

  function pad(n) { return n < 10 ? "0" + n : String(n); }

  function clock(sec, withHours) {
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return (withHours || h > 0) ? pad(h) + ":" + pad(m) + ":" + pad(s) : pad(m) + ":" + pad(s);
  }

  function emit(el, name, inst) {
    el.dispatchEvent(new CustomEvent("ui-timer:" + name, {
      bubbles: true,
      detail: { state: inst.state, elapsed: inst.elapsed(), remaining: inst.remaining() }
    }));
  }

  function create(el) {
    var mode = el.getAttribute("data-mode") === "stopwatch" ? "stopwatch" : "countdown";
    var total = Math.max(0, Number(el.getAttribute("data-duration")) || 0) * 1000;
    var warnAt = Number(el.getAttribute("data-warn-at"));
    if (!isFinite(warnAt) || el.getAttribute("data-warn-at") === null) warnAt = 60;
    var useHours = total >= 3600000;
    var displays = el.querySelectorAll("[data-timer-display]");
    var toggles = el.querySelectorAll('[data-timer-action="toggle"]');
    var restarts = el.querySelectorAll('[data-timer-action="restart"]');
    var live = document.createElement("span");
    live.className = "ui-sr-only";
    live.setAttribute("role", "status");
    el.appendChild(live);

    var inst = { state: "idle", base: 0, t0: 0, id: null, lastShown: null };

    inst.elapsed = function () {
      return inst.base + (inst.state === "running" ? Date.now() - inst.t0 : 0);
    };
    inst.remaining = function () {
      return mode === "countdown" ? Math.max(0, total - inst.elapsed()) : null;
    };

    function shownSeconds() {
      return mode === "countdown" ? Math.ceil(inst.remaining() / 1000) : Math.floor(inst.elapsed() / 1000);
    }

    function paint() {
      var sec = shownSeconds();
      if (sec === inst.lastShown) return;
      inst.lastShown = sec;
      for (var i = 0; i < displays.length; i++) {
        var d = displays[i];
        d.textContent = d.getAttribute("data-format") === "seconds" ? String(sec) : clock(sec, useHours);
      }
      if (mode === "countdown") {
        var tone = null;
        if (inst.state === "ended") tone = "danger";
        else if (inst.state === "running" && total > warnAt * 1000 && sec <= warnAt) tone = "warning";
        if (tone) el.setAttribute("data-tone", tone); else el.removeAttribute("data-tone");
      }
    }

    function sync() {
      el.setAttribute("data-state", inst.state);
      el.querySelectorAll("[data-timer-when]").forEach(function (n) {
        n.hidden = (n.getAttribute("data-timer-when") || "").split(/\s+/).indexOf(inst.state) < 0;
      });
      for (var i = 0; i < restarts.length; i++) restarts[i].disabled = inst.state === "running";
      for (var j = 0; j < toggles.length; j++) toggles[j].setAttribute("aria-pressed", inst.state === "running" ? "true" : "false");
    }

    function stopLoop() { if (inst.id) { clearInterval(inst.id); inst.id = null; } }

    function tick() {
      paint();
      if (mode === "countdown" && inst.remaining() <= 0) end();
    }

    function end() {
      stopLoop();
      inst.base = total;
      inst.state = "ended";
      inst.lastShown = null;
      paint();
      sync();
      live.textContent = el.getAttribute("data-end-label") || "시간이 끝났습니다";
      emit(el, "end", inst);
    }

    function start() {
      if (inst.state === "running") return;
      if (inst.state === "ended") reset();
      if (mode === "countdown" && total <= 0) return;
      inst.t0 = Date.now();
      inst.state = "running";
      inst.id = setInterval(tick, 250);
      live.textContent = "";
      paint();
      sync();
      emit(el, "start", inst);
    }

    function pause() {
      if (inst.state !== "running") return;
      inst.base = inst.elapsed();
      stopLoop();
      inst.state = "paused";
      sync();
      emit(el, "pause", inst);
    }

    function reset() {
      stopLoop();
      inst.base = 0;
      inst.state = "idle";
      inst.lastShown = null;
      live.textContent = "";
      paint();
      sync();
      emit(el, "reset", inst);
    }

    function toggle() { if (inst.state === "running") pause(); else start(); }

    el.addEventListener("click", function (e) {
      var b = e.target.closest("[data-timer-action]");
      if (!b || !el.contains(b) || b.disabled) return;
      var a = b.getAttribute("data-timer-action");
      if (a === "toggle") toggle();
      else if (a === "reset") reset();
      else if (a === "restart") { reset(); start(); }
    });

    inst.start = start; inst.pause = pause; inst.reset = reset; inst.toggle = toggle;
    instances.set(el, inst);
    paint();
    sync();
    if (el.hasAttribute("data-timer-autostart")) start();
    return function cleanup() { stopLoop(); instances.delete(el); };
  }

  function get(idOrEl) {
    var el = Armatura.byId(idOrEl);
    return el ? instances.get(el) : null;
  }
  function call(name) {
    return function (idOrEl) { var i = get(idOrEl); if (i) i[name](); };
  }

  Armatura.register("timer", create);
  Armatura.timer = {
    start: call("start"), pause: call("pause"), reset: call("reset"), toggle: call("toggle"),
    state: function (idOrEl) {
      var i = get(idOrEl);
      return i ? { state: i.state, elapsed: i.elapsed(), remaining: i.remaining() } : null;
    }
  };
})();
