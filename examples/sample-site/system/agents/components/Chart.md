# Chart

Cherrie 컴포넌트(분류: 데이터). 막대·선·스파크라인 차트. 라이브러리 없이 인라인 SVG로 그리고, 색은 `data-1`~`data-8` 토큰이라 테마가 바뀌어도 다시 그리지 않는다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=Chart>
- 원천: <https://yjun1806.github.io/armatura/components/Chart/README.md>, <https://yjun1806.github.io/armatura/components/Chart/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add Chart
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 34개(토큰 포함)와 스크립트 19개 · 아이콘 11개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 36.0KB · JS 약 54.1KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/card.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/stat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-up.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/funnel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/03-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/drawer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/multi-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/select.min.js"></script>
```

이 묶음에 든 아이콘: `arrow-down`, `arrow-left`, `arrow-up`, `caret-down`, `check`, `copy`, `funnel`, `plus`, `trash`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `avatar.css`, `bottom-sheet.css`, `button.css`, `card.css`, `chart.css`, `chat.css`, `code-block.css`, `context-menu.css`, `diagram.css`, `dialog.css`, `drawer.css`, `field.css`, `filter-bar.css`, `icon.css`, `listbox.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `multi-select.css`, `prose.css`, `segmented.css`, `select.css`, `skeleton.css`, `spinner.css`, `stat.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `03-listbox.js`, `bottom-sheet.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `filter-bar.js`, `mermaid-actions.js`, `mermaid.js`, `multi-select.js`, `select.js`. 아이콘: `arrow-down`, `arrow-left`, `arrow-up`, `caret-down`, `check`, `copy`, `funnel`, `plus`, `trash`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

데이터가 하는 일로 형태를 먼저 고른다. 색은 그다음이다.

| 읽는 사람이 하려는 일 | 형태 | 이렇게 쓴다 |
| --- | --- | --- |
| 지금 값 하나(와 추이) | `Stat` 타일 + 스파크라인 | 한 칸짜리 막대 차트를 만들지 않는다. 숫자가 곧 그림이다 |
| 항목끼리 크기 비교 | 막대(항목 이름이 길면 가로) | 항목마다 다른 색을 주지 않는다. 한 계열이면 `data-1` 하나다 |
| 시간에 따른 변화 | 선(`area: true`면 면 채움) | 계열이 둘 이상이면 범례가 항상 붙는다 |
| 여러 계열을 구분해서 비교 | 묶음 막대, 여러 줄 선 | 4개 이하면 직접 라벨, 5~6개는 범례, 8개가 상한이다 |
| 부분과 전체 | 누적 막대(`stacked`), 비율은 `type: "share"` | 항목이 많거나 이름이 길면 가로로 눕힌다 |
| 아홉 개 넘게 의미가 있는 분류 | 표 | 색을 더 만들지 않는다. 꼬리는 「기타」로 묶는다 |

- 한 계열이 이야기의 중심이면 그 계열만 색을 주고 나머지는 `other`(회색)로 둔다.
- 차트는 읽는 사람이 값을 비교하라고 있다. 값이 열 개 안팎이고 정확한 수가 중요하면 차트 옆에 표 보기를 켜 둔 채로 쓴다.

### 쓰지 않을 때

- 파이·도넛, 이중 축, 3D는 만들지 않는다. 두 값의 크기가 다르면 차트 둘로 나누거나 같은 시작점(=100)으로 맞춰 한 축에 그린다.

## 마크업

선언형이다. 요소에 `data-cherrie="chart"`를 달고 안에 JSON을 넣는다.

```html
<div data-cherrie="chart">
  <script type="application/json" data-chart-spec>
    {"type":"bar","title":"월별 매출","subtitle":"단위: 원","locale":"ko-KR",
     "x":{"key":"month","type":"time","format":"month"},
     "series":[{"key":"sub","label":"구독"},{"key":"ads","label":"광고"}],
     "y":{"format":"currency"},
     "data":[{"month":"2026-01","sub":182000000,"ads":96000000}, …]}
  </script>
</div>
```

스크립트에서는 `Cherrie.chart.render(el, spec)`다. 다시 그리려면 `Cherrie.chart.update(el, { texture: true })`처럼 바꿀 것만 준다. 둘 다 `{ update, destroy }`를 돌려준다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://yjun1806.github.io/armatura/components/Chart/preview.html?example=<이름>`을 연다.

### 질감과 범례

범례를 누르면 계열이 꺼지고, Shift+누름은 그 계열만 남긴다. 차트 위에서 좌우 방향키로 값을 읽는다. Cherrie.chart.update(차트, { texture: true })는 45°·135° 빗금으로도 계열을 가른다

