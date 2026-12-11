# TextField

Cherrie 컴포넌트(분류: 입력). 한 줄·여러 줄 글자 입력 칸. 이름(label)·도움말·오류·글자 수가 한 틀(`cherrie-field`)로 묶인다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=TextField>
- 원천: <https://yjun1806.github.io/armatura/components/TextField/README.md>, <https://yjun1806.github.io/armatura/components/TextField/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add TextField
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 24개(토큰 포함)와 스크립트 20개 · 아이콘 6개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 27.4KB · JS 약 69.0KB다(전체 압축판은 CSS 42.4KB · JS 167.0KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/copy-button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/example.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/page.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/stack.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/magnifying-glass.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/example.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-runtime.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chat-panel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-float.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-composer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-copy-button.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-field-error.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-field-validate.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-segmented.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-start.min.js"></script>
```

이 묶음에 든 아이콘: `caret-down`, `check`, `copy`, `magnifying-glass`, `trash`, `warning-circle`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `avatar.css`, `button.css`, `chart.css`, `chat.css`, `code-block.css`, `copy-button.css`, `diagram.css`, `example.css`, `field.css`, `icon.css`, `mermaid.css`, `page.css`, `prose.css`, `segmented.css`, `skeleton.css`, `stack.css`, `table.css`, `tabs.css`, `text.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `chart.js`, `chat.js`, `code-block.js`, `diagram-render.js`, `example.js`, `h-chart.js`, `h-chat-panel.js`, `h-chat.js`, `h-composer.js`, `h-copy-button.js`, `h-field-error.js`, `h-field-validate.js`, `h-float.js`, `h-runtime.js`, `h-segmented.js`, `h-start.js`, `mermaid.js`. 아이콘: `caret-down`, `check`, `copy`, `magnifying-glass`, `trash`, `warning-circle`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 이름·이메일·메모처럼 사용자가 직접 글자를 적을 때 쓴다.
- 여러 줄은 `textarea`에 같은 `cherrie-input`을 단다.

### 쓰지 않을 때

- 정해진 목록에서 고르면 `Select`, 켜고 끄기면 `Switch`나 `Checkbox`를 쓴다.

## 마크업

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="email">이메일</label>
  <input class="cherrie-input" id="email" type="email"
         aria-invalid="true" aria-describedby="email-err">
  <div class="cherrie-field__error" id="email-err">
    <i class="cherrie-icon" data-icon="warning-circle"></i>
    <span>올바른 이메일 주소를 입력해 주세요.</span>
  </div>
</div>
```

- 도움말은 `cherrie-field__help`, 오류는 `cherrie-field__error`(아이콘 + 문장), 글자 수는 `cherrie-field__count`다.
- 선택 항목은 label 안에 `<span class="cherrie-field__opt">(선택)</span>`을 둔다.
- 아이콘이 붙은 칸은 `cherrie-input-wrap` 안에 아이콘 SVG를 먼저, `cherrie-input`을 뒤에 둔다.
- 작은 칸은 `cherrie-input--sm`, 읽기 전용은 `readonly` 속성이다. 꺼진 칸과 읽기 전용 칸은 `control-disabled` 바탕이다. 보통 칸(`surface`)과 두 테마 모두 1.1:1 이상 갈린다(어두운 테마는 한 단계 깊은 `neutral-950`).
- 값 길이가 정해진 칸은 칸 폭을 값에 맞춘다. 우편번호·연도·수량처럼 짧은 값은 `cherrie-field--short`(`field-short` 120), 전화번호·이름처럼 중간 값은 `cherrie-field--medium`(`field-medium` 240)을 묶음에 단다. 라벨·도움말·오류 문장은 묶음 폭을 그대로 쓴다. 놓인 상자가 더 좁으면 상자 폭에서 멈춘다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. `aria-*`·`role` 같은 속성은 위 「마크업」과 같게 주고, 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

### TextField

```jsx
import { TextField } from "cherrie/react";

<TextField.Field>
  <TextField.Label>
    <TextField.Optional>…</TextField.Optional>
  </TextField.Label>
  <TextField.Help>…</TextField.Help>
  <TextField.Error>…</TextField.Error>
  <TextField.Count>…</TextField.Count>
  <TextField.Wrap>
    <TextField />
    <TextField.WrapEnd>…</TextField.WrapEnd>
  </TextField.Wrap>
</TextField.Field>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<TextField>` | `input` | `cherrie-input` | `size?: "sm" \| "lg"` | 크기 변형 prop size 가 input 의 네이티브 size(글자 수)를 대신한다(타입에서 네이티브 size 를 뺀다). 여러 줄은 as="textarea". |
| `<TextField.Field>` | `div` | `cherrie-field` | `measure?: "short" \| "medium"` |  |
| `<TextField.Label>` | `label` | `cherrie-field__label` | 없음 |  |
| `<TextField.Optional>` | `span` | `cherrie-field__opt` | 없음 |  |
| `<TextField.Help>` | `div` | `cherrie-field__help` | 없음 |  |
| `<TextField.Error>` | `div` | `cherrie-field__error` | 없음 |  |
| `<TextField.Count>` | `div` | `cherrie-field__count` | 없음 |  |
| `<TextField.Wrap>` | `div` | `cherrie-input-wrap` | 없음 |  |
| `<TextField.WrapEnd>` | `span` | `cherrie-input-wrap__end` | 없음 |  |

행동이 없는 부품이라 공급자가 없다. 부위는 모두 그 태그의 네이티브 prop을 받고, `as`로 태그를 바꾼다.

### FieldValidate

```jsx
import { FieldValidate } from "cherrie/react";

<FieldValidate>
  <FieldValidate.Form>…</FieldValidate.Form>
  <FieldValidate.Control />
</FieldValidate>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<FieldValidate.Form>` | `form` | 없음 | 없음 | 검사할 폼. 모양 클래스는 작성자가 고른다(cherrie-stack 등) |
| `<FieldValidate.Control>` | `input` | 없음 | 없음 | 폼 안의 입력 칸(input·select·textarea). 헤드리스가 제출 때마다 다시 찾고 validity 를 읽는다. 모양은 TextField 등 각 부품의 클래스 |

공급자(`<FieldValidate>`)는 DOM을 그리지 않고 상태를 쥔다.

- 명령형 API: `invalid()`. 공급자 `apiRef`로 받거나 공급자 안에서 `FieldValidate.useApi()`로 읽는다.
- 사건: 이 문서의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).
- 모양 없이 행동만 쓰려면 `FieldValidate.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 [헤드리스 층](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/headless.md)에 있다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://yjun1806.github.io/armatura/components/TextField/preview.html?example=<이름>`을 연다.

### 가입 폼 검사

비워 두고 「가입하기」를 누르면 오류가 흔들리며 나타난다

```html
<form class="cherrie-stack cherrie-stack--16" data-cherrie="field-validate" novalidate>
  <div class="cherrie-field" data-cherrie-part="field">
    <label class="cherrie-field__label" for="su-name">이름</label>
    <input class="cherrie-input" id="su-name" name="name" type="text" autocomplete="name" required>
  </div>
  <div class="cherrie-field" data-cherrie-part="field">
    <label class="cherrie-field__label" for="su-mail">이메일</label>
    <input class="cherrie-input" id="su-mail" name="mail" type="email" autocomplete="email" placeholder="name@example.com" required>
  </div>
  <div class="cherrie-cluster cherrie-cluster--12">
    <button type="submit" class="cherrie-btn cherrie-btn--primary">가입하기</button>
    <span role="status"></span>
  </div>
</form>
```

### 기본

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="tf-name">이름</label>
  <input class="cherrie-input" id="tf-name" type="text" placeholder="홍길동">
</div>
```

### 선택 항목과 도움말

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="tf-help">이메일 <span class="cherrie-field__opt">(선택)</span></label>
  <input class="cherrie-input" id="tf-help" type="email" placeholder="name@example.com" aria-describedby="tf-help-d">
  <div class="cherrie-field__help" id="tf-help-d">결제 영수증을 받을 주소입니다.</div>
</div>
```

### 오류

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="tf-err">이메일</label>
  <input class="cherrie-input" id="tf-err" type="email" value="name@" aria-invalid="true" aria-describedby="tf-err-d">
  <div class="cherrie-field__error" id="tf-err-d">
    <i class="cherrie-icon" data-icon="warning-circle"></i>
    <span>올바른 이메일 주소를 입력해 주세요.</span>
  </div>
</div>
```

### 꺼짐

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="tf-dis">조직 이름</label>
  <input class="cherrie-input" id="tf-dis" type="text" value="디자인팀" disabled aria-describedby="tf-dis-d">
  <div class="cherrie-field__help" id="tf-dis-d">관리자만 바꿀 수 있습니다.</div>
</div>
```

### 여러 줄과 글자 수

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="tf-area">메모</label>
  <textarea class="cherrie-input" id="tf-area" rows="3" maxlength="200" aria-describedby="tf-area-c">회의 전에 자료를 먼저 공유합니다.</textarea>
  <div class="cherrie-field__count" id="tf-area-c">17 / 200</div>
</div>
```

### 아이콘 든 칸

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="tf-search">검색</label>
  <div class="cherrie-input-wrap">
    <i class="cherrie-icon" data-icon="magnifying-glass"></i>
    <input class="cherrie-input" id="tf-search" type="search" placeholder="프로젝트 이름으로 찾기">
  </div>
</div>
```

### 짧은 칸(--short)

```html
<div class="cherrie-field cherrie-field--short">
  <label class="cherrie-field__label" for="tf-zip">우편번호</label>
  <input class="cherrie-input" id="tf-zip" inputmode="numeric" autocomplete="postal-code">
</div>
```

### 중간 칸(--medium)

```html
<div class="cherrie-field cherrie-field--medium">
  <label class="cherrie-field__label" for="tf-tel">휴대폰 번호</label>
  <input class="cherrie-input" id="tf-tel" type="tel" autocomplete="tel">
</div>
```

## 소비자가 주는 것

- 보이는 label 글자와 `for`·`id` 연결.
- 도움말·오류·글자 수의 `id`를 `aria-describedby`로 칸에 잇는다.
- 오류일 때 `aria-invalid="true"`와 `cherrie-field__error` 문장. 문장은 무엇이 잘못됐고 어떻게 고치는지 쓴다.
- 입력 종류에 맞는 `type`·`autocomplete`·`inputmode`.
- 꺼짐은 `disabled`다.

## 해야 할 것

- 모든 칸에 보이는 label을 둔다.
- 오류는 테두리(`danger`)와 문장을 함께 보인다. 문장에는 아이콘이 붙는다.
- 글자 수 제한이 있으면 `maxlength`와 `cherrie-field__count`를 함께 쓴다.
- 칸을 꺼야 하는 이유가 있으면 도움말로 적는다.

```html
<div class="cherrie-field" style="inline-size: min(100%, 240px)">
  <label class="cherrie-field__label" for="dd-tf-a">이메일</label>
  <input class="cherrie-input" id="dd-tf-a" type="email" placeholder="name@example.com">
</div>
```

## 하지 말 것

- 자리표시 글자(`placeholder`)로 label을 대신하지 않는다. 자리표시는 입력 예시만 맡는다.
- 오류를 빨간 테두리만으로 알리지 않는다.
- 꺼진 칸을 `opacity`로 흐리지 않는다.
- 칸마다 `margin`으로 간격을 주지 않는다. 부모의 `gap`을 쓴다.

```html
<div class="cherrie-field" style="inline-size: min(100%, 240px)">
  <input class="cherrie-input" type="email" placeholder="이메일" aria-label="이메일">
</div>
```

## 좁은 폭

### 좁은 폭·손가락 화면

- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(밀도 역할 `control-h`), `--sm` 칸은 36px(`control-sm`)이다. 입력 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css).
- 테두리는 `control-border`다. 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(`docs/foundations/color.md` 「색 — 두 층」). 마우스를 올렸을 때 진해지는 테두리(`border-hover`)는 마우스가 있는 화면에만 생긴다.
- 칸 끝 단추(`cherrie-btn--icon cherrie-btn--sm`)는 손가락 화면에서 누름 범위가 44px 로 넓어진다. 보이는 크기와 칸의 오른쪽 여백은 그대로다.
- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.

