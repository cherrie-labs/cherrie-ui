/* 생성물 — 고치지 않는다. 원천: src/headless/core/toggle-button.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ariaBool, ref, bundle } from "./machine.js";
export const toggleButton = {
  name: "toggle-button",
  parts: {
    root: { find: [{ self: true }], tag: "button" }
  },
  options: {
    pressed: { any: [{ attr: "aria-pressed", equals: "true" }, { attr: "aria-checked", equals: "true" }] },
    radio: { attr: "role", equals: "radio" },
    disabled: { any: [{ prop: "disabled" }, { attr: "aria-disabled", equals: "true" }] },
    // 다른 부품이 켜짐을 맡는 단추: 묶음 안, 또는 미리 정한 기간 단추
    managed: { any: [{ ancestor: '[data-cherrie~="toggle-group"]', attr: "data-cherrie", present: true }, { attr: "data-preset", present: true }] }
  },
  controls: {
    pressed: {
      type: "boolean",
      get: (s) => s.pressed,
      set: (v) => ({ type: "set", pressed: !!v }),
      normalize: (v) => !!v
    }
  },
  create: (init) => createToggleButton(init)
};
export function createToggleButton(init) {
  const o = init.options;
  const initial = { pressed: !!o.pressed, radio: !!o.radio, disabled: !!o.disabled, managed: !!o.managed };
  function transition(s, e, fx) {
    switch (e.type) {
      case "click": {
        if (s.managed || s.disabled) return s;
        const pressed = !s.pressed;
        fx.push({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`, detail: { pressed } });
        return { ...s, pressed };
      }
      case "set":
        return { ...s, pressed: !!e.pressed };
      case "toggle":
        return { ...s, pressed: !s.pressed };
      case "$options": {
        const n = (
          /** @type {any} */
          e.options
        );
        return { ...s, pressed: !!n.pressed, radio: !!n.radio, disabled: !!n.disabled, managed: !!n.managed };
      }
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    if (part !== "root" || s.managed) return bundle();
    return bundle({
      "aria-pressed": s.radio ? void 0 : ariaBool(s.pressed),
      "data-pressed": s.radio ? void 0 : flag(s.pressed),
      "aria-checked": s.radio ? ariaBool(s.pressed) : void 0,
      "data-checked": s.radio ? flag(s.pressed) : void 0,
      "data-disabled": flag(s.disabled)
    }, {
      click: () => send({ type: "click" })
    });
  }
  return createMachine({
    initial,
    transition,
    props,
    controls: toggleButton.controls,
    api: (send, get) => ({
      set: (on) => send({ type: "set", pressed: !!on }),
      toggle: () => send({ type: "toggle" }),
      isOn: () => get().pressed
    })
  });
}