```html
<button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" id="texture-toggle" aria-pressed="false">질감 켜기</button>
<div class="cherrie-card">
  <div data-cherrie="chart" id="texture-chart">
    <script type="application/json" data-chart-spec>
      {"type":"bar","title":"분기별 매출","subtitle":"단위: 원","locale":"ko-KR",
       "x":{"key":"q","type":"category"},
       "series":[{"key":"sub","label":"구독"},{"key":"ads","label":"광고"},{"key":"fee","label":"수수료"}],
       "y":{"format":"currency"},
       "data":[
        {"q":"1분기","sub":563000000,"ads":296000000,"fee":185000000},
        {"q":"2분기","sub":706000000,"ads":358000000,"fee":221000000},
        {"q":"3분기","sub":801000000,"ads":387000000,"fee":265000000},
        {"q":"4분기","sub":956000000,"ads":480000000,"fee":313000000}]}
    </script>
  </div>
</div>
<script>
  (() => {
    /* 단추가 질감을 켜고 끈다. Cherrie.chart.update 는 바꿀 값만 받아 다시 그린다 */
    const toggle = document.getElementById("texture-toggle");
    toggle.addEventListener("click", () => {
      const on = toggle.getAttribute("aria-pressed") !== "true";
      toggle.setAttribute("aria-pressed", String(on));
      toggle.textContent = on ? "질감 끄기" : "질감 켜기";
      Cherrie.chart.update(document.getElementById("texture-chart"), { texture: on });
    });
  })();
</script>
```

### 누적 막대

다섯 계열 + 「기타」(회색)

```html
<div class="cherrie-card">
  <div data-cherrie="chart">
    <script type="application/json" data-chart-spec>
      {"type":"bar","stacked":true,"title":"채널별 방문 수","subtitle":"월 합계","locale":"ko-KR",
       "x":{"key":"m","type":"time","format":"month"},
       "series":[{"key":"search","label":"검색"},{"key":"direct","label":"직접 유입"},{"key":"social","label":"소셜"},
                 {"key":"mail","label":"메일"},{"key":"ref","label":"추천 링크"},{"key":"etc","label":"기타","other":true}],
       "y":{"format":"number","unit":"회"},
       "data":[
        {"m":"2026-05","search":412000,"direct":238000,"social":96000,"mail":58000,"ref":41000,"etc":22000},
        {"m":"2026-06","search":436000,"direct":251000,"social":112000,"mail":61000,"ref":46000,"etc":25000},
        {"m":"2026-07","search":451000,"direct":262000,"social":131000,"mail":64000,"ref":52000,"etc":27000},
        {"m":"2026-08","search":447000,"direct":270000,"social":148000,"mail":70000,"ref":57000,"etc":31000},
        {"m":"2026-09","search":472000,"direct":284000,"social":163000,"mail":73000,"ref":61000,"etc":34000},
        {"m":"2026-10","search":495000,"direct":301000,"social":177000,"mail":79000,"ref":66000,"etc":36000}]}
    </script>
  </div>
</div>
```

### 묶음 막대

세 계열 · 한국어 줄임(만·억)

```html
<div class="cherrie-card">
  <div data-cherrie="chart">
    <script type="application/json" data-chart-spec>
      {"type":"bar","title":"월별 매출","subtitle":"단위: 원","locale":"ko-KR",
       "x":{"key":"month","type":"time","format":"month"},
       "series":[{"key":"sub","label":"구독"},{"key":"ads","label":"광고"},{"key":"fee","label":"수수료"}],
       "y":{"format":"currency"},
       "data":[
        {"month":"2026-01","sub":182000000,"ads":96000000,"fee":58000000},
        {"month":"2026-02","sub":176000000,"ads":88000000,"fee":61000000},
        {"month":"2026-03","sub":205000000,"ads":112000000,"fee":66000000},
        {"month":"2026-04","sub":221000000,"ads":104000000,"fee":72000000},
        {"month":"2026-05","sub":236000000,"ads":121000000,"fee":70000000},
        {"month":"2026-06","sub":249000000,"ads":133000000,"fee":79000000},
        {"month":"2026-07","sub":262000000,"ads":127000000,"fee":84000000},
        {"month":"2026-08","sub":258000000,"ads":119000000,"fee":88000000},
        {"month":"2026-09","sub":281000000,"ads":141000000,"fee":93000000},
        {"month":"2026-10","sub":297000000,"ads":150000000,"fee":97000000},
        {"month":"2026-11","sub":318000000,"ads":158000000,"fee":104000000},
        {"month":"2026-12","sub":341000000,"ads":172000000,"fee":112000000}]}
    </script>
  </div>
</div>
```

