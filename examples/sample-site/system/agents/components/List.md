# List

Cherrie 컴포넌트(분류: 데이터). 제목·설명·앞 표시·뒤 동작을 한 행으로 묶는 목록이다. 알림이나 검색 결과처럼 같은 형태의 항목을 훑을 때 쓴다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/component.html?name=List>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/components/List/README.md>, <https://cherrie-labs.github.io/cherrie-ui/components/List/preview.html>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx @cherrie-labs/ui add List
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx @cherrie-labs/ui docs <부품>`으로도 읽는다.

React 앱은 `npm i @cherrie-labs/ui` 뒤 진입 파일에서 `import "@cherrie-labs/ui/css";`로 CSS를 한 번 불러오고 `@cherrie-labs/ui/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 9개(토큰 포함)와 스크립트 6개 · 아이콘 4개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 9.9KB · JS 약 28.1KB다(전체 압축판은 CSS 42.4KB · JS 168.7KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/cherrie-labs/cherrie-ui/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/tokens.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/00-base.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/avatar.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/button.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/empty.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/icon.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/list.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/00-core.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/bell.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/caret-right.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/chat-circle.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/check.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-runtime.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-listbox.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-list.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-start.min.js"></script>
```

이 묶음에 든 아이콘: `bell`, `caret-right`, `chat-circle`, `check`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx @cherrie-labs/ui add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Cherrie: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

부품을 여럿 쓰면 부품마다 줄을 따로 넣지 않고 한 묶음으로 합친다. 각 부품 짝 문서의 묶음 주소에서 쉼표로 가른 `gh/…` 항목을 모아 같은 항목은 한 번만 두고, CSS 는 `tokens.min.css`를 맨 앞에 두고 나머지 `css/…`를 파일 이름 차례로, JS 는 `js/00-core.min.js`, `icons/…`(이름 차례), `js/01-icons.min.js`, 나머지 `js/…`(파일 이름 차례) 순으로 잇는다. 한 주소가 8,000자를 넘으면 차례를 지킨 채 두 주소로 나눠 `<link>`·`<script>`를 한 줄씩 더 둔다. CSS 와 JS 를 한 주소에 섞지 않는다(jsDelivr 가 400 을 돌려준다).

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `avatar.css`, `button.css`, `empty.css`, `icon.css`, `list.css`, `skeleton.css`, `zz-reduced-motion.css`. 전용 스크립트: `h-list.js`, `h-listbox.js`, `h-runtime.js`, `h-start.js`. 아이콘: `bell`, `caret-right`, `chat-circle`, `check`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [Cluster](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Cluster.md), [Container](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Container.md), [Divider](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Frame.md), [Grid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Grid.md), [Lines](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Lines.md), [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md), [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Section.md), [Stack](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stack.md), [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `@cherrie-labs/ui/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 각 항목에 제목과 짧은 설명이 있고 열을 맞춰 비교할 필요가 없을 때 쓴다. 묶음 제목은 `cherrie-list__heading`으로 표시한다.

### 쓰지 않을 때

- 여러 열의 수치를 비교하려면 Table을 쓴다.

## 마크업

```html
<ul class="cherrie-list cherrie-list--card cherrie-list--divided">
  <li><a class="cherrie-list__row" href="/notice/42">
    <span class="cherrie-list__leading"><i class="cherrie-icon" data-icon="bell"></i></span>
    <span class="cherrie-list__body">
      <span class="cherrie-list__title">새 댓글이 등록됐습니다</span>
      <span class="cherrie-list__description">발송 일정 문서 · 댓글 2개</span>
    </span>
    <span class="cherrie-list__meta">3분 전</span>
  </a></li>
</ul>
<div class="cherrie-list" data-cherrie="list" role="listbox" aria-label="알림 분류">
  <div class="cherrie-list__row" role="option" aria-selected="true" data-value="all">전체</div>
  <div class="cherrie-list__row" role="option" aria-selected="false" data-value="mentions">언급</div>
</div>
```

`--divided`는 행 사이 선, `--card`는 바깥 테두리와 바탕이다. `__leading`에 Avatar를 넣을 수도 있다. 빈 목록은 `cherrie-empty cherrie-empty--compact`, 불러오는 중에는 `cherrie-skeleton`과 바깥의 `aria-busy="true"`를 재사용한다.
- 오른쪽 메타(`cherrie-list__meta`)는 한 덩어리다. 줄어들거나 줄을 바꾸지 않고(`flex: none`, `nowrap`, `tabular-nums`) 숫자·배지·「약 186,000원」이 통째로 보인다.
- 목록(`cherrie-list`가 컨테이너) 폭이 좁으면(아래 「좁은 폭」) 오른쪽 칸이 본문 아래 줄로 내려가 본문 시작선에 맞춘다. 동작(`__actions`)이 있는 행은 420px 미만, 짧은 메타(`__meta`)만 있는 행은 360px 미만에서 내려간다. 그래서 팝오버(약 380px) 안 알림 목록은 시간이 제목 첫 줄 옆에 남고, 390px 휴대폰의 본문 폭(약 358px)에서는 내려간다. 본문은 줄어들지 않는다.
- 설명이 있는 여러 줄 행에서는 메타와 아이콘 앞 표시가 제목 첫 줄 높이에 맞는다.
- 본문은 긴 낱말(이메일·주소)만 넘칠 때 꺾는다(`overflow-wrap: break-word`). 다 보이지 않아도 되는 제목·설명(전체가 누르면 열리는 화면에 있는 것)에만 한 줄 말줄임 `cherrie-list__title--truncate`·`cherrie-list__description--truncate`를 단다. 전체를 `title` 말풍선에만 두지 않는다. 행에서 읽어야 하는 설명은 줄이지 않고 꺾는다.
- 행 초점 링은 행 안쪽(`outline-offset: -2px`)에 그려 이웃 행·구분선에 가려지지 않는다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. 이름(`aria-label`)처럼 내용에 따라 달라지는 속성은 위 「마크업」과 같게 준다. 부위를 잇는 `id`·`aria-controls`·`aria-labelledby`와 상태 속성(`aria-selected`·`aria-expanded`·`aria-sort`)은 부품이 스스로 단다. 손으로 준 것이 있으면 그것을 쓰므로, 상태 속성을 직접 적으면 그 값에 묶인다. 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

서버 구성요소를 쓰는 프레임워크(Next.js App Router)에서는 이 코드를 첫 줄에 `"use client"`를 적은 파일에 둔다. 서버 구성요소 파일에서는 `List.Root` 같은 점 표기가 `undefined`가 되어 빌드가 「Element type is invalid」로 실패한다. 서버 구성요소 파일에서 바로 쓰려면 부위를 이름 붙은 내보내기로 가져온다(`<List.Root>` → `<ListRoot>`). 두 꼴의 예는 [헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md) 「서버 구성요소에서 쓰기」에 있다.

```jsx
import { List } from "@cherrie-labs/ui/react";

<List>
  <List.Root>
    <List.Item>
      <List.Leading>…</List.Leading>
      <List.Body>
        <List.Title>…</List.Title>
        <List.Description>…</List.Description>
      </List.Body>
      <List.Meta>…</List.Meta>
    </List.Item>
  </List.Root>
</List>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<List.Root>` | `div` | `cherrie-list` | `variant?: "card" \| "plain"` · `divided?: boolean` | 단일 선택 목록. 이름(aria-label·aria-labelledby)은 작성자가 준다 |
| `<List.Item>` | `div` | `cherrie-list__row` | 없음 | 고르는 행. data-value 가 고른 값이다 |
| `<List.Leading>` | `span` | `cherrie-list__leading` | 없음 |  |
| `<List.Body>` | `span` | `cherrie-list__body` | 없음 |  |
| `<List.Title>` | `span` | `cherrie-list__title` | 없음 |  |
| `<List.Description>` | `span` | `cherrie-list__description` | 없음 |  |
| `<List.Meta>` | `span` | `cherrie-list__meta` | 없음 |  |

공급자(`<List>`)는 DOM을 그리지 않고 상태를 쥔다.

- 제어 값: `value` · `defaultValue` · `onValueChange`. 값 prop(`value`)을 주면 제어 모드이고, 사용자가 조작하면 요청만 온다(`onValueChange`).
- 명령형 API: `select()`. 공급자 `apiRef`로 받거나 공급자 안에서 `List.useApi()`로 읽는다.
- 사건: 이 문서의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).
- 모양 없이 행동만 쓰려면 `List.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 [헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md)에 있다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://cherrie-labs.github.io/cherrie-ui/components/List/preview.html?example=<이름>`을 연다.

