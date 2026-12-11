# 글자

Cherrie 기초 규칙. 문서 사이트 「글자」 쪽(`foundations-type.html`)의 규칙 글이다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/foundations-type.html>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/docs/foundations/type.md>, <https://cherrie-labs.github.io/cherrie-ui/tokens.json>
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

`docs/foundations/type.md` 그대로다.

## 글자

- 세 역할이다. 제목·큰 숫자는 `font-display`(`display-lg`, `display`, `heading-*`), 본문은 `font-sans`(Pretendard), 코드는 `font-mono`(IBM Plex Mono, `code`)다. 자릿수를 맞추는 숫자(`numeric`)는 고정폭 글꼴이 아니라 본문 글꼴에 `tabular-nums`를 켠 것이다. `cherrie-type-numeric` 클래스는 `tabular-nums`까지 입히지만, `font: var(--cherrie-type-numeric)` 축약은 `font-variant-numeric`을 담지 못한다. 그래서 부품·제품 CSS에서 축약을 쓰면 `font-variant-numeric: tabular-nums`를 따로 단다. 표지 글자(`overline`)는 한글이므로 본문 글꼴로 쓴다. 고정폭 글꼴에는 한글이 없어 한글 문장에 쓰면 낱말 사이가 벌어진다. 그래서 `mono` 스택은 한글이 나오면 Pretendard → Apple SD Gothic Neo → Malgun Gothic 순으로 받는다. 그래도 빈칸은 고정폭 글꼴의 넓은 빈칸이라 낱말 사이가 벌어져 보인다. 한글 문장(폼 값 결과 줄, 이벤트 기록, 안내)은 `mono`로 쓰지 않고 본문 글꼴에 `tabular-nums`를 켠다. 코드 속 주석의 한글만 `mono`다.
- **제목 굵기는 크기로 정한다.** 20px 이상 제목은 700, 15~17px 제목과 요약 숫자는 600, 라벨·캡션은 500, 본문은 400이다. 650처럼 중간 굵기는 쓰지 않는다. 대체 글꼴(Apple SD Gothic Neo, Malgun Gothic)에 그런 굵기가 없다.
- 스타일은 아래 표에서 고른다. 새 크기는 밀도 역할 표(`tokens.json`의 `density.roles`)에 그 크기가 들어갈 자리가 있을 때만 더한다. `title-lg`·`body-xl`이 그렇게 더한 것이다. 크기·줄 높이는 px이다. 「좁은 폭」은 640px 미만 화면이다. 「…만」이라고 적은 칸은 토큰 값은 그대로이고 그 클래스만 바뀐다.

  | 스타일 | 크기/줄 높이 | 굵기 | 좁은 폭 | 쓰는 곳 |
  | --- | --- | --- | --- | --- |
  | `display-lg` | 56/64 | 700 | 31/38(`display`의 좁은 폭 값과 같다) | 랜딩 첫 제목. 한 화면에 하나 |
  | `display` | 36/44 | 700 | 31/38 | 답 숫자를 담은 화면 제목(「오늘 출고할 주문 9건」) |
  | `heading-1` | 26/32 | 700 | 24/32 | 화면 제목 h1, 상품 이름 |
  | `heading-2` | 20/28 | 700 | 18/26 600, 자간 -0.01em | 대화상자·서랍·시트 제목, 랜딩 절 제목 |
  | `heading-3` | 16/24 | 600 | 17/24 | 카드 제목, 상단 막대 제목 |
  | `title` | 15/24 | 600 | 15/24 그대로 | 입력 칸 글자, 체크·스위치 라벨, 큰 단추, 목록 상자 항목 |
  | `section-title` | 15/24 | 600 | 17/24 | 절 제목(`cherrie-section__title`), 차트 제목, 알림 제목 |
  | `title-lg` | 17/24 | 600 | 그대로 | 밀도 역할용. `regular`의 절 제목·읽는 글 h3, `spacious`의 카드 제목 |
  | `stat` | `clamp(20px, 13cqi, 28px)`/1.2 | 600 | 같은 식(390px 2열에서 20) | 요약 타일 숫자. `tabular-nums` |
  | `body-xl` | 17/28 | 400 | 그대로 | 밀도 역할용. `spacious`의 읽는 글과 쪽 머리 설명 |
  | `body-lg` | 16/26 | 400 | 그대로 | 읽는 글, 랜딩 소개 문단 |
  | `body` | 14/22 | 400 | 16/24 | 기본 본문 |
  | `body-sm` | 13/20 | 400 | 14/20 | 표 칸, 도움말, 도구 줄 컨트롤 글자, 쌓인 행 메타 줄 |
  | `label` | 14/20 | 500 | 그대로 | 단추·탭·입력 칸 이름 |
  | `label-sm` | 12/16 | 600 | 그대로 | 작은 단추, 사진 위 배지 |
  | `caption`·`overline` | 12/16 | 500 | 그대로 | 시각·메타, 요약 타일 라벨 |
  | `code` | 12.5/18 | 400 | 그대로 | 코드(IBM Plex Mono) |
  | `numeric` | 13/20 | 500 | 그대로 | 자릿수를 맞추는 숫자 |

