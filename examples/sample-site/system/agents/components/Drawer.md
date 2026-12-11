# Drawer

Cherrie 컴포넌트(분류: 겹침). 화면 오른쪽(기본)·왼쪽·아래에서 들어오는 패널이며, 아래 변형은 휴대폰 시트가 된다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=Drawer>
- 원천: <https://yjun1806.github.io/armatura/components/Drawer/README.md>, <https://yjun1806.github.io/armatura/components/Drawer/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add Drawer
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 32개(토큰 포함)와 스크립트 19개 · 아이콘 10개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 34.1KB · JS 약 53.8KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/funnel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/03-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/drawer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/multi-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/select.min.js"></script>
```

이 묶음에 든 아이콘: `arrow-down`, `arrow-left`, `caret-down`, `check`, `copy`, `funnel`, `plus`, `trash`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `avatar.css`, `bottom-sheet.css`, `button.css`, `chart.css`, `chat.css`, `code-block.css`, `context-menu.css`, `diagram.css`, `dialog.css`, `drawer.css`, `field.css`, `filter-bar.css`, `icon.css`, `listbox.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `multi-select.css`, `prose.css`, `segmented.css`, `select.css`, `skeleton.css`, `spinner.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `03-listbox.js`, `bottom-sheet.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `filter-bar.js`, `mermaid-actions.js`, `mermaid.js`, `multi-select.js`, `select.js`. 아이콘: `arrow-down`, `arrow-left`, `caret-down`, `check`, `copy`, `funnel`, `plus`, `trash`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 지금 화면을 두고 대상의 자세한 정보나 긴 폼을 옆에서 다룰 때 쓴다: 상세 보기, 설정.

### 쓰지 않을 때

- 짧은 확인과 결정은 `Dialog`다. 단추 옆 작은 설정은 `Popover`다.

## 마크업

```html
<button class="cherrie-btn" data-cherrie-open="dr1">설정 열기</button>

<dialog class="cherrie-overlay cherrie-overlay--drawer" id="dr1" data-cherrie="drawer" aria-labelledby="dr1-t">
  <section class="cherrie-drawer">
    <div class="cherrie-drawer__head">
      <h2 class="cherrie-drawer__title" id="dr1-t">프로젝트 설정</h2>
      <button class="cherrie-drawer__close" data-cherrie-close aria-label="닫기"><svg …/></button>
    </div>
    <div class="cherrie-drawer__body">…</div>
    <div class="cherrie-drawer__foot">…</div>
  </section>
</dialog>
```

- 변형: `cherrie-drawer--left`, `cherrie-drawer--bottom`. 폭은 `--_w`(기본 480px)로 바꾼다. 480px 미만에서는 전체 폭이다.
- 부분: `__head`, `__title`, `__close`, `__body`(세로 스크롤), `__foot`.
- 제목은 한 줄 말줄임이라 머리 높이가 늘 `--cherrie-bar`(56px)다. 상단 막대와 선이 어긋나지 않는다. 제목에 다 들어가지 않는 이름(긴 이슈 제목)은 몸 첫 줄에 전체를 다시 쓴다. 전체 글을 `title` 말풍선에만 두지 않는다.
- 서랍도 `form`으로 감쌀 수 있다(`.cherrie-drawer > form`은 `display: contents`).
- 서랍 몸 안의 `cherrie-heading--3`은 14px로 내려가 서랍 제목(16px)보다 커지지 않는다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. `aria-*`·`role` 같은 속성은 위 「마크업」과 같게 주고, 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

