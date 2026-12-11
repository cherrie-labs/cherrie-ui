# AppShell

Cherrie 컴포넌트(분류: 배치). 사이드바·상단 막대·본문·오른쪽 상세 패널로 이루어진 앱 바깥 틀이다. 스크롤은 본문만 한다(`--window`는 창이 스크롤한다).

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=AppShell>
- 원천: <https://yjun1806.github.io/armatura/components/AppShell/README.md>, <https://yjun1806.github.io/armatura/components/AppShell/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add AppShell
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 부품이 쓰는 CSS 파일 41개(토큰 포함)와 스크립트 21개 · 아이콘 20개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 42.3KB · JS 약 59.3KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/action-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/app-shell.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/badge.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/list.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/section-summary.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/section.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/sidebar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/stack.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/stat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/bell.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/chart-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/chat-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check-square.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/folder.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/funnel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/gear.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/house.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/list.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/magnifying-glass.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/users.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/03-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/app-shell.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/drawer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/multi-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/sidebar.min.js"></script>
```

이 묶음에 든 아이콘: `arrow-down`, `arrow-left`, `bell`, `caret-down`, `chart-bar`, `chat-circle`, `check`, `check-square`, `copy`, `folder`, `funnel`, `gear`, `house`, `list`, `magnifying-glass`, `plus`, `trash`, `users`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `action-bar.css`, `alert.css`, `app-shell.css`, `avatar.css`, `badge.css`, `bottom-sheet.css`, `button.css`, `chart.css`, `chat.css`, `code-block.css`, `context-menu.css`, `diagram.css`, `dialog.css`, `drawer.css`, `field.css`, `filter-bar.css`, `icon.css`, `list.css`, `listbox.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `multi-select.css`, `prose.css`, `section-summary.css`, `section.css`, `segmented.css`, `select.css`, `sidebar.css`, `skeleton.css`, `spinner.css`, `stack.css`, `stat.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `03-listbox.js`, `app-shell.js`, `bottom-sheet.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `filter-bar.js`, `mermaid-actions.js`, `mermaid.js`, `multi-select.js`, `select.js`, `sidebar.js`. 아이콘: `arrow-down`, `arrow-left`, `bell`, `caret-down`, `chart-bar`, `chat-circle`, `check`, `check-square`, `copy`, `folder`, `funnel`, `gear`, `house`, `list`, `magnifying-glass`, `plus`, `trash`, `users`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 언제 쓰나

- 로그인한 뒤의 업무 화면 전체 틀에 쓴다. 쪽이 많은 앱형 문서도 이 틀(`--window`)을 쓸 수 있다. 위 막대가 화면 폭 전체를 가로지르고 그 아래에 탐색이 오는 문서 사이트(system)는 `TopNav --full` + `cherrie-page-shell`이다.
- 폭에 따라 사이드바가 고정 → 아이콘만 → 서랍으로 바뀐다. 기준은 화면이 아니라 `cherrie-app-shell` 상자의 폭이다.

### 쓰지 않을 때

- 공개 페이지는 `TopNav`를 쓴다.

## 마크업

```html
<div class="cherrie-app-shell cherrie-app-shell--rail" data-cherrie="app-shell">
  <a class="cherrie-app-shell__skip" href="#main">본문으로 건너뛰기</a>
  <div class="cherrie-app-shell__grid">
    <div class="cherrie-app-shell__side"><nav class="cherrie-sidebar" data-cherrie="sidebar" data-select data-cherrie-sync="main-nav" aria-label="주 메뉴">…</nav></div>
    <header class="cherrie-app-shell__top">
      <button class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-app-shell__menu" data-cherrie-open="drawer" aria-label="메뉴 열기">…</button>
      <h1 class="cherrie-app-shell__title">홈</h1><div class="cherrie-app-shell__spacer"></div>
      <div class="cherrie-app-shell__actions">…</div>
    </header>
    <main class="cherrie-app-shell__main" id="main" tabindex="-1">…</main>
    <aside class="cherrie-app-shell__detail" id="detail" aria-label="상세" hidden>…</aside>
  </div>
  <dialog class="cherrie-overlay cherrie-overlay--drawer cherrie-app-shell__drawer" id="drawer" data-cherrie="drawer" aria-label="주 메뉴">
    <section class="cherrie-drawer cherrie-drawer--left">…<nav class="cherrie-sidebar" data-cherrie="sidebar" data-select data-cherrie-sync="main-nav">…</nav></section>
  </dialog>
</div>
```

