/* OtpInput — 인증번호 칸. 한 칸에 한 자리, 자동 이동, 붙여 넣기로 한 번에 채움. DOM 을 모른다. 옛 행동: src/js/otp-input.js
   뿌리(data-cherrie="otp-input", role="group")에 연결 층이 칸 상자(cells, 맨 앞)·숨은 값 칸(hidden, 맨 끝)·오류 칸(error, 필드 묶음 끝)을 만들어 넣는다.
   칸(input)은 children("cells") 로 그린다. 다시 보내기 줄은 작성자가 둔다: [data-otp-timer](남은 시간), [data-otp-resend](단추), [data-otp-hint].
   다 채우면 cherrie-otp-input:complete { value }, 바뀔 때마다 cherrie-otp-input:change, 다시 보내기 cherrie-otp-input:resend, 시간이 다 되면 :expire.
   옛 이름 cherrie-otp:* 는 cherrie-<부품 이름>:* 규칙(React on<사건> prop 으로 잇는 규칙)에 맞춰 바꿨다. */

import { createMachine, flag, ref, bundle, idFor } from "./machine.js";
import { errorProps, errorChildren, invalidAttrs, ERROR_OWNER } from "./field-error.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").VNode} VNode */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").PropBundle} PropBundle */

/**
 * 명령형 API
 * @typedef {{
 *   getValue: () => string,
 *   setError: (message?: string) => void,
 *   clearError: () => void,
 *   reset: () => void,
 *   focus: () => void,
 *   startTimer: (sec: number) => void,
 *   refresh: () => void,
 *   setValue: (value: string) => void,
 * }} OtpInputApi
 */
/**
 * 사건(cherrie-otp-input:<사건>)과 detail
 * @typedef {{ change: { value: string }, complete: { value: string }, resend: {}, expire: {} }} OtpInputEvents
 */

/**
 * @typedef {{
 *   length: number, name: string, label: string,
 *   digits: string[],
 *   error: string,
 *   disabled: boolean, readOnly: boolean,
 *   left: number | null,
 * }} OtpState
 */

const DEFAULT_ERROR = "인증번호가 맞지 않습니다. 다시 확인해 주세요.";
/** @param {unknown} s */
const digitsOf = s => String(s == null ? "" : s).replace(/\D/g, "");
/** @param {number} n */
const pad2 = n => (n < 10 ? "0" : "") + n;
/** @param {number} sec */
const clockText = sec => `${pad2(Math.floor(sec / 60))}:${pad2(sec % 60)}`;

/** @type {Record<string, import("./contract").ControlSpec>} */
const CONTROLS = {
  value: {
    type: "string",
    get: s => s.digits.join(""),
    set: v => ({ type: "set-value", value: v }),
    normalize: v => digitsOf(v),
    // 바깥이 값을 쥐면 친 자리는 요청만 한다. 칸 옮기기(초점)는 남기고, 바뀌지 않은 값의 change·complete 는 내지 않는다
    keep: (next, prev, fx) => [{ ...next, digits: prev.digits }, fx.filter(f => f.type !== "emit")]
  }
};

/** @type {import("./contract").ComponentSpec<OtpInputApi, OtpInputEvents>} */
export const otpInput = {
  name: "otp-input",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    cells: { generate: { tag: "div", near: "root", where: "prepend" } },
    hidden: { generate: { tag: "input", near: "root", where: "append" } },
    // 오류 문장은 필드 묶음(뿌리의 부모)의 맨 끝. 옛 스크립트의 Cherrie.fieldError.place 와 같다. 부모가 없으면 칸 상자 뒤
    error: { generate: { tag: "div", near: "root", up: 1, where: "append", fallback: [{ near: "cells", where: "after" }] } },
    timer: { find: [{ attr: "data-otp-timer" }], tag: "span" },
    resend: { find: [{ attr: "data-otp-resend" }], tag: "button" },
    hint: { find: [{ attr: "data-otp-hint" }], tag: "span" }
  },
  options: {
    length: { attr: "data-length", number: true, default: 6 },
    name: { attr: "data-name" },
    cellLabel: { attr: "data-cell-label", default: "인증번호" },
    value: { attr: "data-value" },
    invalid: { attr: "data-invalid" },
    disabled: { attr: "data-disabled", present: true },
    readOnly: { attr: "data-readonly", present: true },
    timer: { attr: "data-timer", number: true, default: 0 },
    hasTimer: { any: [{ part: "timer", attr: "data-otp-timer", present: true }, { part: "resend", attr: "data-otp-resend", present: true }] }
  },
  controls: CONTROLS,
  create: init => createOtp(init)
};

