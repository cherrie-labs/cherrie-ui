# Example

Cherrie 컴포넌트(분류: 내용). 부품 예시를 보이는 틀이다. 위 막대에서 테마(밝음·어두움)와 폭(기본·넓게·390)을 바꾸고, 예시의 코드를 펼치거나 복사한다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=Example>
- 원천: <https://yjun1806.github.io/armatura/components/Example/README.md>, <https://yjun1806.github.io/armatura/components/Example/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add Example
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 39개(토큰 포함)와 스크립트 22개 · 아이콘 10개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 38.3KB · JS 약 58.5KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/badge.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/cluster.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/copy-button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/example.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/kbd.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/page.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/stack.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/funnel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/03-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/copy-button.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/drawer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/example.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/multi-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/segmented.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/select.min.js"></script>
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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `avatar.css`, `badge.css`, `bottom-sheet.css`, `button.css`, `chart.css`, `chat.css`, `cluster.css`, `code-block.css`, `context-menu.css`, `copy-button.css`, `diagram.css`, `dialog.css`, `drawer.css`, `example.css`, `field.css`, `filter-bar.css`, `icon.css`, `kbd.css`, `listbox.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `multi-select.css`, `page.css`, `prose.css`, `segmented.css`, `select.css`, `skeleton.css`, `spinner.css`, `stack.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `03-listbox.js`, `bottom-sheet.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `copy-button.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `example.js`, `filter-bar.js`, `mermaid-actions.js`, `mermaid.js`, `multi-select.js`, `segmented.js`, `select.js`. 아이콘: `arrow-down`, `arrow-left`, `caret-down`, `check`, `copy`, `funnel`, `plus`, `trash`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 문서에서 부품의 한 쓰임을 실제 마크업으로 보이고, 같은 예시를 어둡게·좁게 바꿔 볼 때 쓴다.
- 화면 하나 전체를 보일 때는 `data-src`로 그 화면의 미리보기 문서를 iframe으로 넣는다.

### 쓰지 않을 때

- 코드만 보일 때는 `CodeBlock`이다. 예시 없이 규칙을 견줄 때는 `DoDont`다.

## 마크업

```html
<figure class="cherrie-example" data-cherrie="example">
  <figcaption class="cherrie-example__bar"><p class="cherrie-example__title">확인 대화상자의 단추</p></figcaption>
  <div class="cherrie-example__stage">
    <div class="cherrie-example__canvas">
      <div class="cherrie-cluster cherrie-cluster--8">
        <button type="button" class="cherrie-btn cherrie-btn--secondary">취소</button>
        <button type="button" class="cherrie-btn cherrie-btn--danger">계정 삭제</button>
      </div>
    </div>
  </div>
</figure>

<!-- 다른 문서를 iframe 으로: 테마는 주소의 ?theme= 로 넘긴다 -->
<figure class="cherrie-example" data-cherrie="example" data-src="components/Button/preview.html" data-code="off">
  <figcaption class="cherrie-example__bar"><p class="cherrie-example__title">Button 미리보기</p></figcaption>
</figure>
```