```jsx
import { Drawer } from "cherrie/react";

<Drawer>
  <Drawer.Trigger>…</Drawer.Trigger>
  <Drawer.Overlay>
    <Drawer.Content>
      <Drawer.Header>
        <Drawer.Title>…</Drawer.Title>
        <Drawer.CloseIcon />
      </Drawer.Header>
      <Drawer.Body>…</Drawer.Body>
      <Drawer.Footer>
        <Drawer.Cancel>…</Drawer.Cancel>
      </Drawer.Footer>
    </Drawer.Content>
  </Drawer.Overlay>
  <Drawer.Close>…</Drawer.Close>
</Drawer>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<Drawer.Trigger>` | `button` | 없음 | 없음 | 여는 단추. 모양은 Button 을 작성자가 고른다 |
| `<Drawer.Overlay>` | `dialog` | `cherrie-overlay cherrie-overlay--drawer` | 없음 |  |
| `<Drawer.Content>` | `section` | `cherrie-drawer` | `side?: "left" \| "bottom"` | 폭은 style 의 --_w 로 준다 |
| `<Drawer.Header>` | `div` | `cherrie-drawer__head` | 없음 |  |
| `<Drawer.Title>` | `h2` | `cherrie-drawer__title` | 없음 |  |
| `<Drawer.CloseIcon>` | `button` | `cherrie-drawer__close` | 없음 |  |
| `<Drawer.Body>` | `div` | `cherrie-drawer__body` | 없음 |  |
| `<Drawer.Footer>` | `div` | `cherrie-drawer__foot` | 없음 |  |
| `<Drawer.Cancel>` | `button` | 없음 | 없음 | 위험 확인의 「취소」 단추. 코어 부위 목록이 대화상자와 같아 둔다. 모양은 Button 을 작성자가 고른다 |
| `<Drawer.Close>` | `button` | 없음 | 없음 | 닫는 단추. 모양은 Button 을 작성자가 고른다 |

공급자(`<Drawer>`)는 DOM을 그리지 않고 상태를 쥔다.

- 제어 값: `open` · `defaultOpen` · `onOpenChange`. 값 prop(`open`)을 주면 제어 모드이고, 사용자가 조작하면 요청만 온다(`onOpenChange`).
- 옵션: `alert?: boolean` · `variant?: "dialog" | "drawer"` · `sheet?: boolean`
- 명령형 API: `open()` · `close()`. 공급자 `apiRef`로 받거나 공급자 안에서 `Drawer.useApi()`로 읽는다.
- 사건: 이 문서의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).
- 모양 없이 행동만 쓰려면 `Drawer.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 [헤드리스 층](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/headless.md)에 있다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://yjun1806.github.io/armatura/components/Drawer/preview.html?example=<이름>`을 연다.

### 오른쪽 서랍

서랍 안 단추가 두 번째 서랍(권한 설정)을 겹쳐 연다

```html
<button type="button" class="cherrie-btn cherrie-btn--primary" data-cherrie-open="dr-right">오른쪽 서랍 열기</button>
<dialog class="cherrie-overlay cherrie-overlay--drawer" id="dr-right" data-cherrie="drawer" aria-labelledby="dr-right-t">
  <section class="cherrie-drawer">
    <div class="cherrie-drawer__head">
      <h2 class="cherrie-drawer__title" id="dr-right-t">프로젝트 설정</h2>
      <button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="닫기"><i class="cherrie-icon" data-icon="x"></i></button>
    </div>
    <div class="cherrie-drawer__body">
      <div class="cherrie-stack cherrie-stack--12">
        <div class="cherrie-field">
          <label class="cherrie-field__label" for="dr-name">프로젝트 이름</label>
          <input class="cherrie-input" id="dr-name" value="새 프로젝트">
        </div>
        <p>멤버 12명이 이 프로젝트를 보고 있습니다. 공개 범위를 바꾸면 다음 접속부터 적용됩니다.</p>
        <p>자세한 권한은 별도 화면에서 고칩니다. 아래 단추로 권한 서랍을 겹쳐 열어 볼 수 있습니다.</p>
        <div>
          <button type="button" class="cherrie-btn cherrie-btn--secondary" data-cherrie-open="dr-stack">권한 설정 열기</button>
        </div>
      </div>
    </div>
    <div class="cherrie-drawer__foot">
      <button type="button" class="cherrie-btn cherrie-btn--secondary" data-cherrie-close>취소</button>
      <button type="button" class="cherrie-btn cherrie-btn--primary" data-cherrie-close>저장</button>
    </div>
  </section>
</dialog>
<dialog class="cherrie-overlay cherrie-overlay--drawer" id="dr-stack" data-cherrie="drawer" aria-labelledby="dr-stack-t">
  <section class="cherrie-drawer" style="--_w: 400px">
    <div class="cherrie-drawer__head">
      <h2 class="cherrie-drawer__title" id="dr-stack-t">권한 설정</h2>
      <button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="닫기"><i class="cherrie-icon" data-icon="x"></i></button>
    </div>
    <div class="cherrie-drawer__body">멤버별로 보기, 고치기, 관리 권한을 정합니다. 닫으면 아래 서랍으로 돌아갑니다.</div>
    <div class="cherrie-drawer__foot">
      <button type="button" class="cherrie-btn cherrie-btn--primary" data-cherrie-close>완료</button>
    </div>
  </section>
</dialog>
```

