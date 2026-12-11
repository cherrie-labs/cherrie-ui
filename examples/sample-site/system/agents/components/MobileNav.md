# MobileNav

Cherrie 컴포넌트(분류: 탐색). 휴대폰 아래 탭 막대와, 위쪽 막대의 메뉴 단추로 여는 전체 화면 메뉴다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/component.html?name=MobileNav>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/components/MobileNav/README.md>, <https://cherrie-labs.github.io/cherrie-ui/components/MobileNav/preview.html>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx @cherrie-labs/ui add MobileNav
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx @cherrie-labs/ui docs <부품>`으로도 읽는다.

React 앱은 `npm i @cherrie-labs/ui` 뒤 진입 파일에서 `import "@cherrie-labs/ui/css";`로 CSS를 한 번 불러오고 `@cherrie-labs/ui/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 13개(토큰 포함)와 스크립트 9개 · 아이콘 8개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 13.0KB · JS 약 31.3KB다(전체 압축판은 CSS 42.4KB · JS 168.6KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/cherrie-labs/cherrie-ui/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/tokens.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/00-base.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/button.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/cluster.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/dialog.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/drawer.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/heading.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/icon.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/sidebar.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/stack.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/text.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/00-core.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/bell.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/caret-right.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/chat-circle.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/house.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/list.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/magnifying-glass.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/user.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/x.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-runtime.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-stack.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-dialog.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-channel.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-mobile-nav.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-sidebar.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-start.min.js"></script>
```

이 묶음에 든 아이콘: `bell`, `caret-right`, `chat-circle`, `house`, `list`, `magnifying-glass`, `user`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx @cherrie-labs/ui add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Cherrie: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `button.css`, `cluster.css`, `dialog.css`, `drawer.css`, `heading.css`, `icon.css`, `mobile-nav.css`, `sidebar.css`, `stack.css`, `text.css`, `zz-reduced-motion.css`. 전용 스크립트: `h-channel.js`, `h-dialog.js`, `h-mobile-nav.js`, `h-runtime.js`, `h-sidebar.js`, `h-stack.js`, `h-start.js`. 아이콘: `bell`, `caret-right`, `chat-circle`, `house`, `list`, `magnifying-glass`, `user`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [Cluster](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Cluster.md), [Container](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Container.md), [Divider](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Frame.md), [Grid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Grid.md), [Lines](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Lines.md), [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md), [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Section.md), [Stack](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stack.md), [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `@cherrie-labs/ui/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

<!-- 쓰지 않을 때: 없음 -->

- 주요 화면이 넷~다섯일 때 아래 탭 막대(`cherrie-mobile-nav`)를 쓴다. 여섯이 넘으면 전체 화면 메뉴로 보낸다.
- `TopNav`나 상단 막대의 메뉴 단추가 열 패널은 전체 화면 메뉴(`cherrie-mobile-menu`)다.

## 마크업

```html
<nav class="cherrie-mobile-nav cherrie-mobile-nav--fixed" data-cherrie="mobile-nav" data-select aria-label="하단 메뉴">
  <a class="cherrie-mobile-nav__item" href="/" aria-current="page">
    <span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="house"></i></span>
    <span class="cherrie-mobile-nav__label">홈</span>
  </a>
  …
</nav>

<dialog class="cherrie-mobile-menu" id="menu" data-cherrie="mobile-menu" aria-label="메뉴">
  <div class="cherrie-mobile-menu__panel">
    <div class="cherrie-mobile-menu__head"><p class="cherrie-mobile-menu__title">메뉴</p><button data-cherrie-close aria-label="메뉴 닫기">…</button></div>
    <nav class="cherrie-mobile-menu__body">
      <ul class="cherrie-mobile-menu__list"><li><a class="cherrie-mobile-menu__link" href="/">홈</a></li></ul>
    </nav>
    <div class="cherrie-mobile-menu__foot">…</div>
  </div>
</dialog>
```

- 탭 항목의 아이콘은 선 아이콘 한 벌이다. 선택(`aria-current="page"`)이면 같은 아이콘의 색만 `key`(체리)가 되고 글자는 `accent-text` 600이다. 고른 탭만 채운 아이콘으로 바꾸지 않는다 — 채운 아이콘이 더 넓고 무거워 고른 탭만 다른 모양이 된다. 예전 마크업처럼 아이콘을 두 벌 넣으면 두 번째(채운) 아이콘은 그리지 않는다.
- 막대 아래는 `env(safe-area-inset-bottom)`만큼 비운다. `--fixed`는 화면 아래에 붙인다.
- 전체 화면 메뉴는 앱 틀(`AppShell`)의 사이드바 서랍과 한 모양이다. 표면은 두 테마 모두 `surface-raised`, 링크 글자는 15px/24px(높이 `control-lg`), 현재 쪽(`aria-current="page"`)은 `accent-soft` 바탕 + `accent-text` 600에 1px `border` 고리다. 어두운 테마의 `accent-soft`는 메뉴 면(`surface-raised`)과 같은 단계라 바탕만으로는 현재 쪽이 보이지 않는다.
- 쪽이 많아 묶음과 접히는 하위 목록이 필요하면 본문 안에 `nav.cherrie-sidebar`(`data-cherrie="sidebar"`)를 그대로 둔다. 바탕·선·240px 폭이 빠지고, 항목은 15/24 글자에 높이 `control-lg`, 하위 링크는 `control-md`(손가락 화면 44px)가 된다. 앱 틀 서랍 안 사이드바와 같은 모양이다.
- 본문(`__body`)의 좌우 여백 16px이 시작선 하나다. 묶음 제목과 입력 칸은 이 선에서 시작하고, 눌리는 행(`__list`, 본문 바로 안의 `cherrie-tree`·`cherrie-sidebar__list`)은 안쪽 여백 8px만큼 음수 여백으로 밖으로 나가 글자가 같은 16px 선에 선다.
- 바닥(`__foot`)은 위 선, 16px 여백, 단추가 폭을 나눠 가지는 구성이다. 앱 틀 서랍에 바닥을 둘 때도 `cherrie-drawer__foot`(480px 미만에서 같은 구성)을 쓴다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. 이름(`aria-label`)처럼 내용에 따라 달라지는 속성은 위 「마크업」과 같게 준다. 부위를 잇는 `id`·`aria-controls`·`aria-labelledby`와 상태 속성(`aria-selected`·`aria-expanded`·`aria-sort`)은 부품이 스스로 단다. 손으로 준 것이 있으면 그것을 쓰므로, 상태 속성을 직접 적으면 그 값에 묶인다. 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

서버 구성요소를 쓰는 프레임워크(Next.js App Router)에서는 이 코드를 첫 줄에 `"use client"`를 적은 파일에 둔다. 서버 구성요소 파일에서는 `MobileNav.Root` 같은 점 표기가 `undefined`가 되어 빌드가 「Element type is invalid」로 실패한다. 서버 구성요소 파일에서 바로 쓰려면 부품별 경로 `@cherrie-labs/ui/react/mobile-nav`에서 부위를 이름 붙은 내보내기로 가져온다(`<MobileNav.Root>` → `<MobileNavRoot>`). 두 꼴의 예는 [헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md) 「서버 구성요소에서 쓰기」에 있다.

### MobileNav

```jsx
import { MobileNav } from "@cherrie-labs/ui/react";

<MobileNav>
  <MobileNav.Root>
    <MobileNav.Item>
      <MobileNav.Icon>…</MobileNav.Icon>
      <MobileNav.Label>…</MobileNav.Label>
    </MobileNav.Item>
    <MobileNav.Trigger>…</MobileNav.Trigger>
    <MobileNav.Sub>
      <li>…</li>
    </MobileNav.Sub>
  </MobileNav.Root>
</MobileNav>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<MobileNav.Root>` | `nav` | `cherrie-mobile-nav` | 없음 | data-select 를 주면(시연용) 누른 탭이 지금 쪽이 된다 |
| `<MobileNav.Item>` | `a` | `cherrie-mobile-nav__item` | 없음 |  |
| `<MobileNav.Icon>` | `span` | `cherrie-mobile-nav__icon` | 없음 |  |
| `<MobileNav.Label>` | `span` | `cherrie-mobile-nav__label` | 없음 |  |
| `<MobileNav.Trigger>` | `button` | 없음 | 없음 | 하위 목록 단추(아래 탭 막대에는 보통 없다) |
| `<MobileNav.Sub>` | `ul` | 없음 | 없음 |  |

공급자(`<MobileNav>`)는 DOM을 그리지 않고 상태를 쥔다.

- 옵션: `select?: boolean` · `sync?: string`
- 명령형 API: `toggle()` · `select()`. 공급자 `apiRef`로 받거나 공급자 안에서 `MobileNav.useApi()`로 읽는다.
- 사건: 이 문서의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).
- 모양 없이 행동만 쓰려면 `MobileNav.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 [헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md)에 있다.

### MobileMenu

```jsx
import { MobileMenu } from "@cherrie-labs/ui/react";

