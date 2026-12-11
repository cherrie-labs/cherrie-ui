/* Dialog — 모달 대화상자. 같은 기계가 서랍(drawer)도 맡는다. DOM 을 모른다.
   뿌리는 <dialog> 다. 여는 단추는 data-cherrie-open="뿌리 id", 닫는 단추는 data-cherrie-close.
   바깥 비활성·Tab 가두기·연 요소로 초점 복귀는 브라우저(showModal)가 한다. 코어는 그 요청만 낸다.

   상태: closed → open → closing → closed. closing 동안 뿌리에 data-closing 이 붙고, 나가는 움직임이 끝나면 닫는다.
   변형: role="alertdialog"(위험 확인, 뿌리나 상자에) — 첫 초점이 취소 부위(data-cherrie-part="cancel")로 가고, 없으면 상자 자체로 간다. variant "drawer" — 첫 초점이 패널 자체이고 세 단까지 쌓인다.
   원천은 브라우저다: 앱이 showModal()·close() 를 직접 불러도, 마크업이 처음부터 open 이어도 코어가 그 열림을 따른다($options.open).
   서랍의 쌓임 기록은 연결 층이 준 공유 저장소(init.shared)의 "cherrie:drawer-stack" 에 있고, 구독은 connect() 때 한다. */

import { createMachine, flag, ref, bundle, iconSlot, idFor, privateShared } from "./machine.js";
import { createStack } from "./stack.js";
import { particle } from "./text.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").PropBundle} PropBundle */
/** @typedef {import("./contract").FocusStrategy} FocusStrategy */
/** @typedef {import("./contract").AttrValue} AttrValue */
/** @typedef {(e: MachineEvent) => void} Send */

/**
 * @typedef {{
 *   status: "closed" | "open" | "closing",
 *   variant: "dialog" | "drawer",
 *   alert: boolean,
 *   alertPanel: boolean,
 *   sheet: boolean,
 *   label: string,
 *   openers: Record<string, { haspopup?: string }>,
 *   backdropDown: boolean,
 *   pos: { level: number, depth: number, below: { label: string } | null } | null,
 * }} DialogState
 */

/**
 * 명령형 API
 * @typedef {{ open: () => void, close: () => void }} DialogApi
 */
/**
 * 사건(cherrie-<이름>:<사건>)과 detail. 서랍·명령 팔레트처럼 이 기계를 쓰는 부품도 같은 사건을 자기 이름으로 낸다
 * @typedef {{ open: {}, close: {} }} DialogEvents
 */

/** @type {Record<string, import("./contract").PartSpec>} */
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
  /** 위험 확인의 취소 단추. 첫 초점이 간다. 클래스·닫는 단추 여부·자리는 보지 않는다. 누르면 닫는다(data-cherrie-close 를 함께 달지 않아도 된다) */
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
      tag: "button", near: "title", up: 1, where: "prepend",
      fallback: [{ near: "head", where: "prepend" }, { near: "panel", where: "prepend" }]
    }
  }
};

/** @type {Record<string, import("./contract").ControlSpec<DialogState>>} 제어 값 open. 닫히는 중은 열림이 아니다(부모가 다시 열면 닫힘이 끝난 뒤 연다) */
export const DIALOG_CONTROLS = {
  open: { type: "boolean", get: s => s.status === "open", set: v => ({ type: v ? "open" : "close" }), normalize: v => !!v }
};

/**
 * Dialog 기계 위에 덧대는 것. 열고 닫기·첫 초점·쌓임·Esc 는 Dialog 가 맡고, 덧댄 쪽은 자기 상태 칸만 다룬다.
 * 덧댄 쪽의 상태는 Dialog 상태에 자기 칸을 더한 것이다(ExtState). 함수는 메서드 꼴로 적어, 덧댄 쪽이 더 좁은 자기 상태 타입으로 받을 수 있게 한다.
 * @typedef {DialogState & Record<string, unknown>} ExtState
 * @typedef {{
 *   state?: Record<string, unknown>,
 *   transition?(s: ExtState, e: MachineEvent, fx: Effect[], base: (e?: MachineEvent, s?: ExtState) => ExtState): ExtState,
 *   props?(s: ExtState, part: string, key: string | undefined, send: Send, base: PropBundle | null): PropBundle | null,
 *   focus?(s: ExtState): Effect,
 *   api?(send: Send, get: () => ExtState): Record<string, (...args: never[]) => unknown>,
 *   controls?: Record<string, import("./contract").ControlSpec<ExtState>>,
 * }} DialogExtension
 *   transition: base() 가 Dialog 의 전이다(인자 없이 부르면 받은 사건·상태로, base(사건, 상태)면 그것으로). 부를지, 부른 뒤 무엇을 더할지 덧댄 쪽이 정한다.
 *   Esc 와 막 누르기의 닫기 요청에는 via("esc"·"backdrop")가 붙는다(닫을 수 없는 시트가 가른다).
 *   props: base 는 Dialog 가 낸 속성 묶음이다. focus: 첫 초점 규칙을 바꾼다. controls: open 말고 더 두는 제어 값(명세의 controls 와 같게)
 */

