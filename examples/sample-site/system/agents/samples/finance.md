# 살림

Armatura 샘플 사이트(분야: 가계부, 밀도: `regular`). 한 가구의 수입·지출·예산. 큰 숫자, 차트, 거래 표, 예산 사용률이 중심이다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/samples.html?site=finance>
- 원천: <https://yjun1806.github.io/armatura/examples/sample-site/finance/README.md>, <https://yjun1806.github.io/armatura/examples/sample-site/finance/capture.json>. 이 파일은 `examples/sample-site/system/build.py`(`agents.py`)가 원천에서 만든다. 손으로 고치지 않는다.
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 쪽

| 쪽 | 공개 주소 |
| --- | --- |
| 이번 달 | https://yjun1806.github.io/armatura/examples/sample-site/finance/index.html |
| 거래 내역 | https://yjun1806.github.io/armatura/examples/sample-site/finance/transactions.html |
| 예산 | https://yjun1806.github.io/armatura/examples/sample-site/finance/budget.html |
| 연간 보고 | https://yjun1806.github.io/armatura/examples/sample-site/finance/report.html |

주로 쓰는 부품: [Stat](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stat.md), [Chart](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Chart.md), [DataTable](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/DataTable.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Slider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Slider.md), [Progress](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Progress.md).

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

## `examples/sample-site/finance/README.md`

샘플 모음(`../README.md`)의 하나다. 한 가구의 수입·지출·예산을 적는 가계부 앱을 흉내 냈다. 큰 숫자, 차트, 부호 붙은 금액이 가득한 거래 표, 예산 사용률 막대처럼 숫자가 중심인 화면에서 컴포넌트끼리 맞물리는지 본다.

가구·거래·가게 이름은 모두 예시 데이터다. 가게 이름은 실제 상호가 아니라 「동네 마트」「버스」「월세」 같은 일반 이름으로 지었다. 데이터는 faker(한국어)로 만든다. 씨앗값(`20261204`)과 기준 시각(2026-12-04 금요일 14:00 KST)을 고정해서, 몇 번을 열어도 같은 화면이 나온다.

### 여는 법

1. `src/`를 바꿨으면 `python3 scripts/build_bundle.py`를 실행한다.
2. `examples/sample-site/finance/index.html`을 브라우저로 연다. 서버는 필요 없다.

### 화면과 쓰는 컴포넌트

| 파일 | 화면 | 쓰는 컴포넌트 |
| --- | --- | --- |
| `index.html` | 이번 달. 남은 예산을 제목으로 크게, 예산 사용 막대(달이 지난 만큼보다 많이 쓰면 노랑, 달이 지난 자리에 「오늘」 눈금), 수입·지출·저축·저축률과 지난달 같은 기간 대비(한 면 묶음, 천 단위 쉼표), 예산 넘은 분류 알림(채운 경고, 수입 안내 알림과 같은 꼴), 날짜별 누적 지출(이번 달은 key 색 지금 계열, 지난달은 회색 비교 계열, 오늘 점은 집계 중), 분류별 지출(가로 막대), 다가오는 고정 지출 2주, 최근 거래 6건 | AppShell, SidebarNav, MobileNav, Drawer, Heading, Button, Progress(`ui-progress-track`, `ui-progress__mark`), Stat(`--joined`), Alert, Chart(선·가로 막대, `role`, `partialFrom`), Grid, Section, List, Table, Tag, Avatar, EmptyState, Skeleton |
| `transactions.html` | 거래 내역. 기간(DateRangeInput), 분류(MultiSelect), 종류(전체·지출·수입·저축·이체)로 거르고, 표 안에서 검색·정렬·쪽 넘김을 한다. 행을 누르면 서랍에서 내용·분류(Combobox)·메모를 고치고 한 거래를 2~3개 분류로 나눈다. 여러 건을 골라 분류를 바꾸거나 CSV로 받는다. 거래 추가 대화상자는 금액을 NumberInput으로 받고 검증한다 | DataTable, DateRangeInput, MultiSelect, SegmentedControl, Checkbox, Pagination, Drawer, MetadataList, Combobox, TextField, Select, NumberInput, Section, Dialog, DateInput, FieldValidate, Toast |
| `budget.html` | 분류별 예산. 표의 칸마다 NumberInput으로 예산을 바꾸면 사용률 막대가 바로 다시 그려지고, 저장 전 바뀐 칸에 「바뀜」 배지와 저장된 값이 붙는다. 넘은 분류는 위 알림과 빨간 막대로 보인다 | Stat, Alert, Section, Table, NumberInput, Progress, Badge, FormLayout(제출 줄), Toast |
| `report.html` | 연간 보고. 올해 수입·지출·저축(간단 표기)과 저축률, 억 단위 이체를 수입에서 뺐다는 안내, 달마다 수입·지출 묶음 막대(이번 달은 집계 중이라 옅게), 14분류 × 12달 표(첫 열 고정), CSV 내려받기 | Stat, Alert, Chart(묶음 막대), Section, Table(`ui-table__sticky`), Button, Toast |

