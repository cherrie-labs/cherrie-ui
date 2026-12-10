# Page

Cherrie 컴포넌트(분류: 배치). 쪽의 위·아래·좌우 여백과 큰 덩어리 사이 간격을 주는 쪽 틀(`cherrie-page`)이다. 같은 폴더에 쪽 머리(`cherrie-page-header`)·띠(`cherrie-band`)·왼쪽 탐색 틀(`cherrie-page-shell`)이 있다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=Page>
- 원천: <https://yjun1806.github.io/armatura/components/Page/README.md>, <https://yjun1806.github.io/armatura/components/Page/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add Page
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 46개(토큰 포함)와 스크립트 24개 · 아이콘 12개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 45.1KB · JS 약 58.5KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/action-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/app-shell.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/badge.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/breadcrumb.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/card.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/grid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/link.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/page.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/section-summary.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/section.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/sidebar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/stack.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table-of-contents.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/top-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-right.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/funnel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/list.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/03-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/app-shell.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/drawer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mobile-nav.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/multi-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/sidebar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/table-of-contents.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/top-nav.min.js"></script>
```

이 묶음에 든 아이콘: `arrow-down`, `arrow-left`, `caret-down`, `caret-right`, `check`, `copy`, `funnel`, `list`, `plus`, `trash`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

부품을 여럿 쓰면 부품마다 줄을 따로 넣지 않고 한 묶음으로 합친다. 각 부품 짝 문서의 묶음 주소에서 쉼표로 가른 `gh/…` 항목을 모아 같은 항목은 한 번만 두고, CSS 는 `tokens.min.css`를 맨 앞에 두고 나머지 `css/…`를 파일 이름 차례로, JS 는 `js/00-core.min.js`, `icons/…`(이름 차례), `js/01-icons.min.js`, 나머지 `js/…`(파일 이름 차례) 순으로 잇는다. 한 주소가 8,000자를 넘으면 차례를 지킨 채 두 주소로 나눠 `<link>`·`<script>`를 한 줄씩 더 둔다. CSS 와 JS 를 한 주소에 섞지 않는다(jsDelivr 가 400 을 돌려준다).

전체 파일은 시험하거나 여러 부품을 넓게 쓸 때 부른다. 공개 주소는 저장소 `main`을 내보내므로 PR이 병합될 때마다 바뀐다. 제품에는 판을 고정한 주소를 부르거나 그 판의 파일을 내려받는다.

판은 `v0.2.<N>` 꼴이고, PR이 병합될 때마다 N이 하나씩 오른다. 판 목록과 판마다 바뀐 내용은 <https://github.com/yjun1806/armatura/releases>에 있다. 판 고정 주소의 `<N>`에 고른 판 번호를 넣는다. 내려받으려면 `curl -fsSLO https://github.com/yjun1806/armatura/releases/download/v0.2.<N>/armatura.min.css`(스크립트는 `armatura.min.js`, 주석이 있는 원본은 `.min`을 뺀 이름)로 그 판의 릴리스 파일을 받는다. 릴리스 파일은 첫 줄에 판 머리(`/* Armatura @v0.2.<N> …`)가 찍혀 있다.

| 무엇 | 공개 주소(시험용) | 판 고정 주소(제품용) | 원본 저장소 안 경로 |
| --- | --- | --- | --- |
| CSS(토큰 포함) | https://yjun1806.github.io/armatura/dist/armatura.css | https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.2.<N>/dist/armatura.css | `dist/armatura.css` |
| 스크립트 | https://yjun1806.github.io/armatura/dist/armatura.js | https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.2.<N>/dist/armatura.js | `dist/armatura.js` |
| CSS 압축판(토큰 포함, 주석·빈칸 없음) | https://yjun1806.github.io/armatura/dist/armatura.min.css | https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.2.<N>/dist/armatura.min.css | `dist/armatura.min.css` |
| 스크립트 압축판 | https://yjun1806.github.io/armatura/dist/armatura.min.js | https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.2.<N>/dist/armatura.min.js | `dist/armatura.min.js` |
| 본문 글꼴 Pretendard | https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css | 왼쪽과 같다 | 없음(CDN) |
| 코드 글꼴 IBM Plex Mono | https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap | 왼쪽과 같다 | 없음(CDN) |

```html
<!doctype html>
<html lang="ko" data-theme="light" data-density="regular">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="cherrie/cherrie.css">
</head>
<body class="cherrie-root">
  <main class="cherrie-page">
    <header class="cherrie-page-header">
      <div class="cherrie-page-header__row">
        <h1 class="cherrie-page-header__title">쪽 제목</h1>
        <div class="cherrie-page-header__actions"><!-- 쪽 동작 단추(있으면) --></div>
      </div>
      <p class="cherrie-page-header__desc">쪽 설명 한 줄</p>
    </header>
    <!-- 아래 「마크업」을 여기에 둔다. 절이 여럿이면 Section, 입력 칸 묶음은 FormLayout 으로 묶는다 -->
  </main>
  <script src="cherrie/cherrie.js" defer></script>
</body>
</html>
```

한 쪽 화면은 쪽 틀 `cherrie-page`(쪽 머리 `cherrie-page-header`)에 담는다. 쪽 틀과 절의 마크업은 [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md)·[Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md) README 「마크업」 첫 코드 그대로다:

`Page`:

```html
<!-- 상단 막대 사이트: 한 열 쪽 -->
<header class="cherrie-top-nav">…</header>
<main class="cherrie-page">
  <header class="cherrie-page-header">…</header>
  …덩어리 또는 절…
</main>

<!-- 앱 틀 사이트: 본문 안의 쪽. 여백은 앱 틀 본문이 준다 -->
<main class="cherrie-app-shell__main">
  <div class="cherrie-page" data-frame="read">
    <header class="cherrie-page-header">…</header>
    <div class="cherrie-page__body">…절…</div>
    <aside class="cherrie-page__aside"><nav class="cherrie-toc cherrie-toc--sticky" data-cherrie="toc">…</nav></aside>
  </div>
</main>

<!-- 띠 쪽 -->
<main class="cherrie-page" data-frame="bands">
  <section class="cherrie-band">…</section>
  <section class="cherrie-band cherrie-band--subtle">…</section>
</main>

<!-- 왼쪽 탐색이 있는 문서 사이트 -->
<header class="cherrie-top-nav cherrie-top-nav--full">…</header>
<div class="cherrie-page-shell">
  <nav class="cherrie-page-shell__nav" aria-label="문서 탐색"><div class="cherrie-sidebar">…</div></nav>
  <main class="cherrie-page" data-frame="read">…</main>
</div>
```

`Section`:

```html
<section class="cherrie-section" aria-labelledby="s-open">
  <div class="cherrie-section__header">
    <div class="cherrie-section__heading">
      <p class="cherrie-section__eyebrow">이번 주</p>
      <div class="cherrie-section__titleline">
        <h2 class="cherrie-section__title" id="s-open">열린 항목</h2>
        <span class="cherrie-section__count">3</span>
      </div>
      <p class="cherrie-section__desc">아직 끝나지 않은 일을 보여 줍니다.</p>
    </div>
    <div class="cherrie-section__actions">
      <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">항목 추가</button>
    </div>
  </div>
  …내용…
</section>
```

- `class="cherrie-root"`를 앱 바깥 요소에 단다. `data-theme`은 `light`·`dark`이고, 없으면 시스템 설정을 따른다.
- `data-density`는 `compact` · `regular` · `spacious`다. 사이트 하나에 밀도 하나다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 견본 테마(`ink`(먹) · `forest`(숲) · `plum`(자두))를 쓰려면 Cherrie CSS 뒤에 `https://yjun1806.github.io/armatura/themes/<id>.css`를 더 불러온다([테마](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/themes.md)).
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `action-bar.css`, `alert.css`, `app-shell.css`, `avatar.css`, `badge.css`, `bottom-sheet.css`, `breadcrumb.css`, `button.css`, `card.css`, `chart.css`, `chat.css`, `code-block.css`, `context-menu.css`, `diagram.css`, `dialog.css`, `drawer.css`, `field.css`, `filter-bar.css`, `grid.css`, `icon.css`, `link.css`, `listbox.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `multi-select.css`, `page.css`, `prose.css`, `section-summary.css`, `section.css`, `segmented.css`, `select.css`, `sidebar.css`, `skeleton.css`, `spinner.css`, `stack.css`, `table-of-contents.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `tooltip.css`, `top-nav.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `03-listbox.js`, `app-shell.js`, `bottom-sheet.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `filter-bar.js`, `mermaid-actions.js`, `mermaid.js`, `mobile-nav.js`, `multi-select.js`, `select.js`, `sidebar.js`, `table-of-contents.js`, `top-nav.js`. 아이콘: `arrow-down`, `arrow-left`, `caret-down`, `caret-right`, `check`, `copy`, `funnel`, `list`, `plus`, `trash`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

