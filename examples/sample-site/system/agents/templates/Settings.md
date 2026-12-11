# Settings

Cherrie 템플릿(화면 견본, 분류: 설정, 밀도: `regular`). 왼쪽에 설정 분류를 두고 오른쪽에 분류별 내용을 보이는 설정 화면 견본이다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=TemplateSettings>
- 원천: <https://yjun1806.github.io/armatura/components/TemplateSettings/README.md>, <https://yjun1806.github.io/armatura/components/TemplateSettings/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 이 템플릿 스타일로 만들기

1. 아래 「전체 마크업」을 새 HTML 파일로 저장한다. Cherrie 두 줄(`armatura.css`·`armatura.js`)은 공개 주소로 넣어 두었다.
2. 제품이면 두 줄을 「불러올 파일」의 이 템플릿 묶음 주소 두 줄(판 고정)로 바꾼다. 부품을 더 쓰면 그 부품까지 합친 묶음으로 바꾼다.
3. 바깥 틀은 그대로 둔다. 이 견본의 배치 부품은 [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md)이다.
4. 「화면 순서」의 자리마다 글과 데이터를 제품 것으로 바꿔 끼운다. 본문 글, 표·목록 행, `<script>` 안 데이터 배열이 바꿀 자리다.
5. 클래스 이름, `data-*`·`aria-*` 속성 이름과 키워드 값(`data-cherrie="…"`, `aria-expanded` 등), `<style>`의 배치 규칙은 바꾸지 않는다. 사람이 읽는 속성 값(`aria-label`, 오류 문구 `data-error-*`)은 제품 글로 바꾼다. 새 자리가 필요하면 아래 부품의 짝 문서에서 마크업을 옮긴다.
6. 쓰인 부품: [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md), [TextField](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TextField.md), [Select](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Select.md), [List](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/List.md), [Switch](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Switch.md), [Text](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Text.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Dialog](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Dialog.md), [Toast](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toast.md), [Spinner](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Spinner.md). 부품마다 짝 문서의 「하지 말 것」을 지킨다.
7. 「바꿔 쓸 때 지킬 것」과 「하지 말 것」을 지킨다.
8. 「끝나면 확인할 것」을 돈다.

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add TemplateSettings
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 템플릿이 쓰는 CSS 파일 40개(토큰 포함)와 스크립트 29개 · 아이콘 10개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 41.8KB · JS 약 86.0KB다(전체 압축판은 CSS 42.4KB · JS 167.0KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/app-shell.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/check.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/copy-button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/example.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/form-layout.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/list.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/page.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/section-summary.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/section.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/sidebar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/switch.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/toast.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/bell.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/list.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/shield-check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/user.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/example.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-runtime.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-stack.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-app-shell.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-channel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chat-panel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-float.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-composer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-copy-button.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-field-error.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-field-validate.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-segmented.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-sidebar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-toast.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-start.min.js"></script>
```

이 묶음에 든 아이콘: `bell`, `caret-down`, `check`, `copy`, `list`, `shield-check`, `trash`, `user`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `app-shell.css`, `avatar.css`, `bottom-sheet.css`, `button.css`, `chart.css`, `chat.css`, `check.css`, `code-block.css`, `context-menu.css`, `copy-button.css`, `diagram.css`, `dialog.css`, `drawer.css`, `example.css`, `field.css`, `form-layout.css`, `icon.css`, `list.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `page.css`, `prose.css`, `section-summary.css`, `section.css`, `segmented.css`, `select.css`, `sidebar.css`, `skeleton.css`, `spinner.css`, `switch.css`, `table.css`, `tabs.css`, `text.css`, `toast.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `chart.js`, `chat.js`, `code-block.js`, `diagram-render.js`, `example.js`, `h-app-shell.js`, `h-bottom-sheet.js`, `h-channel.js`, `h-chart.js`, `h-chat-panel.js`, `h-chat.js`, `h-composer.js`, `h-copy-button.js`, `h-dialog.js`, `h-field-error.js`, `h-field-validate.js`, `h-float.js`, `h-listbox.js`, `h-runtime.js`, `h-segmented.js`, `h-select.js`, `h-sidebar.js`, `h-stack.js`, `h-start.js`, `h-toast.js`, `mermaid.js`. 아이콘: `bell`, `caret-down`, `check`, `copy`, `list`, `shield-check`, `trash`, `user`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 푸는 문제

- 성격이 다른 설정(폼으로 저장하는 것, 바로 적용되는 것, 되돌릴 수 없는 것)을 한 화면에서 섞이지 않게 나눈다.
- 저장하는 설정은 「저장」을 눌러야 적용되고 결과가 토스트로 온다. 켜고 끄는 설정은 누르는 순간 적용된다.

## 쓰는 컴포넌트

`AppShell` · `Page`(쪽 틀) · `SidebarNav`(설정 분류) · `FormLayout` · `TextField` · `Select` · `Switch` · `List` · `Section` · `Button` · `Dialog` · `Toast` · `Spinner`.

## 행동

- 사이드바의 `cherrie-sidebar:select` 이벤트가 오면 항목의 `data-panel` 값과 같은 패널만 보이고 상단 제목이 바뀐다. 이 견본의 `data-select`는 시연용이다. 제품은 라우터가 `aria-current`를 건다.
- 프로필 폼은 `data-cherrie="field-validate"`로 필수 칸을 검사하고, 통과하면 단추가 「저장 중」이 되었다가 `Cherrie.get("toast-region").show({ tone: "success", title: "저장했습니다" })`가 뜬다.
- 계정 삭제는 `Dialog`에서 이름을 다시 입력해야 삭제 단추가 켜진다.

## 바꿔 쓸 때 지킬 것

- 분류는 많아야 일곱 개다. 넘으면 묶음 머리(`cherrie-sidebar__group-title`)로 나눈다.
- 패널의 첫 묶음 제목은 상단 제목(분류 이름)을 되풀이하지 않는다. 「프로필」 패널의 묶음은 「공개 정보」, 「알림」 패널의 절은 「알림 받을 일」처럼 그 묶음이 다루는 것을 쓴다.
- 한 패널에 저장 단추는 하나다. 패널 안에 바로 적용되는 칸과 저장해야 하는 칸을 섞지 않는다.
- 위험한 동작은 패널 맨 아래 따로 두고 확인 대화상자를 거친다. 확인 단추는 동작 이름을 반복한다(「계정 삭제」).
- 되돌릴 수 있는 삭제는 대화상자 대신 토스트의 「되돌리기」를 쓴다(`patterns.md`).

## 해야 할 것

README에 「해야 할 것」 절이 없다. 공통 규칙은 [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md)와 규칙 요약 <https://yjun1806.github.io/armatura/dist/AGENTS.armatura.md>를 따른다.

## 하지 말 것

- 저장해야 하는 칸 옆에 켜면 바로 적용되는 스위치를 두지 않는다.
- 위험 구역을 눈에 띄게 하려고 큰 빨간 면을 깔지 않는다. 테두리와 위험 단추면 된다.

## 좁은 폭

### 반응형

- 768px 미만에서 사이드바가 서랍으로 들어가고 상단 메뉴 단추가 연다. 서랍에도 같은 항목을 같은 순서로 둔다.
- 분류마다 패널 하나가 쪽 틀(`cherrie-page`)이고, 분류 목록 옆 남는 폭을 다 쓴다. 글 끝선(`measure` 680)에서 멈추면 넓은 화면에서 오른쪽만 빈다(Page README 「한쪽 빈 상자」). 문단은 스스로 `measure`에서 멈춘다. 480px 미만에서 대화상자는 시트가 되고 단추가 폭을 나눠 갖는다.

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

### FormLayout

- 제출 줄에 「확인」「예」 같은 단추 글자를 쓰지 않는다.
- 칸 사이 간격을 칸마다 margin으로 주지 않는다.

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

### TextField

- 자리표시 글자(`placeholder`)로 label을 대신하지 않는다.
- 오류를 빨간 테두리만으로 알리지 않는다.
- 꺼진 칸을 `opacity`로 흐리지 않는다.
- 칸마다 `margin`으로 간격을 주지 않는다.

### Select

- label 없이 쓰지 않는다.
- 동작을 일으키는 용도로 쓰지 않는다.
- 트리거(`cherrie-select__trigger`)를 마크업에 직접 쓰지 않는다.
- 꺼진 칸을 `opacity`로 흐리지 않는다.

### Switch

- 글자를 「켜기」「끄기」로 뒤집지 않는다.
- 저장해야 반영되는 항목에 쓰지 않는다.
- 꺼짐을 `opacity`로 흐리지 않는다.
- 트랙 색만으로 상태를 말하지 않는다.

### Text

- 연한 `--subtle`로 꼭 읽어야 할 문장을 쓰지 않는다.
- 새 글자 크기를 만들지 않는다.
- 화면마다 `toLocaleString`으로 날짜를 따로 짜지 않는다.

### Drawer

- 한 화면에서 끝나는 짧은 확인을 서랍에 담지 않는다.
- 4단 이상 쌓지 않는다.
- 머리 높이를 바꾸지 않는다.
- 서랍 위에 `Dialog`를 겹치지 않는다.

### Dialog

- 「확인」「예」 같은 단추 글자를 쓰지 않는다.
- 대화상자 위에 대화상자를 겹치지 않는다.
- 긴 폼이나 여러 단계 흐름을 담지 않는다.

### Toast

- 읽어야만 하는 안내나 경고를 Toast에 넣지 않는다.
- 같은 결과를 토스트 여러 개로 반복하지 않는다.
- 토스트 안에 입력 칸이나 긴 글을 넣지 않는다.

### Spinner

- 한 화면에 스피너를 여러 개 흩뿌리지 않는다.
- 오래 걸리는 일에 스피너만 두지 않는다.

## 전체 마크업

`components/TemplateSettings/preview.html` 그대로다. 미리보기용 `standalone.js` 한 줄만 Cherrie 두 줄로 바꾸고, 상대 주소를 공개 주소로 바꿨다. 그려진 모양: <https://yjun1806.github.io/armatura/components/TemplateSettings/preview.html>

```html
<!doctype html>
<html lang="ko" data-density="regular"><head>
<meta charset="utf-8"><title>TemplateSettings — preview</title><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="https://yjun1806.github.io/armatura/dist/armatura.css">
<script src="https://yjun1806.github.io/armatura/dist/armatura.js"></script>
<style>
  body { margin: 0; padding: var(--cherrie-space-16); background: var(--cherrie-bg); }
  .pv-device { height: calc(100vh - 2 * var(--cherrie-space-16)); min-height: 480px; border: 1px solid var(--cherrie-border-strong); border-radius: var(--cherrie-radius-lg); overflow: hidden; }
  .pv-danger { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--cherrie-space-16); padding: var(--cherrie-space-16); border: 1px solid var(--cherrie-danger); border-radius: var(--cherrie-radius-lg); }
  .pv-danger p { margin: 0; }
  .pv-confirm { display: grid; gap: var(--cherrie-space-12); }
