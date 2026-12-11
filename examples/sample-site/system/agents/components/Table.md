# Table

Cherrie 컴포넌트(분류: 배치). 행과 열로 읽는 데이터 표의 마크업 층. 행 높이, 고정 열, 선택·동작·펼침 열, 정렬 머리, 불러오는 중과 빈 상태까지 클래스로 입힌다. 표는 읽기용이다 — 찾기·고르기·쪽 나눔이 필요하면 `DataTable`을 쓴다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/component.html?name=Table>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/components/Table/README.md>, <https://cherrie-labs.github.io/cherrie-ui/components/Table/preview.html>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx @cherrie-labs/ui add Table
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx @cherrie-labs/ui docs <부품>`으로도 읽는다.

React 앱은 `npm i @cherrie-labs/ui` 뒤 진입 파일에서 `import "@cherrie-labs/ui/css";`로 CSS를 한 번 불러오고 `@cherrie-labs/ui/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 12개(토큰 포함)와 스크립트 2개 · 아이콘 3개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 15.1KB · JS 약 3.4KB다(전체 압축판은 CSS 42.4KB · JS 168.7KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/cherrie-labs/cherrie-ui/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/tokens.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/00-base.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/badge.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/button.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/card.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/check.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/datatable.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/empty.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/icon.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/table.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/00-core.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/caret-right.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/dots-three-vertical.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/magnifying-glass.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/01-icons.min.js"></script>
```

이 묶음에 든 아이콘: `caret-right`, `dots-three-vertical`, `magnifying-glass`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx @cherrie-labs/ui add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Cherrie: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `badge.css`, `button.css`, `card.css`, `check.css`, `datatable.css`, `empty.css`, `icon.css`, `skeleton.css`, `table.css`, `zz-reduced-motion.css`. 전용 스크립트: 없음. 아이콘: `caret-right`, `dots-three-vertical`, `magnifying-glass`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [Cluster](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Cluster.md), [Container](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Container.md), [Divider](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Frame.md), [Grid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Grid.md), [Lines](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Lines.md), [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md), [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Section.md), [Stack](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stack.md), [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `@cherrie-labs/ui/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 같은 속성을 가진 항목 여럿을 비교하며 읽을 때 쓴다(주문 목록, 팀원 목록).

### 쓰지 않을 때

- 행이 20개를 넘거나 찾기·고르기·일괄 처리가 필요하면 `DataTable`이 맞다. 이 문서의 클래스는 `DataTable` 안에서도 그대로 쓰인다.
- 항목마다 읽을 것이 많고 속성이 적으면 `Card` 목록이 낫다.

## 마크업

```html
<div class="cherrie-table-wrap cherrie-table-wrap--scroll" style="--_max:480px">
  <table class="cherrie-table cherrie-table--compact cherrie-table--fixed">
    <caption>팀원</caption>
    <thead><tr>
      <th scope="col" class="cherrie-table__select">…cherrie-check…</th>
      <th scope="col" class="cherrie-table__sticky" aria-sort="ascending">
        <button type="button" class="cherrie-table__sort">이름 <svg>
          <polyline class="cherrie-table__sort-up" …/><polyline class="cherrie-table__sort-down" …/></svg></button>
      </th>
      <th scope="col" class="cherrie-table__num">프로젝트</th>
      <th scope="col" class="cherrie-table__actions"><span class="cherrie-sr-only">동작</span></th>
    </tr></thead>
    <tbody>
      <tr aria-selected="true">
        <td class="cherrie-table__select">…</td>
        <td class="cherrie-table__sticky"><span class="cherrie-table__primary">김하늘</span>
          <span class="cherrie-table__sub">haneul.kim@example.com</span></td>
        <td class="cherrie-table__num">12</td>
        <td class="cherrie-table__actions"><button class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm" aria-label="…">…</button></td>
      </tr>
    </tbody>
  </table>
</div>
```

| 클래스 | 뜻 |
| --- | --- |
| `cherrie-table--compact` · `--comfortable` | 이 표 하나만 행 높이를 33px · 55px로 바꾼다(기본은 사이트 밀도의 `row-h`). 손가락 화면·640px 미만에서 `--compact`는 45px다 |
| `cherrie-table--single` | 보조 줄(`cherrie-table__sub`)을 숨겨 모든 행을 한 줄 행 높이로 둔다. `DataTable`의 「한 줄」 탭이 단다 |
| `cherrie-table--fixed` | 고정 배치. 열 너비는 `col`로 준다 |
| `cherrie-table-wrap--scroll` | 세로 스크롤. 높이는 `--_max`(기본 480px), 머리는 위에 붙는다 |
| `cherrie-table__sticky` | 첫 열 고정. 오른쪽 구분선은 같은 칸의 안쪽 그림자(`inset -1px 0 var(--cherrie-border)`)라 아래 선과 끊기지 않는다 |
| `cherrie-table__select` | 선택 열(폭 40px, `cherrie-check`를 가운데). 선택된 행은 `aria-selected="true"` |
| `cherrie-table__actions` | 행 동작 열. 포인터에서는 행에 올리거나 포커스가 들어올 때만 진하고, 터치에서는 늘 보인다 |
| `cherrie-table__truncate` | 안쪽 요소를 한 줄로 줄인다. 폭은 `--_w`(기본 240px). 남는 폭을 가질 열의 칸(`td.cherrie-table__primary`) 안에서는 열 폭을 다 쓴다. 전체 글은 펼친 행(`cherrie-table__detail`)이나 행을 열면 나오는 상세에 둔다. `title` 말풍선에만 두지 않는다 |
| `cherrie-table__sub` | 칸 안의 두 번째 줄(`text-3`) |
| `[data-collapse]`(th·td) | 상세 칸이 열려 본문이 좁아지면 접히는 열. 같은 열의 머리와 칸에 모두 단다 |
| `cherrie-table__group` · `cherrie-table__group-name` | 묶음 머리 행(`tr`). 아래 행들을 묶는 이름 줄로, 바탕이 `surface-sunken` 한 단계이고 이름은 굵다. 보조 줄은 `cherrie-table__sub`, 묶음 합계는 오른쪽 `cherrie-table__num` 칸이다 |
| `cherrie-table__expand` · `tr.cherrie-table__detail` | 펼침 단추(`aria-expanded`)와 `colspan` 상세 행. 단추는 24×24px이고, 손가락 화면·640px 미만에서는 보이는 크기를 두고 누름 범위만 44×44px로 넓힌다 |
| `cherrie-table__sort` | 정렬 머리 단추. 모양이 `aria-sort`를 따른다(위아래 → 위 → 아래) |
| `tbody[aria-busy="true"]` · `tr.cherrie-table__loading` | 스켈레톤 행 |
| `tr.cherrie-table__empty` | 빈 행. 안에 `cherrie-empty cherrie-empty--compact` |
| `cherrie-table__primary` · `cherrie-table__num` · `cherrie-table__row--interactive` | 주된 글자 · 숫자 열 · 눌리는 행. 눌리는 행은 포인터를 올리면(`hover: hover` 화면만) `surface-hover`, 누르는 동안 `surface-pressed`다 |
| `th.cherrie-table__primary`(열 머리) · `col.cherrie-table__primary` | 남는 폭을 가질 열. 표 하나에 한 열이다. 이 열이 표의 남는 폭을 모두 갖고(`width: 100%`, 최소 `--_min` 기본 160px. 짧은 이름 열처럼 하한이 커서 좁은 화면에서 표를 미는 열은 `style="--_min: var(--cherrie-space-96)"`로 내린다), 다른 열은 내용 폭으로 준다. 다른 열 머리는 줄을 바꾸지 않는다. 이름·제목·상품 같은 글 열에 단다 |
| `td.cherrie-table__primary` | 남는 폭을 가질 열의 칸. 칸 안 말줄임 글(`cherrie-table__truncate`)이 240px에서 멈추지 않고 열 폭을 다 쓰며, 표의 최소 폭을 늘리지 않는다. 칸 글자는 주된 글자(굵기 500, 본문 색)다 |
| `td.cherrie-table__primary`와 같은 행의 `cherrie-table__nowrap` 칸 | 식별자 표(API 참조). 식별자 칸에 `cherrie-table__nowrap`, 설명 칸에 `cherrie-table__primary`를 단다. 같은 행에 꺾지 않는 칸이 있으면 열 머리에 표시가 없어도 설명 열이 남는 폭을 모두 갖고, 식별자 열은 내용 폭에 맞는다. 좁은 화면에서 식별자 칸의 꺾기를 풀면(`white-space: normal`) 같은 폭 규칙 안에서 설명 칸도 `width: auto`로 돌린다. 그러지 않으면 식별자 열이 최소 폭까지 눌려 두 글자씩 꺾인다 |
| `cherrie-table__muted` · `cherrie-table__danger` | 칸 안 짧은 상태 값의 글자색(`text-2` · `danger-text` 600). 칸 글자 크기를 그대로 둔다. `cherrie-text--*`는 본문 글자를 다시 정해 칸 글자와 크기가 갈린다 |
| `cherrie-table--stack` + `cherrie-table-wrap--stack` | 감싸개가 640px 미만이면 행을 2~3줄 목록 모양으로 쌓는다. 칸 자리는 `data-narrow`(아래 「좁은 폭」) |

- 행 높이는 밀도 역할 `row-h`다. 한 줄 행은 `compact` 33px · `regular` 45px · `spacious` 55px(아래 선 1px 포함)이고, 손가락 화면·640px 미만에서는 45 · 45 · 55px다. 글자 칸의 위아래 여백은 `pad-row-block`(6 · 12 · 16px, 손가락 화면·640px 미만 12 · 12 · 16px)이다. 한 줄 글자는 행 높이에 꼭 맞고, 줄이 감기는 칸(긴 설명 열)은 여백을 그대로 두고 행이 늘어난다. 행 안 단추·입력 칸·선택 상자·체크 상자·스위치·배지·태그·아바타·펼침 단추(와 그 묶음 `cherrie-tag-group`·`cherrie-menu-anchor` 등)를 칸의 바로 아래 자식으로 둔 칸은 위아래 여백을 `(row-h − 1 − control-h-row) ÷ 2`(2 · 6 · 11px, 손가락 화면·640px 미만 0 · 0 · 5px)로 줄인다. 그래서 높이가 `control-h-row` 이하인 요소가 든 행도 한 줄 행과 같은 높이다. 복사 단추가 붙은 이름(`CopyButton`의 `cherrie-copy-text`)도 조작 요소로 본다. 이름 칸 글자(`cherrie-table__primary`·`cherrie-table__nowrap`)에 한 겹 싸여 있거나, 조작 요소(`cherrie-copy-text`·단추·배지·태그)만 든 `cherrie-cluster`에 모여 있어도 같다. 요소를 제목·설명과 함께 다른 상자 안에 넣은 칸은 여러 줄 칸으로 보고 `pad-row-block`을 지킨다. 행 안 단추·입력 칸은 `control-h-row`(28 · 32 · 32px)가 되고, `cherrie-btn--sm`·`cherrie-input--sm`·`cherrie-select--sm`을 적어도 같은 높이다. 빈 상태·상세 행 안의 단추는 제 크기 그대로다.
- 보조 줄(`cherrie-table__sub`)이 있는 두 줄 행은 위아래 여백 `pad-row-block`을 둔다. 보조 줄과 조작 요소가 한 칸에 함께 있어도 여백을 줄이지 않는다. 행 높이는 `compact` 49 · `regular` 61 · `spacious` 71px다.
- `cherrie-table--single`은 보조 줄을 화면에서만 숨긴다(`cherrie-sr-only`와 같은 방식). 화면 낭독기는 보조 줄을 그대로 읽는다. 640px 미만에서 쌓인 표(`cherrie-table--stack`)는 보조 줄을 숨기지 않는다.
- 첫 칸 왼쪽과 끝 칸 오른쪽 여백은 상자 안쪽 여백 `pad-box-inline`(768px 이상 20px, 미만 16px)이라 같은 열의 카드 글자와 시작선이 맞는다. 칸과 칸 사이는 16px다. 640px 미만에서 쌓인 표는 이 여백을 0으로 되돌리고 행 여백에서 시작한다.
- 머리 칸은 둘로 갈린다. `thead`·`scope="col"`은 옅은 바탕에 위에 붙는 열 머리이고, `tbody`의 `<th scope="row">`는 칸처럼 읽히는 행 머리(본문 글자색, 12px 아닌 13px, 붙지 않음)다.
- 열 머리는 낱말 단위로 줄을 바꾼다. 긴 머리가 열을 넓히지 않는다. 숫자 열 머리(`cherrie-table__num`)와 동작 열만 한 줄이다. 남는 폭을 가질 열(`th.cherrie-table__primary`)이 있는 표에서는 그 열을 뺀 모든 열 머리가 한 줄이다.
- **남는 폭을 가질 열은 하나다.** 짧은 열은 내용 폭(`width: 1%`, 한 줄)이다: 숫자 칸(`cherrie-table__num`), 꺾지 않는 칸(`td.cherrie-table__nowrap`), 배지 하나만 든 상태 칸, 펼침 단추만 든 칸, `DataTable`의 숫자·날짜 열 머리(`data-type="number"`·`"date"`, 스크립트가 그 열 칸에 `cherrie-table__nowrap`을 단다). 그래서 남는 폭은 짧은 열이 아닌 글 열로 간다. 글 열이 둘 이상이면(이름과 역할, 함수와 하는 일) 남는 폭을 가질 열 머리 하나에 `cherrie-table__primary`를 단다. 말줄임 글(`cherrie-table__truncate`)이 든 열이 그 열이면 칸에도 `cherrie-table__primary`를 달아 240px에서 멈추지 않게 한다.
- 본문 폭(`content-max` 1200)보다 넓은 쪽(`.cherrie-page[data-width="full"]`, 2560 화면에서 1680)에서는 이 규칙을 풀어 남는 폭을 열마다 내용 폭에 비례해 나눈다. 한 열에 몰면 이름 뒤로 1,000px 가까이 비어 표 상자 안 한쪽만 빈다. 이 폭에서는 짧은 열이 꺾일 일이 없다.
- 오른쪽 정렬 숫자 열(`th.cherrie-table__num`) 머리의 정렬 화살표(`cherrie-table__sort`)는 글자 왼쪽에 있다. 머리 글자의 오른쪽 끝이 값의 오른쪽 끝과 한 선에 선다. `data-type="number"`만 단 왼쪽 정렬 열(번호·마감일)은 화살표가 글자 뒤에 남아 머리 글자의 시작이 값의 시작과 맞는다.
- 좁은 칸(640px 안팎)에 넣는 표는 열을 줄이거나(대시보드 「나에게 배정된 이슈」는 우선순위 열을 뺐다), 쌓기 표(`cherrie-table--stack`)로 둔다.
- 남는 폭을 가질 열이 있는 표에서 다른 열은 내용 폭까지 준다. 띄어쓰기가 있는 짧은 값(날짜·결제 수단·금액 보조 줄)의 칸에는 `cherrie-table__nowrap`을 단다. 달지 않으면 그 열이 낱말 폭까지 줄어 줄이 감긴다. 꺾지 않는 칸 안의 태그 묶음(`cherrie-tag-group`)도 한 줄이다. 칸 안의 인라인 코드(`code`), 날짜·시각(`<time>`), 숫자 칸(`td.cherrie-table__num`, 「12 / 24」)은 클래스 없이도 한 줄이다. 날짜는 `<time datetime="…">10-17 09:12</time>`으로 감싼다. 감싸지 않은 「10-17 09:12」는 날짜와 시각 사이에서 꺾인다. 좁은 화면에서는 남는 폭을 가질 열이 먼저 `--_min`까지 줄고, 그래도 모자라면 표가 가로로 밀린다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. 이름(`aria-label`)처럼 내용에 따라 달라지는 속성은 위 「마크업」과 같게 준다. 부위를 잇는 `id`·`aria-controls`·`aria-labelledby`와 상태 속성(`aria-selected`·`aria-expanded`·`aria-sort`)은 부품이 스스로 단다. 손으로 준 것이 있으면 그것을 쓰므로, 상태 속성을 직접 적으면 그 값에 묶인다. 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

서버 구성요소를 쓰는 프레임워크(Next.js App Router)에서는 이 코드를 첫 줄에 `"use client"`를 적은 파일에 둔다. 서버 구성요소 파일에서는 `Table.Wrap` 같은 점 표기가 `undefined`가 되어 빌드가 「Element type is invalid」로 실패한다. 서버 구성요소 파일에서 바로 쓰려면 부위를 이름 붙은 내보내기로 가져온다(`<Table.Wrap>` → `<TableWrap>`). 두 꼴의 예는 [헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md) 「서버 구성요소에서 쓰기」에 있다.

```jsx
import { Table } from "@cherrie-labs/ui/react";

<Table.Wrap>
  <Table>
    <Table.Head>
      <Table.Row>
        <Table.HeaderCell>
          <Table.Sort>
            <svg>
              <Table.SortUp />
              <Table.SortDown />
            </svg>
          </Table.Sort>
        </Table.HeaderCell>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      <Table.Row>
        <Table.Cell>
          <Table.Expand>…</Table.Expand>
          <Table.Primary>…</Table.Primary>
          <Table.Sub>…</Table.Sub>
          <Table.Truncate>…</Table.Truncate>
        </Table.Cell>
      </Table.Row>
      <Table.Detail>
        <td>…</td>
      </Table.Detail>
      <Table.Empty>
        <td>…</td>
      </Table.Empty>
      <Table.Loading>
        <td>…</td>
      </Table.Loading>
      <Table.Group>
        <td>
          <Table.GroupName>…</Table.GroupName>
        </td>
      </Table.Group>
    </Table.Body>
  </Table>
</Table.Wrap>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<Table>` | `table` | `cherrie-table` | `density?: "compact" \| "comfortable"` · `fixed?: boolean` · `single?: boolean` · `stack?: boolean` | 가로로 넘치면 Table.Wrap 으로 감싼다 |
| `<Table.Wrap>` | `div` | `cherrie-table-wrap` | `scroll?: boolean` · `stack?: boolean` | 가로로 넘치면 헤드리스 넘침 명세(overflow)가 data-overflow-start·end(세로 스크롤 상자는 bottom)를 단다. |
| `<Table.Head>` | `thead` | 없음 | 없음 |  |
| `<Table.Body>` | `tbody` | 없음 | 없음 |  |
| `<Table.Row>` | `tr` | 없음 | `interactive?: boolean` |  |
| `<Table.HeaderCell>` | `th` | 없음 | `column?: "primary" \| "num" \| "select" \| "actions" \| "nowrap"` · `sticky?: boolean` |  |
| `<Table.Cell>` | `td` | 없음 | `column?: "primary" \| "num" \| "select" \| "actions" \| "nowrap" \| "muted" \| "danger"` · `sticky?: boolean` |  |
| `<Table.Sort>` | `button` | `cherrie-table__sort` | 없음 |  |
| `<Table.Expand>` | `button` | `cherrie-table__expand` | 없음 |  |
| `<Table.Primary>` | `span` | `cherrie-table__primary` | 없음 |  |
| `<Table.Sub>` | `span` | `cherrie-table__sub` | 없음 |  |
| `<Table.Truncate>` | `span` | `cherrie-table__truncate` | 없음 |  |
| `<Table.SortUp>` | `polyline` | `cherrie-table__sort-up` | 없음 | 정렬 화살표 svg 안의 위쪽 선(aria-sort 에 따라 켜짐) |
| `<Table.SortDown>` | `polyline` | `cherrie-table__sort-down` | 없음 | 정렬 화살표 svg 안의 아래쪽 선 |
| `<Table.Detail>` | `tr` | `cherrie-table__detail` | 없음 | 펼침 행 |
| `<Table.Empty>` | `tr` | `cherrie-table__empty` | 없음 | 빈 상태 행 |
| `<Table.Loading>` | `tr` | `cherrie-table__loading` | 없음 | 불러오는 중 행 |
| `<Table.Group>` | `tr` | `cherrie-table__group` | 없음 | 묶음 제목 행 |
| `<Table.GroupName>` | `span` | `cherrie-table__group-name` | 없음 |  |

행동이 없는 부품이라 공급자가 없다. 부위는 모두 그 태그의 네이티브 prop을 받고, `as`로 태그를 바꾼다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://cherrie-labs.github.io/cherrie-ui/components/Table/preview.html?example=<이름>`을 연다.

### 기본 행 높이

셀 세로 12px

```html
<div class="cherrie-table-wrap">
  <table class="cherrie-table">
    <caption>팀원 (이름순)</caption>
    <thead>
      <tr>
        <th scope="col" class="cherrie-table__primary" style="--_min: var(--cherrie-space-96)" aria-sort="ascending">
          <button type="button" class="cherrie-table__sort">
            이름
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline class="cherrie-table__sort-up" points="7 9 12 4 17 9"/><polyline class="cherrie-table__sort-down" points="7 15 12 20 17 15"/></svg>
          </button>
        </th>
        <th scope="col">상태</th>
        <th scope="col" class="cherrie-table__num">프로젝트</th>
        <th scope="col">마지막 접속</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="cherrie-table__primary">김하늘</td>
        <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
        <td class="cherrie-table__num">12</td>
        <td class="cherrie-table__nowrap"><time datetime="2026-10-17T09:12">10-17 09:12</time></td>
      </tr>
      <tr>
        <td class="cherrie-table__primary">박서준</td>
        <td><span class="cherrie-badge cherrie-badge--warning"><span class="cherrie-badge__dot"></span>초대 대기</span></td>
        <td class="cherrie-table__num">3</td>
        <td class="cherrie-table__nowrap"><time datetime="2026-10-16T18:40">10-16 18:40</time></td>
      </tr>
      <tr>
        <td class="cherrie-table__primary">이도윤</td>
        <td><span class="cherrie-badge cherrie-badge--danger"><span class="cherrie-badge__dot"></span>정지</span></td>
        <td class="cherrie-table__num">0</td>
        <td class="cherrie-table__nowrap"><time datetime="2026-10-15T16:46">10-15 16:46</time></td>
      </tr>
      <tr>
        <td class="cherrie-table__primary">최유진</td>
        <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
        <td class="cherrie-table__num">27</td>
        <td class="cherrie-table__nowrap"><time datetime="2026-10-17T08:03">10-17 08:03</time></td>
      </tr>
    </tbody>
  </table>
</div>
```

### 촘촘

cherrie-table--compact — 셀 세로 6px

```html
<div class="cherrie-table-wrap">
  <table class="cherrie-table cherrie-table--compact">
    <caption>팀원 (촘촘)</caption>
    <thead>
      <tr>
        <th scope="col" class="cherrie-table__primary" style="--_min: var(--cherrie-space-96)" aria-sort="ascending">
          <button type="button" class="cherrie-table__sort">
            이름
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline class="cherrie-table__sort-up" points="7 9 12 4 17 9"/><polyline class="cherrie-table__sort-down" points="7 15 12 20 17 15"/></svg>
          </button>
        </th>
        <th scope="col">상태</th>
        <th scope="col" class="cherrie-table__num">프로젝트</th>
        <th scope="col">마지막 접속</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="cherrie-table__primary">김하늘</td>
        <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
        <td class="cherrie-table__num">12</td>
        <td class="cherrie-table__nowrap"><time datetime="2026-10-17T09:12">10-17 09:12</time></td>
      </tr>
      <tr>
        <td class="cherrie-table__primary">박서준</td>
        <td><span class="cherrie-badge cherrie-badge--warning"><span class="cherrie-badge__dot"></span>초대 대기</span></td>
        <td class="cherrie-table__num">3</td>
        <td class="cherrie-table__nowrap"><time datetime="2026-10-16T18:40">10-16 18:40</time></td>
      </tr>
      <tr>
        <td class="cherrie-table__primary">이도윤</td>
        <td><span class="cherrie-badge cherrie-badge--danger"><span class="cherrie-badge__dot"></span>정지</span></td>
        <td class="cherrie-table__num">0</td>
        <td class="cherrie-table__nowrap"><time datetime="2026-10-15T16:46">10-15 16:46</time></td>
      </tr>
      <tr>
        <td class="cherrie-table__primary">최유진</td>
        <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
        <td class="cherrie-table__num">27</td>
        <td class="cherrie-table__nowrap"><time datetime="2026-10-17T08:03">10-17 08:03</time></td>
      </tr>
    </tbody>
  </table>
</div>
```

### 넉넉

cherrie-table--comfortable — 셀 세로 16px

```html
<div class="cherrie-table-wrap">
  <table class="cherrie-table cherrie-table--comfortable">
    <caption>팀원 (넉넉)</caption>
    <thead>
      <tr>
        <th scope="col" class="cherrie-table__primary" style="--_min: var(--cherrie-space-96)" aria-sort="ascending">
          <button type="button" class="cherrie-table__sort">
            이름
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline class="cherrie-table__sort-up" points="7 9 12 4 17 9"/><polyline class="cherrie-table__sort-down" points="7 15 12 20 17 15"/></svg>
          </button>
        </th>
        <th scope="col">상태</th>
        <th scope="col" class="cherrie-table__num">프로젝트</th>
        <th scope="col">마지막 접속</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="cherrie-table__primary">김하늘</td>
        <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
        <td class="cherrie-table__num">12</td>
        <td class="cherrie-table__nowrap"><time datetime="2026-10-17T09:12">10-17 09:12</time></td>
      </tr>
      <tr>
        <td class="cherrie-table__primary">박서준</td>
        <td><span class="cherrie-badge cherrie-badge--warning"><span class="cherrie-badge__dot"></span>초대 대기</span></td>
        <td class="cherrie-table__num">3</td>
        <td class="cherrie-table__nowrap"><time datetime="2026-10-16T18:40">10-16 18:40</time></td>
      </tr>
      <tr>
        <td class="cherrie-table__primary">이도윤</td>
        <td><span class="cherrie-badge cherrie-badge--danger"><span class="cherrie-badge__dot"></span>정지</span></td>
        <td class="cherrie-table__num">0</td>
        <td class="cherrie-table__nowrap"><time datetime="2026-10-15T16:46">10-15 16:46</time></td>
      </tr>
      <tr>
        <td class="cherrie-table__primary">최유진</td>
        <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
        <td class="cherrie-table__num">27</td>
        <td class="cherrie-table__nowrap"><time datetime="2026-10-17T08:03">10-17 08:03</time></td>
      </tr>
    </tbody>
  </table>
</div>
```

### 선택 열과 펼침

체크 상자와 갈매기를 누를 수 있다

```html
<div class="cherrie-table-wrap">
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
        <th scope="col"><span class="cherrie-sr-only">펼침</span></th>
        <th scope="col">이름</th>
        <th scope="col">상태</th>
        <th scope="col" class="cherrie-table__primary">최근 활동</th>
        <th scope="col" class="cherrie-table__actions"><span class="cherrie-sr-only">동작</span></th>
      </tr>
    </thead>
    <tbody>
      <tr data-r>
        <td class="cherrie-table__select">
          <label class="cherrie-check">
            <input type="checkbox" aria-label="김하늘 선택">
            <span class="cherrie-check__box">
              <svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
              <svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </span>
          </label>
        </td>
        <td>
          <button type="button" class="cherrie-table__expand" aria-expanded="true" aria-controls="detail-0" aria-label="자세히 보기"><i class="cherrie-icon" data-icon="caret-right"></i></button>
        </td>
        <td><span class="cherrie-table__primary">김하늘</span><span class="cherrie-table__sub">haneul.kim@example.com</span></td>
        <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
        <td class="cherrie-table__primary"><span class="cherrie-table__truncate">김하늘님이 지난 분기 결제 흐름 개선 작업을 이어받았습니다</span></td>
        <td class="cherrie-table__actions">
          <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm" aria-label="김하늘 더보기"><i class="cherrie-icon" data-icon="dots-three-vertical"></i></button>
        </td>
      </tr>
      <tr class="cherrie-table__detail" id="detail-0">
        <td colspan="6">김하늘님이 지난 분기 결제 흐름 개선 작업을 이어받았습니다. 김하늘님은 12개 프로젝트에 참여하고 있고, 마지막으로 바꾼 설정은 알림 수신 방식입니다.</td>
      </tr>
      <tr data-r aria-selected="true">
        <td class="cherrie-table__select">
          <label class="cherrie-check">
            <input type="checkbox" aria-label="박서준 선택" checked>
            <span class="cherrie-check__box">
              <svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
              <svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </span>
          </label>
        </td>
        <td>
          <button type="button" class="cherrie-table__expand" aria-expanded="false" aria-controls="detail-1" aria-label="자세히 보기"><i class="cherrie-icon" data-icon="caret-right"></i></button>
        </td>
        <td><span class="cherrie-table__primary">박서준</span><span class="cherrie-table__sub">seojun.park@example.com</span></td>
        <td><span class="cherrie-badge cherrie-badge--warning"><span class="cherrie-badge__dot"></span>초대 대기</span></td>
        <td class="cherrie-table__primary"><span class="cherrie-table__truncate">박서준님이 지난 분기 결제 흐름 개선 작업을 이어받았습니다</span></td>
        <td class="cherrie-table__actions">
          <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm" aria-label="박서준 더보기"><i class="cherrie-icon" data-icon="dots-three-vertical"></i></button>
        </td>
      </tr>
      <tr class="cherrie-table__detail" id="detail-1" hidden>
        <td colspan="6">박서준님이 지난 분기 결제 흐름 개선 작업을 이어받았습니다. 박서준님은 3개 프로젝트에 참여하고 있고, 마지막으로 바꾼 설정은 알림 수신 방식입니다.</td>
      </tr>
      <tr data-r>
        <td class="cherrie-table__select">
          <label class="cherrie-check">
            <input type="checkbox" aria-label="이도윤 선택">
            <span class="cherrie-check__box">
              <svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
              <svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </span>
          </label>
        </td>
        <td>
          <button type="button" class="cherrie-table__expand" aria-expanded="false" aria-controls="detail-2" aria-label="자세히 보기"><i class="cherrie-icon" data-icon="caret-right"></i></button>
        </td>
        <td><span class="cherrie-table__primary">이도윤</span><span class="cherrie-table__sub">doyun.lee@example.com</span></td>
        <td><span class="cherrie-badge cherrie-badge--danger"><span class="cherrie-badge__dot"></span>정지</span></td>
        <td class="cherrie-table__primary"><span class="cherrie-table__truncate">이도윤님이 지난 분기 결제 흐름 개선 작업을 이어받았습니다</span></td>
        <td class="cherrie-table__actions">
          <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm" aria-label="이도윤 더보기"><i class="cherrie-icon" data-icon="dots-three-vertical"></i></button>
        </td>
      </tr>
      <tr class="cherrie-table__detail" id="detail-2" hidden>
        <td colspan="6">이도윤님이 지난 분기 결제 흐름 개선 작업을 이어받았습니다. 이도윤님은 0개 프로젝트에 참여하고 있고, 마지막으로 바꾼 설정은 알림 수신 방식입니다.</td>
      </tr>
      <tr data-r>
        <td class="cherrie-table__select">
          <label class="cherrie-check">
            <input type="checkbox" aria-label="최유진 선택">
            <span class="cherrie-check__box">
              <svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
              <svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </span>
          </label>
        </td>
        <td>
          <button type="button" class="cherrie-table__expand" aria-expanded="false" aria-controls="detail-3" aria-label="자세히 보기"><i class="cherrie-icon" data-icon="caret-right"></i></button>
        </td>
        <td><span class="cherrie-table__primary">최유진</span><span class="cherrie-table__sub">yujin.choi@example.com</span></td>
        <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
        <td class="cherrie-table__primary"><span class="cherrie-table__truncate">최유진님이 지난 분기 결제 흐름 개선 작업을 이어받았습니다</span></td>
        <td class="cherrie-table__actions">
          <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm" aria-label="최유진 더보기"><i class="cherrie-icon" data-icon="dots-three-vertical"></i></button>
        </td>
      </tr>
      <tr class="cherrie-table__detail" id="detail-3" hidden>
        <td colspan="6">최유진님이 지난 분기 결제 흐름 개선 작업을 이어받았습니다. 최유진님은 27개 프로젝트에 참여하고 있고, 마지막으로 바꾼 설정은 알림 수신 방식입니다.</td>
      </tr>
    </tbody>
  </table>
</div>
```

### 불러오는 중

tbody[aria-busy="true"] 안 스켈레톤 행

```html
<div class="cherrie-table-wrap">
  <table class="cherrie-table">
    <caption class="cherrie-sr-only">불러오는 중인 표</caption>
    <thead>
      <tr>
        <th scope="col">이름</th>
        <th scope="col">상태</th>
        <th scope="col" class="cherrie-table__num">프로젝트</th>
      </tr>
    </thead>
    <tbody aria-busy="true">
      <tr class="cherrie-table__loading" aria-hidden="true">
        <td><span class="cherrie-skeleton cherrie-skeleton--text"></span></td>
        <td><span class="cherrie-skeleton cherrie-skeleton--text"></span></td>
        <td class="cherrie-table__num"><span class="cherrie-skeleton cherrie-skeleton--text"></span></td>
      </tr>
      <tr class="cherrie-table__loading" aria-hidden="true">
        <td><span class="cherrie-skeleton cherrie-skeleton--text"></span></td>
        <td><span class="cherrie-skeleton cherrie-skeleton--text"></span></td>
        <td class="cherrie-table__num"><span class="cherrie-skeleton cherrie-skeleton--text"></span></td>
      </tr>
      <tr class="cherrie-table__loading" aria-hidden="true">
        <td><span class="cherrie-skeleton cherrie-skeleton--text"></span></td>
        <td><span class="cherrie-skeleton cherrie-skeleton--text"></span></td>
        <td class="cherrie-table__num"><span class="cherrie-skeleton cherrie-skeleton--text"></span></td>
      </tr>
    </tbody>
  </table>
</div>
```

### 빈 상태

tr.cherrie-table__empty

```html
<div class="cherrie-table-wrap">
  <table class="cherrie-table">
    <caption class="cherrie-sr-only">빈 표</caption>
    <thead>
      <tr>
        <th scope="col">이름</th>
        <th scope="col">상태</th>
        <th scope="col" class="cherrie-table__num">프로젝트</th>
      </tr>
    </thead>
    <tbody>
      <tr class="cherrie-table__empty">
        <td colspan="3">
          <div class="cherrie-empty cherrie-empty--compact">
            <span class="cherrie-empty__mark"><i class="cherrie-icon" data-icon="magnifying-glass"></i></span>
            <p class="cherrie-empty__title">‘하늘’과 맞는 팀원이 없습니다</p>
            <p class="cherrie-empty__text">철자를 확인하거나 다른 낱말로 찾아 보세요.</p>
            <div class="cherrie-empty__actions">
              <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">검색 지우기</button>
            </div>
          </div>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

### 넓은 표

첫 열 고정(cherrie-table__sticky), 가로·세로로 민다

```html
<div class="cherrie-table-wrap cherrie-table-wrap--scroll" style="--_max:200px">
  <table class="cherrie-table" style="min-width: 1100px">
    <caption class="cherrie-sr-only">팀원 상세</caption>
    <thead>
      <tr>
        <th scope="col" class="cherrie-table__sticky">이름</th>
        <th scope="col">이메일</th>
        <th scope="col">역할</th>
        <th scope="col">부서</th>
        <th scope="col">위치</th>
        <th scope="col">입사일</th>
        <th scope="col">마지막 접속</th>
        <th scope="col">프로젝트</th>
        <th scope="col">비고</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="cherrie-table__sticky cherrie-table__primary">김하늘</td>
        <td>haneul.kim@example.com</td>
        <td>편집자</td>
        <td>제품 디자인</td>
        <td>서울</td>
        <td>2024-03-04</td>
        <td><time datetime="2026-10-17T09:12">10-17 09:12</time></td>
        <td class="cherrie-table__num">12</td>
        <td>온보딩 문서를 함께 검토하는 중입니다</td>
      </tr>
      <tr>
        <td class="cherrie-table__sticky cherrie-table__primary">박서준</td>
        <td>seojun.park@example.com</td>
        <td>편집자</td>
        <td>제품 디자인</td>
        <td>서울</td>
        <td>2024-03-04</td>
        <td><time datetime="2026-10-16T18:40">10-16 18:40</time></td>
        <td class="cherrie-table__num">3</td>
        <td>온보딩 문서를 함께 검토하는 중입니다</td>
      </tr>
      <tr>
        <td class="cherrie-table__sticky cherrie-table__primary">이도윤</td>
        <td>doyun.lee@example.com</td>
        <td>편집자</td>
        <td>제품 디자인</td>
        <td>서울</td>
        <td>2024-03-04</td>
        <td><time datetime="2026-10-15T16:46">10-15 16:46</time></td>
        <td class="cherrie-table__num">0</td>
        <td>온보딩 문서를 함께 검토하는 중입니다</td>
      </tr>
      <tr>
        <td class="cherrie-table__sticky cherrie-table__primary">최유진</td>
        <td>yujin.choi@example.com</td>
        <td>편집자</td>
        <td>제품 디자인</td>
        <td>서울</td>
        <td>2024-03-04</td>
        <td><time datetime="2026-10-17T08:03">10-17 08:03</time></td>
        <td class="cherrie-table__num">27</td>
        <td>온보딩 문서를 함께 검토하는 중입니다</td>
      </tr>
      <tr>
        <td class="cherrie-table__sticky cherrie-table__primary">김하늘</td>
        <td>haneul.kim@example.com</td>
        <td>편집자</td>
        <td>제품 디자인</td>
        <td>서울</td>
        <td>2024-03-04</td>
        <td><time datetime="2026-10-17T09:12">10-17 09:12</time></td>
        <td class="cherrie-table__num">12</td>
        <td>온보딩 문서를 함께 검토하는 중입니다</td>
      </tr>
      <tr>
        <td class="cherrie-table__sticky cherrie-table__primary">박서준</td>
        <td>seojun.park@example.com</td>
        <td>편집자</td>
        <td>제품 디자인</td>
        <td>서울</td>
        <td>2024-03-04</td>
        <td><time datetime="2026-10-16T18:40">10-16 18:40</time></td>
        <td class="cherrie-table__num">3</td>
        <td>온보딩 문서를 함께 검토하는 중입니다</td>
      </tr>
      <tr>
        <td class="cherrie-table__sticky cherrie-table__primary">이도윤</td>
        <td>doyun.lee@example.com</td>
        <td>편집자</td>
        <td>제품 디자인</td>
        <td>서울</td>
        <td>2024-03-04</td>
        <td><time datetime="2026-10-15T16:46">10-15 16:46</time></td>
        <td class="cherrie-table__num">0</td>
        <td>온보딩 문서를 함께 검토하는 중입니다</td>
      </tr>
      <tr>
        <td class="cherrie-table__sticky cherrie-table__primary">최유진</td>
        <td>yujin.choi@example.com</td>
        <td>편집자</td>
        <td>제품 디자인</td>
        <td>서울</td>
        <td>2024-03-04</td>
        <td><time datetime="2026-10-17T08:03">10-17 08:03</time></td>
        <td class="cherrie-table__num">27</td>
        <td>온보딩 문서를 함께 검토하는 중입니다</td>
      </tr>
    </tbody>
  </table>
</div>
```

### 390px 틀 · 쌓기

cherrie-table--stack. 640px 미만에서 1행은 주문(title)과 금액·상태(end), 2행은 고객 · 결제 수단(meta)이다

```html
<div class="cherrie-table-wrap cherrie-table-wrap--stack">
  <table class="cherrie-table cherrie-table--stack">
    <caption class="cherrie-sr-only">최근 주문</caption>
    <thead>
      <tr>
        <th scope="col">주문</th>
        <th scope="col">고객</th>
        <th scope="col">결제 수단</th>
        <th scope="col">상태</th>
        <th scope="col" class="cherrie-table__num">금액</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td data-narrow="title"><span class="cherrie-table__primary">A-20418</span><span class="cherrie-table__sub">무선 이어폰 외 1건</span></td>
        <td data-narrow="meta">김하늘</td>
        <td data-narrow="meta">카드</td>
        <td data-narrow="end"><span class="cherrie-badge cherrie-badge--info"><span class="cherrie-badge__dot"></span>배송 중</span></td>
        <td class="cherrie-table__num" data-narrow="end">128,000원</td>
      </tr>
      <tr>
        <td data-narrow="title"><span class="cherrie-table__primary">A-20417</span><span class="cherrie-table__sub">텀블러</span></td>
        <td data-narrow="meta">박서준</td>
        <td data-narrow="meta">간편 결제</td>
        <td data-narrow="end"><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>완료</span></td>
        <td class="cherrie-table__num" data-narrow="end">24,000원</td>
      </tr>
      <tr>
        <td data-narrow="title"><span class="cherrie-table__primary">A-20415</span><span class="cherrie-table__sub">노트북 거치대 외 2건</span></td>
        <td data-narrow="meta">이도윤</td>
        <td data-narrow="meta">계좌 이체</td>
        <td data-narrow="end"><span class="cherrie-badge cherrie-badge--warning"><span class="cherrie-badge__dot"></span>결제 대기</span></td>
        <td class="cherrie-table__num" data-narrow="end">96,500원</td>
      </tr>
    </tbody>
  </table>
</div>
```

### 390px 틀 · 한 줄 칸

data-narrow="block". 긴 설명 칸은 「·」로 잇지 않고 한 줄을 다 쓴다. data-label은 칸 위 이름표다

```html
<div class="cherrie-table-wrap cherrie-table-wrap--stack">
  <table class="cherrie-table cherrie-table--stack">
    <caption class="cherrie-sr-only">간격 토큰</caption>
    <thead>
      <tr>
        <th scope="col">토큰</th>
        <th scope="col">값</th>
        <th scope="col">쓰임</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td data-narrow="title"><span class="cherrie-table__primary">space-16</span></td>
        <td data-narrow="end">16px</td>
        <td data-narrow="block" data-label="쓰임">카드·입력 칸의 기본 안쪽 여백, 모바일 화면 가장자리.</td>
      </tr>
      <tr>
        <td data-narrow="title"><span class="cherrie-table__primary">space-24</span></td>
        <td data-narrow="end">24px</td>
        <td data-narrow="block" data-label="쓰임">큰 카드·대화상자 안쪽 여백, 데스크톱 화면 가장자리.</td>
      </tr>
    </tbody>
  </table>
</div>
```

### 390px 틀 · 끝 칸 없는 행

1행 끝 칸이 없는 쌓인 행. 제목 칸은 최소 폭이 있어 줄 끊는 빈 항목과 한 줄에 서지 않고 1행을 다 쓴다

```html
<div class="cherrie-table-wrap cherrie-table-wrap--stack">
  <table class="cherrie-table cherrie-table--stack">
    <caption class="cherrie-sr-only">끝 칸 없는 간격 토큰</caption>
    <thead>
      <tr>
        <th scope="col">토큰</th>
        <th scope="col">쓰임</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td data-narrow="title"><span class="cherrie-table__primary">page-gutter</span></td>
        <td data-narrow="block" data-label="쓰임">화면 가장자리와 본문 사이 여백. 기본값은 space-16이고 :root에서 내려 준다.</td>
      </tr>
      <tr>
        <td data-narrow="title"><span class="cherrie-table__primary">space-16</span></td>
        <td data-narrow="block" data-label="쓰임">카드·입력 칸의 기본 안쪽 여백, 모바일 화면 가장자리.</td>
      </tr>
    </tbody>
  </table>
</div>
```

### 640px 미만 끝까지 붙기

감싸개가 쪽 여백(--cherrie-page-gutter)만큼 밖으로 나가 상자 없이 화면 끝까지 붙고, 첫 칸 글자는 쪽 제목과 같은 선에서 시작한다. 카드 안은 상자 그대로

```html
<section class="cherrie-stack cherrie-stack--8">
  <div class="cherrie-table-wrap">
    <table class="cherrie-table">
      <caption class="cherrie-sr-only">끝까지 붙는 표</caption>
      <thead>
        <tr>
          <th scope="col" class="cherrie-table__primary" style="--_min: var(--cherrie-space-96)">주문</th>
          <th scope="col">받는 사람</th>
          <th scope="col" class="cherrie-table__num">금액</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>A-1042</td>
          <td>김서연</td>
          <td class="cherrie-table__num">32,000원</td>
        </tr>
        <tr>
          <td>A-1041</td>
          <td>박도윤</td>
          <td class="cherrie-table__num">58,000원</td>
        </tr>
      </tbody>
    </table>
  </div>
  <div class="cherrie-card">
    <p class="cherrie-card__title">카드 안 표</p>
    <div class="cherrie-table-wrap">
      <table class="cherrie-table">
        <caption class="cherrie-sr-only">카드 안 표</caption>
        <thead>
          <tr>
            <th scope="col" class="cherrie-table__primary" style="--_min: var(--cherrie-space-96)">주문</th>
            <th scope="col">받는 사람</th>
            <th scope="col" class="cherrie-table__num">금액</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>A-1042</td>
            <td>김서연</td>
            <td class="cherrie-table__num">32,000원</td>
          </tr>
          <tr>
            <td>A-1041</td>
            <td>박도윤</td>
            <td class="cherrie-table__num">58,000원</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</section>
```

### 밀도 세 단계

한 줄 행은 글자·행 안 단추·배지·아바타·선택 칸·작은 아이콘 단추(cherrie-btn--sm)가 든 행 모두 row-h(33 · 45 · 55px)다. 보조 줄이 있는 행은 pad-row-block 여백으로 49 · 61 · 71px다. 줄이 감기는 설명 칸도 pad-row-block 여백을 지켜 글자가 행 선에 닿지 않는다. 첫 칸·끝 칸 여백은 pad-box-inline 이다

```html
<div class="cherrie-stack cherrie-stack--32">
  <section data-density="compact" aria-label="표 compact" class="cherrie-stack cherrie-stack--8">
    <div class="cherrie-table-wrap">
      <table class="cherrie-table">
        <caption class="cherrie-sr-only">팀원 (compact)</caption>
        <thead>
          <tr>
            <th scope="col" class="cherrie-table__primary">이름</th>
            <th scope="col">역할</th>
            <th scope="col">상태</th>
            <th scope="col" class="cherrie-table__num">프로젝트</th>
            <th scope="col" class="cherrie-table__actions"><span class="cherrie-sr-only">동작</span></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="cherrie-table__primary">김하늘</td>
            <td class="cherrie-table__nowrap">편집자</td>
            <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
            <td class="cherrie-table__num">12</td>
            <td class="cherrie-table__actions"></td>
          </tr>
          <tr>
            <td class="cherrie-table__primary">박서준</td>
            <td class="cherrie-table__nowrap">편집자</td>
            <td><span class="cherrie-badge"><span class="cherrie-badge__dot"></span>초대 만료</span></td>
            <td class="cherrie-table__num">3</td>
            <td class="cherrie-table__actions">
              <button type="button" class="cherrie-btn cherrie-btn--secondary">초대 다시 보내기</button>
            </td>
          </tr>
          <tr>
            <td class="cherrie-table__primary">이도윤</td>
            <td class="cherrie-table__nowrap">관리자</td>
            <td><span class="cherrie-badge cherrie-badge--warning"><span class="cherrie-badge__dot"></span>초대 대기</span></td>
            <td class="cherrie-table__num">7</td>
            <td class="cherrie-table__actions"></td>
          </tr>
          <tr>
            <td><span class="cherrie-table__primary">정민호</span><span class="cherrie-table__sub">minho.jung@example.com</span></td>
            <td class="cherrie-table__nowrap">보기 전용</td>
            <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
            <td class="cherrie-table__num">0</td>
            <td class="cherrie-table__actions"></td>
          </tr>
          <tr>
            <td class="cherrie-table__primary">최유진</td>
            <td class="cherrie-table__nowrap">편집자</td>
            <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
            <td class="cherrie-table__num">5</td>
            <td class="cherrie-table__actions"></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="cherrie-table-wrap">
      <table class="cherrie-table">
        <caption class="cherrie-sr-only">선택 칸과 행 동작 (compact)</caption>
        <thead>
          <tr>
            <th scope="col" class="cherrie-table__select"><span class="cherrie-sr-only">선택</span></th>
            <th scope="col"><span class="cherrie-sr-only">사진</span></th>
            <th scope="col" class="cherrie-table__primary">이름</th>
            <th scope="col">역할</th>
            <th scope="col" class="cherrie-table__actions"><span class="cherrie-sr-only">동작</span></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="cherrie-table__select">
              <label class="cherrie-check">
                <input type="checkbox" aria-label="김하늘 선택 (compact)">
                <span class="cherrie-check__box">
                  <svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                  <svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                </span>
              </label>
            </td>
            <td><span class="cherrie-avatar cherrie-avatar--sm" aria-hidden="true">김</span></td>
            <td class="cherrie-table__primary">김하늘</td>
            <td class="cherrie-table__nowrap">편집자</td>
            <td class="cherrie-table__actions">
              <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm" aria-label="김하늘 더보기 (compact)"><i class="cherrie-icon" data-icon="dots-three-vertical"></i></button>
            </td>
          </tr>
          <tr>
            <td class="cherrie-table__select">
              <label class="cherrie-check">
                <input type="checkbox" aria-label="박서준 선택 (compact)">
                <span class="cherrie-check__box">
                  <svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                  <svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                </span>
              </label>
            </td>
            <td><span class="cherrie-avatar cherrie-avatar--sm" aria-hidden="true">박</span></td>
            <td class="cherrie-table__primary">박서준</td>
            <td class="cherrie-table__nowrap">편집자</td>
            <td class="cherrie-table__actions">
              <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm" aria-label="박서준 더보기 (compact)"><i class="cherrie-icon" data-icon="dots-three-vertical"></i></button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="cherrie-table-wrap cherrie-table-wrap--stack">
      <table class="cherrie-table cherrie-table--stack">
        <caption class="cherrie-sr-only">표 변형 (compact)</caption>
        <thead>
          <tr>
            <th scope="col">변형</th>
            <th scope="col">하는 일</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="cherrie-table__nowrap" data-narrow="title"><code>cherrie-table--single</code></td>
            <td data-narrow="block" data-label="하는 일">보조 줄(<code>cherrie-table__sub</code>)을 화면에서만 숨겨 모든 행을 한 줄 행 높이로 둔다. 화면 낭독기는 보조 줄을 그대로 읽고, 640px 미만에서 쌓인 표는 보조 줄을 숨기지 않는다.</td>
          </tr>
          <tr>
            <td class="cherrie-table__nowrap" data-narrow="title"><code>cherrie-table--compact</code></td>
            <td data-narrow="block" data-label="하는 일">이 표 하나만 행 높이를 33px로 바꾼다. 손가락 화면과 640px 미만에서는 행 안 조작 요소(44px)가 들어가는 45px 행이다.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
  <section data-density="regular" aria-label="표 regular" class="cherrie-stack cherrie-stack--8">
    <div class="cherrie-table-wrap">
      <table class="cherrie-table">
        <caption class="cherrie-sr-only">팀원 (regular)</caption>
        <thead>
          <tr>
            <th scope="col" class="cherrie-table__primary">이름</th>
            <th scope="col">역할</th>
            <th scope="col">상태</th>
            <th scope="col" class="cherrie-table__num">프로젝트</th>
            <th scope="col" class="cherrie-table__actions"><span class="cherrie-sr-only">동작</span></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="cherrie-table__primary">김하늘</td>
            <td class="cherrie-table__nowrap">편집자</td>
            <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
            <td class="cherrie-table__num">12</td>
            <td class="cherrie-table__actions"></td>
          </tr>
          <tr>
            <td class="cherrie-table__primary">박서준</td>
            <td class="cherrie-table__nowrap">편집자</td>
            <td><span class="cherrie-badge"><span class="cherrie-badge__dot"></span>초대 만료</span></td>
            <td class="cherrie-table__num">3</td>
            <td class="cherrie-table__actions">
              <button type="button" class="cherrie-btn cherrie-btn--secondary">초대 다시 보내기</button>
            </td>
          </tr>
          <tr>
            <td class="cherrie-table__primary">이도윤</td>
            <td class="cherrie-table__nowrap">관리자</td>
            <td><span class="cherrie-badge cherrie-badge--warning"><span class="cherrie-badge__dot"></span>초대 대기</span></td>
            <td class="cherrie-table__num">7</td>
            <td class="cherrie-table__actions"></td>
          </tr>
          <tr>
            <td><span class="cherrie-table__primary">정민호</span><span class="cherrie-table__sub">minho.jung@example.com</span></td>
            <td class="cherrie-table__nowrap">보기 전용</td>
            <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
            <td class="cherrie-table__num">0</td>
            <td class="cherrie-table__actions"></td>
          </tr>
          <tr>
            <td class="cherrie-table__primary">최유진</td>
            <td class="cherrie-table__nowrap">편집자</td>
            <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
            <td class="cherrie-table__num">5</td>
            <td class="cherrie-table__actions"></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="cherrie-table-wrap">
      <table class="cherrie-table">
        <caption class="cherrie-sr-only">선택 칸과 행 동작 (regular)</caption>
        <thead>
          <tr>
            <th scope="col" class="cherrie-table__select"><span class="cherrie-sr-only">선택</span></th>
            <th scope="col"><span class="cherrie-sr-only">사진</span></th>
            <th scope="col" class="cherrie-table__primary">이름</th>
            <th scope="col">역할</th>
            <th scope="col" class="cherrie-table__actions"><span class="cherrie-sr-only">동작</span></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="cherrie-table__select">
              <label class="cherrie-check">
                <input type="checkbox" aria-label="김하늘 선택 (regular)">
                <span class="cherrie-check__box">
                  <svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                  <svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                </span>
              </label>
            </td>
            <td><span class="cherrie-avatar cherrie-avatar--sm" aria-hidden="true">김</span></td>
            <td class="cherrie-table__primary">김하늘</td>
            <td class="cherrie-table__nowrap">편집자</td>
            <td class="cherrie-table__actions">
              <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm" aria-label="김하늘 더보기 (regular)"><i class="cherrie-icon" data-icon="dots-three-vertical"></i></button>
            </td>
          </tr>
          <tr>
            <td class="cherrie-table__select">
              <label class="cherrie-check">
                <input type="checkbox" aria-label="박서준 선택 (regular)">
                <span class="cherrie-check__box">
                  <svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                  <svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                </span>
              </label>
            </td>
            <td><span class="cherrie-avatar cherrie-avatar--sm" aria-hidden="true">박</span></td>
            <td class="cherrie-table__primary">박서준</td>
            <td class="cherrie-table__nowrap">편집자</td>
            <td class="cherrie-table__actions">
              <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm" aria-label="박서준 더보기 (regular)"><i class="cherrie-icon" data-icon="dots-three-vertical"></i></button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="cherrie-table-wrap cherrie-table-wrap--stack">
      <table class="cherrie-table cherrie-table--stack">
        <caption class="cherrie-sr-only">표 변형 (regular)</caption>
        <thead>
          <tr>
            <th scope="col">변형</th>
            <th scope="col">하는 일</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="cherrie-table__nowrap" data-narrow="title"><code>cherrie-table--single</code></td>
            <td data-narrow="block" data-label="하는 일">보조 줄(<code>cherrie-table__sub</code>)을 화면에서만 숨겨 모든 행을 한 줄 행 높이로 둔다. 화면 낭독기는 보조 줄을 그대로 읽고, 640px 미만에서 쌓인 표는 보조 줄을 숨기지 않는다.</td>
          </tr>
          <tr>
            <td class="cherrie-table__nowrap" data-narrow="title"><code>cherrie-table--compact</code></td>
            <td data-narrow="block" data-label="하는 일">이 표 하나만 행 높이를 33px로 바꾼다. 손가락 화면과 640px 미만에서는 행 안 조작 요소(44px)가 들어가는 45px 행이다.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
  <section data-density="spacious" aria-label="표 spacious" class="cherrie-stack cherrie-stack--8">
    <div class="cherrie-table-wrap">
      <table class="cherrie-table">
        <caption class="cherrie-sr-only">팀원 (spacious)</caption>
        <thead>
          <tr>
            <th scope="col" class="cherrie-table__primary">이름</th>
            <th scope="col">역할</th>
            <th scope="col">상태</th>
            <th scope="col" class="cherrie-table__num">프로젝트</th>
            <th scope="col" class="cherrie-table__actions"><span class="cherrie-sr-only">동작</span></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="cherrie-table__primary">김하늘</td>
            <td class="cherrie-table__nowrap">편집자</td>
            <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
            <td class="cherrie-table__num">12</td>
            <td class="cherrie-table__actions"></td>
          </tr>
          <tr>
            <td class="cherrie-table__primary">박서준</td>
            <td class="cherrie-table__nowrap">편집자</td>
            <td><span class="cherrie-badge"><span class="cherrie-badge__dot"></span>초대 만료</span></td>
            <td class="cherrie-table__num">3</td>
            <td class="cherrie-table__actions">
              <button type="button" class="cherrie-btn cherrie-btn--secondary">초대 다시 보내기</button>
            </td>
          </tr>
          <tr>
            <td class="cherrie-table__primary">이도윤</td>
            <td class="cherrie-table__nowrap">관리자</td>
            <td><span class="cherrie-badge cherrie-badge--warning"><span class="cherrie-badge__dot"></span>초대 대기</span></td>
            <td class="cherrie-table__num">7</td>
            <td class="cherrie-table__actions"></td>
          </tr>
          <tr>
            <td><span class="cherrie-table__primary">정민호</span><span class="cherrie-table__sub">minho.jung@example.com</span></td>
            <td class="cherrie-table__nowrap">보기 전용</td>
            <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
            <td class="cherrie-table__num">0</td>
            <td class="cherrie-table__actions"></td>
          </tr>
          <tr>
            <td class="cherrie-table__primary">최유진</td>
            <td class="cherrie-table__nowrap">편집자</td>
            <td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>활성</span></td>
            <td class="cherrie-table__num">5</td>
            <td class="cherrie-table__actions"></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="cherrie-table-wrap">
      <table class="cherrie-table">
        <caption class="cherrie-sr-only">선택 칸과 행 동작 (spacious)</caption>
        <thead>
          <tr>
            <th scope="col" class="cherrie-table__select"><span class="cherrie-sr-only">선택</span></th>
            <th scope="col"><span class="cherrie-sr-only">사진</span></th>
            <th scope="col" class="cherrie-table__primary">이름</th>
            <th scope="col">역할</th>
            <th scope="col" class="cherrie-table__actions"><span class="cherrie-sr-only">동작</span></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="cherrie-table__select">
              <label class="cherrie-check">
                <input type="checkbox" aria-label="김하늘 선택 (spacious)">
                <span class="cherrie-check__box">
                  <svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                  <svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                </span>
              </label>
            </td>
            <td><span class="cherrie-avatar cherrie-avatar--sm" aria-hidden="true">김</span></td>
            <td class="cherrie-table__primary">김하늘</td>
            <td class="cherrie-table__nowrap">편집자</td>
            <td class="cherrie-table__actions">
              <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm" aria-label="김하늘 더보기 (spacious)"><i class="cherrie-icon" data-icon="dots-three-vertical"></i></button>
            </td>
          </tr>
          <tr>
            <td class="cherrie-table__select">
              <label class="cherrie-check">
                <input type="checkbox" aria-label="박서준 선택 (spacious)">
                <span class="cherrie-check__box">
                  <svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                  <svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                </span>
              </label>
            </td>
            <td><span class="cherrie-avatar cherrie-avatar--sm" aria-hidden="true">박</span></td>
            <td class="cherrie-table__primary">박서준</td>
            <td class="cherrie-table__nowrap">편집자</td>
            <td class="cherrie-table__actions">
              <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm" aria-label="박서준 더보기 (spacious)"><i class="cherrie-icon" data-icon="dots-three-vertical"></i></button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="cherrie-table-wrap cherrie-table-wrap--stack">
      <table class="cherrie-table cherrie-table--stack">
        <caption class="cherrie-sr-only">표 변형 (spacious)</caption>
        <thead>
          <tr>
            <th scope="col">변형</th>
            <th scope="col">하는 일</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="cherrie-table__nowrap" data-narrow="title"><code>cherrie-table--single</code></td>
            <td data-narrow="block" data-label="하는 일">보조 줄(<code>cherrie-table__sub</code>)을 화면에서만 숨겨 모든 행을 한 줄 행 높이로 둔다. 화면 낭독기는 보조 줄을 그대로 읽고, 640px 미만에서 쌓인 표는 보조 줄을 숨기지 않는다.</td>
          </tr>
          <tr>
            <td class="cherrie-table__nowrap" data-narrow="title"><code>cherrie-table--compact</code></td>
            <td data-narrow="block" data-label="하는 일">이 표 하나만 행 높이를 33px로 바꾼다. 손가락 화면과 640px 미만에서는 행 안 조작 요소(44px)가 들어가는 45px 행이다.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</div>
```

## 소비자가 주는 것

- `caption`이나 `aria-label`, 모든 머리 칸의 `scope="col"`.
- 정렬 머리의 `aria-sort`와 정렬 처리, 선택 상태, 행 클릭·Enter 처리. 이 모두를 대신 해 주는 것이 `DataTable`이다.
- 숫자는 천 단위 쉼표를 찍고 단위는 머리에 둔다.

## 해야 할 것

- 숫자 열은 오른쪽으로 맞춘다. 상태는 낱말이 든 `Badge`로 보인다.
- 아이콘 단추에는 `aria-label`을 단다.
- 불러오는 중에는 `aria-busy`와 스켈레톤을, 비면 첫 동작이 있는 빈 행을 둔다.

```html
<div class="cherrie-table-wrap" style="inline-size: min(100%, 300px)"><table class="cherrie-table">
  <thead><tr><th>주문</th><th class="cherrie-table__num">금액</th><th>상태</th></tr></thead>
  <tbody>
    <tr><td>#1042</td><td class="cherrie-table__num">12,900원</td><td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>완료</span></td></tr>
    <tr><td>#1041</td><td class="cherrie-table__num">29,000원</td><td><span class="cherrie-badge cherrie-badge--warning"><span class="cherrie-badge__dot"></span>대기</span></td></tr>
  </tbody>
</table></div>
```

## 하지 말 것

- 상태를 점이나 색 하나로만 말하지 않는다.
- 화면 배치를 잡으려고 표를 쓰지 않는다.
- 행 전체를 누르게 하면서 안에 단추를 겹쳐 두지 않는다.
- 행 높이 변형이나 `--_max`를 인라인 값으로 새로 만들지 않는다. 정해진 변형 중에서 고른다.

```html
<div class="cherrie-table-wrap" style="inline-size: min(100%, 300px)"><table class="cherrie-table">
  <thead><tr><th>주문</th><th class="cherrie-table__num">금액</th><th>상태</th></tr></thead>
  <tbody>
    <tr><td>#1042</td><td class="cherrie-table__num">12,900원</td><td><span class="cherrie-status-dot cherrie-status-dot--success" aria-hidden="true"></span></td></tr>
    <tr><td>#1041</td><td class="cherrie-table__num">29,000원</td><td><span class="cherrie-status-dot cherrie-status-dot--warning" aria-hidden="true"></span></td></tr>
  </tbody>
</table></div>
```

## 좁은 폭

### 좁은 폭과 넘침

- 숫자 칸(`cherrie-table__num`)은 본문 글꼴에 `tabular-nums`다. 같은 화면의 다른 금액과 숫자 모양이 같다.
- `cherrie-table-wrap`이 가로로 넘치면 더 있는 쪽 끝에 안쪽 그림자가 생긴다. 넘침은 스크립트(`bundle.js` 코어)가 재어 `data-overflow-start`·`data-overflow-end`를 단다. 첫 열이 고정된 표는 시작 쪽 그림자 대신 고정 칸의 구분선이 그 몫을 한다.
- 감싸개는 표와 그림자를 한 칸에 겹치는 격자(`minmax(min-content, 1fr)`)다. 표 말고 다른 요소를 감싸개에 직접 넣지 않는다.
- 상세 행 안에 하위 표(`td > .cherrie-table`)를 두면 칸 여백 없이 부모 열 격자에 붙는다. DataTable이 부모 열 폭을 복사해 숫자 열을 위아래로 맞춘다.

화면 폭 640px 미만에서 감싸개(`cherrie-table-wrap`)는 바깥 상자를 버리고 화면 끝까지 붙는다. 쪽 여백(`--cherrie-page-gutter`)만큼 음수 여백을 쓰고, 좌우 테두리·모서리를 없애고 위·아래 선만 `border-subtle`로 남긴다. 첫 칸·끝 칸(쌓인 표는 행 좌우)의 안쪽 여백이 `--cherrie-page-gutter`와 같아져 행 글자가 쪽 제목과 같은 선(16px)에서 시작한다. 첫 칸이 선택 칸(`cherrie-table__select`)이면 칸이 그만큼 넓어져 체크 상자 왼쪽이 같은 선에 온다. 칸 바탕은 페이지 바탕(`bg`)이라 어두운 테마에서도 표만 다른 띠가 되지 않는다. 카드(`cherrie-card`)·대화상자·서랍·바닥 시트·팝오버·앱 틀 상세 안, 그리고 `data-bleed="off"`를 단 요소 안에서는 상자 그대로다.

쌓인 표의 행 사이 선은 글자 시작선(16px)에서 오른쪽 끝까지 긋는다. 선은 행의 배경 그림이라 고른 행·눌린 행의 바탕이 바뀌어도 남는다.

수식어가 없는 `cherrie-table`은 390px에서도 표 모양을 지키고 가로로 스크롤한다. 행을 목록 모양으로 쌓으려면 표에 `cherrie-table--stack`, 감싸개에 `cherrie-table-wrap--stack`을 단다. 감싸개가 컨테이너(`cherrie-table-stack`)이고, 감싸개 폭이 640px보다 좁을 때만 쌓는다. `DataTable`은 이 수식어를 스스로 단다.

```html
<div class="cherrie-table-wrap cherrie-table-wrap--stack">
  <table class="cherrie-table cherrie-table--stack">
    <thead>…</thead>
    <tbody><tr>
      <td data-narrow="title"><span class="cherrie-table__primary">A-20418</span><span class="cherrie-table__sub">무선 이어폰 외 1건</span></td>
      <td data-narrow="meta">김하늘</td>
      <td data-narrow="end"><span class="cherrie-badge cherrie-badge--info">…배송 중</span></td>
      <td class="cherrie-table__num" data-narrow="end">128,000원</td>
    </tr></tbody>
  </table>
</div>
```

| `data-narrow` | 640px 미만에서 |
| --- | --- |
| `title` | 1행 왼쪽. 남은 폭을 다 쓰고, `cherrie-table__sub`가 그 아래 둘째 줄이 된다 |
| `end` | 1행 오른쪽, 한 줄. 금액·상태·동작 단추 |
| `meta` | 2행. 칸끼리 「 · 」로 이어진 한 줄이고 `type-body-sm`·`text-2`다 |
| `block` | 메타 줄 아래에서 한 줄을 다 쓴다. 칸끼리 「·」로 잇지 않는다. 설명 문장·색 견본처럼 긴 칸에 쓴다. `data-label="쓰임"`을 달면 그 글자가 칸 위에 작은 이름표로 붙는다(열 머리가 숨으므로). 값이 빈 `block` 칸은 이름표와 함께 숨는다. 1행 제목 칸(`title`)도 문장이라 짝이 필요하면 `data-label`을 달아 같은 이름표를 붙인다 |
| `hide` | 숨김 |
| (없음) | `td`는 `meta`, `tbody`의 행 머리 `th`는 `title`로 본다 |

- 열 머리(`thead`)는 화면에서만 숨고 화면 낭독기에는 남는다. 칸 여백·선·바탕은 없어지고 행이 바탕과 아래 선을 맡는다. 행 여백은 `space-12` `space-16`, 최소 높이는 44px다.
- 선택 칸(`cherrie-table__select`)과 `[data-collapse]` 칸은 숨는다. 표에 `data-narrow-select`를 달면 선택 칸이 1행 맨 앞에 나온다.
- 고정 열(`cherrie-table__sticky`)과 가로 넘침 그림자는 이 폭에서 꺼진다. 상세 행·묶음 머리 행·빈 행은 한 칸이 줄을 다 쓴다.
- 390px 캡처에서 볼 것: 표가 가로로 밀리지 않는가, 1행 오른쪽 값이 줄을 바꾸지 않는가, 2행 첫 값 앞에 「·」가 없는가.

## 접근성

이 부품 CSS가 읽는 색 토큰끼리의 쌍 27개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-3` / `surface-hover`(밝음 5.12:1 · 어두움 4.93:1, 기준 4.5:1)이다.

## 움직임

- 데이터를 읽는 표는 움직이지 않는다. 정렬·필터로 행이 바뀌어도 애니메이션이 없다.
- 움직이는 것은 펼침 갈매기의 회전(`duration-fast`)뿐이다.

## 선 두 단계

- 바깥 틀과 열 머리 아래 선은 `border`, 행 사이(행 머리 칸·`td`·쌓인 행)는 한 단계 옅은 `border-subtle`이다. 고정 첫 열의 세로선(안쪽 그림자)은 `border` 그대로다.
- 열 묶음 머리(`th[scope="colgroup"]`)는 13px·600 글자에 `bg-subtle` 바탕이다. 여러 칸을 덮는(`colspan`) 칸에는 첫 열 고정의 세로선을 긋지 않는다.
- 정렬 화살표(`cherrie-table__sort`)는 정렬된 열(`aria-sort`)에만 늘 보인다. 나머지 열은 머리에 포인터를 올리거나 키보드 초점이 왔을 때만 보인다.

## 관련

- 관련 부품(README 글에 나온 차례): [DataTable](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/DataTable.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [CopyButton](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/CopyButton.md), [Badge](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Badge.md)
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
8. 「하지 말 것」 목록을 한 줄씩 결과와 대조한다.

브라우저나 웹을 쓸 수 없어 위 번호 가운데 돌리지 못한 것이 있으면, 그 대신 글로 대조한다. 쓴 `cherrie-` 클래스가 모두 이 문서나 관련 짝 문서에 나오는지, `style`과 `<style>`의 색·간격이 모두 `var(--…)`인지, 글자 없는 단추에 `aria-label`이 있는지 본다. 돌리지 못한 확인은 결과 보고에 적는다.
