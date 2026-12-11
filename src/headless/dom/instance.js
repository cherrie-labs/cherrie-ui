/* 연결 층 공통 인스턴스 — 상태 기계 하나와 그 부위 요소 등록부, 효과 실행기를 묶는다. 프레임워크를 모르고 부품도 모른다.
   요소를 직접 그리는 연결 층(React, Vue …)이 같이 쓴다. 연결 층은 그리기·이름 바꾸기만 하고, 아래 일은 여기서 한다.
   - 부위 요소 등록과 Ref → 요소 바꾸기(효과 실행기에 넘긴다)
   - 그린 뒤 문서에서 항목·옵션·뿌리 이름을 다시 읽어 달라졌으면 코어에 알리기($items, $options, $label)
   - 제어 값(명세의 controls) 맞추기와 바뀜 알리기. 제어 값은 요청-승인이다: 사용자 조작은 on<이름>Change 만 부르고(코어가 전이를 하지 않는다),
     부모가 prop 을 바꾸면 그 값으로 바꾼다. 부모가 바꾼 값은 on<이름>Change 로 되울리지 않는다
   - 효과 실행. cherrie-<부품>:<사건> 을 공급자의 on<사건> prop 으로도 부르기. 뿌리가 아직 없으면 효과는 뿌리가 붙을 때까지 기다린다
   - idref 로 찾는 부위(대화상자 제목)의 id 와 뿌리의 참조 속성(aria-labelledby) 잇기
   - 작성자가 준 속성 가운데 코어가 읽는 것(항목의 role·aria-checked 등)이 코어 묶음보다 앞서게 하기 */

import { createEffectRunner, inField, popoverInside } from "./effects.js";
import { eventFacts } from "./facts.js";
import { stackAttr } from "./attr-merge.js";
import { SETTLE_EVENTS, settleValue } from "./settle.js";
import { liveItems } from "./live.js";
import { sameValue } from "../core/values.js";
import { readValue, labelOf, interactiveBetween } from "../vanilla/find.js";
import { listenRequests } from "./request.js";

/**
 * 폼 조작부의 처음 값은 이 연결 층이 처음 본 때의 값이다. 프레임워크는 제어 칸의 defaultValue 속성을 지금 값에 맞춰 적으므로
 * 기본값 속성으로는 바뀐 것을 알 수 없다(dom/baseline.js). 계약 변경(0.2 7단계 FilterBar 반대 검토)
 * @type {import("./baseline.js").BaselineMode}
 */
const BASELINE = "first";

/** 타입 인자를 가리지 않는 명세 @typedef {import("../core/contract").AnySpec} ComponentSpec */
/** @typedef {import("../core/contract").Ref} Ref */

/** @param {string} s */
export const pascal = s => s.replace(/(^|[-_:])([a-z])/g, (_, __, c) => c.toUpperCase());

export { sameValue };

/**
 * on<이름>Change 로 넘기는 값. 배열은 사본을 넘긴다: 타입이 고칠 수 있는 배열(string[])을 약속하므로
 * 앱이 받은 배열을 고쳐도(push·sort) 코어 상태가 바뀌지 않아야 한다
 * @param {unknown} value
 */
const handOut = value => (Array.isArray(value) ? value.slice() : value);

/**
 * 요소 없이 읽는 곳(React·Vue 가 그리는 중의 작성자 prop). 읽기 명세를 DOM 과 같은 뜻으로 푼다
 * @typedef {{ attr(name: string): unknown, prop(name: string): unknown, text(): string | undefined, elements(): number | undefined }} PropSource
 */

/**
 * 읽기 명세(ReadSpec)를 작성자 prop 에서 읽는다. readValue(DOM)와 같은 값을 낸다. 다른 부위·조상에서 읽는 명세는 모른다(기본값)
 * @param {import("../core/contract").ReadSpec} rs
 * @param {PropSource} src
 * @returns {unknown}
 */
export function readFromSource(rs, src) {
  if (rs.any) {
    /** @type {unknown} */
    let last;
    for (const r of rs.any) {
      last = readFromSource(r, src);
      if (last !== undefined && last !== null && last !== "" && last !== false) return last;
    }
    return rs.default !== undefined ? rs.default : last;
  }
  if (rs.part || rs.ancestor) return rs.default;
  /** @type {unknown} */
  let v;
  if (rs.text) v = src.text();
  else if (rs.elements) v = src.elements();
  else if (rs.prop) v = src.prop(rs.prop);
  else if (rs.attr) {
    const a = src.attr(rs.attr);
    const on = a !== undefined && a !== null && a !== false;
    if (rs.present) v = on;
    else if (rs.equals !== undefined) v = on && String(a) === rs.equals;
    else v = on ? String(a === true ? "" : a) : null;
  }
  if (rs.number && v != null) v = Number(v);
  if (v === undefined || v === null || (typeof v === "number" && Number.isNaN(v))) return rs.default;
  return v;
}

/**
 * 연결 층 하나(React, Vue …)가 공급자마다 하나씩 만든다. 프레임워크를 모른다.
 * @param {ComponentSpec} spec
 * @param {{
 *   idBase: string,
 *   props: Record<string, any>,
 *   decorate?: (args: any) => any,
 *   shared?: <T>(key: string, make: () => T) => T,
 *   changeProp?: (control: string) => string,
 * }} o  props 는 공급자가 받은 값(옵션·제어 값·on<사건>). 연결 층이 그릴 때마다 inst.props 를 바꿔 넣는다.
 *        shared 는 연결 층 하나가 나눠 주는 공유 저장소(MachineInit.shared, 서랍 쌓임).
 *        changeProp 은 제어 값이 바뀌었을 때 부를 prop 이름(React onOpenChange, Vue onUpdate:open)
 */
