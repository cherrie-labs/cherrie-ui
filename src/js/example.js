/* Example — 예시 틀.
   마크업: <figure class="cherrie-example" data-cherrie="example">
             <figcaption class="cherrie-example__bar"><p class="cherrie-example__title">주 단추</p></figcaption>
             <div class="cherrie-example__stage"><div class="cherrie-example__canvas">…예시 마크업…</div></div>
             <template class="cherrie-example__source">…코드로 보일 글자(없으면 캔버스 마크업)…</template></figure>
   막대 오른쪽에 테마(밝음·어두움)와 폭(기본·넓게·390) 분할 선택, 코드 펼치기 단추, 코드 복사 단추를 만든다.
   테마는 캔버스의 data-theme, 폭은 루트의 data-width="full|390"(기본은 속성 없음).
   넓게(full)는 옆 칸이 있는 읽는 쪽 틀(cherrie-page[data-frame="read"]) 안에서 옆 칸(목차)을 쪽 머리 아래 한 줄로 접고, 이 예시 틀만 비워진 옆 칸 자리까지 펴는 보기다(page.css · example.css).
   본문 칸 폭은 그대로라 다른 예시는 움직이지 않고, 누른 예시 틀은 화면에서 같은 높이에 머문다(스크롤을 옮긴 만큼 되돌린다).
   옆 칸이 없는 쪽에서는 이 칸을 두지 않는다. 옆 칸이 이미 접힌 폭(CSS 의 --_full-ok 가 1 이 아님)에서는 칸을 숨겼다가 넓어지면 다시 보인다. data-src 를 주면 캔버스에 그 주소의 iframe 을 넣고
   테마를 주소의 ?theme= 로 넘긴다(components/standalone.js 가 받는다). iframe 은 폭이 실제로 390px 이 되어 @media 규칙도 바뀐다.
   끄기: data-themes="off" · data-widths="off" · data-code="off". 처음 값: data-theme-value="light|dark", data-width-value="wide|full|390"(wide 가 기본),
   data-code="open"(코드를 펼친 채로 시작). 무대 아래 한 줄 설명은 <p class="cherrie-example__note"> 이고, 코드 칸은 그 아래에 놓인다.
   data-theme-value 가 없으면 쪽 테마(html data-theme, 없으면 운영체제 설정)를 따라가다가, 사용자가 막대에서 테마를 고르면 그 값에 머문다.
   바뀌면 cherrie-example:change(detail.theme, detail.width)가 오른다. */
