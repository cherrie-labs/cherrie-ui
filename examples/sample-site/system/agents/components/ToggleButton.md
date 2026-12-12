# ToggleButton

Cherrie 컴포넌트(분류: 동작). 켜고 끄는 단추. 굵게·즐겨찾기처럼 눌러 두면 그 상태가 남는 동작에 쓴다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/component.html?name=ToggleButton>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/components/ToggleButton/README.md>, <https://cherrie-labs.github.io/cherrie-ui/components/ToggleButton/preview.html>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx @cherrie-labs/ui add ToggleButton
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx @cherrie-labs/ui docs <부품>`으로도 읽는다.

React 앱은 `npm i @cherrie-labs/ui` 뒤 진입 파일에서 `import "@cherrie-labs/ui/css";`로 CSS를 한 번 불러오고 `@cherrie-labs/ui/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 6개(토큰 포함)와 스크립트 5개 · 아이콘 6개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 7.8KB · JS 약 27.0KB다(전체 압축판은 CSS 42.4KB · JS 163.9KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/cherrie-labs/cherrie-ui/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/tokens.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/00-base.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/button.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/icon.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/toggle-button.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/00-core.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/bell.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/heart.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/star.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/text-b.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/text-italic.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/text-underline.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-runtime.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-toggle-button.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-start.min.js"></script>
```

이 묶음에 든 아이콘: `bell`, `heart`, `star`, `text-b`, `text-italic`, `text-underline`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx @cherrie-labs/ui add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Cherrie: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `button.css`, `icon.css`, `toggle-button.css`, `zz-reduced-motion.css`. 전용 스크립트: `h-runtime.js`, `h-start.js`, `h-toggle-button.js`. 아이콘: `bell`, `heart`, `star`, `text-b`, `text-italic`, `text-underline`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [Cluster](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Cluster.md), [Container](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Container.md), [Divider](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Frame.md), [Grid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Grid.md), [Lines](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Lines.md), [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md), [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Section.md), [Stack](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stack.md), [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `@cherrie-labs/ui/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 눌러 두면 켜진 채로 남는 동작: 굵게, 알림 받기, 즐겨찾기, 초안만 보기.

### 쓰지 않을 때

- 누를 때마다 무슨 일이 한 번 일어나는 동작은 `Button`이다. 켜짐이 화면에 남지 않는다.
- 설정을 켜고 끄고 저장은 따로 하는 폼이면 `Switch`가 맞다. ToggleButton은 도구 막대나 필터처럼 바로 보이는 자리에 둔다.
- 여럿을 묶어 하나만 켜야 하면 `ToggleGroup`, 값을 고르는 칸이면 `SegmentedControl`이다.

## 마크업

```html
<button type="button" class="cherrie-toggle-button" data-cherrie="toggle-button" aria-pressed="false">
  <i class="cherrie-icon" data-icon="star"></i>즐겨찾기
</button>

<button type="button" class="cherrie-toggle-button cherrie-toggle-button--icon" data-cherrie="toggle-button" aria-pressed="false" aria-label="굵게">
  <i class="cherrie-icon" data-icon="text-b"></i>
</button>
```

- 변형: 기본(투명) · `cherrie-toggle-button--outline`(`control-border` 테두리). 크기: 기본(밀도 역할 `control-h`. `compact` 32 · `regular`·`spacious` 40) · `cherrie-toggle-button--sm`(`control-sm`). 글자 없는 정사각은 `cherrie-toggle-button--icon`.
- 켜짐은 `accent-soft` 바탕에 `accent-text` 글자다.
- 줄 맨 앞의 기본(투명) 토글에는 `cherrie-flush-start`를 단다. 아이콘·글자 앞의 안쪽 여백과 투명한 1px 테두리만큼 음수 여백을 줘, 꺼져 있을 때 보이는 시작이 위 글과 같은 선에 선다(`Button`의 같은 규칙). 켜져서 바탕이 생겨도 여백은 그대로라 누를 때 줄이 움직이지 않는다. 테두리 변형(`--outline`)은 테두리가 곧 시작이라 0이다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. 이름(`aria-label`)처럼 내용에 따라 달라지는 속성은 위 「마크업」과 같게 준다. 부위를 잇는 `id`·`aria-controls`·`aria-labelledby`와 상태 속성(`aria-selected`·`aria-expanded`·`aria-sort`)은 부품이 스스로 단다. 손으로 준 것이 있으면 그것을 쓰므로, 상태 속성을 직접 적으면 그 값에 묶인다. 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

서버 구성요소를 쓰는 프레임워크(Next.js App Router)에서는 이 코드를 첫 줄에 `"use client"`를 적은 파일에 둔다. 서버 구성요소 파일에서는 `ToggleButton.Root` 같은 점 표기가 `undefined`가 되어 빌드가 「Element type is invalid」로 실패한다. 서버 구성요소 파일에서 바로 쓰려면 부품별 경로 `@cherrie-labs/ui/react/toggle-button`에서 부위를 이름 붙은 내보내기로 가져온다(`<ToggleButton.Root>` → `<ToggleButtonRoot>`). 두 꼴의 예는 [헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md) 「서버 구성요소에서 쓰기」에 있다.

```jsx
import { ToggleButton } from "@cherrie-labs/ui/react";

<ToggleButton>
  <ToggleButton.Root>…</ToggleButton.Root>
</ToggleButton>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<ToggleButton.Root>` | `button` | `cherrie-toggle-button` | `variant?: "outline"` · `size?: "sm"` · `iconOnly?: boolean` |  |

공급자(`<ToggleButton>`)는 DOM을 그리지 않고 상태를 쥔다.

- 제어 값: `pressed` · `defaultPressed` · `onPressedChange`. 값 prop(`pressed`)을 주면 제어 모드이고, 사용자가 조작하면 요청만 온다(`onPressedChange`).
- 옵션: `radio?: boolean` · `disabled?: boolean` · `managed?: boolean`
- 명령형 API: `set()` · `toggle()` · `isOn()`. 공급자 `apiRef`로 받거나 공급자 안에서 `ToggleButton.useApi()`로 읽는다.
- 사건: 이 문서의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).
- 모양 없이 행동만 쓰려면 `ToggleButton.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 [헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md)에 있다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://cherrie-labs.github.io/cherrie-ui/components/ToggleButton/preview.html?example=<이름>`을 연다.

