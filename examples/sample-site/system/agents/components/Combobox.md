# Combobox

Cherrie 컴포넌트(분류: 입력). 검색되는 선택 상자. 입력 칸에 글자를 치면 목록이 걸러지고, 하나를 골라 폼 값으로 담는다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=Combobox>
- 원천: <https://yjun1806.github.io/armatura/components/Combobox/README.md>, <https://yjun1806.github.io/armatura/components/Combobox/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add Combobox
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 34개(토큰 포함)와 스크립트 20개 · 아이콘 12개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 34.6KB · JS 약 56.6KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/combobox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/stack.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/funnel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/globe-simple.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/map-pin.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/03-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/combobox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/drawer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/multi-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/select.min.js"></script>
```

이 묶음에 든 아이콘: `arrow-down`, `arrow-left`, `caret-down`, `check`, `copy`, `funnel`, `globe-simple`, `map-pin`, `plus`, `trash`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `avatar.css`, `bottom-sheet.css`, `button.css`, `chart.css`, `chat.css`, `code-block.css`, `combobox.css`, `context-menu.css`, `diagram.css`, `dialog.css`, `drawer.css`, `field.css`, `filter-bar.css`, `icon.css`, `listbox.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `multi-select.css`, `prose.css`, `segmented.css`, `select.css`, `skeleton.css`, `spinner.css`, `stack.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `03-listbox.js`, `bottom-sheet.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `combobox.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `filter-bar.js`, `mermaid-actions.js`, `mermaid.js`, `multi-select.js`, `select.js`. 아이콘: `arrow-down`, `arrow-left`, `caret-down`, `check`, `copy`, `funnel`, `globe-simple`, `map-pin`, `plus`, `trash`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 고를 것이 열 개를 넘어 `Select`로는 찾기 어려울 때 쓴다(나라·도시·담당자).
- 서버에서 검색해야 하는 긴 목록도 같은 칸으로 쓴다(`data-async`).

### 쓰지 않을 때

- 열 개 이하라 찾을 필요가 없으면 `Select`를 쓴다(휴대폰에서는 바닥 시트로 열린다). 여러 개를 고르면 `MultiSelect`, 자유 입력이면 `TagInput`이다.

## 마크업

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="country">나라</label>
  <div class="cherrie-combobox" data-cherrie="combobox" data-name="country">
    <div class="cherrie-combobox__control">
      <input class="cherrie-combobox__input" id="country" type="text" placeholder="나라 이름을 검색합니다">
    </div>
    <select class="cherrie-combobox__source" hidden>
      <option value="kr" selected>대한민국</option>
      <optgroup label="유럽"><option value="fr" data-meta="프랑스어">프랑스</option></optgroup>
    </select>
  </div>
</div>
```

- 옵션 원천은 `option`·`optgroup`이다. `data-icon`은 아이콘 이름, `data-meta`는 오른쪽 보조 글자, `disabled`는 꺼진 항목이다. 스크립트에서는 옵션 배열(`{ value, label, icon, meta, group, disabled }`)을 줘도 된다.
- 지우기·열기 단추와 숨은 `input`(폼 값)은 스크립트가 만든다. `data-name`(또는 칸의 `name`)이 폼 이름이 된다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. `aria-*`·`role` 같은 속성은 위 「마크업」과 같게 주고, 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

```jsx
import { Combobox } from "cherrie/react";

<Combobox>
  <Combobox.Field>
    <Combobox.InputGroup>
      <Combobox.Input />
    </Combobox.InputGroup>
    <Combobox.Source>
      <Combobox.Option>…</Combobox.Option>
    </Combobox.Source>
  </Combobox.Field>
</Combobox>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<Combobox.Field>` | `div` | `cherrie-combobox` | 없음 |  |
| `<Combobox.InputGroup>` | `div` | `cherrie-combobox__control` | 없음 |  |
| `<Combobox.Input>` | `input` | `cherrie-combobox__input` | 없음 |  |
| `<Combobox.Source>` | `select` | `cherrie-combobox__source` | 없음 |  |
| `<Combobox.Option>` | `option` | 없음 | 없음 |  |

공급자(`<Combobox>`)는 DOM을 그리지 않고 상태를 쥔다.

