# ListDetail

Cherrie 템플릿(화면 견본, 분류: 표, 밀도: `compact`). 목록에서 행을 누르면 오른쪽 상세 칸이 목록을 밀어내며 열리는 업무 화면 견본이다. 목록은 계속 눌려서 행을 넘겨 가며 본다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=TemplateListDetail>
- 원천: <https://yjun1806.github.io/armatura/components/TemplateListDetail/README.md>, <https://yjun1806.github.io/armatura/components/TemplateListDetail/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 이 템플릿 스타일로 만들기

1. 아래 「전체 마크업」을 새 HTML 파일로 저장한다. Cherrie 두 줄(`armatura.css`·`armatura.js`)은 공개 주소로 넣어 두었다.
2. 제품이면 두 줄을 「불러올 파일」의 이 템플릿 묶음 주소 두 줄(판 고정)로 바꾼다. 부품을 더 쓰면 그 부품까지 합친 묶음으로 바꾼다.
3. 바깥 틀은 그대로 둔다. 이 견본의 배치 부품은 [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md)이다.
4. 「화면 순서」의 자리마다 글과 데이터를 제품 것으로 바꿔 끼운다. 본문 글, 표·목록 행, `<script>` 안 데이터 배열이 바꿀 자리다.
5. 클래스 이름, `data-*`·`aria-*` 속성 이름과 키워드 값(`data-cherrie="…"`, `aria-expanded` 등), `<style>`의 배치 규칙은 바꾸지 않는다. 사람이 읽는 속성 값(`aria-label`, 오류 문구 `data-error-*`)은 제품 글로 바꾼다. 새 자리가 필요하면 아래 부품의 짝 문서에서 마크업을 옮긴다.
6. 쓰인 부품: [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md), [Breadcrumb](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Breadcrumb.md), [DataTable](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/DataTable.md), [TextField](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TextField.md), [Tag](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tag.md), [Pagination](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Pagination.md), [MetadataList](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/MetadataList.md), [InlineConfirm](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/InlineConfirm.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Toast](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toast.md), [Badge](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Badge.md). 부품마다 짝 문서의 「하지 말 것」을 지킨다.
7. 「바꿔 쓸 때 지킬 것」과 「하지 말 것」을 지킨다.
8. 「끝나면 확인할 것」을 돈다.

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add TemplateListDetail
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 템플릿이 쓰는 CSS 파일 43개(토큰 포함)와 스크립트 27개 · 아이콘 18개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 43.1KB · JS 약 92.3KB다(전체 압축판은 CSS 42.4KB · JS 167.7KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/app-shell.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/badge.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/breadcrumb.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/copy-button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/datatable.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/empty.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/example.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/inline-confirm.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/link.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/metadata-list.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/page.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/pagination.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/section-summary.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/section.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/sidebar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/toast.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/bell.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-right.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check-square.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/folder.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/gear.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/house.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/list.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/magnifying-glass.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/tray.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/users.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/datatable-draw.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/example.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-runtime.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-stack.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-app-shell.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-channel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chat-panel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-float.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-composer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-copy-button.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-datatable.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-inline-confirm.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-segmented.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-sidebar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-toast.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-start.min.js"></script>
```

이 묶음에 든 아이콘: `bell`, `caret-down`, `caret-left`, `caret-right`, `check`, `check-square`, `copy`, `folder`, `gear`, `house`, `list`, `magnifying-glass`, `plus`, `trash`, `tray`, `users`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `app-shell.css`, `avatar.css`, `badge.css`, `breadcrumb.css`, `button.css`, `chart.css`, `chat.css`, `code-block.css`, `context-menu.css`, `copy-button.css`, `datatable.css`, `diagram.css`, `dialog.css`, `drawer.css`, `empty.css`, `example.css`, `field.css`, `icon.css`, `inline-confirm.css`, `link.css`, `menu.css`, `mermaid.css`, `metadata-list.css`, `mobile-nav.css`, `page.css`, `pagination.css`, `prose.css`, `section-summary.css`, `section.css`, `segmented.css`, `select.css`, `sidebar.css`, `skeleton.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `toast.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `chart.js`, `chat.js`, `code-block.js`, `datatable-draw.js`, `diagram-render.js`, `example.js`, `h-app-shell.js`, `h-channel.js`, `h-chart.js`, `h-chat-panel.js`, `h-chat.js`, `h-composer.js`, `h-copy-button.js`, `h-datatable.js`, `h-dialog.js`, `h-float.js`, `h-inline-confirm.js`, `h-runtime.js`, `h-segmented.js`, `h-sidebar.js`, `h-stack.js`, `h-start.js`, `h-toast.js`, `mermaid.js`. 아이콘: `bell`, `caret-down`, `caret-left`, `caret-right`, `check`, `check-square`, `copy`, `folder`, `gear`, `house`, `list`, `magnifying-glass`, `plus`, `trash`, `tray`, `users`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 푸는 문제

- 항목이 많은 목록을 훑다가 한 건만 자세히 보고 목록으로 돌아오는 흐름이다. 화면을 옮기지 않으니 검색어·정렬·쪽이 그대로 남는다.
- 불러오는 동안은 표 자리에 `Skeleton` 틀이 보이고, 데이터가 오면 행이 채워진다.

## 쓰는 컴포넌트

`AppShell`(상세 칸) · `Page`(쪽 틀·쪽 머리) · `SidebarNav` · `Breadcrumb` · `Button` · `DataTable`(검색·상태 필터·정렬·쪽 넘김) · `Badge` · `Drawer`(관련 항목 쌓기) · `Section` · `MetadataList` · `InlineConfirm` · `Link`(더 보기).

## 행동

- `DataTable`에 `data-row-open`을 달면 행이 눌린다. `cherrie-datatable:open` 이벤트의 `detail.key`로 데이터를 찾아 상세 칸을 채우고 `Cherrie.get(앱 틀).openDetail(id, 행)`을 부른다. 고른 행은 `aria-selected="true"`다.
- 상세가 열리면 「주문 일시」 열(`data-collapse`)이 접힌다. 그 값은 상세의 주문 정보에 있다.
- 상세의 「결제 내역 ›」은 관련 항목 서랍을 열고, 그 안의 「환불 규정 ›」은 서랍을 한 단 더 쌓는다. 둘째 단 머리에 「← 결제 내역」이 생긴다.
- 값이 없는 「메모」 절은 빼지 않고 「— 없음」으로 둔다. 주문마다 같은 절이 같은 자리에 있다.
- 「주문 취소」는 그 자리 확인(`InlineConfirm`)이다. 진행 중에는 단추가 잠기고, 끝나면 토스트로 알린다.
- 목록 불러오기는 `Cherrie.datatable.setLoading(el, true)` 뒤 `setRows`로 마친다.
- 상세는 Esc·닫기 단추로 닫히고, 닫히면 포커스가 누른 행으로 돌아온다. 서랍이 위에 떠 있으면 Esc는 서랍부터 한 단씩 닫는다.

## 바꿔 쓸 때 지킬 것

- 행의 `data-key`는 바뀌지 않는 값(주문 번호)이다. 순서나 인덱스를 키로 쓰지 않는다.
- 상태는 `Badge`로 그리고 낱말과 색의 대응표를 한 곳에 둔다. 분류는 `Tag`다.
- 상세 제목에 항목 이름을 넣고, 상세 안의 소제목은 `h3`부터 시작한다.
- 목록이 갱신되는 화면이면 `patterns.md`의 LiveList 규칙을 따른다.

## 해야 할 것

README에 「해야 할 것」 절이 없다. 공통 규칙은 [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md)와 규칙 요약 <https://yjun1806.github.io/armatura/dist/AGENTS.armatura.md>를 따른다.

## 하지 말 것

- 행마다 상세 화면으로 이동시키고 목록 상태를 잃지 않는다.
- 서랍 위에 서랍을 둘 넘게 쌓지 않는다.
- 숫자와 날짜를 손으로 적지 않는다. `Cherrie.format`으로 만든다.

## 좁은 폭

### 반응형

- 1024px 이상: 사이드바 240px. 768~1023px: 아이콘 막대. 768px 미만: 사이드바가 숨고 메뉴 단추가 서랍을 연다(`AppShell` 규칙).
- 1024px 이상: 상세 칸(480px)이 목록을 밀어내고 막이 없다. 1024px 미만: 같은 칸이 본문 위에 뜬다.
- 사이트 밀도는 `compact`다(`<html data-density="compact">`). 데이터를 훑는 화면이라 표 행이 33px이고, 쪽 위 여백 24·쪽 제목 20/28·동작 단추 32다. 표에 `cherrie-table--compact`를 따로 달지 않는다.
- 본문은 `<div class="cherrie-page" data-width="full">`이다. 앱 틀 본문 안이라 쪽 틀은 여백 없이 배치만 주고, `data-width="full"`이라 넓은 화면에서도 표가 본문 폭 1200에서 멈추지 않는다.
- 표 폭이 640px보다 좁으면 DataTable이 행을 목록 모양으로 쌓는다. 1행은 주문 번호와 상태·금액, 주문 일시(`data-collapse`)는 숨는다. 관련 항목 서랍은 480px 미만에서 전체 폭이다.

## 접근성

| 키 | 동작 |
| --- | --- |
| ← | 둘째 단 머리에 「← 결제 내역」이 생긴다. |
| Esc | 상세는 Esc·닫기 단추로 닫히고, 닫히면 포커스가 누른 행으로 돌아온다. |
| Esc | 서랍이 위에 떠 있으면 Esc는 서랍부터 한 단씩 닫는다. |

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

### Table

- 상태를 점이나 색 하나로만 말하지 않는다.
- 화면 배치를 잡으려고 표를 쓰지 않는다.
- 행 전체를 누르게 하면서 안에 단추를 겹쳐 두지 않는다.
- 행 높이 변형이나 `--_max`를 인라인 값으로 새로 만들지 않는다.

### Section

- 제목 옆에 상태 색 배지를 건수 대신 쓰지 않는다.
- 누르지 않는 묶음을 카드로 감싸지 않는다.
- 보조 문장을 두 줄 넘게 쓰지 않는다.

### Link

- 「여기」「클릭」처럼 도착지를 알 수 없는 글자를 링크로 걸지 않는다.
- 링크를 `div`나 `span`에 클릭 처리로 만들지 않는다.
- 링크 색을 `accent`로 쓰지 않는다.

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

### Breadcrumb

- 마지막 항목을 링크로 만들지 않는다.
- 구분 기호를 글자(`>`·`/`)로 적어 화면 낭독기가 읽게 하지 않는다.
- 경로에 없는 화면(최근 본 것)을 섞지 않는다.

### DataTable

- 일괄 막대를 따로 띄우지 않는다.
- 가상 스크롤과 열 너비 끌기는 이 시스템에 없다.
- 행이 수천 개를 넘는데 클라이언트 모드로 쓰지 않는다.

### TextField

- 자리표시 글자(`placeholder`)로 label을 대신하지 않는다.
- 오류를 빨간 테두리만으로 알리지 않는다.
- 꺼진 칸을 `opacity`로 흐리지 않는다.
- 칸마다 `margin`으로 간격을 주지 않는다.

### Tag

- 태그에 상태 색을 입히지 않는다.
- 일반 태그를 눌러 동작하게 만들지 않는다.
- 긴 문장을 태그에 넣지 않는다.

### Pagination

- 끝 쪽에서 「다음」을 흐리게(`opacity`) 만들지 않고 `disabled`로 둔다.
- 쪽 번호를 열 개 넘게 펼치지 않는다.
- 현재 쪽을 색만으로 알리지 않는다.

### InlineConfirm

- 확인 상자 안에 입력 칸을 넣지 않는다.
- 무거운 삭제(계정·데이터 파기)를 이 상자로 묻지 않는다.
- 같은 화면에서 확인 상자를 둘 이상 동시에 열어 두지 않는다.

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

`components/TemplateListDetail/preview.html` 그대로다. 미리보기용 `standalone.js` 한 줄만 Cherrie 두 줄로 바꾸고, 상대 주소를 공개 주소로 바꿨다. 그려진 모양: <https://yjun1806.github.io/armatura/components/TemplateListDetail/preview.html>

```html
<!doctype html>
<html lang="ko" data-density="compact"><head>
<meta charset="utf-8"><title>TemplateListDetail — preview</title><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="https://yjun1806.github.io/armatura/dist/armatura.css">
<script src="https://yjun1806.github.io/armatura/dist/armatura.js"></script>
<style>
  body { margin: 0; padding: var(--cherrie-space-16); background: var(--cherrie-bg); }
  .pv-device { height: calc(100vh - 2 * var(--cherrie-space-16)); min-height: 480px; border: 1px solid var(--cherrie-border-strong); border-radius: var(--cherrie-radius-lg); overflow: hidden; }
</style></head>
<body class="cherrie-root">
<div class="pv-device">
<div class="cherrie-app-shell cherrie-app-shell--rail cherrie-app-shell--wide-detail" data-cherrie="app-shell">
  <a class="cherrie-app-shell__skip" href="#ld-main">본문으로 건너뛰기</a>
  <div class="cherrie-app-shell__grid">
    <div class="cherrie-app-shell__side">
      <nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="주 메뉴">
        <p class="cherrie-sidebar__brand">서비스 이름</p>
        <div class="cherrie-sidebar__group">
          <ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="house"></i><span class="cherrie-sidebar__label">홈</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="check-square" data-weight="fill"></i><span class="cherrie-sidebar__label">주문</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="folder"></i><span class="cherrie-sidebar__label">프로젝트</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="users"></i><span class="cherrie-sidebar__label">팀원</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="gear"></i><span class="cherrie-sidebar__label">설정</span></a></li>
          </ul>
        </div>
      </nav>
    </div>
    <header class="cherrie-app-shell__top">
      <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-app-shell__menu" data-cherrie-open="ld-nav" aria-label="메뉴 열기" aria-haspopup="dialog"><i class="cherrie-icon" data-icon="list"></i></button>
      <h1 class="cherrie-app-shell__title">주문</h1>
      <div class="cherrie-app-shell__spacer"></div>
      <div class="cherrie-app-shell__actions">
        <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="알림"><i class="cherrie-icon" data-icon="bell"></i></button>
        <span class="cherrie-avatar cherrie-avatar--sm" role="img" aria-label="김하늘">김</span>
      </div>
    </header>
    <main class="cherrie-app-shell__main" id="ld-main" tabindex="-1">
      <div class="cherrie-page" data-width="full">
        <header class="cherrie-page-header">
          <nav class="cherrie-breadcrumb" aria-label="경로">
            <ol class="cherrie-breadcrumb__list">
              <li class="cherrie-breadcrumb__item"><a class="cherrie-breadcrumb__link" href="#">홈</a><span class="cherrie-breadcrumb__sep" aria-hidden="true"><i class="cherrie-icon" data-icon="caret-right"></i></span></li>
              <li class="cherrie-breadcrumb__item"><span class="cherrie-breadcrumb__current" aria-current="page">주문</span></li>
            </ol>
          </nav>
          <div class="cherrie-page-header__row">
            <h2 class="cherrie-page-header__title">주문 목록</h2>
            <div class="cherrie-page-header__actions">
              <button type="button" class="cherrie-btn cherrie-btn--secondary">내보내기</button>
              <button type="button" class="cherrie-btn cherrie-btn--primary" id="ld-new"><i class="cherrie-icon" data-icon="plus"></i>새 주문</button>
            </div>
          </div>
          <p class="cherrie-page-header__desc">행을 누르면 오른쪽에 주문 내용이 열립니다. 열린 채로 다른 행을 눌러 넘겨 볼 수 있습니다.</p>
        </header>

        <div class="cherrie-datatable" id="ld-table" data-cherrie="datatable" data-size="10" data-row-open>
          <div class="cherrie-datatable__head">
            <div data-cherrie-part="toolbar" class="cherrie-datatable__toolbar">
              <div class="cherrie-input-wrap cherrie-datatable__search">
                <i class="cherrie-icon" data-icon="magnifying-glass"></i>
                <input class="cherrie-input cherrie-input--sm" type="search" data-dt="search" placeholder="주문 번호·이름으로 찾기" aria-label="주문 검색">
              </div>
              <div class="cherrie-datatable__filters" role="group" aria-label="상태로 거르기">
                <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false" data-dt-filter data-col="status" data-value="결제 대기">결제 대기</button>
                <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false" data-dt-filter data-col="status" data-value="배송 중">배송 중</button>
                <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false" data-dt-filter data-col="status" data-value="완료">완료</button>
              </div>
            </div>
          </div>
          <div class="cherrie-table-wrap">
            <table class="cherrie-table">
              <caption class="cherrie-sr-only">주문 목록</caption>
              <thead>
                <tr>
                  <th scope="col" data-col="no" data-type="text" aria-sort="none">주문</th>
                  <th scope="col" data-col="status" data-type="text" aria-sort="none" data-narrow="end">상태</th>
                  <th scope="col" class="cherrie-table__num" data-col="amount" data-type="number" aria-sort="none" data-narrow="end">금액</th>
                  <th scope="col" data-col="at" data-type="date" aria-sort="descending" data-collapse>주문 일시</th>
                </tr>
              </thead>
              <tbody></tbody>
            </table>
          </div>
          <div class="cherrie-datatable__foot">
            <span class="cherrie-datatable__range" data-dt="range"></span>
            <div class="cherrie-datatable__foot-end"><nav class="cherrie-pagination" data-dt="pagination" aria-label="쪽 넘김"></nav></div>
          </div>
          <div class="cherrie-sr-only" role="status" aria-live="polite" data-dt="live"></div>
        </div>
      </div>
    </main>
    <aside class="cherrie-app-shell__detail" id="ld-detail" aria-labelledby="ld-d-title" hidden>
      <div class="cherrie-app-shell__detail-head">
        <h2 class="cherrie-app-shell__detail-title" id="ld-d-title">주문</h2>
        <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon" data-cherrie-close aria-label="상세 닫기"><i class="cherrie-icon" data-icon="x"></i></button>
      </div>
      <div class="cherrie-app-shell__detail-body">
        <div id="ld-badge"></div>
        <section class="cherrie-section" aria-labelledby="ld-s1">
          <div class="cherrie-section__header"><h3 class="cherrie-section__title" id="ld-s1">주문 정보</h3><button type="button" class="cherrie-link cherrie-link--more" data-cherrie-open="ld-pay">결제 내역</button></div>
          <dl class="cherrie-metadata cherrie-metadata--horizontal" id="ld-meta"></dl>
        </section>
        <section class="cherrie-section" aria-labelledby="ld-s2">
          <div class="cherrie-section__header"><h3 class="cherrie-section__title" id="ld-s2">배송</h3></div>
          <dl class="cherrie-metadata cherrie-metadata--horizontal" id="ld-ship"></dl>
        </section>
        <section class="cherrie-section" aria-labelledby="ld-s3">
          <div class="cherrie-section__header"><h3 class="cherrie-section__title" id="ld-s3">메모</h3></div>
          <p class="cherrie-section__none">— 없음</p>
        </section>
        <section class="cherrie-section" aria-labelledby="ld-s4">
          <div class="cherrie-section__header"><h3 class="cherrie-section__title" id="ld-s4">주문 취소</h3></div>
          <div class="cherrie-inline-confirm" data-cherrie="inline-confirm" id="ld-cancel">
            <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-confirm-start data-cherrie-part="start">주문 취소</button>
            <div class="cherrie-inline-confirm__box" role="group" aria-label="주문 취소 확인" hidden>
              <p class="cherrie-inline-confirm__text">주문을 취소하면 <b>결제가 환불되고 배송이 멈춥니다.</b> 취소한 주문은 되살릴 수 없습니다.</p>
              <div class="cherrie-inline-confirm__actions">
                <button type="button" class="cherrie-btn cherrie-btn--danger cherrie-btn--sm" data-confirm-ok data-cherrie-part="confirm" data-busy-label="취소하는 중…">주문 취소</button>
                <button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--sm" data-confirm-cancel data-cherrie-close>그대로 두기</button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </aside>
  </div>

  <dialog class="cherrie-overlay cherrie-overlay--drawer cherrie-app-shell__drawer" id="ld-nav" data-cherrie="drawer" aria-label="주 메뉴">
    <section class="cherrie-drawer cherrie-drawer--left" data-cherrie-part="panel">
      <div class="cherrie-drawer__head"><h2 class="cherrie-drawer__title">서비스 이름</h2><button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button></div>
      <div class="cherrie-drawer__body" data-cherrie-part="body">
        <nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="주 메뉴">
          <div class="cherrie-sidebar__group"><ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="house"></i><span class="cherrie-sidebar__label">홈</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="check-square" data-weight="fill"></i><span class="cherrie-sidebar__label">주문</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="folder"></i><span class="cherrie-sidebar__label">프로젝트</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="users"></i><span class="cherrie-sidebar__label">팀원</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="gear"></i><span class="cherrie-sidebar__label">설정</span></a></li>
          </ul></div>
        </nav>
      </div>
    </section>
  </dialog>
</div>
</div>

<dialog class="cherrie-overlay cherrie-overlay--drawer" id="ld-pay" data-cherrie="drawer" aria-labelledby="ld-pay-title">
  <section class="cherrie-drawer" data-cherrie-part="panel">
    <div class="cherrie-drawer__head">
      <h2 class="cherrie-drawer__title" id="ld-pay-title">결제 내역</h2>
      <button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="닫기"><i class="cherrie-icon" data-icon="x"></i></button>
    </div>
    <div class="cherrie-drawer__body" data-cherrie-part="body">
      <dl class="cherrie-metadata cherrie-metadata--horizontal" id="ld-pay-meta"></dl>
      <p style="margin:var(--cherrie-space-16) 0 0"><button type="button" class="cherrie-link cherrie-link--more" style="margin:0" data-cherrie-open="ld-policy">환불 규정</button></p>
    </div>
  </section>
</dialog>
<dialog class="cherrie-overlay cherrie-overlay--drawer" id="ld-policy" data-cherrie="drawer" aria-labelledby="ld-policy-title">
  <section class="cherrie-drawer" data-cherrie-part="panel">
    <div class="cherrie-drawer__head">
      <h2 class="cherrie-drawer__title" id="ld-policy-title">환불 규정</h2>
      <button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="닫기"><i class="cherrie-icon" data-icon="x"></i></button>
    </div>
    <div class="cherrie-drawer__body" data-cherrie-part="body">
      <p>배송 전 취소는 결제 수단으로 바로 환불합니다. 배송 뒤에는 반품이 도착한 날 환불합니다.</p>
    </div>
  </section>
</dialog>

<div class="cherrie-toast-region" data-cherrie="toast" id="toast-region"></div>
<script>
(() => {
  const NAMES = ["김하늘", "이서준", "박지우", "최민재", "정다은", "한유진", "오세훈", "윤서아", "장도현", "임하린"];
  const ST = [["결제 대기", "warning"], ["배송 중", "info"], ["완료", "success"], ["취소됨", ""]];
  const now = Date.now();
  const list = [];
  for (let i = 0; i < 24; i++) {
    const s = ST[(i * 7 + 2) % 4];
    list.push({ key: `ORD-${20481 - i}`, name: NAMES[(i * 3) % 10], status: s[0], tone: s[1], amount: 12000 + ((i * 7919) % 90) * 1000, ts: now - (i * 5 + 1) * 3600000 * 3 });
  }
  const byKey = {};
  list.forEach(o => { byKey[o.key] = o; });
  function badge(o) {
    return `<span class="cherrie-badge${o.tone ? ` cherrie-badge--${o.tone}` : ''}"><span class="cherrie-badge__dot"></span>${o.status}</span>`;
  }
  function row(o) {
    return `<tr data-key="${o.key}"><td data-col="no" data-value="${o.key}"><span class="cherrie-table__primary">${o.key}</span><span class="cherrie-table__sub">${o.name}</span></td><td data-col="status" data-value="${o.status}">${badge(o)}</td><td class="cherrie-table__num" data-col="amount" data-value="${o.amount}">${Cherrie.format.number(o.amount)}원</td><td data-col="at" data-value="${o.ts}" data-collapse>${Cherrie.format.date(o.ts)}</td></tr>`;
  }
  function item(k, v) { return `<div class="cherrie-metadata__item"><dt>${k}</dt><dd>${v}</dd></div>`; }
  function start() {
    const table = document.getElementById("ld-table");
    Cherrie.datatable.setLoading(table, true);
    setTimeout(() => {
      Cherrie.datatable.setRows(table, list.map(row).join(""));
      Cherrie.datatable.setLoading(table, false);
    }, 700);
    // 행을 누르면 상세 칸이 목록을 밀어낸다. 목록은 계속 눌리고, 다른 행을 누르면 상세만 바뀐다
    table.addEventListener("cherrie-datatable:open", e => {
      const o = byKey[e.detail.key];
      if (!o) return;
      table.querySelectorAll("tbody tr[aria-selected]").forEach(r => { r.removeAttribute("aria-selected"); });
      const tr = table.querySelector(`tbody tr[data-key="${o.key}"]`);
      if (tr) tr.setAttribute("aria-selected", "true");
      document.getElementById("ld-d-title").textContent = o.key;
      document.getElementById("ld-badge").innerHTML = badge(o);
      document.getElementById("ld-meta").innerHTML = item("주문자", o.name) + item("금액", `${Cherrie.format.number(o.amount)}원`) + item("주문 일시", Cherrie.format.date(o.ts, "full")) + item("결제 수단", "신용카드");
      document.getElementById("ld-ship").innerHTML = item("받는 분", o.name) + item("주소", "서울특별시 성동구 성수이로 100") + item("요청 사항", '<span class="cherrie-metadata__empty" aria-label="없음">—</span>');
      document.getElementById("ld-pay-meta").innerHTML = item("결제 수단", "신용카드") + item("승인 번호", `3021-${o.key.slice(-5)}`) + item("금액", `${Cherrie.format.number(o.amount)}원`);
      Cherrie.get("ld-cancel")?.close();
      Cherrie.get(document.querySelector(".cherrie-app-shell")).openDetail("ld-detail", tr || document.activeElement);
    });
    document.getElementById("ld-cancel").addEventListener("cherrie-inline-confirm:confirm", e => {
      e.preventDefault();
      const d = e.detail;
      setTimeout(() => { d.done(); Cherrie.get("toast-region").show({ tone: "success", title: "주문을 취소했습니다" }); }, 700);
    });
    document.getElementById("ld-new").addEventListener("click", () => {
      Cherrie.get("toast-region").show({ tone: "info", title: "새 주문 화면은 이 견본에 없습니다" });
    });
  }
  if (window.Cherrie && document.readyState !== "loading") start(); else window.addEventListener("DOMContentLoaded", start);
})();
</script>
</body></html>
```

## 관련

- 쓰인 부품: [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md), [Breadcrumb](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Breadcrumb.md), [DataTable](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/DataTable.md), [TextField](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TextField.md), [Tag](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tag.md), [Pagination](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Pagination.md), [MetadataList](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/MetadataList.md), [InlineConfirm](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/InlineConfirm.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Toast](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toast.md), [Badge](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Badge.md)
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