/**
 * @param {string} name
 * @param {"dialog" | "drawer"} variant
 * @returns {import("./contract").ComponentSpec<DialogApi, DialogEvents>}
 */
function makeSpec(name, variant) {
  return {
    name,
    parts: DIALOG_PARTS,
    options: {
      // 위험 확인: 뿌리(<dialog>) 또는 상자의 role=alertdialog. 위험 단추의 클래스는 읽지 않는다
      alert: { any: [{ attr: "role", equals: "alertdialog" }, { part: "panel", attr: "role", equals: "alertdialog" }] },
      // 상자가 role=alertdialog 를 이미 달았는가. 달았으면 뿌리에 같은 역할을 겹쳐 적지 않는다(아래 root 의 role)
      alertPanel: { part: "panel", attr: "role", equals: "alertdialog", internal: true },
      variant: { attr: "data-variant", default: variant, propType: '"dialog" | "drawer"' },
      // 좁은 화면에서 바닥 시트 꼴로 뜨는 대화상자(디자인의 cherrie-overlay--sheet 와 함께 단다). 코어가 뿌리에 data-sheet-form 으로 다시 적어(FilterBar 의 data-sheet 와 다른 속성),
      // 안의 부품(Select)이 클래스를 읽지 않고 「이미 시트 안」을 안다. React 는 <Dialog sheet>
      sheet: { attr: "data-sheet-form", present: true },
      // 브라우저의 실제 열림(open 속성). 앱이 showModal()·close() 를 직접 불러도 따라간다
      open: { attr: "open", present: true }
    },
    controls: DIALOG_CONTROLS,
    create: init => createDialog(init)
  };
}

export const dialog = makeSpec("dialog", "dialog");
export const drawer = makeSpec("drawer", "drawer");

/**
 * @param {MachineInit} init
 * @param {DialogTweak} [tweak] 같은 기계를 쓰는 다른 부품(MobileNav 의 전체 화면 메뉴)의 차이
 */
export function createDialog(init, tweak = {}) {
  const holder = { machine: /** @type {any} */ (null) };
  const def = dialogDef(init, holder, tweak);
  holder.machine = createMachine(def);
  return holder.machine;
}

/**
 * 같은 기계를 쓰는 다른 부품의 차이.
 *   first: data-autofocus 다음의 첫 초점 후보(MobileNav 의 전체 화면 메뉴), closeOn: 누르면 닫는 부위(메뉴 안 링크),
 *   expanded: 여는 단추에 aria-expanded + data-expanded 를 단다,
 *   extend: 열고 닫기는 그대로 두고 상태·전이·속성·API 를 덧대는 부품(BottomSheet 의 높이 단계와 끌기)
 * @typedef {{ first?: import("./contract").Ref, closeOn?: string[], expanded?: boolean, extend?: DialogExtension }} DialogTweak
 */

/**
 * 대화상자 기계의 정의(createMachine 에 넘길 것). 다른 부품(CommandPalette)이 전이·속성을 감싸 쓴다.
 * holder.machine 은 만든 기계를 담는다(서랍 쌓임이 다른 단을 닫을 때 쓴다).
 * 알리는 사건 이름은 cherrie-<init.name>:open·close 다(감싸 쓰는 부품의 이름이 그대로 들어간다)
 * @param {MachineInit} init
 * @param {{ machine: any }} holder
 * @param {DialogTweak} [tweak]
 */
