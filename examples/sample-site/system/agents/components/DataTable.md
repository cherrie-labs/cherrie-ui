# DataTable

Cherrie 컴포넌트(분류: 데이터). `Table`에 정렬·검색·선택·쪽 나눔·열 보이기를 얹은 데이터 표. `data-cherrie="datatable"` 하나로 도구 막대, 일괄 동작 막대, 표, 발이 함께 움직인다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/component.html?name=DataTable>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/components/DataTable/README.md>, <https://cherrie-labs.github.io/cherrie-ui/components/DataTable/preview.html>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx @cherrie-labs/ui add DataTable
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx @cherrie-labs/ui docs <부품>`으로도 읽는다.

React 앱은 `npm i @cherrie-labs/ui` 뒤 진입 파일에서 `import "@cherrie-labs/ui/css";`로 CSS를 한 번 불러오고 `@cherrie-labs/ui/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 21개(토큰 포함)와 스크립트 14개 · 아이콘 9개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 22.6KB · JS 약 53.1KB다(전체 압축판은 CSS 42.4KB · JS 168.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/cherrie-labs/cherrie-ui/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/tokens.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/00-base.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/badge.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/button.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/check.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/datatable.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/dialog.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/drawer.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/empty.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/field.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/icon.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/menu.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/pagination.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/select.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/table.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/tabs.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/tag.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/00-core.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/caret-left.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/caret-right.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/check.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/columns.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/dots-three-vertical.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/export.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/magnifying-glass.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/tray.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/datatable-draw.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-runtime.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-stack.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-dialog.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-bottom-sheet.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-float.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-listbox.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-menu.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-datatable.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-select.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-tabs.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-start.min.js"></script>
```

이 묶음에 든 아이콘: `caret-down`, `caret-left`, `caret-right`, `check`, `columns`, `dots-three-vertical`, `export`, `magnifying-glass`, `tray`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx @cherrie-labs/ui add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Cherrie: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `badge.css`, `bottom-sheet.css`, `button.css`, `check.css`, `context-menu.css`, `datatable.css`, `dialog.css`, `drawer.css`, `empty.css`, `field.css`, `icon.css`, `menu.css`, `pagination.css`, `select.css`, `skeleton.css`, `table.css`, `tabs.css`, `tag.css`, `zz-reduced-motion.css`. 전용 스크립트: `datatable-draw.js`, `h-bottom-sheet.js`, `h-datatable.js`, `h-dialog.js`, `h-float.js`, `h-listbox.js`, `h-menu.js`, `h-runtime.js`, `h-select.js`, `h-stack.js`, `h-start.js`, `h-tabs.js`. 아이콘: `caret-down`, `caret-left`, `caret-right`, `check`, `columns`, `dots-three-vertical`, `export`, `magnifying-glass`, `tray`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [Cluster](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Cluster.md), [Container](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Container.md), [Divider](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Frame.md), [Grid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Grid.md), [Lines](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Lines.md), [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md), [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Section.md), [Stack](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stack.md), [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `@cherrie-labs/ui/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 행이 20개를 넘거나, 사용자가 찾고·고르고·한꺼번에 처리해야 할 때 쓴다.
- **클라이언트 모드(기본)**는 행이 수천 개 안쪽일 때, **서버 모드**(`data-mode="server"`)는 수천 개를 넘거나 서버가 정렬·검색을 맡을 때 쓴다.

### 쓰지 않을 때

- 읽기만 하는 짧은 표는 `Table`로 충분하다.

## 마크업

```html
<div class="cherrie-datatable" data-cherrie="datatable" data-size="20">
  <div class="cherrie-datatable__head">
    <div class="cherrie-datatable__toolbar" data-cherrie-part="toolbar">
      <div class="cherrie-input-wrap cherrie-datatable__search">…<input class="cherrie-input cherrie-input--sm" type="search" data-dt="search"></div>
      <div class="cherrie-datatable__filters"><button class="cherrie-tag cherrie-tag--filter" aria-pressed="false"
        data-dt-filter data-col="role" data-value="관리자">관리자</button></div>
      <div class="cherrie-datatable__tools">열 Menu(<code>data-dt-columns</code>) · 행 높이 분할 단추 · 주 동작</div>
    </div>
    <div class="cherrie-datatable__bulk" data-cherrie-part="bulk">
      <span class="cherrie-datatable__count"><span data-dt="count">0</span>개 선택됨</span>
      <button data-action="export">내보내기</button> <button data-dt="clear">선택 해제</button>
    </div>
  </div>
  <div class="cherrie-table-wrap cherrie-table-wrap--scroll"><table class="cherrie-table">
    <thead>… <th data-col="name" data-type="text" aria-sort="none">…</th></thead>
    <tbody><tr data-key="u1"><td data-col="name" data-value="김하늘">…</td></tr></tbody>
  </table></div>
  <div class="cherrie-datatable__foot">
    <span data-dt="range"></span> <span class="cherrie-select-wrap" data-cherrie="select"><select class="cherrie-select cherrie-select--sm" data-dt="size">…</select></span> <nav class="cherrie-pagination" data-dt="pagination"></nav>
  </div>
  <div class="cherrie-sr-only" role="status" aria-live="polite" data-dt="live"></div>
</div>
```

- 행은 `tr[data-key]`, 열 칸은 `data-col`. 정렬값은 `data-value`(없으면 글자)이고, 열 머리의 `data-type`(`text`·`number`·`date`)으로 비교 방식을 정한다. 숫자·날짜는 숫자로, 글자는 `localeCompare('ko')`로 비교한다.
- 열 폭: 숫자·날짜 열(`data-type="number"`·`"date"`) 칸에는 스크립트가 `cherrie-table__nowrap`을 달아 「12-07 / 20:56」처럼 감기지 않고 내용 폭이다(`Table` 「남는 폭을 가질 열은 하나다」). 글 열이 둘 이상이면 이름 열 머리에 `cherrie-table__primary`를 달고, 역할처럼 띄어쓰기가 있는 짧은 값(「보기 전용」) 칸에는 `cherrie-table__nowrap`을 단다. 남는 폭을 가질 열이 있는 표는 거르기·탭으로 행이 바뀌어도 짧은 열이 한 번 넓어진 폭 아래로 줄지 않는다(창 폭이 바뀌면 다시 잰다). 펼친 하위 표의 첫 칸 글자는 부모 이름 칸의 글자(썸네일 뒤)에 맞춘다.
- 열 보이기 메뉴 항목은 `role="menuitemcheckbox"`와 `data-value="<열 이름>"`이다. 행 높이는 `cherrie-tabs--segmented` 탭에 `data-rows`를 단다. 값은 `single`·`default`·`comfortable`이고, 라벨은 「한 줄 · 기본 · 넉넉」이다. 세 탭은 사이트 밀도와 상관없이 모두 둔다. `single`은 표에 `cherrie-table--compact`(행 33px)와 `cherrie-table--single`을 건다. `cherrie-table--single`은 보조 줄(`cherrie-table__sub`)을 화면에서만 숨겨 모든 행을 한 줄로 만든다. 화면 낭독기는 보조 줄을 그대로 읽는다. 스크립트는 숨긴 글을 그 칸의 `title`로도 옮긴다. 640px 미만에서 쌓인 표는 보조 줄을 숨기지 않는다(손가락 화면에는 `title`을 볼 방법이 없다). 다른 탭으로 돌아오면 원래 `title`로 되돌린다. 보조 줄의 내용은 행을 열면 나오는 상세에도 둔다. `comfortable`은 `cherrie-table--comfortable`을 건다. `default`는 변형 없이 사이트 밀도를 따른다. 640px 미만에서 표가 카드처럼 쌓이면 세 값 모두 행 높이가 같다. 2026-12-07 전에 쓰던 `data-density`(값 `compact`·`default`·`comfortable`)도 당분간 읽는다. 스크립트가 시작할 때 이 속성을 `data-rows`로 바꿔 쓰고 지운다. 값 `compact`는 `single`로 바꾼다. 탭 단추에 `data-density`가 남으면 밀도 선택자(`[data-density]`)가 그 단추에 걸리므로, 마크업도 `data-rows`로 고친다. 모르는 값을 적으면 콘솔에 경고를 남긴다.
- 펼침 행은 `tr.cherrie-table__detail[data-detail-for="<key>"]`, 열 수 있는 행은 `data-href`나 `data-open`(또는 감싸개에 `data-row-open`)이다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. 이름(`aria-label`)처럼 내용에 따라 달라지는 속성은 위 「마크업」과 같게 준다. 부위를 잇는 `id`·`aria-controls`·`aria-labelledby`와 상태 속성(`aria-selected`·`aria-expanded`·`aria-sort`)은 부품이 스스로 단다. 손으로 준 것이 있으면 그것을 쓰므로, 상태 속성을 직접 적으면 그 값에 묶인다. 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

서버 구성요소를 쓰는 프레임워크(Next.js App Router)에서는 이 코드를 첫 줄에 `"use client"`를 적은 파일에 둔다. 서버 구성요소 파일에서는 `DataTable.Root` 같은 점 표기가 `undefined`가 되어 빌드가 「Element type is invalid」로 실패한다. 서버 구성요소 파일에서 바로 쓰려면 부품별 경로 `@cherrie-labs/ui/react/data-table`에서 부위를 이름 붙은 내보내기로 가져온다(`<DataTable.Root>` → `<DataTableRoot>`). 두 꼴의 예는 [헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md) 「서버 구성요소에서 쓰기」에 있다.

```jsx
import { DataTable } from "@cherrie-labs/ui/react";

<DataTable>
  <DataTable.Root>
    <DataTable.Header>
      <DataTable.Toolbar>
        <DataTable.SearchBox>
          <DataTable.Search />
        </DataTable.SearchBox>
        <DataTable.Filters>
          <DataTable.Filter>…</DataTable.Filter>
        </DataTable.Filters>
        <DataTable.Tools>…</DataTable.Tools>
      </DataTable.Toolbar>
      <DataTable.Bulk>
        <DataTable.CountBox>
          <DataTable.Count>…</DataTable.Count>
        </DataTable.CountBox>
        <DataTable.BulkActions>
          <DataTable.Action>…</DataTable.Action>
        </DataTable.BulkActions>
        <DataTable.Clear>…</DataTable.Clear>
      </DataTable.Bulk>
    </DataTable.Header>
    <DataTable.Wrap>
      <DataTable.Table>
        <thead>
          <tr>
            <DataTable.ColumnHeader>
              <DataTable.SortButton>…</DataTable.SortButton>
            </DataTable.ColumnHeader>
            <th>
              <DataTable.SelectAll />
            </th>
          </tr>
        </thead>
        <DataTable.Body>
          <DataTable.Row>
            <td>
              <DataTable.RowSelect />
              <DataTable.Expand>…</DataTable.Expand>
            </td>
          </DataTable.Row>
          <tr>
            <td>
              <DataTable.ClearSearch>…</DataTable.ClearSearch>
            </td>
          </tr>
        </DataTable.Body>
      </DataTable.Table>
    </DataTable.Wrap>
    <DataTable.Foot>
      <DataTable.Range>…</DataTable.Range>
      <DataTable.FootEnd>
        <DataTable.SizeLabel>
          <DataTable.PageSize>
            <option>…</option>
          </DataTable.PageSize>
        </DataTable.SizeLabel>
        <DataTable.Page>…</DataTable.Page>
      </DataTable.FootEnd>
    </DataTable.Foot>
    <DataTable.Live>…</DataTable.Live>
  </DataTable.Root>
</DataTable>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<DataTable.Root>` | `div` | `cherrie-datatable` | `variant?: "scroll"` | 헤드리스는 정렬·검색·거르기·선택·펼침·쪽 상태와 행 사이 키 이동만 한다. 좁은 폭 쌓기(cherrie-table--stack)·열 폭 잠금·쪽 넘김 단추·빈 행·불러오는 중 행도 그리기 몫이다 |
| `<DataTable.Header>` | `div` | `cherrie-datatable__head` | 없음 |  |
| `<DataTable.Toolbar>` | `div` | `cherrie-datatable__toolbar` | 없음 | 고른 행이 있으면 inert(일괄 막대와 자리를 바꾼다) |
| `<DataTable.SearchBox>` | `div` | `cherrie-input-wrap cherrie-datatable__search` | 없음 |  |
| `<DataTable.Search>` | `input` | `cherrie-input cherrie-input--sm` | 없음 | 친 뒤 150ms 뒤에 거른다. Enter 는 바로 |
| `<DataTable.Filters>` | `div` | `cherrie-datatable__filters` | 없음 |  |
| `<DataTable.Filter>` | `button` | `cherrie-tag cherrie-tag--filter` | 없음 | data-dt-filter 와 data-col·data-value. 같은 열의 값끼리는 하나라도 맞으면 남긴다 |
| `<DataTable.Tools>` | `div` | `cherrie-datatable__tools` | 없음 | 열 보이기 메뉴(data-dt-columns)·행 높이 탭(data-rows)·단추 자리 |
| `<DataTable.Bulk>` | `div` | `cherrie-datatable__bulk` | 없음 | 고른 행이 없으면 inert |
| `<DataTable.CountBox>` | `span` | `cherrie-datatable__count` | 없음 |  |
| `<DataTable.Count>` | `span` | 없음 | 없음 | 고른 행 수(천 단위 쉼표)를 헤드리스가 채운다 |
| `<DataTable.BulkActions>` | `div` | `cherrie-datatable__bulk-actions` | 없음 |  |
| `<DataTable.Action>` | `button` | `cherrie-btn cherrie-btn--text cherrie-btn--sm` | 없음 | data-action. 누르면 cherrie-datatable:bulk { action, keys } |
| `<DataTable.Clear>` | `button` | `cherrie-btn cherrie-btn--text cherrie-btn--sm cherrie-datatable__bulk-end` | 없음 | 선택을 풀고 검색 칸으로 초점을 옮긴다 |
| `<DataTable.Wrap>` | `div` | `cherrie-table-wrap` | `scroll?: boolean` · `stack?: boolean` | Table.Wrap 과 같다: 가로로 넘치면 헤드리스 넘침 명세(overflow)가 data-overflow-start·end(세로 스크롤 상자는 bottom)를 단다 |
| `<DataTable.Table>` | `table` | `cherrie-table` | 없음 |  |
| `<DataTable.ColumnHeader>` | `th` | 없음 | 없음 | aria-sort 를 단 머리가 정렬할 수 있는 열이다. data-col·data-type(text·number·date)·data-label. 처음 정렬은 마크업의 aria-sort(ascending·descending)에서 읽는다. 바닐라는 aria-sort 없이 data-col 만 단 머리도 이 부위로 읽어 짧은 열의 폭만 잠근다(min-width) |
| `<DataTable.SortButton>` | `button` | `cherrie-table__sort` | 없음 | 없으면 그리기가 머리 글자를 감싸 만든다 |
| `<DataTable.SelectAll>` | `input` | 없음 | 없음 | 이 쪽의 행을 모두 고르거나 푼다. 일부만 골랐으면 indeterminate |
| `<DataTable.Body>` | `tbody` | 없음 | 없음 |  |
| `<DataTable.Row>` | `tr` | 없음 | 없음 | data-key 가 행 key. 열 수 있는 행(data-href·data-open, 또는 뿌리에 data-row-open)은 하나만 tabindex 0 이고 ↑↓·Home·End 로 옮기고 Enter·누르기로 연다(cherrie-datatable:open, 막지 않으면 data-href 로 간다) |
| `<DataTable.RowSelect>` | `input` | 없음 | 없음 |  |
| `<DataTable.Expand>` | `button` | `cherrie-table__expand` | 없음 | aria-controls 로 상세 행(tr.cherrie-table__detail[data-detail-for])을 가리킨다 |
| `<DataTable.ClearSearch>` | `button` | `cherrie-btn cherrie-btn--secondary cherrie-btn--sm` | 없음 | 검색 결과가 없을 때 빈 행에 그리기가 넣는다 |
| `<DataTable.Foot>` | `div` | `cherrie-datatable__foot` | 없음 |  |
| `<DataTable.Range>` | `span` | `cherrie-datatable__range` | 없음 | 「1–10 / 37건」. 그리기가 채운다 |
| `<DataTable.FootEnd>` | `div` | `cherrie-datatable__foot-end` | 없음 |  |
| `<DataTable.SizeLabel>` | `label` | `cherrie-datatable__size` | 없음 |  |
| `<DataTable.PageSize>` | `select` | `cherrie-select cherrie-select--sm` | 없음 |  |
| `<DataTable.Page>` | `button` | 없음 | 없음 | data-pg 에 쪽 번호·prev·next. 쪽 넘김(nav[data-dt=pagination])은 그리기가 짓는다 |
| `<DataTable.Live>` | `div` | `cherrie-sr-only` | 없음 | 알림 칸. 비웠다가 30ms 뒤에 적는다 |

공급자(`<DataTable>`)는 DOM을 그리지 않고 상태를 쥔다.

- 제어 값: `sort` · `defaultSort` · `onSortChange`. 값 prop(`sort`)을 주면 제어 모드이고, 사용자가 조작하면 요청만 온다(`onSortChange`).
- 제어 값: `selected` · `defaultSelected` · `onSelectedChange`. 값 prop(`selected`)을 주면 제어 모드이고, 사용자가 조작하면 요청만 온다(`onSelectedChange`).
- 제어 값: `expanded` · `defaultExpanded` · `onExpandedChange`. 값 prop(`expanded`)을 주면 제어 모드이고, 사용자가 조작하면 요청만 온다(`onExpandedChange`).
- 제어 값: `search` · `defaultSearch` · `onSearchChange`. 값 prop(`search`)을 주면 제어 모드이고, 사용자가 조작하면 요청만 온다(`onSearchChange`).
- 제어 값: `pageSize` · `defaultPageSize` · `onPageSizeChange`. 값 prop(`pageSize`)을 주면 제어 모드이고, 사용자가 조작하면 요청만 온다(`onPageSizeChange`).
- 제어 값: `page` · `defaultPage` · `onPageChange`. 값 prop(`page`)을 주면 제어 모드이고, 사용자가 조작하면 요청만 온다(`onPageChange`).
- 옵션: `mode?: "" | "server"` · `total?: number` · `rowOpen?: boolean`
- 명령형 API: `setRows()` · `isLatest()` · `sync()` · `setHidden()` · `setLoading()` · `getSelection()` · `clearSelection()` · `setCurrent()` · `refresh()` · `relock()` · `announce()`. 공급자 `apiRef`로 받거나 공급자 안에서 `DataTable.useApi()`로 읽는다.
- 사건: 이 문서의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).
- 모양 없이 행동만 쓰려면 `DataTable.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 [헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md)에 있다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://cherrie-labs.github.io/cherrie-ui/components/DataTable/preview.html?example=<이름>`을 연다.

