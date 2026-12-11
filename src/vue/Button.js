/* 생성물 — 고치지 않는다. 원천: src/partmap/button.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const ButtonRoot = defineComponent({
  name: "Button",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, variant: { type: /** @type {import("vue").PropType<"primary" | "key" | "secondary" | "text" | "danger" | "ghost">} */ ([Boolean, String, Number]), default: undefined }, size: { type: /** @type {import("vue").PropType<"xs" | "sm" | "lg">} */ ([Boolean, String, Number]), default: undefined }, block: { type: /** @type {import("vue").PropType<boolean>} */ ([Boolean, String, Number]), default: undefined }, iconOnly: { type: /** @type {import("vue").PropType<boolean>} */ ([Boolean, String, Number]), default: undefined }, pill: { type: /** @type {import("vue").PropType<boolean>} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "button";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-btn", {"primary":"cherrie-btn--primary","key":"cherrie-btn--key","secondary":"cherrie-btn--secondary","text":"cherrie-btn--text","danger":"cherrie-btn--danger","ghost":"cherrie-btn--ghost"}[/** @type {NonNullable<typeof props.variant>} */ (props.variant)], {"xs":"cherrie-btn--xs","sm":"cherrie-btn--sm","lg":"cherrie-btn--lg"}[/** @type {NonNullable<typeof props.size>} */ (props.size)], props.block && "cherrie-btn--block", props.iconOnly && "cherrie-btn--icon", props.pill && "cherrie-btn--pill", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const ButtonLabel = defineComponent({
  name: "ButtonLabel",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-btn__label", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

export const Button = Object.assign(ButtonRoot, {
  Label: ButtonLabel
});