<!-- 쓰지 않을 때: 없음 -->

- 화면 하나의 본문을 감쌀 때 쓴다. 제품 CSS가 `app-main`·`app-page`·`app-band` 같은 감싸개를 두지 않고 이 틀을 쓴다.
- 쪽 제목·설명·동작 단추를 묶을 때 `cherrie-page-header`를 쓴다. 화면마다 `cherrie-heading-group`·`cherrie-heading-row`를 조립하지 않는다.
- 랜딩처럼 화면 폭을 가로지르는 구역을 쌓을 때 `cherrie-band`를 쓴다.
- 공개 문서처럼 상단 막대 아래 왼쪽에 탐색을 두는 사이트는 `cherrie-page-shell`을 쓴다. 디자인 시스템 문서(system)도 위 막대(`TopNav --full --center`) 아래 이 틀을 쓴다. 업무 화면은 `AppShell`을 쓴다.

## 마크업

```html
<!-- 상단 막대 사이트: 한 열 쪽 -->
<header class="cherrie-top-nav">…</header>
<main class="cherrie-page">
  <header class="cherrie-page-header">…</header>
  …덩어리 또는 절…
</main>

<!-- 앱 틀 사이트: 본문 안의 쪽. 여백은 앱 틀 본문이 준다 -->
<main class="cherrie-app-shell__main">
  <div class="cherrie-page" data-frame="read">
    <header class="cherrie-page-header">…</header>
    <div class="cherrie-page__body">…절…</div>
    <aside class="cherrie-page__aside"><nav class="cherrie-toc cherrie-toc--sticky" data-cherrie="toc">…</nav></aside>
  </div>
</main>

<!-- 띠 쪽 -->
<main class="cherrie-page" data-frame="bands">
  <section class="cherrie-band">…</section>
  <section class="cherrie-band cherrie-band--subtle">…</section>
</main>

<!-- 왼쪽 탐색이 있는 문서 사이트 -->
<header class="cherrie-top-nav cherrie-top-nav--full">…</header>
<div class="cherrie-page-shell">
  <nav class="cherrie-page-shell__nav" aria-label="문서 탐색"><div class="cherrie-sidebar">…</div></nav>
  <main class="cherrie-page" data-frame="read">…</main>
</div>
```

### 쪽 틀과 겉 틀

`data-frame`은 본문 배치만 뜻한다. 값은 셋이고, 없으면 `content`다. 선택자는 언제나 `.cherrie-page[data-frame="…"]`처럼 클래스와 함께 쓴다(`DateRangeInput`의 `data-layout`과 섞이지 않게 이름도 다르다).

| `data-frame` | 배치 | 쓰는 쪽 |
| --- | --- | --- |
| `content`(기본) | 한 열. 표·격자·카드 줄이 쪽 끝선까지 간다 | 목록·설정·상점·예약, 격자뿐인 목록 쪽 |
| `read` | 글 본문(`measure` 680)과 옆 칸(`side-width` 240)을 한 묶음으로 시작선에 붙인다. 옆 칸은 본문 오른쪽 끝에서 `gap-aside` 떨어진다 | 문서 글 쪽, 블로그 글, 커뮤니티 글 |
| `bands` | 화면 폭 띠(`cherrie-band`)를 쌓는다. 쪽 틀은 여백과 간격을 두지 않는다 | 랜딩 |

겉 틀은 `data-frame`이 아니라 어떤 부품을 쓰느냐로 정한다. `AppShell`(사이드 240 + 위 막대 56), `TopNav --full` + `cherrie-page-shell`(왼쪽 탐색 240), `TopNav` 셋이다. 그래서 「앱 틀 안의 읽는 쪽」도 적을 수 있다.

- **여백.** `cherrie-page`는 위 `page-pad-top`, 아래 `page-pad-bottom`, 좌우 `max(page-gutter, (100% − content-max) ÷ 2)`를 준다. 좌우 식은 `Container`·`TopNav` 안쪽·`AppShell` 본문과 같다. 1440px `TopNav` 사이트에서 상표와 쪽 제목이 x=120에서 만난다.
- **앱 틀 안.** `.cherrie-app-shell__main > .cherrie-page`는 여백이 0이다. 앱 틀 본문이 같은 식으로 여백을 이미 준다. 쪽 틀은 배치(`gap-section`, `read` 격자)만 준다.
- **큰 덩어리 사이.** 쪽 머리 ↔ 첫 덩어리, 절 ↔ 절은 `gap-section`이다. 쪽 머리는 아래 여백을 갖지 않는다. `cherrie-page__body`도 자식 사이를 `gap-section`으로 둔다.
- **폭.** `.cherrie-page[data-width="full"]`은 그 쪽만 본문 폭을 `content-max` + 옆 칸 둘(1200 + 240 × 2 = 1680)까지 넓힌다. 열이 7개 이상인 업무 목록 쪽에 단다. 상한이 없으면 2560 화면에서 표가 2,300px로 늘고 남는 폭을 갖는 열 하나에 1,500px이 빈다. 상한보다 넓은 화면에서는 좌우 여백이 같게 가운데에 선다. 겉 틀의 막대도 함께 넓어진다. 앱 틀 안에서는 본문과 상단 막대의 좌우 여백이 모두 `page-gutter` 하나가 되고, `TopNav` 사이트에서는 쪽 틀과 같은 부모 아래의 `TopNav` 안쪽 여백이 `page-gutter`가 된다. 그래서 1920px에서도 막대 제목·상표와 쪽 제목이 같은 x에서 시작한다. 사이트 전체가 읽는 사이트면 `<html data-width="read">`를 단다(`content-max`가 `read-max`가 된다).
- **채우는 읽는 쪽.** `.cherrie-page[data-frame="read"][data-width="fill"]`은 본문 칸이 `measure`에서 멈추지 않고 남는 폭을 받는다. 옆 칸이 있으면 쪽 안쪽 폭 상한이 `content-max` + `gap-aside` + 옆 칸(1200 + 48 + 240 = 1488)이라, 넓은 화면에서 본문 칸 자체가 `content-max`(1200)까지 넓어지고 목차는 그 오른쪽에 선다. 2560px 문서 사이트에서 본문 656~1856, 목차 1904~2144다(전에는 본문이 912에서 멈췄다). 목차는 쪽 안쪽 폭 오른쪽 끝에 붙어 넓은 화면에서도 좌우 여백이 같다. 앱 틀 안에서는 앱 틀 본문 폭(`--_content`)을 같은 상한으로 넓히고, TopNav 사이트에서는 같은 부모 아래 막대(`cherrie-top-nav__inner`)도 같은 상한을 써서 상표와 쪽 제목이 한 세로선에서 시작한다(1920px에서 둘 다 216). 표·코드·견본이 많은 문서 사이트(system)에 단다. 문단(`cherrie-text--prose`·쪽 머리 설명·`cherrie-prose`)도 본문 칸 끝까지 간다(아래 「글 폭」). 2560px에서 본문 칸 1200은 16px 한글 한 줄 약 85~90자다. 읽기에 긴 편이지만 칸을 줄이면 미리보기·표도 함께 줄어 2026-12-08 이전(본문 912)으로 돌아가므로 두었다.
- **옆 칸 자리 잡아 두기.** `.cherrie-page[data-aside="reserve"]`는 옆 칸(목차)이 있든 없든 채우는 읽는 쪽의 옆 칸이 있을 때와 같은 여백(상한 1488)과 칸 나눔(본문 `1fr` + `gap-aside` + 옆 칸 240)을 쓴다. 옆 칸이 없으면 그 칸은 빈다. `data-frame`이 `content`든 `read`든 단다. 쪽마다 목차 유무가 달라도 본문 시작선과 폭이 같아야 하는 문서 사이트(system)의 모든 문서 쪽에 단다. 왼쪽 탐색이 있는 1440px 화면에서 본문 칸은 목차 쪽·목록 쪽 모두 272~1120(848), 2560px에서 656~1856(1200)이다. 쪽 안쪽 968px 미만에서는 빈 칸을 두지 않고 한 열이 된다(채우는 읽는 쪽과 같은 경계). 목록 쪽 격자가 1440px에서 288px 좁아지는 손해가 있다(템플릿 카드가 한 줄에 세 장 → 두 장). 쪽 안쪽 폭이 968을 막 넘는 화면(왼쪽 탐색이 있으면 1208~1295px)에서는 빈 칸이 생기면서 본문 칸이 더 좁은 1200px 화면보다 좁다(1280px 688, 1200px 896). 목차 쪽도 전부터 같으며 쪽끼리 폭은 같다. 앱 틀 안과 `TopNav` 사이트의 막대 정렬은 채우는 읽는 쪽과 같은 짝 규칙을 따른다. `data-width="full"`·`narrow`와 함께 달지 않는다.
- **밀도.** 쪽 여백(`page-pad-*`·`page-gutter`)은 `<html>`과 `.cherrie-page`의 `data-density`만 따른다. 쪽 안의 상자에 단 `data-density`(섬)는 쪽 여백을 바꾸지 않는다.
- **폼 폭.** `FormLayout`은 쪽 틀 안이든 밖이든 놓인 칸의 폭을 그대로 쓴다. 글 끝선(`measure`)에서 왼쪽에 붙어 멈추면 넓은 화면에서 폼 오른쪽만 빈다(아래 「한쪽 빈 상자」). 칸 하나하나의 폭은 필드가 정한다(`cherrie-field--short` 120 · `cherrie-field--medium` 240). 폼을 좁게 두려면 읽는 쪽(`read`)의 옆 칸에 도움말·요약을 두거나, 쪽 전체를 가운데 한 열(`data-width="narrow"`)로 둔다.
- **가운데 한 열.** `.cherrie-page[data-width="narrow"]`는 쪽 머리와 본문을 글 폭(`measure` 680) 한 열에 담고 쪽 안쪽 폭 가운데에 둔다. 한 열 폼·가입 흐름처럼 좁은 내용만 있는 쪽에 단다(커뮤니티 글쓰기, 랜딩 가입, `TemplateForm`). 칸을 억지로 채우지 않고 좌우 여백을 같게 해 1200·1440·2560px에서 균형이 같다. 쪽 제목은 상단 막대 상표와 다른 x에서 시작한다. 옆 칸이 있는 읽는 쪽에는 달지 않는다. 쪽 폭이 `measure`보다 좁으면 한 열이 쪽 폭을 다 쓴다.
- **가로 flex 안.** 쪽 틀은 `inline-size` 컨테이너라 안 내용으로 폭을 정하지 못한다. 그래서 `flex: 1 1 auto`로 남는 폭을 받는다. 제품이 짠 가로 flex 줄(사이드바 + 쪽)에 `cherrie-page`를 놓아도 0 폭이 되지 않는다. 세로 flex 줄 안에서는 쪽 틀이 남는 높이를 받는다.
- **바닥글.** 쪽 틀(`cherrie-page`·`cherrie-page-shell`)을 `body`에 바로 둔 사이트는 `body`가 화면 높이(`min-height: 100dvh`)의 세로 flex 줄이 된다(`page.css`의 `body.cherrie-root:has(> .cherrie-page, > .cherrie-page-shell)`). 쪽 틀이 남는 높이를 받아, 빈 상태·오류처럼 내용이 짧은 쪽에서도 바닥글이 화면 아래에 붙는다. 제품 CSS가 `body`를 다시 세로 flex로 짤 필요가 없다.
- **상태 화면.** 빈 상태·오류 화면도 쪽 머리(쪽 제목·설명·주 동작)는 정상 화면과 같게 두고, 목록·본문 자리에만 `EmptyState`를 넣는다(`patterns.md` 「빈·불러오는 중·오류 세 상태 고르기」). 쪽 제목을 「아직 글이 없습니다」 같은 상태 문장으로 바꾸거나 쪽 머리를 지우지 않는다.