### 클라이언트 모드

머리를 눌러 정렬하고, 검색·필터·체크·열 보이기·행 높이·쪽 넘기기를 모두 눌러 볼 수 있다. 행을 누르면 아래 칸에 이벤트가 찍힌다

```html
<section class="cherrie-stack cherrie-stack--12">
  <div class="cherrie-datatable" id="dt-client" data-cherrie="datatable" data-size="10" data-row-open>
    <div class="cherrie-datatable__head">
      <div data-cherrie-part="toolbar" class="cherrie-datatable__toolbar">
        <div class="cherrie-input-wrap cherrie-datatable__search">
          <i class="cherrie-icon" data-icon="magnifying-glass"></i>
          <input class="cherrie-input cherrie-input--sm" type="search" data-dt="search" placeholder="이름·이메일로 찾기" aria-label="팀원 검색">
        </div>
        <div class="cherrie-datatable__filters" role="group" aria-label="역할로 거르기">
          <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false" data-dt-filter data-col="role" data-value="관리자">관리자</button>
          <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false" data-dt-filter data-col="role" data-value="편집자">편집자</button>
          <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false" data-dt-filter data-col="role" data-value="보기 전용">보기 전용</button>
        </div>
        <div class="cherrie-datatable__tools">
          <div class="cherrie-menu-anchor">
            <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-cherrie="menu" data-dt-columns aria-controls="dt-cols"><i class="cherrie-icon" data-icon="columns"></i>열</button>
            <div class="cherrie-menu cherrie-menu--end" id="dt-cols" popover>
              <div class="cherrie-menu__label" role="presentation">보이는 열</div>
              <button type="button" class="cherrie-menu__item" role="menuitemcheckbox" aria-checked="true" data-value="role"><span class="cherrie-menu__check"><i class="cherrie-icon" data-icon="check"></i></span><span class="cherrie-menu__text">역할</span></button>
              <button type="button" class="cherrie-menu__item" role="menuitemcheckbox" aria-checked="true" data-value="status"><span class="cherrie-menu__check"><i class="cherrie-icon" data-icon="check"></i></span><span class="cherrie-menu__text">상태</span></button>
              <button type="button" class="cherrie-menu__item" role="menuitemcheckbox" aria-checked="true" data-value="seen"><span class="cherrie-menu__check"><i class="cherrie-icon" data-icon="check"></i></span><span class="cherrie-menu__text">마지막 접속</span></button>
              <button type="button" class="cherrie-menu__item" role="menuitemcheckbox" aria-checked="true" data-value="projects"><span class="cherrie-menu__check"><i class="cherrie-icon" data-icon="check"></i></span><span class="cherrie-menu__text">프로젝트</span></button>
            </div>
          </div>
          <div class="cherrie-tabs cherrie-tabs--segmented" data-variant="segmented" data-cherrie="tabs">
            <div class="cherrie-tabs__list" role="tablist" aria-label="행 높이">
              <button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="false" tabindex="-1" data-rows="single">한 줄</button>
              <button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="true" data-rows="default">기본</button>
              <button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="false" tabindex="-1" data-rows="comfortable">넉넉</button>
            </div>
          </div>
          <button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm" id="dt-invite">팀원 초대</button>
        </div>
      </div>
      <div data-cherrie-part="bulk" class="cherrie-datatable__bulk" role="group" aria-label="선택한 팀원 일괄 동작">
        <span class="cherrie-datatable__count"><span data-dt="count">0</span>개 선택됨</span>
        <div class="cherrie-datatable__bulk-actions">
          <button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--sm" data-action="export">내보내기</button>
          <button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--sm" data-action="role">역할 바꾸기</button>
          <button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--sm" data-action="remove">삭제</button>
        </div>
        <button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--sm cherrie-datatable__bulk-end" data-dt="clear">선택 해제</button>
      </div>
    </div>
    <div class="cherrie-table-wrap cherrie-table-wrap--scroll" style="--_max:520px">
      <table class="cherrie-table">
        <caption class="cherrie-sr-only">팀원 목록</caption>
        <thead>
          <tr>
            <th scope="col" class="cherrie-table__select">
              <label class="cherrie-check">
                <input type="checkbox" aria-label="이 쪽 전체 선택">
                <span class="cherrie-check__box">
                  <svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                  <svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                </span>
              </label>
            </th>
            <th scope="col" style="width:40px"><span class="cherrie-sr-only">자세히</span></th>
            <th scope="col" class="cherrie-table__primary" data-col="name" data-type="text" aria-sort="none">
              <button type="button" class="cherrie-table__sort">
                이름
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline class="cherrie-table__sort-up" points="7 9 12 4 17 9"/><polyline class="cherrie-table__sort-down" points="7 15 12 20 17 15"/></svg>
              </button>
            </th>
            <th scope="col" data-col="role" data-type="text" aria-sort="none">
              <button type="button" class="cherrie-table__sort">
                역할
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline class="cherrie-table__sort-up" points="7 9 12 4 17 9"/><polyline class="cherrie-table__sort-down" points="7 15 12 20 17 15"/></svg>
              </button>
            </th>
            <th scope="col" data-col="status" data-type="text" aria-sort="none">
              <button type="button" class="cherrie-table__sort">
                상태
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline class="cherrie-table__sort-up" points="7 9 12 4 17 9"/><polyline class="cherrie-table__sort-down" points="7 15 12 20 17 15"/></svg>
              </button>
            </th>
            <th scope="col" data-col="seen" data-type="date" aria-sort="none">
              <button type="button" class="cherrie-table__sort">
                마지막 접속
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline class="cherrie-table__sort-up" points="7 9 12 4 17 9"/><polyline class="cherrie-table__sort-down" points="7 15 12 20 17 15"/></svg>
              </button>
            </th>
            <th scope="col" class="cherrie-table__num" data-col="projects" data-type="number" aria-sort="none">
              <button type="button" class="cherrie-table__sort">
                프로젝트
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline class="cherrie-table__sort-up" points="7 9 12 4 17 9"/><polyline class="cherrie-table__sort-down" points="7 15 12 20 17 15"/></svg>
              </button>
            </th>
            <th scope="col" class="cherrie-table__actions"><span class="cherrie-sr-only">동작</span></th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
    </div>
    <div class="cherrie-datatable__foot">
      <span class="cherrie-datatable__range" data-dt="range"></span>
      <div class="cherrie-datatable__foot-end">
        <label class="cherrie-datatable__size">
          쪽당
          <span class="cherrie-select-wrap" data-cherrie="select">
            <select class="cherrie-select cherrie-select--sm" data-dt="size" aria-label="쪽당 개수">
              <option value="10">10개</option>
              <option value="20">20개</option>
              <option value="50">50개</option>
            </select>
            <i class="cherrie-icon" data-icon="caret-down"></i>
          </span>
        </label>
        <nav class="cherrie-pagination" data-dt="pagination" aria-label="쪽 넘김"></nav>
      </div>
    </div>
    <div class="cherrie-sr-only" role="status" aria-live="polite" data-dt="live"></div>
  </div>
  <script>
    (() => {
      /* 고정 데이터(난수 없음) — 이름, 메일 아이디 */
      const PEOPLE = "김하늘 haneul.kim|박서준 seojun.park|이도윤 doyun.lee|최유진 yujin.choi|정민재 minjae.jung|강서연 seoyeon.kang|조현우 hyunwoo.cho|윤지아 jia.yoon|장예준 yejun.jang|임수빈 subin.lim|한지호 jiho.han|오채원 chaewon.oh|서민준 minjun.seo|신하은 haeun.shin|권태양 taeyang.kwon|황소율 soyul.hwang|안주원 juwon.ahn|송다인 dain.song|류시우 siwoo.ryu|전아린 arin.jeon|홍지훈 jihoon.hong|문서아 seoa.moon|양준혁 junhyeok.yang|배나윤 nayoon.bae|백도현 dohyun.baek|허은서 eunseo.heo|남건우 geonwoo.nam|심하린 harin.sim|노지안 jian.no|하준서 junseo.ha|곽수아 sua.kwak|성민석 minseok.seong|차예린 yerin.cha|주태오 taeo.joo|우서진 seojin.woo|구하윤 hayoon.koo|민재희 jaehee.min".split("|");
      const ROLES = ["관리자", "편집자", "보기 전용"];
      const BASE = Date.UTC(2026, 9, 17, 7, 46); /* 10-17 16:46 (KST) */
      const S = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
      function build() {
        return PEOPLE.map((s, i) => {
          const p = s.split(" ");
          const status = i % 7 === 3 ? "초대 대기" : i % 11 === 5 ? "정지" : "활성";
          const ts = status === "초대 대기" ? 0 : BASE - ((i * i * 37 + i * 911) % 20000) * 60000;
          return { key: `u${i + 1}`, name: p[0], email: `${p[1]}@example.com`, role: ROLES[(i * 7 + 1) % 5 % 3], status, ts, projects: status === "초대 대기" ? 0 : (i * 5 + 3) % 19 };
        });
      }
      function two(n) { return n < 10 ? `0${n}` : String(n); }
      function when(ts) {
        if (!ts) return "—";
        const d = new Date(ts + 9 * 3600000);
        return `${two(d.getUTCMonth() + 1)}-${two(d.getUTCDate())} ${two(d.getUTCHours())}:${two(d.getUTCMinutes())}`;
      }
      const BADGE = { "활성": "success", "초대 대기": "warning", "정지": "danger" };
      function check(label) {
        return `<label class="cherrie-check"><input type="checkbox" aria-label="${label} 선택"><span class="cherrie-check__box"><svg class="cherrie-check__tick" ${S}><polyline points="20 6 9 17 4 12"/></svg><svg class="cherrie-check__dash" ${S}><line x1="5" y1="12" x2="19" y2="12"/></svg></span></label>`;
      }
      function fullRow(p) {
        const id = `m-${p.key}`;
        return `<tr data-key="${p.key}"><td class="cherrie-table__select">${check(p.name)}</td><td><button type="button" class="cherrie-table__expand" aria-expanded="false" aria-controls="d-${p.key}" aria-label="${p.name} 자세히 보기"><i class="cherrie-icon" data-icon="caret-right"></i></button></td><td data-col="name" data-value="${p.name}"><span class="cherrie-table__primary">${p.name}</span><span class="cherrie-table__sub">${p.email}</span></td><td class="cherrie-table__nowrap" data-col="role" data-value="${p.role}"><span class="cherrie-tag">${p.role}</span></td><td data-col="status" data-value="${p.status}"><span class="cherrie-badge cherrie-badge--${BADGE[p.status]}"><span class="cherrie-badge__dot"></span>${p.status}</span></td><td data-col="seen" data-value="${p.ts}">${p.ts ? `<time datetime="${new Date(p.ts).toISOString()}">${when(p.ts)}</time>` : when(p.ts)}</td><td class="cherrie-table__num" data-col="projects" data-value="${p.projects}">${p.projects}</td><td class="cherrie-table__actions"><div class="cherrie-menu-anchor"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm" data-cherrie="menu" aria-controls="${id}" aria-label="${p.name} 동작"><i class="cherrie-icon" data-icon="dots-three-vertical"></i></button><div class="cherrie-menu cherrie-menu--end" id="${id}" popover><button type="button" class="cherrie-menu__item" role="menuitem" data-value="edit"><span class="cherrie-menu__text">역할 바꾸기</span></button><button type="button" class="cherrie-menu__item" role="menuitem" data-value="resend"><span class="cherrie-menu__text">초대 다시 보내기</span></button><hr class="cherrie-menu__sep" role="separator"><button type="button" class="cherrie-menu__item cherrie-menu__item--danger" role="menuitem" data-value="remove"><span class="cherrie-menu__text">팀에서 내보내기</span></button></div></div></td></tr><tr class="cherrie-table__detail" data-detail-for="${p.key}" id="d-${p.key}"><td colspan="8">${p.name}님은 ${p.projects}개 프로젝트에 참여하고 있습니다. 초대 메일: ${p.email}</td></tr>`;
      }
      /* 기록 칸(id 로 찾는다)이 있으면 이벤트를 찍는다. 제품 코드에서는 이 자리에 화면 동작을 둔다 */
      function log(id, text) { const out = document.getElementById(id); if (out) out.textContent = text; }
      const client = document.getElementById("dt-client");
      let all = build();
      function load(list) { Cherrie.datatable.setRows(client, list.map(fullRow).join("")); }
      load(all);
      ["select", "bulk", "open", "sort", "search", "page"].forEach(n => {
        client.addEventListener(`cherrie-datatable:${n}`, e => {
          const d = e.detail || {};
          const txt = n === "open" ? d.key : JSON.stringify(d.keys || d);
          log("dt-out", `cherrie-datatable:${n} ${txt}`);
        });
      });
      client.addEventListener("cherrie-datatable:bulk", e => {
        if (e.detail.action !== "remove") return;
        const gone = {};
        e.detail.keys.forEach(k => { gone[k] = 1; });
        all = all.filter(p => !gone[p.key]);
        Cherrie.datatable.clearSelection(client);
        load(all);
        log("dt-out", `삭제한 뒤 ${all.length}명 남았습니다.`);
      });
      client.addEventListener("cherrie-menu:select", e => {
        if (e.target.hasAttribute("data-dt-columns")) return;
        const tr = e.target.closest("tr");
        log("dt-out", `행 동작 ${e.detail.value} — ${tr ? tr.getAttribute("data-key") : ""}`);
      });
      document.getElementById("dt-invite").addEventListener("click", () => { log("dt-out", "팀원 초대 단추를 눌렀습니다."); });
    })();
  </script>
