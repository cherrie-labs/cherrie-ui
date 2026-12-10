/* Composer — 쓰고 보내는 칸. DOM 을 모른다.
   Enter 는 보내고 Shift+Enter 는 줄을 바꾼다. 한글 조합 중의 Enter(isComposing, Safari 는 keyCode 229)는 글자를 확정하는 키라 보내지 않는다.
   보내기: 쓴 글(앞뒤 빈칸을 뗀 것)이 있고 막히지 않았고(aria-disabled) 답이 흘러나오는 중(streaming)이 아닐 때
   cherrie-composer:send { text } 를 낸다. 소비자가 막으면(preventDefault) 쓴 글을 지우지 않고, 아니면 칸을 비운다.
   칸 높이는 글에 맞춰 늘어난다(효과 autosize). 멈추기 단추는 cherrie-composer:stop 을 낸다.
   보내기 단추는 쓴 글이 없거나 막혔거나 흘러나오는 중이면 disabled 다.
   옛 스크립트와 다른 점: 흘러나오는 중에 글을 쳐도 보내기 단추가 켜지지 않는다(옛 것은 쳤을 때 다시 켰다. 그동안 단추는 CSS 로 감춰져 있다). */

import { createMachine, bundle } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */

/** @type {ComponentSpec} */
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
    disabled: { attr: "aria-disabled" }
  },
  create: init => createComposer(init)
};

/** @param {import("./contract").MachineInit} init */
function createComposer(init) {
  const o = /** @type {any} */ (init.options);
  const initial = { value: String(o.value ?? ""), disabled: o.disabled === true || o.disabled === "true", streaming: false };

  const blocked = s => s.disabled || s.streaming;

  function transition(s, e, fx) {
    switch (e.type) {
      case "connect":
        fx.push({ type: "autosize", target: { $part: "input" } });
        return s;
      case "input":
        fx.push({ type: "autosize", target: { $part: "input" } });
        return e.value === s.value ? s : { ...s, value: String(e.value ?? "") };
      case "submit": {
        const text = s.value.trim();
        if (!text || blocked(s)) return s;
        fx.push({ type: "emit", target: { $part: "root" }, name: "cherrie-composer:send", detail: { text }, cancelable: true, then: { type: "sent" } });
        return s;
      }
      case "sent":
        fx.push({ type: "autosize", target: { $part: "input" } });
        return { ...s, value: "" };
      case "stop":
        fx.push({ type: "emit", target: { $part: "root" }, name: "cherrie-composer:stop" });
        return s;
      case "set-streaming":
        return !!e.on === s.streaming ? s : { ...s, streaming: !!e.on };
      case "set-value":
        fx.push({ type: "autosize", target: { $part: "input" } });
        fx.push({ type: "focus", target: { $part: "input" } });
        return { ...s, value: String(e.value ?? "") };
      case "$options": {
        const d = /** @type {any} */ (e.options).disabled;
        const disabled = d === true || d === "true";
        return disabled === s.disabled ? s : { ...s, disabled };
      }
      default:
        return s;
    }
  }

  function props(s, part, _key, send) {
    switch (part) {
      case "root":
        return bundle({ "data-status": s.streaming ? "streaming" : null }, {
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
        return bundle({ disabled: !s.value.trim() || blocked(s) }, { click: ev => { ev.preventDefault(); send({ type: "submit" }); } });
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
    api: send => ({
      setStreaming: on => send({ type: "set-streaming", on: !!on }),
      setValue: text => send({ type: "set-value", value: text })
    })
  });
}
