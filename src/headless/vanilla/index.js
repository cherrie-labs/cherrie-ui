/* Cherrie 헤드리스 바닐라 연결 층.
   data-cherrie="<이름>" 이 달린 요소를 찾아 그 이름의 코어 명세를 붙인다. 하는 일은 셋뿐이다.
   1. 코어 상태를 구독해, 바뀔 때마다 부위마다 속성 묶음을 다시 적는다(만들어 넣는 부위는 만들고 뺀다).
   2. 표준 이벤트를 DOM 듣개로 단다(이름 바꾸기가 필요 없다 — 바닐라는 표준 이름 그대로다).
   3. 코어가 부위 이름으로 부르는 요소를 실제 요소로 바꿔 효과 실행기에 넘긴다.
   부품 이름으로 갈라지는 분기는 없다. 부품마다 다른 것은 모두 명세(자료)에서 온다. 지켜볼 속성 이름도 명세의 find·read 에서 모은다.
   start() 한 번이 공유 저장소(MachineInit.shared) 하나를 만든다. 서랍 쌓임처럼 부품끼리 나누는 기록은 그 안에 있다. */

import { findPart, readValue, watchedAttrs, finderAttrs, labelOf, finderKey } from "./find.js";
import { applyBundle, mergeBundles, restore, reconcile, createElement } from "./apply.js";
import { createEffectRunner } from "../dom/effects.js";
import { eventFacts } from "../dom/facts.js";
import { liveItems, readsAll } from "../dom/live.js";

/** @typedef {import("../core/contract").ComponentSpec} ComponentSpec */
/** @typedef {import("../core/contract").Machine} Machine */
/** @typedef {import("../core/contract").Ref} Ref */
/** @typedef {import("../core/contract").EventInfo} EventInfo */

/**
 * @typedef {{ component: string, part: string, element: Element }} DecorateArgs
 * @typedef {(args: DecorateArgs) => void} Decorator
 */

/**
 * @typedef {{
 *   spec: ComponentSpec,
 *   root: Element,
 *   machine: Machine,
 *   els: Map<string, Element | Element[] | null>,
 *   generated: Map<string, Element>,
 *   partByEl: WeakMap<Element, string>,
 *   lastItems: Map<string, string>,
 *   lastOptions: string,
 *   each?: Map<string, Map<string, Element>>,
 *   flushing: boolean,
 *   again: boolean,
 *   off: () => void,
 *   disconnect: () => void,
 *   runner: ReturnType<typeof createEffectRunner>,
 * }} Instance
 */