### 읽는 쪽(`read`)

| | 2560px `AppShell`(`fill`) | 1440px `AppShell`(`fill`) | 1280px `AppShell`(`fill`) | 1200px `AppShell`(`fill`) | 1440px `TopNav` |
| --- | --- | --- | --- | --- | --- |
| 쪽 제목 x | 656 | 272 | 272 | 272 | 120 |
| 본문 | 656~1856(1200) | 272~1120(848) | 272~960(688) | 272~1168(896) | 120~800 |
| 옆 칸 | 1904~2144 | 1168~1408 | 1008~1248 | 접혀 본문 위 한 줄 | 848~1088 |

`AppShell` 두 칸은 `cherrie-page-shell`의 문서 사이트(system)와 같은 자리로, `data-width="fill"`을 단 읽는 쪽이다. `fill`이 없으면 1440px `AppShell`에서 본문 272~952(680), 옆 칸 1000~1240이고 옆 칸 오른쪽 168px이 빈다. 쪽 안쪽 폭이 읽는 묶음(본문 680 + `gap-aside` 48 + 옆 칸 240 = 968)보다 넓은 곳(`AppShell`, `cherrie-page-shell`)에서는 `fill`을 단다. `TopNav` 사이트는 `<html data-width="read">`로 쪽 안쪽 폭을 묶음 폭에 맞춘다.

옆 칸이 없는 읽는 쪽은 빈 옆 칸 자리를 남기지 않는다. 본문 칸이 쪽 안쪽 폭을 다 받고, 문단·카드·폼·단계 표시가 모두 쪽 끝선까지 간다.

- 쪽 안쪽 폭이 896px(본문 최소 608 + `gap-aside` 48 + 옆 칸 240) 이상이면 옆 칸을 둔다. 본문은 608~680 사이에서 남는 폭을 갖는다.
- 채우는 읽는 쪽(`fill`)은 경계가 968px(본문 `measure` 680 + 48 + 240)이다. 본문 칸에 미리보기·표·예시 틀이 놓이므로 본문 칸이 글 폭보다 좁아지기 전에 목차를 접는다. 1200px 화면의 `AppShell`·`cherrie-page-shell`은 안쪽 896이라 목차가 접히고 본문이 896이다. 전에는 목차가 옆에 남고 본문이 608이어서, 화면 견본이 600px 미만 규칙으로 쌓여 보였다.
- 본문 요소는 옆 칸에 들어가지 않는다. 예시 틀 「넓게」(`cherrie-example[data-width="full"]`)를 고르면 그동안 옆 칸을 좁은 폭처럼 접어 쪽 머리 아래 한 줄로 올린다. 칸 나눔은 그대로라 본문 칸 폭이 바뀌지 않고, 고른 예시만 비워진 옆 칸 자리까지 편다(`Example`). 본문 칸을 넓히면 자동 열 격자의 열 수가 늘어 다른 예시가 좁아진다. 쪽 틀은 옆 칸이 옆에 설 때(쪽 안쪽 896px 이상, `fill`은 968px 이상) 본문 자식에 `--_full-extra`(gap-aside + 옆 칸)와 `--_full-ok: 1`을 준다. 전에는 넓은 예시가 목차 칸까지 펴졌고, 붙어 따라오는 목차가 스크롤하면 그 위에 겹쳤다.
- 896px(`fill`은 968px)보다 좁으면 옆 칸이 쪽 머리 바로 아래, 본문 위로 온다. 옆 칸 안의 `TableOfContents`는 접힌 한 줄이 된다. 목차가 아닌 옆 칸(글쓴이 소개·태그·관련 글)은 `cherrie-page__aside--end`를 달아 본문 뒤로 보낸다. 다 읽은 뒤 이어 갈 곳이라 본문 앞에 두면 글이 화면 아래로 밀린다. 접힘은 `cherrie-page` 컨테이너 쿼리(와 「넓게」 예시)가 정하고, 목차 스크립트는 쪽 틀이나 옆 칸의 폭이 바뀔 때 그 결과(옆 칸의 `--_folded`)를 읽는다.
- 옆 칸은 쪽 머리와 본문 두 줄을 함께 차지한다. 목차가 쪽 머리 높이에서 시작해 본문 끝까지 따라온다. 목차가 쪽 머리와 본문을 합친 것보다 길면 남는 높이는 본문 줄이 받는다. 쪽 머리와 본문 사이는 그대로 `gap-section`이다.
- 본문은 `cherrie-page__body` 하나에 담는다. 절을 쪽 틀에 바로 넣으면 첫 절이 본문 줄이 되어, 목차가 길 때 첫 절과 둘째 절 사이가 벌어진다. 앱 틀 안에서는 목차가 본문 위 여백(`page-pad-top`) 높이에 멈추고, 목차의 스크롤 상자는 앱 틀 본문이다.
- 묶음을 가운데에 놓지 않는다. 옆 칸이 없는 쪽도 본문 x가 같다.
- 끝선은 하나다. 글·표·코드 상자·그림이 모두 본문 오른쪽 끝에서 멈춘다. 옆 칸으로 튀어나오는 덩어리는 없다. `fill` 쪽도 같다(아래 「글 폭」).

### 글 폭

글 폭은 본문 칸이 정한다. 글 묶음이 따로 자르지 않는다.

