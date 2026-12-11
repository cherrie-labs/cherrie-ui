# Select

Cherrie 컴포넌트(분류: 입력). 정해진 목록에서 하나를 고르는 칸. 기본 `select`를 쓰고, 스크립트가 그 위에 Cherrie 목록 팝업(Menu와 같은 면)을 얹는다. 휴대폰에서는 같은 목록을 바닥 시트로 연다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=Select>
- 원천: <https://yjun1806.github.io/armatura/components/Select/README.md>, <https://yjun1806.github.io/armatura/components/Select/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add Select
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 32개(토큰 포함)와 스크립트 19개 · 아이콘 10개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 34.1KB · JS 약 53.8KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/funnel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/03-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/drawer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/multi-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/select.min.js"></script>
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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `avatar.css`, `bottom-sheet.css`, `button.css`, `chart.css`, `chat.css`, `code-block.css`, `context-menu.css`, `diagram.css`, `dialog.css`, `drawer.css`, `field.css`, `filter-bar.css`, `icon.css`, `listbox.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `multi-select.css`, `prose.css`, `segmented.css`, `select.css`, `skeleton.css`, `spinner.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `03-listbox.js`, `bottom-sheet.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `filter-bar.js`, `mermaid-actions.js`, `mermaid.js`, `multi-select.js`, `select.js`. 아이콘: `arrow-down`, `arrow-left`, `caret-down`, `check`, `copy`, `funnel`, `plus`, `trash`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 선택지가 대략 다섯 개 이상이고 한 가지만 고를 때 쓴다.

### 쓰지 않을 때

- 선택지가 둘에서 넷이고 한눈에 비교해야 하면 `Radio`가 낫다.
- 고를 것이 열 개를 넘어 찾아야 하면 `Combobox`, 여럿을 고르면 `MultiSelect`다.
- 동작 목록(「더보기」·「복제」·「지우기」)은 `Menu`다. Select 는 폼 값을 고른다.

## 마크업

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="role">역할</label>
  <div class="cherrie-select-wrap">
    <select class="cherrie-select" id="role">
      <option>관리자</option>
      <option selected>편집자</option>
    </select>
    <i class="cherrie-icon" data-icon="caret-down"></i>
  </div>
</div>
```

- `data-cherrie`를 달지 않는다. 스크립트(`select.js`)가 `select.cherrie-select`마다 한 번 붙는다. 스크립트가 나중에 그린 마크업 안의 칸에도 붙는다.
- 화살표 아이콘은 `cherrie-select-wrap` 안에서 `select` 뒤에 둔다. 감싸개가 없으면 스크립트가 블록 감싸개(`div.cherrie-select-wrap`)와 화살표를 만든다. 그래서 글 줄 안에 둔 `select`도 제 줄을 차지한다.
- 이름·도움말·오류는 `TextField`와 같은 `cherrie-field` 틀이다.
- 작은 칸은 `cherrie-select--sm`, 큰 칸은 `cherrie-select--lg`다. 트리거가 같은 클래스를 받는다.
- 묶음은 `optgroup`, 꺼진 항목은 `option disabled`, 목록에서 뺄 항목은 `option hidden`이다.
- 여럿 고르기(`multiple`)와 펼친 목록(`size` 2 이상)에는 붙지 않는다. 그 칸은 기본 `select`로 남는다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. `aria-*`·`role` 같은 속성은 위 「마크업」과 같게 주고, 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

```jsx
import { Select } from "cherrie/react";

<Select>
  <Select.Root>
    <Select.Source>
      <Select.Option>…</Select.Option>
    </Select.Source>
    <Select.Label>…</Select.Label>
  </Select.Root>
</Select>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<Select.Root>` | `div` | `cherrie-select-wrap` | 없음 | 원본 select 를 감싸는 상자. 화살표 아이콘(svg, caret-down)은 작성자가 원본 뒤에 둔다 |
| `<Select.Source>` | `select` | `cherrie-select` | `size?: "sm" \| "lg"` | 값·폼 제출·required·disabled 의 원천인 원본 select. 헤드리스가 탭 순서와 낭독에서 뺀다. 크기 변형(size)은 트리거가 디자인 CSS(:has)로 따른다 |
| `<Select.Option>` | `option` | 없음 | 없음 |  |
| `<Select.Label>` | `label` | 없음 | 없음 | 원본 select 의 이름표(<label for>). 트리거가 aria-labelledby 로 가리킨다 |

공급자(`<Select>`)는 DOM을 그리지 않고 상태를 쥔다.

