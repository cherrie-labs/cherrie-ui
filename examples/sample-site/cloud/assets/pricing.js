/* 요금제 쪽: 요금제 비교 표, 월 요금 계산기, 자주 묻는 질문.
   주소로 여는 상태: ?scenario=error(비교 표 첫 불러오기 실패)|long(긴 요금제 이름),
   ?plan=hobby|pro|team, ?build=빌드 분, ?band=대역폭 GB */
App.ready(() => {
  const F = Cherrie.format, esc = App.esc, S = App.scenario, Q = App.params, C = window.SampleContent;
  const $ = id => document.getElementById(id);
  const plans = C.plans(S);
  const won = v => v ? App.won(v) : "무료";

  /* ── 비교 표: 요금제가 열, 항목이 줄. 묶음(가격·포함 사용량·넘으면·지원)마다 tbody ── */
  const GROUPS = [
    ["가격", [["월 기본료", p => won(p.price)]]],
    ["포함 사용량", [["빌드 시간", p => `${F.number(p.buildMin)}분`], ["대역폭", p => `${F.number(p.bandwidth)}GB`], ["팀원", p => `${p.seats}명`], ["동시 빌드", p => `${p.concurrent}개`], ["로그 보관", p => `${p.logDays}일`]]],
    ["넘으면", [["빌드 시간 1분", p => p.overBuild ? `${p.overBuild}원` : "빌드 멈춤"], ["대역폭 1GB", p => p.overBand ? `${p.overBand}원` : "다음 달까지 느려짐"]]],
    ["지원", [["답변", p => p.support]]]
  ];
  function table() {
    return `<table class="cherrie-table app-plans"><caption class="cherrie-sr-only">요금제 비교(원, 부가세 별도)</caption><thead><tr><th scope="col" class="cherrie-table__sticky">항목</th>${plans.map(p => `<th scope="col">${esc(p.name)}</th>`).join("")}</tr></thead>${GROUPS.map(([g, rows]) => `<tbody><tr class="cherrie-table__group"><th scope="colgroup" colspan="${plans.length + 1}" class="cherrie-table__sticky"><span class="cherrie-table__group-name">${esc(g)}</span></th></tr>${rows.map(([name, val]) => `<tr><th scope="row" class="cherrie-table__sticky">${esc(name)}</th>${plans.map(p => `<td>${esc(val(p))}</td>`).join("")}</tr>`).join("")}</tbody>`).join("")}</table>`;
  }
  function loadPlans() {
    const box = $("plans-table");
    box.setAttribute("aria-busy", "true");
    App.request("plans", S === "error" ? 300 : 0).then(() => {
      box.removeAttribute("aria-busy");
      box.innerHTML = table();
    }, err => {
      box.removeAttribute("aria-busy");
      box.innerHTML = `<section class="cherrie-empty"><div class="cherrie-empty__mark"><i class="cherrie-icon" data-icon="warning-circle"></i></div><p class="cherrie-empty__title">요금제 표를 불러오지 못했습니다</p><p class="cherrie-empty__text">${esc(err.message)} 아래 계산기와 자주 묻는 질문은 그대로 씁니다.</p><div class="cherrie-empty__actions"><button type="button" class="cherrie-btn cherrie-btn--secondary" id="plans-retry">다시 불러오기</button></div></section>`;
      $("plans-retry").addEventListener("click", loadPlans);
    });
  }
  loadPlans();

  /* ── 월 요금 계산기 ── */
  const planSel = $("calc-plan"), buildBox = $("calc-build-box"), bandBox = $("calc-band-box");
  planSel.innerHTML = plans.map(p => `<option value="${p.id}">${esc(p.short || p.name)} · 월 ${won(p.price)}</option>`).join("");
  planSel.value = plans.some(p => p.id === Q.get("plan")) ? Q.get("plan") : "pro";
  const startBuild = Number(Q.get("build")), startBand = Number(Q.get("band"));
  /* 주소 값은 NumberInput API 로 넣는다(입력 칸 value 만 바꾸면 부품이 가진 값과 어긋난다) */
  if (Q.has("build") && startBuild >= 0 && startBuild <= 100000) Cherrie.numberInput.setValue(buildBox, startBuild);
  if (Q.has("band") && startBand >= 0 && startBand <= 50000) Cherrie.numberInput.setValue(bandBox, startBand);

  const read = (box, input) => {
    const v = Cherrie.numberInput.getValue(box);
    return v != null ? v : Number(String(input.value).replace(/[^\d]/g, "")) || 0;
  };
  /* 한 요금제의 월 요금. 취미는 넘어도 더 내지 않고(못 쓰고) 0원이다 */
  function cost(p, build, band) {
    const overBuild = Math.max(0, build - p.buildMin), overBand = Math.max(0, band - p.bandwidth);
    const extraBuild = p.overBuild ? overBuild * p.overBuild : 0, extraBand = p.overBand ? overBand * p.overBand : 0;
    return { overBuild, overBand, extraBuild, extraBand, total: p.price + extraBuild + extraBand, blocked: !p.overBuild && (overBuild > 0 || overBand > 0) };
  }
  function render() {
    const build = read(buildBox, $("calc-build")), band = read(bandBox, $("calc-band"));
    const p = plans.filter(x => x.id === planSel.value)[0];
    if (build > 100000 || band > 50000) {
      $("calc-result").innerHTML = '<div class="cherrie-alert cherrie-alert--warning" role="status"><i class="cherrie-icon" data-icon="warning"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">사용량을 확인해 주세요</div><div class="cherrie-alert__text">빌드 시간은 10만 분, 대역폭은 5만 GB까지 셉니다. 그보다 많이 쓰면 영업 문의로 견적을 받아 주세요.</div></div></div>';
      return;
    }
    const c = cost(p, build, band);
    /* 같은 사용량에서 더 싼 다른 요금제(멈추지 않는 것만) */
    const cheaper = plans.filter(x => x.id !== p.id).map(x => ({ p: x, c: cost(x, build, band) })).filter(x => !x.c.blocked && x.c.total < c.total).sort((a, b) => a.c.total - b.c.total)[0];
    $("calc-result").innerHTML = `<div class="cherrie-stack cherrie-stack--tight"><p class="cherrie-text cherrie-text--muted">월 예상 요금 · ${esc(p.short || p.name)}</p><p class="app-calc__count">${App.won(c.total)}</p></div><dl class="cherrie-metadata cherrie-metadata--horizontal"><div class="cherrie-metadata__item"><dt>월 기본료</dt><dd>${won(p.price)}</dd></div><div class="cherrie-metadata__item"><dt>넘은 빌드 시간</dt><dd>${c.overBuild ? `${F.number(c.overBuild)}분 · ${App.won(c.extraBuild)}` : "없음"}</dd></div><div class="cherrie-metadata__item"><dt>넘은 대역폭</dt><dd>${c.overBand ? `${F.number(c.overBand)}GB · ${App.won(c.extraBand)}` : "없음"}</dd></div><div class="cherrie-metadata__item"><dt>결제 금액</dt><dd>${App.won(Math.round(c.total * 1.1))}(부가세 10% 포함)</dd></div></dl>${c.blocked ? `<div class="cherrie-alert cherrie-alert--warning" role="status"><i class="cherrie-icon" data-icon="warning"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">취미 요금제의 포함 사용량을 넘습니다</div><div class="cherrie-alert__text">넘은 달에는 다음 달 1일까지 빌드가 멈추고 대역폭이 느려집니다. 사이트는 그대로 뜹니다.</div></div></div>` : ""}${cheaper ? `<p class="cherrie-text cherrie-text--sm cherrie-text--subtle">같은 사용량이면 ${esc(cheaper.p.short || cheaper.p.name)} 요금제가 월 ${App.won(cheaper.c.total)}로 ${App.won(c.total - cheaper.c.total)} 덜 나옵니다.</p>` : ""}`;
  }
  [buildBox, bandBox].forEach(b => b.addEventListener("cherrie-number-input:change", render));
  ["calc-build", "calc-band"].forEach(id => $(id).addEventListener("input", render));
  planSel.addEventListener("change", render);
  render();

  /* ── 자주 묻는 질문 ── */
  $("faq-list").innerHTML = C.faq.map((f, i) => `<details class="cherrie-accordion__item"${i === 0 ? " open" : ""}><summary class="cherrie-accordion__trigger"><span class="cherrie-accordion__title">${esc(f.q)}</span><i class="cherrie-icon cherrie-accordion__icon" data-icon="caret-down"></i></summary><div class="cherrie-accordion__inner"><div class="cherrie-accordion__content">${esc(f.a)}</div></div></details>`).join("");

  App.keepScenario();
});
