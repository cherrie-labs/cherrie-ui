# 마실

Cherrie 샘플 사이트(분야: 커뮤니티, 밀도: `regular`). 동네 취미 모임 게시판. 글 목록, 댓글과 답글, 글쓰기, 프로필이 있다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/samples.html?site=community>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/community/README.md>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 쪽

| 쪽 | 공개 주소 |
| --- | --- |
| 게시판 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/community/index.html |
| 글 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/community/thread.html |
| 글쓰기 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/community/write.html |
| 프로필 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/community/profile.html |

주로 쓰는 부품: [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md), [Avatar](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Avatar.md), [Timestamp](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Timestamp.md), [ToggleButton](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ToggleButton.md), [FileUpload](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FileUpload.md), [TagInput](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/TagInput.md).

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

## `examples/sample-site/community/README.md`

샘플 모음(`../README.md`)의 하나다. 동네 취미 모임 게시판에서 글 목록, 댓글과 답글, 글쓰기 폼, 프로필이 컴포넌트끼리 맞물리는지 본다. 긴 별명·긴 제목·탈퇴한 사람·댓글 300개처럼 사람이 쓴 글에서 생기는 어려운 값을 일부러 넣었다.

가상의 동네 모임 「마실」의 게시판이다. 자전거·사진·텃밭·걷기 모임과 동네 이야기 게시판이 있다. 사람·글·모임은 모두 예시 데이터다. 기준 시각은 2026-12-04(금) 14:00 KST이고 씨앗값을 고정해서, 몇 번을 열어도 같은 화면이 나온다. 로그인한 사람은 「보리차」로 정해 두었다.

### 여는 법

1. `examples/sample-site/community/index.html`을 브라우저로 연다. 서버는 필요 없다.

### 화면과 쓰는 컴포넌트

| 파일 | 화면 | 쓰는 컴포넌트 |
| --- | --- | --- |
| `index.html` | 게시판. 게시판 고르기(탭), 공지 고정 글, 글 목록(말머리·제목·상태·글쓴이(이름에 올리면 프로필 미리보기)·시각·조회·댓글·추천·사진 수), 최신·인기 정렬, 검색, 쪽 넘김, 글쓰기 단추, 옆 칸의 다가오는 모임 | TopNav, MobileNav, Heading, Tabs, Badge(개수·상태), TextField(검색), SegmentedControl, List, Avatar, HoverCard(글쓴이), Tag, Timestamp(마크업만), Pagination, Section, EmptyState, Skeleton |
| `thread.html?id=…` | 글 보기. 경로, 말머리와 상태, 글쓴이(이름에 올리면 프로필 미리보기), 모임 정보, 본문과 사진, 추천, 공유·신고 메뉴, 댓글과 답글(깊이 2), 지운 댓글 자리, 글쓴이 표시, 20개씩 더 보기, 댓글 쓰기(검증·보내는 중·실패), 답글 폼, 내 댓글 지우기, 같은 게시판의 다른 글 | Breadcrumb, Heading, MetadataList, Prose(`cherrie-prose`), AspectRatio, ToggleButton, Menu, Dialog(시트), Select, TextField, FormLayout, Spinner, Toast, Tag, Avatar, HoverCard(글쓴이·댓글 쓴 사람), List, EmptyState |
| `write.html` | 글쓰기. 임시 저장한 글 알림, 게시판 고르기, 말머리, 말머리가 「모임」일 때만 나오는 모임 일시(지난 시각 오류), 제목·본문 글자 수, 본문 서식 도구 줄(굵게·기울임·목록·인용·링크·사진), 사진 올리기, 태그, 임시 저장 알림, 나가기 전 확인 | Container(prose), Alert, FormLayout(오류 요약), Select, SegmentedControl, DateTimeInput, Toolbar(+Tooltip), TextField, FileUpload, TagInput(제안·검증), Dialog(단추 셋), Toast, Spinner, EmptyState |
| `profile.html?u=…` | 프로필. 아바타, 별명, 소개, 가입일과 활동 수, 활동 모임, 쓴 글·댓글 탭, 활동 기록, 차단과 신고, 차단한 사람 알림 | Avatar(xl), Heading, Tag, Badge, Menu, Tabs, List, Timeline, Dialog, Select, Alert, Toast, EmptyState |

### 데이터

