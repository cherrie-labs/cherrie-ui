# SegmentedControl

Cherrie 컴포넌트(분류: 동작). 값 하나를 고르는 알약 선택 칸. 고른 칸으로 흰 알약이 미끄러진다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=SegmentedControl>
- 원천: <https://yjun1806.github.io/armatura/components/SegmentedControl/README.md>, <https://yjun1806.github.io/armatura/components/SegmentedControl/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add SegmentedControl
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 22개(토큰 포함)와 스크립트 18개 · 아이콘 13개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 26.2KB · JS 약 69.1KB다(전체 압축판은 CSS 42.4KB · JS 167.0KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/copy-button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/example.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/page.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/eye.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/list-bullets.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/lock-simple.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/squares-four.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/text-align-center.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/text-align-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/text-align-right.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/users.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/example.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-runtime.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chat-panel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-float.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-composer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-copy-button.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-segmented.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-start.min.js"></script>
```

이 묶음에 든 아이콘: `caret-down`, `check`, `copy`, `eye`, `list-bullets`, `lock-simple`, `squares-four`, `text-align-center`, `text-align-left`, `text-align-right`, `trash`, `users`, `warning-circle`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `avatar.css`, `button.css`, `chart.css`, `chat.css`, `code-block.css`, `copy-button.css`, `diagram.css`, `example.css`, `icon.css`, `mermaid.css`, `page.css`, `prose.css`, `segmented.css`, `skeleton.css`, `table.css`, `tabs.css`, `text.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `chart.js`, `chat.js`, `code-block.js`, `diagram-render.js`, `example.js`, `h-chart.js`, `h-chat-panel.js`, `h-chat.js`, `h-composer.js`, `h-copy-button.js`, `h-float.js`, `h-runtime.js`, `h-segmented.js`, `h-start.js`, `mermaid.js`. 아이콘: `caret-down`, `check`, `copy`, `eye`, `list-bullets`, `lock-simple`, `squares-four`, `text-align-center`, `text-align-left`, `text-align-right`, `trash`, `users`, `warning-circle`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 두세 개 안에서 값을 고를 때: 월간·연간, 목록·바둑판, 공개 범위. `radiogroup`이다.

### 쓰지 않을 때

- 같은 자리에서 보는 내용을 바꾸는 일은 `Tabs`의 분할 단추(`cherrie-tabs--segmented`)다. 탭은 아래의 패널을 바꾸고, SegmentedControl은 **값**을 바꾼다. 폼이나 필터 줄에 놓이면 이쪽이다.
- 선택지가 넷을 넘거나 글자가 길면 `Select`나 `Radio`로 간다.
- 켜고 끄는 선택지 둘이면 `Switch`나 `ToggleButton`이 맞다.

## 마크업

```html
<div class="cherrie-segmented" data-cherrie="segmented" role="radiogroup" aria-label="청구 주기">
  <span class="cherrie-segmented__thumb" data-cherrie-part="thumb" aria-hidden="true"></span>
  <label class="cherrie-segmented__item">
    <input class="cherrie-segmented__input" type="radio" name="cycle" value="month" checked><span>월간</span>
  </label>
  <label class="cherrie-segmented__item">
    <input class="cherrie-segmented__input" type="radio" name="cycle" value="year"><span>연간</span>
  </label>
</div>
```

- 아이콘만: 라벨에 `cherrie-segmented__item--icon`, 이름은 `input`의 `aria-label`. 아이콘과 글자를 같이 넣어도 된다.
- 크기: 기본(밀도 역할 `control-h`. `compact` 32 · `regular`·`spacious` 40) · `cherrie-segmented--sm`(`control-sm`). 높이는 틀 바깥 높이다. 한 줄을 채우려면 `cherrie-segmented--block`.
- 바깥 틀은 선이 없다. 옅은 바탕(`surface-sunken`)과 `radius-md` 모서리로만 묶고, 고른 칸은 그 위에 그림자(`shadow-sm`)를 단 알약으로 뜬다. 진한 틀 선이 다른 면과 따로 논다는 사용자 의견으로 선을 뺐다(2026-12-06).
- 틀 바탕이 놓인 바탕과 같으면 틀이 사라진다. 앱 틀 옆 띠(`bg-side`)·`cherrie-sidebar`·`cherrie-card--sunken`·표 펼친 행 안에서는 틀이 한 단계 진한 `surface-pressed`가 된다. 그 밖의 옅은 바탕(`bg-subtle`·`surface-sunken`) 위에 둘 때는 `cherrie-segmented--on-sunken`을 단다. `check_contrast.py`가 틀과 바탕이 같아지는 조합을 막는다.
- 고른 칸은 `text` 글자에 600, 안 고른 칸은 `text-2`다. 굵기가 바뀌어 칸 폭이 늘면 스크립트가 알약을 다시 잰다.
- 쪽 안 거르기(세로 쌓기 `cherrie-stack` 바로 안)는 내용 폭이다. 줄 폭으로 늘어나지 않는다.
- 알약 바탕은 `control-selected`다. 밝은 테마에서는 흰색, 어두운 테마에서는 틀(`surface-sunken`)보다 밝은 `neutral-700`이라 어느 테마에서나 고른 칸이 틀과 갈린다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. `aria-*`·`role` 같은 속성은 위 「마크업」과 같게 주고, 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

```jsx
import { SegmentedControl } from "cherrie/react";

<SegmentedControl>
  <SegmentedControl.Root>
    <SegmentedControl.Item>
      <SegmentedControl.Input />
    </SegmentedControl.Item>
  </SegmentedControl.Root>
</SegmentedControl>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<SegmentedControl.Root>` | `div` | `cherrie-segmented` | `size?: "sm"` · `block?: boolean` · `onSunken?: boolean` | 알약 자리(--_x·--_w)는 헤드리스의 measure 효과가 적는다 |
| `<SegmentedControl.Item>` | `label` | `cherrie-segmented__item` | `iconOnly?: boolean` |  |
| `<SegmentedControl.Input>` | `input` | `cherrie-segmented__input` | 없음 |  |

공급자(`<SegmentedControl>`)는 DOM을 그리지 않고 상태를 쥔다.

- 제어 값: `value` · `defaultValue` · `onValueChange`. 값 prop(`value`)을 주면 제어 모드이고, 사용자가 조작하면 요청만 온다(`onValueChange`).
- 명령형 API: `value()` · `set()`. 공급자 `apiRef`로 받거나 공급자 안에서 `SegmentedControl.useApi()`로 읽는다.
- 사건: 이 문서의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).
- 모양 없이 행동만 쓰려면 `SegmentedControl.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 [헤드리스 층](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/headless.md)에 있다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://yjun1806.github.io/armatura/components/SegmentedControl/preview.html?example=<이름>`을 연다.

