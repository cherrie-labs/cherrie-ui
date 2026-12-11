# Chat

Cherrie 컴포넌트(분류: 내용). 대화 목록이다. 내 말은 오른쪽 말풍선, 상대·AI의 말은 왼쪽에 말풍선 없이 글로 두고, 보내는 중·실패·입력 중·근거를 같은 틀로 보인다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=Chat>
- 원천: <https://yjun1806.github.io/armatura/components/Chat/README.md>, <https://yjun1806.github.io/armatura/components/Chat/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add Chat
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 32개(토큰 포함)와 스크립트 19개 · 아이콘 13개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 34.1KB · JS 약 55.1KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-up.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/funnel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/paperclip.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/sparkle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/03-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/drawer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/multi-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/select.min.js"></script>
```

이 묶음에 든 아이콘: `arrow-down`, `arrow-left`, `arrow-up`, `caret-down`, `check`, `copy`, `funnel`, `paperclip`, `plus`, `sparkle`, `trash`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `avatar.css`, `bottom-sheet.css`, `button.css`, `chart.css`, `chat.css`, `code-block.css`, `context-menu.css`, `diagram.css`, `dialog.css`, `drawer.css`, `field.css`, `filter-bar.css`, `icon.css`, `listbox.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `multi-select.css`, `prose.css`, `segmented.css`, `select.css`, `skeleton.css`, `spinner.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `03-listbox.js`, `bottom-sheet.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `filter-bar.js`, `mermaid-actions.js`, `mermaid.js`, `multi-select.js`, `select.js`. 아이콘: `arrow-down`, `arrow-left`, `arrow-up`, `caret-down`, `check`, `copy`, `funnel`, `paperclip`, `plus`, `sparkle`, `trash`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 사람과 사람의 메시지, 사람과 AI의 질문·답처럼 시간 순서로 주고받는 글을 보일 때.

### 쓰지 않을 때

- 글 하나에 답글이 달리는 토론은 `List`나 댓글 목록이 맞다. 이 목록은 한 줄로 흐르는 대화다.

## 마크업

```html
<div class="cherrie-chat" data-cherrie="chat" role="log" aria-live="polite" aria-label="대화">
  <div class="cherrie-chat__day">10-19 월요일</div>

  <div data-cherrie-part="message" class="cherrie-chat__msg cherrie-chat__msg--mine">
    <div data-cherrie-part="text" class="cherrie-chat__text">막힌 요구 중에 기획 결정이 필요한 건 몇 개야?</div>
    <div class="cherrie-chat__foot"><time class="cherrie-chat__time">14:20</time></div>
  </div>

  <div data-cherrie-part="message" class="cherrie-chat__msg">
    <div class="cherrie-chat__avatar"><img src="bot.svg" alt=""></div>
    <div class="cherrie-chat__head"><span class="cherrie-chat__author">HQ Board</span><time class="cherrie-chat__time">14:20</time></div>
    <div data-cherrie-part="text" class="cherrie-chat__text">4개입니다. 인증 알림 보내기, 서류 인증 취소 위치, …</div>
    <div class="cherrie-chat__cites">
      <button type="button" class="cherrie-chat__cite" data-cite="req:212"><b>요구</b><span>인증 알림 보내기</span></button>
    </div>
    <div class="cherrie-chat__foot">
      <span class="cherrie-chat__actions"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-chat-copy aria-label="답 복사"><i class="cherrie-icon" data-icon="copy"></i></button></span>
    </div>
  </div>

  <p class="cherrie-chat__note">김하늘 님이 대화에 들어왔습니다</p>
</div>
```

- 손으로 쓴 메시지에는 부위 이름표를 단다. 메시지 `data-cherrie-part="message"`, 글 `data-cherrie-part="text"`, 다시 보내기 단추 `data-cherrie-part="retry"`다. 복사 단추가 이 이름표로 자기 메시지와 글을 찾는다(`Cherrie.chat.append`로 지은 메시지에는 저절로 달린다). 0.1 마크업은 `scripts/migrate/migrate.py`가 달아 준다.
- 메시지는 `cherrie-chat__msg`, 내 말은 `--mine`이다. 상대 메시지는 얼굴(`__avatar`) · 머리(`__author`·`__time`) · 글(`__text`) · 근거(`__cites`) · 발(`__foot`) 순서다.
- 내 말에는 얼굴과 이름을 두지 않는다. 시각은 말풍선 아래 발에 둔다.
- 날짜 구분은 `cherrie-chat__day`, 들어옴·나감 같은 안내는 `cherrie-chat__note`다.
- 근거는 `cherrie-chat__cite` 단추다. 종류(`<b>`)와 이름을 함께 쓰고, 누르면 `cherrie-chat:cite`(`detail.cite`)가 난다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. `aria-*`·`role` 같은 속성은 위 「마크업」과 같게 주고, 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

