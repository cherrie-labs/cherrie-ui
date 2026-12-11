/* 생성물 — 고치지 않는다. 원천: src/partmap/multi-select.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { multiSelect as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/vue/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "MultiSelect" });

const MultiSelectTagList = defineComponent({
  name: "MultiSelectTagList",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.TagList, { ...attrs, class: cx(attrs.class) }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] });
  }
});

const MultiSelectClear = defineComponent({
  name: "MultiSelectClear",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Clear, { ...attrs, class: cx("cherrie-multi-select__clear", attrs.class) }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] });
  }
});

const MultiSelectTrigger = defineComponent({
  name: "MultiSelectTrigger",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Toggle, { ...attrs, class: cx("cherrie-multi-select__toggle", attrs.class) }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] });
  }
});

const MultiSelectHiddenInputs = defineComponent({
  name: "MultiSelectHiddenInputs",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Values, { ...attrs, class: cx(attrs.class) }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] });
  }
});

const MultiSelectListbox = defineComponent({
  name: "MultiSelectListbox",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Listbox, { ...attrs, class: cx("cherrie-listbox", attrs.class) }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] });
  }
});

const MultiSelectLive = defineComponent({
  name: "MultiSelectLive",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Live, { ...attrs, class: cx(attrs.class) }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] });
  }
});

const MultiSelectField = defineComponent({
  name: "MultiSelectField",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Root, { ...attrs, class: cx("cherrie-multi-select", attrs.class) }, { default: () => [...(slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []), h(MultiSelectHiddenInputs), h(MultiSelectListbox), h(MultiSelectLive)] });
  }
});

const MultiSelectInputGroup = defineComponent({
  name: "MultiSelectInputGroup",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h("div", { ...attrs, class: cx("cherrie-multi-select__control", attrs.class) }, [...((slots.default ? [h(H.Scope, { ranks: {"clear":0,"toggle":0} }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] })] : slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [])), h(H.Slot, { part: "clear", rank: 0, render: MultiSelectClear }), h(H.Slot, { part: "toggle", rank: 0, render: MultiSelectTrigger })]);
  }
});

const MultiSelectTags = defineComponent({
  name: "MultiSelectTags",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h("div", { ...attrs, class: cx("cherrie-multi-select__tags", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
  }
});

const MultiSelectInput = defineComponent({
  name: "MultiSelectInput",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => [h(MultiSelectTagList), h(H.Input, { "type": "text", ...attrs, class: cx("cherrie-multi-select__input", attrs.class) }, { default: () => (slots.default ? [h(H.Scope, { ranks: {"clear":1,"toggle":1} }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] })] : slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []) }), h(H.Slot, { part: "clear", rank: 1, render: MultiSelectClear }), h(H.Slot, { part: "toggle", rank: 1, render: MultiSelectTrigger })];
  }
});

const MultiSelectSource = defineComponent({
  name: "MultiSelectSource",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Source, { "hidden": true, "multiple": true, ...attrs, class: cx("cherrie-multi-select__source", attrs.class) }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] });
  }
});

const MultiSelectOption = defineComponent({
  name: "MultiSelectOption",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.SourceOption, { ...attrs, class: cx(attrs.class) }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] });
  }
});

/** 공급자. DOM 을 그리지 않는다. 옵션(disabled, readOnly, invalid, name, placeholder, maxVisible, max, emptyText)·v-model 값(value)·on<사건> 을 받는다 */
export const MultiSelect = defineComponent({
  name: "MultiSelect",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(H, attrs, slots);
  }
});
// 만들어 넣는 부위(TagList, Clear, Trigger, HiddenInputs, Listbox, Live)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다
Object.assign(MultiSelect, {
  Field: MultiSelectField,
  InputGroup: MultiSelectInputGroup,
  Tags: MultiSelectTags,
  Input: MultiSelectInput,
  Source: MultiSelectSource,
  Option: MultiSelectOption,
  Headless: H
});