</style></head>
<body class="cherrie-root">
<div class="pv-device">
<div class="cherrie-app-shell cherrie-app-shell--rail" data-cherrie="app-shell">
  <a class="cherrie-app-shell__skip" href="#st-main">본문으로 건너뛰기</a>
  <div class="cherrie-app-shell__grid">
    <div class="cherrie-app-shell__side">
      <nav class="cherrie-sidebar" data-cherrie="sidebar" data-select aria-label="설정 분류">
        <p class="cherrie-sidebar__brand">설정</p>
        <div class="cherrie-sidebar__group"><p class="cherrie-sidebar__group-title">내 계정</p>
          <ul class="cherrie-sidebar__list"><li><a class="cherrie-sidebar__item" href="#" data-panel="profile" aria-current="page"><i class="cherrie-icon" data-icon="user"></i><span class="cherrie-sidebar__label">프로필</span></a></li><li><a class="cherrie-sidebar__item" href="#" data-panel="notify"><i class="cherrie-icon" data-icon="bell"></i><span class="cherrie-sidebar__label">알림</span></a></li><li><a class="cherrie-sidebar__item" href="#" data-panel="account"><i class="cherrie-icon" data-icon="shield-check"></i><span class="cherrie-sidebar__label">계정</span></a></li></ul>
        </div>
      </nav>
    </div>
    <header class="cherrie-app-shell__top">
      <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-app-shell__menu" data-cherrie-open="st-nav" aria-label="설정 분류 열기" aria-haspopup="dialog"><i class="cherrie-icon" data-icon="list"></i></button>
      <h1 class="cherrie-app-shell__title" id="st-title">프로필</h1>
      <div class="cherrie-app-shell__spacer"></div>
      <div class="cherrie-app-shell__actions"><span class="cherrie-avatar cherrie-avatar--sm" role="img" aria-label="김하늘">김</span></div>
    </header>
    <main class="cherrie-app-shell__main" id="st-main" tabindex="-1">

      <div class="cherrie-page pv-panel" data-panel-for="profile">
        <form class="cherrie-form-layout" id="st-form" data-cherrie="field-validate" novalidate>
          <fieldset class="cherrie-form-layout__group">
            <legend class="cherrie-form-layout__legend">공개 정보</legend>
            <p class="cherrie-form-layout__desc">팀원에게 보이는 정보입니다.</p>
            <div class="cherrie-field">
              <label class="cherrie-field__label" for="st-name">이름</label>
              <input class="cherrie-input" id="st-name" name="name" value="김하늘" required autocomplete="name" data-error="이름을 입력해 주세요.">
            </div>
            <div class="cherrie-field">
              <label class="cherrie-field__label" for="st-mail">이메일</label>
              <input class="cherrie-input" id="st-mail" type="email" value="haneul@example.com" readonly aria-describedby="st-mail-help">
              <div class="cherrie-field__help" id="st-mail-help">로그인에 쓰는 주소라 여기서 바꿀 수 없습니다.</div>
            </div>
            <div class="cherrie-field">
              <label class="cherrie-field__label" for="st-bio">소개 <span class="cherrie-field__opt">(선택)</span></label>
              <textarea class="cherrie-input" id="st-bio" rows="3" maxlength="120" aria-describedby="st-bio-count">제품 디자이너입니다.</textarea>
              <div class="cherrie-field__count" id="st-bio-count">9 / 120</div>
            </div>
            <div class="cherrie-field">
              <label class="cherrie-field__label" for="st-lang">언어</label>
              <div class="cherrie-select-wrap" data-cherrie="select"><select class="cherrie-select" id="st-lang"><option selected>한국어</option><option>English</option></select><i class="cherrie-icon" data-icon="caret-down"></i></div>
            </div>
          </fieldset>
          <div class="cherrie-form-layout__actions">
            <button type="reset" class="cherrie-btn cherrie-btn--text">되돌리기</button>
            <button type="submit" class="cherrie-btn cherrie-btn--primary" id="st-save">저장</button>
          </div>
        </form>
      </div>

      <div class="cherrie-page pv-panel" data-panel-for="notify" hidden>
        <section class="cherrie-section" aria-labelledby="st-n-t">
          <div class="cherrie-section__header"><div class="cherrie-section__heading">
            <div class="cherrie-section__titleline"><h2 class="cherrie-section__title" id="st-n-t">알림 받을 일</h2></div>
            <p class="cherrie-section__desc">켜고 끄면 바로 적용됩니다.</p>
          </div></div>
          <ul class="cherrie-list cherrie-list--divided cherrie-list--card">
            <li><div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title" id="st-sw1">새 댓글</span><span class="cherrie-list__description">내 글에 댓글이 달리면 알립니다.</span></span><label class="cherrie-switch"><input type="checkbox" role="switch" aria-labelledby="st-sw1" checked><span class="cherrie-switch__track"></span></label></div></li>
            <li><div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title" id="st-sw2">언급</span><span class="cherrie-list__description">다른 사람이 나를 언급하면 알립니다.</span></span><label class="cherrie-switch"><input type="checkbox" role="switch" aria-labelledby="st-sw2" checked><span class="cherrie-switch__track"></span></label></div></li>
            <li><div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title" id="st-sw3">주간 요약 메일</span><span class="cherrie-list__description">매주 월요일 아침에 한 번 보냅니다.</span></span><label class="cherrie-switch"><input type="checkbox" role="switch" aria-labelledby="st-sw3"><span class="cherrie-switch__track"></span></label></div></li>
          </ul>
        </section>
      </div>

      <div class="cherrie-page pv-panel" data-panel-for="account" hidden>
        <section class="cherrie-section" aria-labelledby="st-a-t">
          <div class="cherrie-section__header"><div class="cherrie-section__heading">
            <div class="cherrie-section__titleline"><h2 class="cherrie-section__title" id="st-a-t">위험 구역</h2></div>
            <p class="cherrie-section__desc">아래 동작은 되돌릴 수 없습니다.</p>
          </div></div>
          <div class="pv-danger">
            <p class="cherrie-text">계정을 삭제하면 프로젝트와 기록이 모두 사라집니다.</p>
            <button type="button" class="cherrie-btn cherrie-btn--danger" data-cherrie-open="st-dlg">계정 삭제</button>
          </div>
        </section>
      </div>

    </main>
  </div>
  <dialog class="cherrie-overlay cherrie-overlay--drawer cherrie-app-shell__drawer" id="st-nav" data-cherrie="drawer" aria-label="설정 분류">
    <section class="cherrie-drawer cherrie-drawer--left" data-cherrie-part="panel">
      <div class="cherrie-drawer__head"><h2 class="cherrie-drawer__title">설정</h2><button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="닫기"><i class="cherrie-icon" data-icon="x"></i></button></div>
      <div class="cherrie-drawer__body" data-cherrie-part="body">
        <nav class="cherrie-sidebar" data-cherrie="sidebar" data-select aria-label="설정 분류">
          <div class="cherrie-sidebar__group"><ul class="cherrie-sidebar__list"><li><a class="cherrie-sidebar__item" href="#" data-panel="profile" aria-current="page"><i class="cherrie-icon" data-icon="user"></i><span class="cherrie-sidebar__label">프로필</span></a></li><li><a class="cherrie-sidebar__item" href="#" data-panel="notify"><i class="cherrie-icon" data-icon="bell"></i><span class="cherrie-sidebar__label">알림</span></a></li><li><a class="cherrie-sidebar__item" href="#" data-panel="account"><i class="cherrie-icon" data-icon="shield-check"></i><span class="cherrie-sidebar__label">계정</span></a></li></ul></div>
        </nav>
      </div>
    </section>
  </dialog>
