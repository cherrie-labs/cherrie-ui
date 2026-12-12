# SectionSummary

Cherrie 컴포넌트(분류: 탐색). 이 화면의 절마다 몇 건이 있는지 보이고, 누르면 그 절로 가는 목차 타일 줄이다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/component.html?name=SectionSummary>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/components/SectionSummary/README.md>, <https://cherrie-labs.github.io/cherrie-ui/components/SectionSummary/preview.html>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx @cherrie-labs/ui add SectionSummary
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx @cherrie-labs/ui docs <부품>`으로도 읽는다.

React 앱은 `npm i @cherrie-labs/ui` 뒤 진입 파일에서 `import "@cherrie-labs/ui/css";`로 CSS를 한 번 불러오고 `@cherrie-labs/ui/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 10개(토큰 포함)와 스크립트 2개 · 아이콘 0개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 10.9KB · JS 약 2.6KB다(전체 압축판은 CSS 42.4KB · JS 164.0KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/cherrie-labs/cherrie-ui/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/tokens.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/00-base.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/icon.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/list.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/page.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/section-summary.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/section.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/stack.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/text.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `list.css`, `page.css`, `section-summary.css`, `section.css`, `stack.css`, `text.css`, `zz-reduced-motion.css`. 전용 스크립트: 없음. 아이콘: 없음.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [Cluster](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Cluster.md), [Container](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Container.md), [Divider](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Frame.md), [Grid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Grid.md), [Lines](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Lines.md), [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md), [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Section.md), [Stack](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stack.md), [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `@cherrie-labs/ui/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 한 화면이 종류별 절(`Section`) 여럿으로 나뉘고, 절마다 건수가 있을 때 맨 위에 둔다: 점검 화면, 받은 일 정리, 검토 대기 목록.
- 어느 절에 볼 것이 몰려 있는지 먼저 보여 주고, 눌러서 바로 그 절로 내려가게 한다.

### 쓰지 않을 때

- **`Stat`과의 차이.** `Stat`은 대시보드의 집계 숫자다(방문자 1,284명, 변화량, 추이선). 이 컴포넌트는 같은 화면 아래에 있는 절의 목차이고, 숫자는 그 절의 건수다. 숫자를 누르면 다른 화면으로 가지 않고 이 화면 안에서 움직인다.
- 절을 거르거나 바꾸는 것은 `Tabs`·`SegmentedControl`이다. 이 타일은 아래 절을 모두 둔 채 그 자리로 가기만 한다.

## 마크업

```html
<nav class="cherrie-section-summary" aria-label="이 화면 요약">
  <ul class="cherrie-section-summary__list">
    <li><a class="cherrie-section-summary__item cherrie-section-summary__item--danger" href="#conflict">
      <span class="cherrie-section-summary__count">3</span>
      <span class="cherrie-section-summary__label">문서끼리 충돌·확인 요청</span>
    </a></li>
    <li><a class="cherrie-section-summary__item cherrie-section-summary__item--danger cherrie-section-summary__item--empty" href="#diverge">
      <span class="cherrie-section-summary__count">0</span>
      <span class="cherrie-section-summary__label">결정과 다른 기획서</span>
    </a></li>
  </ul>
</nav>

<section class="cherrie-section" id="conflict" aria-labelledby="conflict-t">
  <div class="cherrie-section__header">…<h2 class="cherrie-section__title" id="conflict-t">문서끼리 충돌·확인 요청</h2><span class="cherrie-section__count">3</span>…</div>
  …
</section>
```

- 타일은 링크다. `href`는 아래 `cherrie-section`의 `id`를 가리킨다. 타일의 글자와 절 제목, 타일의 숫자와 절의 `cherrie-section__count`는 같게 둔다.
- 상태: `--danger`·`--warning`·`--info`·`--success`. 라벨 앞 점 하나만 그 색이 된다. 상태가 없는 절은 변형 없이 두면 회색 점이다. 뜻은 README의 상태 색 표를 따른다(먼저 고칠 것 `danger`, 결정이 필요한 것 `warning`, 기다리는 것 `info`).
- 0건: `--empty`를 더한다. 숫자가 흐려지고 점이 속 빈 점이 된다. 타일은 빼지 않는다. 절이 늘 같은 자리에 있어야 비교된다.
- 열 수는 타일 수와 요약이 놓인 칸의 폭으로 정한다(2026-12-07). 마지막 줄에 타일 하나만 외따로 남지 않게 하려는 것이다(8개를 일곱 열로 깔면 둘째 줄에 하나가 남았다). 기준은 화면 폭이 아니라 `cherrie-section-summary` 폭(컨테이너 쿼리)이라, 요약은 놓인 칸 폭을 다 쓰는 자리에 둔다.
  - 한 칸은 148px 밑으로 줄지 않는다. 그래서 칸 폭이 열 수의 상한을 정한다: 308px 미만 한 열, 468px 미만 두 열(390px 휴대폰의 칸 358px), 628px 미만 세 열, 788px 미만 네 열, 그 위 다섯 열.
  - 상한이 다섯 열이면 다섯 개까지 한 줄, 6·9개는 세 열, 10개와 13·17개(4로 나눠 하나 남는 수)는 다섯 열, 나머지는 네 열이다.
  - 상한이 그보다 작으면 마지막 줄이 하나로 끝나지 않는 열 수로 내린다(네 열 칸에서 5개 → 3 + 2, 세 열 칸에서 4개 → 2 + 2).
  - 어떤 열 수로도 하나가 남으면 마지막 타일이 그 줄을 다 쓴다. 두 열 칸의 홀수 개(3개 → 2 + 넓은 1), 세 열 칸의 7·13개가 그렇다. 라벨은 낱말 안에서 꺾지 않고 줄 길이를 고르게 나눈다(`text-wrap: balance`). 라벨이 두 줄이 되면 점은 첫 줄에 붙는다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. 이름(`aria-label`)처럼 내용에 따라 달라지는 속성은 위 「마크업」과 같게 준다. 부위를 잇는 `id`·`aria-controls`·`aria-labelledby`와 상태 속성(`aria-selected`·`aria-expanded`·`aria-sort`)은 부품이 스스로 단다. 손으로 준 것이 있으면 그것을 쓰므로, 상태 속성을 직접 적으면 그 값에 묶인다. 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

서버 구성요소를 쓰는 프레임워크(Next.js App Router)에서는 이 코드를 첫 줄에 `"use client"`를 적은 파일에 둔다. 서버 구성요소 파일에서는 `SectionSummary.List` 같은 점 표기가 `undefined`가 되어 빌드가 「Element type is invalid」로 실패한다. 서버 구성요소 파일에서 바로 쓰려면 부품별 경로 `@cherrie-labs/ui/react/section-summary`에서 부위를 이름 붙은 내보내기로 가져온다(`<SectionSummary.List>` → `<SectionSummaryList>`). 두 꼴의 예는 [헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md) 「서버 구성요소에서 쓰기」에 있다.

```jsx
import { SectionSummary } from "@cherrie-labs/ui/react";

<SectionSummary>
  <SectionSummary.List>
    <SectionSummary.Item>
      <SectionSummary.Count>…</SectionSummary.Count>
      <SectionSummary.Label>…</SectionSummary.Label>
    </SectionSummary.Item>
  </SectionSummary.List>
</SectionSummary>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<SectionSummary>` | `nav` | `cherrie-section-summary` | 없음 | 작성자가 aria-label 을 단다 |
| `<SectionSummary.List>` | `ul` | `cherrie-section-summary__list` | 없음 |  |
| `<SectionSummary.Item>` | `a` | `cherrie-section-summary__item` | `tone?: "danger" \| "warning" \| "info" \| "success"` · `empty?: boolean` |  |
| `<SectionSummary.Count>` | `span` | `cherrie-section-summary__count` | 없음 |  |
| `<SectionSummary.Label>` | `span` | `cherrie-section-summary__label` | 없음 |  |

행동이 없는 부품이라 공급자가 없다. 부위는 모두 그 태그의 네이티브 prop을 받고, `as`로 태그를 바꾼다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://cherrie-labs.github.io/cherrie-ui/components/SectionSummary/preview.html?example=<이름>`을 연다.

### 화면 요약과 절

요약 타일을 누르면 같은 id 의 절로 간다

```html
<div class="cherrie-stack cherrie-stack--32">
  <header class="cherrie-page-header">
    <div class="cherrie-page-header__row">
      <h1 class="cherrie-page-header__title">기획 점검</h1>
    </div>
    <p class="cherrie-page-header__desc">기획서 쪽에서 봐야 할 것. 타일을 누르면 그 절로 갑니다.</p>
  </header>
  <nav class="cherrie-section-summary" aria-label="이 화면 요약">
    <ul class="cherrie-section-summary__list">
      <li><a class="cherrie-section-summary__item cherrie-section-summary__item--danger" href="#ss-conflict"><span class="cherrie-section-summary__count">3</span><span class="cherrie-section-summary__label">문서끼리 충돌·확인 요청</span></a></li>
      <li><a class="cherrie-section-summary__item cherrie-section-summary__item--warning" href="#ss-decide"><span class="cherrie-section-summary__count">11</span><span class="cherrie-section-summary__label">기획 결정 대기</span></a></li>
      <li><a class="cherrie-section-summary__item cherrie-section-summary__item--warning" href="#ss-define"><span class="cherrie-section-summary__count">2</span><span class="cherrie-section-summary__label">정해야 할 것</span></a></li>
      <li><a class="cherrie-section-summary__item cherrie-section-summary__item--warning" href="#ss-unclear"><span class="cherrie-section-summary__count">51</span><span class="cherrie-section-summary__label">판단 불가 구간</span></a></li>
      <li><a class="cherrie-section-summary__item cherrie-section-summary__item--danger cherrie-section-summary__item--empty" href="#ss-diverge"><span class="cherrie-section-summary__count">0</span><span class="cherrie-section-summary__label">결정과 다른 기획서</span></a></li>
      <li><a class="cherrie-section-summary__item cherrie-section-summary__item--info" href="#ss-apply"><span class="cherrie-section-summary__count">2</span><span class="cherrie-section-summary__label">기획서 반영 대기</span></a></li>
      <li><a class="cherrie-section-summary__item cherrie-section-summary__item--info cherrie-section-summary__item--empty" href="#ss-change"><span class="cherrie-section-summary__count">0</span><span class="cherrie-section-summary__label">판단 대기 기획 변경</span></a></li>
      <li><a class="cherrie-section-summary__item" href="#ss-untracked"><span class="cherrie-section-summary__count">11</span><span class="cherrie-section-summary__label">일로 옮기지 않은 구간</span></a></li>
    </ul>
  </nav>
  <section class="cherrie-section" id="ss-conflict" aria-labelledby="ss-conflict-t">
    <div class="cherrie-section__header">
      <div class="cherrie-section__heading">
        <div class="cherrie-section__titleline">
          <h2 class="cherrie-section__title" id="ss-conflict-t">문서끼리 충돌·확인 요청</h2>
          <span class="cherrie-section__count">3</span>
        </div>
      </div>
    </div>
    <ul class="cherrie-list cherrie-list--card cherrie-list--divided">
      <li>
        <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">기획 충돌</span><span class="cherrie-list__description">공지사항·이용 수칙 복구가 1차인가 — 콘솔 조치 정의 v79와 구성정보 탭 v34가 다르게 말한다</span></span></div>
      </li>
      <li>
        <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">미정 화면·지표</span><span class="cherrie-list__description">지표 정의가 빈 항목과 사용 로그 지표의 수집 위치</span></span></div>
      </li>
      <li>
        <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">기획 확인 요청 9건에 기획 회신을 받는다</span><span class="cherrie-list__description">회신이 오면 그 하위 이슈를 끝내고, 고칠 작업이 생기면 본부 이슈로 잇는다</span></span></div>
      </li>
    </ul>
  </section>
  <section class="cherrie-section" id="ss-decide" aria-labelledby="ss-decide-t">
    <div class="cherrie-section__header">
      <div class="cherrie-section__heading">
        <div class="cherrie-section__titleline">
          <h2 class="cherrie-section__title" id="ss-decide-t">기획 결정 대기</h2>
          <span class="cherrie-section__count">11</span>
        </div>
      </div>
    </div>
    <ul class="cherrie-list cherrie-list--card cherrie-list--divided">
      <li>
        <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">지표 그룹 g2-1 유저 지표</span><span class="cherrie-list__description">지표 그룹</span></span></div>
      </li>
      <li>
        <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">대분류·중분류 관리 1-3e 이름 수정·삭제·이동 제한</span><span class="cherrie-list__description">대분류·중분류 관리</span></span></div>
      </li>
    </ul>
    <p class="cherrie-text cherrie-text--sm cherrie-text--subtle">외 9건</p>
  </section>
  <section class="cherrie-section" id="ss-define" aria-labelledby="ss-define-t">
    <div class="cherrie-section__header">
      <div class="cherrie-section__heading">
        <div class="cherrie-section__titleline">
          <h2 class="cherrie-section__title" id="ss-define-t">정해야 할 것</h2>
          <span class="cherrie-section__count">2</span>
        </div>
      </div>
    </div>
    <ul class="cherrie-list cherrie-list--card cherrie-list--divided">
      <li>
        <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">환수용 회원 정보를 본부가 보관해도 되는가?</span><span class="cherrie-list__description">개인정보 보관 범위</span></span></div>
      </li>
      <li>
        <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">본부 콘솔이 Braze로 맡을 범위</span><span class="cherrie-list__description">발송 실행 / 캠페인·세그먼트 관리 / 발송 이력 조회</span></span></div>
      </li>
    </ul>
  </section>
  <section class="cherrie-section" id="ss-unclear" aria-labelledby="ss-unclear-t">
    <div class="cherrie-section__header">
      <div class="cherrie-section__heading">
        <div class="cherrie-section__titleline">
          <h2 class="cherrie-section__title" id="ss-unclear-t">판단 불가 구간</h2>
          <span class="cherrie-section__count">51</span>
        </div>
      </div>
    </div>
    <ul class="cherrie-list cherrie-list--card cherrie-list--divided">
      <li>
        <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">「적절한 시점에」 알림을 보낸다</span><span class="cherrie-list__description">언제인지 정의가 없다 · 알림 정책 v12 4절</span></span></div>
      </li>
    </ul>
    <p class="cherrie-text cherrie-text--sm cherrie-text--subtle">외 50건</p>
  </section>
  <section class="cherrie-section" id="ss-diverge" aria-labelledby="ss-diverge-t">
    <div class="cherrie-section__header">
      <div class="cherrie-section__heading">
        <div class="cherrie-section__titleline">
          <h2 class="cherrie-section__title" id="ss-diverge-t">결정과 다른 기획서</h2>
          <span class="cherrie-section__count">0</span>
        </div>
      </div>
    </div>
    <p class="cherrie-section__none">— 없음</p>
  </section>
  <section class="cherrie-section" id="ss-apply" aria-labelledby="ss-apply-t">
    <div class="cherrie-section__header">
      <div class="cherrie-section__heading">
        <div class="cherrie-section__titleline">
          <h2 class="cherrie-section__title" id="ss-apply-t">기획서 반영 대기</h2>
          <span class="cherrie-section__count">2</span>
        </div>
      </div>
    </div>
    <ul class="cherrie-list cherrie-list--card cherrie-list--divided">
      <li>
        <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">해임 사유 개수 여럿으로 일관</span><span class="cherrie-list__description">구성정보 탭 v34에 반영 대기</span></span></div>
      </li>
      <li>
        <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">1차 조치에는 되살릴 수 없음</span><span class="cherrie-list__description">콘솔 조치 정의 v80에 반영 대기</span></span></div>
      </li>
    </ul>
  </section>
  <section class="cherrie-section" id="ss-change" aria-labelledby="ss-change-t">
    <div class="cherrie-section__header">
      <div class="cherrie-section__heading">
        <div class="cherrie-section__titleline">
          <h2 class="cherrie-section__title" id="ss-change-t">판단 대기 기획 변경</h2>
          <span class="cherrie-section__count">0</span>
        </div>
      </div>
    </div>
    <p class="cherrie-section__none">— 없음</p>
  </section>
  <section class="cherrie-section" id="ss-untracked" aria-labelledby="ss-untracked-t">
    <div class="cherrie-section__header">
      <div class="cherrie-section__heading">
        <div class="cherrie-section__titleline">
          <h2 class="cherrie-section__title" id="ss-untracked-t">일로 옮기지 않은 구간</h2>
          <span class="cherrie-section__count">11</span>
        </div>
      </div>
    </div>
    <ul class="cherrie-list cherrie-list--card cherrie-list--divided">
      <li>
        <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">구성정보 탭 7·8절</span><span class="cherrie-list__description">결정은 났지만 작업 이슈가 없다</span></span></div>
      </li>
    </ul>
    <p class="cherrie-text cherrie-text--sm cherrie-text--subtle">외 10건</p>
  </section>
</div>
```

## 소비자가 주는 것

- 절마다 타일 하나: 건수, 절 이름과 같은 라벨, 상태, 0건 표시.
- `nav`의 이름(`aria-label`). 링크 글자가 「3 문서끼리 충돌·확인 요청」으로 읽히므로 따로 설명을 달지 않는다.

## 해야 할 것

- 상태 색은 절의 종류마다 하나로 고정한다. 건수에 따라 색을 바꾸지 않는다(0건은 `--empty`로만 누른다).
- 타일 순서를 아래 절 순서와 같게 둔다.

```html
<nav class="cherrie-section-summary" aria-label="이 화면 요약" style="inline-size: min(100%, 360px)">
  <ul class="cherrie-section-summary__list">
    <li><a class="cherrie-section-summary__item cherrie-section-summary__item--danger" href="#">
      <span class="cherrie-section-summary__count">3</span>
      <span class="cherrie-section-summary__label">충돌·확인 요청</span>
    </a></li>
    <li><a class="cherrie-section-summary__item cherrie-section-summary__item--danger cherrie-section-summary__item--empty" href="#">
      <span class="cherrie-section-summary__count">0</span>
      <span class="cherrie-section-summary__label">결정과 다른 기획서</span>
    </a></li>
  </ul>
</nav>
```

## 하지 말 것

- 타일에 왼쪽 색 막대나 칠한 바탕을 쓰지 않는다. 상태는 점 하나로 말한다.
- 변화량·추이선을 넣지 않는다. 그것은 `Stat`이다.
- 다른 화면으로 가는 링크로 쓰지 않는다. 그럴 때는 `Stat --interactive`나 `Card --interactive`다.

```html
<nav class="cherrie-section-summary" aria-label="이 화면 요약" style="inline-size: min(100%, 360px)">
  <ul class="cherrie-section-summary__list">
    <li><a class="cherrie-section-summary__item cherrie-section-summary__item--danger" href="#" style="background: var(--cherrie-danger-soft); border-left: 4px solid var(--cherrie-danger)">
      <span class="cherrie-section-summary__count">3</span>
      <span class="cherrie-section-summary__label">충돌·확인 요청</span>
    </a></li>
  </ul>
</nav>
```

## 좁은 폭

README에 좁은 폭 절이 없다. 공통 규칙은 [레이아웃](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/layout.md)와 [간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)를 따른다. 390px에서 가로 넘침이 없어야 한다.

## 접근성

이 부품 CSS가 읽는 색 토큰끼리의 쌍 9개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `warning` / `surface`(밝음 3.0:1 · 어두움 8.48:1, 기준 3:1)이다.

## 행동

- 스크립트가 없다. 누르면 브라우저가 그 절로 스크롤하고 주소에 `#id`가 붙는다. 뒤로 가기로 돌아온다.
- 움직임 줄이기가 아니면 문서(또는 `AppShell` 본문)가 미끄러지듯 스크롤한다(`scroll-behavior: smooth`).
- `id`가 있는 `cherrie-section`은 도착할 때 위에 `space-24`를 남긴다(`scroll-margin-top`). 위에 붙어 있는 막대가 더 높으면 제품이 스크롤 상자에 `scroll-padding-top`을 준다.
- 지금 보고 있는 절을 표시하려면 제품이 그 타일에 `aria-current="true"`를 단다(테두리가 `accent`).

## 움직임

- 테두리 색 전환만 `duration-quick`이다. 스크롤은 브라우저의 부드러운 스크롤이다.

## 관련

- 관련 부품(README 글에 나온 차례): [Section](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Section.md), [Stat](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stat.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md), [SegmentedControl](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/SegmentedControl.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md)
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
