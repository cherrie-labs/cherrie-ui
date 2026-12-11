# Dialog

Cherrie 컴포넌트(분류: 겹침). 화면을 막고 그 위에 뜨는 대화상자이며, 휴대폰에서는 아래에서 올라오는 시트가 된다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=Dialog>
- 원천: <https://yjun1806.github.io/armatura/components/Dialog/README.md>, <https://yjun1806.github.io/armatura/components/Dialog/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add Dialog
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 32개(토큰 포함)와 스크립트 20개 · 아이콘 10개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 34.1KB · JS 약 54.8KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/funnel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/03-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/drawer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/multi-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/segmented.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/select.min.js"></script>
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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `avatar.css`, `bottom-sheet.css`, `button.css`, `chart.css`, `chat.css`, `code-block.css`, `context-menu.css`, `diagram.css`, `dialog.css`, `drawer.css`, `field.css`, `filter-bar.css`, `icon.css`, `listbox.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `multi-select.css`, `prose.css`, `segmented.css`, `select.css`, `skeleton.css`, `spinner.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `03-listbox.js`, `bottom-sheet.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `filter-bar.js`, `mermaid-actions.js`, `mermaid.js`, `multi-select.js`, `segmented.js`, `select.js`. 아이콘: `arrow-down`, `arrow-left`, `caret-down`, `check`, `copy`, `funnel`, `plus`, `trash`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 계속하기 전에 사용자의 결정이 꼭 필요할 때 쓴다: 삭제 확인, 짧은 입력.
- 되돌릴 수 없는 동작은 확인 대화상자로 한 번 막는다.

### 쓰지 않을 때

- 그냥 알리는 것은 `Alert`나 `Toast`다. 설명만 필요하면 `Tooltip`이다.

## 마크업

```html
<button type="button" class="cherrie-btn" data-cherrie-open="dlg">프로젝트 삭제</button>

<dialog class="cherrie-overlay" id="dlg" data-cherrie="dialog" role="alertdialog" aria-labelledby="dlg-title" aria-describedby="dlg-desc">
  <div class="cherrie-dialog">
    <div class="cherrie-dialog__head">
      <h2 class="cherrie-dialog__title" id="dlg-title">프로젝트를 삭제할까요?</h2>
      <button type="button" class="cherrie-dialog__close" aria-label="닫기" data-cherrie-close><svg …/></button>
    </div>
    <div class="cherrie-dialog__body" id="dlg-desc">삭제하면 되돌릴 수 없습니다.</div>
    <div class="cherrie-dialog__foot">
      <button class="cherrie-btn cherrie-btn--secondary" data-cherrie-close data-autofocus data-cherrie-part="cancel">취소</button>
      <button class="cherrie-btn cherrie-btn--danger">프로젝트 삭제</button>
    </div>
  </div>