## 접근성

이 부품 CSS가 읽는 색 토큰끼리의 쌍 6개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-3` / `surface`(밝음 5.75:1 · 어두움 6.55:1, 기준 4.5:1)이다.

## 행동

- 폼에 `data-cherrie="field-validate"`를 달면 제출 때 `required` 칸을 검사한다. 브라우저 기본 말풍선은 끈다(`novalidate`).
- 비었거나 형식이 틀린 칸에는 `aria-invalid="true"`, 오류 문장(`cherrie-field__error`, 없으면 필드 묶음 `cherrie-field`의 맨 끝, 곧 도움말 아래에 만들고 `aria-describedby`로 잇는다. 묶음이 없으면 칸(체크박스는 `cherrie-check` 라벨) 바로 뒤), 흔들림이 걸리고 첫 칸으로 포커스가 간다. 문장을 바꾸려면 칸에 `data-error`를 단다. 빈 칸과 틀린 꼴에 다른 문장을 주려면 `data-error-missing`(비었을 때)과 `data-error-invalid`(꼴이 틀렸을 때)를 단다. 둘이 없으면 `data-error`를 쓴다. 필수가 아닌 칸도 값이 있으면 꼴(`type`, `pattern`, `min`, `max`, 길이)을 검사한다.
- 고쳐 쓰면 오류가 걷힌다. 모두 통과하면 제출을 막지 않는다.
- 검사는 폼의 capture 단계에서 `submit`을 먼저 듣는다. 제품이 폼에 `submit` 듣개를 먼저 달아도 검사가 앞선다. 틀린 칸이 있으면 `preventDefault`와 `stopImmediatePropagation`으로 멈추므로 **제품의 `submit` 처리기는 검사를 통과한 경우에만 불린다.** `formnovalidate` 단추로 낸 제출은 검사하지 않는다.
- 폼에 결과 이벤트가 올라온다. 틀리면 `cherrie-field-validate:invalid`(`detail.fields`는 틀린 칸 배열), 맞으면 `cherrie-field-validate:valid`다. `valid`는 제품의 처리기보다 먼저 올라온다.
- 다른 부품(`DateInput`의 범위 오류, `NumberInput`의 `data-min` 미만 등)이 칸에 `setCustomValidity`로 건 오류도 틀림으로 본다. 그 부품이 보인 문장을 그대로 쓰고, 제출은 막힌다. 제품이 직접 만든 칸의 서버 검증 오류도 `input.setCustomValidity("문장")`으로 걸면 같은 길로 보인다. 풀 때는 `setCustomValidity("")`다.
- 오류 칸을 스스로 그리는 부품(`DateInput`·`DateRangeInput`·`DateTimeInput`·`TimeInput`·`NumberInput`·`OtpInput`·`TagInput`)의 칸이 그 부품이 건 오류로 틀렸으면, 문장은 그 부품의 오류 칸 하나만 보인다. 폼 검사는 틀림 표시·포커스·흔들림만 하고 오류 칸을 하나 더 만들지 않는다. 이 부품들은 뿌리에 표지 `data-cherrie-error-owner`를 달고, 폼 검사는 부품 이름 대신 이 표지로 가린다. 필수 칸이 비어 틀린 경우는 부품이 문장을 내지 않으므로 폼 검사가 오류 칸을 만든다.
- 입력할 때 오류를 걷는 검사는 고친 칸과 같은 `name`의 칸(라디오 묶음)만 다시 읽는다. 제출할 때만 모든 칸을 읽는다.
- 다른 곳에서 흔들기만 하려면 `Cherrie.motion.replay(el, "cherrie-shake")`.
- 도움말과 오류 문장은 `text-wrap: pretty`라 마지막 줄에 낱말 하나만 넘어가지 않는다(2026-12-06).
- 오류가 보이는 동안 같은 말을 되풀이할 도움말에는 `data-hide-on-error`를 단다. `.cherrie-field` 바로 아래 오류(`cherrie-field__error`)가 보이면 숨는다.
- 오류 칸(`aria-invalid="true"`)과 그 칸을 바로 담은 틀에서는 포커스 링이 `focus-ring-danger`(오류 색)다. 빨간 테두리 밖에 파란 링이 겹치지 않는다. 링은 테두리 위에 겹쳐 그린다(`outline-offset: -1px`). 틈을 두면 빨간 선이 두 겹으로 보이기 때문이다. 숫자 입력·태그 입력 틀도 같다.

## 움직임

- 오류 흔들림(`cherrie-shake`): 좌우 `distance-base`, `distance-small` 순으로 오가며 토막마다 `duration-micro`, `ease-smooth-out`. 총 400ms.
- 테두리색 전환: `duration-quick`.

## 헤드리스에서 자리 표지

헤드리스 연결 층(React·Vue, 디자인 클래스 없는 마크업)은 클래스를 읽지 않으므로 오류 칸과 흔들림의 자리를 부위 표지로 찾는다. 디자인 클래스를 쓰는 마크업에도 같이 단다.

| 표지 | 다는 곳 | 하는 일 |
| --- | --- | --- |
| `data-cherrie-part="field"` | 라벨·칸·도움말을 묶은 요소(`cherrie-field`) | 폼 검사가 만든 오류 칸을 이 묶음의 맨 끝(도움말 아래)에 둔다. 없으면 칸 바로 뒤에 둔다. React·Vue에서 이 자리에 두려면 칸을 묶음의 마지막 자식으로 둔다 |
| `data-cherrie-part="wrap"` | 칸을 감싼 틀(`cherrie-input-wrap`처럼 테두리를 그리는 요소) | 흔들림(`data-shake`)을 칸 대신 이 틀에 건다. 없으면 칸 자신이 흔들린다 |
| `data-cherrie-error-owner` | 오류 칸을 스스로 그리는 부품의 뿌리. 부품이 단다 | 폼 검사가 이 안의 칸에 오류 칸을 하나 더 만들지 않는다(위 「행동」) |

```html
<form data-cherrie="field-validate">
  <div class="cherrie-field" data-cherrie-part="field">
    <label class="cherrie-field__label" for="q">검색어</label>
    <div class="cherrie-input-wrap" data-cherrie-part="wrap">
      <svg aria-hidden="true">…</svg>
      <input class="cherrie-input" id="q" name="q" required>
    </div>
  </div>
</form>
```

## 칸 끝 단추

비밀번호 보이기·지우기처럼 칸 안 오른쪽에 붙는 작은 단추는 `cherrie-input-wrap` 안에 `cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-input-wrap__end`로 둔다. 칸의 오른쪽 안쪽 여백은 자동으로 늘어난다. 단추에는 `aria-label`을, 보이기 토글에는 `aria-pressed`를 단다.

## 관련

- 관련 부품(README 글에 나온 차례): [Select](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Select.md), [Switch](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Switch.md), [Checkbox](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Checkbox.md), [DateInput](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/DateInput.md), [NumberInput](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/NumberInput.md), [DateRangeInput](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/DateRangeInput.md), [DateTimeInput](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/DateTimeInput.md), [TimeInput](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TimeInput.md), [OtpInput](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/OtpInput.md), [TagInput](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TagInput.md)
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
