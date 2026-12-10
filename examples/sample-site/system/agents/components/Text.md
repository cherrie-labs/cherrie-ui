# Text

Cherrie 컴포넌트(분류: 내용). 본문 글자의 크기·색·굵기와 줄 자르기, 형광 강조. 날짜·숫자를 같은 꼴로 만드는 `Cherrie.format`도 이 폴더의 규칙이다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=Text>
- 원천: <https://yjun1806.github.io/armatura/components/Text/README.md>, <https://yjun1806.github.io/armatura/components/Text/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add Text
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 34개(토큰 포함)와 스크립트 19개 · 아이콘 10개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 35.1KB · JS 약 53.8KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/card.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/cluster.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `avatar.css`, `bottom-sheet.css`, `button.css`, `card.css`, `chart.css`, `chat.css`, `cluster.css`, `code-block.css`, `context-menu.css`, `diagram.css`, `dialog.css`, `drawer.css`, `field.css`, `filter-bar.css`, `icon.css`, `listbox.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `multi-select.css`, `prose.css`, `segmented.css`, `select.css`, `skeleton.css`, `spinner.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `03-listbox.js`, `bottom-sheet.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `filter-bar.js`, `mermaid-actions.js`, `mermaid.js`, `multi-select.js`, `select.js`. 아이콘: `arrow-down`, `arrow-left`, `caret-down`, `check`, `copy`, `funnel`, `plus`, `trash`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 문단, 보조 설명, 메타 정보처럼 읽는 글을 놓을 때 쓴다.
- 한두 문단의 화면 문구는 이 클래스를 쓴다.

### 쓰지 않을 때

- 읽는 긴 글(글 본문·약관)은 `Markdown`·`cherrie-prose`가 맡는다.

## 마크업

```html
<p class="cherrie-text cherrie-text--lg">읽는 글은 큰 본문이다.</p>
<p class="cherrie-text cherrie-text--sm cherrie-text--muted">최대 10MB까지 올릴 수 있습니다.</p>
<p class="cherrie-text cherrie-text--clamp-2">두 줄까지만 보인다 …</p>
<p class="cherrie-text">검색어 <mark class="cherrie-mark">결제</mark> 강조</p>
```

- 크기: 기본 `body`(14px) · `--lg`(16px) · `--sm`(13px) · `--caption`(12px).
- 색: `--muted`(`text-2`) · `--subtle`(`text-3`) · `--danger` · `--success`. 상태 색은 낱말이나 아이콘과 같이 쓴다.
- 굵기: `--medium` · `--strong`.
- 자르기: `--truncate`(한 줄 말줄임) · `--clamp-2` · `--clamp-3`. 자른 글은 전체를 화면에서 볼 길(펼치기, 누르면 열리는 상세)을 둔다. 전체를 `title` 말풍선에만 두지 않는다. 손가락 화면에는 마우스 올림이 없다.
- `--tabular`는 자릿수를 맞춘다. 숫자가 위아래로 놓일 때 쓴다. `--prose`는 `prose-max`에서 멈춘다.
- `cherrie-mark`는 `accent-soft` 바탕의 강조다. 검색어 표시에 쓴다.
- `--meta`는 가운뎃점으로 잇는 메타 줄(글쓴이 · 시각 · 조회 수, 번호 · 담당)이다. 항목마다 요소 하나로 감싸고 「 · 」 글자는 쓰지 않는다. 점은 스타일이 항목 앞에 그리고, 줄 첫머리 항목의 점은 숨긴다. 그래서 줄 끝에 「·」가 매달리지 않고, 남은 폭이 모자란 항목은 통째로 다음 줄로 넘어간다(「담당 / 선이안」으로 갈리지 않는다). 점은 화면 낭독기가 읽지 않는다. 다른 부품의 메타 글자(`cherrie-card__meta`, `cherrie-list__description`)에 함께 단다.

```html
<p class="cherrie-text cherrie-text--sm cherrie-text--muted cherrie-text--meta"><span>골목고양이</span><span>1시간 전</span><span>조회 141</span></p>
<div class="cherrie-card__meta cherrie-text--meta"><span>APP-139</span><span>결제 개편</span><span>담당 선이안</span></div>
```

- 글 문단은 `cherrie-root` 아래에서 `text-wrap-style: pretty`다. 마지막 줄에 「주세요.」 같은 한 어절만 남지 않게 앞 줄 끝을 조금 당긴다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. `aria-*`·`role` 같은 속성은 위 「마크업」과 같게 주고, 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

```jsx
import { Text } from "cherrie/react";

