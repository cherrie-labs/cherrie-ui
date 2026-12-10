/* 생성물 — 고치지 않는다. 원천: src/partmap/dialog.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { dialog as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/vue/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "Dialog" });

const DialogBack = defineComponent({
  name: "DialogBack",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Back, { ...attrs, class: cx(attrs.class) }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] });
  }
});

const DialogTrigger = defineComponent({
  name: "DialogTrigger",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Opener, { "type": "button", ...attrs, class: cx(attrs.class) }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] });
  }
});

const DialogOverlay = defineComponent({
  name: "DialogOverlay",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Root, { ...attrs, class: cx("cherrie-overlay", attrs.class) }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] });
  }
});

const DialogContent = defineComponent({
  name: "DialogContent",
  inheritAttrs: false,
  props: { size: { type: /** @type {import("vue").PropType<"lg" | "full">} */ ([String, Boolean]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => h(H.Panel, { ...attrs, class: cx("cherrie-dialog", {"lg":"cherrie-dialog--lg","full":"cherrie-dialog--full"}[/** @type {NonNullable<typeof props.size>} */ (props.size)], attrs.class) }, { default: () => [h(H.Slot, { part: "back", rank: 1, render: DialogBack }), ...((slots.default ? [h(H.Scope, { ranks: {"back":1} }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] })] : slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []))] });
  }
});

const DialogHeader = defineComponent({
  name: "DialogHeader",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Head, { ...attrs, class: cx("cherrie-dialog__head", attrs.class) }, { default: () => [h(H.Slot, { part: "back", rank: 0, render: DialogBack }), ...((slots.default ? [h(H.Scope, { ranks: {"back":0} }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] })] : slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []))] });
  }
});

const DialogTitle = defineComponent({
  name: "DialogTitle",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Title, { ...attrs, class: cx("cherrie-dialog__title", attrs.class) }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] });
  }
});

const DialogTools = defineComponent({
  name: "DialogTools",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h("div", { ...attrs, class: cx("cherrie-dialog__tools", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
  }
});

const DialogCloseIcon = defineComponent({
  name: "DialogCloseIcon",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Close, { "type": "button", "aria-label": "닫기", ...attrs, class: cx("cherrie-dialog__close", attrs.class) }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [icon("x")] });
  }
});

const DialogBody = defineComponent({
  name: "DialogBody",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Body, { ...attrs, class: cx("cherrie-dialog__body", attrs.class) }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] });
  }
});

const DialogFooter = defineComponent({
  name: "DialogFooter",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Footer, { ...attrs, class: cx("cherrie-dialog__foot", attrs.class) }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] });
  }
});

const DialogCancel = defineComponent({
  name: "DialogCancel",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Cancel, { "type": "button", ...attrs, class: cx(attrs.class) }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] });
  }
});

const DialogClose = defineComponent({
  name: "DialogClose",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Closer, { "type": "button", ...attrs, class: cx(attrs.class) }, { default: () => slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : [] });
  }
});

/** 공급자. DOM 을 그리지 않는다. 옵션(alert, variant, sheet, open)·v-model 값(open)·on<사건> 을 받는다 */
export const Dialog = defineComponent({
  name: "Dialog",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(H, attrs, slots);
  }
});
// 만들어 넣는 부위(Back)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다
Object.assign(Dialog, {
  Trigger: DialogTrigger,
  Overlay: DialogOverlay,
  Content: DialogContent,
  Header: DialogHeader,
  Title: DialogTitle,
  Tools: DialogTools,
  CloseIcon: DialogCloseIcon,
  Body: DialogBody,
  Footer: DialogFooter,
  Cancel: DialogCancel,
  Close: DialogClose,
  Headless: H
});