### 상태

꺼짐 · 켜짐 · 꺼진 단추 · 켜진 채 꺼진 단추 (켜지면 아이콘이 굵게 채워진다)

```html
<div class="cherrie-cluster cherrie-cluster--12">
  <button type="button" class="cherrie-toggle-button cherrie-flush-start" data-cherrie="toggle-button" aria-pressed="false"><i class="cherrie-icon" data-icon="star"></i>즐겨찾기</button>
  <button type="button" class="cherrie-toggle-button" data-cherrie="toggle-button" aria-pressed="true"><i class="cherrie-icon" data-icon="star"></i>즐겨찾기</button>
  <button type="button" class="cherrie-toggle-button" data-cherrie="toggle-button" aria-pressed="false" disabled><i class="cherrie-icon" data-icon="star"></i>즐겨찾기</button>
  <button type="button" class="cherrie-toggle-button" data-cherrie="toggle-button" aria-pressed="true" disabled><i class="cherrie-icon" data-icon="star"></i>즐겨찾기</button>
</div>
```

### 테두리 변형 · 크기

작게 · 보통

```html
<div class="cherrie-cluster cherrie-cluster--12">
  <button type="button" class="cherrie-toggle-button cherrie-toggle-button--outline" data-cherrie="toggle-button" aria-pressed="false"><i class="cherrie-icon" data-icon="bell"></i>알림 받기</button>
  <button type="button" class="cherrie-toggle-button cherrie-toggle-button--outline" data-cherrie="toggle-button" aria-pressed="true"><i class="cherrie-icon" data-icon="bell"></i>알림 받기</button>
</div>
<div class="cherrie-cluster cherrie-cluster--12">
  <button type="button" class="cherrie-toggle-button cherrie-toggle-button--sm cherrie-flush-start" data-cherrie="toggle-button" aria-pressed="false">초안만 보기</button>
  <button type="button" class="cherrie-toggle-button" data-cherrie="toggle-button" aria-pressed="false">초안만 보기</button>
</div>
```

### 글자 모양

아이콘만, 이름은 aria-label

```html
<div class="cherrie-cluster cherrie-cluster--12">
  <button type="button" class="cherrie-toggle-button cherrie-toggle-button--icon cherrie-flush-start" data-cherrie="toggle-button" aria-pressed="false" aria-label="굵게"><i class="cherrie-icon" data-icon="text-b"></i></button>
  <button type="button" class="cherrie-toggle-button cherrie-toggle-button--icon" data-cherrie="toggle-button" aria-pressed="true" aria-label="기울임"><i class="cherrie-icon" data-icon="text-italic"></i></button>
  <button type="button" class="cherrie-toggle-button cherrie-toggle-button--icon" data-cherrie="toggle-button" aria-pressed="false" aria-label="밑줄"><i class="cherrie-icon" data-icon="text-underline"></i></button>
</div>
```

### 즐겨찾기

```html
<button type="button" class="cherrie-toggle-button cherrie-toggle-button--outline" data-cherrie="toggle-button" aria-pressed="false"><i class="cherrie-icon" data-icon="heart"></i><span>관심 등록</span></button>
```

## 소비자가 주는 것

- 시작 상태: `aria-pressed="true|false"`. 이 속성이 없으면 붙지 않는다.
- 글자 없는 단추의 이름(`aria-label`). 이름은 켜짐과 상관없이 같게 둔다(「굵게」). 「굵게 켜기」로 바꾸지 않는다.
- 켜졌을 때 실제로 일어날 일(서식 적용, 필터 적용). `cherrie-toggle-button:change`를 받아 처리한다.

## 해야 할 것

- 켜짐과 꺼짐이 아이콘 굵기와 바탕으로 함께 달라 보이게 둔다. 색만으로 알리지 않는다.
- 도구 막대에서는 `cherrie-toggle-button--sm`과 아이콘 단추를 쓴다.

