/* 생성물 — 고치지 않는다. 원천: src/partmap/stack.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx } from "./shared.js";

const h = React.createElement;

/** Stack 자신(div) */
const StackRoot = React.forwardRef(function StackRoot({ as, className, children, gap, align, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-stack", {"2":"cherrie-stack--2","4":"cherrie-stack--4","8":"cherrie-stack--8","12":"cherrie-stack--12","16":"cherrie-stack--16","24":"cherrie-stack--24","32":"cherrie-stack--32","tight":"cherrie-stack--tight","item":"cherrie-stack--item","group":"cherrie-stack--group","block":"cherrie-stack--block","section":"cherrie-stack--section"}[gap], {"start":"cherrie-stack--start","center":"cherrie-stack--center","end":"cherrie-stack--end","stretch":"cherrie-stack--stretch"}[align], className) }, children);
});
StackRoot.displayName = "Stack";

export const Stack = StackRoot;
