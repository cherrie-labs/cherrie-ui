# FormLayout

Cherrie 컴포넌트(분류: 배치). 폼 칸을 쌓고 묶고 나란히 놓고, 아래 제출 줄과 오류 요약까지 한 틀로 다루는 배치 틀이다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=FormLayout>
- 원천: <https://yjun1806.github.io/armatura/components/FormLayout/README.md>, <https://yjun1806.github.io/armatura/components/FormLayout/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add FormLayout
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 35개(토큰 포함)와 스크립트 20개 · 아이콘 10개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 36.4KB · JS 약 54.4KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/card.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/check.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/form-layout.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/funnel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/03-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/drawer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/form-layout.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/multi-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/select.min.js"></script>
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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `avatar.css`, `bottom-sheet.css`, `button.css`, `card.css`, `chart.css`, `chat.css`, `check.css`, `code-block.css`, `context-menu.css`, `diagram.css`, `dialog.css`, `drawer.css`, `field.css`, `filter-bar.css`, `form-layout.css`, `icon.css`, `listbox.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `multi-select.css`, `prose.css`, `segmented.css`, `select.css`, `skeleton.css`, `spinner.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `03-listbox.js`, `bottom-sheet.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `filter-bar.js`, `form-layout.js`, `mermaid-actions.js`, `mermaid.js`, `multi-select.js`, `select.js`. 아이콘: `arrow-down`, `arrow-left`, `caret-down`, `check`, `copy`, `funnel`, `plus`, `trash`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- `cherrie-field`·`cherrie-input`·`cherrie-select`·`cherrie-check` 같은 칸을 여럿 담는 폼에 쓴다.

### 쓰지 않을 때

- 칸 하나만 있는 검색 상자 같은 곳에는 쓰지 않는다.

## 마크업

```html
<form class="cherrie-form-layout" data-cherrie="form-layout" novalidate>
  <div class="cherrie-alert cherrie-alert--danger cherrie-form-layout__summary" role="alert" tabindex="-1" hidden>
    <i class="cherrie-icon" data-icon="warning-circle"></i>
    <div class="cherrie-alert__body">
      <div class="cherrie-alert__title">입력을 확인해 주세요</div>
      <ul class="cherrie-form-layout__errors"></ul>
    </div>
  </div>
  <fieldset class="cherrie-form-layout__group">
    <legend class="cherrie-form-layout__legend">기본 정보</legend>
    <p class="cherrie-form-layout__desc">다른 멤버에게 보입니다.</p>
    <div class="cherrie-field">…</div>
    <div class="cherrie-form-layout__row"><div class="cherrie-field">…</div><div class="cherrie-field">…</div></div>
  </fieldset>
  <div class="cherrie-form-layout__actions">
    <button type="reset" class="cherrie-btn cherrie-btn--text">취소</button>
    <button type="submit" class="cherrie-btn cherrie-btn--primary">저장</button>
  </div>
</form>
```

- 기본은 세로 쌓기다. `cherrie-form-layout--horizontal`은 라벨을 왼쪽 두 열로 놓고, 폼 상자가 600px 미만이면 세로로 접힌다. 라벨 폭은 `--_label`(200px)이다.
- `__row`는 두 칸 나란히(`__row--3`은 세 칸), 폼 상자가 480px 미만이면 한 칸씩이다.
- `__group`은 fieldset 묶음이다. 제목 `__legend`, 설명 `__desc`.
- `__actions`는 오른쪽 정렬이고 480px 미만에서는 상자 단추가 폭을 나눠 가진다. 글자 단추(`cherrie-btn--text`, 「취소」)는 늘지 않고 글자 폭 그대로 시작선에 서며, 남은 폭은 옆 상자 단추가 채운다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. `aria-*`·`role` 같은 속성은 위 「마크업」과 같게 주고, 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

```jsx
import { FormLayout } from "cherrie/react";

<FormLayout>
  <FormLayout.Root>
    <FormLayout.Summary>
      <FormLayout.SummaryBody>
        <FormLayout.SummaryTitle>…</FormLayout.SummaryTitle>
        <FormLayout.SummaryList>
          <li>…</li>
        </FormLayout.SummaryList>
      </FormLayout.SummaryBody>
    </FormLayout.Summary>
    <FormLayout.Group>
      <FormLayout.Legend>…</FormLayout.Legend>
      <FormLayout.Description>…</FormLayout.Description>
      <FormLayout.Row>…</FormLayout.Row>
    </FormLayout.Group>
    <FormLayout.Actions>…</FormLayout.Actions>
  </FormLayout.Root>
  <FormLayout.Control />
