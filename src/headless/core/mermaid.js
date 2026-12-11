/* Mermaid — 다이어그램 상자의 보기 탭, 확대·축소, 원문 복사. DOM 과 그림을 모른다.
   그림은 디자인 층이 그린다(바닐라 src/js/mermaid.js: Armatura 렌더 또는 mermaid 라이브러리). 그리기가 조작부에 data-cherrie-part 를 단다:
   tablist·tab(data-mermaid-view="diagram"|"source")·zoom-out·zoom-in·fit·zoom-label·viewport(그림 칸)·source(원문 pre)·copy·status.
   보기: 탭을 누르거나 탭 목록에서 →·End(원문), ←·Home(다이어그램). 키로 옮기면 그 탭에 초점. 뿌리 data-view 를 적고 cherrie-mermaid:view { view }.
   확대: 25% 씩, 25%~300%. 끝에 닿은 단추는 disabled. 그림 칸에서 + = 확대, - 축소, 0 맞추기. 배율은 뿌리 data-zoom 에 적고 cherrie-mermaid:zoom { zoom }.
         맞추기(단추·0)는 cherrie-mermaid:fit 만 낸다. 칸 너비를 재야 하므로 그리기가 배율을 셈해 data-zoom 에 적으면 코어가 그 값을 읽는다.
   복사: 원문 칸의 글자를 1초 안에 쓴다. 되면 1.5초 동안 check 아이콘과 알림 「원문을 복사했습니다.」.
         안 되면 원문 탭으로 바꾸고 원문을 골라 두고 직접 복사하라고 알린다.
   옛 스크립트와 다른 점: 복사하지 못했을 때 check 아이콘을 띄우지 않는다(옛 것은 실패에도 check 를 띄웠다). */

import { createMachine, bundle, iconSlot } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */

const MIN = 0.25, MAX = 3, STEP = 0.25;
const RESTORE_MS = 1500;
const MSG = { ok: "원문을 복사했습니다.", fail: "복사하지 못했습니다. 선택된 원문을 직접 복사해 주세요." };

/**
 * 사건(cherrie-<이름>:<사건>)과 detail
 * @typedef {{ view: { view: "diagram" | "source" }, zoom: { zoom: number }, fit: {} }} MermaidEvents
 */

/** @type {import("./contract").ComponentSpec<import("./contract").NoApi, MermaidEvents>} */
export const mermaid = {
  name: "mermaid",
  parts: {
    root: { find: [{ self: true }], tag: "figure" },
    tablist: { find: [{ part: true }], tag: "div" },
    tab: { find: [{ part: true }], tag: "button", many: true, read: { view: { attr: "data-mermaid-view" } } },
    "zoom-out": { find: [{ part: true }], tag: "button" },
    "zoom-in": { find: [{ part: true }], tag: "button" },
    fit: { find: [{ part: true }], tag: "button" },
    "zoom-label": { find: [{ part: true }], tag: "span" },
    viewport: { find: [{ part: true }], tag: "div" },
    source: { find: [{ part: true }], tag: "pre" },
    copy: { find: [{ part: true }], tag: "button" },
    status: { find: [{ part: true }], tag: "span" }
  },
  options: {
    view: { attr: "data-view", default: "diagram", propType: '"diagram" | "source"' },
    zoom: { attr: "data-zoom", default: "1" }
  },
  create: init => createMermaid(init)
};

/** @typedef {"diagram" | "source"} MermaidView */
/** @typedef {{ key: string, view: MermaidView }} MermaidTab */
/** @typedef {{ view: MermaidView, zoom: number, copied: boolean, status: string, tabs: MermaidTab[] }} MermaidState */

