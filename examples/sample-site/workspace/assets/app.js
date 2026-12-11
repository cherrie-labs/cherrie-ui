/* 네 화면이 함께 쓰는 조각: 주소 값(시나리오·팀), 데이터 불러오기(불러오는 중·오류), 사이드바 개수,
   상태·우선순위·담당자·마감일·라벨을 그리는 함수. 날짜·숫자 꼴은 Cherrie.format 에서만 만든다. */
(() => {
  const params = new URLSearchParams(location.search);
  const scenario = params.get("scenario") || "default";
  const teamId = params.get("team") || "app";
  const WEEK = ["일", "월", "화", "수", "목", "금", "토"];

  function F() { return window.Cherrie.format; }
  function C() { return window.SampleCatalog; }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;"
    })[c]);
  }

  /* 화면 안 링크가 시나리오와 팀을 잃지 않게 한다 */
  function withParams(href) {
    if (!/\.html(\?|#|$)/.test(href) || /^(https?:|\.\.\/)/.test(href)) return href;
    const extra = [];
    if (scenario !== "default" && !href.includes("scenario=")) extra.push(`scenario=${encodeURIComponent(scenario)}`);
    if (teamId !== "app" && !href.includes("team=")) extra.push(`team=${encodeURIComponent(teamId)}`);
    if (!extra.length) return href;
    let hash = "";
    const i = href.indexOf("#");
    if (i >= 0) { hash = href.slice(i); href = href.slice(0, i); }
    return href + (!href.includes("?") ? "?" : "&") + extra.join("&") + hash;
  }
  function keepParams(root) {
    (root || document).querySelectorAll("a[href]").forEach(a => {
      const h = a.getAttribute("href");
      if (h) a.setAttribute("href", withParams(h));
    });
  }

  /* ── 그리는 조각 ── */
  function badge(status) {
    const meta = C().STATUS[status] || { tone: "" };
    return `<span class="cherrie-badge${meta.tone ? ` cherrie-badge--${meta.tone}` : ""}"><span class="cherrie-badge__dot"></span>${esc(status)}</span>`;
  }
  function priority(p) {
    const meta = C().PRIORITY[p];
    /* 「높음」 이상은 글자를 진하게, 「긴급」만 위험 글자색이다. 아이콘은 16px(icon-sm) */
    const cls = meta.rank === 0 ? " app-prio--high app-prio--urgent" : meta.rank === 1 ? " app-prio--high" : "";
    return `<span class="app-prio${cls}"><i class="cherrie-icon" data-icon="${meta.icon}"></i>${esc(p)}</span>`;
  }
  function initial(name) { return esc(String(name).charAt(0)); }

  /* 사진: ../shared/images.js 가 전역 SampleImages 를 만들면 쓴다. 없으면 글자 아바타·빈 자리다.
     항목은 문자열이나 { src|url|path, alt } 를 받는다. 경로는 shared/ 기준이면 쪽 위치에 맞게 고친다. */
  function pool(kind) {
    const S = window.SampleImages;
    if (!S) return [];
    let v = S[kind] || (S.images && S.images[kind]);
    if (v && !Array.isArray(v) && typeof v === "object") v = Object.keys(v).map(k => v[k]);
    return Array.isArray(v) ? v : [];
  }
  function srcOf(x) {
    const p = typeof x === "string" ? x : x && (x.src || x.url || x.path || x.file);
    if (!p) return null;
    if (/^(data:|https?:|\/|\.\.\/)/.test(p)) return p;
    const base = window.SampleImages && window.SampleImages.base;
    if (base) return base.replace(/\/?$/, "/") + p;
    if (/^shared\//.test(p)) return `../${p}`;
    if (/^img\//.test(p)) return `../shared/${p}`;
    return `../shared/${p}`;
  }
  /* 사람마다 같은 사진. 셋에 하나는 사진 없이 글자 아바타로 둔다(사진이 없는 경우도 보이게). */
  function photo(m) {
    const list = pool("people");
    if (!m || !list.length) return null;
    const n = m.id === "me" ? 0 : +String(m.id).replace(/\D/g, "") || 0;
    if (n % 3 === 2) return null;
    return srcOf(list[n % list.length]);
  }
  /* 프로젝트 표지: 프로젝트 순서대로. 마지막 프로젝트는 일부러 표지 없음. */
  function cover(team, projectId) {
    const list = pool("covers").length ? pool("covers") : pool("workspace");
    const i = team.projects.map(p => p.id).indexOf(projectId);
    if (!list.length || i < 0 || i === team.projects.length - 1) return null;
    const item = list[(i + (team.id === "web" ? 3 : 0)) % list.length];
    return { src: srcOf(item), alt: (item && item.alt) || "" };
  }

  function avatar(m, size, hideName) {
    const ph = photo(m);
    if (m && ph) return `<span class="cherrie-avatar${size ? ` cherrie-avatar--${size}` : ""}"${hideName ? ' aria-hidden="true"' : ` role="img" aria-label="${esc(m.name)}"`}><img src="${esc(ph)}" alt=""></span>`;
    if (!m) return `<span class="cherrie-avatar${size ? ` cherrie-avatar--${size}` : ""}" role="img" aria-label="담당자 없음"><i class="cherrie-icon" data-icon="user"></i></span>`;
    return `<span class="cherrie-avatar${size ? ` cherrie-avatar--${size}` : ""}"${hideName ? ' aria-hidden="true"' : ` role="img" aria-label="${esc(m.name)}"`}>${initial(m.name)}</span>`;
  }
  /* 담당자: 아바타 + 이름. 없으면 「담당자 없음」. 이름은 자르지 않는다(긴 이름은 낱말 단위로 꺾는다) */
  function who(m) {
    return `<span class="app-who">${avatar(m, "sm", true)}<span class="app-who__name">${m ? esc(m.name) : '<span class="cherrie-text cherrie-text--muted">담당자 없음</span>'}</span></span>`;
  }
  function labels(list, max) {
    if (!list.length) return "";
    const shown = max ? list.slice(0, max) : list;
    const more = list.length - shown.length;
    return `<span class="cherrie-cluster cherrie-cluster--tight">${shown.map(l => `<span class="cherrie-tag">${esc(l)}</span>`).join("")}${more ? `<span class="cherrie-tag" aria-label="라벨 ${more}개 더">+${more}</span>` : ""}</span>`;
  }

  /* 라벨 한 줄: 들어가는 만큼만 보이고 나머지는 +N 으로 접는다(OverflowList). 숨긴 개수는 컴포넌트가 센다.
     같은 칸의 id 는 이슈 번호로 만든다. */
  function labelsFit(list, id, max) {
    if (!list.length) return "";
    return `<div class="cherrie-overflow app-label-fit" data-cherrie="overflow-list" id="ov-${esc(id)}"${max ? ` data-max="${max}"` : ""}><div class="cherrie-overflow__track" data-cherrie-part="track">${list.map(l => `<span class="cherrie-overflow__item" data-cherrie-part="item"><span class="cherrie-tag">${esc(l)}</span></span>`).join("")}<button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-overflow__more" data-cherrie-part="more" hidden>더 보기</button></div><div class="cherrie-popover cherrie-overflow__panel" data-cherrie-part="panel" popover><div class="cherrie-overflow__panel-list" data-cherrie-part="list"></div></div></div>`;
  }

  /* 마감일: 「12-05(토)」 글자. 오늘이면 warning 배지, 지났으면 danger 배지 */
  function dayLabel(iso) {
    const d = new Date(`${iso}T12:00:00+09:00`);
    return `${iso.slice(5)}(${WEEK[d.getUTCDay()]})`;
  }
  function dueState(iss, today) {
    if (!iss.due || iss.status === "완료") return "";
    if (iss.due < today) return "overdue";
    if (iss.due === today) return "today";
    return "";
  }
  /* 지난 마감은 「12-02(수) · 2일 지남」이다.
     form "short"(보드 카드처럼 좁은 자리)는 기본 꼴보다 짧게 「오늘」「2일 지남」만 둔다. 카드 바닥이 한 줄(우선순위 · 마감 · 아바타)에 들어간다.
     줄인 날짜는 title 말풍선에 두지 않는다. 카드를 누르면 열리는 상세의 마감일 칸에 글자로 보이고, 낭독기에는 배지 안 숨은 글자로 읽힌다 */
  function due(iss, today, form) {
    if (!iss.due) return '<span class="cherrie-text cherrie-text--muted">없음</span>';
    const st = dueState(iss, today);
    if (st === "overdue") {
      const days = Math.round((Date.parse(today) - Date.parse(iss.due)) / 86400000);
      if (form === "short") return `<span class="cherrie-badge cherrie-badge--danger"><i class="cherrie-icon" data-icon="warning"></i>${days}일 지남<span class="cherrie-sr-only">, 마감 ${dayLabel(iss.due)}</span></span>`;
      return `<span class="cherrie-badge cherrie-badge--danger"><i class="cherrie-icon" data-icon="warning"></i>${dayLabel(iss.due)} · ${days}일 지남</span>`;
    }
    if (st === "today") return `<span class="cherrie-badge cherrie-badge--warning"><span class="cherrie-badge__dot"></span>${form === "short" ? "오늘" : "오늘 마감"}</span>`;
    return `<span class="app-num app-due">${dayLabel(iss.due)}</span>`;
  }

  /* 「로/으로」: 마지막 한글 글자나 숫자의 받침을 본다(ㄹ 받침은 「로」) */
  function ro(word) {
    const s = String(word).replace(/[^가-힣0-9]+$/, "");
    const ch = s.charAt(s.length - 1);
    if (/[0-9]/.test(ch)) return "0368".includes(ch) ? "으로" : "로";
    const code = ch.charCodeAt(0) - 0xac00;
    if (code < 0 || code > 11171) return "로";
    const jong = code % 28;
    return jong === 0 || jong === 8 ? "로" : "으로";
  }

  function emptyState(o) {
    return `<section class="cherrie-empty${o.tone ? ` cherrie-empty--${o.tone}` : ""}${o.compact ? " cherrie-empty--compact" : ""}"${o.tone === "danger" ? ' role="alert"' : ""}><div class="cherrie-empty__mark"><i class="cherrie-icon" data-icon="${o.icon}"></i></div><h3 class="cherrie-empty__title">${esc(o.title)}</h3>${o.text ? `<p class="cherrie-empty__text">${esc(o.text)}</p>` : ""}${o.action ? `<div class="cherrie-empty__actions">${o.action}</div>` : ""}</section>`;
  }

  /* 활동 기록 Timeline. 사람은 Avatar sm */
  function timeline(events, data, opts = {}) {
    if (!events.length) return "";
    const tones = { "완료": "success", "검토 중": "warning", "진행 중": "info" };
    return `<ol class="cherrie-timeline">${events.map(e => {
  const m = member(data, e.who);
  return `<li class="cherrie-timeline__item${e.status && tones[e.status] ? ` cherrie-timeline__item--${tones[e.status]}` : ""}"><span class="cherrie-timeline__dot"></span><div class="cherrie-timeline__body"><time class="cherrie-timeline__time" datetime="${new Date(e.at).toISOString()}">${F().date(e.at)}</time><p class="cherrie-timeline__title">${opts.withKey ? `<a class="cherrie-link" href="${withParams(`issues.html?open=${e.key}`)}">${e.key}</a> ` : ""}${esc(e.text)}</p>${opts.withKey && e.title ? `<p class="cherrie-timeline__desc">${esc(e.title)}</p>` : ""}<span class="cherrie-timeline__who">${avatar(m, "sm", true)}${esc(m ? m.name : "알 수 없는 사람")}</span></div></li>`;
}).join("")}</ol>`;
  }


  /* ── 알림: 위 막대의 알림 단추(Popover)와 내 할 일의 알림 절이 같은 목록·같은 읽음 상태를 쓴다.
     읽음은 탭을 닫을 때까지 sessionStorage 에 둔다(쪽을 옮겨도 유지). ── */
  const Notifications = (() => {
    let items = [];
    let data = null;
    const listeners = [];
    function storeKey() { return `hanmadang-read:${teamId}:${scenario}`; }
    function readSet() { try { return JSON.parse(sessionStorage.getItem(storeKey()) || "[]"); } catch (e) { return []; } }
    function idOf(n) { return `${n.key}|${n.at}`; }
    function compute(d) {
      const H = d.helpers, me = d.me, NOW = d.NOW, out = [];
      const mine = d.issues.filter(i => i.assignee === me.id && i.status !== "완료");
      d.issues.forEach(i => {
        i.events.forEach(e => {
          if (e.who === me.id || NOW - e.at > 3 * H.DAY) return;
          if (e.type === "comment" && i.assignee === me.id) out.push({ at: e.at, icon: "chat-circle", key: i.key, text: `${member(d, e.who).name} 님이 댓글을 남겼습니다`, title: i.title });
          if (e.type === "assign" && i.assignee === me.id) out.push({ at: e.at, icon: "user", key: i.key, text: `${member(d, e.who).name} 님이 나를 담당자로 정했습니다`, title: i.title });
        });
        if (i.status === "검토 중" && i.reporter === me.id) out.push({ at: i.updated, icon: "eye", key: i.key, text: "내가 만든 이슈가 검토를 기다립니다", title: i.title });
      });
      mine.filter(i => i.due && i.due < d.today).forEach(i => {
        out.push({ at: H.isoToTime(i.due) + H.DAY, icon: "warning", key: i.key, text: "마감일이 지났습니다", title: i.title, meta: `마감 ${dayLabel(i.due)}` });
      });
      return out.sort((a, b) => b.at - a.at);
    }
    /* 읽지 않음: 마감 지남은 상태 알림이라 세지 않고, 하루 안에 온 것만 센다 */
    function isNew(n) { return !n.meta && data.NOW - n.at < data.helpers.DAY; }
    function unread() { const r = readSet(); return items.filter(n => isNew(n) && !r.includes(idOf(n))); }
    /* 시간은 본문 밖 오른쪽 메타(__meta)다. 넓으면 제목 첫 줄 옆, 목록이 좁으면(360px 미만) List 가 본문 아래로 내린다 */
    function row(n) {
      const fresh = isNew(n) && !readSet().includes(idOf(n));
      return `<li><a class="cherrie-list__row" href="${withParams(`issues.html?open=${n.key}`)}"><span class="cherrie-list__leading"><i class="cherrie-icon" data-icon="${n.icon}"></i></span><span class="cherrie-list__body"><span class="cherrie-list__title">${n.key} ${esc(n.text)}</span><span class="cherrie-list__description">${esc(n.title)}</span></span><span class="cherrie-list__meta">${fresh ? '<span class="cherrie-sr-only">읽지 않음. </span>' : ""}${n.meta || F().relative(n.at, data.NOW)}</span></a></li>`;
    }
    function paint() {
      const n = unread().length, btn = document.querySelector("[data-noti-btn]");
      if (btn) {
        btn.querySelectorAll(".cherrie-badge--count").forEach(b => { b.remove(); });
        if (n) btn.insertAdjacentHTML("beforeend", `<span class="cherrie-badge cherrie-badge--count" aria-hidden="true">${n}</span>`);
        btn.setAttribute("aria-label", `알림${n ? `, 읽지 않은 알림 ${n}개` : ""}`);
      }
      const pop = document.getElementById("noti-pop-body");
      if (pop) {
        pop.innerHTML = items.length
          ? `<ul class="cherrie-list cherrie-list--divided">${items.slice(0, 3).map(row).join("")}</ul>`
          : emptyState({ compact: true, icon: "bell", title: "새 알림이 없습니다", text: "누가 나를 담당자로 정하거나 내 이슈에 댓글을 남기면 여기에 옵니다." });
        const all = document.getElementById("noti-read-all"); if (all) all.disabled = !n;
        const cnt = document.getElementById("noti-pop-count"); if (cnt) cnt.textContent = n ? `${n}개 안 읽음` : "";
      }
      listeners.forEach(fn => { fn(n); });
    }
    return {
      init(d) { data = d; items = compute(d); paint(); },
      list() { return items; },
      isNew, idOf, unread, row,
      markAllRead() {
        const n = unread().length;
        try { sessionStorage.setItem(storeKey(), JSON.stringify(readSet().concat(items.map(idOf)))); } catch (e) { /* 저장 못 해도 이번 쪽에서는 읽음 */ }
        paint();
        return n;
      },
      onChange(fn) { listeners.push(fn); },
      failed() { const pop = document.getElementById("noti-pop-body"); if (pop) pop.innerHTML = '<p class="cherrie-text cherrie-text--muted">알림을 불러오지 못했습니다.</p>'; }
    };
  })();

  document.addEventListener("click", e => {
    if (!e.target.closest("#noti-read-all, [data-read-all]")) return;
    const n = Notifications.markAllRead();
    if (n) window.Cherrie.get("toast-region").show({ tone: "success", title: `알림 ${n}개를 읽음으로 표시했습니다` });
    const pop = document.querySelector("[data-noti-btn]"); if (pop && e.target.closest("#noti-pop")) window.Cherrie.get(pop).close();
  });

  /* ── 데이터 조회 ── */
  function member(data, id) {
    if (!id) return null;
    for (let i = 0; i < data.members.length; i++) if (data.members[i].id === id) return data.members[i];
    return null;
  }
  function project(data, id) { return data.team.projects.filter(p => p.id === id)[0]; }
  function isOpen(i) { return i.status !== "완료"; }

  function sidebarCounts(data) {
    const open = data.issues.filter(isOpen);
    const mine = open.filter(i => i.assignee === data.me.id);
    function set(key, n, label) {
      document.querySelectorAll(`[data-count="${key}"]`).forEach(el => {
        el.textContent = n ? F().number(n) : "";
        el.setAttribute("aria-label", `${label} ${n}건`);
      });
    }
    set("mine", mine.length, "나에게 배정된 열린 이슈");
    set("open", open.length, "열린 이슈");
    data.team.projects.forEach(p => { set(`project:${p.id}`, open.filter(i => i.project === p.id).length, "열린 이슈"); });
    document.querySelectorAll("[data-me-avatar]").forEach(el => {
      const ph = photo(data.me);
      if (ph) el.innerHTML = `<img src="${esc(ph)}" alt="">`; else el.textContent = data.me.name.charAt(0);
      el.setAttribute("aria-label", `나, ${data.me.name}`);
    });
  }

  /* 화면을 띄우는 순서: 뼈대(불러오는 중) → 데이터 → render. 실패하면 오류 상자와 다시 시도 단추. */
  function boot(render, opts = {}) {
    function ready(fn) {
      if (window.Cherrie && document.readyState !== "loading") fn(); else window.addEventListener("DOMContentLoaded", fn);
    }
    ready(() => {
      const main = document.getElementById("main");
      const slot = document.getElementById("view");
      const loading = slot.innerHTML;
      keepParams();
      function attempt() {
        slot.setAttribute("aria-busy", "true");
        slot.innerHTML = loading;
        window.SampleData.load(scenario, teamId).then(data => {
          slot.removeAttribute("aria-busy");
          sidebarCounts(data);
          Notifications.init(data);
          render(data, slot);
          keepParams();
          /* ?act=noti — 알림 팝오버를 연 채로 본다 */
          if (params.get("act") === "noti") requestAnimationFrame(() => { const b = document.querySelector("[data-noti-btn]"); if (b) window.Cherrie.get(b).open(); });
        }, err => {
          slot.removeAttribute("aria-busy");
          Notifications.failed();
          const error = emptyState({ tone: "danger", icon: "warning-circle", title: opts.errorTitle || "이슈를 불러오지 못했습니다",
            text: `${err.message} 잠시 뒤 다시 시도해 주세요. 계속되면 팀 관리자에게 알려 주세요.`,
            action: '<button type="button" class="cherrie-btn cherrie-btn--secondary" data-retry>다시 시도</button>' });
          /* 상태 화면 규칙: 쪽 머리는 정상 화면과 같게 둔다. 쪽 머리가 #view 안에서 그려지는 쪽은 앱 틀의 화면 이름(data-title)을 쪽 제목으로 두고, 오류는 본문 자리에만 넣는다 */
          const name = document.querySelector(".cherrie-app-shell").getAttribute("data-title");
          slot.innerHTML = document.querySelector("#main .cherrie-page-header") ? error : `<div class="cherrie-stack cherrie-stack--section"><div class="cherrie-heading-group"><h2 class="cherrie-heading cherrie-heading--1">${esc(name)}</h2></div>${error}</div>`;
          slot.querySelector("[data-retry]").addEventListener("click", attempt);
        });
      }
      attempt();
      if (main) main.setAttribute("data-scenario", scenario);
    });
  }

  window.App = {
    scenario, teamId, params, esc, badge, priority, avatar, who,
    labels, labelsFit, notifications: Notifications, due, dueState, dayLabel, emptyState, timeline,
    member, project, photo, cover, isOpen, sidebarCounts, boot,
    withParams, keepParams, WEEK, ro
  };
})();
