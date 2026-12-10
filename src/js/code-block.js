/* CodeBlock — 머리줄(파일·언어·복사), 줄 나누기(번호·강조·diff), 펼치기.
   window.hljs 가 있으면 칠하고, 없으면 칠하지 않은 채로 둔다. 뼈대는 라이브러리에 기대지 않는다. */
(() => {
  const NAMES = {
    js: "JavaScript", javascript: "JavaScript", jsx: "JSX", ts: "TypeScript", typescript: "TypeScript", tsx: "TSX",
    css: "CSS", html: "HTML", xml: "XML", json: "JSON", py: "Python", python: "Python",
    sh: "Bash", bash: "Bash", shell: "Bash", zsh: "Bash", diff: "Diff", sql: "SQL", yaml: "YAML", yml: "YAML",
    md: "Markdown", markdown: "Markdown", plaintext: "텍스트", text: "텍스트", txt: "텍스트",
    nohighlight: "텍스트", "no-highlight": "텍스트", plain: "텍스트", none: "텍스트"
  };
  /* 목록에 없는 언어는 첫 글자만 대문자로 보인다(rust → Rust). 내부 값을 통째로 대문자로 바꿔 「NOHIGHLIGHT」처럼 새어 나오지 않게 한다 */
  function nameOf(lang) {
    if (!lang) return "";
    return NAMES[lang.toLowerCase()] || lang.charAt(0).toUpperCase() + lang.slice(1);
  }
  let uid = 0;

  /* 복사: 권한 창이 열린 채 답이 없는 환경에서도 1초 뒤엔 글자 선택으로 넘어간다 */
  function writeClip(text) {
    if (!(navigator.clipboard && navigator.clipboard.writeText)) return Promise.reject(new Error("no clipboard"));
    return Promise.race([
      navigator.clipboard.writeText(text),
      new Promise((_, no) => { setTimeout(() => { no(new Error("timeout")); }, 1000); })
    ]);
  }

  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  function langOf(el, code) {
    const l = el.getAttribute("data-lang");
    if (l) return l.toLowerCase();
    const m = /(?:^|\s)(?:language|lang)-([\w+#-]+)/.exec((code && code.className) || "");
    return m ? m[1].toLowerCase() : "";
  }

  function parseRanges(spec) {
    const set = {};
    String(spec || "").split(",").forEach(part => {
      const m = /^\s*(\d+)(?:\s*-\s*(\d+))?\s*$/.exec(part);
      if (!m) return;
      const a = +m[1], b = m[2] ? +m[2] : a;
      for (let i = a; i <= b && i - a < 5000; i++) set[i] = true;
    });
    return set;
  }

  /* 칠한 HTML 을 줄로 나눈다. 줄을 넘어 열려 있는 span 은 줄마다 닫고 다시 연다. */
  function splitHtml(html) {
    const lines = [];
    let cur = "";
    const stack = [];
    html.split(/(<span[^>]*>|<\/span>|\n)/).forEach(t => {
      if (t === "\n") { lines.push(cur + stack.map(() => "</span>").join("")); cur = stack.join(""); }
      else if (t === "</span>") { stack.pop(); cur += t; }
      else if (t.slice(0, 5) === "<span") { stack.push(t); cur += t; }
      else cur += t;
    });
    lines.push(cur);
    return lines;
  }

  function trimText(text) {
    text = text.replace(/\r\n?/g, "\n").replace(/^\n/, "");
    return text.replace(/(\n[ \t]*)+$/, "");
  }

  function highlight(text, lang) {
    const h = window.hljs;
    if (h && lang && h.getLanguage && h.getLanguage(lang)) {
      try { return h.highlight(text, { language: lang, ignoreIllegals: true }).value; } catch (e) { /* 칠하지 않고 둔다 */ }
    }
    return esc(text);
  }

  /* 인라인 코드 칩 뒤 글자 묶기: 칩(cherrie-code, 글 속 code)은 줄 안 상자라 브라우저가 그 앞뒤를 줄바꿈 자리로 본다.
     그래서 「surface / ,」, 「TopNav / 의」처럼 칩 바로 뒤에 붙은 쉼표·조사가 다음 줄 첫머리로 떨어질 수 있다.
     칩(칩 하나만 담은 링크면 그 링크)과 바로 뒤에 붙은 글자 조각(다음 빈칸까지)을 .cherrie-code-glue 로 감싼다. 이미 감쌌으면 두지 않는다 */
  function glueCode(code) {
    if (code.closest("pre, .cherrie-code-glue")) return;
    const p = code.parentElement;
    const host = p && p.localName === "a" && p.children.length === 1 && p.textContent.trim() === code.textContent.trim() ? p : code;
    if (host.parentElement && host.parentElement.classList.contains("cherrie-code-glue")) return;
    const next = host.nextSibling;
    if (!next || next.nodeType !== 3) return;
    const m = /^\S+/.exec(next.nodeValue);
    if (!m) return;
    if (m[0].length < next.nodeValue.length) next.splitText(m[0].length);
    const span = document.createElement("span");
    span.className = "cherrie-code-glue";
    host.before(span);
    span.append(host, next);
  }
  Cherrie.register("code-glue", glueCode, { selector: ".cherrie-code, .cherrie-prose :not(pre) > code" });

  Cherrie.register("code-block", root => {
    const pre = root.querySelector("pre");
    if (!pre) return;
    const code = pre.querySelector("code") || pre;
    const source = trimText(code.textContent || "");
    const lang = langOf(root, code);
    const diff = root.hasAttribute("data-diff") || lang === "diff";
    const paintLang = lang === "diff" ? (root.getAttribute("data-diff-lang") || "") : lang;
    const hl = parseRanges(root.getAttribute("data-highlight"));

    /* 줄 나누기 */
    const rows = source.split("\n"), signs = [];
    let text = source;
    if (diff) {
      const stripped = rows.map(r => {
        const c = r.charAt(0);
        let kind = "ctx";
        if (/^(\+\+\+|---) /.test(r) || /^@@/.test(r) || /^diff /.test(r) || /^index /.test(r)) { signs.push({ kind: "hunk", sign: "" }); return r; }
        if (c === "+") kind = "add"; else if (c === "-") kind = "del"; else if (c !== " ") { signs.push({ kind: "ctx", sign: " " }); return r; }
        signs.push({ kind, sign: c === "+" || c === "-" ? c : " " });
        return r.slice(1);
      });
      text = stripped.join("\n");
    }
    const lines = splitHtml(highlight(text, paintLang));

    const frag = document.createDocumentFragment();
    lines.forEach((html, i) => {
      const s = document.createElement("span");
      s.className = "cherrie-code-block__line";
      let prefix = "";
      if (diff) {
        const d = signs[i] || { kind: "ctx", sign: " " };
        s.setAttribute("data-diff", d.kind);
        if (d.kind !== "hunk") prefix = `<span class="cherrie-code-block__sign" aria-hidden="true">${d.sign === " " ? " " : d.sign}</span>`;
      }
      if (hl[i + 1]) s.setAttribute("data-hl", "");
      s.innerHTML = prefix + html;
      frag.appendChild(s);
    });
    /* 줄은 display:block 이라 줄바꿈 글자를 따로 넣지 않는다(넣으면 빈 줄이 생긴다). 복사 단추는 원문을 쓴다 */
    code.textContent = "";
    code.appendChild(frag);
    if (lang && !/\blanguage-/.test(code.className)) code.classList.add(`language-${lang}`);
    root.style.setProperty("--_digits", String(Math.max(2, String(lines.length).length)));
    if (root.hasAttribute("data-numbered")) root.classList.add("cherrie-code-block--numbered");
    if (root.hasAttribute("data-wrap")) root.classList.add("cherrie-code-block--wrap");

    /* 뼈대: 머리줄 + 본문 */
    let body = root.querySelector(".cherrie-code-block__body");
    if (!body) { body = document.createElement("div"); body.className = "cherrie-code-block__body"; pre.parentNode.insertBefore(body, pre); body.appendChild(pre); }
    pre.tabIndex = 0;
    pre.setAttribute("role", "region");
    const file = root.getAttribute("data-file");
    const label = root.getAttribute("data-lang-label") || nameOf(lang);
    pre.setAttribute("aria-label", `${file || label || "코드"} 코드`);

    let copyBtn = null, status = null, head = null;
    if (!root.querySelector(".cherrie-code-block__head") && root.getAttribute("data-head") !== "false") {
      head = document.createElement("figcaption");
      head.className = "cherrie-code-block__head";
      if (file) { const f = document.createElement("span"); f.className = "cherrie-code-block__file"; f.textContent = file; head.appendChild(f); }
      if (label) { const l = document.createElement("span"); l.className = "cherrie-code-block__lang"; l.textContent = label; head.appendChild(l); }
      if (root.getAttribute("data-copy") !== "false") {
        copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "cherrie-btn cherrie-btn--text cherrie-btn--sm cherrie-code-block__copy";
        const ic = document.createElement("span"); ic.className = "cherrie-code-block__copy-icon";
        ic.appendChild(Cherrie.icon("copy")); ic.appendChild(Cherrie.icon("check"));
        const tx = document.createElement("span"); tx.className = "cherrie-code-block__copy-label"; tx.textContent = "복사";
        copyBtn.appendChild(ic); copyBtn.appendChild(tx);
        head.appendChild(copyBtn);
      }
      root.insertBefore(head, body);
    } else {
      copyBtn = root.querySelector(".cherrie-code-block__copy");
    }
    status = document.createElement("span");
    status.className = "cherrie-code-block__status"; status.setAttribute("role", "status");
    root.appendChild(status);

    let timer = 0;
    function flash(msg, labelText, ok) {
      if (!copyBtn) { status.textContent = msg; return; }
      const tx = copyBtn.querySelector(".cherrie-code-block__copy-label");
      if (ok) copyBtn.setAttribute("data-copied", "");
      if (tx) tx.textContent = labelText;
      status.textContent = msg;
      clearTimeout(timer);
      timer = setTimeout(() => {
        copyBtn.removeAttribute("data-copied");
        if (tx) tx.textContent = "복사";
        status.textContent = "";
      }, 1500);
    }
    function selectAll() {
      const r = document.createRange(); r.selectNodeContents(code);
      const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
    }
    function copy() {
      const done = () => { flash("코드를 복사했습니다.", "복사했습니다", true); };
      const fail = () => { selectAll(); flash("복사하지 못했습니다. 선택된 글자를 직접 복사해 주세요.", "선택했습니다"); };
      writeClip(source).then(done, fail);
    }
    if (copyBtn) copyBtn.addEventListener("click", copy);

    /* 펼치기 */
    const maxAttr = parseInt(root.getAttribute("data-max-height"), 10);
    let more = null;
    function setupCollapse() {
      if (!maxAttr) return;
      root.style.setProperty("--_max", `${maxAttr}px`);
      if (pre.scrollHeight <= maxAttr + 2) return;
      root.setAttribute("data-collapsible", ""); root.setAttribute("data-collapsed", "");
      if (!pre.id) pre.id = `cherrie-code-${++uid}`;
      more = document.createElement("div"); more.className = "cherrie-code-block__more";
      const b = document.createElement("button");
      b.type = "button"; b.className = "cherrie-btn cherrie-btn--text cherrie-btn--sm";
      b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-controls", pre.id);
      const t = document.createElement("span"); t.textContent = "펼치기";
      b.appendChild(t); b.appendChild(Cherrie.icon("caret-down"));
      b.addEventListener("click", () => {
        const open = b.getAttribute("aria-expanded") !== "true";
        b.setAttribute("aria-expanded", String(open));
        if (open) root.removeAttribute("data-collapsed"); else root.setAttribute("data-collapsed", "");
        t.textContent = open ? "접기" : "펼치기";
      });
      more.appendChild(b); root.appendChild(more);
    }
    setupCollapse();

    /* 같은 요소가 문서에 다시 붙으면 setup 이 다시 돈다. 줄로 나눈 코드를 원문 글자로 되돌리고 지은 칸을 걷는다 */
    return function cleanup() {
      clearTimeout(timer);
      if (copyBtn) copyBtn.removeEventListener("click", copy);
      code.textContent = source;
      status.remove();
      if (head) head.remove();
      if (more) { more.remove(); root.removeAttribute("data-collapsible"); root.removeAttribute("data-collapsed"); }
    };
  });
})();
