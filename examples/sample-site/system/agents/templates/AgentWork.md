# AgentWork

Cherrie 템플릿(화면 견본, 분류: AI, 밀도: `regular`). AI가 한 일의 기록을 가운데에, 그 일로 만든 문서를 오른쪽 칸에 나란히 두는 에이전트 작업 화면 견본이다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=TemplateAgentWork>
- 원천: <https://yjun1806.github.io/armatura/components/TemplateAgentWork/README.md>, <https://yjun1806.github.io/armatura/components/TemplateAgentWork/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 이 템플릿 스타일로 만들기

1. 아래 「전체 마크업」을 새 HTML 파일로 저장한다. Cherrie 두 줄(`armatura.css`·`armatura.js`)은 공개 주소로 넣어 두었다.
2. 제품이면 두 줄을 「불러올 파일」의 이 템플릿 묶음 주소 두 줄(판 고정)로 바꾼다. 부품을 더 쓰면 그 부품까지 합친 묶음으로 바꾼다.
3. 바깥 틀은 그대로 둔다. 이 견본의 배치 부품은 [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md)이다.
4. 「화면 순서」의 자리마다 글과 데이터를 제품 것으로 바꿔 끼운다. 본문 글, 표·목록 행, `<script>` 안 데이터 배열이 바꿀 자리다.
5. 클래스 이름, `data-*`·`aria-*` 속성 이름과 키워드 값(`data-cherrie="…"`, `aria-expanded` 등), `<style>`의 배치 규칙은 바꾸지 않는다. 사람이 읽는 속성 값(`aria-label`, 오류 문구 `data-error-*`)은 제품 글로 바꾼다. 새 자리가 필요하면 아래 부품의 짝 문서에서 마크업을 옮긴다.
6. 쓰인 부품: [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Chat](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Chat.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md), [Markdown](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Markdown.md), [CodeBlock](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/CodeBlock.md), [Text](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Text.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Toast](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toast.md). 부품마다 짝 문서의 「하지 말 것」을 지킨다.
7. 「바꿔 쓸 때 지킬 것」과 「하지 말 것」을 지킨다.
8. 「끝나면 확인할 것」을 돈다.

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add TemplateAgentWork
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 템플릿이 쓰는 CSS 파일 36개(토큰 포함)와 스크립트 22개 · 아이콘 17개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 38.4KB · JS 약 58.3KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/app-shell.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/card.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/sidebar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/toast.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-up.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/file-text.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/funnel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/list.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/paperclip.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/pencil-simple.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/sidebar-simple.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/sparkle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/03-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/app-shell.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/drawer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/multi-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/sidebar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/toast.min.js"></script>
```

이 묶음에 든 아이콘: `arrow-down`, `arrow-left`, `arrow-up`, `caret-down`, `check`, `copy`, `file-text`, `funnel`, `list`, `paperclip`, `pencil-simple`, `plus`, `sidebar-simple`, `sparkle`, `trash`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `app-shell.css`, `avatar.css`, `bottom-sheet.css`, `button.css`, `card.css`, `chart.css`, `chat.css`, `code-block.css`, `context-menu.css`, `diagram.css`, `dialog.css`, `drawer.css`, `field.css`, `filter-bar.css`, `icon.css`, `listbox.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `multi-select.css`, `prose.css`, `segmented.css`, `select.css`, `sidebar.css`, `skeleton.css`, `spinner.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `toast.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `03-listbox.js`, `app-shell.js`, `bottom-sheet.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `filter-bar.js`, `mermaid-actions.js`, `mermaid.js`, `multi-select.js`, `select.js`, `sidebar.js`, `toast.js`. 아이콘: `arrow-down`, `arrow-left`, `arrow-up`, `caret-down`, `check`, `copy`, `file-text`, `funnel`, `list`, `paperclip`, `pencil-simple`, `plus`, `sidebar-simple`, `sparkle`, `trash`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 푸는 문제

- 「고치고 문서로 정리해 줘」처럼 여러 단계를 맡긴 일의 흐름을 기록으로 읽고, 결과물(문서)을 같은 화면에서 바로 읽는다.
- 기록은 단계마다 한 일을 한 줄로 접어 두고(읽은 파일, 돌린 시험), 판단과 바꾼 코드만 펼쳐 보인다.
- 문서는 기록을 떠나지 않고 읽는다. 기록의 문서 카드를 누르면 오른쪽 칸이 열리고, 닫으면 누른 카드로 돌아온다.

## 화면 순서

1. **왼쪽 작업 목록:** 「새 작업」 아래에 진행 중 · 끝난 작업 묶음. 지금 작업이 흰 알약이다.
2. **상단 막대:** 작업 이름(`h1`)과 문서 칸을 여닫는 아이콘 단추.
3. **작업 기록:** 맡긴 말(오른쪽 말풍선) → AI의 단계들. 단계마다 접힌 도구 호출 · 한두 문장 · 바꾼 코드(diff) 또는 만든 문서 카드다.
4. **입력 칸:** `Composer`와 그 아래 가운데 한 줄 안내(바꾼 코드는 사람이 검토한다).
5. **오른쪽 문서 칸:** 머리(문서 제목 · 복사 · 닫기), 메타 한 줄, 문서 본문(개요 · 원인 · 고친 내용 · 시험 표 · 배포).

## 쓰는 컴포넌트

`AppShell`(`--wide-detail` 상세 칸·서랍) · `SidebarNav` · `Chat` · `Markdown`(`cherrie-prose cherrie-prose--sm`, 접힌 `details`, 표) · `CodeBlock`(`data-diff`) · `Card`(`--interactive` 문서 카드) · `Composer` · `Avatar` · `Text` · `Toast`.

## 행동

- 앱 틀이 1024px 이상이면 문서 칸이 처음부터 열려 있다. 그보다 좁으면 닫혀 있고, 기록의 문서 카드나 상단 막대 단추로 연다.
- 문서 카드는 `Cherrie.appShell.openDetail("aw-doc", 카드)`로 칸을 연다. 포커스가 칸 머리로 가고, Esc·닫기는 누른 카드로 포커스를 돌려준다.
- 문서 칸의 「복사」는 문서 본문 글을 클립보드에 넣고 토스트로 알린다.
- 보내면 입력 칸이 「멈추기」로 바뀌고(`Cherrie.composer.setStreaming`) 답이 올 때까지 다시 보내지 않는다. 「멈추기」를 누르면 입력 중 점을 지우고 입력 칸을 되돌린다. `TemplateChat`과 같은 행동이다.
- 이 견본에는 일을 하는 모델이 없다. 보낸 글에는 그 사실을 알리는 답 하나가 붙는다.

## 바꿔 쓸 때 지킬 것

- 단계 요약은 한 일을 문장으로 쓴다(「시험 두 개를 더하고 돌렸습니다」). 결과 숫자는 실제 실행 결과에서 가져온다.
- 바꾼 코드는 `CodeBlock`의 `data-diff`로 보인다. `+`·`-` 글자를 그대로 둔다.
- 만든 문서는 기록 안 카드 하나로 가리킨다. 같은 문서가 고쳐지면 새 카드를 더하고 메타에 「고침」과 시각을 쓴다.
- 문서 칸 안의 글은 `cherrie-prose--sm`이다. 칸 제목이 문서 제목(`h2`)이고, 문서 안의 절(개요 · 원인 …)은 한 층 아래 `h3`다. 칸 제목보다 글 제목이 커 보이지 않는다(`Markdown` 규칙).

## 해야 할 것

README에 「해야 할 것」 절이 없다. 공통 규칙은 [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md)와 규칙 요약 <https://yjun1806.github.io/armatura/dist/AGENTS.armatura.md>를 따른다.

## 하지 말 것

- 도구 호출을 모두 펼쳐 기록을 로그 덤프로 만들지 않는다.
- 문서를 새 창·새 쪽으로 열어 기록을 잃게 하지 않는다.
- 문서 칸을 둘 이상 겹쳐 열지 않는다. 다른 문서는 같은 칸의 내용을 바꾼다.

## 좁은 폭

### 반응형

- 1024px 이상: 사이드 240 · 기록 · 문서 칸 480 세 열이다. 기록 열은 `TemplateChat`과 같은 폭 공식(얼굴 칸 28 + 간격 10 + `measure`)으로 가운데에 서고, 문서 칸이 열려 본문이 좁아지면 쪽 여백까지 줄어든다. 이 폭을 앱 틀의 본문 폭(`--_content`)으로 걸어, 문서 칸을 닫아도 작업 이름과 기록 열이 한 세로선에서 시작한다.
- 1024px 미만: 문서 칸이 기록 위에 그림자를 두고 뜬다(`AppShell` 규칙). 768px 미만에서 작업 목록은 서랍이 되고, 문서 칸은 화면 폭 전체를 덮는다.
- 문서 카드는 폭을 내용에 맞춘다. 카드 안이 한쪽만 비지 않는다.
- 640px 미만에서 AI 기록의 글·발이 얼굴 칸 아래로 내려와 쪽 시작선에서 시작한다(`TemplateChat`과 같은 이 화면의 배치).
- 사이트 밀도는 `regular`다.

## 접근성

| 키 | 동작 |
| --- | --- |
| Esc | 포커스가 칸 머리로 가고, Esc·닫기는 누른 카드로 포커스를 돌려준다. |

부품마다의 키와 낭독 규칙은 각 부품 짝 문서의 「접근성」에 있다. 공통 규칙은 [접근성](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/accessibility.md).

## 쓰인 부품의 하지 말 것

부품마다 README 「하지 말 것」 항목의 첫 문장이다. 전문과 예시는 그 부품의 짝 문서에 있다.

### AppShell

- 본문 말고 `body`가 스크롤하게 하지 않는다.
- 서랍 안 사이드바에 데스크톱과 다른 항목을 두지 않는다.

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

### Chat

- 상대 메시지에도 말풍선을 씌우지 않는다.
- 내 말을 키 컬러나 진한 색으로 칠하지 않는다.
- 위를 읽는 사람을 새 메시지 때문에 바닥으로 끌어내리지 않는다.
- 오류를 토스트로만 알리지 않는다.

### Avatar

- 머리글자를 세 글자 이상 넣지 않는다.
- 상태 점을 장식으로 쓰지 않는다.
- 아바타를 눌러 동작하게 하려면 `button`으로 감싼다.

### Markdown

- 글 묶음에 최대 폭을 따로 달아 본문 칸보다 좁게 자르지 않는다.
- **정화 없이 `innerHTML` 에 변환 결과를 넣지 않는다.** marked 는 HTML 을 걸러 주지 않아 스크립트가 그대로 실행될 수 있다.
- `render` 를 부르지 않고 `marked.parse` 결과를 직접 붙이지 않는다.

### CodeBlock

- 코드에 리터럴 색을 직접 입히지 않는다.
- highlight.js 기본 테마 CSS 를 함께 불러오지 않는다.
- 사용자 입력을 이스케이프 없이 `pre > code` 안에 넣지 않는다.

### Text

- 연한 `--subtle`로 꼭 읽어야 할 문장을 쓰지 않는다.
- 새 글자 크기를 만들지 않는다.
- 화면마다 `toLocaleString`으로 날짜를 따로 짜지 않는다.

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

`components/TemplateAgentWork/preview.html` 그대로다. 미리보기용 `standalone.js` 한 줄만 Cherrie 두 줄로 바꾸고, 상대 주소를 공개 주소로 바꿨다. 그려진 모양: <https://yjun1806.github.io/armatura/components/TemplateAgentWork/preview.html>

```html
<!doctype html>
<html lang="ko" data-density="regular"><head>
<meta charset="utf-8"><title>TemplateAgentWork — preview</title><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="https://yjun1806.github.io/armatura/dist/armatura.css">
<script src="https://yjun1806.github.io/armatura/dist/armatura.js"></script>
<style>
  body { margin: 0; padding: var(--cherrie-space-16); background: var(--cherrie-bg); } /* spacing: 견본 틀 바깥 여백 */
  .pv-device { height: calc(100vh - 2 * var(--cherrie-space-16)); min-height: 560px; border: 1px solid var(--cherrie-border-strong); border-radius: var(--cherrie-radius-lg); overflow: hidden; }
  /* 화면 배치: 본문은 작업 기록(스크롤) 위, 입력 칸 아래 두 줄이다. 만든 문서는 앱 틀의 넓은 상세 칸(480)에 열린다.
     기록 줄과 입력 칸은 같은 폭(얼굴 칸 28 + 간격 10 + measure)으로 가운데에 서고, 상세가 열려 본문이 좁아지면 쪽 여백까지 줄어든다.
     이 폭을 앱 틀의 본문 폭(--_content)으로 걸어, 상단 막대 제목도 같은 공식으로 기록 열과 한 세로선에서 시작한다(문서 칸을 닫아도) */
  .aw-shell.cherrie-app-shell { --_content: calc(var(--cherrie-measure) + 28px + var(--cherrie-space-10)); }
  .aw-main.cherrie-app-shell__main { --aw-side: max(var(--cherrie-page-gutter), calc((100% - var(--_content)) / 2)); display: grid; grid-template-rows: minmax(0, 1fr) auto; padding: 0; overflow: hidden; }
  .aw-main > .cherrie-chat { padding: var(--cherrie-page-pad-top) var(--aw-side) var(--cherrie-gap-block); }
  .aw-foot { display: grid; gap: var(--cherrie-gap-tight); padding: 0 var(--aw-side) var(--cherrie-gap-block); }
  .aw-foot > p { text-align: center; }
  /* 기록 속 문서 카드: 카드 폭을 내용에 맞춘다(한쪽만 비지 않게). 아이콘 · 제목과 메타 두 줄 */
  .aw-doc.cherrie-card { inline-size: fit-content; max-inline-size: 100%; text-decoration: none; }
  .aw-doc .cherrie-card__head { justify-content: flex-start; align-items: center; }
  .aw-doc .cherrie-card__head > .cherrie-icon { flex: none; }
  .aw-detail-meta { margin: 0; }
  /* 640px 미만: AI 기록의 글·발이 얼굴 칸 아래로 내려와 쪽 시작선에서 시작한다. 얼굴은 이름 줄 앞에 남는다(Chat 부품의 기본 배치는 그대로) */
  @media (max-width: 639.98px) {
    .aw-main .cherrie-chat__msg:not(.cherrie-chat__msg--mine):has(> .cherrie-chat__head) > :is(.cherrie-chat__text, .cherrie-chat__cites, .cherrie-chat__foot) { grid-column: 1 / -1; }
    .aw-main .cherrie-chat__msg:has(> .cherrie-chat__head) > .cherrie-chat__avatar { grid-row: auto; align-self: center; }
  }
