/* 생성물 — 고치지 않는다. 원천: src/partmap/spinner.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const SpinnerRoot = defineComponent({
  name: "Spinner",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, size: { type: /** @type {import("vue").PropType<"md" | "lg" | "xl">} */ ([Boolean, String, Number]), default: undefined }, accent: { type: /** @type {import("vue").PropType<boolean>} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "aria-hidden": "true" }, ...attrs, class: cx("cherrie-spinner", {"md":"cherrie-spinner--md","lg":"cherrie-spinner--lg","xl":"cherrie-spinner--xl"}[/** @type {NonNullable<typeof props.size>} */ (props.size)], props.accent && "cherrie-spinner--accent", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

export const Spinner = SpinnerRoot;
