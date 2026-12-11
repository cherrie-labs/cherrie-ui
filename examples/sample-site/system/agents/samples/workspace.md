# 한마당

Cherrie 샘플 사이트(분야: 협업 도구, 밀도: `compact`). 작은 팀의 이슈·일정 관리. 목록과 보드, 이슈 서랍, 달력이 있다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/samples.html?site=workspace>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/workspace/README.md>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 쪽

| 쪽 | 공개 주소 |
| --- | --- |
| 내 할 일 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/workspace/index.html |
| 이슈 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/workspace/issues.html |
| 일정 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/workspace/calendar.html |
| 팀원 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/workspace/team.html |

주로 쓰는 부품: [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [DataTable](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/DataTable.md), [Drawer](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Drawer.md), [Calendar](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Calendar.md), [MultiSelect](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/MultiSelect.md), [Combobox](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Combobox.md).

## 이 사이트 스타일로 만들기

1. 위 쪽 가운데 가장 가까운 쪽의 HTML 을 공개 주소에서 받아 마크업을 옮긴다.
2. 쪽 HTML 의 `../../../tokens.css`·`../../../components/bundle.css`·`bundle.js` 줄은 `cherrie.css`·`cherrie.js` 두 줄로 바꾼다(「불러올 파일」).
3. 사이트 스크립트(`assets/*.js`)는 화면 데모용 데이터와 그리기다. 제품 데이터로 바꾸고, 부품 마크업과 클래스는 주로 쓰는 부품의 짝 문서를 따른다.
4. `<html data-density="compact">`를 그대로 둔다.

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
<html lang="ko" data-theme="light" data-density="compact">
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

## `examples/sample-site/workspace/README.md`

가상의 작은 팀용 이슈·일정 관리 도구 「한마당」의 정적 HTML 네 쪽이다. 목록·보드·서랍·폼·달력이 한 화면에서 맞물릴 때 생기는 어긋남과 행동 버그를 찾는 기준 화면이다. 팀·사람·이슈는 모두 예시 데이터다. 씨앗값과 기준 시각(2026-12-04 금요일 14:00 KST)을 고정해서 몇 번을 열어도 같은 화면이 나온다.

서버 없이 `index.html`을 브라우저로 열면 된다. 이슈 설명을 그리는 marked·DOMPurify는 CDN에서 불러온다(글꼴과 같다). 오프라인이면 설명이 원문 글자로 보인다.

### 화면과 쓰는 컴포넌트

| 파일 | 화면 | 쓰는 컴포넌트 |
| --- | --- | --- |
| `index.html` | 내 할 일. 오늘·이번 주 마감(지난 것부터), 마감 지남 알림, 요약 숫자, 나에게 배정된 이슈, 알림(읽지 않은 수, 모두 읽음), 프로젝트 진행률, 팀 최근 활동. 위 막대의 알림 단추(모든 쪽)는 같은 알림을 Popover로 연다 | AppShell, SidebarNav, Menu(팀 바꾸기), Popover(알림), Drawer(휴대폰 메뉴), Heading, Alert, Stat, Grid, Section, List, Table, Badge, Progress, Timeline, Avatar, EmptyState, Skeleton, Toast |
| `issues.html` | 이슈. 목록(정렬·검색·상태 거르기·쪽 넘김·여러 건 고르기)과 상태별 보드를 SegmentedControl로 바꾼다. 라벨·담당자는 MultiSelect로 거른다. 목록의 라벨 칸은 세 개까지만 한 줄에 두고 나머지를 「+N」으로 접는다. 행·카드를 누르면 1024px 이상에서는 앱 틀 상세 칸(480px, 비모달)에, 그보다 좁으면 서랍에 상세가 열린다. 상세 칸이 열린 동안 목록에서 ↑↓로 행을 옮기면 상세가 따라 바뀐다. 표는 `cherrie-table--compact`이고, 600px보다 좁으면 행이 목록 모양(1행 제목·상태, 2행 번호·우선순위·담당자·마감일)으로 쌓인다. 상태·담당자·마감일을 바꾸면 알림에 「되돌리기」가 붙는다. 행·카드에서 오른쪽 클릭(길게 누르기, 메뉴 키)으로 상태 바꾸기·담당자 지정·주소와 번호 복사·삭제를 한다(서랍에도 같은 동작이 있다). `?project=`로 열면 프로젝트 표지 자리가 생긴다 | DataTable(`th[data-narrow]`, `setCurrent`), AppShell 상세 칸, SegmentedControl, MultiSelect, Tag, OverflowList(라벨 칸), ContextMenu(행·카드), Card(눌리는 카드), ScrollArea(가로), Drawer, Select, Combobox, DateInput, Markdown(`cherrie-prose`), Checkbox, Progress, TextField, Timeline, Dialog, FormLayout, FieldValidate, AspectRatio, Toast |
| `calendar.html` | 일정. 달력의 점이 그날 마감인 열린 이슈 수(셋까지)를 보이고, 날을 고르면 옆에 그날 마감인 이슈가 보인다. 달력 아래 한 줄이 보이는 달의 마감 수를 센다. 이슈를 누르면 같은 서랍이 열린다 | Calendar(`Cherrie.get("cal").setMarks`), Card, List, Badge, Drawer와 위 서랍 부품 |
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

사진: `../shared/images.js`가 만드는 전역 `SampleImages`(people, covers 또는 workspace)로 담당자·댓글·팀원 아바타와 프로젝트 표지에 사진을 쓴다. `people`이 비어 있어 아바타는 지금 모두 글자 아바타다. 셋에 한 명은 일부러 글자 아바타로 두고, 마지막 프로젝트는 표지 없이 둔다.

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
