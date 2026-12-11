# RowList

Cherrie 컴포넌트(분류: 데이터). 표처럼 열이 맞는 목록이다. 행마다 앞 표식·제목·분류·끝 칸이 같은 열 폭을 나눠 써서, 제목이 두 줄이 돼도 옆 칸이 위아래로 맞는다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/component.html?name=RowList>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/components/RowList/README.md>, <https://cherrie-labs.github.io/cherrie-ui/components/RowList/preview.html>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx @cherrie-labs/ui add RowList
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx @cherrie-labs/ui docs <부품>`으로도 읽는다.

React 앱은 `npm i @cherrie-labs/ui` 뒤 진입 파일에서 `import "@cherrie-labs/ui/css";`로 CSS를 한 번 불러오고 `@cherrie-labs/ui/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 6개(토큰 포함)와 스크립트 5개 · 아이콘 0개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 7.9KB · JS 약 24.5KB다(전체 압축판은 CSS 42.4KB · JS 168.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/cherrie-labs/cherrie-ui/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/tokens.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/00-base.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/icon.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/link.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/row-list.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/00-core.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-runtime.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-row-list.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-start.min.js"></script>
```

이 묶음에 든 아이콘: 없음. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx @cherrie-labs/ui add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Cherrie: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

부품을 여럿 쓰면 부품마다 줄을 따로 넣지 않고 한 묶음으로 합친다. 각 부품 짝 문서의 묶음 주소에서 쉼표로 가른 `gh/…` 항목을 모아 같은 항목은 한 번만 두고, CSS 는 `tokens.min.css`를 맨 앞에 두고 나머지 `css/…`를 파일 이름 차례로, JS 는 `js/00-core.min.js`, `icons/…`(이름 차례), `js/01-icons.min.js`, 나머지 `js/…`(파일 이름 차례) 순으로 잇는다. 한 주소가 8,000자를 넘으면 차례를 지킨 채 두 주소로 나눠 `<link>`·`<script>`를 한 줄씩 더 둔다. CSS 와 JS 를 한 주소에 섞지 않는다(jsDelivr 가 400 을 돌려준다).

전체 파일은 시험하거나 여러 부품을 넓게 쓸 때 부른다. 공개 주소는 저장소 `main`을 내보내므로 PR이 병합될 때마다 바뀐다. 제품에는 판을 고정한 주소를 부르거나 그 판의 파일을 내려받는다.

판 목록과 판마다 바뀐 내용은 <https://github.com/cherrie-labs/cherrie-ui/releases>에 있다. 판 고정 주소의 `<N>`에 고른 판 번호를 넣는다. 내려받으려면 `curl -fsSLO https://github.com/cherrie-labs/cherrie-ui/releases/download/v0.2.<N>/cherrie.min.css`(스크립트는 `cherrie.min.js`, 주석이 있는 원본은 `.min`을 뺀 이름)로 그 판의 릴리스 파일을 받는다. 릴리스 파일은 첫 줄에 판 머리(`/* Cherrie @v0.2.<N> …`)가 찍혀 있다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `link.css`, `row-list.css`, `zz-reduced-motion.css`. 전용 스크립트: `h-row-list.js`, `h-runtime.js`, `h-start.js`. 아이콘: 없음.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [Cluster](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Cluster.md), [Container](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Container.md), [Divider](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Frame.md), [Grid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Grid.md), [Lines](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Lines.md), [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md), [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Section.md), [Stack](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stack.md), [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `@cherrie-labs/ui/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 할 일·요청·변경처럼 「제목이 주인공이고 옆에 짧은 값 몇 개」가 붙는 목록. 상태 표식(열림·끝남)이 앞에 서고, 끝 칸이 진행 정보를 말한다.

### 쓰지 않을 때

- 열 머리·정렬·선택이 필요한 데이터 표는 `Table`·`DataTable`이다. 칸 폭이 행마다 달라도 되는 목록은 `List`다.

## 마크업

```html
<div class="cherrie-row-list" data-cherrie="row-list" style="--_cols: 28px minmax(0, 1fr) max-content max-content max-content">
  <p class="cherrie-row-list__head">할 일 11개 · 완료 9</p>
  <ul class="cherrie-row-list__rows">
    <li class="cherrie-row-list__row" role="button" tabindex="0" data-key="t-12">
      <span class="cherrie-row-list__mark" aria-label="열림"></span>
      <span class="cherrie-row-list__title">큐 조회 응답에 스냅샷 결합</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-2)">API</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end cherrie-row-list__cell--accent">P0</span>
      <span class="cherrie-row-list__cell cherrie-row-list__more"></span>
    </li>
    <li class="cherrie-row-list__row" role="button" tabindex="0" data-key="t-7" data-status="done">
      <span class="cherrie-row-list__mark" aria-label="완료"></span>
      <span class="cherrie-row-list__title">판정·위반 없음 아지트 Command 호출</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-2)">API</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">10-13 · <a class="cherrie-link" href="…" target="_blank" rel="noopener">#234<span aria-hidden="true">↗</span></a></span>
      <span class="cherrie-row-list__cell cherrie-row-list__more">+2<span class="cherrie-sr-only"> PR 더 있음</span></span>
    </li>
  </ul>
</div>
```

- 열은 `--_cols`로 준다(기본 `28px minmax(0, 1fr) max-content`). 행은 그 열을 subgrid로 나눠 쓴다. 행 안 칸의 개수와 순서가 열과 같아야 한다.
- 앞 표식(`__mark`): 없음 = 열림(빈 원), `data-status="done"` = 끝남(채움 원 + 체크, 제목이 한 단계 옅어진다), `data-status="blocked"` = 막힘(빨간 테두리 원). 표식에 `aria-label`로 낱말을 준다.
- 제목(`__title`)은 두 줄까지 보이고 넘치면 자른다. 전체 제목은 행을 열면 나오는 상세에 둔다. 행의 `title` 말풍선에 두지 않는다(손가락 화면에는 마우스 올림이 없다). 아랫줄 설명은 `<small>`이다.
- 분류(`__kind`)는 색 점과 낱말이다. 상태가 아니므로 상태 색이 아니라 차트 색(`--_c: var(--cherrie-data-1)` …)을 쓰고, 한 제품 안에서 분류마다 색을 고정한다.
- 끝 칸(`__cell--end`)은 오른쪽 정렬이고 본문 글꼴에 `tabular-nums`다(날짜·번호의 자릿수 폭이 같다). 상태에 따라 한 칸이 다른 값을 맡는다: 열린 일은 우선순위(`--accent` P0, `--strong` P1), 끝난 일은 완료일과 PR. 둘 이상이면 첫 개만 끝 칸에 두고, 나머지 수 `+n`은 **끝 칸 뒤의 따로 된 열**(`__cell __more`)에 두고, 나머지 PR 번호는 상세에 보인다. 끝 칸 안에 붙이면 그 줄만 날짜·번호가 왼쪽으로 밀려 열이 어긋난다. `+n`이 없는 줄도 빈 칸으로 자리를 지킨다.
- 머리(`__head`)는 표지 한 줄이다(건수는 데이터에서 센다).
- 행 높이 하한은 표 행과 같은 밀도 역할 `row-h`(`compact` 33 · `regular` 45 · `spacious` 55px, 아래 선 포함)다. 위아래 여백은 10px이고, 오른쪽 여백은 `pad-box-inline`(768px 이상 20, 미만 16)이다. 왼쪽은 앞 표식 칸(28px 가운데 18px 원)의 빈 4px만큼 덜어 16(768px 미만 12)이다. 행 안 단추는 `control-h-row`다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. 이름(`aria-label`)처럼 내용에 따라 달라지는 속성은 위 「마크업」과 같게 준다. 부위를 잇는 `id`·`aria-controls`·`aria-labelledby`와 상태 속성(`aria-selected`·`aria-expanded`·`aria-sort`)은 부품이 스스로 단다. 손으로 준 것이 있으면 그것을 쓰므로, 상태 속성을 직접 적으면 그 값에 묶인다. 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

서버 구성요소를 쓰는 프레임워크(Next.js App Router)에서는 이 코드를 첫 줄에 `"use client"`를 적은 파일에 둔다. 서버 구성요소 파일에서는 `RowList.Root` 같은 점 표기가 `undefined`가 되어 빌드가 「Element type is invalid」로 실패한다. 서버 구성요소 파일에서 바로 쓰려면 부품별 경로 `@cherrie-labs/ui/react/row-list`에서 부위를 이름 붙은 내보내기로 가져온다(`<RowList.Root>` → `<RowListRoot>`). 두 꼴의 예는 [헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md) 「서버 구성요소에서 쓰기」에 있다.

```jsx
import { RowList } from "@cherrie-labs/ui/react";

<RowList>
  <RowList.Root>
    <RowList.Head>…</RowList.Head>
    <RowList.Rows>
      <RowList.Row>
        <RowList.Mark>…</RowList.Mark>
        <RowList.Title>…</RowList.Title>
        <RowList.Cell>
          <RowList.Action>…</RowList.Action>
        </RowList.Cell>
      </RowList.Row>
    </RowList.Rows>
  </RowList.Root>
</RowList>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<RowList.Root>` | `div` | `cherrie-row-list` | 없음 | 행 전체가 눌리는 목록. 열 폭은 --_cols 로 준다 |
| `<RowList.Head>` | `p` | `cherrie-row-list__head` | 없음 |  |
| `<RowList.Rows>` | `ul` | `cherrie-row-list__rows` | 없음 |  |
| `<RowList.Row>` | `li` | `cherrie-row-list__row` | 없음 | 누르면 onOpen({ key, row }). data-key 가 열쇠다 |
| `<RowList.Mark>` | `span` | `cherrie-row-list__mark` | 없음 |  |
| `<RowList.Title>` | `span` | `cherrie-row-list__title` | 없음 |  |
| `<RowList.Cell>` | `span` | `cherrie-row-list__cell` | `align?: "end"` |  |
| `<RowList.Action>` | `a` | 없음 | 없음 | 행 안의 링크·단추. 이것을 누르면 행이 열리지 않는다(바닐라는 a[href]·button·input 을 저절로 찾는다) |

공급자(`<RowList>`)는 DOM을 그리지 않고 상태를 쥔다.

- 사건: 이 문서의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).
- 모양 없이 행동만 쓰려면 `RowList.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 [헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md)에 있다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://cherrie-labs.github.io/cherrie-ui/components/RowList/preview.html?example=<이름>`을 연다.

