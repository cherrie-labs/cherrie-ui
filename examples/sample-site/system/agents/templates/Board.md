# Board

Cherrie 템플릿(화면 견본, 분류: 도구, 밀도: `compact`). 상태별 열에 카드를 늘어놓고 카드를 끌어 옮기는 칸반 보드 견본이다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=TemplateBoard>
- 원천: <https://yjun1806.github.io/armatura/components/TemplateBoard/README.md>, <https://yjun1806.github.io/armatura/components/TemplateBoard/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 이 템플릿 스타일로 만들기

1. 아래 「전체 마크업」을 새 HTML 파일로 저장한다. Cherrie 두 줄(`armatura.css`·`armatura.js`)은 공개 주소로 넣어 두었다.
2. 제품이면 두 줄을 「불러올 파일」의 이 템플릿 묶음 주소 두 줄(판 고정)로 바꾼다. 부품을 더 쓰면 그 부품까지 합친 묶음으로 바꾼다.
3. 바깥 틀은 그대로 둔다. 이 견본의 배치 부품은 [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md)이다.
4. 「화면 순서」의 자리마다 글과 데이터를 제품 것으로 바꿔 끼운다. 본문 글, 표·목록 행, `<script>` 안 데이터 배열이 바꿀 자리다.
5. 클래스 이름, `data-*`·`aria-*` 속성 이름과 키워드 값(`data-cherrie="…"`, `aria-expanded` 등), `<style>`의 배치 규칙은 바꾸지 않는다. 사람이 읽는 속성 값(`aria-label`, 오류 문구 `data-error-*`)은 제품 글로 바꾼다. 새 자리가 필요하면 아래 부품의 짝 문서에서 마크업을 옮긴다.
6. 쓰인 부품: [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md), [FilterBar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FilterBar.md), [TextField](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TextField.md), [Tag](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tag.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Badge](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Badge.md), [Text](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Text.md), [Toast](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toast.md). 부품마다 짝 문서의 「하지 말 것」을 지킨다.
7. 「바꿔 쓸 때 지킬 것」과 「하지 말 것」을 지킨다.
8. 「끝나면 확인할 것」을 돈다.

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add TemplateBoard
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 템플릿이 쓰는 CSS 파일 41개(토큰 포함)와 스크립트 25개 · 아이콘 19개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 43.2KB · JS 약 65.8KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/app-shell.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/badge.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/calendar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/card.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/page.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/scroll-area.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/section.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/sidebar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/toast.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/bell.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/calendar-blank.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-right.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/columns.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/funnel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/house.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/list.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/magnifying-glass.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/users.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/03-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/04-date-util.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/app-shell.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/calendar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/drawer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/multi-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/scroll-area.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/sidebar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/toast.min.js"></script>
```

이 묶음에 든 아이콘: `arrow-down`, `arrow-left`, `bell`, `calendar-blank`, `caret-down`, `caret-left`, `caret-right`, `check`, `columns`, `copy`, `funnel`, `house`, `list`, `magnifying-glass`, `plus`, `trash`, `users`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `app-shell.css`, `avatar.css`, `badge.css`, `bottom-sheet.css`, `button.css`, `calendar.css`, `card.css`, `chart.css`, `chat.css`, `code-block.css`, `context-menu.css`, `diagram.css`, `dialog.css`, `drawer.css`, `field.css`, `filter-bar.css`, `icon.css`, `listbox.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `multi-select.css`, `page.css`, `prose.css`, `scroll-area.css`, `section.css`, `segmented.css`, `select.css`, `sidebar.css`, `skeleton.css`, `spinner.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `toast.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `00-core.js`, `01-icons.js`, `02-format.js`, `03-listbox.js`, `04-date-util.js`, `app-shell.js`, `bottom-sheet.js`, `calendar.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `filter-bar.js`, `mermaid-actions.js`, `mermaid.js`, `multi-select.js`, `scroll-area.js`, `select.js`, `sidebar.js`, `toast.js`. 아이콘: `arrow-down`, `arrow-left`, `bell`, `calendar-blank`, `caret-down`, `caret-left`, `caret-right`, `check`, `columns`, `copy`, `funnel`, `house`, `list`, `magnifying-glass`, `plus`, `trash`, `users`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 푸는 문제

- 한 묶음(출시 하나)의 일이 어느 단계에 몇 개 있는지 열로 한 번에 본다. 카드를 다음 열로 옮기는 것이 상태를 바꾸는 일이다.
- 끌기만으로는 키보드·화면 낭독기 사용자가 옮길 수 없다. 카드에 포커스를 두고 Alt+화살표로 같은 일을 하고, 옮긴 결과를 상태 영역으로 알린다.

## 화면 순서

1. **앱 틀(`AppShell --rail`):** 사이드 메뉴(홈 · 보드 · 일정 · 팀원)와 상단 막대(`h1` 「보드」 · 알림 · 내 아바타).
2. **쪽 머리(`Page`):** 묶음 이름(`h2`)과 주 동작 「새 카드」 하나. 설명 한 줄에 옮기는 두 길(끌기 · Alt+화살표)을 적는다.
3. **거르기 줄(`FilterBar`):** 찾기 · 분류 칩(개수는 데이터에서 센다) · 「내 카드」 칩. 좁은 폭에서 분류 칩은 「필터」 시트로 옮겨 간다.
4. **보드(`ScrollArea --horizontal`):** 열 넷(할 일 · 진행 중 · 검토 · 완료). 열 머리는 이름과 지금 보이는 카드 수, 바닥은 「카드 더하기」. 열들은 쪽 폭을 나눠 채우고 한 줄에서 높이를 맞춘다.
5. **카드(`Card --interactive`):** 머리에 제목(`h4`) · 번호와 담당, 머리 오른쪽 끝에 담당 `Avatar`. 바닥 줄은 분류 `Tag`와 마감이다. 마감이 지난 열린 카드만 `Badge --warning`이고, 나머지 마감은 메타 글자다.
6. **끌기 자리:** 끄는 동안 놓을 자리에 끄는 카드 높이만큼 점선 상자가 끼어든다. 빈 열은 처음부터 점선 상자에 「카드를 여기로 끌어 놓습니다」를 담는다.

## 쓰는 부품

`AppShell` · `SidebarNav` · `Page`(쪽 틀 · 쪽 머리) · `Button` · `FilterBar` · `Tag`(분류 · 거르기 칩) · `ScrollArea` · `Card` · `Badge` · `Avatar` · `Toast`. 끌기 자리는 맞는 부품이 없어 토큰(`border-strong` 점선 · `radius-lg` · 놓을 때 `key` 선)으로만 그린다.

## 행동

- 끌기: 카드를 들면 제자리 카드는 흐려지고(불투명도 40%) 놓을 자리에 끌기 자리가 끼어든다. 열 안에서는 카드 가운데를 지나는 순간 자리가 바뀐다. 놓으면 자리를 지우고 목록 순서를 바꿔 다시 그린다. 열 밖에 놓으면 아무것도 바뀌지 않는다.
- 놓을 자리는 순번이 아니라 「이 카드 앞」(끌기 자리 바로 다음에 보이는 카드의 번호)으로 넘긴다. 거르기로 숨은 카드가 있어도 화면에서 놓은 자리에 들어간다. 보이는 순번을 전체 목록 순번으로 쓰면 숨은 카드 수만큼 자리가 어긋난다.
- 키보드: 카드에 포커스를 둔 채 Alt+←·→는 옆 열 맨 위로, Alt+↑·↓는 열 안에서 보이는 카드 한 칸만큼 옮긴다(숨은 카드는 세지 않는다). 옮긴 뒤에도 포커스는 그 카드에 있다. 「APP-49를 「진행 중」 1번째로 옮겼습니다.」를 상태 영역(`role="status"`)으로 알린다. 순번은 거른 뒤 화면에 보이는 카드 가운데 몇 번째인지다.
- 거르기: 찾기 · 분류 칩 · 「내 카드」를 함께 건다. 열 머리 수는 거른 뒤 보이는 카드 수다. 걸러서 빈 열은 「거른 조건에 맞는 카드가 없습니다」, 원래 빈 열은 끌어 놓으라는 안내다.
- 카드 목록 하나(`cards`)에서 열·개수·마감 표시를 모두 그린다. 날짜는 기준 시각(`<html data-cherrie-now>`)으로 마감 지남을 가린다.
- 마감 날짜는 `Cherrie.dateUtil.parseISO`로 읽어 `Cherrie.format.date(날짜, "short")`(`01-05` 꼴)로 쓴다. 손으로 자른 글자(`1-05`)를 쓰지 않는다. 지남 판정도 `dateUtil.today()`와 견준다.

## 바꿔 쓸 때 지킬 것

- 열 이름은 상태 이름 그대로다. 열 머리에 색 배지를 따로 두지 않는다. 마감 지남처럼 봐야 할 카드만 색을 쓴다.
- 담당 아바타는 카드 머리 오른쪽 끝이다. 분류와 마감 글자 길이가 달라도 아바타가 한 세로선에 서고, 바닥 줄이 감겨도 아바타 혼자 다음 줄로 밀리지 않는다. 담당 이름은 메타 글자에 있어 아바타는 낭독에서 뺀다(`aria-hidden`).
- 끌기에는 키보드 길을 함께 둔다. 끌기만 되는 보드는 만들지 않는다.

## 해야 할 것

README에 「해야 할 것」 절이 없다. 공통 규칙은 [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md)와 규칙 요약 <https://yjun1806.github.io/armatura/dist/AGENTS.armatura.md>를 따른다.

## 하지 말 것

- 열을 고정 폭으로 왼쪽에 몰아 두고 오른쪽을 비우지 않는다. 열은 쪽 폭을 나눠 채우고, 모자랄 때만 가로로 스크롤한다.
- 열마다 높이를 따로 두어 「카드 더하기」 단추가 들쭉날쭉하게 하지 않는다.
- 카드 안에 단추를 여럿 넣지 않는다. 카드 전체가 하나의 링크다(`Card` 규칙). 옮기기·지우기 같은 동작은 카드를 연 상세에서 한다.
- 열 이름을 01·02처럼 번호로 꾸미지 않는다.

## 좁은 폭

### 반응형

- 밀도는 `compact`다. 카드 수십 장을 훑고 옮기는 업무 화면이다. 카드에 `cherrie-card--compact`를 따로 달지 않는다.
- 쪽 틀은 `data-width="full"`이다. 열이 넷이라 본문 최대 폭(1200)에서 멈추면 1440px 화면에서 양옆이 빈다.
- 열은 216px(`control-lg` × 4.5)보다 좁아지지 않는다. 열 넷과 사이 셋(`gap-block`)이 900px라 1200px 화면(본문 912px)까지는 한 화면에 다 들어온다. 그보다 좁으면 보드가 가로로 스크롤한다. 390px에서는 한 화면에 열 하나 반이 보여 옆에 열이 더 있다는 것이 보인다.
- 768px 미만: 사이드가 서랍으로 들어간다(`AppShell`). 768~1023px: 아이콘 막대(`--rail`).

## 접근성

| 키 | 동작 |
| --- | --- |
| ← · → | 카드에 포커스를 둔 채 Alt+←·→는 옆 열 맨 위로 |
| ↑ · ↓ | Alt+↑·↓는 열 안에서 보이는 카드 한 칸만큼 옮긴다(숨은 카드는 세지 않는다). 옮긴 뒤에도 포커스는 그 카드에 있다. 「APP-49를 「진행 중」 1번째로 옮겼습니다.」를 상태 영역(`role="status"`)으로 알린다. 순번은 거른 뒤 화면에 보이는 카드 가운데 몇 번째인지다. |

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

### Section

- 제목 옆에 상태 색 배지를 건수 대신 쓰지 않는다.
- 누르지 않는 묶음을 카드로 감싸지 않는다.
- 보조 문장을 두 줄 넘게 쓰지 않는다.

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

### FilterBar

- 주 단추(검정)를 이 줄에 두지 않는다.
- 동작 단추를 거르기 칩 바로 옆에 같은 간격으로 붙이지 않는다.

### TextField

- 자리표시 글자(`placeholder`)로 label을 대신하지 않는다.
- 오류를 빨간 테두리만으로 알리지 않는다.
- 꺼진 칸을 `opacity`로 흐리지 않는다.
- 칸마다 `margin`으로 간격을 주지 않는다.

### Tag

- 태그에 상태 색을 입히지 않는다.
- 일반 태그를 눌러 동작하게 만들지 않는다.
- 긴 문장을 태그에 넣지 않는다.

### Drawer

- 한 화면에서 끝나는 짧은 확인을 서랍에 담지 않는다.
- 4단 이상 쌓지 않는다.
- 머리 높이를 바꾸지 않는다.
- 서랍 위에 `Dialog`를 겹치지 않는다.

### Badge

- 분류를 상태 색으로 칠하지 않는다.
- 배지를 눌러 동작하게 만들지 않는다.
- 색만 다르고 글자가 같은 배지를 나란히 두지 않는다.

### Text

- 연한 `--subtle`로 꼭 읽어야 할 문장을 쓰지 않는다.
- 새 글자 크기를 만들지 않는다.
- 화면마다 `toLocaleString`으로 날짜를 따로 짜지 않는다.

### Toast

- 읽어야만 하는 안내나 경고를 Toast에 넣지 않는다.
- 같은 결과를 토스트 여러 개로 반복하지 않는다.
- 토스트 안에 입력 칸이나 긴 글을 넣지 않는다.

## 전체 마크업

`components/TemplateBoard/preview.html` 그대로다. 미리보기용 `standalone.js` 한 줄만 Cherrie 두 줄로 바꾸고, 상대 주소를 공개 주소로 바꿨다. 그려진 모양: <https://yjun1806.github.io/armatura/components/TemplateBoard/preview.html>

```html
<!doctype html>
<html lang="ko" data-density="compact" data-cherrie-now="2026-12-04T14:00:00+09:00"><head>
<meta charset="utf-8"><title>TemplateBoard — preview</title><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="https://yjun1806.github.io/armatura/dist/armatura.css">
<script src="https://yjun1806.github.io/armatura/dist/armatura.js"></script>
<style>
  /* 배치만 둔다. 앱 틀이 창 높이를 채운다 */
  body { margin: 0; height: 100dvh; background: var(--cherrie-bg); }
  /* 보드: 상태별 열 넷을 가로로 놓고 쪽 폭을 나눠 채운다. 열이 216px 밑으로 줄면 ScrollArea 가 가로로 스크롤한다.
     열은 한 줄에서 높이를 맞춰(stretch) 「카드 더하기」가 한 수평선에 놓인다 */
  .app-board { display: grid; grid-template-columns: repeat(4, minmax(calc(var(--cherrie-control-lg) * 4.5), 1fr)); gap: var(--cherrie-gap-block); min-width: min-content; }
  .app-board__col { display: flex; flex-direction: column; gap: var(--cherrie-space-8); padding: var(--cherrie-space-8); border-radius: var(--cherrie-radius-lg); background: var(--cherrie-surface-sunken); }
  /* 열 머리와 바닥 단추의 글자는 카드 안 글자와 같은 선(열 안쪽 8 + 카드 안쪽 pad-box-inline)에서 시작한다 */
  .app-board__head { display: flex; align-items: center; justify-content: space-between; gap: var(--cherrie-space-8); padding: var(--cherrie-space-4) var(--cherrie-pad-box-inline); }
  .app-board__cards { display: grid; align-content: start; gap: var(--cherrie-space-8); flex: 1; margin: 0; padding: 0; list-style: none; }
  /* 빈 열은 끌기 자리가 열 높이를 다 채워 어디에 놓아도 된다는 것이 보인다 */
  .app-board__cards:has(> [data-empty]) { align-content: stretch; }
  .app-board__card > .cherrie-card { display: grid; gap: var(--cherrie-space-8); }
  .app-board__card[data-dragging] { opacity: .4; }
  .app-board__foot { display: flex; flex-wrap: wrap; align-items: center; gap: var(--cherrie-space-8); }
  /* 끌기 자리: 카드를 놓을 자리. 부품이 없어 토큰으로만 그린다 — 끄는 카드 높이만큼 점선 상자, 빈 열에서는 안내 글을 담는다 */
  .app-board__slot { display: grid; place-items: center; min-height: var(--_h, calc(var(--cherrie-control-lg) * 2)); padding: var(--cherrie-space-8); border: 1px dashed var(--cherrie-border-strong); border-radius: var(--cherrie-radius-lg); text-align: center; }
  .app-board__slot[data-over] { border-color: var(--cherrie-key); background: var(--cherrie-surface); }
  .app-board__col > .cherrie-btn { align-self: start; margin-inline: var(--cherrie-pad-box-inline); }
