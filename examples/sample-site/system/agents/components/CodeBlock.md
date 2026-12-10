# CodeBlock

Cherrie 컴포넌트(분류: 내용). 머리줄(파일 이름·언어·복사)이 달린 코드 상자와, 글 속에 끼우는 인라인 코드다. 줄 번호·줄 강조·diff·긴 줄 처리·펼치기를 갖춘다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=CodeBlock>
- 원천: <https://yjun1806.github.io/armatura/components/CodeBlock/README.md>, <https://yjun1806.github.io/armatura/components/CodeBlock/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add CodeBlock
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

- 설정·명령·응답 예시처럼 여러 줄 코드를 보여 줄 때 쓴다.

### 쓰지 않을 때

- 글 속 낱말 하나(`order_id`, `retry()`)는 인라인 `cherrie-code`다.
- 코드를 고치게 하려면 코드 상자가 아니라 입력 칸(TextField)을 쓴다. 이 상자는 읽기 전용이다.

## 마크업

```html
<figure class="cherrie-code-block cherrie-code-block--numbered" data-cherrie="code-block"
        data-file="cart.js" data-lang="javascript" data-highlight="3,5-7">
  <pre><code>function total(items) { … }</code></pre>
</figure>

<p>주문 번호는 <code class="cherrie-code">order_id</code> 로 넘긴다.</p>
```

- 코드 속 `<`·`&` 는 `&lt;`·`&amp;` 로 적는다.
- 변형: `--numbered`(줄 번호, 선택되지 않음) · `--wrap`(긴 줄 줄바꿈, 기본은 가로 스크롤).
- 머리줄은 스크립트가 `data-file`·`data-lang` 으로 만든다. 언어는 `<code class="language-js">` 에서도 읽는다. 언어 이름은 아는 값이면 사람이 읽는 이름(`js` → JavaScript)이고, `text`·`plaintext`·`nohighlight`는 「텍스트」, 목록에 없는 값은 첫 글자만 대문자(`rust` → Rust)다. 다른 이름을 보이려면 `data-lang-label`을 준다.
- 인라인 코드(`cherrie-code`)는 한 덩어리다. 줄 안 상자(`inline-block`, `max-width: 100%`)라 붙임표에서 꺾이지 않고(「radius- / md」가 생기지 않는다) 줄에 남은 폭이 모자라면 통째로 다음 줄로 넘어간다. 줄 폭보다 긴 코드만 상자 안에서 꺾인다. 줄 안 상자 앞뒤는 브라우저가 줄바꿈 자리로 보므로, 칩 바로 뒤에 붙은 쉼표·조사(「`surface`,」, 「`TopNav`의」)가 「surface / ,」처럼 다음 줄 첫머리로 떨어질 수 있다. `bundle.js`가 칩(칩 하나만 담은 링크면 그 링크)과 바로 뒤 글자 조각을 `<span class="cherrie-code-glue">`로 감싸 한 덩어리로 둔다. 스크립트 없이 쓰는 쪽은 같은 span 을 손으로 단다. 링크 안 코드는 링크 밑줄을 그대로 받는다. 표 칸 안에서는 아예 꺾지 않고, 열이 모자라면 표가 가로로 스크롤된다. 고정폭 글꼴 스택에는 한글 대체 글꼴이 뒤따라 코드 속 한글 주석이 다른 글꼴로 비지 않는다. 다만 빈칸은 고정폭이라 한글 문장 줄(결과·안내)은 코드 글꼴로 쓰지 않는다.
- `--wrap`에서 칠한 낱조각(문자열·속성 이름처럼 안에 다른 조각이 없는 것)은 한 덩어리로 다음 줄로 넘어간다. `class="cherrie-field__label"`이 「cherrie-」 / 「field__label」로 갈리지 않는다. 태그 전체처럼 다른 조각을 담은 묶음, 주석, 줄의 첫 조각은 덩어리로 만들지 않는다. 그래야 감긴 줄이 들여쓰기를 지키고, 들여쓰기 빈칸만 든 줄이 생기지 않는다. 칠하지 않은 코드(highlight.js 없음)는 브라우저 기본 줄바꿈이다. 빈칸 없는 낱말 하나가 줄 폭보다 길면(긴 주소) 들여쓰기 뒤에 둘 수 없어 다음 줄 0열에서 시작한다.

