# DoDont

Cherrie 컴포넌트(분류: 내용). 해야 할 것과 하지 말 것을 나란히 놓는 두 칸이다. 칸은 예시 그림과 그 아래 캡션이고, 캡션 첫 줄의 판정(아이콘 + 「해야 할 것」·「하지 말 것」)이 어느 쪽인지 알린다. 칸에는 면·테두리·색 띠가 없다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=DoDont>
- 원천: <https://yjun1806.github.io/armatura/components/DoDont/README.md>, <https://yjun1806.github.io/armatura/components/DoDont/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add DoDont
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 35개(토큰 포함)와 스크립트 19개 · 아이콘 12개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 35.3KB · JS 약 54.4KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/cluster.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/do-dont.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/kbd.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/funnel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/03-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/drawer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/multi-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/select.min.js"></script>
```

이 묶음에 든 아이콘: `arrow-down`, `arrow-left`, `caret-down`, `check`, `check-circle`, `copy`, `funnel`, `plus`, `trash`, `warning-circle`, `x`, `x-circle`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `avatar.css`, `bottom-sheet.css`, `button.css`, `chart.css`, `chat.css`, `cluster.css`, `code-block.css`, `context-menu.css`, `diagram.css`, `dialog.css`, `do-dont.css`, `drawer.css`, `field.css`, `filter-bar.css`, `icon.css`, `kbd.css`, `listbox.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `multi-select.css`, `prose.css`, `segmented.css`, `select.css`, `skeleton.css`, `spinner.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `03-listbox.js`, `bottom-sheet.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `filter-bar.js`, `mermaid-actions.js`, `mermaid.js`, `multi-select.js`, `select.js`. 아이콘: `arrow-down`, `arrow-left`, `caret-down`, `check`, `check-circle`, `copy`, `funnel`, `plus`, `trash`, `warning-circle`, `x`, `x-circle`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 문서에서 같은 상황의 좋은 예와 나쁜 예를 견줘 보일 때 쓴다. 부품 사용 규칙, 문구 규칙, 배치 규칙이 여기에 든다.
- 견줄 예시 없이 규칙만 늘어놓을 때도 쓸 수 있다. 예시 자리를 빼고 판정 줄과 목록만 둔다.

### 쓰지 않을 때

- 화면의 상태를 알리는 일은 `Alert`·`Banner`다. 이 부품은 규칙을 설명하는 문서용이다.

## 마크업

```html
<div class="cherrie-do-dont">
  <figure class="cherrie-do-dont__item cherrie-do-dont__item--do">
    <div class="cherrie-do-dont__example">…예시 마크업…</div>
    <figcaption class="cherrie-do-dont__body">
      <p class="cherrie-do-dont__verdict"><i class="cherrie-icon" data-icon="check-circle" data-weight="fill"></i>해야 할 것</p>
      <p class="cherrie-do-dont__text">확인 단추는 동작 이름을 반복한다.</p>
    </figcaption>
  </figure>
  <figure class="cherrie-do-dont__item cherrie-do-dont__item--dont">
    <div class="cherrie-do-dont__example">…예시 마크업…</div>
    <figcaption class="cherrie-do-dont__body">
      <p class="cherrie-do-dont__verdict"><i class="cherrie-icon" data-icon="x-circle" data-weight="fill"></i>하지 말 것</p>
      <p class="cherrie-do-dont__text">「확인」「예」처럼 무슨 일인지 알 수 없는 글자를 쓰지 않는다.</p>
    </figcaption>
  </figure>
</div>
```

