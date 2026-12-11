# FilterBar

Cherrie 컴포넌트(분류: 데이터). 목록·표 위의 도구 한 줄이다. 찾기·거르기·정렬과 동작을 성격별로 묶고, 묶음 사이를 간격으로 갈라 「무엇을 보고 있나」와 「무엇을 할 수 있나」가 섞이지 않게 한다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=FilterBar>
- 원천: <https://yjun1806.github.io/armatura/components/FilterBar/README.md>, <https://yjun1806.github.io/armatura/components/FilterBar/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add FilterBar
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 32개(토큰 포함)와 스크립트 19개 · 아이콘 12개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 34.1KB · JS 약 54.4KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/export.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/funnel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/magnifying-glass.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/03-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/drawer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/multi-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/select.min.js"></script>
```

이 묶음에 든 아이콘: `arrow-down`, `arrow-left`, `caret-down`, `check`, `copy`, `export`, `funnel`, `magnifying-glass`, `plus`, `trash`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `avatar.css`, `bottom-sheet.css`, `button.css`, `chart.css`, `chat.css`, `code-block.css`, `context-menu.css`, `diagram.css`, `dialog.css`, `drawer.css`, `field.css`, `filter-bar.css`, `icon.css`, `listbox.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `multi-select.css`, `prose.css`, `segmented.css`, `select.css`, `skeleton.css`, `spinner.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `03-listbox.js`, `bottom-sheet.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `filter-bar.js`, `mermaid-actions.js`, `mermaid.js`, `multi-select.js`, `select.js`. 아이콘: `arrow-down`, `arrow-left`, `caret-down`, `check`, `copy`, `export`, `funnel`, `magnifying-glass`, `plus`, `trash`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 표·목록·카드 묶음 위에서 검색, 필터 칩, 정렬, 내보내기 같은 동작을 한 줄에 둘 때.

### 쓰지 않을 때

- 글 서식처럼 아이콘 단추가 이어지는 편집 도구는 `Toolbar`다.

## 마크업

```html
<div class="cherrie-section__header">
  <h3 class="cherrie-section__title">열린 할 일 <span class="cherrie-section__count">83</span></h3>
</div>
<div class="cherrie-filter-bar" role="group" aria-label="할 일 도구" data-cherrie="filter-bar">
  <div class="cherrie-input-wrap cherrie-filter-bar__search"><i class="cherrie-icon" data-icon="magnifying-glass"></i><input class="cherrie-input cherrie-input--sm" type="search" aria-label="할 일 찾기"></div>
  <div class="cherrie-tag-group cherrie-filter-bar__group" role="group" aria-label="상태" data-narrow="sheet">
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="true" data-default>전체 <span class="cherrie-tag__n">83</span></button>
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">막힘 <span class="cherrie-tag__n">29</span></button>
  </div>
  <div class="cherrie-filter-bar__actions">
    <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm"><i class="cherrie-icon" data-icon="export"></i><span class="cherrie-filter-bar__action-label">내보내기</span></button>
  </div>
</div>
```

- 묶음은 셋이다: 찾기(`__search`), 거르기·정렬(`__group`, 칩끼리 4px), 동작(`__actions`). 묶음 사이는 16px다.
- 동작 묶음은 `margin-left: auto`로 오른쪽 끝에 붙는다. 거르기 칩과 같은 줄에 있어도 맥락이 다르다는 것을 자리로 말한다.
- 정렬처럼 이름이 필요한 묶음은 앞에 `cherrie-filter-bar__label`(「정렬」)을 둔다. 거르기와 정렬 사이를 더 갈라야 하면 `<hr class="cherrie-filter-bar__sep">`(세로 1px)을 둔다.
- 절 제목과 한 줄에 둘 때는 제목 바로 뒤에 둔다. 제목과 24px 떨어진다.
- 한 줄 안의 컨트롤은 높이와 글자가 같다. 바가 줄 안의 `cherrie-input`·`cherrie-select`·`cherrie-btn`·`cherrie-segmented`·칩·복합 입력 칸(MultiSelect 등)을 `control-sm`(32px) 높이와 `body-sm`(13px) 글자로 맞추므로 `--sm` 수식어를 빠뜨려도 섞이지 않는다.
- 손가락 화면(`pointer: coarse`)과 640px 미만 화면에서는 바가 `control-sm`을 44px로 올려 줄 안의 모든 컨트롤이 44px다. 「필터 N」 단추·검색 칸·정렬 칸·분할 선택·아이콘 단추가 한 높이로 선다. 「필터」 시트(`cherrie-filter-bar__sheet`)로 옮겨 간 칩과 입력 칸도 바 밖이지만 같은 44px다.
- 테두리는 모두 `control-border` 하나다(입력 칸·선택 상자·보조 단추·칩·+N).

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. `aria-*`·`role` 같은 속성은 위 「마크업」과 같게 주고, 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

