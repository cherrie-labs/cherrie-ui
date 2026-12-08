# Page

Armatura 컴포넌트(분류: 배치). 쪽의 위·아래·좌우 여백과 큰 덩어리 사이 간격을 주는 쪽 틀(`ui-page`)이다. 같은 폴더에 쪽 머리(`ui-page-header`)·띠(`ui-band`)·왼쪽 탐색 틀(`ui-page-shell`)이 있다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=Page>
- 원천: <https://yjun1806.github.io/armatura/components/Page/README.md>, <https://yjun1806.github.io/armatura/components/Page/preview.html>. 이 파일은 `examples/sample-site/system/build.py`(`agents.py`)가 원천에서 만든다. 손으로 고치지 않는다.
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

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
- 이 부품만 담은 최소 묶음은 저장소에서 `python3 scripts/build_dist.py --pick Page -o <폴더>`로 만든다. 이 부품이 쓰는 CSS 조각: `00-base.css`, `action-bar.css`, `app-shell.css`, `badge.css`, `breadcrumb.css`, `button.css`, `card.css`, `code-block.css`, `dialog.css`, `drawer.css`, `field.css`, `grid.css`, `icon.css`, `link.css`, `mobile-nav.css`, `page.css`, `prose.css`, `section-summary.css`, `section.css`, `sidebar.css`, `stack.css`, `table-of-contents.css`, `table.css`, `text.css`, `top-nav.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `app-shell.js`, `code-block.js`, `drawer.js`, `mobile-nav.js`, `sidebar.js`, `table-of-contents.js`, `top-nav.js`. 아이콘: `arrow-left`, `caret-down`, `caret-right`, `check`, `copy`, `list`, `plus`, `trash`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--`를 붙여 `var(--space-16)`·`var(--border)`·`var(--text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `ui-cluster`, 세로 쌓기는 `ui-stack`, 칸 나누기는 `ui-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="ui-icon" data-icon="<이름>"></i>`)은 `armatura.js`가 svg 로 바꾼다. 스크립트를 빼면 아이콘이 비어 보인다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

<!-- 쓰지 않을 때: 없음 -->

- 화면 하나의 본문을 감쌀 때 쓴다. 제품 CSS가 `app-main`·`app-page`·`app-band` 같은 감싸개를 두지 않고 이 틀을 쓴다.
- 쪽 제목·설명·동작 단추를 묶을 때 `ui-page-header`를 쓴다. 화면마다 `ui-heading-group`·`ui-heading-row`를 조립하지 않는다.
- 랜딩처럼 화면 폭을 가로지르는 구역을 쌓을 때 `ui-band`를 쓴다.
- 공개 문서처럼 상단 막대 아래 왼쪽에 탐색을 두는 사이트는 `ui-page-shell`을 쓴다. 디자인 시스템 문서(system)도 위 막대(`TopNav --full --center`) 아래 이 틀을 쓴다. 업무 화면은 `AppShell`을 쓴다.

## 마크업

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

### 쪽 틀과 겉 틀

`data-frame`은 본문 배치만 뜻한다. 값은 셋이고, 없으면 `content`다. 선택자는 언제나 `.ui-page[data-frame="…"]`처럼 클래스와 함께 쓴다(`DateRangeInput`의 `data-layout`과 섞이지 않게 이름도 다르다).

| `data-frame` | 배치 | 쓰는 쪽 |
| --- | --- | --- |
| `content`(기본) | 한 열. 표·격자·카드 줄이 쪽 끝선까지 간다 | 목록·설정·상점·예약, 격자뿐인 목록 쪽 |
| `read` | 글 본문(`measure` 680)과 옆 칸(`side-width` 240)을 한 묶음으로 시작선에 붙인다. 옆 칸은 본문 오른쪽 끝에서 `gap-aside` 떨어진다 | 문서 글 쪽, 블로그 글, 커뮤니티 글 |
| `bands` | 화면 폭 띠(`ui-band`)를 쌓는다. 쪽 틀은 여백과 간격을 두지 않는다 | 랜딩 |

겉 틀은 `data-frame`이 아니라 어떤 부품을 쓰느냐로 정한다. `AppShell`(사이드 240 + 위 막대 56), `TopNav --full` + `ui-page-shell`(왼쪽 탐색 240), `TopNav` 셋이다. 그래서 「앱 틀 안의 읽는 쪽」도 적을 수 있다.

- **여백.** `ui-page`는 위 `page-pad-top`, 아래 `page-pad-bottom`, 좌우 `max(page-gutter, (100% − content-max) ÷ 2)`를 준다. 좌우 식은 `Container`·`TopNav` 안쪽·`AppShell` 본문과 같다. 1440px `TopNav` 사이트에서 상표와 쪽 제목이 x=120에서 만난다.
- **앱 틀 안.** `.ui-app-shell__main > .ui-page`는 여백이 0이다. 앱 틀 본문이 같은 식으로 여백을 이미 준다. 쪽 틀은 배치(`gap-section`, `read` 격자)만 준다.
- **큰 덩어리 사이.** 쪽 머리 ↔ 첫 덩어리, 절 ↔ 절은 `gap-section`이다. 쪽 머리는 아래 여백을 갖지 않는다. `ui-page__body`도 자식 사이를 `gap-section`으로 둔다.
- **폭.** `.ui-page[data-width="full"]`은 그 쪽만 본문 폭을 `content-max` + 옆 칸 둘(1200 + 240 × 2 = 1680)까지 넓힌다. 열이 7개 이상인 업무 목록 쪽에 단다. 상한이 없으면 2560 화면에서 표가 2,300px로 늘고 남는 폭을 갖는 열 하나에 1,500px이 빈다. 상한보다 넓은 화면에서는 좌우 여백이 같게 가운데에 선다. 겉 틀의 막대도 함께 넓어진다. 앱 틀 안에서는 본문과 상단 막대의 좌우 여백이 모두 `page-gutter` 하나가 되고, `TopNav` 사이트에서는 쪽 틀과 같은 부모 아래의 `TopNav` 안쪽 여백이 `page-gutter`가 된다. 그래서 1920px에서도 막대 제목·상표와 쪽 제목이 같은 x에서 시작한다. 사이트 전체가 읽는 사이트면 `<html data-width="read">`를 단다(`content-max`가 `read-max`가 된다).
- **채우는 읽는 쪽.** `.ui-page[data-frame="read"][data-width="fill"]`은 본문 칸이 `measure`에서 멈추지 않고 남는 폭을 받는다. 옆 칸이 있으면 쪽 안쪽 폭 상한이 `content-max` + `gap-aside` + 옆 칸(1200 + 48 + 240 = 1488)이라, 넓은 화면에서 본문 칸 자체가 `content-max`(1200)까지 넓어지고 목차는 그 오른쪽에 선다. 2560px 문서 사이트에서 본문 656~1856, 목차 1904~2144다(전에는 본문이 912에서 멈췄다). 목차는 쪽 안쪽 폭 오른쪽 끝에 붙어 넓은 화면에서도 좌우 여백이 같다. 앱 틀 안에서는 앱 틀 본문 폭(`--_content`)을 같은 상한으로 넓히고, TopNav 사이트에서는 같은 부모 아래 막대(`ui-top-nav__inner`)도 같은 상한을 써서 상표와 쪽 제목이 한 세로선에서 시작한다(1920px에서 둘 다 216). 표·코드·견본이 많은 문서 사이트(system)에 단다. 문단(`ui-text--prose`·쪽 머리 설명·`ui-prose`)도 본문 칸 끝까지 간다(아래 「글 폭」). 2560px에서 본문 칸 1200은 16px 한글 한 줄 약 85~90자다. 읽기에 긴 편이지만 칸을 줄이면 미리보기·표도 함께 줄어 2026-12-08 이전(본문 912)으로 돌아가므로 두었다.
- **밀도.** 쪽 여백(`page-pad-*`·`page-gutter`)은 `<html>`과 `.ui-page`의 `data-density`만 따른다. 쪽 안의 상자에 단 `data-density`(섬)는 쪽 여백을 바꾸지 않는다.
- **폼 폭.** `FormLayout`은 쪽 틀 안이든 밖이든 놓인 칸의 폭을 그대로 쓴다. 글 끝선(`measure`)에서 왼쪽에 붙어 멈추면 넓은 화면에서 폼 오른쪽만 빈다(아래 「한쪽 빈 상자」). 칸 하나하나의 폭은 필드가 정한다(`ui-field--short` 120 · `ui-field--medium` 240). 폼을 좁게 두려면 읽는 쪽(`read`)의 옆 칸에 도움말·요약을 두거나, 쪽 전체를 가운데 한 열(`data-width="narrow"`)로 둔다.
- **가운데 한 열.** `.ui-page[data-width="narrow"]`는 쪽 머리와 본문을 글 폭(`measure` 680) 한 열에 담고 쪽 안쪽 폭 가운데에 둔다. 한 열 폼·가입 흐름처럼 좁은 내용만 있는 쪽에 단다(커뮤니티 글쓰기, 랜딩 가입, `TemplateForm`). 칸을 억지로 채우지 않고 좌우 여백을 같게 해 1200·1440·2560px에서 균형이 같다. 쪽 제목은 상단 막대 상표와 다른 x에서 시작한다. 쪽 검사 「상표와 쪽 제목」은 이 쪽에서 상표 x 대신 한 열의 좌우 여백이 같은지(1px 안) 잰다. 옆 칸이 있는 읽는 쪽에는 달지 않는다. 쪽 폭이 `measure`보다 좁으면 한 열이 쪽 폭을 다 쓴다.
- **가로 flex 안.** 쪽 틀은 `inline-size` 컨테이너라 안 내용으로 폭을 정하지 못한다. 그래서 `flex: 1 1 auto`로 남는 폭을 받는다. 제품이 짠 가로 flex 줄(사이드바 + 쪽)에 `ui-page`를 놓아도 0 폭이 되지 않는다. 세로 flex 줄 안에서는 쪽 틀이 남는 높이를 받는다.
- **바닥글.** 쪽 틀(`ui-page`·`ui-page-shell`)을 `body`에 바로 둔 사이트는 `body`가 화면 높이(`min-height: 100dvh`)의 세로 flex 줄이 된다(`page.css`의 `body.ui-root:has(> .ui-page, > .ui-page-shell)`). 쪽 틀이 남는 높이를 받아, 빈 상태·오류처럼 내용이 짧은 쪽에서도 바닥글이 화면 아래에 붙는다. 제품 CSS가 `body`를 다시 세로 flex로 짤 필요가 없다. 쪽 검사 「바닥글 위치」가 쪽이 창보다 짧은데 바닥글 아래가 100px 넘게 비면 경고한다.
- **상태 화면.** 빈 상태·오류 화면도 쪽 머리(쪽 제목·설명·주 동작)는 정상 화면과 같게 두고, 목록·본문 자리에만 `EmptyState`를 넣는다(`patterns.md` 「빈·불러오는 중·오류 세 상태 고르기」). 쪽 제목을 「아직 글이 없습니다」 같은 상태 문장으로 바꾸거나 쪽 머리를 지우지 않는다. 쪽 검사 「제목 되풀이」가 잰다.

### 읽는 쪽(`read`)

| | 2560px `AppShell`(`fill`) | 1440px `AppShell`(`fill`) | 1280px `AppShell`(`fill`) | 1200px `AppShell`(`fill`) | 1440px `TopNav` |
| --- | --- | --- | --- | --- | --- |
| 쪽 제목 x | 656 | 272 | 272 | 272 | 120 |
| 본문 | 656~1856(1200) | 272~1120(848) | 272~960(688) | 272~1168(896) | 120~800 |
| 옆 칸 | 1904~2144 | 1168~1408 | 1008~1248 | 접혀 본문 위 한 줄 | 848~1088 |

`AppShell` 두 칸은 `ui-page-shell`의 문서 사이트(system)와 같은 자리로, `data-width="fill"`을 단 읽는 쪽이다. `fill`이 없으면 1440px `AppShell`에서 본문 272~952(680), 옆 칸 1000~1240이고 옆 칸 오른쪽 168px이 빈다. 쪽 안쪽 폭이 읽는 묶음(본문 680 + `gap-aside` 48 + 옆 칸 240 = 968)보다 넓은 곳(`AppShell`, `ui-page-shell`)에서는 `fill`을 단다. `TopNav` 사이트는 `<html data-width="read">`로 쪽 안쪽 폭을 묶음 폭에 맞춘다.

옆 칸이 없는 읽는 쪽은 빈 옆 칸 자리를 남기지 않는다. 본문 칸이 쪽 안쪽 폭을 다 받고, 문단·카드·폼·단계 표시가 모두 쪽 끝선까지 간다.

- 쪽 안쪽 폭이 896px(본문 최소 608 + `gap-aside` 48 + 옆 칸 240) 이상이면 옆 칸을 둔다. 본문은 608~680 사이에서 남는 폭을 갖는다.
- 채우는 읽는 쪽(`fill`)은 경계가 968px(본문 `measure` 680 + 48 + 240)이다. 본문 칸에 미리보기·표·예시 틀이 놓이므로 본문 칸이 글 폭보다 좁아지기 전에 목차를 접는다. 1200px 화면의 `AppShell`·`ui-page-shell`은 안쪽 896이라 목차가 접히고 본문이 896이다. 전에는 목차가 옆에 남고 본문이 608이어서, 화면 견본이 600px 미만 규칙으로 쌓여 보였다.
- 본문 요소는 옆 칸에 들어가지 않는다. 예시 틀 「넓게」(`ui-example[data-width="full"]`)를 고르면 그동안 옆 칸을 좁은 폭처럼 접어 쪽 머리 아래 한 줄로 올린다. 칸 나눔은 그대로라 본문 칸 폭이 바뀌지 않고, 고른 예시만 비워진 옆 칸 자리까지 편다(`Example`). 본문 칸을 넓히면 자동 열 격자의 열 수가 늘어 다른 예시가 좁아진다. 쪽 틀은 옆 칸이 옆에 설 때(쪽 안쪽 896px 이상, `fill`은 968px 이상) 본문 자식에 `--_full-extra`(gap-aside + 옆 칸)와 `--_full-ok: 1`을 준다. 전에는 넓은 예시가 목차 칸까지 펴졌고, 붙어 따라오는 목차가 스크롤하면 그 위에 겹쳤다. 캡처 관문 「옆 칸 겹침」이 잰다.
- 896px(`fill`은 968px)보다 좁으면 옆 칸이 쪽 머리 바로 아래, 본문 위로 온다. 옆 칸 안의 `TableOfContents`는 접힌 한 줄이 된다. 목차가 아닌 옆 칸(글쓴이 소개·태그·관련 글)은 `ui-page__aside--end`를 달아 본문 뒤로 보낸다. 다 읽은 뒤 이어 갈 곳이라 본문 앞에 두면 글이 화면 아래로 밀린다. 접힘은 `ui-page` 컨테이너 쿼리(와 「넓게」 예시)가 정하고, 목차 스크립트는 쪽 틀이나 옆 칸의 폭이 바뀔 때 그 결과(옆 칸의 `--_folded`)를 읽는다.
- 옆 칸은 쪽 머리와 본문 두 줄을 함께 차지한다. 목차가 쪽 머리 높이에서 시작해 본문 끝까지 따라온다. 목차가 쪽 머리와 본문을 합친 것보다 길면 남는 높이는 본문 줄이 받는다. 쪽 머리와 본문 사이는 그대로 `gap-section`이다.
- 본문은 `ui-page__body` 하나에 담는다. 절을 쪽 틀에 바로 넣으면 첫 절이 본문 줄이 되어, 목차가 길 때 첫 절과 둘째 절 사이가 벌어진다. 앱 틀 안에서는 목차가 본문 위 여백(`page-pad-top`) 높이에 멈추고, 목차의 스크롤 상자는 앱 틀 본문이다.
- 묶음을 가운데에 놓지 않는다. 옆 칸이 없는 쪽도 본문 x가 같다.
- 끝선은 하나다. 글·표·코드 상자·그림이 모두 본문 오른쪽 끝에서 멈춘다. 옆 칸으로 튀어나오는 덩어리는 없다. `fill` 쪽도 같다(아래 「글 폭」).

### 글 폭

글 폭은 본문 칸이 정한다. 글 묶음이 따로 자르지 않는다.

- 글 묶음 부품(`ui-prose`, `ui-text--prose`, 쪽 머리 설명 `ui-page-header__desc`, 제목 설명 `ui-heading__desc`, 폼 설명 `ui-form-layout__desc`, 인용 본문, 그림 설명)은 최대 폭(`max-width`)이 없다. 놓인 칸 끝까지 간다.
- 한 줄을 짧게 둘 쪽은 칸을 좁힌다. 읽는 쪽(`read`)의 본문 칸은 `measure`(680)이고, 가운데 한 열(`data-width="narrow"`)과 폭 선의 `data-max="text"`도 칸 자체가 680이다. 칸이 좁으니 글·표·폼이 같은 오른쪽 끝에 선다. 블로그 글(`TopNav` + `data-width="read"`)과 가입 쪽(`narrow`)이 이렇다.
- 폭 선의 `data-span="text"`는 덩어리 하나만 글 폭에서 멈추는 예외다. 랜딩 첫 화면 제목 묶음처럼 쪽 안에 그 덩어리와 나란히 끝선을 견줄 형제가 없을 때만 쓴다(`docs/layout.md` 「폭 선」). 캡처 관문 「오른쪽 끝선 어긋남」은 `data-span="text"`를 단 요소를 뺀다.
- 고친 까닭(2026-12-08): 채우는 읽는 쪽(`fill`) 문서 사이트에서 본문 칸은 1440px 272~1120(848), 2560px 656~1856(1200)인데 문단·목록·쪽 머리 설명만 680에서 끊겨 오른쪽 168~520px이 비었다. 미리보기·표는 칸 끝까지 가서 한 쪽 안의 오른쪽 끝선이 들쭉날쭉했다. 같은 모양이 문서 샘플(docs) 네 쪽, 대시보드·목록 쪽의 제목 설명(`ui-heading__desc`, 1200 칸에서 520px 빔), 상점·업무·가계부·예약 쪽의 쪽 머리 설명, 커뮤니티 글 본문(789 칸에서 109px), 문서 사이트 원칙 쪽 목록(`app-rules`)과 기초 쪽 문서 표(남는 폭 열이 없는 표 680)에 있었다.
- 캡처 관문 「오른쪽 끝선 어긋남」(`tools/capture/README.md`)이 글 묶음이 자기 최대 폭 때문에 같은 부모의 형제 블록보다 64px 넘게 짧게 끊긴 것을 잡는다. 글이 실제로 짧은 것(줄이 상한에 닿지 않음)과 좌우 여백이 같은 가운데 한 열은 뺀다.
- `read` 안에서는 글자 역할 셋을 다시 선언한다(`tokens.css`). 쪽 머리 설명(`copy-lead`)이 본문(`copy-prose`) 크기가 되고, `regular`의 표 칸(`copy-cell`)은 `body` 14/22, 절 제목(`heading-section`)은 읽는 글 h2(`heading-prose-2`)가 된다.

### PageHeader

쪽 머리(`ui-page-header`)는 자리 넷이다. 1·3·4는 선택이다.

```html
<header class="ui-page-header">
  <nav class="ui-breadcrumb" aria-label="경로">…</nav>        <!-- 1. 경로, 또는 <p class="ui-page-header__label">분류</p> -->
  <div class="ui-page-header__row">                          <!-- 2. 제목 줄 -->
    <h1 class="ui-page-header__title">주문</h1>
    <span class="ui-badge">…</span>
    <div class="ui-page-header__actions">…단추…</div>
  </div>
  <p class="ui-page-header__desc">…</p>                      <!-- 3. 설명 -->
  <div class="ui-page-header__meta">…</div>                  <!-- 4. 메타 줄 또는 쪽 사이 탭 -->