export function createInstance(spec, { idBase, props, decorate, shared, changeProp = k => `on${pascal(k)}Change` }) {
  const parts = spec.parts;
  /** @type {Map<string, Element>} */
  const els = new Map();
  /** @type {Map<string, Map<string, Element>>} */
  const many = new Map();
  /** @type {WeakMap<Element, string[]>} */
  const partOf = new WeakMap();

  const inst = {
    spec, idBase, decorate,
    props,
    els, many, partOf,
    /** @type {any} */ machine: null,
    /** @type {any} */ runner: null,
    dead: false,
    /** 기계를 붙이는 중(connect). 이때 낸 효과는 바로 실행하지 않는다 */
    connecting: false,
    /** @type {string[] | null} 앞서 붙을 때 낸 바깥 알림(emit)의 이름·내용. StrictMode 로 다시 붙을 때 같은 알림을 거른다 */
    connectEmits: null,
    dirty: false,
    scheduled: false,
    started: false,
    lastItems: new Map(),
    lastOptions: "",
    lastLabel: "",
    /** @type {Record<string, unknown>} 마지막으로 알린 제어 값 */
    reported: {},
    /** @type {Record<string, unknown>} 코어가 바로잡아 요청한 부모 값(같은 값을 다시 받으면 다시 요청하지 않는다) */
    fixed: {},
    /** @type {Record<string, boolean>} 코어에 「바깥이 제어한다」고 알린 값 */
    ctl: {},
    /** @type {any} 붙기 전 그림의 미리 보기 기계 */
    preview: null,
    /** 미리 보기 기계를 만든 항목의 서명 */
    previewSig: "",
    /** 붙기 전에 미리 보기로 그렸다(붙은 뒤 한 번 다시 그린다) */
    previewed: false,
    /** @type {() => void} idref 부위가 붙거나 떨어지면 부른다(연결 층이 뿌리를 다시 그린다) */
    relink: () => {},
    /** @type {Map<string, Map<string, { rank: number, force: () => void }>>} 만들어 넣는 부위의 자리 후보 */
    claims: new Map(),
    lastLinks: "",
    /** @type {(() => void) | null} 폼 reset 지켜보기를 뗀다 */
    offReset: null,
    /** @type {any[]} 뿌리가 붙기를 기다리는 효과 */
    waiting: [],
    committed: /** @type {unknown} */ (undefined),
    /** 효과를 실행하는 중인가(emit 듣개 안에서 API 를 부르면 그 효과도 그 자리에서 실행한다) */
    effecting: false,
    /** @type {Set<string>} 지금 on<사건> prop 을 잇고 있는 사건 이름(겹쳐 실행할 때 두 번 잇지 않는다) */
    listening: new Set(),
    /** @type {(cb: () => void) => () => void} */ sub: () => () => {},
    /** @type {() => unknown} */ snap: () => undefined
  };

  const rootEl = () => els.get("root") || null;

  /** idref 로 찾는 부위와 뿌리의 참조 속성: [부위, 속성](대화상자 title → aria-labelledby, 메뉴 content → aria-controls) */
  const IDREFS = Object.entries(parts).flatMap(([p, ps]) => (ps.find || []).filter(f => /** @type {{ idref?: string }} */ (f).idref).map(f => [p, /** @type {string} */ (/** @type {{ idref?: string }} */ (f).idref)]));
  /** 부위마다 코어가 읽는 속성 이름(항목의 read, 그 부위를 가리키는 옵션). 작성자가 주면 그것이 원천이다 */
  const INPUTS = (() => {
    /** @type {Record<string, Set<string>>} */
    const out = {};
    const add = (/** @type {string} */ part, /** @type {string} */ name) => { (out[part] = out[part] || new Set()).add(name); };
    /** @param {(import("../core/contract").ReadSpec & { part?: string }) | undefined} rs @param {string} part */
    const walk = (rs, part) => {
      // initial: 처음 마크업에서만 읽는 값(고름·펼침의 처음 상태). 그 뒤는 코어가 원천이라 작성자 prop 이 덮지 않는다
      if (!rs || rs.initial) return;
      const at = rs.part || part;
      if (rs.attr) add(at, rs.attr);
      if (rs.prop) add(at, rs.prop);
      (rs.any || []).forEach(r => walk(r, at));
    };
    Object.entries(parts).forEach(([p, ps]) => Object.values(ps.read || {}).forEach(rs => walk({ ...rs, part: p }, p)));
    Object.values(spec.options || {}).forEach(rs => walk(rs, "root"));
    return out;
  })();

  /** 뿌리에서 읽는 옵션 속성(명세 options 의 attr). 앱이 이 속성을 직접 바꾸면(panel.hidden = true) 다시 읽는다. 바닐라 연결 층의 MutationObserver 와 같은 몫 */
  const ROOT_ATTRS = (() => {
    /** @type {Set<string>} */
    const out = new Set();
    const walk = (/** @type {any} */ rs) => { if (!rs || rs.part) return; if (rs.attr) out.add(rs.attr); (rs.any || []).forEach(walk); };
    Object.values(spec.options || {}).forEach(walk);
    return [...out];
  })();
  /** @type {{ el: Element | null, mo: MutationObserver | null }} */
  const rootWatch = { el: null, mo: null };
  /** 뿌리가 바뀌었으면 옵션 속성 감시를 옮긴다. 속성이 바뀌면 다시 읽기(sync)를 건다 */
  function watchRoot() {
    const el = rootEl();
    if (el === rootWatch.el) return;
    if (rootWatch.mo) rootWatch.mo.disconnect();
    rootWatch.el = el;
    rootWatch.mo = null;
    const win = el && el.ownerDocument.defaultView;
    if (!el || !ROOT_ATTRS.length || !win || !win.MutationObserver) return;
    rootWatch.mo = new win.MutationObserver(() => /** @type {{ markDirty(): void }} */ (/** @type {unknown} */ (inst)).markDirty());
    rootWatch.mo.observe(el, { attributes: true, attributeFilter: ROOT_ATTRS });
  }

  /** 모음에서 한 항목만 갖는 읽기 속성(ReadSpec.exclusive): 부위 → 속성 이름 */
  const EXCLUSIVE = (() => {
    /** @type {Record<string, Set<string>>} */
    const out = {};
    Object.entries(parts).forEach(([p, ps]) => Object.values(ps.read || {}).forEach(rs => {
      if (rs.exclusive && rs.attr) (out[p] = out[p] || new Set()).add(rs.attr);
    }));
    return out;
  })();
  /** 작성자가 한 항목에라도 준 exclusive 속성: 부위 → 속성 이름. 한 번 맡으면 그 모음은 작성자가 맡는다 */
  /** @type {Map<string, Set<string>>} */
  const authored = new Map();

  /** 다른 모음 부위가 가리키는 id 로 찾는 모음 부위(목차의 절 ← 링크의 href): 부위 → 찾기 */
  /** @type {Record<string, { idref: string, from: string }>} */
  const DERIVED = {};
  Object.entries(parts).forEach(([p, ps]) => {
    if (!ps.many) return;
    for (const x of ps.find || []) {
      if ("idref" in x && x.from && parts[x.from] && parts[x.from].many) { DERIVED[p] = { idref: x.idref, from: x.from }; return; }
    }
  });
  /**
   * 그리지 않은(등록되지 않은) idref 모음 부위는 문서에서 찾는다(바닐라와 같은 규칙). 열쇠는 가리키는 항목의 열쇠
   * @param {string} part
   * @returns {Map<string, Element>}
   */
  function itemsOf(part) {
    const reg = many.get(part);
    if ((reg && reg.size) || !DERIVED[part]) return reg || new Map();
    const { idref, from } = DERIVED[part];
    /** @type {Map<string, Element>} */
    const out = new Map();
    for (const [k, el] of many.get(from) || []) {
      let v = (el.getAttribute(idref) || "").trim();
      if (idref === "href") {
        if (v.charAt(0) !== "#") continue;
        try { v = decodeURIComponent(v.slice(1)); } catch (e) { continue; }
      } else v = v.split(/\s+/)[0] || "";
      const t = v ? el.ownerDocument.getElementById(v) : null;
      if (t && ![...out.values()].includes(t)) out.set(k, t);
    }
    return out;
  }

  /** 모음 부위의 요소: 문서 순서대로(등록 순서가 아니다. 나중에 끼어든 항목도 제자리에 선다) */
  /** @param {string} part */
  function manyEls(part) {
    const list = [...itemsOf(part).values()];
    return list.sort((a, b) => (a === b ? 0 : a.compareDocumentPosition(b) & 4 ? -1 : 1));
  }
  /** @param {string} part @param {Element} el */
  function keyOfEl(part, el) {
    for (const [k, v] of itemsOf(part)) if (v === el) return k;
    return undefined;
  }

  /** @param {Ref} r */
  function resolve(r) {
    const ps = parts[r.$part];
    if (ps && ps.many) {
      if (r.key === undefined) return manyEls(r.$part);
      return itemsOf(r.$part).get(r.key) || null;
    }
    let el = els.get(r.$part) || null;
    // 그리지 않은 부위가 찾기 목록에 「뿌리 자신」을 두면 뿌리로 본다(상자가 없는 대화상자는 뿌리가 상자)
    if (!el && ps && (ps.find || []).some(f => "self" in f)) el = rootEl();
    // 그리지 않은 부위가 뿌리의 속성으로 가리키는 요소(목차의 data-scroll-target 상자)는 문서에서 찾는다(바닐라와 같은 규칙)
    if (!el && ps) {
      let attr = "";
      for (const x of ps.find || []) if ("idref" in x && !x.from) { attr = x.idref; break; }
      const root = rootEl();
      const id = attr && root ? (root.getAttribute(attr) || "").trim().split(/\s+/)[0] : "";
      if (id && root) el = root.ownerDocument.getElementById(id);
    }
    if (r.key === undefined) return el;
    const host = el || rootEl();
    // [ 로 시작하는 열쇠는 그 부위 안에서 찾는 속성 선택자다(달력의 초점 받을 날처럼 id 를 달지 않는 VNode 요소). 계약 변경(0.2 7단계 input)
    if (host && r.key.startsWith("[")) return host.querySelector(r.key);
    return host ? host.ownerDocument.getElementById(r.key) : null;
  }

  /** 옵션: 공급자 prop 이 먼저, 없으면 문서에서 명세의 읽기로(바닐라와 같은 규칙) */
  /** @param {boolean} fromDom */
  function readOptions(fromDom) {
    /** @type {Record<string, unknown>} */
    const out = {};
    Object.entries(spec.options || {}).forEach(([k, rs]) => {
      // 제어 값과 이름이 같은 옵션(Dialog 의 open)은 prop 이 아니라 문서(브라우저의 실제 열림)에서만 읽는다. prop 은 제어 값이다
      // 사실 옵션(fact: 창의 hidden)은 prop 이 처음 값만 정한다. 붙은 뒤로는 문서가 원천이다(앱이 속성을 직접 바꿔도 따른다)
      const fact = !!(/** @type {any} */ (rs).fact) && fromDom && inst.started;
      // 안쪽 값(internal: Chart 의 count)은 prop 이 아니다. 문서에서만 읽는다
      const internal = !!(/** @type {any} */ (rs).internal);
      if (!(spec.controls && k in spec.controls) && !fact && !internal && inst.props[k] !== undefined) { out[k] = inst.props[k]; return; }
      out[k] = fromDom && rootEl()
        ? readValue(rs, rootEl(), p => { const r = parts[p] && parts[p].many ? manyEls(p)[0] || null : resolve({ $part: p }); return Array.isArray(r) ? r[0] || null : r; }, BASELINE)
        : hintedOption(rs);
    });
    return out;
  }

  /**
   * 모음 부위의 항목 하나를 읽는다
   * @param {string} part
   * @param {Element} el
   */
  function readItem(part, el) {
    const ps = parts[part];
    /** @type {Record<string, unknown>} */
    const item = { key: keyOfEl(part, el) };
    Object.entries(ps.read || {}).forEach(([field, rs]) => { item[field] = readValue(rs, el, () => el, BASELINE); });
    return item;
  }

  /** @param {string} part */
  function readItems(part) {
    return manyEls(part).map(el => readItem(part, el));
  }

  /** live 모음 부위를 이 사건에서 다시 읽는다(전부 또는 대상과 그 묶음만, dom/live.js) */
  /**
   * @param {string} part
   * @param {string} type
   * @param {Node | null} target
   */
  function readLive(part, type, target) {
    const ps = parts[part];
    return liveItems(ps, type, manyEls(part), target, el => readItem(part, el),
      (el, field) => readValue(/** @type {any} */ (ps.read)[field], el, () => el, BASELINE));
  }

  function ids() {
    /** @type {Record<string, string>} */
    const out = {};
    Object.keys(parts).forEach(p => { out[p] = `${idBase}-${p}`; });
    return { ...out, ...(inst.props.ids || {}) };
  }

  function makeMachine() {
    const options = readOptions(false);
    inst.lastOptions = JSON.stringify(options);
    inst.lastItems = new Map();
    inst.lastLabel = inst.props["aria-label"] || "";
    // 처음 항목: 공급자 prop defaultItems({ 부위: 항목[] }). 코어가 목록을 그리는 부위(Upload 의 처음 행)는 작성자 마크업이 그려지지 않아
    // 문서에서 읽을 수 없으므로 바닐라가 마크업에서 읽던 처음 항목을 prop 으로 준다. 계약 변경(0.2 7단계 input)
    const first = inst.props.defaultItems && typeof inst.props.defaultItems === "object" ? inst.props.defaultItems : {};
    inst.machine = spec.create({ name: spec.name, options, ids: ids(), items: first, label: inst.lastLabel, idBase, shared });
    // 제어 값·기본값(default<이름>)은 붙은 뒤 첫 맞추기(syncControls)에서 항목을 읽은 다음에 넣는다(항목 기준 값이 버려지지 않게).
    // 붙기 전 그림(서버 그리기·첫 그림)은 작성자 prop 으로 읽은 항목과 그 값으로 만든 미리 보기(view)로 그린다
    inst.preview = null;
    inst.previewSig = "";
    inst.previewed = false;
    inst.runner = null;
    inst.reported = {};
    inst.fixed = {};
    inst.ctl = {};
    inst.waiting = [];
    Object.entries(spec.controls || {}).forEach(([k, c]) => { inst.reported[k] = c.get(inst.machine.getState()); });
    inst.started = false;
    inst.dead = false;
    // 기계가 바뀌면 구독 함수도 새로 만든다(useSyncExternalStore 가 다시 구독하게)
    const m = inst.machine;
    inst.sub = cb => m.subscribe(() => {
      cb();
      // 상태는 그대로고 효과만 쌓였으면 다시 그려지지 않는다. 그 효과는 지금 실행한다.
      // 계약 변경(0.2 7단계 DataTable): 효과를 실행하는 중에(emit 듣개 안에서 API 를 불러) 상태가 바뀌면 사건 알림(emit)만 그 자리에서 낸다.
      // 바닐라 연결 층과 같은 차례다(듣개가 돌아오기 전에 결과 사건이 나간다). DOM 을 읽고 쓰는 나머지 효과는 다음 그리기 뒤에 실행한다
      // (새 상태가 DOM 에 적히기 전에 재면 틀린다. 예: Composer 가 보낸 뒤 칸 높이를 다시 재는 효과)
      if (m.getState() === inst.committed) flush();
      else if (inst.effecting) flush(true);
    });
    inst.snap = () => m.getState();
  }

  function runner() {
    if (!inst.runner) inst.runner = createEffectRunner({ resolve, send: e => inst.machine.send(e), baseline: BASELINE });
    return inst.runner;
  }

  /** 요청 전달과 효과 실행. emit 의 cherrie-<이름>:<사건> 은 공급자의 on<사건> prop 으로도 부른다(이름에서 기계적으로) */
  function flush(emitsOnly = false) {
    // 붙는 중(connect)에 낸 효과는 connect 가 모아 다음 맞추기로 넘긴다
    if (inst.dead || inst.connecting || typeof document === "undefined") return;
    // 바깥이 제어하는 값을 사용자가 바꾸려 했다: 부모에게 요청만 한다. 부모가 prop 을 바꾸면 syncControls 가 그 값으로 바꾼다
    inst.machine.takeRequests().forEach((/** @type {{ name: string, value: unknown }} */ r) => {
      const onChange = inst.props[changeProp(r.name)];
      if (typeof onChange === "function") onChange(handOut(r.value));
    });
    // 뿌리가 없으면(조건부·Suspense 뒤) 효과는 기다리게 두고 뿌리가 붙을 때(register → sync) 실행한다.
    // 다만 끝을 코어에 알리는 효과(then 이 있는 exit·timer)는 바로 실행한다. 요소가 없으면 곧바로 끝을 알린다(닫는 중에 뿌리가 사라져도 닫힘으로 끝난다)
    const all = inst.waiting.concat(inst.machine.takeEffects());
    inst.waiting = [];
    if (!all.length) return;
    if (!rootEl()) {
      inst.waiting = all.filter(f => !("then" in f));
      const now = all.filter(f => "then" in f);
      if (now.length) runner().run(now);
      return;
    }
    const fx = emitsOnly ? all.filter(f => f.type === "emit") : all;
    if (emitsOnly) inst.waiting = all.filter(f => f.type !== "emit");
    if (!fx.length) return;
    const prefix = `cherrie-${spec.name}:`;
    /** @type {Array<() => void>} */
    const offs = [];
    // 요소·사건 이름마다 듣개 하나. 같은 이름의 알림이 한 번에 둘 나가도(붙을 때 change + 제어 값 change) 처리기는 알림마다 한 번이다
    /** @type {Map<Element, Set<string>>} */
    const hooked = new Map();
    fx.forEach(f => {
      if (f.type !== "emit" || !f.name.startsWith(prefix) || inst.listening.has(f.name)) return;
      const handler = inst.props[`on${pascal(f.name.slice(prefix.length))}`];
      if (typeof handler !== "function") return;
      const t = resolve(f.target);
      const el = Array.isArray(t) ? t[0] : t;
      if (!el) return;
      const names = hooked.get(el) || new Set();
      if (names.has(f.name)) return;
      names.add(f.name);
      hooked.set(el, names);
      const fn = (/** @type {Event} */ e) => handler(/** @type {CustomEvent} */ (e).detail, e);
      el.addEventListener(f.name, fn);
      inst.listening.add(f.name);
      offs.push(() => { el.removeEventListener(f.name, fn); inst.listening.delete(f.name); });
    });
    const outer = inst.effecting;
    inst.effecting = true;
    try { runner().run(fx); } finally { inst.effecting = outer; offs.forEach(off => off()); }
    // 코어가 네이티브 폼 요소(select·input·textarea)의 값을 바꾼(set-prop) 뒤: 프레임워크가 제어하는 요소면 부모가 받아들이지 않은 값을
    // 사건 없이 되돌린다(React 의 제어 <select value>). 그때만 지난 읽기 기록을 비우고 다시 읽어 코어를 원본에 맞춘다.
    // 값이 그대로면 다시 읽지 않는다(코어에만 있는 항목, 예: Combobox 가 만든 항목을 지우지 않는다)
    /** @type {Array<[any, string, unknown]>} */
    const wrote = [];
    fx.forEach(f => {
      if (f.type !== "set-prop") return;
      const t = resolve(f.target);
      const el = Array.isArray(t) ? t[0] : t;
      if (el && /^(SELECT|INPUT|TEXTAREA)$/.test(el.tagName)) wrote.push([el, f.prop, f.value]);
    });
    if (wrote.length) queueMicrotask(() => {
      if (inst.dead || wrote.every(([el, prop, value]) => el[prop] === value)) return;
      inst.lastItems = new Map();
      inst.lastOptions = "";
      /** @type {{ markDirty(): void }} */ (/** @type {unknown} */ (inst)).markDirty();
    });
  }

  /** 그린 뒤: 항목·옵션·이름을 문서에서 다시 읽어 달라졌으면 코어에 알리고, 제어 값을 맞추고, 효과를 실행한다 */
  /** 문서에서 항목(many 부위)과 이름을 읽어 달라졌으면 코어에 알린다. 제어 값보다 먼저 한다(Combobox value 는 항목의 이름을 찾는다) */
  function readDoc() {
    const m = inst.machine;
    const root = rootEl();
    Object.entries(parts).forEach(([name, ps]) => {
      if (!ps.many) return;
      const items = readItems(name);
      const sig = JSON.stringify(items);
      if (sig === (inst.lastItems.get(name) ?? "[]")) return;
      inst.lastItems.set(name, sig);
      m.send({ type: "$items", part: name, items });
    });
    if (root && !inst.offReset) watchReset(root);
    const label = root ? labelOf(root) || "" : inst.lastLabel;
    if (label !== inst.lastLabel) { inst.lastLabel = label; m.send({ type: "$label", label }); }
  }

  function sync() {
    inst.dirty = false;
    if (inst.dead) return;
    const m = inst.machine;
    const root = rootEl();
    readDoc();
    // 제어 값은 뿌리가 없어도 맞춘다(열기 요청을 받은 부모가 그제야 뿌리를 그린다)
    syncControls();
    flush();
    const linkSig = IDREFS.map(([p]) => { const el = els.get(p); return el ? el.id : ""; }).join("|");
    if (linkSig !== inst.lastLinks) { inst.lastLinks = linkSig; inst.relink(); }
    watchRoot();
    if (!root) return;
    // 이번 맞추기에서 상태가 바뀌었으면(제어 값·기본값을 맞췄다) 문서는 아직 옛 상태로 그려져 있다. 코어가 쓰는 값(범위 칸의 value)을
    // 옛 문서에서 읽으면 방금 맞춘 값을 되돌리므로, 옵션은 새 상태를 그린 다음 맞추기에서 읽는다. 계약 변경(0.2 7단계 input)
    if (inst.committed !== undefined && m.getState() !== inst.committed) return;
    // 옵션은 효과를 다 실행한 뒤에 읽는다. 브라우저 상태가 원천인 옵션(<dialog> 의 open)은 효과(showModal·close)가 바꾸므로,
    // 효과 전에 읽으면 닫는 중의 옛 열림을 「앱이 다시 열었다」로 잘못 읽는다. 여기서 낸 효과는 상태가 바뀌어 다시 그릴 때 실행된다
    const options = readOptions(true);
    const osig = JSON.stringify(options);
    if (osig !== inst.lastOptions) { inst.lastOptions = osig; m.send({ type: "$options", options }); }
  }

  /** 폼 reset 은 속성이 아니라 값(selected·checked·value)을 되돌린다. 뿌리를 품은 폼이 되돌린 뒤(다음 틱) 다시 읽는다 */
  /** @param {Element} root */
  function watchReset(root) {
    const doc = root.ownerDocument;
    const fn = (/** @type {Event} */ e) => {
      const r = rootEl(), form = /** @type {Node | null} */ (e.target);
      if (r && form && form.contains && form.contains(r)) setTimeout(() => {
        if (inst.dead) return;
        // 지난 읽기 기록은 코어가 고른 뒤로 낡았을 수 있다(되돌린 값이 처음 읽은 값과 같다). 비우고 다시 읽는다
        inst.lastItems = new Map();
        inst.lastOptions = "";
        /** @type {{ markDirty(): void }} */ (/** @type {unknown} */ (inst)).markDirty();
      }, 0);
    };
    doc.addEventListener("reset", fn, true);
    inst.offReset = () => doc.removeEventListener("reset", fn, true);
  }

  /**
   * 제어 값 맞추기. 값은 코어의 normalize 를 거쳐 sameValue 로 견준다(Combobox value 의 null 은 "", 숫자 1 은 "1".
   * 배열 값(TagInput)은 칸마다 견주므로 부모가 그릴 때마다 새 배열을 줘도 같은 값이다).
   * - 비제어(prop 없음): 코어가 바꾼 값을 on<이름>Change 로 알린다.
   * - 제어: 코어에 $controlled 로 알려 두면 사용자 조작은 요청(flush 가 전한다)만 되고 상태가 바뀌지 않는다.
   *   부모가 prop 을 바꾸면 $control 로 보낸다. 그렇게 바뀐 값은 알리지 않는다(되울림 없음).
   *   다만 코어가 받은 값을 바로잡았으면(범위 밖, step 어긋남, 시작 > 끝) 바로잡은 값을 한 번 요청한다. 부모가 거부해 같은 prop 을
   *   다시 주면 다시 요청하지 않고 바로잡은 상태로 머문다(무한 갱신 없음). 계약 변경(0.2 7단계 input)
   *   브라우저가 이미 바꾼 값(사실: 대화상자의 native-close, 메뉴 popover 의 toggle)은 알리고, 부모가 받아들이지 않으면 부모 값으로 되돌린다.
   */
  function syncControls() {
    const m = inst.machine;
    Object.entries(spec.controls || {}).forEach(([k, c]) => {
      const norm = (/** @type {unknown} */ v) => (c.normalize ? c.normalize(v) : v);
      const isCtl = inst.props[k] !== undefined;
      if (inst.ctl[k] !== isCtl) { inst.ctl[k] = isCtl; m.send({ type: "$controlled", name: k, on: isCtl }); }
      const cur = c.get(m.getState());
      const onChange = inst.props[changeProp(k)];
      /** 부모가 준 값 want 를 코어에 보낸다. 코어가 바로잡았으면 그 값을 한 번 요청한다(같은 want 에는 다시 하지 않는다) */
      const give = (/** @type {unknown} */ want) => {
        m.send({ type: "$control", name: k, value: want });
        const now = c.get(m.getState());
        inst.reported[k] = now;
        if (sameValue(now, norm(want))) { delete inst.fixed[k]; return; }
        if (!isCtl || (k in inst.fixed && sameValue(inst.fixed[k], want))) return;
        inst.fixed[k] = want;
        if (typeof onChange === "function") onChange(handOut(now));
      };
      if (!inst.started) {
        // 처음 붙을 때: 제어 값이나 기본값(default<이름>)이 지금과 다르면 맞춘다. 알리지 않는다(제어 값을 코어가 바로잡은 때만 요청)
        const first = isCtl ? inst.props[k] : inst.props[`default${pascal(k)}`];
        if (first !== undefined && !sameValue(norm(first), cur)) give(first);
        else inst.reported[k] = cur;
        return;
      }
      if (!isCtl) {
        if (!sameValue(cur, inst.reported[k])) {
          inst.reported[k] = cur;
          if (typeof onChange === "function") onChange(handOut(cur));
        }
        return;
      }
      const want = inst.props[k];
      if (sameValue(cur, norm(want))) { inst.reported[k] = cur; return; }
      // 부모가 거부해 같은 값을 다시 준다: 코어가 바로잡은 상태 그대로 둔다
      if (k in inst.fixed && sameValue(inst.fixed[k], want) && sameValue(cur, inst.reported[k])) return;
      if (!sameValue(cur, inst.reported[k])) {
        // 브라우저가 이미 바꿨다. 알리고, 부모가 받아들이지 않으면(prop 이 그대로면) 다음 마이크로태스크에 부모 값으로 되돌린다
        inst.reported[k] = cur;
        if (typeof onChange === "function") onChange(handOut(cur));
        queueMicrotask(() => {
          if (inst.dead || inst.machine !== m) return;
          const w = inst.props[k];
          if (w !== undefined && !sameValue(norm(w), c.get(m.getState()))) m.send({ type: "$control", name: k, value: w });
        });
        return;
      }
      // 부모가 값을 바꿨다(요청을 승인했거나 스스로 정했다). 닫히는 중처럼 지금 받을 수 없으면 코어가 무시하고, 다음 맞추기에서 다시 보낸다
      give(want);
    });
    if (!inst.started) {
      inst.started = true;
      // 붙기 전 그림은 미리 보기 기계로 그렸다. 처리기도 그 기계 것이라, 진짜 기계로 한 번 다시 그린다
      if (inst.previewed) { inst.previewed = false; inst.relink(); }
    }
  }

  /** 붙기 전(서버 그리기·첫 그림)에 그리는 동안 작성자 prop 에서 읽은 모음 항목: 부위 → 열쇠 → 항목 */
  /** @type {Map<string, Map<string, Record<string, unknown>>>} */
  const hints = new Map();
  /** 옵션이 값을 읽는 하나뿐인 부위들 */
  const OPTION_PARTS = new Set(Object.values(spec.options || {}).flatMap(rs => [rs, ...(rs.any || [])]).map(rs => rs.part).filter(p => typeof p === "string"));
  /** 붙기 전에 그린 하나뿐인 부위의 읽는 곳(작성자 prop) @type {Map<string, PropSource>} */
  const partHints = new Map();
  /**
   * 붙기 전의 옵션 값: 다른 부위에서 읽는 명세는 그 부위를 그릴 때 적어 둔 작성자 prop 에서 읽는다(DOM 을 읽은 뒤와 같은 값). 아직 그리지 않았으면 기본값
   * @param {import("../core/contract").ReadSpec} rs
   * @returns {unknown}
   */
  function hintedOption(rs) {
    if (inst.started) return rs.default;
    /** @param {import("../core/contract").ReadSpec} r */
    const local = r => {
      const src = typeof r.part === "string" && !r.ancestor ? partHints.get(r.part) : undefined;
      if (!src) return r.part || r.ancestor ? r.default : undefined;
      const { part: _part, ...own } = r;
      return readFromSource(own, src);
    };
    if (!rs.any) { const v = local(rs); return v === undefined ? rs.default : v; }
    /** @type {unknown} */
    let last;
    for (const r of rs.any) {
      last = local(r);
      if (last !== undefined && last !== null && last !== "" && last !== false) return last;
    }
    return rs.default !== undefined ? rs.default : last;
  }
  /**
   * 그리는 중의 모음 부위 항목을 작성자 prop 으로 읽어 둔다(붙기 전만). 붙은 뒤의 열쇠와 같은 열쇠(React useId)를 쓴다
   * @param {string} part @param {string} key @param {PropSource} src
   */
  function hint(part, key, src) {
    if (inst.started) return;
    const ps = parts[part];
    if (!ps) return;
    // 하나뿐인 부위: 옵션이 이 부위에서 읽는 값(Select 의 원본 select 의 disabled·value)을 붙기 전에도 알게 읽는 곳을 적어 둔다
    if (!ps.many) { if (OPTION_PARTS.has(part)) partHints.set(part, src); return; }
    const byKey = hints.get(part) || new Map();
    const item = hintItem(ps, key, src);
    const changed = !byKey.has(key) || JSON.stringify(byKey.get(key)) !== JSON.stringify(item);
    byKey.set(key, item);
    // 미리 훑은 항목이 더 많은 동안은 그쪽을 쓰므로(view) 그린 항목이 하나 늘어도 미리 보기는 그대로다
    if (changed && byKey.size >= (scanned.get(part) || []).length) hintRev++;
    hints.set(part, byKey);
  }
  /**
   * 읽는 곳 하나를 모음 부위의 항목으로
   * @param {import("../core/contract").PartSpec} ps @param {string} key @param {PropSource} src
   * @returns {Record<string, unknown>}
   */
  function hintItem(ps, key, src) {
    return { key, ...Object.fromEntries(Object.entries(ps.read || {}).map(([field, rs]) => [field, readFromSource(rs, src)])) };
  }
  /** 붙기 전에 공급자의 자식에서 미리 훑은 모음 부위 항목(명세의 ahead 부위만): 부위 → 항목 @type {Map<string, Record<string, unknown>[]>} */
  let scanned = new Map();
  /** 미리 훑은 항목의 서명(바뀌었는지 견준다) */
  let scannedSig = "";
  /** 읽어 둔 항목이 바뀔 때마다 오른다. 미리 보기 기계를 다시 만들지 정한다(항목 전부를 부위마다 글자로 바꿔 견주지 않는다) */
  let hintRev = 0;
  /**
   * 공급자를 그릴 때 그 자식에서 미리 훑은 항목을 적어 둔다(붙기 전만). 항목보다 먼저 그려지는 부위가 첫 그림부터 항목을 안다.
   * 그리는 중에 읽은 항목(hint)이 이 수만큼 모이면 그쪽을 쓴다(값은 같다)
   * @param {Record<string, PropSource[]>} found
   */
  function scan(found) {
    if (inst.started) return;
    scanned = new Map(Object.entries(found)
      .filter(([part]) => parts[part] && parts[part].many && parts[part].ahead)
      .map(([part, list]) => [part, list.map((src, i) => hintItem(parts[part], `ahead:${i}`, src))]));
    const sig = JSON.stringify([...scanned]);
    if (sig !== scannedSig) { scannedSig = sig; hintRev++; }
  }
  /**
   * 그릴 때 속성을 물을 기계. 붙은 뒤는 진짜 기계, 붙기 전은 읽어 둔 항목과 제어 값·기본값으로 만든 미리 보기 기계
   * (효과를 실행하지 않고 버린다). 서버 그리기·수화·첫 그림이 붙은 뒤의 첫 상태와 같다
   */
  function view() {
    if (inst.started || inst.dead) return inst.machine;
    const options = readOptions(false);
    const sig = `${hintRev}:${JSON.stringify(options)}`;
    if (!inst.preview || sig !== inst.previewSig) {
      /** @type {Record<string, Record<string, unknown>[]>} */
      const items = {};
      hints.forEach((byKey, part) => { items[part] = [...byKey.values()]; });
      scanned.forEach((list, part) => { if ((items[part] || []).length < list.length) items[part] = list; });
      // 붙은 뒤의 차례와 같게: 항목 없이 만들고, 제어 값·기본값을 대기 값으로 넣고, 그다음 항목을 준다.
      // 서버 그리기는 앞 항목부터 하나씩 그리므로 뒤 항목을 가리키는 값은 그 항목이 들어올 때까지 아무 항목에도 표시하지 않는다
      const pm = spec.create({ name: spec.name, options, ids: ids(), items: {}, label: inst.lastLabel, idBase, shared });
      Object.entries(spec.controls || {}).forEach(([k, c]) => {
        const first = inst.props[k] !== undefined ? inst.props[k] : inst.props[`default${pascal(k)}`];
        const norm = /** @param {unknown} v */ v => (c.normalize ? c.normalize(v) : v);
        if (first !== undefined && !sameValue(norm(first), c.get(pm.getState()))) pm.send({ type: "$control", name: k, value: first });
      });
      Object.entries(items).forEach(([part, list]) => pm.send({ type: "$items", part, items: list }));
      pm.takeEffects();
      pm.takeRequests();
      inst.preview = pm;
      inst.previewSig = sig;
    }
    inst.previewed = true;
    return inst.preview;
  }

  /**
   * 부위 묶음보다 약한 연결 속성: idref 로 찾는 부위(제목)에 id 가 없으면 지어 주고, 뿌리에 그 id 를 가리키는 속성(aria-labelledby)을 단다.
   * 작성자가 같은 속성을 주면 작성자 것이 이긴다(연결 층이 이것을 작성자 prop 보다 먼저 펼친다)
   * @param {string[]} names
   */
  function links(names) {
    /** @type {Record<string, string>} */
    const out = {};
    names.forEach(n => {
      if (IDREFS.some(([p]) => p === n)) out.id = ids()[n];
      if (n === "root") IDREFS.forEach(([p, attr]) => { const el = els.get(p); if (el && el.id) out[attr] = el.id; });
    });
    return out;
  }

  /**
   * 작성자가 준 입력 속성을 적는다. exclusive 속성을 처음 맡았으면 true(이미 그린 다른 항목을 다시 그려야 한다)
   * @param {string} part @param {string} attr
   */
  function noteAuthored(part, attr) {
    if (!(EXCLUSIVE[part] && EXCLUSIVE[part].has(attr))) return false;
    const set = authored.get(part) || new Set();
    if (set.has(attr)) return false;
    authored.set(part, set.add(attr));
    return true;
  }
  /**
   * 이 모음의 이 속성을 작성자가 맡았나(exclusive 속성만)
   * @param {string} part @param {string} attr
   */
  function isAuthored(part, attr) {
    const set = authored.get(part);
    return !!set && set.has(attr);
  }

  /** 이 부위들에서 코어가 읽는 속성 이름(DOM 이름). 작성자가 주면 코어 묶음보다 앞선다 */
  /** @param {string[]} names */
  function inputs(names) {
    /** @type {Set<string>} */
    const out = new Set();
    names.forEach(n => (INPUTS[n] || new Set()).forEach(a => out.add(a)));
    return out;
  }

  /**
   * 만들어 넣는 부위의 자리 후보(대응표 나무의 부위와 순위)를 적는다. 순위가 가장 앞선(작은) 후보 하나만 그린다.
   * 후보가 바뀌면 그 부위의 후보를 모두 다시 그린다. 돌려준 함수로 뺀다
   * @param {string} part @param {string} id @param {number} rank @param {() => void} force
   */
  function claim(part, id, rank, force) {
    if (!inst.claims.has(part)) inst.claims.set(part, new Map());
    const list = /** @type {Map<string, { rank: number, force: () => void }>} */ (inst.claims.get(part));
    const ping = () => [...list.values()].forEach(c => c.force());
    list.set(id, { rank, force });
    ping();
    return () => { list.delete(id); ping(); };
  }
  /** @param {string} part */
  function bestClaim(part) {
    const list = inst.claims.get(part);
    if (!list || !list.size) return undefined;
    return Math.min(...[...list.values()].map(c => c.rank));
  }

  /**
   * 한 요소가 맡는 부위들(names, 첫째가 주인)의 묶음을 하나로 합친다. 속성은 뒤의 부위가(undefined 가 아니면) 이기고,
   * 같은 이벤트의 처리기는 차례로 모두 부른다. 만들어 넣는 부위의 묶음이 null 이면(지금 없어야 하면) null.
   * @param {string[]} names
   * @param {string} key  모음 부위(many)일 때 이 요소의 항목 key
   */
  function partBundle(names, key) {
    const m = view();
    const main = parts[names[0]];
    const bundles = names.map(p => m.props(p, parts[p].many ? key : undefined));
    if (main.generate && bundles[0] === null) return null;
    /** @type {Record<string, any>} */
    const attrs = {};
    /** @type {Record<string, string | null>} */
    const style = {};
    /** @type {Record<string, Function[]>} */
    const lists = {};
    /** @type {import("../core/contract").EventName[]} */
    const capture = [];
    bundles.forEach(b => {
      if (!b) return;
      (b.capture || []).forEach((/** @type {import("../core/contract").EventName} */ n) => { if (!capture.includes(n)) capture.push(n); });
      // 한 요소를 맡은 여러 부위의 같은 속성: 나중 부위가 이기고, aria-invalid 는 한 쪽이라도 "true" 면 "true"(attr-merge.js)
      Object.entries(b.attrs || {}).forEach(([k, v]) => { if (v !== undefined) attrs[k] = stackAttr(k, attrs[k], v); });
      Object.assign(style, b.style || {});
      Object.entries(b.on || {}).forEach(([n, fn]) => { if (fn) (lists[n] = lists[n] || []).push(fn); });
    });
    /** @type {Record<string, (e: any, info: any) => void>} */
    const on = {};
    Object.entries(lists).forEach(([n, fns]) => {
      on[n] = (e, i) => {
        fns.forEach(fn => fn(e, i));
        // 칸 글자를 코어 상태로 맞춘다(dom/settle.js). React 는 제어 칸을 스스로 되돌리지만 Vue 는 상태가 그대로면 다시 그리지 않는다
        if (SETTLE_EVENTS.has(n)) {
          const now = partBundle(names, key);
          settleValue(e && (e.currentTarget || e.target), now ? now.attrs.value : undefined, e);
        }
      };
    });
    return capture.length ? { attrs, style, on, capture } : { attrs, style, on };
  }

  /** @type {MutationObserver | null} 세는 값(ReadSpec.count)을 읽는 모음 부위 요소의 안쪽 바뀜 지켜보기 */
  /** @type {MutationObserver | null} 안쪽 요소 수를 세는 모음 부위의 지켜보기 */
  let counted = null;
  /**
   * 안쪽 요소 수를 세어 읽는 모음 부위(FilterBar 묶음의 눌린 칩·고른 태그)는 작성자 화면 코드가 그 안을 바꾸면 다시 읽어야 한다.
   * React·Vue 는 작성자 상태를 나중에 그리므로 사건 처리기 안에서 읽으면 앞 값이다. 바뀜(속성·자식)을 지켜보다가 맞추기(sync)를 걸면
   * readDoc 이 다시 읽어 달라졌을 때만 $items 를 보낸다. 부품 이름이 아니라 읽기 명세(count)로 가른다. 계약 변경(0.2 7단계 FilterBar)
   * @param {import("../core/contract").PartSpec} ps
   * @param {Element} el
   */
  /** @type {(() => void) | null} 뿌리의 부탁 듣개 떼기. 뿌리 요소가 등록된 동안 단다(StrictMode 가 기계를 다시 만들어도 남는다. 처리기가 지금 기계에 보낸다) */
  let offRequests = null;

  /** @param {import("../core/contract").PartSpec} ps @param {Element} el */
  function watchCounted(ps, el) {
    if (!Object.values(ps.read || {}).some(rs => rs && rs.count)) return;
    const View = el.ownerDocument.defaultView;
    if (!View || typeof View.MutationObserver !== "function") return;
    if (!counted) counted = new View.MutationObserver(() => { if (!inst.dead) /** @type {{ markDirty(): void }} */ (/** @type {unknown} */ (inst)).markDirty(); });
    counted.observe(el, { subtree: true, childList: true, attributes: true });
  }

  Object.assign(inst, {
    resolve, sync, flush, makeMachine, partBundle, links, inputs, noteAuthored, isAuthored, claim, bestClaim, readItems, readLive, hint, scan, view,
    /** 부위 컴포넌트가 그려졌다: 이번 그리기가 끝난 뒤 한 번 맞춘다 */
    markDirty() {
      inst.dirty = true;
      if (inst.scheduled) return;
      inst.scheduled = true;
      queueMicrotask(() => { inst.scheduled = false; if (inst.dirty) sync(); });
    },
    /** @param {string} part @param {string} key @param {Element | null} el */
    register(part, key, el) {
      const ps = parts[part];
      if (ps && ps.many) {
        if (!many.has(part)) many.set(part, new Map());
        if (el) /** @type {Map<string, Element>} */ (many.get(part)).set(key, el); else /** @type {Map<string, Element>} */ (many.get(part)).delete(key);
        if (el) watchCounted(ps, el);
      } else {
        const before = els.get(part) || null;
        if (el) els.set(part, el); else els.delete(part);
        // 다른 부품이 효과 request 로 뿌리에 보낸 부탁(명세의 requests 에 든 사건만). 계약 변경(0.2 7단계 FilterBar 반대 검토)
        if (part === "root" && el !== before) {
          if (offRequests) offRequests();
          offRequests = el ? listenRequests(spec, el, e => { if (!inst.dead) inst.machine.send(e); }) : null;
        }
        // 제목처럼 뿌리가 id 로 가리키는 부위가 붙거나 떨어지면 맞추기(sync)에서 뿌리를 다시 그린다(lastLinks).
        // ref 가 그릴 때마다 null → 요소로 다시 불려도 끝 상태가 같으면 다시 그리지 않는다
        void before;
      }
      if (el) partOf.set(el, (partOf.get(el) || []).filter(p => p !== part).concat([part]));
      /** @type {{ markDirty(): void }} */ (/** @type {unknown} */ (inst)).markDirty();
    },
    /**
     * 기계를 붙인다. 붙을 때 코어가 낸 효과(처음 change 알림, 시계 시작 등)는 다음 맞추기(sync)에서 실행한다.
     * StrictMode 는 같은 공급자를 붙였다 떼었다 다시 붙인다. 다시 붙으면 새 기계가 붙을 때 효과를 또 내는데,
     * 바깥에 보내는 알림(emit)이 앞 기계가 붙을 때 낸 것과 이름·내용이 같으면 다시 보내지 않는다(앱의 on<사건> 이 두 번 불리지 않게).
     * 시계처럼 앞 기계와 함께 사라진 효과는 그대로 다시 실행한다. 부품마다 다르게 다루지 않는다(0.2 7단계 input)
     * @returns {() => void}
     */
    connect() {
      inst.connecting = true;
      let off;
      /** @type {import("../core/contract").Effect[]} */
      let seeded = [];
      try {
        // 제어 값·기본값을 붙기 전에 맞춘다. 붙을 때의 알림(TagInput 의 처음 change)이 그 값을 싣는다.
        // 맞추며 낸 알림 가운데 붙을 때 같은 이름으로 다시 나가는 것은 버린다(알림은 한 번). 계약 변경(0.2 7단계 input)
        readDoc();
        syncControls();
        seeded = inst.machine.takeEffects();
        off = inst.machine.connect();
      } finally { inst.connecting = false; }
      /** @type {import("../core/contract").Effect[]} */
      const fresh = inst.machine.takeEffects();
      const again = new Set(fresh.filter(f => f.type === "emit").map(f => f.name));
      const fx = seeded.filter(f => f.type !== "emit" || !again.has(f.name)).concat(fresh);
      const sig = (/** @type {any} */ f) => JSON.stringify([f.name, f.detail === undefined ? null : f.detail]);
      const seen = inst.connectEmits;
      inst.connectEmits = fx.filter(f => f.type === "emit").map(sig);
      inst.waiting = inst.waiting.concat(seen ? fx.filter(f => f.type !== "emit" || !seen.includes(sig(f))) : fx);
      /** @type {{ markDirty(): void }} */ (/** @type {unknown} */ (inst)).markDirty();
      return off;
    },
    /** @returns {Element | null} */
    root: rootEl,
    kill() {
      if (inst.dead) return;
      inst.dead = true;
      if (counted) counted.disconnect();
      if (rootWatch.mo) rootWatch.mo.disconnect();
      rootWatch.el = null; rootWatch.mo = null;
      if (inst.offReset) inst.offReset();
      if (inst.runner) inst.runner.destroy();
      inst.machine.destroy();
    }
  });
  makeMachine();
  // Object.assign 으로 더한 메서드도 돌려받는 타입(연결 층이 쓰는 Inst)에 보이게 한다
  // (여는 괄호를 return 과 같은 줄에 둔다. 여러 줄 주석이 return 바로 뒤에 오면 자동 세미콜론이 끼어 undefined 를 돌려준다)
  return (/** @type {typeof inst & {
   *   resolve: typeof resolve, sync: typeof sync, flush: typeof flush, makeMachine: typeof makeMachine, partBundle: typeof partBundle,
   *   links: typeof links, inputs: typeof inputs, noteAuthored: typeof noteAuthored, isAuthored: typeof isAuthored, claim: typeof claim,
   *   bestClaim: typeof bestClaim, readItems: typeof readItems, readLive: typeof readLive, hint: typeof hint, scan: typeof scan, view: typeof view,
   *   markDirty(): void, register(part: string, key: string, el: Element | null): void, connect(): () => void, root: typeof rootEl, kill(): void,
   * }} */ (inst));
}

