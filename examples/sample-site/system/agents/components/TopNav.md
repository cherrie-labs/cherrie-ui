# TopNav

Cherrie 컴포넌트(분류: 탐색). 서비스 이름·주요 링크·동작을 가로로 놓은 위쪽 내비게이션 막대다. 스크롤하면 그림자가 생긴다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/component.html?name=TopNav>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/components/TopNav/README.md>, <https://cherrie-labs.github.io/cherrie-ui/components/TopNav/preview.html>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx @cherrie-labs/ui add TopNav
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx @cherrie-labs/ui docs <부품>`으로도 읽는다.

React 앱은 `npm i @cherrie-labs/ui` 뒤 진입 파일에서 `import "@cherrie-labs/ui/css";`로 CSS를 한 번 불러오고 `@cherrie-labs/ui/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 13개(토큰 포함)와 스크립트 10개 · 아이콘 12개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 13.6KB · JS 약 34.3KB다(전체 압축판은 CSS 42.4KB · JS 168.7KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/cherrie-labs/cherrie-ui/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/tokens.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/00-base.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/avatar.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/button.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/dialog.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/drawer.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/icon.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/menu.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/select.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/top-nav.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/00-core.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/bell.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/caret-right.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/chart-bar.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/folder.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/gear.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/list.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/magnifying-glass.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/sign-out.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/user.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/users.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/x.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-runtime.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-stack.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-dialog.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-float.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-menu.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-mobile-nav.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-top-nav.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-start.min.js"></script>
```

이 묶음에 든 아이콘: `bell`, `caret-down`, `caret-right`, `chart-bar`, `folder`, `gear`, `list`, `magnifying-glass`, `sign-out`, `user`, `users`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx @cherrie-labs/ui add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Cherrie: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `avatar.css`, `button.css`, `context-menu.css`, `dialog.css`, `drawer.css`, `icon.css`, `menu.css`, `mobile-nav.css`, `select.css`, `top-nav.css`, `zz-reduced-motion.css`. 전용 스크립트: `h-dialog.js`, `h-float.js`, `h-menu.js`, `h-mobile-nav.js`, `h-runtime.js`, `h-stack.js`, `h-start.js`, `h-top-nav.js`. 아이콘: `bell`, `caret-down`, `caret-right`, `chart-bar`, `folder`, `gear`, `list`, `magnifying-glass`, `sign-out`, `user`, `users`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [Cluster](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Cluster.md), [Container](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Container.md), [Divider](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Frame.md), [Grid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Grid.md), [Lines](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Lines.md), [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md), [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Section.md), [Stack](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stack.md), [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `@cherrie-labs/ui/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 공개 사이트나 사이드바 없는 앱의 맨 위에 쓴다.
- 막대 폭이 768px 미만이면 링크가 접히고 메뉴 단추(`cherrie-top-nav__toggle`)가 `MobileNav`의 전체 화면 메뉴를 연다.

### 쓰지 않을 때

- 사이드바가 있는 업무 앱은 `AppShell`이다.

## 마크업

```html
<header class="cherrie-top-nav" data-cherrie="top-nav">
  <div class="cherrie-top-nav__inner">
    <button class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle" data-cherrie-open="menu" aria-label="메뉴 열기">…</button>
    <a class="cherrie-top-nav__brand" href="/">서비스 이름</a>
    <nav class="cherrie-top-nav__links" aria-label="주요 메뉴">
      <a class="cherrie-top-nav__link" href="/" aria-current="page">홈</a>
      <div class="cherrie-menu-anchor">
        <button class="cherrie-top-nav__link" data-cherrie="menu" aria-controls="m1">제품 <i class="cherrie-icon" data-icon="caret-down"></i></button>
        <div class="cherrie-menu" id="m1" popover>…</div>
      </div>
    </nav>
    <div class="cherrie-top-nav__actions">…아이콘 단추·알림·아바타 메뉴…</div>
  </div>
</header>
```

- 서비스 이름은 글자만 쓴다. 로고는 제품이 넣는다.
- 현재 페이지 링크는 `aria-current="page"`다(구역 링크는 아래 `--center` 참고). 글자가 `text` 600으로 올라가고, `accent` 밑줄(2px)이 항목의 안쪽 여백까지 포함한 폭으로 붙는다. 「글」처럼 한 글자 메뉴도 밑줄이 38px(글자 + 좌우 12px) 이상이라 점처럼 짧아지지 않는다.
- 메뉴 단추(`__toggle`)는 앱 틀의 메뉴 단추와 같은 40px(`control-md`)다.
- 드롭다운은 `Menu`를 그대로 쓴다. 오른쪽 끝 메뉴는 `cherrie-menu--end`.
- `cherrie-top-nav--full`은 `content-max` 제한을 푼다.
- `cherrie-top-nav--center`는 상표 · 링크 · 동작을 세 칸(`1fr auto 1fr`)에 놓는다. 양 끝 칸의 폭이 같아 상표와 동작 묶음의 폭이 달라도 링크 줄이 막대 한가운데에 선다(1440px 막대에서 링크 줄 가운데 x = 720). 구역 링크가 몇 개뿐인 문서 사이트(상표 왼쪽 끝, 구역 링크 가운데, 아이콘 단추와 알약 주 단추 오른쪽 끝)에 쓴다. 세 칸이 한 줄에 들어가지 않는 화면 1023px 이하에서 링크가 접히고 메뉴 단추가 나온다. 접힌 모양은 767px 이하 기본 모양과 같다. 이 경계는 막대 상자가 아니라 화면 폭(`@media`)이다. 같이 쓰는 `cherrie-page-shell--fold-lg`의 탐색 칸도 화면 폭으로 접혀, 스크롤 막대가 15px을 차지하는 브라우저에서도 창 폭 1024~1038px에서 막대만 접히는 일이 없다.
- 구역 링크이면 지금 쪽이 구역의 첫 쪽일 때 `aria-current="page"`, 구역 안의 다른 쪽일 때 `aria-current="true"`다. 모양은 같다(`text` 600 + 밑줄).
- `cherrie-top-nav`가 있는 문서는 `html`에 `scroll-padding-top: var(--cherrie-bar)`가 걸려, 주소의 `#앵커`로 이동한 제목이 위에 붙은 막대 밑에 가리지 않는다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. 이름(`aria-label`)처럼 내용에 따라 달라지는 속성은 위 「마크업」과 같게 준다. 부위를 잇는 `id`·`aria-controls`·`aria-labelledby`와 상태 속성(`aria-selected`·`aria-expanded`·`aria-sort`)은 부품이 스스로 단다. 손으로 준 것이 있으면 그것을 쓰므로, 상태 속성을 직접 적으면 그 값에 묶인다. 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

서버 구성요소를 쓰는 프레임워크(Next.js App Router)에서는 이 코드를 첫 줄에 `"use client"`를 적은 파일에 둔다. 서버 구성요소 파일에서는 `TopNav.Root` 같은 점 표기가 `undefined`가 되어 빌드가 「Element type is invalid」로 실패한다. 서버 구성요소 파일에서 바로 쓰려면 부위를 이름 붙은 내보내기로 가져온다(`<TopNav.Root>` → `<TopNavRoot>`). 두 꼴의 예는 [헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md) 「서버 구성요소에서 쓰기」에 있다.

```jsx
import { TopNav } from "@cherrie-labs/ui/react";

<TopNav>
  <TopNav.Root>
    <TopNav.Inner>
      <TopNav.Brand>…</TopNav.Brand>
      <TopNav.Links>
        <TopNav.Link>…</TopNav.Link>
      </TopNav.Links>
      <TopNav.Actions>…</TopNav.Actions>
    </TopNav.Inner>
  </TopNav.Root>
  <TopNav.Scroller>…</TopNav.Scroller>
</TopNav>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<TopNav.Root>` | `header` | `cherrie-top-nav` | 없음 | 스크롤 상자가 창이 아니면 data-scroll-target 에 상자 id |
| `<TopNav.Scroller>` | `div` | 없음 | 없음 | data-scroll-target 이 가리키는 스크롤 상자 |
| `<TopNav.Inner>` | `div` | `cherrie-top-nav__inner` | 없음 |  |
| `<TopNav.Brand>` | `a` | `cherrie-top-nav__brand` | 없음 |  |
| `<TopNav.Links>` | `nav` | `cherrie-top-nav__links` | 없음 |  |
| `<TopNav.Link>` | `a` | `cherrie-top-nav__link` | 없음 | 메뉴를 여는 단추로 쓸 때는 Menu.Trigger 에 같은 클래스(cherrie-top-nav__link)를 단다 |
| `<TopNav.Actions>` | `div` | `cherrie-top-nav__actions` | 없음 |  |

공급자(`<TopNav>`)는 DOM을 그리지 않고 상태를 쥔다.

- 옵션: `target?: string`
- 명령형 API: `refresh()`. 공급자 `apiRef`로 받거나 공급자 안에서 `TopNav.useApi()`로 읽는다.
- 사건: 이 문서의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).
- 모양 없이 행동만 쓰려면 `TopNav.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 [헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md)에 있다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://cherrie-labs.github.io/cherrie-ui/components/TopNav/preview.html?example=<이름>`을 연다.

