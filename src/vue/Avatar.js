/* 생성물 — 고치지 않는다. 원천: src/partmap/avatar.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const AvatarRoot = defineComponent({
  name: "Avatar",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, size: { type: /** @type {import("vue").PropType<"sm" | "lg" | "xl">} */ ([Boolean, String, Number]), default: undefined }, more: { type: /** @type {import("vue").PropType<boolean>} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...(tag === "span" && attrs["aria-label"] != null ? { "role": "img" } : {}), ...attrs, class: cx("cherrie-avatar", {"sm":"cherrie-avatar--sm","lg":"cherrie-avatar--lg","xl":"cherrie-avatar--xl"}[/** @type {NonNullable<typeof props.size>} */ (props.size)], props.more && "cherrie-avatar--more", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const AvatarStatus = defineComponent({
  name: "AvatarStatus",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined }, status: { type: /** @type {import("vue").PropType<"online" | "away" | "busy">} */ ([Boolean, String, Number]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "span";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "role": "img" }, ...attrs, class: cx("cherrie-avatar__status", {"online":"cherrie-avatar__status--online","away":"cherrie-avatar__status--away","busy":"cherrie-avatar__status--busy"}[/** @type {NonNullable<typeof props.status>} */ (props.status)], attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

const AvatarGroup = defineComponent({
  name: "AvatarGroup",
  inheritAttrs: false,
  props: { as: { type: /** @type {import("vue").PropType<string | import("vue").Component>} */ ([String, Object, Function]), default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "role": "group" }, ...attrs, class: cx("cherrie-avatar-stack", attrs.class) }, slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []);
    };
  }
});

export const Avatar = Object.assign(AvatarRoot, {
  Status: AvatarStatus,
  Group: AvatarGroup
});