- 막대 오른쪽의 조작은 스크립트가 만든다. 테마 분할 선택(밝음·어두움), 폭 분할 선택(기본·넓게·390), 「코드」 펼치기 단추, 코드 복사 단추(`CopyButton`) 순서다. 모두 `sm`(32px)이다. 코드를 펼치면 막대의 복사 단추는 숨고 `CodeBlock` 머리줄의 「복사」 단추 하나만 남는다.
- 무대(`__stage`)는 쪽 테마의 `bg-subtle` 바탕이다. 그 안 캔버스(`__canvas`)에 고른 테마의 `data-theme`이 걸려 `bg` 바탕과 그 테마의 토큰으로 칠해진다. 테마별 부품 규칙(어두운 테마의 중립 `Badge` 바탕, `Mermaid` 색)도 가장 가까운 `data-theme`을 따르므로, 어두운 쪽 안의 밝은 캔버스는 밝은 규칙으로 그려진다. 쪽에 `data-preset`이 걸려 있으면 캔버스에도 그 프리셋이 다시 걸린다. 무대와 캔버스가 갈려 어두운 예시도 쪽 안에서 경계가 보인다.
- 폭 「기본」은 놓인 상자 폭이다(값 `wide`, 속성 없음). 폭 390을 고르면 루트에 `data-width="390"`이 붙고 캔버스가 390px(무대가 더 좁으면 무대 폭)이 된다.
- 폭 「넓게」를 고르면 루트에 `data-width="full"`이 붙는다. 옆 칸(목차)이 있는 읽는 쪽 틀(`cherrie-page[data-frame="read"]`) 안에서 쪽 틀이 옆 칸을 좁은 폭처럼 쪽 머리 아래 한 줄로 접는다(`Page`). 그리고 고른 예시만 놓인 칸에서 비워진 옆 칸 자리(`gap-aside` + 옆 칸 = 288px)만큼 오른쪽으로 더 편다. 문서 사이트(1440px, 왼쪽 탐색 240) 부품 상세에서 272~1120이 272~1408이 된다. 「기본」으로 돌리면 목차가 다시 옆에 선다.
- 본문 칸 폭은 그대로다. 그래서 같은 쪽의 다른 예시·표는 움직이지 않는다. 예시 묶음 같은 격자 안에서는 고른 예시가 한 줄을 다 차지해 옆 예시를 덮지 않는다. 전에 본문 칸을 넓혔을 때는 자동 열 격자(`cherrie-grid--auto`)의 열 수가 늘어, 1440px Button 상세 예시가 848 → 560으로 오히려 좁아지고 화면 위로 사라졌다.
- 폭을 바꾸면 목차가 접히거나 펴져 쪽 높이가 바뀐다. 스크립트는 누른 예시의 위 끝이 화면에서 같은 높이에 남도록 스크롤 상자(창 또는 앱 틀 본문)를 옮긴다.
- 예시가 목차 칸 위로 펴지지 않는다. 전에는 「넓게」 예시가 목차가 선 채로 목차 칸까지 펴졌고, 붙어 따라오는 목차가 스크롤하면 예시 위에 겹쳤다.
- 「넓게」 칸은 바꾸는 것이 있을 때만 보인다. 쪽 틀 밖, `content` 틀, 옆 칸 없는 읽는 쪽에서는 놓인 상자 폭이 이미 전체라 칸을 두지 않는다. 폭 선택이 「기본 · 390」 둘이다. 옆 칸이 이미 접힌 폭(쪽 안쪽 896px 미만, `fill` 쪽은 968px 미만 — 왼쪽 탐색이 있는 문서 사이트 1024~1271px)에서는 칸을 숨긴다. 쪽 틀 CSS가 예시에 `--_full-ok: 1`을 줄 때만 보인다. 넓게를 고른 채 좁아지면 기본으로 돌렸다가 다시 넓어지면 넓게로 되돌린다. 칸이 없는 예시에 `data-width-value="full"`을 주면 기본으로 연다.
- `data-width`는 쪽 틀의 `.cherrie-page[data-width="full"]`, 읽는 사이트의 `:root[data-width="read"]`와 같은 이름이다. 선택자가 각각 `.cherrie-page`·`:root`·`.cherrie-example`로 좁혀 있어 서로 걸리지 않는다.
- 코드는 `template.cherrie-example__source`의 글자다. 없으면 캔버스 안 마크업이고, 스크립트가 바꾼 아이콘은 `<i class="cherrie-icon" data-icon>` 꼴로 되돌려 보인다. 펼친 코드는 `CodeBlock`(`--wrap`, 긴 줄은 상자 폭에서 줄바꿈)이라 머리줄에 언어와 복사 단추가 있다. 언어는 `data-lang`(기본 `html`), 파일 이름은 `data-file`이다.
- 무대와 코드 사이에 한 줄 설명 `p.cherrie-example__note`를 둘 수 있다. 이 모양을 만드는 클래스·속성을 적는 자리다. `body-sm`, `text-2` 글자에 위 1px `border` 선이다. 코드 칸은 설명 아래에 붙는다.
- 상자는 `surface` 면, 1px `border`, `radius-lg` 모서리다. 막대·무대·코드는 1px 선으로 나뉜다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://yjun1806.github.io/armatura/components/Example/preview.html?example=<이름>`을 연다.

### 기본

테마·폭을 바꾸고 「코드」로 펼친다

```html
<figure class="cherrie-example" data-cherrie="example" data-theme-value="light">
  <figcaption class="cherrie-example__bar">
    <p class="cherrie-example__title">확인 대화상자의 단추</p>
  </figcaption>
  <div class="cherrie-example__stage">
    <div class="cherrie-example__canvas">
      <div class="cherrie-cluster cherrie-cluster--8">
        <button type="button" class="cherrie-btn cherrie-btn--secondary">취소</button>
        <button type="button" class="cherrie-btn cherrie-btn--danger"><i class="cherrie-icon" data-icon="trash"></i>계정 삭제</button>
      </div>
    </div>
  </div>
</figure>
```