</section>
```

### 서버 모드

정렬·검색·쪽 이동을 표가 직접 하지 않고 이벤트만 낸다. 이 시연은 이벤트마다 600ms 스켈레톤을 보이고 결과를 넣는다

```html
<section class="cherrie-stack cherrie-stack--12">
  <div class="cherrie-datatable" id="dt-server" data-cherrie="datatable" data-mode="server" data-size="5" data-total="37">
    <div class="cherrie-datatable__head">
      <div data-cherrie-part="toolbar" class="cherrie-datatable__toolbar">
        <div class="cherrie-input-wrap cherrie-datatable__search">
          <i class="cherrie-icon" data-icon="magnifying-glass"></i>
          <input class="cherrie-input cherrie-input--sm" type="search" data-dt="search" placeholder="이름·이메일로 찾기" aria-label="팀원 검색(서버)">
        </div>
      </div>
      <div data-cherrie-part="bulk" class="cherrie-datatable__bulk" role="group" aria-label="선택한 팀원 일괄 동작">
        <span class="cherrie-datatable__count"><span data-dt="count">0</span>개 선택됨</span>
        <div class="cherrie-datatable__bulk-actions">
          <button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--sm" data-action="export">내보내기</button>
        </div>
        <button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--sm cherrie-datatable__bulk-end" data-dt="clear">선택 해제</button>
      </div>
    </div>
    <div class="cherrie-table-wrap cherrie-table-wrap--scroll">
      <table class="cherrie-table">
        <caption class="cherrie-sr-only">팀원 목록(서버)</caption>
        <thead>
          <tr>
            <th scope="col" class="cherrie-table__select">
              <label class="cherrie-check">
                <input type="checkbox" aria-label="이 쪽 전체 선택">
                <span class="cherrie-check__box">
                  <svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                  <svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                </span>
              </label>
            </th>
            <th scope="col" class="cherrie-table__primary" data-col="name" aria-sort="none">
              <button type="button" class="cherrie-table__sort">
                이름
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline class="cherrie-table__sort-up" points="7 9 12 4 17 9"/><polyline class="cherrie-table__sort-down" points="7 15 12 20 17 15"/></svg>
              </button>
            </th>
            <th scope="col" data-col="role">역할</th>
            <th scope="col" class="cherrie-table__num" data-col="projects" aria-sort="none">
              <button type="button" class="cherrie-table__sort">
                프로젝트
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline class="cherrie-table__sort-up" points="7 9 12 4 17 9"/><polyline class="cherrie-table__sort-down" points="7 15 12 20 17 15"/></svg>
              </button>
            </th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
    </div>
    <div class="cherrie-datatable__foot">
      <span class="cherrie-datatable__range" data-dt="range"></span>
      <div class="cherrie-datatable__foot-end">
        <label class="cherrie-datatable__size">
          쪽당
          <span class="cherrie-select-wrap" data-cherrie="select">
            <select class="cherrie-select cherrie-select--sm" data-dt="size" aria-label="쪽당 개수">
              <option value="5">5개</option>
              <option value="10">10개</option>
            </select>
            <i class="cherrie-icon" data-icon="caret-down"></i>
          </span>
        </label>
        <nav class="cherrie-pagination" data-dt="pagination" aria-label="쪽 넘김"></nav>
      </div>
    </div>
    <div class="cherrie-sr-only" role="status" aria-live="polite" data-dt="live"></div>
  </div>
  <script>
    (() => {
      /* 고정 데이터(난수 없음) — 이름, 메일 아이디 */
      const PEOPLE = "김하늘 haneul.kim|박서준 seojun.park|이도윤 doyun.lee|최유진 yujin.choi|정민재 minjae.jung|강서연 seoyeon.kang|조현우 hyunwoo.cho|윤지아 jia.yoon|장예준 yejun.jang|임수빈 subin.lim|한지호 jiho.han|오채원 chaewon.oh|서민준 minjun.seo|신하은 haeun.shin|권태양 taeyang.kwon|황소율 soyul.hwang|안주원 juwon.ahn|송다인 dain.song|류시우 siwoo.ryu|전아린 arin.jeon|홍지훈 jihoon.hong|문서아 seoa.moon|양준혁 junhyeok.yang|배나윤 nayoon.bae|백도현 dohyun.baek|허은서 eunseo.heo|남건우 geonwoo.nam|심하린 harin.sim|노지안 jian.no|하준서 junseo.ha|곽수아 sua.kwak|성민석 minseok.seong|차예린 yerin.cha|주태오 taeo.joo|우서진 seojin.woo|구하윤 hayoon.koo|민재희 jaehee.min".split("|");
      const ROLES = ["관리자", "편집자", "보기 전용"];
      const BASE = Date.UTC(2026, 9, 17, 7, 46); /* 10-17 16:46 (KST) */
      const S = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
      function build() {
        return PEOPLE.map((s, i) => {
          const p = s.split(" ");
          const status = i % 7 === 3 ? "초대 대기" : i % 11 === 5 ? "정지" : "활성";
          const ts = status === "초대 대기" ? 0 : BASE - ((i * i * 37 + i * 911) % 20000) * 60000;
          return { key: `u${i + 1}`, name: p[0], email: `${p[1]}@example.com`, role: ROLES[(i * 7 + 1) % 5 % 3], status, ts, projects: status === "초대 대기" ? 0 : (i * 5 + 3) % 19 };
        });
      }
      function two(n) { return n < 10 ? `0${n}` : String(n); }
      function when(ts) {
        if (!ts) return "—";
        const d = new Date(ts + 9 * 3600000);
        return `${two(d.getUTCMonth() + 1)}-${two(d.getUTCDate())} ${two(d.getUTCHours())}:${two(d.getUTCMinutes())}`;
      }
      const BADGE = { "활성": "success", "초대 대기": "warning", "정지": "danger" };
      function check(label) {
        return `<label class="cherrie-check"><input type="checkbox" aria-label="${label} 선택"><span class="cherrie-check__box"><svg class="cherrie-check__tick" ${S}><polyline points="20 6 9 17 4 12"/></svg><svg class="cherrie-check__dash" ${S}><line x1="5" y1="12" x2="19" y2="12"/></svg></span></label>`;
      }
      function serverRow(p) {
        return `<tr data-key="${p.key}"><td class="cherrie-table__select">${check(p.name)}</td><td data-col="name"><span class="cherrie-table__primary">${p.name}</span><span class="cherrie-table__sub">${p.email}</span></td><td data-col="role"><span class="cherrie-tag">${p.role}</span></td><td class="cherrie-table__num" data-col="projects">${p.projects}</td></tr>`;
      }
      /* 기록 칸(id 로 찾는다)이 있으면 이벤트를 찍는다. 제품 코드에서는 이 자리에 화면 동작을 둔다 */
      function log(id, text) { const out = document.getElementById(id); if (out) out.textContent = text; }
      const server = document.getElementById("dt-server");
      const all = build();
      /* 가짜 서버: 정렬·검색·쪽 상태를 들고 있다가 요청 때의 상태로 600ms(window.dtServerDelay 로 바꿀 수 있다) 뒤 결과를 돌려준다.
         요청 이벤트의 detail.id 를 setRows 에 돌려주면 늦게 온 옛 응답은 표가 버린다 */
      const q = { key: "", dir: "none", q: "", page: 1, size: 5 };
      function fetchRows(id) {
        const req = { ...q };
        Cherrie.datatable.setLoading(server, true);
        log("dt-out-s", `요청 ${JSON.stringify(req)}`);
        setTimeout(() => {
          let list = all.filter(p => !req.q || (p.name + p.email).includes(req.q));
          if (req.key && req.dir !== "none") {
            const s = req.dir === "asc" ? 1 : -1;
            list = list.slice().sort((a, b) => {
              const r = req.key === "name" ? a.name.localeCompare(b.name, "ko") : a.projects - b.projects;
              return r * s;
            });
          }
          const rows = list.slice((req.page - 1) * req.size, req.page * req.size);
          Cherrie.datatable.setRows(server, rows.map(serverRow).join(""), { total: list.length, page: req.page, id });
          log("dt-out-s", `응답 ${rows.length}행 / 전체 ${list.length}건`);
        }, window.dtServerDelay ?? 600);
      }
      server.addEventListener("cherrie-datatable:sort", e => { q.key = e.detail.key; q.dir = e.detail.dir; q.page = 1; fetchRows(e.detail.id); });
      server.addEventListener("cherrie-datatable:search", e => { q.q = e.detail.q; q.page = 1; fetchRows(e.detail.id); });
      server.addEventListener("cherrie-datatable:page", e => { q.page = e.detail.page; q.size = e.detail.size; fetchRows(e.detail.id); });
      fetchRows();
    })();
  </script>
