/* FilterBar — 좁은 폭에서 거르기 묶음을 「필터 N」 단추 뒤 바닥 시트로 접는다. DOM 을 모른다.
   뿌리(data-cherrie="filter-bar")의 바로 아래 묶음 가운데 data-narrow="sheet" 인 것이 접히는 묶음이다. 그런 묶음이 없으면 아무것도 하지 않는다.
   - 「필터 N」 단추: 작성자가 data-cherrie-part="toggle" 로 두지 않았으면 연결 층이 검색 칸(input[type=search] 를 든 뿌리의 자식) 뒤에 만든다.
     없으면 뿌리 맨 앞이다. 단추가 보이는 폭(640px 미만)은 디자인 CSS 가 정한다. 안의 그림·글자는 코어가 그린다.
   - N 은 기본값과 다른 거르기 수다. 묶음마다 연결 층이 읽어 준다(PartSpec.read 의 count): aria-pressed="true" 이면서 data-default 가 아닌 것,
     처음 값과 다른 select·체크 칸·라디오·슬라이더(ReadSpec.changed), 하나라도 고른 MultiSelect. 0 보다 크면 단추에 aria-pressed="true" 를 단다.
   - 시트: 뿌리의 data-sheet 가 가리키는 작성자 시트가 있으면 그것을 쓰고, 없으면 연결 층이 문서 body 끝에 만든다(generate where body).
     시트에는 data-filter-bar-sheet 를 단다(만든 시트 "made", 작성자 시트 "author". 디자인 CSS 가 묶음을 세로로 놓는다).
     작성자 시트의 몸은 data-cherrie-part="body" 다. 몸이 없으면 단추가 시트를 열지 않고 개발자 도구에 알린다(warn).
   - 단추를 누르면 접는 묶음을 시트 몸으로 옮기고(move), 시트가 닫히면(close) 원래 자리로 되돌린다(move-back).
     바닐라는 요소를 그대로(듣개·상태째) 옮기고, React·Vue 는 묶음을 그려 둔 그릇을 옮긴다(묶음 부위는 movable).
     시트를 여닫는 움직임·초점·바깥 비활성은 바닥 시트 부품이 맡는다. 단추가 시트의 여는 단추(data-cherrie-open)이고, 단추의 click 을
     잡기 단계에서 들어 묶음을 먼저 옮긴다. 그다음 바닥 시트 부품이 열며 첫 초점을 옮겨 온 첫 조작부에 준다.
   - 「초기화」(data-filter-reset)는 두 박자다.
     첫 박자: 묶음마다 눌린 기본 아닌 칩을 기억해 두고(mark), 기본 칩을 누르고(pick), select·체크 칸·라디오·슬라이더를 처음 값으로 되돌리고
     (restore-default), 고른 MultiSelect 에 지우기를 부탁한다(request clear. 꺼진·읽기 전용 상자도 지우고 초점이 움직이지 않는다).
     둘째 박자(timer 0): 기억한 칩 가운데 아직 눌린 것만 누른다. 칩을 누른 결과(aria-pressed)는 작성자 화면 코드가 그린다. React·Vue 는
     그리기를 미루므로 기본 칩을 누른 뒤 한 박자 쉬어야 「그래도 눌린 채 남은 칩」을 안다. 그 사이 사용자가 누른 칩은 건드리지 않는다.
   옛 src/js/filter-bar.js 와 같은 걸음이다(옛 동작과 다른 점은 components/FilterBar/README.md). */

import { createMachine, flag, ariaBool, ref, bundle, idFor, iconSlot } from "./machine.js";
import { bottomSheet } from "./bottom-sheet.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").PropBundle} PropBundle */
/** @typedef {import("./contract").VNode} VNode */
/** @typedef {import("./contract").ItemData} ItemData */
/** @typedef {import("./contract").Handler} Handler */
/** @typedef {(e: MachineEvent) => void} Send */

/**
 * @typedef {{ key: string, narrow: string, pressed: number, changed: number, picked: number }} FilterGroup
 * @typedef {{ groups: FilterGroup[], parked: boolean, given: string, author: boolean, body: boolean }} FilterBarState
 */

