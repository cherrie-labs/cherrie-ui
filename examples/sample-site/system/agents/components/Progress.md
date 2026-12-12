# Progress

Cherrie 컴포넌트(분류: 상태). 진행 막대. 올리기·처리처럼 끝이 있는 일이 얼마나 왔는지 보이고, 값을 모르면 흐르는 띠로 바뀐다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/component.html?name=Progress>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/components/Progress/README.md>, <https://cherrie-labs.github.io/cherrie-ui/components/Progress/preview.html>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx @cherrie-labs/ui add Progress
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx @cherrie-labs/ui docs <부품>`으로도 읽는다.

React 앱은 `npm i @cherrie-labs/ui` 뒤 진입 파일에서 `import "@cherrie-labs/ui/css";`로 CSS를 한 번 불러오고 `@cherrie-labs/ui/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 6개(토큰 포함)와 스크립트 2개 · 아이콘 0개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 7.9KB · JS 약 2.6KB다(전체 압축판은 CSS 42.4KB · JS 151.5KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/cherrie-labs/cherrie-ui/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/tokens.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/00-base.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/button.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/icon.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/progress.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/00-core.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/01-icons.min.js"></script>
```

이 묶음에 든 아이콘: 없음. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx @cherrie-labs/ui add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Cherrie: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `button.css`, `progress.css`, `zz-reduced-motion.css`. 전용 스크립트: 없음. 아이콘: 없음.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [Cluster](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Cluster.md), [Container](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Container.md), [Divider](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Frame.md), [Grid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Grid.md), [Lines](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Lines.md), [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md), [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Section.md), [Stack](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stack.md), [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `@cherrie-labs/ui/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 파일 올리기, 가져오기, 여러 단계로 된 가입처럼 끝이 있는 일의 진행을 보일 때 쓴다.
- 값을 모르면 숫자를 지어내지 말고 불확정 변형(`cherrie-progress--indeterminate`)을 쓴다.

### 쓰지 않을 때

- 자리 모양을 아는 곳의 불러오기는 `Skeleton`, 단추 안은 `cherrie-spinner`가 맡는다.

## 마크업

```html
<div class="cherrie-progress-field">
  <div class="cherrie-progress-field__head">
    <span class="cherrie-progress-field__label" id="p-l">보고서.pdf 올리는 중</span>
    <span class="cherrie-progress-field__value">60%</span>
  </div>
  <div class="cherrie-progress" role="progressbar" aria-labelledby="p-l"
       aria-valuemin="0" aria-valuemax="100" aria-valuenow="60" style="--_v:.6">
    <div class="cherrie-progress__bar"></div>
  </div>
</div>

<ol class="cherrie-progress-steps" aria-label="가입 단계">
  <li class="cherrie-progress-steps__step" data-status="done">…</li>
  <li class="cherrie-progress-steps__step" aria-current="step">…</li>
</ol>
```

- 크기: 기본 8px, `cherrie-progress--sm` 4px. 상태가 둘 이상으로 갈리면(완료·진행·막힘) `StatusBar`를 쓴다. 상태: `--success` · `--warning` · `--danger`.
- 채움 값은 `--_v`(0~1)다. 소비자가 `aria-valuenow`와 함께 바꾼다.
- 단계 막대는 칸마다 `data-status="done"`(꽉 참)·`aria-current="step"`(반)·없음(빔)이다.
- 진행 막대 옆 값(`cherrie-progress-field__value`)은 본문 글꼴에 `tabular-nums`다. 「329,400원」처럼 단위(한글)가 붙어도 자간이 벌어지지 않는다.
- 기준 눈금: 막대 위 한 지점(예산에서 「오늘까지 써도 되는 만큼」)을 세로 선으로 표시한다. 막대와 눈금을 `cherrie-progress-track`으로 함께 감싸고, 눈금(`cherrie-progress__mark`)에 `--_at`(0~100)을 준다. 라벨(`cherrie-progress__mark-label`)은 눈금 위에 `caption`·`text-2`로 놓인다.

```html
<div class="cherrie-progress-track">
  <div class="cherrie-progress cherrie-progress--warning" role="progressbar" aria-label="이번 달 식비" aria-valuenow="72" aria-valuemin="0" aria-valuemax="100" style="--_v:.72">
    <div class="cherrie-progress__bar"></div>
  </div>
  <span class="cherrie-progress__mark" style="--_at:60"><span class="cherrie-progress__mark-label">오늘</span></span>
</div>
```

  눈금은 막대보다 위아래로 2px 길고 `text` 색이다. 막대가 눈금을 넘어 주황이면 「오늘 기준보다 많이 썼다」는 이유가 눈에 보인다. 눈금은 장식이라 낭독기에 읽히지 않으므로, 같은 뜻을 `cherrie-progress-field__value` 글자로도 쓴다.
- 트랙(빈 부분)은 `control-track`이다. 어두운 테마에서도 바탕과 구분된다(2026-12-06).

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. 이름(`aria-label`)처럼 내용에 따라 달라지는 속성은 위 「마크업」과 같게 준다. 부위를 잇는 `id`·`aria-controls`·`aria-labelledby`와 상태 속성(`aria-selected`·`aria-expanded`·`aria-sort`)은 부품이 스스로 단다. 손으로 준 것이 있으면 그것을 쓰므로, 상태 속성을 직접 적으면 그 값에 묶인다. 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

서버 구성요소를 쓰는 프레임워크(Next.js App Router)에서는 이 코드를 첫 줄에 `"use client"`를 적은 파일에 둔다. 서버 구성요소 파일에서는 `Progress.Bar` 같은 점 표기가 `undefined`가 되어 빌드가 「Element type is invalid」로 실패한다. 서버 구성요소 파일에서 바로 쓰려면 부품별 경로 `@cherrie-labs/ui/react/progress`에서 부위를 이름 붙은 내보내기로 가져온다(`<Progress.Bar>` → `<ProgressBar>`). 두 꼴의 예는 [헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md) 「서버 구성요소에서 쓰기」에 있다.

```jsx
import { Progress } from "@cherrie-labs/ui/react";

<Progress.Field>
  <Progress.FieldHead>
    <Progress.FieldLabel>…</Progress.FieldLabel>
    <Progress.FieldValue>…</Progress.FieldValue>
  </Progress.FieldHead>
  <Progress.Track>
    <Progress>
      <Progress.Bar>…</Progress.Bar>
    </Progress>
    <Progress.Mark>…</Progress.Mark>
    <Progress.MarkLabel>…</Progress.MarkLabel>
  </Progress.Track>
</Progress.Field>
```

```jsx
<Progress.Steps>
  <Progress.Step>…</Progress.Step>
</Progress.Steps>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<Progress>` | `div` | `cherrie-progress` | `tone?: "success" \| "warning" \| "danger"` · `size?: "sm"` · `indeterminate?: boolean` | 작성자가 aria-label 또는 aria-labelledby 와 aria-valuenow 를 단다. 막대 폭은 Bar 의 style |
| `<Progress.Bar>` | `div` | `cherrie-progress__bar` | 없음 |  |
| `<Progress.Field>` | `div` | `cherrie-progress-field` | 없음 |  |
| `<Progress.FieldHead>` | `div` | `cherrie-progress-field__head` | 없음 |  |
| `<Progress.FieldLabel>` | `span` | `cherrie-progress-field__label` | 없음 |  |
| `<Progress.FieldValue>` | `span` | `cherrie-progress-field__value` | 없음 |  |
| `<Progress.Track>` | `div` | `cherrie-progress-track` | 없음 |  |
| `<Progress.Mark>` | `span` | `cherrie-progress__mark` | 없음 |  |
| `<Progress.MarkLabel>` | `span` | `cherrie-progress__mark-label` | 없음 |  |
| `<Progress.Steps>` | `ol` | `cherrie-progress-steps` | 없음 |  |
| `<Progress.Step>` | `li` | `cherrie-progress-steps__step` | 없음 |  |

행동이 없는 부품이라 공급자가 없다. 부위는 모두 그 태그의 네이티브 prop을 받고, `as`로 태그를 바꾼다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://cherrie-labs.github.io/cherrie-ui/components/Progress/preview.html?example=<이름>`을 연다.

### 올리기 시연

올리기 시작

```html
<div class="cherrie-stack cherrie-stack--16">
  <div class="cherrie-progress-field">
    <div class="cherrie-progress-field__head">
      <span class="cherrie-progress-field__label" id="upload-label">보고서.pdf 올리는 중</span>
      <span class="cherrie-progress-field__value">0%</span>
    </div>
    <div class="cherrie-progress" role="progressbar" aria-labelledby="upload-label" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
      <div class="cherrie-progress__bar"></div>
    </div>
  </div>
  <button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm">올리기 시작</button>
</div>
```

### 상태

기본 · 성공 · 주의 · 실패

```html
<div class="cherrie-stack cherrie-stack--16">
  <div class="cherrie-progress" role="progressbar" aria-label="기본" aria-valuemin="0" aria-valuemax="100" aria-valuenow="60" style="--_v:.6">
    <div class="cherrie-progress__bar"></div>
  </div>
  <div class="cherrie-progress cherrie-progress--success" role="progressbar" aria-label="성공" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100" style="--_v:1">
    <div class="cherrie-progress__bar"></div>
  </div>
  <div class="cherrie-progress cherrie-progress--warning" role="progressbar" aria-label="주의" aria-valuemin="0" aria-valuemax="100" aria-valuenow="85" style="--_v:.85">
    <div class="cherrie-progress__bar"></div>
  </div>
  <div class="cherrie-progress cherrie-progress--danger" role="progressbar" aria-label="실패" aria-valuemin="0" aria-valuemax="100" aria-valuenow="30" style="--_v:.3">
    <div class="cherrie-progress__bar"></div>
  </div>
</div>
```

### 작은 크기 · 값을 모를 때

작은 크기 4px · 값을 모를 때

```html
<div class="cherrie-stack cherrie-stack--16">
  <div class="cherrie-progress cherrie-progress--sm" role="progressbar" aria-label="작은 막대" aria-valuemin="0" aria-valuemax="100" aria-valuenow="45" style="--_v:.45">
    <div class="cherrie-progress__bar"></div>
  </div>
  <div class="cherrie-progress cherrie-progress--indeterminate" role="progressbar" aria-label="불러오는 중">
    <div class="cherrie-progress__bar"></div>
  </div>
</div>
```

### 단계 막대

3단계 중 2단계

```html
<ol class="cherrie-progress-steps" aria-label="가입 단계">
  <li class="cherrie-progress-steps__step" data-status="done"><span class="cherrie-sr-only">계정 정보 완료</span></li>
  <li class="cherrie-progress-steps__step" aria-current="step"><span class="cherrie-sr-only">프로필 진행 중</span></li>
  <li class="cherrie-progress-steps__step"><span class="cherrie-sr-only">알림 설정 전</span></li>
</ol>
```

### 기준 눈금

식비는 오늘(60% 지점)보다 많이 썼다(72%). 교통비는 달 초 화면이라 눈금 이름표가 왼쪽 끝에서 시작한다

```html
<div class="cherrie-stack cherrie-stack--16">
  <div class="cherrie-progress-field">
    <div class="cherrie-progress-field__head">
      <span class="cherrie-progress-field__label" id="food">식비</span>
      <span class="cherrie-progress-field__value">432,000원 / 600,000원</span>
    </div>
    <div class="cherrie-progress-track">
      <div class="cherrie-progress cherrie-progress--warning" role="progressbar" aria-labelledby="food" aria-valuemin="0" aria-valuemax="100" aria-valuenow="72" style="--_v:.72">
        <div class="cherrie-progress__bar"></div>
      </div>
      <span class="cherrie-progress__mark" style="--_at:60" aria-hidden="true"><span class="cherrie-progress__mark-label">오늘</span></span>
    </div>
  </div>
  <div class="cherrie-progress-field">
    <div class="cherrie-progress-field__head">
      <span class="cherrie-progress-field__label" id="early">교통비</span>
      <span class="cherrie-progress-field__value">8,000원 / 200,000원</span>
    </div>
    <div class="cherrie-progress-track">
      <div class="cherrie-progress" role="progressbar" aria-labelledby="early" aria-valuemin="0" aria-valuemax="100" aria-valuenow="4" style="--_v:.04">
        <div class="cherrie-progress__bar"></div>
      </div>
      <span class="cherrie-progress__mark" style="--_at:3" aria-hidden="true"><span class="cherrie-progress__mark-label">오늘(1일)</span></span>
    </div>
  </div>
</div>
```

## 소비자가 주는 것

- `--_v`와 `aria-valuenow`, 이름(`aria-labelledby` 또는 `aria-label`).
- 이름·퍼센트 글자. 퍼센트는 `numeric` 꼴로 센 값을 쓴다.
- 상태 변형. 실패는 `--danger`와 함께 글자로도 말한다.

## 해야 할 것

- 막대에 `role="progressbar"`와 이름을 단다.
- 퍼센트는 데이터에서 센 값을 쓴다.
- 끝났으면 `--success`로 바꾸고 글자도 「올렸습니다」처럼 바꾼다.

```html
<div class="cherrie-progress-field" style="inline-size: min(100%, 240px)">
  <div class="cherrie-progress-field__head">
    <span class="cherrie-progress-field__label">보고서.pdf 올리는 중</span>
    <span class="cherrie-progress-field__value">60%</span>
  </div>
  <div class="cherrie-progress" role="progressbar" aria-label="보고서.pdf 올리는 중" aria-valuemin="0" aria-valuemax="100" aria-valuenow="60" style="--_v:.6">
    <div class="cherrie-progress__bar"></div>
  </div>
</div>
```

## 하지 말 것

- 색만으로 실패를 알리지 않는다.
- 값을 모르는데 가짜 퍼센트를 보이지 않는다.
- 채움을 `width`로 움직이지 않는다.

```html
<div class="cherrie-progress-field" style="inline-size: min(100%, 240px)">
  <div class="cherrie-progress-field__head">
    <span class="cherrie-progress-field__label">보고서.pdf</span>
    <span class="cherrie-progress-field__value">60%</span>
  </div>
  <div class="cherrie-progress cherrie-progress--danger" role="progressbar" aria-label="보고서.pdf" aria-valuemin="0" aria-valuemax="100" aria-valuenow="60" style="--_v:.6">
    <div class="cherrie-progress__bar"></div>
  </div>
</div>
```

## 좁은 폭

- 막대는 폭을 다 쓰고 높이는 그대로다. 눈금 라벨은 자기 폭의 `--_at`%만큼 왼쪽으로 당겨진다. 그래서 눈금이 0이면 라벨이 막대 왼쪽 끝에, 100이면 오른쪽 끝에 맞고, 390px에서도 막대 밖으로 넘치지 않는다. 라벨이 눈금 정가운데에 오는 것은 `--_at`이 50일 때뿐이다.

## 접근성

이 부품 CSS가 읽는 색 토큰끼리의 쌍 9개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `warning` / `surface`(밝음 3.0:1 · 어두움 8.48:1, 기준 3:1)이다.

## 움직임

- 값이 바뀌면 `transform: scaleX`가 `duration-slow`·`ease-smooth-out`으로 따라간다. `width`를 움직이지 않는다.
- 불확정 띠는 `ease-linear`로 되풀이해 흐른다.
- 단계 막대도 같은 길이·곡선으로 칸이 찬다.

## 관련

- 관련 부품(README 글에 나온 차례): [Skeleton](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Skeleton.md), [StatusBar](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/StatusBar.md)
- 기초 규칙(이 부품이 읽는 토큰의 쪽): [간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md), [글자](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/type.md), [모서리](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/radius.md), [색](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/color.md), [움직임](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/motion.md), [접근성](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/accessibility.md)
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
