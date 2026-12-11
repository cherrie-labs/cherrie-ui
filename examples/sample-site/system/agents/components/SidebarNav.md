# SidebarNav

Cherrie 컴포넌트(분류: 탐색). 앱 왼쪽에 고정되는 내비게이션. 서비스 이름, 묶음 머리, 항목, 접히는 하위 목록으로 이루어진다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/component.html?name=SidebarNav>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/components/SidebarNav/README.md>, <https://cherrie-labs.github.io/cherrie-ui/components/SidebarNav/preview.html>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx @cherrie-labs/ui add SidebarNav
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx @cherrie-labs/ui docs <부품>`으로도 읽는다.

React 앱은 `npm i @cherrie-labs/ui` 뒤 진입 파일에서 `import "@cherrie-labs/ui/css";`로 CSS를 한 번 불러오고 `@cherrie-labs/ui/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 7개(토큰 포함)와 스크립트 6개 · 아이콘 7개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 8.9KB · JS 약 28.9KB다(전체 압축판은 CSS 42.4KB · JS 168.7KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/cherrie-labs/cherrie-ui/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/tokens.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/00-base.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/badge.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/icon.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/sidebar.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/00-core.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/archive.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/caret-right.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/check-square.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/folder.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/gear.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/house.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/users.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-runtime.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-channel.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-sidebar.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-start.min.js"></script>
```

이 묶음에 든 아이콘: `archive`, `caret-right`, `check-square`, `folder`, `gear`, `house`, `users`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx @cherrie-labs/ui add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Cherrie: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `badge.css`, `icon.css`, `mobile-nav.css`, `sidebar.css`, `zz-reduced-motion.css`. 전용 스크립트: `h-channel.js`, `h-runtime.js`, `h-sidebar.js`, `h-start.js`. 아이콘: `archive`, `caret-right`, `check-square`, `folder`, `gear`, `house`, `users`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [Cluster](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Cluster.md), [Container](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Container.md), [Divider](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Frame.md), [Grid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Grid.md), [Lines](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Lines.md), [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md), [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Section.md), [Stack](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stack.md), [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `@cherrie-labs/ui/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 화면이 여러 영역으로 나뉘고 사용자가 영역 사이를 자주 오갈 때 쓴다(`bp-lg` 이상의 업무 화면).
- 768px(`bp-md`) 이하에서는 사이드바를 숨기고 `Dialog`의 서랍 모양으로 연다. 상단 바의 메뉴 단추가 서랍을 여는 규칙이다. 미리보기는 넓은 모양만 보여 준다.

### 쓰지 않을 때

- 같은 화면 안의 보기 전환은 `Tabs`다. 현재 위치를 알리는 용도는 `Breadcrumb`이다.

## 마크업

```html
<nav class="cherrie-sidebar" data-cherrie="sidebar" data-select aria-label="주 메뉴">
  <p class="cherrie-sidebar__brand">서비스 이름</p>
  <div class="cherrie-sidebar__group">
    <p class="cherrie-sidebar__group-title">작업 공간</p>
    <ul class="cherrie-sidebar__list">
      <li><a class="cherrie-sidebar__item" href="/" aria-current="page">
        <i class="cherrie-icon" data-icon="house" data-weight="fill"></i><span class="cherrie-sidebar__label">홈</span>
        <span class="cherrie-badge cherrie-badge--count">5</span></a></li>
      <li>
        <button type="button" class="cherrie-sidebar__item" aria-expanded="false" aria-controls="sb-sub">
          <i class="cherrie-icon" data-icon="folder"></i><span class="cherrie-sidebar__label">프로젝트</span>
          <span class="cherrie-sidebar__chevron" aria-hidden="true"><i class="cherrie-icon" data-icon="caret-right"></i></span></button>
        <ul class="cherrie-sidebar__sub" id="sb-sub" hidden>
          <li><a class="cherrie-sidebar__sublink" href="/p/1">웹사이트 개편</a></li>
        </ul>
      </li>
    </ul>
  </div>
</nav>
```

- **간격.** 가로 시작선은 사이드바 여백 `--_inset`(12)과 항목 안쪽 여백 `--_item-pad`(8)의 합(20)이다. 지금 위치 알약은 가장자리에서 `--_inset`만큼 들어가고, 묶음 제목도 `--_item-pad`를 써서 아이콘과 같은 x에 선다. 시작선을 옮기는 틀(왼쪽 탐색 틀은 상표와 맞추려 쪽 여백 − 12)은 `--_item-pad`만 바꾼다. 사이드바 여백을 늘리면 알약이 떠 보인다(2026-12-08, 여백 24 + 항목 8). 세로는 항목 사이 2, 묶음 제목과 첫 항목 4, 묶음 사이 24다. 제목 없는 묶음도 묶음 사이 24 하나로 갈리고 빈 제목 요소를 두지 않는다. 쪽 단위 검사 관문 「사이드바 간격」이 잰다.
- 바탕은 `bg-side`(회색 면)이고 오른쪽 선은 없다. 본문 `bg`와의 경계는 바탕 차이다. 폭은 `side-width`(240px)다.
- 선택된 항목은 `aria-current="page"`다. 현재 위치는 어디서나 흰 알약 하나다. 뜬 면(`surface-raised`, 밝은 테마는 흰 면·어두운 테마는 `neutral-800`) + `shadow-sm` + 1px `border` 고리, 글자 `text` 600, 아이콘 `key`, 개수 `text-2`다. 아이콘은 마크업에서 `data-weight="fill"`로 채운다. 사이드바 안 트리(`TreeList`)의 고른 행(`aria-selected="true"`)도 같은 알약이다.
- hover는 `bg-side-hover`, 누르는 동안은 `surface-pressed`다. `surface-hover`는 회색 면 위에서 거의 보이지 않아 쓰지 않는다. hover 바탕은 지금 항목 알약보다 옆 띠와 덜 갈린다. 어두운 테마에서 알약을 `surface`(24.5%)로, hover를 26%로 두었을 때 마우스를 올린 항목이 지금 항목보다 밝아 위계가 뒤집혔다.
- 숫자는 `cherrie-badge--count`(알림처럼 눈에 띄어야 할 때)나 `cherrie-sidebar__count`(고정폭 숫자, 조용한 건수)로 쓴다. 막힘·실패처럼 봐야 할 건수만 `cherrie-sidebar__count--danger`(`danger-text`)로 칠한다.
- 서비스 이름 자리는 글자만 둔다. 로고는 제품이 넣는다. 넣을 때는 `cherrie-sidebar__brand` 안의 글자 앞에 `<img class="cherrie-sidebar__logo" alt="">`(28px)를 둔다.
- 라벨(`cherrie-sidebar__label`)과 하위 링크(`cherrie-sidebar__sublink`)는 길면 말줄임(…)이다. 옆 개수(`cherrie-sidebar__count`·`cherrie-badge--count`)는 줄지 않는다. 하위 링크에 글자만 두면 블록으로, 라벨·개수를 함께 두면 가로 배치로 그려진다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. 이름(`aria-label`)처럼 내용에 따라 달라지는 속성은 위 「마크업」과 같게 준다. 부위를 잇는 `id`·`aria-controls`·`aria-labelledby`와 상태 속성(`aria-selected`·`aria-expanded`·`aria-sort`)은 부품이 스스로 단다. 손으로 준 것이 있으면 그것을 쓰므로, 상태 속성을 직접 적으면 그 값에 묶인다. 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

서버 구성요소를 쓰는 프레임워크(Next.js App Router)에서는 이 코드를 첫 줄에 `"use client"`를 적은 파일에 둔다. 서버 구성요소 파일에서는 `Sidebar.Root` 같은 점 표기가 `undefined`가 되어 빌드가 「Element type is invalid」로 실패한다. 서버 구성요소 파일에서 바로 쓰려면 부위를 이름 붙은 내보내기로 가져온다(`<Sidebar.Root>` → `<SidebarRoot>`). 두 꼴의 예는 [헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md) 「서버 구성요소에서 쓰기」에 있다.

```jsx
import { Sidebar } from "@cherrie-labs/ui/react";

<Sidebar>
  <Sidebar.Root>
    <Sidebar.Brand>…</Sidebar.Brand>
    <Sidebar.Group>
      <Sidebar.GroupLabel>…</Sidebar.GroupLabel>
      <Sidebar.List>
        <Sidebar.Item>
          <Sidebar.Label>…</Sidebar.Label>
          <Sidebar.Count>…</Sidebar.Count>
        </Sidebar.Item>
        <Sidebar.Trigger>
          <Sidebar.Chevron />
        </Sidebar.Trigger>
        <Sidebar.Sub>
          <Sidebar.SubItem>…</Sidebar.SubItem>
        </Sidebar.Sub>
      </Sidebar.List>
    </Sidebar.Group>
  </Sidebar.Root>
</Sidebar>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<Sidebar.Root>` | `nav` | `cherrie-sidebar` | 없음 | data-select 를 주면(시연용) 누른 항목이 지금 쪽이 된다 |
| `<Sidebar.Brand>` | `p` | `cherrie-sidebar__brand` | 없음 |  |
| `<Sidebar.Group>` | `div` | `cherrie-sidebar__group` | 없음 |  |
| `<Sidebar.GroupLabel>` | `p` | `cherrie-sidebar__group-title` | 없음 |  |
| `<Sidebar.List>` | `ul` | `cherrie-sidebar__list` | 없음 |  |
| `<Sidebar.Item>` | `a` | `cherrie-sidebar__item` | 없음 | 하위 목록 안의 링크는 SubItem |
| `<Sidebar.Trigger>` | `button` | `cherrie-sidebar__item` | 없음 |  |
| `<Sidebar.Sub>` | `ul` | `cherrie-sidebar__sub` | 없음 |  |
| `<Sidebar.SubItem>` | `a` | `cherrie-sidebar__sublink` | 없음 | 하위 목록 안의 링크(코어 부위 item) |
| `<Sidebar.Label>` | `span` | `cherrie-sidebar__label` | 없음 |  |
| `<Sidebar.Count>` | `span` | `cherrie-sidebar__count` | 없음 |  |
| `<Sidebar.Chevron>` | `span` | `cherrie-sidebar__chevron` | 없음 |  |

공급자(`<Sidebar>`)는 DOM을 그리지 않고 상태를 쥔다.

- 옵션: `select?: boolean` · `sync?: string`
- 명령형 API: `toggle()` · `select()`. 공급자 `apiRef`로 받거나 공급자 안에서 `Sidebar.useApi()`로 읽는다.
- 사건: 이 문서의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).
- 모양 없이 행동만 쓰려면 `Sidebar.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 [헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md)에 있다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://cherrie-labs.github.io/cherrie-ui/components/SidebarNav/preview.html?example=<이름>`을 연다.

