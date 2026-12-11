/* 생성물 — 고치지 않는다. 원천: src/headless/dom/effects.js. 다시 만들기: node scripts/build_packages.mjs */
import { asOwnWrite } from "./own-write.js";
import { moveInto as moveMarked, moveBack, holderOf } from "./move.js";
import { baselineOf } from "./baseline.js";
import { REQUEST_EVENT } from "./request.js";
export const TABBABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
export const FIELD = 'input,textarea,select,[contenteditable]:not([contenteditable="false"]),[data-no-drag]';
export function inField(target, el) {
  try {
    const f = target && /** @type {Node} */
    target.nodeType === 1 ? (
      /** @type {Element} */
      target.closest(FIELD)
    ) : null;
    return !!f && (!el || el.contains(f));
  } catch {
    return false;
  }
}
export function popoverInside(el) {
  try {
    return !!el && !!el.querySelector(":popover-open");
  } catch {
    return false;
  }
}
const modalOrders = /* @__PURE__ */ new WeakMap();
export function watchModals(doc) {
  if (!doc || modalOrders.has(doc)) return;
  const order = [];
  modalOrders.set(doc, order);
  doc.addEventListener("beforetoggle", (e) => {
    const t = (
      /** @type {Element | null} */
      e.target
    );
    if (!t || t.tagName !== "DIALOG") return;
    const i = order.indexOf(t);
    if (i >= 0) order.splice(i, 1);
    if (
      /** @type {ToggleEvent} */
      e.newState === "open"
    ) order.push(t);
  }, true);
}
function topModal(doc) {
  let list = [];
  try {
    list = [...doc.querySelectorAll(":modal")];
  } catch {
    list = [];
  }
  if (!list.length) return null;
  const order = modalOrders.get(doc) || [];
  const unseen = list.filter((m) => !order.includes(m));
  if (unseen.length) return unseen[unseen.length - 1];
  for (let i = order.length - 1; i >= 0; i--) if (list.includes(order[i])) return order[i];
  return list[list.length - 1];
}
const EXIT_FALLBACK_MS = 600;
function restoreDefault(target, mode) {
  const View = target.ownerDocument.defaultView;
  if (!View) return;
  const fire = (name) => target.dispatchEvent(new View.Event(name, { bubbles: true }));
  const base = baselineOf(target, mode);
  if ("selectedOptions" in target) {
    const opts = [.../** @type {HTMLSelectElement} */
    target.options];
    if (!opts.some((o, i) => o.selected !== !!base.selected[i])) return;
    opts.forEach((o, i) => {
      o.selected = !!base.selected[i];
    });
    fire("change");
    return;
  }
  if (!("defaultValue" in target) || !("setRangeText" in target)) return;
  const el = (
    /** @type {HTMLInputElement} */
    target
  );
  const proto = Object.getPrototypeOf(el);
  if (el.type === "checkbox" || el.type === "radio") {
    if (el.checked === base.checked) return;
    if (el.type === "checkbox" || base.checked) {
      el.click();
      return;
    }
    const d2 = Object.getOwnPropertyDescriptor(proto, "checked");
    if (d2 && d2.set) d2.set.call(el, false);
    else el.checked = false;
    fire("change");
    return;
  }
  if (el.value === base.value) return;
  const d = Object.getOwnPropertyDescriptor(proto, "value");
  if (d && d.set) d.set.call(el, base.value);
  else el.value = base.value;
  fire("input");
  fire("change");
}
export function lineText(el) {
  let box = el;
  while (box.children.length === 1 && box.textContent === box.children[0].textContent) box = box.children[0];
  const kids = Array.from(box.children);
  const win = box.ownerDocument.defaultView;
  const block = (k) => {
    const d = win ? win.getComputedStyle(k).display : "inline";
    return !d.startsWith("inline") && d !== "contents";
  };
  const bareText = Array.from(box.childNodes).some((n) => n.nodeType === 3 && /\S/.test(n.textContent || ""));
  if (kids.length > 1 && !bareText && kids.every(block)) return kids.map((k) => k.textContent || "").join("\n");
  return el.textContent || "";
}
export function createEffectRunner(io) {
  if (typeof document !== "undefined") watchModals(document);
  const timers = /* @__PURE__ */ new Map();
  const exits = /* @__PURE__ */ new Set();
  const homes = /* @__PURE__ */ new WeakMap();
  const keyListeners = /* @__PURE__ */ new Map();
  const remembered = /* @__PURE__ */ new Map();
  const watchers = /* @__PURE__ */ new Map();
  const listeners = /* @__PURE__ */ new Map();
  const moved = /* @__PURE__ */ new Set();
  const hosts = /* @__PURE__ */ new Map();
  const marked = /* @__PURE__ */ new Map();
  const baseline = io.baseline || "default";
  const movable = (el) => holderOf(el) || (io.ownsDom ? el : null);
  let dead = false;
  const partSel = (name) => `[data-cherrie-part="${String(name).replace(/["\\]/g, "\\$&")}"]`;
  const one = (r) => {
    const v = r ? io.resolve(r) : null;
    let el = Array.isArray(v) ? v[0] || null : v || null;
    if (el && /** @type {Ref} */
    r.closest) el = el.closest(partSel(
      /** @type {Ref} */
      r.closest
    ));
    if (el && /** @type {Ref} */
    r.inner) el = el.querySelector(partSel(
      /** @type {Ref} */
      r.inner
    )) || el;
    return el;
  };
  const all = (r) => {
    const v = r ? io.resolve(r) : null;
    return Array.isArray(v) ? v : v ? [v] : [];
  };
  const send = (e) => {
    if (!dead && e) io.send(e);
  };
  const within = (box, el) => !!box && !!el && (box === el || box.contains(el));
  const viewOf = (el) => (
    /** @type {Window & typeof globalThis} */
    /** @type {Document} */
    el.ownerDocument.defaultView
  );
  function reducedMotion(el) {
    const win = viewOf(el);
    return !!win && typeof win.matchMedia === "function" && win.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function focusInitial(fx) {
    for (const s of fx.strategies) {
      const scope = s.within ? one(s.within) : null;
      if (s.within && !scope) continue;
      const excluded = ("exclude" in s && s.exclude ? s.exclude : []).flatMap(all);
      const usable = (el) => !el.disabled && el.type !== "hidden" && !el.closest("[hidden]") && !excluded.some((x) => within(x, el));
      let found = null;
      if (s.match === "autofocus") found = scope && scope.querySelector("[data-autofocus],[autofocus]");
      else if (s.match === "tabbable") found = scope && [...scope.querySelectorAll(TABBABLE)].find(usable);
      else if (s.match === "ref") found = all(s.ref).find((el) => (!scope || within(scope, el)) && usable(el));
      if (!found) continue;
      if (s.match === "ref" && s.makeFocusable && !found.matches(TABBABLE) && !found.hasAttribute("tabindex")) found.setAttribute("tabindex", "-1");
      found.focus();
      return;
    }
    const fb = one(fx.fallback);
    if (!fb) return;
    if (!fb.hasAttribute("tabindex") && fb.tagName !== "DIALOG") fb.setAttribute("tabindex", "-1");
    fb.focus({ preventScroll: !!fx.preventScroll });
  }
  function place(pop, anchor) {
    const win = viewOf(pop);
    if (win && win.CSS && win.CSS.supports && win.CSS.supports("anchor-name: --a")) return;
    const r = anchor.getBoundingClientRect(), p = pop.getBoundingClientRect(), vw = pop.ownerDocument.documentElement.clientWidth;
    let top = r.bottom + 4;
    if (top + p.height > (win ? win.innerHeight : Infinity) && r.top - p.height - 4 > 0) top = r.top - p.height - 4;
    pop.style.top = `${top}px`;
    pop.style.left = `${Math.max(8, Math.min(r.left, vw - p.width - 8))}px`;
  }
  function sameKindIn(modal, el) {
    const kind = el.getAttribute("data-cherrie");
    if (!kind) return null;
    return [...modal.querySelectorAll("[data-cherrie]")].find((x) => x !== el && x.getAttribute("data-cherrie") === kind) || null;
  }
  function restore(el) {
    const home = homes.get(el);
    if (!home) return;
    homes.delete(el);
    if (home.parent && home.parent.isConnected) home.parent.insertBefore(el, home.next && home.next.parentNode === home.parent ? home.next : null);
  }
  function moveInto(el, modal) {
    if (!homes.has(el)) homes.set(el, { parent: el.parentNode, next: el.nextSibling });
    const pop = (
      /** @type {HTMLElement} */
      el
    );
    const open = el.matches(":popover-open");
    if (open) pop.hidePopover();
    modal.appendChild(el);
    if (open) pop.showPopover();
    modal.addEventListener("close", function off() {
      modal.removeEventListener("close", off);
      if (dead || !modal.contains(el)) return;
      const wasOpen = el.matches(":popover-open");
      if (wasOpen) pop.hidePopover();
      const next = topModal(el.ownerDocument);
      if (next && next !== modal && !sameKindIn(next, el)) moveInto(el, next);
      else restore(el);
      if (wasOpen && el.isConnected && !el.matches(":popover-open")) pop.showPopover();
    });
  }
  function writeClipboard(win, text, ms = 1e3) {
    const nav = win && win.navigator;
    if (!(nav && nav.clipboard && nav.clipboard.writeText)) return Promise.reject(new Error("no clipboard"));
    return Promise.race([
      nav.clipboard.writeText(text),
      new Promise((_, no) => {
        setTimeout(() => {
          no(new Error("timeout"));
        }, ms);
      })
    ]);
  }
  function measure(el, css) {
    const r = el.getBoundingClientRect();
    const out = {
      offsetLeft: el.offsetLeft || 0,
      offsetTop: el.offsetTop || 0,
      offsetWidth: el.offsetWidth || 0,
      offsetHeight: el.offsetHeight || 0,
      rect: { top: r.top, bottom: r.bottom, left: r.left, right: r.right, width: r.width, height: r.height },
      scrollTop: el.scrollTop || 0,
      scrollLeft: el.scrollLeft || 0,
      scrollHeight: el.scrollHeight || 0,
      scrollWidth: el.scrollWidth || 0,
      clientHeight: el.clientHeight || 0,
      clientWidth: el.clientWidth || 0,
      css: (
        /** @type {Record<string, string>} */
        {}
      )
    };
    if (css && css.length) {
      const cs = viewOf(el).getComputedStyle(el);
      css.forEach((name) => {
        out.css[name] = cs.getPropertyValue(name).trim();
      });
    }
    return out;
  }
  function scrollState(box) {
    const pad = (el) => {
      const v = parseFloat(viewOf(el).getComputedStyle(el).scrollPaddingTop);
      return isNaN(v) ? 0 : v;
    };
    if ("nodeType" in box) {
      return { window: false, top: box.getBoundingClientRect().top, scrollPaddingTop: pad(box), scrollTop: box.scrollTop, scrollLeft: box.scrollLeft, clientHeight: box.clientHeight, clientWidth: box.clientWidth, scrollHeight: box.scrollHeight, scrollWidth: box.scrollWidth };
    }
    const de = box.document.documentElement;
    return { window: true, top: 0, scrollPaddingTop: pad(de), scrollTop: box.scrollY, scrollLeft: box.scrollX, clientHeight: box.innerHeight, clientWidth: de.clientWidth, scrollHeight: de.scrollHeight, scrollWidth: de.scrollWidth };
  }
  function scrollParent(el) {
    const win = viewOf(el);
    for (let p = el.parentElement; p; p = p.parentElement) {
      const o = win.getComputedStyle(p).overflowY;
      if (o === "auto" || o === "scroll") return p;
    }
    return win;
  }
  function stopWatch(id) {
    const off = watchers.get(id);
    if (off) {
      watchers.delete(id);
      off();
    }
  }
  function observe(fx) {
    stopWatch(fx.id);
    const targets = all(fx.target);
    const first = targets[0] || null;
    const offs = [];
    if (fx.on === "scroll") {
      const alt = !first && fx.orWindow ? one(fx.orWindow) : null;
      const win = first ? viewOf(first) : alt ? viewOf(alt) : null;
      const box = !first ? win : fx.scroller === "nearest" ? scrollParent(first) : fx.scroller === "window" ? win : first;
      if (!box) return;
      const fire = () => send({ ...fx.then, scroll: scrollState(box) });
      box.addEventListener("scroll", fire, { passive: true });
      offs.push(() => box.removeEventListener("scroll", fire));
      if (fx.initial !== false) fire();
    } else if (fx.on === "resize") {
      const win = first ? viewOf(first) : null;
      if (!win) return;
      const fire = () => send({ ...fx.then });
      if (typeof win.ResizeObserver === "function") {
        const ro = new win.ResizeObserver(fire);
        targets.forEach((el) => ro.observe(el));
        offs.push(() => ro.disconnect());
      }
      if (fx.viewport) {
        win.addEventListener("resize", fire);
        offs.push(() => win.removeEventListener("resize", fire));
      }
    } else if (fx.on === "tab-loop") {
      if (!first) return;
      const doc = first.ownerDocument;
      const onKey = (e) => {
        if (e.key !== "Tab") return;
        const items = [.../** @type {NodeListOf<HTMLElement>} */
        first.querySelectorAll(TABBABLE)].filter((el) => el.checkVisibility ? el.checkVisibility() : true);
        if (!items.length) return;
        const head = items[0], tail = items[items.length - 1], at = doc.activeElement;
        if (e.shiftKey && (at === head || at === first)) {
          e.preventDefault();
          tail.focus();
        } else if (!e.shiftKey && at === tail) {
          e.preventDefault();
          head.focus();
        }
      };
      first.addEventListener("keydown", onKey);
      offs.push(() => first.removeEventListener("keydown", onKey));
    } else if (fx.on === "media") {
      const win = first ? viewOf(first) : null;
      if (!win || typeof win.matchMedia !== "function") {
        send({ ...fx.then, matches: false });
        return;
      }
      if (!fx.query) return;
      const mq = win.matchMedia(fx.query);
      const fire = () => send({ ...fx.then, matches: mq.matches });
      mq.addEventListener("change", fire);
      offs.push(() => mq.removeEventListener("change", fire));
      fire();
    } else {
      throw new Error(`Cherrie headless: 모르는 지켜보기 ${fx.on}`);
    }
    watchers.set(fx.id, () => offs.forEach((f) => f()));
  }
  function run1(fx) {
    switch (fx.type) {
      case "focus": {
        const el = one(fx.target);
        if (!el) return;
        if (fx.onlyIfFocusIn) {
          const doc = el.ownerDocument, a = doc.activeElement;
          const ok = fx.orBody && (!a || a === doc.body) || fx.onlyIfFocusIn.some((r) => all(r).some((box) => within(box, a)));
          if (!ok) return;
        }
        el.focus({ preventScroll: !!fx.preventScroll });
        return;
      }
      case "focus-initial":
        focusInitial(fx);
        return;
      case "read-headings": {
        const base = one(fx.target);
        if (!base) return;
        const scope = fx.within ? one(fx.within) : base.ownerDocument;
        const heads = scope ? [...scope.querySelectorAll(fx.selector || "h2[id], h3[id]")] : [];
        const items = heads.map((h) => {
          const given = h.getAttribute("data-toc-label");
          let label = given !== null ? given.trim() : "";
          if (given === null) {
            const c = (
              /** @type {Element} */
              h.cloneNode(true)
            );
            c.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
            if (h.id) c.querySelectorAll("a[href]").forEach((a) => {
              const href = a.getAttribute("href") || "";
              let to = "";
              try {
                to = decodeURIComponent(href.slice(1));
              } catch (e) {
                to = "";
              }
              if (href.charAt(0) === "#" && to === h.id) a.remove();
            });
            label = (c.textContent || "").replace(/\s+/g, " ").trim();
          }
          return { id: h.id, label, level: Number(h.localName.charAt(1)) || 2 };
        }).filter((it) => it.id && it.label);
        send({ ...fx.then, items });
        return;
      }
      case "remember-focus": {
        const el = one(fx.target);
        const a = el ? el.ownerDocument.activeElement : null;
        if (a && a !== el.ownerDocument.body) remembered.set(fx.id, a);
        else remembered.delete(fx.id);
        return;
      }
      case "restore-focus": {
        const back = remembered.get(fx.id);
        remembered.delete(fx.id);
        const pref = fx.prefer ? one(fx.prefer) : null;
        const el = (pref && pref.isConnected ? pref : null) || (back && back.isConnected ? back : null);
        if (el && el.focus) el.focus({ preventScroll: !!fx.preventScroll });
        return;
      }
      case "show-modal": {
        const el = one(fx.target);
        if (el) watchModals(el.ownerDocument);
        if (el && !el.open) el.showModal();
        return;
      }
      case "close-modal": {
        const el = one(fx.target);
        if (el && el.open) el.close();
        return;
      }
      case "into-modal": {
        if (!io.ownsDom) return;
        const el = one(fx.target);
        if (!el) return;
        const modal = topModal(el.ownerDocument);
        if (modal && !modal.contains(el)) {
          const other = sameKindIn(modal, el);
          if (!other) moveInto(el, modal);
          else if (fx.handoff && io.sendTo && io.sendTo(other, fx.handoff)) send(fx.then);
        } else if (!modal && homes.has(el)) {
          if (el.matches(":popover-open")) el.hidePopover();
          restore(el);
        }
        return;
      }
      case "place": {
        if (!io.ownsDom) return;
        const box = one(fx.container);
        if (!box) return;
        const found = fx.before ? one(fx.before) : null;
        const before = found && found.parentElement === box ? found : null;
        all(fx.target).forEach((el) => {
          if (el.parentElement === box && el.nextElementSibling === before) return;
          box.insertBefore(el, before);
        });
        return;
      }
      case "show-popover": {
        const el = one(fx.target);
        if (!el) return;
        if (el.matches(":popover-open") && fx.raise && topModal(el.ownerDocument)) el.hidePopover();
        if (!el.matches(":popover-open")) el.showPopover();
        return;
      }
      case "hide-popover": {
        const el = one(fx.target);
        if (el && el.matches(":popover-open")) el.hidePopover();
        return;
      }
      case "exit": {
        const el = one(fx.target);
        if (!el || reducedMotion(el)) {
          send(fx.then);
          return;
        }
        let finished = false;
        const end = () => {
          if (finished) return;
          finished = true;
          exits.delete(end);
          el.removeEventListener("animationend", end);
          clearTimeout(t);
          send(fx.then);
        };
        el.addEventListener("animationend", end);
        const t = setTimeout(end, EXIT_FALLBACK_MS);
        exits.add(end);
        return;
      }
      case "scroll-top": {
        const el = one(fx.target);
        if (el) el.scrollTop = fx.top || 0;
        return;
      }
      case "pointer-capture": {
        const el = one(fx.target);
        if (!el) return;
        try {
          if (fx.release) el.releasePointerCapture(fx.pointerId);
          else el.setPointerCapture(fx.pointerId);
        } catch {
        }
        return;
      }
      case "scroll-into-view": {
        const n = one(fx.target);
        if (!n) return;
        const block = fx.block || "nearest";
        if (!fx.container) {
          n.scrollIntoView({ block, behavior: reducedMotion(n) ? "auto" : "smooth" });
          return;
        }
        const list = one(fx.container);
        if (!list) return;
        const m = fx.margin || 0;
        const top = n.offsetTop, bottom = top + n.offsetHeight;
        if (block === "center") list.scrollTop = Math.max(0, top - list.clientHeight / 2 + n.offsetHeight / 2);
        else if (block === "start") list.scrollTop = Math.max(0, top - m);
        else if (block === "end") list.scrollTop = Math.max(0, bottom - list.clientHeight + m);
        else if (top < list.scrollTop) list.scrollTop = top - m;
        else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight + m;
        return;
      }
      case "position": {
        const pop = one(fx.target), anchor = one(fx.anchor);
        if (pop && anchor) place(pop, anchor);
        return;
      }
      case "announce": {
        const el = one(fx.target);
        if (!el) return;
        el.textContent = "";
        const key = "\0announce";
        clearTimeout(timers.get(key));
        timers.set(key, setTimeout(() => {
          timers.delete(key);
          if (!dead) el.textContent = fx.text;
        }, 30));
        return;
      }
      case "emit": {
        const el = one(fx.target);
        if (!el) {
          send(fx.then);
          return;
        }
        const detail = {};
        Object.entries(fx.detail || {}).forEach(([k, v]) => {
          const isRef = (x) => x && typeof x === "object" && "$part" in x;
          if (isRef(v) && /** @type {any} */
          v.text) {
            const t = one(
              /** @type {Ref} */
              v
            );
            detail[k] = t ? t.innerText ?? t.textContent : "";
            return;
          }
          detail[k] = isRef(v) ? one(
            /** @type {Ref} */
            v
          ) : Array.isArray(v) && v.length && v.every(isRef) ? v.map(one) : v;
        });
        const init = { bubbles: true, cancelable: !!fx.cancelable };
        const ev = fx.native ? new Event(fx.name, init) : new CustomEvent(fx.name, { ...init, detail });
        const ok = el.dispatchEvent(ev);
        send(fx.cancelable && !ok ? fx.otherwise : fx.then);
        return;
      }
      case "timer": {
        clearTimeout(timers.get(fx.id));
        timers.set(fx.id, setTimeout(() => {
          timers.delete(fx.id);
          send(fx.then);
        }, fx.ms));
        return;
      }
      case "request-submit": {
        const el = one(fx.target);
        if (el && typeof el.requestSubmit === "function") el.requestSubmit();
        return;
      }
      case "autosize": {
        const el = one(fx.target);
        if (!el) return;
        el.style.height = "auto";
        el.style.height = `${el.scrollHeight}px`;
        return;
      }
      case "scroll-end": {
        const el = one(fx.target);
        if (!el) return;
        el.scrollTo({ top: el.scrollHeight, behavior: fx.smooth && !reducedMotion(el) ? "smooth" : "auto" });
        return;
      }
      case "observe-overflow": {
        const el = one(fx.target);
        stopWatch(fx.id);
        if (!el) return;
        const win = viewOf(el);
        const report = (reason) => send({
          type: fx.then,
          reason,
          scrollTop: el.scrollTop,
          scrollLeft: el.scrollLeft,
          scrollWidth: el.scrollWidth,
          scrollHeight: el.scrollHeight,
          clientWidth: el.clientWidth,
          clientHeight: el.clientHeight
        });
        const onScroll = () => report("scroll");
        el.addEventListener("scroll", onScroll, { passive: true });
        const ro = win && win.ResizeObserver ? new win.ResizeObserver(() => report("resize")) : null;
        if (ro) ro.observe(el);
        const watched = /* @__PURE__ */ new Set();
        const watchKids = () => {
          if (!ro || !fx.children) return;
          const now = new Set(Array.from(el.children));
          watched.forEach((c) => {
            if (!now.has(c)) {
              ro.unobserve(c);
              watched.delete(c);
            }
          });
          now.forEach((c) => {
            if (!watched.has(c)) {
              ro.observe(c);
              watched.add(c);
            }
          });
        };
        watchKids();
        const kidsMo = ro && fx.children && win && win.MutationObserver ? new win.MutationObserver(watchKids) : null;
        if (kidsMo) kidsMo.observe(el, { childList: true });
        const mo = fx.content && win && win.MutationObserver ? new win.MutationObserver((records) => {
          const grew = records.some((r) => r.type === "characterData" || Array.from(r.addedNodes).some((n) => n.nodeType === 1 || n.nodeType === 3 && !!(n.textContent || "").trim()));
          if (grew) report("content");
        }) : null;
        if (mo) mo.observe(el, { childList: true, subtree: true, characterData: true });
        watchers.set(fx.id, () => {
          el.removeEventListener("scroll", onScroll);
          if (ro) ro.disconnect();
          if (kidsMo) kidsMo.disconnect();
          if (mo) mo.disconnect();
        });
        report("start");
        return;
      }
      case "cancel-timer":
        clearTimeout(timers.get(fx.id));
        timers.delete(fx.id);
        return;
      case "listen-key": {
        const el = one(fx.target);
        if (!el || keyListeners.has(fx.id)) return;
        const doc = el.ownerDocument;
        const capture = !!fx.capture;
        const fn = (e) => {
          if (!fx.keys.includes(e.key)) return;
          if (fx.prevent) {
            e.preventDefault();
            e.stopPropagation();
          }
          send({ ...fx.then, key: e.key });
        };
        doc.addEventListener("keydown", fn, capture);
        keyListeners.set(fx.id, () => doc.removeEventListener("keydown", fn, capture));
        return;
      }
      case "clipboard": {
        const src = "from" in fx ? one(fx.from) : null;
        const at = src || ("target" in fx && fx.target ? one(fx.target) : null);
        const win = at ? viewOf(at) : (
          /** @type {any} */
          globalThis.window || null
        );
        const done = (ev) => {
          if (ev) send(ev);
        };
        if ("from" in fx && !src) {
          done(fx.otherwise);
          return;
        }
        writeClipboard(win, src ? lineText(src) : (
          /** @type {{ text: string }} */
          fx.text
        ), fx.timeout).then(() => done(fx.then), () => done(fx.otherwise));
        return;
      }
      case "select-text": {
        const el = one(fx.target);
        if (!el) return;
        if (typeof el.select === "function") {
          el.select();
          return;
        }
        const doc = el.ownerDocument, win = viewOf(el);
        const r = doc.createRange();
        r.selectNodeContents(el);
        const sel = win && win.getSelection();
        if (sel) {
          sel.removeAllRanges();
          sel.addRange(r);
        }
        return;
      }
      case "read-text": {
        const el = one(fx.target);
        const text = !el ? "" : typeof el.value === "string" && el.tagName !== "BUTTON" ? el.value : el.textContent || "";
        send({ ...fx.then, text });
        return;
      }
      case "measure":
        send({ ...fx.then, boxes: all(fx.target).map((el) => measure(el, fx.css)) });
        return;
      case "observe":
        observe(fx);
        return;
      case "unobserve":
        stopWatch(fx.id);
        return;
      case "validity":
        all(fx.target).forEach((el) => {
          if (typeof el.setCustomValidity === "function") el.setCustomValidity(fx.message || "");
        });
        return;
      case "replay":
        all(fx.target).map((t) => fx.closest && t.closest(fx.closest) || t).forEach((el) => {
          el.removeAttribute(fx.attr);
          if (reducedMotion(el)) return;
          void el.offsetWidth;
          el.setAttribute(fx.attr, "");
          el.addEventListener("animationend", function off() {
            el.removeAttribute(fx.attr);
            el.removeEventListener("animationend", off);
          });
        });
        return;
      case "select": {
        const el = one(fx.target);
        if (el && typeof el.select === "function") el.select();
        return;
      }
      case "pick": {
        if (fx.select) {
          const sel = fx.select;
          const among = fx.among ? marked.get(fx.among) || /* @__PURE__ */ new Set() : null;
          all(fx.target).flatMap((t) => [...t.querySelectorAll(sel)]).filter((el2) => !among || among.has(el2)).forEach((el2) => {
            if (!dead) el2.click();
          });
          return;
        }
        const el = one(fx.target);
        if (el) el.click();
        return;
      }
      case "mark": {
        const set = marked.get(fx.id) || /* @__PURE__ */ new Set();
        all(fx.target).forEach((t) => t.querySelectorAll(fx.select).forEach((el) => set.add(el)));
        marked.set(fx.id, set);
        return;
      }
      case "unmark":
        marked.delete(fx.id);
        return;
      case "warn":
        if (typeof console !== "undefined") console.warn(`Cherrie: ${fx.message}`);
        return;
      case "request": {
        const roots = fx.select ? all(fx.target).flatMap((t) => [...t.querySelectorAll(fx.select)]) : all(fx.target);
        roots.forEach((el) => {
          const View = el.ownerDocument.defaultView;
          if (View) el.dispatchEvent(new View.CustomEvent(REQUEST_EVENT, { detail: fx.event }));
        });
        return;
      }
      case "restore-default":
        all(fx.target).flatMap((t) => fx.select ? [...t.querySelectorAll(fx.select)] : [t]).forEach((el) => {
          if (!dead) restoreDefault(el, baseline);
        });
        return;
      case "move": {
        const into = one(fx.into);
        if (!into) return;
        all(fx.target).forEach((el) => {
          const node = movable(el);
          if (!node || !moveMarked(node, into)) return;
          moved.add(node);
          let host = into;
          while (host && !("showModal" in host)) host = host.parentElement;
          if (host) hosts.set(node, host);
          else hosts.delete(node);
        });
        return;
      }
      case "move-back":
        all(fx.target).forEach((el) => {
          const node = movable(el) || el;
          moveBack(node);
          moved.delete(node);
          hosts.delete(node);
        });
        return;
      case "fill": {
        const el = (
          /** @type {any} */
          one(fx.target)
        );
        if (!el || !("value" in el)) return;
        const desc = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), "value");
        if (desc && desc.set) desc.set.call(el, fx.value);
        else el.value = fx.value;
        const View = el.ownerDocument.defaultView;
        el.dispatchEvent(new View.Event("input", { bubbles: true }));
        el.dispatchEvent(new View.Event("change", { bubbles: true }));
        return;
      }
      case "measure-into": {
        const item = one(fx.target), box = one(fx.into);
        if (!item || !box || !item.offsetWidth) return;
        const ir = item.getBoundingClientRect(), rr = box.getBoundingClientRect();
        const exact = Math.abs(ir.width - item.offsetWidth) <= 1;
        if (fx.vars.left) box.style.setProperty(fx.vars.left, `${exact ? ir.left - rr.left - box.clientLeft + box.scrollLeft : item.offsetLeft}px`);
        if (fx.vars.width) box.style.setProperty(fx.vars.width, `${exact ? ir.width : item.offsetWidth}px`);
        if (fx.reveal && box.scrollWidth > box.clientWidth) {
          const win = viewOf(box);
          if (!win) return;
          const cs = win.getComputedStyle(box);
          const edge = (scrollPad, pad) => {
            const sp = parseFloat(scrollPad);
            return Number.isFinite(sp) ? sp : Math.max(8, parseFloat(pad) || 0);
          };
          const padStart = edge(cs.scrollPaddingInlineStart, cs.paddingInlineStart);
          const padEnd = edge(cs.scrollPaddingInlineEnd, cs.paddingInlineEnd);
          const left = item.offsetLeft, right = left + item.offsetWidth;
          if (left - padStart < box.scrollLeft) box.scrollLeft = left - padStart;
          else if (right + padEnd > box.scrollLeft + box.clientWidth) box.scrollLeft = right + padEnd - box.clientWidth;
        }
        return;
      }
      case "observe-resize": {
        const prev = watchers.get(fx.id);
        if (prev) prev();
        const els = fx.targets.flatMap(all);
        if (!els.length) {
          watchers.delete(fx.id);
          return;
        }
        const win = viewOf(els[0]);
        const doc = els[0].ownerDocument;
        const ping = () => send(fx.then);
        const ro = win && win.ResizeObserver ? new win.ResizeObserver(ping) : null;
        if (ro) els.forEach((el) => ro.observe(el));
        const fonts = doc.fonts;
        let live = true;
        if (fonts && fonts.ready) fonts.ready.then(() => {
          if (live) ping();
        });
        if (fonts && fonts.addEventListener) fonts.addEventListener("loadingdone", ping);
        watchers.set(fx.id, () => {
          live = false;
          if (ro) ro.disconnect();
          if (fonts && fonts.removeEventListener) fonts.removeEventListener("loadingdone", ping);
        });
        return;
      }
      case "watch-overflow": {
        const el = one(fx.target);
        const prev = watchers.get(fx.id);
        if (prev) prev();
        if (!el) {
          watchers.delete(fx.id);
          return;
        }
        const SLACK = 8;
        const measure2 = () => {
          const max = el.scrollWidth - el.clientWidth;
          const x = Math.abs(el.scrollLeft);
          const start = max > SLACK && x > 1, end = max > SLACK && x < max - 1;
          if (start !== el.hasAttribute("data-overflow-start")) el.toggleAttribute("data-overflow-start", start);
          if (end !== el.hasAttribute("data-overflow-end")) el.toggleAttribute("data-overflow-end", end);
        };
        const win = viewOf(el);
        const ro = win && win.ResizeObserver ? new win.ResizeObserver(measure2) : null;
        if (ro) {
          ro.observe(el);
          [...el.children].forEach((c) => ro.observe(c));
        }
        el.addEventListener("scroll", measure2, { passive: true });
        measure2();
        watchers.set(fx.id, () => {
          if (ro) ro.disconnect();
          el.removeEventListener("scroll", measure2);
        });
        return;
      }
      case "fit": {
        const box = one(fx.container);
        if (!box) return;
        const items = all(fx.items), along = fx.alongside ? all(fx.alongside) : [], reserve = fx.reserve ? one(fx.reserve) : null;
        items.forEach((el) => {
          el.hidden = false;
        });
        along.forEach((el) => {
          el.hidden = false;
        });
        if (reserve) reserve.hidden = false;
        const over = () => box.scrollWidth > box.clientWidth + 1;
        let count = 0;
        if (over()) {
          for (let i = items.length - 1; i >= (fx.keep || 0) && over(); i--) {
            items[i].hidden = true;
            if (along[i - 1]) along[i - 1].hidden = true;
            count++;
          }
        }
        if (reserve && !count) reserve.hidden = true;
        send({ ...fx.then, count });
        return;
      }
      case "set-prop":
        all(fx.target).forEach((el) => {
          if (el[fx.prop] !== fx.value) asOwnWrite(() => {
            el[fx.prop] = fx.value;
          });
        });
        return;
      case "place-point": {
        const el = one(fx.target);
        if (!el) return;
        const m = fx.margin === void 0 ? 8 : fx.margin;
        let x = fx.x || 0, y = fx.y || 0;
        const at = fx.at ? one(fx.at) : null;
        if (at) {
          const r = at.getBoundingClientRect();
          x = r.left + Math.min(r.width / 2, 48);
          y = r.bottom;
        }
        const win = viewOf(el);
        el.style.left = "0px";
        el.style.top = "0px";
        const w = el.offsetWidth, h = el.offsetHeight, vw = win ? win.innerWidth : Infinity, vh = win ? win.innerHeight : Infinity;
        let left = x, top = y, flipX = false, flipY = false;
        if (left + w > vw - m) {
          left = x - w;
          flipX = true;
        }
        if (top + h > vh - m) {
          top = y - h;
          flipY = true;
        }
        el.style.left = `${Math.max(m, left)}px`;
        el.style.top = `${Math.max(m, top)}px`;
        send({ ...fx.then, flipX, flipY, x, y });
        return;
      }
      case "measure-fit": {
        const el = one(fx.target);
        if (!el) return;
        const m = fx.margin === void 0 ? 8 : fx.margin;
        const win = viewOf(el);
        const vw = win ? win.innerWidth : Infinity, vh = win ? win.innerHeight : Infinity;
        const r = el.getBoundingClientRect();
        const flip = r.right > vw - m;
        let shift = 0;
        if (r.bottom > vh - m) shift = vh - m - r.bottom;
        if (r.top + shift < m) shift = m - r.top;
        send({ ...fx.then, flip, shift });
        return;
      }
      case "listen": {
        const prev = listeners.get(fx.id);
        if (prev) prev();
        const base = one(fx.target);
        if (!base) return;
        const doc = base.ownerDocument;
        const where = fx.on === "window" ? doc.defaultView : doc;
        if (!where) return;
        const fn = (e) => {
          if (fx.outside && all(fx.target).some((box) => within(box, e.target))) return;
          if (fx.key) {
            if (String(e.key).toLowerCase() !== fx.key.key || e.altKey || e.shiftKey || e.isComposing) return;
            if (fx.key.mod && !(e.metaKey || e.ctrlKey)) return;
          }
          if (fx.prevent) e.preventDefault();
          send(fx.then);
        };
        fx.events.forEach((n) => where.addEventListener(n, fn, !!fx.capture));
        const win = doc.defaultView;
        const onMsg = (e) => {
          if (!e.data || e.data.type !== "armatura:shortcut" || !fx.key || e.data.key !== fx.key.key) return;
          if (![...doc.querySelectorAll("iframe")].some((f) => f.contentWindow === e.source)) return;
          send(fx.then);
        };
        if (fx.frames && fx.key && win) win.addEventListener("message", onMsg);
        listeners.set(fx.id, () => {
          fx.events.forEach((n) => where.removeEventListener(n, fn, !!fx.capture));
          if (fx.frames && fx.key && win) win.removeEventListener("message", onMsg);
          listeners.delete(fx.id);
        });
        return;
      }
      case "unlisten": {
        const offKey = keyListeners.get(fx.id);
        if (offKey) {
          offKey();
          keyListeners.delete(fx.id);
        }
        const off = listeners.get(fx.id);
        if (off) off();
        return;
      }
      case "navigate": {
        const win = typeof window !== "undefined" ? window : null;
        if (win && fx.href) win.location.assign(fx.href);
        return;
      }
      default:
        throw new Error(`Cherrie headless: 모르는 효과 ${/** @type {any} */
        fx.type}`);
    }
  }
  return {
    /** @param {Effect[]} effects */
    run(effects) {
      effects.forEach(run1);
    },
    destroy() {
      dead = true;
      timers.forEach((t) => clearTimeout(t));
      timers.clear();
      keyListeners.forEach((off) => off());
      keyListeners.clear();
      exits.clear();
      [...watchers.keys()].forEach(stopWatch);
      [...listeners.values()].forEach((off) => off());
      remembered.clear();
      const open = new Set([...hosts.values()].filter((d) => (
        /** @type {HTMLDialogElement} */
        d.open
      )));
      moved.forEach((el) => moveBack(el));
      moved.clear();
      hosts.clear();
      marked.clear();
      open.forEach((d) => {
        if (d.isConnected) d.close();
      });
    }
  };
}
