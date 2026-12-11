/* 이슈 상세 서랍의 내용. issues.html·calendar.html 이 쓴다.
   데이터는 바꾸지 않는다. 바뀐 값으로 새 이슈 객체를 만들어(next) 돌려준다. */
(() => {
  function A() { return window.App; }
  function esc(s) { return A().esc(s); }

  function section(id, title, count, body, desc) {
    return `<section class="cherrie-section cherrie-section--divided" aria-labelledby="${id}"><div class="cherrie-section__header"><div class="cherrie-section__heading"><div class="cherrie-section__titleline"><h3 class="cherrie-section__title" id="${id}">${title}</h3>${count != null ? `<span class="cherrie-section__count" data-count-of="${id}">${count}</span>` : ""}</div>${desc ? `<p class="cherrie-section__desc">${desc}</p>` : ""}</div></div>${body}</section>`;
  }

  function check(label, checked, idx) {
    return `<label class="cherrie-check"><input type="checkbox" data-subtask="${idx}"${checked ? " checked" : ""}><span class="cherrie-check__box"><svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg></span><span>${esc(label)}</span></label>`;
  }

  function progress(iss) {
    const n = iss.subtasks.length, d = iss.subtasks.filter(s => s.done).length, v = n ? d / n : 0;
    return `<div class="cherrie-progress-field"><div class="cherrie-progress-field__head"><span class="cherrie-progress-field__label" id="d-sub-l">${n}개 중 ${d}개 끝냄</span><span class="cherrie-progress-field__value">${Cherrie.format.percent(v)}</span></div><div class="cherrie-progress${v === 1 ? " cherrie-progress--success" : ""}" role="progressbar" aria-labelledby="d-sub-l" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(v * 100)}" style="--_v:${v.toFixed(3)}"><div class="cherrie-progress__bar"></div></div></div>`;
  }

  function comments(iss, data) {
    if (!iss.comments.length) return '<p class="cherrie-text cherrie-text--muted" id="d-no-comment">아직 댓글이 없습니다.</p>';
    return `<ul class="app-comments">${iss.comments.map(c => {
  const m = A().member(data, c.who);
  return `<li class="app-comment">${A().avatar(m, "sm", true)}<div class="cherrie-stack cherrie-stack--tight"><div class="app-comment__head"><span class="cherrie-text cherrie-text--strong">${esc(m ? m.name : "알 수 없는 사람")}</span><time class="cherrie-text cherrie-text--sm cherrie-text--muted" datetime="${new Date(c.at).toISOString()}">${Cherrie.format.date(c.at)}</time></div><p class="cherrie-text">${esc(c.text)}</p></div></li>`;
}).join("")}</ul>`;
  }

  function options(data, iss) {
    return data.members.map(m => {
      const meta = m.me ? "나" : m.role === "게스트" ? "게스트" : m.place !== "서울" ? m.place : "";
      return `<option value="${m.id}"${meta ? ` data-meta="${esc(meta)}"` : ""}${iss.assignee === m.id ? " selected" : ""}>${esc(m.name)}</option>`;
    }).join("");
  }

  function render(iss, data) {
    const C = window.SampleCatalog, today = data.today, p = A().project(data, iss.project), reporter = A().member(data, iss.reporter);
    const st = A().dueState(iss, today);
    const overdueDays = st === "overdue" ? Math.round((Date.parse(today) - Date.parse(iss.due)) / 86400000) : 0;
    return `<div class="app-detail"><div class="cherrie-stack cherrie-stack--item"><h3 class="cherrie-heading cherrie-heading--2" id="d-title">${esc(iss.title)}</h3><p class="cherrie-text cherrie-text--sm cherrie-text--muted">${esc(p.name)} · ${esc(reporter ? reporter.name : "알 수 없는 사람")} 님이 ${Cherrie.format.date(iss.created, "full")}에 만듦</p><div class="cherrie-cluster cherrie-cluster--item">${A().badge(iss.status)}${A().priority(iss.priority)}${A().labels(iss.labels)}</div></div>${overdueDays ? `<div class="cherrie-alert cherrie-alert--warning" role="status"><i class="cherrie-icon" data-icon="warning"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">마감일이 ${overdueDays}일 지났습니다</div><div class="cherrie-alert__text">${iss.assignee ? "마감일을 다시 정하거나 담당자에게 상황을 물어보세요." : "담당자가 없습니다. 먼저 담당자를 정해 주세요."}</div></div></div>` : ""}<div class="app-detail__fields"><div class="cherrie-field"><label class="cherrie-field__label" for="d-status">상태</label><div class="cherrie-select-wrap" data-cherrie="select"><select class="cherrie-select" id="d-status">${C.STATUS_ORDER.map(s => `<option${s === iss.status ? " selected" : ""}>${s}</option>`).join("")}</select><i class="cherrie-icon" data-icon="caret-down"></i></div></div><div class="cherrie-field"><label class="cherrie-field__label" for="d-assignee">담당자</label><div class="cherrie-combobox" data-cherrie="combobox" data-name="assignee" id="d-assignee-root"><div class="cherrie-combobox__control"><input class="cherrie-combobox__input" id="d-assignee" type="text" placeholder="담당자 없음"></div><select class="cherrie-combobox__source" hidden>${options(data, iss)}</select></div></div><div class="cherrie-field cherrie-date-input" data-cherrie="date-input" id="d-due-root" data-name="due"${iss.due ? ` data-value="${iss.due}"` : ""} data-quick="today,tomorrow"><label class="cherrie-field__label" for="d-due">마감일</label><div class="cherrie-input-wrap cherrie-date-input__box" data-cherrie-part="box"><input class="cherrie-input" id="d-due" placeholder="YYYY-MM-DD"></div></div></div>${section("d-desc-t", "설명", null, '<div class="cherrie-prose cherrie-prose--nested" id="d-desc"></div>')}${iss.subtasks.length ? section("d-sub-t", "하위 작업", null, `<div class="cherrie-stack cherrie-stack--block" id="d-subtasks"><div id="d-sub-progress">${progress(iss)}</div><fieldset class="cherrie-choice-group"><legend class="cherrie-sr-only">하위 작업</legend>${iss.subtasks.map((s, i) => check(s.title, s.done, i)).join("")}</fieldset></div>`) : ""}${section("d-com-t", "댓글", iss.comments.length, `<div class="cherrie-stack cherrie-stack--group"><div id="d-comments">${comments(iss, data)}</div><form class="cherrie-stack cherrie-stack--item" id="d-comment-form" novalidate><div class="cherrie-field"><label class="cherrie-field__label" for="d-comment">댓글 남기기</label><textarea class="cherrie-input" id="d-comment" rows="3" maxlength="1000" aria-describedby="d-comment-help"></textarea><div class="cherrie-field__help" id="d-comment-help">팀원 모두가 봅니다.</div></div><div class="cherrie-cluster cherrie-cluster--end"><button type="submit" class="cherrie-btn cherrie-btn--secondary">댓글 남기기</button></div></form></div>`)}${section("d-log-t", "활동 기록", iss.events.length, `<div id="d-log">${A().timeline(iss.events, data)}</div>`)}</div>`;
  }

  /* 서랍 안에서 다시 그리지 않고 바꿔 끼우는 부분 */
  function refreshParts(iss, data) {
    const log = document.getElementById("d-log"); if (log) log.innerHTML = A().timeline(iss.events, data);
    const cnt = document.querySelector('[data-count-of="d-log-t"]'); if (cnt) cnt.textContent = iss.events.length;
    const pr = document.getElementById("d-sub-progress"); if (pr) pr.innerHTML = progress(iss);
    const com = document.getElementById("d-comments"); if (com) com.innerHTML = comments(iss, data);
    const cc = document.querySelector('[data-count-of="d-com-t"]'); if (cc) cc.textContent = iss.comments.length;
  }

  function renderDescription(iss) {
    const src = iss.desc != null ? (iss.desc || "_설명이 없습니다._")
      : window.SampleCatalog.DESCRIPTIONS[iss.kind].replace(/\{title\}/g, iss.title).replace(/\{a\}/g, iss.area);
    Cherrie.markdown.render("d-desc", src);
  }

  /* 바뀐 값 + 활동 기록 한 줄을 더한 새 이슈 */
  function next(iss, now, who, change, text, status) {
    const ev = { at: now, who, type: "edit", text, status: status || null };
    return Object.assign({}, iss, change, { events: [ev].concat(iss.events), updated: now });
  }

  /* 서랍 배선. 쪽마다 #detail 서랍 하나를 두고, 바뀐 이슈는 store.set 으로 돌려준다.
     바꾸면 알림(Toast)에 「되돌리기」가 붙는다.
     host(shared/detail-host.js)를 주면 1024px 이상에서는 앱 틀 상세 칸에, 그보다 좁으면 서랍에 연다. */
  function controller(data, store, host) {
    let current = null;
    const body = document.getElementById("detail-body");
    const me = data.me.id;

    function isOpen() { return host ? host.isOpen() : document.getElementById("detail").open; }
    function close() { if (host) host.close(); else Cherrie.get("detail").close(); }
    function open(key, opener) {
      const iss = store.get(key);
      if (!iss) return false;
      current = key;
      if (host) host.titleText(iss.key); else document.getElementById("detail-title").textContent = iss.key;
      body.innerHTML = render(iss, data);
      renderDescription(iss);
      if (host) host.open(key, opener);
      else if (!document.getElementById("detail").open) Cherrie.get("detail").open();
      return true;
    }

    function apply(change, text, status, toast) {
      const before = store.get(current);
      const after = next(before, data.NOW, me, change, text, status);
      store.set(after);
      refreshParts(after, data);
      if (!toast) return;
      Cherrie.get("toast-region").show({ tone: "success", title: toast, action: { label: "되돌리기", onClick() {
        store.set(before);
        if (current === before.key && isOpen()) open(before.key);
        Cherrie.get("toast-region").show({ tone: "info", title: `${before.key} 바꾼 것을 되돌렸습니다` });
      } } });
    }

    body.addEventListener("change", e => {
      const t = e.target;
      if (t.id === "d-status") {
        apply({ status: t.value }, `「${t.value}」 상태로 바꿨습니다`, t.value, `${current} 상태를 「${t.value}」${A().ro(t.value)} 바꿨습니다`);
      }
      if (t.hasAttribute("data-subtask")) {
        const idx = +t.getAttribute("data-subtask"), iss = store.get(current);
        const subs = iss.subtasks.map((s, i) => i === idx ? Object.assign({}, s, { done: t.checked }) : s);
        apply({ subtasks: subs }, `하위 작업 「${iss.subtasks[idx].title}」 ${t.checked ? "끝냄" : "끝내지 않음"}`);
      }
    });
    body.addEventListener("cherrie-combobox:select", e => {
      const id = e.detail.value || null, iss = store.get(current);
      if (id === iss.assignee) return;
      const m = A().member(data, id);
      apply({ assignee: id }, m ? `담당자를 ${m.name} 님으로 정했습니다` : "담당자를 비웠습니다", null, current + (m ? ` 담당자를 ${m.name} 님으로 정했습니다` : " 담당자를 비웠습니다"));
    });
    body.addEventListener("cherrie-date-input:change", e => {
      const v = e.detail.value || null, iss = store.get(current);
      if (v === iss.due) return;
      apply({ due: v }, v ? `마감일을 ${v}${A().ro(v)} 정했습니다` : "마감일을 지웠습니다", null, current + (v ? ` 마감일을 ${A().dayLabel(v)}${A().ro(A().dayLabel(v))} 바꿨습니다` : " 마감일을 지웠습니다"));
    });
    body.addEventListener("submit", e => {
      if (e.target.id !== "d-comment-form") return;
      e.preventDefault();
      const ta = document.getElementById("d-comment");
      const field = ta.closest(".cherrie-field");
      let err = field.querySelector(".cherrie-field__error");
      if (!ta.value.trim()) {
        if (!err) {
          err = document.createElement("div"); err.className = "cherrie-field__error"; err.id = "d-comment-err";
          err.innerHTML = '<i class="cherrie-icon" data-icon="warning-circle"></i><span>댓글 내용을 입력해 주세요.</span>';
          field.appendChild(err);
        }
        err.hidden = false;
        ta.setAttribute("aria-invalid", "true"); ta.setAttribute("aria-describedby", "d-comment-help d-comment-err");
        ta.focus();
        return;
      }
      if (err) err.hidden = true;
      ta.removeAttribute("aria-invalid");
      const iss = store.get(current);
      apply({ comments: iss.comments.concat([{ who: me, at: data.NOW, text: ta.value.trim() }]) }, "댓글을 남겼습니다", null, `${current}에 댓글을 남겼습니다`);
      ta.value = "";
    });

    return { open, close, isOpen, current() { return current; } };
  }

  window.IssueDetail = { render, refreshParts, renderDescription, next, controller };
})();
