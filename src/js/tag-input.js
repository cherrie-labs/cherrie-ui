/* TagInput — 자유 입력 태그 (Tokenizer). Enter·쉼표로 태그를 만들고, 붙여넣은 글은 쉼표·줄바꿈으로 나눈다.
   마크업: <div class="ui-tag-input" data-ui="tag-input" data-name="폼이름" data-max="5" data-validate="email"> 안에
   .ui-tag-input__control > input.ui-tag-input__input. 제안 목록은 <select class="ui-tag-input__source" hidden>. */
(function () {
  var inst = new WeakMap();
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setup(root) {
    var LB = Armatura.listbox;
    var control = root.querySelector(".ui-tag-input__control");
    var input = root.querySelector(".ui-tag-input__input");
    if (!control || !input) return null;
    var src = root.querySelector(".ui-tag-input__source");
    var suggestions = LB.parseSource(src);
    var max = parseInt(root.getAttribute("data-max") || "0", 10);
    var kind = root.getAttribute("data-validate") || "";
    var pattern = root.getAttribute("data-pattern") ? new RegExp(root.getAttribute("data-pattern")) : null;
    var invalidText = root.getAttribute("data-invalid-text") || "";
    var name = root.getAttribute("data-name") || input.getAttribute("name");
    input.removeAttribute("name");
    var basePlaceholder = input.getAttribute("placeholder") || "";
    var customValidator = null;
    var tags = [];           // { text, error }
    var transient = "";      // 중복·상한 안내(다음 입력에서 사라진다)
    var field = root.closest(".ui-field");

    var values = document.createElement("span");
    values.hidden = true;
    root.appendChild(values);

    // 오류 문장 자리: 같은 ui-field 안의 .ui-field__error 를 쓰고, 없으면 만든다.
    var errBox = field && field.querySelector(".ui-field__error");
    if (!errBox) {
      errBox = document.createElement("div");
      errBox.className = "ui-field__error";
      errBox.hidden = true;
      errBox.id = (input.id || "ui-ti-" + Math.random().toString(36).slice(2, 7)) + "-err";
      errBox.setAttribute("role", "alert");
      errBox.appendChild(Armatura.icon("warning-circle"));
      errBox.appendChild(document.createElement("span"));
      if (field) field.appendChild(errBox); else root.insertAdjacentElement("afterend", errBox);
    }
    var ids = (input.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
    if (errBox.id && ids.indexOf(errBox.id) < 0) { ids.push(errBox.id); input.setAttribute("aria-describedby", ids.join(" ")); }

    var hasList = suggestions.length > 0;
    var lb = null;
    if (hasList) {
      input.setAttribute("role", "combobox");
      input.setAttribute("autocomplete", "off");
      lb = LB.create({
        input: input, anchor: root, id: (input.id || "ui-ti-" + Math.random().toString(36).slice(2, 7)) + "-list",
        onOpen: function () { renderList(); },
        onSelect: function (opt) { addMany([opt.label], true); input.value = ""; renderList(); }
      });
    }

    function inactive() { return input.disabled || input.readOnly; }
    function normalize(t) { return t.replace(/\s+/g, " ").trim(); }

    function validate(text) {
      if (customValidator) { var c = customValidator(text); if (c) return String(c); }
      if (kind === "email" && !EMAIL.test(text)) return invalidText || "“" + text + "”은(는) 이메일 주소 형식이 아닙니다. name@example.com 처럼 입력해 주세요.";
      if (pattern && !pattern.test(text)) return invalidText || "“" + text + "”은(는) 형식이 맞지 않습니다. 다시 확인해 주세요.";
      return "";
    }

    function renderList() {
      if (!lb) return;
      var q = input.value;
      var have = {};
      tags.forEach(function (t) { have[t.text.toLowerCase()] = true; });
      var items = LB.filter(suggestions, q).filter(function (o) { return !have[o.label.toLowerCase()]; });
      lb.render(items, { query: q, emptyText: "추천할 항목이 없습니다" });
    }

    function drawTags() {
      Array.prototype.slice.call(control.querySelectorAll(".ui-tag-input__tag")).forEach(function (n) { n.remove(); });
      tags.forEach(function (t, i) {
        var n = document.createElement("span");
        n.className = "ui-tag ui-tag-input__tag";
        if (t.error) n.setAttribute("aria-invalid", "true");
        var txt = document.createElement("span");
        txt.className = "ui-tag__text";
        txt.textContent = t.text;
        var rm = document.createElement("button");
        rm.type = "button"; rm.className = "ui-tag__remove";
        rm.setAttribute("aria-label", t.text + " 지우기");
        rm.appendChild(Armatura.icon("x", { weight: "bold" }));
        rm.addEventListener("mousedown", function (e) { e.preventDefault(); });
        rm.addEventListener("click", function () { if (!inactive()) { removeAt(i); input.focus(); } });
        n.appendChild(txt);
        n.appendChild(rm);
        control.insertBefore(n, input);
      });
    }

    function refresh() {
      drawTags();
      values.textContent = "";
      if (name) tags.forEach(function (t) {
        if (t.error) return;
        var h = document.createElement("input");
        h.type = "hidden"; h.name = name; h.value = t.text;
        values.appendChild(h);
      });
      var bad = tags.filter(function (t) { return t.error; });
      var msg = transient || (bad.length ? (bad.length > 1 ? bad[0].error + " 외 " + (bad.length - 1) + "개도 지우거나 고쳐 주세요." : bad[0].error) : "");
      errBox.querySelector("span").textContent = msg;
      errBox.hidden = !msg;
      if (bad.length) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
      input.setAttribute("placeholder", tags.length ? "" : basePlaceholder);
      root.dispatchEvent(new CustomEvent("ui-tag-input:change", {
        bubbles: true,
        detail: { values: tags.filter(function (t) { return !t.error; }).map(function (t) { return t.text; }), invalid: bad.map(function (t) { return t.text; }) }
      }));
    }

    function shake(msg) {
      transient = msg;
      refresh();
      Armatura.motion.replay(control, "ui-shake");
    }

    /* 글 여러 조각을 태그로 만든다. 중복·상한에 걸린 조각은 건너뛰고 안내만 남긴다. */
    function addMany(parts, fromList) {
      var skipped = "";
      var added = 0;
      parts.forEach(function (raw) {
        var text = normalize(raw);
        if (!text) return;
        if (tags.some(function (t) { return t.text.toLowerCase() === text.toLowerCase(); })) { skipped = "“" + text + "”은(는) 이미 추가했습니다."; return; }
        if (max && tags.length >= max) { skipped = "최대 " + max + "개까지 추가할 수 있습니다."; return; }
        tags.push({ text: text, error: fromList ? "" : validate(text) });
        added++;
      });
      transient = skipped;
      refresh();
      if (skipped) Armatura.motion.replay(control, "ui-shake");
      return added;
    }

    function removeAt(i) {
      var t = tags[i];
      tags.splice(i, 1);
      transient = "";
      refresh();
      if (lb && lb.isOpen()) renderList();
      if (t && lb) lb.announce(t.text + " 지움");
    }

    function commit() {
      var text = input.value;
      if (!normalize(text)) { input.value = ""; return; }
      addMany([text]);
      input.value = "";
    }

    function onKey(e) {
      if (inactive()) return;
      if (lb && lb.keydown(e)) return;
      if (e.isComposing) return;
      if (e.key === "Enter" || e.key === ",") {
        if (e.key === "Enter" && !normalize(input.value)) return; // 빈 칸의 Enter 는 폼에 맡긴다
        e.preventDefault();
        commit();
        if (lb && lb.isOpen()) renderList();
      } else if (e.key === "Backspace" && input.value === "" && tags.length) {
        e.preventDefault();
        removeAt(tags.length - 1);
      }
    }

    function onInput() {
      if (inactive()) return;
      if (transient) { transient = ""; refresh(); }
      // 한글 조합 중이 아닐 때 입력 칸에 쉼표가 들어오면(붙여넣기 포함) 그 자리에서 나눈다.
      if (input.value.indexOf(",") >= 0 && !isComposing) {
        var parts = input.value.split(/[,\n;]+/);
        var rest = parts.pop();
        addMany(parts);
        input.value = rest;
      }
      if (lb) { if (input.value.trim()) { if (lb.isOpen()) renderList(); else lb.open(); } else lb.close(); }
    }
    var isComposing = false;
    function onCompStart() { isComposing = true; }
    function onCompEnd() { isComposing = false; onInput(); }

    function onPaste(e) {
      if (inactive()) return;
      var text = (e.clipboardData || window.clipboardData).getData("text");
      if (!/[,\n;]/.test(text)) return;
      e.preventDefault();
      var start = input.selectionStart, end = input.selectionEnd;
      var merged = input.value.slice(0, start) + text + input.value.slice(end);
      var parts = merged.split(/[,\n;]+/);
      var rest = parts.pop();
      addMany(parts);
      input.value = rest;
    }

    function onControlDown(e) {
      if (inactive()) return;
      if (e.target === input || (e.target.closest && e.target.closest("button"))) return;
      e.preventDefault();
      input.focus();
    }
    function onFocusOut(e) {
      if (e.relatedTarget && root.contains(e.relatedTarget)) return;
      if (lb) lb.close();
      if (normalize(input.value) && !inactive()) commit();
    }

    input.addEventListener("keydown", onKey);
    input.addEventListener("input", onInput);
    input.addEventListener("paste", onPaste);
    input.addEventListener("compositionstart", onCompStart);
    input.addEventListener("compositionend", onCompEnd);
    control.addEventListener("mousedown", onControlDown);
    root.addEventListener("focusout", onFocusOut);

    // 처음에 들어 있는 태그: data-initial="a,b,c"
    var init = root.getAttribute("data-initial");
    if (init) addMany(init.split(","));
    else refresh();

    var api = {
      getValue: function () { return tags.filter(function (t) { return !t.error; }).map(function (t) { return t.text; }); },
      setValue: function (arr) { tags = []; transient = ""; addMany(arr || []); transient = ""; refresh(); },
      add: function (arr) { return addMany(arr); },
      clear: function () { tags = []; transient = ""; refresh(); },
      setValidator: function (fn) { customValidator = fn; tags.forEach(function (t) { t.error = validate(t.text); }); refresh(); },
      setSuggestions: function (list) { suggestions = list || []; if (lb && lb.isOpen()) renderList(); }
    };
    inst.set(root, api);

    return function cleanup() {
      input.removeEventListener("keydown", onKey);
      input.removeEventListener("input", onInput);
      input.removeEventListener("paste", onPaste);
      input.removeEventListener("compositionstart", onCompStart);
      input.removeEventListener("compositionend", onCompEnd);
      control.removeEventListener("mousedown", onControlDown);
      root.removeEventListener("focusout", onFocusOut);
      if (lb) lb.destroy();
      values.remove();
      inst.delete(root);
    };
  }

  function get(idOrEl) {
    var t = Armatura.byId(idOrEl);
    if (t && t.closest && !inst.get(t)) t = t.closest(".ui-tag-input") || t;
    if (t && !inst.get(t)) Armatura.init(t.parentNode || document);
    return t && inst.get(t);
  }

  /* 번들에서 이 파일이 listbox.js 보다 앞이라, 목록 상자가 준비된 뒤에 붙인다. */
  Armatura.register("tag-input", function (root) {
    if (Armatura.listbox) return setup(root);
    var cleanup = null, dead = false;
    Promise.resolve().then(function () { if (!dead) cleanup = setup(root); });
    return function () { dead = true; if (cleanup) cleanup(); };
  });

  Armatura.tagInput = {
    getValue: function (el) { var a = get(el); return a ? a.getValue() : []; },
    setValue: function (el, arr) { var a = get(el); if (a) a.setValue(arr); },
    add: function (el, arr) { var a = get(el); return a ? a.add(arr) : 0; },
    clear: function (el) { var a = get(el); if (a) a.clear(); },
    setValidator: function (el, fn) { var a = get(el); if (a) a.setValidator(fn); },
    setSuggestions: function (el, list) { var a = get(el); if (a) a.setSuggestions(list); }
  };
})();
