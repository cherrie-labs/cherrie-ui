# 간격과 밀도

Cherrie 기초 규칙. 문서 사이트 「간격과 밀도」 쪽(`foundations-space.html`)의 규칙 글이다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/foundations-space.html>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/docs/foundations/space.md>, <https://cherrie-labs.github.io/cherrie-ui/tokens.json>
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

`docs/foundations/space.md` 그대로다.

## 간격 — 그릇이 정한다

- 간격은 원시 값(`space-*`)이 아니라 역할 토큰에서 고른다. 역할은 요소가 어느 그릇 안에 있느냐로 정해진다. 항목 안 낱말과 아이콘 사이는 `space-4`, 한 항목의 두 줄 사이 `gap-tight`, 줄 안 `gap-item`, 상자 안 `gap-group`, 절 안 `gap-block`, 쪽 안 `gap-section`이다.
- **묶음 안은 가깝게, 묶음 사이는 멀게.** 절 안 덩어리 사이(`gap-block`)와 쪽 안 덩어리 사이(`gap-section`)는 모든 밀도와 모든 폭에서 1:2다. 두 값이 비슷하면 모든 것이 고르게 떠서 답답해 보인다. 그래서 절 제목 아래(`gap-block`)는 절 위(`gap-section`)보다 좁다.
- 한 그릇 안의 형제 사이는 한 값이다. 요소마다 margin을 주지 않고 부모의 `gap`으로 준다. 쪽의 위·아래·좌우 여백과 큰 덩어리 사이는 쪽 틀(`cherrie-page`)이 준다(`Page`).
- 카드·타일 안쪽은 `pad-box-block`·`pad-box-inline`, 표·목록 행의 위아래는 `pad-row-block`이다. 행의 첫 칸 왼쪽과 끝 칸 오른쪽은 `pad-box-inline`이라 카드 안 글자와 표 안 글자가 같은 선에서 시작한다.
- 부품 안쪽의 고정 치수(배지 안쪽, 메뉴 항목 높이)만 `space-*`를 직접 쓴다. 화면을 조립하는 CSS는 `space-16` 이상을 직접 쓰지 않는다. `scripts/check_spacing.py`가 샘플 사이트에서 이 자리를 센다.

## 밀도 — 사이트 성격에 맞춘다

- 사이트 최상위 요소에 `data-density`를 단다. 값은 `compact`(촘촘)·`regular`(보통, 기본값)·`spacious`(여유) 셋이다.
- 행을 훑고 고치는 업무 화면은 `compact`, 문서와 소비자 앱은 `regular`, 읽는 글과 랜딩은 `spacious`다.

  | | `compact` | `regular` | `spacious` |
  | --- | --- | --- | --- |
  | 절 안 / 쪽 안 간격 | 12 / 24 | 16 / 32 | 24 / 48 |
  | 쪽 위 여백(`page-pad-top`) | 24 | 32 | 48 |
  | 쪽 좌우 여백(`page-gutter`) | 24 | 32 | 32 |
  | 카드 안쪽(위아래 · 좌우) | 16 · 20 | 20 · 20 | 24 · 24 |
  | 표 행 높이(`row-h`) | 33 | 45 | 55 |
  | 조작 요소 기본 높이 / 행 안 | 32 / 28 | 40 / 32 | 40 / 32 |
  | 기본 본문 / 읽는 글 | 14 / 14 | 14 / 16 | 16 / 17 |
  | 쪽 / 절 / 카드 제목 | 20 / 15 / 14 | 26 / 17 / 15 | 36 / 20 / 17 |
  | 본문 ↔ 옆 칸(`gap-aside`) | 32 | 48 | 64 |
  | 띠 위아래(`band-pad`) | 48 | 64 | 96 |

