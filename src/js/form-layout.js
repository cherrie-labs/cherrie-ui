/* FormLayout — 오류 요약의 링크가 해당 칸으로 포커스를 옮긴다.
   마크업: <form class="ui-form-layout" data-ui="form-layout"> 안에 <div class="ui-alert ui-alert--danger ui-form-layout__summary" role="alert" tabindex="-1" hidden>.
   요약 목록의 <a href="#칸id"> 를 누르면 그 칸으로 스크롤하고 포커스를 둔다.
   Armatura.formLayout.showSummary(form, [{ id, message }]) 가 요약을 채우고 보이고 포커스를 요약으로 옮긴다. hideSummary(form) 로 숨긴다. */
(function () {
  function summaryOf(form) {
    return form.querySelector(".ui-form-layout__summary");
  }

  function focusField(id) {
    var f = document.getElementById(id);
    if (!f) return false;
    f.scrollIntoView({ block: "center", behavior: Armatura.motion.reduced() ? "auto" : "smooth" });
    f.focus({ preventScroll: true });
    return true;
  }

  function showSummary(form, errors) {
    var box = summaryOf(form);
    var list = box && box.querySelector(".ui-form-layout__errors");
    if (!box || !list) return;
    list.textContent = "";
    errors.forEach(function (er) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + er.id;
      a.textContent = er.message;
      li.appendChild(a);
      list.appendChild(li);
    });
    var title = box.querySelector(".ui-alert__title");
    if (title) title.textContent = "입력을 확인해 주세요. 오류가 " + errors.length + "개 있습니다";
    box.hidden = false;
    box.focus();
  }

  function hideSummary(form) {
    var box = summaryOf(form);
    if (box) box.hidden = true;
  }

  Armatura.register("form-layout", function (form) {
    function onClick(e) {
      var a = e.target.closest && e.target.closest(".ui-form-layout__errors a[href^='#']");
      if (!a || !form.contains(a)) return;
      if (focusField(a.getAttribute("href").slice(1))) e.preventDefault();
    }
    form.addEventListener("click", onClick);
    return function cleanup() { form.removeEventListener("click", onClick); };
  });

  Armatura.formLayout = { focusField: focusField, showSummary: showSummary, hideSummary: hideSummary };
})();
