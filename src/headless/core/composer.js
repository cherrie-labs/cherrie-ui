/* Composer — 쓰고 보내는 칸. DOM 을 모른다.
   Enter 는 보내고 Shift+Enter 는 줄을 바꾼다. 한글 조합 중의 Enter(isComposing, Safari 는 keyCode 229)는 글자를 확정하는 키라 보내지 않는다.
   보내기: 쓴 글(앞뒤 빈칸을 뗀 것)이 있고 막히지 않았고(aria-disabled) 답이 흘러나오는 중(streaming)이 아닐 때
   cherrie-composer:send { text } 를 낸다. 소비자가 막으면(preventDefault) 쓴 글을 지우지 않고, 아니면 칸을 비운다.
   칸 높이는 글에 맞춰 늘어난다(효과 autosize). 멈추기 단추는 cherrie-composer:stop 을 낸다.
   보내기 단추는 쓴 글이 없거나 막혔으면 disabled 다. 흘러나오기가 시작되면 꺼지고(held), 그 뒤 글을 치면 다시 켜진다(옛 스크립트와 같다).
   다시 켜져도 흘러나오는 동안의 보내기는 막힌다. 그동안 보내기 단추는 CSS 로 감춰져 있고 멈추기 단추가 보인다. */

import { createMachine, bundle } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */

/**
 * 명령형 API
 * @typedef {{ setStreaming: (on: boolean) => void, setValue: (text: string) => void }} ComposerApi
 */
/**
 * 사건(cherrie-composer:<사건>)과 detail. send 는 막을 수 있다(preventDefault)
 * @typedef {{ send: { text: string }, stop: {} }} ComposerEvents
 */

/** @type {import("./contract").ComponentSpec<ComposerApi, ComposerEvents>} */
export const composer = {
  name: "composer",
  parts: {
    root: { find: [{ self: true }], tag: "form" },
    input: { find: [{ native: "textarea" }], tag: "textarea" },
    send: { find: [{ native: "button[type=submit]" }], tag: "button" },
    stop: { find: [{ part: true }], tag: "button" }
  },
  options: {
    value: { part: "input", prop: "value" },
    // 막힘: 마크업은 aria-disabled="true", React 는 disabled(참·거짓)
    disabled: { attr: "aria-disabled", equals: "true" },
    // 마크업이 흘러나오는 중으로 시작할 수 있다(미리보기의 「답을 기다리는 중」)
    streaming: { attr: "data-status", equals: "streaming" }
  },
  create: init => createComposer(init)
};

/** @typedef {{ value: string, disabled: boolean, streaming: boolean, held: boolean }} ComposerState */

/** @param {import("./contract").MachineInit} init */
function createComposer(init) {
  const o = /** @type {any} */ (init.options);
  const streaming0 = o.streaming === true;
  // held: 흘러나오기가 시작된 뒤 아직 글을 치지 않았다. 그동안 보내기 단추를 끈다
  /** @type {ComposerState} */
  const initial = { value: String(o.value ?? ""), disabled: o.disabled === true || o.disabled === "true", streaming: streaming0, held: streaming0 };
  /** 흘러나오는 중 여부를 바꾼다. 시작하면 단추를 끄고, 끝나면 푼다 */
  /** @param {ComposerState} s @param {boolean} on @returns {ComposerState} */
  const stream = (s, on) => (on === s.streaming ? s : { ...s, streaming: on, held: on });

  /** @param {ComposerState} s */
  const blocked = s => s.disabled || s.streaming;

  /** @param {ComposerState} s @param {any} e @param {import("./contract").Effect[]} fx @returns {ComposerState} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "connect":
        fx.push({ type: "autosize", target: { $part: "input" } });
        return s;
      case "input":
        fx.push({ type: "autosize", target: { $part: "input" } });
        if (e.value === s.value && !s.held) return s;
        return { ...s, value: String(e.value ?? ""), held: false };
      case "submit": {
        const text = s.value.trim();
        if (!text || blocked(s)) return s;
        fx.push(/** @satisfies {import("./contract").Emit<ComposerEvents, "send">} */ ({ type: "emit", target: { $part: "root" }, name: "cherrie-composer:send", detail: { text }, cancelable: true, then: { type: "sent" } }));
        return s;
      }
      case "sent":
        fx.push({ type: "autosize", target: { $part: "input" } });
        return { ...s, value: "" };
      case "stop":
        fx.push(/** @satisfies {import("./contract").Emit<ComposerEvents, "stop">} */ ({ type: "emit", target: { $part: "root" }, name: "cherrie-composer:stop" }));
        return s;
      case "set-streaming":
        return stream(s, !!e.on);
      case "set-value":
        fx.push({ type: "autosize", target: { $part: "input" } });
        fx.push({ type: "focus", target: { $part: "input" } });
        return { ...s, value: String(e.value ?? "") };
      case "$options": {
        // React 는 disabled·streaming prop 으로, 바닐라는 마크업으로 준다. 바닐라의 data-status 는 코어가 적은 값이라 다시 읽어도 같다
        const o = /** @type {any} */ (e.options);
        const disabled = o.disabled === true || o.disabled === "true";
        const next = stream(s, o.streaming === true);
        return disabled === next.disabled ? next : { ...next, disabled };
      }
      default:
        return s;
    }
  }

  /** @param {ComposerState} s @param {string} part @param {string | undefined} _key @param {(e: import("./contract").MachineEvent) => void} send */
  function props(s, part, _key, send) {
    switch (part) {
      case "root":
        // aria-disabled 는 옵션의 원천이기도 하다(바닐라는 같은 값을 다시 적는다). React 는 disabled prop 으로 준다
        return bundle({ "data-status": s.streaming ? "streaming" : null, "aria-disabled": s.disabled ? "true" : null }, {
          submit: ev => { ev.preventDefault(); send({ type: "submit" }); }
        });
      case "input":
        return bundle({ value: s.value }, {
          input: (_ev, info) => send({ type: "input", value: info.value }),
          keydown: ev => {
            // 한글 조합 중: isComposing, 그리고 Safari 는 조합을 끝내는 Enter 를 keyCode 229 로만 알린다
            if (ev.key !== "Enter" || ev.shiftKey || ev.isComposing || ev.keyCode === 229) return;
            ev.preventDefault();
            send({ type: "submit" });
          }
        });
      case "send":
        // 단추가 직접 보낸다(form 제출은 막는다). 뿌리가 form 이 아니어도 같다. form 의 requestSubmit() 은 뿌리 submit 이 받는다
        return bundle({ disabled: !s.value.trim() || s.disabled || s.held }, { click: ev => { ev.preventDefault(); send({ type: "submit" }); } });
      case "stop":
        return bundle({}, { click: () => send({ type: "stop" }) });
      default:
        return bundle();
    }
  }

  return createMachine({
    initial,
    transition,
    props,
    onConnect: send => { send({ type: "connect" }); return () => {}; },
    /** @param {(e: import("./contract").MachineEvent) => void} send */
    api: send => /** @satisfies {ComposerApi} */ ({
      setStreaming: (/** @type {boolean} */ on) => send({ type: "set-streaming", on: !!on }),
      setValue: (/** @type {string} */ text) => send({ type: "set-value", value: text })
    })
  });
}