### 어두움 · 390 · 코드 펼침

```html
<figure class="cherrie-example" data-cherrie="example" data-theme-value="dark" data-width-value="390" data-code="open">
  <figcaption class="cherrie-example__bar">
    <p class="cherrie-example__title">검색 칸</p>
  </figcaption>
  <div class="cherrie-example__stage">
    <div class="cherrie-example__canvas">
      <label class="cherrie-field">
        <span class="cherrie-field__label">주문 검색</span>
        <input class="cherrie-input" type="search" placeholder="주문 번호나 이름">
      </label>
    </div>
  </div>
</figure>
```

### 밝은 캔버스

쪽과 다른 테마(배지·분할 선택·차트)

```html
<figure class="cherrie-example" data-cherrie="example" data-theme-value="light" data-widths="off">
  <figcaption class="cherrie-example__bar">
    <p class="cherrie-example__title">테마별 규칙이 있는 부품</p>
  </figcaption>
  <div class="cherrie-example__stage">
    <div class="cherrie-example__canvas">
      <div class="cherrie-stack cherrie-stack--12">
        <div class="cherrie-cluster cherrie-cluster--8"><span class="cherrie-badge">초안</span><span class="cherrie-badge cherrie-badge--subtle cherrie-badge--warning"><span class="cherrie-badge__dot"></span>검토 중</span><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>게시됨</span></div>
        <div class="cherrie-segmented" data-cherrie="segmented" role="radiogroup" aria-label="기간">
          <span class="cherrie-segmented__thumb" aria-hidden="true"></span>
          <label class="cherrie-segmented__item">
            <input class="cherrie-segmented__input" type="radio" name="light-range" value="d" checked>
            <span>일</span>
          </label>
          <label class="cherrie-segmented__item">
            <input class="cherrie-segmented__input" type="radio" name="light-range" value="w">
            <span>주</span>
          </label>
          <label class="cherrie-segmented__item">
            <input class="cherrie-segmented__input" type="radio" name="light-range" value="m">
            <span>월</span>
          </label>
        </div>
        <div data-cherrie="chart">
          <script type="application/json" data-chart-spec>
            {"type":"bar","title":"월별 주문 수","subtitle":"단위: 건","locale":"ko-KR","x":{"key":"m","type":"time","format":"month"},"series":[{"key":"n","label":"주문 수"}],"y":{"format":"number","unit":"건"},
             "data":[{"m":"2026-09","n":2140},{"m":"2026-10","n":2310},{"m":"2026-11","n":2480}]}
          </script>
        </div>
      </div>
    </div>
  </div>
</figure>
```

### 어두운 캔버스

쪽과 다른 테마(배지·분할 선택·차트)

```html
<figure class="cherrie-example" data-cherrie="example" data-theme-value="dark" data-widths="off">
  <figcaption class="cherrie-example__bar">
    <p class="cherrie-example__title">테마별 규칙이 있는 부품</p>
  </figcaption>
  <div class="cherrie-example__stage">
    <div class="cherrie-example__canvas">
      <div class="cherrie-stack cherrie-stack--12">
        <div class="cherrie-cluster cherrie-cluster--8"><span class="cherrie-badge">초안</span><span class="cherrie-badge cherrie-badge--subtle cherrie-badge--warning"><span class="cherrie-badge__dot"></span>검토 중</span><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>게시됨</span></div>
        <div class="cherrie-segmented" data-cherrie="segmented" role="radiogroup" aria-label="기간">
          <span class="cherrie-segmented__thumb" aria-hidden="true"></span>
          <label class="cherrie-segmented__item">
            <input class="cherrie-segmented__input" type="radio" name="dark-range" value="d" checked>
            <span>일</span>
          </label>
          <label class="cherrie-segmented__item">
            <input class="cherrie-segmented__input" type="radio" name="dark-range" value="w">
            <span>주</span>
          </label>
          <label class="cherrie-segmented__item">
            <input class="cherrie-segmented__input" type="radio" name="dark-range" value="m">
            <span>월</span>
          </label>
        </div>
        <div data-cherrie="chart">
          <script type="application/json" data-chart-spec>
            {"type":"bar","title":"월별 주문 수","subtitle":"단위: 건","locale":"ko-KR","x":{"key":"m","type":"time","format":"month"},"series":[{"key":"n","label":"주문 수"}],"y":{"format":"number","unit":"건"},
             "data":[{"m":"2026-09","n":2140},{"m":"2026-10","n":2310},{"m":"2026-11","n":2480}]}
          </script>
        </div>
      </div>
    </div>
  </div>
</figure>
```