### 지금과 비교

지금 계열(key)과 비교 계열(회색) · 끝나지 않은 구간은 점선(partialFrom)

```html
<div class="cherrie-card">
  <div data-cherrie="chart">
    <script type="application/json" data-chart-spec>
      {"type":"line","title":"주별 매출","subtitle":"단위: 원","locale":"ko-KR","partialFrom":"12월 1주",
       "x":{"key":"w","type":"category"},
       "series":[{"key":"now","label":"올해","role":"current"},{"key":"prev","label":"작년","role":"comparison"}],
       "y":{"format":"currency"},
       "data":[
        {"w":"10월 1주","now":41200000,"prev":38100000},{"w":"10월 2주","now":43800000,"prev":39400000},
        {"w":"10월 3주","now":42100000,"prev":40200000},{"w":"10월 4주","now":46900000,"prev":41800000},
        {"w":"11월 1주","now":48300000,"prev":43100000},{"w":"11월 2주","now":51700000,"prev":44900000},
        {"w":"11월 3주","now":50200000,"prev":46300000},{"w":"11월 4주","now":55800000,"prev":47800000},
        {"w":"12월 1주","now":31400000,"prev":49200000}]}
    </script>
  </div>
</div>
```

### 한 계열 막대

이번 달만 집계 중(행의 partial: true)이라 옅고, highlight 로 그 막대 하나만 key

```html
<div class="cherrie-card">
  <div data-cherrie="chart">
    <script type="application/json" data-chart-spec>
      {"type":"bar","height":200,"title":"월별 주문 수","subtitle":"단위: 건","locale":"ko-KR",
       "x":{"key":"m","type":"time","format":"month"},
       "series":[{"key":"n","label":"주문 수"}],"highlight":"2026-12",
       "y":{"format":"number","unit":"건"},
       "data":[{"m":"2026-07","n":1820},{"m":"2026-08","n":1960},{"m":"2026-09","n":2140},
               {"m":"2026-10","n":2310},{"m":"2026-11","n":2480},{"m":"2026-12","n":640,"partial":true}]}
    </script>
  </div>
</div>
```

### 상태 글자

막대 색은 그대로 두고 값 라벨 뒤에 「 · 예산 넘음」을 상태 글자색으로 붙인다. 이번 달은 집계 중(partial)이라 옅다

```html
<div class="cherrie-card">
  <div data-cherrie="chart">
    <script type="application/json" data-chart-spec>{"type":"bar","horizontal":true,"height":200,"title":"분류별 지출","subtitle":"단위: 원","locale":"ko-KR","x":{"key":"cat","type":"category"},"series":[{"key":"amount","label":"지출"}],"y":{"format":"number","unit":"원"},"data":[{"cat":"식비","amount":212000},{"cat":"의료","amount":238000,"note":"예산 넘음","tone":"danger"},{"cat":"교통","amount":96000},{"cat":"선물","amount":50000,"note":"예산 넘음","tone":"danger","partial":true}]}</script>
  </div>
</div>
```

### 선

두 계열 · 30일 · 영어 줄임(K) · 끝 라벨은 자리가 있을 때만

```html
<div class="cherrie-card">
  <div id="dau-chart"></div>
</div>
<script>
  (() => {
    /* 30일 활성 사용자 — 영어 화면. 값은 날짜에서 정해지는 식으로 만든다(주말은 0.82배) */
    const rows = [];
    for (let i = 0; i < 30; i++) {
      const d = new Date(2026, 8, 17 + i);
      const wk = d.getDay() === 0 || d.getDay() === 6 ? 0.82 : 1;
      const web = Math.round((7200 + i * 95 + Math.sin(i * 0.9) * 420) * wk);
      const app = Math.round((3900 + i * 120 + Math.cos(i * 0.7) * 300) * wk);
      rows.push({ day: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`, web, app });
    }
    Cherrie.chart.render(document.getElementById("dau-chart"), {
      type: "line", title: "Daily active users", subtitle: "Last 30 days", locale: "en-US",
      x: { key: "day", type: "time" },
      series: [{ key: "web", label: "Web" }, { key: "app", label: "App" }],
      y: { format: "number" }, data: rows
    });
  })();
