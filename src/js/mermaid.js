/* Mermaid — window.mermaid 가 있으면 그린다. 엄격 모드(securityLevel strict)·테마 변수는 현재 CSS 변수에서 읽는다.
   화면에 들어올 때 그리고, data-theme 이 바뀌면 다시 그린다. */
(function () {
  var uid = 0;
  var instances = [];
  var queue = Promise.resolve();
  var cache = {}; // 테마+원문 → 그린 svg. 같은 원문을 다시 그릴 때(글 미리보기) 아낀다
  var cvs = document.createElement("canvas");
  cvs.width = cvs.height = 1;
  var cx = cvs.getContext("2d", { willReadFrequently: true });

  /* 복사: 권한 창이 열린 채 답이 없는 환경에서도 1초 뒤엔 글자 선택으로 넘어간다 */
  function writeClip(text) {
    if (!(navigator.clipboard && navigator.clipboard.writeText)) return Promise.reject(new Error("no clipboard"));
    return Promise.race([
      navigator.clipboard.writeText(text),
      new Promise(function (_, no) { setTimeout(function () { no(new Error("timeout")); }, 1000); })
    ]);
  }

  function enqueue(fn) {
    var run = queue.then(fn, fn);
    queue = run.then(function () {}, function () {});
    return run;
  }

  /* 토큰 값(oklch 일 수 있다)을 라이브러리가 읽는 #rrggbb 로 바꾼다 */
  function hex(probe, prop, token) {
    probe.style[prop] = "var(--" + token + ")";
    var c = getComputedStyle(probe)[prop];
    cx.clearRect(0, 0, 1, 1);
    cx.fillStyle = "#000000";
    cx.fillStyle = c;
    cx.fillRect(0, 0, 1, 1);
    var d = cx.getImageData(0, 0, 1, 1).data;
    return "#" + [d[0], d[1], d[2]].map(function (n) { return (n < 16 ? "0" : "") + n.toString(16); }).join("");
  }

  function themeVariables(host) {
    var probe = document.createElement("span");
    probe.style.cssText = "position:absolute;width:0;height:0;visibility:hidden";
    host.appendChild(probe);
    function c(t) { return hex(probe, "color", t); }
    var font = getComputedStyle(host).getPropertyValue("--font-sans").trim() || "sans-serif";
    var v = {
      darkMode: false,
      background: c("surface"), fontFamily: font, fontSize: "14px",
      primaryColor: c("accent-soft"), primaryTextColor: c("text"), primaryBorderColor: c("accent"),
      secondaryColor: c("surface-sunken"), secondaryTextColor: c("text"), secondaryBorderColor: c("border-strong"),
      tertiaryColor: c("surface"), tertiaryTextColor: c("text"), tertiaryBorderColor: c("border-strong"),
      mainBkg: c("accent-soft"), nodeBorder: c("accent"), nodeTextColor: c("text"), textColor: c("text"),
      lineColor: c("border-strong"), clusterBkg: c("surface-sunken"), clusterBorder: c("border-strong"),
      titleColor: c("text"), edgeLabelBackground: c("surface"),
      noteBkgColor: c("warning-soft"), noteTextColor: c("text"), noteBorderColor: c("warning"),
      actorBkg: c("accent-soft"), actorBorder: c("accent"), actorTextColor: c("text"), actorLineColor: c("border-strong"),
      signalColor: c("text"), signalTextColor: c("text"),
      labelBoxBkgColor: c("surface-sunken"), labelBoxBorderColor: c("border-strong"), labelTextColor: c("text"), loopTextColor: c("text"),
      activationBkgColor: c("accent-soft"), activationBorderColor: c("accent"),
      sequenceNumberColor: c("text-on-accent"),
      stateBkg: c("accent-soft"), altBackground: c("surface-sunken"), compositeBackground: c("surface-sunken"),
      compositeTitleBackground: c("surface-sunken"), transitionColor: c("border-strong"), specialStateColor: c("text-2"),
      labelColor: c("text"), stateLabelColor: c("text"), transitionLabelColor: c("text"), compositeBorder: c("border-strong"), innerEndBackground: c("accent"), nodeBkg: c("accent-soft"), errorBkgColor: c("danger-soft"), errorTextColor: c("danger-text")
    };
    host.removeChild(probe);
    return v;
  }

  function dedent(text) {
    var lines = text.replace(/\r\n?/g, "\n").replace(/^\n+|\s+$/g, "").split("\n");
    var min = Infinity;
    lines.forEach(function (l) { if (l.trim()) min = Math.min(min, /^[ \t]*/.exec(l)[0].length); });
    if (!isFinite(min) || !min) return lines.join("\n");
    return lines.map(function (l) { return l.slice(min); }).join("\n");
  }

  function mk(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function iconBtn(label, icon, onClick) {
    var anchor = mk("span", "ui-tooltip-anchor");
    anchor.setAttribute("data-ui", "tooltip");
    var b = mk("button", "ui-btn ui-btn--ghost ui-btn--sm ui-btn--icon");
    b.type = "button"; b.setAttribute("aria-label", label);
    b.appendChild(Armatura.icon(icon));
    b.addEventListener("click", onClick);
    anchor.appendChild(b);
    anchor.appendChild(mk("span", "ui-tooltip", label));
    return { anchor: anchor, button: b };
  }

  Armatura.register("mermaid", function (root) {
    var srcEl = root.querySelector("[data-mermaid-src]") || root.querySelector("script[type='text/plain']");
    var source = dedent(srcEl ? srcEl.textContent : (root.getAttribute("data-source") || ""));
    var title = root.getAttribute("data-title") || "다이어그램";
    var id = ++uid;
    var z = 1, auto = true, nat = null, state = "idle", view = "diagram", dead = false, timer = 0;

    root.classList.add("ui-mermaid");
    if (srcEl) srcEl.remove();
    root.textContent = "";
    root.setAttribute("role", "group");
    root.setAttribute("aria-label", title);

    /* 머리줄 */
    var head = mk("div", "ui-mermaid__head");
    head.appendChild(mk("span", "ui-mermaid__title", title));
    var tabs = mk("div", "ui-tabs ui-tabs--segmented");
    var list = mk("div", "ui-tabs__list"); list.setAttribute("role", "tablist"); list.setAttribute("aria-label", title + " 보기 방식");
    var tabD = mk("button", "ui-tabs__tab", "다이어그램");
    var tabS = mk("button", "ui-tabs__tab", "원문");
    [tabD, tabS].forEach(function (t, i) {
      t.type = "button"; t.setAttribute("role", "tab");
      t.id = "ui-mmd-tab-" + id + "-" + i;
    });
    list.appendChild(tabD); list.appendChild(tabS); tabs.appendChild(list); head.appendChild(tabs);

    var tools = mk("div", "ui-mermaid__tools");
    var zoomOut = iconBtn("축소", "magnifying-glass-minus", function () { zoomBy(-0.25); });
    var zoomLabel = mk("span", "ui-mermaid__zoom", "100%");
    var zoomIn = iconBtn("확대", "magnifying-glass-plus", function () { zoomBy(0.25); });
    var fitBtn = iconBtn("화면에 맞추기", "corners-in", function () { auto = true; fit(); });
    var zoomGroup = mk("div", "ui-mermaid__tools");
    [zoomOut.anchor, zoomLabel, zoomIn.anchor, fitBtn.anchor].forEach(function (n) { zoomGroup.appendChild(n); });
    var copyBtn = iconBtn("원문 복사", "copy", copy);
    tools.appendChild(zoomGroup); tools.appendChild(mk("span", "ui-mermaid__sep")); tools.appendChild(copyBtn.anchor);
    head.appendChild(tools);
    root.appendChild(head);

    /* 본문 */
    var body = mk("div", "ui-mermaid__body");
    var viewport = mk("div", "ui-mermaid__viewport");
    viewport.tabIndex = 0; viewport.setAttribute("role", "region"); viewport.setAttribute("aria-label", title + " 그림");
    var sizer = mk("div", "ui-mermaid__sizer");
    var stage = mk("div", "ui-mermaid__stage");
    sizer.appendChild(stage); viewport.appendChild(sizer);
    var wait = mk("div", "ui-mermaid__wait"); wait.setAttribute("aria-busy", "true");
    wait.appendChild(mk("span", "ui-skeleton ui-skeleton--title"));
    wait.appendChild(mk("span", "ui-skeleton ui-skeleton--block"));
    var sr = mk("span", "ui-sr-only", "다이어그램을 그리는 중입니다."); wait.appendChild(sr);
    var err = mk("div", "ui-mermaid__error"); err.hidden = true;
    var srcPre = mk("pre", "ui-mermaid__source", source); srcPre.hidden = true; srcPre.tabIndex = 0;
    srcPre.setAttribute("role", "region"); srcPre.setAttribute("aria-label", title + " 원문");
    viewport.hidden = true;
    [wait, viewport, err, srcPre].forEach(function (n) { body.appendChild(n); });
    root.appendChild(body);
    var status = mk("span", "ui-mermaid__status"); status.setAttribute("role", "status");
    root.appendChild(status);

    function setView(v, focusTab) {
      view = v;
      var isD = v === "diagram";
      tabD.setAttribute("aria-selected", String(isD)); tabD.tabIndex = isD ? 0 : -1;
      tabS.setAttribute("aria-selected", String(!isD)); tabS.tabIndex = isD ? -1 : 0;
      refreshPanels();
      if (focusTab) (isD ? tabD : tabS).focus();
    }
    /* state: idle(아직 안 그림) · loading · drawn · error */
    function refreshPanels() {
      var isD = view === "diagram";
      wait.hidden = !(isD && (state === "idle" || state === "loading"));
      viewport.hidden = !(isD && state === "drawn");
      err.hidden = !(isD && state === "error");
      srcPre.hidden = isD;
      zoomGroup.hidden = !(isD && state === "drawn");
    }
    tabD.addEventListener("click", function () { setView("diagram"); });
    tabS.addEventListener("click", function () { setView("source"); });
    list.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft" || e.key === "Home" || e.key === "End") {
        e.preventDefault();
        setView(e.key === "ArrowLeft" || e.key === "Home" ? "diagram" : "source", true);
      }
    });

    /* 확대·축소·맞추기 */
    function apply() {
      if (!nat) return;
      root.style.setProperty("--_z", String(z));
      sizer.style.width = Math.ceil(nat.w * z) + "px";
      sizer.style.height = Math.ceil(nat.h * z) + "px";
      zoomLabel.textContent = Math.round(z * 100) + "%";
      zoomOut.button.disabled = z <= 0.25;
      zoomIn.button.disabled = z >= 3;
    }
    function fit() {
      if (!nat) return;
      var avail = viewport.clientWidth - 2 * parseFloat(getComputedStyle(viewport).paddingLeft || 0);
      z = Math.max(0.25, Math.min(1, avail > 0 ? avail / nat.w : 1));
      apply();
    }
    function zoomBy(d) { auto = false; z = Math.min(3, Math.max(0.25, Math.round((z + d) * 100) / 100)); apply(); }
    viewport.addEventListener("keydown", function (e) {
      if (e.key === "+" || e.key === "=") zoomBy(0.25);
      else if (e.key === "-") zoomBy(-0.25);
      else if (e.key === "0") { auto = true; fit(); }
    });
    var ro = null;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(function () { if (auto && state === "drawn" && view === "diagram") fit(); });
      ro.observe(viewport);
    }

    /* 원문 복사 */
    function copy() {
      var ok = function () { flash("원문을 복사했습니다."); };
      var ng = function () {
        setView("source");
        var r = document.createRange(); r.selectNodeContents(srcPre);
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
        flash("복사하지 못했습니다. 선택된 원문을 직접 복사해 주세요.");
      };
      writeClip(source).then(ok, ng);
    }
    function flash(msg) {
      status.textContent = msg;
      var ic = copyBtn.button.querySelector("svg");
      var done = Armatura.icon("check");
      ic.replaceWith(done);
      clearTimeout(timer);
      timer = setTimeout(function () { status.textContent = ""; done.replaceWith(Armatura.icon("copy")); }, 1500);
    }

    /* 오류 상자 */
    function showError(e) {
      var raw = (e && (e.str || e.message)) || String(e);
      var m = /line\s+(\d+)/i.exec(raw);
      var line = m ? +m[1] : 0;
      err.textContent = "";
      var box = mk("div", "ui-alert ui-alert--danger"); box.setAttribute("role", "alert");
      box.appendChild(Armatura.icon("warning-circle"));
      var b = mk("div", "ui-alert__body");
      b.appendChild(mk("div", "ui-alert__title", line ? "다이어그램 문법 오류: " + line + "번째 줄" : "다이어그램을 그리지 못했습니다"));
      b.appendChild(mk("div", "ui-alert__text", "원문을 고친 뒤 다시 확인해 주세요. 아래 메시지에 틀린 자리가 적혀 있습니다."));
      b.appendChild(mk("pre", "ui-mermaid__msg", raw.trim()));
      if (line) {
        var rows = source.split("\n"), ex = mk("div", "ui-mermaid__excerpt");
        for (var i = Math.max(1, line - 2); i <= Math.min(rows.length, line + 1); i++) {
          var l = mk("span", "ui-mermaid__ln", rows[i - 1] || " ");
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
      [rid, "d" + rid].forEach(function (x) { var n = document.getElementById(x); if (n) n.remove(); });
    }

    /* 그리기 */
    function draw() {
      if (dead) return;
      if (state === "idle") state = "loading";
      if (!window.mermaid) {
        showError(new Error("다이어그램 라이브러리(mermaid)를 불러오지 못했습니다. 원문 탭에서 내용을 볼 수 있습니다."));
        return;
      }
      if (!source.trim()) { showError(new Error("그릴 내용이 없습니다.")); return; }
      return enqueue(function () {
        var rid = "ui-mmd-svg-" + id + "-" + (++uid);
        var key = (document.documentElement.getAttribute("data-theme") || "light") + "\u0000" + source;
        if (cache[key]) return Promise.resolve({ svg: cache[key] }).then(onDrawn);
        try {
          window.mermaid.initialize({ startOnLoad: false, securityLevel: "strict", theme: "base", themeVariables: themeVariables(root), fontFamily: getComputedStyle(root).getPropertyValue("--font-sans").trim() || undefined });
        } catch (e) { /* 이미 초기화됐으면 그대로 */ }
        return Promise.resolve(window.mermaid.parse(source)).then(function () {
          return window.mermaid.render(rid, source);
        }).then(function (out) {
          cleanLeftovers(rid);
          cache[key] = out.svg;
          return onDrawn(out);
        }).catch(function (e) {
          cleanLeftovers(rid);
          showError(e);
        });
        function onDrawn(out) {
          if (dead) return;
          stage.innerHTML = out.svg;
          var svg = stage.querySelector("svg");
          var vb = svg && svg.viewBox && svg.viewBox.baseVal;
          var w = vb && vb.width ? vb.width : parseFloat(svg.getAttribute("width")) || 600;
          var h = vb && vb.height ? vb.height : parseFloat(svg.getAttribute("height")) || 300;
          svg.setAttribute("width", String(w)); svg.setAttribute("height", String(h));
          svg.style.maxWidth = "none";
          nat = { w: w, h: h };
          var first = state !== "drawn";
          state = "drawn";
          refreshPanels();
          if (first) { stage.classList.remove("ui-mermaid__rendered"); void stage.offsetWidth; stage.classList.add("ui-mermaid__rendered"); }
          if (auto) fit(); else apply();
        }
      });
    }

    var io = null;
    var entry = { root: root, redraw: function () { if (state !== "idle" && !dead) draw(); } };
    instances = instances.filter(function (i) { return i.root.isConnected; });
    instances.push(entry);
    setView("diagram");
    refreshPanels();
    if (window.IntersectionObserver) {
      io = new IntersectionObserver(function (items) {
        if (items.some(function (i) { return i.isIntersecting; })) { io.disconnect(); io = null; draw(); }
      }, { rootMargin: "200px" });
      io.observe(root);
    } else draw();

    root.__armaturaMermaid = { redraw: draw, source: function () { return source; } };

    return function cleanup() {
      dead = true; clearTimeout(timer);
      if (io) io.disconnect();
      if (ro) ro.disconnect();
      instances = instances.filter(function (x) { return x !== entry; });
    };
  });

  /* data-theme 이 바뀌면 이미 그린 것을 새 색으로 다시 그린다 */
  new MutationObserver(function () {
    instances = instances.filter(function (i) { return i.root.isConnected; });
    instances.slice().forEach(function (i) { i.redraw(); });
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  Armatura.mermaid = {
    /* 코드로 그리는 쪽: 요소를 만들어 붙이면 data-ui 로 자동 연결된다 */
    create: function (source, opts) {
      opts = opts || {};
      var el = document.createElement("figure");
      el.setAttribute("data-ui", "mermaid");
      if (opts.title) el.setAttribute("data-title", opts.title);
      var s = document.createElement("script");
      s.type = "text/plain"; s.setAttribute("data-mermaid-src", ""); s.textContent = source;
      el.appendChild(s);
      return el;
    },
    redrawAll: function () { instances.slice().forEach(function (i) { i.redraw(); }); }
  };
})();
