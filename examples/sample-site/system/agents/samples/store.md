# 소담 공방 상점

Cherrie 샘플 사이트(분야: 쇼핑몰, 밀도: `regular`). 주문 관리와 같은 가게의 고객용 상점. 상품 목록, 옵션 고르기, 장바구니, 단계형 주문이 있다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/samples.html?site=store>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/store/README.md>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 쪽

| 쪽 | 공개 주소 |
| --- | --- |
| 상품 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/store/index.html |
| 상품 상세 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/store/product.html |
| 장바구니 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/store/cart.html |
| 주문하기 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/store/checkout.html |

주로 쓰는 부품: [TopNav](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/TopNav.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [NumberInput](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/NumberInput.md), [Stepper](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stepper.md), [SelectableCard](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/SelectableCard.md), [Progress](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Progress.md).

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

## `examples/sample-site/store/README.md`

샘플 모음(`../README.md`)의 하나다. 관리 화면 `commerce/`와 같은 가상의 도자기 공방 「소담 공방」의 고객용 온라인 상점이다. 휴대폰부터 짜는 고객 화면에서 상품 격자, 옵션 고르기, 장바구니, 단계형 주문이 맞물리는지 본다.

상품 14개의 이름·옵션·가격·재고·배송비·출고 마감은 `../commerce/assets/data/catalog.js`를 그대로 불러온다(그 파일은 고치지 않는다). 그래서 관리 화면에서 품절인 국그릇과 분청 접시 30cm는 여기서도 품절이고, 판매 중지한 소금단지(P14)는 목록에 없다. 향꽂이(P13)는 맞는 사진이 없어 상점에서 팔지 않는다(`store-data.js`의 `NO_PHOTO`). 그래서 목록은 12개이고 분류는 식기 5 · 잔과 다기 5 · 화병과 소품 2(달항아리 화병·수저받침)다. 상점·상품·주문은 모두 예시 데이터이고 실제로 결제되지 않는다. 기준 시각은 2026-12-04(금) 14:00 KST로 고정했다.

### 여는 법

1. `examples/sample-site/store/index.html`을 브라우저로 연다. 서버는 필요 없다.
2. 장바구니가 비어 있으면 `cart.html?cart=demo`로 예시 장바구니를 채운다.

### 화면과 쓰는 컴포넌트

| 파일 | 화면 | 쓰는 컴포넌트 |
| --- | --- | --- |
| `index.html` | 상품 목록. 분류는 상단 메뉴(767px 이하는 막대 아래 분류 줄)가 맡는다. 도구 줄 한 줄(왼쪽 「상품 12개」, 오른쪽 「가격」 팝오버·「품절 빼기」·정렬, 모두 32px), 상품 카드 격자(1200px 이상 4열, 768px 이상 3열, 그 아래 2열, 열 사이 16px·줄 사이 32px, 640px 미만 12·24px), 사진 위 배지 하나(품절·일부 품절만 상태색 점), 결과 없음 | TopNav, Container, Heading, FilterBar, Popover, Slider(가격 상한), Checkbox, Select, Card(`cherrie-card--product`), AspectRatio, Badge, EmptyState, Skeleton |
| `product.html?id=P02` | 상품 상세. 사진 세 장과 작은 사진 고르기(고른 사진은 2px 잉크 테두리. 640px 미만에서는 첫 사진이 모서리 없이 화면 끝까지 차고, 작은 사진 줄 대신 사진 아래 점 단추 셋이 놓인다. 점은 8px, 누를 영역은 44×44), 이름(heading-1)과 「32,000원부터」 대표 가격, 옵션 요약 줄(「크기 18·24·30cm · 30cm 품절」, 767px 이하에서 누르면 옵션 시트가 열린다), 옵션(세로 한 열 56px 행 목록 「18cm · 32,000원 · 바로 출고」, 품절 행은 흐린 글자로 꺼짐), 각인 글자(P09, 12자, 글자 수와 오류), 포장(긴 이름), 수량, 합계, 장바구니 담기와 바로 주문(ActionBar. 768px 미만에서는 화면 바닥에 붙고, 두 단추가 옵션·수량을 고르는 아래 시트를 연다), 배송 안내·상품 정보·쓰는 법과 관리·교환과 반품을 네 항목으로 둔 아코디언 하나 | Breadcrumb, AspectRatio, ActionBar, BottomSheet(휴대폰 폭에서 옵션·수량), SelectableCard, TextField(글자 수·오류·흔들림), Radio, NumberInput, Button, Alert, MetadataList, Accordion, Toast(동작 단추) |
| `cart.html` | 장바구니. 수량 바꾸기, 빼기와 되돌리기, 품절된 줄 경고와 한 번에 빼기, 무료 배송까지 남은 금액, 빈 장바구니 | Heading, Badge, Alert, NumberInput(작게), Button, Progress(필드), Toast(되돌리기), EmptyState |
| `checkout.html` | 단계형 주문. 배송지 폼 검사(오류 요약), 결제 수단과 무통장입금 기한, 쿠폰(없는 번호·끝난 쿠폰·최소 금액), 확인과 동의, 결제 거절, 주문 완료 | Stepper, FormLayout(오류 요약), TextField, Select, SelectableCard, Alert, Badge, Checkbox, MetadataList(복사 단추), List, Spinner |

### 데이터

| 파일 | 하는 일 |
| --- | --- |
| `../commerce/assets/data/catalog.js` | 상품·옵션·가격·재고, 기본 배송비 3,000원, 무료 배송 기준 50,000원, 출고 마감 16시, 지역별 추가 배송비(제주 3,000원, 울릉군 5,000원), 입금 기한 3일. 읽기만 한다 |
| `assets/data/store-data.js` | 상점에만 쓰는 값: 분류, 상품 설명·크기·무게, 겨울 할인(찻잔 2인 세트 10%, 술잔 2개 15%), 포장, 쿠폰 셋, 결제 수단, 예시 장바구니 둘. faker(씨앗값 20261204)로 예시 주문자 셋(제주·서울·울릉)과 주문 번호를 만든다 |
| `assets/app.js` | 시나리오, 불러오기와 다시 시도, 장바구니 저장(localStorage), 금액 계산, 사진 자리, 날짜 꼴 |
| `assets/shell.js` | 위쪽 내비게이션, 휴대폰 메뉴, 아래 안내 줄 |
| `assets/index.js` · `product.js` · `cart.js` · `checkout.js` | 쪽마다의 화면 |

금액 규칙은 한 함수(`App.totals`)에 있다. 무료 배송 기준은 겨울 할인을 뺀 상품 금액이다. 쿠폰은 그 뒤에 빼고, 제주·도서산간 배송비는 무료 배송이어도 붙는다. 품절된 줄은 금액에 넣지 않는다.

사진: `shared/images.js`(전역 `SampleImages.products`, 키 P01~P14)의 사진을 `App.photo`가 쓰고, 사진이 없으면 「사진 준비 중」 빈 자리를 그린다.

데이터에 일부러 넣은 어려운 경우:

- 비싼 옵션: 달항아리 화병 중 148,000원(남은 수량 1개), 다기 세트 186,000원
- 긴 옵션 이름: 「선물 포장(한지 보자기와 손글씨 카드, 가격표는 빼고 보냅니다)」
- 할인·쿠폰·추가 배송비가 겹친 합계: 예시 장바구니 + 제주 + WINTER10 → 상품 335,000원, 할인 −5,600원, 쿠폰 −15,000원, 제주 3,000원, 합계 317,400원
- 담은 뒤 품절된 줄(국그릇), 주문 제작 줄(각인 머그, 각인 「할머니 여든 생신 축하」)
- 긴 상세 주소(제주 예시 주문자, `commerce`와 같은 문장)
- 끝난 쿠폰 FIRST3000, 최소 금액이 모자란 쿠폰

### 주소로 여는 상태

| 값 | 뜻 |
| --- | --- |
| `?cart=demo` | 예시 장바구니 다섯 줄로 바꾼다. 채운 뒤 주소에서 이 값을 지워, 새로 고쳐도 다시 덮지 않는다 |
| `?cart=small` | 수저받침·술잔 두 줄(38,100원, 술잔은 겨울 할인 15%). 무료 배송까지 11,900원 |
| `?scenario=late` | 같은 날 17:30. 출고 마감이 지나 12월 7일(월) 출고를 안내한다 |
| `?scenario=empty` | 파는 상품이 없고 장바구니도 비어 있다 |
| `?scenario=error` | 첫 불러오기가 실패한다. 「다시 시도」를 누르면 불러온다 |
| `index.html?cat=deco&price=20000&avail=1&sort=low` | 거르기 상태. 화면에서 바꾸면 주소에도 남는다. `price`는 가격 상한(원, 10,000 단위, 맨 끝 190,000이면 거르지 않아 주소에서 빠진다). `cat=deco&price=10000`은 결과 0개 |
| `product.html?id=P14` | 판매 중지 상품(`id=P13` 향꽂이도 같다). `id=X99`는 없는 상품 |
| `checkout.html?step=1\|2\|3` | 그 단계를 연다. 배송지가 덜 채워졌으면 1단계로 돌아간다 |
| `checkout.html?fill=jeju\|seoul\|ulleung` | faker 예시 주문자로 배송지를 채운다 |
| `checkout.html?pay=card\|easy\|deposit&coupon=WINTER10` | 결제 수단과 쿠폰을 미리 고른다 |
| `checkout.html?invalid=1` | 빈 배송지로 제출해 오류 다섯 칸과 요약을 보인다 |
| `checkout.html?payfail=1` | 카드·간편결제 제출이 한 번 거절된다 |
| `checkout.html?done=1` | 주문 완료 화면 |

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
