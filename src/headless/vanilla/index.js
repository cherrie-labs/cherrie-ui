/* Cherrie 헤드리스 바닐라 연결 층.
   data-cherrie="<이름>" 이 달린 요소를 찾아 그 이름의 코어 명세를 붙인다. 하는 일은 셋뿐이다.
   1. 코어 상태를 구독해, 바뀔 때마다 부위마다 속성 묶음을 다시 적는다(만들어 넣는 부위는 만들고 뺀다).
   2. 표준 이벤트를 DOM 듣개로 단다(이름 바꾸기가 필요 없다 — 바닐라는 표준 이름 그대로다).
   3. 코어가 부위 이름으로 부르는 요소를 실제 요소로 바꿔 효과 실행기에 넘긴다.
   부품 이름으로 갈라지는 분기는 없다. 부품마다 다른 것은 모두 명세(자료)에서 온다. 지켜볼 속성 이름도 명세의 find·read 에서 모은다.
   start() 한 번이 공유 저장소(MachineInit.shared) 하나를 만든다. 서랍 쌓임처럼 부품끼리 나누는 기록은 그 안에 있다.
   root 를 주면 그 요소 안만 찾고 지켜본다(요소를 직접 그리는 연결 층이 코어 VNode 안의 중첩 부품을 붙일 때. dom/nested.js). */

import { findPart, readValue, watchedAttrs, finderAttrs, labelOf, finderKey, interactiveBetween } from "./find.js";
import { applyBundle, mergeBundles, restore, reconcile, clearChildren, createElement } from "./apply.js";
import { createEffectRunner, inField, popoverInside } from "../dom/effects.js";
import { eventFacts } from "../dom/facts.js";
import { liveItems, readsAll } from "../dom/live.js";
import { ownWrite } from "../dom/own-write.js";
import { isMoved } from "../dom/move.js";
import { listenRequests } from "../dom/request.js";

/** 타입 인자를 가리지 않는 명세 @typedef {import("../core/contract").AnySpec} ComponentSpec */
/** @typedef {import("../core/contract").Machine} Machine */
/** @typedef {import("../core/contract").Ref} Ref */
/** @typedef {import("../core/contract").EventInfo} EventInfo */

/** @typedef {import("./types.js").DecorateArgs} DecorateArgs */
/** @typedef {import("./types.js").Decorator} Decorator */

/**
 * @typedef {{
 *   spec: ComponentSpec,
 *   root: Element,
 *   machine: ReturnType<ComponentSpec["create"]>,
 *   els: Map<string, Element | Element[] | null>,
 *   generated: Map<string, Element>,
 *   filled: Set<Element>,
 *   partByEl: WeakMap<Element, string>,
 *   lastItems: Map<string, string>,
 *   lastOptions: string,
 *   each?: Map<string, Map<string, Element>>,
 *   flushing: boolean,
 *   effecting: boolean,
 *   deferred: any[],
 *   again: boolean,
 *   off: () => void,
 *   disconnect: () => void,
 *   offRequests: () => void,
 *   runner: ReturnType<typeof createEffectRunner>,
 * }} Instance
 */

/**
 * @param {ComponentSpec[]} specs
 * @param {import("./types.js").StartOptions} [opts]
 *   root: 이 요소 안만 찾고 지켜본다(없으면 문서 전체). shared: 바깥이 나눠 주는 공유 저장소(없으면 새로 만든다)
 * @returns {import("./types.js").Connection}
 */
