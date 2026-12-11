/* Chat 그리기 — 메시지를 짓고(Cherrie.chat.message·append·setStatus·typing) 목록에 넣는다.
   지은 메시지·글·다시 보내기 단추에 data-cherrie-part(message·text·retry)를 달아 동작 쪽이 클래스 없이 찾게 한다.
   따라가기·쓰고 보내기·대화창 여닫기 같은 동작은 chat-actions.js 가 맡는다(헤드리스에서는 코어 chat·composer·chat-panel).
   아래는 세 부품의 마크업과 이벤트다.
   마크업:
   <div class="cherrie-chat" data-cherrie="chat" role="log" aria-live="polite" aria-label="대화"> … .cherrie-chat__msg … </div>
   <form class="cherrie-composer" data-cherrie="composer"><textarea class="cherrie-composer__input" rows="1" aria-label="메시지"></textarea>
     <div class="cherrie-composer__bar"> … <button class="cherrie-btn cherrie-btn--primary cherrie-btn--sm cherrie-btn--icon cherrie-composer__send" type="submit" aria-label="보내기">…</button>
     <button data-cherrie-part="stop" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm cherrie-composer__stop" type="button">멈추기</button></div></form>
   <button class="cherrie-chat-launcher" data-cherrie="chat-launcher" aria-controls="ask" aria-expanded="false">…</button>
   <section class="cherrie-chat-panel" id="ask" data-cherrie="chat-panel" role="dialog" aria-modal="false" aria-labelledby="…" hidden> … </section>
   이벤트: cherrie-composer:send {text}(취소하면 칸을 비우지 않는다) · cherrie-composer:stop · cherrie-chat:retry {message} · cherrie-chat:cite {cite} · cherrie-chat:copy {text} */
(() => {
  /* 메시지 한 건을 만든다. 글은 textContent 로 넣는다(서식이 필요하면 소비자가 만든 노드를 append 에 바로 넘긴다).
     m: { mine, author, avatar(img 주소), time, text, status: "sending"|"failed", cites: [{id, label, kind}] } */
  function message(m) {
    const el = document.createElement("div");
    el.className = "cherrie-chat__msg" + (m.mine ? " cherrie-chat__msg--mine" : "");
    el.setAttribute("data-cherrie-part", "message");
    if (!m.mine) {
      const av = document.createElement("div");
      av.className = "cherrie-chat__avatar";
      if (m.avatar) { const img = document.createElement("img"); img.src = m.avatar; img.alt = ""; av.appendChild(img); }
      else { const a = document.createElement("span"); a.className = "cherrie-avatar cherrie-avatar--sm"; a.textContent = (m.author || "?").slice(0, 1); av.appendChild(a); }
      el.appendChild(av);
      const head = document.createElement("div");
      head.className = "cherrie-chat__head";
      head.innerHTML = '<span class="cherrie-chat__author"></span><time class="cherrie-chat__time"></time>';
      head.firstChild.textContent = m.author || "";
      head.lastChild.textContent = m.time || "";
      el.appendChild(head);
    }
    const text = document.createElement("div");
    text.className = "cherrie-chat__text";
    text.setAttribute("data-cherrie-part", "text");
    text.textContent = m.text || "";
    el.appendChild(text);
    if (m.cites && m.cites.length) {
      const cs = document.createElement("div");
      cs.className = "cherrie-chat__cites";
      m.cites.forEach(c => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "cherrie-chat__cite"; b.setAttribute("data-cite", c.id);
        if (c.kind) { const k = document.createElement("b"); k.textContent = c.kind; b.appendChild(k); }
        const s = document.createElement("span"); s.textContent = c.label; b.appendChild(s);
        cs.appendChild(b);
      });
      el.appendChild(cs);
    }
    const foot = document.createElement("div");
    foot.className = "cherrie-chat__foot";
    if (m.mine && m.time) { const t = document.createElement("time"); t.className = "cherrie-chat__time"; t.textContent = m.time; foot.appendChild(t); }
    el.appendChild(foot);
    setStatus(el, m.status || null);
    return el;
  }

  function append(idOrEl, m) {
    const list = Cherrie.byId(idOrEl);
    if (!list) return null;
    const node = m && m.nodeType === 1 ? m : message(m || {});
    const jump = list.querySelector(".cherrie-chat__jump");
    list.insertBefore(node, jump || null);
    return node;
  }

  /* 상태: "sending"(보내는 중…) · "failed"(보내지 못했다 + 다시 보내기) · null(지운다) */
  function setStatus(msg, state) {
    const foot = msg.querySelector(".cherrie-chat__foot");
    if (!foot) return;
    const old = foot.querySelector(".cherrie-chat__status");
    if (old) old.remove();
    msg.removeAttribute("data-status");
    if (!state) return;
    msg.setAttribute("data-status", state);
    const s = document.createElement("span");
    if (state === "sending") { s.className = "cherrie-chat__status"; s.textContent = "보내는 중…"; }
    else {
      s.className = "cherrie-chat__status cherrie-chat__status--failed";
      s.setAttribute("role", "alert");
      s.appendChild(Cherrie.icon("warning-circle"));
      s.appendChild(document.createTextNode("보내지 못했습니다 · "));
      const r = document.createElement("button"); r.type = "button"; r.className = "cherrie-chat__retry"; r.setAttribute("data-cherrie-part", "retry"); r.textContent = "다시 보내기";
      s.appendChild(r);
    }
    foot.insertBefore(s, foot.firstChild);
  }

  /* 상대가 쓰는 중: 목록 끝에 점 셋을 둔다. on=false 면 지운다 */
  function typing(idOrEl, on, m) {
    const list = Cherrie.byId(idOrEl);
    if (!list) return null;
    const cur = list.querySelector(".cherrie-chat__msg[data-typing]");
    if (!on) { if (cur) cur.remove(); return null; }
    if (cur) return cur;
    const el = message(Object.assign({}, m || {}, { text: "" }));
    el.setAttribute("data-typing", "");
    const t = el.querySelector(".cherrie-chat__text");
    t.innerHTML = '<span class="cherrie-chat__typing" role="status" aria-label="답을 쓰는 중"><i></i><i></i><i></i></span>';
    return append(list, el);
  }

  Cherrie.chat = Object.assign(Cherrie.chat || {}, { append: append, message: message, setStatus: setStatus, typing: typing });
})();