### 아래 시트

```html
<button type="button" class="cherrie-btn cherrie-btn--secondary" data-cherrie-open="dr-bottom">아래 시트 열기</button>
<dialog class="cherrie-overlay cherrie-overlay--drawer" id="dr-bottom" data-cherrie="drawer" aria-labelledby="dr-bottom-t">
  <section class="cherrie-drawer cherrie-drawer--bottom">
    <div class="cherrie-drawer__head">
      <h2 class="cherrie-drawer__title" id="dr-bottom-t">공유하기</h2>
      <button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="닫기"><i class="cherrie-icon" data-icon="x"></i></button>
    </div>
    <div class="cherrie-drawer__body">링크를 복사하거나 멤버에게 바로 보낼 수 있습니다. 링크를 아는 사람은 누구나 읽을 수 있습니다.</div>
    <div class="cherrie-drawer__foot">
      <button type="button" class="cherrie-btn cherrie-btn--secondary" data-cherrie-close>닫기</button>
      <button type="button" class="cherrie-btn cherrie-btn--primary" data-cherrie-close>링크 복사</button>
    </div>
  </section>
</dialog>
```

### 정적 모양

오른쪽 서랍

```html
<div class="cherrie-overlay cherrie-overlay--drawer">
  <section class="cherrie-drawer" style="--_w: 320px" role="dialog" aria-labelledby="dr-s-t">
    <div class="cherrie-drawer__head">
      <h2 class="cherrie-drawer__title" id="dr-s-t">프로젝트 설정</h2>
      <button type="button" class="cherrie-drawer__close" aria-label="닫기"><i class="cherrie-icon" data-icon="x"></i></button>
    </div>
    <div class="cherrie-drawer__body">이름, 공개 범위, 알림 같은 설정을 한곳에서 고칩니다.</div>
    <div class="cherrie-drawer__foot">
      <button type="button" class="cherrie-btn cherrie-btn--secondary">취소</button>
      <button type="button" class="cherrie-btn cherrie-btn--primary">저장</button>
    </div>
  </section>
</div>
```

## 소비자가 주는 것

- 제목, 본문, 발의 단추. 저장하지 않은 입력이 있을 때 닫을지는 제품이 정한다.

## 해야 할 것

- 저장은 발 오른쪽 맨 끝의 주 단추로 둔다.
- 서랍 위에 서랍을 열 단추는 아래 서랍 안에 둔다. 상세에서 관련 항목(연결된 결정·근거)을 따라갈 때 쓴다.
- 쌓이면 아래 단은 위에 쌓인 단 수만큼 24px씩 왼쪽으로 밀려 가장자리가 보이고 흐려진다. 막은 한 번만 깔린다.
- 둘째 단부터 머리 왼쪽에 「← 아래 단 제목」(`cherrie-drawer__back`)이 저절로 생긴다. 누르거나 Esc를 누르면 맨 위 단만 닫히고, 포커스는 그 단을 연 요소로 돌아간다.

```html
<section class="cherrie-drawer" role="dialog" aria-label="프로젝트 설정" style="--_w: 280px">
  <div class="cherrie-drawer__head"><h2 class="cherrie-drawer__title">프로젝트 설정</h2></div>
  <div class="cherrie-drawer__body">이름과 공개 범위를 고칩니다.</div>
  <div class="cherrie-drawer__foot"><button type="button" class="cherrie-btn cherrie-btn--secondary">취소</button><button type="button" class="cherrie-btn cherrie-btn--primary">저장</button></div>
</section>
```

## 하지 말 것

- 한 화면에서 끝나는 짧은 확인을 서랍에 담지 않는다.
- 4단 이상 쌓지 않는다.
- 머리 높이를 바꾸지 않는다. 서랍 머리는 상단 막대와 같은 56px라 화면의 가로선이 이어진다.
- 서랍 위에 `Dialog`를 겹치지 않는다.