### 위 막대와 휴대폰 메뉴

767px 이하에서 링크 줄이 숨고 메뉴 단추가 휴대폰 메뉴를 연다. 아래로 스크롤하면 막대 아래에 그림자가 생긴다

```html
<header class="cherrie-top-nav" data-cherrie="top-nav">
  <div class="cherrie-top-nav__inner">
    <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle" data-cherrie-open="tn-menu" aria-label="메뉴 열기" aria-haspopup="dialog" aria-expanded="false"><i class="cherrie-icon" data-icon="list"></i></button>
    <a class="cherrie-top-nav__brand" href="#">서비스 이름</a>
    <nav class="cherrie-top-nav__links" aria-label="주요 메뉴">
      <a class="cherrie-top-nav__link" href="#" aria-current="page">홈</a>
      <div class="cherrie-menu-anchor">
        <button type="button" class="cherrie-top-nav__link" data-cherrie="menu" aria-controls="tn-m-prod">제품<i class="cherrie-icon" data-icon="caret-down"></i></button>
        <div class="cherrie-menu" id="tn-m-prod" popover>
          <a class="cherrie-menu__item" role="menuitem" href="#" data-value="reports"><i class="cherrie-icon" data-icon="chart-bar"></i><span class="cherrie-menu__text">보고서</span></a>
          <a class="cherrie-menu__item" role="menuitem" href="#" data-value="projects"><i class="cherrie-icon" data-icon="folder"></i><span class="cherrie-menu__text">프로젝트</span></a>
          <a class="cherrie-menu__item" role="menuitem" href="#" data-value="members"><i class="cherrie-icon" data-icon="users"></i><span class="cherrie-menu__text">멤버 관리</span></a>
        </div>
      </div>
      <a class="cherrie-top-nav__link" href="#">요금</a> <a class="cherrie-top-nav__link" href="#">문서</a> <a class="cherrie-top-nav__link" href="#">고객 지원</a>
    </nav>
    <div class="cherrie-top-nav__actions">
      <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="검색"><i class="cherrie-icon" data-icon="magnifying-glass"></i></button>
      <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="알림"><i class="cherrie-icon" data-icon="bell"></i></button>
      <div class="cherrie-menu-anchor">
        <button type="button" class="cherrie-top-nav__avatar" data-cherrie="menu" aria-controls="tn-m-user" aria-label="계정 메뉴"><span class="cherrie-avatar cherrie-avatar--sm" aria-hidden="true">김</span></button>
        <div class="cherrie-menu cherrie-menu--end" id="tn-m-user" popover>
          <div class="cherrie-menu__label" role="presentation">김하늘</div>
          <a class="cherrie-menu__item" role="menuitem" href="#" data-value="profile"><i class="cherrie-icon" data-icon="user"></i><span class="cherrie-menu__text">프로필</span></a> <a class="cherrie-menu__item" role="menuitem" href="#" data-value="settings"><i class="cherrie-icon" data-icon="gear"></i><span class="cherrie-menu__text">설정</span></a>
          <hr class="cherrie-menu__sep" role="separator">
          <button type="button" class="cherrie-menu__item" role="menuitem" data-value="logout"><i class="cherrie-icon" data-icon="sign-out"></i><span class="cherrie-menu__text">로그아웃</span></button>
        </div>
      </div>
    </div>
  </div>
</header>
<dialog class="cherrie-mobile-menu" id="tn-menu" data-cherrie="mobile-menu" aria-label="메뉴">
  <div class="cherrie-mobile-menu__panel">
    <div class="cherrie-mobile-menu__head">
      <p class="cherrie-mobile-menu__title">서비스 이름</p>
      <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button>
    </div>
    <nav class="cherrie-mobile-menu__body" aria-label="전체 메뉴">
      <ul class="cherrie-mobile-menu__list">
        <li><a class="cherrie-mobile-menu__link" href="#" aria-current="page">홈<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
        <li><a class="cherrie-mobile-menu__link" href="#">제품<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
        <li><a class="cherrie-mobile-menu__link" href="#">요금<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
        <li><a class="cherrie-mobile-menu__link" href="#">문서<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
        <li><a class="cherrie-mobile-menu__link" href="#">고객 지원<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
      </ul>
    </nav>
    <div class="cherrie-mobile-menu__foot">
      <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--lg">로그인</button>
      <button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--lg">시작하기</button>
    </div>
  </div>
</dialog>
```

