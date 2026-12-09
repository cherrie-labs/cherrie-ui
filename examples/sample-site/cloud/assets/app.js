/* 세 쪽(index, service, pricing)이 함께 쓰는 조각: 시나리오, 글자 지우개, 숫자, 공용 사진, 시나리오 잇기, 가짜 요청.
   숫자 꼴은 Armatura.format 에서만 만든다. 이 파일은 bundle.js 보다 먼저 불러와도 된다(Armatura 를 부를 때만 읽는다). */
(() => {
  const params = new URLSearchParams(location.search);
  const scenario = params.get("scenario") || "default";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;"
    })[c]);
  }
  function F() { return window.Armatura.format; }
  function won(n) { return `${F().number(n)}원`; }

  function ready(fn) {
    if (window.Armatura && document.readyState !== "loading") fn(); else window.addEventListener("DOMContentLoaded", fn);
  }

  /* 화면 안 링크가 시나리오를 잃지 않게 한다(샘플 모음으로 가는 링크는 빼고) */
  function keepScenario(root) {
    if (scenario === "default") return;
    (root || document).querySelectorAll("a[href]").forEach(a => {
      const h = a.getAttribute("href");
      if (!h || h.includes("scenario=") || h.indexOf("../") === 0 || !/\.html/.test(h)) return;
      const hash = h.includes("#") ? h.slice(h.indexOf("#")) : "";
      const base = hash ? h.slice(0, h.indexOf("#")) : h;
      a.setAttribute("href", `${base + (!base.includes("?") ? "?" : "&")}scenario=${encodeURIComponent(scenario)}${hash}`);
    });
  }

  /* 날짜: <time> 한 덩어리 */
  function at(t, fmt) { return `<time datetime="${new Date(t).toISOString()}">${F().date(t, fmt)}</time>`; }

  /* 공용 사진(shared/images.js 의 window.SampleImages)이 있으면 AspectRatio 빈 자리를 사진으로 바꾼다.
     없으면 빈 자리(이미지 아이콘)가 그대로 남는다. 사진이 설명과 겹치는 장식이면 alt 를 비운다(decorative) */
  function photo(el, group, index, opts) {
    const lib = window.SampleImages, list = lib && lib[group];
    if (!el || !list || !list.length) return;
    const item = list[index % list.length];
    const img = document.createElement("img");
    img.src = item.src; img.loading = "lazy";
    img.alt = opts && opts.decorative ? "" : item.alt;
    el.removeAttribute("role"); el.removeAttribute("aria-label");
    el.replaceChildren(img);
  }

  /* 가짜 요청. ?scenario=error 에서는 첫 시도가 실패하고, 다시 시도하면 성공한다 */
  const attempts = {};
  function request(key, ms) {
    attempts[key] = (attempts[key] || 0) + 1;
    const fail = scenario === "error" && attempts[key] === 1;
    return new Promise((resolve, reject) => {
      setTimeout(() => { if (fail) reject(new Error("서버에 연결하지 못했습니다.")); else resolve(); }, ms == null ? 600 : ms);
    });
  }

  window.App = { params, scenario, esc, won, ready, keepScenario, at, photo, request };
})();