- 제어 값: `open` · `defaultOpen` · `onOpenChange`. 값 prop(`open`)을 주면 제어 모드이고, 사용자가 조작하면 요청만 온다(`onOpenChange`).
- 제어 값: `value` · `defaultValue` · `onValueChange`. 값 prop(`value`)을 주면 제어 모드이고, 사용자가 조작하면 요청만 온다(`onValueChange`).
- 옵션: `disabled?: boolean` · `readOnly?: boolean` · `invalid?: boolean` · `async?: boolean` · `creatable?: boolean` · `debounce?: number` · `name?: string` · `emptyText?: string` · `loadingText?: string` · `inputValue?: string` · `hiddenValue?: string`
- 명령형 API: `setOptions()` · `setLoading()` · `setValue()` · `getValue()` · `open()` · `close()` · `clear()`. 공급자 `apiRef`로 받거나 공급자 안에서 `Combobox.useApi()`로 읽는다.
- 사건: 이 문서의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).
- 모양 없이 행동만 쓰려면 `Combobox.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 [헤드리스 층](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/headless.md)에 있다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://yjun1806.github.io/armatura/components/Combobox/preview.html?example=<이름>`을 연다.

### 글자 맞춤

나라 30곳. 「일」「아」를 치면 일치한 글자가 굵게 보인다

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="cb-country">나라</label>
  <div class="cherrie-combobox" data-cherrie="combobox" data-name="country" id="cb-country-root">
    <div class="cherrie-combobox__control">
      <input class="cherrie-combobox__input" id="cb-country" type="text" placeholder="나라 이름을 검색합니다" aria-describedby="cb-country-help">
    </div>
    <select class="cherrie-combobox__source" hidden>
      <option value="kr" data-meta="아시아">대한민국</option>
      <option value="jp" data-meta="아시아">일본</option>
      <option value="cn" data-meta="아시아">중국</option>
      <option value="tw" data-meta="아시아">대만</option>
      <option value="vn" data-meta="아시아">베트남</option>
      <option value="th" data-meta="아시아">태국</option>
      <option value="sg" data-meta="아시아">싱가포르</option>
      <option value="in" data-meta="아시아">인도</option>
      <option value="id" data-meta="아시아">인도네시아</option>
      <option value="ph" data-meta="아시아">필리핀</option>
      <option value="au" data-meta="오세아니아">호주</option>
      <option value="nz" data-meta="오세아니아">뉴질랜드</option>
      <option value="us" data-meta="북아메리카">미국</option>
      <option value="ca" data-meta="북아메리카">캐나다</option>
      <option value="mx" data-meta="북아메리카">멕시코</option>
      <option value="br" data-meta="남아메리카">브라질</option>
      <option value="ar" data-meta="남아메리카">아르헨티나</option>
      <option value="cl" data-meta="남아메리카">칠레</option>
      <option value="gb" data-meta="유럽">영국</option>
      <option value="fr" data-meta="유럽">프랑스</option>
      <option value="de" data-meta="유럽">독일</option>
      <option value="es" data-meta="유럽">스페인</option>
      <option value="it" data-meta="유럽">이탈리아</option>
      <option value="nl" data-meta="유럽">네덜란드</option>
      <option value="se" data-meta="유럽">스웨덴</option>
      <option value="no" data-meta="유럽">노르웨이</option>
      <option value="tr" data-meta="유럽">튀르키예</option>
      <option value="eg" data-meta="아프리카">이집트</option>
      <option value="za" data-meta="아프리카">남아프리카공화국</option>
      <option value="ke" data-meta="아프리카">케냐</option>
    </select>
  </div>
  <div class="cherrie-field__help" id="cb-country-help">위아래 화살표로 고르고 Enter로 정합니다. Esc로 닫습니다.</div>
