# Table

Cherrie 템플릿(화면 견본, 분류: 표, 밀도: `compact`). 행이 수십~수백 개인 데이터를 쪽 전체 폭의 표 하나로 찾고, 거르고, 골라서 한꺼번에 처리하는 화면 견본이다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=TemplateTable>
- 원천: <https://yjun1806.github.io/armatura/components/TemplateTable/README.md>, <https://yjun1806.github.io/armatura/components/TemplateTable/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 이 템플릿 스타일로 만들기

1. 아래 「전체 마크업」을 새 HTML 파일로 저장한다. Cherrie 두 줄(`armatura.css`·`armatura.js`)은 공개 주소로 넣어 두었다.
2. 제품이면 두 줄을 「불러올 파일」의 이 템플릿 묶음 주소 두 줄(판 고정)로 바꾼다. 부품을 더 쓰면 그 부품까지 합친 묶음으로 바꾼다.
3. 바깥 틀은 그대로 둔다. 이 견본의 배치 부품은 [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md)이다.
4. 「화면 순서」의 자리마다 글과 데이터를 제품 것으로 바꿔 끼운다. 본문 글, 표·목록 행, `<script>` 안 데이터 배열이 바꿀 자리다.
5. 클래스 이름, `data-*`·`aria-*` 속성 이름과 키워드 값(`data-cherrie="…"`, `aria-expanded` 등), `<style>`의 배치 규칙은 바꾸지 않는다. 사람이 읽는 속성 값(`aria-label`, 오류 문구 `data-error-*`)은 제품 글로 바꾼다. 새 자리가 필요하면 아래 부품의 짝 문서에서 마크업을 옮긴다.
6. 쓰인 부품: [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md), [DataTable](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/DataTable.md), [FilterBar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FilterBar.md), [TextField](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TextField.md), [Tag](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tag.md), [Select](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Select.md), [Menu](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Menu.md), [Checkbox](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Checkbox.md), [Pagination](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Pagination.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Toast](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toast.md), [Badge](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Badge.md). 부품마다 짝 문서의 「하지 말 것」을 지킨다.
7. 「바꿔 쓸 때 지킬 것」과 「하지 말 것」을 지킨다.
8. 「끝나면 확인할 것」을 돈다.

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add TemplateTable
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 템플릿이 쓰는 CSS 파일 40개(토큰 포함)와 스크립트 32개 · 아이콘 20개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 42.9KB · JS 약 106.2KB다(전체 압축판은 CSS 42.4KB · JS 167.7KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/app-shell.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/badge.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/check.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/copy-button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/datatable.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/empty.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/example.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/page.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/pagination.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/sidebar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/toast.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/bell.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-right.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/columns.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/cube.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/download-simple.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/gear.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/house.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/list.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/magnifying-glass.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/tray.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/truck.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/users.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/datatable-draw.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/example.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-runtime.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-stack.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-app-shell.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-channel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chat-panel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-float.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-composer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-menu.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-copy-button.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-datatable.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-segmented.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-sidebar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-tabs.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-toast.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-start.min.js"></script>
```

이 묶음에 든 아이콘: `bell`, `caret-down`, `caret-left`, `caret-right`, `check`, `columns`, `copy`, `cube`, `download-simple`, `gear`, `house`, `list`, `magnifying-glass`, `plus`, `trash`, `tray`, `truck`, `users`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `app-shell.css`, `avatar.css`, `badge.css`, `bottom-sheet.css`, `button.css`, `chart.css`, `chat.css`, `check.css`, `code-block.css`, `context-menu.css`, `copy-button.css`, `datatable.css`, `diagram.css`, `dialog.css`, `drawer.css`, `empty.css`, `example.css`, `field.css`, `filter-bar.css`, `icon.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `page.css`, `pagination.css`, `prose.css`, `segmented.css`, `select.css`, `sidebar.css`, `skeleton.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `toast.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `00-core.js`, `01-icons.js`, `02-format.js`, `chart.js`, `chat.js`, `code-block.js`, `datatable-draw.js`, `diagram-render.js`, `example.js`, `h-app-shell.js`, `h-bottom-sheet.js`, `h-channel.js`, `h-chart.js`, `h-chat-panel.js`, `h-chat.js`, `h-composer.js`, `h-copy-button.js`, `h-datatable.js`, `h-dialog.js`, `h-filter-bar.js`, `h-float.js`, `h-listbox.js`, `h-menu.js`, `h-runtime.js`, `h-segmented.js`, `h-select.js`, `h-sidebar.js`, `h-stack.js`, `h-start.js`, `h-tabs.js`, `h-toast.js`, `mermaid.js`. 아이콘: `bell`, `caret-down`, `caret-left`, `caret-right`, `check`, `columns`, `copy`, `cube`, `download-simple`, `gear`, `house`, `list`, `magnifying-glass`, `plus`, `trash`, `tray`, `truck`, `users`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 푸는 문제

- 열이 일곱 개 넘는 업무 표를 본문 폭(1200)보다 넓게, 1680까지 펼친다(`Page` 「폭」). 더 넓은 화면에서는 표가 가운데에 서고 좌우 여백이 같다. 끝까지 펼치면 2560에서 상품 열 하나에 1,500px이 빈다.
- 찾기·거르기·열 고르기·행 높이를 표 바로 위 한 줄에 모으고, 행을 고르면 그 줄이 일괄 동작 줄로 바뀐다. 거르는 도구와 처리하는 동작이 같은 자리에서 섞이지 않는다.
- 상세를 열지 않는 표다. 행 하나를 자세히 보는 화면은 `TemplateListDetail`에서 시작한다.

## 화면 순서 (위에서 아래로)

1. **앱 틀 상단 막대:** 화면 이름(`h1`)과 알림·사람.
2. **쪽 머리:** 쪽 제목, 한두 문장 설명, 오른쪽에 쪽 전체 동작(내보내기 · 주 동작 「상품 추가」). 주 단추는 여기에만 둔다.
3. **도구 줄(`FilterBar`):** 찾기 칸 · 「상태」 칩(건수 포함) · 「창고」 선택 · 오른쪽 끝에 열 메뉴와 행 높이 탭. 두 거르기 묶음은 모두 보이는 이름표(`cherrie-filter-bar__label`)를 앞에 단다. 행을 고르면 이 줄 자리에 일괄 동작 줄(「N개 고름」 · 입고 요청 · 엑셀로 받기 · 판매 멈춤 · 고르기 해제)이 들어온다.
4. **표:** 선택 칸 · 상품(이름 + 코드 보조 줄, 남는 폭을 갖는 열) · 분류 · 창고 · 상태 · 재고 · 안전 재고 · 단가 · 최근 입고. 처음 정렬은 재고 오름차순이라 품절·부족이 위에 온다.
5. **바닥 줄:** 건수 요약 · 쪽당 개수 · 쪽 넘김. 표는 세로 스크롤 상자(`cherrie-table-wrap--scroll`) 없이 쪽 스크롤에 맡긴다. 한 쪽은 20행이고, 표 안 스크롤과 본문 스크롤이 겹치지 않는다.

## 쓰는 부품

`AppShell`(`--rail`) · `SidebarNav` · `Page`(`data-width="full"`·쪽 머리) · `DataTable`(검색·칩 거르기·정렬·선택·일괄 동작·열 보이기·행 높이·쪽 넘김) · `FilterBar` · `Select` · `Menu`(열 고르기) · `Tabs`(분할 단추, 행 높이) · `Checkbox` · `Badge` · `Tag` · `Pagination` · `Toast` · `Drawer`(좁은 폭 메뉴).

## 행동

- 상태 칩은 `data-dt-filter`라 표가 직접 거른다. 칩 안 건수(`cherrie-tag__n`)는 화면 코드가 데이터에서 센다.
- 창고 선택은 표 밖의 거르기다. 바뀌면 그 창고의 행만 `Cherrie.datatable.setRows`로 다시 넣고 칩 건수도 다시 센다.
- 열 메뉴(`data-dt-columns`)의 항목을 끄면 그 열이 머리와 칸에서 함께 숨는다. 상품·상태·재고는 끌 수 없게 메뉴에 넣지 않는다.
- 일괄 동작은 `cherrie-datatable:bulk`의 `{ action, keys }`로 받는다. 이 견본은 토스트로 결과를 알리고 고른 것을 비운다.
- 쪽 머리의 「내보내기」는 지금 거른 행(창고 · 상태 칩 · 찾기)을 내보낸다. 토스트의 건수는 표와 같은 기준으로 센다. 거르지 않았으면 「전체 N행」, 걸렀으면 「거른 N행」이다.
- 640px 미만 「고르기」 단추가 `data-narrow-select`로 선택 칸을 꺼낸다. 「고르기 해제」는 고른 것을 비우고 고르기도 끈다.

## 바꿔 쓸 때 지킬 것

- 행의 `data-key`는 바뀌지 않는 값(상품 코드 + 창고)이다. 순서나 인덱스를 키로 쓰지 않는다.
- 남는 폭을 갖는 열(`cherrie-table__primary`)은 하나다. 숫자 열은 `cherrie-table__num`이고 `data-value`에 숫자를 준다.
- 상태 낱말과 배지 색의 대응표는 한 곳에 둔다(충분 `success` · 부족 `warning` · 품절 `danger`).
- 숫자·금액·날짜는 `Cherrie.format`으로 만든다. 손으로 적지 않는다.
- 행이 수천 개를 넘으면 `data-mode="server"`로 바꾸고 정렬·검색·쪽을 서버가 맡는다(`DataTable`).
- 표 높이를 인라인 `--_max`로 정하지 않는다(`Table` 「하지 말 것」). 표 안 세로 스크롤이 꼭 필요하면 정해진 `cherrie-table-wrap--scroll`(480px)을 그대로 쓴다.

## 해야 할 것

README에 「해야 할 것」 절이 없다. 공통 규칙은 [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md)와 규칙 요약 <https://yjun1806.github.io/armatura/dist/AGENTS.armatura.md>를 따른다.

## 하지 말 것

- 주 단추(검정)를 도구 줄에 두지 않는다. 쪽 머리에 둔다.
- 일괄 동작 막대를 표 아래나 화면 바닥에 따로 띄우지 않는다. 도구 줄 자리에서 바뀐다.
- 열이 일곱 개 안쪽인 표에 `data-width="full"`을 달지 않는다. 열 사이만 벌어진다.
- 거르기 칩과 동작 단추를 같은 간격으로 붙이지 않는다. 동작은 오른쪽 끝 묶음이다.

## 좁은 폭

- 사이트 밀도는 `compact`다(`<html data-density="compact">`). 표 행 33px, 도구 줄 컨트롤 32px다. 표에 `cherrie-table--compact`를 따로 달지 않는다.
- 768~1023px: 사이드바가 아이콘 막대(64px)가 된다. 768px 미만: 사이드바가 서랍으로 들어간다.
- 표 감싸개가 640px 이상인데 표가 한 줄에 다 들지 않으면(720px 화면. 700px 화면은 감싸개가 634px라 아래처럼 쌓인다) 덜 중요한 열부터 숨긴다: 안전 재고 → 단가 → 분류. 열 메뉴와 같은 길(메뉴 항목의 `aria-checked` + `cherrie-menu:select`)로 숨기므로 열 메뉴에 꺼져 보이고, 사람이 다시 켤 수 있다. 감싸개가 숨길 때의 표 폭만큼 넓어지면 거꾸로 되살린다. 사람이 열 메뉴로 고른 열은 그 뒤로 건드리지 않는다. 핵심 열(상품·상태·재고)을 가로 스크롤 뒤에 숨기지 않는다.
- 도구 줄이 한 줄에 다 들지 않는 폭(막대 640~859px)에서는 찾기 칸이 첫 줄을 다 쓰고, 거르기 묶음과 동작 묶음이 둘째 줄 양 끝에 선다. 동작 묶음만 둘째 줄 오른쪽에 내려가 왼쪽이 비지 않게 한다.
- 표 감싸개가 640px 미만이면 행을 목록 모양으로 쌓는다. 1행은 상품 이름과 상태·재고(`data-narrow="end"`), 2행은 분류·창고·최근 입고(`meta`)다. 안전 재고·단가는 숨는다(`hide`).
- 640px 미만에서는 열 메뉴와 행 높이 탭을 숨긴다. 쌓인 표에는 열 머리와 행 높이가 없다. 찾기 칸 자리표시는 「상품 찾기」로 줄인다.
- 「고르기」로 선택 칸이 나오면 행의 1행 제목과 2행(분류 · 창고 · 날짜)이 선택 칸 뒤 같은 선에서 시작한다(`DataTable`).

## 접근성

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

### Tabs

- 서로 다른 층위의 화면을 탭으로 묶지 않는다.
- 탭 안에 탭을 두지 않는다.
- 선택 표시를 클래스로 따로 만들지 않는다.
- 꺼진 탭을 `opacity`로 흐리지 않는다.

### Table

- 상태를 점이나 색 하나로만 말하지 않는다.
- 화면 배치를 잡으려고 표를 쓰지 않는다.
- 행 전체를 누르게 하면서 안에 단추를 겹쳐 두지 않는다.
- 행 높이 변형이나 `--_max`를 인라인 값으로 새로 만들지 않는다.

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

### DataTable

- 일괄 막대를 따로 띄우지 않는다.
- 가상 스크롤과 열 너비 끌기는 이 시스템에 없다.
- 행이 수천 개를 넘는데 클라이언트 모드로 쓰지 않는다.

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

### Select

- label 없이 쓰지 않는다.
- 동작을 일으키는 용도로 쓰지 않는다.
- 트리거(`cherrie-select__trigger`)를 마크업에 직접 쓰지 않는다.
- 꺼진 칸을 `opacity`로 흐리지 않는다.

### Menu

- 항목 글자를 「확인」처럼 모호하게 쓰지 않는다.
- 메뉴 안에 메뉴를 겹치지 않는다.
- 항목을 흐리게 만들어 꺼짐을 나타내지 않는다.

### Checkbox

- label 없이 상자만 두지 않는다.
- 하나만 고르는 목록에 쓰지 않는다.
- 꺼짐을 `opacity`로 흐리지 않는다.
- 상자 크기(18px)를 늘려 맞추지 않는다.

### Pagination

- 끝 쪽에서 「다음」을 흐리게(`opacity`) 만들지 않고 `disabled`로 둔다.
- 쪽 번호를 열 개 넘게 펼치지 않는다.
- 현재 쪽을 색만으로 알리지 않는다.

### Drawer

- 한 화면에서 끝나는 짧은 확인을 서랍에 담지 않는다.
- 4단 이상 쌓지 않는다.
- 머리 높이를 바꾸지 않는다.
- 서랍 위에 `Dialog`를 겹치지 않는다.

### Toast

- 읽어야만 하는 안내나 경고를 Toast에 넣지 않는다.
- 같은 결과를 토스트 여러 개로 반복하지 않는다.
- 토스트 안에 입력 칸이나 긴 글을 넣지 않는다.

### Badge

- 분류를 상태 색으로 칠하지 않는다.
- 배지를 눌러 동작하게 만들지 않는다.
- 색만 다르고 글자가 같은 배지를 나란히 두지 않는다.

## 전체 마크업

`components/TemplateTable/preview.html` 그대로다. 미리보기용 `standalone.js` 한 줄만 Cherrie 두 줄로 바꾸고, 상대 주소를 공개 주소로 바꿨다. 그려진 모양: <https://yjun1806.github.io/armatura/components/TemplateTable/preview.html>

```html
<!doctype html>
<html lang="ko" data-density="compact" data-cherrie-now="2026-12-07T10:00:00+09:00">
<head>
<meta charset="utf-8"><title>TemplateTable — preview</title><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="https://yjun1806.github.io/armatura/dist/armatura.css">
<script src="https://yjun1806.github.io/armatura/dist/armatura.js"></script>
<style>
  body { margin: 0; padding: var(--cherrie-space-16); background: var(--cherrie-bg); }
  .pv-device { height: calc(100vh - 2 * var(--cherrie-space-16)); min-height: 560px; border: 1px solid var(--cherrie-border-strong); border-radius: var(--cherrie-radius-lg); overflow: hidden; }
  /* 거르기 막대가 도구 줄 한 줄을 다 쓴다(동작 묶음이 오른쪽 끝에 붙게) */
  .pv-bar { flex: 1 1 100%; min-width: 0; }
  /* 막대가 한 줄에 다 들지 않는 폭(640~859px)에서는 검색 칸이 첫 줄을 다 쓰고, 거르기 묶음과 동작 묶음이 둘째 줄 양 끝에 선다.
     그냥 두면 동작 묶음만 둘째 줄 오른쪽에 내려가 왼쪽이 빈다 */
  @container cherrie-filter-bar (min-width: 640px) and (max-width: 859.98px) {
    .pv-bar > .cherrie-filter-bar__search { flex: 1 1 100%; }
  }
  /* 「고르기」는 선택 칸을 숨기는 쌓인 표(640px 미만)에서만 쓴다. 쌓인 표에는 열 머리와 행 높이가 없어 열 메뉴·행 높이 탭을 숨긴다 */
  .pv-pick { display: none; }
  @media (max-width: 639.98px) {
    .pv-pick { display: inline-flex; }
    .pv-rows, .pv-cols { display: none; }
  }
</style></head>
<body class="cherrie-root">
<div class="pv-device">
<div class="cherrie-app-shell cherrie-app-shell--rail" data-cherrie="app-shell">
  <a class="cherrie-app-shell__skip" href="#tb-main">본문으로 건너뛰기</a>
  <div class="cherrie-app-shell__grid">
    <div class="cherrie-app-shell__side">
      <nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="주 메뉴">
        <p class="cherrie-sidebar__brand">재고 관리</p>
        <div class="cherrie-sidebar__group">
          <ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="house"></i><span class="cherrie-sidebar__label">홈</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="cube" data-weight="fill"></i><span class="cherrie-sidebar__label">재고</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="download-simple"></i><span class="cherrie-sidebar__label">입고</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="truck"></i><span class="cherrie-sidebar__label">출고</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="users"></i><span class="cherrie-sidebar__label">거래처</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="gear"></i><span class="cherrie-sidebar__label">설정</span></a></li>
          </ul>
        </div>
      </nav>
    </div>
    <header class="cherrie-app-shell__top">
      <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-app-shell__menu" data-cherrie-open="tb-nav" aria-label="메뉴 열기" aria-haspopup="dialog"><i class="cherrie-icon" data-icon="list"></i></button>
      <h1 class="cherrie-app-shell__title">재고</h1>
      <div class="cherrie-app-shell__spacer"></div>
      <div class="cherrie-app-shell__actions">
        <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="알림"><i class="cherrie-icon" data-icon="bell"></i></button>
        <span class="cherrie-avatar cherrie-avatar--sm" role="img" aria-label="정다은">정</span>
      </div>
    </header>
    <main class="cherrie-app-shell__main" id="tb-main" tabindex="-1">
      <div class="cherrie-page" data-width="full">
        <header class="cherrie-page-header">
          <div class="cherrie-page-header__row">
            <h2 class="cherrie-page-header__title">창고별 재고</h2>
            <div class="cherrie-page-header__actions">
              <button type="button" class="cherrie-btn cherrie-btn--secondary" id="tb-export-all">내보내기</button>
              <button type="button" class="cherrie-btn cherrie-btn--primary" id="tb-new"><i class="cherrie-icon" data-icon="plus"></i>상품 추가</button>
            </div>
          </div>
          <p class="cherrie-page-header__desc">세 창고의 상품 재고를 한 표에서 본다. 안전 재고 아래로 내려간 상품을 골라 한 번에 입고를 요청한다.</p>
        </header>

        <div class="cherrie-datatable" id="tb-table" data-cherrie="datatable" data-size="20">
          <div class="cherrie-datatable__head">
            <div data-cherrie-part="toolbar" class="cherrie-datatable__toolbar">
              <div class="cherrie-filter-bar pv-bar" data-cherrie="filter-bar" role="group" aria-label="재고 도구">
                <div class="cherrie-input-wrap cherrie-filter-bar__search">
                  <i class="cherrie-icon" data-icon="magnifying-glass"></i>
                  <input class="cherrie-input cherrie-input--sm" type="search" data-dt="search" placeholder="상품 이름·코드로 찾기" data-placeholder-narrow="상품 찾기" aria-label="재고 검색">
                </div>
                <div class="cherrie-tag-group cherrie-filter-bar__group" role="group" aria-label="상태" data-narrow="sheet" id="tb-status"><span class="cherrie-filter-bar__label">상태</span></div>
                <div class="cherrie-filter-bar__group" role="group" aria-label="창고" data-narrow="sheet">
                  <span class="cherrie-filter-bar__label">창고</span>
                  <span class="cherrie-select-wrap" data-cherrie="select">
                    <select class="cherrie-select cherrie-select--sm" id="tb-wh" aria-label="창고">
                      <option value="" selected>전체</option>
                    </select>
                    <i class="cherrie-icon" data-icon="caret-down"></i>
                  </span>
                </div>
                <div class="cherrie-filter-bar__actions">
                  <div class="cherrie-menu-anchor pv-cols">
                    <button type="button" class="cherrie-btn cherrie-btn--secondary" data-cherrie="menu" data-dt-columns aria-controls="tb-cols"><i class="cherrie-icon" data-icon="columns"></i><span class="cherrie-filter-bar__action-label">열</span></button>
                    <div class="cherrie-menu cherrie-menu--end" id="tb-cols" popover>
                      <div class="cherrie-menu__label" role="presentation">보이는 열</div>
                      <button type="button" class="cherrie-menu__item" role="menuitemcheckbox" aria-checked="true" data-value="cat"><span class="cherrie-menu__check"><i class="cherrie-icon" data-icon="check"></i></span><span class="cherrie-menu__text">분류</span></button>
                      <button type="button" class="cherrie-menu__item" role="menuitemcheckbox" aria-checked="true" data-value="wh"><span class="cherrie-menu__check"><i class="cherrie-icon" data-icon="check"></i></span><span class="cherrie-menu__text">창고</span></button>
                      <button type="button" class="cherrie-menu__item" role="menuitemcheckbox" aria-checked="true" data-value="safe"><span class="cherrie-menu__check"><i class="cherrie-icon" data-icon="check"></i></span><span class="cherrie-menu__text">안전 재고</span></button>
                      <button type="button" class="cherrie-menu__item" role="menuitemcheckbox" aria-checked="true" data-value="price"><span class="cherrie-menu__check"><i class="cherrie-icon" data-icon="check"></i></span><span class="cherrie-menu__text">단가</span></button>
                      <button type="button" class="cherrie-menu__item" role="menuitemcheckbox" aria-checked="true" data-value="last"><span class="cherrie-menu__check"><i class="cherrie-icon" data-icon="check"></i></span><span class="cherrie-menu__text">최근 입고</span></button>
                    </div>
                  </div>
                  <div class="cherrie-tabs cherrie-tabs--segmented pv-rows" data-variant="segmented" data-cherrie="tabs">
                    <div class="cherrie-tabs__list" role="tablist" aria-label="행 높이">
                      <button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="false" tabindex="-1" data-rows="single">한 줄</button>
                      <button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="true" data-rows="default">기본</button>
                      <button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="false" tabindex="-1" data-rows="comfortable">넉넉</button>
                    </div>
                  </div>
                  <button type="button" class="cherrie-btn cherrie-btn--secondary pv-pick" id="tb-pick" aria-pressed="false">고르기</button>
                </div>
              </div>
            </div>
            <div data-cherrie-part="bulk" class="cherrie-datatable__bulk" role="group" aria-label="고른 상품 일괄 동작">
              <span class="cherrie-datatable__count"><span data-dt="count">0</span>개 고름</span>
              <div class="cherrie-datatable__bulk-actions">
                <button type="button" class="cherrie-btn cherrie-btn--text" data-action="restock">입고 요청</button>
                <button type="button" class="cherrie-btn cherrie-btn--text" data-action="export">엑셀로 받기</button>
                <button type="button" class="cherrie-btn cherrie-btn--text" data-action="stop">판매 멈춤</button>
              </div>
              <button type="button" class="cherrie-btn cherrie-btn--text cherrie-datatable__bulk-end" data-dt="clear">고르기 해제</button>
            </div>
          </div>
          <div class="cherrie-table-wrap">
            <table class="cherrie-table">
              <caption class="cherrie-sr-only">창고별 재고</caption>
              <thead>
                <tr>
                  <th scope="col" class="cherrie-table__select"><label class="cherrie-check"><input type="checkbox" aria-label="이 쪽의 상품 모두 고르기"><span class="cherrie-check__box"><svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg></span></label></th>
                  <th scope="col" class="cherrie-table__primary" data-col="name" data-type="text" aria-sort="none" data-narrow="title">상품</th>
                  <th scope="col" data-col="cat" data-type="text" aria-sort="none" data-narrow="meta">분류</th>
                  <th scope="col" data-col="wh" data-type="text" aria-sort="none" data-narrow="meta">창고</th>
                  <th scope="col" data-col="status" data-type="text" aria-sort="none" data-narrow="end">상태</th>
                  <th scope="col" class="cherrie-table__num" data-col="stock" data-type="number" aria-sort="ascending" data-narrow="end">재고</th>
                  <th scope="col" class="cherrie-table__num" data-col="safe" data-type="number" aria-sort="none" data-narrow="hide">안전 재고</th>
                  <th scope="col" class="cherrie-table__num" data-col="price" data-type="number" aria-sort="none" data-narrow="hide">단가</th>
                  <th scope="col" data-col="last" data-type="date" aria-sort="none" data-narrow="meta">최근 입고</th>
                </tr>
              </thead>
              <tbody></tbody>
            </table>
          </div>
          <div class="cherrie-datatable__foot">
            <span class="cherrie-datatable__range" data-dt="range"></span>
            <div class="cherrie-datatable__foot-end">
              <label class="cherrie-datatable__size">쪽당
                <span class="cherrie-select-wrap" data-cherrie="select">
                  <select class="cherrie-select cherrie-select--sm" data-dt="size" aria-label="쪽당 개수">
                    <option value="20" selected>20개</option>
                    <option value="50">50개</option>
                  </select>
                  <i class="cherrie-icon" data-icon="caret-down"></i>
                </span>
              </label>
              <nav class="cherrie-pagination" data-dt="pagination" aria-label="쪽 넘김"></nav>
            </div>
          </div>
          <div class="cherrie-sr-only" role="status" aria-live="polite" data-dt="live"></div>
        </div>
      </div>
    </main>
  </div>

  <dialog class="cherrie-overlay cherrie-overlay--drawer cherrie-app-shell__drawer" id="tb-nav" data-cherrie="drawer" aria-label="주 메뉴">
    <section class="cherrie-drawer cherrie-drawer--left" data-cherrie-part="panel">
      <div class="cherrie-drawer__head"><h2 class="cherrie-drawer__title">재고 관리</h2><button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button></div>
      <div class="cherrie-drawer__body" data-cherrie-part="body">
        <nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="주 메뉴">
          <div class="cherrie-sidebar__group"><ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="house"></i><span class="cherrie-sidebar__label">홈</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="cube" data-weight="fill"></i><span class="cherrie-sidebar__label">재고</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="download-simple"></i><span class="cherrie-sidebar__label">입고</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="truck"></i><span class="cherrie-sidebar__label">출고</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="users"></i><span class="cherrie-sidebar__label">거래처</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="gear"></i><span class="cherrie-sidebar__label">설정</span></a></li>
          </ul></div>
        </nav>
      </div>
    </section>
  </dialog>
</div>
</div>

<div class="cherrie-toast-region" data-cherrie="toast" id="toast-region"></div>
<script>
(() => {
  function start() {
  /* 고정 데이터(난수 없음). 상품 스물넷 × 창고 셋 가운데 실제로 두는 칸만 행이 된다 */
  const PRODUCTS = [
    ["무선 마우스", "전자기기", 18900], ["기계식 키보드", "전자기기", 89000], ["USB-C 충전기 65W", "전자기기", 32000],
    ["모니터 받침대", "사무용품", 27000], ["노트북 거치대", "사무용품", 24500], ["A4 복사용지 500매", "사무용품", 5900],
    ["3공 바인더", "사무용품", 3200], ["유성 매직 12색", "사무용품", 8400], ["점착 메모지 76×76", "사무용품", 1500],
    ["스테이플러", "사무용품", 6800], ["박스 테이프 48mm", "포장재", 1900], ["완충 비닐 롤", "포장재", 21000],
    ["택배 상자 3호", "포장재", 650], ["종이 쇼핑백 중", "포장재", 420], ["물티슈 100매", "생활용품", 2300],
    ["종이컵 6.5온스", "생활용품", 3900], ["핸드타월 5000매", "생활용품", 26000], ["손 소독제 500ml", "생활용품", 4800],
    ["멀티탭 4구", "전자기기", 12900], ["HDMI 케이블 2m", "전자기기", 7500], ["웹캠 1080p", "전자기기", 45000],
    ["유선 헤드셋", "전자기기", 39000], ["외장 SSD 1TB", "전자기기", 119000], ["무선 프레젠터", "전자기기", 29000],
  ];
  const WAREHOUSES = [["IC", "이천"], ["GH", "김해"], ["DJ", "대전"]];
  const TONE = { "충분": "success", "부족": "warning", "품절": "danger" };
  const DAY = 86400000;
  const NOW = Cherrie.now().getTime();

  const rows = [];
  PRODUCTS.forEach((p, i) => {
    WAREHOUSES.forEach((w, j) => {
      if ((i + j) % 3 === 2) return;
      const safe = 20 + ((i * 7) % 6) * 10;
      const stock = (i * 5 + j) % 11 === 0 ? 0 : (i * 37 + j * 53) % 260;
      const status = stock === 0 ? "품절" : stock < safe ? "부족" : "충분";
      rows.push({ key: `${String(1001 + i)}-${w[0]}`, name: p[0], cat: p[1], price: p[2], wh: w[1], safe, stock, status, last: NOW - ((i * 3 + j * 5) % 40 + 1) * DAY });
    });
  });

  const S = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  function check(label) {
    return `<label class="cherrie-check"><input type="checkbox" aria-label="${label} 고르기"><span class="cherrie-check__box"><svg class="cherrie-check__tick" ${S}><polyline points="20 6 9 17 4 12"/></svg><svg class="cherrie-check__dash" ${S}><line x1="5" y1="12" x2="19" y2="12"/></svg></span></label>`;
  }
  const F = Cherrie.format;
  function row(r) {
    return `<tr data-key="${r.key}"><td class="cherrie-table__select">${check(`${r.name} ${r.wh}`)}</td>`
      + `<td class="cherrie-table__primary" data-col="name" data-value="${r.name} ${r.key}"><span class="cherrie-table__primary">${r.name}</span><span class="cherrie-table__sub">${r.key}</span></td>`
      + `<td data-col="cat" data-value="${r.cat}"><span class="cherrie-tag">${r.cat}</span></td>`
      + `<td data-col="wh" data-value="${r.wh}">${r.wh}</td>`
      + `<td data-col="status" data-value="${r.status}"><span class="cherrie-badge cherrie-badge--${TONE[r.status]}"><span class="cherrie-badge__dot"></span>${r.status}</span></td>`
      + `<td class="cherrie-table__num" data-col="stock" data-value="${r.stock}">${F.number(r.stock)}개</td>`
      + `<td class="cherrie-table__num" data-col="safe" data-value="${r.safe}">${F.number(r.safe)}개</td>`
      + `<td class="cherrie-table__num" data-col="price" data-value="${r.price}">${F.currency(r.price)}</td>`
      + `<td data-col="last" data-value="${r.last}">${F.date(r.last, "short")}</td></tr>`;
  }

  const table = document.getElementById("tb-table");
  const whSelect = document.getElementById("tb-wh");
  const statusGroup = document.getElementById("tb-status");

  /* 창고 선택지와 상태 칩의 건수는 데이터에서 센다 */
  WAREHOUSES.forEach(w => { whSelect.insertAdjacentHTML("beforeend", `<option value="${w[1]}">${w[1]}</option>`); });
  function count(list, s) { return list.filter(r => r.status === s).length; }
  statusGroup.insertAdjacentHTML("beforeend", Object.keys(TONE).map(s => `<button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false" data-dt-filter data-col="status" data-value="${s}">${s} <span class="cherrie-tag__n">${F.number(count(rows, s))}</span></button>`).join(""));

  /* 창고 거르기는 표의 칩 거르기와 따로 데이터를 바꿔 넣는다. 칩 건수도 고른 창고 기준으로 다시 센다 */
  function load() {
    const wh = whSelect.value;
    const list = wh ? rows.filter(r => r.wh === wh) : rows;
    Cherrie.datatable.setRows(table, list.map(row).join(""));
    statusGroup.querySelectorAll("[data-value]").forEach(b => { b.querySelector(".cherrie-tag__n").textContent = F.number(count(list, b.getAttribute("data-value"))); });
  }
  whSelect.addEventListener("change", load);
  load();

  /* 표가 한 줄에 다 들지 않는 폭(쌓이지 않는 640px 이상)에서는 덜 중요한 열부터 숨긴다: 안전 재고 → 단가 → 분류.
     열 메뉴와 같은 길(메뉴 항목의 aria-checked + cherrie-menu:select)로 숨겨, 열 메뉴에서 숨은 열이 꺼져 보이고 다시 켤 수 있다.
     숨길 때의 표 폭(need)을 적어 두고, 감싸개가 그 폭만큼 넓어지면 거꾸로 되살린다. 사람이 열 메뉴로 고른 열은 그 뒤로 건드리지 않는다 */
  const wrap = table.querySelector(".cherrie-table-wrap");
  const colTrigger = table.querySelector("[data-dt-columns]");
  const colMenu = document.getElementById("tb-cols");
  const FIT_ORDER = ["safe", "price", "cat"];
  const autoHidden = [];
  const userSet = new Set();
  let fitting = false;
  function setCol(col, on) {
    const item = colMenu.querySelector(`[data-value="${col}"]`);
    if ((item.getAttribute("aria-checked") === "true") === on) return;
    item.setAttribute("aria-checked", String(on));
    fitting = true;
    colTrigger.dispatchEvent(new CustomEvent("cherrie-menu:select", { bubbles: true, detail: { item, value: col, checked: on } }));
    fitting = false;
  }
  colTrigger.addEventListener("cherrie-menu:select", e => {
    if (fitting) return;
    userSet.add(e.detail.value);
    const i = autoHidden.findIndex(h => h.col === e.detail.value);
    if (i >= 0) autoHidden.splice(i, 1);
  });
  function fit() {
    const stacked = getComputedStyle(table.querySelector(".cherrie-table")).display === "block";
    /* 쌓인 표에는 열이 없다. 숨겨 둔 열을 되살려 두고, 다시 넓어지면 그 폭에서 새로 잰다 */
    if (stacked) { while (autoHidden.length) setCol(autoHidden.pop().col, true); return; }
    while (autoHidden.length && wrap.clientWidth >= autoHidden[autoHidden.length - 1].need) setCol(autoHidden.pop().col, true);
    for (const col of FIT_ORDER) {
      if (wrap.scrollWidth <= wrap.clientWidth) break;
      if (userSet.has(col) || autoHidden.some(h => h.col === col)) continue;
      if (colMenu.querySelector(`[data-value="${col}"]`).getAttribute("aria-checked") !== "true") continue;
      autoHidden.push({ col, need: wrap.scrollWidth });
      setCol(col, false);
    }
  }
  let fitFrame = 0;
  new ResizeObserver(() => { cancelAnimationFrame(fitFrame); fitFrame = requestAnimationFrame(fit); }).observe(wrap);
  fit();

  /* 640px 미만: 검색 자리표시를 칸에 드는 「상품 찾기」로 줄인다 */
  const narrow = matchMedia("(max-width: 639.98px)");
  const search = table.querySelector('input[data-dt="search"]');
  const wideHint = search.placeholder;
  function fitHint() { search.placeholder = narrow.matches ? search.dataset.placeholderNarrow : wideHint; }
  fitHint();
  narrow.addEventListener("change", fitHint);

  /* 쌓인 표(640px 미만)는 선택 칸을 숨긴다. 「고르기」가 data-narrow-select 로 선택 칸을 꺼낸다 */
  const pickBtn = document.getElementById("tb-pick");
  const clearBtn = table.querySelector('[data-dt="clear"]');
  function setPick(on) {
    if (on === table.hasAttribute("data-narrow-select")) return;
    table.toggleAttribute("data-narrow-select", on);
    pickBtn.setAttribute("aria-pressed", String(on));
    if (!on) clearBtn.click();
  }
  pickBtn.addEventListener("click", () => { setPick(!table.hasAttribute("data-narrow-select")); });
  clearBtn.addEventListener("click", () => { setPick(false); });

  const DONE = { restock: n => `상품 ${n}개의 입고를 요청했다`, export: n => `상품 ${n}개를 엑셀 파일로 만들었다`, stop: n => `상품 ${n}개의 판매를 멈췄다` };
  table.addEventListener("cherrie-datatable:bulk", e => {
    Cherrie.get("toast-region").show({ tone: "success", title: DONE[e.detail.action](F.number(e.detail.keys.length)) });
    Cherrie.datatable.clearSelection(table);
  });
  document.getElementById("tb-new").addEventListener("click", () => { Cherrie.get("toast-region").show({ tone: "info", title: "상품 추가 화면은 이 견본에 없다" }); });
  /* 「내보내기」는 지금 거른 행(창고 · 상태 칩 · 찾기)을 내보낸다. 건수는 표와 같은 기준으로 센다:
     칩은 data-value 로, 찾기는 보이는 열 칸의 글자를 이어 붙인 것에서 대소문자 없이 찾는다 */
  const TEXT = { name: r => r.name + r.key, cat: r => r.cat, wh: r => r.wh, status: r => r.status, stock: r => `${F.number(r.stock)}개`,
    safe: r => `${F.number(r.safe)}개`, price: r => F.currency(r.price), last: r => F.date(r.last, "short") };
  function filtered() {
    const wh = whSelect.value;
    const on = [...statusGroup.querySelectorAll('[aria-pressed="true"]')].map(b => b.getAttribute("data-value"));
    const q = search.value.trim().toLowerCase();
    const shown = Object.keys(TEXT).filter(k => { const it = colMenu.querySelector(`[data-value="${k}"]`); return !it || it.getAttribute("aria-checked") === "true"; });
    return rows.filter(r => (!wh || r.wh === wh) && (!on.length || on.includes(r.status))
      && (!q || shown.map(k => TEXT[k](r)).join(" ").toLowerCase().includes(q)));
  }
  document.getElementById("tb-export-all").addEventListener("click", () => {
    const n = filtered().length;
    Cherrie.get("toast-region").show({ tone: "success", title: n === rows.length ? `전체 ${F.number(n)}행을 엑셀 파일로 만들었다` : `거른 ${F.number(n)}행을 엑셀 파일로 만들었다` });
  });
  }
  if (window.Cherrie && document.readyState !== "loading") start(); else window.addEventListener("DOMContentLoaded", start);
})();
</script>
</body></html>
```

## 관련

- 쓰인 부품: [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md), [DataTable](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/DataTable.md), [FilterBar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FilterBar.md), [TextField](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TextField.md), [Tag](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tag.md), [Select](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Select.md), [Menu](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Menu.md), [Checkbox](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Checkbox.md), [Pagination](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Pagination.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Toast](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toast.md), [Badge](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Badge.md)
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
