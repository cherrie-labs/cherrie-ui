# 띄움

Cherrie 샘플 사이트(분야: 개발자용 클라우드 서비스 소개, 밀도: `spacious`). 배포·모니터링·로그를 한 곳에서 하는 개발자용 클라우드 서비스 소개. 제품 화면 모형, 부가 서비스 격자, 어두운 띠, 팀 사례 사진, 코드 탭, 월 요금 계산기, 스크롤 등장이 있다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/samples.html?site=cloud>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/cloud/README.md>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 쪽

| 쪽 | 공개 주소 |
| --- | --- |
| 띄움 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/cloud/index.html |
| 배포 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/cloud/service.html |
| 요금제 | https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/cloud/pricing.html |

주로 쓰는 부품: [TopNav](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/TopNav.md), [Banner](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Banner.md), [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md), [CodeBlock](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/CodeBlock.md), [Stepper](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stepper.md), [NumberInput](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/NumberInput.md), [Accordion](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Accordion.md).

## 이 사이트 스타일로 만들기

1. 위 쪽 가운데 가장 가까운 쪽의 HTML 을 공개 주소에서 받아 마크업을 옮긴다.
2. 쪽 HTML 의 `../../../tokens.css`·`../../../components/bundle.css`·`bundle.js` 줄은 `cherrie.css`·`cherrie.js` 두 줄로 바꾼다(「불러올 파일」).
3. 사이트 스크립트(`assets/*.js`)는 화면 데모용 데이터와 그리기다. 제품 데이터로 바꾸고, 부품 마크업과 클래스는 주로 쓰는 부품의 짝 문서를 따른다.
4. `<html data-density="spacious">`를 그대로 둔다.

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
<html lang="ko" data-theme="light" data-density="spacious">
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

## `examples/sample-site/cloud/README.md`

샘플 모음(`../README.md`)의 하나다. 배포·모니터링·로그를 한 곳에서 하는 개발자용 클라우드 서비스(B2B SaaS)의 소개 사이트를 흉내 냈다. 공지 띠, 가운데 메뉴 상단 막대, 실제 부품으로 짠 제품 화면 모형(배포 목록), 4열 카드 격자, 어두운 띠, 사진 카드, 코드 탭, 월 요금 계산기처럼 정보가 빽빽한 소개 쪽에서 컴포넌트끼리 맞물리는지 본다. 스크롤에 맞춰 구역이 아래에서 떠오르고 숫자가 올라가는 움직임도 이 샘플에서 본다.

회사·팀·요금·전화번호·사업자등록번호·도메인(`ttium.example`)은 모두 예시 데이터다. 배포자 이름과 커밋 번호는 faker(한국어)로 만든다. 씨앗값(`20261204`)과 기준 시각(2026-12-04 금요일 14:00 KST)을 고정해서, 몇 번을 열어도 같은 화면이 나온다.

### 여는 법

1. `examples/sample-site/cloud/index.html`을 브라우저로 연다. 서버는 필요 없다. 코드 색칠(highlight.js)만 CDN에서 받는다. 인터넷이 없으면 색 없이 보인다.

### 화면과 쓰는 컴포넌트

세 쪽 모두 `spacious` 밀도(`<html data-density="spacious">`)에 띠 틀(`cherrie-page data-frame="bands"`)이다. 제품 화면 모형만 `compact` 섬이다. 색은 Cherrie 기본 테마 그대로다.

