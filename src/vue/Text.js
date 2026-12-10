/* 생성물 — 고치지 않는다. 원천: src/partmap/text.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const TextRoot = defineComponent({
  name: "Text",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined }, size: { type: [Boolean, String, Number], default: undefined }, tone: { type: [Boolean, String, Number], default: undefined }, weight: { type: [Boolean, String, Number], default: undefined }, meta: { type: [Boolean, String, Number], default: undefined }, truncate: { type: [Boolean, String, Number], default: undefined }, tabular: { type: [Boolean, String, Number], default: undefined }, prose: { type: [Boolean, String, Number], default: undefined }, clamp: { type: [Boolean, String, Number], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "p";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-text", {"sm":"cherrie-text--sm","lg":"cherrie-text--lg","caption":"cherrie-text--caption"}[props.size], {"muted":"cherrie-text--muted","subtle":"cherrie-text--subtle","danger":"cherrie-text--danger","success":"cherrie-text--success"}[props.tone], {"medium":"cherrie-text--medium","strong":"cherrie-text--strong"}[props.weight], props.meta && "cherrie-text--meta", props.truncate && "cherrie-text--truncate", props.tabular && "cherrie-text--tabular", props.prose && "cherrie-text--prose", {"2":"cherrie-text--clamp-2","3":"cherrie-text--clamp-3"}[props.clamp], attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const TextStyle = defineComponent({
  name: "TextStyle",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined }, tone: { type: [Boolean, String, Number], default: undefined }, weight: { type: [Boolean, String, Number], default: undefined }, meta: { type: [Boolean, String, Number], default: undefined }, tabular: { type: [Boolean, String, Number], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx({"muted":"cherrie-text--muted","subtle":"cherrie-text--subtle","danger":"cherrie-text--danger","success":"cherrie-text--success"}[props.tone], {"medium":"cherrie-text--medium","strong":"cherrie-text--strong"}[props.weight], props.meta && "cherrie-text--meta", props.tabular && "cherrie-text--tabular", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

export const Text = Object.assign(TextRoot, {
  Style: TextStyle
});
