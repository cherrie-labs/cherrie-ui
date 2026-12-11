/* Segmented — 고른 칸으로 알약(thumb)이 미끄러지는 라디오 묶음. DOM 을 모른다.
   고르기·키보드·폼 값은 실제 radio input 이 맡는다(브라우저가 원천). 코어는 고른 칸이 바뀌면 알리고,
   알약 자리를 재 달라는 효과(measure-into)를 낸다. 칸 크기가 바뀌거나 글꼴이 들어오면 다시 잰다(observe-resize).
   처음 자리는 움직임 없이 잡고, 조금 뒤 data-ready 를 달아 그다음 변화부터 미끄러지게 한다.
   부위: 뿌리(role=radiogroup), 칸(label), 입력(input[type=radio]), 알약(data-cherrie-part="thumb", 없으면 만들어 넣는다). */

import { createMachine, flag, ref, bundle } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {(e: MachineEvent) => void} Send */

/**
 * @typedef {{ key: string, checked: boolean, value: string }} Radio
 * @typedef {{ radios: Radio[], labels: string[], ready: boolean, mounted: boolean }} SegState
 */

/** 처음 자리를 잡은 뒤 움직임을 켜기까지(옛 스크립트는 두 틀 뒤) */
const READY_MS = 50;

/**
 * 명령형 API
 * @typedef {{ value: () => string | null, set: (value: string) => void }} SegmentedApi
 */
/**
 * 사건(cherrie-segmented:<사건>)과 detail. value 는 고른 칸의 값(고른 칸이 없으면 null)
 * @typedef {{ change: { value: string | null } }} SegmentedEvents
 */

/** @type {import("./contract").ComponentSpec<SegmentedApi, SegmentedEvents>} */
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
      get: s => { const r = s.radios.find(x => x.checked); return r ? r.value : ""; },
      set: v => ({ type: "set", value: v }),
      normalize: v => (v == null ? "" : String(v))
    }
  },
  create: init => createSegmented(init)
};

/** @param {any} raw @returns {Radio} */
const toRadio = raw => ({ key: raw.key, checked: !!raw.checked, value: String(raw.value ?? "") });

/** @param {MachineInit} init */
export function createSegmented(init) {
  /** @type {SegState} */
  const initial = {
    radios: (init.items.input || []).map(toRadio),
    labels: (init.items.item || []).map(x => x.key),
    ready: false,
    mounted: false
  };

  /** @param {SegState} s */
  const index = s => Math.max(0, s.radios.findIndex(r => r.checked));

  /** 고른 칸(그 radio 의 label)의 자리를 잰다. 칸과 radio 는 같은 차례다 @param {SegState} s @param {Effect[]} fx @param {boolean} reveal */
  function measure(s, fx, reveal) {
    const label = s.labels[index(s)];
    if (!label) return;
    fx.push({ type: "measure-into", target: ref("item", label), into: ref("root"), vars: { left: "--_x", width: "--_w" }, reveal });
  }
  /** @param {Effect[]} fx */
  function watch(fx) {
    fx.push({ type: "observe-resize", id: "segmented", targets: [ref("root"), ref("item")], then: { type: "resize" } });
  }

  /** @param {SegState} s @param {MachineEvent} e @param {Effect[]} fx */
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
        const radios = s.radios.map(r => ({ ...r, checked: r.key === e.key }));
        const next = { ...s, radios };
        measure(next, fx, true);
        const r = radios.find(x => x.checked);
        fx.push(/** @satisfies {import("./contract").Emit<SegmentedEvents, "change">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`, detail: { value: r ? r.value : null } }));
        return next;
      }
      case "set": {
        const v = String(e.value ?? "");
        const radios = s.radios.map(r => ({ ...r, checked: r.value === v }));
        radios.forEach(r => fx.push({ type: "set-prop", target: ref("input", r.key), prop: "checked", value: r.checked }));
        const next = { ...s, radios };
        measure(next, fx, true);
        return next;
      }
      case "$items": {
        if (e.part === "input") {
          const next = { ...s, radios: /** @type {any[]} */ (e.items).map(toRadio) };
          if (s.mounted) measure(next, fx, false);
          return next;
        }
        if (e.part === "item") {
          const next = { ...s, labels: /** @type {any[]} */ (e.items).map(x => x.key) };
          if (s.mounted) { watch(fx); measure(next, fx, false); }
          return next;
        }
        return s;
      }
      default:
        return s;
    }
  }

  /** @param {SegState} s @param {string} part @param {string | undefined} key @param {Send} send */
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
        const r = s.radios.find(x => x.key === key);
        return bundle({}, { input: () => { if (r) send({ type: "pick", key: r.key }); } });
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
    onConnect: send => {
      send({ type: "mount" });
      return () => {};
    },
    /** @param {(e: import("./contract").MachineEvent) => void} send @param {() => SegState} get */
    api: (send, get) => /** @satisfies {SegmentedApi} */ ({
      value: () => { const r = get().radios.find(x => x.checked); return r ? r.value : null; },
      set: (/** @type {string} */ v) => send({ type: "set", value: v })
    })
  });
}