</script>
```

### 가로 막대 순위

한 계열(범례 없음, 제목이 이름) · 값은 끝에

```html
<div class="cherrie-card">
  <div data-cherrie="chart">
    <script type="application/json" data-chart-spec>
      {"type":"bar","horizontal":true,"title":"지역별 주문 수","subtitle":"2026년 3분기","locale":"ko-KR",
       "x":{"key":"region","type":"category","label":"지역"},
       "series":[{"key":"orders","label":"주문 수"}],
       "y":{"format":"number","unit":"건"},
       "data":[
        {"region":"서울특별시 강남구","orders":48210},{"region":"경기도 성남시 분당구","orders":36450},
        {"region":"부산광역시","orders":29800},{"region":"인천광역시","orders":24170},
        {"region":"대구광역시","orders":18930},{"region":"대전광역시","orders":15240},
        {"region":"광주광역시","orders":11760},{"region":"제주특별자치도","orders":6320}]}
    </script>
  </div>
</div>
```

### 스파크라인

Stat 타일 안 (축 없이 선 하나, 마지막 점)

```html
<div class="cherrie-stat-group">
  <div class="cherrie-stat">
    <div class="cherrie-stat__label">방문자</div>
    <div class="cherrie-stat__value"><span class="cherrie-stat__number">12.8</span><span class="cherrie-stat__unit">만 명</span></div>
    <div class="cherrie-stat__delta cherrie-stat__delta--success"><i class="cherrie-icon" data-icon="arrow-up"></i><span>12.4%</span><span class="cherrie-stat__vs">지난주보다</span></div>
    <div class="cherrie-stat__spark" data-cherrie="chart">
      <script type="application/json" data-chart-spec>
        {"type":"sparkline","title":"방문자 추이(최근 12주)","locale":"ko-KR","x":{"key":"w","type":"category"},"series":[{"key":"v","label":"방문자"}],
         "y":{"format":"number","unit":"명"},
         "data":[{"w":"1주 전","v":98000},{"w":"2주 전","v":101000},{"w":"3주 전","v":99500},{"w":"4주 전","v":104000},{"w":"5주 전","v":108000},{"w":"6주 전","v":106500},{"w":"7주 전","v":113000},{"w":"8주 전","v":116000},{"w":"9주 전","v":112500},{"w":"10주 전","v":121000},{"w":"11주 전","v":124000},{"w":"이번 주","v":128000}]}
      </script>
    </div>
  </div>
  <div class="cherrie-stat">
    <div class="cherrie-stat__label">결제 금액</div>
    <div class="cherrie-stat__value"><span class="cherrie-stat__number">3.9</span><span class="cherrie-stat__unit">억 원</span></div>
    <div class="cherrie-stat__delta cherrie-stat__delta--danger"><i class="cherrie-icon" data-icon="arrow-down"></i><span>3.1%</span><span class="cherrie-stat__vs">지난주보다</span></div>
    <div class="cherrie-stat__spark" data-cherrie="chart">
      <script type="application/json" data-chart-spec>
        {"type":"sparkline","title":"결제 금액 추이(최근 12주)","locale":"ko-KR","x":{"key":"w","type":"category"},"series":[{"key":"v","label":"결제 금액"}],
         "y":{"format":"currency"},
         "data":[{"w":"1주 전","v":352000000},{"w":"2주 전","v":361000000},{"w":"3주 전","v":374000000},{"w":"4주 전","v":369000000},{"w":"5주 전","v":381000000},{"w":"6주 전","v":397000000},{"w":"7주 전","v":405000000},{"w":"8주 전","v":412000000},{"w":"9주 전","v":408000000},{"w":"10주 전","v":403000000},{"w":"11주 전","v":402000000},{"w":"이번 주","v":392000000}]}
      </script>
    </div>
  </div>
  <div class="cherrie-stat">
    <div class="cherrie-stat__label">ACTIVE USERS</div>
    <div class="cherrie-stat__value"><span class="cherrie-stat__number">12.3K</span></div>
    <div class="cherrie-stat__delta cherrie-stat__delta--success"><i class="cherrie-icon" data-icon="arrow-up"></i><span>4.2%</span><span class="cherrie-stat__vs">vs last week</span></div>
    <div class="cherrie-stat__spark" data-cherrie="chart">
      <script type="application/json" data-chart-spec>
        {"type":"sparkline","title":"Active users, last 12 days","locale":"en-US","x":{"key":"d","type":"time"},"series":[{"key":"v","label":"Active users"}],
         "y":{"format":"number"},
         "data":[{"d":"2026-10-05","v":10400},{"d":"2026-10-06","v":10900},{"d":"2026-10-07","v":10650},{"d":"2026-10-08","v":11200},{"d":"2026-10-09","v":11050},{"d":"2026-10-10","v":9800},{"d":"2026-10-11","v":9500},{"d":"2026-10-12","v":11600},{"d":"2026-10-13","v":11900},{"d":"2026-10-14","v":12100},{"d":"2026-10-15","v":11800},{"d":"2026-10-16","v":12300}]}
      </script>
    </div>
  </div>
