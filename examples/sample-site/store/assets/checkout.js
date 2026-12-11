/* 단계형 주문: 배송지 → 결제 → 확인 → 주문 완료.
   주소 질의로 단계를 바로 연다: step=1|2|3, fill=jeju|seoul|ulleung(faker 로 만든 예시 주문자),
   pay=card|easy|deposit, coupon=WINTER10, invalid=1(빈 칸으로 제출), payfail=1(결제 거절), done=1(주문 완료). */
App.boot((data, view) => {
  const esc = App.esc, won = App.won, P = App.params, H = SampleStore.helpers;
  const STEPS = [
    { title: "배송지", desc: "받는 분과 주소" },
    { title: "결제", desc: "쿠폰과 결제 수단" },
    { title: "확인", desc: "마지막으로 확인" }
  ];
  const fill = data.customers[P.get("fill")] || null;
  const order = {
    name: fill ? fill.name : "", phone: fill ? fill.phone : "", region: fill ? fill.region : "", zip: fill ? fill.zip : "",
    address: fill ? fill.address : "", detail: fill ? fill.detail : "", memo: fill && P.get("fill") === "jeju" ? "부재 시 문 앞에 놓아 주세요." : "",
    pay: P.get("pay") || "card", coupon: P.get("coupon") || ""
  };
  let step = Math.max(0, Math.min(2, (parseInt(P.get("step"), 10) || 1) - 1));

  function regionOf(sido) { return data.regions.filter(r => r.sido === sido)[0]; }
  function extraFee() { const r = regionOf(order.region); return r && r.extra || 0; }
  function current() { return App.totals(data, App.readCart(), { extra: extraFee(), coupon: order.coupon }); }

  const t0 = current();
  if (!t0.live.length) {
    view.innerHTML = App.emptyState({ icon: "tray", title: "주문할 상품이 없습니다",
      text: t0.infos.length ? "장바구니의 상품이 모두 품절입니다. 다른 상품을 담아 주세요." : "장바구니가 비어 있습니다. 상품을 담은 뒤 주문해 주세요.",
      action: '<a class="cherrie-btn cherrie-btn--primary" href="index.html">상품 둘러보기</a><a class="cherrie-btn cherrie-btn--secondary" href="cart.html">장바구니 보기</a>' });
    return;
  }

  const CHECK = '<svg class="cherrie-stepper__check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" pathLength="1"/></svg>';
  view.innerHTML = `<div class="cherrie-stack cherrie-stack--section"><div class="cherrie-heading-group"><h1 class="cherrie-heading cherrie-heading--1" id="page-title">주문하기</h1><p class="cherrie-heading__desc" id="page-desc">${esc(App.shipNote(data))}</p></div><ol class="cherrie-stepper" data-cherrie="stepper" id="stepper" aria-label="주문 단계">${STEPS.map((s, i) => `<li class="cherrie-stepper__step"${i < step ? ' data-status="done"' : ""}${i === step ? ' aria-current="step"' : ""}><span class="cherrie-stepper__marker"><span class="cherrie-stepper__num" aria-hidden="true">${i + 1}</span>${CHECK}</span><span class="cherrie-stepper__body"><span class="cherrie-stepper__title">${s.title}<span class="cherrie-sr-only cherrie-stepper__status" data-cherrie-part="status"> (${i < step ? "완료" : i === step ? "진행 중" : "예정"})</span></span><span class="cherrie-stepper__desc">${s.desc}</span></span></li>`).join("")}</ol><div class="cherrie-grid cherrie-grid--12 cherrie-grid--gap-section cherrie-grid--top" id="layout"><div class="cherrie-grid__span-8" id="panel"></div><aside class="cherrie-grid__span-4 app-summary" aria-labelledby="sum-t" id="summary"></aside></div></div>`;
  const panel = document.getElementById("panel");
  const stepper = document.getElementById("stepper");

  /* ── 검사 ── */
  const RULES = [
    { id: "f-name", key: "name", test(v) { return v.trim().length > 0; }, missing: "받는 분 이름을 입력해 주세요." },
    { id: "f-phone", key: "phone", test(v) { return /^01[016789]-?\d{3,4}-?\d{4}$/.test(v.trim()); }, missing: "연락처를 입력해 주세요.", invalid: "연락처는 010-1234-5678 꼴로 입력해 주세요." },
    { id: "f-region", key: "region", test(v) { return !!v; }, missing: "받을 지역을 골라 주세요." },
    { id: "f-zip", key: "zip", test(v) { return /^\d{5}$/.test(v.trim()); }, missing: "우편번호를 입력해 주세요.", invalid: "우편번호는 숫자 다섯 자리입니다." },
    { id: "f-address", key: "address", test(v) { return v.trim().length >= 5; }, missing: "도로명 주소를 입력해 주세요.", invalid: "도로명과 건물 번호까지 입력해 주세요." }
  ];
  /* 주소가 덜 채워진 채 뒤 단계를 열면 배송지 단계로 돌아간다 */
  if (step > 0 && !valid().ok) { step = 0; Cherrie.get(stepper).set(0); }
  function valid() {
    const errors = RULES.filter(r => !r.test(order[r.key] || "")).map(r => ({
      id: r.id,
      message: (order[r.key] || "").trim() && r.invalid ? r.invalid : r.missing
    }));
    return { ok: !errors.length, errors };
  }
  function setError(id, msg) {
    const el = document.getElementById(id);
    if (!el) return;
    const field = el.closest(".cherrie-field");
    let err = document.getElementById(`${id}-e`);
    const help = field.querySelector(".cherrie-field__help");
    if (msg) {
      if (!err) { err = document.createElement("div"); err.className = "cherrie-field__error"; err.id = `${id}-e`; field.appendChild(err); }
      err.innerHTML = `<i class="cherrie-icon" data-icon="warning-circle"></i><span>${esc(msg)}</span>`;
      el.setAttribute("aria-invalid", "true");
      el.setAttribute("aria-describedby", [err.id, help && help.id].filter(Boolean).join(" "));
    } else {
      if (err) err.remove();
      el.removeAttribute("aria-invalid");
      if (help) el.setAttribute("aria-describedby", help.id); else el.removeAttribute("aria-describedby");
    }
  }

  /* ── 단계 1: 배송지 ── */
  /* 값 길이가 정해진 칸은 그 길이에 맞는 폭(연락처 medium, 우편번호 short) */
  const FIELD_SIZE = { "f-phone": " cherrie-field--medium", "f-zip": " cherrie-field--short" };
  function field(id, label, input, help, opt) {
    return `<div class="cherrie-field${FIELD_SIZE[id] || ""}"><label class="cherrie-field__label" for="${id}">${label}${opt ? ' <span class="cherrie-field__opt">(선택)</span>' : ""}</label>${input}${help ? `<div class="cherrie-field__help" id="${id}-h">${help}</div>` : ""}</div>`;
  }
  function inp(id, key, attrs) {
    return `<input class="cherrie-input" id="${id}" name="${key}" value="${esc(order[key])}" ${attrs || 'type="text"'}>`;
  }
  function regionLabel(r) {
    const name = r.sido === "경상북도" ? "경상북도 울릉군" : r.sido;
    return name + (r.extra ? ` (추가 배송비 ${won(r.extra)})` : "");
  }
  function stepAddress() {
    panel.innerHTML = `<div class="cherrie-stack cherrie-stack--block"><h2 class="cherrie-heading cherrie-heading--2" id="addr-t">어디로 보낼까요</h2><form class="cherrie-form-layout" data-cherrie="form-layout" id="addr-form" novalidate aria-labelledby="addr-t"><div class="cherrie-alert cherrie-alert--danger cherrie-form-layout__summary" role="alert" tabindex="-1" hidden><i class="cherrie-icon" data-icon="warning-circle"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">입력을 확인해 주세요</div><ul class="cherrie-form-layout__errors"></ul></div></div><fieldset class="cherrie-form-layout__group"><legend class="cherrie-form-layout__legend">받는 분</legend><div class="cherrie-form-layout__row">${field("f-name", "이름", inp("f-name", "name", 'type="text" autocomplete="name" required maxlength="30"'))}${field("f-phone", "연락처", inp("f-phone", "phone", 'type="tel" autocomplete="tel" inputmode="tel" required placeholder="010-1234-5678"'), "배송 기사가 이 번호로 연락합니다.")}</div></fieldset><fieldset class="cherrie-form-layout__group"><legend class="cherrie-form-layout__legend">주소</legend><p class="cherrie-form-layout__desc">제주는 ${won(regionOf("제주특별자치도").extra)}, 울릉군 같은 도서산간은 ${won(regionOf("경상북도").extra)}의 배송비가 더 붙고 하루이틀 더 걸립니다.</p><div class="cherrie-form-layout__row">${field("f-region", "지역", `<div class="cherrie-select-wrap" data-cherrie="select"><select class="cherrie-select" id="f-region" name="region" required><option value="">골라 주세요</option>${data.regions.map(r => `<option value="${esc(r.sido)}"${order.region === r.sido ? " selected" : ""}>${esc(regionLabel(r))}</option>`).join("")}</select><i class="cherrie-icon" data-icon="caret-down" aria-hidden="true"></i></div>`)}${field("f-zip", "우편번호", inp("f-zip", "zip", 'type="text" inputmode="numeric" autocomplete="postal-code" maxlength="5" required placeholder="숫자 5자리"'))}</div>${field("f-address", "도로명 주소", inp("f-address", "address", 'type="text" autocomplete="street-address" required'))}${field("f-detail", "상세 주소", inp("f-detail", "detail", 'type="text" autocomplete="address-line2" maxlength="80"'), "", true)}</fieldset><fieldset class="cherrie-form-layout__group"><legend class="cherrie-form-layout__legend">배송 요청 사항</legend><div class="cherrie-field"><label class="cherrie-field__label" for="f-memo">기사님께 남길 말 <span class="cherrie-field__opt">(선택)</span></label><textarea class="cherrie-input" id="f-memo" name="memo" rows="2" maxlength="50" aria-describedby="f-memo-c">${esc(order.memo)}</textarea><div class="cherrie-field__count" id="f-memo-c">${order.memo.length} / 50</div></div></fieldset><div class="cherrie-form-layout__actions"><a class="cherrie-btn cherrie-btn--text" href="cart.html">장바구니로</a><button type="submit" class="cherrie-btn cherrie-btn--primary">결제 수단 고르기</button></div></form></div>`;
    App.keepScenario(panel);
    const form = document.getElementById("addr-form");
    form.addEventListener("input", e => {
      const t = e.target;
      if (!t.name) return;
      order[t.name] = t.value;
      if (t.name === "memo") document.getElementById("f-memo-c").textContent = `${t.value.length} / 50`;
      if (t.getAttribute("aria-invalid")) {
        const r = RULES.filter(x => x.key === t.name)[0];
        if (r && r.test(t.value)) setError(t.id, "");
      }
    });
    form.addEventListener("change", e => { if (e.target.name === "region") { order.region = e.target.value; setError("f-region", ""); summary(); } });
    form.addEventListener("submit", e => {
      e.preventDefault();
      const v = valid();
      RULES.forEach(r => { setError(r.id, ""); });
      if (!v.ok) {
        v.errors.forEach(x => { setError(x.id, x.message); });
        Cherrie.get(form).showSummary(v.errors);
        return;
      }
      Cherrie.get(form).hideSummary();
      goStep(1);
    });
    if (P.get("invalid") === "1") { P.delete("invalid"); form.requestSubmit(); }
  }

  /* ── 단계 2: 결제 ── */
  const MARK = '<span class="cherrie-selectable-card__mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>';
  function depositDue() { return data.NOW + data.shipping.depositDays * H.DAY; }
  function depositNote(total) {
    return `<div class="cherrie-alert" role="status" id="deposit-note"><i class="cherrie-icon" data-icon="info"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">${esc(`${App.dateLabel(depositDue())} ${App.timeLabel(depositDue())}`)}까지 입금해 주세요</div><div class="cherrie-alert__text">${esc(`${data.bank.name} ${data.bank.account}(예금주 ${data.bank.holder})`)}으로 ${won(total)}을 보냅니다. 주문자 이름과 입금자 이름이 다르면 확인이 늦어집니다. 기한까지 입금하지 않으면 주문을 취소합니다.</div></div></div>`;
  }
  function stepPay() {
    const t = current();
    panel.innerHTML = `<form class="cherrie-stack cherrie-stack--block" id="pay-form" novalidate aria-labelledby="pay-t"><h2 class="cherrie-heading cherrie-heading--2" id="pay-t">어떻게 결제할까요</h2><div class="cherrie-stack cherrie-stack--group"><fieldset class="cherrie-selectable-card-group"><legend>결제 수단</legend>${data.payments.map(p => `<label class="cherrie-selectable-card"><input class="cherrie-selectable-card__input" type="radio" name="pay" value="${p.key}"${order.pay === p.key ? " checked" : ""}><span class="cherrie-selectable-card__body"><span class="cherrie-selectable-card__head">${esc(p.label)}</span><span class="cherrie-selectable-card__desc">${esc(p.desc)}</span></span>${MARK}</label>`).join("")}</fieldset><div id="pay-note">${order.pay === "deposit" ? depositNote(t.total) : ""}</div></div><div class="cherrie-field"><label class="cherrie-field__label" for="coupon">쿠폰 번호 <span class="cherrie-field__opt">(선택)</span></label><div class="app-coupon"><input class="cherrie-input" id="coupon" type="text" autocomplete="off" value="${esc(order.coupon)}" placeholder="예: SODAM5000" aria-describedby="coupon-h"><button type="button" class="cherrie-btn cherrie-btn--secondary" id="coupon-apply">적용</button></div><div class="cherrie-field__help" id="coupon-h">예시 쿠폰: SODAM5000(3만 원 이상 5,000원), WINTER10(5만 원 이상 10%, 최대 15,000원), FIRST3000(끝난 쿠폰)</div><div id="coupon-state" aria-live="polite"></div></div><div class="cherrie-form-layout__actions"><button type="button" class="cherrie-btn cherrie-btn--text" id="back">배송지 고치기</button><button type="submit" class="cherrie-btn cherrie-btn--primary">주문 내용 확인</button></div></form>`;
    const form = document.getElementById("pay-form");
    const input = document.getElementById("coupon");
    form.addEventListener("change", e => {
      if (e.target.name !== "pay") return;
      order.pay = e.target.value;
      document.getElementById("pay-note").innerHTML = order.pay === "deposit" ? depositNote(current().total) : "";
    });
    function showCoupon(applyNow) {
      const state = document.getElementById("coupon-state");
      const code = input.value.trim().toUpperCase();
      const field = input.closest(".cherrie-field");
      const err = field.querySelector(".cherrie-field__error");
      if (err) err.remove();
      input.removeAttribute("aria-invalid");
      input.setAttribute("aria-describedby", "coupon-h");
      state.innerHTML = "";
      if (!code) { order.coupon = ""; summary(); return; }
      const c = App.checkCoupon(data, code, current().items);
      if (!c.ok) {
        order.coupon = "";
        const e = document.createElement("div");
        e.className = "cherrie-field__error"; e.id = "coupon-e";
        e.innerHTML = `<i class="cherrie-icon" data-icon="warning-circle"></i><span>${esc(c.error)}</span>`;
        field.insertBefore(e, state);
        input.setAttribute("aria-invalid", "true");
        input.setAttribute("aria-describedby", "coupon-e coupon-h");
        if (applyNow) Cherrie.motion.replay(input, "cherrie-shake");
      } else {
        order.coupon = code;
        input.value = code;
        state.innerHTML = `<div class="app-coupon-on"><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>${esc(code)}</span><span class="cherrie-text cherrie-text--sm app-coupon-on__text">${esc(c.coupon.label)}${c.coupon.rate ? ` · ${won(c.off)}` : ""} 적용</span><button type="button" class="cherrie-btn cherrie-btn--text" id="coupon-remove">쿠폰 빼기</button></div>`;
        document.getElementById("coupon-remove").addEventListener("click", () => { input.value = ""; showCoupon(); input.focus(); });
      }
      summary();
      if (order.pay === "deposit") document.getElementById("pay-note").innerHTML = depositNote(current().total);
    }
    document.getElementById("coupon-apply").addEventListener("click", () => { showCoupon(true); });
    input.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); showCoupon(true); } });
    document.getElementById("back").addEventListener("click", () => { goStep(0); });
    form.addEventListener("submit", e => { e.preventDefault(); goStep(2); });
    if (order.coupon) showCoupon();
  }

  /* ── 단계 3: 확인 ── */
  function meta(k, v) { return `<div class="cherrie-metadata__item"><dt>${k}</dt><dd>${v}</dd></div>`; }
  function payLabel() { return data.payments.filter(p => p.key === order.pay)[0].label; }
  function stepConfirm() {
    const t = current();
    const made = t.live.filter(i => i.product.made);
    panel.innerHTML = `<form class="cherrie-stack cherrie-stack--block" id="confirm-form" novalidate aria-labelledby="confirm-t"><h2 class="cherrie-heading cherrie-heading--2" id="confirm-t">주문 내용을 확인해 주세요</h2><div id="pay-error" hidden></div><dl class="cherrie-metadata cherrie-metadata--horizontal">${meta("받는 분", `${esc(order.name)} · ${esc(order.phone)}`)}${meta("배송지", `(${esc(order.zip)}) ${esc(order.address)}${order.detail ? `, ${esc(order.detail)}` : ""}`)}${meta("요청 사항", order.memo ? esc(order.memo) : '<span class="cherrie-metadata__empty" aria-label="없음">—</span>')}${meta("결제 수단", esc(payLabel()))}${meta("쿠폰", t.coupon && t.coupon.ok ? `${esc(t.coupon.coupon.code)} · ${won(t.couponOff)} 할인` : '<span class="cherrie-metadata__empty" aria-label="없음">—</span>')}${meta("출고", esc(order.pay === "deposit" ? `입금을 확인한 날 ${data.shipping.cutoffHour}시 전이면 그날 출고합니다.` : App.shipNote(data)) +
  (made.length ? ` ${esc(Cherrie.format.particle(made.map(i => i.product.name).join(", "), "은/는"))} ${esc(App.shipNote(data, made[0].product).replace(/^주문을 받은 뒤 /, ""))}` : ""))}</dl><label class="cherrie-check"><input type="checkbox" id="agree" required><span class="cherrie-check__box"><svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg></span><span class="cherrie-check__text"><span>주문할 상품과 결제할 금액을 확인했습니다</span><span class="cherrie-check__desc">글자를 새긴 상품은 마음이 바뀌어도 반품할 수 없습니다.</span></span></label><div class="cherrie-form-layout__actions"><button type="button" class="cherrie-btn cherrie-btn--text" id="back">결제 수단 바꾸기</button><button type="submit" class="cherrie-btn cherrie-btn--primary cherrie-btn--lg" id="place">${order.pay === "deposit" ? `${won(t.total)} 주문하기` : `${won(t.total)} 결제하기`}</button></div></form>`;
    document.getElementById("back").addEventListener("click", () => { goStep(1); });
    const form = document.getElementById("confirm-form");
    const agree = document.getElementById("agree");
    agree.addEventListener("change", () => {
      const err = document.getElementById("agree-e");
      if (agree.checked && err) { err.remove(); agree.removeAttribute("aria-invalid"); agree.removeAttribute("aria-describedby"); }
    });
    form.addEventListener("submit", e => {
      e.preventDefault();
      if (!agree.checked) {
        let err = document.getElementById("agree-e");
        if (!err) { err = document.createElement("div"); err.className = "cherrie-field__error"; err.id = "agree-e"; agree.closest(".cherrie-check").insertAdjacentElement("afterend", err); }
        err.innerHTML = '<i class="cherrie-icon" data-icon="warning-circle"></i><span>주문 내용을 확인했다는 칸을 골라 주세요.</span>';
        agree.setAttribute("aria-invalid", "true"); agree.setAttribute("aria-describedby", "agree-e");
        Cherrie.motion.replay(agree.closest(".cherrie-check"), "cherrie-shake");
        agree.focus();
        return;
      }
      const btn = document.getElementById("place");
      const label = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '<span class="cherrie-spinner" aria-hidden="true"></span>결제하는 중';
      setTimeout(() => {
        if (P.get("payfail") === "1" && order.pay !== "deposit") {
          P.delete("payfail");
          btn.disabled = false; btn.innerHTML = label;
          document.getElementById("pay-error").hidden = false;
          document.getElementById("pay-error").innerHTML = '<div class="cherrie-alert cherrie-alert--danger" role="alert"><i class="cherrie-icon" data-icon="warning-circle"></i><div class="cherrie-alert__body">' +
            '<div class="cherrie-alert__title">카드사가 결제를 거절했습니다</div><div class="cherrie-alert__text">한도와 카드 정보를 확인하거나 다른 결제 수단을 골라 주세요. 돈은 빠져나가지 않았습니다.</div>' +
            '<div class="cherrie-alert__actions"><button type="button" class="cherrie-btn cherrie-btn--secondary" id="change-pay">결제 수단 바꾸기</button></div></div></div>';
          document.getElementById("change-pay").addEventListener("click", () => { goStep(1); });
          document.getElementById("pay-error").scrollIntoView({ block: "nearest" });
          return;
        }
        done(t);
      }, 700);
    });
  }

  /* ── 주문 완료 ── */
  function done(t) {
    const no = data.customers.orderNo;
    const deposit = order.pay === "deposit";
    Cherrie.get(stepper).set(STEPS.length);
    App.writeCart(App.readCart().filter(l => { const i = App.lineInfo(data, l); return i && i.soldOut; }));
    document.getElementById("page-title").textContent = deposit ? "주문을 받았습니다. 입금을 기다립니다" : "주문을 마쳤습니다";
    document.getElementById("page-desc").textContent = deposit ? "입금을 확인하면 출고합니다." : App.shipNote(data).replace(/결제하면/, "결제한 주문은").replace(/ \S+ 남았습니다\.$/, "");
    document.getElementById("layout").innerHTML = `<div class="cherrie-grid__span-8 app-done">${deposit ? depositNote(t.total) : ""}<dl class="cherrie-metadata cherrie-metadata--horizontal" data-cherrie="metadata-list">${meta("주문 번호", `<span class="cherrie-metadata__value"><span>${no}</span><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-metadata__copy" data-copy="${no}" aria-label="주문 번호 복사"><i class="cherrie-icon" data-icon="copy"></i></button></span>`)}${meta("상태", deposit ? '<span class="cherrie-badge cherrie-badge--warning"><span class="cherrie-badge__dot"></span>입금 대기</span>' : '<span class="cherrie-badge cherrie-badge--info"><span class="cherrie-badge__dot"></span>출고 준비</span>')}${meta("결제 금액", `${won(t.total)} · ${esc(payLabel())}`)}${meta("상품", esc(t.live.map(i => `${i.product.name + (i.product.multi ? ` · ${i.option.label}` : "")} ${i.line.qty}개`).join(", ")))}${meta("받는 곳", `${esc(order.name)} · ${esc(order.address)}`)}</dl>${t.infos.length > t.live.length ? '<p class="cherrie-text cherrie-text--sm cherrie-text--muted">품절된 상품은 주문에 넣지 않고 장바구니에 남겨 두었습니다.</p>' : ""}<div class="cherrie-cluster cherrie-cluster--item"><a class="cherrie-btn cherrie-btn--primary" href="index.html">쇼핑 계속하기</a></div></div>`;
    App.keepScenario(document.getElementById("layout"));
    document.getElementById("page-title").setAttribute("tabindex", "-1");
    document.getElementById("page-title").focus();
    App.updateCount();
  }

  /* ── 옆 칸: 주문 상품과 금액 ── */
  function row(k, v, mod) { return `<div class="app-sum__row${mod ? ` app-sum__row--${mod}` : ""}"><dt>${k}</dt><dd>${v}</dd></div>`; }
  function summary() {
    const t = current();
    const el = document.getElementById("summary");
    if (!el) return;
    el.innerHTML = `<h2 class="cherrie-heading cherrie-heading--3" id="sum-t">주문 상품 ${t.qty}개</h2><ul class="cherrie-list cherrie-list--divided">${t.live.map(i => `<li><div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">${esc(i.product.name)}${i.line.qty > 1 ? ` × ${i.line.qty}` : ""}</span><span class="cherrie-list__description">${esc([i.product.multi ? i.option.label : "", i.wrap.short || i.wrap.label, i.line.engraving ? `「${i.line.engraving}」` : ""].filter(Boolean).join(" · "))}</span></span><span class="cherrie-list__meta">${won(i.total)}</span></div></li>`).join("")}</ul>${t.infos.length > t.live.length ? `<p class="cherrie-text cherrie-text--sm cherrie-text--muted">품절된 상품 ${t.infos.length - t.live.length}개는 빼고 주문합니다.</p>` : ""}<dl class="app-sum cherrie-text">${row("상품 금액", won(t.orig))}${t.sale ? row("겨울 할인", `−${won(t.sale)}`, "minus") : ""}${t.couponOff ? row("쿠폰 할인", `−${won(t.couponOff)}`, "minus") : ""}${row("배송비", t.shipping ? won(t.shipping) : "무료")}${t.extra ? row(order.region === "제주특별자치도" ? "제주 추가 배송비" : "도서산간 추가 배송비", won(t.extra)) : ""}${row("결제할 금액", won(t.total), "total")}</dl><p class="cherrie-text cherrie-text--caption cherrie-text--subtle">무료 배송은 할인 뒤 상품 금액 ${won(data.shipping.freeFrom)} 이상일 때입니다. 추가 배송비는 무료 배송이어도 붙습니다.</p>`;
  }

  function render() {
    if (step === 0) stepAddress(); else if (step === 1) stepPay(); else stepConfirm();
    summary();
  }
  function goStep(i) {
    step = i;
    Cherrie.get(stepper).set(i);
    render();
    const h = panel.querySelector("h2");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    stepper.scrollIntoView({ block: "nearest" });
  }

  render();
  if (P.get("done") === "1") done(current());
});
