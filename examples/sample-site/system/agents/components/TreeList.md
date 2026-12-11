# TreeList

Cherrie 컴포넌트(분류: 데이터). 프로젝트 폴더처럼 부모와 자식이 있는 자료를 탐색하는 트리다. 단일 선택과 부모의 일부 선택 상태를 표시하는 체크 트리를 제공한다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=TreeList>
- 원천: <https://yjun1806.github.io/armatura/components/TreeList/README.md>, <https://yjun1806.github.io/armatura/components/TreeList/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add TreeList
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 24개(토큰 포함)와 스크립트 20개 · 아이콘 9개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 27.8KB · JS 약 72.6KB다(전체 압축판은 CSS 42.4KB · JS 167.7KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/check.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/copy-button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/example.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/page.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tree-list.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-right.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/file.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/folder.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/folder-open.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/example.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-runtime.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chat-panel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-float.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-composer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-copy-button.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-segmented.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-tree-list.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-start.min.js"></script>
```

이 묶음에 든 아이콘: `caret-down`, `caret-right`, `check`, `copy`, `file`, `folder`, `folder-open`, `trash`, `warning-circle`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

부품을 여럿 쓰면 부품마다 줄을 따로 넣지 않고 한 묶음으로 합친다. 각 부품 짝 문서의 묶음 주소에서 쉼표로 가른 `gh/…` 항목을 모아 같은 항목은 한 번만 두고, CSS 는 `tokens.min.css`를 맨 앞에 두고 나머지 `css/…`를 파일 이름 차례로, JS 는 `js/00-core.min.js`, `icons/…`(이름 차례), `js/01-icons.min.js`, 나머지 `js/…`(파일 이름 차례) 순으로 잇는다. 한 주소가 8,000자를 넘으면 차례를 지킨 채 두 주소로 나눠 `<link>`·`<script>`를 한 줄씩 더 둔다. CSS 와 JS 를 한 주소에 섞지 않는다(jsDelivr 가 400 을 돌려준다).

전체 파일은 시험하거나 여러 부품을 넓게 쓸 때 부른다. 공개 주소는 저장소 `main`을 내보내므로 PR이 병합될 때마다 바뀐다. 제품에는 판을 고정한 주소를 부르거나 그 판의 파일을 내려받는다.

판은 `v0.2.<N>` 꼴이고, PR이 병합될 때마다 N이 하나씩 오른다. 판 목록과 판마다 바뀐 내용은 <https://github.com/yjun1806/armatura/releases>에 있다. 판 고정 주소의 `<N>`에 고른 판 번호를 넣는다. 내려받으려면 `curl -fsSLO https://github.com/yjun1806/armatura/releases/download/v0.2.<N>/armatura.min.css`(스크립트는 `armatura.min.js`, 주석이 있는 원본은 `.min`을 뺀 이름)로 그 판의 릴리스 파일을 받는다. 릴리스 파일은 첫 줄에 판 머리(`/* Armatura @v0.2.<N> …`)가 찍혀 있다.

| 무엇 | 공개 주소(시험용) | 판 고정 주소(제품용) | 원본 저장소 안 경로 |
| --- | --- | --- | --- |
| CSS(토큰 포함) | https://yjun1806.github.io/armatura/dist/armatura.css | https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.2.<N>/dist/armatura.css | `dist/armatura.css` |
| 스크립트 | https://yjun1806.github.io/armatura/dist/armatura.js | https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.2.<N>/dist/armatura.js | `dist/armatura.js` |
| CSS 압축판(토큰 포함, 주석·빈칸 없음) | https://yjun1806.github.io/armatura/dist/armatura.min.css | https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.2.<N>/dist/armatura.min.css | `dist/armatura.min.css` |
| 스크립트 압축판 | https://yjun1806.github.io/armatura/dist/armatura.min.js | https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.2.<N>/dist/armatura.min.js | `dist/armatura.min.js` |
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

한 쪽 화면은 쪽 틀 `cherrie-page`(쪽 머리 `cherrie-page-header`)에 담는다. 쪽 틀과 절의 마크업은 [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md)·[Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md) README 「마크업」 첫 코드 그대로다:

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
- `data-density`는 `compact` · `regular` · `spacious`다. 사이트 하나에 밀도 하나다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 견본 테마(`ink`(먹) · `forest`(숲) · `plum`(자두))를 쓰려면 Cherrie CSS 뒤에 `https://yjun1806.github.io/armatura/themes/<id>.css`를 더 불러온다([테마](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/themes.md)).
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `avatar.css`, `button.css`, `chart.css`, `chat.css`, `check.css`, `code-block.css`, `copy-button.css`, `diagram.css`, `example.css`, `icon.css`, `mermaid.css`, `page.css`, `prose.css`, `segmented.css`, `skeleton.css`, `table.css`, `tabs.css`, `text.css`, `tooltip.css`, `tree-list.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `chart.js`, `chat.js`, `code-block.js`, `diagram-render.js`, `example.js`, `h-chart.js`, `h-chat-panel.js`, `h-chat.js`, `h-composer.js`, `h-copy-button.js`, `h-float.js`, `h-listbox.js`, `h-runtime.js`, `h-segmented.js`, `h-start.js`, `h-tree-list.js`, `mermaid.js`. 아이콘: `caret-down`, `caret-right`, `check`, `copy`, `file`, `folder`, `folder-open`, `trash`, `warning-circle`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 파일 구조나 분류 계층을 탐색할 때 쓴다. 펼침 여부와 선택 여부는 서로 다른 상태다.

### 쓰지 않을 때

- 계층이 없는 항목은 List를 쓴다.

## 마크업

```html
<ul class="cherrie-tree" data-cherrie="tree-list" role="tree" aria-label="프로젝트 파일">
  <li role="treeitem" id="source" aria-expanded="true" aria-selected="false">
    <div class="cherrie-tree__row">
      <i class="cherrie-icon cherrie-tree__caret" data-cherrie-part="caret" data-icon="caret-right"></i>
      <i class="cherrie-icon cherrie-tree__folder cherrie-tree__folder--closed" data-icon="folder" data-weight="fill"></i><i class="cherrie-icon cherrie-tree__folder cherrie-tree__folder--open" data-icon="folder-open" data-weight="fill"></i>
      <span class="cherrie-tree__label" data-cherrie-part="label">src</span>
    </div>
    <ul role="group">
      <li role="treeitem" aria-selected="false">
        <div class="cherrie-tree__row">
          <i class="cherrie-icon cherrie-tree__file" data-icon="file"></i>
          <span class="cherrie-tree__label" data-cherrie-part="label">App.tsx</span>
        </div>
      </li>
    </ul>
  </li>
</ul>
```

이름은 한 줄 말줄임이 기본이다. `scheduleRecurringReminderWithTimezoneAwareness` 같은 긴 코드 이름이 좁은 사이드바에서 여러 줄로 쪼개지지 않는다. 잘린 이름을 `title` 말풍선으로 보이지 않는다. 손가락 화면에는 마우스 올림이 없어 볼 수 없다. 그래서 기본 말줄임은 항목을 고르면 본문 제목·편집기 탭처럼 다른 자리에 전체 이름이 보이는 트리에만 쓴다. 그런 자리가 없으면 루트에 `cherrie-tree--wrap`을 더해 여러 줄로 보인다(낱말 단위로 꺾고, 정 모자랄 때만 낱말 안에서 꺾는다).

폴더 아이콘은 닫힌 꼴(`cherrie-tree__folder--closed`, `folder`)과 열린 꼴(`cherrie-tree__folder--open`, `folder-open`) 둘을 나란히 두고, CSS가 항목의 `aria-expanded`로 하나만 보인다. 스크립트는 아이콘을 바꾸지 않는다. 펼침과 상관없는 아이콘은 표시 클래스 없이 `cherrie-tree__folder` 하나만 두면 늘 보인다.

들여쓰기 한 단계는 갈매기 칸 폭(`icon-sm`, 16px) 하나다. 갈매기는 16px이고 아이콘과 4px 떨어진다. 자식이 없는 항목은 갈매기 칸(16px + 4px)만큼만 비워 형제 폴더와 아이콘·이름의 시작선을 맞춘다. 트리 자체는 `min-width: 0`이라 격자·flex 부모를 이름 폭으로 밀어 넓히지 않는다.

체크 트리는 루트에 `data-checkable`, 각 항목에 `aria-checked`를 준다. 행 안에 `cherrie-check`의 숨긴 input과 상자·체크·가로줄을 넣는다. input은 `tabindex="-1"`, 바깥 표시는 `aria-hidden="true"`로 두고 treeitem이 선택을 알린다. 자세한 마크업은 preview를 따른다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. `aria-*`·`role` 같은 속성은 위 「마크업」과 같게 주고, 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

```jsx
import { TreeList } from "cherrie/react";

<TreeList>
  <TreeList.Root>
    <TreeList.Item>
      <TreeList.Row>
        <TreeList.Caret>…</TreeList.Caret>
        <TreeList.Label>…</TreeList.Label>
      </TreeList.Row>
      <TreeList.Group>
        <li>…</li>
      </TreeList.Group>
    </TreeList.Item>
  </TreeList.Root>
</TreeList>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<TreeList.Root>` | `ul` | `cherrie-tree` | `wrap?: boolean` | 체크 트리는 checkable 옵션(바닐라 data-checkable) |
| `<TreeList.Item>` | `li` | 없음 | 없음 | 가지 항목은 aria-expanded 를 달고 바로 안에 Group 하나를 둔다 |
| `<TreeList.Row>` | `div` | `cherrie-tree__row` | 없음 |  |
| `<TreeList.Caret>` | `span` | `cherrie-tree__caret` | 없음 | 누르면 펼침만 바꾸는 갈매기 자리. 안에 caret-right 아이콘을 둔다 |
| `<TreeList.Label>` | `span` | `cherrie-tree__label` | 없음 | 항목 이름. 헤드리스가 aria-label 과 글자 찾기에 쓴다 |
| `<TreeList.Group>` | `ul` | 없음 | 없음 |  |

공급자(`<TreeList>`)는 DOM을 그리지 않고 상태를 쥔다.

- 제어 값: `value` · `defaultValue` · `onValueChange`. 값 prop(`value`)을 주면 제어 모드이고, 사용자가 조작하면 요청만 온다(`onValueChange`).
- 제어 값: `expanded` · `defaultExpanded` · `onExpandedChange`. 값 prop(`expanded`)을 주면 제어 모드이고, 사용자가 조작하면 요청만 온다(`onExpandedChange`).
- 옵션: `checkable?: boolean`
- 명령형 API: `expand()` · `select()`. 공급자 `apiRef`로 받거나 공급자 안에서 `TreeList.useApi()`로 읽는다.
- 사건: 이 문서의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).
- 모양 없이 행동만 쓰려면 `TreeList.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 [헤드리스 층](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/headless.md)에 있다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://yjun1806.github.io/armatura/components/TreeList/preview.html?example=<이름>`을 연다.

### 프로젝트 파일

갈매기를 눌러 폴더를 펼친다

```html
<ul class="cherrie-tree" data-cherrie="tree-list" role="tree" id="project-tree">
  <li role="treeitem" id="project" data-value="project" aria-expanded="true" aria-selected="false">
    <div class="cherrie-tree__row"><i class="cherrie-icon cherrie-tree__caret" data-cherrie-part="caret" data-icon="caret-right" data-weight="regular"></i><i class="cherrie-icon cherrie-tree__folder cherrie-tree__folder--closed" data-icon="folder" data-weight="fill"></i><i class="cherrie-icon cherrie-tree__folder cherrie-tree__folder--open" data-icon="folder-open" data-weight="fill"></i><span class="cherrie-tree__label" data-cherrie-part="label">프로젝트</span></div>
    <ul role="group">
      <li role="treeitem" id="source" data-value="source" aria-expanded="true" aria-selected="false">
        <div class="cherrie-tree__row"><i class="cherrie-icon cherrie-tree__caret" data-cherrie-part="caret" data-icon="caret-right" data-weight="regular"></i><i class="cherrie-icon cherrie-tree__folder cherrie-tree__folder--closed" data-icon="folder" data-weight="fill"></i><i class="cherrie-icon cherrie-tree__folder cherrie-tree__folder--open" data-icon="folder-open" data-weight="fill"></i><span class="cherrie-tree__label" data-cherrie-part="label">src</span></div>
        <ul role="group">
          <li role="treeitem" id="app-file" data-value="app-file" aria-selected="false">
            <div class="cherrie-tree__row"><i class="cherrie-icon cherrie-tree__file" data-icon="file" data-weight="regular"></i><span class="cherrie-tree__label" data-cherrie-part="label">App.tsx</span></div>
          </li>
          <li role="treeitem" id="component-folder" data-value="component-folder" aria-expanded="false" aria-selected="false">
            <div class="cherrie-tree__row"><i class="cherrie-icon cherrie-tree__caret" data-cherrie-part="caret" data-icon="caret-right" data-weight="regular"></i><i class="cherrie-icon cherrie-tree__folder cherrie-tree__folder--closed" data-icon="folder" data-weight="fill"></i><i class="cherrie-icon cherrie-tree__folder cherrie-tree__folder--open" data-icon="folder-open" data-weight="fill"></i><span class="cherrie-tree__label" data-cherrie-part="label">components</span></div>
            <ul role="group" hidden>
              <li role="treeitem" id="button-file" data-value="button-file" aria-selected="false">
                <div class="cherrie-tree__row"><i class="cherrie-icon cherrie-tree__file" data-icon="file" data-weight="regular"></i><span class="cherrie-tree__label" data-cherrie-part="label">Button.tsx</span></div>
              </li>
              <li role="treeitem" id="card-file" data-value="card-file" aria-selected="false">
                <div class="cherrie-tree__row"><i class="cherrie-icon cherrie-tree__file" data-icon="file" data-weight="regular"></i><span class="cherrie-tree__label" data-cherrie-part="label">Card.tsx</span></div>
              </li>
            </ul>
          </li>
        </ul>
      </li>
      <li role="treeitem" id="assets" data-value="assets" aria-expanded="false" aria-selected="false">
        <div class="cherrie-tree__row"><i class="cherrie-icon cherrie-tree__caret" data-cherrie-part="caret" data-icon="caret-right" data-weight="regular"></i><i class="cherrie-icon cherrie-tree__folder cherrie-tree__folder--closed" data-icon="folder" data-weight="fill"></i><i class="cherrie-icon cherrie-tree__folder cherrie-tree__folder--open" data-icon="folder-open" data-weight="fill"></i><span class="cherrie-tree__label" data-cherrie-part="label">assets</span></div>
        <ul role="group" hidden>
          <li role="treeitem" id="logo-file" data-value="logo-file" aria-selected="false">
            <div class="cherrie-tree__row"><i class="cherrie-icon cherrie-tree__file" data-icon="file" data-weight="regular"></i><span class="cherrie-tree__label" data-cherrie-part="label">logo.svg</span></div>
          </li>
        </ul>
      </li>
      <li role="treeitem" id="readme-file" data-value="readme-file" aria-selected="false">
        <div class="cherrie-tree__row"><i class="cherrie-icon cherrie-tree__file" data-icon="file" data-weight="regular"></i><span class="cherrie-tree__label" data-cherrie-part="label">README.md</span></div>
      </li>
    </ul>
  </li>
</ul>
```

### 고르는 트리

내보낼 파일 선택 · 일부만 선택하면 부모에 가로줄이 표시된다

```html
<ul class="cherrie-tree" data-cherrie="tree-list" data-checkable role="tree" id="export-tree">
  <li role="treeitem" id="export-root" data-value="export-root" aria-expanded="true" aria-checked="false">
    <div class="cherrie-tree__row">
      <i class="cherrie-icon cherrie-tree__caret" data-cherrie-part="caret" data-icon="caret-right" data-weight="regular"></i>
      <span class="cherrie-check" aria-hidden="true">
        <input type="checkbox" tabindex="-1">
        <span class="cherrie-check__box">
          <svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
          <svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/></svg>
        </span>
      </span>
      <i class="cherrie-icon cherrie-tree__folder cherrie-tree__folder--closed" data-icon="folder" data-weight="fill"></i><i class="cherrie-icon cherrie-tree__folder cherrie-tree__folder--open" data-icon="folder-open" data-weight="fill"></i><span class="cherrie-tree__label" data-cherrie-part="label">내보낼 파일</span>
    </div>
    <ul role="group">
      <li role="treeitem" id="export-src" data-value="export-src" aria-expanded="true" aria-checked="false">
        <div class="cherrie-tree__row">
          <i class="cherrie-icon cherrie-tree__caret" data-cherrie-part="caret" data-icon="caret-right" data-weight="regular"></i>
          <span class="cherrie-check" aria-hidden="true">
            <input type="checkbox" tabindex="-1">
            <span class="cherrie-check__box">
              <svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
              <svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/></svg>
            </span>
          </span>
          <i class="cherrie-icon cherrie-tree__folder cherrie-tree__folder--closed" data-icon="folder" data-weight="fill"></i><i class="cherrie-icon cherrie-tree__folder cherrie-tree__folder--open" data-icon="folder-open" data-weight="fill"></i><span class="cherrie-tree__label" data-cherrie-part="label">src</span>
        </div>
        <ul role="group">
          <li role="treeitem" id="export-app" data-value="export-app" aria-checked="true">
            <div class="cherrie-tree__row">
              <span class="cherrie-check" aria-hidden="true">
                <input type="checkbox" tabindex="-1" checked>
                <span class="cherrie-check__box">
                  <svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                  <svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/></svg>
                </span>
              </span>
              <i class="cherrie-icon cherrie-tree__file" data-icon="file" data-weight="regular"></i><span class="cherrie-tree__label" data-cherrie-part="label">App.tsx</span>
            </div>
          </li>
          <li role="treeitem" id="export-style" data-value="export-style" aria-checked="false">
            <div class="cherrie-tree__row">
              <span class="cherrie-check" aria-hidden="true">
                <input type="checkbox" tabindex="-1">
                <span class="cherrie-check__box">
                  <svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                  <svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/></svg>
                </span>
              </span>
              <i class="cherrie-icon cherrie-tree__file" data-icon="file" data-weight="regular"></i><span class="cherrie-tree__label" data-cherrie-part="label">styles.css</span>
            </div>
          </li>
        </ul>
      </li>
      <li role="treeitem" id="export-doc" data-value="export-doc" aria-checked="false">
        <div class="cherrie-tree__row">
          <span class="cherrie-check" aria-hidden="true">
            <input type="checkbox" tabindex="-1">
            <span class="cherrie-check__box">
              <svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
              <svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/></svg>
            </span>
          </span>
          <i class="cherrie-icon cherrie-tree__file" data-icon="file" data-weight="regular"></i><span class="cherrie-tree__label" data-cherrie-part="label">README.md</span>
        </div>
      </li>
    </ul>
  </li>
</ul>
```

## 소비자가 주는 것

트리 이름, 노드 이름, 계층 구조와 `data-value`, 초기 펼침·선택 상태를 준다. 실제 파일 열기나 저장은 이벤트를 받아 처리한다.

## 해야 할 것

폴더에만 `aria-expanded`를 준다. 자식 그룹은 부모 treeitem 안에 둔다. 일반 트리와 체크 트리를 별도로 쓰고 초기 체크 값은 끝 노드에 준다. 키보드 포커스는 현재 노드 하나만 방문한다.

## 하지 말 것

단일 트리에 선택과 체크의 의미를 섞지 않는다. 접힌 자식으로 포커스를 보내지 않는다. 계층 들여쓰기를 공백 문자로 흉내 내지 않는다. 체크 input을 별도 Tab 순서에 넣지 않는다.

## 좁은 폭

README에 좁은 폭 절이 없다. 공통 규칙은 [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md)와 [간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)를 따른다. 390px에서 가로 넘침이 없어야 한다.

## 접근성

이 부품 CSS가 읽는 색 토큰끼리의 쌍 7개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-3` / `surface-hover`(밝음 5.12:1 · 어두움 4.93:1, 기준 4.5:1)이다.

## 행동

위아래·Home·End는 보이는 노드 사이를 이동한다. 오른쪽은 펼치거나 첫 자식으로, 왼쪽은 접거나 부모로 간다. Enter·Space·행 클릭은 선택한다. 갈매기 클릭은 펼침만 바꾼다. 첫 글자 입력과 연속 입력으로 이름을 찾는다. 같은 글자를 반복하면 해당 글자로 시작하는 다음 항목으로 간다.

일반 트리는 `aria-selected` 하나를, 체크 트리는 `aria-checked`를 쓴다. 부모 체크는 자손에 전파되고 자식 일부만 체크하면 부모는 `mixed`, input은 `indeterminate`가 된다. `Cherrie.get(뿌리).expand(항목의 data-value, 열기)`와 `Cherrie.get(뿌리).select(항목의 data-value)`를 제공한다(열기가 `false`면 접는다. 체크 트리에서 `select`는 체크를 뒤집는다). `cherrie-tree-list:select`·`:check`·`:toggle` 이벤트의 detail은 `item`·`value`·`checked`다. React 부품의 제어 값은 단일 선택의 `value`와 펼침 `expanded`뿐이다. 체크 트리의 체크 값은 제어하지 않으므로 마크업의 `aria-checked`로 처음 값을 주고 `cherrie-tree-list:check` 사건으로 따라간다.

행 hover 바탕(`surface-hover`)은 `(hover: hover)` 기기에서만 칠한다. 손가락 화면에서는 누르는 동안만 눌림 바탕(`surface-pressed`)이 보이고, 손을 떼면 남지 않는다.

## 움직임

갈매기만 `duration-fast` 250ms와 `ease-smooth-out`으로 90도 회전한다. 자식은 `hidden`으로 즉시 바꾸며 높이를 움직이지 않는다. 체크 선은 Checkbox의 기존 모션을 재사용한다.

## 관련

- 관련 부품(README 글에 나온 차례): [List](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/List.md), [Checkbox](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Checkbox.md)
- 기초 규칙(이 부품이 읽는 토큰의 쪽): [간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md), [글자](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/type.md), [모서리](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/radius.md), [색](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/color.md), [움직임](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/motion.md), [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md), [접근성](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/accessibility.md)
- 원칙: [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md) · 문구: [문구](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/content.md) · 패턴: [패턴](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/patterns.md)

## 끝나면 확인할 것

1. 콘솔 오류가 0개인지 본다.
2. 아이콘 자리가 모두 그려졌는지 본다. 콘솔에서 `document.querySelectorAll('i.cherrie-icon[data-icon]').length`가 `0`이면 Cherrie 스크립트가 모두 svg 로 바꿨다. 0이 아니거나 콘솔에 경고 `Armatura: 없는 아이콘 <이름>`이 있으면, 묶음 주소에 그 아이콘(`icons/<이름>.min.js`)이 빠진 것이다. 「불러올 파일」의 아이콘 더하기대로 더한다.
3. `<html data-theme>`을 `light`와 `dark`로 바꿔 한 번씩 연다. 글자가 바탕에 묻히지 않는지 본다.
4. 색을 Cherrie 토큰(`var(--cherrie-text)` 같은)으로만 칠했는지 본다. 토큰끼리의 대비는 원본 검사 `scripts/check_contrast.py`(글자 4.5:1, 선·큰 글자 3:1)를 통과한 값이다. 제품이 새 색을 더했으면 그 글자·바탕 쌍을 같은 기준으로 잰다.
5. 창 폭을 390px로 줄여 연다. 콘솔에서 `document.documentElement.scrollWidth <= innerWidth`가 `true`여야 가로 넘침이 없다. 이 문서의 「좁은 폭」 절대로 배치가 바뀌는지 본다.
6. 키보드 Tab 으로 조작 요소를 모두 지나가 본다. 포커스 윤곽(2px `focus-ring`)이 보이고, 글자 없는 단추에는 `aria-label`이 있어야 한다.
7. 간격 규칙을 검사한다. 검사기는 `tokens.json`을 한 폴더 위에서 읽는다:

   ```sh
   mkdir -p .cherrie-check/scripts
   curl -fsSL -o .cherrie-check/scripts/check_spacing.py https://yjun1806.github.io/armatura/scripts/check_spacing.py
   curl -fsSL -o .cherrie-check/tokens.json https://yjun1806.github.io/armatura/tokens.json
   python3 .cherrie-check/scripts/check_spacing.py --root <화면 폴더> --verbose
   ```

   나온 경고(원시 간격 `padding: 13px`, `data-density` 없음 등)를 고친다.
8. 「하지 말 것」 목록을 한 줄씩 결과와 대조한다.

브라우저나 웹을 쓸 수 없어 위 번호 가운데 돌리지 못한 것이 있으면, 그 대신 글로 대조한다. 쓴 `cherrie-` 클래스가 모두 이 문서나 관련 짝 문서에 나오는지, `style`과 `<style>`의 색·간격이 모두 `var(--…)`인지, 글자 없는 단추에 `aria-label`이 있는지 본다. 돌리지 못한 확인은 결과 보고에 적는다.
