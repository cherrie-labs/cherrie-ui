/* ToggleButton — 켜고 끄는 단추 하나. DOM 을 모른다.
   뿌리(data-cherrie="toggle-button")는 단추다. 켜짐의 원천은 마크업의 aria-pressed(단추가 role=radio 면 aria-checked)이고,
   누르면 뒤집어 같은 이름의 ARIA 와 data-pressed(radio 면 data-checked)를 한 번에 바꾼다.
   ToggleGroup 안의 단추는 묶음이 켜짐을 맡는다. 이 단추는 그때 아무것도 적지 않고 누름도 받지 않는다(한 요소를 두 부품이 맡는 규칙).
   DateRangeInput 의 미리 정한 기간 단추(data-preset)도 그 부품이 켜짐을 맡으므로 같다.
   켜질 때 아이콘을 채운 굵기로 바꾸는 일은 디자인 몫이다(src/design/pressed-icons.js). */

import { createMachine, flag, ariaBool, ref, bundle } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {(e: MachineEvent) => void} Send */

/** @typedef {{ pressed: boolean, radio: boolean, disabled: boolean, managed: boolean }} ToggleState */

/**
 * 명령형 API
 * @typedef {{ set: (on: boolean) => void, toggle: () => void, isOn: () => boolean }} ToggleButtonApi
 */
/**
 * 사건(cherrie-toggle-button:<사건>)과 detail
 * @typedef {{ change: { pressed: boolean } }} ToggleButtonEvents
 */

/** @type {import("./contract").ComponentSpec<ToggleButtonApi, ToggleButtonEvents>} */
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
      get: (/** @type {ToggleState} */ s) => s.pressed,
      set: v => ({ type: "set", pressed: !!v }),
      normalize: v => !!v
    }
  },
  create: init => createToggleButton(init)
};

/** @param {MachineInit} init */
export function createToggleButton(init) {
  const o = init.options;
  /** @type {ToggleState} */
  const initial = { pressed: !!o.pressed, radio: !!o.radio, disabled: !!o.disabled, managed: !!o.managed };

  /** @param {ToggleState} s @param {MachineEvent} e @param {Effect[]} fx */
  function transition(s, e, fx) {
    switch (e.type) {
      case "click": {
        if (s.managed || s.disabled) return s;
        const pressed = !s.pressed;
        fx.push(/** @satisfies {import("./contract").Emit<ToggleButtonEvents, "change">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`, detail: { pressed } }));
        return { ...s, pressed };
      }
      case "set":
        return { ...s, pressed: !!e.pressed };
      case "toggle":
        return { ...s, pressed: !s.pressed };
      case "$options": {
        const n = /** @type {any} */ (e.options);
        return { ...s, pressed: !!n.pressed, radio: !!n.radio, disabled: !!n.disabled, managed: !!n.managed };
      }
      default:
        return s;
    }
  }

  /** @param {ToggleState} s @param {string} part @param {string | undefined} key @param {Send} send */
  function props(s, part, key, send) {
    if (part !== "root" || s.managed) return bundle();
    return bundle({
      "aria-pressed": s.radio ? undefined : ariaBool(s.pressed),
      "data-pressed": s.radio ? undefined : flag(s.pressed),
      "aria-checked": s.radio ? ariaBool(s.pressed) : undefined,
      "data-checked": s.radio ? flag(s.pressed) : undefined,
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
    /** @param {(e: import("./contract").MachineEvent) => void} send @param {() => ToggleState} get */
    api: (send, get) => /** @satisfies {ToggleButtonApi} */ ({
      set: (/** @type {boolean} */ on) => send({ type: "set", pressed: !!on }),
      toggle: () => send({ type: "toggle" }),
      isOn: () => get().pressed
    })
  });
}