(() => {
  let uid = 0;
  const inst = new WeakMap();
  const kept = new WeakMap(); // 문서에서 빠질 때의 원문·테마·폭·코드 펼침. 다시 붙으면 이어받는다(캔버스 마크업은 그새 부품이 바꿔 놓았을 수 있다)
  const THEMES = [{ v: "light", label: "밝음" }, { v: "dark", label: "어두움" }];
  /* wide 는 놓인 상자 폭(기본), full 은 놓인 칸 + 비워진 옆 칸 자리(넓게), 390 은 휴대폰 폭이다. 값 wide 는 2026-12-07 전의 「넓게」와 같은 뜻이라 이름을 그대로 둔다 */
  const WIDTHS = [{ v: "wide", label: "기본" }, { v: "full", label: "넓게" }, { v: "390", label: "390" }];

  function attr(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]); }
  /* 공통 들여쓰기를 걷고 앞뒤 빈 줄을 지운다 */
  function dedent(text) {
    const lines = String(text).replace(/\r\n?/g, "\n").replace(/^\s*\n/, "").replace(/\s+$/, "").split("\n");
    const pad = lines.filter(l => l.trim()).reduce((m, l) => Math.min(m, /^[ \t]*/.exec(l)[0].length), Infinity);
    return lines.map(l => l.slice(pad === Infinity ? 0 : pad)).join("\n");
  }
  /* 아이콘 행동은 다른 행동보다 먼저 <i data-icon> 을 svg 로 바꾼다. 캔버스 마크업을 코드로 보일 때는 원래 꼴로 되돌린다 */
  function unicon(html) {
    return html.replace(/<svg\b[^>]*\bdata-icon="([a-z0-9-]+)"[^>]*>[\s\S]*?<\/svg>/g, (m, n) => {
      const w = /\bdata-weight="(bold|fill)"/.exec(m);
      return `<i class="cherrie-icon" data-icon="${n}"${w ? ` data-weight="${w[1]}"` : ""}></i>`;
    });
  }
  function pageTheme() {
    const t = document.documentElement.getAttribute("data-theme");
    if (t === "light" || t === "dark") return t;
    return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function segmented(name, label, options, value) {
    return `<div class="cherrie-segmented cherrie-segmented--sm" data-cherrie="segmented" role="radiogroup" aria-label="${attr(label)}"><span class="cherrie-segmented__thumb" data-cherrie-part="thumb" aria-hidden="true"></span>${options.map(o => `<label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="${name}" value="${o.v}"${o.v === value ? " checked" : ""}><span>${o.label}</span></label>`).join("")}</div>`;
  }

  /* 예시 틀이 놓인 스크롤 상자. 앱 틀 본문처럼 안에서 스크롤하는 상자가 없으면 창이다 */
  function scroller(el) {
    for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
      const o = getComputedStyle(p).overflowY;
      if ((o === "auto" || o === "scroll") && p.scrollHeight > p.clientHeight) return p;
    }
    return window;
  }

  function setup(root) {
    const id = `cherrie-example-${++uid}`;
    const title = root.querySelector(".cherrie-example__title");
    const name = (title && title.textContent.trim()) || root.getAttribute("aria-label") || "예시";
    let bar = root.querySelector(":scope > .cherrie-example__bar");
    if (!bar) { bar = document.createElement("figcaption"); bar.className = "cherrie-example__bar"; root.insertBefore(bar, root.firstChild); }
    let stage = root.querySelector(":scope > .cherrie-example__stage");
    if (!stage) { stage = document.createElement("div"); stage.className = "cherrie-example__stage"; bar.insertAdjacentElement("afterend", stage); }
    let canvas = stage.querySelector(":scope > .cherrie-example__canvas");
    if (!canvas) { canvas = document.createElement("div"); canvas.className = "cherrie-example__canvas"; stage.appendChild(canvas); }

    const tpl = root.querySelector(":scope > template.cherrie-example__source");
    const src = root.getAttribute("data-src");
    const was = kept.get(root);
    kept.delete(root);
    /* innerHTML 은 값 없는 속성(data-cherrie-close·disabled)을 ="" 로 적는다. 손으로 쓴 꼴로 되돌린다(태그 안만) */
    const bare = html => html.replace(/<[a-zA-Z][^<>]*>/g, tag => tag.replace(/(\s[a-zA-Z_:][-a-zA-Z0-9_:.]*)=""/g, "$1"));
    const source = was ? was.source : dedent(bare(tpl ? tpl.innerHTML : (src ? "" : unicon(canvas.innerHTML))));
    let frame = null;
    if (src) {
      canvas.textContent = "";
      frame = document.createElement("iframe");
      frame.className = "cherrie-example__frame";
      frame.title = `${name} 예시`;
      frame.loading = "lazy";
      canvas.appendChild(frame);
    }

    const fixed = root.getAttribute("data-theme-value");
    let theme = fixed === "light" || fixed === "dark" ? fixed : pageTheme();
    /* 고정: data-theme-value 를 줬거나 사용자가 막대에서 테마를 골랐다. 그 전까지는 쪽 테마를 따라간다 */
    let pinned = theme === fixed;
    let syncing = false;
    /* 「넓게」는 옆 칸(목차)이 있는 읽는 쪽 틀 안에서만 기본과 다르다(옆 칸을 접고 예시 틀을 그 자리까지 편다). 그 밖에서는 눌러도 바뀌는 것이 없어 칸을 두지 않는다.
       옆 칸이 이미 접힌 폭에서는 아래 syncFull 이 칸을 숨긴다 */
    const readPage = root.closest('.cherrie-page[data-frame="read"]');
    const widths = readPage && readPage.querySelector(":scope > .cherrie-page__aside:not([hidden])") ? WIDTHS : WIDTHS.filter(w => w.v !== "full");
    const allowed = v => widths.some(w => w.v === v);
    let width = allowed(root.getAttribute("data-width-value")) ? root.getAttribute("data-width-value") : "wide";
    if (was) { pinned = was.pinned; if (pinned) theme = was.theme; width = allowed(was.width) ? was.width : "wide"; }
    const withThemes = root.getAttribute("data-themes") !== "off";
    const withWidths = root.getAttribute("data-widths") !== "off";
    const withCode = root.getAttribute("data-code") !== "off" && !!source;

    let controls = bar.querySelector(":scope > .cherrie-example__controls");
    const madeControls = !controls;
    if (!controls) { controls = document.createElement("div"); controls.className = "cherrie-example__controls"; bar.appendChild(controls); }
    const parts = [];
    if (withThemes) parts.push(segmented(`${id}-theme`, `${name} 테마`, THEMES, theme));
    if (withWidths) parts.push(segmented(`${id}-width`, `${name} 폭`, widths, width));
    if (withCode) {
      parts.push(`<button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--sm cherrie-example__toggle" aria-expanded="false" aria-controls="${id}-code"><span>코드</span><i class="cherrie-icon" data-icon="caret-down"></i></button>`);
      parts.push(`<button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-copy cherrie-example__copy" data-cherrie="copy" data-copy-target="${id}-source" aria-label="${attr(name)} 코드 복사"></button>`);
    }
    controls.innerHTML = parts.join("");
    const copyBtn = controls.querySelector(".cherrie-copy");
    if (copyBtn) copyBtn.setAttribute("data-copy", source);

    let codeBox = null, toggle = null;
    if (withCode) {
      codeBox = document.createElement("div");
      codeBox.className = "cherrie-example__code";
      codeBox.id = `${id}-code`;
      codeBox.hidden = true;
      const fig = document.createElement("figure");
      fig.className = "cherrie-code-block";
      fig.setAttribute("data-cherrie", "code-block");
      fig.setAttribute("data-lang", root.getAttribute("data-lang") || "html");
      fig.setAttribute("data-wrap", "");
      if (root.getAttribute("data-file")) fig.setAttribute("data-file", root.getAttribute("data-file"));
      const pre = document.createElement("pre"), code = document.createElement("code");
      code.textContent = source;
      /* 막대 복사가 실패하면 CopyButton 이 이 글자를 선택해 둔다(아래 onCopied 가 코드를 펼친다) */
      code.id = `${id}-source`;
      pre.appendChild(code); fig.appendChild(pre); codeBox.appendChild(fig);
      /* 한 줄 설명(__note)이 있으면 코드 칸은 그 아래다: 예시 → 설명 → 코드 */
      const note = root.querySelector(":scope > .cherrie-example__note");
      (note || stage).insertAdjacentElement("afterend", codeBox);
      toggle = controls.querySelector(".cherrie-example__toggle");
    }

    function frameSrc() { return `${src}${src.indexOf("?") >= 0 ? "&" : "?"}theme=${theme}`; }
    function apply(silent) {
      canvas.setAttribute("data-theme", theme);
      if (width === "wide") root.removeAttribute("data-width"); else root.setAttribute("data-width", width);
      if (frame && frame.getAttribute("src") !== frameSrc()) frame.setAttribute("src", frameSrc());
      if (!silent) root.dispatchEvent(new CustomEvent("cherrie-example:change", { bubbles: true, detail: { theme, width } }));
    }
    /* 코드를 펼치면 CodeBlock 머리줄에 복사 단추가 있으므로 막대의 복사 단추는 숨긴다(같은 코드를 복사하는 단추를 둘 두지 않는다) */
    function setCode(open) {
      if (!toggle) return;
      codeBox.hidden = !open;
      if (copyBtn) copyBtn.hidden = open;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.querySelector("span").textContent = open ? "코드 접기" : "코드";
    }

    /* 폭을 바꾸면 위쪽 목차가 접히거나 펴지고 예시 틀이 줄을 옮겨, 쪽 높이가 바뀐다. 누른 예시 틀의 위 끝을 화면의 같은 높이에 둔다.
       목차 스크립트가 ResizeObserver 로 접힌 모양을 그린 뒤에도 한 번 더 맞춘다(다음 두 프레임) */
    function keepPlace(change) {
      const top0 = root.getBoundingClientRect().top;
      change();
      const box = scroller(root);
      const fix = () => {
        const d = root.getBoundingClientRect().top - top0;
        if (Math.abs(d) >= 1) box.scrollBy({ top: d, behavior: "instant" });
      };
      fix();
      requestAnimationFrame(() => { fix(); requestAnimationFrame(fix); });
    }
    /* 「넓게」가 지금 바꾸는 것이 있는지(CSS --_full-ok). 없으면 칸을 숨기고, 넓게를 고른 채였으면 기본으로 돌렸다가 다시 넓어지면 되돌린다 */
    let dropped = false;
    const fullOk = () => getComputedStyle(root).getPropertyValue("--_full-ok").trim() === "1";
    function syncFull() {
      const inp = controls.querySelector(`.cherrie-segmented__input[name="${id}-width"][value="full"]`);
      if (!inp) return;
      const ok = fullOk();
      const item = inp.closest(".cherrie-segmented__item");
      if (item.hidden !== !ok) item.hidden = !ok;
      if (!ok && width === "full") { dropped = true; width = "wide"; check(width, `${id}-width`); apply(); }
      else if (ok && dropped) { dropped = false; if (width === "wide") { width = "full"; check(width, `${id}-width`); apply(); } }
    }

    function onChange(e) {
      const t = e.target;
      if (syncing || !t.matches || !t.matches(".cherrie-segmented__input")) return;
      if (t.name === `${id}-theme`) { theme = t.value; pinned = true; apply(); }
      else if (t.name === `${id}-width`) { dropped = false; width = t.value; keepPlace(apply); }
    }
    function onClick(e) {
      if (toggle && e.target.closest(".cherrie-example__toggle") === toggle) setCode(codeBox.hidden);
    }
    /* iframe 안 문서(standalone.js)가 내용 높이를 알려 온다 */
    function onMessage(e) {
      if (!frame || e.source !== frame.contentWindow || !e.data || e.data.type !== "armatura:preview-height") return;
      const h = Math.ceil(Number(e.data.height));
      if (h > 0) frame.style.setProperty("--_h", `${h}px`);
    }
    /* 막대 복사가 실패하면 선택된 코드를 보이게 펼친다 */
    function onCopied(e) {
      if (e.target === copyBtn && e.detail && e.detail.ok === false) setCode(true);
    }
    /* 테마 분할 선택의 고른 칸을 바꾼다. 알약 이동은 change 로 SegmentedControl 이 맡고, 이 change 는 고정으로 치지 않는다 */
    function check(want, group) {
      controls.querySelectorAll(".cherrie-segmented__input").forEach(inp => {
        if (inp.name === group && inp.value === want && !inp.checked) {
          inp.checked = true;
          syncing = true;
          try { inp.dispatchEvent(new Event("change", { bubbles: true })); } finally { syncing = false; }
        }
      });
    }
    /* 쪽 테마가 바뀌면(위 막대의 테마 전환, 운영체제 설정) 고정되지 않은 예시는 따라간다 */
    function follow() {
      if (pinned) return;
      const next = pageTheme();
      if (next === theme) return;
      theme = next;
      check(theme, `${id}-theme`);
      apply();
    }
    const mo = window.MutationObserver ? new MutationObserver(follow) : null;
    if (mo) mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const mq = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
    if (mq && mq.addEventListener) mq.addEventListener("change", follow);
    controls.addEventListener("change", onChange);
    controls.addEventListener("click", onClick);
    controls.addEventListener("cherrie-copy:done", onCopied);
    if (frame) window.addEventListener("message", onMessage);
    apply(true);
    /* 쪽 폭이 옆 칸 접힘 경계를 넘으면 「넓게」 칸을 숨기거나 다시 보인다 */
    const ro = readPage && widths.length === WIDTHS.length && withWidths && window.ResizeObserver ? new ResizeObserver(syncFull) : null;
    if (ro) ro.observe(readPage);
    if (withWidths) syncFull();

    if (was ? was.codeOpen : root.getAttribute("data-code") === "open") setCode(true); // data-code="open" 은 처음부터 펼친다. 다시 붙은 예시는 펼친 상태를 잇는다
    const api = {
      set(o) {
        if (o && (o.theme === "light" || o.theme === "dark")) { theme = o.theme; pinned = true; }
        if (o && allowed(o.width)) { width = o.width; dropped = false; }
        check(theme, `${id}-theme`);
        check(width, `${id}-width`);
        apply();
      },
      state() { return { theme, width }; },
      source() { return source; },
      code(open) { setCode(open !== false); }
    };
    inst.set(root, api);
    return function cleanup() {
      controls.removeEventListener("change", onChange);
      controls.removeEventListener("click", onClick);
      controls.removeEventListener("cherrie-copy:done", onCopied);
      if (mo) mo.disconnect();
      if (ro) ro.disconnect();
      if (mq && mq.removeEventListener) mq.removeEventListener("change", follow);
      window.removeEventListener("message", onMessage);
      inst.delete(root);
      /* 같은 요소가 문서에 다시 붙으면 setup 이 다시 돈다. 지은 막대 단추·코드 칸·iframe 을 걷고 원문과 고른 값은 kept 로 넘긴다 */
      kept.set(root, { source, theme, width, pinned, codeOpen: !!codeBox && !codeBox.hidden });
      if (madeControls) controls.remove(); else controls.textContent = "";
      if (codeBox) codeBox.remove();
      if (frame) frame.remove();
    };
  }

  function get(idOrEl) {
    const t = Cherrie.byId(idOrEl);
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  Cherrie.register("example", setup);
  Cherrie.example = {
    set(idOrEl, o) { const a = get(idOrEl); if (a) a.set(o); },
    state(idOrEl) { const a = get(idOrEl); return a ? a.state() : null; },
    source(idOrEl) { const a = get(idOrEl); return a ? a.source() : ""; },
    code(idOrEl, open) { const a = get(idOrEl); if (a) a.code(open); }
  };
})();
