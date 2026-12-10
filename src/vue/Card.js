/* 생성물 — 고치지 않는다. 원천: src/partmap/card.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const CardRoot = defineComponent({
  name: "Card",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined }, interactive: { type: [Boolean, String, Number], default: undefined }, density: { type: [Boolean, String, Number], default: undefined }, variant: { type: [Boolean, String, Number], default: undefined }, product: { type: [Boolean, String, Number], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "article";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-card", props.interactive && "cherrie-card--interactive", {"compact":"cherrie-card--compact"}[props.density], {"sunken":"cherrie-card--sunken"}[props.variant], props.product && "cherrie-card--product", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const CardHeader = defineComponent({
  name: "CardHeader",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-card__head", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const CardTitle = defineComponent({
  name: "CardTitle",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "h3";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-card__title", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const CardMeta = defineComponent({
  name: "CardMeta",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-card__meta", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const CardEnd = defineComponent({
  name: "CardEnd",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-card__end", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const CardBody = defineComponent({
  name: "CardBody",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-card__body", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const CardPrice = defineComponent({
  name: "CardPrice",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-card__price", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const CardFooter = defineComponent({
  name: "CardFooter",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-card__foot", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Title: CardTitle,
  Meta: CardMeta,
  End: CardEnd,
  Body: CardBody,
  Price: CardPrice,
  Footer: CardFooter
});