### 알림

구분선과 행 동작

```html
<ul class="cherrie-list cherrie-list--divided cherrie-list--card">
  <li>
    <div class="cherrie-list__row">
      <span class="cherrie-avatar" aria-hidden="true">서</span><span class="cherrie-list__body"><span class="cherrie-list__title">서연님이 문서 검토를 요청했습니다</span><span class="cherrie-list__description">분기 운영 계획에 의견을 남겨 주세요.</span></span><time class="cherrie-list__meta">3분 전</time>
      <span class="cherrie-list__actions">
        <button type="button" id="read-notice" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm" aria-label="서연님의 알림 읽음으로 표시"><i class="cherrie-icon " data-icon="check" data-weight="regular"></i></button>
      </span>
    </div>
  </li>
  <li><a class="cherrie-list__row" href="#notice-detail"><span class="cherrie-list__leading"><i class="cherrie-icon " data-icon="chat-circle" data-weight="regular"></i></span><span class="cherrie-list__body"><span class="cherrie-list__title">새 댓글이 등록됐습니다</span><span class="cherrie-list__description">발송 일정 문서 · 댓글 2개</span></span><span class="cherrie-list__meta">12분 전</span></a></li>
  <li>
    <button type="button" id="open-summary" class="cherrie-list__row"><span class="cherrie-list__leading"><i class="cherrie-icon " data-icon="bell" data-weight="regular"></i></span><span class="cherrie-list__body"><span class="cherrie-list__title">주간 요약이 준비됐습니다</span><span class="cherrie-list__description">이번 주 완료한 작업을 확인하세요.</span></span><i class="cherrie-icon " data-icon="caret-right" data-weight="regular"></i></button>
  </li>
</ul>
```

