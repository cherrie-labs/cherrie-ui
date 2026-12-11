# Editor

Cherrie 템플릿(화면 견본, 분류: 도구, 밀도: `compact`). 왼쪽 레이어 나무, 가운데 캔버스, 오른쪽 속성 패널, 위 도구 막대로 이루어진 디자인·문서 편집기 견본이다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=TemplateEditor>
- 원천: <https://yjun1806.github.io/armatura/components/TemplateEditor/README.md>, <https://yjun1806.github.io/armatura/components/TemplateEditor/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 이 템플릿 스타일로 만들기

1. 아래 「전체 마크업」을 새 HTML 파일로 저장한다. Cherrie 두 줄(`armatura.css`·`armatura.js`)은 공개 주소로 넣어 두었다.
2. 제품이면 두 줄을 「불러올 파일」의 이 템플릿 묶음 주소 두 줄(판 고정)로 바꾼다. 부품을 더 쓰면 그 부품까지 합친 묶음으로 바꾼다.
3. 바깥 틀은 그대로 둔다. 이 견본의 배치 부품은 [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md)이다.
4. 「화면 순서」의 자리마다 글과 데이터를 제품 것으로 바꿔 끼운다. 본문 글, 표·목록 행, `<script>` 안 데이터 배열이 바꿀 자리다.
5. 클래스 이름, `data-*`·`aria-*` 속성 이름과 키워드 값(`data-cherrie="…"`, `aria-expanded` 등), `<style>`의 배치 규칙은 바꾸지 않는다. 사람이 읽는 속성 값(`aria-label`, 오류 문구 `data-error-*`)은 제품 글로 바꾼다. 새 자리가 필요하면 아래 부품의 짝 문서에서 마크업을 옮긴다.
6. 쓰인 부품: [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [TreeList](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TreeList.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md), [Toolbar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toolbar.md), [ToggleGroup](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ToggleGroup.md), [ToggleButton](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ToggleButton.md), [TextField](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TextField.md), [Text](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Text.md), [Select](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Select.md), [SegmentedControl](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SegmentedControl.md), [Slider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Slider.md), [Switch](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Switch.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Toast](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toast.md). 부품마다 짝 문서의 「하지 말 것」을 지킨다.
7. 「바꿔 쓸 때 지킬 것」과 「하지 말 것」을 지킨다.
8. 「끝나면 확인할 것」을 돈다.

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add TemplateEditor
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 템플릿이 쓰는 CSS 파일 41개(토큰 포함)와 스크립트 31개 · 아이콘 24개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 40.7KB · JS 약 97.7KB다(전체 압축판은 CSS 42.4KB · JS 167.7KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/app-shell.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/check.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/copy-button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/example.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/page.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/section-summary.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/section.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/sidebar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/slider.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/switch.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/toast.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/toggle-button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/toggle-group.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/toolbar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tree-list.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-clockwise.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-counter-clockwise.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/bounding-box.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-right.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/cursor-click.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/export.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/file.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/image.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/list.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/magnifying-glass-minus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/magnifying-glass-plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/shapes.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/sidebar-simple.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/stack.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/text-aa.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/text-align-center.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/text-align-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/text-align-right.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/example.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-runtime.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-stack.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-app-shell.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chat-panel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-float.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-composer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-menu.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-copy-button.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-segmented.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-slider.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-toast.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-toggle-button.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-toggle-group.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-toolbar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-tree-list.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-start.min.js"></script>
```

이 묶음에 든 아이콘: `arrow-clockwise`, `arrow-counter-clockwise`, `bounding-box`, `caret-down`, `caret-right`, `check`, `copy`, `cursor-click`, `export`, `file`, `image`, `list`, `magnifying-glass-minus`, `magnifying-glass-plus`, `shapes`, `sidebar-simple`, `stack`, `text-aa`, `text-align-center`, `text-align-left`, `text-align-right`, `trash`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `app-shell.css`, `avatar.css`, `bottom-sheet.css`, `button.css`, `chart.css`, `chat.css`, `check.css`, `code-block.css`, `context-menu.css`, `copy-button.css`, `diagram.css`, `dialog.css`, `drawer.css`, `example.css`, `field.css`, `icon.css`, `menu.css`, `mermaid.css`, `page.css`, `prose.css`, `section-summary.css`, `section.css`, `segmented.css`, `select.css`, `sidebar.css`, `skeleton.css`, `slider.css`, `switch.css`, `table.css`, `tabs.css`, `text.css`, `toast.css`, `toggle-button.css`, `toggle-group.css`, `toolbar.css`, `tooltip.css`, `tree-list.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `chart.js`, `chat.js`, `code-block.js`, `diagram-render.js`, `example.js`, `h-app-shell.js`, `h-bottom-sheet.js`, `h-chart.js`, `h-chat-panel.js`, `h-chat.js`, `h-composer.js`, `h-copy-button.js`, `h-dialog.js`, `h-float.js`, `h-listbox.js`, `h-menu.js`, `h-runtime.js`, `h-segmented.js`, `h-select.js`, `h-slider.js`, `h-stack.js`, `h-start.js`, `h-toast.js`, `h-toggle-button.js`, `h-toggle-group.js`, `h-toolbar.js`, `h-tree-list.js`, `mermaid.js`. 아이콘: `arrow-clockwise`, `arrow-counter-clockwise`, `bounding-box`, `caret-down`, `caret-right`, `check`, `copy`, `cursor-click`, `export`, `file`, `image`, `list`, `magnifying-glass-minus`, `magnifying-glass-plus`, `shapes`, `sidebar-simple`, `stack`, `text-aa`, `text-align-center`, `text-align-left`, `text-align-right`, `trash`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 푸는 문제

- 판 위의 요소 하나를 골라 자리·크기·글자를 고치는 흐름이다. 고르는 길은 둘(나무의 행, 판 위 요소)이고, 고친 값은 그 자리에서 판에 반영된다.
- 판은 화면 크기와 상관없이 같은 비율로 보인다. 자리와 크기는 판 단위(폭 420)로 적어, 배율을 바꿔도 숫자가 바뀌지 않는다.

## 화면 순서

1. **앱 틀 사이드(`AppShell` + `SidebarNav`):** 위에 「판」 목록(같은 행사의 다른 크기 판), 아래에 「레이어」 나무(`TreeList`). 묶음(머리·안내)은 펼쳐 두고, 고른 레이어는 사이드바의 흰 알약으로 보인다.
2. **상단 막대:** 문서 이름(`h1`) · 함께 편집하는 사람(`Avatar` 겹침) · 속성 패널 여닫기 · 주 동작 「내보내기」 하나.
3. **캔버스:** 가운데 도구 막대(`Toolbar`: 그리기 도구 `ToggleGroup` · 되돌리기 · 배율)와 그 아래 판. 판은 캔버스 가운데에 놓이고, 「화면에 맞추기」면 캔버스 높이와 폭 안에 다 들어온다. 고른 레이어에 키 색 2px 윤곽이 생긴다.
4. **속성 패널(`AppShell` 상세 칸):** 머리에 고른 레이어 이름. 「자리와 크기」(두 열 입력 칸) · 「글자」(내용 · 굵기 `Select` · 크기 · 정렬 `SegmentedControl --block`) · 「보이기」(불투명도 `Slider` · 숨기기·잠그기 `Switch`). 글자가 아닌 레이어는 「글자」 절을 숨긴다.

## 쓰는 부품

`AppShell`(사이드 · 상단 막대 · 상세 칸 · 서랍) · `SidebarNav` · `TreeList` · `Toolbar` · `ToggleGroup` · `Button` · `Avatar` · `Section` · `TextField` · `Select` · `SegmentedControl` · `Slider` · `Switch` · `Toast`.

## 행동

- 나무의 행이나 판 위 요소를 누르면 그 레이어를 고른다. 나무 두 벌(사이드와 서랍)의 선택, 판 윤곽, 속성 패널이 함께 바뀐다(`cherrie-tree-list:select`). 잠긴 레이어(바탕)는 판에서 눌러도 골라지지 않고 나무에서만 고른다.
- 묶음 행(포스터 A3 · 머리 · 안내)은 레이어가 아니라 고를 수 없다. 누르면 펼치거나 접고, 나무 선택은 앞서 고른 레이어에 남는다. 나무에 골라진 것과 속성 패널이 고치는 레이어가 늘 같다.
- 속성 칸에 입력하면 판에 바로 반영된다. 잠근 레이어는 자리·크기 칸이 읽기 전용이 된다.
- 자리·크기·글자 크기 칸은 정수만 받고, 판 밖으로 나가는 값을 막는다(가로 위치 + 너비 ≤ 420, 세로 위치 + 높이 ≤ 594, 글자 크기 8~120). 틀린 값은 판에 반영하지 않고 칸 아래에 「0부터 348까지 넣을 수 있습니다.」처럼 오류(`cherrie-field__error`)를 띄운다. 맞는 값으로 칸을 떠나면 반영한 값으로 칸을 다시 쓴다.
- 배율: 확대·축소는 50·75·100·125·150% 단계를 오가고, 가운데 배율 글자를 누르면 「화면에 맞추기」로 돌아간다. 배율 글자는 실제 판 폭 ÷ 420 으로 센다. 「맞추기」 중(예: 124%)에 확대하면 그보다 큰 첫 단계(125%)로, 축소하면 그보다 작은 첫 단계(100%)로 간다.
- 판이 캔버스보다 커지면(확대) 캔버스가 스크롤된다. 판은 auto 여백으로 가운데에 두어, 넘칠 때는 판 위·왼쪽 끝부터 스크롤 범위에 든다. `place-items: center`로 가운데 두면 넘친 윗부분이 스크롤로도 닿지 않는다.
- 도구 막대는 Tab 정지점이 하나이고 화살표로 옮긴다. 폭이 모자라면 뒤쪽 묶음(배율 → 되돌리기)부터 「더보기」로 접힌다(`Toolbar` 규칙).

## 바꿔 쓸 때 지킬 것

- 판 위 요소는 판 단위로 자리를 적고 판 폭에 맞춰 줄인다. 화면 px 로 적으면 배율·창 크기가 바뀔 때마다 숫자가 달라진다.
- 레이어 목록 하나에서 판·나무·속성 칸을 모두 그린다. 세 곳을 따로 고치지 않는다.
- 판 안의 글자는 사용자가 만든 내용이다. 화면 글자(속성 패널·막대)와 달리 판 글자 크기는 레이어 값이 정한다.
- 판의 색도 사용자 문서의 것이라 화면 테마를 따르지 않는다. 판(`.app-board`)에 `data-theme="light"`를 고정해, 어두운 테마에서도 포스터가 흰 바탕에 검은 글자로 보인다. 제품에서는 레이어 데이터에 색 값을 두고 판은 그 값만 그린다. 보는 사람의 테마에 따라 같은 문서가 다른 색으로 보이면 내보내기 결과와 어긋난다.

## 해야 할 것

README에 「해야 할 것」 절이 없다. 공통 규칙은 [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md)와 규칙 요약 <https://yjun1806.github.io/armatura/dist/AGENTS.armatura.md>를 따른다.

## 하지 말 것

- 속성 패널 칸을 한 열로 길게 늘어놓지 않는다. 자리·크기처럼 짝이 있는 값은 두 열로 채운다. 한 칸만 왼쪽에 두고 오른쪽을 비우지 않는다.
- 도구 막대 안에 입력 칸을 넣지 않는다(`Toolbar` 「하지 말 것」). 크기·배율 같은 값 입력은 속성 패널에 둔다.
- 좁은 화면에서 속성 패널을 열어 둔 채 시작하지 않는다. 판이 가려진다.
- 판 바깥(캔버스)에 장식 무늬·격자 그림을 깔지 않는다. 캔버스 바탕은 `bg-subtle` 한 색이다.

## 좁은 폭

### 반응형

- 1024px 이상: 사이드 240px · 캔버스 · 속성 패널 320px 세 칸이다. 속성 패널은 열린 채로 시작한다.
- 768~1023px: 사이드는 그대로 두고(`--rail`을 쓰지 않는다 — 나무는 아이콘만으로 읽히지 않는다), 속성 패널은 닫힌 채로 시작해 막대 단추로 연다. 열면 320px 패널이 캔버스 오른쪽 위에 뜬다. 패널이 열린 동안 도구 막대는 왼쪽으로 가고 패널 폭만큼 비켜 선다. 자리가 모자라면 배율 묶음이 「더보기」로 접힌다.
- 768px 미만: 사이드가 서랍으로 들어간다. 서랍 안에는 판 목록과 레이어 나무가 같은 순서로 한 벌 더 있다. 속성 패널은 열면 화면 폭 전체를 덮고(앱 틀 기본값 320px 대신 `width: 100%`), 닫기 단추로 판에 돌아온다.
- 밀도는 `compact`다(`<html data-density="compact">`). 편집 도구는 조작 요소가 많아 32px 조작 높이와 촘촘한 간격이 맞다.
- 앱 틀 본문은 폭 제한을 푼다(`.cherrie-app-shell { --_content: 100% }`). 캔버스는 쪽이 아니라 작업 면이라 본문 최대 폭(1200)에서 멈추지 않는다.

## 접근성

| 키 | 동작 |
| --- | --- |
| Tab · 화살표 | 도구 막대는 Tab 정지점이 하나이고 화살표로 옮긴다. |

부품마다의 키와 낭독 규칙은 각 부품 짝 문서의 「접근성」에 있다. 공통 규칙은 [접근성](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/accessibility.md).

## 쓰인 부품의 하지 말 것

부품마다 README 「하지 말 것」 항목의 첫 문장이다. 전문과 예시는 그 부품의 짝 문서에 있다.

### AppShell

- 본문 말고 `body`가 스크롤하게 하지 않는다.
- 서랍 안 사이드바에 데스크톱과 다른 항목을 두지 않는다.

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

### Toolbar

- 막대 안에 입력 칸을 넣지 않는다.
- 막대 안에서 단추마다 `tabindex`를 직접 건드리지 않는다.
- 접힘을 피하려고 단추의 이름(`aria-label`)을 지우지 않는다.

### ToggleGroup

- 서로 영향을 주는 선택지를 `multiple`로 만들지 않는다.
- 단추가 여섯을 넘으면 `Select`나 `Menu`로 바꾼다.

### ToggleButton

- 글자를 켜짐에 따라 바꾸지 않는다(「켜기」↔「끄기」).
- 한 번 누르고 끝나는 동작에 쓰지 않는다.
- 꺼짐을 `opacity`로 만들지 않는다.

### TextField

- 자리표시 글자(`placeholder`)로 label을 대신하지 않는다.
- 오류를 빨간 테두리만으로 알리지 않는다.
- 꺼진 칸을 `opacity`로 흐리지 않는다.
- 칸마다 `margin`으로 간격을 주지 않는다.

### Text

- 연한 `--subtle`로 꼭 읽어야 할 문장을 쓰지 않는다.
- 새 글자 크기를 만들지 않는다.
- 화면마다 `toLocaleString`으로 날짜를 따로 짜지 않는다.

### Select

- label 없이 쓰지 않는다.
- 동작을 일으키는 용도로 쓰지 않는다.
- 트리거(`cherrie-select__trigger`)를 마크업에 직접 쓰지 않는다.
- 꺼진 칸을 `opacity`로 흐리지 않는다.

### SegmentedControl

- 칸마다 내용 패널을 달지 않는다.
- 아무것도 고르지 않은 상태를 만들지 않는다.
- 알약을 `width`로 움직이는 코드를 더하지 않는다.

### Slider

- 값 하나를 정확히 입력해야 하는 곳에 슬라이더만 두지 않는다.
- 트랙이나 손잡이를 `div`로 새로 그리지 않는다.

### Switch

- 글자를 「켜기」「끄기」로 뒤집지 않는다.
- 저장해야 반영되는 항목에 쓰지 않는다.
- 꺼짐을 `opacity`로 흐리지 않는다.
- 트랙 색만으로 상태를 말하지 않는다.

### Drawer

- 한 화면에서 끝나는 짧은 확인을 서랍에 담지 않는다.
- 4단 이상 쌓지 않는다.
- 머리 높이를 바꾸지 않는다.
- 서랍 위에 `Dialog`를 겹치지 않는다.

### Toast

- 읽어야만 하는 안내나 경고를 Toast에 넣지 않는다.
- 같은 결과를 토스트 여러 개로 반복하지 않는다.
- 토스트 안에 입력 칸이나 긴 글을 넣지 않는다.

## 전체 마크업

`components/TemplateEditor/preview.html` 그대로다. 미리보기용 `standalone.js` 한 줄만 Cherrie 두 줄로 바꾸고, 상대 주소를 공개 주소로 바꿨다. 그려진 모양: <https://yjun1806.github.io/armatura/components/TemplateEditor/preview.html>

```html
<!doctype html>
<html lang="ko" data-density="compact"><head>
<meta charset="utf-8"><title>TemplateEditor — preview</title><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="https://yjun1806.github.io/armatura/dist/armatura.css">
<script src="https://yjun1806.github.io/armatura/dist/armatura.js"></script>
<style>
  /* 배치만 둔다. 앱 틀이 창 높이를 채우고, 본문은 폭 제한 없이 캔버스가 된다 */
  body { margin: 0; height: 100dvh; background: var(--cherrie-bg); }
  .app-editor { --_content: 100%; }
  /* 캔버스: 위 도구 막대(가운데) + 판(가운데). 판 둘레는 본문 여백(page-gutter)이 준다 */
  .app-canvas { display: grid; grid-template-rows: auto minmax(0, 1fr); gap: var(--cherrie-gap-block); background: var(--cherrie-bg-subtle); }
  .app-canvas__bar { display: flex; justify-content: center; min-width: 0; }
  .app-canvas__bar .cherrie-toolbar { min-width: 0; max-width: 100%; }
  /* 앱 틀이 1024px 미만이면 속성 패널(320px)이 캔버스 오른쪽 위에 뜬다. 열린 동안 도구 막대를 왼쪽에 두고 패널 폭만큼 비켜,
     배율 단추가 패널 밑에 깔리지 않게 한다. 자리가 모자라면 막대 뒤쪽 묶음이 「더보기」로 접힌다(Toolbar 규칙) */
  @container cherrie-app-shell (min-width: 768px) and (max-width: 1023px) {
    .app-editor .cherrie-app-shell__grid:has(> .cherrie-app-shell__detail:not([hidden])) .app-canvas__bar { justify-content: flex-start; padding-inline-end: calc(var(--_detail) - var(--cherrie-page-gutter) + var(--cherrie-space-16)); }
  }
  /* 768px 미만: 속성 패널은 열면 화면 폭 전체를 덮는다(판이 패널 옆에 띠로 비치지 않게). 닫기 단추로 판에 돌아온다 */
  @container cherrie-app-shell (max-width: 767px) {
    .app-editor .cherrie-app-shell__detail { width: 100%; }
  }
  /* 무대: 판을 가운데에 둔다. 가운데 맞춤은 판의 auto 여백이 한다 — 판이 무대보다 커지면(확대) 여백이 0 이 되어
     위·왼쪽부터 스크롤된다. place-items: center 는 넘친 위쪽을 스크롤 범위 밖으로 밀어 판 윗부분에 닿을 수 없다 */
  .app-canvas__stage { display: grid; min-height: 0; overflow: auto; }
  /* 판: A 판 비율(1 : 1.414). 판 안 요소의 자리·크기는 판 단위(폭 420)로 적고 판 폭에 맞춰 줄인다.
     판은 사용자가 만든 문서라 화면 테마를 따르지 않는다: data-theme="light" 를 고정해 어두운 테마에서도 같은 색으로 보인다 */
  .app-board { --_unit: calc(100cqw / 420); position: relative; container-type: inline-size; width: var(--_w, min(100%, 420px)); aspect-ratio: 420 / 594; margin: auto; background: var(--cherrie-surface); box-shadow: var(--cherrie-shadow-md); overflow: hidden; }
  .app-layer { position: absolute; left: calc(var(--x) * var(--_unit)); top: calc(var(--y) * var(--_unit)); width: calc(var(--w) * var(--_unit)); height: calc(var(--h) * var(--_unit)); margin: 0; box-sizing: border-box; opacity: var(--o, 1); }
  .app-layer[data-kind="text"] { font-family: var(--cherrie-font-sans); font-size: calc(var(--fs) * var(--_unit)); font-weight: var(--fw); line-height: 1.25; color: var(--cherrie-text); text-align: var(--ta, left); overflow-wrap: break-word; }
  .app-layer[data-kind="image"] img { display: block; width: 100%; height: 100%; object-fit: cover; }
  .app-layer[data-kind="image"] { background: var(--cherrie-surface-sunken); }
  .app-layer[hidden] { display: none; }
  /* 고른 레이어 윤곽: 나무에서 고른 레이어 아이콘과 같은 키 색(key) 2px 선 */
  .app-layer[aria-current="true"] { outline: 2px solid var(--cherrie-key); outline-offset: 2px; }
  /* 속성 칸: 두 열을 꽉 채운다(한쪽만 비지 않게) */
  /* 칸 하나에 오류 문장이 붙어 키가 커져도 옆 칸의 이름표·입력이 위에 붙어 있게 한다(align-items: start) */
  .app-props { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; gap: var(--cherrie-gap-group); }
  .app-props > .app-props__full { grid-column: 1 / -1; }
</style></head>
<body class="cherrie-root">
<div class="cherrie-app-shell app-editor" data-cherrie="app-shell">
  <a class="cherrie-app-shell__skip" href="#ed-canvas">캔버스로 건너뛰기</a>
  <div class="cherrie-app-shell__grid">
    <div class="cherrie-app-shell__side">
      <div class="cherrie-sidebar" id="ed-side">
        <p class="cherrie-sidebar__brand">포스터 편집기</p>
        <nav class="cherrie-sidebar__group" aria-labelledby="ed-pages-t">
          <p class="cherrie-sidebar__group-title" id="ed-pages-t">판</p>
          <ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="file" data-weight="fill"></i><span class="cherrie-sidebar__label">포스터 A3</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="file"></i><span class="cherrie-sidebar__label">정사각 게시물</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="file"></i><span class="cherrie-sidebar__label">가로 현수막</span></a></li>
          </ul>
        </nav>
        <section class="cherrie-sidebar__group" aria-labelledby="ed-layers-t">
          <p class="cherrie-sidebar__group-title" id="ed-layers-t">레이어</p>
          <ul class="cherrie-tree" data-cherrie="tree-list" role="tree" aria-labelledby="ed-layers-t" data-layer-tree>
            <li role="treeitem" aria-expanded="true" aria-selected="false" data-value="board">
              <div class="cherrie-tree__row"><i class="cherrie-icon cherrie-tree__caret" data-cherrie-part="caret" data-icon="caret-right"></i><i class="cherrie-icon cherrie-tree__folder" data-icon="bounding-box"></i><span class="cherrie-tree__label" data-cherrie-part="label">포스터 A3</span></div>
              <ul role="group">
                <li role="treeitem" aria-expanded="true" aria-selected="false" data-value="head">
                  <div class="cherrie-tree__row"><i class="cherrie-icon cherrie-tree__caret" data-cherrie-part="caret" data-icon="caret-right"></i><i class="cherrie-icon cherrie-tree__folder" data-icon="stack"></i><span class="cherrie-tree__label" data-cherrie-part="label">머리</span></div>
                  <ul role="group">
                    <li role="treeitem" aria-selected="true" data-value="title"><div class="cherrie-tree__row"><i class="cherrie-icon cherrie-tree__file" data-icon="text-aa"></i><span class="cherrie-tree__label" data-cherrie-part="label">제목</span></div></li>
                    <li role="treeitem" aria-selected="false" data-value="date"><div class="cherrie-tree__row"><i class="cherrie-icon cherrie-tree__file" data-icon="text-aa"></i><span class="cherrie-tree__label" data-cherrie-part="label">날짜</span></div></li>
                  </ul>
                </li>
                <li role="treeitem" aria-selected="false" data-value="photo"><div class="cherrie-tree__row"><i class="cherrie-icon cherrie-tree__file" data-icon="image"></i><span class="cherrie-tree__label" data-cherrie-part="label">사진</span></div></li>
                <li role="treeitem" aria-expanded="true" aria-selected="false" data-value="info">
                  <div class="cherrie-tree__row"><i class="cherrie-icon cherrie-tree__caret" data-cherrie-part="caret" data-icon="caret-right"></i><i class="cherrie-icon cherrie-tree__folder" data-icon="stack"></i><span class="cherrie-tree__label" data-cherrie-part="label">안내</span></div>
                  <ul role="group">
                    <li role="treeitem" aria-selected="false" data-value="body"><div class="cherrie-tree__row"><i class="cherrie-icon cherrie-tree__file" data-icon="text-aa"></i><span class="cherrie-tree__label" data-cherrie-part="label">소개 문장</span></div></li>
                    <li role="treeitem" aria-selected="false" data-value="place"><div class="cherrie-tree__row"><i class="cherrie-icon cherrie-tree__file" data-icon="text-aa"></i><span class="cherrie-tree__label" data-cherrie-part="label">장소</span></div></li>
                  </ul>
                </li>
                <li role="treeitem" aria-selected="false" data-value="bg"><div class="cherrie-tree__row"><i class="cherrie-icon cherrie-tree__file" data-icon="shapes"></i><span class="cherrie-tree__label" data-cherrie-part="label">바탕</span></div></li>
              </ul>
            </li>
          </ul>
        </section>
      </div>
    </div>
    <header class="cherrie-app-shell__top">
      <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-app-shell__menu" data-cherrie-open="ed-nav" aria-label="판과 레이어 열기" aria-haspopup="dialog"><i class="cherrie-icon" data-icon="list"></i></button>
      <h1 class="cherrie-app-shell__title">겨울 장터 포스터</h1>
      <div class="cherrie-app-shell__spacer"></div>
      <div class="cherrie-app-shell__actions">
        <div class="cherrie-avatar-stack" role="group" aria-label="함께 편집 중 2명">
          <span class="cherrie-avatar cherrie-avatar--sm" role="img" aria-label="김하늘">김</span>
          <span class="cherrie-avatar cherrie-avatar--sm" role="img" aria-label="이서준">이</span>
        </div>
        <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" id="ed-props-toggle" data-cherrie-toggle="ed-props" aria-expanded="true" aria-controls="ed-props" aria-label="속성 패널"><i class="cherrie-icon" data-icon="sidebar-simple"></i></button>
        <button type="button" class="cherrie-btn cherrie-btn--primary" id="ed-export"><i class="cherrie-icon" data-icon="export"></i><span id="ed-export-l">내보내기</span></button>
      </div>
    </header>
    <main class="cherrie-app-shell__main app-canvas" id="ed-canvas" tabindex="-1" aria-label="캔버스">
      <div class="app-canvas__bar">
        <div class="cherrie-toolbar" data-cherrie="toolbar" role="toolbar" aria-label="편집 도구">
          <div class="cherrie-toolbar__items" data-cherrie-part="strip">
            <div class="cherrie-toolbar__group" data-cherrie-part="group">
              <div class="cherrie-toggle-group" data-cherrie="toggle-group" data-mode="single" aria-label="그리기 도구">
                <button type="button" class="cherrie-toggle-button cherrie-toggle-button--icon" data-cherrie="toggle-button" data-value="select" aria-checked="true" aria-label="고르기"><i class="cherrie-icon" data-icon="cursor-click"></i></button>
                <button type="button" class="cherrie-toggle-button cherrie-toggle-button--icon" data-cherrie="toggle-button" data-value="text" aria-checked="false" aria-label="글자"><i class="cherrie-icon" data-icon="text-aa"></i></button>
                <button type="button" class="cherrie-toggle-button cherrie-toggle-button--icon" data-cherrie="toggle-button" data-value="shape" aria-checked="false" aria-label="도형"><i class="cherrie-icon" data-icon="shapes"></i></button>
                <button type="button" class="cherrie-toggle-button cherrie-toggle-button--icon" data-cherrie="toggle-button" data-value="image" aria-checked="false" aria-label="그림"><i class="cherrie-icon" data-icon="image"></i></button>
              </div>
            </div>
            <hr class="cherrie-toolbar__sep" role="separator" aria-orientation="vertical">
            <div class="cherrie-toolbar__group" data-cherrie-part="group">
              <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" id="ed-undo" aria-label="되돌리기" disabled><i class="cherrie-icon" data-icon="arrow-counter-clockwise"></i></button>
              <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" id="ed-redo" aria-label="다시 하기" disabled><i class="cherrie-icon" data-icon="arrow-clockwise"></i></button>
            </div>
            <hr class="cherrie-toolbar__sep" role="separator" aria-orientation="vertical">
            <div class="cherrie-toolbar__group" data-cherrie-part="group">
              <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-zoom="-1" aria-label="축소"><i class="cherrie-icon" data-icon="magnifying-glass-minus"></i></button>
              <button type="button" class="cherrie-btn cherrie-btn--ghost" data-zoom="0" aria-label="화면에 맞추기" id="ed-zoom">100%</button>
              <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-zoom="1" aria-label="확대"><i class="cherrie-icon" data-icon="magnifying-glass-plus"></i></button>
            </div>
          </div>
        </div>
      </div>
      <div class="app-canvas__stage">
        <figure class="app-board" id="ed-board" data-theme="light" aria-label="포스터 A3 판"></figure>
      </div>
    </main>
    <aside class="cherrie-app-shell__detail" id="ed-props" aria-labelledby="ed-props-t">
      <div class="cherrie-app-shell__detail-head">
        <h2 class="cherrie-app-shell__detail-title" id="ed-props-t">제목</h2>
        <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-cherrie-close aria-label="속성 패널 닫기"><i class="cherrie-icon" data-icon="x"></i></button>
      </div>
      <form class="cherrie-app-shell__detail-body" id="ed-form" aria-label="고른 레이어의 속성">
        <section class="cherrie-section" aria-labelledby="ed-s-pos">
          <div class="cherrie-section__header"><h3 class="cherrie-section__title" id="ed-s-pos">자리와 크기</h3></div>
          <div class="app-props">
            <div class="cherrie-field"><label class="cherrie-field__label" for="ed-x">가로 위치</label><input class="cherrie-input" id="ed-x" name="x" inputmode="numeric" autocomplete="off" aria-describedby="ed-x-err"><div class="cherrie-field__error" id="ed-x-err" hidden><i class="cherrie-icon" data-icon="warning-circle"></i><span></span></div></div>
            <div class="cherrie-field"><label class="cherrie-field__label" for="ed-y">세로 위치</label><input class="cherrie-input" id="ed-y" name="y" inputmode="numeric" autocomplete="off" aria-describedby="ed-y-err"><div class="cherrie-field__error" id="ed-y-err" hidden><i class="cherrie-icon" data-icon="warning-circle"></i><span></span></div></div>
            <div class="cherrie-field"><label class="cherrie-field__label" for="ed-w">너비</label><input class="cherrie-input" id="ed-w" name="w" inputmode="numeric" autocomplete="off" aria-describedby="ed-w-err"><div class="cherrie-field__error" id="ed-w-err" hidden><i class="cherrie-icon" data-icon="warning-circle"></i><span></span></div></div>
            <div class="cherrie-field"><label class="cherrie-field__label" for="ed-h">높이</label><input class="cherrie-input" id="ed-h" name="h" inputmode="numeric" autocomplete="off" aria-describedby="ed-h-err"><div class="cherrie-field__error" id="ed-h-err" hidden><i class="cherrie-icon" data-icon="warning-circle"></i><span></span></div></div>
            <p class="cherrie-text cherrie-text--sm cherrie-text--muted app-props__full" id="ed-unit">판 폭 420 기준 단위입니다.</p>
          </div>
        </section>
        <section class="cherrie-section" aria-labelledby="ed-s-text" id="ed-text">
          <div class="cherrie-section__header"><h3 class="cherrie-section__title" id="ed-s-text">글자</h3></div>
          <div class="app-props">
            <div class="cherrie-field app-props__full"><label class="cherrie-field__label" for="ed-content">내용</label><textarea class="cherrie-input" id="ed-content" name="text" rows="2"></textarea></div>
            <div class="cherrie-field"><label class="cherrie-field__label" for="ed-fw">굵기</label><div class="cherrie-select-wrap" data-cherrie="select"><select class="cherrie-select" id="ed-fw" name="fw"><option value="400">보통</option><option value="500">중간</option><option value="600">약간 굵게</option><option value="700">굵게</option></select><i class="cherrie-icon" data-icon="caret-down"></i></div></div>
            <div class="cherrie-field"><label class="cherrie-field__label" for="ed-fs">크기</label><input class="cherrie-input" id="ed-fs" name="fs" inputmode="numeric" autocomplete="off" aria-describedby="ed-fs-err"><div class="cherrie-field__error" id="ed-fs-err" hidden><i class="cherrie-icon" data-icon="warning-circle"></i><span></span></div></div>
            <div class="cherrie-field app-props__full">
              <span class="cherrie-field__label" id="ed-ta-l">정렬</span>
              <div class="cherrie-segmented cherrie-segmented--block" data-cherrie="segmented" role="radiogroup" aria-labelledby="ed-ta-l">
                <span class="cherrie-segmented__thumb" data-cherrie-part="thumb" aria-hidden="true"></span>
                <label class="cherrie-segmented__item cherrie-segmented__item--icon"><input class="cherrie-segmented__input" type="radio" name="ta" value="left" aria-label="왼쪽" checked><i class="cherrie-icon" data-icon="text-align-left"></i></label>
                <label class="cherrie-segmented__item cherrie-segmented__item--icon"><input class="cherrie-segmented__input" type="radio" name="ta" value="center" aria-label="가운데"><i class="cherrie-icon" data-icon="text-align-center"></i></label>
                <label class="cherrie-segmented__item cherrie-segmented__item--icon"><input class="cherrie-segmented__input" type="radio" name="ta" value="right" aria-label="오른쪽"><i class="cherrie-icon" data-icon="text-align-right"></i></label>
              </div>
            </div>
          </div>
        </section>
        <section class="cherrie-section" aria-labelledby="ed-s-look">
          <div class="cherrie-section__header"><h3 class="cherrie-section__title" id="ed-s-look">보이기</h3></div>
          <div class="cherrie-slider" data-cherrie="slider" data-unit="%">
            <div class="cherrie-slider__head"><label class="cherrie-slider__label" for="ed-o">불투명도</label><output class="cherrie-slider__value" for="ed-o">100%</output></div>
            <input class="cherrie-slider__input" id="ed-o" name="o" type="range" min="0" max="100" step="5" value="100">
          </div>
          <label class="cherrie-switch"><input type="checkbox" role="switch" name="hidden"><span class="cherrie-switch__track"></span><span>판에서 숨기기</span></label>
          <label class="cherrie-switch"><input type="checkbox" role="switch" name="locked"><span class="cherrie-switch__track"></span><span>잠그기</span></label>
        </section>
      </form>
    </aside>
  </div>

  <dialog class="cherrie-overlay cherrie-overlay--drawer cherrie-app-shell__drawer" id="ed-nav" data-cherrie="drawer" aria-label="판과 레이어">
    <section class="cherrie-drawer cherrie-drawer--left" data-cherrie-part="panel">
      <div class="cherrie-drawer__head"><h2 class="cherrie-drawer__title">포스터 편집기</h2><button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="닫기"><i class="cherrie-icon" data-icon="x"></i></button></div>
      <div class="cherrie-drawer__body" data-cherrie-part="body" id="ed-drawer-body"></div>
    </section>
  </dialog>
</div>

<div class="cherrie-toast-region" data-cherrie="toast" id="toast-region"></div>
<script src="https://yjun1806.github.io/armatura/examples/sample-site/shared/images.js"></script>
<script>
(() => {
  // 판 위 레이어. 자리·크기는 판 단위(폭 420, 높이 594)다. 화면 코드는 이 목록 하나로 판·나무·속성 칸을 그린다
  const LAYERS = [
    { id: "bg", name: "바탕", kind: "shape", x: 0, y: 0, w: 420, h: 594, locked: true },
    { id: "photo", name: "사진", kind: "image", x: 24, y: 24, w: 372, h: 296 },
    { id: "title", name: "제목", kind: "text", x: 24, y: 344, w: 372, h: 72, text: "겨울 장터", fs: 60, fw: 700 },
    { id: "date", name: "날짜", kind: "text", x: 24, y: 420, w: 372, h: 28, text: "12월 20일 토요일 11:00–17:00", fs: 20, fw: 500 },
    { id: "body", name: "소개 문장", kind: "text", x: 24, y: 468, w: 300, h: 56, text: "손으로 만든 그릇과 차, 빵을 파는 가게 열두 곳이 모입니다.", fs: 16, fw: 400 },
    { id: "place", name: "장소", kind: "text", x: 24, y: 548, w: 372, h: 22, text: "공방 골목 앞 광장 · 비가 오면 2층 강당", fs: 13, fw: 500 },
  ];
  const byId = Object.fromEntries(LAYERS.map(l => [l.id, l]));
  let current = "title";
  let zoom = 0; // 0 은 「화면에 맞추기」, 그 밖은 배율(0.5·0.75·1·1.25·1.5)
  const STEPS = [0.5, 0.75, 1, 1.25, 1.5];

  function layerEl(l) {
    const el = document.createElement(l.kind === "text" ? "p" : "div");
    el.className = "app-layer"; el.dataset.kind = l.kind; el.dataset.layer = l.id;
    if (l.kind === "image") {
      const pic = window.SampleImages && SampleImages.places[5];
      if (pic) { const img = document.createElement("img"); img.src = pic.src; img.alt = pic.alt; el.appendChild(img); }
      else el.setAttribute("aria-hidden", "true");
    }
    return el;
  }
  function paint(l) {
    const el = document.querySelector(`#ed-board [data-layer="${l.id}"]`);
    ["x", "y", "w", "h"].forEach(k => { el.style.setProperty(`--${k}`, l[k]); });
    el.style.setProperty("--o", (l.o ?? 100) / 100);
    if (l.kind === "text") { el.textContent = l.text; el.style.setProperty("--fs", l.fs); el.style.setProperty("--fw", l.fw); el.style.setProperty("--ta", l.ta || "left"); }
    el.hidden = Boolean(l.hidden);
    el.setAttribute("aria-current", l.id === current ? "true" : "false");
  }
  // 숫자 칸의 허용 범위(판 단위). 자리와 크기를 합쳐 판(420 × 594) 밖으로 나가지 않게 한다
  const BOARD = { w: 420, h: 594 };
  function range(l, n) {
    if (n === "x") return [0, BOARD.w - l.w];
    if (n === "y") return [0, BOARD.h - l.h];
    if (n === "w") return [1, BOARD.w - l.x];
    if (n === "h") return [1, BOARD.h - l.y];
    return [8, 120]; // 글자 크기
  }
  function setError(input, text) {
    const box = document.getElementById(`${input.id}-err`);
    box.querySelector("span").textContent = text || "";
    box.hidden = !text;
    if (text) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
  }
  function fill() {
    const l = byId[current], f = document.getElementById("ed-form");
    ["x", "y", "w", "h", "fs"].forEach(k => { setError(f.elements[k], ""); });
    document.getElementById("ed-props-t").textContent = l.name;
    ["x", "y", "w", "h"].forEach(k => { f.elements[k].value = Cherrie.format.number(l[k]); f.elements[k].readOnly = Boolean(l.locked); });
    const text = l.kind === "text";
    document.getElementById("ed-text").hidden = !text;
    if (text) {
      f.elements.text.value = l.text; f.elements.fs.value = l.fs;
      f.elements.fw.value = String(l.fw); f.elements.fw.dispatchEvent(new Event("change"));
      f.querySelector(`input[name="ta"][value="${l.ta || "left"}"]`).click();
    }
    const o = f.elements.o; o.value = l.o ?? 100; o.dispatchEvent(new Event("input"));
    f.elements.hidden.checked = Boolean(l.hidden); f.elements.locked.checked = Boolean(l.locked);
  }
  function select(id) {
    if (!byId[id]) return;
    current = id;
    LAYERS.forEach(paint); fill();
    document.querySelectorAll("[data-layer-tree]").forEach(t => {
      const item = t.querySelector(`[data-value="${id}"]`);
      if (item && item.getAttribute("aria-selected") !== "true") Cherrie.get(t)?.select(id);
    });
  }
  // 판 크기: 「맞추기」는 무대(stage)에 판 전체가 들어오는 폭, 배율은 판 단위 420 × 배율이다. 막대 글자는 실제 폭 ÷ 420 으로 센다
  function size() {
    const stage = document.querySelector(".app-canvas__stage"), board = document.getElementById("ed-board");
    const fit = Math.min(stage.clientWidth, stage.clientHeight * 420 / 594);
    const w = zoom ? 420 * zoom : fit;
    board.style.setProperty("--_w", `${Math.floor(w)}px`);
    document.getElementById("ed-zoom").textContent = `${Math.round(w / 420 * 100)}%`;
  }

  function start() {
    const board = document.getElementById("ed-board");
    LAYERS.forEach(l => { board.appendChild(layerEl(l)); });
    // 서랍 안 사이드는 넓은 화면 사이드를 그대로 한 벌 더 둔다(AppShell 규칙). id 만 바꾼다
    const copy = document.getElementById("ed-side").cloneNode(true);
    copy.removeAttribute("id");
    copy.querySelector(".cherrie-sidebar__brand").remove();
    copy.querySelectorAll("[id]").forEach(el => { el.id = `d-${el.id}`; });
    copy.querySelectorAll("[aria-labelledby]").forEach(el => { el.setAttribute("aria-labelledby", `d-${el.getAttribute("aria-labelledby")}`); });
    document.getElementById("ed-drawer-body").appendChild(copy);

    // 묶음 행(포스터 A3 · 머리 · 안내)은 레이어가 아니다. 누르면 펼치고 접기만 하고, 나무 선택은 지금 고른 레이어로 되돌린다.
    // 그래야 나무에 골라진 것과 판 윤곽 · 속성 패널이 늘 같은 레이어다
    document.addEventListener("cherrie-tree-list:select", e => {
      const item = e.detail.item, v = e.detail.value || (item && item.dataset.value);
      if (byId[v]) { if (v !== current) select(v); return; }
      if (item) Cherrie.get(item.closest("[data-layer-tree]"))?.expand(item.dataset.value, item.getAttribute("aria-expanded") !== "true");
      const back = item && item.closest("[data-layer-tree]").querySelector(`[data-value="${current}"]`);
      if (back) Cherrie.get(item.closest("[data-layer-tree]"))?.select(back.dataset.value);
    });
    board.addEventListener("click", e => { const el = e.target.closest("[data-layer]"); if (el && !byId[el.dataset.layer].locked) select(el.dataset.layer); });

    const f = document.getElementById("ed-form");
    f.addEventListener("submit", e => { e.preventDefault(); });
    f.addEventListener("input", e => {
      const l = byId[current], t = e.target, n = t.name;
      // 숫자 칸: 정수이고 범위 안일 때만 판에 반영한다. 아니면 칸 아래에 오류를 띄우고 판은 앞 값에 둔다(칸과 판이 말없이 어긋나지 않게)
      if (["x", "y", "w", "h", "fs"].includes(n)) {
        const [lo, hi] = range(l, n), raw = t.value.trim();
        const v = /^-?\d+$/.test(raw) ? Number(raw) : NaN;
        if (!Number.isInteger(v)) { setError(t, raw ? "숫자만 넣을 수 있습니다." : `${lo}부터 ${hi}까지 넣어 주세요.`); return; }
        if (v < lo || v > hi) { setError(t, `${lo}부터 ${hi}까지 넣을 수 있습니다.`); return; }
        setError(t, ""); l[n] = v;
      }
      else if (n === "text") l.text = t.value;
      else if (n === "o") l.o = Number(t.value);
      paint(l);
    });
    f.addEventListener("change", e => {
      const l = byId[current], t = e.target;
      // 맞는 값으로 칸을 떠나면 반영한 값으로 다시 써 둔다(「030」 → 「30」). 틀린 값은 오류와 함께 그대로 남긴다
      if (["x", "y", "w", "h", "fs"].includes(t.name)) { if (t.getAttribute("aria-invalid") !== "true") t.value = Cherrie.format.number(l[t.name]); return; }
      if (t.name === "fw") l.fw = Number(t.value);
      else if (t.name === "ta") l.ta = t.value;
      else if (t.name === "hidden") l.hidden = t.checked;
      else if (t.name === "locked") { l.locked = t.checked; fill(); }
      paint(l);
    });

    document.querySelectorAll("[data-zoom]").forEach(b => {
      b.addEventListener("click", () => {
        const d = Number(b.dataset.zoom);
        // 지금 배율은 실제 판 폭 ÷ 420 이다(「맞추기」 중이면 맞춘 배율). 확대는 그보다 큰 첫 단계, 축소는 그보다 작은 첫 단계로 옮긴다
        if (!d) zoom = 0;
        else {
          const now = document.getElementById("ed-board").getBoundingClientRect().width / 420;
          const next = d > 0 ? STEPS.find(s => s > now + 0.005) : [...STEPS].reverse().find(s => s < now - 0.005);
          if (next) zoom = next;
        }
        size();
      });
    });
    new ResizeObserver(size).observe(document.querySelector(".app-canvas__stage"));

    // 속성 패널: 앱 틀이 1024px 이상이면 열고, 그보다 좁으면 판을 가리지 않게 닫고 시작한다. 막대의 단추로 연다
    const shell = document.querySelector(".app-editor");
    // 640px 미만에서는 상단 막대의 「내보내기」가 아이콘 단추가 된다. 막대의 아이콘 단추는 그 폭에서 44px 이고, 글자 단추는 32px 에 머물기 때문이다
    const exp = document.getElementById("ed-export"), expL = document.getElementById("ed-export-l");
    new ResizeObserver(() => {
      const narrow = shell.getBoundingClientRect().width < 640;
      exp.classList.toggle("cherrie-btn--icon", narrow); expL.classList.toggle("cherrie-sr-only", narrow);
    }).observe(shell);
    if (shell.getBoundingClientRect().width < 1024) { document.getElementById("ed-props").hidden = true; document.getElementById("ed-props-toggle").setAttribute("aria-expanded", "false"); }
    document.getElementById("ed-export").addEventListener("click", () => { Cherrie.get("toast-region").show({ tone: "info", title: "내보내기 화면은 이 견본에 없습니다" }); });
    select(current); size();
  }
  if (window.Cherrie && document.readyState !== "loading") start(); else window.addEventListener("DOMContentLoaded", start);
})();
</script>
</body></html>
```

## 관련

- 쓰인 부품: [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [TreeList](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TreeList.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md), [Toolbar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toolbar.md), [ToggleGroup](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ToggleGroup.md), [ToggleButton](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ToggleButton.md), [TextField](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TextField.md), [Text](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Text.md), [Select](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Select.md), [SegmentedControl](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SegmentedControl.md), [Slider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Slider.md), [Switch](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Switch.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Toast](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toast.md)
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
