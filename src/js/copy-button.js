/* CopyButton — 단추를 누르면 글자를 클립보드에 넣는다.
   마크업: <span class="cherrie-copy-text"><code class="cherrie-code">--cherrie-border-subtle</code>
             <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--xs cherrie-copy" data-cherrie="copy" data-copy="--cherrie-border-subtle" aria-label="--cherrie-border-subtle 복사"></button></span>
   복사할 글자: data-copy, 없으면 data-copy-target(id) 요소의 글자, 없으면 단추 바로 앞 형제의 글자.
   성공하면 1.5초 동안 체크 아이콘과 「복사했습니다」 말풍선, 실패하면(권한 거절·1초 안에 답 없음) 대상 글자를 선택해 두고 「선택했습니다」 말풍선과
   「복사하지 못했습니다. 선택된 글자를 직접 복사해 주세요.」 낭독으로 알린다(문구는 copy.md 「성공 토스트」·「오류 문장」의 복사 줄).
   어느 쪽이든 cherrie-copy:done(detail.text, detail.ok)이 오른다. */
(() => {
  const SHOW_MS = 1500;
  let live = null;

  function write(text) {
    if (!(navigator.clipboard && navigator.clipboard.writeText)) return Promise.reject(new Error("no clipboard"));
    return Promise.race([
      navigator.clipboard.writeText(text),
      new Promise((_, no) => { setTimeout(() => { no(new Error("timeout")); }, 1000); })
    ]);
  }

  /* 화면 낭독기에 읽히는 알림 한 곳(문서에 하나) */
  function announce(msg) {
    if (!live) {
      live = document.createElement("div");
      live.className = "cherrie-sr-only";
      live.setAttribute("role", "status");
      document.body.appendChild(live);
    }
    live.textContent = "";
    setTimeout(() => { live.textContent = msg; }, 30);
  }

  function targetOf(btn) {
    const id = btn.getAttribute("data-copy-target");
    if (id) return document.getElementById(id);
    const prev = btn.previousElementSibling;
    return prev && !prev.classList.contains("cherrie-copy__bubble") ? prev : null;
  }
  function textOf(btn) {
    const v = btn.getAttribute("data-copy");
    if (v != null) return v;
    const t = targetOf(btn);
    return t ? (t.value != null && t.tagName !== "BUTTON" ? t.value : t.textContent).trim() : "";
  }
  function selectTarget(btn) {
    const t = targetOf(btn);
    if (!t) return;
    if (typeof t.select === "function") { t.select(); return; }
    const r = document.createRange(); r.selectNodeContents(t);
    const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
  }

  Cherrie.register("copy", btn => {
    if (!btn.querySelector(".cherrie-copy__icon")) {
      const ic = document.createElement("span");
      ic.className = "cherrie-copy__icon";
      const a = Cherrie.icon("copy"), b = Cherrie.icon("check");
      if (a) ic.appendChild(a);
      if (b) ic.appendChild(b);
      btn.insertBefore(ic, btn.firstChild);
    }
    if (btn.tagName === "BUTTON" && !btn.hasAttribute("type")) btn.type = "button";
    if (!btn.hasAttribute("aria-label") && !btn.textContent.trim()) {
      const t = textOf(btn);
      btn.setAttribute("aria-label", t && t.length <= 40 ? `${t} 복사` : "복사");
    }
    const bubble = document.createElement("span");
    bubble.className = "cherrie-copy__bubble";
    bubble.setAttribute("aria-hidden", "true");
    btn.insertAdjacentElement("afterend", bubble);

    let timer = 0;
    function flash(msg, ok) {
      clearTimeout(timer);
      btn.toggleAttribute("data-copied", ok);
      bubble.textContent = ok ? "복사했습니다" : "선택했습니다";
      Cherrie.float.to(bubble, btn, "manual");
      try { Cherrie.float.hide(bubble); Cherrie.float.show(bubble); } catch (e) { /* popover 가 없는 브라우저: 말풍선 없이 낭독 알림만 */ }
      announce(msg);
      timer = setTimeout(() => {
        btn.removeAttribute("data-copied");
        try { Cherrie.float.hide(bubble); } catch (e) { /* 이미 닫힘 */ }
      }, ok ? SHOW_MS : SHOW_MS * 2);
    }
    function onClick() {
      const text = textOf(btn);
      if (!text) return;
      write(text).then(() => {
        flash("복사했습니다.", true);
        btn.dispatchEvent(new CustomEvent("cherrie-copy:done", { bubbles: true, detail: { text, ok: true } }));
      }, () => {
        selectTarget(btn);
        flash("복사하지 못했습니다. 선택된 글자를 직접 복사해 주세요.", false);
        btn.dispatchEvent(new CustomEvent("cherrie-copy:done", { bubbles: true, detail: { text, ok: false } }));
      });
    }
    btn.addEventListener("click", onClick);
    return function cleanup() { clearTimeout(timer); btn.removeEventListener("click", onClick); bubble.remove(); };
  });

  Cherrie.copy = { write, text: textOf };
})();
