/* 생성물 — 고치지 않는다. 원천: src/partmap/section-summary.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const SectionSummaryRoot = defineComponent({
  name: "SectionSummary",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "nav";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-section-summary", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const SectionSummaryList = defineComponent({
  name: "SectionSummaryList",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "ul";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-section-summary__list", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const SectionSummaryItem = defineComponent({
  name: "SectionSummaryItem",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined }, tone: { type: [Boolean, String, Number], default: undefined }, empty: { type: [Boolean, String, Number], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "a";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-section-summary__item", {"danger":"cherrie-section-summary__item--danger","warning":"cherrie-section-summary__item--warning","info":"cherrie-section-summary__item--info","success":"cherrie-section-summary__item--success"}[props.tone], props.empty && "cherrie-section-summary__item--empty", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const SectionSummaryCount = defineComponent({
  name: "SectionSummaryCount",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-section-summary__count", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const SectionSummaryLabel = defineComponent({
  name: "SectionSummaryLabel",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-section-summary__label", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

export const SectionSummary = Object.assign(SectionSummaryRoot, {
  List: SectionSummaryList,
  Item: SectionSummaryItem,
  Count: SectionSummaryCount,
  Label: SectionSummaryLabel
});