</FormLayout>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<FormLayout.Root>` | `form` | `cherrie-form-layout` | `orientation?: "horizontal"` |  |
| `<FormLayout.Summary>` | `div` | `cherrie-alert cherrie-alert--danger cherrie-form-layout__summary` | 없음 |  |
| `<FormLayout.SummaryBody>` | `div` | `cherrie-alert__body` | 없음 |  |
| `<FormLayout.SummaryTitle>` | `div` | `cherrie-alert__title` | 없음 | 요약을 처음 보일 때 헤드리스가 개수를 적는다 |
| `<FormLayout.SummaryList>` | `ul` | `cherrie-form-layout__errors` | 없음 | 항목(li > a)은 헤드리스가 그린다 |
| `<FormLayout.Control>` | `input` | 없음 | 없음 | 폼 안의 id 가 있는 입력 칸. 요약 순서(문서 순서)와 링크 이동의 대상이다. 모양은 각 부품의 클래스 |
| `<FormLayout.Group>` | `fieldset` | `cherrie-form-layout__group` | 없음 |  |
| `<FormLayout.Legend>` | `legend` | `cherrie-form-layout__legend` | 없음 |  |
| `<FormLayout.Description>` | `p` | `cherrie-form-layout__desc` | 없음 |  |
| `<FormLayout.Row>` | `div` | `cherrie-form-layout__row` | 없음 |  |
| `<FormLayout.Actions>` | `div` | `cherrie-form-layout__actions` | 없음 |  |

공급자(`<FormLayout>`)는 DOM을 그리지 않고 상태를 쥔다.

- 명령형 API: `showSummary()` · `hideSummary()` · `focusField()`. 공급자 `apiRef`로 받거나 공급자 안에서 `FormLayout.useApi()`로 읽는다.
- 사건: 이 문서의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).
- 모양 없이 행동만 쓰려면 `FormLayout.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 [헤드리스 층](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/headless.md)에 있다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://yjun1806.github.io/armatura/components/FormLayout/preview.html?example=<이름>`을 연다.

### 세로 쌓기

「저장」을 눌러 보면 오류 요약이 뜨고, 요약의 링크가 해당 칸으로 이동한다

```html
<div class="cherrie-card">
  <form class="cherrie-form-layout" data-cherrie="form-layout" id="fl-form" novalidate aria-label="프로필 편집">
    <div class="cherrie-alert cherrie-alert--danger cherrie-form-layout__summary" role="alert" tabindex="-1" hidden>
      <i class="cherrie-icon" data-icon="warning-circle"></i>
      <div class="cherrie-alert__body">
        <div class="cherrie-alert__title">입력을 확인해 주세요</div>
        <ul class="cherrie-form-layout__errors"></ul>
      </div>
    </div>
    <fieldset class="cherrie-form-layout__group">
      <legend class="cherrie-form-layout__legend">기본 정보</legend>
      <p class="cherrie-form-layout__desc">이름과 이메일은 다른 멤버에게 보입니다.</p>
      <div class="cherrie-field">
        <label class="cherrie-field__label" for="fl-name">이름</label>
        <input class="cherrie-input" id="fl-name" name="name" type="text" autocomplete="name" required aria-describedby="fl-name-e">
        <div class="cherrie-field__error" id="fl-name-e" hidden><i class="cherrie-icon" data-icon="warning-circle"></i><span>이름을 입력해 주세요.</span></div>
      </div>
      <div class="cherrie-field">
        <label class="cherrie-field__label" for="fl-mail">이메일</label>
        <input class="cherrie-input" id="fl-mail" name="mail" type="email" autocomplete="email" placeholder="name@example.com" required aria-describedby="fl-mail-h fl-mail-e">
        <div class="cherrie-field__help" id="fl-mail-h">로그인과 알림에 쓰입니다.</div>
        <div class="cherrie-field__error" id="fl-mail-e" hidden><i class="cherrie-icon" data-icon="warning-circle"></i><span>올바른 이메일 주소를 입력해 주세요.</span></div>
      </div>
      <div class="cherrie-form-layout__row">
        <div class="cherrie-field">
          <label class="cherrie-field__label" for="fl-role">역할</label>
          <div class="cherrie-select-wrap">
            <select class="cherrie-select" id="fl-role">
              <option>편집자</option>
              <option>관리자</option>
              <option>보기 전용</option>
            </select>
            <i class="cherrie-icon" data-icon="caret-down"></i>
          </div>
        </div>
        <div class="cherrie-field">
          <label class="cherrie-field__label" for="fl-tz">시간대</label>
          <div class="cherrie-select-wrap">
            <select class="cherrie-select" id="fl-tz">
              <option>서울 (UTC+9)</option>
              <option>도쿄 (UTC+9)</option>
              <option>런던 (UTC+0)</option>
            </select>
            <i class="cherrie-icon" data-icon="caret-down"></i>
          </div>
        </div>
      </div>
    </fieldset>
    <fieldset class="cherrie-form-layout__group">
      <legend class="cherrie-form-layout__legend">알림</legend>
      <p class="cherrie-form-layout__desc">받을 알림을 고릅니다.</p>
      <label class="cherrie-check">
        <input type="checkbox" checked>
        <span class="cherrie-check__box">
          <svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
          <svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </span>
        <span>댓글이 달리면 알림</span>
      </label>
      <label class="cherrie-check">
        <input type="checkbox">
        <span class="cherrie-check__box">
          <svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
          <svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </span>
        <span>주간 요약 메일</span>
      </label>
    </fieldset>
    <div class="cherrie-form-layout__actions">
      <button type="reset" class="cherrie-btn cherrie-btn--text">취소</button>
      <button type="submit" class="cherrie-btn cherrie-btn--primary">저장</button>
    </div>
    <p id="fl-ok" role="status" hidden>저장했습니다.</p>
  </form>
</div>
```