### 할 일 행

행을 누르거나 Enter 를 치면 cherrie-row-list:open 이 온다(detail.key 로 행을 찾는다). 두 줄을 넘는 제목과 +n 으로 접힌 PR 번호는 상세에서 전부 보인다

```html
<div class="cherrie-row-list" data-cherrie="row-list" id="todo-rows" style="--_cols: 28px minmax(0, 1fr) max-content max-content max-content">
  <p class="cherrie-row-list__head">할 일 11개 · 완료 9</p>
  <ul class="cherrie-row-list__rows">
    <li class="cherrie-row-list__row" role="button" tabindex="0" data-key="t-0">
      <span class="cherrie-row-list__mark" aria-label="열림"></span>
      <span class="cherrie-row-list__title">큐 조회 응답에 스냅샷 결합</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-5)">API</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end cherrie-row-list__cell--accent">P0</span>
      <span class="cherrie-row-list__cell cherrie-row-list__more"></span>
    </li>
    <li class="cherrie-row-list__row" role="button" tabindex="0" data-key="t-1">
      <span class="cherrie-row-list__mark" aria-label="열림"></span>
      <span class="cherrie-row-list__title">지원된 최근 수정 시각·제한 상태 표시.</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-1)">웹</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end cherrie-row-list__cell--strong">P1</span>
      <span class="cherrie-row-list__cell cherrie-row-list__more"></span>
    </li>
    <li class="cherrie-row-list__row" role="button" tabindex="0" data-key="t-2" data-status="done">
      <span class="cherrie-row-list__mark" aria-label="완료"></span>
      <span class="cherrie-row-list__title">판정·위반 없음 아지트 Command 호출</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-5)">API</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">10-13 · <a class="cherrie-link" href="#" target="_blank" rel="noopener">#234<span aria-hidden="true">↗</span></a></span>
      <span class="cherrie-row-list__cell cherrie-row-list__more"></span>
    </li>
    <li class="cherrie-row-list__row" role="button" tabindex="0" data-key="t-3" data-status="done">
      <span class="cherrie-row-list__mark" aria-label="완료"></span>
      <span class="cherrie-row-list__title">임시 대기 기준을 직전 신고 단위 하나로</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-5)">API</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">10-13 · <a class="cherrie-link" href="#" target="_blank" rel="noopener">#236<span aria-hidden="true">↗</span></a></span>
      <span class="cherrie-row-list__cell cherrie-row-list__more"></span>
    </li>
    <li class="cherrie-row-list__row" role="button" tabindex="0" data-key="t-4" data-status="done">
      <span class="cherrie-row-list__mark" aria-label="완료"></span>
      <span class="cherrie-row-list__title">신고 단위 판정·위반 없음의 아지트 Command 연결</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-5)">API</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">10-13 · <a class="cherrie-link" href="#" target="_blank" rel="noopener">#234<span aria-hidden="true">↗</span></a></span>
      <span class="cherrie-row-list__cell cherrie-row-list__more"></span>
    </li>
    <li class="cherrie-row-list__row" role="button" tabindex="0" data-key="t-5" data-status="done">
      <span class="cherrie-row-list__mark" aria-label="완료"></span>
      <span class="cherrie-row-list__title">큐별 처리 대기 건수</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-5)">API</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">10-12 · <a class="cherrie-link" href="#" target="_blank" rel="noopener">#227<span aria-hidden="true">↗</span></a></span>
      <span class="cherrie-row-list__cell cherrie-row-list__more"></span>
    </li>
    <li class="cherrie-row-list__row" role="button" tabindex="0" data-key="t-6" data-status="done">
      <span class="cherrie-row-list__mark" aria-label="완료"></span>
      <span class="cherrie-row-list__title">사이드바 처리 대기 건수</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-1)">웹</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">10-12 · <a class="cherrie-link" href="#" target="_blank" rel="noopener">#227<span aria-hidden="true">↗</span></a></span>
      <span class="cherrie-row-list__cell cherrie-row-list__more"></span>
    </li>
    <li class="cherrie-row-list__row" role="button" tabindex="0" data-key="t-7" data-status="done">
      <span class="cherrie-row-list__mark" aria-label="완료"></span>
      <span class="cherrie-row-list__title">콘텐츠 세 목록 실데이터 연결</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-1)">웹</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">10-12 · <a class="cherrie-link" href="#" target="_blank" rel="noopener">#224<span aria-hidden="true">↗</span></a></span>
      <span class="cherrie-row-list__cell cherrie-row-list__more"></span>
    </li>
    <li class="cherrie-row-list__row" role="button" tabindex="0" data-key="t-8" data-status="done">
      <span class="cherrie-row-list__mark" aria-label="완료"></span>
      <span class="cherrie-row-list__title">신고 큐 API 연결</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-1)">웹</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">10-08 · <a class="cherrie-link" href="#" target="_blank" rel="noopener">#199<span aria-hidden="true">↗</span></a></span>
      <span class="cherrie-row-list__cell cherrie-row-list__more"></span>
    </li>
    <li class="cherrie-row-list__row" role="button" tabindex="0" data-key="t-9" data-status="done">
      <span class="cherrie-row-list__mark" aria-label="완료"></span>
      <span class="cherrie-row-list__title">신고 큐 조회·판정 연산</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-5)">API</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">10-08 · <a class="cherrie-link" href="#" target="_blank" rel="noopener">#199<span aria-hidden="true">↗</span></a></span>
      <span class="cherrie-row-list__cell cherrie-row-list__more"></span>
    </li>
    <li class="cherrie-row-list__row" role="button" tabindex="0" data-key="t-10" data-status="done">
      <span class="cherrie-row-list__mark" aria-label="완료"></span>
      <span class="cherrie-row-list__title">신고 검토 화면</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-1)">웹</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">10-07 · <a class="cherrie-link" href="#" target="_blank" rel="noopener">#191<span aria-hidden="true">↗</span></a></span>
      <span class="cherrie-row-list__cell cherrie-row-list__more">+3<span class="cherrie-sr-only"> PR 더 있음</span></span>
    </li>
  </ul>
</div>
```