</div>
```

### 묶음과 아이콘

묶음 머리·아이콘·꺼진 항목·「새로 만들기」

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="cb-city">출장 도시</label>
  <div class="cherrie-combobox" data-cherrie="combobox" data-name="city" data-creatable id="cb-city-root">
    <div class="cherrie-combobox__control">
      <input class="cherrie-combobox__input" id="cb-city" type="text" placeholder="도시를 고르거나 직접 추가합니다">
    </div>
    <select class="cherrie-combobox__source" hidden>
      <optgroup label="한국">
        <option value="seoul" data-icon="map-pin" data-meta="본사">서울</option>
        <option value="busan" data-icon="map-pin">부산</option>
        <option value="jeju" data-icon="map-pin" data-meta="준비 중" disabled>제주</option>
      </optgroup>
      <optgroup label="일본">
        <option value="tokyo" data-icon="map-pin">도쿄</option>
        <option value="osaka" data-icon="map-pin">오사카</option>
        <option value="fukuoka" data-icon="map-pin" data-meta="예약 마감" disabled>후쿠오카</option>
      </optgroup>
      <optgroup label="유럽">
        <option value="paris" data-icon="globe-simple">파리</option>
        <option value="london" data-icon="globe-simple">런던</option>
        <option value="berlin" data-icon="globe-simple">베를린</option>
      </optgroup>
    </select>
  </div>
  <div class="cherrie-field__help">목록에 없는 도시는 「새로 만들기」 행으로 추가합니다.</div>
</div>
```

### 비동기 검색

가짜 서버가 0.4초 뒤에 답한다

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="cb-async">나라 검색(서버)</label>
  <div class="cherrie-combobox" data-cherrie="combobox" data-async data-name="country-remote" id="cb-async-root">
    <div class="cherrie-combobox__control">
      <input class="cherrie-combobox__input" id="cb-async" type="text" placeholder="두 글자 이상 입력하면 좋습니다">
    </div>
  </div>
  <div class="cherrie-field__help">치는 동안 목록에 스피너 행이 보입니다. 최대 8개를 보여 줍니다.</div>
</div>
<script>
  (() => {
    /* 서버 대신 400ms 뒤에 포함 검색 결과를 돌려준다. 입력이 바뀔 때마다 cherrie-combobox:query 가 오고, 늦게 온 옛 답은 버린다 */
    const COUNTRIES = [
      ["kr", "대한민국"], ["jp", "일본"], ["cn", "중국"], ["tw", "대만"], ["vn", "베트남"],
      ["th", "태국"], ["sg", "싱가포르"], ["in", "인도"], ["id", "인도네시아"], ["ph", "필리핀"],
      ["au", "호주"], ["nz", "뉴질랜드"], ["us", "미국"], ["ca", "캐나다"], ["mx", "멕시코"],
      ["br", "브라질"], ["ar", "아르헨티나"], ["cl", "칠레"], ["gb", "영국"], ["fr", "프랑스"],
      ["de", "독일"], ["es", "스페인"], ["it", "이탈리아"], ["nl", "네덜란드"], ["se", "스웨덴"],
      ["no", "노르웨이"], ["tr", "튀르키예"], ["eg", "이집트"], ["za", "남아프리카공화국"], ["ke", "케냐"]
    ].map(([value, label]) => ({ value, label }));
    const root = document.getElementById("cb-async-root");
    let latest = 0;
    root.addEventListener("cherrie-combobox:query", e => {
      const q = e.detail.q.trim(), mine = ++latest;
      setTimeout(() => {
        if (mine !== latest) return;
        Cherrie.combobox.setOptions(root, COUNTRIES.filter(c => !q || c.label.includes(q)).slice(0, 8));
      }, 400);
    });
  })();