## 소비자가 주는 것

- 링크, 동작 단추, 접힌 뒤에 열릴 `cherrie-mobile-menu`.

## 해야 할 것

- 메뉴 항목이 링크이면 `a`에 `role="menuitem"`을 단다.
- 전체 화면 메뉴는 막대 바깥(형제)에 둔다. 막대 안에 두면 막대 크기에 갇힌다.

```html
<div class="cherrie-menu" role="menu" aria-label="제품" style="inline-size: min(100%, 200px)">
  <a class="cherrie-menu__item" role="menuitem" href="#"><span class="cherrie-menu__text">결제</span></a>
  <a class="cherrie-menu__item" role="menuitem" href="#"><span class="cherrie-menu__text">정산</span></a>
</div>
```

## 하지 말 것

- 링크를 여섯 개 넘게 늘어놓지 않는다. 넘치면 드롭다운으로 묶는다.
- 현재 페이지 표시를 색만으로 하지 않는다.

```html
<header class="cherrie-top-nav" style="inline-size: min(100%, 420px)">
  <div class="cherrie-top-nav__inner">
    <a class="cherrie-top-nav__brand" href="#">서비스 이름</a>
    <nav class="cherrie-top-nav__links" aria-label="주요 메뉴">
      <a class="cherrie-top-nav__link" href="#" aria-current="page">홈</a>
      <a class="cherrie-top-nav__link" href="#">제품</a>
      <a class="cherrie-top-nav__link" href="#">요금</a>
      <a class="cherrie-top-nav__link" href="#">문서</a>
      <a class="cherrie-top-nav__link" href="#">고객 사례</a>
      <a class="cherrie-top-nav__link" href="#">블로그</a>
      <a class="cherrie-top-nav__link" href="#">채용</a>
      <a class="cherrie-top-nav__link" href="#">고객 지원</a>
    </nav>
  </div>
</header>
```