</header>
```

| 자리 | 내용 | 간격 |
| --- | --- | --- |
| 1 | 경로(`Breadcrumb`) 또는 제목에 없는 정보를 담은 작은 라벨(`__label`, 날짜·분류). 둘 중 하나만 둔다 | 아래로 `gap-item` |
| 2 | 제목(`__title`, `heading-page`) + 배지, 오른쪽 끝에 동작 단추(`__actions`) | 제목 ↔ 배지 ↔ 동작 `gap-item`. 줄 높이는 제목 줄 높이다 |
| 3 | 설명(`__desc`, `copy-lead`, 색 `text-2`, 쪽 머리 폭을 다 씀) | 제목에서 `gap-tight` |
| 4 | 메타 줄(`__meta`, 글쓴이·날짜) 또는 쪽 사이 탭 | 위로 `gap-group` |

| | `compact` | `regular` | `spacious` |
| --- | --- | --- | --- |
| 쪽 위 여백(`page-pad-top`) | 24 | 32 | 48 |
| 제목 | 20/28 | 26/32 | 36/44 |
| 설명 | 14/22 | 14/22(`read` 안 16/26) | 17/28 |
| 제목 ↔ 설명 | 4 | 4 | 8 |
| 동작 단추 높이 | 32 | 40 | 40 |
| 동작 단추 자리 | 제목 줄 오른쪽 끝 | 제목 줄 오른쪽 끝 | 설명 아래 줄 |
| 쪽 머리 ↔ 첫 덩어리(`gap-section`) | 24 | 32 | 48 |

- 제목 줄의 동작 단추가 제목 줄보다 높으면(`regular` 40 > 32) 위아래로 음수 여백을 줘 줄 높이를 늘리지 않는다. 그래서 제목 ↔ 설명은 동작 단추가 있든 없든 위 표의 값이다.
- 동작을 설명 아래 줄에 두려면 `__actions`를 제목 줄 밖, 설명 뒤에 둔다(`spacious` 쪽 머리, 띠 제목 묶음). 위로 `gap-group` 떨어진다.
- 쪽 머리 폭이 520px보다 좁으면 제목 줄을 풀어 동작 단추만 설명 아래 줄로 보낸다. 제목과 배지는 한 줄에 남는다.
- 600px 미만에서 `compact`의 제목은 `regular`와 같은 24/32다(`heading-page`의 좁은 폭 값).
- 제목 태그는 쪽의 제목 단계에 맞춘다. 앱 틀 상단 막대에 이미 `h1`(`ui-app-shell__title`)이 있으면 쪽 머리 제목은 `h2`다. 글자 모양은 태그가 아니라 `__title`이 정한다.

### Band

- `ui-band`는 화면 폭 전체를 쓰는 가로 구역이다. 안쪽 위아래 여백은 `band-pad`(`compact` 48 · `regular` 64 · `spacious` 96, 768px 미만 32·48·64)다. 좌우는 쪽 틀과 같은 식이라 띠 안의 내용이 `content-max` 안에 놓인다.
- 띠 제목 묶음은 `ui-page-header`를 쓴다. 제목이 `heading-page`(`spacious` 36)라 띠 소개 문단(`copy-lead`, `spacious` 17)과 2배 넘게 차이 난다. 띠 제목 묶음 ↔ 띠 내용은 `gap-section`이다.
- **바탕이 같은 띠가 이어지면 둘째 띠의 위 여백을 접는다.** 내용 사이가 `band-pad` 한 번이다. 바탕이 바뀌는 띠(`ui-band--subtle`, 바탕 `bg-subtle`)에서만 위아래 여백을 모두 둔다.
- 바탕이 바뀌는 띠(`ui-band--subtle`)는 위아래 선(`border`)을 긋는다. 밝음에서 `bg`와 `bg-subtle`의 차이가 옅어서다. 이어진 회색 띠 사이에는 선을 한 번만 긋는다.
- `ui-band--plain-narrow`를 `ui-band--subtle`에 함께 달면 600px 미만에서 띠 바탕이 `bg`, 선이 `border-subtle`이 된다. 띠 안의 움푹한 판(`surface-sunken`)이 좁은 폭에서 화면 끝까지 붙는 띠에 단다. 달지 않으면 회색 띠 위에 회색 판이 두 겹으로 겹친다.
- 띠 제목은 왼쪽 정렬이 기본이다. 가운데 정렬은 히어로나 마지막 가입 띠 하나에만 쓴다.

### Page shell

- `ui-page-shell`은 `TopNav --full` 아래에 왼쪽 탐색(`__nav`, `side-width` 240)과 쪽 틀을 놓는다. 탐색은 상단 막대 아래에 붙어 따라오고(`top: bar`), 길면 탐색 안에서 스크롤한다.
- 탐색 바탕은 `AppShell` 사이드와 같은 `bg-side`다. 바탕은 탐색이 짧아도 화면 아래 끝까지 이어진다(틀 자체에 탐색 폭만큼 칠한다). 현재 위치는 `SidebarNav`의 흰 알약(`surface-raised` 면 + `shadow-sm` + 1px 고리, 아이콘 `key`) 그대로이고, 이 틀이 따로 덮지 않는다. hover는 `bg-side-hover`다.
- 틀 안 읽는 쪽의 붙는 목차(`ui-toc--sticky`)는 상단 막대 아래 `page-pad-top`에서 멈춘다.
- 탐색 항목의 안쪽 x(항목 왼쪽 + 안쪽 여백, 묶음 라벨과 같은 x)가 상단 막대 상표와 같은 x(`page-gutter`, `regular` 32)다. 아이콘이 없는 항목은 글자가 이 x에서 시작하고, 아이콘이나 트리 펼침 화살표(`TreeList`)가 있는 항목은 그 첫 아이콘이 이 x에 서고 글자는 그 뒤에서 시작한다. 1440px에서 쪽 제목은 x=272다(탐색 240 + 쪽 여백 32). 사이드바 여백은 12 그대로이고 항목 안쪽 여백(`--_item-pad`)이 쪽 여백 − 12(20)로 늘어, 지금 위치 알약은 탐색 칸 가장자리에서 12 들어간 자리에 선다.
- 탐색 칸(`__nav`)이 없는 틀은 빈 회색 칸을 남기지 않고 쪽 틀이 화면 폭을 다 받는다. 구역에 쪽이 하나뿐이라 탐색할 것이 없는 쪽(system의 테마·놀이터)이 이렇다. 쪽 틀의 좌우 여백 식 그대로라 1440px에서 본문이 120~1320, 좌우 여백이 같다.
- `ui-page-shell--fold-lg`는 탐색이 서랍으로 가는 폭을 1023px 이하로 넓힌다. 위 막대가 `TopNav --center`이면 그 막대가 메뉴 단추로 접히는 폭과 같아, 메뉴 단추 하나가 구역 링크와 탐색 나무를 함께 연다. 둘 다 화면 폭(`@media`)을 기준으로 해, 스크롤 막대가 폭을 차지하는 브라우저에서도 같은 폭에서 접힌다.
- 768px 미만에서는 탐색이 서랍으로 간다. 탐색 칸을 숨기고, 상단 막대 메뉴 단추(`ui-top-nav__toggle`, `data-ui-open="서랍 id"`)가 여는 왼쪽 서랍(`Drawer`, `ui-drawer--left`)에 같은 `ui-sidebar` 나무를 넣는다. `AppShell`의 좁은 폭 탐색과 같은 모양이다. 이 경계는 화면 폭(`@media`)이다.

### ActionBar와 쪽 끝

- 768px 미만에서 쪽 틀의 마지막 자식인 `ActionBar`는 쪽의 아래 여백(`page-pad-bottom`)과 좌우 여백(`page-gutter`)만큼 음수 여백을 쓴다. 줄이 화면 가장자리까지 닿고, 끝까지 내리면 바닥글 윗선에 붙는다. 390px 견본에서 막대 아래 끝과 바닥글 윗선이 같은 y다(`tools/capture/test-page-frame.mjs`).
- 앱 틀 본문 안의 쪽 틀은 아래 여백이 없다. 그 안의 마지막 `ActionBar`는 앱 틀 본문의 여백만큼 낸다(`ActionBar` README).

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://yjun1806.github.io/armatura/components/Page/preview.html?example=<이름>`을 연다.

