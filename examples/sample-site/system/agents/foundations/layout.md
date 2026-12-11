# 레이아웃

Cherrie 기초 규칙. 문서 사이트 「레이아웃」 쪽(`foundations-layout.html`)의 규칙 글이다. 배치 구조와 옮기기 단계는 `docs/layout.md`에 있다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/foundations-layout.html>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/docs/foundations/layout.md>, <https://cherrie-labs.github.io/cherrie-ui/tokens.json>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx @cherrie-labs/ui add <부품 이름…>
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx @cherrie-labs/ui docs <부품>`으로도 읽는다.

React 앱은 `npm i @cherrie-labs/ui` 뒤 진입 파일에서 `import "@cherrie-labs/ui/css";`로 CSS를 한 번 불러오고 `@cherrie-labs/ui/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 부품 짝 문서마다 「불러올 파일」에 그 부품만 담은 `<link>`·`<script>` 두 줄이 있다. 부품을 여럿 쓰면 부품마다 줄을 따로 넣지 않고 한 묶음으로 합친다. 각 부품 짝 문서의 묶음 주소에서 쉼표로 가른 `gh/…` 항목을 모아 같은 항목은 한 번만 두고, CSS 는 `tokens.min.css`를 맨 앞에 두고 나머지 `css/…`를 파일 이름 차례로, JS 는 `js/00-core.min.js`, `icons/…`(이름 차례), `js/01-icons.min.js`, 나머지 `js/…`(파일 이름 차례) 순으로 잇는다. 한 주소가 8,000자를 넘으면 차례를 지킨 채 두 주소로 나눠 `<link>`·`<script>`를 한 줄씩 더 둔다. CSS 와 JS 를 한 주소에 섞지 않는다(jsDelivr 가 400 을 돌려준다). 문서 사이트 [시작하기](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/getting-started.md)의 「쓰는 부품만 불러오기」 칸이 같은 규칙으로 주소를 만든다. 부품마다 쓰는 파일 목록은 <https://cherrie-labs.github.io/cherrie-ui/dist/parts.json>의 `components`다. 전체 압축판은 CSS 42.4KB · JS 168.7KB(brotli)이다.

묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx @cherrie-labs/ui add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Cherrie: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [Cluster](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Cluster.md), [Container](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Container.md), [Divider](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Frame.md), [Grid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Grid.md), [Lines](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Lines.md), [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md), [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Section.md), [Stack](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stack.md), [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `@cherrie-labs/ui/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 규칙

`docs/foundations/layout.md` 그대로다.

## 배치

- **새 화면의 큰 칸은 영역 틀(`Frame`)과 폭 선(`Lines`)으로 짠다.** 접기·스크롤·붙기·겹침 순서는 영역 틀이, 쪽 여백과 본문 최대 폭은 폭 선이 한 번만 계산한다. 가장 가까운 조립 예시(`examples/layouts/`)를 복사해 시작하고, 배치마다 CSS를 새로 쓰지 않는다. 구조와 옮기기 단계는 `docs/layout.md`에 있다. `AppShell`·`Page`·`Container`는 옮기기가 끝날 때까지 그대로 쓸 수 있다.
- 폭 기준은 `bp-sm`(640px)·`bp-md`(768px)·`bp-lg`(1024px)·`bp-xl`(1280px)이다. Tailwind v4 기본값과 같다. 기본 스타일은 데스크톱 업무 화면을 먼저 짜고, 고객용 제품은 휴대폰부터 짠다.
- 본문 영역은 `content-max`(1200px)에서 멈춘다. `AppShell`이 기본으로 그렇게 둔다. 480px 미만에서 대화상자는 아래에서 올라오는 시트(`cherrie-overlay--sheet`)가 된다.
- 내용을 접어 숨기지 않는 것이 기본이다. 훑기 좋게 하려면 소제목과 개요 목록을 쓴다.
- 묶음 간격은 요소마다 margin을 주지 않고 부모의 `gap`으로 준다.
- **640px 미만에서 목록·표·요약 묶음은 화면 끝까지 붙는다.** 표 감싸개(`cherrie-table-wrap`)·카드 목록(`cherrie-list--card`)·한 면 요약 묶음(`cherrie-stat-group--joined`)이 좌우 테두리·모서리를 버리고 쪽 여백(`--cherrie-page-gutter`)만큼 밖으로 나간다. 위·아래 선만 `border-subtle`로 남고 바탕은 페이지 바탕 `bg`다. 행 안쪽 여백이 쪽 여백(16)과 같아져, 행 글자가 쪽 제목과 같은 선(x=16)에서 시작한다. 넓은 화면에서는 지금처럼 상자다.
  - 예외: 카드·대화상자·서랍·시트·팝오버·앱 틀 상세 안은 붙지 않는다. 요금제 카드처럼 상자 자체가 뜻인 것도 상자로 남긴다. 그런 자리에는 요소나 조상에 `data-bleed="off"`를 단다.
  - 테두리 알림(`cherrie-alert--outline`)은 상자 대신 옅은 상태색 띠로 끝까지 붙는다. 띠 색이 알림이라는 뜻을 남기고, 본문 글자가 쪽 제목과 같은 선에서 시작한다.
  - 목록 위 쪽 안 분할 선택(`cherrie-segmented`)이 넘치면 화면 끝까지 밀리고 오른쪽 끝 24px를 흐린다. 표·목록과 같은 예외를 따라, 앱 틀 상세 안이나 `data-bleed="off"` 안에서는 밀리지 않는다.
  - 쪽 여백(`--cherrie-page-gutter`)은 사이트 밀도가 정한다. `AppShell` 본문·`Container`·쪽 틀(`cherrie-page`)이 이 값을 읽는다. TopNav 아래 본문은 `<main class="cherrie-page">`로 감싼다. 제품 CSS에서 `--cherrie-page-gutter`를 다시 선언하지 않는다.
- 좁은 폭 규칙은 부품 기본값에 들어 있다. 부품 안의 배치는 컨테이너 쿼리로 자기 폭을 보고 바뀌고, `:root` 토큰처럼 컨테이너로 바꿀 수 없는 것만 화면 폭 `@media`를 쓴다. 좁은 폭에서 모양이 바뀌는 부품은 390px에서 무엇이 바뀌는지를 자기 README에 적었다. 목록 화면을 390px에서 짜는 법은 `patterns.md`의 「390px 목록 화면」이다.

## 정렬 — 선을 잇는다

- **세로선:** 상단 막대의 제목과 본문의 제목은 같은 세로선에서 시작한다. `AppShell`의 상단 막대와 본문은 같은 좌우 여백 식을 쓴다.
- **한 사이트의 시작선은 하나다.** 상단 막대 상표와 모든 쪽의 제목이 같은 x에서 시작한다. `TopNav`·`Container`·`AppShell`·`cherrie-page`가 같은 식(`max(page-gutter, (100% − content-max) ÷ 2)`)으로 좌우 여백을 준다. 1440px `TopNav` 사이트에서는 x=120이다.
- **상자 밖 덩어리의 글자는 덩어리 끝에서 시작한다.** 테두리·바탕 없이 절 안에 놓인 목록·묶음 머리·작은 빈 상태·밑줄 탭은 안쪽 여백을 두지 않아, 행 글자·아이콘·첫 탭 글자가 절 제목과 같은 x에 선다. 서랍·대화상자·상세 칸 본문 안도 같다. 안쪽 여백은 테두리 상자(카드 목록·카드·팝오버·메뉴) 안에서만 둔다.
- **보이는 시작으로 맞춘다.** 시작선에 서는 것은 상자 가장자리가 아니라 보이는 첫 모양이다. 바탕 없는 단추(아이콘 도구 단추, 테두리 없는 토글)가 줄 맨 앞에 오면 `cherrie-flush-start`로 아이콘의 왼쪽 끝을 시작선에 세운다. 바탕·테두리 있는 단추는 테두리가 곧 시작이다.
- **끝선은 하나다.** 한 칸 안의 읽는 글·쪽 머리 설명·목록·표·격자·도구 줄·폼은 모두 칸 끝에서 멈춘다. 글이 `measure`에서 따로 끊기고 표·미리보기만 칸 끝까지 가면 한 쪽의 오른쪽 끝선이 들쭉날쭉하다(문서 사이트 1440px: 본문 칸 848 안에서 문단만 680에서 끊겨 168px 빔). 한 줄 길이는 글 묶음이 아니라 칸의 폭으로 정한다. 폭 선의 `data-span="text"`는 랜딩 첫 화면의 제목 묶음처럼 그 덩어리만 좁게 세우는 예외 쪽에만 쓴다. 한 열 폼처럼 좁은 내용만 있는 쪽은 칸을 억지로 채우지 않고 쪽 전체를 가운데 한 열(`.cherrie-page[data-width="narrow"]`, 폭 `measure`)로 두어 좌우 여백을 같게 한다. 상자 안에서 한쪽만 비는 배치는 어느 경우에도 두지 않는다. 표에서 남는 폭을 가질 열은 하나다: 숫자·날짜·상태(배지 하나)·꺾지 않는 칸은 내용 폭(`width: 1%`)이고, 글 열이 둘 이상이면 하나의 열 머리에 `cherrie-table__primary`를 단다. 본문 폭보다 넓은 쪽(`data-width="full"`)에서는 남는 폭을 열마다 나눈다.
- **옆 칸은 본문에 붙인다.** 목차·요약 칸은 본문 오른쪽 끝에서 `gap-aside`만큼 떨어진 자리에 둔다(`.cherrie-page[data-frame="read"]`). 묶음은 시작선에 붙이고, 읽는 사이트는 `data-width="read"`로 사이트 폭을 묶음 폭까지 줄인다.
- **가로선:** 사이드바 이름 줄·상단 막대·서랍 머리·떠 있는 창의 머리는 같은 높이(56px)에 아래 선을 둔다. 화면을 가로지르는 선이 하나로 이어진다.
- **끝 맞추기:** 나란한 카드는 높이를 맞추고, 큰 숫자·링크 줄·발은 바닥에 붙인다(`cherrie-card__end`, `cherrie-card__foot`). 내용 길이가 달라도 숫자들이 한 수평선에 놓인다.
- **머리 한 줄:** 표·목록 위의 절 제목과 거르기·정렬은 한 줄에 둔다(제목 왼쪽, 도구 오른쪽). 제목 줄과 도구 줄을 따로 쌓지 않는다.
- **성격이 다르면 간격도 다르다:** 한 줄의 도구는 찾기·거르기·정렬과 동작(내보내기·만들기)으로 묶는다. 묶음 안은 4~8, 묶음 사이는 16 이상, 동작은 오른쪽 끝이다(`FilterBar`). 같은 모양의 상자가 같은 간격으로 이어지면 한 묶음으로 읽힌다.
- **최대 폭:** 본문은 `content-max`에서 멈추고 가운데에 놓인다. 넓은 화면에서 표의 열 사이가 벌어지지 않는다. 열이 7개 이상인 업무 목록 쪽은 `.cherrie-page[data-width="full"]`로 그 쪽만 폭 제한을 푼다.
- 숫자 열은 오른쪽 정렬·`tabular-nums`, 숫자와 단위는 기준선(baseline)으로 맞춘다.
- **키·값, 라벨·글처럼 옆으로 놓인 글은 기준선으로 맞춘다.** 가운데 맞춤은 한쪽에 단추·배지가 들어와 줄이 커지는 순간 어긋난다. 글줄 안에 놓이는 작은 단추(복사·편집)와 배지는 위아래 음수 여백으로 줄 높이를 키우지 않는다.

## 덜 그리기 — 업무용 대시보드

회색 화면이 깔끔하게 읽히는 것은 토큰보다 **화면에 그리는 요소의 개수**에서 온다. 정보가 많은 업무용 화면(상황판·관리 콘솔)은 아래를 기본으로 한다.

- 큰 막대는 화면 맨 위에 하나만 둔다(`StatusBar --lg` 또는 `Progress`). 표에는 진행 열의 작은 막대만, 요약 타일에는 숫자만 둔다.
- 단추·변화량 글자 옆에 덧붙이는 장식 아이콘은 뺀다. 아이콘은 글자를 대신할 때(아이콘만 있는 단추, 상태 아이콘)와 사이드바 메뉴처럼 훑을 때 자리를 잡아 주는 곳에 쓴다.
- 표는 테두리 하나로 감싼다. 행마다 테두리를 두르지 않는다.
- 묶음은 간격(`gap-block`·`gap-section`, `compact` 12/24 · `regular` 16/32)과 절 제목으로 나눈다. 구분선은 화면 머리·사이드바처럼 영역이 바뀌는 곳에만 긋는다.
- 접지 않는다. 아코디언·더보기 뒤에 내용을 숨기지 않고, 훑기 좋게 하려면 절 제목과 개요 목록을 쓴다.

## 토큰

이 쪽 묶음의 토큰 31개다. CSS 에서는 `var(--cherrie-<이름>)`으로 읽는다. 원천은 <https://cherrie-labs.github.io/cherrie-ui/tokens.json>.

| 토큰 | 값 | 쓰임 |
| --- | --- | --- |
| `control-xs` | `28px` | 가장 작은 단추·필터 칩 높이. 업무용 대시보드처럼 조작 요소가 많은 화면에서 쓴다. |
| `control-sm` | `32px` (손가락 화면 `36px`) | 작은 단추·입력 칸 높이(표 안, 도구 막대). 손가락 화면(`pointer: coarse`)에서는 36px. |
| `control-md` | `40px` (손가락 화면 `44px`) | 기본 단추·입력 칸·선택 상자 높이. 손가락 화면(`pointer: coarse`)에서는 44px. |
| `control-lg` | `48px` | 큰 단추 높이(모바일 주 동작). 손가락 누름 영역의 최소값이기도 하다. |
| `bar` | `56px` | 머리 막대 높이. 앱 틀 상단 막대·상단 내비게이션·서랍 머리·휴대폰 메뉴 머리·사이드바 상호 줄이 모두 이 값이라, 나란히 놓여도 아래 선과 제목 줄이 맞는다. 선은 막대 안쪽 맨 아래 1px다. |
| `icon-sm` | `16px` | 단추·입력 칸 안 아이콘. |
| `icon-md` | `20px` | 기본 아이콘·알림 상자 아이콘. |
| `icon-lg` | `24px` | 헤더·내비게이션 아이콘. |
| `content-max` | `1200px` | 본문 영역 최대 폭. |
| `measure` | `680px` | 읽는 글 한 줄의 최대 폭. 읽는 글·한 열 폼·쪽 머리 설명이 이 폭에서 멈춘다. 밀도와 무관하다. |
| `prose-max` | `var(--cherrie-measure)` | `measure`의 옛 이름. 새 CSS는 `measure`를 읽는다. |
| `side-width` | `240px` | 왼쪽 탐색, 오른쪽 목차·옆 칸의 폭. |
| `wide-max` | `1680px` | 넓은 본문 폭. 본문 최대 폭에 옆 칸 둘을 더한 값(1200 + 240 × 2)이다. 열이 많은 표처럼 본문 폭보다 넓게 펼치는 쪽의 상한이다. 폭 선 `data-max="wide"`가 읽는다. `content-max`를 바꾸는 제품은 이 값도 같이 바꾼다. |
| `sub-width` | `360px` | 영역 틀의 둘째 칸(`sub`) 폭. 메일 목록·하위 탐색. |
| `aside-width` | `320px` | 영역 틀의 옆 칸(`aside`) 폭. 상세·속성 칸. 읽는 쪽의 목차 칸은 `side-width`다. |
| `drawer-width` | `288px` | 좁은 폭에서 탐색 칸이 서랍으로 열릴 때의 폭. 화면이 더 좁으면 86vw에서 멈춘다. |
| `field-short` | `120px` | 내용이 짧은 입력 칸의 폭. 우편번호·수량·연도. |
| `field-medium` | `240px` | 중간 길이 입력 칸의 폭. 전화번호·날짜·금액. |
| `z-stick` | `10` | 붙는 요소(`data-stick`: 표 머리·목차·폼 옆 요약). 영역 틀의 영역 하나 안에서만 겨룬다. |
| `z-head` | `20` | 영역 틀의 위·아래 줄(`head`·`foot`). 본문 영역 안의 어떤 붙는 요소보다 위다. |
| `z-panel` | `30` | 좁은 폭에서 본문 칸 위에 겹쳐 서는 옆 칸(`data-fold="over"`). |
| `z-sticky` | `100` | 붙어 있는 머리 줄·표 머리. |
| `z-dropdown` | `200` | 메뉴·선택 목록. |
| `z-overlay` | `300` | 대화상자·서랍 뒤의 막. |
| `z-modal` | `310` | 대화상자·서랍. |
| `z-toast` | `400` | 토스트. 대화상자 위에도 보인다. |
| `z-tooltip` | `500` | 툴팁. 가장 위. |
| `bp-sm` | `640px` | 이보다 좁으면 휴대폰 크기 화면이다(`max-width: 639.98px`). 한 열로 쌓는다. |
| `bp-md` | `768px` | 태블릿 세로. 사이드바를 서랍으로 바꾼다. |
| `bp-lg` | `1024px` | 데스크톱. 사이드바를 고정한다. |
| `bp-xl` | `1280px` | 넓은 화면. 본문은 `content-max`에서 멈춘다. |

## 관련

- README가 `docs/foundations/layout.md`를 부르는 부품: [Accordion](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Accordion.md)
- 다른 기초 규칙: [색](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/color.md), [글자](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/type.md), [간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md), [모서리](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/radius.md), [그림자](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/shadow.md), [움직임](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/motion.md), [아이콘](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/icons.md), [접근성](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/accessibility.md)
- 원칙: [원칙](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/principles.md) · 시작하기: [시작하기](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/getting-started.md)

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

브라우저나 웹을 쓸 수 없어 위 번호 가운데 돌리지 못한 것이 있으면, 그 대신 글로 대조한다. 쓴 `cherrie-` 클래스가 모두 이 문서나 관련 짝 문서에 나오는지, `style`과 `<style>`의 색·간격이 모두 `var(--…)`인지, 글자 없는 단추에 `aria-label`이 있는지 본다. 돌리지 못한 확인은 결과 보고에 적는다.
