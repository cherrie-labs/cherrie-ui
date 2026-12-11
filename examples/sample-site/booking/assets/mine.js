/* 내 예약. 다가오는·지난·취소한 예약을 탭으로 나누고, 시간 바꾸기·취소·후기 쓰기를 대화상자로 한다.
   주소: mine.html?tab=past|cancelled  &act=change&rid=JR-48213(&time=16:30 틀린 시각 제출)  &act=cancel&rid=JR-48452  &act=review */
App.boot((data, view) => {
  const H = BookingData.helpers, esc = App.esc, P = App.params;
  const list = data.mine.map(m => Object.assign({}, m));
  const reviews = [];
  const TABS = [["upcoming", "다가오는 예약"], ["past", "지난 예약"], ["cancelled", "취소한 예약"]];
  let current = TABS.some(t => t[0] === P.get("tab")) ? P.get("tab") : "upcoming";

  function of(state) {
    return list.filter(m => m.state === state).sort((a, b) => {
      const k = (a.date + a.time).localeCompare(b.date + b.time);
      return state === "upcoming" ? k : -k;
    });
  }
  function overlapsOf(m) {
    return m.state !== "upcoming" ? [] : list.filter(b => b !== m && b.state === "upcoming" && H.overlap(m.slot, b.slot));
  }

  view.innerHTML =
    `<div class="cherrie-stack cherrie-stack--section"><div class="cherrie-heading-group"><h1 class="cherrie-heading cherrie-heading--1">내 예약</h1><p class="cherrie-heading__desc" id="desc"></p></div><div class="cherrie-tabs" data-cherrie="tabs" id="tabs"><div class="cherrie-tabs__list" role="tablist" aria-label="예약 묶음">${TABS.map(t => `<button type="button" class="cherrie-tabs__tab" role="tab" id="tab-${t[0]}" aria-selected="${t[0] === current}" aria-controls="panel-${t[0]}"${t[0] === current ? "" : ' tabindex="-1"'}>${t[1]} <span class="cherrie-badge cherrie-badge--count" data-count="${t[0]}"></span></button>`).join("")}</div>${TABS.map(t => `<div class="cherrie-tabs__panel" role="tabpanel" id="panel-${t[0]}" aria-labelledby="tab-${t[0]}"${t[0] === current ? "" : " hidden"}></div>`).join("")}</div></div>${dialogs()}`;

  document.getElementById("tabs").addEventListener("cherrie-tabs:change", e => {
    current = e.detail.tab.id.replace("tab-", "");
    const q = new URLSearchParams(location.search); q.set("tab", current); q.delete("act"); q.delete("rid"); q.delete("time");
    history.replaceState(null, "", `${location.pathname}?${q.toString()}`);
  });

  function render() {
    TABS.forEach(t => {
      const n = of(t[0]).length;
      const c = view.querySelector(`[data-count="${t[0]}"]`);
      c.textContent = n; c.hidden = !n; c.setAttribute("aria-label", `${n}건`);
    });
    const up = of("upcoming");
    // 날짜·시각은 <time>으로 한 덩어리다(「12- / 05(토)」로 갈리지 않는다)
    document.getElementById("desc").innerHTML = up.length
      ? `다가오는 예약 ${up.length}건, 가장 가까운 예약은 ${App.dayWord(up[0].date, data.TODAY)} <time datetime="${up[0].date}T${up[0].time}">${App.when(up[0].date, up[0].time)}</time>입니다.`
      : "다가오는 예약이 없습니다.";
    document.getElementById("panel-upcoming").innerHTML = upcomingPanel(up);
    document.getElementById("panel-past").innerHTML = pastPanel(of("past"));
    document.getElementById("panel-cancelled").innerHTML = cancelledPanel(of("cancelled"));
    App.keepScenario(view);
  }

  function item(m, extra, actions) {
    const l = m.item;
    return `<article class="cherrie-card" aria-labelledby="h-${m.rid}"><div class="app-booking">${App.photo(l.photo, l.name, "1-1")}<div class="cherrie-stack cherrie-stack--item"><h3 class="cherrie-card__title" id="h-${m.rid}"><a class="cherrie-link" href="detail.html?id=${l.id}&date=${m.date}">${esc(l.name)}</a></h3><p class="cherrie-text cherrie-text--tabular cherrie-text--meta"><span>${App.day(m.slot.date)}</span><span>${App.hours(m.slot)}</span><span>${m.people}명</span></p><p class="cherrie-text cherrie-text--sm cherrie-text--muted cherrie-text--meta"><span>${esc(l.place)}</span><span>예약 번호 ${m.rid}</span></p></div><div class="app-booking__aside">${extra ? `<div class="cherrie-cluster cherrie-cluster--item">${extra}</div>` : ""}<p class="cherrie-text cherrie-text--strong cherrie-text--tabular">${App.won(m.amount.total)}</p>${actions ? `<div class="cherrie-cluster cherrie-cluster--16">${actions}</div>` : ""}</div></div></article>`;
  }

  function upcomingPanel(up) {
    if (!up.length) return `<div class="app-step">${App.emptyState({ icon: "calendar-blank", title: "다가오는 예약이 없습니다", text: "공방 수업이나 작업실 시간을 예약하면 여기에 모입니다.",
  action: '<a class="cherrie-btn cherrie-btn--primary" href="index.html">수업 찾기</a>' })}</div>`;
    const pairs = [];
    up.forEach(m => { overlapsOf(m).forEach(b => { if (m.rid < b.rid) pairs.push([m, b]); }); });
    return `<div class="cherrie-stack cherrie-stack--group">${pairs.map(p => `<div class="cherrie-alert cherrie-alert--warning" role="status"><i class="cherrie-icon" data-icon="warning"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">${App.day(p[0].date)} 예약 두 건의 시간이 겹칩니다</div><div class="cherrie-alert__text">「${esc(p[0].item.name)}」 ${App.hours(p[0].slot)}와 「${esc(p[1].item.name)}」 ${App.hours(p[1].slot)}. 한 건의 시간을 바꾸거나 취소해 주세요.</div></div></div>`).join("")}${up.map(m => {
  const d = H.diffDays(data.TODAY, m.date);
  /* 다가오는 예약은 모두 확정이라 「예약 확정」 배지는 정보가 되지 않는다. 예외(시간 겹침)만 배지로 단다 */
  const badges = `${overlapsOf(m).length ? App.badge("warning", "시간 겹침") : ""}<span class="cherrie-text cherrie-text--sm cherrie-text--muted">${App.dayWord(m.date, data.TODAY)}</span>`;
  const acts = `<button type="button" class="cherrie-btn cherrie-btn--secondary" data-act="change" data-rid="${m.rid}"${m.changed ? " disabled" : ""}>시간 바꾸기</button><button type="button" class="cherrie-btn cherrie-btn--text" data-act="cancel" data-rid="${m.rid}">예약 취소</button>${m.changed ? '<span class="cherrie-text cherrie-text--sm cherrie-text--subtle">시간은 한 번만 바꿀 수 있습니다</span>' : ""}`;
  void d;
  return item(m, badges, acts);
}).join("")}</div>`;
  }

  function pastPanel(past) {
    const body = past.length ? past.map(m => {
      const done = reviews.some(r => r.rid === m.rid);
      return item(m, App.badge("", "이용 완료", false), done ? '<span class="cherrie-text cherrie-text--sm cherrie-text--muted">후기를 남겼습니다</span>' : `<button type="button" class="cherrie-btn cherrie-btn--secondary" data-act="review" data-rid="${m.rid}">후기 쓰기</button>`);
    }).join("") : App.emptyState({ compact: true, icon: "clock", title: "지난 예약이 없습니다", text: "수업을 다녀오면 여기에 남습니다." });
    const waiting = past.filter(m => !reviews.some(r => r.rid === m.rid));
    const rv = reviews.length
      ? `<ul class="cherrie-list cherrie-list--card cherrie-list--divided">${reviews.map(r => `<li><div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">${esc(r.name)}</span><span class="cherrie-list__description">${esc(r.text)}</span></span><span class="cherrie-list__meta">${App.day(data.TODAY)}</span></div></li>`).join("")}</ul>`
      : App.emptyState({ icon: "chat-circle", title: "아직 쓴 후기가 없습니다",
          text: waiting.length ? `지난 예약 ${waiting.length}건에 후기를 남길 수 있습니다. 후기는 공방 진행자에게만 보입니다.` : "수업을 다녀오면 후기를 남길 수 있습니다.",
          action: waiting.length ? `<button type="button" class="cherrie-btn cherrie-btn--primary" data-act="review" data-rid="${waiting[0].rid}">가장 최근 수업 후기 쓰기</button>` : "" });
    return `<div class="cherrie-stack cherrie-stack--section"><div class="cherrie-stack cherrie-stack--group">${body}</div><section class="cherrie-section cherrie-section--divided" aria-labelledby="t-rv"><div class="cherrie-section__header"><div class="cherrie-section__heading"><div class="cherrie-section__titleline"><h2 class="cherrie-section__title" id="t-rv">내가 쓴 후기</h2><span class="cherrie-section__count">${reviews.length}</span></div></div></div>${rv}</section></div>`;
  }

  function cancelledPanel(cs) {
    if (!cs.length) return App.emptyState({ compact: true, icon: "x-circle", title: "취소한 예약이 없습니다", text: "예약을 취소하면 환불 금액과 함께 여기에 남습니다." });
    return `<div class="cherrie-stack cherrie-stack--group">${cs.map(m => {
  const amount = Math.round(m.amount.total * m.refundRate / 10) * 10;
  const tone = m.refundRate === 1 ? "success" : m.refundRate > 0 ? "warning" : "";
  return item(m, App.badge("", "취소됨", false) + App.badge(tone, amount ? `환불 ${App.won(amount)}${m.refundRate < 1 ? `(${Math.round(m.refundRate * 100)}%)` : ""}` : "환불 없음"),
    `<span class="cherrie-text cherrie-text--sm cherrie-text--muted">${App.day(m.cancelledAt)}에 취소${amount ? ", 3~5영업일 안에 결제 수단으로 돌아갑니다" : ""}</span>`);
}).join("")}</div>`;
  }

  /* ── 대화상자 ── */
  function dialogs() {
    return '<dialog class="cherrie-overlay cherrie-overlay--sheet" id="dlg-change" data-cherrie="dialog" data-sheet-form aria-labelledby="dlg-change-t"><form class="cherrie-dialog" id="f-change" novalidate>' +
        '<div class="cherrie-dialog__head"><h2 class="cherrie-dialog__title" id="dlg-change-t">시간 바꾸기</h2><button type="button" class="cherrie-dialog__close" data-cherrie-part="close" aria-label="닫기" data-cherrie-close><i class="cherrie-icon" data-icon="x"></i></button></div>' +
        '<div class="cherrie-dialog__body cherrie-stack cherrie-stack--group" id="change-body"></div>' +
        '<div class="cherrie-dialog__foot"><button type="button" class="cherrie-btn cherrie-btn--secondary" data-cherrie-close>돌아가기</button><button type="submit" class="cherrie-btn cherrie-btn--primary">시간 바꾸기</button></div></form></dialog>' +
      '<dialog class="cherrie-overlay cherrie-overlay--sheet" id="dlg-cancel" data-cherrie="dialog" data-sheet-form role="alertdialog" aria-labelledby="dlg-cancel-t" aria-describedby="cancel-body"><div class="cherrie-dialog">' +
        '<div class="cherrie-dialog__head"><h2 class="cherrie-dialog__title" id="dlg-cancel-t">예약을 취소할까요?</h2><button type="button" class="cherrie-dialog__close" data-cherrie-part="close" aria-label="닫기" data-cherrie-close><i class="cherrie-icon" data-icon="x"></i></button></div>' +
        '<div class="cherrie-dialog__body cherrie-stack cherrie-stack--group" id="cancel-body"></div>' +
        '<div class="cherrie-dialog__foot"><button type="button" class="cherrie-btn cherrie-btn--secondary" data-cherrie-close data-autofocus data-cherrie-part="cancel">돌아가기</button><button type="button" class="cherrie-btn cherrie-btn--danger" id="cancel-go">예약 취소</button></div></div></dialog>' +
      '<dialog class="cherrie-overlay cherrie-overlay--sheet" id="dlg-review" data-cherrie="dialog" data-sheet-form aria-labelledby="dlg-review-t"><form class="cherrie-dialog" id="f-review" data-cherrie="field-validate" novalidate>' +
        '<div class="cherrie-dialog__head"><h2 class="cherrie-dialog__title" id="dlg-review-t">후기 쓰기</h2><button type="button" class="cherrie-dialog__close" data-cherrie-part="close" aria-label="닫기" data-cherrie-close><i class="cherrie-icon" data-icon="x"></i></button></div>' +
        '<div class="cherrie-dialog__body cherrie-stack cherrie-stack--group"><p class="cherrie-text cherrie-text--muted" id="review-for"></p>' +
          '<div class="cherrie-field" data-cherrie-part="field"><label class="cherrie-field__label" for="rv-text">어땠나요?</label>' +
          '<textarea class="cherrie-input" id="rv-text" rows="4" required minlength="10" maxlength="300" aria-describedby="rv-help rv-count" data-error-missing="후기를 입력해 주세요." data-error-invalid="10자 이상 써 주세요."></textarea>' +
          '<div class="cherrie-field__help" id="rv-help">공방 진행자에게만 보입니다. 10자 이상 씁니다.</div><div class="cherrie-field__count" id="rv-count">0 / 300</div></div></div>' +
        '<div class="cherrie-dialog__foot"><button type="button" class="cherrie-btn cherrie-btn--secondary" data-cherrie-close>돌아가기</button><button type="submit" class="cherrie-btn cherrie-btn--primary">후기 남기기</button></div></form></dialog>';
  }

  let active = null;
  function find(rid) { return list.filter(m => m.rid === rid)[0]; }

  /* 시간 바꾸기: 같은 날 열린 시간대가 몇 개뿐이라 자유 입력 시각 칸 대신 시간대를 고르게 한다(틀린 시각을 적을 길을 만들지 않는다).
     지금 시간대와 인원이 안 들어가는 시간대는 꺼 두고 이유를 적는다 */
  function openChange(m) {
    active = m;
    const l = m.item;
    const day = l.slots.filter(s => s.date === m.date);
    const ok = day.filter(s => s.time !== m.time && s.left >= m.people).map(s => s.time);
    document.getElementById("change-body").innerHTML =
      `<dl class="cherrie-metadata cherrie-metadata--horizontal">${App.metaItem("수업", esc(l.name))}${App.metaItem("지금 예약", `${App.span(m.slot)}, ${m.people}명`)}</dl>${ok.length
  ? `<fieldset class="cherrie-choice-group" id="ch-time" aria-describedby="ch-help"><legend>${App.day(m.date)}의 다른 시간대</legend>${day.map(s => {
      const now = s.time === m.time, full = s.left < m.people;
      const why = now ? " (지금 예약)" : full ? ` (남은 자리 ${s.left}개)` : "";
      return `<label class="cherrie-radio"><input type="radio" name="ch-time" value="${s.time}"${now || full ? " disabled" : ""}><span class="cherrie-radio__dot"></span><span>${App.hours(s)}${why}</span></label>`; /* 날짜는 묶음 제목이 한 번 말한다 */
    }).join("")}<div class="cherrie-field__help" id="ch-help">날짜는 바꿀 수 없습니다.</div></fieldset>`
  : App.emptyState({ compact: true, icon: "calendar-blank", title: "이날은 바꿀 시간대가 없습니다", text: "다른 시간대가 모두 찼습니다. 취소하고 다른 날로 다시 예약해 주세요." })}`;
    Cherrie.get("dlg-change").open();
    document.querySelector("#f-change [type=submit]").disabled = !ok.length;
    return ok;
  }
  function changeError(msg) {
    const group = document.getElementById("ch-time");
    let err = document.getElementById("ch-err");
    if (!msg) { if (err) err.remove(); group.setAttribute("aria-describedby", "ch-help"); return; }
    if (!err) {
      err = document.createElement("div"); err.className = "cherrie-field__error"; err.id = "ch-err";
      group.appendChild(err);
    }
    err.innerHTML = `<i class="cherrie-icon" data-icon="warning-circle" aria-hidden="true"></i><span>${esc(msg)}</span>`;
    group.setAttribute("aria-describedby", "ch-err ch-help");
    Cherrie.motion.replay(group, "cherrie-shake");
    const first = group.querySelector("input:not(:disabled)");
    if (first) first.focus();
  }
  document.getElementById("f-change").addEventListener("submit", e => {
    e.preventDefault();
    const m = active, l = m.item;
    const picked = document.querySelector('#ch-time input[name="ch-time"]:checked');
    if (!picked) return changeError("옮길 시간대를 하나 골라 주세요.");
    const v = picked.value;
    const slot = l.slots.filter(s => s.date === m.date && s.time === v)[0];
    changeError("");
    m.time = v; m.slot = slot; m.changed = true;
    Cherrie.get("dlg-change").close();
    render();
    const clash = overlapsOf(m);
    Cherrie.get("toast-region").show({ tone: clash.length ? "warning" : "success", title: "시간을 바꿨습니다",
      text: `새 시간은 ${App.span(slot)}입니다. ${clash.length ? `「${clash[0].item.name}」 예약과 아직 겹칩니다.` : "공방에 바뀐 시간을 알렸습니다."}` });
  });

  function openCancel(m) {
    active = m;
    const r = H.refund(m.date, m.amount.total);
    document.getElementById("cancel-body").innerHTML =
      `<p class="cherrie-text">${esc(m.item.name)}, ${App.span(m.slot)}. 취소하면 이 자리는 다른 사람에게 열립니다.</p><dl class="cherrie-metadata cherrie-metadata--horizontal">${App.metaItem("결제 금액", App.won(m.amount.total))}${App.metaItem("이용일까지", r.days === 0 ? "오늘 이용" : `${r.days}일 남음`)}${App.metaItem("적용 규정", `${esc(r.rule.label)}, ${Math.round(r.rule.rate * 100)}% 환불`)}${App.metaItem("돌려받는 금액", `<span class="cherrie-text cherrie-text--strong cherrie-text--tabular">${App.won(r.amount)}</span>`)}</dl>${r.rule.rate < 1 ? `<div class="cherrie-alert cherrie-alert--warning" role="status"><i class="cherrie-icon" data-icon="warning"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">${r.rule.rate ? `${App.won(m.amount.total - r.amount)}은 돌려받지 못합니다` : "돌려받는 금액이 없습니다"}</div><div class="cherrie-alert__text">${m.changed ? "이미 시간을 한 번 바꿨습니다." : "취소 대신 같은 날 다른 시간대로 한 번 바꿀 수 있습니다."}</div></div></div>` : ""}`;
    Cherrie.get("dlg-cancel").open();
  }
  document.getElementById("cancel-go").addEventListener("click", function () {
    const m = active, btn = this;
    if (btn.getAttribute("aria-busy") === "true") return;
    btn.setAttribute("aria-busy", "true");
    btn.innerHTML = '<span class="cherrie-spinner" aria-hidden="true"></span><span class="cherrie-btn__label">취소하는 중</span>';
    setTimeout(() => {
      const r = H.refund(m.date, m.amount.total);
      m.state = "cancelled"; m.cancelledAt = data.TODAY; m.refundRate = r.rule.rate;
      btn.removeAttribute("aria-busy"); btn.textContent = "예약 취소";
      Cherrie.get("dlg-cancel").close();
      render();
      Cherrie.get("toast-region").show({ tone: "success", title: "예약을 취소했습니다", text: r.amount ? `${App.won(r.amount)}을 3~5영업일 안에 돌려드립니다.` : "돌려드리는 금액은 없습니다." });
    }, 900);
  });

  function openReview(m) {
    active = m;
    document.getElementById("review-for").textContent = `${m.item.name}, ${App.day(m.date)} 이용`;
    const t = document.getElementById("rv-text"); t.value = ""; document.getElementById("rv-count").textContent = "0 / 300";
    Cherrie.get("dlg-review").open();
  }
  document.getElementById("rv-text").addEventListener("input", function () { document.getElementById("rv-count").textContent = `${this.value.length} / 300`; });
  document.getElementById("f-review").addEventListener("submit", e => {
    if (e.defaultPrevented) return;
    e.preventDefault();
    reviews.push({ rid: active.rid, name: active.item.name, text: document.getElementById("rv-text").value.trim() });
    Cherrie.get("dlg-review").close();
    render();
    Cherrie.get("toast-region").show({ tone: "success", title: "후기를 남겼습니다", text: "공방 진행자에게 보냈습니다." });
  });

  view.addEventListener("click", e => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const m = find(b.getAttribute("data-rid"));
    if (b.getAttribute("data-act") === "change") openChange(m);
    if (b.getAttribute("data-act") === "cancel") openCancel(m);
    if (b.getAttribute("data-act") === "review") openReview(m);
  });

  render();

  /* 주소로 바로 여는 상태 */
  const act = P.get("act"), target = find(P.get("rid") || "");
  if (act === "change" && target) {
    openChange(target);
    /* &time= 이 열린 시간대면 그것을 고른 채 열고, 아니면(예: 16:30) 아무것도 고르지 않고 제출한 오류 모습을 연다 */
    if (P.get("time")) {
      const r = document.querySelector(`#ch-time input[value="${P.get("time")}"]:not(:disabled)`);
      if (r) r.checked = true; else document.getElementById("f-change").requestSubmit();
    }
  }
  if (act === "cancel" && target) openCancel(target);
  if (act === "review") { const w = of("past")[0]; if (w) openReview(w); }
}, { errorTitle: "예약 목록을 불러오지 못했습니다", errorHeader: '<div class="cherrie-heading-group"><h1 class="cherrie-heading cherrie-heading--1">내 예약</h1></div>' });