### 390px 틀

목록 폭이 480px 미만이라 줄을 쌓는다. 제목이 첫 줄을 다 쓰고, 분류·날짜는 둘째 줄에 선다. 담당 칸(data-collapse)은 숨는다

```html
<div class="cherrie-row-list" style="--_cols: 28px minmax(0, 1fr) max-content max-content max-content max-content">
  <p class="cherrie-row-list__head">할 일 11개 · 완료 9</p>
  <ul class="cherrie-row-list__rows">
    <li class="cherrie-row-list__row" role="button" tabindex="-1" data-key="t-0">
      <span class="cherrie-row-list__mark" aria-label="열림"></span>
      <span class="cherrie-row-list__title">큐 조회 응답에 스냅샷 결합</span>
      <span class="cherrie-row-list__cell" data-collapse>정다은</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-5)">API</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end cherrie-row-list__cell--accent">P0</span>
      <span class="cherrie-row-list__cell cherrie-row-list__more"></span>
    </li>
    <li class="cherrie-row-list__row" role="button" tabindex="-1" data-key="t-1">
      <span class="cherrie-row-list__mark" aria-label="열림"></span>
      <span class="cherrie-row-list__title">지원된 최근 수정 시각·제한 상태 표시.</span>
      <span class="cherrie-row-list__cell" data-collapse>오민재</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-1)">웹</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end cherrie-row-list__cell--strong">P1</span>
      <span class="cherrie-row-list__cell cherrie-row-list__more"></span>
    </li>
    <li class="cherrie-row-list__row" role="button" tabindex="-1" data-key="t-2" data-status="done">
      <span class="cherrie-row-list__mark" aria-label="완료"></span>
      <span class="cherrie-row-list__title">판정·위반 없음 아지트 Command 호출</span>
      <span class="cherrie-row-list__cell" data-collapse>한수아</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-5)">API</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">10-13 · <a class="cherrie-link" href="#" target="_blank" rel="noopener">#234<span aria-hidden="true">↗</span></a></span>
      <span class="cherrie-row-list__cell cherrie-row-list__more"></span>
    </li>
    <li class="cherrie-row-list__row" role="button" tabindex="-1" data-key="t-3" data-status="done">
      <span class="cherrie-row-list__mark" aria-label="완료"></span>
      <span class="cherrie-row-list__title">임시 대기 기준을 직전 신고 단위 하나로</span>
      <span class="cherrie-row-list__cell" data-collapse>정다은</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-5)">API</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">10-13 · <a class="cherrie-link" href="#" target="_blank" rel="noopener">#236<span aria-hidden="true">↗</span></a></span>
      <span class="cherrie-row-list__cell cherrie-row-list__more"></span>
    </li>
    <li class="cherrie-row-list__row" role="button" tabindex="-1" data-key="t-4" data-status="done">
      <span class="cherrie-row-list__mark" aria-label="완료"></span>
      <span class="cherrie-row-list__title">신고 단위 판정·위반 없음의 아지트 Command 연결</span>
      <span class="cherrie-row-list__cell" data-collapse>오민재</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-5)">API</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">10-13 · <a class="cherrie-link" href="#" target="_blank" rel="noopener">#234<span aria-hidden="true">↗</span></a></span>
      <span class="cherrie-row-list__cell cherrie-row-list__more"></span>
    </li>
    <li class="cherrie-row-list__row" role="button" tabindex="-1" data-key="t-5" data-status="done">
      <span class="cherrie-row-list__mark" aria-label="완료"></span>
      <span class="cherrie-row-list__title">큐별 처리 대기 건수</span>
      <span class="cherrie-row-list__cell" data-collapse>한수아</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-5)">API</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">10-12 · <a class="cherrie-link" href="#" target="_blank" rel="noopener">#227<span aria-hidden="true">↗</span></a></span>
      <span class="cherrie-row-list__cell cherrie-row-list__more"></span>
    </li>
    <li class="cherrie-row-list__row" role="button" tabindex="-1" data-key="t-6" data-status="done">
      <span class="cherrie-row-list__mark" aria-label="완료"></span>
      <span class="cherrie-row-list__title">사이드바 처리 대기 건수</span>
      <span class="cherrie-row-list__cell" data-collapse>정다은</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-1)">웹</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">10-12 · <a class="cherrie-link" href="#" target="_blank" rel="noopener">#227<span aria-hidden="true">↗</span></a></span>
      <span class="cherrie-row-list__cell cherrie-row-list__more"></span>
    </li>
    <li class="cherrie-row-list__row" role="button" tabindex="-1" data-key="t-7" data-status="done">
      <span class="cherrie-row-list__mark" aria-label="완료"></span>
      <span class="cherrie-row-list__title">콘텐츠 세 목록 실데이터 연결</span>
      <span class="cherrie-row-list__cell" data-collapse>오민재</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-1)">웹</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">10-12 · <a class="cherrie-link" href="#" target="_blank" rel="noopener">#224<span aria-hidden="true">↗</span></a></span>
      <span class="cherrie-row-list__cell cherrie-row-list__more"></span>
    </li>
    <li class="cherrie-row-list__row" role="button" tabindex="-1" data-key="t-8" data-status="done">
      <span class="cherrie-row-list__mark" aria-label="완료"></span>
      <span class="cherrie-row-list__title">신고 큐 API 연결</span>
      <span class="cherrie-row-list__cell" data-collapse>한수아</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-1)">웹</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">10-08 · <a class="cherrie-link" href="#" target="_blank" rel="noopener">#199<span aria-hidden="true">↗</span></a></span>
      <span class="cherrie-row-list__cell cherrie-row-list__more"></span>
    </li>
    <li class="cherrie-row-list__row" role="button" tabindex="-1" data-key="t-9" data-status="done">
      <span class="cherrie-row-list__mark" aria-label="완료"></span>
      <span class="cherrie-row-list__title">신고 큐 조회·판정 연산</span>
      <span class="cherrie-row-list__cell" data-collapse>정다은</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-5)">API</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">10-08 · <a class="cherrie-link" href="#" target="_blank" rel="noopener">#199<span aria-hidden="true">↗</span></a></span>
      <span class="cherrie-row-list__cell cherrie-row-list__more"></span>
    </li>
    <li class="cherrie-row-list__row" role="button" tabindex="-1" data-key="t-10" data-status="done">
      <span class="cherrie-row-list__mark" aria-label="완료"></span>
      <span class="cherrie-row-list__title">신고 검토 화면</span>
      <span class="cherrie-row-list__cell" data-collapse>오민재</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-1)">웹</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">10-07 · <a class="cherrie-link" href="#" target="_blank" rel="noopener">#191<span aria-hidden="true">↗</span></a></span>
      <span class="cherrie-row-list__cell cherrie-row-list__more">+3<span class="cherrie-sr-only"> PR 더 있음</span></span>
    </li>
  </ul>
</div>
```

