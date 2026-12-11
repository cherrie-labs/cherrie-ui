/* Field(폼 검사) — 제출할 때 틀린 칸에 오류 문장과 흔들림. DOM 을 모른다. 옛 행동: src/js/field.js
   <form data-cherrie="field-validate">. 폼의 submit 을 잡기 단계(capture)에서 먼저 듣는다. 틀린 칸이 있으면 submit 을 멈추고
   (preventDefault + stopImmediatePropagation) 폼에 cherrie-field-validate:invalid 를 올린다. 모두 맞으면 :valid 를 올리고 submit 은 이어진다.
   - 칸(control)은 모음 부위이고 live 다: 연결 층이 이벤트 처리 직전에 validity 를 다시 읽어 EventInfo.items 로 넘긴다.
     브라우저 상태(validity, 다른 부품이 setCustomValidity 로 건 오류)는 속성 변화로 알 수 없기 때문이다.
     submit 은 칸 전부를 읽고, 입력(input·change)은 바뀐 칸과 같은 name 의 칸(라디오 묶음)만 읽는다. 코어는 그 몫을 지금 목록에 열쇠로 얹는다.
   - 오류 칸(error)은 칸마다 하나씩 만들어 넣는다(generate.each). 자리는 칸을 감싼 [data-cherrie-part="field"] 끝, 없으면 칸 바로 뒤.
     클래스는 읽지 않는다. 스크립트 태그 묶음은 디자인 층(src/js/00-core.js)이 제출 때 표지 없는 .cherrie-field 에 이 표지를 달아 준다.
     라디오 묶음은 같은 name 의 첫 칸에만 오류 칸을 두고 묶음의 칸들이 함께 가리킨다.
   - 틀린 칸: aria-invalid="true" 와 data-invalid 를 함께(core/field-error.js). 이 검사가 건드리지 않은 칸은 손대지 않는다(다른 부품의 몫).
   - 흔들림은 효과 replay(data-shake). 대상은 칸에서 가장 가까운 [data-cherrie-part="wrap"](없으면 칸 자신).
   - 오류 칸을 스스로 그리는 부품(뿌리 표지 data-cherrie-error-owner, field-error.js ERROR_OWNER) 안의 칸이 그 부품이 건
     setCustomValidity 로 틀렸으면, 문장은 그 부품의 오류 칸이 보인다. 이 검사는 틀림 표시·초점·흔들림만 하고 오류 칸을 만들지 않는다.
     비어서 틀린 칸(필수)은 부품이 문장을 내지 않으므로 이 검사가 오류 칸을 만든다. */

import { createMachine, bundle, ref } from "./machine.js";
import { errorProps, errorChildren, describedBy, invalidAttrs } from "./field-error.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").PropBundle} PropBundle */
/** @typedef {import("./contract").NeutralEvent} NeutralEvent */
/** @typedef {import("./contract").EventInfo} EventInfo */

/**
 * 칸 하나를 읽은 것
 * @typedef {{ key: string, id?: string, name?: string, type?: string, required?: boolean, disabled?: boolean, willValidate?: boolean,
 *   valid?: boolean, customError?: boolean, valueMissing?: boolean, message?: string, checked?: boolean, value?: string,
 *   errorMissing?: string, errorInvalid?: string, error?: string, describedby?: string, ownError?: boolean }} Control
 * 칸마다의 표시. on: 지금 틀렸나, text: 오류 문장(숨겨도 남긴다), seen: 이 검사가 오류 칸에 한 번이라도 보였나(그때부터 오류 칸을 둔다)
 * @typedef {{ on: boolean, text: string, seen?: boolean }} Mark
 * @typedef {{ controls: Control[], marks: Record<string, Mark> }} FieldState
 */

/**
 * 명령형 API
 * @typedef {{ invalid: () => string[] }} FieldValidateApi
 */
/**
 * 사건(cherrie-field-validate:<사건>)과 detail
 * @typedef {{ valid: {}, invalid: { fields: Array<Element | null> } }} FieldValidateEvents
 */

const DEFAULT_MISSING = "필수 항목입니다. 값을 입력해 주세요.";
const DEFAULT_INVALID = "형식이 올바르지 않습니다. 다시 확인해 주세요.";

/** 검사할 칸: 꺼진 칸은 빼고, 체크·라디오는 필수일 때만, 나머지는 필수이거나 브라우저 검사 대상일 때 */
export function checkable(/** @type {Control} */ c) {
  if (c.disabled) return false;
  if (c.type === "checkbox" || c.type === "radio") return !!c.required;
  return !!(c.required || c.willValidate);
}

/** 비었나. 체크·라디오는 값이 늘 있으므로 체크 여부(라디오는 묶음의 valueMissing)로 가린다 */
const empty = (/** @type {Control} */ c) => (c.type === "checkbox" ? !c.checked
  : c.type === "radio" ? !!c.valueMissing
    : String(c.value || "").trim() === "" || !!c.valueMissing);