- 옵션: `disabled?: boolean` · `invalid?: string` · `describedby?: string` · `required?: boolean` · `ariaLabel?: string` · `labelledby?: string` · `inSheet?: boolean` · `snap?: string`
- 명령형 API: `open()` · `close()`. 공급자 `apiRef`로 받거나 공급자 안에서 `Select.useApi()`로 읽는다.
- 사건: 이 문서의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).
- 모양 없이 행동만 쓰려면 `Select.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 [헤드리스 층](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/headless.md)에 있다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://yjun1806.github.io/armatura/components/Select/preview.html?example=<이름>`을 연다.

### 기본

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="sel-a">역할</label>
  <div class="cherrie-select-wrap">
    <select class="cherrie-select" id="sel-a">
      <option>관리자</option>
      <option selected>편집자</option>
      <option>보기 전용</option>
    </select>
    <i class="cherrie-icon" data-icon="caret-down"></i>
  </div>
</div>
```

### 선택 전 안내 글

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="sel-b">공개 범위</label>
  <div class="cherrie-select-wrap">
    <select class="cherrie-select" id="sel-b" aria-invalid="true" aria-describedby="sel-b-d">
      <option value="" selected>선택해 주세요</option>
      <option>팀원 전체</option>
      <option>초대한 사람만</option>
    </select>
    <i class="cherrie-icon" data-icon="caret-down"></i>
  </div>
  <div class="cherrie-field__error" id="sel-b-d">
    <i class="cherrie-icon" data-icon="warning-circle"></i>
    <span>공개 범위를 골라 주세요.</span>
  </div>
</div>
```

### 설명 붙은 칸

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="sel-c">언어</label>
  <div class="cherrie-select-wrap">
    <select class="cherrie-select" id="sel-c" disabled aria-describedby="sel-c-d">
      <option selected>한국어</option>
    </select>
    <i class="cherrie-icon" data-icon="caret-down"></i>
  </div>
  <div class="cherrie-field__help" id="sel-c-d">조직 설정을 따릅니다.</div>
</div>
```

### 열린 목록

묶음(optgroup)·꺼진 항목·고른 표시

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="sel-d">배송 지역</label>
  <div class="cherrie-select-wrap">
    <select class="cherrie-select" id="sel-d">
      <optgroup label="수도권">
        <option>서울</option>
        <option selected>경기</option>
        <option>인천</option>
      </optgroup>
      <optgroup label="그 밖">
        <option>부산</option>
        <option disabled>제주(준비 중)</option>
      </optgroup>
    </select>
    <i class="cherrie-icon" data-icon="caret-down"></i>
  </div>
  <script>
    /* 목록을 연 채로 보인다. 포커스는 옮기지 않고, 좁은 화면에서도 아래 시트 대신 목록으로 연다 */
    window.addEventListener("load", () => Cherrie.select.open("sel-d", { focus: false, sheet: false }));
  </script>
</div>
```

## 소비자가 주는 것

- 보이는 label과 `for`·`id` 연결. 이름표를 보일 자리가 없는 칸(표 도구 줄의 정렬 등)은 원본에 `aria-label`을 단다.
- `option` 목록. 아직 고르지 않았다면 첫 `option`에 값이 빈 「선택해 주세요」를 둔다.
- 오류는 원본에 `aria-invalid="true"`, 도움말·오류의 `id`는 원본의 `aria-describedby`로 잇는다. 트리거가 따라 쓴다.
- 꺼짐은 원본의 `disabled`다.
- 값이 바뀐 뒤 할 일은 원본의 `change`로 받는다. 원본의 `click`·`focus`·`mousedown`은 더 오지 않는다.

## 해야 할 것

- 선택지 글자는 사용자가 아는 이름으로 쓴다.
- 필수인데 고르지 않았다면 오류 문장으로 고르라고 말한다(「공개 범위를 골라 주세요.」).
- 꺼진 이유를 도움말로 적는다.

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="dd-sl-a">역할</label>
  <div class="cherrie-select-wrap">
    <select class="cherrie-select" id="dd-sl-a"><option>관리자</option><option>편집자</option><option>보기만</option></select>
    <i class="cherrie-icon" data-icon="caret-down"></i>
  </div>
