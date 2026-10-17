/* MetadataList — 복사가 성공한 뒤에만 체크를 보인다. */
(function () {
  var states = new WeakMap();
  Armatura.register("metadata-list", function (root) {
    var timers = new Map();
    function restore(button) {
      clearTimeout(timers.get(button)); timers.delete(button);
      button.removeAttribute("data-copied");
      if (button.hasAttribute("data-copy-label")) button.setAttribute("aria-label", button.getAttribute("data-copy-label"));
      var icon = button.querySelector(".ui-icon"); if (icon) icon.replaceWith(Armatura.icon("copy"));
    }
    function copy(button) {
      var value = button.getAttribute("data-copy");
      if (value === null || !navigator.clipboard || !navigator.clipboard.writeText) { restore(button); status("이 환경에서는 복사할 수 없습니다. 값을 선택해 직접 복사해 주세요."); return Promise.resolve(false); }
      return navigator.clipboard.writeText(value).then(function () {
        var original = button.getAttribute("data-copy-label") || button.getAttribute("aria-label") || "값 복사";
        button.setAttribute("data-copy-label", original);
        button.setAttribute("data-copied", "true"); button.setAttribute("aria-label", "복사했습니다");
        var icon = button.querySelector(".ui-icon"); if (icon) icon.replaceWith(Armatura.icon("check"));
        status("복사했습니다.");
        clearTimeout(timers.get(button));
        timers.set(button, setTimeout(function () { restore(button); }, 1500));
        return true;
      }, function () { restore(button); status("복사하지 못했습니다. 값을 선택해 직접 복사해 주세요."); return false; });
    }
    var live = document.createElement("span"); live.className = "ui-sr-only"; live.setAttribute("role", "status");
    root.insertAdjacentElement("afterend", live);
    function status(message) { live.textContent = message; }
    function click(e) { var button = e.target.closest("button[data-copy]"); if (button && root.contains(button)) copy(button); }
    root.addEventListener("click", click); states.set(root, copy);
    return function () { root.removeEventListener("click", click); timers.forEach(clearTimeout); states.delete(root); live.remove(); };
  });
  Armatura.metadataList = { copy: function (button) { button = Armatura.byId(button); var root = button && button.closest('[data-ui~="metadata-list"]'); return root && states.has(root) ? states.get(root)(button) : Promise.resolve(false); } };
})();