- 글 묶음 부품(`cherrie-prose`, `cherrie-text--prose`, 쪽 머리 설명 `cherrie-page-header__desc`, 제목 설명 `cherrie-heading__desc`, 폼 설명 `cherrie-form-layout__desc`, 인용 본문, 그림 설명)은 최대 폭(`max-width`)이 없다. 놓인 칸 끝까지 간다.
- 한 줄을 짧게 둘 쪽은 칸을 좁힌다. 읽는 쪽(`read`)의 본문 칸은 `measure`(680)이고, 가운데 한 열(`data-width="narrow"`)과 폭 선의 `data-max="text"`도 칸 자체가 680이다. 칸이 좁으니 글·표·폼이 같은 오른쪽 끝에 선다. 블로그 글(`TopNav` + `data-width="read"`)과 가입 쪽(`narrow`)이 이렇다.
- 폭 선의 `data-span="text"`는 덩어리 하나만 글 폭에서 멈추는 예외다. 랜딩 첫 화면 제목 묶음처럼 쪽 안에 그 덩어리와 나란히 끝선을 견줄 형제가 없을 때만 쓴다(`docs/layout.md` 「폭 선」).
- 고친 까닭(2026-12-08): 채우는 읽는 쪽(`fill`) 문서 사이트에서 본문 칸은 1440px 272~1120(848), 2560px 656~1856(1200)인데 문단·목록·쪽 머리 설명만 680에서 끊겨 오른쪽 168~520px이 비었다. 미리보기·표는 칸 끝까지 가서 한 쪽 안의 오른쪽 끝선이 들쭉날쭉했다. 같은 모양이 문서 샘플(docs) 네 쪽, 대시보드·목록 쪽의 제목 설명(`cherrie-heading__desc`, 1200 칸에서 520px 빔), 상점·업무·가계부·예약 쪽의 쪽 머리 설명, 커뮤니티 글 본문(789 칸에서 109px), 문서 사이트 원칙 쪽 목록(`app-rules`)과 기초 쪽 문서 표(남는 폭 열이 없는 표 680)에 있었다.
- `read` 안에서는 글자 역할 셋을 다시 선언한다(`tokens.css`). 쪽 머리 설명(`copy-lead`)이 본문(`copy-prose`) 크기가 되고, `regular`의 표 칸(`copy-cell`)은 `body` 14/22, 절 제목(`heading-section`)은 읽는 글 h2(`heading-prose-2`)가 된다.

### PageHeader

쪽 머리(`cherrie-page-header`)는 자리 넷이다. 1·3·4는 선택이다.

```html
<header class="cherrie-page-header">
  <nav class="cherrie-breadcrumb" aria-label="경로">…</nav>        <!-- 1. 경로, 또는 <p class="cherrie-page-header__label">분류</p> -->
  <div class="cherrie-page-header__row">                          <!-- 2. 제목 줄 -->
    <h1 class="cherrie-page-header__title">주문</h1>
    <span class="cherrie-badge">…</span>
    <div class="cherrie-page-header__actions">…단추…</div>
  </div>
  <p class="cherrie-page-header__desc">…</p>                      <!-- 3. 설명 -->
  <div class="cherrie-page-header__meta">…</div>                  <!-- 4. 메타 줄 또는 쪽 사이 탭 -->
</header>
```

| 자리 | 내용 | 간격 |
| --- | --- | --- |
| 1 | 경로(`Breadcrumb`) 또는 제목에 없는 정보를 담은 작은 라벨(`__label`, 날짜·분류). 둘 중 하나만 둔다 | 아래로 `gap-item` |
| 2 | 제목(`__title`, `heading-page`) + 배지, 오른쪽 끝에 동작 단추(`__actions`) | 제목 ↔ 배지 ↔ 동작 `gap-item`. 줄 높이는 제목 줄 높이다 |
| 3 | 설명(`__desc`, `copy-lead`, 색 `text-2`, 쪽 머리 폭을 다 씀) | 제목에서 `gap-tight` |
| 4 | 메타 줄(`__meta`, 글쓴이·날짜) 또는 쪽 사이 탭 | 위로 `gap-group` |

| | `compact` | `regular` | `spacious` |
| --- | --- | --- | --- |
| 쪽 위 여백(`page-pad-top`) | 24 | 32 | 48 |
| 제목 | 20/28 | 26/32 | 36/44 |
| 설명 | 14/22 | 14/22(`read` 안 16/26) | 17/28 |
| 제목 ↔ 설명 | 4 | 4 | 8 |
| 동작 단추 높이 | 32 | 40 | 40 |
| 동작 단추 자리 | 제목 줄 오른쪽 끝 | 제목 줄 오른쪽 끝 | 설명 아래 줄 |
| 쪽 머리 ↔ 첫 덩어리(`gap-section`) | 24 | 32 | 48 |

- 제목 줄의 동작 단추가 제목 줄보다 높으면(`regular` 40 > 32) 위아래로 음수 여백을 줘 줄 높이를 늘리지 않는다. 그래서 제목 ↔ 설명은 동작 단추가 있든 없든 위 표의 값이다.
- 동작을 설명 아래 줄에 두려면 `__actions`를 제목 줄 밖, 설명 뒤에 둔다(`spacious` 쪽 머리, 띠 제목 묶음). 위로 `gap-group` 떨어진다.
- 쪽 머리 폭이 520px보다 좁으면 제목 줄을 풀어 동작 단추만 설명 아래 줄로 보낸다. 제목과 배지는 한 줄에 남는다.
- 640px 미만에서 `compact`의 제목은 `regular`와 같은 24/32다(`heading-page`의 좁은 폭 값).
- 제목 태그는 쪽의 제목 단계에 맞춘다. 앱 틀 상단 막대에 이미 `h1`(`cherrie-app-shell__title`)이 있으면 쪽 머리 제목은 `h2`다. 글자 모양은 태그가 아니라 `__title`이 정한다.

### Band

- `cherrie-band`는 화면 폭 전체를 쓰는 가로 구역이다. 안쪽 위아래 여백은 `band-pad`(`compact` 48 · `regular` 64 · `spacious` 96, 768px 미만 32·48·64)다. 좌우는 쪽 틀과 같은 식이라 띠 안의 내용이 `content-max` 안에 놓인다.
- 띠 제목 묶음은 `cherrie-page-header`를 쓴다. 제목이 `heading-page`(`spacious` 36)라 띠 소개 문단(`copy-lead`, `spacious` 17)과 2배 넘게 차이 난다. 띠 제목 묶음 ↔ 띠 내용은 `gap-section`이다.
- **바탕이 같은 띠가 이어지면 둘째 띠의 위 여백을 접는다.** 내용 사이가 `band-pad` 한 번이다. 바탕이 바뀌는 띠(`cherrie-band--subtle`, 바탕 `bg-subtle`)에서만 위아래 여백을 모두 둔다.
- 바탕이 바뀌는 띠(`cherrie-band--subtle`)는 위아래 선(`border`)을 긋는다. 밝음에서 `bg`와 `bg-subtle`의 차이가 옅어서다. 이어진 회색 띠 사이에는 선을 한 번만 긋는다.
- `cherrie-band--plain-narrow`를 `cherrie-band--subtle`에 함께 달면 640px 미만에서 띠 바탕이 `bg`, 선이 `border-subtle`이 된다. 띠 안의 움푹한 판(`surface-sunken`)이 좁은 폭에서 화면 끝까지 붙는 띠에 단다. 달지 않으면 회색 띠 위에 회색 판이 두 겹으로 겹친다.
- 띠 제목은 왼쪽 정렬이 기본이다. 가운데 정렬은 히어로나 마지막 가입 띠 하나에만 쓴다.

### Page shell

- `cherrie-page-shell`은 `TopNav --full` 아래에 왼쪽 탐색(`__nav`, `side-width` 240)과 쪽 틀을 놓는다. 탐색은 상단 막대 아래에 붙어 따라오고(`top: bar`), 길면 탐색 안에서 스크롤한다.
- 탐색 바탕은 `AppShell` 사이드와 같은 `bg-side`다. 바탕은 탐색이 짧아도 화면 아래 끝까지 이어진다(틀 자체에 탐색 폭만큼 칠한다). 현재 위치는 `SidebarNav`의 흰 알약(`surface-raised` 면 + `shadow-sm` + 1px 고리, 아이콘 `key`) 그대로이고, 이 틀이 따로 덮지 않는다. hover는 `bg-side-hover`다.
- 틀 안 읽는 쪽의 붙는 목차(`cherrie-toc--sticky`)는 상단 막대 아래 `page-pad-top`에서 멈춘다.
- 탐색 항목의 안쪽 x(항목 왼쪽 + 안쪽 여백, 묶음 라벨과 같은 x)가 상단 막대 상표와 같은 x(`page-gutter`, `regular` 32)다. 아이콘이 없는 항목은 글자가 이 x에서 시작하고, 아이콘이나 트리 펼침 화살표(`TreeList`)가 있는 항목은 그 첫 아이콘이 이 x에 서고 글자는 그 뒤에서 시작한다. 1440px에서 쪽 제목은 x=272다(탐색 240 + 쪽 여백 32). 사이드바 여백은 12 그대로이고 항목 안쪽 여백(`--_item-pad`)이 쪽 여백 − 12(20)로 늘어, 지금 위치 알약은 탐색 칸 가장자리에서 12 들어간 자리에 선다.
- 탐색 칸(`__nav`)이 없는 틀은 빈 회색 칸을 남기지 않고 쪽 틀이 화면 폭을 다 받는다. 구역에 쪽이 하나뿐이라 탐색할 것이 없는 쪽(system의 테마·놀이터)이 이렇다. 쪽 틀의 좌우 여백 식 그대로라 1440px에서 본문이 120~1320, 좌우 여백이 같다.
- `cherrie-page-shell--fold-lg`는 탐색이 서랍으로 가는 폭을 1023px 이하로 넓힌다. 위 막대가 `TopNav --center`이면 그 막대가 메뉴 단추로 접히는 폭과 같아, 메뉴 단추 하나가 구역 링크와 탐색 나무를 함께 연다. 둘 다 화면 폭(`@media`)을 기준으로 해, 스크롤 막대가 폭을 차지하는 브라우저에서도 같은 폭에서 접힌다.
- 768px 미만에서는 탐색이 서랍으로 간다. 탐색 칸을 숨기고, 상단 막대 메뉴 단추(`cherrie-top-nav__toggle`, `data-cherrie-open="서랍 id"`)가 여는 왼쪽 서랍(`Drawer`, `cherrie-drawer--left`)에 같은 `cherrie-sidebar` 나무를 넣는다. `AppShell`의 좁은 폭 탐색과 같은 모양이다. 이 경계는 화면 폭(`@media`)이다.

