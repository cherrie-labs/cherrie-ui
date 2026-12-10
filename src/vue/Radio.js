/* 생성물 — 고치지 않는다. 원천: src/partmap/radio.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const RadioRoot = defineComponent({
  name: "Radio",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "label";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-radio", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const RadioInput = defineComponent({
  name: "RadioInput",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "input";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...(tag === "input" ? { "type": "radio" } : {}), ...attrs, class: cx(attrs.class) });
    };
  }
});

const RadioDot = defineComponent({
  name: "RadioDot",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-radio__dot", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

export const Radio = Object.assign(RadioRoot, {
  Input: RadioInput,
  Dot: RadioDot
});
