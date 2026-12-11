/* 안내 쪽: 시작하기(USING.md + docs/extending.md 「변형하고 확장하는 법」) · 헤드리스 층(docs/headless.md) · Tailwind(docs/tailwind.md) · 패턴(patterns.md) · 문구(copy.md + docs/principles.md 「내용 원칙」).
   저장소를 고치는 사람용 쪽(변경 기록 · 고치는 법)은 문서 사이트에 두지 않는다. 옛 주소(changelog.html · contributing.html)는 개요로 넘긴다.
   글은 모두 data.js 의 guides(build.py → guides.py 가 원천에서 옮긴 것)이고, 여기서는 배치만 정한다.
   쪽마다 HTML 의 마지막 스크립트가 SystemApp.boot((d, v) => SystemGuides.<쪽>(d, v)) 를 부른다. */
(() => {
  const A = window.SystemApp, S = window.SystemDoc;
  const esc = A.esc, inline = S.inline;

  function rest(list) {
    const i = list.findIndex(b => b.t === "p");
    return i < 0 ? list : list.slice(0, i).concat(list.slice(i + 1));
  }
  /* 쪽 머리 · 첫 절 앞 글 묶음 · 절들. 쪽 틀 본문(cherrie-page__body)이 덩어리 사이를 gap-section 으로 둔다 */
  function wrap(head, intro, secs) { return `${head}${S.lead(intro)}${secs}`; }

  /* ── 시작하기: USING.md 전부. 「절차」의 소제목(1~5단계)까지 목차에 넣는다.
     맨 위는 「AI 도구에 붙여 넣기」(안내문 CodeBlock 머리줄의 복사 단추), 「쓰는 부품만 불러오기」(부품을 골라 묶음 주소를 만드는 칸), 규칙 요약 파일(dist/AGENTS.armatura.md 글 그대로. CLI 가 제품에 AGENTS.cherrie.md 로 넣는다)이다.
     USING.md 첫 절 앞의 글(원본 주소 · 브라우저 하한)은 그 뒤 절로 둔다. 규칙 요약 파일은 이 목록을 끝 절로 미뤄, 접힌 미리보기가 바로 아래 절과 같은 글을 되풀이하지 않는다.
     「내 코드가 규칙을 지키나」 끝에는 정적 검사 판정 표(제품 코드에서의 설명)를 붙인다 ── */
  function gettingStarted(data, view) {
    const u = data.guides.using;
    const r = u.rules;
    const head = S.pageHead("시작하기", inline(S.firstText(u.intro)), `<span class="cherrie-text cherrie-text--sm cherrie-text--muted">${inline(`원문은 \`USING.md\`의 「${u.title}」이다.`)}</span>`);
    const plainSec = s => S.section(s.id, s.title, S.blocks(s.blocks, { headings: true }));
    const paste = u.sections.find(s => s.role === "paste");
    /* 규칙 요약 파일은 글 그대로 보인다(마크다운 색을 칠하면 파일 이름 속 _ 가 기울임으로 읽힌다). 붙여 넣기 안내문과 같은 글 폭(cherrie-prose) */
    const rules = S.section("u-rules", "규칙 요약 파일", `<div class="cherrie-prose"><p>${inline(`CLI(\`npx @cherrie-labs/ui init\`·\`add\`)가 제품 폴더에 \`cherrie/AGENTS.cherrie.md\`로 넣는 규칙 요약의 글 그대로다. 원본의 \`${r.file}\`에 있고, 아래 머리줄의 복사 단추로 가져가도 된다. 절은 ${r.sections.length}개다.`)}</p>` +
      `<figure class="cherrie-code-block cherrie-code-block--wrap" data-cherrie="code-block" data-file="${esc(r.name)}" data-max-height="360"><pre><code>${esc(r.text)}</code></pre></figure></div>`);
    const origin = S.section("u-origin", "원본과 브라우저 하한", S.blocks(rest(u.intro)));
    const spacing = (data.guides.foundations && data.guides.foundations.checks && data.guides.foundations.checks.spacing) || [];
    const checkTable = spacing.length ? S.table(["판정", "어기는 경우"], spacing.map(x => [{ html: `<span class="cherrie-table__nowrap">${esc(x.name)}</span>` }, x.text]),
      { caption: "정적 검사 판정", primary: 1, narrow: i => i === 0 ? "title" : "block" }) : "";
    const secs = u.sections.filter(s => s !== paste).map(s => s.role === "check"
      ? S.section(s.id, s.title, `${S.blocks(s.blocks, { headings: true })}${checkTable}<p class="cherrie-text cherrie-text--sm cherrie-text--muted">${inline("판정 설명은 `scripts/check_spacing.py` 모듈 설명에서 옮겼다. 판정마다 지키는 규칙은 [간격과 밀도](foundations-space.html#s-check) 쪽에 있다.")}</p>`)
      : plainSec(s)).join("");
    view.innerHTML = wrap(head, "", `${paste ? plainSec(paste) : ""}${pick(data)}${rules}${origin}${secs}`);
    bindPick(data, view);
  }

  /* ── 쓰는 부품만 불러오기: 부품·템플릿을 여럿 고르면 그 파일만 이은 묶음 주소 두 줄(parts-url.js). 고른 것은 MultiSelect 태그다.
     부품의 아이콘은 그 부품 미리보기에 나온 것뿐이라, 제품이 쓰는 다른 아이콘은 두 번째 칸에서 더 고른다(고르지 않으면 빈 <i> 로 남는다).
     자료는 assets/parts-data.js(window.SystemParts)다 ── */
  function multi(id, name, label, placeholder, help, options) {
    return `<div class="cherrie-field"><label class="cherrie-field__label" for="${id}-input">${label}</label>` +
      `<div class="cherrie-multi-select" data-cherrie="multi-select" data-name="${name}" data-max-visible="6"><div class="cherrie-multi-select__control"><div class="cherrie-multi-select__tags"><input class="cherrie-multi-select__input" id="${id}-input" type="text" placeholder="${placeholder}" aria-describedby="${id}-help"></div></div>` +
      `<select class="cherrie-multi-select__source" hidden multiple>${options}</select></div>` +
      `<p class="cherrie-field__help" id="${id}-help">${help}</p></div>`;
  }
  function pick(data) {
    const D = window.SystemParts;
    if (!window.ArmaturaParts || !D) return "";
    const have = D.components;
    const groups = data.componentGroups.map(g => ({ label: g.label, items: data.components.filter(c => c.group === g.id && have[c.name]).map(c => ({ value: c.name, label: c.name })) }))
      .concat([{ label: "템플릿", items: (data.templates || []).filter(t => have[t.name]).map(t => ({ value: t.name, label: `${t.label} 템플릿` })) }])
      .filter(g => g.items.length);
    const options = groups.map(g => `<optgroup label="${esc(g.label)}">${g.items.map(o => `<option value="${esc(o.value)}">${esc(o.label)}</option>`).join("")}</optgroup>`).join("");
    const iconOptions = window.ArmaturaParts.iconNames(D).map(n => `<option value="${esc(n)}">${esc(n)}</option>`).join("");
    const body = multi("u-pick", "parts", "쓸 부품", "부품·템플릿 이름으로 찾습니다", "템플릿을 고르면 그 화면이 쓰는 부품이 모두 든다.", options) +
      multi("u-pick-icons", "icons", "더 쓸 아이콘", "아이콘 이름으로 찾습니다", "부품에는 그 부품 미리보기에 나온 아이콘만 든다. 제품 마크업이 다른 아이콘(<code class=\"cherrie-code\">data-icon</code>)을 쓰면 여기서 더 고른다.", iconOptions) +
      `<div data-parts-out>${A.partsCode([], [])}</div>`;
    return S.section("u-pick", "쓰는 부품만 불러오기", body, {
      desc: inline("고른 부품이 쓰는 파일만 받는다. 부품이 쓰는 다른 부품과 미리보기에 나온 아이콘도 함께 든다. CLI(`npx @cherrie-labs/ui add`)는 제품 폴더에 두 파일을 넣고, 주소는 jsDelivr가 같은 파일을 차례대로 이어 보낸다. 전체 파일(`armatura.min.css`·`armatura.min.js`)은 시험하거나 여러 부품을 넓게 쓸 때 부른다.")
    });
  }
  function bindPick(data, view) {
    const box = view.querySelector("#u-pick") && view.querySelector("[data-parts-out]");
    if (!box) return;
    const chosen = { parts: [], icons: [] };
    view.addEventListener("cherrie-multi-select:change", e => {
      const name = e.target.closest && e.target.closest(".cherrie-multi-select")?.dataset.name;
      if (!(name in chosen) || !e.target.closest(".cherrie-section")?.querySelector("#u-pick")) return;
      chosen[name] = e.detail.values;
      box.innerHTML = A.partsCode(chosen.parts, chosen.icons);
    });
  }

  /* ── 패턴: 절마다 글 + 이 절에 나오는 부품·화면 견본·샘플 화면 + 이 패턴을 「」로 부르는 부품 ── */
  function patterns(data, view) {
    const p = data.guides.patterns;
    const tplLabel = name => ((data.templates || []).find(x => x.name === name) || {}).label || name;
    const head = S.pageHead("패턴", inline(S.firstText(p.intro)));
    const index = `<ul class="cherrie-list cherrie-list--divided cherrie-list--card" aria-label="패턴 ${p.sections.length}개">${p.sections.map(s => `<li><a class="cherrie-list__row" href="#${esc(s.id)}"><span class="cherrie-list__body"><span class="cherrie-list__title">${esc(s.title)}</span>${S.firstText(s.blocks) ? `<span class="cherrie-list__description cherrie-text--clamp-2">${S.plain(S.firstText(s.blocks))}</span>` : ""}</span></a></li>`).join("")}</ul>`;
    function meta(s) {
      const rows = [];
      if (s.components.length) rows.push(["나오는 부품", S.compLinks(s.components)]);
      /* 화면 견본은 템플릿 쪽과 같은 이름(data.templates 의 label, 「Template」을 뗀 이름)을 보이고 누르면 크게 보기 대화상자를 연다(template-viewer.js) */
      if (s.templates.length) rows.push(["화면 견본", `<span class="cherrie-cluster cherrie-cluster--8">${s.templates.map(t => `<a class="cherrie-link" href="${esc(t.href)}" data-tpl-view="${esc(t.name)}">${esc(tplLabel(t.name))}</a>`).join("")}</span>`]);
      if (s.samples.length) rows.push(["샘플 화면", `<span class="cherrie-cluster cherrie-cluster--8">${s.samples.map(t => `<a class="cherrie-link" href="${esc(t.href)}">${esc(t.label)}</a>`).join("")}</span>`]);
      if (s.citedBy.length) rows.push(["이 패턴을 부르는 부품 README", S.compLinks(s.citedBy)]);
      if (!rows.length) return "";
      return `<dl class="cherrie-metadata cherrie-metadata--horizontal app-pattern-meta" data-cherrie="metadata-list">${rows.map(r => `<div class="cherrie-metadata__item"><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}</dl>`;
    }
    const secs = p.sections.map(s => S.section(s.id, s.title, `${S.blocks(s.blocks, { headings: true })}${meta(s)}`)).join("");
    const counts = {
      templates: p.sections.filter(s => s.templates.length).length,
      samples: p.sections.filter(s => s.samples.length).length
    };
    view.innerHTML = wrap(head, `${S.blocks(rest(p.intro))}<p class="cherrie-text cherrie-text--sm cherrie-text--muted">${inline(`절 끝의 부품·화면 견본·샘플 화면은 그 절의 글에 이름이나 \`cherrie-\` 클래스가 나온 것만 모았다. 화면 견본은 ${counts.templates}개 절, 샘플 화면은 ${counts.samples}개 절에 있다. 샘플 사이트는 쓴 패턴을 따로 적지 않는다.`)}</p>${index}`, secs);
  }

  /* ── 문구: docs/principles.md 「내용 원칙」 + copy.md. 「쓴다」「쓰지 않는다」「대신」 열이 있는 표만 DoDont 짝으로 그린다 ── */
  function content(data, view) {
    const c = data.guides.copy;
    const principle = data.principles.find(p => p.title === "내용 원칙");
    const head = S.pageHead("문구", inline(S.firstText(c.intro)));
    let first = "";
    if (principle) {
      const idx = data.principles.indexOf(principle);
      const body = `${principle.intro.map(t => `<p class="cherrie-text cherrie-text--prose">${inline(t)}</p>`).join("")}${principle.groups.map(g => `${g.title ? `<h3 class="cherrie-heading cherrie-heading--3">${esc(g.title)}</h3>` : ""}<div class="cherrie-prose"><ul>${g.items.map(i => `<li>${inline(i)}</li>`).join("")}</ul></div>`).join("")}<p class="cherrie-text cherrie-text--sm cherrie-text--muted">${inline("`docs/principles.md`의 같은 절이다.")} <a class="cherrie-link" href="${esc(A.frame.href(`principles.html#p-${idx}`))}">원칙 쪽에서 보기</a></p>`;
      first = S.section("c-principle", principle.title, body);
    }
    const pairs = c.sections.reduce((n, s) => n + s.blocks.filter(b => b.t === "dodont").reduce((m, b) => m + b.rows.length, 0), 0);
    const secs = c.sections.map(s => S.section(s.id, s.title, S.blocks(s.blocks, { headings: true }))).join("");
    view.innerHTML = wrap(head, `${S.blocks(rest(c.intro))}<p class="cherrie-text cherrie-text--sm cherrie-text--muted">${inline(`「쓴다」·「대신」과 「쓰지 않는다」를 견준 표 ${pairs}줄은 해야 할 것·하지 말 것 두 칸으로 그렸다. 나머지 표는 \`copy.md\` 그대로다.`)}</p>`, `${first}${secs}`);
  }

  /* ── 저장소 문서 한 파일을 그대로 싣는 안내 쪽(헤드리스 층 · Tailwind). 글은 data.guides[key](guides.py 의 plain_doc)이고,
     쪽 머리의 설명은 문서 첫 문단, 나머지 첫 절 앞 글은 머리 아래에 둔다. 절 안 소제목은 목차 3단에 든다 ── */
  function plain(data, view, key, title) {
    const d = data.guides[key];
    const head = S.pageHead(title, inline(S.firstText(d.intro)));
    const secs = d.sections.map(s => S.section(s.id, s.title, S.blocks(s.blocks, { headings: true }))).join("");
    view.innerHTML = wrap(head, S.blocks(rest(d.intro)), secs);
  }

  window.SystemGuides = { gettingStarted, patterns, content, plain };
})();