### 알림 분류 선택

방향키로 이동하고 Enter로 선택한다

```html
<div class="cherrie-list cherrie-list--card" data-cherrie="list" role="listbox" id="notice-filter">
  <div class="cherrie-list__row" role="option" aria-selected="true" data-value="all"><span class="cherrie-list__body"><span class="cherrie-list__title">전체 알림</span><span class="cherrie-list__description">모든 알림을 표시합니다.</span></span><span class="cherrie-list__meta">12개</span></div>
  <div class="cherrie-list__row" role="option" aria-selected="false" data-value="mentions"><span class="cherrie-list__body"><span class="cherrie-list__title">나를 언급한 알림</span><span class="cherrie-list__description">답변이 필요한 소식입니다.</span></span><span class="cherrie-list__meta">3개</span></div>
  <div class="cherrie-list__row" role="option" aria-selected="false" data-value="updates"><span class="cherrie-list__body"><span class="cherrie-list__title">업데이트</span><span class="cherrie-list__description">문서와 작업의 변경 소식입니다.</span></span><span class="cherrie-list__meta">9개</span></div>
</div>
```

### 빈 목록

```html
<h2 class="cherrie-list__heading">이전 알림</h2>
<div class="cherrie-empty cherrie-empty--compact">
  <div class="cherrie-empty__mark"><i class="cherrie-icon " data-icon="bell" data-weight="regular"></i></div>
  <p class="cherrie-empty__title">이전 알림이 없습니다</p>
  <p class="cherrie-empty__text">새 소식이 생기면 여기에 표시합니다.</p>
</div>
```

### 390px 틀

목록 폭 358px에서 시간과 동작이 본문 아래 줄로 내려간다