## React로 쓰기

`cherrie/react`에서 가져온다(`CodeBlock`). 아래 코드는 부위가 놓이는 자리를 들여쓰기로 적은 부위 구조다. 부모가 정해지지 않은 부위는 맨 바깥 줄에 적었다. 내용과 `aria-*`·`role` 같은 속성은 위 「마크업」과 같게 준다. 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

```jsx
import { CodeBlock } from "cherrie/react";

<CodeBlock>
  <CodeBlock.Root>
    <CodeBlock.Head>
      <CodeBlock.File>…</CodeBlock.File>
      <CodeBlock.Lang>…</CodeBlock.Lang>
      <CodeBlock.Copy>
        <CodeBlock.CopyIcon>…</CodeBlock.CopyIcon>
        <CodeBlock.CopyLabel>…</CodeBlock.CopyLabel>
      </CodeBlock.Copy>
    </CodeBlock.Head>
    <CodeBlock.Body>
      <CodeBlock.Code>
        <CodeBlock.Line>
          <CodeBlock.Sign>…</CodeBlock.Sign>
        </CodeBlock.Line>
      </CodeBlock.Code>
    </CodeBlock.Body>
    <CodeBlock.Status>…</CodeBlock.Status>
    <CodeBlock.More>
      <CodeBlock.Expand>
        <CodeBlock.ExpandLabel>…</CodeBlock.ExpandLabel>
      </CodeBlock.Expand>
    </CodeBlock.More>
  </CodeBlock.Root>
</CodeBlock>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<CodeBlock.Root>` | `figure` | `cherrie-code-block` | `numbered?: boolean` · `wrapLines?: boolean` | 줄 나누기·칠하기·머리줄·펼칠 만큼 긴지 재기는 디자인 층(그리기)이 맡는다. 헤드리스는 복사와 펼치기만 한다 |
| `<CodeBlock.Head>` | `figcaption` | `cherrie-code-block__head` | 없음 |  |
| `<CodeBlock.File>` | `span` | `cherrie-code-block__file` | 없음 |  |
| `<CodeBlock.Lang>` | `span` | `cherrie-code-block__lang` | 없음 |  |
| `<CodeBlock.Copy>` | `button` | `cherrie-btn cherrie-btn--text cherrie-btn--sm cherrie-code-block__copy` | 없음 |  |
| `<CodeBlock.CopyIcon>` | `span` | `cherrie-code-block__copy-icon` | 없음 |  |
| `<CodeBlock.CopyLabel>` | `span` | `cherrie-code-block__copy-label` | 없음 | 「복사」·「복사했습니다」·「선택했습니다」. 글자는 헤드리스가 쓴다 |
| `<CodeBlock.Body>` | `div` | `cherrie-code-block__body` | 없음 |  |
| `<CodeBlock.Code>` | `pre` | 없음 | 없음 | pre. 복사는 이 칸의 줄마다 글자를 줄바꿈으로 이어 쓴다(빈 줄도 남는다) |
| `<CodeBlock.Line>` | `span` | `cherrie-code-block__line` | 없음 | 줄 하나. data-diff(add·del·ctx·hunk)·data-hl(강조). 줄 나누기는 src/design/code-lines.js |
| `<CodeBlock.Sign>` | `span` | `cherrie-code-block__sign` | 없음 | diff 줄 앞 기호(+·-). aria-hidden |
| `<CodeBlock.Status>` | `span` | `cherrie-code-block__status` | 없음 |  |
| `<CodeBlock.More>` | `div` | `cherrie-code-block__more` | 없음 |  |
| `<CodeBlock.Expand>` | `button` | `cherrie-btn cherrie-btn--text cherrie-btn--sm` | 없음 |  |
| `<CodeBlock.ExpandLabel>` | `span` | 없음 | 없음 | 「펼치기」·「접기」. 글자는 헤드리스가 쓴다 |

공급자(`<CodeBlock>`)는 DOM을 그리지 않고 상태를 쥔다.

- 옵션: `collapsible?: boolean`
- 명령형 API: `copy()` · `toggle()`. 공급자 `apiRef`로 받거나 공급자 안에서 `CodeBlock.useApi()`로 읽는다.
- 사건: 이 문서의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).
- 모양 없이 행동만 쓰려면 `CodeBlock.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 [헤드리스 층](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/headless.md)에 있다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://yjun1806.github.io/armatura/components/CodeBlock/preview.html?example=<이름>`을 연다.