</section>
```

### 390px 틀

1행은 이름(title)과 상태(end), 2행은 역할 · 마지막 접속(meta)다. 행에 초점을 두고 ↑↓ Home End로 옮기고, Enter로 연다. 한 번 열면 ↑↓이 연 행을 따라 바꾼다

```html
<section class="cherrie-stack cherrie-stack--12">
  <div class="cherrie-datatable" id="dt-narrow" data-cherrie="datatable" data-size="6" data-row-open>
    <div class="cherrie-datatable__head">
      <div data-cherrie-part="toolbar" class="cherrie-datatable__toolbar">
        <div class="cherrie-input-wrap cherrie-datatable__search">
          <i class="cherrie-icon" data-icon="magnifying-glass"></i>
          <input class="cherrie-input cherrie-input--sm" type="search" data-dt="search" placeholder="이름·이메일로 찾기" aria-label="팀원 검색(좁은 폭)">
        </div>
        <div class="cherrie-datatable__tools">
          <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm"><i class="cherrie-icon" data-icon="export"></i>내보내기</button>
        </div>
      </div>
    </div>
    <div class="cherrie-table-wrap">
      <table class="cherrie-table">
        <caption class="cherrie-sr-only">팀원 목록(좁은 폭)</caption>
        <thead>
          <tr>
            <th scope="col" class="cherrie-table__primary" data-col="name" data-type="text" aria-sort="none">이름</th>
            <th scope="col" data-col="role" data-type="text">역할</th>
            <th scope="col" data-col="status" data-type="text" data-narrow="end">상태</th>
            <th scope="col" data-col="seen" data-type="date">마지막 접속</th>
            <th scope="col" class="cherrie-table__num" data-col="projects" data-type="number" data-narrow="hide">프로젝트</th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
    </div>
    <div class="cherrie-datatable__foot">
      <span class="cherrie-datatable__range" data-dt="range"></span>
      <nav class="cherrie-pagination" data-dt="pagination" aria-label="쪽 넘김"></nav>
    </div>
    <div class="cherrie-sr-only" role="status" aria-live="polite" data-dt="live"></div>
  </div>
  <script>
    (() => {
      /* 고정 데이터(난수 없음) — 이름, 메일 아이디 */
      const PEOPLE = "김하늘 haneul.kim|박서준 seojun.park|이도윤 doyun.lee|최유진 yujin.choi|정민재 minjae.jung|강서연 seoyeon.kang|조현우 hyunwoo.cho|윤지아 jia.yoon|장예준 yejun.jang|임수빈 subin.lim|한지호 jiho.han|오채원 chaewon.oh|서민준 minjun.seo|신하은 haeun.shin|권태양 taeyang.kwon|황소율 soyul.hwang|안주원 juwon.ahn|송다인 dain.song|류시우 siwoo.ryu|전아린 arin.jeon|홍지훈 jihoon.hong|문서아 seoa.moon|양준혁 junhyeok.yang|배나윤 nayoon.bae|백도현 dohyun.baek|허은서 eunseo.heo|남건우 geonwoo.nam|심하린 harin.sim|노지안 jian.no|하준서 junseo.ha|곽수아 sua.kwak|성민석 minseok.seong|차예린 yerin.cha|주태오 taeo.joo|우서진 seojin.woo|구하윤 hayoon.koo|민재희 jaehee.min".split("|");
      const ROLES = ["관리자", "편집자", "보기 전용"];
      const BASE = Date.UTC(2026, 9, 17, 7, 46); /* 10-17 16:46 (KST) */
      const S = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
      function build() {
        return PEOPLE.map((s, i) => {
          const p = s.split(" ");
          const status = i % 7 === 3 ? "초대 대기" : i % 11 === 5 ? "정지" : "활성";
          const ts = status === "초대 대기" ? 0 : BASE - ((i * i * 37 + i * 911) % 20000) * 60000;
          return { key: `u${i + 1}`, name: p[0], email: `${p[1]}@example.com`, role: ROLES[(i * 7 + 1) % 5 % 3], status, ts, projects: status === "초대 대기" ? 0 : (i * 5 + 3) % 19 };
        });
      }
      function two(n) { return n < 10 ? `0${n}` : String(n); }
      function when(ts) {
        if (!ts) return "—";
        const d = new Date(ts + 9 * 3600000);
        return `${two(d.getUTCMonth() + 1)}-${two(d.getUTCDate())} ${two(d.getUTCHours())}:${two(d.getUTCMinutes())}`;
      }
      const BADGE = { "활성": "success", "초대 대기": "warning", "정지": "danger" };
      function check(label) {
        return `<label class="cherrie-check"><input type="checkbox" aria-label="${label} 선택"><span class="cherrie-check__box"><svg class="cherrie-check__tick" ${S}><polyline points="20 6 9 17 4 12"/></svg><svg class="cherrie-check__dash" ${S}><line x1="5" y1="12" x2="19" y2="12"/></svg></span></label>`;
      }
      function narrowRow(p) {
        return `<tr data-key="${p.key}"><td data-col="name" data-value="${p.name}"><span class="cherrie-table__primary">${p.name}</span><span class="cherrie-table__sub">${p.email}</span></td><td class="cherrie-table__nowrap" data-col="role" data-value="${p.role}">${p.role}</td><td data-col="status" data-value="${p.status}"><span class="cherrie-badge cherrie-badge--${BADGE[p.status]}"><span class="cherrie-badge__dot"></span>${p.status}</span></td><td data-col="seen" data-value="${p.ts}">${p.ts ? `<time datetime="${new Date(p.ts).toISOString()}">${when(p.ts)}</time>` : when(p.ts)}</td><td class="cherrie-table__num" data-col="projects" data-value="${p.projects}">${p.projects}</td></tr>`;
      }
      /* 기록 칸(id 로 찾는다)이 있으면 이벤트를 찍는다. 제품 코드에서는 이 자리에 화면 동작을 둔다 */
      function log(id, text) { const out = document.getElementById(id); if (out) out.textContent = text; }
      /* 좁은 폭: 연 행을 setCurrent 로 표시한다. 표시가 있는 동안 ↑↓ 이 연 행을 따라 바꾼다 */
      const narrow = document.getElementById("dt-narrow");
      Cherrie.datatable.setRows(narrow, build().map(narrowRow).join(""));
      narrow.addEventListener("cherrie-datatable:open", e => {
        Cherrie.datatable.setCurrent(narrow, e.detail.key);
        log("dt-out-n", `연 행: ${e.detail.key}`);
      });
    })();
  </script>
