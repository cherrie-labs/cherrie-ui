# ActionBar

Cherrie 컴포넌트(분류: 동작). 화면의 주 동작 단추 1~2개를 담는 줄이다. 768px 이상에서는 오른쪽 정렬한 단추 줄이고, 768px 미만에서는 화면 바닥에 붙는다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=ActionBar>
- 원천: <https://yjun1806.github.io/armatura/components/ActionBar/README.md>, <https://yjun1806.github.io/armatura/components/ActionBar/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add ActionBar
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 36개(토큰 포함)와 스크립트 20개 · 아이콘 10개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 37.8KB · JS 약 54.6KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/action-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/app-shell.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/metadata-list.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/sidebar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/funnel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/03-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/app-shell.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/drawer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/multi-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/select.min.js"></script>
```

이 묶음에 든 아이콘: `arrow-down`, `arrow-left`, `caret-down`, `check`, `copy`, `funnel`, `plus`, `trash`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `action-bar.css`, `alert.css`, `app-shell.css`, `avatar.css`, `bottom-sheet.css`, `button.css`, `chart.css`, `chat.css`, `code-block.css`, `context-menu.css`, `diagram.css`, `dialog.css`, `drawer.css`, `field.css`, `filter-bar.css`, `icon.css`, `listbox.css`, `menu.css`, `mermaid.css`, `metadata-list.css`, `mobile-nav.css`, `multi-select.css`, `prose.css`, `segmented.css`, `select.css`, `sidebar.css`, `skeleton.css`, `spinner.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `03-listbox.js`, `app-shell.js`, `bottom-sheet.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `filter-bar.js`, `mermaid-actions.js`, `mermaid.js`, `multi-select.js`, `select.js`. 아이콘: `arrow-down`, `arrow-left`, `caret-down`, `check`, `copy`, `funnel`, `plus`, `trash`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 상품 상세의 「장바구니」·「바로 구매」, 편집 화면의 「취소」·「저장」처럼 그 화면에서 끝내야 할 동작이 1~2개일 때 쓴다.
- 동작이 셋 이상이면 주 동작 하나만 이 줄에 두고 나머지는 `Menu`로 보낸다.

### 쓰지 않을 때

- 대화 상자 안의 단추 줄은 `Dialog`의 바닥(`cherrie-dialog__foot`)이다. 이 부품을 쓰지 않는다.

## 마크업

```html
<div class="cherrie-action-bar" data-sticky-bottom>
  <button type="button" class="cherrie-btn cherrie-btn--secondary">장바구니</button>
  <button type="button" class="cherrie-btn cherrie-btn--primary">바로 구매</button>
</div>
```

- 주 동작(`cherrie-btn--primary`)을 오른쪽 끝, 즉 마지막에 둔다.
- `data-sticky-bottom`을 달면 알림(`Toast`)이 이 줄 위로 뜬다. 줄 높이는 위 선 1px을 빼면 72px(`control-lg` + 위아래 12px)이고, 알림이 비키는 기본 높이(72px)와 같다.
- 스크립트는 없다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. `aria-*`·`role` 같은 속성은 위 「마크업」과 같게 주고, 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

```jsx
import { ActionBar } from "cherrie/react";

<ActionBar>…</ActionBar>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<ActionBar>` | `div` | `cherrie-action-bar` | 없음 | 화면 아래에 붙이려면 data-sticky-bottom |

행동이 없는 부품이라 공급자가 없다. 부위는 모두 그 태그의 네이티브 prop을 받고, `as`로 태그를 바꾼다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://yjun1806.github.io/armatura/components/ActionBar/preview.html?example=<이름>`을 연다.

### 768px 이상

제자리에 놓인 단추 줄, 오른쪽 정렬, 보통 높이

```html
<p>변경한 내용을 저장하면 팀원에게 바로 보입니다.</p>
<div class="cherrie-action-bar">
  <button type="button" class="cherrie-btn cherrie-btn--secondary">취소</button>
  <button type="button" class="cherrie-btn cherrie-btn--primary">저장</button>
</div>
```

### 390px 휴대폰(앱 틀 안)

