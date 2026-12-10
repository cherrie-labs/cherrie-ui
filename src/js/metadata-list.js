/* MetadataList — 복사가 성공한 뒤에만 체크를 보인다. */
(() => {
  const states = new WeakMap();
  Cherrie.register("metadata-list", root => {
    const timers = new Map();
    function restore(button) {
      clearTimeout(timers.get(button)); timers.delete(button);
      button.removeAttribute("data-copied");
      if (button.hasAttribute("data-copy-label")) button.setAttribute("aria-label", button.getAttribute("data-copy-label"));
      const icon = button.querySelector(".cherrie-icon"); if (icon) icon.replaceWith(Cherrie.icon("copy"));
    }
    function copy(button) {
      const value = button.getAttribute("data-copy");
      if (value === null || !navigator.clipboard || !navigator.clipboard.writeText) { restore(button); status("이 환경에서는 복사할 수 없습니다. 값을 선택해 직접 복사해 주세요."); return Promise.resolve(false); }
      return navigator.clipboard.writeText(value).then(() => {
        const original = button.getAttribute("data-copy-label") || button.getAttribute("aria-label") || "값 복사";
        button.setAttribute("data-copy-label", original);
        button.setAttribute("data-copied", "true"); button.setAttribute("aria-label", "복사했습니다");
        const icon = button.querySelector(".cherrie-icon"); if (icon) icon.replaceWith(Cherrie.icon("check"));
        status("복사했습니다.");
        clearTimeout(timers.get(button));
        timers.set(button, setTimeout(() => { restore(button); }, 1500));
        return true;
      }, () => { restore(button); status("복사하지 못했습니다. 값을 선택해 직접 복사해 주세요."); return false; });
    }
    const live = document.createElement("span"); live.className = "cherrie-sr-only"; live.setAttribute("role", "status");
    root.insertAdjacentElement("afterend", live);
    function status(message) { live.textContent = message; }
    function click(e) { const button = e.target.closest("button[data-copy]"); if (button && root.contains(button)) copy(button); }
    root.addEventListener("click", click); states.set(root, copy);
    return () => { root.removeEventListener("click", click); timers.forEach(clearTimeout); states.delete(root); live.remove(); };
  });
  Cherrie.metadataList = { copy(button) { button = Cherrie.byId(button); const root = button && button.closest('[data-cherrie~="metadata-list"]'); return root && states.has(root) ? states.get(root)(button) : Promise.resolve(false); } };
})();