</section>
```

### 밀도 세 단계

표 행이 밀도를 따른다(33 · 45 · 55px). 도구 막대의 찾기 칸·거르기 칩·행 높이 탭·단추는 크기 변형 없이도 세 밀도 모두 32px이고, 손가락 화면·640px 미만에서 44px다. 도구 막대 밖의 분할 선택(cherrie-segmented)은 control-h(32 · 40 · 40)를 따른다. 「한 줄 · 기본 · 넉넉」 탭은 그 탭이 든 표 하나만 바꾼다

```html
<div class="cherrie-stack cherrie-stack--32">
  <section data-density="compact" aria-label="데이터 표 compact" class="cherrie-stack cherrie-stack--8">
    <div class="cherrie-segmented" data-cherrie="segmented" style="justify-self:start" role="radiogroup" aria-label="상태로 보기 (compact)">
      <span class="cherrie-segmented__thumb" data-cherrie-part="thumb" aria-hidden="true"></span>
      <label class="cherrie-segmented__item">
        <input class="cherrie-segmented__input" type="radio" name="dt-status-compact" value="모두" checked>
        <span>모두</span>
      </label>
      <label class="cherrie-segmented__item">
        <input class="cherrie-segmented__input" type="radio" name="dt-status-compact" value="활성">
        <span>활성</span>
      </label>
      <label class="cherrie-segmented__item">
        <input class="cherrie-segmented__input" type="radio" name="dt-status-compact" value="초대 대기">
        <span>초대 대기</span>
      </label>
    </div>
    <div class="cherrie-datatable" data-cherrie="datatable">
      <div class="cherrie-datatable__head">
        <div data-cherrie-part="toolbar" class="cherrie-datatable__toolbar">
          <div class="cherrie-input-wrap cherrie-datatable__search">
            <i class="cherrie-icon" data-icon="magnifying-glass"></i>
            <input class="cherrie-input" type="search" data-dt="search" placeholder="이름·이메일로 찾기" aria-label="팀원 검색 (compact)">
          </div>
          <div class="cherrie-datatable__filters" role="group" aria-label="역할로 거르기 (compact)">
            <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false" data-dt-filter data-col="role" data-value="관리자">관리자</button>
            <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false" data-dt-filter data-col="role" data-value="편집자">편집자</button>
          </div>
          <div class="cherrie-datatable__tools">
            <div class="cherrie-tabs cherrie-tabs--segmented" data-variant="segmented" data-cherrie="tabs">
              <div class="cherrie-tabs__list" role="tablist" aria-label="행 높이 (compact)">
                <button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="false" tabindex="-1" data-rows="single">한 줄</button>
                <button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="true" data-rows="default">기본</button>
                <button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="false" tabindex="-1" data-rows="comfortable">넉넉</button>
              </div>
            </div>
            <button type="button" class="cherrie-btn cherrie-btn--primary">팀원 초대</button>
          </div>
        </div>
      </div>
      <div class="cherrie-table-wrap">
        <table class="cherrie-table">
          <caption class="cherrie-sr-only">팀원 목록 (compact)</caption>
          <thead>
            <tr>
              <th scope="col" class="cherrie-table__primary" data-narrow="title">이름</th>
              <th scope="col" data-narrow="meta">역할</th>
              <th scope="col" data-narrow="meta">상태</th>
              <th scope="col" class="cherrie-table__num" data-col="projects" data-narrow="meta">프로젝트</th>
              <th scope="col" class="cherrie-table__actions" data-narrow="end"><span class="cherrie-sr-only">동작</span></th>
            </tr>
          </thead>
          <tbody>
            <tr data-key="member-1">
              <td class="cherrie-table__primary">김하늘</td>
              <td class="cherrie-table__nowrap" data-col="role" data-value="편집자">편집자</td>
              <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
              <td class="cherrie-table__num">12</td>
              <td class="cherrie-table__actions"></td>
            </tr>
            <tr data-key="member-2">
              <td class="cherrie-table__primary">박서준</td>
              <td class="cherrie-table__nowrap" data-col="role" data-value="편집자">편집자</td>
              <td><span class="cherrie-badge"><span class="cherrie-badge__dot"></span>초대 만료</span></td>
              <td class="cherrie-table__num">3</td>
              <td class="cherrie-table__actions">
                <button type="button" class="cherrie-btn cherrie-btn--secondary">초대 다시 보내기</button>
              </td>
            </tr>
            <tr data-key="member-3">
              <td class="cherrie-table__primary">이도윤</td>
              <td class="cherrie-table__nowrap" data-col="role" data-value="관리자">관리자</td>
              <td><span class="cherrie-badge cherrie-badge--warning"><span class="cherrie-badge__dot"></span>초대 대기</span></td>
              <td class="cherrie-table__num">7</td>
              <td class="cherrie-table__actions"></td>
            </tr>
            <tr data-key="member-4">
              <td><span class="cherrie-table__primary">정민호</span><span class="cherrie-table__sub">minho.jung@example.com</span></td>
              <td class="cherrie-table__nowrap" data-col="role" data-value="보기 전용">보기 전용</td>
              <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
              <td class="cherrie-table__num">0</td>
              <td class="cherrie-table__actions"></td>
            </tr>
            <tr data-key="member-5">
              <td class="cherrie-table__primary">최유진</td>
              <td class="cherrie-table__nowrap" data-col="role" data-value="편집자">편집자</td>
              <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
              <td class="cherrie-table__num">5</td>
              <td class="cherrie-table__actions"></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
  <section data-density="regular" aria-label="데이터 표 regular" class="cherrie-stack cherrie-stack--8">
    <div class="cherrie-segmented" data-cherrie="segmented" style="justify-self:start" role="radiogroup" aria-label="상태로 보기 (regular)">
      <span class="cherrie-segmented__thumb" data-cherrie-part="thumb" aria-hidden="true"></span>
      <label class="cherrie-segmented__item">
        <input class="cherrie-segmented__input" type="radio" name="dt-status-regular" value="모두" checked>
        <span>모두</span>
      </label>
      <label class="cherrie-segmented__item">
        <input class="cherrie-segmented__input" type="radio" name="dt-status-regular" value="활성">
        <span>활성</span>
      </label>
      <label class="cherrie-segmented__item">
        <input class="cherrie-segmented__input" type="radio" name="dt-status-regular" value="초대 대기">
        <span>초대 대기</span>
      </label>
    </div>
    <div class="cherrie-datatable" data-cherrie="datatable">
      <div class="cherrie-datatable__head">
        <div data-cherrie-part="toolbar" class="cherrie-datatable__toolbar">
          <div class="cherrie-input-wrap cherrie-datatable__search">
            <i class="cherrie-icon" data-icon="magnifying-glass"></i>
            <input class="cherrie-input" type="search" data-dt="search" placeholder="이름·이메일로 찾기" aria-label="팀원 검색 (regular)">
          </div>
          <div class="cherrie-datatable__filters" role="group" aria-label="역할로 거르기 (regular)">
            <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false" data-dt-filter data-col="role" data-value="관리자">관리자</button>
            <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false" data-dt-filter data-col="role" data-value="편집자">편집자</button>
          </div>
          <div class="cherrie-datatable__tools">
            <div class="cherrie-tabs cherrie-tabs--segmented" data-variant="segmented" data-cherrie="tabs">
              <div class="cherrie-tabs__list" role="tablist" aria-label="행 높이 (regular)">
                <button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="false" tabindex="-1" data-rows="single">한 줄</button>
                <button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="true" data-rows="default">기본</button>
                <button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="false" tabindex="-1" data-rows="comfortable">넉넉</button>
              </div>
            </div>
            <button type="button" class="cherrie-btn cherrie-btn--primary">팀원 초대</button>
          </div>
        </div>
      </div>
      <div class="cherrie-table-wrap">
        <table class="cherrie-table">
          <caption class="cherrie-sr-only">팀원 목록 (regular)</caption>
          <thead>
            <tr>
              <th scope="col" class="cherrie-table__primary" data-narrow="title">이름</th>
              <th scope="col" data-narrow="meta">역할</th>
              <th scope="col" data-narrow="meta">상태</th>
              <th scope="col" class="cherrie-table__num" data-col="projects" data-narrow="meta">프로젝트</th>
              <th scope="col" class="cherrie-table__actions" data-narrow="end"><span class="cherrie-sr-only">동작</span></th>
            </tr>
          </thead>
          <tbody>
            <tr data-key="member-6">
              <td class="cherrie-table__primary">김하늘</td>
              <td class="cherrie-table__nowrap" data-col="role" data-value="편집자">편집자</td>
              <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
              <td class="cherrie-table__num">12</td>
              <td class="cherrie-table__actions"></td>
            </tr>
            <tr data-key="member-7">
              <td class="cherrie-table__primary">박서준</td>
              <td class="cherrie-table__nowrap" data-col="role" data-value="편집자">편집자</td>
              <td><span class="cherrie-badge"><span class="cherrie-badge__dot"></span>초대 만료</span></td>
              <td class="cherrie-table__num">3</td>
              <td class="cherrie-table__actions">
                <button type="button" class="cherrie-btn cherrie-btn--secondary">초대 다시 보내기</button>
              </td>
            </tr>
            <tr data-key="member-8">
              <td class="cherrie-table__primary">이도윤</td>
              <td class="cherrie-table__nowrap" data-col="role" data-value="관리자">관리자</td>
              <td><span class="cherrie-badge cherrie-badge--warning"><span class="cherrie-badge__dot"></span>초대 대기</span></td>
              <td class="cherrie-table__num">7</td>
              <td class="cherrie-table__actions"></td>
            </tr>
            <tr data-key="member-9">
              <td><span class="cherrie-table__primary">정민호</span><span class="cherrie-table__sub">minho.jung@example.com</span></td>
              <td class="cherrie-table__nowrap" data-col="role" data-value="보기 전용">보기 전용</td>
              <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
              <td class="cherrie-table__num">0</td>
              <td class="cherrie-table__actions"></td>
            </tr>
            <tr data-key="member-10">
              <td class="cherrie-table__primary">최유진</td>
              <td class="cherrie-table__nowrap" data-col="role" data-value="편집자">편집자</td>
              <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
              <td class="cherrie-table__num">5</td>
              <td class="cherrie-table__actions"></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
  <section data-density="spacious" aria-label="데이터 표 spacious" class="cherrie-stack cherrie-stack--8">
    <div class="cherrie-segmented" data-cherrie="segmented" style="justify-self:start" role="radiogroup" aria-label="상태로 보기 (spacious)">
      <span class="cherrie-segmented__thumb" data-cherrie-part="thumb" aria-hidden="true"></span>
      <label class="cherrie-segmented__item">
        <input class="cherrie-segmented__input" type="radio" name="dt-status-spacious" value="모두" checked>
        <span>모두</span>
      </label>
      <label class="cherrie-segmented__item">
        <input class="cherrie-segmented__input" type="radio" name="dt-status-spacious" value="활성">
        <span>활성</span>
      </label>
      <label class="cherrie-segmented__item">
        <input class="cherrie-segmented__input" type="radio" name="dt-status-spacious" value="초대 대기">
        <span>초대 대기</span>
      </label>
    </div>
    <div class="cherrie-datatable" data-cherrie="datatable">
      <div class="cherrie-datatable__head">
        <div data-cherrie-part="toolbar" class="cherrie-datatable__toolbar">
          <div class="cherrie-input-wrap cherrie-datatable__search">
            <i class="cherrie-icon" data-icon="magnifying-glass"></i>
            <input class="cherrie-input" type="search" data-dt="search" placeholder="이름·이메일로 찾기" aria-label="팀원 검색 (spacious)">
          </div>
          <div class="cherrie-datatable__filters" role="group" aria-label="역할로 거르기 (spacious)">
            <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false" data-dt-filter data-col="role" data-value="관리자">관리자</button>
            <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false" data-dt-filter data-col="role" data-value="편집자">편집자</button>
          </div>
          <div class="cherrie-datatable__tools">
            <div class="cherrie-tabs cherrie-tabs--segmented" data-variant="segmented" data-cherrie="tabs">
              <div class="cherrie-tabs__list" role="tablist" aria-label="행 높이 (spacious)">
                <button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="false" tabindex="-1" data-rows="single">한 줄</button>
                <button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="true" data-rows="default">기본</button>
                <button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="false" tabindex="-1" data-rows="comfortable">넉넉</button>
              </div>
            </div>
            <button type="button" class="cherrie-btn cherrie-btn--primary">팀원 초대</button>
          </div>
        </div>
      </div>
      <div class="cherrie-table-wrap">
        <table class="cherrie-table">
          <caption class="cherrie-sr-only">팀원 목록 (spacious)</caption>
          <thead>
            <tr>
              <th scope="col" class="cherrie-table__primary" data-narrow="title">이름</th>
              <th scope="col" data-narrow="meta">역할</th>
              <th scope="col" data-narrow="meta">상태</th>
              <th scope="col" class="cherrie-table__num" data-col="projects" data-narrow="meta">프로젝트</th>
              <th scope="col" class="cherrie-table__actions" data-narrow="end"><span class="cherrie-sr-only">동작</span></th>
            </tr>
          </thead>
          <tbody>
            <tr data-key="member-11">
              <td class="cherrie-table__primary">김하늘</td>
              <td class="cherrie-table__nowrap" data-col="role" data-value="편집자">편집자</td>
              <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
              <td class="cherrie-table__num">12</td>
              <td class="cherrie-table__actions"></td>
            </tr>
            <tr data-key="member-12">
              <td class="cherrie-table__primary">박서준</td>
              <td class="cherrie-table__nowrap" data-col="role" data-value="편집자">편집자</td>
              <td><span class="cherrie-badge"><span class="cherrie-badge__dot"></span>초대 만료</span></td>
              <td class="cherrie-table__num">3</td>
              <td class="cherrie-table__actions">
                <button type="button" class="cherrie-btn cherrie-btn--secondary">초대 다시 보내기</button>
              </td>
            </tr>
            <tr data-key="member-13">
              <td class="cherrie-table__primary">이도윤</td>
              <td class="cherrie-table__nowrap" data-col="role" data-value="관리자">관리자</td>
              <td><span class="cherrie-badge cherrie-badge--warning"><span class="cherrie-badge__dot"></span>초대 대기</span></td>
              <td class="cherrie-table__num">7</td>
              <td class="cherrie-table__actions"></td>
            </tr>
            <tr data-key="member-14">
              <td><span class="cherrie-table__primary">정민호</span><span class="cherrie-table__sub">minho.jung@example.com</span></td>
              <td class="cherrie-table__nowrap" data-col="role" data-value="보기 전용">보기 전용</td>
              <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
              <td class="cherrie-table__num">0</td>
              <td class="cherrie-table__actions"></td>
            </tr>
            <tr data-key="member-15">
              <td class="cherrie-table__primary">최유진</td>
              <td class="cherrie-table__nowrap" data-col="role" data-value="편집자">편집자</td>
              <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
              <td class="cherrie-table__num">5</td>
              <td class="cherrie-table__actions"></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</div>
