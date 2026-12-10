/* Dialog — 모달 대화상자. 같은 기계가 서랍(drawer)도 맡는다. DOM 을 모른다.
   뿌리는 <dialog> 다. 여는 단추는 data-cherrie-open="뿌리 id", 닫는 단추는 data-cherrie-close.
   바깥 비활성·Tab 가두기·연 요소로 초점 복귀는 브라우저(showModal)가 한다. 코어는 그 요청만 낸다.

   상태: closed → open → closing → closed. closing 동안 뿌리에 data-closing 이 붙고, 나가는 움직임이 끝나면 닫는다.
   변형: role="alertdialog"(위험 확인) — 첫 초점이 닫는 단추로 간다. variant "drawer" — 첫 초점이 패널 자체이고 세 단까지 쌓인다. */

import { createMachine, flag, ref, bundle, iconSlot, uid } from "./machine.js";
import { drawerStack } from "./stack.js";
import { particle } from "./text.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */

/**
 * @typedef {{
 *   status: "closed" | "open" | "closing",
 *   variant: "dialog" | "drawer",
 *   alert: boolean,
 *   label: string,
 *   openers: Record<string, { haspopup?: string }>,
 *   backdropDown: boolean,
 *   stackRev: number,
 * }} DialogState
 */

const PARTS = {
  /** <dialog>. 화면을 덮는 막이기도 하다 */
  root: { find: [{ self: true }] },
  /** 여는 단추. 문서 어디에 있어도 된다 */
  opener: { find: [{ opener: "data-cherrie-open" }], many: true, read: { haspopup: { attr: "aria-haspopup" } } },
  /** 닫는 단추(머리의 X, 발의 취소 등 data-cherrie-close 가 달린 모든 요소) */
  closer: { find: [{ attr: "data-cherrie-close" }], many: true },
  /** 상자. 찾지 못하면 뿌리를 상자로 본다 */
  panel: { find: [{ role: ["dialog", "alertdialog", "document"] }, { part: true }, { self: true }] },
  /** 제목(뿌리의 aria-labelledby 가 가리키는 요소) */
  title: { find: [{ idref: "aria-labelledby" }] },
  /** 머리의 X 단추. 첫 초점 후보에서 뺀다 */
  close: { find: [{ part: true }] },
  /** 몸·발. 첫 초점을 몸 → 발 순으로 찾는다. 서랍은 열 때 몸을 맨 위로 되돌린다 */
  body: { find: [{ part: true }] },
  footer: { find: [{ part: true }] },
  /** 둘째 단 서랍부터 머리 맨 앞에 두는 「← 아래 단 제목」 단추(연결 층이 만든다) */
  back: { generate: { tag: "button", near: "title", up: 1, where: "prepend" } }
};

/** @param {"dialog" | "drawer"} variant */
function makeSpec(name, variant) {
  /** @type {ComponentSpec} */
  return {
    name,
    parts: PARTS,
    options: {
      alert: { attr: "role", equals: "alertdialog" },
      variant: { attr: "data-variant", default: variant }
    },
    create: init => createDialog(init)
  };
}

export const dialog = makeSpec("dialog", "dialog");
export const drawer = makeSpec("drawer", "drawer");

