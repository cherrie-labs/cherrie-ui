/* 놀이터 쪽(playground.html): 왼쪽 HTML 편집 칸, 오른쪽 미리보기(iframe srcdoc, sandbox).
   편집 칸은 HTML 문서 한 벌을 통째로 담는다. 미리보기·내려받기·공유 주소가 모두 이 글에서 나온다.
   - 편집 칸: textarea 를 코드 블록(CodeBlock 의 cherrie-code-block 면·문법 색) 위에 겹친다. 글자는 textarea 가 받고, 색은 밑의 pre 가 그린다.
     highlight.js 가 없으면(바깥 주소가 막힌 곳) 색 없이 글자만 그린다.
   - 미리보기: 편집 칸 글을 srcdoc 로 넣는다. srcdoc 문서의 기준 주소는 이 쪽이라 ../../../tokens.css 같은 상대 주소가 그대로 맞는다.
     iframe 은 sandbox(allow-same-origin 없음)라 미리보기 문서의 출처는 불투명하다. 공유 주소로 받은 코드의 스크립트가 이 쪽 문서·저장소에 닿지 못한다.
     출처가 불투명하면 이 쪽을 file:// 로 열었을 때 미리보기가 <link>·<script src>·<img src> 로 저장소 파일을 부르지 못한다
     (「Not allowed to load local resource」). 그래서 미리보기를 그릴 때만, 그 파일의 글이 window.PlaygroundAssets(build.py 가 만든
     assets/playground-assets.js)에 있으면 그 줄을 <style>·<script>·data: 주소로 바꿔 넣는다. 편집 칸 글(내려받기·공유 주소)은 <link> 그대로다.
     http 로 열어도 같은 길로 그려, 캡처·시험이 사용자가 파일로 연 미리보기와 같은 문서를 본다.
     srcdoc 문서는 주소가 about:srcdoc 라 history.replaceState 가 SecurityError 를 던진다. 미리보기에만 그 오류를 삼키는 짧은 스크립트를 <head> 맨 앞에 끼운다(코드에는 쓰지 않는다).
     테마(밝음·어두움)는 미리보기 <html> 에만 data-theme 을 건다(코드에 쓰지 않는다).
     폭은 1280·390(무대가 640px 보다 좁으면 390 으로 연다). 무대가 그 폭보다 좁으면 iframe 은 그 폭 그대로 두고 transform: scale 로 줄여 보인다(컨테이너 쿼리·@media 가 고른 폭으로 걸린다).
   - 코드를 바꾸는 조작: 밀도(<html data-density>)와 견본 테마(themes/<id>.css <link>)는 편집 칸 글을 고친다. 내려받은 파일에도 남는다.
   - 불러오기: 템플릿(components/Template* 전부)과 부품 예시(상세 쪽 「변형과 상태」의 예시 묶음 전부). 목록은 build.py(playground.py)가 만든 window.PlaygroundData 다.
     주소의 ?template=<이름> 또는 ?component=<부품>&example=<묶음 이름> 으로 열면 그것을 불러온다(컴포넌트 상세의 「놀이터에서 열기」).
   - 공유: 고칠 때마다 주소의 #c= 에 {코드, 테마, 폭}을 deflate-raw(CompressionStream)로 줄여 base64url 로 담는다. 「주소 복사」가 그 주소를 복사한다.
     다시 열면 #c= 를 먼저 읽는다. CompressionStream 이 없거나 deflate-raw 를 못 하면 #t= 에 줄이지 않은 글을 담는다.
     주소를 읽지 못하면(잘린 주소) 경고 토스트를 띄운다. 복사한 주소가 8,000자를 넘으면 내려받기를 권하는 토스트를 띄운다.
   - 내려받기: 편집 칸 글에서 상대 주소(src·href)를 이 쪽 기준 절대 주소로 바꾼 HTML 파일. 같은 곳에서 열면 그대로 보인다.
   쓰는 부품: PageHeader, Button, SegmentedControl, Select, CodeBlock(면·문법 색), Toast, CopyButton. */