```

## 소비자가 주는 것

- 행 `data-key`, 열 `data-col`, 표 이름(`caption`), 선택 체크박스의 `aria-label`.
- 서버 모드: 총 건수와 정렬·검색·쪽 처리, 불러오는 중 표시.
- 일괄 동작·행 동작의 실제 처리와 확인 대화상자.

## 해야 할 것

- 숫자·날짜 열에는 `data-value`(숫자)를 준다.
- 빈 결과에는 검색어와 「검색 지우기」를 보인다(스크립트가 그린다).

```html
<div class="cherrie-table-wrap"><table class="cherrie-table">
  <thead><tr><th>이름</th><th class="cherrie-table__num">결제 금액</th></tr></thead>
  <tbody>
    <tr><td>김하늘</td><td class="cherrie-table__num" data-value="129000">129,000원</td></tr>
    <tr><td>이서준</td><td class="cherrie-table__num" data-value="98000">98,000원</td></tr>
  </tbody>
</table></div>
```

## 하지 말 것

- 일괄 막대를 따로 띄우지 않는다. 선택하면 도구 막대 자리에서 바뀐다.
- 가상 스크롤과 열 너비 끌기는 이 시스템에 없다. 필요하면 TanStack Table 같은 라이브러리에 `cherrie-table` 클래스만 입혀 쓴다.
- 행이 수천 개를 넘는데 클라이언트 모드로 쓰지 않는다.

```html
<div class="cherrie-stack cherrie-stack--8">
  <div class="cherrie-cluster cherrie-cluster--8">
    <input class="cherrie-input cherrie-input--sm" type="search" aria-label="검색">
    <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">내보내기</button>
  </div>
  <div class="cherrie-cluster cherrie-cluster--8"><span>2개 선택됨</span><button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">내보내기</button></div>