### 한 줄 설명

무대 아래 __note, 코드 칸은 그 아래

```html
<figure class="cherrie-example" data-cherrie="example" data-theme-value="light" data-widths="off" data-code="open">
  <figcaption class="cherrie-example__bar">
    <p class="cherrie-example__title">글자 단추</p>
  </figcaption>
  <div class="cherrie-example__stage">
    <div class="cherrie-example__canvas">
      <button type="button" class="cherrie-btn cherrie-btn--text">취소</button>
    </div>
  </div>
  <p class="cherrie-example__note">cherrie-btn 에 cherrie-btn--text 를 더하면 좌우 여백과 바탕이 없는 글자 단추가 된다.</p>
</figure>
```

### 조작을 줄인 모양

data-widths="off"

```html
<figure class="cherrie-example" data-cherrie="example" data-widths="off" data-theme-value="light">
  <figcaption class="cherrie-example__bar">
    <p class="cherrie-example__title">키 조합</p>
  </figcaption>
  <div class="cherrie-example__stage">
    <div class="cherrie-example__canvas"><span class="cherrie-kbd-combo"><kbd class="cherrie-kbd">⌘</kbd><span class="cherrie-kbd-combo__sep" aria-hidden="true">+</span><kbd class="cherrie-kbd">K</kbd></span></div>
  </div>
</figure>
```

## 소비자가 주는 것

- 예시 마크업과 제목. 코드로 보일 글자가 캔버스 마크업과 다르면 `template.cherrie-example__source`.
- 한 줄 설명(`__note`). 없으면 자리를 빼고 무대 아래에 바로 코드가 온다.
- `data-src` 예시의 문서. 그 문서는 `components/standalone.js`를 불러야 테마와 높이가 맞는다.

## 해야 할 것

- 예시 하나에 쓰임 하나를 보인다. 제목은 그 쓰임을 부른다(「확인 대화상자의 단추」).
- 예시는 실제 부품 마크업으로 짓는다. 코드 칸의 글자를 그대로 붙여 넣으면 같은 모양이 나와야 한다.

```html
<figure class="cherrie-example" data-cherrie="example" data-code="off" style="inline-size: min(100%, 280px)">
  <figcaption class="cherrie-example__bar"><p class="cherrie-example__title">확인 대화상자의 단추</p></figcaption>
  <div class="cherrie-example__stage">
    <div class="cherrie-example__canvas">
      <div class="cherrie-cluster cherrie-cluster--8"><button type="button" class="cherrie-btn cherrie-btn--secondary">취소</button><button type="button" class="cherrie-btn cherrie-btn--danger">계정 삭제</button></div>
    </div>
  </div>
</figure>
```

## 하지 말 것

- 한 상자에 여러 예시를 늘어놓지 않는다. 비교가 필요하면 상자를 나누거나 `DoDont`를 쓴다.
- 예시 안에 쪽 전용 CSS를 넣지 않는다. 복사한 코드가 다르게 보인다.
- 인라인 예시의 폭 390을 휴대폰 화면 확인으로 대신하지 않는다. 화면 폭 규칙은 `data-src` iframe에서 본다.

```html
<figure class="cherrie-example" data-cherrie="example" data-code="off" style="inline-size: min(100%, 280px)">
  <figcaption class="cherrie-example__bar"><p class="cherrie-example__title">단추 모음</p></figcaption>
  <div class="cherrie-example__stage">
    <div class="cherrie-example__canvas">
      <div class="cherrie-cluster cherrie-cluster--8"><button type="button" class="cherrie-btn cherrie-btn--primary">저장</button><span class="cherrie-badge">초안</span><input class="cherrie-input cherrie-input--sm" aria-label="이름" value="이름"></div>
    </div>
  </div>
</figure>
```

## 좁은 폭

