/* 찾기 화면. 조건(지역·날짜·인원·종류·분류·정렬)은 주소에도 적어, 같은 주소로 같은 결과를 연다.
   주소: ?area=mullae&from=2026-12-05&to=2026-12-06&people=2&kind=class&cat=도예,목공&sort=price */
App.boot((data, view) => {
  const H = BookingData.helpers, esc = App.esc, P = App.params;
  const C = window.BookingCatalog;

  const state = {
    area: P.get("area") || "",
    from: P.get("from") || "", to: P.get("to") || "",
    people: Math.max(1, Math.min(10, +P.get("people") || 2)),
    kind: P.get("kind") || "all",
    cats: (P.get("cat") || "").split(",").filter(Boolean),
    sort: P.get("sort") || "soon"
  };

  /* ── 조건 칸을 주소 값으로 맞춘다 ── */
  const areaRoot = document.getElementById("f-area-root");
  Cherrie.combobox.setOptions(areaRoot, C.AREAS.map(a => {
    const count = data.listings.filter(l => l.area === a.value).length;
    return { value: a.value, label: a.label, group: a.group, meta: a.ready === false ? "준비 중" : `${a.meta} · ${count}곳`, disabled: a.ready === false };
  }));
  if (state.area) {
    const a0 = C.AREAS.filter(a => a.value === state.area)[0];
    if (a0) Cherrie.combobox.setValue(areaRoot, a0.value, a0.label);
  }
  const dates = Cherrie.dateRangeInput.get("f-dates");
  dates.setOptions({ min: data.TODAY, max: data.LAST });
  if (state.from) dates.setValue(state.from, state.to || state.from);
  Cherrie.numberInput.setValue(document.getElementById("f-people-root"), state.people);
  Cherrie.toggleGroup.set(document.getElementById("f-kind"), state.kind);
  if (state.cats.length) Cherrie.toggleGroup.set(document.getElementById("f-cat"), state.cats);

  areaRoot.addEventListener("cherrie-combobox:select", e => { state.area = e.detail.value || ""; update(); });
  document.getElementById("f-dates").addEventListener("cherrie-date-range-input:change", e => { state.from = e.detail.start || ""; state.to = e.detail.end || ""; update(); });
  document.getElementById("f-people-root").addEventListener("cherrie-number-input:change", e => {
    if (!e.detail.valid || e.detail.value == null) return;
    state.people = e.detail.value; update();
  });
  document.getElementById("f-kind").addEventListener("cherrie-toggle-group:change", e => { state.kind = e.detail.value; update(); });
  document.getElementById("f-cat").addEventListener("cherrie-toggle-group:change", e => { state.cats = e.detail.value; update(); });

  /* 서비스를 막 열어 수업이 하나도 없다 */
  if (!data.listings.length) {
    document.getElementById("intro").textContent = "아직 예약을 받는 공방이 없습니다. 공방·진행자·예약은 모두 예시 데이터입니다.";
    view.innerHTML = App.emptyState({ icon: "map-pin", title: "아직 열린 수업이 없습니다",
      text: "자리는 공방을 하나씩 모으고 있습니다. 동네 공방이 수업을 열면 이 화면에 나옵니다.",
      action: '<button type="button" class="cherrie-btn cherrie-btn--primary" id="notify">새 수업 알림 받기</button>' });
    document.getElementById("notify").addEventListener("click", () => { Cherrie.toast.show({ tone: "success", title: "새 수업이 열리면 알려 드립니다" }); });
    return;
  }

  const classes = data.listings.filter(l => l.kind === "class").length;
  document.getElementById("intro").textContent = `원데이 수업 ${classes}개와 작업실 ${data.listings.length - classes}곳이 ${App.day(data.TODAY)}부터 4주 동안 자리를 열어 두었습니다. 공방·진행자·예약은 모두 예시 데이터입니다.`;

  /* ── 거르기 ── */
  function need(l) { return l.step === 2 ? state.people + (state.people % 2) : state.people; }
  function openSlots(l) {
    const from = state.from || data.TODAY, to = state.to || state.from || data.LAST;
    return l.slots.filter(s => s.date >= from && s.date <= to && s.left >= need(l));
  }
  function matches(l) {
    return (!state.area || l.area === state.area) &&
      (state.kind === "all" || l.kind === state.kind) &&
      (!state.cats.length || state.cats.includes(l.cat));
  }
  function unitPrice(l) { return l.kind === "studio" ? l.price * l.minutes / 60 : l.price; }

  function card(l, open) {
    const first = open[0];
    const soon = first && H.diffDays(data.TODAY, first.date) <= 1 && first.left <= 2;
    const q = `id=${l.id}&people=${need(l)}${first ? `&date=${first.date}&time=${first.time}` : ""}`;
    const kind = l.kind === "studio" ? `작업실 대여 ${App.minutes(l.minutes)}` : `원데이 수업 ${App.minutes(l.minutes)}`;
    const priceText = l.kind === "studio"
      ? `${App.won(unitPrice(l))} <span class="cherrie-text--muted">/ 1인 ${App.minutes(l.minutes)}</span>`
      : `${App.won(l.price)} <span class="cherrie-text--muted">/ 1인</span>`;
    /* 「마감 임박」 배지는 가격 줄 끝에 둔다. 제목 줄에 두면 배지가 제목 폭을 뺏어 첫 카드만 네 줄로 꺾인다 */
    return `<a class="cherrie-card cherrie-card--interactive app-result" href="detail.html?${q}">${App.photo(l.photo, l.name)}<div class="cherrie-card__head"><div><h3 class="cherrie-card__title app-result__title">${esc(l.name)}</h3><div class="cherrie-card__meta">${esc(l.areaInfo.label)} · ${esc(l.cat)} · ${kind}</div></div></div><div class="cherrie-card__body cherrie-stack cherrie-stack--tight"><div class="cherrie-cluster cherrie-cluster--item"><p class="cherrie-text cherrie-text--strong app-result__price">${priceText}</p>${soon ? App.badge("warning", "마감 임박") : ""}</div>${first
      ? `<p class="cherrie-text cherrie-text--sm cherrie-text--muted">가장 빠른 자리 ${App.when(first.date, first.time)} · ${first.left <= 2 ? `${first.left}자리 남음` : `빈자리 ${first.left}`}</p><p class="cherrie-text cherrie-text--sm cherrie-text--subtle">고른 기간에 열린 시간 ${open.length}개</p>`
      : `<p class="cherrie-text cherrie-text--sm cherrie-text--muted">고른 기간에 ${state.people}명이 들어갈 자리가 없습니다</p>`}</div></a>`;
  }

  function update() {
    const q = new URLSearchParams();
    if (state.area) q.set("area", state.area);
    if (state.from) { q.set("from", state.from); q.set("to", state.to || state.from); }
    if (state.people !== 2) q.set("people", state.people);
    if (state.kind !== "all") q.set("kind", state.kind);
    if (state.cats.length) q.set("cat", state.cats.join(","));
    if (state.sort !== "soon") q.set("sort", state.sort);
    if (App.scenario !== "default") q.set("scenario", App.scenario);
    history.replaceState(null, "", location.pathname + (q.toString() ? `?${q.toString()}` : ""));
    render();
  }

  function render() {
    const rows = data.listings.filter(matches).map(l => ({
      l,
      open: openSlots(l)
    }));
    const open = rows.filter(r => r.open.length);
    const full = rows.filter(r => !r.open.length);
    const by = {
      soon(a, b) { const x = a.open[0], y = b.open[0]; return (x.date + x.time).localeCompare(y.date + y.time) || a.l.id.localeCompare(b.l.id); },
      price(a, b) { return unitPrice(a.l) - unitPrice(b.l); },
      left(a, b) { return a.open[0].left - b.open[0].left; }
    };
    open.sort(by[state.sort] || by.soon);

    const areaName = state.area ? C.AREAS.filter(a => a.value === state.area)[0].label : "";
    /* 결과가 0곳이면 정렬을 빼고, 머리는 수만 말한다(빈 상태 제목이 이유를 말한다 — 같은 말을 두 번 하지 않는다) */
    const head =
      `<div class="cherrie-cluster cherrie-cluster--group cherrie-cluster--between"><h2 class="cherrie-heading cherrie-heading--2" id="result-title">예약할 수 있는 곳 ${open.length}곳</h2>${open.length < 2 ? "" : `<div class="cherrie-select-wrap"><select class="cherrie-select cherrie-select--sm" id="f-sort" aria-label="정렬">${[["soon", "가장 빠른 자리 순"], ["price", "낮은 가격 순"], ["left", "남은 자리 적은 순"]].map(o => `<option value="${o[0]}"${state.sort === o[0] ? " selected" : ""}>${o[1]}</option>`).join("")}</select><i class="cherrie-icon" data-icon="caret-down" aria-hidden="true"></i></div>`}</div>`;

    let body;
    if (!rows.length) {
      const why = [areaName, state.kind === "class" ? "원데이 수업" : state.kind === "studio" ? "작업실 대여" : "", state.cats.join("·")].filter(Boolean).join(", ");
      body = App.emptyState({ icon: "magnifying-glass", title: "조건에 맞는 곳이 없습니다",
        text: `${why ? `${why} 조건으로 열린 곳이 없습니다. ` : ""}지역을 비우거나 분류를 줄여 보세요.`,
        action: '<button type="button" class="cherrie-btn cherrie-btn--secondary" id="reset">조건 지우기</button>' });
    } else {
      body = (open.length
          ? `<div class="cherrie-grid cherrie-grid--3" aria-labelledby="result-title">${open.map(r => card(r.l, r.open)).join("")}</div>`
          : App.emptyState({ icon: "calendar-blank", title: `${state.people}명이 들어갈 빈자리가 없습니다`, text: `날짜를 넓히거나 인원을 줄여 보세요. 아래 ${full.length}곳은 고른 기간에 모두 찼습니다.`, compact: true })) +
        (full.length
          ? `<section class="cherrie-section cherrie-section--divided" aria-labelledby="full-title"><div class="cherrie-section__header"><div class="cherrie-section__heading"><div class="cherrie-section__titleline"><h2 class="cherrie-section__title" id="full-title">고른 기간에 모두 찬 곳</h2><span class="cherrie-section__count">${full.length}</span></div><p class="cherrie-section__desc">취소가 나오면 자리가 다시 열립니다.</p></div></div><div class="cherrie-grid cherrie-grid--3 cherrie-grid--top">${full.map(r => card(r.l, r.open)).join("")}</div></section>`
          : "");
    }
    view.innerHTML = `<div class="cherrie-stack cherrie-stack--section">${head}${body}</div>`;
    App.keepScenario(view);
    const sortEl = document.getElementById("f-sort");
    if (sortEl) sortEl.addEventListener("change", e => { state.sort = e.target.value; update(); });
    summarize();
    const reset = document.getElementById("reset");
    if (reset) reset.addEventListener("click", () => {
      state.area = ""; state.kind = "all"; state.cats = [];
      Cherrie.combobox.clear(areaRoot);
      Cherrie.toggleGroup.set(document.getElementById("f-kind"), "all");
      Cherrie.toggleGroup.set(document.getElementById("f-cat"), []);
      update();
      document.getElementById("result-title").focus && document.getElementById("result-title").setAttribute("tabindex", "-1");
      document.getElementById("result-title").focus();
    });
  }
  /* 접힌 조건 단추의 글: 지금 조건 요약 */
  const toggle = document.getElementById("filters-toggle"), form = document.getElementById("filters");
  function summarize() {
    const areaLabel = state.area ? C.AREAS.filter(a => a.value === state.area)[0].label : "모든 지역";
    const when = state.from ? (state.to && state.to !== state.from ? `${App.day(state.from)}~${App.day(state.to)}` : App.day(state.from)) : "4주 전체";
    document.getElementById("filters-summary").textContent = `조건 · ${areaLabel} · ${when} · ${state.people}명`;
  }
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    form.toggleAttribute("data-folded", !open);
  });
  render();
}, { errorTitle: "수업 목록을 불러오지 못했습니다" });