- 칸(`__item`)은 면·테두리·모서리가 없다. 뜻은 색 면이 아니라 판정 줄과 배치가 전한다.
- 판정 줄(`__verdict`)은 채운 아이콘(`check-circle`·`x-circle`)과 글자를 함께 둔다. 색은 글자와 아이콘에만 쓴다. 해야 할 것이 `success-text`, 하지 말 것이 `danger-text`이고 두 테마 모두 쪽 바탕 위 4.5:1 이상이다. 아이콘 모양(✓·✕)과 글자가 따로 구별하므로 색만으로 구별하지 않는다.
- 예시 자리(`__example`)가 칸의 주인공이다. `bg-subtle` 바탕에 1px `border-subtle` 테두리, `radius-lg` 모서리의 틀이고 가운데 정렬, 최소 높이 128px, 안쪽 여백은 `pad-box-block`·`pad-box-inline`(밀도를 따른다)이다. 예시가 넓으면 틀 안에서 가로로 민다.
- 캡션(`__body`)은 예시 틀 아래 `gap-group`만큼 띄워 온다. 예시가 없으면 이 자리를 빼고, 캡션 위에 1px `border` 중립 선을 긋는다. 선은 두 칸이 같은 색이다.
- 예시 자리 안의 뜨는 부품(`Menu`·`Popover`·`HoverCard`·`BottomSheet` 판·`Drawer`)은 앵커에 붙어 뜨지 않고 열린 모양을 제자리에 그린다. `Tooltip`은 앵커 위에 뜬 채 늘 보인다.
- 설명은 한 문장이면 `__text`(`body-sm`, `text-2`), 여러 개면 `__list`(점 목록)다.
- 두 칸 사이는 가로 24px, 쌓였을 때 세로 `gap-block`(regular 16·compact 12·spacious 24px, 그림 있는 짝은 「좁은 폭」의 `gap-section`)이다. 판정 줄과 설명 사이는 `gap-tight`다.
- 목록으로 쓸 때는 바깥을 `ul.cherrie-do-dont`, 칸을 `li.cherrie-do-dont__item`으로 둬도 된다.
- 짝이 어떤 상황의 규칙인지 적을 때는 `cherrie-do-dont` 바로 앞 형제로 상황 줄 `p.cherrie-do-dont__context`를 둔다(`body-sm`, `text-3`). 중립 선은 상황 줄 위에 긋는다. 그 아래 캡션에는 선이 없다. 선이 상황 줄과 짝 사이에 오면 상황 줄이 앞 짝의 꼬리처럼 읽힌다. 상황 줄과 칸 사이는 `gap-group`이다. 상황 줄을 `cherrie-do-dont` 안(격자 칸)에 넣지 않는다. 두 칸을 가로지르면 넓은 화면에서 빈 격자 칸이 접히지 않아 두 칸이 좁아진다.

## React로 쓰기

코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. `…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. `aria-*`·`role` 같은 속성은 위 「마크업」과 같게 주고, 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.

```jsx
import { DoDont } from "cherrie/react";

<DoDont>
  <DoDont.Item>
    <DoDont.Example>…</DoDont.Example>
    <DoDont.Body>
      <DoDont.Verdict>…</DoDont.Verdict>
      <DoDont.Text>…</DoDont.Text>
    </DoDont.Body>
  </DoDont.Item>
  <DoDont.List>
    <li>…</li>
  </DoDont.List>
  <DoDont.Context>…</DoDont.Context>
</DoDont>
```

| 부위 | 요소 | 클래스 | 변형 prop | 설명 |
| --- | --- | --- | --- | --- |
| `<DoDont>` | `div` | `cherrie-do-dont` | 없음 | 목록으로 쓰면 as="ul" |
| `<DoDont.Item>` | `figure` | `cherrie-do-dont__item` | `verdict?: "do" \| "dont"` | --do 는 표시 클래스(CSS 규칙 없음, 기본이 하기) |
| `<DoDont.Example>` | `div` | `cherrie-do-dont__example` | 없음 |  |
| `<DoDont.Body>` | `figcaption` | `cherrie-do-dont__body` | 없음 |  |
| `<DoDont.Verdict>` | `p` | `cherrie-do-dont__verdict` | 없음 |  |
| `<DoDont.Text>` | `p` | `cherrie-do-dont__text` | 없음 |  |
| `<DoDont.List>` | `ul` | `cherrie-do-dont__list` | 없음 |  |
| `<DoDont.Context>` | `p` | `cherrie-do-dont__context` | 없음 |  |

행동이 없는 부품이라 공급자가 없다. 부위는 모두 그 태그의 네이티브 prop을 받고, `as`로 태그를 바꾼다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://yjun1806.github.io/armatura/components/DoDont/preview.html?example=<이름>`을 연다.

### 예시와 설명

Button README의 규칙

```html
<div class="cherrie-do-dont">
  <figure class="cherrie-do-dont__item cherrie-do-dont__item--do">
    <div class="cherrie-do-dont__example">
      <div class="cherrie-cluster cherrie-cluster--8">
        <button type="button" class="cherrie-btn cherrie-btn--secondary">취소</button>
        <button type="button" class="cherrie-btn cherrie-btn--danger">계정 삭제</button>
      </div>
    </div>
    <figcaption class="cherrie-do-dont__body">
      <p class="cherrie-do-dont__verdict"><i class="cherrie-icon" data-icon="check-circle" data-weight="fill"></i>해야 할 것</p>
      <p class="cherrie-do-dont__text">확인 단추는 동작 이름을 반복한다. 삭제 대화상자의 단추는 「계정 삭제」다.</p>
    </figcaption>
  </figure>
  <figure class="cherrie-do-dont__item cherrie-do-dont__item--dont">
    <div class="cherrie-do-dont__example">
      <div class="cherrie-cluster cherrie-cluster--8">
        <button type="button" class="cherrie-btn cherrie-btn--secondary">아니요</button>
        <button type="button" class="cherrie-btn cherrie-btn--danger">예</button>
      </div>
    </div>
    <figcaption class="cherrie-do-dont__body">
      <p class="cherrie-do-dont__verdict"><i class="cherrie-icon" data-icon="x-circle" data-weight="fill"></i>하지 말 것</p>
      <p class="cherrie-do-dont__text">「확인」「예」처럼 무슨 일인지 알 수 없는 글자를 쓰지 않는다.</p>
    </figcaption>
  </figure>
</div>
```

