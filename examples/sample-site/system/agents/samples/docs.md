# 잇다 문서

Armatura 샘플 사이트(분야: 개발 문서, 밀도: `regular`). 일정 알림 라이브러리의 문서. 문서 트리, 코드 탭, API 표, 검색 창을 본다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/samples.html?site=docs>
- 원천: <https://yjun1806.github.io/armatura/examples/sample-site/docs/README.md>, <https://yjun1806.github.io/armatura/examples/sample-site/docs/capture.json>. 이 파일은 `examples/sample-site/system/build.py`(`agents.py`)가 원천에서 만든다. 손으로 고치지 않는다.
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 쪽

| 쪽 | 공개 주소 |
| --- | --- |
| 설치와 첫 알림 | https://yjun1806.github.io/armatura/examples/sample-site/docs/index.html |
| 반복 알림과 시간대 | https://yjun1806.github.io/armatura/examples/sample-site/docs/guide.html |
| API 참조 | https://yjun1806.github.io/armatura/examples/sample-site/docs/api.html |
| 변경 기록 | https://yjun1806.github.io/armatura/examples/sample-site/docs/changelog.html |

주로 쓰는 부품: [TreeList](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TreeList.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md), [CodeBlock](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/CodeBlock.md), [CommandPalette](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/CommandPalette.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Banner](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Banner.md).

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

## `examples/sample-site/docs/README.md`

Armatura 컴포넌트로 짠 개발 문서 사이트 네 쪽이다. 문서 사이트는 긴 글 속에 코드 상자·표·그림·알림이 섞이고, 위 막대·문서 트리·이 쪽의 목차가 함께 붙어 있다. 이 화면으로 글 스타일(`ui-prose`)과 컴포넌트가 맞물릴 때의 어긋남, 긴 코드와 긴 이름, 좁은 폭을 확인한다.

흉내 낸 대상은 가상의 오픈 소스 라이브러리 「잇다」다. 정한 시각에 브라우저 알림이나 메일을 보내는 작은 JS 라이브러리라는 설정이고, 함수·버전·변경 기록은 모두 손으로 지어낸 예시다. 실존 라이브러리의 API를 따라 하지 않는다.

### 여는 법

1. `src/`를 바꿨으면 `python3 scripts/build_bundle.py`를 실행한다.
2. `examples/sample-site/docs/index.html`을 브라우저로 연다. 서버는 필요 없다.

코드 칠하기(highlight.js)와 상태도 배치(ELK), Mermaid 대체 렌더는 CDN에서 불러온다. 오프라인이면 코드는 칠하지 않은 채로, 상태도는 그리지 못한 채로 보인다.

### 화면과 쓰는 컴포넌트

| 파일 | 화면 | 쓰는 컴포넌트 |
| --- | --- | --- |
| 모든 쪽 | 위 막대(문서·API·변경 기록, 문서 검색 단추, 버전 고르기), 왼쪽 문서 트리(묶음 > 쪽 > 쪽 안의 절, 접고 펴기, 지금 쪽을 흰 알약으로 표시, 방향키 이동), 오른쪽 「이 쪽의 목차」(지금 읽는 절 표시, 좁은 폭에서는 본문 위 접힌 한 줄), 쪽 머리의 경로, 이전·다음 쪽, 768px 미만에서 문서 트리 서랍 | TopNav(`--full`), Page(왼쪽 탐색 틀 `ui-page-shell`, 읽는 쪽 틀 `data-frame="read"`, 쪽 머리), TableOfContents, TreeList(문서 트리), SidebarNav(서랍 위쪽 메뉴·「샘플 모음」 줄과 틀), Drawer, CommandPalette, Select, Kbd, Breadcrumb, Card(눌리는 카드), Grid, Heading, Banner, Alert, Skeleton, EmptyState, Markdown(`ui-prose`) |
| `index.html` | 설치와 첫 알림. npm·pnpm·yarn 탭으로 설치 명령을 바꾸고, 주의(탭을 닫으면 알림이 안 감)와 팁(시간대 붙이기) 알림 상자, 첫 예제 코드 | Tabs, CodeBlock(줄 번호·줄 강조·복사), Alert |
| `guide.html` | 반복 알림과 시간대. 긴 설명, 코드 상자 다섯 개, 아주 긴 한 줄 코드, 서머타임 처리 표, 알림 상태도, 알림이 나가는 길 구조도, 단축키 안내 | CodeBlock, Mermaid(상태도, Armatura 렌더), Diagram(구조도, 손배치), `ui-prose` 표, Kbd, Alert |
| `api.html` | API 참조. 함수 목록 표, 함수별 시그니처·매개변수 표(이름·타입·설명, 기본값은 설명 아래 보조 줄. 긴 타입은 공백에서만 꺾는다)·반환값·예외(표 넷 모두 600px 미만에서 행 목록으로 쌓인다), 「더 이상 쓰지 않음」·새 기능·버전 배지, diff 코드 | Table, Badge, CodeBlock(diff), Link, Badge(고른 버전에 없는 함수는 「2.4에 없음」 배지 하나) |
| `changelog.html` | 변경 기록. 버전마다 변경 줄(종류 태그와 PR 번호), 개발 중 버전, 호환 깨짐 배지, 기여한 사람 아바타, 2.x에서 옮기는 diff | Timeline, Tag, Badge, Avatar(겹친 묶음), CodeBlock(diff) |

