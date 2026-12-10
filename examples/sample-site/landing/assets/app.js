/* 두 쪽(index, signup)이 함께 쓰는 조각: 시나리오, 요금 계산, 폼 검사, 보내는 중 단추, 가짜 요청.
   숫자 꼴은 Cherrie.format 에서만 만든다. */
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
  function F() { return window.Cherrie.format; }
  function won(n) { return `${F().number(n)}원`; }

  function ready(fn) {
    if (window.Cherrie && document.readyState !== "loading") fn(); else window.addEventListener("DOMContentLoaded", fn);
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

  /* 요금. 연간은 「두 달 요금을 뺀 열 달 치」를 한 번에 내고, 한 달로 나눈 값을 100원 아래 버려 보인다. */
  function price(plan, billing) {
    const P = window.SamplePlans;
    if (!plan.monthly) return { free: true, main: "무료", per: "", note: "카드 등록 없이 씁니다", yearTotal: 0, charge: 0 };
    if (billing === "year") {
      const total = plan.monthly * (12 - P.YEAR_FREE_MONTHS);
      const perMonth = Math.floor(total / 12 / 100) * 100;
      return { main: F().number(perMonth), per: "원 / 월", yearTotal: total, charge: total,
        note: `1년 ${won(total)}을 한 번에 결제합니다. 월간보다 ${won(plan.monthly * 12 - total)} 적습니다` };
    }
    return { main: F().number(plan.monthly), per: "원 / 월", yearTotal: plan.monthly * 12, charge: plan.monthly, note: "매달 가입한 날짜에 결제합니다" };
  }

  const CHECK_SVG = '<svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>';

  /* 폼 검사(TemplateForm 견본과 같은 흐름): 제출 때 칸마다 검사하고, 틀린 칸에 오류 문장·요약을 단다.
     오류가 난 칸만 입력할 때마다 다시 본다. fields: [{ id, check(el) → 오류 문장 | "" , anchor? }] */
  function validator(form, fields) {
    const flagged = {};
    function byId(id) { return document.getElementById(id); }
    function anchorOf(f) { const el = byId(f.id); return el.type === "checkbox" ? el.closest(".cherrie-check") : (el.closest(".cherrie-select-wrap") || el); }
    function box(f) {
      const el = byId(f.id);
      let b = byId(`${f.id}-err`);
      if (!b) {
        b = document.createElement("div");
        b.className = "cherrie-field__error"; b.id = `${f.id}-err`;
        b.innerHTML = '<i class="cherrie-icon" data-icon="warning-circle"></i><span></span>';
        /* 도움말·글자 수 뒤, 칸 묶음(cherrie-field)의 맨 끝에 둔다. 묶음이 없으면(체크 상자) 칸 바로 뒤 */
        const field = el.closest(".cherrie-field");
        if (field) field.appendChild(b); else anchorOf(f).insertAdjacentElement("afterend", b);
        const ids = (el.getAttribute("aria-describedby") || "").split(" ").filter(Boolean); ids.push(b.id);
        el.setAttribute("aria-describedby", ids.join(" "));
      }
      return b;
    }
    function mark(f, msg) { const b = box(f); b.hidden = false; b.querySelector("span").textContent = msg; byId(f.id).setAttribute("aria-invalid", "true"); }
    function clear(f) { const b = byId(`${f.id}-err`); if (b) b.hidden = true; byId(f.id).removeAttribute("aria-invalid"); }
    function summary() {
      /* 요약은 화면에 칸이 놓인 순서다. 검사 목록의 순서(정의 순서)를 따르면 두 열 폼에서 요약과 칸 순서가 어긋난다 */
      const list = fields.filter(f => flagged[f.id]).sort((a, b) => byId(a.id).compareDocumentPosition(byId(b.id)) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1).map(f => ({
        id: f.id,
        message: flagged[f.id]
      }));
      if (list.length) Cherrie.formLayout.showSummary(form, list); else Cherrie.formLayout.hideSummary(form);
    }
    function run(subset) {
      const bad = [];
      (subset || fields).forEach(f => {
        const msg = f.check(byId(f.id));
        flagged[f.id] = msg || false;
        if (msg) { mark(f, msg); bad.push(f); } else clear(f);
      });
      summary();
      bad.forEach(f => { Cherrie.motion.replay(anchorOf(f), "cherrie-shake"); });
      return bad.length === 0;
    }
    function recheck(e) {
      const f = fields.filter(x => x.id === e.target.id || (e.target.closest && e.target.closest(`#${x.id}`)))[0];
      if (!f || !flagged[f.id]) return;
      const msg = f.check(byId(f.id));
      if (!msg) { flagged[f.id] = false; clear(f); summary(); } else if (msg !== flagged[f.id]) { flagged[f.id] = msg; mark(f, msg); summary(); }
    }
    form.addEventListener("input", recheck);
    form.addEventListener("change", recheck);
    return {
      run,
      reset() { fields.forEach(f => { flagged[f.id] = false; clear(f); }); Cherrie.formLayout.hideSummary(form); }
    };
  }

  /* 자주 쓰는 검사 */
  const rules = {
    required(msg) { return el => el.value.trim() ? "" : msg; },
    phone(emptyMsg) {
      return el => {
        /* 붙여 넣은 번호의 줄 바꿈 없는 하이픈(U+2011)·대시·빼기 기호도 구분 기호로 지운다 */
        const v = el.value.replace(/[\s\-\u2010-\u2015\u2212]/g, "");
        if (!v) return emptyMsg;
        return /^0\d{8,10}$/.test(v) ? "" : "전화번호 꼴이 아닙니다. 010-1234-5678처럼 숫자 10~11자리로 입력해 주세요.";
      };
    },
    checked(msg) { return el => el.checked ? "" : msg; }
  };

  function busy(btn, label) {
    btn.dataset.label = btn.textContent;
    btn.setAttribute("aria-busy", "true"); btn.disabled = true;
    btn.innerHTML = `<span class="cherrie-spinner" aria-hidden="true"></span><span class="cherrie-btn__label">${esc(label)}</span>`;
  }
  function unbusy(btn) {
    btn.removeAttribute("aria-busy"); btn.disabled = false;
    btn.textContent = btn.dataset.label || btn.textContent;
  }

  /* 가짜 요청. ?scenario=error 에서는 첫 시도가 실패하고, 다시 시도하면 성공한다.
     ?hold=1 이면 끝나지 않는다(보내는 중 상태를 찍을 때). */
  const attempts = {};
  function request(key) {
    attempts[key] = (attempts[key] || 0) + 1;
    const fail = scenario === "error" && attempts[key] === 1;
    return new Promise((resolve, reject) => {
      if (params.get("hold") === "1") return;
      setTimeout(() => {
        if (fail) reject(new Error("서버에 연결하지 못했습니다.")); else resolve();
      }, 900);
    });
  }

  /* 공용 사진(shared/images.js 의 window.SampleImages)이 있으면 AspectRatio 빈 자리를 사진으로 바꾼다.
     없으면 빈 자리(이미지 아이콘)가 그대로 남는다. 항목은 문자열 주소나 { src|url, alt } 를 받는다. */
  function pick(group, index) {
    const lib = window.SampleImages;
    let list = lib && lib[group];
    if (list && !Array.isArray(list)) list = Object.keys(list).map(k => list[k]);
    if (!list || !list.length) return null;
    const item = list[index % list.length];
    let src = typeof item === "string" ? item : (item.src || item.url);
    if (!src) return null;
    if (!/^(https?:|data:|\/|\.\.\/)/.test(src)) src = `../shared/${src.replace(/^\.\//, "")}`;
    return { src, alt: typeof item === "string" ? "" : (item.alt || "") };
  }
  /* 아바타: 사진이 있으면 img(alt="", 이름은 바깥 aria-label 이 맡는다)를 넣고, 없으면 머리글자를 둔다 */
  function avatar(el, index) {
    const p = el && pick("people", index);
    if (!p) return;
    const img = document.createElement("img"); img.src = p.src; img.alt = "";
    el.replaceChildren(img);
  }
  function photo(el, group, index, fallbackAlt) {
    const lib = window.SampleImages, list = lib && lib[group];
    if (!el || !list || !list.length) return;
    const p = pick(group, index);
    if (!p) return;
    const img = document.createElement("img");
    img.src = p.src; img.alt = p.alt || fallbackAlt; img.loading = "lazy";
    el.removeAttribute("role"); el.removeAttribute("aria-label");
    el.replaceChildren(img);
  }

  window.App = {
    photo, avatar,
    scenario, params, esc, won, ready, keepScenario,
    price, CHECK_SVG, validator, rules, busy, unbusy, request
  };
})();