| 파일 | 화면 | 쓰는 컴포넌트 |
| --- | --- | --- |
| `index.html` | 첫 화면. 예시 안내 줄, 닫을 수 있는 공지 띠(빌드 서버 점검), 가운데 메뉴 상단 막대, 가운데 정렬 첫 띠와 핵심 상품 카드 3개(배포·모니터링·로그, 오른쪽 위 둥근 화살표, 「인기」 배지), 아래쪽이 어두운 띠에 걸친 제품 화면 모형(사이드바·탭·기간 고르기·배포 목록 표: 서비스·환경·커밋·상태·소요 시간·배포자·시각), 부가 서비스 4열 카드 8개(분류 태그 실행·데이터·네트워크·운영), 어두운 띠의 강점 4개(가용성·보안·속도·지원)와 누적 배포 수 큰 숫자, 팀 사례 사진 카드, 공지 목록(「새 글」 표시)과 릴리스 노트·블로그 사진 카드 2개, 마무리 단추 둘, 어두운 바닥글 | TopNav(`--center`), Banner(`--brand`), Drawer(휴대폰 메뉴), Band, Grid, Card(`--interactive`), Badge, Tag, SidebarNav, Tabs, Select, Button, Checkbox, Table, List(`--card`), Skeleton, Alert, EmptyState, AspectRatio |
| `service.html` | 배포 소개. 사진과 첫 띠, 기능 6개 목록, 배포 흐름 5단계(푸시·빌드·미리보기·승인·운영 반영, Stepper와 단계마다 기록 예시 JSON, 이전·다음), CLI·설정 파일(TOML)·CI(YAML)·Node.js·curl 예제 코드 탭, 연동 순서 4단계, 함께 쓰는 상품 사진 카드 3개 | Stepper, Tabs, CodeBlock, Card, AspectRatio, Button |
| `pricing.html` | 요금제. 취미·프로·팀 세 요금제를 묶음(가격·포함 사용량·넘으면·지원)별로 견주는 표, 요금제와 빌드 시간·대역폭을 넣으면 바로 바뀌는 월 요금 계산기(넘은 사용량 요금, 부가세 포함 결제 금액, 더 싼 요금제 안내, 취미 요금제 한도 경고), 자주 묻는 질문 | Table(`cherrie-table__group`·`cherrie-table__sticky`), NumberInput, Select, Alert, MetadataList, Accordion |

### 데이터

| 파일 | 하는 일 |
| --- | --- |
| `../shared/lib/faker-ko-10.6.0.min.js` | faker 한국어판. 제품 모형 표의 배포자 이름·커밋 번호·소요 시간·시각에만 쓴다 |
| `../shared/images.js` | 사진 자리. `business` 묶음 8장(옷걸이·식당·탁자 위 수첩·도로·키보드·책상·모니터·노트북, picsum 고정 번호)을 쓴다 |
| `assets/data/content.js` | 손으로 정한 글. 핵심 상품 3, 부가 서비스 8, 강점 4, 팀 사례 4, 소식 글 2, 공지 5, 요금제 3, 자주 묻는 질문 6 |
| `assets/data/deploys.js` | 제품 모형의 배포 8건. 운영·스테이징·미리보기 환경, 빌드 중 1건·실패 1건·취소 1건, 고른 행 1건 |
| `assets/data/samples.js` | 제품 소개 쪽 기능 목록, 배포 흐름 5단계의 기록 예시, 예제 코드 다섯 벌 |
| `assets/app.js` | 세 쪽이 함께 쓰는 조각: 주소 값 읽기, 금액·시각 글자, 사진 넣기, 가짜 요청(error 상태면 첫 요청이 실패) |
| `assets/shell.js` | 예시 안내 줄, 공지 띠, 상단 막대, 휴대폰 메뉴 서랍, 바닥글을 채운다 |

#### 사진 자리

사진은 모두 `cherrie-aspect`(16:9, 제품 소개 첫 띠만 4:3) 상자 안에 넣는다. 사진을 못 받으면 상자와 그림 아이콘이 그대로 남아 줄이 흐트러지지 않는다.

| 자리 | 사진(`business` 번호) |
| --- | --- |
| 팀 사례 4장 | 패션 커머스 0, 외식 주문 앱 1, 세무 자동화 2, 물류 관제 3 |
| 소식 카드 2장 | 4, 5 |
| 제품 소개 첫 띠 | 6 |
| 함께 쓰는 상품 3장 | 0, 2, 7 |

### 주소로 여는 상태

