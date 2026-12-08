/* 기초 쪽: 토큰(개요) · 색 · 글자 · 간격 · 모서리 · 그림자 · 움직임 · 아이콘 · 레이아웃 · 접근성.
   값은 data.js 의 tokens.json 사본, 글은 README.md 의 절(guides.foundations.rules), 새 토큰은 CHANGELOG.md 「새로 생긴 것」의 토큰 줄이다.
   표는 이름 칸에 CopyButton(복사되는 글자는 CSS 변수 꼴 --이름)을 두고, 600px 미만 감싸개 폭에서는 행이 목록 모양으로 쌓인다(ui-table--stack).
   표는 본문 폭(680) 안에 맞추고, 남는 폭을 가질 열은 하나(기본은 끝 열 「쓰임」)이며 다른 열은 줄을 바꾸지 않는다. 색 쪽 역할 표는 견본 칩·이름·쓰임 한 줄만 보이고
   밝음·어두움 값과 대비는 펼친 상세 행에 둔다. 600px 미만에서는 두 테마 값이 쓰임 앞 줄에 나온다(tools/capture/test-token-pages.mjs 가 잰다).
   600px 미만 감싸개 폭에서는 새 토큰 카드와 README 두 절의 본문을 Accordion 으로 접는다(foldSection). 주소 #id 가 그 안을 가리키면 펼친다.
   행마다 id="token-<이름>"(글자 스타일은 token-type-<이름>)이 있어 ⌘K 검색이 그 행으로 온다. */