/** 틀렸나. 다른 부품이 건 setCustomValidity 오류가 먼저. 빈 칸은 필수일 때만 틀림, 값이 있으면 꼴 검사 */
export function bad(/** @type {Control} */ c) {
  if (c.customError) return true;
  if (c.type === "checkbox" || c.type === "radio") return empty(c);
  if (String(c.value || "").trim() === "") return !!c.required;
  return c.valid === false;
}

/** 오류 문장: 다른 부품이 건 문장 → data-error-missing / data-error-invalid → data-error → 기본 문장 */
export function messageOf(/** @type {Control} */ c) {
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

/** 이 칸의 틀림 문장을 이 검사가 보여야 하나: 스스로 오류 칸을 그리는 부품이 건 오류(customError)는 그 부품이 보인다 */
export const showsHere = (/** @type {Control} */ c) => !(c.ownError && c.customError);

/** @type {import("./contract").ComponentSpec<FieldValidateApi, FieldValidateEvents>} */
export const fieldValidate = {
  name: "field-validate",
  parts: {
    root: { find: [{ self: true }], tag: "form" },
    control: {
      find: [{ native: "input:not([type=hidden]):not([type=submit]):not([type=button]):not([type=reset]):not([type=image]), select, textarea" }],
      many: true,
      live: { full: ["submit"], group: "name" },
      tag: "input",
      read: /** @type {any} */ (READ)
    },
    error: {
      generate: {
        tag: "div", each: "control", near: "control", closest: "[data-cherrie-part=field]", where: "append",
        fallback: [{ near: "control", where: "after" }]
      }
    }
  },
  create: init => createFieldValidate(init)
};

/**
 * 일부만 다시 읽은 칸을 지금 목록에 열쇠로 얹은 새 목록. 모르는 열쇠는 끝에 더한다
 * @param {Control[]} list
 * @param {Control[]} part
 */
export function overlay(list, part) {
  const byKey = new Map(part.map(c => [c.key, c]));
  const known = new Set(list.map(c => c.key));
  return [...list.map(c => byKey.get(c.key) || c), ...part.filter(c => !known.has(c.key))];
}

/** @param {MachineInit} init */
export function createFieldValidate(init) {
  /** @type {FieldState} */
  const initial = { controls: /** @type {Control[]} */ (init.items.control || []), marks: {} };

  /**
   * 오류 칸을 가진 칸의 열쇠: 라디오는 같은 name 의 첫 칸
   * @param {Control[]} controls
   * @param {Control} c
   */
  function boxKey(controls, c) {
    if (c.type !== "radio" || !c.name) return c.key;
    const first = controls.find(x => x.type === "radio" && x.name === c.name);
    return first ? first.key : c.key;
  }
  const boxId = (/** @type {Control[]} */ controls, /** @type {string} */ key) => {
    const c = controls.find(x => x.key === key);
    return `${(c && c.id) || `cherrie-field-${key}`}-err`;
  };

  /**
   * 지금 칸들로 표시를 다시 매긴다. 오류 칸은 묶음에서 하나라도 틀리면 보인다
   * @param {Control[]} controls
   * @param {Record<string, Mark>} marks
   * @param {Record<string, boolean>} flags
   */
  function remark(controls, marks, flags) {
    /** @type {Record<string, Mark>} */
    const next = { ...marks };
    Object.entries(flags).forEach(([key, on]) => {
      const c = controls.find(x => x.key === key);
      if (!c) return;
      const prev = next[key];
      next[key] = { on, text: on ? messageOf(c) : (prev ? prev.text : ""), seen: !!(prev && prev.seen) || (on && showsHere(c)) };
    });
    return next;
  }

  /**
   * @param {FieldState} s
   * @param {MachineEvent} e
   * @param {Effect[]} fx
   * @returns {FieldState}
   */
  function transition(s, e, fx) {
    switch (e.type) {
      case "$items": {
        if (e.part !== "control") return s;
        return { ...s, controls: /** @type {Control[]} */ (e.items) };
      }
      case "submit": {
        const controls = /** @type {Control[]} */ (e.controls || s.controls);
        /** @type {Record<string, boolean>} */
        const flags = {};
        /** @type {Control[]} */
        const invalid = [];
        controls.filter(checkable).forEach(c => {
          const b = bad(c);
          if (b || s.marks[c.key]) flags[c.key] = b;
          if (b) invalid.push(c);
        });
        const next = { controls, marks: remark(controls, s.marks, flags) };
        if (!invalid.length) {
          fx.push(/** @satisfies {import("./contract").Emit<FieldValidateEvents, "valid">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:valid` }));
          return next;
        }
        fx.push({ type: "focus", target: ref("control", invalid[0].key) });
        fx.push(/** @satisfies {import("./contract").Emit<FieldValidateEvents, "invalid">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:invalid`, detail: { fields: invalid.map(c => ref("control", c.key)) } }));
        invalid.forEach(c => fx.push({ type: "replay", target: ref("control", c.key), attr: "data-shake", closest: "[data-cherrie-part=wrap]" }));
        return next;
      }
      case "edit": {
        // 고치는 중: 이 검사가 틀렸다고 한 칸이 맞아지면 지운다(라디오는 묶음 전부).
        // 연결 층은 바뀐 칸과 그 묶음만 다시 읽어 준다. 나머지 칸은 지금 것을 쓴다
        const controls = e.controls ? overlay(s.controls, /** @type {Control[]} */ (e.controls)) : s.controls;
        const c = controls.find(x => x.key === e.key);
        if (!c) return { ...s, controls };
        const group = c.type === "radio" && c.name ? controls.filter(x => x.type === "radio" && x.name === c.name) : [c];
        /** @type {Record<string, boolean>} */
        const flags = {};
        group.forEach(x => { if (s.marks[x.key] && s.marks[x.key].on && !bad(x)) flags[x.key] = false; });
        return Object.keys(flags).length ? { controls, marks: remark(controls, s.marks, flags) } : { ...s, controls };
      }
      default:
        return s;
    }
  }

  /** 칸의 오류 칸이 보이나: 그 칸을 가리키는 묶음(라디오) 가운데 하나라도 틀렸고, 그 문장을 이 검사가 보여야 하나 */
  const shown = (/** @type {FieldState} */ s, /** @type {Control} */ c) => !!(s.marks[c.key] && s.marks[c.key].on && showsHere(c));
  /** @param {FieldState} s @param {string} key */
  function boxOn(s, key) {
    return s.controls.some(c => boxKey(s.controls, c) === key && shown(s, c));
  }
  /** @param {FieldState} s @param {string} key */
  function boxText(s, key) {
    const c = s.controls.find(x => boxKey(s.controls, x) === key && shown(s, x));
    const m = s.marks[c ? c.key : key];
    return m ? m.text : "";
  }

  /**
   * @param {FieldState} s
   * @param {string} part
   * @param {string | undefined} key
   * @param {(e: MachineEvent) => void} send
   * @returns {PropBundle | null}
   */
  function props(s, part, key, send) {
    switch (part) {
      case "root": {
        const live = (/** @type {EventInfo} */ info) => /** @type {Control[] | undefined} */ (info.items && info.items.control) || undefined;
        return {
          ...bundle({ novalidate: true }, {
            submit: (ev, info) => {
              if (!info.self || info.noValidate) return;
              const controls = live(info) || s.controls;
              // 폼 자신과 그 뒤 듣개(앱의 submit 처리기)에 닿기 전에 멈춘다
              if (controls.some(c => checkable(c) && bad(c))) {
                ev.preventDefault();
                if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
              }
              send({ type: "submit", controls });
            },
            input: (ev, info) => { const key = (info.targetItems || {}).control; if (key) send({ type: "edit", key, controls: live(info) }); },
            change: (ev, info) => { const key = (info.targetItems || {}).control; if (key) send({ type: "edit", key, controls: live(info) }); }
          }),
          capture: /** @type {["submit"]} */ (["submit"])
        };
      }
      case "control": {
        const m = key !== undefined ? s.marks[key] : undefined;
        if (!m) return bundle();
        const c = s.controls.find(x => x.key === key);
        const id = boxId(s.controls, boxKey(s.controls, c || { key: /** @type {string} */ (key) }));
        // 오류 칸을 이 검사가 보이지 않는 칸(스스로 그리는 부품의 오류)은 aria-describedby 에 더하지 않는다
        return bundle({ ...invalidAttrs(m.on), "aria-describedby": describedBy(c && c.describedby, id, m.on && (!c || showsHere(c))) });
      }
      case "error": {
        if (key === undefined) return null;
        const c = s.controls.find(x => x.key === key);
        if (!c || boxKey(s.controls, c) !== key) return null;
        const made = s.controls.some(x => boxKey(s.controls, x) === key && s.marks[x.key] && (s.marks[x.key].seen || shown(s, x)));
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
    children: (/** @type {FieldState} */ s, /** @type {string} */ part, /** @type {(e: MachineEvent) => void} */ send, /** @type {string | undefined} */ key) => (part === "error" && key !== undefined ? errorChildren(boxText(s, key)) : undefined),
    /** @param {(e: MachineEvent) => void} send @param {() => FieldState} get */
    api: (send, get) => /** @satisfies {FieldValidateApi} */ ({
      /** 지금 틀렸다고 표시한 칸의 열쇠 */
      invalid: () => Object.entries(get().marks).filter(([, m]) => m.on).map(([k]) => k)
    })
  });
}