| 값 | 뜻 |
| --- | --- |
| `?scenario=empty` | 제품 모형 배포 목록이 비고 공지가 없다 |
| `?scenario=error` | 제품 모형 배포 목록 오류, 공지·요금제 표 불러오기 실패. 「다시 불러오기」를 누르면 두 번째 요청은 성공한다 |
| `?scenario=long` | 아주 긴 서비스 이름과 커밋 메시지, 한 시간 넘는 빌드, 긴 공지 제목, 긴 요금제 이름 |
| `service.html?lang=config` | 예제 코드 탭을 설정 파일로 연다. `cli`·`config`·`ci`·`node`·`curl` |
| `service.html?step=4` | 배포 흐름을 4단계(승인)로 연다. 1~5 |
| `pricing.html?plan=team` | 계산기 요금제를 정해 연다. `hobby`·`pro`·`team` |
| `pricing.html?build=12000&band=2000` | 계산기 빌드 시간(분, 0~100,000)과 대역폭(GB, 0~50,000)을 정해 연다 |
| `?motion=off` | 스크롤 움직임을 끈다 |
| `?motion=on` | 자동화 브라우저에서도 움직임을 켠다(움직임 점검용) |

시나리오 값은 화면 안의 링크를 따라가도 유지된다.

### 움직임

움직임은 「아래에서 떠오르기」 하나다. 흐림·크기·회전·시차·스크롤 위치 연동은 없다. `assets/motion-init.js`가 머리에서 `<html class="app-motion">`을 달고, `assets/motion.js`가 스크롤을 본다. 곡선은 토큰 `--cherrie-ease-in-out`이다. 토큰 범위 밖 값(떠오르는 거리 4rem, 길이 1초, 숫자 세기 1.8초)은 `assets/app.css` 「움직임」 절 맨 위에 사이트 속성(`--app-lift-distance`·`--app-lift-duration`·`--app-lift-step`·`--app-hero-delay-*`·`--app-count-duration`)으로 모았다.

| 어디 | 움직임 |
| --- | --- |
| 첫 화면(첫 로드 1회, CSS animation) | 제목이 0.2초 뒤 떠오르고(1초), 1초 뒤 상품 카드 세 장 묶음과 제품 화면 모형 창이 함께 떠오른다 |
| 절 머리와 본문(`data-reveal`) | 화면에 들어오면 한 번 떠오른다(Web Animations, 4rem 아래에서, 1초). 그 뒤 관찰을 끊어 스크롤을 올렸다 내려도 다시 숨지 않는다 |
| 카드 격자(`data-reveal-group`) | 카드가 100ms씩 차례로 떠오른다. 넷째 장부터는 넷째 장과 같이 나와 한 격자에서 늦어지는 것은 최대 300ms다 |
| 누적 배포 수 | 화면에 들어오면 0부터 48,201,377까지 1.8초 동안 한 번 센다(천 단위 쉼표). 화면 읽기 프로그램은 처음부터 끝 값만 읽는다 |
| 공지 띠 닫기 | 높이가 접히며(`--cherrie-duration-quick`) 상단 막대와 본문이 함께 올라온다. Banner의 닫힘 이벤트(`cherrie-banner:dismiss`)를 막고 이 샘플이 접는다 |
| 상단 막대 | 늘 붙어 있고(sticky) 옅은 그림자(`--cherrie-shadow-xs`)를 늘 단다 |
| 대표 상품 카드 | 마우스를 올리면 오른쪽 위 둥근 화살표가 오른쪽으로 4px 미끄러진다 |
| 부가 서비스 카드 | 마우스를 올리면 그림자(`--cherrie-duration-micro`)와 테두리 색(`--cherrie-duration-quick`)이 바뀐다 |
| 소식 카드 | 마우스를 올리면 사진이 1.05배로 살짝 커진다 |

꺼지는 조건. 아래 가운데 하나면 처음부터 끝난 상태로 보인다.

- 사용자가 움직임 줄이기를 켰다(`prefers-reduced-motion: reduce`). 보는 도중에 켜도 그 자리에서 끝난 상태로 바뀐다. 마우스 올림 전환도 끈다
- 주소에 `?motion=off`가 있다
- 자동화 브라우저다(`navigator.webdriver`). 캡처가 움직이는 중간을 찍지 않게 한다. `?motion=on`이면 켠다
- 스크립트가 꺼졌거나, `IntersectionObserver`가 없거나, `motion.js`가 2.5초 안에 시작하지 못했다. 숨기는 규칙은 `app-motion` 클래스가 있을 때만 걸리므로 내용이 숨은 채 남지 않는다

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