</div>
</div>

<dialog class="cherrie-overlay cherrie-overlay--sheet" id="st-dlg" data-cherrie="dialog" data-sheet-form role="alertdialog" aria-labelledby="st-dlg-t" aria-describedby="st-dlg-d">
  <div class="cherrie-dialog">
    <div class="cherrie-dialog__head">
      <h2 class="cherrie-dialog__title" id="st-dlg-t">계정을 삭제할까요?</h2>
      <button type="button" class="cherrie-dialog__close" aria-label="닫기" data-cherrie-close data-cherrie-part="close"><i class="cherrie-icon" data-icon="x"></i></button>
    </div>
    <div class="cherrie-dialog__body">
      <div class="pv-confirm">
        <p class="cherrie-text" id="st-dlg-d">삭제하면 프로젝트 3개와 모든 기록이 사라지고, 되돌릴 수 없습니다.</p>
        <div class="cherrie-field">
          <label class="cherrie-field__label" for="st-confirm">확인하려면 <strong>김하늘</strong>을 입력하세요</label>
          <input class="cherrie-input" id="st-confirm" autocomplete="off">
        </div>
      </div>
    </div>
    <div class="cherrie-dialog__foot">
      <button type="button" class="cherrie-btn cherrie-btn--secondary" data-cherrie-close data-autofocus data-cherrie-part="cancel">취소</button>
      <button type="button" class="cherrie-btn cherrie-btn--danger" id="st-delete" disabled>계정 삭제</button>
    </div>
  </div>