<MobileMenu>
  <MobileMenu.Trigger>…</MobileMenu.Trigger>
  <MobileMenu.Overlay>
    <MobileMenu.Content>
      <MobileMenu.Header>
        <MobileMenu.Title>…</MobileMenu.Title>
        <MobileMenu.CloseIcon />
      </MobileMenu.Header>
      <MobileMenu.Body>
        <MobileMenu.GroupLabel>…</MobileMenu.GroupLabel>
        <MobileMenu.List>
          <MobileMenu.Link>…</MobileMenu.Link>
        </MobileMenu.List>
      </MobileMenu.Body>
      <MobileMenu.Footer>
        <MobileMenu.Cancel>…</MobileMenu.Cancel>
      </MobileMenu.Footer>
    </MobileMenu.Content>
  </MobileMenu.Overlay>
  <MobileMenu.Close>…</MobileMenu.Close>
</MobileMenu>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<MobileMenu.Trigger>` | `button` | 없음 | 없음 | 여는 단추. 모양은 Button 을 작성자가 고른다 |
| `<MobileMenu.Overlay>` | `dialog` | `cherrie-mobile-menu` | 없음 |  |
| `<MobileMenu.Content>` | `div` | `cherrie-mobile-menu__panel` | 없음 |  |
| `<MobileMenu.Header>` | `div` | `cherrie-mobile-menu__head` | 없음 |  |
| `<MobileMenu.Title>` | `p` | `cherrie-mobile-menu__title` | 없음 |  |
| `<MobileMenu.CloseIcon>` | `button` | `cherrie-btn cherrie-btn--ghost cherrie-btn--icon` | 없음 |  |
| `<MobileMenu.Body>` | `div` | `cherrie-mobile-menu__body` | 없음 |  |
| `<MobileMenu.GroupLabel>` | `p` | `cherrie-mobile-menu__group-title` | 없음 |  |
| `<MobileMenu.List>` | `ul` | `cherrie-mobile-menu__list` | 없음 |  |
| `<MobileMenu.Link>` | `a` | `cherrie-mobile-menu__link` | 없음 | 누르면 메뉴가 닫힌다. 첫 초점이 간다 |
| `<MobileMenu.Footer>` | `div` | `cherrie-mobile-menu__foot` | 없음 |  |
| `<MobileMenu.Cancel>` | `button` | 없음 | 없음 |  |
| `<MobileMenu.Close>` | `button` | 없음 | 없음 | 닫는 단추. 모양은 Button 을 작성자가 고른다 |

공급자(`<MobileMenu>`)는 DOM을 그리지 않고 상태를 쥔다.

- 제어 값: `open` · `defaultOpen` · `onOpenChange`. 값 prop(`open`)을 주면 제어 모드이고, 사용자가 조작하면 요청만 온다(`onOpenChange`).
- 옵션: `alert?: boolean` · `variant?: "dialog" | "drawer"` · `sheet?: boolean`
- 명령형 API: `open()` · `close()`. 공급자 `apiRef`로 받거나 공급자 안에서 `MobileMenu.useApi()`로 읽는다.
- 사건: 이 문서의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).
- 모양 없이 행동만 쓰려면 `MobileMenu.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 [헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md)에 있다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://cherrie-labs.github.io/cherrie-ui/components/MobileNav/preview.html?example=<이름>`을 연다.