/** @param {import("./contract").MachineInit} init */
function createMermaid(init) {
  const o = /** @type {any} */ (init.options);
  /** @param {unknown} v @returns {MermaidView} */
  const viewOf = v => (v === "source" ? "source" : "diagram");
  /** @param {unknown} v */
  const zoomOf = v => { const n = Number(v); return Number.isFinite(n) && n > 0 ? n : 1; };
  /** @param {import("./contract").ItemData[] | undefined} list @returns {MermaidTab[]} */
  const tabs = list => (list || []).map(i => ({ key: i.key, view: viewOf(i.view) }));
  /** @type {MermaidState} */
  const initial = { view: viewOf(o.view), zoom: zoomOf(o.zoom), copied: false, status: "", tabs: tabs(init.items.tab) };
  const root = { $part: "root" };

  /** @param {MermaidState} s @param {MermaidView} view @param {import("./contract").Effect[]} fx @param {boolean} focus @returns {MermaidState} */
  function show(s, view, fx, focus) {
    if (focus) {
      const t = s.tabs.find(/** @param {MermaidTab} x */ x => x.view === view);
      if (t) fx.push({ type: "focus", target: { $part: "tab", key: t.key } });
    }
    if (view === s.view) return s;
    fx.push(/** @satisfies {import("./contract").Emit<MermaidEvents, "view">} */ ({ type: "emit", target: root, name: "cherrie-mermaid:view", detail: { view } }));
    return { ...s, view };
  }
  /** @param {MermaidState} s @param {number} d @param {import("./contract").Effect[]} fx @returns {MermaidState} */
  function zoomBy(s, d, fx) {
    const zoom = Math.min(MAX, Math.max(MIN, Math.round((s.zoom + d) * 100) / 100));
    fx.push(/** @satisfies {import("./contract").Emit<MermaidEvents, "zoom">} */ ({ type: "emit", target: root, name: "cherrie-mermaid:zoom", detail: { zoom } }));
    return { ...s, zoom };
  }
  /** @param {import("./contract").Effect[]} fx */
  const restore = fx => fx.push({ type: "timer", id: "copied", ms: RESTORE_MS, then: { type: "restore" } });

  /** @param {MermaidState} s @param {any} e @param {import("./contract").Effect[]} fx @returns {MermaidState} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "tab": {
        const t = s.tabs.find(/** @param {MermaidTab} x */ x => x.key === e.key);
        return t ? show(s, t.view, fx, false) : s;
      }
      case "tab-key":
        return show(s, e.key === "ArrowLeft" || e.key === "Home" ? "diagram" : "source", fx, true);
      case "zoom":
        return zoomBy(s, e.by, fx);
      case "fit":
        fx.push(/** @satisfies {import("./contract").Emit<MermaidEvents, "fit">} */ ({ type: "emit", target: root, name: "cherrie-mermaid:fit" }));
        return s;
      case "copy":
        fx.push({ type: "clipboard", from: { $part: "source" }, timeout: 1000, then: { type: "copied" }, otherwise: { type: "copy-failed" } });
        return s;
      case "copied":
        restore(fx);
        return { ...s, copied: true, status: MSG.ok };
      case "copy-failed": {
        const next = show(s, "source", fx, false);
        fx.push({ type: "select-text", target: { $part: "source" } });
        restore(fx);
        return { ...next, copied: false, status: MSG.fail };
      }
      case "restore":
        return { ...s, copied: false, status: "" };
      case "$items":
        return e.part === "tab" ? { ...s, tabs: tabs(e.items) } : s;
      case "$options": {
        // 그리기가 맞춘 배율(data-zoom)·이어받은 보기(data-view). 코어가 적은 값이면 같은 값이 돌아온다
        const opt = /** @type {any} */ (e.options);
        const zoom = zoomOf(opt.zoom), view = viewOf(opt.view);
        return zoom === s.zoom && view === s.view ? s : { ...s, zoom, view };
      }
      default:
        return s;
    }
  }

  /** @param {MermaidState} s @param {string} part @param {string | undefined} key @param {(e: import("./contract").MachineEvent) => void} send */
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({ "data-view": s.view, "data-zoom": String(s.zoom) });
      case "tablist":
        return bundle({}, {
          keydown: ev => {
            if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(/** @type {string} */ (ev.key))) return;
            ev.preventDefault();
            send({ type: "tab-key", key: ev.key });
          }
        });
      case "tab": {
        const t = s.tabs.find(/** @param {MermaidTab} x */ x => x.key === key);
        const on = !!t && t.view === s.view;
        return bundle({ "aria-selected": on ? "true" : "false", tabIndex: on ? 0 : -1 }, { click: () => send({ type: "tab", key }) });
      }
      case "zoom-out":
        return bundle({ disabled: s.zoom <= MIN }, { click: () => send({ type: "zoom", by: -STEP }) });
      case "zoom-in":
        return bundle({ disabled: s.zoom >= MAX }, { click: () => send({ type: "zoom", by: STEP }) });
      case "fit":
        return bundle({}, { click: () => send({ type: "fit" }) });
      case "viewport":
        return bundle({}, {
          keydown: ev => {
            if (ev.key === "+" || ev.key === "=") send({ type: "zoom", by: STEP });
            else if (ev.key === "-") send({ type: "zoom", by: -STEP });
            else if (ev.key === "0") send({ type: "fit" });
          }
        });
      case "copy":
        return bundle({}, { click: () => send({ type: "copy" }) });
      default:
        return bundle();
    }
  }

  /** @param {MermaidState} s @param {string} part */
  function children(s, part) {
    if (part === "zoom-label") return [`${Math.round(s.zoom * 100)}%`];
    if (part === "copy") return [iconSlot(s.copied ? "check" : "copy")];
    if (part === "status") return s.status ? [s.status] : [];
    return undefined;
  }

  return createMachine({ initial, transition, props, children });
}
