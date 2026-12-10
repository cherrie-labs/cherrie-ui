/* 생성물 — 고치지 않는다. 원천: src/partmap/cluster.json + scripts/gen/vue.mjs(Vue 틀). 다시 만들기: node scripts/gen/build.mjs */
import { defineComponent, h } from "vue";
import { cx } from "./shared.js";

const ClusterRoot = defineComponent({
  name: "Cluster",
  inheritAttrs: false,
  props: { as: { type: [String, Object, Function], default: undefined }, gap: { type: [Boolean, String, Number], default: undefined }, justify: { type: [Boolean, String, Number], default: undefined }, align: { type: [Boolean, String, Number], default: undefined }, nowrap: { type: [Boolean, String, Number], default: undefined } },
  setup(props, { attrs, slots }) {
    return () => {
      const tag = props.as || "div";
      return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...attrs, class: cx("cherrie-cluster", {"2":"cherrie-cluster--2","4":"cherrie-cluster--4","8":"cherrie-cluster--8","12":"cherrie-cluster--12","16":"cherrie-cluster--16","24":"cherrie-cluster--24","32":"cherrie-cluster--32","tight":"cherrie-cluster--tight","item":"cherrie-cluster--item","group":"cherrie-cluster--group","block":"cherrie-cluster--block","section":"cherrie-cluster--section"}[props.gap], {"start":"cherrie-cluster--start","center":"cherrie-cluster--center","end":"cherrie-cluster--end","between":"cherrie-cluster--between"}[props.justify], {"top":"cherrie-cluster--top","bottom":"cherrie-cluster--bottom","baseline":"cherrie-cluster--baseline"}[props.align], props.nowrap && "cherrie-cluster--nowrap", attrs.class) }, slots.default ? slots.default() : []);
    };
  }
});

export const Cluster = ClusterRoot;
