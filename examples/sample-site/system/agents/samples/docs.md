# 잇다 문서

Cherrie 샘플 사이트(분야: 개발 문서, 밀도: `regular`). 일정 알림 라이브러리의 문서. 문서 트리, 코드 탭, API 표, 검색 창을 본다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/samples.html?site=docs>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/docs/README.md>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 쪽

| 쪽 | 공개 주소 |
| --- | --- |
| 설치와 첫 알림 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/docs/index.html |
| 반복 알림과 시간대 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/docs/guide.html |
| API 참조 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/docs/api.html |
| 변경 기록 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/docs/changelog.html |

주로 쓰는 부품: [TreeList](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/TreeList.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md), [CodeBlock](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/CodeBlock.md), [CommandPalette](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/CommandPalette.md), [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md), [Banner](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Banner.md).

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

## `examples/sample-site/docs/README.md`

Cherrie 컴포넌트로 짠 개발 문서 사이트 네 쪽이다. 문서 사이트는 긴 글 속에 코드 상자·표·그림·알림이 섞이고, 위 막대·문서 트리·이 쪽의 목차가 함께 붙어 있다. 이 화면으로 글 스타일(`cherrie-prose`)과 컴포넌트가 맞물릴 때의 어긋남, 긴 코드와 긴 이름, 좁은 폭을 확인한다.

흉내 낸 대상은 가상의 오픈 소스 라이브러리 「잇다」다. 정한 시각에 브라우저 알림이나 메일을 보내는 작은 JS 라이브러리라는 설정이고, 함수·버전·변경 기록은 모두 손으로 지어낸 예시다. 실존 라이브러리의 API를 따라 하지 않는다.

### 여는 법

1. `examples/sample-site/docs/index.html`을 브라우저로 연다. 서버는 필요 없다.

코드 칠하기(highlight.js)와 상태도 배치(ELK), Mermaid 대체 렌더는 CDN에서 불러온다. 오프라인이면 코드는 칠하지 않은 채로, 상태도는 그리지 못한 채로 보인다.

### 화면과 쓰는 컴포넌트

| 파일 | 화면 | 쓰는 컴포넌트 |
| --- | --- | --- |
| 모든 쪽 | 위 막대(문서·API·변경 기록, 문서 검색 단추, 버전 고르기), 왼쪽 문서 트리(묶음 > 쪽 > 쪽 안의 절, 접고 펴기, 지금 쪽을 흰 알약으로 표시, 방향키 이동), 오른쪽 「이 쪽의 목차」(지금 읽는 절 표시, 좁은 폭에서는 본문 위 접힌 한 줄), 쪽 머리의 경로, 이전·다음 쪽, 768px 미만에서 문서 트리 서랍 | TopNav(`--full`), Page(왼쪽 탐색 틀 `cherrie-page-shell`, 읽는 쪽 틀 `data-frame="read"`, 쪽 머리), TableOfContents, TreeList(문서 트리), SidebarNav(서랍 위쪽 메뉴·「샘플 모음」 줄과 틀), Drawer, CommandPalette, Select, Kbd, Breadcrumb, Card(눌리는 카드), Grid, Heading, Banner, Alert, Skeleton, EmptyState, Markdown(`cherrie-prose`) |
| `index.html` | 설치와 첫 알림. npm·pnpm·yarn 탭으로 설치 명령을 바꾸고, 주의(탭을 닫으면 알림이 안 감)와 팁(시간대 붙이기) 알림 상자, 첫 예제 코드 | Tabs, CodeBlock(줄 번호·줄 강조·복사), Alert |
| `guide.html` | 반복 알림과 시간대. 긴 설명, 코드 상자 다섯 개, 아주 긴 한 줄 코드, 서머타임 처리 표, 알림 상태도, 알림이 나가는 길 구조도, 단축키 안내 | CodeBlock, Mermaid(상태도, Cherrie 렌더), Diagram(구조도, 손배치), `cherrie-prose` 표, Kbd, Alert |
| `api.html` | API 참조. 함수 목록 표, 함수별 시그니처·매개변수 표(이름·타입·설명, 기본값은 설명 아래 보조 줄. 긴 타입은 공백에서만 꺾는다)·반환값·예외(표 넷 모두 600px 미만에서 행 목록으로 쌓인다), 「더 이상 쓰지 않음」·새 기능·버전 배지, diff 코드 | Table, Badge, CodeBlock(diff), Link, Badge(고른 버전에 없는 함수는 「2.4에 없음」 배지 하나) |
| `changelog.html` | 변경 기록. 버전마다 변경 줄(종류 태그와 PR 번호), 개발 중 버전, 호환 깨짐 배지, 기여한 사람 아바타, 2.x에서 옮기는 diff | Timeline, Tag, Badge, Avatar(겹친 묶음), CodeBlock(diff) |

겉 틀은 TopNav `--full` 아래 왼쪽 탐색 틀(`cherrie-page-shell`)이고, 본문은 읽는 쪽 틀이다. 탐색 칸은 `side-width`(240) 폭에 `bg-side` 바탕이고, 1440px에서 쪽 제목이 x=272에 선다. 글·표·코드 상자는 `measure`(680)에서 멈추고 「이 쪽의 목차」(TableOfContents)는 그 오른쪽 옆 칸에 붙는다. 쪽 머리에는 경로와 제목·설명만 둔다. 모든 쪽이 `data-density="regular"`다.

### 데이터

| 파일 | 하는 일 |
| --- | --- |
| 각 HTML의 `<template id="doc">` | 쪽 본문. 손으로 쓴 글과 코드다. 불러오기가 끝나면 `app.js`가 꺼내 붙인다 |
| `assets/data/site.js` | 손으로 정한 값: 문서 트리, 쪽 순서, 버전 네 개(3.2 최신 ~ 2.4 지원 종료), 검색 항목 18개 |
| `assets/data/generate.js` | 변경 기록. 버전·날짜·변경 문장은 손으로 적고, 기여한 사람 이름과 PR 번호만 faker(씨앗값 `20261204`)로 흩뿌린다. 기준 시각은 2026-12-04 14:00 KST. 350ms 늦게 응답하고 `error` 시나리오는 실패한다 |
| `assets/shell.js` | 위 막대, 문서 트리(TreeList), 서랍, 검색 팔레트, 경로를 채운다. 트리에서 항목을 고르면(`cherrie-tree-list:select`) 그 쪽이나 절로 간다 |
| `assets/app.js` | 불러오기·오류·다시 시도, 버전 고르기와 옛 버전 띠, 검색 팔레트 항목과 이동, 쪽 머리를 쪽 틀 첫 자리로 옮기고 경로 넣기, 이 쪽의 목차(`Cherrie.get(목차).fromHeadings`), 이전·다음 쪽 |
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