</div>
```

### 누적 비율 막대

부분과 전체 · 가로 · 네 계열

```html
<div class="cherrie-card">
  <div data-cherrie="chart">
    <script type="application/json" data-chart-spec>
      {"type":"share","title":"결제 수단 비중","subtitle":"분기별, 결제 건수 기준","locale":"ko-KR",
       "x":{"key":"q","type":"category","label":"분기"},
       "series":[{"key":"card","label":"신용카드"},{"key":"pay","label":"간편결제"},{"key":"bank","label":"계좌이체"},{"key":"point","label":"포인트"}],
       "data":[
        {"q":"2025 4분기","card":5400,"pay":3100,"bank":1200,"point":300},
        {"q":"2026 1분기","card":5200,"pay":3600,"bank":1100,"point":350},
        {"q":"2026 2분기","card":4900,"pay":4200,"bank":1050,"point":420},
        {"q":"2026 3분기","card":4500,"pay":4800,"bank":980,"point":510}]}
    </script>
  </div>
</div>
```

## 소비자가 주는 것

- 데이터 배열, 계열 이름(「구독」), 단위(`y.unit`·부제의 「단위: 원」), 제목. 줄임·눈금·색은 차트가 정한다.
- 지금 값 하나는 `Stat`이 맡는다. 하나짜리 차트를 만들지 말 것.

## 해야 할 것

- 제목에 무엇을 얼마 동안 센 것인지 쓴다(「월별 매출」). 단위는 부제에 쓴다.
- 계열이 많으면 데이터에서 꼬리를 「기타」(`other: true`)로 합친다.
- 막대 차트는 0에서 시작한다. `y.min`은 선에만 먹는다.

```html
<div data-cherrie="chart">
  <script type="application/json" data-chart-spec>
    {"type":"bar","title":"월별 매출","subtitle":"단위: 만 원","locale":"ko-KR",
     "x":{"key":"month","type":"category"},
     "series":[{"key":"sub","label":"구독"}],
     "data":[{"month":"1월","sub":1820},{"month":"2월","sub":1940},{"month":"3월","sub":2110}]}
  </script>
