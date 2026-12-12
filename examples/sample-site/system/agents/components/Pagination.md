# Pagination

Cherrie 컴포넌트(분류: 탐색). 긴 목록을 쪽으로 나눠 넘기는 단추 묶음. 쪽 번호형과, 건수 글자와 이전·다음만 두는 작은 형이 있다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/component.html?name=Pagination>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/components/Pagination/README.md>, <https://cherrie-labs.github.io/cherrie-ui/components/Pagination/preview.html>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx @cherrie-labs/ui add Pagination
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx @cherrie-labs/ui docs <부품>`으로도 읽는다.

React 앱은 `npm i @cherrie-labs/ui` 뒤 진입 파일에서 `import "@cherrie-labs/ui/css";`로 CSS를 한 번 불러오고 `@cherrie-labs/ui/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 8개(토큰 포함)와 스크립트 5개 · 아이콘 2개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 8.3KB · JS 약 25.0KB다(전체 압축판은 CSS 42.4KB · JS 151.5KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/cherrie-labs/cherrie-ui/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/tokens.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/00-base.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/button.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/cluster.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/icon.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/pagination.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/stack.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/00-core.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/caret-left.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/caret-right.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-runtime.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-pagination.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-start.min.js"></script>
```

이 묶음에 든 아이콘: `caret-left`, `caret-right`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx @cherrie-labs/ui add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Cherrie: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `button.css`, `cluster.css`, `icon.css`, `pagination.css`, `stack.css`, `zz-reduced-motion.css`. 전용 스크립트: `h-pagination.js`, `h-runtime.js`, `h-start.js`. 아이콘: `caret-left`, `caret-right`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [Cluster](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Cluster.md), [Container](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Container.md), [Divider](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Frame.md), [Grid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Grid.md), [Lines](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Lines.md), [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md), [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Section.md), [Stack](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stack.md), [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `@cherrie-labs/ui/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 표나 목록이 한 화면에 다 들어가지 않고, 사용자가 몇 번째 쪽인지 알아야 할 때 쓴다.
- 쪽 번호형은 데스크톱 표에, 작은 형(`cherrie-pagination--compact`)은 좁은 패널과 휴대폰에 쓴다.

### 쓰지 않을 때

- 끝없이 이어 읽는 목록에는 쓰지 않는다. 「더 보기」 단추를 쓴다.

## 마크업

```html
<nav class="cherrie-pagination" data-cherrie="pagination"
     data-total="12" data-page="5" aria-label="쪽 넘김"></nav>

<nav class="cherrie-pagination cherrie-pagination--compact" data-cherrie="pagination"
     data-count="1284" data-size="20" aria-label="쪽 넘김"></nav>
```

- `data-total`은 전체 쪽 수, `data-page`는 현재 쪽(1부터)이다. 스크립트가 안쪽 단추를 그린다.
- `data-count`(전체 건수)와 `data-size`(한 쪽 건수)를 주면 작은 형이 된다. 「1–20 / 1,284건」 글자는 스크립트가 센다.
- 이전·다음은 `cherrie-btn--secondary cherrie-btn--sm`이다. 첫 쪽의 「이전」, 끝 쪽의 「다음」은 `disabled`다.
- 현재 쪽은 `aria-current="page"`, `accent-soft` 바탕에 `accent-text` 글자다. 숫자는 `tabular-nums`다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. 이름(`aria-label`)처럼 내용에 따라 달라지는 속성은 위 「마크업」과 같게 준다. 부위를 잇는 `id`·`aria-controls`·`aria-labelledby`와 상태 속성(`aria-selected`·`aria-expanded`·`aria-sort`)은 부품이 스스로 단다. 손으로 준 것이 있으면 그것을 쓰므로, 상태 속성을 직접 적으면 그 값에 묶인다. 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

서버 구성요소를 쓰는 프레임워크(Next.js App Router)에서는 이 코드를 첫 줄에 `"use client"`를 적은 파일에 둔다. 서버 구성요소 파일에서는 `Pagination.Root` 같은 점 표기가 `undefined`가 되어 빌드가 「Element type is invalid」로 실패한다. 서버 구성요소 파일에서 바로 쓰려면 부품별 경로 `@cherrie-labs/ui/react/pagination`에서 부위를 이름 붙은 내보내기로 가져온다(`<Pagination.Root>` → `<PaginationRoot>`). 두 꼴의 예는 [헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md) 「서버 구성요소에서 쓰기」에 있다.

```jsx
import { Pagination } from "@cherrie-labs/ui/react";

<Pagination>
  <Pagination.Root>…</Pagination.Root>
</Pagination>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<Pagination.Root>` | `nav` | `cherrie-pagination` | 없음 | 안은 헤드리스가 그린다(data-total·data-page, 건수형은 data-count·data-size) |

공급자(`<Pagination>`)는 DOM을 그리지 않고 상태를 쥔다.

- 제어 값: `page` · `defaultPage` · `onPageChange`. 값 prop(`page`)을 주면 제어 모드이고, 사용자가 조작하면 요청만 온다(`onPageChange`).
- 옵션: `total?: number` · `count?: number` · `size?: number`
- 명령형 API: `set()` · `get()`. 공급자 `apiRef`로 받거나 공급자 안에서 `Pagination.useApi()`로 읽는다.
- 사건: 이 문서의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).
- 모양 없이 행동만 쓰려면 `Pagination.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 [헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md)에 있다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://cherrie-labs.github.io/cherrie-ui/components/Pagination/preview.html?example=<이름>`을 연다.