```jsx
import { FilterBar } from "cherrie/react";

<FilterBar>
  <FilterBar.Root>
    <FilterBar.Search>…</FilterBar.Search>
    <FilterBar.Group>
      <FilterBar.Label>…</FilterBar.Label>
    </FilterBar.Group>
    <FilterBar.Separator />
    <FilterBar.Actions>
      <FilterBar.ActionLabel>…</FilterBar.ActionLabel>
    </FilterBar.Actions>
    <FilterBar.Reset>…</FilterBar.Reset>
  </FilterBar.Root>
</FilterBar>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<FilterBar.Root>` | `div` | `cherrie-filter-bar` | 없음 | 목록·표 위의 도구 한 줄. 이름(aria-label)은 작성자가 준다. 바 폭이 640px 미만이면 data-narrow="sheet" 묶음을 「필터 N」 단추 뒤 바닥 시트로 접는다 |
| `<FilterBar.Search>` | `div` | `cherrie-input-wrap cherrie-filter-bar__search` | 없음 | 검색 칸(input type=search)을 든 상자. 「필터 N」 단추가 그 뒤에 선다 |
| `<FilterBar.Group>` | `div` | `cherrie-filter-bar__group` | 없음 | 거르기·정렬 묶음. 이름(aria-label)을 준다. data-narrow="sheet" 면 좁은 폭에서 시트로 접힌다. 칩 묶음이면 cherrie-tag-group 을 함께 단다 |
| `<FilterBar.Label>` | `span` | `cherrie-filter-bar__label` | 없음 | 묶음 이름(「정렬」). 시트 안에서는 칩 위 제목 줄이 된다 |
| `<FilterBar.Separator>` | `hr` | `cherrie-filter-bar__sep` | 없음 |  |
| `<FilterBar.Actions>` | `div` | `cherrie-filter-bar__actions` | 없음 | 동작 묶음(내보내기 등). 오른쪽 끝에 붙는다 |
| `<FilterBar.ActionLabel>` | `span` | `cherrie-filter-bar__action-label` | 없음 | 동작 단추의 글자. 좁은 폭에서 단추가 아이콘만 남기고 이 글자는 낭독용 이름으로 남는다 |
| `<FilterBar.Reset>` | `button` | 없음 | 없음 | 작성자가 둔 시트(data-sheet) 안의 「초기화」 단추(data-filter-reset). 헤드리스가 만든 시트에는 이미 있다 |

공급자(`<FilterBar>`)는 DOM을 그리지 않고 상태를 쥔다.

- 옵션: `sheet?: string` · `sheetFound?: boolean` · `sheetMade?: boolean` · `sheetBody?: string`
- 명령형 API: `open()` · `close()` · `reset()` · `count()` · `isOpen()`. 공급자 `apiRef`로 받거나 공급자 안에서 `FilterBar.useApi()`로 읽는다.
- 사건: 이 문서의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).
- 모양 없이 행동만 쓰려면 `FilterBar.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 [헤드리스 층](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/headless.md)에 있다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://yjun1806.github.io/armatura/components/FilterBar/preview.html?example=<이름>`을 연다.

### 찾기 · 거르기 · 동작

