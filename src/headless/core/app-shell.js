/* AppShell — 앱 바깥 틀의 행동. DOM 을 모른다.
   - 서랍은 Drawer 부품 그대로다(상단 막대의 단추 data-cherrie-open="서랍 id").
   - 두 사이드바(데스크톱 자리·서랍 속)의 고른 항목 맞추기는 사이드바가 한다: 둘에 같은 data-cherrie-sync 를 단다(sidebar.js).
   - 서랍 안 링크를 누르면 서랍이 닫힌다. 서랍 쌓임 기록(공유 저장소 "cherrie:drawer-stack")의 맨 위 단을 닫는다.
     모달 서랍 안을 눌렀으니 그 서랍이 맨 위다.
   - 오른쪽 상세 칸: 단추 data-cherrie-toggle="칸 id" 로 열고 닫는다(단추의 aria-expanded + data-expanded, 칸의 hidden).
     칸 안 [data-cherrie-close] 와 칸 안 Esc 로 닫는다. 모달이 아니다: 열면 칸의 제목으로 초점이 가고, 닫으면 연 단추로 돌아간다.
     여는 움직임은 칸의 data-entering(움직임이 끝나면 지운다). 열고 닫을 때 cherrie-app-shell:detail-open·detail-close 를 낸다. */

import { createMachine, flag, ariaBool, ref, bundle } from "./machine.js";
import { createStack } from "./stack.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */

/**
 * @typedef {{ key: string, id: string, open: boolean, entering: boolean, opener: string | null }} Detail
 * @typedef {{ toggles: Array<{ key: string, target: string }>, details: Detail[] }} ShellState
 */

/** @type {ComponentSpec} */
export const appShell = {
  name: "app-shell",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    /** 상세 칸을 여닫는 단추 */
    toggle: { find: [{ attr: "data-cherrie-toggle" }], many: true, tag: "button", read: { target: { attr: "data-cherrie-toggle" } } },
    /** 상세 칸(단추가 가리키는 id) */
    detail: { find: [{ idref: "data-cherrie-toggle", from: "toggle" }], many: true, tag: "aside", read: { id: { attr: "id" }, hidden: { attr: "hidden", present: true } } },
    /** 상세 칸의 제목. 열면 초점이 간다 */
    detailTitle: { find: [{ native: "h2, h3" }], within: "detail", many: true, tag: "h2" },
    /** 상세 칸 안의 닫는 단추 */
    detailClose: { find: [{ attr: "data-cherrie-close" }], within: "detail", many: true, tag: "button" },
    /** 서랍(모달 dialog) 안 링크. 누르면 서랍이 닫힌다 */
    drawerLink: { find: [{ native: "dialog a[href]" }], many: true, tag: "a" }
  },
  create: init => createAppShell(init)
};

