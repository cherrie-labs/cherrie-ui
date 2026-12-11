# Card

Cherrie 컴포넌트(분류: 배치). 내용을 묶는 면. 기본 카드, 눌리는 카드, 움푹한 카드가 있다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/component.html?name=Card>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/components/Card/README.md>, <https://cherrie-labs.github.io/cherrie-ui/components/Card/preview.html>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx @cherrie-labs/ui add Card
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx @cherrie-labs/ui docs <부품>`으로도 읽는다.

React 앱은 `npm i @cherrie-labs/ui` 뒤 진입 파일에서 `import "@cherrie-labs/ui/css";`로 CSS를 한 번 불러오고 `@cherrie-labs/ui/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 10개(토큰 포함)와 스크립트 2개 · 아이콘 1개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 9.8KB · JS 약 3.1KB다(전체 압축판은 CSS 42.4KB · JS 168.7KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/cherrie-labs/cherrie-ui/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/tokens.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/00-base.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/aspect-ratio.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/badge.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/button.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/card.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/grid.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/icon.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/stack.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/00-core.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/image.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/01-icons.min.js"></script>
```

이 묶음에 든 아이콘: `image`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx @cherrie-labs/ui add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Cherrie: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `aspect-ratio.css`, `badge.css`, `button.css`, `card.css`, `grid.css`, `icon.css`, `stack.css`, `zz-reduced-motion.css`. 전용 스크립트: 없음. 아이콘: `image`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [Cluster](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Cluster.md), [Container](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Container.md), [Divider](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Frame.md), [Grid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Grid.md), [Lines](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Lines.md), [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md), [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Section.md), [Stack](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stack.md), [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `@cherrie-labs/ui/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 서로 관련된 제목·메타·본문·동작을 한 덩어리로 보이고 싶을 때 쓴다.
- 눌러서 다른 화면으로 가는 목록 항목은 `cherrie-card--interactive`를 단 `a`다.
- 배경과 구분이 약한 보조 설명은 `cherrie-card--sunken`이다.

### 쓰지 않을 때

- 카드 안에 카드를 겹치지 않는다.

## 마크업

```html
<article class="cherrie-card">
  <div class="cherrie-card__head">
    <div>
      <h3 class="cherrie-card__title">3분기 보고서</h3>
      <div class="cherrie-card__meta">김하늘 · 3분 전 수정</div>
    </div>
    <span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>게시됨</span>
  </div>
  <div class="cherrie-card__body">…</div>
  <div class="cherrie-card__foot">
    <button type="button" class="cherrie-btn cherrie-btn--primary">저장</button>
  </div>
</article>

<a class="cherrie-card cherrie-card--interactive" href="/teams/1" aria-current="true">…</a>
```

- 부분: `cherrie-card__head` · `cherrie-card__title` · `cherrie-card__meta` · `cherrie-card__body` · `cherrie-card__foot` · `cherrie-card__end`.
- 바깥 테두리는 `border`, 발(`__foot`) 위 선은 한 단계 옅은 `border-subtle`이다(선 두 단계).
- 제목은 밀도 역할 `heading-card`다. `compact` 14/20 · `regular` 15/24(`title`) · `spacious` 17/24이고 굵기는 600이다. 640px 미만에서도 같다. 절 제목(`regular` 17)보다 작고 카드 본문(`copy-card`, `regular` 15/24)보다 작지 않다. 촘촘한 카드·상품 카드는 각자 크기를 지킨다.
- 카드 안의 표·카드 목록·한 면 요약 묶음은 640px 미만에서도 화면 끝까지 붙지 않고 상자 그대로다.
- 카드는 세로로 흐른다. 같은 줄의 카드가 높이를 맞추면 발(`__foot`)과 끝 줄(`__end`, 큰 숫자·링크 줄처럼 바닥에 둘 것)이 **바닥에 붙어** 줄마다 수평선이 맞는다.
- 카드에서 이동하는 길은 하나다. 카드 전체가 눌리거나(`cherrie-card--interactive`), 눌리지 않는 카드의 머리 오른쪽 끝에 더 보기 링크(`cherrie-link--more`)를 둔다. 둘을 함께 두지 않는다.
- `cherrie-card--compact`: 대시보드처럼 작은 카드가 여럿 놓이는 자리. 여백 위아래 16·좌우 `pad-box-inline`(768px 이상 20, 미만 16. 보통 카드와 같은 시작선), 제목 15px, 본문 13px/20px. 기본 카드는 문서처럼 넉넉한 자리에 쓴다.
- 선택된 눌리는 카드는 `aria-current="true"`(또는 `aria-selected="true"`)로 건다.
- 누르면 이동하지 않고 그 자리에서 동작하는 카드(추천 작업을 입력 칸에 넣기)는 `<button class="cherrie-card cherrie-card--interactive">`다. 단추의 기본 글꼴·가운데 정렬을 카드 글로 되돌리고 폭을 칸에 채운다. 안에는 제목을 `h3`, 본문을 `div.cherrie-card__body`로 둔다(`p`의 기본 여백이 줄 사이를 벌린다). 견본: `TemplateAiStart`.
- 평소 면은 그림자 없이 `border`로 가른다. 눌리는 카드만 hover에서 테두리가 `border-strong`으로 바뀌고 `shadow-sm`이 붙는다. hover는 마우스가 있는 기기에서만 걸린다(`(hover: hover)`). 누르는 순간에는 99%로 살짝 줄고 그림자가 빠진다.

### 상품 카드

```html
<a class="cherrie-card cherrie-card--product cherrie-card--interactive" href="/goods/12">
  <div class="cherrie-aspect cherrie-aspect--1-1"><img src="/goods/12.jpg" alt="린넨 셔츠 아이보리"></div>
  <h3 class="cherrie-card__title">린넨 셔츠</h3>
  <p class="cherrie-card__body">통기성 좋은 여름 린넨, 아이보리</p>
  <span class="cherrie-card__price">39,000원</span>
</a>
```

- `cherrie-card--product`는 테두리·여백·바탕이 없다. 사진은 폭 전체의 1:1 정사각이고 모서리는 `radius-lg`다. `img`를 바로 두거나 `AspectRatio`로 감싼다.
- 이름은 `title` 한 줄, 설명은 `body-sm` 한 줄이며 넘치면 말줄임표다. 가격(`cherrie-card__price`)은 `title`에 `tabular-nums`다.
- 눌리는 상품 카드는 hover에서 사진만 살짝 어두워진다.
- 열 수는 카드가 아니라 감싸는 격자가 정한다. 권하는 열 수는 1200px 이상 4열, 768px 이상 3열, 그 아래 2열이다. 390px 2열(간격 16px, 화면 여백 16px)에서 사진은 약 170px 정사각이다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. 이름(`aria-label`)처럼 내용에 따라 달라지는 속성은 위 「마크업」과 같게 준다. 부위를 잇는 `id`·`aria-controls`·`aria-labelledby`와 상태 속성(`aria-selected`·`aria-expanded`·`aria-sort`)은 부품이 스스로 단다. 손으로 준 것이 있으면 그것을 쓰므로, 상태 속성을 직접 적으면 그 값에 묶인다. 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

서버 구성요소를 쓰는 프레임워크(Next.js App Router)에서는 이 코드를 첫 줄에 `"use client"`를 적은 파일에 둔다. 서버 구성요소 파일에서는 `Card.Header` 같은 점 표기가 `undefined`가 되어 빌드가 「Element type is invalid」로 실패한다. 서버 구성요소 파일에서 바로 쓰려면 부위를 이름 붙은 내보내기로 가져온다(`<Card.Header>` → `<CardHeader>`). 두 꼴의 예는 [헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md) 「서버 구성요소에서 쓰기」에 있다.

```jsx
import { Card } from "@cherrie-labs/ui/react";

<Card>
  <Card.Header>
    <Card.Title>…</Card.Title>
    <Card.Meta>…</Card.Meta>
    <Card.End>…</Card.End>
  </Card.Header>
  <Card.Body>…</Card.Body>
  <Card.Price>…</Card.Price>
  <Card.Footer>…</Card.Footer>
</Card>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<Card>` | `article` | `cherrie-card` | `interactive?: boolean` · `density?: "compact"` · `variant?: "sunken"` · `product?: boolean` | 눌리는 카드는 as="a" + interactive |
| `<Card.Header>` | `div` | `cherrie-card__head` | 없음 |  |
| `<Card.Title>` | `h3` | `cherrie-card__title` | 없음 |  |
| `<Card.Meta>` | `div` | `cherrie-card__meta` | 없음 |  |
| `<Card.End>` | `div` | `cherrie-card__end` | 없음 |  |
| `<Card.Body>` | `div` | `cherrie-card__body` | 없음 |  |
| `<Card.Price>` | `span` | `cherrie-card__price` | 없음 |  |
| `<Card.Footer>` | `div` | `cherrie-card__foot` | 없음 |  |

행동이 없는 부품이라 공급자가 없다. 부위는 모두 그 태그의 네이티브 prop을 받고, `as`로 태그를 바꾼다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://cherrie-labs.github.io/cherrie-ui/components/Card/preview.html?example=<이름>`을 연다.

### 기본

머리(제목·메타·배지)·본문·바닥 단추 줄

```html
<article class="cherrie-card">
  <div class="cherrie-card__head">
    <div>
      <h3 class="cherrie-card__title">3분기 보고서</h3>
      <div class="cherrie-card__meta">김하늘 · 3분 전 수정</div>
    </div>
    <span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>게시됨</span>
  </div>
  <div class="cherrie-card__body">매출과 방문자 수를 분기 기준으로 정리했습니다.</div>
  <div class="cherrie-card__foot">
    <button type="button" class="cherrie-btn cherrie-btn--text">삭제</button>
    <button type="button" class="cherrie-btn cherrie-btn--primary">저장</button>
  </div>
</article>
```

### 누르는 카드

카드 전체가 링크다. aria-current="true" 가 고른 카드를 표시한다

```html
<div class="cherrie-stack cherrie-stack--16">
  <a class="cherrie-card cherrie-card--interactive" href="#">
    <div class="cherrie-card__head">
      <h3 class="cherrie-card__title">디자인 팀</h3>
    </div>
    <div class="cherrie-card__body">멤버 8명 · 프로젝트 3개</div>
  </a>
  <a class="cherrie-card cherrie-card--interactive" href="#" aria-current="true">
    <div class="cherrie-card__head">
      <h3 class="cherrie-card__title">마케팅 팀 (선택됨)</h3>
    </div>
    <div class="cherrie-card__body">멤버 5명 · 프로젝트 2개</div>
  </a>
</div>
```

### 보조 설명(--sunken)

배경과 구분이 약한 보조 설명

```html
<div class="cherrie-card cherrie-card--sunken">
  <div class="cherrie-card__head">
    <h3 class="cherrie-card__title">참고</h3>
  </div>
  <div class="cherrie-card__body">초대한 사람은 7일 안에 가입해야 합니다.</div>
</div>
```

### 상품 카드

칸 최소 160px 자동 격자라 390px에서도 2열, 사진 자리는 AspectRatio 빈 칸

```html
<div class="cherrie-grid cherrie-grid--auto cherrie-grid--gap-16" style="--_min: 160px">
  <a class="cherrie-card cherrie-card--product cherrie-card--interactive" href="#">
    <div class="cherrie-aspect cherrie-aspect--1-1" role="img" aria-label="상품 사진 자리"><span class="cherrie-aspect__placeholder"><i class="cherrie-icon" data-icon="image"></i></span></div>
    <h3 class="cherrie-card__title">린넨 셔츠 아이보리 오버핏</h3>
    <p class="cherrie-card__body">통기성 좋은 여름 린넨, 세탁기 사용 가능</p>
    <span class="cherrie-card__price">39,000원</span>
  </a>
  <a class="cherrie-card cherrie-card--product cherrie-card--interactive" href="#">
    <div class="cherrie-aspect cherrie-aspect--1-1" role="img" aria-label="상품 사진 자리"><span class="cherrie-aspect__placeholder"><i class="cherrie-icon" data-icon="image"></i></span></div>
    <h3 class="cherrie-card__title">코튼 토트백</h3>
    <p class="cherrie-card__body">두꺼운 캔버스, 노트북 수납</p>
    <span class="cherrie-card__price">24,000원</span>
  </a>
</div>
```

### 밀도 세 단계

안쪽 여백(pad-box)·머리와 본문 사이(gap-group)·제목(heading-card)·본문(copy-card)·단추 높이(control-h)가 함께 바뀐다

```html
<div class="cherrie-stack cherrie-stack--32">
  <section data-density="compact" aria-label="카드 compact">
    <article class="cherrie-card">
      <div class="cherrie-card__head">
        <div>
          <h3 class="cherrie-card__title">3분기 보고서</h3>
          <div class="cherrie-card__meta">김하늘 · 3분 전 수정</div>
        </div>
        <span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>게시됨</span>
      </div>
      <div class="cherrie-card__body">매출과 방문자 수를 분기 기준으로 정리했습니다.</div>
      <div class="cherrie-card__foot">
        <button type="button" class="cherrie-btn cherrie-btn--text">삭제</button>
        <button type="button" class="cherrie-btn cherrie-btn--primary">저장</button>
      </div>
    </article>
  </section>
  <section data-density="regular" aria-label="카드 regular">
    <article class="cherrie-card">
      <div class="cherrie-card__head">
        <div>
          <h3 class="cherrie-card__title">3분기 보고서</h3>
          <div class="cherrie-card__meta">김하늘 · 3분 전 수정</div>
        </div>
        <span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>게시됨</span>
      </div>
      <div class="cherrie-card__body">매출과 방문자 수를 분기 기준으로 정리했습니다.</div>
      <div class="cherrie-card__foot">
        <button type="button" class="cherrie-btn cherrie-btn--text">삭제</button>
        <button type="button" class="cherrie-btn cherrie-btn--primary">저장</button>
      </div>
    </article>
  </section>
  <section data-density="spacious" aria-label="카드 spacious">
    <article class="cherrie-card">
      <div class="cherrie-card__head">
        <div>
          <h3 class="cherrie-card__title">3분기 보고서</h3>
          <div class="cherrie-card__meta">김하늘 · 3분 전 수정</div>
        </div>
        <span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>게시됨</span>
      </div>
      <div class="cherrie-card__body">매출과 방문자 수를 분기 기준으로 정리했습니다.</div>
      <div class="cherrie-card__foot">
        <button type="button" class="cherrie-btn cherrie-btn--text">삭제</button>
        <button type="button" class="cherrie-btn cherrie-btn--primary">저장</button>
      </div>
    </article>
  </section>
</div>
```

## 소비자가 주는 것

- 제목 글자와 알맞은 제목 단계(`h2`~`h4`).
- 눌리는 카드는 `a`와 `href`. 카드 전체가 하나의 링크다.
- 선택 상태의 `aria-current`.
- 발에 둘 동작. 주 단추는 오른쪽 끝에 하나다.

## 해야 할 것

- 카드 하나에 동작 하나를 기본으로 한다.
- 선택된 카드는 테두리와 옅은 바탕이 함께 바뀐다. 접근성 이름(`aria-current`)도 단다.
- 묶음 간격은 부모의 `gap`이 준다.
- 눌리는 카드의 포커스 링을 그대로 둔다.

```html
<article class="cherrie-card">
  <div class="cherrie-card__head"><h3 class="cherrie-card__title">3분기 보고서</h3></div>
  <div class="cherrie-card__body">매출이 지난 분기보다 12% 늘었습니다.</div>
  <div class="cherrie-card__foot"><button type="button" class="cherrie-btn cherrie-btn--secondary">보고서 열기</button></div>
</article>
```

## 하지 말 것

- 눌리는 카드 안에 단추나 링크를 또 넣지 않는다. 중첩 조작 요소는 키보드와 낭독기에서 깨진다.
- 평소 카드에 그림자를 주지 않는다.
- `div`에 클릭만 달아 눌리는 카드를 만들지 않는다.
- 제목 없이 내용만 담은 카드를 만들지 않는다. 낭독기에서 무엇인지 알 수 없다.

```html
<a class="cherrie-card cherrie-card--interactive" href="#">
  <div class="cherrie-card__head"><h3 class="cherrie-card__title">3분기 보고서</h3></div>
  <div class="cherrie-card__foot"><button type="button" class="cherrie-btn cherrie-btn--secondary">내려받기</button></div>
</a>
```

## 좁은 폭

README에 좁은 폭 절이 없다. 공통 규칙은 [레이아웃](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/layout.md)와 [간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)를 따른다. 390px에서 가로 넘침이 없어야 한다.

## 접근성

이 부품 CSS가 읽는 색 토큰끼리의 쌍 11개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-3` / `surface-sunken`(밝음 5.12:1 · 어두움 6.98:1, 기준 4.5:1)이다.

## 관련

- 관련 부품(README 글에 나온 차례): [AspectRatio](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AspectRatio.md)
- 기초 규칙(이 부품이 읽는 토큰의 쪽): [간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md), [그림자](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/shadow.md), [글자](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/type.md), [모서리](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/radius.md), [색](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/color.md), [움직임](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/motion.md), [접근성](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/accessibility.md)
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