- 1024px 이상: 사이드바 240px 고정. 상세 패널은 오른쪽 320px 열이다.
- 768px 이상 1024px 미만: 기본은 같은 사이드바. `cherrie-app-shell--rail`이면 64px 아이콘 막대가 되고, 글자는 화면 낭독기용으로만 남는다. 상세 패널은 본문 위에 뜬다.
- 768px 미만: 사이드바가 숨고 `__menu` 단추가 `Drawer`를 연다. `__menu`는 위 내비게이션의 메뉴 단추(`cherrie-top-nav__toggle`)와 같은 40px(`control-md`)다. 상단 막대의 다른 단추는 32px(`control-sm`) 그대로다.
- 서랍 안 사이드바(`cherrie-app-shell__drawer`)는 휴대폰 메뉴(`MobileNav`의 전체 화면 메뉴)와 한 모양이다. 좌우 여백 16px이 시작선이고 눌리는 행(`cherrie-sidebar__list`, `cherrie-tree`)은 8px 밖으로 나가 글자가 그 선에 선다. 항목 글자 15px/24px·높이 `control-lg`다. 서랍 면은 넓은 화면의 사이드와 같은 `bg-side`이고, 현재 쪽도 같은 흰 알약이다.
- 높이는 부모가 준다. 앱에서는 `height: 100dvh`인 부모 안에 둔다.
- 틀 안의 두 사이드바(넓은 화면 자리와 서랍 속)는 한쪽에서 고른 항목이 다른 쪽에도 지금 쪽으로 표시된다. 틀 밖의 막대와 맞추거나 틀 안의 사이드바를 따로 두려면 `data-cherrie-sync`로 이름을 준다(같은 이름끼리 맞춘다). 서랍 안 링크를 누르면 서랍이 닫힌다.

## 예시 묶음

`preview.html`의 예시 묶음(`data-example`) 코드 그대로다. 하나만 보려면 `https://yjun1806.github.io/armatura/components/AppShell/preview.html?example=<이름>`을 연다.

### 레일 사이드바와 서랍

상자 폭 1024px 이상은 사이드바, 768px 이상 1024px 미만은 아이콘 막대(--rail), 그보다 좁으면 메뉴 단추가 여는 서랍이다