</style></head>
<body class="cherrie-root">
<div class="pv-device">
<div class="cherrie-app-shell cherrie-app-shell--wide-detail aw-shell" data-cherrie="app-shell">
  <a class="cherrie-app-shell__skip" href="#aw-main">본문으로 건너뛰기</a>
  <div class="cherrie-app-shell__grid">
    <div class="cherrie-app-shell__side">
      <nav class="cherrie-sidebar" data-cherrie="sidebar" data-select aria-label="작업 목록">
        <p class="cherrie-sidebar__brand">AI 도우미</p>
        <div class="cherrie-sidebar__group">
          <ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="https://yjun1806.github.io/armatura/components/TemplateAiStart/preview.html"><i class="cherrie-icon" data-icon="pencil-simple"></i><span class="cherrie-sidebar__label">새 작업</span></a></li>
          </ul>
        </div>
        <div class="cherrie-sidebar__group">
          <p class="cherrie-sidebar__group-title">진행 중</p>
          <ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><span class="cherrie-sidebar__label">예약 취소 수수료 계산 고치기</span></a></li>
          </ul>
        </div>
        <div class="cherrie-sidebar__group">
          <p class="cherrie-sidebar__group-title">끝난 작업</p>
          <ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#"><span class="cherrie-sidebar__label">주문 내보내기 열 순서 맞추기</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><span class="cherrie-sidebar__label">가입 메일 다시 보내기</span></a></li>
          </ul>
        </div>
      </nav>
    </div>
    <header class="cherrie-app-shell__top">
      <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-app-shell__menu" data-cherrie-open="aw-nav" aria-label="메뉴 열기" aria-haspopup="dialog"><i class="cherrie-icon" data-icon="list"></i></button>
      <h1 class="cherrie-app-shell__title">예약 취소 수수료 계산 고치기</h1>
      <div class="cherrie-app-shell__spacer"></div>
      <div class="cherrie-app-shell__actions">
        <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" id="aw-toggle" data-cherrie-toggle="aw-doc" aria-controls="aw-doc" aria-expanded="false" aria-label="만든 문서 보기"><i class="cherrie-icon" data-icon="sidebar-simple"></i></button>
      </div>
    </header>
    <main class="cherrie-app-shell__main aw-main" id="aw-main" tabindex="-1">
      <div class="cherrie-chat" id="aw-log" data-cherrie="chat" role="log" aria-live="polite" aria-label="작업 기록">
        <div data-cherrie-part="message" class="cherrie-chat__msg cherrie-chat__msg--mine">
          <div data-cherrie-part="text" class="cherrie-chat__text">예약 시작 24시간 안에 취소해도 수수료가 0원으로 나오는 경우가 있어. 고치고, 바꾼 내용을 팀이 읽을 설계 문서로 정리해 줘.</div>
          <div class="cherrie-chat__foot"><time class="cherrie-chat__time">10:12</time></div>
        </div>

        <div data-cherrie-part="message" class="cherrie-chat__msg">
          <div class="cherrie-chat__avatar"><span class="cherrie-avatar cherrie-avatar--sm" role="img" aria-label="AI 도우미"><i class="cherrie-icon" data-icon="sparkle" data-weight="fill"></i></span></div>
          <div class="cherrie-chat__head"><span class="cherrie-chat__author">AI 도우미</span><time class="cherrie-chat__time">10:14</time></div>
          <div data-cherrie-part="text" class="cherrie-chat__text cherrie-prose cherrie-prose--sm">
            <details>
              <summary>파일 세 개를 읽었습니다</summary>
              <ul>
                <li><code>src/booking/cancel.js</code></li>
                <li><code>src/booking/cancel.test.js</code></li>
                <li><code>docs/policy/refund.md</code></li>
              </ul>
            </details>
            <p>원인을 찾았습니다. 남은 시간을 시간 단위로 반올림한 뒤 24와 견줘서, 23시간 30분 이상 24시간 미만 남은 취소가 24시간으로 계산되어 수수료가 붙지 않았습니다.</p>
            <figure class="cherrie-code-block" data-cherrie="code-block" data-file="src/booking/cancel.js" data-lang="javascript" data-diff><pre><code>-  const hours = Math.round((startsAt - now) / HOUR);
