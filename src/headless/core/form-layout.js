/* FormLayout — 폼 위 오류 요약. 요약의 링크가 해당 칸으로 스크롤하고 초점을 옮긴다. DOM 을 모른다. 옛 행동: src/js/form-layout.js
   마크업: <form data-cherrie="form-layout"> 안에 role="alert" tabindex="-1" hidden 인 요약 상자. 상자 안에 제목(목록 바로 앞 요소)과 목록(ul).
   showSummary([{ id, message }]) 가 목록을 채우고(칸이 화면에 놓인 순서로) 제목에 개수를 적고 상자를 보이며 초점을 상자로 옮긴다.
   hideSummary() 로 숨긴다. 칸의 순서는 폼 안 입력 칸(control)을 읽은 차례(문서 순서)로 정한다. 폼에 없는 id 는 맨 뒤.
   링크를 누르면 효과 scroll-into-view(block center, 담는 칸 없음) + focus(preventScroll). 폼에 없는 id 의 링크는 브라우저 기본 이동에 맡긴다.
   목록·제목은 한 번이라도 showSummary 를 부르기 전에는 건드리지 않는다(작성자가 서버에서 그린 요약을 지우지 않는다). */

import { createMachine, bundle, flag, ref } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */

/**
 * @typedef {{ id: string, message: string }} SummaryError
 * @typedef {{ controls: Array<{ key: string, id?: string }>, errors: SummaryError[] | null, shown: boolean }} LayoutState
 */

/**
 * 칸이 놓인 순서로. 폼에 없는 칸은 맨 뒤(제자리 순서는 그대로)
 * @param {SummaryError[]} errors
 * @param {string[]} ids
 * @returns {SummaryError[]}
 */
export function inDocumentOrder(errors, ids) {
  const at = (/** @type {string} */ id) => { const i = ids.indexOf(id); return i < 0 ? Infinity : i; };
  return errors.map((er, i) => ({ er, i })).sort((a, b) => (at(a.er.id) - at(b.er.id)) || (a.i - b.i)).map(x => x.er);
}

/**
 * 명령형 API
 * @typedef {{ showSummary: (errors: ReadonlyArray<{ id: string, message: string }>) => void, hideSummary: () => void, focusField: (id: string) => void }} FormLayoutApi
 */

/** @type {import("./contract").ComponentSpec<FormLayoutApi, import("./contract").NoEvents>} */
export const formLayout = {
  name: "form-layout",
  parts: {
    root: { find: [{ self: true }], tag: "form" },
    summary: { find: [{ role: ["alert"] }], tag: "div" },
    title: { find: [{ native: "div:has(+ ul)" }], within: "summary", tag: "div" },
    list: { find: [{ native: "ul" }], within: "summary", tag: "ul" },
    control: { find: [{ native: "input[id], select[id], textarea[id]" }], many: true, tag: "input", read: { id: { attr: "id" } } }
  },
  create: init => createFormLayout(init)
};

/** @param {MachineInit} init */
export function createFormLayout(init) {
  /** @type {LayoutState} */
  const initial = { controls: /** @type {any} */ (init.items.control || []), errors: null, shown: false };
  const ids = (/** @type {LayoutState} */ s) => s.controls.map(c => String(c.id || ""));

  /** @param {LayoutState} s @param {import("./contract").MachineEvent} e @param {import("./contract").Effect[]} fx @returns {LayoutState} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "$items":
        return e.part === "control" ? { ...s, controls: /** @type {any} */ (e.items) } : s;
      case "show": {
        const errors = inDocumentOrder(/** @type {SummaryError[]} */ (e.errors || []).map(x => ({ id: String(x.id), message: String(x.message) })), ids(s));
        fx.push({ type: "focus", target: ref("summary") });
        return { ...s, errors, shown: true };
      }
      case "hide":
        return s.shown ? { ...s, shown: false } : s;
      case "go":
        // 칸으로: 가운데로 스크롤하고(움직임 줄이기면 바로) 초점을 둔다. 초점이 스크롤을 다시 하지 않게 preventScroll
        fx.push({ type: "scroll-into-view", target: ref("root", /** @type {string} */ (e.id)), block: "center" });
        fx.push({ type: "focus", target: ref("root", /** @type {string} */ (e.id)), preventScroll: true });
        return s;
      default:
        return s;
    }
  }

  /** @param {LayoutState} s @param {string} part */
  function props(s, part) {
    switch (part) {
      case "summary":
        return bundle({ role: "alert", tabindex: "-1", hidden: flag(!s.shown) });
      default:
        return bundle();
    }
  }

  /** @param {LayoutState} s @param {string} part @param {(e: import("./contract").MachineEvent) => void} send */
  function children(s, part, send) {
    if (!s.errors) return undefined;
    if (part === "title") return [`입력을 확인해 주세요. 오류가 ${s.errors.length}개 있습니다`];
    if (part !== "list") return undefined;
    const known = ids(s);
    return s.errors.map((er, i) => ({
      tag: "li", key: `${i}:${er.id}`,
      children: [{
        tag: "a", key: "a", attrs: { href: `#${er.id}`, "data-cherrie-part": "error-link" },
        on: {
          click: (/** @type {import("./contract").NeutralEvent} */ ev) => {
            if (!known.includes(er.id)) return;
            ev.preventDefault();
            send({ type: "go", id: er.id });
          }
        },
        children: [er.message]
      }]
    }));
  }

  return createMachine({
    initial,
    transition,
    props,
    children,
    /** @param {(e: import("./contract").MachineEvent) => void} send */
    api: send => /** @satisfies {FormLayoutApi} */ ({
      /** 요약을 채우고 보인다. errors: [{ id, message }] */
      showSummary: (/** @type {ReadonlyArray<{ id: string; message: string; }>} */ errors) => send({ type: "show", errors }),
      hideSummary: () => send({ type: "hide" }),
      /** 칸으로 가서 초점을 둔다 */
      focusField: (/** @type {string} */ id) => send({ type: "go", id })
    })
  });
}