(() => {
  const A = window.SystemApp, S = window.SystemDoc;
  const esc = A.esc, inline = S.inline, code = A.code;
  const THEME_KO = { light: "밝음", dark: "어두움" };
  const PAGES = {
    color: { href: "foundations-color.html", title: "색" }, type: { href: "foundations-type.html", title: "글자" },
    space: { href: "foundations-space.html", title: "간격과 밀도" }, radius: { href: "foundations-radius.html", title: "모서리" },
    shadow: { href: "foundations-shadow.html", title: "그림자" }, motion: { href: "foundations-motion.html", title: "움직임" },
    icons: { href: "foundations-icons.html", title: "아이콘" }, layout: { href: "foundations-layout.html", title: "레이아웃" },
    accessibility: { href: "foundations-accessibility.html", title: "접근성" }
  };
  /* tokens.json 묶음 → 기초 쪽(build.py 의 TOKEN_PAGES 와 같은 표) */
  const KIND_PAGE = { color: "color", type: "type", spacing: "space", role: "space", radius: "radius", shadow: "shadow", size: "layout" };

  let D;
  function setup(data) {
    D = data;
  }

  /* ── 조각 ── */
  /* 이름 칸: 복사 단추 + 새 토큰 표시. id 는 검색이 오는 자리 */
  function nameCell(n, id, copy, sub) {
    return `<span class="ui-table__primary" id="token-${esc(id || n)}">${S.copyName(n, copy || `--${n}`)}</span>${sub ? `<span class="ui-table__sub">${sub}</span>` : ""}`;
  }
  function H(s) { return { html: s }; }
  /* 「더한 판」 칸은 「판 2」처럼 짧아 열이 좁다. 열 제목이 두 줄로 꺾이지 않게 한다 */
  const RELEASE_HEAD = { html: '<span class="ui-table__nowrap">더한 판</span>', label: "더한 판" };
  /* 기초 쪽 표의 폭 규칙: 본문 폭(680) 안에 맞고, 남는 폭을 가질 열은 하나(기본은 끝 열 「쓰임」)다. 다른 열은 내용 폭이다.
     첫 열(이름 + 새 토큰 배지)은 꺾지 않는다. 꺾으면 남는 폭 열에 눌려 배지가 이름 아래 줄로 내려간다 */
  function tokenTable(caption, head, rows, opts) {
    return S.table(head, rows, Object.assign({ caption, narrow: i => i === 0 ? "title" : "block", primary: head.length - 1, nowrap: i => i === 0 }, opts || {}));
  }
  function muted(s) { return `<p class="ui-text ui-text--sm ui-text--muted">${s}</p>`; }
  function count(n) { return `<span class="ui-text ui-text--sm ui-text--subtle ui-text--tabular">${n}</span>`; }
  function sub(title, body, id) { return `<div class="ui-stack ui-stack--group"><h3 class="ui-heading ui-heading--3"${id ? ` id="${esc(id)}"` : ""}>${title}</h3>${body}</div>`; }
  /* 쪽 머리 · 절들. 쪽 틀 본문(ui-page__body)이 덩어리 사이를 gap-section 으로 둔다 */
  function wrap(head, body) { return `${head}${body}`; }

  /* README 의 절: 쪽 머리 설명은 첫 절의 첫 문단, 「규칙」 절은 나머지 글 전부 */
  function rules(kind) { return D.guides.foundations.rules[kind]; }
  function headDesc(kind) { return inline(S.leadText(rules(kind)[0].blocks)); }
  function rulesSections(kind, prefix) {
    return rules(kind).map((r, i) => {
      let list = r.blocks;
      /* 첫 절이 문단으로 열리면 그 문단은 쪽 머리 설명이라 뺀다. 목록으로 열리면 목록을 그대로 둔다 */
      if (i === 0 && list[0] && list[0].t === "p") list = list.slice(1);
      return S.section(`${prefix}-rule-${i}`, r.title, `${muted(inline(`저장소 \`README.md\`의 「${r.title}」 절이다.`))}${S.blocks(list, { headings: true })}`);
    }).join("");
  }

  /* 새 토큰 카드: 쓰임(tokens.json) · 이 토큰을 읽는 부품(src/css) · 더한 판(CHANGELOG.md) · 가장 많이 읽는 부품의 미리보기.
     목록은 CHANGELOG.md 「새로 생긴 것」의 토큰 줄에서 이 기초 쪽(KIND_PAGE)에 속한 이름을 모은다 */
  function newTokens(page, opts) {
    const o = opts || {};
    const list = D.guides.foundations.newTokens.filter(t => KIND_PAGE[t.kind] === page);
    if (!list.length) return "";
    const big = list.filter(t => /개편안 2/.test(t.line)), small = list.filter(t => !/개편안 2/.test(t.line));
    const releaseLink = t => `<a class="ui-link" href="${esc(A.frame.href(`changelog.html#${t.releaseId}`))}">${esc(t.release)}</a>`;
    const cards = big.map(t => {
      const demo = o.demo && o.demo[t.name] ? `<div class="app-new-demo">${o.demo[t.name]}</div>` : "";
      const rows = [
        ["쓰임", inline(t.usage)],
        ["더한 판", `${releaseLink(t)} · ${esc(t.line.replace(/^토큰/, "토큰 줄"))}`],
        ["읽는 부품", t.components.length ? S.compLinks(t.components) : '<span class="ui-metadata__empty">—</span>']
      ];
      if (t.files.length) rows.push(["공용 파일", t.files.map(code).join(" ")]);
      const copy = t.kind === "type" ? `--type-${t.name}` : `--${t.name}`;
      return `<article class="ui-card" aria-labelledby="new-${esc(t.name)}"><div class="ui-card__head"><h3 class="ui-card__title" id="new-${esc(t.name)}">${S.copyName(t.name, copy)}</h3></div><div class="ui-card__body ui-stack ui-stack--block">${demo}<dl class="ui-metadata ui-metadata--horizontal" data-ui="metadata-list">${rows.map(r => `<div class="ui-metadata__item"><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}</dl></div></article>`;
    });
    /* 같은 판에 더한 다른 토큰: 토큰 · 더한 판 · 쓰임(남는 폭 열). 읽는 부품 링크는 쓰임 아래 보조 줄이다.
       링크 여러 개를 따로 한 열에 두면 그 열이 남는 폭 열에 눌려 링크가 한 줄에 하나씩 쌓인다 */
    const restRow = t => [
      H(`<span class="ui-table__primary">${S.copyName(t.name, `--${t.name}`)}</span>`),
      H(`<span class="ui-table__nowrap">${releaseLink(t)}${t.earlier && t.earlier.length ? `<span class="ui-table__sub">처음 ${esc(t.earlier.join(" · "))}</span>` : ""}</span>`),
      H(`${inline(t.usage)}${t.components.length ? `<span class="ui-table__sub">${S.compLinks(t.components, "읽는 부품")}</span>` : ""}`)
    ];
    const rest = small.length ? tokenTable("같은 판에 더한 다른 토큰", ["토큰", RELEASE_HEAD, "쓰임"], small.map(restRow), { narrow: i => i === 0 ? "title" : i === 1 ? "meta" : "block" }) : "";
    return S.section(o.id || "new", "새로 생긴 토큰", `${muted(inline("`CHANGELOG.md` 「새로 생긴 것」의 토큰 줄에 나온 이름이다. 읽는 부품은 `src/css`에서 이 변수를 읽는 부품이고, 많이 읽는 순이다."))}<div class="ui-stack ui-stack--block">${cards.join("")}${rest}</div>`, { count: list.length });
  }

  /* 새 토큰 견본: 그 토큰을 읽는 부품의 실제 마크업(글자는 그 부품 README 마크업 예시의 글자) */
  /* 체크박스 마크업은 components/Checkbox/README.md 「마크업」(체크·가로선 svg 포함) 그대로다 */
  const TICK = '<svg class="ui-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><svg class="ui-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>';
  const checkbox = (label, checked) => `<label class="ui-check"><input type="checkbox"${checked ? " checked" : ""}><span class="ui-check__box">${TICK}</span><span>${label}</span></label>`;
  const radio = (label, checked) => `<label class="ui-radio"><input type="radio" name="demo-radio-${checked ? 1 : 0}-${label.length}"${checked ? " checked" : ""}><span class="ui-radio__dot"></span><span>${label}</span></label>`;
  /* check-fill: 고른 상자·원의 바탕. check-mark: 그 위의 체크 선·라디오 점 — 크게 키운 판으로 표시만 보인다 */
  const CHECKS_FILL = `<div class="ui-cluster ui-cluster--24">${checkbox("체크박스", true)}${radio("라디오", true)}<label class="ui-switch"><input type="checkbox" role="switch" checked><span class="ui-switch__track"></span><span>스위치</span></label></div>`;
  const CHECKS_MARK = `<div class="ui-cluster ui-cluster--32 app-check-zoom">${checkbox("체크 선", true)}${radio("라디오 점", true)}${checkbox("일부 선택 가로선", false).replace('type="checkbox"', 'type="checkbox" data-indeterminate')}</div>`;
  const DEMO = {
    "check-fill": CHECKS_FILL,
    "check-mark": CHECKS_MARK,
    "border-subtle": '<div class="ui-table-wrap" data-bleed="off"><table class="ui-table"><caption class="ui-sr-only">border-subtle 견본</caption><thead><tr><th scope="col">주문 번호</th><th scope="col">받는 사람</th></tr></thead><tbody><tr><td>A-20418</td><td>김하늘</td></tr><tr><td>A-20417</td><td>김하늘</td></tr></tbody></table></div>',
    "section-title": '<section class="ui-section" aria-labelledby="demo-s-open"><div class="ui-section__header"><div class="ui-section__heading"><div class="ui-section__titleline"><h4 class="ui-section__title" id="demo-s-open">열린 항목</h4><span class="ui-section__count">3</span></div><p class="ui-section__desc">아직 끝나지 않은 일을 보여 줍니다.</p></div></div></section>',
    "stat": '<div class="ui-stat-group"><div class="ui-stat"><div class="ui-stat__label">방문자</div><div class="ui-stat__value"><span class="ui-stat__number">1,284</span><span class="ui-stat__unit">명</span></div><div class="ui-stat__delta ui-stat__delta--success"><i class="ui-icon" data-icon="arrow-up"></i><span>12.4%</span><span class="ui-stat__vs">지난주보다</span></div></div></div>',
    "photo-ring": '<div class="app-photo-demo"><div class="ui-aspect ui-aspect--1-1" role="img" aria-label="이미지 자리"><span class="ui-aspect__placeholder"><i class="ui-icon" data-icon="image"></i></span></div></div>'
  };

  /* ── 색 ── */
  function aliasText(raw) { const m = /^\{(.+)\}$/.exec(raw); return m ? m[1] : raw; }
  function colorCell(c, theme) {
    const v = c.values[theme], alias = v.raw !== v.resolved;
    return `<div class="app-color"><span class="app-swatch" data-theme="${theme}" style="--_c: var(--${esc(c.name)})" aria-hidden="true"></span><span class="app-color__val"><span class="app-mono">${esc(aliasText(v.raw))}</span>${alias ? `<span class="ui-table__sub app-mono">${esc(v.resolved)}</span>` : ""}</span></div>`;
  }
  function ratio(r) { return `${r.toFixed(2)}:1`; }
  function contrastCell(c, reverse) {
    const list = c.contrast.length ? c.contrast.map(p => Object.assign({ other: p.on }, p))
      : (reverse[c.name] || []).filter(p => /^text/.test(p.fg)).map(p => Object.assign({ other: p.fg }, p));
    if (!list.length) return '<span class="ui-text ui-text--sm ui-text--subtle">검사 안 함</span>';
    const mins = D.themes.map(th => th.id).map(t => ({ t, min: list.reduce((a, b) => b[t] < a[t] ? b : a) }));
    const others = Array.from(new Set(mins.map(m => m.min.other)));
    return `<div class="ui-stack ui-stack--4"><span class="ui-cluster ui-cluster--12">${mins.map(({ t, min }) => `<span class="app-contrast"><span class="ui-text ui-text--caption ui-text--subtle">${THEME_KO[t]}</span> <span class="app-mono">${ratio(min[t])}</span>${min[t] < min.need ? ' <span class="ui-badge ui-badge--danger"><span class="ui-badge__dot"></span>미달</span>' : ""}</span>`).join("")}</span><span class="ui-table__sub">${S.meta([`${others.map(n => `<span class="ui-table__nowrap">${esc(n)}</span>`).join(", ")} ${c.contrast.length ? "위" : "글자"}`, `기준 ${mins[0].min.need}`])}</span></div>`;
  }
  function reverseMap() {
    const r = {};
    D.colors.forEach(c => c.contrast.forEach(p => { (r[p.on] = r[p.on] || []).push(Object.assign({ fg: c.name }, p)); }));
    return r;
  }
  /* 쓰임 한 줄: tokens.json 의 summary(쓰임과 금지 규칙을 함께 줄인 글), 없으면 usage 의 첫 문장. 쓰임 전문은 펼친 상세에 둔다.
     첫 문장 뒤에 「…에는 쓰지 않는다」·「…에만 쓴다」 같은 규칙이 있는 토큰은 summary 를 둔다(tools/capture/test-token-pages.mjs 가 잰다).
     괄호·코드(`…`) 안의 마침표에서는 끊지 않는다 */
  function firstSentence(text) {
    let depth = 0, code = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (ch === "`") code = !code;
      else if (!code && ch === "(") depth++;
      else if (!code && ch === ")") depth = Math.max(0, depth - 1);
      else if (!code && !depth && ch === "." && (i === text.length - 1 || text[i + 1] === " ")) return text.slice(0, i + 1);
    }
    return text;
  }
  /* 견본 칩: 왼쪽 반은 밝음, 오른쪽 반은 어두움 테마의 같은 토큰(칩 반쪽마다 data-theme 을 건다) */
  function chip(c) {
    return `<span class="app-chip" aria-hidden="true">${THEMES().map(t => `<span class="app-chip__half" data-theme="${t}" style="--_c: var(--${esc(c.name)})"></span>`).join("")}</span>`;
  }
  function THEMES() { return D.themes.map(t => t.id); }
  /* 두 테마 값 한 줄(가리키는 토큰 이름 또는 값). 600px 미만 감싸개 폭의 둘째 줄 앞에 보인다 */
  function valuesText(c) {
    const v = THEMES().map(t => aliasText(c.values[t].raw));
    return c.themed && v[0] !== v[1] ? THEMES().map((t, i) => `${THEME_KO[t]} ${v[i]}`).join(" · ") : `두 테마 ${v[0]}`;
  }
  /* 상세의 값 한 줄: 견본 · 가리키는 토큰(또는 값) · 계산된 값 */
  function valueLine(c, theme) {
    const v = c.values[theme], alias = v.raw !== v.resolved;
    return `<span class="app-color"><span class="app-swatch app-swatch--sm" data-theme="${theme}" style="--_c: var(--${esc(c.name)})" aria-hidden="true"></span><span class="app-mono">${esc(aliasText(v.raw))}</span>${alias ? `<span class="ui-text ui-text--caption ui-text--subtle app-mono">${esc(v.resolved)}</span>` : ""}</span>`;
  }
  /* 역할 토큰 표: 펼침 · 토큰(견본 칩 + 이름) · 쓰임 한 줄. 밝음·어두움 값, 대비, 쓰임 전문은 펼친 상세 행에 둔다.
     새 토큰 배지는 쓰임 칸 앞에 둔다. 이름 열이 배지 폭만큼 표마다 달라지지 않게 해, 색 쪽의 모든 역할 표가 같은 열 폭(app.css)을 쓴다.
     600px 미만 감싸개 폭에서는 두 줄 목록 행(견본·이름·펼침 / 값·쓰임)으로 쌓인다 */
  function roleTable(g, list, rev) {
    const rows = [];
    list.forEach(c => {
      const id = `color-more-${c.name}`;
      const one = c.summary || firstSentence(c.usage || "");
      const meta = [
        [THEME_KO.light, valueLine(c, "light")],
        [THEME_KO.dark, c.themed ? valueLine(c, "dark") : `${valueLine(c, "dark")} <span class="ui-text ui-text--caption ui-text--subtle">두 테마 같음</span>`],
        ["대비", contrastCell(c, rev)]
      ];
      if (one !== c.usage) meta.push(["쓰임 전문", inline(c.usage)]);
      rows.push([
        H(`<button type="button" class="ui-table__expand" aria-expanded="false" aria-controls="${esc(id)}" aria-label="${esc(c.name)} 값과 대비 보기"><i class="ui-icon" data-icon="caret-right"></i></button>`),
        H(`<span class="ui-table__primary app-color-name" id="token-${esc(c.name)}">${chip(c)}${S.copyName(c.name, `--${c.name}`)}</span>`),
        H(`<span class="app-color-values ui-text ui-text--caption ui-text--subtle app-mono">${esc(valuesText(c))}</span><span class="app-color-usage">${inline(one)}</span>`)
      ]);
      rows.push({ id, detail: `<dl class="ui-metadata ui-metadata--horizontal" data-ui="metadata-list">${meta.map(r => `<div class="ui-metadata__item"><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}</dl>` });
    });
    return S.table([{ html: '<span class="ui-sr-only">펼침</span>', label: "" }, "토큰", { html: "쓰임", label: "" }], rows,
      { caption: `${g.label} 색 토큰`, primary: 2, nowrap: i => i === 1, cls: "app-color-table", narrow: i => i === 0 ? "end" : i === 1 ? "title" : "meta" });
  }
  /* 원시 팔레트: 단계별 띠 한 줄(칸마다 단계 번호). 값은 접힌 상세(Accordion) 안의 표에 둔다 */
  function ramp(g, list) {
    const step = n => n.slice(n.lastIndexOf("-") + 1);
    const strip = `<ol class="app-ramp" aria-label="${esc(g.label)} 단계">${list.map(c => `<li class="app-ramp__step" id="token-${esc(c.name)}" title="${esc(`${c.name} ${c.values.light.resolved}`)}"><span class="app-ramp__chip" style="--_c: var(--${esc(c.name)})" aria-hidden="true"></span><span class="app-ramp__label ui-text ui-text--caption ui-text--subtle app-mono"><span class="ui-sr-only">${esc(c.name.slice(0, c.name.lastIndexOf("-")))}-</span>${esc(step(c.name))}</span></li>`).join("")}</ol>`;
    const values = tokenTable(`${g.label} 값`, ["토큰", "값"], list.map(c => [H(`<span class="ui-table__primary">${S.copyName(c.name, `--${c.name}`)}</span>`), H(`<span class="app-mono">${esc(c.values.light.resolved)}</span>`)]), { primary: 1, nowrap: i => i === 1 });
    const more = `<div class="ui-accordion"><details class="ui-accordion__item"><summary class="ui-accordion__trigger"><span class="ui-accordion__title">${esc(g.label)} 값 ${list.length}개</span><i class="ui-icon ui-accordion__icon" data-icon="caret-down"></i></summary><div class="ui-accordion__inner"><div class="ui-accordion__content">${values}</div></div></details></div>`;
    return sub(`${esc(g.label)} ${count(list.length)}`, `${strip}${more}`);
  }
  /* 600px 미만 감싸개 폭에서 접는 절(색 쪽의 새 토큰 카드와 README 두 절).
     기준은 화면 폭이 아니라 본문(#view) 폭이다. 역할 표가 두 줄 목록 행으로 바뀌는 기준(ui-table-stack 컨테이너 600)과 같아,
     사이드가 보이는 768~999px 화면(본문 464~596px)과 600~631px 화면에서도 접힌다.
     절 머리(h2·개수)는 늘 보이고, 그 아래 전부(출처 줄 포함)를 Accordion 하나에 옮겨 접는다. 머리 글자는 출처 파일과 화면에 보이는 카드·목록 항목·표의 개수다.
     600px 이상이면 접지 않은 원래 DOM 그대로다.
     접힌 내용 안의 표는 Accordion 내용 칸(overflow: hidden)에 잘리지 않게 끝까지 붙이지 않는다(data-bleed="off").
     그래서 펼친 접힘 안의 표는 쪽 여백 안의 테두리 상자이고, 접지 않은 역할 표(화면 끝까지 붙는 띠)와 끝선이 다르다. 의도다 — 표가 접힘 안에 있다는 것이 보인다 */
  const FOLD_BELOW = 600;
  function foldLabel(source, nodes) {
    const n = sel => nodes.reduce((k, el) => k + el.querySelectorAll(sel).length + (el.matches(sel) ? 1 : 0), 0);
    const parts = [];
    /* 화면에 보이는 단위 그대로 센다: 겹친 목록의 항목과 카드 안 견본 표도 하나씩이다 */
    const cards = n("article.ui-card"), items = n(".ui-prose li"), tables = n("table");
    if (cards) parts.push(`카드 ${cards}장`);
    if (items) parts.push(`항목 ${items}개`);
    if (tables) parts.push(`표 ${tables}개`);
    return `${source} — ${parts.join(" · ")}`;
  }
  function foldSection(sec, source) {
    if (sec.querySelector(":scope > [data-fold]")) return;
    const nodes = [...sec.children].filter(el => !el.matches(".ui-section__header"));
    if (!nodes.length) return;
    const acc = document.createElement("div");
    acc.className = "ui-accordion";
    acc.setAttribute("data-fold", "");
    acc.setAttribute("data-bleed", "off");
    acc.innerHTML = `<details class="ui-accordion__item"><summary class="ui-accordion__trigger"><span class="ui-accordion__title">${esc(foldLabel(source, nodes))}</span><i class="ui-icon ui-accordion__icon" data-icon="caret-down"></i></summary><div class="ui-accordion__inner"><div class="ui-accordion__content"><div class="ui-stack ui-stack--block"></div></div></div></details>`;
    const box = acc.querySelector(".ui-stack");
    nodes.forEach(el => box.appendChild(el));
    sec.appendChild(acc);
  }
  function unfoldSection(sec) {
    const acc = sec.querySelector(":scope > [data-fold]");
    if (!acc) return;
    [...acc.querySelector(".ui-accordion__content > .ui-stack").children].forEach(el => sec.insertBefore(el, acc));
    acc.remove();
  }
  /* 주소의 #id 가 접힌 절의 제목(h2)이나 접힌 내용 안을 가리키면 그 접힘(Accordion)을 펼치고 돌려준다. 접힘과 상관없으면 null.
     Chrome 은 주소 이동 때 접힌 details 를 먼저 열기도 하므로, 이미 열려 있어도 접힘을 돌려줘 다시 굴리게 한다 */
  function revealFolded(hit) {
    /* 내용 안의 부품 견본에 절(section)이 있을 수 있어, 제목은 절 머리의 h2 일 때만 그 절의 접힘을 찾는다 */
    const head = hit.matches(".ui-section__title") && hit.closest(".ui-section__header");
    const acc = hit.closest("[data-fold]") || (head && head.parentElement.querySelector(":scope > [data-fold]"));
    const details = acc && acc.querySelector("details");
    if (!details) return null;
    details.open = true;
    return acc;
  }
  /* 펼친 접힘 안의 대상으로 창을 굴린다. 기준은 브라우저의 #id 이동과 같다: 창의 scroll-padding-top(앱 틀의 위 막대 + 16) + 대상의 scroll-margin-top.
     scrollIntoView 는 Accordion 내용 칸(overflow: hidden)까지 굴려 내용이 밀리므로 쓰지 않고, 밀린 내용 칸은 0 으로 되돌린다.
     Accordion 이 높이를 펴는 동안(--duration-fast) 쪽 길이가 자라 끝 쪽 대상이 덜 굴려지므로, 펴는 시간이 지날 때까지 프레임마다 다시 맞춘다.
     그 사이 사용자가 휠·터치·키로 움직이면 멈춘다 */
  const SETTLE_MS = 450;
  function jumpTo(hit) {
    const se = document.scrollingElement || document.documentElement;
    const t0 = performance.now();
    let stop = false;
    const cancel = () => { stop = true; };
    const opts = { once: true, passive: true };
    ["wheel", "touchstart", "keydown"].forEach(t => window.addEventListener(t, cancel, opts));
    const step = () => {
      if (stop || !hit.isConnected) return;
      for (let el = hit.parentElement; el; el = el.parentElement) if (el.matches(".ui-accordion__inner") && el.scrollTop) el.scrollTop = 0;
      const off = (parseFloat(getComputedStyle(se).scrollPaddingTop) || 0) + (parseFloat(getComputedStyle(hit).scrollMarginTop) || 0);
      window.scrollTo({ top: window.scrollY + hit.getBoundingClientRect().top - off, behavior: "instant" });
      if (performance.now() - t0 < SETTLE_MS) requestAnimationFrame(step);
      else ["wheel", "touchstart", "keydown"].forEach(t => window.removeEventListener(t, cancel, opts));
    };
    requestAnimationFrame(step);
  }
  let colorListeners = null;
  function color(data, view) {
    setup(data);
    const rev = reverseMap();
    const semantic = data.colorGroups.filter(g => g.id.indexOf("palette") !== 0);
    const palettes = data.colorGroups.filter(g => g.id.indexOf("palette") === 0);
    const groupSec = g => {
      const list = data.colors.filter(c => c.group === g.id);
      if (!list.length) return "";
      return S.section(`s-${g.id}`, g.label, roleTable(g, list, rev), { raw: true, count: list.length });
    };
    const palette = palettes.map(g => ramp(g, data.colors.filter(c => c.group === g.id))).join("");
    const total = data.colors.length;
    /* 「모두 펼치기」는 쪽 머리 동작 자리(ui-page-header__actions)에 둔다. 눌림 상태(aria-pressed) 대신 글자가 다음 동작을 말한다 */
    const toggleAll = '<button type="button" class="ui-btn ui-btn--secondary ui-btn--sm" data-expand-all>값·대비 모두 펼치기</button>';
    view.innerHTML = wrap(S.pageHead("색", headDesc("color"), `<p class="ui-text ui-text--sm ui-text--subtle">${inline(`색 토큰 ${total}개. 견본 칩은 왼쪽 반이 밝음, 오른쪽 반이 어두움 테마이고 \`tokens.css\`의 CSS 변수로 칠했다. 행을 펼치면 두 테마의 값과 대비(\`scripts/check_contrast.py\`가 재는 쌍 가운데 가장 낮은 값)가 나온다.`)}</p>`, { actions: toggleAll }),
      newTokens("color", { id: "s-new", demo: DEMO }) +
      semantic.map(groupSec).join("") +
      S.section("s-palette", "원시 팔레트", `${muted("화면 코드에서 직접 쓰지 않는다. 의미 토큰이 이 값을 가리킨다.")}<div class="ui-stack ui-stack--section">${palette}</div>`, { count: palettes.reduce((n, g) => n + data.colors.filter(c => c.group === g.id).length, 0) }) +
      rulesSections("color", "c"));
    view.querySelectorAll("input[data-indeterminate]").forEach(i => { i.indeterminate = true; });
    /* 쪽 틀이 쪽 머리를 본문(view) 밖으로 옮기므로 「모두 펼치기」는 쪽 전체(.ui-page)에서 찾는다 */
    const scope = () => view.closest(".ui-page") || view;
    const expanders = () => [...view.querySelectorAll(".app-color-table .ui-table__expand")];
    /* 「모두 펼치기」 글자는 행 상태를 따른다: 모든 행이 펼쳐져 있으면 「모두 접기」 */
    const syncAll = () => {
      const all = scope().querySelector("[data-expand-all]");
      if (!all) return;
      const open = expanders().every(b => b.getAttribute("aria-expanded") === "true");
      all.textContent = open ? "값·대비 모두 접기" : "값·대비 모두 펼치기";
    };
    const setOpen = (btn, open) => {
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      const row = view.querySelector(`#${CSS.escape(btn.getAttribute("aria-controls"))}`);
      if (row) row.hidden = !open;
    };
    /* 다시 그릴 때(쪽 틀의 다시 시도) 앞서 단 듣개를 걷는다 */
    if (colorListeners) colorListeners.abort();
    colorListeners = new AbortController();
    const signal = colorListeners.signal;
    scope().addEventListener("click", e => {
      const one = e.target.closest(".ui-table__expand");
      if (one && view.contains(one)) { setOpen(one, one.getAttribute("aria-expanded") !== "true"); syncAll(); return; }
      if (!e.target.closest("[data-expand-all]")) return;
      const open = !expanders().every(b => b.getAttribute("aria-expanded") === "true");
      expanders().forEach(b => setOpen(b, open));
      syncAll();
      if (A.frame.refresh) A.frame.refresh();
    }, { signal });
    /* 600px 미만 감싸개 폭에서 새 토큰 카드와 README 두 절을 접는다. 폭이 600을 넘나들 때만 접고 편다 */
    const foldSecs = [["s-new", "CHANGELOG.md 토큰 줄"]].concat(rules("color").map((r, i) => [`c-rule-${i}`, "README.md 원문"]))
      .map(([id, source]) => ({ el: view.querySelector(`#${id}`), source })).filter(f => f.el).map(f => ({ sec: f.el.closest("section"), source: f.source }));
    let folded = null;
    const applyFold = () => {
      const narrow = view.clientWidth > 0 && view.clientWidth < FOLD_BELOW;
      if (narrow === folded) return;
      folded = narrow;
      foldSecs.forEach(f => narrow ? foldSection(f.sec, f.source) : unfoldSection(f.sec));
    };
    applyFold();
    if (window.ResizeObserver) {
      const ro = new ResizeObserver(applyFold);
      ro.observe(view);
      signal.addEventListener("abort", () => ro.disconnect());
    }
    /* 검색(⌘K)이나 주소의 #token-<이름>으로 온 역할 토큰은 그 행을 펼쳐 값을 바로 보인다.
       주소가 접힌 절의 제목이나 그 안을 가리키면 그 절을 펼치고 그 자리로 간다.
       처음 열 때와, 이 쪽에 머문 채 검색으로 다른 토큰을 고를 때(hashchange) 모두 같다. 잘못된 퍼센트 인코딩 주소는 무시한다 */
    const openFromHash = () => {
      let target = "";
      try { target = decodeURIComponent(location.hash.replace(/^#/, "")); } catch (err) { return; }
      const hit = target && view.querySelector(`#${CSS.escape(target)}`);
      if (!hit) return;
      /* 접힌 절이면 펼친 뒤 그 자리로 다시 간다(jumpTo) */
      if (revealFolded(hit)) jumpTo(hit);
      const btn = hit.closest("tr") && hit.closest("tr").querySelector(".ui-table__expand");
      if (btn) { setOpen(btn, true); syncAll(); }
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash, { signal });
    /* 주소와 같은 #id 로 가는 링크(목차 등)를 다시 누르면 hashchange 가 없다. 사용자가 그 사이 접은 절도 다시 펼치도록 브라우저 이동 뒤에 같은 일을 한다 */
    document.addEventListener("click", e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || e.defaultPrevented || a.hash !== location.hash) return;
      requestAnimationFrame(openFromHash);
    }, { signal });
  }

  /* ── 글자 ── */
  const FAMILY_KO = { sans: "본문", display: "제목·큰 숫자", mono: "코드·숫자" };
  function type(data, view) {
    setup(data);
    /* 견본 열이 남는 폭을 갖고, 글꼴 묶음은 견본 아랫줄이다(열을 둘로 줄여 본문 폭 680 안에 둔다) */
    const fam = tokenTable("글꼴", ["역할", { html: "견본 · 글꼴 묶음", label: "" }], Object.keys(data.type.families).map(k =>
      [H(nameCell(`font-${k}`, null, null, FAMILY_KO[k] || "")), H(`<span class="ui-text ui-text--lg" style="font-family: var(--font-${esc(k)})">가나다 한글 Armatura 0123456789</span><span class="ui-table__sub app-mono">${esc(data.type.families[k])}</span>`)]), { nowrap: i => i === 0 });
    const groups = data.type.groups.map((g, gi) => S.section(`s-type-${gi}`, `${esc(g.name)}`,
      (g.note ? muted(inline(g.note)) : "") + tokenTable(`${g.name} 글자 스타일`, ["스타일", { html: "견본 · 쓰임", label: "" }], g.styles.map(s => {
        const narrow = s.narrow ? ` · 좁은 폭 ${s.narrow.fontSize || s.fontSize}/${s.narrow.lineHeight || s.lineHeight}` : "";
        const spec = `${s.fontSize}/${s.lineHeight} · ${s.fontWeight}${s.letterSpacing ? ` · ${s.letterSpacing}` : ""}${narrow}`;
        /* 견본은 토큰 변수로 그린다. 599px 이하 화면에서는 토큰의 좁은 폭 값(narrow)으로 줄어, 휴대폰에서 보는 견본이 실제 크기와 같다 */
        const style = `font-family: var(--font-${g.family}); font-size: var(--type-${s.name}-size, ${s.fontSize}); line-height: var(--type-${s.name}-line, ${s.lineHeight}); font-weight: ${s.fontWeight}${s.letterSpacing ? `; letter-spacing: ${s.letterSpacing}` : ""}`;
        /* 견본 아래에 쓰임을 둔다. 스타일 값(띄어쓰기 있음)이 이름 열에서 꺾이지 않게 이름 열은 꺾지 않는다 */
        return [H(nameCell(s.name, `type-${s.name}`, `--type-${s.name}`, `<span class="app-mono">${esc(spec)}</span>`)), H(`<span class="app-specimen" style="${esc(style)}">${S.dotList(s.sample) ? S.meta(S.dotList(s.sample).map(esc)) : esc(s.sample)}</span><span class="ui-table__sub app-type-usage">${inline(s.usage || "")}</span>`)];
      }), { cls: "app-type-table", nowrap: i => i === 0 }), { raw: true, count: g.styles.length })).join("");
    view.innerHTML = wrap(S.pageHead("글자", headDesc("type")),
      newTokens("type", { id: "s-new", demo: DEMO }) +
      S.section("s-family", "글꼴", `${muted("견본은 실제 글꼴로 그렸다. 글꼴을 불러오지 못하면 묶음의 다음 글꼴로 보인다.")}${fam}`, { count: Object.keys(data.type.families).length }) +
      groups + rulesSections("type", "t"));
  }

  /* ── 간격과 밀도 ── */
  /* 밀도 역할(tokens.json density.roles). page-gutter 는 판 3부터 원시 간격(spacing)이 아니라 여기에 있다.
     역할이 없으면(옛 data.js) null 이라 그림·행을 그리지 않고 넘어간다 */
  function densityRole(name) {
    const den = D.density;
    return den && Array.isArray(den.roles) ? den.roles.find(r => r.name === name) || null : null;
  }
  function levelsOf() { return D.density ? D.density.levels : []; }
  /* 원시 토큰 이름 → px 글자(간격·크기 묶음) */
  function rawPx(name) {
    const t = D.spacing.tokens.concat(D.size.tokens).find(x => x.name === name);
    if (!t) return "";
    const m = /^var\(--([a-z0-9-]+)\)$/.exec(t.value);
    return m ? rawPx(m[1]) : t.value;
  }
  /* 역할 값 {space-32} → 원시 토큰 이름과 px. "33px" 처럼 값을 바로 적은 역할은 이름이 없다 */
  function rolePx(v) {
    const m = /^\{([a-z0-9-]+)\}$/.exec(String(v || ""));
    return { name: m ? m[1] : "", px: m ? rawPx(m[1]) : String(v || "") };
  }
  const num = px => parseFloat(px);
  /* 글자 역할 값: 스타일 이름 또는 { style, weight } → 스타일 이름과 「크기/줄 높이」 */
  function typeStyle(name) {
    for (const g of D.type.groups) { const s = g.styles.find(x => x.name === name); if (s) return s; }
    return null;
  }
  function roleType(v) {
    const spec = typeof v === "string" ? { style: v } : v || {};
    const s = typeStyle(spec.style);
    if (!s) return { name: String(spec.style || ""), text: "" };
    const weight = spec.weight != null && spec.weight !== s.fontWeight ? ` ${spec.weight}` : "";
    return { name: spec.style, text: `${num(s.fontSize)}/${num(s.lineHeight)}${weight}`, size: num(s.fontSize), line: num(s.lineHeight) };
  }
  /* 역할 한 단계의 값: 간격·크기는 px 수와 원시 이름, 글자는 스타일 이름과 크기, 합(read-max)은 더한 px */
  function roleCell(r, lv, set) {
    const values = set ? r[set] : r.values;
    if (r.kind === "sum") {
      const parts = r.of.map(x => { const m = /^\{([a-z0-9-]+)\}$/.exec(x); return m ? num(rawPx(m[1])) : num(rolePx(densityRole(x).values[lv]).px); });
      return { main: String(parts.reduce((a, b) => a + b, 0)), sub: "" };
    }
    if (!values || values[lv] == null) return null;
    if (r.kind === "type") { const t = roleType(values[lv]); return { main: t.text, sub: t.name }; }
    const x = rolePx(values[lv]);
    return { main: String(num(x.px)), sub: x.name };
  }
  function valueHtml(c) {
    if (!c) return '<span class="ui-text ui-text--subtle">—</span>';
    return `<span class="app-value"><span class="app-mono">${esc(c.main)}</span>${c.sub ? `<span class="ui-table__sub app-mono">${esc(c.sub)}</span>` : ""}</span>`;
  }
  /* 세 단계 값 칸: 600px 미만에서 쌓인 표는 이 칸들을 2행 한 줄(meta)로 잇고, 칸 앞에 단계 이름을 보인다(app.css). 넓은 표에서는 열 머리가 단계 이름이다 */
  const LEVEL_NARROW = "meta";
  const lvTag = l => `<span class="app-level__name">${esc(l.name)}</span>`;
  const lvValue = (l, c) => H(`${lvTag(l)}${valueHtml(c)}`);
  const lvMono = (l, text) => H(`${lvTag(l)}<span class="app-mono">${esc(text)}</span>`);
  /* 역할 표의 묶음. 이름으로 묶고, 모르는 역할은 종류(kind)로 「그 밖」에 둔다 */
  const ROLE_GROUPS = [
    { id: "gap", title: "간격", test: r => /^gap-/.test(r.name) },
    { id: "page", title: "쪽과 띠 여백", test: r => /^(page-|band-pad)/.test(r.name) },
    { id: "pad", title: "상자와 행 안쪽", test: r => /^pad-/.test(r.name) },
    { id: "height", title: "높이", test: r => r.kind === "size" },
    { id: "type", title: "글자", test: r => r.kind === "type" },
    { id: "width", title: "폭", test: r => r.kind === "sum" }
  ];
  function densityTable(group, list) {
    const lvs = levelsOf();
    const head = ["역할"].concat(lvs.map(lv => ({ html: `<span class="ui-table__nowrap">${esc(lv.name)} <code class="ui-code">${esc(lv.id)}</code></span>`, label: lv.name })));
    const rows = list.map(r => [H(nameCell(r.name, null, null, inline(r.usage || "")))].concat(lvs.map(lv => lvValue(lv, roleCell(r, lv.id)))));
    return tokenTable(`밀도 역할: ${group.title}`, head, rows, { primary: 0, narrow: i => i === 0 ? "title" : LEVEL_NARROW, nowrap: i => i > 0 });
  }
  function roleTables() {
    const roles = D.density.roles;
    const used = new Set();
    return ROLE_GROUPS.map(g => {
      const list = roles.filter(r => !used.has(r.name) && g.test(r));
      list.forEach(r => used.add(r.name));
      return list.length ? sub(`${esc(g.title)} ${count(`${list.length}개`)}`, densityTable(g, list), `roles-${g.id}`) : "";
    }).join("") + (() => {
      const rest = roles.filter(r => !used.has(r.name));
      return rest.length ? sub("그 밖", densityTable({ title: "그 밖" }, rest), "roles-rest") : "";
    })();
  }

  /* 1. 그릇 다섯 겹: 겹친 상자마다 그 그릇의 역할 이름과 이 쪽 밀도(regular)의 값. 상자 안 형제 사이가 실제로 그 역할 값이다 */
  const NEST = [
    { role: "gap-section", label: "쪽 안", what: "쪽 머리와 절, 절과 절" },
    { role: "gap-block", label: "절 안", what: "절 머리와 본문, 덩어리와 덩어리" },
    { role: "gap-group", label: "상자 안", what: "카드 머리·본문·발" },
    { role: "gap-item", label: "줄 안", what: "단추와 단추" },
    { role: "gap-tight", label: "항목 안", what: "제목과 설명" }
  ];
  function nestFigure() {
    const lv = D.density.default;
    const tag = (n, i) => { const r = densityRole(n.role); return `<span class="app-nest__tag"><span class="app-nest__step">${i + 1}</span>${esc(n.label)} <code class="ui-code">${esc(n.role)}</code> <span class="app-mono">${esc(r ? num(rolePx(r.values[lv]).px) : "")}</span></span>`; };
    const bars = (cls, k) => Array.from({ length: k }, () => `<span class="app-nest__bar${cls ? ` ${cls}` : ""}"></span>`).join("");
    const item = `<div class="app-nest__box app-nest__box--plain" style="--_gap: var(--gap-tight)">${tag(NEST[4], 4)}${bars("app-nest__bar--title", 1)}${bars("", 1)}</div>`;
    let inner = `<div class="app-nest__box" style="--_gap: var(--gap-item)">${tag(NEST[3], 3)}<div class="app-nest__items">${item}${bars("app-nest__bar--chip", 1)}</div></div>`;
    inner = `<div class="app-nest__box" style="--_gap: var(--gap-group)">${tag(NEST[2], 2)}${bars("app-nest__bar--title", 1)}${inner}</div>`;
    inner = `<div class="app-nest__box" style="--_gap: var(--gap-block)">${tag(NEST[1], 1)}${bars("app-nest__bar--title", 1)}${inner}</div>`;
    const fig = `<div class="app-nest__box app-nest__box--page" style="--_gap: var(--gap-section)">${tag(NEST[0], 0)}${bars("app-nest__bar--title", 1)}${inner}${bars("app-nest__bar--title", 1)}</div>`;
    /* 1200px 본문(606)에도 들게 그릇과 역할을 한 칸에 두고, 값 칸은 원시 이름 없이 숫자만 둔다. 남는 폭은 끝 열 「사이에 두는 것」이 갖는다 */
    const rows = NEST.map((n, i) => { const r = densityRole(n.role); return [H(`<span class="ui-table__nowrap">${i + 1}. ${esc(n.label)}</span><span class="ui-table__sub"><a class="ui-link" href="#token-${esc(n.role)}"><code class="ui-code">${esc(n.role)}</code></a></span>`)].concat(levelsOf().map(l => { const c = roleCell(r, l.id); return lvValue(l, c && { main: c.main, sub: "" }); })).concat([n.what]); });
    return `<figure class="app-nest" aria-label="그릇 다섯 겹 그림">${fig}<figcaption class="ui-text ui-text--sm ui-text--muted">${inline(`상자 안의 형제 사이가 실제로 그 역할 값이다(이 쪽은 \`${lv}\`). 숫자는 px다.`)}</figcaption></figure>` +
      tokenTable("그릇과 간격 역할", ["그릇 · 역할"].concat(levelsOf().map(l => ({ html: `<code class="ui-code">${esc(l.id)}</code>`, label: l.name }))).concat(["사이에 두는 것"]), rows, { primary: 4, narrow: i => i === 0 ? "title" : i < 4 ? LEVEL_NARROW : "block", nowrap: i => i < 4 });
  }

  /* 3. 밀도 바꿔 보기: 같은 견본(쪽 머리 + 도구 줄 + 행 끝 단추가 있는 표 5행 + 카드 3장)을 섬(data-density)으로 그린다.
     내용은 이 사이트의 컴포넌트 목록에서 가져온다 */
  function densityDemo() {
    const lvs = levelsOf(), lv = D.density.default;
    const comps = D.components.slice(0, 5);
    const groups = D.componentGroups.slice(0, 3);
    const seg = `<div class="ui-segmented" data-ui="segmented" role="radiogroup" aria-label="견본의 밀도"><span class="ui-segmented__thumb" aria-hidden="true"></span>${lvs.map(l => `<label class="ui-segmented__item"><input class="ui-segmented__input" type="radio" name="density-demo" value="${esc(l.id)}"${l.id === lv ? " checked" : ""}><span>${esc(l.name)}</span></label>`).join("")}</div>`;
    /* 견본 표는 쌓지 않는다(카드 안 폭이 600 미만인 1200px 화면에서도 행 높이를 보여야 한다). 600px 미만 화면에서는 묶음·한 줄 열을 접어 이름과 행 끝 단추만 남긴다(app.css) */
    const table = `<div class="ui-table-wrap app-density-demo__table" data-bleed="off"><table class="ui-table"><caption class="ui-sr-only">컴포넌트 다섯</caption><thead><tr><th scope="col">이름</th><th scope="col">묶음</th><th scope="col" class="ui-table__primary">한 줄</th><th scope="col"><span class="ui-sr-only">동작</span></th></tr></thead><tbody>${comps.map(c => `<tr><td class="ui-table__nowrap"><code class="ui-code">${esc(c.name)}</code></td><td class="ui-table__nowrap">${esc((D.componentGroups.find(g => g.id === c.group) || {}).label || c.group)}</td><td class="ui-table__primary"><span class="ui-table__truncate" title="${esc(S.plain(c.summary || ""))}">${esc(S.plain(c.summary || ""))}</span></td><td><a class="ui-btn ui-btn--secondary" href="${esc(A.frame.componentHref(c.name))}">문서</a></td></tr>`).join("")}</tbody></table></div>`;
    const cards = `<div class="ui-grid ui-grid--3 ui-grid--gap-section">${groups.map(g => `<article class="ui-card"><div class="ui-card__head"><h4 class="ui-card__title">${esc(g.label)}</h4></div><div class="ui-card__body"><p>${esc(`컴포넌트 ${g.count}개`)}</p></div></article>`).join("")}</div>`;
    /* 섬은 테두리가 있는 상자(카드)에 단다. 카드가 한 덩어리라 안의 축소 화면은 쪽의 시작선·끝선 판정에 들지 않는다 */
    const specimen = `<div class="ui-card" data-density="${esc(lv)}" data-density-demo><div class="ui-stack ui-stack--section"><header class="ui-page-header"><div class="ui-page-header__row"><h3 class="ui-page-header__title">컴포넌트</h3><div class="ui-page-header__actions"><a class="ui-btn ui-btn--primary" href="${esc(A.frame.href("components.html"))}">전체 목록</a></div></div><p class="ui-page-header__desc">${esc(`Armatura 컴포넌트 ${D.components.length}개 가운데 앞의 다섯이다.`)}</p></header><div class="ui-stack ui-stack--block"><div class="app-density-demo__tools"><input class="ui-input" type="search" aria-label="견본 찾기 칸" placeholder="컴포넌트 이름"><button type="button" class="ui-btn ui-btn--secondary">찾기</button></div>${table}</div>${cards}</div></div>`;
    return `<div class="ui-stack ui-stack--block">${seg}${specimen}<p class="ui-text ui-text--sm ui-text--muted" data-density-note>${densityNote(lv)}</p></div>`;
  }
  function densityNote(lv) {
    const l = levelsOf().find(x => x.id === lv) || {};
    const v = n => { const r = densityRole(n); return r ? roleCell(r, lv).main : ""; };
    return inline(`\`${lv}\`(${l.name}): 행 높이 ${v("row-h")}, 조작 요소 ${v("control-h")}, 절 안 ${v("gap-block")} · 쪽 안 ${v("gap-section")}, 카드 안쪽 ${v("pad-box-block")} · ${v("pad-box-inline")}. ${l.usage || ""}`);
  }

  /* 4. 사이트 성격별 고르기: 단계 셋과 README 「사이트」 표의 사이트(이 문서 사이트 포함)의 배정. 배정은 각 사이트 <html> 의 data-density 다 */
  function siteLink(site, file) { return `../${site.folder ? `${site.folder}/` : ""}${file || "index.html"}`; }
  function pickTables() {
    const sites = D.guides.foundations.sites || [];
    const lvs = levelsOf();
    const levelRows = lvs.map(l => {
      const list = sites.filter(s => s.density === l.id);
      return [H(`<span class="ui-table__nowrap">${esc(l.name)} <code class="ui-code">${esc(l.id)}</code>${l.id === D.density.default ? ' <span class="ui-text ui-text--sm ui-text--subtle">기본</span>' : ""}</span>`), H(`${inline(l.usage)}${list.length ? `<span class="ui-table__sub">${list.map(s => `<a class="ui-link" href="${esc(siteLink(s))}">${esc(s.name)}</a>`).join(" · ")}</span>` : ""}`)];
    });
    const siteRows = sites.map(s => {
      /* 폭 속성: 사이트의 모든 쪽에 달렸으면 속성만, 몇 쪽에만 달렸으면 그 쪽 파일 이름을 붙인다 */
      const which = list => list.length === s.pages.length ? "" : `: ${list.map(p => `\`${p.file}\``).join(" · ")}`;
      const read = s.pages.filter(p => p.width === "read"), full = s.pages.filter(p => p.full);
      const notes = [read.length ? `\`<html data-width="read">\`${which(read)}` : "", full.length ? `\`data-width="full"\`${which(full)}` : ""].filter(Boolean).join(" · ");
      return [H(`<a class="ui-link" href="${esc(siteLink(s))}">${esc(s.name)}</a>`), H(`<span class="ui-table__nowrap">${esc(s.field)}</span>`), H(`<code class="ui-code">${esc(s.density)}</code>`), H(notes ? inline(notes) : '<span class="ui-text ui-text--subtle">—</span>')];
    });
    return tokenTable("밀도 단계", ["단계", "고르는 화면"], levelRows, { primary: 1, narrow: i => i === 0 ? "title" : "block" }) +
      sub("샘플 사이트의 밀도", `${muted(inline("각 사이트 쪽의 `<html>`과 쪽 틀(`ui-page`)에 단 속성이다. `build.py`가 HTML에서 읽는다."))}${tokenTable("샘플 사이트의 밀도", ["사이트", "분야", "data-density", "폭"], siteRows, { primary: 3, narrow: i => i === 0 ? "title" : i === 2 ? "end" : "meta", nowrap: i => i < 3 })}`, "pick-sites");
  }

  /* 5. 섞는 규칙: README 「밀도」의 네 경우와 짝 둘 */
  function mixRules() {
    const cases = [
      ["`spacious` 쪽 안의 폼·표·가격 견줌표", "`regular` 섬(테두리나 바탕이 있는 상자에 `data-density=\"regular\"`)"],
      ["제품 화면을 보여 주는 판", "그 제품의 밀도 섬"],
      ["`regular` 쪽의 긴 데이터 표 하나", "그 표에만 `ui-table--compact`"],
      ["사용자가 행 높이를 고르는 표", "고른 변형(`DataTable` 행 높이 탭의 `data-rows`)"]
    ];
    const list = tokenTable("다른 밀도를 두는 네 경우", ["경우", "다는 것"], cases.map(c => [H(inline(c[0])), H(inline(c[1]))]), { primary: 1, narrow: i => i === 0 ? "title" : "block" });
    const pairs = S.doDont({ doLabel: "해야 할 것", dontLabel: "하지 말 것", context: "상황", rows: [
      { context: "랜딩(`spacious`) 안의 요금제 견줌표", do: "견줌표 감싸개(`ui-table-wrap`)에 `data-density=\"regular\"`를 단다. 행 45px·칸 글자 13px가 된다(샘플 모아의 요금제 띠).", dont: "견줌표를 `spacious` 그대로 둔다. 행 55px·칸 글자 14px로 칸이 늘어 한 화면에 견줄 행이 줄어든다." },
      { context: "`regular` 사이트의 표", do: "행이 많은 데이터 표 하나에만 `ui-table--compact`를 단다(샘플 살림의 거래 내역).", dont: "한 쪽에 촘촘한 표와 기본 표를 나란히 둔다. 같은 종류의 표인데 행이 33px과 45px로 갈린다." }
    ] });
    return `${list}${pairs}`;
  }

  /* 6. 행 높이: 한 줄 행·두 줄 행 값과 행 안 조작 요소. 두 줄 행 = pad-row-block × 2 + 칸 줄 높이 + 보조 줄 16 + 아래 선 1 */
  function rowRules() {
    const lvs = levelsOf();
    const sub16 = 16, line = 1;
    const two = lv => {
      const pad = num(rolePx(densityRole("pad-row-block").values[lv]).px);
      const cell = roleType(densityRole("copy-cell").values[lv]).line;
      return pad * 2 + cell + sub16 + line;
    };
    const rows = [
      ["한 줄 행(`row-h`)", r => roleCell(densityRole("row-h"), r).main],
      ["행 안 조작 요소(`control-h-row`)", r => roleCell(densityRole("control-h-row"), r).main],
      ["한 줄 칸 위아래 여백", r => String((num(roleCell(densityRole("row-h"), r).main) - 1 - num(roleCell(densityRole("control-h-row"), r).main)) / 2)],
      ["두 줄 행(보조 줄 `ui-table__sub`)", r => String(two(r))],
      ["두 줄 행 위아래 여백(`pad-row-block`)", r => roleCell(densityRole("pad-row-block"), r).main]
    ].map(x => [H(inline(x[0]))].concat(lvs.map(l => lvMono(l, x[1](l.id)))));
    const ex = foundationExample("Table/밀도 세 단계");
    return tokenTable("행 높이", ["", ].concat(lvs.map(l => ({ html: `<code class="ui-code">${esc(l.id)}</code>`, label: l.name }))), rows, { primary: 0, narrow: i => i === 0 ? "title" : LEVEL_NARROW, nowrap: i => i > 0 }) +
      `<div class="ui-prose"><p>${inline("한 줄 칸은 `height: calc(var(--row-h) - 1px)`이고 위아래 여백이 `(row-h − 1 − control-h-row) ÷ 2`다. 그래서 글자 행, 배지 행, 행 안 단추 행, 아바타 행이 모두 `row-h`다. 보조 줄이 있는 칸은 높이 하한 없이 `pad-row-block` 여백을 쓴다. 두 줄 행 값은 여백 × 2 + 칸 줄 높이(`copy-cell`) + 보조 줄 16 + 선 1이다.")}</p><p>${inline("`DataTable`의 행 높이 탭은 「한 줄 · 기본 · 넉넉」이고 속성은 `data-rows=\"single|default|comfortable\"`이다. 「한 줄」은 `compact`의 세로 값(행 33)에 보조 줄을 화면에서만 숨기고, 숨긴 글을 그 칸의 `title`로 옮긴다. 「넉넉」은 `ui-table--comfortable`이다. 세 탭은 사이트 밀도와 상관없이 모두 둔다.")}</p></div>${ex}${foundationExample("DataTable/밀도 세 단계")}`;
  }

  /* 7. 좁은 폭과 손가락 화면: 역할이 폭과 입력 방식에 따라 바뀌는 값. 조건은 tokens.json density.media 셋이다.
     narrow(768px 미만): 간격 역할의 narrow. touch(손가락 화면과 600px 미만): 역할의 touch.
     typeNarrow(600px 미만): 글자 역할은 narrow 스타일로 바꿔 끼고(없으면 넓은 폭 스타일), 그 스타일의 좁은 폭 값(type.groups[].styles[].narrow)을 쓴다 */
  function narrowType(r, lv) {
    const raw = (r.narrow && r.narrow[lv]) || r.values[lv];
    const spec = typeof raw === "string" ? { style: raw } : raw || {};
    const st = typeStyle(spec.style);
    if (!st) return null;
    const n = st.narrow || {};
    const weight = spec.weight != null ? spec.weight : n.fontWeight != null ? n.fontWeight : st.fontWeight;
    return { size: num(n.fontSize || st.fontSize), line: num(n.lineHeight || st.lineHeight), weight: Number(weight) };
  }
  function wideType(r, lv) {
    const raw = r.values[lv];
    const spec = typeof raw === "string" ? { style: raw } : raw || {};
    const st = typeStyle(spec.style);
    return st ? { size: num(st.fontSize), line: num(st.lineHeight), weight: Number(spec.weight != null ? spec.weight : st.fontWeight) } : null;
  }
  /* 좁은 폭 값 한 줄: [역할, 조건 키, 단계마다 { main } ] */
  function narrowRows() {
    const lvs = levelsOf(), out = [];
    for (const r of D.density.roles) {
      if (r.kind === "type") {
        const vals = lvs.map(l => ({ wide: wideType(r, l.id), narrow: narrowType(r, l.id) }));
        if (!vals.some(v => v.wide && v.narrow && (v.wide.size !== v.narrow.size || v.wide.line !== v.narrow.line || v.wide.weight !== v.narrow.weight))) continue;
        /* 굵기는 넓은 폭과 달라질 때만 붙인다 */
        out.push({ role: r, media: "typeNarrow", cells: vals.map(v => v.narrow ? { main: `${v.narrow.size}/${v.narrow.line}${v.wide && v.wide.weight !== v.narrow.weight ? ` ${v.narrow.weight}` : ""}` } : null) });
        continue;
      }
      for (const set of ["narrow", "touch"]) {
        if (!r[set]) continue;
        out.push({ role: r, media: set, cells: lvs.map(l => { const c = roleCell(r, l.id, set) || roleCell(r, l.id); return c && { main: c.main }; }) });
      }
    }
    return out;
  }
  const MEDIA_LABEL = { narrow: "768px 미만", touch: "손가락 화면과 600px 미만", typeNarrow: "600px 미만(글자)" };
  /* 조건마다 표 하나. 열은 역할(남는 폭) + 세 단계 값이라 1200px 본문(606)에 든다 */
  function narrowTable() {
    const lvs = levelsOf(), media = D.density.media || {}, all = narrowRows();
    const head = ["역할"].concat(lvs.map(l => ({ html: `<code class="ui-code">${esc(l.id)}</code>`, label: l.name })));
    const tables = ["narrow", "touch", "typeNarrow"].map(k => {
      const rows = all.filter(x => x.media === k).map(x => [H(`<a class="ui-link" href="#token-${esc(x.role.name)}" data-media="${esc(k)}"><code class="ui-code">${esc(x.role.name)}</code></a>`)]
        .concat(lvs.map((l, i) => H(`${lvTag(l)}<span class="app-mono">${esc(x.cells[i] ? x.cells[i].main : "—")}</span>`))));
      if (!rows.length) return "";
      return sub(`${esc(MEDIA_LABEL[k])} ${count(`${rows.length}개`)}`, `${muted(inline(`${media[k] ? `\`${media[k].query}\`. ` : ""}${media[k] && media[k].usage ? media[k].usage : ""}`))}${tokenTable(`좁은 폭 값: ${MEDIA_LABEL[k]}`, head, rows, { primary: 0, narrow: i => i === 0 ? "title" : LEVEL_NARROW, nowrap: i => i > 0 })}`, `narrow-${k}`);
    }).join("");
    const h1 = typeStyle("heading-1");
    const example = h1 && h1.narrow ? `(\`heading-1\` ${num(h1.fontSize)}/${num(h1.lineHeight)} → ${num(h1.narrow.fontSize)}/${num(h1.narrow.lineHeight)} 등)` : "";
    return `${muted(inline(`조건은 셋이다. 글자 역할은 600px 미만에서 글자 토큰의 좁은 폭 값을 쓴다${example}. 값은 px이고, 글자는 크기/줄 높이다. 44px 규칙은 밀도보다 먼저다. 표에 없는 역할은 폭에 따라 바뀌지 않는다.`))}<div class="ui-stack ui-stack--block">${tables}</div><p class="ui-text ui-text--sm ui-text--muted">${inline("쪽 여백이 좁은 폭에서 표를 화면 끝까지 붙이는 그림은 [레이아웃](foundations-layout.html#s-gutter) 쪽에 있다.")}</p>`;
  }

  /* 쪽 여백 그림: 레이아웃 쪽 「쪽 여백」 절이 쓴다 */
  function gutterFigure() {
    const r = densityRole("page-gutter");
    if (!r) return "";
    const lv = D.density.default;
    const wide = rolePx(r.values[lv]).px, narrow = rolePx((r.narrow || r.values)[lv]).px;
    const levelName = (D.density.levels.find(x => x.id === lv) || {}).name || lv;
    const screen = (label, bleed) => `<figure class="app-gutter${bleed ? " app-gutter--bleed" : ""}"><div class="app-gutter__screen" aria-hidden="true"><span class="app-gutter__side"></span><div class="app-gutter__body"><span class="app-gutter__title"></span><span class="app-gutter__line"></span><span class="app-gutter__line app-gutter__line--short"></span><div class="app-gutter__table"><span class="app-gutter__row"></span><span class="app-gutter__row"></span><span class="app-gutter__row"></span></div></div><span class="app-gutter__side"></span></div><figcaption class="ui-text ui-text--sm ui-text--muted">${label}</figcaption></figure>`;
    return `<div class="ui-stack ui-stack--group"><div class="ui-grid app-gutter-pair">${screen("600px 이상: 표는 쪽 여백 안의 상자", false)}${screen(`600px 미만: 표가 쪽 여백만큼 밖으로 나가 화면 끝까지 붙고, 행 글자는 쪽 제목과 같은 선`, true)}</div>${muted(inline(`파랗게 칠한 띠가 \`page-gutter\`다. ${esc(levelName)} 밀도의 \`:root\` 값은 768px 이상 ${esc(wide)}, 미만 ${esc(narrow)}다. \`AppShell\` 본문·\`TopNav\` 안쪽·\`Container\`·쪽 틀(\`ui-page\`)이 이 값을 같은 식으로 읽는다. 그림의 두 문장은 \`README.md\` 「배치」의 「600px 미만에서 목록·표·요약 묶음은 화면 끝까지 붙는다」를 줄였다.`))}</div>`;
  }

  /* 9. 검사: 판정 이름은 검사기 원천(density.py · check_spacing.py · audit.mjs)에서 build.py 가 읽는다 */
  function checkTables() {
    const c = D.guides.foundations.checks;
    const build = tokenTable("빌드 검사", ["번호", "보는 것"], c.build.map(b => [H(`<span class="app-mono">${b.num}</span>`), b.text]), { primary: 1, narrow: i => i === 0 ? "end" : "block" });
    const spacing = tokenTable("정적 검사", ["판정", "어기는 경우", "샘플에서"], c.spacing.map(x => [H(`<span class="ui-table__nowrap">${esc(x.name)}</span>`), x.text, H(x.fail ? '<span class="ui-badge ui-badge--danger ui-badge--subtle"><span class="ui-badge__dot"></span>실패</span>' : '<span class="ui-badge ui-badge--warning ui-badge--subtle"><span class="ui-badge__dot"></span>경고</span>')]), { primary: 1, narrow: i => i === 0 ? "title" : i === 2 ? "end" : "block" });
    const page = tokenTable("쪽 단위 검사", ["판정", "샘플에서"], c.gates.map(n => [H(`<span class="ui-table__nowrap">${esc(n)}</span>`), H('<span class="ui-badge ui-badge--danger ui-badge--subtle"><span class="ui-badge__dot"></span>실패</span>')]).concat(c.warnings.map(n => [H(`<span class="ui-table__nowrap">${esc(n)}</span>`), H('<span class="ui-badge ui-badge--warning ui-badge--subtle"><span class="ui-badge__dot"></span>경고</span>')])), { primary: 0, narrow: i => i === 0 ? "title" : "end" });
    return sub("빌드 검사", `${muted(inline("`python3 scripts/build_tokens.py`가 밀도 역할을 `tokens.css`에 낼 때 본다(`scripts/density.py`). 어기면 `tokens.css`를 쓰지 않고 종료 코드 1이다."))}${build}`, "check-build") +
      sub("정적 검사", `${muted(inline("`python3 scripts/check_spacing.py`가 샘플 사이트의 마크업·CSS 글자를 읽는다. `--root 제품 폴더`로 제품 코드를 보면 모두 경고다(쓰는 법은 [시작하기 「내 코드가 규칙을 지키나」](getting-started.html#u-check))."))}${spacing}`, "check-static") +
      sub("쪽 단위 검사", `${muted(inline(`\`node tools/capture/capture.mjs --only 'Sample-*'\`가 샘플 쪽을 밝음 1200·700·390px로 띄워 잰다(\`auditPage\`). 관문 ${c.gates.length}개에 걸리면 캡처가 실패하고 종료 코드 1이다. \`--page-advisory\`를 붙이면 관문도 경고로만 남는다. 요소에 \`data-audit-skip="<판정>: <이유>"\`를 달면 그 판정에서 뺀다.`))}${page}`, "check-page");
  }

  /* 미리보기 예시 묶음 하나를 예시 틀(Example)로: 컴포넌트 상세의 「변형과 상태」와 같은 틀·코드다 */
  /* opts.width: "390" 이면 폭 고르기 없이 390px iframe 으로 고정한 견본이다. opts.title·opts.note 는 제목과 한 줄 설명을 바꾼다 */
  function foundationExample(key, opts) {
    const e = (D.guides.foundations.examples || {})[key];
    if (!e) return "";
    const o = opts || {};
    const fixed = o.width ? ` data-width-value="${esc(o.width)}" data-widths="off"` : "";
    const src = `../../../components/${e.component}/preview.html?example=${encodeURIComponent(e.name)}`;
    const names = e.shape ? e.shape.classes.concat(e.shape.attrs) : [];
    const note = [e.note ? inline(e.note.replace(/[.。]?$/, ".")) : "", names.length ? `이 모양을 만드는 클래스·속성: ${names.map(n => `<code class="ui-code">${esc(n)}</code>`).join(", ")}` : ""].filter(Boolean).join(" ");
    return `<figure class="ui-example" data-ui="example" data-src="${esc(src)}"${fixed}><figcaption class="ui-example__bar"><p class="ui-example__title">${esc(`${e.component} · ${o.title || e.title}`)}</p></figcaption>${(o.note || note) ? `<p class="ui-example__note">${o.note ? inline(o.note) : note}</p>` : ""}${e.source ? `<template class="ui-example__source">${e.source}</template>` : ""}</figure>`;
  }

  /* 값 칸: 별칭(var(--space-16))은 가리키는 토큰 이름을 보이고 실제 값을 아랫줄에 둔다(색 표와 같은 꼴) */
  const KINDS = ["spacing", "radius", "size", "duration", "easing", "distance", "scale", "blur", "zIndex", "breakpoint"];
  function valueCell(value) {
    const m = /^var\(--([a-z0-9-]+)\)$/.exec(String(value));
    const base = m && KINDS.reduce((a, k) => a.concat(D[k] ? D[k].tokens : []), []).find(x => x.name === m[1]);
    if (!base) return `<span class="app-mono app-value">${esc(value)}</span>`;
    return `<span class="app-value"><span class="app-mono">${esc(m[1])}</span><span class="ui-table__sub app-mono">${esc(base.value)}</span></span>`;
  }
  /* 이름 아래 보조 줄의 값: 별칭이면 가리키는 토큰 이름과 실제 값 */
  function valueSub(value) {
    const m = /^var\(--([a-z0-9-]+)\)$/.exec(String(value));
    const base = m && KINDS.reduce((a, k) => a.concat(D[k] ? D[k].tokens : []), []).find(x => x.name === m[1]);
    return `<span class="app-mono">${esc(base ? `${m[1]} · ${base.value}` : value)}</span>`;
  }
  function space(data, view) {
    setup(data);
    /* 원시 간격을 가리키는 밀도 역할(어느 단계·폭에서든). 쓰임 아랫줄에 둔다 */
    const pointing = name => (data.density && Array.isArray(data.density.roles) ? data.density.roles : [])
      .filter(r => ["values", "narrow", "touch"].some(k => r[k] && Object.values(r[k]).includes(`{${name}}`))).map(r => r.name);
    const rows = data.spacing.tokens.map(t => {
      const w = /^var\(/.test(t.value) ? t.value : `var(--${t.name})`;
      const roles = pointing(t.name);
      return [H(nameCell(t.name)), H(valueCell(t.value)), H(`<span class="app-bar" style="--_w: ${esc(w)}" aria-hidden="true"></span>`), H(`${inline(t.usage || "")}${roles.length ? `<span class="ui-table__sub">가리키는 역할: ${roles.map(n => `<a class="ui-link" href="#token-${esc(n)}"><code class="ui-code">${esc(n)}</code></a>`).join(", ")}</span>` : ""}`)];
    });
    const scale = S.section("s-scale", "원시 눈금", `${muted(inline("역할이 가리키는 원시 간격이다. 화면을 조립하는 CSS는 역할을 읽고, 원시 값은 부품 안쪽의 고정 치수(배지 안쪽, 메뉴 항목 높이)에만 직접 쓴다. `space-16` 이상을 직접 쓰면 정적 검사의 「역할 건너뛰기」 경고다. 「쓰임」은 부품 안에서 직접 쓰는 자리이고, 아랫줄은 그 값을 가리키는 밀도 역할이다."))}${data.spacing.note ? muted(inline(data.spacing.note)) : ""}${tokenTable("간격 단계", ["토큰", "값", "막대", "쓰임"], rows, { narrow: i => i === 0 ? "title" : i === 1 ? "end" : i === 2 ? "hide" : "block" })}`, { count: data.spacing.tokens.length });
    if (!data.density || !Array.isArray(data.density.roles)) {
      view.innerHTML = wrap(S.pageHead("간격과 밀도", headDesc("space")), newTokens("space", { id: "s-new" }) + scale + rulesSections("space", "sp"));
      return;
    }
    const den = data.density;
    view.innerHTML = wrap(S.pageHead("간격과 밀도", headDesc("space")),
      S.section("s-nest", "그릇 다섯 겹", `${muted(inline("간격은 요소가 어느 그릇 안에 있느냐로 고른다. 묶음 안은 가깝게, 묶음 사이는 멀게 둔다. 절 안(`gap-block`)과 쪽 안(`gap-section`)은 모든 밀도와 폭에서 1:2다."))}${nestFigure()}`) +
      S.section("s-roles", "역할 표", `${muted(inline(`\`tokens.json\`의 \`density.roles\`다. 사이트 최상위 요소의 \`${den.attribute}\`가 단계를 고르고, 없으면 \`${den.default}\`다. 값은 768px 이상 마우스 화면의 px이고, 아랫줄은 가리키는 원시 토큰이다. 좁은 폭 값은 아래 「좁은 폭과 손가락 화면」에 있다.`))}<div class="ui-stack ui-stack--block">${roleTables()}</div>`, { count: den.roles.length }) +
      S.section("s-try", "밀도 바꿔 보기", `${muted(inline("같은 견본을 세 단계로 바꿔 본다. 견본 상자에 단 `data-density`(섬)만 바꾼다. 행 끝 단추와 찾기 칸은 행과 도구 줄이 정한 높이를 따른다."))}${densityDemo()}`) +
      S.section("s-pick", "사이트 성격별 고르기", pickTables()) +
      S.section("s-mix", "섞는 규칙", `${muted(inline("사이트 하나에 밀도 하나다. 다른 밀도는 아래 네 경우에만 두고, 섬은 테두리나 바탕이 있는 상자에 단다."))}${mixRules()}`) +
      S.section("s-rows", "행 높이와 행 안 조작 요소", rowRules()) +
      S.section("s-narrow", "좁은 폭과 손가락 화면", narrowTable()) +
      scale +
      S.section("s-check", "검사", checkTables()) +
      newTokens("space", { id: "s-new" }) +
      rulesSections("space", "sp"));
    /* 밀도 바꿔 보기: 분할 선택이 견본 상자의 data-density 와 아래 한 줄을 바꾼다 */
    view.addEventListener("change", e => {
      if (e.target.name !== "density-demo") return;
      const box = view.querySelector("[data-density-demo]");
      if (box) box.setAttribute("data-density", e.target.value);
      const note = view.querySelector("[data-density-note]");
      if (note) note.innerHTML = densityNote(e.target.value);
    });
  }

  /* ── 모서리 ── */
  function radius(data, view) {
    setup(data);
    const boxes = `<ul class="ui-grid ui-grid--auto app-palette" style="--_min: 160px">${data.radius.tokens.map(t => `<li class="ui-stack ui-stack--8"><span class="app-radius" style="--_r: var(--${esc(t.name)})" aria-hidden="true"></span><span class="ui-stack ui-stack--4">${S.copyName(t.name, `--${t.name}`)}<span class="ui-text ui-text--caption ui-text--subtle app-mono">${esc(t.value)}</span></span></li>`).join("")}</ul>`;
    const rows = data.radius.tokens.map(t => [H(nameCell(t.name)), H(valueCell(t.value)), t.usage]);
    view.innerHTML = wrap(S.pageHead("모서리", headDesc("radius")),
      S.section("s-boxes", "단계", `${boxes}${tokenTable("모서리", ["토큰", "값", "쓰임"], rows, { narrow: i => i === 0 ? "title" : i === 1 ? "end" : "block" })}`, { count: data.radius.tokens.length }) +
      rulesSections("radius", "r"));
  }

  /* ── 그림자 ── */
  function shadow(data, view) {
    setup(data);
    const themes = data.themes.map(t => t.id);
    const panels = `<div class="ui-grid ui-grid--2">${themes.map(th => `<div class="app-theme-panel" data-theme="${th}"><p class="ui-text ui-text--sm ui-text--muted">${THEME_KO[th]}</p><div class="ui-stack ui-stack--block">${data.shadow.tokens.map(t => `<div class="app-shadow" style="--_s: var(--${esc(t.name)})"><code class="ui-code">${esc(t.name)}</code><span class="ui-text ui-text--caption ui-text--subtle app-mono">${esc(typeof t.value === "object" ? t.value[th] : t.value)}</span></div>`).join("")}</div></div>`).join("")}</div>`;
    const rows = data.shadow.tokens.map(t => [H(nameCell(t.name)), t.usage]);
    view.innerHTML = wrap(S.pageHead("그림자", headDesc("shadow")),
      newTokens("shadow", { id: "s-new", demo: DEMO }) +
      S.section("s-panels", "두 테마의 그림자", `${muted("어두운 테마는 그림자 대신 한 단계 밝은 면으로 띄운다. 두 판을 나란히 놓았다.")}${panels}${tokenTable("그림자 쓰임", ["토큰", "쓰임"], rows)}`, { count: data.shadow.tokens.length }) +
      rulesSections("shadow", "sh"));
  }

  /* ── 움직임: 재생 견본. 움직임 줄이기 설정에서는 ui-root 가 거리·배율·흐림 토큰을 덮어 제자리에 머문다 ── */
  function demo(kind, style, label) {
    return `<div class="ui-cluster ui-cluster--12 ui-cluster--nowrap"><button type="button" class="ui-btn ui-btn--secondary ui-btn--sm ui-btn--icon" data-play aria-label="${esc(label)} 재생"><i class="ui-icon ui-icon--sm" data-icon="play"></i></button><span class="app-demo app-demo--${kind}" style="${esc(style)}"><span class="app-demo__dot"></span></span></div>`;
  }
  function playAll(label) { return `<button type="button" class="ui-btn ui-btn--secondary ui-btn--sm" data-play-all><i class="ui-icon ui-icon--sm" data-icon="play"></i>${esc(label)}</button>`; }
  function motion(data, view) {
    setup(data);
    const nn = i => i === 0 ? "title" : i === 1 ? "end" : "block";
    /* 재생 칸은 재생 단추와 견본(최대 control-md 40)을 한 줄로 묶어, 행이 row-h 보다 높다. 쪽 단위 검사의 행 높이에서 뺀다 */
    const playSkip = "행 높이: 재생 단추와 움직임 견본을 묶은 칸이라 행이 row-h보다 높다";
    /* 재생 칸(단추 + 견본 트랙 128)이 넓어, 목차 옆 좁은 본문(680 안팎)에서 쓰임 열 최소 폭(160)을 지키면 표가 가로로 밀린다. 남는 폭 열을 두지 않는다 */
    const free = { primary: null };
    const dur = tokenTable("움직임 길이", ["토큰", "값", "재생", "쓰임"], data.duration.tokens.map(t => [H(nameCell(t.name)), H(valueCell(t.value)), H(demo("track", `--_d: var(--${t.name}); --_e: var(--ease-smooth-out)`, t.name)), t.usage]), Object.assign({ narrow: nn, auditSkip: playSkip }, free));
    const ease = tokenTable("움직임 곡선", ["토큰", "값", "재생", "쓰임"], data.easing.tokens.map(t => [H(nameCell(t.name)), H(`<span class="app-mono app-usage">${esc(t.value).split(" ").map(p => `<span class="app-nw">${p.replace("(", "<wbr>(")}</span>`).join(" ")}</span>`), H(demo("track", `--_d: var(--duration-very-slow); --_e: var(--${t.name})`, t.name)), t.usage]), Object.assign({ narrow: i => i === 0 ? "title" : "block", auditSkip: playSkip }, free));
    const kindDemo = { distance: "rise", scale: "grow", blur: "focus" };
    const small = ["distance", "scale", "blur"].map(k => {
      const label = { distance: "거리", scale: "크기 비율", blur: "흐림" }[k];
      return S.section(`s-${k}`, label, (data[k].note ? muted(inline(data[k].note)) : "") + `<div>${playAll(`${label} 모두 재생`)}</div>` +
        tokenTable(label, ["토큰", "값", "재생", "쓰임"], data[k].tokens.map(t => [H(nameCell(t.name)), H(valueCell(t.value)), H(demo(kindDemo[k], `--_v: var(--${t.name})`, t.name)), t.usage]), Object.assign({ narrow: nn, auditSkip: playSkip }, free)), { count: data[k].tokens.length });
    }).join("");
    view.innerHTML = wrap(S.pageHead("움직임", headDesc("motion"), `<p class="ui-text ui-text--sm ui-text--subtle">재생 단추를 누르면 견본이 그 토큰으로 움직인다. 움직임 줄이기 설정에서는 거리·배율·흐림이 0과 1로 덮여 제자리에 머문다.</p>`),
      S.section("s-duration", "길이", (data.duration.note ? muted(inline(data.duration.note)) : "") + `<div>${playAll("길이 모두 재생")}</div>${dur}`, { count: data.duration.tokens.length }) +
      S.section("s-easing", "곡선", `${muted(`재생은 모두 ${code("duration-very-slow")}로 움직인다.`)}${data.easing.note ? muted(inline(data.easing.note)) : ""}<div>${playAll("곡선 모두 재생")}</div>${ease}`, { count: data.easing.tokens.length }) +
      small + rulesSections("motion", "m"));
    view.addEventListener("click", e => {
      const one = e.target.closest("[data-play]");
      const all = e.target.closest("[data-play-all]");
      const targets = one ? [one.parentNode.querySelector(".app-demo")]
        : all ? Array.from(all.closest("section").querySelectorAll(".app-demo")) : [];
      targets.forEach(play);
    });
  }
  /* 처음 자리로 바로 돌린 뒤 다음 그림에서 토큰의 길이·곡선으로 끝 자리로 간다 */
  function play(el) {
    el.removeAttribute("data-on");
    void el.offsetWidth;
    requestAnimationFrame(() => el.setAttribute("data-on", ""));
  }

  /* ── 아이콘: 격자(이름 검색 · 굵기 · 크기 · 이름 복사) ── */
  function icons(data, view) {
    setup(data);
    const I = data.guides.foundations.icons;
    const seg = (name, label, opts, value) => `<div class="ui-segmented ui-segmented--sm" data-ui="segmented" role="radiogroup" aria-label="${esc(label)}"><span class="ui-segmented__thumb" aria-hidden="true"></span>${opts.map(o => `<label class="ui-segmented__item"><input class="ui-segmented__input" type="radio" name="${name}" value="${esc(o[0])}"${o[0] === value ? " checked" : ""}><span>${esc(o[1])}</span></label>`).join("")}</div>`;
    const sizes = data.size.tokens.filter(t => /^icon-/.test(t.name));
    const sizeCls = { "icon-sm": "ui-icon--sm", "icon-md": "", "icon-lg": "ui-icon--lg" };
    const used = I.items.filter(i => i.components.length).length;
    const controls = `<div class="ui-cluster ui-cluster--12 app-icon-controls"><div class="ui-field app-icon-search"><label class="ui-field__label ui-sr-only" for="icon-q">아이콘 이름</label><input class="ui-input" id="icon-q" type="search" placeholder="이름으로 찾기" autocomplete="off"></div>${seg("icon-weight", "굵기", ["regular", "fill", "bold"].filter(w => I.weights.indexOf(w) >= 0).concat(I.weights.filter(w => ["regular", "fill", "bold"].indexOf(w) < 0)).map(w => [w, w]), "regular")}${seg("icon-size", "크기", sizes.map(t => [t.name, `${t.name} ${t.value}`]), "icon-lg")}</div>`;
    view.innerHTML = wrap(S.pageHead("아이콘", headDesc("icons"), `<p class="ui-text ui-text--sm ui-text--subtle">${inline(`저장소 \`vendor/phosphor/\`에 든 아이콘 ${I.items.length}개, 굵기 ${I.weights.length}가지다. ${used}개는 부품 미리보기나 스크립트가 쓴다(\`dist/components.json\` 색인).`)}</p>`),
      S.section("s-grid", "아이콘 목록", `${controls}<p class="ui-text ui-text--sm ui-text--muted" id="icon-count" role="status"></p><div id="icon-grid"></div>`, { count: I.items.length }) +
      S.section("s-size", "크기", tokenTable("아이콘 크기", ["토큰", "값", "견본", "쓰임"], sizes.map(t => [H(`<span class="ui-table__primary">${S.copyName(t.name, `--${t.name}`)}</span>`), H(valueCell(t.value)), H(`<span class="app-icon-sample"><i class="ui-icon ${sizeCls[t.name] || ""}" data-icon="gear"></i></span>`), t.usage]), { narrow: i => i === 0 ? "title" : i === 1 ? "end" : "block" }), { count: sizes.length }) +
      rulesSections("icons", "i"));
    const grid = view.querySelector("#icon-grid"), status = view.querySelector("#icon-count"), q = view.querySelector("#icon-q");
    let weight = "regular", size = "icon-lg";
    function draw() {
      const term = q.value.trim().toLowerCase();
      const list = I.items.filter(i => !term || i.name.indexOf(term) >= 0);
      status.textContent = term ? `「${q.value.trim()}」 ${list.length}개` : `${list.length}개`;
      if (!list.length) {
        grid.innerHTML = A.emptyState({ compact: true, icon: "magnifying-glass", title: `「${q.value.trim()}」와 맞는 결과가 없다`, text: "검색어를 바꾼다.", action: '<button type="button" class="ui-btn ui-btn--secondary" data-clear>검색어 지우기</button>' });
        return;
      }
      grid.innerHTML = `<ul class="ui-grid ui-grid--auto ui-grid--gap-12 app-icon-grid" style="--_min: 152px" data-audit-skip="낱말 안 줄바꿈: 아이콘 이름(magnifying-glass-minus)이 칸 폭보다 길어 붙임표에서 꺾는다. 이름을 자르지 않고 다 보인다">${list.map(i => {
        const has = i.weights.indexOf(weight) >= 0;
        return `<li class="ui-card ui-card--compact app-icon-cell"><span class="app-icon-cell__glyph">${has ? `<i class="ui-icon ${sizeCls[size] || ""}" data-icon="${esc(i.name)}"${weight !== "regular" ? ` data-weight="${weight}"` : ""}></i>` : '<span class="ui-text ui-text--caption ui-text--subtle">이 굵기 없음</span>'}</span>${S.copyName(i.name, i.name)}<span class="ui-text ui-text--caption ui-text--subtle">${i.components.length ? `부품 ${i.components.length}개` : "부품에서 안 씀"}</span></li>`;
      }).join("")}</ul>`;
    }
    q.addEventListener("input", draw);
    view.addEventListener("click", e => { if (e.target.closest("[data-clear]")) { q.value = ""; draw(); q.focus(); } });
    view.addEventListener("change", e => {
      if (e.target.name === "icon-weight") { weight = e.target.value; draw(); }
      if (e.target.name === "icon-size") { size = e.target.value; draw(); }
    });
    draw();
  }

  /* ── 레이아웃: 폭 토큰과 끝선 · 쪽 틀과 겉 틀 · 쪽 머리 · 절 리듬 · 읽는 쪽 · 띠 · 표와 폼의 폭 · 격자와 폭 기준 ── */
  const SIZE_DEMO = {
    "control-sm": '<button type="button" class="ui-btn ui-btn--secondary ui-btn--sm">단추</button><input class="ui-input ui-input--sm" aria-label="작은 입력 칸 견본" placeholder="입력 칸">',
    "control-md": '<button type="button" class="ui-btn ui-btn--secondary">단추</button><input class="ui-input" aria-label="기본 입력 칸 견본" placeholder="입력 칸">',
    "control-lg": '<button type="button" class="ui-btn ui-btn--primary ui-btn--lg">단추</button><input class="ui-input ui-input--lg" aria-label="큰 입력 칸 견본" placeholder="입력 칸">',
    "icon-sm": '<span class="app-icon-sample"><i class="ui-icon ui-icon--sm" data-icon="gear"></i></span>',
    "icon-md": '<span class="app-icon-sample"><i class="ui-icon" data-icon="gear"></i></span>',
    "icon-lg": '<span class="app-icon-sample"><i class="ui-icon ui-icon--lg" data-icon="gear"></i></span>'
  };
  const GRID_ROWS = [[12], [6, 6], [4, 8], [3, 9], [4, 4, 4]];
  function gridDemo() {
    const cell = n => `  <div class="ui-grid__span-${n}"><div class="ui-card ui-card--sunken ui-card--compact"><span class="ui-text ui-text--sm">span-${n}</span></div></div>`;
    const markup = `<div class="ui-stack ui-stack--8">\n${GRID_ROWS.map(r => `<div class="ui-grid ui-grid--12 ui-grid--gap-8">\n${r.map(cell).join("\n")}\n</div>`).join("\n")}\n</div>`;
    return `<figure class="ui-example" data-ui="example"><figcaption class="ui-example__bar"><p class="ui-example__title">12열 격자와 칸 걸치기</p></figcaption><div class="ui-example__stage"><div class="ui-example__canvas">${markup}</div></div></figure>`;
  }
  const sizePx = n => num(rawPx(n));
  const lvHead = () => levelsOf().map(l => ({ html: `<code class="ui-code">${esc(l.id)}</code>`, label: l.name }));
  const mono = s => H(`<span class="app-mono">${esc(s)}</span>`);
  /* 역할 한 단계의 px 수(간격·크기). 글자 역할은 글자 크기 */
  function rv(name, lv, set) {
    const r = densityRole(name);
    const c = r && roleCell(r, lv, set);
    if (!c) return null;
    return r.kind === "type" ? roleType((set ? r[set] : r.values)[lv]).size : num(c.main);
  }
  const readMax = lv => sizePx("measure") + rv("gap-aside", lv) + sizePx("side-width");

  /* 1. 시작선 하나 · 끝선 둘: 쪽 그림 위에 세 선을 덧그린다. 글 덩어리는 글 끝선, 표·카드 줄은 쪽 끝선에서 멈춘다 */
  function linesFigure() {
    const bar = (cls, w) => `<span class="app-lines__bar${cls ? ` app-lines__bar--${cls}` : ""}"${w ? ` data-to="${w}"` : ""}></span>`;
    /* 글 끝선 자리: 그림 속 쪽 폭(content-max)에 대한 measure 의 비율 */
    const ratio = (sizePx("measure") / sizePx("content-max")).toFixed(4);
    const page = `<div class="app-lines__page" style="--_r: ${ratio}" aria-hidden="true"><span class="app-lines__rule app-lines__rule--start"></span><span class="app-lines__rule app-lines__rule--measure"></span><span class="app-lines__rule app-lines__rule--end"></span>` +
      `${bar("title", "measure")}${bar("", "measure")}${bar("", "measure")}<span class="app-lines__table" data-to="end"></span><span class="app-lines__cards" data-to="end"><span></span><span></span><span></span></span>${bar("", "measure")}</div>`;
    const key = [["start", "시작선", "쪽 좌우 여백(`page-gutter`) 안쪽 한 줄. 상표·쪽 제목·절 제목·표 상자·카드가 여기서 시작한다"],
      ["measure", "글 끝선", "시작선 + `measure`(680). 읽는 글·한 열 폼·쪽 머리 설명이 멈춘다"],
      ["end", "쪽 끝선", "본문 영역의 오른쪽 끝(`content-max` 안). 표·격자·카드 줄·도구 줄이 멈춘다"]];
    return `<figure class="app-lines">${page}<figcaption><ul class="app-lines__key">${key.map(k => `<li><span class="app-lines__swatch app-lines__swatch--${k[0]}" aria-hidden="true"></span><span><strong>${esc(k[1])}</strong> ${inline(k[2])}</span></li>`).join("")}</ul></figcaption></figure>`;
  }
  function widthTable() {
    const lvs = levelsOf();
    const tok = n => D.size.tokens.find(t => t.name === n) || {};
    const rows = ["measure", "content-max", "side-width"].map(n => [H(`<a class="ui-link" href="#token-${esc(n)}"><code class="ui-code">${esc(n)}</code></a>`), mono(String(sizePx(n))), H(inline(tok(n).usage || ""))]);
    rows.push([H(`<a class="ui-link" href="${esc(A.frame.href(`foundations-space.html#token-read-max`))}"><code class="ui-code">read-max</code></a>`), mono(lvs.map(l => readMax(l.id)).join(" · ")), H(inline(`\`measure\` + \`gap-aside\` + \`side-width\`. 값은 ${lvs.map(l => `\`${l.id}\``).join(" · ")} 순서다. \`<html data-width="read">\`가 \`content-max\`를 이 값으로 줄인다`))]);
    rows.push([H('<span class="ui-table__nowrap"><code class="ui-code">field-short</code> · <code class="ui-code">field-medium</code></span>'), mono(`${sizePx("field-short")} · ${sizePx("field-medium")}`), H(inline("내용이 짧은 입력 칸의 폭(`ui-field--short`·`ui-field--medium`). 단추·배지처럼 내용 폭이라 끝선으로 세지 않는다"))]);
    return tokenTable("폭 토큰", ["토큰", "px", "쓰는 곳"], rows, { narrow: i => i === 0 ? "title" : i === 1 ? "end" : "block", nowrap: i => i < 2 });
  }

  /* 2. 쪽 틀 셋 · 겉 틀 셋 · data-width 둘: 쓰는 샘플 쪽은 build.py 가 각 쪽 HTML 에서 읽은 것이다 */
  function pagesWhere(test, sitesOnly) {
    const out = [];
    (D.guides.foundations.sites || []).forEach(s => {
      const hit = s.pages.filter(p => test(p, s));
      if (!hit.length) return;
      const all = sitesOnly || hit.length === s.pages.length;
      /* 링크는 그 사이트 첫 쪽(index.html)이 경우에 들면 첫 쪽, 아니면 든 쪽 가운데 첫째로 간다 */
      const first = hit.find(p => p.file === "index.html") || hit[0];
      out.push(`<a class="ui-link" data-sample-link href="${esc(siteLink(s, first.file))}">${esc(s.name)}</a>${all ? "" : ` <span class="ui-text ui-text--subtle">${esc(hit.length > 3 ? `쪽 ${hit.length}개` : hit.map(p => p.file.replace(/\.html$/, "")).join(", "))}</span>`}`);
    });
    return out.length ? S.meta(out) : '<span class="ui-text ui-text--subtle">—</span>';
  }
  function framesTables() {
    const frames = [
      ["content", "한 열. 표·격자·카드 줄이 쪽 끝선까지 간다. `data-frame`이 없으면 이 틀이다"],
      ["read", "글 본문(`measure`)과 옆 칸(`side-width`)을 한 묶음으로 시작선에 붙인다. 옆 칸은 본문 끝에서 `gap-aside` 떨어진다. 옆 칸이 없으면 본문 칸이 쪽 폭을 받는다(문단은 `measure`에서 멈춘다)"],
      ["bands", "화면 폭 띠(`ui-band`)를 쌓는다. 쪽 틀은 여백과 간격을 두지 않는다"]
    ];
    const shells = [
      ["AppShell", "사이드 240 + 위 막대 56. 쪽 틀은 `ui-app-shell__main` 안에 두고, 여백은 앱 틀 본문이 준다", "AppShell"],
      ["page-shell", "`TopNav --full` 아래에 왼쪽 탐색 240(`ui-page-shell__nav`)과 쪽 틀을 놓는다", "Page"],
      ["TopNav", "상단 막대 아래에 `<main class=\"ui-page\">`를 둔다. 상표와 쪽 제목이 같은 x다", "TopNav"]
    ];
    const uses = html => `<span class="ui-table__sub">쓰는 샘플: ${html}</span>`;
    const ft = tokenTable("쪽 틀", ["data-frame", "배치"], frames.map(f => [H(`<code class="ui-code">${esc(f[0])}</code>`), H(`${inline(f[1])}${uses(pagesWhere(p => p.frame === f[0]))}`)]), { primary: 1, narrow: i => i === 0 ? "title" : "block" });
    const shellName = s => s === "page-shell" ? "<code class=\"ui-code\">TopNav --full</code> + <code class=\"ui-code\">ui-page-shell</code>" : `<code class="ui-code">${esc(s)}</code>`;
    const st = tokenTable("겉 틀", ["겉 틀", "모양"], shells.map(s => [H(`<a class="ui-link" href="${esc(A.frame.componentHref(s[2]))}">${shellName(s[0])}</a>`), H(`${inline(s[1])}${uses(pagesWhere(p => p.shell === s[0]))}`)]), { primary: 1, narrow: i => i === 0 ? "title" : "block" });
    const wt = tokenTable("폭 속성", ["속성", "다는 곳", "뜻"], [
      [H('<code class="ui-code">data-width="read"</code>'), H('<code class="ui-code">&lt;html&gt;</code>'), H(`${inline("사이트 전체가 읽는 사이트다. `content-max`가 `read-max`가 된다")}${uses(pagesWhere(p => p.width === "read"))}`)],
      [H('<code class="ui-code">data-width="full"</code>'), H('<code class="ui-code">ui-page</code>'), H(`${inline("이 쪽만 `content-max`를 없앤다. 열이 7개 이상인 업무 목록 쪽에 단다")}${uses(pagesWhere(p => p.full))}`)]
    ], { primary: 2, narrow: i => i === 0 ? "title" : i === 1 ? "end" : "block", nowrap: i => i < 2 });
    return `${muted(inline("쪽 틀은 본문 배치를, 겉 틀은 쪽을 감싸는 부품을 뜻한다. 둘은 따로 고른다. 그래서 「앱 틀 안의 읽는 쪽」(`AppShell` + `read`)도 짤 수 있다."))}${sub("쪽 틀 셋", ft, "frames-frame")}${sub("겉 틀 셋", st, "frames-shell")}${sub("폭 속성 둘", wt, "frames-width")}` +
      sub("규칙", `${muted(inline("`components/Page/README.md` 「쪽 틀과 겉 틀」 절이다."))}${S.blocks(pagePart("쪽 틀과 겉 틀").filter(b => b.t !== "table" && !(b.t === "p" && /^`data-frame`은|^겉 틀은/.test(b.text))))}`, "frames-rules") +
      sub("견본", `<div class="ui-stack ui-stack--block">${["Page/상단 막대 사이트의 한 열 쪽", "Page/앱 틀 안의 읽는 쪽", "Page/왼쪽 탐색이 있는 문서 사이트"].map(foundationExample).join("")}</div>`, "frames-examples");
  }
  function pagePart(title) { return ((D.guides.foundations.page || {})[title]) || []; }

  /* 3. 쪽 머리: 자리 넷과 밀도별 값. 값은 역할 토큰에서 계산한다 */
  function headerTable() {
    const lvs = levelsOf();
    const t = (role, lv) => { const r = densityRole(role); const x = roleType(r.values[lv]); return `${x.size}/${x.line}`; };
    const readLead = lv => { const v = (((D.density.frames || {}).read || {}).roles || {})["copy-lead"]; const r = v && densityRole(v); return r ? roleType(r.values[lv]) : null; };
    const rows = [
      ["쪽 위 여백(`page-pad-top`)", lv => rv("page-pad-top", lv)],
      ["제목(`heading-page`)", lv => t("heading-page", lv)],
      ["설명(`copy-lead`)", lv => { const x = readLead(lv); const base = t("copy-lead", lv); return x && `${x.size}/${x.line}` !== base ? `${base} (read ${x.size}/${x.line})` : base; }],
      ["제목 ↔ 설명(`gap-tight`)", lv => rv("gap-tight", lv)],
      ["동작 단추 높이(`control-h`)", lv => rv("control-h", lv)],
      ["쪽 머리 ↔ 첫 덩어리(`gap-section`)", lv => rv("gap-section", lv)]
    ].map(x => [H(inline(x[0]))].concat(lvs.map(l => lvMono(l, String(x[1](l.id))))));
    const slots = [["1", "경로(`Breadcrumb`) 또는 작은 라벨(`__label`). 둘 중 하나만", "아래로 `gap-item`"],
      ["2", "제목(`__title`) + 배지, 오른쪽 끝에 동작 단추(`__actions`)", "제목 ↔ 배지 ↔ 동작 `gap-item`"],
      ["3", "설명(`__desc`). 글 끝선(`measure`)에서 멈춘다", "제목에서 `gap-tight`"],
      ["4", "메타 줄(`__meta`) 또는 쪽 사이 탭", "위로 `gap-group`"]];
    return `${muted(inline("쪽 머리(`ui-page-header`)는 자리 넷이고 1·3·4는 선택이다. 쪽 머리는 아래 여백을 갖지 않고, 쪽 틀이 첫 덩어리까지 `gap-section`을 둔다."))}` +
      tokenTable("쪽 머리 자리", ["자리", "내용", "간격"], slots.map(s => [mono(s[0]), H(inline(s[1])), H(inline(s[2]))]), { primary: 1, narrow: i => i === 0 ? "end" : "block", nowrap: i => i !== 1 }) +
      tokenTable("쪽 머리 밀도별 값", [""].concat(lvHead()), rows, { primary: 0, narrow: i => i === 0 ? "title" : LEVEL_NARROW, nowrap: i => i > 0 }) +
      `<p class="ui-text ui-text--sm ui-text--muted">${inline("쪽 머리 폭이 520px보다 좁으면 동작 단추만 설명 아래 줄로 내려간다. 제목과 배지는 한 줄에 남는다.")}</p>${foundationExample("Page/쪽 머리 자리 넷과 밀도")}` +
      foundationExample("Page/쪽 머리 자리 넷과 밀도", { width: "390", title: "390px 화면의 쪽 머리", note: "위 견본을 390px 폭으로 고정해 그렸다. `compact`·`regular` 쪽 머리의 동작 단추가 설명 아래 줄로 내려가고, 제목과 배지는 한 줄에 남는다. 제목 글자는 600px 미만 값(`heading-1` 24/32, `display` 31/38)으로 그려져 견본 글 속 숫자(넓은 폭 값)보다 작거나 크다." });
  }

  /* 4. 절 리듬과 제목 순서: 쪽 > 절 > 카드 제목은 모든 밀도에서 크기 순서가 지켜진다(빌드 검사 5) */
  function rhythmTables() {
    const lvs = levelsOf();
    const tt = (role, lv) => { const r = densityRole(role); const x = roleType(r.values[lv]); return `${x.size}/${x.line}`; };
    const rel = [["절 ↔ 절", "gap-section"], ["절 머리 ↔ 절 본문", "gap-block"], ["절 제목 ↔ 절 설명", "gap-tight"], ["절 본문 안 덩어리 ↔ 덩어리", "gap-block"], ["카드 ↔ 카드", "gap-block"]]
      .map(x => [x[0], H(`<code class="ui-code">${esc(x[1])}</code>`)].concat(lvs.map(l => lvMono(l, String(rv(x[1], l.id))))));
    const heads = [["쪽 제목", "heading-page"], ["절 제목", "heading-section"], ["카드 제목", "heading-card"], ["읽는 글 h2", "heading-prose-2"], ["읽는 글 h3", "heading-prose-3"]]
      .map(x => [x[0], H(`<a class="ui-link" href="${esc(A.frame.href(`foundations-space.html#token-${x[1]}`))}"><code class="ui-code">${esc(x[1])}</code></a>`)].concat(lvs.map(l => lvMono(l, tt(x[1], l.id)))));
    const head = ["관계", "역할"].concat(lvHead());
    return tokenTable("절 리듬", head, rel, { primary: 0, narrow: i => i === 0 ? "title" : i === 1 ? "end" : LEVEL_NARROW, nowrap: i => i > 0 }) +
      `<p class="ui-text ui-text--sm ui-text--muted">${inline("읽는 글(`ui-prose`)도 같은 역할을 읽는다. 문단 ↔ 문단은 `gap-block`, 제목 위는 `gap-section`, 제목 아래는 `gap-group`이다. 그래서 제목 아래가 제목 위보다 좁다.")}</p>` +
      sub("제목 순서", `${muted(inline("값은 글자 크기/줄 높이(px)다. 쪽 > 절 > 카드 순서를 모든 밀도와 좁은 폭에서 지킨다. `build_tokens.py`의 빌드 검사 5가 이 순서를 본다."))}${tokenTable("제목 순서", ["제목", "역할"].concat(lvHead()), heads, { primary: 0, narrow: i => i === 0 ? "title" : i === 1 ? "end" : LEVEL_NARROW, nowrap: i => i > 0 })}`, "rhythm-headings") +
      foundationExample("Section/밀도 세 단계");
  }

  /* 5. 읽는 쪽 틀: 1440px 화면의 좌표. 쪽 제목 x = 겉 틀 사이드 폭 + max(page-gutter, (남는 폭 − content-max) ÷ 2) */
  function readCoords() {
    const W = 1440, side = sizePx("side-width"), gap = lv => rv("gap-aside", lv);
    const cases = [
      /* 앱 틀(AppShell) + 채우는 읽는 쪽도 같은 자리(272 · 272~1120 · 1168~1408)다. 그 경우를 쓰던 문서 사이트(system)가 왼쪽 탐색 틀로 옮겨 따로 행을 두지 않는다 */
      { label: "왼쪽 탐색 틀 문서 사이트", how: "`TopNav --full` + `ui-page-shell` + 쪽 틀 `data-width=\"fill\"`. `AppShell` 안의 채우는 읽는 쪽도 같은 자리다", side: true, read: false, fill: true, lv: "regular", test: (p, s) => s.density === "regular" && p.frame === "read" && p.fill && p.shell === "page-shell" },
      /* 옆 칸 없는 글 쪽을 쓰던 커뮤니티 글쓰기가 가운데 한 열(data-width="narrow")로 옮겨, 그 행을 가운데 한 열 쪽으로 바꿨다 */
      { label: "가운데 한 열 쪽", how: "`TopNav` + 쪽 틀 `data-width=\"narrow\"`, 옆 칸 없음. 쪽 머리와 본문이 글 폭(`measure`) 한 열로 쪽 가운데에 선다", side: false, read: false, center: true, noAside: true, lv: "regular", test: (p, s) => s.density === "regular" && p.frame === "read" && p.shell === "TopNav" && p.narrow && !p.aside },
      { label: "읽는 사이트", how: "`TopNav` + `<html data-width=\"read\">`", side: false, read: true, lv: "spacious", test: (p, s) => s.density === "spacious" && p.width === "read" && p.frame === "read" && p.aside }
    ];
    const rows = cases.map(c => {
      const avail = W - (c.side ? side : 0);
      const cmax = c.read ? readMax(c.lv) : sizePx("content-max");
      const x = c.center ? (W - sizePx("measure")) / 2 : (c.side ? side : 0) + Math.max(rv("page-gutter", c.lv), (avail - cmax) / 2);
      const inner = avail - 2 * (x - (c.side ? side : 0));
      const body = c.center ? sizePx("measure") : c.noAside ? inner : c.fill ? inner - gap(c.lv) - side : Math.min(sizePx("measure"), inner - gap(c.lv) - side);
      const a = x + body + gap(c.lv);
      return [H(`${esc(c.label)}<span class="ui-table__sub">${inline(c.how)} · <code class="ui-code">${esc(c.lv)}</code></span><span class="ui-table__sub">${pagesWhere(c.test, true)}</span>`), mono(String(x)), mono(`${x}~${x + body}`), c.noAside ? mono("—") : mono(`${a}~${a + side}`)];
    });
    return `${muted(inline(`1440px 화면에서 잰 자리(px)다. 쪽 제목 x는 겉 틀 사이드 폭 + \`max(page-gutter, (남는 폭 − content-max) ÷ 2)\`다. 가운데 한 열 쪽은 (화면 폭 − \`measure\`) ÷ 2다. 본문 끝 ↔ 옆 칸은 \`gap-aside\`, 옆 칸은 \`side-width\` ${side}다.`))}` +
      tokenTable("읽는 쪽 1440px 좌표", ["경우", "쪽 제목 x", "본문", "옆 칸"], rows, { primary: 0, narrow: i => i === 0 ? "title" : "block", nowrap: i => i > 0 }) +
      sub("규칙", `${muted(inline("`components/Page/README.md` 「읽는 쪽(`read`)」 절이다."))}${S.blocks(pagePart("읽는 쪽(`read`)").filter(b => b.t !== "table"))}`, "read-rules");
  }

  /* 6. 랜딩 띠 */
  function bandSection() {
    const lvs = levelsOf();
    const rows = [["띠 위아래(`band-pad`) 768px 이상", lv => rv("band-pad", lv)], ["띠 위아래 768px 미만", lv => rv("band-pad", lv, "narrow")], ["띠 제목(`heading-page`)", lv => rv("heading-page", lv)], ["띠 소개 문단(`copy-lead`)", lv => rv("copy-lead", lv)], ["띠 제목 묶음 ↔ 띠 내용(`gap-section`)", lv => rv("gap-section", lv)]]
      .map(x => [H(inline(x[0]))].concat(lvs.map(l => lvMono(l, String(x[1](l.id))))));
    return tokenTable("띠 값", [""].concat(lvHead()), rows, { primary: 0, narrow: i => i === 0 ? "title" : LEVEL_NARROW, nowrap: i => i > 0 }) +
      `${muted(inline("`components/Page/README.md` 「Band」 절이다."))}${S.blocks(pagePart("Band"))}${foundationExample("Page/띠 쪽")}`;
  }

  /* 7. 표와 폼의 폭 */
  function widthRules() {
    const rows = [
      ["표", "놓인 본문 영역의 쪽 끝선까지 간다. `read` 틀 안에서는 `measure` 폭이다"],
      ["열이 3개 이하인 표", "**아직 없음.** 글 끝선(`measure`)에서 멈춘다고 정했지만 CSS가 아직 없어, 지금은 다른 표처럼 쪽 끝선까지 간다(`ROADMAP.md` 「열이 3개 이하인 표의 폭」)"],
      ["표의 열", "남는 폭을 가질 열은 하나다. 식별자·날짜·금액·상태·동작 열(`ui-table__num`·`__nowrap`·`__actions`·`__select`)은 내용 폭으로 줄고, 글 열(`ui-table__primary`) 하나만 남는 폭을 갖는다"],
      ["도구 줄(`FilterBar`)", "아래 표와 같은 폭. 동작 단추가 표 오른쪽 끝선에 닿는다"],
      ["한 열 폼", "쪽 틀 안에서 글 끝선(`measure`)에서 멈춘다. 두 열 줄(`__row`)이 섞여도 한 열 폼이다. 라벨이 왼쪽에 서는 폼, 세 열 줄이 있는 폼, 카드 안 폼은 놓인 상자 폭이다"],
      ["폼의 입력 칸", `내용 길이로 정한다. 우편번호·수량·연도는 \`ui-field--short\`(${sizePx("field-short")}), 전화번호·날짜·금액은 \`ui-field--medium\`(${sizePx("field-medium")}), 이름·주소·제목은 폼 폭을 다 쓴다`],
      ["두 열 폼 줄(`__row`)", "폼 폭 안에서 반씩. 칸 사이 `gap-block`"]
    ].map(r => [H(`<span class="ui-table__nowrap">${inline(r[0])}</span>`), H(inline(r[1]))]);
    const pairs = S.doDont({ doLabel: "해야 할 것", dontLabel: "하지 말 것", context: "상황", rows: [
      { context: "열 다섯인 주문 표", do: "주문 번호·날짜·금액·상태 열은 내용 폭으로 두고, 받는 사람 열 하나에 `ui-table__primary`를 단다.", dont: "열마다 폭을 나눠 1200px 표의 열 사이가 200px 넘게 벌어진다." },
      { context: "우편번호 칸", do: "`ui-field--short`로 120px에서 멈춘다.", dont: "다섯 글자 칸을 폼 폭 680px까지 늘린다." }
    ] });
    return tokenTable("표와 폼의 폭", ["덩어리", "폭 규칙"], rows, { primary: 1, narrow: i => i === 0 ? "title" : "block" }) + pairs;
  }

  function layout(data, view) {
    setup(data);
    const L = data.guides.foundations.layout;
    const nn = i => i === 0 ? "title" : i === 1 ? "end" : "block";
    const bp = tokenTable("폭 기준", ["토큰", "값", "쓰임"], data.breakpoint.tokens.map(t => [H(nameCell(t.name)), H(valueCell(t.value)), t.usage]), { narrow: nn });
    const size = tokenTable("크기", ["토큰 · 값", { html: "견본 · 쓰임", label: "" }], data.size.tokens.map(t => {
      let d = SIZE_DEMO[t.name] || "";
      const ruler = /^control|^bar$/.test(t.name) ? `<span class="app-height" style="--_h: var(--${esc(t.name)})" aria-hidden="true"></span>` : "";
      if (t.name === "bar") d = '<span class="app-bar-demo" aria-hidden="true">머리 막대</span>';
      if (/max$/.test(t.name) || t.name === "measure") d = '<span class="ui-text ui-text--sm ui-text--subtle">폭 제한</span>';
      if (t.name === "side-width") d = `<span class="app-bar" style="--_w: var(--${esc(t.name)})" aria-hidden="true"></span>`;
      if (/^field-/.test(t.name)) d = `<input class="ui-input" style="inline-size: var(--${esc(t.name)})" aria-label="${esc(t.name)} 폭 입력 칸 견본" placeholder="입력 칸">`;
      return [H(nameCell(t.name, null, null, valueSub(t.value))), H(`<div class="ui-cluster ui-cluster--8 ui-cluster--nowrap">${ruler}${d}</div><span class="ui-table__sub app-type-usage">${inline(t.usage || "")}</span>`)];
    /* 견본(높이 자·입력 칸)이 넓어 열 넷으로는 목차 옆 좁은 본문(680 안팎)에서 쓰임 열이 눌린다. 글자 표처럼 열을 둘로 줄인다 */
    }), { narrow: i => i === 0 ? "title" : "block" });
    const z = tokenTable("겹침 순서", ["토큰", "값", "쓰임"], data.zIndex.tokens.map(t => [H(nameCell(t.name)), H(valueCell(t.value)), t.usage]), { narrow: nn });
    const comp = (name, extra) => `<p class="ui-text ui-text--prose">${inline(L[name].summary)} <a class="ui-link" href="${esc(A.frame.componentHref(name))}">${esc(name)} 문서</a></p>${extra || ""}${S.blocks(L[name].markup)}`;
    const roles = !!(data.density && Array.isArray(data.density.roles));
    view.innerHTML = wrap(S.pageHead("레이아웃", headDesc("layout")),
      (roles ? S.section("s-lines", "폭 토큰과 끝선 규칙", `${muted(inline("한 쪽의 본문 영역에서 덩어리의 시작선은 하나, 끝선은 둘까지다. 폭 토큰은 밀도와 무관하고, 밀도에 따라 바뀌는 폭은 `read-max` 하나다."))}${linesFigure()}${widthTable()}`) +
        S.section("s-frames", "쪽 틀과 겉 틀", framesTables()) +
        S.section("s-header", "쪽 머리", headerTable()) +
        S.section("s-rhythm", "절 리듬과 제목 순서", rhythmTables()) +
        S.section("s-read", "읽는 쪽 틀", readCoords()) +
        S.section("s-bands", "랜딩 띠", bandSection()) +
        S.section("s-widths", "표와 폼의 폭", widthRules()) : "") +
      S.section("s-grid", "격자와 폭 기준", `${sub("Grid", comp("Grid", gridDemo()), "grid-grid")}${sub("폭 기준", bp, "grid-breakpoint")}${sub("Container", comp("Container"), "grid-container")}`) +
      S.section("s-gutter", "쪽 여백", `<p class="ui-text ui-text--prose">${inline((densityRole("page-gutter") || {}).usage || "")}</p>${gutterFigure()}<p class="ui-text ui-text--sm ui-text--muted">${inline("밀도마다 값을 적은 표는 [간격과 밀도](foundations-space.html#token-page-gutter) 쪽에 있다.")}</p>`) +
      S.section("s-size", "크기", `${muted("조작 요소·머리 막대·아이콘·본문 폭이다. 막대 옆 견본은 실제 컴포넌트라 높이가 막대와 같아야 한다.")}${size}`, { count: data.size.tokens.length }) +
      S.section("s-layer", "겹침 순서", z, { count: data.zIndex.tokens.length }) +
      newTokens("layout", { id: "s-new" }) +
      rulesSections("layout", "l"));
  }

  /* ── 접근성: 대비 검사 결과(scripts/check_contrast.py 의 네 검사 전부) · 포커스 링 · 움직임 줄이기 ── */
  function accessibility(data, view) {
    setup(data);
    const themes = data.themes.map(t => t.id);
    const R = data.guides.foundations.contrast;
    const groupOf = {}, groupLabel = {};
    data.colors.forEach(c => { groupOf[c.name] = c.group; });
    data.colorGroups.forEach(g => { groupLabel[g.id] = g.label; });
    const failed = p => themes.some(t => p[t] < p.need);
    const all = R.presets.reduce((a, ps) => a.concat(ps.pairs), []);
    const measured = all.length * themes.length;
    const fails = all.reduce((n, p) => n + themes.filter(t => p[t] < p.need).length, 0);
    const stateFails = R.states.reduce((n, st) => n + themes.filter(t => !st.ok[t]).length, 0);
    const hueFails = R.hue.filter(h => h.gap < h.min).length + R.presetFixed.filter(f => !f.ok).length;
    const stat = (label, n, unit) => `<div class="ui-stat"><div class="ui-stat__label">${esc(label)}</div><div class="ui-stat__value"><span class="ui-stat__number">${esc(Armatura.format ? Armatura.format.number(n) : n)}</span><span class="ui-stat__unit">${unit}</span></div></div>`;
    const summary = `<div class="ui-stat-group ui-stat-group--joined">${stat("잰 대비", measured, "번")}${stat("대비 미달", fails, "번")}${stat("상태 짝 미달", stateFails, "묶음")}${stat("색상각·프리셋 미달", hueFails, "건")}</div>`;
    const seg = (name, label, opts, value) => `<div class="ui-segmented ui-segmented--sm" data-ui="segmented" role="radiogroup" aria-label="${esc(label)}"><span class="ui-segmented__thumb" aria-hidden="true"></span>${opts.map(o => `<label class="ui-segmented__item"><input class="ui-segmented__input" type="radio" name="${name}" value="${esc(o[0])}"${o[0] === value ? " checked" : ""}><span>${esc(o[1])}</span></label>`).join("")}</div>`;
    const presetSeg = seg("pair-preset", "프리셋", R.presets.map(ps => [ps.id, ps.name]), "");
    let preset = "", filter = "all";
    const current = () => R.presets.find(ps => ps.id === preset);
    function filterSeg() {
      const ps = current();
      const opts = [["all", `전체 ${ps.pairs.length}`], ["3", `기준 3:1 ${ps.pairs.filter(p => p.need === 3).length}`]];
      if (ps.id) opts.push(["changed", `프리셋이 바꾼 쌍 ${ps.pairs.filter(p => p.changed).length}`]);
      opts.push(["fail", `미달 ${ps.pairs.filter(failed).length}`]);
      if (!opts.some(o => o[0] === filter)) filter = "all";
      return seg("pair-filter", "대비 결과 거르기", opts, filter);
    }
    /* 기준 4.5:1 쌍은 글자라 「가」를, 3:1 쌍은 선·채움(테두리·포커스 링·진행 막대)이라 글자 대신 막대를 그린다.
       견본 칸에 그 테마(data-theme)와 프리셋(data-preset)을 걸어 그 값으로 칠한다 */
    const sample = (p, th) => `<span class="app-pair${p.need < 4.5 ? " app-pair--mark" : ""}" data-theme="${th}"${preset ? ` data-preset="${esc(preset)}"` : ""} style="--_fg: var(--${esc(p.fg)}); --_bg: var(--${esc(p.on)})" aria-hidden="true">${p.need < 4.5 ? "" : "가"}</span>`;
    const cell = (p, th) => { const ok = p[th] >= p.need; return `<span class="ui-cluster ui-cluster--8 ui-cluster--nowrap"><span class="ui-text ui-text--caption ui-text--subtle">${THEME_KO[th]}</span>${sample(p, th)}<span class="app-mono">${p[th].toFixed(2)}:1</span>${ok ? "" : '<span class="ui-badge ui-badge--danger"><span class="ui-badge__dot"></span>미달</span>'}</span>`; };
    function tableHtml() {
      const ps = current();
      /* check_contrast.py 는 같은 쌍을 쓰는 곳마다 한 번씩 낸다(Avatar 이니셜과 강조 글자 모두 accent-text / accent-soft). 표에는 쌍·기준마다 한 줄만 둔다 */
      const seen = new Set();
      const list = ps.pairs.filter(p => filter === "fail" ? failed(p) : filter === "3" ? p.need === 3 : filter === "changed" ? p.changed : true)
        .filter(p => { const k = `${p.fg}|${p.on}|${p.need}`; if (seen.has(k)) return false; seen.add(k); return true; });
      if (!list.length) return A.emptyState({ compact: true, icon: "check-circle", title: "미달인 쌍이 없다", text: `${ps.name} 프리셋은 두 테마 모두 모든 쌍이 기준을 넘는다.` });
      /* 글자·선 색의 묶음(색 쪽의 묶음과 같다)마다 소제목을 두어 쪽 목차에서 바로 간다 */
      const groups = [];
      list.forEach(p => {
        const g = groupOf[p.fg] || "etc";
        let hit = groups.find(x => x.id === g);
        if (!hit) { hit = { id: g, rows: [] }; groups.push(hit); }
        hit.rows.push(p);
      });
      return groups.map(g => sub(`${esc(groupLabel[g.id] || g.id)} ${count(g.rows.length)}`,
        S.table(["글자·선 / 바탕", "기준", { html: "밝음 · 어두움", label: "" }], g.rows.map(p => [H(`<span class="ui-table__primary"><code class="ui-code">${esc(p.fg)}</code> / <code class="ui-code">${esc(p.on)}</code></span>`), H(`<span class="app-mono">${p.need}:1</span>`), H(`<div class="ui-cluster ui-cluster--16">${themes.map(th => cell(p, th)).join("")}</div>`)]),
          { caption: `${groupLabel[g.id] || g.id} 대비 검사 쌍`, narrow: i => i === 0 ? "title" : i === 1 ? "end" : "block", cls: "app-pair-table" }), `pair-${g.id}`)).join("");
    }
    const ps0 = current();
    const intro = `<p class="ui-text ui-text--prose">${inline(`\`scripts/check_contrast.py\`의 \`pairs()\`가 정한 ${ps0.pairs.length}쌍을 프리셋 ${R.presets.length}벌(${R.presets.map(p => p.name).join("·")})과 두 테마에서 같은 계산식으로 잰 값이다. 견본은 그 테마·프리셋의 바탕 위에 그 색으로 칠했다. 기준 4.5:1 쌍은 글자 「가」, 기준 3:1 쌍은 선·채움이라 막대다.`)}</p>`;
    const stateTable = S.table(["상태 짝", "밝음", "어두움"], R.states.map(st => [
      H(`<span class="ui-cluster ui-cluster--4">${st.names.map(n => `<code class="ui-code">${esc(n)}</code>`).join('<span aria-hidden="true">·</span>')}</span>`),
      ...themes.map(th => H(`<span class="ui-cluster ui-cluster--8">${st.names.map(n => `<span class="app-swatch" data-theme="${th}" style="--_c: var(--${esc(n)})" title="${esc(n)}" aria-hidden="true"></span>`).join("")}${st.ok[th] ? '<span class="ui-badge ui-badge--success ui-badge--subtle"><span class="ui-badge__dot"></span>모두 다름</span>' : '<span class="ui-badge ui-badge--danger"><span class="ui-badge__dot"></span>값 같음</span>'}</span>`))
    ]), { caption: "상태 짝 검사", narrow: i => i === 0 ? "title" : "block" });
    const hue = R.hue.map(h => `${THEME_KO[h.theme]} ${h.gap}도`).join(" · ");
    const fixed = R.presetFixed.map(f => `${f.name} 프리셋이 \`${f.token}\`을 ${f.ok ? "바꾸지 않는다" : "바꾼다(미달)"}`).join(". ") + (R.presetFixed.length ? "." : "");
    const others = `<div class="ui-stack ui-stack--block"><p class="ui-text ui-text--prose">${inline("같은 자리의 기본·hover·누름(또는 선 두 단계) 값이 같으면 상태 변화가 보이지 않는다. `STATE_SETS`의 묶음마다 두 테마에서 값이 모두 다른지 본다.")}</p>${stateTable}<div class="ui-stack ui-stack--item"><h3 class="ui-heading ui-heading--3" id="s-hue">색상각과 프리셋 고정</h3><dl class="ui-metadata ui-metadata--horizontal" data-ui="metadata-list"><div class="ui-metadata__item"><dt>${inline("`key`와 `danger` 색상각")}</dt><dd>${esc(hue)} ${inline(`(기준 ${R.hue[0].min}도 이상)`)}</dd></div><div class="ui-metadata__item"><dt>프리셋 고정 토큰</dt><dd>${inline(fixed || "—")}</dd></div></dl></div></div>`;
    const focus = `<div class="ui-stack ui-stack--block"><p class="ui-text ui-text--prose">${inline("모든 조작 요소가 같은 윤곽선을 쓴다(`src/css/00-base.css`). 아래 단추를 누르면 견본 칸으로 키보드 포커스를 옮겨 링을 보인다.")}</p><div class="ui-cluster ui-cluster--12 app-focus-demo"><button type="button" class="ui-btn ui-btn--primary" data-focus-show>포커스 옮기기</button><button type="button" class="ui-btn ui-btn--secondary" id="focus-target">견본 단추</button><input class="ui-input app-focus-input" aria-label="견본 입력 칸" placeholder="견본 입력 칸">${checkbox("견본 체크", false)}</div>${S.table(["토큰", "밝음", "어두움", "대비(가장 낮은 쌍)"], data.colors.filter(c => /^focus-ring/.test(c.name)).map(c => [H(nameCell(c.name)), H(colorCell(c, "light")), H(colorCell(c, "dark")), H(contrastCell(c, reverseMap()))]), { caption: "포커스 링 색" })}${S.codeBlock(data.guides.foundations.focusCss, "css", "src/css/00-base.css")}</div>`;
    const reduce = `<div class="ui-stack ui-stack--block"><p class="ui-text ui-text--prose">${inline("`prefers-reduced-motion: reduce`에서는 `ui-root`가 거리·배율·흐림 토큰을 덮어, 토큰으로 움직이는 부품이 제자리에서 나타나고 사라진다. 아래는 그 규칙 파일 전부다.")} <a class="ui-link" href="${esc(A.frame.href("foundations-motion.html"))}">움직임 쪽에서 재생해 보기</a></p>${S.codeBlock(data.guides.foundations.reducedMotionCss, "css", "src/css/zz-reduced-motion.css")}</div>`;
    view.innerHTML = wrap(S.pageHead("접근성", headDesc("accessibility")),
      S.section("s-contrast", "대비 검사 결과", `${intro}${summary}<div class="ui-cluster ui-cluster--12">${presetSeg}<span id="pair-filter-slot">${filterSeg()}</span></div><p class="ui-text ui-text--sm ui-text--muted" id="pair-preset-usage">${inline(ps0.usage || "")}</p><div class="ui-stack ui-stack--section" id="pair-table">${tableHtml()}</div>`, { count: ps0.pairs.length }) +
      S.section("s-states", "상태 짝", others, { count: R.states.length }) +
      S.section("s-focus", "포커스 링", focus) +
      S.section("s-reduce", "움직임 줄이기", reduce) +
      rulesSections("accessibility", "a"));
    function redraw() {
      view.querySelector("#pair-table").innerHTML = tableHtml();
      const u = view.querySelector("#pair-preset-usage");
      u.innerHTML = inline(current().usage || "");
      u.hidden = !current().usage;
      if (window.Armatura && Armatura.init) Armatura.init(view.querySelector("#pair-table"));
      if (A.frame.refresh) A.frame.refresh();
    }
    view.querySelector("#pair-preset-usage").hidden = !ps0.usage;
    view.addEventListener("change", e => {
      if (e.target.name === "pair-preset") {
        preset = e.target.value;
        const slot = view.querySelector("#pair-filter-slot");
        slot.innerHTML = filterSeg();
        if (window.Armatura && Armatura.init) Armatura.init(slot);
        redraw();
      } else if (e.target.name === "pair-filter") {
        filter = e.target.value;
        redraw();
      }
    });
    view.addEventListener("click", e => {
      if (!e.target.closest("[data-focus-show]")) return;
      const t = view.querySelector("#focus-target");
      try { t.focus({ focusVisible: true }); } catch (err) { t.focus(); }
    });
  }

  /* ── 토큰(개요): 기초 쪽 차례와 새 토큰. 옛 주소(tokens.html#s-…, #token-…)는 HTML 이 먼저 옮긴다 ── */
  function overview(data, view) {
    setup(data);
    const n = k => (data[k] && data[k].tokens ? data[k].tokens.length : 0);
    const styles = data.type.groups.reduce((a, g) => a + g.styles.length, 0);
    const counts = {
      color: `색 ${data.colors.length}개`, type: `글꼴 ${Object.keys(data.type.families).length}개 · 글자 스타일 ${styles}개`,
      space: `간격 ${n("spacing")}개${data.density && data.density.roles ? ` · 밀도 역할 ${data.density.roles.length}개` : ""}`, radius: `모서리 ${n("radius")}개`, shadow: `그림자 ${n("shadow")}개`,
      motion: `길이 ${n("duration")} · 곡선 ${n("easing")} · 거리 ${n("distance")} · 비율 ${n("scale")} · 흐림 ${n("blur")}`,
      icons: `아이콘 ${data.guides.foundations.icons.items.length}개`, layout: `폭 기준 ${n("breakpoint")} · 크기 ${n("size")} · 겹침 ${n("zIndex")}`,
      accessibility: `대비 검사 ${data.colors.reduce((a, c) => a + c.contrast.length, 0)}쌍`
    };
    const cards = Object.keys(PAGES).map(k => `<li><a class="ui-card ui-card--interactive app-foundation-card" href="${esc(A.frame.href(PAGES[k].href))}"><span class="ui-card__title">${esc(PAGES[k].title)}</span><span class="ui-card__meta">${esc(counts[k])}</span>${S.leadText(rules(k)[0].blocks) ? `<span class="ui-text ui-text--sm ui-text--muted ui-text--clamp-3">${S.plain(S.leadText(rules(k)[0].blocks))}</span>` : ""}</a></li>`).join("");
    const all = data.guides.foundations.newTokens;
    const newTable = S.table(["토큰", "묶음", RELEASE_HEAD, "쓰임"], all.map(t => {
      const page = PAGES[KIND_PAGE[t.kind]];
      const id = t.kind === "type" ? `type-${t.name}` : t.name;
      return [H(`<span class="ui-table__primary">${S.copyName(t.name, t.kind === "type" ? `--type-${t.name}` : `--${t.name}`)}</span>`), H(page ? `<span class="ui-table__nowrap"><a class="ui-link" href="${esc(A.frame.href(`${page.href}#token-${id}`))}">${esc(page.title)}</a></span>` : esc(t.kind)), H(`<span class="ui-table__nowrap"><a class="ui-link" href="${esc(A.frame.href(`changelog.html#${t.releaseId}`))}">${esc(t.release)}</a></span>`), t.usage];
      /* 좁은 폭: 더한 판(「판 3」)은 이름표 칸으로 쌓지 않고 2행 보조 줄(meta)에 둔다. 49행마다 「더한 판 / 판 3」 두 줄이 되풀이되지 않게 */
    }), { caption: "새로 생긴 토큰", narrow: i => i === 0 ? "title" : i === 1 ? "end" : i === 2 ? "meta" : "block", primary: 3, nowrap: i => i === 0 });
    view.innerHTML = wrap(S.pageHead("토큰", `${inline("`tokens.json`의 값을 기초 쪽 아홉에 나눠 두었다. 색은 두 층(원시 팔레트와 의미 토큰)이고, 화면 코드는 의미 토큰만 쓴다.")}`),
      S.section("s-pages", "기초 쪽", `<ul class="ui-grid ui-grid--auto app-palette" style="--_min: 240px">${cards}</ul>`, { count: Object.keys(PAGES).length }) +
      S.section("s-new", "새로 생긴 토큰", `${muted(inline("`CHANGELOG.md` 「새로 생긴 것」의 토큰 줄에 나온 이름이다."))}${newTable}`, { count: all.length }));
  }

  /* 옛 tokens.html 주소 → 새 쪽. 한 쪽이던 때의 절 id(s-…)와 행 id(token-…)를 옮긴다 */
  const OLD_SECTIONS = {
    "s-color": "foundations-color.html", "s-type": "foundations-type.html", "s-space": "foundations-space.html",
    "s-radius": "foundations-radius.html", "s-shadow": "foundations-shadow.html", "s-size": "foundations-layout.html#s-size",
    "s-motion": "foundations-motion.html", "s-layer": "foundations-layout.html#s-layer"
  };
  function legacyTarget(hash, data) {
    const id = decodeURIComponent((hash || "").replace(/^#/, ""));
    if (!id) return null;
    if (OLD_SECTIONS[id]) return OLD_SECTIONS[id];
    if (id.indexOf("token-") === 0 && data && data.search) {
      const name = id.slice(6);
      const t = data.search.tokens.find(x => x.name === name || x.href.endsWith(`#${id}`));
      if (t && t.href.indexOf("tokens.html") !== 0) return t.href;
    }
    return null;
  }

  window.SystemFoundations = { color, type, space, radius, shadow, motion, icons, layout, accessibility, overview, legacyTarget, PAGES };
})();
