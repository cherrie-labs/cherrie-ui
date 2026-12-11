/* 생성물 — 고치지 않는다. 원천: src/partmap/switch.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const SwitchRoot = defineComponent({
  name: "Switch",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "label";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-switch", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const SwitchInput = defineComponent({
  name: "SwitchInput",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "input";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...(tag === "input" ? { "type": "checkbox" } : {}), ...{ "role": "switch" }, ...attrs, class: cx(attrs.class) });
    };
  }
});

const SwitchTrack = defineComponent({
  name: "SwitchTrack",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-switch__track", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

export const Switch = Object.assign(SwitchRoot, {
  Input: SwitchInput,
  Track: SwitchTrack
});