</div>
```

## 하지 말 것

- label 없이 쓰지 않는다.
- 동작을 일으키는 용도로 쓰지 않는다. 고르자마자 화면이 바뀌면 사용자가 놀란다. 그런 일은 `Button`·`Menu`·`Tabs`가 맡는다.
- 트리거(`cherrie-select__trigger`)를 마크업에 직접 쓰지 않는다. 스크립트가 만든다.
- 꺼진 칸을 `opacity`로 흐리지 않는다.

```html
<div class="cherrie-field">
  <div class="cherrie-select-wrap">
    <select class="cherrie-select" id="dd-sl-b"><option>역할을 고르세요</option><option>관리자</option><option>편집자</option></select>
    <i class="cherrie-icon" data-icon="caret-down"></i>
  </div>
</div>
```

## 좁은 폭

### 좁은 폭·손가락 화면

- 640px 미만 손가락 화면에서는 목록을 바닥 시트(BottomSheet)로 연다. 절반 높이로 열리고 끌어 올리면 전체가 된다. 항목은 48px(`control-lg`)이고 본문 글자 크기다. 고르면 시트가 닫히고 포커스가 트리거로 돌아온다. 이미 바닥 시트 안에 있는 칸(FilterBar 「필터」 시트 등)은 시트를 겹쳐 쌓지 않고 팝업으로 연다.
- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(밀도 역할 `control-h`)이다. `--sm` 칸은 손가락 화면과 640px 미만 화면에서 44px다(넓은 화면 32px). 거르기 줄·DataTable 도구 줄 안의 칸도 같다. 칸 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css).
- 테두리는 `control-border`다. 보조 단추·칩·토글·+N과 같은 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(`docs/foundations/color.md` 「색 — 두 층」). 마우스를 올리면 `border-hover`(3:1 이상)로 진해지고, 목록이 열린 동안에도 같은 선이다.
- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로, 고른 항목을 `SelectedItem` 윤곽으로 그린다.

## 접근성

| 키 | 동작 |
| --- | --- |
| ↓ · ↑ · Enter · Space | 닫힌 트리거에서 ↓·↑·Enter·Space를 누르면 열린다. |
| Home · End | Home·End는 열면서 첫·끝 항목으로 간다. |
| ↑ · ↓ · PageUp · PageDown · Home · End | 열린 목록에서 ↑↓는 한 칸, PageUp·PageDown은 열 칸, Home·End는 처음·끝으로 간다. |
| Enter · Space | Enter·Space로 고르고 닫는다. |
| Esc | Esc는 고르지 않고 닫는다(대화상자 안이면 대화상자는 닫히지 않는다). |
| Tab | Tab은 목록을 닫고 다음 칸으로 간다. |
| → | 한글은 첫소리로도 맞춘다(「ㅂ」→「보통」). |

이 부품 CSS가 읽는 색 토큰끼리의 쌍 5개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-3` / `surface`(밝음 5.75:1 · 어두움 6.55:1, 기준 4.5:1)이다.

## 행동

- 트리거를 누르면 목록이 열리고, 다시 누르거나 바깥을 누르면 닫힌다. 항목을 누르면 고르고 닫힌다. 포커스는 트리거에 남는다.
- 닫힌 트리거에서 ↓·↑·Enter·Space를 누르면 열린다. 열면 고른 항목이 활성이다. Home·End는 열면서 첫·끝 항목으로 간다.
- 열린 목록에서 ↑↓는 한 칸, PageUp·PageDown은 열 칸, Home·End는 처음·끝으로 간다. Enter·Space로 고르고 닫는다. Esc는 고르지 않고 닫는다(대화상자 안이면 대화상자는 닫히지 않는다). Tab은 목록을 닫고 다음 칸으로 간다.
- 글자를 치면 그 글자로 시작하는 항목으로 간다. 이어 치면 이어진 글자로 찾고, 같은 글자를 거듭 치면 그 글자로 시작하는 다음 항목으로 간다. 한글은 첫소리로도 맞춘다(「ㅂ」→「보통」). 닫힌 트리거에서 치면 열면서 찾는다.
- 활성 항목은 포커스가 아니라 `aria-activedescendant`로 가리킨다. 시트에서는 목록 자신이 포커스를 받는다.
- 고르면 스크립트가 원본의 값을 바꾸고, 원본에서 `input`, `change`가 차례로 올라온다. 같은 항목을 다시 고르면 이벤트가 나지 않는다.
- 원본을 스크립트로 바꿔도 트리거가 따라온다: `select.value = …`, `selectedIndex`, `option` 더하기·지우기, `option`의 `selected`·`label`·`hidden`·`disabled` 속성, 원본의 `disabled`·`aria-invalid` 속성, 폼 `reset`. 속성이 아니라 속성값(`option.selected = true`)을 바꾸고 `change`를 올리지 않았다면 `Cherrie.select.sync(select)`를 부른다.
- 원본의 `aria-invalid`는 한 박자 늦게(다음 마이크로태스크) 트리거에 옮겨진다. 같은 묶음에 틀린 칸이 남았는지 셀 때는 원본 칸만 센다(`[aria-invalid="true"]:not(.cherrie-select__trigger)`). `field-validate`가 그렇게 센다.
- 열린 트리거는 테두리 색을 바꾸지 않는다. 열린 것은 목록과 `aria-expanded`가 알린다. 틀린 칸은 열어도 빨간 테두리가 남는다.
- 꺼진 항목은 바탕 없이 옅은 글자(`text-disabled`)로만 보인다. 키보드·마우스가 가리키는 항목만 `surface-hover` 바탕이다. 손가락으로 연 시트는 가리키는 항목도 칠하지 않는다.
- 값이 빈 첫 항목(「선택해 주세요」)이 골라져 있으면 트리거 글자가 자리 글자처럼 옅다(`text-3`).
- 명령형: `Cherrie.select.open(select, { focus, sheet })`, `close(select)`, `sync(select)`. `focus: false`면 포커스를 옮기지 않고, `sheet: false`면 휴대폰에서도 팝업으로 연다.