/** @param {MachineInit} init */
export function createDialog(init) {
  const variant = init.options.variant === "drawer" ? "drawer" : "dialog";
  const stackId = uid("cherrie-layer");
  const isDrawer = variant === "drawer";

  /** @type {DialogState} */
  const initial = {
    status: "closed",
    variant,
    alert: !!init.options.alert,
    label: init.label || "",
    openers: Object.fromEntries((init.items.opener || []).map(it => [it.key, { haspopup: /** @type {string} */ (it.haspopup) }])),
    backdropDown: false,
    stackRev: 0
  };

  const panel = ref("panel"), closer = ref("closer"), close = ref("close");

  /** 첫 초점 규칙 */
  function initialFocus(state) {
    if (isDrawer) {
      // 서랍: data-autofocus 가 없으면 패널 자체. 본문 아래쪽 조작부로 가며 본문이 스크롤된 채 열리지 않게 한다
      return { type: "focus-initial", strategies: [{ match: "autofocus", within: panel }], fallback: panel, preventScroll: true };
    }
    const strategies = [{ match: "autofocus", within: panel }];
    if (state.alert) {
      // 위험 확인: 발의 닫는 단추(대개 「취소」), 없으면 X 가 아닌 첫 닫는 단추
      strategies.push({ match: "ref", ref: closer, within: ref("footer"), exclude: [close] });
      strategies.push({ match: "ref", ref: closer, within: panel, exclude: [close] });
    }
    strategies.push({ match: "tabbable", within: ref("body") });
    strategies.push({ match: "tabbable", within: ref("footer") });
    strategies.push({ match: "tabbable", within: panel, exclude: [close] });
    return { type: "focus-initial", strategies, fallback: panel };
  }

  /** @param {DialogState} s */
  function transition(s, e, fx) {
    switch (e.type) {
      case "open": {
        if (s.status !== "closed") return s;
        if (isDrawer && (drawerStack.full() || drawerStack.has(stackId))) return s;
        fx.push({ type: "show-modal", target: ref("root") });
        if (isDrawer) {
          drawerStack.push({ id: stackId, label: s.label, close: () => m.send({ type: "close" }) });
          fx.push({ type: "scroll-top", target: ref("body") });
        }
        fx.push(initialFocus(s));
        fx.push({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:open` });
        return { ...s, status: "open", backdropDown: false };
      }
      case "close": {
        if (s.status !== "open") return s;
        if (isDrawer) {
          // 위에 쌓인 서랍을 먼저 닫는다
          drawerStack.above(stackId).forEach(entry => entry.close());
          drawerStack.remove(stackId);
        }
        fx.push({ type: "exit", target: ref("root"), then: { type: "exit-done" } });
        return { ...s, status: "closing", backdropDown: false };
      }
      case "exit-done": {
        if (s.status !== "closing") return s;
        fx.push({ type: "close-modal", target: ref("root") });
        return { ...s, status: "closed" };
      }
      case "native-close": {
        // 브라우저가 닫았다(close() 끝, form method=dialog). 쌓임에서 빼고 닫힘을 알린다
        if (isDrawer) drawerStack.remove(stackId);
        fx.push({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:close` });
        return s.status === "closed" ? s : { ...s, status: "closed" };
      }
      case "backdrop-down":
        return s.backdropDown === e.self ? s : { ...s, backdropDown: !!e.self };
      case "backdrop-click": {
        const hit = s.backdropDown && e.self;
        const next = s.backdropDown ? { ...s, backdropDown: false } : s;
        return hit ? transition(next, { type: "close" }, fx) : next;
      }
      case "stack":
        return { ...s, stackRev: s.stackRev + 1 };
      case "$items": {
        if (e.part !== "opener") return s;
        const items = /** @type {Array<{key: string, haspopup?: string}>} */ (e.items);
        return { ...s, openers: Object.fromEntries(items.map(it => [it.key, { haspopup: it.haspopup }])) };
      }
      case "$options":
        return { ...s, alert: !!(/** @type {any} */ (e.options).alert) };
      default:
        return s;
    }
  }

  /** @param {DialogState} s */
  function stackPos(s) {
    return isDrawer && s.status === "open" ? drawerStack.position(stackId) : null;
  }

  /** @param {DialogState} s */
  function props(s, part, key, send) {
    switch (part) {
      case "root": {
        const pos = stackPos(s);
        const attrs = {
          "data-open": flag(s.status !== "closed"),
          "data-closing": flag(s.status === "closing")
        };
        /** @type {Record<string, string | null> | undefined} */
        let style;
        if (isDrawer) {
          attrs["data-level"] = pos ? String(pos.level) : (s.status === "closing" ? undefined : null);
          attrs["data-under"] = flag(pos && pos.depth > 0);
          style = { "--_depth": pos ? String(pos.depth) : null };
        }
        return bundle(attrs, {
          cancel: ev => { ev.preventDefault(); send({ type: "close" }); },
          close: () => send({ type: "native-close" }),
          pointerdown: (ev, info) => send({ type: "backdrop-down", self: info.self }),
          click: (ev, info) => send({ type: "backdrop-click", self: info.self })
        }, style);
      }
      case "opener": {
        const o = (key && s.openers[key]) || {};
        return bundle({ "aria-haspopup": o.haspopup || "dialog" }, {
          click: ev => { ev.preventDefault(); send({ type: "open" }); }
        });
      }
      case "closer":
        return bundle({}, { click: () => send({ type: "close" }) });
      case "back": {
        const pos = stackPos(s);
        if (!pos || !pos.below) return null;
        const below = pos.below.label || "이전";
        return bundle({ type: "button", "data-cherrie-part": "back", "aria-label": `${particle(below, "으로/로")} 돌아가기` }, {
          click: () => send({ type: "close" })
        });
      }
      default:
        return bundle();
    }
  }

  /** @param {DialogState} s */
  function children(s, part) {
    if (part !== "back") return undefined;
    const pos = stackPos(s);
    if (!pos || !pos.below) return undefined;
    return [iconSlot("arrow-left"), { tag: "span", children: [pos.below.label || "이전"] }];
  }

  const m = createMachine({
    initial,
    transition,
    props,
    children,
    api: send => ({
      open: () => send({ type: "open" }),
      close: () => send({ type: "close" })
    }),
    onDestroy: () => { off(); drawerStack.remove(stackId); }
  });
  // 다른 단이 열리고 닫히면 단 번호·밀림·돌아가기 단추를 다시 계산한다
  const off = isDrawer ? drawerStack.subscribe(() => m.send({ type: "stack" })) : () => {};
  return m;
}