찾기 · 거르기 ←16→ … 동작은 오른쪽 끝

```html
<div class="cherrie-filter-bar" role="group" aria-label="할 일 도구" data-cherrie="filter-bar">
  <div class="cherrie-input-wrap cherrie-filter-bar__search">
    <i class="cherrie-icon" data-icon="magnifying-glass"></i>
    <input class="cherrie-input cherrie-input--sm" type="search" placeholder="제목으로 찾기" aria-label="할 일 찾기">
  </div>
  <div class="cherrie-tag-group cherrie-filter-bar__group" role="group" aria-label="상태로 거르기" data-narrow="sheet">
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="true" data-default>전체 <span class="cherrie-tag__n">83</span></button>
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">진행 중 <span class="cherrie-tag__n">12</span></button>
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">막힘 <span class="cherrie-tag__n">29</span></button>
  </div>
  <div class="cherrie-filter-bar__actions">
    <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm"><i class="cherrie-icon" data-icon="export"></i><span class="cherrie-filter-bar__action-label">내보내기</span></button>
  </div>
</div>
```

### 정렬 구분선

거르기와 정렬을 세로선으로 더 가른다

```html
<div class="cherrie-filter-bar" role="group" aria-label="기획서 도구">
  <div class="cherrie-tag-group cherrie-filter-bar__group" role="group" aria-label="거르기">
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="true" data-default>전체</button>
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">막힘 있음</button>
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">P0 있음</button>
  </div>
  <hr class="cherrie-filter-bar__sep" aria-orientation="vertical">
  <div class="cherrie-tag-group cherrie-filter-bar__group" role="group" aria-label="정렬">
    <span class="cherrie-filter-bar__label">정렬</span>
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="true">기본</button>
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">막힘순</button>
  </div>
  <div class="cherrie-filter-bar__actions">
    <button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--sm">조건 지우기</button>
    <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">내보내기</button>
  </div>
</div>
```

### 390px 틀

첫 줄에 [검색 칸][필터 N][동작 아이콘]만 남는다. 「필터」를 누르면 칩이 아래 시트로 옮겨 간다

```html
<div class="cherrie-filter-bar" role="group" aria-label="주문 도구" data-cherrie="filter-bar">
  <div class="cherrie-input-wrap cherrie-filter-bar__search">
    <i class="cherrie-icon" data-icon="magnifying-glass"></i>
    <input class="cherrie-input cherrie-input--sm" type="search" placeholder="주문 찾기" aria-label="주문 찾기">
  </div>
  <div class="cherrie-tag-group cherrie-filter-bar__group" role="group" aria-label="상태" data-narrow="sheet">
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="true" data-default>전체 <span class="cherrie-tag__n">412</span></button>
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">결제 완료 <span class="cherrie-tag__n">38</span></button>
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">배송 준비 <span class="cherrie-tag__n">21</span></button>
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">배송 중 <span class="cherrie-tag__n">57</span></button>
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">배송 완료 <span class="cherrie-tag__n">270</span></button>
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">취소 <span class="cherrie-tag__n">14</span></button>
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">반품 <span class="cherrie-tag__n">12</span></button>
  </div>
  <div class="cherrie-tag-group cherrie-filter-bar__group" role="group" aria-label="결제 수단" data-narrow="sheet">
    <span class="cherrie-filter-bar__label">결제 수단</span>
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="true" data-default>전체</button>
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">카드</button>
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">계좌 이체</button>
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">간편 결제</button>
  </div>
  <div class="cherrie-filter-bar__actions">
    <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm"><i class="cherrie-icon" data-icon="export"></i><span class="cherrie-filter-bar__action-label">내보내기</span></button>
  </div>
</div>
```

## 소비자가 주는 것

- 묶음 이름(`aria-label`). 칩 안의 건수는 화면 코드가 센 값이다(`cherrie-tag__n`).
- 동작은 많아야 둘이다. 더 많으면 `Menu`로 접는다.

## 해야 할 것