</dialog>
```

- 변형: `cherrie-dialog--lg`(폭 720px). `cherrie-dialog--full`(거의 화면 전체)은 막의 안쪽 여백(상하좌우 같은 `space-24`)만 남기고 화면을 채운다. 몸(`__body`)이 남는 높이를 다 받고, 넘치면 몸만 스크롤한다. 640px 미만에서는 여백·모서리 없이 화면 전체이고 안쪽 여백이 `space-16`이다. 미리보기 iframe·큰 그림처럼 화면을 넓게 써야 하는 내용에 쓴다(문서 사이트의 템플릿 「크게 열기」). 480px 미만에서 시트로 만들려면 오버레이에 `cherrie-overlay--sheet`를 더한다. 같은 뿌리에 `data-sheet-form`도 단다. React는 공급자 `<Dialog sheet>` 하나로 정한다(`Dialog.Overlay`에는 `sheet`가 없다). 헤드리스 Dialog가 이 표지를 뿌리에 적고 CSS가 클래스 없이도 이 표지로 시트 꼴을 그린다. 안의 Select가 클래스 대신 이것으로 「이미 시트 안」을 알아 시트를 겹쳐 열지 않는다. 이때 단추는 폭을 나눠 가진다. 시트에서 발(`cherrie-dialog__foot`)은 위에 `border` 1px 선을 두고 시트 아래에 붙는다. 긴 폼을 열어도 취소·제출 단추가 첫 화면에 남는다. 스크롤이 없는 짧은 대화상자에서는 발이 제자리(시트 맨 아래)에 있어 본문 마지막 줄을 덮지 않는다.
- 부분: `__head`, `__title`, `__close`, `__body`, `__foot`, `__tools`.
- 머리 도구(`__tools`): 제목과 닫기 사이에 두는 분할 선택·작은 단추 묶음이다. `__head` 안에서 `__title`(또는 제목을 감싼 상자) 다음, `__close` 앞에 둔다. 머리는 이때 「제목 · 닫기」 줄과 그 아래 도구 줄로 나뉜다. `cherrie-dialog--full`의 폭이 880px 이상이면 도구가 제목과 같은 줄 오른쪽으로 올라간다.
- `form`으로 감싸도 머리·몸·발의 간격이 같다(`.cherrie-dialog > form`은 `display: contents`). 폼 대화상자는 `<dialog class="cherrie-overlay" …><div class="cherrie-dialog"><form method="dialog"><div class="cherrie-dialog__head">…</div><div class="cherrie-dialog__body">…</div><div class="cherrie-dialog__foot">…</div></form></div></dialog>`다. 역할은 `<dialog>`가 갖으므로 `role="dialog"`를 따로 달지 않는다.
- 제목은 줄이 모자라면 긴 낱말도 꺾어 가로로 넘치지 않는다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. `aria-*`·`role` 같은 속성은 위 「마크업」과 같게 주고, 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

```jsx
import { Dialog } from "cherrie/react";

<Dialog>
  <Dialog.Trigger>…</Dialog.Trigger>
  <Dialog.Overlay>
    <Dialog.Content>
      <Dialog.Header>
        <Dialog.Title>…</Dialog.Title>
        <Dialog.Tools>…</Dialog.Tools>
        <Dialog.CloseIcon />
      </Dialog.Header>
      <Dialog.Body>…</Dialog.Body>
      <Dialog.Footer>
        <Dialog.Cancel>…</Dialog.Cancel>
      </Dialog.Footer>
    </Dialog.Content>
  </Dialog.Overlay>
  <Dialog.Close>…</Dialog.Close>
</Dialog>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<Dialog.Trigger>` | `button` | 없음 | 없음 | 여는 단추. 모양은 Button(cherrie-btn …)을 작성자가 고른다 |
| `<Dialog.Overlay>` | `dialog` | `cherrie-overlay` | 없음 | 시트 꼴은 공급자 <Dialog sheet> 가 정한다. 코어가 뿌리에 data-sheet-form 을 적고 CSS 가 그 표지로 시트 꼴을 그린다(바닐라는 cherrie-overlay--sheet 와 data-sheet-form 을 함께 단다) |
| `<Dialog.Content>` | `div` | `cherrie-dialog` | `size?: "lg" \| "full"` |  |
| `<Dialog.Header>` | `div` | `cherrie-dialog__head` | 없음 |  |
| `<Dialog.Title>` | `h2` | `cherrie-dialog__title` | 없음 |  |
| `<Dialog.Tools>` | `div` | `cherrie-dialog__tools` | 없음 |  |
| `<Dialog.CloseIcon>` | `button` | `cherrie-dialog__close` | 없음 |  |
| `<Dialog.Body>` | `div` | `cherrie-dialog__body` | 없음 |  |
| `<Dialog.Footer>` | `div` | `cherrie-dialog__foot` | 없음 |  |
| `<Dialog.Cancel>` | `button` | 없음 | 없음 | 위험 확인의 「취소」 단추. 첫 초점이 간다(data-autofocus 다음). 모양은 Button 을 작성자가 고른다 |
| `<Dialog.Close>` | `button` | 없음 | 없음 | 발의 취소·확인처럼 닫는 단추. 모양은 Button 을 작성자가 고른다 |

공급자(`<Dialog>`)는 DOM을 그리지 않고 상태를 쥔다.

- 제어 값: `open` · `defaultOpen` · `onOpenChange`. 값 prop(`open`)을 주면 제어 모드이고, 사용자가 조작하면 요청만 온다(`onOpenChange`).
- 옵션: `alert?: boolean` · `variant?: "dialog" | "drawer"` · `sheet?: boolean`
- 명령형 API: `open()` · `close()`. 공급자 `apiRef`로 받거나 공급자 안에서 `Dialog.useApi()`로 읽는다.
- 사건: 이 문서의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).
- 모양 없이 행동만 쓰려면 `Dialog.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 [헤드리스 층](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/headless.md)에 있다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://yjun1806.github.io/armatura/components/Dialog/preview.html?example=<이름>`을 연다.

