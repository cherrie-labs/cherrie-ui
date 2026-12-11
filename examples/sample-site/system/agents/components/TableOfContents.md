# TableOfContents

Cherrie 컴포넌트(분류: 탐색). 쪽 안의 절로 건너가는 목차다. 넓은 폭에서는 본문 옆에 붙어 따라오며 지금 읽는 절을 표시하고, 좁은 폭에서는 본문 위의 접힌 단추 한 줄이 된다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=TableOfContents>
- 원천: <https://yjun1806.github.io/armatura/components/TableOfContents/README.md>, <https://yjun1806.github.io/armatura/components/TableOfContents/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add TableOfContents
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 37개(토큰 포함)와 스크립트 20개 · 아이콘 10개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 39.0KB · JS 약 55.9KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/app-shell.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/heading.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/page.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/stack.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table-of-contents.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/funnel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/03-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/drawer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/multi-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/table-of-contents.min.js"></script>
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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `app-shell.css`, `avatar.css`, `bottom-sheet.css`, `button.css`, `chart.css`, `chat.css`, `code-block.css`, `context-menu.css`, `diagram.css`, `dialog.css`, `drawer.css`, `field.css`, `filter-bar.css`, `heading.css`, `icon.css`, `listbox.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `multi-select.css`, `page.css`, `prose.css`, `segmented.css`, `select.css`, `skeleton.css`, `spinner.css`, `stack.css`, `table-of-contents.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `03-listbox.js`, `bottom-sheet.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `filter-bar.js`, `mermaid-actions.js`, `mermaid.js`, `multi-select.js`, `select.js`, `table-of-contents.js`. 아이콘: `arrow-down`, `arrow-left`, `caret-down`, `check`, `copy`, `funnel`, `plus`, `trash`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 한 쪽이 화면 서너 개보다 길고 `h2` 절이 셋 이상일 때 쓴다. 문서·설정 안내·긴 상세 쪽이 여기에 든다.

### 쓰지 않을 때

- 쪽 사이를 오가는 탐색은 `SidebarNav`다. 이 목차는 한 쪽 안에서만 움직인다.
- 절마다 건수를 보이며 그 절로 가는 타일 줄은 `SectionSummary`다. 목차는 글자 목록이다.
- 같은 자리의 내용을 바꾸는 일은 `Tabs`다. 목차는 스크롤 자리만 옮긴다.

## 마크업

```html
<nav class="cherrie-toc cherrie-toc--sticky" data-cherrie="toc" data-fold="1200" aria-label="이 쪽 목차">
  <p class="cherrie-toc__title">이 쪽 목차</p>
  <ol class="cherrie-toc__list">
    <li><a class="cherrie-toc__link" href="#s-color">색</a>
      <ol class="cherrie-toc__list">
        <li><a class="cherrie-toc__link" href="#s-color-text">글자</a></li>
      </ol>
    </li>
    <li><a class="cherrie-toc__link" href="#s-type">글자</a></li>
  </ol>
</nav>
```

```js
// 본문 제목(h2[id]·h3[id])으로 목록을 만든다. 만든 항목 수를 돌려준다
Cherrie.toc.fromHeadings(toc, document.getElementById("view"));
```

- 목록은 왼쪽 1px `border-subtle` 선 위에 선다. 링크는 `body-sm`(14/20) `text-2`이고, 하위 절은 24px 들여 쓴다. 두 단계(`h2`·`h3`)까지만 쓴다.
- 지금 읽는 절의 링크는 `aria-current="location"`이다. 글자가 `text` 600으로 오르고 왼쪽 선 위에 2px `key` 막대가 선다.
- `cherrie-toc--sticky`는 머리 막대(`--cherrie-bar`) 아래 24px에 붙어 따라온다. 목록이 화면보다 길면 목차 안에서 스크롤하고, 지금 링크가 보이도록 목차만 움직인다. 붙는 높이는 `--_top`으로 바꾼다.
- 제목(`cherrie-toc__title`)은 `overline` `text-3`이다. 제목이 없으면 `nav`의 `aria-label`이 이름이다.
- 제목에 `data-toc-label`을 달면 `fromHeadings`가 그 글자를 목차 이름으로 쓴다. 긴 제목을 목차에서만 줄일 때 쓴다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. `aria-*`·`role` 같은 속성은 위 「마크업」과 같게 주고, 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

```jsx
import { TableOfContents } from "cherrie/react";

