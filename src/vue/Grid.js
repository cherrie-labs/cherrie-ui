/* 생성물 — 고치지 않는다. 원천: src/partmap/grid.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const GridRoot = defineComponent({
  name: "Grid",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined }, columns: { type: [Boolean, String, Number], default: undefined }, gap: { type: [Boolean, String, Number], default: undefined }, top: { type: [Boolean, String, Number], default: undefined }, alignHeads: { type: [Boolean, String, Number], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-grid", {"2":"cherrie-grid--2","3":"cherrie-grid--3","4":"cherrie-grid--4","6":"cherrie-grid--6","12":"cherrie-grid--12","auto":"cherrie-grid--auto"}[props.columns], {"8":"cherrie-grid--gap-8","12":"cherrie-grid--gap-12","16":"cherrie-grid--gap-16","24":"cherrie-grid--gap-24","32":"cherrie-grid--gap-32","section":"cherrie-grid--gap-section"}[props.gap], props.top && "cherrie-grid--top", props.alignHeads && "cherrie-grid--align-heads", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const GridItem = defineComponent({
  name: "GridItem",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined }, columns: { type: [Boolean, String, Number], default: undefined }, full: { type: [Boolean, String, Number], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx({"2":"cherrie-grid__span-2","3":"cherrie-grid__span-3","4":"cherrie-grid__span-4","5":"cherrie-grid__span-5","6":"cherrie-grid__span-6","7":"cherrie-grid__span-7","8":"cherrie-grid__span-8","9":"cherrie-grid__span-9","10":"cherrie-grid__span-10","12":"cherrie-grid__span-12"}[props.columns], props.full && "cherrie-grid__full", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

export const Grid = Object.assign(GridRoot, {
  Item: GridItem
});