금액 글자는 모두 `Armatura.format`(`currency`·`number`·`percent`·`compact`)으로 만든다. 들어온 돈은 `+`, 나간 돈은 `-`를 붙이고 금액 아래에 「수입」「지출」「환불」「저축」「나간 이체」를 글자로 쓴다. 색으로 수입·지출을 가르지 않는다.

### 데이터

| 파일 | 하는 일 |
| --- | --- |
| `../shared/lib/faker-ko-10.6.0.min.js` | faker 한국어판. 가구원 이름과 날마다 흩뿌리는 거래의 수·시각·금액에만 쓴다 |
| `assets/data/catalog.js` | 손으로 정한 값. 분류 19개(지출 14·수입 3·저축·이체)와 한 달 예산, 결제 수단, 가게 30곳과 금액 범위, 매달 같은 날 오가는 돈 15가지, 일부러 넣는 긴 값 |
| `assets/data/generate.js` | 2026-01-01부터 기준 시각까지 거래를 만들고 어려운 거래를 더한다. 합계·분류별 지출·다가오는 고정 지출 계산도 여기 있다 |
| `assets/app.js` | 네 쪽이 함께 쓰는 조각: 불러오는 중, 오류와 다시 시도, 이번 달 계산, 부호 붙은 금액, 가구원 아바타, 사이드바의 「예산 넘은 분류」 개수 |
| `assets/shell.js` | 사이드바, 상단 막대, 휴대폰 메뉴 서랍, 767px 이하의 아래 탭 막대(`../shared/tab-bar.js`)를 채운다 |

금액 부호(`flow`)는 지갑 기준이다. 지출 -12,000, 지출 환불 +59,000, 수입 +3,412,000, 저축 -1,200,000, 이체 ±.

데이터에 일부러 넣은 어려운 경우:

- 예산 0원 분류(경조사)에 12월 2일 50,000원 지출
- 의료 예산 100,000원에 치과 380,000원(380% 사용)
- 지출 환불 +59,000원(11월 14일 「옷 가게 환불」). 의류의 9~11월 평균이 음수가 된다
- 0원 거래(12월 4일 「동네 빵집」, 포인트로 전액 결제)
- 외화 결제 US$23.99, 환율 1,384.52원(11월 22일 「해외 온라인 서점」)
- 억 단위 이체: 정기예금 만기 +105,000,000원과 대출 상환 -100,000,000원(6월 30일). 수입·지출 합계에서 뺀다
- 한 거래를 두 분류로 나눈 것(12월 3일 「동네 마트」 87,400원 = 식비 62,400 + 생활용품 25,000)
- 긴 내용과 긴 메모(12월 1일 「아파트 단지 주민 공동 시설 이용료(…)」)
- 가구원 두 사람은 글자 아바타다. `../shared/images.js`의 `people`은 비어 있어(2026-12-06, 인물 사진을 걷음) 스크립트를 넣어도 머리글자 그대로다

### 주소로 여는 상태

