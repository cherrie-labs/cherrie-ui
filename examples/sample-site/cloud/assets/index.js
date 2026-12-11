/* 첫 쪽: 핵심 상품, 제품 화면 모형(배포 목록), 부가 서비스, 강점, 이용 사례, 소식.
   주소로 여는 상태: ?scenario=empty|error|long */
App.ready(() => {
  const F = Cherrie.format, esc = App.esc, S = App.scenario, C = window.SampleContent;
  const $ = id => document.getElementById(id);
  const CHECK = '<svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>';
  const check = (on, label) => `<label class="cherrie-check"><input type="checkbox"${on ? " checked" : ""} aria-label="${esc(label)}"><span class="cherrie-check__box">${CHECK}</span></label>`;
  const badge = (tone, text) => `<span class="cherrie-badge${tone ? ` cherrie-badge--${tone}` : ""}"><span class="cherrie-badge__dot"></span>${esc(text)}</span>`;

  /* ── 핵심 상품 셋 ── */
  $("products").innerHTML = C.products.map(p => `<a class="cherrie-card cherrie-card--interactive app-product" href="${p.href}"><div class="cherrie-card__head"><div class="cherrie-cluster cherrie-cluster--tight"><h2 class="cherrie-card__title">${esc(p.name)}</h2>${p.badge ? `<span class="cherrie-badge cherrie-badge--accent">${esc(p.badge)}</span>` : ""}</div><span class="app-product__go" aria-hidden="true"><i class="cherrie-icon" data-icon="arrow-right"></i></span></div><div class="cherrie-card__body">${esc(p.desc)}</div></a>`).join("");

  /* ── 제품 화면 모형: 배포 목록 ── */
  const rows = SampleDeploys.rows(S);
  const STATE = { ok: ["success", "성공"], failed: ["danger", "실패"], building: ["info", "빌드 중"], canceled: ["", "취소"] };
  const took = sec => sec == null ? "—" : sec >= 3600 ? `${Math.floor(sec / 3600)}시간 ${Math.floor(sec % 3600 / 60)}분` : sec >= 60 ? `${Math.floor(sec / 60)}분 ${sec % 60}초` : `${sec}초`;
  const okCount = rows.filter(r => r.state === "ok").length;
  const body = S === "error"
    ? '<tr class="cherrie-table__empty"><td colspan="8"><div class="cherrie-alert cherrie-alert--danger app-mock__alert"><i class="cherrie-icon" data-icon="warning-circle"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">배포 목록을 불러오지 못했습니다</div><div class="cherrie-alert__text">빌드 서버 응답이 늦습니다. 잠시 뒤 다시 조회해 주세요.</div><div class="cherrie-alert__actions"><span class="cherrie-btn cherrie-btn--secondary">다시 조회</span></div></div></div></td></tr>'
    : rows.length
      ? rows.map(r => `<tr${r.checked ? ' aria-selected="true"' : ""}><td class="cherrie-table__select">${check(r.checked, `${r.service} ${r.commit} 고르기`)}</td><td><span class="cherrie-table__primary">${esc(r.service)}</span></td><td class="cherrie-table__nowrap app-col-mid"><span class="cherrie-badge">${esc(r.env)}</span></td><td class="app-col-wide"><code class="app-mock__commit">${r.commit}</code><span class="cherrie-table__sub">${esc(r.message)}</span></td><td class="cherrie-table__nowrap">${badge(STATE[r.state][0], STATE[r.state][1])}</td><td class="cherrie-table__num cherrie-table__nowrap app-col-wide">${took(r.seconds)}</td><td class="cherrie-table__nowrap app-col-wide">${esc(r.by)}</td><td class="cherrie-table__nowrap">${F.date(r.at)}</td></tr>`).join("")
      : '<tr class="cherrie-table__empty"><td colspan="8"><section class="cherrie-empty cherrie-empty--compact"><div class="cherrie-empty__mark"><i class="cherrie-icon" data-icon="rocket-launch"></i></div><p class="cherrie-empty__title">아직 배포가 없습니다</p><p class="cherrie-empty__text">저장소를 연결하고 기본 브랜치에 푸시하면 첫 배포가 여기에 나옵니다.</p></section></td></tr>';
  $("mock").innerHTML =
    `<div class="app-mock__head"><span class="cherrie-badge cherrie-badge--info">팀</span><span class="cherrie-text cherrie-text--strong">shop-front</span><span class="cherrie-text cherrie-text--sm cherrie-text--subtle">서울 리전 · 서비스 4개</span></div>
    <div class="cherrie-tabs"><div class="cherrie-tabs__list" role="tablist" aria-label="배포 상태"><button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="true">전체</button><button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="false" tabindex="-1">실패 <span class="cherrie-badge cherrie-badge--count">${rows.filter(r => r.state === "failed").length}</span></button><button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="false" tabindex="-1">진행 중</button></div></div>
    <div class="app-mock__filter"><span class="cherrie-text cherrie-text--strong">기간</span><div class="cherrie-select-wrap" data-cherrie="select"><select class="cherrie-select" aria-label="기간 고르기"><option>최근 7일</option></select><i class="cherrie-icon" data-icon="caret-down"></i></div><input class="cherrie-input" value="2026-11-28" aria-label="시작일"><span aria-hidden="true">~</span><input class="cherrie-input" value="2026-12-04" aria-label="끝일"><span class="cherrie-btn cherrie-btn--primary">조회</span></div>
    <div class="app-mock__tools"><span class="cherrie-btn cherrie-btn--secondary"><i class="cherrie-icon" data-icon="download-simple"></i>내보내기</span><span class="cherrie-btn cherrie-btn--secondary"><i class="cherrie-icon" data-icon="funnel"></i>거르기</span><span class="cherrie-text cherrie-text--sm cherrie-text--muted app-mock__sum">${rows.length ? `${F.number(rows.length)}건 · 성공 ${F.number(okCount)}건` : "0건"}</span></div>
    <div class="cherrie-table-wrap app-mock__table"><table class="cherrie-table"><caption class="cherrie-sr-only">배포 목록</caption><thead><tr><th scope="col" class="cherrie-table__select">${check(false, "모두 고르기")}</th><th scope="col">서비스</th><th scope="col" class="app-col-mid">환경</th><th scope="col" class="app-col-wide">커밋</th><th scope="col">상태</th><th scope="col" class="cherrie-table__num app-col-wide">소요 시간</th><th scope="col" class="app-col-wide">배포자</th><th scope="col">시각</th></tr></thead><tbody>${body}</tbody></table></div>`;

  /* ── 부가 서비스 여덟 ── */
  $("service-grid").innerHTML = C.services.map(s => `<a class="cherrie-card cherrie-card--interactive app-service" href="pricing.html#plans"><div class="cherrie-card__head"><h3 class="cherrie-card__title">${esc(s.name)}</h3><span class="cherrie-tag">${esc(s.kind)}</span></div><div class="cherrie-card__body">${esc(s.desc)}</div><div class="cherrie-card__end app-service__end"><span class="cherrie-text cherrie-text--sm cherrie-text--muted">자세히 보기</span><span class="app-service__icon"><i class="cherrie-icon" data-icon="${s.icon}"></i></span></div></a>`).join("");

  /* ── 강점 넷(카드 상자 없이 아이콘·제목·글) ── */
  $("strengths").innerHTML = C.strengths.map(s => `<div class="app-strength cherrie-stack cherrie-stack--item"><span class="app-strength__icon"><i class="cherrie-icon" data-icon="${s.icon}"></i></span><h3 class="cherrie-heading cherrie-heading--3">${esc(s.title)}</h3><p class="cherrie-text cherrie-text--muted">${esc(s.desc)}</p></div>`).join("");

  /* ── 이용 사례 넷: 사진(16:9) + 업종 + 쓰는 상품 + 한 문단 ── */
  $("case-grid").innerHTML = C.cases.map((c, i) => `<article class="cherrie-card app-case" aria-labelledby="case-${i}"><div class="cherrie-aspect cherrie-aspect--16-9 app-case__photo" id="case-photo-${i}" role="img" aria-label="${esc(c.industry)} 사진 자리"><span class="cherrie-aspect__placeholder"><i class="cherrie-icon" data-icon="image"></i></span></div><div class="cherrie-stack cherrie-stack--tight"><h3 class="cherrie-card__title" id="case-${i}">${esc(c.industry)}</h3><div class="cherrie-cluster cherrie-cluster--tight">${c.uses.map(u => `<span class="cherrie-tag">${esc(u)}</span>`).join("")}</div></div><div class="cherrie-card__body">${esc(c.text)}</div></article>`).join("");
  C.cases.forEach((c, i) => App.photo($(`case-photo-${i}`), "business", c.photo));

  /* ── 소식: 공지(불러오기 흉내. ?scenario=error 는 첫 시도 실패, empty 는 글 없음) ── */
  function noticeList() {
    const list = S === "empty" ? [] : C.notices(S);
    if (!list.length) return '<div class="cherrie-list cherrie-list--card"><section class="cherrie-empty cherrie-empty--compact"><div class="cherrie-empty__mark"><i class="cherrie-icon" data-icon="bell"></i></div><p class="cherrie-empty__title">새 공지가 없습니다</p><p class="cherrie-empty__text">점검 일정과 새 리전 소식은 공지가 생기면 이 자리와 맨 위 띠에 함께 띄웁니다.</p></section></div>';
    return `<ul class="cherrie-list cherrie-list--card cherrie-list--divided">${list.map(n => {
      const t = Date.parse(`${n.date}T09:00:00+09:00`);
      const fresh = C.NOW - t < C.NEW_DAYS * 86400000;
      return `<li><a class="cherrie-list__row" href="#news"><span class="cherrie-list__body"><span class="cherrie-list__title">${esc(n.title)}${fresh ? ' <span class="cherrie-badge cherrie-badge--accent">새 글</span>' : ""}</span></span><span class="cherrie-list__meta">${App.at(t)}</span></a></li>`;
    }).join("")}</ul>`;
  }
  function loadNotices() {
    const box = $("notices");
    box.setAttribute("aria-busy", "true");
    box.innerHTML = `<ul class="cherrie-list cherrie-list--card cherrie-list--divided">${[0, 1, 2].map(() => '<li><div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-skeleton cherrie-skeleton--text"></span></span></div></li>').join("")}</ul>`;
    App.request("notices", S === "error" ? 300 : 0).then(() => {
      box.removeAttribute("aria-busy");
      box.innerHTML = noticeList();
    }, err => {
      box.removeAttribute("aria-busy");
      box.innerHTML = `<div class="cherrie-alert cherrie-alert--danger" role="alert"><i class="cherrie-icon" data-icon="warning-circle"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">공지를 불러오지 못했습니다</div><div class="cherrie-alert__text">${esc(err.message)} 다시 불러오면 대개 바로 보입니다.</div><div class="cherrie-alert__actions"><button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" id="notice-retry">다시 불러오기</button></div></div></div>`;
      $("notice-retry").addEventListener("click", loadNotices);
    });
  }
  loadNotices();

  $("posts").innerHTML = C.posts.map((p, i) => `<a class="cherrie-card cherrie-card--interactive app-post" href="service.html"><div class="cherrie-aspect cherrie-aspect--16-9" id="post-photo-${i}" role="img" aria-label="글 사진 자리"><span class="cherrie-aspect__placeholder"><i class="cherrie-icon" data-icon="image"></i></span></div><div class="cherrie-stack cherrie-stack--tight"><span class="cherrie-text cherrie-text--sm cherrie-text--subtle">${esc(p.kind)} · ${App.at(Date.parse(`${p.date}T09:00:00+09:00`))}</span><h4 class="cherrie-card__title">${esc(p.title)}</h4></div><div class="cherrie-card__body">${esc(p.desc)}</div></a>`).join("");
  C.posts.forEach((p, i) => App.photo($(`post-photo-${i}`), "business", p.photo, { decorative: true }));

  App.keepScenario();
});
