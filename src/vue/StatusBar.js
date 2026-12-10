/* 생성물 — 고치지 않는다. 원천: src/partmap/status-bar.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const StatusBarRoot = defineComponent({
  name: "StatusBar",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, size: { type: /** @type {import("vue").PropType<"lg">} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "role": "img" }, ...attrs, class: cx("cherrie-status-bar", {"lg":"cherrie-status-bar--lg"}[/** @type {NonNullable<typeof props.size>} */ (props.size)], attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const StatusBarSegment = defineComponent({
  name: "StatusBarSegment",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, tone: { type: /** @type {import("vue").PropType<"success" | "warning" | "danger" | "info" | "later">} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "i";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-status-bar__seg", {"success":"cherrie-status-bar__seg--success","warning":"cherrie-status-bar__seg--warning","danger":"cherrie-status-bar__seg--danger","info":"cherrie-status-bar__seg--info","later":"cherrie-status-bar__seg--later"}[/** @type {NonNullable<typeof props.tone>} */ (props.tone)], attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const StatusBarLegend = defineComponent({
  name: "StatusBarLegend",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "ul";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-status-bar__legend", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const StatusBarKey = defineComponent({
  name: "StatusBarKey",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, tone: { type: /** @type {import("vue").PropType<"success" | "warning" | "danger" | "info" | "later">} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "li";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-status-bar__key", {"success":"cherrie-status-bar__key--success","warning":"cherrie-status-bar__key--warning","danger":"cherrie-status-bar__key--danger","info":"cherrie-status-bar__key--info","later":"cherrie-status-bar__key--later"}[/** @type {NonNullable<typeof props.tone>} */ (props.tone)], attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const StatusBarCount = defineComponent({
  name: "StatusBarCount",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-status-bar__n", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const StatusBarField = defineComponent({
  name: "StatusBarField",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-status-bar-field", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const StatusBarFieldValue = defineComponent({
  name: "StatusBarFieldValue",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-status-bar-field__value", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

export const StatusBar = Object.assign(StatusBarRoot, {
  Segment: StatusBarSegment,
  Legend: StatusBarLegend,
  Key: StatusBarKey,
  Count: StatusBarCount,
  Field: StatusBarField,
  FieldValue: StatusBarFieldValue
});
