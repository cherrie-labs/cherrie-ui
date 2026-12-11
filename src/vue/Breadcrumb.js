/* 생성물 — 고치지 않는다. 원천: src/partmap/breadcrumb.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const BreadcrumbRoot = defineComponent({
  name: "Breadcrumb",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "nav";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-breadcrumb", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const BreadcrumbList = defineComponent({
  name: "BreadcrumbList",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "ol";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-breadcrumb__list", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const BreadcrumbItem = defineComponent({
  name: "BreadcrumbItem",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "li";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-breadcrumb__item", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const BreadcrumbLink = defineComponent({
  name: "BreadcrumbLink",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "a";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-breadcrumb__link", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const BreadcrumbSeparator = defineComponent({
  name: "BreadcrumbSeparator",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "aria-hidden": "true" }, ...attrs, class: cx("cherrie-breadcrumb__sep", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const BreadcrumbCurrent = defineComponent({
  name: "BreadcrumbCurrent",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "aria-current": "page" }, ...attrs, class: cx("cherrie-breadcrumb__current", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const BreadcrumbMore = defineComponent({
  name: "BreadcrumbMore",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "button";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-breadcrumb__more", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

export const Breadcrumb = Object.assign(BreadcrumbRoot, {
  List: BreadcrumbList,
  Item: BreadcrumbItem,
  Link: BreadcrumbLink,
  Separator: BreadcrumbSeparator,
  Current: BreadcrumbCurrent,
  More: BreadcrumbMore
});