### 앱 틀 안의 읽는 쪽

AppShell + ui-page[data-frame="read"][data-width="fill"]. 쪽 안쪽 폭이 896px 이상이면 목차가 본문 폭 오른쪽 끝에 붙고, 본문 칸이 남는 폭을 받는다(오른쪽만 비지 않게)

```html
<div class="ui-app-shell" data-ui="app-shell">
  <a class="ui-app-shell__skip" href="#pf-read-main">본문으로 건너뛰기</a>
  <div class="ui-app-shell__grid">
    <div class="ui-app-shell__side">
      <nav class="ui-sidebar" data-ui="sidebar" aria-label="문서 탐색">
        <p class="ui-sidebar__brand">Armatura</p>
        <div class="ui-sidebar__group">
          <p class="ui-sidebar__group-title">기초</p>
          <ul class="ui-sidebar__list">
            <li><a class="ui-sidebar__item" href="#"><span class="ui-sidebar__label">색</span></a></li>
            <li><a class="ui-sidebar__item" href="#"><span class="ui-sidebar__label">글자</span></a></li>
            <li><a class="ui-sidebar__item" href="#" aria-current="page"><span class="ui-sidebar__label">간격과 밀도</span></a></li>
            <li><a class="ui-sidebar__item" href="#"><span class="ui-sidebar__label">레이아웃</span></a></li>
          </ul>
        </div>
      </nav>
    </div>
    <header class="ui-app-shell__top">
      <button type="button" class="ui-btn ui-btn--ghost ui-btn--icon ui-app-shell__menu" data-ui-open="pf-read-nav" aria-label="메뉴 열기" aria-haspopup="dialog"><i class="ui-icon" data-icon="list"></i></button>
      <div class="ui-app-shell__spacer"></div>
      <div class="ui-app-shell__actions"><a class="ui-btn ui-btn--text" href="#">변경 기록</a></div>
    </header>
    <main class="ui-app-shell__main" id="pf-read-main" tabindex="-1">
      <div class="ui-page" data-frame="read" data-width="fill">
        <header class="ui-page-header">
          <nav class="ui-breadcrumb" aria-label="경로">
            <ol class="ui-breadcrumb__list">
              <li class="ui-breadcrumb__item"><a class="ui-breadcrumb__link" href="#">기초</a><span class="ui-breadcrumb__sep" aria-hidden="true"><i class="ui-icon" data-icon="caret-right"></i></span></li>
              <li class="ui-breadcrumb__item"><span class="ui-breadcrumb__current" aria-current="page">간격과 밀도</span></li>
            </ol>
          </nav>
          <div class="ui-page-header__row">
            <h1 class="ui-page-header__title">간격과 밀도</h1>
          </div>
          <p class="ui-page-header__desc">간격은 숫자가 아니라 요소가 어느 그릇 안에 있느냐로 고른다. 사이트 최상위 요소에 data-density 하나를 달면 간격·여백·글자·조작 높이가 함께 바뀐다.</p>
        </header>
        <div class="ui-page__body">
          <section class="ui-section" aria-labelledby="pf-s1">
            <div class="ui-section__header">
              <h2 class="ui-section__title" id="pf-s1">그릇이 간격을 정한다</h2>
            </div>
            <div class="ui-prose">
              <p>역할은 요소가 어느 그릇 안에 있느냐로 정해진다. 줄 안은 <code>gap-item</code>, 상자 안은 <code>gap-group</code>, 절 안은 <code>gap-block</code>, 쪽 안은 <code>gap-section</code>이다.</p>
              <p>절 안 덩어리 사이와 쪽 안 덩어리 사이는 모든 밀도와 모든 폭에서 1:2다. 두 값이 비슷하면 모든 것이 고르게 떠서 답답해 보인다.</p>
            </div>
          </section>
          <section class="ui-section" aria-labelledby="pf-s2">
            <div class="ui-section__header">
              <h2 class="ui-section__title" id="pf-s2">밀도 셋</h2>
            </div>
            <div class="ui-table-wrap">
              <table class="ui-table">
                <caption class="ui-sr-only">밀도별 값</caption>
                <thead>
                  <tr>
                    <th scope="col">값</th>
                    <th scope="col" class="ui-table__num">compact</th>
                    <th scope="col" class="ui-table__num">regular</th>
                    <th scope="col" class="ui-table__num">spacious</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="ui-table__primary">절 안 / 쪽 안 간격</td>
                    <td class="ui-table__num">12 / 24</td>
                    <td class="ui-table__num">16 / 32</td>
                    <td class="ui-table__num">24 / 48</td>
                  </tr>
                  <tr>
                    <td class="ui-table__primary">표 행 높이</td>
                    <td class="ui-table__num">33</td>
                    <td class="ui-table__num">45</td>
                    <td class="ui-table__num">55</td>
                  </tr>
                  <tr>
                    <td class="ui-table__primary">본문 ↔ 옆 칸</td>
                    <td class="ui-table__num">32</td>
                    <td class="ui-table__num">48</td>
                    <td class="ui-table__num">64</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
          <section class="ui-section" aria-labelledby="pf-s3">
            <div class="ui-section__header">
              <h2 class="ui-section__title" id="pf-s3">읽는 쪽 틀</h2>
            </div>
            <div class="ui-prose">
              <p>본문과 옆 칸을 한 묶음으로 만들어 시작선에 붙인다. 본문은 680px에서 멈추고, 옆 칸은 본문 오른쪽 끝에서 <code>gap-aside</code>만큼 떨어진다.</p>
              <p>쪽 안쪽 폭이 896px보다 좁으면 옆 칸이 본문 위의 접힌 목차가 된다.</p>
            </div>
          </section>
        </div>
        <aside class="ui-page__aside">
          <nav class="ui-toc ui-toc--sticky" data-ui="toc" aria-label="이 쪽 목차">
            <p class="ui-toc__title">이 쪽 목차</p>
            <ol class="ui-toc__list">
              <li><a class="ui-toc__link" href="#pf-s1">그릇이 간격을 정한다</a></li>
              <li><a class="ui-toc__link" href="#pf-s2">밀도 셋</a></li>
              <li><a class="ui-toc__link" href="#pf-s3">읽는 쪽 틀</a></li>
            </ol>
          </nav>
        </aside>
      </div>
    </main>
  </div>
  <dialog class="ui-overlay ui-overlay--drawer ui-app-shell__drawer" id="pf-read-nav" data-ui="drawer" aria-label="문서 탐색">
    <section class="ui-drawer ui-drawer--left">
      <div class="ui-drawer__head">
        <h2 class="ui-drawer__title">Armatura</h2>
        <button type="button" class="ui-drawer__close" data-ui-close aria-label="메뉴 닫기"><i class="ui-icon" data-icon="x"></i></button>
      </div>
      <div class="ui-drawer__body">
        <nav class="ui-sidebar" data-ui="sidebar" aria-label="문서 탐색">
          <div class="ui-sidebar__group">
            <p class="ui-sidebar__group-title">기초</p>
            <ul class="ui-sidebar__list">
              <li><a class="ui-sidebar__item" href="#"><span class="ui-sidebar__label">색</span></a></li>
              <li><a class="ui-sidebar__item" href="#"><span class="ui-sidebar__label">글자</span></a></li>
              <li><a class="ui-sidebar__item" href="#" aria-current="page"><span class="ui-sidebar__label">간격과 밀도</span></a></li>
              <li><a class="ui-sidebar__item" href="#"><span class="ui-sidebar__label">레이아웃</span></a></li>
            </ul>
          </div>
        </nav>
      </div>
    </section>
  </dialog>
</div>
```