| 값 | 뜻 |
| --- | --- |
| `?scenario=noincome` | 이번 달 수입이 아직 없다. 수입 0원, 저축률 「—」, 안내 알림 |
| `?scenario=empty` | 가입 첫날. 거래 0건, 예산도 정하지 않음 |
| `?scenario=error` | 불러오기가 실패한다. 「다시 시도」 단추가 나온다(다시 눌러도 실패한다) |
| `?scenario=huge` | 거래 정확히 2,000건. 거래 내역은 `&from=2026-01-01`을 붙여야 전부 보인다 |
| `transactions.html?open=T10123` | 그 거래의 서랍을 연다. `open=split`·`fx`·`refund`·`zero`·`big`·`long`은 그런 거래의 첫 건을 연다 |
| `transactions.html?open=…&split=1` | 서랍에서 나누기 줄을 편다 |
| `transactions.html?cat=의료,경조사&from=2026-12-01&to=2026-12-04` | 분류·기간을 정해서 연다 |
| `transactions.html?add=1` | 거래 추가 대화상자를 연다. `&invalid=1`이면 빈 내용과 0원으로 제출해 오류를 보인다 |
| `budget.html?changed=1` | 식비·의료·경조사 예산을 저장하지 않고 바꿔 둔다 |
| `budget.html?invalid=1` | 외식 예산에 -50,000원을 넣고 저장해 막힌 상태를 보인다 |

시나리오 값은 화면 안의 링크를 따라가도 유지된다.

### 점검 순서

1. 캡처 검사를 돌린다. 이 폴더의 `capture.json`에 적힌 10개 상태를 찍는다.

   ```sh
   node tools/capture/capture.mjs --only 'Sample-finance-*' --out out/capture/finance
   ```

2. 결과를 눈으로 본다. 특히 390px에서 거래 표와 예산 표가 어떻게 접히는지 본다.
3. 직접 눌러 본다.
   - 거래 내역: 기간 바꾸기, 분류 두 개 고르기, 종류 바꾸기, 검색 결과 없음
   - 서랍: 외화 거래 열기, 나누기에서 금액을 덜 넣어 「남았습니다」 문구 보기, 맞춰서 저장한 뒤 알림의 「되돌리기」
   - 일괄: 수입과 지출이 섞인 세 건을 골라 분류 바꾸기(건너뛴 건수가 대화상자에 나온다)
   - 거래 추가: 0원으로 제출해 오류를 본 뒤 바르게 추가하기
   - 예산: 칸을 바꾸면 막대와 「바뀜」이 바로 바뀌는지, 「되돌리기」와 「저장」
   - 연간 보고: CSV 받기

`assets/app.css`에는 이 샘플에만 있는 배치만 둔다. Armatura 결함을 여기서 덮지 않는다.

### 지금 보이는 결함

2026-12-05에 1440·390px, 밝음·어두움으로 찍어 보고 찾았다. 고치지 않고 적어만 둔다.

| 어디서 보이나 | 무엇 | 원인(추정 포함) |
| --- | --- | --- |
| `budget.html`, 390px | 표 칸 안의 NumberInput이 21px로 줄어 빼기 단추만 남고 입력 칸이 사라진다 | `.ui-number-input`에 최소 폭이 없다. 자동 배치 표가 칸을 줄이면 입력 칸(16px)까지 줄어든다 |
| `budget.html` 분류 열 | 행 머리(`<th scope="row">`)가 열 머리처럼 회색 바탕·12px·`text-3` 글자에 `position: sticky; top: 0`까지 받는다 | `table.css`의 `.ui-table th`가 `thead`에 한정되지 않는다 |
| `transactions.html?add=1`, 직접 0 입력 | NumberInput 범위 밖 값(예: 최소 1에 0)을 `field-validate` 폼이 막지 않는다. 이 샘플은 페이지 코드로 따로 막는다 | `field.js`는 칸의 `validity`만 본다. 글자 칸이라 0도 유효하고, NumberInput의 `data-range-invalid`를 모른다 |
| 거래 추가 대화상자 금액 칸 | 오류 문장이 도움말 아래에 붙는다. 내용 칸 같은 TextField는 칸 바로 아래다 | NumberInput은 오류 상자를 `.ui-field` 끝에 붙이고, `field.js`는 칸 바로 뒤에 붙인다 |
| `transactions.html` 서랍(나누기 줄), `budget.html` 알림 묶음 | `hidden` 속성을 단 `ui-stack`이 그대로 보인다. 이 샘플은 바깥 `div`에 `hidden`을 달아 피했다 | `.ui-stack { display: flex }`가 브라우저 기본 `[hidden]`을 이긴다. 컴포넌트마다 `[hidden]` 규칙을 따로 두고 배치 틀에는 없다(추정: `ui-grid`·`ui-cluster`도 같다) |
| `transactions.html?open=long` | 서랍 제목이 두 줄이 되면 머리가 65px로 늘어 상단 막대(56px)와 선이 어긋난다 | `.ui-drawer__title`에 줄 수 제한이나 말줄임이 없다 |
| `transactions.html`, 390px | 금액 열이 화면 밖에 있어 가로로 밀어야 보인다. 긴 내용이 내용 열을 넓힌다 | DataTable에 좁은 폭용 열 우선순위나 카드 보기가 없다. `ui-table__truncate`가 자동 배치 표에서는 열 폭을 막지 못한다 |
| `index.html` 분류별 지출 | 가장 긴 막대 끝의 값 「38만원」이 마지막 격자선(40만) 위에 겹친다 | 가로 막대 차트가 값 글자 자리를 축 범위에 넣지 않는다(추정) |
| 모든 쪽, 390px | Stat 네 개가 한 줄에 하나씩 쌓여 첫 화면의 절반을 쓴다 | `ui-stat-group`의 자동 열이 좁은 폭에서 두 열로 가지 않는다. 결함인지 의도인지 정해야 한다 |