### 라벨 왼쪽 두 열

아래 상자의 오른쪽 아래 모서리를 끌어 폭을 줄이면 640px 미만에서 세로로 접힌다

```html
<div class="cherrie-card">
  <form class="cherrie-form-layout cherrie-form-layout--horizontal" aria-label="조직 설정">
    <div class="cherrie-field">
      <label class="cherrie-field__label" for="fh-org">조직 이름</label>
      <input class="cherrie-input" id="fh-org" value="디자인팀">
      <div class="cherrie-field__help">멤버 모두에게 보입니다.</div>
    </div>
    <div class="cherrie-field">
      <label class="cherrie-field__label" for="fh-url">주소</label>
      <input class="cherrie-input" id="fh-url" placeholder="design-team">
      <div class="cherrie-field__help">영문 소문자와 숫자, 하이픈만 쓸 수 있습니다.</div>
    </div>
    <div class="cherrie-field">
      <label class="cherrie-field__label" for="fh-lang">언어</label>
      <div class="cherrie-select-wrap">
        <select class="cherrie-select" id="fh-lang">
          <option>한국어</option>
          <option>English</option>
        </select>
        <i class="cherrie-icon" data-icon="caret-down"></i>
      </div>
    </div>
    <div class="cherrie-form-layout__actions">
      <button type="button" class="cherrie-btn cherrie-btn--text">취소</button>
      <button type="button" class="cherrie-btn cherrie-btn--primary">저장</button>
    </div>
  </form>
</div>
```

### 밀도 세 단계

묶음 사이(gap-section)·칸 사이(gap-block)·이름표와 칸 사이(gap-tight)·입력 칸 높이(control-h)가 함께 바뀐다

