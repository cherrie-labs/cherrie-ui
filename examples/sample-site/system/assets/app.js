/* 모든 쪽이 함께 쓰는 쪽 틀과 조각.
   쪽 틀: 위 막대(TopNav --full --center: 왼쪽 상표 · 가운데 구역 링크 · 오른쪽 검색·테마 아이콘과 「시작하기」 알약) 아래
          왼쪽 탐색 틀(cherrie-page-shell --fold-lg: 지금 구역의 회색 탐색 + 쪽 틀). 쪽 틀(cherrie-page: 글 쪽은 read, 격자뿐인 목록 쪽은 content) 안에
          쪽 머리 · 본문 · 오른쪽 쪽 안 목차(TableOfContents), 쪽 끝 이전·다음, 1023px 이하 서랍(Drawer: 구역 링크 + 지금 구역 나무), 검색 대화상자(CommandPalette).
          구역에 쪽이 하나뿐이면(테마·놀이터) 왼쪽 탐색을 두지 않고 쪽 틀이 화면 폭을 다 받는다.
   조각: 시나리오, 데이터 불러오기(불러오는 중·오류·다시 시도), 글자 꼴(esc·inline·code), 빈 상태.
   값은 build.py 가 만든 window.SystemData 에서만 가져온다. 구역·탐색 나무·검색 색인도 data.js 의 nav·search 다.

   새 쪽의 뼈대(이 순서로 둔다 — 틀은 이 파일이 bundle.js 보다 먼저 그려, Cherrie 스크립트가 처음 훑을 때 완성된 마크업을 본다):
     <html lang="ko" data-density="regular"> … <body class="cherrie-root" data-page="<nav 의 key>">
     <a class="cherrie-app-shell__skip" href="#main">본문으로 건너뛰기</a>
     <div class="cherrie-page-shell cherrie-page-shell--fold-lg" data-shell="frame">
       <main id="main" class="cherrie-page" data-frame="read" data-width="fill" data-aside="reserve" tabindex="-1"><div id="view" class="cherrie-page__body">…불러오는 중…</div></main>
     </div>
     <script src="assets/data.js"></script><script src="assets/app.js"></script><script src="../../../components/bundle.js"></script>
     <script>SystemApp.boot((data, view) => { view.innerHTML = …; });</script>
   위 막대는 틀(data-shell="frame") 앞에, 왼쪽 탐색은 틀의 첫 자식으로 끼운다.
   render 가 맨 앞에 그린 쪽 머리(cherrie-page-header)는 쪽 틀의 첫 자식으로 옮긴다(읽는 쪽 틀이 쪽 머리 · 본문 · 옆 칸 세 칸을 놓는다).
   boot 이 render 를 부른 뒤 본문의 h2[id] 로 목차를 만든다(body[data-toc-levels="3"] 이면 h3[id] 까지). 셋 미만이면 옆 칸을 숨긴다.
   본문을 나중에 바꾸면 SystemApp.frame.refresh() 를 부른다.
   목차 자리는 쪽 틀이 정한다: 쪽 안쪽 폭 896px 이상이면 본문 오른쪽 옆 칸, 그보다 좁으면 쪽 머리 바로 아래 접힌 목차(page.css). */