## 소비자가 주는 것

- 행 데이터와 열 구성. **값이 있는 열만 만든다** — 모든 행에서 비는 열은 `--_cols`에서 빼고 칸도 그리지 않는다(`patterns.md` 「목록은 줄이고 상세는 고정한다」).
- 목록 폭이 480px 미만일 때 숨길 칸에는 `data-collapse`를 단다.

## 해야 할 것

README에 「해야 할 것」 절이 없다. 공통 규칙은 [원칙](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/principles.md)와 규칙 요약 <https://cherrie-labs.github.io/cherrie-ui/dist/AGENTS.cherrie.md>를 따른다.

## 하지 말 것

- 분류에 상태 색(초록·빨강)을 쓰지 않는다.
- 행마다 칸 수를 다르게 두지 않는다. 열이 어긋난다. 값이 없는 칸은 빈 `<span>`으로 자리를 지킨다.
- 우선순위·완료일·PR을 따로 열로 늘리지 않는다. 끝 칸 하나가 상태에 맞는 값을 맡는다.

```html
<div class="cherrie-row-list" style="--_cols: 28px minmax(0, 1fr) max-content max-content; inline-size: min(100%, 320px)">
  <ul class="cherrie-row-list__rows">
    <li class="cherrie-row-list__row">
      <span class="cherrie-row-list__mark" aria-label="열림"></span>
      <span class="cherrie-row-list__title">큐 조회 응답에 스냅샷 결합</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-success)">API</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">P0</span>
    </li>
    <li class="cherrie-row-list__row">
      <span class="cherrie-row-list__mark" aria-label="열림"></span>
      <span class="cherrie-row-list__title">최근 수정 시각 표시</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-danger)">웹</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">P1</span>
    </li>
  </ul>
</div>
```