### 삭제 확인

단추의 data-cherrie-open 이 같은 id 의 대화상자를 연다. Esc · 바깥 · 취소로 닫는다

```html
<div class="cherrie-stack cherrie-stack--8">
  <button type="button" class="cherrie-btn cherrie-btn--danger" data-cherrie-open="dlg">프로젝트 삭제</button>
  <dialog class="cherrie-overlay" id="dlg" data-cherrie="dialog" role="alertdialog" aria-labelledby="dlg-title" aria-describedby="dlg-desc">
    <div class="cherrie-dialog">
      <div class="cherrie-dialog__head">
        <h2 class="cherrie-dialog__title" id="dlg-title">프로젝트를 삭제할까요?</h2>
        <button type="button" class="cherrie-dialog__close" aria-label="닫기" data-cherrie-close><i class="cherrie-icon" data-icon="x"></i></button>
      </div>
      <div class="cherrie-dialog__body" id="dlg-desc">삭제하면 프로젝트와 안에 있는 파일 42개가 모두 사라지고 되돌릴 수 없습니다.</div>
      <div class="cherrie-dialog__foot">
        <button type="button" class="cherrie-btn cherrie-btn--secondary" data-cherrie-close data-autofocus data-cherrie-part="cancel">취소</button>
        <button type="button" class="cherrie-btn cherrie-btn--danger" data-cherrie-close>프로젝트 삭제</button>
      </div>
    </div>
  </dialog>
</div>
```

### 열린 모양

열린 대화상자를 멈춘 채 그린 그림이다. 따라 쓸 마크업은 「삭제 확인」 예시다(`dialog` 요소와 `data-cherrie` 가 Esc 닫기와 포커스 가두기를 맡는다)

(열린 모양을 멈춰 그린 그림 묶음이다. 실제로 여는 코드는 위 「마크업」과 「행동」을 따른다.)

```html

```

### 거의 화면 전체

cherrie-dialog--full 은 막의 안쪽 여백(상하좌우 24px)만 남기고 화면을 채운다. 몸이 남는 높이를 다 받는다. 640px 미만에서는 여백 없이 화면 전체다. 머리 도구(__tools)는 제목과 닫기 사이에 놓이고, 대화상자 폭이 880px 미만이면 아래 줄로 내려간다

```html
<div class="cherrie-stack cherrie-stack--8">
  <button type="button" class="cherrie-btn cherrie-btn--secondary" data-cherrie-open="dlg-full">크게 열기</button>
  <dialog class="cherrie-overlay" id="dlg-full" data-cherrie="dialog" aria-labelledby="dlg-full-title">
    <div class="cherrie-dialog cherrie-dialog--full">
      <div class="cherrie-dialog__head">
        <h2 class="cherrie-dialog__title" id="dlg-full-title">대시보드 미리보기</h2>
        <div class="cherrie-dialog__tools">
          <div class="cherrie-segmented cherrie-segmented--sm" data-cherrie="segmented" role="radiogroup" aria-label="미리보기 폭">
            <span class="cherrie-segmented__thumb" aria-hidden="true"></span>
            <label class="cherrie-segmented__item">
              <input class="cherrie-segmented__input" type="radio" name="dlg-full-w" value="wide" checked>
              <span>넓게</span>
            </label>
            <label class="cherrie-segmented__item">
              <input class="cherrie-segmented__input" type="radio" name="dlg-full-w" value="390">
              <span>390</span>
            </label>
          </div>
          <a class="cherrie-btn cherrie-btn--text cherrie-btn--sm" href="https://yjun1806.github.io/armatura/components/Dialog/preview.html" target="_blank" rel="noopener">새 탭에서 열기</a>
        </div>
        <button type="button" class="cherrie-dialog__close" aria-label="닫기" data-cherrie-close><i class="cherrie-icon" data-icon="x"></i></button>
      </div>
      <div class="cherrie-dialog__body">
        <img src="https://yjun1806.github.io/armatura/components/Catalog/thumbs/TemplateDashboard-light.jpg" alt="대시보드 템플릿 화면의 위쪽" width="880" height="550">
      </div>
    </div>
  </dialog>
</div>
```

