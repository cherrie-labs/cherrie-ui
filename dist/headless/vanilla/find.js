/* 생성물 — 고치지 않는다. 원천: src/headless/vanilla/find.js. 다시 만들기: node scripts/build_packages.mjs */
import { isChanged } from "../dom/baseline.js";
const PART_ATTR = "data-cherrie-part";
const esc = (s) => typeof CSS !== "undefined" && CSS.escape ? CSS.escape(s) : String(s).replace(/"/g, '\\"');
export const finderKey = (f) => JSON.stringify(f);
function safeDecode(v) {
  try {
    return decodeURIComponent(v);
  } catch (e) {
    return "";
  }
}
function modalBox(el) {
  for (let n = el.parentElement; n; n = n.parentElement) if (n.tagName === "DIALOG" && !openNonModal(n)) return n;
  return null;
}
function openNonModal(el) {
  try {
    return el.hasAttribute("open") && !el.matches(":modal");
  } catch {
    return false;
  }
}
export function findPart(root, name, spec, scope, claimedByInner, partEls) {
  const box = scope || root;
  let list = spec.find || [];
  if (!list.length && spec.generate) return spec.many ? [] : null;
  if (!list.some((f) => "part" in f)) list = list.concat([{ part: true }]);
  for (const f of list) {
    let hits = [];
    let scoped = true;
    if ("self" in f) {
      hits = [root];
      scoped = false;
    } else if ("role" in f) hits = [...box.querySelectorAll(f.role.map((r) => `[role="${r}"]`).join(","))];
    else if ("native" in f) hits = [...box.querySelectorAll(f.native)];
    else if ("attr" in f && f.anywhere) {
      hits = [...root.ownerDocument.querySelectorAll(`[${f.attr}]`)];
      if (f.owner) {
        const owner = (
          /** @type {string} */
          f.owner
        );
        const roots = [...root.ownerDocument.querySelectorAll(`[data-cherrie="${esc(root.getAttribute("data-cherrie") || "")}"]`)];
        const outside = roots.find((r) => !modalBox(r)) || roots[0] || null;
        hits = hits.filter((el) => {
          const to = (el.getAttribute(owner) || "").trim();
          if (to) return to === root.id;
          const box2 = modalBox(el);
          return (box2 && roots.find((r) => box2.contains(r)) || outside) === root;
        });
      }
      scoped = false;
    } else if ("attr" in f) hits = [...box.querySelectorAll(`[${f.attr}]`)];
    else if ("part" in f) hits = [...box.querySelectorAll(`[${PART_ATTR}="${esc(name)}"]`)];
    else if ("idref" in f) {
      const from = f.from && partEls ? partEls(f.from) : null;
      const srcs = f.from ? Array.isArray(from) ? from : from ? [from] : [] : [root];
      const ids = srcs.flatMap((src) => {
        const all = (src.getAttribute(f.idref) || "").trim().split(/\s+/).filter(Boolean).map((v) => f.idref === "href" ? v.charAt(0) === "#" ? safeDecode(v.slice(1)) : "" : v).filter(Boolean);
        return f.from ? all : all.slice(0, 1);
      });
      hits = ids.map((id) => root.ownerDocument.getElementById(id)).filter(
        /** @returns {el is HTMLElement} */
        (el) => !!el && !hits.includes(el)
      );
      hits = hits.filter((el, i) => hits.indexOf(el) === i);
      scoped = false;
    } else if ("sibling" in f) {
      const prev = root.previousElementSibling;
      const skip = prev && f.notParts && f.notParts.includes(prev.getAttribute("data-cherrie-part") || "");
      hits = prev && !skip ? [prev] : [];
      scoped = false;
    } else if ("labels" in f) {
      hits = box && "labels" in box && box.labels ? [.../** @type {any} */
      box.labels] : [];
    } else if ("closest" in f) {
      const el = root.closest(f.closest);
      hits = el ? [el] : [];
      scoped = false;
    } else if ("opener" in f) {
      hits = root.id ? [...root.ownerDocument.querySelectorAll(`[${f.opener}="${esc(root.id)}"]`)] : [];
      scoped = false;
    } else if ("linkTo" in f) {
      const to = partEls ? partEls(f.linkTo) : null;
      const ids = new Set((Array.isArray(to) ? to : to ? [to] : []).map((el) => el.id).filter(Boolean));
      hits = ids.size ? [...root.ownerDocument.querySelectorAll('a[href^="#"]')].filter((a) => ids.has(safeDecode((a.getAttribute("href") || "").slice(1)))) : [];
      scoped = false;
    }
    if (scoped) {
      const key = finderKey(f);
      hits = hits.filter((el) => !claimedByInner(el, key));
    }
    if (hits.length) return spec.many ? hits : hits[0];
  }
  return spec.many ? [] : null;
}
export function readValue(rs, el, partEl, mode = "default") {
  if (rs.any) {
    let last;
    for (const r of rs.any) {
      last = readValue(r, el, partEl, mode);
      if (last !== void 0 && last !== null && last !== "" && last !== false) return last;
    }
    return rs.default !== void 0 ? rs.default : last;
  }
  let node = rs.part ? partEl(rs.part) : el;
  if (node && rs.depth) {
    let n = 0;
    for (let p = node.parentElement; p; p = p.parentElement) if (p.matches(rs.depth)) n++;
    return n;
  }
  if (node && rs.count) {
    const hits = [...node.querySelectorAll(rs.count)];
    return rs.changed ? hits.filter((h) => isChanged(h, mode)).length : hits.length;
  }
  if (node && rs.ancestor) node = node.closest(rs.ancestor);
  if (node && rs.descendant) node = node.querySelector(rs.descendant);
  if (!node) return rs.default;
  let v;
  if (rs.text) v = (node.textContent || "").trim();
  else if (rs.elements) v = [...node.children].filter((c) => c.localName !== "wbr").length;
  else if (rs.prop) v = rs.prop.split(".").reduce(
    (o, k) => o == null ? o : o[k],
    /** @type {any} */
    node
  );
  else if (rs.attr) {
    if (rs.present) v = node.hasAttribute(rs.attr);
    else if (rs.equals !== void 0) v = node.getAttribute(rs.attr) === rs.equals;
    else v = node.getAttribute(rs.attr);
  }
  if (rs.number && v != null) v = Number(v);
  if (v === void 0 || v === null || typeof v === "number" && Number.isNaN(v)) return rs.default;
  return v;
}
export function watchedAttrs(rs, out = /* @__PURE__ */ new Set()) {
  if (rs.any) rs.any.forEach((r) => watchedAttrs(r, out));
  if (rs.attr) out.add(rs.attr);
  if (rs.prop) out.add(rs.prop.split(".")[0].toLowerCase());
  if (rs.count) for (const m of rs.count.matchAll(/\[([a-zA-Z][\w-]*)/g)) out.add(m[1].toLowerCase());
  return out;
}
export function finderAttrs(ps, out = /* @__PURE__ */ new Set()) {
  if (!ps.find || !ps.find.length) return out;
  out.add(PART_ATTR);
  ps.find.forEach((f) => {
    if ("role" in f) out.add("role");
    else if ("attr" in f) {
      out.add(f.attr);
      if (f.owner) out.add(f.owner);
    } else if ("idref" in f) out.add(f.idref);
    else if ("opener" in f) out.add(f.opener);
    else if ("linkTo" in f) out.add("href");
  });
  return out;
}
const INTERACTIVE = "a,button,input,select,textarea,label,summary,[contenteditable]:not([contenteditable=false]),[popover],[role=button],[role=link],[role=checkbox],[role=radio],[role=switch],[role=tab],[role=option],[role=combobox],[role=textbox],[role=searchbox],[role=slider],[role=spinbutton],[role=menuitem],[role=menuitemcheckbox],[role=menuitemradio]";
export function interactiveBetween(target, el) {
  for (let n = target; n && n.nodeType === 1 && n !== el; n = n.parentElement) {
    if (n.matches(INTERACTIVE)) return true;
  }
  return false;
}
export function labelOf(root) {
  const ids = (root.getAttribute("aria-labelledby") || "").trim().split(/\s+/).filter(Boolean);
  const text = ids.map((id) => root.ownerDocument.getElementById(id)).filter(Boolean).map((el) => (
    /** @type {string} */
    /** @type {Element} */
    el.textContent.trim()
  )).join(" ");
  return text || root.getAttribute("aria-label") || "";
}
