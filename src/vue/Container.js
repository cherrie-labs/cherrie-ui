/* 생성물 — 고치지 않는다. 원천: src/partmap/container.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const ContainerRoot = defineComponent({
  name: "Container",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined }, measure: { type: [Boolean, String, Number], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-container", {"fluid":"cherrie-container--fluid","prose":"cherrie-container--prose"}[props.measure], attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

export const Container = ContainerRoot;
