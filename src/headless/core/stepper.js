/* Stepper — 여러 단계 가운데 지금 단계. DOM 을 모른다.
   뿌리(data-cherrie="stepper", <ol>)의 <li> 가 단계다. 지금 단계 앞은 끝남(data-status="done"), 지금은 aria-current="step" + data-current,
   뒤는 예정이다. 뿌리의 data-step 은 지금 단계 번호(0부터, 모두 끝나면 단계 수)다.
   처음 단계는 마크업의 aria-current="step" 이 원천이고, 없으면 뿌리의 data-step 이다.
   단계마다 화면 낭독기용 상태 글자 부위(status)에 「 (완료)」「 (진행 중)」「 (예정)」을 적는다. 문구는 뿌리의 data-label-done·current·upcoming 으로 바꾼다. */

import { createMachine, flag, ref, bundle } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */

const LABEL = { done: "완료", current: "진행 중", upcoming: "예정" };

/**
 * 명령형 API
 * @typedef {{ set: (index: number) => void, get: () => number }} StepperApi
 */
/**
 * 사건(cherrie-stepper:<사건>)과 detail. index 는 단계 수로 자른 지금 단계
 * @typedef {{ change: { index: number } }} StepperEvents
 */

/** @type {import("./contract").ComponentSpec<StepperApi, StepperEvents>} */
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
    step: { type: "number", get: (/** @type {{ index: number }} */ s) => s.index, set: v => ({ type: "set", index: v, silent: true }), normalize: v => Number(v) || 0 }
  },
  create: init => createStepper(init)
};

/** @param {import("./contract").MachineInit} init */
function createStepper(init) {
  /** @typedef {import("./contract").ItemData} ItemData */
  /** want: 받은 단계 번호(단계를 다 알기 전에는 자르지 않는다). index 는 단계 수로 자른 지금 단계
   * @typedef {{ steps: string[], statuses: string[], index: number, want: number, labels: { done: string, current: string, upcoming: string } }} StepState */
  const steps0 = init.items.step || [];
  const marked = steps0.findIndex(s => s.current);
  /** @param {Record<string, unknown>} o */
  const labels = o => ({
    done: /** @type {string} */ (o.labelDone) || LABEL.done,
    current: /** @type {string} */ (o.labelCurrent) || LABEL.current,
    upcoming: /** @type {string} */ (o.labelUpcoming) || LABEL.upcoming
  });
  // 단계를 아직 모르면(서버 그리기, 붙기 전) 위 끝을 두지 않는다. 단계를 읽으면($items) 다시 맞춘다
  /** @param {unknown} n @param {number} len */
  const clamp = (n, len) => Math.max(0, len ? Math.min(len, Math.round(Number(n) || 0)) : Math.round(Number(n) || 0));

  /** @type {StepState} */
  const initial = {
    steps: steps0.map(s => s.key),
    statuses: (init.items.status || []).map(s => s.key),
    index: clamp(marked >= 0 ? marked : /** @type {number} */ (init.options.step), steps0.length),
    want: marked >= 0 ? marked : clamp(init.options.step, 0),
    labels: labels(init.options)
  };

  /** @param {StepState} s @param {number} i */
  const kindAt = (s, i) => (i < s.index ? "done" : i === s.index ? "current" : "upcoming");

  return createMachine({
    initial,
    transition(s, e, fx) {
      switch (e.type) {
        case "set": {
          const index = clamp(e.index, s.steps.length);
          const want = clamp(e.index, 0);
          // 옛 스크립트처럼 같은 단계로 옮겨도 change 를 낸다. 제어 값(부모가 정한 값)으로 옮길 때는 내지 않는다
          if (!e.silent) fx.push(/** @satisfies {import("./contract").Emit<StepperEvents, "change">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`, detail: { index } }));
          return index === s.index && want === s.want ? s : { ...s, index, want };
        }
        case "$items":
          if (e.part === "step") {
            const list = /** @type {ItemData[]} */ (e.items);
            const steps = list.map(x => x.key);
            // 마크업이 원천이다: 앱(라우터)이 aria-current="step" 을 다른 단계로 옮기면 그 단계를 지금으로 받는다.
            // 코어가 적은 표시가 남아 둘이 표시돼 있으면 지금과 다른 쪽(새로 옮긴 것)을 고른다. 알리지 않는다
            const marked = list.map((x, i) => (x.current ? i : -1)).filter(i => i >= 0);
            const moved = marked.find(i => i !== s.index);
            // 받은 번호(want)로 다시 자른다. 서버 그리기는 앞 단계부터 하나씩 알게 되므로 그때마다 자른 값으로 덮지 않는다
            const index = moved !== undefined ? moved : clamp(s.want, steps.length);
            return { ...s, steps, index, want: moved !== undefined ? moved : s.want };
          }
          if (e.part === "status") return { ...s, statuses: /** @type {ItemData[]} */ (e.items).map(x => x.key) };
          return s;
        case "$options":
          return { ...s, labels: labels(/** @type {Record<string, unknown>} */ (e.options)) };
        default:
          return s;
      }
    },
    props(s, part, key) {
      if (part === "root") return bundle({ "data-step": String(s.index) });
      if (part === "step") {
        const i = s.steps.indexOf(/** @type {string} */ (key));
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
      if (part !== "status") return undefined;
      const i = s.statuses.indexOf(/** @type {string} */ (key));
      if (i < 0) return undefined;
      return [` (${s.labels[kindAt(s, i)]})`];
    },
    controls: stepper.controls,
    /** @param {(e: import("./contract").MachineEvent) => void} send @param {() => StepState} get */
    api: (send, get) => /** @satisfies {StepperApi} */ ({
      /** 단계 옮기기: index 앞은 끝남, index 는 지금, 뒤는 예정. 단계 수를 주면 모두 끝난다 */
      set: (/** @type {number} */ index) => send({ type: "set", index }),
      get: () => get().index
    })
  });
}
