/* BottomSheet — 휴대폰 아래에서 올라오는 시트. DOM 을 모른다.
   열고 닫기·첫 초점 복귀·바깥 비활성·Esc 는 Dialog 기계를 그대로 쓴다(createDialog 의 extend). 여기서 새로 하는 것은 높이 단계와 끌기다.
   - 높이 단계(snap): half(화면 절반) · full(위에 틈만 남김). 뿌리의 data-snap 으로 시작하고 data-snap 에 적는다. 패널을 --_y(px)만큼 내려 둔다.
   - 높이는 연결 층이 재어(measure) 준다: 뿌리의 clientHeight(O), 패널의 offsetHeight(H). half 의 --_y = max(0, H - round(O / 2)).
     패널의 계산된 translate 가 none 이면 가운데 상자(넓은 화면의 adaptive)다: --_y 를 두지 않고 끌지 않는다. 클래스는 읽지 않는다.
   - 끌기: 패널에서 누르고 6px 넘게 움직이면 시작한다. 본문에서 시작했으면 본문이 맨 위일 때만 끈다(아니면 본문 스크롤이 먼저).
     놓으면 지금 속도로 200ms 더 간 자리에서 가장 가까운 단계(full·half·닫힘)로 간다. 전체에서 휙 내려도 실제 자리가 절반 아래 중간을 넘어야 닫힌다.
     끌고 난 뒤의 click 은 삼킨다(손잡이·닫는 단추가 눌리지 않게). 입력 칸(EventInfo.inField)에서는 끌지 않는다.
   - 손잡이: click 은 half ↔ full, ArrowUp 은 full, ArrowDown 은 half.
   - data-dismissible="false" 면 Esc·막 누르기·끌어 내리기로 닫지 않는다(닫는 단추와 API 로는 닫는다).
   - 본문에 data-at-top 을 단다(맨 위면 "true", 디자인 CSS 가 그때 손가락 스크롤을 끈다). */

import { bundle, flag, ref } from "./machine.js";
import { createDialog, DIALOG_PARTS } from "./dialog.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").PropBundle} PropBundle */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").Measure} Measure */
/** @typedef {import("./contract").ScrollState} ScrollState */
/** @typedef {import("./contract").AttrValue} AttrValue */
/** @typedef {import("./contract").NeutralEvent} NeutralEvent */
/** @typedef {import("./contract").EventInfo} EventInfo */
/** @typedef {import("./dialog.js").ExtState} ExtState */
/** @typedef {(e: MachineEvent) => void} Send */

const DRAG_START = 6;
const GRABBER_LABEL = "시트 높이 바꾸기";

/**
 * @typedef {{
 *   id: number, y0: number, last: number, lastT: number, v: number, base: number,
 *   fromBody: boolean, scroll0: number, active: boolean, touch: boolean, y: number | null
 * }} Drag
 * @typedef {{ O: number, H: number, modal: boolean }} Box
 * @typedef {ExtState & {
 *   snap: "half" | "full", dismissible: boolean, grabberLabel: string,
 *   box: Box | null, bodyTop: number, drag: Drag | null, swallow: boolean
 * }} SheetState
 */

/** @type {Record<string, import("./contract").PartSpec>} */
const PARTS = {
  ...DIALOG_PARTS,
  /** 끌기 손잡이 단추. 누르면 높이 단계를 바꾼다 */
  grabber: { find: [{ part: true }], tag: "button" }
};

/**
 * @type {Record<string, import("./contract").ControlSpec<SheetState>>}
 * 제어 값: Dialog 와 같은 open, 그리고 높이 단계 snap(React 는 snap·defaultSnap·onSnapChange). 바닐라는 뿌리의 data-snap 으로 시작한다.
 * 제어 중인 snap 을 사용자가 바꾸면(손잡이·끌기) 단계만 되돌리고 나머지(끌기 끝, 포인터 놓기)는 그대로 둔다. 바뀌지 않았으니 snap 이벤트도 내지 않는다
 */
const CONTROLS = {
  open: { type: "boolean", get: s => s.status === "open", set: v => ({ type: v ? "open" : "close" }), normalize: v => !!v },
  snap: {
    type: "string", get: s => s.snap, set: v => ({ type: "snap", snap: v }), normalize: v => (v === "full" ? "full" : "half"),
    keep: (next, prev, fx) => [{ ...next, snap: prev.snap }, fx.filter(f => !(f.type === "emit" && f.name === "cherrie-bottom-sheet:snap"))]
  }
};

/**
 * 명령형 API. Dialog 의 open·close 에 높이 단계(snap)와 열림 여부가 더해진다
 * @typedef {import("./dialog.js").DialogApi & {
 *   snap: (name?: string) => "half" | "full",
 *   isOpen: () => boolean,
 * }} BottomSheetApi
 */
/**
 * 사건(cherrie-bottom-sheet:<사건>)과 detail. open·close 는 Dialog 가 이 이름으로 낸다
 * @typedef {import("./dialog.js").DialogEvents & { snap: { snap: "half" | "full" } }} BottomSheetEvents
 */

