/* 생성물 — 고치지 않는다. 원천: src/partmap/page.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const PageRoot = defineComponent({
  name: "Page",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-page", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const PageBody = defineComponent({
  name: "PageBody",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-page__body", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const PageAside = defineComponent({
  name: "PageAside",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, side: { type: /** @type {import("vue").PropType<"end">} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "aside";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-page__aside", {"end":"cherrie-page__aside--end"}[/** @type {NonNullable<typeof props.side>} */ (props.side)], attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const PageHeader = defineComponent({
  name: "PageHeader",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "header";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-page-header", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const PageHeaderRow = defineComponent({
  name: "PageHeaderRow",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-page-header__row", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const PageLabel = defineComponent({
  name: "PageLabel",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "p";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-page-header__label", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const PageTitle = defineComponent({
  name: "PageTitle",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "h1";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-page-header__title", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const PageDescription = defineComponent({
  name: "PageDescription",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "p";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-page-header__desc", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const PageMeta = defineComponent({
  name: "PageMeta",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-page-header__meta", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const PageActions = defineComponent({
  name: "PageActions",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-page-header__actions", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const PageShell = defineComponent({
  name: "PageShell",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, fold: { type: /** @type {import("vue").PropType<"lg">} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-page-shell", {"lg":"cherrie-page-shell--fold-lg"}[/** @type {NonNullable<typeof props.fold>} */ (props.fold)], attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const PageShellNav = defineComponent({
  name: "PageShellNav",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "nav";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-page-shell__nav", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

export const Page = Object.assign(PageRoot, {
  Body: PageBody,
  Aside: PageAside,
  Header: PageHeader,
  HeaderRow: PageHeaderRow,
  Label: PageLabel,
  Title: PageTitle,
  Description: PageDescription,
  Meta: PageMeta,
  Actions: PageActions,
  Shell: PageShell,
  ShellNav: PageShellNav
});
