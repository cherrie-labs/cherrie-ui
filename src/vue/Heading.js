/* 생성물 — 고치지 않는다. 원천: src/partmap/heading.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const HeadingRoot = defineComponent({
  name: "Heading",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, size: { type: /** @type {import("vue").PropType<"1" | 1 | "2" | 2 | "3" | 3 | "4" | 4 | "display" | "display-lg">} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "h2";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-heading", {"1":"cherrie-heading--1","2":"cherrie-heading--2","3":"cherrie-heading--3","4":"cherrie-heading--4","display":"cherrie-heading--display","display-lg":"cherrie-heading--display-lg"}[/** @type {NonNullable<typeof props.size>} */ (props.size)], attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const HeadingEyebrow = defineComponent({
  name: "HeadingEyebrow",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "p";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-heading__eyebrow", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const HeadingDescription = defineComponent({
  name: "HeadingDescription",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "p";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-heading__desc", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const HeadingGroup = defineComponent({
  name: "HeadingGroup",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-heading-group", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const HeadingRow = defineComponent({
  name: "HeadingRow",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-heading-row", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const HeadingActions = defineComponent({
  name: "HeadingActions",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-heading-row__actions", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

export const Heading = Object.assign(HeadingRoot, {
  Eyebrow: HeadingEyebrow,
  Description: HeadingDescription,
  Group: HeadingGroup,
  Row: HeadingRow,
  Actions: HeadingActions
});
