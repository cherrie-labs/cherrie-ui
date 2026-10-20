/* Dialog — <dialog class="ui-overlay"> 를 모달로 연다. 바깥 비활성·포커스 가두기·연 요소로 복귀·Esc 는 브라우저가 한다.
   여는 단추 data-ui-open="id", 닫는 단추 data-ui-close, 막을 누르면 닫힌다. */
(function () {
  function isDialog(el) {
    return !!el && el.tagName === "DIALOG" && el.classList.contains("ui-overlay") && !el.classList.contains("ui-overlay--drawer");
  }

  function open(idOrEl) {
    var dlg = Armatura.byId(idOrEl);
    if (!isDialog(dlg) || !Armatura.modal.open(dlg)) return;
    var first = dlg.querySelector("[data-autofocus]");
    if (first) first.focus();
    dlg.dispatchEvent(new CustomEvent("ui-dialog-open", { bubbles: true }));
  }

  function close(idOrEl) {
    Armatura.modal.close(Armatura.byId(idOrEl));
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-ui-open]");
    if (!t) return;
    var dlg = document.getElementById(t.getAttribute("data-ui-open"));
    if (isDialog(dlg)) { e.preventDefault(); open(dlg); }
  });

  Armatura.register("dialog", function (dlg) {
    if (!isDialog(dlg)) return null;
    var unbind = Armatura.modal.bind(dlg, function () { close(dlg); });
    function onClick(e) {
      var c = e.target.closest && e.target.closest("[data-ui-close]");
      if (c && c.closest("dialog") === dlg) close(dlg);
    }
    function onClose() { dlg.dispatchEvent(new CustomEvent("ui-dialog-close", { bubbles: true })); }
    dlg.addEventListener("click", onClick);
    dlg.addEventListener("close", onClose);
    return function cleanup() {
      unbind();
      dlg.removeEventListener("click", onClick);
      dlg.removeEventListener("close", onClose);
    };
  });
  Armatura.dialog = { open: open, close: close };
})();
