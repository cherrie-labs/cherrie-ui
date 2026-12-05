/* Field — 제출 시 빈 필수 칸에 오류 문장과 흔들림. */
(function () {
  var ALERT = '<i class="ui-icon" data-icon="warning-circle"></i>';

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

  /* 오류 문장: 비었으면 data-error-missing, 꼴이 틀리면 data-error-invalid, 둘 다 없으면 data-error, 그것도 없으면 기본 문장 */
  function message(input) {
    var empty = input.value.trim() === "";
    var own = input.getAttribute(empty ? "data-error-missing" : "data-error-invalid");
    if (own) return own;
    var custom = input.getAttribute("data-error");
    if (custom) return custom;
    return empty ? "필수 항목입니다. 값을 입력해 주세요." : "형식이 올바르지 않습니다. 다시 확인해 주세요.";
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
  /* 필수 칸은 비면 틀림. 모든 칸은 값이 있을 때 꼴(type·pattern·min·max·길이)이 틀리면 틀림 */
  function bad(input) {
    if (input.value.trim() === "") return input.required;
    return !!(input.validity && !input.validity.valid);
  }

  Armatura.register("field-validate", function (form) {
    form.noValidate = true;
    function fields() {
      return Array.prototype.slice.call(form.querySelectorAll("input, select, textarea")).filter(function (f) {
        if (f.disabled || f.type === "hidden" || f.type === "submit" || f.type === "button") return false;
        if (f.type === "checkbox" || f.type === "radio") return f.required;
        return f.required || f.willValidate;
      });
    }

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