- 거르기 칩은 고르지 않은 상태가 조용하다(글자 400·`text-2`). 동작 단추(글자 500·`text`)와 나란히 있어도 선택지와 동작이 갈린다.
- 줄이 좁아지면 줄바꿈한다. 동작 묶음은 줄이 바뀌어도 오른쪽 끝에 남는다.

```html
<div class="cherrie-filter-bar" role="group" aria-label="할 일 도구">
  <div class="cherrie-tag-group cherrie-filter-bar__group" role="group" aria-label="상태">
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="true">전체 <span class="cherrie-tag__n">83</span></button>
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">막힘 <span class="cherrie-tag__n">29</span></button>
  </div>
  <div class="cherrie-filter-bar__actions">
    <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">내보내기</button>
  </div>
</div>
```

## 하지 말 것

- 주 단추(검정)를 이 줄에 두지 않는다. 화면의 주 동작은 화면 머리(`cherrie-heading-row__actions`)에 둔다.
- 동작 단추를 거르기 칩 바로 옆에 같은 간격으로 붙이지 않는다. 칩 하나처럼 읽힌다.

```html
<div class="cherrie-filter-bar" role="group" aria-label="할 일 도구">
  <div class="cherrie-tag-group cherrie-filter-bar__group" role="group" aria-label="상태">
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="true">전체 <span class="cherrie-tag__n">83</span></button>
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">막힘 <span class="cherrie-tag__n">29</span></button>
  </div>
  <div class="cherrie-filter-bar__actions">
    <button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm">새 할 일</button>
  </div>
</div>
```

## 좁은 폭

바 자신의 폭이 640px보다 좁으면(컨테이너 쿼리 `cherrie-filter-bar`) 거르기 묶음을 「필터 N」 단추 뒤 BottomSheet로 접는다. 390px 휴대폰(본문 358px)에서는 첫 줄에 [검색 칸][필터 N][동작 아이콘]만 남는다. 칩 14개가 네 줄을 차지하던 목록 위 공간이 한 줄(32px)로 줄어든다.

| 요소 | 640px 미만에서 |
| --- | --- |
| `__search` | 남은 폭을 다 쓴다(`flex: 1 1 auto`). 입력 글자는 `type-body`(16px)라 초점이 가도 휴대폰 화면이 확대되지 않는다 |
| `__group[data-narrow="sheet"]` | 숨는다. 「필터 N」 단추를 누르면 시트 본문으로 옮겨 간다 |
| `data-narrow`가 없는 `__group` | 그대로 남아 검색 칸·「필터 N」·동작 뒤에 이어진다. 검색 칸이 있으면 검색 칸이 첫 줄을 채워 둘째 줄로 가고, 없으면 자리가 남는 한 첫 줄에 남는다(상점 상품 목록의 정렬) |
| `__sep` | 숨는다 |
| `__actions` | 첫 줄 끝에 남는다. 글자를 `__action-label`에 담은 단추는 아이콘만 보이는 정사각 단추가 되고, 글자는 화면 낭독용 이름으로 남는다 |
| `__sheet-toggle` | 평소 `display: none`. 접을 묶음이 있으면 스크립트가 검색 칸 뒤에 만든다. 거르기가 하나라도 걸려 있으면 `aria-pressed="true"`, 없으면 `"false"`다 |

「필터 N」 시트는 이렇게 움직인다(`data-cherrie="filter-bar"`, `src/js/filter-bar.js`).

1. 단추를 누르면 `data-narrow="sheet"` 묶음 노드를 시트 본문으로 옮기고 `Cherrie.bottomSheet.open`을 부른다. 시트는 `data-sheet`에 적은 id의 `cherrie-bottom-sheet`다. 없으면 스크립트가 `cherrie-bottom-sheet--adaptive`로 만들어 `body`에 붙인다.
2. 시트 본문에서 묶음은 세로로 쌓이고, `__label`(없으면 묶음의 `aria-label`)이 칩 위 제목 줄이 된다.
3. 바닥의 「초기화」(`data-filter-reset`)는 칩을 눌러서 기본값으로 되돌린다. 기본 칩은 `data-default`를 단 칩이고, 선택 상자는 처음 고른 값, 체크 칸은 처음 상태, 슬라이더는 `value` 속성 값이 기본값이다. 슬라이더를 되돌리면 `input`과 `change`가 차례로 난다. `MultiSelect`는 모두 지우고 `cherrie-multi-select:change`가 난다.
4. 「결과 보기」나 닫기로 시트가 닫히면 묶음을 원래 자리로 되돌린다.

