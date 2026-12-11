/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/dom/nested.js. 다시 만들기: node scripts/build_packages.mjs */
import { start } from "../vanilla/index.js";
export function attachNested(el, specs, o = {}) {
  if (!el || !specs || !specs.length) return () => {
  };
  const app = start(specs, { root: el, document: el.ownerDocument, shared: o.shared, decorate: o.decorate });
  return () => app.stop();
}