(() => {
  const params = new URLSearchParams(location.search);
  const scenario = params.get("scenario") || "default";
  /* 시나리오 변환: 쪽 본문(load)과 틀(탐색·이전/다음·검색)이 같은 데이터를 쓰게 한 곳에서 바꾼다 */
  function forScenario(d) {
    if (!d || scenario !== "empty") return d;
    return Object.assign({}, d, {
      components: [],
      componentGroups: d.componentGroups.map(g => Object.assign({}, g, { count: 0 })),
      templates: [],
      templateCategories: [],
      search: d.search ? Object.assign({}, d.search, { components: [], templates: [], classes: [] }) : d.search
    });
  }
  const D = forScenario(window.SystemData || null);

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;"
    })[c]);
  }
  /* 메타 줄(Text 의 cherrie-text--meta): 「 · 」로 잇던 짧은 항목들. 항목마다 span 하나이고 점은 CSS 가 항목 앞에 그린다.
     줄 첫머리 점은 숨겨지므로 줄 끝에 「·」가 매달리지 않는다(docs/foundations/type.md 「줄바꿈 단위」의 메타 줄). parts 는 이미 그린 HTML 조각이다 */
  function meta(parts) { return `<span class="cherrie-text--meta">${parts.map(p => `<span>${p}</span>`).join("")}</span>`; }
  /* 「 · 」로 이은 짧은 항목 글이면 항목 배열, 아니면 null. 문장(마침표로 끝나는 문장이 든 글)은 나누지 않는다 — 문장 속 「 · 」는 쉼표처럼 줄 끝에 와도 된다.
     코드(`…`) 안의 「 · 」에서는 나누지 않는다 */
  function dotList(s) {
    if (typeof s !== "string" || !s.includes(" · ") || /[^\s\d.][.!?。](\s|$)/.test(s)) return null;
    const parts = s.split(" · ");
    return parts.some(p => ((p.match(/`/g) || []).length) % 2) ? null : parts;
  }
  /* README·tokens.json 문장의 `코드` 를 인라인 코드로 */
  function inline(s) {
    const codes = [];
    return esc(s)
      .replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; })
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a class="cherrie-link" href="$2">$1</a>')
      .replace(/(^|[^\w/-])(\d{4}-\d{2}-\d{2})(?![\w-])/g, '$1<time datetime="$2">$2</time>') // 글 속 날짜는 한 덩어리
      .replace(/\u0000(\d+)\u0000/g, (_, i) => `<code class="cherrie-code">${codes[i].includes(" ") ? codes[i].split(" ").map(p => `<span class="app-nw">${p}</span>`).join(" ") : codes[i]}</code>`);
  }
  function code(s) { return `<code class="cherrie-code">${esc(s)}</code>`; }
  /* 「아홉 사이트」처럼 셀 때 쓰는 고유어 수(1~20). 그보다 크면 숫자 그대로 */
  const NATIVE = ["", "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉", "열", "열한", "열두", "열세", "열네", "열다섯", "열여섯", "열일곱", "열여덟", "열아홉", "스무"];
  function countWord(n) { return NATIVE[n] || String(n); }

  /* 설치 명령과 묶음 주소 코드(부품 상세 「이 부품만 불러오기」, 시작하기 「쓰는 부품만 불러오기」).
     위 한 줄에 받는 크기(파일마다 잰 brotli 합, 추정), 그 아래 <link>·<script> 줄을 CodeBlock(복사 단추) 하나에 두고,
     맨 아래 한 줄에 든 아이콘과 빠진 아이콘을 더하는 길을 적는다(부품의 아이콘은 미리보기에 나온 것뿐이라 다른 아이콘은 빈 <i> 로 남는다).
     자료는 assets/parts-data.js(window.SystemParts)다. 모든 쪽이 받는 data.js 에 넣지 않으려고 이 두 쪽만 parts-data.js·parts-url.js 를 부른다.
     판이 없는 사본(로컬·file://)은 전체 압축판 주소를 보이고, 판이 있으면 받았을 크기를 함께 적는다.
     icons: 부품 미리보기 밖에서 더 쓰는 아이콘 이름. iconHelp: 아이콘 줄 끝에 붙일 안내 HTML(쪽마다 더하는 길이 다르다) */
  const kb = n => `${(n / 1024).toFixed(1)}KB`;
  function partsCode(names, icons, iconHelp) {
    const P = window.CherrieParts, D = window.SystemParts;
    icons = icons || [];
    const u = P.urls(names, D, SITE_VERSION, icons);
    const pinned = u.pinned ? u : P.urls(names, D, "v0.0.0", icons);
    const full = D.size[D.full.css] + D.size[D.full.js], got = pinned.br.css + pinned.br.js;
    const pct = Math.max(1, Math.round(got / full * 100));
    /* 결정에 쓰는 숫자(받는 크기)를 코드 위에 둔다. 판이 없는 사본은 코드가 전체 압축판 주소라 그 사실을 같은 줄에 적는다 */
    const size = `주소로 받는 크기는 ${kb(got)}(CSS ${kb(pinned.br.css)} · JS ${kb(pinned.br.js)}, brotli 추정). 전체 압축판 ${kb(full)}의 ${pct}%다.` +
      (u.pinned ? "" : " 판이 없는 사본이라 아래 주소는 전체 압축판이다. 공개 사이트에서는 판을 고정한 묶음 주소가 나온다.");
    const inIcons = P.resolve(names, D, icons).js.filter(p => p.startsWith("icons/")).map(p => p.slice(6, -7));
    const iconLine = (inIcons.length ? `든 아이콘 ${inIcons.length}개: ${inIcons.map(n => `\`${n}\``).join(" · ")}. ` : "든 아이콘이 없다. ") +
      "여기 없는 아이콘(`data-icon`)을 쓰면 그 아이콘은 그려지지 않고 콘솔에 「Cherrie: 없는 아이콘」 경고만 남는다.";
    /* CLI(npx @cherrie-labs/ui add)가 첫 길이다. 제품 폴더에 고른 부품만 담은 두 파일을 넣는다. 주소는 파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에 쓴다 */
    const install = `npx @cherrie-labs/ui add ${names.length ? names.join(" ") : "<부품 이름…>"}` +
      (icons.length ? ` --icons ${icons.join(",")}` : "");
    return `<div class="cherrie-stack cherrie-stack--item" data-parts-code>` +
      `<p class="cherrie-text cherrie-text--sm">제품 폴더에 파일로 넣는다. 고른 부품만 담은 ${code("cherrie/cherrie.css")}·${code("cherrie.js")}가 생기고, 부품을 더하거나 판을 올릴 때 같은 명령(${code("add")}·${code("update")})을 다시 쓴다. React 앱은 ${code("npm i @cherrie-labs/ui")} 뒤 ${code("@cherrie-labs/ui/react")}에서 가져온다.</p>` +
      `<figure class="cherrie-code-block cherrie-code-block--wrap" data-cherrie="code-block" data-lang="bash" data-parts-install><pre><code>${esc(install)}</code></pre></figure>` +
      `<p class="cherrie-text cherrie-text--sm" data-parts-size>파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 주소로 부른다. ${esc(size)}</p>` +
      `<figure class="cherrie-code-block cherrie-code-block--wrap" data-cherrie="code-block" data-lang="html" data-max-height="200"><pre><code>${esc(P.html(u).join("\n"))}</code></pre></figure>` +
      `<p class="cherrie-text cherrie-text--sm cherrie-text--muted" data-parts-icons>${inline(iconLine)}${iconHelp ? ` ${iconHelp}` : ""}</p></div>`;
  }

  function emptyState(o) {
    return `<section class="cherrie-empty${o.tone ? ` cherrie-empty--${o.tone}` : ""}${o.compact ? " cherrie-empty--compact" : ""}"${o.tone === "danger" ? ' role="alert"' : ""}><div class="cherrie-empty__mark"><i class="cherrie-icon" data-icon="${o.icon}"></i></div><h2 class="cherrie-empty__title">${esc(o.title)}</h2>${o.text ? `<p class="cherrie-empty__text">${esc(o.text)}</p>` : ""}${o.action ? `<div class="cherrie-empty__actions">${o.action}</div>` : ""}</section>`;
  }

  /* ── 테마: 처음은 시스템 설정(자동)을 따르고, 위 막대의 테마 단추를 누르면 지금 보이는 테마의 반대(밝음↔어두움)로 바꿔 기억한다.
        고른 값은 localStorage("armatura-docs-theme": light · dark · system)에 두고 html[data-theme] 에 건다. 자동이면 속성을 두지 않는다.
        미리보기 iframe 은 주소의 ?theme= 로 같은 값을 받는다(components/standalone.js). ── */
  let themeChoice = "system";
  try { themeChoice = localStorage.getItem("armatura-docs-theme") || "system"; } catch (e) { /* 저장소를 못 쓰면 시스템 설정 */ }
  if (!/^(light|dark|system)$/.test(themeChoice)) themeChoice = "system";
  const darkMq = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  function applyTheme(t) {
    themeChoice = t;
    if (t === "system") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", t);
  }
  applyTheme(themeChoice);
  /* 지금 보이는 테마(미리보기에 넘길 값): 자동이면 지금 시스템 설정을 읽는다 */
  function theme() {
    return themeChoice !== "system" ? themeChoice : (darkMq && darkMq.matches ? "dark" : "light");
  }
  window.SystemTheme = theme;
  /* 테마 단추: 아이콘은 누르면 갈 테마(밝을 때 달, 어두울 때 해), 이름·말풍선도 갈 테마를 말한다 */
  function syncThemeButton() {
    const next = theme() === "dark" ? "light" : "dark";
    const label = next === "dark" ? "어두운 테마로 바꾸기" : "밝은 테마로 바꾸기";
    document.querySelectorAll("[data-theme-toggle]").forEach(btn => {
      btn.setAttribute("aria-label", label);
      btn.setAttribute("data-next", next);
      btn.querySelectorAll("[data-theme-icon]").forEach(i => { i.hidden = i.getAttribute("data-theme-icon") !== next; });
      const tip = btn.parentNode && btn.parentNode.querySelector(".cherrie-tooltip");
      if (tip) tip.textContent = next === "dark" ? "어두운 테마" : "밝은 테마";
    });
  }

  /* ── 탐색 나무(data.js 의 nav). 아직 없는 쪽(exists: false)은 거른다 ── */
  const file = location.pathname.split("/").pop() || "index.html";
  /* 샘플 사이트 목록(build.py 의 samples.py): 샘플 쪽(samples.html?site=<폴더>)이 사이트 하나를 고르면 왼쪽 탐색의 그 사이트 줄이 지금 위치다 */
  const SAMPLES = (D && D.samples) || [];
  const pickedSample = file === "samples.html" ? SAMPLES.find(x => x.dir === params.get("site")) : null;
  const currentKey = file === "component.html" ? `component:${params.get("name") || ""}`
    : pickedSample ? `sample:${pickedSample.dir}`
    : (document.body.getAttribute("data-page") || file.replace(/\.html$/, ""));
  function href(h) {
    if (!scenario || scenario === "default") return h;
    const i = h.indexOf("#");
    const base = i >= 0 ? h.slice(0, i) : h, hash = i >= 0 ? h.slice(i) : "";
    return `${base}${base.indexOf("?") >= 0 ? "&" : "?"}scenario=${encodeURIComponent(scenario)}${hash}`;
  }
  function componentHref(n) { return href(`component.html?name=${encodeURIComponent(n)}`); }
  function sampleHref(dir) { return href(`samples.html?site=${encodeURIComponent(dir)}`); }
  const groupKo = {};
  if (D) D.componentGroups.forEach(g => { groupKo[g.id] = g.label; });
  /* 템플릿(화면 견본): 분류 탭·왼쪽 탐색 묶음의 차례는 build.py 의 TEMPLATE_CATEGORIES 다. 상세는 컴포넌트와 같은 component.html 이다 */
  const TEMPLATES = (D && D.templates) || [];
  const TEMPLATE_CATS = (D && D.templateCategories) || [];
  const catKo = {};
  TEMPLATE_CATS.forEach(g => { catKo[g.id] = g.label; });

  /* 차례: 왼쪽 탐색과 같은 순서로 편 목록. 컴포넌트는 「전체 목록」 뒤에 묶음 순서대로 끼운다 */
  function order() {
    if (!D || !D.nav) return [];
    const out = [];
    D.nav.groups.forEach(g => {
      g.items.filter(i => i.exists).forEach(i => out.push({ key: i.key, href: href(i.href), label: i.label, group: g.label }));
      if (g.components) D.components.forEach(c => out.push({ key: `component:${c.name}`, href: componentHref(c.name), label: c.name, group: `${g.label} · ${groupKo[c.group] || c.group}` }));
      if (g.templates) TEMPLATES.forEach(t => out.push({ key: `component:${t.name}`, href: componentHref(t.name), label: t.label || t.name, group: `${g.label} · ${catKo[t.category] || t.category}` }));
      if (g.samples) SAMPLES.forEach(x => out.push({ key: `sample:${x.dir}`, href: sampleHref(x.dir), label: x.name, group: g.label }));
    });
    return out;
  }
  const ORDER = order();

  /* 왼쪽 탐색 항목 앞 아이콘(Phosphor). 쪽은 key, 컴포넌트 묶음은 묶음 id 로 고른다. 없는 항목은 아이콘 없이 둔다 */
  function icon(name) { return `<i class="cherrie-icon" data-icon="${name}"></i>`; }
  const NAV_ICON = {
    "samples": icon("stack"),
    "index": icon("house"), "getting-started": icon("rocket-launch"), "principles": icon("compass"),
    "tokens": icon("brackets-curly"), "foundations-color": icon("palette"), "foundations-type": icon("text-aa"),
    "foundations-space": icon("ruler"), "foundations-radius": icon("bounding-box"), "foundations-shadow": icon("cards"),
    "foundations-motion": icon("wave-sine"), "foundations-icons": icon("shapes"), "foundations-layout": icon("layout"),
    "foundations-accessibility": icon("person-arms-spread"), "components": icon("squares-four"), "templates": icon("sidebar-simple"),
    "themes": icon("swatches"),
    "playground": icon("play"),
    "patterns": icon("puzzle-piece"), "content": icon("chat-text"),
  };
  const GROUP_ICON = {
    Foundations: icon("cube"), Layout: icon("columns"), Navigation: icon("signpost"), Actions: icon("cursor-click"),
    Forms: icon("textbox"), Feedback: icon("bell"), Overlays: icon("stack"), Data: icon("table"),
    Content: icon("article"), Identity: icon("user-circle"),
  };
  const CATEGORY_ICON = {
    dashboard: icon("chart-bar"), table: icon("table"), form: icon("textbox"), settings: icon("gear"), auth: icon("lock-simple"),
    tools: icon("pencil-simple"), content: icon("article"), ai: icon("sparkle"), gallery: icon("image"), shell: icon("columns"), state: icon("tray"),
  };

  /* ── 구역(data.js 의 nav.sections): 위 막대 가운데 링크. 지금 쪽이 든 묶음을 맡은 구역이 지금 구역이다.
        컴포넌트·템플릿 상세(component.html?name=)는 그 이름이 템플릿이면 템플릿 구역, 아니면 컴포넌트 구역이다 ── */
  const SECTIONS = (D && D.nav && D.nav.sections) || [];
  function sectionOf(key) {
    if (!D || !D.nav) return null;
    let gid = null;
    if (key.indexOf("component:") === 0) gid = TEMPLATES.some(t => `component:${t.name}` === key) ? "templates" : "components";
    else if (key.indexOf("sample:") === 0) gid = "samples";
    else D.nav.groups.forEach(g => { if (g.items.some(i => i.key === key)) gid = g.id; });
    return SECTIONS.find(s => s.groups.indexOf(gid) >= 0) || null;
  }
  const SECTION = sectionOf(currentKey);
  /* 지금 구역의 묶음만 왼쪽 탐색에 둔다. 구역에 항목이 하나뿐이고 접히는 묶음도 없으면(테마·놀이터) 왼쪽 탐색을 두지 않는다 */
  const SIDE_GROUPS = SECTION && D ? D.nav.groups.filter(g => SECTION.groups.indexOf(g.id) >= 0) : [];
  function sideCount() {
    return SIDE_GROUPS.reduce((n, g) => n + g.items.filter(i => i.exists).length
      + (g.components ? D.components.length : 0) + (g.templates ? TEMPLATES.length : 0) + (g.samples ? SAMPLES.length : 0), 0);
  }
  const HAS_SIDE = sideCount() > 1;

  /* 왼쪽 탐색과 휴대폰 메뉴가 같은 마크업을 쓴다. 접히는 묶음의 id 가 겹치지 않게 prefix 를 붙인다. groups 는 그릴 묶음이다.
     untitled 이면 묶음 제목을 두지 않는다 — 묶음이 하나뿐인 구역(컴포넌트·템플릿)의 왼쪽 탐색에서 제목이 위 막대의 구역 이름을 되풀이하지 않게 */
  function tree(prefix, groups, untitled) {
    if (!D || !D.nav) return "";
    const cur = k => k === currentKey ? ' aria-current="page"' : "";
    const curComp = D.components.find(c => `component:${c.name}` === currentKey) || null;
    const curTpl = TEMPLATES.find(t => `component:${t.name}` === currentKey) || null;
    /* 접히는 묶음 한 줄: 지금 쪽이 든 묶음만 펼친다 */
    function fold(id, iconHtml, label, list, open) {
      return `<li><button type="button" class="cherrie-sidebar__item" aria-expanded="${open}" aria-controls="${id}">${iconHtml || ""}<span class="cherrie-sidebar__label">${esc(label)}</span><span class="cherrie-sidebar__count">${list.length}</span><span class="cherrie-sidebar__chevron" aria-hidden="true"><i class="cherrie-icon" data-icon="caret-right"></i></span></button><ul class="cherrie-sidebar__sub" id="${id}"${open ? "" : " hidden"}>${list.map(c => `<li><a class="cherrie-sidebar__sublink" href="${esc(componentHref(c.name))}"${cur(`component:${c.name}`)}>${esc(c.label || c.name)}</a></li>`).join("")}</ul></li>`;
    }
    return groups.map(g => {
      const items = g.items.filter(i => i.exists).map(i => `<li><a class="cherrie-sidebar__item" href="${esc(href(i.href))}"${cur(i.key)}>${NAV_ICON[i.key] || ""}<span class="cherrie-sidebar__label">${esc(i.label)}</span></a></li>`);
      if (g.components) {
        D.componentGroups.forEach(cg => {
          const list = D.components.filter(c => c.group === cg.id);
          if (!list.length) return;
          items.push(fold(`${prefix}-cg-${cg.id}`, GROUP_ICON[cg.id], cg.label, list, !!(curComp && curComp.group === cg.id)));
        });
      }
      /* 템플릿 쪽이 아직 없으면(exists: false) 분류 묶음도 그리지 않는다 */
      if (g.templates && items.length) {
        TEMPLATE_CATS.forEach(tc => {
          const list = TEMPLATES.filter(t => t.category === tc.id);
          if (!list.length) return;
          items.push(fold(`${prefix}-tc-${tc.id}`, CATEGORY_ICON[tc.id], tc.label, list, !!(curTpl && curTpl.category === tc.id)));
        });
      }
      /* 샘플: 「전체 목록」 뒤에 사이트마다 한 줄. 사이트 아이콘은 그 폴더 capture.json 의 site.icon 이다 */
      if (g.samples && items.length) SAMPLES.forEach(x => items.push(`<li><a class="cherrie-sidebar__item" href="${esc(sampleHref(x.dir))}"${cur(`sample:${x.dir}`)}>${icon(x.icon)}<span class="cherrie-sidebar__label">${esc(x.name)}</span></a></li>`));
      if (!items.length) return "";
      /* 컴포넌트 묶음 위에는 이름 거르기 칸을 둔다(컴포넌트가 하나도 없으면 두지 않는다). 동작은 setupSideFilter */
      const filter = g.components && D.components.length ? `<div class="app-side-filter" data-comp-filter-box><div class="cherrie-input-wrap"><i class="cherrie-icon" data-icon="magnifying-glass"></i><input class="cherrie-input cherrie-input--sm" type="search" id="${prefix}-comp-filter" data-comp-filter placeholder="컴포넌트 거르기" aria-label="컴포넌트 이름 거르기" aria-describedby="${prefix}-comp-filter-status" autocomplete="off" spellcheck="false"></div><p class="cherrie-text cherrie-text--sm cherrie-text--subtle app-side-filter__empty" data-comp-filter-empty hidden></p><p class="cherrie-sr-only" id="${prefix}-comp-filter-status" role="status" data-comp-filter-status></p></div>` : "";
      /* 원천에 묶음 이름이 없는 묶음(label 빈 값)은 제목 없이 목록만 둔다 */
      return `<div class="cherrie-sidebar__group">${g.label && !untitled ? `<p class="cherrie-sidebar__group-title">${esc(g.label)}</p>` : ""}${filter}<ul class="cherrie-sidebar__list">${items.join("")}</ul></div>`;
    }).join("");
  }

  /* ── 위 막대(상표 · 구역 링크 · 검색 · 테마 · 시작하기)·왼쪽 탐색·서랍·검색 대화상자 ── */
  function sectionLinks() {
    return SECTIONS.map(sec => {
      const on = SECTION && SECTION.id === sec.id;
      const cur = on ? ` aria-current="${sec.href === file ? "page" : "true"}"` : "";
      return `<a class="cherrie-top-nav__link" href="${esc(sec.external ? sec.href : href(sec.href))}"${cur}>${esc(sec.label)}</a>`;
    }).join("");
  }
  /* 서랍 안 구역 링크: 사이드바 항목 모양. 지금 구역은 흰 알약이다 */
  const SECTION_ICON = { docs: "file-text", components: "squares-four", templates: "sidebar-simple", themes: "swatches", playground: "play", samples: "stack" };
  function sectionItems() {
    return `<div class="cherrie-sidebar__group"><p class="cherrie-sidebar__group-title">구역</p><ul class="cherrie-sidebar__list">${SECTIONS.map(sec => {
      const on = SECTION && SECTION.id === sec.id;
      return `<li><a class="cherrie-sidebar__item" href="${esc(sec.external ? sec.href : href(sec.href))}"${on ? ' aria-current="page"' : ""}>${icon(SECTION_ICON[sec.id] || "file-text")}<span class="cherrie-sidebar__label">${esc(sec.label)}</span></a></li>`;
    }).join("")}</ul></div>`;
  }
  /* 상표: Cherrie 상징(docs/brand/mark.svg 와 같은 도형) + 이름. 잎은 currentColor 라 상표 글자색(--cherrie-text)을 따라 어두운 테마에서 밝아지고,
     열매 둘은 체리색(#C7304F·#E64885)으로 고정한다 — 상징의 색은 테마로 바꾸지 않는다(docs/brand/README.md).
     링크 이름은 글자 「Cherrie UI」 하나다. 상징은 aria-hidden 이라 읽지 않는다 */
  /* 판 표기: 공개 사이트에 올릴 사본에서만 배포 작업(scripts/versioning.py stamp)이 이 값을 「v0.1.12」 같은 태그로 바꾼다.
     저장소에 커밋된 값은 자리표시라 로컬 사본(file://)에서는 판 표기를 그리지 않는다. 마크업은 versioning.py 의 version_link 와 같다 */
  const SITE_VERSION = "__CHERRIE_VERSION__";
  /* 저장소 주소는 data.js 의 repo(build.py ← scripts/versioning.py 의 REPO)에서만 읽는다 */
  const REPO_URL = ((window.SystemData || {}).repo || {}).url || "";
  const versionLink = () => /^v\d+\.\d+\.\d+$/.test(SITE_VERSION)
    ? `<a class="cherrie-btn cherrie-btn--text cherrie-btn--sm app-top-version" href="${REPO_URL}/releases/tag/${SITE_VERSION}" aria-label="${SITE_VERSION} 릴리스 노트">${SITE_VERSION}</a>` : "";
  const BRAND_MARK = '<svg class="app-brand__mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M14.5 24.5H23a0 0 0 0 1 0 0V33.0a6.5 6.5 0 0 1 -6.5 6.5H14.5a6.5 6.5 0 0 1 -6.5 -6.5V31.0a6.5 6.5 0 0 1 6.5 -6.5Z" fill="#C7304F"/><path d="M25 24.5H33.5a6.5 6.5 0 0 1 6.5 6.5V33.0a6.5 6.5 0 0 1 -6.5 6.5H31.5a6.5 6.5 0 0 1 -6.5 -6.5V24.5a0 0 0 0 1 0 0Z" fill="#E64885"/><path d="M31.5 8.5H40a0 0 0 0 1 0 0V16.0a6.5 6.5 0 0 1 -6.5 6.5H25a0 0 0 0 1 0 0V15.0a6.5 6.5 0 0 1 6.5 -6.5Z" fill="currentColor"/></svg>';
  function renderShell(shell) {
    const main = shell.querySelector(":scope > .cherrie-page");
    if (!main) return;
    /* 테마 단추는 600px 미만에서 막대의 맨 끝 단추라 말풍선을 오른쪽 끝에 맞춘다(data-align="end") */
    const tip = (id, text, end) => `<span class="cherrie-tooltip" data-side="bottom"${end ? ' data-align="end"' : ""} id="${id}" role="tooltip">${text}</span>`;
    /* 단축키 글자는 운영체제를 따른다(맥 ⌘K, 그 밖 Ctrl+K). 팔레트는 둘 다 받는다 */
    const mod = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent) ? "⌘" : "Ctrl";
    const searchBtn = `<span class="cherrie-tooltip-anchor" data-cherrie="tooltip"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon app-top-search" data-cherrie-open="docs-search" aria-haspopup="dialog" aria-label="검색 ${mod === "⌘" ? "⌘K" : "Ctrl+K"}" aria-keyshortcuts="Meta+K Control+K" aria-describedby="tip-search"><i class="cherrie-icon" data-icon="magnifying-glass"></i></button>${tip("tip-search", `검색 <span class="cherrie-kbd-combo"><kbd class="cherrie-kbd cherrie-kbd--sm">${mod}</kbd><kbd class="cherrie-kbd cherrie-kbd--sm">K</kbd></span>`)}</span>`;
    const themeBtn = `<span class="cherrie-tooltip-anchor" data-cherrie="tooltip"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon app-top-theme" data-theme-toggle aria-describedby="tip-theme"><span class="app-top-theme__icon" data-theme-icon="dark"><i class="cherrie-icon" data-icon="moon"></i></span><span class="app-top-theme__icon" data-theme-icon="light" hidden><i class="cherrie-icon" data-icon="sun"></i></span></button>${tip("tip-theme", "어두운 테마", true)}</span>`;
    /* 원본 저장소. 새 탭으로 열지 않는다(문서 사이트 안 다른 링크와 같게) */
    const repoBtn = `<span class="cherrie-tooltip-anchor" data-cherrie="tooltip"><a class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon app-top-repo" href="${REPO_URL}" aria-label="GitHub 저장소" aria-describedby="tip-repo"><i class="cherrie-icon" data-icon="github-logo"></i></a>${tip("tip-repo", "GitHub 저장소", true)}</span>`;
    const start = `<a class="cherrie-btn cherrie-btn--primary cherrie-btn--pill app-top-start" href="${esc(href("getting-started.html"))}"${currentKey === "getting-started" ? ' aria-current="page"' : ""}>시작하기</a>`;
    const top = document.createElement("header");
    top.className = "cherrie-top-nav cherrie-top-nav--full cherrie-top-nav--center";
    top.setAttribute("data-cherrie", "top-nav");
    top.innerHTML = `<div class="cherrie-top-nav__inner"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle" data-cherrie-open="site-menu" aria-label="메뉴 열기" aria-haspopup="dialog"><i class="cherrie-icon" data-icon="list"></i></button><a class="cherrie-top-nav__brand app-brand" href="${esc(href("index.html"))}">${BRAND_MARK}Cherrie UI</a><nav class="cherrie-top-nav__links" aria-label="구역">${sectionLinks()}</nav><div class="cherrie-top-nav__actions">${versionLink()}${searchBtn}${themeBtn}${repoBtn}${start}</div></div>`;
    /* 쪽 HTML 의 정적 겉 틀 뼈대(build.py 의 shell.py, data-shell-static)는 같은 자리의 진짜 틀로 바꾼다 — 첫 그리기와 같은 자리다 */
    const staticTop = shell.previousElementSibling && shell.previousElementSibling.matches(".cherrie-top-nav[data-shell-static]") ? shell.previousElementSibling : null;
    if (staticTop) staticTop.replaceWith(top); else shell.parentNode.insertBefore(top, shell);
    shell.querySelectorAll(":scope > [data-shell-static]").forEach(el => { el.remove(); });
    if (HAS_SIDE) {
      const side = document.createElement("nav");
      side.className = "cherrie-page-shell__nav";
      side.setAttribute("aria-label", `${SECTION.label} 탐색`);
      side.innerHTML = `<div class="cherrie-sidebar" data-cherrie="sidebar">${tree("s", SIDE_GROUPS, SIDE_GROUPS.length === 1)}</div>`;
      shell.insertBefore(side, main);
    }
    const drawer = document.createElement("dialog");
    drawer.className = "cherrie-overlay cherrie-overlay--drawer cherrie-app-shell__drawer";
    drawer.id = "site-menu";
    drawer.setAttribute("data-cherrie", "drawer");
    drawer.setAttribute("aria-labelledby", "site-menu-title");
    drawer.innerHTML = `<section class="cherrie-drawer cherrie-drawer--left" data-cherrie-part="panel"><div class="cherrie-drawer__head"><h2 class="cherrie-drawer__title" id="site-menu-title">Cherrie UI</h2><button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button></div><div class="cherrie-drawer__body" data-cherrie-part="body"><nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="전체 메뉴">${sectionItems()}${HAS_SIDE ? tree("m", SIDE_GROUPS) : ""}<div data-filter-room aria-hidden="true"></div></nav></div></section>`;
    document.body.appendChild(drawer);
    /* 서랍은 막대가 접히는 폭(1023px 이하)에서만 쓴다. 연 채 창을 넓히면 구역 링크·왼쪽 탐색이 다시 보이므로 서랍을 닫는다.
       서랍이 body 에 있어 앱 틀의 넓은 화면 숨김 규칙이 걸리지 않고, CSS 로 숨기기만 하면 열린 <dialog> 가 쪽을 계속 막는다 */
    if (window.matchMedia) {
      const wide = matchMedia("(min-width: 1024px)");
      const shut = () => { if (!wide.matches || !drawer.open) return; if (window.Cherrie && Cherrie.get(drawer)) Cherrie.get(drawer).close(); else drawer.close(); };
      if (wide.addEventListener) wide.addEventListener("change", shut); else if (wide.addListener) wide.addListener(shut);
    }
    const palette = document.createElement("dialog");
    palette.className = "cherrie-command-palette";
    palette.id = "docs-search";
    palette.setAttribute("data-cherrie", "command-palette");
    palette.setAttribute("aria-label", "문서 검색");
    palette.setAttribute("data-empty-title", "「{q}」에 맞는 결과가 없다");
    palette.setAttribute("data-empty-text", "검색어를 바꾼다.");
    palette.innerHTML = `<div class="cherrie-command-palette__panel" data-cherrie-part="panel"><div class="cherrie-command-palette__search"><i class="cherrie-icon" data-icon="magnifying-glass"></i><span class="cherrie-command-palette__crumb" data-cherrie-part="crumb" hidden></span><input class="cherrie-command-palette__input" type="text" placeholder="부품·토큰·클래스·쪽 검색" aria-label="부품·토큰·클래스·쪽 검색"></div><div class="cherrie-command-palette__list" data-cherrie-part="list"></div><div class="cherrie-command-palette__empty cherrie-empty" data-cherrie-part="empty" hidden><div class="cherrie-command-palette__empty-actions cherrie-empty__actions"><button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-search-clear>검색어 지우기</button><a class="cherrie-btn cherrie-btn--text cherrie-btn--sm" href="${esc(href("components.html"))}">컴포넌트 목록</a></div></div><div class="cherrie-command-palette__foot"><span><kbd class="cherrie-kbd">↑</kbd><kbd class="cherrie-kbd">↓</kbd> 이동</span><span><kbd class="cherrie-kbd">↵</kbd> 열기</span><span><kbd class="cherrie-kbd">esc</kbd> 닫기</span></div></div>`;
    document.body.appendChild(palette);
    syncThemeButton();
  }

  /* 쪽 틀의 옆 칸(목차). 읽는 쪽 틀(read)에만 둔다. 격자뿐인 목록 쪽(content)은 목차가 없다 */
  function renderFrame() {
    const page = document.querySelector('[data-shell="frame"] > .cherrie-page');
    if (!page || page.getAttribute("data-frame") !== "read") return;
    const aside = document.createElement("aside");
    aside.className = "cherrie-page__aside";
    aside.setAttribute("aria-label", "이 쪽 목차");
    /* 정적 목차 뼈대가 있던 쪽은 본문을 그릴 때까지 옆 칸을 보인 채 둔다(본문 칸 폭이 그리기 전과 같다). 없으면 목차를 만들 때까지 숨긴다 */
    const staticAside = page.querySelector(":scope > .cherrie-page__aside[data-shell-static]");
    aside.hidden = !staticAside;
    if (staticAside) staticAside.remove();
    aside.innerHTML = '<nav class="cherrie-toc cherrie-toc--sticky" id="page-toc" data-cherrie="toc" aria-label="이 쪽 목차"><p class="cherrie-toc__title">이 쪽 목차</p><ol class="cherrie-toc__list"></ol></nav>';
    page.appendChild(aside);
  }

  /* render 가 본문 맨 앞에 그린 쪽 머리를 쪽 틀의 첫 자식으로 옮기고, 본문 끝에 이전·다음을 붙인다.
     다시 그릴 때(다시 시도) 옮겨 둔 옛 쪽 머리는 지운다 */
  function placeHead(view) {
    const page = view.closest(".cherrie-page");
    if (!page) return;
    page.querySelectorAll(":scope > .cherrie-page-header").forEach(h => { h.remove(); });
    const head = view.querySelector(":scope > .cherrie-page-header");
    if (head) page.insertBefore(head, page.firstChild);
    if (head) placeAgentLink(head);
    const pager = pagerHtml();
    if (pager) view.insertAdjacentHTML("beforeend", `<nav class="app-pager" aria-label="이전·다음 쪽">${pager}</nav>`);
  }

  /* 쪽 머리 메타 줄 끝의 「에이전트용 문서」 링크. 주소는 <head> 의 짝 문서 링크(rel="alternate" type="text/markdown",
     build.py 의 agents.py 가 쪽마다 쓴다) 가운데 지금 주소에 맞는 것이다. component.html · samples.html 은 이름마다 한 줄이고
     data-agent-for 가 ?name= · ?site= 값이다. 상세 쪽에서 맞는 이름이 없으면(없는 컴포넌트) 링크를 두지 않는다 */
  function agentHref() {
    const links = Array.from(document.querySelectorAll('link[rel="alternate"][type="text/markdown"]'));
    const q = new URLSearchParams(location.search);
    const want = q.get("name") || q.get("site");
    const hit = want ? links.find(l => l.getAttribute("data-agent-for") === want) : null;
    if (document.body.getAttribute("data-page") === "component" && (!hit || q.get("scenario") === "empty")) return "";
    const pick = hit || links.find(l => !l.hasAttribute("data-agent-for"));
    return pick ? pick.getAttribute("href") : "";
  }
  function placeAgentLink(head) {
    head.querySelectorAll(".app-agent-line, .app-agent-link").forEach(a => { a.remove(); });
    const href = agentHref();
    if (!href) return;
    const link = `<a class="cherrie-link app-agent-link" href="${esc(href)}" type="text/markdown">에이전트용 문서</a>`;
    /* 링크만 늘어선 메타 줄(상세 쪽 「README.md 원문 · 미리보기만 따로 열기」)이면 그 끝에 붙인다. 글로 된 메타 줄(원천 설명 · 점으로 가른 사실)
       끝에 붙이면 그 글의 일부로 읽히므로 아래에 한 줄을 따로 둔다 */
    const meta = head.querySelector(":scope > .cherrie-page-header__meta.app-doc-meta");
    if (meta) meta.insertAdjacentHTML("beforeend", link);
    else head.insertAdjacentHTML("beforeend", `<p class="cherrie-page-header__meta app-agent-line">${link}</p>`);
  }

  /* 쪽 끝 이전·다음: 묶음 이름(왼쪽 탐색의 묶음, 컴포넌트는 그 분류까지)을 위에 적는다 */
  function pagerHtml() {
    const i = ORDER.findIndex(o => o.key === currentKey);
    if (i < 0) return "";
    const prev = ORDER[i - 1], next = ORDER[i + 1];
    function card(o, dir) {
      if (!o) return '<span aria-hidden="true"></span>';
      const word = dir === "prev" ? "이전" : "다음";
      const where = o.group ? `${o.group} · ${o.label}` : o.label;
      return `<a class="cherrie-card cherrie-card--interactive app-pager__link app-pager__link--${dir}" href="${esc(o.href)}" aria-label="${word}: ${esc(where)}"><span class="cherrie-card__meta">${word}${o.group ? ` · ${esc(o.group)}` : ""}</span><span class="cherrie-card__title app-pager__title">${dir === "prev" ? '<i class="cherrie-icon" data-icon="caret-left"></i>' : ""}<span>${esc(o.label)}</span>${dir === "next" ? '<i class="cherrie-icon" data-icon="caret-right"></i>' : ""}</span></a>`;
    }
    return card(prev, "prev") + card(next, "next");
  }

  /* 왼쪽 탐색: 지금 항목이 보이게 탐색 상자만 스크롤한다(창은 움직이지 않는다) */
  function revealCurrent() {
    const side = document.querySelector(".cherrie-page-shell__nav");
    const item = side && side.querySelector('[aria-current="page"]');
    if (!item) return;
    const s = side.getBoundingClientRect(), r = item.getBoundingClientRect();
    if (r.top < s.top || r.bottom > s.bottom) side.scrollTop += r.top - s.top - s.height / 3;
  }

  /* ── ⌘K 검색: 빈 검색어면 쪽 목록, 글자를 치면 쪽·컴포넌트·토큰·클래스에서 찾는다 ── */
  const GROUPS = ["쪽", "샘플", "컴포넌트", "템플릿", "토큰", "클래스"];
  const LIMIT = { "쪽": 20, "샘플": 20, "컴포넌트": 20, "템플릿": 20, "토큰": 30, "클래스": 30 };
  const targets = {};
  function pageItems() {
    return ORDER.filter(o => o.key.indexOf("component:") !== 0 && o.key.indexOf("sample:") !== 0).map(o => ({ id: `p:${o.key}`, group: "쪽", name: o.label, hint: o.group, icon: "file-text", href: o.href }));
  }
  /* 검색 결과 보조 글은 글자 그대로 그린다(팔레트가 textContent 로 넣는다). README 에서 온 `코드` 표시는 백틱을 벗긴다 */
  const plain = t => String(t || "").replace(/`([^`]*)`/g, "$1");
  function allItems() {
    if (!D || !D.search) return pageItems();
    const s = D.search;
    return pageItems()
      .concat(SAMPLES.map(x => ({ id: `s:${x.dir}`, group: "샘플", name: x.name, hint: `${x.kind} · ${x.desc}`, icon: x.icon, href: sampleHref(x.dir) })))
      .concat(s.components.map(c => ({ id: `c:${c.name}`, group: "컴포넌트", name: c.name, hint: plain(`${c.group} · ${c.hint}`), icon: "squares-four", href: componentHref(c.name) })))
      .concat((s.templates || []).map(t => ({ id: `tp:${t.name}`, group: "템플릿", name: t.label || t.name, hint: plain(`${t.category} · ${t.hint}`), icon: "sidebar-simple", href: componentHref(t.name) })))
      .concat(s.tokens.map(t => ({ id: `t:${t.name}`, group: "토큰", name: t.name, hint: plain(`${t.kind}${t.hint ? ` · ${t.hint}` : ""}`), icon: "palette", href: href(t.href) })))
      .concat(s.classes.map(c => ({ id: `k:${c.name}`, group: "클래스", name: c.name, hint: c.component, icon: "link-simple", href: componentHref(c.component) })));
  }
  function setupSearch() {
    const dlg = document.getElementById("docs-search");
    if (!dlg || !window.Cherrie || !Cherrie.get) return;
    const palette = Cherrie.get(dlg);
    if (!palette) return;
    const input = dlg.querySelector(".cherrie-command-palette__input");
    const ALL = allItems();
    ALL.forEach(it => { targets[it.id] = it.href; });
    const PAGES = ALL.filter(it => it.group === "쪽");
    /* 이름이 검색어와 같거나 검색어로 시작하는 것을 앞에, 묶음마다 LIMIT 개까지만 그린다 */
    function subset(q) {
      q = q.trim().toLowerCase();
      if (!q) return PAGES;
      const by = {};
      ALL.forEach(it => {
        const name = it.name.toLowerCase();
        const at = name.indexOf(q);
        if (at < 0 && !(it.hint && it.hint.toLowerCase().indexOf(q) >= 0)) return;
        (by[it.group] = by[it.group] || []).push({ it, rank: name === q ? 0 : at === 0 ? 1 : at > 0 ? 2 : 3 });
      });
      return GROUPS.reduce((a, g) => a.concat((by[g] || []).sort((x, y) => x.rank - y.rank || x.it.name.length - y.it.name.length).slice(0, LIMIT[g]).map(x => x.it)), []);
    }
    palette.setItems(PAGES);
    /* 팔레트가 입력을 그리기 전에(캡처 단계) 항목을 검색어에 맞는 부분으로 바꿔 둔다 */
    dlg.addEventListener("input", e => { if (e.target === input) palette.setItems(subset(input.value)); }, true);
    dlg.addEventListener("cherrie-command-palette:open", () => { palette.setItems(subset(input.value)); });
    dlg.addEventListener("cherrie-command-palette:run", e => { const h = targets[e.detail.id]; if (h) location.href = h; });
    /* 쪽 안 iframe(미리보기 문서)에서 넘어오는 ⌘K(armatura:shortcut 메시지)는 CommandPalette 가 받는다(배포 묶음) */
    /* 주소의 ?search=<검색어> 로 열린 채 시작한다(점검·캡처용 상태) */
    if (params.has("search")) {
      palette.open();
      input.value = params.get("search");
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
    dlg.addEventListener("click", e => {
      if (!e.target.closest("[data-search-clear]")) return;
      input.value = "";
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.focus();
    });
  }

  /* ── 목차: 본문 제목으로 다시 만든다. 셋 미만이면 옆 칸을 숨긴다 ── */
  let jumped = false;
  function refreshToc() {
    const toc = document.getElementById("page-toc");
    const view = document.getElementById("view");
    const tocApi = toc && window.Cherrie && Cherrie.get ? Cherrie.get(toc) : null;
    if (tocApi && view) {
      /* 기본은 h2 절만. 하위 절까지 넣으려면 쪽의 body 에 data-toc-levels="3" 을 단다 */
      const deep = document.body.getAttribute("data-toc-levels") === "3";
      const n = tocApi.fromHeadings(view.id, deep ? "h2[id], h3[id]" : "h2[id]");
      toc.parentNode.hidden = n < 3;
      tocApi.refresh();
    }
    /* 주소의 #절로 왔으면 본문이 그려진 뒤 한 번 그 절로 간다 */
    if (location.hash && !jumped) {
      let el = null;
      try { el = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { /* 잘못된 # */ }
      if (el) { jumped = true; el.scrollIntoView(); }
    }
  }

  /* 틀은 이 파일이 실행될 때 바로 그린다(bundle.js 보다 먼저) */
  const shell = document.querySelector('[data-shell="frame"]');
  if (shell) { renderShell(shell); renderFrame(); }

  function setTheme(t) {
    applyTheme(t);
    try { localStorage.setItem("armatura-docs-theme", themeChoice); } catch (err) { /* 저장 못 해도 이 쪽에서는 바뀐다 */ }
    syncThemeButton();
    document.dispatchEvent(new CustomEvent("docs:theme", { detail: { theme: themeChoice } }));
  }
  document.addEventListener("click", e => {
    const btn = e.target.closest && e.target.closest("[data-theme-toggle]");
    if (btn) setTheme(theme() === "dark" ? "light" : "dark");
  });
  /* 자동일 때 운영체제 테마가 바뀌면 단추 아이콘을 맞추고, 미리보기도 다시 열도록 같은 알림을 보낸다 */
  if (darkMq) darkMq.addEventListener("change", () => {
    if (themeChoice !== "system") return;
    syncThemeButton();
    document.dispatchEvent(new CustomEvent("docs:theme", { detail: { theme: themeChoice } }));
  });

  /* ── 왼쪽 탐색의 컴포넌트 거르기 칸 ──
     글자를 치면 분류 묶음마다 이름에 그 글자가 든 컴포넌트만 남기고, 남은 묶음은 펼치고 빈 묶음은 숨긴다. 묶음 옆 건수는 남은 수다.
     ↓ 는 첫 결과로, Enter 는 첫 결과를 연다. 결과 안에서 ↑·↓ 로 옮기고 첫 결과에서 ↑ 는 칸으로 돌아온다. Esc 는 글자를 지운다.
     글자를 지우면 처음 상태(지금 쪽이 든 묶음만 펼침)로 돌아간다 */
  function setupSideFilter() {
    document.querySelectorAll("[data-comp-filter-box]").forEach(box => {
      const input = box.querySelector("[data-comp-filter]");
      const empty = box.querySelector("[data-comp-filter-empty]");
      const status = box.querySelector("[data-comp-filter-status]");
      const list = box.nextElementSibling;
      const cats = [...list.querySelectorAll(":scope > li")].filter(li => li.querySelector(".cherrie-sidebar__sub"));
      const saved = cats.map(li => {
        const btn = li.querySelector(":scope > .cherrie-sidebar__item"), sub = li.querySelector(".cherrie-sidebar__sub"), count = li.querySelector(".cherrie-sidebar__count");
        return { li, btn, sub, count, open: btn.getAttribute("aria-expanded"), countText: count ? count.textContent : "" };
      });
      let active = false;
      const visibleLinks = () => [...list.querySelectorAll(".cherrie-sidebar__sub:not([hidden]) > li:not([hidden]) > .cherrie-sidebar__sublink")];
      function restore() {
        saved.forEach(o => {
          o.li.hidden = false;
          o.btn.setAttribute("aria-expanded", o.open);
          o.sub.hidden = o.open !== "true";
          o.sub.querySelectorAll(":scope > li").forEach(li => { li.hidden = false; });
          if (o.count) o.count.textContent = o.countText;
        });
        empty.hidden = true;
        status.textContent = "";
        active = false;
      }
      function apply() {
        const q = input.value.trim().toLowerCase();
        if (!q) { restore(); return; }
        /* 처음 거를 때 지금 펼침 상태를 다시 적어 둔다(사람이 묶음을 열고 닫았을 수 있다) */
        if (!active) saved.forEach(o => { o.open = o.btn.getAttribute("aria-expanded"); });
        active = true;
        let total = 0;
        saved.forEach(o => {
          let n = 0;
          o.sub.querySelectorAll(":scope > li").forEach(li => {
            const hit = li.textContent.trim().toLowerCase().indexOf(q) >= 0;
            li.hidden = !hit;
            if (hit) n++;
          });
          total += n;
          o.li.hidden = n === 0;
          o.btn.setAttribute("aria-expanded", n ? "true" : "false");
          o.sub.hidden = n === 0;
          if (o.count) o.count.textContent = String(n);
        });
        empty.hidden = total > 0;
        empty.textContent = total ? "" : `「${input.value.trim()}」에 맞는 컴포넌트가 없다.`;
        status.textContent = total ? `컴포넌트 ${total}개` : empty.textContent;
      }
      /* 휴대폰 메뉴(서랍) 안에서는 칸이 구역 링크 아래, 목록 중간쯤에 있다. 칸에 들어가거나 글자를 치면 서랍 본문을 굴려 칸을 맨 위에 둔다.
         결과는 칸 바로 아래에 붙으므로 첫 결과도 함께 보이고, 가상 키보드가 아래를 가려도 칸이 남는다.
         칸 아래 내용이 서랍 높이보다 짧아 굴릴 거리가 모자라면, 서랍 목록 끝의 빈 자리(room)를 모자란 만큼 늘린다 */
      const scroller = box.closest(".cherrie-drawer__body");
      const room = scroller && scroller.querySelector("[data-filter-room]");
      function pinTop() {
        if (!scroller) return;
        const top = scroller.scrollTop + box.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
        /* 포커스 윤곽이 서랍 머리에 잘리지 않게 한 칸(8px) 띄운다 */
        const want = Math.max(0, top - 8);
        if (room) {
          const short = want - (scroller.scrollHeight - room.offsetHeight - scroller.clientHeight);
          room.style.blockSize = short > 0 ? `${short}px` : "";
        }
        scroller.scrollTop = want;
      }
      input.addEventListener("focus", pinTop);
      input.addEventListener("input", () => { apply(); pinTop(); });
      input.addEventListener("keydown", e => {
        /* 한글 입력기의 조합 중 키(조합을 끝내는 Enter 등)는 거르기 칸 단축키로 받지 않는다 */
        if (e.isComposing || e.keyCode === 229) return;
        const links = visibleLinks();
        if (e.key === "ArrowDown" && active && links.length) { e.preventDefault(); links[0].focus(); }
        else if (e.key === "Enter" && active && links.length) { e.preventDefault(); location.href = links[0].href; }
        else if (e.key === "Escape" && input.value) { e.preventDefault(); e.stopPropagation(); input.value = ""; restore(); }
      });
      list.addEventListener("keydown", e => {
        if (!active || (e.key !== "ArrowDown" && e.key !== "ArrowUp")) return;
        const links = visibleLinks();
        const i = links.indexOf(document.activeElement);
        if (i < 0) return;
        e.preventDefault();
        if (e.key === "ArrowDown") (links[i + 1] || links[i]).focus();
        else if (i === 0) input.focus();
        else links[i - 1].focus();
      });
    });
  }

  function whenReady(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn); else fn();
  }
  whenReady(() => { setupSearch(); setupSideFilter(); revealCurrent(); });

  /* data.js 는 스크립트 태그로 이미 들어와 있다. 실제 제품의 요청처럼 잠깐 기다렸다 돌려준다. */
  function load() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (scenario === "error") return reject(new Error("assets/data.js 를 읽지 못했다."));
        if (!window.SystemData) return reject(new Error("assets/data.js 가 없다."));
        resolve(forScenario(window.SystemData));
      }, 300);
    });
  }

  /* 뼈대(불러오는 중) → 데이터 → render → 목차. 실패하면 오류 상자와 다시 시도 단추. */
  function boot(render) {
    function start() {
      const slot = document.getElementById("view");
      const loading = slot.innerHTML;
      function attempt() {
        slot.setAttribute("aria-busy", "true");
        slot.innerHTML = loading;
        load().then(data => {
          slot.removeAttribute("aria-busy");
          render(data, slot);
          placeHead(slot);
          refreshToc();
        }, err => {
          slot.removeAttribute("aria-busy");
          const page = slot.closest(".cherrie-page");
          if (page) page.querySelectorAll(":scope > .cherrie-page-header[data-shell-static]").forEach(h => { h.remove(); });
          slot.innerHTML = emptyState({ tone: "danger", icon: "warning-circle", title: "디자인 시스템 값을 불러오지 못했다",
            text: `${err.message} 이 쪽과 같은 폴더에 assets/ 폴더가 함께 있는지 본다.`,
            action: '<button type="button" class="cherrie-btn cherrie-btn--secondary" data-retry>다시 시도</button>' });
          slot.querySelector("[data-retry]").addEventListener("click", attempt);
          refreshToc();
        });
      }
      attempt();
    }
    whenReady(start);
  }

  function byName(list) {
    const m = {};
    list.forEach(t => { m[t.name] = t; });
    return m;
  }

  /* 컴포넌트가 샘플 사이트에서 쓰인 곳을 한 줄로 */
  function usageLine(c) {
    if (c.usedIn === null) return "셀 수 있는 클래스·행동이 없다";
    if (!c.usedIn.length) return "아직 샘플에서 쓰지 않음";
    const pages = c.usedIn.reduce((n, s) => n + s.pages.length, 0);
    return `샘플 사이트 ${c.usedIn.length}곳 · ${pages}쪽에서 씀`;
  }

  /* 컴포넌트 썸네일(components/Catalog/thumbs). 지금 보이는 테마의 판을 쓰고, 테마가 바뀌면 같은 자리의 그림을 바꾼다 */
  const THUMBS = "../../../components/Catalog/thumbs/";
  function thumb(c) {
    if (!c.thumb) return '<span class="cherrie-aspect__placeholder"><i class="cherrie-icon" data-icon="image"></i><span>미리보기 그림이 없다</span></span>';
    return `<img src="${THUMBS}${esc(c.name)}-${theme()}.jpg" data-thumb="${esc(c.name)}" alt="" loading="lazy" width="440" height="275">`;
  }
  /* 템플릿 썸네일: 미리 찍은 880×550 그림(tools/capture/thumbs.mjs 의 템플릿 판, 1200px 화면 위쪽). 격자의 그림이 처음 화면부터 보이도록
     늦게 불러오지 않는다(loading="eager") — 내려 보다가 회색 빈 칸이 남지 않게 한다 */
  function templateThumb(t) {
    if (!t.thumb) return '<span class="cherrie-aspect__placeholder"><i class="cherrie-icon" data-icon="image"></i><span>미리보기 그림이 없다</span></span>';
    return `<img src="${THUMBS}${esc(t.name)}-${theme()}.jpg" data-thumb="${esc(t.name)}" alt="" loading="eager" decoding="async" width="880" height="550">`;
  }
  /* 샘플 사이트 썸네일: tools/capture/sample-thumbs.mjs 가 찍은 880×550 그림(사이트 첫 화면 1200×750). 템플릿 썸네일처럼 늦게 불러오지 않는다 */
  const SAMPLE_THUMBS = "assets/sample-thumbs/";
  /* 카드는 880×550, 설명 화면(large)은 2400×1500 그림을 쓴다 — 설명 화면 그림 틀(본문 칸 끝까지, 최대 1200px)에 카드 그림을 늘려 쓰면 흐리다 */
  function sampleThumb(x, large) {
    if (!x.thumb) return '<span class="cherrie-aspect__placeholder"><i class="cherrie-icon" data-icon="image"></i><span>미리보기 그림이 없다</span></span>';
    const suffix = large ? "-large" : "", size = large ? 'width="2400" height="1500"' : 'width="880" height="550"';
    return `<img src="${SAMPLE_THUMBS}${esc(x.dir)}-${theme()}${suffix}.jpg" data-sample-thumb="${esc(x.dir)}" data-sample-suffix="${suffix}" alt="" loading="eager" decoding="async" ${size}>`;
  }
  document.addEventListener("docs:theme", () => {
    document.querySelectorAll("img[data-thumb]").forEach(img => { img.src = `${THUMBS}${img.getAttribute("data-thumb")}-${theme()}.jpg`; });
    document.querySelectorAll("img[data-sample-thumb]").forEach(img => { img.src = `${SAMPLE_THUMBS}${img.getAttribute("data-sample-thumb")}-${theme()}${img.getAttribute("data-sample-suffix") || ""}.jpg`; });
  });

  window.SystemApp = {
    theme, usageLine, thumb, templateThumb, sampleThumb, countWord, scenario, params, esc, inline, meta, dotList, code, emptyState, boot, byName,
    /* 배포 때 찍힌 판(v0.1.N). 로컬 사본은 자리표시 그대로라 묶음 주소 대신 전체 압축판 주소를 보인다(parts-url.js) */
    version: SITE_VERSION, partsCode,
    setTheme,
    frame: { refresh: refreshToc, order: () => ORDER.slice(), href, componentHref, sampleHref, section: () => SECTION }
  };
})();
