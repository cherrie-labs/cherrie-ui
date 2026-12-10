/* 네 쪽이 함께 쓰는 조각: 시나리오, 데이터 불러오기(불러오는 중·오류), 사람 표시(아바타·이름),
   글 한 줄, 시각 글자. 날짜·숫자 꼴은 Cherrie.format 에서만 만든다. */
(() => {
  const params = new URLSearchParams(location.search);
  const scenario = params.get("scenario") || "default";

  function F() { return window.Cherrie.format; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;"
    })[c]);
  }
  function iso(t) { return new Date(t).toISOString(); }

  /* 화면 안 링크가 시나리오를 잃지 않게 한다 */
  function withScenario(href) {
    if (scenario === "default" || !/\.html(\?|#|$)/.test(href) || /^https?:/.test(href) || /^\.\.\//.test(href)) return href;
    let hash = "";
    const i = href.indexOf("#");
    if (i >= 0) { hash = href.slice(i); href = href.slice(0, i); }
    return `${href + (!href.includes("?") ? "?" : "&")}scenario=${encodeURIComponent(scenario)}${hash}`;
  }
  function keepScenario(root) {
    (root || document).querySelectorAll("a[href]").forEach(a => {
      const h = a.getAttribute("href");
      if (h && !h.includes("scenario=")) a.setAttribute("href", withScenario(h));
    });
  }

  /* 공용 사진(../shared/images.js 의 전역 SampleImages). 없으면 null 이고, 부르는 쪽은 글자 아바타와 빈 사진 자리를 그린다.
     목록은 배열이나 { 열쇠: 항목 } 객체, 항목은 주소 문자열이나 { src, alt } 를 받는다. 같은 열쇠는 늘 같은 사진이다. */
  function hash(s) { let h = 0; s = String(s); for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
  function image(kind, key) {
    const I = window.SampleImages;
    let list = I && I[kind];
    if (list && !Array.isArray(list)) list = Object.keys(list).sort().map(k => list[k]);
    if (!list || !list.length) return null;
    let it = list[hash(key) % list.length];
    if (typeof it === "string") it = { src: it };
    let src = it && (it.src || it.url);
    if (!src) return null;
    if (/^shared\//.test(src)) src = `../${src}`;
    else if (!/^(https?:|data:|\.\.\/|\/|file:)/.test(src)) src = `../shared/${src.replace(/^\.\//, "")}`;
    return { src, alt: it.alt || "" };
  }

  /* 사람 표시. 탈퇴한 사람은 이름·사진·프로필 링크 없이 「탈퇴한 사용자」다. */
  function nick(m) { return m && !m.withdrawn ? m.nick : "탈퇴한 사용자"; }
  function avatar(m, opts = {}) {
    const cls = `cherrie-avatar${opts.size ? ` cherrie-avatar--${opts.size}` : ""}`;
    const label = opts.decorative ? ' aria-hidden="true"' : ` role="img" aria-label="${esc(nick(m))}"`;
    if (!m || m.withdrawn) return `<span class="${cls}"${label}><i class="cherrie-icon" data-icon="user"></i></span>`;
    const img = m.photo ? image("people", m.id) : null;
    return `<span class="${cls}"${label}>${img ? `<img src="${esc(img.src)}" alt="">` : esc(m.nick.charAt(0))}</span>`;
  }
  /* 글쓴이 이름. 탈퇴한 사람은 링크도 미리보기도 없다. 그 밖의 사람은 이름에 포인터를 올리면(키보드는 포커스) 프로필 미리보기 카드가 뜬다.
     카드가 하는 일은 모두 프로필 링크에도 있어, 터치처럼 카드가 안 뜨는 기기에서는 이름을 눌러 프로필로 간다. */
  function who(m, opts = {}) {
    const cls = `cherrie-text${opts.sm ? " cherrie-text--sm" : ""} cherrie-text--medium app-name`;
    if (!m || m.withdrawn) return `<span class="${cls} cherrie-text--muted">탈퇴한 사용자</span>`;
    const href = `profile.html?u=${encodeURIComponent(m.id)}`;
    const link = `<a class="cherrie-link cherrie-link--subtle ${cls}" href="${href}">${esc(m.nick)}</a>`;
    const act = DATA && DATA.activity[m.id];
    if (!act) return link;
    const meta = `글 ${F().number(act.posts.length)} · 댓글 ${F().number(act.comments.length)}`;
    return `<span class="cherrie-hover-card-anchor" data-cherrie="hover-card">${link}<span class="cherrie-hover-card" role="dialog" aria-label="${esc(m.nick)} 프로필 미리보기" popover="manual"><span class="cherrie-hover-card__head">${avatar(m, { size: "lg", decorative: true })}<span class="cherrie-hover-card__who"><span class="cherrie-hover-card__name">${esc(m.nick)}${m.staff ? " · 운영진" : ""}</span><span class="cherrie-hover-card__meta">${meta}</span></span></span><span class="cherrie-hover-card__body">${m.intro ? esc(m.intro) : "아직 소개를 쓰지 않았습니다."}</span><span class="cherrie-hover-card__foot"><a class="cherrie-btn cherrie-btn--secondary" href="${href}">프로필 보기</a></span></span></span>`;
  }

  /* 시각: Timestamp 마크업을 쓰되 data-cherrie 를 달지 않는다. 기준 시각을 고정해야 하는데
     Timestamp 는 늘 실제 지금을 기준으로 세기 때문이다(README 「지금 보이는 결함」). */
  let NOW = null;

  let DATA = null;
  function ago(t, opts = {}) {
    return `<time class="cherrie-timestamp${opts.body ? " cherrie-timestamp--body" : ""}" datetime="${iso(t)}">${F().relative(t, NOW)}</time>`;
  }
  function count(n) { return n >= 10000 ? F().compact(n) : F().number(n); }

  function boardName(data, id) {
    if (id === "notice") return "공지";
    const b = data.boards.filter(x => x.id === id)[0];
    return b ? b.name : "";
  }
  function headTag(h) { return `<span class="cherrie-tag">${esc(h)}</span>`; }
  function statusBadge(s) {
    if (!s) return "";
    const meta = window.CommunityCatalog.STATUS[s] || { tone: "" };
    return `<span class="cherrie-badge${meta.tone ? ` cherrie-badge--${meta.tone}` : ""}">${meta.tone ? '<span class="cherrie-badge__dot"></span>' : ""}${esc(s)}</span>`;
  }

  /* 글 한 줄: 아바타 | 말머리·제목·상태 / 글쓴이·시각·조회 | 댓글·추천.
     말머리는 글 쪽 제목과 같이 제목 앞(같은 줄)에 둔다. 메타 줄의 「·」는 CSS(::after)가 앞 항목 끝에 붙여 항목과 함께 줄을 바꾼다. */
  function postRow(data, p, opts = {}) {
    const m = data.byMember[p.by];
    return `<li><div class="cherrie-list__row app-post"><span class="cherrie-list__leading">${p.pin ? '<span class="cherrie-avatar" aria-hidden="true"><i class="cherrie-icon" data-icon="info"></i></span>' : avatar(m, { decorative: true })}</span><span class="cherrie-list__body"><span class="cherrie-list__title app-post__title">${p.pin ? '<span class="cherrie-badge">공지</span>' : headTag(p.h)}<a class="app-post__link" href="thread.html?id=${encodeURIComponent(p.id)}">${esc(p.title)}</a>${statusBadge(p.s)}</span><span class="cherrie-list__description cherrie-text--meta app-post__meta">${opts.board ? `<span class="app-post__item">${esc(boardName(data, p.b))}</span>` : ""}<span class="app-post__item app-post__item--who">${who(m, { sm: true })}</span><span class="app-post__item">${ago(p.ts)}</span><span class="app-post__item">조회 ${count(p.views)}</span>${p.photos ? `<span class="app-post__item app-post__stat"><i class="cherrie-icon" data-icon="image" aria-hidden="true"></i>사진 ${p.photos}</span>` : ""}</span></span><span class="cherrie-list__meta app-post__counts"><span class="app-post__stat" aria-label="댓글 ${p.commentCount}개"><i class="cherrie-icon" data-icon="chat-circle" aria-hidden="true"></i>${count(p.commentCount)}</span><span class="app-post__stat" aria-label="추천 ${p.likes}개"><i class="cherrie-icon" data-icon="heart" aria-hidden="true"></i>${count(p.likes)}</span></span></div></li>`;
  }

  /* 사진 자리: 사진이 있으면 사진과 그 alt, 없으면 AspectRatio 빈 자리 */
  function picture(kind, key, ratio, alt) {
    const img = image(kind, key);
    if (img) return `<div class="cherrie-aspect cherrie-aspect--${ratio}"><img src="${esc(img.src)}" alt="${esc(img.alt || alt)}"></div>`;
    return `<div class="cherrie-aspect cherrie-aspect--${ratio}" role="img" aria-label="${esc(alt)} 자리"><span class="cherrie-aspect__placeholder"><i class="cherrie-icon" data-icon="image" aria-hidden="true"></i><span>사진 자리</span></span></div>`;
  }

  function emptyState(o) {
    return `<section class="cherrie-empty${o.tone ? ` cherrie-empty--${o.tone}` : ""}${o.compact ? " cherrie-empty--compact" : ""}"${o.tone === "danger" ? ' role="alert"' : ""}><div class="cherrie-empty__mark"><i class="cherrie-icon" data-icon="${o.icon}" aria-hidden="true"></i></div><h3 class="cherrie-empty__title">${esc(o.title)}</h3>${o.text ? `<p class="cherrie-empty__text">${esc(o.text)}</p>` : ""}${o.action ? `<div class="cherrie-empty__actions">${o.action}</div>` : ""}</section>`;
  }

  /* 위쪽 막대의 내 아바타: 사진이 있으면 사진으로 바꾼다 */
  function shellAvatar(data) {
    const slot = document.querySelector('[data-shell="me"]');
    if (slot) slot.innerHTML = avatar(data.me, { size: "sm", decorative: true });
  }

  /* 화면을 띄우는 순서: 뼈대(불러오는 중) → 데이터 → render. 실패하면 오류 상자와 다시 시도 단추. */
  function boot(render, opts = {}) {
    function ready(fn) {
      if (window.Cherrie && document.readyState !== "loading") fn(); else window.addEventListener("DOMContentLoaded", fn);
    }
    ready(() => {
      const slot = document.getElementById("view");
      const loading = slot.innerHTML;
      keepScenario();
      function attempt() {
        slot.setAttribute("aria-busy", "true");
        slot.innerHTML = loading;
        window.CommunityData.load(scenario).then(data => {
          NOW = data.NOW; DATA = data;
          slot.removeAttribute("aria-busy");
          shellAvatar(data);
          render(data, slot);
          keepScenario(slot);
        }, err => {
          slot.removeAttribute("aria-busy");
          /* 상태 화면 규칙: 쪽 제목(opts.errorHeader)은 정상 화면과 같게 두고, 불러오지 못한 내용 자리에만 오류를 둔다 */
          const box = emptyState({ tone: "danger", icon: "warning-circle", title: opts.errorTitle || "게시판을 불러오지 못했습니다",
  text: `${err.message} 잠시 뒤 다시 시도해 주세요.`,
  action: '<button type="button" class="cherrie-btn cherrie-btn--secondary" data-retry>다시 시도</button>' });
          slot.innerHTML = opts.errorHeader ? `<div class="cherrie-stack cherrie-stack--section">${opts.errorHeader}${box}</div>` : `<div class="app-state">${box}</div>`;
          slot.querySelector("[data-retry]").addEventListener("click", attempt);
        });
      }
      attempt();
    });
  }

  window.App = {
    scenario, params, esc, iso, image, avatar, who, nick, ago, count,
    boardName, headTag, statusBadge, postRow, picture, emptyState,
    boot, withScenario, keepScenario
  };
})();
