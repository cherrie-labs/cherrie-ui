/* 생성물 — 고치지 않는다. 원천: src/partmap/skeleton.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const SkeletonRoot = defineComponent({
  name: "Skeleton",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, shape: { type: /** @type {import("vue").PropType<"circle" | "title" | "text" | "block">} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-skeleton", {"circle":"cherrie-skeleton--circle","title":"cherrie-skeleton--title","text":"cherrie-skeleton--text","block":"cherrie-skeleton--block"}[/** @type {NonNullable<typeof props.shape>} */ (props.shape)], attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

export const Skeleton = SkeletonRoot;
