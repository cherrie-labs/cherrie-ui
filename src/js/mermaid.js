/* Mermaid — window.mermaid 가 있으면 그린다. 엄격 모드(securityLevel strict)·테마 변수는 현재 CSS 변수에서 읽는다.
   화면에 들어올 때 그리고, data-theme 이 바뀌면 다시 그린다. */
(() => {
  let uid = 0;
  let instances = [];
  const kept = new WeakMap(); // 문서에서 빠질 때의 보기(다이어그램·원문)와 확대 배율. 다시 붙으면 이어받는다
  let queue = Promise.resolve();
  const cache = {}; // 테마+원문 → 그린 svg. 같은 원문을 다시 그릴 때(글 미리보기) 아낀다
  const cvs = document.createElement("canvas");
  cvs.width = cvs.height = 1;
  const cx = cvs.getContext("2d", { willReadFrequently: true });

  /* 복사: 권한 창이 열린 채 답이 없는 환경에서도 1초 뒤엔 글자 선택으로 넘어간다 */
  function writeClip(text) {
    if (!(navigator.clipboard && navigator.clipboard.writeText)) return Promise.reject(new Error("no clipboard"));
    return Promise.race([
      navigator.clipboard.writeText(text),
      new Promise((_, no) => { setTimeout(() => { no(new Error("timeout")); }, 1000); })
    ]);
  }

  function enqueue(fn) {
    const run = queue.then(fn, fn);
    queue = run.then(() => {}, () => {});
    return run;
  }

  /* 토큰 값(oklch 일 수 있다)을 라이브러리가 읽는 #rrggbb 로 바꾼다 */
  function hex(probe, prop, token) {
    probe.style[prop] = `var(--cherrie-${token})`;
    const c = getComputedStyle(probe)[prop];
    cx.clearRect(0, 0, 1, 1);
    cx.fillStyle = "#000000";
    cx.fillStyle = c;
    cx.fillRect(0, 0, 1, 1);
    const d = cx.getImageData(0, 0, 1, 1).data;
    return `#${[d[0], d[1], d[2]].map(n => (n < 16 ? "0" : "") + n.toString(16)).join("")}`;
  }

  /* 그림에 먹는 테마: 가장 가까운 data-theme, 없으면 운영체제 설정 */
  function themeOf(el) {
    const box = el.closest("[data-theme]");
    const t = box && box.getAttribute("data-theme");
    if (t === "light" || t === "dark") return t;
    return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function themeVariables(host) {
    const probe = document.createElement("span");
    probe.style.cssText = "position:absolute;width:0;height:0;visibility:hidden";
    host.appendChild(probe);
    function c(t) { return hex(probe, "color", t); }
    const font = getComputedStyle(host).getPropertyValue("--cherrie-font-sans").trim() || "sans-serif";
    /* Diagram 컴포넌트와 같은 규칙: 바탕 surface · 테두리 border-strong · 글자 text · 선 text-2.
       강조색은 쓰지 않는다. 초점은 사용자가 classDef focal 을 달 때만(아래 THEME_CSS) */
    const v = {
      darkMode: false,
      background: c("surface"), fontFamily: font, fontSize: "13px",
      primaryColor: c("surface"), primaryTextColor: c("text"), primaryBorderColor: c("border-strong"),
      secondaryColor: c("surface-sunken"), secondaryTextColor: c("text"), secondaryBorderColor: c("border-strong"),
      tertiaryColor: c("surface"), tertiaryTextColor: c("text"), tertiaryBorderColor: c("border-strong"),
      mainBkg: c("surface"), nodeBorder: c("border-strong"), nodeTextColor: c("text"), textColor: c("text"),
      lineColor: c("text-2"), clusterBkg: c("surface-sunken"), clusterBorder: c("border-strong"),
      titleColor: c("text"), edgeLabelBackground: c("surface"),
      noteBkgColor: c("surface-sunken"), noteTextColor: c("text"), noteBorderColor: c("border-strong"),
      actorBkg: c("surface"), actorBorder: c("border-strong"), actorTextColor: c("text"), actorLineColor: c("border-strong"),
      signalColor: c("text-2"), signalTextColor: c("text-2"),
      labelBoxBkgColor: c("surface-sunken"), labelBoxBorderColor: c("border-strong"), labelTextColor: c("text"), loopTextColor: c("text"),
      activationBkgColor: c("surface-sunken"), activationBorderColor: c("text-2"),
      sequenceNumberColor: c("surface"),
      stateBkg: c("surface"), altBackground: c("surface-sunken"), compositeBackground: c("surface-sunken"),
      compositeTitleBackground: c("surface-sunken"), transitionColor: c("text-2"), specialStateColor: c("text-2"),
      labelColor: c("text"), stateLabelColor: c("text"), transitionLabelColor: c("text-2"), compositeBorder: c("border-strong"), innerEndBackground: c("text"), nodeBkg: c("surface"), errorBkgColor: c("danger-soft"), errorTextColor: c("danger-text")
    };
    host.removeChild(probe);
    return v;
  }

  /* 라이브러리가 만든 SVG 의 겉모양을 토큰으로 덮는다. 값이 var() 라 밝음·어두움을 그대로 따라간다.
     그림자·그라데이션 없음, 모서리 6, 선 text-2, 라벨 바탕 surface(마스크 역할), 초점(.focal)만 accent */
  const THEME_CSS = [
    ".node rect, .node polygon, .node circle, .node ellipse, .node path { stroke-width: 1px; filter: none; }",
    ".node rect { rx: 6px; ry: 6px; }",
    ".node.focal rect, .node.focal polygon, .node.focal circle, .node.focal ellipse, .node.focal path { fill: var(--cherrie-accent-soft); stroke: var(--cherrie-accent); stroke-width: 1.2px; }",
    ".nodeLabel, .nodeLabel p, .label, .label text { color: var(--cherrie-text); fill: var(--cherrie-text); font-weight: 500; }",
    ".cluster rect { rx: 8px; ry: 8px; fill: var(--cherrie-surface-sunken); stroke: var(--cherrie-border-strong); stroke-width: 1px; stroke-dasharray: 4 4; }",
    ".cluster-label, .cluster-label span, .cluster-label p, .cluster text { color: var(--cherrie-text-3); fill: var(--cherrie-text-3); font-weight: 600; }",
    ".flowchart-link, .edgePath .path, path.transition, .relationshipLine { stroke: var(--cherrie-text-2); stroke-width: 1.2px; }",
    ".arrowheadPath, .marker, .marker.cross { fill: var(--cherrie-text-2); stroke: var(--cherrie-text-2); }",
    ".edgeLabel, .edgeLabel p, .edgeLabel span, .labelBkg { background-color: var(--cherrie-surface); color: var(--cherrie-text-2); font: 500 12px var(--cherrie-font-sans); }",
    "foreignObject { overflow: visible; }", /* 라벨 폭은 라이브러리가 글꼴 적용 전에 재서 한글·대문자가 잘릴 수 있다 */
    ".edgeLabel rect { fill: var(--cherrie-surface); opacity: 1; }",
    ".edgeLabel text, .edgeLabel tspan { fill: var(--cherrie-text-2); }",
    /* 시퀀스 */
    "rect.actor, .actor { fill: var(--cherrie-surface); stroke: var(--cherrie-border-strong); stroke-width: 1px; rx: 6px; ry: 6px; }",
    "text.actor, text.actor > tspan { fill: var(--cherrie-text); stroke: none; font: 600 13px var(--cherrie-font-sans); }",
    ".actor-line { stroke: var(--cherrie-border-strong); stroke-width: 1px; stroke-dasharray: 3 3; }",
    ".messageLine0, .messageLine1 { stroke: var(--cherrie-text-2); stroke-width: 1.2px; }",
    ".messageLine1 { stroke-dasharray: 5 4; }",
    "#arrowhead path, #crosshead path, #filled-head path { fill: var(--cherrie-text-2); stroke: var(--cherrie-text-2); }",
    ".messageText, .messageText > tspan { fill: var(--cherrie-text-2) !important; stroke: none !important; font: 500 12px var(--cherrie-font-sans) !important; }",
    ".sequenceNumber { fill: var(--cherrie-surface); }",
    ".activation0, .activation1, .activation2 { fill: var(--cherrie-surface-sunken); stroke: var(--cherrie-text-2); stroke-width: 1px; }",
    ".note { fill: var(--cherrie-surface-sunken); stroke: var(--cherrie-border-strong); stroke-width: 1px; }",
    ".noteText, .noteText > tspan { fill: var(--cherrie-text); stroke: none; font: 400 12px var(--cherrie-font-sans); }",
    ".labelBox { fill: var(--cherrie-surface-sunken); stroke: var(--cherrie-border-strong); }",
    ".labelText, .labelText > tspan, .loopText, .loopText > tspan { fill: var(--cherrie-text); stroke: none; }",
    ".loopLine { stroke: var(--cherrie-border-strong); stroke-dasharray: 4 3; }",
    /* 상태도 */
    ".statediagram-state rect, .stateGroup rect { rx: 6px; ry: 6px; }",
    ".node circle.state-start, .node circle.state-end { fill: var(--cherrie-text); stroke: var(--cherrie-text); }",
    "#statediagram-barbEnd, .transition + marker path { fill: var(--cherrie-text-2); stroke: var(--cherrie-text-2); }",
    ".statediagram-cluster rect { fill: var(--cherrie-surface-sunken); stroke: var(--cherrie-border-strong); }"
  ].join("\n");

  function config(host) {
    const fam = getComputedStyle(host).getPropertyValue("--cherrie-font-sans").trim() || "sans-serif";
    return {
      startOnLoad: false, securityLevel: "strict", theme: "base", themeVariables: themeVariables(host), themeCSS: THEME_CSS, fontFamily: fam,
      flowchart: { curve: "step", nodeSpacing: 48, rankSpacing: 80, padding: 16, useMaxWidth: false },
      sequence: {
        useMaxWidth: false, mirrorActors: false, width: 152, height: 48, actorMargin: 48, boxMargin: 12, boxTextMargin: 8, noteMargin: 12, messageMargin: 40, diagramMarginX: 16, diagramMarginY: 16,
        actorFontFamily: fam, actorFontSize: 13, actorFontWeight: 600, messageFontFamily: fam, messageFontSize: 12, messageFontWeight: 500, noteFontFamily: fam, noteFontSize: 12, noteFontWeight: 400
      },
      state: { useMaxWidth: false }
    };
  }

  function dedent(text) {
    const lines = text.replace(/\r\n?/g, "\n").replace(/^\n+|\s+$/g, "").split("\n");
    let min = Infinity;
    lines.forEach(l => { if (l.trim()) min = Math.min(min, /^[ \t]*/.exec(l)[0].length); });
    if (!isFinite(min) || !min) return lines.join("\n");
    return lines.map(l => l.slice(min)).join("\n");
  }

  function mk(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function iconBtn(label, icon, onClick) {
    const anchor = mk("span", "cherrie-tooltip-anchor");
    anchor.setAttribute("data-cherrie", "tooltip");
    const b = mk("button", "cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon");
    b.type = "button"; b.setAttribute("aria-label", label);
    b.appendChild(Cherrie.icon(icon));
    b.addEventListener("click", onClick);
    anchor.appendChild(b);
    anchor.appendChild(mk("span", "cherrie-tooltip", label));
    return { anchor, button: b };
  }

  Cherrie.register("mermaid", root => {
    const srcEl = root.querySelector("[data-mermaid-src]") || root.querySelector("script[type='text/plain']");
    const source = dedent(srcEl ? srcEl.textContent : (root.getAttribute("data-source") || ""));
    const accT = /^\s*accTitle\s*:\s*(.+)$/m.exec(source);
    const accD = /^\s*accDescr\s*:\s*(.+)$/m.exec(source) || /accDescr\s*\{([\s\S]*?)\}/.exec(source);
    const title = root.getAttribute("data-title") || (accT && accT[1].trim()) || "다이어그램";
    /* 캡션: 이 그림이 말하는 주장 한 문장. data-caption 이 먼저, 없으면 원문의 accDescr */
    const caption = (root.getAttribute("data-caption") || (accD && accD[1].replace(/\s+/g, " ").trim()) || "");
    const id = ++uid;
    let z = 1, auto = true, nat = null, state = "idle", view = "diagram", dead = false, timer = 0;
    const was = kept.get(root);
    kept.delete(root);
    if (was) { z = was.z; auto = was.auto; }

    root.classList.add("cherrie-mermaid");
    if (srcEl) srcEl.remove();
    root.textContent = "";
    root.setAttribute("role", "group");
    root.setAttribute("aria-label", title);

    /* 머리줄 */
    const head = mk("div", "cherrie-mermaid__head");
    head.appendChild(mk("span", "cherrie-mermaid__title", title));
    const tabs = mk("div", "cherrie-tabs cherrie-tabs--segmented");
    const list = mk("div", "cherrie-tabs__list"); list.setAttribute("role", "tablist"); list.setAttribute("aria-label", `${title} 보기 방식`);
    const tabD = mk("button", "cherrie-tabs__tab", "다이어그램");
    const tabS = mk("button", "cherrie-tabs__tab", "원문");
    [tabD, tabS].forEach((t, i) => {
      t.type = "button"; t.setAttribute("role", "tab");
      t.id = `cherrie-mmd-tab-${id}-${i}`;
    });
    list.appendChild(tabD); list.appendChild(tabS); tabs.appendChild(list); head.appendChild(tabs);

    const tools = mk("div", "cherrie-mermaid__tools");
    const zoomOut = iconBtn("축소", "magnifying-glass-minus", () => { zoomBy(-0.25); });
    const zoomLabel = mk("span", "cherrie-mermaid__zoom", "100%");
    const zoomIn = iconBtn("확대", "magnifying-glass-plus", () => { zoomBy(0.25); });
    const fitBtn = iconBtn("화면에 맞추기", "corners-in", () => { auto = true; fitAll = true; fit(); });
    const zoomGroup = mk("div", "cherrie-mermaid__tools");
    [zoomOut.anchor, zoomLabel, zoomIn.anchor, fitBtn.anchor].forEach(n => { zoomGroup.appendChild(n); });
    const copyBtn = iconBtn("원문 복사", "copy", copy);
    tools.appendChild(zoomGroup); tools.appendChild(mk("span", "cherrie-mermaid__sep")); tools.appendChild(copyBtn.anchor);
    head.appendChild(tools);
    root.appendChild(head);

    /* 본문 */
    const body = mk("div", "cherrie-mermaid__body");
    const viewport = mk("div", "cherrie-mermaid__viewport");
    viewport.tabIndex = 0; viewport.setAttribute("role", "region"); viewport.setAttribute("aria-label", `${title} 그림`);
    const sizer = mk("div", "cherrie-mermaid__sizer");
    const stage = mk("div", "cherrie-mermaid__stage");
    sizer.appendChild(stage); viewport.appendChild(sizer);
    const wait = mk("div", "cherrie-mermaid__wait"); wait.setAttribute("aria-busy", "true");
    wait.appendChild(mk("span", "cherrie-skeleton cherrie-skeleton--title"));
    wait.appendChild(mk("span", "cherrie-skeleton cherrie-skeleton--block"));
    const sr = mk("span", "cherrie-sr-only", "다이어그램을 그리는 중입니다."); wait.appendChild(sr);
    const err = mk("div", "cherrie-mermaid__error"); err.hidden = true;
    const srcPre = mk("pre", "cherrie-mermaid__source", source); srcPre.hidden = true; srcPre.tabIndex = 0;
    srcPre.setAttribute("role", "region"); srcPre.setAttribute("aria-label", `${title} 원문`);
    viewport.hidden = true;
    [wait, viewport, err, srcPre].forEach(n => { body.appendChild(n); });
    root.appendChild(body);
    if (caption) {
      root.classList.add("cherrie-mermaid--captioned");
      root.appendChild(mk("figcaption", "cherrie-mermaid__caption", caption));
    }
    const status = mk("span", "cherrie-mermaid__status"); status.setAttribute("role", "status");
    root.appendChild(status);

    function setView(v, focusTab) {
      view = v;
      const isD = v === "diagram";
      tabD.setAttribute("aria-selected", String(isD)); tabD.tabIndex = isD ? 0 : -1;
      tabS.setAttribute("aria-selected", String(!isD)); tabS.tabIndex = isD ? -1 : 0;
      refreshPanels();
      if (focusTab) (isD ? tabD : tabS).focus();
    }
    /* state: idle(아직 안 그림) · loading · drawn · error. 바깥(캡처 도구·시험)이 그리기가 끝났는지 알 수 있게 data-status 로도 둔다 */
    function refreshPanels() {
      const isD = view === "diagram";
      root.setAttribute("data-status", state);
      wait.hidden = !(isD && (state === "idle" || state === "loading"));
      viewport.hidden = !(isD && state === "drawn");
      err.hidden = !(isD && state === "error");
      srcPre.hidden = isD;
      zoomGroup.hidden = !(isD && state === "drawn");
    }
    tabD.addEventListener("click", () => { setView("diagram"); });
    tabS.addEventListener("click", () => { setView("source"); });
    list.addEventListener("keydown", e => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft" || e.key === "Home" || e.key === "End") {
        e.preventDefault();
        setView(e.key === "ArrowLeft" || e.key === "Home" ? "diagram" : "source", true);
      }
    });

    /* 확대·축소·맞추기 */
    if (root.hasAttribute("data-max")) root.style.setProperty("--_max", root.getAttribute("data-max"));
    const hint = document.createElement("p");
    hint.className = "cherrie-mermaid__overflow-hint";
    hint.textContent = "그림이 넓어 옆으로 넘겨 보아야 합니다(가로 스크롤).";
    viewport.parentNode.insertBefore(hint, viewport.nextSibling);
    function apply() {
      if (!nat) return;
      root.style.setProperty("--_z", String(z));
      sizer.style.width = `${Math.ceil(nat.w * z)}px`;
      sizer.style.height = `${Math.ceil(nat.h * z)}px`;
      // 실제로 가로로 넘칠 때만(계산값 대신 상자의 스크롤 폭으로 판정)
      root.toggleAttribute("data-overflow-x", viewport.scrollWidth - viewport.clientWidth > 24 && !(auto && z < 1)); // 반올림으로 생기는 몇 px 넘침은 무시
      zoomLabel.textContent = `${Math.round(z * 100)}%`;
      zoomOut.button.disabled = z <= 0.25;
      zoomIn.button.disabled = z >= 3;
    }
    /* 저절로 줄이는 한도. 두 렌더러(Mermaid·Armatura) 모두 같다. 이보다 더 줄여야 들어가면 줄이지 않고(100%) 가로 스크롤로 보인다.
       390 폭에서 Mermaid 그림을 61% 로 줄여 13px 상자 글자가 8px 남짓이 되던 것을 막는다(13px × 0.7 ≈ 9px).
       0.85 로 올리면 700 폭에서 76% 로 다 보이던 그림까지 100% + 가로 스크롤이 된다 */
    const READABLE = 0.7;
    let fitAll = was ? was.fitAll : false;   // 「화면에 맞추기」를 눌렀으면 한도 없이 맞춘다(창 크기가 바뀌어도)
    function fit(force = fitAll) {
      if (!nat) return;
      const avail = viewport.clientWidth - 2 * parseFloat(getComputedStyle(viewport).paddingLeft || 0);
      z = Math.max(0.25, Math.min(1, avail > 0 ? avail / nat.w : 1));
      if (!force && z < READABLE) z = 1;
      apply();
    }
    function zoomBy(d) { auto = false; fitAll = false; z = Math.min(3, Math.max(0.25, Math.round((z + d) * 100) / 100)); apply(); }
    viewport.addEventListener("keydown", e => {
      if (e.key === "+" || e.key === "=") zoomBy(0.25);
      else if (e.key === "-") zoomBy(-0.25);
      else if (e.key === "0") { auto = true; fitAll = true; fit(); }
    });
    let ro = null;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(() => { if (auto && state === "drawn" && view === "diagram") fit(); });
      ro.observe(viewport);
    }

    /* 원문 복사 */
    function copy() {
      const ok = () => { flash("원문을 복사했습니다."); };
      const ng = () => {
        setView("source");
        const r = document.createRange(); r.selectNodeContents(srcPre);
        const s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
        flash("복사하지 못했습니다. 선택된 원문을 직접 복사해 주세요.");
      };
      writeClip(source).then(ok, ng);
    }
    function flash(msg) {
      status.textContent = msg;
      const ic = copyBtn.button.querySelector("svg");
      const done = Cherrie.icon("check");
      ic.replaceWith(done);
      clearTimeout(timer);
      timer = setTimeout(() => { status.textContent = ""; done.replaceWith(Cherrie.icon("copy")); }, 1500);
    }

    /* 오류 상자 */
    function showError(e) {
      const raw = (e && (e.str || e.message)) || String(e);
      const m = /line\s+(\d+)/i.exec(raw);
      const line = m ? +m[1] : 0;
      err.textContent = "";
      const box = mk("div", "cherrie-alert cherrie-alert--danger"); box.setAttribute("role", "alert");
      box.appendChild(Cherrie.icon("warning-circle"));
      const b = mk("div", "cherrie-alert__body");
      b.appendChild(mk("div", "cherrie-alert__title", line ? `다이어그램 문법 오류: ${line}번째 줄` : "다이어그램을 그리지 못했습니다"));
      b.appendChild(mk("div", "cherrie-alert__text", "원문을 고친 뒤 다시 확인해 주세요. 아래 메시지에 틀린 자리가 적혀 있습니다."));
      b.appendChild(mk("pre", "cherrie-mermaid__msg", raw.trim()));
      if (line) {
        const rows = source.split("\n"), ex = mk("div", "cherrie-mermaid__excerpt");
        for (let i = Math.max(1, line - 2); i <= Math.min(rows.length, line + 1); i++) {
          const l = mk("span", "cherrie-mermaid__ln", rows[i - 1] || " ");
          l.setAttribute("data-n", String(i));
          if (i === line) l.setAttribute("data-err", "");
          ex.appendChild(l);
        }
        b.appendChild(ex);
      }
      box.appendChild(b); err.appendChild(box);
      state = "error";
      refreshPanels();
    }

    function cleanLeftovers(rid) {
      [rid, `d${rid}`].forEach(x => { const n = document.getElementById(x); if (n) n.remove(); });
    }

    /* 그리기 */
    /* Armatura 렌더: 흐름도·상태도·시퀀스의 일부 문법은 Diagram 규칙대로 직접 그린다.
       data-renderer="mermaid" 면 건너뛰고, 지원 밖이면 null 이 와서 아래 Mermaid 렌더로 간다 */
    const forced = (root.getAttribute("data-renderer") || "").toLowerCase() === "mermaid";
    let own = null; // "armatura" 로 그렸으면 그 이름
    function tryOwn() {
      if (forced || !source.trim() || !(window.Cherrie && Cherrie.diagram && Cherrie.diagram.fromMermaid)) return Promise.resolve(null);
      const o = { caption };
      const dt = root.getAttribute("data-title");
      if (dt) o.title = dt;
      return Promise.resolve(Cherrie.diagram.fromMermaid(source, o)).catch(() => null);
    }
    function showOwn(fig) {
      if (dead) return;
      const svg = fig.querySelector("svg");
      const meta = fig.__armaturaDiagram || {};
      const w = meta.width || 600, h = meta.height || 300;
      svg.setAttribute("width", String(w)); svg.setAttribute("height", String(h));
      svg.style.cssText = `width:${w}px;height:${h}px;max-width:none;min-width:0`;
      const wrap = mk("div", "cherrie-diagram cherrie-diagram--bare cherrie-diagram--rendered");
      wrap.setAttribute("data-renderer", "armatura");
      wrap.appendChild(svg);
      stage.innerHTML = ""; stage.appendChild(wrap);
      if (meta.overBudget && !root.querySelector(".cherrie-diagram__budget")) {
        const note = mk("p", "cherrie-text cherrie-text--caption cherrie-text--subtle cherrie-diagram__budget", "노드가 많습니다 — 개요와 세부로 나눠 그리기를 권합니다");
        note.style.padding = "0 var(--cherrie-space-16) var(--cherrie-space-12)";
        root.insertBefore(note, status);
      }
      own = "armatura";
      root.setAttribute("data-renderer-used", "armatura");
      nat = { w, h };
      const first = state !== "drawn";
      state = "drawn";
      refreshPanels();
      if (first) { stage.classList.remove("cherrie-mermaid__rendered"); void stage.offsetWidth; stage.classList.add("cherrie-mermaid__rendered"); }
      /* 칸보다 조금 넓은 그림(70% 이상으로 줄여 들어가는 그림)은 칸에 맞춰 줄인다. 글자가 70% 밑으로 작아질 만큼 넓은 그림은
         읽을 수 있는 크기를 지켜 100%로 두고 가로로 넘긴다. 「화면에 맞추기」를 누르면 그때는 끝까지 줄인다 */
      auto = true; fit();
    }

    function draw() {
      if (dead) return;
      if (own === "armatura") return; // 클래스로 칠해져 테마가 바뀌어도 다시 그릴 필요가 없다
      if (state === "idle") state = "loading";
      return tryOwn().then(fig => {
        if (dead) return;
        if (fig) { showOwn(fig); return; }
        root.setAttribute("data-renderer-used", "mermaid");
        return drawMermaid();
      });
    }

    function drawMermaid() {
      if (dead) return;
      if (!window.mermaid) {
        showError(new Error("다이어그램 라이브러리(mermaid)를 불러오지 못했습니다. 원문 탭에서 내용을 볼 수 있습니다."));
        return;
      }
      if (!source.trim()) { showError(new Error("그릴 내용이 없습니다.")); return; }
      return enqueue(() => {
        const rid = `cherrie-mmd-svg-${id}-${++uid}`;
        const key = `${themeOf(root)}\u0000${source}`;
        if (cache[key]) return Promise.resolve({ svg: cache[key] }).then(onDrawn);
        try {
          window.mermaid.initialize(config(root));
        } catch (e) { /* 이미 초기화됐으면 그대로 */ }
        return Promise.resolve(window.mermaid.parse(source)).then(() => window.mermaid.render(rid, source)).then(out => {
          cleanLeftovers(rid);
          cache[key] = out.svg;
          return onDrawn(out);
        }).catch(e => {
          cleanLeftovers(rid);
          showError(e);
        });
        function onDrawn(out) {
          if (dead) return;
          stage.innerHTML = out.svg;
          const svg = stage.querySelector("svg");
          const vb = svg && svg.viewBox && svg.viewBox.baseVal;
          const w = vb && vb.width ? vb.width : parseFloat(svg.getAttribute("width")) || 600;
          const h = vb && vb.height ? vb.height : parseFloat(svg.getAttribute("height")) || 300;
          svg.setAttribute("width", String(w)); svg.setAttribute("height", String(h));
          svg.style.maxWidth = "none";
          /* 그림은 하나의 이미지로 읽힌다. accTitle 이 있으면 라이브러리가 단 제목·설명 연결을 그대로 쓴다 */
          svg.setAttribute("role", "img");
          if (!svg.getAttribute("aria-labelledby")) svg.setAttribute("aria-label", caption ? `${title}. ${caption}` : title);
          nat = { w, h };
          const first = state !== "drawn";
          state = "drawn";
          refreshPanels();
          if (first) { stage.classList.remove("cherrie-mermaid__rendered"); void stage.offsetWidth; stage.classList.add("cherrie-mermaid__rendered"); }
          if (auto) fit(); else apply();
        }
      });
    }

    let io = null;
    const entry = { root, redraw() { if (state !== "idle" && !dead) draw(); } };
    instances = instances.filter(i => i.root.isConnected);
    instances.push(entry);
    setView(was ? was.view : "diagram");
    refreshPanels();
    if (window.IntersectionObserver) {
      io = new IntersectionObserver(items => {
        if (items.some(i => i.isIntersecting)) { io.disconnect(); io = null; draw(); }
      }, { rootMargin: "200px" });
      io.observe(root);
    } else draw();

    root.__armaturaMermaid = { redraw: draw, source() { return source; } };

    return function cleanup() {
      dead = true; clearTimeout(timer);
      if (io) io.disconnect();
      if (ro) ro.disconnect();
      instances = instances.filter(x => x !== entry);
      kept.set(root, { view, z, auto, fitAll });
      /* 같은 요소가 문서에 다시 붙으면 setup 이 다시 돈다. 그린 칸을 걷고 원문 요소를 되돌려 둔다 */
      root.textContent = "";
      if (srcEl) root.appendChild(srcEl);
      delete root.__armaturaMermaid;
    };
  });

  /* data-theme 이 바뀌면 그 상자 안에서 이미 그린 것을 새 색으로 다시 그린다.
     쪽(html)뿐 아니라 Example 캔버스처럼 안쪽 상자의 테마가 바뀌어도 그 안 그림만 다시 그린다 */
  function redrawWithin(box) {
    instances = instances.filter(i => i.root.isConnected);
    instances.slice().forEach(i => { if (!box || box.contains(i.root)) i.redraw(); });
  }
  new MutationObserver(records => {
    const boxes = records.map(r => r.target);
    if (boxes.includes(document.documentElement)) redrawWithin(null);
    else boxes.forEach(redrawWithin);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"], subtree: true });
  /* 시스템 자동 모드(data-theme 없음)에서 운영체제 테마가 바뀌면 다시 그린다 */
  if (window.matchMedia) {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const onScheme = () => {
      instances = instances.filter(i => i.root.isConnected);
      instances.slice().forEach(i => { if (!i.root.closest("[data-theme]")) i.redraw(); });
    };
    if (mq.addEventListener) mq.addEventListener("change", onScheme);
  }

  Cherrie.mermaid = {
    /* 코드로 그리는 쪽: 요소를 만들어 붙이면 data-cherrie 로 자동 연결된다 */
    create(source, opts) {
      opts ??= {};
      const el = document.createElement("figure");
      el.setAttribute("data-cherrie", "mermaid");
      if (opts.title) el.setAttribute("data-title", opts.title);
      if (opts.renderer) el.setAttribute("data-renderer", opts.renderer);
      const s = document.createElement("script");
      s.type = "text/plain";s.setAttribute("data-mermaid-src", "");s.textContent = source;
      el.appendChild(s);
      return el;
    },
    redrawAll() { instances.slice().forEach(i => { i.redraw(); }); }
  };
})();