### 글자만

누르면 알약이 미끄러진다. 방향키도 된다

```html
<div class="cherrie-segmented" data-cherrie="segmented" role="radiogroup" aria-label="청구 주기">
  <span class="cherrie-segmented__thumb" data-cherrie-part="thumb" aria-hidden="true"></span>
  <label class="cherrie-segmented__item">
    <input class="cherrie-segmented__input" type="radio" name="cycle" value="월간" checked>
    <span>월간</span>
  </label>
  <label class="cherrie-segmented__item">
    <input class="cherrie-segmented__input" type="radio" name="cycle" value="연간">
    <span>연간</span>
  </label>
  <label class="cherrie-segmented__item">
    <input class="cherrie-segmented__input" type="radio" name="cycle" value="평생">
    <span>평생</span>
  </label>
</div>
```

### 아이콘만 · 작은 크기

아이콘만 (이름은 aria-label) · 작은 크기

```html
<div class="cherrie-cluster cherrie-cluster--12">
  <div class="cherrie-segmented" data-cherrie="segmented" role="radiogroup" aria-label="보기 방식">
    <span class="cherrie-segmented__thumb" data-cherrie-part="thumb" aria-hidden="true"></span>
    <label class="cherrie-segmented__item cherrie-segmented__item--icon">
      <input class="cherrie-segmented__input" aria-label="목록" type="radio" name="view" value="list" checked>
      <i class="cherrie-icon" data-icon="list-bullets"></i>
    </label>
    <label class="cherrie-segmented__item cherrie-segmented__item--icon">
      <input class="cherrie-segmented__input" aria-label="바둑판" type="radio" name="view" value="grid">
      <i class="cherrie-icon" data-icon="squares-four"></i>
    </label>
  </div>
  <div class="cherrie-segmented cherrie-segmented--sm" data-cherrie="segmented" role="radiogroup" aria-label="글자 정렬">
    <span class="cherrie-segmented__thumb" data-cherrie-part="thumb" aria-hidden="true"></span>
    <label class="cherrie-segmented__item cherrie-segmented__item--icon">
      <input class="cherrie-segmented__input" aria-label="왼쪽 정렬" type="radio" name="seg-align" value="left" checked>
      <i class="cherrie-icon" data-icon="text-align-left"></i>
    </label>
    <label class="cherrie-segmented__item cherrie-segmented__item--icon">
      <input class="cherrie-segmented__input" aria-label="가운데 정렬" type="radio" name="seg-align" value="center">
      <i class="cherrie-icon" data-icon="text-align-center"></i>
    </label>
    <label class="cherrie-segmented__item cherrie-segmented__item--icon">
      <input class="cherrie-segmented__input" aria-label="오른쪽 정렬" type="radio" name="seg-align" value="right">
      <i class="cherrie-icon" data-icon="text-align-right"></i>
    </label>
  </div>
</div>
```

