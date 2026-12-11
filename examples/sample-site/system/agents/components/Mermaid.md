# Mermaid

Cherrie 컴포넌트(분류: 내용). Mermaid 문법으로 쓴 흐름도·시퀀스·상태도를 그리는 틀이다. 머리줄(제목·「다이어그램/원문」 탭·확대·축소·맞추기·원문 복사)과 그림 밑 설명(figcaption), 그리는 중·문법 오류 상태를 갖는다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=Mermaid>
- 원천: <https://yjun1806.github.io/armatura/components/Mermaid/README.md>, <https://yjun1806.github.io/armatura/components/Mermaid/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add Mermaid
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

- 사용자가 쓴 마크다운 속 그림을 빨리 보일 때, 흐름·순서·상태 전이를 글로 먼저 적어 보는 초안에 쓴다.

### 쓰지 않을 때

- 설명·발표·문서의 대표 그림에는 쓰지 않는다. 그런 그림은 [Diagram](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Diagram.md)으로 다시 그린다(지원 문법이면 이 틀이 이미 Diagram 모양으로 그린다). Mermaid 원본 렌더는 자리를 자동으로 잡아서 선이 꼬이거나 라벨이 선과 붙을 수 있고, 한 그림의 초점을 고르는 일도 사람이 해야 한다. diagram-design의 import-mermaid 철학처럼 변환하지 말고 다시 그린다.
- 같은 내용을 Diagram으로 그리면 어떻게 달라지는지는 [Diagram 미리보기](https://yjun1806.github.io/armatura/components/Diagram/preview.html)의 「아키텍처」 그림과 이 컴포넌트 미리보기의 「주문 조회 경로」를 견준다.
- 데이터를 읽는 차트는 이 컴포넌트가 아니라 차트 도구의 몫이다.

## 마크업

```html
<figure data-cherrie="mermaid" data-title="주문 조회 경로">
  <script type="text/plain" data-mermaid-src>
    flowchart LR
      accTitle: 주문 조회 경로
      accDescr: 요청이 주문 서비스에서 캐시로 간다.
      O[주문 서비스] -- 읽기 --> C[(캐시)]
      classDef focal stroke-width:1.2px
      class C focal
  </script>
</figure>
```

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://yjun1806.github.io/armatura/components/Mermaid/preview.html?example=<이름>`을 연다.

### 같은 원문을 두 렌더로

위는 Armatura 렌더(Diagram 규칙, 기본), 아래는 data-renderer="mermaid" 로 강제한 Mermaid 렌더. 흐름도(한글 라벨·초점 하나·영역 하나)

```html
<script src="https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js"></script>
<div class="cherrie-stack cherrie-stack--16">
  <figure data-cherrie="mermaid" data-title="Armatura 렌더">
    <script type="text/plain" data-mermaid-src>
      flowchart LR
        accTitle: 가입 승인 경로
        accDescr: 가입 요청은 검증을 거쳐 승인되거나 보완 요청으로 돌아간다.
        R([가입 요청]) --> V{서류 확인}
        V == 통과 ==> A[승인]
        V -- 보완 --> F[보완 요청]
        F -. 다시 제출 .-> V
        subgraph T [심사팀]
          V
          F
        end
        class A focal
    </script>
  </figure>
  <figure data-cherrie="mermaid" data-title="Mermaid 렌더" data-renderer="mermaid">
    <script type="text/plain" data-mermaid-src>
      flowchart LR
        accTitle: 가입 승인 경로
        accDescr: 가입 요청은 검증을 거쳐 승인되거나 보완 요청으로 돌아간다.
        R([가입 요청]) --> V{서류 확인}
        V == 통과 ==> A[승인]
        V -- 보완 --> F[보완 요청]
        F -. 다시 제출 .-> V
        subgraph T [심사팀]
          V
          F
        end
        class A focal
    </script>
  </figure>
</div>
```

### 흐름도

Armatura 렌더. 선택지 라벨이 있는 화살표, 직각 연결, 초점은 classDef focal 한 곳. 확대·축소·맞추기, 「원문」 탭, 원문 복사를 누를 수 있다

```html
<script src="https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js"></script>
<figure data-cherrie="mermaid" data-title="주문 조회 경로">
  <script type="text/plain" data-mermaid-src>
    flowchart TD
      accTitle: 주문 조회 경로
      accDescr: 브라우저 요청이 게이트웨이와 주문 서비스를 거쳐 캐시에서 읽히고, 캐시에 없을 때만 데이터베이스를 읽는다.
      B[브라우저] -- HTTPS --> G[게이트웨이]
      G -- 전달 --> O[주문 서비스]
      O -- 읽기 --> C[(캐시)]
      O -- 쓰기 --> D[(데이터베이스)]
      C -. 캐시 없음 .-> D
      classDef focal stroke-width:1.2px
      class C focal
  </script>
</figure>
```

### 시퀀스

```html
<script src="https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js"></script>
<figure data-cherrie="mermaid" data-title="로그인 요청 순서">
  <script type="text/plain" data-mermaid-src>
    sequenceDiagram
      accTitle: 로그인 요청 순서
      accDescr: 사용자가 로그인하면 서버가 인증 서비스에 확인하고 결과를 돌려준다.
      participant U as 사용자
      participant S as 서버
      participant A as 인증
      U->>S: 이메일·비밀번호 보내기
      activate S
      S->>A: 자격 확인
      activate A
      A-->>S: 확인됨
      deactivate A
      Note over S: 세션 만들기
      S-->>U: 로그인 완료
      deactivate S
  </script>
</figure>
```

### 상태도

```html
<script src="https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js"></script>
<figure data-cherrie="mermaid" data-title="주문 상태">
  <script type="text/plain" data-mermaid-src>
    stateDiagram-v2
      accTitle: 주문 상태
      accDescr: 주문은 접수에서 결제를 거쳐 배송되고, 결제 전에는 취소할 수 있다.
      [*] --> 접수
      접수 --> 결제대기
      결제대기 --> 배송중: 결제 완료
      결제대기 --> 취소: 취소 요청
      배송중 --> 완료
      완료 --> [*]
      취소 --> [*]
  </script>
</figure>
```

### 지원 밖(간트)

Armatura 렌더가 null 을 돌려 Mermaid 렌더로 넘어간다

```html
<script src="https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js"></script>
<figure data-cherrie="mermaid" data-title="작업 일정">
  <script type="text/plain" data-mermaid-src>
    gantt
      title 작업 일정
      dateFormat YYYY-MM-DD
      section 개발
      설계 :a1, 2026-10-01, 5d
      구현 :after a1, 7d
  </script>
</figure>
```

### 문법 오류

오류 상자와 원문 줄 번호

```html
<script src="https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js"></script>
<figure data-cherrie="mermaid" data-title="일부러 틀린 예">
  <script type="text/plain" data-mermaid-src>
    flowchart LR
      A[시작] --> B[처리]
      B --> --> C[끝]
      C --> D[정리]
  </script>
</figure>
```

## 소비자가 주는 것

- Mermaid 원문과 `data-title`. mermaid 10 라이브러리(필요한 화면에서만 늦게 불러온다).

## 해야 할 것

- 선택지·조건에는 화살표 라벨을 단다(`A -- 예 --> B`). 라벨 없는 분기는 읽는 사람이 추측해야 한다.
- 원문에 `accTitle`·`accDescr` 를 적는다. 화면 낭독기가 그림의 제목과 설명을 읽고, 그림 밑 설명도 된다.
- 노드는 9개 안팎으로 둔다. 넘으면 그림을 나눈다.
- mermaid 는 3MB 가량이라 무겁다. 다이어그램이 있는 화면에서만 스크립트를 늦게 불러온다.
- 엄격 모드(strict)를 유지한다.

```html
<figure class="cherrie-code-block"><pre><code>flowchart LR
  accTitle: 주문 승인 흐름
  A[주문] --> B{재고 있음?}
  B -- 예 --> C[출고]
  B -- 아니요 --> D[입고 대기]</code></pre></figure>
```

## 하지 말 것

- 색을 원문 `style` 줄로 하나씩 박지 않는다. 테마가 바뀔 때 따라오지 않는다.
- `securityLevel` 을 `loose` 로 풀지 않는다. 원문 속 HTML 과 클릭 동작이 열린다.
- 사용자가 쓴 원문을 검증 없이 믿지 않는다. 오류는 이 컴포넌트가 상자로 받는다.
- 발표·문서의 대표 그림을 머메이드로 두지 않는다. Diagram 으로 다시 그린다.

```html
<figure class="cherrie-code-block"><pre><code>flowchart LR
  A[주문] --> B[출고]
  style A fill:#ffd400
  style B fill:#00b3a4</code></pre></figure>
```

## 좁은 폭

README에 좁은 폭 절이 없다. 공통 규칙은 [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md)와 [간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)를 따른다. 390px에서 가로 넘침이 없어야 한다.

## 접근성

| 키 | 동작 |
| --- | --- |
| 방향키 | 탭은 좌우 방향키로 옮긴다. |

이 부품 CSS가 읽는 색 토큰끼리의 쌍 7개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-3` / `surface`(밝음 5.75:1 · 어두움 6.55:1, 기준 4.5:1)이다.

## 행동

- `data-cherrie="mermaid"` 가 `window.mermaid` 를 `securityLevel: 'strict'`, `theme: 'base'` 로 초기화한다. `themeVariables` 는 지금 계산된 CSS 변수(`--cherrie-surface`, `--cherrie-text`, `--cherrie-border-strong`, `--cherrie-font-sans` 등)에서 읽는다.
- 화면에 들어올 때 그린다(IntersectionObserver). 그리는 중에는 Skeleton 이 보인다. 틀의 `data-status` 가 `idle`(아직 안 그림)·`loading`(그리는 중)·`drawn`(그림)·`error`(문법 오류) 중 지금 상태를 알린다.
- `data-theme` 이 바뀌면 다시 그린다.
- 그림 `svg`는 `role="img"`다. 원문에 `accTitle`·`accDescr` 가 있으면 라이브러리가 단 제목·설명 연결을 쓰고, 없으면 `data-title` 로 `aria-label` 을 단다.
- 그림 밑 설명(`figcaption`)은 `data-caption` 이 먼저이고, 없으면 `accDescr` 문장이다. 둘 다 없으면 만들지 않는다.
- 확대·축소는 25%씩(25~300%), 맞추기는 상자 폭에 맞춘다. 상자보다 넓으면 상자 안에서 스크롤한다. 그림에 포커스를 두고 `+`·`-`·`0` 으로도 바꾼다.
- 문법 오류는 Alert danger 모양 상자에 오류 메시지와 원문 줄 번호를 보인다. 「원문」 탭은 항상 열린다.
- 탭은 좌우 방향키로 옮긴다. 명령형으로는 `Cherrie.mermaid.create(source, {title})` 가 요소를 만든다.

## 움직임

- 그림 나타남: `duration-slow`, 흐림 `blur-small`, `ease-in-out`(Skeleton 과 같다).
- 확대·축소: `transform: scale`, `duration-quick`, `ease-smooth-out`.

## 렌더 순서

1. **Cherrie 렌더 먼저.** 원문이 흐름도·상태도·시퀀스의 지원 문법이면 `Cherrie.diagram.fromMermaid` 가 [Diagram](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Diagram.md) 규칙대로 직접 그린다(라이브러리 없이, 지원 문법과 무시하는 문법은 Diagram README). 이 틀의 「다이어그램/원문」 탭·확대·축소·맞추기·원문 복사는 두 렌더에서 똑같이 동작한다. Cherrie 렌더는 클래스로 칠해서 테마가 바뀌어도 다시 그리지 않는다. 처음에는 상자 폭에 맞추되 두 렌더 모두 70%까지만 저절로 줄인다(상자 글자 13px가 9px 남짓). 그보다 더 줄여야 들어가는 넓은 그림은 100%로 두고(글자를 읽을 수 있는 크기로) 스크롤하며, 「화면에 맞추기」를 누르면 그때는 끝까지 줄인다. 그래서 390px 화면에서 조금 넓은 상태도가 이름표가 잘린 채 열리지 않는다.
2. **지원 밖이거나 읽지 못하면 Mermaid 렌더.** 간트·파이 같은 종류, 지원하지 않는 문법, ELK 를 불러오지 못한 경우가 여기로 온다. 아래 「겉모양」 이하는 이 렌더 이야기다.
3. **강제.** `data-renderer="mermaid"` 를 주면 1번을 건너뛰고 Mermaid 로 그린다. 어느 쪽이 그렸는지는 `data-renderer-used` 속성에 `armatura` 또는 `mermaid` 로 남는다.

```html
<figure data-cherrie="mermaid" data-renderer="mermaid" data-title="강제 Mermaid">…</figure>
```

Cherrie 렌더가 쓰는 ELK 는 무거워서 흐름도·상태도를 처음 그릴 때만 불러온다.

## 겉모양

Diagram과 최대한 같은 규칙으로 칠한다. 자동 배치 자체는 바꿀 수 없다.

- 노드 바탕 `surface`, 테두리 `border-strong`, 글자 `text`. 선과 화살표는 `text-2`, 선 라벨의 바탕은 `surface`라 선이 비치지 않는다. 글꼴은 `font-sans`, 노드 13px·선 라벨 12px.
- 모서리는 6(영역 8), 그림자·그라데이션 없음. 강조색은 기본으로 쓰지 않는다.
- 연결은 곡선 대신 직각(`curve: 'step'`)이고 간격은 노드 48·단 80이다. 상태도의 전이선은 라이브러리가 곡선으로만 그려서 바꿀 수 없다.
- 시퀀스는 같은 색 규칙이다. 참여자 상자는 `surface`, 생명선은 점선, 활성 막대와 노트는 `surface-sunken`, 메시지 글자는 12px이다.
- 색은 CSS 변수로 입히므로 `data-theme`이 바뀌면 그림이 새 색으로 다시 그려진다.

### 초점 하나 고르기

초점은 사용자가 정할 때만 `accent`를 쓴다. 원문에 `focal`이라는 클래스를 달면 된다.

```
flowchart LR
  A[요청] --> B[캐시]
  classDef focal stroke-width:1.2px
  class B focal
```

한 그림에 한두 노드만 단다. `style`·`classDef`에 색을 적지 않는다(아래 「하지 말 것」). 색은 컴포넌트가 칠한다.

## 크기

그림은 기본으로 전체 높이를 보인다. 높이를 묶으려면 `data-max="480px"`처럼 준다. 그림이 틀보다 넓으면 한글 글자를 12px 아래로 줄이지 않으려고 가로 스크롤로 두고, 틀 아래에 「옆으로 넘겨 보아야 합니다」를 띄운다. 「화면에 맞추기」를 누르면 줄여서 맞춘다. 좁은 화면에 들어갈 그림은 `flowchart TD`(위에서 아래)로 쓰는 편이 낫다.

## 관련

- 관련 부품(README 글에 나온 차례): [Diagram](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Diagram.md), [Skeleton](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Skeleton.md), [Alert](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Alert.md)
- 기초 규칙(이 부품이 읽는 토큰의 쪽): [간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md), [글자](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/type.md), [모서리](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/radius.md), [색](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/color.md), [움직임](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/motion.md), [접근성](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/accessibility.md)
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