고친 기록(2026-12-08, 화면 구성 검토): 상단 막대 제목을 상표 「살림」으로 맞췄다(사이드·서랍과 같은 이름). 오류 상태에서도 상단 막대의 프로필 자리에 기본 아바타를 두어 막대 모양이 정상 화면과 같다. 오류·빈 화면은 쪽 제목을 화면 이름(「이번 달」)으로 남기고 빈 상태 하나가 상태를 말한다. 예산 넘음 알림과 고정 지출 알림을 같은 채운 꼴로 맞췄다(`ui-alert--outline`을 걷었다). 아래 두 절(다가오는 고정 지출·최근 거래)은 `ui-grid--align-heads`라 목록과 표가 같은 높이에서 시작한다. 연간 보고 표의 첫 열(「지출 합계」)은 꺾지 않는다.

고친 기록(2026-12-07, 밀도 적용): 네 쪽에 `regular` 밀도를 명시했다(`<html data-density="regular">`). 본문 자리는 쪽 틀(`ui-page`)이고 거래 내역 쪽 머리는 `ui-page-header`다. 거래 내역 표에만 `ui-table--compact`를 달아 한 화면에 거래를 더 보인다. 작은 단추 변형과 숫자 변형을 지우고 역할 변형을 쓴다. 대시보드의 두 열 절 사이는 `ui-grid--gap-section`이다. 나누기 서랍의 「줄 더하기」 글자 단추 줄만 `ui-cluster--16`을 남긴다. 여백 없는 글자 단추 옆은 부품 바닥처럼 밀도와 관계없이 16이다(CHANGELOG 「글자 단추와 아이콘 도구 단추를 나눴다」). 거래 표는 내용 열이 남는 폭을 갖는다(열 머리 `ui-table__primary`). 분류 칸은 꺾지 않아(`ui-table__nowrap`) 나눈 거래의 태그 둘이 한 줄에 선다.

고친 기록(2026-12-06, 샘플 화면 검토): 거래 나누기 줄의 금액 칸이 메모 칸보다 짧던 것은 NumberInput 폭이 내용에 맞춰지는 탓이라 `ui-number-input--block`을 붙였고, 「셋째 줄 지우기」를 줄 밖으로 옮겼다. 검색 칸 폭을 기간 칸과 맞췄다. 390px 거래 표는 분류·결제 수단·금액 칸을 감추고 첫 칸 아래 줄에 태그와 금액을 둬 가로 스크롤 없이 보인다(내용 줄임 폭도 줄였다). 예산 표는 390px에서 줄마다 덩어리로 쌓는다. 가구원 칸은 아바타 하나에 전체 이름을 aria-label로 단다.

고친 기록(2026-12-06, 모바일 CSS 작업): 예산 사용 막대에 달이 지난 비율 자리의 「오늘」 눈금을 달았다. 예산 넘은 분류 알림을 테두리 경고(`ui-alert--warning ui-alert--outline`)로 바꿨다. 요약 숫자를 한 면 묶음으로 묶었다. 누적 지출 선은 이번 달을 지금 계열, 지난달을 비교 계열로 그린다. 거래 내역과 연간 보고의 위치 안내 문장(「오른쪽에서」, 「왼쪽 상자로」, 「왼쪽 분류 열」)을 위치 낱말 없는 문장으로 바꿨다. 767px 이하에서는 상단 막대의 메뉴 단추 대신 아래 탭 막대(MobileNav) 네 칸을 쓴다.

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
