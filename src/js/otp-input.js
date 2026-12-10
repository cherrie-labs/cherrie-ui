/* OtpInput — 인증번호 칸. 한 칸에 한 자리, 자동 이동, 붙여넣기로 한 번에 채움.
   마크업: <div class="cherrie-otp-input" data-cherrie="otp-input" data-length="6" data-name="code" role="group" aria-labelledby="라벨id"> (칸은 스크립트가 만든다)
   다 채우면 cherrie-otp:complete {value}. 틀리면 Cherrie.otpInput.setError(el, "문장").
   다시 보내기 줄: 안에 [data-otp-timer](남은 시간) 와 [data-otp-resend](단추) 를 두면 data-timer="180"(초)로 시작한다. */
(() => {
  const inst = new WeakMap();
  const kept = new WeakMap(); // 문서에서 빠질 때의 값·오류 문장·남은 시간. 다시 붙으면 이어받는다

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function clockText(sec) { return `${pad(Math.floor(sec / 60))}:${pad(sec % 60)}`; }

  function setup(root) {
    const length = Math.max(1, parseInt(root.getAttribute("data-length") || "6", 10));
    const was = kept.get(root);
    kept.delete(root);
    const name = root.getAttribute("data-name");
    let cellsBox = root.querySelector(".cherrie-otp-input__cells");
    if (!cellsBox) {
      cellsBox = document.createElement("div");
      cellsBox.className = "cherrie-otp-input__cells";
      root.insertBefore(cellsBox, root.firstChild);
    }
    const labelBase = root.getAttribute("data-cell-label") || "인증번호";
    const cells = [];
    for (let i = 0; i < length; i++) {
      const c = document.createElement("input");
      c.type = "text";
      c.className = "cherrie-otp-input__cell";
      c.setAttribute("inputmode", "numeric");
      c.setAttribute("pattern", "[0-9]*");
      c.setAttribute("autocomplete", i === 0 ? "one-time-code" : "off");
      c.setAttribute("aria-label", `${labelBase} ${length}자리 중 ${i + 1}번째`);
      c.setAttribute("enterkeyhint", "done");
      cellsBox.appendChild(c);
      cells.push(c);
    }
    const hidden = document.createElement("input");
    hidden.type = "hidden";
    if (name) hidden.name = name;
    root.appendChild(hidden);

    const field = root.closest(".cherrie-field");
    let errBox = field && field.querySelector(".cherrie-field__error");
    const ownErrBox = !errBox;
    if (!errBox) {
      errBox = document.createElement("div");
      errBox.className = "cherrie-field__error";
      errBox.hidden = true;
      errBox.setAttribute("role", "alert");
      errBox.id = `${root.id || `cherrie-otp-${Math.random().toString(36).slice(2, 7)}`}-err`;
      errBox.appendChild(Cherrie.icon("warning-circle"));
      errBox.appendChild(document.createElement("span"));
    }
    Cherrie.fieldError.place(errBox, field, cellsBox);
    cells.forEach(c => { c.setAttribute("aria-describedby", errBox.id); });

    const timerEl = root.querySelector("[data-otp-timer]");
    const resendBtn = root.querySelector("[data-otp-resend]");
    const hint = root.querySelector("[data-otp-hint]");
    let tick = 0, left = 0;

    function locked() { return root.hasAttribute("data-disabled") || root.hasAttribute("data-readonly"); }
    function applyLock() {
      const dis = root.hasAttribute("data-disabled"), ro = root.hasAttribute("data-readonly");
      cells.forEach(c => { c.disabled = dis; c.readOnly = ro; });
    }
    function value() { return cells.map(c => c.value).join(""); }
    function digits(s) { return String(s).replace(/\D/g, ""); }

    function clearError() {
      if (!root.hasAttribute("data-error")) return;
      root.removeAttribute("data-error");
      cells.forEach(c => { c.removeAttribute("aria-invalid"); });
      errBox.hidden = true;
    }

    function update(fromUser) {
      const v = value();
      hidden.value = v;
      cells.forEach(c => { c.toggleAttribute("data-filled", c.value !== ""); });
      root.dispatchEvent(new CustomEvent("cherrie-otp:change", { bubbles: true, detail: { value: v } }));
      if (fromUser && v.length === length) {
        root.dispatchEvent(new CustomEvent("cherrie-otp:complete", { bubbles: true, detail: { value: v } }));
      }
    }

    /* idx 칸부터 숫자를 채운다. 마지막으로 채운 칸 다음(없으면 마지막 칸)으로 포커스를 옮긴다. */
    function fill(idx, str) {
      const d = digits(str);
      if (!d) return;
      clearError();
      for (let k = 0; k < d.length && idx + k < length; k++) cells[idx + k].value = d.charAt(k);
      const next = Math.min(idx + d.length, length - 1);
      cells[next].focus();
      cells[next].select();
      update(true);
    }

    function onInput(e) {
      const c = e.target, idx = cells.indexOf(c);
      if (idx < 0) return;
      let d = digits(c.value);
      // 이미 숫자가 든 칸에 한 글자를 치면 새로 친 글자만 쓴다.
      if (e.inputType === "insertText" && e.data && digits(e.data)) d = digits(e.data);
      if (!d) { c.value = ""; update(false); return; }
      c.value = "";
      fill(idx, d); // 한 글자든 자동 채움으로 통째로 들어온 여러 글자든 같은 길
    }

    function onKey(e) {
      const c = e.target, idx = cells.indexOf(c);
      if (idx < 0 || locked()) return;
      const k = e.key;
      if (k === "Backspace") {
        e.preventDefault();
        clearError();
        if (c.value) { c.value = ""; update(false); }
        else if (idx > 0) { cells[idx - 1].value = ""; cells[idx - 1].focus(); update(false); }
      } else if (k === "Delete") {
        e.preventDefault(); c.value = ""; update(false);
      } else if (k === "ArrowLeft") { e.preventDefault(); if (idx > 0) cells[idx - 1].focus(); }
      else if (k === "ArrowRight") { e.preventDefault(); if (idx < length - 1) cells[idx + 1].focus(); }
      else if (k === "Home") { e.preventDefault(); cells[0].focus(); }
      else if (k === "End") { e.preventDefault(); cells[length - 1].focus(); }
      else if (k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && !/\d/.test(k)) e.preventDefault(); // 숫자만
    }

    function onPaste(e) {
      const c = e.target, idx = cells.indexOf(c);
      if (idx < 0 || locked()) return;
      e.preventDefault();
      const text = (e.clipboardData || window.clipboardData).getData("text");
      const d = digits(text);
      // 한 번에 전체 자리를 붙여넣으면 어느 칸에서든 처음부터 채운다.
      fill(d.length >= length ? 0 : idx, d);
    }

    function onFocus(e) { e.target.select(); }

    function onResend() {
      if (!resendBtn || resendBtn.disabled) return;
      root.dispatchEvent(new CustomEvent("cherrie-otp:resend", { bubbles: true }));
    }

    function drawTimer() {
      if (timerEl) timerEl.textContent = clockText(left);
      if (resendBtn) resendBtn.disabled = left > 0;
      if (hint) hint.hidden = left > 0 ? false : true;
      root.toggleAttribute("data-expired", left === 0);
    }
    function startTimer(sec) {
      clearInterval(tick);
      left = Math.max(0, Math.floor(sec));
      drawTimer();
      if (left === 0) return;
      tick = setInterval(() => {
        left -= 1;
        drawTimer();
        if (left <= 0) { clearInterval(tick); root.dispatchEvent(new CustomEvent("cherrie-otp:expire", { bubbles: true })); }
      }, 1000);
    }

    cells.forEach(c => {
      c.addEventListener("input", onInput);
      c.addEventListener("keydown", onKey);
      c.addEventListener("paste", onPaste);
      c.addEventListener("focus", onFocus);
    });
    if (resendBtn) resendBtn.addEventListener("click", onResend);
    // 다시 붙은 칸은 떼기 직전의 값·오류 문장·남은 시간을 쓴다. 원문의 data-value·data-invalid·data-timer 로 돌아가지 않는다
    const initVal = was ? was.value : digits(root.getAttribute("data-value") || "");
    for (let j = 0; j < initVal.length && j < length; j++) cells[j].value = initVal.charAt(j);
    if (initVal) update(false);
    applyLock();
    const initErr = was ? was.error : root.getAttribute("data-invalid");
    if (was) root.removeAttribute("data-error");
    if (initErr) {
      root.setAttribute("data-error", "");
      cells.forEach(c => { c.setAttribute("aria-invalid", "true"); });
      errBox.querySelector("span").textContent = initErr;
      errBox.hidden = false;
    }
    if (was) { if (was.ticking && (timerEl || resendBtn)) startTimer(Math.max(0, was.left - Math.floor((Date.now() - was.at) / 1000))); }
    else {
      const t0 = parseInt(root.getAttribute("data-timer") || "0", 10);
      if (t0 > 0 && (timerEl || resendBtn)) startTimer(t0);
    }

    const api = {
      getValue: value,
      setError(msg) {
        root.setAttribute("data-error", "");
        cells.forEach(c => { c.setAttribute("aria-invalid", "true"); });
        errBox.querySelector("span").textContent = msg || "인증번호가 맞지 않습니다. 다시 확인해 주세요.";
        errBox.hidden = false;
        Cherrie.motion.replay(cellsBox, "cherrie-shake");
        cells[0].focus();
      },
      clearError,
      reset() { cells.forEach(c => { c.value = ""; }); clearError(); update(false); cells[0].focus(); },
      focus() { const f = cells.filter(c => !c.value)[0] || cells[length - 1]; f.focus(); },
      startTimer,
      refresh: applyLock
    };
    inst.set(root, api);

    return function cleanup() {
      clearInterval(tick);
      cells.forEach(c => {
        c.removeEventListener("input", onInput);
        c.removeEventListener("keydown", onKey);
        c.removeEventListener("paste", onPaste);
        c.removeEventListener("focus", onFocus);
        c.remove();
      });
      if (resendBtn) resendBtn.removeEventListener("click", onResend);
      hidden.remove();
      if (ownErrBox) errBox.remove();
      inst.delete(root);
      const error = root.hasAttribute("data-error") ? errBox.querySelector("span").textContent : "";
      kept.set(root, { value: value(), error, ticking: !!tick && left > 0, left, at: Date.now() });
    };
  }

  function get(idOrEl) {
    let t = Cherrie.byId(idOrEl);
    if (t && t.closest && !inst.get(t)) t = t.closest(".cherrie-otp-input") || t;
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  Cherrie.register("otp-input", setup);
  Cherrie.otpInput = {
    getValue(el) { const a = get(el); return a ? a.getValue() : ""; },
    setError(el, msg) { const a = get(el); if (a) a.setError(msg); },
    clearError(el) { const a = get(el); if (a) a.clearError(); },
    reset(el) { const a = get(el); if (a) a.reset(); },
    focus(el) { const a = get(el); if (a) a.focus(); },
    startTimer(el, sec) { const a = get(el); if (a) a.startTimer(sec); },
    refresh(el) { const a = get(el); if (a) a.refresh(); }
  };
})();
