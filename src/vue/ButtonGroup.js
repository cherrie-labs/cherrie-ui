/* 생성물 — 고치지 않는다. 원천: src/partmap/button-group.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const ButtonGroupRoot = defineComponent({
  name: "ButtonGroup",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined }, orientation: { type: [Boolean, String, Number], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "role": "group" }, ...attrs, class: cx("cherrie-button-group", {"vertical":"cherrie-button-group--vertical"}[props.orientation], attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

export const ButtonGroup = ButtonGroupRoot;
