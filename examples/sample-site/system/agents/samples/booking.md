# 자리

Cherrie 샘플 사이트(분야: 예약, 밀도: `regular`). 원데이 수업·작업실 예약. 날짜와 시간대 고르기, 인원별 금액, 단계형 예약과 취소가 있다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/samples.html?site=booking>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/booking/README.md>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 쪽

| 쪽 | 공개 주소 |
| --- | --- |
| 공방 수업과 작업실 찾기 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/booking/index.html |
| 수업 상세 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/booking/detail.html |
| 예약하기 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/booking/reserve.html |
| 내 예약 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/booking/mine.html |

주로 쓰는 부품: [DateRangeInput](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/DateRangeInput.md), [Calendar](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Calendar.md), [SelectableCard](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/SelectableCard.md), [Stepper](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stepper.md), [Dialog](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Dialog.md).

## 이 사이트 스타일로 만들기

1. 위 쪽 가운데 가장 가까운 쪽의 HTML 을 공개 주소에서 받아 마크업을 옮긴다.
2. 쪽 HTML 의 `../../../tokens.css`·`../../../components/bundle.css`·`bundle.js` 줄은 `cherrie.css`·`cherrie.js` 두 줄로 바꾼다(「불러올 파일」).
3. 사이트 스크립트(`assets/*.js`)는 화면 데모용 데이터와 그리기다. 제품 데이터로 바꾸고, 부품 마크업과 클래스는 주로 쓰는 부품의 짝 문서를 따른다.
4. `<html data-density="regular">`를 그대로 둔다.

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

## `examples/sample-site/booking/README.md`

샘플 모음(`../README.md`)의 하나다. 동네 공방의 원데이 수업(도예·목공·향수 등)과 작업실 시간 대여를 예약하는 고객용 화면이다. 날짜·시간대·남은 자리·금액 계산이 얽힌 예약 흐름에서 컴포넌트끼리 맞물리는지 본다.

「자리」는 지어낸 서비스다. 공방·진행자·예약은 모두 예시 데이터이고 결제는 일어나지 않는다. 기준 시각은 2026-12-04(금) 14:00 KST로 고정이고, faker 씨앗값도 고정이라 몇 번을 열어도 같은 화면이 나온다. 고객이 보는 화면이라 문구는 합니다체다.

### 여는 법

1. `examples/sample-site/booking/index.html`을 브라우저로 연다. 서버는 필요 없다.

### 화면과 쓰는 컴포넌트

| 파일 | 화면 | 쓰는 컴포넌트 |
| --- | --- | --- |
| `index.html` | 찾기. 지역·날짜·인원·종류·분류로 거르고 정렬한다. 조건은 주소에 남는다. 고른 기간에 빈자리가 없는 곳은 「모두 찬 곳」으로 따로 모은다. 휴대폰에서는 조건 칸을 요약 단추 하나로 접고, 결과를 왼쪽 사진·오른쪽 글의 가로 카드로 놓는다 | TopNav, MobileNav(전체 화면 메뉴), Heading, Combobox(묶음·꺼진 항목), DateRangeInput, NumberInput, ToggleGroup(하나·여럿), Select, Grid, Card(눌리는 카드), AspectRatio, Badge, Section, EmptyState, Skeleton, Toast |
| `detail.html?id=R01` | 수업 상세. 사진, 장소·시간·정원, 진행자, 환불 규정. 오른쪽 예약 칸(휴대폰에서는 제목 바로 아래)에서 달력으로 날을 고르고(쉬는 날·모두 찬 날은 꺼짐) 시간대를 고르고 인원을 정하면 금액이 계산된다. 모든 시간이 찬 수업은 예약 칸에 빈자리 알림 단추만 둔다 | Breadcrumb, AspectRatio, Tag, MetadataList, Section, Avatar(사진·글자), Accordion, Calendar(`isDisabled`), SelectableCard(라디오, 꺼짐), NumberInput(두 명 단위 포함), Alert, Button |
| `reserve.html` | 예약 단계: 시간 확인 → 예약자 정보 → 결제 → 완료. 결제 단계에 들어가면 자리를 10분 동안 잡아 두고 알림 상자 안에서 남은 시간을 센다. 세 단계의 행동 줄은 「이전」 왼쪽·주 단추 오른쪽으로 같고, 휴대폰에서는 예약 내용 요약이 단계 본문 위에 온다. 시간이 끝나면 1단계로 돌려보내며 안내를 띄운다. 결제 중에는 단추와 안내에 스피너가 돈다. 완료 화면에서 예약 번호를 복사하고 `.ics` 일정 파일을 받는다 | Stepper, MetadataList(복사 단추), Alert, FormLayout, TextField, FieldValidate(`data-error-missing`·`data-error-invalid`), Checkbox, Radio, Timer(작은 크기, 자리 잡아 두기 10분), Spinner, Button(`aria-busy`), Toast |
| `mine.html` | 내 예약. 다가오는·지난·취소한 예약을 탭으로 나눈다. 시간 바꾸기(같은 날 열린 시간대 가운데 고르기, 한 번만), 취소 확인(환불 금액 계산), 후기 쓰기가 대화상자다 | Tabs(개수 배지), Card, Badge, Alert, Dialog(휴대폰 시트), Radio, MetadataList, List, Section, EmptyState, Toast |

### 데이터