```html
<section class="cherrie-drawer" role="dialog" aria-label="보관할까요?" style="--_w: 280px">
  <div class="cherrie-drawer__head"><h2 class="cherrie-drawer__title">보관할까요?</h2></div>
  <div class="cherrie-drawer__body">보관하면 목록에서 숨겨집니다.</div>
  <div class="cherrie-drawer__foot"><button type="button" class="cherrie-btn cherrie-btn--primary">이 항목 보관</button></div>
</section>
```

## 좁은 폭

README에 좁은 폭 절이 없다. 공통 규칙은 [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md)와 [간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)를 따른다. 390px에서 가로 넘침이 없어야 한다.

## 접근성

| 키 | 동작 |
| --- | --- |
| Esc | 막을 누르거나 Esc를 눌러도 닫힌다. |
| Tab | Tab 한 번이면 머리의 닫기 단추부터 차례로 간다. |

이 부품 CSS가 읽는 색 토큰끼리의 쌍 6개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-2` / `surface-hover`(밝음 9.67:1 · 어두움 7.98:1, 기준 4.5:1)이다.

## 행동

- 여는 단추 `data-cherrie-open="id"`, 닫는 단추 `data-cherrie-close`. 막을 누르거나 Esc를 눌러도 닫힌다.
- 막은 `<dialog>`이고 `showModal()`로 열린다. 이름(`aria-labelledby`·`aria-label`)은 `<dialog>`에 단다. 뒤 문서는 브라우저가 비활성으로 만들고, 닫히면 연 요소로 포커스가 돌아온다.
- 열리면 `data-autofocus`(또는 `autofocus`)가 달린 요소로 포커스가 간다. 없으면 패널(`cherrie-drawer`, `tabindex="-1"`) 자체가 포커스를 받고(`preventScroll`, 패널에는 윤곽을 그리지 않는다), 본문(`__body`)은 늘 맨 위(`scrollTop = 0`)에서 시작한다. 본문 아래쪽 조작부로 포커스를 보내 본문이 스크롤된 채 열리거나 그 단추에 포커스 윤곽이 남지 않게 하기 위해서다. Tab 한 번이면 머리의 닫기 단추부터 차례로 간다.
- 열자마자 입력을 받아야 하는 서랍(편집 폼)은 첫 입력 칸에 `data-autofocus`를 단다.
- 열린 동안 뒤 화면 스크롤이 막힌다(CSS `html:has(dialog:modal)`).
- 서랍 위에 서랍은 최대 3단이다. 아래 단은 흐려지고 브라우저가 비활성으로 두며, 위 단이 닫히면 돌아온다.
- 명령형: `Cherrie.drawer.open(id)`, `Cherrie.drawer.close(id)`.
- 손가락 화면(`pointer: coarse`)과 640px 미만 폭에서 닫기 단추(`cherrie-drawer__close`)는 보이는 크기(`control-sm`)를 그대로 두고 `::after`로 누름 범위만 44 × 44px 로 넓힌다(`Button` 아이콘 단추와 같은 방법).

## 움직임

- 열림 `duration-slow`, 패널 폭만큼 옆에서(translate 100%), `blur-small`, `ease-smooth-out`. 막은 투명도로 나타난다.
- 닫힘 `duration-medium`.

## 관련

- 관련 부품(README 글에 나온 차례): [Dialog](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Dialog.md), [Popover](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Popover.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md)
- 기초 규칙(이 부품이 읽는 토큰의 쪽): [간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md), [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md), [그림자](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/shadow.md), [글자](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/type.md), [모서리](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/radius.md), [색](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/color.md), [움직임](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/motion.md), [접근성](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/accessibility.md)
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
8. 위 「접근성」 키 표의 키를 하나씩 눌러 같은 동작이 일어나는지 본다.
9. 「하지 말 것」 목록을 한 줄씩 결과와 대조한다.

브라우저나 웹을 쓸 수 없어 위 번호 가운데 돌리지 못한 것이 있으면, 그 대신 글로 대조한다. 쓴 `cherrie-` 클래스가 모두 이 문서나 관련 짝 문서에 나오는지, `style`과 `<style>`의 색·간격이 모두 `var(--…)`인지, 글자 없는 단추에 `aria-label`이 있는지 본다. 돌리지 못한 확인은 결과 보고에 적는다.