### 상단 막대 사이트의 한 열 쪽

TopNav + ui-page(data-frame 없음 = content). 상표와 쪽 제목이 같은 세로선에서 시작한다

```html
<header class="ui-top-nav" data-ui="top-nav">
  <div class="ui-top-nav__inner">
    <button type="button" class="ui-btn ui-btn--ghost ui-btn--icon ui-top-nav__toggle" data-ui-open="pf-content-menu" aria-label="메뉴 열기" aria-haspopup="dialog" aria-expanded="false"><i class="ui-icon" data-icon="list"></i></button>
    <a class="ui-top-nav__brand" href="#">Armatura</a>
    <nav class="ui-top-nav__links" aria-label="주요 메뉴">
      <a class="ui-top-nav__link" href="#">시작하기</a>
      <a class="ui-top-nav__link" href="#" aria-current="page">컴포넌트</a>
      <a class="ui-top-nav__link" href="#">변경 기록</a>
    </nav>
  </div>
</header>
<main class="ui-page">
  <header class="ui-page-header">
    <div class="ui-page-header__row">
      <h1 class="ui-page-header__title">배치 부품</h1>
      <span class="ui-badge">4</span>
      <div class="ui-page-header__actions">
        <a class="ui-btn ui-btn--text" href="#">README 열기</a>
        <button type="button" class="ui-btn ui-btn--secondary">묶음 내려받기</button>
      </div>
    </div>
    <p class="ui-page-header__desc">화면을 조립하는 틀이다. 간격은 부모의 gap 으로 주고, 요소마다 margin 을 주지 않는다.</p>
  </header>
  <div class="ui-grid ui-grid--auto" style="--_min: 240px">
    <article class="ui-card">
      <h2 class="ui-card__title">Stack</h2>
      <div class="ui-card__body">자식을 세로로 쌓고 간격을 부모의 gap 으로 준다.</div>
    </article>
    <article class="ui-card">
      <h2 class="ui-card__title">Cluster</h2>
      <div class="ui-card__body">자식을 가로로 놓다가 폭이 모자라면 다음 줄로 내린다.</div>
    </article>
    <article class="ui-card">
      <h2 class="ui-card__title">Grid</h2>
      <div class="ui-card__body">열 격자다. 열 사이는 절 안 간격이다.</div>
    </article>
    <article class="ui-card">
      <h2 class="ui-card__title">Page</h2>
      <div class="ui-card__body">쪽의 여백과 큰 덩어리 사이 간격을 준다.</div>
    </article>
  </div>
</main>
<dialog class="ui-mobile-menu" id="pf-content-menu" data-ui="mobile-menu" aria-label="메뉴">
  <div class="ui-mobile-menu__panel">
    <div class="ui-mobile-menu__head">
      <p class="ui-mobile-menu__title">Armatura</p>
      <button type="button" class="ui-btn ui-btn--ghost ui-btn--icon" data-ui-close aria-label="메뉴 닫기"><i class="ui-icon" data-icon="x"></i></button>
    </div>
    <nav class="ui-mobile-menu__body" aria-label="전체 메뉴">
      <ul class="ui-mobile-menu__list">
        <li><a class="ui-mobile-menu__link" href="#">시작하기<i class="ui-icon" data-icon="caret-right"></i></a></li>
        <li><a class="ui-mobile-menu__link" href="#" aria-current="page">컴포넌트<i class="ui-icon" data-icon="caret-right"></i></a></li>
        <li><a class="ui-mobile-menu__link" href="#">변경 기록<i class="ui-icon" data-icon="caret-right"></i></a></li>
      </ul>
    </nav>
  </div>
</dialog>
```

