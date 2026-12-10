/* 안내 쪽(시작하기·기초·패턴·문구·변경 기록·고치는 법)이 함께 쓰는 그리기 조각.
   build.py(guides.py)가 마크다운을 블록 목록으로 바꿔 data.js 의 guides 에 둔다. 여기서는 그 블록을 Armatura 부품 마크업으로 그린다.
     글 덩어리 → Prose(cherrie-prose) · 코드 → CodeBlock(머리줄 복사) · 표 → Table(600px 미만 감싸개 폭에서 쌓기) · 짝 표 → DoDont
     이름 복사 → CopyButton · 쪽 머리 → PageHeader(cherrie-page-header) · 절 → Section(구분선 절)
   글 속 `부품이름` 은 그 부품 상세로, `patterns.md` 같은 저장소 문서는 이 사이트의 쪽으로 잇는다.
   스크립트 순서: data.js → app.js → doc.js → bundle.js */
(() => {
  const A = window.SystemApp;
  const esc = A.esc;
  const D = window.SystemData || {};
  const COMP = new Set((D.components || []).map(c => c.name));
  /* 저장소 문서 → 이 사이트에서 그 문서를 보이는 쪽 */
  const DOC_PAGES = {
    "USING.md": "getting-started.html", "patterns.md": "patterns.html", "copy.md": "content.html",
    "docs/extending.md": "getting-started.html", "tokens.json": "tokens.html",
    "docs/principles.md": "principles.html",
    ...Object.fromEntries(["color", "type", "space", "radius", "shadow", "motion", "icons", "layout", "accessibility"]
      .map(k => [`docs/foundations/${k}.md`, `foundations-${k}.html`]))
  };
  /* 사이트에 쪽이 없는 저장소 글(docs/decisions.md·docs/platform.md …)은 원본 파일로 잇는다. 공개 주소와 파일로 연 사이트 모두 저장소 뿌리가 세 단계 위다 */
  const REPO_ROOT = "../../../";
  function docHref(p) {
    if (DOC_PAGES[p]) return A.frame.href(DOC_PAGES[p]);
    return /^docs\/[a-z0-9/-]+\.md$/.test(p) ? REPO_ROOT + p : "";
  }

  /* cherrie- 클래스 → 부품(build.py 검색 색인의 클래스 표). 정의된 클래스가 아니면 블록(__·-- 앞)으로 찾는다 */
  const CLASS_OF = {}, BLOCK_OF = {};
  ((D.search && D.search.classes) || []).forEach(c => {
    CLASS_OF[c.name] = c.component;
    const b = c.name.split(/__|--/)[0];
    if (!BLOCK_OF[b]) BLOCK_OF[b] = c.component;
  });
  function classComponent(raw) {
    if (!/^\.?cherrie-[a-z0-9-]+(?:__[a-z0-9-]+)?(?:--[a-z0-9*-]+)?$/.test(raw)) return "";
    const n = raw.replace(/^\./, "");
    return CLASS_OF[n] || BLOCK_OF[n.replace(/[-*]+$/, "").split(/__|--/)[0]] || "";
  }

  /* 빈칸이 든 코드(「<html data-width="read">」)는 빈칸에서만 꺾는다. 표 칸의 코드는 한 줄(table.css)이라 그대로면 표를 민다 */
  function spaced(c) { return c.includes(" ") ? c.split(" ").map(p => `<span class="app-nw">${p}</span>`).join(" ") : c; }
  function codeSpan(c, plain) {
    const raw = c.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/&quot;/g, '"');
    const tag = `<code class="cherrie-code">${spaced(c)}</code>`;
    if (plain) return tag;
    if (COMP.has(raw)) return `<a class="cherrie-link" href="${esc(A.frame.componentHref(raw))}">${tag}</a>`;
    if (docHref(raw)) return `<a class="cherrie-link" href="${esc(docHref(raw))}">${tag}</a>`;
    const comp = classComponent(raw);
    if (comp) return `<a class="cherrie-link" href="${esc(A.frame.componentHref(comp))}" title="${esc(comp)}">${tag}</a>`;
    return tag;
  }

  /* 글 한 줄: `코드` · **굵게** · [글](주소) · 맨 주소. 바깥 주소는 끝에 ↗(docs/foundations/icons.md 「아이콘」).
     이 사이트의 쪽(…html, #절)은 그 쪽으로 잇는다. opts.plain 이면 링크를 하나도 만들지 않는다(링크 안에 놓일 글) */
  function inline(s, opts) {
    const plain = !!(opts && opts.plain);
    const codes = [], links = [];
    let t = esc(s).replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
    t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
      let html;
      if (plain) html = label;
      else if (/^https?:/.test(url)) html = `<a class="cherrie-link" href="${url}">${label} ↗</a>`;
      else if (url[0] === "#") html = `<a class="cherrie-link" href="${url}">${label}</a>`;
      else if (docHref(url)) html = `<a class="cherrie-link" href="${esc(docHref(url))}">${label}</a>`;
      else if (/^[a-z0-9-]+\.html(?:[?#][^\s]*)?$/.test(url)) html = `<a class="cherrie-link" href="${esc(A.frame.href(url))}">${label}</a>`;
      else html = label;
      links.push(html);
      return `\u0001${links.length - 1}\u0001`;
    });
    if (!plain) t = t.replace(/(^|[\s(])(https?:\/\/[^\s)<]+)/g, (_, pre, url) => { links.push(`<a class="cherrie-link app-url" href="${url}">${url} ↗</a>`); return `${pre}\u0001${links.length - 1}\u0001`; });
    t = t.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    // 글 속 날짜(2026-12-07)는 <time>으로 한 덩어리다. 붙임표에서 「2026- / 12-07」로 갈리지 않는다
    // 꼴: 2026-12-07 · 2026-10-17 14:20 · 10-17 14:20 · 10-17(달 01~12). 연도가 있으면 datetime 을 단다
    t = t.replace(/(^|[^\w/.-])((\d{4})-(\d{2}-\d{2})(?: (\d{2}:\d{2}))?|(?:0[1-9]|1[0-2])-[0-3]\d(?: \d{2}:\d{2})?)(?![\w:-])/g,
      (m, pre, all, y, md, hm) => `${pre}<time${y ? ` datetime="${y}-${md}${hm ? `T${hm}` : ""}"` : ""}>${all}</time>`);
    return t.replace(/\u0001(\d+)\u0001/g, (_, i) => links[i]).replace(/\u0000(\d+)\u0000/g, (_, i) => codeSpan(codes[i], plain));
  }
  function plain(s) { return inline(s, { plain: true }); }

  const meta = A.meta, dotList = A.dotList;
  /* 표 칸 글: 항목 목록이면 메타 줄, 아니면 글 한 줄 */
  function cell(s) { const parts = dotList(s); return parts ? meta(parts.map(p => inline(p))) : inline(s || ""); }

  /* file: 머리줄의 파일 이름(고정폭) · label: 파일 이름이 아닌 머리줄 글(본문 글꼴, CodeBlock 의 data-lang-label) */
  function codeBlock(text, lang, file, label) {
    return `<figure class="cherrie-code-block cherrie-code-block--wrap" data-cherrie="code-block"${lang ? ` data-lang="${esc(lang)}"` : ""}${file ? ` data-file="${esc(file)}"` : ""}${label ? ` data-lang-label="${esc(label)}"` : ""}><pre><code>${esc(text)}</code></pre></figure>`;
  }

  /* 표: 첫 칸은 600px 미만 감싸개 폭에서 1행 제목, 나머지는 2행 이하 meta 로 쌓인다.
     opts.primary: 남는 폭을 가질 열 번호(열 머리에 cherrie-table__primary). 표 하나에 한 열이고, 다른 열은 내용 폭이다.
     opts.nowrap(i): 그 열 칸을 꺾지 않는다(cherrie-table__nowrap). 띄어쓰기가 있는 짧은 값(글자 스타일 값 등) 열에 단다.
     행이 { detail, id } 이면 펼침 상세 행(tr.cherrie-table__detail, 처음에는 hidden)이다. 펼침 단추(cherrie-table__expand)는 소비자가 칸에 둔다 */
  function table(head, rows, opts) {
    const o = opts || {};
    const narrow = o.narrow || (i => i === 0 ? "title" : "block");
    const label = i => { const h = head[i]; return h && h.html == null && typeof h === "string" ? h.replace(/`/g, "") : (h && h.label) || ""; };
    const thCls = i => [o.num && o.num(i) ? "cherrie-table__num" : "", o.primary === i ? "cherrie-table__primary" : ""].filter(Boolean).join(" ");
    const tdCls = i => [o.num && o.num(i) ? "cherrie-table__num" : "", o.nowrap && o.nowrap(i) ? "cherrie-table__nowrap" : ""].filter(Boolean).join(" ");
    const cls = c => c ? ` class="${c}"` : "";
    const row = r => r.detail != null
      ? `<tr class="cherrie-table__detail" id="${esc(r.id)}" hidden><td colspan="${head.length}">${r.detail}</td></tr>`
      : `<tr${r.attrs || ""}>${(r.cells || r).map((c, i) => { const html = c && c.html != null ? c.html : cell(c);
        /* 좁은 폭에서 값이 빈 이름표 칸은 숨긴다. 「메모」 이름표만 혼자 남지 않게 */
        const n = narrow(i) === "block" && !String(html == null ? "" : html).trim() ? "hide" : narrow(i);
        return `<td data-narrow="${n}"${n === "block" && label(i) ? ` data-label="${esc(label(i))}"` : ""}${cls(tdCls(i))}>${html}</td>`; }).join("")}</tr>`;
    return `<div class="cherrie-table-wrap cherrie-table-wrap--stack${o.wrapClass ? ` ${o.wrapClass}` : ""}"${o.auditSkip ? ` data-audit-skip="${esc(o.auditSkip)}"` : ""}><table class="cherrie-table cherrie-table--stack app-doc-table${o.cls ? ` ${o.cls}` : ""}">${o.caption ? `<caption class="cherrie-sr-only">${esc(o.caption)}</caption>` : ""}<thead><tr>${head.map((h, i) => `<th scope="col"${cls(thCls(i))}>${h.html != null ? h.html : (h ? inline(h) : '<span class="cherrie-sr-only">항목</span>')}</th>`).join("")}</tr></thead><tbody>${rows.map(row).join("")}</tbody></table></div>`;
  }

  function doDont(b) {
    const item = (kind, label, text) => `<figure class="cherrie-do-dont__item cherrie-do-dont__item--${kind}"><figcaption class="cherrie-do-dont__body"><p class="cherrie-do-dont__verdict"><i class="cherrie-icon" data-icon="${kind === "do" ? "check-circle" : "x-circle"}" data-weight="fill"></i>${esc(label)}</p><p class="cherrie-do-dont__text">${inline(text)}</p></figcaption></figure>`;
    /* 상황 줄은 DoDont 의 __context(짝 바로 앞 형제)다. 중립 선이 상황 줄 위에 와서 선 하나 아래에 상황·해야 할 것·하지 말 것이 한 짝으로 묶인다 */
    return `<div class="cherrie-stack cherrie-stack--block">${b.rows.map(r => `<div>${r.context ? `<p class="cherrie-do-dont__context">${esc(b.context)} · ${inline(r.context)}</p>` : ""}<div class="cherrie-do-dont">${item("do", b.doLabel, r.do)}${item("dont", b.dontLabel, r.dont)}</div></div>`).join("")}</div>`;
  }

  function listHtml(b) {
    return listParts(b).map(x => x.html).join("");
  }

  /* 목록을 조각으로 나눈다. 항목 안의 표는 목록 밖(본문 시작선·본문 폭)으로 꺼낸다.
     들여쓴 목록 항목 안에 표를 두면 표 상자가 본문보다 좁아(1200px 에서 584) 쌓임 표 경계(600)에 걸리고 시작선도 하나 더 생긴다.
     표 앞까지 목록을 닫고, 표를 내놓고, 남은 항목은 번호를 이어 새 목록으로 연다 */
  function listParts(b) {
    const tag = b.t === "ol" ? "ol" : "ul";
    const parts = [];
    let lis = [], startNum = null, nextNum = 1;
    const open = n => tag === "ol" && n != null && n !== 1 ? ` start="${n}"` : "";
    const closeList = () => { if (lis.length) parts.push({ html: `<${tag}${open(startNum)}>${lis.join("")}</${tag}>` }); lis = []; startNum = null; };
    b.items.forEach((it, idx) => {
      /* 순서 목록은 첫 번호만 start 로 쓴다(GitHub 처럼 이어 센다) */
      const num = idx === 0 && it.num != null ? it.num : nextNum;
      nextNum = num + 1;
      if (!lis.length) startNum = num;
      const bl = it.blocks || [];
      const first = bl[0] && bl[0].t === "p" ? inline(bl[0].text) : "";
      const rest = bl[0] && bl[0].t === "p" ? bl.slice(1) : bl;
      let cur = first, out = false;
      rest.forEach(x => {
        if (x.t === "table") {
          if (!out) { lis.push(`<li>${cur}</li>`); closeList(); out = true; }
          else if (cur) parts.push({ html: cur });
          cur = "";
          parts.push({ html: table(x.head, x.rows), table: true });
        } else cur += proseOne(x);
      });
      if (!out) lis.push(`<li>${cur}</li>`);
      else if (cur) parts.push({ html: cur });
    });
    closeList();
    return parts;
  }

  /* 글 덩어리 안 블록 하나 */
  function proseOne(b) {
    switch (b.t) {
      case "p": return `<p>${inline(b.text)}</p>`;
      case "h": {
        const lv = Math.min(Math.max(b.level, 3), 4);
        return `<h${lv}${b.id ? ` id="${esc(b.id)}"` : ""}>${inline(b.text)}</h${lv}>`;
      }
      case "ul": case "ol": return listHtml(b);
      case "code": return codeBlock(b.text, b.lang, b.file, b.label);
      case "quote": return `<blockquote>${b.blocks.map(proseOne).join("")}</blockquote>`;
      default: return "";
    }
  }

  /* 블록 목록: 글 덩어리는 cherrie-prose 로 묶고, 표·짝 표는 글 폭 밖(본문 폭)으로 꺼낸다.
     opts.headings 면 소제목(h3)마다 그 아래 글과 한 묶음(gap-group)으로 싸, 소제목 아래가 위(gap-block)보다 좁다 */
  function blocks(list, opts) {
    const o = opts || {};
    const out = [];
    let buf = [], group = null;
    const push = html => { if (group) group.push(html); else out.push(html); };
    const flush = () => { if (buf.length) push(`<div class="cherrie-prose${o.small ? " cherrie-prose--sm" : ""}">${buf.join("")}</div>`); buf = []; };
    const close = () => { flush(); if (group) out.push(`<div class="cherrie-stack cherrie-stack--group">${group.join("")}</div>`); group = null; };
    (list || []).forEach(b => {
      if (b.t === "table") { flush(); push(table(b.head, b.rows)); }
      else if (b.t === "dodont") { flush(); push(doDont(b)); }
      else if ((b.t === "ul" || b.t === "ol") && (b.items || []).some(it => (it.blocks || []).some(x => x.t === "table"))) {
        listParts(b).forEach(x => { if (x.table) { flush(); push(x.html); } else buf.push(x.html); });
      }
      else if (b.t === "h" && b.level <= 3 && o.headings) { close(); group = [`<h3 class="cherrie-heading cherrie-heading--3"${b.id ? ` id="${esc(b.id)}"` : ""}>${inline(b.text)}</h3>`]; }
      else buf.push(proseOne(b));
    });
    close();
    return out.join("");
  }

  function firstText(list) {
    const p = (list || []).find(b => b.t === "p");
    return p ? p.text : "";
  }
  /* 절의 첫 글: 첫 블록이 문단이면 그 문단, 목록이면 첫 항목의 첫 문단 */
  function leadText(list) {
    const b = (list || [])[0];
    if (!b) return "";
    if (b.t === "p") return b.text;
    if ((b.t === "ul" || b.t === "ol") && b.items[0]) return firstText(b.items[0].blocks);
    return firstText(list);
  }

  /* 쪽 머리(PageHeader): 제목 · 설명(copy-lead) · 메타 줄. 쪽 틀(app.js)이 이 머리를 쪽 틀의 첫 자식으로 옮긴다.
     opts.label 은 1번 자리(작은 라벨), opts.crumb 는 경로(Breadcrumb) 마크업이다. 둘 중 하나만 둔다.
     opts.actions 는 제목 줄 오른쪽 끝의 동작 단추 자리(__actions) 마크업이다. 메타 줄(__meta)에는 단추를 두지 않는다 */
  function pageHead(title, desc, extra, opts) {
    const o = opts || {};
    const top = o.crumb || (o.label ? `<p class="cherrie-page-header__label">${esc(o.label)}</p>` : "");
    return `<header class="cherrie-page-header">${top}<div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title">${o.rawTitle ? title : esc(title)}</h1>${o.badge || ""}${o.actions ? `<div class="cherrie-page-header__actions">${o.actions}</div>` : ""}</div>${desc ? `<p class="cherrie-page-header__desc">${desc}</p>` : ""}${extra ? `<div class="cherrie-page-header__meta">${extra}</div>` : ""}</header>`;
  }

  /* 절(Section, 구분선 절): 절 제목 + 개수 + 설명, 그 아래 본문 덩어리. 제목 아래는 gap-block, 절 사이는 쪽 틀의 gap-section 이다 */
  function section(id, title, body, opts) {
    const o = opts || {};
    return `<section class="cherrie-section cherrie-section--divided" aria-labelledby="${esc(id)}"><div class="cherrie-section__header"><div class="cherrie-section__heading"><div class="cherrie-section__titleline"><h2 class="cherrie-section__title" id="${esc(id)}">${o.raw ? title : inline(title)}</h2>${o.count != null ? `<span class="cherrie-section__count">${o.count}개</span>` : ""}</div>${o.desc ? `<p class="cherrie-section__desc">${o.desc}</p>` : ""}</div></div>${body}</section>`;
  }
  /* 쪽 머리 아래, 첫 절 앞의 글 덩어리 묶음(절 안 간격 gap-block) */
  function lead(html) { return html ? `<div class="cherrie-stack cherrie-stack--block">${html}</div>` : ""; }

  /* 이름 옆 복사 단추(CopyButton). 보이는 글자와 복사되는 글자의 꼴은 쪽 안에서 하나로 맞춘다 */
  function copyName(display, copy, opts) {
    const o = opts || {};
    return `<span class="cherrie-copy-text"${o.id ? ` id="${esc(o.id)}"` : ""}><code class="cherrie-code">${esc(display)}</code><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--xs cherrie-copy" data-cherrie="copy" data-copy="${esc(copy)}" aria-label="${esc(copy)} 복사"></button></span>`;
  }

  /* 부품 링크 묶음(「·」로 잇는다). label 을 주면 묶음 맨 앞에 작은 라벨을 둔다 */
  function compLinks(names, label) {
    return `<span class="cherrie-cluster cherrie-cluster--4 app-comp-links">${label ? `<span class="cherrie-text cherrie-text--caption cherrie-text--subtle">${esc(label)}</span>` : ""}${names.map(n => `<a class="cherrie-link" href="${esc(A.frame.componentHref(n))}">${esc(n)}</a>`).join('<span aria-hidden="true">·</span>')}</span>`;
  }

  window.SystemDoc = { inline, plain, meta, dotList, leadText, blocks, table, codeBlock, doDont, pageHead, section, lead, copyName, compLinks, firstText, DOC_PAGES };
})();
