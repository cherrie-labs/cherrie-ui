/* 제품 소개 쪽(배포): 기능 목록, 배포 흐름 단계, CLI·설정 파일 예제 탭, 함께 쓰는 상품.
   주소로 여는 상태: ?lang=cli|config|ci|node|curl, ?step=1~5 */
App.ready(() => {
  const esc = App.esc, Q = App.params, V = window.SampleService, C = window.SampleContent;
  const $ = id => document.getElementById(id);

  App.photo($("svc-photo"), "business", 6);

  $("feature-list").innerHTML = V.features.map(f => `<li><span class="app-service__icon"><i class="cherrie-icon" data-icon="${f.icon}"></i></span><div class="cherrie-stack cherrie-stack--tight"><h3 class="cherrie-heading cherrie-heading--3">${esc(f.title)}</h3><p class="cherrie-text cherrie-text--muted">${esc(f.desc)}</p></div></li>`).join("");

  /* ── 배포 흐름 ── */
  const CHECK = '<svg class="cherrie-stepper__check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" pathLength="1"/></svg>';
  const stepper = $("flow-stepper"), prev = $("flow-prev"), next = $("flow-next");
  stepper.innerHTML = V.flow.map((s, i) => `<li class="cherrie-stepper__step"><span class="cherrie-stepper__marker"><span class="cherrie-stepper__num" aria-hidden="true">${i + 1}</span>${CHECK}</span><span class="cherrie-stepper__body"><span class="cherrie-stepper__title">${esc(s.title)}<span class="cherrie-sr-only cherrie-stepper__status" data-cherrie-part="status"> (뒤 단계)</span></span><span class="cherrie-stepper__desc">${esc(s.desc)}</span></span></li>`).join("");
  function show(i) {
    const s = V.flow[i];
    Cherrie.get(stepper).set(i);
    $("flow-card").innerHTML = `<div class="cherrie-card__head"><div><h3 class="cherrie-card__title">${i + 1}. ${esc(s.title)}</h3><div class="cherrie-card__meta">${esc(s.desc)}</div></div></div><div class="cherrie-stack cherrie-stack--group"><p class="cherrie-text">${esc(s.body)}</p><figure class="cherrie-code-block cherrie-code-block--wrap" data-cherrie="code-block" data-lang="json" data-lang-label="기록 예"><pre><code>${esc(s.code)}</code></pre></figure></div>`;
    $("flow-pos").textContent = `${i + 1} / ${V.flow.length}단계`;
    prev.disabled = i === 0; next.disabled = i === V.flow.length - 1;
  }
  prev.addEventListener("click", () => { show(Math.max(0, Cherrie.get(stepper).get() - 1)); if (prev.disabled) next.focus(); });
  next.addEventListener("click", () => { show(Math.min(V.flow.length - 1, Cherrie.get(stepper).get() + 1)); if (next.disabled) prev.focus(); });
  show(Math.min(V.flow.length, Math.max(1, Number(Q.get("step")) || 1)) - 1);

  /* ── 예제: 탭 묶음을 통째로 만들어 넣는다(bundle 의 관찰자가 새 탭 묶음에 동작을 붙인다) ── */
  const want = V.code.some(c => c.id === Q.get("lang")) ? Q.get("lang") : V.code[0].id;
  $("code-tabs").innerHTML = `<div class="cherrie-tabs" data-cherrie="tabs"><div class="cherrie-tabs__list" role="tablist" aria-label="예제 종류">${V.code.map(c => `<button type="button" class="cherrie-tabs__tab" role="tab" id="tab-${c.id}" aria-selected="${c.id === want}" aria-controls="panel-${c.id}"${c.id === want ? "" : ' tabindex="-1"'}>${esc(c.label)}</button>`).join("")}</div>${V.code.map(c => `<div class="cherrie-tabs__panel" role="tabpanel" id="panel-${c.id}" aria-labelledby="tab-${c.id}"${c.id === want ? "" : " hidden"}><figure class="cherrie-code-block cherrie-code-block--numbered" data-cherrie="code-block"${c.file ? ` data-file="${c.file}"` : ""} data-lang="${c.lang}"${c.langLabel ? ` data-lang-label="${c.langLabel}"` : ""}><pre><code>${esc(c.code)}</code></pre></figure></div>`).join("")}</div>`;

  /* ── 함께 쓰는 상품: 사진 + 이름 + 한 줄 ── */
  const RELATED = [
    { name: "모니터링", photo: 0, href: "pricing.html#plans" },
    { name: "로그", photo: 2, href: "pricing.html#plans" },
    { name: "데이터베이스", photo: 7, href: "pricing.html#plans" }
  ];
  const desc = n => (C.products.concat(C.services).filter(p => p.name === n)[0] || {}).desc || "";
  $("related-grid").innerHTML = RELATED.map((r, i) => `<a class="cherrie-card cherrie-card--interactive app-post" href="${r.href}"><div class="cherrie-aspect cherrie-aspect--16-9" id="rel-photo-${i}" role="img" aria-label="사진 자리"><span class="cherrie-aspect__placeholder"><i class="cherrie-icon" data-icon="image"></i></span></div><h3 class="cherrie-card__title">${esc(r.name)}</h3><div class="cherrie-card__body">${esc(desc(r.name))}</div></a>`).join("");
  RELATED.forEach((r, i) => App.photo($(`rel-photo-${i}`), "business", r.photo, { decorative: true }));

  App.keepScenario();
});
