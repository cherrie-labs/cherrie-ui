/* 움직임 켜기(머리에서 먼저 돈다). 켤 때만 <html class="app-motion"> 을 달고, 그 클래스가 있을 때만 CSS 가 구역을 숨긴 채 시작한다.
   끄는 조건: prefers-reduced-motion: reduce · ?motion=off · IntersectionObserver 없음 · 자동화 브라우저(navigator.webdriver, 캡처 도구).
   자동화 브라우저에서 움직임을 보려면 ?motion=on. motion.js 가 2.5초 안에 준비되지 않으면 숨김을 거둬 내용이 숨은 채 남지 않는다. */
(() => {
  const q = new URLSearchParams(location.search).get("motion");
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const auto = navigator.webdriver && q !== "on";
  if (q === "off" || reduce || auto || !("IntersectionObserver" in window)) return;
  const root = document.documentElement;
  root.classList.add("app-motion");
  setTimeout(() => { if (!root.hasAttribute("data-motion-ready")) root.classList.remove("app-motion"); }, 2500);
})();