</script>
```

### 처음부터 값이 있는 칸

지우기 단추가 보인다

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="cb-sel">거주 국가</label>
  <div class="cherrie-combobox" data-cherrie="combobox" data-name="home" id="cb-sel-root">
    <div class="cherrie-combobox__control">
      <input class="cherrie-combobox__input" id="cb-sel" type="text">
    </div>
    <select class="cherrie-combobox__source" hidden>
      <option value="kr" data-meta="아시아" selected>대한민국</option>
      <option value="jp" data-meta="아시아">일본</option>
      <option value="cn" data-meta="아시아">중국</option>
      <option value="tw" data-meta="아시아">대만</option>
      <option value="vn" data-meta="아시아">베트남</option>
      <option value="th" data-meta="아시아">태국</option>
      <option value="sg" data-meta="아시아">싱가포르</option>
      <option value="in" data-meta="아시아">인도</option>
      <option value="id" data-meta="아시아">인도네시아</option>
      <option value="ph" data-meta="아시아">필리핀</option>
      <option value="au" data-meta="오세아니아">호주</option>
      <option value="nz" data-meta="오세아니아">뉴질랜드</option>
      <option value="us" data-meta="북아메리카">미국</option>
      <option value="ca" data-meta="북아메리카">캐나다</option>
      <option value="mx" data-meta="북아메리카">멕시코</option>
      <option value="br" data-meta="남아메리카">브라질</option>
      <option value="ar" data-meta="남아메리카">아르헨티나</option>
      <option value="cl" data-meta="남아메리카">칠레</option>
      <option value="gb" data-meta="유럽">영국</option>
      <option value="fr" data-meta="유럽">프랑스</option>
      <option value="de" data-meta="유럽">독일</option>
      <option value="es" data-meta="유럽">스페인</option>
      <option value="it" data-meta="유럽">이탈리아</option>
      <option value="nl" data-meta="유럽">네덜란드</option>
      <option value="se" data-meta="유럽">스웨덴</option>
      <option value="no" data-meta="유럽">노르웨이</option>
      <option value="tr" data-meta="유럽">튀르키예</option>
      <option value="eg" data-meta="아프리카">이집트</option>
      <option value="za" data-meta="아프리카">남아프리카공화국</option>
      <option value="ke" data-meta="아프리카">케냐</option>
    </select>
  </div>
</div>
```

### 오류

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="cb-err">배송 국가</label>
  <div class="cherrie-combobox" data-cherrie="combobox" id="cb-err-root">
    <div class="cherrie-combobox__control">
      <input class="cherrie-combobox__input" id="cb-err" type="text" aria-invalid="true" aria-describedby="cb-err-msg" placeholder="나라 이름을 검색합니다">
    </div>
    <select class="cherrie-combobox__source" hidden>
      <option value="kr" data-meta="아시아">대한민국</option>
      <option value="jp" data-meta="아시아">일본</option>
      <option value="cn" data-meta="아시아">중국</option>
      <option value="tw" data-meta="아시아">대만</option>
      <option value="vn" data-meta="아시아">베트남</option>
      <option value="th" data-meta="아시아">태국</option>
      <option value="sg" data-meta="아시아">싱가포르</option>
      <option value="in" data-meta="아시아">인도</option>
      <option value="id" data-meta="아시아">인도네시아</option>
      <option value="ph" data-meta="아시아">필리핀</option>
      <option value="au" data-meta="오세아니아">호주</option>
      <option value="nz" data-meta="오세아니아">뉴질랜드</option>
      <option value="us" data-meta="북아메리카">미국</option>
      <option value="ca" data-meta="북아메리카">캐나다</option>
      <option value="mx" data-meta="북아메리카">멕시코</option>
      <option value="br" data-meta="남아메리카">브라질</option>
      <option value="ar" data-meta="남아메리카">아르헨티나</option>
      <option value="cl" data-meta="남아메리카">칠레</option>
      <option value="gb" data-meta="유럽">영국</option>
      <option value="fr" data-meta="유럽">프랑스</option>
      <option value="de" data-meta="유럽">독일</option>
      <option value="es" data-meta="유럽">스페인</option>
      <option value="it" data-meta="유럽">이탈리아</option>
      <option value="nl" data-meta="유럽">네덜란드</option>
      <option value="se" data-meta="유럽">스웨덴</option>
      <option value="no" data-meta="유럽">노르웨이</option>
      <option value="tr" data-meta="유럽">튀르키예</option>
      <option value="eg" data-meta="아프리카">이집트</option>
      <option value="za" data-meta="아프리카">남아프리카공화국</option>
      <option value="ke" data-meta="아프리카">케냐</option>
    </select>
  </div>
  <div class="cherrie-field__error" id="cb-err-msg"><i class="cherrie-icon" data-icon="warning-circle"></i><span>배송 국가를 목록에서 골라 주세요.</span></div>