<Text>…</Text>
```

```jsx
<Text.Style>…</Text.Style>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<Text>` | `p` | `cherrie-text` | `size?: "sm" \| "lg" \| "caption"` · `tone?: "muted" \| "subtle" \| "danger" \| "success"` · `weight?: "medium" \| "strong"` · `meta?: boolean` · `truncate?: boolean` · `tabular?: boolean` · `prose?: boolean` · `clamp?: "2" \| 2 \| "3" \| 3` |  |
| `<Text.Style>` | `span` | 없음 | `tone?: "muted" \| "subtle" \| "danger" \| "success"` · `weight?: "medium" \| "strong"` · `meta?: boolean` · `tabular?: boolean` | 기본 글꼴 클래스 없이 글자 꾸밈만 입힌다(다른 부품 요소에 얹는 용도) |

행동이 없는 부품이라 공급자가 없다. 부위는 모두 그 태그의 네이티브 prop을 받고, `as`로 태그를 바꾼다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://yjun1806.github.io/armatura/components/Text/preview.html?example=<이름>`을 연다.

### 크기와 색

```html
<div class="cherrie-card cherrie-card--compact">
  <p class="cherrie-text cherrie-text--lg">읽는 글은 큰 본문입니다. 주문하신 상품이 오늘 출발합니다.</p>
  <p class="cherrie-text">기본 본문입니다. 변경 사항은 저장하면 바로 반영됩니다.</p>
  <p class="cherrie-text cherrie-text--sm cherrie-text--muted">보조 설명입니다. 최대 10MB까지 올릴 수 있습니다.</p>
  <p class="cherrie-text cherrie-text--caption cherrie-text--subtle cherrie-text--meta"><span>메타 정보</span><span><time datetime="2026-10-15T16:46">10-15 16:46</time></span></p>
  <p class="cherrie-text cherrie-text--sm cherrie-text--danger">카드 번호가 맞지 않습니다. 숫자를 다시 확인해 주세요.</p>
  <p class="cherrie-text cherrie-text--sm cherrie-text--success">저장했습니다.</p>
  <p class="cherrie-text"><span class="cherrie-text--medium">중간 굵기</span> · <span class="cherrie-text--strong">진한 글씨</span> · 검색어 <mark class="cherrie-mark">결제</mark> 강조</p>
</div>
```

### 줄 수 자르기

한 줄 · 두 줄 · 세 줄

```html
<div class="cherrie-card cherrie-card--compact">
  <p class="cherrie-text cherrie-text--truncate">한 줄만 보이고 넘치면 끝에 말줄임표가 붙는 긴 제목입니다</p>
  <p class="cherrie-text cherrie-text--clamp-2">두 줄까지만 보입니다. 배송이 늦어질 때는 알림으로 안내하며, 도착 예정일은 주문 상세에서 바뀐 날짜로 다시 확인할 수 있습니다.</p>
  <p class="cherrie-text cherrie-text--clamp-3">세 줄까지만 보입니다. 배송이 늦어질 때는 알림으로 안내하며, 도착 예정일은 주문 상세에서 바뀐 날짜로 다시 확인할 수 있습니다. 문의가 필요하면 고객센터로 연락해 주세요. 영업일 기준 하루 안에 답변합니다.</p>
</div>
```

