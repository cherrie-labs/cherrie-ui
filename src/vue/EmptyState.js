/* 생성물 — 고치지 않는다. 원천: src/partmap/empty-state.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const EmptyStateRoot = defineComponent({
  name: "EmptyState",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, tone: { type: /** @type {import("vue").PropType<"danger">} */ ([Boolean, String, Number]), default: undefined }, density: { type: /** @type {import("vue").PropType<"compact">} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "section";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-empty", {"danger":"cherrie-empty--danger"}[/** @type {NonNullable<typeof props.tone>} */ (props.tone)], {"compact":"cherrie-empty--compact"}[/** @type {NonNullable<typeof props.density>} */ (props.density)], attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const EmptyStateMark = defineComponent({
  name: "EmptyStateMark",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, art: { type: /** @type {import("vue").PropType<boolean>} */ ([Boolean, String, Number]), default: undefined }, wiggle: { type: /** @type {import("vue").PropType<boolean>} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-empty__mark", props.art && "cherrie-empty__mark--art", props.wiggle && "cherrie-empty__mark--wiggle", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const EmptyStateTitle = defineComponent({
  name: "EmptyStateTitle",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "h3";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-empty__title", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const EmptyStateText = defineComponent({
  name: "EmptyStateText",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "p";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-empty__text", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const EmptyStateActions = defineComponent({
  name: "EmptyStateActions",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-empty__actions", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

export const EmptyState = Object.assign(EmptyStateRoot, {
  Mark: EmptyStateMark,
  Title: EmptyStateTitle,
  Text: EmptyStateText,
  Actions: EmptyStateActions
});
