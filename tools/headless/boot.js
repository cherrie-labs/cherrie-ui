/* 시범 화면의 마무리. 묶음(components/bundle.js) 바로 뒤에 싣는다. 묶음은 스스로 시작하므로 여기서는 시험이 쓰는 것만 단다.
   window.CherrieHeadless: 장면이 새 쪽인지 가리고 명령형 API(get·sync·config)를 부르는 이름. 묶음의 전역 Cherrie 와 같은 객체다.
   html[data-headless-ready]: 부품이 다 붙은 뒤에 단다(장면이 이것을 기다린다). */
(() => {
  // 양성 대조(시험 전용): ?drop=<부품>.<부위> 면 대응표에서 그 부위의 클래스를 지운다. 견주기의 클래스 자국이 이를 잡아야 한다
  const drop = new URLSearchParams(location.search).get("drop");
  if (drop) {
    const [c, p] = drop.split(".");
    const map = window.Cherrie.__partmap;
    if (map[c] && map[c].parts[p]) map[c].parts[p].class = null;
  }
  window.CherrieHeadless = window.Cherrie;
  const ready = () => document.documentElement.setAttribute("data-headless-ready", "");
  // 묶음이 먼저 DOMContentLoaded 듣개를 달았으므로 이 듣개는 부품이 붙은 뒤에 돈다
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready);
  else ready();
})();