```html
<ul class="cherrie-list cherrie-list--divided cherrie-list--card">
  <li>
    <div class="cherrie-list__row">
      <span class="cherrie-avatar" aria-hidden="true">서</span><span class="cherrie-list__body"><span class="cherrie-list__title">서연님이 문서 검토를 요청했습니다</span><span class="cherrie-list__description">분기 운영 계획에 의견을 남겨 주세요.</span></span><time class="cherrie-list__meta">3분 전</time>
      <span class="cherrie-list__actions">
        <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm" aria-label="서연님의 알림 읽음으로 표시(좁은 틀)"><i class="cherrie-icon " data-icon="check" data-weight="regular"></i></button>
      </span>
    </div>
  </li>
  <li><a class="cherrie-list__row" href="#notice-detail"><span class="cherrie-list__leading"><i class="cherrie-icon " data-icon="chat-circle" data-weight="regular"></i></span><span class="cherrie-list__body"><span class="cherrie-list__title">새 댓글이 등록됐습니다</span><span class="cherrie-list__description">발송 일정 문서 · 댓글 2개</span></span><span class="cherrie-list__meta">12분 전</span></a></li>
</ul>
```

### 불러오는 중

aria-busy 를 단 상자 안에 Skeleton 행을 둔다

```html
<section aria-label="알림을 불러오는 중" aria-busy="true">
  <div class="cherrie-list__row" aria-hidden="true"><span class="cherrie-skeleton cherrie-skeleton--circle"></span><span class="cherrie-list__body"><span class="cherrie-skeleton cherrie-skeleton--text"></span><span class="cherrie-skeleton cherrie-skeleton--text"></span></span></div>
</section>
```

### 640px 미만 끝까지 붙기

카드 목록(cherrie-list--card)은 상자를 버리고 화면 끝까지, 행 여백이 쪽 여백(16)이 된다. 카드 안은 상자 그대로

```html
<ul class="cherrie-list cherrie-list--card cherrie-list--divided">
  <li>
    <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">입금 대기</span><span class="cherrie-list__description">3일 안에 입금하지 않으면 취소됩니다</span></span><span class="cherrie-list__meta">3건</span></div>
  </li>
  <li>
    <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">배송 지연</span><span class="cherrie-list__description">택배사에 확인을 요청했습니다</span></span><span class="cherrie-list__meta">1건</span></div>
  </li>
</ul>
```

### 밀도 세 단계

행 위아래 여백(pad-row-block)·좌우 여백(pad-box-inline)·칸 사이(gap-item)·행 안 단추(control-h-row)가 함께 바뀐다. 한 줄 행은 단추가 있어도 32 · 44 · 54px이고, 설명이 있는 두 줄 행은 pad-row-block 여백이다

