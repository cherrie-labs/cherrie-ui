# 색

Cherrie 기초 규칙. 문서 사이트 「색」 쪽(`foundations-color.html`)의 규칙 글이다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/foundations-color.html>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/docs/foundations/color.md>, <https://cherrie-labs.github.io/cherrie-ui/tokens.json>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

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

## 규칙

`docs/foundations/color.md` 그대로다.

## 색 — 두 층

토큰은 두 층이다. 원시 팔레트(`neutral-*`, `brand-*`)는 값을 담고, 의미 토큰(`bg`, `surface`, `text`, `accent` …)은 쓰임을 담는다. **화면 코드는 의미 토큰만 쓴다.** 원시 팔레트를 직접 쓰면 테마를 바꿀 때 그 자리만 따라오지 않는다.

- 바탕은 흰색 한 장이 기본이다. 페이지 `bg`, 카드·표·입력 칸 `surface`, 대화상자·메뉴처럼 뜨는 것 `surface-raised`, 움푹한 자리(코드 블록·꺼진 스위치) `surface-sunken`. 꺼지거나 읽기 전용인 입력 칸은 `control-disabled`, 스켈레톤은 `surface-skeleton`이다. 넓은 면에 색을 깔지 않는다.
- 앱 틀(`AppShell`)의 사이드 영역만 회색 `bg-side`다. 본문은 흰 `bg` 그대로이고, 두 영역 사이에 선을 긋지 않는다. 사이드에서 지금 있는 메뉴 항목은 뜬 면(`surface-raised`, 밝은 테마는 흰 면)에 `shadow-sm`과 1px `border` 고리를 둔다. 회색 사이드 위의 hover 바탕은 `bg-side-hover`다(`surface-hover`는 회색 위에서 거의 보이지 않는다). 지금 항목은 hover보다 옆 띠와 더 갈려야 한다. 어두운 테마에서는 알약 `neutral-800`(옆 띠와 1.23:1), hover `neutral-850`(1.07:1)이다(`check_contrast`의 상태 순서 검사). 사이드바를 앱 틀 밖에 따로 쓰거나 휴대폰 서랍 안에 둘 때는 지금 항목이 회색 `accent-soft` 바탕이다. 서랍 면이 흰 `surface-raised`라 흰 면 강조가 보이지 않기 때문이다.
- 글자는 세 단계다. 제목·본문 `text`, 보조 `text-2`, 메타·자리표시 `text-3`. 표 칸·목록 행처럼 읽어야 하는 값은 `text`이고, `text-2`는 설명 문장에만 쓴다. 옅은 글자가 많아지면 화면 전체가 흐려 보인다. 세 단계 모두 `bg`·`surface`·`surface-sunken` 위에서 4.5:1 이상이다. 꺼진 요소만 `text-disabled`를 쓴다.
- 화면의 대부분은 회색이다. 바탕·면·선·글자가 모두 `neutral-*`에서 오고, 색은 상태와 브랜드 표시에만 남긴다.
- `accent`(검정)는 주 동작 색이다. 주 단추·탭 밑줄·진행 막대에 쓴다. 켜진 체크박스·라디오·스위치는 `accent`가 아니라 아래 `check-fill` 자리다. 링크와 선택된 탭 글자는 `accent-text`(본문과 같은 잉크)이고, 글 안의 링크는 밑줄로 구분한다. 메뉴 항목·목록 행·사이드바·카드·타일처럼 덩어리째 눌리는 링크는 `<a>`여도 밑줄을 긋지 않는다. 생김새(바탕·테두리·올렸을 때 바뀜)가 이미 눌린다고 말하기 때문이다. 선택된 행·메뉴 항목의 바탕은 회색 `accent-soft`다.
- `key`(체리 캔디 #E64885, `oklch(64% 0.199 1)`)는 브랜드 키 컬러다. 면을 칠하지 않고, 회색 화면에서 **시선이 가야 할 강조 포인트**에만 켠다:
  - 진행 막대(`cherrie-progress`), 선택된 탭·상단 메뉴의 밑줄, 사이드바·하단 메뉴에서 지금 있는 곳의 아이콘
  - 개수 배지(`cherrie-badge--count`), 새 소식 점(`cherrie-status-dot--key`)
  - 차트 하나에 한 곳. 비교 계열이 함께 있을 때의 지금 계열(가계부의 이번 달 선, 비교 계열은 회색), 또는 막대 하나(오늘·선택된 막대, `Chart`의 `highlight`)다. 계열이 하나뿐인 막대·선 차트와 스파크라인은 `data-1`로 그린다. 막대 30개나 선 전체를 체리로 칠하면 화면이 진해진다
  - 할인율·혜택 숫자 같은 한두 글자 강조(`key-text`)
  - 상세 화면에 하나뿐인 결정적 동작의 키 단추(`cherrie-btn--key`) — 「결제하기」「가입하기」 정도. 목록·설정·폼의 주 단추는 검정이다.
- **체리는 한 화면 세 자리까지다.** 지금 위치(메뉴 아이콘·탭 밑줄) 하나, 차트 한 점 하나, 결정 단추나 개수 배지 하나다. 네 번째 자리가 필요해 보이면 그중 덜 중요한 것을 회색이나 잉크로 내린다. 예를 들어 탭 안 개수 배지는 중립 회색 원이다. 탭 넷의 개수가 모두 체리면 밑줄과 합쳐 다섯 자리가 된다.
- 체리를 넓은 면·제목·본문 글자·카드 바탕·주 단추·장식·선택 표시에 칠하지 않는다. 한 화면에서 키 컬러가 여러 곳에 보여도 하나하나는 작은 표시여야 한다.
- `key`와 `danger`는 색상각(oklch hue)이 30도 이상 떨어져야 한다. 더 가까우면 개수 배지·진행 막대 같은 키 컬러 표시가 오류로 읽힌다. `python3 scripts/brand.py`가 두 테마에서 이 간격을 재고, 30도 미만이면 `tokens.json`을 고치지 않고 종료 코드 1로 끝낸다(`--force`로만 넘긴다). `check_contrast.py`도 같은 간격을 잰다. 기본 스타일은 두 테마 모두 32도 떨어져 있다.
- **소비자 화면 프리셋.** 상점·가입처럼 손님이 보는 화면 묶음은 최상위 요소에 `data-preset="consumer"`를 달 수 있다. 그 안에서만 `accent`·`accent-hover`·`accent-pressed`가 `key-solid` 계열로, `text-on-accent`가 `text-on-key`로 바뀌어 주 단추가 체리 면이 된다. `accent-soft`·`accent-text`·`focus-ring`은 회색·잉크 그대로다. 선택 표시 짝 `check-fill`·`check-mark`도 바꾸지 않는다. 그래서 프리셋 안에서도 켜진 체크박스·라디오·스위치와 고른 선택 카드는 잉크다. 기본값은 여전히 검정 주 단추이고, 프리셋은 고객 화면 묶음에만 건다. 업무 화면·설정·폼에 걸면 체리가 화면 곳곳의 주 단추를 칠해 위의 「작은 표시」 규칙이 깨진다. 샘플에서는 `examples/sample-site/store`만 이 프리셋을 쓴다.
- **선은 두 단계다.** 묶기만 하는 상자(표·카드·목록)는 바깥 틀에 `border`, 그 안의 행 사이에 한 단계 옅은 `border-subtle`을 쓴다. 회색 사이드(`bg-side`)와 떠 있는 면(`surface-raised`: 팝오버·메뉴·대화상자·서랍·시트) 위에서는 `border-subtle`이 바탕에 묻히므로 안쪽 선도 `border`다. 언제나 들어가는 바탕 CSS(`00-base.css`)가 그 안에서 `--cherrie-border-subtle`을 `--cherrie-border`로 덮어 둔다. 그래서 `--pick`으로 `AppShell` 없이 만든 묶음에도 이 덮기가 들어간다.
- **누르거나 입력하는 요소의 테두리는 옅은 `control-border` 하나다.** 입력 칸·선택 상자·보조 단추·거르기 칩·토글·「+N」이 같은 선을 쓴다. 한 줄에 입력 칸과 단추가 나란히 있을 때 테두리 색이 갈리지 않는다. 마우스를 올리면 한 단계 진한 `border-hover`(밝은 테마 74%), 포커스는 포커스 윤곽이다. 분할 선택(`SegmentedControl`) 틀은 선 없이 옅은 바탕(`surface-sunken`)으로만 묶고, 옆 띠·사이드바·움푹한 면 위에서는 한 단계 진한 `surface-pressed`를 쓴다(`cherrie-segmented--on-sunken`).
- **조작 요소 테두리를 3:1 로 진하게 두지 않는다.** `control-border`는 `border-strong`과 같은 옅은 회색(밝은 테마 86%, 어두운 테마 46%)이다. 사용자 결정에 따른 예외다 — 이유는 `docs/decisions.md` 「조작 요소 테두리를 3:1 로 두지 않는다」. 그래서 입력 칸의 평소 경계는 3:1 이 되지 않는다. 칸이 어디 있는지는 이름표·칸 안 글자·칸 바탕(`surface`)이 함께 알린다. **평소 경계는 WCAG 1.4.11 을 채우지 않는다. 사용자 결정에 따른 예외다.** hover 선은 손가락 화면·키보드 사용자에게 생기지 않으므로 이 예외를 메우지 못한다. 그래서 hover 선도 3:1 로 진하게 두지 않는다(74%, 흰 바탕과 2.31:1). 포커스 때 테두리(`accent`)·윤곽(`focus-ring`)은 3:1 이상이다. 체크박스·라디오·스위치·슬라이더 손잡이·선택 카드 표식·RowList 표식처럼 테두리가 곧 모양인 표식은 `check-border`로 3:1 을 지킨다.

  | 토큰 | 쓰는 곳 | 대비 |
  | --- | --- | --- |
  | `border-subtle` | 묶음 안의 선: 표 행 사이·목록 구분선·차트 격자선·요약 칸 사이. `bg-side`·`surface-raised` 위에서는 `border`를 쓴다 | 요구 없음. `border`와 값이 같으면 `check_contrast.py`가 실패한다 |
  | `border` | 묶음의 경계: 카드·표 바깥 틀·표 머리 아래 선 | 요구 없음 |
  | `border-strong` | `border`보다 진한 구분선 | 요구 없음(장식에 가까운 선) |
  | `control-border` | 누르거나 입력하는 모든 요소: 입력 칸·선택 상자·OTP·숫자 입력 칸·보조 단추·칩·토글·「+N」·파일 올리기 점선 | 요구 없음(일부러 옅다, 1.4.11 예외). `border-hover`와 1.4:1 미만이면 `check_contrast.py`가 실패한다(hover 가 안 보인다) |
  | `border-hover` | 포인터가 올라간 조작 요소, 링크 밑줄색 | 바탕과 3:1 을 요구하지 않는다. `control-border`와 1.4:1 이상(hover 가 보이는지) |
  | `check-border` | 꺼진 체크박스·라디오·스위치 트랙·슬라이더 손잡이·선택 카드 표식·RowList 빈 원 | `bg`·`bg-side`·`surface`·`surface-raised`·`surface-sunken` 위 3:1 이상(WCAG 1.4.11) |

  조작 요소 테두리를 `border-strong`으로 칠하지 않는다. 지금은 두 값이 같지만 하는 일이 다르다. `check_contrast.py`는 `check-border`의 3:1과, 포커스 윤곽(`focus-ring`)의 모든 바탕 위 3:1, 포커스 때 테두리(`accent`)의 hover 바탕을 뺀 모든 바탕 위 3:1을 검사한다. hover 선은 「hover 가 보이는지」(`control-border`와 1.4:1)만, 분할 선택 틀은 「놓인 바탕과 다른 색인지」만 따로 본다.
- 선택 표시(켜진 체크박스·라디오·스위치, 고른 선택 카드)는 `check-fill` 바탕에 `check-mark` 모양이다. 두 테마 모두 잉크(밝은 테마 검정, 어두운 테마 흰색)이고 프리셋이 바꾸지 않는다. 그래서 `consumer` 프리셋에서 주 단추가 체리가 되어도 선택 표시는 잉크로 남는다. `check_contrast.py`가 모든 테마·프리셋에서 `check-mark`/`check-fill`과 `check-fill`/`bg` 3:1을 재고, 프리셋이 이 둘을 바꾸면 실패한다.
- 차트 색은 하는 일로 고른다. 계열 구분은 `data-1`~`data-8`을 이 순서대로 고정해 쓰고(필터로 계열이 줄어도 남은 계열의 색은 바뀌지 않는다), 아홉째부터는 `data-other`(회색 「기타」)로 묶는다. 크기는 한 색상의 `data-seq-1`~`5`, 양·음은 `data-div-neg`·`data-div-mid`·`data-div-pos`. 상태 색(`success` 등)을 차트 계열로 쓰지 않는다. 이 팔레트는 dataviz 스킬의 검증된 기본값이며, 색만으로 계열을 구분하지 않도록 범례와 직접 라벨을 함께 둔다(자세히는 `Chart`).
- **차트 막대는 가볍게 그린다.** `Chart`의 그리기 상수는 끝 모서리 R 2px, 막대 폭 상한 CAP 20px, 칸 대비 막대 비율 band 0.6이다. 그렇게 잰 막대가 8px보다 가늘면 band 0.7, R 0으로 그리고 막대에 `is-thin`을 단다. 390px에서 30일 막대도 모두 그린다. 격자선은 `border-subtle`이다.
- **집계가 끝나지 않은 구간(partial)은 계열 색을 지킨다.** `spec.partialFrom`이나 행의 `partial: true`가 붙은 막대는 계열 색 30%를 면 색에 섞은 채움에 계열 색 1.5px 테두리다. `is-thin` 막대는 테두리 없이 55% 채움이다. 선은 점선, 점은 속이 빈 원이다. 체리는 그 막대가 `highlight`일 때만 나온다.
- **차트의 상태는 글자 라벨로 알린다.** 예산을 넘은 분류처럼 상태가 있는 막대도 색을 바꾸지 않는다. 행에 `note`·`tone`을 주면 값 라벨 뒤에 「 · 예산 넘음」이 tone 글자색(`danger-text` 등)으로 붙는다. 상태 색을 차트 계열로 쓰지 않는다는 위 규칙은 그대로다.

## 상태 색 — 색 하나에 뜻 하나

| 상태 | 진한 색(아이콘·점·테두리) | 옅은 바탕 | 글자 | 뜻 |
| --- | --- | --- | --- | --- |
| success | `success` | `success-soft` | `success-text` | 끝났다·정상이다 |
| info | `info` | `info-soft` | `info-text` | 진행 중이다·알아 두면 좋다 |
| warning | `warning` | `warning-soft` | `warning-text` | 누군가의 답·확인을 기다린다·곧 문제가 된다 |
| danger | `danger` | `danger-soft` | `danger-text` | 막혔다·실패했다·되돌릴 수 없다 |
| 중립 | `text-3` | `surface-sunken` | `text-2` | 시작 전·꺼짐·판단할 수 없음 |

- 자리마다 낱말이 달라도(완료·반영됨·성공) 뜻이 같으면 같은 상태 색을 쓴다. 제품은 낱말을 상태에 놓는 대응표를 하나 갖는다.
- 상태 색은 브랜드 색을 따라 바뀌지 않는다. 브랜드가 빨강이어도 `danger`는 그대로다.
- 색만으로 상태를 말하지 않는다. 낱말이나 아이콘이 늘 같이 간다(`Badge`, `Alert`, `Toast`).
- 분류(종류·출처·부서)는 상태가 아니다. 상태 색 대신 테두리만 있는 중립 `Tag`로 그린다. 같은 색이 상태로 읽히기 때문이다.
- 상태 색은 두 벌이다. 점·아이콘·테두리처럼 작은 표식은 진한 색(`success` …), 누적 막대 칸처럼 면적이 있는 표식은 채도를 낮춘 채움 색(`success-fill`·`info-fill`·`warning-fill`·`danger-fill`)이다. 진한 색을 넓게 칠하면 여러 칸이 이어질 때 화면이 시끄러워진다. 채움 색도 `surface` 위 3:1 이상이다.
- 상태를 더 나눠야 하면(예: 「이번 범위 밖」) 새 색을 만들지 말고 기존 색에 모양(빗금·속 빈 점)을 더한 변형으로 만든다.

## 토큰

이 쪽 묶음의 토큰 115개다. CSS 에서는 `var(--cherrie-<이름>)`으로 읽는다. 원천은 <https://cherrie-labs.github.io/cherrie-ui/tokens.json>.

| 토큰 | 값 | 쓰임 |
| --- | --- | --- |
| `neutral-0` | `oklch(100% 0 0)` | 원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 흰색. 밝은 테마의 `bg`·`surface`, 어두운 테마의 `text-on-accent`가 이 값을 가리킨다. |
| `neutral-50` | `oklch(98.6% 0.002 260)` | 원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 밝은 테마의 `bg-subtle`·어두운 테마의 `text`. |
| `neutral-100` | `oklch(96% 0.003 260)` | 원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 밝은 테마의 `surface-sunken`·`surface-hover`·`accent-soft`. 흰 바탕과 1.12:1 로, 고른 칸·움푹한 칸이 흰 면과 상태 면 대비 하한(1.1:1)을 넘는다(97.2%는 1.08:1 이라 고른 칩·꺼진 칸이 흰 면과 거의 같아 보였다). |
| `neutral-200` | `oklch(92.5% 0.004 260)` | 원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 밝은 테마의 `border`·`surface-pressed`. |
| `neutral-300` | `oklch(86% 0.005 260)` | 원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 밝은 테마의 `border-strong`·`control-border`, 어두운 테마의 `text-2`. |
| `neutral-400` | `oklch(64.5% 0.01 260)` | 원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 밝은 테마의 `text-disabled`, 어두운 테마의 `border-hover`. |
| `neutral-500` | `oklch(51% 0.01 260)` | 원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 밝은 테마의 `text-3`. |
| `neutral-600` | `oklch(46% 0.012 260)` | 원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 어두운 테마의 `border-strong`·`control-border`·`text-disabled`. |
| `neutral-700` | `oklch(42% 0.012 260)` | 원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 어두운 테마의 `control-track`·`control-selected`, 밝은 테마의 `accent-pressed`. |
| `neutral-750` | `oklch(36% 0.013 260)` | 밝은 테마의 보조 글자(`text-2`)와 어두운 테마의 `border`. 본문 잉크(`neutral-900`)와 메타 글자(`neutral-500`) 사이에서 카드 설명·보조 문장이 옅어 보이지 않게 한다. |
| `neutral-800` | `oklch(29% 0.014 260)` | 원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 어두운 테마의 `surface-raised`·`surface-hover`. |
| `neutral-850` | `oklch(24.5% 0.014 260)` | 원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 어두운 테마의 `surface`. |
| `neutral-900` | `oklch(22% 0.012 260)` | 원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 밝은 테마의 `text`, 어두운 테마의 `bg-subtle`·`surface-sunken`. |
| `neutral-950` | `oklch(16% 0.01 260)` | 원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 어두운 테마의 `bg`, 밝은 테마의 `tooltip-bg`. |
| `brand-50` | `oklch(97.5% 0.016 1)` | 원시 브랜드 색(기본 스타일: 체리 캔디). 제품마다 이 열 단계만 바꾼다 — 400이 키 컬러이고, 400이 `neutral-950` 위 4.5:1, 500이 흰 글자와 4.5:1, 600이 흰 바탕 위 4.5:1을 넘게 고른다. 단계 사이를 잇는 값. |
| `brand-100` | `oklch(94.0% 0.036 1)` | 원시 브랜드 색(기본 스타일: 체리 캔디). 제품마다 이 열 단계만 바꾼다 — 400이 키 컬러이고, 400이 `neutral-950` 위 4.5:1, 500이 흰 글자와 4.5:1, 600이 흰 바탕 위 4.5:1을 넘게 고른다. 단계 사이를 잇는 값. |
| `brand-200` | `oklch(87.0% 0.080 1)` | 원시 브랜드 색(기본 스타일: 체리 캔디). 제품마다 이 열 단계만 바꾼다 — 400이 키 컬러이고, 400이 `neutral-950` 위 4.5:1, 500이 흰 글자와 4.5:1, 600이 흰 바탕 위 4.5:1을 넘게 고른다. 단계 사이를 잇는 값. |
| `brand-300` | `oklch(77.0% 0.135 1)` | 원시 브랜드 색(기본 스타일: 체리 캔디). 제품마다 이 열 단계만 바꾼다 — 400이 키 컬러이고, 400이 `neutral-950` 위 4.5:1, 500이 흰 글자와 4.5:1, 600이 흰 바탕 위 4.5:1을 넘게 고른다. 어두운 테마의 `key-text`. |
| `brand-400` | `oklch(64.0% 0.199 1)` | 원시 브랜드 색(기본 스타일: 체리 캔디). 제품마다 이 열 단계만 바꾼다 — 400이 키 컬러이고, 400이 `neutral-950` 위 4.5:1, 500이 흰 글자와 4.5:1, 600이 흰 바탕 위 4.5:1을 넘게 고른다. **키 컬러 체리 캔디(#E64885)**. 두 테마의 `key`. |
| `brand-500` | `oklch(59.0% 0.211 1)` | 원시 브랜드 색(기본 스타일: 체리 캔디). 제품마다 이 열 단계만 바꾼다 — 400이 키 컬러이고, 400이 `neutral-950` 위 4.5:1, 500이 흰 글자와 4.5:1, 600이 흰 바탕 위 4.5:1을 넘게 고른다. 두 테마의 `key-solid`. |
| `brand-600` | `oklch(51.0% 0.189 1)` | 원시 브랜드 색(기본 스타일: 체리 캔디). 제품마다 이 열 단계만 바꾼다 — 400이 키 컬러이고, 400이 `neutral-950` 위 4.5:1, 500이 흰 글자와 4.5:1, 600이 흰 바탕 위 4.5:1을 넘게 고른다. 밝은 테마의 `key-text`, 두 테마의 `key-solid-hover`. |
| `brand-700` | `oklch(44.0% 0.165 1)` | 원시 브랜드 색(기본 스타일: 체리 캔디). 제품마다 이 열 단계만 바꾼다 — 400이 키 컬러이고, 400이 `neutral-950` 위 4.5:1, 500이 흰 글자와 4.5:1, 600이 흰 바탕 위 4.5:1을 넘게 고른다. 단계 사이를 잇는 값. |
| `brand-800` | `oklch(36.0% 0.130 1)` | 원시 브랜드 색(기본 스타일: 체리 캔디). 제품마다 이 열 단계만 바꾼다 — 400이 키 컬러이고, 400이 `neutral-950` 위 4.5:1, 500이 흰 글자와 4.5:1, 600이 흰 바탕 위 4.5:1을 넘게 고른다. 단계 사이를 잇는 값. |
| `brand-900` | `oklch(28.0% 0.095 1)` | 원시 브랜드 색(기본 스타일: 체리 캔디). 제품마다 이 열 단계만 바꾼다 — 400이 키 컬러이고, 400이 `neutral-950` 위 4.5:1, 500이 흰 글자와 4.5:1, 600이 흰 바탕 위 4.5:1을 넘게 고른다. 단계 사이를 잇는 값. |
| `bg` | 밝음 `oklch(100% 0 0)` · 어두움 `oklch(16% 0.01 260)` | 페이지 바탕. 그 위 글자는 `text`·`text-2`·`text-3`. |
| `bg-subtle` | 밝음 `oklch(98.6% 0.002 260)` · 어두움 `oklch(22% 0.012 260)` | 페이지의 두 번째 바탕(사이드바·설정 화면 바깥). 그 위 글자는 `text`·`text-2`·`text-3`. |
| `bg-side` | 밝음 `oklch(96.6% 0.004 260)` · 어두움 `oklch(22% 0.012 260)` | 앱 틀 사이드 영역 바탕. 본문 `bg`와 선 없이 면으로 가른다. 밝은 테마는 흰 본문보다 어둡고(1.10:1), 어두운 테마는 본문보다 밝다(`neutral-900`, 1.12:1 — 18.5%일 때는 1.04:1 이라 사이드와 본문이 한 면으로 보였다). 그 위 글자는 `text`·`text-2`·`text-3`, 지금 항목은 `surface-raised`(밝은 테마 흰 면, 어두운 테마 `neutral-800`으로 옆 띠와 1.23:1)에 `shadow-sm`과 1px `border` 고리. |
| `bg-side-hover` | 밝음 `oklch(93.5% 0.005 260)` · 어두움 `oklch(24.5% 0.014 260)` | `bg-side` 위 메뉴 항목에 포인터가 올라갔을 때의 바탕. `surface-hover`는 회색 사이드 위에서 거의 안 보여 따로 둔다. `bg-side`와 밝은 테마 1.10, 어두운 테마 1.07(`neutral-850`)로 갈리고 글자도 `text`로 올라간다. `text-2`가 밝은 테마 8.97, 어두운 테마 10.6으로 4.5:1 을 넘는다. 지금 항목 알약(`surface-raised`)보다 옅어야 한다 — 어두운 테마에서 hover 를 26%로 두면 알약(당시 `surface` 24.5%)보다 밝아져 마우스를 올린 항목이 지금 항목보다 눈에 띄었다(`check_contrast`의 SIDE_ORDER). |
| `surface` | 밝음 `oklch(100% 0 0)` · 어두움 `oklch(24.5% 0.014 260)` | 카드·표·입력 칸·패널의 바탕. 그 위 글자는 `text`·`text-2`·`text-3`·`accent-text`. |
| `surface-raised` | 밝음 `oklch(100% 0 0)` · 어두움 `oklch(29% 0.014 260)` | 떠 있는 면(대화상자·메뉴·토스트)의 바탕. 밝은 테마는 그림자로, 어두운 테마는 한 단계 밝은 면으로 띄운다. |
| `surface-sunken` | 밝음 `oklch(96% 0.003 260)` · 어두움 `oklch(22% 0.012 260)` | 움푹한 면(코드 블록·꺼진 스위치 바탕). 꺼진·읽기 전용 입력 칸은 `control-disabled`, 스켈레톤은 `surface-skeleton`. 그 위 글자는 `text`·`text-2`. |
| `surface-hover` | 밝음 `oklch(96% 0.003 260)` · 어두움 `oklch(33% 0.014 260)` | 누를 수 있는 행·고스트 단추에 포인터가 올라갔을 때의 바탕. 어두운 테마에서는 `surface-raised`(떠 있는 면) 위에서도 구분되도록 한 단계 더 밝다. |
| `surface-pressed` | 밝음 `oklch(92.5% 0.004 260)` · 어두움 `oklch(37% 0.014 260)` | 누를 수 있는 행·고스트 단추를 누르고 있는 동안의 바탕. |
| `border` | 밝음 `oklch(92.5% 0.004 260)` · 어두움 `oklch(36% 0.013 260)` | 카드·입력 묶음 틀·표 바깥 틀·표 머리 아래 선처럼 묶음의 경계인 1px 선. 장식 선이라 대비 기준(3:1)을 요구하지 않는다. 묶음 안 행 사이 선은 한 단계 옅은 `border-subtle`이다. 어두운 테마는 `neutral-750`(36%)로 두어 `border-strong`(46%)과 한 단계 갈린다. |
| `border-subtle` | 밝음 `oklch(94.8% 0.003 260)` · 어두움 `oklch(33% 0.013 260)` | 묶음 안의 옅은 선: 표 행 사이·목록 구분선·차트 격자선·요약 칸 사이. 흰 바탕 위 1.16:1로 `border`(1.25:1)보다 한 단계 옅다. `bg-side`·`surface-raised` 위에서는 거의 보이지 않아(밝은 테마 `bg-side` 위 1.05:1) 그 위에서는 `border`를 쓴다. 장식 선이라 3:1 을 요구하지 않는다. |
| `border-strong` | 밝음 `oklch(86% 0.005 260)` · 어두움 `oklch(46% 0.012 260)` | `border`보다 한 단계 진한 구분선. 장식에 가까운 선이라 3:1 을 요구하지 않는다. 누르거나 입력하는 요소의 테두리는 `control-border`다(지금은 두 테마 모두 같은 회색을 가리킨다). 어두운 테마는 `neutral-600`(46%)으로 `border`(36%)보다 밝다. |
| `border-hover` | 밝음 `oklch(74% 0.008 260)` · 어두움 `oklch(64.5% 0.01 260)` | 조작 요소에 포인터가 올라갔을 때의 테두리. 옅은 `control-border`(밝은 테마 86%)보다 한 단계 진해 hover 가 보이는 것이 목적이다(`control-border` 와 1.4:1 이상, check_contrast 의 HOVER_STEPS). 바탕과 3:1 을 요구하지 않는다 — hover 는 손가락 화면·키보드 사용자에게 생기지 않으므로 경계 대비(WCAG 1.4.11)를 대신하지 못한다. 63%(바탕과 3:1)는 평소 테두리 때 「검은 테두리」로 보인다는 의견을 받은 값이라, hover 에서 그 선이 다시 튀지 않게 74%(흰 바탕과 2.31:1)로 내렸다. 링크 밑줄색(Link)·composer·채팅 인용 hover 도 이 값을 쓴다. 어두운 테마는 `neutral-400`(64.5%). |
| `control-track` | 밝음 `oklch(92.5% 0.004 260)` · 어두움 `oklch(42% 0.012 260)` | 조작 요소의 빈 바탕: 슬라이더·진행 막대의 비어 있는 트랙, 꺼진 스위치 바탕. `bg`·`surface` 위에서 1.5:1 안팎으로 보인다(어두운 테마에서 `surface-sunken`은 바탕과 거의 같아 쓰지 않는다). |
| `control-knob` | 밝음 `oklch(100% 0 0)` · 어두움 `oklch(100% 0 0)` | 스위치·슬라이더 손잡이. 두 테마 모두 흰색이라 켜진 `accent` 바탕과 빈 `control-track` 위에서 손잡이로 읽힌다. |
| `control-border` | 밝음 `oklch(86% 0.005 260)` · 어두움 `oklch(46% 0.012 260)` | 누르거나 입력하는 요소의 테두리: 입력 칸·선택 상자·OTP 칸·숫자 입력 칸·보조 단추·칩·토글·「+N」 더보기·파일 올리기 점선. 묶기만 하는 상자는 `border`·`border-subtle`이다. 일부러 옅은 회색(밝은 테마 `neutral-300` 86%, 어두운 테마 `neutral-600` 46%)이라 칸 경계는 바탕과 3:1(WCAG 1.4.11)이 되지 않는다 — 3:1 이 되는 진한 선(63%)은 단추·칸이 검은 테두리처럼 보여 다른 면과 따로 논다는 사용자 의견으로 내렸다. 칸이 어디 있는지는 이름표·안 글자·바탕(`surface`)이 함께 알린다. 평소 경계는 WCAG 1.4.11 을 채우지 않는다 — 사용자 결정에 따른 예외다. 마우스를 올리면 한 단계 진한 `border-hover`, 포커스는 `focus-ring` 윤곽(3:1 이상)이 보인다. 체크박스·라디오·스위치처럼 테두리만으로 모양이 보이는 표식은 `check-border`다. |
| `check-border` | 밝음 `oklch(63% 0.01 260)` · 어두움 `oklch(58% 0.012 260)` | 체크박스·라디오·스위치 트랙·슬라이더 손잡이처럼 테두리가 곧 모양인 표식의 꺼진 윤곽. 입력 칸 틀과 달리 선이 없으면 표식이 보이지 않으므로 WCAG 1.4.11 에 맞춰 `bg`·`bg-side`·`surface`·`surface-raised`·`surface-sunken` 위 3:1 이상이다(밝은 테마 63%: `bg` 3.50, `bg-side` 3.17, `surface-sunken` 3.23. 어두운 테마 58%: `surface-raised` 3.30, `surface` 3.79, `bg` 4.53). |
| `control-selected` | 밝음 `oklch(100% 0 0)` · 어두움 `oklch(42% 0.012 260)` | 세그먼트 컨트롤처럼 같은 틀 안에서 고른 칸의 바탕. 어두운 테마에서는 `surface`보다 두 단계 밝게 두어 틀(`surface-sunken`)과 구분된다. |
| `control-disabled` | 밝음 `oklch(96% 0.003 260)` · 어두움 `oklch(16% 0.01 260)` | 꺼지거나 읽기 전용인 입력 칸의 바탕: 입력 칸·선택 상자·여러 개 고르기·태그 입력·숫자 입력·OTP 칸·기간 입력·메시지 입력. 보통 칸(`surface`)과 두 테마 모두 1.1:1 이상 갈린다(밝은 테마 1.12, 어두운 테마는 한 단계 깊은 `neutral-950`으로 1.20). 어두운 테마의 `surface-sunken`(22%)은 `surface`(24.5%)와 1.07:1 이라 꺼진 칸이 보통 칸과 같아 보여 따로 둔다. 칸 안 태그는 `surface` 바탕으로 띄운다. |
| `surface-skeleton` | 밝음 `oklch(92.5% 0.004 260)` · 어두움 `oklch(36% 0.013 260)` | 불러오는 동안의 자리 표시(Skeleton) 덩어리. 두 테마 모두 `border`와 같은 회색 단계다(밝은 `neutral-200`, 어두운 `neutral-750`). `bg`·`surface`·`surface-raised` 위에서 1.1:1 이상 보이되 내용보다 튀지 않는다(어두운 테마 `surface` 위 1.49, 대화상자·서랍의 `surface-raised` 위 1.30). 한 단계 낮은 `neutral-800`은 `surface-raised`와 같은 값이라 대화상자 안에서 사라지고, `control-track`(42%)은 `surface` 위 1.92:1 로 밝은 테마(1.25)보다 훨씬 튀어 쓰지 않는다. |
| `text` | 밝음 `oklch(22% 0.012 260)` · 어두움 `oklch(98.6% 0.002 260)` | 제목·본문 글자. `bg`·`bg-subtle`·`surface`·`surface-raised`·`surface-sunken`·`accent-soft` 위에서 읽는다. |
| `text-2` | 밝음 `oklch(36% 0.013 260)` · 어두움 `oklch(86% 0.005 260)` | 보조 본문·설명 글자. 표 칸 글자는 `text`다. `bg`·`surface`·`surface-sunken` 위에서 4.5:1 이상. |
| `text-3` | 밝음 `oklch(51% 0.01 260)` · 어두움 `oklch(72% 0.011 255)` | 메타 정보·자리표시 글자·표 머리. `bg`·`surface` 위에서 4.5:1 이상(`surface-sunken` 위에서도). |
| `text-disabled` | 밝음 `oklch(64.5% 0.01 260)` · 어두움 `oklch(46% 0.012 260)` | 꺼진 조작 요소의 글자. 대비 기준에서 빠지는 유일한 글자색이다(WCAG 1.4.3 예외). |
| `text-on-accent` | 밝음 `oklch(100% 0 0)` · 어두움 `oklch(16% 0.01 260)` | `accent` 바탕(주 단추) 위의 글자와 아이콘. 선택 표시 위 체크 모양은 `check-mark`, 위험 단추 글자는 `text-on-danger`다. |
| `accent` | 밝음 `oklch(22% 0.012 260)` · 어두움 `oklch(98.6% 0.002 260)` | 주 동작 색(기본 스타일: 검정). 주 단추 바탕·탭 밑줄·진행 막대. 화면 하나에 주 단추는 하나다. 체크박스·라디오·스위치·선택 카드 같은 선택 표시는 `check-fill`이 맡아, `consumer` 프리셋이 주 단추를 체리로 바꿔도 잉크로 남는다. 브랜드 체리는 `key`가 따로 맡는다. |
| `accent-hover` | 밝음 `oklch(29% 0.014 260)` · 어두움 `oklch(92.5% 0.004 260)` | `accent` 바탕에 포인터가 올라갔을 때. |
| `accent-pressed` | 밝음 `oklch(42% 0.012 260)` · 어두움 `oklch(86% 0.005 260)` | `accent` 바탕을 누르고 있는 동안. |
| `accent-soft` | 밝음 `oklch(96% 0.003 260)` · 어두움 `oklch(29% 0.014 260)` | 선택된 행·선택된 메뉴 항목·내 말풍선의 옅은 바탕(회색). 그 위 글자는 `text`·`accent-text`. |
| `accent-soft-hover` | 밝음 `oklch(92.5% 0.004 260)` · 어두움 `oklch(42% 0.012 260)` | `accent-soft` 바탕에 포인터가 올라갔을 때. |
| `accent-text` | 밝음 `oklch(22% 0.012 260)` · 어두움 `oklch(98.6% 0.002 260)` | 링크·선택된 탭 글자·강조 숫자. 본문과 같은 잉크색이므로 링크는 밑줄로 구분한다. `bg`·`surface`·`accent-soft` 위에서 4.5:1 이상. |
| `check-fill` | 밝음 `oklch(22% 0.012 260)` · 어두움 `oklch(98.6% 0.002 260)` | 선택 표시의 바탕: 켜진 체크박스·라디오·스위치, 슬라이더 채움, 고른 선택 카드·썸네일 테두리. `accent`와 값이 같지만 프리셋이 바꾸지 않는다 — `consumer` 프리셋에서 주 단추가 체리가 되어도 선택 표시는 잉크로 남는다. `bg` 위 3:1 이상. |
| `check-mark` | 밝음 `oklch(100% 0 0)` · 어두움 `oklch(16% 0.01 260)` | `check-fill` 위의 체크 모양과 라디오 점. `text-on-accent`를 따르지 않아 프리셋이 바꿔도 `check-fill`과 짝이 맞는다. `check-fill` 위 3:1 이상. |
| `focus-ring` | 밝음 `oklch(22% 0.012 260)` · 어두움 `oklch(98.6% 0.002 260)` | 키보드 포커스 윤곽선 2px, 오프셋 2px. 주 동작 색과 같은 잉크로, 모든 바탕 위에서 3:1 이상. |
| `key` | 밝음 `oklch(64.0% 0.199 1)` · 어두움 `oklch(64.0% 0.199 1)` | 브랜드 키 컬러(체리 캔디). 시선이 가야 할 강조 포인트에 쓴다: 진행 막대·선택된 탭 밑줄·지금 있는 곳의 아이콘·개수 배지·차트에서 지금(강조) 계열·새 소식 점. 넓은 면·제목·본문 글자·주 단추에는 쓰지 않는다. `bg`·`surface`·`surface-sunken`·`accent-soft` 위 3:1 이상. |
| `key-solid` | 밝음 `oklch(59.0% 0.211 1)` · 어두움 `oklch(59.0% 0.211 1)` | 키 단추(`cherrie-btn--key`)의 바탕. 상세 화면에 하나뿐인 결정적 동작(결제하기·가입하기)에만 쓴다. 목록·설정·폼 등 일반 화면의 주 단추는 `accent`(검정)다. 그 위 글자는 `text-on-key`. |
| `key-solid-hover` | 밝음 `oklch(51.0% 0.189 1)` · 어두움 `oklch(51.0% 0.189 1)` | `key-solid` 바탕에 포인터가 올라갔을 때. |
| `key-solid-pressed` | 밝음 `oklch(44.0% 0.165 1)` · 어두움 `oklch(44.0% 0.165 1)` | `key-solid` 바탕을 누르고 있는 동안. hover(`brand-600`)보다 한 단계 어둡다. 그 위 글자는 `text-on-key`. |
| `text-on-key` | 밝음 `oklch(100% 0 0)` · 어두움 `oklch(100% 0 0)` | `key-solid` 바탕 위의 글자와 아이콘. 4.5:1 이상. |
| `key-text` | 밝음 `oklch(51.0% 0.189 1)` · 어두움 `oklch(77.0% 0.135 1)` | 키 컬러 글자. 할인율·혜택 숫자처럼 한 화면에 한두 군데 있는 짧은 강조에만. `bg`·`surface` 위에서 4.5:1 이상. |
| `focus-ring-danger` | 밝음 `oklch(56% 0.205 33)` · 어두움 `oklch(70% 0.17 33)` | 오류 문맥(`aria-invalid="true"` 칸, 그 칸을 바로 담은 틀, 오류 알림 상자) 안의 포커스 윤곽선. 빨간 테두리 밖에 파란 링이 겹치지 않게 `focus-ring` 대신 쓴다. |
| `success` | 밝음 `oklch(57% 0.15 155)` · 어두움 `oklch(74% 0.16 155)` | 상태 success(성공·완료·정상)의 진한 색. 아이콘·점·막대·테두리에 쓰고 `surface` 위 3:1 이상이다. |
| `success-soft` | 밝음 `oklch(96% 0.04 155)` · 어두움 `oklch(28% 0.05 155)` | 상태 success의 옅은 바탕(배지·알림 상자). 그 위 글자는 `success-text`와 `text`. |
| `success-text` | 밝음 `oklch(45% 0.12 155)` · 어두움 `oklch(85% 0.12 155)` | 상태 success의 글자. `success-soft`·`surface`·`bg` 위에서 4.5:1 이상. |
| `warning` | 밝음 `oklch(68% 0.16 62)` · 어두움 `oklch(80% 0.15 72)` | 상태 warning(주의·기다림·검토 필요)의 진한 색. 아이콘·점·막대·테두리에 쓰고 `surface` 위 3:1 이상이다. |
| `warning-soft` | 밝음 `oklch(96.5% 0.045 80)` · 어두움 `oklch(29% 0.055 70)` | 상태 warning의 옅은 바탕(배지·알림 상자). 그 위 글자는 `warning-text`와 `text`. |
| `warning-text` | 밝음 `oklch(50% 0.13 55)` · 어두움 `oklch(87% 0.11 78)` | 상태 warning의 글자. `warning-soft`·`surface`·`bg` 위에서 4.5:1 이상. |
| `danger` | 밝음 `oklch(56% 0.205 33)` · 어두움 `oklch(70% 0.17 33)` | 상태 danger(막힘·실패·되돌릴 수 없는 동작)의 진한 색. 아이콘·점·막대·테두리에 쓰고 `surface` 위 3:1 이상이다. `danger`는 위험 단추의 바탕도 되며 그 위 글자는 `text-on-danger`, hover·누름은 `danger-hover`·`danger-pressed`. |
| `danger-hover` | 밝음 `oklch(51% 0.2 33)` · 어두움 `oklch(66% 0.17 33)` | 위험 단추(`danger` 바탕)에 포인터가 올라갔을 때. `accent` 짝과 같이 밝은 테마는 한 단계 어둡게, 어두운 테마도 한 단계 어둡게 둔다. `text-on-danger`와 밝은 테마 6.34, 어두운 테마 5.79. |
| `danger-pressed` | 밝음 `oklch(46% 0.19 33)` · 어두움 `oklch(62% 0.165 33)` | 위험 단추를 누르고 있는 동안. `danger-hover`보다 한 단계 더 어둡다. `text-on-danger`와 밝은 테마 7.82, 어두운 테마 4.95. |
| `text-on-danger` | 밝음 `oklch(100% 0 0)` · 어두움 `oklch(16% 0.01 260)` | `danger`·`danger-hover`·`danger-pressed` 바탕(위험 단추) 위의 글자와 아이콘. 4.5:1 이상. |
| `danger-soft` | 밝음 `oklch(96% 0.025 33)` · 어두움 `oklch(28% 0.07 30)` | 상태 danger의 옅은 바탕(배지·알림 상자). 그 위 글자는 `danger-text`와 `text`. |
| `danger-text` | 밝음 `oklch(50% 0.19 32)` · 어두움 `oklch(84% 0.1 33)` | 상태 danger의 글자. `danger-soft`·`surface`·`bg` 위에서 4.5:1 이상. |
| `info` | 밝음 `oklch(57% 0.19 272)` · 어두움 `oklch(72% 0.14 272)` | 상태 info(진행 중·안내·새 소식)의 진한 색. 아이콘·점·막대·테두리에 쓰고 `surface` 위 3:1 이상이다. |
| `success-fill` | 밝음 `oklch(64% 0.08 165)` · 어두움 `oklch(66% 0.09 160)` | 상태 success(끝났다)를 넓게 칠하는 채움 색. 누적 막대(`StatusBar`)의 칸·범례 견본처럼 면적이 있는 표식에 쓴다. 점·아이콘용 진한 색보다 채도를 낮춰 여러 칸이 이어져도 화면이 시끄럽지 않다. `surface` 위 3:1 이상이다. |
| `info-fill` | 밝음 `oklch(64% 0.075 250)` · 어두움 `oklch(66% 0.085 250)` | 상태 info(진행 중이다)를 넓게 칠하는 채움 색. 누적 막대(`StatusBar`)의 칸·범례 견본처럼 면적이 있는 표식에 쓴다. 점·아이콘용 진한 색보다 채도를 낮춰 여러 칸이 이어져도 화면이 시끄럽지 않다. `surface` 위 3:1 이상이다. |
| `warning-fill` | 밝음 `oklch(66% 0.12 66)` · 어두움 `oklch(74% 0.11 70)` | 상태 warning(답·확인을 기다린다)를 넓게 칠하는 채움 색. 누적 막대(`StatusBar`)의 칸·범례 견본처럼 면적이 있는 표식에 쓴다. 점·아이콘용 진한 색보다 채도를 낮춰 여러 칸이 이어져도 화면이 시끄럽지 않다. `surface` 위 3:1 이상이다. |
| `danger-fill` | 밝음 `oklch(61% 0.14 33)` · 어두움 `oklch(64% 0.13 33)` | 상태 danger(막혔다)를 넓게 칠하는 채움 색. 누적 막대(`StatusBar`)의 칸·범례 견본처럼 면적이 있는 표식에 쓴다. 점·아이콘용 진한 색보다 채도를 낮춰 여러 칸이 이어져도 화면이 시끄럽지 않다. `surface` 위 3:1 이상이다. |
| `info-soft` | 밝음 `oklch(96% 0.025 272)` · 어두움 `oklch(28% 0.06 272)` | 상태 info의 옅은 바탕(배지·알림 상자). 그 위 글자는 `info-text`와 `text`. |
| `info-text` | 밝음 `oklch(48% 0.2 272)` · 어두움 `oklch(85% 0.08 272)` | 상태 info의 글자. `info-soft`·`surface`·`bg` 위에서 4.5:1 이상. |
| `overlay` | 밝음 `oklch(20% 0.01 260 / 0.22)` · 어두움 `oklch(5% 0 0 / 0.64)` | 대화상자·서랍 뒤를 덮는 막. |
| `tooltip-bg` | 밝음 `oklch(16% 0.01 260)` · 어두움 `oklch(98.6% 0.002 260)` | 툴팁 바탕. 테마와 반대로 뒤집힌다. 그 위 글자는 `tooltip-text`. |
| `tooltip-text` | 밝음 `oklch(98.6% 0.002 260)` · 어두움 `oklch(16% 0.01 260)` | `tooltip-bg` 위의 글자. |
| `data-1` | 밝음 `#2a78d6` · 어두움 `#3987e5` | 차트 계열 1번(파랑). 계열은 이 순서대로 고정해 쓰고 돌려 쓰지 않는다 — 9번째부터는 「기타」(`data-other`)로 묶거나 나눠 그린다. 상태를 뜻하지 않으며 글자색으로 쓰지 않는다. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과). |
| `data-2` | 밝음 `#eb6834` · 어두움 `#d95926` | 차트 계열 2번(주황). 계열은 이 순서대로 고정해 쓰고 돌려 쓰지 않는다 — 9번째부터는 「기타」(`data-other`)로 묶거나 나눠 그린다. 상태를 뜻하지 않으며 글자색으로 쓰지 않는다. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과). |
| `data-3` | 밝음 `#1baf7a` · 어두움 `#199e70` | 차트 계열 3번(청록). 계열은 이 순서대로 고정해 쓰고 돌려 쓰지 않는다 — 9번째부터는 「기타」(`data-other`)로 묶거나 나눠 그린다. 상태를 뜻하지 않으며 글자색으로 쓰지 않는다. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과). 밝은 테마에서 흰 바탕 위 3:1 미만이라 직접 라벨이나 표 보기를 함께 둔다. |
| `data-4` | 밝음 `#eda100` · 어두움 `#c98500` | 차트 계열 4번(노랑). 계열은 이 순서대로 고정해 쓰고 돌려 쓰지 않는다 — 9번째부터는 「기타」(`data-other`)로 묶거나 나눠 그린다. 상태를 뜻하지 않으며 글자색으로 쓰지 않는다. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과). 밝은 테마에서 흰 바탕 위 3:1 미만이라 직접 라벨이나 표 보기를 함께 둔다. |
| `data-5` | 밝음 `#e87ba4` · 어두움 `#d55181` | 차트 계열 5번(자홍). 계열은 이 순서대로 고정해 쓰고 돌려 쓰지 않는다 — 9번째부터는 「기타」(`data-other`)로 묶거나 나눠 그린다. 상태를 뜻하지 않으며 글자색으로 쓰지 않는다. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과). 밝은 테마에서 흰 바탕 위 3:1 미만이라 직접 라벨이나 표 보기를 함께 둔다. |
| `data-6` | 밝음 `#008300` · 어두움 `#008300` | 차트 계열 6번(초록). 계열은 이 순서대로 고정해 쓰고 돌려 쓰지 않는다 — 9번째부터는 「기타」(`data-other`)로 묶거나 나눠 그린다. 상태를 뜻하지 않으며 글자색으로 쓰지 않는다. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과). |
| `data-7` | 밝음 `#6250d6` · 어두움 `#9085e9` | 차트 계열 7번(보라). 계열은 이 순서대로 고정해 쓰고 돌려 쓰지 않는다 — 9번째부터는 「기타」(`data-other`)로 묶거나 나눠 그린다. 상태를 뜻하지 않으며 글자색으로 쓰지 않는다. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과). |
| `data-8` | 밝음 `#e34948` · 어두움 `#e66767` | 차트 계열 8번(빨강). 계열은 이 순서대로 고정해 쓰고 돌려 쓰지 않는다 — 9번째부터는 「기타」(`data-other`)로 묶거나 나눠 그린다. 상태를 뜻하지 않으며 글자색으로 쓰지 않는다. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과). |
| `data-other` | 밝음 `#8a8d93` · 어두움 `#6b6f76` | 차트의 「기타」 묶음. 계열 색이 아니라 회색이다 — 계열 순서에 넣지 않는다. |
| `data-seq-1` | 밝음 `#86b6ef` · 어두움 `#86b6ef` | 순서형(크기) 색 1단계 — 한 색상(파랑) 안에서 옅은 것→진한 것. 히트맵·단계 막대처럼 값의 크기를 칠할 때. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과). |
| `data-seq-2` | 밝음 `#5598e7` · 어두움 `#6da7ec` | 순서형(크기) 색 2단계 — 한 색상(파랑) 안에서 옅은 것→진한 것. 히트맵·단계 막대처럼 값의 크기를 칠할 때. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과). |
| `data-seq-3` | 밝음 `#2a78d6` · 어두움 `#3987e5` | 순서형(크기) 색 3단계 — 한 색상(파랑) 안에서 옅은 것→진한 것. 히트맵·단계 막대처럼 값의 크기를 칠할 때. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과). |
| `data-seq-4` | 밝음 `#1c5cab` · 어두움 `#256abf` | 순서형(크기) 색 4단계 — 한 색상(파랑) 안에서 옅은 것→진한 것. 히트맵·단계 막대처럼 값의 크기를 칠할 때. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과). |
| `data-seq-5` | 밝음 `#104281` · 어두움 `#184f95` | 순서형(크기) 색 5단계 — 한 색상(파랑) 안에서 옅은 것→진한 것. 히트맵·단계 막대처럼 값의 크기를 칠할 때. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과). |
| `data-div-neg` | 밝음 `#eb6834` · 어두움 `#d95926` | 발산형(양·음) 차트의 음의 극(주황). 가운데는 `data-div-mid`. |
| `data-div-mid` | 밝음 `#f0efec` · 어두움 `#383835` | 발산형 차트의 가운데(0) 회색. 가운데에 색상을 두지 않는다. |
| `data-div-pos` | 밝음 `#2a78d6` · 어두움 `#3987e5` | 발산형 차트의 양의 극(파랑). |
| `code-bg` | 밝음 `oklch(96% 0.003 260)` · 어두움 `oklch(22% 0.012 260)` | 코드 블록 바탕. 그 위 글자는 `code-*` 전부. |
| `code-text` | 밝음 `oklch(22% 0.012 260)` · 어두움 `oklch(98.6% 0.002 260)` | 코드의 기본 글자(변수·괄호). `code-bg` 위 4.5:1 이상. |
| `code-comment` | 밝음 `oklch(50% 0.01 260)` · 어두움 `oklch(70% 0.012 260)` | 주석. `code-bg` 위 4.5:1 이상. |
| `code-keyword` | 밝음 `oklch(48% 0.17 300)` · 어두움 `oklch(78% 0.12 300)` | 예약어(if·return·const). 보라. |
| `code-string` | 밝음 `oklch(47% 0.1 150)` · 어두움 `oklch(80% 0.12 150)` | 문자열. 초록. |
| `code-number` | 밝음 `oklch(50% 0.13 50)` · 어두움 `oklch(80% 0.11 60)` | 숫자·상수·불리언. 주황. |
| `code-function` | 밝음 `oklch(47% 0.15 255)` · 어두움 `oklch(78% 0.11 250)` | 함수·메서드 이름. 파랑. |
| `code-type` | 밝음 `oklch(46% 0.1 200)` · 어두움 `oklch(80% 0.09 195)` | 타입·클래스·태그 이름. 청록. |
| `code-line-highlight` | 밝음 `oklch(95% 0.03 260)` · 어두움 `oklch(30% 0.05 260)` | 강조한 줄의 바탕. |
| `code-added-bg` | 밝음 `oklch(95% 0.04 155)` · 어두움 `oklch(30% 0.05 155)` | diff 에서 더한 줄 바탕. 줄 앞 + 표시는 `success-text`. |
| `code-removed-bg` | 밝음 `oklch(95% 0.03 25)` · 어두움 `oklch(30% 0.06 25)` | diff 에서 지운 줄 바탕. 줄 앞 - 표시는 `danger-text`. |

## 관련

- README가 `docs/foundations/color.md`를 부르는 부품: [Combobox](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Combobox.md), [DateInput](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/DateInput.md), [DateRangeInput](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/DateRangeInput.md), [DateTimeInput](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/DateTimeInput.md), [MultiSelect](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/MultiSelect.md), [NumberInput](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/NumberInput.md), [Select](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Select.md), [TagInput](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/TagInput.md), [TextField](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/TextField.md), [TimeInput](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/TimeInput.md), [Chart](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Chart.md)
- 다른 기초 규칙: [글자](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/type.md), [간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md), [모서리](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/radius.md), [그림자](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/shadow.md), [움직임](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/motion.md), [아이콘](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/icons.md), [레이아웃](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/layout.md), [접근성](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/accessibility.md)
- 원칙: [원칙](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/principles.md) · 시작하기: [시작하기](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/getting-started.md)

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