### ActionBar와 쪽 끝

- 768px 미만에서 쪽 틀의 마지막 자식인 `ActionBar`는 쪽의 아래 여백(`page-pad-bottom`)과 좌우 여백(`page-gutter`)만큼 음수 여백을 쓴다. 줄이 화면 가장자리까지 닿고, 끝까지 내리면 바닥글 윗선에 붙는다. 390px 견본에서 막대 아래 끝과 바닥글 윗선이 같은 y다.
- 앱 틀 본문 안의 쪽 틀은 아래 여백이 없다. 그 안의 마지막 `ActionBar`는 앱 틀 본문의 여백만큼 낸다(`ActionBar` README).

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. `aria-*`·`role` 같은 속성은 위 「마크업」과 같게 주고, 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

```jsx
import { Page } from "cherrie/react";

<Page.Shell>
  <Page>
    <Page.Body>…</Page.Body>
    <Page.Aside>…</Page.Aside>
    <Page.Header>
      <Page.HeaderRow>
        <Page.Title>…</Page.Title>
        <Page.Actions>…</Page.Actions>
      </Page.HeaderRow>
      <Page.Label>…</Page.Label>
      <Page.Description>…</Page.Description>
      <Page.Meta>…</Page.Meta>
    </Page.Header>
  </Page>
  <Page.ShellNav>…</Page.ShellNav>
</Page.Shell>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<Page>` | `div` | `cherrie-page` | 없음 | 틀·폭·밀도는 data-frame·data-width·data-density 로 준다. 본문 영역이면 as="main" |
| `<Page.Body>` | `div` | `cherrie-page__body` | 없음 |  |
| `<Page.Aside>` | `aside` | `cherrie-page__aside` | `side?: "end"` |  |
| `<Page.Header>` | `header` | `cherrie-page-header` | 없음 |  |
| `<Page.HeaderRow>` | `div` | `cherrie-page-header__row` | 없음 |  |
| `<Page.Label>` | `p` | `cherrie-page-header__label` | 없음 |  |
| `<Page.Title>` | `h1` | `cherrie-page-header__title` | 없음 |  |
| `<Page.Description>` | `p` | `cherrie-page-header__desc` | 없음 |  |
| `<Page.Meta>` | `div` | `cherrie-page-header__meta` | 없음 |  |
| `<Page.Actions>` | `div` | `cherrie-page-header__actions` | 없음 |  |
| `<Page.Shell>` | `div` | `cherrie-page-shell` | `fold?: "lg"` | fold="lg" 는 탐색이 서랍으로 접히는 폭을 1023px 이하로 넓힌다 |
| `<Page.ShellNav>` | `nav` | `cherrie-page-shell__nav` | 없음 |  |

행동이 없는 부품이라 공급자가 없다. 부위는 모두 그 태그의 네이티브 prop을 받고, `as`로 태그를 바꾼다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://yjun1806.github.io/armatura/components/Page/preview.html?example=<이름>`을 연다.

### 앱 틀 안의 읽는 쪽

AppShell + cherrie-page[data-frame="read"][data-width="fill"]. 쪽 안쪽 폭이 896px 이상이면 목차가 본문 폭 오른쪽 끝에 붙고, 본문 칸이 남는 폭을 받는다(오른쪽만 비지 않게)

```html
<div class="cherrie-app-shell" data-cherrie="app-shell">
  <a class="cherrie-app-shell__skip" href="#pf-read-main">본문으로 건너뛰기</a>
  <div class="cherrie-app-shell__grid">
    <div class="cherrie-app-shell__side">
      <nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="문서 탐색">
        <p class="cherrie-sidebar__brand">Armatura</p>
        <div class="cherrie-sidebar__group">
          <p class="cherrie-sidebar__group-title">기초</p>
          <ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#"><span class="cherrie-sidebar__label">색</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><span class="cherrie-sidebar__label">글자</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><span class="cherrie-sidebar__label">간격과 밀도</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><span class="cherrie-sidebar__label">레이아웃</span></a></li>
          </ul>
        </div>
      </nav>
    </div>
    <header class="cherrie-app-shell__top">
      <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-app-shell__menu" data-cherrie-open="pf-read-nav" aria-label="메뉴 열기" aria-haspopup="dialog"><i class="cherrie-icon" data-icon="list"></i></button>
      <div class="cherrie-app-shell__spacer"></div>
      <div class="cherrie-app-shell__actions"><a class="cherrie-btn cherrie-btn--text" href="#">변경 기록</a></div>
    </header>
    <main class="cherrie-app-shell__main" id="pf-read-main" tabindex="-1">
      <div class="cherrie-page" data-frame="read" data-width="fill">
        <header class="cherrie-page-header">
          <nav class="cherrie-breadcrumb" aria-label="경로">
            <ol class="cherrie-breadcrumb__list">
              <li class="cherrie-breadcrumb__item"><a class="cherrie-breadcrumb__link" href="#">기초</a><span class="cherrie-breadcrumb__sep" aria-hidden="true"><i class="cherrie-icon" data-icon="caret-right"></i></span></li>
              <li class="cherrie-breadcrumb__item"><span class="cherrie-breadcrumb__current" aria-current="page">간격과 밀도</span></li>
            </ol>
          </nav>
          <div class="cherrie-page-header__row">
            <h1 class="cherrie-page-header__title">간격과 밀도</h1>
          </div>
          <p class="cherrie-page-header__desc">간격은 숫자가 아니라 요소가 어느 그릇 안에 있느냐로 고른다. 사이트 최상위 요소에 data-density 하나를 달면 간격·여백·글자·조작 높이가 함께 바뀐다.</p>
        </header>
        <div class="cherrie-page__body">
          <section class="cherrie-section" aria-labelledby="pf-s1">
            <div class="cherrie-section__header">
              <h2 class="cherrie-section__title" id="pf-s1">그릇이 간격을 정한다</h2>
            </div>
            <div class="cherrie-prose">
              <p>역할은 요소가 어느 그릇 안에 있느냐로 정해진다. 줄 안은 <code>gap-item</code>, 상자 안은 <code>gap-group</code>, 절 안은 <code>gap-block</code>, 쪽 안은 <code>gap-section</code>이다.</p>
              <p>절 안 덩어리 사이와 쪽 안 덩어리 사이는 모든 밀도와 모든 폭에서 1:2다. 두 값이 비슷하면 모든 것이 고르게 떠서 답답해 보인다.</p>
            </div>
          </section>
          <section class="cherrie-section" aria-labelledby="pf-s2">
            <div class="cherrie-section__header">
              <h2 class="cherrie-section__title" id="pf-s2">밀도 셋</h2>
            </div>
            <div class="cherrie-table-wrap">
              <table class="cherrie-table">
                <caption class="cherrie-sr-only">밀도별 값</caption>
                <thead>
                  <tr>
                    <th scope="col">값</th>
                    <th scope="col" class="cherrie-table__num">compact</th>
                    <th scope="col" class="cherrie-table__num">regular</th>
                    <th scope="col" class="cherrie-table__num">spacious</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="cherrie-table__primary">절 안 / 쪽 안 간격</td>
                    <td class="cherrie-table__num">12 / 24</td>
                    <td class="cherrie-table__num">16 / 32</td>
                    <td class="cherrie-table__num">24 / 48</td>
                  </tr>
                  <tr>
                    <td class="cherrie-table__primary">표 행 높이</td>
                    <td class="cherrie-table__num">33</td>
                    <td class="cherrie-table__num">45</td>
                    <td class="cherrie-table__num">55</td>
                  </tr>
                  <tr>
                    <td class="cherrie-table__primary">본문 ↔ 옆 칸</td>
                    <td class="cherrie-table__num">32</td>
                    <td class="cherrie-table__num">48</td>
                    <td class="cherrie-table__num">64</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
          <section class="cherrie-section" aria-labelledby="pf-s3">
            <div class="cherrie-section__header">
              <h2 class="cherrie-section__title" id="pf-s3">읽는 쪽 틀</h2>
            </div>
            <div class="cherrie-prose">
              <p>본문과 옆 칸을 한 묶음으로 만들어 시작선에 붙인다. 본문은 680px에서 멈추고, 옆 칸은 본문 오른쪽 끝에서 <code>gap-aside</code>만큼 떨어진다.</p>
              <p>쪽 안쪽 폭이 896px보다 좁으면 옆 칸이 본문 위의 접힌 목차가 된다.</p>
            </div>
          </section>
        </div>
        <aside class="cherrie-page__aside">
          <nav class="cherrie-toc cherrie-toc--sticky" data-cherrie="toc" aria-label="이 쪽 목차">
            <p class="cherrie-toc__title">이 쪽 목차</p>
            <ol class="cherrie-toc__list">
              <li><a class="cherrie-toc__link" href="#pf-s1">그릇이 간격을 정한다</a></li>
              <li><a class="cherrie-toc__link" href="#pf-s2">밀도 셋</a></li>
              <li><a class="cherrie-toc__link" href="#pf-s3">읽는 쪽 틀</a></li>
            </ol>
          </nav>
        </aside>
      </div>
    </main>
  </div>
  <dialog class="cherrie-overlay cherrie-overlay--drawer cherrie-app-shell__drawer" id="pf-read-nav" data-cherrie="drawer" aria-label="문서 탐색">
    <section class="cherrie-drawer cherrie-drawer--left">
      <div class="cherrie-drawer__head">
        <h2 class="cherrie-drawer__title">Armatura</h2>
        <button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button>
      </div>
      <div class="cherrie-drawer__body">
        <nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="문서 탐색">
          <div class="cherrie-sidebar__group">
            <p class="cherrie-sidebar__group-title">기초</p>
            <ul class="cherrie-sidebar__list">
              <li><a class="cherrie-sidebar__item" href="#"><span class="cherrie-sidebar__label">색</span></a></li>
              <li><a class="cherrie-sidebar__item" href="#"><span class="cherrie-sidebar__label">글자</span></a></li>
              <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><span class="cherrie-sidebar__label">간격과 밀도</span></a></li>
              <li><a class="cherrie-sidebar__item" href="#"><span class="cherrie-sidebar__label">레이아웃</span></a></li>
            </ul>
          </div>
        </nav>
      </div>
    </section>
  </dialog>
</div>
```