```html
<div class="cherrie-stack cherrie-stack--32">
  <section data-density="compact" aria-label="목록 compact">
    <ul class="cherrie-list cherrie-list--divided cherrie-list--card">
      <li>
        <div class="cherrie-list__row">
          <span class="cherrie-avatar" aria-hidden="true">서</span><span class="cherrie-list__body"><span class="cherrie-list__title">서연님이 문서 검토를 요청했습니다</span><span class="cherrie-list__description">분기 운영 계획에 의견을 남겨 주세요.</span></span><time class="cherrie-list__meta">3분 전</time>
          <span class="cherrie-list__actions">
            <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="서연님의 알림 읽음으로 표시 (compact)"><i class="cherrie-icon" data-icon="check"></i></button>
          </span>
        </div>
      </li>
      <li>
        <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">입금 대기</span><span class="cherrie-list__description">3일 안에 입금하지 않으면 취소됩니다</span></span><span class="cherrie-list__meta">3건</span></div>
      </li>
      <li>
        <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">배송 지연</span></span><span class="cherrie-list__meta">1건</span></div>
      </li>
      <li>
        <div class="cherrie-list__row">
          <span class="cherrie-list__body"><span class="cherrie-list__title">운송장 미등록</span></span>
          <span class="cherrie-list__actions">
            <button type="button" class="cherrie-btn cherrie-btn--secondary" aria-label="택배사에 확인 요청 (compact)">택배사에 확인 요청</button>
          </span>
        </div>
      </li>
    </ul>
  </section>
  <section data-density="regular" aria-label="목록 regular">
    <ul class="cherrie-list cherrie-list--divided cherrie-list--card">
      <li>
        <div class="cherrie-list__row">
          <span class="cherrie-avatar" aria-hidden="true">서</span><span class="cherrie-list__body"><span class="cherrie-list__title">서연님이 문서 검토를 요청했습니다</span><span class="cherrie-list__description">분기 운영 계획에 의견을 남겨 주세요.</span></span><time class="cherrie-list__meta">3분 전</time>
          <span class="cherrie-list__actions">
            <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="서연님의 알림 읽음으로 표시 (regular)"><i class="cherrie-icon" data-icon="check"></i></button>
          </span>
        </div>
      </li>
      <li>
        <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">입금 대기</span><span class="cherrie-list__description">3일 안에 입금하지 않으면 취소됩니다</span></span><span class="cherrie-list__meta">3건</span></div>
      </li>
      <li>
        <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">배송 지연</span></span><span class="cherrie-list__meta">1건</span></div>
      </li>
      <li>
        <div class="cherrie-list__row">
          <span class="cherrie-list__body"><span class="cherrie-list__title">운송장 미등록</span></span>
          <span class="cherrie-list__actions">
            <button type="button" class="cherrie-btn cherrie-btn--secondary" aria-label="택배사에 확인 요청 (regular)">택배사에 확인 요청</button>
          </span>
        </div>
      </li>
    </ul>
  </section>
  <section data-density="spacious" aria-label="목록 spacious">
    <ul class="cherrie-list cherrie-list--divided cherrie-list--card">
      <li>
        <div class="cherrie-list__row">
          <span class="cherrie-avatar" aria-hidden="true">서</span><span class="cherrie-list__body"><span class="cherrie-list__title">서연님이 문서 검토를 요청했습니다</span><span class="cherrie-list__description">분기 운영 계획에 의견을 남겨 주세요.</span></span><time class="cherrie-list__meta">3분 전</time>
          <span class="cherrie-list__actions">
            <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="서연님의 알림 읽음으로 표시 (spacious)"><i class="cherrie-icon" data-icon="check"></i></button>
          </span>
        </div>
      </li>
      <li>
        <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">입금 대기</span><span class="cherrie-list__description">3일 안에 입금하지 않으면 취소됩니다</span></span><span class="cherrie-list__meta">3건</span></div>
      </li>
      <li>
        <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">배송 지연</span></span><span class="cherrie-list__meta">1건</span></div>
      </li>
      <li>
        <div class="cherrie-list__row">
          <span class="cherrie-list__body"><span class="cherrie-list__title">운송장 미등록</span></span>
          <span class="cherrie-list__actions">
            <button type="button" class="cherrie-btn cherrie-btn--secondary" aria-label="택배사에 확인 요청 (spacious)">택배사에 확인 요청</button>
          </span>
        </div>
      </li>
    </ul>
  </section>
</div>
```

## 소비자가 주는 것

제목·설명·시간·아이콘과 실제 링크 주소, 단추 동작을 준다. 선택 목록에는 보이는 제목과 연결한 `aria-labelledby` 또는 `aria-label`을 준다. 항목의 수와 로딩 상태도 소비자가 관리한다.

## 해야 할 것

선택된 행에는 `aria-selected="true"`를 쓴다. 행 안에 별도 동작이 있으면 일반 목록의 `div.cherrie-list__row` 안에 링크와 단추를 형제로 배치한다. 읽음 처리 결과처럼 바뀐 내용은 상태 영역으로 알린다.

## 하지 말 것

링크나 단추 안에 다른 단추를 넣지 않는다. `role="option"` 안에 조작 요소를 넣지 않는다. 일반 알림 목록에 선택 목적 없이 listbox 역할을 붙이지 않는다. 보조 설명이 길 때 한 줄 말줄임으로 정보를 숨기지 않는다.

