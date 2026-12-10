/* 생성물 — 고치지 않는다. 원천: src/partmap/divider.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const DividerRoot = defineComponent({
  name: "Divider",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, variant: { type: /** @type {import("vue").PropType<"strong">} */ ([Boolean, String, Number]), default: undefined }, orientation: { type: /** @type {import("vue").PropType<"vertical">} */ ([Boolean, String, Number]), default: undefined }, labeled: { type: /** @type {import("vue").PropType<boolean>} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const vt = (props.orientation === "vertical" && {"tag":"span","props":{"role":"separator","aria-orientation":"vertical"}}) || (props.labeled && {"tag":"div","props":{"role":"separator"}}) || null;
      const tag = props.as || (vt && vt.tag) || "hr";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...(!props.as && vt ? vt.props : {}), ...attrs, class: cx("cherrie-divider", {"strong":"cherrie-divider--strong"}[/** @type {NonNullable<typeof props.variant>} */ (props.variant)], {"vertical":"cherrie-divider--vertical"}[/** @type {NonNullable<typeof props.orientation>} */ (props.orientation)], props.labeled && "cherrie-divider--label", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const DividerLabel = defineComponent({
  name: "DividerLabel",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-divider__label", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

export const Divider = Object.assign(DividerRoot, {
  Label: DividerLabel
});