## 움직임

목록은 Menu와 같다. 열림은 `duration-fast`·`scale-medium`에서, 닫힘은 `duration-quick`·`scale-tiny`로 간다. 휴대폰 시트는 BottomSheet 움직임을 따른다.

## 스크립트가 만드는 것

| 요소 | 하는 일 |
| --- | --- |
| 트리거 `button.cherrie-select.cherrie-select__trigger` | `role="combobox"`, `aria-haspopup="listbox"`, `aria-expanded`, `aria-controls`. 이름은 원본의 `label`(없으면 원본의 `aria-label`)을 잇는다. `disabled`·`aria-invalid`·`aria-describedby`·`required`(→`aria-required`)를 원본에서 따라 쓴다 |
| 목록 `div.cherrie-menu.cherrie-select__list[role="listbox"]` | 최상위 층(popover)에 뜨고 트리거 아래에 붙는다. 아래에 자리가 없으면 위로 뒤집힌다. 폭은 트리거보다 좁지 않다 |
| 항목 `div.cherrie-menu__item.cherrie-select__option[role="option"]` | Menu 항목과 같은 높이·글자·모서리. 고른 항목은 `aria-selected="true"`와 왼쪽 체크 표시, 꺼진 항목은 `aria-disabled="true"` |
| 휴대폰 시트 `dialog.cherrie-bottom-sheet.cherrie-select__sheet` | 640px 미만 손가락 화면(`pointer: coarse`)에서만 만든다. 제목은 칸 이름표, 본문은 같은 항목 목록(`cherrie-select__sheet-list`, 항목 48px). 시트 높이는 항목 수에 맞추고(`data-fit`), 화면 절반보다 길면 절반에서 멈춘다. 바닥 시트·시트 모양 대화상자(`data-sheet-form`을 단 `cherrie-overlay--sheet`)·서랍·휴대폰 메뉴 안의 칸은 시트를 겹쳐 쌓지 않고 팝업으로 연다. 시트의 id는 원본 `select`의 id에 `-sheet`를 붙여 짓는다(`role` → `role-sheet`). 시트 `id`에는 번호가 붙어, 같은 `id`의 칸을 다시 그려도 겹치지 않는다. 원본 `select`가 문서에서 빠지면 시트와 감시도 함께 정리된다 |

원본 `select`는 값·폼 제출·`required` 검사·`disabled`·`change` 이벤트의 원천으로 남는다. 트리거 아래에 투명하게 겹쳐 있고, 탭 순서와 낭독에서는 빠진다(`tabindex="-1"`, `aria-hidden="true"`). 이름표를 누르거나 폼 검사가 원본에 포커스를 주면 스크립트가 트리거로 넘긴다. 스크립트가 없으면 원본이 그대로 OS 목록을 연다.

## 관련

- 관련 부품(README 글에 나온 차례): [Menu](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Menu.md), [Radio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Radio.md), [Combobox](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Combobox.md), [MultiSelect](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/MultiSelect.md), [TextField](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TextField.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md), [BottomSheet](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/BottomSheet.md), [FilterBar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FilterBar.md), [DataTable](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/DataTable.md)
- 기초 규칙(이 부품이 읽는 토큰의 쪽): [간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md), [글자](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/type.md), [모서리](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/radius.md), [색](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/color.md), [움직임](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/motion.md), [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md), [접근성](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/accessibility.md)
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