### 왼쪽 탐색이 있는 문서 사이트

TopNav --full + ui-page-shell + 읽는 쪽. 탐색 항목 글자가 상표와 같은 x에서 시작한다

```html
<header class="ui-top-nav ui-top-nav--full" data-ui="top-nav">
  <div class="ui-top-nav__inner">
    <button type="button" class="ui-btn ui-btn--ghost ui-btn--icon ui-top-nav__toggle" data-ui-open="pf-shell-menu" aria-label="메뉴 열기" aria-haspopup="dialog" aria-expanded="false"><i class="ui-icon" data-icon="list"></i></button>
    <a class="ui-top-nav__brand" href="#">Armatura</a>
    <nav class="ui-top-nav__links" aria-label="주요 메뉴">
      <a class="ui-top-nav__link" href="#" aria-current="page">문서</a>
      <a class="ui-top-nav__link" href="#">변경 기록</a>
    </nav>
  </div>
</header>
<div class="ui-page-shell">
  <nav class="ui-page-shell__nav" aria-label="문서 탐색">
    <div class="ui-sidebar" data-ui="sidebar">
      <div class="ui-sidebar__group">
        <p class="ui-sidebar__group-title">시작</p>
        <ul class="ui-sidebar__list">
          <li><a class="ui-sidebar__item" href="#"><span class="ui-sidebar__label">시작하기</span></a></li>
          <li><a class="ui-sidebar__item" href="#" aria-current="page"><span class="ui-sidebar__label">쪽 틀 고르기</span></a></li>
          <li><a class="ui-sidebar__item" href="#"><span class="ui-sidebar__label">밀도 고르기</span></a></li>
        </ul>
      </div>
    </div>
  </nav>
  <main class="ui-page" data-frame="read">
    <header class="ui-page-header">
      <p class="ui-page-header__label">시작</p>
      <div class="ui-page-header__row">
        <h1 class="ui-page-header__title">쪽 틀 고르기</h1>
      </div>
      <p class="ui-page-header__desc">겉 틀은 AppShell · TopNav · ui-page-shell 중 무엇을 쓰느냐로 정하고, 본문 배치는 data-frame 으로 고른다.</p>
    </header>
    <div class="ui-page__body">
      <section class="ui-section" aria-labelledby="pf-t1">
        <div class="ui-section__header">
          <h2 class="ui-section__title" id="pf-t1">본문 배치 셋</h2>
        </div>
        <div class="ui-prose">
          <p><code>content</code>는 한 열이고 표·격자가 쪽 끝선까지 간다. <code>read</code>는 글 본문 680px와 옆 칸 240px다. <code>bands</code>는 화면 폭 띠를 쌓는다.</p>
        </div>
      </section>
    </div>
  </main>
</div>
<dialog class="ui-overlay ui-overlay--drawer" id="pf-shell-menu" data-ui="drawer" aria-label="문서 탐색">
  <section class="ui-drawer ui-drawer--left">
    <div class="ui-drawer__head">
      <h2 class="ui-drawer__title">Armatura</h2>
      <button type="button" class="ui-drawer__close" data-ui-close aria-label="메뉴 닫기"><i class="ui-icon" data-icon="x"></i></button>
    </div>
    <div class="ui-drawer__body">
      <nav class="ui-sidebar" data-ui="sidebar" aria-label="문서 탐색">
        <div class="ui-sidebar__group">
          <p class="ui-sidebar__group-title">시작</p>
          <ul class="ui-sidebar__list">
            <li><a class="ui-sidebar__item" href="#"><span class="ui-sidebar__label">시작하기</span></a></li>
            <li><a class="ui-sidebar__item" href="#" aria-current="page"><span class="ui-sidebar__label">쪽 틀 고르기</span></a></li>
            <li><a class="ui-sidebar__item" href="#"><span class="ui-sidebar__label">밀도 고르기</span></a></li>
          </ul>
        </div>
      </nav>
    </div>
  </section>
</dialog>
```

