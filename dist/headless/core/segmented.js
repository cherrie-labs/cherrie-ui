/* 생성물 — 고치지 않는다. 원천: src/headless/core/segmented.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ref, bundle } from "./machine.js";
const READY_MS = 50;
export const segmented = {
  name: "segmented",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    thumb: { find: [{ part: true }], generate: { tag: "span", near: "root", where: "prepend" } },
    item: { find: [{ native: "label" }], tag: "label", many: true, read: { text: { text: true } } },
    input: {
      find: [{ native: "input[type=radio]" }],
      tag: "input",
      many: true,
      read: { checked: { prop: "checked" }, value: { prop: "value" } }
    }
  },
  controls: {
    value: {
      type: "string",
      /** @param {SegState} s */
      get: (s) => {
        const r = s.radios.find((x) => x.checked);
        return r ? r.value : "";
      },
      set: (v) => ({ type: "set", value: v }),
      normalize: (v) => v == null ? "" : String(v)
    }
  },
  create: (init) => createSegmented(init)
};
const toRadio = (raw) => ({ key: raw.key, checked: !!raw.checked, value: String(raw.value ?? "") });
export function createSegmented(init) {
  const initial = {
    radios: (init.items.input || []).map(toRadio),
    labels: (init.items.item || []).map((x) => x.key),
    ready: false,
    mounted: false
  };
  const index = (s) => Math.max(0, s.radios.findIndex((r) => r.checked));
  function measure(s, fx, reveal) {
    const label = s.labels[index(s)];
    if (!label) return;
    fx.push({ type: "measure-into", target: ref("item", label), into: ref("root"), vars: { left: "--_x", width: "--_w" }, reveal });
  }
  function watch(fx) {
    fx.push({ type: "observe-resize", id: "segmented", targets: [ref("root"), ref("item")], then: { type: "resize" } });
  }
  function transition(s, e, fx) {
    switch (e.type) {
      case "mount":
        measure(s, fx, true);
        watch(fx);
        fx.push({ type: "watch-overflow", id: "segmented-overflow", target: ref("root") });
        fx.push({ type: "timer", id: "ready", ms: READY_MS, then: { type: "ready" } });
        return { ...s, mounted: true };
      case "ready":
        measure(s, fx, true);
        return { ...s, ready: true };
      case "resize":
        measure(s, fx, false);
        return s;
      case "pick": {
        const radios = s.radios.map((r2) => ({ ...r2, checked: r2.key === e.key }));
        const next = { ...s, radios };
        measure(next, fx, true);
        const r = radios.find((x) => x.checked);
        fx.push({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`, detail: { value: r ? r.value : null } });
        return next;
      }
      case "set": {
        const v = String(e.value ?? "");
        const radios = s.radios.map((r) => ({ ...r, checked: r.value === v }));
        radios.forEach((r) => fx.push({ type: "set-prop", target: ref("input", r.key), prop: "checked", value: r.checked }));
        const next = { ...s, radios };
        measure(next, fx, true);
        return next;
      }
      case "$items": {
        if (e.part === "input") {
          const next = { ...s, radios: (
            /** @type {any[]} */
            e.items.map(toRadio)
          ) };
          if (s.mounted) measure(next, fx, false);
          return next;
        }
        if (e.part === "item") {
          const next = { ...s, labels: (
            /** @type {any[]} */
            e.items.map((x) => x.key)
          ) };
          if (s.mounted) {
            watch(fx);
            measure(next, fx, false);
          }
          return next;
        }
        return s;
      }
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({ role: "radiogroup", "data-ready": flag(s.ready) }, {}, {
          "--_n": String(s.radios.length || 1),
          "--_i": String(index(s))
        });
      case "thumb":
        return bundle({ "aria-hidden": "true", "data-cherrie-part": "thumb" });
      case "input": {
        const r = s.radios.find((x) => x.key === key);
        return bundle({}, { input: () => {
          if (r) send({ type: "pick", key: r.key });
        } });
      }
      default:
        return bundle();
    }
  }
  return createMachine({
    initial,
    transition,
    props,
    controls: segmented.controls,
    onConnect: (send) => {
      send({ type: "mount" });
      return () => {
      };
    },
    api: (send, get) => ({
      value: () => {
        const r = get().radios.find((x) => x.checked);
        return r ? r.value : null;
      },
      set: (v) => send({ type: "set", value: v })
    })
  });
}
