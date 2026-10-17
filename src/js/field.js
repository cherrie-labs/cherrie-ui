/* Field — 제출 시 빈 필수 칸에 오류 문장과 흔들림. */
(function () {
  var ALERT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>';

  function errorBox(input) {
    var field = input.closest(".ui-field");
    var box = field && field.querySelector(".ui-field__error");
    if (!box) {
      box = document.createElement("div");
      box.className = "ui-field__error";
      box.id = (input.id || "ui-field-" + Math.random().toString(36).slice(2, 7)) + "-err";
      box.innerHTML = ALERT + "<span></span>";
      var anchor = input.closest(".ui-input-wrap, .ui-select-wrap") || input;
      anchor.insertAdjacentElement("afterend", box);
    }
    var ids = (input.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
    if (box.id && ids.indexOf(box.id) < 0) { ids.push(box.id); input.setAttribute("aria-describedby", ids.join(" ")); }
    return box;
  }

  function message(input) {
    var custom = input.getAttribute("data-error");
    if (custom) return custom;
    return input.value.trim() === "" ? "필수 항목입니다. 값을 입력해 주세요." : "형식이 올바르지 않습니다. 다시 확인해 주세요.";
  }

  function mark(input) {
    var box = errorBox(input);
    box.querySelector("span").textContent = message(input);
    box.hidden = false;
    input.setAttribute("aria-invalid", "true");
  }
  function clear(input) {
    input.removeAttribute("aria-invalid");
    var field = input.closest(".ui-field");
    var box = field && field.querySelector(".ui-field__error");
    if (box) box.hidden = true;
  }
  function bad(input) {
    return input.value.trim() === "" || (input.validity && !input.validity.valid && input.value !== "");
  }

  Armatura.register("field-validate", function (form) {
    form.noValidate = true;
    function fields() { return Array.prototype.slice.call(form.querySelectorAll("input[required],select[required],textarea[required]")); }

    function onSubmit(e) {
      var invalid = fields().filter(function (f) {
        var isBad = f.type === "checkbox" || f.type === "radio" ? !f.checked : bad(f);
        if (isBad) mark(f); else clear(f);
        return isBad;
      });
      if (!invalid.length) return;
      e.preventDefault();
      invalid[0].focus();
      invalid.forEach(function (f) {
        var target = f.closest(".ui-input-wrap, .ui-select-wrap") || f;
        Armatura.motion.replay(target, "ui-shake");
      });
    }
    function onInput(e) {
      var f = e.target;
      if (!f.getAttribute || f.getAttribute("aria-invalid") !== "true") return;
      var isBad = f.type === "checkbox" || f.type === "radio" ? !f.checked : bad(f);
      if (!isBad) clear(f);
    }
    form.addEventListener("submit", onSubmit);
    form.addEventListener("input", onInput);
    form.addEventListener("change", onInput);
    return function () {
      form.removeEventListener("submit", onSubmit);
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onInput);
    };
  });
})();
