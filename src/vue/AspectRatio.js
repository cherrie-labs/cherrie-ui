/* 생성물 — 고치지 않는다. 원천: src/partmap/aspect-ratio.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const AspectRatioRoot = defineComponent({
  name: "AspectRatio",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, ratio: { type: /** @type {import("vue").PropType<"1:1" | "4:3" | "16:9" | "21:9">} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-aspect", {"1:1":"cherrie-aspect--1-1","4:3":"cherrie-aspect--4-3","16:9":"cherrie-aspect--16-9","21:9":"cherrie-aspect--21-9"}[/** @type {NonNullable<typeof props.ratio>} */ (props.ratio)], attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const AspectRatioPlaceholder = defineComponent({
  name: "AspectRatioPlaceholder",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-aspect__placeholder", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

export const AspectRatio = Object.assign(AspectRatioRoot, {
  Placeholder: AspectRatioPlaceholder
});
