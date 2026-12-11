/* 생성물 — 고치지 않는다. 원천: src/partmap/filter-bar.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { filterBar as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/vue/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "FilterBar" });

const FilterBarToggle = defineComponent({
  name: "FilterBarToggle",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Toggle, { ...attrs, class: cx("cherrie-btn", "cherrie-btn--secondary", "cherrie-btn--sm", "cherrie-filter-bar__sheet-toggle", attrs.class) }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] });
  }
});

const FilterBarSheet = defineComponent({
  name: "FilterBarSheet",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Sheet, { ...attrs, class: cx("cherrie-bottom-sheet", "cherrie-bottom-sheet--adaptive", "cherrie-filter-bar__sheet", attrs.class) }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] });
  }
});

const FilterBarRoot = defineComponent({
  name: "FilterBarRoot",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Root, { "role": "group", ...attrs, class: cx("cherrie-filter-bar", attrs.class) }, { default: () => [h(H.Slot, { part: "toggle", rank: 1, render: FilterBarToggle }), ...((slots.default ? [h(H.Scope, { ranks: {"toggle":1} }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] })] : slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [])), h(FilterBarSheet)] });
  }
});

const FilterBarSearch = defineComponent({
  name: "FilterBarSearch",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => [h(H.Search, { ...attrs, class: cx("cherrie-input-wrap", "cherrie-filter-bar__search", attrs.class) }, { default: () => (slots.default ? [h(H.Scope, { ranks: {"toggle":0} }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] })] : slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []) }), h(H.Slot, { part: "toggle", rank: 0, render: FilterBarToggle })];
  }
});

const FilterBarGroup = defineComponent({
  name: "FilterBarGroup",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Group, { "role": "group", ...attrs, class: cx("cherrie-filter-bar__group", attrs.class) }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] });
  }
});

const FilterBarLabel = defineComponent({
  name: "FilterBarLabel",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h("span", { ...attrs, class: cx("cherrie-filter-bar__label", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
  }
});

const FilterBarSeparator = defineComponent({
  name: "FilterBarSeparator",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h("hr", { "aria-orientation": "vertical", ...attrs, class: cx("cherrie-filter-bar__sep", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
  }
});

const FilterBarActions = defineComponent({
  name: "FilterBarActions",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h("div", { ...attrs, class: cx("cherrie-filter-bar__actions", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
  }
});

const FilterBarActionLabel = defineComponent({
  name: "FilterBarActionLabel",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h("span", { ...attrs, class: cx("cherrie-filter-bar__action-label", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
  }
});

const FilterBarReset = defineComponent({
  name: "FilterBarReset",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Reset, { ...attrs, class: cx(attrs.class) }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] });
  }
});

/** 공급자. DOM 을 그리지 않는다. 옵션(sheet, sheetFound, sheetMade, sheetBody)·v-model 값(없음)·on<사건> 을 받는다 */
export const FilterBar = defineComponent({
  name: "FilterBar",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(H, attrs, slots);
  }
});
// 만들어 넣는 부위(Toggle, Sheet)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다
Object.assign(FilterBar, {
  Root: FilterBarRoot,
  Search: FilterBarSearch,
  Group: FilterBarGroup,
  Label: FilterBarLabel,
  Separator: FilterBarSeparator,
  Actions: FilterBarActions,
  ActionLabel: FilterBarActionLabel,
  Reset: FilterBarReset,
  Headless: H
});