### 주 메뉴

data-select 는 시연용으로, 누른 항목에 aria-current="page" 가 옮겨 간다. 실제 제품은 이 속성을 빼고 라우터가 aria-current 를 건다

```html
<nav class="cherrie-sidebar" data-cherrie="sidebar" data-select aria-label="주 메뉴">
  <p class="cherrie-sidebar__brand">서비스 이름</p>
  <div class="cherrie-sidebar__group">
    <ul class="cherrie-sidebar__list">
      <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="house" data-weight="fill"></i><span class="cherrie-sidebar__label">홈</span></a></li>
      <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="archive"></i><span class="cherrie-sidebar__label">받은 알림</span><span class="cherrie-badge cherrie-badge--count">5</span></a></li>
      <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="check-square"></i><span class="cherrie-sidebar__label">내 작업</span><span class="cherrie-sidebar__count">12</span></a></li>
    </ul>
  </div>
  <div class="cherrie-sidebar__group">
    <p class="cherrie-sidebar__group-title">작업 공간</p>
    <ul class="cherrie-sidebar__list">
      <li>
        <button type="button" class="cherrie-sidebar__item" aria-expanded="true" aria-controls="sb-sub"><i class="cherrie-icon" data-icon="folder"></i><span class="cherrie-sidebar__label">프로젝트</span><span class="cherrie-sidebar__chevron" aria-hidden="true"><i class="cherrie-icon" data-icon="caret-right"></i></span></button>
        <ul class="cherrie-sidebar__sub" id="sb-sub">
          <li><a class="cherrie-sidebar__sublink" href="#">웹사이트 개편</a></li>
          <li><a class="cherrie-sidebar__sublink" href="#">모바일 앱</a></li>
          <li><a class="cherrie-sidebar__sublink" href="#">고객 지원</a></li>
        </ul>
      </li>
      <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="users"></i><span class="cherrie-sidebar__label">멤버</span><span class="cherrie-sidebar__count">8</span></a></li>
    </ul>
  </div>
  <div class="cherrie-sidebar__group">
    <p class="cherrie-sidebar__group-title">관리</p>
    <ul class="cherrie-sidebar__list">
      <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="gear"></i><span class="cherrie-sidebar__label">설정</span></a></li>
    </ul>
  </div>
</nav>
```