- 상자 폭이 480px보다 좁으면 제목이 한 줄을 차지하고, 조작 묶음은 그 아래 줄에서 왼쪽부터 놓인다.
- 캔버스 안 예시는 상자 폭을 따른다. 넓은 예시는 무대 안에서 가로로 민다.
- 인라인 예시의 폭 390은 상자 폭만 줄인다. 화면 폭(`@media`)에 걸린 규칙은 바뀌지 않는다. 컨테이너 쿼리로 짠 부품(표 쌓기, 위 막대 접기 등)은 바뀐다. 휴대폰 모양 전체를 보이려면 `data-src` iframe을 쓴다. iframe은 폭이 실제로 390px이 되어 `@media` 규칙까지 바뀐다.

## 접근성

| 키 | 동작 |
| --- | --- |
| ⌘K · Ctrl+K | iframe 안에서 누른 ⌘K·Ctrl+K는 `standalone.js`가 부모 문서로 넘긴다(`CommandPalette`). |
| 방향키 | 분할 선택은 방향키 |
| Enter · Space | 단추는 Enter·Space다. |

이 부품 CSS가 읽는 색 토큰끼리의 쌍 6개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-2` / `bg-subtle`(밝음 10.43:1 · 어두움 11.31:1, 기준 4.5:1)이다.

## 행동

- 테마·폭을 바꾸면 `cherrie-example:change`(`detail.theme`, `detail.width`)가 오른다. 처음 테마는 `data-theme-value`, 없으면 쪽의 테마다. `data-theme-value`가 없는 예시는 쪽 테마(`html`의 `data-theme`, 없으면 운영체제 설정)가 바뀌면 따라 바뀐다. 사용자가 막대에서 테마를 고르거나 `set({ theme })`을 부르면 그 뒤로는 고른 값에 머문다. `data-src` 예시도 같고, 테마가 바뀌면 iframe을 새 주소로 다시 연다. 처음 폭은 `data-width-value`(`wide`·`full`·`390`), 없으면 기본(`wide`)이다.
- 「코드」 단추는 `aria-expanded`·`aria-controls`로 코드 칸을 펼치고 접는다. 펼치면 글자가 「코드 접기」로 바뀐다.
- 막대 복사 단추가 실패하면(`CopyButton` 실패 쪽) 코드 칸을 펼치고 그 글자를 선택해 둔다. 말풍선·낭독 문구는 `CopyButton`과 같다.
- `data-src`: 캔버스에 iframe을 넣고 주소 끝에 `?theme=light|dark`를 붙인다. 테마를 바꾸면 iframe을 새 주소로 다시 연다. iframe 안 문서가 `components/standalone.js`로 내용 높이를 `postMessage`(`armatura:preview-height`)로 알려 오면 그 높이에 맞춘다. 처음 높이는 320px이다. 미리보기 문서(`preview.html`) 주소에 `?example=<이름>`을 붙이면 `standalone.js`가 `data-example="<이름>"` 묶음 하나와 그 묶음의 `data-example-with`가 가리키는 짝 요소(대화상자·서랍 등)만 남기고, 묶음 이름표(`pv-cap`) 글은 숨긴다. 예전 주소 `?section=<번호>`(그 번째 이름표 절)도 그대로 열린다. iframe 안에서 누른 ⌘K·Ctrl+K는 `standalone.js`가 부모 문서로 넘긴다(`CommandPalette`). 부품의 변형 하나만 예시 틀에 담을 때 쓴다.
- 끄기: `data-themes="off"`(테마 선택 없음) · `data-widths="off"`(폭 선택 없음) · `data-code="off"`(코드 단추·복사 없음).
- 코드 칸을 처음부터 펼쳐 두려면 `data-code="open"`이다. 「코드」 단추는 「코드 접기」로 시작한다.
- 명령형: `Cherrie.example.set(el, { theme, width })` · `.state(el)` · `.source(el)` · `.code(el, open)`.
- 키보드: 분할 선택은 방향키, 단추는 Enter·Space다.

## 움직임

- 분할 선택의 알약 이동은 `SegmentedControl`과 같다. 코드 단추의 갈매기는 `duration-fast`로 180도 돈다. 코드 칸 높이와 캔버스 폭은 움직이지 않는다.

## 관련

- 관련 부품(README 글에 나온 차례): [CodeBlock](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/CodeBlock.md), [DoDont](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/DoDont.md), [CopyButton](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/CopyButton.md), [Badge](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Badge.md), [Mermaid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Mermaid.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [CommandPalette](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/CommandPalette.md), [SegmentedControl](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SegmentedControl.md)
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