</div>
```

### 꺼짐 · 읽기 전용

```html
<div class="cherrie-stack cherrie-stack--16">
  <div class="cherrie-field">
    <label class="cherrie-field__label" for="cb-dis">나라</label>
    <div class="cherrie-combobox" data-cherrie="combobox" id="cb-dis-root">
      <div class="cherrie-combobox__control">
        <input class="cherrie-combobox__input" id="cb-dis" type="text" disabled placeholder="지금은 고를 수 없습니다">
      </div>
    </div>
  </div>
  <div class="cherrie-field">
    <label class="cherrie-field__label" for="cb-ro">나라</label>
    <div class="cherrie-combobox" data-cherrie="combobox" id="cb-ro-root">
      <div class="cherrie-combobox__control">
        <input class="cherrie-combobox__input" id="cb-ro" type="text" readonly>
      </div>
      <select class="cherrie-combobox__source" hidden>
        <option value="kr" data-meta="아시아">대한민국</option>
        <option value="jp" data-meta="아시아" selected>일본</option>
        <option value="cn" data-meta="아시아">중국</option>
        <option value="tw" data-meta="아시아">대만</option>
        <option value="vn" data-meta="아시아">베트남</option>
        <option value="th" data-meta="아시아">태국</option>
        <option value="sg" data-meta="아시아">싱가포르</option>
        <option value="in" data-meta="아시아">인도</option>
        <option value="id" data-meta="아시아">인도네시아</option>
        <option value="ph" data-meta="아시아">필리핀</option>
        <option value="au" data-meta="오세아니아">호주</option>
        <option value="nz" data-meta="오세아니아">뉴질랜드</option>
        <option value="us" data-meta="북아메리카">미국</option>
        <option value="ca" data-meta="북아메리카">캐나다</option>
        <option value="mx" data-meta="북아메리카">멕시코</option>
        <option value="br" data-meta="남아메리카">브라질</option>
        <option value="ar" data-meta="남아메리카">아르헨티나</option>
        <option value="cl" data-meta="남아메리카">칠레</option>
        <option value="gb" data-meta="유럽">영국</option>
        <option value="fr" data-meta="유럽">프랑스</option>
        <option value="de" data-meta="유럽">독일</option>
        <option value="es" data-meta="유럽">스페인</option>
        <option value="it" data-meta="유럽">이탈리아</option>
        <option value="nl" data-meta="유럽">네덜란드</option>
        <option value="se" data-meta="유럽">스웨덴</option>
        <option value="no" data-meta="유럽">노르웨이</option>
        <option value="tr" data-meta="유럽">튀르키예</option>
        <option value="eg" data-meta="아프리카">이집트</option>
        <option value="za" data-meta="아프리카">남아프리카공화국</option>
        <option value="ke" data-meta="아프리카">케냐</option>
      </select>
    </div>
  </div>
</div>
```

## 소비자가 주는 것

- 이름표(`label`)와 `id`. 도움말·오류는 `aria-describedby`로 잇는다.
- 옵션 목록, 비동기면 `query` 처리와 `setOptions` 호출. 늦게 온 옛 답은 소비자가 `q`를 비교해 버린다.
- 오류는 입력 칸에 `aria-invalid="true"`, 꺼짐은 `disabled`, 읽기 전용은 `readonly`.
- 「결과 없음」 문구가 다르면 `data-empty`, 로딩 문구는 `data-loading-text`.

## 해야 할 것

- 항목 이름은 고르는 사람이 아는 말로 쓴다. 보조 글자는 짧게 둔다.
- 목록에 없는 값을 받으려면 `data-creatable`을 켜고 새 항목의 저장은 소비자가 맡는다.

```html
<div class="cherrie-combobox" data-cherrie="combobox" data-name="country">
  <div class="cherrie-combobox__control">
    <input class="cherrie-combobox__input" type="text" aria-label="나라" placeholder="나라 이름을 검색합니다">
  </div>
  <select class="cherrie-combobox__source" hidden>
    <option value="kr" selected>대한민국</option>
    <option value="fr" data-meta="프랑스어">프랑스</option>
    <option value="de" data-meta="독일어">독일</option>
  </select>
</div>
```

## 하지 말 것

- 열 개 이하의 고정 목록에 쓰지 않는다. `Select`가 더 빠르다.
- 입력 칸 대신 `div`로 흉내 내지 않는다. 낭독기가 `combobox`로 읽을 수 있어야 한다.
- 비동기에서 로딩 중에 옛 목록을 계속 보이지 않는다. 스피너 행으로 바꾼다.

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="dd-f4">성별</label>
  <input class="cherrie-input" id="dd-f4" type="text" placeholder="검색해서 고르세요">
</div>
```

