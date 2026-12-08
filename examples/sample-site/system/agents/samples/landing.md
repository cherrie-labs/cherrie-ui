# 모아

Armatura 샘플 사이트(분야: 랜딩 페이지, 밀도: `spacious`). 가게의 예약·대기 알림 서비스 소개. 첫 화면, 가격표, 자주 묻는 질문, 문의 폼, 단계형 가입이 있다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/samples.html?site=landing>
- 원천: <https://yjun1806.github.io/armatura/examples/sample-site/landing/README.md>, <https://yjun1806.github.io/armatura/examples/sample-site/landing/capture.json>. 이 파일은 `examples/sample-site/system/build.py`(`agents.py`)가 원천에서 만든다. 손으로 고치지 않는다.
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 쪽

| 쪽 | 공개 주소 |
| --- | --- |
| 모아 | https://yjun1806.github.io/armatura/examples/sample-site/landing/index.html |
| 가입 | https://yjun1806.github.io/armatura/examples/sample-site/landing/signup.html |

주로 쓰는 부품: [TopNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TopNav.md), [SegmentedControl](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SegmentedControl.md), [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [Stepper](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stepper.md), [SelectableCard](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SelectableCard.md).

## 이 사이트 스타일로 만들기

1. 위 쪽 가운데 가장 가까운 쪽의 HTML 을 공개 주소에서 받아 마크업을 옮긴다.
2. 쪽 HTML 의 `../../../tokens.css`·`../../../components/bundle.css`·`bundle.js` 줄은 `armatura.css`·`armatura.js` 두 줄로 바꾼다(「불러올 파일」).
3. 사이트 스크립트(`assets/*.js`)는 화면 데모용 데이터와 그리기다. 제품 데이터로 바꾸고, 부품 마크업과 클래스는 주로 쓰는 부품의 짝 문서를 따른다.
4. `<html data-density="spacious">`를 그대로 둔다.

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
<html lang="ko" data-theme="light" data-density="spacious">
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

## `examples/sample-site/landing/README.md`

가상의 서비스 「모아」를 소개하는 정적 HTML 두 쪽이다. 모아는 작은 가게가 대기 손님에게 차례를, 예약 손님에게 방문 시간을 문자로 알리는 서비스다. 회사·가게·손님·요금은 모두 지어낸 예시 데이터다. 지어낸 후기, 고객사 로고, 사용자 수 같은 실적 숫자는 넣지 않았다. 그런 자리는 Armatura 컴포넌트로 만든 제품 화면 모형이 채운다.

업무 화면(commerce)이 다루지 않는 공개 사이트 조합을 본다. 위에 붙는 `TopNav`와 휴대폰 메뉴, 긴 한 쪽의 띠 간격, 가격표와 비교 표의 좁은 폭, 문의 폼의 오류·보내는 중·실패·보낸 뒤 상태, 단계형 가입이다.

데이터는 faker(한국어)로 이름·전화 뒷자리·시각을 흩뿌린다. 씨앗값과 기준 시각(2026-12-04 금요일 14:00 KST)을 고정해서, 몇 번을 열어도 같은 화면이 나온다.

### 여는 법

1. `src/`를 바꿨으면 `python3 scripts/build_bundle.py`를 실행한다.
2. `examples/sample-site/landing/index.html`을 브라우저로 연다. 서버는 필요 없다.

### 화면과 쓰는 컴포넌트

| 파일 | 화면 | 쓰는 컴포넌트 |
| --- | --- | --- |
| `index.html` | 긴 한 쪽. 첫 화면(제목(`ui-heading--display-lg`, 600px 미만에서 display 크기)·설명·주요 단추·대기 명단 모형과 호출 문자), 쓰는 순서 3단계(단계를 넘기면 그 단계의 화면 모형이 바뀐다. 설명 문장은 모형의 위치를 말하지 않는다), 기능 셋(예약 문자 기록, 문구 편집, 오지 않은 손님 표), 요금(월간·연간, 추천 요금제), 기능 비교 표, 자주 묻는 질문, 도입 문의 폼, 바닥글 | Banner, TopNav, MobileNav(전체 화면 메뉴), Page(`ui-page data-frame="bands"` · `ui-band` · `ui-page-header`), Grid, Stack, Cluster, Heading, Text, Button, Card, List, Badge, Avatar, EmptyState, Stepper, FormLayout, TextField, Select, SegmentedControl, Tag, Timeline, Table, AspectRatio, Section, Accordion, MetadataList, Checkbox, Alert, Spinner, Link, Divider |
| `signup.html` | 단계형 가입. 가게 정보(담당자 휴대폰 포함) → 번호 인증(문자 6자리, 남은 시간, 다시 받기) → 요금제(월간·연간, 카드 고르기) → 약관 동의(모두 동의) → 끝난 화면. 단계마다 그 단계의 칸만 검사한다 | Banner, TopNav, Page(읽는 쪽 · `ui-page-header`), Stepper, FormLayout(오류 요약), TextField, OtpInput(오류·만료·다시 받기), Select, SegmentedControl, SelectableCard, Badge, Checkbox(일부 선택), Divider, Alert, Spinner, MetadataList, Button |

제품 화면 모형은 `inert`를 단 판 안에 있다. 키보드와 화면 낭독기는 모형 속 입력 칸을 지나치고, 화면에 보이지 않는 설명(`figcaption.ui-sr-only`)이 화면 낭독기에 모형이 무엇인지 말한다. 본문과 겹치는 「~화면입니다」 설명 줄은 화면에 보이지 않는다.

### 데이터

| 파일 | 하는 일 |
| --- | --- |
| `../shared/lib/faker-ko-10.6.0.min.js` | faker 10.6.0 한국어판(전역 `SampleFaker`). commerce 와 같이 쓴다 |
| `assets/data/plans.js` | 손으로 정한 값. 요금제 셋(월간 요금만 적는다), `?scenario=long`의 긴 요금제, 기능 비교 표의 줄, 업종 목록 |
| `assets/data/waitlist.js` | faker 로 대기 명단(이름은 가운데를 가린다, 인원, 전화 뒷자리, 등록 시각)과 오지 않은 손님 기록을 만든다 |
| `assets/app.js` | 두 쪽이 함께 쓰는 조각: 시나리오, 요금 계산(연간은 두 달 치를 뺀다), 폼 검사(TemplateForm 견본의 흐름), 보내는 중 단추, 가짜 요청, 공용 사진 넣기 |
| `assets/index.js`, `assets/signup.js` | 쪽마다 화면을 채우고 동작을 잇는다 |

사진: `../shared/images.js`(전역 `SampleImages`)가 생기면 `index.html` 아래쪽 주석 자리에 `<script src="../shared/images.js"></script>`를 넣는다. 그 전에는 가게 사진 자리가 AspectRatio 빈 자리로, 근무 직원 아바타가 머리글자로 보인다. 파일이 있으면 `places`의 1번(식당 테이블)이 도입 문의 옆(4:3)에 들어가고, `people`은 2026-12-06부터 비어 있어 직원 아바타는 둘 다 머리글자다. 기능 소개 위 21:9 사진(카페 탁자)은 기능 설명과 관계없는 장식이라 2026-12-08에 뺐다. 없는 스크립트를 미리 부르면 콘솔 오류가 나서 태그를 빼 두었다.

### 주소로 여는 상태

| 값 | 뜻 |
| --- | --- |
| `index.html?scenario=empty` | 제품 모형의 대기 손님이 0팀이다 |
| `index.html?scenario=busy` | 대기 42팀. 앞 5팀만 보이고 「외 37팀」 |
| `?scenario=long` | 아주 긴 요금제 이름(「프랜차이즈 본사·가맹점 통합 운영 요금제(…)」)과 월 1,290,000원, 긴 가게·손님 이름. 두 쪽 모두 |
| `?scenario=error` | 문의 보내기(랜딩)와 가입하기(가입)의 첫 시도가 실패한다. 「다시 보내기」「다시 시도」는 성공한다 |
| `index.html?billing=year` | 요금을 연간으로 연다 |
| `index.html?step=2` | 쓰는 순서를 2단계로 연다(1~3) |
| `index.html?form=invalid` | 도입 문의를 비워 보내 오류를 보인다 |
| `index.html?form=submit` | 예시 값을 채워 문의를 보낸다. `&hold=1`이면 「보내는 중」에서 멈춘다 |
| `signup.html?step=2` | 가입 2단계(번호 인증). 앞 단계는 예시 값으로 채운다. 인증번호는 화면에 적혀 있다(faker 씨앗값 8641로 정한 값). 틀리면 남은 시도 5번에서 줄어들고, 5번을 넘으면 「다시 받기」로만 풀린다 |
| `signup.html?step=2&otp=wrong` | 번호 인증에서 틀린 번호를 넣은 오류 상태(칸 테두리, 오류 문장) |
| `signup.html?step=3&plan=shop` | 가입 3단계, 「가게」 요금제를 골라 둔다. 인증은 마친 것으로 본다 |
| `signup.html?invalid=1` | 지금 단계를 비워 넘기려 해 오류를 보인다 |
| `signup.html?step=4&agree=all&submit=1` | 모두 동의하고 가입을 누른다. `scenario=error`를 붙이면 실패 화면 |

시나리오 값은 화면 안의 링크를 따라가도 유지된다(샘플 모음으로 가는 링크는 빼고).

### 점검 순서

1. `capture.json`의 10개 상태를 밝음·어두움 × 1440·390px로 찍는다. 문의·가입을 보내는 상태는 가짜 요청이 900ms 걸리므로 1초 넘게 기다린 뒤 찍는다.
2. 키보드로만 끝까지 간다.
   - 랜딩: Tab 첫 정지가 「본문으로 건너뛰기」다. 모형 안 칸에는 멈추지 않는다. 쓰는 순서의 「다음 단계」, 결제 주기(방향키), 비교 표(가로 스크롤 영역), 자주 묻는 질문, 문의 폼, 바닥글 순서다.
   - 390px: 메뉴 단추를 Enter 로 열면 첫 링크에 포커스가 가고, Esc 로 닫으면 메뉴 단추로 돌아온다.
   - 가입: 칸을 채우고 Enter 로 다음 단계, 단계가 바뀌면 그 단계의 제목으로 포커스가 간다. 요금제는 방향키, 모두 동의는 Space. 실패하면 오류 알림으로, 끝나면 완료 알림으로 포커스가 간다.
3. 390px 에서 비교 표를 옆으로 민다. 첫 열(기능 이름)이 제자리에 남는다.
4. `?scenario=long&billing=year#pricing`에서 긴 요금제 이름이 카드와 비교 표 머리를 어떻게 밀어내는지 본다.

`assets/app.css`에는 이 샘플에만 있는 배치(모형 판, 요금 카드의 추천 테두리, 견줌표 열 폭, 바닥글)만 둔다. 띠 위아래 여백 96(`band-pad`)·띠 제목 36(`heading-page`)·좌우 여백은 쪽 틀(`ui-page data-frame="bands"`)과 `ui-band`가, 간격은 `<html data-density="spacious">`가 정한다. 시연 판은 `compact` 섬, 요금제 견줌표와 문의·가입 폼은 `regular` 섬이다. Armatura 의 결함을 여기서 덮어 가리지 않는다.

### 지금 보이는 결함(2026-12-05 검토)

| 어디서 보이나 | 무엇 | 원인 |
| --- | --- | --- |
| 문의 실패 알림, 가입 실패 알림, 쓰는 순서의 단계별 화면(처음 만든 판) | `hidden`을 단 `ui-alert`·`ui-card`가 그대로 보였다. 지금은 `hidden`을 바깥 `div`에 달아 피했다. TemplateAuth 견본(`components/TemplateAuth/preview.html`의 `#au-alert`)도 같은 마크업이라 오류 알림이 처음부터 보일 것으로 추정한다 | `display`를 정한 컴포넌트(`ui-alert`, `ui-card`, `ui-stack`, `ui-btn`, `ui-form-layout` 등)에 `[hidden] { display: none }` 규칙이 없다. `ui-form-layout__summary`·`ui-field__error` 등 몇 곳에만 있다 |
| 요금 비교 표의 기능 이름 열 | 행 머리(`th scope="row"`)가 열 머리와 같은 모양(옅은 바탕, 12px, `text-3`)이라 칸 값보다 흐리고 작다 | `table.css`의 `.ui-table th` 규칙이 `thead`와 `tbody`를 가리지 않는다. 행 머리 모양이 따로 없다 |
| 두 쪽의 첫 Tab | TopNav 로 짠 쪽에는 본문 건너뛰기 부품이 없어 `ui-app-shell__skip`을 빌려 썼다 | 건너뛰기 링크가 AppShell 의 부분으로만 있다 |
| 요금 비교 표(`?scenario=long`) | 긴 요금제 이름이 머리에서 한 줄로 늘어나 그 열만 넓어진다 | `.ui-table th`가 `white-space: nowrap`이다. 짧은 머리에 맞춘 규칙으로 추정한다 |
| 쓰는 순서 | `Armatura.stepper.set`이 화면 낭독용 상태 글자를 「진행 중·완료·예정」으로 덮어쓴다. 진행이 아니라 「보는 단계」를 가리키는 쓰임에서는 샘플이 set 뒤에 다시 쓴다 | 상태 글자를 바꿀 수 없다 |
| 요금 비교 표(390px) | 샘플 CSS가 표에 최소 폭 600px(`.app-compare { min-width: 600px }`)을 원시 값으로 준다. 600은 샘플 모음 전체가 쓰는 좁은 폭 경계(599.98px)다. 없으면 고정 배치(`ui-table--fixed`) 표가 342px로 줄어 요금제 열 셋의 값이 글자 단위로 꺾인다 | 고정 배치 표의 최소 폭을 고르는 값이 Table에 없다. 열 수에 맞는 최소 폭 토큰도 없다 |
| 앵커 이동(`#pricing` 등) | 위에 붙는 TopNav 가 제목을 가린다. 샘플이 띠에 `scroll-margin-top: var(--bar)`를 준다(관찰, 결함인지는 판단 보류) | TopNav 가 앵커 여백을 주지 않는다 |

고친 기록(2026-12-08, 화면 구성 검토): 가입 1단계 오류 요약이 칸 순서(가게 이름 → 업종 → 가게 전화번호 → 담당자 휴대폰)를 따른다(`FormLayout.showSummary`가 문서 순서로 줄 세운다). 칸 아래 오류 문장은 도움말도, 칸 안 예시 글(placeholder)도 되풀이하지 않는다. 전화번호 검사는 공백·하이픈과 함께 줄 바꿈 없는 하이픈(U+2011)·대시·빼기 기호도 지우고 센다.

고친 기록(2026-12-07, 밀도 적용): 두 쪽을 `spacious` 밀도로 옮겼다. 소개 쪽은 띠 쪽 틀로 바꿔 바탕이 같은 띠 사이가 96, 바탕이 바뀌는 곳은 위아래 96씩이다(1200px 쪽 길이 6125 → 6535px, 390px 9232 → 9589px). 「세 단계로 씁니다」 화면 모형도 다른 시연처럼 회색 판 위에 둔다. 요금제 견줌표는 요금제 열을 같은 폭으로 나누고, 표를 옆으로 미는 폭에서 쪽이 가로로 넘치던 것(칸 안 화면 낭독기용 글자)을 고쳤다. 가입 쪽은 읽는 쪽 틀에 두고 폼을 `regular` 섬 카드에 담았다. 상단 막대의 작은 단추(`ui-btn--sm`)를 기본 크기로 바꿨다. 기능·자주 묻는 질문 띠는 `ui-band--subtle ui-band--plain-narrow`다. 600px 미만에서는 띠 바탕을 흰색(`bg`)으로 두고 옅은 선으로만 나눠, 화면 끝까지 붙은 회색 시연 판이 회색 띠 위에 두 겹으로 겹치지 않는다(옮기기 전 `.app-band--subtle` 좁은 폭 규칙과 같다). 띠 위아래 선도 띠 부품이 긋는다.

고친 기록(2026-12-06, 샘플 화면 검토): 가입 첫 단계에서 쓸모없는 「이전」을 감추고, 단계 단추를 기본 크기로 맞췄다. 요금제 카드 설명을 줄마다 나눴다. 「세 단계로 씁니다」의 화면 모형에서 겹 테두리를 걷고 2단계 내용을 폼 배치로 감쌌다. 비교 표의 값 칸이 줄을 바꾸지 않는다. 머리에 「샘플 모음」 링크를 두었다.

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
