/* 생성물 — 고치지 않는다. 원천: src/partmap/skeleton.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const SkeletonRoot = defineComponent({
  name: "Skeleton",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined }, shape: { type: [Boolean, String, Number], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-skeleton", {"circle":"cherrie-skeleton--circle","title":"cherrie-skeleton--title","text":"cherrie-skeleton--text","block":"cherrie-skeleton--block"}[props.shape], attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

export const Skeleton = SkeletonRoot;
