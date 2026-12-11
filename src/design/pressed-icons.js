/* Cherrie 디자인 묶음 — 켜진 ToggleButton 의 모양 아이콘(별·하트·종 …)을 채운 굵기(fill)로 그린다.
   헤드리스는 aria-pressed·aria-checked 만 바꾼다. 아이콘 굵기는 모양이라 디자인이 그 ARIA 상태를 읽고 그림을 바꾼다.
   글자·정렬 아이콘(text-italic, text-align-left …)은 fill 이 속이 찬 네모라 알아볼 수 없으므로 regular 로 둔다.
   목록 밖 아이콘은 data-fill-on 으로 고른다(옛 src/js/toggle-button.js 의 FILL_ON 과 같은 목록. 그 파일을 지우는 전환 PR 에서 이 목록이 원천이 된다). */

/** 채워도 모양이 그대로 읽히는 아이콘 */
export const FILL_ON = Object.freeze(["star", "heart", "bell", "eye", "lock-simple"]);

/**
 * 아이콘 하나가 지금 그려질 굵기
 * @param {string} name 아이콘 이름 @param {string | null} fillOn data-fill-on 값 @param {boolean} pressed
 */
export function pressedWeight(name, fillOn, pressed) {
  if (!pressed) return "regular";
  const fills = fillOn !== null && fillOn !== undefined ? fillOn !== "false" : FILL_ON.includes(name);
  return fills ? "fill" : "regular";
}

const SVGNS = "http://www.w3.org/2000/svg";
const isOn = /** @param {Element} b */ b => b.getAttribute("aria-pressed") === "true" || b.getAttribute("aria-checked") === "true";

/**
 * 바닐라: 문서의 켜고 끄는 단추(.cherrie-toggle-button)를 지켜보며 아이콘 굵기를 맞춘다. 디자인은 클래스로 부위를 찾는다.
 * @param {Document} doc
 * @param {(name: string, weight: string) => string | null} iconSource 굵기별 그림(svg 안쪽)
 * @returns {() => void} 그만 지켜보기
 */
export function followPressedIcons(doc, iconSource) {
  const paint = /** @param {Element} btn */ btn => {
    btn.querySelectorAll("[data-icon]").forEach(n => {
      // [data-icon] 으로 골랐으니 이름은 늘 있다
      const w = pressedWeight(/** @type {string} */ (n.getAttribute("data-icon")), n.getAttribute("data-fill-on"), isOn(btn));
      if (n.getAttribute("data-weight") === w) return;
      if (n.namespaceURI === SVGNS) {
        const art = iconSource(/** @type {string} */ (n.getAttribute("data-icon")), w);
        if (art === null || art === undefined) return;
        n.innerHTML = art;
      }
      n.setAttribute("data-weight", w); // 아직 svg 가 되기 전이면 속성만 바꾼다
    });
  };
  const all = () => doc.querySelectorAll(".cherrie-toggle-button").forEach(paint);
  all();
  const mo = new MutationObserver(records => {
    const seen = new Set();
    records.forEach(r => {
      const t = /** @type {Element} */ (r.target);
      const btn = t.nodeType === 1 ? t.closest(".cherrie-toggle-button") : null;
      if (btn) seen.add(btn);
      else if (r.type === "childList") r.addedNodes.forEach(n => { if (n.nodeType === 1) /** @type {Element} */ (n).querySelectorAll(".cherrie-toggle-button").forEach(b => seen.add(b)); });
    });
    seen.forEach(paint);
  });
  mo.observe(doc.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-pressed", "aria-checked", "data-icon"] });
  return () => mo.disconnect();
}