## 좁은 폭

### 좁은 폭·손가락 화면

- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(밀도 역할 `control-h`), `--sm` 칸은 36px(`control-sm`)이다. 입력 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css).
- 테두리는 `control-border`다. 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(`docs/foundations/color.md` 「색 — 두 층」). 마우스를 올렸을 때 진해지는 테두리(`border-hover`)는 마우스가 있는 화면에만 생긴다.
- 390px 화면에서 목록은 칸 아래로 펼쳐지고, 자리가 모자라면 위로 뒤집힌다. 고른 항목은 고대비 모드에서 `SelectedItem` 윤곽이다.
- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.

## 접근성

| 키 | 동작 |
| --- | --- |
| ↓ · ↑ | ↓·↑ 열고 옮김 |
| Enter | Enter 고름 |
| Esc | Esc 닫음(한 번 더 누르면 친 글자를 되돌림) |
| Home · End | Home·End는 목록이 열려 활성 항목이 있을 때 처음·끝으로(그 밖에는 글자 칸 커서). 활성 항목은 `aria-activedescendant`로 알린다. 포커스는 늘 입력 칸에 있다. |

이 부품 CSS가 읽는 색 토큰끼리의 쌍 4개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-3` / `bg`(밝음 5.75:1 · 어두움 7.83:1, 기준 4.5:1)이다.

## 행동

- `data-async`: 거르지 않고 `cherrie-combobox:query`(`detail.q`)를 보낸다. 받은 쪽이 결과를 구해 `Cherrie.combobox.setOptions(el, options)`를 부르면 목록이 바뀐다. 그동안 목록에 스피너 행이 뜬다. 입력 뒤 150ms(`data-debounce`)를 기다린다.
- `data-creatable`: 일치하는 항목이 없으면 「“검색어” 새로 만들기」 행이 붙는다. `cherrie-combobox:create`(취소 가능)를 거쳐 새 항목이 선택된다.
- 선택하면 `cherrie-combobox:select`(`detail.value·label·option·created`)가 나가고, 숨은 칸에서 `change`가 난다.
- 명령형: `setOptions`·`setLoading`·`setValue(el, value, label)`·`getValue`·`open`·`close`·`clear`.
- 키보드: ↓·↑ 열고 옮김, Enter 고름, Esc 닫음(한 번 더 누르면 친 글자를 되돌림), Home·End는 목록이 열려 활성 항목이 있을 때 처음·끝으로(그 밖에는 글자 칸 커서). 활성 항목은 `aria-activedescendant`로 알린다. 포커스는 늘 입력 칸에 있다.
- 칸을 비우면 선택이 풀린다. 칸을 떠날 때 목록에서 고르지 않은 글자는 마지막 선택으로 되돌아간다.
- 검색은 포함 검색이다. 한글 초성 검색은 하지 않는다.
- **꺼짐과 읽기 전용은 뜻이 다르다(2026-12-06).** `disabled`는 「지금은 고를 수 없음」(다른 설정에 묶였을 때, 예: 거래를 나누면 분류는 나눈 줄에서 정한다)이다. 값은 `text-3`으로 읽히고 자리 표시는 `text-disabled`로 더 옅으며, ▾는 흐리게 남는다. 이유는 도움말에 쓴다. `readonly`는 「값이 정해져 바꿀 수 없음」(권한·확정된 기록)이다. 글자는 `text-2`이고 ▾ 대신 자물쇠가 보인다: 컨트롤 안에 `<i class="cherrie-icon cherrie-combobox__lock" data-icon="lock-simple" aria-hidden="true"></i>`를 두면 읽기 전용일 때만 나타난다.

## 움직임

목록은 `Menu`와 같다. 열림 `duration-fast`·`scale-medium`→1, 닫힘 `duration-quick`·1→`scale-tiny`, 곡선 `ease-smooth-out`. 열기 화살표는 `duration-quick`으로 돈다.

## 관련

- 관련 부품(README 글에 나온 차례): [Select](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Select.md), [MultiSelect](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/MultiSelect.md), [TagInput](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TagInput.md), [Menu](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Menu.md)
- 기초 규칙(이 부품이 읽는 토큰의 쪽): [색](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/color.md), [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md), [접근성](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/accessibility.md)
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
