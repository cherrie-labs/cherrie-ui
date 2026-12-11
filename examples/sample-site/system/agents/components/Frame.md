# Frame

Cherrie 컴포넌트(분류: 배치). 화면을 머리·탐색·목록·본문·옆 칸·아래 줄 여섯 영역으로 나누는 영역 틀이다. 영역을 격자 하나에 놓고 접기·스크롤·붙기·겹침 순서를 틀이 한 번만 계산한다. 배치마다 다른 것은 「영역이 어느 칸에 걸치나」 한 값뿐이다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/component.html?name=Frame>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/components/Frame/README.md>, <https://cherrie-labs.github.io/cherrie-ui/components/Frame/preview.html>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx @cherrie-labs/ui add Frame
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx @cherrie-labs/ui docs <부품>`으로도 읽는다.

React 앱은 `npm i @cherrie-labs/ui` 뒤 진입 파일에서 `import "@cherrie-labs/ui/css";`로 CSS를 한 번 불러오고 `@cherrie-labs/ui/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 17개(토큰 포함)와 스크립트 5개 · 아이콘 5개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 19.3KB · JS 약 26.9KB다(전체 압축판은 CSS 42.4KB · JS 168.7KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/cherrie-labs/cherrie-ui/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/tokens.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/00-base.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/button.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/cluster.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/frame.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/grid.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/heading.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/icon.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/lines.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/list.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/page.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/sidebar.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/stack.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/stat.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/table.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/text.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/00-core.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/calendar-blank.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/check-square.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/house.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/list.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-runtime.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-frame.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-start.min.js"></script>
```

이 묶음에 든 아이콘: `arrow-left`, `calendar-blank`, `check-square`, `house`, `list`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx @cherrie-labs/ui add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Cherrie: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

부품을 여럿 쓰면 부품마다 줄을 따로 넣지 않고 한 묶음으로 합친다. 각 부품 짝 문서의 묶음 주소에서 쉼표로 가른 `gh/…` 항목을 모아 같은 항목은 한 번만 두고, CSS 는 `tokens.min.css`를 맨 앞에 두고 나머지 `css/…`를 파일 이름 차례로, JS 는 `js/00-core.min.js`, `icons/…`(이름 차례), `js/01-icons.min.js`, 나머지 `js/…`(파일 이름 차례) 순으로 잇는다. 한 주소가 8,000자를 넘으면 차례를 지킨 채 두 주소로 나눠 `<link>`·`<script>`를 한 줄씩 더 둔다. CSS 와 JS 를 한 주소에 섞지 않는다(jsDelivr 가 400 을 돌려준다).

전체 파일은 시험하거나 여러 부품을 넓게 쓸 때 부른다. 공개 주소는 저장소 `main`을 내보내므로 PR이 병합될 때마다 바뀐다. 제품에는 판을 고정한 주소를 부르거나 그 판의 파일을 내려받는다.

판은 `v0.2.<N>` 꼴이고, PR이 병합될 때마다 N이 하나씩 오른다. 판 목록과 판마다 바뀐 내용은 <https://github.com/cherrie-labs/cherrie-ui/releases>에 있다. 판 고정 주소의 `<N>`에 고른 판 번호를 넣는다. 내려받으려면 `curl -fsSLO https://github.com/cherrie-labs/cherrie-ui/releases/download/v0.2.<N>/cherrie.min.css`(스크립트는 `cherrie.min.js`, 주석이 있는 원본은 `.min`을 뺀 이름)로 그 판의 릴리스 파일을 받는다. 릴리스 파일은 첫 줄에 판 머리(`/* Cherrie @v0.2.<N> …`)가 찍혀 있다.

| 무엇 | 공개 주소(시험용) | 판 고정 주소(제품용) | 원본 저장소 안 경로 |
| --- | --- | --- | --- |
| CSS(토큰 포함) | https://cherrie-labs.github.io/cherrie-ui/dist/cherrie.css | https://cdn.jsdelivr.net/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/cherrie.css | `dist/cherrie.css` |
| 스크립트 | https://cherrie-labs.github.io/cherrie-ui/dist/cherrie.js | https://cdn.jsdelivr.net/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/cherrie.js | `dist/cherrie.js` |
| CSS 압축판(토큰 포함, 주석·빈칸 없음) | https://cherrie-labs.github.io/cherrie-ui/dist/cherrie.min.css | https://cdn.jsdelivr.net/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/cherrie.min.css | `dist/cherrie.min.css` |
| 스크립트 압축판 | https://cherrie-labs.github.io/cherrie-ui/dist/cherrie.min.js | https://cdn.jsdelivr.net/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/cherrie.min.js | `dist/cherrie.min.js` |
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

한 쪽 화면은 쪽 틀 `cherrie-page`(쪽 머리 `cherrie-page-header`)에 담는다. 쪽 틀과 절의 마크업은 [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md)·[Section](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Section.md) README 「마크업」 첫 코드 그대로다:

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
- `data-density`는 `compact` · `regular` · `spacious`다. 사이트 하나에 밀도 하나다([간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)).
- 견본 테마(`ink`(먹) · `forest`(숲) · `plum`(자두))를 쓰려면 Cherrie CSS 뒤에 `https://cherrie-labs.github.io/cherrie-ui/themes/<id>.css`를 더 불러온다([테마](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/themes.md)).
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `button.css`, `cluster.css`, `frame.css`, `grid.css`, `heading.css`, `icon.css`, `lines.css`, `list.css`, `page.css`, `sidebar.css`, `stack.css`, `stat.css`, `table.css`, `text.css`, `zz-reduced-motion.css`. 전용 스크립트: `h-frame.js`, `h-runtime.js`, `h-start.js`. 아이콘: `arrow-left`, `calendar-blank`, `check-square`, `house`, `list`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [Cluster](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Cluster.md), [Container](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Container.md), [Divider](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Frame.md), [Grid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Grid.md), [Lines](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Lines.md), [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md), [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Section.md), [Stack](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stack.md), [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `@cherrie-labs/ui/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 화면의 큰 칸(탐색 칸, 목록 칸, 본문, 상세·목차 옆 칸, 막대, 입력 줄)을 나눌 때 쓴다. 앱 화면, 문서 쪽, 메일처럼 세 칸인 화면, 편집기, 대화 화면, 대화상자 안의 설정 화면이 모두 이 틀 하나로 된다.
- 틀 안에 다시 틀을 둘 수 있다. 편집기의 본문 칸 안에 도구 막대·바탕·속성 칸을 둔 틀, 대화 화면의 본문 칸 안에 대화와 입력 줄을 둔 틀이 그 예다.
- 조립 예시 아홉 개가 `examples/layouts/`에 있다. 설계와 옮기기 단계는 `docs/layout.md`에 있다.

### 쓰지 않을 때

- 본문 폭과 쪽 여백만 필요하면 `Lines`(폭 선)를 쓴다. 랜딩·가입 화면처럼 칸이 하나인 쪽은 `Lines`만으로 된다.
- 카드 안, 표 칸 안 같은 작은 상자의 배치는 `Stack`·`Cluster`·`Grid`가 맡는다.

## 마크업

```html
<a class="cherrie-skip" href="#main">본문으로 건너뛰기</a>
<div class="cherrie-frame" data-cherrie="frame" data-arrange="app" data-scroll="regions">
  <header data-region="head" data-line="bottom">
    <div class="cherrie-lines" data-pad="0">
      <div class="cherrie-cluster cherrie-cluster--between">
        <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-frame-open popovertarget="app-nav" aria-label="메뉴 열기">…</button>
        <p>제품팀</p>
        <button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm">새 이슈</button>
      </div>
    </div>
  </header>
  <nav data-region="nav" id="app-nav" popover data-surface="side" aria-label="주 메뉴">
    <div class="cherrie-sidebar">…</div>
  </nav>
  <main data-region="main" id="main" tabindex="-1">
    <div class="cherrie-lines">…</div>
  </main>
</div>
```

- 틀은 `cherrie-frame` 하나다. 영역은 틀의 바로 아래 자식에 `data-region`을 단다. 영역 안의 여백과 본문 폭은 영역이 아니라 안쪽 `cherrie-lines`가 준다.
- 영역 요소는 뜻에 맞는 태그를 쓴다. 머리는 `header`, 탐색은 `nav`, 본문은 `main`(바깥 틀에 하나), 옆 칸은 `aside`, 아래 줄은 `footer`다. 안쪽 틀의 본문 영역은 `div`나 `section`이다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://cherrie-labs.github.io/cherrie-ui/components/Frame/preview.html?example=<이름>`을 연다.

### 틀 폭으로 접기

틀 상자의 폭을 바꾼다. 768px 미만이면 탐색 칸이 숨고 막대의 메뉴 단추가 나온다. 메뉴 단추는 같은 탐색 요소를 서랍으로 연다

```html
<div class="cherrie-frame" data-cherrie="frame" data-arrange="app" data-scroll="regions">
  <header data-region="head" data-line="bottom">
    <div class="cherrie-lines" data-pad="0">
      <div class="cherrie-cluster cherrie-cluster--between cherrie-cluster--nowrap">
        <div class="cherrie-cluster cherrie-cluster--nowrap">
          <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-frame-open popovertarget="frame-demo-nav" aria-label="메뉴 열기"><i class="cherrie-icon" data-icon="list"></i></button>
        </div>
        <button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm">새 이슈</button>
      </div>
    </div>
  </header>
  <nav data-region="nav" id="frame-demo-nav" popover data-surface="side" aria-label="한마당 메뉴">
    <div class="cherrie-sidebar">
      <p class="cherrie-sidebar__brand">한마당</p>
      <ul class="cherrie-sidebar__list">
        <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="house" data-weight="fill"></i><span class="cherrie-sidebar__label">홈</span></a></li>
        <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="check-square"></i><span class="cherrie-sidebar__label">내 이슈</span></a></li>
        <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="calendar-blank"></i><span class="cherrie-sidebar__label">일정</span></a></li>
      </ul>
    </div>
  </nav>
  <div data-region="main">
    <div class="cherrie-lines">
      <header class="cherrie-page-header">
        <div class="cherrie-page-header__row">
          <h2 class="cherrie-page-header__title">이번 주 진척</h2>
        </div>
        <p class="cherrie-page-header__desc">12월 1일부터 7일까지 닫은 이슈와 남은 일</p>
      </header>
      <div class="cherrie-grid cherrie-grid--3">
        <div class="cherrie-stat">
          <div class="cherrie-stat__label">닫은 이슈</div>
          <div class="cherrie-stat__value"><span class="cherrie-stat__number">48</span><span class="cherrie-stat__unit">건</span></div>
        </div>
        <div class="cherrie-stat">
          <div class="cherrie-stat__label">새 이슈</div>
          <div class="cherrie-stat__value"><span class="cherrie-stat__number">31</span><span class="cherrie-stat__unit">건</span></div>
        </div>
        <div class="cherrie-stat">
          <div class="cherrie-stat__label">마감 지남</div>
          <div class="cherrie-stat__value"><span class="cherrie-stat__number">5</span><span class="cherrie-stat__unit">건</span></div>
        </div>
      </div>
    </div>
  </div>
</div>
```

### 옆 칸이 본문 위로(over)

틀 폭이 1024px 이상이면 옆 칸이 본문 옆에 나란히 선다. 1024px 미만이면 본문 칸 위에 겹쳐 끝에 붙고, 768px 미만이면 본문을 다 덮는다. 놓인 칸이 1040px보다 좁으면 무대를 가로로 밀어 본다

```html
<div tabindex="0" role="region" aria-label="옆 칸 예시 무대(가로로 밀어 보기)">
  <div class="cherrie-frame" data-cherrie="frame" data-scroll="regions">
    <header data-region="head" data-line="bottom">
      <div class="cherrie-lines" data-pad="0">
        <div class="cherrie-cluster cherrie-cluster--between cherrie-cluster--nowrap">
          <div class="cherrie-cluster cherrie-cluster--nowrap"></div>
          <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">내보내기</button>
        </div>
      </div>
    </header>
    <div data-region="main">
      <div class="cherrie-lines" data-max="none">
        <div class="cherrie-table-wrap">
          <table class="cherrie-table">
            <thead>
              <tr>
                <th scope="col">주문 번호</th>
                <th scope="col">주문자</th>
                <th scope="col" class="cherrie-table__num">금액</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>ORD-20481</td>
                <td>김서연</td>
                <td class="cherrie-table__num">12,000원</td>
              </tr>
              <tr>
                <td>ORD-20482</td>
                <td>박지후</td>
                <td class="cherrie-table__num">19,900원</td>
              </tr>
              <tr>
                <td>ORD-20483</td>
                <td>이하은</td>
                <td class="cherrie-table__num">27,800원</td>
              </tr>
              <tr>
                <td>ORD-20484</td>
                <td>최도윤</td>
                <td class="cherrie-table__num">35,700원</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <aside data-region="aside" data-fold="over" data-line="start" data-surface="base" aria-label="주문 상세">
      <div class="cherrie-lines" data-max="none" data-gap="group">
        <h3 class="cherrie-heading cherrie-heading--3">ORD-20481</h3>
        <dl class="cherrie-stack cherrie-stack--tight" style="margin: 0">
          <dt class="cherrie-text cherrie-text--sm cherrie-text--muted">배송지</dt>
          <dd style="margin: 0">서울특별시 성동구 성수이로 100</dd>
        </dl>
      </div>
    </aside>
  </div>
</div>
```

### 목록과 본문을 한 칸씩(swap)

틀 폭이 768px 미만이면 목록 칸과 본문 칸을 하나씩 본다. 목록 행을 누르면 본문, 본문의 돌아가기 단추를 누르면 목록이다

```html
<div class="cherrie-frame" data-cherrie="frame" data-scroll="regions" style="--cherrie-sub-size: 240px">
  <section data-region="sub" data-fold="swap" data-line="end" aria-label="편지 목록">
    <div class="cherrie-lines" data-max="none">
      <ul class="cherrie-list cherrie-list--divided">
        <li>
          <button type="button" class="cherrie-list__row" data-frame-view="main"><span class="cherrie-list__body"><span class="cherrie-list__title">김서연</span><span class="cherrie-list__description">다음 주 배송 일정 공유</span></span></button>
        </li>
        <li>
          <button type="button" class="cherrie-list__row" data-frame-view="main"><span class="cherrie-list__body"><span class="cherrie-list__title">박지후</span><span class="cherrie-list__description">12월 정산 확인 부탁드립니다</span></span></button>
        </li>
        <li>
          <button type="button" class="cherrie-list__row" data-frame-view="main"><span class="cherrie-list__body"><span class="cherrie-list__title">이하은</span><span class="cherrie-list__description">분청 접시 재입고 문의</span></span></button>
        </li>
      </ul>
    </div>
  </section>
  <div data-region="main">
    <div class="cherrie-lines" data-max="text" data-gap="group">
      <div>
        <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--sm" data-frame-view="sub"><i class="cherrie-icon" data-icon="arrow-left"></i>목록</button>
      </div>
      <h3 class="cherrie-heading cherrie-heading--2">다음 주 배송 일정 공유</h3>
      <p class="cherrie-text">월요일 오전에 출고 목록을 확정하고, 화요일부터 목요일까지 하루 두 번 나눠 보냅니다.</p>
    </div>
  </div>
</div>
```

## 소비자가 주는 것

- 영역 요소와 그 안의 내용. 영역 안 여백과 본문 폭은 `cherrie-lines`로 준다.
- 서랍 id와 여는 단추의 `popovertarget`, 단추 이름.
- 틀이 스크롤 주인일 때(`regions`) 틀의 높이. `body`의 바로 아래 자식이면 `100dvh`를 저절로 받는다. 안쪽 틀은 부모가 높이를 준다.

## 해야 할 것

- 배치가 `data-arrange` 둘에 없으면 `--cherrie-frame-areas` 한 줄로 걸치는 칸만 바꾼다. 새 `display: grid`를 쓰지 않는다.
- 머리와 본문은 같은 폭 선(`cherrie-lines`)을 쓴다. 그래야 막대 제목과 쪽 제목이 같은 세로선에 선다.
- 붙어야 하는 요소(표 머리, 목차)는 `data-stick`을 단다. `top` 값을 직접 계산하지 않는다.

```html
<div class="cherrie-frame" data-cherrie="frame" style="--cherrie-aside-size: 96px; block-size: 160px; border: 1px solid var(--cherrie-border)">
  <header data-region="head" data-line="bottom"><div class="cherrie-lines" data-pad="0"><p style="margin: 0; padding-block: var(--cherrie-space-8)">막대</p></div></header>
  <main data-region="main"><div class="cherrie-lines" data-pad="0"><p style="margin: 0; padding-block: var(--cherrie-space-8)">본문</p></div></main>
  <aside data-region="aside" data-line="start"><p style="margin: 0; padding: var(--cherrie-space-8)">옆 칸</p></aside>
</div>
```

## 하지 말 것

- 화면 폭 조건(`@media (max-width: …)`)으로 탐색 칸을 숨기고 막대 단추를 따로 보이지 않는다. 둘이 다른 폭에서 바뀌어 막대만 접힌 화면이 생긴다.
- 영역이나 영역 안 요소에 날 숫자 `z-index`를 주어 머리 위로 올리지 않는다. 뜨는 면은 `popover`나 `<dialog>`로 최상위 층에 띄운다.
- 영역에 `padding`을 주어 여백을 만들지 않는다. 쪽 여백은 안쪽 `cherrie-lines`가 준다.

```html
<div style="display: grid; grid-template-columns: 96px 1fr; block-size: 120px; border: 1px solid var(--cherrie-border)">
  <nav style="padding: 12px; background: var(--cherrie-bg-side)">탐색</nav>
  <main style="padding: 20px 28px">본문 여백을 영역마다 따로 줌</main>
</div>
```

## 좁은 폭

README에 좁은 폭 절이 없다. 공통 규칙은 [레이아웃](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/layout.md)와 [간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)를 따른다. 390px에서 가로 넘침이 없어야 한다.

## 접근성

| 키 | 동작 |
| --- | --- |
| Tab · Shift+Tab | 서랍이 열린 동안 Tab은 서랍 끝에서 처음으로, Shift+Tab은 처음에서 끝으로 돈다. |
| Tab | `popover`는 Tab을 가두지 않는다. |
| Esc | 그래서 Esc로 닫으면 브라우저가 연 단추로 포커스를 돌려준다. |
| Tab | 서랍이 열리면 포커스가 서랍 안으로 가고, Tab이 서랍 안에서만 돈다. |
| Esc | Esc로 닫으면 포커스가 연 단추로 돌아온다. |
| Tab | 격자 칸 순서와 같아 Tab 순서와 보이는 순서가 어긋나지 않는다. |

이 부품 CSS가 읽는 색 토큰끼리의 쌍 10개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text` / `surface-raised`(밝음 17.31:1 · 어두움 13.56:1, 기준 4.5:1)이다.

### 접근성

- 바깥 틀의 본문 영역은 `main`에 `id`와 `tabindex="-1"`을 단다. `body` 맨 앞의 `cherrie-skip` 링크가 이 영역으로 건너뛴다. 건너뛰기 링크는 포커스를 받을 때만 왼쪽 위에 나온다. 768 미만에서 `swap`이 본문 칸을 숨긴 동안에는 보이는 목록 칸으로 건너뛴다.
- 탐색 영역은 `nav`에 `aria-label`을 단다. 서랍을 여는 단추는 `aria-label`(「메뉴 열기」)을 단다. 서랍이 열리면 포커스가 서랍 안으로 가고, Tab이 서랍 안에서만 돈다. Esc로 닫으면 포커스가 연 단추로 돌아온다.
- 영역이 스크롤하는 틀(`regions`)에서 각 영역은 자기 스크롤을 가진다. 키보드 사용자는 영역 안의 요소로 들어가면 그 영역을 스크롤할 수 있다.
- `swap`으로 칸을 바꾸면 포커스가 새 칸의 제목으로 간다. 화면 읽기 프로그램 사용자가 바뀐 칸을 바로 듣는다.
- 영역의 순서는 마크업 순서다(머리 → 탐색 → 목록 → 본문 → 옆 칸 → 아래 줄). 격자 칸 순서와 같아 Tab 순서와 보이는 순서가 어긋나지 않는다.

## 행동

`data-cherrie="frame"`이 달린 틀의 행동 층이 CSS에 없는 셋만 맡는다.

- 서랍이 열린 동안 틀의 다른 영역을 `inert`로 둔다. `popover`는 뒤를 비활성으로 만들지 않기 때문이다.
- 서랍이 열리면 포커스를 서랍 안 현재 항목(`aria-current`)으로, 없으면 첫 항목으로 옮긴다. 연 단추가 든 머리 영역도 `inert`가 되므로 옮기지 않으면 포커스가 `body`로 빠진다.
- 서랍이 열린 동안 Tab은 서랍 끝에서 처음으로, Shift+Tab은 처음에서 끝으로 돈다. `popover`는 Tab을 가두지 않는다.
- 서랍이 닫힐 때는 `beforetoggle`에서 `inert`를 먼저 푼다. 그래서 Esc로 닫으면 브라우저가 연 단추로 포커스를 돌려준다. 바깥을 눌러 닫아 포커스가 `body`에 남으면 틀 스크립트가 연 단추로 돌려준다.
- 서랍이 열린 채 틀이 접는 폭 이상으로 넓어지면 서랍을 닫는다.
- `data-frame-view` 단추를 누르면 틀의 `data-view`를 바꾸고, 바뀐 칸의 첫 제목이나 현재 항목으로 포커스를 옮긴다.
- 건너뛰기 링크(`cherrie-skip`)의 대상이 `swap`으로 숨은 본문 칸이면, 지금 보이는 `swap` 칸(목록)으로 건너뛴다.

## 움직임

- 서랍이 열릴 때 왼쪽에서 `distance-large`만큼 밀려 들어오며 나타난다(`duration-medium`). 움직임 줄이기 설정에서는 공통 규칙이 움직임을 끈다.

## 영역

| 영역 | 놓이는 칸 | 폭 | 쓰임 |
|---|---|---|---|
| `head` | 맨 윗줄 | 틀 폭(앱형은 탐색 칸 오른쪽) | 막대, 도구 막대, 쪽 머리 |
| `nav` | 왼쪽 첫 열 | `--cherrie-nav-size`, 기본 `side-width`(240) | 주 탐색. `popover`를 달면 좁은 폭에서 서랍이 된다 |
| `sub` | 둘째 열 | `--cherrie-sub-size`, 기본 `sub-width`(360) | 목록 칸(메일 목록, 대화 목록) |
| `main` | 셋째 열 | 남는 폭 전부 | 본문 |
| `aside` | 넷째 열 | `--cherrie-aside-size`, 기본 `aside-width`(320). 읽는 쪽은 `side-width`(240) | 상세, 속성, 목차 |
| `foot` | 맨 아랫줄 | 틀 폭(앱형은 탐색 칸 오른쪽) | 입력 줄, 상태 줄, 쪽 바닥글 |

- 열은 탐색·목록·본문·옆 칸 넷, 줄은 머리·내려온 칸(`stack`)·가운데·아래 넷이다. `stack` 줄은 옆 칸이 접혀 머리와 본문 사이로 내려올 때만 쓰고 평소에는 높이 0이다. 옆 열은 폭이 `auto`라 영역이 없거나 `hidden`이면 폭이 0이 된다.
- 기본 배치는 `"head head head head" "stack stack stack stack" "nav sub main aside" "foot foot foot foot"`이다. `--cherrie-frame-areas`도 이 네 줄 꼴로 준다.
- 영역은 모두 쌓임 맥락이다(`isolation: isolate`). 본문 안의 어떤 `z-index`도 머리 위로 올라오지 못한다.
- 영역의 외자식(사이드바, 목록, 폼)은 영역 폭을 채운다. 칸 폭은 틀이 정하고, 자식은 자기 기본 폭을 들고 오지 않는다.

## 속성

| 속성 | 다는 곳 | 값 | 하는 일 |
|---|---|---|---|
| `data-arrange` | 틀 | 없음 · `app` · `read` | 영역이 걸치는 칸. 없으면 머리·아래 줄이 틀 폭 전체, `app`은 탐색 칸이 위에서 아래까지, `read`는 옆 칸(목차)이 머리 높이에서 시작해 본문 끝까지 따라온다 |
| `data-scroll` | 틀 | 없음 · `regions` · `page` | 스크롤 주인. 없으면 틀은 스크롤을 모른다(쪽 안의 틀, 대화상자 안의 틀). `regions`는 틀이 부모 높이를 채우고 영역마다 스크롤한다. `page`는 창이 스크롤하고 머리가 위에 붙는다 |
| `--cherrie-frame-areas` | 틀 | `grid-template-areas` 네 줄 | `data-arrange` 밖의 배치. 영역 이름 여섯과 `stack`, 4열 × 4행 순서는 그대로 두고 걸치는 칸만 바꾼다 |
| `--cherrie-frame-gap` | 틀 | 길이 | 본문과 옆 칸 사이. 기본 0, 읽는 쪽은 `gap-aside` |
| `--cherrie-nav-size` · `--cherrie-sub-size` · `--cherrie-aside-size` | 틀 | 길이 | 칸 폭 |
| `popover` | `nav` 영역 | — | 좁은 폭에서 같은 요소가 서랍이 된다. 넓은 폭에서는 격자 칸에 선다 |
| `data-fold-at` | `popover` 영역, `aside` | `md` · `lg` | 접는 틀 폭. 서랍은 기본 `md`(768), `lg`면 1024. 옆 칸은 기본 1024, `md`면 768 |
| `data-fold` | `aside` · `sub` | `over` · `stack` · `swap` | 접힌 모양. 아래 「접기」 |
| `data-frame-open` | 단추 | — | 서랍을 여는 단추. 틀이 접혔을 때만 보인다. `popovertarget`으로 서랍 id를 가리킨다 |
| `data-frame-view` | 단추 | `main` · `sub` | `swap`으로 접힌 틀에서 본문·목록 중 하나를 보인다 |
| `data-when` | 아무 요소 | `wide` · `folded` | 틀이 펼쳤을 때만 · 접혔을 때만 보인다 |
| `data-track="main"` | `head` | — | 머리 안쪽을 본문 열 선에 맞춘다. 옆 칸이 열려도 막대 끝 단추가 본문 칸 끝에 선다 |
| `data-surface` | 영역, `cherrie-lines` | `base` · `side` · `subtle` · `card` | 바탕 면. 영역 사이는 바탕 차이나 선 하나로만 나눈다 |
| `data-line` | 영역, `cherrie-lines` | `top` · `bottom` · `start` · `end`(여럿 가능) | 영역 가장자리 선 |
| `data-stick` | 영역 안 아무 요소 | — | 가장 가까운 스크롤 주인의 위 끝에 붙는다. 가려지는 높이(`--cherrie-inset-top`)는 틀이 정한다. `--cherrie-stick-gap`으로 더 띄운다 |
| `data-grow` | 세로 흐름의 자식 | — | 남는 높이를 받는다(대화 + 입력 칸) |

## 접기

접는 기준은 화면 폭이 아니라 틀 상자의 폭이다(`container: cherrie-frame`). 막대의 메뉴 단추와 탐색 칸이 같은 상자에 묻으므로, 둘이 다른 폭에서 접히는 일이 없다. 대화상자나 견본 상자처럼 화면보다 좁은 자리에 둔 틀도 자기 폭으로 접힌다.

- 경계는 둘이다. `md` 768과 `lg` 1024다. 표기는 한 벌로, 넓은 쪽은 `min-width: N`, 좁은 쪽은 `max-width: N − 0.02`다.
- 서랍(`popover` 탐색 칸): 768 미만에서 칸이 숨고 막대의 `data-frame-open` 단추가 보인다. 단추를 누르면 같은 요소가 최상위 층에 왼쪽 서랍(`drawer-width` 288)으로 열린다. 닫기, Esc, 바깥 누르기는 브라우저 `popover`가 한다. 포커스 옮기기는 틀 스크립트가 한다(아래 「행동」).
- `over`(옆 칸): 1024 미만에서 옆 칸이 본문 칸 위에 겹쳐 끝에 붙는다(`--cherrie-z-panel`, 그림자). 768 미만에서는 본문 폭 전부를 덮는다.
- `stack`(옆 칸): 접히면 머리와 본문 사이 줄(`stack`)로 내려온다. 읽는 쪽(`read`)은 본문 608 + 사이 48 + 목차 240 = 896 미만에서 내려온다. 내려온 칸 안의 `data-stick`은 붙지 않는다.
- `swap`(목록 칸): 768 미만에서 목록과 본문을 한 칸씩 본다. 틀의 `data-view="main"`이면 본문, 아니면 목록이다. 목록 행의 `data-frame-view="main"` 단추와 본문의 `data-frame-view="sub"`(돌아가기) 단추가 바꾼다. 넓은 폭에서 돌아가기 단추는 숨는다.
- 768 미만에서 영역 안의 쪽 여백 셋(`--cherrie-page-gutter`·`--cherrie-page-pad-top`·`--cherrie-page-pad-bottom`)은 좁은 값으로 바뀐다. 화면이 넓어도 틀이 좁으면 좁은 여백이다.

## 관련

- 관련 부품(README 글에 나온 차례): [Lines](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Lines.md), [Stack](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stack.md), [Cluster](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Cluster.md), [Grid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Grid.md)
- 기초 규칙(이 부품이 읽는 토큰의 쪽): [간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md), [레이아웃](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/layout.md), [그림자](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/shadow.md), [글자](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/type.md), [모서리](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/radius.md), [색](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/color.md), [움직임](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/motion.md), [접근성](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/accessibility.md)
- 원칙: [원칙](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/principles.md) · 문구: [문구](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/content.md) · 패턴: [패턴](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/patterns.md)

## 끝나면 확인할 것

1. 콘솔 오류가 0개인지 본다.
2. 아이콘 자리가 모두 그려졌는지 본다. 콘솔에서 `document.querySelectorAll('i.cherrie-icon[data-icon]').length`가 `0`이면 Cherrie 스크립트가 모두 svg 로 바꿨다. 0이 아니거나 콘솔에 경고 `Cherrie: 없는 아이콘 <이름>`이 있으면, 묶음 주소에 그 아이콘(`icons/<이름>.min.js`)이 빠진 것이다. 「불러올 파일」의 아이콘 더하기대로 더한다.
3. `<html data-theme>`을 `light`와 `dark`로 바꿔 한 번씩 연다. 글자가 바탕에 묻히지 않는지 본다.
4. 색을 Cherrie 토큰(`var(--cherrie-text)` 같은)으로만 칠했는지 본다. 토큰끼리의 대비는 원본 검사 `scripts/check_contrast.py`(글자 4.5:1, 선·큰 글자 3:1)를 통과한 값이다. 제품이 새 색을 더했으면 그 글자·바탕 쌍을 같은 기준으로 잰다.
5. 창 폭을 390px로 줄여 연다. 콘솔에서 `document.documentElement.scrollWidth <= innerWidth`가 `true`여야 가로 넘침이 없다. 이 문서의 「좁은 폭」 절대로 배치가 바뀌는지 본다.
6. 키보드 Tab 으로 조작 요소를 모두 지나가 본다. 포커스 윤곽(2px `focus-ring`)이 보이고, 글자 없는 단추에는 `aria-label`이 있어야 한다.
7. 간격 규칙을 검사한다. 검사기는 `tokens.json`을 한 폴더 위에서 읽는다:

   ```sh
   mkdir -p .cherrie-check/scripts
   curl -fsSL -o .cherrie-check/scripts/check_spacing.py https://cherrie-labs.github.io/cherrie-ui/scripts/check_spacing.py
   curl -fsSL -o .cherrie-check/tokens.json https://cherrie-labs.github.io/cherrie-ui/tokens.json
   python3 .cherrie-check/scripts/check_spacing.py --root <화면 폴더> --verbose
   ```

   나온 경고(원시 간격 `padding: 13px`, `data-density` 없음 등)를 고친다.
8. 위 「접근성」 키 표의 키를 하나씩 눌러 같은 동작이 일어나는지 본다.
9. 「하지 말 것」 목록을 한 줄씩 결과와 대조한다.

브라우저나 웹을 쓸 수 없어 위 번호 가운데 돌리지 못한 것이 있으면, 그 대신 글로 대조한다. 쓴 `cherrie-` 클래스가 모두 이 문서나 관련 짝 문서에 나오는지, `style`과 `<style>`의 색·간격이 모두 `var(--…)`인지, 글자 없는 단추에 `aria-label`이 있는지 본다. 돌리지 못한 확인은 결과 보고에 적는다.