겉 틀은 TopNav `--full` 아래 왼쪽 탐색 틀(`ui-page-shell`)이고, 본문은 읽는 쪽 틀이다. 탐색 칸은 `side-width`(240) 폭에 `bg-side` 바탕이고, 1440px에서 쪽 제목이 x=272에 선다. 글·표·코드 상자는 `measure`(680)에서 멈추고 「이 쪽의 목차」(TableOfContents)는 그 오른쪽 옆 칸에 붙는다. 쪽 머리에는 경로와 제목·설명만 둔다. 모든 쪽이 `data-density="regular"`다.

### 데이터

| 파일 | 하는 일 |
| --- | --- |
| 각 HTML의 `<template id="doc">` | 쪽 본문. 손으로 쓴 글과 코드다. 불러오기가 끝나면 `app.js`가 꺼내 붙인다 |
| `assets/data/site.js` | 손으로 정한 값: 문서 트리, 쪽 순서, 버전 네 개(3.2 최신 ~ 2.4 지원 종료), 검색 항목 18개 |
| `assets/data/generate.js` | 변경 기록. 버전·날짜·변경 문장은 손으로 적고, 기여한 사람 이름과 PR 번호만 faker(씨앗값 `20261204`)로 흩뿌린다. 기준 시각은 2026-12-04 14:00 KST. 350ms 늦게 응답하고 `error` 시나리오는 실패한다 |
| `assets/shell.js` | 위 막대, 문서 트리(TreeList), 서랍, 검색 팔레트, 경로를 채운다. 트리에서 항목을 고르면(`ui-tree:select`) 그 쪽이나 절로 간다 |
| `assets/app.js` | 불러오기·오류·다시 시도, 버전 고르기와 옛 버전 띠, 검색 팔레트 항목과 이동, 쪽 머리를 쪽 틀 첫 자리로 옮기고 경로 넣기, 이 쪽의 목차(`Armatura.toc.fromHeadings`), 이전·다음 쪽 |
| `../shared/lib/faker-ko-10.6.0.min.js` | faker 10.6.0 한국어판(전역 `SampleFaker`) |
| `../shared/images.js` | 있으면 `SampleImages.people` 사진을 변경 기록의 아바타에 쓴다. 없으면 성 한 글자로 보인다 |

문서 트리는 `site.js`의 `TREE`에서 만든다. 절 주소(`#절`)가 있는 항목은 같은 쪽 항목의 자식이 된다. 지금 쪽이 든 묶음과 그 쪽만 펼쳐 있고, 주소의 `#절`이 트리 항목과 맞으면 그 절이 선택돼 있다. 같은 쪽의 절을 고르면 주소의 `#절`만 바뀐다.

일부러 넣은 어려운 경우:

