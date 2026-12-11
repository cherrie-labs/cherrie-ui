/* 생성물 — 고치지 않는다. 원천: src/headless/core/dialog.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ref, bundle, iconSlot, idFor, privateShared } from "./machine.js";
import { createStack } from "./stack.js";
import { particle } from "./text.js";
export const DIALOG_PARTS = {
  /** <dialog>. 화면을 덮는 막이기도 하다 */
  root: { find: [{ self: true }], tag: "dialog" },
  /** 여는 단추. 문서 어디에 있어도 된다 */
  opener: { find: [{ opener: "data-cherrie-open" }], many: true, read: { haspopup: { attr: "aria-haspopup" } }, tag: "button" },
  /** 닫는 단추(머리의 X, 발의 취소 등 data-cherrie-close 가 달린 모든 요소) */
  closer: { find: [{ attr: "data-cherrie-close" }], many: true, tag: "button" },
  /** 상자. 찾지 못하면 뿌리를 상자로 본다 */
  panel: { find: [{ role: ["dialog", "alertdialog", "document"] }, { part: true }, { self: true }], tag: "div" },
  /** 제목(뿌리의 aria-labelledby 가 가리키는 요소) */
  title: { find: [{ idref: "aria-labelledby" }], tag: "h2" },
  /** 위험 확인의 취소 단추. 첫 초점이 간다. 클래스·닫는 단추 여부·자리는 보지 않는다 */
  cancel: { find: [{ part: true }], tag: "button" },
  /** 머리의 X 단추. 첫 초점 후보에서 뺀다. 닫는 단추이기도 하다(바닐라 마크업은 data-cherrie-close 도 단다) */
  close: { find: [{ part: true }], tag: "button", also: ["closer"] },
  /** 몸·발. 첫 초점을 몸 → 발 순으로 찾는다. 서랍은 열 때 몸을 맨 위로 되돌린다 */
  body: { find: [{ part: true }], tag: "div" },
  footer: { find: [{ part: true }], tag: "div" },
  /** 머리. 제목이 없을 때(aria-label 로 이름을 단 서랍) 돌아가기 단추의 자리다 */
  head: { find: [{ part: true }], tag: "div" },
  /** 둘째 단 서랍부터 머리 맨 앞에 두는 「← 아래 단 제목」 단추(연결 층이 만든다). 제목의 부모 → 머리 → 상자 차례로 자리를 찾는다 */
  back: {
    generate: {
      tag: "button",
      near: "title",
      up: 1,
      where: "prepend",
      fallback: [{ near: "head", where: "prepend" }, { near: "panel", where: "prepend" }]
    }
  }
};
export const DIALOG_CONTROLS = {
  open: { type: "boolean", get: (s) => s.status === "open", set: (v) => ({ type: v ? "open" : "close" }), normalize: (v) => !!v }
};
function makeSpec(name, variant) {
  return {
    name,
    parts: DIALOG_PARTS,
    options: {
      // 위험 확인: 뿌리(<dialog>) 또는 상자의 role=alertdialog. 위험 단추의 클래스는 읽지 않는다
      alert: { any: [{ attr: "role", equals: "alertdialog" }, { part: "panel", attr: "role", equals: "alertdialog" }] },
      variant: { attr: "data-variant", default: variant },
      // 좁은 화면에서 바닥 시트 꼴로 뜨는 대화상자(디자인의 cherrie-overlay--sheet 와 함께 단다). 코어가 뿌리에 data-sheet-form 으로 다시 적어(FilterBar 의 data-sheet 와 다른 속성),
      // 안의 부품(Select)이 클래스를 읽지 않고 「이미 시트 안」을 안다. React 는 <Dialog sheet>
      sheet: { attr: "data-sheet-form", present: true },
      // 브라우저의 실제 열림(open 속성). 앱이 showModal()·close() 를 직접 불러도 따라간다
      open: { attr: "open", present: true }
    },
    controls: DIALOG_CONTROLS,
    create: (init) => createDialog(init)
  };
}
export const dialog = makeSpec("dialog", "dialog");
export const drawer = makeSpec("drawer", "drawer");
export function createDialog(init, tweak = {}) {
  const holder = { machine: (
    /** @type {any} */
    null
  ) };
  const def = dialogDef(init, holder, tweak);
  holder.machine = createMachine(def);
  return holder.machine;
}
export function dialogDef(init, holder, tweak = {}) {
  const eventBase = `cherrie-${init.name}`;
  const variant = init.options.variant === "drawer" ? "drawer" : "dialog";
  const stackId = idFor(init, "layer");
  const isDrawer = variant === "drawer";
  const shared = init.shared || privateShared();
  const stack = isDrawer ? shared("cherrie:drawer-stack", () => createStack(3)) : null;
  const ext = tweak.extend || {};
  const initial = {
    status: init.options.open ? "open" : "closed",
    variant,
    alert: !!init.options.alert,
    sheet: !!init.options.sheet,
    label: init.label || "",
    openers: Object.fromEntries((init.items.opener || []).map((it) => [it.key, { haspopup: (
      /** @type {string} */
      it.haspopup
    ) }])),
    backdropDown: false,
    pos: null,
    ...ext.state || {}
  };
  const entry = (s) => ({ id: stackId, label: s.label, close: () => holder.machine.send({ type: "close" }) });
  const position = () => {
    const p = stack ? stack.position(stackId) : null;
    return p && { level: p.level, depth: p.depth, below: p.below && { label: p.below.label } };
  };
  const panel = ref("panel"), closer = ref("closer"), close = ref("close");
  function initialFocus(state) {
    if (ext.focus) return ext.focus(state);
    if (isDrawer) {
      return { type: "focus-initial", strategies: [{ match: "autofocus", within: panel }], fallback: panel, preventScroll: true };
    }
    const strategies = [{ match: "autofocus", within: panel }];
    if (tweak.first) strategies.push({ match: "ref", ref: tweak.first, within: panel });
    if (state.alert) {
      strategies.push({ match: "ref", ref: ref("cancel"), within: panel });
      return { type: "focus-initial", strategies, fallback: panel };
    }
    strategies.push({ match: "tabbable", within: ref("body") });
    strategies.push({ match: "tabbable", within: ref("footer") });
    strategies.push({ match: "tabbable", within: panel, exclude: [close] });
    return { type: "focus-initial", strategies, fallback: panel };
  }
  function openIt(s, fx, external) {
    if (!external) fx.push({ type: "show-modal", target: ref("root") });
    if (isDrawer) fx.push({ type: "scroll-top", target: ref("body") });
    fx.push(initialFocus(s));
    fx.push({ type: "emit", target: ref("root"), name: `${eventBase}:open` });
    return { ...s, status: "open", backdropDown: false, pos: null };
  }
  function transition(s, e, fx) {
    return ext.transition ? ext.transition(s, e, fx, (ev, st) => baseTransition(st || s, ev || e, fx)) : baseTransition(s, e, fx);
  }
  function baseTransition(s, e, fx) {
    switch (e.type) {
      case "open": {
        if (s.status !== "closed") return s;
        if (isDrawer && stack && (stack.full() || stack.has(stackId))) return s;
        return openIt(s, fx, false);
      }
      case "close": {
        if (s.status !== "open") return s;
        fx.push({ type: "exit", target: ref("root"), then: { type: "exit-done" } });
        return { ...s, status: "closing", backdropDown: false, pos: null };
      }
      case "exit-done": {
        if (s.status !== "closing") return s;
        fx.push({ type: "close-modal", target: ref("root") });
        return { ...s, status: "closed" };
      }
      case "native-close": {
        fx.push({ type: "emit", target: ref("root"), name: `${eventBase}:close` });
        return s.status === "closed" ? s : { ...s, status: "closed", pos: null };
      }
      case "backdrop-down":
        return s.backdropDown === e.self ? s : { ...s, backdropDown: !!e.self };
      case "backdrop-click": {
        const hit = s.backdropDown && e.self;
        const next = s.backdropDown ? { ...s, backdropDown: false } : s;
        return hit ? transition(next, { type: "close", via: "backdrop" }, fx) : next;
      }
      case "stack": {
        if (s.status !== "open") return s;
        const pos = position();
        return JSON.stringify(pos) === JSON.stringify(s.pos) ? s : { ...s, pos };
      }
      case "$items": {
        if (e.part !== "opener") return s;
        const items = (
          /** @type {Array<{key: string, haspopup?: string}>} */
          e.items
        );
        return { ...s, openers: Object.fromEntries(items.map((it) => [it.key, { haspopup: it.haspopup }])) };
      }
      case "$options": {
        const o = (
          /** @type {any} */
          e.options
        );
        const next = { ...s, alert: !!o.alert, sheet: !!o.sheet };
        if (o.open === true && s.status === "closed") return openIt(next, fx, true);
        if (o.open === false && s.status !== "closed") {
          return { ...next, status: "closed", pos: null, backdropDown: false };
        }
        return next;
      }
      case "$label":
        return e.label === s.label ? s : { ...s, label: String(e.label || "") };
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    const base = baseProps(s, part, key, send);
    return ext.props ? ext.props(s, part, key, send, base) : base;
  }
  function baseProps(s, part, key, send) {
    switch (part) {
      case "root": {
        const pos = s.pos;
        const attrs = {
          "data-open": flag(s.status !== "closed"),
          "data-closing": flag(s.status === "closing"),
          "data-sheet-form": flag(!!s.sheet)
        };
        let style;
        if (isDrawer) {
          attrs["data-level"] = pos ? String(pos.level) : s.status === "closing" ? void 0 : null;
          attrs["data-under"] = flag(pos && pos.depth > 0);
          style = { "--_depth": pos ? String(pos.depth) : null };
        }
        return bundle(attrs, {
          // Esc. 코어가 닫힘으로 아는 동안(앱이 연 것을 아직 따라잡지 못함)은 막지 않고 브라우저가 닫게 둔다
          cancel: (ev) => {
            if (s.status === "closed") return;
            ev.preventDefault();
            send({ type: "close", via: "esc" });
          },
          // 받지 않을 Esc(닫을 수 없는 하단 시트)는 keydown 에서 막는다. 막지 않으면 브라우저의 close watcher 가 돌고,
          // Chrome 은 사용자 활성화 없이 거듭 온 Esc 의 cancel 을 취소할 수 없게 내어 대화상자가 닫힌다(옛 하단 시트와 같다).
          // 안에 열린 popover 가 있으면 막지 않는다(그 popover 가 먼저 닫힌다). 받을지는 전이를 버리는 효과 목록으로 미리 돌려 본다
          keydown: (ev, info) => {
            if (ev.key !== "Escape" || s.status !== "open" || info.popoverInside) return;
            if (transition(s, { type: "close", via: "esc" }, []) === s) ev.preventDefault();
          },
          close: () => send({ type: "native-close" }),
          pointerdown: (ev, info) => send({ type: "backdrop-down", self: info.self }),
          click: (ev, info) => send({ type: "backdrop-click", self: info.self })
        }, style);
      }
      case "opener": {
        const o = key && s.openers[key] || {};
        const exp = tweak.expanded ? { "aria-expanded": s.status === "open" ? "true" : "false", "data-expanded": flag(s.status === "open") } : {};
        return bundle({ "aria-haspopup": o.haspopup || "dialog", ...exp }, {
          click: (ev) => {
            ev.preventDefault();
            send({ type: "open" });
          }
        });
      }
      case "closer":
        return bundle({}, { click: () => send({ type: "close" }) });
      case "back": {
        const pos = s.pos;
        if (!pos || !pos.below) return null;
        const below = pos.below.label || "이전";
        return bundle({ type: "button", "data-cherrie-part": "back", "aria-label": `${particle(below, "으로/로")} 돌아가기` }, {
          click: () => send({ type: "close" })
        });
      }
      default:
        if (tweak.closeOn && tweak.closeOn.includes(part)) return bundle({}, { click: () => send({ type: "close" }) });
        return bundle();
    }
  }
  function children(s, part) {
    if (part !== "back") return void 0;
    const pos = s.pos;
    if (!pos || !pos.below) return void 0;
    return [iconSlot("arrow-left"), { tag: "span", children: [pos.below.label || "이전"] }];
  }
  function after(prev, next, send) {
    if (!stack) return;
    const was = prev.status === "open", now = next.status === "open";
    if (!was && now) {
      if (!stack.has(stackId)) stack.push(entry(next));
      send({ type: "stack" });
    } else if (was && !now) {
      if (next.status === "closing") stack.above(stackId).forEach((x) => x.close());
      stack.remove(stackId);
    }
  }
  return {
    initial,
    transition,
    props,
    children,
    after,
    controls: { ...DIALOG_CONTROLS, ...ext.controls || {} },
    // 브라우저가 이미 닫았다는 알림. 제어 중이어도 버리지 않는다(연결 층이 부모에게 알리고 부모 값으로 되돌린다)
    facts: ["native-close"],
    /** @param {Send} send @param {() => ExtState} get */
    api: (send, get) => ({
      open: () => send({ type: "open" }),
      close: () => send({ type: "close" }),
      ...ext.api ? ext.api(send, get) : {}
    }),
    onDestroy: () => {
      if (stack) stack.remove(stackId);
    },
    // 쌓임 기록 구독은 붙일 때 한다. 처음부터 열려 있던 서랍은 이때 쌓임에 넣는다
    /** @param {Send} send @param {() => ExtState} get */
    onConnect: (send, get) => {
      if (!stack) return () => {
      };
      const off = stack.subscribe(() => send({ type: "stack" }));
      if (get().status === "open" && !stack.has(stackId)) stack.push(entry(get()));
      send({ type: "stack" });
      return () => {
        off();
        stack.remove(stackId);
      };
    }
  };
}