</div>
```

## 하지 말 것

- 계열 색으로 글자를 쓰지 않는다. 노랑·청록은 글자로 읽히지 않는다.
- 한 계열 막대에 값 크기대로 색을 입히지 않는다. 길이가 이미 크기를 말한다.
- 값을 모든 점 위에 쓰지 않는다. 끝점·최댓값처럼 이야기가 있는 곳만 쓴다.
- 파이·도넛·이중 축·3D를 만들지 않는다.

```html
<p style="color: var(--cherrie-data-3); margin: 0">구독 매출 2,110만 원</p>
```

## 좁은 폭

README에 좁은 폭 절이 없다. 공통 규칙은 [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md)와 [간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)를 따른다. 390px에서 가로 넘침이 없어야 한다.

## 접근성

이 부품 CSS가 읽는 색 토큰끼리의 쌍 29개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `key` / `surface-sunken`(밝음 3.32:1 · 어두움 4.64:1, 기준 3:1)이다.

### 접근성과 움직임

- 색만으로 계열을 구분하지 않는다. 범례가 항상 있고, `texture: true`면 45°·135° 빗금이 더해진다. 인쇄나 색약 사용자를 위한 선택 옵션이며 기본은 꺼짐이다. 가로세로 빗금은 격자처럼 읽혀 쓰지 않는다. 점선은 끝나지 않은 구간에만 쓴다.
- 차트는 `role="figure"`, 영역은 `role="group"`이며 요약 문장이 `aria-describedby`로 이어진다. 요약은 형태·항목 수·범위·가장 큰 값을 말한다.
- 데이터를 읽는 그림이라 처음 그릴 때도 값이 바뀔 때도 움직이지 않는다. 막대의 밝기 변화만 `duration-quick`이다.
- 폭이 바뀌면 `ResizeObserver`가 다시 그린다. 좁아지면 눈금을 줄이고, 라벨은 돌리지 않고 건너뛰거나 `…`로 줄인다. 줄인 라벨의 전체 이름은 막대·점을 누르면 뜨는 값 상자와 차트/표 전환의 표에 있다. `title` 말풍선은 달지 않는다. 390px에서도 가로로 넘치지 않는다.
- 높이를 따로 주면 축 글자 자리까지 포함한 높이다. 안쪽에 세로 스크롤이 생기지 않는다.

## spec

| 키 | 값 | 뜻 |
| --- | --- | --- |
| `type` | `"bar"` · `"line"` · `"sparkline"` · `"share"` | `share`는 `bar` + `stacked: "percent"` + 가로의 줄임말이다 |
| `title` · `subtitle` | 글자 | 제목은 차트의 이름이다. 계열이 하나면 범례 대신 제목이 이름을 말한다 |
| `data` | 객체 배열 | 한 행이 x 한 칸이다. 값이 없으면 `null`(선은 끊긴다) |
| `x` | `{ key, type, format, label }` | `type`은 `"time"`(날짜 문자열 `2026-01`·`2026-01-31`·밀리초) · `"category"` · `"linear"`. `format`은 time에서 `"month"`(1월·Jan) · `"ym"` · `"year"` · `"long"`, 기본은 `10-15`. 함수도 된다 |
| `series` | `[{ key, label, other, role }]` | 순서가 곧 색이다(1번 `data-1`). `other: true`와 아홉째부터는 `data-other`. `role: "current"`는 지금 계열이라 `key` 색, `role: "comparison"`은 비교 계열이라 `data-other`(회색)다. 계열이 하나뿐이면 `role: "current"`여도 `data-1`이다. 빼면 첫 행의 숫자 열로 만든다 |
| `partialFrom` | x 값 | 이 x 값부터 끝까지를 끝나지 않은 구간(집계 중)으로 그린다. 행마다 `partial: true`를 달아도 된다 |
| `data[].note` · `data[].tone` | 글자 · `"danger"` `"warning"` `"success"` `"info"` | 상태 글자. 막대 값 라벨 뒤에 「 · note」를 tone 글자색(`danger-text` 등) 600으로 붙이고, 툴팁 제목에도 붙인다. 막대 색은 바꾸지 않는다 — 차트의 상태는 색이 아니라 글자로 알린다. 예: `{ cat: "의료", amount: 380000, note: "예산 넘음", tone: "danger" }` |
| `highlight` | x 값 | 계열이 하나인 막대 차트에서 이 x 값의 막대 하나만 `key` 색으로 칠한다(오늘·선택된 막대). 계열이 여럿이거나 누적·선 차트에서는 무시한다 |
| `y` | `{ format, min, max, currency, unit }` | `format`은 `"number"` · `"compact"` · `"percent"`(값은 0.256 꼴 비율) · `"currency"`. 줄임은 `Cherrie.format.compact`다 |
| `stacked` | `true` · `"percent"` | 누적. `"percent"`는 한 칸을 100%로 맞춘다 |
| `horizontal` | `true` | 가로 막대 |
| `area` | `true` | 선 아래를 계열 색 10% 옅은 면으로 채운다(0부터 시작) |
| `texture` | `true` | 45°·135° 빗금으로도 계열을 구분한다 |
| `table` | `false` | 차트/표 전환을 뺀다 |
| `hover` | `false` | 툴팁·십자선·키보드 읽기를 끈다 |
| `locale` | `"ko-KR"` · `"en-US"` | 줄임 단위와 날짜 꼴. 기본은 `<html lang>` |
| `height` | 숫자(px) | 축 글자 자리까지 포함한 높이. 기본 240, 스파크라인 32 |
| `summary` | 글자 | 화면 낭독기용 요약. 없으면 제목·범위·가장 큰 값으로 만든다 |

## 모양

- 막대 상수: 두께는 칸의 60%이고 20px 이하, 값 쪽 끝만 2px 둥글고 기준선에 붙은 쪽은 네모다. 그렇게 잰 두께가 8px보다 가늘면(390px의 30일 막대 등) 칸의 70%·모서리 0으로 그리고 막대에 `is-thin`을 단다. 묶음 막대와 누적 조각 사이에는 2px 바탕색 틈이 있다. 막대 테두리는 그리지 않는다.
- 선은 2px, 점은 지름 8px에 바탕색 2px 고리가 붙는다. 점은 항목이 12개 이하일 때 모든 점에, 아니면 마지막 점에만 찍는다.
- 격자선은 판 안의 선이라 `border-subtle` 실선(점선 없음), 기준선만 `border-strong`, 눈금 글자는 `text-3`이다. 제목은 절 제목 글자(`type-section-title`, 좁은 폭 17px)다.
- 그림 영역에 좌우 안쪽 여백이 없다. 세로축 눈금 글자(가로 막대는 범주 이름)가 왼쪽 끝, 곧 제목 시작선에서 시작하고 판은 오른쪽 끝(쪽 여백선)까지 간다.
- 그림 폭이 400px보다 좁으면 x축 눈금을 5개 이하로 솎는다. 마지막(가장 최근) 눈금이 남게 끝에서부터 센다. 막대와 점은 모두 그린다. 양 끝 눈금 글자가 그림 밖으로 넘치면 끝에 붙여 정렬해 쪽 여백을 넘지 않는다. 눈금은 1·2·5 계열이고 축은 한 쪽뿐이다.
- 글자(값·라벨·범례)는 글자 토큰만 쓴다. 계열 색은 범례와 툴팁 옆의 작은 표지에만 있다.
- 막대 값은 끝에 쓰되, 한 계열이거나 누적 합계일 때 항목이 12개 이하이고 글자가 들어갈 자리가 있을 때만 쓴다. 자리가 없으면 쓰지 않고 툴팁과 표가 맡는다.
- 가로 막대(계열 하나, 누적 아님)는 그림 폭이 480px보다 좁으면 축을 그리지 않고 행마다 이름·값을 막대 위 한 줄(이름 왼쪽, 값 오른쪽)로 올린다. 막대는 폭 전체를 쓰고 두께 12px다. 이름과 막대 사이는 4px, 막대와 다음 이름 사이는 16px다.
- 막대 끝 값이 다음 격자선 위에 걸치면(「38만원」과 40만 선) 격자선을 그 값 상자만큼 끊어 그린다. 바탕을 칠하지 않으므로 판 색과 테마에 상관없이 맞다.
- 차트가 놓인 바탕색은 `cherrie-chart`의 `--_surface`다. 값 이름표 글자 둘레선, 점 둘레 고리, 집계 중 막대 섞임색이 이 값을 쓴다. 기본은 본문 바탕 `bg`다. 카드·통계 칸(`cherrie-stat`)·앱 틀 상세(`cherrie-app-shell__detail`) 안은 `surface`, 대화상자·서랍·바닥 시트·팝오버·호버 카드 안은 `surface-raised`, `cherrie-card--sunken` 안은 `surface-sunken`, `cherrie-card--product` 안은 `bg`다. 640px 미만 이어 붙인 통계 띠(`cherrie-stat-group--joined`)의 칸 안은 칸 바탕(`--_cell-bg`, `bg`)을 따른다. 이 목록에 없는 면(제품이 칠한 바탕) 위에 차트를 두면 그 요소에 `.cherrie-chart { --_surface: 그 바탕색 }`을 둔다. 값이 바탕과 다르면 어두운 테마에서 이름표와 점마다 다른 색 테두리가 보인다.
- 선 끝 이름이 그려지면 범례는 같은 말을 되풀이하므로 숨긴다.
- 선 끝 이름은 계열이 2~4개일 때 쓴다. 가장 긴 이름의 폭을 재서 그만큼 오른쪽 여백을 늘리고, 그러고도 그림 폭이 60%(최소 160px) 남으면 그린다. 넓은 화면과 390px에 같은 규칙이다. 자리가 없으면 쓰지 않고 범례(계열이 둘 이상이면 늘 있다)가 대신한다.
- 끝 점끼리 14px 안에 붙으면 이름을 위아래로 벌려 놓는다(그림 위아래 4px까지). 벌릴 자리도 없으면 전부 접고 범례와 툴팁에 맡긴다.

- 끝나지 않은 구간(이번 달처럼 아직 집계 중인 칸)은 막대를 계열색 30%(`color-mix(in oklab, 계열색 30%, 면 색)`) 채움에 계열색 1.5px 테두리로, 선을 `4 3` 점선으로 그린다. 막대가 `is-thin`이면 테두리 없이 55% 채움이다. 섞는 공간은 `oklab`이라 색상각이 그대로다(`oklch`로 섞으면 파랑이 분홍으로, 체리가 보라로 돈다). 체리(`key`)는 그 막대가 `highlight`일 때만 나온다. 그 구간의 점은 속이 빈 고리다. 선은 바로 앞 확정 점부터 점선이 된다. 비교 계열(`role: "comparison"`)은 이미 끝난 기간의 값이라 그 구간에서도 실선이다. 툴팁과 표 보기의 x 이름 뒤에 「(집계 중)」이 붙는다. 390px에서도 모양이 같다.

## 지금 계열과 비교 계열

`key`(체리) 색은 차트 하나에 한 곳만 쓴다. 비교 계열이 함께 있을 때의 지금 계열 하나, 또는 막대 하나다(`docs/foundations/color.md`의 `key` 규칙). 「이번 달 대 지난달」, 「올해 대 작년」처럼 두 계열을 겹칠 때 지금 계열에 `role: "current"`를, 기준 계열에 `role: "comparison"`을 단다.

```json
{ "type": "line", "title": "일별 매출", "partialFrom": "2026-12-06",
  "x": { "key": "d", "type": "time" },
  "series": [{ "key": "now", "label": "이번 달", "role": "current" },
             { "key": "prev", "label": "지난달", "role": "comparison" }],
  "data": [{ "d": "2026-12-01", "now": 120, "prev": 98 }] }
