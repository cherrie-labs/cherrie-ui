# AiStart

Cherrie 템플릿(화면 견본, 분류: AI, 밀도: `regular`). 「무엇부터 시작할까요?」 제목 아래 큰 입력 칸과 추천 작업을 두는 AI 첫 화면 견본이다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=TemplateAiStart>
- 원천: <https://yjun1806.github.io/armatura/components/TemplateAiStart/README.md>, <https://yjun1806.github.io/armatura/components/TemplateAiStart/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 이 템플릿 스타일로 만들기

1. 아래 「전체 마크업」을 새 HTML 파일로 저장한다. Cherrie 두 줄(`armatura.css`·`armatura.js`)은 공개 주소로 넣어 두었다.
2. 제품이면 두 줄을 「불러올 파일」의 이 템플릿 묶음 주소 두 줄(판 고정)로 바꾼다. 부품을 더 쓰면 그 부품까지 합친 묶음으로 바꾼다.
3. 바깥 틀은 그대로 둔다. 이 견본의 배치 부품은 [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md)이다.
4. 「화면 순서」의 자리마다 글과 데이터를 제품 것으로 바꿔 끼운다. 본문 글, 표·목록 행, `<script>` 안 데이터 배열이 바꿀 자리다.
5. 클래스 이름, `data-*`·`aria-*` 속성 이름과 키워드 값(`data-cherrie="…"`, `aria-expanded` 등), `<style>`의 배치 규칙은 바꾸지 않는다. 사람이 읽는 속성 값(`aria-label`, 오류 문구 `data-error-*`)은 제품 글로 바꾼다. 새 자리가 필요하면 아래 부품의 짝 문서에서 마크업을 옮긴다.
6. 쓰인 부품: [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md), [Heading](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Heading.md), [Chat](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Chat.md), [Composer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Composer.md), [Tag](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tag.md), [Select](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Select.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Toast](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toast.md). 부품마다 짝 문서의 「하지 말 것」을 지킨다.
7. 「바꿔 쓸 때 지킬 것」과 「하지 말 것」을 지킨다.
8. 「끝나면 확인할 것」을 돈다.

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add TemplateAiStart
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 템플릿이 쓰는 CSS 파일 38개(토큰 포함)와 스크립트 27개 · 아이콘 14개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 39.9KB · JS 약 85.0KB다(전체 압축판은 CSS 42.4KB · JS 167.0KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/app-shell.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/card.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/copy-button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/example.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/heading.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/page.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/section-summary.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/section.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/sidebar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/toast.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-up.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/brackets-curly.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/list.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/list-bullets.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/magnifying-glass.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/paperclip.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/pencil-simple.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/table.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/example.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-runtime.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-stack.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-app-shell.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-channel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chat-panel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-float.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-composer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-copy-button.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-segmented.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-sidebar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-toast.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-start.min.js"></script>
```

이 묶음에 든 아이콘: `arrow-up`, `brackets-curly`, `caret-down`, `check`, `copy`, `list`, `list-bullets`, `magnifying-glass`, `paperclip`, `pencil-simple`, `table`, `trash`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `app-shell.css`, `avatar.css`, `bottom-sheet.css`, `button.css`, `card.css`, `chart.css`, `chat.css`, `code-block.css`, `context-menu.css`, `copy-button.css`, `diagram.css`, `dialog.css`, `drawer.css`, `example.css`, `field.css`, `heading.css`, `icon.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `page.css`, `prose.css`, `section-summary.css`, `section.css`, `segmented.css`, `select.css`, `sidebar.css`, `skeleton.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `toast.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `chart.js`, `chat.js`, `code-block.js`, `diagram-render.js`, `example.js`, `h-app-shell.js`, `h-bottom-sheet.js`, `h-channel.js`, `h-chart.js`, `h-chat-panel.js`, `h-chat.js`, `h-composer.js`, `h-copy-button.js`, `h-dialog.js`, `h-float.js`, `h-listbox.js`, `h-runtime.js`, `h-segmented.js`, `h-select.js`, `h-sidebar.js`, `h-stack.js`, `h-start.js`, `h-toast.js`, `mermaid.js`. 아이콘: `arrow-up`, `brackets-curly`, `caret-down`, `check`, `copy`, `list`, `list-bullets`, `magnifying-glass`, `paperclip`, `pencil-simple`, `table`, `trash`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 푸는 문제

- 새 대화를 여는 사람이 할 일을 바로 적게 한다. 화면에서 눈에 가장 먼저 들어오는 것은 제목과 입력 칸이다.
- 무엇을 시킬지 모르는 사람에게 추천 작업 네 개를 보인다. 누르면 그 작업의 첫 문장이 입력 칸에 들어가고, 보내기는 사람이 누른다.
- 붙인 파일은 입력 칸 안 위쪽에 칩으로 보이고, 칩마다 뺄 수 있다.

## 화면 순서

1. **왼쪽 대화 목록:** 「새 대화」가 흰 알약(지금 화면)이고, 아래에 날짜 묶음의 지난 대화.
2. **제목 묶음:** `h1` 「무엇부터 시작할까요?」(`cherrie-heading--display`)와 한 줄 설명. 가운데 정렬이다.
3. **입력 칸:** 붙인 파일 칩 줄 · 세 줄 높이의 글 칸 · 아래 막대(파일 붙이기 · 답하는 방식 고르기 · 보내기).
4. **추천 작업:** 절 제목과 카드 네 개(아이콘 · 이름 · 한 줄 설명).

## 쓰는 컴포넌트

`AppShell` · `SidebarNav` · `Heading`(`cherrie-heading-group`·`--display`·`__desc`) · `Composer` · `Tag`(지우기 단추) · `Select`(`--sm`) · `Section` · `Card`(`--interactive`, `button`) · `Avatar` · `Toast`.

## 행동

- 추천 카드를 누르면 `Cherrie.get(입력 틀).setValue(글)`이 그 작업의 첫 문장을 입력 칸에 넣고 포커스한다.
- 칩의 빼기 단추를 누르면 칩이 사라지고 포커스가 이웃 칩의 빼기 단추로 간다. 마지막 칩이면 글 칸으로 간다. 칩이 없으면 칩 줄이 숨는다.
- 보내면 대화 화면(`TemplateChat`)으로 넘어가는 자리다. 견본은 토스트로 알리고 글을 지우지 않는다.

## 바꿔 쓸 때 지킬 것

- 추천 작업은 이 제품이 실제로 하는 일만 쓴다. 이름은 동사로 끝나는 짧은 말(「글 다듬기」), 설명은 무엇을 해 주는지 한 문장이다.
- 추천 작업은 넷 안팎으로 둔다. 많아지면 입력 칸보다 목록이 먼저 읽힌다.
- 칩의 빼기 단추 이름(`aria-label`)에 파일 이름을 넣는다.
- 답하는 방식 고르기처럼 입력 칸 아래 막대에 두는 조작은 둘 안팎이다. 나머지는 설정으로 보낸다.

## 해야 할 것

README에 「해야 할 것」 절이 없다. 공통 규칙은 [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md)와 규칙 요약 <https://yjun1806.github.io/armatura/dist/AGENTS.armatura.md>를 따른다.

## 하지 말 것

- 추천 카드를 누르자마자 보내지 않는다. 사람이 문장을 고칠 틈을 둔다.
- 제목 묶음과 입력 칸을 왼쪽에 붙여 오른쪽만 비게 두지 않는다.
- 첫 화면에 사용 후기·실적 숫자 같은 홍보 문구를 넣지 않는다.

## 좁은 폭

### 반응형

- 제목 · 입력 칸 · 추천 작업은 한 열(`measure`)로 본문 가운데에 선다. 좌우 여백이 같고, 본문이 높으면 세로로도 가운데다. 내용이 본문보다 길면(390×667, 1440×700) 위에서부터 붙고 본문이 스크롤한다. 세로 가운데를 `align-content: center`로 걸면 넘칠 때 제목이 스크롤로 닿지 않는 위쪽으로 잘려 나간다. 그래서 열에 `margin-block: auto`를 건다.
- 앱 틀의 본문 폭(`--_content`)도 `measure`로 건다. 상단 막대의 얼굴이 입력 칸 오른쪽 끝선에 선다. 기본 본문 폭(`content-max`)으로 두면 2560px 화면에서 얼굴이 열 끝(1740)도 화면 끝도 아닌 2000 언저리에 뜬다.
- 추천 카드는 두 열이다. 앱 틀이 600px 미만이면 한 열로 쌓인다.
- 768px 미만에서 대화 목록은 서랍이 된다. 640px 미만에서 칩의 빼기 단추는 보이는 16px을 두고 누를 영역만 칩 안에서 넓힌다(`Tag` 규칙).
- 사이트 밀도는 `regular`다.

## 접근성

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

### Heading

- `cherrie-heading` 안에 배지·단추를 넣지 않는다.
- 모양이 마음에 든다는 이유로 태그 단계를 바꾸지 않는다.
- `display`·`display-lg`를 절 제목에 쓰지 않는다.

### Chat

- 상대 메시지에도 말풍선을 씌우지 않는다.
- 내 말을 키 컬러나 진한 색으로 칠하지 않는다.
- 위를 읽는 사람을 새 메시지 때문에 바닥으로 끌어내리지 않는다.
- 오류를 토스트로만 알리지 않는다.

### Composer

- 보내는 동안 칸을 꺼서 다음 글을 못 쓰게 하지 않는다.
- Enter를 줄바꿈으로, Ctrl+Enter를 보내기로 바꾸지 않는다.

### Tag

- 태그에 상태 색을 입히지 않는다.
- 일반 태그를 눌러 동작하게 만들지 않는다.
- 긴 문장을 태그에 넣지 않는다.

### Select

- label 없이 쓰지 않는다.
- 동작을 일으키는 용도로 쓰지 않는다.
- 트리거(`cherrie-select__trigger`)를 마크업에 직접 쓰지 않는다.
- 꺼진 칸을 `opacity`로 흐리지 않는다.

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

`components/TemplateAiStart/preview.html` 그대로다. 미리보기용 `standalone.js` 한 줄만 Cherrie 두 줄로 바꾸고, 상대 주소를 공개 주소로 바꿨다. 그려진 모양: <https://yjun1806.github.io/armatura/components/TemplateAiStart/preview.html>

```html
<!doctype html>
<html lang="ko" data-density="regular"><head>
<meta charset="utf-8"><title>TemplateAiStart — preview</title><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="https://yjun1806.github.io/armatura/dist/armatura.css">
<script src="https://yjun1806.github.io/armatura/dist/armatura.js"></script>
<style>
  body { margin: 0; padding: var(--cherrie-space-16); background: var(--cherrie-bg); } /* spacing: 견본 틀 바깥 여백 */
  .pv-device { height: calc(100vh - 2 * var(--cherrie-space-16)); min-height: 560px; border: 1px solid var(--cherrie-border-strong); border-radius: var(--cherrie-radius-lg); overflow: hidden; }
  /* 화면 배치: 제목 · 입력 칸 · 추천 작업 세 덩어리를 한 열(measure)로 본문 가운데에 세운다. 본문이 높으면 세로로도 가운데다.
     세로 가운데는 margin-block: auto 로 건다 — 내용이 본문보다 길면 여백이 0 이 되어 위에서부터 붙고, 제목이 스크롤로 닿지 않는 위쪽으로 잘려 나가지 않는다.
     열은 가운데에 서므로 좌우 여백이 같다. 덩어리 사이는 gap-section 이다 */
  /* 앱 틀의 본문 폭(--_content)을 이 열 폭(measure)으로 건다 — 상단 막대의 얼굴이 입력 칸 오른쪽 끝선에 선다.
     기본 본문 폭(content-max)으로 두면 넓은 화면에서 얼굴이 열과 화면 끝 어디에도 맞지 않는 곳에 뜬다 */
  .as-shell.cherrie-app-shell { --_content: var(--cherrie-measure); }
  .as-main.cherrie-app-shell__main { display: grid; }
  .as-start { display: grid; gap: var(--cherrie-gap-section); inline-size: min(100%, var(--cherrie-measure)); margin: auto; }
  .as-start .cherrie-heading-group { text-align: center; }
  .as-composer .cherrie-composer__input { min-height: calc(3 * var(--cherrie-type-body-line)); }
  .as-files { display: flex; flex-wrap: wrap; gap: var(--cherrie-gap-tight); }
  .as-tasks { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--cherrie-gap-block); }
  .as-task .cherrie-card__head { justify-content: flex-start; align-items: center; }
  .as-task .cherrie-card__head > .cherrie-icon { flex: none; }
  @container cherrie-app-shell (max-width: 599px) { .as-tasks { grid-template-columns: minmax(0, 1fr); } }
</style></head>
<body class="cherrie-root">
<div class="pv-device">
<div class="cherrie-app-shell as-shell" data-cherrie="app-shell">
  <a class="cherrie-app-shell__skip" href="#as-main">본문으로 건너뛰기</a>
  <div class="cherrie-app-shell__grid">
    <div class="cherrie-app-shell__side">
      <nav class="cherrie-sidebar" data-cherrie="sidebar" data-select aria-label="대화 목록">
        <p class="cherrie-sidebar__brand">AI 도우미</p>
        <div class="cherrie-sidebar__group">
          <ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="pencil-simple" data-weight="fill"></i><span class="cherrie-sidebar__label">새 대화</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="magnifying-glass"></i><span class="cherrie-sidebar__label">대화 찾기</span></a></li>
          </ul>
        </div>
        <div class="cherrie-sidebar__group">
          <p class="cherrie-sidebar__group-title">오늘</p>
          <ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="https://yjun1806.github.io/armatura/components/TemplateChat/preview.html"><span class="cherrie-sidebar__label">주문 목록에 상태 거르기 붙이기</span></a></li>
            <li><a class="cherrie-sidebar__item" href="https://yjun1806.github.io/armatura/components/TemplateAgentWork/preview.html"><span class="cherrie-sidebar__label">예약 취소 수수료 계산 고치기</span></a></li>
          </ul>
        </div>
        <div class="cherrie-sidebar__group">
          <p class="cherrie-sidebar__group-title">지난 7일</p>
          <ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#"><span class="cherrie-sidebar__label">예약 달력 좁은 폭 정리</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><span class="cherrie-sidebar__label">가입 환영 메일 초안</span></a></li>
          </ul>
        </div>
      </nav>
    </div>
    <header class="cherrie-app-shell__top">
      <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-app-shell__menu" data-cherrie-open="as-nav" aria-label="메뉴 열기" aria-haspopup="dialog"><i class="cherrie-icon" data-icon="list"></i></button>
      <div class="cherrie-app-shell__spacer"></div>
      <div class="cherrie-app-shell__actions">
        <span class="cherrie-avatar cherrie-avatar--sm" role="img" aria-label="김하늘">김</span>
      </div>
    </header>
    <main class="cherrie-app-shell__main as-main" id="as-main" tabindex="-1">
      <div class="as-start">
        <div class="cherrie-heading-group">
          <h1 class="cherrie-heading cherrie-heading--display">무엇부터 시작할까요?</h1>
          <p class="cherrie-heading__desc">할 일을 적거나 파일을 붙이면 대화가 시작됩니다.</p>
        </div>

        <form class="cherrie-composer as-composer" id="as-composer" data-cherrie="composer">
          <div class="as-files" id="as-files" role="list" aria-label="붙인 파일">
            <span class="cherrie-tag" role="listitem">회의록_1204.pdf<button type="button" class="cherrie-tag__remove" aria-label="회의록_1204.pdf 빼기"><i class="cherrie-icon" data-icon="x"></i></button></span>
            <span class="cherrie-tag" role="listitem">요구사항_v2.docx<button type="button" class="cherrie-tag__remove" aria-label="요구사항_v2.docx 빼기"><i class="cherrie-icon" data-icon="x"></i></button></span>
          </div>
          <textarea class="cherrie-composer__input" rows="3" placeholder="무엇이든 적으세요" aria-label="할 일"></textarea>
          <div class="cherrie-composer__bar">
            <div class="cherrie-composer__tools">
              <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon" id="as-attach" aria-label="파일 붙이기"><i class="cherrie-icon" data-icon="paperclip"></i></button>
              <div class="cherrie-select-wrap" data-cherrie="select">
                <select class="cherrie-select cherrie-select--sm" aria-label="답하는 방식">
                  <option selected>자동</option>
                  <option>빠르게</option>
                  <option>자세히</option>
                </select>
                <i class="cherrie-icon" data-icon="caret-down"></i>
              </div>
            </div>
            <button type="submit" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm cherrie-btn--icon cherrie-composer__send" aria-label="보내기"><i class="cherrie-icon" data-icon="arrow-up"></i></button>
          </div>
        </form>

        <section class="cherrie-section" aria-labelledby="as-tasks-title">
          <div class="cherrie-section__header"><h2 class="cherrie-section__title" id="as-tasks-title">추천 작업</h2></div>
          <div class="as-tasks">
            <button type="button" class="cherrie-card cherrie-card--interactive as-task" data-prompt="붙인 회의록에서 정한 것과 할 일을 나눠 정리해 줘.">
              <div class="cherrie-card__head"><i class="cherrie-icon" data-icon="list-bullets"></i><h3 class="cherrie-card__title">회의록 정리</h3></div>
              <div class="cherrie-card__body">붙인 회의록에서 정한 것과 할 일을 나눕니다.</div>
            </button>
            <button type="button" class="cherrie-card cherrie-card--interactive as-task" data-prompt="이 글의 긴 문장을 나누고 같은 말을 덜어 줘.">
              <div class="cherrie-card__head"><i class="cherrie-icon" data-icon="pencil-simple"></i><h3 class="cherrie-card__title">글 다듬기</h3></div>
              <div class="cherrie-card__body">긴 문장을 나누고 같은 말을 덜어 냅니다.</div>
            </button>
            <button type="button" class="cherrie-card cherrie-card--interactive as-task" data-prompt="붙인 코드가 하는 일을 줄 단위로 설명해 줘.">
              <div class="cherrie-card__head"><i class="cherrie-icon" data-icon="brackets-curly"></i><h3 class="cherrie-card__title">코드 설명</h3></div>
              <div class="cherrie-card__body">붙인 코드가 하는 일을 줄 단위로 풉니다.</div>
            </button>
            <button type="button" class="cherrie-card cherrie-card--interactive as-task" data-prompt="흩어진 숫자를 항목별 열로 묶은 표로 만들어 줘.">
              <div class="cherrie-card__head"><i class="cherrie-icon" data-icon="table"></i><h3 class="cherrie-card__title">표로 묶기</h3></div>
              <div class="cherrie-card__body">흩어진 숫자를 항목별 열로 묶습니다.</div>
            </button>
          </div>
        </section>
      </div>
    </main>
  </div>

  <dialog class="cherrie-overlay cherrie-overlay--drawer cherrie-app-shell__drawer" id="as-nav" data-cherrie="drawer" aria-label="대화 목록">
    <section class="cherrie-drawer cherrie-drawer--left" data-cherrie-part="panel">
      <div class="cherrie-drawer__head"><h2 class="cherrie-drawer__title">AI 도우미</h2><button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button></div>
      <div class="cherrie-drawer__body" data-cherrie-part="body">
        <nav class="cherrie-sidebar" data-cherrie="sidebar" data-select aria-label="대화 목록">
          <div class="cherrie-sidebar__group"><ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="pencil-simple" data-weight="fill"></i><span class="cherrie-sidebar__label">새 대화</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="magnifying-glass"></i><span class="cherrie-sidebar__label">대화 찾기</span></a></li>
          </ul></div>
          <div class="cherrie-sidebar__group"><p class="cherrie-sidebar__group-title">오늘</p><ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="https://yjun1806.github.io/armatura/components/TemplateChat/preview.html"><span class="cherrie-sidebar__label">주문 목록에 상태 거르기 붙이기</span></a></li>
            <li><a class="cherrie-sidebar__item" href="https://yjun1806.github.io/armatura/components/TemplateAgentWork/preview.html"><span class="cherrie-sidebar__label">예약 취소 수수료 계산 고치기</span></a></li>
          </ul></div>
          <div class="cherrie-sidebar__group"><p class="cherrie-sidebar__group-title">지난 7일</p><ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#"><span class="cherrie-sidebar__label">예약 달력 좁은 폭 정리</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><span class="cherrie-sidebar__label">가입 환영 메일 초안</span></a></li>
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
    const composer = document.getElementById("as-composer");
    const files = document.getElementById("as-files");
    // 추천 작업을 누르면 그 작업의 첫 문장을 입력 칸에 넣는다. 보내기는 사람이 누른다
    document.querySelectorAll("[data-prompt]").forEach(card => {
      card.addEventListener("click", () => Cherrie.get(composer).setValue(card.getAttribute("data-prompt")));
    });
    // 붙인 파일 빼기: 칩을 지우고 포커스를 이웃 칩의 빼기 단추나 입력 칸으로 옮긴다. 칩이 없으면 칩 줄을 숨긴다
    files.addEventListener("click", e => {
      const btn = e.target.closest(".cherrie-tag__remove");
      if (!btn) return;
      const chip = btn.closest(".cherrie-tag");
      const next = chip.nextElementSibling || chip.previousElementSibling;
      chip.remove();
      files.hidden = !files.children.length;
      (next ? next.querySelector(".cherrie-tag__remove") : composer.querySelector(".cherrie-composer__input")).focus();
    });
    document.getElementById("as-attach").addEventListener("click", () => {
      Cherrie.get("toast-region").show({ tone: "info", title: "파일 고르기 창은 이 견본에 없습니다" });
    });
    composer.addEventListener("cherrie-composer:send", e => {
      e.preventDefault();
      Cherrie.get("toast-region").show({ tone: "info", title: "보내면 대화 화면(TemplateChat)으로 넘어갑니다" });
    });
  }
  if (window.Cherrie && document.readyState !== "loading") start(); else window.addEventListener("DOMContentLoaded", start);
})();
</script>
</body></html>
```

## 관련

- 쓰인 부품: [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md), [Heading](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Heading.md), [Chat](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Chat.md), [Composer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Composer.md), [Tag](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tag.md), [Select](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Select.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Toast](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toast.md)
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
