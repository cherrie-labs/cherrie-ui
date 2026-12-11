/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/dom/own-write.js. 다시 만들기: node scripts/build_packages.mjs */
export const ownWrite = { depth: 0 };
export function asOwnWrite(fn) {
  ownWrite.depth++;
  try {
    fn();
  } finally {
    ownWrite.depth--;
  }
}
