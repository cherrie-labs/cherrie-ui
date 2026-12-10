/* Chart — 라이브러리 없이 그리는 인라인 SVG 차트. 막대(세로·가로, 묶음·누적·비율 누적), 선(면 채움 선택), 스파크라인.
   Cherrie.chart.render(el, spec) 와 선언형(요소에 data-cherrie="chart", 안의 JSON 스크립트 data-chart-spec 에 spec) 둘 다 된다.
   색은 전부 CSS 변수(data-1~8, data-other)라 테마가 바뀌어도 다시 그리지 않는다. 데이터를 읽는 그림이라 움직이지 않는다.
   spec: { type: "bar"|"line"|"sparkline"|"share", title, subtitle, data: [...],
           x: { key, type: "time"|"category"|"linear", format, label },
           series: [{ key, label, other, role: "current"|"comparison" }], partialFrom, highlight, y: { format: "number"|"compact"|"percent"|"currency", min, max, currency, unit },
           stacked: true|"percent", horizontal, area, texture, table, hover, locale, height, summary }
   지금 계열은 role: "current" 로 key 색, 비교 계열은 role: "comparison"(또는 other: true)으로 회색이다.
   role: "current" 는 견줄 계열이 함께 있을 때만 key 다. 계열이 하나뿐이면 data-1 로 그린다.
   계열 하나인 막대 차트는 spec.highlight(x 값)로 막대 하나만 key 로 칠할 수 있다(오늘·선택된 막대).
   끝나지 않은 구간은 spec.partialFrom(이 x 값부터) 또는 행의 partial: true 로 표시한다. 막대는 옅게 채우고 계열색 테두리, 선은 점선이다.
   비교 계열(지난해 등)은 이미 끝난 값이라 그 구간에서도 실선이다.
   상태 글자: 행에 note(글자)와 tone(danger·warning·success·info)을 주면 막대 값 라벨 뒤에 「 · note」를 tone 글자색 600 으로 붙인다.
   막대 색은 바꾸지 않는다 — 상태는 색이 아니라 글자로 알린다. 툴팁 제목에도 붙는다.
   막대 상수: 끝 모서리 2px, 폭 최대 20px, 칸의 60%. 그렇게 잰 폭이 8px 미만이면 칸의 70%·모서리 0 으로 그리고 막대에 is-thin 을 단다.
   좁은 판(그림 폭 400px 미만)은 x 축 눈금을 5개 이하로 솎는다. 막대는 모두 그린다.
   가로 막대(계열 하나)는 판이 480px 미만이면 이름·값을 막대 위 한 줄(이름 왼쪽, 값 오른쪽)로 올리고 막대가 폭 전체를 쓴다.
   선 차트에 끝 라벨(계열 이름)이 붙으면 범례를 숨긴다. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  let uid = 0;
  const inst = new WeakMap();

  const TEXT = {
    ko: { chart: "차트", table: "표", other: "기타", total: "합계", share: "비율", view: "보기 방식", legend: "계열 표시",
          key: "좌우 방향키로 값을 옮겨 가며 읽습니다.", dateHead: "날짜", itemHead: "항목", none: "표시할 데이터가 없습니다.",
          bar: "막대 차트", line: "선 차트", spark: "추이", series: "계열", points: "개의 값", max: "가장 큰 값", last: "마지막 값",
          tableHint: "전체 값은 표 보기에서 읽을 수 있습니다.", partial: "집계 중" },
    en: { chart: "Chart", table: "Table", other: "Other", total: "Total", share: "Share", view: "View", legend: "Series",
          key: "Use the left and right arrow keys to move between values.", dateHead: "Date", itemHead: "Item", none: "No data to show.",
          bar: "Bar chart", line: "Line chart", spark: "Trend", series: "series", points: "values", max: "Highest", last: "Latest",
          tableHint: "Every value is available in the table view.", partial: "in progress" }
  };
  const MONTH_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  /* ── 작은 도구 ── */
  function svg(tag, attrs, parent) {
    const n = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) if (attrs[k] !== null && attrs[k] !== undefined) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function html(tag, cls, parent, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }
  function num(v) {
    if (v === null || v === undefined || v === "") return null;
    const x = Number(v);
    return isFinite(x) ? x : null;
  }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function r1(n) { return Math.round(n * 10) / 10; }
  function lang(loc) { return /^ko/i.test(loc) ? TEXT.ko : TEXT.en; }
  function isKo(loc) { return /^ko/i.test(loc); }

  /* 글자 폭 어림(12px 기준 배율). 측정은 렌더 전이라 근사로 한다 */
  function textW(s, size) {
    let w = 0;
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i);
      if (c >= 0x1100) w += 1.0;
      else if (c === 32) w += 0.3;
      else if (c >= 48 && c <= 57) w += 0.6;
      else if (c >= 65 && c <= 90) w += 0.68;
      else if (c === 46 || c === 44 || c === 58 || c === 105 || c === 108 || c === 73 || c === 124) w += 0.32;
      else w += 0.56;
    }
    return w * (size || 12);
  }
  function truncate(s, maxW, size) {
    if (textW(s, size) <= maxW) return s;
    let out = s;
    while (out.length > 1 && textW(`${out}…`, size) > maxW) out = out.slice(0, -1);
    return `${out}…`;
  }

  /* 1·2·5 계열의 보기 좋은 눈금 */
  function niceStep(raw) {
    const mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const f = raw / mag;
    const nf = f <= 1.0001 ? 1 : f <= 2.0001 ? 2 : f <= 5.0001 ? 5 : 10;
    return nf * mag;
  }
  function niceTicks(lo, hi, n) {
    if (!(hi > lo)) hi = lo + 1;
    const step = niceStep((hi - lo) / Math.max(1, n));
    const a = Math.floor(lo / step + 1e-9) * step;
    const b = Math.ceil(hi / step - 1e-9) * step;
    const ticks = [];
    for (let v = a; v <= b + step * 1e-6; v += step) ticks.push(+v.toPrecision(12));
    return { ticks, min: ticks[0], max: ticks[ticks.length - 1], step };
  }

  /* 데이터 끝만 둥근 막대. end: 둥글릴 쪽(top·bottom·left·right), 없으면 네모 */
  function barPath(x, y, w, h, r, end) {
    r = Math.min(r, w / 2, h / 2);
    if (!end || r <= 0) return `M${x} ${y}h${w}v${h}h${-w}Z`;
    switch (end) {
      case "top": return `M${x} ${y + h}V${y + r}a${r} ${r} 0 0 1 ${r} ${-r}H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + h}Z`;
      case "bottom": return `M${x} ${y}V${y + h - r}a${r} ${r} 0 0 0 ${r} ${r}H${x + w - r}a${r} ${r} 0 0 0 ${r} ${-r}V${y}Z`;
      case "right": return `M${x} ${y}H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + h - r}a${r} ${r} 0 0 1 ${-r} ${r}H${x}Z`;
      default: return `M${x + w} ${y}H${x + r}a${r} ${r} 0 0 0 ${-r} ${r}V${y + h - r}a${r} ${r} 0 0 0 ${r} ${r}H${x + w}Z`;
    }
  }

  /* ── 날짜·값 꼴 ── */
  function parseDate(v) {
    if (v instanceof Date) return v;
    if (typeof v === "number") return new Date(v);
    const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String(v));
    if (m) return new Date(+m[1], +m[2] - 1, m[3] ? +m[3] : 1);
    const d = new Date(v);
    return isNaN(d.getTime()) ? null : d;
  }
  function fmtX(spec, v, loc, long) {
    const f = spec.x && spec.x.format;
    const xt = (spec.x && spec.x.type) || "category";
    if (typeof f === "function") return String(f(v));
    if (xt === "linear") return Cherrie.format.compact(v, { locale: loc, trim: true });
    if (xt !== "time") return String(v);
    const d = parseDate(v);
    if (!d) return String(v);
    const ko = isKo(loc), y = d.getFullYear(), mo = d.getMonth(), da = d.getDate();
    if (long) {
      const monthly = typeof v === "string" && /^\d{4}-\d{2}$/.test(v);
      if (ko) return monthly ? `${y}년 ${mo + 1}월` : `${y}년 ${mo + 1}월 ${da}일`;
      return monthly ? `${MONTH_EN[mo]} ${y}` : `${MONTH_EN[mo]} ${da}, ${y}`;
    }
    switch (f) {
      case "month": return ko ? `${mo + 1}월` : MONTH_EN[mo];
      case "ym": return `${y}-${pad2(mo + 1)}`;
      case "year": return String(y);
      case "long": return fmtX(spec, v, loc, true);
      default: return `${pad2(mo + 1)}-${pad2(da)}`;
    }
  }

  function makeValueFormat(spec, loc) {
    const ko = isKo(loc);
    const y = spec.y || {};
    const kind = y.format || "number";
    const unit = y.unit || "";
    const cur = y.currency || (ko ? "KRW" : "USD");
    const pct = new Intl.NumberFormat(loc, { style: "percent", maximumFractionDigits: 1 });
    const plain = new Intl.NumberFormat(loc, { maximumFractionDigits: 2 });
    function compact(v) { return Cherrie.format.compact(v, { locale: loc, trim: true }); }
    function money(text, v) {
      if (cur === "KRW") return `${text}원`;
      try { return new Intl.NumberFormat(loc, { style: "currency", currency: cur, currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 }).format(v).replace(/[\d.,\s]+/, "") + text; }
      catch (e) { return text; }
    }
    return {
      /* 정확한 값 */
      exact(v) {
        if (v === null || v === undefined) return "—";
        if (kind === "percent") return pct.format(v);
        if (kind === "currency") return cur === "KRW" ? Cherrie.format.currency(v, "KRW") : money(plain.format(v), v);
        return plain.format(v) + unit;
      },
      /* 줄인 값(툴팁·끝 라벨) */
      short(v) {
        if (v === null || v === undefined) return "—";
        if (kind === "percent") return pct.format(v);
        if (kind === "currency") return money(compact(v), v);
        return compact(v) + unit;
      },
      /* 축 눈금: 숫자만 줄여 쓴다 */
      tick(v) {
        if (kind === "percent") return `${+(v * 100).toFixed(1)}%`;
        return compact(v);
      },
      share(v) { return pct.format(v); }
    };
  }

  /* ── 데이터 정리 ── */
  function prepare(spec) {
    const xs = spec.x || {};
    const xkey = xs.key || "x";
    const xtype = xs.type || "category";
    const rows = (spec.data || []).map((r, i) => {
      const o = r;
      let xv;
      if (xtype === "time") { const d = parseDate(r[xkey]); xv = d ? d.getTime() : i; }
      else if (xtype === "linear") { const nx = num(r[xkey]); xv = nx === null ? i : nx; }
      else xv = i;
      return { raw: o, x: r[xkey], xv, i };
    });
    if (xtype !== "category") rows.sort((a, b) => a.xv - b.xv);
    const from = xPos(spec.partialFrom, rows, xtype, xkey);
    const hl = xPos(spec.highlight, rows, xtype, xkey);
    const at = r => (xtype === "category" ? r.i : r.xv);
    const marked = rows.map(r => ({ ...r, partial: r.raw.partial === true || (from !== null && at(r) >= from), highlight: hl !== null && at(r) === hl }));
    let series = spec.series;
    if (!series || !series.length) {
      series = [];
      if (rows.length) Object.keys(rows[0].raw).forEach(k => { if (k !== xkey && num(rows[0].raw[k]) !== null) series.push({ key: k }); });
    }
    const lone = series.length === 1;
    series = series.map((s, i) => ({
      key: s.key,
      label: s.label || s.key,
      color: seriesColor(s, i, lone),
      role: s.role,
      idx: i
    }));
    return { rows: marked, series, xtype };
  }
  /* 계열 색: 지금 계열은 key, 비교 계열·기타는 회색(data-other), 나머지는 순서대로 data-1~8.
     계열이 하나뿐이면(lone) 견줄 것이 없어 role: "current" 여도 data-1 이다. 차트 전체가 key 로 칠해지지 않게 한다 */
  function seriesColor(s, i, lone) {
    if (s.role === "current" && !lone) return "key";
    if (s.role === "comparison" || s.other || i >= 8) return "other";
    return String(i + 1);
  }
  /* partialFrom·highlight 를 비교할 값으로 바꾼다. 범주 축은 그 범주의 순서, 시간·수 축은 그 값이다. 못 찾으면 null */
  function xPos(v, rows, xtype, xkey) {
    if (v === undefined || v === null) return null;
    if (xtype === "time") { const d = parseDate(v); return d ? d.getTime() : null; }
    if (xtype === "linear") return num(v);
    const hit = rows.find(r => String(r.raw[xkey]) === String(v));
    return hit ? hit.i : null;
  }
  function val(row, s) { return num(row.raw[s.key]); }

  /* ── 인스턴스 ── */
  function create(root, spec) {
    const id = `cherrie-chart-${++uid}`;
    let loc = spec.locale || (document.documentElement.lang || "ko");
    if (!/^[a-z]{2}/i.test(loc)) loc = "ko";
    const T = lang(loc);
    const type = spec.type === "share" ? "bar" : (spec.type || "bar");
    const stacked = spec.type === "share" ? "percent" : spec.stacked;
    const horizontal = spec.type === "share" ? spec.horizontal !== false : !!spec.horizontal;
    const spark = type === "sparkline";
    const state = { hidden: {}, view: "chart", active: -1, width: 0, spec };
    const data = prepare(spec);
    const fmt = makeValueFormat(spec, loc);
    const texture = !!spec.texture;
    let model = null;
    let ro = null, disposed = false, paused = false, raf = 0;
    const els = {};
    const scriptNode = root.querySelector("script[data-chart-spec]");

    root.textContent = "";
    if (scriptNode) root.appendChild(scriptNode);
    root.classList.add("cherrie-chart");
    if (spark) root.classList.add("cherrie-chart--spark");
    if (texture) root.classList.add("cherrie-chart--texture");
    root.setAttribute("data-chart-type", type);
    if (root.tagName !== "FIGURE") root.setAttribute("role", "figure");

    /* 머리: 제목과 차트/표 전환 */
    if (!spark) {
      els.head = html("div", "cherrie-chart__head", root);
      const titles = html("div", "cherrie-chart__titles", els.head);
      if (spec.title) { els.title = html("div", "cherrie-chart__title", titles, spec.title); els.title.id = `${id}-t`; root.setAttribute("aria-labelledby", `${id}-t`); }
      if (spec.subtitle) html("div", "cherrie-chart__subtitle", titles, spec.subtitle);
      if (spec.table !== false) buildSwitch();
      buildLegend();
    } else if (spec.title) {
      root.setAttribute("aria-label", spec.title);
    }
    els.plot = html("div", "cherrie-chart__plot", root);
    els.plot.setAttribute("tabindex", "0");
    els.plot.setAttribute("role", "group");
    els.svg = svg("svg", { "aria-hidden": "true", focusable: "false" }, els.plot);
    els.tip = html("div", "cherrie-chart__tip", els.plot);
    els.tip.hidden = true;
    els.tip.setAttribute("aria-hidden", "true");
    if (!spark) { els.tableWrap = html("div", "cherrie-chart__table", root); els.tableWrap.hidden = true; }
    els.caption = html("div", "cherrie-sr-only", root);
    els.caption.id = `${id}-c`;
    els.live = html("div", "cherrie-sr-only", root);
    els.live.setAttribute("aria-live", "polite");
    els.plot.setAttribute("aria-describedby", `${id}-c`);
    els.plot.setAttribute("aria-label", (spec.title || (spark ? T.spark : T.chart)) + (spec.hover === false ? "" : `. ${T.key}`));
    els.caption.textContent = summary();

    function buildSwitch() {
      const seg = html("div", "cherrie-segmented cherrie-segmented--sm cherrie-chart__switch", els.head);
      seg.setAttribute("data-cherrie", "segmented");
      seg.setAttribute("role", "radiogroup");
      seg.setAttribute("aria-label", T.view);
      [["chart", T.chart], ["table", T.table]].forEach((p, i) => {
        const lab = html("label", "cherrie-segmented__item", seg);
        const inp = html("input", "cherrie-segmented__input", lab);
        inp.type = "radio"; inp.name = `${id}-view`; inp.value = p[0]; inp.checked = i === 0;
        html("span", "", lab, p[1]);
      });
      seg.addEventListener("change", e => {
        if (e.target && e.target.value) setView(e.target.value);
      });
      els.switchEl = seg;
    }

    function buildLegend() {
      if (data.series.length < 2) return;
      const lg = html("div", "cherrie-chart__legend", root);
      lg.setAttribute("role", "group");
      lg.setAttribute("aria-label", T.legend);
      els.legend = lg;
      const kind = type === "line" ? "line" : "rect";
      data.series.forEach(s => {
        const b = html("button", "cherrie-chart__legend-item", lg);
        b.type = "button";
        b.setAttribute("aria-pressed", "true");
        b.setAttribute("data-c", s.color);
        b.setAttribute("data-key", s.key);
        const k = html("span", `cherrie-chart__key cherrie-chart__key--${kind}`, b);
        k.setAttribute("aria-hidden", "true");
        html("span", "cherrie-chart__legend-label", b, s.label);
        b.addEventListener("click", e => { toggleSeries(s.key, e.shiftKey); });
      });
      syncLegend();
    }

    function visible() { return data.series.filter(s => !state.hidden[s.key]); }
    function syncLegend() {
      if (!els.legend) return;
      const vis = visible();
      [].forEach.call(els.legend.children, b => {
        const hid = !!state.hidden[b.getAttribute("data-key")];
        b.setAttribute("aria-pressed", hid ? "false" : "true");
        if (!hid && vis.length === 1) b.setAttribute("aria-disabled", "true"); else b.removeAttribute("aria-disabled");
      });
    }
    function toggleSeries(key, isolate) {
      const vis = visible();
      const h = {};
      if (isolate) {
        const only = vis.length === 1 && vis[0].key === key;
        data.series.forEach(s => { h[s.key] = only ? false : s.key !== key; });
      } else {
        for (const k in state.hidden) h[k] = state.hidden[k];
        if (!h[key] && vis.length === 1) return; // 마지막 하나는 끄지 않는다
        h[key] = !h[key];
      }
      state.hidden = h;
      syncLegend();
      deactivate();
      draw();
    }

    function setView(v) {
      state.view = v;
      const isTable = v === "table";
      els.plot.hidden = isTable;
      if (els.legend) els.legend.hidden = isTable || state.endLabels;
      els.tableWrap.hidden = !isTable;
      if (isTable && !els.tableWrap.firstChild) buildTable();
      root.setAttribute("data-view", v);
      deactivate();
      if (!isTable) { state.width = 0; sizeCheck(); }
    }

    /* ── 화면 낭독기 요약 ── */
    function summary() {
      if (spec.summary) return spec.summary;
      const rows = data.rows, ss = data.series;
      if (!rows.length || !ss.length) return `${spec.title || ""} ${T.none}`;
      const first = fmtX(spec, rows[0].x, loc, true), lastRow = rows[rows.length - 1];
      let bestV = -Infinity, bestS = null, bestR = null;
      rows.forEach(r => { ss.forEach(s => { const v = val(r, s); if (v !== null && v > bestV) { bestV = v; bestS = s; bestR = r; } }); });
      const parts = [];
      parts.push(`${(spec.title ? `${spec.title}. ` : "") + (spark ? T.spark : type === "line" ? T.line : T.bar)}, ${rows.length}${T.points}${ss.length > 1 ? `, ${ss.length}${isKo(loc) ? "개 " : " "}${T.series}` : ""}.`);
      if (!spark && rows.length > 1) parts.push(`${first + (isKo(loc) ? "부터 " : " to ") + fmtX(spec, lastRow.x, loc, true)}.`);
      if (bestS) parts.push(`${T.max}: ${ss.length > 1 ? `${bestS.label}, ` : ""}${fmtX(spec, bestR.x, loc, true)}, ${fmt.exact(bestV)}.`);
      if (spark) { const lv = val(lastRow, ss[0]); parts.push(`${T.last}: ${fmt.exact(lv)}.`); }
      else parts.push(T.tableHint);
      return parts.join(" ");
    }

    /* ── 표 보기 ── */
    function buildTable() {
      const wrap = html("div", `cherrie-table-wrap${data.rows.length > 12 ? " cherrie-table-wrap--scroll" : ""}`, els.tableWrap);
      if (data.rows.length > 12) wrap.style.setProperty("--_max", "320px");
      const tb = html("table", "cherrie-table cherrie-table--compact", wrap);
      const cap = html("caption", "cherrie-sr-only", tb, spec.title || T.chart);
      const thead = html("thead", "", tb), tr = html("tr", "", thead);
      const xl = (spec.x && spec.x.label) || (data.xtype === "time" ? T.dateHead : T.itemHead);
      const th = html("th", "", tr, xl); th.scope = "col";
      data.series.forEach(s => { const h = html("th", "cherrie-table__num", tr, s.label); h.scope = "col"; });
      if (stacked) { const ht = html("th", "cherrie-table__num", tr, T.total); ht.scope = "col"; }
      const tbody = html("tbody", "", tb);
      data.rows.forEach(r => {
        const row = html("tr", "", tbody);
        html("td", "cherrie-table__primary", row, tipTitle(r));
        let sum = 0;
        data.series.forEach(s => { const v = val(r, s); if (v !== null) sum += v; html("td", "cherrie-table__num", row, fmt.exact(v)); });
        if (stacked) html("td", "cherrie-table__num", row, fmt.exact(sum));
      });
    }

    /* ── 툴팁 ── */
    function showTip(desc, anchor) {
      const tip = els.tip;
      tip.textContent = "";
      if (desc.title) html("div", "cherrie-chart__tip-title", tip, desc.title);
      desc.rows.forEach(r => {
        const row = html("div", `cherrie-chart__tip-row${r.strong ? " cherrie-chart__tip-row--on" : ""}`, tip);
        const k = html("span", "cherrie-chart__tip-key", row);
        k.setAttribute("data-c", r.color);
        html("span", "cherrie-chart__tip-label", row, r.label);
        const v = html("span", "cherrie-chart__tip-value", row, r.short);
        if (r.exact && r.exact !== r.short) html("span", "cherrie-chart__tip-exact", v, r.exact);
      });
      tip.hidden = false;
      const W = state.width;
      const H = state.height;
      const w = tip.offsetWidth;
      const h = tip.offsetHeight;
      let x;
      let y;
      if (anchor.side === "above") {
        x = Math.min(Math.max(anchor.x - w / 2, 0), W - w);
        y = -h - 6;
      } else {
        x = anchor.x + 14;
        if (x + w > W - 2) x = anchor.x - 14 - w;
        x = Math.max(2, x);
        y = Math.min(Math.max(anchor.y - h / 2, 0), Math.max(0, H - h));
      }
      tip.style.left = `${Math.round(x)}px`;
      tip.style.top = `${Math.round(y)}px`;
    }
    /* 툴팁·표의 x 이름. 끝나지 않은 구간이면 「(집계 중)」을 붙인다 */
    function tipTitle(row) {
      const t = fmtX(spec, row.x, loc, true);
      const base = row.partial ? `${t} (${T.partial})` : t;
      return row.raw && row.raw.note ? `${base} · ${row.raw.note}` : base;
    }
    function descText(d) {
      return [d.title].concat(d.rows.map(r => `${r.label} ${r.exact}`)).join(", ");
    }
    function activate(i, byKey) {
      if (!model || i < 0 || i >= model.count || spec.hover === false) return;
      if (state.active === i && !byKey) return;
      state.active = i;
      model.apply(i);
      const d = model.describe(i);
      showTip(d, model.anchor(i));
      if (byKey) els.live.textContent = descText(d);
    }
    function deactivate() {
      state.active = -1;
      if (model) model.clear();
      if (els.tip) els.tip.hidden = true;
    }

    els.plot.addEventListener("keydown", e => {
      if (!model || spec.hover === false) return;
      const k = e.key;
      const n = model.count;
      const cur = state.active;
      let next = null;
      if (k === "ArrowLeft" || k === "ArrowUp") next = cur < 0 ? n - 1 : Math.max(0, cur - 1);
      else if (k === "ArrowRight" || k === "ArrowDown") next = cur < 0 ? 0 : Math.min(n - 1, cur + 1);
      else if (k === "Home") next = 0;
      else if (k === "End") next = n - 1;
      else if (k === "Escape") { if (cur >= 0) { e.preventDefault(); deactivate(); } return; }
      if (next === null) return;
      e.preventDefault();
      activate(next, true);
    });
    els.plot.addEventListener("blur", () => { deactivate(); });

    /* ── 그리기 ── */
    function draw() {
      if (disposed || !state.width) return;
      const svgEl = els.svg;
      svgEl.textContent = "";
      state.endLabels = false;
      const vis = visible();
      const ctx = { svg: svgEl, W: state.width, vis, rows: data.rows, T, texture, spark };
      let H = spark ? (spec.height || 32) : (spec.height || 240);
      if (!data.rows.length || !vis.length) {
        ctx.H = H; state.height = H; sizeSvg(H);
        const t = svg("text", { x: ctx.W / 2, y: H / 2, "text-anchor": "middle", class: "cherrie-chart__empty" }, svgEl); t.textContent = T.none;
        model = null;
        return;
      }
      defs(ctx);
      if (type === "bar") {
        const bandCount = data.rows.length;
        if (rowLabels(vis)) H = bandCount * ROW_STEP - ROW_GAP;
        else if (horizontal) H = spec.height || Math.max(120, 8 + bandCount * (stacked === "percent" ? 36 : 32) + 28);
        ctx.H = H; state.height = H; sizeSvg(H);
        model = drawBars(ctx);
      } else {
        ctx.H = H; state.height = H; sizeSvg(H);
        model = drawLine(ctx);
      }
      state.active = -1;
      els.tip.hidden = true;
      /* 선 끝에 계열 이름이 붙었으면 범례는 같은 말을 되풀이하므로 숨긴다. 표 보기에서는 늘 숨는다 */
      if (els.legend) els.legend.hidden = state.view === "table" || state.endLabels;
    }
    /* 좁은 가로 막대: 행 하나 = 이름·값 줄(20) + 틈 4 + 막대 12 + 다음 행까지 16 */
    const ROW_NAME = 20, ROW_BAR = 12, ROW_GAP = 16, ROW_STEP = ROW_NAME + 4 + ROW_BAR + ROW_GAP;
    function rowLabels(vis) { return type === "bar" && horizontal && !stacked && vis.length === 1 && state.width < 480; }
    function sizeSvg(H) {
      els.svg.setAttribute("width", state.width);
      els.svg.setAttribute("height", H);
      els.svg.setAttribute("viewBox", `0 0 ${state.width} ${H}`);
      els.plot.style.height = `${H}px`;
    }

    /* 질감용 무늬 */
    function defs(ctx) {
      if (!texture) return;
      const d = svg("defs", null, ctx.svg);
      data.series.forEach((s, i) => {
        const p = svg("pattern", { id: `${id}-p${i}`, width: 7, height: 7, patternUnits: "userSpaceOnUse", patternTransform: `rotate(${i % 2 ? 135 : 45})`, "data-c": s.color, class: "cherrie-chart__pattern" }, d);
        svg("rect", { width: 7, height: 7, class: "cherrie-chart__pattern-bg" }, p);
        svg("line", { x1: 0, y1: 0, x2: 0, y2: 7, class: "cherrie-chart__pattern-ink" }, p);
      });
    }
    function fillFor(s) { return texture ? `url(#${id}-p${s.idx})` : null; }

    /* ── 선 ── */
    function drawLine(ctx) {
      const W = ctx.W, H = ctx.H, vis = ctx.vis, rows = ctx.rows, n = rows.length, s0 = ctx.svg;
      const all = [];
      vis.forEach(s => { rows.forEach(r => { const v = val(r, s); if (v !== null) all.push(v); }); });
      if (!all.length) { model = null; return null; }
      const dmin = Math.min.apply(null, all), dmax = Math.max.apply(null, all);
      const y = spec.y || {};
      let lo = y.min !== undefined && y.min !== null ? y.min : ((spec.area || (dmin >= 0 && dmin <= dmax * 0.5)) ? Math.min(0, dmin) : dmin);
      let hi = y.max !== undefined && y.max !== null ? y.max : dmax;
      let top, bottom, left, right, ticks = [], yscale;
      if (spark) {
        top = 6; bottom = 6; left = 6; right = 6;
        if (!(hi > lo)) { lo -= 1; hi += 1; }
        yscale = { min: lo, max: hi };
      } else {
        const tn = Math.max(3, Math.min(6, Math.floor((H - 40) / 44)));
        const nt = niceTicks(lo, hi, tn);
        ticks = nt.ticks; yscale = nt;
        top = 14; bottom = 28;
        /* 판에 좌우 안쪽 여백이 없다: 세로축 눈금 글자가 왼쪽 끝(제목 시작선)에서 시작하고, 판은 오른쪽 끝(쪽 여백선)까지 간다.
           오른쪽은 끝 점의 반지름(4)만 남긴다 */
        let lw = 0;
        ticks.forEach(t => { lw = Math.max(lw, textW(fmt.tick(t), 11)); });
        left = Math.ceil(lw) + 8;
        right = 4;
      }
      /* 끝 라벨(계열 2~4개): 가장 긴 라벨 폭을 재서 그만큼 오른쪽 여백을 늘린다. 그러고도 판 폭이 60%(최소 160px) 남으면 그린다.
         넓은 화면과 좁은 화면에 같은 규칙이다. 자리가 없으면 그리지 않고 범례(계열이 둘 이상이면 늘 있다)가 대신한다 */
      let endLabels = false, labelW = 0;
      if (!spark && vis.length >= 2 && vis.length <= 4) {
        vis.forEach(s => { labelW = Math.max(labelW, Math.min(112, textW(s.label, 12))); });
        const r2 = Math.ceil(labelW) + 22;
        if (W - left - r2 >= Math.max(160, (W - left) * 0.6)) { right = r2; endLabels = true; }
      }
      const pw = W - left - right, ph = H - top - bottom;
      function py(v) { return top + (1 - (v - yscale.min) / (yscale.max - yscale.min)) * ph; }
      const xmin = rows[0].xv, xmax = rows[n - 1].xv;
      function px(i) {
        if (n === 1) return left + pw / 2;
        if (data.xtype === "category") return left + i / (n - 1) * pw;
        return left + (xmax > xmin ? (rows[i].xv - xmin) / (xmax - xmin) : 0.5) * pw;
      }
      const gGrid = svg("g", { class: "cherrie-chart__grid" }, s0);
      const gAxis = svg("g", { class: "cherrie-chart__axis" }, s0);
      if (!spark) {
        ticks.forEach(t => {
          const yy = Math.round(py(t)) + 0.5;
          svg("line", { x1: left, x2: left + pw, y1: yy, y2: yy, class: `cherrie-chart__gridline${(t === 0 || t === yscale.min) ? " cherrie-chart__gridline--base" : ""}` }, gGrid);
          const tx = svg("text", { x: left - 8, y: yy, "text-anchor": "end", "dominant-baseline": "central", class: "cherrie-chart__tick" }, gAxis);
          tx.textContent = fmt.tick(t);
        });
        /* x 눈금 */
        const xt = [];
        if (data.xtype === "linear") {
          const xn = niceTicks(xmin, xmax, Math.max(2, Math.floor(pw / 80)));
          xn.ticks.forEach(t => { if (t >= xmin && t <= xmax) xt.push({ x: left + (xmax > xmin ? (t - xmin) / (xmax - xmin) : 0.5) * pw, text: Cherrie.format.compact(t, { locale: loc, trim: true }) }); });
        } else {
          const labels = rows.map(r => fmtX(spec, r.x, loc));
          let maxLW = 0; labels.forEach(l => { maxLW = Math.max(maxLW, textW(l, 11)); });
          const slot = n > 1 ? pw / (n - 1) : pw;
          /* 좁은 판(400px 미만)은 눈금을 5개 이하로 솎는다. 마지막(가장 최근) 눈금이 남도록 끝에서부터 센다 */
          const k = Math.max(1, Math.ceil((maxLW + 12) / slot), pw < 400 ? Math.ceil(n / 5) : 1);
          if (pw < 400) for (let i = n - 1; i >= 0; i -= k) xt.unshift({ x: px(i), text: labels[i] });
          else for (let i = 0; i < n; i += k) xt.push({ x: px(i), text: labels[i] });
        }
        xt.forEach((t, j) => {
          const w = textW(t.text, 11);
          let anchor = "middle";
          if (t.x - w / 2 < 0) anchor = "start"; else if (t.x + w / 2 > W) anchor = "end";
          const tx = svg("text", { x: t.x, y: H - bottom + 18, "text-anchor": anchor, class: "cherrie-chart__tick cherrie-chart__tick--x" }, gAxis);
          tx.textContent = t.text;
        });
      }
      /* 선과 면 */
      const gMarks = svg("g", null, s0);
      const showAllDots = !spark && (n <= 12 || texture);
      const ends = [];
      vis.forEach(s => {
        const segs = [];
        let cur = [];
        rows.forEach((r, i) => {
          const v = val(r, s);
          if (v === null) { if (cur.length) { segs.push(cur); cur = []; } }
          else cur.push([px(i), py(v), i]);
        });
        if (cur.length) segs.push(cur);
        const g = svg("g", { "data-c": s.color }, gMarks);
        const baseY = py(Math.max(yscale.min, Math.min(0, yscale.max)));
        segs.forEach(seg => {
          if (spec.area && seg.length > 1) {
            const ad = `M${r1(seg[0][0])} ${r1(baseY)}${seg.map(p => `L${r1(p[0])} ${r1(p[1])}`).join("")}L${r1(seg[seg.length - 1][0])} ${r1(baseY)}Z`;
            svg("path", { d: ad, class: "cherrie-chart__area" }, g);
          }
        });
        /* 끝나지 않은 구간은 바로 앞 확정 점부터 점선으로 잇는다 */
        const pathOf = pts => pts.map((p, j) => `${(j ? "L" : "M") + r1(p[0])} ${r1(p[1])}`).join("");
        segs.forEach(seg => {
          const cut = s.role === "comparison" ? -1 : seg.findIndex(p => rows[p[2]].partial);
          const solid = cut < 0 ? seg : seg.slice(0, cut);
          const dashed = cut < 0 ? [] : seg.slice(Math.max(0, cut - 1));
          if (solid.length > 1) svg("path", { d: pathOf(solid), class: "cherrie-chart__line" }, g);
          if (dashed.length > 1) svg("path", { d: pathOf(dashed), class: "cherrie-chart__line cherrie-chart__mark--partial" }, g);
        });
        const dotCls = p => `cherrie-chart__dot${rows[p[2]].partial && s.role !== "comparison" ? " cherrie-chart__mark--partial" : ""}`;
        if (showAllDots) segs.forEach(seg => { seg.forEach(p => { svg("circle", { cx: r1(p[0]), cy: r1(p[1]), r: 4, class: dotCls(p) }, g); }); });
        const lastSeg = segs[segs.length - 1];
        if (lastSeg) {
          const lp = lastSeg[lastSeg.length - 1];
          svg("circle", { cx: r1(lp[0]), cy: r1(lp[1]), r: 4, class: dotCls(lp) }, g);
          ends.push({ s, x: lp[0], y: lp[1] });
        }
      });
      /* 끝 라벨이 서로 14px 안에 붙으면 위아래로 벌려 놓는다(판 위아래 4px 까지). 벌릴 자리도 없으면 모두 접고 범례·툴팁에 맡긴다 */
      if (endLabels && ends.length) {
        const GAPY = 14, lo2 = top - 4, hi2 = top + ph + 4;
        const order = ends.slice().sort((a, b) => a.y - b.y);
        const ys = order.map(e => e.y);
        for (let q = 1; q < ys.length; q++) ys[q] = Math.max(ys[q], ys[q - 1] + GAPY);
        ys[ys.length - 1] = Math.min(ys[ys.length - 1], hi2);
        for (let q = ys.length - 2; q >= 0; q--) ys[q] = Math.min(ys[q], ys[q + 1] - GAPY);
        if (ys[0] >= lo2) {
          state.endLabels = true;
          order.forEach((e, q) => {
            const tx = svg("text", { x: e.x + 12, y: r1(ys[q]), "dominant-baseline": "central", class: "cherrie-chart__label" }, gMarks);
            tx.textContent = truncate(e.s.label, 112, 12);
          });
        }
      }
      /* 십자선과 점 */
      const cross = svg("line", { y1: top, y2: top + ph, class: "cherrie-chart__cross" }, s0);
      cross.style.display = "none";
      const dots = svg("g", null, s0);
      const hit = svg("rect", { x: left - 6, y: 0, width: pw + 12, height: H, fill: "transparent", class: "cherrie-chart__hit" }, s0);
      function nearest(clientX) {
        const box = els.svg.getBoundingClientRect();
        const mx = clientX - box.left;
        let best = 0;
        let bd = Infinity;
        for (let i = 0; i < n; i++) { const dd = Math.abs(px(i) - mx); if (dd < bd) { bd = dd; best = i; } }
        return best;
      }
      hit.addEventListener("pointermove", e => { activate(nearest(e.clientX)); });
      hit.addEventListener("pointerdown", e => { activate(nearest(e.clientX)); });
      hit.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") deactivate(); });
      return {
        count: n,
        apply(i) {
          const xx = Math.round(px(i)) + 0.5;
          cross.setAttribute("x1", xx); cross.setAttribute("x2", xx); cross.style.display = "";
          dots.textContent = "";
          vis.forEach(s => {
            const v = val(rows[i], s);
            if (v === null) return;
            const c = svg("circle", { cx: r1(px(i)), cy: r1(py(v)), r: 4, class: "cherrie-chart__dot", "data-c": s.color }, dots);
          });
        },
        clear() { cross.style.display = "none"; dots.textContent = ""; },
        describe(i) {
          return {
            title: tipTitle(rows[i]),
            rows: vis.map(s => { const v = val(rows[i], s); return { label: s.label, color: s.color, short: fmt.short(v), exact: fmt.exact(v) }; })
          };
        },
        anchor(i) {
          if (spark) return { x: px(i), y: 0, side: "above" };
          let sum = 0, c = 0;
          vis.forEach(s => { const v = val(rows[i], s); if (v !== null) { sum += py(v); c++; } });
          return { x: px(i), y: c ? sum / c : top };
        }
      };
    }

    /* ── 막대 ── */
    function drawBars(ctx) {
      const W = ctx.W, H = ctx.H, vis = ctx.vis, rows = ctx.rows, n = rows.length, s0 = ctx.svg, hor = horizontal;
      const pctMode = stacked === "percent", stackMode = !!stacked;
      const cats = rows.map(r => fmtX(spec, r.x, loc));

      /* 값 범위 */
      let lo = 0;

      let hi = 0;
      const totals = [];
      rows.forEach(r => {
        let pos = 0, neg = 0, tot = 0;
        vis.forEach(s => { const v = val(r, s); if (v === null) return; tot += v; if (v >= 0) pos += v; else neg += v;
          if (!stackMode) { hi = Math.max(hi, v); lo = Math.min(lo, v); } });
        if (stackMode && !pctMode) { hi = Math.max(hi, pos); lo = Math.min(lo, neg); }
        totals.push({ pos, neg, tot });
      });
      if (pctMode) { lo = 0; hi = 1; }
      const yMaxFix = spec.y && spec.y.max !== undefined && spec.y.max !== null ? spec.y.max : null;
      if (yMaxFix !== null) hi = yMaxFix;
      const wantLabels = n <= 12 && (!stackMode ? vis.length === 1 : !pctMode);
      const labelOf = i => fmt.short(stackMode ? totals[i].tot : val(rows[i], vis[0]));
      /* 상태 글자: 행의 note·tone 을 값 라벨 뒤에 「 · note」로 붙인다. 막대 색은 그대로다 */
      const noteOf = i => { const raw = rows[i].raw; return raw && raw.note ? { text: ` · ${raw.note}`, tone: raw.tone } : null; };
      const labelW = i => { const nt = noteOf(i); return textW(labelOf(i), 12) + (nt ? Math.ceil(textW(nt.text, 12) * 1.05) : 0); };
      function putLabel(parent, attrs, i) {
        const t = svg("text", { ...attrs, class: "cherrie-chart__label" }, parent);
        t.textContent = labelOf(i);
        const nt = noteOf(i);
        if (nt) svg("tspan", { class: `cherrie-chart__note${nt.tone ? ` cherrie-chart__note--${nt.tone}` : ""}` }, t).textContent = nt.text;
        return t;
      }
      /* 좁은 가로 막대: 축 없이 행마다 이름·값 한 줄 + 폭 전체 막대 */
      const rowMode = rowLabels(vis);
      let top, bottom, left, right;
      let tn;
      if (hor) {
        let cw = 0; cats.forEach(c => { cw = Math.max(cw, textW(c, 12)); });
        /* 판에 좌우 안쪽 여백이 없다: 범주 이름이 왼쪽 끝(제목 시작선)에서 시작하고, 값 라벨이나 판이 오른쪽 끝에 닿는다 */
        left = Math.min(Math.ceil(cw) + 10, Math.floor(W * 0.38)); top = 8; bottom = 28; right = 4;
        if (wantLabels) { let lw0 = 0; for (let a = 0; a < n; a++) lw0 = Math.max(lw0, labelW(a)); right = Math.ceil(lw0) + 8; }
        tn = Math.max(2, Math.min(6, Math.floor((W - left - right) / 72)));
      } else {
        top = wantLabels ? 20 : 12; bottom = 28; right = 0; left = 28;
        tn = Math.max(3, Math.min(6, Math.floor((H - top - bottom) / 44)));
      }
      let nt = pctMode ? { ticks: [0, 0.25, 0.5, 0.75, 1], min: 0, max: 1 } : niceTicks(lo, hi, tn);
      if (pctMode && ((hor ? W - left - right : H - top - bottom) < 200)) nt = { ticks: [0, 0.5, 1], min: 0, max: 1 };
      if (!hor) {
        /* 세로축 눈금 글자가 왼쪽 끝(제목 시작선)에서 시작한다 */
        let lw = 0; nt.ticks.forEach(t => { lw = Math.max(lw, textW(pctMode ? fmt.share(t) : fmt.tick(t), 11)); });
        left = Math.ceil(lw) + 8;
      }
      const pw = W - left - right, ph = H - top - bottom;
      function vpx(v) { return hor ? left + (v - nt.min) / (nt.max - nt.min) * pw : top + (1 - (v - nt.min) / (nt.max - nt.min)) * ph; }
      const bandLen = (hor ? ph : pw) / n, bandStart = hor ? top : left;

      /* 가로 막대 끝 값 라벨이 차지할 상자. 격자선은 이 상자를 비켜 끊어 그린다 — 「38만원」이 40만 선 위에 걸쳐도 선이 글자 사이로 비치지 않는다.
         바탕을 칠하지 않으므로 판이 어떤 색(bg·surface, 밝음·어두움)이어도 맞는다 */
      const labelBoxes = [];
      if (hor && wantLabels && !stackMode) rows.forEach((r, i) => {
        const v = val(r, vis[0]);
        if (v === null || !(v > 0)) return;
        const w = labelW(i), x0 = vpx(v) + 8;
        if (x0 + w > W - 2) return;
        const cy = bandStart + bandLen * (i + 0.5);
        labelBoxes.push({ x0: x0 - 3, x1: x0 + w + 3, y0: cy - 9, y1: cy + 9 });
      });
      function vline(p, cls) {
        const cuts = labelBoxes.filter(b => p >= b.x0 && p <= b.x1).sort((a, b) => a.y0 - b.y0);
        let y = top;
        cuts.forEach(b => { if (b.y0 > y) svg("line", { x1: p, x2: p, y1: y, y2: b.y0, class: cls }, gGrid); y = Math.max(y, b.y1); });
        if (y < top + ph) svg("line", { x1: p, x2: p, y1: y, y2: top + ph, class: cls }, gGrid);
      }
      const gGrid = svg("g", { class: "cherrie-chart__grid" }, s0);
      const gAxis = svg("g", { class: "cherrie-chart__axis" }, s0);
      if (!rowMode) nt.ticks.forEach(t => {
        const p = Math.round(vpx(t)) + 0.5;
        const base = t === 0;
        if (hor) vline(p, `cherrie-chart__gridline${base ? " cherrie-chart__gridline--base" : ""}`);
        else svg("line", { x1: left, x2: left + pw, y1: p, y2: p, class: `cherrie-chart__gridline${base ? " cherrie-chart__gridline--base" : ""}` }, gGrid);
        const txt = pctMode ? fmt.share(t) : fmt.tick(t);
        if (hor) {
          const w = textW(txt, 11);
          let anchor = "middle";
          if (p - w / 2 < 0) anchor = "start"; else if (p + w / 2 > W) anchor = "end";
          svg("text", { x: p, y: H - bottom + 18, "text-anchor": anchor, class: "cherrie-chart__tick" }, gAxis).textContent = txt;
        } else svg("text", { x: left - 8, y: p, "text-anchor": "end", "dominant-baseline": "central", class: "cherrie-chart__tick" }, gAxis).textContent = txt;
      });
      /* 범주 라벨: 회전 없이 줄임·건너뜀 */
      /* 좁은 판(그림 폭 400px 미만)은 x 축 눈금을 5개 이하로 솎는다. 마지막(오늘) 눈금이 남게 끝에서부터 센다. 막대는 모두 그린다 */
      let maxC = 0;cats.forEach(c => { maxC = Math.max(maxC, textW(c, 12)); });
      const thinX = !hor && pw < 400;
      const every = hor ? 1 : Math.max(1, Math.ceil((maxC + 6) / bandLen), thinX ? Math.ceil(n / 5) : 1);
      if (!rowMode) cats.forEach((c, i) => {
        if ((thinX ? n - 1 - i : i) % every) return;
        const center = bandStart + bandLen * (i + 0.5);
        if (hor) {
          const t = svg("text", { x: left - 10, y: center, "text-anchor": "end", "dominant-baseline": "central", class: "cherrie-chart__tick cherrie-chart__tick--cat" }, gAxis);
          const tt = truncate(c, left - 10, 12); t.textContent = tt;
        } else {
          const avail = bandLen * every - 6;
          const vt = truncate(c, avail, 12);
          /* 양 끝 눈금 글자가 그림 밖(쪽 여백)으로 넘치면 끝에 붙여 정렬한다 */
          const half = textW(vt, 12) / 2;
          const edge = center + half > W ? { x: W, a: "end" } : center - half < 0 ? { x: 0, a: "start" } : { x: center, a: "middle" };
          const node = svg("text", { x: edge.x, y: H - bottom + 18, "text-anchor": edge.a, class: "cherrie-chart__tick cherrie-chart__tick--x" }, gAxis);
          node.textContent = vt;
        }
      });

      const gMarks = svg("g", null, s0);
      const gHit = svg("g", null, s0);
      const ents = []; // 툴팁 단위
      /* 막대 상수: 묶음 막대 사이 2px, 끝 모서리 2px, 폭 최대 20px, 칸의 60%.
         그렇게 잰 막대가 8px 보다 가늘면 칸의 70%·모서리 0 으로 그리고 is-thin 을 단다(옅은 채움 막대가 테두리 없이 그려진다) */
      const GAP = 2, CAP = 20, BAND = 0.6, BAND_THIN = 0.7, THIN = 8;
      let R = 2, thin = false;
      function rectFor(bandPos, thick, v0, v1) {
        const a = vpx(v0), b = vpx(v1);
        return hor ? { x: Math.min(a, b), y: bandPos, w: Math.abs(b - a), h: thick } : { x: bandPos, y: Math.min(a, b), w: thick, h: Math.abs(b - a) };
      }
      function endSide(pos) { return hor ? (pos ? "right" : "left") : (pos ? "top" : "bottom"); }
      function mkBar(parent, rc, s, end, partial, color) {
        const p = svg("path", { d: barPath(r1(rc.x), r1(rc.y), r1(rc.w), r1(rc.h), R, end), class: `cherrie-chart__bar${partial ? " cherrie-chart__mark--partial" : ""}${thin ? " is-thin" : ""}`, "data-c": color || s.color }, parent);
        const f = fillFor(s); if (f) p.style.fill = f;
        return p;
      }
      function inset(rc, side) {
        if (side === "left") { rc.x += 1; rc.w -= 1; }
        else if (side === "right") rc.w -= 1;
        else if (side === "top") { rc.y += 1; rc.h -= 1; }
        else rc.h -= 1;
      }
      function barWidth(m, band) { return Math.min(CAP, (bandLen * band - (m - 1) * GAP) / m); }

      if (rowMode) {
        const s = vis[0];
        let max = 0;
        rows.forEach(r => { const v = val(r, s); if (v !== null) max = Math.max(max, v); });
        rows.forEach((r, bi) => {
          const y = bi * ROW_STEP, cy = y + ROW_NAME / 2, v = val(r, s);
          const color = r.highlight && data.series.length === 1 ? "key" : s.color;
          const entry = { band: bi, si: 0, s, v, color, nodes: [] };
          const vw = v !== null ? labelW(bi) : 0;
          const name = svg("text", { x: 0, y: cy, "dominant-baseline": "central", class: "cherrie-chart__tick cherrie-chart__tick--cat" }, gAxis);
          const nm = truncate(cats[bi], Math.max(24, W - vw - 12), 12);
          name.textContent = nm;
          if (v !== null) putLabel(gMarks, { x: W, y: cy, "text-anchor": "end", "dominant-baseline": "central" }, bi);
          if (v !== null && v > 0 && max > 0) {
            const rc = { x: 0, y: y + ROW_NAME + 4, w: Math.max(2, W * v / max), h: ROW_BAR };
            entry.nodes.push(mkBar(gMarks, rc, s, "right", r.partial && s.role !== "comparison", color));
            entry.rc = rc;
            entry.tip = { x: rc.x + rc.w, y: rc.y + rc.h / 2 };
          } else entry.tip = { x: 0, y: y + ROW_NAME + 4 + ROW_BAR / 2 };
          ents.push(entry);
          svg("rect", { x: 0, y: r1(y), width: W, height: ROW_STEP - ROW_GAP, fill: "transparent", class: "cherrie-chart__hit", "data-i": ents.length - 1 }, gHit);
        });
      } else if (!stackMode) {
        const m = vis.length;
        let bw = barWidth(m, BAND);
        if (bw < THIN) { bw = barWidth(m, BAND_THIN); R = 0; thin = true; }
        bw = Math.max(1, bw);
        const cluster = m * bw + (m - 1) * GAP;
        rows.forEach((r, bi) => {
          const x0 = bandStart + bandLen * bi + (bandLen - cluster) / 2;
          vis.forEach((s, si) => {
            const v = val(r, s);
            /* highlight 는 계열이 하나일 때만 그 막대를 key 로 칠한다. 계열이 여럿이면 한 칸에 key 가 여럿 생겨 무시한다 */
            const color = r.highlight && data.series.length === 1 ? "key" : s.color;
            const entry = { band: bi, si, s, v, color, nodes: [] };
            const pos = bandStart + bandLen * bi + (bandLen - cluster) / 2 + si * (bw + GAP);
            if (v !== null && v !== 0) {
              const rc = rectFor(pos, bw, 0, v);
              entry.nodes.push(mkBar(gMarks, rc, s, endSide(v > 0), r.partial && s.role !== "comparison", color));
              entry.rc = rc;
              entry.tip = { x: hor ? (v > 0 ? rc.x + rc.w : rc.x) : rc.x + rc.w / 2, y: hor ? rc.y + rc.h / 2 : (v > 0 ? rc.y : rc.y + rc.h) };
            } else entry.tip = { x: hor ? vpx(0) : pos + bw / 2, y: hor ? pos + bw / 2 : vpx(0) };
            ents.push(entry);
            /* 눌리는 곳: 막대 한 칸을 표시보다 넓게, 값 방향은 판 전체 */
            const slot = bandLen / m, hp = bandStart + bandLen * bi + si * slot;
            const hr = hor ? { x: left, y: hp, w: pw, h: slot } : { x: hp, y: top, w: slot, h: ph };
            const h = svg("rect", { x: r1(hr.x), y: r1(hr.y), width: r1(hr.w), height: r1(hr.h), fill: "transparent", class: "cherrie-chart__hit", "data-i": ents.length - 1 }, gHit);
          });
        });
        /* 끝 라벨(막대 하나일 때만) */
        if (wantLabels) ents.forEach(en => {
          if (en.v === null || !en.rc) return;
          const txt = labelOf(en.band), w = textW(txt, 12);
          if (hor) {
            const tx = en.rc.x + en.rc.w + 8;
            if (en.v > 0 && tx + labelW(en.band) <= W) putLabel(gMarks, { x: tx, y: en.rc.y + en.rc.h / 2, "dominant-baseline": "central" }, en.band);
          } else if (w <= bandLen - 4 && en.v > 0) putLabel(gMarks, { x: en.rc.x + en.rc.w / 2, y: en.rc.y - 6, "text-anchor": "middle" }, en.band);
        });
      } else {
        let thick = Math.min(CAP, bandLen * BAND);
        if (thick < THIN) { thick = bandLen * BAND_THIN; R = 0; thin = true; }
        rows.forEach((r, bi) => {
          const pos0 = bandStart + bandLen * bi + (bandLen - thick) / 2;
          const tot = totals[bi];
          const scale = pctMode ? (tot.pos + Math.abs(tot.neg) || 1) : 1;
          let up = 0;
          let down = 0;
          const segs = [];
          vis.forEach((s, si) => {
            const v = val(r, s);
            if (v === null || v === 0) return;
            const nv = pctMode ? v / scale : v;
            if (v > 0) { segs.push({ s, a: up, b: up + nv, pos: true }); up += nv; }
            else { segs.push({ s, a: down, b: down + nv, pos: false }); down += nv; }
          });
          let lastPos = -1, lastNeg = -1;
          segs.forEach((sg, k) => { if (sg.pos) lastPos = k; else lastNeg = k; });
          const nodes = [];
          segs.forEach((sg, k) => {
            const rc = rectFor(pos0, thick, sg.a, sg.b);
            const isOuter = k === (sg.pos ? lastPos : lastNeg);
            /* 사이 2px 틈: 맞닿는 가장자리마다 1px 씩 물린다(기준선 쪽 첫 칸과 바깥 끝 칸의 바깥쪽은 그대로) */
            const inner = hor ? (sg.pos ? "left" : "right") : (sg.pos ? "bottom" : "top");
            const outer = hor ? (sg.pos ? "right" : "left") : (sg.pos ? "top" : "bottom");
            if (sg.a !== 0) inset(rc, inner);
            if (!isOuter) inset(rc, outer);
            if (rc.w < 0.5 || rc.h < 0.5) return;
            nodes.push(mkBar(gMarks, rc, sg.s, isOuter ? endSide(sg.pos) : null, r.partial && sg.s.role !== "comparison"));
          });
          const entry = { band: bi, nodes, totals: tot };
          const bx = hor ? left : bandStart + bandLen * bi, by = hor ? bandStart + bandLen * bi : top;
          const hw = hor ? pw : bandLen, hh = hor ? bandLen : ph;
          const endPx = vpx(pctMode ? 1 : tot.pos);
          entry.tip = hor ? { x: Math.min(endPx, left + pw), y: by + hh / 2 } : { x: bx + hw / 2, y: pctMode ? top : vpx(tot.pos) };
          ents.push(entry);
          svg("rect", { x: r1(bx), y: r1(by), width: r1(hw), height: r1(hh), fill: "transparent", class: "cherrie-chart__hit", "data-i": ents.length - 1 }, gHit);
          if (wantLabels && !pctMode && tot.pos > 0) {
            const txt = labelOf(bi), w = textW(txt, 12);
            if (hor) { const tx = vpx(tot.pos) + 8; if (tx + labelW(bi) <= W) putLabel(gMarks, { x: tx, y: by + hh / 2, "dominant-baseline": "central" }, bi); }
            else if (w <= bandLen - 4) putLabel(gMarks, { x: bx + hw / 2, y: vpx(tot.pos) - 6, "text-anchor": "middle" }, bi);
          }
        });
      }

      [].forEach.call(gHit.children, h => {
        const i = +h.getAttribute("data-i");
        h.addEventListener("pointerenter", () => { activate(i); });
        h.addEventListener("pointermove", () => { activate(i); });
        h.addEventListener("pointerdown", () => { activate(i); });
        h.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") deactivate(); });
      });

      return {
        count: ents.length,
        apply(i) { ents.forEach((en, k) => { en.nodes.forEach(nd => { if (k === i) nd.setAttribute("data-highlighted", ""); else nd.removeAttribute("data-highlighted"); }); }); },
        clear() { ents.forEach(en => { en.nodes.forEach(nd => { nd.removeAttribute("data-highlighted"); }); }); },
        describe(i) {
          const en = ents[i], row = rows[en.band];
          if (!stackMode) {
            return { title: tipTitle(row), rows: [{ label: en.s.label, color: en.color, short: fmt.short(en.v), exact: fmt.exact(en.v) }] };
          }
          const out = [], t = totals[en.band];
          vis.forEach(s => {
            const v = val(row, s);
            if (pctMode) out.push({ label: s.label, color: s.color, short: v === null ? "—" : fmt.share(t.tot ? v / t.tot : 0), exact: numPlain(v) });
            else out.push({ label: s.label, color: s.color, short: fmt.short(v), exact: fmt.exact(v) });
          });
          out.push({ label: T.total, color: "none", short: pctMode ? numPlain(t.tot) : fmt.short(t.tot), exact: pctMode ? "" : fmt.exact(t.tot), strong: true });
          return { title: tipTitle(row), rows: out };
        },
        anchor(i) { return ents[i].tip; }
      };
    }
    function numPlain(v) { return v === null ? "—" : new Intl.NumberFormat(loc, { maximumFractionDigits: 2 }).format(v); }

    /* ── 크기 ── */
    function sizeCheck() {
      if (disposed || paused || els.plot.hidden) return;
      const w = Math.floor(els.plot.clientWidth);
      if (w > 0 && w !== state.width) { state.width = w; draw(); }
    }
    ro = new ResizeObserver(() => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => { raf = 0; sizeCheck(); });
    });
    ro.observe(els.plot);
    sizeCheck();

    return {
      update(patch) {
        const next = {};
        for (const k in spec) next[k] = spec[k];
        for (const k2 in patch) next[k2] = patch[k2];
        return render(root, next);
      },
      /* 문서에서 빠지면 크기 감시만 멈춘다. 차트와 spec 은 남아 다시 붙으면 resume 으로 감시를 다시 걸고, 그동안 update 도 그대로 된다 */
      pause() {
        if (disposed || paused) return;
        paused = true;
        if (ro) ro.disconnect();
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
      },
      resume() {
        if (disposed || !paused) return;
        paused = false;
        ro.observe(els.plot);
        sizeCheck();
      },
      destroy() {
        disposed = true;
        if (ro) ro.disconnect();
        if (raf) cancelAnimationFrame(raf);
        inst.delete(root);
      }
    };
  }

  function render(el, spec) {
    el = Cherrie.byId(el);
    if (!el) return null;
    const old = inst.get(el);
    if (old) old.destroy();
    el.classList.remove("cherrie-chart--spark", "cherrie-chart--texture");
    const h = create(el, spec || {});
    inst.set(el, h);
    /* 명령형으로 그린 차트(data-cherrie 없음)도 요소가 문서에서 빠지면 크기 감시를 멈추고, 다시 붙으면 다시 건다.
       data-cherrie 차트는 등록된 정리 함수와 setup 이 맡는다 */
    if (!el.matches('[data-cherrie~="chart"]') && Cherrie.onRemove) {
      let off = null;
      const watch = () => {
        off = Cherrie.onRemove(el, () => {
          if (inst.get(el) !== h) return undefined;
          h.pause();
          return () => { if (inst.get(el) === h) { h.resume(); watch(); } };
        });
      };
      watch();
      const destroy = h.destroy;
      h.destroy = () => { off(); destroy(); };
    }
    return h;
  }
  function update(el, patch) {
    el = Cherrie.byId(el);
    const h = el && inst.get(el);
    return h ? h.update(patch || {}) : null;
  }

  Cherrie.register("chart", el => {
    const node = el.querySelector("script[data-chart-spec]");
    let spec = null;
    if (node) {
      try { spec = JSON.parse(node.textContent); }
      catch (e) { if (window.console) console.error("Cherrie.chart: spec JSON 을 읽지 못했다", e); }
    }
    // 떼었다 다시 붙은 차트는 그려 둔 차트(update 로 바꾼 spec 포함)의 크기 감시만 다시 건다. 원문 spec 으로 되돌리지 않는다
    const drawn = inst.get(el);
    if (drawn) drawn.resume();
    else if (spec) render(el, spec);
    // 원문 없이 data-cherrie 만 단 차트는 스크립트가 Cherrie.chart.render 로 그린다. 그 차트도 요소가 빠지면 여기서 감시를 멈춘다
    return () => { const h = inst.get(el); if (h) h.pause(); };
  });

  Cherrie.chart = { render, update, niceTicks };
})();