### 본문 뒤로 가는 옆 칸

ui-page[data-frame="read"] + ui-page__aside--end. 넓을 때는 본문 오른쪽, 896px 보다 좁으면 목차와 달리 본문 뒤로 간다

```html
<header class="ui-top-nav" data-ui="top-nav">
  <div class="ui-top-nav__inner"><a class="ui-top-nav__brand" href="#">Armatura</a></div>
</header>
<main class="ui-page" data-frame="read">
  <header class="ui-page-header">
    <p class="ui-page-header__label">Layout</p>
    <div class="ui-page-header__row">
      <h1 class="ui-page-header__title">Page</h1>
    </div>
    <p class="ui-page-header__desc">쪽의 위·아래·좌우 여백과 큰 덩어리 사이 간격을 주는 쪽 틀이다.</p>
  </header>
  <div class="ui-page__body">
    <section class="ui-section" aria-labelledby="pf-e1">
      <div class="ui-section__header">
        <h2 class="ui-section__title" id="pf-e1">옆 칸의 자리</h2>
      </div>
      <div class="ui-prose">
        <p>목차 옆 칸은 좁은 폭에서 본문 위로 와 접힌 한 줄이 된다. 읽기 전에 훑을 것이라서다.</p>
        <p>글쓴이 소개·태그·관련 글처럼 다 읽은 뒤 이어 갈 곳은 <code>ui-page__aside--end</code>를 달아 본문 뒤로 보낸다. 본문 앞에 두면 글이 화면 아래로 밀린다.</p>
      </div>
    </section>
  </div>
  <aside class="ui-page__aside ui-page__aside--end" aria-labelledby="pf-e2">
    <section class="ui-section">
      <div class="ui-section__header">
        <h2 class="ui-section__title" id="pf-e2">같은 폴더의 부품</h2>
      </div>
      <div class="ui-stack ui-stack--tight ui-stack--start">
        <a class="ui-link" href="#">ui-page-header</a>
        <a class="ui-link" href="#">ui-band</a>
        <a class="ui-link" href="#">ui-page-shell</a>
      </div>
    </section>
  </aside>
</main>
```

### 띠 쪽

ui-page[data-frame="bands"] + ui-band. 바탕이 같은 띠가 이어지면 둘째 띠의 위 여백을 접는다

```html
<main class="ui-page" data-frame="bands">
  <section class="ui-band" aria-labelledby="pf-b1">
    <header class="ui-page-header">
      <div class="ui-page-header__row">
        <h2 class="ui-page-header__title" id="pf-b1">사이트 성격에 맞춘 밀도</h2>
      </div>
      <p class="ui-page-header__desc">행을 훑고 고치는 업무 화면은 compact, 문서와 소비자 앱은 regular, 읽는 글과 랜딩은 spacious 다.</p>
      <div class="ui-page-header__actions"><a class="ui-btn ui-btn--primary" href="#">밀도 고르기</a></div>
    </header>
  </section>
  <section class="ui-band" aria-labelledby="pf-b2">
    <header class="ui-page-header">
      <div class="ui-page-header__row">
        <h2 class="ui-page-header__title" id="pf-b2">본문 폭은 밀도와 무관하다</h2>
      </div>
      <p class="ui-page-header__desc">본문 폭(content-max 1200)과 읽는 폭(measure 680)은 세 밀도에서 같다.</p>
    </header>
  </section>
  <section class="ui-band ui-band--subtle" aria-labelledby="pf-b3">
    <header class="ui-page-header">
      <div class="ui-page-header__row">
        <h2 class="ui-page-header__title" id="pf-b3">44px 규칙은 밀도보다 먼저다</h2>
      </div>
      <p class="ui-page-header__desc">손가락 화면과 600px 미만에서는 글자 조작 요소와 행이 44px 이상이 된다.</p>
    </header>
  </section>
</main>
```

### 쪽 머리 자리 넷과 밀도

경로 · 제목 줄(배지 · 동작) · 설명 · 메타 줄. 520px 미만에서 동작이 설명 아래로 내려간다

