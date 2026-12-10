(() => {
  const instances = new WeakMap();
  const kept = new WeakMap(); // 문서에서 빠질 때의 상태·지난 시간. 다시 붙으면 이어받는다

  function pad(n) { return n < 10 ? `0${n}` : String(n); }

  function clock(sec, withHours) {
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return (withHours || h > 0) ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  }

  function emit(el, name, inst) {
    el.dispatchEvent(new CustomEvent(`cherrie-timer:${name}`, {
      bubbles: true,
      detail: { state: inst.state, elapsed: inst.elapsed(), remaining: inst.remaining() }
    }));
  }

  function create(el) {
    const mode = el.getAttribute("data-mode") === "stopwatch" ? "stopwatch" : "countdown";
    const total = Math.max(0, Number(el.getAttribute("data-duration")) || 0) * 1000;
    let warnAt = Number(el.getAttribute("data-warn-at"));
    if (!isFinite(warnAt) || el.getAttribute("data-warn-at") === null) warnAt = 60;
    const useHours = total >= 3600000;
    const displays = el.querySelectorAll("[data-timer-display]");
    const toggles = el.querySelectorAll('[data-timer-action="toggle"]');
    const restarts = el.querySelectorAll('[data-timer-action="restart"]');
    const live = document.createElement("span");
    live.className = "cherrie-sr-only";
    live.setAttribute("role", "status");
    el.appendChild(live);

    const inst = { state: "idle", base: 0, t0: 0, id: null, lastShown: null };

    inst.elapsed = () => inst.base + (inst.state === "running" ? Date.now() - inst.t0 : 0);
    inst.remaining = () => mode === "countdown" ? Math.max(0, total - inst.elapsed()) : null;

    function shownSeconds() {
      return mode === "countdown" ? Math.ceil(inst.remaining() / 1000) : Math.floor(inst.elapsed() / 1000);
    }

    function paint() {
      const sec = shownSeconds();
      if (sec === inst.lastShown) return;
      inst.lastShown = sec;

      for (const d of displays) {
        d.textContent = d.getAttribute("data-format") === "seconds" ? String(sec) : clock(sec, useHours);
      }

      if (mode === "countdown") {
        let tone = null;
        if (inst.state === "ended") tone = "danger";
        else if (inst.state === "running" && total > warnAt * 1000 && sec <= warnAt) tone = "warning";
        if (tone) el.setAttribute("data-tone", tone); else el.removeAttribute("data-tone");
      }
    }

    function sync() {
      el.setAttribute("data-status", inst.state);
      el.querySelectorAll("[data-timer-when]").forEach(n => {
        n.hidden = !(n.getAttribute("data-timer-when") || "").split(/\s+/).includes(inst.state);
      });
      for (let i = 0; i < restarts.length; i++) restarts[i].disabled = inst.state === "running";
      for (let j = 0; j < toggles.length; j++) toggles[j].setAttribute("aria-pressed", inst.state === "running" ? "true" : "false");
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

    function onClick(e) {
      const b = e.target.closest("[data-timer-action]");
      if (!b || !el.contains(b) || b.disabled) return;
      const a = b.getAttribute("data-timer-action");
      if (a === "toggle") toggle();
      else if (a === "reset") reset();
      else if (a === "restart") { reset(); start(); }
    }
    el.addEventListener("click", onClick);

    inst.start = start; inst.pause = pause; inst.reset = reset; inst.toggle = toggle;
    instances.set(el, inst);
    /* 다시 붙은 타이머는 떼기 직전 상태를 잇는다. 돌던 타이머는 떨어져 있던 동안도 시간이 흐른 것으로 센다 */
    const was = kept.get(el);
    kept.delete(el);
    if (was) {
      inst.state = was.state; inst.base = was.base; inst.t0 = was.t0;
      if (inst.state === "running") inst.id = setInterval(tick, 250);
    }
    paint();
    sync();
    if (was) { if (inst.state === "running") tick(); }
    else if (el.hasAttribute("data-timer-autostart")) start();
    // 같은 요소가 문서에 다시 붙으면 setup 이 다시 돈다. 듣개와 알림 칸을 걷어 두 번 붙지 않게 하고 상태는 kept 로 넘긴다
    return function cleanup() {
      stopLoop();
      kept.set(el, { state: inst.state, base: inst.base, t0: inst.t0 });
      instances.delete(el); el.removeEventListener("click", onClick); live.remove();
    };
  }

  function get(idOrEl) {
    const el = Cherrie.byId(idOrEl);
    return el ? instances.get(el) : null;
  }
  function call(name) {
    return idOrEl => { const i = get(idOrEl); if (i) i[name](); };
  }

  Cherrie.register("timer", create);
  Cherrie.timer = {
    start: call("start"), pause: call("pause"), reset: call("reset"), toggle: call("toggle"),
    state(idOrEl) {
      const i = get(idOrEl);
      return i ? { state: i.state, elapsed: i.elapsed(), remaining: i.remaining() } : null;
    }
  };
})();
