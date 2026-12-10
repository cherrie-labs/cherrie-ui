/* 가입 쪽: 네 단계(가게 정보, 번호 인증, 요금제, 약관 동의)와 끝난 화면.
   주소로 여는 상태: ?step=1|2|3|4, ?otp=wrong(번호 인증에서 틀린 번호를 넣은 상태), ?plan=free|shop|multi, ?billing=year, ?invalid=1, ?agree=all, ?submit=1,
   ?scenario=error(가입 첫 시도 실패) | long(아주 긴 요금제 이름·금액), ?hold=1(가입하는 중에서 멈춤) */
App.ready(() => {
  const F = Cherrie.format, esc = App.esc, P = window.SamplePlans, Q = App.params;
  const plans = P.plans(App.scenario);
  const NOW = SampleWaitlist.NOW;
  const $ = id => document.getElementById(id);
  const form = $("su-form"), stepper = $("su-stepper"), prev = $("su-prev"), next = $("su-next");
  const panels = Array.prototype.slice.call(document.querySelectorAll("[data-panel]"));
  let step = 0;

  $("s-kind").insertAdjacentHTML("beforeend", P.industries.map(k => `<option>${esc(k)}</option>`).join(""));
  const sms = $("s-sms");
  function syncSms() { $("s-sms-c").textContent = `${sms.value.length} / 12`; }
  sms.addEventListener("input", syncSms);

  /* ── 요금제 카드 ── */
  const billingEl = $("s-billing");
  if (Q.get("billing") === "year") Cherrie.segmented.set(billingEl, "year");
  function billing() { return Cherrie.segmented.value(billingEl) || "month"; }
  const MARK = '<span class="cherrie-selectable-card__mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>';
  function renderPlans() {
    const chosen = (document.querySelector('input[name="plan"]:checked') || {}).value || Q.get("plan");
    const b = billing();
    $("s-plan").innerHTML = `<legend>쓸 요금제</legend>${plans.map(p => {
  const pr = App.price(p, b);
  return `<label class="cherrie-selectable-card"><input class="cherrie-selectable-card__input" type="radio" name="plan" value="${p.id}"${p.id === chosen ? " checked" : ""}><span class="cherrie-selectable-card__body"><span class="cherrie-selectable-card__head">${esc(p.name)}${p.recommended ? ' <span class="cherrie-badge cherrie-badge--accent">추천</span>' : ""}</span><span class="cherrie-selectable-card__price">${pr.main}${pr.per ? `<small>${pr.per}</small>` : ""}</span><span class="cherrie-selectable-card__desc app-plan-points">${p.points.slice(0, 2).map(x => `<span>${esc(x)}</span>`).join("")}</span></span>${MARK}</label>`;
}).join("")}`;
    charge();
  }
  function current() {
    const v = (document.querySelector('input[name="plan"]:checked') || {}).value;
    return plans.filter(p => p.id === v)[0];
  }
  function nextPay(b) { const d = new Date(NOW); if (b === "year") d.setFullYear(d.getFullYear() + 1); else d.setMonth(d.getMonth() + 1); return d.getTime(); }
  function charge() {
    const p = current(), b = billing();
    if (!p) { $("s-charge").textContent = "요금제를 고르면 오늘 결제할 금액이 여기에 나옵니다."; return; }
    const pr = App.price(p, b);
    $("s-charge").textContent = pr.free ? "결제할 금액이 없습니다. 문자 50건을 다 쓰면 다음 달 1일까지 문자가 멈춥니다."
      : `오늘 ${App.won(pr.charge)}을 결제하고, 다음 결제일은 ${F.date(nextPay(b), "long")}입니다.`;
  }
  billingEl.addEventListener("cherrie-segmented:change", renderPlans);
  form.addEventListener("change", e => { if (e.target.name === "plan") charge(); });
  renderPlans();

  /* ── 약관: 모두 동의 ── */
  const all = $("s-all"), agrees = Array.prototype.slice.call(document.querySelectorAll("[data-agree]"));
  function syncAll() {
    const n = agrees.filter(a => a.checked).length;
    all.checked = n === agrees.length; all.indeterminate = n > 0 && n < agrees.length;
  }
  all.addEventListener("change", () => {
    const on = all.checked;
    agrees.forEach(a => { a.checked = on; a.dispatchEvent(new Event("change", { bubbles: true })); });
    all.checked = on;
    all.indeterminate = false;
  });
  agrees.forEach(a => { a.addEventListener("change", syncAll); });

  /* ── 검사: 단계마다 그 단계의 칸만 본다 ── */
  const R = App.rules;
  const FIELDS = [
    /* 칸이 화면에 놓인 순서(가게 이름 → 업종 → 가게 전화번호 → 담당자 휴대폰)로 적는다. 오류 문장은 칸 도움말을 되풀이하지 않고 고칠 꼴을 말한다 */
    [{ id: "s-store", check: R.required("가게 이름을 입력해 주세요. 손님이 받는 문자에 들어갑니다.") },
     { id: "s-kind", check: R.required("업종을 골라 주세요. 맞는 것이 없으면 「기타」를 고릅니다.") },
     { id: "s-tel", check: R.phone("가게 전화번호를 입력해 주세요.") },
     { id: "s-mobile", check(el) { const m = R.phone("담당자 휴대폰 번호를 입력해 주세요.")(el); return m || (/^01\d/.test(el.value.replace(/[\s\-\u2010-\u2015\u2212]/g, "")) ? "" : "010으로 시작하는 휴대폰 번호를 입력해 주세요. 유선 번호로는 인증번호를 받을 수 없습니다."); } }],
    [],
    [{ id: "s-plan", check() { return current() ? "" : "요금제를 하나 골라 주세요. 나중에 언제든 바꿀 수 있습니다."; } }],
    [{ id: "s-terms", check: R.checked("이용약관에 동의해야 가입할 수 있습니다.") },
     { id: "s-privacy", check: R.checked("손님 전화번호 처리 위탁에 동의해야 문자를 보낼 수 있습니다.") }]
  ];
  /* ── 번호 인증: 번호 6자리는 예시라 화면에 적어 둔다. 최종 판정은 서버가 한다는 가정이다 ── */
  const otp = $("s-otp"), CODE = (() => { const f = window.SampleFaker.faker; f.seed(8641); return String(f.number.int({ min: 100000, max: 999999 })); })();
  const LIMIT = 5;
  let tries = 0;
  let verified = false;
  let expired = false;
  $("s-otp-demo").textContent = CODE;
  function maskedMobile() { const d = $("s-mobile").value.replace(/\D/g, ""); return d.length >= 8 ? `${d.slice(0, 3)}-****-${d.slice(-4)}` : "입력한 휴대폰"; }
  function sendCode(again) {
    if (verified && !again) return;
    tries = 0; expired = false;
    Cherrie.otpInput.reset(otp);
    Cherrie.otpInput.startTimer(otp, 180);
    $("s-otp-sent").textContent = `${maskedMobile()}로 인증번호 6자리를 ${again ? "다시 " : ""}보냈습니다. 3분 안에 입력해 주세요.`;
    if (!again) setTimeout(() => { Cherrie.otpInput.focus(otp); }, 0);
  }
  otp.addEventListener("cherrie-otp:resend", () => { sendCode(true); });
  otp.addEventListener("cherrie-otp:expire", () => {
    expired = true;
    Cherrie.otpInput.setError(otp, "인증 시간 3분이 지났습니다. 「다시 받기」를 눌러 새 번호를 받아 주세요.");
  });
  otp.addEventListener("cherrie-otp:complete", e => {
    if (expired) return Cherrie.otpInput.setError(otp, "인증 시간 3분이 지났습니다. 「다시 받기」를 눌러 새 번호를 받아 주세요.");
    if (tries >= LIMIT) return Cherrie.otpInput.setError(otp, `틀린 횟수가 ${LIMIT}번을 넘었습니다. 「다시 받기」로 새 번호를 받아 주세요.`);
    if (e.detail.value === CODE) {
      verified = true;
      $("s-otp-sent").textContent = `${maskedMobile()} 인증을 마쳤습니다. 「다음」을 눌러 요금제를 고릅니다.`;
      return;
    }
    tries += 1;
    Cherrie.otpInput.setError(otp, `인증번호가 맞지 않습니다. 문자로 받은 6자리를 다시 확인해 주세요. ${tries < LIMIT ? `남은 시도 ${LIMIT - tries}번.` : "더 시도할 수 없으니 「다시 받기」로 새 번호를 받으세요."}`);
  });
  otp.addEventListener("cherrie-otp:change", () => { verified = false; });

  const check = App.validator(form, [].concat.apply([], FIELDS));

  function go(i, focus) {
    step = i;
    panels.forEach(p => { p.hidden = Number(p.getAttribute("data-panel")) !== i; });
    Cherrie.stepper.set(stepper, i);
    /* 첫 단계에는 돌아갈 곳이 없어 「이전」을 꺼 두지 않고 감춘다 */
    prev.hidden = i === 0;
    next.textContent = i === 3 ? "가입하기" : "다음";
    Cherrie.formLayout.hideSummary(form);
    if (i === 1) sendCode();
    if (focus) panels[i].querySelector("h2").focus();
  }
  prev.addEventListener("click", () => { if (step > 0) { $("su-fail").hidden = true; go(step - 1, true); } });

  function submitAll() {
    $("su-fail").hidden = true;
    App.busy(next, "가입하는 중");
    prev.disabled = true;
    App.request("signup").then(() => {
      App.unbusy(next);
      finish();
    }, err => {
      App.unbusy(next); prev.disabled = false;
      $("su-fail-text").textContent = `${err.message} 입력한 내용은 그대로 있습니다. 「다시 시도」를 눌러 주세요.`;
      $("su-fail").hidden = false;
      $("su-fail-alert").focus();
    });
  }
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (next.getAttribute("aria-busy") === "true") return;
    if (!check.run(FIELDS[step])) return;
    if (step === 1 && !verified) {
      if (Cherrie.otpInput.getValue(otp).length < 6) Cherrie.otpInput.setError(otp, "문자로 받은 인증번호 6자리를 입력해 주세요.");
      else Cherrie.otpInput.focus(otp);
      return;
    }
    if (step < 3) go(step + 1, true); else submitAll();
  });
  $("su-retry").addEventListener("click", () => { if (check.run(FIELDS[3])) submitAll(); });

  function finish() {
    const p = current(), b = billing(), pr = App.price(p, b), store = $("s-store").value.trim();
    const smsName = sms.value.trim() || store.slice(0, 12);
    Cherrie.stepper.set(stepper, 4);
    $("su-form-wrap").hidden = true;
    const done = $("su-done");
    done.innerHTML =
      `<div class="cherrie-stack cherrie-stack--block"><div class="cherrie-alert cherrie-alert--success" role="status" tabindex="-1" id="su-done-alert"><i class="cherrie-icon" data-icon="check-circle"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">가입을 마쳤습니다</div><div class="cherrie-alert__text">${esc($("s-tel").value.trim())}로 시작 안내 문자를 보냈습니다. 예시 화면이라 실제로 보내지는 않습니다.</div></div></div><dl class="cherrie-metadata cherrie-metadata--horizontal"><div class="cherrie-metadata__item"><dt>가게 이름</dt><dd>${esc(store)}</dd></div><div class="cherrie-metadata__item"><dt>문자에 보일 이름</dt><dd>[${esc(smsName)}]</dd></div><div class="cherrie-metadata__item"><dt>요금제</dt><dd>${esc(p.name)}${pr.free ? "" : ` · ${b === "year" ? "연간" : "월간"}`}</dd></div><div class="cherrie-metadata__item"><dt>오늘 결제</dt><dd>${pr.free ? "없음" : App.won(pr.charge)}</dd></div>${pr.free ? "" : `<div class="cherrie-metadata__item"><dt>다음 결제일</dt><dd>${F.date(nextPay(b), "long")}</dd></div>`}</dl><div class="cherrie-cluster cherrie-cluster--item"><a class="cherrie-btn cherrie-btn--primary cherrie-btn--lg" href="index.html#how">쓰는 순서 보기</a><a class="cherrie-btn cherrie-btn--secondary cherrie-btn--lg" href="../system/samples.html">샘플 모음</a></div></div>`;
    done.hidden = false;
    App.keepScenario(done);
    $("su-done-alert").focus();
  }

  /* ── 주소로 여는 상태 ── */
  const start = Math.min(4, Math.max(1, Number(Q.get("step")) || 1)) - 1;
  if (start > 0) {
    const f = window.SampleFaker.faker; f.seed(5);
    const W = SampleWaitlist.build(App.scenario);
    $("s-store").value = W.store.name;
    $("s-kind").value = P.industries[0];
    $("s-mobile").value = `010-${f.number.int({ min: 2000, max: 9999 })}-${f.number.int({ min: 1000, max: 9999 })}`;
    $("s-tel").value = `02-${f.number.int({ min: 200, max: 999 })}-${f.number.int({ min: 1000, max: 9999 })}`;
    sms.value = W.store.smsName.slice(0, 12); syncSms();
    if (start > 1) verified = true;
    if (start > 2 && !current()) { const r = document.querySelector('input[name="plan"][value="shop"]'); r.checked = true; charge(); }
  }
  if (Q.get("agree") === "all") { all.checked = true; all.dispatchEvent(new Event("change")); }
  go(start, false);
  if (start === 1 && Q.get("otp") === "wrong") {
    otp.querySelectorAll("input").forEach((c, n) => { c.value = String((Number(CODE[n]) + 1) % 10); });
    otp.querySelector("input").dispatchEvent(new Event("input", { bubbles: true }));
  }
  if (Q.get("invalid") === "1" || Q.get("submit") === "1") form.requestSubmit();

  App.keepScenario();
});