### 숫자 정렬 (tabular)

자릿수가 같은 폭이라 오른쪽 끝이 맞는다

```html
<div class="cherrie-card cherrie-card--compact">
  <div class="cherrie-cluster cherrie-cluster--between"><span class="cherrie-text">8월 주문</span><span class="cherrie-text cherrie-text--tabular">1,111건</span></div>
  <div class="cherrie-cluster cherrie-cluster--between"><span class="cherrie-text">9월 주문</span><span class="cherrie-text cherrie-text--tabular">8,888건</span></div>
  <div class="cherrie-cluster cherrie-cluster--between"><span class="cherrie-text">10월 주문</span><span class="cherrie-text cherrie-text--tabular">12,000건</span></div>
</div>
```

### Cherrie.format 결과표

입력을 바꾸면 결과가 바뀐다

```html
<div class="cherrie-card cherrie-card--compact">
  <div class="cherrie-cluster cherrie-cluster--16 cherrie-cluster--bottom">
    <div class="cherrie-field cherrie-field--medium">
      <label class="cherrie-field__label" for="format-n">숫자</label>
      <input id="format-n" class="cherrie-input" type="number" value="1234567.891">
    </div>
    <div class="cherrie-field cherrie-field--medium">
      <label class="cherrie-field__label" for="format-d">시각</label>
      <input id="format-d" class="cherrie-input" type="datetime-local">
    </div>
  </div>
  <div class="cherrie-table-wrap">
    <table class="cherrie-table cherrie-table--compact">
      <caption class="cherrie-sr-only">형식 함수 결과표</caption>
      <thead>
        <tr>
          <th scope="col">호출</th>
          <th scope="col">결과</th>
        </tr>
      </thead>
      <tbody id="format-out"></tbody>
    </table>
  </div>
</div>
<script>
  (() => {
    const n = document.getElementById("format-n"), d = document.getElementById("format-d");
    /* 시각 칸의 처음 값: 지금보다 3시간 20분 전(상대 시각 결과가 「3시간 전」으로 보인다) */
    const t = new Date(Date.now() - 3 * 3600 * 1000 - 20 * 60 * 1000);
    t.setSeconds(0, 0);
    d.value = new Date(t.getTime() - t.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    const esc = v => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;");
    function rows() {
      const f = Cherrie.format, x = Number(n.value), v = d.value;
      const list = [
        ["number(n)", f.number(x)], ["number(n, {decimals: 2})", f.number(x, { decimals: 2 })],
        ["percent(0.256, {decimals: 1})", f.percent(0.256, { decimals: 1 })],
        ["currency(n, \"KRW\")", f.currency(x, "KRW")], ["currency(n, \"USD\")", f.currency(x, "USD")],
        ["bytes(n)", f.bytes(x)], ["duration(n)", f.duration(x)],
        ["compact(n)", f.compact(x)], ["compact(n, {locale:\"en\"})", f.compact(x, { locale: "en" })], ["compact(n, {style:\"latin\", trim:true})", f.compact(x, { style: "latin", trim: true })],
        ["date(v, \"short\")", f.date(v, "short")], ["date(v, \"datetime\")", f.date(v, "datetime")],
        ["date(v, \"full\")", f.date(v, "full")], ["date(v, \"long\")", f.date(v, "long")],
        ["date(v, \"time\")", f.date(v, "time")], ["relative(v)", f.relative(v)], ["number(\"abc\")", f.number("abc")]
      ];
      document.getElementById("format-out").innerHTML = list.map(r => `<tr><td><code class="cherrie-code">${esc(r[0])}</code></td><td class="cherrie-text--tabular">${esc(r[1]).replace(/\d{4}-\d{2}-\d{2}(?: \d{2}:\d{2})?|\d{2}-\d{2} \d{2}:\d{2}/g, "<time>$&</time>")}</td></tr>`).join("");
    }
    n.addEventListener("input", rows);
    d.addEventListener("input", rows);
    rows();
  })();
</script>
```