</dialog>

<div class="cherrie-toast-region" data-cherrie="toast" id="toast-region"></div>
<script>
(() => {
  function start() {
    const shell = document.querySelector(".cherrie-app-shell");
    const panels = document.querySelectorAll("[data-panel-for]");
    const title = document.getElementById("st-title");
    shell.addEventListener("cherrie-sidebar:select", e => {
      const key = e.detail.item.getAttribute("data-panel");
      if (!key) return;
      [].forEach.call(panels, p => { p.hidden = p.getAttribute("data-panel-for") !== key; });
      title.textContent = e.detail.item.querySelector(".cherrie-sidebar__label").textContent;
    });

    const form = document.getElementById("st-form"), save = document.getElementById("st-save");
    const bio = document.getElementById("st-bio"), count = document.getElementById("st-bio-count");
    bio.addEventListener("input", () => { count.textContent = `${bio.value.length} / 120`; });
    form.addEventListener("reset", () => { setTimeout(() => { count.textContent = `${bio.value.length} / 120`; }, 0); });
    form.addEventListener("submit", e => {
      if (e.defaultPrevented) return;
      e.preventDefault();
      save.setAttribute("aria-busy", "true");
      save.innerHTML = '<span class="cherrie-spinner" aria-hidden="true"></span><span class="cherrie-btn__label">저장 중</span>';
      setTimeout(() => {
        save.removeAttribute("aria-busy");
        save.textContent = "저장";
        Cherrie.get("toast-region").show({ tone: "success", title: "저장했습니다" });
      }, 700);
    });

    const input = document.getElementById("st-confirm"), del = document.getElementById("st-delete");
    input.addEventListener("input", () => { del.disabled = input.value.trim() !== "김하늘"; });
    del.addEventListener("click", () => {
      Cherrie.get("st-dlg").close();
      input.value = ""; del.disabled = true;
      Cherrie.get("toast-region").show({ tone: "success", title: "계정을 삭제했습니다" });
    });
  }
  if (window.Cherrie && document.readyState !== "loading") start(); else window.addEventListener("DOMContentLoaded", start);
})();
</script>
</body></html>
```

## 관련

- 쓰인 부품: [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md), [TextField](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TextField.md), [Select](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Select.md), [List](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/List.md), [Switch](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Switch.md), [Text](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Text.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Dialog](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Dialog.md), [Toast](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toast.md), [Spinner](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Spinner.md)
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
