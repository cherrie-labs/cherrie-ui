# 느린 기록

Armatura 샘플 사이트(분야: 블로그, 밀도: `spacious`). 한 사람이 쓰는 개발·생활 글. 긴 본문, 목차, 코드, 댓글처럼 읽는 화면을 본다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/samples.html?site=blog>
- 원천: <https://yjun1806.github.io/armatura/examples/sample-site/blog/README.md>, <https://yjun1806.github.io/armatura/examples/sample-site/blog/capture.json>. 이 파일은 `examples/sample-site/system/build.py`(`agents.py`)가 원천에서 만든다. 손으로 고치지 않는다.
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 쪽

| 쪽 | 공개 주소 |
| --- | --- |
| 글 | https://yjun1806.github.io/armatura/examples/sample-site/blog/index.html |
| 글 | https://yjun1806.github.io/armatura/examples/sample-site/blog/post.html |
| 보관함 | https://yjun1806.github.io/armatura/examples/sample-site/blog/archive.html |
| 소개 | https://yjun1806.github.io/armatura/examples/sample-site/blog/about.html |

주로 쓰는 부품: [TopNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TopNav.md), `Prose`, [CodeBlock](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/CodeBlock.md), [Pagination](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Pagination.md), [Tag](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tag.md), [TextField](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TextField.md).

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

## `examples/sample-site/blog/README.md`

한 사람이 개발과 생활 이야기를 한 달에 한 편씩 쓰는 개인 블로그를 흉내 낸 정적 HTML 네 쪽이다. 긴 글을 읽는 화면(`ui-prose`)과 그 안의 코드·표·각주·그림, 댓글과 답글, 글 목록 거르기를 Armatura 컴포넌트로 조합해서 어긋남을 찾는다.

글쓴이 「윤서진」과 글 26편, 댓글은 모두 지어낸 예시다. 기준 시각은 2026-12-04 금요일 14:00 KST로 고정했고, 댓글은 고정 씨앗값의 faker로 만들어 몇 번을 열어도 같은 화면이 나온다. 서버 없이 `index.html`을 file://로 연다.

### 화면과 쓰는 컴포넌트

| 파일 | 화면 | 쓰는 컴포넌트 |
| --- | --- | --- |
| `index.html` | 글 목록. 대표 글 카드, 최신 글(제목·요약·날짜·읽는 시간·댓글 수·태그), 검색(일치한 낱말 표시), 태그 거르기, 쪽 넘김(8편씩). 옆 칸에 글쓴이 소개와 태그 구름(쪽 안쪽 896px 미만에서는 목록 뒤) | TopNav, MobileNav(전체 화면 메뉴), Page(`ui-page` 읽는 쪽 · `ui-page-header`), Heading, Section, Card(눌리는), AspectRatio, TextField(검색), Tag(필터 칩·분류), Text(`ui-mark`·줄 자르기), Divider, Pagination, Avatar, Link, EmptyState, Skeleton |
| `post.html?id=…` | 긴 글 하나. 경로, 태그·제목·부제·글쓴이·날짜·읽는 시간, 표지, 목차(옆 칸에 붙어 따라오며 지금 읽는 절을 표시하고, 좁으면 본문 위 접힌 한 줄. 절이 셋 미만인 글은 옆 칸에 글쓴이·태그), 본문, 이전·다음 글, 같은 태그의 글, 댓글(답글 한 단, 20개씩 더 보기), 댓글 쓰기 폼(검증 오류·오류 요약·답글 대상 알림) | Page(읽는 쪽), Breadcrumb, TableOfContents, Tag, Avatar, AspectRatio, Markdown(`ui-prose`: 제목 단계·목록·인용·표·각주·그림), Blockquote(출처 있는 인용), CodeBlock(Bash·YAML·SQL·Python·JSON·JavaScript·HTML), Card, List, Section, EmptyState, FormLayout(`regular` 섬 카드), TextField, Checkbox, FieldValidate, Alert, Button, Spinner, Toast |
| `archive.html` | 연도·달별 보관함, 연도로 건너뛰기, 태그별 글 수와 「태그 없음」 | Heading, Grid, Section, List, Link |
| `about.html` | 글쓴이 소개와 새 글 메일 구독 폼(성공하면 성공 알림으로 바뀜) | Container(읽는 글), Avatar, Markdown(`ui-prose`), FormLayout, TextField, Radio, Checkbox, FieldValidate, Alert, Spinner |

### 데이터

| 파일 | 하는 일 |
| --- | --- |
| `assets/data/posts.js` | 손으로 쓴 글 26편(2024-03 ~ 2026-11). 제목·요약·본문 블록·각주·처음 댓글 수. 긴 글 세 편(배포 규칙, 사워도우, SQLite)은 실제로 읽히는 분량이다 |
| `assets/data/comments.js` | 손으로 쓴 댓글·답글 문장과 일부러 넣는 긴 값 |
| `assets/data/generate.js` | faker로 댓글 쓴 사람 이름과 댓글 시각만 흩뿌리고, 답글(약 35%, 글쓴이 답글 포함)을 붙인다. 읽는 시간(1분에 500자, 코드는 절반 속도)과 태그별 글 수를 센다 |
| `assets/app.js` | 네 쪽이 함께 쓰는 조각: 시나리오 유지, 불러오는 중·오류·다시 시도, 본문 블록 → `ui-prose` HTML(글쓴이 자신의 문장은 `quote`, 다른 사람의 말을 출처와 함께 싣는 것은 `cite`), 공용 사진 고르기 |
| `assets/shell.js` | 위쪽 막대, 휴대폰 메뉴, 바닥글 |