/** @param {MachineInit} init */
export function createOtp(init) {
  const o = init.options;
  const length = Math.max(1, Math.floor(Number(o.length) || 6));
  const base = init.ids.root || idFor(init, "otp");
  const errId = `${base}-err`;
  /** @param {number} i */
  const cellId = i => `${base}-c${i}`;
  const first = digitsOf(o.value).slice(0, length);

  /** @type {OtpState} */
  const initial = {
    length,
    name: /** @type {string} */ (o.name || ""),
    label: /** @type {string} */ (o.cellLabel || "인증번호"),
    digits: Array.from({ length }, (_, i) => first.charAt(i)),
    error: /** @type {string} */ (o.invalid || ""),
    disabled: !!o.disabled,
    readOnly: !!o.readOnly,
    left: null
  };

  /** @param {OtpState} s */
  const locked = s => s.disabled || s.readOnly;
  /** @param {OtpState} s */
  const value = s => s.digits.join("");
  /** @param {Effect[]} fx @param {number} i */
  const focusCell = (fx, i) => fx.push({ type: "focus", target: ref("cells", cellId(i)) });

  /** 값이 바뀌었음을 알린다. 사용자가 다 채웠으면 complete 도 */
  /** @param {OtpState} s @param {Effect[]} fx @param {boolean} fromUser */
  function update(s, fx, fromUser) {
    const v = value(s);
    fx.push(/** @satisfies {import("./contract").Emit<OtpInputEvents, "change">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`, detail: { value: v } }));
    if (fromUser && v.length === s.length) fx.push(/** @satisfies {import("./contract").Emit<OtpInputEvents, "complete">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:complete`, detail: { value: v } }));
    return s;
  }

  /** @param {OtpState} s */
  const clearError = s => (s.error ? { ...s, error: "" } : s);

  /** i 칸부터 숫자를 채운다. 마지막으로 채운 칸 다음(없으면 마지막 칸)으로 초점을 옮기고 글자를 고른다 */
  /** @param {OtpState} s @param {number} i @param {unknown} str @param {Effect[]} fx */
  function fill(s, i, str, fx) {
    const d = digitsOf(str);
    if (!d) return s;
    const digits = s.digits.slice();
    for (let k = 0; k < d.length && i + k < s.length; k++) digits[i + k] = d.charAt(k);
    const next = Math.min(i + d.length, s.length - 1);
    focusCell(fx, next);
    fx.push({ type: "select", target: ref("cells", cellId(next)) });
    return update({ ...clearError(s), digits }, fx, true);
  }

  /** @param {OtpState} s @param {number} i @param {string} v */
  const setDigit = (s, i, v) => {
    if (s.digits[i] === v) return s;
    const digits = s.digits.slice();
    digits[i] = v;
    return { ...s, digits };
  };

  /** @param {OtpState} s @param {unknown} sec @param {Effect[]} fx */
  function startTimer(s, sec, fx) {
    fx.push({ type: "cancel-timer", id: "tick" });
    const left = Math.max(0, Math.floor(Number(sec) || 0));
    if (left > 0) fx.push({ type: "timer", id: "tick", ms: 1000, then: { type: "tick" } });
    return { ...s, left };
  }

  /** @param {OtpState} s @param {MachineEvent} e @param {Effect[]} fx @returns {OtpState} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "$mount": {
        let next = s;
        if (value(s)) next = update(next, fx, false);
        const t0 = Math.floor(Number(o.timer) || 0);
        if (t0 > 0 && o.hasTimer) next = startTimer(next, t0, fx);
        return next;
      }
      case "cell-input": {
        const i = /** @type {number} */ (e.index);
        const raw = String(e.value ?? "");
        let d = digitsOf(raw);
        // 이미 숫자가 든 칸에 한 글자를 치면 새로 친 글자만 쓴다(옛 스크립트는 inputType·data 로 가렸다. 코어는 칸의 옛 값을 한 번 빼서 가린다)
        const prev = s.digits[i];
        if (prev && d.length === 2 && d.includes(prev)) d = d.replace(prev, "");
        if (!d) return update(setDigit(s, i, ""), fx, false);
        return fill(setDigit(s, i, ""), i, d, fx);
      }
      case "key": {
        if (locked(s)) return s;
        const i = /** @type {number} */ (e.index);
        switch (e.key) {
          case "Backspace": {
            const c = clearError(s);
            if (c.digits[i]) return update(setDigit(c, i, ""), fx, false);
            if (i > 0) {
              focusCell(fx, i - 1);
              return update(setDigit(c, i - 1, ""), fx, false);
            }
            return c;
          }
          case "Delete":
            return update(setDigit(s, i, ""), fx, false);
          case "ArrowLeft": if (i > 0) focusCell(fx, i - 1); return s;
          case "ArrowRight": if (i < s.length - 1) focusCell(fx, i + 1); return s;
          case "Home": focusCell(fx, 0); return s;
          case "End": focusCell(fx, s.length - 1); return s;
          default: return s;
        }
      }
      case "paste": {
        if (locked(s)) return s;
        const d = digitsOf(e.text);
        // 한 번에 전체 자리를 붙여 넣으면 어느 칸에서든 처음부터 채운다
        return fill(s, d.length >= s.length ? 0 : /** @type {number} */ (e.index), d, fx);
      }
      case "cell-focus":
        fx.push({ type: "select", target: ref("cells", cellId(/** @type {number} */ (e.index))) });
        return s;
      case "resend":
        fx.push(/** @satisfies {import("./contract").Emit<OtpInputEvents, "resend">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:resend` }));
        return s;
      case "tick": {
        if (s.left === null || s.left <= 0) return s;
        const left = s.left - 1;
        if (left > 0) fx.push({ type: "timer", id: "tick", ms: 1000, then: { type: "tick" } });
        else fx.push(/** @satisfies {import("./contract").Emit<OtpInputEvents, "expire">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:expire` }));
        return { ...s, left };
      }
      case "start-timer":
        return startTimer(s, e.sec, fx);
      case "set-error":
        fx.push({ type: "replay", target: ref("cells"), attr: "data-shake" });
        focusCell(fx, 0);
        return { ...s, error: /** @type {string} */ (e.message) || DEFAULT_ERROR };
      case "clear-error":
        return clearError(s);
      case "reset": {
        focusCell(fx, 0);
        return update({ ...clearError(s), digits: s.digits.map(() => "") }, fx, false);
      }
      case "focus": {
        const at = s.digits.findIndex(d => !d);
        focusCell(fx, at < 0 ? s.length - 1 : at);
        return s;
      }
      case "set-value": {
        const d = digitsOf(e.value).slice(0, s.length);
        const digits = s.digits.map((_, i) => d.charAt(i));
        return digits.join("") === value(s) ? s : { ...s, digits };
      }
      case "$options": {
        const n = /** @type {any} */ (e.options);
        return { ...s, disabled: !!n.disabled, readOnly: !!n.readOnly };
      }
      default:
        return s;
    }
  }

  /** @param {OtpState} s @param {string} part @param {string | undefined} key @param {(e: MachineEvent) => void} send @returns {PropBundle | null} */
  function props(s, part, key, send) {
    const timed = s.left !== null;
    switch (part) {
      case "root":
        // 칸 수(data-length)는 디자인이 6자리를 3·3 으로 띄우는 데 읽는다. 바닐라는 작성자가 적고, React·Vue 는 length 옵션만 받으므로 코어가 단다
        return bundle({ ...ERROR_OWNER, "data-length": String(s.length), "data-invalid": flag(!!s.error), "data-expired": timed ? flag(s.left === 0) : undefined });
      case "cells":
        return bundle({ "data-cherrie-part": "cells" });
      case "hidden":
        return bundle({ type: "hidden", name: s.name || undefined, value: value(s) });
      case "error": {
        const b = errorProps(errId, s.error, true);
        return b && bundle({ ...b.attrs, role: "alert" });
      }
      case "resend":
        return bundle({ disabled: timed ? flag(/** @type {number} */ (s.left) > 0) : undefined }, {
          click: () => send({ type: "resend" })
        });
      case "hint":
        return bundle({ hidden: timed ? flag(s.left === 0) : undefined });
      default:
        return bundle();
    }
  }

  /** @param {OtpState} s @param {number} i @param {(e: MachineEvent) => void} send @returns {VNode} */
  function cellNode(s, i, send) {
    return {
      tag: "input",
      key: `c${i}`,
      attrs: {
        id: cellId(i),
        type: "text",
        inputmode: "numeric",
        pattern: "[0-9]*",
        autocomplete: i === 0 ? "one-time-code" : "off",
        "aria-label": `${s.label} ${s.length}자리 중 ${i + 1}번째`,
        enterkeyhint: "done",
        "aria-describedby": errId,
        "data-cherrie-part": "cell",
        disabled: flag(s.disabled),
        readonly: flag(s.readOnly),
        "data-disabled": flag(s.disabled),
        "data-filled": flag(s.digits[i] !== ""),
        ...invalidAttrs(!!s.error),
        value: s.digits[i]
      },
      on: {
        input: (ev, info) => send({ type: "cell-input", index: i, value: info.value }),
        keydown: ev => {
          if (locked(s)) return;
          const k = ev.key || "";
          const nav = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Home", "End"].includes(k);
          // 숫자만. 조합 중인 키(한글 입력기의 Process)는 한 글자가 아니므로 막지 않는다. 글자는 input 에서 걸러진다
          const other = k.length === 1 && !ev.ctrlKey && !ev.metaKey && !ev.altKey && !/\d/.test(k);
          if (nav || other) ev.preventDefault();
          if (nav) send({ type: "key", key: k, index: i });
        },
        paste: (ev, info) => {
          if (locked(s)) return;
          ev.preventDefault();
          send({ type: "paste", index: i, text: info.text || "" });
        },
        focusin: () => send({ type: "cell-focus", index: i })
      }
    };
  }

  /** @param {OtpState} s @param {string} part @param {(e: MachineEvent) => void} send */
  function children(s, part, send) {
    if (part === "cells") return s.digits.map((_, i) => cellNode(s, i, send));
    if (part === "error") return errorChildren(s.error);
    if (part === "timer" && s.left !== null) return [clockText(s.left)];
    return undefined;
  }

  return createMachine({
    controls: CONTROLS,
    initial,
    transition,
    props,
    children,
    mount: true,
    /** @param {(e: MachineEvent) => void} send @param {() => OtpState} get */
    api: (send, get) => /** @satisfies {OtpInputApi} */ ({
      getValue: () => value(get()),
      setError: (/** @type {string | undefined} */ msg) => send({ type: "set-error", message: msg }),
      clearError: () => send({ type: "clear-error" }),
      reset: () => send({ type: "reset" }),
      focus: () => send({ type: "focus" }),
      startTimer: (/** @type {number} */ sec) => send({ type: "start-timer", sec }),
      // 꺼짐·읽기 전용(data-disabled·data-readonly)은 바뀌면 연결 층이 다시 읽는다. 옛 API 를 남겨 둔다
      refresh: () => {},
      setValue: (/** @type {string} */ v) => send({ type: "set-value", value: v })
    })
  });
}