| 파일 | 하는 일 |
| --- | --- |
| `assets/data/catalog.js` | 손으로 정한 값. 지역 14곳(준비 중 1곳), 분류 6개, 공방과 수업 16개(수업 13개·작업실 3곳), 환불 규정 세 줄, 단체 할인, 내 예약 9건 |
| `assets/data/generate.js` | faker로 진행자 이름과 시간대별 예약 수를 흩뿌린다. 기준일부터 31일 동안 쉬는 요일을 빼고 시간대를 만든다. 금액(`price`)·환불(`refund`)·겹침(`overlap`) 계산도 여기 있다 |
| `assets/app.js` | 네 쪽이 함께 쓰는 조각: 불러오는 중, 오류와 다시 시도, 날짜 꼴(`12-06(토) 13:30`, 자정을 넘으면 `22:00~다음 날 02:00`), 사진·아바타, 남은 자리 배지 |
| `assets/shell.js` | 위쪽 내비게이션, 휴대폰 메뉴, 바닥 글 |
| `assets/search.js`·`detail.js`·`reserve.js`·`mine.js` | 쪽마다의 화면 |

faker는 진행자 이름과 숫자 흩뿌리기에만 쓴다. 수업 이름·설명·지역은 faker가 영어나 무의미한 문장을 내서 `catalog.js`에 손으로 적었다.

데이터에 일부러 넣은 어려운 경우:

- 자리가 1개 남은 시간대: 「물레로 컵 두 개 만들기」(`R01`) 12-05(토) 14:00. 인원을 2명으로 두면 이 시간대가 꺼지고 이유가 카드에 나온다.
- 하루 전부 마감: `R01` 12-06(일). 달력에서 꺼진다.
- 기간 전부 마감: 「은반지 한 쌍」(`R09`). 달력의 모든 날이 꺼지고 빈자리 알림 단추가 나온다.
- 시간대 겹침: 내 예약 `JR-48213`(12-06 13:30~15:00)과 `JR-48377`(12-06 14:00~15:30). 상세에서 겹치는 시간대를 고르면 경고가 나온다(`detail.html?id=R07&date=2026-12-06&time=14:00`).
- 자정 넘는 작업실 대여: 「목공 작업실 시간 대여」(`R04`)의 금·토 22:00~다음 날 02:00. 내 예약 `JR-48390`이 이 시간대다.
- 두 명 단위로만 예약하는 수업: `R06`(NumberInput `data-step="2"`).
- 긴 수업 이름(`R02`)과 긴 진행자 이름 「마리아 호세 가르시아 로드리게스」.
- 환불 세 단계: 3일 전까지 100%, 1~2일 전 50%, 당일 0%. 3명 이상 단체 할인 10%.

### 사진

`../shared/images.js`(전역 `SampleImages`)의 사진을 쓴다. 사진을 읽지 못하면 사진 자리가 AspectRatio 빈 자리로 보인다. `people`이 비어 있어 진행자는 글자 아바타다. `App.imageOf`는 `SampleImages`의 모양(배열·키 사전, 문자열·`{ src, alt }`)을 모르는 채로 짜 두었다. 진행자 일부(`host.photo: null`)는 사진이 있어도 글자 아바타로 남는다.

### 주소로 여는 상태

| 값 | 뜻 |
| --- | --- |
| `?scenario=empty` | 서비스를 막 열어 수업과 내 예약이 0건 |
| `?scenario=error` | 불러오기가 실패한다. 「다시 시도」 단추가 나온다 |
| `index.html?area=mullae&from=…&to=…&people=3&kind=class&cat=도예,목공&sort=price` | 찾기 조건. 화면에서 바꾸면 주소도 바뀐다 |
| `detail.html?id=R01&date=2026-12-05&time=14:00&people=2` | 수업, 날, 시간대, 인원을 고른 상태 |
| `reserve.html?id=…&date=…&time=…&people=…` | 1단계(시간 확인). `&step=2`·`&step=3`으로 그 단계를 연다 |
| `reserve.html?…&step=2&invalid=1` | 이름 비움·틀린 전화번호·틀린 이메일로 제출한다 |
| `reserve.html?…&step=3&pay=fail` | 첫 결제가 거절된다. 「다시 결제」하면 된다 |
| `reserve.html?…&step=3&hold=3` | 결제 단계의 자리 잡아 두기 시간을 3초로 줄여, 끝나기 직전을 연다. 3초 뒤 1단계로 돌아가 「자리를 잡아 둔 10분이 지났습니다」 안내가 뜬다. 값은 초다(`hold=60`이면 주의 색으로 시작) |
| `reserve.html?…&expired=1` | 시간이 끝나 1단계로 돌아온 모습을 바로 연다 |
| `reserve.html?…&done=1` | 완료 화면 |
| `mine.html?tab=past` · `tab=cancelled` | 그 탭을 연다 |
| `mine.html?act=change&rid=JR-48213&time=16:30` | 시간 바꾸기를 열고 시간대를 고르지 않은 채 제출한다(16:30 은 열린 시간대가 아니다) |
| `mine.html?act=cancel&rid=JR-48452` | 취소 확인(50% 환불)을 연다 |
| `mine.html?act=review` | 가장 최근 지난 예약의 후기 쓰기를 연다 |

시나리오 값은 화면 안의 링크를 따라가도 유지된다.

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