/**
 * @param {ComponentSpec[]} specs
 * @param {{ decorate?: Decorator, document?: Document }} [opts]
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
  const shared = (key, make) => { if (!store.has(key)) store.set(key, make()); return store.get(key); };

  const keyOf = el => {
    let k = itemKeys.get(el);
    if (!k) { k = `k${++keySeq}`; itemKeys.set(el, k); }
    return k;
  };
  const single = v => (Array.isArray(v) ? v[0] || null : v || null);

  /** 안쪽에 붙은 다른 부품이 같은 찾기로 가져가는 요소인가 */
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

  /** 모든 부위를 다시 찾는다. within 부위를 먼저 찾는다 */
  function findAll(inst) {
    const claimed = claimer(inst);
    /** @type {Map<string, Element | Element[] | null>} */
    const done = new Map();
    const locate = name => {
      if (done.has(name)) return done.get(name);
      const ps = inst.spec.parts[name];
      done.set(name, ps.many ? [] : null); // 서로 가리키는 within 을 끊는다
      const scope = ps.within ? single(locate(ps.within)) : null;
      let v = ps.within && !scope ? (ps.many ? [] : null) : findPart(inst.root, name, ps, scope, claimed);
      if (!ps.many && !v) v = inst.generated.get(name) || null;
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
    /** @type {Record<string, unknown>} */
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

  function readOptions(inst) {
    const out = {};
    Object.entries(inst.spec.options || {}).forEach(([k, rs]) => {
      out[k] = readValue(rs, inst.root, p => single(inst.els.get(p)));
    });
    return out;
  }

  /** @returns {(e: Event, el: Element) => EventInfo} */
  function infoFor(inst) {
    return (e, el) => {
      const target = /** @type {any} */ (e.target);
      const related = /** @type {any} */ (e).relatedTarget;
      const targetParts = [];
      for (let n = target; n && n.nodeType === 1; n = n.parentElement) {
        const p = inst.partByEl.get(n) || n.getAttribute("data-cherrie-part");
        if (p) targetParts.push(p);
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
      let targetKey;
      for (let n = target; n && n.nodeType === 1; n = n.parentElement) {
        const p = inst.partByEl.get(n);
        if (p && inst.spec.parts[p] && inst.spec.parts[p].many) { targetKey = keyOf(n); break; }
        if (n === el) break;
      }
      return {
        ...(items ? { items } : {}),
        ...(targetKey ? { targetKey } : {}),
        self: target === el,
        relatedInside: !!related && inst.root.contains(related),
        targetParts,
        value: target && "value" in target ? String(target.value) : undefined,
        ...eventFacts(e, target)
      };
    };
  }

  /** 만들어 넣는 부위: 있어야 하면 만들어 자리에 넣고, 없어야 하면 뺀다 */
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
    if (where === "append") base.appendChild(el);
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

  function flush(inst) {
    if (inst.flushing) { inst.again = true; return; }
    inst.flushing = true;
    const info = infoFor(inst);
    const ctx = {
      info,
      owner: inst,
      created: el => {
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
        const add = (el, b) => { if (!b) return; if (!perEl.has(el)) perEl.set(el, []); perEl.get(el).push(b); };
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
            /** @type {Element[]} */ (v || []).forEach(el => add(el, inst.machine.props(name, keyOf(el))));
            return;
          }
          if (!v) return;
          add(v, inst.machine.props(name));
          const kids = inst.machine.children(name);
          if (kids !== undefined) fills.push([/** @type {Element} */ (v), kids]);
        });
        // 이 부품(inst)의 몫으로 적는다. 같은 요소를 맡은 다른 부품의 몫은 그대로 남는다
        perEl.forEach((list, el) => applyBundle(el, mergeBundles(list), info, inst));
        fills.forEach(([el, kids]) => reconcile(el, kids, ctx));
        inst.runner.run(inst.machine.takeEffects());
        if (++rounds > 50) throw new Error(`Cherrie headless: ${inst.spec.name} 이 멈추지 않고 다시 그려진다`);
      } while (inst.again);
    } finally {
      inst.flushing = false;
    }
  }

  /** @param {Ref} r */
  function resolver(inst) {
    return r => {
      // 항목마다 만들어 넣은 부위(generate.each)는 항목 열쇠로 부른다
      if (inst.each && inst.each.has(r.$part)) {
        const made = inst.each.get(r.$part);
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

  function mount(root, spec) {
    let there = mounted.get(root);
    if (there && there.has(spec.name)) return there.get(spec.name);
    /** @type {Instance} */
    const inst = /** @type {any} */ ({
      spec, root, els: new Map(), generated: new Map(), partByEl: new WeakMap(),
      lastItems: new Map(), lastOptions: "", flushing: false, again: false
    });
    if (!there) { there = new Map(); mounted.set(root, there); }
    there.set(spec.name, inst);
    findAll(inst);
    const ids = {};
    inst.els.forEach((v, name) => { const el = Array.isArray(v) ? null : v; if (el && el.id) ids[name] = el.id; });
    const items = {};
    Object.entries(spec.parts).forEach(([name, ps]) => {
      if (!ps.many) return;
      items[name] = readItems(inst, name);
      inst.lastItems.set(name, JSON.stringify(items[name]));
    });
    const options = readOptions(inst);
    inst.lastOptions = JSON.stringify(options);
    inst.machine = spec.create({ name: spec.name, options, ids, items, label: labelOf(root), shared });
    inst.runner = createEffectRunner({ resolve: resolver(inst), send: e => inst.machine.send(e) });
    inst.off = inst.machine.subscribe(() => flush(inst));
    // 바깥(공유 저장소)을 구독하는 일은 붙일 때 한다
    inst.disconnect = inst.machine.connect();
    flush(inst);
    return inst;
  }

  function unmount(inst) {
    inst.disconnect();
    inst.off();
    inst.runner.destroy();
    inst.machine.destroy();
    inst.generated.forEach(el => el.remove());
    if (inst.each) inst.each.forEach((/** @type {Map<string, Element>} */ made) => made.forEach(el => el.remove()));
    // 이 부품의 몫만 뗀다. 같은 요소를 맡은 다른 부품의 속성·처리기는 남는다
    inst.els.forEach(v => (Array.isArray(v) ? v : v ? [v] : []).forEach(el => restore(el, inst)));
    const there = mounted.get(inst.root);
    if (there) { there.delete(inst.spec.name); if (!there.size) mounted.delete(inst.root); }
  }

  /** 문서가 바뀐 뒤: 모음 부위·옵션을 다시 읽고, 달라졌으면 코어에 알린다 */
  function refresh(inst) {
    findAll(inst);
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

  function scan(node) {
    const list = node.nodeType === 1 && /** @type {Element} */ (node).hasAttribute("data-cherrie") ? [node] : [];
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
  const insideGenerated = n => {
    for (let p = n && n.nodeType === 1 ? n : n && n.parentElement; p; p = p.parentElement) {
      if (generatedEls.has(p)) return true;
    }
    return false;
  };

  let started = false;
  const observer = new MutationObserver(records => {
    const relevant = records.filter(r => !insideGenerated(r.target));
    if (!relevant.length) return;
    // 문서에서 빠진 뿌리를 뗀다
    mounted.forEach(there => there.forEach(inst => { if (!inst.root.isConnected) unmount(inst); }));
    relevant.forEach(r => r.addedNodes.forEach(n => { if (n.nodeType === 1 && n.isConnected) scan(n); }));
    mounted.forEach(there => there.forEach(inst => refresh(inst)));
  });

  function begin() {
    if (started) return;
    started = true;
    observer.observe(doc.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: [...watched] });
    scan(doc);
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", begin);
  else begin();

  const instanceOf = idOrEl => {
    const el = typeof idOrEl === "string" ? doc.getElementById(idOrEl) : idOrEl;
    const there = el && mounted.get(el);
    return there ? there.values().next().value : null;
  };

  return {
    /** 붙은 부품의 명령형 API(open, close, setOptions…). 없으면 null */
    get(idOrEl) {
      const inst = instanceOf(idOrEl);
      return inst ? inst.machine.api : null;
    },
    /** 시험용: 붙은 기계 */
    machine(idOrEl) {
      const inst = instanceOf(idOrEl);
      return inst ? inst.machine : null;
    },
    stop() {
      observer.disconnect();
      mounted.forEach(there => [...there.values()].forEach(unmount));
    }
  };
}