## 좁은 폭

- 기준은 `cherrie-top-nav` 상자의 폭이다(`@container cherrie-top-nav`). `--center`의 1023px 경계만 화면 폭이다(위 참고). 767px 이하(390px 휴대폰 포함)에서 링크 줄이 숨고, 메뉴 단추(`__toggle`, 40px)가 이름 앞에 나온다. 좌우 여백은 쪽 여백 역할의 좁은 값(`--cherrie-page-gutter-narrow`, 16px)이 되고 항목 사이 간격은 12px이 된다. 넓을 때 좌우 여백은 `Container`와 같은 식, `max(--cherrie-page-gutter, (100% − content-max) ÷ 2)`다. `regular`에서 쪽 여백은 32px이고, 1264px보다 넓은 화면에서 안쪽 폭은 1200px다. `cherrie-top-nav--full`은 최대 폭 없이 쪽 여백만 둔다.
- 767px 이하에서 메뉴 단추와 `__actions`의 마지막 아이콘 도구 단추(`cherrie-btn--ghost`)는 누를 영역만큼 바깥으로 나간다. 나가는 폭은 (아이콘 16px − 단추 폭) ÷ 2다. 마지막 글자 단추(`cherrie-btn--text`)는 좌우 여백이 없어 그대로 글자가 여백선에 닿는다. 주 단추처럼 바탕이 있는 단추는 여백선 안에 그대로 둔다. 그래서 아이콘·글자 모양이 쪽 여백선(16px)에 닿고 막대가 한쪽으로 기울어 보이지 않는다. 아이콘만 보이는 링크(장바구니 등)는 `cherrie-btn--ghost`다. 개수 배지는 단추 폭을 늘리지 않게 절대 위치로 겹친다.
- `__actions` 안에서 글자 단추와 옆 단추 사이는 16px(간격 4 + 12)다. 글자 단추는 좌우 여백이 없어 간격 4만으로는 글자끼리 붙는다.
- 막대 바탕은 페이지와 같은 `bg`다. 어두운 테마에서도 막대만 밝은 띠가 되지 않고, 구역은 아래 1px `border`로만 나뉜다.
- 메뉴 단추는 `MobileNav`의 전체 화면 메뉴를 연다. 현재 쪽 표시는 그 메뉴 안에서 `accent-soft` 바탕 + `accent-text`로 바뀐다.
- 링크의 hover 바탕은 마우스가 있는 화면(`@media (hover: hover)`)에서만 칠한다. 손가락 화면에서는 누르는 동안의 `surface-pressed`만 보인다.

