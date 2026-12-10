/* 시범용 디자인 접착 — 디자인 묶음이 할 일을 시범 화면에서 대신한다. 공개 묶음에 넣지 않는다.
   헤드리스 연결 층이 만들어 넣은 요소는 data-cherrie-part 만 갖는다. 여기서 부위 대응표(아래 PART_CLASS)를 보고
   디자인 클래스를 달고, 아이콘 자리(빈 svg[data-icon])를 그림으로 채운다. 의존은 디자인 → 헤드리스 한쪽이다.
   다음 단계(대응표 + React)에서 이 표는 부위 대응표 파일로 옮겨 간다. */

/** 부품 → 부위 → 디자인 클래스. 헤드리스가 만드는 부위만 적는다(작성자 마크업의 부위는 작성자가 클래스를 쓴다) */
export const PART_CLASS = {
  combobox: {
    clear: "cherrie-combobox__clear",
    toggle: "cherrie-combobox__toggle",
    listbox: "cherrie-listbox",
    option: "cherrie-listbox__option",
    "create-option": "cherrie-listbox__option",
    group: "cherrie-listbox__groupbox",
    "group-label": "cherrie-listbox__group",
    separator: "cherrie-listbox__sep",
    status: "cherrie-listbox__status",
    spinner: "cherrie-spinner",
    "option-icon": "cherrie-listbox__icon",
    "create-icon": "cherrie-listbox__icon cherrie-listbox__icon--create",
    "option-label": "cherrie-listbox__label",
    hit: "cherrie-listbox__hit",
    "option-meta": "cherrie-listbox__meta",
    "option-check": "cherrie-listbox__check"
  },
  drawer: {
    back: "cherrie-drawer__back"
  }
};

const SVG_NS = "http://www.w3.org/2000/svg";

/** @param {{ component: string, part: string, element: Element }} args */
export function decorate({ component, part, element }) {
  const cls = (PART_CLASS[component] || {})[part];
  if (cls) element.classList.add(...cls.split(" "));
  if (element.namespaceURI === SVG_NS && element.hasAttribute("data-icon") && window.Cherrie && window.Cherrie.icon) {
    const art = window.Cherrie.icon(element.getAttribute("data-icon"), { weight: element.getAttribute("data-weight") });
    if (art) {
      element.innerHTML = art.innerHTML;
      element.setAttribute("data-weight", art.getAttribute("data-weight"));
      element.classList.add("cherrie-icon");
    }
  }
}
