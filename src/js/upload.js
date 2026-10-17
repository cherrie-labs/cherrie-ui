(function () {
  var ICON_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

  function sizeText(bytes) {
    if (bytes < 1024) return bytes + "B";
    if (bytes < 1048576) return Math.round(bytes / 1024) + "KB";
    return (Math.round(bytes / 104857.6) / 10) + "MB";
  }

  function emit(root, name, detail) {
    root.dispatchEvent(new CustomEvent(name, { bubbles: true, detail: detail }));
  }

  function makeRow(root, file, error) {
    var li = document.createElement("li");
    li.className = "ui-upload__item";

    var info = document.createElement("div");
    info.className = "ui-upload__info";
    var name = document.createElement("span");
    name.className = "ui-upload__name";
    name.textContent = file.name;
    name.title = file.name;
    var size = document.createElement("span");
    size.className = "ui-upload__size";
    size.textContent = sizeText(file.size);
    info.appendChild(name);
    info.appendChild(size);
    li.appendChild(info);

    var rm = document.createElement("button");
    rm.type = "button";
    rm.className = "ui-btn ui-btn--ghost ui-btn--sm ui-btn--icon";
    rm.setAttribute("aria-label", file.name + " 지우기");
    rm.innerHTML = ICON_X;
    rm.addEventListener("click", function () { remove(root, li, file); });
    li.appendChild(rm);

    if (error) {
      li.setAttribute("data-state", "error");
      var msg = document.createElement("p");
      msg.className = "ui-upload__error";
      msg.textContent = error;
      li.appendChild(msg);
    } else {
      var bar = document.createElement("div");
      bar.className = "ui-progress ui-progress--sm";
      bar.setAttribute("role", "progressbar");
      bar.setAttribute("aria-label", file.name + " 올리는 중");
      bar.setAttribute("aria-valuemin", "0");
      bar.setAttribute("aria-valuemax", "100");
      bar.setAttribute("aria-valuenow", "0");
      bar.style.setProperty("--_v", "0");
      bar.innerHTML = '<div class="ui-progress__bar"></div>';
      li.appendChild(bar);
    }
    return li;
  }

  function remove(root, li, file) {
    Armatura.motion.leave(li, function () {
      if (li.parentNode) li.parentNode.removeChild(li);
      emit(root, "ui-upload:remove", { file: file });
    });
  }

  function addFiles(root, list, files) {
    var max = Number(root.getAttribute("data-max-size") || 0);
    var accepted = [], rows = [], rejected = [];
    Array.prototype.forEach.call(files, function (file) {
      if (max && file.size > max) {
        var limit = sizeText(max);
        list.appendChild(makeRow(root, file, "파일이 너무 큽니다. " + limit + " 이하로 올려 주세요."));
        rejected.push({ file: file, reason: "size" });
      } else {
        var row = makeRow(root, file);
        list.appendChild(row);
        accepted.push(file);
        rows.push(row);
      }
    });
    /* 실제 올리기는 소비자 몫이다. 받은 File 목록과 행을 넘긴다 */
    emit(root, "ui-upload:files", { files: accepted, rows: rows, rejected: rejected });
  }

  /* data-ui="upload" 는 .ui-upload 에 단다. data-max-size 는 바이트 */
  Armatura.register("upload", function (el) {
    var drop = el.querySelector(".ui-upload__drop");
    var input = el.querySelector(".ui-upload__input");
    var list = el.querySelector(".ui-upload__list");
    if (!drop || !input || !list) return;
    var depth = 0;

    function onEnter(e) { e.preventDefault(); depth++; drop.setAttribute("data-dragging", ""); }
    function onOver(e) { e.preventDefault(); }
    function onLeave() { depth = Math.max(0, depth - 1); if (!depth) drop.removeAttribute("data-dragging"); }
    function onDrop(e) {
      e.preventDefault();
      depth = 0;
      drop.removeAttribute("data-dragging");
      if (input.disabled) return;
      var files = e.dataTransfer && e.dataTransfer.files;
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

  function rowOf(idOrRow) { return Armatura.byId(idOrRow); }

  Armatura.upload = {
    /* 행의 진행률(0~1)을 바꾼다 */
    progress: function (row, fraction) {
      row = rowOf(row);
      var bar = row && row.querySelector(".ui-progress");
      if (!bar) return;
      var f = Math.min(1, Math.max(0, fraction));
      bar.style.setProperty("--_v", String(f));
      bar.setAttribute("aria-valuenow", String(Math.round(f * 100)));
    },
    /* 행을 오류로 바꾼다 */
    fail: function (row, message) {
      row = rowOf(row);
      if (!row) return;
      var bar = row.querySelector(".ui-progress");
      if (bar) bar.parentNode.removeChild(bar);
      row.setAttribute("data-state", "error");
      var msg = row.querySelector(".ui-upload__error");
      if (!msg) { msg = document.createElement("p"); msg.className = "ui-upload__error"; row.appendChild(msg); }
      msg.textContent = message;
    }
  };
})();
