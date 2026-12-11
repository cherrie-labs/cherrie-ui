/* Chart — 차트의 범례 켜고 끄기와 키보드로 값 훑기. DOM 과 그림을 모른다.
   그림(축·막대·선·툴팁·표)은 디자인 층이 그린다(바닐라 src/js/chart.js). 그리기가 범례 단추에 data-cherrie-part="legend-item"·data-key(계열),
   그림 칸에 data-cherrie-part="plot"·data-count(훑을 수 있는 점 수, 훑기를 끈 차트는 0), 뿌리에 data-chart-id(그릴 때마다 새 값)를 단다.
   범례: 단추를 누르면 그 계열을 켜고 끈다(aria-pressed·data-pressed). 보이는 계열이 하나뿐이면 그 단추는 aria-disabled 이고 끄지 않는다.
         Shift 를 누른 채 누르면 그 계열만 남기고, 이미 그것만 남아 있으면 모두 다시 켠다. 바뀌면 cherrie-chart:series { hidden: 꺼진 계열[] }.
   훑기: 그림 칸에서 ←↑ 앞 점, →↓ 다음 점(처음이면 끝·처음부터), Home·End, Esc 는 풀기. 초점이 칸을 떠나면 푼다.
         바뀌면 cherrie-chart:active { index(풀면 -1), key(키보드로 옮겼나) }. 그리기가 그 점을 강조하고 툴팁을 띄우고, 키보드면 알림 칸에 읽힌다.
   가리킴: 그리기가 가리킨 점을 API point(i)·clear() 로 알린다. 키보드는 그 자리에서 이어 간다.
   다시 그리면(data-chart-id 가 바뀌면) 꺼 둔 계열과 훑던 점을 비운다(옛 스크립트도 다시 그리면 처음 상태다). */

import { createMachine, bundle, flag, ariaBool } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */

/**
 * 명령형 API
 * @typedef {{ point: (i: number) => void, clear: () => void }} ChartApi
 */
/**
 * 사건(cherrie-<이름>:<사건>)과 detail
 * @typedef {{ series: { hidden: string[] }, active: { index: number, key: boolean } }} ChartEvents
 */

/** @type {import("./contract").ComponentSpec<ChartApi, ChartEvents>} */
export const chart = {
  name: "chart",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    plot: { find: [{ part: true }], tag: "div" },
    "legend-item": { find: [{ part: true }], tag: "button", many: true, read: { series: { attr: "data-key" } } }
  },
  options: {
    // 그리기가 적은 안쪽 값이다. 공개 prop 이 아니다(internal)
    count: { part: "plot", attr: "data-count", default: "0", internal: true },
    drawn: { attr: "data-chart-id", default: "", internal: true }
  },
  create: init => createChart(init)
};

/** @typedef {{ key: string, series: string }} ChartLegend */
/** @typedef {{ count: number, drawn: string, hidden: Record<string, boolean>, active: number, legend: ChartLegend[] }} ChartState */

