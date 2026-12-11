# Diagram

Cherrie 컴포넌트(분류: 내용). 손으로 자리를 잡아 그리는 편집용 다이어그램이다. 설명하는 글, 발표, 문서의 대표 그림에 쓴다. 인라인 SVG 위에 `cherrie-diagram__*` 클래스로 색과 글꼴을 입히고, 값은 전부 토큰에서 온다. 밝은 테마와 어두운 테마를 같은 마크업으로 따라간다.

디자인 규칙은 [diagram-design](https://github.com/cathrynlavery/diagram-design)(cathrynlavery, MIT)의 철학을 Cherrie 토큰에 맞춘 것이다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/component.html?name=Diagram>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/components/Diagram/README.md>, <https://cherrie-labs.github.io/cherrie-ui/components/Diagram/preview.html>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx @cherrie-labs/ui add Diagram
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx @cherrie-labs/ui docs <부품>`으로도 읽는다.

React 앱은 `npm i @cherrie-labs/ui` 뒤 진입 파일에서 `import "@cherrie-labs/ui/css";`로 CSS를 한 번 불러오고 `@cherrie-labs/ui/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 6개(토큰 포함)와 스크립트 4개 · 아이콘 0개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 7.3KB · JS 약 16.2KB다(전체 압축판은 CSS 42.4KB · JS 168.7KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/cherrie-labs/cherrie-ui/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/tokens.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/00-base.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/diagram.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/icon.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/text.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/00-core.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/02-format.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/diagram-render.min.js"></script>
```

이 묶음에 든 아이콘: 없음. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx @cherrie-labs/ui add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Cherrie: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `diagram.css`, `text.css`, `zz-reduced-motion.css`. 전용 스크립트: `02-format.js`, `diagram-render.js`. 아이콘: 없음.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [Cluster](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Cluster.md), [Container](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Container.md), [Divider](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Frame.md), [Grid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Grid.md), [Lines](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Lines.md), [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md), [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Section.md), [Stack](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stack.md), [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `@cherrie-labs/ui/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 한 가지 주장을 보여 주는 그림이 필요할 때 쓴다. 시스템이 어떻게 이어지는지, 분기가 어떻게 갈리는지, 무엇이 바뀌었는지.
- 자동으로 배치되는 빠른 초안이 필요하면 텍스트에서 그리기(`fromMermaid`, 아래 「세 가지 길」)를 쓴다. 사용자가 쓴 마크다운 속 그림이 그 경우다.
- 머메이드로 시작한 그림을 발표나 문서에 싣게 되면 변환하지 말고 Diagram으로 다시 그린다. 같은 내용을 두 방식으로 비교하려면 이 컴포넌트의 [미리보기](https://cherrie-labs.github.io/cherrie-ui/components/Diagram/preview.html)의 「아키텍처」 그림과 Mermaid 미리보기의 「주문 조회 경로」를 나란히 본다.

### 쓰지 않을 때

- 데이터를 읽는 차트는 이 컴포넌트가 아니다.

### 그리기 전에

문단이나 표로 말이 되면 그리지 않는다. 그림이 이기는 경우는 관계(누가 누구를 부르는가), 순서, 전후 차이를 한눈에 보여야 할 때뿐이다. 그림 하나는 주장 하나만 말한다.

## 마크업

```html
<figure class="cherrie-diagram">
  <div class="cherrie-diagram__scroll" role="region" aria-labelledby="dg-cap" tabindex="0">
    <svg class="cherrie-diagram__svg" style="--_w:480px" viewBox="0 0 480 160"
         role="img" aria-labelledby="dg-title dg-desc">
      <title id="dg-title">주문 조회 경로</title>
      <desc id="dg-desc">브라우저 요청이 주문 서비스에서 캐시로 간다.</desc>
      <defs>
        <marker id="dg-arrow" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto">
          <polygon class="cherrie-diagram__head" points="0 0, 10 4, 0 8"/>
        </marker>
      </defs>
      <!-- 화살표를 먼저, 노드를 나중에 그린다 -->
      <path class="cherrie-diagram__edge" d="M152,64 H248" marker-end="url(#dg-arrow)"/>
      <rect class="cherrie-diagram__label-mask" x="184" y="40" width="32" height="16" rx="2"/>
      <text class="cherrie-diagram__label cherrie-diagram__label--ko" x="200" y="52" text-anchor="middle">요청</text>
      <rect class="cherrie-diagram__node-mask" x="24" y="32" width="128" height="64" rx="6"/>
      <rect class="cherrie-diagram__node cherrie-diagram__node--external" x="24" y="32" width="128" height="64" rx="6"/>
      <text class="cherrie-diagram__name" x="88" y="70" text-anchor="middle">브라우저</text>
      <!-- … -->
    </svg>
  </div>
  <figcaption class="cherrie-diagram__caption" id="dg-cap">그림이 말하는 주장을 한 문장으로.</figcaption>
</figure>
```

- 손배치 마크업에는 스크립트가 없다. 좌표는 손으로 잡는다. 자동 배치는 아래 `fromMermaid` 길에서만 쓴다.
- SVG 안 `fill`·`stroke`·`font`는 속성으로 쓰지 않고 클래스로 칠한다. 리터럴 색은 쓰지 않는다.
- 가로 스크롤 상자(`cherrie-diagram__scroll`)가 좁은 화면에서 그림을 스크롤하게 한다. 칸이 viewBox 폭의 90% 이상이면 그만큼 줄여 넣고(글 폭에 맞춰 그린 그림이 안쪽 여백 몇 px 때문에 넘김 안내를 달지 않게), 그보다 좁을 때만 스크롤한다. 이 상자는 `tabindex="0"`이어야 키보드로 옮길 수 있다. `--_w`에는 viewBox 폭을 그대로 적는다. 더 작게 적으면 글자까지 줄어든다.
- 마커 `id`는 그림마다 접두를 붙인다(`dg-arch-arrow`). 한 문서에 그림이 둘이면 접두가 겹치지 않아야 한다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://cherrie-labs.github.io/cherrie-ui/components/Diagram/preview.html?example=<이름>`을 연다.

### 아키텍처

핵심 경로 하나만 강조색, 외부 호출은 파랑, 응답·대체는 점선

```html
<figure class="cherrie-diagram">
  <div class="cherrie-diagram__scroll" role="region" aria-labelledby="dg-arch-cap" tabindex="0">
    <svg class="cherrie-diagram__svg" style="--_w:928px" viewBox="0 0 928 384" role="img" aria-labelledby="dg-arch-title dg-arch-desc">
      <title id="dg-arch-title">주문 조회 경로</title>
      <desc id="dg-arch-desc">브라우저 요청이 게이트웨이와 주문 서비스를 거쳐 캐시에서 읽히고, 캐시에 없으면 데이터베이스를 읽는다.</desc>
      <defs><marker id="dg-arch-arrow" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto"><polygon class="cherrie-diagram__head" points="0 0, 10 4, 0 8"/></marker><marker id="dg-arch-arrow-focal" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto"><polygon class="cherrie-diagram__head cherrie-diagram__head--focal" points="0 0, 10 4, 0 8"/></marker><marker id="dg-arch-arrow-link" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto"><polygon class="cherrie-diagram__head cherrie-diagram__head--link" points="0 0, 10 4, 0 8"/></marker></defs>
      <rect class="cherrie-diagram__zone" x="208" y="28" width="696" height="288" rx="8"/>
      <text class="cherrie-diagram__zone-label" x="224" y="48">서버 영역</text>
      <line class="cherrie-diagram__rule" x1="24" y1="340" x2="904" y2="340"/>
      <path class="cherrie-diagram__edge cherrie-diagram__edge--link" d="M152,156 H240" marker-end="url(#dg-arch-arrow-link)"/>
      <rect class="cherrie-diagram__label-mask" x="158" y="132" width="44" height="16" rx="2"/>
      <text class="cherrie-diagram__label cherrie-diagram__label--link" x="180" y="144" text-anchor="middle">HTTPS</text>
      <path class="cherrie-diagram__edge cherrie-diagram__edge--async" d="M240,188 H152" marker-end="url(#dg-arch-arrow)"/>
      <rect class="cherrie-diagram__label-mask" x="164" y="196" width="32" height="16" rx="2"/>
      <text class="cherrie-diagram__label cherrie-diagram__label--ko" x="180" y="208" text-anchor="middle">응답</text>
      <path class="cherrie-diagram__edge" d="M384,172 H448" marker-end="url(#dg-arch-arrow)"/>
      <rect class="cherrie-diagram__label-mask" x="400" y="148" width="32" height="16" rx="2"/>
      <text class="cherrie-diagram__label cherrie-diagram__label--ko" x="416" y="160" text-anchor="middle">전달</text>
      <path class="cherrie-diagram__edge cherrie-diagram__edge--focal" d="M592,156 H644 Q652,156 652,148 V100 Q652,92 660,92 H712" marker-end="url(#dg-arch-arrow-focal)"/>
      <rect class="cherrie-diagram__label-mask" x="660" y="112" width="32" height="16" rx="2"/>
      <text class="cherrie-diagram__label cherrie-diagram__label--ko cherrie-diagram__label--focal" x="676" y="124" text-anchor="middle">읽기</text>
      <path class="cherrie-diagram__edge" d="M592,188 H644 Q652,188 652,196 V244 Q652,252 660,252 H712" marker-end="url(#dg-arch-arrow)"/>
      <rect class="cherrie-diagram__label-mask" x="660" y="212" width="32" height="16" rx="2"/>
      <text class="cherrie-diagram__label cherrie-diagram__label--ko" x="676" y="224" text-anchor="middle">쓰기</text>
      <path class="cherrie-diagram__edge cherrie-diagram__edge--async" d="M792,124 V220" marker-end="url(#dg-arch-arrow)"/>
      <rect class="cherrie-diagram__label-mask" x="800" y="164" width="64" height="16" rx="2"/>
      <text class="cherrie-diagram__label cherrie-diagram__label--ko" x="832" y="176" text-anchor="middle">캐시 없음</text>
      <rect class="cherrie-diagram__node-mask" x="24" y="140" width="128" height="64" rx="6"/>
      <rect class="cherrie-diagram__node cherrie-diagram__node--external" x="24" y="140" width="128" height="64" rx="6"/>
      <rect class="cherrie-diagram__tag" x="32" y="146" width="48" height="16" rx="2"/>
      <text class="cherrie-diagram__tag-text" x="56" y="156" text-anchor="middle">CLIENT</text>
      <text class="cherrie-diagram__name" x="88" y="178" text-anchor="middle">브라우저</text>
      <text class="cherrie-diagram__sub" x="88" y="194" text-anchor="middle">HTTPS</text>
      <rect class="cherrie-diagram__node-mask" x="240" y="140" width="144" height="64" rx="6"/>
      <rect class="cherrie-diagram__node" x="240" y="140" width="144" height="64" rx="6"/>
      <rect class="cherrie-diagram__tag" x="248" y="146" width="28" height="16" rx="2"/>
      <text class="cherrie-diagram__tag-text" x="262" y="156" text-anchor="middle">API</text>
      <text class="cherrie-diagram__name" x="312" y="178" text-anchor="middle">게이트웨이</text>
      <text class="cherrie-diagram__sub" x="312" y="194" text-anchor="middle">nginx :443</text>
      <rect class="cherrie-diagram__node-mask" x="448" y="140" width="144" height="64" rx="6"/>
      <rect class="cherrie-diagram__node" x="448" y="140" width="144" height="64" rx="6"/>
      <rect class="cherrie-diagram__tag" x="456" y="146" width="28" height="16" rx="2"/>
      <text class="cherrie-diagram__tag-text" x="470" y="156" text-anchor="middle">SVC</text>
      <text class="cherrie-diagram__name" x="520" y="178" text-anchor="middle">주문 서비스</text>
      <text class="cherrie-diagram__sub" x="520" y="194" text-anchor="middle">orders :8080</text>
      <rect class="cherrie-diagram__node-mask" x="712" y="60" width="160" height="64" rx="6"/>
      <rect class="cherrie-diagram__node cherrie-diagram__node--store cherrie-diagram__node--focal" x="712" y="60" width="160" height="64" rx="6"/>
      <rect class="cherrie-diagram__tag cherrie-diagram__tag--focal" x="720" y="66" width="44" height="16" rx="2"/>
      <text class="cherrie-diagram__tag-text cherrie-diagram__tag-text--focal" x="742" y="76" text-anchor="middle">CACHE</text>
      <text class="cherrie-diagram__name" x="792" y="98" text-anchor="middle">캐시</text>
      <text class="cherrie-diagram__sub" x="792" y="114" text-anchor="middle">redis :6379</text>
      <rect class="cherrie-diagram__node-mask" x="712" y="220" width="160" height="64" rx="6"/>
      <rect class="cherrie-diagram__node cherrie-diagram__node--store" x="712" y="220" width="160" height="64" rx="6"/>
      <rect class="cherrie-diagram__tag" x="720" y="226" width="24" height="16" rx="2"/>
      <text class="cherrie-diagram__tag-text" x="732" y="236" text-anchor="middle">DB</text>
      <text class="cherrie-diagram__name" x="792" y="258" text-anchor="middle">데이터베이스</text>
      <text class="cherrie-diagram__sub" x="792" y="274" text-anchor="middle">postgres :5432</text>
      <line class="cherrie-diagram__edge cherrie-diagram__edge--focal" x1="24" y1="360" x2="48" y2="360"/>
      <text class="cherrie-diagram__legend-text" x="56" y="364">핵심 경로</text>
      <line class="cherrie-diagram__edge cherrie-diagram__edge--link" x1="160" y1="360" x2="184" y2="360"/>
      <text class="cherrie-diagram__legend-text" x="192" y="364">외부 호출</text>
      <line class="cherrie-diagram__edge cherrie-diagram__edge--async" x1="296" y1="360" x2="320" y2="360"/>
      <text class="cherrie-diagram__legend-text" x="328" y="364">응답·대체 경로</text>
    </svg>
  </div>
  <figcaption class="cherrie-diagram__caption" id="dg-arch-cap">굵은 선으로 그린 캐시 읽기 경로가 이 그림의 요점이다. 읽기는 캐시에서 끝나고, 캐시에 없을 때만 데이터베이스까지 간다.</figcaption>
</figure>
```

### 흐름도

모양이 종류를 말한다(타원 시작·끝, 사각 단계, 마름모 분기). 분기 선에는 모두 라벨

```html
<figure class="cherrie-diagram">
  <div class="cherrie-diagram__scroll" role="region" aria-labelledby="dg-flow-cap" tabindex="0">
    <svg class="cherrie-diagram__svg" style="--_w:880px" viewBox="0 88 880 256" role="img" aria-labelledby="dg-flow-title dg-flow-desc">
      <title id="dg-flow-title">결제 승인 분기</title>
      <desc id="dg-flow-desc">결제 요청은 카드사 승인 결과에 따라 주문 확정과 영수증 발송으로 가거나, 사유 안내 뒤 다른 카드로 다시 요청한다.</desc>
      <defs><marker id="dg-flow-arrow" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto"><polygon class="cherrie-diagram__head" points="0 0, 10 4, 0 8"/></marker><marker id="dg-flow-arrow-focal" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto"><polygon class="cherrie-diagram__head cherrie-diagram__head--focal" points="0 0, 10 4, 0 8"/></marker><marker id="dg-flow-arrow-link" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto"><polygon class="cherrie-diagram__head cherrie-diagram__head--link" points="0 0, 10 4, 0 8"/></marker></defs>
      <path class="cherrie-diagram__edge" d="M136,160 H176" marker-end="url(#dg-flow-arrow)"/>
      <path class="cherrie-diagram__edge" d="M336,160 H384" marker-end="url(#dg-flow-arrow)"/>
      <path class="cherrie-diagram__edge cherrie-diagram__edge--focal" d="M496,160 H552" marker-end="url(#dg-flow-arrow-focal)"/>
      <rect class="cherrie-diagram__label-mask" x="514" y="136" width="20" height="16" rx="2"/>
      <text class="cherrie-diagram__label cherrie-diagram__label--ko cherrie-diagram__label--focal" x="524" y="148" text-anchor="middle">예</text>
      <path class="cherrie-diagram__edge" d="M680,160 H720" marker-end="url(#dg-flow-arrow)"/>
      <path class="cherrie-diagram__edge" d="M440,208 V272" marker-end="url(#dg-flow-arrow)"/>
      <rect class="cherrie-diagram__label-mask" x="448" y="232" width="44" height="16" rx="2"/>
      <text class="cherrie-diagram__label cherrie-diagram__label--ko" x="470" y="244" text-anchor="middle">아니오</text>
      <path class="cherrie-diagram__edge cherrie-diagram__edge--async" d="M376,296 H264 Q256,296 256,288 V184" marker-end="url(#dg-flow-arrow)"/>
      <rect class="cherrie-diagram__label-mask" x="288" y="272" width="64" height="16" rx="2"/>
      <text class="cherrie-diagram__label cherrie-diagram__label--ko" x="320" y="284" text-anchor="middle">다른 카드</text>
      <rect class="cherrie-diagram__node-mask" x="24" y="140" width="112" height="40" rx="20"/>
      <rect class="cherrie-diagram__node" x="24" y="140" width="112" height="40" rx="20"/>
      <text class="cherrie-diagram__name" x="80" y="164" text-anchor="middle">결제 요청</text>
      <rect class="cherrie-diagram__node-mask" x="176" y="136" width="160" height="48" rx="6"/>
      <rect class="cherrie-diagram__node" x="176" y="136" width="160" height="48" rx="6"/>
      <text class="cherrie-diagram__name" x="256" y="164" text-anchor="middle">카드사에 승인 요청</text>
      <polygon class="cherrie-diagram__node-mask" points="440,112 496,160 440,208 384,160"/>
      <polygon class="cherrie-diagram__node cherrie-diagram__node--focal" points="440,112 496,160 440,208 384,160"/>
      <text class="cherrie-diagram__name" x="440" y="164" text-anchor="middle">승인됨?</text>
      <rect class="cherrie-diagram__node-mask" x="552" y="136" width="128" height="48" rx="6"/>
      <rect class="cherrie-diagram__node" x="552" y="136" width="128" height="48" rx="6"/>
      <text class="cherrie-diagram__name" x="616" y="164" text-anchor="middle">주문 확정</text>
      <rect class="cherrie-diagram__node-mask" x="720" y="140" width="136" height="40" rx="20"/>
      <rect class="cherrie-diagram__node" x="720" y="140" width="136" height="40" rx="20"/>
      <text class="cherrie-diagram__name" x="788" y="164" text-anchor="middle">영수증 발송</text>
      <rect class="cherrie-diagram__node-mask" x="376" y="272" width="128" height="48" rx="6"/>
      <rect class="cherrie-diagram__node" x="376" y="272" width="128" height="48" rx="6"/>
      <text class="cherrie-diagram__name" x="440" y="300" text-anchor="middle">사유 안내</text>
    </svg>
  </div>
  <figcaption class="cherrie-diagram__caption" id="dg-flow-cap">카드사가 거절해도 요청은 끝나지 않는다. 사유를 안내한 뒤 다른 카드로 같은 승인 단계에 다시 들어간다.</figcaption>
</figure>
```

### 전후 비교

바뀐 연결 하나만 강조색

```html
<figure class="cherrie-diagram">
  <div class="cherrie-diagram__scroll" role="region" aria-labelledby="dg-delta-cap" tabindex="0">
    <svg class="cherrie-diagram__svg" style="--_w:924px" viewBox="0 0 924 344" role="img" aria-labelledby="dg-delta-title dg-delta-desc">
      <title id="dg-delta-title">알림 발송 구조의 변화</title>
      <desc id="dg-delta-desc">알림 발송이 주문 서비스의 동기 호출에서, 메시지 큐를 거치는 이벤트 발행과 구독으로 바뀐다.</desc>
      <defs><marker id="dg-delta-arrow" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto"><polygon class="cherrie-diagram__head" points="0 0, 10 4, 0 8"/></marker><marker id="dg-delta-arrow-focal" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto"><polygon class="cherrie-diagram__head cherrie-diagram__head--focal" points="0 0, 10 4, 0 8"/></marker><marker id="dg-delta-arrow-link" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto"><polygon class="cherrie-diagram__head cherrie-diagram__head--link" points="0 0, 10 4, 0 8"/></marker></defs>
      <text class="cherrie-diagram__row-label" x="24" y="36">도입 전</text>
      <line class="cherrie-diagram__rule" x1="24" y1="148" x2="900" y2="148"/>
      <text class="cherrie-diagram__row-label" x="24" y="180">도입 후</text>
      <line class="cherrie-diagram__rule" x1="24" y1="296" x2="900" y2="296"/>
      <path class="cherrie-diagram__edge" d="M168,88 H512" marker-end="url(#dg-delta-arrow)"/>
      <rect class="cherrie-diagram__label-mask" x="308" y="64" width="64" height="16" rx="2"/>
      <text class="cherrie-diagram__label cherrie-diagram__label--ko" x="340" y="76" text-anchor="middle">동기 호출</text>
      <path class="cherrie-diagram__edge cherrie-diagram__edge--link" d="M656,88 H756" marker-end="url(#dg-delta-arrow-link)"/>
      <rect class="cherrie-diagram__label-mask" x="690" y="68" width="32" height="12" rx="2"/>
      <text class="cherrie-diagram__label cherrie-diagram__label--link" x="706" y="77" text-anchor="middle">SMTP</text>
      <path class="cherrie-diagram__edge cherrie-diagram__edge--focal" d="M168,232 H268" marker-end="url(#dg-delta-arrow-focal)"/>
      <rect class="cherrie-diagram__label-mask" x="180" y="208" width="76" height="16" rx="2"/>
      <text class="cherrie-diagram__label cherrie-diagram__label--ko cherrie-diagram__label--focal" x="218" y="220" text-anchor="middle">이벤트 발행</text>
      <path class="cherrie-diagram__edge" d="M412,232 H512" marker-end="url(#dg-delta-arrow)"/>
      <rect class="cherrie-diagram__label-mask" x="446" y="208" width="32" height="16" rx="2"/>
      <text class="cherrie-diagram__label cherrie-diagram__label--ko" x="462" y="220" text-anchor="middle">구독</text>
      <path class="cherrie-diagram__edge cherrie-diagram__edge--link" d="M656,232 H756" marker-end="url(#dg-delta-arrow-link)"/>
      <rect class="cherrie-diagram__label-mask" x="690" y="212" width="32" height="12" rx="2"/>
      <text class="cherrie-diagram__label cherrie-diagram__label--link" x="706" y="221" text-anchor="middle">SMTP</text>
      <rect class="cherrie-diagram__node-mask" x="24" y="56" width="144" height="64" rx="6"/>
      <rect class="cherrie-diagram__node" x="24" y="56" width="144" height="64" rx="6"/>
      <rect class="cherrie-diagram__tag" x="32" y="62" width="28" height="16" rx="2"/>
      <text class="cherrie-diagram__tag-text" x="46" y="72" text-anchor="middle">SVC</text>
      <text class="cherrie-diagram__name" x="96" y="94" text-anchor="middle">주문 서비스</text>
      <text class="cherrie-diagram__sub" x="96" y="110" text-anchor="middle">orders :8080</text>
      <rect class="cherrie-diagram__node-mask" x="512" y="56" width="144" height="64" rx="6"/>
      <rect class="cherrie-diagram__node" x="512" y="56" width="144" height="64" rx="6"/>
      <rect class="cherrie-diagram__tag" x="520" y="62" width="28" height="16" rx="2"/>
      <text class="cherrie-diagram__tag-text" x="534" y="72" text-anchor="middle">SVC</text>
      <text class="cherrie-diagram__name" x="584" y="94" text-anchor="middle">알림 서비스</text>
      <text class="cherrie-diagram__sub" x="584" y="110" text-anchor="middle">notify :8090</text>
      <rect class="cherrie-diagram__node-mask" x="756" y="56" width="144" height="64" rx="6"/>
      <rect class="cherrie-diagram__node cherrie-diagram__node--external" x="756" y="56" width="144" height="64" rx="6"/>
      <rect class="cherrie-diagram__tag" x="764" y="62" width="28" height="16" rx="2"/>
      <text class="cherrie-diagram__tag-text" x="778" y="72" text-anchor="middle">EXT</text>
      <text class="cherrie-diagram__name" x="828" y="94" text-anchor="middle">메일 서버</text>
      <text class="cherrie-diagram__sub" x="828" y="110" text-anchor="middle">smtp :587</text>
      <rect class="cherrie-diagram__node-mask" x="24" y="200" width="144" height="64" rx="6"/>
      <rect class="cherrie-diagram__node" x="24" y="200" width="144" height="64" rx="6"/>
      <rect class="cherrie-diagram__tag" x="32" y="206" width="28" height="16" rx="2"/>
      <text class="cherrie-diagram__tag-text" x="46" y="216" text-anchor="middle">SVC</text>
      <text class="cherrie-diagram__name" x="96" y="238" text-anchor="middle">주문 서비스</text>
      <text class="cherrie-diagram__sub" x="96" y="254" text-anchor="middle">orders :8080</text>
      <rect class="cherrie-diagram__node-mask" x="512" y="200" width="144" height="64" rx="6"/>
      <rect class="cherrie-diagram__node" x="512" y="200" width="144" height="64" rx="6"/>
      <rect class="cherrie-diagram__tag" x="520" y="206" width="28" height="16" rx="2"/>
      <text class="cherrie-diagram__tag-text" x="534" y="216" text-anchor="middle">SVC</text>
      <text class="cherrie-diagram__name" x="584" y="238" text-anchor="middle">알림 서비스</text>
      <text class="cherrie-diagram__sub" x="584" y="254" text-anchor="middle">notify :8090</text>
      <rect class="cherrie-diagram__node-mask" x="756" y="200" width="144" height="64" rx="6"/>
      <rect class="cherrie-diagram__node cherrie-diagram__node--external" x="756" y="200" width="144" height="64" rx="6"/>
      <rect class="cherrie-diagram__tag" x="764" y="206" width="28" height="16" rx="2"/>
      <text class="cherrie-diagram__tag-text" x="778" y="216" text-anchor="middle">EXT</text>
      <text class="cherrie-diagram__name" x="828" y="238" text-anchor="middle">메일 서버</text>
      <text class="cherrie-diagram__sub" x="828" y="254" text-anchor="middle">smtp :587</text>
      <rect class="cherrie-diagram__node-mask" x="268" y="200" width="144" height="64" rx="6"/>
      <rect class="cherrie-diagram__node cherrie-diagram__node--store cherrie-diagram__node--focal" x="268" y="200" width="144" height="64" rx="6"/>
      <rect class="cherrie-diagram__tag cherrie-diagram__tag--focal" x="276" y="206" width="44" height="16" rx="2"/>
      <text class="cherrie-diagram__tag-text cherrie-diagram__tag-text--focal" x="298" y="216" text-anchor="middle">QUEUE</text>
      <text class="cherrie-diagram__name" x="340" y="238" text-anchor="middle">메시지 큐</text>
      <text class="cherrie-diagram__sub" x="340" y="254" text-anchor="middle">rabbitmq :5672</text>
      <line class="cherrie-diagram__edge cherrie-diagram__edge--focal" x1="24" y1="316" x2="48" y2="316"/>
      <text class="cherrie-diagram__legend-text" x="56" y="320">새로 생긴 연결</text>
      <line class="cherrie-diagram__edge cherrie-diagram__edge--link" x1="200" y1="316" x2="224" y2="316"/>
      <text class="cherrie-diagram__legend-text" x="232" y="320">외부 호출</text>
    </svg>
  </div>
  <figcaption class="cherrie-diagram__caption" id="dg-delta-cap">바뀐 것은 주문 서비스와 알림 서비스 사이 하나다. 직접 부르던 연결이 메시지 큐를 거치는 발행·구독으로 바뀐다.</figcaption>
</figure>
```

### 텍스트에서 그리기

Cherrie.diagram.fromMermaid 가 Mermaid 문법을 읽어 같은 규칙으로 그린다(ELK 를 처음 그릴 때만 불러온다)

```html
<div class="cherrie-stack cherrie-stack--8">
  <div id="notify-diagram"></div>
  <script type="text/plain" id="notify-diagram-src">
    flowchart LR
      accTitle: 알림 발송 경로
      accDescr: 주문 서비스가 알림을 큐에 넣고, 알림 서비스가 꺼내 메일 서버로 보낸다.
      O[주문 서비스] == 발행 ==> Q[(메시지 큐)]
      Q -- 구독 --> N[알림 서비스]
      N -- SMTP --> M[메일 서버]
      class Q focal
  </script>
  <script>
    window.addEventListener("load", () => {
      /* 원문(Mermaid 문법)을 읽어 그림(figure)을 만들고 자리에 붙인다. 지원 밖이거나 ELK 를 불러오지 못하면 null 이다 */
      const host = document.getElementById("notify-diagram");
      const src = document.getElementById("notify-diagram-src").textContent;
      Cherrie.diagram.fromMermaid(src, { caption: "발행·구독으로 바뀐 연결이 이 그림의 요점이다. 메시지 큐 하나만 강조했다.", slug: "notify" }).then(fig => {
        if (fig) host.appendChild(fig); else host.textContent = "그리지 못했습니다(지원 밖이거나 ELK 를 불러오지 못함).";
      });
    });
  </script>
</div>
```

## 해야 할 것

README에 「해야 할 것」 절이 없다. 공통 규칙은 [원칙](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/principles.md)와 규칙 요약 <https://cherrie-labs.github.io/cherrie-ui/dist/AGENTS.cherrie.md>를 따른다.

## 하지 말 것

- 색을 `fill="#…"`로 박지 않는다.
- 화살표를 상자보다 나중에 그리지 않는다. 선이 상자 위로 올라온다.
- 같은 표기가 한 번뿐인데 범례를 달지 않는다.
- 한 그림에 두 가지 이야기를 담지 않는다.

```html
<svg viewBox="0 0 200 64" width="200" height="64" role="img" aria-label="브라우저 상자">
  <rect x="8" y="8" width="184" height="48" rx="6" fill="#ffd400" stroke="#ff0000"/>
  <text x="100" y="38" text-anchor="middle">브라우저</text>
</svg>
```

## 좁은 폭

### 좁은 폭과 넘침

- 그림이 칸보다 넓으면 더 있는 쪽 끝이 흐려지고, 그림 아래에 Mermaid와 같은 안내 「그림이 넓어 옆으로 넘겨 보아야 합니다(가로 스크롤).」(`cherrie-diagram__overflow-hint`)가 보인다. 안내 문단은 스크립트가 붙인다. Mermaid 안의 그림은 Mermaid 의 안내를 쓴다.

## 접근성

이 부품 CSS가 읽는 색 토큰끼리의 쌍 15개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-3` / `surface-sunken`(밝음 5.12:1 · 어두움 6.98:1, 기준 4.5:1)이다.

## 움직임

없다. 읽는 그림은 움직이지 않는다.

## 세 가지 길

같은 시스템 안의 그림이 한 모양이 되도록 길을 고른다.

1. **손배치(가장 좋음).** 위 마크업대로 좌표를 직접 잡는다. 발표·문서의 대표 그림은 이 길이다.
2. **Mermaid 문법 변환(빠른 텍스트 그림, 같은 모양).** `Cherrie.diagram.fromMermaid(원문, {caption, slug})`가 Mermaid 문법을 읽어 이 컴포넌트와 같은 클래스로 그린다. Promise 로 `<figure class="cherrie-diagram">` 를 주고, 지원 밖이면 `null` 이다. `Cherrie.diagram.supports(원문)` 은 지원 여부만 동기로 답한다. Mermaid 뷰어(`data-cherrie="mermaid"`)와 Markdown 의 ```` ```mermaid ```` 블록은 이 길을 먼저 시도한다.
3. **Mermaid 원본 렌더(지원 밖 종류).** 간트·파이·ER·클래스·여정·마인드맵·타임라인·깃 그래프, 또는 아래 표 밖의 문법. [Mermaid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Mermaid.md) 컴포넌트가 라이브러리로 그린다. 같은 모양은 아니고 토큰 색만 입는다.

### 지원하는 문법

| 종류 | 지원 |
| --- | --- |
| `flowchart` · `graph` | 방향 `TD` `TB` `LR` `RL` `BT`. 노드 `A[글]` 사각, `A(글)` 둥근(사각과 같은 모서리 6), `A([글])` 시작·끝(알약), `A{글}` 판단(마름모), `A[(글)]` 저장소(`--store`), `A((글))` 원. 연결 `-->` `---` `-.->`(점선) `==>`(굵게, 초점 선). 라벨 `-->\|라벨\|` · `-- 라벨 -->`. 줄 연결 `A --> B --> C`, 묶음 `A & B --> C`. `subgraph 이름 [제목] … end`(점선 영역) |
| `stateDiagram` · `stateDiagram-v2` | 상태, `[*]` 시작(채운 점)·끝(겹 원), `A --> B : 라벨`, `state "긴 이름" as A`, `state X { … }`(영역), `direction` |
| `sequenceDiagram` | `participant` · `actor`(+ `as` 별칭), `->>` `-->>`(점선 응답) `->` `-->` `-x` `--x` `-)`, 메시지 라벨, `activate`·`deactivate`·`+`·`-` 활성 막대, `Note right of`·`left of`·`over`, `loop` `alt` `opt` `par` `critical` `break`(점선 틀과 머리 라벨, `else`·`and`·`option`) |
| 초점 | `classDef focal …` 와 `class A focal`, `A:::focal`. 클래스 이름이 `focal` 일 때만 `accent` 로 칠한다 |
| 접근성 | `accTitle`(없으면 첫 노드 이름들) · `accDescr`(그림 밑 설명) |

### 무시하는 문법

`style` · `linkStyle` · `click` · `classDef`(이름이 `focal` 이 아닌 것) · `class`(`focal` 이 아닌 것) · `direction`(영역 안) · `autonumber` · `rect`(색 배경) · 상태도의 `note`·상태 설명. 무시한 것은 `figure.__armaturaDiagram.ignored` 에 남는다. 색을 원문에 박아도 따라가지 않는다.

읽지 못하는 것은 `null` 이 되어 Mermaid 렌더로 간다: 노드 모양 `[[ ]]` `{{ }}` `[/ /]` `>`, 양방향·`--o` 연결, 영역에 직접 이어지는 연결, 상태도의 `<<choice>>` `<<fork>>` 와 동시 영역(`--`), 시퀀스의 `box` `create` `destroy` `link`.

### 자동 배치가 규칙을 지키는 방법

- 흐름도·상태도는 ELK(`layered`, 직각 라우팅)로 자리를 잡는다. 노드 사이 48, 층 사이 64, 결과 좌표는 4px 격자에 맞춘다. 꺾이는 곳은 반지름 8의 사분원이다.
- 한 변에 여러 연결이 닿으면 ELK 의 port 제약(`FIXED_SIDE`, 균등 분배)으로 따로 붙는다. 연결 수가 많으면 노드를 12×(수+1) 이상으로 키워 12px 간격을 지킨다. 시작·끝 점처럼 작은 노드는 변을 나눠 쓴다. 마름모·원·알약에는 끝점을 윤곽에 맞춘다.
- 라벨은 가장 긴 직선 구간부터 시험한다. 선과 8px 떨어지게(가로면 위, 세로면 옆) 놓고, 노드·다른 선·다른 라벨과 겹치면 구간을 따라 밀거나 다음 구간으로 간다. 자리가 끝내 없으면 선 위에 놓고 `__armaturaDiagram.warnings` 에 남긴다.
- 화살표를 상자보다 먼저 그린다. 노드 이름은 `font-sans` 600 13px, 한글 라벨 12px.
- 시퀀스는 라이브러리 없이 직접 계산한다. 생명선 간격은 상자 폭과 메시지·메모 라벨 폭에서 구해 4px 격자로 올린다.
- 노드 9개·연결 12개를 넘으면 그림 밑에 「노드가 많습니다 — 개요와 세부로 나눠 그리기를 권합니다」를 보인다.
- ELK 는 무겁다(약 1.5MB). 흐름도·상태도를 처음 그릴 때만 `https://cdn.jsdelivr.net/npm/elkjs@0.9.3/lib/elk.bundled.js` 를 불러오고, 시퀀스는 불러오지 않는다. 불러오지 못하면(오프라인) `null` 이라 Mermaid 렌더로 간다.

## 클래스

| 클래스 | 뜻 |
| --- | --- |
| `__node-mask` | 노드 밑에 까는 불투명 바탕. 화살표가 상자 안으로 비치지 않게 한다 |
| `__node` | 노드 상자(테두리 `text`, 바탕 `surface`). 그림자는 없다 |
| `__node--store` · `--external` · `--async` · `--focal` | 저장소(움푹한 바탕) · 외부(옅은 테두리) · 선택(점선 테두리) · 초점(`accent`) |
| `__tag` · `__tag-text` | 종류 꼬리표. 알약이 아니라 모서리 2의 사각형이고, 글자는 라틴 원문 그대로 `font-mono` 11px(대문자 변환·자간 없음). 상자는 높이 16, 너비는 글자 수 × 6.6 + 8을 4의 배수로 올린 값 |
| `__name` · `__sub` | 이름(`font-sans` 600, 12px) · 기술 보조 글자(`font-mono` 11px, 포트·URL 같은 라틴만) |
| `__edge` · `--focal` · `--link` · `--async` | 화살표 · 핵심 경로(`accent`, 2px) · 외부·API(`info`) · 선택·응답·비동기(점선 5 4) |
| `__head` · `--focal` · `--link` | 마커 속 삼각형 |
| `__label-mask` · `__label` · `--ko` · `--focal` · `--link` | 화살표 라벨과 그 마스크 |
| `__zone` · `__zone-label` | 신뢰 경계 같은 영역(점선, `surface-sunken`) |
| `__row-label` · `__rule` · `__legend-text` | 행 이름 · 가는 구분선 · 범례 글자 |

## 역할과 토큰

diagram-design의 색 역할을 이렇게 옮겼다.

| 역할 | 토큰 | 쓰임 |
| --- | --- | --- |
| paper | `surface` | 그림 바탕, 노드 바탕, 라벨 마스크 |
| paper-2 | `surface-sunken` | 영역(zone), 저장소 노드 |
| ink | `text` | 이름, 기본 노드 테두리 |
| muted | `text-2` | 기본 화살표, 보조 글자 |
| soft | `text-3` | 라틴 화살표 라벨, 영역 이름 |
| rule | `border` | 바깥 틀, 구분선 |
| rule-solid | `border-strong` | 외부·선택 노드 테두리, 꼬리표 테두리 |
| accent · accent-tint | `accent` · `accent-soft` | 초점 한두 곳. 노드 바탕은 `accent-soft`, 글자는 `accent-text` |
| link | `info` | 외부 시스템·API 화살표 |

한 테마에서 `accent`와 `info`의 색이 가까우면(기본 스타일이 그렇다) 굵기가 둘을 가른다. 핵심 경로는 2px, 외부 호출은 1.2px이고, 범례가 이 둘을 따로 보인다. 색만으로 뜻을 말하지 않는다.

## 규칙

- **초점은 한 그림에 한두 개.** 모든 상자를 강조하면 아무것도 강조되지 않는다. 노드 하나와 그에 닿는 화살표 하나가 보통이다.
- **연결선은 직각만.** 꺾이는 곳은 반지름 8의 사분원이다. 대각선은 쓰지 않는다. 선은 상자 변에 수직으로 나가고 들어가며, 모서리에서 8px 이상 떨어진 자리에 붙는다.
- **라벨은 선 위가 아니라 곁에.** 라벨 마스크와 선 사이에 6~10px 틈을 둔다. 마스크는 불투명이라 뒤의 선이 비치지 않고, 나중에 그린 노드를 덮지 않는다.
- **겹치지 않는다.** 선끼리 같은 길을 달리지 않는다. 한 변에 여러 연결이 닿으면 12px 이상 떨어진 따로 붙는 점을 쓴다. 상관없는 상자 뒤로 선을 지나가게 하지 않는다. 길이 막히면 돌아가거나 그림을 나눈다.
- **4px 격자.** 상자 위치·폭·높이·간격은 4의 배수다. 글자 크기·모서리 반지름·선 굵기는 예외다.
- **예산.** 한 그림에 상자 9개, 화살표 12개 이하. 넘으면 개요와 세부로 둘로 나눈다. 같은 표기가 반복될 때만 범례를 아래 가로 띠로 둔다.
- **접근성.** `svg`에 `role="img"`와 `aria-labelledby`, 첫 자식 `<title>`, 한 문장의 `<desc>`. 그림 밑 `<figcaption>`은 그림이 말하는 주장을 한 문장으로 쓴다. 제목·설명의 `id`는 그림마다 접두를 붙인다.
- **그림자는 없다.** 면은 테두리로 가른다.

## 한글 라벨

- 한글 이름은 12px 아래로 줄이지 않는다. 안 들어가면 이름을 줄인다.
- 화살표 라벨은 라틴이면 `font-mono` 12px 원문 그대로(`HTTPS`, `cancelReminder`), 한글이면 12px `font-sans` 500(`__label--ko`)이다. 어느 쪽도 대문자 변환·자간 넓힘이 없고, 마스크 높이는 16이다. 식별자의 대소문자가 뜻이므로 글자를 바꾸지 않는다.
- 기술 보조 글자는 번역하지 않고 라틴 그대로 둔다(`nginx :443`).
- 폭은 글자마다 센다. 한글 한 글자는 1em, 라틴·숫자·공백은 0.6em이다. 글자 폭에 여백을 더한 값을 4의 배수로 올림해 상자와 마스크 폭을 정한다. 한글 글자 수만 세면 숫자와 공백이 빠져 상자가 좁아진다.

## 관련

- 관련 부품(README 글에 나온 차례): [Mermaid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Mermaid.md), [Markdown](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Markdown.md)
- 기초 규칙(이 부품이 읽는 토큰의 쪽): [간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md), [글자](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/type.md), [모서리](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/radius.md), [색](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/color.md), [접근성](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/accessibility.md)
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