export function dialogDef(init, holder, tweak = {}) {
  const eventBase = `cherrie-${init.name}`;
  const variant = init.options.variant === "drawer" ? "drawer" : "dialog";
  const stackId = idFor(init, "layer");
  const isDrawer = variant === "drawer";
  const shared = init.shared || privateShared();
  /** 서랍만 쓴다. 연결 층 하나에 기록 하나 */
  const stack = isDrawer ? shared("cherrie:drawer-stack", () => createStack(3)) : null;
  const ext = tweak.extend || {};

  /** @type {ExtState} */
  const initial = {
    status: init.options.open ? "open" : "closed",
    variant,
    alert: !!init.options.alert,
    alertPanel: !!init.options.alertPanel,
    sheet: !!init.options.sheet,
    label: init.label || "",
    openers: Object.fromEntries((init.items.opener || []).map(it => [it.key, { haspopup: /** @type {string} */ (it.haspopup) }])),
    backdropDown: false,
    pos: null,
    ...(ext.state || {})
  };

  /** 쌓임 기록의 항목 @param {DialogState} s */
  const entry = s => ({ id: stackId, label: s.label, close: () => holder.machine.send({ type: "close" }) });
  /** 쌓임에서 이 단의 자리(상태에 담을 수 있게 값만 뽑는다) */
  const position = () => {
    const p = stack ? stack.position(stackId) : null;
    return p && { level: p.level, depth: p.depth, below: p.below && { label: p.below.label } };
  };

  const panel = ref("panel"), closer = ref("closer"), close = ref("close");

  /** 첫 초점 규칙 @param {ExtState} state @returns {Effect} */
  function initialFocus(state) {
    if (ext.focus) return ext.focus(state);
    if (isDrawer) {
      // 서랍: data-autofocus 가 없으면 패널 자체. 본문 아래쪽 조작부로 가며 본문이 스크롤된 채 열리지 않게 한다
      return { type: "focus-initial", strategies: [{ match: "autofocus", within: panel }], fallback: panel, preventScroll: true };
    }
    /** @type {FocusStrategy[]} */
    const strategies = [{ match: "autofocus", within: panel }];
    if (tweak.first) strategies.push({ match: "ref", ref: tweak.first, within: panel });
    if (state.alert) {
      // 위험 확인: data-autofocus → 취소 부위 → 상자 자체. 어떤 단추에도 초점을 주지 않는다
      strategies.push({ match: "ref", ref: ref("cancel"), within: panel });
      return { type: "focus-initial", strategies, fallback: panel };
    }
    strategies.push({ match: "tabbable", within: ref("body") });
    strategies.push({ match: "tabbable", within: ref("footer") });
    strategies.push({ match: "tabbable", within: panel, exclude: [close] });
    return { type: "focus-initial", strategies, fallback: panel };
  }

  /**
   * 열림으로 바꾼다. external 이면 브라우저가 이미 열었다. 쌓임에 넣기와 자리(pos) 계산은 after 가 한다(전이는 순수하다)
   * @param {ExtState} s @param {Effect[]} fx @param {boolean} external @returns {ExtState}
   */
  function openIt(s, fx, external) {
    if (!external) fx.push({ type: "show-modal", target: ref("root") });
    if (isDrawer) fx.push({ type: "scroll-top", target: ref("body") });
    fx.push(initialFocus(s));
    fx.push(/** @satisfies {import("./contract").Emit<DialogEvents, "open">} */ ({ type: "emit", target: ref("root"), name: `${eventBase}:open` }));
    return { ...s, status: "open", backdropDown: false, pos: null };
  }

  /** @param {ExtState} s @param {MachineEvent} e @param {Effect[]} fx @returns {ExtState} */
  function transition(s, e, fx) {
    return ext.transition ? ext.transition(s, e, fx, (ev, st) => baseTransition(st || s, ev || e, fx)) : baseTransition(s, e, fx);
  }

  /** @param {ExtState} s @param {MachineEvent} e @param {Effect[]} fx @returns {ExtState} */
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
        // 브라우저가 닫았다(close() 끝, form method=dialog). 닫힘을 알린다(쌓임에서 빼기는 after)
        fx.push(/** @satisfies {import("./contract").Emit<DialogEvents, "close">} */ ({ type: "emit", target: ref("root"), name: `${eventBase}:close` }));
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
        // 다른 단이 열리고 닫혔다. 단 번호·밀림·돌아가기 단추를 다시 계산한다(닫히는 중에는 지금 모양을 둔다)
        if (s.status !== "open") return s;
        const pos = position();
        return JSON.stringify(pos) === JSON.stringify(s.pos) ? s : { ...s, pos };
      }
      case "$items": {
        if (e.part !== "opener") return s;
        const items = /** @type {Array<{key: string, haspopup?: string}>} */ (e.items);
        return { ...s, openers: Object.fromEntries(items.map(it => [it.key, { haspopup: it.haspopup }])) };
      }
      case "$options": {
        const o = /** @type {any} */ (e.options);
        const next = { ...s, alert: !!o.alert, alertPanel: !!o.alertPanel, sheet: !!o.sheet };
        // 앱이 showModal() 로 직접 열었다: 이미 열렸으니 열기 효과 없이 열림으로 맞추고 첫 초점·쌓임·알림은 한다
        if (o.open === true && s.status === "closed") return openIt(next, fx, true);
        // 앱이 close() 로 직접 닫았다(움직임 없이). 닫힘 알림은 브라우저의 close 사건이 낸다
        if (o.open === false && s.status !== "closed") {
          return { ...next, status: "closed", pos: null, backdropDown: false };
        }
        return next;
      }
      case "$label":
        // 뿌리의 이름이 바뀌었다(React 는 제목이 그려진 뒤에 보낸다). 다음에 열 때 쌓임 기록에 이 이름을 적는다
        return e.label === s.label ? s : { ...s, label: String(e.label || "") };
      default:
        return s;
    }
  }

  /** @param {ExtState} s @param {string} part @param {string | undefined} key @param {Send} send */
  function props(s, part, key, send) {
    const base = baseProps(s, part, key, send);
    return ext.props ? ext.props(s, part, key, send, base) : base;
  }

  /** @param {ExtState} s @param {string} part @param {string | undefined} key @param {Send} send @returns {PropBundle | null} */
  function baseProps(s, part, key, send) {
    switch (part) {
      case "root": {
        const pos = s.pos;
        /** @type {Record<string, AttrValue>} */
        const attrs = {
          // 위험 확인을 옵션으로 받았으면(<Dialog alert>) 뿌리에 역할을 적는다. 상자가 이미 달았으면 겹쳐 적지 않는다
          role: s.alert && !s.alertPanel ? "alertdialog" : undefined,
          "data-open": flag(s.status !== "closed"),
          "data-closing": flag(s.status === "closing"),
          "data-sheet-form": flag(!!s.sheet)
        };
        /** @type {Record<string, string | null> | undefined} */
        let style;
        if (isDrawer) {
          attrs["data-level"] = pos ? String(pos.level) : (s.status === "closing" ? undefined : null);
          attrs["data-under"] = flag(pos && pos.depth > 0);
          style = { "--_depth": pos ? String(pos.depth) : null };
        }
        return bundle(attrs, {
          // Esc. 코어가 닫힘으로 아는 동안(앱이 연 것을 아직 따라잡지 못함)은 막지 않고 브라우저가 닫게 둔다
          cancel: ev => {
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
        const o = (key && s.openers[key]) || {};
        const exp = tweak.expanded ? { "aria-expanded": s.status === "open" ? "true" : "false", "data-expanded": flag(s.status === "open") } : {};
        return bundle({ "aria-haspopup": o.haspopup || "dialog", ...exp }, {
          click: ev => { ev.preventDefault(); send({ type: "open" }); }
        });
      }
      case "closer":
      // 취소 부위도 닫는다. 닫는 단추 표시(data-cherrie-close)를 함께 단 요소는 두 번 요청하지만 둘째는 이미 닫히는 중이라 버려진다
      case "cancel":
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

  /** @param {ExtState} s @param {string} part */
  function children(s, part) {
    if (part !== "back") return undefined;
    const pos = s.pos;
    if (!pos || !pos.below) return undefined;
    return [iconSlot("arrow-left"), { tag: "span", children: [pos.below.label || "이전"] }];
  }

  /** 상태가 바뀐 뒤 쌓임 기록을 맞춘다. 전이 함수 밖이라 버려진 전이(제어 값 요청)는 기록을 건드리지 않는다 */
  /** @param {ExtState} prev @param {ExtState} next @param {Send} send */
  function after(prev, next, send) {
    if (!stack) return;
    const was = prev.status === "open", now = next.status === "open";
    if (!was && now) {
      if (!stack.has(stackId)) stack.push(entry(next));
      send({ type: "stack" });
    } else if (was && !now) {
      // 사용자가 닫았으면 위에 쌓인 서랍을 먼저 닫는다
      if (next.status === "closing") stack.above(stackId).forEach(x => x.close());
      stack.remove(stackId);
    }
  }

  return {
    initial,
    transition,
    props,
    children,
    after,
    controls: { ...DIALOG_CONTROLS, ...(ext.controls || {}) },
    // 브라우저가 이미 닫았다는 알림. 제어 중이어도 버리지 않는다(연결 층이 부모에게 알리고 부모 값으로 되돌린다)
    facts: ["native-close"],
    /** @param {Send} send @param {() => ExtState} get */
    api: (send, get) => /** @satisfies {DialogApi} */ ({
      open: () => send({ type: "open" }),
      close: () => send({ type: "close" }),
      ...(ext.api ? ext.api(send, get) : {})
    }),
    onDestroy: () => { if (stack) stack.remove(stackId); },
    // 쌓임 기록 구독은 붙일 때 한다. 처음부터 열려 있던 서랍은 이때 쌓임에 넣는다
    /** @param {Send} send @param {() => ExtState} get */
    onConnect: (send, get) => {
      if (!stack) return () => {};
      const off = stack.subscribe(() => send({ type: "stack" }));
      if (get().status === "open" && !stack.has(stackId)) stack.push(entry(get()));
      send({ type: "stack" });
      return () => { off(); stack.remove(stackId); };
    }
  };
}