### 쪽 번호

누르면 그 쪽으로 넘어간다 (12쪽 중)

```html
<nav class="cherrie-pagination" data-cherrie="pagination" data-total="12" data-page="5" aria-label="쪽 넘김" id="pg-main"></nav>
```

### 첫 쪽

「이전」이 꺼진다

```html
<nav class="cherrie-pagination" data-cherrie="pagination" data-total="12" data-page="1" aria-label="쪽 넘김"></nav>
```

### 작은 변형

건수 글자와 이전·다음만

```html
<nav class="cherrie-pagination cherrie-pagination--compact" data-cherrie="pagination" data-count="1284" data-size="20" aria-label="쪽 넘김"></nav>
```

### 고정 마크업

스크립트 없이

```html
<nav class="cherrie-pagination" aria-label="쪽 넘김">
  <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" disabled><i class="cherrie-icon" data-icon="caret-left"></i>이전</button>
  <ul class="cherrie-pagination__list">
    <li>
      <button type="button" class="cherrie-pagination__page" aria-current="page" aria-label="1쪽">1</button>
    </li>
    <li>
      <button type="button" class="cherrie-pagination__page" aria-label="2쪽">2</button>
    </li>
    <li>
      <button type="button" class="cherrie-pagination__page" aria-label="3쪽">3</button>
    </li>
  </ul>
  <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">다음<i class="cherrie-icon" data-icon="caret-right"></i></button>
</nav>
```

### 전체 쪽 수 바꾸기

거르기로 12쪽이 3쪽이 되면 현재 5쪽이 마지막 쪽으로 당겨진다

```html
<div class="cherrie-stack cherrie-stack--12">
  <nav class="cherrie-pagination" data-cherrie="pagination" data-total="12" data-page="5" aria-label="쪽 넘김(거르기)" id="pg-filtered"></nav>
  <div class="cherrie-cluster cherrie-cluster--8 cherrie-cluster--center">
    <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" id="pg-filter">거르기 적용(3쪽)</button>
    <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" id="pg-reset">되돌리기(12쪽)</button>
  </div>
</div>
<script>
  document.getElementById("pg-filter").addEventListener("click", () => Cherrie.get("pg-filtered").set({ total: 3 }));
  document.getElementById("pg-reset").addEventListener("click", () => Cherrie.get("pg-filtered").set({ total: 12 }));
</script>
```

## 소비자가 주는 것

- 전체 쪽 수(또는 건수와 쪽 크기)와 현재 쪽. 거르기로 바뀌면 `set(el, { total, page })`로 다시 준다.
- `cherrie-pagination:change`를 받아 해당 쪽의 데이터를 불러와 그리는 코드.
- `aria-label`.

## 해야 할 것

- 건수는 천 단위 쉼표로 쓴다(`1,284건`).
- 쪽을 바꾸면 표나 목록 영역의 스크롤을 위로 올리고, 바뀐 사실을 `aria-live` 영역에 알린다.
- 전체가 한 쪽이면 묶음 자체를 숨긴다.