<TableOfContents>
  <TableOfContents.Root>
    <TableOfContents.Title>…</TableOfContents.Title>
    <TableOfContents.List>
      <TableOfContents.Link>…</TableOfContents.Link>
    </TableOfContents.List>
  </TableOfContents.Root>
  <TableOfContents.Target>…</TableOfContents.Target>
  <TableOfContents.Scroller>…</TableOfContents.Scroller>
</TableOfContents>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<TableOfContents.Root>` | `nav` | `cherrie-toc` | `variant?: "sticky" \| "fold"` | 이름(aria-label·aria-labelledby)이 없으면 헤드리스가 「이 쪽 목차」를 단다. 스크롤 상자가 창이 아니면 data-scroll-target 에 상자 id, 폭으로 접으려면 data-fold 에 px |
| `<TableOfContents.Title>` | `p` | `cherrie-toc__title` | 없음 |  |
| `<TableOfContents.List>` | `ol` | `cherrie-toc__list` | 없음 |  |
| `<TableOfContents.Link>` | `a` | `cherrie-toc__link` | 없음 |  |
| `<TableOfContents.Target>` | `section` | 없음 | 없음 | 링크의 href(#id)가 가리키는 절. 목차 밖 본문에 있다 |
| `<TableOfContents.Scroller>` | `div` | 없음 | 없음 | data-scroll-target 이 가리키는 스크롤 상자 |

공급자(`<TableOfContents>`)는 DOM을 그리지 않고 상태를 쥔다.

- 옵션: `offset?: number` · `fold?: number` · `target?: string` · `title?: string`
- 명령형 API: `refresh()` · `open()` · `close()` · `build()` · `fromHeadings()`. 공급자 `apiRef`로 받거나 공급자 안에서 `TableOfContents.useApi()`로 읽는다.
- 사건: 이 문서의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).
- 모양 없이 행동만 쓰려면 `TableOfContents.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 [헤드리스 층](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/headless.md)에 있다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://yjun1806.github.io/armatura/components/TableOfContents/preview.html?example=<이름>`을 연다.

### 넓은 폭

본문 옆에 붙이는 배치는 쪽 틀(cherrie-page[data-frame="read"])이 준다. 미리보기는 높이 320px 스크롤 상자 안에 본문과 목차를 두 열로 놓았다

```html
<article class="cherrie-stack cherrie-stack--24">
  <section>
    <h2 class="cherrie-heading cherrie-heading--2" id="toc-color">색 — 두 층</h2>
    <p class="cherrie-text">토큰은 두 층이다. 원시 팔레트(<code class="cherrie-code">neutral-*</code>, <code class="cherrie-code">brand-*</code>)는 값을 담고, 의미 토큰(<code class="cherrie-code">bg</code>, <code class="cherrie-code">surface</code>, <code class="cherrie-code">text</code>)은 쓰임을 담는다.</p>
    <h3 class="cherrie-heading cherrie-heading--3" id="toc-status">상태 색</h3>
    <p class="cherrie-text">색 하나에 뜻 하나다.</p>
  </section>
  <section>
    <h2 class="cherrie-heading cherrie-heading--2" id="toc-type">글자</h2>
    <p class="cherrie-text">세 역할이다. 제목·큰 숫자는 <code class="cherrie-code">font-display</code>, 본문은 <code class="cherrie-code">font-sans</code>, 코드는 <code class="cherrie-code">font-mono</code>다.</p>
  </section>
  <section>
    <h2 class="cherrie-heading cherrie-heading--2" id="toc-space">간격 — 두 단계 리듬</h2>
    <p class="cherrie-text">간격은 <code class="cherrie-code">space-*</code>에서 고른다. 원시 px를 새로 만들지 않는다.</p>
  </section>
  <section>
    <h2 class="cherrie-heading cherrie-heading--2" id="toc-align">정렬 — 선을 잇는다</h2>
    <p class="cherrie-text">상단 막대의 제목과 본문의 제목은 같은 세로선에서 시작한다.</p>
  </section>
  <section>
    <h2 class="cherrie-heading cherrie-heading--2" id="toc-shape">모양 — 모양 하나에 뜻 하나</h2>
    <p class="cherrie-text">모서리·높이·테두리가 그 요소가 누르는 것인지 읽는 것인지를 말한다.</p>
  </section>
</article>
<nav class="cherrie-toc cherrie-toc--sticky" data-cherrie="toc" data-scroll-target="toc-scroll" data-offset="24" aria-label="이 쪽 목차">
  <p class="cherrie-toc__title">이 쪽 목차</p>
  <ol class="cherrie-toc__list">
    <li>
      <a class="cherrie-toc__link" href="#toc-color">색 — 두 층</a>
      <ol class="cherrie-toc__list">
        <li><a class="cherrie-toc__link" href="#toc-status">상태 색</a></li>
      </ol>
    </li>
    <li><a class="cherrie-toc__link" href="#toc-type">글자</a></li>
    <li><a class="cherrie-toc__link" href="#toc-space">간격 — 두 단계 리듬</a></li>
    <li><a class="cherrie-toc__link" href="#toc-align">정렬 — 선을 잇는다</a></li>
    <li><a class="cherrie-toc__link" href="#toc-shape">모양 — 모양 하나에 뜻 하나</a></li>
  </ol>
</nav>
```