## 소비자가 주는 것

- 서비스 이름, 묶음 머리 글자, 항목 이름·아이콘·주소.
- 현재 주소에 맞춰 `aria-current="page"`를 거는 코드.
- 768px 이하에서 서랍으로 여는 배선.

## 해야 할 것

- `nav`에 `aria-label`을 단다. 항목은 목록(`ul`)으로 묶는다.
- 묶음 머리는 짧은 명사다. 한 사이드바에 묶음은 많아야 넷이다.
- 아이콘은 선 아이콘 한 벌에서 고른다. 현재 항목은 색과 굵기가 함께 바뀐다.

```html
<nav class="cherrie-sidebar" aria-label="주 메뉴" style="inline-size: min(100%, 240px)">
  <ul class="cherrie-sidebar__list">
    <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="house" data-weight="fill"></i><span class="cherrie-sidebar__label">홈</span></a></li>
    <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="folder"></i><span class="cherrie-sidebar__label">프로젝트</span></a></li>
    <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="gear"></i><span class="cherrie-sidebar__label">설정</span></a></li>
  </ul>
</nav>
```

## 하지 말 것

- 항목마다 개수 배지를 달지 않는다. 눈에 띄어야 하는 것만 배지다.
- 하위 목록을 두 단계 넘게 겹치지 않는다.
- 선택 표시를 클래스로 따로 만들지 않는다.