### 줄 번호와 줄 강조

줄 번호 + 줄 강조(3, 5-7) · 복사 단추를 누르면 코드가 복사된다

```html
<figure class="cherrie-code-block cherrie-code-block--numbered" data-cherrie="code-block" data-file="cart.js" data-lang="javascript" data-highlight="3,5-7">
  <pre><code>// 장바구니 합계를 구한다
function total(items, coupon) {
  const sum = items.reduce((acc, item) => {
    return acc + item.price * item.qty;
  }, 0);
  const discount = coupon ? Math.round(sum * coupon.rate) : 0;
  return { sum, discount, pay: sum - discount };
}

console.log(total([{ price: 12900, qty: 2 }], { rate: 0.1 }));</code></pre>
</figure>
```

### 언어별 칠하기

CSS · Python · Bash · JSON

```html
<div class="cherrie-stack cherrie-stack--8">
  <figure class="cherrie-code-block" data-cherrie="code-block" data-file="button.css" data-lang="css">
    <pre><code>.cherrie-btn:focus-visible {
  outline: 2px solid var(--cherrie-focus-ring);
  outline-offset: 2px;
}
@media (min-width: 768px) {
  .cherrie-btn--block { width: auto; }
}</code></pre>
  </figure>
  <figure class="cherrie-code-block" data-cherrie="code-block" data-file="report.py" data-lang="python">
    <pre><code>from dataclasses import dataclass

@dataclass
class Order:
    id: int
    amount: float

def paid(orders: list[Order]) -> float:
    """결제 완료 금액의 합"""
    return sum(o.amount for o in orders if o.amount > 0)</code></pre>
  </figure>
  <figure class="cherrie-code-block" data-cherrie="code-block" data-lang="bash">
    <pre><code># 의존성을 설치하고 개발 서버를 연다
cd my-app && npm install
export PORT=3000
npm run dev -- --port "$PORT"</code></pre>
  </figure>
  <figure class="cherrie-code-block" data-cherrie="code-block" data-file="response.json" data-lang="json">
    <pre><code>{
  "id": 20481,
  "status": "paid",
  "items": [{ "sku": "A-100", "qty": 2 }],
  "coupon": null
}</code></pre>
  </figure>
</div>
```

### diff

줄 앞 + / - 에 따라 바탕이 칠해진다

```html
<figure class="cherrie-code-block cherrie-code-block--numbered" data-cherrie="code-block" data-file="cart.js" data-lang="javascript" data-diff>
  <pre><code>@@ -1,5 +1,6 @@
 function total(items) {
-  let sum = 0;
-  for (const i of items) sum += i.price;
+  const sum = items.reduce((a, i) => a + i.price * i.qty, 0);
+  if (sum &lt; 0) throw new Error("합계가 음수입니다");
   return sum;
 }</code></pre>
</figure>
```

### 긴 줄

기본은 가로 스크롤, cherrie-code-block--wrap 은 줄바꿈

```html
<div class="cherrie-stack cherrie-stack--8">
  <figure class="cherrie-code-block cherrie-code-block--numbered" data-cherrie="code-block" data-file="deploy.sh" data-lang="bash">
    <pre><code>curl --fail --silent --show-error --location --header "Authorization: Bearer $TOKEN" --header "Content-Type: application/json" --data '{"ref":"main","environment":"staging"}' https://api.example.com/v1/deployments
echo "배포 요청을 보냈습니다"</code></pre>
  </figure>
  <figure class="cherrie-code-block cherrie-code-block--wrap" data-cherrie="code-block" data-file="deploy.sh" data-lang="bash">
    <pre><code>curl --fail --silent --show-error --location --header "Authorization: Bearer $TOKEN" --header "Content-Type: application/json" --data '{"ref":"main","environment":"staging"}' https://api.example.com/v1/deployments
echo "배포 요청을 보냈습니다"</code></pre>
  </figure>
</div>
```

### 최대 높이

(160px)를 넘으면 「펼치기」

