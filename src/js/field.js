/* Field — 제출 시 틀린 칸에 오류 문장과 흔들림.
   <form data-cherrie="field-validate">. 검사는 document 의 capture 단계에서 submit 을 먼저 듣는다.
   틀린 칸이 있으면 submit 을 멈추고(preventDefault + stopImmediatePropagation) 폼에 cherrie-field-validate:invalid 를 올린다.
   모두 맞으면 cherrie-field-validate:valid 를 올리고 submit 은 그대로 이어진다 — 제품의 submit 처리기는 검사를 통과한 경우에만 불린다.
   다른 부품(DateInput·NumberInput 등)이 입력 칸에 setCustomValidity 로 건 오류도 틀림으로 본다. */
(() => {
  const ALERT = '<i class="cherrie-icon" data-icon="warning-circle"></i>';

  function errorBox(input) {
    const field = input.closest(".cherrie-field");
    let box = field && field.querySelector(".cherrie-field__error");
    if (!box) {
      box = document.createElement("div");
      box.className = "cherrie-field__error";
      box.id = `${input.id || `cherrie-field-${Math.random().toString(36).slice(2, 7)}`}-err`;
      box.innerHTML = `${ALERT}<span></span>`;
    }
    /* 오류 문장은 필드 묶음의 맨 끝(도움말 아래)이다. 묶음이 없으면 칸(체크박스는 label.cherrie-check) 바로 뒤 */
    const anchor = input.closest(".cherrie-check, .cherrie-radio, .cherrie-input-wrap, .cherrie-select-wrap") || input;
    Cherrie.fieldError.place(box, field, anchor);
    const ids = (input.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
    if (box.id && !ids.includes(box.id)) { ids.push(box.id); input.setAttribute("aria-describedby", ids.join(" ")); }
    return box;
  }

  /* 오류 문장: 다른 부품이 setCustomValidity 로 건 문장이 먼저. 비었으면 data-error-missing, 꼴이 틀리면 data-error-invalid, 둘 다 없으면 data-error, 그것도 없으면 기본 문장 */
  function message(input) {
    if (input.validity && input.validity.customError && input.validationMessage) return input.validationMessage;
    /* 체크박스·라디오는 값이 늘 있으므로(on) 체크 여부와 valueMissing 으로 「비었음」을 가린다 */
    const empty = input.type === "checkbox" || input.type === "radio" ? !input.checked : (input.value.trim() === "" || !!(input.validity && input.validity.valueMissing));
    const own = input.getAttribute(empty ? "data-error-missing" : "data-error-invalid");
    if (own) return own;
    const custom = input.getAttribute("data-error");
    if (custom) return custom;
    return empty ? "필수 항목입니다. 값을 입력해 주세요." : "형식이 올바르지 않습니다. 다시 확인해 주세요.";
  }

  function mark(input) {
    const box = errorBox(input);
    box.querySelector("span").textContent = message(input);
    box.hidden = false;
    input.setAttribute("aria-invalid", "true");
  }
  function clear(input) {
    input.removeAttribute("aria-invalid");
    const field = input.closest(".cherrie-field");
    const box = field && field.querySelector(".cherrie-field__error");
    /* 같은 묶음의 다른 칸이 아직 틀렸으면 문장을 남긴다.
       Select 트리거는 원본 select 의 aria-invalid 를 한 박자 늦게(MutationObserver) 따라 하므로 세지 않는다 */
    if (box && !(field.querySelector('[aria-invalid="true"]:not(.cherrie-select__trigger)'))) box.hidden = true;
  }
  /* 필수 칸은 비면 틀림. 모든 칸은 값이 있을 때 꼴(type·pattern·min·max·길이)이 틀리면 틀림 */
  function bad(input) {
    if (input.validity && input.validity.customError) return true;
    if (input.value.trim() === "") return input.required;
    return !!(input.validity && !input.validity.valid);
  }

  Cherrie.register("field-validate", form => {
    form.noValidate = true;
    function fields() {
      return Array.prototype.slice.call(form.querySelectorAll("input, select, textarea")).filter(f => {
        if (f.disabled || f.type === "hidden" || f.type === "submit" || f.type === "button") return false;
        if (f.type === "checkbox" || f.type === "radio") return f.required;
        return f.required || f.willValidate;
      });
    }

    function onSubmit(e) {
      if (e.target !== form) return;
      if (e.submitter && e.submitter.formNoValidate) return;
      const invalid = fields().filter(f => {
        const isBad = f.type === "checkbox" || f.type === "radio" ? !f.checked : bad(f);
        if (isBad) mark(f); else clear(f);
        return isBad;
      });
      if (!invalid.length) {
        form.dispatchEvent(new CustomEvent("cherrie-field-validate:valid", { bubbles: true }));
        return;
      }
      /* 폼 자신과 그 뒤 듣개(제품의 submit 처리기)에 닿기 전에 멈춘다 */
      e.preventDefault();
      e.stopImmediatePropagation();
      invalid[0].focus();
      form.dispatchEvent(new CustomEvent("cherrie-field-validate:invalid", { bubbles: true, detail: { fields: invalid } }));
      invalid.forEach(f => {
        const target = f.closest(".cherrie-input-wrap, .cherrie-select-wrap") || f;
        Cherrie.motion.replay(target, "cherrie-shake");
      });
    }
    function onInput(e) {
      const f = e.target;
      if (!f.getAttribute || f.getAttribute("aria-invalid") !== "true") return;
      const isBad = f.type === "checkbox" || f.type === "radio" ? !f.checked : bad(f);
      if (!isBad) clear(f);
    }
    document.addEventListener("submit", onSubmit, true);
    form.addEventListener("input", onInput);
    form.addEventListener("change", onInput);
    return () => {
      document.removeEventListener("submit", onSubmit, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onInput);
    };
  });
})();