### 예시와 목록

문서 사이트 컴포넌트 상세의 모양(Tag README의 규칙)

```html
<div class="cherrie-do-dont">
  <figure class="cherrie-do-dont__item cherrie-do-dont__item--do">
    <div class="cherrie-do-dont__example">
      <div class="cherrie-cluster cherrie-cluster--8">
        <span class="cherrie-tag">디자인</span>
        <span class="cherrie-tag">접근성</span>
        <span class="cherrie-tag">문서</span>
      </div>
    </div>
    <figcaption class="cherrie-do-dont__body">
      <p class="cherrie-do-dont__verdict"><i class="cherrie-icon" data-icon="check-circle" data-weight="fill"></i>해야 할 것</p>
      <ul class="cherrie-do-dont__list">
        <li>같은 묶음 안에서는 같은 종류의 태그만 둔다.</li>
        <li>필터 칩이 뜻하는 범위(하나만 고르는지 여럿 고르는지)를 주변 글로 알린다.</li>
      </ul>
    </figcaption>
  </figure>
  <figure class="cherrie-do-dont__item cherrie-do-dont__item--dont">
    <div class="cherrie-do-dont__example">
      <div class="cherrie-cluster cherrie-cluster--8"><span class="cherrie-tag">디자인 시스템 문서를 고칠 때 붙이는 분류</span></div>
    </div>
    <figcaption class="cherrie-do-dont__body">
      <p class="cherrie-do-dont__verdict"><i class="cherrie-icon" data-icon="x-circle" data-weight="fill"></i>하지 말 것</p>
      <ul class="cherrie-do-dont__list">
        <li>긴 문장을 태그에 넣지 않는다.</li>
        <li>일반 태그를 눌러 동작하게 만들지 않는다. 누르는 것은 필터 칩이나 <code class="cherrie-code">Button</code>이다.</li>
      </ul>
    </figcaption>
  </figure>
</div>
```

### 예시 없이 목록만

Kbd README의 규칙

```html
<ul class="cherrie-do-dont">
  <li class="cherrie-do-dont__item cherrie-do-dont__item--do">
    <div class="cherrie-do-dont__body">
      <p class="cherrie-do-dont__verdict"><i class="cherrie-icon" data-icon="check-circle" data-weight="fill"></i>해야 할 것</p>
      <ul class="cherrie-do-dont__list">
        <li>실제 키 이름 그대로 쓴다(<code class="cherrie-code">Esc</code>, <code class="cherrie-code">Enter</code>).</li>
        <li>키 하나는 <code class="cherrie-code">kbd</code> 하나다. 조합은 <code class="cherrie-code">kbd</code>를 나란히 둔다.</li>
      </ul>
    </div>
  </li>
  <li class="cherrie-do-dont__item cherrie-do-dont__item--dont">
    <div class="cherrie-do-dont__body">
      <p class="cherrie-do-dont__verdict"><i class="cherrie-icon" data-icon="x-circle" data-weight="fill"></i>하지 말 것</p>
      <ul class="cherrie-do-dont__list">
        <li><code class="cherrie-code">cherrie-kbd</code>를 단추처럼 눌리게 만들지 않는다.</li>
        <li>「Ctrl+K」를 한 <code class="cherrie-code">kbd</code> 안에 통째로 넣지 않는다.</li>
      </ul>
    </div>
  </li>
</ul>
```

### 상황 줄과 짝

문서 사이트 기초 쪽의 모양(밀도 섞는 규칙)

```html
<p class="cherrie-do-dont__context">상황 · 랜딩(<code class="cherrie-code">spacious</code>) 안의 요금제 견줌표</p>
<div class="cherrie-do-dont">
  <figure class="cherrie-do-dont__item cherrie-do-dont__item--do">
    <figcaption class="cherrie-do-dont__body">
      <p class="cherrie-do-dont__verdict"><i class="cherrie-icon" data-icon="check-circle" data-weight="fill"></i>해야 할 것</p>
      <p class="cherrie-do-dont__text">견줌표 감싸개에 <code class="cherrie-code">data-density="regular"</code>를 단다.</p>
    </figcaption>
  </figure>
  <figure class="cherrie-do-dont__item cherrie-do-dont__item--dont">
    <figcaption class="cherrie-do-dont__body">
      <p class="cherrie-do-dont__verdict"><i class="cherrie-icon" data-icon="x-circle" data-weight="fill"></i>하지 말 것</p>
      <p class="cherrie-do-dont__text">견줌표를 <code class="cherrie-code">spacious</code> 그대로 둔다. 한 화면에 견줄 행이 줄어든다.</p>
    </figcaption>
  </figure>
</div>
```

