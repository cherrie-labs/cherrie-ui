# 소담 공방 주문 관리

Armatura 샘플 사이트(분야: 업무 관리, 밀도: `compact`). 작은 도자기 가게의 주문·출고·재고. 상태가 14가지인 주문과 데이터 표가 중심이다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/samples.html?site=commerce>
- 원천: <https://yjun1806.github.io/armatura/examples/sample-site/commerce/README.md>, <https://yjun1806.github.io/armatura/examples/sample-site/commerce/capture.json>. 이 파일은 `examples/sample-site/system/build.py`(`agents.py`)가 원천에서 만든다. 손으로 고치지 않는다.
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 쪽

| 쪽 | 공개 주소 |
| --- | --- |
| 오늘 현황 | https://yjun1806.github.io/armatura/examples/sample-site/commerce/index.html |
| 주문 | https://yjun1806.github.io/armatura/examples/sample-site/commerce/orders.html |
| 상품 | https://yjun1806.github.io/armatura/examples/sample-site/commerce/products.html |
| 설정 | https://yjun1806.github.io/armatura/examples/sample-site/commerce/settings.html |

주로 쓰는 부품: [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [DataTable](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/DataTable.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Chart](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Chart.md), [Stat](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stat.md), [Dialog](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Dialog.md).

## 이 사이트 스타일로 만들기

1. 위 쪽 가운데 가장 가까운 쪽의 HTML 을 공개 주소에서 받아 마크업을 옮긴다.
2. 쪽 HTML 의 `../../../tokens.css`·`../../../components/bundle.css`·`bundle.js` 줄은 `armatura.css`·`armatura.js` 두 줄로 바꾼다(「불러올 파일」).
3. 사이트 스크립트(`assets/*.js`)는 화면 데모용 데이터와 그리기다. 제품 데이터로 바꾸고, 부품 마크업과 클래스는 주로 쓰는 부품의 짝 문서를 따른다.
4. `<html data-density="compact">`를 그대로 둔다.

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
<html lang="ko" data-theme="light" data-density="compact">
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

## `examples/sample-site/commerce/README.md`

샘플 모음(`../README.md`)의 하나다. 작은 가게의 주문·출고·재고를 다루는 관리 화면으로, 데이터가 많고 상태가 복잡한 업무 화면에서 컴포넌트끼리 맞물리는지 본다.

가상의 도자기 공방 「소담 공방」의 주문 관리 화면이다. 상점·고객·주문은 모두 예시 데이터다. 데이터는 목업 데이터 라이브러리 faker(한국어)로 만든다. 씨앗값과 기준 시각(2026-12-04 금요일 14:00 KST)을 고정해서, 몇 번을 열어도 같은 화면이 나온다.

### 여는 법

저장소의 빌드 결과를 그대로 불러온다. 복사본은 없다.

1. `src/`를 바꿨으면 `python3 scripts/build_bundle.py`를 실행한다.
2. `examples/sample-site/commerce/index.html`을 브라우저로 연다(문서 사이트 샘플 쪽 `examples/sample-site/system/samples.html`에서 들어가도 된다). 서버는 필요 없다.

### 화면과 쓰는 컴포넌트

| 파일 | 화면 | 쓰는 컴포넌트 |
| --- | --- | --- |
| `index.html` | 오늘 현황. 출고 마감 기준의 제목(마감 전·후, 주말을 건너뛴 다음 출고일), 어제 같은 시각과 견준 요약 숫자(한 면 묶음, 줄인 꼴), 확인이 필요한 주문, 30일 주문 차트(오늘 막대는 집계 중), 많이 팔린 상품(상품 사진이 붙은 순위 목록), 오래 기다린 출고 준비 주문. 767px 이하에서는 「송장 목록 받기」·「출고 처리 시작」이 본문 바닥 ActionBar로 내려간다 | AppShell, SidebarNav, MobileNav, Drawer, Heading, Button, ActionBar, Stat(`--joined`, `data-format="compact"`), Chart(막대·스파크라인, `highlight`, `partialFrom`), AspectRatio(상품 사진), Avatar(머리글자), Grid, Section, List, Badge, Table, EmptyState, Banner, Skeleton, Toast |
| `orders.html` | 주문 목록. 묶음(전체·처리 필요·진행 중·끝난 주문), 상태 거르기, 검색, 정렬, 쪽 넘김이 있다. 표는 `ui-table--compact`다. 행을 누르면 1024px 이상에서는 앱 틀 상세 칸(비모달)에, 그보다 좁으면 서랍에 상세와 처리 기록이 열린다. 상세 칸이 열린 동안 ↑↓로 행을 옮기면 상세가 따라 바뀐다. 600px보다 좁은 표는 2~3줄 목록 행으로 쌓이고(1행 주문 번호·상태·금액, 2행 상품·주문 일시), 상태 칩은 「필터 N」 단추 뒤 BottomSheet로 접힌다. 넓은 폭에서는 상태 칩이 검색 칸 옆 한 줄에 드는 만큼만 보이고 나머지는 +N 뒤에 접힌다(OverflowList). 상태마다 다른 동작(송장 등록, 입금 확인, 취소 승인과 되돌리기 등)이 있고, 여러 건을 골라 한 번에 출고한다. 검색 옆의 새로고침 단추는 아이콘뿐이라 Tooltip으로 이름을 보이고, 서랍의 배송지 머리에는 명세서·라벨 출력을 ButtonGroup으로 붙였으며, 송장 번호 복사 단추에도 Tooltip이 붙는다 | DataTable(`th[data-narrow]`, `setCurrent`), FilterBar(`data-narrow="sheet"`), OverflowList(상태 칩), BottomSheet, AppShell 상세 칸, SegmentedControl, Tag(거르기), Checkbox, Pagination, Tooltip, ButtonGroup, Drawer, Alert, MetadataList, Table, Timeline, Dialog, Select, TextField, FieldValidate, Toast |
| `products.html` | 상품과 재고. 옵션별 재고를 행 펼치기로 본다. 품절·일부 품절·재고 부족·주문 제작·판매 중지 상태가 있다 | DataTable(펼침 행), Alert, Badge, Table(겹친 표), Code |
| `settings.html` | 상점 정보 폼, 알림 스위치, 상점 닫기와 열기 | Container, FormLayout, TextField, Select, FieldValidate, Switch, List, Dialog, Spinner, Banner, Toast |

### 데이터

| 파일 | 하는 일 |
| --- | --- |
| `../shared/lib/faker-ko-10.6.0.min.js` | `@faker-js/faker` 10.6.0의 한국어판을 브라우저용 파일 하나로 묶은 것(MIT). 전역 `SampleFaker`로 쓴다. 모든 예시 사이트가 함께 쓴다 |
| `assets/data/catalog.js` | 손으로 정한 값. 주문 상태 14가지와 뜻, 상품 14개와 옵션·재고, 지역별 추가 배송비, 택배사, 결제 수단, 요청 사항과 취소·반품 사유, 일부러 넣는 긴 값 |
| `assets/data/generate.js` | faker로 고객·주소·주문을 만들고, 주문마다 기준 시각에 따라 상태·줄별 상태·환불·송장·처리 기록을 계산한다. 드문 상태(부분 출고, 배송 지연, 주소 확인 필요 등)는 최소 건수를 보장한다 |
| `assets/app.js` | 네 쪽이 함께 쓰는 조각: 불러오는 중, 오류와 다시 시도, 상점 닫힘 띠, 사이드바 개수. 처리가 필요한 주문은 `App.needsAction` 하나로 센다 |
| `assets/shell.js` | 사이드바, 상단 막대, 휴대폰 메뉴 서랍, 767px 이하의 아래 탭 막대(`../shared/tab-bar.js`)를 채운다 |
| `assets/order-detail.js` | 주문 상세(칸·서랍)의 내용과 상태별 동작 단추. 그릇 고르기는 `../shared/detail-host.js`가 한다 |

faker의 이름·주소는 그대로 쓴다. 그 밖의 값은 직접 만든다.

- 메일 주소: faker 한국어판의 사용자 이름 생성기가 깨진 문자열을 내서 직접 조합한다.
- 상품 이름: faker가 영어로 내서 `catalog.js`에 손으로 적었다.

faker를 다시 묶는 법:

```sh
mkdir fk && cd fk && npm init -y && npm i @faker-js/faker@10.6.0 esbuild
echo "export { faker } from '@faker-js/faker/locale/ko';" > entry.mjs
npx esbuild entry.mjs --bundle --format=iife --global-name=SampleFaker --minify > faker-ko-10.6.0.min.js
```

데이터에 일부러 넣은 어려운 경우:

- 긴 받는 분 이름 「알렉산드라 크리스티나 페트로바」(`SD-25190`)와 긴 상세 주소·요청 사항
- 회사 이름 받는 분 「(주)온담디자인스튜디오 구매팀」(`SD-25186`)
- 한 주문 안에서 줄마다 다른 상태(부분 출고, 제작 중)
- 부분 환불(왕복 배송비 차감), 제주·울릉 추가 배송비, 쿠폰 할인, 무료 배송 기준
- 무통장입금의 입금 기한과 기한 넘김
- 주문 약 9,900건(`huge`), 0건(`empty`), 불러오기 실패(`error`)

### 주소로 여는 상태

| 값 | 뜻 |
| --- | --- |
| `?scenario=late` | 같은 날 17:30. 출고 마감이 지나 다음 출고일(월요일)을 안내한다 |
| `?scenario=closed` | 상점을 닫아 둔 상태. 모든 쪽 위에 띠가 뜬다 |
| `?scenario=empty` | 상점을 막 열어 주문이 없다 |
| `?scenario=error` | 불러오기가 실패한다. 「다시 시도」 단추가 나온다 |
| `?scenario=huge` | 주문 약 9,900건 |
| `orders.html?group=action` | 「처리 필요」 묶음 |
| `orders.html?status=출고 준비` | 그 상태로 거른다 |
| `orders.html?open=SD-25190` | 그 주문의 상세를 연다(1024px 이상은 상세 칸, 그 아래는 서랍). `open=status:부분 출고`는 그 상태의 첫 주문을 연다 |
| `orders.html?act=tip` | 새로고침 단추의 Tooltip을 연 채로 연다 |
| `orders.html?open=…&act=invoice` | 서랍에 이어 송장 등록 대화상자를 연다. `&invalid=1`을 붙이면 빈 칸으로 제출해 오류를 보인다 |
| `products.html?expand=P02` | 그 상품의 옵션을 펼친다 |
| `settings.html?invalid=1` | 폼 세 칸에 틀린 값을 넣고 제출한다 |
| `settings.html?act=close` | 상점 닫기 확인 대화상자를 연다 |

시나리오 값은 화면 안의 링크를 따라가도 유지된다.

### 점검 순서

1. 캡처 검사를 돌린다. 이 폴더의 `capture.json`에 적힌 18개 상태를 밝음·어두움 × 1200·390px로 찍고, 콘솔 오류·넘침·아이콘·대비를 검사한다.

   ```sh
   node tools/capture/capture.mjs --only 'Sample-commerce-*' --out out/capture/commerce
   ```

2. `out/capture/commerce/index.html`을 열어 눈으로 본다. 검사를 통과해도 배치가 무너질 수 있다. 예를 들어 없는 그리드 칸 이름을 써도 오류가 나지 않는다.
3. 직접 눌러 본다.
   - 주문: 묶음 바꾸기, 상태 거르기, 검색 결과 없음
   - 상세: 1200px에서 행 누르기(상세 칸), ↑↓로 행 옮기기(상세가 따라 바뀜), 칸 안에서 Esc로 닫기. 390px에서 행 누르기(서랍)
   - 390px: 「필터」 단추로 시트 열기, 칩 고르기, 「초기화」, 단추의 「필터 N」 숫자
   - 처리: 입금 확인(사이드바 개수가 준다), 취소 승인 뒤 알림의 「되돌리기」
   - 송장 등록: 틀린 번호로 오류를 본 뒤 바르게 등록하기
   - 일괄 처리: 상태가 섞인 다섯 건을 골라 출고하면, 건너뛴 건수가 알림에 나온다
   - 설정: 상점 닫기와 열기

`assets/app.css`에는 이 샘플에만 있는 배치만 둔다. Armatura의 결함을 여기서 덮어 가리지 않는다. 결함은 `src/`에서 고친다.

### 지금 보이는 결함

2026-12-05 검토에서 찾은 결함은 모두 `src/`에서 고쳤다. 새로 찾으면 아래 표에 적는다.

| 어디서 보이나 | 무엇 | 원인 |
| --- | --- | --- |

고친 기록(2026-12-05):

- 한글 라벨의 낱말 사이가 넓던 것: 표지 글자(`overline`)를 본문 글꼴로 바꿨다. 고정폭 글꼴은 숫자·코드에만 쓴다.
- 좁은 표에서 한글이 글자 단위로 꺾이던 것: 칸에 `word-break: keep-all`, 번호에는 `ui-table__nowrap`.
- 묶음 고르기가 좁은 폭에서 잘리던 것: SegmentedControl이 가로로 밀리고, 알약은 고른 칸의 실제 자리에 놓인다.
- `ui-grid__span-7`이 없던 것: 7과 10을 더했다. 오늘 현황은 다시 7:5다.
- 제목 옆 동작 단추가 좁은 폭에서 오른쪽에 붙던 것: 줄 폭 520px 이하에서 왼쪽에서 시작한다.
- 절 머리의 링크가 옆 글자보다 크던 것: 동작 자리가 14px를 준다.
- 빈 칸과 틀린 꼴에 같은 오류 문구가 나오던 것: `data-error-missing`, `data-error-invalid`.
- 이벤트 이름이 섞이던 것: `ui-<부품>:<사건>`으로 맞췄다(옛 이름도 한동안 함께 오른다).
- 서랍 머리(61px)와 상단 막대(56px)의 높이가 다르던 것: 머리 막대 높이 토큰 `bar`(56px)를 두고 상단 막대·상단 내비게이션·서랍 머리·휴대폰 메뉴 머리·사이드바 상호 줄이 모두 쓴다.
- 「상점 닫기…」의 「…」가 글자가 잘린 것처럼 보이던 것: 대화상자를 여는 단추에 「…」를 붙이지 않는다(`copy.md`). 여는 단추에는 `aria-haspopup="dialog"`가 자동으로 붙는다.

고친 기록(2026-12-08, 화면 구성 검토): 설정 쪽에 쪽 제목 「설정」을 달고 가운데 한 열(`data-width="narrow"`)로 두었다. 상점 닫기는 카드 대신 설정 행(왼쪽 상태·설명, 오른쪽 단추)이다. 오늘 현황의 세 목록을 카드 목록 하나로 통일했고, 아래 두 절은 `ui-grid--align-heads`라 표와 목록 상자의 윗선이 같다. 두 절의 본문 상자는 제 내용 높이에서 끝난다(짧은 목록이 옆 표 높이까지 늘어나지 않는다). 출고할 주문이 없으면 머리 단추와 「모두 보기」를 빼되, 두 절은 그대로 나란히 둔다(왼쪽에 빈 상태, 오른쪽에 많이 팔린 상품) — 목록을 본문 폭 전체로 펴면 넓은 화면에서 상품 이름과 판매 수량이 1,000px 넘게 벌어진다. 주문 상세 알림 문구는 `catalog.js`의 `STATUS[].next` 한곳에 둔다. 상점 잘못 반품은 첫 상품 1개만 돌려받으므로, 그 줄 수량이 2개 이상이면 상품 줄 상태가 「1개 반품됨」이다. 빈 화면 쪽 제목은 「오늘 현황」, 오류 화면도 쪽 제목을 남긴다. 주문 상세 알림 제목은 상태 배지를 되풀이하지 않고 다음 할 일을 말한다(「주소를 고쳐 다시 보내세요」). 환불 끝난 주문의 상품 줄은 「반품됨」이고, 환불 금액 옆에 차액 까닭(「왕복 배송비 6,000원 차감」 등)을 적는다.

고친 기록(2026-12-07, 밀도 적용): 네 쪽을 `compact` 밀도로 옮겼다(`<html data-density="compact">`). 본문은 쪽 틀(`ui-page`)에 담고 주문 쪽만 `data-width="full"`이라 1920px에서도 표가 본문 끝까지 간다. 크기 변형(`ui-btn--sm`·`ui-table--compact`)을 지우고 밀도 값을 따른다. 주문 표에 행 높이 탭(한 줄 · 기본 · 넉넉)을 달았다. 1440×900에서 기본 49px 행 12줄, 한 줄 33px 행 18줄, 1280×720에서 8줄 · 13줄이 보인다. 설정 쪽은 읽는 쪽 틀, 상점 닫기 줄은 카드다. 재고 0 칸이 본문 줄 높이(Text)로 행을 1px 늘리던 것을 색만 바꾸게 고쳤다. 주문 표는 상품 열, 상품 표는 상품 이름 열이 남는 폭을 갖는다(열 머리 `ui-table__primary`). 주문 번호 열은 식별자라 `ui-table__nowrap`이고, 결제 수단·결제 금액·주문 일시·가격 칸도 꺾지 않아 내용 폭이다. 1920px 주문 표에서 상태 열이 226px에서 105px(내용 폭)로, 상품 열이 1001px로 바뀌었다. 재고 칸의 「주문 제작」·「0」은 칸 글자색 `ui-table__muted`·`ui-table__danger`다(샘플 CSS의 `.app-stock--*`를 지웠다).

고친 기록(2026-12-06, 샘플 화면 검토): 대시보드 주문 일시 칸이 날짜를 두 번 찍던 것을 날짜 한 줄과 상대 시간(7일 넘으면 「N일 전」) 한 줄로 바꿨다. 주문 목록의 상태 거르기 태그에 상태 색 점을 붙이고, 390px에서는 상태·금액 칸을 감춰 첫 칸 아래 줄로 옮겼다. 주문 서랍의 품목은 좁은 화면에서 목록으로, 넓은 화면에서 표로 그린다. 머리에 「샘플 모음」 링크를 두었다.

고친 기록(2026-12-06, 모바일 CSS 작업):

- 주문 상태 배지를 뜻에 맞췄다. 입금 대기·재고 대기(외부를 기다림)는 중립, 출고 준비·제작 중·부분 출고·배송 중은 info, 취소 요청·반품 요청·배송 지연(운영자 조치)은 warning, 입금 기한 지남·주소 확인 필요(막힘)는 danger, 배송 완료는 success다. 상세의 경고 상자도 warning·danger 상태에만 뜬다.
- 사이드바 「주문 24」와 오늘 현황 「확인이 필요한 주문 26」이 달랐다. 앞은 「처리 필요」 묶음만, 뒤는 거기에 배송 지연을 더해 셌기 때문이다. 배송 지연을 「처리 필요」 묶음으로 옮기고 세 곳이 모두 `App.needsAction`으로 센다.
- 오늘 현황 숫자를 한 면 묶음(`ui-stat-group--joined`)으로 묶고 정밀도를 `data-format="compact"` 하나로 맞췄다. 전에는 「이번 달 매출」만 줄인 꼴이고 나머지는 천 단위 쉼표였다. 390px에서는 두 열이다.
- 30일 주문 차트와 스파크라인은 계열이 하나라 `data-1`로 그린다. 오늘 막대 하나만 `highlight`로 key 색이고, 집계 중(`partialFrom`)이라 옅다.
- 주문 목록 제목 아래의 위치 안내(「오른쪽에 열립니다」, 「왼쪽 상자로」)를 지웠다. 상세는 화면 폭에 따라 칸이나 서랍으로 열려 위치 낱말이 맞지 않는다.
- 767px 이하에서 상단 막대의 메뉴 단추 대신 아래 탭 막대(MobileNav) 네 칸으로 화면을 오간다.
- 운영자 아바타의 인물 사진을 걷고 머리글자(「김」)만 둔다.

고친 기록(2026-12-07, title 말풍선 걷기): 마우스를 올려야 보이는 `title`에만 둔 정보를 걷었다. 휴대폰에는 마우스 올림이 없다. 「확인이 필요한 주문」의 상태 설명은 한 줄 말줄임과 `title` 대신 줄을 바꿔 전체가 보인다. 오늘 현황 숫자는 줄인 꼴만 보이고 정확한 값을 `title`에 남기지 않는다. 대시보드 주문 일시 아래 지난 시간은 하루가 넘으면 「N일 전」으로 센다.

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