/** 기본값과 다르게 눌린 칩 */
const PRESSED = '[aria-pressed="true"]:not([data-default])';
/** 눌리지 않은 기본 칩 */
const DEFAULT_OFF = '[aria-pressed][data-default]:not([aria-pressed="true"])';
/** MultiSelect 뿌리(여러 개 고르는 목록 상자를 바로 아래에 둔 상자). 그 안의 원본 select 는 고른 값을 따르지 않아 세지 않는다 */
const MULTI = ':has(> [aria-multiselectable="true"])';
const SELECTS = `select:not(${MULTI} select)`;
const CHECKS = 'input[type="checkbox"], input[type="radio"]';
const RANGES = 'input[type="range"]';
/** 하나라도 고른 MultiSelect(태그가 있다) */
const PICKED = `${MULTI}:has([data-cherrie-part="tag"])`;
/** 작성자 시트의 몸 */
const BODY = '[data-cherrie-part="body"]';
/** 초기화의 시계·기억 이름 */
const RESET = "filter-bar-reset";

export const FILTER_BAR_PARTS = {
  root: { find: [{ self: true }], tag: "div" },
  /** 검색 칸을 든 뿌리의 자식. 「필터 N」 단추를 그 뒤에 만든다 */
  search: { find: [{ native: ':scope > :has(input[type="search"])' }], tag: "div" },
  /**
   * 거르기 묶음. data-narrow="sheet" 인 것이 시트로 접힌다. 묶음 안의 거르기 상태는 사건 때마다 다시 읽는다(live).
   * movable: React·Vue 는 처음부터 연결 층의 그릇에 그려 두고 그릇을 옮긴다(프레임워크가 쥔 요소를 직접 옮기지 않는다)
   */
  group: {
    find: [{ native: ":scope > [data-narrow]" }], many: true, tag: "div", live: true, movable: /** @type {true} */ (true),
    read: {
      narrow: { attr: "data-narrow", default: "" },
      pressed: { count: PRESSED, default: 0 },
      changed: { count: `${SELECTS}, ${CHECKS}, ${RANGES}`, changed: true, default: 0 },
      picked: { count: PICKED, default: 0 }
    }
  },
  /** 「필터 N」 단추 */
  toggle: {
    tag: "button",
    generate: { tag: "button", near: "search", where: "after", fallback: [{ near: "root", where: "prepend" }] }
  },
  /** 시트. 뿌리의 data-sheet 가 가리키는 작성자 시트가 없으면 문서 body 끝에 만든다 */
  sheet: { find: [{ idref: "data-sheet" }], tag: "dialog", generate: { tag: "dialog", near: "root", where: "body" } },
  /** 시트 안의 「초기화」 단추(작성자 시트의 것도) */
  reset: { find: [{ attr: "data-filter-reset" }], within: "sheet", many: true, tag: "button" }
};

/**
 * 명령형 API
 * @typedef {{ open: () => void, close: () => void, reset: () => void, count: () => number, isOpen: () => boolean }} FilterBarApi
 */

/** @type {import("./contract").ComponentSpec<FilterBarApi, import("./contract").NoEvents>} */
export const filterBar = {
  name: "filter-bar",
  parts: /** @type {ComponentSpec["parts"]} */ (FILTER_BAR_PARTS),
  options: {
    sheet: { attr: "data-sheet", default: "" },
    // 시트 요소가 있는가(작성자 시트이거나 연결 층이 만든 시트), 그것이 연결 층이 만든 시트인가, 묶음을 받을 몸이 있는가
    sheetFound: { part: "sheet", attr: "data-cherrie", present: true, default: false },
    sheetMade: { part: "sheet", attr: "data-filter-bar-sheet", equals: "made", default: false },
    sheetBody: { part: "sheet", count: BODY, default: 0 }
  },
  // 만든 시트(data-cherrie="bottom-sheet")의 여닫기·끌기·높이 단계는 BottomSheet 부품이 맡는다. React·Vue 연결 층은 이 목록으로 그 시트에 붙인다
  nested: [bottomSheet],
  create: init => createFilterBar(init)
};

/** @param {unknown} v */
const num = v => (typeof v === "number" && Number.isFinite(v) ? v : 0);