## 좁은 폭

목록(`cherrie-list`)이 컨테이너다. 행 폭이 좁아지면 오른쪽 칸을 본문 아래 줄로 내린다. 390px 휴대폰의 목록 폭(약 358px)에서는 두 조건이 모두 걸린다.

| 오른쪽 칸 | 내려가는 목록 폭 | 390px에서 |
| --- | --- | --- |
| 동작(`__actions`)이 있는 행 | 420px 미만 | 시간·동작이 본문 아래 한 줄에 놓인다. 시간은 본문 시작선, 동작은 행 끝에 서고 두 칸의 세로 가운데가 같다. 메타 없이 동작만 있으면 동작이 본문 시작선에 서고, 첫 동작이 바탕 없는 아이콘 단추면 아이콘의 왼쪽 끝을 시작선에 맞춘다(`Button`의 `cherrie-flush-start`와 같은 값). 앞 칸(`__leading` 또는 행에 바로 둔 `cherrie-avatar`)은 왼쪽 열에 남는다 |
| 짧은 메타(`__meta`)만 있는 행 | 360px 미만 | 시간이 본문 아래 줄로 내려간다 |

- 행 위아래 여백은 밀도 역할 `pad-row-block`, 좌우는 `pad-box-inline`(768px 이상 20, 미만 16), 칸 사이는 `gap-item`이다. 한 줄 행의 높이 하한은 `row-h − 1`(`compact` 32 · `regular` 44 · `spacious` 54px)이다.
- 단추·스위치·체크 상자가 든 한 줄 행은 위아래 여백을 `(row-h − 1 − control-h-row) ÷ 2`로 줄여 글자 행과 같은 높이다. 행 안 단추는 `control-h-row`(28 · 32 · 32px)이고 `cherrie-btn--sm`을 적어도 같다. 설명이 있는 두 줄 행과, 좁아서 단추가 본문 아래 줄로 내려간 행은 `pad-row-block` 그대로다.
- 화면 폭 480px 미만에서는 행 좌우 여백이 12, 칸 사이가 8이다.
- 테두리 상자 밖의 구분선 목록(`cherrie-list--divided`)은 행 좌우 여백이 0이다. 행 글자가 절 제목·구분선과 같은 x에서 시작하고, 첫 행 위·끝 행 아래 여백도 빠진다. 쪽 본문뿐 아니라 서랍·대화상자·앱 틀 상세 칸 본문도 같다(그 틀의 안쪽 여백이 행 여백을 대신한다). 테두리 상자(`cherrie-list--card`·`cherrie-card`·`cherrie-popover`·`cherrie-menu`) 안에서만 행 여백 `pad-box-inline`이 남는다. 묶음 머리(`cherrie-list__heading`)도 같은 조건에서 좌우 여백이 0이다.
- 앞 칸(`__leading`) 폭은 목록 단위로 같다. 목록에 아바타가 있으면 가장 큰 아바타 지름(24·32·40·64)이, 없으면 `icon-md`(20)가 앞 칸 폭이다. 앞 표시는 칸 왼쪽에 붙어 행의 시작선이 하나다. 행에 바로 넣은 작은 아바타도 뒤에 빈 폭을 두어 앞 칸 폭을 채운다.
- 앞 칸이 모두 아이콘·아바타인 목록에서는 앞 표시 없는 행의 본문을 앞 칸 폭 + 칸 사이만큼 밀어, 모든 행의 제목이 한 x에서 시작한다. 좁은 폭에서 본문 아래 줄로 내려간 메타·동작도 같이 밀려 본문과 같은 x에 선다. 앞 칸에 번호 글자·사진·썸네일처럼 폭을 모르는 것이 있으면 밀지 않고, 앞 표시 없는 행은 앞 표시와 같은 x(행 시작선)에 선다.
- 좁은 폭에서 행이 두 칸 격자로 바뀔 때 행에 바로 넣은 아바타도 앞 칸처럼 첫 칸에 남는다. 위로 쌓이지 않는다.
- 화면 폭 640px 미만에서 카드 목록(`cherrie-list--card`)은 바깥 상자를 버리고 화면 끝까지 붙는다. 쪽 여백(`--cherrie-page-gutter`)만큼 음수 여백을 쓰고, 좌우 테두리·모서리·안쪽 여백을 없애고 위·아래 선만 `border-subtle`로 남긴다. 바탕은 페이지 바탕(`bg`)이다. 행 좌우 여백이 `--cherrie-page-gutter`와 같아져 행 글자가 쪽 제목과 같은 선(16px)에서 시작한다. 카드(`cherrie-card`)·대화상자·서랍·바닥 시트·팝오버·앱 틀 상세 안, 그리고 `data-bleed="off"`를 단 요소 안에서는 상자 그대로다.
- 눌리는 행(`a`·`button`·`role="option"`)은 포인터를 올리면(`hover: hover` 화면만) `surface-hover`, 누르는 동안 `surface-pressed`다.
- 390px 캡처에서 볼 것: 본문이 한 글자씩 꺾이지 않는가, 내려간 시간·동작이 본문 시작선에 맞는가.