- **요약 숫자는 제목보다 한 단계 가볍다.** `stat`은 600이고 상한 28px이다. 화면 제목 `display` 36px의 78%라, 요약 타일 숫자가 화면 제목과 겨루지 않는다. 상품 상세의 대표 가격도 이름보다 작게 둔다. 샘플 상점은 가격 22/28 600(좁은 폭 20), 이름 `heading-1` 26(640px 미만 24)이다.
- **좁은 폭에서 절 제목은 본문보다 크다.** 640px 미만에서 본문이 16px로 커지므로 `section-title`·`cherrie-heading--3`·카드 제목은 17/24, 절·서랍 안 소제목은 16/24 600이다. 컨트롤이 빌려 쓰는 `title` 토큰은 바꾸지 않는다. 입력 칸 글자와 단추 글자가 17px로 커지지 않게 하려는 것이다.
- 제품 CSS 는 글자 크기·줄 높이를 숫자로 쓰지 않고 변수로 쓴다. 스타일마다 `--cherrie-type-<이름>-size`·`-line`·`-weight`, 자간이 있는 것(`display-lg`·`display`·`heading-1`~`3`·`stat`)은 `-tracking`, 그리고 한 줄로 쓰는 `--cherrie-type-<이름>`(`<굵기> <크기>/<줄 높이> <글꼴>`)이 있다. 이름은 위 19개 스타일과 같다. `font: var(--cherrie-type-body-sm)` 또는 `font-size: var(--cherrie-type-body-sm-size); line-height: var(--cherrie-type-body-sm-line)`. `font` 축약은 자간을 건드리지 않으니 자간이 있으면 `letter-spacing: var(--cherrie-type-heading-2-tracking)`을 따로 쓴다. 크기와 줄 높이를 서로 다른 스타일에서 섞지 않는다(`-size`는 `body`, `-line`은 `body-sm` 같은 조합 금지). 값은 테마에 따라 바뀌지 않고 `:root`에 있다.
- **좁은 화면(640px 미만)에서는 본문 두 단계와 절 제목(`section-title`)이 커지고, 큰 제목 넷의 값이 바뀐다.** `body`가 14/22에서 16/24로, `body-sm`이 13/20에서 14/20으로, `section-title`이 15/24에서 17/24로 바뀐다. `display`는 31/38, `heading-1`은 24/32, `heading-2`는 18/26 600(자간 -0.01em), `heading-3`은 17/24다(2026-12-07에 `heading.css`의 클래스 규칙에서 토큰으로 올렸다. 경계도 500px에서 599px 하나로 합쳤다). 390px 휴대폰에서 본문은 16px, 표 칸 글자는 14px이다. `:root` 변수는 컨테이너 쿼리로 바꿀 수 없어 화면 폭 `@media (max-width: 639.98px)`로 나눈다. 그래서 넓은 화면 안의 좁은 상자에서는 커지지 않는다. 변수를 읽는 부품은 따로 고치지 않아도 따라온다. 이 일곱 밖의 스타일(`label`·`caption`·`stat` 등)은 미디어 쿼리로 바뀌지 않는다.
- 마크업에서 스타일을 통째로 입히는 클래스는 `cherrie-type-display`, `cherrie-type-heading-1`, `cherrie-type-body`, `cherrie-type-label`, `cherrie-type-code` …처럼 `cherrie-type-` 접두가 붙고 `@layer cherrie` 안에 있다. 값은 위 변수를 읽는다. 제품의 `.title`·`.label`·`.code` 같은 이름과 부딪치지 않는다. 접두 없는 옛 이름(`.title`, `.body` …)은 없앴다. 옛 이름을 쓰던 제품은 마크업을 `cherrie-type-*`로 바꾸거나, 바꾸는 동안 제품 CSS에 `.title { font: var(--cherrie-type-title); }`처럼 필요한 줄만 둔다.
- `hidden` 속성은 부품이 `display`를 정해 둔 곳(`cherrie-alert`·`cherrie-card`·`cherrie-btn`·`cherrie-stack` …)에서도 늘 감춘다(`00-base`의 전역 규칙, 층 안 `!important`). 보이려면 `hidden`을 뗀다. 브라우저 찾기에 열리는 `hidden="until-found"`는 뺀다.
- 한글 본문에는 `word-break: keep-all`(`cherrie-root`가 건다), 제목에는 `text-wrap: balance`. 그 밖의 글에는 `cherrie-root`가 `text-wrap-style: pretty`를 물려, 문단 마지막 줄에 한 어절(「주세요.」)만 남지 않는다.
- **줄바꿈 단위.** 한 덩어리로 읽는 값은 줄 사이에서 갈라지지 않는다. 인라인 코드(`cherrie-prose`의 `code`, `cherrie-code`)는 줄 안 상자라 붙임표(「radius- / md」)에서 꺾이지 않고 통째로 다음 줄로 넘어간다. 줄 폭보다 긴 코드만 안에서 꺾인다. 표 칸 안의 코드·날짜는 아예 꺾지 않는다. 날짜·시각은 `<time>`으로 감싼다(`cherrie-root` 안의 `time`은 한 줄이다). 표의 숫자 칸(`cherrie-table__num`, 「12 / 24」)도 한 줄이다. 주문 번호처럼 붙임표가 든 값은 `cherrie-table__nowrap`. 가운뎃점으로 잇는 메타 줄은 글자 「 · 」로 잇지 않고 항목마다 span 으로 감싸 `cherrie-text--meta`를 단다. 점이 줄 끝에 매달리지 않고, 「담당 / 선이안」처럼 항목이 갈리지 않는다. 문장 속에 이름을 늘어놓을 때(「클래스·속성: `cherrie-btn`, `cherrie-btn--primary`」)는 쉼표로 잇는다. 링크 안 인라인 코드는 링크 밑줄을 그대로 받는다(줄 안 상자라 `text-decoration: inherit`로 잇는다). 칩 바로 뒤에 붙은 쉼표·조사는 칩과 한 덩어리다(`bundle.js`가 `cherrie-code-glue`로 감싼다). 오류 번호는 문장 끝 괄호 「(503).」 대신 「(오류 503).」로 쓰고 「오류」와 숫자 사이는 줄바꿈 없는 빈칸(U+00A0)이다. 화면 검사의 「낱말 안 줄바꿈」·「감긴 마지막 줄」·「줄 끝 가운뎃점」·「빈 들여쓰기 줄」·「링크 밑줄 빠짐」 경고가 이 규칙을 본다.
- 읽는 글의 폭은 본문 칸이 정한다. 글 묶음(`cherrie-prose`·`cherrie-text--prose`·쪽 머리 설명)은 자기 최대 폭을 두지 않고 놓인 칸 끝까지 간다. 한 줄을 짧게 둘 쪽은 칸 자체를 `measure`(680px, 옛 이름 `prose-max`)로 좁힌다(읽는 쪽 `read`의 본문 칸, 가운데 한 열 `data-width="narrow"`, 폭 선 `data-max="text"`). 680px 칸은 16px 글자로 한 줄 약 42자, 줄 번호가 붙은 코드 상자에 약 80자가 들어간다. 줄을 맞추는 숫자는 `tabular-nums`.

