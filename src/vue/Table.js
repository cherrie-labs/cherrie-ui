/* 생성물 — 고치지 않는다. 원천: src/partmap/table.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { overflow as overflowSpec } from "../headless/core/index.js";
import { createComponent } from "../headless/vue/index.js";
import { cx } from "./shared.js";

/** 헤드리스 동작 overflow(넘침 표시 등)을 붙이는 공급자 */
const Overflow = createComponent(overflowSpec, { displayName: "Overflow" });

const TableRoot = defineComponent({
  name: "Table",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, density: { type: /** @type {import("vue").PropType<"compact" | "comfortable">} */ ([Boolean, String, Number]), default: undefined }, fixed: { type: /** @type {import("vue").PropType<boolean>} */ ([Boolean, String, Number]), default: undefined }, single: { type: /** @type {import("vue").PropType<boolean>} */ ([Boolean, String, Number]), default: undefined }, stack: { type: /** @type {import("vue").PropType<boolean>} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "table";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-table", {"compact":"cherrie-table--compact","comfortable":"cherrie-table--comfortable"}[/** @type {NonNullable<typeof props.density>} */ (props.density)], props.fixed && "cherrie-table--fixed", props.single && "cherrie-table--single", props.stack && "cherrie-table--stack", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const TableWrap = defineComponent({
  name: "TableWrap",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, scroll: { type: /** @type {import("vue").PropType<boolean>} */ ([Boolean, String, Number]), default: undefined }, stack: { type: /** @type {import("vue").PropType<boolean>} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return typeof tag === "string" ? h(Overflow, null, { default: () => h(Overflow.Root, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, as: tag, class: cx("cherrie-table-wrap", props.scroll && "cherrie-table-wrap--scroll", props.stack && "cherrie-table-wrap--stack", attrs.class) }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] }) }) : h(tag, { ...(/** @type {string | import("vue").Component} */ (tag) === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-table-wrap", props.scroll && "cherrie-table-wrap--scroll", props.stack && "cherrie-table-wrap--stack", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const TableHead = defineComponent({
  name: "TableHead",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "thead";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx(attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const TableBody = defineComponent({
  name: "TableBody",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "tbody";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx(attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const TableRow = defineComponent({
  name: "TableRow",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, interactive: { type: /** @type {import("vue").PropType<boolean>} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "tr";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx(props.interactive && "cherrie-table__row--interactive", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const TableHeaderCell = defineComponent({
  name: "TableHeaderCell",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, column: { type: /** @type {import("vue").PropType<"primary" | "num" | "select" | "actions" | "nowrap">} */ ([Boolean, String, Number]), default: undefined }, sticky: { type: /** @type {import("vue").PropType<boolean>} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "th";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...(tag === "th" ? { "scope": "col" } : {}), ...attrs, class: cx({"primary":"cherrie-table__primary","num":"cherrie-table__num","select":"cherrie-table__select","actions":"cherrie-table__actions","nowrap":"cherrie-table__nowrap"}[/** @type {NonNullable<typeof props.column>} */ (props.column)], props.sticky && "cherrie-table__sticky", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const TableCell = defineComponent({
  name: "TableCell",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, column: { type: /** @type {import("vue").PropType<"primary" | "num" | "select" | "actions" | "nowrap" | "muted" | "danger">} */ ([Boolean, String, Number]), default: undefined }, sticky: { type: /** @type {import("vue").PropType<boolean>} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "td";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx({"primary":"cherrie-table__primary","num":"cherrie-table__num","select":"cherrie-table__select","actions":"cherrie-table__actions","nowrap":"cherrie-table__nowrap","muted":"cherrie-table__muted","danger":"cherrie-table__danger"}[/** @type {NonNullable<typeof props.column>} */ (props.column)], props.sticky && "cherrie-table__sticky", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const TableSort = defineComponent({
  name: "TableSort",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "button";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-table__sort", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const TableExpand = defineComponent({
  name: "TableExpand",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "button";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-table__expand", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const TablePrimary = defineComponent({
  name: "TablePrimary",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-table__primary", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const TableSub = defineComponent({
  name: "TableSub",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-table__sub", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const TableTruncate = defineComponent({
  name: "TableTruncate",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-table__truncate", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const TableSortUp = defineComponent({
  name: "TableSortUp",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "polyline";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "points": "7 9 12 4 17 9" }, ...attrs, class: cx("cherrie-table__sort-up", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const TableSortDown = defineComponent({
  name: "TableSortDown",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "polyline";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "points": "7 15 12 20 17 15" }, ...attrs, class: cx("cherrie-table__sort-down", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const TableDetail = defineComponent({
  name: "TableDetail",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "tr";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-table__detail", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const TableEmpty = defineComponent({
  name: "TableEmpty",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "tr";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-table__empty", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const TableLoading = defineComponent({
  name: "TableLoading",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "tr";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-table__loading", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const TableGroup = defineComponent({
  name: "TableGroup",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "tr";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-table__group", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const TableGroupName = defineComponent({
  name: "TableGroupName",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-table__group-name", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

export const Table = Object.assign(TableRoot, {
  Wrap: TableWrap,
  Head: TableHead,
  Body: TableBody,
  Row: TableRow,
  HeaderCell: TableHeaderCell,
  Cell: TableCell,
  Sort: TableSort,
  Expand: TableExpand,
  Primary: TablePrimary,
  Sub: TableSub,
  Truncate: TableTruncate,
  SortUp: TableSortUp,
  SortDown: TableSortDown,
  Detail: TableDetail,
  Empty: TableEmpty,
  Loading: TableLoading,
  Group: TableGroup,
  GroupName: TableGroupName
});
