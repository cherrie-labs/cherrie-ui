/* 배치 조립법 견본의 주소 상태. ?density=compact|regular|spacious 는 <html data-density> 를, ?theme=light|dark 는 data-theme 를 바꾼다.
   견본의 배치와는 무관하다(배치는 마크업과 tokens.css · bundle.css 만으로 된다). <head> 에서 불러 첫 그림부터 맞춘다 */
(() => {
  const q = new URLSearchParams(location.search);
  const root = document.documentElement;
  const density = q.get("density");
  if (["compact", "regular", "spacious"].includes(density)) root.setAttribute("data-density", density);
  const theme = q.get("theme");
  if (theme === "light" || theme === "dark") root.setAttribute("data-theme", theme);
})();
/* ?open=<id> 는 쪽을 다 그린 뒤 그 popover(탐색 서랍 등)를 연다. 접힌 폭에서 서랍이 맨 위에 뜨는지 찍는 상태다 */
addEventListener("load", () => {
  const id = new URLSearchParams(location.search).get("open");
  const el = id && document.getElementById(id);
  if (el && el.hasAttribute("popover") && getComputedStyle(el).display === "none") el.showPopover();
});
