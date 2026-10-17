/* Markdown — marked 로 HTML 로 바꾸고 DOMPurify 로 정화한 뒤에만 넣는다.
   DOMPurify 가 없으면 렌더를 거부하고 원문을 글자로 보인다. 정화 없이 innerHTML 에 넣는 길은 없다. */
(function () {
  var warned = {};
  function warn(key, msg) { if (!warned[key]) { warned[key] = 1; if (window.console) console.warn("Armatura.markdown: " + msg); } }

  function slug(text, used) {
    var base = text.trim().toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").replace(/\s+/g, "-") || "section";
    var s = base, n = 1;
    while (used[s]) s = base + "-" + (++n);
    used[s] = 1;
    return s;
  }

  function mk(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }

  function refuse(el, source, why) {
    el.classList.add("ui-prose", "ui-prose--raw");
    el.textContent = source;
    el.setAttribute("data-rendered", "refused");
    warn(why, why === "dompurify"
      ? "window.DOMPurify 가 없어 렌더를 거부했습니다. 정화 없이 HTML 을 넣지 않습니다. 원문을 글자로 보입니다."
      : "window.marked 가 없어 렌더하지 못했습니다. 원문을 글자로 보입니다.");
  }

  function decorate(el, mermaidRenderer) {
    /* 제목: id 와 앵커 */
    var used = {};
    [].forEach.call(el.querySelectorAll("h1, h2, h3, h4"), function (h) {
      var id = slug(h.textContent, used);
      h.id = id;
      var a = mk("a", "ui-prose__anchor");
      a.href = "#" + id; a.textContent = "#";
      a.setAttribute("aria-label", "이 제목 링크: " + h.textContent.trim());
      h.appendChild(a);
    });
    /* 표: 가로 스크롤 상자 */
    [].forEach.call(el.querySelectorAll("table"), function (t) {
      if (t.parentNode.classList.contains("ui-prose__scroll")) return;
      var w = mk("div", "ui-prose__scroll");
      t.parentNode.insertBefore(w, t); w.appendChild(t);
    });
    /* 그림: 제목(title)이 있으면 figure + figcaption */
    [].forEach.call(el.querySelectorAll("p > img[title]"), function (img) {
      var p = img.parentNode;
      if (p.childNodes.length !== 1) return;
      var fig = mk("figure"), cap = mk("figcaption");
      cap.textContent = img.getAttribute("title");
      img.removeAttribute("title");
      fig.appendChild(img); fig.appendChild(cap);
      p.parentNode.replaceChild(fig, p);
    });
    /* 코드 블록: mermaid 는 뷰어로, 나머지는 CodeBlock 으로 */
    [].forEach.call(el.querySelectorAll("pre > code"), function (code) {
      var pre = code.parentNode;
      if (pre.closest(".ui-code-block, .ui-mermaid")) return;
      var m = /(?:^|\s)language-([\w+#-]+)/.exec(code.className || "");
      var lang = m ? m[1] : "";
      var text = code.textContent;
      var fig;
      if (lang === "mermaid") {
        /* Mermaid 틀(탭·확대·복사)이 있으면 그 안에서 Armatura 렌더를 먼저 시도한다. 틀이 없으면 Diagram 그림만 직접 넣는다.
           data-mermaid-renderer="mermaid" (글 요소) 또는 render 의 mermaid: "mermaid" 옵션이면 Mermaid 로 강제 */
        var rend = (mermaidRenderer || el.getAttribute("data-mermaid-renderer") || "").toLowerCase();
        if (Armatura.mermaid) fig = Armatura.mermaid.create(text, rend === "mermaid" ? { renderer: "mermaid" } : {});
        else if (rend !== "mermaid" && Armatura.diagram && Armatura.diagram.fromMermaid) {
          Armatura.diagram.fromMermaid(text, {}).then(function (d) { if (d && pre.parentNode) pre.parentNode.replaceChild(d, pre); });
          return;
        } else return;
      } else {
        fig = mk("figure", "ui-code-block");
        fig.setAttribute("data-ui", "code-block");
        if (lang) fig.setAttribute("data-lang", lang);
        var p2 = mk("pre"), c2 = mk("code");
        c2.textContent = text; p2.appendChild(c2); fig.appendChild(p2);
      }
      pre.parentNode.replaceChild(fig, pre);
    });
  }

  /* 변환 → 정화 → 넣기. opts.sanitize 는 DOMPurify 설정 객체(허용을 더할 때). 정화를 끌 수는 없다. */
  function render(el, source, opts) {
    el = Armatura.byId(el);
    if (!el) return;
    source = String(source == null ? "" : source);
    opts = opts || {};
    if (!window.DOMPurify || typeof window.DOMPurify.sanitize !== "function") { refuse(el, source, "dompurify"); return; }
    if (!window.marked) { refuse(el, source, "marked"); return; }
    if (opts.sanitize === false) warn("nosan", "sanitize: false 는 지원하지 않습니다. 항상 정화합니다.");
    var html = typeof window.marked.parse === "function" ? window.marked.parse(source, { gfm: true }) : window.marked(source);
    var cfg = (opts.sanitize && typeof opts.sanitize === "object") ? opts.sanitize : {};
    var clean = window.DOMPurify.sanitize(html, cfg);
    el.classList.remove("ui-prose--raw");
    el.classList.add("ui-prose");
    el.innerHTML = clean;
    el.setAttribute("data-rendered", "true");
    decorate(el, opts.mermaid);
    Armatura.init(el);
  }

  /* data-ui="markdown": 요소 속 <script type="text/markdown"> 또는 data-source 를 그린다 */
  Armatura.register("markdown", function (el) {
    var s = el.querySelector("script[type='text/markdown']");
    var src = s ? s.textContent : el.getAttribute("data-source");
    if (src == null) return;
    if (s) s.remove();
    render(el, src.replace(/^\n+|\s+$/g, ""), {});
  });

  Armatura.markdown = { render: render };
})();