## 토큰

이 쪽 묶음의 토큰 22개다. CSS 에서는 `var(--cherrie-<이름>)`으로 읽는다. 원천은 <https://cherrie-labs.github.io/cherrie-ui/tokens.json>.

| 토큰 | 값 | 쓰임 |
| --- | --- | --- |
| `font-sans` | `"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Malgun Gothic", system-ui, sans-serif` |  |
| `font-display` | `"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Malgun Gothic", system-ui, sans-serif` |  |
| `font-mono` | `"IBM Plex Mono", "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Malgun Gothic", ui-monospace, Menlo, monospace` |  |
| `type-display-lg` | fontSize `56px` · lineHeight `64px` · fontWeight `700` · letterSpacing `-0.035em` | 랜딩 첫 제목. 한 화면에 하나만. 640px 미만 화면에서는 좁은 화면의 `display`와 같은 31px / 38px로 내린다. 그래야 390 폭에서 열 자리 숫자·짧은 제목이 한 글자만 다음 줄로 넘어가지 않고, 쪽 제목보다 커지지 않는다. |
| `type-display` | fontSize `36px` · lineHeight `44px` · fontWeight `700` · letterSpacing `-0.03em` | 답 숫자를 담은 화면 제목(「오늘 출고할 주문 9건」)·첫 화면의 큰 숫자. 숫자에는 `tabular-nums`를 켠다. 640px 미만 화면에서는 31px / 38px. |
| `type-heading-1` | fontSize `26px` · lineHeight `32px` · fontWeight `700` · letterSpacing `-0.02em` | 화면 제목 h1. 640px 미만 화면에서는 24px / 32px. |
| `type-heading-2` | fontSize `20px` · lineHeight `28px` · fontWeight `700` · letterSpacing `-0.02em` | 대화상자·서랍 제목, 큰 절 제목. 640px 미만 화면에서는 18px / 26px, 굵기 600, 자간 -0.01em. |
| `type-heading-3` | fontSize `16px` · lineHeight `24px` · fontWeight `600` · letterSpacing `-0.01em` | 카드 제목·상단 바 제목. 640px 미만 화면에서는 17px / 24px(좁은 폭 본문 16px보다 크다). |
| `type-stat` | fontSize `clamp(20px, 13cqi, 28px)` · lineHeight `1.2` · fontWeight `600` · letterSpacing `-0.02em` | 요약 타일 숫자. 타일 폭(컨테이너 쿼리)을 따라 20~28px 사이에서 바뀐다. 제목(700)보다 한 단계 가벼운 600이다. |
| `type-title` | fontSize `15px` · lineHeight `24px` · fontWeight `600` | 입력 칸 글자·체크와 스위치 라벨·큰 단추·목록 상자 항목. 조작 요소가 함께 쓰므로 좁은 폭 값을 두지 않는다. 절 제목은 `section-title`이다. |
| `type-section-title` | fontSize `15px` · lineHeight `24px` · fontWeight `600` | 절 제목·차트 제목·알림 상자 제목. 640px 미만 화면에서는 17px / 24px 로 올려 좁은 폭 본문(16px)보다 작아지지 않는다. |
| `type-title-lg` | fontSize `17px` · lineHeight `24px` · fontWeight `600` | `regular` 밀도의 절 제목·읽는 글 h3, `spacious` 밀도의 카드 제목(밀도 역할 `heading-section`·`heading-prose-3`·`heading-card`). |
| `type-body-xl` | fontSize `17px` · lineHeight `28px` · fontWeight `400` | `spacious` 밀도의 읽는 글과 쪽 머리 설명(밀도 역할 `copy-prose`·`copy-lead`). |
| `type-body-lg` | fontSize `16px` · lineHeight `26px` · fontWeight `400` | 읽는 글(도움말·약관·글 본문). |
| `type-body` | fontSize `14px` · lineHeight `22px` · fontWeight `400` | 기본 본문·입력 칸 글자. 640px 미만 화면에서는 16px / 24px. |
| `type-body-sm` | fontSize `13px` · lineHeight `20px` · fontWeight `400` | 표 셀·도움말·보조 설명. 640px 미만 화면에서는 14px / 20px. |
| `type-label` | fontSize `14px` · lineHeight `20px` · fontWeight `500` | 입력 칸 이름·단추 글자·탭 글자. |
| `type-label-sm` | fontSize `12px` · lineHeight `16px` · fontWeight `600` | 배지·태그·작은 단추 글자. |
| `type-caption` | fontSize `12px` · lineHeight `16px` · fontWeight `500` | 시각·메타 정보·각주. |
| `type-overline` | fontSize `12px` · lineHeight `16px` · fontWeight `500` | 요약 타일 라벨·절 머리 위 작은 글자·메뉴 묶음 이름. 한글 낱말 사이가 벌어지지 않게 본문 글꼴로 쓴다. |
| `type-numeric` | fontSize `13px` · lineHeight `20px` · fontWeight `500` | 표 안 비율·건수·금액처럼 자릿수를 맞추는 숫자. 본문 글꼴에 `tabular-nums`를 켜 숫자 폭을 맞춘다(고정폭 글꼴은 `code`만 쓴다). |
| `type-code` | fontSize `12.5px` · lineHeight `18px` · fontWeight `400` | 인라인 코드·식별자·키 값. |

## 관련

- 다른 기초 규칙: [색](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/color.md), [간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md), [모서리](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/radius.md), [그림자](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/shadow.md), [움직임](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/motion.md), [아이콘](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/icons.md), [레이아웃](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/layout.md), [접근성](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/accessibility.md)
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