```html
<nav class="cherrie-pagination cherrie-pagination--compact" data-cherrie="pagination" data-count="1284" data-size="20" aria-label="쪽 넘김"></nav>
```

## 하지 말 것

- 끝 쪽에서 「다음」을 흐리게(`opacity`) 만들지 않고 `disabled`로 둔다.
- 쪽 번호를 열 개 넘게 펼치지 않는다.
- 현재 쪽을 색만으로 알리지 않는다. `aria-current`와 굵기가 함께 간다.

```html
<div class="cherrie-cluster cherrie-cluster--8">
  <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">이전</button>
  <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" style="opacity: .4">다음</button>
</div>
```

## 좁은 폭

### 좁은 폭과 넘침

- 쪽 넘김은 한 줄이다(줄바꿈 없음). 자기 폭이 420px보다 좁으면 쪽 번호 목록을 숨기고 「3 / 60」 위치(`cherrie-pagination__summary cherrie-pagination__position`, 화면 낭독은 「60쪽 중 3쪽」)와 이전·다음만 보인다. 폭은 쪽 넘김 자신을 재므로(`container-type: inline-size`) 블록 폭을 받는 자리에 둔다. 내용 폭으로 줄어드는 줄 안에 넣을 때는 바깥 줄을 컨테이너로 삼는다(DataTable 바닥 줄이 그 예).
- 640px 미만 화면에서는 건수 글자(`--compact`의 「1–20 / 140건」)와 쪽 번호 목록을 빼고 「이전 · 1 / 7 · 다음」만 가운데 둔다. 쪽이 하나뿐인 `--compact`는 넘길 곳이 없으니 거꾸로 이전·다음을 빼고 건수 글자만 둔다(스크립트가 `data-single`을 단다). 이전·다음과 쪽 번호 단추는 손가락 화면과 640px 미만 화면에서 44px다.
- 전체 쪽이 1이면 스크립트가 `hidden`을 단다. 건수 요약이 있는 `--compact`(`data-count`)는 요약을 보이려고 남긴다.
- 꺼진 이전·다음은 켜진 단추와 같은 테두리 모양에 흐린 글자(`text-disabled`)다. 회색 채움으로 바뀌지 않는다.

## 접근성

| 키 | 동작 |
| --- | --- |
| Tab · Enter · Space | Tab으로 단추를 옮기고 Enter·Space로 누른다. 다시 그린 뒤 포커스는 누른 단추 자리에 남는다. |

이 부품 CSS가 읽는 색 토큰끼리의 쌍 6개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-3` / `surface-hover`(밝음 5.12:1 · 어두움 4.93:1, 기준 4.5:1)이다.

## 행동

- 단추를 누르면 쪽이 바뀌고 `cherrie-pagination:change` 이벤트가 오른다. `event.detail.page`에 새 쪽이 들어 있다.
- `Cherrie.get(뿌리).set(쪽)`으로 코드에서 쪽을 바꾼다(이벤트도 오른다). `Cherrie.get(뿌리).get()`은 현재 쪽을 돌려준다.
- 거르기·검색으로 전체 쪽 수가 바뀌면 `Cherrie.get(뿌리).set({ total, page })`를 부른다. 건수 형은 `{ count, size, page }`다. 주지 않은 값은 그대로 두고, 현재 쪽이 새 전체보다 크면 마지막 쪽으로 당긴다. 쪽이 달라지면 `cherrie-pagination:change`가 오르고, `silent: true`를 함께 주면 오르지 않는다. 건수 형에서는 `total`을 무시하고 `count`·`size`로 센다.
- `data-total`·`data-page`·`data-count`·`data-size` 속성을 바꿔도 따라간다(`MutationObserver`). 이 경로는 이벤트를 올리지 않으며, 쪽이 당겨지면 `data-page`가 고쳐 쓰인다.
- 쪽이 많으면 처음·끝·현재 앞뒤 하나만 두고 나머지는 「…」로 줄인다.
- 키보드: Tab으로 단추를 옮기고 Enter·Space로 누른다. 다시 그린 뒤 포커스는 누른 단추 자리에 남는다.

## 움직임

- 바탕과 글자색 전환은 `duration-quick`, `ease-smooth-out`이다. 쪽 내용이 바뀌는 움직임은 소비자가 정한다.

## 관련

- 관련 부품(README 글에 나온 차례): [DataTable](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/DataTable.md)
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