export function start(specs, opts = {}) {
  const doc = opts.document || document;
  const byName = new Map(specs.map(s => [s.name, s]));
  /** @type {Map<Element, Map<string, Instance>>} */
  const mounted = new Map();
  const itemKeys = new WeakMap();
  /** @type {WeakSet<Element>} */
  const generatedEls = new WeakSet();
  let keySeq = 0;
  const decorate = opts.decorate || (() => {});
  // 이 연결 층의 공유 저장소. 코어가 키로 꺼낸다(예: 서랍 쌓임 "cherrie:drawer-stack")
  const store = new Map();
  const shared = opts.shared || ((key, make) => { if (!store.has(key)) store.set(key, make()); return store.get(key); });

  const keyOf = (/** @type {Element} */ el) => {
    let k = itemKeys.get(el);
    if (!k) { k = `k${++keySeq}`; itemKeys.set(el, k); }
    return k;
  };
  const single = (/** @type {Element | Element[] | null | undefined} */ v) => (Array.isArray(v) ? v[0] || null : v || null);

  /** 안쪽에 붙은 다른 부품이 같은 찾기로 가져가는 요소인가 @param {Instance} inst @returns {(el: Element, key: string) => boolean} */
  function claimer(inst) {
    return (el, key) => {
      for (let p = el.parentElement; p && p !== inst.root; p = p.parentElement) {
        const there = mounted.get(p);
        if (!there) continue;
        for (const other of there.values()) {
          if (Object.values(other.spec.parts).some(ps => (ps.find || []).some(f => finderKey(f) === key))) return true;
        }
      }
      return false;
    };
  }

  /** 모든 부위를 다시 찾는다. within 부위를 먼저 찾는다 @param {Instance} inst */
  function findAll(inst) {
    const claimed = claimer(inst);
    /** @type {Map<string, Element | Element[] | null>} */
    const done = new Map();
    /** @param {string} name @returns {Element | Element[] | null} */
    const locate = name => {
      if (done.has(name)) return /** @type {Element | Element[] | null} */ (done.get(name));
      const ps = inst.spec.parts[name];
      done.set(name, ps.many ? [] : null); // 서로 가리키는 within 을 끊는다
      const scope = ps.within ? single(locate(ps.within)) : null;
      let v = ps.within && !scope ? (ps.many ? [] : null) : findPart(inst.root, name, ps, scope, claimed, locate);
      if (!ps.many && !v) v = inst.generated.get(name) || null;
      // move 효과로 뿌리 밖(시트)에 옮겨 간 요소는 여전히 이 부위의 것이다. 계약 변경(0.2 7단계 FilterBar)
      if (ps.many && Array.isArray(v)) {
        const had = inst.els.get(name);
        const away = Array.isArray(had) ? had.filter(el => isMoved(el) && !/** @type {Element[]} */ (v).includes(el)) : [];
        if (away.length) v = /** @type {Element[]} */ (v).concat(away);
      }
      done.set(name, v);
      return v;
    };
    Object.keys(inst.spec.parts).forEach(locate);
    done.forEach((v, name) => {
      inst.els.set(name, v);
      (Array.isArray(v) ? v : v ? [v] : []).forEach(el => inst.partByEl.set(el, name));
    });
  }

  /**
   * 모음 부위의 항목 하나를 읽는다
   * @param {Instance} inst
   * @param {string} name
   * @param {Element} el
   */
  function readItem(inst, name, el) {
    const ps = inst.spec.parts[name];
    /** @type {import("../core/contract").ItemData} */
    const item = { key: keyOf(el) };
    Object.entries(ps.read || {}).forEach(([field, rs]) => { item[field] = readValue(rs, el, () => el); });
    return item;
  }

  /**
   * @param {Instance} inst
   * @param {string} name
   */
  function readItems(inst, name) {
    const list = /** @type {Element[]} */ (inst.els.get(name) || []);
    return list.map(el => readItem(inst, name, el));
  }

  /** @param {Instance} inst */
  function readOptions(inst) {
    /** @type {Record<string, unknown>} */
    const out = {};
    Object.entries(inst.spec.options || {}).forEach(([k, rs]) => {
      out[k] = readValue(rs, inst.root, p => single(inst.els.get(p)));
    });
    return out;
  }

  /** 대상이 키보드로 온 초점인가(:focus-visible 을 모르는 브라우저는 거짓) @param {Element | null} t */
  const focusVisible = t => { try { return !!t && t.nodeType === 1 && t.matches(":focus-visible"); } catch { return false; } };

  /** @param {Instance} inst @returns {(e: Event, el: Element) => EventInfo} */
  function infoFor(inst) {
    return (e, el) => {
      const target = /** @type {any} */ (e.target);
      const related = /** @type {any} */ (e).relatedTarget;
      const targetParts = [];
      /** @type {Record<string, string>} */
      const targetItems = {};
      for (let n = target; n && n.nodeType === 1; n = n.parentElement) {
        const p = inst.partByEl.get(n) || n.getAttribute("data-cherrie-part");
        if (p) targetParts.push(p);
        // 모음 부위의 항목이면 가장 가까운 것의 열쇠
        if (p && inst.spec.parts[p] && inst.spec.parts[p].many && !(p in targetItems)) targetItems[p] = keyOf(n);
        if (n === el) break;
      }
      // 이벤트 처리 직전에 다시 읽는 모음 부위(PartSpec.live)와 대상이 든 항목의 열쇠. 계약 변경(0.2 7단계 input)
      /** @type {Record<string, any[]> | undefined} */
      let items;
      // 전부 읽는 사건(live.full)이 아니면 대상이 든 항목과 그 묶음만 읽는다(dom/live.js)
      const live = Object.entries(inst.spec.parts).filter(([, ps]) => ps.many && ps.live);
      if (live.length) {
        const known = live.every(([name]) => /** @type {Element[]} */ (inst.els.get(name) || []).some(x => x === target || x.contains(target)));
        if (!known || live.some(([, ps]) => readsAll(ps, e.type))) findAll(inst);
        items = {};
        live.forEach(([name, ps]) => {
          const els = /** @type {Element[]} */ (inst.els.get(name) || []);
          /** @type {any} */ (items)[name] = liveItems(ps, e.type, els, target, x => readItem(inst, name, x),
            (x, field) => readValue(/** @type {any} */ (ps.read)[field], x, () => x));
        });
      }
      return {
        ...(items ? { items } : {}),
        self: target === el,
        relatedInside: !!related && inst.root.contains(related),
        relatedNone: !related,
        targetParts,
        targetItems,
        value: target && "value" in target ? String(target.value) : undefined,
        ...eventFacts(e, target),
        focusVisible: focusVisible(target),
        inField: inField(target, el),
        // 묻는 처리기만 문서를 뒤진다(포인터 움직임마다 찾지 않게)
        get popoverInside() { return popoverInside(el); },
        interactive: interactiveBetween(target, el)
      };
    };
  }

  /** 만들어 넣는 부위: 있어야 하면 만들어 자리에 넣고, 없어야 하면 뺀다 @param {Instance} inst @param {string} name */
  function placeGenerated(inst, name) {
    const ps = inst.spec.parts[name];
    const g = ps.generate;
    if (!g) return;
    const found = inst.els.get(name);
    const own = inst.generated.get(name);
    if (found && found !== own) return; // 작성자가 마크업에 둔 요소가 있다
    const b = inst.machine.props(name);
    if (!b) {
      if (own) { own.remove(); inst.generated.delete(name); inst.els.set(name, null); }
      return;
    }
    if (own && own.isConnected) return;
    // 자리: near 부위에서 up 단계 위. 그 부위가 없으면 fallback 의 자리를 차례로 본다
    let base = null, where = g.where;
    for (const at of [g, ...(g.fallback || [])]) {
      base = single(inst.els.get(at.near));
      for (let i = 0; base && i < (at.up || 0); i++) base = base.parentElement;
      if (base) { where = at.where; break; }
    }
    if (!base) return;
    const el = own || createElement(/** @type {Document} */ (base.ownerDocument), g.tag);
    // body: 기준 요소가 든 문서의 body 끝(뿌리의 CSS 를 물려받지 않는 시트). 계약 변경(0.2 7단계 FilterBar)
    if (where === "body") { const body = base.ownerDocument.body; if (!body) return; body.appendChild(el); }
    else if (where === "append") base.appendChild(el);
    else if (where === "prepend") base.insertBefore(el, base.firstChild);
    else if (where === "before") base.before(el);
    else base.after(el);
    if (!own) {
      inst.generated.set(name, el);
      generatedEls.add(el);
      decorate({ component: inst.spec.name, part: name, element: el });
    }
    inst.els.set(name, el);
    inst.partByEl.set(el, name);
  }

  /**
   * 모음 항목(generate.each 부위)마다 하나씩 만들어 넣는다. 자리는 그 항목(near 가 each 이면)이나 near 부위에서 closest·up 으로 찾는다.
   * props(부위, 항목 열쇠)가 null 이면 그 항목의 요소는 없어야 한다. 항목이 빠지면 뺀다. 계약 변경(0.2 7단계 input)
   * @param {Instance} inst
   * @param {string} name
   * @returns {Array<[string, Element]>}
   */
  function placeEach(inst, name) {
    const g = /** @type {any} */ (inst.spec.parts[name].generate);
    if (!inst.each) inst.each = new Map();
    if (!inst.each.has(name)) inst.each.set(name, new Map());
    const made = /** @type {Map<string, Element>} */ (inst.each.get(name));
    const items = /** @type {Element[]} */ (inst.els.get(g.each) || []);
    const keep = new Set();
    /** @type {Array<[string, Element]>} */
    const out = [];
    items.forEach(item => {
      const key = keyOf(item);
      let el = made.get(key);
      if (!inst.machine.props(name, key)) { if (el) { el.remove(); made.delete(key); } return; }
      keep.add(key);
      if (!el || !el.isConnected) {
        let base = null, where = g.where;
        for (const at of [g, ...(g.fallback || [])]) {
          base = at.near === g.each ? item : single(inst.els.get(at.near));
          if (base && at.closest) base = base.closest(at.closest);
          for (let i = 0; base && i < (at.up || 0); i++) base = base.parentElement;
          if (base) { where = at.where; break; }
        }
        if (!base) return;
        if (!el) {
          el = createElement(/** @type {Document} */ (base.ownerDocument), g.tag);
          made.set(key, el);
          generatedEls.add(el);
          inst.partByEl.set(el, name);
          decorate({ component: inst.spec.name, part: name, element: el });
        }
        if (where === "append") base.appendChild(el);
        else if (where === "prepend") base.insertBefore(el, base.firstChild);
        else if (where === "before") base.before(el);
        else base.after(el);
      }
      out.push([key, el]);
    });
    made.forEach((el, key) => { if (!keep.has(key)) { el.remove(); made.delete(key); } });
    return out;
  }

  /** @param {Instance} inst */
  function flush(inst) {
    // 효과를 실행하는 동안(emit 듣개 안에서 API 를 부른 경우) 보낸 사건은 그 자리에서 속성을 적고 사건 알림(emit)만 낸다.
    // 옛 스크립트처럼 듣개가 돌아오기 전에 그 결과 사건이 나간다. 나머지 효과(알림 칸·초점·타이머 등)는 바깥 차례의 효과가
    // 다 돈 뒤에 실행한다(바깥에 남은 옛 효과가 새 효과를 덮지 않게. 예: Combobox 질의 듣개 안에서 바로 답하면 「검색하는 중」 뒤에 결과 수).
    // 속성을 적는 동안 들어온 사건은 이번 차례가 끝난 뒤 다시 돈다. 계약 변경(0.2 7단계 DataTable)
    if (inst.flushing && !inst.effecting) { inst.again = true; return; }
    const nested = inst.flushing && inst.effecting;
    const outer = inst.flushing, outerEffecting = inst.effecting;
    inst.flushing = true;
    inst.effecting = false;
    const info = infoFor(inst);
    const ctx = {
      info,
      owner: inst,
      created: (/** @type {Element} */ el) => {
        const part = el.getAttribute && el.getAttribute("data-cherrie-part");
        decorate({ component: inst.spec.name, part: part || "", element: el });
      }
    };
    try {
      let rounds = 0;
      do {
        inst.again = false;
        // 한 요소가 부위 둘을 맡을 수 있다(상자를 못 찾아 뿌리가 상자, X 단추가 닫는 단추이기도 함).
        // 요소마다 묶음을 모아 하나로 합친 뒤 한 번 적는다
        /** @type {Map<Element, any[]>} */
        const perEl = new Map();
        const add = (/** @type {Element} */ el, /** @type {unknown} */ b) => { if (!b) return; if (!perEl.has(el)) perEl.set(el, []); /** @type {unknown[]} */ (perEl.get(el)).push(b); };
        /** @type {Array<[Element, any]>} */
        const fills = [];
        Object.entries(inst.spec.parts).forEach(([name, ps]) => {
          // 모음 항목마다 하나씩 만들어 넣는 부위(generate.each). 계약 변경(0.2 7단계 input)
          if (ps.generate && ps.generate.each) {
            placeEach(inst, name).forEach(([key, el]) => {
              add(el, inst.machine.props(name, key));
              const kids = inst.machine.children(name, key);
              if (kids !== undefined) fills.push([el, kids]);
            });
            return;
          }
          placeGenerated(inst, name);
          const v = inst.els.get(name);
          if (ps.many) {
            /** @type {Element[]} */ (v || []).forEach(el => {
              add(el, inst.machine.props(name, keyOf(el)));
              const kids = inst.machine.children(name, keyOf(el));
              if (kids !== undefined) fills.push([el, kids]);
            });
            return;
          }
          if (!v) return;
          add(/** @type {Element} */ (v), inst.machine.props(name));
          const kids = inst.machine.children(name);
          if (kids !== undefined) fills.push([/** @type {Element} */ (v), kids]);
        });
        // 이 부품(inst)의 몫으로 적는다. 같은 요소를 맡은 다른 부품의 몫은 그대로 남는다
        perEl.forEach((list, el) => applyBundle(el, mergeBundles(list), info, inst));
        fills.forEach(([el, kids]) => { inst.filled.add(el); reconcile(el, kids, ctx); });
        const fx = inst.deferred.concat(inst.machine.takeEffects());
        inst.deferred = [];
        if (nested) {
          // 안쪽 차례: emit 만 지금, 나머지는 바깥 차례가 다음 돌 때(again)
          inst.deferred = fx.filter(f => f.type !== "emit");
          if (inst.deferred.length) inst.again = true;
          inst.effecting = true;
          try { inst.runner.run(fx.filter(f => f.type === "emit")); } finally { inst.effecting = false; }
          break;
        }
        inst.effecting = true;
        try { inst.runner.run(fx); } finally { inst.effecting = false; }
        if (++rounds > 50) throw new Error(`Cherrie headless: ${inst.spec.name} 이 멈추지 않고 다시 그려진다`);
      } while (inst.again);
    } finally {
      inst.flushing = outer;
      inst.effecting = outerEffecting;
    }
  }

  /** @param {Instance} inst */
  function resolver(inst) {
    return (/** @type {Ref} */ r) => {
      // 항목마다 만들어 넣은 부위(generate.each)는 항목 열쇠로 부른다
      if (inst.each && inst.each.has(r.$part)) {
        const made = /** @type {Map<string, Element>} */ (inst.each.get(r.$part));
        return r.key === undefined ? [...made.values()] : made.get(r.key) || null;
      }
      const v = inst.els.get(r.$part);
      if (r.key === undefined) return v || null;
      if (Array.isArray(v)) return v.find(el => itemKeys.get(el) === r.key) || null;
      // 만들어 넣은 내용 안의 요소(목록 상자 옵션)는 id 로 부른다
      const host = v ? /** @type {Element} */ (v) : inst.root;
      // [ 로 시작하는 열쇠는 그 부위 안에서 찾는 속성 선택자다(id 를 달지 않는 VNode 요소). 계약 변경(0.2 7단계 input)
      if (r.key.startsWith("[")) return host.querySelector(r.key);
      return host.ownerDocument.getElementById(r.key) || null;
    };
  }

  /**
   * 네이티브 폼 요소(select·input·textarea) 부위의 값 대입(value·selectedIndex)을 지켜본다. 대입은 속성도 사건도 바꾸지 않아
   * 문서 감시에 걸리지 않는다. 요소에 자기 속성을 얹어 원래 대입을 한 뒤 그 요소를 맡은 부품을 다시 읽는다(Select 의 select.value = …).
   * 요소 하나를 여러 부품이 맡아도 얹는 것은 한 번이고, 마지막 부품을 뗄 때 걷어 낸다
   * @type {WeakMap<Element, Set<Instance>>}
   */
  const valueWatch = new WeakMap();
  const VALUE_PROPS = ["value", "selectedIndex"];
  const isFormControl = (/** @type {Element} */ el) => /^(SELECT|INPUT|TEXTAREA)$/.test(el.tagName);
  /** @param {Instance} inst */
  function watchValues(inst) {
    inst.els.forEach(v => (Array.isArray(v) ? v : v ? [v] : []).forEach(el => {
      if (!isFormControl(el)) return;
      let insts = valueWatch.get(el);
      if (insts) { insts.add(inst); return; }
      insts = new Set([inst]);
      valueWatch.set(el, insts);
      const set = insts;
      VALUE_PROPS.forEach(prop => {
        let d = null;
        for (let p = Object.getPrototypeOf(el); p && !d; p = Object.getPrototypeOf(p)) d = Object.getOwnPropertyDescriptor(p, prop) || null;
        if (!d || !d.set) return;
        const desc = /** @type {PropertyDescriptor} */ (d);
        Object.defineProperty(el, prop, {
          configurable: true,
          get() { return desc.get ? desc.get.call(this) : undefined; },
          set(v) {
            /** @type {any} */ (desc.set).call(this, v);
            // 연결 층이 쓴 값(코어의 set-prop·속성 적용)은 다시 읽지 않는다. 앱이 코드로 바꾼 값만
            if (!ownWrite.depth) queueMicrotask(() => set.forEach(i => { if (mountedInst(i)) reread(i); }));
          }
        });
      });
    }));
  }
  /** @param {Instance} inst */
  function unwatchValues(inst) {
    inst.els.forEach(v => (Array.isArray(v) ? v : v ? [v] : []).forEach(el => {
      const insts = valueWatch.get(el);
      if (!insts) return;
      insts.delete(inst);
      if (insts.size) return;
      valueWatch.delete(el);
      VALUE_PROPS.forEach(prop => { if (Object.prototype.hasOwnProperty.call(el, prop)) delete /** @type {any} */ (el)[prop]; });
    }));
  }
  const mountedInst = (/** @type {Instance} */ inst) => { const there = mounted.get(inst.root); return !!there && there.get(inst.spec.name) === inst; };
  /** 지난 읽기 기록을 비우고 다시 읽는다(코어가 고른 뒤로 기록이 낡아 되돌린 값이 「같음」으로 보일 수 있다) */
  /** @param {Instance} inst */
  function reread(inst) {
    inst.lastItems.clear();
    inst.lastOptions = "";
    refresh(inst);
  }

  /** @param {Element} root @param {ComponentSpec} spec @returns {Instance} */
  function mount(root, spec) {
    let there = mounted.get(root);
    if (there && there.has(spec.name)) return /** @type {Instance} */ (there.get(spec.name));
    /** @type {Instance} */
    const inst = /** @type {any} */ ({
      spec, root, els: new Map(), generated: new Map(), filled: new Set(), partByEl: new WeakMap(),
      lastItems: new Map(), lastOptions: "", flushing: false, effecting: false, again: false, deferred: []
    });
    if (!there) { there = new Map(); mounted.set(root, there); }
    there.set(spec.name, inst);
    findAll(inst);
    /** @type {Record<string, string>} */
    const ids = {};
    inst.els.forEach((v, name) => { const el = Array.isArray(v) ? null : v; if (el && el.id) ids[name] = el.id; });
    /** @type {Record<string, import("../core/contract").ItemData[]>} */
    const items = {};
    Object.entries(spec.parts).forEach(([name, ps]) => {
      if (!ps.many) return;
      items[name] = readItems(inst, name);
      inst.lastItems.set(name, JSON.stringify(items[name]));
    });
    const options = readOptions(inst);
    inst.lastOptions = JSON.stringify(options);
    inst.machine = spec.create({ name: spec.name, options, ids, items, label: labelOf(root), shared });
    inst.runner = createEffectRunner({
      resolve: resolver(inst), send: e => inst.machine.send(e), ownsDom: true,
      // 같은 부품의 다른 뿌리 기계에 보낸다(into-modal: 열린 모달 안의 토스트 영역)
      sendTo: (el, e) => {
        const there = mounted.get(el);
        const other = there && there.get(inst.spec.name);
        if (!other) return false;
        other.machine.send(e);
        return true;
      }
    });
    inst.off = inst.machine.subscribe(() => flush(inst));
    // 다른 부품이 효과 request 로 보낸 부탁(명세의 requests 에 든 사건만). 계약 변경(0.2 7단계 FilterBar 반대 검토)
    inst.offRequests = listenRequests(spec, root, e => inst.machine.send(e));
    // 바깥(공유 저장소)을 구독하는 일은 붙일 때 한다
    inst.disconnect = inst.machine.connect();
    watchValues(inst);
    flush(inst);
    return inst;
  }

  /** @param {Instance} inst */
  function unmount(inst) {
    unwatchValues(inst);
    inst.offRequests();
    inst.disconnect();
    inst.off();
    inst.runner.destroy();
    inst.machine.destroy();
    // 연결 층이 만든 열린 대화상자(시트)는 닫고 뺀다. 열린 채 빼면 close 사건이 나지 않아 모달 층 기록에 남는다
    inst.generated.forEach((/** @type {Element} */ el) => {
      // 열린 <dialog>(showModal 을 받는 요소)는 닫고 뺀다. 종류는 살아 있는 메서드로 가른다
      const d = /** @type {HTMLDialogElement} */ (el);
      if (typeof d.showModal === "function" && d.open) d.close();
      el.remove();
    });
    if (inst.each) inst.each.forEach((/** @type {Map<string, Element>} */ made) => made.forEach(el => el.remove()));
    // 코어가 그린 자식(children)도 뺀다. 다시 붙으면 처음 값으로 새로 그린다
    inst.filled.forEach(el => clearChildren(el));
    // 이 부품의 몫만 뗀다. 같은 요소를 맡은 다른 부품의 속성·처리기는 남는다
    inst.els.forEach(v => (Array.isArray(v) ? v : v ? [v] : []).forEach(el => restore(el, inst)));
    const there = mounted.get(inst.root);
    if (there) { there.delete(inst.spec.name); if (!there.size) mounted.delete(inst.root); }
  }

  /** 문서가 바뀐 뒤: 모음 부위·옵션을 다시 읽고, 달라졌으면 코어에 알린다 */
  /** @param {Instance} inst */
  function refresh(inst) {
    findAll(inst);
    watchValues(inst);
    Object.entries(inst.spec.parts).forEach(([name, ps]) => {
      if (!ps.many) return;
      const items = readItems(inst, name);
      const sig = JSON.stringify(items);
      if (sig === inst.lastItems.get(name)) return;
      inst.lastItems.set(name, sig);
      inst.machine.send({ type: "$items", part: name, items });
    });
    const options = readOptions(inst);
    const sig = JSON.stringify(options);
    if (sig !== inst.lastOptions) {
      inst.lastOptions = sig;
      inst.machine.send({ type: "$options", options });
    }
    flush(inst);
  }

  /** @param {Document | Element} node */
  function scan(node) {
    const list = /** @type {Element[]} */ (node.nodeType === 1 && /** @type {Element} */ (node).hasAttribute("data-cherrie") ? [node] : []);
    if (node.querySelectorAll) list.push(...node.querySelectorAll("[data-cherrie]"));
    list.forEach(el => {
      (el.getAttribute("data-cherrie") || "").split(/\s+/).forEach(n => {
        const spec = byName.get(n);
        if (spec) mount(el, spec);
      });
    });
  }

  // 지켜볼 속성: 붙이는 속성(data-cherrie)과 id(이름표 참조의 대상), 그리고 명세의 찾기·읽기가 보는 속성
  const watched = new Set(["data-cherrie", "id"]);
  specs.forEach(s => {
    Object.values(s.options || {}).forEach(rs => watchedAttrs(rs, watched));
    Object.values(s.parts).forEach(ps => {
      finderAttrs(ps, watched);
      Object.values(ps.read || {}).forEach(rs => watchedAttrs(rs, watched));
    });
  });

  /** 연결 층이 만든 요소 안의 바뀜(목록 상자 옵션 다시 그리기)은 다시 찾을 거리가 아니다 */
  const insideGenerated = (/** @type {Node | null} */ n) => {
    for (let p = /** @type {Element | null} */ (n && n.nodeType === 1 ? n : n && n.parentElement); p; p = p.parentElement) {
      // 만든 요소(시트) 안으로 옮겨 온 작성자 요소(거르기 묶음)의 바뀜은 다시 읽을 거리다. 계약 변경(0.2 7단계 FilterBar)
      if (isMoved(p)) return false;
      if (generatedEls.has(p)) return true;
    }
    return false;
  };

  let started = false;
  /** 시작 전에 get 으로 먼저 붙인 뿌리가 있다 */
  let early = false;
  const observer = new MutationObserver(records => {
    // 나중에 data-cherrie 가 적힌 요소에도 부품을 붙인다. 연결 층이 만든 요소(FilterBar 가 만든 시트)도 그 속성은 연결 층이 적은 뒤에야
    // 생기므로, 만든 요소 안의 바뀜을 거르기 전에 이것부터 본다. 계약 변경(0.2 7단계 FilterBar, #104 병합)
    records.forEach(r => {
      if (r.type === "attributes" && r.attributeName === "data-cherrie" && r.target.isConnected) scan(/** @type {Element} */ (r.target));
    });
    const relevant = records.filter(r => !insideGenerated(r.target));
    if (!relevant.length) return;
    // 문서에서 빠진 뿌리를 뗀다
    mounted.forEach(there => there.forEach(inst => { if (!inst.root.isConnected) unmount(inst); }));
    relevant.forEach(r => r.addedNodes.forEach(n => { if (n.nodeType === 1 && n.isConnected) scan(/** @type {Element} */ (n)); }));
    mounted.forEach(there => there.forEach(inst => refresh(inst)));
  });

  function begin() {
    if (started) return;
    started = true;
    observer.observe(opts.root || doc.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: [...watched] });
    // 폼 reset 은 속성이 아니라 값(selected·checked·value)을 되돌려 문서 감시에 걸리지 않는다. 되돌린 뒤(다음 틱) 그 폼 안의 부품을 다시 읽는다
    doc.addEventListener("reset", onReset, true);
    scan(opts.root || doc);
    // 시작 전에 붙인 뿌리는 그때 아직 읽히지 않은 문서 뒤쪽의 부위(id 로 가리키는 요소 등)를 다시 찾는다
    if (early) mounted.forEach(there => there.forEach(inst => refresh(inst)));
    early = false;
  }
  /** 되돌린 뒤 다시 읽을 차례(멈추면 지운다) */
  const resetTimers = new Set();
  /** @param {Event} e */
  function onReset(e) {
    const form = /** @type {Element} */ (e.target);
    // 지난 읽기 기록은 코어가 고른 뒤로 낡았을 수 있다(되돌린 값이 처음 읽은 값과 같다). 비우고 다시 읽는다
    const t = setTimeout(() => {
      resetTimers.delete(t);
      mounted.forEach(there => there.forEach(inst => {
        if (!form || !form.contains || !form.contains(inst.root)) return;
        reread(inst);
      }));
    }, 0);
    resetTimers.add(t);
  }
  if (doc.readyState === "loading" && !opts.root) doc.addEventListener("DOMContentLoaded", begin);
  else begin();

  /** 그 뿌리에 붙은 부품들(붙은 차례). name 을 주면 그 부품 하나만 */
  const instancesOf = (/** @type {string | Element} */ idOrEl, /** @type {string} */ name = "") => {
    const el = typeof idOrEl === "string" ? doc.getElementById(idOrEl) : idOrEl;
    const there = el && mounted.get(el);
    if (!there) return [];
    if (name) { const one = there.get(name); return one ? [one] : []; }
    return [...there.values()];
  };
  /**
   * 아직 붙지 않은 뿌리를 그 자리에서 붙인다. 문서 감시는 한 박자 늦게 돌고(방금 넣은 마크업), 문서를 읽는 중에는 아직 시작 전이다
   * (그 요소 뒤의 스크립트가 바로 API 를 부를 때). 시작 전에 붙인 것은 begin 이 문서를 다 읽은 뒤 다시 찾는다
   * @param {string | Element} idOrEl
   */
  const attach = idOrEl => {
    const el = typeof idOrEl === "string" ? doc.getElementById(idOrEl) : idOrEl;
    if (!el || mounted.has(el) || !el.isConnected || !el.hasAttribute("data-cherrie")) return;
    if (opts.root && !opts.root.contains(el)) return;
    (el.getAttribute("data-cherrie") || "").split(/\s+/).forEach(n => {
      const spec = byName.get(n);
      if (spec) mount(el, spec);
    });
    if (!started && mounted.has(el)) early = true;
  };

  return {
    /**
     * 부품의 명령형 API(open, close, setOptions…). 아직 붙지 않은 뿌리(data-cherrie)면 그 자리에서 붙인다. 뿌리가 아니거나 문서 밖이면 null.
     * 한 뿌리에 부품이 여럿(data-cherrie="field-validate form-layout")이면 그 API 들을 합쳐 준다. 같은 이름의 메서드는 먼저 붙은 부품 것이다.
     * name(명세 이름)을 주면 그 부품의 API 만 준다. 그 이름의 부품이 그 뿌리에 없으면 null
     * @param {string | Element} idOrEl
     * @param {string} [name]
     */
    get(idOrEl, name) {
      attach(idOrEl);
      const list = instancesOf(idOrEl, name);
      if (!list.length) return null;
      if (list.length === 1) return /** @type {import("./types.js").ComponentApi} */ (list[0].machine.api);
      // 뒤에서부터 덮어 먼저 붙은 부품의 메서드가 남게 한다
      return /** @type {import("./types.js").ComponentApi} */ (Object.assign({}, ...list.map(inst => inst.machine.api).reverse()));
    },
    /**
     * 그 뿌리(또는 그 안의 원본 요소)의 부품이 문서를 다시 읽는다. 속성이 아니라 속성값(option.selected = true)을 바꾸고
     * 사건을 내지 않았을 때 부른다(옛 Cherrie.select.sync)
     */
    /** @param {string | Element} idOrEl */
    sync(idOrEl) {
      const el = typeof idOrEl === "string" ? doc.getElementById(idOrEl) : idOrEl;
      if (!el) return;
      mounted.forEach(there => there.forEach(inst => { if (inst.root === el || inst.root.contains(el)) reread(inst); }));
    },
    /** 시험용: 붙은 기계 */
    /** @param {string | Element} idOrEl @param {string} [name] 부품이 여럿인 뿌리에서 고를 명세 이름(없으면 먼저 붙은 것) */
    machine(idOrEl, name) {
      const inst = instancesOf(idOrEl, name)[0];
      return inst ? inst.machine : null;
    },
    stop() {
      observer.disconnect();
      // 붙였다 떼기를 되풀이해도 문서에 듣개가 쌓이지 않게 begin 이 단 것을 모두 뗀다
      doc.removeEventListener("DOMContentLoaded", begin);
      doc.removeEventListener("reset", onReset, true);
      resetTimers.forEach(t => clearTimeout(t));
      resetTimers.clear();
      started = false;
      mounted.forEach(there => [...there.values()].forEach(unmount));
    }
  };
}
