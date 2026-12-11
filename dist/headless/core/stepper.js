/* 생성물 — 고치지 않는다. 원천: src/headless/core/stepper.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ref, bundle } from "./machine.js";
const LABEL = { done: "완료", current: "진행 중", upcoming: "예정" };
export const stepper = {
  name: "stepper",
  parts: {
    root: { find: [{ self: true }], tag: "ol" },
    step: { find: [{ native: "li" }], many: true, tag: "li", read: { current: { attr: "aria-current", equals: "step", exclusive: true } } },
    /** 단계마다 하나. 화면 낭독기용 상태 글자 */
    status: { find: [{ part: true }], many: true, tag: "span" }
  },
  options: {
    step: { attr: "data-step", number: true, default: 0 },
    labelDone: { attr: "data-label-done" },
    labelCurrent: { attr: "data-label-current" },
    labelUpcoming: { attr: "data-label-upcoming" }
  },
  controls: {
    step: { type: "number", get: (s) => s.index, set: (v) => ({ type: "set", index: v, silent: true }), normalize: (v) => Number(v) || 0 }
  },
  create: (init) => createStepper(init)
};
function createStepper(init) {
  const steps0 = init.items.step || [];
  const marked = steps0.findIndex((s) => s.current);
  const labels = (o) => ({
    done: (
      /** @type {string} */
      o.labelDone || LABEL.done
    ),
    current: (
      /** @type {string} */
      o.labelCurrent || LABEL.current
    ),
    upcoming: (
      /** @type {string} */
      o.labelUpcoming || LABEL.upcoming
    )
  });
  const clamp = (n, len) => Math.max(0, len ? Math.min(len, Math.round(Number(n) || 0)) : Math.round(Number(n) || 0));
  const initial = {
    steps: steps0.map((s) => s.key),
    statuses: (init.items.status || []).map((s) => s.key),
    index: clamp(marked >= 0 ? marked : (
      /** @type {number} */
      init.options.step
    ), steps0.length),
    want: marked >= 0 ? marked : clamp(init.options.step, 0),
    labels: labels(init.options)
  };
  const kindAt = (s, i) => i < s.index ? "done" : i === s.index ? "current" : "upcoming";
  return createMachine({
    initial,
    transition(s, e, fx) {
      switch (e.type) {
        case "set": {
          const index = clamp(e.index, s.steps.length);
          const want = clamp(e.index, 0);
          if (!e.silent) fx.push({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`, detail: { index } });
          return index === s.index && want === s.want ? s : { ...s, index, want };
        }
        case "$items":
          if (e.part === "step") {
            const list = (
              /** @type {ItemData[]} */
              e.items
            );
            const steps = list.map((x) => x.key);
            const marked2 = list.map((x, i) => x.current ? i : -1).filter((i) => i >= 0);
            const moved = marked2.find((i) => i !== s.index);
            const index = moved !== void 0 ? moved : clamp(s.want, steps.length);
            return { ...s, steps, index, want: moved !== void 0 ? moved : s.want };
          }
          if (e.part === "status") return { ...s, statuses: (
            /** @type {ItemData[]} */
            e.items.map((x) => x.key)
          ) };
          return s;
        case "$options":
          return { ...s, labels: labels(
            /** @type {Record<string, unknown>} */
            e.options
          ) };
        default:
          return s;
      }
    },
    props(s, part, key) {
      if (part === "root") return bundle({ "data-step": String(s.index) });
      if (part === "step") {
        const i = s.steps.indexOf(
          /** @type {string} */
          key
        );
        if (i < 0) return bundle();
        const kind = kindAt(s, i);
        return bundle({
          "data-status": kind === "done" ? "done" : null,
          "aria-current": kind === "current" ? "step" : null,
          "data-current": flag(kind === "current")
        });
      }
      return bundle();
    },
    children(s, part, _send, key) {
      if (part !== "status") return void 0;
      const i = s.statuses.indexOf(
        /** @type {string} */
        key
      );
      if (i < 0) return void 0;
      return [` (${s.labels[kindAt(s, i)]})`];
    },
    controls: stepper.controls,
    api: (send, get) => ({
      /** 단계 옮기기: index 앞은 끝남, index 는 지금, 뒤는 예정. 단계 수를 주면 모두 끝난다 */
      set: (index) => send({ type: "set", index }),
      get: () => get().index
    })
  });
}
