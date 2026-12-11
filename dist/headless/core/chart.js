/* 생성물 — 고치지 않는다. 원천: src/headless/core/chart.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, bundle, flag, ariaBool } from "./machine.js";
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
  create: (init) => createChart(init)
};
function createChart(init) {
  const o = (
    /** @type {any} */
    init.options
  );
  const items = (list) => (list || []).map(
    /** @param {import("./contract").ItemData} i */
    (i) => ({ key: i.key, series: String(i.series ?? "") })
  );
  const initial = { count: Number(o.count) || 0, drawn: String(o.drawn ?? ""), hidden: (
    /** @type {Record<string, boolean>} */
    {}
  ), active: -1, legend: items(init.items["legend-item"]) };
  const root = { $part: "root" };
  const visible = (s) => s.legend.filter((it) => !s.hidden[it.series]);
  function move(s, index, key, fx) {
    if (index === s.active && !key) return s;
    fx.push({ type: "emit", target: root, name: "cherrie-chart:active", detail: { index, key } });
    return { ...s, active: index };
  }
  function transition(s, e, fx) {
    switch (e.type) {
      case "toggle": {
        const vis = visible(s);
        const h = {};
        if (e.isolate) {
          const only = vis.length === 1 && vis[0].series === e.series;
          s.legend.forEach(
            /** @param {ChartLegend} it */
            (it) => {
              h[it.series] = only ? false : it.series !== e.series;
            }
          );
        } else {
          if (!s.hidden[e.series] && vis.length === 1) return s;
          Object.assign(h, s.hidden, { [e.series]: !s.hidden[e.series] });
        }
        const off = s.legend.filter(
          /** @param {ChartLegend} it */
          (it) => h[it.series]
        ).map(
          /** @param {ChartLegend} it */
          (it) => it.series
        );
        fx.push({ type: "emit", target: root, name: "cherrie-chart:series", detail: { hidden: off } });
        return { ...s, hidden: h, active: -1 };
      }
      case "nav": {
        const n = s.count, cur = s.active;
        if (!n) return s;
        if (e.key === "Escape") return cur >= 0 ? move(s, -1, true, fx) : s;
        const next = (
          /** @type {Record<string, number>} */
          {
            ArrowLeft: cur < 0 ? n - 1 : Math.max(0, cur - 1),
            ArrowUp: cur < 0 ? n - 1 : Math.max(0, cur - 1),
            ArrowRight: cur < 0 ? 0 : Math.min(n - 1, cur + 1),
            ArrowDown: cur < 0 ? 0 : Math.min(n - 1, cur + 1),
            Home: 0,
            End: n - 1
          }[e.key]
        );
        return next === void 0 ? s : move(s, next, true, fx);
      }
      case "point":
        return e.index >= 0 && e.index < s.count ? move(s, e.index, false, fx) : s;
      case "clear":
        return s.active >= 0 ? move(s, -1, false, fx) : s;
      case "$items":
        return e.part === "legend-item" ? { ...s, legend: items(e.items) } : s;
      case "$options": {
        const opt = (
          /** @type {any} */
          e.options
        );
        const count = Number(opt.count) || 0, drawn = String(opt.drawn ?? "");
        if (drawn !== s.drawn) return { ...s, count, drawn, hidden: {}, active: -1 };
        return count === s.count ? s : { ...s, count, active: s.active < count ? s.active : -1 };
      }
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    switch (part) {
      case "plot":
        return bundle({}, {
          keydown: (ev) => {
            if (!s.count || !["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown", "Home", "End", "Escape"].includes(
              /** @type {string} */
              ev.key
            )) return;
            if (ev.key === "Escape" && s.active < 0) return;
            ev.preventDefault();
            send({ type: "nav", key: ev.key });
          },
          // 그림 칸 안에는 초점 받는 요소가 없다. 칸을 떠나면 푼다(옛 스크립트의 blur)
          focusout: () => send({ type: "clear" })
        });
      case "legend-item": {
        const it = s.legend.find(
          /** @param {ChartLegend} x */
          (x) => x.key === key
        );
        if (!it) return bundle();
        const on = !s.hidden[it.series];
        const last = on && visible(s).length === 1;
        return bundle({ "aria-pressed": ariaBool(on), "data-pressed": flag(on), "aria-disabled": last ? "true" : null }, {
          click: (ev) => send({ type: "toggle", series: it.series, isolate: !!ev.shiftKey })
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
    api: (send) => ({
      /** 가리킨 점(그리기가 셈한 번호) */
      /** @param {unknown} i */
      point: (i) => send({ type: "point", index: Number(i) }),
      clear: () => send({ type: "clear" })
    })
  });
}