### 아이콘과 글자 · 꺼진 칸

```html
<div class="cherrie-segmented" data-cherrie="segmented" role="radiogroup" aria-label="공개 범위">
  <span class="cherrie-segmented__thumb" data-cherrie-part="thumb" aria-hidden="true"></span>
  <label class="cherrie-segmented__item">
    <input class="cherrie-segmented__input" type="radio" name="scope" value="me" checked>
    <i class="cherrie-icon" data-icon="lock-simple"></i><span>나만</span>
  </label>
  <label class="cherrie-segmented__item">
    <input class="cherrie-segmented__input" type="radio" name="scope" value="team">
    <i class="cherrie-icon" data-icon="users"></i><span>팀</span>
  </label>
  <label class="cherrie-segmented__item">
    <input class="cherrie-segmented__input" type="radio" name="scope" value="all" disabled>
    <i class="cherrie-icon" data-icon="eye"></i><span>전체</span>
  </label>
</div>
```

### 한 줄을 채우는 변형

```html
<div class="cherrie-segmented cherrie-segmented--block" data-cherrie="segmented" role="radiogroup" aria-label="기간">
  <span class="cherrie-segmented__thumb" data-cherrie-part="thumb" aria-hidden="true"></span>
  <label class="cherrie-segmented__item">
    <input class="cherrie-segmented__input" type="radio" name="term" value="7" checked>
    <span>7일</span>
  </label>
  <label class="cherrie-segmented__item">
    <input class="cherrie-segmented__input" type="radio" name="term" value="30">
    <span>30일</span>
  </label>
  <label class="cherrie-segmented__item">
    <input class="cherrie-segmented__input" type="radio" name="term" value="90">
    <span>90일</span>
  </label>
</div>
```

### 넘침

항목이 칸보다 넓으면 옆으로 밀리고, 더 있는 쪽 끝 24px 을 흐린다. 고른 칸 표시는 글꼴이 바뀌어도 칸에 맞는다(ResizeObserver)