```

- `role: "current"`는 한 차트에 하나만 둔다. 둘 이상이면 무엇이 지금인지 다시 모호해진다.
- 계열이 하나뿐인 막대·선·스파크라인은 `role: "current"`를 달아도 `data-1`로 그린다. 견줄 계열이 없으면 「지금」을 따로 드러낼 까닭이 없고, 막대 30개나 선 전체가 체리로 칠해지면 화면이 진해진다.
- 한 계열 막대 차트에서 오늘·선택된 칸 하나를 짚으려면 `highlight`에 그 x 값을 준다. 그 막대만 `key`이고 나머지는 `data-1`이다. 아직 집계 중인 오늘이면 `partialFrom`과 함께 써서 옅은 체리 막대가 된다.

```json
{ "type": "bar", "title": "하루 주문 수", "x": { "key": "day", "type": "time" },
  "series": [{ "key": "orders", "label": "주문" }],
  "partialFrom": "2026-12-06", "highlight": "2026-12-06",
  "data": [{ "day": "2026-12-05", "orders": 42 }, { "day": "2026-12-06", "orders": 17 }] }
```

- 기존 `other: true`도 그대로 회색이다. 「기타」로 합친 꼬리는 `other`, 비교 기준선은 `role: "comparison"`으로 써서 뜻을 나눈다.

## 읽는 법

- 선은 세로 십자선이 가까운 항목에 붙고 툴팁이 그 항목의 모든 계열을 보인다. 막대는 막대마다(누적은 한 칸마다) 툴팁이 뜨고 누른 막대가 살짝 밝아진다. 누르는 영역은 표시보다 넓다.
- 툴팁 값은 줄여서(`12.3K`, `1.2억`) 크게, 정확한 값은 옆에 작게 쓴다. 줄여도 같으면 한 번만 쓴다.
- 차트 영역은 Tab으로 들어가고 ←→(가로 막대는 ↑↓도) 방향키로 항목을 옮기며 Home·End·Esc가 된다. 옮길 때마다 값이 화면 낭독기로 읽힌다.
- 머리의 「차트/표」 전환은 같은 데이터의 표(`Table`)를 보인다. 툴팁이 못 보여 주는 값은 늘 표에서 읽을 수 있다.
- 범례 단추를 누르면 그 계열이 꺼지고 켜진다. Shift+누름은 그 계열만 남긴다. 남은 계열의 색은 바뀌지 않으며, 마지막 하나는 끌 수 없다.

## 색

- 계열 색은 `data-1`~`data-8` 고정 순서다. 필터로 줄여도 번호를 다시 매기지 않는다(색은 개체를 따른다). 9개째부터는 색을 만들지 않고 `data-other`를 쓴다. 꼬리는 데이터에서 미리 「기타」로 합친다.
- 밝은 테마에서 aqua(3)·yellow(4)·magenta(5)는 흰 바탕 3:1에 못 미친다. 그래서 4개 이하는 끝 라벨, 모든 값은 표 보기·툴팁으로 읽게 둔다. 5개 이상을 한 차트에 쓰면 이 보완이 필요하다.
- 4개 이상이면 노랑과 주황이 같은 화면에 놓인다. 선·막대처럼 이웃끼리만 닿는 형태에서만 쓴다. 점이 흩어지는 형태(산점도)에는 3계열이 한계라서 이 컴포넌트에 넣지 않았다.
- 상태 색(`success` 등)은 차트 계열로 쓰지 않는다. 좋고 나쁨이 뜻인 계열만 상태 색이고, 그때는 아이콘과 글자를 같이 쓴다.

## 스파크라인

`type: "sparkline"`은 축·격자·범례·제목이 없는 선 하나다. 첫 계열만 그리고 마지막 점에 점을 찍는다. `Stat` 안에서는 `cherrie-stat__spark` 요소에 달아 쓴다. 마우스를 올리거나 방향키로 옮기면 그 시점의 값이 위로 뜬다. `title`은 화면에 보이지 않고 낭독용 이름이 된다. 선 색은 `data-1`이다. 계열이 하나라 `role: "current"`를 달아도 `key`가 되지 않는다.

## 관련

- 관련 부품(README 글에 나온 차례): [Stat](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stat.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md)
- 기초 규칙(이 부품이 읽는 토큰의 쪽): [간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md), [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md), [그림자](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/shadow.md), [글자](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/type.md), [모서리](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/radius.md), [색](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/color.md), [움직임](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/motion.md), [접근성](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/accessibility.md)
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