faker(`../shared/lib/faker-ko-10.6.0.min.js`)는 이름과 시각에만 쓴다. 한국어판이 문장을 무의미하게 내서 글과 댓글은 손으로 썼다.

공용 사진: `../shared/images.js`(전역 `SampleImages`)가 있으면 글쓴이·댓글 아바타(`people`)와 표지·본문 그림(`covers`)에 사진을 쓴다. 아직 파일이 없어 네 쪽의 `<head>` 아래 주석 자리에 `<script>` 태그를 넣지 않았다. 파일이 생기면 주석을 태그로 바꾼다. 그 전에는 글자 아바타와 AspectRatio 빈 자리로 보인다. 사진이 있어도 이름 해시가 3의 배수인 댓글 쓴 사람은 글자 아바타로 두어 둘 다 시험한다. 항목은 문자열 주소나 `{ src, alt }`를 받고, `shared/`로 시작하는 주소와 `img/…` 같은 상대 주소를 이 폴더 기준으로 고쳐 쓴다.

인용은 둘로 가른다. 글쓴이 자신이 정리한 문장은 `ui-prose`의 `blockquote`(`quote` 블록)로 두고, 다른 사람이 한 말을 출처와 함께 실을 때만 Blockquote 컴포넌트(`cite` 블록)를 쓴다. `sourdough-90days`의 동네 빵집 사장님 말이 그 한 곳이다.

데이터에 일부러 넣은 어려운 경우:

- 아주 긴 제목(`first-postmortem`): 경로·제목·목록·보관함에서 줄바꿈
- 한 줄짜리 글(`first-snow`), 태그 없는 글(`books-to-read`), 댓글 0개인 글 다섯 편
- 댓글 많은 글(`new-laptop`): 처음 댓글 46개, 답글을 더해 75개. 긴 이름 「알렉산드라 크리스티나 페트로바」, 긴 댓글, 끊을 곳 없는 긴 주소
- 본문의 줄 긴 코드(가로 스크롤), 한글 주석이 든 코드, 숫자 열을 오른쪽 맞춤한 표

### 주소로 여는 상태

| 값 | 뜻 |
| --- | --- |
| `?scenario=empty` | 글 0편. 목록·보관함은 빈 상태, 글 쪽은 「아직 올린 글이 없습니다」 |
| `?scenario=error` | 불러오기 실패. 「다시 시도」 단추가 나온다 |
| `index.html?q=고양이` | 검색 결과 없음 |
| `index.html?tag=빵` | 그 태그로 거른다(쪽 넘김이 사라진다) |
| `index.html?page=3` | 3쪽 |
| `post.html?id=<글 id>` | 그 글. 없는 id는 「이 주소의 글을 찾을 수 없습니다」 |
| `post.html?id=…&invalid=1` | 댓글 폼을 빈 칸과 틀린 메일로 제출해 오류 네 개와 오류 요약을 보인다 |
| `post.html?id=…&reply=1` | 첫 댓글의 「답글」을 눌러 답글 대상 알림을 연다 |
| `about.html?invalid=1` | 구독 폼 오류 |

시나리오 값은 화면 안의 링크를 따라가도 유지된다.

### 점검 순서

1. 캡처 검사를 돌린다. `capture.json`의 13개 상태를 밝음·어두움 × 넓은 폭·390px로 찍는다.
2. 찍은 결과를 눈으로 본다. 특히 긴 글의 코드 블록, 표, 각주, 390px의 경로와 긴 제목.
3. 직접 눌러 본다.
   - 목록: 2쪽으로 넘기기(대표 글이 사라진다), 옆 태그 구름에서 「빵」 누르기, 「스타터」 검색(일치한 낱말 표시), 「거르기 풀기」
   - 글: `sourdough-90days`의 「첫 빵은 납작했다」 절 인용, 목차 누르기, 각주 번호와 「본문으로」 오가기, 코드 「복사」
   - 댓글: 「댓글 26개 더 보기」, 「답글」 → 이름·댓글·동의 → 「댓글 남기기」(댓글 수가 하나 는다)
   - 폼: 빈 칸 제출로 오류 보기, 고친 뒤 제출
   - 390px: 메뉴 열고 Esc로 닫기

`assets/app.css`에는 이 샘플에만 있는 배치(옆 칸 따라오기, 댓글 두 칸, 글 목록 줄)만 둔다. 쪽 여백·본문 680·옆 칸 240·사이 64는 쪽 틀(`ui-page data-frame="read"`)이, 사이트 폭 984는 `<html data-width="read">`가, 간격·글자는 `data-density="spacious"`가 정한다. Armatura 결함은 여기서 덮지 않는다.

