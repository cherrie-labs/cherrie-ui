/* 생성물 — 고치지 않는다. 원천: src/partmap/status-dot.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const StatusDotRoot = defineComponent({
  name: "StatusDot",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, tone: { type: /** @type {import("vue").PropType<"success" | "warning" | "danger" | "info" | "neutral" | "key">} */ ([Boolean, String, Number]), default: undefined }, size: { type: /** @type {import("vue").PropType<"sm" | "lg">} */ ([Boolean, String, Number]), default: undefined }, hollow: { type: /** @type {import("vue").PropType<boolean>} */ ([Boolean, String, Number]), default: undefined }, live: { type: /** @type {import("vue").PropType<boolean>} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...(tag === "span" && attrs["aria-label"] == null ? { "aria-hidden": "true" } : {}), ...attrs, class: cx("cherrie-status-dot", {"success":"cherrie-status-dot--success","warning":"cherrie-status-dot--warning","danger":"cherrie-status-dot--danger","info":"cherrie-status-dot--info","neutral":"cherrie-status-dot--neutral","key":"cherrie-status-dot--key"}[/** @type {NonNullable<typeof props.tone>} */ (props.tone)], {"sm":"cherrie-status-dot--sm","lg":"cherrie-status-dot--lg"}[/** @type {NonNullable<typeof props.size>} */ (props.size)], props.hollow && "cherrie-status-dot--hollow", props.live && "cherrie-status-dot--live", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const StatusDotStatus = defineComponent({
  name: "StatusDotStatus",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, size: { type: /** @type {import("vue").PropType<"sm">} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-status", {"sm":"cherrie-status--sm"}[/** @type {NonNullable<typeof props.size>} */ (props.size)], attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

export const StatusDot = Object.assign(StatusDotRoot, {
  Status: StatusDotStatus
});
