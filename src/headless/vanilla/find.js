/* 부위 찾기와 값 읽기 — 부품 명세(parts·options)의 자료만 보고 요소를 찾는다. 부품 이름으로 갈라지지 않는다.
   찾는 차례: 명세의 find 목록(role → 네이티브 요소 → Q9 속성 …), 그리고 [data-cherrie-part]. 클래스는 한 번도 읽지 않는다. */

import { isChanged } from "../dom/baseline.js";

/** @typedef {import("../core/contract").PartSpec} PartSpec */
/** @typedef {import("../core/contract").Finder} Finder */
/** @typedef {import("../core/contract").ReadSpec} ReadSpec */

/** 부위 이름표. 찾기 목록의 마지막 차례다 */
const PART_ATTR = "data-cherrie-part";

/** @param {string} s */
const esc = s => (typeof CSS !== "undefined" && CSS.escape ? CSS.escape(s) : String(s).replace(/"/g, '\\"'));

/** 찾기 하나의 서명. 같은 서명을 가진 안쪽 부품의 요소는 바깥 부품이 가져가지 않는다(대화상자 안 대화상자의 닫기 단추) */
/** @param {Finder} f */
export const finderKey = f => JSON.stringify(f);

/** href 의 # 뒤를 푼다. 잘못된 % 꼴이면 빈 글자 @param {string} v */
function safeDecode(v) {
  try { return decodeURIComponent(v); } catch (e) { return ""; }
}

/**
 * 요소를 품은 가장 가까운 <dialog>(네이티브 요소 검사)
 * @param {Element} el
 * @returns {Element | null}
 */
function modalBox(el) {
  // 모달이 아닌 채 열린 <dialog open>(show() 로 연 것) 안은 모달 안으로 치지 않는다. 그 안의 단추는 바깥 영역에 묶인다.
  // 닫힌 dialog 는 모달로 열릴 자리로 본다(열 때마다 다시 찾지 않아도 묶임이 맞게)
  for (let n = el.parentElement; n; n = n.parentElement) if (n.tagName === "DIALOG" && !openNonModal(n)) return n;
  return null;
}
/** @param {Element} el */
function openNonModal(el) {
  try { return el.hasAttribute("open") && !el.matches(":modal"); } catch { return false; }
}

/**
 * @param {Element} root 이 부품의 뿌리
 * @param {string} name 부위 이름
 * @param {PartSpec} spec
 * @param {Element | null} scope within 부위의 요소(없으면 root)
 * @param {(el: Element, key: string) => boolean} claimedByInner 안쪽 부품이 같은 찾기로 가져가는 요소인가
 * @param {(part: string) => Element | Element[] | null} [partEls] 다른 부위의 요소(idref 의 from)
 * @returns {Element | Element[] | null}
 */
export function findPart(root, name, spec, scope, claimedByInner, partEls) {
  const box = scope || root;
  /** @type {Finder[]} */
  let list = spec.find || [];
  if (!list.length && spec.generate) return spec.many ? [] : null;
  if (!list.some(f => "part" in f)) list = list.concat([{ part: true }]);
  for (const f of list) {
    /** @type {Element[]} */
    let hits = [];
    let scoped = true;
    if ("self" in f) { hits = [root]; scoped = false; }
    else if ("role" in f) hits = [...box.querySelectorAll(f.role.map(r => `[role="${r}"]`).join(","))];
    else if ("native" in f) hits = [...box.querySelectorAll(f.native)];
    else if ("attr" in f && f.anywhere) {
      hits = [...root.ownerDocument.querySelectorAll(`[${f.attr}]`)];
      // owner: 요소가 owner 속성으로 뿌리 id 를 가리키면 그 뿌리 것. 값이 없으면 뿌리 하나에만 묶인다(두 번 묶이지 않게):
      // 요소가 든 <dialog> 안에 같은 data-cherrie 뿌리가 있으면 그것, 없으면 <dialog> 밖의 첫 뿌리(그것도 없으면 문서의 첫 뿌리)
      if (f.owner) {
        const owner = /** @type {string} */ (f.owner);
        const roots = [...root.ownerDocument.querySelectorAll(`[data-cherrie="${esc(root.getAttribute("data-cherrie") || "")}"]`)];
        const outside = roots.find(r => !modalBox(r)) || roots[0] || null;
        hits = hits.filter(el => {
          const to = (el.getAttribute(owner) || "").trim();
          if (to) return to === root.id;
          const box = modalBox(el);
          return ((box && roots.find(r => box.contains(r))) || outside) === root;
        });
      }
      scoped = false;
    }
    else if ("attr" in f) hits = [...box.querySelectorAll(`[${f.attr}]`)];
    else if ("part" in f) hits = [...box.querySelectorAll(`[${PART_ATTR}="${esc(name)}"]`)];
    else if ("idref" in f) {
      // from 이 있으면 그 부위의 요소들(모음이면 모두)이 가리키는 id 들, 없으면 뿌리가 가리키는 첫 id
      const from = f.from && partEls ? partEls(f.from) : null;
      const srcs = f.from ? (Array.isArray(from) ? from : from ? [from] : []) : [root];
      const ids = srcs.flatMap(src => {
        // href 처럼 # 로 시작하는 값은 # 뒤(고친 꼴)를 id 로 읽는다. # 가 아닌 주소(다른 쪽 링크)는 가리키는 id 가 없다
        const all = (src.getAttribute(f.idref) || "").trim().split(/\s+/).filter(Boolean)
          .map(v => (f.idref === "href" ? (v.charAt(0) === "#" ? safeDecode(v.slice(1)) : "") : v)).filter(Boolean);
        return f.from ? all : all.slice(0, 1);
      });
      hits = ids.map(id => root.ownerDocument.getElementById(id)).filter(/** @returns {el is HTMLElement} */ el => !!el && !hits.includes(el));
      hits = hits.filter((el, i) => hits.indexOf(el) === i);
      scoped = false;
    } else if ("sibling" in f) {
      const prev = root.previousElementSibling;
      // 앞 형제가 앞 부품이 만들어 넣은 부위(말풍선·알림 칸)면 대상이 없다. 클래스가 아니라 data-cherrie-part 로 가린다
      const skip = prev && f.notParts && f.notParts.includes(prev.getAttribute("data-cherrie-part") || "");
      hits = prev && !skip ? [prev] : [];
      scoped = false;
    } else if ("labels" in f) {
      // 이름표: within 부위(폼 조작부)의 <label for>·감싼 label. 연결 층이 아니라 브라우저가 이어 준 것을 그대로 쓴다
      hits = box && "labels" in box && box.labels ? [.../** @type {any} */ (box).labels] : [];
    } else if ("closest" in f) {
      const el = root.closest(f.closest);
      hits = el ? [el] : [];
      scoped = false;
    } else if ("opener" in f) {
      hits = root.id ? [...root.ownerDocument.querySelectorAll(`[${f.opener}="${esc(root.id)}"]`)] : [];
      scoped = false;
    } else if ("linkTo" in f) {
      // 문서 어디서든 href="#id" 가 linkTo 부위(모음이면 모두)의 id 를 가리키는 링크(건너뛰기 링크)
      const to = partEls ? partEls(f.linkTo) : null;
      const ids = new Set((Array.isArray(to) ? to : to ? [to] : []).map(el => el.id).filter(Boolean));
      hits = ids.size ? [...root.ownerDocument.querySelectorAll('a[href^="#"]')].filter(a => ids.has(safeDecode((a.getAttribute("href") || "").slice(1)))) : [];
      scoped = false;
    }
    if (scoped) {
      const key = finderKey(f);
      hits = hits.filter(el => !claimedByInner(el, key));
    }
    if (hits.length) return spec.many ? hits : hits[0];
  }
  return spec.many ? [] : null;
}

/**
 * 값 하나 읽기
 * @param {ReadSpec} rs
 * @param {Element | null} el 기본 대상(옵션이면 root, 모음 항목이면 항목)
 * @param {(part: string) => Element | null} partEl
 * @param {import("../dom/baseline.js").BaselineMode} [mode] changed 가 견줄 처음 값(바닐라 "default", React·Vue "first". dom/baseline.js)
 * @returns {unknown}
 */
export function readValue(rs, el, partEl, mode = "default") {
  if (rs.any) {
    let last;
    for (const r of rs.any) {
      last = readValue(r, el, partEl, mode);
      if (last !== undefined && last !== null && last !== "" && last !== false) return last;
    }
    return rs.default !== undefined ? rs.default : last;
  }
  let node = rs.part ? partEl(rs.part) : el;
  if (node && rs.depth) {
    // 그 선택자에 맞는 조상의 수(자신은 세지 않는다). 나무 항목의 깊이
    let n = 0;
    for (let p = node.parentElement; p; p = p.parentElement) if (p.matches(rs.depth)) n++;
    return n;
  }
  if (node && rs.count) {
    // 안쪽에서 선택자에 맞는 요소 수. changed 면 처음 값과 다른 폼 조작부만. 계약 변경(0.2 7단계 FilterBar)
    const hits = [...node.querySelectorAll(rs.count)];
    return rs.changed ? hits.filter(h => isChanged(h, mode)).length : hits.length;
  }
  if (node && rs.ancestor) node = node.closest(rs.ancestor);
  if (node && rs.descendant) node = node.querySelector(rs.descendant);
  if (!node) return rs.default;
  /** @type {any} */
  let v;
  if (rs.text) v = (node.textContent || "").trim();
  // 자식 요소 수. 줄 꺾을 자리(<wbr>)는 내용이 아니다(목차가 넣는다)
  else if (rs.elements) v = [...node.children].filter(c => c.localName !== "wbr").length;
  // 점 경로(validity.valueMissing)는 차례로 따라간다. 계약 변경(0.2 7단계 input)
  else if (rs.prop) v = rs.prop.split(".").reduce((o, k) => (o == null ? o : o[k]), /** @type {any} */ (node));
  else if (rs.attr) {
    if (rs.present) v = node.hasAttribute(rs.attr);
    else if (rs.equals !== undefined) v = node.getAttribute(rs.attr) === rs.equals;
    else v = node.getAttribute(rs.attr);
  }
  if (rs.number && v != null) v = Number(v);
  if (v === undefined || v === null || (typeof v === "number" && Number.isNaN(v))) return rs.default;
  return v;
}

/**
 * 읽기 명세가 보는 속성 이름(바뀌면 다시 읽는다). 프로퍼티는 같은 이름의 속성으로 본다
 * @param {ReadSpec} rs
 * @param {Set<string>} [out]
 * @returns {Set<string>}
 */
export function watchedAttrs(rs, out = new Set()) {
  if (rs.any) rs.any.forEach(r => watchedAttrs(r, out));
  if (rs.attr) out.add(rs.attr);
  if (rs.prop) out.add(rs.prop.split(".")[0].toLowerCase());
  // 세는 선택자 안의 속성 이름(aria-pressed, data-default …)
  if (rs.count) for (const m of rs.count.matchAll(/\[([a-zA-Z][\w-]*)/g)) out.add(m[1].toLowerCase());
  return out;
}

/**
 * 부위 찾기가 보는 속성 이름(바뀌면 다시 찾는다). 찾기 목록 끝에 늘 붙는 data-cherrie-part 도 넣는다
 * @param {PartSpec} ps
 * @param {Set<string>} out
 */
export function finderAttrs(ps, out = new Set()) {
  if (!ps.find || !ps.find.length) return out;
  out.add(PART_ATTR);
  ps.find.forEach(f => {
    if ("role" in f) out.add("role");
    else if ("attr" in f) { out.add(f.attr); if (f.owner) out.add(f.owner); }
    else if ("idref" in f) out.add(f.idref);
    else if ("opener" in f) out.add(f.opener);
    else if ("linkTo" in f) out.add("href");
  });
  return out;
}

/**
 * 조작 요소(EventInfo.interactive). 계약 변경(0.2 7단계 DataTable).
 * 요소와 역할로만 고른다(부품 이름으로 고르지 않는다). 시각 표시·상태 점처럼 누를 것이 아닌 부품 안을 누르면 조작이 아니다
 */
const INTERACTIVE = "a,button,input,select,textarea,label,summary,[contenteditable]:not([contenteditable=false]),[popover]," +
  "[role=button],[role=link],[role=checkbox],[role=radio],[role=switch],[role=tab],[role=option],[role=combobox],[role=textbox]," +
  "[role=searchbox],[role=slider],[role=spinbutton],[role=menuitem],[role=menuitemcheckbox],[role=menuitemradio]";

/**
 * 이벤트 대상에서 듣개를 단 요소 바로 아래까지 사이에 조작 요소가 있는가(듣개를 단 요소 자신은 세지 않는다)
 * @param {any} target
 * @param {Element} el
 */
export function interactiveBetween(target, el) {
  for (let n = target; n && n.nodeType === 1 && n !== el; n = n.parentElement) {
    if (n.matches(INTERACTIVE)) return true;
  }
  return false;
}

/**
 * 뿌리의 이름: aria-labelledby 가 가리키는 글자, 없으면 aria-label
 * @param {Element} root
 */
export function labelOf(root) {
  const ids = (root.getAttribute("aria-labelledby") || "").trim().split(/\s+/).filter(Boolean);
  const text = ids.map(id => root.ownerDocument.getElementById(id)).filter(Boolean).map(el => /** @type {string} */ (/** @type {Element} */ (el).textContent).trim()).join(" ");
  return text || root.getAttribute("aria-label") || "";
}
