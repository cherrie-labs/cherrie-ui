# 소담 공방 상점

Armatura 샘플 사이트(분야: 쇼핑몰, 밀도: `regular`). 주문 관리와 같은 가게의 고객용 상점. 상품 목록, 옵션 고르기, 장바구니, 단계형 주문이 있다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/samples.html?site=store>
- 원천: <https://yjun1806.github.io/armatura/examples/sample-site/store/README.md>, <https://yjun1806.github.io/armatura/examples/sample-site/store/capture.json>. 이 파일은 `examples/sample-site/system/build.py`(`agents.py`)가 원천에서 만든다. 손으로 고치지 않는다.
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 쪽

| 쪽 | 공개 주소 |
| --- | --- |
| 상품 | https://yjun1806.github.io/armatura/examples/sample-site/store/index.html |
| 상품 상세 | https://yjun1806.github.io/armatura/examples/sample-site/store/product.html |
| 장바구니 | https://yjun1806.github.io/armatura/examples/sample-site/store/cart.html |
| 주문하기 | https://yjun1806.github.io/armatura/examples/sample-site/store/checkout.html |

주로 쓰는 부품: [TopNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TopNav.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [NumberInput](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/NumberInput.md), [Stepper](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stepper.md), [SelectableCard](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SelectableCard.md), [Progress](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Progress.md).

## 이 사이트 스타일로 만들기

1. 위 쪽 가운데 가장 가까운 쪽의 HTML 을 공개 주소에서 받아 마크업을 옮긴다.
2. 쪽 HTML 의 `../../../tokens.css`·`../../../components/bundle.css`·`bundle.js` 줄은 `armatura.css`·`armatura.js` 두 줄로 바꾼다(「불러올 파일」).
3. 사이트 스크립트(`assets/*.js`)는 화면 데모용 데이터와 그리기다. 제품 데이터로 바꾸고, 부품 마크업과 클래스는 주로 쓰는 부품의 짝 문서를 따른다.
4. `<html data-density="regular">`를 그대로 둔다.

## 불러올 파일

시험에는 공개 주소를 바로 부른다. 공개 주소는 저장소 `main`을 내보내므로 PR이 병합될 때마다 바뀐다. 제품에는 판을 고정한 주소를 부르거나 그 판의 파일을 내려받는다.

판은 `v0.1.<N>` 꼴이고, PR이 병합될 때마다 N이 하나씩 오른다. 판 목록과 판마다 바뀐 내용은 <https://github.com/yjun1806/armatura/releases>에 있다. 판 고정 주소의 `<N>`에 고른 판 번호를 넣는다. 내려받으려면 `curl -fsSLO https://github.com/yjun1806/armatura/releases/download/v0.1.<N>/armatura.css`(스크립트는 `armatura.js`)로 그 판의 릴리스 파일을 받는다. 릴리스 파일은 첫 줄에 판 머리(`/* Armatura @v0.1.<N> …`)가 찍혀 있다.

| 무엇 | 공개 주소(시험용) | 판 고정 주소(제품용) | 복사 경로(Armatura 저장소 안) |
| --- | --- | --- | --- |
| CSS(토큰 포함) | https://yjun1806.github.io/armatura/dist/armatura.css | https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.1.<N>/dist/armatura.css | `dist/armatura.css` |
| 스크립트 | https://yjun1806.github.io/armatura/dist/armatura.js | https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.1.<N>/dist/armatura.js | `dist/armatura.js` |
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
<link rel="stylesheet" href="armatura.css">
</head>
<body class="ui-root">
  <main class="ui-page">
    <header class="ui-page-header">
      <div class="ui-page-header__row">
        <h1 class="ui-page-header__title">쪽 제목</h1>
        <div class="ui-page-header__actions"><!-- 쪽 동작 단추(있으면) --></div>
      </div>
      <p class="ui-page-header__desc">쪽 설명 한 줄</p>
    </header>
    <!-- 아래 「마크업」을 여기에 둔다. 절이 여럿이면 Section, 입력 칸 묶음은 FormLayout 으로 묶는다 -->
  </main>
  <script src="armatura.js"></script>
</body>
</html>
```

한 쪽 화면은 쪽 틀 `ui-page`(쪽 머리 `ui-page-header`)에 담는다. 쪽 틀과 절의 마크업은 [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md)·[Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md) README 「마크업」 첫 코드 그대로다:

`Page`:

```html
<!-- 상단 막대 사이트: 한 열 쪽 -->
<header class="ui-top-nav">…</header>
<main class="ui-page">
  <header class="ui-page-header">…</header>
  …덩어리 또는 절…
</main>

<!-- 앱 틀 사이트: 본문 안의 쪽. 여백은 앱 틀 본문이 준다 -->
<main class="ui-app-shell__main">
  <div class="ui-page" data-frame="read">
    <header class="ui-page-header">…</header>
    <div class="ui-page__body">…절…</div>
    <aside class="ui-page__aside"><nav class="ui-toc ui-toc--sticky" data-ui="toc">…</nav></aside>
  </div>
</main>

<!-- 띠 쪽 -->
<main class="ui-page" data-frame="bands">
  <section class="ui-band">…</section>
  <section class="ui-band ui-band--subtle">…</section>
</main>

<!-- 왼쪽 탐색이 있는 문서 사이트 -->
<header class="ui-top-nav ui-top-nav--full">…</header>
<div class="ui-page-shell">
  <nav class="ui-page-shell__nav" aria-label="문서 탐색"><div class="ui-sidebar">…</div></nav>
  <main class="ui-page" data-frame="read">…</main>
</div>
```

`Section`:

```html
<section class="ui-section" aria-labelledby="s-open">
  <div class="ui-section__header">
    <div class="ui-section__heading">
      <p class="ui-section__eyebrow">이번 주</p>
      <div class="ui-section__titleline">
        <h2 class="ui-section__title" id="s-open">열린 항목</h2>
        <span class="ui-section__count">3</span>
      </div>
      <p class="ui-section__desc">아직 끝나지 않은 일을 보여 줍니다.</p>
    </div>
    <div class="ui-section__actions">
      <button type="button" class="ui-btn ui-btn--secondary ui-btn--sm">항목 추가</button>
    </div>
  </div>
  …내용…
</section>
```

- `class="ui-root"`를 앱 바깥 요소에 단다. `data-theme`은 `light`·`dark`이고, 없으면 시스템 설정을 따른다.
- `data-density`는 `compact` · `regular` · `spacious`다. 사이트 하나에 밀도 하나다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 견본 테마(`ink`(먹) · `forest`(숲) · `plum`(자두))를 쓰려면 `armatura.css` 뒤에 `https://yjun1806.github.io/armatura/themes/<id>.css`를 더 불러온다([테마](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/themes.md)).
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--`를 붙여 `var(--space-16)`·`var(--border)`·`var(--text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `ui-cluster`, 세로 쌓기는 `ui-stack`, 칸 나누기는 `ui-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="ui-icon" data-icon="<이름>"></i>`)은 `armatura.js`가 svg 로 바꾼다. 스크립트를 빼면 아이콘이 비어 보인다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## `examples/sample-site/store/README.md`

샘플 모음(`../README.md`)의 하나다. 관리 화면 `commerce/`와 같은 가상의 도자기 공방 「소담 공방」의 고객용 온라인 상점이다. 휴대폰부터 짜는 고객 화면에서 상품 격자, 옵션 고르기, 장바구니, 단계형 주문이 맞물리는지 본다.

상품 14개의 이름·옵션·가격·재고·배송비·출고 마감은 `../commerce/assets/data/catalog.js`를 그대로 불러온다(그 파일은 고치지 않는다). 그래서 관리 화면에서 품절인 국그릇과 분청 접시 30cm는 여기서도 품절이고, 판매 중지한 소금단지(P14)는 목록에 없다. 향꽂이(P13)는 맞는 사진이 없어 상점에서 팔지 않는다(`store-data.js`의 `NO_PHOTO`). 그래서 목록은 12개이고 분류는 식기 5 · 잔과 다기 5 · 화병과 소품 2(달항아리 화병·수저받침)다. 상점·상품·주문은 모두 예시 데이터이고 실제로 결제되지 않는다. 기준 시각은 2026-12-04(금) 14:00 KST로 고정했다.

### 여는 법

1. `src/`를 바꿨으면 `python3 scripts/build_bundle.py`를 실행한다.
2. `examples/sample-site/store/index.html`을 브라우저로 연다. 서버는 필요 없다.
3. 장바구니가 비어 있으면 `cart.html?cart=demo`로 예시 장바구니를 채운다.

### 화면과 쓰는 컴포넌트

| 파일 | 화면 | 쓰는 컴포넌트 |
| --- | --- | --- |
| `index.html` | 상품 목록. 분류는 상단 메뉴(767px 이하는 막대 아래 분류 줄)가 맡는다. 도구 줄 한 줄(왼쪽 「상품 12개」, 오른쪽 「가격」 팝오버·「품절 빼기」·정렬, 모두 32px), 상품 카드 격자(1200px 이상 4열, 768px 이상 3열, 그 아래 2열, 열 사이 16px·줄 사이 32px, 600px 미만 12·24px), 사진 위 배지 하나(품절·일부 품절만 상태색 점), 결과 없음 | TopNav, Container, Heading, FilterBar, Popover, Slider(가격 상한), Checkbox, Select, Card(`ui-card--product`), AspectRatio, Badge, EmptyState, Skeleton |
| `product.html?id=P02` | 상품 상세. 사진 세 장과 작은 사진 고르기(고른 사진은 2px 잉크 테두리. 600px 미만에서는 첫 사진이 모서리 없이 화면 끝까지 차고, 작은 사진 줄 대신 사진 아래 점 단추 셋이 놓인다. 점은 8px, 누를 영역은 44×44), 이름(heading-1)과 「32,000원부터」 대표 가격, 옵션 요약 줄(「크기 18·24·30cm · 30cm 품절」, 767px 이하에서 누르면 옵션 시트가 열린다), 옵션(세로 한 열 56px 행 목록 「18cm · 32,000원 · 바로 출고」, 품절 행은 흐린 글자로 꺼짐), 각인 글자(P09, 12자, 글자 수와 오류), 포장(긴 이름), 수량, 합계, 장바구니 담기와 바로 주문(ActionBar. 768px 미만에서는 화면 바닥에 붙고, 두 단추가 옵션·수량을 고르는 아래 시트를 연다), 배송 안내·상품 정보·쓰는 법과 관리·교환과 반품을 네 항목으로 둔 아코디언 하나 | Breadcrumb, AspectRatio, ActionBar, BottomSheet(휴대폰 폭에서 옵션·수량), SelectableCard, TextField(글자 수·오류·흔들림), Radio, NumberInput, Button, Alert, MetadataList, Accordion, Toast(동작 단추) |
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

사진: `shared/images.js`(전역 `SampleImages.products`, 키 P01~P14)가 생기면 `App.photo`가 사진을 쓰고, 없으면 「사진 준비 중」 빈 자리를 그린다. 2026-12-05 현재 파일이 없어 네 쪽의 `<script>`에 넣지 않았다. 파일이 생기면 각 쪽의 `catalog.js` 줄 앞에 `<script src="../shared/images.js"></script>`를 더한다. 없는 파일을 부르면 콘솔 오류가 난다.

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

### 점검 순서

1. 캡처 검사를 돌린다. 이 폴더의 `capture.json`에 적힌 10개 상태를 찍는다.

   ```sh
   node tools/capture/capture.mjs --only 'Sample-store-*' --out out/capture/store
   ```

2. 찍은 화면을 390px과 1440px, 밝음과 어두움에서 눈으로 본다.
3. 직접 눌러 본다.
   - 목록: 분류(상단 메뉴·분류 줄 링크), 가격 상한(「가격」 단추를 눌러 팝오버의 슬라이더를 끌거나 방향키·Home·End로 옮긴다), 품절 빼기, 정렬. `화병과 소품` + 가격 상한 10,000원이면 결과 없음과 「조건 지우기」
   - 상세(휴대폰 폭 390px): 「장바구니에 담기」가 옵션·수량 시트를 연다. P09는 시트 안에서 빈 각인으로 담으면 시트가 열린 채 오류가 나고, 바르게 쓰면 시트가 닫히고 담기 알림이 뜬다. 창을 768px 이상으로 넓히면 칸이 쪽 안으로 돌아간다
   - 상세(P09): 빈 각인으로 담기 → 오류와 흔들림, 「!」를 넣으면 다른 오류, 바르게 쓰면 담기 알림과 위쪽 개수 배지가 튄다
   - 상세(P04): 「중」을 담은 뒤 한 번 더 담으면 남은 수량 알림
   - 장바구니: 수량 더하기로 무료 배송 막대가 바뀌는지, 빼기 뒤 「되돌리기」로 같은 자리에 돌아오는지
   - 주문: 1단계 빈 제출 → 오류 요약 링크, 2단계 무통장입금 고르기와 쿠폰 셋, 3단계 동의 없이 제출, `payfail=1`로 거절 알림

`assets/app.css`에는 이 샘플에만 있는 배치만 둔다. Armatura의 결함을 여기서 덮어 가리지 않는다. 결함은 `src/`에서 고친다.

### 지금 보이는 결함

2026-12-05 ego 브라우저로 1440·390px, 밝음·어두움에서 확인했다.

| 어디서 보이나 | 무엇 | 원인 |
| --- | --- | --- |
| 위쪽 내비게이션의 장바구니 개수(`ui-badge--count`) | 0개일 때 `hidden`을 달아도 「0」 배지가 보인다. 이 샘플은 0개면 배지를 그리지 않는 것으로 피했다(`app.js` `updateCount`) | `bundle.css`에 전역 `[hidden] { display: none }`이 없고 컴포넌트마다 따로 둔다. `.ui-badge { display: inline-flex }`가 브라우저 기본 `[hidden]`을 이긴다. Badge 말고도 `[hidden]` 규칙이 없는 부품은 같을 것으로 추정 |
| `cart.html?cart=demo` 주문 금액의 무료 배송 막대 값(`ui-progress-field__value`) | 「329,400원 / 50,000원」의 「원」이 고정폭 글꼴 대체 글자로 그려져 글자 사이가 벌어진다 | 값 자리가 `font-mono`다. `docs/foundations/type.md` 「글자」는 한글 문장에 고정폭 글꼴을 쓰지 말라고 하는데, 값에 단위가 붙으면 한글이 들어간다 |
| `checkout.html?…&done=1` 주문 번호 줄(`ui-metadata--horizontal` + `ui-metadata__copy`) | 키 「주문 번호」가 값 글자보다 약 7px 위에 놓인다 | 값 칸 안의 32px 복사 단추가 줄 높이를 키우는데 키는 위쪽에 맞춘다(추정) |

결함은 아니지만 알아 둘 것: Phosphor 묶음(`vendor/phosphor/`)에 장바구니·가방·트럭 아이콘이 없어 장바구니 단추는 글자로만 둔다.

고친 기록(2026-12-07, 밀도 적용): 네 쪽에 `regular` 밀도를 명시하고 본문을 쪽 틀(`<main class="ui-page">`)로 바꿨다. `app-main`이 선언하던 옛 쪽 아래 여백(`--page-bottom`)과 위아래 여백을 지우고, 바깥 감싸개 `<div class="app-page">`와 `app-main` 클래스도 지웠다. 바닥 안내 줄을 화면 아래에 붙이는 일은 `body`의 세로 flex 줄과 쪽 틀의 `flex: 1 1 auto`가 맡는다. 쪽 이름(`data-page`)은 `body`에 단다. 휴대폰 바닥 구매 단추 줄은 쪽 틀의 아래 여백만큼 내려가 바닥에 붙는다. 숫자 변형과 `--space-16` 이상 직접 값을 역할(`gap-*`·`pad-box-*`)로 바꿨다. 주소 단계 제목을 폼 밖으로 꺼내 제목 아래가 위보다 좁다. 연락처는 `ui-field--medium`, 우편번호는 `ui-field--short` 폭이다.

고친 기록(2026-12-06, 샘플 화면 검토): 상품 카드의 할인·품절 배지를 사진 위에 얹고 설명을 두 줄로 줄였다. 상품 쪽 옵션 카드를 한 칸으로 쌓고, 390px에서 「장바구니에 담기·바로 주문하기」를 화면 아래 고정 줄로 두었다. 알림은 `data-sticky-bottom`으로 그 줄 위에 뜬다. 상품 쪽에서도 TopNav의 해당 분류가 지금 자리로 보이게 `aria-current="page"`를 붙였다(DS가 `page` 값만 꾸미므로 `location`이 아니라 `page`를 썼다). 장바구니의 무료 배송 줄은 「무료 배송 조건을 채웠습니다 · 50,000원 이상 · 무료 배송」으로 바꿨다. 머리에 「샘플 모음」 링크를 두고 메뉴 바닥 단추는 뺐다.

남은 것: 조건에 맞는 상품이 없을 때 빈 상태의 깔때기 아이콘이 24px로 다른 아이콘(20px)보다 크다. EmptyState(`ui-empty__mark`)의 정해진 크기라 `src/` 몫으로 남긴다.

고친 기록(2026-12-06, 모바일 CSS 작업):

- 네 쪽의 `<html>`에 `data-preset="consumer"`를 단다. 소비자 화면 프리셋이라 주 단추(`ui-btn--primary`)가 검정 대신 체리(`key-solid`)가 된다. 다른 아홉 샘플은 기본값(검정 주 단추)이다.
- 위 막대의 「장바구니」 글자 링크를 장바구니 아이콘과 개수 배지(`ui-badge--count`)로 바꿨다. 이름은 `aria-label`(「장바구니, 상품 N개」)이 말한다.
- 상품 목록 카드를 `ui-card--product`(테두리 없는 1:1 사진, 이름·설명·가격 한 줄씩)로 바꾸고, 격자를 4·3·2열로 고정했다. 390px에서 사진은 약 170px 정사각이다. 사진은 그대로다.
- 상품 쪽의 샘플 전용 하단 고정 줄(`app.css`의 `.app-buy__actions` 규칙)을 지우고 ActionBar로 바꿨다. 767px 이하에서는 `product.js`가 줄을 본문(`.app-main`) 끝으로 옮겨 sticky로 화면 바닥에 붙인다. 넓은 화면에서는 폼 끝에 오른쪽 정렬로 놓인다. 주 단추(장바구니에 담기)를 줄의 끝에 둔다.

## 끝나면 확인할 것

1. 콘솔 오류가 0개인지 본다.
2. 아이콘 자리가 모두 그려졌는지 본다. 콘솔에서 `document.querySelectorAll('i.ui-icon[data-icon]').length`가 `0`이면 `armatura.js`가 모두 svg 로 바꿨다.
3. `<html data-theme>`을 `light`와 `dark`로 바꿔 한 번씩 연다. 글자가 바탕에 묻히지 않는지 본다.
4. 색을 Armatura 토큰(`var(--text)` 같은)으로만 칠했는지 본다. 토큰끼리의 대비는 원본 검사 `scripts/check_contrast.py`(글자 4.5:1, 선·큰 글자 3:1)를 통과한 값이다. 제품이 새 색을 더했으면 그 글자·바탕 쌍을 같은 기준으로 잰다.
5. 창 폭을 390px로 줄여 연다. 콘솔에서 `document.documentElement.scrollWidth <= innerWidth`가 `true`여야 가로 넘침이 없다. 이 문서의 「좁은 폭」 절대로 배치가 바뀌는지 본다.
6. 키보드 Tab 으로 조작 요소를 모두 지나가 본다. 포커스 윤곽(2px `focus-ring`)이 보이고, 글자 없는 단추에는 `aria-label`이 있어야 한다.
7. 간격 규칙을 검사한다. 검사기는 `tokens.json`을 한 폴더 위에서 읽는다:

   ```sh
   mkdir -p .armatura-check/scripts
   curl -fsSL -o .armatura-check/scripts/check_spacing.py https://yjun1806.github.io/armatura/scripts/check_spacing.py
   curl -fsSL -o .armatura-check/tokens.json https://yjun1806.github.io/armatura/tokens.json
   python3 .armatura-check/scripts/check_spacing.py --root <화면 폴더> --verbose
   ```

   나온 경고(원시 간격 `padding: 13px`, `data-density` 없음 등)를 고친다.

브라우저나 웹을 쓸 수 없어 위 번호 가운데 돌리지 못한 것이 있으면, 그 대신 글로 대조한다. 쓴 `ui-` 클래스가 모두 이 문서나 관련 짝 문서에 나오는지, `style`과 `<style>`의 색·간격이 모두 `var(--…)`인지, 글자 없는 단추에 `aria-label`이 있는지 본다. 돌리지 못한 확인은 결과 보고에 적는다.
