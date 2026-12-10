/* 생성물 — 고치지 않는다. 원천: src/partmap/dialog.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { dialog as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/vue/index.js";
import { describe } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const H = createComponent(spec, { decorate: describe, displayName: "Dialog" });

const DialogBack = defineComponent({
  name: "DialogBack",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Back, { ...attrs, class: cx(attrs.class) }, { default: () => slots.default ? slots.default() : [] });
  }
});

const DialogOpener = defineComponent({
  name: "DialogOpener",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Opener, { "type": "button", ...attrs, class: cx(attrs.class) }, { default: () => slots.default ? slots.default() : [] });
  }
});

const DialogRoot = defineComponent({
  name: "DialogRoot",
  inheritAttrs: false,
  props: { sheet: { type: [String, Boolean], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => h(H.Root, { ...attrs, class: cx("cherrie-overlay", props.sheet && "cherrie-overlay--sheet", attrs.class) }, { default: () => slots.default ? slots.default() : [] });
  }
});

const DialogPanel = defineComponent({
  name: "DialogPanel",
  inheritAttrs: false,
  props: { size: { type: [String, Boolean], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => h(H.Panel, { ...attrs, class: cx("cherrie-dialog", {"lg":"cherrie-dialog--lg","full":"cherrie-dialog--full"}[props.size], attrs.class) }, { default: () => slots.default ? slots.default() : [] });
  }
});

const DialogHead = defineComponent({
  name: "DialogHead",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Head, { ...attrs, class: cx("cherrie-dialog__head", attrs.class) }, { default: () => [h(DialogBack), ...(slots.default ? slots.default() : [])] });
  }
});

const DialogTitle = defineComponent({
  name: "DialogTitle",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Title, { ...attrs, class: cx("cherrie-dialog__title", attrs.class) }, { default: () => slots.default ? slots.default() : [] });
  }
});

const DialogTools = defineComponent({
  name: "DialogTools",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h("div", { ...attrs, class: cx("cherrie-dialog__tools", attrs.class) }, slots.default ? slots.default() : []);
  }
});

const DialogClose = defineComponent({
  name: "DialogClose",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Close, { "type": "button", "aria-label": "닫기", ...attrs, class: cx("cherrie-dialog__close", attrs.class) }, { default: () => slots.default ? slots.default() : [icon("x")] });
  }
});

const DialogBody = defineComponent({
  name: "DialogBody",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Body, { ...attrs, class: cx("cherrie-dialog__body", attrs.class) }, { default: () => slots.default ? slots.default() : [] });
  }
});

const DialogFooter = defineComponent({
  name: "DialogFooter",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Footer, { ...attrs, class: cx("cherrie-dialog__foot", attrs.class) }, { default: () => slots.default ? slots.default() : [] });
  }
});

const DialogCancel = defineComponent({
  name: "DialogCancel",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Cancel, { "type": "button", ...attrs, class: cx(attrs.class) }, { default: () => slots.default ? slots.default() : [] });
  }
});

const DialogCloser = defineComponent({
  name: "DialogCloser",
  inheritAttrs: false,
  setup(props, { attrs, slots }) {
    return () => h(H.Closer, { "type": "button", ...attrs, class: cx(attrs.class) }, { default: () => slots.default ? slots.default() : [] });
  }
});

/** 공급자. DOM 을 그리지 않는다. 옵션(alert, variant, open)·v-model 값(open)·on<사건> 을 받는다 */
export const Dialog = defineComponent({
  name: "Dialog",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(H, attrs, slots);
  }
});
Object.assign(Dialog, {
  Opener: DialogOpener,
  Root: DialogRoot,
  Panel: DialogPanel,
  Head: DialogHead,
  Title: DialogTitle,
  Tools: DialogTools,
  Close: DialogClose,
  Body: DialogBody,
  Footer: DialogFooter,
  Cancel: DialogCancel,
  Closer: DialogCloser,
  Back: DialogBack,
  Headless: H
});