</style></head>
<body class="cherrie-root">
<div class="cherrie-app-shell cherrie-app-shell--rail" data-cherrie="app-shell">
  <a class="cherrie-app-shell__skip" href="#bd-main">본문으로 건너뛰기</a>
  <div class="cherrie-app-shell__grid">
    <div class="cherrie-app-shell__side">
      <nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="주 메뉴">
        <p class="cherrie-sidebar__brand">팀 작업</p>
        <div class="cherrie-sidebar__group">
          <ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="house"></i><span class="cherrie-sidebar__label">홈</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="columns" data-weight="fill"></i><span class="cherrie-sidebar__label">보드</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="calendar-blank"></i><span class="cherrie-sidebar__label">일정</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="users"></i><span class="cherrie-sidebar__label">팀원</span></a></li>
          </ul>
        </div>
      </nav>
    </div>
    <header class="cherrie-app-shell__top">
      <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-app-shell__menu" data-cherrie-open="bd-nav" aria-label="메뉴 열기" aria-haspopup="dialog"><i class="cherrie-icon" data-icon="list"></i></button>
      <h1 class="cherrie-app-shell__title">보드</h1>
      <div class="cherrie-app-shell__spacer"></div>
      <div class="cherrie-app-shell__actions">
        <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="알림"><i class="cherrie-icon" data-icon="bell"></i></button>
        <span class="cherrie-avatar cherrie-avatar--sm" role="img" aria-label="김하늘">김</span>
      </div>
    </header>
    <main class="cherrie-app-shell__main" id="bd-main" tabindex="-1">
      <div class="cherrie-page" data-width="full">
        <header class="cherrie-page-header">
          <div class="cherrie-page-header__row">
            <h2 class="cherrie-page-header__title">앱 3.2 출시</h2>
            <div class="cherrie-page-header__actions">
              <button type="button" class="cherrie-btn cherrie-btn--primary" id="bd-new"><i class="cherrie-icon" data-icon="plus"></i>새 카드</button>
            </div>
          </div>
          <p class="cherrie-page-header__desc">카드를 끌어 다른 열에 놓습니다. 키보드로는 카드에 포커스를 두고 Alt+화살표로 옮깁니다.</p>
        </header>

        <div class="cherrie-filter-bar" data-cherrie="filter-bar" role="group" aria-label="카드 찾기와 거르기">
          <div class="cherrie-input-wrap cherrie-filter-bar__search"><i class="cherrie-icon" data-icon="magnifying-glass"></i><input class="cherrie-input cherrie-input--sm" type="search" id="bd-q" placeholder="번호·제목으로 찾기" aria-label="카드 찾기"></div>
          <div class="cherrie-tag-group cherrie-filter-bar__group" role="group" aria-label="분류" data-narrow="sheet" id="bd-labels"></div>
          <div class="cherrie-filter-bar__group">
            <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false" id="bd-mine">내 카드</button>
          </div>
        </div>

        <div class="cherrie-scroll-area cherrie-scroll-area--horizontal" data-cherrie="scroll-area" tabindex="0" aria-label="상태별 카드 보드" style="--_max: none">
          <div class="app-board" id="bd-board"></div>
        </div>
        <p class="cherrie-sr-only" role="status" aria-live="polite" id="bd-live"></p>
      </div>
    </main>
  </div>

  <dialog class="cherrie-overlay cherrie-overlay--drawer cherrie-app-shell__drawer" id="bd-nav" data-cherrie="drawer" aria-label="주 메뉴">
    <section class="cherrie-drawer cherrie-drawer--left">
      <div class="cherrie-drawer__head"><h2 class="cherrie-drawer__title">팀 작업</h2><button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button></div>
      <div class="cherrie-drawer__body">
        <nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="주 메뉴">
          <div class="cherrie-sidebar__group"><ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="house"></i><span class="cherrie-sidebar__label">홈</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="columns" data-weight="fill"></i><span class="cherrie-sidebar__label">보드</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="calendar-blank"></i><span class="cherrie-sidebar__label">일정</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="users"></i><span class="cherrie-sidebar__label">팀원</span></a></li>
          </ul></div>
        </nav>
      </div>
    </section>
  </dialog>
