/* 컴포넌트 상세 쪽(component.html?name=<이름>)의 본문.
   모든 부품이 같은 차례의 표준 절을 쓴다. 글은 build.py(component_doc.py)가 만든 window.SystemComponentDocs 에서만 온다.
   원천에 없는 절은 그리지 않는다(「개요」·「샘플에서 쓴 곳」만 늘 있다).
     개요 → 언제 쓰나 → 구성 요소(템플릿은 「구성」) → 변형과 상태 → 해야 할 것과 하지 말 것 → 접근성과 키보드 → 휴대폰 모양
     → 이 부품만 불러오기(템플릿은 「이 템플릿만 불러오기」) → 코드
     → 클래스·속성·이벤트·토큰 → 관련 부품 → 샘플에서 쓴 곳
   표준 절에 잇지 못한 README 절(Chart 「색」, AppShell 「머리 막대」 …)은 쪽 끝에 몰지 않고 「변형과 상태」 바로 뒤에 README 절 이름 그대로 하나씩 둔다.
   README 「행동」 가운데 키·접근성 문장을 뺀 나머지와 「움직임」은 그 뒤 「행동과 움직임」 절이다. 옛 주소 #s-more 는 그 첫 절로 간다.
   템플릿(화면 견본, data.templates)도 이 쪽을 쓴다. 자기 클래스·스크립트가 없어 「클래스·속성·이벤트·토큰」「샘플에서 쓴 곳」을 그리지 않고,
   README 「바꿔 쓸 때 지킬 것」과 「하지 말 것」은 그림 칸 없는 목록으로 나란히 두고, 「화면 순서」는 「구성」이다.
   「관련 부품」 자리는 「쓰는 부품」 표다. 미리보기에 실제로 나오는 부품(build.py 가 클래스·data-cherrie·API 로 찾았다)이고 썸네일을 두지 않는다.
   경로와 분류 태그는 템플릿 쪽을 가리킨다.
   「변형과 상태」 예시 틀마다 막대에 「놀이터에서 열기」(playground.html?component=&example=)를, 템플릿은 쪽 머리 메타 줄에 같은 이름의 링크(?template=)를 둔다.
   쓰는 부품: Breadcrumb, PageHeader, Section, Tag, Example, DoDont, Table, Kbd, CodeBlock, CopyButton, List, Card, AspectRatio, Accordion, EmptyState. */
