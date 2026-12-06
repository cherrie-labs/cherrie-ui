/* Chat · Composer · ChatPanel — 대화 목록, 쓰고 보내는 칸, 떠 있는 대화창.
   마크업:
   <div class="ui-chat" data-ui="chat" role="log" aria-live="polite" aria-label="대화"> … .ui-chat__msg … </div>
   <form class="ui-composer" data-ui="composer"><textarea class="ui-composer__input" rows="1" aria-label="메시지"></textarea>
     <div class="ui-composer__bar"> … <button class="ui-btn ui-btn--primary ui-btn--sm ui-btn--icon ui-composer__send" type="submit" aria-label="보내기">…</button>
     <button class="ui-btn ui-btn--secondary ui-btn--sm ui-composer__stop" type="button">멈추기</button></div></form>
   <button class="ui-chat-launcher" data-ui="chat-launcher" aria-controls="ask" aria-expanded="false">…</button>
   <section class="ui-chat-panel" id="ask" data-ui="chat-panel" role="dialog" aria-modal="false" aria-labelledby="…" hidden> … </section>
   이벤트: ui-composer:send {text}(취소하면 칸을 비우지 않는다) · ui-composer:stop · ui-chat:retry {message} · ui-chat:cite {cite} · ui-chat:copy {text} */
