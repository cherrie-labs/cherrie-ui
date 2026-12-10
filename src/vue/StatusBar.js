/* 생성물 — 고치지 않는다. 원천: src/partmap/status-bar.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const StatusBarRoot = defineComponent({
  name: "StatusBar",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined }, size: { type: [Boolean, String, Number], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "role": "img" }, ...attrs, class: cx("cherrie-status-bar", {"lg":"cherrie-status-bar--lg"}[props.size], attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const StatusBarSegment = defineComponent({
  name: "StatusBarSegment",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined }, tone: { type: [Boolean, String, Number], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "i";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-status-bar__seg", {"success":"cherrie-status-bar__seg--success","warning":"cherrie-status-bar__seg--warning","danger":"cherrie-status-bar__seg--danger","info":"cherrie-status-bar__seg--info","later":"cherrie-status-bar__seg--later"}[props.tone], attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const StatusBarLegend = defineComponent({
  name: "StatusBarLegend",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "ul";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-status-bar__legend", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const StatusBarKey = defineComponent({
  name: "StatusBarKey",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined }, tone: { type: [Boolean, String, Number], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "li";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-status-bar__key", {"success":"cherrie-status-bar__key--success","warning":"cherrie-status-bar__key--warning","danger":"cherrie-status-bar__key--danger","info":"cherrie-status-bar__key--info","later":"cherrie-status-bar__key--later"}[props.tone], attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const StatusBarCount = defineComponent({
  name: "StatusBarCount",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-status-bar__n", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const StatusBarField = defineComponent({
  name: "StatusBarField",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-status-bar-field", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const StatusBarFieldValue = defineComponent({
  name: "StatusBarFieldValue",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-status-bar-field__value", attrs.class) }, slots.default ? slots.default() : []);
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
