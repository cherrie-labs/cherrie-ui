# Form

Cherrie 템플릿(화면 견본, 분류: 입력 폼, 밀도: `regular`). 입력 칸이 많은 긴 폼의 견본이다. 묶음·두 칸 행·오류 요약·하단 고정 제출 줄을 갖춘다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=TemplateForm>
- 원천: <https://yjun1806.github.io/armatura/components/TemplateForm/README.md>, <https://yjun1806.github.io/armatura/components/TemplateForm/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 이 템플릿 스타일로 만들기

1. 아래 「전체 마크업」을 새 HTML 파일로 저장한다. Cherrie 두 줄(`armatura.css`·`armatura.js`)은 공개 주소로 넣어 두었다.
2. 제품이면 두 줄을 「불러올 파일」의 이 템플릿 묶음 주소 두 줄(판 고정)로 바꾼다. 부품을 더 쓰면 그 부품까지 합친 묶음으로 바꾼다.
3. 바깥 틀은 그대로 둔다. 이 견본의 배치 부품은 [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md)이다.
4. 「화면 순서」의 자리마다 글과 데이터를 제품 것으로 바꿔 끼운다. 본문 글, 표·목록 행, `<script>` 안 데이터 배열이 바꿀 자리다.
5. 클래스 이름, `data-*`·`aria-*` 속성 이름과 키워드 값(`data-cherrie="…"`, `aria-expanded` 등), `<style>`의 배치 규칙은 바꾸지 않는다. 사람이 읽는 속성 값(`aria-label`, 오류 문구 `data-error-*`)은 제품 글로 바꾼다. 새 자리가 필요하면 아래 부품의 짝 문서에서 마크업을 옮긴다.
6. 쓰인 부품: [Breadcrumb](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Breadcrumb.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [Alert](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Alert.md), [TextField](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TextField.md), [Select](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Select.md), [Checkbox](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Checkbox.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Spinner](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Spinner.md), [Toast](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toast.md). 부품마다 짝 문서의 「하지 말 것」을 지킨다.
7. 「바꿔 쓸 때 지킬 것」과 「하지 말 것」을 지킨다.
8. 「끝나면 확인할 것」을 돈다.

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add TemplateForm
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 템플릿이 쓰는 CSS 파일 37개(토큰 포함)와 스크립트 21개 · 아이콘 11개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 38.6KB · JS 약 55.5KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/breadcrumb.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/check.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/form-layout.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/page.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/toast.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-right.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/funnel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/03-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/drawer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/form-layout.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/multi-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/toast.min.js"></script>
```

이 묶음에 든 아이콘: `arrow-down`, `arrow-left`, `caret-down`, `caret-right`, `check`, `copy`, `funnel`, `plus`, `trash`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `avatar.css`, `bottom-sheet.css`, `breadcrumb.css`, `button.css`, `chart.css`, `chat.css`, `check.css`, `code-block.css`, `context-menu.css`, `diagram.css`, `dialog.css`, `drawer.css`, `field.css`, `filter-bar.css`, `form-layout.css`, `icon.css`, `listbox.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `multi-select.css`, `page.css`, `prose.css`, `segmented.css`, `select.css`, `skeleton.css`, `spinner.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `toast.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `03-listbox.js`, `bottom-sheet.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `filter-bar.js`, `form-layout.js`, `mermaid-actions.js`, `mermaid.js`, `multi-select.js`, `select.js`, `toast.js`. 아이콘: `arrow-down`, `arrow-left`, `caret-down`, `caret-right`, `check`, `copy`, `funnel`, `plus`, `trash`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 푸는 문제

- 칸이 열 개 안팎이어도 묶음 제목으로 훑을 수 있게 한다.
- 제출 때 틀린 칸을 한 번에 모아 알리고(오류 요약), 고친 칸은 입력하는 즉시 오류를 걷는다.
- 폼이 길어도 제출 단추가 늘 화면 아래에 보인다.

## 쓰는 컴포넌트

`Page`(쪽 틀·쪽 머리) · `Breadcrumb` · `FormLayout`(묶음·두 칸 행·제출 줄·오류 요약) · `TextField` · `Select` · `Checkbox` · `Alert` · `Button` · `Toast`.

## 행동

- 제출하면 칸마다 검사한다. 틀린 칸은 `aria-invalid="true"`와 `cherrie-field__error` 문장이 붙고 흔들린다. `Cherrie.formLayout.showSummary(form, [{ id, message }])`가 요약을 채우고 포커스를 요약으로 옮긴다. 요약의 문장은 칸으로 가는 링크다.
- 오류가 난 칸만 `input`·`change`마다 다시 검사한다. 고쳐지면 그 칸의 오류와 요약 줄이 사라지고, 모두 고쳐지면 요약이 닫힌다. 처음 입력하는 칸은 제출 전까지 검사하지 않는다.
- 통과하면 단추가 「만드는 중」이 되고 끝나면 토스트가 뜬다.

## 바꿔 쓸 때 지킬 것

- 묶음은 의미 단위(기본 정보·담당자·알림)로 나누고 묶음마다 제목을 단다.
- 필수 칸은 label 뒤에 「(선택)」이 없는 칸이다. 선택 칸에만 「(선택)」을 단다.
- 오류 문장은 무엇이 잘못됐고 어떻게 고치는지 한 문장이다(`copy.md`).
- 제출 단추 글자는 동작 이름이다(「프로젝트 만들기」). 「확인」「제출」을 쓰지 않는다.

## 해야 할 것

README에 「해야 할 것」 절이 없다. 공통 규칙은 [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md)와 규칙 요약 <https://yjun1806.github.io/armatura/dist/AGENTS.armatura.md>를 따른다.

## 하지 말 것

- 입력 중인 칸에 첫 글자부터 오류를 띄우지 않는다. 검사는 제출 때 시작한다.
- 자리표시 글자로 label을 대신하지 않는다. 예시만 넣는다.
- 오류를 요약 한 곳이나 칸 아래 한 곳에만 두지 않는다. 둘 다 둔다.

## 좁은 폭

### 반응형

- 쪽 틀이 가운데 한 열(`data-width="narrow"`)이다. 쪽 머리와 폼이 글 폭 `measure`(680) 한 열에 담겨 쪽 가운데에 서고, 좌우 여백이 같다. 칸을 억지로 채우지 않아 넓은 화면(1440·2560)에서도 입력 칸이 길게 늘지 않는다. 연락처 칸은 `cherrie-field--medium`(240)이다.
- 폼 상자 폭이 480px 미만이면 두 칸 행이 한 칸씩 쌓이고 제출 줄 단추가 폭을 나눠 갖는다(`FormLayout` 규칙).
- 하단 고정은 `FormLayout`의 `cherrie-form-layout__actions--sticky`다. 스크롤 상자 안에서 쓰면 그 상자 아래에 붙고, 페이지가 스크롤하면 화면 아래에 붙는다. 줄 위는 바탕색으로 흐려져 밑으로 지나가는 묶음 제목이 선에 잘려 보이지 않는다.

## 접근성

부품마다의 키와 낭독 규칙은 각 부품 짝 문서의 「접근성」에 있다. 공통 규칙은 [접근성](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/accessibility.md).

## 쓰인 부품의 하지 말 것

부품마다 README 「하지 말 것」 항목의 첫 문장이다. 전문과 예시는 그 부품의 짝 문서에 있다.

### Page

- 쪽 머리 1번 자리에 경로와 분류 라벨을 함께 두지 않는다.
- 제품 CSS로 쪽 틀의 여백이나 `--cherrie-page-gutter`·`--cherrie-page-pad-*`를 다시 선언하지 않는다.
- `read` 묶음을 가운데에 놓지 않는다.
- 옆 칸으로 튀어나오는 넓은 덩어리를 두지 않는다.

### FormLayout

- 제출 줄에 「확인」「예」 같은 단추 글자를 쓰지 않는다.
- 칸 사이 간격을 칸마다 margin으로 주지 않는다.

### Breadcrumb

- 마지막 항목을 링크로 만들지 않는다.
- 구분 기호를 글자(`>`·`/`)로 적어 화면 낭독기가 읽게 하지 않는다.
- 경로에 없는 화면(최근 본 것)을 섞지 않는다.

### Icon

- 이모지를 아이콘 대신 쓰지 않는다.
- 다른 아이콘 세트를 섞지 않는다.
- 아이콘을 손으로 그리지 않는다.

### Alert

- 색만으로 상태를 말하지 않는다.
- 동작 결과를 알리려고 Alert를 띄우지 않는다.
- 닫기 단추를 임의로 붙이지 않는다.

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

### Checkbox

- label 없이 상자만 두지 않는다.
- 하나만 고르는 목록에 쓰지 않는다.
- 꺼짐을 `opacity`로 흐리지 않는다.
- 상자 크기(18px)를 늘려 맞추지 않는다.

### Button

- 「확인」「예」처럼 무슨 일인지 알 수 없는 글자를 쓰지 않는다.
- 꺼짐을 `opacity`로 흐리게 만들지 않는다.
- 글자 단추에 바탕이나 좌우 여백을 따로 주지 않는다.
- 아이콘 도구 단추(`cherrie-btn--ghost`)에 글자를 넣지 않는다.
- 위험 단추를 주 단추처럼 화면 곳곳에 쓰지 않는다.
- 키 단추를 목록의 행마다 두거나 한 화면에 둘 이상 두지 않는다.
- `div`나 `span`에 클릭을 달아 단추를 흉내 내지 않는다.
- 글자 없는 단추에 `aria-label`을 빼먹지 않는다.

### Spinner

- 한 화면에 스피너를 여러 개 흩뿌리지 않는다.
- 오래 걸리는 일에 스피너만 두지 않는다.

### Toast

- 읽어야만 하는 안내나 경고를 Toast에 넣지 않는다.
- 같은 결과를 토스트 여러 개로 반복하지 않는다.
- 토스트 안에 입력 칸이나 긴 글을 넣지 않는다.

## 전체 마크업

`components/TemplateForm/preview.html` 그대로다. 미리보기용 `standalone.js` 한 줄만 Cherrie 두 줄로 바꾸고, 상대 주소를 공개 주소로 바꿨다. 그려진 모양: <https://yjun1806.github.io/armatura/components/TemplateForm/preview.html>

```html
<!doctype html>
<html lang="ko" data-density="regular"><head>
<meta charset="utf-8"><title>TemplateForm — preview</title><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="https://yjun1806.github.io/armatura/dist/armatura.css">
<script src="https://yjun1806.github.io/armatura/dist/armatura.js"></script>
<style>
  body { margin: 0; padding: var(--cherrie-space-16); background: var(--cherrie-bg); }
  .pv-device { height: calc(100vh - 2 * var(--cherrie-space-16)); min-height: 480px; border: 1px solid var(--cherrie-border-strong); border-radius: var(--cherrie-radius-lg); overflow: auto; background: var(--cherrie-bg); }
</style></head>
<body class="cherrie-root">
<div class="pv-device">
<main class="cherrie-page" data-width="narrow">
  <header class="cherrie-page-header">
  <nav class="cherrie-breadcrumb" aria-label="경로">
    <ol class="cherrie-breadcrumb__list">
      <li class="cherrie-breadcrumb__item"><a class="cherrie-breadcrumb__link" href="#">프로젝트</a><span class="cherrie-breadcrumb__sep" aria-hidden="true"><i class="cherrie-icon" data-icon="caret-right"></i></span></li>
      <li class="cherrie-breadcrumb__item"><span class="cherrie-breadcrumb__current" aria-current="page">새 프로젝트</span></li>
    </ol>
  </nav>
  <div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title">새 프로젝트 만들기</h1></div>
  <p class="cherrie-page-header__desc">별표가 없는 칸은 나중에 채워도 됩니다.</p>
  </header>

  <form class="cherrie-form-layout" id="fm" data-cherrie="form-layout" novalidate>
    <div class="cherrie-alert cherrie-alert--danger cherrie-form-layout__summary" role="alert" tabindex="-1" hidden>
      <i class="cherrie-icon" data-icon="warning-circle"></i>
      <div class="cherrie-alert__body">
        <div class="cherrie-alert__title">입력을 확인해 주세요</div>
        <ul class="cherrie-form-layout__errors"></ul>
      </div>
    </div>

    <fieldset class="cherrie-form-layout__group">
      <legend class="cherrie-form-layout__legend">기본 정보</legend>
      <p class="cherrie-form-layout__desc">팀원 모두에게 보입니다.</p>
      <div class="cherrie-field">
        <label class="cherrie-field__label" for="fm-name">프로젝트 이름</label>
        <input class="cherrie-input" id="fm-name" name="name" autocomplete="off" placeholder="예: 가을 캠페인" required>
      </div>
      <div class="cherrie-field">
        <label class="cherrie-field__label" for="fm-desc">설명 <span class="cherrie-field__opt">(선택)</span></label>
        <textarea class="cherrie-input" id="fm-desc" rows="3" maxlength="200" aria-describedby="fm-desc-count"></textarea>
        <div class="cherrie-field__count" id="fm-desc-count">0 / 200</div>
      </div>
      <div class="cherrie-form-layout__row">
        <div class="cherrie-field">
          <label class="cherrie-field__label" for="fm-scope">공개 범위</label>
          <div class="cherrie-select-wrap"><select class="cherrie-select" id="fm-scope"><option>팀 전체</option><option>초대한 사람만</option></select><i class="cherrie-icon" data-icon="caret-down"></i></div>
        </div>
        <div class="cherrie-field">
          <label class="cherrie-field__label" for="fm-team">담당 팀</label>
          <div class="cherrie-select-wrap"><select class="cherrie-select" id="fm-team"><option>디자인</option><option>개발</option><option>운영</option></select><i class="cherrie-icon" data-icon="caret-down"></i></div>
        </div>
      </div>
    </fieldset>

    <fieldset class="cherrie-form-layout__group">
      <legend class="cherrie-form-layout__legend">담당자</legend>
      <div class="cherrie-form-layout__row">
        <div class="cherrie-field">
          <label class="cherrie-field__label" for="fm-owner">이름</label>
          <input class="cherrie-input" id="fm-owner" name="owner" autocomplete="name" required>
        </div>
        <div class="cherrie-field">
          <label class="cherrie-field__label" for="fm-mail">이메일</label>
          <input class="cherrie-input" id="fm-mail" name="email" type="email" autocomplete="email" inputmode="email" placeholder="name@example.com" required>
        </div>
      </div>
      <div class="cherrie-field cherrie-field--medium">
        <label class="cherrie-field__label" for="fm-tel">연락처 <span class="cherrie-field__opt">(선택)</span></label>
        <input class="cherrie-input" id="fm-tel" type="tel" autocomplete="tel" inputmode="tel" aria-describedby="fm-tel-help">
        <div class="cherrie-field__help" id="fm-tel-help">급한 일이 생겼을 때만 사용합니다.</div>
      </div>
    </fieldset>

    <fieldset class="cherrie-form-layout__group">
      <legend class="cherrie-form-layout__legend">알림</legend>
      <div class="cherrie-choice-group">
        <label class="cherrie-check"><input type="checkbox" id="fm-n1" checked><span class="cherrie-check__box"><svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg></span><span>새 댓글</span></label>
        <label class="cherrie-check"><input type="checkbox" id="fm-n2" checked><span class="cherrie-check__box"><svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg></span><span>마감이 가까워질 때</span></label>
        <label class="cherrie-check"><input type="checkbox" id="fm-n3"><span class="cherrie-check__box"><svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg></span><span>주간 요약 메일</span></label>
      </div>
    </fieldset>

    <div class="cherrie-field" id="fm-terms-field">
      <label class="cherrie-check"><input type="checkbox" id="fm-terms"><span class="cherrie-check__box"><svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg></span><span>운영 정책에 동의합니다</span></label>
    </div>

    <div class="cherrie-form-layout__actions cherrie-form-layout__actions--sticky">
      <button type="reset" class="cherrie-btn cherrie-btn--text">취소</button>
      <button type="submit" class="cherrie-btn cherrie-btn--primary" id="fm-submit">프로젝트 만들기</button>
    </div>
  </form>
</main>
</div>

<script>
(() => {
  function start() {
    const form = document.getElementById("fm"), submit = document.getElementById("fm-submit");
    const FIELDS = [
      { id: "fm-name", test(v) { return v.trim() !== ""; }, msg: "프로젝트 이름을 입력해 주세요." },
      { id: "fm-owner", test(v) { return v.trim() !== ""; }, msg: "담당자 이름을 입력해 주세요." },
      { id: "fm-mail", test(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); }, msg: "이메일 형식이 맞지 않습니다. name@example.com 처럼 입력해 주세요." },
      { id: "fm-terms", checkbox: true, msg: "운영 정책에 동의해야 만들 수 있습니다. 체크해 주세요." }
    ];
    const flagged = {};
    function value(f) { const el = document.getElementById(f.id); return f.checkbox ? el.checked : el.value; }
    function ok(f) { return f.checkbox ? value(f) : f.test(value(f)); }
    function errBox(f) {
      const el = document.getElementById(f.id);
      let box = document.getElementById(`${f.id}-err`);
      if (!box) {
        box = document.createElement("div");
        box.className = "cherrie-field__error"; box.id = `${f.id}-err`;
        box.innerHTML = '<i class="cherrie-icon" data-icon="warning-circle"></i><span></span>';
        const anchor = f.checkbox ? el.closest(".cherrie-check") : el;
        anchor.insertAdjacentElement("afterend", box);
        Cherrie.init(box);
        const ids = (el.getAttribute("aria-describedby") || "").split(" ").filter(Boolean); ids.push(box.id);
        el.setAttribute("aria-describedby", ids.join(" "));
      }
      return box;
    }
    function mark(f) {
      const box = errBox(f); box.hidden = false; box.querySelector("span").textContent = f.msg;
      document.getElementById(f.id).setAttribute("aria-invalid", "true");
    }
    function clear(f) {
      const box = document.getElementById(`${f.id}-err`); if (box) box.hidden = true;
      document.getElementById(f.id).removeAttribute("aria-invalid");
    }
    function summary() {
      const list = FIELDS.filter(f => flagged[f.id]).map(f => ({
        id: f.id,
        message: f.msg
      }));
      if (list.length) Cherrie.formLayout.showSummary(form, list); else Cherrie.formLayout.hideSummary(form);
    }
    form.addEventListener("submit", e => {
      e.preventDefault();
      const bad = FIELDS.filter(f => { const good = ok(f); flagged[f.id] = !good; if (good) clear(f); else mark(f); return !good; });
      summary();
      if (bad.length) {
        bad.forEach(f => {
          const el = document.getElementById(f.id);
          Cherrie.motion.replay(f.checkbox ? el.closest(".cherrie-check") : el, "cherrie-shake");
        });
        return;
      }
      submit.setAttribute("aria-busy", "true");
      submit.innerHTML = '<span class="cherrie-spinner" aria-hidden="true"></span><span class="cherrie-btn__label">만드는 중</span>';
      setTimeout(() => {
        submit.removeAttribute("aria-busy"); submit.textContent = "프로젝트 만들기";
        Cherrie.toast.show({ tone: "success", title: "프로젝트를 만들었습니다" });
      }, 800);
    });
    // 오류가 난 칸만 입력 중에 바로 다시 검사한다
    function recheck(e) {
      const f = FIELDS.filter(x => x.id === e.target.id)[0];
      if (!f || !flagged[f.id]) return;
      if (ok(f)) { flagged[f.id] = false; clear(f); summary(); }
    }
    form.addEventListener("input", recheck);
    form.addEventListener("change", recheck);
    form.addEventListener("reset", () => {
      FIELDS.forEach(f => { flagged[f.id] = false; clear(f); });
      Cherrie.formLayout.hideSummary(form);
    });
    const d = document.getElementById("fm-desc"), c = document.getElementById("fm-desc-count");
    d.addEventListener("input", () => { c.textContent = `${d.value.length} / 200`; });
  }
  if (window.Cherrie && document.readyState !== "loading") start(); else window.addEventListener("DOMContentLoaded", start);
})();
</script>
</body></html>
```

## 관련

- 쓰인 부품: [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Breadcrumb](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Breadcrumb.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [Alert](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Alert.md), [TextField](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TextField.md), [Select](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Select.md), [Checkbox](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Checkbox.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Spinner](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Spinner.md), [Toast](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toast.md)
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