/** @type {import("./contract").ComponentSpec<BottomSheetApi, BottomSheetEvents>} */
export const bottomSheet = {
  name: "bottom-sheet",
  parts: PARTS,
  options: {
    alert: { any: [{ attr: "role", equals: "alertdialog" }, { part: "panel", attr: "role", equals: "alertdialog" }] },
    open: { attr: "open", present: true },
    snap: { attr: "data-snap", default: "half", propType: '"half" | "full"' },
    dismissible: { attr: "data-dismissible", default: "true" },
    grabberLabel: { part: "grabber", attr: "aria-label" }
  },
  controls: CONTROLS,
  create: init => createBottomSheet(init)
};

/**
 * 두 속성 묶음을 합친다(뒤의 것이 이긴다)
 * @param {PropBundle | null} base @param {Record<string, AttrValue>} [attrs]
 * @param {PropBundle["on"]} [on] @param {Record<string, string | null>} [style] @returns {PropBundle}
 */
function merge(base, attrs = {}, on = {}, style) {
  const b = base || bundle();
  const st = b.style || style ? { ...(b.style || {}), ...(style || {}) } : undefined;
  return bundle({ ...b.attrs, ...attrs }, { ...b.on, ...on }, st);
}

/** @param {MachineInit} init */
export function createBottomSheet(init) {
  const o = init.options;
  const panel = ref("panel"), body = ref("body");
  /** @type {(ReturnType<typeof createDialog>) | null} */
  let machine = null;

  /** 단계의 --_y. 아직 재지 않았거나 가운데 상자면 null @param {SheetState} s @param {string} name @returns {number | null} */
  const yFor = (s, name) => {
    const b = s.box;
    if (!b || b.modal || !b.O) return null;
    return name === "full" ? 0 : Math.max(0, b.H - Math.round(b.O * 0.5));
  };

  /** @param {Effect[]} fx */
  function remeasure(fx) {
    fx.push({ type: "measure", target: ref("root"), then: { type: "sheet-box", which: "root" } });
    fx.push({ type: "measure", target: panel, css: ["translate"], then: { type: "sheet-box", which: "panel" } });
  }

  /** 열림이 시작·끝날 때 재기와 지켜보기를 붙이고 뗀다 @param {SheetState} prev @param {SheetState} next @param {Effect[]} fx @returns {SheetState} */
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

  /** @param {SheetState} s @param {unknown} name @param {Effect[]} fx @returns {SheetState} */
  function setSnap(s, name, fx) {
    const snap = name === "full" ? "full" : "half";
    fx.push(/** @satisfies {import("./contract").Emit<BottomSheetEvents, "snap">} */ ({ type: "emit", target: ref("root"), name: "cherrie-bottom-sheet:snap", detail: { snap } }));
    return { ...s, snap };
  }

  /**
   * @param {SheetState} s @param {MachineEvent} e @param {Effect[]} fx
   * @param {(e?: MachineEvent, s?: ExtState) => ExtState} base Dialog 의 전이. 덧댄 칸은 그대로 지나간다
   * @returns {SheetState}
   */
  function transition(s, e, fx, base) {
    const dialogNext = /** @param {MachineEvent} [ev] @param {SheetState} [st] */ (ev, st) => /** @type {SheetState} */ (base(ev, st));
    switch (e.type) {
      case "close":
        // 닫을 수 없는 시트: Esc·막 누르기로 온 닫기 요청은 받지 않는다
        if (e.via && !s.dismissible) return s;
        return sync(s, dialogNext(), fx);
      case "$options": {
        const next = sync(s, dialogNext(), fx);
        const opts = /** @type {Record<string, unknown>} */ (e.options);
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
        const m = /** @type {Measure[]} */ (e.boxes)[0];
        if (!m) return s;
        const b = s.box || { O: 0, H: 0, modal: false };
        const box = e.which === "root" ? { ...b, O: m.clientHeight } : { ...b, H: m.offsetHeight, modal: m.css.translate === "none" };
        return s.box && box.O === b.O && box.H === b.H && box.modal === b.modal ? s : { ...s, box };
      }
      case "sheet-scroll": {
        const top = /** @type {ScrollState} */ (e.scroll).scrollTop;
        return top === s.bodyTop ? s : { ...s, bodyTop: top };
      }
      case "drag-down": {
        if (s.status !== "open" || !s.box || s.box.modal || Number(e.button) > 0 || e.inField) return s;
        const y = yFor(s, s.snap);
        if (y == null) return s;
        /** @type {Drag} */
        const drag = {
          id: Number(e.pointerId), y0: Number(e.clientY), last: Number(e.clientY), lastT: Number(e.t), v: 0, base: y,
          fromBody: !!e.fromBody, scroll0: s.bodyTop, active: false, touch: e.pointerType === "touch", y: null
        };
        return { ...s, drag };
      }
      case "drag-move": {
        const d = s.drag;
        if (!d || e.pointerId !== d.id) return s;
        const cy = Number(e.clientY), t = Number(e.t);
        const dy = cy - d.y0;
        const v = t - d.lastT > 0 ? (cy - d.last) / (t - d.lastT) : d.v;
        /** @type {Drag} */
        let next = { ...d, v, last: cy, lastT: t };
        if (!d.active) {
          if (Math.abs(dy) < DRAG_START) return { ...s, drag: next };
          if (d.fromBody) {
            // 본문이 맨 위가 아니면 본문 스크롤이 먼저다
            if (d.scroll0 > 0 || s.bodyTop > 0) return { ...s, drag: null };
            if (dy < 0 && s.snap === "full") {
              // 맨 위에서 위로 끌기: 시트는 이미 전체이므로 본문을 직접 민다(손가락은 이 구간에서 기본 스크롤이 꺼져 있다)
              if (d.touch) { fx.push({ type: "scroll-top", target: body, top: -(dy + DRAG_START) }); return { ...s, drag: next }; }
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
        // 끌고 난 뒤 같은 차례에 오는 click 을 삼킨다
        fx.push({ type: "timer", id: "sheet-swallow", ms: 0, then: { type: "swallow-end" } });
        const st = { ...s, drag: null, swallow: true };
        const full = 0, half = yFor(s, "half") || 0, closed = s.box ? s.box.H : 0;
        const y = d.y != null ? d.y : d.base;
        const proj = y + d.v * 200; // 지금 속도가 200ms 더 이어졌을 때의 자리
        const targets = [{ n: "full", y: full }, { n: "half", y: half }];
        if (s.dismissible) targets.push({ n: "close", y: closed });
        let best = targets[0];
        targets.forEach(t => { if (Math.abs(t.y - proj) < Math.abs(best.y - proj)) best = t; });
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

  /**
   * @param {SheetState} s @param {string} part @param {string | undefined} key @param {Send} send @param {PropBundle | null} base
   * @returns {PropBundle | null}
   */
  function props(s, part, key, send, base) {
    switch (part) {
      case "root":
        return merge(base, { "data-snap": s.snap, "data-dragging": flag(!!(s.drag && s.drag.active)) });
      case "panel": {
        const y = s.drag && s.drag.active && s.drag.y != null ? s.drag.y : yFor(s, s.snap);
        /** @param {string} type @returns {(ev: NeutralEvent, info: EventInfo) => void} */
        const pointer = type => (ev, info) => send({
          type, pointerId: ev.pointerId, clientY: ev.clientY, button: ev.button, pointerType: ev.pointerType,
          t: ev.timeStamp, inField: !!info.inField, fromBody: info.targetParts.includes("body")
        });
        return merge(base, { tabindex: "-1" }, {
          pointerdown: pointer("drag-down"),
          pointermove: (ev, info) => {
            pointer("drag-move")(ev, info);
            // 끄는 중이면 손가락 스크롤·글자 고르기를 막는다
            const now = machine && /** @type {SheetState} */ (machine.getState());
            if (now && now.drag && now.drag.active) ev.preventDefault();
          },
          pointerup: pointer("drag-up"),
          pointercancel: pointer("drag-up"),
          click: ev => { if (s.swallow) { ev.preventDefault(); ev.stopPropagation(); } }
        }, { "--_y": y == null ? null : `${y}px` });
      }
      case "grabber":
        return merge(base, { type: "button", "aria-label": s.grabberLabel || GRABBER_LABEL }, {
          click: () => { if (!s.swallow) send({ type: "snap", snap: s.snap === "half" ? "full" : "half" }); },
          keydown: ev => {
            if (ev.key === "ArrowUp") { ev.preventDefault(); send({ type: "snap", snap: "full" }); }
            else if (ev.key === "ArrowDown") { ev.preventDefault(); send({ type: "snap", snap: "half" }); }
          }
        });
      case "body":
        return merge(base, { "data-at-top": s.bodyTop > 0 ? "false" : "true" });
      case "closer": {
        if (!base) return base;
        const close = base.on.click;
        return merge(base, {}, { click: (ev, info) => { if (!s.swallow && close) close(ev, info); } });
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
        box: /** @type {Box | null} */ (null),
        bodyTop: 0,
        drag: /** @type {Drag | null} */ (null),
        swallow: false
      },
      transition,
      props,
      controls: { snap: CONTROLS.snap },
      // 첫 초점: data-autofocus → 본문의 첫 조작 요소 → 패널 자체(머리의 닫는 단추·손잡이에는 주지 않는다)
      focus: () => ({
        type: "focus-initial",
        strategies: [{ match: "autofocus", within: panel }, { match: "tabbable", within: body }],
        fallback: panel, preventScroll: true
      }),
      /** @param {Send} send @param {() => SheetState} get */
      api: (send, get) => /** @satisfies {Omit<BottomSheetApi, "open" | "close">} */ ({
        /** @param {string} [n] */
        snap: n => { if (n) send({ type: "snap", snap: n }); return get().snap; },
        isOpen: () => get().status === "open"
      })
    }
  });
  return machine;
}
