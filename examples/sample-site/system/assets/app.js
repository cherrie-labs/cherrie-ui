/* 세 쪽이 함께 쓰는 조각: 시나리오, 데이터 불러오기(불러오는 중·오류·다시 시도), 글자 꼴.
   값은 build.py 가 만든 window.SystemData 에서만 가져온다. */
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
  /* README·tokens.json 문장의 `코드` 를 인라인 코드로 */
  function inline(s) {
    const codes = [];
    return esc(s)
      .replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; })
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a class="ui-link" href="$2">$1</a>')
      .replace(/\u0000(\d+)\u0000/g, (_, i) => `<code class="ui-code">${codes[i]}</code>`);
  }
  function code(s) { return `<code class="ui-code">${esc(s)}</code>`; }

  function emptyState(o) {
    return `<section class="ui-empty${o.tone ? ` ui-empty--${o.tone}` : ""}${o.compact ? " ui-empty--compact" : ""}"${o.tone === "danger" ? ' role="alert"' : ""}><div class="ui-empty__mark"><i class="ui-icon" data-icon="${o.icon}"></i></div><h2 class="ui-empty__title">${esc(o.title)}</h2>${o.text ? `<p class="ui-empty__text">${esc(o.text)}</p>` : ""}${o.action ? `<div class="ui-empty__actions">${o.action}</div>` : ""}</section>`;
  }

  /* data.js 는 스크립트 태그로 이미 들어와 있다. 실제 제품의 요청처럼 잠깐 기다렸다 돌려준다. */
  function load() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (scenario === "error") return reject(new Error("assets/data.js 를 읽지 못했습니다."));
        if (!window.SystemData) return reject(new Error("assets/data.js 가 없습니다. python3 examples/sample-site/system/build.py 를 실행해 주세요."));
        let d = window.SystemData;
        if (scenario === "empty") d = Object.assign({}, d, { components: [], componentGroups: d.componentGroups.map(g => Object.assign({}, g, { count: 0 })) });
        resolve(d);
      }, 300);
    });
  }

  /* 뼈대(불러오는 중) → 데이터 → render. 실패하면 오류 상자와 다시 시도 단추. */
  function boot(render) {
    function start() {
      const slot = document.getElementById("view");
      const loading = slot.innerHTML;
      function attempt() {
        slot.setAttribute("aria-busy", "true");
        slot.innerHTML = loading;
        load().then(data => {
          slot.removeAttribute("aria-busy");
          render(data, slot);
        }, err => {
          slot.removeAttribute("aria-busy");
          slot.innerHTML = emptyState({ tone: "danger", icon: "warning-circle", title: "디자인 시스템 값을 불러오지 못했습니다",
            text: `${err.message} 다시 시도해도 같으면 build.py 를 다시 실행합니다.`,
            action: '<button type="button" class="ui-btn ui-btn--secondary" data-retry>다시 시도</button>' });
          slot.querySelector("[data-retry]").addEventListener("click", attempt);
        });
      }
      attempt();
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  }

  function byName(list) {
    const m = {};
    list.forEach(t => { m[t.name] = t; });
    return m;
  }

  /* 컴포넌트가 샘플 사이트에서 쓰인 곳을 한 줄로 */
  function usageLine(c) {
    if (c.usedIn === null) return "셀 수 있는 클래스·행동이 없습니다";
    if (!c.usedIn.length) return "아직 샘플에서 쓰지 않음";
    const pages = c.usedIn.reduce((n, s) => n + s.pages.length, 0);
    return `샘플 사이트 ${c.usedIn.length}곳 · ${pages}쪽에서 씀`;
  }

  function theme() { return window.SystemTheme ? window.SystemTheme() : "light"; }

  window.SystemApp = { theme, usageLine, scenario, params, esc, inline, code, emptyState, boot, byName };
})();
