/* 생성물 — 고치지 않는다. 원천: src/partmap/badge.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx, wrapText } from "./shared.js";

const BadgeRoot = defineComponent({
  name: "Badge",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, tone: { type: /** @type {import("vue").PropType<"success" | "warning" | "danger" | "info" | "accent" | "later">} */ ([Boolean, String, Number]), default: undefined }, variant: { type: /** @type {import("vue").PropType<"subtle">} */ ([Boolean, String, Number]), default: undefined }, count: { type: /** @type {import("vue").PropType<boolean>} */ ([Boolean, String, Number]), default: undefined }, ring: { type: /** @type {import("vue").PropType<boolean>} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-badge", {"success":"cherrie-badge--success","warning":"cherrie-badge--warning","danger":"cherrie-badge--danger","info":"cherrie-badge--info","accent":"cherrie-badge--accent","later":"cherrie-badge--later"}[/** @type {NonNullable<typeof props.tone>} */ (props.tone)], {"subtle":"cherrie-badge--subtle"}[/** @type {NonNullable<typeof props.variant>} */ (props.variant)], props.count && "cherrie-badge--count", props.ring && "cherrie-badge--ring", attrs.class) }, props.count ? slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] : wrapText(slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [], BadgeText));
    };
  }
});

const BadgeDot = defineComponent({
  name: "BadgeDot",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-badge__dot", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const BadgeText = defineComponent({
  name: "BadgeText",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-badge__text", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

export const Badge = Object.assign(BadgeRoot, {
  Dot: BadgeDot,
  Text: BadgeText
});
