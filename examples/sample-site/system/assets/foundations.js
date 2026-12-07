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
    space: { href: "foundations-space.html", title: "간격" }, radius: { href: "foundations-radius.html", title: "모서리" },
    shadow: { href: "foundations-shadow.html", title: "그림자" }, motion: { href: "foundations-motion.html", title: "움직임" },
    icons: { href: "foundations-icons.html", title: "아이콘" }, layout: { href: "foundations-layout.html", title: "레이아웃" },
    accessibility: { href: "foundations-accessibility.html", title: "접근성" }
  };
  /* tokens.json 묶음 → 기초 쪽(build.py 의 TOKEN_PAGES 와 같은 표) */
  const KIND_PAGE = { color: "color", type: "type", spacing: "space", radius: "radius", shadow: "shadow", size: "layout" };

  let D, NEW;
  function setup(data) {
    D = data;
    NEW = {};
    data.guides.foundations.newTokens.forEach(t => { NEW[t.name] = t; });
  }

  /* ── 조각 ── */
  function newBadge(name) {
    const t = NEW[name];
    if (!t) return "";
    const m = /\(([^)]+)\)/.exec(t.line);
    /* 배지는 표시만 한다(누르는 요소가 아니다). 판으로 가는 링크는 「더한 판」 칸·줄이 맡는다 */
    /* 괄호 표지(「개편안 2」)가 없으면, 아직 내지 않은 판의 토큰은 판 이름(「판 3(미출시)」)을 보인다 */
    return ` <span class="ui-badge ui-badge--info ui-badge--subtle app-new"><span class="ui-badge__dot"></span>${esc(m ? m[1] : t.releaseId === "next" ? t.release : "새로 생긴 것")}</span>`;
  }
  /* 이름 칸: 복사 단추 + 새 토큰 표시. id 는 검색이 오는 자리 */
  function nameCell(n, id, copy, sub) {
    return `<span class="ui-table__primary" id="token-${esc(id || n)}">${S.copyName(n, copy || `--${n}`)}${newBadge(n)}</span>${sub ? `<span class="ui-table__sub">${sub}</span>` : ""}`;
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
      return `<article class="ui-card" aria-labelledby="new-${esc(t.name)}"><div class="ui-card__head"><h3 class="ui-card__title" id="new-${esc(t.name)}">${S.copyName(t.name, copy)}</h3>${newBadge(t.name)}</div><div class="ui-card__body ui-stack ui-stack--block">${demo}<dl class="ui-metadata ui-metadata--horizontal" data-ui="metadata-list">${rows.map(r => `<div class="ui-metadata__item"><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}</dl></div></article>`;
    });
    /* 같은 판에 더한 다른 토큰: 토큰 · 더한 판 · 쓰임(남는 폭 열). 읽는 부품 링크는 쓰임 아래 보조 줄이다.
       링크 여러 개를 따로 한 열에 두면 그 열이 남는 폭 열에 눌려 링크가 한 줄에 하나씩 쌓인다 */
    const restRow = t => [
      H(`<span class="ui-table__primary">${S.copyName(t.name, `--${t.name}`)}</span>`),
      H(`<span class="ui-table__nowrap">${releaseLink(t)}</span>`),
      H(`${inline(t.usage)}${t.components.length ? `<span class="ui-table__sub">${S.compLinks(t.components, "읽는 부품")}</span>` : ""}`)
    ];
    const rest = small.length ? tokenTable("같은 판에 더한 다른 토큰", ["토큰", RELEASE_HEAD, "쓰임"], small.map(restRow), { narrow: i => i === 0 ? "title" : i === 1 ? "end" : "block" }) : "";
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
    return `<div class="ui-stack ui-stack--4"><span class="ui-cluster ui-cluster--12">${mins.map(({ t, min }) => `<span class="app-contrast"><span class="ui-text ui-text--caption ui-text--subtle">${THEME_KO[t]}</span> <span class="app-mono">${ratio(min[t])}</span>${min[t] < min.need ? ' <span class="ui-badge ui-badge--danger"><span class="ui-badge__dot"></span>미달</span>' : ""}</span>`).join("")}</span><span class="ui-table__sub">${others.map(esc).join(" · ")} ${c.contrast.length ? "위" : "글자"} · 기준 ${mins[0].min.need}</span></div>`;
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
        H(`<span class="app-color-values ui-text ui-text--caption ui-text--subtle app-mono">${esc(valuesText(c))}</span><span class="app-color-usage">${newBadge(c.name).trim()}${newBadge(c.name) ? " " : ""}${inline(one)}</span>`)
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
        const spec = `${s.fontSize}/${s.lineHeight} · ${s.fontWeight}${s.letterSpacing ? ` · ${s.letterSpacing}` : ""}`;
        const style = `font-family: var(--font-${g.family}); font-size: ${s.fontSize}; line-height: ${s.lineHeight}; font-weight: ${s.fontWeight}${s.letterSpacing ? `; letter-spacing: ${s.letterSpacing}` : ""}`;
        /* 견본 아래에 쓰임을 둔다. 스타일 값(띄어쓰기 있음)이 이름 열에서 꺾이지 않게 이름 열은 꺾지 않는다 */
        return [H(nameCell(s.name, `type-${s.name}`, `--type-${s.name}`, `<span class="app-mono">${esc(spec)}</span>`)), H(`<span class="app-specimen" style="${esc(style)}">${esc(s.sample)}</span><span class="ui-table__sub app-type-usage">${inline(s.usage || "")}</span>`)];
      }), { cls: "app-type-table", nowrap: i => i === 0 }), { raw: true, count: g.styles.length })).join("");
    view.innerHTML = wrap(S.pageHead("글자", headDesc("type")),
      newTokens("type", { id: "s-new", demo: DEMO }) +
      S.section("s-family", "글꼴", `${muted("견본은 실제 글꼴로 그렸다. 글꼴을 불러오지 못하면 묶음의 다음 글꼴로 보인다.")}${fam}`, { count: Object.keys(data.type.families).length }) +
      groups + rulesSections("type", "t"));
  }

  /* ── 간격 ── */
  /* 밀도 역할(tokens.json density.roles). page-gutter 는 판 3부터 원시 간격(spacing)이 아니라 여기에 있다.
     역할이 없으면(옛 data.js) null 이라 그림·행을 그리지 않고 넘어간다 */
  function densityRole(name) {
    const den = D.density;
    return den && Array.isArray(den.roles) ? den.roles.find(r => r.name === name) || null : null;
  }
  /* 역할 값 {space-32} → 원시 토큰 이름과 px */
  function rolePx(v) {
    const m = /^\{([a-z0-9-]+)\}$/.exec(String(v || ""));
    const base = m && D.spacing.tokens.find(x => x.name === m[1]);
    return { name: m ? m[1] : "", px: base ? base.value : String(v || "") };
  }
  /* 쪽 여백 역할 표: 밀도 단계마다 768px 이상 · 미만 값. 원시 간격 눈금과 섞지 않는다 */
  function gutterTable() {
    const r = densityRole("page-gutter");
    if (!r) return "";
    const cell = v => { const x = rolePx(v); return H(valueCell(x.name ? `var(--${x.name})` : x.px)); };
    const rows = D.density.levels.map(lv => [
      H(`<span class="ui-table__primary">${esc(lv.name)}${lv.id === D.density.default ? ' <span class="ui-text ui-text--sm ui-text--subtle">기본</span>' : ""}</span>`),
      H(`<code class="ui-code">${esc(lv.id)}</code>`),
      cell(r.values[lv.id]), cell((r.narrow || r.values)[lv.id])
    ]);
    const name = `<div class="ui-cluster ui-cluster--8" id="token-${esc(r.name)}">${S.copyName(r.name, `--${r.name}`)}${newBadge(r.name)}</div>`;
    return name + tokenTable("page-gutter 밀도별 값", ["밀도", "data-density", "768px 이상", "768px 미만"], rows, { narrow: i => i === 0 ? "title" : i === 1 ? "end" : "block", primary: 0 });
  }
  function gutterFigure() {
    const r = densityRole("page-gutter");
    if (!r) return "";
    const lv = D.density.default;
    const wide = rolePx(r.values[lv]).px, narrow = rolePx((r.narrow || r.values)[lv]).px;
    const levelName = (D.density.levels.find(x => x.id === lv) || {}).name || lv;
    const screen = (label, bleed) => `<figure class="app-gutter${bleed ? " app-gutter--bleed" : ""}"><div class="app-gutter__screen" aria-hidden="true"><span class="app-gutter__side"></span><div class="app-gutter__body"><span class="app-gutter__title"></span><span class="app-gutter__line"></span><span class="app-gutter__line app-gutter__line--short"></span><div class="app-gutter__table"><span class="app-gutter__row"></span><span class="app-gutter__row"></span><span class="app-gutter__row"></span></div></div><span class="app-gutter__side"></span></div><figcaption class="ui-text ui-text--sm ui-text--muted">${label}</figcaption></figure>`;
    return `<div class="ui-stack ui-stack--group"><div class="ui-grid app-gutter-pair">${screen("600px 이상: 표는 쪽 여백 안의 상자", false)}${screen(`600px 미만: 표가 쪽 여백만큼 밖으로 나가 화면 끝까지 붙고, 행 글자는 쪽 제목과 같은 선`, true)}</div>${muted(inline(`파랗게 칠한 띠가 \`page-gutter\`다. ${esc(levelName)} 밀도의 \`:root\` 값은 768px 이상 ${esc(wide)}, 미만 ${esc(narrow)}다. \`Container\`·\`TopNav\`는 지금 자기 안에서 \`page-gutter\`를 다시 선언해, 768px 이상에서 24px(\`space-24\`)를 쓴다. 그림의 두 문장은 \`README.md\` 「배치」의 「600px 미만에서 목록·표·요약 묶음은 화면 끝까지 붙는다」를 줄였다.`))}</div>`;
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
    const rows = data.spacing.tokens.map(t => {
      const w = /^var\(/.test(t.value) ? t.value : `var(--${t.name})`;
      return [H(nameCell(t.name)), H(valueCell(t.value)), H(`<span class="app-bar" style="--_w: ${esc(w)}" aria-hidden="true"></span>`), t.usage];
    });
    view.innerHTML = wrap(S.pageHead("간격", headDesc("space")),
      newTokens("space", { id: "s-new", demo: { "page-gutter": gutterFigure() } }) +
      S.section("s-scale", "간격 단계", (data.spacing.note ? muted(inline(data.spacing.note)) : "") +
        tokenTable("간격 단계", ["토큰", "값", "막대", "쓰임"], rows, { narrow: i => i === 0 ? "title" : i === 1 ? "end" : "block" }), { count: data.spacing.tokens.length }) +
      (densityRole("page-gutter") ? S.section("s-gutter", "쪽 여백 역할", `${muted(inline("`page-gutter`는 원시 간격 눈금이 아니라 밀도 역할이다(`tokens.json`의 `density.roles`). 사이트 최상위 요소의 `data-density`와 화면 폭에 따라 값이 바뀐다."))}${gutterTable()}`) : "") +
      rulesSections("space", "sp"));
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
    /* 재생 칸(단추 + 견본 트랙 128)이 넓어, 1200px 본문(608)에서 쓰임 열 최소 폭(160)을 지키면 표가 가로로 밀린다. 남는 폭 열을 두지 않는다 */
    const free = { primary: null };
    const dur = tokenTable("움직임 길이", ["토큰", "값", "재생", "쓰임"], data.duration.tokens.map(t => [H(nameCell(t.name)), H(valueCell(t.value)), H(demo("track", `--_d: var(--${t.name}); --_e: var(--ease-smooth-out)`, t.name)), t.usage]), Object.assign({ narrow: nn, auditSkip: playSkip }, free));
    const ease = tokenTable("움직임 곡선", ["토큰", "값", "재생", "쓰임"], data.easing.tokens.map(t => [H(nameCell(t.name)), H(`<span class="app-mono app-usage">${esc(t.value)}</span>`), H(demo("track", `--_d: var(--duration-very-slow); --_e: var(--${t.name})`, t.name)), t.usage]), Object.assign({ narrow: i => i === 0 ? "title" : "block", auditSkip: playSkip }, free));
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
        grid.innerHTML = A.emptyState({ compact: true, icon: "magnifying-glass", title: `「${q.value.trim()}」와 맞는 결과가 없다`, text: "검색어를 바꿔 본다.", action: '<button type="button" class="ui-btn ui-btn--secondary" data-clear>검색어 지우기</button>' });
        return;
      }
      grid.innerHTML = `<ul class="ui-grid ui-grid--auto ui-grid--gap-12 app-icon-grid" style="--_min: 152px">${list.map(i => {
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

  /* ── 레이아웃: 폭 기준 · 크기 · 쪽 여백 · Container · Grid · 겹침 순서 ── */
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
    /* 견본(높이 자·입력 칸)이 넓어 열 넷으로는 1200px 본문(608)에서 쓰임 열이 눌린다. 글자 표처럼 열을 둘로 줄인다:
       토큰(이름 아래 값) · 견본 · 쓰임(견본 아래 쓰임, 남는 폭 열) */
    }), { narrow: i => i === 0 ? "title" : "block" });
    const z = tokenTable("겹침 순서", ["토큰", "값", "쓰임"], data.zIndex.tokens.map(t => [H(nameCell(t.name)), H(valueCell(t.value)), t.usage]), { narrow: nn });
    const comp = (name, extra) => `<p class="ui-text ui-text--prose">${inline(L[name].summary)} <a class="ui-link" href="${esc(A.frame.componentHref(name))}">${esc(name)} 문서</a></p>${extra || ""}${S.blocks(L[name].markup)}`;
    view.innerHTML = wrap(S.pageHead("레이아웃", headDesc("layout")),
      newTokens("layout", { id: "s-new" }) +
      S.section("s-breakpoint", "폭 기준", bp, { count: data.breakpoint.tokens.length }) +
      S.section("s-size", "크기", `${muted("조작 요소·머리 막대·아이콘·본문 폭이다. 막대 옆 견본은 실제 컴포넌트라 높이가 막대와 같아야 한다.")}${size}`, { count: data.size.tokens.length }) +
      S.section("s-gutter", "쪽 여백", `<p class="ui-text ui-text--prose">${inline((densityRole("page-gutter") || {}).usage || "")}</p>${gutterFigure()}<p class="ui-text ui-text--sm ui-text--muted">${inline("밀도마다 값을 적은 표는 [간격](foundations-space.html#token-page-gutter) 쪽에 있다.")}</p>`) +
      S.section("s-container", "Container", comp("Container")) +
      S.section("s-grid", "Grid", comp("Grid", gridDemo())) +
      S.section("s-layer", "겹침 순서", z, { count: data.zIndex.tokens.length }) +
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
      const list = ps.pairs.filter(p => filter === "fail" ? failed(p) : filter === "3" ? p.need === 3 : filter === "changed" ? p.changed : true);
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
      space: `간격 ${n("spacing")}개`, radius: `모서리 ${n("radius")}개`, shadow: `그림자 ${n("shadow")}개`,
      motion: `길이 ${n("duration")} · 곡선 ${n("easing")} · 거리 ${n("distance")} · 비율 ${n("scale")} · 흐림 ${n("blur")}`,
      icons: `아이콘 ${data.guides.foundations.icons.items.length}개`, layout: `폭 기준 ${n("breakpoint")} · 크기 ${n("size")} · 겹침 ${n("zIndex")}`,
      accessibility: `대비 검사 ${data.colors.reduce((a, c) => a + c.contrast.length, 0)}쌍`
    };
    const cards = Object.keys(PAGES).map(k => `<li><a class="ui-card ui-card--interactive app-foundation-card" href="${esc(A.frame.href(PAGES[k].href))}"><span class="ui-card__title">${esc(PAGES[k].title)}</span><span class="ui-card__meta">${esc(counts[k])}</span>${S.leadText(rules(k)[0].blocks) ? `<span class="ui-text ui-text--sm ui-text--muted ui-text--clamp-3">${S.plain(S.leadText(rules(k)[0].blocks))}</span>` : ""}</a></li>`).join("");
    const all = data.guides.foundations.newTokens;
    const newTable = S.table(["토큰", "묶음", RELEASE_HEAD, "쓰임"], all.map(t => {
      const page = PAGES[KIND_PAGE[t.kind]];
      const id = t.kind === "type" ? `type-${t.name}` : t.name;
      return [H(`<span class="ui-table__primary">${S.copyName(t.name, t.kind === "type" ? `--type-${t.name}` : `--${t.name}`)}${newBadge(t.name)}</span>`), H(page ? `<a class="ui-link" href="${esc(A.frame.href(`${page.href}#token-${id}`))}">${esc(page.title)}</a>` : esc(t.kind)), H(`<span class="ui-table__nowrap"><a class="ui-link" href="${esc(A.frame.href(`changelog.html#${t.releaseId}`))}">${esc(t.release)}</a></span>`), t.usage];
    }), { caption: "새로 생긴 토큰", narrow: i => i === 0 ? "title" : i === 1 ? "end" : "block", primary: 3, nowrap: i => i === 0 });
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