### 좁은 폭 · 접힘

본문 위의 접힌 단추(cherrie-toc--fold). 누르면 펼쳐진다

```html
<nav class="cherrie-toc cherrie-toc--fold" data-cherrie="toc" aria-label="이 쪽 목차 (접힘)">
  <p class="cherrie-toc__title">이 쪽 목차</p>
  <ol class="cherrie-toc__list">
    <li><a class="cherrie-toc__link" href="#toc-color">색 — 두 층</a></li>
    <li><a class="cherrie-toc__link" href="#toc-type">글자</a></li>
    <li><a class="cherrie-toc__link" href="#toc-space">간격 — 두 단계 리듬</a></li>
  </ol>
</nav>
```

### 좁은 폭 · 펼침

펼친 모습

```html
<nav class="cherrie-toc cherrie-toc--fold" data-cherrie="toc" id="toc-open" aria-label="이 쪽 목차 (펼침)">
  <p class="cherrie-toc__title">이 쪽 목차</p>
  <ol class="cherrie-toc__list">
    <li><a class="cherrie-toc__link" href="#toc-color">색 — 두 층</a></li>
    <li><a class="cherrie-toc__link" href="#toc-type">글자</a></li>
    <li><a class="cherrie-toc__link" href="#toc-space">간격 — 두 단계 리듬</a></li>
  </ol>
</nav>
<script>
  /* 좁은 폭에서 목차를 펼친 채로 보인다. 행동이 붙은 뒤(load) 연다 */
  window.addEventListener("load", () => Cherrie.toc.open("toc-open"));
</script>
```

## 소비자가 주는 것

- 절 제목의 `id`와 목차에 보일 이름. 또는 `fromHeadings`로 만들 제목들.
- 쪽 배치 안의 자리. 넓은 폭에서 본문 오른쪽 칸, 좁은 폭에서 본문 위에 두는 일은 제품의 배치가 한다.

## 해야 할 것

- 목차 이름은 절 제목 그대로 쓴다. 다른 말로 바꾸면 눌러서 간 자리에서 같은 글자를 찾지 못한다.
- 절이 둘 이하인 쪽에는 목차를 두지 않는다. `fromHeadings`가 돌려준 수가 2 이하이면 목차를 숨긴다.

```html
<nav class="cherrie-toc" aria-label="이 쪽 목차" style="inline-size: min(100%, 200px)">
  <p class="cherrie-toc__title">이 쪽 목차</p>
  <ol class="cherrie-toc__list">
    <li><a class="cherrie-toc__link" href="#" aria-current="true">결제 수단 바꾸기</a></li>
    <li><a class="cherrie-toc__link" href="#">청구서 받기</a></li>
  </ol>
</nav>
```

## 하지 말 것

- 쪽 사이 링크를 섞지 않는다. 목차의 링크는 모두 같은 쪽의 `#id`다.
- 세 단계 넘게 겹치지 않는다. `h4`는 목차에 넣지 않는다.
- 지금 절 표시를 클래스로 따로 만들지 않는다. `aria-current`가 모양과 읽기를 함께 맡는다.

```html
<nav class="cherrie-toc" aria-label="이 쪽 목차" style="inline-size: min(100%, 200px)">
  <p class="cherrie-toc__title">이 쪽 목차</p>
  <ol class="cherrie-toc__list">
    <li><a class="cherrie-toc__link" href="#" aria-current="true">결제 수단 바꾸기</a></li>
    <li><a class="cherrie-toc__link" href="#">요금제 비교 (다른 쪽)</a></li>
  </ol>
</nav>
```

## 좁은 폭