</div>
```

## 좁은 폭

표 감싸개(`cherrie-table-wrap`) 폭이 640px보다 좁으면 행을 2~3줄 목록 모양으로 쌓는다(기본 `data-narrow-layout="stack"`). 스크립트가 표에 `cherrie-table--stack`, 감싸개에 `cherrie-table-wrap--stack`을 달고, 모양은 `Table`의 쌓기 규칙이 그린다. 390px 휴대폰에서는 1행에 이름과 (`data-narrow="end"`를 단) 상태·금액, 2행에 나머지 값이 「 · 」로 이어진다. 가로 스크롤과 고정 열은 이 폭에서 꺼진다.

열마다 자리는 열 머리 `th[data-narrow]`로 고른다. 스크립트가 같은 열의 칸(`td`)에 값을 옮겨 단다. 칸에 직접 단 `data-narrow`가 머리 값보다 먼저다.

| 값 | 자리 | 머리에 값이 없을 때 고르는 열 |
| --- | --- | --- |
| `title` | 1행 왼쪽, 남은 폭을 다 쓴다 | 첫 글자 열(`data-col`이 있고 `cherrie-table__num`이 아닌 열) |
| `end` | 1행 오른쪽, 한 줄 | 동작 열, `data-col`이 없는 열(펼침) |
| `meta` | 2행, 「 · 」로 이은 한 줄(`type-body-sm`, `text-2`) | 나머지 열(숫자 열 포함) |
| `hide` | 숨김 | — |

- 숫자 열(`cherrie-table__num`)은 기본이 `meta`이고, 스크립트가 머리 글자를 칸의 `data-label`로 붙여 값 앞에 보인다(「프로젝트 3」, 2026-12-07). 머리 없이 1행 끝에 「3」만 남으면 무엇인지 알 수 없었다. 금액처럼 단위가 붙어 혼자 읽히는 숫자를 1행 오른쪽에 두려면 머리에 `data-narrow="end"`를 단다. 이름표를 바꾸려면 머리에 `data-label`을 단다.
- 비었거나 줄표(—) 하나인 `meta` 칸은 숨는다(`data-empty`). 「·」는 뒤에 보이는 칸이 있을 때만 붙고, 배지·태그가 든 칸 옆에서는 점 대신 `gap-item`만큼 띄운다.
- 열 머리는 화면에서만 숨고(`sr-only` 방식) 화면 낭독기에는 남는다. 이 폭에서 정렬 단추는 보이지 않는다.
- 행 여백은 `space-12` `space-16`, 행 최소 높이는 44px다. `[data-collapse]` 칸은 숨는다.
- 선택 열은 평소 숨고, 일괄 동작 중(`data-bulk="true"`)이거나 바깥 요소(`cherrie-datatable`)에 `data-narrow-select`를 단 동안만 1행 맨 앞에 나온다. 선택 칸은 행 왼쪽의 44×44px 누를 자리이고 체크 상자(18px)는 그 가운데다. 체크 상자 왼쪽이 글자 시작선(16px)에 온다. 선택 칸이 나온 행은 2행(메타)과 `block` 칸도 1행 제목과 같은 선(선택 칸 뒤)에서 시작한다. 행 왼쪽 여백을 선택 칸이 차지하는 폭(35px)만큼 늘리고 선택 칸을 그만큼 더 왼쪽으로 낸다. 그러지 않으면 한 행의 왼쪽 끝선이 제목과 메타로 갈린다.
- 쌓인 행 사이 선은 `border-subtle`이다(Table의 쌓기 규칙). 좁은 폭에서 고르기를 쓰는 화면은 「고르기」 단추로 `data-narrow-select`를 켠다.
- 상태와 금액을 1행에 함께 두려면 상태 열 머리에 `data-narrow="end"`를 단다. 기본값으로는 상태가 2행 meta로 간다.
- 이전 동작(표를 가로로 밂)이 필요하면 바깥 요소(`cherrie-datatable`)에 `data-narrow-layout="scroll"`을 단다. 스크립트가 `cherrie-datatable--scroll`을 달고 쌓기 수식어를 달지 않는다.
- 도구 줄은 같은 폭에서 검색 칸이 한 줄을 다 쓰고, 도구(`__tools`)는 다음 줄 오른쪽에 붙는다. 검색 글자는 16px라 초점이 가도 휴대폰 화면이 확대되지 않는다.
- 390px 캡처에서 볼 것: 가로 스크롤 막대가 없는가, 1행 오른쪽 값이 한 줄인가, 2행 첫 값 앞에 「·」가 붙지 않았는가, 행에 초점을 두고 ↑↓로 옮길 때 초점 링이 행 안쪽에 그려지는가.

### 좁은 폭과 넘침

- 펼친 상세 행 안의 하위 표(`tr.cherrie-table__detail > td > .cherrie-table`)는 부모 표의 열 폭을 쓴다. 하위 표의 열을 부모의 보이는 열에 끝에서부터 하나씩 맞추고, 남은 앞쪽 부모 열은 하위 표 첫 열로 합친다. 첫 칸 글자는 부모 이름 열 시작선만큼 들여 쓴다. 부모 열 폭이 바뀌면(창 크기, 열 숨김) 다시 맞춘다.
- `aria-sort`가 달린 머리에 정렬 단추가 없으면 스크립트가 `cherrie-table__sort` 단추와 위·아래 화살표를 만든다. 정렬 중인 머리는 화살표 하나가 늘 보이고 글자 굵기는 다른 머리와 같다.
- 바닥 줄은 「건수 요약」과 「쪽당 개수 + 쪽 넘김」 두 덩어리다. 바닥 줄이 560px보다 좁으면 쪽당 개수를 숨기고, 쪽 넘김은 쪽 번호 목록 대신 「3 / 60」 위치와 이전·다음만 한 줄로 보인다.
- 쪽이 하나뿐이면 쪽 넘김을 숨긴다(`hidden`). 건수 요약은 남는다. 640px 미만 화면에서도 이때는 건수 글자가 보인다.

## 접근성

| 키 | 동작 |
| --- | --- |
| Enter · Space | 정렬 머리는 Enter·Space다. 열 수 있는 행은 roving tabindex로 하나만 탭 순서에 든다(`tabindex="0"` 나머지 `-1`). |
| ↑ · ↓ | 행에 초점이 있을 때 ↑↓는 이전·다음 행 |
| Home · End | Home·End는 처음·끝 행으로 옮기고 |
| Enter | Enter는 연다. |
| 화살표 | 행 안의 입력 칸·단추에서 누른 화살표는 가로채지 않는다. 다시 그린 뒤에도 포커스는 같은 컨트롤에 남는다. |
| ↑ · ↓ | 표시가 있는 동안 ↑↓로 초점을 옮기면 옮겨 간 행으로 `cherrie-datatable:open`이 다시 난다. |

이 부품 CSS가 읽는 색 토큰끼리의 쌍 7개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-3` / `bg`(밝음 5.75:1 · 어두움 7.83:1, 기준 4.5:1)이다.

