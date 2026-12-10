/* 생성물 — 고치지 않는다. 원천: src/partmap/link.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const LinkRoot = defineComponent({
  name: "Link",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined }, tone: { type: [Boolean, String, Number], default: undefined }, more: { type: [Boolean, String, Number], default: undefined }, external: { type: [Boolean, String, Number], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "a";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-link", {"subtle":"cherrie-link--subtle"}[props.tone], props.more && "cherrie-link--more", props.external && "cherrie-link--external", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

const LinkExternalMark = defineComponent({
  name: "LinkExternalMark",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "aria-hidden": "true" }, ...attrs, class: cx("cherrie-link__ext", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

export const Link = Object.assign(LinkRoot, {
  ExternalMark: LinkExternalMark
});
