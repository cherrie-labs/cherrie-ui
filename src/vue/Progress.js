/* 생성물 — 고치지 않는다. 원천: src/partmap/progress.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const ProgressRoot = defineComponent({
  name: "Progress",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined }, tone: { type: [Boolean, String, Number], default: undefined }, size: { type: [Boolean, String, Number], default: undefined }, indeterminate: { type: [Boolean, String, Number], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "role": "progressbar" }, ...(tag === "div" && attrs["aria-valuenow"] != null ? { "aria-valuemin": "0", "aria-valuemax": "100" } : {}), ...attrs, class: cx("cherrie-progress", {"success":"cherrie-progress--success","warning":"cherrie-progress--warning","danger":"cherrie-progress--danger"}[props.tone], {"sm":"cherrie-progress--sm"}[props.size], props.indeterminate && "cherrie-progress--indeterminate", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const ProgressBar = defineComponent({
  name: "ProgressBar",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-progress__bar", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const ProgressField = defineComponent({
  name: "ProgressField",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-progress-field", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const ProgressFieldHead = defineComponent({
  name: "ProgressFieldHead",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-progress-field__head", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const ProgressFieldLabel = defineComponent({
  name: "ProgressFieldLabel",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-progress-field__label", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const ProgressFieldValue = defineComponent({
  name: "ProgressFieldValue",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-progress-field__value", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const ProgressTrack = defineComponent({
  name: "ProgressTrack",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-progress-track", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const ProgressMark = defineComponent({
  name: "ProgressMark",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "aria-hidden": "true" }, ...attrs, class: cx("cherrie-progress__mark", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const ProgressMarkLabel = defineComponent({
  name: "ProgressMarkLabel",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-progress__mark-label", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const ProgressSteps = defineComponent({
  name: "ProgressSteps",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "ol";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-progress-steps", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const ProgressStep = defineComponent({
  name: "ProgressStep",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "li";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-progress-steps__step", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

export const Progress = Object.assign(ProgressRoot, {
  Bar: ProgressBar,
  Field: ProgressField,
  FieldHead: ProgressFieldHead,
  FieldLabel: ProgressFieldLabel,
  FieldValue: ProgressFieldValue,
  Track: ProgressTrack,
  Mark: ProgressMark,
  MarkLabel: ProgressMarkLabel,
  Steps: ProgressSteps,
  Step: ProgressStep
});
