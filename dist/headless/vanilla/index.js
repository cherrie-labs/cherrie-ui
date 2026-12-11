/* 생성물 — 고치지 않는다. 원천: src/headless/vanilla/index.js. 다시 만들기: node scripts/build_packages.mjs */
import { findPart, readValue, watchedAttrs, finderAttrs, labelOf, finderKey, interactiveBetween } from "./find.js";
import { applyBundle, mergeBundles, restore, reconcile, createElement } from "./apply.js";
import { createEffectRunner, inField, popoverInside } from "../dom/effects.js";
import { eventFacts } from "../dom/facts.js";
import { liveItems, readsAll } from "../dom/live.js";
import { ownWrite } from "../dom/own-write.js";
import { isMoved } from "../dom/move.js";
import { listenRequests } from "../dom/request.js";
export function start(specs, opts = {}) {
  const doc = opts.document || document;
  const byName = new Map(specs.map((s) => [s.name, s]));
  const mounted = /* @__PURE__ */ new Map();
  const itemKeys = /* @__PURE__ */ new WeakMap();
  const generatedEls = /* @__PURE__ */ new WeakSet();
  let keySeq = 0;
  const decorate = opts.decorate || (() => {
  });
  const store = /* @__PURE__ */ new Map();
  const shared = opts.shared || ((key, make) => {
    if (!store.has(key)) store.set(key, make());
    return store.get(key);
  });
  const keyOf = (el) => {
    let k = itemKeys.get(el);
    if (!k) {
      k = `k${++keySeq}`;
      itemKeys.set(el, k);
    }
    return k;
  };
  const single = (v) => Array.isArray(v) ? v[0] || null : v || null;
  function claimer(inst) {
    return (el, key) => {
      for (let p = el.parentElement; p && p !== inst.root; p = p.parentElement) {
        const there = mounted.get(p);
        if (!there) continue;
        for (const other of there.values()) {
          if (Object.values(other.spec.parts).some((ps) => (ps.find || []).some((f) => finderKey(f) === key))) return true;
        }
      }
      return false;
    };
  }
  function findAll(inst) {
    const claimed = claimer(inst);
    const done = /* @__PURE__ */ new Map();
    const locate = (name) => {
      if (done.has(name)) return (
        /** @type {Element | Element[] | null} */
        done.get(name)
      );
      const ps = inst.spec.parts[name];
      done.set(name, ps.many ? [] : null);
      const scope = ps.within ? single(locate(ps.within)) : null;
      let v = ps.within && !scope ? ps.many ? [] : null : findPart(inst.root, name, ps, scope, claimed, locate);
      if (!ps.many && !v) v = inst.generated.get(name) || null;
      if (ps.many && Array.isArray(v)) {
        const had = inst.els.get(name);
        const away = Array.isArray(had) ? had.filter((el) => isMoved(el) && !/** @type {Element[]} */
        v.includes(el)) : [];
        if (away.length) v = /** @type {Element[]} */
        v.concat(away);
      }
      done.set(name, v);
      return v;
    };
    Object.keys(inst.spec.parts).forEach(locate);
    done.forEach((v, name) => {
      inst.els.set(name, v);
      (Array.isArray(v) ? v : v ? [v] : []).forEach((el) => inst.partByEl.set(el, name));
    });
  }
  function readItem(inst, name, el) {
    const ps = inst.spec.parts[name];
    const item = { key: keyOf(el) };
    Object.entries(ps.read || {}).forEach(([field, rs]) => {
      item[field] = readValue(rs, el, () => el);
    });
    return item;
  }
  function readItems(inst, name) {
    const list = (
      /** @type {Element[]} */
      inst.els.get(name) || []
    );
    return list.map((el) => readItem(inst, name, el));
  }
  function readOptions(inst) {
    const out = {};
    Object.entries(inst.spec.options || {}).forEach(([k, rs]) => {
      out[k] = readValue(rs, inst.root, (p) => single(inst.els.get(p)));
    });
    return out;
  }
  const focusVisible = (t) => {
    try {
      return !!t && t.nodeType === 1 && t.matches(":focus-visible");
    } catch {
      return false;
    }
  };
  function infoFor(inst) {
    return (e, el) => {
      const target = (
        /** @type {any} */
        e.target
      );
      const related = (
        /** @type {any} */
        e.relatedTarget
      );
      const targetParts = [];
      const targetItems = {};
      for (let n = target; n && n.nodeType === 1; n = n.parentElement) {
        const p = inst.partByEl.get(n) || n.getAttribute("data-cherrie-part");
        if (p) targetParts.push(p);
        if (p && inst.spec.parts[p] && inst.spec.parts[p].many && !(p in targetItems)) targetItems[p] = keyOf(n);
        if (n === el) break;
      }
      let items;
      const live = Object.entries(inst.spec.parts).filter(([, ps]) => ps.many && ps.live);
      if (live.length) {
        const known = live.every(([name]) => (
          /** @type {Element[]} */
          (inst.els.get(name) || []).some((x) => x === target || x.contains(target))
        ));
        if (!known || live.some(([, ps]) => readsAll(ps, e.type))) findAll(inst);
        items = {};
        live.forEach(([name, ps]) => {
          const els = (
            /** @type {Element[]} */
            inst.els.get(name) || []
          );
          items[name] = liveItems(
            ps,
            e.type,
            els,
            target,
            (x) => readItem(inst, name, x),
            (x, field) => readValue(
              /** @type {any} */
              ps.read[field],
              x,
              () => x
            )
          );
        });
      }
      return {
        ...items ? { items } : {},
        self: target === el,
        relatedInside: !!related && inst.root.contains(related),
        relatedNone: !related,
        targetParts,
        targetItems,
        value: target && "value" in target ? String(target.value) : void 0,
        ...eventFacts(e, target),
        focusVisible: focusVisible(target),
        inField: inField(target, el),
        // 묻는 처리기만 문서를 뒤진다(포인터 움직임마다 찾지 않게)
        get popoverInside() {
          return popoverInside(el);
        },
        interactive: interactiveBetween(target, el)
      };
    };
  }
  function placeGenerated(inst, name) {
    const ps = inst.spec.parts[name];
    const g = ps.generate;
    if (!g) return;
    const found = inst.els.get(name);
    const own = inst.generated.get(name);
    if (found && found !== own) return;
    const b = inst.machine.props(name);
    if (!b) {
      if (own) {
        own.remove();
        inst.generated.delete(name);
        inst.els.set(name, null);
      }
      return;
    }
    if (own && own.isConnected) return;
    let base = null, where = g.where;
    for (const at of [g, ...g.fallback || []]) {
      base = single(inst.els.get(at.near));
      for (let i = 0; base && i < (at.up || 0); i++) base = base.parentElement;
      if (base) {
        where = at.where;
        break;
      }
    }
    if (!base) return;
    const el = own || createElement(
      /** @type {Document} */
      base.ownerDocument,
      g.tag
    );
    if (where === "body") {
      const body = base.ownerDocument.body;
      if (!body) return;
      body.appendChild(el);
    } else if (where === "append") base.appendChild(el);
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
  function placeEach(inst, name) {
    const g = (
      /** @type {any} */
      inst.spec.parts[name].generate
    );
    if (!inst.each) inst.each = /* @__PURE__ */ new Map();
    if (!inst.each.has(name)) inst.each.set(name, /* @__PURE__ */ new Map());
    const made = (
      /** @type {Map<string, Element>} */
      inst.each.get(name)
    );
    const items = (
      /** @type {Element[]} */
      inst.els.get(g.each) || []
    );
    const keep = /* @__PURE__ */ new Set();
    const out = [];
    items.forEach((item) => {
      const key = keyOf(item);
      let el = made.get(key);
      if (!inst.machine.props(name, key)) {
        if (el) {
          el.remove();
          made.delete(key);
        }
        return;
      }
      keep.add(key);
      if (!el || !el.isConnected) {
        let base = null, where = g.where;
        for (const at of [g, ...g.fallback || []]) {
          base = at.near === g.each ? item : single(inst.els.get(at.near));
          if (base && at.closest) base = base.closest(at.closest);
          for (let i = 0; base && i < (at.up || 0); i++) base = base.parentElement;
          if (base) {
            where = at.where;
            break;
          }
        }
        if (!base) return;
        if (!el) {
          el = createElement(
            /** @type {Document} */
            base.ownerDocument,
            g.tag
          );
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
    made.forEach((el, key) => {
      if (!keep.has(key)) {
        el.remove();
        made.delete(key);
      }
    });
    return out;
  }
  function flush(inst) {
    if (inst.flushing && !inst.effecting) {
      inst.again = true;
      return;
    }
    const nested = inst.flushing && inst.effecting;
    const outer = inst.flushing, outerEffecting = inst.effecting;
    inst.flushing = true;
    inst.effecting = false;
    const info = infoFor(inst);
    const ctx = {
      info,
      owner: inst,
      created: (el) => {
        const part = el.getAttribute && el.getAttribute("data-cherrie-part");
        decorate({ component: inst.spec.name, part: part || "", element: el });
      }
    };
    try {
      let rounds = 0;
      do {
        inst.again = false;
        const perEl = /* @__PURE__ */ new Map();
        const add = (el, b) => {
          if (!b) return;
          if (!perEl.has(el)) perEl.set(el, []);
          perEl.get(el).push(b);
        };
        const fills = [];
        Object.entries(inst.spec.parts).forEach(([name, ps]) => {
          if (ps.generate && ps.generate.each) {
            placeEach(inst, name).forEach(([key, el]) => {
              add(el, inst.machine.props(name, key));
              const kids2 = inst.machine.children(name, key);
              if (kids2 !== void 0) fills.push([el, kids2]);
            });
            return;
          }
          placeGenerated(inst, name);
          const v = inst.els.get(name);
          if (ps.many) {
            (v || []).forEach((el) => {
              add(el, inst.machine.props(name, keyOf(el)));
              const kids2 = inst.machine.children(name, keyOf(el));
              if (kids2 !== void 0) fills.push([el, kids2]);
            });
            return;
          }
          if (!v) return;
          add(
            /** @type {Element} */
            v,
            inst.machine.props(name)
          );
          const kids = inst.machine.children(name);
          if (kids !== void 0) fills.push([
            /** @type {Element} */
            v,
            kids
          ]);
        });
        perEl.forEach((list, el) => applyBundle(el, mergeBundles(list), info, inst));
        fills.forEach(([el, kids]) => reconcile(el, kids, ctx));
        const fx = inst.deferred.concat(inst.machine.takeEffects());
        inst.deferred = [];
        if (nested) {
          inst.deferred = fx.filter((f) => f.type !== "emit");
          if (inst.deferred.length) inst.again = true;
          inst.effecting = true;
          try {
            inst.runner.run(fx.filter((f) => f.type === "emit"));
          } finally {
            inst.effecting = false;
          }
          break;
        }
        inst.effecting = true;
        try {
          inst.runner.run(fx);
        } finally {
          inst.effecting = false;
        }
        if (++rounds > 50) throw new Error(`Cherrie headless: ${inst.spec.name} 이 멈추지 않고 다시 그려진다`);
      } while (inst.again);
    } finally {
      inst.flushing = outer;
      inst.effecting = outerEffecting;
    }
  }
  function resolver(inst) {
    return (r) => {
      if (inst.each && inst.each.has(r.$part)) {
        const made = (
          /** @type {Map<string, Element>} */
          inst.each.get(r.$part)
        );
        return r.key === void 0 ? [...made.values()] : made.get(r.key) || null;
      }
      const v = inst.els.get(r.$part);
      if (r.key === void 0) return v || null;
      if (Array.isArray(v)) return v.find((el) => itemKeys.get(el) === r.key) || null;
      const host = v ? (
        /** @type {Element} */
        v
      ) : inst.root;
      if (r.key.startsWith("[")) return host.querySelector(r.key);
      return host.ownerDocument.getElementById(r.key) || null;
    };
  }
  const valueWatch = /* @__PURE__ */ new WeakMap();
  const VALUE_PROPS = ["value", "selectedIndex"];
  const isFormControl = (el) => /^(SELECT|INPUT|TEXTAREA)$/.test(el.tagName);
  function watchValues(inst) {
    inst.els.forEach((v) => (Array.isArray(v) ? v : v ? [v] : []).forEach((el) => {
      if (!isFormControl(el)) return;
      let insts = valueWatch.get(el);
      if (insts) {
        insts.add(inst);
        return;
      }
      insts = /* @__PURE__ */ new Set([inst]);
      valueWatch.set(el, insts);
      const set = insts;
      VALUE_PROPS.forEach((prop) => {
        let d = null;
        for (let p = Object.getPrototypeOf(el); p && !d; p = Object.getPrototypeOf(p)) d = Object.getOwnPropertyDescriptor(p, prop) || null;
        if (!d || !d.set) return;
        const desc = (
          /** @type {PropertyDescriptor} */
          d
        );
        Object.defineProperty(el, prop, {
          configurable: true,
          get() {
            return desc.get ? desc.get.call(this) : void 0;
          },
          set(v2) {
            desc.set.call(this, v2);
            if (!ownWrite.depth) queueMicrotask(() => set.forEach((i) => {
              if (mountedInst(i)) reread(i);
            }));
          }
        });
      });
    }));
  }
  function unwatchValues(inst) {
    inst.els.forEach((v) => (Array.isArray(v) ? v : v ? [v] : []).forEach((el) => {
      const insts = valueWatch.get(el);
      if (!insts) return;
      insts.delete(inst);
      if (insts.size) return;
      valueWatch.delete(el);
      VALUE_PROPS.forEach((prop) => {
        if (Object.prototype.hasOwnProperty.call(el, prop)) delete /** @type {any} */
        el[prop];
      });
    }));
  }
  const mountedInst = (inst) => {
    const there = mounted.get(inst.root);
    return !!there && there.get(inst.spec.name) === inst;
  };
  function reread(inst) {
    inst.lastItems.clear();
    inst.lastOptions = "";
    refresh(inst);
  }
  function mount(root, spec) {
    let there = mounted.get(root);
    if (there && there.has(spec.name)) return (
      /** @type {Instance} */
      there.get(spec.name)
    );
    const inst = (
      /** @type {any} */
      {
        spec,
        root,
        els: /* @__PURE__ */ new Map(),
        generated: /* @__PURE__ */ new Map(),
        partByEl: /* @__PURE__ */ new WeakMap(),
        lastItems: /* @__PURE__ */ new Map(),
        lastOptions: "",
        flushing: false,
        effecting: false,
        again: false,
        deferred: []
      }
    );
    if (!there) {
      there = /* @__PURE__ */ new Map();
      mounted.set(root, there);
    }
    there.set(spec.name, inst);
    findAll(inst);
    const ids = {};
    inst.els.forEach((v, name) => {
      const el = Array.isArray(v) ? null : v;
      if (el && el.id) ids[name] = el.id;
    });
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
      resolve: resolver(inst),
      send: (e) => inst.machine.send(e),
      ownsDom: true,
      // 같은 부품의 다른 뿌리 기계에 보낸다(into-modal: 열린 모달 안의 토스트 영역)
      sendTo: (el, e) => {
        const there2 = mounted.get(el);
        const other = there2 && there2.get(inst.spec.name);
        if (!other) return false;
        other.machine.send(e);
        return true;
      }
    });
    inst.off = inst.machine.subscribe(() => flush(inst));
    inst.offRequests = listenRequests(spec, root, (e) => inst.machine.send(e));
    inst.disconnect = inst.machine.connect();
    watchValues(inst);
    flush(inst);
    return inst;
  }
  function unmount(inst) {
    unwatchValues(inst);
    inst.offRequests();
    inst.disconnect();
    inst.off();
    inst.runner.destroy();
    inst.machine.destroy();
    inst.generated.forEach((el) => {
      const d = (
        /** @type {HTMLDialogElement} */
        el
      );
      if (typeof d.showModal === "function" && d.open) d.close();
      el.remove();
    });
    if (inst.each) inst.each.forEach((made) => made.forEach((el) => el.remove()));
    inst.els.forEach((v) => (Array.isArray(v) ? v : v ? [v] : []).forEach((el) => restore(el, inst)));
    const there = mounted.get(inst.root);
    if (there) {
      there.delete(inst.spec.name);
      if (!there.size) mounted.delete(inst.root);
    }
  }
  function refresh(inst) {
    findAll(inst);
    watchValues(inst);
    Object.entries(inst.spec.parts).forEach(([name, ps]) => {
      if (!ps.many) return;
      const items = readItems(inst, name);
      const sig2 = JSON.stringify(items);
      if (sig2 === inst.lastItems.get(name)) return;
      inst.lastItems.set(name, sig2);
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
    const list = (
      /** @type {Element[]} */
      node.nodeType === 1 && /** @type {Element} */
      node.hasAttribute("data-cherrie") ? [node] : []
    );
    if (node.querySelectorAll) list.push(...node.querySelectorAll("[data-cherrie]"));
    list.forEach((el) => {
      (el.getAttribute("data-cherrie") || "").split(/\s+/).forEach((n) => {
        const spec = byName.get(n);
        if (spec) mount(el, spec);
      });
    });
  }
  const watched = /* @__PURE__ */ new Set(["data-cherrie", "id"]);
  specs.forEach((s) => {
    Object.values(s.options || {}).forEach((rs) => watchedAttrs(rs, watched));
    Object.values(s.parts).forEach((ps) => {
      finderAttrs(ps, watched);
      Object.values(ps.read || {}).forEach((rs) => watchedAttrs(rs, watched));
    });
  });
  const insideGenerated = (n) => {
    for (let p = (
      /** @type {Element | null} */
      n && n.nodeType === 1 ? n : n && n.parentElement
    ); p; p = p.parentElement) {
      if (isMoved(p)) return false;
      if (generatedEls.has(p)) return true;
    }
    return false;
  };
  let started = false;
  const observer = new MutationObserver((records) => {
    records.forEach((r) => {
      if (r.type === "attributes" && r.attributeName === "data-cherrie" && r.target.isConnected) scan(
        /** @type {Element} */
        r.target
      );
    });
    const relevant = records.filter((r) => !insideGenerated(r.target));
    if (!relevant.length) return;
    mounted.forEach((there) => there.forEach((inst) => {
      if (!inst.root.isConnected) unmount(inst);
    }));
    relevant.forEach((r) => r.addedNodes.forEach((n) => {
      if (n.nodeType === 1 && n.isConnected) scan(
        /** @type {Element} */
        n
      );
    }));
    mounted.forEach((there) => there.forEach((inst) => refresh(inst)));
  });
  function begin() {
    if (started) return;
    started = true;
    observer.observe(opts.root || doc.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: [...watched] });
    doc.addEventListener("reset", onReset, true);
    scan(opts.root || doc);
  }
  const resetTimers = /* @__PURE__ */ new Set();
  function onReset(e) {
    const form = (
      /** @type {Element} */
      e.target
    );
    const t = setTimeout(() => {
      resetTimers.delete(t);
      mounted.forEach((there) => there.forEach((inst) => {
        if (!form || !form.contains || !form.contains(inst.root)) return;
        reread(inst);
      }));
    }, 0);
    resetTimers.add(t);
  }
  if (doc.readyState === "loading" && !opts.root) doc.addEventListener("DOMContentLoaded", begin);
  else begin();
  const instanceOf = (idOrEl) => {
    const el = typeof idOrEl === "string" ? doc.getElementById(idOrEl) : idOrEl;
    const there = el && mounted.get(el);
    return there ? there.values().next().value : null;
  };
  return {
    /** 붙은 부품의 명령형 API(open, close, setOptions…). 없으면 null */
    /** @param {string | Element} idOrEl */
    get(idOrEl) {
      const inst = instanceOf(idOrEl);
      return inst ? (
        /** @type {import("./types.js").ComponentApi} */
        inst.machine.api
      ) : null;
    },
    /**
     * 그 뿌리(또는 그 안의 원본 요소)의 부품이 문서를 다시 읽는다. 속성이 아니라 속성값(option.selected = true)을 바꾸고
     * 사건을 내지 않았을 때 부른다(옛 Cherrie.select.sync)
     */
    /** @param {string | Element} idOrEl */
    sync(idOrEl) {
      const el = typeof idOrEl === "string" ? doc.getElementById(idOrEl) : idOrEl;
      if (!el) return;
      mounted.forEach((there) => there.forEach((inst) => {
        if (inst.root === el || inst.root.contains(el)) reread(inst);
      }));
    },
    /** 시험용: 붙은 기계 */
    /** @param {string | Element} idOrEl */
    machine(idOrEl) {
      const inst = instanceOf(idOrEl);
      return inst ? inst.machine : null;
    },
    stop() {
      observer.disconnect();
      doc.removeEventListener("DOMContentLoaded", begin);
      doc.removeEventListener("reset", onReset, true);
      resetTimers.forEach((t) => clearTimeout(t));
      resetTimers.clear();
      started = false;
      mounted.forEach((there) => [...there.values()].forEach(unmount));
    }
  };
}
