/* 생성물 — 고치지 않는다. 원천: src/partmap/cluster.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx } from "./shared.js";

const h = React.createElement;

/** Cluster 자신(div) */
const ClusterRoot = React.forwardRef(function ClusterRoot({ as, className, children, gap, justify, align, nowrap, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-cluster", {"2":"cherrie-cluster--2","4":"cherrie-cluster--4","8":"cherrie-cluster--8","12":"cherrie-cluster--12","16":"cherrie-cluster--16","24":"cherrie-cluster--24","32":"cherrie-cluster--32","tight":"cherrie-cluster--tight","item":"cherrie-cluster--item","group":"cherrie-cluster--group","block":"cherrie-cluster--block","section":"cherrie-cluster--section"}[gap], {"start":"cherrie-cluster--start","center":"cherrie-cluster--center","end":"cherrie-cluster--end","between":"cherrie-cluster--between"}[justify], {"top":"cherrie-cluster--top","bottom":"cherrie-cluster--bottom","baseline":"cherrie-cluster--baseline"}[align], nowrap && "cherrie-cluster--nowrap", className) }, children);
});
ClusterRoot.displayName = "Cluster";

export const Cluster = ClusterRoot;