/** @param {MachineInit} init */
function createAppShell(init) {
  const stack = init.shared ? init.shared("cherrie:drawer-stack", () => createStack(3)) : null;
  const toToggle = it => ({ key: it.key, target: /** @type {string} */ (it.target) || "" });
  const toDetail = (it, prev) => {
    const old = prev && prev.find(d => d.id === it.id);
    return { key: it.key, id: /** @type {string} */ (it.id) || "", open: !it.hidden, entering: old ? old.entering : false, opener: old ? old.opener : null };
  };

  /** @type {ShellState & { closing: number }} */
  const initial = {
    toggles: (init.items.toggle || []).map(toToggle),
    details: (init.items.detail || []).map(it => toDetail(it, null)),
    closing: 0
  };

  /** 상세 칸 하나를 열고 닫는다. opener 는 연 단추의 키(초점을 돌려줄 곳) */
  function setDetail(s, id, open, fx, opener) {
    const d = s.details.find(x => x.id === id);
    if (!d || d.open === open) return s;
    if (open) {
      const title = ref("detailTitle");
      fx.push({ type: "focus-initial", strategies: [{ match: "ref", ref: title, within: ref("detail", d.key) }], fallback: ref("detail", d.key), preventScroll: true });
      fx.push({ type: "exit", target: ref("detail", d.key), then: { type: "entered", id } });
      fx.push({ type: "emit", target: ref("detail", d.key), name: "cherrie-app-shell:detail-open" });
    } else {
      if (d.opener) fx.push({ type: "focus", target: ref("toggle", d.opener) });
      fx.push({ type: "emit", target: ref("detail", d.key), name: "cherrie-app-shell:detail-close" });
    }
    const next = { ...d, open, entering: open, opener: open ? (opener !== undefined ? opener : d.opener) : d.opener };
    return { ...s, details: s.details.map(x => (x === d ? next : x)) };
  }

  return createMachine({
    initial,
    transition(s, e, fx) {
      switch (e.type) {
        case "toggle-click": {
          const t = s.toggles.find(x => x.key === e.key);
          const d = t && s.details.find(x => x.id === t.target);
          return d ? setDetail(s, d.id, !d.open, fx, t.key) : s;
        }
        case "open":
          return setDetail(s, /** @type {string} */ (e.id), true, fx, null);
        case "close":
          return setDetail(s, /** @type {string} */ (e.id), false, fx);
        case "toggle": {
          const d = s.details.find(x => x.id === e.id);
          return d ? setDetail(s, d.id, !d.open, fx, null) : s;
        }
        case "entered": {
          const d = s.details.find(x => x.id === e.id);
          return d && d.entering ? { ...s, details: s.details.map(x => (x === d ? { ...d, entering: false } : x)) } : s;
        }
        case "drawer-link":
          return { ...s, closing: s.closing + 1 };
        case "$items": {
          const list = /** @type {any[]} */ (e.items);
          if (e.part === "toggle") return { ...s, toggles: list.map(toToggle) };
          if (e.part === "detail") return { ...s, details: list.map(it => toDetail(it, s.details)) };
          return s;
        }
        default:
          return s;
      }
    },
    props(s, part, key, send) {
      switch (part) {
        case "toggle": {
          const t = s.toggles.find(x => x.key === key);
          const d = t && s.details.find(x => x.id === t.target);
          if (!t) return bundle();
          const open = !!(d && d.open);
          return bundle({ "aria-expanded": ariaBool(open), "data-expanded": flag(open) }, {
            click: () => send({ type: "toggle-click", key: t.key })
          });
        }
        case "detail": {
          const d = s.details.find(x => x.key === key);
          if (!d) return bundle();
          return bundle({ hidden: !d.open, "data-entering": flag(d.entering) }, {
            click: (ev, info) => { if (info.targetParts.includes("detailClose")) send({ type: "close", id: d.id }); },
            // 칸 안에서 Esc: 칸을 닫는다(서랍·메뉴가 위에 떠 있으면 그쪽이 먼저 받는다)
            keydown: ev => {
              if (ev.key !== "Escape" || ev.defaultPrevented) return;
              ev.preventDefault();
              send({ type: "close", id: d.id });
            }
          });
        }
        case "detailTitle":
          return bundle({ tabindex: "-1" });
        case "drawerLink":
          return bundle({}, { click: () => send({ type: "drawer-link" }) });
        default:
          return bundle();
      }
    },
    // 서랍 닫기는 서랍 기계의 일이다. 쌓임 기록의 맨 위 단에 닫기를 부탁한다(전이는 순수하므로 여기서)
    after(prev, next) {
      if (next.closing === prev.closing || !stack) return;
      const top = stack.list()[stack.list().length - 1];
      if (top) top.close();
    },
    api: send => ({
      /** 상세 칸 열기·닫기·뒤집기: 칸 id */
      openDetail: id => send({ type: "open", id }),
      closeDetail: id => send({ type: "close", id }),
      toggleDetail: id => send({ type: "toggle", id })
    })
  });
}
