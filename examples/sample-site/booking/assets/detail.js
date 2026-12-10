/* 수업 상세. 달력에서 날을 고르면 그날의 시간대가 나오고, 인원에 따라 고를 수 있는 시간대와 금액이 바뀐다.
   주소: detail.html?id=R01&date=2026-12-05&time=14:00&people=2 */
App.boot((data, view) => {
  const H = BookingData.helpers, C = BookingCatalog, esc = App.esc, P = App.params;
  const l = data.byId[P.get("id") || "R01"];

  if (!l) {
    view.innerHTML = `<div class="cherrie-stack cherrie-stack--section">${App.emptyState({ icon: "magnifying-glass", title: data.listings.length ? "그 수업을 찾지 못했습니다" : "아직 열린 수업이 없습니다",
  text: data.listings.length ? "주소가 바뀌었거나 공방이 수업을 내렸습니다. 찾기에서 다시 골라 주세요." : "공방이 수업을 열면 찾기 화면에 나옵니다.",
  action: '<a class="cherrie-btn cherrie-btn--primary" href="index.html">수업 찾기</a>' })}</div>`;
    return;
  }

  const step = l.step;
  const maxPeople = Math.min(l.cap, 10);
  const state = {
    people: Math.min(maxPeople, Math.max(step, +P.get("people") || step)),
    date: P.get("date") || "", time: P.get("time") || ""
  };
  if (state.people % step) state.people += 1;

  function daySlots(date) { return l.slots.filter(s => s.date === date); }
  function dateOpen(date) { return daySlots(date).some(s => s.left > 0); }
  const openDates = [];
  l.slots.forEach(s => { if (s.left > 0 && !openDates.includes(s.date)) openDates.push(s.date); });
  if (!state.date || !daySlots(state.date).length) state.date = openDates[0] || "";
  const closedNames = l.closed.map(w => `${H.WEEK[w]}요일`).join("·");

  const kind = l.kind === "studio" ? "작업실 대여" : "원데이 수업";
  const upcoming = data.mine.filter(m => m.state === "upcoming");

  view.innerHTML =
    `<div class="cherrie-stack cherrie-stack--section"><nav class="cherrie-breadcrumb" aria-label="경로"><ol class="cherrie-breadcrumb__list"><li class="cherrie-breadcrumb__item"><a class="cherrie-breadcrumb__link" href="index.html">찾기</a><span class="cherrie-breadcrumb__sep" aria-hidden="true"><i class="cherrie-icon" data-icon="caret-right"></i></span></li><li class="cherrie-breadcrumb__item"><a class="cherrie-breadcrumb__link" href="index.html?area=${l.area}">${esc(l.areaInfo.label)}</a><span class="cherrie-breadcrumb__sep" aria-hidden="true"><i class="cherrie-icon" data-icon="caret-right"></i></span></li><li class="cherrie-breadcrumb__item"><span class="cherrie-breadcrumb__current" aria-current="page">${esc(l.name)}</span></li></ol></nav><div class="cherrie-grid cherrie-grid--12 cherrie-grid--gap-section cherrie-grid--top app-detail"><div class="cherrie-grid__span-7 cherrie-stack cherrie-stack--section app-detail__top">${App.photo(l.photo, `${l.name} 공방 모습`, "16-9")}<div class="cherrie-heading-group"><h1 class="cherrie-heading cherrie-heading--1">${esc(l.name)}</h1><p class="cherrie-heading__desc">${esc(`${l.areaInfo.group} ${l.areaInfo.meta} ${l.areaInfo.label}`)} · ${kind} ${App.minutes(l.minutes)}</p></div><div class="cherrie-cluster cherrie-cluster--item"><span class="cherrie-tag">${esc(l.cat)}</span><span class="cherrie-tag">${kind}</span></div></div>${bookBox()}<div class="cherrie-grid__span-7 cherrie-stack cherrie-stack--section app-detail__rest"><dl class="cherrie-metadata cherrie-metadata--horizontal">${App.metaItem("장소", esc(l.place))}${App.metaItem("걸리는 시간", App.minutes(l.minutes) + (l.night ? ", 금·토 늦은 시간대는 4시간(자정 넘음)" : ""))}${App.metaItem("한 시간대 정원", `${l.cap}명${step === 2 ? "(두 명 단위)" : ""}`)}${App.metaItem("쉬는 날", closedNames || "없음")}${App.metaItem("준비물", esc(l.bring))}</dl><section class="cherrie-section" aria-labelledby="t-desc"><div class="cherrie-section__header"><div class="cherrie-section__heading"><h2 class="cherrie-section__title" id="t-desc">${l.kind === "studio" ? "쓰는 것" : "하는 것"}</h2></div></div><p class="cherrie-text cherrie-text--lg cherrie-text--prose">${esc(l.desc)}</p></section><section class="cherrie-section" aria-labelledby="t-host"><div class="cherrie-section__header"><div class="cherrie-section__heading"><h2 class="cherrie-section__title" id="t-host">진행자</h2></div></div><div class="app-host">${App.avatar(l.host, "lg")}<div><p class="cherrie-text cherrie-text--strong">${esc(l.host.name)}</p><p class="cherrie-text cherrie-text--sm cherrie-text--muted">${esc(l.host.intro)}</p></div></div></section><section class="cherrie-section" aria-labelledby="t-rule"><div class="cherrie-section__header"><div class="cherrie-section__heading"><h2 class="cherrie-section__title" id="t-rule">취소와 환불</h2></div></div><div class="cherrie-accordion">${acc("r1", "환불 규정", true, `<dl class="cherrie-metadata cherrie-metadata--horizontal">${C.REFUND.map(r => App.metaItem(r.label, esc(r.text))).join("")}</dl>`)}${acc("r2", "시간을 바꾸고 싶을 때", false, "내 예약에서 같은 날의 다른 시간대로 한 번 바꿀 수 있습니다. 바꾼 시간대도 남은 자리가 있어야 합니다.")}${acc("r3", "늦게 도착하면", false, "시작 뒤 20분까지 기다립니다. 그 뒤에는 수업에 들어갈 수 없고, 당일 취소와 같이 돌려드리지 않습니다.")}</div></section></div></div></div>`;

  /* 예약 칸. 문서 순서는 사진·제목 바로 뒤다 — 휴대폰(한 열)에서 소개·진행자·환불 규정을 다 지나야 예약 칸이 나오지 않게.
     넓은 화면에서는 오른쪽 열에서 두 줄을 걸쳐 따라 내려온다(app.css .app-detail).
     모든 시간이 찬 수업은 인원·합계·예약 단추 없이 빈자리 알림만 둔다 — 고를 것이 없는데 고르는 칸을 남기지 않는다 */
  function bookBox() {
    if (!openDates.length) {
      return `<aside class="cherrie-grid__span-5 app-detail__book" aria-labelledby="t-book"><div class="cherrie-card app-book"><div class="cherrie-card__head"><div><h2 class="cherrie-card__title" id="t-book">모든 시간이 찼습니다</h2><div class="cherrie-card__meta">${priceLine()}</div></div></div><div class="cherrie-card__body cherrie-stack cherrie-stack--group"><p class="cherrie-text">${App.day(data.TODAY)}부터 ${App.day(data.LAST)}까지 예약을 받는 모든 시간대가 찼습니다. 취소가 나오면 빈자리 알림으로 바로 알려 드리고, 알림을 받은 순서대로 예약할 수 있습니다.</p></div><div class="cherrie-card__foot"><button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--lg cherrie-btn--block" id="wait">빈자리 알림 받기</button></div></div></aside>`;
    }
    return `<aside class="cherrie-grid__span-5 app-detail__book" aria-labelledby="t-book"><div class="cherrie-card app-book"><div class="cherrie-card__head"><div><h2 class="cherrie-card__title" id="t-book">날짜와 시간 고르기</h2><div class="cherrie-card__meta">${priceLine()}</div></div></div><div class="cherrie-card__body cherrie-stack cherrie-stack--group"><div id="cal"></div><p class="cherrie-text cherrie-text--sm cherrie-text--muted" id="cal-help">${closedNames ? `${closedNames}은 쉬는 날입니다. ` : ""}고를 수 없는 날은 쉬는 날이거나 모든 시간이 찬 날입니다.</p><div class="cherrie-field"><label class="cherrie-field__label" for="people">인원</label><div class="cherrie-number-input" data-cherrie="number-input" id="people-root" data-min="${step}" data-max="${maxPeople}" data-step="${step}" data-unit="명"><input class="cherrie-number-input__input" id="people" type="text" value="${state.people}" aria-describedby="people-help"></div><div class="cherrie-field__help" id="people-help">${step === 2 ? "두 명 단위로 " : ""}${step}명에서 ${maxPeople}명까지 예약합니다.${l.kind === "class" ? " 3명 이상이면 10% 할인합니다." : ""}</div></div><div id="times"></div><div id="warn"></div><dl class="cherrie-metadata cherrie-metadata--horizontal" id="sum"></dl></div><div class="cherrie-card__foot"><button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--lg cherrie-btn--block" id="go">예약하기</button></div></div></aside>`;
  }

  function acc(id, title, open, body) {
    return `<details class="cherrie-accordion__item"${open ? " open" : ""}><summary class="cherrie-accordion__trigger"><span class="cherrie-accordion__title">${title}</span><i class="cherrie-icon cherrie-accordion__icon" data-icon="caret-down"></i></summary><div class="cherrie-accordion__inner"><div class="cherrie-accordion__content">${body}</div></div></details>`;
  }
  function priceLine() {
    return l.kind === "studio" ? `1인 1시간 ${App.won(l.price)}, ${App.minutes(l.minutes)} ${App.won(l.price * l.minutes / 60)}` : `1인 ${App.won(l.price)}`;
  }

  Cherrie.init(view);

  if (!openDates.length) {
    document.getElementById("wait").addEventListener("click", () => {
      Cherrie.toast.show({ tone: "success", title: "빈자리가 나면 알려 드립니다", text: `${esc(l.name)}, ${App.day(data.LAST)}까지` });
    });
    return;
  }


  /* 달력: 쉬는 날·모두 찬 날은 고를 수 없다 */
  const cal = Cherrie.calendar.mount(document.getElementById("cal"), {
    min: data.TODAY, max: data.LAST, value: state.date,
    isDisabled(d, iso) { return !dateOpen(iso); }
  });
  document.getElementById("cal").addEventListener("cherrie-calendar:change", e => {
    state.date = e.detail.value; state.time = ""; renderTimes();
  });
  document.getElementById("people-root").addEventListener("cherrie-number-input:change", e => {
    if (!e.detail.valid || e.detail.value == null) return;
    state.people = e.detail.value; renderTimes();
  });
  document.getElementById("times").addEventListener("change", e => {
    if (e.target.name === "slot") { state.time = e.target.value; renderSummary(); }
  });
  document.getElementById("go").addEventListener("click", () => {
    location.href = App.withScenario(`reserve.html?id=${l.id}&date=${state.date}&time=${encodeURIComponent(state.time)}&people=${state.people}`);
  });

  function need() { return state.people; }
  function selected() { return daySlots(state.date).filter(s => s.time === state.time)[0]; }

  function renderTimes() {
    const box = document.getElementById("times");
    const list = daySlots(state.date);
    if (!state.date) { box.innerHTML = ""; renderSummary(); return; }
    const usable = list.filter(s => s.left >= need());
    if (state.time && !usable.some(s => s.time === state.time)) state.time = "";
    if (!state.time && usable.length === 1) state.time = usable[0].time;
    if (!list.some(s => s.left > 0)) {
      box.innerHTML = App.emptyState({ compact: true, icon: "calendar-blank", title: `${App.day(state.date)}은 모든 시간이 찼습니다`, text: "달력에서 다른 날을 골라 주세요." });
      renderSummary(); return;
    }
    box.innerHTML = `<fieldset class="cherrie-selectable-card-group app-slots"><legend>${App.day(state.date)} 시간대</legend>${list.map(s => {
  const off = s.left < need();
  const desc = s.left === 0 ? "모두 찼습니다" : off ? `남은 자리가 ${s.left}개라 ${need()}명은 예약할 수 없습니다` : s.nextDay ? `자정을 넘겨 다음 날 ${s.end}에 끝납니다` : App.minutes(s.minutes);
  return `<label class="cherrie-selectable-card"><input class="cherrie-selectable-card__input" type="radio" name="slot" value="${s.time}"${s.time === state.time ? " checked" : ""}${off ? " disabled" : ""}><span class="cherrie-selectable-card__body"><span class="cherrie-selectable-card__head">${App.hours(s)} ${App.seats(s.left)}</span><span class="cherrie-selectable-card__desc">${desc}</span></span><span class="cherrie-selectable-card__mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span></label>`;
}).join("")}</fieldset>${usable.length ? "" : `<p class="cherrie-text cherrie-text--sm cherrie-text--danger">이날은 ${need()}명이 함께 들어갈 시간대가 없습니다. 인원을 줄이거나 다른 날을 골라 주세요.</p>`}`;
    renderSummary();
  }

  function renderSummary() {
    const s = selected();
    const amt = H.price(l, state.people, s);
    const rows = [];
    rows.push(App.metaItem(l.kind === "studio" ? `1인 ${App.minutes(amt.hours * 60)}` : "1인 가격", App.won(amt.unit)));
    rows.push(App.metaItem("인원", `${state.people}명`));
    if (amt.discount) rows.push(App.metaItem("단체 할인(10%)", `−${App.won(amt.discount)}`));
    rows.push(App.metaItem("합계", `<span class="cherrie-text cherrie-text--strong cherrie-text--tabular">${App.won(amt.total)}</span>`));
    document.getElementById("sum").innerHTML = rows.join("");

    const clash = s ? upcoming.filter(m => H.overlap(s, m.slot)) : [];
    let warn = "";
    if (clash.length) {
      warn = `<div class="cherrie-alert cherrie-alert--warning" role="status"><i class="cherrie-icon" data-icon="warning"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">이미 예약한 시간과 겹칩니다</div><div class="cherrie-alert__text">${clash.map(m => `「${esc(m.item.name)}」 ${App.span(m.slot)}`).join(", ")}. 그대로 예약할 수는 있습니다.</div></div></div>`;
    } else if (s && s.left === 1) {
      warn = '<div class="cherrie-alert" role="status"><i class="cherrie-icon" data-icon="info"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">마지막 1자리입니다</div>' +
        '<div class="cherrie-alert__text">결제를 마칠 때까지 자리를 잡아 두지 않습니다.</div></div></div>';
    }
    document.getElementById("warn").innerHTML = warn;
    const go = document.getElementById("go");
    go.disabled = !s;
    go.textContent = s ? `${App.when(s.date, s.time)} 예약하기` : "시간대를 고르세요";
    Cherrie.init(document.getElementById("warn"));
  }

  renderTimes();
  void cal;
}, { errorTitle: "수업 정보를 불러오지 못했습니다" });