```html
<div class="cherrie-app-shell cherrie-app-shell--rail" data-cherrie="app-shell">
  <a class="cherrie-app-shell__skip" href="#as-main">본문으로 건너뛰기</a>
  <div class="cherrie-app-shell__grid">
    <div class="cherrie-app-shell__side">
      <nav class="cherrie-sidebar" data-cherrie="sidebar" data-select data-cherrie-sync="as-nav" aria-label="주 메뉴">
        <p class="cherrie-sidebar__brand">서비스 이름</p>
        <div class="cherrie-sidebar__group">
          <ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="house"></i><span class="cherrie-sidebar__label">홈</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="chart-bar"></i><span class="cherrie-sidebar__label">대시보드</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="folder"></i><span class="cherrie-sidebar__label">프로젝트</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="check-square"></i><span class="cherrie-sidebar__label">내 작업</span><span class="cherrie-sidebar__count">12</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="chat-circle"></i><span class="cherrie-sidebar__label">메시지</span><span class="cherrie-badge cherrie-badge--count">3</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="users"></i><span class="cherrie-sidebar__label">멤버</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="gear"></i><span class="cherrie-sidebar__label">설정</span></a></li>
          </ul>
        </div>
      </nav>
    </div>
    <header class="cherrie-app-shell__top">
      <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-app-shell__menu" data-cherrie-open="as-drawer" aria-label="메뉴 열기" aria-haspopup="dialog"><i class="cherrie-icon" data-icon="list"></i></button>
      <h1 class="cherrie-app-shell__title">홈</h1>
      <div class="cherrie-app-shell__spacer"></div>
      <div class="cherrie-app-shell__search cherrie-input-wrap">
        <i class="cherrie-icon" data-icon="magnifying-glass"></i>
        <input class="cherrie-input cherrie-input--sm" type="search" placeholder="검색" aria-label="검색">
      </div>
      <div class="cherrie-app-shell__actions">
        <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-app-shell__search-icon" aria-label="검색"><i class="cherrie-icon" data-icon="magnifying-glass"></i></button>
        <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="알림"><i class="cherrie-icon" data-icon="bell"></i></button>
        <span class="cherrie-avatar cherrie-avatar--sm" role="img" aria-label="김하늘">김</span>
      </div>
    </header>
    <main class="cherrie-app-shell__main" id="as-main" tabindex="-1">
      <div class="cherrie-stack cherrie-stack--24">
        <section class="cherrie-section" aria-labelledby="as-s1">
          <div class="cherrie-section__header">
            <div class="cherrie-section__heading">
              <div class="cherrie-section__titleline">
                <h2 class="cherrie-section__title" id="as-s1">이번 주 요약</h2>
              </div>
            </div>
            <div class="cherrie-section__actions">
              <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-cherrie-toggle="as-detail" aria-expanded="false" aria-controls="as-detail">상세 패널</button>
            </div>
          </div>
        </section>
        <div class="cherrie-stat-group">
          <div class="cherrie-stat">
            <div class="cherrie-stat__label">방문자</div>
            <div class="cherrie-stat__value"><span class="cherrie-stat__number">1,284</span><span class="cherrie-stat__unit">명</span></div>
          </div>
          <div class="cherrie-stat">
            <div class="cherrie-stat__label">완료한 작업</div>
            <div class="cherrie-stat__value"><span class="cherrie-stat__number">86</span><span class="cherrie-stat__unit">건</span></div>
          </div>
          <div class="cherrie-stat">
            <div class="cherrie-stat__label">열린 문의</div>
            <div class="cherrie-stat__value"><span class="cherrie-stat__number">7</span><span class="cherrie-stat__unit">건</span></div>
          </div>
        </div>
        <section class="cherrie-section" aria-labelledby="as-s2">
          <div class="cherrie-section__header">
            <div class="cherrie-section__heading">
              <div class="cherrie-section__titleline">
                <h2 class="cherrie-section__title" id="as-s2">최근 작업</h2>
                <span class="cherrie-section__count">6</span>
              </div>
            </div>
          </div>
          <ul class="cherrie-list cherrie-list--divided">
            <li>
              <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">디자인 검토</span></span><span class="cherrie-list__meta">10-17</span></div>
            </li>
            <li>
              <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">배포 일정 확정</span></span><span class="cherrie-list__meta">10-18</span></div>
            </li>
            <li>
              <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">고객 안내문 작성</span></span><span class="cherrie-list__meta">10-21</span></div>
            </li>
            <li>
              <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">분기 보고서 정리</span></span><span class="cherrie-list__meta">10-22</span></div>
            </li>
            <li>
              <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">접근성 점검</span></span><span class="cherrie-list__meta">10-24</span></div>
            </li>
            <li>
              <div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">팀 회고 준비</span></span><span class="cherrie-list__meta">10-25</span></div>
            </li>
          </ul>
        </section>
      </div>
      <div class="cherrie-action-bar">
        <button type="button" class="cherrie-btn cherrie-btn--secondary">임시 저장</button>
        <button type="button" class="cherrie-btn cherrie-btn--primary">작업 추가</button>
      </div>
    </main>
    <aside class="cherrie-app-shell__detail" id="as-detail" aria-label="상세" hidden>
      <div class="cherrie-app-shell__detail-head">
        <h2 class="cherrie-app-shell__detail-title" tabindex="-1">디자인 검토</h2>
        <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm" data-cherrie-close aria-label="상세 닫기"><i class="cherrie-icon" data-icon="x"></i></button>
      </div>
      <div class="cherrie-app-shell__detail-body">
        <p class="cherrie-text cherrie-text--sm cherrie-text--muted">마감 10-17. 담당 김하늘. 시안 열두 장 가운데 아홉 장을 확인했습니다.</p>
      </div>
    </aside>
  </div>
  <dialog class="cherrie-overlay cherrie-overlay--drawer cherrie-app-shell__drawer" id="as-drawer" data-cherrie="drawer" aria-label="주 메뉴">
    <section class="cherrie-drawer cherrie-drawer--left">
      <div class="cherrie-drawer__head">
        <h2 class="cherrie-drawer__title">서비스 이름</h2>
        <button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button>
      </div>
      <div class="cherrie-drawer__body">
        <nav class="cherrie-sidebar" data-cherrie="sidebar" data-select data-cherrie-sync="as-nav" aria-label="주 메뉴">
          <div class="cherrie-sidebar__group">
            <ul class="cherrie-sidebar__list">
              <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="house"></i><span class="cherrie-sidebar__label">홈</span></a></li>
              <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="chart-bar"></i><span class="cherrie-sidebar__label">대시보드</span></a></li>
              <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="folder"></i><span class="cherrie-sidebar__label">프로젝트</span></a></li>
              <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="check-square"></i><span class="cherrie-sidebar__label">내 작업</span><span class="cherrie-sidebar__count">12</span></a></li>
              <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="chat-circle"></i><span class="cherrie-sidebar__label">메시지</span><span class="cherrie-badge cherrie-badge--count">3</span></a></li>
              <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="users"></i><span class="cherrie-sidebar__label">멤버</span></a></li>
              <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="gear"></i><span class="cherrie-sidebar__label">설정</span></a></li>
            </ul>
          </div>
        </nav>
      </div>
    </section>
  </dialog>
</div>
```