본문을 스크롤해도 단추 줄이 바닥에 붙어 있다. 단추는 폭을 나눠 가지고 48px 높이다

```html
<div class="cherrie-app-shell" data-cherrie="app-shell">
  <div class="cherrie-app-shell__grid">
    <header class="cherrie-app-shell__top">
      <h1 class="cherrie-app-shell__title">상품 상세</h1>
    </header>
    <main class="cherrie-app-shell__main" tabindex="-1">
      <dl class="cherrie-metadata cherrie-metadata--horizontal">
        <div class="cherrie-metadata__item">
          <dt>상품</dt>
          <dd>린넨 셔츠</dd>
        </div>
        <div class="cherrie-metadata__item">
          <dt>색상</dt>
          <dd>오트밀</dd>
        </div>
        <div class="cherrie-metadata__item">
          <dt>크기</dt>
          <dd>M</dd>
        </div>
        <div class="cherrie-metadata__item">
          <dt>수량</dt>
          <dd>1</dd>
        </div>
        <div class="cherrie-metadata__item">
          <dt>배송</dt>
          <dd>내일 도착</dd>
        </div>
        <div class="cherrie-metadata__item">
          <dt>적립</dt>
          <dd>390원</dd>
        </div>
        <div class="cherrie-metadata__item">
          <dt>교환</dt>
          <dd>7일 안</dd>
        </div>
        <div class="cherrie-metadata__item">
          <dt>반품</dt>
          <dd>무료</dd>
        </div>
        <div class="cherrie-metadata__item">
          <dt>가격</dt>
          <dd>39,000원</dd>
        </div>
      </dl>
      <div class="cherrie-action-bar" data-sticky-bottom>
        <button type="button" class="cherrie-btn cherrie-btn--secondary">장바구니</button>
        <button type="button" class="cherrie-btn cherrie-btn--primary">바로 구매</button>
      </div>
    </main>
  </div>
</div>
```

## 소비자가 주는 것

- 단추 1~2개와 그 동작.
- sticky는 부모 상자 안에서만 붙는다. 화면 전체에서 바닥에 붙어 있게 하려면 이 줄을 본문(스크롤 상자)의 바로 아래 자식, 또는 본문 끝까지 이어지는 상자의 마지막 자식으로 둔다.

## 해야 할 것

- 단추 글자는 동작 그대로 짧게 쓴다(「저장」, 「바로 구매」).
- 휴대폰에서 줄이 마지막 내용을 가리지 않는지 본다. sticky는 문서 흐름 안에 자리를 차지하므로 따로 아래 여백을 줄 필요는 없다.

```html
<div class="cherrie-action-bar">
  <button type="button" class="cherrie-btn cherrie-btn--secondary">장바구니</button>
  <button type="button" class="cherrie-btn cherrie-btn--primary">바로 구매</button>
</div>
```

## 하지 말 것

- 단추를 셋 넘게 두지 않는다. 390px에서 셋이면 한 단추가 100px 안팎이라 글자가 잘린다.
- 이 줄을 `position: fixed`로 덮어쓰지 않는다. fixed로 바꾸면 본문 끝이 줄 뒤에 가려 별도 여백을 계산해야 한다.

```html
<div class="cherrie-action-bar">
  <button type="button" class="cherrie-btn cherrie-btn--secondary">공유</button>
  <button type="button" class="cherrie-btn cherrie-btn--secondary">찜하기</button>
  <button type="button" class="cherrie-btn cherrie-btn--secondary">장바구니</button>
  <button type="button" class="cherrie-btn cherrie-btn--primary">바로 구매</button>
</div>
```

## 좁은 폭

