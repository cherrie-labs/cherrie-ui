# 자리

Armatura 샘플 사이트(분야: 예약, 밀도: `regular`). 원데이 수업·작업실 예약. 날짜와 시간대 고르기, 인원별 금액, 단계형 예약과 취소가 있다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/samples.html?site=booking>
- 원천: <https://yjun1806.github.io/armatura/examples/sample-site/booking/README.md>, <https://yjun1806.github.io/armatura/examples/sample-site/booking/capture.json>. 이 파일은 `examples/sample-site/system/build.py`(`agents.py`)가 원천에서 만든다. 손으로 고치지 않는다.
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 쪽

| 쪽 | 공개 주소 |
| --- | --- |
| 공방 수업과 작업실 찾기 | https://yjun1806.github.io/armatura/examples/sample-site/booking/index.html |
| 수업 상세 | https://yjun1806.github.io/armatura/examples/sample-site/booking/detail.html |
| 예약하기 | https://yjun1806.github.io/armatura/examples/sample-site/booking/reserve.html |
| 내 예약 | https://yjun1806.github.io/armatura/examples/sample-site/booking/mine.html |

주로 쓰는 부품: [DateRangeInput](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/DateRangeInput.md), [Calendar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Calendar.md), [SelectableCard](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SelectableCard.md), [Stepper](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stepper.md), [Dialog](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Dialog.md).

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

## `examples/sample-site/booking/README.md`

샘플 모음(`../README.md`)의 하나다. 동네 공방의 원데이 수업(도예·목공·향수 등)과 작업실 시간 대여를 예약하는 고객용 화면이다. 날짜·시간대·남은 자리·금액 계산이 얽힌 예약 흐름에서 컴포넌트끼리 맞물리는지 본다.

「자리」는 지어낸 서비스다. 공방·진행자·예약은 모두 예시 데이터이고 결제는 일어나지 않는다. 기준 시각은 2026-12-04(금) 14:00 KST로 고정이고, faker 씨앗값도 고정이라 몇 번을 열어도 같은 화면이 나온다. 고객이 보는 화면이라 문구는 합니다체다.

### 여는 법

1. `src/`를 바꿨으면 `python3 scripts/build_bundle.py`를 실행한다.
2. `examples/sample-site/booking/index.html`을 브라우저로 연다. 서버는 필요 없다.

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

`../shared/images.js`(전역 `SampleImages`)가 생기면 사진을 쓴다. 지금은 파일이 없어 사진 자리가 AspectRatio 빈 자리로, 진행자는 글자 아바타로 보인다. 파일이 생기면 네 HTML의 `assets/app.js` 앞에 `<script src="../shared/images.js"></script>` 한 줄을 넣는다. 없는 파일을 미리 부르면 콘솔 오류가 나서 아직 넣지 않았다. `App.imageOf`는 `SampleImages`의 모양(배열·키 사전, 문자열·`{ src, alt }`)을 모르는 채로 짜 두었다. 진행자 일부(`host.photo: null`)는 사진이 생겨도 글자 아바타로 남는다.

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

### 점검 순서

1. 캡처 검사를 돌린다. 이 폴더의 `capture.json`에 적힌 10개 상태를 찍는다.

   ```sh
   node tools/capture/capture.mjs --only 'Sample-booking-*' --out out/capture/booking
   ```

2. 직접 눌러 본다.
   - 찾기: 지역에 「애월」을 치고 고른 뒤 분류 「목공」을 켜면 빈 결과가 나온다. 「조건 지우기」로 돌아온다.
   - 상세: 인원을 1명과 2명으로 바꾸며 1자리 남은 시간대가 켜지고 꺼지는지 본다. 390px에서 달력이 칸 안에 드는지 본다.
   - 예약: 2단계를 비워 제출해 빈 칸 문구와 틀린 꼴 문구가 다른지 본다. 결제 중 스피너, 완료의 예약 번호 복사와 「일정에 추가」.
   - 내 예약: 겹친 두 예약 가운데 하나를 16:00으로 바꾸면 겹침 경고가 사라진다. 취소하면 탭 개수와 환불 금액이 바뀐다. 짧은 후기는 「10자 이상」 오류가 난다.

`assets/app.css`에는 이 샘플에만 있는 배치만 둔다. Armatura의 결함을 여기서 덮어 가리지 않는다.

### 지금 보이는 결함

2026-12-05 만들면서 찾았다. 고치지 않고 적어 둔다.