## 접근성

이 부품 CSS가 읽는 색 토큰끼리의 쌍 13개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-3` / `surface-hover`(밝음 5.12:1 · 어두움 4.93:1, 기준 4.5:1)이다.

## 행동

일반 목록의 링크와 단추는 기본 브라우저 동작을 따른다. `data-cherrie="list"`와 `role="listbox"`를 함께 쓰면 단일 선택을 연결한다. 위아래·Home·End는 포커스만 옮기고 Enter·Space·클릭은 선택한다. Tab으로는 현재 항목 하나만 방문한다. `data-value`는 소비자가 정한 값이다.

`Cherrie.get(목록).select(value)`로 선택한다. `cherrie-list:select` 이벤트의 `detail`에는 `value`와 `option`이 있다. 처음부터 선택된 항목 또는 첫 항목이 Tab 진입점이다.

## 움직임

목록 자체에는 움직임이 없다. 로딩 자리의 맥박과 내용 전환은 기존 Skeleton의 규칙을 따른다. 포커스와 선택 바탕은 즉시 바뀐다.

## 선

- 구분선(`cherrie-list--divided`)은 묶음 안의 선이라 `border-subtle`이다. 카드 목록의 바깥 테두리(`border`)보다 한 단계 옅다.
- 구분선 카드 목록(`cherrie-list--card cherrie-list--divided`)은 안쪽 여백 0에 `overflow: hidden`이다. 행이 상자 끝까지 닿아 선이 가장자리에서 끊기지 않는다. 구분선 없는 카드 목록은 안쪽 여백 4px 그대로이고, 행 좌우 여백을 그만큼 덜어(`pad-box-inline` − 4) 행 글자가 카드 글자와 같은 x에서 시작한다.

## 관련

- 관련 부품(README 글에 나온 차례): [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md), [Avatar](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Avatar.md), [Skeleton](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Skeleton.md), [Button](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Button.md)
- 기초 규칙(이 부품이 읽는 토큰의 쪽): [간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md), [글자](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/type.md), [모서리](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/radius.md), [색](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/color.md), [레이아웃](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/layout.md), [접근성](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/accessibility.md)
- 원칙: [원칙](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/principles.md) · 문구: [문구](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/content.md) · 패턴: [패턴](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/patterns.md)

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
8. 「하지 말 것」 목록을 한 줄씩 결과와 대조한다.

브라우저나 웹을 쓸 수 없어 위 번호 가운데 돌리지 못한 것이 있으면, 그 대신 글로 대조한다. 쓴 `cherrie-` 클래스가 모두 이 문서나 관련 짝 문서에 나오는지, `style`과 `<style>`의 색·간격이 모두 `var(--…)`인지, 글자 없는 단추에 `aria-label`이 있는지 본다. 돌리지 못한 확인은 결과 보고에 적는다.
