/* 스크롤 움직임. motion-init.js 가 <html class="app-motion"> 을 달았을 때만 돈다.
   움직임은 떠오르기(lift-up) 하나다. 길이·거리는 app.css 「움직임」 절의 사이트 속성(--app-lift-*), 곡선은 토큰 --cherrie-ease-in-out 이다.
     첫 화면             app.css 의 CSS animation 이 맡는다(제목 → 잠깐 뒤 상품 카드와 제품 모형)
     [data-reveal]       보이면 한 번 떠오른다. 그 뒤 관찰을 끊어 다시 숨지 않는다
     [data-reveal-group] 자식이 차례로 떠오른다(한 장마다 --app-lift-step, 넷째 장부터는 같이)
     #count-num          보이면 0부터 한 번 센다(--app-count-duration)
     #notice             공지 띠를 닫으면 높이가 접히고 상단 막대와 본문이 따라 올라간다
   prefers-reduced-motion 이 도중에 켜지면 모두 끝난 상태로 둔다 */
(() => {
  const root = document.documentElement;
  if (!root.classList.contains("app-motion")) return;

  function start() {
    const css = getComputedStyle(root);
    const prop = name => css.getPropertyValue(name).trim();
    const ms = name => { const v = prop(name); return v.endsWith("ms") ? parseFloat(v) : (parseFloat(v) || 0) * 1000; };
    const lift = {
      distance: prop("--app-lift-distance"),
      duration: ms("--app-lift-duration"),
      step: ms("--app-lift-step"),
      easing: prop("--cherrie-ease-in-out") || "ease-in-out",
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const num = document.getElementById("count-num");

    /* 떠오르기: CSS 숨김은 .is-in 을 달면 풀리고, fill: backwards 가 지연 동안 첫 모습(투명·아래)을 잡아 둔다 */
    function liftUp(el, delay) {
      el.classList.add("is-in");
      if (reduce.matches) return;
      el.animate([{ opacity: 0, transform: `translateY(${lift.distance})` }, { opacity: 1, transform: "none" }],
        { duration: lift.duration, easing: lift.easing, fill: "backwards", delay });
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        io.unobserve(el);
        if (el.hasAttribute("data-reveal-group")) {
          el.classList.add("is-in");
          Array.from(el.children).forEach((c, i) => liftUp(c, Math.min(i, 3) * lift.step));
        } else {
          liftUp(el, 0);
        }
        if (num && el.contains(num)) countUp();
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.15 });
    document.querySelectorAll("[data-reveal], [data-reveal-group]").forEach(el => io.observe(el));

    /* 누적 배포 수: 0부터 목표값까지 한 번. 천 단위 쉼표는 Cherrie.format.number */
    if (num) num.textContent = "0";
    let counted = false;
    function countUp() {
      if (counted) return;
      counted = true;
      const end = Number(num.dataset.value), dur = ms("--app-count-duration"), t0 = performance.now();
      const step = now => {
        const p = Math.min(1, (now - t0) / dur), k = 1 - Math.pow(1 - p, 3);
        if (p < 1 && !reduce.matches) {
          num.textContent = Cherrie.format.number(Math.round(end * k));
          requestAnimationFrame(step);
        } else {
          num.textContent = Cherrie.format.number(end);
        }
      };
      requestAnimationFrame(step);
    }

    /* 공지 띠 닫기: Banner 의 기본 닫힘 대신 높이를 접는다. 띠가 흐름 안에 있어 상단 막대·본문이 따라 올라간다 */
    document.addEventListener("cherrie-banner:dismiss", e => {
      const el = e.detail && e.detail.banner;
      if (!el || el.id !== "notice" || reduce.matches) return;
      e.preventDefault();
      const h = el.getBoundingClientRect().height;
      el.style.overflow = "hidden";
      const a = el.animate([{ height: `${h}px` }, { height: "0px", paddingBlock: "0px", borderBottomWidth: "0px" }],
        { duration: ms("--cherrie-duration-quick"), easing: lift.easing });
      a.onfinish = () => { el.hidden = true; el.style.overflow = ""; };
    });

    /* 도중에 움직임 줄이기를 켜면 끝난 상태로 */
    reduce.addEventListener("change", () => {
      if (!reduce.matches) return;
      document.getAnimations().forEach(a => a.finish());
      root.classList.remove("app-motion");
      if (num) num.textContent = Cherrie.format.number(Number(num.dataset.value));
    });
  }
  /* 쪽 스크립트(App.ready)가 내용을 채운 뒤에 돈다. 실패하면 숨김을 거둬 내용이 보이게 둔다 */
  function safeStart() {
    try { start(); root.setAttribute("data-motion-ready", ""); } catch (err) { root.classList.remove("app-motion"); throw err; }
  }
  if (window.App) App.ready(safeStart); else window.addEventListener("DOMContentLoaded", safeStart);
})();