```html
<div class="ui-page" data-density="compact">
  <header class="ui-page-header">
    <nav class="ui-breadcrumb" aria-label="경로 (compact)">
      <ol class="ui-breadcrumb__list">
        <li class="ui-breadcrumb__item"><a class="ui-breadcrumb__link" href="#">주문</a><span class="ui-breadcrumb__sep" aria-hidden="true"><i class="ui-icon" data-icon="caret-right"></i></span></li>
        <li class="ui-breadcrumb__item"><span class="ui-breadcrumb__current" aria-current="page">목록</span></li>
      </ol>
    </nav>
    <div class="ui-page-header__row">
      <h2 class="ui-page-header__title">compact — 쪽 제목 20</h2>
      <span class="ui-badge ui-badge--info">미리보기</span>
      <div class="ui-page-header__actions">
        <button type="button" class="ui-btn ui-btn--secondary">내보내기</button>
        <button type="button" class="ui-btn ui-btn--primary"><i class="ui-icon" data-icon="plus"></i>새로 만들기</button>
      </div>
    </div>
    <p class="ui-page-header__desc">쪽 위 여백 24, 동작 단추 32, 쪽 머리 아래 24.</p>
  </header>
</div>
<div class="ui-page">
  <header class="ui-page-header">
    <p class="ui-page-header__label">기초</p>
    <div class="ui-page-header__row">
      <h2 class="ui-page-header__title">regular — 쪽 제목 26</h2>
      <div class="ui-page-header__actions">
        <button type="button" class="ui-btn ui-btn--secondary">내보내기</button>
        <button type="button" class="ui-btn ui-btn--primary"><i class="ui-icon" data-icon="plus"></i>새로 만들기</button>
      </div>
    </div>
    <p class="ui-page-header__desc">쪽 위 여백 32, 동작 단추 40, 쪽 머리 아래 32.</p>
  </header>
</div>
<div class="ui-page" data-density="spacious">
  <header class="ui-page-header">
    <p class="ui-page-header__label">글</p>
    <div class="ui-page-header__row">
      <h2 class="ui-page-header__title">spacious — 쪽 제목 36</h2>
    </div>
    <p class="ui-page-header__desc">쪽 위 여백 48, 설명 17/28. 동작은 설명 아래 줄에 둔다.</p>
    <div class="ui-page-header__actions">
      <button type="button" class="ui-btn ui-btn--primary">구독하기</button>
    </div>
    <div class="ui-page-header__meta"><span>디자인 시스템 문서</span><span aria-hidden="true">·</span><time datetime="2026-12-07">2026년 12월 7일</time></div>
  </header>
</div>
```

### 쪽 끝의 동작 줄

ui-page 의 마지막 ActionBar. 768px 미만에서 스크롤 상자 아래에 붙고, 끝까지 내리면 바닥글 윗선에 닿는다

```html
<main class="ui-page">
  <header class="ui-page-header">
    <div class="ui-page-header__row">
      <h2 class="ui-page-header__title">새 프로젝트</h2>
    </div>
    <p class="ui-page-header__desc">이름만 정하면 만들 수 있다.</p>
  </header>
  <div class="ui-field ui-field--medium">
    <label class="ui-field__label" for="pf-ab-name">프로젝트 이름</label>
    <input class="ui-input" id="pf-ab-name" autocomplete="off">
  </div>
  <div class="ui-field ui-field--short">
    <label class="ui-field__label" for="pf-ab-year">연도</label>
    <input class="ui-input" id="pf-ab-year" inputmode="numeric" value="2026">
  </div>
  <div class="ui-action-bar">
    <button type="button" class="ui-btn ui-btn--secondary">임시 저장</button>
    <button type="button" class="ui-btn ui-btn--primary">만들기</button>
  </div>
</main>
<footer class="ui-band ui-band--subtle" id="pf-ab-foot">
  <p class="ui-text ui-text--sm ui-text--muted">바닥글</p>
</footer>
```

## 소비자가 주는 것

- 쪽 머리의 제목·설명·동작, 본문 덩어리, 읽는 쪽의 옆 칸 내용(목차·요약).
- 쪽 제목 단계(`h1`·`h2`). 앱 틀 상단 막대에 `h1`이 있으면 쪽 머리는 `h2`다.
- 사이트 밀도(`<html data-density>`)와 폭 속성(`data-width`).

## 해야 할 것

- 절 제목과 그 아래 표·미리보기를 한 `Section` 안에 둔다. 절 제목 아래 간격(`gap-block`)이 절 위 간격(`gap-section`)보다 작아야 제목이 아래 내용에 붙어 읽힌다.
- 한 쪽에 `ui-page` 하나만 둔다. 쪽 틀 안에 쪽 틀을 겹치지 않는다.
- 열이 7개 이상인 업무 목록 쪽은 `data-width="full"`을 단다.

```html
<section class="ui-section" aria-label="최근 주문" style="inline-size: min(100%, 280px)">
  <div class="ui-section__header"><div class="ui-section__heading"><div class="ui-section__titleline"><h2 class="ui-section__title">최근 주문</h2></div></div></div>
  <div class="ui-table-wrap"><table class="ui-table"><tbody><tr><td>#1042</td><td class="ui-table__num">12,900원</td></tr></tbody></table></div>
</section>
```

## 하지 말 것

- 쪽 머리 1번 자리에 경로와 분류 라벨을 함께 두지 않는다. 둘 중 하나만 둔다.
- 제품 CSS로 쪽 틀의 여백이나 `--page-gutter`·`--page-pad-*`를 다시 선언하지 않는다. 여백을 바꿔야 하면 사이트 밀도를 고른다(`scripts/check_spacing.py`가 샘플에서 실패로 잡는다).
- `read` 묶음을 가운데에 놓지 않는다. 목록 쪽에서 글 쪽으로 넘어갈 때 쪽 제목의 시작선이 옮겨 간다.
- 옆 칸으로 튀어나오는 넓은 덩어리를 두지 않는다. 넓은 표는 자기 상자 안에서 가로로 스크롤한다(`ui-table-wrap`).

```html
<div class="ui-stack ui-stack--4">
  <nav class="ui-breadcrumb" aria-label="경로"><ol class="ui-breadcrumb__list"><li class="ui-breadcrumb__item"><a class="ui-breadcrumb__link" href="#">설정</a></li></ol></nav>
  <span class="ui-badge">관리</span>
  <h1 class="ui-heading ui-heading--1" style="margin: 0">알림</h1>
</div>
```

## 좁은 폭

- 768px 미만에서 쪽 좌우 여백은 세 밀도 모두 16, 위·아래는 `page-pad-top-narrow`·`page-pad-bottom-narrow`다. 앱 틀 안에서는 앱 틀 폭(767px 이하)으로 바꿔 끼운다.
- 600px 미만에서 쪽 안의 표 감싸개·카드 목록·한 면 요약 묶음은 쪽 여백만큼 밖으로 나가 화면 끝까지 붙는다. 행 글자가 쪽 제목과 같은 x=16에서 시작한다.
- `read` 쪽은 쪽 안쪽 폭 896px 미만(`fill`은 968px 미만)에서 한 열이 된다(위 「읽는 쪽」).

## 접근성