```html
<nav class="cherrie-sidebar" aria-label="주 메뉴" style="inline-size: min(100%, 240px)">
  <ul class="cherrie-sidebar__list">
    <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="house" data-weight="fill"></i><span class="cherrie-sidebar__label">홈</span><span class="cherrie-badge cherrie-badge--count">12</span></a></li>
    <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="folder"></i><span class="cherrie-sidebar__label">프로젝트</span><span class="cherrie-badge cherrie-badge--count">8</span></a></li>
    <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="users"></i><span class="cherrie-sidebar__label">멤버</span><span class="cherrie-badge cherrie-badge--count">5</span></a></li>
    <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="gear"></i><span class="cherrie-sidebar__label">설정</span><span class="cherrie-badge cherrie-badge--count">2</span></a></li>
  </ul>
</nav>
```

## 좁은 폭

- 사이드바는 폭 240px 고정 부품이다. 768px 미만에서는 제품이 사이드바를 숨기고 서랍(`Drawer`) 안에 한 벌 더 둔다. 앱 틀(`AppShell`)을 쓰면 앱 틀이 이 전환을 맡는다.
- 단독으로 쓸 때, 앱 틀 사이드(`cherrie-app-shell__side`), 왼쪽 탐색 틀(`cherrie-page-shell__nav`), 앱 틀 서랍 모두 바탕이 `bg-side`이고 현재 위치가 같은 흰 알약이다. 앱 틀 서랍은 면을 `bg-side`로 칠해 흰 알약이 보인다.
- 상단 막대 사이트의 휴대폰 메뉴(`MobileNav`) 안에 사이드바 나무를 넣으면, 메뉴 면(`surface-raised`)에 맞춰 현재 위치가 메뉴 링크와 같은 `accent-soft` 바탕 + `accent-text`에 1px `border` 고리다. 흰 면 위의 흰 알약은 보이지 않기 때문이다.
- hover 바탕은 마우스가 있는 화면(`@media (hover: hover)`)에서만 칠한다. 손가락 화면에서는 누르는 동안의 `surface-pressed`만 보이고, 뗀 뒤 바탕이 남지 않는다.

## 접근성

| 키 | 동작 |
| --- | --- |
| Tab · Enter · Space | Tab으로 항목을 옮기고 Enter·Space로 누른다. |

이 부품 CSS가 읽는 색 토큰끼리의 쌍 15개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-3` / `bg-side-hover`(밝음 4.75:1 · 어두움 6.55:1, 기준 4.5:1)이다.

## 행동

- `data-cherrie="sidebar"`는 하위 목록 펼침을 맡는다. `aria-expanded`가 있는 단추를 누르면 `aria-controls`가 가리키는 목록의 `hidden`이 바뀐다.
- 바깥 요소에 `data-select`를 달면 항목을 누를 때 `aria-current="page"`가 옮겨 가고 `a`의 이동은 막힌다(시연용). 실제 제품은 이 속성을 빼고 라우터가 `aria-current`를 건다. 선택이 바뀌면 `cherrie-sidebar:select` 이벤트가 오른다.
- 명령형: `Cherrie.get(뿌리).toggle(목록 id, 열기?)`(목록 id는 단추의 `aria-controls` 값, 열기를 주지 않으면 뒤집는다), `Cherrie.get(뿌리).select(순번)`(항목 순번, 0부터).
- 키보드: Tab으로 항목을 옮기고 Enter·Space로 누른다.
- 개수(`cherrie-sidebar__count`)는 본문 글꼴 + `tabular-nums`다(2026-12-06).

## 움직임

- 바탕과 글자색 전환은 `duration-quick`, `ease-smooth-out`이다. 하위 목록의 갈매기는 `duration-fast`로 90도 돈다. 목록 높이는 움직이지 않는다.

## 관련

- 관련 부품(README 글에 나온 차례): [Dialog](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Dialog.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md), [Breadcrumb](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Breadcrumb.md), [TreeList](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/TreeList.md), [Drawer](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Drawer.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [MobileNav](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/MobileNav.md)
- 기초 규칙(이 부품이 읽는 토큰의 쪽): [간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md), [그림자](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/shadow.md), [글자](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/type.md), [모서리](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/radius.md), [색](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/color.md), [움직임](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/motion.md), [레이아웃](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/layout.md), [접근성](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/accessibility.md)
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