```jsx
import { Chat } from "cherrie/react";

<Chat>
  <Chat.Root>
    <Chat.Day>…</Chat.Day>
    <Chat.Note>…</Chat.Note>
    <Chat.Intro>
      <Chat.Suggestions>…</Chat.Suggestions>
    </Chat.Intro>
    <Chat.Message>
      <Chat.Avatar>…</Chat.Avatar>
      <Chat.Head>
        <Chat.Author>…</Chat.Author>
      </Chat.Head>
      <Chat.Time>…</Chat.Time>
      <Chat.Text>
        <Chat.Typing>…</Chat.Typing>
        <Chat.Caret>…</Chat.Caret>
      </Chat.Text>
      <Chat.Cites>
        <Chat.Cite>…</Chat.Cite>
      </Chat.Cites>
      <Chat.Foot>
        <Chat.Actions>
          <Chat.Copy>…</Chat.Copy>
        </Chat.Actions>
        <Chat.Status>
          <Chat.Retry>…</Chat.Retry>
        </Chat.Status>
      </Chat.Foot>
    </Chat.Message>
  </Chat.Root>
</Chat>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<Chat.Root>` | `div` | `cherrie-chat` | 없음 | 메시지 짓기(Cherrie.chat.message·append·setStatus·typing)는 디자인 층이다. 헤드리스는 따라가기·「새 메시지」 단추·메시지 단추만 한다 |
| `<Chat.Day>` | `div` | `cherrie-chat__day` | 없음 |  |
| `<Chat.Note>` | `p` | `cherrie-chat__note` | 없음 |  |
| `<Chat.Intro>` | `div` | `cherrie-chat__intro` | 없음 |  |
| `<Chat.Suggestions>` | `div` | `cherrie-chat__suggest` | 없음 |  |
| `<Chat.Message>` | `div` | `cherrie-chat__msg` | `variant?: "mine"` | data-cherrie-part="message". 메시지 단추가 이 부위를 찾아 이벤트의 message 로 넘긴다. data-status(sending·failed)·data-typing |
| `<Chat.Avatar>` | `div` | `cherrie-chat__avatar` | 없음 |  |
| `<Chat.Head>` | `div` | `cherrie-chat__head` | 없음 |  |
| `<Chat.Author>` | `span` | `cherrie-chat__author` | 없음 |  |
| `<Chat.Time>` | `time` | `cherrie-chat__time` | 없음 |  |
| `<Chat.Text>` | `div` | `cherrie-chat__text` | 없음 | data-cherrie-part="text". 복사는 이 칸의 보이는 글자를 쓴다 |
| `<Chat.Typing>` | `span` | `cherrie-chat__typing` | 없음 |  |
| `<Chat.Caret>` | `span` | `cherrie-chat__caret` | 없음 |  |
| `<Chat.Cites>` | `div` | `cherrie-chat__cites` | 없음 |  |
| `<Chat.Cite>` | `button` | `cherrie-chat__cite` | 없음 | data-cite 에 근거 id. 누르면 cherrie-chat:cite { cite, message } |
| `<Chat.Foot>` | `div` | `cherrie-chat__foot` | 없음 |  |
| `<Chat.Actions>` | `span` | `cherrie-chat__actions` | 없음 |  |
| `<Chat.Copy>` | `button` | `cherrie-btn cherrie-btn--ghost cherrie-btn--icon` | 없음 | data-chat-copy 를 단다. aria-label 은 작성자 것 그대로. 메시지 글을 복사하고 cherrie-chat:copy { text, message }. 안의 아이콘은 헤드리스가 copy·check 로 갈아 끼운다 |
| `<Chat.Status>` | `span` | `cherrie-chat__status` | `tone?: "failed"` |  |
| `<Chat.Retry>` | `button` | `cherrie-chat__retry` | 없음 | data-cherrie-part="retry". 누르면 cherrie-chat:retry { message } |

공급자(`<Chat>`)는 DOM을 그리지 않고 상태를 쥔다.

- 명령형 API: `scrollToEnd()`. 공급자 `apiRef`로 받거나 공급자 안에서 `Chat.useApi()`로 읽는다.
- 사건: 이 문서의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).
- 모양 없이 행동만 쓰려면 `Chat.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 [헤드리스 층](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/headless.md)에 있다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://yjun1806.github.io/armatura/components/Chat/preview.html?example=<이름>`을 연다.

### 대화와 입력 칸

대화(cherrie-chat)는 높이가 정해진 틀 안에서 남는 높이를 채우고, 넘치면 그 안에서 스크롤한다. 미리보기는 높이 600px 상자에 담았다