## 소비자가 주는 것

- 제목, 본문, 단추 글자. 위험한 동작의 확인 단추는 동작 이름을 반복하고 `cherrie-btn--danger`를 쓴다. 대화상자에는 `role="alertdialog"`를 단다.
- 위험 동작은 대화상자에 `role="alertdialog"`를 달고 취소 단추에 `data-cherrie-part="cancel"`을 단다. 처음 포커스가 그 단추로 간다. 취소 단추의 자리나 `data-cherrie-close` 여부는 보지 않는다. 표시가 없으면 어떤 단추에도 포커스를 주지 않고 대화상자 자체로 보낸다(위험 단추에 Enter가 먼저 닿지 않게). 확인 단추의 `cherrie-btn--danger`는 색만 정하고 동작에는 영향이 없다.
- 입력 중인 내용이 있으면 막 클릭으로 닫히지 않게 제품이 막는다.

## 해야 할 것

- 단추는 오른쪽 정렬, 주 동작을 맨 오른쪽에 둔다.
- 제목은 질문이나 동작 이름으로 쓴다.

```html
<div class="cherrie-dialog" role="dialog" aria-label="프로젝트를 삭제할까요?">
  <div class="cherrie-dialog__head"><h2 class="cherrie-dialog__title">프로젝트를 삭제할까요?</h2></div>
  <div class="cherrie-dialog__body">삭제하면 되돌릴 수 없습니다.</div>
  <div class="cherrie-dialog__foot">
    <button type="button" class="cherrie-btn cherrie-btn--secondary">취소</button>
    <button type="button" class="cherrie-btn cherrie-btn--danger">프로젝트 삭제</button>
  </div>
</div>
```

## 하지 말 것

- 「확인」「예」 같은 단추 글자를 쓰지 않는다.
- 대화상자 위에 대화상자를 겹치지 않는다.
- 긴 폼이나 여러 단계 흐름을 담지 않는다. 그럴 때는 화면 하나를 쓴다. `cherrie-dialog--full`도 폼을 담는 화면 대신이 아니다 — 지금 쪽을 떠나지 않고 큰 내용을 잠깐 보는 데 쓴다.

```html
<div class="cherrie-dialog" role="dialog" aria-label="프로젝트를 삭제할까요?">
  <div class="cherrie-dialog__head"><h2 class="cherrie-dialog__title">프로젝트를 삭제할까요?</h2></div>
  <div class="cherrie-dialog__body">삭제하면 되돌릴 수 없습니다.</div>
  <div class="cherrie-dialog__foot">
    <button type="button" class="cherrie-btn cherrie-btn--secondary">아니요</button>
    <button type="button" class="cherrie-btn cherrie-btn--danger">예</button>
  </div>
</div>
```

## 좁은 폭

README에 좁은 폭 절이 없다. 공통 규칙은 [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md)와 [간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)를 따른다. 390px에서 가로 넘침이 없어야 한다.

## 접근성

| 키 | 동작 |
| --- | --- |
| Esc | 막(대화상자 바깥)을 누르거나 Esc를 눌러도 닫힌다. |
| Tab | 뒤 문서는 브라우저가 비활성(inert)으로 만들어 Tab·클릭·낭독기가 닿지 않는다. |