(() => {
  const NEAR = 48; // 바닥에서 이만큼 안이면 「바닥을 보고 있다」

  /* ── 대화 목록 ── */
  function atBottom(list) { return list.scrollHeight - list.scrollTop - list.clientHeight < NEAR; }

  function jumpButton(list) {
    let b = list.querySelector(".ui-chat__jump");
    if (b) return b;
    b = document.createElement("button");
    b.type = "button";
    b.className = "ui-btn ui-btn--secondary ui-btn--sm ui-chat__jump";
    b.hidden = true;
    b.appendChild(Armatura.icon("arrow-down"));
    b.appendChild(document.createTextNode("새 메시지"));
    list.appendChild(b);
    return b;
  }

  function scrollToEnd(idOrEl, smooth) {
    const list = Armatura.byId(idOrEl);
    if (!list) return;
    list.scrollTo({ top: list.scrollHeight, behavior: smooth === false || Armatura.motion.reduced() ? "auto" : "smooth" });
    const j = list.querySelector(".ui-chat__jump");
    if (j) j.hidden = true;
  }

  Armatura.register("chat", list => {
    let pinned = true;
    const jump = jumpButton(list);
    function onScroll() { pinned = atBottom(list); if (pinned) jump.hidden = true; }
    function onClick(e) {
      const t = e.target.closest && e.target.closest("button, a");
      if (!t || !list.contains(t)) return;
      const msg = t.closest(".ui-chat__msg");
      if (t === jump) { scrollToEnd(list); return; }
      if (t.classList.contains("ui-chat__retry")) {
        list.dispatchEvent(new CustomEvent("ui-chat:retry", { bubbles: true, detail: { message: msg } }));
      } else if (t.classList.contains("ui-chat__cite")) {
        list.dispatchEvent(new CustomEvent("ui-chat:cite", { bubbles: true, detail: { cite: t.getAttribute("data-cite"), message: msg } }));
      } else if (t.hasAttribute("data-chat-copy") && msg) {
        const text = (msg.querySelector(".ui-chat__text") || msg).innerText;
        copy(text).then(() => { flash(t); }, () => {});
        list.dispatchEvent(new CustomEvent("ui-chat:copy", { bubbles: true, detail: { text: text, message: msg } }));
      }
    }
    // 새 메시지가 들어오면: 바닥을 보고 있었으면 따라 내려가고, 위를 보고 있었으면 「새 메시지」 단추만 띄운다
    const mo = new MutationObserver(records => {
      const added = records.some(r => {
        return Array.prototype.some.call(r.addedNodes, (n) => { return n.nodeType === 1 && n !== jump; }) || r.type === "characterData";
      });
      if (!added) return;
      if (jump.nextSibling) list.appendChild(jump); // 단추는 늘 맨 끝(sticky)
      if (pinned) scrollToEnd(list, false); else jump.hidden = false;
    });
    mo.observe(list, { childList: true, subtree: true, characterData: true });
    list.addEventListener("scroll", onScroll, { passive: true });
    list.addEventListener("click", onClick);
    scrollToEnd(list, false);
    return function cleanup() { mo.disconnect(); list.removeEventListener("scroll", onScroll); list.removeEventListener("click", onClick); };
  });

  function copy(text) {
    if (!(navigator.clipboard && navigator.clipboard.writeText)) return Promise.reject(new Error("no clipboard"));
    return navigator.clipboard.writeText(text);
  }
  function flash(btn) {
    const label = btn.getAttribute("aria-label") || "";
    btn.setAttribute("aria-label", "복사했습니다");
    btn.replaceChildren(Armatura.icon("check"));
    setTimeout(() => { btn.setAttribute("aria-label", label); btn.replaceChildren(Armatura.icon("copy")); }, 1500);
  }

  /* 메시지 한 건을 만든다. 글은 textContent 로 넣는다(서식이 필요하면 소비자가 만든 노드를 append 에 바로 넘긴다).
     m: { mine, author, avatar(img 주소), time, text, status: "sending"|"failed", cites: [{id, label, kind}] } */
  function message(m) {
    const el = document.createElement("div");
    el.className = "ui-chat__msg" + (m.mine ? " ui-chat__msg--mine" : "");
    if (!m.mine) {
      const av = document.createElement("div");
      av.className = "ui-chat__avatar";
      if (m.avatar) { const img = document.createElement("img"); img.src = m.avatar; img.alt = ""; av.appendChild(img); }
      else { const a = document.createElement("span"); a.className = "ui-avatar ui-avatar--sm"; a.textContent = (m.author || "?").slice(0, 1); av.appendChild(a); }
      el.appendChild(av);
      const head = document.createElement("div");
      head.className = "ui-chat__head";
      head.innerHTML = '<span class="ui-chat__author"></span><time class="ui-chat__time"></time>';
      head.firstChild.textContent = m.author || "";
      head.lastChild.textContent = m.time || "";
      el.appendChild(head);
    }
    const text = document.createElement("div");
    text.className = "ui-chat__text";
    text.textContent = m.text || "";
    el.appendChild(text);
    if (m.cites && m.cites.length) {
      const cs = document.createElement("div");
      cs.className = "ui-chat__cites";
      m.cites.forEach(c => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "ui-chat__cite"; b.setAttribute("data-cite", c.id);
        if (c.kind) { const k = document.createElement("b"); k.textContent = c.kind; b.appendChild(k); }
        const s = document.createElement("span"); s.textContent = c.label; b.appendChild(s);
        cs.appendChild(b);
      });
      el.appendChild(cs);
    }
    const foot = document.createElement("div");
    foot.className = "ui-chat__foot";
    if (m.mine && m.time) { const t = document.createElement("time"); t.className = "ui-chat__time"; t.textContent = m.time; foot.appendChild(t); }
    el.appendChild(foot);
    setStatus(el, m.status || null);
    return el;
  }

  function append(idOrEl, m) {
    const list = Armatura.byId(idOrEl);
    if (!list) return null;
    const node = m && m.nodeType === 1 ? m : message(m || {});
    const jump = list.querySelector(".ui-chat__jump");
    list.insertBefore(node, jump || null);
    return node;
  }

  /* 상태: "sending"(보내는 중…) · "failed"(보내지 못했다 + 다시 보내기) · null(지운다) */
  function setStatus(msg, state) {
    const foot = msg.querySelector(".ui-chat__foot");
    if (!foot) return;
    const old = foot.querySelector(".ui-chat__status");
    if (old) old.remove();
    msg.removeAttribute("data-status");
    if (!state) return;
    msg.setAttribute("data-status", state);
    const s = document.createElement("span");
    if (state === "sending") { s.className = "ui-chat__status"; s.textContent = "보내는 중…"; }
    else {
      s.className = "ui-chat__status ui-chat__status--failed";
      s.setAttribute("role", "alert");
      s.appendChild(Armatura.icon("warning-circle"));
      s.appendChild(document.createTextNode("보내지 못했습니다 · "));
      const r = document.createElement("button"); r.type = "button"; r.className = "ui-chat__retry"; r.textContent = "다시 보내기";
      s.appendChild(r);
    }
    foot.insertBefore(s, foot.firstChild);
  }

  /* 상대가 쓰는 중: 목록 끝에 점 셋을 둔다. on=false 면 지운다 */
  function typing(idOrEl, on, m) {
    const list = Armatura.byId(idOrEl);
    if (!list) return null;
    const cur = list.querySelector(".ui-chat__msg[data-typing]");
    if (!on) { if (cur) cur.remove(); return null; }
    if (cur) return cur;
    const el = message(Object.assign({}, m || {}, { text: "" }));
    el.setAttribute("data-typing", "");
    const t = el.querySelector(".ui-chat__text");
    t.innerHTML = '<span class="ui-chat__typing" role="status" aria-label="답을 쓰는 중"><i></i><i></i><i></i></span>';
    return append(list, el);
  }

  Armatura.chat = { append: append, message: message, setStatus: setStatus, typing: typing, scrollToEnd: scrollToEnd };

  /* ── 쓰고 보내는 칸 ── */
  function autosize(ta) {
    ta.style.height = "auto";
    ta.style.height = ta.scrollHeight + "px";
  }

  Armatura.register("composer", root => {
    const ta = root.querySelector(".ui-composer__input");
    const send = root.querySelector(".ui-composer__send");
    const stop = root.querySelector(".ui-composer__stop");
    if (!ta) return;
    function sync() {
      autosize(ta);
      if (send) send.disabled = !ta.value.trim() || root.getAttribute("aria-disabled") === "true";
    }
    function submit() {
      const text = ta.value.trim();
      if (!text || root.getAttribute("aria-disabled") === "true" || root.getAttribute("data-state") === "streaming") return;
      const ev = new CustomEvent("ui-composer:send", { bubbles: true, cancelable: true, detail: { text: text } });
      if (!root.dispatchEvent(ev)) return; // 소비자가 막으면(예: 검증 실패) 쓴 글을 지우지 않는다
      ta.value = "";
      sync();
    }
    function onKey(e) {
      // 한글 조합 중의 Enter 는 글자를 확정하는 Enter 다 — 보내지 않는다
      if (e.key !== "Enter" || e.shiftKey || e.isComposing || e.keyCode === 229) return;
      e.preventDefault();
      submit();
    }
    function onSubmit(e) { e.preventDefault(); submit(); }
    function onStop() { root.dispatchEvent(new CustomEvent("ui-composer:stop", { bubbles: true })); }
    ta.addEventListener("input", sync);
    ta.addEventListener("keydown", onKey);
    root.addEventListener("submit", onSubmit);
    if (send && root.tagName !== "FORM") send.addEventListener("click", submit);
    if (stop) stop.addEventListener("click", onStop);
    sync();
    return function cleanup() {
      ta.removeEventListener("input", sync); ta.removeEventListener("keydown", onKey); root.removeEventListener("submit", onSubmit);
      if (send) send.removeEventListener("click", submit);
      if (stop) stop.removeEventListener("click", onStop);
    };
  });

  /* 답이 흘러나오는 동안: 보내기 대신 멈추기 단추를 보이고 새 글을 막는다 */
  function setStreaming(idOrEl, on) {
    const root = Armatura.byId(idOrEl);
    if (!root) return;
    if (on) root.setAttribute("data-state", "streaming"); else root.removeAttribute("data-state");
    const send = root.querySelector(".ui-composer__send");
    if (send) send.disabled = on || !root.querySelector(".ui-composer__input").value.trim();
  }
  function setValue(idOrEl, text) {
    const root = Armatura.byId(idOrEl);
    const ta = root && root.querySelector(".ui-composer__input");
    if (!ta) return;
    ta.value = text; ta.dispatchEvent(new Event("input")); ta.focus();
  }
  Armatura.composer = { setStreaming: setStreaming, setValue: setValue };

  /* ── 떠 있는 대화창 ──
     모달이 아니다: 열려 있어도 화면은 그대로 쓸 수 있다. Esc 는 창 안에 포커스가 있을 때만 닫는다. */
  const openers = new WeakMap();

  function open(idOrEl) {
    const panel = Armatura.byId(idOrEl);
    if (!panel || !panel.hidden) return;
    openers.set(panel, document.activeElement);
    panel.removeAttribute("data-state");
    panel.hidden = false;
    launchersFor(panel).forEach((b) => { b.setAttribute("aria-expanded", "true"); });
    const first = panel.querySelector(".ui-composer__input") || panel.querySelector(Armatura.focus.selector);
    if (first) first.focus();
    const list = panel.querySelector(".ui-chat");
    if (list) scrollToEnd(list, false);
    panel.dispatchEvent(new CustomEvent("ui-chat-panel:open", { bubbles: true }));
  }
  function close(idOrEl) {
    const panel = Armatura.byId(idOrEl);
    if (!panel || panel.hidden) return;
    Armatura.motion.leave(panel, () => { panel.hidden = true; });
    const ls = launchersFor(panel);
    ls.forEach((b) => { b.setAttribute("aria-expanded", "false"); });
    const back = openers.get(panel);
    const target = ls[0] || back;
    if (target && target.focus) target.focus();
    panel.dispatchEvent(new CustomEvent("ui-chat-panel:close", { bubbles: true }));
  }
  function toggle(idOrEl) { const p = Armatura.byId(idOrEl); if (p) (p.hidden ? open : close)(p); }
  function launchersFor(panel) {
    return panel.id ? Array.prototype.slice.call(document.querySelectorAll('[aria-controls="' + panel.id + '"].ui-chat-launcher')) : [];
  }

  Armatura.register("chat-panel", panel => {
    function onClick(e) {
      const c = e.target.closest && e.target.closest("[data-ui-close]");
      if (c && panel.contains(c)) close(panel);
      const s = e.target.closest && e.target.closest("[data-chat-suggest]");
      if (s && panel.contains(s)) {
        const comp = panel.querySelector(".ui-composer");
        if (comp) { setValue(comp, s.getAttribute("data-chat-suggest") || s.textContent.trim()); const f = comp.tagName === "FORM" ? comp : null; if (f && f.requestSubmit) f.requestSubmit(); }
      }
    }
    function onKey(e) { if (e.key === "Escape" && !e.defaultPrevented) { e.preventDefault(); close(panel); } }
    panel.addEventListener("click", onClick);
    panel.addEventListener("keydown", onKey);
    return function cleanup() { panel.removeEventListener("click", onClick); panel.removeEventListener("keydown", onKey); };
  });

  Armatura.register("chat-launcher", btn => {
    function onClick() { toggle(btn.getAttribute("aria-controls")); }
    btn.addEventListener("click", onClick);
    return function cleanup() { btn.removeEventListener("click", onClick); };
  });

  Armatura.chatPanel = { open: open, close: close, toggle: toggle };
})();