/** @param {import("./contract").MachineInit} init */
function createChart(init) {
  const o = /** @type {any} */ (init.options);
  /** @param {import("./contract").ItemData[] | undefined} list */
  const items = list => (list || []).map(/** @param {import("./contract").ItemData} i */ i => ({ key: i.key, series: String(i.series ?? "") }));
  /** @type {ChartState} */
  const initial = { count: Number(o.count) || 0, drawn: String(o.drawn ?? ""), hidden: /** @type {Record<string, boolean>} */ ({}), active: -1, legend: items(init.items["legend-item"]) };
  const root = { $part: "root" };

  /** @param {ChartState} s */
  const visible = s => s.legend.filter(it => !s.hidden[it.series]);
  /** 훑던 점을 바꾸고 알린다 */
  /** @param {ChartState} s @param {number} index @param {boolean} key @param {import("./contract").Effect[]} fx @returns {ChartState} */
  function move(s, index, key, fx) {
    if (index === s.active && !key) return s;
    fx.push(/** @satisfies {import("./contract").Emit<ChartEvents, "active">} */ ({ type: "emit", target: root, name: "cherrie-chart:active", detail: { index, key } }));
    return { ...s, active: index };
  }

  /** @param {ChartState} s @param {any} e @param {import("./contract").Effect[]} fx @returns {ChartState} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "toggle": {
        const vis = visible(s);
        /** @type {Record<string, boolean>} */
        const h = {};
        if (e.isolate) {
          const only = vis.length === 1 && vis[0].series === e.series;
          s.legend.forEach(/** @param {ChartLegend} it */ it => { h[it.series] = only ? false : it.series !== e.series; });
        } else {
          if (!s.hidden[e.series] && vis.length === 1) return s; // 마지막 하나는 끄지 않는다
          Object.assign(h, s.hidden, { [e.series]: !s.hidden[e.series] });
        }
        const off = s.legend.filter(/** @param {ChartLegend} it */ it => h[it.series]).map(/** @param {ChartLegend} it */ it => it.series);
        fx.push(/** @satisfies {import("./contract").Emit<ChartEvents, "series">} */ ({ type: "emit", target: root, name: "cherrie-chart:series", detail: { hidden: off } }));
        // 다시 그리면 점 위치가 바뀌므로 훑던 점은 푼다(그리기는 series 를 받으면 강조를 지운다)
        return { ...s, hidden: h, active: -1 };
      }
      case "nav": {
        const n = s.count, cur = s.active;
        if (!n) return s;
        if (e.key === "Escape") return cur >= 0 ? move(s, -1, true, fx) : s;
        const next = /** @type {Record<string, number>} */ ({ ArrowLeft: cur < 0 ? n - 1 : Math.max(0, cur - 1), ArrowUp: cur < 0 ? n - 1 : Math.max(0, cur - 1),
          ArrowRight: cur < 0 ? 0 : Math.min(n - 1, cur + 1), ArrowDown: cur < 0 ? 0 : Math.min(n - 1, cur + 1), Home: 0, End: n - 1 })[e.key];
        return next === undefined ? s : move(s, next, true, fx);
      }
      case "point":
        return e.index >= 0 && e.index < s.count ? move(s, e.index, false, fx) : s;
      case "clear":
        return s.active >= 0 ? move(s, -1, false, fx) : s;
      case "$items":
        return e.part === "legend-item" ? { ...s, legend: items(e.items) } : s;
      case "$options": {
        const opt = /** @type {any} */ (e.options);
        const count = Number(opt.count) || 0, drawn = String(opt.drawn ?? "");
        if (drawn !== s.drawn) return { ...s, count, drawn, hidden: {}, active: -1 };
        return count === s.count ? s : { ...s, count, active: s.active < count ? s.active : -1 };
      }
      default:
        return s;
    }
  }

  /** @param {ChartState} s @param {string} part @param {string | undefined} key @param {(e: import("./contract").MachineEvent) => void} send */
  function props(s, part, key, send) {
    switch (part) {
      case "plot":
        return bundle({}, {
          keydown: ev => {
            if (!s.count || !["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown", "Home", "End", "Escape"].includes(/** @type {string} */ (ev.key))) return;
            if (ev.key === "Escape" && s.active < 0) return;
            ev.preventDefault();
            send({ type: "nav", key: ev.key });
          },
          // 그림 칸 안에는 초점 받는 요소가 없다. 칸을 떠나면 푼다(옛 스크립트의 blur)
          focusout: () => send({ type: "clear" })
        });
      case "legend-item": {
        const it = s.legend.find(/** @param {ChartLegend} x */ x => x.key === key);
        if (!it) return bundle();
        const on = !s.hidden[it.series];
        const last = on && visible(s).length === 1;
        return bundle({ "aria-pressed": ariaBool(on), "data-pressed": flag(on), "aria-disabled": last ? "true" : null }, {
          click: ev => send({ type: "toggle", series: it.series, isolate: !!ev.shiftKey })
        });
      }
      default:
        return bundle();
    }
  }

  return createMachine({
    initial,
    transition,
    props,
    /** @param {(e: import("./contract").MachineEvent) => void} send */
    api: send => /** @satisfies {ChartApi} */ ({
      /** 가리킨 점(그리기가 셈한 번호) */
      point: (/** @type {number} */ i) => send({ type: "point", index: Number(i) }),
      clear: () => send({ type: "clear" })
    })
  });
}
