/* InlineConfirm — 그 자리 확인. 단추를 누르면 같은 자리가 확인 상자로 바뀐다.
   마크업: <div class="cherrie-inline-confirm" data-cherrie="inline-confirm">
     <button class="cherrie-btn …" data-confirm-start>연결 해제</button>
     <div class="cherrie-inline-confirm__box" role="group" aria-label="연결 해제 확인" hidden>
       <p class="cherrie-inline-confirm__text">…결과 한 문장…</p>
       <div class="cherrie-inline-confirm__actions"><button class="cherrie-btn cherrie-btn--danger cherrie-btn--sm" data-confirm-ok data-busy-label="해제하는 중…">연결 해제</button>
         <button class="cherrie-btn cherrie-btn--text cherrie-btn--sm" data-confirm-cancel>취소</button></div></div></div>
   상태: idle → confirm → busy → (성공) idle · (실패) confirm + 오류 문장.
   확인을 누르면 cherrie-inline-confirm:confirm 이 난다. detail.done() 으로 끝내고, detail.fail("문장") 으로 실패를 알린다. */
(() => {
  function parts(root) {
    return {
      start: root.querySelector("[data-confirm-start]"),
      box: root.querySelector(".cherrie-inline-confirm__box"),
      ok: root.querySelector("[data-confirm-ok]"),
      cancel: root.querySelector("[data-confirm-cancel]")
    };
  }

  function errorBox(box) {
    let e = box.querySelector(".cherrie-inline-confirm__error");
    if (e) return e;
    e = document.createElement("p");
    e.className = "cherrie-inline-confirm__error"; e.setAttribute("role", "alert"); e.hidden = true;
    e.appendChild(Cherrie.icon("warning-circle"));
    e.appendChild(document.createElement("span"));
    const acts = box.querySelector(".cherrie-inline-confirm__actions");
    box.insertBefore(e, acts);
    return e;
  }

  function setState(root, state, message) {
    const p = parts(root);
    if (!p.box) return;
    root.setAttribute("data-status", state);
    const err = errorBox(p.box);
    if (state === "idle") {
      p.box.hidden = true; err.hidden = true;
      if (p.start) { p.start.hidden = false; p.start.focus(); }
    } else {
      if (p.start) p.start.hidden = true;
      p.box.hidden = false;
    }
    const busy = state === "busy";
    [p.ok, p.cancel].forEach((b) => { if (b) b.disabled = busy; });
    if (p.ok) {
      if (!p.ok.hasAttribute("data-idle-label")) p.ok.setAttribute("data-idle-label", p.ok.textContent.trim());
      p.ok.textContent = busy ? (p.ok.getAttribute("data-busy-label") || p.ok.getAttribute("data-idle-label")) : p.ok.getAttribute("data-idle-label");
      p.ok.setAttribute("aria-busy", busy ? "true" : "false");
    }
    if (state === "confirm") {
      if (message) { err.lastChild.textContent = message; err.hidden = false; } else err.hidden = true;
      // 처음 포커스는 취소 — 되돌릴 수 없는 쪽을 실수로 바로 누르지 않게
      if (!message && p.cancel) p.cancel.focus(); else if (p.ok) p.ok.focus();
    }
  }

  Cherrie.register("inline-confirm", root => {
    function onClick(e) {
      const t = e.target.closest && e.target.closest("[data-confirm-start],[data-confirm-ok],[data-confirm-cancel]");
      if (!t || !root.contains(t) || t.disabled) return;
      if (t.hasAttribute("data-confirm-start")) setState(root, "confirm");
      else if (t.hasAttribute("data-confirm-cancel")) setState(root, "idle");
      else {
        setState(root, "busy");
        let settled = false;
        const ev = new CustomEvent("cherrie-inline-confirm:confirm", { bubbles: true, cancelable: true, detail: {
          done: () => { if (!settled) { settled = true; setState(root, "idle"); } },
          fail(msg) { if (!settled) { settled = true; setState(root, "confirm", msg || "하지 못했습니다. 잠시 뒤 다시 시도해 주세요."); } }
        } });
        // 아무도 받지 않으면(소비자가 없음) 바로 끝낸다
        if (root.dispatchEvent(ev) && !root.hasAttribute("data-async")) ev.detail.done();
      }
    }
    function onKey(e) {
      if (e.key === "Escape" && root.getAttribute("data-status") === "confirm") { e.preventDefault(); setState(root, "idle"); }
    }
    root.setAttribute("data-status", "idle");
    root.addEventListener("click", onClick);
    root.addEventListener("keydown", onKey);
    return function cleanup() { root.removeEventListener("click", onClick); root.removeEventListener("keydown", onKey); };
  });

  Cherrie.inlineConfirm = {
    open(el) { el = Cherrie.byId(el); if (el) setState(el, "confirm"); },
    close(el) { el = Cherrie.byId(el); if (el) setState(el, "idle"); }
  };
})();
