/* 부위 찾기와 값 읽기 — 부품 명세(parts·options)의 자료만 보고 요소를 찾는다. 부품 이름으로 갈라지지 않는다.
   찾는 차례: 명세의 find 목록(role → 네이티브 요소 → Q9 속성 …), 그리고 [data-cherrie-part]. 클래스는 한 번도 읽지 않는다. */

/** @typedef {import("../core/contract").PartSpec} PartSpec */
/** @typedef {import("../core/contract").Finder} Finder */
/** @typedef {import("../core/contract").ReadSpec} ReadSpec */

/** 부위 이름표. 찾기 목록의 마지막 차례다 */
const PART_ATTR = "data-cherrie-part";

const esc = s => (typeof CSS !== "undefined" && CSS.escape ? CSS.escape(s) : String(s).replace(/"/g, '\\"'));

/** 찾기 하나의 서명. 같은 서명을 가진 안쪽 부품의 요소는 바깥 부품이 가져가지 않는다(대화상자 안 대화상자의 닫기 단추) */
export const finderKey = f => JSON.stringify(f);

/**
 * @param {Element} root 이 부품의 뿌리
 * @param {string} name 부위 이름
 * @param {PartSpec} spec
 * @param {Element | null} scope within 부위의 요소(없으면 root)
 * @param {(el: Element, key: string) => boolean} claimedByInner 안쪽 부품이 같은 찾기로 가져가는 요소인가
 * @returns {Element | Element[] | null}
 */
export function findPart(root, name, spec, scope, claimedByInner) {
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
    else if ("attr" in f) hits = [...box.querySelectorAll(`[${f.attr}]`)];
    else if ("part" in f) hits = [...box.querySelectorAll(`[${PART_ATTR}="${esc(name)}"]`)];
    else if ("idref" in f) {
      const id = (root.getAttribute(f.idref) || "").trim().split(/\s+/)[0];
      const el = id ? root.ownerDocument.getElementById(id) : null;
      hits = el ? [el] : [];
      scoped = false;
    } else if ("opener" in f) {
      hits = root.id ? [...root.ownerDocument.querySelectorAll(`[${f.opener}="${esc(root.id)}"]`)] : [];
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
 * @returns {unknown}
 */
export function readValue(rs, el, partEl) {
  if (rs.any) {
    let last;
    for (const r of rs.any) {
      last = readValue(r, el, partEl);
      if (last !== undefined && last !== null && last !== "" && last !== false) return last;
    }
    return rs.default !== undefined ? rs.default : last;
  }
  let node = rs.part ? partEl(rs.part) : el;
  if (node && rs.ancestor) node = node.closest(rs.ancestor);
  if (!node) return rs.default;
  /** @type {any} */
  let v;
  if (rs.text) v = (node.textContent || "").trim();
  else if (rs.prop) v = /** @type {any} */ (node)[rs.prop];
  else if (rs.attr) {
    if (rs.present) v = node.hasAttribute(rs.attr);
    else if (rs.equals !== undefined) v = node.getAttribute(rs.attr) === rs.equals;
    else v = node.getAttribute(rs.attr);
  }
  if (rs.number && v != null) v = Number(v);
  if (v === undefined || v === null || (typeof v === "number" && Number.isNaN(v))) return rs.default;
  return v;
}

/** 읽기 명세가 보는 속성 이름(바뀌면 다시 읽는다). 프로퍼티는 같은 이름의 속성으로 본다 */
export function watchedAttrs(rs, out = new Set()) {
  if (rs.any) rs.any.forEach(r => watchedAttrs(r, out));
  if (rs.attr) out.add(rs.attr);
  if (rs.prop) out.add(rs.prop.toLowerCase());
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
    else if ("attr" in f) out.add(f.attr);
    else if ("idref" in f) out.add(f.idref);
    else if ("opener" in f) out.add(f.opener);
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

/** 뿌리의 이름: aria-labelledby 가 가리키는 글자, 없으면 aria-label */
export function labelOf(root) {
  const ids = (root.getAttribute("aria-labelledby") || "").trim().split(/\s+/).filter(Boolean);
  const text = ids.map(id => root.ownerDocument.getElementById(id)).filter(Boolean).map(el => el.textContent.trim()).join(" ");
  return text || root.getAttribute("aria-label") || "";
}