- 긴 함수 이름 `scheduleRecurringReminderWithTimezoneAwareness`(문서 트리, 이 쪽의 목차, 절 제목, 표, 검색 결과)
- 긴 타입 이름 `ReminderChannel | ReminderChannel[] | ((reminder: Reminder) => Promise<ReminderChannel[]>)`이 든 매개변수 표
- 가로로 넘치는 한 줄 코드(`guide.html#rule`)
- 문서 트리 항목과 서랍의 긴 함수 이름(`api.html`): 낱말 중간에서 줄이 꺾이되 폭을 넘지 않는다
- 쓰지 않는 함수(`setQuietHours`), 고른 버전에 없는 함수(`?v=2.4`)
- 날짜가 없는 개발 중 버전, 호환이 깨지는 버전

### 주소로 여는 상태

| 값 | 뜻 |
| --- | --- |
| `?v=2.4` | 옛 버전을 고른 상태. 위에 「옛 버전(2.4) 문서입니다」 띠가 뜨고, API 쪽에서 2.4에 없는 함수마다 알림 상자가 붙는다. `?v=3.1`·`3.0`도 띠가 뜬다 |
| `?scenario=error` | 문서를 불러오지 못한다. 「다시 시도」 단추가 나오고, 다시 눌러도 실패한다 |
| `?q=웹훅` | 그 검색어를 넣은 채 검색 팔레트를 연다. `웹훅`은 결과가 없다 |
| `?nav=open` | 문서 트리 서랍을 연 채로 시작한다 |
| `#절-id` | 그 절로 바로 간다(예: `api.html#set-quiet-hours`) |

`v`와 `scenario`는 화면 안의 링크를 따라가도 유지된다. 버전은 위 막대의 고르기 칸으로 바꿔도 주소에 남는다.

### 점검 순서

1. 캡처 검사를 돌린다. 이 폴더의 `capture.json`에 상태 12개가 있다(캡처 도구 연결은 별도 작업).
2. 넓은 폭(1440px)과 좁은 폭(390px), 밝음·어두움으로 눈으로 본다.
3. 직접 눌러 본다.
   - ⌘K(Ctrl+K)로 검색을 열고 `cancel`을 쳐 Enter. API 쪽 그 절로 간다
   - 버전을 2.4로 바꾼 뒤 띠의 「최신 문서 보기」
   - 설치 탭 바꾸기, 코드 상자 복사
   - 문서 트리: Tab으로 들어가 ↑↓·Home·End, → 펼침(또 누르면 첫 자식), ← 접음(또 누르면 부모), 「API」처럼 첫 글자 입력, Enter로 쪽·절 열기. 서랍(390px)에서도 같고 절을 고르면 서랍이 닫힌다
   - 안내서의 「알림이 나가는 길」 그림(390px에서는 그림 상자 안에서 가로 스크롤, 키보드는 그림 상자에 Tab으로 들어가 방향키)
   - 왼쪽 묶음 접고 펴기, 스크롤하면 이 쪽의 목차의 표시가 따라옴
   - 390px에서 메뉴 단추로 서랍을 열고 Esc로 닫기
   - `?scenario=error`에서 「다시 시도」

`assets/app.css`에는 이 사이트에만 있는 배치(버전 칸, 함수 머리 줄, 이전·다음 쪽 카드, 변경 줄, 600px 미만 함수 목록 표의 이름 꺾기)만 둔다. 여백·폭·목차 자리는 쪽 틀이 정한다. Armatura의 결함을 여기서 덮어 가리지 않는다.

### 지금 보이는 결함(2026-12-05 검토)