## 소비자가 주는 것

- 글. 숫자와 날짜는 데이터에서 `Cherrie.format`으로 만든다.

## 해야 할 것

- 줄을 자르는 곳은 부모 너비를 정해 준다.
- 색은 의미 토큰이 입혀 준다. 낱말이 상태를 말하게 둔다.

```html
<div style="inline-size: min(100%, 200px)">
  <p class="cherrie-text cherrie-text--clamp-2">주문하신 상품이 오늘 출발합니다. 도착 예정은 내일 오후이고, 받는 분이 없으면 문 앞에 둡니다.</p>
</div>
```

## 하지 말 것

- 연한 `--subtle`로 꼭 읽어야 할 문장을 쓰지 않는다. 메타 정보용이다.
- 새 글자 크기를 만들지 않는다. 위 네 크기에서 고른다.
- 화면마다 `toLocaleString`으로 날짜를 따로 짜지 않는다.

```html
<p class="cherrie-text cherrie-text--sm cherrie-text--subtle" style="margin: 0">결제가 실패했습니다. 카드를 바꿔 주세요.</p>
```

## 좁은 폭

README에 좁은 폭 절이 없다. 공통 규칙은 [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md)와 [간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)를 따른다. 390px에서 가로 넘침이 없어야 한다.

## 접근성

이 부품 CSS가 읽는 색 토큰끼리의 쌍 10개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-3` / `bg`(밝음 5.75:1 · 어두움 7.83:1, 기준 4.5:1)이다.

## 날짜·숫자는 한 함수에서

화면에 보이는 날짜·숫자는 손으로 짜지 않고 `Cherrie.format`에서 만든다. 로캘은 `ko-KR`, 시간대는 실행 환경이고 `Cherrie.format.setLocale(locale, timeZone)`로 바꾼다. 잘못된 값은 「—」이다. 이 폴더의 미리보기 하단에 결과표가 있다.

| 호출 | 결과 |
| --- | --- |
| `date(v, "short")` · `"datetime"` · `"full"` · `"long"` · `"time"` | `10-17` · `10-17 14:30` · `2026-10-17 14:30` · `2026년 10월 17일` · `14:30` |
| `relative(v, now?)` | 하루 안은 `방금` · `3분 전` · `2시간 전`(미래는 `3분 후`). 하루가 넘으면 과거·미래 모두 `day`와 같은 날짜다. 하루 안 글자는 영어 로캘에서도 한국어다 |
| `day(v, now?)` | `12월 3일`. 해가 다르면 `2025년 12월 3일`. 영어 화면은 `Dec 3`·`Dec 3, 2025` |
| `number(n, {decimals})` · `percent(n, {decimals})` | `1,284` · `25.6%`(n 은 비율, 0.256) |
| `currency(n, "KRW")` | `12,000원`. 그 밖의 통화는 Intl 통화 꼴 |
| `compact(n, {locale, style, decimals, trim})` | 큰 수 줄임. 한국어 `1.2만`·`3.5억`·`1.5조`, 영어 `1.2K`·`10.0K`·`2.5M`·`3.2B`. 기본 소수 한 자리, `trim: true` 면 `10K`. 반올림으로 단위가 넘어가면 올린다(999,950 → `1.0M`). `style: "latin"`은 한국어 화면에서도 K·M |
| `bytes(n)` · `duration(ms)` | `1.2MB`(1024 기준, 소수 한 자리, `.0`은 뗀다) · `1시간 5분` · `3분 20초` |

## 관련

- 관련 부품(README 글에 나온 차례): [Markdown](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Markdown.md)
- 기초 규칙(이 부품이 읽는 토큰의 쪽): [간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md), [글자](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/type.md), [모서리](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/radius.md), [색](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/color.md), [접근성](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/accessibility.md)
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