## 소비자가 주는 것

- 사이드바 항목, 상단 막대 내용, 본문, 상세 내용. 사이드바 항목은 서랍에 같은 순서로 한 벌 더 둔다.

## 해야 할 것

- landmark를 지킨다: `nav`·`header`·`main`·`aside`. 건너뛰기 링크가 `main`을 가리키게 한다.
- 본문은 `content-max`(1200px)에서 멈추고 가운데에 놓인다. 좌우 여백은 「쪽 여백(`--cherrie-page-gutter`, `regular` 32px)」과 「최대 폭을 넘는 만큼의 절반」 중 큰 값이고, 상단 막대도 같은 식이라 상단 막대의 제목과 본문의 제목이 한 세로선에서 시작한다. 끝까지 쓰려면 `.cherrie-app-shell { --_content: 100%; }`.
- 상세 칸은 **목록을 떠나지 않는 상세**다(`patterns.md`). 막이 없고 본문은 계속 눌린다. `Cherrie.appShell.openDetail(id, opener)`로 열면 옆에서 미끄러져 들어오고 머리(`cherrie-app-shell__detail-head`, 56px: `__detail-title`·닫기)로 포커스가 간다. Esc·닫기(`data-cherrie-close`)는 opener 로 포커스를 돌려준다. `closeDetail(id)`·`toggleDetail(id)`도 있다.
- 상세가 열리면 본문 안의 `[data-collapse]` 요소(표의 덜 중요한 열)가 접힌다. 접히는 값은 상세가 갖는다.
- 행 하나를 읽는 넓은 상세는 `cherrie-app-shell--wide-detail`(480px)이다. 기본은 320px.
- 사이드바 이름 줄(`cherrie-sidebar__brand`)은 상단 막대와 같은 높이(56px)에 같은 아래 선을 둔다. 두 선이 한 줄로 이어진다.

```html
<div class="cherrie-stack cherrie-stack--4">
  <a class="cherrie-link" href="#main">본문으로 건너뛰기</a>
  <code class="cherrie-code">&lt;nav&gt;</code> 주 메뉴 · <code class="cherrie-code">&lt;header&gt;</code> 상단 막대 · <code class="cherrie-code">&lt;main id="main"&gt;</code> 본문 · <code class="cherrie-code">&lt;aside&gt;</code> 상세
</div>
```

## 하지 말 것

- 본문 말고 `body`가 스크롤하게 하지 않는다.
- 서랍 안 사이드바에 데스크톱과 다른 항목을 두지 않는다.

```html
<div class="cherrie-stack cherrie-stack--4">
  <code class="cherrie-code">body { overflow: auto }</code>
  <span class="cherrie-text cherrie-text--sm cherrie-text--muted">본문 대신 문서 전체가 밀려 상단 막대와 사이드바가 함께 사라진다</span>
</div>
```

## 좁은 폭

기준은 화면이 아니라 `cherrie-app-shell` 상자의 폭이다(`@container cherrie-app-shell`).

