/* 생성물 — 고치지 않는다. 원천: src/headless/core/time-input.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ariaBool, ref, bundle, iconSlot, idFor, composing } from "./machine.js";
import { parseHHMM, parseTimeText, formatTime, toHHMM, toDateValue } from "./date.js";
import { ERROR_PART, errorProps, errorChildren, describedBy, invalidAttrs, ERROR_OWNER } from "./field-error.js";
const REQUIRED_MSG = "시각을 입력해 주세요.";
const on12 = (v) => v !== void 0 && v !== null && v !== false && v !== "false";
const stepOf = (v) => {
  const n = parseInt(String(v ?? ""), 10);
  return n > 0 && n <= 120 ? n : 30;
};
const show = (s, hhmm) => {
  const t = parseHHMM(hhmm);
  return t ? formatTime(t, s.hour12) : "";
};
const toMin = (hhmm) => {
  const t = (
    /** @type {{h:number,m:number}} */
    parseHHMM(hhmm)
  );
  return t.h * 60 + t.m;
};
function problem(s, hhmm) {
  if (s.min && hhmm < s.min || s.max && hhmm > s.max) {
    if (s.min && s.max) return `${show(s, s.min)}부터 ${show(s, s.max)}까지 고를 수 있습니다.`;
    return s.min ? `${show(s, s.min)}부터 고를 수 있습니다.` : `${show(s, s.max)}까지 고를 수 있습니다.`;
  }
  return "";
}
function slots(s) {
  const from = s.min && parseHHMM(s.min) ? toMin(s.min) : 0;
  const to = s.max && parseHHMM(s.max) ? toMin(s.max) : 24 * 60 - 1;
  const out = [];
  for (let m = Math.ceil(from / s.step) * s.step; m <= to; m += s.step) {
    const t = { h: Math.floor(m / 60), m: m % 60 };
    out.push({ m, hhmm: toHHMM(t.h, t.m), label: formatTime(t, s.hour12) });
  }
  return out;
}
function nearest(s, hhmm) {
  const list = slots(s);
  if (!hhmm || !list.length) return -1;
  const i = list.findIndex((o) => o.hhmm >= hhmm);
  return i < 0 ? list.length - 1 : i;
}
function settle(s) {
  const r = parseTimeText(s.text);
  if ("empty" in r) {
    const next = { ...s, value: "", text: "", error: "" };
    const req = s.touched && s.required ? REQUIRED_MSG : "";
    return { next: { ...next, error: req }, notify: s.value !== "" };
  }
  if ("error" in r) {
    const msg2 = r.error === "invalid" ? "없는 시각입니다. 시는 0~23, 분은 0~59로 입력해 주세요." : "시각 형식이 맞지 않습니다. 14:30 또는 오후 2:30 꼴로 입력해 주세요.";
    return { next: { ...s, value: "", error: msg2 }, notify: s.value !== "" };
  }
  const hhmm = toHHMM(r.h, r.m);
  const msg = problem(s, hhmm);
  if (msg) return { next: { ...s, value: "", error: msg }, notify: s.value !== "" };
  return { next: { ...s, value: hhmm, text: show(s, hhmm), error: "" }, notify: hhmm !== s.value };
}
const CONTROLS = {
  value: {
    type: "string",
    get: (s) => s.value,
    set: (v) => ({ type: "set-value", value: v }),
    normalize: (v) => v != null && parseHHMM(String(v)) ? String(v) : "",
    keep: (next, prev, fx) => [
      { ...next, value: prev.value, text: next.error ? next.text : show(next, prev.value) },
      fx.filter((f) => !(f.type === "emit" && /change$/.test(f.name)))
    ]
  }
};
export const timeInput = {
  name: "time-input",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    label: { find: [{ native: "label" }], tag: "label" },
    box: { tag: "div" },
    input: { find: [{ role: ["combobox"] }, { native: "input:not([type=hidden])" }], tag: "input" },
    toggle: { generate: { tag: "button", near: "box", where: "append" } },
    pop: { generate: { tag: "div", near: "box", where: "append" } },
    hidden: { find: [{ native: "input[type=hidden]" }], generate: { tag: "input", near: "root", where: "append" } },
    error: ERROR_PART
  },
  options: {
    name: { attr: "data-name" },
    inputName: { part: "input", attr: "name" },
    value: { attr: "data-value" },
    inputValue: { part: "input", prop: "value" },
    step: { attr: "data-step" },
    min: { attr: "data-min" },
    max: { attr: "data-max" },
    hour12: { attr: "data-hour12" },
    required: { any: [{ part: "input", prop: "required" }, { attr: "data-required", present: true }] },
    disabled: { part: "input", prop: "disabled" },
    readOnly: { part: "input", prop: "readOnly" },
    described: { part: "input", attr: "aria-describedby" },
    label: { part: "label", text: true },
    now: { ancestor: "html", attr: "data-cherrie-now" }
  },
  controls: CONTROLS,
  create: (init) => createTimeInput(init)
};
export function createTimeInput(init) {
  const o = init.options;
  const listId = idFor(init, "time-list");
  const anchor = `--${idFor(init, "anchor")}`;
  const errId = idFor(init, "time-err");
  const optionId = (slot) => `${listId}-${slot.m}`;
  const base = {
    disabled: !!o.disabled,
    readOnly: !!o.readOnly,
    required: !!o.required,
    hour12: on12(o.hour12),
    step: stepOf(o.step),
    min: String(o.min || ""),
    max: String(o.max || ""),
    name: String(o.name || o.inputName || ""),
    label: String(o.label || ""),
    now: o.now,
    described: String(o.described || ""),
    value: "",
    text: "",
    error: "",
    errorMade: false,
    touched: false,
    open: false,
    active: -1
  };
  const typed = String(o.inputValue || "");
  const r0 = parseTimeText(String(o.value || typed));
  let value = "";
  if ("h" in r0 && !problem(base, toHHMM(r0.h, r0.m))) value = toHHMM(r0.h, r0.m);
  const initial = { ...base, value, text: value || !typed ? show(base, value) : typed };
  const inactive = (s) => s.disabled || s.readOnly;
  function emitChange(fx, value2) {
    fx.push({ type: "emit", target: ref("hidden"), name: "change", native: true });
    fx.push({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`, detail: { value: value2 } });
  }
  function withError(prev, next, fx) {
    if (next.error === prev.error && prev.errorMade === next.errorMade) return next;
    fx.push({ type: "validity", target: ref("input"), message: next.error });
    if (next.error && !prev.error) fx.push({ type: "replay", target: ref("box"), attr: "data-shake" });
    return next.error ? { ...next, errorMade: true } : next;
  }
  function commit(s, fx) {
    const { next, notify } = settle(s);
    const done = withError(s, next, fx);
    if (notify) emitChange(fx, done.value);
    return done;
  }
  function set(s, hhmm, notify, fx) {
    const next = withError(s, { ...s, value: hhmm, text: show(s, hhmm), error: "" }, fx);
    if (notify && hhmm !== s.value) emitChange(fx, hhmm);
    return next;
  }
  function setActive(s, i, scroll, fx) {
    const list = slots(s);
    const next = i < 0 || !list[i] ? -1 : i;
    if (next >= 0 && scroll) fx.push({ type: "scroll-into-view", target: ref("pop", optionId(list[next])), container: ref("pop", listId) });
    return next === s.active ? s : { ...s, active: next };
  }
  function nowHHMM(s) {
    const n = toDateValue(s.now) || /* @__PURE__ */ new Date();
    return toHHMM(n.getHours(), n.getMinutes());
  }
  function open(s, fx) {
    if (s.open) return s;
    const i = nearest(s, s.value || nowHHMM(s));
    fx.push({ type: "show-popover", target: ref("pop") });
    fx.push({ type: "position", target: ref("pop"), anchor: ref("box") });
    const list = slots(s);
    if (i >= 0) fx.push({ type: "scroll-into-view", target: ref("pop", optionId(list[i])), container: ref("pop", listId), block: "center" });
    return { ...s, open: true, active: i };
  }
  function close(s, fx, focus) {
    if (!s.open) return s;
    fx.push({ type: "hide-popover", target: ref("pop") });
    if (focus) fx.push({ type: "focus", target: ref("input") });
    return { ...s, open: false, active: -1 };
  }
  function pick(s, i, fx) {
    const slot = slots(s)[i];
    if (!slot) return s;
    return close(set(s, slot.hhmm, true, fx), fx, true);
  }
  function move(s, delta, fx) {
    const n = slots(s).length;
    if (!n) return s;
    return setActive(s, Math.max(0, Math.min(n - 1, s.active + delta)), true, fx);
  }
  function transition(s, e, fx) {
    switch (e.type) {
      case "input": {
        let next = { ...s, text: String(e.value ?? "") };
        const r = parseTimeText(next.text);
        if (next.error && "h" in r && !problem(s, toHHMM(r.h, r.m))) next = withError(next, { ...next, error: "" }, fx);
        if (next.open && "h" in r) next = setActive(next, nearest(next, toHHMM(r.h, r.m)), true, fx);
        return next;
      }
      case "commit":
        return commit(s, fx);
      case "key": {
        if (inactive(s) || e.composing) return s;
        const k = e.key;
        if (k === "ArrowDown" || k === "ArrowUp") return s.open ? move(s, k === "ArrowDown" ? 1 : -1, fx) : open(s, fx);
        if (k === "Enter") return s.open && s.active >= 0 ? pick(s, s.active, fx) : commit(s, fx);
        if ((k === "PageDown" || k === "PageUp") && s.open) return move(s, k === "PageDown" ? 4 : -4, fx);
        if (k === "Escape" && s.open) return close(s, fx, true);
        return s;
      }
      case "input-click":
        return inactive(s) || s.open ? s : open(s, fx);
      case "toggle-click":
        if (inactive(s)) return s;
        if (s.open) return close(s, fx, true);
        fx.push({ type: "focus", target: ref("input") });
        return open(s, fx);
      case "option-click":
        return pick(
          s,
          /** @type {number} */
          e.index,
          fx
        );
      case "focusin":
        return s.touched ? s : { ...s, touched: true };
      case "focusout": {
        if (e.inside) return s;
        if (s.open) return close(s, fx, false);
        if (s.touched && s.value === "" && s.text.trim() === "" && s.required) return withError(s, { ...s, error: REQUIRED_MSG }, fx);
        return s;
      }
      case "set-value": {
        const v = e.value != null && parseHHMM(String(e.value)) ? String(e.value) : "";
        if (v === s.value && s.text === show(s, v) && !s.error) return s;
        return set(s, v, false, fx);
      }
      case "set-options": {
        const p = (
          /** @type {any} */
          e.patch || {}
        );
        let next = { ...s };
        if ("min" in p) next.min = p.min ? String(p.min) : "";
        if ("max" in p) next.max = p.max ? String(p.max) : "";
        if ("step" in p) next.step = stepOf(p.step);
        if ("hour12" in p) next.hour12 = !!p.hour12;
        return { ...next, text: show(next, next.value) };
      }
      case "open":
        return inactive(s) ? s : open(s, fx);
      case "close":
        return close(s, fx, false);
      case "$options": {
        const n = (
          /** @type {any} */
          e.options
        );
        let next = { ...s, disabled: !!n.disabled, readOnly: !!n.readOnly, required: !!n.required, described: String(n.described || ""), label: String(n.label || ""), now: n.now };
        if (inactive(next) && next.open) next = close(next, fx, false);
        return next;
      }
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({ ...ERROR_OWNER }, {
          focusin: () => send({ type: "focusin" }),
          focusout: (ev, info) => send({ type: "focusout", inside: info.relatedInside })
        });
      case "box":
        return bundle({ "data-cherrie-part": "box" }, {}, { "anchor-name": anchor });
      case "input": {
        const list = s.open ? slots(s) : [];
        const act = s.active >= 0 ? list[s.active] : null;
        return bundle({
          type: "text",
          autocomplete: "off",
          spellcheck: "false",
          role: "combobox",
          "aria-autocomplete": "none",
          "aria-haspopup": "listbox",
          "aria-expanded": ariaBool(s.open),
          "data-expanded": flag(s.open),
          "aria-controls": listId,
          "aria-activedescendant": act ? optionId(act) : null,
          // 폼 이름은 숨은 값 칸이 가진다
          name: null,
          value: s.text,
          ...invalidAttrs(!!s.error),
          "aria-describedby": describedBy(s.described, errId, !!s.error),
          "data-disabled": flag(s.disabled)
        }, {
          input: (ev, info) => send({ type: "input", value: info.value }),
          change: () => send({ type: "commit" }),
          keydown: (ev) => {
            if (inactive(s) || composing(ev)) return;
            const k = ev.key;
            if (k === "ArrowDown" || k === "ArrowUp") ev.preventDefault();
            else if (k === "Enter") {
              if (s.open && s.active >= 0) ev.preventDefault();
              else {
                const { next } = settle(s);
                if (next.text !== s.text || next.error) ev.preventDefault();
              }
            } else if ((k === "PageDown" || k === "PageUp") && s.open) ev.preventDefault();
            else if (k === "Escape" && s.open) {
              ev.preventDefault();
              ev.stopPropagation();
            }
            send({ type: "key", key: k, composing: composing(ev) });
          },
          click: () => send({ type: "input-click" })
        });
      }
      case "hidden":
        return bundle({ type: "hidden", name: s.name || void 0, value: s.value });
      case "toggle":
        return bundle({
          type: "button",
          tabindex: "-1",
          "aria-label": "시각 목록 열기",
          disabled: flag(inactive(s)),
          "data-cherrie-part": "toggle"
        }, {
          mousedown: (ev) => ev.preventDefault(),
          click: () => send({ type: "toggle-click" })
        });
      case "pop":
        return bundle({ popover: "manual", "data-open": flag(s.open), "data-cherrie-part": "pop" }, {}, { "position-anchor": anchor });
      case "error":
        return errorProps(errId, s.error, s.errorMade);
      default:
        return bundle();
    }
  }
  function children(s, part, send) {
    if (part === "toggle") return [iconSlot("clock")];
    if (part === "error") return errorChildren(s.error);
    if (part !== "pop") return void 0;
    const name = `${s.label ? `${s.label.replace(/\(선택\)/, "").trim()} ` : ""}시각 목록`;
    const list = s.open ? slots(s) : [];
    return [{
      tag: "ul",
      key: "list",
      attrs: { id: listId, role: "listbox", "aria-label": name, "data-cherrie-part": "list" },
      // 목록을 눌러도 입력 칸의 초점을 지킨다
      on: { mousedown: (ev) => ev.preventDefault() },
      children: list.map((slot, i) => ({
        tag: "li",
        key: slot.hhmm,
        attrs: {
          id: optionId(slot),
          role: "option",
          "data-cherrie-part": "option",
          "data-value": slot.hhmm,
          "aria-selected": ariaBool(slot.hhmm === s.value),
          "data-selected": flag(slot.hhmm === s.value),
          "data-highlighted": flag(i === s.active)
        },
        on: { click: () => send({ type: "option-click", index: i }) },
        children: [slot.label]
      }))
    }];
  }
  return createMachine({
    controls: CONTROLS,
    initial,
    transition,
    props,
    children,
    api: (send, get) => ({
      getValue: () => get().value,
      setValue: (hhmm) => send({ type: "set-value", value: hhmm }),
      setOptions: (patch) => send({ type: "set-options", patch }),
      open: () => send({ type: "open" }),
      close: () => send({ type: "close" }),
      validate: () => {
        send({ type: "commit" });
        return !get().error;
      }
    })
  });
}