```html
<div class="cherrie-stack cherrie-stack--32">
  <section data-density="compact" aria-label="폼 compact">
    <form class="cherrie-form-layout" aria-label="프로필 편집 (compact)" onsubmit="return false">
      <fieldset class="cherrie-form-layout__group">
        <legend class="cherrie-form-layout__legend">기본 정보</legend>
        <p class="cherrie-form-layout__desc">이름과 이메일은 다른 멤버에게 보입니다.</p>
        <div class="cherrie-field">
          <label class="cherrie-field__label" for="dn-name-compact">이름</label>
          <input class="cherrie-input" id="dn-name-compact" type="text" autocomplete="off">
        </div>
        <div class="cherrie-field">
          <label class="cherrie-field__label" for="dn-mail-compact">이메일</label>
          <input class="cherrie-input" id="dn-mail-compact" type="email" autocomplete="off" placeholder="name@example.com" aria-describedby="dn-mail-h-compact">
          <div class="cherrie-field__help" id="dn-mail-h-compact">로그인과 알림에 쓰입니다.</div>
        </div>
      </fieldset>
      <fieldset class="cherrie-form-layout__group">
        <legend class="cherrie-form-layout__legend">권한</legend>
        <p class="cherrie-form-layout__desc">이 멤버가 할 수 있는 일을 정합니다.</p>
        <div class="cherrie-field">
          <label class="cherrie-field__label" for="dn-role-compact">역할</label>
          <div class="cherrie-select-wrap">
            <select class="cherrie-select" id="dn-role-compact">
              <option>편집자</option>
              <option>관리자</option>
              <option>보기 전용</option>
            </select>
            <i class="cherrie-icon" data-icon="caret-down"></i>
          </div>
        </div>
      </fieldset>
      <div class="cherrie-form-layout__actions">
        <button type="reset" class="cherrie-btn cherrie-btn--text">취소</button>
        <button type="submit" class="cherrie-btn cherrie-btn--primary">저장</button>
      </div>
    </form>
  </section>
  <section data-density="regular" aria-label="폼 regular">
    <form class="cherrie-form-layout" aria-label="프로필 편집 (regular)" onsubmit="return false">
      <fieldset class="cherrie-form-layout__group">
        <legend class="cherrie-form-layout__legend">기본 정보</legend>
        <p class="cherrie-form-layout__desc">이름과 이메일은 다른 멤버에게 보입니다.</p>
        <div class="cherrie-field">
          <label class="cherrie-field__label" for="dn-name-regular">이름</label>
          <input class="cherrie-input" id="dn-name-regular" type="text" autocomplete="off">
        </div>
        <div class="cherrie-field">
          <label class="cherrie-field__label" for="dn-mail-regular">이메일</label>
          <input class="cherrie-input" id="dn-mail-regular" type="email" autocomplete="off" placeholder="name@example.com" aria-describedby="dn-mail-h-regular">
          <div class="cherrie-field__help" id="dn-mail-h-regular">로그인과 알림에 쓰입니다.</div>
        </div>
      </fieldset>
      <fieldset class="cherrie-form-layout__group">
        <legend class="cherrie-form-layout__legend">권한</legend>
        <p class="cherrie-form-layout__desc">이 멤버가 할 수 있는 일을 정합니다.</p>
        <div class="cherrie-field">
          <label class="cherrie-field__label" for="dn-role-regular">역할</label>
          <div class="cherrie-select-wrap">
            <select class="cherrie-select" id="dn-role-regular">
              <option>편집자</option>
              <option>관리자</option>
              <option>보기 전용</option>
            </select>
            <i class="cherrie-icon" data-icon="caret-down"></i>
          </div>
        </div>
      </fieldset>
      <div class="cherrie-form-layout__actions">
        <button type="reset" class="cherrie-btn cherrie-btn--text">취소</button>
        <button type="submit" class="cherrie-btn cherrie-btn--primary">저장</button>
      </div>
    </form>
  </section>
  <section data-density="spacious" aria-label="폼 spacious">
    <form class="cherrie-form-layout" aria-label="프로필 편집 (spacious)" onsubmit="return false">
      <fieldset class="cherrie-form-layout__group">
        <legend class="cherrie-form-layout__legend">기본 정보</legend>
        <p class="cherrie-form-layout__desc">이름과 이메일은 다른 멤버에게 보입니다.</p>
        <div class="cherrie-field">
          <label class="cherrie-field__label" for="dn-name-spacious">이름</label>
          <input class="cherrie-input" id="dn-name-spacious" type="text" autocomplete="off">
        </div>
        <div class="cherrie-field">
          <label class="cherrie-field__label" for="dn-mail-spacious">이메일</label>
          <input class="cherrie-input" id="dn-mail-spacious" type="email" autocomplete="off" placeholder="name@example.com" aria-describedby="dn-mail-h-spacious">
          <div class="cherrie-field__help" id="dn-mail-h-spacious">로그인과 알림에 쓰입니다.</div>
        </div>
      </fieldset>
      <fieldset class="cherrie-form-layout__group">
        <legend class="cherrie-form-layout__legend">권한</legend>
        <p class="cherrie-form-layout__desc">이 멤버가 할 수 있는 일을 정합니다.</p>
        <div class="cherrie-field">
          <label class="cherrie-field__label" for="dn-role-spacious">역할</label>
          <div class="cherrie-select-wrap">
            <select class="cherrie-select" id="dn-role-spacious">
              <option>편집자</option>
              <option>관리자</option>
              <option>보기 전용</option>
            </select>
            <i class="cherrie-icon" data-icon="caret-down"></i>
          </div>
        </div>
      </fieldset>
      <div class="cherrie-form-layout__actions">
        <button type="reset" class="cherrie-btn cherrie-btn--text">취소</button>
        <button type="submit" class="cherrie-btn cherrie-btn--primary">저장</button>
      </div>
    </form>
  </section>
</div>
```

## 소비자가 주는 것

- 칸, 검증 규칙, 오류 문구. 칸마다 `aria-invalid`와 `cherrie-field__error`는 소비자가 건다.

## 해야 할 것

