/* Upload — 파일 올리기 칸. 끌어다 놓거나 고른 파일을 목록 행으로 보인다. DOM 을 모른다. 옛 행동: src/js/upload.js
   뿌리(data-cherrie="upload") 안에 놓는 자리(label), 숨긴 파일 칸(input type=file), 목록(ul)이 있다.
   목록의 행은 코어가 children("list") 로 그린다. 마크업에 처음부터 있는 행(li)은 처음 상태로 읽는다(이름·크기·진행·오류).
   상태 두 가지를 따로 둔다(설계 「상태 사전」): 진행 단계 data-status="error" 와 나가는 움직임 data-closing. 실패한 행을 지워도 빨간 테두리가 남는다.
   필수(파일 칸 required 또는 뿌리 data-required)면 올린 행(오류·닫는 중 제외)이 없을 때 파일 칸에 setCustomValidity 를 건다(효과 validity).
   파일 칸은 고를 때마다 값을 비우므로 브라우저의 required 를 떼고 뿌리에 data-required 를 단다(옛 스크립트와 같다). */

import { createMachine, flag, ref, bundle, iconSlot, idFor } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").VNode} VNode */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").PropBundle} PropBundle */
/** @typedef {import("./contract").Ref} Ref */
/** 고른 파일. 연결 층이 입력 칸·끌어 놓기에서 읽은 File 을 그대로 넘긴다(dom/facts.js). 코어는 name·size·type 만 읽는다 @typedef {File} FileLike */
/** @typedef {(e: MachineEvent) => void} Send */

/**
 * @typedef {{ id: string, name: string, sizeText: string, status: string, error: string, progress: number, closing: boolean, file: FileLike | null }} Row
 * @typedef {{ required: boolean, disabled: boolean, maxSize: number, errorMissing: string, depth: number, rows: Row[], seq: number, msg: string }} UploadState
 */

/**
 * 명령형 API. row 는 행 요소(cherrie-upload:files 의 rows)나 그 id
 * @typedef {{
 *   progress: (row: string | { readonly id?: string } | null, fraction: number) => void,
 *   fail: (row: string | { readonly id?: string } | null, message: string) => void,
 *   remove: (row: string | { readonly id?: string } | null) => void,
 *   rows: () => Array<{ id: string, name: string, status: string, progress: number, closing: boolean }>,
 * }} UploadApi
 */
/**
 * 사건(cherrie-upload:<사건>)과 detail. 파일은 사용자가 고른 File 그대로다(FormData 에 바로 넣는다)
 * @typedef {{
 *   files: {
 *     files: File[],
 *     rows: Array<Element | null>,
 *     rejected: Array<{ file: File, reason: string }>,
 *   },
 *   remove: { file: File | null },
 * }} UploadEvents
 */

/** 크기 글자. 옛 스크립트와 같다 */
export function sizeText(/** @type {number} */ bytes) {
  if (bytes < 1024) return `${bytes}B`;
  if (bytes < 1048576) return `${Math.round(bytes / 1024)}KB`;
  return `${Math.round(bytes / 104857.6) / 10}MB`;
}

const MISSING = "파일을 하나 이상 올려 주세요.";

/** @type {import("./contract").ComponentSpec<UploadApi, UploadEvents>} */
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
  create: init => createUpload(init)
};