| 어디서 보이나 | 무엇 | 원인 |
| --- | --- | --- |
| `reserve.html?…&step=2&invalid=1`, 동의 체크박스 | 오류 문장이 체크박스 줄 안 왼쪽에 끼어 들어가 상자와 글자를 밀어낸다 | FieldValidate가 오류 문장을 「칸 바로 뒤」에 만든다. 체크박스 `input`은 `label.ui-check`(가로 flex) 안에 있어서 문장이 flex 자식이 된다 |
| 같은 화면, 휴대폰 번호·이메일 칸 | 오류 문장이 도움말보다 위에 붙는다. 도움말이 있는 칸과 없는 칸의 오류 위치가 다르다 | 위와 같은 원인(칸 바로 뒤에 삽입) |
| `reserve.js` 2단계 | 소비자 `submit` 처리기가 FieldValidate보다 먼저 붙으면 검증 없이 다음 단계로 넘어간다. 이 샘플은 처리기를 붙이기 전에 `Armatura.init`을 불러 피했다 | FieldValidate가 `submit`을 버블 단계에서 듣고 `preventDefault`만 한다. 검증 결과를 알리는 이벤트가 없어 소비자는 붙인 순서에 기대야 한다 |
| `detail.html` 예약 칸(폭 약 420px) | 달력 머리(월 이름과 앞뒤 단추)는 칸 폭을 다 쓰는데 날짜 표는 280px로 왼쪽에 붙어, 오른쪽 넘김 단추가 표에서 떨어져 보인다 | Calendar 표가 고정 폭이고 머리만 부모 폭을 따른다 |
| `detail.html?id=R09` | 모든 날이 꺼진 달력이 이번 달(12월)이 아니라 마지막 달(2027년 1월)을 연다 | 값이 없을 때 첫 포커스 날을 찾으며 꺼진 날을 건너뛰다 `max`까지 간다(추정) |
| 모든 달력 | 「오늘」 표시가 실제 시계(2026-12-05)를 따라, 기준 시각 12-04로 짠 화면과 하루 어긋난다 | Calendar·DateRangeInput에 기준 날짜를 주는 옵션이 없다(`dateUtil.today()`가 `new Date()`) |
| `index.html` 날짜 칸 | 빠른 범위가 과거 쪽(오늘·지난 7일·지난 30일·이번 달·지난달)만 있어 예약 화면에는 쓸 것이 없다. 이 샘플은 `data-presets=""`로 껐다 | 미래 범위(이번 주말·다음 7일)나 제품이 범위를 정의하는 방법이 없다 |
| `reserve.html?…&done=1` 예약 번호 줄 | 복사 단추가 있는 줄은 이름(`dt`)이 값보다 몇 px 위에 떠 다른 줄과 맞지 않는다 | MetadataList 값 칸이 단추 높이(32px)만큼 커지는데 이름 칸은 위 정렬이다 |
| `mine.html` 시간 바꾸기·후기 대화상자 | 폼을 머리·몸·발 바깥에 감싸면 세 부분 사이 간격이 사라진다. 이 샘플은 `form` 자체에 `ui-dialog`를 달았다 | Dialog 간격이 `.ui-dialog`의 grid `gap`이라 사이에 낀 요소가 있으면 안 먹는다. README에 폼 대화상자 마크업 안내가 없다 |
| 아이콘 | 매장·달력 X·달력 더하기·말풍선 글 아이콘이 없어 `map-pin`·`calendar-blank`·`chat-circle`로 대신했다 | `vendor/phosphor`에 들인 아이콘이 적다(결함이라기보다 들일 목록) |

고친 기록(2026-12-07, 밀도 적용): 네 쪽에 `regular` 밀도를 명시하고 본문을 쪽 틀(`<main class="ui-page">`)로 바꿨다. 찾는 조건 묶음은 카드(`ui-card`)다. 결과 카드는 한 줄에서 높이가 같다. 상세의 예약 칸에서 빈 알림 자리가 묶음 간격을 두 번 넣던 것(24px)을 비면 숨기게 고쳤다. 숫자 변형과 `--space-16` 이상 직접 값을 역할로 바꿨다. 휴대폰 번호 칸은 `ui-field--medium` 폭이다. 글자 단추(「이전」·「예약 취소」)가 든 단추 줄 둘(`reserve.js` 결제 단계, `mine.js` 예약 카드)만 `ui-cluster--16`을 남긴다. 여백 없는 글자 단추 옆은 부품 바닥처럼 밀도와 관계없이 16이다(CHANGELOG 「글자 단추와 아이콘 도구 단추를 나눴다」). 찾기 카드의 종류·분류 두 묶음 사이는 두 열 폼 줄과 같은 `ui-cluster--block`이다(24→16).

고친 기록(2026-12-06, 샘플 화면 검토): 내 예약 카드를 사진·글·오른쪽 칸(상태, 금액, 단추) 세 칸으로 나누고, 767px 아래에서는 오른쪽 칸을 글 아래로 내린다. 상세의 시간대 카드를 한 칸으로 쌓았다. 찾기 쪽의 종류 고르기를 분류와 같은 작은 토글 단추로 맞췄다. 상세·예약 쪽에서도 「찾기」가 지금 자리로 보인다. 예약 동의 문구에 환불 규정(3일 전까지 전액, 1~2일 전 50%, 당일 없음)을 적었다.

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