- 1024px 이상: 사이드 240px 고정. 상세(`__detail`)는 본문 오른쪽 320px 열로 열리고 본문이 그만큼 좁아진다. 목록 화면은 행을 누르면 `Cherrie.appShell.openDetail("detail", 누른 행)`을 부르고, 상세 안의 닫기 단추에 `data-cherrie-close`를 단다. 본문의 `[data-collapse]` 열은 상세가 열린 동안 접힌다. 상세가 열려 있는 동안 상단 막대의 좌우 여백은 본문 열 기준으로 잰다. 제목은 본문 열 왼쪽 끝선, 막대의 단추는 본문 열 오른쪽 끝선에 선다.
- 768px 이상 1024px 미만: 상세는 본문 위에 그림자(`shadow-lg`)를 두고 뜬다. 본문 폭은 그대로다.
- 767px 이하(390px 휴대폰 포함): 사이드가 숨고 상단 막대의 `__menu` 단추가 서랍을 연다. 상단 막대·본문의 쪽 여백 셋(`--cherrie-page-gutter`·`--cherrie-page-pad-top`·`--cherrie-page-pad-bottom`)이 좁은 값(`-narrow`)으로 바뀐다. `regular`에서 좌우 16px, 위 24px(넓은 화면 32px), 아래 32px(넓은 화면 48px)이다. `__menu`의 아이콘은 누를 영역만큼 왼쪽으로 나가 16px 선에 닿는다. 검색 칸은 돋보기 단추(`__search-icon`)로 바뀐다. 상세는 화면 폭 전체(`min(320px, 100%)`)를 덮는다.
- 서랍 면은 `bg-side`라 현재 항목이 넓은 화면과 같은 흰 알약이다.
- 본문 바닥에 주 동작 단추를 붙이려면 `__main`의 마지막 자식으로 `ActionBar`(`cherrie-action-bar`)를 둔다. 767px 이하에서 본문 스크롤 바닥에 붙고, 본문 여백만큼 음수 여백을 써서 좌우 가장자리까지 닿는다.

## 접근성

| 키 | 동작 |
| --- | --- |
| Esc | 서랍은 `Drawer`의 규약 그대로다(Esc, 포커스 가두기와 복귀). |

이 부품 CSS가 읽는 색 토큰끼리의 쌍 12개를 두 테마에서 쟀다(원본 `scripts/check_contrast.py`와 같은 식). 기준 미달 0쌍. 여유가 가장 적은 쌍은 `text-2` / `surface-raised`(밝음 10.86:1 · 어두움 9.22:1, 기준 4.5:1)이다.

## 행동

- 사이드바 두 벌(데스크톱·서랍)의 선택 항목을 맞춘다. 서랍에서 고르면 서랍이 닫힌다.
- 단추 `data-cherrie-toggle="상세 id"`가 상세 패널을 열고 닫고 `aria-expanded`를 맞춘다. 패널 안 `[data-cherrie-close]`도 닫는다. `Cherrie.appShell.toggleDetail(id)`.
- 서랍은 `Drawer`의 규약 그대로다(Esc, 포커스 가두기와 복귀).

## 움직임

서랍은 `Drawer`와 같다. 열림 `duration-slow`, 닫힘 `duration-medium`, `blur-small`. 건너뛰기 링크는 `duration-quick`으로 나타난다.

## 사이드와 본문의 바탕

- 사이드 영역(`__side`)은 회색 `bg-side`, 본문(`__main`)은 흰 `bg`다. 두 영역 사이에는 선이 없다. 바탕 차이가 경계다.
- 사이드 안 현재 항목(`aria-current="page"`)은 흰 알약이다. 뜬 면(`surface-raised`, 밝은 테마는 흰 면)에 `shadow-sm`과 1px `border` 고리를 두고, 글자 `text` 600, 아이콘 `key`(마크업에서 `data-weight="fill"`), 개수 `text-2`다. 아이콘 막대(`--rail`, 768px 이상 1024px 미만)와 서랍의 현재 항목도 같은 알약이다.
- 알약·hover·눌림은 사이드바(`SidebarNav`)가 정한다. 앱 틀은 따로 덮지 않는다. 그래서 앱 틀 사이드, 왼쪽 탐색 틀(`cherrie-page-shell`), 단독 사이드바의 현재 위치가 같은 계산 스타일이다.
- 사이드 안 hover는 `bg-side-hover`, 눌림은 `surface-pressed`다. `surface-hover`는 회색 사이드 위에서 거의 보이지 않아 쓰지 않는다. hover는 마우스가 있는 화면(`@media (hover: hover)`)에서만 칠한다.
- 어두운 테마에서는 본문 `bg`(16%)보다 사이드 `bg-side`(`neutral-900`, 22%)가 밝아 1.12:1 로 갈린다. 18.5%일 때는 1.04:1 이라 사이드와 본문이 한 면으로 보였다. 현재 항목은 `surface-raised`(`neutral-800`, 옆 띠와 1.23:1)에 1px `border` 고리이고, hover는 그보다 옅은 `neutral-850`(1.07:1)이다. 알약을 `surface`(24.5%)로 두면 옆 띠와 1.07:1 이라 고리로만 갈리고 hover보다 어두웠다.

## 창 스크롤(`--window`)