- N은 기본값과 다른 거르기 수다: `aria-pressed="true"`이면서 `data-default`가 아닌 칩, 처음 값과 다른 `select`, 처음과 달리 체크된 체크 칸·라디오, `value` 속성과 지금 값이 다른 슬라이더(`input[type="range"]`), 하나라도 고른 `MultiSelect`. 0이면 「필터」로만 적는다. 주소 질의로 거르기를 되살리는 화면은 거르지 않는 값을 속성(`value`·`checked`·`selected`)으로 그리고, 지금 값은 속성 대신 속성값(property)으로 넣는다. 그래야 N이 되살린 거르기도 센다.
- 노드를 옮기므로 묶음 안 요소에 직접 붙인 이벤트와 상태가 남는다. 바 바깥 조상에 위임한 클릭 처리는 시트 안에서 받지 못한다. 칩 처리는 묶음이나 칩에 붙인다.
- 바가 다시 640px 이상이 되어도 열린 시트는 닫힐 때까지 묶음을 품는다. 닫히면 제자리로 돌아간다.
- 헤드리스 판(바닐라 `data-cherrie="filter-bar"`, React·Vue `<FilterBar>`)도 같게 움직인다. 「초기화」는 두 박자다. 첫 박자에 눌린 칩을 기억해 두고 기본 칩을 누르고, 조작부를 처음 값으로 되돌리고, `MultiSelect`를 지운다(꺼지거나 읽기 전용인 상자도 지우고 초점은 옮기지 않는다). 둘째 박자는 기억한 칩 가운데 칩 처리가 그린 뒤에도 눌린 것만 누른다. 그 사이 사용자가 누른 칩은 그대로 둔다. 체크 칸·라디오는 click 으로 되돌려 `click`·`input`·`change`가 난다(옛 스크립트는 `change`만). 접을 묶음은 누를 때마다 다시 찾으므로 붙은 뒤 더한 묶음도 접힌다. 「필터 N」 단추와 만든 시트에는 `data-cherrie-part`가 붙는다. 시트의 여닫기·끌기·높이 단계는 바닥 시트 부품이 맡고, 「필터」 단추는 묶음을 옮긴 뒤에 시트를 연다.
- `data-sheet`로 시트를 직접 두면 본문에 `data-cherrie-part="body"`를 단다. 헤드리스 판은 클래스로 찾지 않으므로 이 표지가 없으면 「필터」를 눌러도 시트를 열지 않고 개발자 도구에 알린다. 헤드리스 판은 시트에 `data-filter-bar-sheet`를 달고, 시트 모양 CSS 는 클래스와 이 표지 둘 다에 걸린다. 「초기화」는 `data-filter-reset` 단추다. 「필터」 단추를 직접 두면 `data-cherrie-part="toggle"`을 단다. 시트가 열린 채 바가 문서에서 빠지면 시트도 닫힌다.
- React·Vue에서 만든 시트는 문서 body 로 포털한다. `FilterBar.Group`은 자리를 차지하지 않는 그릇(`data-cherrie-holder`)에 그려지고, 시트로 옮길 때는 그 그릇이 옮겨 간다. 그래서 시트가 열린 채 앱이 묶음을 넣고 빼도 되고, 옮겨 간 묶음 안 칸 값과 `onClick`이 그대로다. Vue 에서 묶음을 조건부로 그리면 `key`를 준다. 제어 조작부(`value`·`checked` + `onChange`)도 세고, 「초기화」는 `onChange`를 칸마다 한 번 불러 앱 상태까지 되돌린다. 기준은 붙을 때 본 값이다.
- 서버 그리기(SSR)에서는 묶음을 제자리에 그렸다가 수화가 끝나면 그릇으로 옮겨 다시 그린다. 그래서 수화가 끝나기 전에 사용자가 묶음 안 비제어 칸에 친 값이나 바꾼 체크 칸은 사라진다(제어 칸도 수화 전 입력은 앱 상태에 닿지 않아 같다). 수화 뒤 입력은 남는다.
- 390px 캡처에서 볼 것: 첫 줄 높이가 44px 하나인가, 동작 단추가 정사각인가, 「필터 2」처럼 수가 맞는가, 시트를 닫은 뒤 칩이 원래 순서로 돌아왔는가.