## 행동

| 이벤트(감싸개에서 올라옴) | `detail` |
| --- | --- |
| `cherrie-datatable:select` | `{ keys }` |
| `cherrie-datatable:bulk` | `{ action, keys }` |
| `cherrie-datatable:open` | `{ key, row, href }`(`data-href`가 있고 취소하지 않으면 이동) |
| `cherrie-datatable:sort` · `search` · `page` · `filter` | 서버 모드만. `{ key, dir }` · `{ q }` · `{ page, size }` · `{ filters }` |

- API: `Cherrie.datatable.setRows(el, html, { total })`, `setLoading(el, on)`, `getSelection(el)`, `clearSelection(el)`, `setCurrent(el, key)`, `refresh(el)`. 클라이언트 모드에서도 `setRows`는 데이터를 통째로 바꾼다.
- 서버 모드는 정렬·검색·쪽당 개수가 바뀌면 쪽이 1로 돌아간다고 본다. 기다리는 동안 소비자가 `setLoading(el, true)`를 부르고, 결과를 `setRows`로 넣으면 풀린다.
- 선택은 쪽을 넘어도 `key`로 유지된다. 머리의 전체 선택은 현재 쪽 기준이고 일부면 `indeterminate`다.
- 키보드: 정렬 머리는 Enter·Space다. 열 수 있는 행은 roving tabindex로 하나만 탭 순서에 든다(`tabindex="0"`, 나머지 `-1`). 행에 초점이 있을 때 ↑↓는 이전·다음 행, Home·End는 처음·끝 행으로 옮기고, Enter는 연다. 행 안의 입력 칸·단추에서 누른 화살표는 가로채지 않는다. 다시 그린 뒤에도 포커스는 같은 컨트롤에 남는다.
- 상세를 따라 바꾸기: 열린 행을 `Cherrie.datatable.setCurrent(el, key)`로 표시하면 그 행에 `aria-current="true"`가 붙는다. 표시가 있는 동안 ↑↓로 초점을 옮기면 옮겨 간 행으로 `cherrie-datatable:open`이 다시 난다. 상세를 닫으면 `setCurrent(el, null)`로 지운다. 모달 서랍처럼 닫힌 뒤 다시 뜨면 안 되는 상세는 서랍이 열린 동안만 표시하고 닫을 때 지운다. 표시된 행은 고른 행과 같은 옅은 바탕(`--cherrie-accent-soft`)에 첫 칸 왼쪽 2px 막대(`--cherrie-accent`)가 붙는다. 쌓기 모드에서는 행 왼쪽에 같은 막대가 붙는다.
- 화면 낭독: `aria-live` 영역이 「이메일 오름차순 정렬」「37건 중 3개 선택됨」「검색 결과 4건」을 읽는다.

## 움직임

- 선택이 생기면 도구 막대와 일괄 동작 막대가 글자 바꿈처럼 바뀐다: `duration-quick`, `distance-micro`, `blur-small`, `ease-in-out`.
- 행은 움직이지 않는다. 정렬·검색·쪽 넘김에 애니메이션이 없다.

## React에서 행 그리기

`@cherrie-labs/ui/react`의 `DataTable`은 행을 옮기지 않는다. 정렬·검색·거르기·쪽 넘김의 결과를 `onView`로 알리고, 앱이 그 `keys` 차례로 행을 그린다. `keys` 차례로 그리지 않으면 머리를 누르거나 검색해도 화면이 바뀌지 않는다.

1. 붙은 뒤 `apiRef`의 `setRows`로 행 자료를 준다. 행마다 `key`와, 열 이름(`data-col`)마다 칸의 글자를 준다. 정렬값이 글자와 다르면 `{ text, value }`로 준다. 자료가 바뀌면 다시 부른다.
2. `onView`가 주는 `keys`를 상태에 담는다. `keys`는 거르고 찾고 정렬한 뒤 지금 쪽에 보일 행의 `key`다. `ready`가 `false`인 첫 알림은 행 자료를 받기 전이라 건너뛴다.
3. `keys` 차례로 `<DataTable.Row data-key>`를 그린다.

```jsx
"use client";
import * as React from "react";
import { DataTable } from "@cherrie-labs/ui/react";

const people = [
  { key: "u1", name: "김하늘", tasks: 12 },
  { key: "u2", name: "박바다", tasks: 3 },
  { key: "u3", name: "이구름", tasks: 7 },
];

export function PeopleTable() {
  const api = React.useRef(null);
  const [keys, setKeys] = React.useState(() => people.map((p) => p.key));

  React.useEffect(() => {
    api.current?.setRows(people.map((p) => ({ key: p.key, cells: { name: p.name, tasks: String(p.tasks) } })));
  }, []);

  return (
    <DataTable apiRef={api} onView={(view) => { if (view.ready) setKeys(view.keys); }}>
      <DataTable.Root>
        <DataTable.Header>
          <DataTable.Toolbar>
            <DataTable.SearchBox>
              <DataTable.Search aria-label="팀원 검색" />
            </DataTable.SearchBox>
          </DataTable.Toolbar>
        </DataTable.Header>
        <DataTable.Wrap>
          <DataTable.Table>
            <caption className="cherrie-sr-only">팀원</caption>
            <thead>
              <tr>
                <DataTable.ColumnHeader data-col="name" data-type="text">
                  <DataTable.SortButton>이름</DataTable.SortButton>
                </DataTable.ColumnHeader>
                <DataTable.ColumnHeader data-col="tasks" data-type="number">
                  <DataTable.SortButton>작업</DataTable.SortButton>
                </DataTable.ColumnHeader>
              </tr>
            </thead>
            <DataTable.Body>
              {keys.map((key) => {
                const p = people.find((x) => x.key === key);
                return p && (
                  <DataTable.Row key={key} data-key={key}>
                    <td data-col="name">{p.name}</td>
                    <td data-col="tasks">{p.tasks}</td>
                  </DataTable.Row>
                );
              })}
            </DataTable.Body>
          </DataTable.Table>
        </DataTable.Wrap>
        <DataTable.Live />
      </DataTable.Root>
    </DataTable>
  );
}
```

- 정렬 머리에 `aria-sort`를 적지 않는다. `<DataTable.SortButton>`이 든 머리가 정렬 머리이고, `aria-sort`는 부품이 정렬에 맞춰 단다. `aria-sort="none"`을 직접 적으면 정렬해도 그 값이 남는다. 처음부터 정렬해 두려면 공급자에 `defaultSort="name"`(내림차순은 `"-name"`)을 준다.
- 쪽 넘김 단추, 범위 글자(「1–20 / 37」), 빈 행, 불러오는 중 행도 `onView`의 `page`·`pages`·`from`·`to`·`total`·`loading`으로 앱이 그린다.
- 서버 모드(`mode="server"`)는 `onSort`·`onSearch`·`onPage`·`onFilter`로 요청을 받고, 받아 온 행을 `setRows(rows, { total, id })`로 넣는다. `id`에는 요청 사건의 `detail.id`를 돌려준다. 늦게 온 옛 응답을 버린다.

## 도구 줄

- 도구 줄(`__toolbar`) 안의 입력·선택 상자·단추·분할 단추는 모두 `control-sm`(32px)이다. 손가락 화면과 640px 미만 화면에서는 도구 줄·일괄 동작 줄·바닥 줄의 컨트롤이 모두 44px다.
- 640px 미만 화면의 바닥 줄은 건수 글자(`__range`)를 빼고 「이전 · 1 / 7 · 다음」만 가운데 둔다.

## 관련

- 관련 부품(README 글에 나온 차례): [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md)
- 기초 규칙(이 부품이 읽는 토큰의 쪽): [간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md), [글자](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/type.md), [모서리](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/radius.md), [색](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/color.md), [움직임](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/motion.md), [레이아웃](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/layout.md), [접근성](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/accessibility.md)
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