### 하단 탭과 전체 메뉴

아래 탭을 누르면 선택이 바뀌고(아이콘 색과 글자 굵기), 오른쪽 위 단추는 전체 화면 메뉴를 연다

```html
<div class="cherrie-cluster cherrie-cluster--8 cherrie-cluster--between cherrie-cluster--nowrap">
  <h1 class="cherrie-heading cherrie-heading--3" id="mn-title">홈</h1>
  <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-cherrie-open="mn-menu" aria-label="메뉴 열기" aria-haspopup="dialog" aria-expanded="false"><i class="cherrie-icon" data-icon="list"></i></button>
</div>
<main class="cherrie-stack cherrie-stack--8">
  <h2 class="cherrie-heading cherrie-heading--2" id="mn-head">오늘 할 일</h2>
  <p class="cherrie-text cherrie-text--muted" id="mn-text">아래 탭에서 화면을 고릅니다. 선택한 탭은 같은 선 아이콘의 색이 바뀌고 글자가 굵어집니다.</p>
</main>
<nav class="cherrie-mobile-nav" data-cherrie="mobile-nav" data-select aria-label="하단 메뉴">
  <a class="cherrie-mobile-nav__item" href="#" aria-current="page"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="house"></i></span><span class="cherrie-mobile-nav__label">홈</span></a>
  <a class="cherrie-mobile-nav__item" href="#"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="magnifying-glass"></i></span><span class="cherrie-mobile-nav__label">검색</span></a>
  <a class="cherrie-mobile-nav__item" href="#"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="chat-circle"></i></span><span class="cherrie-mobile-nav__label">메시지</span></a>
  <a class="cherrie-mobile-nav__item" href="#"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="bell"></i></span><span class="cherrie-mobile-nav__label">알림</span></a>
  <a class="cherrie-mobile-nav__item" href="#"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="user"></i></span><span class="cherrie-mobile-nav__label">내 정보</span></a>
</nav>
<dialog class="cherrie-mobile-menu" id="mn-menu" data-cherrie="mobile-menu" aria-label="전체 메뉴">
  <div class="cherrie-mobile-menu__panel">
    <div class="cherrie-mobile-menu__head">
      <p class="cherrie-mobile-menu__title">메뉴</p>
      <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button>
    </div>
    <nav class="cherrie-mobile-menu__body" aria-label="전체 메뉴">
      <div>
        <p class="cherrie-mobile-menu__group-title">서비스</p>
        <ul class="cherrie-mobile-menu__list">
          <li><a class="cherrie-mobile-menu__link" href="#" aria-current="page">홈<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
          <li><a class="cherrie-mobile-menu__link" href="#">예약 내역<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
          <li><a class="cherrie-mobile-menu__link" href="#">결제 수단<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
        </ul>
      </div>
      <div>
        <p class="cherrie-mobile-menu__group-title">도움</p>
        <ul class="cherrie-mobile-menu__list">
          <li><a class="cherrie-mobile-menu__link" href="#">자주 묻는 질문<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
          <li><a class="cherrie-mobile-menu__link" href="#">문의하기<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
        </ul>
      </div>
    </nav>
    <div class="cherrie-mobile-menu__foot">
      <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--lg" data-cherrie-close>로그아웃</button>
    </div>
  </div>
</dialog>
```

