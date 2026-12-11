/* 템플릿 크게 보기 — 템플릿 쪽(templates.html) 카드와 템플릿 상세(component.html?name=Template*)의 「크게 열기」.
   쪽을 옮기지 않고 거의 화면 전체의 대화상자(Dialog 의 cherrie-dialog--full)를 열어 그 안에 preview.html 을 iframe 으로 띄운다.
   - 여는 단추: data-tpl-view="<폴더 이름>"(TemplateDashboard). 화면에 보이는 이름은 data.templates 의 label(Dashboard)이다.
   - 머리 줄: 이름 · 폭(넓게·태블릿·390) · 테마(밝음·어두움) · 새 탭에서 열기 · 놀이터에서 열기 · 닫기.
     이름 아래 설명 줄 끝에 그 템플릿의 「에이전트용 문서」(agents/templates/<이름>.md) 링크가 있다. 보기 창 주소를 받은 에이전트가 갈 곳이다.
     폭은 놀이터(playground.js fit)와 같은 방식이다. iframe 은 고른 폭 그대로 두고, 무대가 그보다 좁으면 transform: scale 로 줄인다
     (@media·컨테이너 쿼리가 고른 폭으로 걸린다). 넓게는 1280px 과 무대 폭 가운데 큰 값이다. 무대가 640px 보다 좁으면 390 으로 연다.
   - 주소: 열린 동안 #preview=<폴더 이름>(고른 폭·테마가 있으면 &width=·&theme=)이 붙는다. 단추로 열면 기록을 하나 더해
     뒤로 가기가 대화상자를 닫고, 그 주소를 바로 열면 대화상자가 열린 채 시작한다.
     앞으로 가기로 다시 연 대화상자도 그 기록(history.state.tplView)이 이 스크립트가 더한 것이라 닫을 때 뒤로 간다. 아는 견본이 아닌 #preview= 는 지운다.
   - 닫기: Esc · 막 누르기 · 닫기 단추(Dialog 행동). 포커스는 연 단추로 돌아온다. 주소로 열었으면 같은 이름의 여는 단추로 보낸다.
     닫으며 뒤로 가면 주소가 #s-… 같은 절 위치로 돌아가 브라우저가 그 절로 스크롤하고 포커스를 옮기므로, 연 때의 스크롤과 여는 단추를 적어 두었다가 되돌린다.
     iframe 안에 포커스가 있을 때의 Esc 는 바깥 문서에 오지 않으므로, 같은 출처에서 열린 미리보기에는 Esc 를 받아 닫는 손잡이를 단다. */