/** @param {ItemData[] | undefined} list @returns {FilterGroup[]} */
function readGroups(list) {
  return (list || []).map(it => ({
    key: String(it.key),
    narrow: typeof it.narrow === "string" ? it.narrow : "",
    pressed: num(it.pressed),
    changed: num(it.changed),
    picked: num(it.picked)
  }));
}

/**
 * 두 묶음 목록이 같은가(같은 값 사건은 같은 상태를 돌려준다. 계약 「상태 기계」)
 * @param {FilterGroup[]} a
 * @param {FilterGroup[]} b
 */
const sameGroups = (a, b) => a.length === b.length && a.every((g, i) => {
  const h = b[i];
  return g.key === h.key && g.narrow === h.narrow && g.pressed === h.pressed && g.changed === h.changed && g.picked === h.picked;
});

/** @param {Record<string, unknown>} o */
const isAuthor = o => !!o.sheetFound && !o.sheetMade;
/** @param {Record<string, unknown>} o */
const hasBody = o => num(o.sheetBody) > 0;

/** @param {MachineInit} init */
export function createFilterBar(init) {
  const o = init.options;
  const given = typeof o.sheet === "string" ? o.sheet : "";
  /** 작성자가 시트를 주지 않았을 때 코어가 짓는 시트 id */
  const made = idFor(init, "sheet");
  const sid = given || made;
  const tid = `${sid}-title`, bid = `${sid}-body`;

  /** @type {FilterBarState} */
  const initial = { groups: readGroups(init.items.group), parked: false, given, author: isAuthor(o), body: hasBody(o) };

  /** @param {FilterBarState} s */
  const folded = s => s.groups.filter(g => g.narrow === "sheet");
  /** @param {FilterBarState} s */
  const count = s => folded(s).reduce((n, g) => n + g.pressed + g.changed + g.picked, 0);
  /** 묶음이 옮겨 갈 시트 몸. 만든 시트는 코어가 그린 몸(id), 작성자 시트는 data-cherrie-part="body" @param {FilterBarState} s */
  const bodyRef = s => (s.author ? ref("sheet", BODY) : ref("sheet", bid));
  /** 묶음을 받을 수 있는 시트인가(작성자 시트는 몸이 있어야 한다) @param {FilterBarState} s */
  const usable = s => !s.author || s.body;

  /**
   * @param {FilterBarState} s
   * @param {Effect[]} fx
   */
  function park(s, fx) {
    const list = folded(s);
    if (s.parked || !list.length) return s;
    if (!usable(s)) {
      fx.push({ type: "warn", message: `FilterBar: data-sheet="${sid}" 시트에 묶음을 받을 몸(data-cherrie-part="body")이 없어 시트를 열지 않는다` });
      return s;
    }
    list.forEach(g => fx.push({ type: "move", target: ref("group", g.key), into: bodyRef(s) }));
    return { ...s, parked: true };
  }

  /**
   * @param {FilterBarState} s
   * @param {Effect[]} fx
   */
  function unpark(s, fx) {
    if (!s.parked) return s;
    folded(s).forEach(g => fx.push({ type: "move-back", target: ref("group", g.key) }));
    return { ...s, parked: false };
  }

  /**
   * 초기화 첫 박자. 묶음마다 칩 → select → 체크 칸·라디오 → 슬라이더 → MultiSelect 차례(옛 스크립트와 같은 차례).
   * 기본 칩을 누르기 전에 「지금 눌린 기본 아닌 칩」을 기억해 둔다. 둘째 박자는 그 가운데 아직 눌린 것만 누른다
   * @param {FilterBarState} s
   * @param {Effect[]} fx
   */
  function reset(s, fx) {
    fx.push({ type: "unmark", id: RESET });
    folded(s).forEach(g => {
      const target = ref("group", g.key);
      fx.push({ type: "mark", id: RESET, target, select: PRESSED });
      fx.push({ type: "pick", target, select: DEFAULT_OFF });
      fx.push({ type: "restore-default", target, select: SELECTS });
      fx.push({ type: "restore-default", target, select: CHECKS });
      fx.push({ type: "restore-default", target, select: RANGES });
      fx.push({ type: "request", target, select: PICKED, event: { type: "clear" } });
    });
    // 같은 이름의 시계는 앞 것을 갈아 끼운다(빨리 두 번 눌러도 둘째 박자는 한 번)
    fx.push({ type: "timer", id: RESET, ms: 0, then: { type: "reset-rest" } });
    return s;
  }

  /**
   * 초기화 둘째 박자: 첫 박자에 기억한 칩 가운데 기본 칩을 누른 뒤에도 눌린 채 남은 것
   * @param {FilterBarState} s
   * @param {Effect[]} fx
   */
  function resetRest(s, fx) {
    folded(s).forEach(g => fx.push({ type: "pick", target: ref("group", g.key), select: PRESSED, among: RESET }));
    fx.push({ type: "unmark", id: RESET });
    return s;
  }

  /**
   * 사건 처리 직전에 다시 읽은 묶음(live). 대상이 묶음 밖이면 비어 있으니 그대로 둔다
   * @param {FilterBarState} s
   * @param {MachineEvent} e
   */
  function fresh(s, e) {
    const items = /** @type {ItemData[] | undefined} */ (e.items);
    if (!items || !items.length) return s;
    const byKey = new Map(readGroups(items).map(g => [g.key, g]));
    const groups = s.groups.map(g => byKey.get(g.key) || g);
    return sameGroups(groups, s.groups) ? s : { ...s, groups };
  }

  /**
   * @param {FilterBarState} s
   * @param {MachineEvent} e
   * @param {Effect[]} fx
   * @returns {FilterBarState}
   */
  function transition(s, e, fx) {
    switch (e.type) {
      case "toggle-click":
        return park(fresh(s, e), fx);
      case "open":
        // 명령형 열기: 단추를 누른 것과 같다(묶음을 옮기고 바닥 시트 부품이 연다)
        if (!folded(s).length) return s;
        fx.push({ type: "emit", target: ref("toggle"), name: "click", native: true });
        return s;
      case "close":
        if (!s.parked) return s;
        fx.push({ type: "emit", target: ref("sheet", '[data-cherrie-close]'), name: "click", native: true });
        return s;
      case "sheet-closed":
        return unpark(s, fx);
      case "reset":
        return reset(s, fx);
      case "reset-rest":
        return resetRest(s, fx);
      case "touched":
        return fresh(s, e);
      case "$items":
        if (e.part !== "group") return s;
        {
          const groups = readGroups(/** @type {ItemData[]} */ (e.items));
          return sameGroups(groups, s.groups) ? s : { ...s, groups };
        }
      case "$options": {
        const n = /** @type {Record<string, unknown>} */ (e.options);
        // 뿌리의 data-sheet 는 작성자가 주지 않았으면 코어가 지은 id 로 적는다. 그 값을 다시 읽어도 작성자가 준 값으로 보지 않는다
        // (보면 다음 그림에서 적기를 멈추고, 빈 값을 읽고, 다시 적기를 되풀이한다)
        const raw = typeof n.sheet === "string" ? n.sheet : s.given;
        const given = raw === made ? "" : raw, author = isAuthor(n), body = hasBody(n);
        return given === s.given && author === s.author && body === s.body ? s : { ...s, given, author, body };
      }
      default:
        return s;
    }
  }

  /**
   * @param {FilterBarState} s
   * @param {string} part
   * @param {string | undefined} key
   * @param {Send} send
   * @returns {PropBundle | null}
   */
  function props(s, part, key, send) {
    const on = folded(s).length > 0;
    switch (part) {
      case "root":
        return on && !s.given ? bundle({ "data-sheet": sid }) : bundle();
      case "group": {
        /** @type {Handler} */
        const touched = (_ev, info) => send({ type: "touched", items: info.items && info.items.group });
        return bundle({}, { click: touched, change: touched, input: touched, keydown: touched });
      }
      case "toggle": {
        if (!on) return null;
        const n = count(s);
        return {
          ...bundle({
            type: "button",
            "aria-haspopup": "dialog",
            "aria-controls": sid,
            "aria-pressed": ariaBool(n > 0),
            "data-pressed": flag(n > 0),
            // 바닥 시트 부품이 이 단추의 click 을 받아 시트를 연다(첫 초점을 그때 바로 준다). 묶음을 받을 몸이 없는 작성자 시트는 열지 않는다
            "data-cherrie-open": usable(s) ? sid : null,
            "data-cherrie-part": "toggle"
          }, {
            click: (_ev, info) => send({ type: "toggle-click", items: info.items && info.items.group })
          }),
          // 묶음을 시트 몸으로 먼저 옮겨야 시트의 첫 초점이 첫 거르기 조작부로 간다. 잡기 단계에서 들어 바닥 시트 부품의 듣개보다
          // 먼저 돈다(React 는 뿌리 그릇에서 위임받으므로 잡기 단계가 아니면 단추에 직접 단 바닥 시트 듣개가 먼저 돈다)
          capture: ["click"]
        };
      }
      case "sheet": {
        if (!on) return null;
        /** @type {Partial<Record<import("./contract").EventName, Handler>>} */
        const handlers = {
          close: () => send({ type: "sheet-closed" }),
          // 작성자 시트의 「초기화」는 부위 reset, 만든 시트의 「초기화」는 이름표 sheet-reset 이다(React·Vue 는 VNode 를 부위로 등록하지 않는다)
          click: (_ev, info) => { if (info.targetParts.includes("reset") || info.targetParts.includes("sheet-reset")) send({ type: "reset" }); }
        };
        // 작성자 시트에도 표지를 단다. 디자인 CSS 가 그 시트 몸의 묶음을 세로로 놓는다(옛 스크립트가 달던 클래스의 몫)
        if (s.author) return bundle({ "data-filter-bar-sheet": "author" }, handlers);
        return bundle({
          id: sid,
          "data-cherrie": "bottom-sheet",
          "data-snap": "half",
          "aria-labelledby": tid,
          "data-filter-bar-sheet": "made",
          "data-cherrie-part": "sheet"
        }, handlers);
      }
      default:
        return bundle();
    }
  }

  /**
   * @param {FilterBarState} s
   * @param {string} part
   * @returns {Array<VNode | string> | undefined}
   */
  function children(s, part) {
    if (part === "toggle") {
      const n = count(s);
      return [
        iconSlot("funnel"),
        { tag: "span", key: "label", attrs: { "data-cherrie-part": "toggle-label" }, children: [n ? `필터 ${n}` : "필터"] }
      ];
    }
    if (part !== "sheet" || s.author) return undefined;
    return [{
      // 판의 tabindex·손잡이 이름은 바닥 시트 부품이 비어 있으면 채우는 값과 같다
      tag: "section", key: "panel", attrs: { tabindex: "-1", "data-cherrie-part": "panel" },
      children: [
        { tag: "button", key: "grabber", attrs: { type: "button", "aria-label": "시트 높이 바꾸기", "data-cherrie-part": "grabber" } },
        {
          tag: "div", key: "head", attrs: { "data-cherrie-part": "head" },
          children: [
            { tag: "h2", key: "title", attrs: { id: tid, "data-cherrie-part": "sheet-title" }, children: ["필터"] },
            { tag: "button", key: "close", attrs: { type: "button", "aria-label": "닫기", "data-cherrie-close": true, "data-cherrie-part": "close" }, children: [iconSlot("x")] }
          ]
        },
        // 몸의 내용은 옮겨 온 묶음이다. 코어가 그리지 않는다(children 없음)
        { tag: "div", key: "body", attrs: { id: bid, "data-cherrie-part": "body" } },
        {
          tag: "div", key: "foot", attrs: { "data-cherrie-part": "sheet-foot" },
          children: [{
            tag: "div", key: "actions", attrs: { "data-cherrie-part": "sheet-actions" },
            children: [
              { tag: "button", key: "reset", attrs: { type: "button", "data-filter-reset": true, "data-cherrie-part": "sheet-reset" }, children: ["초기화"] },
              { tag: "button", key: "done", attrs: { type: "button", "data-cherrie-close": true, "data-cherrie-part": "sheet-done" }, children: ["결과 보기"] }
            ]
          }]
        }
      ]
    }];
  }

  return createMachine({
    initial,
    transition,
    props,
    children,
    /** @param {Send} send @param {() => FilterBarState} get */
    api: (send, get) => /** @satisfies {FilterBarApi} */ ({
      open: () => send({ type: "open" }),
      close: () => send({ type: "close" }),
      reset: () => send({ type: "reset" }),
      count: () => count(get()),
      isOpen: () => get().parked
    })
  });
}