### 쪽이 많은 메뉴

본문 안에 cherrie-sidebar 나무(묶음 머리 · 접히는 하위 목록 · 지금 쪽)를 그대로 둔다. 메뉴를 연 상태 그대로 보인다

```html
<div class="cherrie-mobile-menu__panel" role="group" aria-label="전체 메뉴(열린 상태)">
  <div class="cherrie-mobile-menu__head">
    <p class="cherrie-mobile-menu__title">도움말</p>
    <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button>
  </div>
  <div class="cherrie-mobile-menu__body">
    <nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="도움말 메뉴">
      <div class="cherrie-sidebar__group">
        <p class="cherrie-sidebar__group-title">시작</p>
        <ul class="cherrie-sidebar__list">
          <li><a class="cherrie-sidebar__item" href="#"><span class="cherrie-sidebar__label">처음 쓰는 분께</span></a></li>
          <li><a class="cherrie-sidebar__item" href="#"><span class="cherrie-sidebar__label">요금 안내</span></a></li>
        </ul>
      </div>
      <div class="cherrie-sidebar__group">
        <p class="cherrie-sidebar__group-title">기능</p>
        <ul class="cherrie-sidebar__list">
          <li>
            <button type="button" class="cherrie-sidebar__item" aria-expanded="true" aria-controls="mn-sub-book"><span class="cherrie-sidebar__label">예약</span><span class="cherrie-sidebar__count">3</span><span class="cherrie-sidebar__chevron" aria-hidden="true"><i class="cherrie-icon" data-icon="caret-right"></i></span></button>
            <ul class="cherrie-sidebar__sub" id="mn-sub-book">
              <li><a class="cherrie-sidebar__sublink" href="#">예약 만들기</a></li>
              <li><a class="cherrie-sidebar__sublink" href="#" aria-current="page">예약 바꾸기</a></li>
              <li><a class="cherrie-sidebar__sublink" href="#">예약 취소</a></li>
            </ul>
          </li>
          <li>
            <button type="button" class="cherrie-sidebar__item" aria-expanded="false" aria-controls="mn-sub-pay"><span class="cherrie-sidebar__label">결제</span><span class="cherrie-sidebar__count">2</span><span class="cherrie-sidebar__chevron" aria-hidden="true"><i class="cherrie-icon" data-icon="caret-right"></i></span></button>
            <ul class="cherrie-sidebar__sub" id="mn-sub-pay" hidden>
              <li><a class="cherrie-sidebar__sublink" href="#">결제 수단</a></li>
              <li><a class="cherrie-sidebar__sublink" href="#">영수증</a></li>
            </ul>
          </li>
        </ul>
      </div>
    </nav>
  </div>
</div>
```