```html
<div class="cherrie-chat" data-cherrie="chat" role="log" aria-live="polite" aria-label="대화">
  <div class="cherrie-chat__day">10-19 월요일</div>
  <div data-cherrie-part="message" class="cherrie-chat__msg cherrie-chat__msg--mine">
    <div data-cherrie-part="text" class="cherrie-chat__text">막힌 요구 중에 기획 결정이 필요한 건 몇 개야?</div>
    <div class="cherrie-chat__foot"><time class="cherrie-chat__time">14:20</time></div>
  </div>
  <div data-cherrie-part="message" class="cherrie-chat__msg">
    <div class="cherrie-chat__avatar"><span class="cherrie-avatar cherrie-avatar--sm" aria-hidden="true"><i class="cherrie-icon" data-icon="sparkle" data-weight="fill"></i></span></div>
    <div class="cherrie-chat__head"><span class="cherrie-chat__author">도우미</span><time class="cherrie-chat__time">14:20</time></div>
    <div data-cherrie-part="text" class="cherrie-chat__text">4개입니다. 인증 알림을 알림톡과 푸시 중 무엇으로 보낼지, 서류 인증 취소 단추를 어디에 둘지, 카테고리 이름 수정을 허용할지가 남았습니다.</div>
    <div class="cherrie-chat__cites">
      <button type="button" class="cherrie-chat__cite" data-cite="req:212"><b>요구</b><span>인증 알림 보내기</span></button>
      <button type="button" class="cherrie-chat__cite" data-cite="req:230"><b>요구</b><span>서류 인증 취소</span></button>
      <button type="button" class="cherrie-chat__cite" data-cite="dec:18"><b>결정</b><span>카테고리 이름 정책</span></button>
    </div>
    <div class="cherrie-chat__foot">
      <span class="cherrie-chat__actions">
        <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-chat-copy aria-label="답 복사"><i class="cherrie-icon" data-icon="copy"></i></button>
      </span>
    </div>
  </div>
  <p class="cherrie-chat__note">김하늘 님이 대화에 들어왔습니다</p>
  <div data-cherrie-part="message" class="cherrie-chat__msg">
    <div class="cherrie-chat__avatar"><span class="cherrie-avatar cherrie-avatar--sm" role="img" aria-label="김하늘">김</span></div>
    <div class="cherrie-chat__head"><span class="cherrie-chat__author">김하늘</span><time class="cherrie-chat__time">14:23</time></div>
    <div data-cherrie-part="text" class="cherrie-chat__text">알림 방식은 내일 회의에서 정할게요.</div>
    <div class="cherrie-chat__foot"></div>
  </div>
  <div data-cherrie-part="message" class="cherrie-chat__msg cherrie-chat__msg--mine" data-status="failed">
    <div data-cherrie-part="text" class="cherrie-chat__text">좋아요, 회의 뒤에 결정 기록 남겨 주세요.</div>
    <div class="cherrie-chat__foot">
      <span class="cherrie-chat__status cherrie-chat__status--failed" role="alert">
        <i class="cherrie-icon" data-icon="warning-circle"></i>보내지 못했습니다 ·
        <button type="button" data-cherrie-part="retry" class="cherrie-chat__retry">다시 보내기</button>
      </span>
    </div>
  </div>
  <div data-cherrie-part="message" class="cherrie-chat__msg" data-typing>
    <div class="cherrie-chat__avatar"><span class="cherrie-avatar cherrie-avatar--sm" aria-hidden="true"><i class="cherrie-icon" data-icon="sparkle" data-weight="fill"></i></span></div>
    <div class="cherrie-chat__head"><span class="cherrie-chat__author">도우미</span></div>
    <div data-cherrie-part="text" class="cherrie-chat__text"><span class="cherrie-chat__typing" role="status" aria-label="답을 쓰는 중"><i></i><i></i><i></i></span></div>
  </div>
</div>
<form class="cherrie-composer" data-cherrie="composer">
  <textarea class="cherrie-composer__input" rows="1" placeholder="메시지 입력" aria-label="메시지"></textarea>
  <div class="cherrie-composer__bar">
    <div class="cherrie-composer__tools">
      <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon" aria-label="파일 붙이기"><i class="cherrie-icon" data-icon="paperclip"></i></button>
    </div>
    <span class="cherrie-composer__hint cherrie-composer__hint--keys">Enter 보내기 · Shift+Enter 줄바꿈</span>
    <button type="submit" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm cherrie-btn--icon cherrie-composer__send" aria-label="보내기"><i class="cherrie-icon" data-icon="arrow-up"></i></button>
    <button type="button" data-cherrie-part="stop" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm cherrie-composer__stop">멈추기</button>
  </div>
</form>
```

## 소비자가 주는 것