</div>

<script>
(() => {
  // 카드와 열. 화면의 개수·마감 표시는 모두 이 목록에서 센다. 사람 이름은 지어낸 예시다
  const ME = "김하늘";
  const COLS = [{ id: "todo", name: "할 일" }, { id: "doing", name: "진행 중" }, { id: "review", name: "검토" }, { id: "done", name: "완료" }];
  let cards = [
    { key: "APP-52", title: "알림 설정에 방해 금지 시간 더하기", who: "이서준", label: "개발", due: "2026-12-11", col: "todo" },
    { key: "APP-49", title: "결제 실패 안내 문구 다시 쓰기", who: "김하늘", label: "디자인", due: "2026-12-08", col: "todo" },
    { key: "APP-47", title: "홈 화면 위젯 크기별 시안", who: "박지우", label: "디자인", col: "todo" },
    { key: "APP-45", title: "로그인 유지 기간 정하기", who: "최민재", label: "기획", due: "2026-12-03", col: "todo" },
    { key: "APP-44", title: "주문 목록을 쪽 넘김으로 바꾸기", who: "정다은", label: "개발", due: "2026-12-09", col: "doing" },
    { key: "APP-40", title: "어두운 테마 대비 점검", who: "김하늘", label: "디자인", due: "2026-12-05", col: "doing" },
    { key: "APP-38", title: "푸시 권한 묻는 시점 옮기기", who: "이서준", label: "개발", col: "doing" },
    { key: "APP-36", title: "앱 아이콘 새 판 적용", who: "박지우", label: "디자인", col: "done" },
    { key: "APP-33", title: "탈퇴 사유 고르기 단계 더하기", who: "최민재", label: "개발", col: "done" },
    { key: "APP-31", title: "3.1 출시 회고 정리", who: "정다은", label: "기획", col: "done" },
  ];
  const LABELS = ["디자인", "개발", "기획"];
  const filter = { q: "", labels: new Set(), mine: false };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const U = () => Cherrie.dateUtil;

  // 마감: 날짜 글자(YYYY-MM-DD)를 그 지역 자정으로 읽고(dateUtil.parseISO) 시스템 짧은 꼴(MM-DD)로 쓴다.
  // 지남 판정도 기준 시각의 오늘(dateUtil.today)과 견준다
  function due(c) {
    if (!c.due) return "";
    const d = U().parseISO(c.due);
    const late = c.col !== "done" && d < U().today();
    const md = Cherrie.format.date(d, "short");
    return late ? `<span class="cherrie-badge cherrie-badge--warning"><span class="cherrie-badge__dot"></span>${md} 마감 지남</span>` : `<span class="cherrie-card__meta">${md} 마감</span>`;
  }
  function card(c) {
    return `<li class="app-board__card" draggable="true" data-key="${c.key}"><a class="cherrie-card cherrie-card--interactive" href="#"><div class="cherrie-card__head"><div><h4 class="cherrie-card__title">${esc(c.title)}</h4><div class="cherrie-card__meta cherrie-text--meta"><span>${c.key}</span><span>담당 ${esc(c.who)}</span></div></div><span class="cherrie-avatar cherrie-avatar--sm" aria-hidden="true">${esc(c.who[0])}</span></div><div class="app-board__foot"><span class="cherrie-tag">${esc(c.label)}</span>${due(c)}</div></a></li>`;
  }
  function shown(c) {
    const q = filter.q.trim();
    return (!q || c.key.toLowerCase().includes(q.toLowerCase()) || c.title.includes(q)) && (!filter.labels.size || filter.labels.has(c.label)) && (!filter.mine || c.who === ME);
  }
  function draw(focusKey) {
    const board = document.getElementById("bd-board");
    board.innerHTML = COLS.map(col => {
      const list = cards.filter(c => c.col === col.id && shown(c));
      const body = list.length ? list.map(card).join("") : `<li class="app-board__slot" data-empty><span class="cherrie-text cherrie-text--sm cherrie-text--muted">${cards.some(c => c.col === col.id) ? "거른 조건에 맞는 카드가 없습니다" : "카드를 여기로 끌어 놓습니다"}</span></li>`;
      return `<section class="app-board__col" data-col="${col.id}" aria-labelledby="bd-c-${col.id}"><div class="app-board__head"><h3 class="cherrie-section__title" id="bd-c-${col.id}">${col.name}</h3><span class="cherrie-section__count">${list.length}</span></div><ul class="app-board__cards" aria-labelledby="bd-c-${col.id}">${body}</ul><button type="button" class="cherrie-btn cherrie-btn--text" data-add="${col.id}"><i class="cherrie-icon" data-icon="plus"></i>카드 더하기</button></section>`;
    }).join("");
    if (focusKey) { const a = board.querySelector(`[data-key="${focusKey}"] > a`); if (a) a.focus(); }
  }
  function labels() {
    document.getElementById("bd-labels").innerHTML = LABELS.map(l => `<button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="${filter.labels.has(l)}" data-label="${l}">${l} <span class="cherrie-tag__n">${cards.filter(c => c.label === l).length}</span></button>`).join("");
  }
  // 옮기기: 카드를 목록에서 빼고 before 카드 바로 앞에 넣는다. before 가 없으면 열(col)의 맨 끝이다. 열 안 순서는 목록 순서다.
  // 자리를 순번이 아니라 「이 카드 앞」으로 받는다. 거르기로 숨은 카드가 있어도 화면에 보이는 자리에 들어간다
  function move(key, col, before) {
    const c = cards.find(x => x.key === key);
    const rest = cards.filter(x => x !== c);
    const moved = { ...c, col };
    const inCol = rest.filter(x => x.col === col);
    const anchor = before ? rest.find(x => x.key === before && x.col === col) : null;
    const at = anchor ? rest.indexOf(anchor) : inCol.length ? rest.indexOf(inCol[inCol.length - 1]) + 1 : rest.length;
    cards = [...rest.slice(0, at), moved, ...rest.slice(at)];
    // 알림 순번은 화면에 보이는(거르기를 통과한) 카드 가운데 몇 번째인지로 센다
    const n = cards.filter(x => x.col === col && shown(x)).findIndex(x => x.key === key) + 1;
    const name = COLS.find(x => x.id === col).name;
    document.getElementById("bd-live").textContent = `${key}를 「${name}」 ${n}번째로 옮겼습니다.`;
  }

  function start() {
    labels(); draw();
    const board = document.getElementById("bd-board");
    document.getElementById("bd-q").addEventListener("input", e => { filter.q = e.target.value; draw(); });
    document.getElementById("bd-labels").addEventListener("click", e => {
      const b = e.target.closest("[data-label]"); if (!b) return;
      const l = b.dataset.label;
      filter.labels = filter.labels.has(l) ? new Set([...filter.labels].filter(x => x !== l)) : new Set([...filter.labels, l]);
      b.setAttribute("aria-pressed", String(filter.labels.has(l))); draw();
    });
    document.getElementById("bd-mine").addEventListener("click", e => { filter.mine = !filter.mine; e.currentTarget.setAttribute("aria-pressed", String(filter.mine)); draw(); });
    board.addEventListener("click", e => {
      if (e.target.closest(".app-board__card > a")) { e.preventDefault(); return; }
      if (e.target.closest("[data-add]")) Cherrie.toast.show({ tone: "info", title: "카드 만들기 화면은 이 견본에 없습니다" });
    });
    document.getElementById("bd-new").addEventListener("click", () => { Cherrie.toast.show({ tone: "info", title: "카드 만들기 화면은 이 견본에 없습니다" }); });

    // 키보드: Alt+←→ 는 옆 열 맨 위로, Alt+↑↓ 는 보이는 카드 사이에서 한 칸. 옮긴 뒤 포커스는 그 카드에 남는다.
    // 위아래 한 칸은 거르기로 숨은 카드를 세지 않는다 — 화면에서 바로 위(아래) 카드와 자리를 바꾼다
    board.addEventListener("keydown", e => {
      const li = e.target.closest(".app-board__card");
      if (!li || !e.altKey || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
      e.preventDefault();
      const c = cards.find(x => x.key === li.dataset.key);
      const ci = COLS.findIndex(x => x.id === c.col);
      const seen = cards.filter(x => x.col === c.col && shown(x));
      const i = seen.indexOf(c);
      const top = id => (cards.find(x => x.col === id) || {}).key || null;
      // 아래로: 보이는 다음 카드 바로 뒤. 곧 전체 목록에서 그 카드 다음 카드 앞(없으면 열 끝)
      const afterNext = () => { const all = cards.filter(x => x.col === c.col && x !== c); const j = all.indexOf(seen[i + 1]); return all[j + 1] ? all[j + 1].key : null; };
      if (e.key === "ArrowLeft" && ci > 0) move(c.key, COLS[ci - 1].id, top(COLS[ci - 1].id));
      else if (e.key === "ArrowRight" && ci < COLS.length - 1) move(c.key, COLS[ci + 1].id, top(COLS[ci + 1].id));
      else if (e.key === "ArrowUp" && i > 0) move(c.key, c.col, seen[i - 1].key);
      else if (e.key === "ArrowDown" && i < seen.length - 1) move(c.key, c.col, afterNext());
      else return;
      draw(c.key);
    });

    // 끌어 놓기: 끄는 동안 놓을 자리에 끌기 자리(점선 상자)를 끼운다. 놓으면 자리를 지우고 목록 순서를 바꿔 다시 그린다
    let dragKey = null, slot = null;
    const clear = () => { if (slot) slot.remove(); slot = null; board.querySelectorAll("[data-over]").forEach(el => el.removeAttribute("data-over")); };
    board.addEventListener("dragstart", e => {
      const li = e.target.closest(".app-board__card"); if (!li) return;
      dragKey = li.dataset.key; e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", dragKey);
      slot = document.createElement("li"); slot.className = "app-board__slot"; slot.setAttribute("aria-hidden", "true"); slot.dataset.over = "";
      slot.style.setProperty("--_h", `${li.offsetHeight}px`);
      requestAnimationFrame(() => li.setAttribute("data-dragging", ""));
    });
    board.addEventListener("dragover", e => {
      const list = e.target.closest(".app-board__col")?.querySelector(".app-board__cards");
      if (!dragKey || !list) return;
      e.preventDefault();
      const empty = list.querySelector("[data-empty]");
      if (empty) { board.querySelectorAll("[data-over]").forEach(el => { if (el !== slot) el.removeAttribute("data-over"); }); empty.dataset.over = ""; if (slot && slot.isConnected) slot.remove(); return; }
      const after = [...list.querySelectorAll(".app-board__card:not([data-dragging])")].find(li => { const r = li.getBoundingClientRect(); return e.clientY < r.top + r.height / 2; });
      board.querySelectorAll("[data-empty][data-over]").forEach(el => el.removeAttribute("data-over"));
      if (after) list.insertBefore(slot, after); else list.appendChild(slot);
    });
    board.addEventListener("drop", e => {
      const list = e.target.closest(".app-board__col")?.querySelector(".app-board__cards");
      if (!dragKey || !list) return;
      e.preventDefault();
      const col = list.closest(".app-board__col").dataset.col;
      // 놓을 자리: 끌기 자리 바로 다음에 보이는 카드(끄는 카드는 빼고)의 key. 없으면 열 끝이다.
      // 빈 열(거른 결과가 없는 열 포함)에 놓으면 열 끝에 넣는다
      let before = null;
      if (slot && slot.parentElement === list) {
        let n = slot.nextElementSibling;
        while (n && !(n.matches(".app-board__card") && !n.hasAttribute("data-dragging"))) n = n.nextElementSibling;
        before = n ? n.dataset.key : null;
      }
      const key = dragKey;
      dragKey = null; clear(); move(key, col, before); draw(key);
    });
    board.addEventListener("dragend", () => { dragKey = null; clear(); board.querySelectorAll("[data-dragging]").forEach(el => el.removeAttribute("data-dragging")); });
  }
  if (window.Cherrie && document.readyState !== "loading") start(); else window.addEventListener("DOMContentLoaded", start);
})();
</script>
</body></html>
```

## 관련

- 쓰인 부품: [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md), [FilterBar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FilterBar.md), [TextField](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TextField.md), [Tag](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tag.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Badge](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Badge.md), [Text](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Text.md), [Toast](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toast.md)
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
