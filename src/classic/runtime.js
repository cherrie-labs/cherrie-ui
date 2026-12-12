/* 스크립트 태그 묶음의 헤드리스 실행부 — 코어 명세·바닐라 연결 층·디자인 꾸미기를 전역 Cherrie 하나로 잇는다.
   묶음은 조각으로 나뉜다(scripts/build_classic.mjs). 이 파일과 이 파일이 가져오는 모듈이 실행 조각(h-runtime)이고,
   나머지 코어 모듈은 파일마다 조각 하나다. 조각은 define 으로 자기 모듈과 부위 대응표 몫을 등록하고, 마지막 조각(h-start)이 begin 을 부른다.
   쓰는 부품의 조각만 실어도 같은 차례로 돈다(dist/parts/).
   전체 묶음(components/bundle.js·dist/cherrie.js)은 조각 대신 같은 모듈을 IIFE 하나로 묶은 통째 조각(h-headless.js)을 싣는다.
   거기서는 통째 조각이 같은 차례로 define 을 부르고, 그 끝의 begin() 이 시작을 맡는다. */

import { start } from "../headless/vanilla/index.js";
import { config } from "../headless/core/config.js";
import { createDecorator } from "../design/decorate.js";
import { partmap } from "../design/partmap.js";
import { followPressedIcons } from "../design/pressed-icons.js";

/** @typedef {import("../headless/core/contract").ComponentSpec} ComponentSpec */
/** @typedef {Record<string, unknown>} Namespace 모듈 하나가 내보낸 것 */
/** @typedef {{ icon?: (name: string, opts?: { weight?: string }) => Element | null, config?: (opts?: { now?: unknown }) => { now: unknown } } & Record<string, unknown>} CherrieGlobal */

const host = /** @type {{ Cherrie?: CherrieGlobal }} */ (/** @type {unknown} */ (window));
/** 전역 이름. 디자인 층 스크립트(src/js/00-core.js)가 먼저 만들어 둔 것에 더한다. 없으면 만든다(헤드리스 조각만 실은 쪽) */
const Cherrie = host.Cherrie || (host.Cherrie = {});

/** 조각이 등록한 모듈(경로 → 내보낸 것). 다른 조각이 가져다 쓴다 @type {Record<string, Namespace>} */
const modules = {};
/** 등록된 명세(등록 차례) @type {ComponentSpec[]} */
const specs = [];

/** @param {unknown} v @returns {v is ComponentSpec} */
const isSpec = v => {
  if (!v || typeof v !== "object") return false;
  const s = /** @type {Record<string, unknown>} */ (v);
  return typeof s.name === "string" && typeof s.create === "function" && !!s.parts && typeof s.parts === "object";
};

/**
 * 조각 하나를 등록한다
 * @param {string} key 모듈 경로(src 기준)
 * @param {Namespace} ns 그 모듈이 내보낸 것
 * @param {Record<string, unknown>} [parts] 그 모듈의 명세가 쓰는 부위 대응표 몫
 */
export function define(key, ns, parts) {
  modules[key] = ns;
  if (parts) Object.assign(partmap, parts);
  Object.values(ns).forEach(v => { if (isSpec(v) && !specs.includes(v)) specs.push(v); });
}

/** 대응표의 아이콘 등록부에 없는 아이콘(옵션의 data-icon 등)은 아이콘 그리기(src/js/01-icons.js 의 Cherrie.icon)에서 받는다 */
const iconSource = (/** @type {string} */ name, /** @type {string} */ weight) => {
  const art = Cherrie.icon ? Cherrie.icon(name, { weight }) : null;
  return art ? art.innerHTML : null;
};

const REGION = '[data-cherrie~="toast"]';
/** 알림 명세가 이 묶음에 실렸나(부품별 묶음에서 Toast 를 고르지 않으면 없다) */
const hasToast = () => specs.some(sp => sp.name === "toast");
/**
 * 알림을 띄울 영역. 문서에 알림 영역(data-cherrie="toast")이 없으면 body 끝에 기본 영역 하나를 만든다.
 * 알림은 뿌리 없이 부르는 유일한 부품이라 이 편의만 둔다(코어와 연결 층의 계약은 그대로다)
 * @returns {Element}
 */