이 부품 CSS가 읽는 색 토큰끼리의 쌍 6개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-2` / `bg-side`(밝음 9.84:1 · 어두움 11.31:1, 기준 4.5:1)이다.

## 움직임

없다.

## 한쪽 빈 상자

상자(카드·패널·쪽 본문) 안에서 덩어리가 놓인 칸보다 좁아 한쪽에 붙으면 반대쪽만 빈다. 이렇게 두지 않는다. 그 자리에 맞게 셋 가운데 하나로 고친다.

- **채우기**: 최대 폭을 풀어 덩어리가 칸을 채운다. 그림·견본·폼·표처럼 늘어나도 읽히는 것.
- **가운데**: `margin-inline: auto`로 좌우 빈 폭을 같게 한다. 달력·휴대폰 틀처럼 늘리면 모양이 깨지는 것.
- **상자 폭 맞추기**: 상자를 덩어리 폭으로 줄인다(`inline-size: fit-content`).

`tools/capture/audit.mjs` `auditPage`의 「한쪽 빈 상자」와 「감긴 마지막 줄」 판정(경고)이 이것을 잰다. `node tools/capture/check-balance.mjs`가 샘플 사이트 모든 쪽과 부품 미리보기(`Template*` 포함)를 1440·1200·700·390px에서 돌리고, 한 건이라도 있으면 실패한다.

- **재는 법**: 어떤 CSS로 좁아졌는지(`max-width`의 px·%·`calc`, `width`, `fit-content`, 그림의 제 폭, 그리드 열 폭)는 따지지 않고 결과 좌표로 본다. 칸은 블록 흐름이면 부모 안쪽 폭, 세로 flex면 부모 안쪽 폭, 그리드면 그 덩어리의 그리드 칸이다. 옆에 다른 칸이 있어도 그 덩어리의 칸 안에서 잰다. 칸 안쪽 폭을 W, 왼쪽 빈 폭을 L, 오른쪽 빈 폭을 R이라 하면 |L − R| ≥ max(24px, W × 8%)일 때 걸린다.
- **줄 묶음 자신**: 그리드의 칸 덩어리들이 차지한 폭이 그리드 안쪽보다 좁아도 걸린다(열 합이 그릇보다 좁거나, 옆 칸이 비었다). 같은 폭 열을 되풀이한 카드 격자의 빈 뒤 칸은 덜 찬 줄이라 여기서 보지 않는다. 앞으로 모으는 가로 flex 줄에 상자 덩어리만 들었는데 줄 폭을 다 쓰지 않아도 걸린다.
- **늘리지 않는 정렬**: `align-items`·`justify-items`가 `start`처럼 내용 폭으로 줄이는 정렬 안에서는 테두리 상자·그림·폭을 못 박은 덩어리만 본다. 글만 든 상자(말풍선)는 글이다.
- **빼는 것**: 읽는 폭(measure 절반 이상)에서 멈춘 글 요소(`p`·제목·`li`·`ui-prose`·`ui-text`·설명 같은 글 선택자에 맞는 것)와 글만 든 그리드 칸, 읽는 쪽(`read`)·`ui-prose` 안에서 `measure`에서 멈춘 글 목록·표, 말줄임 글, 표 칸 안, 폼 조작 칸(`ui-field`·입력 칸·단추·폼 안 달력 — 시작선에 붙는 것이 폼 규칙이다), 폭 120px 미만이나 높이 32px 미만인 작은 요소, 줄 안 요소, 띄운 요소, 가로 flex 줄의 칸 하나하나(줄 정렬은 다른 판정이 본다), 들여쓰기(자동이 아닌 `margin`만큼 좁아진 것), 600px 미만에서 시작선에 붙은 덩어리(「390px 수렴」 — 좁은 화면은 시작선 16이 규칙이다). 폼(`FormLayout`)·쪽 본문 덩어리는 글이 아니라 `measure`에서 멈추면 걸린다. 폭을 일부러 보여 주는 견본은 `data-audit-skip="한쪽 빈 상자: <이유>"`로 뺀다.
- **감긴 마지막 줄**: 테두리 상자 하나로 묶인 칸 줄(한 면 지표 묶음 같은 것)이 감겨 마지막 줄이 첫 줄보다 덜 차면 걸린다(3 + 1). 칸 넷 지표 묶음(`ui-stat-group`)은 4열이 들어가지 않으면 2 + 2로 감긴다.

2026-12-07에 고친 곳이다. 판정을 처음 돌렸을 때 폭별로 168건이 걸렸고, 못 박은 폭과 짧은 글 상자까지 넓힌 뒤 52건이 더 걸렸다. 표 칸의 말줄임 글 28건은 글이라 판정에서 뺐다. 결과 좌표로 재는 판정으로 바꾼 뒤 그리드 열·% 최대 폭·폼·가로 줄·감긴 줄에서 더 걸렸다. 모두 아래처럼 고쳐 0건이 됐다.

| 자리 | 걸린 모습 | 고친 법 |
|---|---|---|
| `Calendar`(예약 「날짜와 시간 고르기」 카드, 업무 「일정」 쪽 카드) | 400px에서 멈춰 왼쪽에 붙고 오른쪽만 39~234px 빔 | 가운데: 부품 기본을 `margin-inline: auto`로. 폼 칸·`FormLayout` 안에서는 라벨 시작선에 붙는다 |
| 쪽 틀 안 한 열 `FormLayout`(가게 설정·팀 초대·글쓰기·주소 입력·댓글 폼, `TemplateForm`) | `measure`(680)에서 멈춰 쪽·칸 오른쪽만 109~520px 빔 | 채우기: 쪽 틀의 폼 `measure` 제한을 없앴다(위 「폼 폭」) |
| 옆 칸 없는 읽는 쪽(가입 네 쪽, 글쓰기 쪽) | 본문 묶음이 680에서 멈춰 빈 옆 칸 자리 304~520px이 빔 | 채우기: 옆 칸이 없으면 본문 칸이 쪽 폭을 받는다(위 「읽는 쪽」) |
| 문서 샘플(docs) 네 쪽, `Page`·`TemplateDocs` 미리보기의 앱 틀 읽는 쪽 | 읽는 묶음(968)이 쪽 안쪽(1136)보다 좁아 오른쪽 168px 빔 | 채우기: `data-width="fill"` |
| 커뮤니티 글 머리, 상점 주문 완료 덩어리, `TemplateSettings` 패널 | 제품 CSS가 `measure`에서 멈춰 칸 오른쪽만 109~422px 빔 | 채우기: 제품 CSS의 최대 폭을 지움 |
| 한 면 지표 묶음(상점·가계부 첫 쪽 700px) | 칸 넷이 3 + 1로 감겨 테두리 안 오른쪽 445px 빔 | 2 + 2로 감김(`ui-stat-group` 칸 넷 규칙) |
| 부품 미리보기 47개와 `Link`의 맨 바깥 견본 묶음(`pv-stack`·`pv-col`·`pv-page`·`pv-box`) | 넓은 화면에서 왼쪽에 붙고 오른쪽만 빔 | 가운데 |
| `Calendar`·`Timer` 미리보기의 견본 줄, `Calendar` 두 달 견본 | 줄·카드가 왼쪽에 모여 오른쪽 3분의 1~558px 빔 | 가운데(줄과 묶음) |
| `Table` 미리보기 밀도 견본의 좁은 표, `ActionBar`·`Button`·`Stepper`·`TableOfContents`·`Text` 미리보기의 좁은 폭 견본 | 이름표와 함께 왼쪽에 붙음 | 가운데(이름표와 견본을 한 묶음으로) |
| `ActionBar`·`DataTable`·`FilterBar`·`List`·`MobileNav`·`RowList`·`Table` 미리보기의 390px 휴대폰 틀, `OverflowList`·`SegmentedControl`의 300px 넘침 견본, `Stepper` 세로 견본 | 못 박은 폭이라 왼쪽에 붙음 | 600px 이상에서 가운데(이름표와 틀을 틀 폭으로 묶어). 600px 미만은 시작선 16 |
| `Text` 미리보기 「숫자 정렬」 카드 | 160px 숫자 칸이 카드 왼쪽에 붙음 | 상자 폭 맞추기 |
| 문서 사이트 「레이아웃」 쪽 여백 그림(`app-gutter__screen`) | 320px에서 멈춰 칸 오른쪽만 빔 | 채우기 |
| `Cover`(960px 고정 표지 그림), `Stack` 정렬 견본의 120px 칸 | 폭 자체가 보여 줄 대상 | `data-audit-skip`에 이유 |

## 관련

- 관련 부품(README 글에 나온 차례): [TopNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TopNav.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [DateRangeInput](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/DateRangeInput.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [EmptyState](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/EmptyState.md), [Example](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Example.md), [TableOfContents](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TableOfContents.md), [Breadcrumb](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Breadcrumb.md), [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [TreeList](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TreeList.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [ActionBar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ActionBar.md), [Calendar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Calendar.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Timer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Timer.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Stepper](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stepper.md), [Text](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Text.md), [DataTable](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/DataTable.md), [FilterBar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FilterBar.md), [List](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/List.md), [MobileNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/MobileNav.md), [RowList](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/RowList.md), [OverflowList](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/OverflowList.md), [SegmentedControl](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SegmentedControl.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md)
- 기초 규칙(이 부품이 읽는 토큰의 쪽): [간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md), [글자](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/type.md), [색](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/color.md), [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md), [접근성](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/accessibility.md)
- 원칙: [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md) · 문구: [문구](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/content.md) · 패턴: [패턴](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/patterns.md)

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
8. 「하지 말 것」 목록을 한 줄씩 결과와 대조한다.

브라우저나 웹을 쓸 수 없어 위 번호 가운데 돌리지 못한 것이 있으면, 그 대신 글로 대조한다. 쓴 `ui-` 클래스가 모두 이 문서나 관련 짝 문서에 나오는지, `style`과 `<style>`의 색·간격이 모두 `var(--…)`인지, 글자 없는 단추에 `aria-label`이 있는지 본다. 돌리지 못한 확인은 결과 보고에 적는다.