## 좁은 폭

RowList는 목록 폭이 480px 미만이면 줄을 쌓는다(2026-12-07에 「줄을 쌓지 않는다」에서 바꿨다). 390px 휴대폰(목록 폭 358px)에서 한 줄로 두면 제목 칸이 120px 남짓으로 줄어 가장 중요한 제목이 가장 좁아졌기 때문이다.

- 첫 줄은 표식과 제목이다. 제목이 목록 폭을 다 쓴다. 둘째 줄에 나머지 칸(분류·날짜·번호)이 제목 시작선에서 한 줄로 서고, 끝 칸(`--end`)은 행 끝에 붙어 위아래 행끼리 맞는다.
- 기준은 화면 폭이 아니라 목록(`cherrie-row-list`) 폭이다(컨테이너 쿼리). 넓은 화면 안의 좁은 칸에서도 같은 모양이다. 그래서 RowList는 놓인 칸의 폭을 다 쓰는 자리에 둔다. 내용 폭으로 줄어드는 칸(`width: fit-content`, 가운데 정렬 격자의 칸)에 넣으면 폭이 0으로 잡힌다.
- 좁은 목록에서는 `[data-collapse]` 칸이 숨고, 비어 있는 `__more` 칸은 자리를 차지하지 않는다. 둘째 줄의 시작선은 숨은 칸을 건너뛰고 처음 보이는 칸이 잡는다. 제목 바로 뒤가 `data-collapse` 칸이어도 분류가 제목 시작선에 선다.
- 좁은 목록의 `+n`은 끝 칸 앞에 선다(「+3 10-07 · #191」). 끝 칸 뒤에 두면 `+n`이 있는 줄만 끝 칸이 왼쪽으로 밀려 위아래 행의 끝선이 어긋난다.
- 제목은 두 줄까지 꺾이고, 넘치면 자른다. 전체 제목은 상세에 있다. 끝 칸은 줄을 바꾸지 않는다.
- 390px 캡처에서 볼 것: 제목이 첫 줄의 폭을 다 쓰는가, 둘째 줄 칸이 제목 시작선에서 시작하는가, 끝 칸 날짜·번호가 위아래로 맞는가.

## 접근성

| 키 | 동작 |
| --- | --- |
| Enter · Space | `data-cherrie="row-list"`: `role="button"` 행을 누르거나 Enter·Space를 누르면 `cherrie-row-list:open`(`detail.key`·`detail.row`)이 난다. |

이 부품 CSS가 읽는 색 토큰끼리의 쌍 14개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `success-fill` / `surface`(밝음 3.24:1 · 어두움 5.44:1, 기준 3:1)이다.

## 행동

- `data-cherrie="row-list"`: `role="button"` 행을 누르거나 Enter·Space를 누르면 `cherrie-row-list:open`(`detail.key`·`detail.row`)이 난다. 상세 칸(`Cherrie.get(앱 틀).openDetail(칸 id, 행)`)을 열 때 쓴다.
- 행 안의 링크·단추는 행보다 먼저 받는다. PR 번호를 눌러도 행이 열리지 않는다.
- 다른 화면으로 가는 행은 `a.cherrie-row-list__row`로 쓴다. 그때는 행 안에 링크를 두지 않는다.
- 고른 행은 `aria-selected="true"`(`accent-soft` 바탕)다.
- 눌리는 행(`role="button"`·`a`)은 포인터를 올리면(`hover: hover` 화면만) `surface-hover`, 누르는 동안 `surface-pressed`다. 손가락 화면에서는 손을 뗀 뒤 hover 바탕이 남지 않는다.

## 관련

- 관련 부품(README 글에 나온 차례): [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md), [DataTable](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/DataTable.md), [List](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/List.md)
- 기초 규칙(이 부품이 읽는 토큰의 쪽): [간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md), [글자](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/type.md), [모서리](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/radius.md), [색](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/color.md), [움직임](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/motion.md), [접근성](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/accessibility.md)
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