```html
<div style="width:300px;max-width:100%">
  <div class="cherrie-segmented" data-cherrie="segmented" role="radiogroup" aria-label="주문 단계">
    <span class="cherrie-segmented__thumb" data-cherrie-part="thumb" aria-hidden="true"></span>
    <label class="cherrie-segmented__item">
      <input class="cherrie-segmented__input" type="radio" name="seg-over" value="0" checked>
      <span>전체 1,240</span>
    </label>
    <label class="cherrie-segmented__item">
      <input class="cherrie-segmented__input" type="radio" name="seg-over" value="1">
      <span>결제 완료 32</span>
    </label>
    <label class="cherrie-segmented__item">
      <input class="cherrie-segmented__input" type="radio" name="seg-over" value="2">
      <span>출고 준비 18</span>
    </label>
    <label class="cherrie-segmented__item">
      <input class="cherrie-segmented__input" type="radio" name="seg-over" value="3">
      <span>배송 중 54</span>
    </label>
    <label class="cherrie-segmented__item">
      <input class="cherrie-segmented__input" type="radio" name="seg-over" value="4">
      <span>배송 완료 1,130</span>
    </label>
    <label class="cherrie-segmented__item">
      <input class="cherrie-segmented__input" type="radio" name="seg-over" value="5">
      <span>취소 6</span>
    </label>
  </div>
</div>
```

## 소비자가 주는 것

- 그룹 이름(`aria-label`)과 `name`·`value`.
- 시작 선택(`checked`). 늘 하나는 골라져 있어야 한다.
- 선택이 바뀌었을 때 화면이 할 일.

## 해야 할 것

- 칸 글자는 한두 낱말로 짧게 쓴다.
- 아이콘만 쓸 때는 `aria-label`을 단다.

```html
<div class="cherrie-segmented" data-cherrie="segmented" role="radiogroup" aria-label="보기">
  <span class="cherrie-segmented__thumb" data-cherrie-part="thumb" aria-hidden="true"></span>
  <label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="dd-sg-a" checked><span>목록</span></label>
  <label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="dd-sg-a"><span>보드</span></label>
  <label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="dd-sg-a"><span>달력</span></label>
</div>
```

## 하지 말 것

- 칸마다 내용 패널을 달지 않는다. 그건 `Tabs`다.
- 아무것도 고르지 않은 상태를 만들지 않는다.
- 알약을 `width`로 움직이는 코드를 더하지 않는다.

```html
<div class="cherrie-stack cherrie-stack--12" style="inline-size: min(100%, 280px)">
<div class="cherrie-segmented" data-cherrie="segmented" role="radiogroup" aria-label="보기">
  <span class="cherrie-segmented__thumb" data-cherrie-part="thumb" aria-hidden="true"></span>
  <label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="dd-sg-b" checked><span>개요</span></label>
  <label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="dd-sg-b"><span>멤버</span></label>
  <label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="dd-sg-b"><span>설정</span></label>
</div>
  <div class="cherrie-card"><div class="cherrie-card__body">프로젝트 개요 내용 …</div></div>
</div>
```

## 좁은 폭

### 좁은 폭과 넘침