- 본문 폭(`content-max` 1200)과 읽는 폭(`measure` 680)은 밀도와 무관하다.
- 사이트 하나에 밀도 하나다. 다른 밀도는 네 경우에만 둔다. `spacious` 쪽 안의 폼·표·가격 견줌표는 `regular` 섬, 제품 화면을 보여 주는 판은 그 제품의 밀도, `regular` 쪽의 긴 데이터 표 하나는 `cherrie-table--compact`, 사용자가 행 높이를 고르는 표는 고른 변형이다. 섬은 테두리나 바탕이 있는 상자에 단다.
- `compact` 사이트에서는 `cherrie-btn--sm`·`cherrie-table--compact`를 적지 않는다. 행 안의 단추에도 크기 변형을 적지 않는다. 행이 조작 요소 크기를 정한다.
- 768px 미만에서는 쪽 좌우 16, 카드 안쪽 16으로 모인다. 손가락 화면과 640px 미만에서는 글자 조작 요소와 행이 44px 이상이 된다. 44px 규칙은 밀도보다 먼저다.
- 제품 CSS가 역할 토큰 값을 다시 선언하지 않는다. 맞는 단계가 없으면 이 저장소의 `tokens.json`을 고친다. 샘플 사이트에서 다시 선언하면 `scripts/check_spacing.py`가 실패한다.

## 토큰

이 쪽 묶음의 토큰 43개다. CSS 에서는 `var(--cherrie-<이름>)`으로 읽는다. 원천은 <https://cherrie-labs.github.io/cherrie-ui/tokens.json>.

