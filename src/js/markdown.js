/* Markdown — marked 로 HTML 로 바꾸고 DOMPurify 로 정화한 뒤에만 넣는다.
   DOMPurify 가 없으면 렌더를 거부하고 원문을 글자로 보인다. 정화 없이 innerHTML 에 넣는 길은 없다. */
(() => {
  const warned = {};
  function warn(key, msg) { if (!warned[key]) { warned[key] = 1; if (window.console) console.warn(`Cherrie.markdown: ${msg}`); } }

  function slug(text, used) {
    const base = text.trim().toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").replace(/\s+/g, "-") || "section";
    let s = base, n = 1;
    while (used[s]) s = `${base}-${++n}`;
    used[s] = 1;
    return s;
  }

  function mk(tag, cls) { const e = document.createElement(tag); if (cls) e.className = cls; return e; }

  function refuse(el, source, why) {
    el.classList.add("cherrie-prose", "cherrie-prose--raw");
    el.textContent = source;
    el.setAttribute("data-rendered", "refused");
    warn(why, why === "dompurify"
      ? "window.DOMPurify 가 없어 렌더를 거부했습니다. 정화 없이 HTML 을 넣지 않습니다. 원문을 글자로 보입니다."
      : "window.marked 가 없어 렌더하지 못했습니다. 원문을 글자로 보입니다.");
  }

  function decorate(el, mermaidRenderer) {
    /* 제목: id 와 앵커 */
    const used = {};
    [].forEach.call(el.querySelectorAll("h1, h2, h3, h4"), h => {
      const id = slug(h.textContent, used);
      h.id = id;
      const a = mk("a", "cherrie-prose__anchor");
      a.href = `#${id}`; a.textContent = "#";
      a.setAttribute("aria-label", `이 제목 링크: ${h.textContent.trim()}`);
      h.appendChild(a);
    });
    /* 표: 가로 스크롤 상자 */
    [].forEach.call(el.querySelectorAll("table"), t => {
      if (t.parentNode.classList.contains("cherrie-prose__scroll")) return;
      const w = mk("div", "cherrie-prose__scroll");
      t.parentNode.insertBefore(w, t); w.appendChild(t);
    });
    /* 그림: 제목(title)이 있으면 figure + figcaption */
    [].forEach.call(el.querySelectorAll("p > img[title]"), img => {
      const p = img.parentNode;
      if (p.childNodes.length !== 1) return;
      const fig = mk("figure"), cap = mk("figcaption");
      cap.textContent = img.getAttribute("title");
      img.removeAttribute("title");
      fig.appendChild(img); fig.appendChild(cap);
      p.parentNode.replaceChild(fig, p);
    });
    /* 글 사이 그림과 링크의 제목(title)은 말풍선에만 보여 휴대폰에서 읽을 수 없다.
       제목을 지우고 요소 바로 뒤에 「(설명)」 글자로 붙인다. 링크 글자와 같은 제목은 그냥 지운다 */
    [].forEach.call(el.querySelectorAll("img[title], a[title]"), node => {
      const t = node.getAttribute("title").trim();
      node.removeAttribute("title");
      if (!t || t === node.textContent.trim()) return;
      const note = mk("span", "cherrie-prose__title-note");
      note.textContent = ` (${t})`;
      node.parentNode.insertBefore(note, node.nextSibling);
    });
    /* 코드 블록: mermaid 는 뷰어로, 나머지는 CodeBlock 으로 */
    [].forEach.call(el.querySelectorAll("pre > code"), code => {
      const pre = code.parentNode;
      if (pre.closest(".cherrie-code-block, .cherrie-mermaid")) return;
      const m = /(?:^|\s)language-([\w+#-]+)/.exec(code.className || "");
      const lang = m ? m[1] : "";
      const text = code.textContent;
      let fig;
      if (lang === "mermaid") {
        /* Mermaid 틀(탭·확대·복사)이 있으면 그 안에서 Armatura 렌더를 먼저 시도한다. 틀이 없으면 Diagram 그림만 직접 넣는다.
           data-mermaid-renderer="mermaid" (글 요소) 또는 render 의 mermaid: "mermaid" 옵션이면 Mermaid 로 강제 */
        const rend = (mermaidRenderer || el.getAttribute("data-mermaid-renderer") || "").toLowerCase();
        if (Cherrie.mermaid) fig = Cherrie.mermaid.create(text, rend === "mermaid" ? { renderer: "mermaid" } : {});
        else if (rend !== "mermaid" && Cherrie.diagram && Cherrie.diagram.fromMermaid) {
          Cherrie.diagram.fromMermaid(text, {}).then(d => { if (d && pre.parentNode) pre.parentNode.replaceChild(d, pre); });
          return;
        } else return;
      } else {
        fig = mk("figure", "cherrie-code-block");
        fig.setAttribute("data-cherrie", "code-block");
        if (lang) fig.setAttribute("data-lang", lang);
        const p2 = mk("pre"), c2 = mk("code");
        c2.textContent = text; p2.appendChild(c2); fig.appendChild(p2);
      }
      pre.parentNode.replaceChild(fig, pre);
    });
  }

  /* 변환 → 정화 → 넣기. opts.sanitize 는 DOMPurify 설정 객체(허용을 더할 때). 정화를 끌 수는 없다. */
  function render(el, source, opts) {
    el = Cherrie.byId(el);
    if (!el) return;
    source = String(source == null ? "" : source);
    opts = opts || {};
    if (!window.DOMPurify || typeof window.DOMPurify.sanitize !== "function") { refuse(el, source, "dompurify"); return; }
    if (!window.marked) { refuse(el, source, "marked"); return; }
    if (opts.sanitize === false) warn("nosan", "sanitize: false 는 지원하지 않습니다. 항상 정화합니다.");
    const html = typeof window.marked.parse === "function" ? window.marked.parse(source, { gfm: true }) : window.marked(source);
    const cfg = (opts.sanitize && typeof opts.sanitize === "object") ? opts.sanitize : {};
    const clean = window.DOMPurify.sanitize(html, cfg);
    el.classList.remove("cherrie-prose--raw");
    el.classList.add("cherrie-prose");
    el.innerHTML = clean;
    el.setAttribute("data-rendered", "true");
    decorate(el, opts.mermaid);
    Cherrie.init(el);
  }

  /* data-cherrie="markdown": 요소 속 <script type="text/markdown"> 또는 data-source 를 그린다 */
  Cherrie.register("markdown", el => {
    const s = el.querySelector("script[type='text/markdown']");
    const src = s ? s.textContent : el.getAttribute("data-source");
    if (src == null) return;
    if (s) s.remove();
    render(el, src.replace(/^\n+|\s+$/g, ""), {});
  });

  Cherrie.markdown = { render };
})();
