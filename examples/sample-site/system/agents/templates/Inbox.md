# Inbox

Cherrie 템플릿(화면 견본, 분류: 앱 틀, 밀도: `compact`). 폴더 · 메일 목록 · 읽기 창이 나란히 놓이는 세 칸 셸 견본이다. 좁은 화면에서는 목록과 읽기 창이 한 칸씩 보인다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=TemplateInbox>
- 원천: <https://yjun1806.github.io/armatura/components/TemplateInbox/README.md>, <https://yjun1806.github.io/armatura/components/TemplateInbox/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 이 템플릿 스타일로 만들기

1. 아래 「전체 마크업」을 새 HTML 파일로 저장한다. Cherrie 두 줄(`armatura.css`·`armatura.js`)은 공개 주소로 넣어 두었다.
2. 제품이면 두 줄을 「불러올 파일」의 이 템플릿 묶음 주소 두 줄(판 고정)로 바꾼다. 부품을 더 쓰면 그 부품까지 합친 묶음으로 바꾼다.
3. 바깥 틀은 그대로 둔다. 이 견본의 배치 부품은 [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md)이다.
4. 「화면 순서」의 자리마다 글과 데이터를 제품 것으로 바꿔 끼운다. 본문 글, 표·목록 행, `<script>` 안 데이터 배열이 바꿀 자리다.
5. 클래스 이름, `data-*`·`aria-*` 속성 이름과 키워드 값(`data-cherrie="…"`, `aria-expanded` 등), `<style>`의 배치 규칙은 바꾸지 않는다. 사람이 읽는 속성 값(`aria-label`, 오류 문구 `data-error-*`)은 제품 글로 바꾼다. 새 자리가 필요하면 아래 부품의 짝 문서에서 마크업을 옮긴다.
6. 쓰인 부품: [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [TextField](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TextField.md), [SegmentedControl](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SegmentedControl.md), [Text](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Text.md), [List](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/List.md), [Tooltip](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tooltip.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [StatusDot](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/StatusDot.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md), [EmptyState](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/EmptyState.md), [Heading](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Heading.md), [Tag](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tag.md), [Markdown](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Markdown.md), [Toast](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toast.md). 부품마다 짝 문서의 「하지 말 것」을 지킨다.
7. 「바꿔 쓸 때 지킬 것」과 「하지 말 것」을 지킨다.
8. 「끝나면 확인할 것」을 돈다.

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add TemplateInbox
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 템플릿이 쓰는 CSS 파일 44개(토큰 포함)와 스크립트 27개 · 아이콘 25개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 44.8KB · JS 약 69.9KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/app-shell.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/badge.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/calendar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/cluster.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/empty.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/heading.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/list.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/section-summary.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/section.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/sidebar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/status-dot.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/toast.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/archive.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-u-up-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-u-up-right.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-right.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/download-simple.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/eye-slash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/file.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/folder.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/funnel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/list.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/magnifying-glass.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/paperclip.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/pencil-simple.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/star.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/tray.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/03-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/04-date-util.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/app-shell.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/calendar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/drawer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/list.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/multi-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/segmented.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/sidebar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/toast.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/tooltip.min.js"></script>
```

이 묶음에 든 아이콘: `archive`, `arrow-down`, `arrow-left`, `arrow-u-up-left`, `arrow-u-up-right`, `caret-down`, `caret-left`, `caret-right`, `check`, `copy`, `download-simple`, `eye-slash`, `file`, `folder`, `funnel`, `list`, `magnifying-glass`, `paperclip`, `pencil-simple`, `plus`, `star`, `trash`, `tray`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `app-shell.css`, `avatar.css`, `badge.css`, `bottom-sheet.css`, `button.css`, `calendar.css`, `chart.css`, `chat.css`, `cluster.css`, `code-block.css`, `context-menu.css`, `diagram.css`, `dialog.css`, `drawer.css`, `empty.css`, `field.css`, `filter-bar.css`, `heading.css`, `icon.css`, `list.css`, `listbox.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `multi-select.css`, `prose.css`, `section-summary.css`, `section.css`, `segmented.css`, `select.css`, `sidebar.css`, `skeleton.css`, `spinner.css`, `status-dot.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `toast.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `00-core.js`, `01-icons.js`, `02-format.js`, `03-listbox.js`, `04-date-util.js`, `app-shell.js`, `bottom-sheet.js`, `calendar.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `filter-bar.js`, `list.js`, `mermaid-actions.js`, `mermaid.js`, `multi-select.js`, `segmented.js`, `select.js`, `sidebar.js`, `toast.js`, `tooltip.js`. 아이콘: `archive`, `arrow-down`, `arrow-left`, `arrow-u-up-left`, `arrow-u-up-right`, `caret-down`, `caret-left`, `caret-right`, `check`, `copy`, `download-simple`, `eye-slash`, `file`, `folder`, `funnel`, `list`, `magnifying-glass`, `paperclip`, `pencil-simple`, `plus`, `star`, `trash`, `tray`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 푸는 문제

- 목록을 훑다가 하나를 열어 읽고, 다시 목록으로 돌아오는 일을 화면 이동 없이 한다. 목록의 거르기·검색·스크롤 자리가 그대로 남는다.
- 넓은 화면은 폴더·목록·읽기 창 셋을 다 보이고, 좁은 화면은 한 번에 한 칸만 보인다. 같은 마크업이 폭만 보고 바뀐다.
- 행 하나를 자세히 보는 표 화면은 `TemplateListDetail`이다. 이 견본은 읽는 칸이 주인공인 화면(메일·알림·문의함)이다.

## 쓰는 부품

`AppShell`(`--rail`) · `SidebarNav` · `SegmentedControl` · `List`(`role="listbox"` 선택 목록, 카드 목록) · `Avatar` · `StatusDot`(`--key`, 안 읽음) · `Tooltip` · `Button` · `Heading` · `Text` · `Markdown`(`cherrie-prose`) · `Tag` · `Section` · `EmptyState`(`--compact`) · `Toast`(되돌리기) · `Drawer`(좁은 폭 메일함).

## 행동

- 목록은 `data-cherrie="list"` 선택 목록이다. ↑↓·Home·End로 옮기고 Enter·누름으로 고른다. `cherrie-list:select`의 `detail.value`(메일 id)로 읽기 창을 채우고 그 메일을 읽음으로 바꾼다. 안 읽은 수는 사이드바·보기 고르기에서 데이터로 다시 센다.
- 메일을 읽음으로 바꾸는 것은 그 메일이 읽기 창에 보일 때뿐이다. 넓은 폭은 처음에 맨 위 메일을 연 채로 시작한다. 좁은 폭은 목록만 보이므로 아무 메일도 열지 않는다.
- 보관·삭제는 목록에서 뺀다. 넓은 폭은 바로 다음(더 오래된) 메일을 연다. 좁은 폭은 목록으로 돌아가고 다음 메일을 열지 않는다. 포커스만 그 행에 두고 안 읽음은 그대로다. 확인 대화상자를 띄우지 않는다(`patterns.md` 「낙관적 갱신과 되돌리기」).
- 토스트의 「되돌리기」는 메일을 받은 시각 순서의 제자리에 넣는다. 지운 때의 배열 위치에 넣으면 둘을 보관하고 차례로 되돌릴 때 순서가 바뀐다. 되돌린 메일이 지금 보기·찾기에 걸러지면 보기를 「전체」로 돌리고 찾기를 비워 그 메일이 보이게 한다.
- 「안 읽음」 보기에서 0통이면 목록 자리에 빈 상태(「안 읽은 메일이 없습니다」)가 보인다. 찾기 결과가 없을 때와 고른 메일이 없을 때도 각자 빈 상태가 있다. 빈 상태 제목은 `h1` 바로 아래 단계인 `h2`다. 읽기 창의 이름은 연 메일의 제목이고(`aria-labelledby`), 메일이 없으면 「읽기 창」이다.
- 찾기: 넓은 폭은 상단 막대의 찾기 칸, 좁은 폭은 돋보기 단추(`aria-expanded`)가 여는 목록 칸의 찾기 줄이다. 두 칸은 같은 찾기 말을 나눠 쓴다. 찾기 줄에서 Esc를 누르면 줄이 닫히고 찾기가 풀리며 포커스가 돋보기 단추로 돌아간다.
- 별표는 `aria-pressed`와 채운 별 아이콘으로 켜짐을 함께 보인다.

## 바꿔 쓸 때 지킬 것

- 칸 머리는 상단 막대와 같은 `bar`(56px) 높이에 아래 선을 둔다. 두 칸의 머리 선이 한 줄로 이어진다.
- 읽기 창 본문은 `measure`에서 멈추고 창 가운데에 둔다. 넓은 창에서 왼쪽에 붙여 오른쪽만 비우지 않는다.
- 안 읽음 점(`--key`)은 화면에 몇 개만 나오는 표시다. 안 읽은 것이 많은 목록이면 점 대신 건수와 굵기로 나눈다.
- 목록 행 안에 단추를 넣지 않는다(`role="option"` 안에는 조작 요소가 들어가지 않는다). 행 동작은 읽기 창 머리에 둔다.
- 시각은 하루 안이면 「09:42」, 그보다 오래되면 「12월 3일」이다(`Cherrie.format.date`·`day`).

## 해야 할 것

README에 「해야 할 것」 절이 없다. 공통 규칙은 [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md)와 규칙 요약 <https://yjun1806.github.io/armatura/dist/AGENTS.armatura.md>를 따른다.

## 하지 말 것

- 좁은 화면에서 목록과 읽기 창을 억지로 나란히 두지 않는다. 두 칸 다 한 단어씩 꺾인다.
- 읽기 창을 목록 위에 뜨는 서랍으로 만들지 않는다. 목록을 가리고, 칸 사이를 오갈 때 포커스가 갇힌다.
- 보관·삭제마다 확인 대화상자를 띄우지 않는다. 되돌리기가 있는 토스트로 충분하다.

## 좁은 폭

- 사이트 밀도는 업무 화면인 `compact`다(`<html data-density="compact">`). 폴더·목록·칸 머리·도구 단추가 표·분석 견본과 같은 밀도다. 읽는 글(`pv-letter`)만 `data-density="regular"` 섬이라 본문 문단 간격과 글 줄이 글 화면의 값이다.
- 상단 막대의 단추는 768px 미만에서 아이콘 단추(보이는 40px, 누를 자리 44px)다. 상단 막대의 글자 단추는 좁은 폭에서도 32px라 「메일 쓰기」를 아이콘 단추로 바꾼다. 읽기 창 머리의 도구 단추는 보이는 크기가 32px이고 누를 자리는 `::after`로 44px다(`Button`).
- 1024px 이상: 사이드 240px | 목록 360~400px | 읽기 창. 768~1023px: 사이드가 아이콘 막대(64px)가 되고 두 칸은 그대로다.
- 목록 칸과 읽기 창을 담은 본문이 720px보다 좁으면(컨테이너 쿼리, 700·390px 화면) 한 칸씩 보인다. 처음은 목록이다(`data-view="list"`). 메일을 고르면 읽기 창으로 바뀌고(`data-view="read"`), 칸 머리에 「← 받은편지함」이 생긴다. 돌아오면 포커스가 방금 연 행으로 간다. 읽기 창으로 갈 때는 메일 제목으로 포커스가 간다.
- 768px 미만에서 사이드가 서랍으로 들어가고, 상단 막대의 찾기 칸은 돋보기 단추가 된다. 돋보기 단추는 목록 칸 머리 아래에 찾기 줄을 연다. 읽기 창을 보던 중이면 목록으로 돌아간 뒤 연다.
- 한 칸씩 보일 때 칸 머리와 목록 행의 글자는 상단 막대와 같은 쪽 여백선(390px에서 16px)에서 시작한다. 목록 폭이 360px 미만이면 받은 시각이 제목 아래 줄로 내려간다(`List`).

## 접근성

| 키 | 동작 |
| --- | --- |
| ↑ · ↓ · Home · End · Enter | ↑↓·Home·End로 옮기고 Enter·누름으로 고른다. |
| Esc | 찾기 줄에서 Esc를 누르면 줄이 닫히고 찾기가 풀리며 포커스가 돋보기 단추로 돌아간다. |

부품마다의 키와 낭독 규칙은 각 부품 짝 문서의 「접근성」에 있다. 공통 규칙은 [접근성](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/accessibility.md).

## 화면 순서 (왼쪽에서 오른쪽으로)

1. **앱 틀 사이드(폴더):** 받은편지함(안 읽은 수) · 별표 · 보낸편지함 · 임시 보관 · 보관함 · 휴지통, 아래 「라벨」 묶음.
2. **상단 막대:** 지금 폴더 이름(`h1`) · 찾기 칸 · 주 동작 「메일 쓰기」. 상단 막대가 768px 미만이면 찾기 칸은 돋보기 단추, 「메일 쓰기」는 연필 아이콘 주 단추가 된다.
3. **목록 칸(360~400px):** 칸 머리에 보기 고르기(전체 · 안 읽음 N)와 건수. 좁은 폭에서 돋보기 단추를 누르면 칸 머리 아래에 찾기 줄이 열린다. 아래 메일 행: 보낸 사람 머리글자 · 보낸 사람 · 제목 · 첨부 표시 · 안 읽음 점 · 받은 시각.
4. **읽기 창(남는 폭):** 칸 머리에 보관 · 삭제 · 안 읽음으로 표시 · 별표. 본문은 창 가운데 글 폭(`measure`) 한 열이다: 제목 · 보낸 사람 줄 · 라벨 · 본문 · 첨부 파일 · 답장 · 전달. 첨부 파일 행은 파일 이름 아래 줄에 크기(`cherrie-list__description`)를 두고, 내려받기 아이콘 단추를 행의 직접 자식으로 오른쪽에 둔다. `cherrie-list__actions`에 넣으면 390px에서 단추가 셋째 줄 왼쪽으로 내려가 행 오른쪽이 빈다.

## 쓰인 부품의 하지 말 것

부품마다 README 「하지 말 것」 항목의 첫 문장이다. 전문과 예시는 그 부품의 짝 문서에 있다.

### AppShell

- 본문 말고 `body`가 스크롤하게 하지 않는다.
- 서랍 안 사이드바에 데스크톱과 다른 항목을 두지 않는다.

### Cluster

- 줄 사이 간격과 칸 사이 간격을 따로 주려고 margin을 쓰지 않는다.
- 열이 맞아야 하는 표 모양에 쓰지 않는다.

### Section

- 제목 옆에 상태 색 배지를 건수 대신 쓰지 않는다.
- 누르지 않는 묶음을 카드로 감싸지 않는다.
- 보조 문장을 두 줄 넘게 쓰지 않는다.

### SidebarNav

- 항목마다 개수 배지를 달지 않는다.
- 하위 목록을 두 단계 넘게 겹치지 않는다.
- 선택 표시를 클래스로 따로 만들지 않는다.

### Button

- 「확인」「예」처럼 무슨 일인지 알 수 없는 글자를 쓰지 않는다.
- 꺼짐을 `opacity`로 흐리게 만들지 않는다.
- 글자 단추에 바탕이나 좌우 여백을 따로 주지 않는다.
- 아이콘 도구 단추(`cherrie-btn--ghost`)에 글자를 넣지 않는다.
- 위험 단추를 주 단추처럼 화면 곳곳에 쓰지 않는다.
- 키 단추를 목록의 행마다 두거나 한 화면에 둘 이상 두지 않는다.
- `div`나 `span`에 클릭을 달아 단추를 흉내 내지 않는다.
- 글자 없는 단추에 `aria-label`을 빼먹지 않는다.

### Icon

- 이모지를 아이콘 대신 쓰지 않는다.
- 다른 아이콘 세트를 섞지 않는다.
- 아이콘을 손으로 그리지 않는다.

### TextField

- 자리표시 글자(`placeholder`)로 label을 대신하지 않는다.
- 오류를 빨간 테두리만으로 알리지 않는다.
- 꺼진 칸을 `opacity`로 흐리지 않는다.
- 칸마다 `margin`으로 간격을 주지 않는다.

### SegmentedControl

- 칸마다 내용 패널을 달지 않는다.
- 아무것도 고르지 않은 상태를 만들지 않는다.
- 알약을 `width`로 움직이는 코드를 더하지 않는다.

### Text

- 연한 `--subtle`로 꼭 읽어야 할 문장을 쓰지 않는다.
- 새 글자 크기를 만들지 않는다.
- 화면마다 `toLocaleString`으로 날짜를 따로 짜지 않는다.

### Tooltip

- 툴팁 안에 단추·링크·입력 칸을 넣지 않는다.
- 꺼진 단추의 이유를 툴팁에만 두지 않는다.
- 눈에 띄게 하려고 오래 띄워 두지 않는다.

### Drawer

- 한 화면에서 끝나는 짧은 확인을 서랍에 담지 않는다.
- 4단 이상 쌓지 않는다.
- 머리 높이를 바꾸지 않는다.
- 서랍 위에 `Dialog`를 겹치지 않는다.

### StatusDot

- 상태가 아닌 분류(부서·종류)에 점 색을 쓰지 않는다.
- 끝난 것·꺼진 것에 맥박을 두지 않는다.
- 새 색을 만들지 않는다.

### Avatar

- 머리글자를 세 글자 이상 넣지 않는다.
- 상태 점을 장식으로 쓰지 않는다.
- 아바타를 눌러 동작하게 하려면 `button`으로 감싼다.

### EmptyState

- 「데이터가 없습니다」처럼 이유도 다음 동작도 없는 문구로 끝내지 않는다.
- 빈 상태 제목과 같은 말을 쪽 제목·쪽 머리 설명·바로 위 절 제목에 되풀이하지 않는다(쪽 제목 「아직 올린 글이 없습니다」 + 빈 상태 「첫 글을 준비하고 있습니다」).
- 오류를 비었음과 같은 모양으로 그리지 않는다.
- 일러스트나 이모지로 마크를 대신하지 않는다.
- 제목을 낫표(「」)로 시작하거나 낫표 뒤에 조사를 붙여 끝내지 않는다.

### Heading

- `cherrie-heading` 안에 배지·단추를 넣지 않는다.
- 모양이 마음에 든다는 이유로 태그 단계를 바꾸지 않는다.
- `display`·`display-lg`를 절 제목에 쓰지 않는다.

### Tag

- 태그에 상태 색을 입히지 않는다.
- 일반 태그를 눌러 동작하게 만들지 않는다.
- 긴 문장을 태그에 넣지 않는다.

### Markdown

- 글 묶음에 최대 폭을 따로 달아 본문 칸보다 좁게 자르지 않는다.
- **정화 없이 `innerHTML` 에 변환 결과를 넣지 않는다.** marked 는 HTML 을 걸러 주지 않아 스크립트가 그대로 실행될 수 있다.
- `render` 를 부르지 않고 `marked.parse` 결과를 직접 붙이지 않는다.

### Toast

- 읽어야만 하는 안내나 경고를 Toast에 넣지 않는다.
- 같은 결과를 토스트 여러 개로 반복하지 않는다.
- 토스트 안에 입력 칸이나 긴 글을 넣지 않는다.

## 전체 마크업

`components/TemplateInbox/preview.html` 그대로다. 미리보기용 `standalone.js` 한 줄만 Cherrie 두 줄로 바꾸고, 상대 주소를 공개 주소로 바꿨다. 그려진 모양: <https://yjun1806.github.io/armatura/components/TemplateInbox/preview.html>

```html
<!doctype html>
<html lang="ko" data-density="compact" data-cherrie-now="2026-12-07T10:00:00+09:00">
<head>
<meta charset="utf-8"><title>TemplateInbox — preview</title><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="https://yjun1806.github.io/armatura/dist/armatura.css">
<script src="https://yjun1806.github.io/armatura/dist/armatura.js"></script>
<style>
  body { margin: 0; padding: var(--cherrie-space-16); background: var(--cherrie-bg); }
  .pv-device { height: calc(100vh - 2 * var(--cherrie-space-16)); min-height: 560px; border: 1px solid var(--cherrie-border-strong); border-radius: var(--cherrie-radius-lg); overflow: hidden; }
  /* 세 칸 셸: 앱 틀 사이드(폴더) | 목록 | 읽기 창. 본문 상자는 여백 없이 두 칸에 넘기고, 칸마다 따로 스크롤한다 */
  /* 세 칸이 본문 칸 끝까지 쓰므로 상단 막대도 본문 폭 제한을 푼다(쪽 틀의 data-width="full"과 같은 값). 풀지 않으면 넓은 화면에서 막대 제목·검색만 가운데로 모인다 */
  .cherrie-app-shell:has(.pv-mail) { --_content: 100%; }
  .pv-main { container: pv-mail / inline-size; padding: 0; overflow: hidden; }
  .pv-mail { display: grid; grid-template-columns: minmax(360px, 400px) minmax(0, 1fr); height: 100%; min-height: 0; }
  .pv-pane { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
  .pv-list { border-right: 1px solid var(--cherrie-border); }
  .pv-scroll { flex: 1 1 0; min-height: 0; overflow-y: auto; }
  /* 칸 머리: 상단 막대와 같은 bar 높이에 아래 선. 두 칸 머리의 선이 한 줄로 이어진다 */
  .pv-head { display: flex; align-items: center; gap: var(--cherrie-gap-item); min-height: var(--cherrie-bar); padding: 0 var(--cherrie-pad-box-inline); border-bottom: 1px solid var(--cherrie-border); box-sizing: border-box; }
  .pv-head__end { margin-left: auto; }
  .pv-back { display: none; }
  /* 목록 행은 칸 끝에 붙은 구분선 목록이라 행 안쪽 여백을 칸 머리와 같은 선으로 되돌린다.
     상자 밖 구분선 목록은 기본으로 행 좌우·첫 행 위·끝 행 아래 여백이 0이라(글자를 절 제목에 맞춤), 그대로 두면 아바타와 시각이 칸 끝에 붙는다 */
  #ib-list .cherrie-list__row { padding: var(--cherrie-pad-row-block) var(--cherrie-pad-box-inline); }
  /* 좁은 폭의 찾기 줄: 돋보기 단추가 목록 칸 머리 아래에 연다. 넓은 폭은 상단 막대의 검색 칸을 쓰므로 숨는다 */
  .pv-find { padding: var(--cherrie-space-8) var(--cherrie-page-gutter); border-bottom: 1px solid var(--cherrie-border); }
  .pv-find[hidden] { display: none; }
  /* 「메일 쓰기」: 넓은 폭은 글자 단추, 상단 막대가 좁아지면(768px 미만) 검색처럼 아이콘 단추로 바꾼다.
     상단 막대의 글자 단추는 좁은 폭에서도 32px 라 누를 자리 44px 에 못 미치고, 아이콘 단추는 누를 영역이 44px 다 */
  .pv-compose-icon { display: none; }
  @container cherrie-app-shell (max-width: 767px) {
    .pv-compose-text { display: none; }
    .pv-compose-icon { display: inline-flex; }
  }
  @container cherrie-app-shell (min-width: 768px) { .pv-find { display: none; } }
  /* 읽는 글은 읽기 창 가운데의 measure 폭 한 열이다(창 안 좌우 여백이 같다) */
  .pv-letter { display: grid; gap: var(--cherrie-gap-section); max-width: var(--cherrie-measure); margin-inline: auto; padding: var(--cherrie-page-pad-top) var(--cherrie-page-gutter) var(--cherrie-page-pad-bottom); }
  .pv-letter__head { display: grid; gap: var(--cherrie-gap-block); }
  .pv-from { display: flex; align-items: center; gap: var(--cherrie-gap-item); min-width: 0; }
  .pv-from__who { display: grid; gap: var(--cherrie-space-2); min-width: 0; flex: 1; }
  /* 좁은 폭에서 칸을 바꿀 때 포커스를 옮기는 제목이다. 누르는 요소가 아니라 초점 링을 그리지 않는다 */
  .pv-letter h2:focus { outline: 0; }
  .pv-empty { display: grid; place-items: center; height: 100%; padding: var(--cherrie-page-gutter); box-sizing: border-box; }
  /* 좁은 폭(목록과 읽기 창이 나란히 들어가지 않을 때): 한 칸씩 보인다. 읽기 창에는 「받은편지함」으로 돌아가는 단추가 생긴다 */
  @container pv-mail (max-width: 719.98px) {
    .pv-mail { grid-template-columns: minmax(0, 1fr); }
    .pv-list { border-right: 0; }
    .pv-mail[data-view="list"] .pv-read, .pv-mail[data-view="read"] .pv-list { display: none; }
    .pv-back { display: inline-flex; }
    /* 칸 머리·목록 행 글자가 상단 막대와 같은 쪽 여백선(16)에서 시작한다 */
    .pv-head, #ib-list .cherrie-list__row { padding-inline: var(--cherrie-page-gutter); }
  }
</style></head>
<body class="cherrie-root">
<div class="pv-device">
<div class="cherrie-app-shell cherrie-app-shell--rail" data-cherrie="app-shell">
  <a class="cherrie-app-shell__skip" href="#ib-main">본문으로 건너뛰기</a>
  <div class="cherrie-app-shell__grid">
    <div class="cherrie-app-shell__side">
      <nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="메일함">
        <p class="cherrie-sidebar__brand">팀 메일</p>
        <div class="cherrie-sidebar__group">
          <ul class="cherrie-sidebar__list" data-folders></ul>
        </div>
        <div class="cherrie-sidebar__group">
          <p class="cherrie-sidebar__group-title">라벨</p>
          <ul class="cherrie-sidebar__list" data-labels></ul>
        </div>
      </nav>
    </div>
    <header class="cherrie-app-shell__top">
      <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-app-shell__menu" data-cherrie-open="ib-nav" aria-label="메일함 열기" aria-haspopup="dialog"><i class="cherrie-icon" data-icon="list"></i></button>
      <h1 class="cherrie-app-shell__title">받은편지함</h1>
      <div class="cherrie-app-shell__spacer"></div>
      <div class="cherrie-input-wrap cherrie-app-shell__search"><i class="cherrie-icon" data-icon="magnifying-glass"></i><input class="cherrie-input cherrie-input--sm" type="search" id="ib-search" placeholder="보낸 사람·제목으로 찾기" aria-label="메일 검색"></div>
      <div class="cherrie-app-shell__actions">
        <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-app-shell__search-icon" aria-label="메일 찾기" aria-expanded="false" aria-controls="ib-find" id="ib-search-open"><i class="cherrie-icon" data-icon="magnifying-glass"></i></button>
        <button type="button" class="cherrie-btn cherrie-btn--primary pv-compose-text" data-compose><i class="cherrie-icon" data-icon="pencil-simple"></i>메일 쓰기</button>
        <button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--icon pv-compose-icon" data-compose aria-label="메일 쓰기"><i class="cherrie-icon" data-icon="pencil-simple"></i></button>
      </div>
    </header>
    <main class="cherrie-app-shell__main pv-main" id="ib-main" tabindex="-1">
      <div class="pv-mail" id="ib-mail" data-view="list">
        <section class="pv-pane pv-list" aria-label="받은 메일 목록">
          <div class="pv-head">
            <div class="cherrie-segmented cherrie-segmented--sm" data-cherrie="segmented" role="radiogroup" aria-label="보기" id="ib-filter">
              <span class="cherrie-segmented__thumb" aria-hidden="true"></span>
              <label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="ib-filter" value="all" checked><span>전체</span></label>
              <label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="ib-filter" value="unread"><span>안 읽음 <span id="ib-unread-n"></span></span></label>
            </div>
            <span class="cherrie-text cherrie-text--sm cherrie-text--muted pv-head__end" id="ib-count" aria-live="polite"></span>
          </div>
          <div class="pv-find" id="ib-find" hidden>
            <div class="cherrie-input-wrap"><i class="cherrie-icon" data-icon="magnifying-glass"></i><input class="cherrie-input" type="search" id="ib-search-narrow" placeholder="보낸 사람·제목으로 찾기" aria-label="메일 검색"></div>
          </div>
          <div class="pv-scroll">
            <div class="cherrie-list cherrie-list--divided" data-cherrie="list" role="listbox" aria-label="받은 메일" id="ib-list"></div>
            <div class="pv-empty" id="ib-list-empty" hidden></div>
          </div>
        </section>
        <section class="pv-pane pv-read" aria-label="읽기 창" id="ib-read">
          <div class="pv-head">
            <button type="button" class="cherrie-btn cherrie-btn--text pv-back" id="ib-back"><i class="cherrie-icon" data-icon="arrow-left"></i>받은편지함</button>
            <div class="cherrie-cluster cherrie-cluster--4 pv-head__end" role="group" aria-label="메일 동작" id="ib-tools">
              <span class="cherrie-tooltip-anchor" data-cherrie="tooltip"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-act="archive" aria-label="보관" aria-describedby="ib-tip-archive"><i class="cherrie-icon" data-icon="archive"></i></button><span class="cherrie-tooltip" data-side="bottom" id="ib-tip-archive" role="tooltip">보관</span></span>
              <span class="cherrie-tooltip-anchor" data-cherrie="tooltip"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-act="trash" aria-label="삭제" aria-describedby="ib-tip-trash"><i class="cherrie-icon" data-icon="trash"></i></button><span class="cherrie-tooltip" data-side="bottom" id="ib-tip-trash" role="tooltip">삭제</span></span>
              <span class="cherrie-tooltip-anchor" data-cherrie="tooltip"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-act="unread" aria-label="안 읽음으로 표시" aria-describedby="ib-tip-unread"><i class="cherrie-icon" data-icon="eye-slash"></i></button><span class="cherrie-tooltip" data-side="bottom" id="ib-tip-unread" role="tooltip">안 읽음으로 표시</span></span>
              <span class="cherrie-tooltip-anchor" data-cherrie="tooltip"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-act="star" aria-label="별표" aria-pressed="false" aria-describedby="ib-tip-star"><i class="cherrie-icon" data-icon="star"></i></button><span class="cherrie-tooltip" data-side="bottom" id="ib-tip-star" role="tooltip">별표</span></span>
            </div>
          </div>
          <div class="pv-scroll" id="ib-body"></div>
        </section>
      </div>
    </main>
  </div>

  <dialog class="cherrie-overlay cherrie-overlay--drawer cherrie-app-shell__drawer" id="ib-nav" data-cherrie="drawer" aria-label="메일함">
    <section class="cherrie-drawer cherrie-drawer--left">
      <div class="cherrie-drawer__head"><h2 class="cherrie-drawer__title">팀 메일</h2><button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="메일함 닫기"><i class="cherrie-icon" data-icon="x"></i></button></div>
      <div class="cherrie-drawer__body">
        <nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="메일함">
          <div class="cherrie-sidebar__group"><ul class="cherrie-sidebar__list" data-folders></ul></div>
          <div class="cherrie-sidebar__group"><p class="cherrie-sidebar__group-title">라벨</p><ul class="cherrie-sidebar__list" data-labels></ul></div>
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
    const now = Cherrie.now().getTime();
    const MIN = 60000, HOUR = 3600000, DAY = 86400000;

    /* 고정 데이터. 사람 이름과 회사는 지어낸 예시다(example.com 주소) */
    const MAIL = [
      { id: "m1", from: "이서준", addr: "seojun.lee@example.com", at: now - 18 * MIN, unread: true, label: "정산",
        subject: "12월 정산 자료 확인 부탁드립니다",
        body: ["안녕하세요, 재무팀 이서준입니다.", "12월 부서별 비용 정산 자료를 첨부했습니다. 출장비와 소모품 항목이 11월보다 늘어서, 영수증이 빠진 건이 있는지 한 번 봐 주시면 좋겠습니다.", "12월 12일 금요일까지 회신 주시면 그 주에 마감하겠습니다."],
        files: [["12월-부서별-정산.xlsx", 253952], ["영수증-누락-목록.pdf", 88064]] },
      { id: "m2", from: "박지우", addr: "jiwoo.park@example.com", at: now - 1 * HOUR - 4 * MIN, unread: true, label: "결재",
        subject: "디자인 검토 회의를 목요일 오후 3시로 옮깁니다",
        body: ["목요일 오전에 외부 일정이 생겨 디자인 검토 회의를 같은 날 오후 3시로 옮깁니다.", "회의실은 그대로 4층 큰 회의실이고, 검토할 화면 목록은 회의 전날까지 공유 문서에 올려 두겠습니다."], files: [] },
      { id: "m3", from: "최민재", addr: "minjae.choi@example.com", at: now - 2 * HOUR - 40 * MIN, unread: true, label: "채용",
        subject: "다음 주 입사자 장비 신청",
        body: ["다음 주 월요일에 입사하는 두 분의 노트북과 모니터를 신청했습니다.", "계정 발급은 입사 당일 오전에 끝나도록 보안팀에 요청해 두었습니다. 자리 배치만 정해 주시면 장비를 미리 설치하겠습니다."], files: [] },
      { id: "m4", from: "정다은", addr: "daeun.jung@example.com", at: now - 1 * DAY - 3 * HOUR, unread: false, label: "",
        subject: "고객 문의 답변 초안 검토",
        body: ["지난주 들어온 환불 문의 세 건의 답변 초안을 정리했습니다.", "두 건은 규정대로 환불이 가능하고, 한 건은 사용 기간이 지나 부분 환불만 됩니다. 문장이 너무 딱딱하지 않은지 봐 주세요."],
        files: [["환불-문의-답변-초안.docx", 41984]] },
      { id: "m5", from: "한유진", addr: "yujin.han@example.com", at: now - 2 * DAY - 5 * HOUR, unread: false, label: "",
        subject: "연말 휴무 일정 안내",
        body: ["12월 31일부터 1월 2일까지 사무실을 닫습니다.", "그 사이 긴급 연락은 당번표에 적힌 담당자에게 해 주세요. 당번표는 공용 드라이브의 「운영」 폴더에 있습니다."], files: [] },
      { id: "m6", from: "오세훈", addr: "sehoon.oh@example.com", at: now - 3 * DAY - 2 * HOUR, unread: false, label: "결재",
        subject: "사무용품 견적서 보내드립니다",
        body: ["요청하신 사무용품 견적서를 보내드립니다.", "복사용지와 토너는 지난 분기 단가 그대로이고, 의자 열 개는 납기가 2주 걸립니다. 결재가 나면 바로 주문하겠습니다."],
        files: [["견적서-사무용품-12월.pdf", 132096]] },
      { id: "m7", from: "윤서아", addr: "seoa.yoon@example.com", at: now - 5 * DAY - 6 * HOUR, unread: false, label: "",
        subject: "보안 교육 수강 안내",
        body: ["올해 보안 교육을 아직 듣지 않은 분께 보내는 안내입니다.", "교육은 30분짜리 영상 하나이고, 12월 19일까지 들으면 됩니다. 수강하면 이 안내는 더 오지 않습니다."], files: [] },
      { id: "m8", from: "장도현", addr: "dohyun.jang@example.com", at: now - 8 * DAY - 1 * HOUR, unread: false, label: "채용",
        subject: "면접 일정표 공유",
        body: ["다음 주 면접 일정표를 공유합니다.", "한 분은 화상 면접을 원하셔서 링크를 따로 보내 드렸습니다. 면접관 배정이 바뀌면 이 메일에 답장으로 알려 주세요."],
        files: [["면접-일정표.xlsx", 19456]] },
    ];
    const FOLDERS = [["inbox", "받은편지함", "tray"], ["star", "별표", "star"], ["sent", "보낸편지함", "export"], ["draft", "임시 보관", "file-text"], ["archive", "보관함", "archive"], ["trash", "휴지통", "trash"]];
    const LABELS = ["결재", "정산", "채용"];

    let mail = MAIL.map(m => ({ ...m, starred: false }));
    let current = null;
    let filter = "all";
    let query = "";

    const box = document.getElementById("ib-mail");
    const list = document.getElementById("ib-list");
    const body = document.getElementById("ib-body");
    const tools = document.getElementById("ib-tools");
    const read = document.getElementById("ib-read");
    const filterEl = document.getElementById("ib-filter");
    const searchWide = document.getElementById("ib-search");
    const searchNarrow = document.getElementById("ib-search-narrow");
    const find = document.getElementById("ib-find");
    const findOpen = document.getElementById("ib-search-open");
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    /* 하루 안은 시:분, 그보다 오래되면 「12월 3일」 */
    function when(t) { return now - t < DAY && new Date(t).getDate() === new Date(now).getDate() ? F.date(t, "time") : F.day(t); }
    function unreadCount() { return mail.filter(m => m.unread).length; }
    function visible() {
      const q = query.trim();
      return mail.filter(m => (filter === "all" || m.unread) && (!q || m.from.includes(q) || m.subject.includes(q)));
    }
    function narrow() { return getComputedStyle(document.getElementById("ib-back")).display !== "none"; }

    /* 사이드바 두 벌(넓은 화면·서랍)을 같은 데이터로 그린다. 안 읽은 수는 데이터에서 센다 */
    function drawFolders() {
      const n = unreadCount();
      const items = FOLDERS.map(f => `<li><a class="cherrie-sidebar__item" href="#"${f[0] === "inbox" ? ' aria-current="page"' : ""}><i class="cherrie-icon" data-icon="${f[2]}"${f[0] === "inbox" ? ' data-weight="fill"' : ""}></i><span class="cherrie-sidebar__label">${f[1]}</span>${f[0] === "inbox" && n ? `<span class="cherrie-sidebar__count">${n}</span>` : ""}</a></li>`).join("");
      const labels = LABELS.map(l => `<li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="folder"></i><span class="cherrie-sidebar__label">${l}</span><span class="cherrie-sidebar__count">${mail.filter(m => m.label === l).length}</span></a></li>`).join("");
      document.querySelectorAll("[data-folders]").forEach(ul => { ul.innerHTML = items; });
      document.querySelectorAll("[data-labels]").forEach(ul => { ul.innerHTML = labels; });
      document.getElementById("ib-unread-n").textContent = F.number(n);
    }

    function meta(m) {
      return `${m.files.length ? '<i class="cherrie-icon" data-icon="paperclip" aria-label="첨부 있음"></i>' : ""}${m.unread ? '<span class="cherrie-status-dot cherrie-status-dot--key cherrie-status-dot--sm" role="img" aria-label="안 읽음"></span>' : ""}${when(m.at)}`;
    }
    function row(m) {
      return `<div class="cherrie-list__row" role="option" aria-selected="${current === m.id}" tabindex="-1" data-value="${m.id}">`
        + `<span class="cherrie-list__leading"><span class="cherrie-avatar" aria-hidden="true">${esc(m.from.slice(0, 1))}</span></span>`
        + `<span class="cherrie-list__body"><span class="cherrie-list__title cherrie-list__title--truncate">${esc(m.from)}</span>`
        + `<span class="cherrie-list__description cherrie-list__description--truncate">${esc(m.subject)}</span></span>`
        + `<span class="cherrie-list__meta">${meta(m)}</span></div>`;
    }
    /* 목록은 거르기·찾기·보관처럼 보이는 메일 묶음이 바뀔 때만 다시 그린다. 메일을 열 때는 그 행만 고친다(포커스가 행에 남는다).
       선택 목록의 Tab 정지점은 하나다: 고른 행, 없으면 첫 행 */
    function drawList() {
      const shown = visible();
      list.innerHTML = shown.map(row).join("");
      const stop = list.querySelector('[aria-selected="true"]') || list.querySelector('[role="option"]');
      if (stop) stop.tabIndex = 0;
      const empty = document.getElementById("ib-list-empty");
      empty.hidden = shown.length > 0;
      list.hidden = !shown.length;
      if (!shown.length) empty.innerHTML = `<section class="cherrie-empty cherrie-empty--compact"><div class="cherrie-empty__mark"><i class="cherrie-icon" data-icon="tray"></i></div><h2 class="cherrie-empty__title">${query ? "찾는 메일이 없습니다" : filter === "unread" ? "안 읽은 메일이 없습니다" : "받은 메일이 없습니다"}</h2><p class="cherrie-empty__text">${query ? "보낸 사람 이름이나 제목의 다른 낱말로 찾아 보세요." : "새 메일이 오면 여기에 보입니다."}</p></section>`;
      document.getElementById("ib-count").textContent = `${F.number(shown.length)}통`;
    }
    function refreshRow(m) {
      const r = list.querySelector(`[data-value="${m.id}"]`);
      if (!r) return;
      r.querySelector(".cherrie-list__meta").innerHTML = meta(m);
      list.querySelectorAll('[role="option"]').forEach(o => { o.setAttribute("aria-selected", String(o === r && current === m.id)); o.tabIndex = o === r ? 0 : -1; });
    }

    /* 별표는 눌림(aria-pressed)과 채운 별 아이콘으로 함께 보인다 */
    function setStar(b, on) {
      b.setAttribute("aria-pressed", String(on));
      b.innerHTML = `<i class="cherrie-icon" data-icon="star"${on ? ' data-weight="fill"' : ""}></i>`;
    }
    /* 읽기 창의 이름은 연 메일의 제목이다. 메일이 없으면 「읽기 창」이고, 빈 상태 제목은 h1 바로 아래 단계인 h2 다 */
    function drawRead() {
      const m = mail.find(x => x.id === current);
      tools.hidden = !m;
      if (!m) {
        read.removeAttribute("aria-labelledby");
        body.innerHTML = `<div class="pv-empty"><section class="cherrie-empty cherrie-empty--compact"><div class="cherrie-empty__mark"><i class="cherrie-icon" data-icon="tray"></i></div><h2 class="cherrie-empty__title">고른 메일이 없습니다</h2><p class="cherrie-empty__text">왼쪽 목록에서 메일을 고르면 여기에 내용이 보입니다.</p></section></div>`;
        return;
      }
      read.setAttribute("aria-labelledby", "ib-subject");
      setStar(tools.querySelector('[data-act="star"]'), m.starred);
      const files = m.files.length ? `<section class="cherrie-section" aria-labelledby="ib-files-t"><div class="cherrie-section__header"><h3 class="cherrie-section__title" id="ib-files-t">첨부 파일 <span class="cherrie-section__count">${m.files.length}</span></h3></div><ul class="cherrie-list cherrie-list--card cherrie-list--divided" data-bleed="off">${m.files.map(f => `<li><div class="cherrie-list__row"><span class="cherrie-list__leading"><i class="cherrie-icon" data-icon="file"></i></span><span class="cherrie-list__body"><span class="cherrie-list__title">${esc(f[0])}</span><span class="cherrie-list__description">${F.bytes(f[1])}</span></span><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="${esc(f[0])} 내려받기" data-download><i class="cherrie-icon" data-icon="download-simple"></i></button></div></li>`).join("")}</ul></section>` : "";
      body.innerHTML = `<article class="pv-letter" data-density="regular">`
        + `<header class="pv-letter__head"><h2 class="cherrie-heading cherrie-heading--2" id="ib-subject" tabindex="-1">${esc(m.subject)}</h2>`
        + `<div class="pv-from"><span class="cherrie-avatar cherrie-avatar--lg" aria-hidden="true">${esc(m.from.slice(0, 1))}</span><span class="pv-from__who"><span class="cherrie-text cherrie-text--strong">${esc(m.from)}</span><span class="cherrie-text cherrie-text--sm cherrie-text--muted">${esc(m.addr)}</span></span><span class="cherrie-text cherrie-text--sm cherrie-text--muted">${F.date(m.at)}</span></div>`
        + `${m.label ? `<div><span class="cherrie-tag">${esc(m.label)}</span></div>` : ""}</header>`
        + `<div class="cherrie-prose">${m.body.map(p => `<p>${esc(p)}</p>`).join("")}</div>`
        + files
        + `<div class="cherrie-cluster cherrie-cluster--8"><button type="button" class="cherrie-btn cherrie-btn--secondary" data-reply="reply"><i class="cherrie-icon" data-icon="arrow-u-up-left"></i>답장</button><button type="button" class="cherrie-btn cherrie-btn--secondary" data-reply="forward"><i class="cherrie-icon" data-icon="arrow-u-up-right"></i>전달</button></div>`
        + `</article>`;
      body.scrollTop = 0;
    }

    /* 메일을 열면 읽음이 된다. 읽음으로 바꾸는 것은 사람이 그 메일을 화면에서 볼 때뿐이다 */
    function open(id, focus) {
      const m = mail.find(x => x.id === id);
      if (!m) return;
      current = id;
      m.unread = false;
      drawFolders(); refreshRow(m); drawRead();
      box.setAttribute("data-view", "read");
      if (focus && narrow()) document.getElementById("ib-subject").focus();
    }
    function focusRow(id) {
      const r = list.querySelector(`[data-value="${id}"]`) || list.querySelector('[role="option"]');
      if (!r) return;
      list.querySelectorAll('[role="option"]').forEach(o => { o.tabIndex = o === r ? 0 : -1; });
      r.focus();
    }
    function back() {
      box.setAttribute("data-view", "list");
      focusRow(current);
    }

    /* 보관·삭제는 목록에서 뺀다. 넓은 폭은 읽기 창이 보이므로 다음(더 오래된) 메일을 열어 읽음으로 바꾼다.
       좁은 폭은 목록으로 돌아가고 다음 메일은 열지 않는다 — 보지 않은 메일을 읽음으로 바꾸지 않고, 포커스만 그 행에 둔다.
       토스트의 「되돌리기」는 받은 시각 순서의 제자리에 넣는다(지운 때의 배열 위치가 아니라). 둘을 차례로 되돌려도 순서가 그대로다 */
    function remove(kind) {
      const gone = mail.find(x => x.id === current);
      if (!gone) return;
      mail = mail.filter(x => x !== gone);
      const shown = visible();
      const next = shown.find(x => x.at < gone.at) || shown[shown.length - 1];
      if (narrow()) {
        current = null;
        drawFolders(); drawList(); drawRead();
        box.setAttribute("data-view", "list");
        if (next) focusRow(next.id);
      } else {
        current = null;
        drawFolders(); drawList();
        if (next) open(next.id, false); else drawRead();
      }
      Cherrie.toast.show({ tone: "success", title: kind === "archive" ? "보관함으로 옮겼습니다" : "휴지통으로 옮겼습니다",
        action: { label: "되돌리기", onClick: () => restore(gone) } });
    }
    function restore(gone) {
      if (mail.some(x => x.id === gone.id)) return;
      mail = mail.concat([gone]).sort((a, b) => b.at - a.at);
      /* 되돌린 메일이 지금 거르기·찾기에 걸러지면(안 읽음 보기에서 읽은 메일을 되돌린 경우 등) 보이도록 「전체」로 돌리고 찾기를 비운다 */
      if (!visible().includes(gone)) {
        filter = "all";
        Cherrie.segmented.set(filterEl, "all");
        setQuery("");
      }
      if (narrow()) {
        drawFolders(); drawList();
        focusRow(gone.id);
      } else {
        current = gone.id;
        drawFolders(); drawList(); drawRead();
      }
    }

    /* 찾기: 넓은 폭은 상단 막대의 검색 칸, 좁은 폭은 돋보기 단추가 여는 목록 칸의 찾기 줄이다. 두 칸은 같은 찾기 말을 나눠 쓴다 */
    function setQuery(q) {
      query = q;
      if (searchWide.value !== q) searchWide.value = q;
      if (searchNarrow.value !== q) searchNarrow.value = q;
      drawList();
    }
    function setFind(on) {
      find.hidden = !on;
      findOpen.setAttribute("aria-expanded", String(on));
      if (on) {
        if (box.getAttribute("data-view") === "read") box.setAttribute("data-view", "list");
        searchNarrow.focus();
      } else {
        if (query) setQuery("");
        findOpen.focus();
      }
    }

    list.addEventListener("cherrie-list:select", e => { open(e.detail.value, true); });
    document.getElementById("ib-back").addEventListener("click", back);
    tools.addEventListener("click", e => {
      const b = e.target.closest("[data-act]");
      const m = mail.find(x => x.id === current);
      if (!b || !m) return;
      const act = b.getAttribute("data-act");
      if (act === "archive" || act === "trash") remove(act);
      if (act === "unread") { m.unread = true; drawFolders(); refreshRow(m); Cherrie.toast.show({ title: "안 읽음으로 표시했습니다" }); }
      if (act === "star") { m.starred = !m.starred; setStar(b, m.starred); }
    });
    body.addEventListener("click", e => {
      const r = e.target.closest("[data-reply]");
      if (r) Cherrie.toast.show({ title: r.getAttribute("data-reply") === "reply" ? "답장 쓰기 화면은 이 견본에 없습니다" : "전달 화면은 이 견본에 없습니다" });
      if (e.target.closest("[data-download]")) Cherrie.toast.show({ tone: "success", title: "내려받기를 시작했습니다" });
    });
    filterEl.addEventListener("cherrie-segmented:change", e => { filter = e.detail.value; drawList(); });
    searchWide.addEventListener("input", e => { setQuery(e.target.value); });
    searchNarrow.addEventListener("input", e => { setQuery(e.target.value); });
    searchNarrow.addEventListener("keydown", e => { if (e.key === "Escape") { e.preventDefault(); setFind(false); } });
    findOpen.addEventListener("click", () => { setFind(find.hidden); });
    document.querySelectorAll("[data-compose]").forEach(b => b.addEventListener("click", () => { Cherrie.toast.show({ title: "메일 쓰기 화면은 이 견본에 없습니다" }); }));

    /* 처음: 넓은 폭은 맨 위 메일을 연 채로 시작한다(읽기 창에 보이므로 읽음). 좁은 폭은 목록 칸만 보이므로 아무 메일도 열지 않는다 */
    drawFolders(); drawList();
    if (narrow()) drawRead();
    else { open(mail[0].id, false); box.setAttribute("data-view", "list"); }
  }
  if (window.Cherrie && document.readyState !== "loading") start(); else window.addEventListener("DOMContentLoaded", start);
})();
</script>
</body></html>
```

## 관련

- 쓰인 부품: [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [TextField](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TextField.md), [SegmentedControl](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SegmentedControl.md), [Text](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Text.md), [List](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/List.md), [Tooltip](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tooltip.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [StatusDot](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/StatusDot.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md), [EmptyState](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/EmptyState.md), [Heading](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Heading.md), [Tag](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tag.md), [Markdown](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Markdown.md), [Toast](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toast.md)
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
