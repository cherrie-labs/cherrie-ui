# Analytics

Cherrie 템플릿(화면 견본, 분류: 대시보드, 밀도: `compact`). 고른 기간의 지표를 지난 기간과 견주고, 추이·유입 경로·분포를 차트로 읽는 분석 화면 견본이다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=TemplateAnalytics>
- 원천: <https://yjun1806.github.io/armatura/components/TemplateAnalytics/README.md>, <https://yjun1806.github.io/armatura/components/TemplateAnalytics/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 이 템플릿 스타일로 만들기

1. 아래 「전체 마크업」을 새 HTML 파일로 저장한다. Cherrie 두 줄(`armatura.css`·`armatura.js`)은 공개 주소로 넣어 두었다.
2. 제품이면 두 줄을 「불러올 파일」의 이 템플릿 묶음 주소 두 줄(판 고정)로 바꾼다. 부품을 더 쓰면 그 부품까지 합친 묶음으로 바꾼다.
3. 바깥 틀은 그대로 둔다. 이 견본의 배치 부품은 [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md)이다.
4. 「화면 순서」의 자리마다 글과 데이터를 제품 것으로 바꿔 끼운다. 본문 글, 표·목록 행, `<script>` 안 데이터 배열이 바꿀 자리다.
5. 클래스 이름, `data-*`·`aria-*` 속성 이름과 키워드 값(`data-cherrie="…"`, `aria-expanded` 등), `<style>`의 배치 규칙은 바꾸지 않는다. 사람이 읽는 속성 값(`aria-label`, 오류 문구 `data-error-*`)은 제품 글로 바꾼다. 새 자리가 필요하면 아래 부품의 짝 문서에서 마크업을 옮긴다.
6. 쓰인 부품: [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md), [SegmentedControl](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SegmentedControl.md), [Stat](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stat.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Chart](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Chart.md). 부품마다 짝 문서의 「하지 말 것」을 지킨다.
7. 「바꿔 쓸 때 지킬 것」과 「하지 말 것」을 지킨다.
8. 「끝나면 확인할 것」을 돈다.

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add TemplateAnalytics
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 템플릿이 쓰는 CSS 파일 39개(토큰 포함)와 스크립트 24개 · 아이콘 18개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 42.8KB · JS 약 66.2KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/app-shell.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/badge.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/calendar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/card.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/page.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/sidebar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/stat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/bell.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-right.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/chart-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/funnel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/gear.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/globe-simple.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/list.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/squares-four.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/03-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/04-date-util.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/app-shell.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/calendar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/drawer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/multi-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/segmented.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/sidebar.min.js"></script>
```

이 묶음에 든 아이콘: `arrow-down`, `arrow-left`, `bell`, `caret-down`, `caret-left`, `caret-right`, `chart-bar`, `check`, `copy`, `funnel`, `gear`, `globe-simple`, `list`, `plus`, `squares-four`, `trash`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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

- `class="cherrie-root"`를 앱 바깥 요소에 단다. `data-theme`은 `light`·`dark`이고, 없으면 시스템 설정을 따른다.
- `data-density`는 `compact` · `regular` · `spacious`다. 사이트 하나에 밀도 하나다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 견본 테마(`ink`(먹) · `forest`(숲) · `plum`(자두))를 쓰려면 Cherrie CSS 뒤에 `https://yjun1806.github.io/armatura/themes/<id>.css`를 더 불러온다([테마](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/themes.md)).
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `app-shell.css`, `avatar.css`, `badge.css`, `bottom-sheet.css`, `button.css`, `calendar.css`, `card.css`, `chart.css`, `chat.css`, `code-block.css`, `context-menu.css`, `diagram.css`, `dialog.css`, `drawer.css`, `field.css`, `filter-bar.css`, `icon.css`, `listbox.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `multi-select.css`, `page.css`, `prose.css`, `segmented.css`, `select.css`, `sidebar.css`, `skeleton.css`, `spinner.css`, `stat.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `00-core.js`, `01-icons.js`, `02-format.js`, `03-listbox.js`, `04-date-util.js`, `app-shell.js`, `bottom-sheet.js`, `calendar.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `filter-bar.js`, `mermaid-actions.js`, `mermaid.js`, `multi-select.js`, `segmented.js`, `select.js`, `sidebar.js`. 아이콘: `arrow-down`, `arrow-left`, `bell`, `caret-down`, `caret-left`, `caret-right`, `chart-bar`, `check`, `copy`, `funnel`, `gear`, `globe-simple`, `list`, `plus`, `squares-four`, `trash`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 푸는 문제

- 「이번 기간이 지난 기간보다 나아졌나」를 숫자 넷과 추이 하나로 먼저 답한다. 차트 셋은 그 숫자가 어디서 왔는지를 나눠 보인다.
- 기간을 바꾸면 숫자·변화량·차트가 한꺼번에 다시 계산된다. 기간 고르기는 화면 하나에 하나다.
- 진척을 훑는 요약 화면은 `TemplateDashboard`다. 이 견본은 수치를 견주는 화면이다.

## 화면 순서 (위에서 아래로)

1. **쪽 머리:** 쪽 제목과 오른쪽 기간 고르기(`SegmentedControl`, 7일 · 30일 · 90일). 설명 한 문장이 센 범위와 비교 기준을 말한다.
2. **지표 타일(`Stat`, 한 면 묶음):** 방문자 · 쪽 조회 · 가입 · 가입 전환율. 타일마다 지난 기간 대비 변화량(화살표 + 변화 + 「지난 기간보다」). 개수의 변화는 상대 변화율(「↓4.7%」), 전환율의 변화는 두 비율의 차이라 퍼센트포인트(「↓0.09%p」)다. 2.34% 옆에 「↓3.9%」를 쓰면 같은 % 단위로 읽혀 헷갈린다.
3. **추이 + 유입 경로(2 : 1):** 일별 방문자 선 차트(이번 기간 `role: "current"`, 지난 기간 `role: "comparison"`, 오늘은 `partialFrom`으로 집계 중 점선) · 유입 경로 가로 막대.
4. **분포 두 칸(1 : 1):** 머문 시간 분포 가로 막대 · 많이 본 쪽 가로 막대. 머문 시간 구간 이름(「30초~1분」)은 여섯이라 세로 막대의 x축에 두면 1200px 카드 폭에서 하나 걸러 빠진다. 가로 막대는 이름이 다 보이고, 이웃 카드와 높이도 같다.

## 쓰는 부품

`AppShell`(`--rail`) · `SidebarNav` · `Page`(쪽 머리) · `SegmentedControl` · `Stat`(`cherrie-stat-group--joined`) · `Chart`(선·막대·가로 막대, 차트/표 전환) · `Card` · `Icon` · `Drawer`(좁은 폭 메뉴).

## 행동

- 기간이 바뀌면 `cherrie-segmented:change`의 `detail.value`(일 수)로 지표를 다시 세고 `Cherrie.chart.update`로 차트 넷을 다시 그린다. 처음 그릴 때만 `Cherrie.chart.render`를 부른다.
- 숫자는 모두 하루 단위 데이터에서 센다. 전환율은 가입 ÷ 방문자다. 유입 경로·머문 시간·쪽은 기간 방문자·조회를 몫으로 나눈다.
- 막대 값의 표기는 한 차트 안에서 하나다. 개수를 그대로 쓰면 1만이 넘는 값만 「1.4만」으로 줄고 나머지는 「6,731」로 남는다(`Chart`의 줄임). 그래서 유입 경로·머문 시간은 전체 중 몫(백분율)으로, 많이 본 쪽은 기간과 상관없이 1만 아래인 하루 평균 조회 수로 쓴다. 평균의 날수는 집계 중인 오늘을 지난 몫만큼만 센다.
- 지난 기간은 같은 길이의 바로 앞 기간이다. 이번 기간의 오늘을 10시까지만 셌으면, 오늘과 맞서는 지난 기간의 날(지난 기간에서 가장 최근 날)도 하루의 같은 몫(10/24)만 센다. 그래서 집계 중인 오늘 때문에 변화량이 낮게 나오지 않는다. 선 차트의 「지난 기간」 계열도 지표 타일과 같은 값(`previous(n)`)을 쓴다. 끝 구간에서 지난 기간 선만 하루치로 솟지 않고, 차트 두 계열의 합이 타일의 숫자·변화량과 맞는다.
- 변화량의 색은 좋고 나쁨이다(`--success`·`--danger`). 방향은 화살표 아이콘이 말한다.

## 바꿔 쓸 때 지킬 것

- 한 줄의 카드는 높이를 맞춘다. 한쪽 차트만 낮으면 그 카드 아래가 빈다. 차트 `height`로 맞춘다.
- `key` 색(체리)은 지금 계열 하나에만 쓴다. 비교 계열은 `role: "comparison"`(회색)이다.
- 변화량에는 비교 기준을 적는다(「지난 기간보다」). 기준이 다른 숫자를 한 묶음에 섞지 않는다.
- 아홉 개 넘는 분류는 차트 대신 표로 보이거나 꼬리를 「기타」로 묶는다(`Chart`).

## 해야 할 것

README에 「해야 할 것」 절이 없다. 공통 규칙은 [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md)와 규칙 요약 <https://yjun1806.github.io/armatura/dist/AGENTS.armatura.md>를 따른다.

## 하지 말 것

- 파이·도넛으로 몫을 그리지 않는다. 가로 막대가 길이로 견주게 한다.
- 지표 타일 안에 막대를 넣지 않는다. 숫자가 곧 그림이다.
- 기간 고르기를 차트마다 따로 두지 않는다. 숫자와 차트의 기간이 달라진다.
- 숫자를 손으로 적지 않는다. 데이터에서 세고 `Cherrie.format`으로 쓴다.

## 좁은 폭

- 사이트 밀도는 `compact`다. 한 줄 안 카드 사이는 `gap-block`(12), 덩어리 사이는 `gap-section`(24)이다. 줄이 한 열로 쌓이면 카드 넷이 같은 위계라, 줄 안 세로 간격도 줄 사이와 같은 `gap-section`이다(12 · 24 · 12로 갈리지 않는다).
- 지표 타일은 넓은 화면에서 네 칸 한 줄, 앱 틀이 768px 미만이면 두 칸 두 줄이다. 자동 열 격자에 맡기면 700px 화면에서 세 칸 + 한 칸으로 남아 오른쪽이 빈다.
- 추이 + 유입 경로는 앱 틀이 1024px 미만이면 한 열로 쌓인다. 분포 두 칸은 768px 미만에서 쌓인다.
- 가로 막대는 그림 폭이 480px보다 좁으면 이름·값을 막대 위 한 줄로 올린다(`Chart`). 390px 화면에서 기간 고르기는 쪽 제목 아래 줄로 내려간다.

## 접근성

| 키 | 동작 |
| --- | --- |
| 화살표 | 방향은 화살표 아이콘이 말한다. |

부품마다의 키와 낭독 규칙은 각 부품 짝 문서의 「접근성」에 있다. 공통 규칙은 [접근성](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/accessibility.md).

## 쓰인 부품의 하지 말 것

부품마다 README 「하지 말 것」 항목의 첫 문장이다. 전문과 예시는 그 부품의 짝 문서에 있다.

### AppShell

- 본문 말고 `body`가 스크롤하게 하지 않는다.
- 서랍 안 사이드바에 데스크톱과 다른 항목을 두지 않는다.

### Page

- 쪽 머리 1번 자리에 경로와 분류 라벨을 함께 두지 않는다.
- 제품 CSS로 쪽 틀의 여백이나 `--cherrie-page-gutter`·`--cherrie-page-pad-*`를 다시 선언하지 않는다.
- `read` 묶음을 가운데에 놓지 않는다.
- 옆 칸으로 튀어나오는 넓은 덩어리를 두지 않는다.

### Card

- 눌리는 카드 안에 단추나 링크를 또 넣지 않는다.
- 평소 카드에 그림자를 주지 않는다.
- `div`에 클릭만 달아 눌리는 카드를 만들지 않는다.
- 제목 없이 내용만 담은 카드를 만들지 않는다.

### SidebarNav

- 항목마다 개수 배지를 달지 않는다.
- 하위 목록을 두 단계 넘게 겹치지 않는다.
- 선택 표시를 클래스로 따로 만들지 않는다.

### Icon

- 이모지를 아이콘 대신 쓰지 않는다.
- 다른 아이콘 세트를 섞지 않는다.
- 아이콘을 손으로 그리지 않는다.

### Button

- 「확인」「예」처럼 무슨 일인지 알 수 없는 글자를 쓰지 않는다.
- 꺼짐을 `opacity`로 흐리게 만들지 않는다.
- 글자 단추에 바탕이나 좌우 여백을 따로 주지 않는다.
- 아이콘 도구 단추(`cherrie-btn--ghost`)에 글자를 넣지 않는다.
- 위험 단추를 주 단추처럼 화면 곳곳에 쓰지 않는다.
- 키 단추를 목록의 행마다 두거나 한 화면에 둘 이상 두지 않는다.
- `div`나 `span`에 클릭을 달아 단추를 흉내 내지 않는다.
- 글자 없는 단추에 `aria-label`을 빼먹지 않는다.

### Avatar

- 머리글자를 세 글자 이상 넣지 않는다.
- 상태 점을 장식으로 쓰지 않는다.
- 아바타를 눌러 동작하게 하려면 `button`으로 감싼다.

### SegmentedControl

- 칸마다 내용 패널을 달지 않는다.
- 아무것도 고르지 않은 상태를 만들지 않는다.
- 알약을 `width`로 움직이는 코드를 더하지 않는다.

### Stat

- ▲▼ 글자로 방향을 쓰지 않는다.
- 처음 그릴 때마다 숫자를 튀게 하지 않는다.

### Drawer

- 한 화면에서 끝나는 짧은 확인을 서랍에 담지 않는다.
- 4단 이상 쌓지 않는다.
- 머리 높이를 바꾸지 않는다.
- 서랍 위에 `Dialog`를 겹치지 않는다.

### Chart

- 계열 색으로 글자를 쓰지 않는다.
- 한 계열 막대에 값 크기대로 색을 입히지 않는다.
- 값을 모든 점 위에 쓰지 않는다.
- 파이·도넛·이중 축·3D를 만들지 않는다.

## 전체 마크업

`components/TemplateAnalytics/preview.html` 그대로다. 미리보기용 `standalone.js` 한 줄만 Cherrie 두 줄로 바꾸고, 상대 주소를 공개 주소로 바꿨다. 그려진 모양: <https://yjun1806.github.io/armatura/components/TemplateAnalytics/preview.html>

```html
<!doctype html>
<html lang="ko" data-density="compact" data-cherrie-now="2026-12-07T10:00:00+09:00">
<head>
<meta charset="utf-8"><title>TemplateAnalytics — preview</title><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="https://yjun1806.github.io/armatura/dist/armatura.css">
<script src="https://yjun1806.github.io/armatura/dist/armatura.js"></script>
<style>
  body { margin: 0; padding: var(--cherrie-space-16); background: var(--cherrie-bg); }
  .pv-device { height: calc(100vh - 2 * var(--cherrie-space-16)); min-height: 560px; border: 1px solid var(--cherrie-border-strong); border-radius: var(--cherrie-radius-lg); overflow: hidden; }
  /* 화면 배치: 지표 타일 한 줄 → 추이(넓게) + 유입 경로 → 머문 시간 분포 + 많이 본 쪽. 덩어리 사이는 쪽 틀(cherrie-page)의 gap-section, 한 줄의 카드 사이는 gap-block 이다.
     줄이 한 열로 쌓이면 카드 넷이 같은 위계라, 줄 안 세로 간격도 줄 사이와 같은 gap-section 이다(12 · 24 · 12 로 갈리지 않게) */
  .pv-stats { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .pv-row { display: grid; column-gap: var(--cherrie-gap-block); row-gap: var(--cherrie-gap-section); }
  .pv-row--wide { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); }
  .pv-row--half { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @container cherrie-app-shell (max-width: 1023px) { .pv-row--wide { grid-template-columns: minmax(0, 1fr); } }
  @container cherrie-app-shell (max-width: 767px) {
    .pv-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .pv-row--half { grid-template-columns: minmax(0, 1fr); }
  }
</style></head>
<body class="cherrie-root">
<div class="pv-device">
<div class="cherrie-app-shell cherrie-app-shell--rail" data-cherrie="app-shell">
  <a class="cherrie-app-shell__skip" href="#an-main">본문으로 건너뛰기</a>
  <div class="cherrie-app-shell__grid">
    <div class="cherrie-app-shell__side">
      <nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="주 메뉴">
        <p class="cherrie-sidebar__brand">서비스 분석</p>
        <div class="cherrie-sidebar__group">
          <ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="squares-four"></i><span class="cherrie-sidebar__label">요약</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="chart-bar" data-weight="fill"></i><span class="cherrie-sidebar__label">방문</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="globe-simple"></i><span class="cherrie-sidebar__label">유입 경로</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="funnel"></i><span class="cherrie-sidebar__label">가입 전환</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="gear"></i><span class="cherrie-sidebar__label">설정</span></a></li>
          </ul>
        </div>
      </nav>
    </div>
    <header class="cherrie-app-shell__top">
      <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-app-shell__menu" data-cherrie-open="an-nav" aria-label="메뉴 열기" aria-haspopup="dialog"><i class="cherrie-icon" data-icon="list"></i></button>
      <h1 class="cherrie-app-shell__title">방문</h1>
      <div class="cherrie-app-shell__spacer"></div>
      <div class="cherrie-app-shell__actions">
        <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="알림"><i class="cherrie-icon" data-icon="bell"></i></button>
        <span class="cherrie-avatar cherrie-avatar--sm" role="img" aria-label="한유진">한</span>
      </div>
    </header>
    <main class="cherrie-app-shell__main" id="an-main" tabindex="-1">
      <div class="cherrie-page">
        <header class="cherrie-page-header">
          <div class="cherrie-page-header__row">
            <h2 class="cherrie-page-header__title">방문 분석</h2>
            <div class="cherrie-page-header__actions">
              <div class="cherrie-segmented" data-cherrie="segmented" role="radiogroup" aria-label="기간" id="an-period">
                <span class="cherrie-segmented__thumb" aria-hidden="true"></span>
                <label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="an-period" value="7" checked><span>7일</span></label>
                <label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="an-period" value="30"><span>30일</span></label>
                <label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="an-period" value="90"><span>90일</span></label>
              </div>
            </div>
          </div>
          <p class="cherrie-page-header__desc" id="an-range"></p>
        </header>

        <div class="cherrie-stat-group cherrie-stat-group--joined pv-stats" role="group" aria-label="기간 지표" id="an-stats"></div>

        <div class="pv-row pv-row--wide">
          <section class="cherrie-card" aria-label="일별 방문자"><div id="an-trend"></div></section>
          <section class="cherrie-card" aria-label="유입 경로"><div id="an-source"></div></section>
        </div>

        <div class="pv-row pv-row--half">
          <section class="cherrie-card" aria-label="머문 시간 분포"><div id="an-dwell"></div></section>
          <section class="cherrie-card" aria-label="많이 본 쪽"><div id="an-pages"></div></section>
        </div>
      </div>
    </main>
  </div>

  <dialog class="cherrie-overlay cherrie-overlay--drawer cherrie-app-shell__drawer" id="an-nav" data-cherrie="drawer" aria-label="주 메뉴">
    <section class="cherrie-drawer cherrie-drawer--left">
      <div class="cherrie-drawer__head"><h2 class="cherrie-drawer__title">서비스 분석</h2><button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button></div>
      <div class="cherrie-drawer__body">
        <nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="주 메뉴">
          <div class="cherrie-sidebar__group"><ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="squares-four"></i><span class="cherrie-sidebar__label">요약</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="chart-bar" data-weight="fill"></i><span class="cherrie-sidebar__label">방문</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="globe-simple"></i><span class="cherrie-sidebar__label">유입 경로</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="funnel"></i><span class="cherrie-sidebar__label">가입 전환</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="gear"></i><span class="cherrie-sidebar__label">설정</span></a></li>
          </ul></div>
        </nav>
      </div>
    </section>
  </dialog>
</div>
</div>

<script>
(() => {
  function start() {
    const F = Cherrie.format;
    const DAY = 86400000;
    const now = Cherrie.now();
    /* 오늘 0시(현지)와 오늘이 지난 비율. 오늘 칸은 집계 중이라 그만큼만 센다 */
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const doneShare = (now.getTime() - today) / DAY;

    /* 고정 데이터(난수 없음): 오늘부터 180일 전까지 하루 방문자·조회·가입. 주말에 줄고 천천히 는다 */
    function dayStats(i) {
      const t = today - i * DAY;
      const dow = new Date(t).getDay();
      const weekend = dow === 0 || dow === 6 ? 0.72 : 1;
      const base = (2600 - i * 3.2) * weekend * (1 + 0.08 * Math.sin(i / 4.3)) + ((i * 7919) % 211) - 105;
      const part = i === 0 ? doneShare : 1;
      const visitors = Math.round(base * part);
      const views = Math.round(visitors * (2.6 + 0.3 * Math.cos(i / 6)));
      const signups = Math.round(visitors * (0.021 + 0.004 * Math.sin(i / 5)));
      return { t, visitors, views, signups };
    }
    const DAYS = [];
    for (let i = 0; i < 180; i++) DAYS.push(dayStats(i));

    /* 유입 경로·머문 시간·쪽의 몫. 기간마다 조금씩 달라지게 기간 길이로 흔든다 */
    const SOURCES = [["검색", 0.37], ["직접 방문", 0.24], ["SNS", 0.16], ["추천 링크", 0.12], ["이메일", 0.07], ["기타", 0.04]];
    const DWELL = [["10초 미만", 0.22], ["10~30초", 0.19], ["30초~1분", 0.17], ["1~3분", 0.21], ["3~10분", 0.14], ["10분 넘게", 0.07]];
    const PAGES = [["/요금제", 0.21], ["/시작하기", 0.17], ["/도움말/결제", 0.11], ["/블로그/12월-소식", 0.08], ["/기능/공유", 0.06], ["/가입", 0.05]];
    function split(total, parts, n, key) {
      const w = parts.map((p, i) => p[1] * (1 + 0.06 * Math.sin(n / 7 + i * 1.3)));
      const sum = w.reduce((a, b) => a + b, 0);
      return parts.map((p, i) => ({ [key]: p[0], v: Math.round(total * w[i] / sum) }));
    }
    function ymd(t) { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
    function sum(list, k) { return list.reduce((a, d) => a + d[k], 0); }
    /* 지난 기간은 같은 길이, 같은 시각까지다. 돌려주는 목록의 첫 칸(DAYS[n])이 지난 기간에서 가장 최근 날이고,
       이번 기간의 오늘과 맞서는 날이라 그날만 오늘이 지난 만큼(doneShare) 센다. 목록은 최근 날부터 오래된 날 순서다 */
    function previous(n) {
      const list = DAYS.slice(n, n * 2);
      const last = list[0];
      const head = { visitors: Math.round(last.visitors * doneShare), views: Math.round(last.views * doneShare), signups: Math.round(last.signups * doneShare) };
      return [head].concat(list.slice(1));
    }

    /* 변화량. 개수는 상대 변화율(%)이고, 비율(전환율)은 두 비율의 차이라 퍼센트포인트(%p)로 쓴다.
       2.34%가 2.25%로 줄면 「↓3.9%」가 아니라 「↓0.09%p」다 — 같은 % 단위로 읽혀 헷갈리지 않게 */
    function delta(cur, prev, label, good, points) {
      const r = points ? cur - prev : prev ? (cur - prev) / prev : 0;
      const up = r >= 0;
      const tone = (up === good) ? "success" : "danger";
      const text = points ? `${F.number(Math.abs(r) * 100, { decimals: 2 })}%p` : F.percent(Math.abs(r), { decimals: 1 });
      return `<div class="cherrie-stat__delta cherrie-stat__delta--${tone}"><i class="cherrie-icon" data-icon="arrow-${up ? "up" : "down"}"></i><span>${text}</span><span class="cherrie-stat__vs">${label}</span></div>`;
    }
    function tile(label, number, unit, d) {
      return `<div class="cherrie-stat"><div class="cherrie-stat__label">${label}</div><div class="cherrie-stat__value"><span class="cherrie-stat__number">${number}</span>${unit ? `<span class="cherrie-stat__unit">${unit}</span>` : ""}</div>${d}</div>`;
    }

    const charts = {};
    function draw(id, spec) {
      if (charts[id]) Cherrie.chart.update(id, spec);
      else charts[id] = Cherrie.chart.render(id, spec);
    }

    function show(n) {
      const cur = DAYS.slice(0, n);
      const prev = previous(n);
      const vs = "지난 기간보다";
      const v = sum(cur, "visitors"), pv = sum(prev, "visitors");
      const pg = sum(cur, "views"), ppg = sum(prev, "views");
      const s = sum(cur, "signups"), ps = sum(prev, "signups");
      const rate = v ? s / v : 0, prate = pv ? ps / pv : 0;
      document.getElementById("an-stats").innerHTML =
        tile("방문자", F.number(v), "명", delta(v, pv, vs, true))
        + tile("쪽 조회", F.number(pg), "회", delta(pg, ppg, vs, true))
        + tile("가입", F.number(s), "명", delta(s, ps, vs, true))
        + tile("가입 전환율", F.percent(rate, { decimals: 2 }), "", delta(rate, prate, vs, true, true));

      const first = cur[cur.length - 1].t;
      document.getElementById("an-range").textContent = `${F.date(first, "long")}부터 오늘 ${F.date(now, "time")}까지 센 값이다. 지난 기간은 바로 앞 ${n}일을 같은 시각까지 센다.`;

      /* 선 차트의 지난 기간도 지표 타일과 같은 previous(n) 값이다. 오늘 칸과 맞서는 지난 기간 날은 같은 시각까지만 센 값이라,
         끝 구간에서 지난 기간 선만 하루치로 솟지 않는다. rows 는 오래된 날부터라 prev 를 거꾸로 짚는다 */
      const rows = cur.slice().reverse().map((d, i) => ({ d: ymd(d.t), now: d.visitors, prev: prev[n - 1 - i].visitors }));
      draw("an-trend", { type: "line", title: "일별 방문자", subtitle: "오늘은 집계 중", locale: "ko-KR", height: 300, x: { key: "d", type: "time" },
        series: [{ key: "now", label: "이번 기간", role: "current" }, { key: "prev", label: "지난 기간", role: "comparison" }],
        partialFrom: rows[rows.length - 1].d, data: rows });
      /* 막대 값 표기를 한 차트 안에서 하나로 둔다. 개수를 그대로 쓰면 1만이 넘는 값만 「1.4만」으로 줄고 나머지는 「6,731」이라 섞인다.
         유입 경로·머문 시간은 전체를 나눈 몫이라 백분율로, 많이 본 쪽은 기간과 상관없이 1만 아래인 하루 평균 조회 수로 쓴다.
         평균의 날수는 집계 중인 오늘을 지난 몫만큼만 센다(n − 1 + doneShare) */
      const share = list => { const t = list.reduce((a, x) => a + x.v, 0); return list.map(x => ({ k: x.k, v: t ? x.v / t : 0 })); };
      draw("an-source", { type: "bar", horizontal: true, title: "유입 경로", subtitle: "방문자 몫", locale: "ko-KR", height: 260,
        x: { key: "k", type: "category" }, y: { format: "percent" }, series: [{ key: "v", label: "방문자 몫" }], data: share(split(v, SOURCES, n, "k")) });
      /* 머문 시간 구간은 여섯이고 이름이 길다(「30초~1분」). 세로 막대는 1200px 카드 폭에서 x축 이름을 하나 걸러 빼므로, 이름이 다 보이는 가로 막대로 그린다 */
      draw("an-dwell", { type: "bar", horizontal: true, title: "머문 시간 분포", subtitle: "방문 몫", locale: "ko-KR", height: 260,
        x: { key: "k", type: "category" }, y: { format: "percent" }, series: [{ key: "v", label: "방문 몫" }], data: share(split(v, DWELL, n + 3, "k")) });
      draw("an-pages", { type: "bar", horizontal: true, title: "많이 본 쪽", subtitle: "하루 평균 조회 수", locale: "ko-KR", height: 260,
        x: { key: "k", type: "category" }, y: { format: "number" }, series: [{ key: "v", label: "하루 평균 조회" }],
        data: split(pg, PAGES, n + 5, "k").map(x => ({ k: x.k, v: Math.round(x.v / (n - 1 + doneShare)) })).sort((a, b) => b.v - a.v) });
    }

    const period = document.getElementById("an-period");
    period.addEventListener("cherrie-segmented:change", e => { show(Number(e.detail.value)); });
    show(Number(Cherrie.segmented.value(period)) || 7);
  }
  if (window.Cherrie && document.readyState !== "loading") start(); else window.addEventListener("DOMContentLoaded", start);
})();
</script>
</body></html>
```

## 관련

- 쓰인 부품: [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md), [SegmentedControl](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SegmentedControl.md), [Stat](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stat.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Chart](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Chart.md)
- 기초 규칙: [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md) · [간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md) · [접근성](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/accessibility.md)
- 다른 템플릿: [템플릿](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/templates.md) · 원칙: [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md) · 패턴: [패턴](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/patterns.md)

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
8. 「화면 순서」의 자리가 모두 있고, 바꿔 끼운 글이 `copy.md` 문구 규칙(동사 단추, 「확인」 단추 금지)을 따르는지 본다.
9. 넓은 폭(1440px)과 390px에서 각각 「반응형」·「좁은 폭」 절에 적힌 대로 배치가 바뀌는지 본다.

브라우저나 웹을 쓸 수 없어 위 번호 가운데 돌리지 못한 것이 있으면, 그 대신 글로 대조한다. 쓴 `cherrie-` 클래스가 모두 이 문서나 관련 짝 문서에 나오는지, `style`과 `<style>`의 색·간격이 모두 `var(--…)`인지, 글자 없는 단추에 `aria-label`이 있는지 본다. 돌리지 못한 확인은 결과 보고에 적는다.
