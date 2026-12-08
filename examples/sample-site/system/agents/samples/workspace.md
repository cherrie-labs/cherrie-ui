# 한마당

Armatura 샘플 사이트(분야: 협업 도구, 밀도: `compact`). 작은 팀의 이슈·일정 관리. 목록과 보드, 이슈 서랍, 달력이 있다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/samples.html?site=workspace>
- 원천: <https://yjun1806.github.io/armatura/examples/sample-site/workspace/README.md>, <https://yjun1806.github.io/armatura/examples/sample-site/workspace/capture.json>. 이 파일은 `examples/sample-site/system/build.py`(`agents.py`)가 원천에서 만든다. 손으로 고치지 않는다.
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 쪽

| 쪽 | 공개 주소 |
| --- | --- |
| 내 할 일 | https://yjun1806.github.io/armatura/examples/sample-site/workspace/index.html |
| 이슈 | https://yjun1806.github.io/armatura/examples/sample-site/workspace/issues.html |
| 일정 | https://yjun1806.github.io/armatura/examples/sample-site/workspace/calendar.html |
| 팀원 | https://yjun1806.github.io/armatura/examples/sample-site/workspace/team.html |

주로 쓰는 부품: [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [DataTable](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/DataTable.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Calendar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Calendar.md), [MultiSelect](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/MultiSelect.md), [Combobox](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Combobox.md).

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

## `examples/sample-site/workspace/README.md`

가상의 작은 팀용 이슈·일정 관리 도구 「한마당」의 정적 HTML 네 쪽이다. 목록·보드·서랍·폼·달력이 한 화면에서 맞물릴 때 생기는 어긋남과 행동 버그를 찾는 기준 화면이다. 팀·사람·이슈는 모두 예시 데이터다. 씨앗값과 기준 시각(2026-12-04 금요일 14:00 KST)을 고정해서 몇 번을 열어도 같은 화면이 나온다.

서버 없이 `index.html`을 브라우저로 열면 된다. `src/`를 바꿨으면 먼저 `python3 scripts/build_bundle.py`를 실행한다. 이슈 설명을 그리는 marked·DOMPurify는 CDN에서 불러온다(글꼴과 같다). 오프라인이면 설명이 원문 글자로 보인다.

### 화면과 쓰는 컴포넌트

| 파일 | 화면 | 쓰는 컴포넌트 |
| --- | --- | --- |
| `index.html` | 내 할 일. 오늘·이번 주 마감(지난 것부터), 마감 지남 알림, 요약 숫자, 나에게 배정된 이슈, 알림(읽지 않은 수, 모두 읽음), 프로젝트 진행률, 팀 최근 활동. 위 막대의 알림 단추(모든 쪽)는 같은 알림을 Popover로 연다 | AppShell, SidebarNav, Menu(팀 바꾸기), Popover(알림), Drawer(휴대폰 메뉴), Heading, Alert, Stat, Grid, Section, List, Table, Badge, Progress, Timeline, Avatar, EmptyState, Skeleton, Toast |
| `issues.html` | 이슈. 목록(정렬·검색·상태 거르기·쪽 넘김·여러 건 고르기)과 상태별 보드를 SegmentedControl로 바꾼다. 라벨·담당자는 MultiSelect로 거른다. 목록의 라벨 칸은 세 개까지만 한 줄에 두고 나머지를 「+N」으로 접는다. 행·카드를 누르면 1024px 이상에서는 앱 틀 상세 칸(480px, 비모달)에, 그보다 좁으면 서랍에 상세가 열린다. 상세 칸이 열린 동안 목록에서 ↑↓로 행을 옮기면 상세가 따라 바뀐다. 표는 `ui-table--compact`이고, 600px보다 좁으면 행이 목록 모양(1행 제목·상태, 2행 번호·우선순위·담당자·마감일)으로 쌓인다. 상태·담당자·마감일을 바꾸면 알림에 「되돌리기」가 붙는다. 행·카드에서 오른쪽 클릭(길게 누르기, 메뉴 키)으로 상태 바꾸기·담당자 지정·주소와 번호 복사·삭제를 한다(서랍에도 같은 동작이 있다). `?project=`로 열면 프로젝트 표지 자리가 생긴다 | DataTable(`th[data-narrow]`, `setCurrent`), AppShell 상세 칸, SegmentedControl, MultiSelect, Tag, OverflowList(라벨 칸), ContextMenu(행·카드), Card(눌리는 카드), ScrollArea(가로), Drawer, Select, Combobox, DateInput, Markdown(`ui-prose`), Checkbox, Progress, TextField, Timeline, Dialog, FormLayout, FieldValidate, AspectRatio, Toast |
| `calendar.html` | 일정. 달력의 점이 그날 마감인 열린 이슈 수(셋까지)를 보이고, 날을 고르면 옆에 그날 마감인 이슈가 보인다. 달력 아래 한 줄이 보이는 달의 마감 수를 센다. 이슈를 누르면 같은 서랍이 열린다 | Calendar(`Armatura.calendar.mount`, `marks`), Card, List, Badge, Drawer와 위 서랍 부품 |
| `team.html` | 팀원(TemplateSettings 참고). 접속 상태(접속 중·자리 비움·오프라인, 마지막 활동 기준), 역할 바꾸기(바로 적용, 되돌리기), 마지막 관리자 지키기, 현지 시각과 서울과의 시차, 초대 대기(만료·다시 보내기·취소), 팀원 초대 폼, 내보내기 확인 대화상자 | Table, StatusDot, Select, Avatar, List, Badge, FormLayout, TextField, FieldValidate, Dialog, EmptyState, Toast |

### 데이터

| 파일 | 하는 일 |
| --- | --- |
| `../shared/lib/faker-ko-10.6.0.min.js` | faker 10.6.0 한국어판(전역 `SampleFaker`). 이름·시각·난수에만 쓴다 |
| `assets/data/catalog.js` | 손으로 적은 값. 상태 4개와 색, 우선순위 4단계, 라벨 14개, 팀 2개와 프로젝트, 이슈 제목 틀 20개 × 화면 이름, 설명(마크다운) 틀 3개, 하위 작업, 댓글, 일부러 넣는 긴 값 |
| `assets/data/generate.js` | 팀원·초대와 이슈를 만들고, 이슈마다 만든 날 → 배정 → 상태 변화 → 댓글 순서로 활동 기록을 만든다. 나에게 배정된 오늘·이번 주 마감, 마감 지남, 긴 제목, 라벨 많은 이슈, 담당자 없는 긴급 이슈는 늘 생기게 채운다 |
| `assets/app.js` | 네 쪽이 함께 쓰는 조각: 알림 목록과 읽음 상태(`App.notifications`, 탭을 닫을 때까지 sessionStorage에 둔다. 내 할 일의 알림 절과 위 막대의 Popover가 같이 쓴다), 시나리오·팀 주소 값 유지, 불러오는 중·오류·다시 시도, 사이드바 개수, 상태·우선순위·담당자·마감일·라벨 그리기, 「로/으로」 고르기, 사진 고르기 |
| `assets/shell.js` | 사이드바(팀 바꾸기 메뉴, 쪽, 프로젝트와 열린 이슈 수, 샘플 모음 링크), 상단 막대(알림 단추와 Popover), 휴대폰 메뉴 서랍, 767px 이하의 아래 탭 막대(네 화면과 서랍을 여는 「더 보기」, `../shared/tab-bar.js`) |
| `assets/issue-detail.js` | 이슈 상세의 내용과 바꾸기·되돌리기 배선. `controller(data, store, host)`에 `../shared/detail-host.js`의 그릇을 주면 화면 폭에 따라 칸이나 서랍에 연다(이슈 쪽). 일정 쪽은 그릇 없이 서랍만 쓴다 |

faker 한국어판의 사용자 이름 생성기는 깨진 문자열을 내서 메일 주소는 직접 조합한다(`…@hanmadang.example`). 이슈 제목과 설명은 faker가 영어나 무의미한 문장을 내서 `catalog.js`에 손으로 적었다.

사진: `../shared/images.js`가 전역 `SampleImages`(people, covers 또는 workspace)를 만들면 담당자·댓글·팀원 아바타와 프로젝트 표지에 사진을 쓴다. 셋에 한 명은 일부러 글자 아바타로 두고, 마지막 프로젝트는 표지 없이 둔다. 그 파일이 아직 없어서 각 쪽에 `<script src="../shared/images.js"></script>` 태그를 넣지 않았다(없는 파일을 부르면 콘솔 오류가 난다). 파일이 생기면 네 쪽의 faker 태그 바로 다음 줄에 넣는다.

데이터에 일부러 넣은 어려운 경우:

- 아주 긴 이슈 제목(`?open=long`, 모바일 앱팀의 `APP-122`)
- 라벨 8개인 이슈, 담당자 없고 마감 지난 긴급 이슈
- 긴 팀원 이름 「마르가리타 엘레나 산토스 로페스」, 베를린·로스앤젤레스에서 일하는 팀원(현지 날짜가 하루 이른 경우 포함)
- 긴 프로젝트 이름 「2027년 상반기 고객센터 상담 기록 이관과 권한 정리」(사이드바)
- 만료된 초대, 자기 역할은 못 바꾸는 관리자
- 이슈 600건(`huge`)에서 「할 일」 열 215장. 보드는 열마다 40장을 먼저 보이고 「N개 더 보기」로 편다

### 주소로 여는 상태

| 값 | 뜻 |
| --- | --- |
| `?team=web` | 웹 플랫폼팀(이슈 90건). 사이드바의 팀 메뉴로도 바꾼다 |
| `?scenario=empty` | 팀을 막 만든 상태. 팀원은 나 하나, 이슈 0건 |
| `?scenario=error` | 불러오기가 실패한다. 「다시 시도」 단추가 나온다 |
| `?scenario=huge` | 이슈 약 600건 |
| `issues.html?view=board` | 보드 보기 |
| `issues.html?project=checkout` | 그 프로젝트만. 표지 자리가 생긴다(`migration`은 표지 없음) |
| `issues.html?assignee=me` · `?label=접근성` · `?status=진행 중` | 거르기를 걸고 연다. 여러 값은 쉼표로 잇는다. 상태 거르기는 목록과 보드에 함께 걸린다 |
| `issues.html?open=APP-12` | 그 이슈의 상세를 연다(1024px 이상은 상세 칸, 그 아래는 서랍). `open=long`은 긴 제목 이슈, `open=status:검토 중`은 그 상태의 첫 이슈 |
| `issues.html?act=menu` | 첫 행(`&view=board`면 첫 카드)의 오른쪽 클릭 메뉴를 연 채로 연다 |
| `?act=noti` | 어느 쪽이든 위 막대의 알림 팝오버를 연 채로 연다 |
| `issues.html?act=new` | 새 이슈 대화상자. `&invalid=1`이면 지난 마감일을 넣고 빈 제목으로 제출한다 |
| `calendar.html?date=2026-12-16` | 그날을 골라 연다 |
| `team.html?act=kick` | 내보내기 확인 대화상자 |
| `team.html?invalid=1` | 초대 폼에 틀린 메일 주소를 넣고 제출한다 |

시나리오와 팀 값은 화면 안의 링크를 따라가도 유지된다.

### 점검 순서

1. 네 쪽을 1440px과 390px, 밝음과 어두움에서 연다. 상태 목록은 `capture.json`에 있다.
2. 직접 눌러 본다.
   - 이슈: 목록 ↔ 보드 바꾸기, 라벨·담당자 거르기, 상태 거르기, 검색 결과 없음
   - 서랍: 상태 바꾸고 알림의 「되돌리기」, 담당자 비우기, 마감일 바꾸기, 하위 작업 체크(진행률이 따라온다), 빈 댓글 제출 오류
   - 일괄: 여러 행을 골라 「완료로 바꾸기」 뒤 되돌리기
   - 새 이슈: 빈 칸 오류를 본 뒤 만들기, 알림의 되돌리기
   - 일정: 달력에서 점이 있는 날을 고르면 그날 목록이 열린다
   - 팀원: 역할 바꾸기, 마지막 관리자 내리기(경고), 내보내기와 되돌리기, 같은 주소 다시 초대(오류)
3. 390px에서 보드가 가로로 스크롤되는지 본다.

`assets/app.css`에는 이 샘플에만 있는 배치(보드 열, 서랍 칸 배치, 팀 메뉴 단추 폭)만 둔다. Armatura의 결함은 여기서 덮지 않는다.

### 지금 보이는 결함(2026-12-05 검토)

| 어디서 보이나 | 무엇 | 원인 |
| --- | --- | --- |
| 사이드바, 모든 쪽 | 긴 프로젝트 이름이 줄임표 없이 사이드바 밖으로 잘린다. 그 때문에 같은 목록의 다른 항목까지 넓어져 개수(`ui-sidebar__count`)가 전부 보이지 않고, 선택 항목의 바탕도 오른쪽이 잘린다 | `ui-sidebar__label`에 `min-width: 0`과 줄임 처리가 없어 목록 폭이 가장 긴 이름을 따라 커진다(추정) |
| 일정 | 달력의 「오늘」 테두리가 실제 오늘(이 기기의 날짜)에 붙는다. 화면 기준 시각 12-04가 아니라 12-05에 그려진다 | `Armatura.dateUtil.today()`가 `new Date()`만 보고, Calendar·DateInput에 오늘을 넘기는 선택지가 없다. 캡처 날짜에 따라 화면이 바뀐다 |
| 새 이슈 대화상자(`?act=new&invalid=1`) | 지난 마감일을 넣으면 DateInput이 「2026-12-04부터 고를 수 있습니다」를 띄우지만, 제출하는 순간 그 문장이 사라지고 칸에는 틀린 날짜가 그대로 보인다. 다른 칸이 맞으면 마감일 없이 만들어진다 | FieldValidate가 제출 때 같은 `ui-field__error` 상자를 `clear()`로 숨긴다. 보이는 칸은 값이 있고 꼴도 맞아 「통과」로 본다 |
| 팀원 초대 폼 | (고쳐 피했다) 폼을 `innerHTML`로 넣은 직후 `submit` 듣개를 달면 틀린 메일로도 초대가 나간다 | FieldValidate는 MutationObserver로 나중에 붙어, 소비자 듣개가 먼저 돈다. `e.defaultPrevented` 검사가 무력해진다. 문서에 순서 조건이 없다. 이 쪽은 `Armatura.init(view)`를 먼저 불러 피했다 |
| 내 할 일 390px | 「오늘·이번 주 마감」 목록 오른쪽의 마감 배지(「12-01(화) · 3일 지남」)가 카드 밖으로 잘린다. 쪽 넘침은 45px | `ui-list__meta`가 줄지도 줄을 바꾸지도 않는다 |
| 이슈 서랍, 휴대폰 대화상자 | 알림(Toast)이 서랍 아래 단추 줄과 휴대폰 시트의 본문·단추를 가린다 | 알림 영역이 늘 오른쪽 아래(휴대폰은 아래 전체 폭)에 뜨고, 열린 서랍·시트를 피하지 않는다 |
| 일정 | `button.ui-link`가 브라우저 기본 단추 테두리를 그대로 그린다(지금은 글자 단추 `ui-btn--text`로 바꿨다) | Link는 `a`만 다룬다. README에 단추에 쓰지 말라는 말이 없다 |
| 사이드바 | 팀(작업 공간) 바꾸기 자리가 없어 Menu 단추를 목록 위에 따로 얹었다. 768–1024px 레일 모드에서 이 단추는 줄어들지 않는다 | SidebarNav에 브랜드 옆 전환 단추 부분이 없다 |
| 이벤트 이름 | DateInput은 `ui-date-input:change`와 옛 `date-input:change`를 함께 보내고, README는 옛 이름만 적었다. Calendar도 `ui-calendar:change`·`calendar:change` 둘이다 | 이름을 옮기는 중이라 문서와 코드가 다르다 |
| 요약 숫자 라벨, 표 숫자 열 머리 | 낱말 사이가 넓다(소담 공방과 같다) | 고정폭 글꼴에 한글이 없다 |
| 내 할 일 390px | 동작 단추가 제목과 설명 사이에 끼인다(소담 공방과 같다) | `ui-heading-row__actions` 배치 |
| 이슈 목록, 라벨 칸 | 「+N」을 누르면 뜨는 상자가 표를 감싼 가로 스크롤 상자(`ui-table-wrap`)에 잘린다. 오른쪽 끝 행에서는 상자의 절반이 보이지 않고, 아래쪽 행에서는 표 스크롤이 늘어난다 | OverflowList 패널이 `position: absolute`라 overflow가 걸린 조상 안에서는 잘린다. README는 「overflow 조상을 피한다」고만 적었는데, 표 칸은 DataTable이 늘 감싸서 피할 수 없다 |
| 이슈 보드 | 같은 메뉴 요소를 영역 둘(표 본문·보드)이 나눠 쓰면 화살표 키가 두 칸씩 움직인다(「상태 바꾸기」에서 「주소 복사」로 건너뜀) | ContextMenu가 영역마다 문서 키 듣개를 달아, 한 메뉴에 영역이 둘이면 같은 키를 두 번 처리한다(추정). README에 「메뉴 하나에 영역 하나」라는 말이 없다. 여기서는 보드용 메뉴 사본을 따로 둬서 피했다 |
| 알림 팝오버 | 읽지 않은 알림 수를 알림 단추 안에 Badge 숫자로 넣었다. 아이콘 위에 얹는 표식 자리가 없다 | Button·Badge에 아이콘 단추 모서리 표식 부분이 없다 |

고친 기록(2026-12-08, 화면 구성 검토): 일정 쪽은 달력에 마감 점(`marks`, 그날 마감인 열린 이슈 수)을 달고, 같은 정보를 되풀이하던 「이달 마감」 표를 걷었다. 달력 아래 한 줄이 그 달의 마감 수를 센다. 왼쪽 달력 아래가 700px 넘게 비던 배치가 없어진다. 이슈 서랍의 설명 글은 `ui-prose--nested`라 글 안 제목이 「설명」 절 제목보다 작다. 서랍 바닥의 「닫기」는 보조 단추다(주 단추가 없는 줄이다). 내 할 일 빈 화면은 쪽 제목을 「내 할 일」로 두고 빈 상태 하나가 상태를 말한다. 보드 열 아래 「N개 더 보기」는 보조 단추다(글자 단추가 열 폭을 채워 글자가 줄 시작선보다 들어가 있었다).

고친 기록(2026-12-07, 밀도 적용): 네 쪽을 `compact` 밀도로 옮겼다(`<html data-density="compact">`). 본문 자리(`#view`)는 쪽 틀(`ui-page`)이고 이슈 쪽만 `data-width="full"`이다. 크기 변형(`ui-btn--sm`·`ui-table--compact`·`ui-card--compact`)과 숫자 변형을 지우고 역할 변형을 쓴다. 팀원 칸의 이름·메일 두 줄은 `ui-stack--2` 대신 표의 두 줄 행 구조(주 글자 + 보조 줄)로 둔다. 이슈 표는 제목 열이 남는 폭을 갖는다(열 머리 `ui-table__primary`). 팀원 표는 이름 열이다. 1280px에서 이슈 표가 가로로 넘치지 않아 라벨 열이 잘리지 않는다(제목 252px, 라벨 151px. 전에는 감싸개가 20px 넘쳐 「Android」 태그가 잘렸다). 1920px에서는 제목 열만 넓어지고 담당자·마감일·라벨 열은 내용 폭이다. `tools/capture/test-sample-density.mjs`가 잰다. 보드의 칸반 열은 「끝선 수」에서 뺀다(`data-audit-skip`, 열 안 카드 글의 끝선은 쪽 끝선이 아니다).

고친 기록(2026-12-06): 이슈 목록 768–1024px에서 라벨 태그가 세로로 쌓여 행 높이가 들쭉날쭉하던 것은 라벨 칸을 OverflowList(한 줄, 세 개까지)로 바꾸면서 사라졌다. 표가 가로로 스크롤되는 것(1440px에서 약 50px)은 그대로다.

고친 기록(2026-12-06, 샘플 화면 검토): 일정 쪽 달력과 표를 두 칸(1023px 아래 한 칸)으로 나눴다. 보드 열은 화면 높이 안에서 따로 스크롤하고, 카드 바닥에 우선순위·짧은 마감(「3일 지남」, 날짜는 title로)·아바타를 둔다. 서랍 바닥은 삭제(위험 글자 단추)를 왼쪽에 떼어 두고 닫기를 주 단추로 했다. 팀 역할 칸 폭을 넓히고, 알림 팝오버 폭을 384px로 고정해 시간을 메타 줄로 옮겼다. 390px 표(내 할 일·이슈·팀)는 상태 칸을 감추고 첫 칸 아래 줄에 상태 배지를 보인다. 휴대폰 서랍에서 브랜드가 두 번 나오던 것을 뺐다.

고친 기록(2026-12-06, 모바일 CSS 작업): 이슈 목록 표를 compact로 바꾸고 열마다 좁은 폭 자리(`th[data-narrow]`)를 정했다. 전에 쓰던 샘플 전용 좁은 폭 줄(`app-narrow`, `app-wide`)은 이슈 목록에서 걷었다. 넓은 화면의 상세를 모달 서랍 대신 앱 틀 상세 칸으로 열고, 목록의 위치 안내 문장(「오른쪽에 상세가 열립니다」)을 지웠다. 767px 이하에서는 상단 막대의 메뉴 단추 대신 아래 탭 막대(MobileNav)를 쓴다. 팀 바꾸기와 프로젝트 목록은 탭 막대의 「더 보기」가 여는 서랍에 남는다.

고친 기록(2026-12-07, title 말풍선 걷기): 마우스를 올려야 보이는 `title`에만 둔 정보를 걷었다. 휴대폰에는 마우스 올림이 없다. 이슈 표의 담당자 이름은 말줄임 대신 96px 폭에서 낱말 단위로 꺾어 전체가 보인다. 390px 이슈 목록은 전에 담당자를 감췄는데, 이제 둘째 줄 끝에 이름만 둔다(「APP-140 · 3.2 출시 · 낮음 · 오늘 마감 · 선이안」). 구분점은 앞 칸 끝에 붙여, 이름이 다음 줄로 넘어가도 줄 머리가 「·」로 시작하지 않는다. 보드 카드는 바닥을 한 줄(우선순위 · 마감 배지 · 아바타)로 두고, 담당자 이름을 메타 줄 끝에 글자로 쓴다(「APP-25 · 온보딩 다시 짜기 · 담당 마르가리타 엘레나 산토스 로페스」). 지난 마감은 표에서 「12-02(수) · 2일 지남」처럼 날짜를 보이는 글자로 쓴다. 카드 바닥은 한 줄에 들도록 「2일 지남」만 두고, 날짜는 카드를 누르면 열리는 상세의 마감일 칸에서 읽는다(title 말풍선은 달지 않는다). 팀·알림의 상대 시각은 하루가 넘으면 날짜(「12월 1일」)다.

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