function toastRegion() {
  const found = document.querySelector(REGION);
  if (found) return found;
  const made = document.createElement("div");
  made.className = "cherrie-toast-region";
  made.setAttribute("data-cherrie", "toast");
  document.body.append(made);
  return made;
}

/** @typedef {{ id: string, close: () => void }} ToastHandle */
/** @typedef {{ show: (opts: Record<string, unknown>) => ToastHandle }} ToastApi */
let warned = false;
/** @param {Record<string, unknown>} opts @returns {ToastHandle | null} */
function showNow(opts) {
  if (!hasToast()) {
    if (!warned) console.warn("Cherrie: 알림(Toast) 부품이 이 묶음에 없다. 부품 묶음에 Toast 를 더한다");
    warned = true;
    return null;
  }
  const get = /** @type {((el: Element) => ToastApi | null) | undefined} */ (Cherrie.get);
  const api = get ? get(toastRegion()) : null;
  return api ? api.show(opts) : null;
}

/**
 * 알림 하나를 띄운다. Cherrie.get(알림 영역).show(opts) 와 같고, 영역이 없으면 기본 영역을 만든다.
 * 문서를 읽는 중에 부르면 다 읽은 뒤에 띄운다(아직 읽히지 않은 작성자 영역을 두고 기본 영역을 또 만들지 않게).
 * 그때 돌려주는 것의 id 는 뜬 뒤에 채워지고, close 는 뜨기 전이면 띄우지 않는다
 * @param {Record<string, unknown>} opts
 * @returns {ToastHandle | null} 알림 부품이 묶음에 없으면 null
 */
export function toast(opts) {
  if (document.readyState !== "loading") return showNow(opts);
  /** @type {ToastHandle | null} */
  let shown = null;
  let cancelled = false;
  /** @type {ToastHandle} */
  const handle = { id: "", close: () => { cancelled = true; if (shown) shown.close(); } };
  document.addEventListener("DOMContentLoaded", () => {
    if (cancelled) return;
    shown = showNow(opts);
    if (shown) handle.id = shown.id;
  }, { once: true });
  return handle;
}

/** 알림 영역이 없는 쪽에서 data-cherrie-toast 단추를 누르면 기본 영역을 만들어 붙인다(누른 그 사건을 새 영역이 받는다) */
function watchToastTriggers() {
  const need = () => !document.querySelector(REGION);
  if (need() && document.querySelector("[data-cherrie-toast]")) toastRegion();
  document.addEventListener("click", e => {
    const t = e.target instanceof Element ? e.target.closest("[data-cherrie-toast]") : null;
    if (!t || !need()) return;
    const get = /** @type {((el: Element) => unknown) | undefined} */ (Cherrie.get);
    if (get) get(toastRegion());
  }, true);
}

let begun = false;
/** 등록된 명세를 문서에 붙인다. 문서를 읽는 중이면 다 읽은 뒤(DOMContentLoaded)에 붙는다. 한 번만 돈다 */
export function begin() {
  if (begun) return;
  begun = true;
  // 기준 시각은 Cherrie.config({ now }) 하나로 정한다(디자인 층 스크립트의 설정을 코어 설정으로 잇는다. 함수면 불러서)
  const outer = Cherrie.config;
  if (outer) config({ now: () => { const v = outer().now; return typeof v === "function" ? v() : v; } });
  if (hasToast()) { if (document.readyState !== "loading") watchToastTriggers(); else document.addEventListener("DOMContentLoaded", watchToastTriggers, { once: true }); }
  const api = start(specs, { decorate: createDecorator({ iconSource }) });
  Object.assign(Cherrie, { get: api.get, sync: api.sync, machine: api.machine, stop: api.stop });
  // 켜진 ToggleButton 의 아이콘 굵기는 디자인 몫이다(헤드리스는 aria-pressed 만 바꾼다)
  followPressedIcons(document, (name, weight) => iconSource(name, weight));
}

Object.assign(Cherrie, { __m: modules, __define: define, __begin: begin, __partmap: partmap, toast });