## 소비자가 주는 것

- 탭 항목(아이콘·글자), 메뉴 링크, 하단 동작 단추.

## 해야 할 것

- 탭 글자는 짧게(두~네 글자) 쓴다. 아이콘만 두지 않는다.
- 본문 아래가 탭 막대에 가리지 않게 `--fixed`를 쓸 때는 본문에 막대 높이만큼 여백을 둔다.

```html
<nav class="cherrie-mobile-nav" aria-label="하단 메뉴" style="inline-size: min(100%, 320px)">
  <a class="cherrie-mobile-nav__item" href="#" aria-current="page"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="house"></i></span><span class="cherrie-mobile-nav__label">홈</span></a>
  <a class="cherrie-mobile-nav__item" href="#"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="magnifying-glass"></i></span><span class="cherrie-mobile-nav__label">검색</span></a>
  <a class="cherrie-mobile-nav__item" href="#"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="heart"></i></span><span class="cherrie-mobile-nav__label">찜</span></a>
  <a class="cherrie-mobile-nav__item" href="#"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="user"></i></span><span class="cherrie-mobile-nav__label">내 정보</span></a>
</nav>
```

## 하지 말 것

- 탭이 여섯 개를 넘지 않게 한다.
- 선택 표시를 색만으로 하지 않는다(글자가 600으로 굵어지고 `aria-current`가 같이 간다).

