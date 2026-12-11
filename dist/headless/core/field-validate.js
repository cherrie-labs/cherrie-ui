/* 생성물 — 고치지 않는다. 원천: src/headless/core/field-validate.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, bundle, ref } from "./machine.js";
import { errorProps, errorChildren, describedBy, invalidAttrs } from "./field-error.js";
const DEFAULT_MISSING = "필수 항목입니다. 값을 입력해 주세요.";
const DEFAULT_INVALID = "형식이 올바르지 않습니다. 다시 확인해 주세요.";
export function checkable(c) {
  if (c.disabled) return false;
  if (c.type === "checkbox" || c.type === "radio") return !!c.required;
  return !!(c.required || c.willValidate);
}
const empty = (c) => c.type === "checkbox" ? !c.checked : c.type === "radio" ? !!c.valueMissing : String(c.value || "").trim() === "" || !!c.valueMissing;
export function bad(c) {
  if (c.customError) return true;
  if (c.type === "checkbox" || c.type === "radio") return empty(c);
  if (String(c.value || "").trim() === "") return !!c.required;
  return c.valid === false;
}
export function messageOf(c) {
  if (c.customError && c.message) return c.message;
  const isEmpty = empty(c);
  return (isEmpty ? c.errorMissing : c.errorInvalid) || c.error || (isEmpty ? DEFAULT_MISSING : DEFAULT_INVALID);
}
const READ = {
  id: { attr: "id" },
  name: { attr: "name" },
  type: { prop: "type" },
  required: { prop: "required" },
  disabled: { prop: "disabled" },
  willValidate: { prop: "willValidate" },
  valid: { prop: "validity.valid" },
  customError: { prop: "validity.customError" },
  valueMissing: { prop: "validity.valueMissing" },
  message: { prop: "validationMessage" },
  checked: { prop: "checked" },
  value: { prop: "value" },
  errorMissing: { attr: "data-error-missing" },
  errorInvalid: { attr: "data-error-invalid" },
  error: { attr: "data-error" },
  describedby: { attr: "aria-describedby" },
  // 오류 칸을 스스로 그리는 부품 안의 칸인가(뿌리 표지). 표지 이름은 field-error.js ERROR_OWNER
  ownError: { ancestor: "[data-cherrie-error-owner]", attr: "data-cherrie-error-owner", present: true, default: false }
};
export const showsHere = (c) => !(c.ownError && c.customError);
export const fieldValidate = {
  name: "field-validate",
  parts: {
    root: { find: [{ self: true }], tag: "form" },
    control: {
      find: [{ native: "input:not([type=hidden]):not([type=submit]):not([type=button]):not([type=reset]):not([type=image]), select, textarea" }],
      many: true,
      live: { full: ["submit"], group: "name" },
      tag: "input",
      read: (
        /** @type {any} */
        READ
      )
    },
    error: {
      generate: {
        tag: "div",
        each: "control",
        near: "control",
        closest: "[data-cherrie-part=field]",
        where: "append",
        fallback: [{ near: "control", where: "after" }]
      }
    }
  },
  create: (init) => createFieldValidate(init)
};
export function overlay(list, part) {
  const byKey = new Map(part.map((c) => [c.key, c]));
  const known = new Set(list.map((c) => c.key));
  return [...list.map((c) => byKey.get(c.key) || c), ...part.filter((c) => !known.has(c.key))];
}
export function createFieldValidate(init) {
  const initial = { controls: (
    /** @type {Control[]} */
    init.items.control || []
  ), marks: {} };
  function boxKey(controls, c) {
    if (c.type !== "radio" || !c.name) return c.key;
    const first = controls.find((x) => x.type === "radio" && x.name === c.name);
    return first ? first.key : c.key;
  }
  const boxId = (controls, key) => {
    const c = controls.find((x) => x.key === key);
    return `${c && c.id || `cherrie-field-${key}`}-err`;
  };
  function remark(controls, marks, flags) {
    const next = { ...marks };
    Object.entries(flags).forEach(([key, on]) => {
      const c = controls.find((x) => x.key === key);
      if (!c) return;
      const prev = next[key];
      next[key] = { on, text: on ? messageOf(c) : prev ? prev.text : "", seen: !!(prev && prev.seen) || on && showsHere(c) };
    });
    return next;
  }
  function transition(s, e, fx) {
    switch (e.type) {
      case "$items": {
        if (e.part !== "control") return s;
        return { ...s, controls: (
          /** @type {Control[]} */
          e.items
        ) };
      }
      case "submit": {
        const controls = (
          /** @type {Control[]} */
          e.controls || s.controls
        );
        const flags = {};
        const invalid = [];
        controls.filter(checkable).forEach((c) => {
          const b = bad(c);
          if (b || s.marks[c.key]) flags[c.key] = b;
          if (b) invalid.push(c);
        });
        const next = { controls, marks: remark(controls, s.marks, flags) };
        if (!invalid.length) {
          fx.push({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:valid` });
          return next;
        }
        fx.push({ type: "focus", target: ref("control", invalid[0].key) });
        fx.push({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:invalid`, detail: { fields: invalid.map((c) => ref("control", c.key)) } });
        invalid.forEach((c) => fx.push({ type: "replay", target: ref("control", c.key), attr: "data-shake", closest: "[data-cherrie-part=wrap]" }));
        return next;
      }
      case "edit": {
        const controls = e.controls ? overlay(
          s.controls,
          /** @type {Control[]} */
          e.controls
        ) : s.controls;
        const c = controls.find((x) => x.key === e.key);
        if (!c) return { ...s, controls };
        const group = c.type === "radio" && c.name ? controls.filter((x) => x.type === "radio" && x.name === c.name) : [c];
        const flags = {};
        group.forEach((x) => {
          if (s.marks[x.key] && s.marks[x.key].on && !bad(x)) flags[x.key] = false;
        });
        return Object.keys(flags).length ? { controls, marks: remark(controls, s.marks, flags) } : { ...s, controls };
      }
      default:
        return s;
    }
  }
  const shown = (s, c) => !!(s.marks[c.key] && s.marks[c.key].on && showsHere(c));
  function boxOn(s, key) {
    return s.controls.some((c) => boxKey(s.controls, c) === key && shown(s, c));
  }
  function boxText(s, key) {
    const c = s.controls.find((x) => boxKey(s.controls, x) === key && shown(s, x));
    const m = s.marks[c ? c.key : key];
    return m ? m.text : "";
  }
  function props(s, part, key, send) {
    switch (part) {
      case "root": {
        const live = (info) => (
          /** @type {Control[] | undefined} */
          info.items && info.items.control || void 0
        );
        return {
          ...bundle({ novalidate: true }, {
            submit: (ev, info) => {
              if (!info.self || info.noValidate) return;
              const controls = live(info) || s.controls;
              if (controls.some((c) => checkable(c) && bad(c))) {
                ev.preventDefault();
                if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
              }
              send({ type: "submit", controls });
            },
            input: (ev, info) => {
              const key2 = (info.targetItems || {}).control;
              if (key2) send({ type: "edit", key: key2, controls: live(info) });
            },
            change: (ev, info) => {
              const key2 = (info.targetItems || {}).control;
              if (key2) send({ type: "edit", key: key2, controls: live(info) });
            }
          }),
          capture: (
            /** @type {["submit"]} */
            ["submit"]
          )
        };
      }
      case "control": {
        const m = key !== void 0 ? s.marks[key] : void 0;
        if (!m) return bundle();
        const c = s.controls.find((x) => x.key === key);
        const id = boxId(s.controls, boxKey(s.controls, c || { key: (
          /** @type {string} */
          key
        ) }));
        return bundle({ ...invalidAttrs(m.on), "aria-describedby": describedBy(c && c.describedby, id, m.on && (!c || showsHere(c))) });
      }
      case "error": {
        if (key === void 0) return null;
        const c = s.controls.find((x) => x.key === key);
        if (!c || boxKey(s.controls, c) !== key) return null;
        const made = s.controls.some((x) => boxKey(s.controls, x) === key && s.marks[x.key] && (s.marks[x.key].seen || shown(s, x)));
        return errorProps(boxId(s.controls, key), boxOn(s, key) ? boxText(s, key) || " " : "", made);
      }
      default:
        return bundle();
    }
  }
  return createMachine({
    initial,
    transition,
    props,
    children: (s, part, send, key) => part === "error" && key !== void 0 ? errorChildren(boxText(s, key)) : void 0,
    api: (send, get) => ({
      /** 지금 틀렸다고 표시한 칸의 열쇠 */
      invalid: () => Object.entries(get().marks).filter(([, m]) => m.on).map(([k]) => k)
    })
  });
}