- 오류 요약은 제출 뒤 한 번에 모아 보이고, 각 칸 아래에도 같은 문구를 남긴다.
- 요약의 문구는 무엇이 잘못됐고 어떻게 고치는지 한 문장이다.
- 요약은 칸이 화면에 놓인 순서(문서 순서)다. `showSummary`가 넘겨받은 목록을 칸의 문서 위치로 다시 줄 세운다. 손으로 요약을 짜도 같은 순서로 둔다.
- 칸 아래 오류 문장은 그 칸의 도움말을 되풀이하지 않는다. 도움말이 「이 번호로 문자를 보냅니다」면 오류는 「전화번호를 입력해 주세요. 예: 02-123-4567」처럼 고칠 꼴을 말한다.

```html
<div class="cherrie-stack cherrie-stack--12" style="inline-size: min(100%, 280px)">
  <div class="cherrie-alert cherrie-alert--danger" role="alert">
    <i class="cherrie-icon" data-icon="warning-circle"></i>
    <div class="cherrie-alert__body">
      <div class="cherrie-alert__title">입력을 확인해 주세요</div>
      <ul class="cherrie-form-layout__errors"><li><a href="#dd-fl-a">이메일을 name@example.com 처럼 입력해 주세요.</a></li></ul>
    </div>
  </div>
  <div class="cherrie-field">
    <label class="cherrie-field__label" for="dd-fl-a">이메일</label>
    <input class="cherrie-input" id="dd-fl-a" type="email" value="name@" aria-invalid="true">
    <div class="cherrie-field__error"><i class="cherrie-icon" data-icon="warning-circle"></i><span>이메일을 name@example.com 처럼 입력해 주세요.</span></div>
  </div>
</div>
```

## 하지 말 것

- 제출 줄에 「확인」「예」 같은 단추 글자를 쓰지 않는다.
- 칸 사이 간격을 칸마다 margin으로 주지 않는다.

```html
<div class="cherrie-form-layout__actions">
  <button type="reset" class="cherrie-btn cherrie-btn--text">아니요</button>
  <button type="submit" class="cherrie-btn cherrie-btn--primary">확인</button>
</div>
```

## 좁은 폭

README에 좁은 폭 절이 없다. 공통 규칙은 [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md)와 [간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)를 따른다. 390px에서 가로 넘침이 없어야 한다.

## 접근성

| 키 | 동작 |
| --- | --- |
| Tab | 요약은 `tabindex="-1"`이라 포커스 링을 그리지 않는다(낭독기가 읽기 시작할 자리일 뿐 Tab으로 닿는 자리가 아니다). |

이 부품 CSS가 읽는 색 토큰끼리의 쌍 4개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `danger-text` / `bg`(밝음 6.6:1 · 어두움 11.27:1, 기준 4.5:1)이다.

## 행동

- `data-cherrie="form-layout"`이 오류 요약의 링크(`<a href="#칸id">`)를 누르면 그 칸으로 스크롤하고 포커스를 둔다.
- `Cherrie.formLayout.showSummary(form, [{ id, message }])`가 요약을 채우고 보이고 포커스를 요약으로 옮긴다. 요약은 `tabindex="-1"`이라 포커스 링을 그리지 않는다(낭독기가 읽기 시작할 자리일 뿐 Tab으로 닿는 자리가 아니다). `hideSummary(form)`으로 숨긴다. `focusField(id)`도 있다.

## 움직임

없다. 요약이 나타나는 것은 상태 바뀜이라 움직이지 않는다.

## 따라오는 제출 줄

화면보다 긴 폼은 `cherrie-form-layout__actions--sticky`를 더해 제출 줄이 화면 아래에 붙어 따라오게 한다. 바탕은 `bg`로 칠해 아래 내용이 비치지 않는다. 줄 위 24px은 바탕색으로 흐려져, 밑으로 지나가는 제목이나 칸이 위쪽 선에 잘린 것처럼 보이지 않는다.

## 관련

- 기초 규칙(이 부품이 읽는 토큰의 쪽): [간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md), [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md), [글자](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/type.md), [모서리](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/radius.md), [색](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/color.md), [접근성](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/accessibility.md)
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
8. 위 「접근성」 키 표의 키를 하나씩 눌러 같은 동작이 일어나는지 본다.
9. 「하지 말 것」 목록을 한 줄씩 결과와 대조한다.

브라우저나 웹을 쓸 수 없어 위 번호 가운데 돌리지 못한 것이 있으면, 그 대신 글로 대조한다. 쓴 `cherrie-` 클래스가 모두 이 문서나 관련 짝 문서에 나오는지, `style`과 `<style>`의 색·간격이 모두 `var(--…)`인지, 글자 없는 단추에 `aria-label`이 있는지 본다. 돌리지 못한 확인은 결과 보고에 적는다.