```html
<nav class="cherrie-mobile-nav" aria-label="하단 메뉴" style="inline-size: min(100%, 320px)">
  <a class="cherrie-mobile-nav__item" href="#" aria-current="page"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="house"></i></span><span class="cherrie-mobile-nav__label">홈</span></a>
  <a class="cherrie-mobile-nav__item" href="#"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="magnifying-glass"></i></span><span class="cherrie-mobile-nav__label">검색</span></a>
  <a class="cherrie-mobile-nav__item" href="#"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="heart"></i></span><span class="cherrie-mobile-nav__label">찜</span></a>
  <a class="cherrie-mobile-nav__item" href="#"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="bell"></i></span><span class="cherrie-mobile-nav__label">알림</span></a>
  <a class="cherrie-mobile-nav__item" href="#"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="chat-circle"></i></span><span class="cherrie-mobile-nav__label">채팅</span></a>
  <a class="cherrie-mobile-nav__item" href="#"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="receipt"></i></span><span class="cherrie-mobile-nav__label">주문</span></a>
  <a class="cherrie-mobile-nav__item" href="#"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="user"></i></span><span class="cherrie-mobile-nav__label">내 정보</span></a>
</nav>
```

## 좁은 폭

- 이 부품은 휴대폰 폭(390px 기준)용이다. 넓은 화면에서 탭 막대를 숨기는 일은 제품이 한다. 보통 768px 이상에서 `TopNav`나 `AppShell` 사이드로 바꾼다.
- 탭은 폭을 똑같이 나눈다. 다섯 개면 390px에서 한 탭이 78px이고, 길면 글자가 말줄임(…)이 된다.
- 탭을 누르는 동안 바탕이 `surface-pressed`가 되고 아이콘이 `scale-medium`(0.97배)로 줄었다 돌아온다. 탭 막대에는 hover 바탕이 없다. 전체 화면 메뉴 링크의 hover는 마우스가 있는 화면(`@media (hover: hover)`)에서만 칠한다.
- `--fixed` 탭 막대와 `ActionBar`가 한 화면에 있으면 `ActionBar`가 탭 막대 위(56px + 1px 선 + 안전 영역)에 선다.

## 접근성

| 키 | 동작 |
| --- | --- |
| Esc | 링크를 누르거나 Esc를 누르면 닫힌다. |

이 부품 CSS가 읽는 색 토큰끼리의 쌍 19개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `key` / `accent-soft`(밝음 3.32:1 · 어두움 3.78:1, 기준 3:1)이다.

## 행동

- 탭 막대: `data-select`가 있으면 누른 탭이 선택되고 `cherrie-mobile-nav:select`(`detail.item`)가 뜬다. 명령형: `Cherrie.get(탭 막대).select(순번)`. 순번은 0부터이고 막대 안의 `a[href]`를 문서 순서로 센다. 그 탭에 `aria-current="page"`를 달고 나머지에서 지운 뒤 `cherrie-mobile-nav:select`를 낸다. `data-select`가 없어도 된다. 범위 밖 순번은 아무 일도 하지 않는다. 탭 막대는 Sidebar와 같은 명세라 `toggle(목록 id, open)`도 있지만, 탭 막대에는 하위 목록이 없어 쓸 일이 없다.
- 전체 화면 메뉴: 여는 단추 `data-cherrie-open="id"`, 닫는 단추 `data-cherrie-close`. 링크를 누르거나 Esc를 누르면 닫힌다. 메뉴는 `<dialog>`이고 `showModal()`로 열려, 뒤 문서는 브라우저가 비활성으로 두고 닫히면 포커스가 단추로 돌아온다. 이름은 `<dialog>`의 `aria-label`이다. `Cherrie.get(id).open()` · `close()`.

## 움직임

전체 화면 메뉴는 옆에서 들어온다. 열림 `duration-slow`, 닫힘 `duration-medium`, `blur-small`, `ease-smooth-out`. 탭 아이콘 색 바뀜은 `duration-quick`.

## 관련

- 관련 부품(README 글에 나온 차례): [TopNav](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/TopNav.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [ActionBar](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ActionBar.md)
- 기초 규칙(이 부품이 읽는 토큰의 쪽): [간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md), [레이아웃](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/layout.md), [글자](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/type.md), [모서리](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/radius.md), [색](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/color.md), [움직임](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/motion.md), [접근성](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/accessibility.md)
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
