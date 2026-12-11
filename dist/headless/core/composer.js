/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/core/composer.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, bundle } from "./machine.js";
export const composer = { name: "composer", parts: { root: { find: [{ self: true }], tag: "form" }, input: { find: [{ native: "textarea" }], tag: "textarea" }, send: { find: [{ native: "button[type=submit]" }], tag: "button" }, stop: { find: [{ part: true }], tag: "button" } }, options: { value: { part: "input", prop: "value" }, disabled: { attr: "aria-disabled", equals: "true" }, streaming: { attr: "data-status", equals: "streaming" } }, create: (init) => createComposer(init) };
function createComposer(init) {
  const o = init.options;
  const streaming0 = o.streaming === true;
  const initial = { value: String(o.value ?? ""), disabled: o.disabled === true || o.disabled === "true", streaming: streaming0, held: streaming0 };
  const stream = (s, on) => on === s.streaming ? s : { ...s, streaming: on, held: on };
  const blocked = (s) => s.disabled || s.streaming;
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
        return stream(s, !!e.on);
      case "set-value":
        fx.push({ type: "autosize", target: { $part: "input" } });
        fx.push({ type: "focus", target: { $part: "input" } });
        return { ...s, value: String(e.value ?? "") };
      case "$options": {
        const o2 = e.options;
        const disabled = o2.disabled === true || o2.disabled === "true";
        const next = stream(s, o2.streaming === true);
        return disabled === next.disabled ? next : { ...next, disabled };
      }
      default:
        return s;
    }
  }
  function props(s, part, _key, send) {
    switch (part) {
      case "root":
        return bundle({ "data-status": s.streaming ? "streaming" : null, "aria-disabled": s.disabled ? "true" : null }, { submit: (ev) => {
          ev.preventDefault();
          send({ type: "submit" });
        } });
      case "input":
        return bundle({ value: s.value }, { input: (_ev, info) => send({ type: "input", value: info.value }), keydown: (ev) => {
          if (ev.key !== "Enter" || ev.shiftKey || ev.isComposing || ev.keyCode === 229) return;
          ev.preventDefault();
          send({ type: "submit" });
        } });
      case "send":
        return bundle({ disabled: !s.value.trim() || s.disabled || s.held }, { click: (ev) => {
          ev.preventDefault();
          send({ type: "submit" });
        } });
      case "stop":
        return bundle({}, { click: () => send({ type: "stop" }) });
      default:
        return bundle();
    }
  }
  return createMachine({ initial, transition, props, onConnect: (send) => {
    send({ type: "connect" });
    return () => {
    };
  }, api: (send) => ({ setStreaming: (on) => send({ type: "set-streaming", on: !!on }), setValue: (text) => send({ type: "set-value", value: text }) }) });
}