-  const late = hours &lt; 24;
+  const late = startsAt - now &lt; 24 * HOUR;</code></pre></figure>
          </div>
          <div class="cherrie-chat__foot">
            <span class="cherrie-chat__actions"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-chat-copy aria-label="기록 복사"><i class="cherrie-icon" data-icon="copy"></i></button></span>
          </div>
        </div>

        <div data-cherrie-part="message" class="cherrie-chat__msg">
          <div class="cherrie-chat__avatar"><span class="cherrie-avatar cherrie-avatar--sm" role="img" aria-label="AI 도우미"><i class="cherrie-icon" data-icon="sparkle" data-weight="fill"></i></span></div>
          <div class="cherrie-chat__head"><span class="cherrie-chat__author">AI 도우미</span><time class="cherrie-chat__time">10:21</time></div>
          <div data-cherrie-part="text" class="cherrie-chat__text cherrie-prose cherrie-prose--sm">
            <details>
              <summary>시험 두 개를 더하고 돌렸습니다</summary>
              <ul>
                <li>23시간 40분 남은 취소에 수수료가 붙는지</li>
                <li>24시간 정각에 남은 취소는 수수료가 없는지</li>
              </ul>
            </details>
            <p>설계 문서 초안을 만들었습니다. 원인, 고친 내용, 시험한 경우를 담았습니다.</p>
            <a class="cherrie-card cherrie-card--interactive aw-doc" href="#aw-doc" data-open-doc>
              <div class="cherrie-card__head"><i class="cherrie-icon" data-icon="file-text"></i><div><div class="cherrie-card__title">예약 취소 수수료: 원인과 고친 내용</div><div class="cherrie-card__meta">문서 · 10:21 만듦</div></div></div>
            </a>
          </div>
          <div class="cherrie-chat__foot">
            <span class="cherrie-chat__actions"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-chat-copy aria-label="기록 복사"><i class="cherrie-icon" data-icon="copy"></i></button></span>
          </div>
        </div>

        <div data-cherrie-part="message" class="cherrie-chat__msg cherrie-chat__msg--mine">
          <div data-cherrie-part="text" class="cherrie-chat__text">배포 순서도 문서에 넣어 줘.</div>
          <div class="cherrie-chat__foot"><time class="cherrie-chat__time">10:24</time></div>
        </div>

        <div data-cherrie-part="message" class="cherrie-chat__msg">
          <div class="cherrie-chat__avatar"><span class="cherrie-avatar cherrie-avatar--sm" role="img" aria-label="AI 도우미"><i class="cherrie-icon" data-icon="sparkle" data-weight="fill"></i></span></div>
          <div class="cherrie-chat__head"><span class="cherrie-chat__author">AI 도우미</span><time class="cherrie-chat__time">10:26</time></div>
          <div data-cherrie-part="text" class="cherrie-chat__text cherrie-prose cherrie-prose--sm">
            <p>문서 끝에 「배포」 절을 더했습니다. 고친 계산은 한 번에 내보내고, 첫 주 동안 수수료가 붙은 취소 건수를 따로 봅니다.</p>
            <a class="cherrie-card cherrie-card--interactive aw-doc" href="#aw-doc" data-open-doc>
              <div class="cherrie-card__head"><i class="cherrie-icon" data-icon="file-text"></i><div><div class="cherrie-card__title">예약 취소 수수료: 원인과 고친 내용</div><div class="cherrie-card__meta">문서 · 10:26 고침</div></div></div>
            </a>
          </div>
          <div class="cherrie-chat__foot">
            <span class="cherrie-chat__actions"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-chat-copy aria-label="기록 복사"><i class="cherrie-icon" data-icon="copy"></i></button></span>
          </div>
        </div>
      </div>

      <div class="aw-foot">
        <form class="cherrie-composer" id="aw-composer" data-cherrie="composer">
          <textarea class="cherrie-composer__input" rows="1" placeholder="이어서 시킬 일을 적으세요" aria-label="메시지"></textarea>
          <div class="cherrie-composer__bar">
            <div class="cherrie-composer__tools">
              <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon" aria-label="파일 붙이기"><i class="cherrie-icon" data-icon="paperclip"></i></button>
            </div>
            <span class="cherrie-composer__hint">Enter 보내기 · Shift+Enter 줄바꿈</span>
            <button type="submit" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm cherrie-btn--icon cherrie-composer__send" aria-label="보내기"><i class="cherrie-icon" data-icon="arrow-up"></i></button>
            <button type="button" data-cherrie-part="stop" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm cherrie-composer__stop">멈추기</button>
          </div>
        </form>
        <p class="cherrie-text cherrie-text--sm cherrie-text--muted">바꾼 코드는 합치기 전에 사람이 검토합니다.</p>
      </div>
    </main>

    <aside class="cherrie-app-shell__detail" id="aw-doc" aria-labelledby="aw-doc-title" hidden>
      <div class="cherrie-app-shell__detail-head">
        <h2 class="cherrie-app-shell__detail-title" id="aw-doc-title" tabindex="-1">예약 취소 수수료: 원인과 고친 내용</h2>
        <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon" id="aw-copy" aria-label="문서 복사"><i class="cherrie-icon" data-icon="copy"></i></button>
        <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon" data-cherrie-close aria-label="문서 닫기"><i class="cherrie-icon" data-icon="x"></i></button>
      </div>
      <div class="cherrie-app-shell__detail-body">
        <p class="cherrie-text cherrie-text--sm cherrie-text--muted aw-detail-meta">문서 · 10:26 고침 · AI 도우미가 씀</p>
        <article class="cherrie-prose cherrie-prose--sm" id="aw-doc-body">
          <h3>개요</h3>
          <p>예약 시작 24시간 안에 취소하면 결제 금액의 10%를 수수료로 받는다(<code>docs/policy/refund.md</code>). 남은 시간이 23시간 30분 이상 24시간 미만인 취소에서 이 수수료가 빠졌다.</p>
          <h3>원인</h3>
          <p><code>cancel.js</code>가 남은 시간을 시간 단위로 반올림한 뒤 24와 견줬다. 23시간 40분은 24로 반올림되어 「24시간 안」이 아니게 된다.</p>
          <h3>고친 내용</h3>
          <ul>
            <li>반올림을 없애고 밀리초끼리 견준다: <code>startsAt - now &lt; 24 * HOUR</code>.</li>
            <li>경계는 그대로다. 정확히 24시간 남은 취소는 수수료가 없다.</li>
          </ul>
          <h3>시험</h3>
          <div class="cherrie-prose__scroll">
            <table>
              <thead><tr><th>남은 시간</th><th>고치기 전</th><th>고친 뒤</th></tr></thead>
              <tbody>
                <tr><td>25시간</td><td>수수료 없음</td><td>수수료 없음</td></tr>
                <tr><td>24시간 정각</td><td>수수료 없음</td><td>수수료 없음</td></tr>
                <tr><td>23시간 40분</td><td>수수료 없음</td><td>10%</td></tr>
                <tr><td>2시간</td><td>10%</td><td>10%</td></tr>
              </tbody>
            </table>
          </div>
          <h3>배포</h3>
          <ol>
            <li>고친 계산을 한 번에 내보낸다. 이미 끝난 취소의 수수료는 다시 계산하지 않는다.</li>
            <li>첫 주 동안 수수료가 붙은 취소 건수를 날마다 본다.</li>
            <li>고객 문의가 늘면 안내 문구를 함께 고친다.</li>
          </ol>
        </article>
      </div>
    </aside>
  </div>

  <dialog class="cherrie-overlay cherrie-overlay--drawer cherrie-app-shell__drawer" id="aw-nav" data-cherrie="drawer" aria-label="작업 목록">
    <section class="cherrie-drawer cherrie-drawer--left">
      <div class="cherrie-drawer__head"><h2 class="cherrie-drawer__title">AI 도우미</h2><button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button></div>
      <div class="cherrie-drawer__body">
        <nav class="cherrie-sidebar" data-cherrie="sidebar" data-select aria-label="작업 목록">
          <div class="cherrie-sidebar__group"><ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="https://yjun1806.github.io/armatura/components/TemplateAiStart/preview.html"><i class="cherrie-icon" data-icon="pencil-simple"></i><span class="cherrie-sidebar__label">새 작업</span></a></li>
          </ul></div>
          <div class="cherrie-sidebar__group"><p class="cherrie-sidebar__group-title">진행 중</p><ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><span class="cherrie-sidebar__label">예약 취소 수수료 계산 고치기</span></a></li>
          </ul></div>
          <div class="cherrie-sidebar__group"><p class="cherrie-sidebar__group-title">끝난 작업</p><ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#"><span class="cherrie-sidebar__label">주문 내보내기 열 순서 맞추기</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><span class="cherrie-sidebar__label">가입 메일 다시 보내기</span></a></li>
          </ul></div>
        </nav>
      </div>
    </section>
  </dialog>
