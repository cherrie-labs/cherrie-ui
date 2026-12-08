/* 안내 쪽 다섯: 시작하기(USING.md) · 패턴(patterns.md) · 문구(copy.md + README 「내용 원칙」) · 변경 기록(CHANGELOG.md) · 기여(CONTRIBUTING.md 외).
   글은 모두 data.js 의 guides(build.py → guides.py 가 원천에서 옮긴 것)이고, 여기서는 배치만 정한다.
   쪽마다 HTML 의 마지막 스크립트가 SystemApp.boot((d, v) => SystemGuides.<쪽>(d, v)) 를 부른다. */
(() => {
  const A = window.SystemApp, S = window.SystemDoc;
  const esc = A.esc, inline = S.inline;

  function rest(list) {
    const i = list.findIndex(b => b.t === "p");
    return i < 0 ? list : list.slice(0, i).concat(list.slice(i + 1));
  }
  /* 쪽 머리 · 첫 절 앞 글 묶음 · 절들. 쪽 틀 본문(ui-page__body)이 덩어리 사이를 gap-section 으로 둔다 */
  function wrap(head, intro, secs) { return `${head}${S.lead(intro)}${secs}`; }

  /* ── 시작하기: USING.md 전부. 「절차」의 소제목(1~5단계)까지 목차에 넣는다.
     맨 위는 「AI 도구에 붙여 넣기」(안내문 CodeBlock 머리줄의 복사 단추)와 규칙 요약 파일(AGENTS.armatura.md 글 그대로)이다.
     USING.md 첫 절 앞의 글(원본 주소 · 브라우저 하한)은 그 뒤 절로 둔다. 규칙 요약 파일은 이 목록을 끝 절로 미뤄, 접힌 미리보기가 바로 아래 절과 같은 글을 되풀이하지 않는다.
     「내 코드가 규칙을 지키나」 끝에는 정적 검사 판정 표(제품용 설명. 샘플 메모는 기초 쪽에만)를 붙인다 ── */
  function gettingStarted(data, view) {
    const u = data.guides.using;
    const r = u.rules;
    const head = S.pageHead("시작하기", inline(S.firstText(u.intro)), `<span class="ui-text ui-text--sm ui-text--muted">${inline(`원문은 \`USING.md\`의 「${u.title}」이다.`)}</span>`);
    const plainSec = s => S.section(s.id, s.title, S.blocks(s.blocks, { headings: true }));
    const paste = u.sections.find(s => s.role === "paste");
    /* 규칙 요약 파일은 글 그대로 보인다(마크다운 색을 칠하면 파일 이름 속 _ 가 기울임으로 읽힌다). 붙여 넣기 안내문과 같은 글 폭(ui-prose) */
    const rules = S.section("u-rules", "규칙 요약 파일", `<div class="ui-prose"><p>${inline(`가져다 쓰는 프로젝트 루트에 두는 \`${r.name}\`의 글 그대로다. 원본의 \`${r.file}\`에 있고, 아래 머리줄의 복사 단추로 가져가도 된다. 절은 ${r.sections.length}개다.`)}</p>` +
      `<figure class="ui-code-block ui-code-block--wrap" data-ui="code-block" data-file="${esc(r.name)}" data-max-height="360"><pre><code>${esc(r.text)}</code></pre></figure></div>`);
    const origin = S.section("u-origin", "원본과 브라우저 하한", S.blocks(rest(u.intro)));
    const spacing = (data.guides.foundations && data.guides.foundations.checks && data.guides.foundations.checks.spacing) || [];
    const checkTable = spacing.length ? S.table(["판정", "어기는 경우"], spacing.map(x => [{ html: `<span class="ui-table__nowrap">${esc(x.name)}</span>` }, x.product || x.text]),
      { caption: "정적 검사 판정", primary: 1, narrow: i => i === 0 ? "title" : "block" }) : "";
    const secs = u.sections.filter(s => s !== paste).map(s => s.role === "check"
      ? S.section(s.id, s.title, `${S.blocks(s.blocks, { headings: true })}${checkTable}<p class="ui-text ui-text--sm ui-text--muted">${inline("판정 설명은 `scripts/check_spacing.py` 모듈 설명에서 옮겼다. 샘플에서 실패인 판정과 쪽 단위 검사는 [간격과 밀도](foundations-space.html#s-check) 쪽에 있다.")}</p>`)
      : plainSec(s)).join("");
    view.innerHTML = wrap(head, "", `${paste ? plainSec(paste) : ""}${rules}${origin}${secs}`);
  }

  /* ── 패턴: 절마다 글 + 이 절에 나오는 부품·화면 견본·샘플 화면 + 이 패턴을 「」로 부르는 부품 ── */
  function patterns(data, view) {
    const p = data.guides.patterns;
    const tplLabel = name => ((data.templates || []).find(x => x.name === name) || {}).label || name;
    const head = S.pageHead("패턴", inline(S.firstText(p.intro)));
    const index = `<ul class="ui-list ui-list--divided ui-list--card" aria-label="패턴 ${p.sections.length}개">${p.sections.map(s => `<li><a class="ui-list__row" href="#${esc(s.id)}"><span class="ui-list__body"><span class="ui-list__title">${esc(s.title)}</span>${S.firstText(s.blocks) ? `<span class="ui-list__description ui-text--clamp-2">${S.plain(S.firstText(s.blocks))}</span>` : ""}</span></a></li>`).join("")}</ul>`;
    function meta(s) {
      const rows = [];
      if (s.components.length) rows.push(["나오는 부품", S.compLinks(s.components)]);
      /* 화면 견본은 템플릿 쪽과 같은 이름(data.templates 의 label, 「Template」을 뗀 이름)을 보이고 누르면 크게 보기 대화상자를 연다(template-viewer.js) */
      if (s.templates.length) rows.push(["화면 견본", `<span class="ui-cluster ui-cluster--8">${s.templates.map(t => `<a class="ui-link" href="${esc(t.href)}" data-tpl-view="${esc(t.name)}">${esc(tplLabel(t.name))}</a>`).join("")}</span>`]);
      if (s.samples.length) rows.push(["샘플 화면", `<span class="ui-cluster ui-cluster--8">${s.samples.map(t => `<a class="ui-link" href="${esc(t.href)}">${esc(t.label)}</a>`).join("")}</span>`]);
      if (s.citedBy.length) rows.push(["이 패턴을 부르는 부품 README", S.compLinks(s.citedBy)]);
      if (!rows.length) return "";
      return `<dl class="ui-metadata ui-metadata--horizontal app-pattern-meta" data-ui="metadata-list">${rows.map(r => `<div class="ui-metadata__item"><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}</dl>`;
    }
    const secs = p.sections.map(s => S.section(s.id, s.title, `${S.blocks(s.blocks, { headings: true })}${meta(s)}`)).join("");
    const counts = {
      templates: p.sections.filter(s => s.templates.length).length,
      samples: p.sections.filter(s => s.samples.length).length
    };
    view.innerHTML = wrap(head, `${S.blocks(rest(p.intro))}<p class="ui-text ui-text--sm ui-text--muted">${inline(`절 끝의 부품·화면 견본·샘플 화면은 그 절의 글에 이름이나 \`ui-\` 클래스가 나온 것만 모았다. 화면 견본은 ${counts.templates}개 절, 샘플 화면은 ${counts.samples}개 절에 있다. 샘플 사이트는 쓴 패턴을 따로 적지 않는다.`)}</p>${index}`, secs);
  }

  /* ── 문구: README 「내용 원칙」 + copy.md. 「쓴다」「쓰지 않는다」「대신」 열이 있는 표만 DoDont 짝으로 그린다 ── */
  function content(data, view) {
    const c = data.guides.copy;
    const principle = data.principles.find(p => p.title === "내용 원칙");
    const head = S.pageHead("문구", inline(S.firstText(c.intro)));
    let first = "";
    if (principle) {
      const idx = data.principles.indexOf(principle);
      const body = `${principle.intro.map(t => `<p class="ui-text ui-text--prose">${inline(t)}</p>`).join("")}${principle.groups.map(g => `${g.title ? `<h3 class="ui-heading ui-heading--3">${esc(g.title)}</h3>` : ""}<div class="ui-prose"><ul>${g.items.map(i => `<li>${inline(i)}</li>`).join("")}</ul></div>`).join("")}<p class="ui-text ui-text--sm ui-text--muted">${inline("저장소 `README.md`의 같은 절이다.")} <a class="ui-link" href="${esc(A.frame.href(`principles.html#p-${idx}`))}">원칙 쪽에서 보기</a></p>`;
      first = S.section("c-principle", principle.title, body);
    }
    const pairs = c.sections.reduce((n, s) => n + s.blocks.filter(b => b.t === "dodont").reduce((m, b) => m + b.rows.length, 0), 0);
    const secs = c.sections.map(s => S.section(s.id, s.title, S.blocks(s.blocks, { headings: true }))).join("");
    view.innerHTML = wrap(head, `${S.blocks(rest(c.intro))}<p class="ui-text ui-text--sm ui-text--muted">${inline(`「쓴다」·「대신」과 「쓰지 않는다」를 견준 표 ${pairs}줄은 해야 할 것·하지 말 것 두 칸으로 그렸다. 나머지 표는 \`copy.md\` 그대로다.`)}</p>`, `${first}${secs}`);
  }

  /* ── 변경 기록: 판마다 Timeline 한 줄, 판 절 안에 원문 소제목(고칠 것·새로 생긴 것 …) ── */
  function changelog(data, view) {
    const log = data.guides.changelog;
    const head = S.pageHead("변경 기록", inline(S.firstText(log.intro)));
    const line = `<ol class="ui-timeline" aria-label="판 ${log.sections.length}개">${log.sections.map((v, i) => {
      const unreleased = !v.date;
      return `<li class="ui-timeline__item${unreleased ? "" : " ui-timeline__item--success"}"${unreleased ? ' aria-current="step"' : ""}><span class="ui-timeline__dot"></span><div class="ui-timeline__body">${v.date ? `<time class="ui-timeline__time" datetime="${esc(v.date)}">${esc(v.date)}</time>` : ""}<p class="ui-timeline__title"><a class="ui-link" href="#${esc(v.id)}">${esc(v.date ? `판 ${v.version}` : v.version)}</a></p>${v.parts.length ? `<p class="ui-timeline__desc">${v.parts.map(p => `${esc(p.title)} ${p.count}`).join(" · ")}</p>` : (S.firstText(v.intro) ? `<p class="ui-timeline__desc">${inline(S.firstText(v.intro))}</p>` : "")}</div></li>`;
    }).join("")}</ol>`;
    const secs = log.sections.map(v => {
      const parts = v.parts.map(p => `<div class="ui-stack ui-stack--block"><div class="ui-heading-row"><h3 class="ui-heading ui-heading--3" id="${esc(p.id)}">${esc(p.title)}</h3><span class="ui-text ui-text--sm ui-text--subtle ui-text--tabular">${p.count}</span></div>${S.blocks(p.blocks)}</div>`).join("");
      return S.section(v.id, v.date ? `판 ${v.version} · ${v.date}` : v.version, `${S.blocks(v.intro)}${parts}`, { raw: false });
    }).join("");
    view.innerHTML = wrap(head, `${S.blocks(rest(log.intro))}${line}`, secs);
  }

  /* ── 기여: 저장소 지도 · 변형하고 확장하는 법(README) · 부품 README 의 절(통계) · 미리보기 첫 줄 · CONTRIBUTING.md ── */
  function contributing(data, view) {
    const c = data.guides.contributing;
    const head = S.pageHead("기여", inline(S.firstText(c.doc.intro)));
    const heads = S.table(["절 이름", { html: "부품 수" }], c.readmeHeads.map(h => [h.title, { html: `<span class="app-mono">${h.count}</span>` }]),
      { caption: "부품 README 의 ## 절", narrow: i => i === 0 ? "title" : "end", num: i => i === 1, cls: "app-small" });
    const groups = S.table(["group", "목록의 분류 이름"], c.groups.map(g => [{ html: S.copyName(g.id, g.id) }, g.label]),
      { caption: "미리보기 첫 줄의 group 값", cls: "app-small" });
    const preview = `<div class="ui-prose"><p>${inline("미리보기 `components/<이름>/preview.html`의 첫 줄은 목록 카드의 분류(`group`)와 문서 사이트 미리보기 높이(`height`)다. `Button`의 첫 줄:")}</p>${S.codeBlock(c.previewHead, "html", "components/Button/preview.html")}</div>${groups}`;
    /* 부품을 더하는 순서: 단계마다 원천 문장(README.md·CONTRIBUTING.md)과 그 위치, 문장 속 명령 */
    const steps = `<div class="ui-prose"><ol>${c.addSteps.map(st => `<li>${st.lines.map(l => `<p>${inline(l.text)}</p><p class="ui-text ui-text--caption ui-text--subtle">원천: ${l.anchor ? `<a class="ui-link" href="#${esc(l.anchor)}">${esc(l.source)}</a>` : esc(l.source)}</p>`).join("")}${st.commands.length ? S.codeBlock(st.commands.join("\n"), "sh") : ""}</li>`).join("")}</ol></div>`;
    const secs = [
      S.section("k-add", "부품을 더하는 순서", `<p class="ui-text ui-text--sm ui-text--muted">${inline("`README.md`와 `CONTRIBUTING.md`에서 부품을 더할 때 따르는 문장을 순서대로 옮겼다. 명령은 그 문장에 든 것이다.")}</p>${steps}`, { count: c.addSteps.length }),
      S.section("k-map", "저장소 지도", S.blocks(c.map)),
      S.section("k-extend", "변형하고 확장하는 법", S.blocks(c.extend)),
      S.section("k-readme", "부품 README의 절", `<p class="ui-text ui-text--prose">${inline(`부품 README ${c.readmeTotal}개에서 \`## \` 절 이름을 셌다. 부품 셋 이상이 쓰는 이름만 많은 순으로 둔다.`)}</p>${heads}`),
      S.section("k-preview", "미리보기 첫 줄", preview)
    ].concat(c.doc.sections.map(s => S.section(s.id, s.title, S.blocks(s.blocks, { headings: true }))));
    view.innerHTML = wrap(head, `${S.blocks(rest(c.doc.intro))}<p class="ui-text ui-text--sm ui-text--muted">${inline("원천: `CONTRIBUTING.md`, `README.md`의 「저장소 지도」·「변형하고 확장하는 법」, `components/*/README.md`, `components/*/preview.html` 첫 줄.")}</p>`, secs.join(""));
  }

  window.SystemGuides = { gettingStarted, patterns, content, changelog, contributing };
})();