### 지금 보이는 결함(2026-12-05 검토)

| 어디서 보이나 | 무엇 | 원인 |
| --- | --- | --- |
| 글 쪽 댓글 쓰기의 동의 상자, 소개 쪽 구독 동의 상자(`?invalid=1`) | 체크하지 않고 제출하면 `data-error-missing`에 적은 문장 대신 「형식이 올바르지 않습니다. 다시 확인해 주세요.」가 나온다 | `field.js`의 `message()`가 `input.value.trim() === ""`로 빈 칸을 가린다. 체크박스의 value는 늘 `"on"`이라 꼴 오류로 판정된다 |
| 글 목록의 쪽 넘김 | 태그·검색으로 쪽 수가 바뀌어도 쪽 넘김이 처음 쪽 수를 그대로 그린다 | Pagination이 처음 붙을 때만 `data-total`을 읽고, 전체 쪽 수를 바꾸는 API가 없다. 샘플은 거를 때마다 `nav`를 새로 만들어 피했다 |
| 쪽 넘김·알림·폼 상자를 `hidden`으로 숨길 때 | `hidden` 속성을 달아도 계속 보인다(답글 대상 알림이 처음부터 보였다) | `.ui-pagination`·`.ui-alert`·`.ui-form-layout` 등이 `display`를 정하는데 `[hidden]` 규칙이 없다. 일부(`ui-field__error`, `ui-form-layout__summary` 등)만 따로 처리돼 있다. 샘플은 감싸는 `div`를 숨겨 피했다 |
| 글 본문의 인라인 코드(`sqlite-again`의 `VACUUM INTO`) | 띄어쓰기 자리가 있는데도 낱말 한가운데(「VA / CUUM」)에서 줄이 꺾인다 | `prose.css`의 `.ui-prose :not(pre) > code`가 `word-break: break-all`이다 |
| 코드 블록 속 한글 주석 | 「운영 배포만 골라」처럼 낱말 사이가 넓다 | 고정폭 글꼴(IBM Plex Mono)에 한글이 없어 대체 글꼴로 그려지고 공백만 고정폭 너비로 남는다(커머스 샘플에서 본 문제와 같다) |
| 코드 블록 | 언어 이름은 나오지만 문법 색이 없다 | highlight.js를 불러오지 않았다(file://에서 외부 스크립트 없이 열려고). 결함이 아니라 이 샘플의 선택이다 |
| `post.html?id=sourdough-90days` 「첫 빵은 납작했다」 절의 인용(Blockquote) | 인용 글이 회색 상자(안쪽 여백·둥근 모서리)에 담겨 따옴표 기호 옆에 떠 있고, 출처 줄이 상자 밑에서 8px 더 떨어진다. Blockquote README가 그리는 「기호 + 들여 쓴 글 + 출처 줄」이 아니다 | `.ui-prose blockquote`(`padding`·`background: surface-sunken`·`border-radius`)가 `figure.ui-blockquote` 안의 `blockquote.ui-blockquote__body`에도 걸리고, `.ui-prose figure > figcaption { margin-top: 8px }`가 출처 줄에 겹쳐 걸린다. Blockquote 쪽은 이 둘을 막는 규칙이 없다 |

고친 기록(2026-12-07, 밀도 적용): 모든 쪽을 `spacious` 밀도와 읽는 쪽 틀로 옮겼다. 상표와 쪽 제목이 x=228에서 만나고, 소개·보관함에도 옆 칸(태그)을 채웠다. 없는 클래스 `ui-stack--48`(간격이 8px로 그려졌다)을 지웠다. 댓글 쓰기와 구독 폼은 `regular` 섬 카드다. 소개 쪽 상태 둘을 캡처에 더했다. 바닥글의 글자 링크 줄만 `ui-cluster--16`을 남긴다. 여백 없는 글자 링크 사이는 부품 바닥의 글자 단추 사이처럼 밀도와 관계없이 16이다(CHANGELOG 「글자 단추와 아이콘 도구 단추를 나눴다」). 바닥글 바깥 줄은 `ui-cluster--group`이다.

고친 기록(2026-12-06, 샘플 화면 검토): 글 표지 사진 폭을 본문 폭(`--prose-max`)에 맞췄다. 「다음 글」 카드를 오른쪽 정렬했다. 글 쪽에서도 「글」이 지금 자리로 보인다. 머리에 「샘플 모음」 링크를 두고 메뉴 바닥 단추는 뺐다.

고친 기록(2026-12-07, title 말풍선 걷기): 댓글 시각에 달던 전체 시각 `title`을 걷었다. 휴대폰에는 마우스 올림이 없다. 댓글 시각은 하루 안이면 「3시간 전」, 그보다 오래면 날짜(「12월 1일」)가 보인다. 글 날짜도 같은 꼴(`Armatura.format.day`: 같은 해면 「11월 28일」, 해가 다르면 「2025년 11월 28일」)로 바꿔, 한 쪽 안에서 글 날짜와 댓글 날짜의 꼴이 갈리지 않는다.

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
