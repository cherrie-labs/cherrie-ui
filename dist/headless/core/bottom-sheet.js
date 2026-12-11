/* 생성물 — 고치지 않는다. 원천: src/headless/core/bottom-sheet.js. 다시 만들기: node scripts/build_packages.mjs */
import { bundle, flag, ref } from "./machine.js";
import { createDialog, DIALOG_PARTS } from "./dialog.js";
const DRAG_START = 6;
const GRABBER_LABEL = "시트 높이 바꾸기";
const PARTS = {
  ...DIALOG_PARTS,
  /** 끌기 손잡이 단추. 누르면 높이 단계를 바꾼다 */
  grabber: { find: [{ part: true }], tag: "button" }
};
const CONTROLS = {
  open: { type: "boolean", get: (s) => s.status === "open", set: (v) => ({ type: v ? "open" : "close" }), normalize: (v) => !!v },
  snap: {
    type: "string",
    get: (s) => s.snap,
    set: (v) => ({ type: "snap", snap: v }),
    normalize: (v) => v === "full" ? "full" : "half",
    keep: (next, prev, fx) => [{ ...next, snap: prev.snap }, fx.filter((f) => !(f.type === "emit" && f.name === "cherrie-bottom-sheet:snap"))]
  }
};
export const bottomSheet = {
  name: "bottom-sheet",
  parts: PARTS,
  options: {
    alert: { any: [{ attr: "role", equals: "alertdialog" }, { part: "panel", attr: "role", equals: "alertdialog" }] },
    open: { attr: "open", present: true },
    snap: { attr: "data-snap", default: "half" },
    dismissible: { attr: "data-dismissible", default: "true" },
    grabberLabel: { part: "grabber", attr: "aria-label" }
  },
  controls: CONTROLS,
  create: (init) => createBottomSheet(init)
};
function merge(base, attrs = {}, on = {}, style) {
  const b = base || bundle();
  const st = b.style || style ? { ...b.style || {}, ...style || {} } : void 0;
  return bundle({ ...b.attrs, ...attrs }, { ...b.on, ...on }, st);
}
export function createBottomSheet(init) {
  const o = init.options;
  const panel = ref("panel"), body = ref("body");
  let machine = null;
  const yFor = (s, name) => {
    const b = s.box;
    if (!b || b.modal || !b.O) return null;
    return name === "full" ? 0 : Math.max(0, b.H - Math.round(b.O * 0.5));
  };
  function remeasure(fx) {
    fx.push({ type: "measure", target: ref("root"), then: { type: "sheet-box", which: "root" } });
    fx.push({ type: "measure", target: panel, css: ["translate"], then: { type: "sheet-box", which: "panel" } });
  }
  function sync(prev, next, fx) {
    const was = prev.status === "open", now = next.status === "open";
    if (!was && now) {
      remeasure(fx);
      fx.push({ type: "observe", id: "sheet-resize", on: "resize", target: ref("root"), viewport: true, then: { type: "sheet-resize" } });
      fx.push({ type: "observe", id: "sheet-scroll", on: "scroll", target: body, then: { type: "sheet-scroll" } });
      return { ...next, drag: null, swallow: false };
    }
    if (was && !now) {
      fx.push({ type: "unobserve", id: "sheet-resize" });
      fx.push({ type: "unobserve", id: "sheet-scroll" });
      return { ...next, drag: null };
    }
    return next;
  }
  function setSnap(s, name, fx) {
    const snap = name === "full" ? "full" : "half";
    fx.push({ type: "emit", target: ref("root"), name: "cherrie-bottom-sheet:snap", detail: { snap } });
    return { ...s, snap };
  }
  function transition(s, e, fx, base) {
    const dialogNext = (
      /** @param {MachineEvent} [ev] @param {SheetState} [st] */
      (ev, st) => (
        /** @type {SheetState} */
        base(ev, st)
      )
    );
    switch (e.type) {
      case "close":
        if (e.via && !s.dismissible) return s;
        return sync(s, dialogNext(), fx);
      case "$options": {
        const next = sync(s, dialogNext(), fx);
        const opts = (
          /** @type {Record<string, unknown>} */
          e.options
        );
        const dismissible = String(opts.dismissible) !== "false";
        const label = opts.grabberLabel;
        const grabberLabel = label != null && label !== GRABBER_LABEL ? String(label) : next.grabberLabel;
        return next.dismissible === dismissible && next.grabberLabel === grabberLabel ? next : { ...next, dismissible, grabberLabel };
      }
      case "snap":
        return setSnap(s, e.snap, fx);
      case "sheet-resize":
        if (s.status === "open") remeasure(fx);
        return s;
      case "sheet-box": {
        const m = (
          /** @type {Measure[]} */
          e.boxes[0]
        );
        if (!m) return s;
        const b = s.box || { O: 0, H: 0, modal: false };
        const box = e.which === "root" ? { ...b, O: m.clientHeight } : { ...b, H: m.offsetHeight, modal: m.css.translate === "none" };
        return s.box && box.O === b.O && box.H === b.H && box.modal === b.modal ? s : { ...s, box };
      }
      case "sheet-scroll": {
        const top = (
          /** @type {ScrollState} */
          e.scroll.scrollTop
        );
        return top === s.bodyTop ? s : { ...s, bodyTop: top };
      }
      case "drag-down": {
        if (s.status !== "open" || !s.box || s.box.modal || Number(e.button) > 0 || e.inField) return s;
        const y = yFor(s, s.snap);
        if (y == null) return s;
        const drag = {
          id: Number(e.pointerId),
          y0: Number(e.clientY),
          last: Number(e.clientY),
          lastT: Number(e.t),
          v: 0,
          base: y,
          fromBody: !!e.fromBody,
          scroll0: s.bodyTop,
          active: false,
          touch: e.pointerType === "touch",
          y: null
        };
        return { ...s, drag };
      }
      case "drag-move": {
        const d = s.drag;
        if (!d || e.pointerId !== d.id) return s;
        const cy = Number(e.clientY), t = Number(e.t);
        const dy = cy - d.y0;
        const v = t - d.lastT > 0 ? (cy - d.last) / (t - d.lastT) : d.v;
        let next = { ...d, v, last: cy, lastT: t };
        if (!d.active) {
          if (Math.abs(dy) < DRAG_START) return { ...s, drag: next };
          if (d.fromBody) {
            if (d.scroll0 > 0 || s.bodyTop > 0) return { ...s, drag: null };
            if (dy < 0 && s.snap === "full") {
              if (d.touch) {
                fx.push({ type: "scroll-top", target: body, top: -(dy + DRAG_START) });
                return { ...s, drag: next };
              }
              return { ...s, drag: null };
            }
          }
          next = { ...next, active: true };
          fx.push({ type: "pointer-capture", target: panel, pointerId: d.id });
        }
        const closed = s.box ? s.box.H : 0, half = yFor(s, "half") || 0;
        let y = Math.min(Math.max(d.base + dy, 0), closed);
        if (!s.dismissible && y > half) y = half;
        return { ...s, drag: { ...next, y } };
      }
      case "drag-up": {
        const d = s.drag;
        if (!d || e.pointerId !== d.id) return s;
        if (!d.active) return { ...s, drag: null };
        fx.push({ type: "pointer-capture", target: panel, pointerId: d.id, release: true });
        fx.push({ type: "timer", id: "sheet-swallow", ms: 0, then: { type: "swallow-end" } });
        const st = { ...s, drag: null, swallow: true };
        const full = 0, half = yFor(s, "half") || 0, closed = s.box ? s.box.H : 0;
        const y = d.y != null ? d.y : d.base;
        const proj = y + d.v * 200;
        const targets = [{ n: "full", y: full }, { n: "half", y: half }];
        if (s.dismissible) targets.push({ n: "close", y: closed });
        let best = targets[0];
        targets.forEach((t) => {
          if (Math.abs(t.y - proj) < Math.abs(best.y - proj)) best = t;
        });
        if (best.n === "close" && d.base === full && y < half + (closed - half) / 2) best = targets[1];
        if (best.n === "close") return sync(s, dialogNext({ type: "close" }, st), fx);
        return setSnap(st, best.n, fx);
      }
      case "swallow-end":
        return s.swallow ? { ...s, swallow: false } : s;
      default:
        return sync(s, dialogNext(), fx);
    }
  }
  function props(s, part, key, send, base) {
    switch (part) {
      case "root":
        return merge(base, { "data-snap": s.snap, "data-dragging": flag(!!(s.drag && s.drag.active)) });
      case "panel": {
        const y = s.drag && s.drag.active && s.drag.y != null ? s.drag.y : yFor(s, s.snap);
        const pointer = (type) => (ev, info) => send({
          type,
          pointerId: ev.pointerId,
          clientY: ev.clientY,
          button: ev.button,
          pointerType: ev.pointerType,
          t: ev.timeStamp,
          inField: !!info.inField,
          fromBody: info.targetParts.includes("body")
        });
        return merge(base, { tabindex: "-1" }, {
          pointerdown: pointer("drag-down"),
          pointermove: (ev, info) => {
            pointer("drag-move")(ev, info);
            const now = machine && /** @type {SheetState} */
            machine.getState();
            if (now && now.drag && now.drag.active) ev.preventDefault();
          },
          pointerup: pointer("drag-up"),
          pointercancel: pointer("drag-up"),
          click: (ev) => {
            if (s.swallow) {
              ev.preventDefault();
              ev.stopPropagation();
            }
          }
        }, { "--_y": y == null ? null : `${y}px` });
      }
      case "grabber":
        return merge(base, { type: "button", "aria-label": s.grabberLabel || GRABBER_LABEL }, {
          click: () => {
            if (!s.swallow) send({ type: "snap", snap: s.snap === "half" ? "full" : "half" });
          },
          keydown: (ev) => {
            if (ev.key === "ArrowUp") {
              ev.preventDefault();
              send({ type: "snap", snap: "full" });
            } else if (ev.key === "ArrowDown") {
              ev.preventDefault();
              send({ type: "snap", snap: "half" });
            }
          }
        });
      case "body":
        return merge(base, { "data-at-top": s.bodyTop > 0 ? "false" : "true" });
      case "closer": {
        if (!base) return base;
        const close = base.on.click;
        return merge(base, {}, { click: (ev, info) => {
          if (!s.swallow && close) close(ev, info);
        } });
      }
      default:
        return base;
    }
  }
  machine = createDialog(init, {
    extend: {
      state: {
        snap: o.snap === "full" ? "full" : "half",
        dismissible: String(o.dismissible) !== "false",
        grabberLabel: o.grabberLabel && o.grabberLabel !== GRABBER_LABEL ? String(o.grabberLabel) : "",
        box: (
          /** @type {Box | null} */
          null
        ),
        bodyTop: 0,
        drag: (
          /** @type {Drag | null} */
          null
        ),
        swallow: false
      },
      transition,
      props,
      controls: { snap: CONTROLS.snap },
      // 첫 초점: data-autofocus → 본문의 첫 조작 요소 → 패널 자체(머리의 닫는 단추·손잡이에는 주지 않는다)
      focus: () => ({
        type: "focus-initial",
        strategies: [{ match: "autofocus", within: panel }, { match: "tabbable", within: body }],
        fallback: panel,
        preventScroll: true
      }),
      api: (send, get) => ({
        /** @param {string} [n] */
        snap: (n) => {
          if (n) send({ type: "snap", snap: n });
          return get().snap;
        },
        isOpen: () => get().status === "open"
      })
    }
  });
  return machine;
}