(() => {
  const D = window.SystemData || {};
  const S = window.SystemApp;
  if (!S || !window.Cherrie) return;
  const esc = S.esc;
  const ROOT = "../../../components/";
  const TEMPLATES = D.templates || [];
  const CATS = {};
  (D.templateCategories || []).forEach(g => { CATS[g.id] = g.label; });
  /* 넓게는 무대가 1280px 보다 넓으면 무대 폭을 다 쓴다(새 탭으로 연 것과 같은 화면). 값 이름은 주소의 &width= 에 쓴다 */
  const WIDTHS = [{ v: "wide", label: "넓게", px: 1280 }, { v: "tablet", label: "태블릿", px: 768 }, { v: "390", label: "390", px: 390 }];
  const MODES = [{ v: "light", label: "밝음" }, { v: "dark", label: "어두움" }];
  /* 처음 폭: 무대가 640px 보다 좁으면 390, 1024px 보다 좁으면 태블릿, 그 밖은 넓게(놀이터와 같은 문턱 640) */
  const NARROW_STAGE = 640, TABLET_STAGE = 1024;
  const ID = "tpl-viewer";

  const byName = name => TEMPLATES.find(t => t.name === name) || null;
  const labelOf = t => t.label || t.name;

  function segmented(name, label, options) {
    return `<div class="cherrie-segmented cherrie-segmented--sm" data-cherrie="segmented" role="radiogroup" aria-label="${esc(label)}" data-tv="${name}"><span class="cherrie-segmented__thumb" data-cherrie-part="thumb" aria-hidden="true"></span>${options.map(o => `<label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="tv-${name}" value="${o.v}"><span>${o.label}</span></label>`).join("")}</div>`;
  }

  let dlg = null, title, desc, stage, screen, frame, newTab, playLink, agentLink;
  /* name: 열린 견본, width·theme: 지금 값, pinned*: 사용자가 고르거나 주소가 정한 값(아니면 무대 폭·쪽 테마를 따른다) */
  const st = { name: null, width: "wide", theme: "light", pinnedWidth: false, pinnedTheme: false };
  let pushed = false;          // 지금 기록이 이 스크립트가 더한 것(단추로 열었거나 앞으로 가기로 돌아왔다) → 닫을 때 history.back()
  let opener = null;           // 연 단추(주소로 열었으면 null)
  let restore = null;          // 닫으며 뒤로 갈 때 되돌릴 스크롤·포커스 { x, y, el }
  let openScroll = { x: 0, y: 0 }; // 열 때의 쪽 스크롤
  let closingByHistory = false; // 뒤로 가기(popstate)가 닫는 중 → 주소를 다시 건드리지 않는다

  function build() {
    if (dlg) return;
    document.body.insertAdjacentHTML("beforeend",
      `<dialog class="cherrie-overlay" id="${ID}" data-cherrie="dialog" aria-labelledby="${ID}-title" aria-describedby="${ID}-desc">`
      + `<div class="cherrie-dialog cherrie-dialog--full app-tpl-view">`
      + `<div class="cherrie-dialog__head">`
      + `<div class="app-tpl-view__heading"><h2 class="cherrie-dialog__title" id="${ID}-title"></h2>`
      + `<p class="app-tpl-view__meta"><span class="app-tpl-view__desc" id="${ID}-desc"></span><a class="cherrie-link app-tpl-view__agent" type="text/markdown" data-tv-agent hidden>에이전트용 문서</a></p></div>`
      + `<div class="cherrie-dialog__tools">${segmented("width", "미리보기 폭", WIDTHS)}${segmented("theme", "미리보기 테마", MODES)}`
      + `<a class="cherrie-btn cherrie-btn--text cherrie-btn--sm" data-tv-newtab target="_blank" rel="noopener"><i class="cherrie-icon" data-icon="export"></i><span>새 탭<span class="app-tpl-view__more">에서 열기</span></span></a>`
      + `<a class="cherrie-btn cherrie-btn--text cherrie-btn--sm" data-tv-play><i class="cherrie-icon" data-icon="play"></i><span>놀이터<span class="app-tpl-view__more">에서 열기</span></span></a></div>`
      + `<button type="button" class="cherrie-dialog__close" data-cherrie-part="close" aria-label="닫기" data-cherrie-close><i class="cherrie-icon" data-icon="x"></i></button>`
      + `</div>`
      + `<div class="cherrie-dialog__body app-tpl-view__stage"><div class="app-tpl-view__screen"></div></div>`
      + `</div></dialog>`);
    dlg = document.getElementById(ID);
    title = dlg.querySelector(".cherrie-dialog__title");
    desc = dlg.querySelector(".app-tpl-view__desc");
    stage = dlg.querySelector(".app-tpl-view__stage");
    screen = dlg.querySelector(".app-tpl-view__screen");
    newTab = dlg.querySelector("[data-tv-newtab]");
    playLink = dlg.querySelector("[data-tv-play]");
    agentLink = dlg.querySelector("[data-tv-agent]");

    dlg.addEventListener("change", e => {
      const box = e.target.closest("[data-tv]");
      if (!box) return;
      if (box.getAttribute("data-tv") === "width") { st.width = e.target.value; st.pinnedWidth = true; fit(); }
      else { st.theme = e.target.value; st.pinnedTheme = true; applyTheme(); }
      syncHash();
    });
    dlg.addEventListener("close", onClosed);
    if (window.ResizeObserver) new ResizeObserver(fit).observe(stage);
  }

  /* 미리보기 iframe 은 열 때마다(그리고 file:// 에서 테마를 바꿀 때) 새로 만든다. 이미 있는 iframe 의 주소를 바꾸면 그 이동이
     쪽 기록에 쌓여 뒤로 가기가 대화상자를 닫지 못하고 미리보기만 되돌린다. 새 iframe 의 첫 불러오기는 기록에 남지 않는다 */
  function mountFrame() {
    const t = byName(st.name);
    const f = document.createElement("iframe");
    f.className = "app-tpl-view__frame";
    f.title = `${labelOf(t)} 템플릿 미리보기`;
    f.src = src();
    f.addEventListener("load", hookFrame);
    if (frame) frame.replaceWith(f); else screen.appendChild(f);
    frame = f;
  }
  function src() { return `${ROOT}${encodeURIComponent(st.name)}/preview.html?theme=${st.theme}`; }
  function check(group, value) {
    const r = dlg.querySelector(`[data-tv="${group}"] input[value="${value}"]`);
    if (r) r.checked = true;
    /* 처음 포커스는 머리의 고른 폭(Dialog 는 data-autofocus 를 먼저 고른다). iframe 은 첫 포커스 후보가 아니다 */
    if (group === "width") dlg.querySelectorAll("[data-tv] input").forEach(i => i.toggleAttribute("data-autofocus", i === r));
  }

  /* 고른 폭의 화면을 무대에 맞춰 줄인다. 무대가 넓으면 줄이지 않는다 */
  function fit() {
    if (!dlg || !st.name) return;
    stage.setAttribute("data-width", st.width);
    const cs = getComputedStyle(stage);
    const avail = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    if (avail <= 0) return;
    const spec = WIDTHS.find(w => w.v === st.width) || WIDTHS[0];
    const px = st.width === "wide" ? Math.max(spec.px, Math.floor(avail)) : spec.px;
    const scale = Math.min(1, avail / px);
    screen.style.setProperty("--tv-w", `${px}px`);
    screen.style.setProperty("--tv-scale", String(scale));
    describe(scale);
  }
  function describe(scale) {
    const t = byName(st.name);
    if (!t) return;
    const parts = [CATS[t.category] || t.category, `밀도 ${t.densityLabel}`];
    const px = parseFloat(screen.style.getPropertyValue("--tv-w")) || 0;
    if (px) parts.push(scale < 1 ? `${Math.round(px)}px 화면을 ${Math.floor(scale * 100)}%로 줄여 보임` : `${Math.round(px)}px 화면`);
    desc.textContent = parts.join(" · ");
  }

  /* 테마: 같은 출처면 iframe 문서의 data-theme 만 바꾼다(미리보기 안에서 고친 상태가 남는다). 못 닿으면(file://) 주소를 바꿔 다시 연다 */
  function applyTheme() {
    check("theme", st.theme);
    let done = false;
    try {
      const doc = frame && frame.contentDocument;
      /* 불러오는 중이면(아직 about:blank 이거나 읽는 중) 바꿔도 곧 새 문서로 덮이므로 주소를 바꾼다 */
      if (doc && doc.readyState === "complete" && /preview\.html/.test(doc.URL)) { doc.documentElement.setAttribute("data-theme", st.theme); done = true; }
    } catch (e) { /* 다른 출처 */ }
    if (!done) mountFrame();
    newTab.setAttribute("href", src());
  }

  /* 미리보기 안에 포커스가 있을 때 Esc 로도 닫는다. 미리보기 안에 열린 모달·팝오버가 있으면 그쪽이 먼저 닫힌다 */
  function hookFrame(ev) {
    let doc = null;
    try { doc = ev.currentTarget.contentDocument; } catch (e) { return; }
    if (!doc || doc.__tvHooked) return;
    doc.__tvHooked = true;
    doc.addEventListener("keydown", e => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      let inner = !!doc.querySelector("dialog[open]");
      try { inner = inner || !!doc.querySelector(":popover-open"); } catch (err) { /* :popover-open 을 모르는 브라우저 */ }
      if (inner) return;
      Cherrie.get(dlg)?.close();
    });
  }

  function render(name) {
    const t = byName(name);
    st.name = name;
    title.textContent = labelOf(t);
    mountFrame();
    newTab.setAttribute("href", src());
    playLink.setAttribute("href", S.frame.href(`playground.html?template=${encodeURIComponent(name)}`));
    /* 그 템플릿의 짝 문서. 주소는 쪽 <head> 의 짝 문서 링크(data-agent-for="Template<이름>", agents.py 의 head_links)에서 읽는다 */
    const md = agentHref(name);
    agentLink.hidden = !md;
    if (md) agentLink.setAttribute("href", md); else agentLink.removeAttribute("href");
    check("width", st.width);
    check("theme", st.theme);
    fit();
  }

  function agentHref(name) {
    const l = [...document.querySelectorAll('link[rel="alternate"][type="text/markdown"][data-agent-for]')].find(x => x.getAttribute("data-agent-for") === name);
    return l ? l.getAttribute("href") : "";
  }

  /* ── 주소(#preview=) ── */
  function readHash() {
    const h = location.hash.replace(/^#/, "");
    if (!/^preview=/.test(h)) return null;
    const p = new URLSearchParams(h);
    const name = p.get("preview");
    if (!byName(name)) return null;
    const width = WIDTHS.some(w => w.v === p.get("width")) ? p.get("width") : null;
    const theme = MODES.some(m => m.v === p.get("theme")) ? p.get("theme") : null;
    return { name, width, theme };
  }
  function hashOf() {
    const p = new URLSearchParams();
    p.set("preview", st.name);
    if (st.pinnedWidth) p.set("width", st.width);
    if (st.pinnedTheme) p.set("theme", st.theme);
    return `#${p.toString()}`;
  }
  const base = () => location.pathname + location.search;
  function syncHash() { if (st.name) history.replaceState(history.state, "", base() + hashOf()); }

  /* 무대 폭은 열어야 잴 수 있다. 화면 폭에서 막·대화상자 여백(640px 이상에서 좌우 24 + 24)을 뺀 값으로 미리 고른다.
     640px 미만에서는 무대가 화면 끝까지 닿는다(app.css) */
  function defaultWidth() {
    const vw = document.documentElement.clientWidth;
    const stageW = vw >= 640 ? vw - 96 : vw;
    return stageW < NARROW_STAGE ? "390" : stageW < TABLET_STAGE ? "tablet" : "wide";
  }

  function open(name, how) {
    if (!byName(name)) return;
    build();
    if (!dlg.open) { opener = null; openScroll = { x: window.scrollX, y: window.scrollY }; }
    const fromHash = how && how.hash;
    st.pinnedWidth = !!(fromHash && fromHash.width);
    st.pinnedTheme = !!(fromHash && fromHash.theme);
    st.theme = st.pinnedTheme ? fromHash.theme : S.theme();
    st.width = st.pinnedWidth ? fromHash.width : defaultWidth();
    /* 첫 포커스(고른 폭)를 정한 뒤에 연다. 무대 폭은 열린 뒤에 재므로 fit 을 한 번 더 부른다 */
    render(name);
    if (!dlg.open) Cherrie.get(dlg)?.open();
    fit();
    if (how && how.push) {
      history.pushState({ tplView: name }, "", base() + hashOf());
      pushed = true;
    }
    if (how && how.opener) opener = how.opener;
  }

  function onClosed() {
    const name = st.name;
    st.name = null;
    /* iframe 을 떼어 미리보기를 멈춘다. src 를 지우면 iframe 이 about:blank 로 옮겨 가며 기록이 하나 늘고, 앞으로 가기 기록이 지워진다 */
    if (frame) { frame.remove(); frame = null; }
    /* 주소로 연 대화상자는 돌아갈 단추가 없다. 같은 견본의 여는 단추가 쪽에 있으면 그리로 보낸다 */
    const back = (opener && opener.isConnected) ? opener
      : [...document.querySelectorAll("[data-tpl-view]")].find(b => b.getAttribute("data-tpl-view") === name) || null;
    opener = null;
    if (closingByHistory) closingByHistory = false;
    else if (pushed) {
      pushed = false;
      restore = { x: openScroll.x, y: openScroll.y, el: back };
      history.back();
    } else if (/^#preview=/.test(location.hash)) history.replaceState(history.state, "", base());
    focusBack(back);
  }
  function focusBack(el) {
    if (el && document.activeElement !== el) el.focus({ preventScroll: true });
  }
  /* 뒤로 가기가 끝난 뒤(절 위치로의 스크롤·포커스 이동 뒤) 연 때의 스크롤과 포커스를 되돌린다 */
  function settleBack() {
    const r = restore;
    restore = null;
    const put = () => { window.scrollTo(r.x, r.y); focusBack(r.el); };
    put();
    requestAnimationFrame(() => { put(); requestAnimationFrame(put); });
  }

  window.addEventListener("popstate", () => {
    if (restore) { settleBack(); return; }
    const want = readHash();
    /* 앞으로 가기로 돌아온 기록은 단추로 열며 더한 것이다(state.tplView). 닫을 때 다시 뒤로 가야 같은 주소가 둘 남지 않는다 */
    const ours = !!(history.state && history.state.tplView);
    if (want && (!dlg || !dlg.open || st.name !== want.name)) { pushed = ours; open(want.name, { hash: want }); }
    else if (!want && dlg && dlg.open) { pushed = false; closingByHistory = true; Cherrie.get(dlg)?.close(); }
  });

  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-tpl-view]");
    if (!b) return;
    e.preventDefault();
    open(b.getAttribute("data-tpl-view"), { push: true, opener: b });
  });
  document.addEventListener("docs:theme", () => {
    if (!dlg || !dlg.open || st.pinnedTheme) return;
    st.theme = S.theme();
    applyTheme();
  });

  /* 여는 단추가 대화상자를 연다는 것을 화면 낭독기에 알린다(Dialog 의 data-cherrie-open 단추와 같다) */
  function markOpeners(root) {
    root.querySelectorAll("[data-tpl-view]:not([aria-controls])").forEach(b => { b.setAttribute("aria-haspopup", "dialog"); b.setAttribute("aria-controls", ID); });
  }
  markOpeners(document);
  new MutationObserver(() => markOpeners(document)).observe(document.body, { childList: true, subtree: true });

  /* 주소에 #preview= 가 있으면 열린 채 시작한다 */
  function start() {
    build();
    const want = readHash();
    if (want) open(want.name, { hash: want });
    else if (/^#preview=/.test(location.hash)) history.replaceState(history.state, "", base());
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();

  window.SystemTemplateViewer = { open: name => open(name, { push: true }), close: () => dlg && dlg.open && Cherrie.get(dlg)?.close() };
})();
