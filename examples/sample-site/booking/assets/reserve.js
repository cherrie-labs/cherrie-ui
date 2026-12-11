/* 예약 단계: 시간 확인 → 예약자 정보 → 결제 → 완료.
   주소: reserve.html?id=R01&date=2026-12-05&time=14:00&people=1
   상태를 바로 여는 값: &step=2(예약자 정보) &step=3(결제) &invalid=1(2단계에서 틀린 값으로 제출) &pay=fail(결제 거절) &done=1(완료)
   &hold=3(결제 단계의 자리 잡아 두기 시간을 3초로 줄여 끝나기 직전을 연다) &expired=1(시간이 지나 처음 단계로 돌아온 모습) */
App.boot((data, view) => {
  const H = BookingData.helpers, C = BookingCatalog, esc = App.esc, P = App.params;
  const l = data.byId[P.get("id") || "R01"];
  if (!l) {
    view.innerHTML = `<div class="cherrie-stack cherrie-stack--section">${App.emptyState({ icon: "magnifying-glass", title: "예약할 수업을 찾지 못했습니다", text: "찾기에서 수업과 시간을 다시 골라 주세요.",
  action: '<a class="cherrie-btn cherrie-btn--primary" href="index.html">수업 찾기</a>' })}</div>`;
    return;
  }
  const date = P.get("date") || "", time = P.get("time") || "";
  const people = Math.max(l.step, +P.get("people") || l.step);
  const slot = l.slots.filter(s => s.date === date && s.time === time)[0];
  const amt = H.price(l, people, slot);
  const back = `detail.html?id=${l.id}&date=${date}&people=${people}`;
  const clash = slot ? data.mine.filter(m => m.state === "upcoming" && H.overlap(slot, m.slot)) : [];
  const form = { name: "", phone: "", email: "", note: "" };
  const HOLD = 600;

  /* 결제 단계에서 자리를 잡아 두는 시간(초). 서버가 정하는 값이고 화면 시계는 안내다 */
  const holdSec = Math.max(1, +P.get("hold") || HOLD);

  let holdUntil = null;
  let expired = P.get("expired") === "1";
  const STEPS = [["시간 확인", "날짜·인원·금액"], ["예약자 정보", "이름과 연락처"], ["결제", "결제 수단"]];

  view.innerHTML =
    `<div class="cherrie-stack cherrie-stack--section"><div class="cherrie-heading-group"><h1 class="cherrie-heading cherrie-heading--1" id="title">예약하기</h1><p class="cherrie-heading__desc">${esc(l.name)}</p></div><ol class="cherrie-stepper" data-cherrie="stepper" id="stepper">${STEPS.map((s, i) => `<li class="cherrie-stepper__step"${i === 0 ? ' aria-current="step"' : ""}><span class="cherrie-stepper__marker"><span class="cherrie-stepper__num" aria-hidden="true">${i + 1}</span><svg class="cherrie-stepper__check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" pathLength="1"/></svg></span><span class="cherrie-stepper__body"><span class="cherrie-stepper__title">${s[0]}<span class="cherrie-sr-only cherrie-stepper__status" data-cherrie-part="status"> (${i === 0 ? "진행 중" : "예정"})</span></span><span class="cherrie-stepper__desc">${s[1]}</span></span></li>`).join("")}</ol><div class="cherrie-grid cherrie-grid--12 cherrie-grid--gap-section cherrie-grid--top"><section class="cherrie-grid__span-7" id="step" aria-labelledby="step-title" tabindex="-1"></section><aside class="cherrie-grid__span-5 app-summary" aria-label="예약 내용"><div class="cherrie-card app-book">${App.photo(l.photo, l.name, "16-9")}<div class="cherrie-card__head"><div><h2 class="cherrie-card__title">${esc(l.name)}</h2><div class="cherrie-card__meta">${esc(l.place)}</div></div></div><div class="cherrie-card__body"><dl class="cherrie-metadata cherrie-metadata--horizontal">${App.metaItem("날짜와 시간", slot ? App.span(slot) : "—")}${App.metaItem("인원", `${people}명`)}${App.metaItem("결제 금액", `<span class="cherrie-text cherrie-text--strong cherrie-text--tabular">${App.won(amt.total)}</span>${amt.discount ? `<span class="cherrie-text cherrie-text--sm cherrie-text--muted"> 단체 할인 −${App.won(amt.discount)}</span>` : ""}`)}</dl></div></div></aside></div></div>`;
  const stepper = document.getElementById("stepper");
  const box = document.getElementById("step");

  /* 그 사이에 자리가 찼거나 주소가 틀렸다 */
  if (!slot || slot.left < people) {
    box.innerHTML = App.emptyState({ tone: "danger", icon: "warning-circle", title: slot ? "그 사이에 자리가 찼습니다" : "그 시간대는 열려 있지 않습니다",
      text: slot ? `${App.span(slot)}에 남은 자리가 ${slot.left}개라 ${people}명은 예약할 수 없습니다. 다른 시간대를 골라 주세요.` : "날짜나 시각이 바뀌었습니다. 수업 화면에서 시간대를 다시 골라 주세요.",
      action: `<a class="cherrie-btn cherrie-btn--secondary" href="${back}">시간대 다시 고르기</a>` });
    App.keepScenario(box);
    return;
  }

  /* 세 단계의 행동 줄은 같은 꼴이다: 되돌아가는 글자 단추는 왼쪽, 다음으로 가는 주 단추는 오른쪽 끝 */
  function actions(back, next) { return `<div class="cherrie-cluster cherrie-cluster--item cherrie-cluster--between app-step-actions">${back}${next}</div>`; }
  function title(t) { return `<h2 class="cherrie-heading cherrie-heading--2" id="step-title">${t}</h2>`; }
  function go(i, focus) {
    Cherrie.get(stepper).set(Math.min(i, 3));
    [step1, step2, step3, done][i]();
    App.keepScenario(box);
    if (focus !== false) box.focus();
  }

  function step1() {
    const note = expired ? '<div class="cherrie-alert cherrie-alert--warning" role="alert"><i class="cherrie-icon" data-icon="timer"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">자리를 잡아 둔 10분이 지났습니다</div>' +
        '<div class="cherrie-alert__text">결제를 마치지 못해 자리를 풀었습니다. 남은 자리가 그새 바뀌었을 수 있으니 시간을 확인하고 다시 진행해 주세요. 입력한 예약자 정보는 그대로 있습니다.</div></div></div>' : "";
    expired = false;
    box.innerHTML = `<div class="app-step">${title("시간 확인")}${note}<dl class="cherrie-metadata cherrie-metadata--horizontal">${App.metaItem("날짜와 시간", `${App.span(slot)} (${App.dayWord(slot.date, data.TODAY)})`)}${App.metaItem("인원", `${people}명, 남은 자리 ${slot.left}개`)}${App.metaItem("금액", `${App.won(amt.unit)} × ${people}명${amt.discount ? ` − 단체 할인 ${App.won(amt.discount)}` : ""} = ${App.won(amt.total)}`)}${App.metaItem("환불", esc(`${H.refund(slot.date, amt.total).rule.label}: ${H.refund(slot.date, amt.total).rule.text}`))}</dl>${clash.length ? `<div class="cherrie-alert cherrie-alert--warning" role="status"><i class="cherrie-icon" data-icon="warning"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">이미 예약한 시간과 겹칩니다</div><div class="cherrie-alert__text">${clash.map(m => `「${esc(m.item.name)}」 ${App.span(m.slot)}`).join(", ")}. 두 곳에 모두 갈 수 있는지 확인해 주세요.</div></div></div>` : ""}${slot.nextDay ? `<div class="cherrie-alert" role="status"><i class="cherrie-icon" data-icon="info"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">자정을 넘기는 대여입니다</div><div class="cherrie-alert__text">${App.day(slot.date)} ${slot.time}에 시작해 다음 날 ${slot.end}에 끝납니다. 건물 정문은 23:00에 닫혀 옆문 번호를 문자로 보내 드립니다.</div></div></div>` : ""}${slot.left === 1 ? '<div class="cherrie-alert" role="status"><i class="cherrie-icon" data-icon="info"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">마지막 1자리입니다</div><div class="cherrie-alert__text">결제 단계에 들어가면 10분 동안 자리를 잡아 둡니다.</div></div></div>' : ""}${actions(`<a class="cherrie-btn cherrie-btn--text" href="${back}">시간 바꾸기</a>`, '<button type="button" class="cherrie-btn cherrie-btn--primary" id="next1">예약자 정보 입력</button>')}</div>`;
    document.getElementById("next1").addEventListener("click", () => { go(1); });
  }

  function step2() {
    box.innerHTML = `<div class="app-step">${title("예약자 정보")}<form class="cherrie-form-layout" data-cherrie="field-validate" id="who" novalidate aria-labelledby="step-title"><div class="cherrie-form-layout__row"><div class="cherrie-field" data-cherrie-part="field"><label class="cherrie-field__label" for="w-name">이름</label><input class="cherrie-input" id="w-name" name="name" type="text" autocomplete="name" required maxlength="40" value="${esc(form.name)}" data-error-missing="예약자 이름을 입력해 주세요."></div><div class="cherrie-field" data-cherrie-part="field"><label class="cherrie-field__label" for="w-phone">휴대폰 번호</label><input class="cherrie-input" id="w-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required pattern="01[016789]-?[0-9]{3,4}-?[0-9]{4}" placeholder="010-1234-5678" value="${esc(form.phone)}" aria-describedby="w-phone-help" data-error-missing="휴대폰 번호를 입력해 주세요. 예약 확인 문자를 보냅니다." data-error-invalid="휴대폰 번호를 010-1234-5678 꼴로 입력해 주세요."><div class="cherrie-field__help" id="w-phone-help">공방이 하루 전에 확인 문자를 보냅니다.</div></div></div><div class="cherrie-field" data-cherrie-part="field"><label class="cherrie-field__label" for="w-mail">이메일 <span class="cherrie-field__opt">(선택)</span></label><input class="cherrie-input" id="w-mail" name="email" type="email" autocomplete="email" placeholder="name@example.com" value="${esc(form.email)}" aria-describedby="w-mail-help" data-error-invalid="이메일 주소를 name@example.com 꼴로 입력해 주세요."><div class="cherrie-field__help" id="w-mail-help">영수증을 받을 주소입니다.</div></div><div class="cherrie-field" data-cherrie-part="field"><label class="cherrie-field__label" for="w-note">공방에 남길 말 <span class="cherrie-field__opt">(선택)</span></label><textarea class="cherrie-input" id="w-note" name="note" rows="3" maxlength="200" aria-describedby="w-note-c">${esc(form.note)}</textarea><div class="cherrie-field__count" id="w-note-c">${form.note.length} / 200</div></div><label class="cherrie-check"><input type="checkbox" id="w-agree" name="agree" required data-error-missing="환불 규정을 읽고 체크해 주세요."><span class="cherrie-check__box"><svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg></span><span>환불 규정을 읽었습니다(3일 전까지 전액, 1~2일 전 50%, 당일 없음)</span></label>${actions('<button type="button" class="cherrie-btn cherrie-btn--text" id="prev2">이전</button>', '<button type="submit" class="cherrie-btn cherrie-btn--primary">결제로 넘어가기</button>')}</form></div>`;
    /* field-validate 가 먼저 submit 을 듣게 한다. 우리 처리기가 먼저 붙으면 검증 전에 다음 단계로 넘어간다(README 결함 표) */
    Cherrie.get("who");
    const f = document.getElementById("who");
    const note = document.getElementById("w-note");
    note.addEventListener("input", () => { document.getElementById("w-note-c").textContent = `${note.value.length} / 200`; });
    document.getElementById("prev2").addEventListener("click", () => { keep(); go(0); });
    f.addEventListener("submit", e => {
      if (e.defaultPrevented) return;
      e.preventDefault();
      keep();
      go(2);
    });
    function keep() { form.name = f.name.value.trim(); form.phone = f.phone.value.trim(); form.email = f.email.value.trim(); form.note = note.value; }
  }

  function step3() {
    const fail = P.get("pay") === "fail";
    /* 결제 금액은 예약 내용 요약 카드와 결제 단추(「55,000원 결제」)가 말한다. 단계 본문에 다시 적지 않는다 */
    if (!holdUntil) holdUntil = Date.now() + holdSec * 1000;
    const left = Math.ceil((holdUntil - Date.now()) / 1000);
    if (left <= 0) { release(); return; }
    box.innerHTML = `<div class="app-step">${title("결제")}<div class="cherrie-alert app-hold" role="status"><i class="cherrie-icon" data-icon="timer"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">결제를 마칠 때까지 자리를 ${holdSec >= 60 ? `${Math.round(holdSec / 60)}분` : `${holdSec}초`} 동안 잡아 둡니다</div><div class="cherrie-timer cherrie-timer--sm app-hold__timer" data-cherrie="timer" data-mode="countdown" data-duration="${left}" data-timer-autostart data-end-label="자리를 잡아 둔 시간이 끝났습니다"><span class="cherrie-text cherrie-text--sm cherrie-text--muted">남은 시간</span><output class="cherrie-timer__display" role="timer" data-timer-display></output></div></div></div><dl class="cherrie-metadata cherrie-metadata--horizontal">${App.metaItem("예약자", esc(form.name || "—") + (form.phone ? `, ${esc(form.phone)}` : ""))}</dl><fieldset class="cherrie-choice-group"><legend>결제 수단</legend>${[["card", "신용·체크카드", true], ["bank", "계좌 이체", false], ["phone", "휴대폰 결제(10만 원까지)", false, amt.total > 100000]].map(m => `<label class="cherrie-radio"><input type="radio" name="pay" value="${m[0]}"${m[2] ? " checked" : ""}${m[3] ? " disabled" : ""}><span class="cherrie-radio__dot"></span><span>${m[1]}${m[3] ? " (금액이 넘어 고를 수 없음)" : ""}</span></label>`).join("")}</fieldset><div id="pay-msg" aria-live="polite"></div>${actions('<button type="button" class="cherrie-btn cherrie-btn--text" id="prev3">이전</button>', `<button type="button" class="cherrie-btn cherrie-btn--primary" id="pay">${App.won(amt.total)} 결제</button>`)}</div>`;
    document.getElementById("prev3").addEventListener("click", () => { go(1); });
    box.querySelector(".app-hold__timer").addEventListener("cherrie-timer:end", () => {
      /* 결제 요청이 나간 뒤라면 그 결과를 기다린다 */
      if (document.getElementById("pay").getAttribute("aria-busy") !== "true") release();
    });
    let tries = 0;
    document.getElementById("pay").addEventListener("click", function () {
      const btn = this;
      if (btn.getAttribute("aria-busy") === "true") return;
      tries++;
      btn.setAttribute("aria-busy", "true");
      btn.innerHTML = '<span class="cherrie-spinner" aria-hidden="true"></span><span class="cherrie-btn__label">결제하는 중</span>';
      document.getElementById("prev3").disabled = true;
      document.getElementById("pay-msg").innerHTML = '<span class="cherrie-loading" role="status"><span class="cherrie-spinner cherrie-spinner--md cherrie-spinner--accent" aria-hidden="true"></span>카드사 승인을 기다리고 있습니다. 창을 닫지 마세요.</span>';
      setTimeout(() => {
        if (fail && tries === 1) {
          btn.removeAttribute("aria-busy");
          btn.textContent = "다시 결제";
          document.getElementById("prev3").disabled = false;
          document.getElementById("pay-msg").innerHTML = '<div class="cherrie-alert cherrie-alert--danger" role="alert"><i class="cherrie-icon" data-icon="warning-circle"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">카드사가 결제를 거절했습니다</div>' +
            '<div class="cherrie-alert__text">한도나 카드 정보를 확인한 뒤 다시 결제하거나, 다른 결제 수단을 골라 주세요. 자리는 남은 시간 동안 그대로 잡아 둡니다.</div></div></div>';
          return;
        }
        go(3);
      }, 1600);
    });
  }

  function release() {
    holdUntil = null; expired = true;
    go(0);
  }

  function done() {
    const rid = `JR-${48500 + (l.id.charCodeAt(2) * 7 + people) % 99}`;
    document.getElementById("title").textContent = "예약했습니다";
    box.innerHTML = `<div class="app-step"><div class="cherrie-alert cherrie-alert--success" role="status"><i class="cherrie-icon" data-icon="check-circle"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">${App.span(slot)}, ${people}명 예약이 끝났습니다</div><div class="cherrie-alert__text">${form.phone ? `${esc(form.phone)}로 ` : ""}확인 문자를 보냈습니다. 하루 전에 공방이 다시 알려 드립니다.</div></div></div><dl class="cherrie-metadata cherrie-metadata--horizontal" data-cherrie="metadata-list"><div class="cherrie-metadata__item"><dt>예약 번호</dt><dd><span class="cherrie-metadata__value"><span>${rid}</span><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-metadata__copy" data-copy="${rid}" aria-label="예약 번호 복사"><i class="cherrie-icon" data-icon="copy"></i></button></span></dd></div>${App.metaItem("날짜와 시간", App.span(slot))}${App.metaItem("장소", esc(l.place))}${App.metaItem("결제 금액", App.won(amt.total))}</dl><div class="cherrie-cluster cherrie-cluster--item"><button type="button" class="cherrie-btn cherrie-btn--secondary" id="ics"><i class="cherrie-icon" data-icon="calendar-blank" aria-hidden="true"></i>일정에 추가</button><a class="cherrie-btn cherrie-btn--primary" href="mine.html">내 예약 보기</a></div></div>`;
    document.getElementById("ics").addEventListener("click", () => {
      function stamp(d, t) { return `${d.replace(/-/g, "")}T${t.replace(":", "")}00`; }
      const endDate = slot.nextDay ? H.addDays(slot.date, 1) : slot.date;
      const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//jari-sample//KO", "BEGIN:VEVENT", `UID:${rid}@jari.example`,
        `DTSTART;TZID=Asia/Seoul:${stamp(slot.date, slot.time)}`, `DTEND;TZID=Asia/Seoul:${stamp(endDate, slot.end)}`,
        `SUMMARY:${l.name}`, `LOCATION:${l.place}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
      a.download = `${rid}.ics`;
      a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); }, 1000);
      Cherrie.get("toast-region").show({ tone: "success", title: "일정 파일을 내려받았습니다", text: `${rid}.ics를 열면 캘린더에 들어갑니다.` });
    });
  }

  /* 주소로 바로 여는 상태 */
  const start = +P.get("step") || 1;
  if (P.get("done")) { form.name = "김예린"; form.phone = "010-2481-0937"; go(3, false); return; }
  if (start >= 3) { form.name = "김예린"; form.phone = "010-2481-0937"; }
  go(expired ? 0 : Math.min(start, 3) - 1, false);
  if (start === 2 && P.get("invalid")) {
    const f = document.getElementById("who");
    f.phone.value = "010-12";
    f.email.value = "yerin@";
    f.requestSubmit();
  }
}, { errorTitle: "예약 정보를 불러오지 못했습니다" });
