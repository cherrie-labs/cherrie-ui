/* 생성물 — 고치지 않는다. 원천: src/headless/dom/instance.js. 다시 만들기: node scripts/build_packages.mjs */
import { createEffectRunner, inField, popoverInside } from "./effects.js";
import { eventFacts } from "./facts.js";
import { stackAttr } from "./attr-merge.js";
import { SETTLE_EVENTS, settleValue } from "./settle.js";
import { liveItems } from "./live.js";
import { sameValue } from "../core/values.js";
import { readValue, labelOf, interactiveBetween } from "../vanilla/find.js";
import { listenRequests } from "./request.js";
const BASELINE = "first";
export const pascal = (s) => s.replace(/(^|[-_:])([a-z])/g, (_, __, c) => c.toUpperCase());
export { sameValue };
export function readFromSource(rs, src) {
  if (rs.any) {
    let last;
    for (const r of rs.any) {
      last = readFromSource(r, src);
      if (last !== void 0 && last !== null && last !== "" && last !== false) return last;
    }
    return rs.default !== void 0 ? rs.default : last;
  }
  if (rs.part || rs.ancestor) return rs.default;
  let v;
  if (rs.text) v = src.text();
  else if (rs.elements) v = src.elements();
  else if (rs.prop) v = src.prop(rs.prop);
  else if (rs.attr) {
    const a = src.attr(rs.attr);
    const on = a !== void 0 && a !== null && a !== false;
    if (rs.present) v = on;
    else if (rs.equals !== void 0) v = on && String(a) === rs.equals;
    else v = on ? String(a === true ? "" : a) : null;
  }
  if (rs.number && v != null) v = Number(v);
  if (v === void 0 || v === null || typeof v === "number" && Number.isNaN(v)) return rs.default;
  return v;
}
export function createInstance(spec, { idBase, props, decorate, shared, changeProp = (k) => `on${pascal(k)}Change` }) {
  const parts = spec.parts;
  const els = /* @__PURE__ */ new Map();
  const many = /* @__PURE__ */ new Map();
  const partOf = /* @__PURE__ */ new WeakMap();
  const inst = {
    spec,
    idBase,
    decorate,
    props,
    els,
    many,
    partOf,
    /** @type {any} */
    machine: null,
    /** @type {any} */
    runner: null,
    dead: false,
    /** 기계를 붙이는 중(connect). 이때 낸 효과는 바로 실행하지 않는다 */
    connecting: false,
    /** @type {string[] | null} 앞서 붙을 때 낸 바깥 알림(emit)의 이름·내용. StrictMode 로 다시 붙을 때 같은 알림을 거른다 */
    connectEmits: null,
    dirty: false,
    scheduled: false,
    started: false,
    lastItems: /* @__PURE__ */ new Map(),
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
    relink: () => {
    },
    /** @type {Map<string, Map<string, { rank: number, force: () => void }>>} 만들어 넣는 부위의 자리 후보 */
    claims: /* @__PURE__ */ new Map(),
    lastLinks: "",
    /** @type {(() => void) | null} 폼 reset 지켜보기를 뗀다 */
    offReset: null,
    /** @type {any[]} 뿌리가 붙기를 기다리는 효과 */
    waiting: [],
    committed: (
      /** @type {unknown} */
      void 0
    ),
    /** 효과를 실행하는 중인가(emit 듣개 안에서 API 를 부르면 그 효과도 그 자리에서 실행한다) */
    effecting: false,
    /** @type {Set<string>} 지금 on<사건> prop 을 잇고 있는 사건 이름(겹쳐 실행할 때 두 번 잇지 않는다) */
    listening: /* @__PURE__ */ new Set(),
    /** @type {(cb: () => void) => () => void} */
    sub: () => () => {
    },
    /** @type {() => unknown} */
    snap: () => void 0
  };
  const rootEl = () => els.get("root") || null;
  const IDREFS = Object.entries(parts).flatMap(([p, ps]) => (ps.find || []).filter((f) => (
    /** @type {{ idref?: string }} */
    f.idref
  )).map((f) => [
    p,
    /** @type {string} */
    /** @type {{ idref?: string }} */
    f.idref
  ]));
  const INPUTS = (() => {
    const out = {};
    const add = (part, name) => {
      (out[part] = out[part] || /* @__PURE__ */ new Set()).add(name);
    };
    const walk = (rs, part) => {
      if (!rs || rs.initial) return;
      const at = rs.part || part;
      if (rs.attr) add(at, rs.attr);
      if (rs.prop) add(at, rs.prop);
      (rs.any || []).forEach((r) => walk(r, at));
    };
    Object.entries(parts).forEach(([p, ps]) => Object.values(ps.read || {}).forEach((rs) => walk({ ...rs, part: p }, p)));
    Object.values(spec.options || {}).forEach((rs) => walk(rs, "root"));
    return out;
  })();
  const ROOT_ATTRS = (() => {
    const out = /* @__PURE__ */ new Set();
    const walk = (rs) => {
      if (!rs || rs.part) return;
      if (rs.attr) out.add(rs.attr);
      (rs.any || []).forEach(walk);
    };
    Object.values(spec.options || {}).forEach(walk);
    return [...out];
  })();
  const rootWatch = { el: null, mo: null };
  function watchRoot() {
    const el = rootEl();
    if (el === rootWatch.el) return;
    if (rootWatch.mo) rootWatch.mo.disconnect();
    rootWatch.el = el;
    rootWatch.mo = null;
    const win = el && el.ownerDocument.defaultView;
    if (!el || !ROOT_ATTRS.length || !win || !win.MutationObserver) return;
    rootWatch.mo = new win.MutationObserver(() => (
      /** @type {{ markDirty(): void }} */
      /** @type {unknown} */
      inst.markDirty()
    ));
    rootWatch.mo.observe(el, { attributes: true, attributeFilter: ROOT_ATTRS });
  }
  const EXCLUSIVE = (() => {
    const out = {};
    Object.entries(parts).forEach(([p, ps]) => Object.values(ps.read || {}).forEach((rs) => {
      if (rs.exclusive && rs.attr) (out[p] = out[p] || /* @__PURE__ */ new Set()).add(rs.attr);
    }));
    return out;
  })();
  const authored = /* @__PURE__ */ new Map();
  const DERIVED = {};
  Object.entries(parts).forEach(([p, ps]) => {
    if (!ps.many) return;
    for (const x of ps.find || []) {
      if ("idref" in x && x.from && parts[x.from] && parts[x.from].many) {
        DERIVED[p] = { idref: x.idref, from: x.from };
        return;
      }
    }
  });
  function itemsOf(part) {
    const reg = many.get(part);
    if (reg && reg.size || !DERIVED[part]) return reg || /* @__PURE__ */ new Map();
    const { idref, from } = DERIVED[part];
    const out = /* @__PURE__ */ new Map();
    for (const [k, el] of many.get(from) || []) {
      let v = (el.getAttribute(idref) || "").trim();
      if (idref === "href") {
        if (v.charAt(0) !== "#") continue;
        try {
          v = decodeURIComponent(v.slice(1));
        } catch (e) {
          continue;
        }
      } else v = v.split(/\s+/)[0] || "";
      const t = v ? el.ownerDocument.getElementById(v) : null;
      if (t && ![...out.values()].includes(t)) out.set(k, t);
    }
    return out;
  }
  function manyEls(part) {
    const list = [...itemsOf(part).values()];
    return list.sort((a, b) => a === b ? 0 : a.compareDocumentPosition(b) & 4 ? -1 : 1);
  }
  function keyOfEl(part, el) {
    for (const [k, v] of itemsOf(part)) if (v === el) return k;
    return void 0;
  }
  function resolve(r) {
    const ps = parts[r.$part];
    if (ps && ps.many) {
      if (r.key === void 0) return manyEls(r.$part);
      return itemsOf(r.$part).get(r.key) || null;
    }
    let el = els.get(r.$part) || null;
    if (!el && ps && (ps.find || []).some((f) => "self" in f)) el = rootEl();
    if (!el && ps) {
      let attr = "";
      for (const x of ps.find || []) if ("idref" in x && !x.from) {
        attr = x.idref;
        break;
      }
      const root = rootEl();
      const id = attr && root ? (root.getAttribute(attr) || "").trim().split(/\s+/)[0] : "";
      if (id && root) el = root.ownerDocument.getElementById(id);
    }
    if (r.key === void 0) return el;
    const host = el || rootEl();
    if (host && r.key.startsWith("[")) return host.querySelector(r.key);
    return host ? host.ownerDocument.getElementById(r.key) : null;
  }
  function readOptions(fromDom) {
    const out = {};
    Object.entries(spec.options || {}).forEach(([k, rs]) => {
      const fact = !!/** @type {any} */
      rs.fact && fromDom && inst.started;
      const internal = !!/** @type {any} */
      rs.internal;
      if (!(spec.controls && k in spec.controls) && !fact && !internal && inst.props[k] !== void 0) {
        out[k] = inst.props[k];
        return;
      }
      out[k] = fromDom && rootEl() ? readValue(rs, rootEl(), (p) => {
        const r = parts[p] && parts[p].many ? manyEls(p)[0] || null : resolve({ $part: p });
        return Array.isArray(r) ? r[0] || null : r;
      }, BASELINE) : rs.default;
    });
    return out;
  }
  function readItem(part, el) {
    const ps = parts[part];
    const item = { key: keyOfEl(part, el) };
    Object.entries(ps.read || {}).forEach(([field, rs]) => {
      item[field] = readValue(rs, el, () => el, BASELINE);
    });
    return item;
  }
  function readItems(part) {
    return manyEls(part).map((el) => readItem(part, el));
  }
  function readLive(part, type, target) {
    const ps = parts[part];
    return liveItems(
      ps,
      type,
      manyEls(part),
      target,
      (el) => readItem(part, el),
      (el, field) => readValue(
        /** @type {any} */
        ps.read[field],
        el,
        () => el,
        BASELINE
      )
    );
  }
  function ids() {
    const out = {};
    Object.keys(parts).forEach((p) => {
      out[p] = `${idBase}-${p}`;
    });
    return { ...out, ...inst.props.ids || {} };
  }
  function makeMachine() {
    const options = readOptions(false);
    inst.lastOptions = JSON.stringify(options);
    inst.lastItems = /* @__PURE__ */ new Map();
    inst.lastLabel = inst.props["aria-label"] || "";
    const first = inst.props.defaultItems && typeof inst.props.defaultItems === "object" ? inst.props.defaultItems : {};
    inst.machine = spec.create({ name: spec.name, options, ids: ids(), items: first, label: inst.lastLabel, idBase, shared });
    inst.preview = null;
    inst.previewSig = "";
    inst.previewed = false;
    inst.runner = null;
    inst.reported = {};
    inst.fixed = {};
    inst.ctl = {};
    inst.waiting = [];
    Object.entries(spec.controls || {}).forEach(([k, c]) => {
      inst.reported[k] = c.get(inst.machine.getState());
    });
    inst.started = false;
    inst.dead = false;
    const m = inst.machine;
    inst.sub = (cb) => m.subscribe(() => {
      cb();
      if (m.getState() === inst.committed) flush();
      else if (inst.effecting) flush(true);
    });
    inst.snap = () => m.getState();
  }
  function runner() {
    if (!inst.runner) inst.runner = createEffectRunner({ resolve, send: (e) => inst.machine.send(e), baseline: BASELINE });
    return inst.runner;
  }
  function flush(emitsOnly = false) {
    if (inst.dead || inst.connecting || typeof document === "undefined") return;
    inst.machine.takeRequests().forEach((r) => {
      const onChange = inst.props[changeProp(r.name)];
      if (typeof onChange === "function") onChange(r.value);
    });
    const all = inst.waiting.concat(inst.machine.takeEffects());
    inst.waiting = [];
    if (!all.length) return;
    if (!rootEl()) {
      inst.waiting = all.filter((f) => !("then" in f));
      const now = all.filter((f) => "then" in f);
      if (now.length) runner().run(now);
      return;
    }
    const fx = emitsOnly ? all.filter((f) => f.type === "emit") : all;
    if (emitsOnly) inst.waiting = all.filter((f) => f.type !== "emit");
    if (!fx.length) return;
    const prefix = `cherrie-${spec.name}:`;
    const offs = [];
    const hooked = /* @__PURE__ */ new Map();
    fx.forEach((f) => {
      if (f.type !== "emit" || !f.name.startsWith(prefix) || inst.listening.has(f.name)) return;
      const handler = inst.props[`on${pascal(f.name.slice(prefix.length))}`];
      if (typeof handler !== "function") return;
      const t = resolve(f.target);
      const el = Array.isArray(t) ? t[0] : t;
      if (!el) return;
      const names = hooked.get(el) || /* @__PURE__ */ new Set();
      if (names.has(f.name)) return;
      names.add(f.name);
      hooked.set(el, names);
      const fn = (e) => handler(
        /** @type {CustomEvent} */
        e.detail,
        e
      );
      el.addEventListener(f.name, fn);
      inst.listening.add(f.name);
      offs.push(() => {
        el.removeEventListener(f.name, fn);
        inst.listening.delete(f.name);
      });
    });
    const outer = inst.effecting;
    inst.effecting = true;
    try {
      runner().run(fx);
    } finally {
      inst.effecting = outer;
      offs.forEach((off) => off());
    }
    const wrote = [];
    fx.forEach((f) => {
      if (f.type !== "set-prop") return;
      const t = resolve(f.target);
      const el = Array.isArray(t) ? t[0] : t;
      if (el && /^(SELECT|INPUT|TEXTAREA)$/.test(el.tagName)) wrote.push([el, f.prop, f.value]);
    });
    if (wrote.length) queueMicrotask(() => {
      if (inst.dead || wrote.every(([el, prop, value]) => el[prop] === value)) return;
      inst.lastItems = /* @__PURE__ */ new Map();
      inst.lastOptions = "";
      /** @type {unknown} */
      inst.markDirty();
    });
  }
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
    if (label !== inst.lastLabel) {
      inst.lastLabel = label;
      m.send({ type: "$label", label });
    }
  }
  function sync() {
    inst.dirty = false;
    if (inst.dead) return;
    const m = inst.machine;
    const root = rootEl();
    readDoc();
    syncControls();
    flush();
    const linkSig = IDREFS.map(([p]) => {
      const el = els.get(p);
      return el ? el.id : "";
    }).join("|");
    if (linkSig !== inst.lastLinks) {
      inst.lastLinks = linkSig;
      inst.relink();
    }
    watchRoot();
    if (!root) return;
    if (inst.committed !== void 0 && m.getState() !== inst.committed) return;
    const options = readOptions(true);
    const osig = JSON.stringify(options);
    if (osig !== inst.lastOptions) {
      inst.lastOptions = osig;
      m.send({ type: "$options", options });
    }
  }
  function watchReset(root) {
    const doc = root.ownerDocument;
    const fn = (e) => {
      const r = rootEl(), form = (
        /** @type {Node | null} */
        e.target
      );
      if (r && form && form.contains && form.contains(r)) setTimeout(() => {
        if (inst.dead) return;
        inst.lastItems = /* @__PURE__ */ new Map();
        inst.lastOptions = "";
        /** @type {unknown} */
        inst.markDirty();
      }, 0);
    };
    doc.addEventListener("reset", fn, true);
    inst.offReset = () => doc.removeEventListener("reset", fn, true);
  }
  function syncControls() {
    const m = inst.machine;
    Object.entries(spec.controls || {}).forEach(([k, c]) => {
      const norm = (v) => c.normalize ? c.normalize(v) : v;
      const isCtl = inst.props[k] !== void 0;
      if (inst.ctl[k] !== isCtl) {
        inst.ctl[k] = isCtl;
        m.send({ type: "$controlled", name: k, on: isCtl });
      }
      const cur = c.get(m.getState());
      const onChange = inst.props[changeProp(k)];
      const give = (want2) => {
        m.send({ type: "$control", name: k, value: want2 });
        const now = c.get(m.getState());
        inst.reported[k] = now;
        if (sameValue(now, norm(want2))) {
          delete inst.fixed[k];
          return;
        }
        if (!isCtl || k in inst.fixed && sameValue(inst.fixed[k], want2)) return;
        inst.fixed[k] = want2;
        if (typeof onChange === "function") onChange(now);
      };
      if (!inst.started) {
        const first = isCtl ? inst.props[k] : inst.props[`default${pascal(k)}`];
        if (first !== void 0 && !sameValue(norm(first), cur)) give(first);
        else inst.reported[k] = cur;
        return;
      }
      if (!isCtl) {
        if (!sameValue(cur, inst.reported[k])) {
          inst.reported[k] = cur;
          if (typeof onChange === "function") onChange(cur);
        }
        return;
      }
      const want = inst.props[k];
      if (sameValue(cur, norm(want))) {
        inst.reported[k] = cur;
        return;
      }
      if (k in inst.fixed && sameValue(inst.fixed[k], want) && sameValue(cur, inst.reported[k])) return;
      if (!sameValue(cur, inst.reported[k])) {
        inst.reported[k] = cur;
        if (typeof onChange === "function") onChange(cur);
        queueMicrotask(() => {
          if (inst.dead || inst.machine !== m) return;
          const w = inst.props[k];
          if (w !== void 0 && !sameValue(norm(w), c.get(m.getState()))) m.send({ type: "$control", name: k, value: w });
        });
        return;
      }
      give(want);
    });
    if (!inst.started) {
      inst.started = true;
      if (inst.previewed) {
        inst.previewed = false;
        inst.relink();
      }
    }
  }
  const hints = /* @__PURE__ */ new Map();
  function hint(part, key, src) {
    if (inst.started) return;
    const ps = parts[part];
    if (!ps || !ps.many) return;
    const item = { key };
    Object.entries(ps.read || {}).forEach(([field, rs]) => {
      item[field] = readFromSource(rs, src);
    });
    const byKey = hints.get(part) || /* @__PURE__ */ new Map();
    byKey.set(key, item);
    hints.set(part, byKey);
  }
  function view() {
    if (inst.started || inst.dead) return inst.machine;
    const items = {};
    hints.forEach((byKey, part) => {
      items[part] = [...byKey.values()];
    });
    const sig = JSON.stringify(items);
    if (!inst.preview || sig !== inst.previewSig) {
      const pm = spec.create({ name: spec.name, options: readOptions(false), ids: ids(), items: {}, label: inst.lastLabel, idBase, shared });
      Object.entries(spec.controls || {}).forEach(([k, c]) => {
        const first = inst.props[k] !== void 0 ? inst.props[k] : inst.props[`default${pascal(k)}`];
        const norm = (
          /** @param {unknown} v */
          (v) => c.normalize ? c.normalize(v) : v
        );
        if (first !== void 0 && !sameValue(norm(first), c.get(pm.getState()))) pm.send({ type: "$control", name: k, value: first });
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
  function links(names) {
    const out = {};
    names.forEach((n) => {
      if (IDREFS.some(([p]) => p === n)) out.id = ids()[n];
      if (n === "root") IDREFS.forEach(([p, attr]) => {
        const el = els.get(p);
        if (el && el.id) out[attr] = el.id;
      });
    });
    return out;
  }
  function noteAuthored(part, attr) {
    if (!(EXCLUSIVE[part] && EXCLUSIVE[part].has(attr))) return false;
    const set = authored.get(part) || /* @__PURE__ */ new Set();
    if (set.has(attr)) return false;
    authored.set(part, set.add(attr));
    return true;
  }
  function isAuthored(part, attr) {
    const set = authored.get(part);
    return !!set && set.has(attr);
  }
  function inputs(names) {
    const out = /* @__PURE__ */ new Set();
    names.forEach((n) => (INPUTS[n] || /* @__PURE__ */ new Set()).forEach((a) => out.add(a)));
    return out;
  }
  function claim(part, id, rank, force) {
    if (!inst.claims.has(part)) inst.claims.set(part, /* @__PURE__ */ new Map());
    const list = (
      /** @type {Map<string, { rank: number, force: () => void }>} */
      inst.claims.get(part)
    );
    const ping = () => [...list.values()].forEach((c) => c.force());
    list.set(id, { rank, force });
    ping();
    return () => {
      list.delete(id);
      ping();
    };
  }
  function bestClaim(part) {
    const list = inst.claims.get(part);
    if (!list || !list.size) return void 0;
    return Math.min(...[...list.values()].map((c) => c.rank));
  }
  function partBundle(names, key) {
    const m = view();
    const main = parts[names[0]];
    const bundles = names.map((p) => m.props(p, parts[p].many ? key : void 0));
    if (main.generate && bundles[0] === null) return null;
    const attrs = {};
    const style = {};
    const lists = {};
    const capture = [];
    bundles.forEach((b) => {
      if (!b) return;
      (b.capture || []).forEach((n) => {
        if (!capture.includes(n)) capture.push(n);
      });
      Object.entries(b.attrs || {}).forEach(([k, v]) => {
        if (v !== void 0) attrs[k] = stackAttr(k, attrs[k], v);
      });
      Object.assign(style, b.style || {});
      Object.entries(b.on || {}).forEach(([n, fn]) => {
        if (fn) (lists[n] = lists[n] || []).push(fn);
      });
    });
    const on = {};
    Object.entries(lists).forEach(([n, fns]) => {
      on[n] = (e, i) => {
        fns.forEach((fn) => fn(e, i));
        if (SETTLE_EVENTS.has(n)) {
          const now = partBundle(names, key);
          settleValue(e && (e.currentTarget || e.target), now ? now.attrs.value : void 0, e);
        }
      };
    });
    return capture.length ? { attrs, style, on, capture } : { attrs, style, on };
  }
  let counted = null;
  let offRequests = null;
  function watchCounted(ps, el) {
    if (!Object.values(ps.read || {}).some((rs) => rs && rs.count)) return;
    const View = el.ownerDocument.defaultView;
    if (!View || typeof View.MutationObserver !== "function") return;
    if (!counted) counted = new View.MutationObserver(() => {
      if (!inst.dead) /** @type {unknown} */
      inst.markDirty();
    });
    counted.observe(el, { subtree: true, childList: true, attributes: true });
  }
  Object.assign(inst, {
    resolve,
    sync,
    flush,
    makeMachine,
    partBundle,
    links,
    inputs,
    noteAuthored,
    isAuthored,
    claim,
    bestClaim,
    readItems,
    readLive,
    hint,
    view,
    /** 부위 컴포넌트가 그려졌다: 이번 그리기가 끝난 뒤 한 번 맞춘다 */
    markDirty() {
      inst.dirty = true;
      if (inst.scheduled) return;
      inst.scheduled = true;
      queueMicrotask(() => {
        inst.scheduled = false;
        if (inst.dirty) sync();
      });
    },
    /** @param {string} part @param {string} key @param {Element | null} el */
    register(part, key, el) {
      const ps = parts[part];
      if (ps && ps.many) {
        if (!many.has(part)) many.set(part, /* @__PURE__ */ new Map());
        if (el) many.get(part).set(key, el);
        else many.get(part).delete(key);
        if (el) watchCounted(ps, el);
      } else {
        const before = els.get(part) || null;
        if (el) els.set(part, el);
        else els.delete(part);
        if (part === "root" && el !== before) {
          if (offRequests) offRequests();
          offRequests = el ? listenRequests(spec, el, (e) => {
            if (!inst.dead) inst.machine.send(e);
          }) : null;
        }
        void before;
      }
      if (el) partOf.set(el, (partOf.get(el) || []).filter((p) => p !== part).concat([part]));
      /** @type {unknown} */
      inst.markDirty();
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
      let seeded = [];
      try {
        readDoc();
        syncControls();
        seeded = inst.machine.takeEffects();
        off = inst.machine.connect();
      } finally {
        inst.connecting = false;
      }
      const fresh = inst.machine.takeEffects();
      const again = new Set(fresh.filter((f) => f.type === "emit").map((f) => f.name));
      const fx = seeded.filter((f) => f.type !== "emit" || !again.has(f.name)).concat(fresh);
      const sig = (f) => JSON.stringify([f.name, f.detail === void 0 ? null : f.detail]);
      const seen = inst.connectEmits;
      inst.connectEmits = fx.filter((f) => f.type === "emit").map(sig);
      inst.waiting = inst.waiting.concat(seen ? fx.filter((f) => f.type !== "emit" || !seen.includes(sig(f))) : fx);
      /** @type {unknown} */
      inst.markDirty();
      return off;
    },
    /** @returns {Element | null} */
    root: rootEl,
    kill() {
      if (inst.dead) return;
      inst.dead = true;
      if (counted) counted.disconnect();
      if (rootWatch.mo) rootWatch.mo.disconnect();
      rootWatch.el = null;
      rootWatch.mo = null;
      if (inst.offReset) inst.offReset();
      if (inst.runner) inst.runner.destroy();
      inst.machine.destroy();
    }
  });
  makeMachine();
  return (
    /** @type {typeof inst & {
    *   resolve: typeof resolve, sync: typeof sync, flush: typeof flush, makeMachine: typeof makeMachine, partBundle: typeof partBundle,
    *   links: typeof links, inputs: typeof inputs, noteAuthored: typeof noteAuthored, isAuthored: typeof isAuthored, claim: typeof claim,
    *   bestClaim: typeof bestClaim, readItems: typeof readItems, readLive: typeof readLive, hint: typeof hint, view: typeof view,
    *   markDirty(): void, register(part: string, key: string, el: Element | null): void, connect(): () => void, root: typeof rootEl, kill(): void,
    * }} */
    inst
  );
}
export function infoOf(inst, e, el) {
  const target = (
    /** @type {Element | null} */
    e.target
  );
  const related = e.relatedTarget && typeof /** @type {Node} */
  e.relatedTarget.nodeType === "number" ? (
    /** @type {Node} */
    e.relatedTarget
  ) : null;
  const targetParts = [];
  const targetItems = {};
  for (let n = target; n && n.nodeType === 1; n = n.parentElement) {
    const ps = inst.partOf.get(n);
    (ps || []).forEach((p) => {
      if (p in targetItems) return;
      for (const [k, v] of inst.many.get(p) || []) if (v === n) {
        targetItems[p] = k;
        break;
      }
    });
    if (ps) targetParts.push(...ps);
    else if (n.getAttribute("data-cherrie-part")) targetParts.push(
      /** @type {string} */
      n.getAttribute("data-cherrie-part")
    );
    if (n === el) break;
  }
  const root = inst.root();
  let items;
  Object.entries(inst.spec.parts).forEach(([name, ps]) => {
    if (ps.many && ps.live) (items = items || /** @type {Record<string, any[]>} */
    {})[name] = inst.readLive(name, e.type, target);
  });
  return {
    ...items ? { items } : {},
    self: target === el,
    // React 의 pointerenter·pointerleave 는 문서 밖에서 오면 relatedTarget 이 window 다(노드가 아님)
    relatedInside: !!related && !!root && typeof related.nodeType === "number" && root.contains(related),
    relatedNone: !related,
    targetParts,
    targetItems,
    value: target && "value" in target ? String(target.value) : void 0,
    ...eventFacts(e.nativeEvent || e, target),
    focusVisible: (() => {
      try {
        return !!target && target.nodeType === 1 && target.matches(":focus-visible");
      } catch {
        return false;
      }
    })(),
    inField: inField(target, el),
    // 묻는 처리기만 문서를 뒤진다(포인터 움직임마다 찾지 않게)
    get popoverInside() {
      return popoverInside(el);
    },
    interactive: interactiveBetween(target, el)
  };
}