- 메시지 데이터와 보내기·다시 보내기·근거 열기 처리. 이 컴포넌트는 모양과 스크롤만 맡는다.
- 시각은 제품의 한 꼴(`14:20`, 날이 바뀌면 `cherrie-chat__day`)로 준다.
- AI 답에 근거가 없으면 근거가 없다고 글로 말한다. 빈 근거 줄을 두지 않는다.

## 해야 할 것

README에 「해야 할 것」 절이 없다. 공통 규칙은 [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md)와 규칙 요약 <https://yjun1806.github.io/armatura/dist/AGENTS.armatura.md>를 따른다.

## 하지 말 것

- 상대 메시지에도 말풍선을 씌우지 않는다. 긴 답이 말풍선 안에 갇히면 읽기 어렵다.
- 내 말을 키 컬러나 진한 색으로 칠하지 않는다. 회색 말풍선 하나로 충분하다.
- 위를 읽는 사람을 새 메시지 때문에 바닥으로 끌어내리지 않는다.
- 오류를 토스트로만 알리지 않는다. 보내지 못한 메시지 아래에 그 자리에서 알린다.

```html
<div class="cherrie-chat" role="log" aria-label="대화">
  <div data-cherrie-part="message" class="cherrie-chat__msg cherrie-chat__msg--mine">
    <div data-cherrie-part="text" class="cherrie-chat__text">막힌 요구는 몇 개야?</div>
  </div>
  <div data-cherrie-part="message" class="cherrie-chat__msg cherrie-chat__msg--mine">
    <div data-cherrie-part="text" class="cherrie-chat__text">4개입니다. 인증 알림 보내기, 서류 인증 취소 위치, 반려 사유 문구, 재신청 기한입니다.</div>
  </div>
</div>
```

## 좁은 폭

- 손가락 화면과 640px 미만에서 근거 단추는 보이는 높이 24를 두고 누를 영역을 단추 사이 간격(4)의 절반씩 넓혀 28로 맞춘다. 근거가 두 줄로 접혀도 위아래 단추의 누를 영역이 겹치지 않는다.

## 접근성

이 부품 CSS가 읽는 색 토큰끼리의 쌍 16개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-3` / `surface-sunken`(밝음 5.12:1 · 어두움 6.98:1, 기준 4.5:1)이다.

## 행동

- `data-cherrie="chat"`: 바닥을 보고 있으면 새 메시지를 따라 내려간다. 위를 읽고 있으면 내려가지 않고 「새 메시지」 단추(`cherrie-chat__jump`)만 띄운다.
- `Cherrie.chat.append(list, { mine, author, avatar, time, text, status, cites })`가 메시지를 만든다. 글은 `textContent`로 들어간다. 서식이 있는 답은 소비자가 만든 노드를 그대로 넘긴다.
- 서식이 있는 답(문단·목록·코드 상자·접힌 도구 호출)은 `cherrie-chat__text`에 `cherrie-prose cherrie-prose--sm`을 함께 단다. 이 글은 줄바꿈 글자를 그대로 그리지 않고(`white-space: normal`), 덩어리 사이를 글 스타일(`gap-block`)이 정한다. 견본: `TemplateChat`·`TemplateAgentWork`.
- `Cherrie.chat.setStatus(msg, "sending" | "failed" | null)`: 「보내는 중…」, 「보내지 못했습니다 · 다시 보내기」. 다시 보내기는 `cherrie-chat:retry`를 낸다.
- `Cherrie.chat.typing(list, true, { author, avatar })`: 상대가 쓰는 중이면 점 셋을 끝에 둔다. 답이 오면 `false`로 지운다.
- 답이 흘러나오는 동안 글 끝에 `<span class="cherrie-chat__caret"></span>`을 둔다. 다 오면 지운다.
- `data-chat-copy` 단추는 그 메시지의 글을 복사하고 1.5초 동안 체크 아이콘을 보인다.

## 움직임

- 입력 중 점은 1200ms로 차례로 떠오른다. 움직임 줄이기에서는 멈춘 점 셋이다.
- 따라 내려가기는 부드러운 스크롤이고, 움직임 줄이기에서는 바로 옮긴다.

## 관련

- 관련 부품(README 글에 나온 차례): [List](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/List.md)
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
8. 「하지 말 것」 목록을 한 줄씩 결과와 대조한다.

브라우저나 웹을 쓸 수 없어 위 번호 가운데 돌리지 못한 것이 있으면, 그 대신 글로 대조한다. 쓴 `cherrie-` 클래스가 모두 이 문서나 관련 짝 문서에 나오는지, `style`과 `<style>`의 색·간격이 모두 `var(--…)`인지, 글자 없는 단추에 `aria-label`이 있는지 본다. 돌리지 못한 확인은 결과 보고에 적는다.
