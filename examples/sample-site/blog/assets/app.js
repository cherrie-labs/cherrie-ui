/* 네 쪽이 함께 쓰는 조각: 시나리오, 데이터 불러오기(불러오는 중·오류), 글 본문 그리기, 글 한 줄 그리기.
   날짜·숫자 꼴은 Cherrie.format 에서만 만든다. */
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

  /* 날짜는 쪽마다 한 꼴로: 같은 해면 「11월 28일」, 해가 다르면 「2025년 11월 28일」(Cherrie.format.day).
     댓글 시각(relative)이 하루가 넘으면 같은 꼴이 되어, 글 날짜와 댓글 날짜가 한 쪽에서 갈리지 않는다.
     「지금」은 데이터의 NOW 다(boot 가 채운다) */
  let NOW = null;
  function day(t) { return F().day(t, NOW); }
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

  /* 공용 사진(../shared/images.js 의 전역 SampleImages). 없으면 null 을 돌려주고, 부르는 쪽은 글자 아바타와 빈 그림 자리를 그린다.
     항목은 문자열(주소)이나 { src, alt } 둘 다 받는다. 같은 열쇠는 늘 같은 사진이 되게 열쇠의 해시로 고른다. */
  function hash(s) { let h = 0; s = String(s); for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
  function image(kind, key) {
    const I = window.SampleImages, list = I && I[kind];
    if (!list || !list.length) return null;
    let it = list[typeof key === "number" ? key % list.length : hash(key) % list.length];
    if (typeof it === "string") it = { src: it };
    let src = it && (it.src || it.url);
    if (!src) return null;
    if (/^shared\//.test(src)) src = `../${src}`;
    else if (!/^(https?:|data:|\.\.\/|\/|file:)/.test(src)) src = `../shared/${src.replace(/^\.\//, "")}`;
    return { src, alt: it.alt || "" };
  }
  /* 아바타: 사진이 있으면 사진(장식이면 alt=""), 없으면 성 한 글자 */
  function avatar(name, opts = {}) {
    /* 글자 아바타도 시험하려고 이름 해시가 3의 배수인 사람은 사진 없이 둔다(글쓴이는 늘 사진) */
    const img = opts.key != null || hash(name) % 3 ? image("people", opts.key != null ? opts.key : name) : null;
    const cls = `cherrie-avatar${opts.size ? ` cherrie-avatar--${opts.size}` : ""}`;
    const label = opts.decorative ? ' aria-hidden="true"' : ` role="img" aria-label="${esc(name)}"`;
    return `<span class="${cls}"${label}>${img ? `<img src="${esc(img.src)}" alt="">` : esc(String(name).charAt(0))}</span>`;
  }
  /* 사진 자리: 사진이 있으면 사진과 그 alt, 없으면 AspectRatio 빈 자리 */
  /* 글마다 고른 사진: [picsum 번호, 대체 글]. 틀 비율대로 잘라 받아 틀을 꽉 채운다 */
  const RATIO_PX = { "1-1": [960, 960], "4-3": [960, 720], "16-9": [1280, 720], "21-9": [1260, 540] };
  function photo(spec, ratio) {
    if (!spec || !window.SampleImages) return null;
    const px = RATIO_PX[ratio] || RATIO_PX["16-9"];
    return { src: `https://picsum.photos/id/${spec[0]}/${px[0]}/${px[1]}`, alt: spec[1] || "" };
  }
  function picture(kind, key, ratio, emptyLabel, spec) {
    /* 글 표지와 본문 그림(kind "covers")은 글이 고른 사진만 쓴다. 아무 사진이나 돌려 쓰면 글과 무관한 사진이 된다 */
    const img = spec ? photo(spec, ratio) : kind === "covers" ? null : image(kind, key);
    if (img) return `<div class="cherrie-aspect cherrie-aspect--${ratio}"><img src="${esc(img.src)}" alt="${esc(img.alt)}"></div>`;
    return `<div class="cherrie-aspect cherrie-aspect--${ratio}" role="img" aria-label="${esc(emptyLabel)}"><span class="cherrie-aspect__placeholder"><i class="cherrie-icon" data-icon="image" aria-hidden="true"></i><span>사진 자리</span></span></div>`;
  }

  function emptyState(o) {
    return `<section class="cherrie-empty${o.tone ? ` cherrie-empty--${o.tone}` : ""}${o.compact ? " cherrie-empty--compact" : ""}"${o.tone === "danger" ? ' role="alert"' : ""}><div class="cherrie-empty__mark"><i class="cherrie-icon" data-icon="${o.icon}" aria-hidden="true"></i></div><h3 class="cherrie-empty__title">${esc(o.title)}</h3>${o.text ? `<p class="cherrie-empty__text">${esc(o.text)}</p>` : ""}${o.action ? `<div class="cherrie-empty__actions">${o.action}</div>` : ""}</section>`;
  }

  /* 본문 글 안 꾸밈: `코드`, **굵게**, [글](주소), [^n] 각주. 먼저 이스케이프한 뒤 바꾼다. */
  function inline(s, postId) {
    return esc(s)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\[\^(\d+)\]/g, (_, n) => `<sup id="fnref-${n}"><a href="#fn-${n}" aria-label="각주 ${n}">${n}</a></sup>`)
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, href) => `<a href="${withScenario(href.replace(/&amp;/g, "&"))}">${t}</a>`);
  }

  /* 본문 블록 → cherrie-prose 안의 HTML. 제목에는 목차용 id 를 단다. */
  function renderBody(post) {
    let hn = 0;
    let figN = 0;
    const toc = [];
    let html = post.body.map(b => {
      const t = b[0];
      if (t === "h2" || t === "h3") {
        const id = `s-${++hn}`;
        toc.push({ id, level: t === "h2" ? 2 : 3, text: b[1] });
        return `<${t} id="${id}">${inline(b[1])}<a class="cherrie-prose__anchor" href="#${id}" aria-label="이 절의 주소">#</a></${t}>`;
      }
      if (t === "p") return `<p>${inline(b[1])}</p>`;
      if (t === "ul" || t === "ol") return `<${t}>${b[1].map(x => `<li>${inline(x)}</li>`).join("")}</${t}>`;
      if (t === "quote") return `<blockquote><p>${inline(b[1])}</p></blockquote>`;
      if (t === "cite") {
        return `<figure class="cherrie-blockquote"><i class="cherrie-icon cherrie-blockquote__mark" data-icon="quotes" data-weight="fill"></i><blockquote class="cherrie-blockquote__body"><p>${inline(b[1])}</p></blockquote><figcaption class="cherrie-blockquote__cite">— ${inline(b[2])}</figcaption></figure>`;
      }
      if (t === "hr") return "<hr>";
      if (t === "code") {
        return `<figure class="cherrie-code-block" data-cherrie="code-block" data-lang="${esc(b[1])}"${b[2] ? ` data-file="${esc(b[2])}"` : ""}><pre><code>${esc(b[3])}</code></pre></figure>`;
      }
      if (t === "table") {
        const right = b[3] || [];
        function cell(tag, v, i) { return `<${tag}${right.includes(i) ? ' align="right"' : ""}${tag === "th" ? ' scope="col"' : ""}>${inline(v)}</${tag}>`; }
        return `<div class="cherrie-prose__scroll"><table><thead><tr>${b[1].map((h, i) => cell("th", h, i)).join("")}</tr></thead><tbody>${b[2].map(r => `<tr>${r.map((v, i) => cell("td", v, i)).join("")}</tr>`).join("")}</tbody></table></div>`;
      }
      if (t === "img") {
        figN++;
        return `<figure>${picture("covers", `${post.id}-fig${figN}`, b[1], b[2], b[4])}${b[3] ? `<figcaption>${inline(b[3])}</figcaption>` : ""}</figure>`;
      }
      return "";
    }).join("");
    if (post.notes && post.notes.length) {
      html += `<section class="footnotes" aria-label="각주"><ol>${post.notes.map((n, i) => `<li id="fn-${i + 1}">${inline(n)} <a href="#fnref-${i + 1}" aria-label="본문 ${i + 1}번 자리로">본문으로</a></li>`).join("")}</ol></section>`;
    }
    return { html, toc };
  }

  function tags(list) {
    if (!list.length) return "";
    return `<span class="cherrie-tag-group">${list.map(t => `<span class="cherrie-tag">${esc(t)}</span>`).join("")}</span>`;
  }

  /* 글 메타 줄: 날짜 · n분 · 댓글 n */
  function meta(p, opts = {}) {
    const parts = [`<time datetime="${iso(p.ts)}">${day(p.ts)}</time>`, `${p.minutes}분 읽기`];
    if (!opts.noComments) parts.push(`댓글 ${F().number(p.commentCount)}`);
    return `<p class="cherrie-text cherrie-text--sm cherrie-text--subtle app-meta">${parts.join('<span aria-hidden="true">·</span>')}</p>`;
  }

  /* 사이트 공통 옆 칸: 글쓴이 · 태그. 읽는 사이트(data-width="read")의 모든 쪽은 옆 칸을 채운다.
     목록 쪽(filter)은 태그 단추로 그 자리에서 거르고, 다른 쪽은 목록 쪽의 태그 거르기로 건너간다 */
  function siteAside(data, opts = {}) {
    const A = data.author;
    /* 태그는 사이트 어디서나 같은 모양(거르기 칩 + 글 수)이다. 목록 쪽은 그 자리에서 거르는 단추, 다른 쪽은 목록 쪽으로 가는 링크 */
    const tag = t => opts.filter
      ? `<button type="button" class="cherrie-tag cherrie-tag--filter" data-tag="${esc(t.name)}" aria-pressed="false">${esc(t.name)} <span class="cherrie-tag__n">${t.count}</span></button>`
      : `<a class="cherrie-tag cherrie-tag--filter app-tag-link" href="index.html?tag=${encodeURIComponent(t.name)}">${esc(t.name)} <span class="cherrie-tag__n">${t.count}</span></a>`;
    const author = opts.noAuthor ? "" : authorSection(A);
    /* 태그가 하나도 없으면(글 0편) 태그 절을 빼고 설명만 남은 절을 두지 않는다 */
    const tags = data.tags && data.tags.length
      ? `<section class="cherrie-section" aria-labelledby="t-tags"><div class="cherrie-section__header"><div class="cherrie-section__heading"><div class="cherrie-section__titleline"><h2 class="cherrie-heading cherrie-heading--4" id="t-tags">태그</h2><span class="cherrie-section__count">${data.tags.length}</span></div><p class="cherrie-section__desc">${opts.filter ? "눌러서 그 태그의 글만 봅니다." : "눌러서 그 태그의 글 목록으로 갑니다."} 숫자는 글 수입니다.</p></div></div><div class="cherrie-tag-group" role="group" aria-labelledby="t-tags">${data.tags.map(tag).join("")}</div></section>`
      : "";
    return author + tags;
  }
  function authorSection(A) {
    return `<section class="cherrie-section" aria-labelledby="t-author"><div class="cherrie-section__header"><div class="cherrie-section__heading"><h2 class="cherrie-heading cherrie-heading--4" id="t-author">글쓴이</h2></div></div><div class="cherrie-stack cherrie-stack--group"><div class="cherrie-cluster cherrie-cluster--item">${avatar(A.name, { size: "lg", decorative: true, key: 0 })}<div><p class="cherrie-text cherrie-text--strong">${esc(A.name)}</p><p class="cherrie-text cherrie-text--sm cherrie-text--muted">${esc(A.role)}</p></div></div><p class="cherrie-text cherrie-text--muted">${esc(A.intro)}</p><p class="cherrie-text"><a class="cherrie-link" href="about.html">소개와 구독</a></p></div></section>`;
  }

  /* 화면을 띄우는 순서: 뼈대(불러오는 중) → 데이터 → render. 실패하면 오류 상자와 다시 시도 단추.
     자리는 쪽 틀(main.cherrie-page) 자신이다. 그린 쪽 머리·본문·옆 칸이 쪽 틀의 격자 칸에 바로 들어간다 */
  function boot(render, opts = {}) {
    function ready(fn) {
      if (window.Cherrie && document.readyState !== "loading") fn(); else window.addEventListener("DOMContentLoaded", fn);
    }
    ready(() => {
      const slot = document.getElementById("main");
      const loading = slot.innerHTML;
      keepScenario();
      function attempt() {
        slot.setAttribute("aria-busy", "true");
        slot.innerHTML = loading;
        window.BlogData.load(scenario).then(data => {
          NOW = data.NOW;
          slot.removeAttribute("aria-busy");
          render(data, slot);
          keepScenario(slot);
        }, err => {
          slot.removeAttribute("aria-busy");
          /* 상태 화면 규칙: 쪽 머리와 옆 칸은 정상 화면과 같게 두고, 불러오지 못한 내용 자리에만 오류를 둔다.
             쪽 머리는 데이터 없이도 아는 값(블로그 이름·글쓴이)으로 그린다 */
          const C = window.BlogCatalog;
          const head = opts.errorHeader ? opts.errorHeader(C) : "";
          slot.innerHTML = `${head}<div class="cherrie-page__body">${emptyState({ tone: "danger", icon: "warning-circle", title: opts.errorTitle || "글을 불러오지 못했습니다",
  text: `${err.message} 잠시 뒤 다시 시도해 주세요.`,
  action: '<button type="button" class="cherrie-btn cherrie-btn--secondary" data-retry>다시 시도</button>' })}</div><aside class="cherrie-page__aside cherrie-page__aside--end" aria-label="글쓴이"><div class="cherrie-stack cherrie-stack--section app-aside">${authorSection(C.AUTHOR)}</div></aside>`;
          slot.querySelector("[data-retry]").addEventListener("click", attempt);
        });
      }
      attempt();
    });
  }

  window.App = {
    scenario, params, esc, day, iso, inline, renderBody,
    tags, meta, image, avatar, picture, emptyState, siteAside, boot, withScenario, keepScenario
  };
})();
