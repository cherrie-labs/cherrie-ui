/* 랜딩 쪽: 제품 모형, 쓰는 순서 단계, 기능 화면 예시, 요금(월간·연간), 비교 표, 도입 문의 폼.
   주소로 여는 상태: ?scenario=empty|busy|long|error, ?billing=year, ?form=invalid|submit, ?hold=1, ?step=2|3 */
App.ready(() => {
  const F = Cherrie.format, esc = App.esc, P = window.SamplePlans, S = App.scenario, Q = App.params;
  const W = SampleWaitlist.build(S);
  const plans = P.plans(S);
  const $ = id => document.getElementById(id);

  function badge(tone, text) { return `<span class="cherrie-badge${tone ? ` cherrie-badge--${tone}` : ""}"><span class="cherrie-badge__dot"></span>${esc(text)}</span>`; }
  function hm(t) { return F.date(t, "time"); }
  /* 시각은 <time>으로 한 덩어리다(「12- / 04」로 갈리지 않는다) */
  function at(t, fmt) { return `<time datetime="${new Date(t).toISOString()}">${F.date(t, fmt)}</time>`; }
  /* 메타 줄(cherrie-text--meta): 항목마다 span. 줄 끝에 「·」가 매달리지 않는다 */
  function meta(parts) { return `<span class="cherrie-text--meta">${parts.map(p => `<span>${p}</span>`).join("")}</span>`; }
  /* 문자 길이: 한글 2바이트, 그 밖 1바이트로 센다(단문 90바이트 기준) */
  function bytes(s) { let n = 0; for (let i = 0; i < s.length; i++) n += s.charCodeAt(i) > 127 ? 2 : 1; return n; }
  /* 호출 문구의 원천은 HTML 의 textarea 값이다. 스크립트 없이도 입력 칸·글자 수·미리보기가 같은 문장을 보인다 */
  const TEMPLATE = document.getElementById("f2-text").defaultValue;
  function fill(tpl, w) { return tpl.replace("{가게}", W.store.smsName).replace("{이름}", w.name).replace("{대기번호}", w.no); }
  const sample = W.waiting[0] || { no: 31, name: "김*연", party: 2, phone: "1234", at: W.now - 600000 };

  /* ── 첫 화면: 대기 명단 모형과 호출 문자 ── */
  function waitRow(w, i) {
    const state = w.called ? badge("info", "문자 보냄") : (i === 1 ? '<span class="cherrie-btn cherrie-btn--secondary">부르기</span>' : badge("", "대기"));
    return `<li><div class="cherrie-list__row"><span class="cherrie-list__leading app-ticket">${w.no}</span><span class="cherrie-list__body"><span class="cherrie-list__title">${esc(w.name)} · ${w.party}명</span><span class="cherrie-list__description">${meta([`${at(w.at, "time")} 등록`, `뒷자리 ${w.phone}`])}</span></span><span class="cherrie-list__actions">${state}</span></div></li>`;
  }
  /* 근무 직원 둘: 첫째는 공용 사진이 있으면 사진, 둘째는 늘 머리글자 아바타 */
  const staff = (() => { const f = window.SampleFaker.faker; f.seed(404); return [0, 1].map(() => f.person.lastName() + f.person.firstName()); })();
  /* 넓은 화면은 다섯 팀, 600px 미만은 세 팀만 보인다(app.css). 「외 N팀」도 두 폭의 수를 따로 적는다 */
  const shown = W.waiting.slice(0, 5);
  const rest = W.waiting.length - shown.length;
  const restNarrow = W.waiting.length - Math.min(3, W.waiting.length);
  const restText = n => `외 ${F.number(n)}팀이 더 기다립니다`;
  $("hero-shot").innerHTML =
    `<div class="cherrie-card app-shot__card app-hero__list"><div class="cherrie-card__head"><div><p class="cherrie-card__title">오늘 대기</p><div class="cherrie-card__meta">${meta([esc(W.store.name), at(W.now)])}</div></div>${W.waiting.length ? badge("info", `대기 ${F.number(W.waiting.length)}팀`) : badge("", "대기 없음")}</div>${W.waiting.length
    ? `<ul class="cherrie-list cherrie-list--divided">${shown.map(waitRow).join("")}${restNarrow > 0 ? `<li class="app-hero__rest${rest > 0 ? "" : " app-narrow"}"><div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__description">${rest > 0 ? `<span class="app-wide">${restText(rest)}</span>` : ""}<span class="app-narrow">${restText(restNarrow)}</span></span></span></div></li>` : ""}</ul><div class="cherrie-card__foot app-hero__foot"><span class="cherrie-cluster cherrie-cluster--item"><span class="cherrie-avatar-stack" role="group" aria-label="근무 중인 직원 2명"><span class="cherrie-avatar cherrie-avatar--sm" role="img" aria-label="직원 ${esc(staff[0])}" id="staff-0">${esc(staff[0].charAt(0))}</span><span class="cherrie-avatar cherrie-avatar--sm" role="img" aria-label="직원 ${esc(staff[1])}">${esc(staff[1].charAt(0))}</span></span><span class="cherrie-text cherrie-text--sm cherrie-text--muted">예상 대기 약 ${F.number(W.waitMinutes)}분</span></span><span class="cherrie-btn cherrie-btn--primary">다음 팀 부르기</span></div>`
    : '<section class="cherrie-empty cherrie-empty--compact"><div class="cherrie-empty__mark"><i class="cherrie-icon" data-icon="users"></i></div><p class="cherrie-empty__title">아직 대기 손님이 없습니다</p><p class="cherrie-empty__text">손님이 카운터 태블릿에 전화번호를 넣으면 여기에 차례대로 쌓입니다.</p></section>'}</div><div class="cherrie-card app-shot__card app-sms">${W.waiting.length ? `<p class="app-sms__no">${sample.no}<small>번 차례</small></p>` : ""}<div class="cherrie-card__meta">${W.waiting.length ? meta([`뒷자리 ${sample.phone} 손님이 받은 문자`, at(W.now - 2 * 60000, "time")]) : "손님이 받게 될 문자"}</div><p class="cherrie-text">${esc(fill(TEMPLATE, sample))}</p><p class="cherrie-text cherrie-text--sm cherrie-text--subtle">대기 취소: moa.example/c/${sample.no}</p></div>`;
  $("hero-note").textContent = `「${plans[0].name}」 요금제는 카드 등록 없이 문자 월 ${F.number(plans[0].sms)}건까지 씁니다.`;

  /* ── 쓰는 순서: 단계를 넘기면 오른쪽 화면이 바뀐다 ── */
  const STEP_CAPS = ["1단계 화면: 직원이 가게를 처음 등록하는 화면입니다.", "2단계 화면: 손님이 카운터 태블릿에서 줄을 서는 화면입니다.", "3단계 화면: 직원이 손님을 부르는 대기 명단입니다."];
  $("how-call").innerHTML =
    `<div class="cherrie-card__head"><div><p class="cherrie-card__title">대기 명단</p><div class="cherrie-card__meta">${esc(W.store.name)}</div></div></div><ul class="cherrie-list cherrie-list--divided">${[sample].concat(W.waiting.slice(1, 3)).map((w, i) => `<li><div class="cherrie-list__row"><span class="cherrie-list__leading app-ticket">${w.no}</span><span class="cherrie-list__body"><span class="cherrie-list__title">${esc(w.name)} · ${w.party}명</span></span><span class="cherrie-list__actions">${i === 0 ? badge("info", "문자 보냄") : '<span class="cherrie-btn cherrie-btn--secondary">부르기</span>'}</span></div></li>`).join("")}</ul><div class="cherrie-alert cherrie-alert--success"><i class="cherrie-icon" data-icon="check-circle"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">${esc(sample.name)}님에게 호출 문자를 보냈습니다</div><div class="cherrie-alert__text">10분 안에 오지 않으면 다음 팀을 부를지 묻습니다.</div></div></div>`;

  const stepper = $("how-stepper"), prev = $("how-prev"), next = $("how-next");
  function showStep(i) {
    Cherrie.stepper.set(stepper, i);
    stepper.querySelectorAll(".cherrie-stepper__status").forEach((s, k) => { s.textContent = k === i ? " (보는 중)" : k < i ? " (지나옴)" : " (예정)"; });
    document.querySelectorAll("#how-screens [data-step]").forEach(el => { el.hidden = Number(el.getAttribute("data-step")) !== i; });
    $("how-cap").textContent = STEP_CAPS[i];
    $("how-pos").textContent = `${i + 1} / 3단계`;
    prev.disabled = i === 0; next.disabled = i === 2;
  }
  prev.addEventListener("click", () => { showStep(Math.max(0, Cherrie.stepper.get(stepper) - 1)); if (prev.disabled) next.focus(); });
  next.addEventListener("click", () => { showStep(Math.min(2, Cherrie.stepper.get(stepper) + 1)); if (next.disabled) prev.focus(); });
  showStep(Math.min(2, Math.max(0, (Number(Q.get("step")) || 1) - 1)));

  /* ── 기능 1: 예약 문자 기록 ── */
  (() => {
    const f = window.SampleFaker.faker; f.seed(77);
    const full = f.person.lastName() + f.person.firstName();
    const name = full.charAt(0) + "*".repeat(Math.max(1, full.length - 2)) + full.charAt(full.length - 1);
    const DAY = 86400000, visit = Date.parse("2026-12-04T12:30:00+09:00");
    $("f1-who").textContent = `${name} · 4명 예약`;
    $("f1-when").innerHTML = meta([`방문 ${at(visit)}`, `뒷자리 ${f.number.int({ min: 1000, max: 9999 })}`]);
    const ev = [
      { at: visit - 2 * 60000, tone: "success", title: "도착", desc: "직원이 「도착」을 눌렀습니다." },
      { at: visit - 3600000, tone: "success", title: "1시간 전 알림 보냄", desc: "「12:30 예약 잊지 마세요. 늦으면 답장으로 알려 주세요.」" },
      { at: Date.parse("2026-12-03T18:00:00+09:00"), tone: "success", title: "전날 알림 보냄", desc: "손님이 「네」라고 답장했습니다." },
      { at: Date.parse("2026-12-01T15:20:00+09:00"), tone: "", title: "예약 등록", desc: "전화 예약을 직원이 받아 적었습니다." }
    ];
    $("f1-timeline").innerHTML = ev.map(e => `<li class="cherrie-timeline__item${e.tone ? ` cherrie-timeline__item--${e.tone}` : ""}"><span class="cherrie-timeline__dot"></span><div class="cherrie-timeline__body"><time class="cherrie-timeline__time" datetime="${new Date(e.at).toISOString()}">${F.date(e.at)}</time><p class="cherrie-timeline__title">${esc(e.title)}</p><p class="cherrie-timeline__desc">${esc(e.desc)}</p></div></li>`).join("");
  })();

  /* ── 기능 2: 문구 편집 ── */
  $("f2-text").value = TEMPLATE;
  const filled = fill(TEMPLATE, sample);
  $("f2-preview").textContent = filled;
  const b = bytes(filled);
  $("f2-count").textContent = `${F.number(b)} / 90바이트 · ${b > 90 ? "장문" : "단문"}`;

  /* ── 기능 3: 오지 않은 손님 ── */
  const ns = SampleWaitlist.noShows(S);
  $("f3-table").innerHTML = `<table class="cherrie-table"><caption class="cherrie-sr-only">오지 않은 손님</caption><thead><tr><th scope="col">손님</th><th scope="col">마지막으로 오지 않은 날</th><th scope="col" class="cherrie-table__num">횟수</th></tr></thead><tbody>${ns.map(r => `<tr><td><span class="cherrie-table__primary">${esc(r.name)}</span><span class="cherrie-table__sub">뒷자리 ${r.phone}</span></td><td>${F.date(r.last)}${W.now - r.last < 7 * 86400000 ? `<span class="cherrie-table__sub">${W.now - r.last >= 86400000 ? `${Math.floor((W.now - r.last) / 86400000)}일 전` : F.relative(r.last, W.now)}</span>` : ""}</td><td class="cherrie-table__num">${r.times}번</td></tr>`).join("")}</tbody></table>`;

  /* ── 요금 ── */
  const billingEl = $("billing");
  if (Q.get("billing") === "year") Cherrie.segmented.set(billingEl, "year");
  $("pricing-desc").textContent = `연간으로 내면 ${P.YEAR_FREE_MONTHS}달 치 요금을 뺍니다. 표시한 요금은 부가세를 포함합니다.`;
  $("pricing-foot").textContent = `한 달 문자를 다 쓰면 건당 ${P.EXTRA_SMS}원으로 더 보냅니다(「${plans[0].name}」 요금제는 다음 달 1일까지 멈춥니다). 남은 문자는 다음 달로 넘어가지 않습니다.`;
  $("q2-text").textContent = `넘어가지 않습니다. 매달 1일에 요금제의 문자 건수가 다시 채워집니다. 모자라면 건당 ${P.EXTRA_SMS}원으로 더 보내고, 그달 요금과 함께 결제합니다.`;

  function renderPlans() {
    const billing = Cherrie.segmented.value(billingEl) || "month";
    $("plans").innerHTML = plans.map(p => {
      const pr = App.price(p, billing);
      const tid = `plan-${p.id}`;
      return `<article class="cherrie-card app-plan${p.recommended ? " app-plan--recommended" : ""}" aria-labelledby="${tid}"><div class="cherrie-card__head"><h3 class="cherrie-card__title" id="${tid}">${esc(p.name)}</h3>${p.recommended ? '<span class="cherrie-badge cherrie-badge--accent">추천</span>' : ""}</div><p class="cherrie-text cherrie-text--muted">${esc(p.desc)}</p><p class="app-plan__price"><span class="cherrie-heading cherrie-heading--1 app-num">${pr.main}</span><span class="cherrie-text cherrie-text--muted">${pr.per}</span></p><p class="cherrie-text cherrie-text--sm cherrie-text--subtle app-plan__note">${esc(pr.note)}</p><a class="cherrie-btn ${p.recommended ? "cherrie-btn--primary" : "cherrie-btn--secondary"} cherrie-btn--lg cherrie-btn--block" href="signup.html?plan=${p.id}&billing=${billing}" aria-describedby="${tid}">${pr.free ? "무료로 시작" : "이 요금제로 가입"}</a><ul class="app-points">${p.points.map(t => `<li><i class="cherrie-icon" data-icon="check"></i>${esc(t)}</li>`).join("")}</ul></article>`;
    }).join("");
    App.keepScenario($("plans"));
  }
  billingEl.addEventListener("cherrie-segmented:change", renderPlans);
  renderPlans();

  function cell(v) {
    if (v === true) return '<i class="cherrie-icon cherrie-icon--sm" data-icon="check"></i><span class="cherrie-sr-only">포함</span>';
    if (v === false) return '<span aria-hidden="true">—</span><span class="cherrie-sr-only">없음</span>';
    return esc(v);
  }
  /* 표 밀기 안내는 표가 칸보다 넓을 때만 보인다 */
  const compareHint = () => { const w = $("compare"); $("compare-hint").hidden = w.scrollWidth <= w.clientWidth + 1; };
  $("compare").innerHTML = `<table class="cherrie-table cherrie-table--fixed app-compare"><caption class="cherrie-sr-only">요금제별 기능 비교</caption><colgroup><col class="app-compare__label">${plans.map(() => "<col>").join("")}</colgroup><thead><tr><th scope="col" class="cherrie-table__sticky">기능</th>${plans.map(p => `<th scope="col">${esc(p.name)}</th>`).join("")}</tr></thead>${P.compare.map(g => `<tbody><tr><th scope="colgroup" colspan="${plans.length + 1}" class="cherrie-table__sticky">${esc(g.group)}</th></tr>${g.rows.map(r => `<tr><th scope="row" class="cherrie-table__sticky">${esc(r.label)}</th>${plans.map(p => `<td class="cherrie-table__nowrap">${cell(r.value(p))}</td>`).join("")}</tr>`).join("")}</tbody>`).join("")}</table>`;

  compareHint();
  new ResizeObserver(compareHint).observe($("compare"));

  /* 767px 이하에서 히어로의 「무료로 시작」이 보이는 동안 상단 막대의 같은 단추를 숨긴다. 한 화면에 같은 단추가 둘 서지 않는다 */
  const topStart = document.querySelector(".app-top-start");
  const heroCta = document.querySelector(".app-hero__copy .cherrie-btn--primary");
  if (topStart && heroCta && "IntersectionObserver" in window) {
    new IntersectionObserver(entries => {
      entries.forEach(e => { topStart.toggleAttribute("data-hero-visible", e.isIntersecting); });
    }).observe(heroCta);
  }

  /* ── 도입 문의 ── */
  const form = $("contact-form"), submit = $("c-submit"), fail = $("c-fail");
  $("c-kind").insertAdjacentHTML("beforeend", P.industries.map(k => `<option>${esc(k)}</option>`).join(""));
  const msg = $("c-msg"), count = $("c-msg-c");
  function syncCount() { count.textContent = `${F.number(msg.value.length)} / 500`; }
  msg.addEventListener("input", syncCount);

  const check = App.validator(form, [
    { id: "c-name", check: App.rules.required("이름을 입력해 주세요.") },
    { id: "c-store", check: App.rules.required("가게 이름을 입력해 주세요. 가게가 여럿이면 대표 가게 하나만 적습니다.") },
    { id: "c-tel", check: App.rules.phone("전화번호를 입력해 주세요.") },
    { id: "c-kind", check: App.rules.required("업종을 골라 주세요. 맞는 것이 없으면 「기타」를 고릅니다.") },
    { id: "c-agree", check: App.rules.checked("동의해야 문의를 보낼 수 있습니다. 상자를 체크해 주세요.") }
  ]);

  function send() {
    fail.hidden = true;
    App.busy(submit, "보내는 중");
    App.request("contact").then(() => {
      App.unbusy(submit);
      done();
    }, err => {
      App.unbusy(submit);
      $("c-fail-text").textContent = `${err.message} 입력한 내용은 그대로 있습니다. 「다시 보내기」를 눌러 주세요.`;
      fail.hidden = false;
      $("c-fail-alert").focus();
    });
  }
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (submit.getAttribute("aria-busy") === "true") return;
    if (check.run()) send();
  });
  $("c-retry").addEventListener("click", () => { if (check.run()) send(); });

  function done() {
    const v = id => $(id).value.trim();
    const panel = document.createElement("div");
    panel.className = "cherrie-stack cherrie-stack--block";
    panel.id = "contact-done";
    panel.innerHTML =
      `<div class="cherrie-alert cherrie-alert--success" role="status" tabindex="-1" id="c-done-alert"><i class="cherrie-icon" data-icon="check-circle"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">문의를 받았습니다</div><div class="cherrie-alert__text">담당자가 영업일 하루 안에 ${esc(v("c-tel"))}로 전화드립니다. 예시 화면이라 실제로 전화가 가지는 않습니다.</div></div></div><dl class="cherrie-metadata cherrie-metadata--horizontal"><div class="cherrie-metadata__item"><dt>이름</dt><dd>${esc(v("c-name"))}</dd></div><div class="cherrie-metadata__item"><dt>가게 이름</dt><dd>${esc(v("c-store"))}</dd></div><div class="cherrie-metadata__item"><dt>업종</dt><dd>${esc(v("c-kind"))}</dd></div><div class="cherrie-metadata__item"><dt>문의 내용</dt><dd>${v("c-msg") ? esc(v("c-msg")) : '<span class="cherrie-metadata__empty" aria-label="없음">—</span>'}</dd></div></dl><div><button type="button" class="cherrie-btn cherrie-btn--secondary" id="c-again">새 문의 쓰기</button></div>`;
    $("contact-form-wrap").hidden = true;
    $("contact-slot").appendChild(panel);
    $("c-done-alert").focus();
    $("c-again").addEventListener("click", () => {
      panel.remove(); form.reset(); syncCount(); check.reset(); $("contact-form-wrap").hidden = false; $("c-name").focus();
    });
  }

  /* 주소로 여는 폼 상태 */
  const mode = Q.get("form");
  if (mode === "submit") {
    const f = window.SampleFaker.faker; f.seed(5);
    $("c-name").value = f.person.lastName() + f.person.firstName();
    $("c-store").value = W.store.name;
    $("c-tel").value = `010-${f.number.int({ min: 2000, max: 9999 })}-${f.number.int({ min: 1000, max: 9999 })}`;
    $("c-kind").value = P.industries[0];
    msg.value = "가게 2곳에서 쓰려고 합니다. 주말 점심에 대기 손님이 많습니다."; syncCount();
    $("c-agree").checked = true;
  }
  if (mode === "submit" || mode === "invalid") {
    $("contact").scrollIntoView();
    form.requestSubmit();
  }

  /* 가게 장면 사진(shared/images.js 가 생기면 채워진다) */
  App.photo($("photo-contact"), "places", 1, "가게 카운터 장면");
  App.avatar($("staff-0"), 0);

  App.keepScenario();
});