## 소비자가 주는 것

- 판정 줄 글자. 문서 사이트는 README 절 이름과 같은 「해야 할 것」·「하지 말 것」을 쓴다.
- 예시 마크업과 설명 글. 예시는 실제 부품으로 짓는다. 그림 파일로 대신하지 않는다.

## 해야 할 것

- 두 칸은 같은 상황을 다룬다. 해야 할 것 칸과 하지 말 것 칸의 예시는 한 곳만 다르게 만든다.
- 해야 할 것을 먼저(왼쪽·위) 둔다.
- 설명은 규칙 한 문장으로 쓴다. 왜 그런지는 한 절로 덧붙인다.

```html
<div class="cherrie-do-dont" style="inline-size: min(100%, 320px)">
  <figure class="cherrie-do-dont__item cherrie-do-dont__item--do">
    <figcaption class="cherrie-do-dont__body"><p class="cherrie-do-dont__verdict"><i class="cherrie-icon" data-icon="check-circle" data-weight="fill"></i>해야 할 것</p><p class="cherrie-do-dont__text">「계정 삭제」</p></figcaption>
  </figure>
  <figure class="cherrie-do-dont__item cherrie-do-dont__item--dont">
    <figcaption class="cherrie-do-dont__body"><p class="cherrie-do-dont__verdict"><i class="cherrie-icon" data-icon="x-circle" data-weight="fill"></i>하지 말 것</p><p class="cherrie-do-dont__text">「확인」</p></figcaption>
  </figure>
</div>
```

## 하지 말 것

- 판정 줄을 빼지 않는다. 아이콘과 글자가 없으면 두 칸이 같아 보인다.
- 칸에 색 띠·색 테두리·색 바탕을 더하지 않는다. 색 면 카드는 콜아웃처럼 읽혀 예시 그림보다 먼저 눈에 띈다.
- 한 묶음에 칸을 셋 넘게 두지 않는다. 비교가 흐려진다.
- 나쁜 예시를 실제 화면처럼 눌리게 두지 않는다. 예시 안 단추는 시연용이다.

```html
<div class="cherrie-do-dont" style="inline-size: min(100%, 320px)">
  <figure class="cherrie-do-dont__item cherrie-do-dont__item--do">
    <figcaption class="cherrie-do-dont__body"><p class="cherrie-do-dont__text">「계정 삭제」</p></figcaption>
  </figure>
  <figure class="cherrie-do-dont__item cherrie-do-dont__item--dont">
    <figcaption class="cherrie-do-dont__body"><p class="cherrie-do-dont__text">「확인」</p></figcaption>
  </figure>
</div>
```

## 좁은 폭

- 칸은 최소 256px이다. 부모 폭이 두 칸에 모자라면(536px 미만) 한 줄에 하나씩 쌓이고, 해야 할 것이 위에 온다. 390px 화면에서는 늘 쌓인다.
- 쌓였을 때 그림 있는 짝은 칸 사이를 `gap-section`(regular 32·compact 24·spacious 48px)으로 벌린다. 그림과 제 캡션 사이(`gap-group`)의 세 배라, 하지 말 것 그림이 위 칸 캡션에 붙어 보이지 않는다.
- 쌓였을 때 그림 없는 짝은 중립 선 하나 아래에 두 캡션이 이어진다. 하지 말 것 캡션 위에는 선을 긋지 않는다. 선마다 한 짝이라 여러 짝을 늘어놓아도 짝이 갈린다. 폭은 `cherrie-do-dont` 자기 폭으로 잰다(`container-type: inline-size`). 그래서 내용 폭으로 줄어드는 자리(가운데 정렬 격자 등)에 둘 때는 폭을 준다.
- 예시가 칸보다 넓으면 예시 자리 안에서 가로로 민다. 칸이 화면 밖으로 넘치지 않는다.

## 접근성

이 부품 CSS가 읽는 색 토큰끼리의 쌍 6개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-3` / `bg-subtle`(밝음 5.52:1 · 어두움 6.98:1, 기준 4.5:1)이다.

## 행동

없다. 스크립트가 필요 없다.

## 움직임

없다.

## 관련

- 관련 부품(README 글에 나온 차례): [Alert](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Alert.md), [Banner](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Banner.md), [Menu](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Menu.md), [Popover](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Popover.md), [HoverCard](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/HoverCard.md), [BottomSheet](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/BottomSheet.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Tooltip](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tooltip.md)
- 기초 규칙(이 부품이 읽는 토큰의 쪽): [간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md), [글자](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/type.md), [모서리](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/radius.md), [색](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/color.md), [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md), [접근성](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/accessibility.md)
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