### 상단 막대 사이트의 한 열 쪽

TopNav + cherrie-page(data-frame 없음 = content). 상표와 쪽 제목이 같은 세로선에서 시작한다

```html
<header class="cherrie-top-nav" data-cherrie="top-nav">
  <div class="cherrie-top-nav__inner">
    <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle" data-cherrie-open="pf-content-menu" aria-label="메뉴 열기" aria-haspopup="dialog" aria-expanded="false"><i class="cherrie-icon" data-icon="list"></i></button>
    <a class="cherrie-top-nav__brand" href="#">Armatura</a>
    <nav class="cherrie-top-nav__links" aria-label="주요 메뉴">
      <a class="cherrie-top-nav__link" href="#">시작하기</a>
      <a class="cherrie-top-nav__link" href="#" aria-current="page">컴포넌트</a>
      <a class="cherrie-top-nav__link" href="#">변경 기록</a>
    </nav>
  </div>
</header>
<main class="cherrie-page">
  <header class="cherrie-page-header">
    <div class="cherrie-page-header__row">
      <h1 class="cherrie-page-header__title">배치 부품</h1>
      <span class="cherrie-badge">4</span>
      <div class="cherrie-page-header__actions">
        <a class="cherrie-btn cherrie-btn--text" href="#">README 열기</a>
        <button type="button" class="cherrie-btn cherrie-btn--secondary">묶음 내려받기</button>
      </div>
    </div>
    <p class="cherrie-page-header__desc">화면을 조립하는 틀이다. 간격은 부모의 gap 으로 주고, 요소마다 margin 을 주지 않는다.</p>
  </header>
  <div class="cherrie-grid cherrie-grid--auto" style="--_min: 240px">
    <article class="cherrie-card">
      <h2 class="cherrie-card__title">Stack</h2>
      <div class="cherrie-card__body">자식을 세로로 쌓고 간격을 부모의 gap 으로 준다.</div>
    </article>
    <article class="cherrie-card">
      <h2 class="cherrie-card__title">Cluster</h2>
      <div class="cherrie-card__body">자식을 가로로 놓다가 폭이 모자라면 다음 줄로 내린다.</div>
    </article>
    <article class="cherrie-card">
      <h2 class="cherrie-card__title">Grid</h2>
      <div class="cherrie-card__body">열 격자다. 열 사이는 절 안 간격이다.</div>
    </article>
    <article class="cherrie-card">
      <h2 class="cherrie-card__title">Page</h2>
      <div class="cherrie-card__body">쪽의 여백과 큰 덩어리 사이 간격을 준다.</div>
    </article>
  </div>
</main>
<dialog class="cherrie-mobile-menu" id="pf-content-menu" data-cherrie="mobile-menu" aria-label="메뉴">
  <div class="cherrie-mobile-menu__panel">
    <div class="cherrie-mobile-menu__head">
      <p class="cherrie-mobile-menu__title">Armatura</p>
      <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button>
    </div>
    <nav class="cherrie-mobile-menu__body" aria-label="전체 메뉴">
      <ul class="cherrie-mobile-menu__list">
        <li><a class="cherrie-mobile-menu__link" href="#">시작하기<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
        <li><a class="cherrie-mobile-menu__link" href="#" aria-current="page">컴포넌트<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
        <li><a class="cherrie-mobile-menu__link" href="#">변경 기록<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
      </ul>
    </nav>
  </div>
</dialog>
```

### 왼쪽 탐색이 있는 문서 사이트

TopNav --full + cherrie-page-shell + 읽는 쪽. 탐색 항목 글자가 상표와 같은 x에서 시작한다

```html
<header class="cherrie-top-nav cherrie-top-nav--full" data-cherrie="top-nav">
  <div class="cherrie-top-nav__inner">
    <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle" data-cherrie-open="pf-shell-menu" aria-label="메뉴 열기" aria-haspopup="dialog" aria-expanded="false"><i class="cherrie-icon" data-icon="list"></i></button>
    <a class="cherrie-top-nav__brand" href="#">Armatura</a>
    <nav class="cherrie-top-nav__links" aria-label="주요 메뉴">
      <a class="cherrie-top-nav__link" href="#" aria-current="page">문서</a>
      <a class="cherrie-top-nav__link" href="#">변경 기록</a>
    </nav>
  </div>
</header>
<div class="cherrie-page-shell">
  <nav class="cherrie-page-shell__nav" aria-label="문서 탐색">
    <div class="cherrie-sidebar" data-cherrie="sidebar">
      <div class="cherrie-sidebar__group">
        <p class="cherrie-sidebar__group-title">시작</p>
        <ul class="cherrie-sidebar__list">
          <li><a class="cherrie-sidebar__item" href="#"><span class="cherrie-sidebar__label">시작하기</span></a></li>
          <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><span class="cherrie-sidebar__label">쪽 틀 고르기</span></a></li>
          <li><a class="cherrie-sidebar__item" href="#"><span class="cherrie-sidebar__label">밀도 고르기</span></a></li>
        </ul>
      </div>
    </div>
  </nav>
  <main class="cherrie-page" data-frame="read">
    <header class="cherrie-page-header">
      <p class="cherrie-page-header__label">시작</p>
      <div class="cherrie-page-header__row">
        <h1 class="cherrie-page-header__title">쪽 틀 고르기</h1>
      </div>
      <p class="cherrie-page-header__desc">겉 틀은 AppShell · TopNav · cherrie-page-shell 중 무엇을 쓰느냐로 정하고, 본문 배치는 data-frame 으로 고른다.</p>
    </header>
    <div class="cherrie-page__body">
      <section class="cherrie-section" aria-labelledby="pf-t1">
        <div class="cherrie-section__header">
          <h2 class="cherrie-section__title" id="pf-t1">본문 배치 셋</h2>
        </div>
        <div class="cherrie-prose">
          <p><code>content</code>는 한 열이고 표·격자가 쪽 끝선까지 간다. <code>read</code>는 글 본문 680px와 옆 칸 240px다. <code>bands</code>는 화면 폭 띠를 쌓는다.</p>
        </div>
      </section>
    </div>
  </main>
</div>
<dialog class="cherrie-overlay cherrie-overlay--drawer" id="pf-shell-menu" data-cherrie="drawer" aria-label="문서 탐색">
  <section class="cherrie-drawer cherrie-drawer--left">
    <div class="cherrie-drawer__head">
      <h2 class="cherrie-drawer__title">Armatura</h2>
      <button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button>
    </div>
    <div class="cherrie-drawer__body">
      <nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="문서 탐색">
        <div class="cherrie-sidebar__group">
          <p class="cherrie-sidebar__group-title">시작</p>
          <ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#"><span class="cherrie-sidebar__label">시작하기</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><span class="cherrie-sidebar__label">쪽 틀 고르기</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><span class="cherrie-sidebar__label">밀도 고르기</span></a></li>
          </ul>
        </div>
      </nav>
    </div>
  </section>
</dialog>
```

