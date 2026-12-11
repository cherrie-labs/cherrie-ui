/* 생성물 — 고치지 않는다. 원천: src/headless/core/upload.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ref, bundle, iconSlot, idFor } from "./machine.js";
export function sizeText(bytes) {
  if (bytes < 1024) return `${bytes}B`;
  if (bytes < 1048576) return `${Math.round(bytes / 1024)}KB`;
  return `${Math.round(bytes / 104857.6) / 10}MB`;
}
const MISSING = "파일을 하나 이상 올려 주세요.";
export const upload = {
  name: "upload",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    drop: { find: [{ native: "label" }], tag: "label" },
    input: { find: [{ native: "input[type=file]" }], tag: "input" },
    list: { find: [{ native: "ul" }, { native: "ol" }], tag: "ul" },
    // 마크업에 처음부터 있는 행. 처음 상태로만 읽고, 그 뒤 목록은 코어가 그린다
    row: {
      find: [{ native: "li" }],
      within: "list",
      many: true,
      read: {
        name: { descendant: "span", text: true },
        size: { descendant: "span + span", text: true },
        status: { attr: "data-status" },
        progress: { descendant: "[role=progressbar]", attr: "aria-valuenow", number: true },
        error: { descendant: "p", text: true }
      }
    }
  },
  options: {
    required: { any: [{ attr: "data-required", present: true }, { part: "input", prop: "required" }] },
    disabled: { part: "input", prop: "disabled" },
    maxSize: { attr: "data-max-size", number: true, default: 0 },
    errorMissing: { part: "input", attr: "data-error-missing" }
  },
  create: (init) => createUpload(init)
};
export function createUpload(init) {
  const o = init.options;
  const base = idFor(init, "upload");
  const first = (init.items.row || []).map((it, i) => ({
    id: `${base}-r${i + 1}`,
    name: String(it.name || ""),
    sizeText: String(it.size || ""),
    status: it.status === "error" ? "error" : "",
    error: String(it.error || ""),
    progress: typeof it.progress === "number" ? Math.min(1, Math.max(0, it.progress / 100)) : 0,
    closing: false,
    file: null
  }));
  const initial = {
    required: !!o.required,
    disabled: !!o.disabled,
    maxSize: Number(o.maxSize) || 0,
    errorMissing: (
      /** @type {string} */
      o.errorMissing || ""
    ),
    depth: 0,
    rows: first,
    seq: first.length,
    // 마지막으로 파일 칸에 건 setCustomValidity 문장(처음엔 건 적이 없다: null)
    msg: (
      /** @type {any} */
      null
    )
  };
  function wanted(s) {
    if (!s.required) return null;
    const ok = s.rows.filter((r) => r.status !== "error" && !r.closing).length;
    return ok ? "" : s.errorMissing || MISSING;
  }
  function validity(s, fx) {
    const m = wanted(s);
    if (m === null || m === s.msg) return s;
    fx.push({ type: "validity", target: ref("input"), message: m });
    if (m === "" && s.msg) fx.push({ type: "emit", target: ref("input"), name: "input", native: true });
    return { ...s, msg: m };
  }
  function addFiles(s, files, fx) {
    let seq = s.seq;
    const rows = s.rows.slice();
    const accepted = [];
    const made = [];
    const rejected = [];
    files.forEach((file) => {
      const id = `${base}-r${++seq}`;
      const tooBig = s.maxSize && file.size > s.maxSize;
      rows.push({
        id,
        name: String(file.name),
        sizeText: sizeText(file.size),
        status: tooBig ? "error" : "",
        error: tooBig ? `파일이 너무 큽니다. ${sizeText(s.maxSize)} 이하로 올려 주세요.` : "",
        progress: 0,
        closing: false,
        file
      });
      if (tooBig) rejected.push({ file, reason: "size" });
      else {
        accepted.push(file);
        made.push(ref("list", id));
      }
    });
    const next = validity({ ...s, rows, seq }, fx);
    fx.push({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:files`, detail: { files: accepted, rows: made, rejected } });
    return next;
  }
  const rowId = (row) => (typeof row === "string" ? row : row && /** @type {{ id?: string }} */
  row.id) || "";
  const patch = (s, id, f) => ({ ...s, rows: s.rows.map((r) => r.id === id ? f(r) : r) });
  function transition(s, e, fx) {
    switch (e.type) {
      case "$mount":
        return validity(s, fx);
      case "drag-enter":
        return { ...s, depth: s.depth + 1 };
      case "drag-leave":
        return { ...s, depth: Math.max(0, s.depth - 1) };
      case "drop": {
        const next = { ...s, depth: 0 };
        const files = (
          /** @type {FileLike[]} */
          e.files || []
        );
        if (next.disabled || !files.length) return next;
        return addFiles(next, files, fx);
      }
      case "files": {
        const files = (
          /** @type {FileLike[]} */
          e.files || []
        );
        return files.length ? addFiles(s, files, fx) : s;
      }
      case "remove": {
        const r = s.rows.find((x) => x.id === e.id);
        if (!r || r.closing) return s;
        const next = validity(patch(s, r.id, (x) => ({ ...x, closing: true })), fx);
        fx.push({ type: "exit", target: ref("list", r.id), then: { type: "removed", id: r.id } });
        return next;
      }
      case "removed": {
        const r = s.rows.find((x) => x.id === e.id);
        if (!r) return s;
        const next = validity({ ...s, rows: s.rows.filter((x) => x.id !== r.id) }, fx);
        fx.push({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:remove`, detail: { file: r.file } });
        return next;
      }
      case "progress": {
        const f = Math.min(1, Math.max(0, Number(e.fraction) || 0));
        return s.rows.some((r) => r.id === e.id && r.progress !== f) ? patch(
          s,
          /** @type {string} */
          e.id,
          (r) => ({ ...r, progress: f })
        ) : s;
      }
      case "fail": {
        if (!s.rows.some((r) => r.id === e.id)) return s;
        return validity(patch(
          s,
          /** @type {string} */
          e.id,
          (r) => ({ ...r, status: "error", error: String(e.message || "") })
        ), fx);
      }
      case "$options": {
        const n = (
          /** @type {any} */
          e.options
        );
        const next = { ...s, required: !!n.required, disabled: !!n.disabled, maxSize: Number(n.maxSize) || 0, errorMissing: n.errorMissing || "" };
        return validity(next, fx);
      }
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({ "data-required": flag(s.required) });
      case "drop":
        return bundle({ "data-dragging": flag(s.depth > 0) }, {
          dragenter: (ev) => {
            ev.preventDefault();
            send({ type: "drag-enter" });
          },
          dragover: (ev) => {
            ev.preventDefault();
          },
          dragleave: () => send({ type: "drag-leave" }),
          drop: (ev, info) => {
            ev.preventDefault();
            send({ type: "drop", files: info.files || [] });
          }
        });
      case "input":
        return bundle({ required: false, value: "" }, {
          change: (ev, info) => send({ type: "files", files: info.files || [] })
        });
      default:
        return bundle();
    }
  }
  function rowNode(r, send) {
    const kids = [
      {
        tag: "div",
        key: "info",
        attrs: { "data-cherrie-part": "info" },
        children: [
          { tag: "span", key: "name", attrs: { "data-cherrie-part": "name" }, children: [r.name] },
          { tag: "span", key: "size", attrs: { "data-cherrie-part": "size" }, children: [r.sizeText] }
        ]
      },
      {
        tag: "button",
        key: "remove",
        attrs: { type: "button", "aria-label": `${r.name} 지우기`, "data-cherrie-part": "remove" },
        on: { click: () => send({ type: "remove", id: r.id }) },
        children: [iconSlot("x")]
      }
    ];
    if (r.status === "error") {
      kids.push({ tag: "p", key: "error", attrs: { "data-cherrie-part": "item-error" }, children: [r.error] });
    } else {
      kids.push({
        tag: "div",
        key: "progress",
        attrs: {
          role: "progressbar",
          "aria-label": `${r.name} 올리는 중`,
          "aria-valuemin": "0",
          "aria-valuemax": "100",
          "aria-valuenow": String(Math.round(r.progress * 100)),
          "data-cherrie-part": "progress"
        },
        style: { "--_v": String(r.progress) },
        children: [{ tag: "div", key: "bar", attrs: { "data-cherrie-part": "progress-bar" }, children: [] }]
      });
    }
    return {
      tag: "li",
      key: r.id,
      attrs: { id: r.id, "data-cherrie-part": "item", "data-status": r.status || null, "data-closing": flag(r.closing) },
      children: kids
    };
  }
  return createMachine({
    initial,
    transition,
    props,
    children: (s, part, send) => part === "list" ? s.rows.map((r) => rowNode(r, send)) : void 0,
    // 붙을 때 필수 검사를 한 번 건다(옛 스크립트는 붙일 때 syncValidity)
    mount: true,
    api: (send, get) => ({
      /** 행의 진행률(0~1). row 는 행 요소(cherrie-upload:files 의 rows)나 그 id */
      progress: (row, fraction) => send({ type: "progress", id: rowId(row), fraction }),
      /** 행을 오류로 바꾼다 */
      fail: (row, message) => send({ type: "fail", id: rowId(row), message }),
      /** 행을 지운다(나가는 움직임 뒤 cherrie-upload:remove) */
      remove: (row) => send({ type: "remove", id: rowId(row) }),
      rows: () => get().rows.map((r) => ({ id: r.id, name: r.name, status: r.status, progress: r.progress, closing: r.closing }))
    })
  });
}