- 칸은 글자 폭 + 같은 좌우 여백이다. 같은 폭이 필요하면 `--block`(칸 폭이 같고 전체 폭)을 쓴다.
- 칸이 넘치면 마지막 칸 뒤에 여백이 생기고, 더 있는 쪽 끝이 24px 흐려진다(`data-overflow-start`·`data-overflow-end`, 코어 스크립트가 잰다). 고른 칸은 스크립트가 보이는 자리로 스크롤한다.
- 640px 미만에서 쪽 안 거르기(`cherrie-stack` 바로 안)가 넘치거나, 바로 다음 형제가 목록·표(`cherrie-datatable`·`cherrie-table-wrap`·`cherrie-list`·`cherrie-row-list`)이면 화면 끝까지 밀린 띠가 된다. 목록 바로 위라면 칸이 넘치지 않아도 띠다. 조건은 바로 다음 형제일 때만이다 — 합계 글처럼 다른 요소가 사이에 있으면 상자로 남으므로, 그런 글은 분할 선택 위에 둔다.
- 띠는 쪽 여백(`--cherrie-page-gutter`)만큼 음수 여백을 쓴다. 안쪽 시작 여백은 쪽 여백에서 칸 좌우 여백(`--_pad-x`, 기본 12px, `--sm` 8px)을 뺀 값이라, 칸 상자가 아니라 첫 칸 글자가 쪽 제목과 같은 선(16)에서 시작한다. 끝 여백은 흐림만큼(24px) 둔다. 띠가 된 줄은 좌우 테두리·모서리·위아래 선이 없다.
- 칸 좌우 여백을 줄이려면 칸에 `padding-inline`을 주지 말고 분할 선택 요소에 `--_pad-x`를 둔다(예: `#groups { --_pad-x: 6px }`). 칸 padding을 직접 바꾸면 띠 시작 여백 계산과 어긋나 첫 칸 글자가 쪽 여백선에서 벗어난다.
- 카드·대화상자·서랍·시트·팝오버·앱 틀 상세 안, 그리고 자신이나 조상에 `data-bleed="off"`를 단 줄은 밀리지 않는다. 제목 줄·도구 줄에 놓인 작은 분할 선택(차트/표, 목록/보드)은 세로 쌓기 바로 안이 아니라 상자 그대로다.
- 알약 자리(`--_x`·`--_w`)는 고른 칸의 실제 자리와 소수점 폭이다. 틀과 칸을 `ResizeObserver`로 보고, 칸이 다시 그려지거나 새로 들어오면 `MutationObserver`가 새 칸을 관찰에 넣고 다시 잰다. Pretendard가 늦게 들어오거나 「전체 1,192」처럼 건수 글자가 바뀌어도 알약이 고른 칸에 맞는다.

### 좁은 폭·손가락 화면

- 손가락 화면(`pointer: coarse`)과 640px 미만 화면에서 틀 높이는 기본·`--sm`·도구 줄 안 모두 44px다. 넓은 화면에서는 기본 40px, `--sm`과 도구 줄 안은 32px다.
- 누르는 칸은 97%(`scale-medium`)로 줄어든다. 움직임 줄이기 설정에서는 줄지 않고, 흰 알약도 미끄러지지 않고 바로 옮겨 간다.
- 칸 글자의 hover 색은 마우스가 있는 화면에만 생긴다.
- 고대비 모드(`forced-colors: active`)에서 고른 칸은 `SelectedItem` 윤곽, 포커스는 `Highlight` 윤곽이다.

## 접근성

| 키 | 동작 |
| --- | --- |
| 방향키 · Tab | 실제 `radio` 입력이라 방향키 이동·Tab 한 번 정지·폼 제출이 브라우저 그대로다. |

이 부품 CSS가 읽는 색 토큰끼리의 쌍 3개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-2` / `surface-sunken`(밝음 9.67:1 · 어두움 11.31:1, 기준 4.5:1)이다.

## 행동

- 실제 `radio` 입력이라 방향키 이동·Tab 한 번 정지·폼 제출이 브라우저 그대로다.
- 바뀌면 `cherrie-segmented:change`(`detail.value`)가 오른다. 일반 `change`도 그대로 오른다.
- 명령형: `Cherrie.get(뿌리).value()`(고른 값, 없으면 `null`) · `Cherrie.get(뿌리).set(값)`. `set`은 이벤트를 내지 않는다.

## 움직임

- 알약이 고른 칸으로 미끄러진다: `duration-fast`, `ease-smooth-out`(transitions.dev의 탭 이동). 처음 자리는 움직임 없이 잡는다.

## 관련

- 관련 부품(README 글에 나온 차례): [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md), [Select](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Select.md), [Radio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Radio.md), [Switch](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Switch.md), [ToggleButton](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ToggleButton.md)
- 기초 규칙(이 부품이 읽는 토큰의 쪽): [간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md), [그림자](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/shadow.md), [글자](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/type.md), [모서리](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/radius.md), [색](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/color.md), [움직임](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/motion.md), [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md), [접근성](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/accessibility.md)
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