### 본문 뒤로 가는 옆 칸

cherrie-page[data-frame="read"] + cherrie-page__aside--end. 넓을 때는 본문 오른쪽, 896px 보다 좁으면 목차와 달리 본문 뒤로 간다

```html
<header class="cherrie-top-nav" data-cherrie="top-nav">
  <div class="cherrie-top-nav__inner"><a class="cherrie-top-nav__brand" href="#">Armatura</a></div>
</header>
<main class="cherrie-page" data-frame="read">
  <header class="cherrie-page-header">
    <p class="cherrie-page-header__label">Layout</p>
    <div class="cherrie-page-header__row">
      <h1 class="cherrie-page-header__title">Page</h1>
    </div>
    <p class="cherrie-page-header__desc">쪽의 위·아래·좌우 여백과 큰 덩어리 사이 간격을 주는 쪽 틀이다.</p>
  </header>
  <div class="cherrie-page__body">
    <section class="cherrie-section" aria-labelledby="pf-e1">
      <div class="cherrie-section__header">
        <h2 class="cherrie-section__title" id="pf-e1">옆 칸의 자리</h2>
      </div>
      <div class="cherrie-prose">
        <p>목차 옆 칸은 좁은 폭에서 본문 위로 와 접힌 한 줄이 된다. 읽기 전에 훑을 것이라서다.</p>
        <p>글쓴이 소개·태그·관련 글처럼 다 읽은 뒤 이어 갈 곳은 <code>cherrie-page__aside--end</code>를 달아 본문 뒤로 보낸다. 본문 앞에 두면 글이 화면 아래로 밀린다.</p>
      </div>
    </section>
  </div>
  <aside class="cherrie-page__aside cherrie-page__aside--end" aria-labelledby="pf-e2">
    <section class="cherrie-section">
      <div class="cherrie-section__header">
        <h2 class="cherrie-section__title" id="pf-e2">같은 폴더의 부품</h2>
      </div>
      <div class="cherrie-stack cherrie-stack--tight cherrie-stack--start">
        <a class="cherrie-link" href="#">cherrie-page-header</a>
        <a class="cherrie-link" href="#">cherrie-band</a>
        <a class="cherrie-link" href="#">cherrie-page-shell</a>
      </div>
    </section>
  </aside>
</main>
```

### 띠 쪽

cherrie-page[data-frame="bands"] + cherrie-band. 바탕이 같은 띠가 이어지면 둘째 띠의 위 여백을 접는다

```html
<main class="cherrie-page" data-frame="bands">
  <section class="cherrie-band" aria-labelledby="pf-b1">
    <header class="cherrie-page-header">
      <div class="cherrie-page-header__row">
        <h2 class="cherrie-page-header__title" id="pf-b1">사이트 성격에 맞춘 밀도</h2>
      </div>
      <p class="cherrie-page-header__desc">행을 훑고 고치는 업무 화면은 compact, 문서와 소비자 앱은 regular, 읽는 글과 랜딩은 spacious 다.</p>
      <div class="cherrie-page-header__actions"><a class="cherrie-btn cherrie-btn--primary" href="#">밀도 고르기</a></div>
    </header>
  </section>
  <section class="cherrie-band" aria-labelledby="pf-b2">
    <header class="cherrie-page-header">
      <div class="cherrie-page-header__row">
        <h2 class="cherrie-page-header__title" id="pf-b2">본문 폭은 밀도와 무관하다</h2>
      </div>
      <p class="cherrie-page-header__desc">본문 폭(content-max 1200)과 읽는 폭(measure 680)은 세 밀도에서 같다.</p>
    </header>
  </section>
  <section class="cherrie-band cherrie-band--subtle" aria-labelledby="pf-b3">
    <header class="cherrie-page-header">
      <div class="cherrie-page-header__row">
        <h2 class="cherrie-page-header__title" id="pf-b3">44px 규칙은 밀도보다 먼저다</h2>
      </div>
      <p class="cherrie-page-header__desc">손가락 화면과 640px 미만에서는 글자 조작 요소와 행이 44px 이상이 된다.</p>
    </header>
  </section>
</main>
```

### 쪽 머리 자리 넷과 밀도

경로 · 제목 줄(배지 · 동작) · 설명 · 메타 줄. 520px 미만에서 동작이 설명 아래로 내려간다

```html
<div class="cherrie-page" data-density="compact">
  <header class="cherrie-page-header">
    <nav class="cherrie-breadcrumb" aria-label="경로 (compact)">
      <ol class="cherrie-breadcrumb__list">
        <li class="cherrie-breadcrumb__item"><a class="cherrie-breadcrumb__link" href="#">주문</a><span class="cherrie-breadcrumb__sep" aria-hidden="true"><i class="cherrie-icon" data-icon="caret-right"></i></span></li>
        <li class="cherrie-breadcrumb__item"><span class="cherrie-breadcrumb__current" aria-current="page">목록</span></li>
      </ol>
    </nav>
    <div class="cherrie-page-header__row">
      <h2 class="cherrie-page-header__title">compact — 쪽 제목 20</h2>
      <span class="cherrie-badge cherrie-badge--info">미리보기</span>
      <div class="cherrie-page-header__actions">
        <button type="button" class="cherrie-btn cherrie-btn--secondary">내보내기</button>
        <button type="button" class="cherrie-btn cherrie-btn--primary"><i class="cherrie-icon" data-icon="plus"></i>새로 만들기</button>
      </div>
    </div>
    <p class="cherrie-page-header__desc">쪽 위 여백 24, 동작 단추 32, 쪽 머리 아래 24.</p>
  </header>
</div>
<div class="cherrie-page">
  <header class="cherrie-page-header">
    <p class="cherrie-page-header__label">기초</p>
    <div class="cherrie-page-header__row">
      <h2 class="cherrie-page-header__title">regular — 쪽 제목 26</h2>
      <div class="cherrie-page-header__actions">
        <button type="button" class="cherrie-btn cherrie-btn--secondary">내보내기</button>
        <button type="button" class="cherrie-btn cherrie-btn--primary"><i class="cherrie-icon" data-icon="plus"></i>새로 만들기</button>
      </div>
    </div>
    <p class="cherrie-page-header__desc">쪽 위 여백 32, 동작 단추 40, 쪽 머리 아래 32.</p>
  </header>
</div>
<div class="cherrie-page" data-density="spacious">
  <header class="cherrie-page-header">
    <p class="cherrie-page-header__label">글</p>
    <div class="cherrie-page-header__row">
      <h2 class="cherrie-page-header__title">spacious — 쪽 제목 36</h2>
    </div>
    <p class="cherrie-page-header__desc">쪽 위 여백 48, 설명 17/28. 동작은 설명 아래 줄에 둔다.</p>
    <div class="cherrie-page-header__actions">
      <button type="button" class="cherrie-btn cherrie-btn--primary">구독하기</button>
    </div>
    <div class="cherrie-page-header__meta"><span>디자인 시스템 문서</span><span aria-hidden="true">·</span><time datetime="2026-12-07">2026년 12월 7일</time></div>
  </header>
</div>
```

### 쪽 끝의 동작 줄

cherrie-page 의 마지막 ActionBar. 768px 미만에서 스크롤 상자 아래에 붙고, 끝까지 내리면 바닥글 윗선에 닿는다

```html
<main class="cherrie-page">
  <header class="cherrie-page-header">
    <div class="cherrie-page-header__row">
      <h2 class="cherrie-page-header__title">새 프로젝트</h2>
    </div>
    <p class="cherrie-page-header__desc">이름만 정하면 만들 수 있다.</p>
  </header>
  <div class="cherrie-field cherrie-field--medium">
    <label class="cherrie-field__label" for="pf-ab-name">프로젝트 이름</label>
    <input class="cherrie-input" id="pf-ab-name" autocomplete="off">
  </div>
  <div class="cherrie-field cherrie-field--short">
    <label class="cherrie-field__label" for="pf-ab-year">연도</label>
    <input class="cherrie-input" id="pf-ab-year" inputmode="numeric" value="2026">
  </div>
  <div class="cherrie-action-bar">
    <button type="button" class="cherrie-btn cherrie-btn--secondary">임시 저장</button>
    <button type="button" class="cherrie-btn cherrie-btn--primary">만들기</button>
  </div>
</main>
<footer class="cherrie-band cherrie-band--subtle" id="pf-ab-foot">
  <p class="cherrie-text cherrie-text--sm cherrie-text--muted">바닥글</p>
</footer>
```

