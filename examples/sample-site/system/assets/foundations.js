/* 기초 쪽: 토큰(개요) · 색 · 글자 · 간격 · 모서리 · 그림자 · 움직임 · 아이콘 · 레이아웃 · 접근성.
   값은 data.js 의 tokens.json 사본, 글은 README.md 의 절(guides.foundations.rules), 새 토큰은 CHANGELOG.md 「새로 생긴 것」의 토큰 줄이다.
   표는 이름 칸에 CopyButton(복사되는 글자는 CSS 변수 꼴 --이름)을 두고, 600px 미만 감싸개 폭에서는 행이 목록 모양으로 쌓인다(ui-table--stack).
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
    return ` <a class="ui-badge ui-badge--info ui-badge--subtle app-new" href="${esc(A.frame.href(`changelog.html#${t.releaseId}`))}" title="${esc(t.release)}"><span class="ui-badge__dot"></span>${esc(m ? m[1] : "새로 생긴 것")}</a>`;
  }
  /* 이름 칸: 복사 단추 + 새 토큰 표시. id 는 검색이 오는 자리 */
  function nameCell(n, id, copy, sub) {
    return `<span class="ui-table__primary" id="token-${esc(id || n)}">${S.copyName(n, copy || `--${n}`)}${newBadge(n)}</span>${sub ? `<span class="ui-table__sub">${sub}</span>` : ""}`;
  }
  function H(s) { return { html: s }; }
  function tokenTable(caption, head, rows, opts) {
    return S.table(head, rows, Object.assign({ caption, narrow: i => i === 0 ? "title" : "block" }, opts || {}));
  }
  function muted(s) { return `<p class="ui-text ui-text--sm ui-text--muted">${s}</p>`; }
  function count(n) { return `<span class="ui-text ui-text--sm ui-text--subtle ui-text--tabular">${n}</span>`; }
  function sub(title, body, id) { return `<div class="ui-stack ui-stack--12"><h3 class="ui-heading ui-heading--3"${id ? ` id="${esc(id)}"` : ""}>${title}</h3>${body}</div>`; }
  function wrap(head, body) { return `<div class="ui-stack ui-stack--32">${head}${body}</div>`; }

  /* README 의 절: 쪽 머리 설명은 첫 절의 첫 문단, 「규칙」 절은 나머지 글 전부 */
  function rules(kind) { return D.guides.foundations.rules[kind]; }
  function headDesc(kind) { return inline(S.firstText(rules(kind)[0].blocks)); }
  function rulesSections(kind, prefix) {
    return rules(kind).map((r, i) => {
      let list = r.blocks;
      if (i === 0) { const k = list.findIndex(b => b.t === "p"); if (k >= 0) list = list.slice(0, k).concat(list.slice(k + 1)); }
      return S.section(`${prefix}-rule-${i}`, r.title, `${muted(inline(`저장소 \`README.md\`의 「${r.title}」 절이다.`))}${S.blocks(list, { headings: true })}`);
    }).join("");
  }

  /* 새 토큰 카드: 쓰임(tokens.json) · 이 토큰을 읽는 부품(src/css) · 더한 판(CHANGELOG.md) · 가장 많이 읽는 부품의 미리보기 */
  function newTokens(names, opts) {
    const o = opts || {};
    const list = D.guides.foundations.newTokens.filter(t => names.indexOf(t.name) >= 0);
    if (!list.length) return "";
    const big = list.filter(t => /2판/.test(t.line)), small = list.filter(t => !/2판/.test(t.line));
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
      return `<article class="ui-card" aria-labelledby="new-${esc(t.name)}"><div class="ui-card__head"><h3 class="ui-card__title" id="new-${esc(t.name)}">${S.copyName(t.name, copy)}</h3>${newBadge(t.name)}</div><div class="ui-card__body ui-stack ui-stack--16">${demo}<dl class="ui-metadata ui-metadata--horizontal" data-ui="metadata-list">${rows.map(r => `<div class="ui-metadata__item"><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}</dl></div></article>`;
    });
    const rest = small.length ? S.table(["토큰", "더한 판", "읽는 부품", "쓰임"], small.map(t => [H(`<span class="ui-table__primary">${S.copyName(t.name, `--${t.name}`)}</span>`), H(releaseLink(t)), H(t.components.length ? S.compLinks(t.components) : "—"), t.usage]), { caption: "같은 판에 더한 다른 토큰" }) : "";
    return S.section(o.id || "new", "새로 생긴 토큰", `${muted(inline("`CHANGELOG.md` 「새로 생긴 것」의 토큰 줄에 나온 이름이다. 읽는 부품은 `src/css`에서 이 변수를 읽는 부품이고, 많이 읽는 순이다."))}<div class="ui-stack ui-stack--16">${cards.join("")}${rest}</div>`, { count: list.length });
  }

  /* 새 토큰 견본: 그 토큰을 읽는 부품의 실제 마크업(글자는 그 부품 README 마크업 예시의 글자) */
  const CHECKS = '<div class="ui-cluster ui-cluster--16"><label class="ui-check"><input type="checkbox" checked aria-label="체크박스 견본"><span class="ui-check__box"></span></label><label class="ui-radio"><input type="radio" checked aria-label="라디오 견본"><span class="ui-radio__dot"></span></label><label class="ui-switch"><input type="checkbox" role="switch" checked aria-label="스위치 견본"><span class="ui-switch__track"></span></label></div>';
  const DEMO = {
    "check-fill": CHECKS,
    "check-mark": CHECKS,
    "border-subtle": '<div class="ui-table-wrap" data-bleed="off"><table class="ui-table"><caption class="ui-sr-only">border-subtle 견본</caption><thead><tr><th scope="col">주문 번호</th><th scope="col">받는 사람</th></tr></thead><tbody><tr><td>A-20418</td><td>김하늘</td></tr><tr><td>A-20417</td><td>김하늘</td></tr></tbody></table></div>',
    "section-title": '<section class="ui-section" aria-labelledby="demo-s-open"><div class="ui-section__header"><div class="ui-section__heading"><div class="ui-section__titleline"><h4 class="ui-section__title" id="demo-s-open">열린 항목</h4><span class="ui-section__count">3</span></div><p class="ui-section__desc">아직 끝나지 않은 일을 보여 줍니다.</p></div></div></section>',
    "stat": '<div class="ui-stat-group"><div class="ui-stat"><div class="ui-stat__label">방문자</div><div class="ui-stat__value"><span class="ui-stat__number">1,284</span><span class="ui-stat__unit">명</span></div><div class="ui-stat__delta ui-stat__delta--success"><i class="ui-icon" data-icon="arrow-up"></i><span>12.4%</span><span class="ui-stat__vs">지난주보다</span></div></div></div>',
    "photo-ring": '<div class="app-photo-demo"><div class="ui-aspect ui-aspect--1-1" role="img" aria-label="이미지 자리"><span class="ui-aspect__placeholder"><i class="ui-icon" data-icon="image"></i></span></div></div>'
  };

  /* ── 색 ── */
  function aliasText(raw) { const m = /^\{(.+)\}$/.exec(raw); return m ? m[1] : raw; }
  function colorCell(c, theme, short) {
    const v = c.values[theme], alias = v.raw !== v.resolved;
    if (short) return `<div class="app-color" title="${esc(v.resolved)}"><span class="app-swatch" data-theme="${theme}" style="--_c: var(--${esc(c.name)})" aria-hidden="true"></span><span class="app-color__val"><span class="ui-text ui-text--caption ui-text--subtle">${THEME_KO[theme]}</span><span class="app-mono">${esc(aliasText(v.raw))}</span></span></div>`;
    return `<div class="app-color"><span class="app-swatch" data-theme="${theme}" style="--_c: var(--${esc(c.name)})" aria-hidden="true"></span><span class="app-color__val"><span class="app-mono">${esc(aliasText(v.raw))}</span>${alias ? `<span class="ui-table__sub app-mono">${esc(v.resolved)}</span>` : ""}</span></div>`;
  }
  function ratio(r) { return `${r.toFixed(2)}:1`; }
  function contrastCell(c, reverse) {
    const list = c.contrast.length ? c.contrast.map(p => Object.assign({ other: p.on }, p))
      : (reverse[c.name] || []).filter(p => /^text/.test(p.fg)).map(p => Object.assign({ other: p.fg }, p));
    if (!list.length) return '<span class="ui-text ui-text--sm ui-text--subtle">검사 안 함</span>';
    const mins = D.themes.map(th => th.id).map(t => ({ t, min: list.reduce((a, b) => b[t] < a[t] ? b : a) }));
    const others = Array.from(new Set(mins.map(m => m.min.other)));
    return `<div class="ui-stack ui-stack--4">${mins.map(({ t, min }) => `<span class="app-contrast"><span class="ui-text ui-text--caption ui-text--subtle">${THEME_KO[t]}</span> <span class="app-mono">${ratio(min[t])}</span>${min[t] < min.need ? ' <span class="ui-badge ui-badge--danger"><span class="ui-badge__dot"></span>미달</span>' : ""}</span>`).join("")}<span class="ui-table__sub">${others.map(esc).join(" · ")} ${c.contrast.length ? "위" : "글자"} · 기준 ${mins[0].min.need}</span></div>`;
  }
  function reverseMap() {
    const r = {};
    D.colors.forEach(c => c.contrast.forEach(p => { (r[p.on] = r[p.on] || []).push(Object.assign({ fg: c.name }, p)); }));
    return r;
  }
  function color(data, view) {
    setup(data);
    const rev = reverseMap();
    const semantic = data.colorGroups.filter(g => g.id.indexOf("palette") !== 0);
    const palettes = data.colorGroups.filter(g => g.id.indexOf("palette") === 0);
    const groupSec = g => {
      const list = data.colors.filter(c => c.group === g.id);
      if (!list.length) return "";
      return S.section(`s-${g.id}`, g.label, tokenTable(`${g.label} 색 토큰`, ["토큰", "밝음 · 어두움", "쓰임", "대비(가장 낮은 쌍)"],
        list.map(c => [H(nameCell(c.name, null, null, c.themed ? "" : "두 테마 같음")), H(`<div class="ui-stack ui-stack--8">${colorCell(c, "light", true)}${colorCell(c, "dark", true)}</div>`), c.usage, H(contrastCell(c, rev))]),
        { cls: "app-color-table" }), { raw: true, count: list.length });
    };
    const palette = palettes.map(g => {
      const list = data.colors.filter(c => c.group === g.id);
      return sub(`${esc(g.label)} ${count(list.length)}`, `<ul class="ui-grid ui-grid--auto ui-grid--gap-12 app-palette" style="--_min: 112px">${list.map(c => `<li class="ui-stack ui-stack--4" id="token-${esc(c.name)}"><span class="app-swatch app-swatch--tile" style="--_c: var(--${esc(c.name)})" aria-hidden="true"></span>${S.copyName(c.name, `--${c.name}`)}<span class="ui-text ui-text--caption ui-text--subtle app-mono">${esc(c.values.light.resolved)}</span></li>`).join("")}</ul>`);
    }).join("");
    const total = data.colors.length;
    view.innerHTML = wrap(S.pageHead("색", headDesc("color"), `<p class="ui-text ui-text--sm ui-text--subtle">${inline(`색 토큰 ${total}개. 견본은 \`tokens.css\`의 CSS 변수로 칠했고, 대비는 \`scripts/check_contrast.py\`가 재는 쌍 가운데 가장 낮은 값이다.`)}</p>`),
      newTokens(["border-subtle", "check-fill", "check-mark", "bg-side", "bg-side-hover", "key-solid-pressed", "danger-hover", "danger-pressed", "text-on-danger"], { id: "s-new", demo: DEMO }) +
      semantic.map(groupSec).join("") +
      S.section("s-palette", "원시 팔레트", `${muted("화면 코드에서 직접 쓰지 않습니다. 의미 토큰이 이 값을 가리킵니다.")}<div class="ui-stack ui-stack--32">${palette}</div>`, { count: palettes.reduce((n, g) => n + data.colors.filter(c => c.group === g.id).length, 0) }) +
      rulesSections("color", "c"));
  }

  /* ── 글자 ── */
  const FAMILY_KO = { sans: "본문", display: "제목·큰 숫자", mono: "코드·숫자" };
  function type(data, view) {
    setup(data);
    const fam = tokenTable("글꼴", ["역할", "글꼴 묶음", "견본"], Object.keys(data.type.families).map(k =>
      [H(nameCell(`font-${k}`, null, null, FAMILY_KO[k] || "")), H(`<span class="app-mono app-usage">${esc(data.type.families[k])}</span>`), H(`<span class="ui-text ui-text--lg" style="font-family: var(--font-${esc(k)})">가나다 한글 Armatura 0123456789</span>`)]));
    const groups = data.type.groups.map((g, gi) => S.section(`s-type-${gi}`, `${esc(g.name)}`,
      (g.note ? muted(inline(g.note)) : "") + tokenTable(`${g.name} 글자 스타일`, ["스타일", "견본", "쓰임"], g.styles.map(s => {
        const spec = `${s.fontSize}/${s.lineHeight} · ${s.fontWeight}${s.letterSpacing ? ` · ${s.letterSpacing}` : ""}`;
        const style = `font-family: var(--font-${g.family}); font-size: ${s.fontSize}; line-height: ${s.lineHeight}; font-weight: ${s.fontWeight}${s.letterSpacing ? `; letter-spacing: ${s.letterSpacing}` : ""}`;
        return [H(nameCell(s.name, `type-${s.name}`, `--type-${s.name}`, `<span class="app-mono">${esc(spec)}</span>`)), H(`<span class="app-specimen" style="${esc(style)}">${esc(s.sample)}</span>`), s.usage];
      }), { cls: "app-type-table" }), { raw: true, count: g.styles.length })).join("");
    view.innerHTML = wrap(S.pageHead("글자", headDesc("type")),
      newTokens(["section-title", "stat"], { id: "s-new", demo: DEMO }) +
      S.section("s-family", "글꼴", `${muted("견본은 실제 글꼴로 그립니다. 글꼴을 불러오지 못하면 묶음의 다음 글꼴로 보입니다.")}${fam}`, { count: Object.keys(data.type.families).length }) +
      groups + rulesSections("type", "t"));
  }

  /* ── 간격 ── */
  function gutterFigure() {
    const t = D.spacing.tokens.find(x => x.name === "page-gutter");
    if (!t) return "";
    const base = /var\(--([a-z0-9-]+)\)/.exec(t.value);
    const px = base ? (D.spacing.tokens.find(x => x.name === base[1]) || {}).value : t.value;
    const screen = (label, bleed) => `<figure class="app-gutter${bleed ? " app-gutter--bleed" : ""}"><div class="app-gutter__screen" aria-hidden="true"><span class="app-gutter__side"></span><div class="app-gutter__body"><span class="app-gutter__title"></span><span class="app-gutter__line"></span><span class="app-gutter__line app-gutter__line--short"></span><div class="app-gutter__table"><span class="app-gutter__row"></span><span class="app-gutter__row"></span><span class="app-gutter__row"></span></div></div><span class="app-gutter__side"></span></div><figcaption class="ui-text ui-text--sm ui-text--muted">${label}</figcaption></figure>`;
    return `<div class="ui-stack ui-stack--12"><div class="app-gutter-pair">${screen("600px 이상: 표는 쪽 여백 안의 상자", false)}${screen(`600px 미만: 표가 쪽 여백만큼 밖으로 나가 화면 끝까지 붙고, 행 글자는 쪽 제목과 같은 선`, true)}</div>${muted(inline(`파랗게 칠한 띠가 \`page-gutter\`(기본 ${esc(px || t.value)})다. 그림의 두 문장은 \`README.md\` 「배치」의 「600px 미만에서 목록·표·요약 묶음은 화면 끝까지 붙는다」를 줄였다.`))}</div>`;
  }
  function space(data, view) {
    setup(data);
    const rows = data.spacing.tokens.map(t => {
      const w = /^var\(/.test(t.value) ? t.value : `var(--${t.name})`;
      return [H(nameCell(t.name)), H(`<span class="app-mono">${esc(t.value)}</span>`), H(`<span class="app-bar" style="--_w: ${esc(w)}" aria-hidden="true"></span>`), t.usage];
    });
    view.innerHTML = wrap(S.pageHead("간격", headDesc("space")),
      newTokens(["page-gutter"], { id: "s-new", demo: { "page-gutter": gutterFigure() } }) +
      S.section("s-scale", "간격 단계", (data.spacing.note ? muted(inline(data.spacing.note)) : "") +
        tokenTable("간격 단계", ["토큰", "값", "막대", "쓰임"], rows, { narrow: i => i === 0 ? "title" : i === 1 ? "end" : "block" }), { count: data.spacing.tokens.length }) +
      rulesSections("space", "sp"));
  }

  /* ── 모서리 ── */
  function radius(data, view) {
    setup(data);
    const boxes = `<ul class="ui-grid ui-grid--auto ui-grid--gap-16 app-palette" style="--_min: 160px">${data.radius.tokens.map(t => `<li class="ui-stack ui-stack--8"><span class="app-radius" style="--_r: var(--${esc(t.name)})" aria-hidden="true"></span><span class="ui-cluster ui-cluster--8 ui-cluster--between">${S.copyName(t.name, `--${t.name}`)}<span class="ui-text ui-text--sm ui-text--subtle app-mono">${esc(t.value)}</span></span></li>`).join("")}</ul>`;
    const rows = data.radius.tokens.map(t => [H(nameCell(t.name)), H(`<span class="app-mono">${esc(t.value)}</span>`), t.usage]);
    view.innerHTML = wrap(S.pageHead("모서리", headDesc("radius")),
      S.section("s-boxes", "단계", `${boxes}${tokenTable("모서리", ["토큰", "값", "쓰임"], rows, { narrow: i => i === 0 ? "title" : i === 1 ? "end" : "block" })}`, { count: data.radius.tokens.length }) +
      rulesSections("radius", "r"));
  }

  /* ── 그림자 ── */
  function shadow(data, view) {
    setup(data);
    const themes = data.themes.map(t => t.id);
    const panels = `<div class="ui-grid ui-grid--2 ui-grid--gap-16">${themes.map(th => `<div class="app-theme-panel" data-theme="${th}"><p class="ui-text ui-text--sm ui-text--muted">${THEME_KO[th]}</p><div class="ui-stack ui-stack--16">${data.shadow.tokens.map(t => `<div class="app-shadow" style="--_s: var(--${esc(t.name)})"><code class="ui-code">${esc(t.name)}</code><span class="ui-text ui-text--caption ui-text--subtle app-mono">${esc(typeof t.value === "object" ? t.value[th] : t.value)}</span></div>`).join("")}</div></div>`).join("")}</div>`;
    const rows = data.shadow.tokens.map(t => [H(nameCell(t.name)), t.usage]);
    view.innerHTML = wrap(S.pageHead("그림자", headDesc("shadow")),
      newTokens(["photo-ring", "shadow-xs"], { id: "s-new", demo: DEMO }) +
      S.section("s-panels", "두 테마의 그림자", `${muted("어두운 테마는 그림자 대신 한 단계 밝은 면으로 띄웁니다. 두 판을 나란히 놓았습니다.")}${panels}${tokenTable("그림자 쓰임", ["토큰", "쓰임"], rows)}`, { count: data.shadow.tokens.length }) +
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
    const dur = tokenTable("움직임 길이", ["토큰", "값", "재생", "쓰임"], data.duration.tokens.map(t => [H(nameCell(t.name)), H(`<span class="app-mono">${esc(t.value)}</span>`), H(demo("track", `--_d: var(--${t.name}); --_e: var(--ease-smooth-out)`, t.name)), t.usage]), { narrow: nn });
    const ease = tokenTable("움직임 곡선", ["토큰", "값", "재생", "쓰임"], data.easing.tokens.map(t => [H(nameCell(t.name)), H(`<span class="app-mono app-usage">${esc(t.value)}</span>`), H(demo("track", `--_d: var(--duration-very-slow); --_e: var(--${t.name})`, t.name)), t.usage]), { narrow: i => i === 0 ? "title" : "block" });
    const kindDemo = { distance: "rise", scale: "grow", blur: "focus" };
    const small = ["distance", "scale", "blur"].map(k => {
      const label = { distance: "거리", scale: "크기 비율", blur: "흐림" }[k];
      return S.section(`s-${k}`, label, (data[k].note ? muted(inline(data[k].note)) : "") + `<div>${playAll(`${label} 모두 재생`)}</div>` +
        tokenTable(label, ["토큰", "값", "재생", "쓰임"], data[k].tokens.map(t => [H(nameCell(t.name)), H(`<span class="app-mono">${esc(t.value)}</span>`), H(demo(kindDemo[k], `--_v: var(--${t.name})`, t.name)), t.usage]), { narrow: nn }), { count: data[k].tokens.length });
    }).join("");
    view.innerHTML = wrap(S.pageHead("움직임", headDesc("motion"), `<p class="ui-text ui-text--sm ui-text--subtle">재생 단추를 누르면 견본이 그 토큰으로 움직입니다. 움직임 줄이기 설정에서는 거리·배율·흐림이 0과 1로 덮여 제자리에 머뭅니다.</p>`),
      S.section("s-duration", "길이", (data.duration.note ? muted(inline(data.duration.note)) : "") + `<div>${playAll("길이 모두 재생")}</div>${dur}`, { count: data.duration.tokens.length }) +
      S.section("s-easing", "곡선", `${muted(`재생은 모두 ${code("duration-very-slow")}로 움직입니다.`)}${data.easing.note ? muted(inline(data.easing.note)) : ""}<div>${playAll("곡선 모두 재생")}</div>${ease}`, { count: data.easing.tokens.length }) +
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
      S.section("s-size", "크기", tokenTable("아이콘 크기", ["토큰", "값", "견본", "쓰임"], sizes.map(t => [H(`<span class="ui-table__primary">${S.copyName(t.name, `--${t.name}`)}</span>`), H(`<span class="app-mono">${esc(t.value)}</span>`), H(`<i class="ui-icon ${sizeCls[t.name] || ""}" data-icon="gear"></i>`), t.usage]), { narrow: i => i === 0 ? "title" : i === 1 ? "end" : "block" }), { count: sizes.length }) +
      rulesSections("icons", "i"));
    const grid = view.querySelector("#icon-grid"), status = view.querySelector("#icon-count"), q = view.querySelector("#icon-q");
    let weight = "regular", size = "icon-lg";
    function draw() {
      const term = q.value.trim().toLowerCase();
      const list = I.items.filter(i => !term || i.name.indexOf(term) >= 0);
      status.textContent = term ? `「${q.value.trim()}」 ${list.length}개` : `${list.length}개`;
      if (!list.length) {
        grid.innerHTML = A.emptyState({ compact: true, icon: "magnifying-glass", title: `「${q.value.trim()}」와 맞는 결과가 없습니다`, text: "검색어를 바꿔 보세요.", action: '<button type="button" class="ui-btn ui-btn--secondary" data-clear>검색어 지우기</button>' });
        return;
      }
      grid.innerHTML = `<ul class="ui-grid ui-grid--auto ui-grid--gap-12 app-icon-grid" style="--_min: 152px">${list.map(i => {
        const has = i.weights.indexOf(weight) >= 0;
        return `<li class="app-icon-cell"><span class="app-icon-cell__glyph">${has ? `<i class="ui-icon ${sizeCls[size] || ""}" data-icon="${esc(i.name)}"${weight !== "regular" ? ` data-weight="${weight}"` : ""}></i>` : '<span class="ui-text ui-text--caption ui-text--subtle">이 굵기 없음</span>'}</span>${S.copyName(i.name, i.name)}<span class="ui-text ui-text--caption ui-text--subtle">${i.components.length ? `부품 ${i.components.length}개` : "부품에서 안 씀"}</span></li>`;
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
    "icon-sm": '<i class="ui-icon ui-icon--sm" data-icon="gear"></i>',
    "icon-md": '<i class="ui-icon" data-icon="gear"></i>',
    "icon-lg": '<i class="ui-icon ui-icon--lg" data-icon="gear"></i>'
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
    const bp = tokenTable("폭 기준", ["토큰", "값", "쓰임"], data.breakpoint.tokens.map(t => [H(nameCell(t.name)), H(`<span class="app-mono">${esc(t.value)}</span>`), t.usage]), { narrow: nn });
    const size = tokenTable("크기", ["토큰", "값", "견본", "쓰임"], data.size.tokens.map(t => {
      let d = SIZE_DEMO[t.name] || "";
      const ruler = /^control|^bar$/.test(t.name) ? `<span class="app-height" style="--_h: var(--${esc(t.name)})" aria-hidden="true"></span>` : "";
      if (t.name === "bar") d = '<span class="app-bar-demo" aria-hidden="true">머리 막대</span>';
      if (/max$/.test(t.name)) d = '<span class="ui-text ui-text--sm ui-text--subtle">폭 제한</span>';
      return [H(nameCell(t.name)), H(`<span class="app-mono">${esc(t.value)}</span>`), H(`<div class="ui-cluster ui-cluster--8 ui-cluster--nowrap">${ruler}${d}</div>`), t.usage];
    }), { narrow: nn });
    const z = tokenTable("겹침 순서", ["토큰", "값", "쓰임"], data.zIndex.tokens.map(t => [H(nameCell(t.name)), H(`<span class="app-mono">${esc(t.value)}</span>`), t.usage]), { narrow: nn });
    const comp = (name, extra) => `<p class="ui-text ui-text--prose">${inline(L[name].summary)} <a class="ui-link" href="${esc(A.frame.componentHref(name))}">${esc(name)} 문서</a></p>${extra || ""}${S.blocks(L[name].markup)}`;
    view.innerHTML = wrap(S.pageHead("레이아웃", headDesc("layout")),
      S.section("s-breakpoint", "폭 기준", bp, { count: data.breakpoint.tokens.length }) +
      S.section("s-size", "크기", `${muted("조작 요소·머리 막대·아이콘·본문 폭입니다. 막대 옆 견본은 실제 컴포넌트라, 높이가 막대와 같아야 합니다.")}${size}`, { count: data.size.tokens.length }) +
      S.section("s-gutter", "쪽 여백", `<p class="ui-text ui-text--prose">${inline((data.spacing.tokens.find(t => t.name === "page-gutter") || {}).usage || "")}</p>${gutterFigure()}<p class="ui-text ui-text--sm ui-text--muted">${inline("토큰 표는 [간격](foundations-space.html#token-page-gutter) 쪽에 있다.")}</p>`) +
      S.section("s-container", "Container", comp("Container")) +
      S.section("s-grid", "Grid", comp("Grid", gridDemo())) +
      S.section("s-layer", "겹침 순서", z, { count: data.zIndex.tokens.length }) +
      rulesSections("layout", "l"));
  }

  /* ── 접근성: 대비 검사 결과 · 포커스 링 · 움직임 줄이기 ── */
  function accessibility(data, view) {
    setup(data);
    const themes = data.themes.map(t => t.id);
    const pairs = [];
    data.colors.forEach(c => c.contrast.forEach(p => pairs.push(Object.assign({ fg: c.name }, p))));
    const fails = pairs.filter(p => themes.some(t => p[t] < p.need));
    const stat = (label, n, unit) => `<div class="ui-stat"><div class="ui-stat__label">${esc(label)}</div><div class="ui-stat__value"><span class="ui-stat__number">${A.esc(Armatura.format ? Armatura.format.number(n) : n)}</span><span class="ui-stat__unit">${unit}</span></div></div>`;
    const summary = `<div class="ui-stat-group ui-stat-group--joined">${stat("검사한 쌍", pairs.length, "쌍")}${stat("두 테마 통과", pairs.length - fails.length, "쌍")}${stat("미달", fails.length, "쌍")}</div>`;
    const filter = `<div class="ui-segmented ui-segmented--sm" data-ui="segmented" role="radiogroup" aria-label="대비 결과 거르기"><span class="ui-segmented__thumb" aria-hidden="true"></span><label class="ui-segmented__item"><input class="ui-segmented__input" type="radio" name="pair-filter" value="all" checked><span>전체 ${pairs.length}</span></label><label class="ui-segmented__item"><input class="ui-segmented__input" type="radio" name="pair-filter" value="3"><span>기준 3:1</span></label><label class="ui-segmented__item"><input class="ui-segmented__input" type="radio" name="pair-filter" value="fail"><span>미달 ${fails.length}</span></label></div>`;
    /* 기준 4.5:1 쌍은 글자라 「가」를, 3:1 쌍은 선·채움(테두리·포커스 링·진행 막대)이라 글자 대신 막대를 그린다 */
    const sample = (p, th) => `<span class="app-pair${p.need < 4.5 ? " app-pair--mark" : ""}" data-theme="${th}" style="--_fg: var(--${esc(p.fg)}); --_bg: var(--${esc(p.on)})" aria-hidden="true">${p.need < 4.5 ? "" : "가"}</span>`;
    const cell = (p, th) => { const ok = p[th] >= p.need; return `<span class="ui-cluster ui-cluster--8 ui-cluster--nowrap">${sample(p, th)}<span class="app-mono">${p[th].toFixed(2)}:1</span>${ok ? "" : '<span class="ui-badge ui-badge--danger"><span class="ui-badge__dot"></span>미달</span>'}</span>`; };
    function rowsFor(f) {
      const list = f === "fail" ? fails : f === "3" ? pairs.filter(p => p.need === 3) : pairs;
      return list;
    }
    function tableHtml(f) {
      const list = rowsFor(f);
      if (!list.length) return A.emptyState({ compact: true, icon: "check-circle", title: "미달인 쌍이 없습니다", text: "두 테마 모두 모든 쌍이 기준을 넘습니다." });
      return S.table(["글자·선", "바탕", "기준", `밝음`, `어두움`], list.map(p => [H(`<code class="ui-code">${esc(p.fg)}</code>`), H(`<code class="ui-code">${esc(p.on)}</code>`), H(`<span class="app-mono">${p.need}:1</span>`), H(cell(p, "light")), H(cell(p, "dark"))]),
        { caption: "대비 검사 쌍", narrow: i => i === 0 ? "title" : i === 2 ? "end" : "block" });
    }
    const focus = `<div class="ui-stack ui-stack--16"><p class="ui-text ui-text--prose">${inline("모든 조작 요소가 같은 윤곽선을 쓴다(`src/css/00-base.css`). 아래 단추를 누르면 견본 칸으로 키보드 포커스를 옮겨 링을 보인다.")}</p><div class="ui-cluster ui-cluster--12 app-focus-demo"><button type="button" class="ui-btn ui-btn--primary" data-focus-show>포커스 옮기기</button><button type="button" class="ui-btn ui-btn--secondary" id="focus-target">견본 단추</button><input class="ui-input app-focus-input" aria-label="견본 입력 칸" placeholder="견본 입력 칸"><label class="ui-check"><input type="checkbox"><span class="ui-check__box"></span><span class="ui-check__label">견본 체크</span></label></div>${S.table(["토큰", "밝음", "어두움", "대비(가장 낮은 쌍)"], data.colors.filter(c => /^focus-ring/.test(c.name)).map(c => [H(nameCell(c.name)), H(colorCell(c, "light")), H(colorCell(c, "dark")), H(contrastCell(c, reverseMap()))]), { caption: "포커스 링 색" })}${S.codeBlock(data.guides.foundations.focusCss, "css", "src/css/00-base.css")}</div>`;
    const reduce = `<div class="ui-stack ui-stack--16"><p class="ui-text ui-text--prose">${inline("`prefers-reduced-motion: reduce`에서는 `ui-root`가 거리·배율·흐림 토큰을 덮어, 토큰으로 움직이는 부품이 제자리에서 나타나고 사라진다. 아래는 그 규칙 파일 전부다.")} <a class="ui-link" href="${esc(A.frame.href("foundations-motion.html"))}">움직임 쪽에서 재생해 보기</a></p>${S.codeBlock(data.guides.foundations.reducedMotionCss, "css", "src/css/zz-reduced-motion.css")}</div>`;
    view.innerHTML = wrap(S.pageHead("접근성", headDesc("accessibility")),
      S.section("s-contrast", "대비 검사 결과", `<p class="ui-text ui-text--prose">${inline("`scripts/check_contrast.py`의 `pairs()`가 정한 쌍을 두 테마에서 같은 계산식으로 잰 값이다. 견본은 그 테마의 바탕 위에 그 색으로 칠했다. 기준 4.5:1 쌍은 글자 「가」, 기준 3:1 쌍은 선·채움이라 막대다.")}</p>${summary}${filter}<div id="pair-table">${tableHtml("all")}</div>`, { count: pairs.length }) +
      S.section("s-focus", "포커스 링", focus) +
      S.section("s-reduce", "움직임 줄이기", reduce) +
      rulesSections("accessibility", "a"));
    view.addEventListener("change", e => {
      if (e.target.name !== "pair-filter") return;
      view.querySelector("#pair-table").innerHTML = tableHtml(e.target.value);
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
    const cards = Object.keys(PAGES).map(k => `<li><a class="ui-card ui-card--interactive app-foundation-card" href="${esc(A.frame.href(PAGES[k].href))}"><span class="ui-card__title">${esc(PAGES[k].title)}</span><span class="ui-card__meta">${esc(counts[k])}</span><span class="ui-text ui-text--sm ui-text--muted ui-text--clamp-3">${inline(S.firstText(rules(k)[0].blocks).replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"))}</span></a></li>`).join("");
    const all = data.guides.foundations.newTokens;
    const newTable = S.table(["토큰", "묶음", "더한 판", "쓰임"], all.map(t => {
      const page = PAGES[KIND_PAGE[t.kind]];
      const id = t.kind === "type" ? `type-${t.name}` : t.name;
      return [H(`<span class="ui-table__primary">${S.copyName(t.name, t.kind === "type" ? `--type-${t.name}` : `--${t.name}`)}${newBadge(t.name)}</span>`), H(page ? `<a class="ui-link" href="${esc(A.frame.href(`${page.href}#token-${id}`))}">${esc(page.title)}</a>` : esc(t.kind)), t.release, t.usage];
    }), { caption: "새로 생긴 토큰", narrow: i => i === 0 ? "title" : i === 1 ? "end" : "block" });
    view.innerHTML = wrap(S.pageHead("토큰", `${inline("`tokens.json`의 값을 기초 쪽 아홉에 나눠 두었습니다. 색은 두 층(원시 팔레트와 의미 토큰)이고, 화면 코드는 의미 토큰만 씁니다.")}`),
      S.section("s-pages", "기초 쪽", `<ul class="ui-grid ui-grid--auto ui-grid--gap-16 app-palette" style="--_min: 240px">${cards}</ul>`, { count: Object.keys(PAGES).length }) +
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