/** @param {MachineInit} init */
export function createUpload(init) {
  const o = init.options;
  const base = idFor(init, "upload");
  /** @type {Row[]} */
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

  /** @type {UploadState} */
  const initial = {
    required: !!o.required,
    disabled: !!o.disabled,
    maxSize: Number(o.maxSize) || 0,
    errorMissing: /** @type {string} */ (o.errorMissing || ""),
    depth: 0,
    rows: first,
    seq: first.length,
    // 마지막으로 파일 칸에 건 setCustomValidity 문장(처음엔 건 적이 없다: null)
    msg: /** @type {any} */ (null)
  };

  /**
   * 지금 파일 칸에 걸 문장. 필수가 아니면 건드리지 않는다(null)
   * @param {UploadState} s
   * @returns {string | null}
   */
  function wanted(s) {
    if (!s.required) return null;
    const ok = s.rows.filter(r => r.status !== "error" && !r.closing).length;
    return ok ? "" : s.errorMissing || MISSING;
  }

  /**
   * 문장이 바뀌었으면 칸에 건다. 틀림이 풀렸으면 칸에 input 을 내 폼 검사(Field)가 다시 보게 한다
   * @param {UploadState} s
   * @param {Effect[]} fx
   * @returns {UploadState}
   */
  function validity(s, fx) {
    const m = wanted(s);
    if (m === null || m === s.msg) return s;
    fx.push({ type: "validity", target: ref("input"), message: m });
    if (m === "" && s.msg) fx.push({ type: "emit", target: ref("input"), name: "input", native: true });
    return { ...s, msg: m };
  }

  /**
   * @param {UploadState} s
   * @param {FileLike[]} files
   * @param {Effect[]} fx
   * @returns {UploadState}
   */
  function addFiles(s, files, fx) {
    let seq = s.seq;
    const rows = s.rows.slice();
    /** @type {FileLike[]} */
    const accepted = [];
    /** @type {Ref[]} */
    const made = [];
    /** @type {Array<{ file: FileLike, reason: string }>} */
    const rejected = [];
    files.forEach(file => {
      const id = `${base}-r${++seq}`;
      const tooBig = s.maxSize && file.size > s.maxSize;
      rows.push({
        id, name: String(file.name), sizeText: sizeText(file.size),
        status: tooBig ? "error" : "", error: tooBig ? `파일이 너무 큽니다. ${sizeText(s.maxSize)} 이하로 올려 주세요.` : "",
        progress: 0, closing: false, file
      });
      if (tooBig) rejected.push({ file, reason: "size" });
      else { accepted.push(file); made.push(ref("list", id)); }
    });
    const next = validity({ ...s, rows, seq }, fx);
    // 실제 올리기는 소비자 몫이다. 받은 File 목록과 행을 넘긴다
    fx.push(/** @satisfies {import("./contract").Emit<UploadEvents, "files">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:files`, detail: { files: accepted, rows: made, rejected } }));
    return next;
  }

  const rowId = (/** @type {unknown} */ row) => (typeof row === "string" ? row : row && /** @type {{ id?: string }} */ (row).id) || "";
  const patch = (/** @type {UploadState} */ s, /** @type {string} */ id, /** @type {(r: Row) => Row} */ f) => ({ ...s, rows: s.rows.map(r => (r.id === id ? f(r) : r)) });

  /**
   * @param {UploadState} s
   * @param {MachineEvent} e
   * @param {Effect[]} fx
   * @returns {UploadState}
   */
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
        const files = /** @type {FileLike[]} */ (e.files || []);
        if (next.disabled || !files.length) return next;
        return addFiles(next, files, fx);
      }
      case "files": {
        const files = /** @type {FileLike[]} */ (e.files || []);
        return files.length ? addFiles(s, files, fx) : s;
      }
      case "remove": {
        const r = s.rows.find(x => x.id === e.id);
        if (!r || r.closing) return s;
        const next = validity(patch(s, r.id, x => ({ ...x, closing: true })), fx);
        fx.push({ type: "exit", target: ref("list", r.id), then: { type: "removed", id: r.id } });
        return next;
      }
      case "removed": {
        const r = s.rows.find(x => x.id === e.id);
        if (!r) return s;
        const next = validity({ ...s, rows: s.rows.filter(x => x.id !== r.id) }, fx);
        fx.push(/** @satisfies {import("./contract").Emit<UploadEvents, "remove">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:remove`, detail: { file: r.file } }));
        return next;
      }
      case "progress": {
        const f = Math.min(1, Math.max(0, Number(e.fraction) || 0));
        return s.rows.some(r => r.id === e.id && r.progress !== f) ? patch(s, /** @type {string} */ (e.id), r => ({ ...r, progress: f })) : s;
      }
      case "fail": {
        if (!s.rows.some(r => r.id === e.id)) return s;
        return validity(patch(s, /** @type {string} */ (e.id), r => ({ ...r, status: "error", error: String(e.message || "") })), fx);
      }
      case "$options": {
        const n = /** @type {any} */ (e.options);
        const next = { ...s, required: !!n.required, disabled: !!n.disabled, maxSize: Number(n.maxSize) || 0, errorMissing: n.errorMissing || "" };
        return validity(next, fx);
      }
      default:
        return s;
    }
  }

  /**
   * @param {UploadState} s
   * @param {string} part
   * @param {string | undefined} key
   * @param {Send} send
   * @returns {PropBundle | null}
   */
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({ "data-required": flag(s.required) });
      case "drop":
        return bundle({ "data-dragging": flag(s.depth > 0) }, {
          dragenter: ev => { ev.preventDefault(); send({ type: "drag-enter" }); },
          dragover: ev => { ev.preventDefault(); },
          dragleave: () => send({ type: "drag-leave" }),
          drop: (ev, info) => { ev.preventDefault(); send({ type: "drop", files: info.files || [] }); }
        });
      case "input":
        // 브라우저의 required 는 뗀다(고를 때마다 값을 비우므로). 같은 파일을 다시 고를 수 있게 값을 늘 비운다
        return bundle({ required: false, value: "" }, {
          change: (ev, info) => send({ type: "files", files: info.files || [] })
        });
      default:
        return bundle();
    }
  }

  /**
   * @param {Row} r
   * @param {Send} send
   * @returns {VNode}
   */
  function rowNode(r, send) {
    /** @type {Array<VNode | string>} */
    const kids = [
      {
        tag: "div", key: "info", attrs: { "data-cherrie-part": "info" },
        children: [
          { tag: "span", key: "name", attrs: { "data-cherrie-part": "name" }, children: [r.name] },
          { tag: "span", key: "size", attrs: { "data-cherrie-part": "size" }, children: [r.sizeText] }
        ]
      },
      {
        tag: "button", key: "remove",
        attrs: { type: "button", "aria-label": `${r.name} 지우기`, "data-cherrie-part": "remove" },
        on: { click: () => send({ type: "remove", id: r.id }) },
        children: [iconSlot("x")]
      }
    ];
    if (r.status === "error") {
      kids.push({ tag: "p", key: "error", attrs: { "data-cherrie-part": "item-error" }, children: [r.error] });
    } else {
      kids.push({
        tag: "div", key: "progress",
        attrs: {
          role: "progressbar", "aria-label": `${r.name} 올리는 중`, "aria-valuemin": "0", "aria-valuemax": "100",
          "aria-valuenow": String(Math.round(r.progress * 100)), "data-cherrie-part": "progress"
        },
        style: { "--_v": String(r.progress) },
        children: [{ tag: "div", key: "bar", attrs: { "data-cherrie-part": "progress-bar" }, children: [] }]
      });
    }
    return {
      tag: "li", key: r.id,
      attrs: { id: r.id, "data-cherrie-part": "item", "data-status": r.status || null, "data-closing": flag(r.closing) },
      children: kids
    };
  }

  return createMachine({
    initial,
    transition,
    props,
    children: (/** @type {UploadState} */ s, /** @type {string} */ part, /** @type {Send} */ send) => (part === "list" ? s.rows.map(r => rowNode(r, send)) : undefined),
    // 붙을 때 필수 검사를 한 번 건다(옛 스크립트는 붙일 때 syncValidity)
    mount: true,
    /** @param {Send} send @param {() => UploadState} get */
    api: (send, get) => /** @satisfies {UploadApi} */ ({
      /** 행의 진행률(0~1). row 는 행 요소(cherrie-upload:files 의 rows)나 그 id */
      progress: (/** @type {string | { readonly id?: string } | null} */ row, /** @type {number} */ fraction) => send({ type: "progress", id: rowId(row), fraction }),
      /** 행을 오류로 바꾼다 */
      fail: (/** @type {string | { readonly id?: string } | null} */ row, /** @type {string} */ message) => send({ type: "fail", id: rowId(row), message }),
      /** 행을 지운다(나가는 움직임 뒤 cherrie-upload:remove) */
      remove: (/** @type {string | { readonly id?: string } | null} */ row) => send({ type: "remove", id: rowId(row) }),
      rows: () => get().rows.map(r => ({ id: r.id, name: r.name, status: r.status, progress: r.progress, closing: r.closing }))
    })
  });
}