## 소비자가 주는 것

- 쪽 머리의 제목·설명·동작, 본문 덩어리, 읽는 쪽의 옆 칸 내용(목차·요약).
- 쪽 제목 단계(`h1`·`h2`). 앱 틀 상단 막대에 `h1`이 있으면 쪽 머리는 `h2`다.
- 사이트 밀도(`<html data-density>`)와 폭 속성(`data-width`).

## 해야 할 것

- 절 제목과 그 아래 표·미리보기를 한 `Section` 안에 둔다. 절 제목 아래 간격(`gap-block`)이 절 위 간격(`gap-section`)보다 작아야 제목이 아래 내용에 붙어 읽힌다.
- 한 쪽에 `cherrie-page` 하나만 둔다. 쪽 틀 안에 쪽 틀을 겹치지 않는다.
- 열이 7개 이상인 업무 목록 쪽은 `data-width="full"`을 단다.

```html
<section class="cherrie-section" aria-label="최근 주문" style="inline-size: min(100%, 280px)">
  <div class="cherrie-section__header"><div class="cherrie-section__heading"><div class="cherrie-section__titleline"><h2 class="cherrie-section__title">최근 주문</h2></div></div></div>
  <div class="cherrie-table-wrap"><table class="cherrie-table"><tbody><tr><td>#1042</td><td class="cherrie-table__num">12,900원</td></tr></tbody></table></div>
</section>
```

## 하지 말 것

- 쪽 머리 1번 자리에 경로와 분류 라벨을 함께 두지 않는다. 둘 중 하나만 둔다.
- 제품 CSS로 쪽 틀의 여백이나 `--cherrie-page-gutter`·`--cherrie-page-pad-*`를 다시 선언하지 않는다. 여백을 바꿔야 하면 사이트 밀도를 고른다(`scripts/check_spacing.py`가 샘플에서 실패로 잡는다).
- `read` 묶음을 가운데에 놓지 않는다. 목록 쪽에서 글 쪽으로 넘어갈 때 쪽 제목의 시작선이 옮겨 간다.
- 옆 칸으로 튀어나오는 넓은 덩어리를 두지 않는다. 넓은 표는 자기 상자 안에서 가로로 스크롤한다(`cherrie-table-wrap`).

```html
<div class="cherrie-stack cherrie-stack--4">
  <nav class="cherrie-breadcrumb" aria-label="경로"><ol class="cherrie-breadcrumb__list"><li class="cherrie-breadcrumb__item"><a class="cherrie-breadcrumb__link" href="#">설정</a></li></ol></nav>
  <span class="cherrie-badge">관리</span>
  <h1 class="cherrie-heading cherrie-heading--1" style="margin: 0">알림</h1>
</div>
```

## 좁은 폭

- 768px 미만에서 쪽 좌우 여백은 세 밀도 모두 16, 위·아래는 `page-pad-top-narrow`·`page-pad-bottom-narrow`다. 앱 틀 안에서는 앱 틀 폭(767px 이하)으로 바꿔 끼운다.
- 640px 미만에서 쪽 안의 표 감싸개·카드 목록·한 면 요약 묶음은 쪽 여백만큼 밖으로 나가 화면 끝까지 붙는다. 행 글자가 쪽 제목과 같은 x=16에서 시작한다.
- `read` 쪽은 쪽 안쪽 폭 896px 미만(`fill`은 968px 미만)에서 한 열이 된다(위 「읽는 쪽」).

## 접근성

이 부품 CSS가 읽는 색 토큰끼리의 쌍 6개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-2` / `bg-side`(밝음 9.84:1 · 어두움 11.31:1, 기준 4.5:1)이다.

## 움직임

없다.

## 한쪽 빈 상자

상자(카드·패널·쪽 본문) 안에서 덩어리가 놓인 칸보다 좁아 한쪽에 붙으면 반대쪽만 빈다. 이렇게 두지 않는다. 그 자리에 맞게 셋 가운데 하나로 고친다.

- **채우기**: 최대 폭을 풀어 덩어리가 칸을 채운다. 그림·견본·폼·표처럼 늘어나도 읽히는 것.
- **가운데**: `margin-inline: auto`로 좌우 빈 폭을 같게 한다. 달력·휴대폰 틀처럼 늘리면 모양이 깨지는 것.
- **상자 폭 맞추기**: 상자를 덩어리 폭으로 줄인다(`inline-size: fit-content`).

글과 폼은 예외다. 읽는 폭(`measure`)에서 멈춘 글, 말줄임 글, 폼 조작 칸(시작선에 붙는 것이 폼 규칙이다), 640px 미만에서 시작선 16에 붙은 덩어리는 한쪽이 비어도 그대로 둔다. 폼(`FormLayout`)과 쪽 본문 덩어리는 글이 아니라서 `measure`에서 멈추면 위 셋 가운데 하나로 고친다.

테두리 상자 하나로 묶인 칸 줄(한 면 지표 묶음 같은 것)이 감기면 마지막 줄이 첫 줄보다 덜 차지 않게 한다(3 + 1로 두지 않는다). 칸 넷 지표 묶음(`cherrie-stat-group`)은 4열이 들어가지 않으면 2 + 2로 감긴다.

## 관련

- 관련 부품(README 글에 나온 차례): [TopNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TopNav.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [DateRangeInput](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/DateRangeInput.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [EmptyState](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/EmptyState.md), [Example](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Example.md), [TableOfContents](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TableOfContents.md), [Breadcrumb](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Breadcrumb.md), [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [TreeList](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TreeList.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [ActionBar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ActionBar.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md)
- 기초 규칙(이 부품이 읽는 토큰의 쪽): [간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md), [글자](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/type.md), [색](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/color.md), [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md), [접근성](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/accessibility.md)
- 원칙: [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md) · 문구: [문구](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/content.md) · 패턴: [패턴](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/patterns.md)

## 끝나면 확인할 것

1. 콘솔 오류가 0개인지 본다.
2. 아이콘 자리가 모두 그려졌는지 본다. 콘솔에서 `document.querySelectorAll('i.cherrie-icon[data-icon]').length`가 `0`이면 Cherrie 스크립트가 모두 svg 로 바꿨다. 0이 아니거나 콘솔에 경고 `Armatura: 없는 아이콘 <이름>`이 있으면, 묶음 주소에 그 아이콘(`icons/<이름>.min.js`)이 빠진 것이다. 「불러올 파일」의 아이콘 더하기대로 더한다.
3. `<html data-theme>`을 `light`와 `dark`로 바꿔 한 번씩 연다. 글자가 바탕에 묻히지 않는지 본다.
4. 색을 Cherrie 토큰(`var(--cherrie-text)` 같은)으로만 칠했는지 본다. 토큰끼리의 대비는 원본 검사 `scripts/check_contrast.py`(글자 4.5:1, 선·큰 글자 3:1)를 통과한 값이다. 제품이 새 색을 더했으면 그 글자·바탕 쌍을 같은 기준으로 잰다.
5. 창 폭을 390px로 줄여 연다. 콘솔에서 `document.documentElement.scrollWidth <= innerWidth`가 `true`여야 가로 넘침이 없다. 이 문서의 「좁은 폭」 절대로 배치가 바뀌는지 본다.
6. 키보드 Tab 으로 조작 요소를 모두 지나가 본다. 포커스 윤곽(2px `focus-ring`)이 보이고, 글자 없는 단추에는 `aria-label`이 있어야 한다.
7. 간격 규칙을 검사한다. 검사기는 `tokens.json`을 한 폴더 위에서 읽는다:

   ```sh
   mkdir -p .cherrie-check/scripts
   curl -fsSL -o .cherrie-check/scripts/check_spacing.py https://yjun1806.github.io/armatura/scripts/check_spacing.py
   curl -fsSL -o .cherrie-check/tokens.json https://yjun1806.github.io/armatura/tokens.json
   python3 .cherrie-check/scripts/check_spacing.py --root <화면 폴더> --verbose
   ```

   나온 경고(원시 간격 `padding: 13px`, `data-density` 없음 등)를 고친다.
8. 「하지 말 것」 목록을 한 줄씩 결과와 대조한다.

브라우저나 웹을 쓸 수 없어 위 번호 가운데 돌리지 못한 것이 있으면, 그 대신 글로 대조한다. 쓴 `cherrie-` 클래스가 모두 이 문서나 관련 짝 문서에 나오는지, `style`과 `<style>`의 색·간격이 모두 `var(--…)`인지, 글자 없는 단추에 `aria-label`이 있는지 본다. 돌리지 못한 확인은 결과 보고에 적는다.
