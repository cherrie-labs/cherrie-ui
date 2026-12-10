/* CodeBlock 동작 — 복사와 펼치기. 그리기(code-block.js)가 단 data-cherrie-part 로 조작부를 찾는다.
   뿌리에 위임으로 붙으므로 그리기보다 먼저 붙어도 된다. 헤드리스에서는 코어 code-block 이 같은 일을 한다. */
(() => {
  /* 복사: 권한 창이 열린 채 답이 없는 환경에서도 1초 뒤엔 글자 선택으로 넘어간다 */
  function writeClip(text) {
    if (!(navigator.clipboard && navigator.clipboard.writeText)) return Promise.reject(new Error("no clipboard"));
    return Promise.race([
      navigator.clipboard.writeText(text),
      new Promise((_, no) => { setTimeout(() => { no(new Error("timeout")); }, 1000); })
    ]);
  }
  const part = (root, name) => root.querySelector(`[data-cherrie-part="${name}"]`);

  /* 코드 칸의 가로 넘침 표시(data-overflow-start·end). 00-core 의 넘침 감시를 쓴다 */
  Cherrie.register("code-block-overflow", pre => { Cherrie.overflow.watch(pre); }, { selector: ".cherrie-code-block pre" });

  Cherrie.register("code-block-actions", root => {
    let timer = 0;
    function flash(msg, labelText, ok) {
      const copyBtn = part(root, "copy"), status = part(root, "status");
      const tx = part(root, "copy-label");
      if (copyBtn && ok) copyBtn.setAttribute("data-copied", "");
      if (copyBtn && tx) tx.textContent = labelText;
      if (status) status.textContent = msg;
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (copyBtn) copyBtn.removeAttribute("data-copied");
        if (copyBtn && tx) tx.textContent = "복사";
        if (status) status.textContent = "";
      }, 1500);
    }
    function selectAll() {
      const code = root.querySelector("pre code") || root.querySelector("pre");
      if (!code) return;
      const r = document.createRange(); r.selectNodeContents(code);
      const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
    }
    function copy() {
      const source = Cherrie.codeBlock.source(root);
      const done = () => { flash("코드를 복사했습니다.", "복사했습니다", true); };
      const fail = () => { selectAll(); flash("복사하지 못했습니다. 선택된 글자를 직접 복사해 주세요.", "선택했습니다"); };
      (source === null ? Promise.reject(new Error("not drawn")) : writeClip(source)).then(done, fail);
    }
    function toggle(b) {
      const open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", String(open));
      if (open) root.removeAttribute("data-collapsed"); else root.setAttribute("data-collapsed", "");
      const t = part(b, "expand-label");
      if (t) t.textContent = open ? "접기" : "펼치기";
    }
    function click(e) {
      const hit = e.target.closest("[data-cherrie-part]");
      if (!hit || !root.contains(hit)) return;
      const name = hit.getAttribute("data-cherrie-part");
      const owner = name === "copy" || name === "expand" ? hit : hit.closest('[data-cherrie-part="copy"], [data-cherrie-part="expand"]');
      if (!owner) return;
      if (owner.getAttribute("data-cherrie-part") === "copy") copy(); else toggle(owner);
    }
    root.addEventListener("click", click);
    return () => { root.removeEventListener("click", click); clearTimeout(timer); };
  }, { selector: ".cherrie-code-block" });
})();