(() => {
  const ROOT = "../../../components/";
  const NARROW = window.matchMedia ? matchMedia("(max-width: 639.98px)") : null;

  function render(data, view) {
    const S = SystemApp, esc = S.esc;
    const name = S.params.get("name") || "";
    const list = data.components;
    const templates = data.templates || [];
    const tpl = templates.find(x => x.name === name) || null;
    const c = list.find(x => x.name === name) || tpl;
    const byName = {};
    list.forEach(x => { byName[x.name] = x; });
    const groupLabel = {};
    data.componentGroups.forEach(g => { groupLabel[g.id] = g.label; });
    const catLabel = {};
    (data.templateCategories || []).forEach(g => { catLabel[g.id] = g.label; });
    /* 이름이 Template 로 시작하면(없는 견본 포함) 경로와 안내가 템플릿 쪽을 가리킨다 */
    const templateLike = !!tpl || /^Template/.test(name);
    const parent = templateLike ? { href: "templates.html", label: "템플릿" } : { href: "components.html", label: "컴포넌트" };

    function crumb(current) {
      return `<nav class="cherrie-breadcrumb" aria-label="경로"><ol class="cherrie-breadcrumb__list"><li class="cherrie-breadcrumb__item"><a class="cherrie-breadcrumb__link" href="${esc(S.frame.href(parent.href))}">${parent.label}</a><span class="cherrie-breadcrumb__sep" aria-hidden="true"><i class="cherrie-icon" data-icon="caret-right"></i></span></li><li class="cherrie-breadcrumb__item"><span class="cherrie-breadcrumb__current" aria-current="page">${esc(current)}</span></li></ol></nav>`;
    }

    if (!c) {
      view.innerHTML = `${crumb(name || "없음")}${S.emptyState({ icon: templateLike ? "sidebar-simple" : "squares-four",
        /* 목록 자체가 비었으면(data.js 를 비운 채 만들었을 때) 주소의 이름이 없다고 말하지 않는다. 있는 부품을 없다고 하면 틀린 말이 된다 */
        title: !(templateLike ? templates : list).length ? (templateLike ? "템플릿 목록이 비어 있다" : "컴포넌트 목록이 비어 있다") : templateLike ? `「${name}」 템플릿이 없다` : name ? `「${name}」 컴포넌트가 없다` : "컴포넌트 이름이 주소에 없다",
        text: !(templateLike ? templates : list).length ? "문서 데이터(assets/data.js)에 읽을 항목이 하나도 없다. 쪽을 새로 고친다." : "이름의 대소문자를 확인하거나 목록에서 고른다.",
        action: `<a class="cherrie-btn cherrie-btn--secondary" href="${esc(S.frame.href(parent.href))}">${templateLike ? "템플릿 목록" : "컴포넌트 목록"}</a>` })}`;
      return;
    }

    const doc = (window.SystemComponentDocs || {})[c.name] || null;
    /* 템플릿은 화면에 폴더 이름 대신 「Template」을 뗀 이름(build.py template_label)을 보인다. 주소의 name= 은 폴더 이름 그대로다 */
    const title = (tpl && tpl.label) || c.name;
    /* 탭 제목에는 「템플릿」을 붙인다 — Calendar·Chat·Table 은 같은 이름의 부품 쪽이 있어 탭 제목만으로 갈리지 않는다 */
    document.title = `${title}${tpl ? " 템플릿" : ""} — Cherrie UI 디자인 시스템`;
    const preview = `${ROOT}${c.name}/preview.html`;

    /* README 첫 문단의 첫 문장 */
    function firstSentence(s) {
      const m = /^(.+?다\.)(\s|$)/.exec(s || "");
      return m ? m[1] : (s || "");
    }
    /* 글 조각: `코드` 가운데 부품 이름은 그 상세로 잇는다 */
    function md(s) {
      return S.inline(s).replace(/<code class="cherrie-code">([A-Za-z]+)<\/code>/g, (m, n) =>
        byName[n] && n !== c.name ? `<a class="cherrie-link" href="${esc(S.frame.componentHref(n))}"><code class="cherrie-code">${n}</code></a>` : m);
    }
    function codeBlock(text, lang) {
      return `<figure class="cherrie-code-block cherrie-code-block--wrap" data-cherrie="code-block" data-lang="${esc(lang || "html")}"><pre><code>${esc(text)}</code></pre></figure>`;
    }
    function items(arr, ordered) {
      const tag = ordered ? "ol" : "ul";
      /* 하위 목록은 README 의 표지(- 글머리표·1. 번호)대로 ul·ol 을 고른다 */
      const sub = it => { const t2 = it.subOrdered ? "ol" : "ul"; return `<${t2}>${it.sub.map(s => `<li>${md(s)}</li>`).join("")}</${t2}>`; };
      return `<${tag}>${arr.map(it => `<li>${md(it.text)}${it.sub && it.sub.length ? sub(it) : ""}</li>`).join("")}</${tag}>`;
    }
    function table(head, rows) {
      return `<div class="cherrie-table-wrap"><table class="cherrie-table"><thead><tr>${head.map(h => `<th scope="col">${md(h)}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => { const parts = S.dotList(x); return `<td>${parts ? S.meta(parts.map(md)) : md(x)}</td>`; }).join("")}</tr>`).join("")}</tbody></table></div>`;
    }
    function blocks(bs) {
      return bs.map(b => {
        if (b.t === "p") return `<p>${md(b.text)}</p>`;
        if (b.t === "ul" || b.t === "ol") return items(b.items, b.t === "ol");
        if (b.t === "code") return codeBlock(b.text, b.lang);
        if (b.t === "table") return table(b.head, b.rows);
        if (b.t === "h3") return `<h4>${md(b.text)}</h4>`;
        return "";
      }).join("");
    }
    function prose(inner) { return inner ? `<div class="cherrie-prose">${inner}</div>` : ""; }
    function copyName(text, copy) {
      return `<span class="cherrie-copy-text"><code class="cherrie-code">${esc(text)}</code><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--xs cherrie-copy" data-cherrie="copy" data-copy="${esc(copy || text)}" aria-label="${esc(copy || text)} 복사"></button></span>`;
    }
    /* 개요 미리보기는 기본 폭(본문 칸)으로 연다. 본문 칸은 목차가 옆에 설 때 680px 이상이다(그보다 좁아지면 쪽 틀이 목차를 접는다, page.css).
       예전에는 템플릿·넓은 표를 「넓게」로 열어 미리보기가 목차 칸까지 펴졌다. 목차는 붙어 따라오므로 스크롤하면 미리보기 위에 겹쳤다(2026-12-08) */
    function example(o) {
      const src = `${o.src}`;
      const code = o.source ? (o.open ? ' data-code="open"' : "") : ' data-code="off"';
      /* 「놀이터에서 열기」: 막대의 제목 뒤, 예시 틀이 만드는 조작(테마·폭·코드) 앞에 둔다. 놀이터가 같은 예시 묶음 코드를 불러온다 */
      const play = o.play ? `<a class="cherrie-btn cherrie-btn--text cherrie-btn--sm app-play" href="${esc(o.play)}"><i class="cherrie-icon" data-icon="play"></i>놀이터에서 열기<span class="cherrie-sr-only"> (${esc(o.title)})</span></a>` : "";
      return `<figure class="cherrie-example" data-cherrie="example" data-src="${esc(src)}"${o.width ? ` data-width-value="${o.width}"` : ""}${code}><figcaption class="cherrie-example__bar"><p class="cherrie-example__title">${esc(o.title)}</p>${play}</figcaption>${o.note ? `<p class="cherrie-example__note">${o.note}</p>` : ""}${o.source ? `<template class="cherrie-example__source">${o.source}</template>` : ""}</figure>`;
    }
    /* 예시 묶음의 한 줄 설명: 미리보기 이름표의 설명 + 그 모양을 만드는 부품 클래스·속성(코드에서 뽑았다) */
    function exampleNote(e) {
      const names = e.shape.classes.concat(e.shape.attrs);
      const shape = names.length ? `이 모양을 만드는 클래스·속성: ${names.map(n => `<code class="cherrie-code">${esc(n)}</code>`).join(", ")}` : "";
      return [e.note ? md(e.note.replace(/[.。]?$/, ".")) : "", shape].filter(Boolean).join(" ");
    }
    function kbd(k) {
      const combo = /^(⌘|Ctrl|Shift)\+?(.+)$/.exec(k);
      if (combo && k.length > 1 && k !== "Shift") {
        return `<span class="cherrie-kbd-combo"><kbd class="cherrie-kbd">${esc(combo[1])}</kbd><span class="cherrie-kbd-combo__sep" aria-hidden="true">+</span><kbd class="cherrie-kbd">${esc(combo[2])}</kbd></span>`;
      }
      return `<kbd class="cherrie-kbd">${esc(k)}</kbd>`;
    }

    /* 절: [id, 제목, 본문]. 본문이 비면 그리지 않는다 */
    const sections = [];
    function add(id, title, body, lead, html) { if (body) sections.push({ id, title, body, lead, html }); }

    /* 개요: 미리보기 전체 + README 머리글의 남은 문단 + 「푸는 문제」 */
    add("s-overview", "개요",
      `${doc && doc.overview.length ? prose(blocks(doc.overview)) : ""}${example({ src: preview, title: `${title} 미리보기` })}`);

    if (doc) {
      /* 언제 쓰나: README 「언제 쓰나」 절. README 가 「### 쓰지 않을 때」 소제목으로 가른 것만 「쓸 때」「쓰지 않을 때」 두 묶음으로 보인다.
         소제목이 없는 README(표·문단 하나)는 차례 그대로 둔다. 다른 부품 이름은 그 상세로 이어진다 */
      if (doc.when.length || doc.whenNot.length) {
        const part = (id, title, bs) => `<div class="cherrie-stack cherrie-stack--item"><h3 class="cherrie-heading cherrie-heading--3" id="${id}">${title}</h3>${prose(blocks(bs))}</div>`;
        /* README 의 다른 「###」 소제목(Diagram 「그리기 전에」)도 「쓸 때」「쓰지 않을 때」와 같은 층의 h3 으로 그린다 */
        const rest = () => {
          const groups = [];
          for (const b of doc.whenRest) {
            if (b.t === "h3") groups.push({ title: b.text, items: [] });
            else if (groups.length) groups[groups.length - 1].items.push(b);
            else groups.push({ title: "", items: [b] });
          }
          return groups.map((g, i) => g.title ? part(`s-when-${i + 1}`, esc(g.title), g.items) : prose(blocks(g.items))).join("");
        };
        add("s-when", "언제 쓰나", doc.whenNot.length
          ? `${part("s-when-use", "쓸 때", doc.when)}${part("s-when-not", "쓰지 않을 때", doc.whenNot)}${rest()}`
          : `${prose(blocks(doc.when))}${rest()}`);
      }

      /* 구성 요소: 부분 표(component_doc.py anatomy_table) + 「구성 메모」(README 「마크업」·「클래스」의 부분 문장과 「쓰는 컴포넌트」).
         표의 원천은 README 의 부분 표, 없으면 「마크업」 코드의 부분 클래스(나온 차례, 감싼 부분만큼 들여 쓴다)와 그 부분을 부르는 README 문장이다.
         메모에서 「부분:」 목록과 표에 이미 든 문장은 build.py 가 문장 단위로 뺐다(anatomy_notes). 템플릿은 표가 없고 절 이름이 「구성」이다 */
      const P = doc.parts;
      const partNotes = doc.anatomy;
      if (P || partNotes.length) {
        let partHtml = "";
        const wrapTable = (head, body) => `<div class="cherrie-table-wrap cherrie-table-wrap--stack"><table class="cherrie-table cherrie-table--stack app-doc-parts-table"><caption class="cherrie-sr-only">${esc(title)} 구성 요소</caption><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
        const dash = '<span class="cherrie-table__muted">—</span>';
        if (P && P.head) {
          /* README 표 그대로: 첫 칸의 클래스마다 복사 단추(복사 값은 태그를 뗀 이름), 둘째 칸은 README 글 */
          partHtml = wrapTable(`<th scope="col">${md(P.head[0])}</th><th scope="col">${md(P.head[1])}</th>`,
            P.rows.map(r => `<tr data-part="${esc(r.classes[0].copy)}"><td class="cherrie-table__nowrap" data-narrow="title">${r.classes.length === 1 ? copyName(r.classes[0].show, r.classes[0].copy) : `<span class="cherrie-cluster cherrie-cluster--8">${r.classes.map(k => copyName(k.show, k.copy)).join("")}</span>`}</td><td class="cherrie-table__primary" data-narrow="block">${md(r.text)}</td></tr>`).join(""));
        } else if (P) {
          /* 문장 칸: 그 부분이 주어이거나 그 부분을 정의하는 문장은 그대로, 그 부분 하나만 부르는 문장은 「언급」 표시를 붙인다 */
          const said = r => !r.text ? dash : r.kind === "mention" ? `<span class="cherrie-text cherrie-text--caption cherrie-text--subtle">언급</span> ${md(r.text)}` : md(r.text);
          partHtml = wrapTable(`<th scope="col">부분</th><th scope="col">요소</th><th scope="col">이름</th><th scope="col">README 문장</th>`,
            P.rows.map(r => `<tr data-part="${esc(r.part)}"${r.kind ? ` data-kind="${r.kind}"` : ""}><td class="cherrie-table__nowrap" data-narrow="title">${copyName(r.part).replace('class="cherrie-copy-text"', `class="cherrie-copy-text app-part app-part--d${r.depth}"`)}</td><td class="cherrie-table__nowrap" data-narrow="end">${r.tag ? `<code class="cherrie-code">${esc(r.tag)}</code>` : dash}</td><td class="cherrie-table__nowrap" data-narrow="meta"${r.name ? "" : " data-part-empty"}>${r.name ? esc(r.name) : dash}</td><td class="cherrie-table__primary" data-narrow="block"${r.text ? "" : " data-part-empty"}>${said(r)}</td></tr>`).join(""));
        }
        const notes = partNotes.length ? `<ul class="cherrie-list cherrie-list--divided">${partNotes.map(it => {
          /* 이름표 줄: 문장의 부분 이름. 표에 든 문장을 뺀 항목은 뺀 문장의 부분 이름(it.parts)을 이어 받는다.
             README 문장이 「부분:」으로 시작하면 문장이 곧 목록이므로 이름표 줄을 따로 두지 않는다 */
          const parts = (it.parts || []).slice();
          if (!/^\s*부분\s*[:：]/.test(it.text)) (it.text.match(/`([^`]+)`/g) || []).forEach(m => {
            (m.match(/(?:cherrie-[a-z0-9-]+)?__[a-z0-9-]+/g) || []).forEach(v => { if (parts.indexOf(v) < 0) parts.push(v); });
          });
          return `<li><div class="cherrie-list__row"><span class="cherrie-list__body">${parts.length ? `<span class="cherrie-list__title app-doc-parts">${parts.map(p => `<code class="cherrie-code">${esc(p)}</code>`).join("")}</span>` : ""}<span class="cherrie-list__description app-doc-text">${md(it.text)}${it.sub && it.sub.length ? items(it.sub.map(s => ({ text: s }))) : ""}</span></span></div></li>`;
        }).join("")}</ul>` : "";
        const lead = !P ? "" : P.head
          ? `${esc(P.source)}에서 첫 칸이 클래스 이름만인 행을 그대로 옮겼다. 상태 선택자(${S.code("tbody[aria-busy]")})나 쓰는 법이 붙은 행은 뺐다.`
          : `README 「마크업」 코드에 나오는 부분 클래스를 나온 차례로 적고, 다른 부분 안에 든 부분은 들여 썼다. 코드에 없는 부분(요소 칸 —)은 README 「부분:」 목록이나 이름·역할 문장에서 왔다. 이름은 README가 「이름(${S.code("__부분")})」 꼴로 부른 낱말이다. 문장 칸은 그 부분이 주어이거나 그 부분을 정의하는 README 문장이고, 그런 문장이 없으면 그 부분만 부르는 문장을 「언급」으로 적었다.`;
        add("s-anatomy", tpl ? "구성" : "구성 요소", (partHtml && notes) ? `${partHtml}<div class="cherrie-stack cherrie-stack--item"><h3 class="cherrie-heading cherrie-heading--3" id="s-anatomy-notes">구성 메모</h3>${notes}</div>` : partHtml + notes, lead);
      }

      /* 변형과 상태: README 마크업 절의 변형·상태 문장 + 미리보기의 예시 묶음(data-example)마다 예시 틀 하나.
         틀에는 그 묶음만 남긴 미리보기(?example=<제목>), 한 줄 설명, 마크업 코드(복사 단추)가 든다. 30줄 이하 코드는 펼쳐 두고, 더 긴 코드(표 시연 등)는 접어 쪽이 길어지지 않게 한다.
         예시 틀은 iframe 이라 Tab 이 그 안 조작 요소를 모두 지난다. 처음 SHOWN 개만 바로 두고 나머지는 접힌 Accordion 안에 둔다
         (닫힌 details 안 iframe 은 불러오지도, 초점을 받지도 않는다) */
      if (doc.variantNotes.length || doc.examples.length) {
        const SHOWN = 4;
        const grid = arr => `<div class="cherrie-grid cherrie-grid--auto cherrie-grid--top app-doc-examples" style="--_min: 420px">${arr.map(e => example({ src: `${preview}?example=${encodeURIComponent(e.name)}`, title: e.title, source: e.source, note: exampleNote(e), open: e.source.split("\n").length <= 30,
          play: e.figure ? "" : S.frame.href(`playground.html?component=${encodeURIComponent(c.name)}&example=${encodeURIComponent(e.name)}`) })).join("")}</div>`;
        const head = doc.examples.length > SHOWN + 1 ? doc.examples.slice(0, SHOWN) : doc.examples;
        const rest = doc.examples.slice(head.length);
        const more = rest.length ? `<div class="cherrie-accordion" data-cherrie="accordion"><details class="cherrie-accordion__item"><summary class="cherrie-accordion__trigger"><span class="cherrie-accordion__title">예시 ${rest.length}개 더 보기</span><i class="cherrie-icon cherrie-accordion__icon" data-icon="caret-down"></i></summary><div class="cherrie-accordion__inner"><div class="cherrie-accordion__content">${grid(rest)}</div></div></details></div>` : "";
        add("s-variants", "변형과 상태",
          `${doc.variantNotes.length ? prose(items(doc.variantNotes)) : ""}${head.length ? grid(head) : ""}${more}`,
          doc.examples.length ? `미리보기(${S.code("preview.html")})의 예시 묶음 ${doc.examples.length}개를 하나씩 예시 틀에 담았다. 틀마다 그 묶음의 마크업과, 모양을 만드는 클래스·속성을 붙였다.${rest.length ? ` 처음 ${head.length}개만 바로 보이고 나머지는 펼치면 보인다.` : ""} 막대에서 테마와 폭 390을 바꾼다.` : "");
      }

      /* 표준 절에 잇지 못한 README 절: 절 이름 그대로 하나씩. 변형을 설명하는 세부 규칙이라 변형과 상태 바로 뒤다 */
      (doc.more || []).forEach((m, i) => add(`s-readme-${i + 1}`, md(m.title), prose(blocks(m.blocks)), "", true));
      /* 행동과 움직임: README 「행동」의 남은 문장(키는 접근성과 키보드 절로 갔다)과 「움직임」 */
      /* 「움직임」이 「없다.」 한 문장뿐이면(문단이든 항목 하나짜리 목록이든) 절을 세우지 않는다 */
      const beh = doc.behavior || [], motRaw = doc.motion || [];
      const only = motRaw.length !== 1 ? null
        : motRaw[0].t === "p" ? motRaw[0].text
        : (motRaw[0].t === "ul" || motRaw[0].t === "ol") && motRaw[0].items.length === 1 && !(motRaw[0].items[0].sub || []).length ? motRaw[0].items[0].text : null;
      const mot = only !== null && /^없다\.?$/.test(only.trim()) ? [] : motRaw;
      if (beh.length && mot.length) {
        add("s-behavior", "행동과 움직임", `<div class="cherrie-stack cherrie-stack--item"><h3 class="cherrie-heading cherrie-heading--3" id="s-behavior-act">행동</h3>${prose(blocks(beh))}</div><div class="cherrie-stack cherrie-stack--item"><h3 class="cherrie-heading cherrie-heading--3" id="s-behavior-motion">움직임</h3>${prose(blocks(mot))}</div>`);
      } else if (beh.length || mot.length) {
        add("s-behavior", beh.length ? "행동" : "움직임", prose(blocks(beh.length ? beh : mot)));
      }

      /* 해야 할 것과 하지 말 것 */
      if (tpl && (doc.do.length || doc.dont.length)) {
        /* 템플릿 README 의 「바꿔 쓸 때 지킬 것」「하지 말 것」은 그림 칸 없는 목록이다. 두 칸 틀(DoDont)에 한 칸만 두면 옆이 비므로 절마다 목록으로 둔다.
           절 이름은 README 그대로다 */
        if (doc.do.length) add("s-do", doc.doTitle || "해야 할 것", prose(items(doc.do)) + ((doc.doMore || []).length ? prose(blocks(doc.doMore)) : ""));
        if (doc.dont.length) add("s-dont", "하지 말 것", prose(items(doc.dont)) + ((doc.dontMore || []).length ? prose(blocks(doc.dontMore)) : ""));
      } else if (!doc.do.length && !doc.dont.length && ((doc.doMore || []).length || (doc.dontMore || []).length)) {
        /* README 가 목록 대신 문단으로 쓴 「해야 할 것」「하지 말 것」(List·TreeList …)은 그림 칸 없이 절마다 문단으로 둔다 */
        if ((doc.doMore || []).length) add("s-do", "해야 할 것", prose(blocks(doc.doMore)));
        if ((doc.dontMore || []).length) add("s-dont", "하지 말 것", prose(blocks(doc.dontMore)));
      } else if (doc.do.length || doc.dont.length) {
        /* 그림 칸(__example)은 README 절의 ```html 예시 마크업이다. 목록 첫 항목을 그린다 */
        const cell = (kind, arr) => arr.length ? `<figure class="cherrie-do-dont__item cherrie-do-dont__item--${kind}">${doc[kind + "Example"] ? `<div class="cherrie-do-dont__example">${doc[kind + "Example"]}</div>` : ""}<figcaption class="cherrie-do-dont__body"><p class="cherrie-do-dont__verdict"><i class="cherrie-icon" data-icon="${kind === "do" ? "check-circle" : "x-circle"}" data-weight="fill"></i>${kind === "do" ? "해야 할 것" : "하지 말 것"}</p><ul class="cherrie-do-dont__list">${arr.map(it => `<li>${md(it.text)}</li>`).join("")}</ul></figcaption></figure>` : "";
        /* README 절 안의 목록·첫 그림 밖 글(문단·둘째 예시 코드)은 두 칸 아래에 둔다 */
        const extra = (doc.doMore || []).concat(doc.dontMore || []);
        add("s-dodont", "해야 할 것과 하지 말 것", `<div class="cherrie-do-dont">${cell("do", doc.do)}${cell("dont", doc.dont)}</div>${extra.length ? prose(blocks(extra)) : ""}`);
      }

      /* 접근성과 키보드: 키 표 · 접근성 문장 · 색 대비 표.
         대비 표는 이 부품 몫 CSS 규칙(component_doc.py rule_tokens)이 읽는 색 토큰의 조합 가운데 scripts/check_contrast.py 의 pairs() 가 재는 것이다.
         바탕 짝이 부품 규칙에 없는 글자·선 토큰은 쪽 바탕(bg·surface) 위에서 잰 행(page)이다. build.py 가 같은 계산식으로 쟀다.
         기준 4.5:1 은 글자(WCAG 1.4.3), 3:1 은 선·채움·포커스 링(WCAG 1.4.11)이다.
         테마 칸 이름(밝음·어두움)은 열 머리에 있고, 쌓인 표(표 상자 640px 미만)에서는 칸 위 data-label 로 보인다.
         칸 안은 줄바꿈되는 묶음이라 넓은 화면에서도 표가 본문 폭을 넘지 않는다. 수치는 고정 폭이라 통과 배지의 시작선이 행마다 같다 */
      const C = doc.contrast || [];
      const themeIds = data.themes.map(t => t.id);
      const themeKo = { light: "밝음", dark: "어두움" };
      const pairSample = (p, th) => `<span class="app-pair${p.need < 4.5 ? " app-pair--mark" : ""}" data-theme="${th}" style="--_fg: var(--cherrie-${esc(p.fg)}); --_bg: var(--cherrie-${esc(p.on)})" aria-hidden="true">${p.need < 4.5 ? "" : "가"}</span>`;
      const pairCell = (p, th) => `<span class="cherrie-cluster cherrie-cluster--8">${pairSample(p, th)}<span class="app-mono app-ratio" data-ratio="${p[th]}">${p[th].toFixed(2)}:1</span>${p[th] >= p.need ? '<span class="cherrie-badge cherrie-badge--success cherrie-badge--subtle"><span class="cherrie-badge__dot"></span>통과</span>' : '<span class="cherrie-badge cherrie-badge--danger"><span class="cherrie-badge__dot"></span>미달</span>'}</span>`;
      const contrastHtml = (() => {
        if (tpl) return "";
        const head = `<h3 class="cherrie-heading cherrie-heading--3" id="s-a11y-contrast">색 대비${C.length ? ` <span class="cherrie-text cherrie-text--subtle">${C.length}</span>` : ""}</h3>`;
        const all = `<a class="cherrie-link" href="${esc(S.frame.href("foundations-accessibility.html"))}">프리셋별 전체 결과</a>`;
        if (!C.length) {
          /* 표가 없는 까닭: 색 토큰을 읽지 않거나, 읽는 색 토큰이 check_contrast.py 의 짝에 없다 */
          const ct = doc.colorTokens || [];
          const why = !(doc.api && doc.api.files.length)
            ? "이 부품은 자기 CSS 파일이 없어 대비 표가 없다."
            : ct.length
            ? `이 부품의 CSS 규칙이 읽는 색 토큰(${ct.map(t => `\`${t}\``).join(" · ")})은 \`scripts/check_contrast.py\`가 재는 글자·선과 바탕의 짝에 들지 않아 대비 표가 없다.`
            : "이 부품의 CSS 규칙은 색 토큰을 읽지 않아 대비 표가 없다.";
          return `<div class="cherrie-stack cherrie-stack--item">${head}<p class="cherrie-text cherrie-text--sm cherrie-text--muted">${S.inline(why)} ${all}</p></div>`;
        }
        const fails = C.filter(p => themeIds.some(t => p[t] < p.need)).length;
        const pages = C.filter(p => p.page).length;
        const table = `<div class="cherrie-table-wrap cherrie-table-wrap--stack"><table class="cherrie-table cherrie-table--stack app-doc-contrast"><caption class="cherrie-sr-only">${esc(title)} 색 대비</caption><thead><tr><th scope="col">글자·선 / 바탕</th><th scope="col">기준</th>${themeIds.map(t => `<th scope="col">${esc(themeKo[t])}</th>`).join("")}</tr></thead><tbody>${C.map(p => `<tr data-pair="${esc(p.fg)}/${esc(p.on)}"${p.page ? " data-page" : ""}><td data-narrow="title"><code class="cherrie-code">${esc(p.fg)}</code> / <code class="cherrie-code">${esc(p.on)}</code>${p.page ? '<span class="cherrie-table__sub">쪽 바탕</span>' : ""}</td><td class="cherrie-table__nowrap" data-narrow="meta"><span class="app-mono">${p.need}:1</span><span class="cherrie-table__sub"><abbr title="${esc(p.wcagTitle)}">WCAG ${esc(p.wcag)}</abbr></span></td>${themeIds.map(t => `<td data-narrow="block" data-label="${esc(themeKo[t] || t)}">${pairCell(p, t)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
        const SHOW = 16;
        const body = C.length > SHOW ? `<div class="cherrie-accordion" data-cherrie="accordion"><details class="cherrie-accordion__item"><summary class="cherrie-accordion__trigger"><span class="cherrie-accordion__title">대비 쌍 ${C.length}개 펼치기</span><i class="cherrie-icon cherrie-accordion__icon" data-icon="caret-down"></i></summary><div class="cherrie-accordion__inner"><div class="cherrie-accordion__content">${table}</div></div></details></div>` : table;
        const what = `이 부품의 CSS 규칙(다른 부품 클래스를 꾸미는 규칙은 그 부품 몫)이 읽는 색 토큰 가운데 \`scripts/check_contrast.py\`가 글자·선과 바탕의 짝으로 재는 조합 ${C.length - pages}쌍이다. 두 색이 실제로 한 자리에서 겹치는지는 보지 않는다.`
          + (pages ? ` 바탕 짝이 이 부품 규칙에 없는 글자·선 토큰은 쪽 바탕(\`bg\`·\`surface\`) 위에서 쟀다(「쪽 바탕」 ${pages}쌍).` : "")
          + ` 기본 프리셋의 두 테마에서 같은 계산식으로 쟀고, 미달 ${fails}쌍. 글자는 4.5:1(WCAG 1.4.3 글자 대비(최소)), 선·채움·포커스 링은 3:1(WCAG 1.4.11 텍스트 아닌 대비)이 기준이다.`;
        return `<div class="cherrie-stack cherrie-stack--item">${head}<p class="cherrie-text cherrie-text--sm cherrie-text--muted">${S.inline(what)} ${all}</p>${body}</div>`;
      })();
      if (doc.keys.length || doc.a11y.length || contrastHtml) {
        add("s-a11y", "접근성과 키보드",
          `${doc.keys.length ? `<div class="cherrie-table-wrap"><table class="cherrie-table app-doc-keys"><caption class="cherrie-sr-only">키보드 조작</caption><thead><tr><th scope="col">키</th><th scope="col">동작</th></tr></thead><tbody>${doc.keys.map(r => `<tr><td class="cherrie-table__nowrap"><span class="app-doc-kbds">${r.keys.map(kbd).join("")}</span></td><td class="cherrie-table__primary">${md(r.text)}</td></tr>`).join("")}</tbody></table></div>` : ""}${doc.a11y.length ? prose(items(doc.a11y)) : ""}${contrastHtml}`,
          doc.keys.length ? "키 표는 README 문장에서 키 이름이 나오는 조각을 뽑았다. 동작 칸은 README 글 그대로다." : "");
      }

      /* 휴대폰 모양 */
      add("s-mobile", "휴대폰 모양",
        `${example({ src: preview, title: `${title} 미리보기 · 390px`, width: "390" })}${doc.narrow.length ? prose(blocks(doc.narrow)) : ""}`);

      /* 이 부품만 불러오기: 이 부품(템플릿)이 쓰는 압축 파일만 이은 묶음 주소 두 줄(parts-url.js, 규칙은 scripts/parts.py 와 같다) */
      if (window.CherrieParts && window.SystemParts && window.SystemParts.components[c.name]) {
        const iconHelp = `다른 아이콘을 쓰면 <a class="cherrie-link" href="${esc(S.frame.href("getting-started.html#u-pick"))}">시작하기</a>에서 아이콘을 함께 고르거나, ` +
          `CLI에 ${S.code("--icons <이름>")}을 붙인다. 주소로 부르면 JS 주소의 ${S.code("js/01-icons.min.js")} 바로 앞에 ${S.code("icons/<이름>.min.js")} 항목을 같은 꼴로 더한다.`;
        add("s-load", tpl ? "이 템플릿만 불러오기" : "이 부품만 불러오기", S.partsCode([c.name], [], iconHelp),
          `이 ${tpl ? "템플릿" : "부품"}이 쓰는 파일만 받는다. 부품을 여럿 쓰면 CLI에 이름을 이어 적거나 <a class="cherrie-link" href="${esc(S.frame.href("getting-started.html#u-pick"))}">시작하기</a>에서 함께 고른다.`);
      }

      /* 코드 */
      if (doc.code.length || doc.codeNotes.length || doc.consumer.length) {
        add("s-code", "코드",
          `${doc.code.map(b => codeBlock(b.text, b.lang)).join("")}${prose(blocks(doc.codeNotes))}${doc.consumer.length ? `<div class="cherrie-stack cherrie-stack--group"><h3 class="cherrie-heading cherrie-heading--3" id="s-consumer">소비자가 주는 것</h3>${prose(blocks(doc.consumer))}</div>` : ""}`);
      }

      /* React로 쓰기: @cherrie-labs/ui/react 가 이 부품을 낼 때만 있다. 글은 build.py(react_doc.py)가 대응표와 타입 선언에서 만든다 */
      if (doc.react && doc.react.length) {
        add("s-react", "React로 쓰기", prose(blocks(doc.react)),
          `${S.code('import { ' + c.name + ' } from "@cherrie-labs/ui/react"')}로 가져온다. 설치는 <a class="cherrie-link" href="${esc(S.frame.href("getting-started.html"))}">시작하기</a>의 npm 길을 따른다.`);
      }

      /* 클래스·속성·이벤트·토큰 */
      const api = doc.api;
      /* README 가 설명하는 이름은 표로, 설명 문장이 없는 이름은 표 아래에 이름만 모은다(빈 설명 칸을 줄줄이 두지 않는다) */
      const t2 = (rows, head, nameFn, what) => {
        const told = rows.filter(r => r.text), bare = rows.filter(r => !r.text);
        /* 식별자 열은 내용 폭에 맞추고 꺾지 않는다(cherrie-table__nowrap). 남는 폭은 설명 열(cherrie-table__primary) 하나가 갖는다 */
        const tableHtml = told.length ? `<div class="cherrie-table-wrap"><table class="cherrie-table app-doc-api"><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${told.map(r => `<tr><td class="cherrie-table__nowrap">${nameFn(r)}</td><td class="cherrie-table__primary">${md(r.text)}</td></tr>`).join("")}</tbody></table></div>` : "";
        const bareHtml = bare.length ? `<div class="cherrie-stack cherrie-stack--item"><p class="cherrie-text cherrie-text--sm cherrie-text--muted">README에 설명 문장이 없는 ${what} ${bare.length}개</p><span class="cherrie-cluster cherrie-cluster--12 app-doc-tokens">${bare.map(nameFn).join("")}</span></div>` : "";
        return tableHtml + bareHtml;
      };
      /* 소제목(h3)과 그 표를 한 묶음(cherrie-stack--item)으로 둔다. 소제목 아래(gap-item)가 묶음 사이(절 안 gap-block)보다 좁아 소제목이 아래 표에 붙어 읽힌다 */
      const apiParts = [];
      if (api.classes.length) apiParts.push(`<h3 class="cherrie-heading cherrie-heading--3" id="s-api-classes">클래스 <span class="cherrie-text cherrie-text--subtle">${api.classes.length}</span></h3>${t2(api.classes, ["클래스", "README 설명"], r => copyName(r.name), "클래스")}`);
      if (api.attributes.length) apiParts.push(`<h3 class="cherrie-heading cherrie-heading--3" id="s-api-attrs">속성 <span class="cherrie-text cherrie-text--subtle">${api.attributes.length}</span></h3>${t2(api.attributes, ["속성", "README 설명"], r => copyName(r.name), "속성")}`);
      if (api.events.length) apiParts.push(`<h3 class="cherrie-heading cherrie-heading--3" id="s-api-events">이벤트 <span class="cherrie-text cherrie-text--subtle">${api.events.length}</span></h3>${t2(api.events, ["이벤트", "README 설명"], r => copyName(r.name), "이벤트")}`);
      if (api.methods.length) apiParts.push(`<h3 class="cherrie-heading cherrie-heading--3" id="s-api-methods">명령형 <span class="cherrie-text cherrie-text--subtle">${api.methods.length}</span></h3><ul class="cherrie-list cherrie-list--divided">${api.methods.map(m => `<li><div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">${copyName(m)}</span></span></div></li>`).join("")}</ul>`);
      if (api.tokens.length) {
        const kinds = [];
        api.tokens.forEach(t => { let k = kinds.find(x => x.kind === t.kind); if (!k) kinds.push(k = { kind: t.kind, list: [] }); k.list.push(t); });
        apiParts.push(`<h3 class="cherrie-heading cherrie-heading--3" id="s-api-tokens">토큰 의존 <span class="cherrie-text cherrie-text--subtle">${api.tokens.length}</span></h3><div class="cherrie-table-wrap"><table class="cherrie-table app-doc-api"><thead><tr><th scope="col">종류</th><th scope="col">토큰(누르면 값으로 간다)</th></tr></thead><tbody>${kinds.map(k => `<tr><th scope="row" class="cherrie-table__nowrap">${esc(k.kind)} <span class="cherrie-text cherrie-text--subtle">${k.list.length}</span></th><td class="cherrie-table__primary"><span class="cherrie-cluster cherrie-cluster--12 app-doc-tokens">${k.list.map(t => `<span class="cherrie-copy-text"><a class="cherrie-link" href="${esc(S.frame.href(t.href))}"><code class="cherrie-code">--cherrie-${esc(t.name)}</code></a><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--xs cherrie-copy" data-cherrie="copy" data-copy="--cherrie-${esc(t.name)}" aria-label="--cherrie-${esc(t.name)} 복사"></button></span>`).join("")}</span></td></tr>`).join("")}</tbody></table></div>`);
      }
      if (apiParts.length && !tpl) {
        add("s-api", "클래스·속성·이벤트·토큰", apiParts.map(part => `<div class="cherrie-stack cherrie-stack--item">${part}</div>`).join(""),
          `${api.files.map(f => S.code(f)).join(" · ")}에서 뽑았다. 설명 칸은 그 이름을 처음 부르는 README 문장이고, 그런 문장이 없는 이름은 표 아래에 이름만 모았다.`);
      }

      /* 관련 부품 */
      const rel = doc.related.map(n => byName[n]).filter(Boolean);
      if (rel.length && tpl) {
        /* 템플릿은 부품이 열 개 넘게 나온다. 썸네일 카드 대신 표 한 장이 절 폭을 채운다(마지막 줄에 카드 한 장만 남지 않는다) */
        add("s-related", "쓰는 부품", `<div class="cherrie-table-wrap cherrie-table-wrap--stack"><table class="cherrie-table cherrie-table--stack"><thead><tr><th scope="col">부품</th><th scope="col">묶음</th><th scope="col" class="cherrie-table__primary">하는 일</th></tr></thead><tbody>${rel.map(r => `<tr><td class="cherrie-table__nowrap" data-narrow="title"><a class="cherrie-link" href="${esc(S.frame.componentHref(r.name))}">${esc(r.name)}</a></td><td class="cherrie-table__nowrap" data-narrow="end">${esc(groupLabel[r.group] || r.group)}</td><td class="cherrie-table__primary" data-narrow="block">${S.inline(firstSentence(r.summary))}</td></tr>`).join("")}</tbody></table></div>`,
          `미리보기(${S.code("preview.html")})에 클래스·${S.code("data-cherrie")}·스크립트 API가 나오는 부품 ${rel.length}개, 미리보기에 처음 나온 차례다. 하는 일은 그 부품 README 첫 문장이다.`);
      } else if (rel.length) {
        // 관련 부품이 4개면 2 × 2 로 둔다. 자동 채우기는 넓은 화면에서 3 + 1 로 감겨 마지막 줄 오른쪽 2/3가 빈다(쪽 검사 「감긴 마지막 줄」)
        add("s-related", "관련 부품", `<div class="cherrie-grid ${rel.length === 4 ? "cherrie-grid--2" : "cherrie-grid--auto"}" style="--_min: 220px" data-audit-skip="리듬 밖 값: 같은 줄 카드가 높이를 맞춰 발(cherrie-card__foot)이 바닥에 붙는다(Card 세로 흐름)">${rel.map(r => `<article class="cherrie-card cherrie-card--interactive app-comp" aria-labelledby="rel-${esc(r.name)}"><div class="cherrie-aspect app-comp__thumb" style="--_ratio: 440 / 275">${S.thumb(r)}</div><div class="cherrie-card__head"><h3 class="cherrie-card__title" id="rel-${esc(r.name)}"><a class="app-comp__link" href="${esc(S.frame.componentHref(r.name))}">${esc(r.name)}</a></h3><span class="cherrie-card__meta">${esc(groupLabel[r.group] || r.group)}</span></div><div class="cherrie-card__body"><p class="cherrie-text cherrie-text--sm cherrie-text--muted cherrie-text--clamp-2">${S.inline(r.summary)}</p></div></article>`).join("")}</div>`,
          `README에 이름이 나오는 다른 부품 ${rel.length}개, 처음 나온 차례다.`);
      }
    }

    /* 샘플에서 쓴 곳: 좁은 폭에서는 접어 둔다 */
    function usage() {
      if (c.usedIn === null) return '<p class="cherrie-text cherrie-text--muted">이 컴포넌트에는 쓰임을 셀 자기 클래스·행동·API가 없다.</p>';
      if (!c.usedIn.length) return S.emptyState({ compact: true, icon: "tray", title: "아직 샘플에서 쓰지 않음",
        text: "샘플 사이트 어디에도 이 컴포넌트의 클래스·행동·API가 나오지 않는다." });
      const rows = `<ul class="cherrie-list cherrie-list--divided">${c.usedIn.map(s => `<li><div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title"><a class="cherrie-link" href="../${s.site}/index.html">${esc(s.name)}</a></span><span class="cherrie-list__description app-page-links">${s.pages.map(p => `<a class="cherrie-link" href="../${s.site}/${p.file}">${esc(p.title)}</a>`).join("")}</span></span></div></li>`).join("")}</ul>`;
      return `<div class="cherrie-accordion" data-cherrie="accordion"><details class="cherrie-accordion__item" data-usage${NARROW && NARROW.matches ? "" : " open"}><summary class="cherrie-accordion__trigger"><span class="cherrie-accordion__title">${esc(S.usageLine(c))}</span><i class="cherrie-icon cherrie-accordion__icon" data-icon="caret-down"></i></summary><div class="cherrie-accordion__inner"><div class="cherrie-accordion__content">${rows}</div></div></details></div>`;
    }
    if (!tpl) add("s-usage", "샘플에서 쓴 곳", usage(), c.usedIn && c.usedIn.length ? "샘플 사이트 쪽의 HTML과 그 쪽이 부르는 스크립트에서 이 부품의 클래스·행동·API를 글자로 찾았다. 주석 속 이름도 걸리므로 수는 추정치다." : "");

    const readmeLink = c.readme ? `<a class="cherrie-link" href="${ROOT}${esc(c.name)}/README.md">README.md 원문</a>` : "";
    /* 쪽 머리(PageHeader): 1번 자리 경로 · 제목 + 분류 태그 · 설명 · 메타 줄. 절은 구분선 절(Section)이다.
       템플릿은 분류 태그가 템플릿 쪽의 그 분류 탭으로 가고, 메타 줄 첫 칸이 쓰임 대신 밀도다 */
    const tag = tpl
      ? `<a class="cherrie-tag" href="${esc(S.frame.href(`templates.html?category=${encodeURIComponent(tpl.category)}`))}">${esc(catLabel[tpl.category] || tpl.category)}</a>`
      : `<span class="cherrie-tag">${esc(groupLabel[c.group] || c.group)}</span>`;
    const first = tpl ? `밀도 ${esc(tpl.densityLabel)} · ${tpl.densitySet ? S.code(`data-density="${tpl.density}"`) : `${S.code("data-density")} 없음(기본값)`}` : esc(S.usageLine(c));
    view.innerHTML =
      `<header class="cherrie-page-header">${crumb(title)}<div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title">${esc(title)}</h1>${tag}</div><p class="cherrie-page-header__desc">${c.summary ? md(c.summary) : "README.md 가 없다."}</p><p class="cherrie-page-header__meta app-doc-meta"><span>${first}</span>${readmeLink}${tpl ? `<button type="button" class="cherrie-link" data-tpl-view="${esc(c.name)}">크게 열기</button>` : `<a class="cherrie-link" href="${esc(preview)}" target="_blank" rel="noopener">미리보기만 따로 열기</a>`}${tpl ? `<a class="cherrie-link" href="${esc(S.frame.href(`playground.html?template=${encodeURIComponent(c.name)}`))}">놀이터에서 열기</a>` : ""}</p></header>` +
      (doc ? "" : S.emptyState({ compact: true, icon: "file-text", title: "README.md 가 없어 표준 절을 만들지 못했다", text: "이 부품은 미리보기만 있다." })) +
      sections.map((s, i) => `<section class="cherrie-section${i ? " cherrie-section--divided" : ""}" aria-labelledby="${s.id}"><div class="cherrie-section__header"><div class="cherrie-section__heading"><h2 class="cherrie-section__title" id="${s.id}">${s.html ? s.title : esc(s.title)}</h2>${s.lead ? `<p class="cherrie-section__desc">${s.lead}</p>` : ""}</div></div>${s.body}</section>`).join("");

    /* 옛 주소 #s-more(쪽 끝 「더 읽기」)는 그 글이 옮겨 간 첫 절로 바꾼다. 쪽 틀의 #id 이동보다 먼저 주소만 바꾼다 */
    if (location.hash === "#s-more" || location.hash === "#s-changes") {
      /* #s-changes: 변경 기록 절(CHANGELOG.md 에서 고른 항목)이 있던 때의 주소. 저장소 개발 기록이라 상세 쪽에서 뺐다. 쪽 첫 절로 보낸다 */
      const to = location.hash === "#s-changes" ? sections[0] : sections.find(x => /^s-(readme-|behavior)/.test(x.id));
      if (to) history.replaceState(history.state, "", `#${to.id}`);
    }

    /* 좁은 폭으로 바뀌면 「샘플에서 쓴 곳」을 접고, 넓어지면 편다 */
    if (NARROW && NARROW.addEventListener) NARROW.addEventListener("change", () => {
      const d = view.querySelector("details[data-usage]");
      if (d) d.open = !NARROW.matches;
    });
  }

  window.SystemComponentPage = { render };
})();