긴 글을 읽는 문서 사이트는 `cherrie-app-shell--window`를 단다. 본문 상자 대신 창이 스크롤한다.

- 사이드와 상단 막대는 창 위쪽에 붙어 따라온다(`position: sticky`). 사이드가 길면 사이드 안에서 스크롤하고, 사이드 이름 줄은 위에 남아 상단 막대 아래 선과 한 줄로 이어진다.
- 높이는 내용이 정한다. 부모에 `height: 100dvh`를 두지 않는다.
- 주소의 `#절`, 뒤로 가기의 스크롤 자리, 브라우저 찾기가 창 기준으로 동작한다. `#절`로 갈 때 절 제목이 막대 아래에 가리지 않게 창의 `scroll-padding-top`이 막대 높이 + 16이다.
- 읽는 쪽 틀(`cherrie-page[data-frame="read"]`)의 목차는 상단 막대 아래 `page-pad-top` 자리에 멈추고, 지금 읽는 절은 창 스크롤로 정한다.
- 업무 화면(목록·상세)은 기본 모양(본문 상자가 스크롤)을 쓴다. 상세 칸과 `ActionBar`가 본문 상자를 기준으로 붙는다.

## 상단 막대 높이

상단 막대 안의 단추는 CSS가 `control-sm`(32px)로 맞춘다. 검색 칸은 `cherrie-input--sm`을 쓴다. 한 줄에 놓인 조작 요소의 높이를 하나로 맞추기 위해서다. 손가락 화면과 640px 미만 폭에서는 아이콘 단추가 `control-md`, 글자가 든 단추(「검색」)가 `control-h`(44px)로 커진다(2026-12-07).

## 쪽 여백 전달(`--cherrie-page-gutter`)

- `__main`의 좌우 최소 여백은 밀도 역할 `--cherrie-page-gutter`다(넓은 화면 `regular` 32px · `compact` 24px, 앱 틀이 767px 이하이면 `--cherrie-page-gutter-narrow` 16px). 위·아래 여백은 `--cherrie-page-pad-top`·`--cherrie-page-pad-bottom`이다.
- 안의 부품은 이 값을 읽는다. 640px 미만에서 표(`cherrie-table-wrap`)·카드 목록(`cherrie-list--card`)·한 면 요약 묶음(`cherrie-stat-group--joined`)·테두리 알림(`cherrie-alert--outline`)은 이 값만큼 음수 여백을 써서 화면 끝까지 붙고, 행 글자는 쪽 제목과 같은 선(16px)에서 시작한다. 바닥 `ActionBar`도 이 값으로 가장자리까지 닿는다.
- 본문 안에 좌우 여백이 다른 상자를 새로 만들면 그 상자에서 `--cherrie-page-gutter`를 다시 정한다.

## 머리 막대

- 제목(`__title`)은 `heading-3` 크기에 `text`·600이다. 같은 가게·화면 이름이 앱 틀 안팎에서 같은 무게로 보인다.
- 동작 묶음 안의 글자 링크(`a.cherrie-btn--text`)는 `text-2`다. 제목보다 흐리게 둔다. 글자 단추는 좌우 여백이 없어, 옆 단추와의 사이를 16px(간격 4 + 12)로 벌린다.
- 막대 바탕은 본문과 같은 `bg`다. 어두운 테마에서도 막대만 밝은 띠가 되지 않고, 구역은 아래 1px `border`로만 나뉜다.

## 선 두 단계

- 묶음 안의 선(표 행 사이, 목록 구분선, 요약 칸 사이, 카드 발 위 선)은 `border-subtle`, 바깥 틀과 열 머리 아래는 `border`다.
- `border-subtle`은 흰 바탕 기준의 옅은 선이라 회색 사이드와 떠 있는 면 위에서는 거의 사라진다. 그래서 `__side`·`cherrie-popover`·`cherrie-menu`·`cherrie-dialog`·`cherrie-drawer`·`cherrie-bottom-sheet__panel`·`cherrie-mobile-menu__panel` 안에서는 `--cherrie-border-subtle`을 `--cherrie-border`로 덮는다. 이 규칙은 언제나 들어가는 `00-base.css` 한 곳에 있다. 그래서 `--pick`으로 AppShell 없이 만든 묶음에서도 대화상자·시트 안 선이 `border`다.

## 관련

- 관련 부품(README 글에 나온 차례): [TopNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TopNav.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [MobileNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/MobileNav.md), [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [ActionBar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ActionBar.md)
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