</div>
</div>

<script>
(() => {
  function hhmm(d) { return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; }
  // Chat 이 만든 메시지의 얼굴(이름 첫 글자)을 마크업의 AI 얼굴(sparkle)로 바꾼다
  function face(msg) {
    const av = msg && msg.querySelector(".cherrie-chat__avatar");
    if (!av) return msg;
    const span = document.createElement("span");
    span.className = "cherrie-avatar cherrie-avatar--sm"; span.setAttribute("role", "img"); span.setAttribute("aria-label", "AI 도우미");
    span.appendChild(Cherrie.icon("sparkle", { weight: "fill" }));
    av.replaceChildren(span);
    return msg;
  }
  function start() {
    const shell = document.querySelector(".cherrie-app-shell");
    const log = document.getElementById("aw-log");
    const doc = document.getElementById("aw-doc");
    const toggle = document.getElementById("aw-toggle");
    const composer = document.getElementById("aw-composer");
    // 앱 틀이 1024px 이상이면 문서 칸을 처음부터 열어 둔다. 좁으면 본문 위에 뜨므로 닫아 두고, 기록 속 문서 카드나 위 단추로 연다
    if (shell.getBoundingClientRect().width >= 1024) { doc.hidden = false; toggle.setAttribute("aria-expanded", "true"); }
    Cherrie.chat.scrollToEnd(log, false);
    log.addEventListener("click", e => {
      const card = e.target.closest("[data-open-doc]");
      if (!card) return;
      e.preventDefault();
      Cherrie.appShell.openDetail("aw-doc", card);
      toggle.setAttribute("aria-expanded", "true");
    });
    doc.addEventListener("click", e => { if (e.target.closest("[data-cherrie-close]")) toggle.setAttribute("aria-expanded", "false"); });
    document.getElementById("aw-copy").addEventListener("click", () => {
      const text = document.getElementById("aw-doc-body").innerText;
      navigator.clipboard.writeText(text).then(() => Cherrie.toast.show({ tone: "success", title: "문서를 복사했습니다" }), () => Cherrie.toast.show({ tone: "danger", title: "복사하지 못했습니다" }));
    });
    // 이 견본에는 일을 하는 모델이 없다. 보낸 글을 기록에 넣고 그 사실을 알린다
    // 답을 기다리는 동안 입력 칸은 「멈추기」를 보이고 다시 보내지 않는다(TemplateChat 과 같다). 타이머는 하나만 둔다
    let timer = null;
    function stopReply() {
      clearTimeout(timer); timer = null;
      Cherrie.chat.typing(log, false);
      Cherrie.composer.setStreaming(composer, false);
    }
    composer.addEventListener("cherrie-composer:stop", stopReply);
    composer.addEventListener("cherrie-composer:send", e => {
      if (timer) { e.preventDefault(); return; }
      Cherrie.chat.append(log, { mine: true, text: e.detail.text, time: hhmm(new Date()) });
      Cherrie.composer.setStreaming(composer, true);
      face(Cherrie.chat.typing(log, true, { author: "AI 도우미" }));
      timer = setTimeout(() => {
        stopReply();
        Cherrie.chat.append(log, face(Cherrie.chat.message({ author: "AI 도우미", time: hhmm(new Date()), text: "이 견본에는 작업을 하는 모델이 연결되어 있지 않습니다. 보낸 글은 기록에 남습니다." })));
      }, 900);
    });
  }
  if (window.Cherrie && document.readyState !== "loading") start(); else window.addEventListener("DOMContentLoaded", start);
})();
</script>
</body></html>
```

## 관련

- 쓰인 부품: [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Chat](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Chat.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md), [Markdown](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Markdown.md), [CodeBlock](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/CodeBlock.md), [Text](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Text.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Toast](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toast.md)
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