- 768px 이상: 제자리(`static`)에 놓인다. 단추는 크기 변형이 없으면 밀도 역할 `control-h`(`compact` 32, `regular`·`spacious` 40) 높이이고 오른쪽 끝에 모인다. 앱 틀 본문(`cherrie-app-shell__main`)의 마지막 자식이면 위 내용과 24px 띄운다.
- 767px 이하(390px 휴대폰 포함): `position: sticky; bottom: 0`으로 스크롤 상자 바닥에 붙는다. 바탕은 `surface`, 위 선은 1px `border`, 여백은 위아래 12px다. 좌우 여백은 아래 두 경우처럼 음수 여백으로 가장자리까지 나간 줄에만 `--cherrie-page-gutter`(16px)이고, 상자·폼 안에 놓인 줄은 0이다. 그래서 단추의 바깥 끝이 위 글자·선과 같은 시작선·끝선에 선다. 단추는 폭을 똑같이 나눠 가지고 높이는 `control-lg`(48px), 글자는 `title` 크기다.
- 아이폰의 홈 막대 영역은 `env(safe-area-inset-bottom)`만큼 아래 여백을 더 둔다. 이 값을 쓰려면 페이지의 `<meta name="viewport">`에 `viewport-fit=cover`가 있어야 한다.
- 좁은 폭 판단은 두 가지다. 페이지에 바로 놓이면 화면 폭(`@media (max-width: 767.98px)`)을 본다. 앱 틀 본문 안이면 앱 틀 상자 폭(`@container cherrie-app-shell (max-width: 767px)`)도 본다. 그래서 넓은 화면 안의 좁은 앱 틀에서도 같은 모양이 된다.
- 앱 틀 안에서는 본문(`__main`)이 스크롤 상자라 본문 바닥에 붙는다. 본문의 바로 아래 자식이면 본문 여백(좌우 `--cherrie-page-gutter`, 아래 `--cherrie-page-pad-bottom`. 767px 이하에서 `compact`·`regular` 32px, `spacious` 48px)만큼 음수 여백을 써서 가장자리까지 닿는다.
- 쪽 틀(`cherrie-page`, `Page`)의 마지막 자식이면 쪽의 아래 여백(`--cherrie-page-pad-bottom`)과 좌우 여백(`--cherrie-page-gutter`)만큼 음수 여백을 쓴다. 막대가 화면 가장자리까지 닿고, 끝까지 내렸을 때 바닥(다음 구역의 윗선)에 붙는다. 쪽 틀이 여백을 스스로 알므로 제품이 값을 알려 줄 일이 없다. 앱 틀 본문 안의 쪽 틀(아래 여백 없음)에서는 이 규칙이 걸리지 않고, 앱 틀 본문의 여백만큼 낸다(위 항목과 같은 값, 위 간격은 쪽 틀의 `gap`).
- 쪽 틀을 쓰지 않는 옛 마크업: 앱 틀 밖에서 `main`의 마지막 자식이면 `main`의 아래 여백만큼 음수 여백을 쓴다. `main`은 자기 아래 여백을 `--cherrie-page-bottom`으로 알려 준다(예: `.app-main { --cherrie-page-bottom: var(--cherrie-space-64); padding-bottom: var(--cherrie-page-bottom); }`). 값을 주지 않으면 0이다. 쪽 틀로 옮기면 `main`에 선언하던 `--cherrie-page-bottom`·`--cherrie-page-gutter`를 지운다.
- 같은 자리에서 막대는 위로 1px 겹친다. 바로 위가 아랫선 있는 목록·아코디언이면 막대 윗선과 한 줄로 겹쳐 두 줄로 보이지 않는다.
- `MobileNav`의 `--fixed` 탭 막대가 같은 화면에 있으면 탭 막대 위에 선다. 바닥에서 `bar`(56px) + 1px 선 + 안전 영역만큼 띄우고, 안전 영역 여백은 탭 막대가 비우므로 이 줄에서는 빼서 아래 여백이 12px이 된다.

## 접근성

## 행동

- 없다. 단추의 동작은 제품이 붙인다. 단추에 `aria-busy="true"`를 달면 처리 중에 다시 눌리지 않는다(`Button`의 규칙).

## 관련

- 관련 부품(README 글에 나온 차례): [Menu](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Menu.md), [Dialog](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Dialog.md), [Toast](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toast.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [MobileNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/MobileNav.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md)
- 기초 규칙(이 부품이 읽는 토큰의 쪽): [간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md), [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md), [색](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/color.md), [접근성](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/accessibility.md)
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