/**
 * 요소를 보고 계산하는 사실. 부품 이름과 상관없이 모든 이벤트에 같은 방법으로 채운다
 * @param {ReturnType<typeof createInstance>} inst
 * @param {{ type: string, target: EventTarget | null, relatedTarget?: EventTarget | null, nativeEvent?: Event }} e 플랫폼 이벤트나 React 합성 이벤트
 * @param {Element} el 듣개를 단 요소
 */
export function infoOf(inst, e, el) {
  const target = /** @type {Element | null} */ (e.target);
  // React 의 합성 leave 사건은 문서 밖으로 나가면 relatedTarget 에 window 를 넣는다. 노드가 아니면 없는 것으로 본다
  const related = e.relatedTarget && typeof /** @type {Node} */ (e.relatedTarget).nodeType === "number" ? /** @type {Node} */ (e.relatedTarget) : null;
  /** @type {string[]} */
  const targetParts = [];
  /** @type {Record<string, string>} */
  const targetItems = {};
  for (let n = target; n && n.nodeType === 1; n = n.parentElement) {
    const ps = inst.partOf.get(n);
    // 모음 부위의 항목이면 가장 가까운 것의 열쇠
    (ps || []).forEach(p => {
      if (p in targetItems) return;
      for (const [k, v] of inst.many.get(p) || []) if (v === n) { targetItems[p] = k; break; }
    });
    if (ps) targetParts.push(...ps);
    else if (n.getAttribute("data-cherrie-part")) targetParts.push(/** @type {string} */ (n.getAttribute("data-cherrie-part")));
    if (n === el) break;
  }
  const root = inst.root();
  // 이벤트 처리 직전에 다시 읽는 모음 부위(PartSpec.live)와 대상이 든 항목의 열쇠. 계약 변경(0.2 7단계 input)
  /** @type {Record<string, any[]> | undefined} */
  let items;
  Object.entries(inst.spec.parts).forEach(([name, ps]) => { if (ps.many && ps.live) (items = items || /** @type {Record<string, any[]>} */ ({}))[name] = inst.readLive(name, e.type, target); });
  return {
    ...(items ? { items } : {}),
    self: target === el,
    // React 의 pointerenter·pointerleave 는 문서 밖에서 오면 relatedTarget 이 window 다(노드가 아님)
    relatedInside: !!related && !!root && typeof related.nodeType === "number" && root.contains(related),
    relatedNone: !related,
    targetParts,
    targetItems,
    value: target && "value" in target ? String(target.value) : undefined,
    ...eventFacts(e.nativeEvent || e, target),
    focusVisible: (() => { try { return !!target && target.nodeType === 1 && target.matches(":focus-visible"); } catch { return false; } })(),
    inField: inField(target, el),
    // 묻는 처리기만 문서를 뒤진다(포인터 움직임마다 찾지 않게)
    get popoverInside() { return popoverInside(el); },
    interactive: interactiveBetween(target, el)
  };
}