| 파일 | 하는 일 |
| --- | --- |
| `assets/data/catalog.js` | 손으로 쓴 값. 게시판 5개, 말머리 5개와 상태 5개, 회원 21명(별명·소개·사진 유무), 글 39개(공지 2개 포함)의 제목과 본문, 게시판별 댓글 문장과 답글 문장 |
| `assets/data/generate.js` | faker(고정 시드)로 글의 시각·조회 수·추천 수, 댓글 수, 댓글 단 사람과 시각, 답글 수, 지운 댓글을 흩뿌린다. 사람별 쓴 글·댓글·받은 추천도 센다 |
| `assets/app.js` | 네 쪽이 함께 쓰는 조각: 시나리오, 불러오는 중과 오류, 아바타와 이름(탈퇴한 사람 포함), 시각 글자, 글 한 줄 |
| `assets/shell.js` | 위쪽 막대, 휴대폰 메뉴, 바닥글 |

글쓴이 이름의 프로필 미리보기(HoverCard)는 `app.js`의 `who()`가 만든다. 소개·글 수·댓글 수는 `generate.js`가 센 `data.activity`에서 가져오고, 탈퇴한 사용자는 카드 없이 「탈퇴한 사용자」 글자만 남는다. 터치처럼 카드가 안 뜨는 기기에서는 이름이 그냥 프로필 링크다.

faker 한국어판은 문장을 영어나 뜻 없는 말로 내서, 글과 댓글은 모두 `catalog.js`에 손으로 적었다. 별명도 손으로 지었다. faker는 숫자와 시각, 누가 댓글을 다는지에만 쓴다.

서식 단추는 본문 글자에 기호(`**굵게**`, `- 목록`, `> 인용`, `[글](주소)`)를 넣는다. 이 샘플은 글을 저장하지 않아서 글 보기 쪽은 기호를 풀어 보이지 않는다.

데이터에 일부러 넣은 어려운 경우:

- 아주 긴 제목(`p07`, 공백 포함 101자)과 26자 별명 「주말마다한강자전거길을달리는초보라이더김씨네둘째」(`u19`)
- 댓글 300개(`p18`): 처음 20개, 이후 20개씩 더 보기. 지운 댓글 아래 답글이 남는 자리 포함
- 댓글 0개(`p15`)
- 탈퇴한 사용자(`gone`): 글 `p36`·`p37`과 여러 댓글이 「탈퇴한 사용자」로 남고, 프로필은 열리지 않는다
- 사진 없는 사람 9명은 글자 아바타, 사진 있는 사람은 공용 사진(아래 「사진」)
- 정원이 찬 모임(`p10`, `p26`)과 운영진 계정(차단·신고 꺼짐)

### 주소로 여는 상태

| 값 | 뜻 |
| --- | --- |
| `?scenario=empty` | 게시판을 막 열어 글이 0개 |
| `?scenario=error` | 불러오기가 실패한다. 「다시 시도」 단추가 나온다 |
| `index.html?board=bike&sort=hot&q=배추&page=2` | 게시판·정렬·검색어·쪽. 바꾸면 주소도 바뀐다 |
| `thread.html?id=p18` | 그 글. 없는 id면 「찾을 수 없습니다」 |
| `thread.html?…&invalid=1` | 빈 댓글로 제출해 오류를 보인다 |
| `thread.html?…&act=report` / `&act=reply` | 신고 대화상자 / 첫 댓글의 답글 폼 |
| `thread.html?…&more=1` | 댓글을 한 번 더 펼친다 |
| `thread.html?…&send=fail` | 댓글·답글 보내기가 실패해 쓴 글이 남는다 |
| `write.html?board=photo` / `?edit=p05` | 게시판을 미리 고름 / 내 글 고치기 |
| `write.html?invalid=1` | 빈 칸으로 올려 오류 요약을 보인다 |
| `write.html?act=meeting` | 말머리 「모임」에 지난 시각(기준 시각보다 5시간 앞)을 넣어 모임 일시 오류를 보인다 |
| `write.html?act=leave` / `?act=draft` | 쓰던 글이 있는 채로 나가기 확인 / 임시 저장 알림 |
| `profile.html?u=u19` | 그 사람. `u` 없으면 내 프로필, `u=gone`은 탈퇴한 사용자 |
| `profile.html?u=…&act=block` / `&act=report` / `&blocked=1` / `&tab=comments` | 차단 확인 / 신고 / 차단한 뒤 / 댓글 탭 |

시나리오 값은 화면 안의 링크를 따라가도 유지된다.

### 사진

공용 사진 묶음 `../shared/images.js`(전역 `SampleImages`)가 아바타와 본문 사진 자리를 채운다. `people`이 비어 있어 아바타는 글자 아바타다. 사진을 읽지 못하면 AspectRatio 빈 자리로 보인다.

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