SystemApp.boot((data, view) => {
  const S = SystemApp, esc = S.esc, code = S.code;
  const P = window.PlaygroundData || { assets: {}, themes: [], templates: [], examples: [] };
  const params = S.params;

  /* ── 코드 꼴 ── */
  const FONTS = '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">\n'
    + '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">';
  /* 부품 예시를 감싸는 문서. 본문은 쪽 틀(cherrie-page)이 여백을 준다. 제품 CSS 는 없다 */
  function exampleDoc(e) {
    const body = e.source.split("\n").map(l => (l ? `  ${l}` : l)).join("\n");
    return `<!doctype html>
<html lang="ko" data-density="regular">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e.component} · ${e.title}</title>
${FONTS}
<link rel="stylesheet" href="${P.assets.tokens}">
<link rel="stylesheet" href="${P.assets.bundleCss}">
<script src="${P.assets.bundleJs}"></script>
</head>
<body class="cherrie-root">
<main class="cherrie-page">
${body}
</main>
</body>
</html>
`;
  }

  /* 불러올 것: 템플릿 → 부품 예시(부품 이름 차례) */
  const sources = [];
  P.templates.forEach(t => sources.push({ id: `template:${t.name}`, kind: "template", label: t.label || t.name, file: t.name, code: () => t.code }));
  P.examples.forEach(e => sources.push({ id: `example:${e.component}:${e.name}`, kind: "example", component: e.component, label: `${e.component} · ${e.title}`,
    file: `${e.component}-${e.name}`, code: () => exampleDoc(e) }));
  const byId = {};
  sources.forEach(s => { byId[s.id] = s; });
  /* 처음 여는 코드: Card 의 첫 예시. 없으면 첫 예시, 그것도 없으면 첫 템플릿 */
  const fallback = sources.find(s => s.kind === "example" && s.component === "Card") || sources.find(s => s.kind === "example") || sources[0] || null;

  const themes = P.themes || [];
  const DENSITY = [{ v: "compact", label: "촘촘" }, { v: "regular", label: "보통" }, { v: "spacious", label: "여유" }];
  /* 넓게(wide)는 1280px 화면이다. 값 이름 wide 는 공유 주소(#c=)에 남은 값과 맞춘다 */
  const WIDTHS = [{ v: "wide", label: "1280", px: 1280 }, { v: "390", label: "390", px: 390 }];
  const SHARE_WARN = 8000;
  const NARROW_STAGE = 640;
  const MODES = [{ v: "light", label: "밝음" }, { v: "dark", label: "어두움" }];

  function segmented(name, label, options, value) {
    return `<div class="cherrie-segmented cherrie-segmented--sm" data-cherrie="segmented" role="radiogroup" aria-label="${esc(label)}" data-pg="${name}"><span class="cherrie-segmented__thumb" data-cherrie-part="thumb" aria-hidden="true"></span>${options.map(o => `<label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="pg-${name}" value="${o.v}"${o.v === value ? " checked" : ""}><span>${o.label}</span></label>`).join("")}</div>`;
  }
  function select(id, label, optionsHtml) {
    return `<div class="cherrie-select-wrap app-pg__select" data-cherrie="select"><select class="cherrie-select cherrie-select--sm" id="${id}" aria-label="${esc(label)}">${optionsHtml}</select><i class="cherrie-icon" data-icon="caret-down"></i></div>`;
  }
  const sourceOptions = (P.templates.length ? `<optgroup label="템플릿 ${P.templates.length}개">${sources.filter(s => s.kind === "template").map(s => `<option value="${esc(s.id)}">${esc(s.label)}</option>`).join("")}</optgroup>` : "")
    + (() => {
      const groups = [];
      sources.filter(s => s.kind === "example").forEach(s => {
        let g = groups.find(x => x.component === s.component);
        if (!g) groups.push(g = { component: s.component, list: [] });
        g.list.push(s);
      });
      return groups.map(g => `<optgroup label="${esc(g.component)} 예시">${g.list.map(s => `<option value="${esc(s.id)}">${esc(s.label)}</option>`).join("")}</optgroup>`).join("");
    })();
  /* 「기본 스타일」도 고른 값이다. 빈 값이면 Select 가 자리표시 글자처럼 옅게 그린다 */
  const NO_THEME = "default";
  const themeOptions = `<option value="${NO_THEME}">기본 스타일</option>${themes.map(t => `<option value="${esc(t.id)}">견본 테마 ${esc(t.name)}</option>`).join("")}`;

  view.innerHTML = `<header class="cherrie-page-header"><div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title">놀이터</h1><div class="cherrie-page-header__actions"><button type="button" class="cherrie-btn cherrie-btn--secondary" id="pg-share"><i class="cherrie-icon" data-icon="link-simple"></i>주소 복사</button><button type="button" class="cherrie-btn cherrie-btn--primary" id="pg-download"><i class="cherrie-icon" data-icon="download-simple"></i>HTML 내려받기</button></div></div>`
    + `<p class="cherrie-page-header__desc">HTML을 고치면 미리보기가 바로 바뀐다. 템플릿이나 부품 예시를 불러와 시작하고, 고친 코드는 주소로 나누거나 HTML 파일로 내려받는다.</p>`
    + `<p class="cherrie-page-header__meta">미리보기는 이 저장소의 ${code("tokens.css")} · ${code("bundle.css")} · ${code("bundle.js")}를 불러온다. ${themes.length ? `밀도와 견본 테마는 코드의 ${code("data-density")}와 ${code("<link>")}를 고치고` : `밀도는 코드의 ${code("data-density")}를 고치고`}, 테마와 폭은 미리보기에만 건다.</p></header>`
    + `<div class="app-pg"><div class="app-pg__split">`
    + `<figure class="app-pg__pane" aria-labelledby="pg-code-title"><figcaption class="app-pg__bar"><h2 class="app-pg__title" id="pg-code-title">HTML</h2><div class="app-pg__controls">${select("pg-source", "불러올 템플릿이나 예시", sourceOptions)}<button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" id="pg-load">불러오기</button></div></figcaption>`
    + `<div class="cherrie-code-block app-pg__editor"><pre aria-hidden="true"><code class="app-pg__paint"></code></pre><textarea class="app-pg__input" id="pg-code" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off" aria-label="HTML 코드" aria-describedby="pg-code-help"></textarea></div>`
    + `<p class="cherrie-sr-only" id="pg-code-help">고치면 미리보기가 바로 바뀐다. Tab 키는 다음 조작으로 옮긴다.</p></figure>`
    + `<figure class="app-pg__pane" aria-labelledby="pg-preview-title"><figcaption class="app-pg__bar"><h2 class="app-pg__title" id="pg-preview-title">미리보기</h2><div class="app-pg__controls">${segmented("mode", "미리보기 테마", MODES, S.theme())}${themes.length ? select("pg-theme", "견본 테마", themeOptions) : ""}${segmented("density", "밀도", DENSITY, "regular")}${segmented("width", "미리보기 폭", WIDTHS, "wide")}<span class="app-pg__scale" id="pg-scale" hidden></span></div></figcaption>`
    + `<div class="app-pg__stage"><div class="app-pg__screen"><iframe class="app-pg__frame" id="pg-frame" title="미리보기" sandbox="allow-scripts allow-modals allow-popups allow-forms allow-downloads" allow="clipboard-write"></iframe></div></div></figure>`
    + `</div></div><p class="cherrie-sr-only" role="status" id="pg-status"></p>`;

  const input = view.querySelector("#pg-code");
  const paint = view.querySelector(".app-pg__paint");
  const pre = paint.parentNode;
  const frame = view.querySelector("#pg-frame");
  const stage = view.querySelector(".app-pg__stage");
  const screen = view.querySelector(".app-pg__screen");
  const scaleNote = view.querySelector("#pg-scale");
  const status = view.querySelector("#pg-status");
  const pick = view.querySelector("#pg-source");
  const themePick = view.querySelector("#pg-theme");
  let modePinned = false;
  let mode = S.theme(), width = "wide", file = fallback ? fallback.file : "armatura-playground";

  /* ── 편집 칸: 문법 색 ── */
  function highlight(text) {
    const h = window.hljs;
    if (h && h.highlight) {
      try { return h.highlight(text, { language: "xml", ignoreIllegals: true }).value; } catch (e) { /* 색 없이 그린다 */ }
    }
    return esc(text);
  }
  /* 끝 줄바꿈 뒤에 빈 줄이 하나 더 있어야 textarea 와 높이가 같다 */
  function repaint() {
    paint.innerHTML = `${highlight(input.value)}\n`;
    syncScroll();
  }
  function syncScroll() { pre.scrollTop = input.scrollTop; pre.scrollLeft = input.scrollLeft; }
  input.addEventListener("scroll", syncScroll);

  /* ── 코드 고치기: 밀도 · 견본 테마 ── */
  const HTML_TAG = /<html\b[^>]*>/i;
  function densityOf(text) {
    const tag = HTML_TAG.exec(text);
    const m = tag && /\sdata-density="([a-z]+)"/.exec(tag[0]);
    return m ? m[1] : "regular";
  }
  function withDensity(text, v) {
    return text.replace(HTML_TAG, tag => (/\sdata-density="[^"]*"/.test(tag) ? tag.replace(/\sdata-density="[^"]*"/, ` data-density="${v}"`) : tag.replace(/^<html\b/i, `<html data-density="${v}"`)));
  }
  const THEME_LINK = /<link\b[^>]*href="[^"]*themes\/([a-z0-9-]+)\.css"[^>]*>\n?/i;
  function themeOf(text) {
    const m = THEME_LINK.exec(text);
    return m && themes.some(t => t.id === m[1]) ? m[1] : NO_THEME;
  }
  /* 견본 테마 CSS 는 tokens.css 다음, bundle.css 앞이다(themes/README). bundle.css 줄이 없으면 </head> 앞 */
  function withTheme(text, id) {
    let out = text.replace(THEME_LINK, "");
    const t = themes.find(x => x.id === id);
    if (!t) return out;
    const line = `<link rel="stylesheet" href="${t.href}">\n`;
    const bundle = /<link\b[^>]*href="[^"]*bundle\.css"[^>]*>/i.exec(out);
    if (bundle) return out.slice(0, bundle.index) + line + out.slice(bundle.index);
    const head = out.search(/<\/head>/i);
    return head >= 0 ? out.slice(0, head) + line + out.slice(head) : line + out;
  }
  /* 코드가 바뀌면 밀도·견본 테마 고르기를 코드에 맞춘다(SegmentedControl 은 change 로 알약을 옮긴다) */
  function syncControls() {
    const d = densityOf(input.value);
    const r = view.querySelector(`[data-pg="density"] input[value="${d}"]`);
    if (r && !r.checked) { r.checked = true; r.dispatchEvent(new Event("change", { bubbles: true })); }
    if (themePick) themePick.value = themeOf(input.value);
  }

  /* ── 미리보기 ── */
  /* srcdoc 문서(about:srcdoc)에서 history.replaceState·pushState 는 SecurityError 를 던진다(TemplateGallery 의 사진 열기 등).
     미리보기에서만 그 오류를 삼켜 다음 줄(dialog 열기)이 돌게 한다 */
  const HISTORY_SHIM = `<script>(()=>{const h=window.history;["replaceState","pushState"].forEach(k=>{const f=h[k];h[k]=function(){try{return f.apply(h,arguments)}catch(e){}}})})();</script>`;
  /* 미리보기에 글로 넣을 파일: 절대 주소 → 글(사진은 data: 주소). 코드의 주소가 ../../../tokens.css 든 ./../../../tokens.css 든 같은 파일을 찾는다 */
  const INLINE = {};
  Object.keys(window.PlaygroundAssets || {}).forEach(k => { INLINE[new URL(k, location.href).href] = window.PlaygroundAssets[k]; });
  function inlineOf(url) {
    if (!url || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#|\$\{)/i.test(url)) return null;
    try { const v = INLINE[new URL(url.split(/[?#]/)[0], location.href).href]; return typeof v === "string" ? v : null; } catch (e) { return null; }
  }
  /* 스타일시트 <link> → <style>, <script src></script> → <script>글</script>, <img src> → data: 주소. 글에 없는 파일은 줄 그대로 둔다.
     넣은 글 속 </style·</script 는 <\/ 로 적어 그 자리에서 요소가 끝나지 않게 한다 */
  const LOAD_TAG = /<(link|script|img)\b[^>]*>(?:<\/script>)?/gi;
  function inlineAssets(text) {
    return text.replace(LOAD_TAG, (tag, name) => {
      const kind = name.toLowerCase();
      const m = (kind === "link" ? /\shref="([^"]*)"/i : /\ssrc="([^"]*)"/i).exec(tag);
      const body = m && inlineOf(m[1]);
      if (body == null) return tag;
      if (kind === "link") return /\srel="stylesheet"/i.test(tag) ? `<style data-src="${m[1]}">${body.replace(/<\/style/gi, "<\\/style")}</style>` : tag;
      if (kind === "script") return /<\/script>$/i.test(tag) ? `${tag.slice(0, -"</script>".length).replace(m[0], () => ` data-src="${m[1]}"`)}${body.replace(/<\/script/gi, "<\\/script")}</script>` : tag;
      return tag.replace(m[0], () => ` src="${body}"`);
    });
  }
  /* 테마와 shim 은 글을 넣기 전의 사용자 코드에 건다. 넣은 bundle.js 주석에도 <html …> 글이 있어서,
     <html>·<head> 가 없는 조각 코드에서 넣은 뒤에 찾으면 그 주석 자리에 shim 이 끼어 스크립트가 중간에 끊긴다 */
  function withShim(text) {
    const at = (/<head\b[^>]*>/i.exec(text) || /<html\b[^>]*>/i.exec(text));
    return at ? text.slice(0, at.index + at[0].length) + HISTORY_SHIM + text.slice(at.index + at[0].length) : HISTORY_SHIM + text;
  }
  function previewDoc() {
    return inlineAssets(withShim(input.value.replace(/<html\b/i, `<html data-theme="${mode}"`)));
  }
  /* 고른 폭(1280·390)의 화면을 무대에 맞춰 줄인다. 무대가 넓으면 줄이지 않는다 */
  function fit() {
    const px = (WIDTHS.find(w => w.v === width) || WIDTHS[0]).px;
    const cs = getComputedStyle(stage);
    const avail = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    if (avail <= 0) return;
    const scale = Math.min(1, avail / px);
    screen.style.setProperty("--pg-w", `${px}px`);
    screen.style.setProperty("--pg-scale", String(scale));
    scaleNote.hidden = scale >= 1;
    scaleNote.textContent = scale < 1 ? `${Math.floor(scale * 100)}%로 줄여 보임` : "";
  }
  function render() {
    frame.srcdoc = previewDoc();
    stage.setAttribute("data-width", width);
    fit();
  }
  if (window.ResizeObserver) new ResizeObserver(fit).observe(stage);

  /* ── 공유 주소(#c=) ── */
  const unb64 = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
  async function pipe(bytes, stream) {
    const out = await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer();
    return new Uint8Array(out);
  }
  async function encode(state) {
    const json = JSON.stringify(state);
    let stream = null;
    /* Chrome 80~102 처럼 CompressionStream 은 있지만 deflate-raw 를 못 하는 곳에서는 생성자가 TypeError 를 던진다 */
    try { stream = window.CompressionStream ? new CompressionStream("deflate-raw") : null; } catch (e) { stream = null; }
    if (!stream) return `t=${encodeURIComponent(json)}`;
    const z = await pipe(new TextEncoder().encode(json), stream);
    let s = "";
    for (let i = 0; i < z.length; i += 0x8000) s += String.fromCharCode.apply(null, z.subarray(i, i + 0x8000));
    return `c=${btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")}`;
  }
  async function decode(hash) {
    const h = hash.replace(/^#/, "");
    if (h.startsWith("t=")) return JSON.parse(decodeURIComponent(h.slice(2)));
    if (!h.startsWith("c=") || !window.DecompressionStream) return null;
    const bytes = await pipe(unb64(h.slice(2)), new DecompressionStream("deflate-raw"));
    return JSON.parse(new TextDecoder().decode(bytes));
  }
  let saving = 0;
  async function save() {
    const n = ++saving;
    let h;
    try { h = await encode({ v: 1, code: input.value, theme: mode, width, file }); } catch (e) { h = `t=${encodeURIComponent(JSON.stringify({ v: 1, code: input.value, theme: mode, width, file }))}`; }
    if (n !== saving) return;
    history.replaceState(null, "", `${location.pathname}${location.search}#${h}`);
  }

  /* 고칠 때마다: 색은 바로, 미리보기와 주소는 잠깐 멈춘 뒤 */
  let timer = 0;
  function changed(now) {
    repaint();
    syncControls();
    clearTimeout(timer);
    const go = () => { render(); save(); };
    if (now) go(); else timer = setTimeout(go, 250);
  }
  input.addEventListener("input", () => changed(false));

  function setCode(text, now) {
    input.value = text;
    input.scrollTop = 0;
    input.scrollLeft = 0;
    changed(now !== false);
  }
  function load(src) {
    if (!src) return;
    file = src.file;
    pick.value = src.id;
    setCode(src.code());
    status.textContent = `「${src.label}」 코드를 불러왔다.`;
  }

  view.querySelector("#pg-load").addEventListener("click", () => load(byId[pick.value]));
  view.addEventListener("change", e => {
    const t = e.target;
    if (themePick && t === themePick) { setCode(withTheme(input.value, themePick.value === NO_THEME ? "" : themePick.value)); return; }
    if (!t.matches || !t.matches(".cherrie-segmented__input")) return;
    const group = t.closest("[data-pg]").getAttribute("data-pg");
    if (group === "density") { if (densityOf(input.value) !== t.value) setCode(withDensity(input.value, t.value)); }
    else if (group === "mode") { if (e.isTrusted) modePinned = true; mode = t.value; if (input.value) { render(); save(); } }
    else if (group === "width") { width = t.value; if (input.value) { render(); save(); } }
  });

  /* ── 주소 복사 · 내려받기 ── */
  /* 알림 영역은 playground.html 이 두는 #toast-region 이다. 아직 못 붙었으면 null */
  const toastRegion = () => (window.Cherrie && Cherrie.get ? Cherrie.get("toast-region") : null);
  view.querySelector("#pg-share").addEventListener("click", async () => {
    clearTimeout(timer);
    render();
    const toast = toastRegion();
    try {
      await save();
      const url = location.href;
      await navigator.clipboard.writeText(url);
      if (!toast) return;
      if (url.length > SHARE_WARN) toast.show({ tone: "warning", title: `주소를 복사했지만 ${url.length.toLocaleString("ko-KR")}자로 깁니다`, text: "메신저나 이슈 트래커가 긴 주소를 자르면 받는 쪽에서 코드가 열리지 않습니다. 「HTML 내려받기」로 파일을 보내 주세요." });
      else toast.show({ tone: "success", title: "주소를 복사했습니다", text: "이 주소를 열면 지금 코드와 테마·폭이 그대로 열립니다." });
    } catch (err) {
      if (toast) toast.show({ tone: "warning", title: "주소를 복사하지 못했습니다", text: "주소 막대의 주소를 직접 복사해 주세요. 지금 코드가 이미 담겨 있습니다." });
    }
  });
  /* 상대 주소를 이 쪽 기준 절대 주소로: 내려받은 파일을 어디에 두어도 같은 Cherrie 파일을 부른다 */
  function absolute(text) {
    return text.replace(/(\s(?:src|href)=")([^"]*)(")/g, (m, a, url, b) => {
      if (!url || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#|\$\{)/i.test(url)) return m;
      try { return a + new URL(url, location.href).href + b; } catch (e) { return m; }
    });
  }
  view.querySelector("#pg-download").addEventListener("click", () => {
    const blob = new Blob([absolute(input.value)], { type: "text/html;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${file.replace(/[^\w가-힣-]+/g, "-")}.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    status.textContent = `${a.download} 파일을 내려받는다.`;
  });

  /* ── 처음 코드: #c= → ?template= · ?component=&example= → 기본 ── */
  function fromParams() {
    if (params.get("template")) return byId[`template:${params.get("template")}`] || null;
    if (params.get("component")) return byId[`example:${params.get("component")}:${params.get("example") || ""}`] || null;
    return null;
  }
  async function start() {
    let state = null, broken = false;
    try { state = location.hash ? await decode(location.hash) : null; } catch (e) { state = null; broken = true; }
    if (/^#[ct]=/.test(location.hash) && !(state && typeof state.code === "string")) broken = true;
    if (broken && toastRegion()) toastRegion().show({ tone: "warning", title: "주소에 담긴 코드를 열지 못했습니다", text: "주소가 잘렸거나 이 브라우저가 압축을 풀지 못합니다. 보낸 사람에게 HTML 파일을 받아 주세요." });
    if (state && typeof state.code === "string") {
      if (state.theme === "light" || state.theme === "dark") mode = state.theme;
      if (WIDTHS.some(w => w.v === state.width)) width = state.width;
      if (state.file) file = state.file;
      ["mode", "width"].forEach(g => {
        const r = view.querySelector(`[data-pg="${g}"] input[value="${g === "mode" ? mode : width}"]`);
        if (r && !r.checked) { r.checked = true; r.dispatchEvent(new Event("change", { bubbles: true })); }
      });
      setCode(state.code);
      status.textContent = "주소에 담긴 코드를 열었다.";
      return;
    }
    /* 무대가 좁은 화면(휴대폰)에서는 1280 을 4분의 1로 줄여 읽을 수 없다. 공유 주소가 폭을 정하지 않았으면 390 으로 연다 */
    if (stage.clientWidth < NARROW_STAGE) {
      width = "390";
      const r = view.querySelector(`[data-pg="width"] input[value="390"]`);
      if (r && !r.checked) { r.checked = true; r.dispatchEvent(new Event("change", { bubbles: true })); }
    }
    const asked = fromParams();
    if ((params.get("template") || params.get("component")) && !asked) {
      status.textContent = "주소가 가리키는 템플릿이나 예시가 없어 기본 예시를 열었다.";
      if (toastRegion()) toastRegion().show({ tone: "warning", title: "불러올 코드를 찾지 못했습니다", text: "주소의 이름을 확인해 주세요. 기본 예시를 열었습니다." });
    }
    load(asked || fallback);
  }
  /* 사이트 위 막대의 테마를 바꾸면, 미리보기 테마를 직접 고르기 전까지는 따라간다 */
  document.addEventListener("docs:theme", () => {
    if (modePinned) return;
    mode = S.theme();
    const r = view.querySelector(`[data-pg="mode"] input[value="${mode}"]`);
    if (r && !r.checked) { r.checked = true; r.dispatchEvent(new Event("change", { bubbles: true })); }
  });
  /* hljs 는 bundle.js 뒤에 늦게 올 수 있다. 오면 다시 칠한다 */
  if (!window.hljs) window.addEventListener("load", () => { if (window.hljs) repaint(); }, { once: true });
  start();
});