| 토큰 | 값 | 쓰임 |
| --- | --- | --- |
| `space-0` | `0px` | 붙여 쌓는 자리(버튼 묶음의 이음매). |
| `space-2` | `2px` | 아이콘과 배지 숫자 사이처럼 가장 좁은 틈. |
| `space-4` | `4px` | 아이콘과 글자 사이·배지 안쪽 세로. |
| `space-6` | `6px` | 칩·배지 안 점과 글자 사이. |
| `space-8` | `8px` | 단추 사이·칩 사이·작은 카드 안 요소 사이. |
| `space-10` | `10px` | 목록 행 안 열 사이. |
| `space-12` | `12px` | 단추 가로 안쪽 여백(sm)·목록 행 세로 여백. |
| `space-16` | `16px` | 대화상자 안 요소 사이, 서랍 바닥 위아래 여백. |
| `space-20` | `20px` | 단추 가로 안쪽 여백(lg). |
| `space-24` | `24px` | 대화상자·서랍 본문 안쪽 여백, 빈 상태 좌우 여백. |
| `space-32` | `32px` | 명령 팔레트 빈 결과 위아래 여백, 대화상자·바닥 시트가 화면 끝과 띄우는 높이. |
| `space-40` | `40px` | 바닥 시트 손잡이 폭. |
| `space-48` | `48px` | 빈 상태 상자의 세로 여백, 명령 팔레트 찾기 줄 높이. |
| `space-64` | `64px` | 명령 팔레트 위 여백의 상한, `DoDont` 그림 칸 최소 높이(× 2). |
| `space-96` | `96px` | `spacious` 밀도의 띠 안쪽 위아래 여백(`band-pad`). |
| `gap-tight` | compact `{space-4}` · regular `{space-4}` · spacious `{space-8}` | 한 항목을 이루는 두 줄 사이. 제목과 설명, 이름표와 입력 칸, 목록 행의 제목과 메타. |
| `gap-item` | compact `{space-8}` · regular `{space-8}` · spacious `{space-12}` | 한 줄에 나란한 요소 사이. 단추와 단추, 칩과 칩. |
| `gap-group` | compact `{space-8}` · regular `{space-12}` · spacious `{space-16}` | 테두리나 면으로 묶인 상자 안의 세로 줄 사이. 카드 안 머리·본문·발, 글 제목과 그 아래 첫 문단. |
| `gap-block` | compact `{space-12}` · regular `{space-16}` · spacious `{space-24}` | 절 안의 덩어리 사이. 절 머리와 본문, 도구 줄과 표, 카드와 카드, 폼 칸과 칸, 문단과 문단. |
| `gap-section` | compact `{space-24}` · regular `{space-32}` · spacious `{space-48}` | 쪽 안의 큰 덩어리 사이. 쪽 머리와 첫 덩어리, 절과 절, 폼 묶음과 묶음, 큰 열과 큰 열. 모든 밀도와 폭에서 `gap-block`의 2배다. |
| `gap-aside` | compact `{space-32}` · regular `{space-48}` · spacious `{space-64}` | 읽는 본문과 옆 칸(목차·요약 칸) 사이. |
| `page-pad-top` | compact `{space-24}` · regular `{space-32}` · spacious `{space-48}` | 쪽 위 여백. 상단 막대 아래에서 쪽 머리까지. |
| `page-pad-bottom` | compact `{space-32}` · regular `{space-48}` · spacious `{space-64}` | 쪽 아래 여백. 마지막 덩어리 아래에서 쪽 끝까지. |
| `page-gutter` | compact `{space-24}` · regular `{space-32}` · spacious `{space-32}` | 쪽 좌우 여백. 시작선과 쪽 끝선을 정한다. 640px 미만에서 표·목록·요약 묶음이 화면 끝까지 붙을 때 이 값만큼 음수 여백을 쓰고, 행 글자가 쪽 제목과 같은 선에 선다. |
| `band-pad` | compact `{space-48}` · regular `{space-64}` · spacious `{space-96}` | 화면 폭 띠(랜딩의 구역)의 안쪽 위아래 여백. |
| `pad-box-block` | compact `{space-16}` · regular `{space-20}` · spacious `{space-24}` | 카드·요약 타일·판·알림 상자의 안쪽 위아래 여백. |
| `pad-box-inline` | compact `{space-20}` · regular `{space-20}` · spacious `{space-24}` | 카드·요약 타일·판·알림 상자의 안쪽 좌우 여백. 표 첫 칸 왼쪽·끝 칸 오른쪽과 목록 행 좌우도 이 값이라 카드 안 글자와 표 안 글자가 같은 선에서 시작한다. |
| `pad-row-block` | compact `{space-6}` · regular `{space-12}` · spacious `{space-16}` | 표·목록 행의 위아래 여백. 보조 줄이 있는 두 줄 행이 이 값을 쓴다. |
| `control-h` | compact `{control-sm}` · regular `{control-md}` · spacious `{control-md}` | 크기 변형을 적지 않은 글자 단추·입력 칸·선택 상자·분할 선택·토글 단추의 높이. |
| `control-icon` | compact `{control-sm}` · regular `{control-md}` · spacious `{control-md}` | 크기 변형을 적지 않은 아이콘 단추의 보이는 크기. 누를 영역은 `::after`로 44px까지 넓힌다. |
| `control-h-row` | compact `{control-xs}` · regular `{control-sm}` · spacious `{control-sm}` | 표·목록 행 안에 놓인 조작 요소의 높이. 행 높이(`row-h`)를 넘지 않는다. |
| `row-h` | compact `33px` · regular `45px` · spacious `55px` | 한 줄 표·목록 행의 높이(아래 선 1px 포함). 글자만 있는 행과 행 안에 조작 요소가 있는 행이 같은 높이다. |
| `copy-body` | compact `body` · regular `body` · spacious `body-lg` | 화면 기본 본문(`cherrie-text`, 폼 설명). |
| `copy-prose` | compact `body` · regular `body-lg` · spacious `body-xl` | 읽는 글(`cherrie-prose`). |
| `copy-lead` | compact `body` · regular `body` · spacious `body-xl` | 쪽 머리 설명(`cherrie-heading__desc`), 띠 소개 문단. |
| `copy-cell` | compact `body-sm` · regular `body-sm` · spacious `body` | 표 칸, 목록 메타. |
| `copy-card` | compact `body-sm` · regular `{'style': 'title', 'weight': 400}` · spacious `body-lg` | 카드 본문(`cherrie-card__body`). |
| `heading-page` | compact `heading-2` · regular `heading-1` · spacious `display` | 쪽 제목 h1, 띠 제목. |
| `heading-section` | compact `section-title` · regular `title-lg` · spacious `heading-2` | 절 제목(`cherrie-section__title`). |
| `heading-card` | compact `{'style': 'label', 'weight': 600}` · regular `title` · spacious `title-lg` | 카드 제목(`cherrie-card__title`). |
| `heading-prose-2` | compact `heading-2` · regular `heading-2` · spacious `heading-1` | 읽는 글 h2. |
| `heading-prose-3` | compact `heading-3` · regular `title-lg` · spacious `heading-2` | 읽는 글 h3. |
| `read-max` | 합: `{measure}` + `gap-aside` + `{side-width}` | 읽는 사이트의 본문 폭. `<html data-width="read">`가 `content-max`로 쓴다. |

## 관련

- 다른 기초 규칙: [색](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/color.md), [글자](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/type.md), [모서리](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/radius.md), [그림자](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/shadow.md), [움직임](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/motion.md), [아이콘](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/icons.md), [레이아웃](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/layout.md), [접근성](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/accessibility.md)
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