- `data-fold="1200"`이면 화면 폭이 1200px보다 좁을 때 접힌다(`data-folded`). `cherrie-toc--fold`는 폭과 상관없이 늘 접힌다.
- 읽는 쪽 틀의 옆 칸(`.cherrie-page[data-frame="read"] > .cherrie-page__aside`) 안에 두면 `data-fold` 없이 쪽 틀이 접힘을 정한다. 쪽 안쪽 폭이 896px보다 좁으면 접혀 본문 위로 오고, 쪽 틀 폭이 바뀔 때마다 다시 본다(`Page`). 앱 틀 본문 안에서는 목차가 본문 위 여백(`page-pad-top`) 높이에 멈춘다.
- 접힌 목차는 테두리 상자 안의 단추 한 줄이다. 단추에는 목차 이름, 「·」 뒤에 지금 읽는 절 이름(말줄임), 갈매기가 놓인다. 누르면 목록이 단추 아래로 펼쳐지고 갈매기가 180도 돈다.
- 펼친 목록에서 링크를 누르면 목록이 닫힌다. Esc도 닫고 포커스를 단추로 돌려준다.
- 접힌 목록의 지금 링크는 선 막대 대신 `accent-soft` 바탕 + `accent-text`다.
- 손가락 화면(`pointer: coarse`)에서 접힌 목록의 링크와 단추는 한 줄 44px다.

## 접근성

| 키 | 동작 |
| --- | --- |
| Esc | Esc도 닫고 포커스를 단추로 돌려준다. |
| Tab · Enter | Tab으로 링크를 옮기고 Enter로 그 절로 간다. |
| Enter · Space | 접힌 목차는 단추를 Enter·Space로 펼친다. |

이 부품 CSS가 읽는 색 토큰끼리의 쌍 13개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `key` / `accent-soft`(밝음 3.32:1 · 어두움 3.78:1, 기준 3:1)이다.

## 행동

- `data-cherrie="toc"`가 링크의 `#id`가 가리키는 요소를 찾아, 스크롤할 때마다 기준선을 지난 마지막 절을 지금 절로 고른다. 기준선은 `data-offset`(px), 없으면 문서의 `scroll-padding-top` + 8px에 절 제목의 `scroll-margin-top`을 더한 선이다. 목차 링크로 간 제목이 멈추는 자리와 같아, 누른 절이 곧바로 지금 절이 된다. `TopNav`가 있는 문서는 `scroll-padding-top`이 `--cherrie-bar`라 따로 줄 것이 없다.
- 쪽 끝까지 내려오면 화면 안에 들어온 마지막 절을 고른다. 마지막 절이 짧아도 목차의 마지막 항목이 켜진다.
- 창이 아니라 상자 안에서 스크롤하면 `data-scroll-target="상자 id"`를 단다. 앱 틀 본문(`cherrie-app-shell__main`) 안의 목차는 따로 달지 않아도 본문을 스크롤 상자로 쓴다.
- 지금 절이 바뀌면 `cherrie-toc:change`(`detail.id`, `detail.link`)가 오른다.
- 명령형: `Cherrie.toc.build(el, [{ id, label, level }])` · `.fromHeadings(el, root, selector)` · `.refresh(el)`(본문이 바뀐 뒤 다시 찾기) · `.open(el)` · `.close(el)`.
- 키보드: Tab으로 링크를 옮기고 Enter로 그 절로 간다. 접힌 목차는 단추를 Enter·Space로 펼친다.

## 움직임

- 링크 글자색 전환은 `duration-quick`, `ease-smooth-out`이다. 접힌 단추의 갈매기는 `duration-fast`로 돈다. 목록 높이와 지금 막대 자리는 움직이지 않는다.

## 관련

- 관련 부품(README 글에 나온 차례): [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [SectionSummary](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SectionSummary.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [TopNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TopNav.md)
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
8. 위 「접근성」 키 표의 키를 하나씩 눌러 같은 동작이 일어나는지 본다.
9. 「하지 말 것」 목록을 한 줄씩 결과와 대조한다.

브라우저나 웹을 쓸 수 없어 위 번호 가운데 돌리지 못한 것이 있으면, 그 대신 글로 대조한다. 쓴 `cherrie-` 클래스가 모두 이 문서나 관련 짝 문서에 나오는지, `style`과 `<style>`의 색·간격이 모두 `var(--…)`인지, 글자 없는 단추에 `aria-label`이 있는지 본다. 돌리지 못한 확인은 결과 보고에 적는다.
