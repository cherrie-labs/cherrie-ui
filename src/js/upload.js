(() => {
  const ICON_X = '<i class="cherrie-icon" data-icon="x"></i>';

  function sizeText(bytes) {
    if (bytes < 1024) return `${bytes}B`;
    if (bytes < 1048576) return `${Math.round(bytes / 1024)}KB`;
    return `${Math.round(bytes / 104857.6) / 10}MB`;
  }

  function emit(root, name, detail) {
    root.dispatchEvent(new CustomEvent(name, { bubbles: true, detail }));
  }

  function makeRow(root, file, error) {
    const li = document.createElement("li");
    li.className = "cherrie-upload__item";

    const info = document.createElement("div");
    info.className = "cherrie-upload__info";
    const name = document.createElement("span");
    name.className = "cherrie-upload__name";
    name.textContent = file.name;
    const size = document.createElement("span");
    size.className = "cherrie-upload__size";
    size.textContent = sizeText(file.size);
    info.appendChild(name);
    info.appendChild(size);
    li.appendChild(info);

    const rm = document.createElement("button");
    rm.type = "button";
    rm.className = "cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon";
    rm.setAttribute("aria-label", `${file.name} 지우기`);
    rm.innerHTML = ICON_X;
    rm.addEventListener("click", () => { remove(root, li, file); });
    li.appendChild(rm);

    if (error) {
      li.setAttribute("data-state", "error");
      const msg = document.createElement("p");
      msg.className = "cherrie-upload__error";
      msg.textContent = error;
      li.appendChild(msg);
    } else {
      const bar = document.createElement("div");
      bar.className = "cherrie-progress cherrie-progress--sm";
      bar.setAttribute("role", "progressbar");
      bar.setAttribute("aria-label", `${file.name} 올리는 중`);
      bar.setAttribute("aria-valuemin", "0");
      bar.setAttribute("aria-valuemax", "100");
      bar.setAttribute("aria-valuenow", "0");
      bar.style.setProperty("--_v", "0");
      bar.innerHTML = '<div class="cherrie-progress__bar"></div>';
      li.appendChild(bar);
    }
    return li;
  }

  /* 필수(input 의 required 또는 .cherrie-upload 의 data-required)면 올린 파일이 하나도 없을 때 칸에 setCustomValidity 를 건다.
     file input 은 고를 때마다 값을 비우므로 브라우저의 required 대신 이 검사를 쓴다. FieldValidate 가 제출 때 이 문장으로
     aria-invalid 와 오류 문구(.cherrie-field__error)를 붙이고, 파일이 들어오면 여기서 떼어 낸다 */
  function syncValidity(root) {
    const input = root.querySelector(".cherrie-upload__input");
    if (!input || !root.hasAttribute("data-required")) return;
    const ok = root.querySelectorAll('.cherrie-upload__item:not([data-state="error"]):not([data-state="closing"])').length;
    input.setCustomValidity(ok ? "" : input.getAttribute("data-error-missing") || "파일을 하나 이상 올려 주세요.");
    if (ok && input.getAttribute("aria-invalid") === "true") {
      input.removeAttribute("aria-invalid");
      const field = root.closest(".cherrie-field");
      const box = field && field.querySelector(".cherrie-field__error");
      if (box && !field.querySelector('[aria-invalid="true"]')) box.hidden = true;
    }
  }

  function remove(root, li, file) {
    li.setAttribute("data-state", "closing");
    syncValidity(root);
    Cherrie.motion.leave(li, () => {
      if (li.parentNode) li.parentNode.removeChild(li);
      syncValidity(root);
      emit(root, "cherrie-upload:remove", { file });
    });
  }

  function addFiles(root, list, files) {
    const max = Number(root.getAttribute("data-max-size") || 0);
    const accepted = [], rows = [], rejected = [];
    Array.prototype.forEach.call(files, file => {
      if (max && file.size > max) {
        const limit = sizeText(max);
        list.appendChild(makeRow(root, file, `파일이 너무 큽니다. ${limit} 이하로 올려 주세요.`));
        rejected.push({ file, reason: "size" });
      } else {
        const row = makeRow(root, file);
        list.appendChild(row);
        accepted.push(file);
        rows.push(row);
      }
    });
    syncValidity(root);
    /* 실제 올리기는 소비자 몫이다. 받은 File 목록과 행을 넘긴다 */
    emit(root, "cherrie-upload:files", { files: accepted, rows, rejected });
  }

  /* data-cherrie="upload" 는 .cherrie-upload 에 단다. data-max-size 는 바이트 */
  Cherrie.register("upload", el => {
    const drop = el.querySelector(".cherrie-upload__drop");
    const input = el.querySelector(".cherrie-upload__input");
    const list = el.querySelector(".cherrie-upload__list");
    if (!drop || !input || !list) return;
    if (input.required) { input.required = false; el.setAttribute("data-required", ""); }
    syncValidity(el);
    let depth = 0;

    function onEnter(e) { e.preventDefault(); depth++; drop.setAttribute("data-dragging", ""); }
    function onOver(e) { e.preventDefault(); }
    function onLeave() { depth = Math.max(0, depth - 1); if (!depth) drop.removeAttribute("data-dragging"); }
    function onDrop(e) {
      e.preventDefault();
      depth = 0;
      drop.removeAttribute("data-dragging");
      if (input.disabled) return;
      const files = e.dataTransfer && e.dataTransfer.files;
      if (files && files.length) addFiles(el, list, files);
    }
    function onChange() {
      if (input.files && input.files.length) addFiles(el, list, input.files);
      input.value = "";
    }

    drop.addEventListener("dragenter", onEnter);
    drop.addEventListener("dragover", onOver);
    drop.addEventListener("dragleave", onLeave);
    drop.addEventListener("drop", onDrop);
    input.addEventListener("change", onChange);
    return function cleanup() {
      drop.removeEventListener("dragenter", onEnter);
      drop.removeEventListener("dragover", onOver);
      drop.removeEventListener("dragleave", onLeave);
      drop.removeEventListener("drop", onDrop);
      input.removeEventListener("change", onChange);
    };
  });

  function rowOf(idOrRow) { return Cherrie.byId(idOrRow); }

  Cherrie.upload = {
    /* 행의 진행률(0~1)을 바꾼다 */
    progress(row, fraction) {
      row = rowOf(row);
      const bar = row && row.querySelector(".cherrie-progress");
      if (!bar) return;
      const f = Math.min(1, Math.max(0, fraction));
      bar.style.setProperty("--_v", String(f));
      bar.setAttribute("aria-valuenow", String(Math.round(f * 100)));
    },
    /* 행을 오류로 바꾼다 */
    fail(row, message) {
      row = rowOf(row);
      if (!row) return;
      const bar = row.querySelector(".cherrie-progress");
      if (bar) bar.parentNode.removeChild(bar);
      row.setAttribute("data-state", "error");
      syncValidity(row.closest(".cherrie-upload"));
      let msg = row.querySelector(".cherrie-upload__error");
      if (!msg) { msg = document.createElement("p"); msg.className = "cherrie-upload__error"; row.appendChild(msg); }
      msg.textContent = message;
    }
  };
})();