## 접근성

이 부품 CSS가 읽는 색 토큰끼리의 쌍 10개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-3` / `bg`(밝음 5.75:1 · 어두움 7.83:1, 기준 4.5:1)이다.

## 주의 띠

```html
<div class="cherrie-attention" role="status">
  <span class="cherrie-attention__count">분류 대기 <b>7</b></span>
  <p class="cherrie-attention__text">과제가 정해지지 않은 할 일이 있다. 영역 담당이 과제를 고른다.</p>
  <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">분류 대기만 보기</button>
</div>
```

- 목록 위, FilterBar 아래에 둔다. 위아래 선으로 목록과 가른다. 건수가 0이면 그리지 않는다.
- 칩을 누르면 그것만 보이고 글자가 「분류 대기만 보는 중」으로 바뀐다.

## 칩이 많은 묶음

칩이 한 줄에 들지 않을 만큼 많으면(주문 상태 14개) 묶음 안에 `OverflowList`를 넣는다. 넓은 폭에서는 검색 칸 옆 남은 폭에 드는 칩만 보이고, 나머지는 +N 단추 뒤 펼친 상자에 접힌다. 칩이 두 줄로 늘어 목록이 아래로 밀리지 않는다.

```html
<div class="cherrie-tag-group cherrie-filter-bar__group" role="group" aria-label="상태" data-narrow="sheet">
  <div class="cherrie-overflow" data-cherrie="overflow-list">
    <div class="cherrie-overflow__track">
      <span class="cherrie-overflow__item"><button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">입금 대기</button></span>
      …
      <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm cherrie-overflow__more" hidden>더 보기</button>
    </div>
    <div class="cherrie-popover cherrie-overflow__panel" popover><div class="cherrie-overflow__panel-list"></div></div>
  </div>
</div>
```

- 자주 쓰는 묶음(전체·처리 필요·진행 중처럼 칩 여럿을 한 번에 고르는 것)은 칩 줄 밖의 `SegmentedControl`이나 탭에 둔다. 접히는 것은 개별 칩뿐이어야 자주 쓰는 거르기가 +N 뒤에 숨지 않는다.
- 바가 `OverflowList`를 담은 묶음의 기본 폭을 160px로 잡는다. 칩 전체 폭을 기본 폭으로 두면 묶음이 통째로 다음 줄로 내려간다.
- 고른 칩이 +N 뒤에 있으면 +N이 고른 칩과 같은 모양(`accent-soft` 바탕, `accent` 테두리)이 된다. 줄만 봐도 거르기가 걸려 있다는 것을 안다.
- 칩 처리는 묶음에 위임한다. 펼친 상자도 묶음 안에 있어 상자 안 칩의 클릭이 묶음까지 올라온다.
- 칩을 갈아 끼우면 `Cherrie.overflowList.refresh(루트)`를 부른다.
- 640px 미만의 「필터 N」 시트 안에서는 바가 `OverflowList`를 풀어 칩을 모두 줄바꿈해 펼치고 +N을 숨긴다(CSS `display: contents`).

## 관련

- 관련 부품(README 글에 나온 차례): [Toolbar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toolbar.md), [MultiSelect](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/MultiSelect.md), [Menu](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Menu.md), [OverflowList](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/OverflowList.md), [SegmentedControl](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SegmentedControl.md), [BottomSheet](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/BottomSheet.md)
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
