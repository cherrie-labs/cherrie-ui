# Button

Cherrie 컴포넌트(분류: 동작). 동작을 일으키는 단추. 주·키·보조·글자·아이콘 도구·위험 여섯 변형과 세 크기, 아이콘 단추, 불러오는 중 상태가 있다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/component.html?name=Button>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/components/Button/README.md>, <https://cherrie-labs.github.io/cherrie-ui/components/Button/preview.html>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx @cherrie-labs/ui add Button
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx @cherrie-labs/ui docs <부품>`으로도 읽는다.

React 앱은 `npm i @cherrie-labs/ui` 뒤 진입 파일에서 `import "@cherrie-labs/ui/css";`로 CSS를 한 번 불러오고 `@cherrie-labs/ui/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 6개(토큰 포함)와 스크립트 2개 · 아이콘 3개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 7.4KB · JS 약 3.5KB다(전체 압축판은 CSS 42.4KB · JS 168.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/cherrie-labs/cherrie-ui/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/tokens.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/00-base.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/button.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/icon.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/spinner.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/00-core.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/magnifying-glass.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/plus.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/trash.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/01-icons.min.js"></script>
```

이 묶음에 든 아이콘: `magnifying-glass`, `plus`, `trash`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx @cherrie-labs/ui add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Cherrie: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

부품을 여럿 쓰면 부품마다 줄을 따로 넣지 않고 한 묶음으로 합친다. 각 부품 짝 문서의 묶음 주소에서 쉼표로 가른 `gh/…` 항목을 모아 같은 항목은 한 번만 두고, CSS 는 `tokens.min.css`를 맨 앞에 두고 나머지 `css/…`를 파일 이름 차례로, JS 는 `js/00-core.min.js`, `icons/…`(이름 차례), `js/01-icons.min.js`, 나머지 `js/…`(파일 이름 차례) 순으로 잇는다. 한 주소가 8,000자를 넘으면 차례를 지킨 채 두 주소로 나눠 `<link>`·`<script>`를 한 줄씩 더 둔다. CSS 와 JS 를 한 주소에 섞지 않는다(jsDelivr 가 400 을 돌려준다).

전체 파일은 시험하거나 여러 부품을 넓게 쓸 때 부른다. 공개 주소는 저장소 `main`을 내보내므로 PR이 병합될 때마다 바뀐다. 제품에는 판을 고정한 주소를 부르거나 그 판의 파일을 내려받는다.

판 목록과 판마다 바뀐 내용은 <https://github.com/cherrie-labs/cherrie-ui/releases>에 있다. 판 고정 주소의 `<N>`에 고른 판 번호를 넣는다. 내려받으려면 `curl -fsSLO https://github.com/cherrie-labs/cherrie-ui/releases/download/v0.2.<N>/cherrie.min.css`(스크립트는 `cherrie.min.js`, 주석이 있는 원본은 `.min`을 뺀 이름)로 그 판의 릴리스 파일을 받는다. 릴리스 파일은 첫 줄에 판 머리(`/* Cherrie @v0.2.<N> …`)가 찍혀 있다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `button.css`, `icon.css`, `spinner.css`, `zz-reduced-motion.css`. 전용 스크립트: 없음. 아이콘: `magnifying-glass`, `plus`, `trash`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [Cluster](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Cluster.md), [Container](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Container.md), [Divider](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Frame.md), [Grid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Grid.md), [Lines](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Lines.md), [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md), [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Section.md), [Stack](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stack.md), [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `@cherrie-labs/ui/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 저장·삭제·초대처럼 지금 무언가 일어나게 할 때 쓴다.
- 한 화면의 가장 중요한 동작은 `cherrie-btn--primary`(검정) 하나다. 나머지는 `cherrie-btn--secondary`, 덜 중요한 것(취소·되돌리기·더 보기)은 글자 단추 `cherrie-btn--text`다.
- 아이콘만으로 뜻이 서는 도구 동작(닫기·더보기·복사·메뉴 열기)은 아이콘 도구 단추 `cherrie-btn--ghost`다. 글자를 넣지 않는다.
- 상세 화면에 하나뿐인 결정적 동작(「결제하기」「가입하기」)은 `cherrie-btn--key`(체리)다. 키 단추가 있는 화면에는 `cherrie-btn--primary`를 함께 두지 않는다.
- 되돌릴 수 없는 동작은 `cherrie-btn--danger`다.

### 쓰지 않을 때

- 목록·설정처럼 단추가 되풀이되는 화면에는 키 단추(`cherrie-btn--key`)를 쓰지 않는다.
- 다른 화면이나 주소로 가는 일은 `a` 링크로 만든다. 단추 모양이 필요하면 같은 클래스를 입혀도 되지만 태그는 `a`로 둔다.

## 마크업

```html
<button type="button" class="cherrie-btn cherrie-btn--primary">저장</button>

<button type="button" class="cherrie-btn cherrie-btn--key cherrie-btn--lg cherrie-btn--block">12,900원 결제하기</button>

<button type="button" class="cherrie-btn cherrie-btn--primary" aria-busy="true">
  <span class="cherrie-spinner" aria-hidden="true"></span>
  <span class="cherrie-btn__label">저장 중</span>
</button>

<button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--icon" aria-label="검색">
  <i class="cherrie-icon" data-icon="magnifying-glass"></i>
</button>

<!-- 단추 줄: 글자 단추(취소) + 주 단추(저장) -->
<div class="cherrie-cluster cherrie-cluster--16">
  <button type="button" class="cherrie-btn cherrie-btn--text">취소</button>
  <button type="submit" class="cherrie-btn cherrie-btn--primary">저장</button>
</div>

<!-- 아이콘 도구 단추 -->
<button type="button" class="cherrie-btn cherrie-btn--ghost" aria-label="더보기">
  <i class="cherrie-icon" data-icon="dots-three-vertical"></i>
</button>
```

- 변형: `cherrie-btn--primary` · `cherrie-btn--key` · `cherrie-btn--secondary` · `cherrie-btn--text` · `cherrie-btn--ghost` · `cherrie-btn--danger`. 변형 클래스가 없는 단추(React는 `variant` 없는 `<Button>`)는 `cherrie-btn--secondary`와 같은 모양이다.
- 크기: `cherrie-btn--xs`(`control-xs`, 모서리 6·12px) · `cherrie-btn--sm`(`control-sm`) · 기본(밀도 역할 `control-h`: `compact` 32 · `regular`·`spacious` 40) · `cherrie-btn--lg`(`control-lg`). 카드·절 머리처럼 좁은 자리의 보조 동작은 `cherrie-btn--xs`다. 한 줄에 놓이는 조작 요소는 같은 크기를 쓴다(도구 막대는 `--sm`). 손가락으로 누르는 화면의 주 동작은 `cherrie-btn--lg`다.
- `cherrie-btn--icon`은 글자 없는 정사각 단추, `cherrie-btn--block`은 한 줄을 다 채우는 단추다.
- `cherrie-btn--pill`은 모서리를 다 둥글린(`radius-full`) 알약 단추다. 위 막대 오른쪽 끝의 주 동작 하나(문서 사이트의 「시작하기」)처럼 줄에서 하나만 도드라져야 할 때 `cherrie-btn--primary`와 함께 쓴다. 한 화면에 알약 단추를 여럿 두지 않는다.
- 글자 단추 `cherrie-btn--text`는 좌우 여백·바탕·테두리가 없다. 높이는 다른 단추와 같은 `--_h`(기본 `control-h`, 크기 변형이면 그 높이)라 한 줄에 놓으면 세로 가운데가 맞는다. 글자의 왼쪽 끝이 단추의 왼쪽 끝이어서, 위 문단·입력 칸과 같은 시작선에 선다. `--sm`·`--xs`와 함께 써도 좌우 여백은 0이다. 아이콘을 앞에 둘 수 있다(「＋ 줄 더하기」).
- 글자 단추의 hover는 밑줄이다(1px, 글자 아래 3px). 글자색은 바꾸지 않는다. `accent`가 본문 글자색과 같은 검정이라 색으로는 hover가 보이지 않기 때문이다. 포커스 윤곽은 다른 단추와 같은 2px `focus-ring`이고, 여백이 없으니 글자 상자 둘레에 붙어 그려진다.
- 아이콘 도구 단추 `cherrie-btn--ghost`는 바탕·테두리 없는 정사각 단추다. 크기는 밀도 역할 `control-icon`(크기 변형이면 그 높이)이고, 마우스를 올리면 `surface-hover` 면이, 누르면 `surface-pressed` 면이 생긴다. 2026-12-07 전에 쓰던 `cherrie-btn--ghost cherrie-btn--icon`은 그대로 같은 모양이다.
- 부품의 단추 묶음에서는 글자 단추 옆의 가로 간격(`column-gap`)이 16px다. 글자 단추끼리 붙어도, 글자 단추가 상자 단추 옆에 붙어도 같다. 여백이 없어 묶음 간격 4·8px만으로는 두 낱말이 한 덩어리로 읽히고, 글자가 상자 단추에 붙어 보이기 때문이다. `margin`이 아니라 간격을 바꾸므로 줄이 감겨도 둘째 줄 첫 단추가 시작선에 선다. 이 규칙이 걸리는 묶음은 `cherrie-btn-group`, `Card`·`Dialog`·`Drawer`·`Popover`·`HoverCard` 바닥, `FormLayout`·`Alert`·`Banner`·`Section`·`Heading`·`List`·`EmptyState`·`InlineConfirm`·`FilterBar`·`Timer` 단추 줄, `MobileNav` 바닥, `DataTable` 일괄 동작, `DateInput` 빠른 고르기다. 이름을 적은 묶음에만 걸어, 다른 부품이 정한 간격(`Calendar` 머리 24 등)과 제품 상자의 다른 자식 사이 간격은 바꾸지 않는다.
- `TopNav`·`AppShell` 머리 막대의 동작 묶음은 간격 4에 글자 단추 옆 `margin` 12를 더해 16px로 벌린다.
- 배치 부품(`cherrie-cluster`·`cherrie-grid`)과 제품이 만든 상자는 간격을 바꾸지 않는다. 글자 단추가 든 단추 줄은 `cherrie-cluster cherrie-cluster--16`으로 묶어, 부품 바닥과 같은 16px를 준다. 블록 상자처럼 간격이 없는 부모에 단추를 늘어놓지 않는다.
- 줄 맨 앞에 놓인 바탕 없는 단추(아이콘 도구 단추 `cherrie-btn--ghost`, 변형 없는 `cherrie-btn--icon`)는 아이콘이 단추 가장자리에서 (단추 폭 − 아이콘 폭) ÷ 2만큼 들어가 있다(`regular` 40px 단추의 16px 아이콘이면 12px). 보이는 시작은 아이콘의 왼쪽 끝이므로, 그 단추에 `cherrie-flush-start`를 달아 아이콘을 위 문단과 같은 시작선에 세운다. 단추가 그 차이를 `--_flush`(바탕·테두리 있는 단추는 0)로 알려 주고 `cherrie-flush-start`가 그만큼 음수 `margin-inline-start`를 준다. 줄 끝에 놓인 단추는 같은 값을 `margin-inline-end`로 쓴다(`TopNav` 막대 끝). 부품이 자리를 아는 경우는 부품이 건다: `Composer` 도구 줄의 첫 단추, 좁은 `List` 행에서 본문 아래 줄로 내려간 첫 동작 단추, `TopNav`·`AppShell`의 메뉴 단추. 단추가 상자를 채우는 묶음(`Toolbar`·`ToggleGroup`·단추 묶음·쪽 넘김)의 첫 단추에는 달지 않는다 — 단추 면이 곧 묶음의 가장자리다. 단추 줄에서는 아이콘 도구 단추를 상자 단추 뒤에 둔다.
- 단추 여럿은 `cherrie-btn-group`으로 묶는다. 간격은 `gap`이 준다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. 이름(`aria-label`)처럼 내용에 따라 달라지는 속성은 위 「마크업」과 같게 준다. 부위를 잇는 `id`·`aria-controls`·`aria-labelledby`와 상태 속성(`aria-selected`·`aria-expanded`·`aria-sort`)은 부품이 스스로 단다. 손으로 준 것이 있으면 그것을 쓰므로, 상태 속성을 직접 적으면 그 값에 묶인다. 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

서버 구성요소를 쓰는 프레임워크(Next.js App Router)에서는 이 코드를 첫 줄에 `"use client"`를 적은 파일에 둔다. 서버 구성요소 파일에서는 `Button.Label` 같은 점 표기가 `undefined`가 되어 빌드가 「Element type is invalid」로 실패한다. 서버 구성요소 파일에서 바로 쓰려면 부품별 경로 `@cherrie-labs/ui/react/button`에서 부위를 이름 붙은 내보내기로 가져온다(`<Button.Label>` → `<ButtonLabel>`). 두 꼴의 예는 [헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md) 「서버 구성요소에서 쓰기」에 있다.

```jsx
import { Button } from "@cherrie-labs/ui/react";

<Button>
  <Button.Label>…</Button.Label>
</Button>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<Button>` | `button` | `cherrie-btn` | `variant?: "primary" \| "key" \| "secondary" \| "text" \| "danger" \| "ghost"` · `size?: "xs" \| "sm" \| "lg"` · `block?: boolean` · `iconOnly?: boolean` · `pill?: boolean` | 모양은 variant·size. 꺼짐은 disabled, 불러오는 중은 aria-busy |
| `<Button.Label>` | `span` | `cherrie-btn__label` | 없음 | 불러오는 중 단추의 글자. 표시 클래스(CSS 규칙 없음) |

행동이 없는 부품이라 공급자가 없다. 부위는 모두 그 태그의 네이티브 prop을 받고, `as`로 태그를 바꾼다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://cherrie-labs.github.io/cherrie-ui/components/Button/preview.html?example=<이름>`을 연다.

### 변형

```html
<div class="cherrie-cluster cherrie-cluster--12">
  <button type="button" class="cherrie-btn cherrie-btn--primary">저장</button>
  <button type="button" class="cherrie-btn cherrie-btn--key">결제하기</button>
  <button type="button" class="cherrie-btn cherrie-btn--secondary">초대 보내기</button>
  <button type="button" class="cherrie-btn cherrie-btn--text">취소</button>
  <button type="button" class="cherrie-btn cherrie-btn--danger">계정 삭제</button>
</div>
```

### 단추 줄

글자 단추는 좌우 여백이 없어 글자가 시작선에 선다

```html
<div class="cherrie-stack cherrie-stack--16">
  <p class="cherrie-text">바꾼 내용은 저장해야 팀에 보입니다.</p>
  <div class="cherrie-cluster cherrie-cluster--16">
    <button type="button" class="cherrie-btn cherrie-btn--text">취소</button>
    <button type="button" class="cherrie-btn cherrie-btn--primary">저장</button>
  </div>
  <div class="cherrie-cluster cherrie-cluster--16">
    <button type="button" class="cherrie-btn cherrie-btn--secondary">초대 보내기</button>
    <button type="button" class="cherrie-btn cherrie-btn--ghost" aria-label="더보기"><i class="cherrie-icon" data-icon="dots-three-vertical"></i></button>
  </div>
</div>
```

### 키 단추

상세 화면에 하나뿐인 결정적 동작

```html
<div>
  <button type="button" class="cherrie-btn cherrie-btn--key cherrie-btn--lg cherrie-btn--block">12,900원 결제하기</button>
</div>
```

### 크기

작게 · 보통 · 크게

```html
<div class="cherrie-cluster cherrie-cluster--12">
  <button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm">저장</button>
  <button type="button" class="cherrie-btn cherrie-btn--primary">저장</button>
  <button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--lg">저장</button>
</div>
```

### 아이콘

아이콘 도구 단추(ghost)는 바탕·테두리 없는 정사각이고 마우스를 올리면 면이 생긴다

```html
<div class="cherrie-cluster cherrie-cluster--12">
  <button type="button" class="cherrie-btn cherrie-btn--primary"><i class="cherrie-icon" data-icon="plus"></i> 새 프로젝트</button>
  <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--icon" aria-label="검색"><i class="cherrie-icon" data-icon="magnifying-glass"></i></button>
  <button type="button" class="cherrie-btn cherrie-btn--ghost" aria-label="항목 삭제"><i class="cherrie-icon" data-icon="trash"></i></button>
  <button type="button" class="cherrie-btn cherrie-btn--text"><i class="cherrie-icon" data-icon="plus"></i> 줄 더하기</button>
</div>
```

### 불러오는 중 · 꺼짐

```html
<div class="cherrie-cluster cherrie-cluster--12">
  <button type="button" class="cherrie-btn cherrie-btn--primary" aria-busy="true">
    <span class="cherrie-spinner" aria-hidden="true"></span>
    <span class="cherrie-btn__label">저장 중</span>
  </button>
  <button type="button" class="cherrie-btn cherrie-btn--primary" disabled>저장</button>
  <button type="button" class="cherrie-btn cherrie-btn--text" disabled>취소</button>
  <button type="button" class="cherrie-btn cherrie-btn--ghost" disabled aria-label="항목 삭제"><i class="cherrie-icon" data-icon="trash"></i></button>
  <button type="button" class="cherrie-btn cherrie-btn--secondary" disabled>초대 보내기</button>
</div>
```

### 밀도 세 단계

크기 변형이 없는 단추와 글자 단추는 control-h(32 · 40 · 40), 아이콘 단추와 아이콘 도구 단추는 control-icon(32 · 40 · 40)을 읽는다. cherrie-btn--sm·--lg 는 밀도와 무관하다. 손가락 화면·640px 미만에서는 크기 변형이 없는 글자가 든 단추가 세 밀도 모두 44px다

```html
<div class="cherrie-stack cherrie-stack--32">
  <section data-density="compact" aria-label="단추 compact">
    <div class="cherrie-cluster cherrie-cluster--16">
      <button type="button" class="cherrie-btn cherrie-btn--primary">저장</button>
      <button type="button" class="cherrie-btn cherrie-btn--secondary">초대 보내기</button>
      <button type="button" class="cherrie-btn cherrie-btn--text">취소</button>
      <button type="button" class="cherrie-btn cherrie-btn--ghost" aria-label="더보기 (compact)"><i class="cherrie-icon" data-icon="dots-three-vertical"></i></button>
      <button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm">작게 — 밀도와 무관</button>
    </div>
  </section>
  <section data-density="regular" aria-label="단추 regular">
    <div class="cherrie-cluster cherrie-cluster--16">
      <button type="button" class="cherrie-btn cherrie-btn--primary">저장</button>
      <button type="button" class="cherrie-btn cherrie-btn--secondary">초대 보내기</button>
      <button type="button" class="cherrie-btn cherrie-btn--text">취소</button>
      <button type="button" class="cherrie-btn cherrie-btn--ghost" aria-label="더보기 (regular)"><i class="cherrie-icon" data-icon="dots-three-vertical"></i></button>
      <button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm">작게 — 밀도와 무관</button>
    </div>
  </section>
  <section data-density="spacious" aria-label="단추 spacious">
    <div class="cherrie-cluster cherrie-cluster--16">
      <button type="button" class="cherrie-btn cherrie-btn--primary">저장</button>
      <button type="button" class="cherrie-btn cherrie-btn--secondary">초대 보내기</button>
      <button type="button" class="cherrie-btn cherrie-btn--text">취소</button>
      <button type="button" class="cherrie-btn cherrie-btn--ghost" aria-label="더보기 (spacious)"><i class="cherrie-icon" data-icon="dots-three-vertical"></i></button>
      <button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm">작게 — 밀도와 무관</button>
    </div>
  </section>
</div>
```

## 소비자가 주는 것

- 단추 글자. 일어나는 일을 동사로 쓴다(「저장」「초대 보내기」).
- `type`. 폼 안에서는 `submit`·`button`을 분명히 적는다.
- 꺼짐은 `disabled`. 불러오는 중은 `aria-busy="true"`와 `cherrie-spinner`다. 불러오는 중인 단추는 다시 눌리지 않는다(CSS 가 포인터를, 코어 스크립트가 키보드·스크립트 클릭을 막는다). 작업이 끝나면 `aria-busy`를 지우는 일은 소비자 몫이다.
- 아이콘 단추의 이름은 `aria-label`로 준다.

## 해야 할 것

- 확인 단추는 동작 이름을 반복한다. 삭제 대화상자의 단추는 「계정 삭제」다.
- 주 단추는 화면에 하나만 둔다. 키 단추는 그보다 드물게, 앱 전체에서 손꼽을 만큼만 쓴다.
- 단추 안 아이콘은 `aria-hidden="true"`로 숨기고 글자가 이름을 맡게 한다.
- 꺼진 이유가 궁금할 만한 곳에는 옆에 도움말이나 툴팁을 둔다.
- 포커스 링을 그대로 둔다.

```html
<div class="cherrie-cluster cherrie-cluster--16">
  <button type="button" class="cherrie-btn cherrie-btn--text">취소</button>
  <button type="button" class="cherrie-btn cherrie-btn--danger">계정 삭제</button>
</div>
```

## 하지 말 것

- 「확인」「예」처럼 무슨 일인지 알 수 없는 글자를 쓰지 않는다.
- 꺼짐을 `opacity`로 흐리게 만들지 않는다. 바탕·테두리가 있는 단추(주·키·보조·위험)는 `disabled`가 `surface-sunken`·`text-disabled`와 옅은 `border` 테두리를 입힌다. 테두리가 남아 있어 회색 배지와 헷갈리지 않는다. 글자 단추와 아이콘 도구 단추는 꺼져도 면과 테두리가 생기지 않고 글자색만 `text-disabled`가 된다. 켜졌을 때와 같은 모양에서 색만 흐려진다.
- 글자 단추에 바탕이나 좌우 여백을 따로 주지 않는다. 여백이 필요하면 보조 단추를 쓴다.
- 아이콘 도구 단추(`cherrie-btn--ghost`)에 글자를 넣지 않는다. 정사각이라 글자가 넘친다. 2026-12-07 전에 쓰던 글자 든 `ghost`는 `cherrie-btn--text`로 바꾼다.
- 위험 단추를 주 단추처럼 화면 곳곳에 쓰지 않는다. 색은 한 번 눌러 보라는 경고다.
- 키 단추를 목록의 행마다 두거나 한 화면에 둘 이상 두지 않는다. 체리가 흔해지면 포인트가 사라진다.
- `div`나 `span`에 클릭을 달아 단추를 흉내 내지 않는다.
- 글자 없는 단추에 `aria-label`을 빼먹지 않는다.

```html
<div class="cherrie-cluster cherrie-cluster--16">
  <button type="button" class="cherrie-btn cherrie-btn--text">아니요</button>
  <button type="button" class="cherrie-btn cherrie-btn--danger">확인</button>
</div>
```

## 좁은 폭

### 좁은 폭·손가락 화면

- 보조 단추(`cherrie-btn--secondary`)의 테두리는 옅은 회색 `control-border`이고, 마우스를 올리면 한 단계 진한 `border-hover`가 된다. 누르거나 입력하는 요소(입력 칸·선택 상자·칩·토글·+N)는 모두 이 선 하나를 쓴다. 표·카드·목록처럼 묶기만 하는 상자는 `border`·`border-subtle`이다.
- 아이콘 단추 안 마지막에 건수 배지(`cherrie-badge--count`)를 넣으면 아이콘 오른쪽 위 모서리에 겹쳐 붙는다(`Badge` 참고).

- 손가락 화면(`pointer: coarse`)과 640px 미만 화면에서 글자가 있는 기본 단추와 `cherrie-btn--sm`은 모두 44px다. 마우스를 쓰는 좁은 화면에서도 같다. 작은 단추만 44px로 올라가 옆의 40px 기본 단추보다 커지던 것을 없앴다. 390px 화면의 주 동작은 `cherrie-btn--lg cherrie-btn--block`으로 한 줄을 채운다.
- 아이콘 단추(`cherrie-btn--icon`)의 기본 크기는 밀도 역할 `control-icon`(`compact` 32 · `regular`·`spacious` 40)이다. 표·목록 행 안에 놓인 단추·입력 칸은 행 안 조작 높이 `control-h-row`(28·32·32)를 따르므로 크기 변형을 적지 않는다.
- `cherrie-btn--icon`·`cherrie-btn--ghost`·`cherrie-btn--text`·`cherrie-btn--xs`는 손가락 화면과 640px 미만 화면에서 보이는 크기는 그대로 두고, 투명한 `::after`로 누름 범위만 44×44px로 넓힌다. 글자 단추는 높이만 44px 이상으로 넓히고 폭은 글자 폭 그대로다. 옆으로 넓히면 「취소」처럼 짧은 글자 단추의 누름 범위가 간격 8px를 넘어 옆 단추를 덮기 때문이다. 새로고침·알림 같은 아이콘 단추가 여기에 든다. 아이콘 단추·아이콘 도구 단추·`xs` 단추를 서로 44px 보다 가깝게 붙이면 누름 범위가 겹치므로 `gap`을 `space-8` 이상 둔다.
- 누르는 동안 단추가 97%(`scale-medium`)로 줄어든다. 꺼진 단추와 불러오는 중인 단추는 줄지 않는다. 움직임 줄이기 설정에서는 줄지 않고 색만 바뀐다.
- hover 바탕은 마우스가 있는 화면에만 생긴다. 손가락으로 누른 뒤 hover 색이 남지 않는다. 누르는 동안의 색(`--pressed`)은 모든 변형이 hover 보다 한 단계 진하다.
- `aria-busy="true"`인 단추는 다시 눌리지 않는다. CSS 가 포인터를 막고, 코어 스크립트(`00-core.js`)가 키보드 Enter·Space 와 스크립트 클릭을 문서 캡처 단계에서 끊는다.
- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 `Highlight`로, 눌린 토글(`aria-pressed="true"`)을 `SelectedItem` 윤곽으로, 꺼진 단추를 `GrayText`로 그린다.

## 접근성

| 키 | 동작 |
| --- | --- |
| Enter · Space | CSS 가 포인터를 막고, 코어 스크립트(`00-core.js`)가 키보드 Enter·Space 와 스크립트 클릭을 문서 캡처 단계에서 끊는다. |

이 부품 CSS가 읽는 색 토큰끼리의 쌍 18개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-on-key` / `key-solid`(밝음 4.61:1 · 어두움 4.61:1, 기준 4.5:1)이다.

## 관련

- 관련 부품(README 글에 나온 차례): [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [Dialog](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Dialog.md), [Drawer](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Drawer.md), [Popover](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Popover.md), [HoverCard](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/HoverCard.md), [FormLayout](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FormLayout.md), [Alert](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Alert.md), [Banner](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Banner.md), [Section](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Section.md), [Heading](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Heading.md), [List](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/List.md), [EmptyState](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/EmptyState.md), [InlineConfirm](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/InlineConfirm.md), [FilterBar](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FilterBar.md), [Timer](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Timer.md), [MobileNav](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/MobileNav.md), [DataTable](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/DataTable.md), [DateInput](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/DateInput.md), [Calendar](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Calendar.md), [TopNav](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/TopNav.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [Composer](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Composer.md), [Toolbar](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Toolbar.md), [ToggleGroup](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ToggleGroup.md), [Badge](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Badge.md)
- 기초 규칙(이 부품이 읽는 토큰의 쪽): [간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md), [글자](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/type.md), [모서리](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/radius.md), [색](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/color.md), [움직임](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/motion.md), [레이아웃](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/layout.md), [접근성](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/accessibility.md)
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
8. 위 「접근성」 키 표의 키를 하나씩 눌러 같은 동작이 일어나는지 본다.
9. 「하지 말 것」 목록을 한 줄씩 결과와 대조한다.

브라우저나 웹을 쓸 수 없어 위 번호 가운데 돌리지 못한 것이 있으면, 그 대신 글로 대조한다. 쓴 `cherrie-` 클래스가 모두 이 문서나 관련 짝 문서에 나오는지, `style`과 `<style>`의 색·간격이 모두 `var(--…)`인지, 글자 없는 단추에 `aria-label`이 있는지 본다. 돌리지 못한 확인은 결과 보고에 적는다.