이 부품 CSS가 읽는 색 토큰끼리의 쌍 6개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-2` / `surface-hover`(밝음 9.67:1 · 어두움 7.98:1, 기준 4.5:1)이다.

## 행동

- 오버레이는 `<dialog>`이고 `showModal()`로 열린다. 최상위 층(top layer)에 뜨므로 부모의 `overflow`·`z-index`에 잘리거나 가려지지 않는다. 이름(`aria-labelledby`·`aria-describedby`)은 `<dialog>`에 단다.
- 여는 단추에 `data-cherrie-open="<dialog id>"`를 단다. 여는 단추에는 스크립트가 `aria-haspopup="dialog"`를 단다.
- 닫는 단추에 `data-cherrie-close`를 단다. 막(대화상자 바깥)을 누르거나 Esc를 눌러도 닫힌다. 겹쳐 열려 있으면 맨 위 것만 닫힌다.
- 열면 첫 포커스를 아래 순서로 정한다. 머리의 닫기 단추(`__close`)는 첫 포커스 후보에서 늘 빠진다. 브라우저는 첫 조작 요소(대개 닫기 단추)로 보내므로 스크립트가 열고 나서 다시 옮긴다.
  1. `data-autofocus`·`autofocus`가 달린 요소.
  2. 위험 확인(`role="alertdialog"`)이면 바닥의 취소 단추(`data-cherrie-part="cancel"`). 클래스는 읽지 않는다. 취소 단추가 없으면 어떤 단추에도 초점을 주지 않고 대화상자 자체(`tabindex="-1"`)에 준다. Enter를 잘못 눌러도 되돌릴 수 없는 동작이 일어나지 않는다. 0.2부터는 위험 단추의 클래스(`cherrie-btn--danger`)로는 위험 확인을 알아보지 않는다.
  3. 본문(`__body`)의 첫 조작 요소(입력 칸 등).
  4. 바닥의 첫 조작 요소, 그다음 대화상자 자체.
- 뒤 문서는 브라우저가 비활성(inert)으로 만들어 Tab·클릭·낭독기가 닿지 않는다. 닫으면 연 요소로 포커스가 돌아온다.
- 열린 동안 문서 스크롤이 멈춘다(CSS `html:has(dialog:modal)`).
- 명령형: `Cherrie.dialog.open(id)`, `Cherrie.dialog.close(id)`. 열고 닫힐 때 `cherrie-dialog:open`·`cherrie-dialog:close` 이벤트가 오른다(옛 이름 `cherrie-dialog-open`·`cherrie-dialog-close`도 함께 오르고, 저장소 안 사용처를 다 옮기면 지운다).
- 손가락 화면(`pointer: coarse`)과 640px 미만 폭에서 닫기 단추(`cherrie-dialog__close`)는 보이는 크기(`control-sm`)를 그대로 두고 `::after`로 누름 범위만 44 × 44px 로 넓힌다(`Button` 아이콘 단추와 같은 방법).

## 움직임

- 열림: `duration-fast`, `scale-large`에서 1로, 투명도, `ease-smooth-out`. 막(`cherrie-overlay`)도 같이 나타난다.
- 닫힘: `duration-quick`, 1에서 `scale-large`로. `<dialog>`에 `data-closing`이 걸려 막과 대화상자가 함께 사라진 뒤 `close()`된다.

## 관련

- 관련 부품(README 글에 나온 차례): [Alert](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Alert.md), [Toast](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toast.md), [Tooltip](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tooltip.md), [Select](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Select.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md)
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
8. 위 「접근성」 키 표의 키를 하나씩 눌러 같은 동작이 일어나는지 본다.
9. 「하지 말 것」 목록을 한 줄씩 결과와 대조한다.

브라우저나 웹을 쓸 수 없어 위 번호 가운데 돌리지 못한 것이 있으면, 그 대신 글로 대조한다. 쓴 `cherrie-` 클래스가 모두 이 문서나 관련 짝 문서에 나오는지, `style`과 `<style>`의 색·간격이 모두 `var(--…)`인지, 글자 없는 단추에 `aria-label`이 있는지 본다. 돌리지 못한 확인은 결과 보고에 적는다.