```html
<div class="cherrie-cluster cherrie-cluster--8">
  <button type="button" class="cherrie-toggle-button" data-cherrie="toggle-button" aria-pressed="false"><i class="cherrie-icon" data-icon="star"></i>즐겨찾기</button>
  <button type="button" class="cherrie-toggle-button" data-cherrie="toggle-button" aria-pressed="true"><i class="cherrie-icon" data-icon="star" data-weight="fill"></i>즐겨찾기</button>
</div>
```

## 하지 말 것

- 글자를 켜짐에 따라 바꾸지 않는다(「켜기」↔「끄기」). `aria-pressed`가 이미 뜻을 말한다.
- 한 번 누르고 끝나는 동작에 쓰지 않는다.
- 꺼짐을 `opacity`로 만들지 않는다. `disabled`는 바탕 없이 `text-disabled` 글자만 입힌다. 회색 바탕을 두면 켜짐(`accent-soft`)과 같은 회색이라 꺼진 칸이 켜진 칸처럼 보인다. 테두리 변형은 테두리를 옅은 `border`로 낮춰 칸 모양을 남긴다. 켜진 채 꺼진 단추는 켜짐 바탕(`accent-soft`)을 남기고 글자만 `text-disabled`로 낮춘다(테두리 변형은 `border-strong`). 바탕까지 지우면 켜진 꺼진 단추와 꺼진 꺼진 단추가 같아 보여 지금 값을 알 수 없다.

```html
<div class="cherrie-cluster cherrie-cluster--8">
  <button type="button" class="cherrie-toggle-button" data-cherrie="toggle-button" aria-pressed="false"><i class="cherrie-icon" data-icon="star"></i>즐겨찾기 켜기</button>
  <button type="button" class="cherrie-toggle-button" data-cherrie="toggle-button" aria-pressed="true"><i class="cherrie-icon" data-icon="star" data-weight="fill"></i>즐겨찾기 끄기</button>
</div>
```

## 좁은 폭

### 좁은 폭·손가락 화면

- 손가락 화면(`pointer: coarse`)에서 기본은 44px(밀도 역할 `control-h`), `--sm`은 36px 이다. 도구 줄(`FilterBar`·DataTable 도구 줄) 안에서는 손가락 화면과 640px 미만 화면에서 44px다.
- `--outline` 테두리는 `control-border`다. 입력 칸·보조 단추·칩·+N과 같은 선이다.
- 누르는 동안 97%(`scale-medium`)로 줄어든다. 꺼진 토글은 줄지 않고, 움직임 줄이기 설정에서도 줄지 않는다.
- hover 바탕은 마우스가 있는 화면에만 생긴다.
- 고대비 모드(`forced-colors: active`)에서 눌린 토글(`aria-pressed`·`aria-checked`)은 `SelectedItem` 윤곽, 꺼진 토글은 `GrayText`다.

## 접근성

| 키 | 동작 |
| --- | --- |
| Tab · Space · Enter | Tab으로 오고 Space·Enter로 켜고 끈다. |

이 부품 CSS가 읽는 색 토큰끼리의 쌍 10개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-2` / `surface-hover`(밝음 9.67:1 · 어두움 7.98:1, 기준 4.5:1)이다.

## 행동

- `data-cherrie="toggle-button"`을 단 `cherrie-toggle-button`에 붙는다. 누르면 `aria-pressed`가 뒤집히고, 바뀐 값은 `cherrie-toggle-button:change` 이벤트(`detail.pressed`)로 알린다.
- 켜지면 모양 아이콘(`star`·`heart`·`bell`·`eye`·`lock-simple`, 이 다섯 개가 목록이다)만 `fill` 굵기로 바뀌고, 꺼지면 `regular`로 돌아온다. 디자인 스크립트가 `aria-pressed`를 읽고 `Cherrie.icon`으로 다시 그린다. 글자·정렬 아이콘(`text-b`·`text-italic`·`text-align-left` …)은 켜져도 `regular`다. 이 아이콘의 `fill` 굵기는 속이 찬 네모라 무슨 단추인지 알아볼 수 없기 때문이다. 켜짐은 `accent-soft` 바탕이 보여 준다. 목록 밖 아이콘을 채우려면 아이콘에 `data-fill-on`을 달고, 목록 안 아이콘을 채우지 않으려면 `data-fill-on="false"`를 단다.
- 명령형: `Cherrie.get(단추).set(true)` · `.toggle()` · `.isOn()`. 단추 자신이 뿌리다.
- 키보드는 단추 그대로다. Tab으로 오고 Space·Enter로 켜고 끈다.

## 움직임

- 바탕·테두리·글자 색 전환은 `duration-quick`, `ease-smooth-out`이다. 아이콘은 굵기만 바뀌고 움직이지 않는다.

## 관련

- 관련 부품(README 글에 나온 차례): [Button](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Button.md), [Switch](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Switch.md), [ToggleGroup](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ToggleGroup.md), [SegmentedControl](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/SegmentedControl.md), [FilterBar](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FilterBar.md), [DataTable](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/DataTable.md)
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