## 접근성

이 부품 CSS가 읽는 색 토큰끼리의 쌍 7개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `key` / `bg`(밝음 3.73:1 · 어두움 5.2:1, 기준 3:1)이다.

## 행동

- `data-cherrie="top-nav"`가 스크롤 상자(`data-scroll-target="id"`, 없으면 가장 가까운 스크롤 상자, 없으면 창)를 보고 `data-scrolled`를 건다. 그림자는 이 속성에 따라 `duration-fast`로 나타난다.

## 움직임

그림자의 투명도만 움직인다(`duration-fast`, `ease-smooth-out`). 링크 hover는 `duration-quick`.

## 관련

- 관련 부품(README 글에 나온 차례): [MobileNav](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/MobileNav.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [Menu](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Menu.md), [Container](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Container.md)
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
8. 「하지 말 것」 목록을 한 줄씩 결과와 대조한다.

브라우저나 웹을 쓸 수 없어 위 번호 가운데 돌리지 못한 것이 있으면, 그 대신 글로 대조한다. 쓴 `cherrie-` 클래스가 모두 이 문서나 관련 짝 문서에 나오는지, `style`과 `<style>`의 색·간격이 모두 `var(--…)`인지, 글자 없는 단추에 `aria-label`이 있는지 본다. 돌리지 못한 확인은 결과 보고에 적는다.