```html
<figure class="cherrie-code-block cherrie-code-block--numbered" data-cherrie="code-block" data-file="routes.js" data-lang="javascript" data-max-height="160">
  <pre><code>const routes = [
  { path: "/", name: "home" },
  { path: "/orders", name: "orders" },
  { path: "/orders/:id", name: "order-detail" },
  { path: "/customers", name: "customers" },
  { path: "/customers/:id", name: "customer-detail" },
  { path: "/reports", name: "reports" },
  { path: "/reports/:id", name: "report-detail" },
  { path: "/settings", name: "settings" },
  { path: "/settings/members", name: "members" },
  { path: "/settings/billing", name: "billing" },
  { path: "/help", name: "help" },
];

export default routes;</code></pre>
</figure>
```

### 인라인 코드

```html
<p>주문 번호는 <code class="cherrie-code">order_id</code> 로 넘기고, 실패하면 <code class="cherrie-code">retry()</code> 를 한 번만 부릅니다.</p>
```

### 라이브러리 없이

번호·복사는 그대로

```html
<figure class="cherrie-code-block cherrie-code-block--numbered" data-cherrie="code-block" data-file="memo.txt" data-lang="nohighlight">
  <pre><code>highlight.js 가 없거나 언어를 모르면
글자는 칠하지 않고 그대로 둡니다.</code></pre>
</figure>
```

## 소비자가 주는 것

- 코드 원문, 언어(`data-lang`), 파일 이름(있으면).
- highlight.js 와 필요한 언어. 라이브러리의 기본 테마 CSS 는 불러오지 않는다. `.hljs-*` 클래스를 `code-*` 토큰에 잇는 규칙이 `code-block.css` 에 있다.

## 해야 할 것

- 파일 이름이 있으면 머리줄에 적어 어디에 넣을 코드인지 알린다.
- diff 의 기호 색은 `success-text`·`danger-text` 다. 색만으로 말하지 않게 `+`·`-` 글자를 그대로 둔다.

```html
<figure class="cherrie-code-block" data-file="cart.js">
  <pre><code>function total(items) {
  return items.reduce((s, i) => s + i.price, 0);
}</code></pre>
</figure>
```

## 하지 말 것

- 코드에 리터럴 색을 직접 입히지 않는다. 문법 색은 `code-*` 토큰만 쓴다.
- highlight.js 기본 테마 CSS 를 함께 불러오지 않는다. 두 테마와 토큰이 어긋난다.
- 사용자 입력을 이스케이프 없이 `pre > code` 안에 넣지 않는다.

```html
<figure class="cherrie-code-block">
  <pre><code><span style="color: #c678dd">function</span> total(items) { … }</code></pre>
</figure>
```

## 좁은 폭

### 좁은 폭과 넘침

- 긴 줄이 넘치면 더 있는 쪽 끝이 24px 흐려진다(`pre`에 `data-overflow-start`·`data-overflow-end`, 코어 스크립트가 잰다). 줄 끝 여백은 줄(`__line`)의 오른쪽 안쪽 여백 16px이 맡는다.

## 접근성

이 부품 CSS가 읽는 색 토큰끼리의 쌍 38개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `code-comment` / `code-added-bg`(밝음 5.26:1 · 어두움 5.0:1, 기준 4.5:1)이다.

## 행동

- `data-highlight="3,5-7"` 줄 강조. `data-diff` 는 줄 앞 `+`·`-` 로 바탕을 칠하고(`data-lang="diff"` 도 같다), 칠할 언어는 `data-lang` 이 정한다.
- `data-max-height="240"` 을 넘으면 「펼치기」 단추가 생긴다(`aria-expanded`).
- 복사 단추는 `clipboard` 로 원문을 복사하고 1.5초 동안 체크 아이콘과 「복사했습니다」를 보인다. 막히거나 1초 안에 답이 없으면 글자를 선택해 두고 직접 복사하라고 알린다. `data-copy="false"` 로 끈다.
- `window.hljs`(highlight.js)가 있으면 칠하고, 없거나 모르는 언어면 칠하지 않은 채로 둔다. 상자 자체는 라이브러리에 기대지 않는다.
- 코드 영역은 `tabindex="0"` 이라 키보드로 가로 스크롤한다.

## 움직임

- 복사 아이콘 교체: `duration-quick`, `scale-large`→1, 투명도, `ease-smooth-out`.
- 펼치기 화살표 회전: `duration-quick`. 높이는 움직이지 않는다.

## 관련

- 관련 부품(README 글에 나온 차례): [TextField](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TextField.md), [TopNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TopNav.md)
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
