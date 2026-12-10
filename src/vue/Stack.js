/* 생성물 — 고치지 않는다. 원천: src/partmap/stack.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const StackRoot = defineComponent({
  name: "Stack",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined }, gap: { type: [Boolean, String, Number], default: undefined }, align: { type: [Boolean, String, Number], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-stack", {"2":"cherrie-stack--2","4":"cherrie-stack--4","8":"cherrie-stack--8","12":"cherrie-stack--12","16":"cherrie-stack--16","24":"cherrie-stack--24","32":"cherrie-stack--32","tight":"cherrie-stack--tight","item":"cherrie-stack--item","group":"cherrie-stack--group","block":"cherrie-stack--block","section":"cherrie-stack--section"}[props.gap], {"start":"cherrie-stack--start","center":"cherrie-stack--center","end":"cherrie-stack--end","stretch":"cherrie-stack--stretch"}[props.align], attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

export const Stack = StackRoot;