| 어디서 보이나 | 무엇 | 원인 |
| --- | --- | --- |
| 모든 쪽 본문의 인라인 코드(`guide.html#rule`의 `"month"`, `index.html` 390px의 `version`) | 짧은 코드 낱말이 줄 끝에서 `"mon`/`th"`처럼 쪼개진다 | `.ui-prose :not(pre) > code`가 `word-break: break-all`이다. 긴 경로만 끊으면 될 것을 모든 코드에 건다 |
| `api.html` 390px 매개변수 표 | 표가 가로로 스크롤되지 않고 칸이 좁아져 `rul`/`e.ev`/`ery`처럼 이름과 타입이 글자 단위로 꺾인다 | 위와 같은 `break-all`(`ui-code`에도 걸림) 탓에 표 최소 폭이 줄어, `ui-table-wrap`의 가로 스크롤이 일하지 않는다 |
| 문서 트리의 `scheduleRecurring…` 항목(SidebarNav 때) | 해결: 문서 트리를 TreeList로 바꾸자 긴 이름이 폭 안에서 줄을 바꿔 넘치지 않는다. SidebarNav의 `ui-sidebar__sublink`에 줄이는 규칙이 없는 결함은 그대로다 | `ui-sidebar__sublink`에 `ui-sidebar__item`의 `__label`처럼 줄이는 규칙(`min-width: 0`, 말줄임)이 없다 |
| `guide.html#states` 상태도 | 선 라벨 `cancelReminder`가 `CANCELREMINDER`로, 8px 고정폭 글자로 그려진다. 함수 이름의 대소문자가 바뀌어 뜻이 달라진다 | Diagram 렌더(`labelBox`)가 한글이 없는 라벨을 모두 대문자로 바꾸고 `ui-diagram__label`을 8px로 그린다. Mermaid README의 「한글 글자를 12px 아래로 줄이지 않는다」와 어긋난다 |
| 검색 결과 없음(`?q=웹훅`) | 「「웹훅」에 맞는 결과가 없습니다.」만 보이고 다음 동작이 없다 | CommandPalette의 빈 상태 문장이 스크립트에 박혀 있어 제품이 문구나 단추를 줄 수 없다. README 내용 원칙(빈 상태는 첫 동작을 쓴다)과 어긋난다 |
| 버전 고르기 | Select README는 「고르자마자 화면이 바뀌는 용도로 쓰지 않는다」인데, 문서 사이트의 버전 고르기는 흔히 이렇게 쓴다(여기서는 띠만 바뀐다) | 문서 버전 전환에 맞는 컴포넌트(메뉴형 고르기)가 없다 |
| 세 칸 틀 | 해결: TopNav `--full` + 왼쪽 탐색 틀(`ui-page-shell`) + 읽는 쪽 틀(본문 680 + 목차 240)로 바꿔 직접 짠 격자(`app-docs__grid`)와 목차(`app-toc`)를 지웠다. 서랍은 아직 `ui-app-shell__drawer`를 AppShell 밖에서 빌려 쓴다 | 왼쪽 탐색 틀에 서랍 마크업이 없어 AppShell의 서랍을 빌린다 |
| 변경 기록의 겹친 아바타(`ui-avatar--sm`) | 겹침 때문에 머리글자 반쪽이 앞 아바타에 가린다 | `ui-avatar-stack`의 겹침이 크기와 상관없이 `margin-left: -8px`로 고정이라, 24px 아바타에서는 1/3이 가린다 |
| 문서 트리(TreeList) 항목 | 항목이 링크가 아니다. 새 탭에서 열기·주소 복사가 안 되고, 「쪽으로 간다」는 것은 샘플이 `ui-tree:select`를 받아 `location`을 바꿔 한다. 같은 쪽의 `#절`을 고르면 브라우저가 포커스를 문서로 돌려, 키보드로 이어서 옮기려면 샘플이 포커스를 항목에 되돌려야 했다 | TreeList의 항목은 `li[role=treeitem]`과 `span` 라벨이라 `<a>`를 둘 자리가 없다. 사이트 탐색용(이동하는 항목)으로 쓰기 위한 링크 항목 마크업이 README에 없다 |
| 문서 트리의 긴 이름 | 탐색 칸이 240으로 좁아져, 셋째 단 항목의 글자 칸이 96px이다. `scheduleRecurring…`뿐 아니라 `createReminder`(99px)도 끝이 말줄임으로 잘린다. 「이 쪽의 목차」는 camelCase 경계에서 줄을 바꿔 온전히 보인다 | 트리 라벨이 한 줄 말줄임이고, 사이드바 안 트리에 들여쓰기를 줄이거나 줄을 바꾸는 변형이 없다 |

고친 기록(2026-12-06, 샘플 화면 검토): 앞·뒤 쪽 이동 카드에서 빈 칸을 그리지 않고, 「다음 쪽」 카드를 오른쪽에 붙였다. 버전 칸과 검색 단추 사이를 띄웠다. 767px 아래에서는 검색 단추를 아이콘 단추로 바꾼다.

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
