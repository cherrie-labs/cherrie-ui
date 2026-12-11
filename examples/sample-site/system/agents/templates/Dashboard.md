# Dashboard

Cherrie 템플릿(화면 견본, 분류: 대시보드, 밀도: `regular`). 여러 묶음의 진척을 한 화면에서 훑고, 봐야 할 곳으로 바로 들어가는 요약 화면 견본이다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=TemplateDashboard>
- 원천: <https://yjun1806.github.io/armatura/components/TemplateDashboard/README.md>, <https://yjun1806.github.io/armatura/components/TemplateDashboard/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 이 템플릿 스타일로 만들기

1. 아래 「전체 마크업」을 새 HTML 파일로 저장한다. Cherrie 두 줄(`armatura.css`·`armatura.js`)은 공개 주소로 넣어 두었다.
2. 제품이면 두 줄을 「불러올 파일」의 이 템플릿 묶음 주소 두 줄(판 고정)로 바꾼다. 부품을 더 쓰면 그 부품까지 합친 묶음으로 바꾼다.
3. 바깥 틀은 그대로 둔다. 이 견본의 배치 부품은 [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md)이다.
4. 「화면 순서」의 자리마다 글과 데이터를 제품 것으로 바꿔 끼운다. 본문 글, 표·목록 행, `<script>` 안 데이터 배열이 바꿀 자리다.
5. 클래스 이름, `data-*`·`aria-*` 속성 이름과 키워드 값(`data-cherrie="…"`, `aria-expanded` 등), `<style>`의 배치 규칙은 바꾸지 않는다. 사람이 읽는 속성 값(`aria-label`, 오류 문구 `data-error-*`)은 제품 글로 바꾼다. 새 자리가 필요하면 아래 부품의 짝 문서에서 마크업을 옮긴다.
6. 쓰인 부품: [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [Badge](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Badge.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [TextField](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TextField.md), [Stat](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stat.md), [StatusBar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/StatusBar.md), [Chart](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Chart.md), [Text](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Text.md), [List](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/List.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Chat](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Chat.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md). 부품마다 짝 문서의 「하지 말 것」을 지킨다.
7. 「바꿔 쓸 때 지킬 것」과 「하지 말 것」을 지킨다.
8. 「끝나면 확인할 것」을 돈다.

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add TemplateDashboard
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 템플릿이 쓰는 CSS 파일 43개(토큰 포함)와 스크립트 21개 · 아이콘 18개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 44.9KB · JS 약 57.8KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/app-shell.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/badge.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/card.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/link.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/list.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/page.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/section-summary.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/section.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/sidebar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/stat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/status-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-up.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check-square.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/clock.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/funnel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/list.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/magnifying-glass.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/sparkle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/squares-four.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/03-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/app-shell.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/drawer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/multi-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/sidebar.min.js"></script>
```

이 묶음에 든 아이콘: `arrow-down`, `arrow-left`, `arrow-up`, `caret-down`, `check`, `check-square`, `clock`, `copy`, `funnel`, `list`, `magnifying-glass`, `plus`, `sparkle`, `squares-four`, `trash`, `warning`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `app-shell.css`, `avatar.css`, `badge.css`, `bottom-sheet.css`, `button.css`, `card.css`, `chart.css`, `chat.css`, `code-block.css`, `context-menu.css`, `diagram.css`, `dialog.css`, `drawer.css`, `field.css`, `filter-bar.css`, `icon.css`, `link.css`, `list.css`, `listbox.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `multi-select.css`, `page.css`, `prose.css`, `section-summary.css`, `section.css`, `segmented.css`, `select.css`, `sidebar.css`, `skeleton.css`, `spinner.css`, `stat.css`, `status-bar.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `03-listbox.js`, `app-shell.js`, `bottom-sheet.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `filter-bar.js`, `mermaid-actions.js`, `mermaid.js`, `multi-select.js`, `select.js`, `sidebar.js`. 아이콘: `arrow-down`, `arrow-left`, `arrow-up`, `caret-down`, `check`, `check-square`, `clock`, `copy`, `funnel`, `list`, `magnifying-glass`, `plus`, `sparkle`, `squares-four`, `trash`, `warning`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 푸는 문제

- 「지금 어디까지 왔고, 어디가 막혔나」를 한 화면에서 읽는다. 숫자를 지나 문장까지 읽지 않아도 큰 진척·막힌 곳이 먼저 보인다.
- 요약은 입구다. 숫자·카드·띠를 누르면 그 조건으로 걸러진 목록으로 간다.

## 화면 순서 (위에서 아래로)

1. **맨 위 큰 진척 하나:** 큰 숫자 + 한 문장 + `StatusBar --lg`와 범례. 1024px 이상에서 범례는 세로로 서고 건수는 오른쪽 끝에 맞는다. 옆에 추이 차트(`Chart` line, 계열 둘 이하). 큰 막대는 화면에 이것 하나다.
2. **눌리는 요약 타일:** `a.cherrie-stat--interactive`를 `cherrie-stat-group cherrie-stat-group--joined` 한 면에 묶는다. 숫자만 두고 막대를 넣지 않는다. 타일마다 테두리를 두르면 아래 묶음 카드와 무게가 같아져 카드 열한 개가 한 덩어리로 보인다.
3. **묶음 카드:** `cherrie-card--interactive cherrie-card--compact`. 머리(이름·출처·상태 배지) · **무엇이 되고 무엇이 남았나 한두 문장** · 바닥의 큰 퍼센트와 `완료 / 전체`(`cherrie-card__end`, 두 값을 양 끝에 떼어 둔다). 문장이 상태를 말하고 숫자는 바닥에서 한 줄로 맞는다. 두 값을 붙여 쓰면 「81 %47 / 58」처럼 퍼센트 기호가 다음 숫자에 붙어 읽힌다. 카드 격자의 열 수는 카드 수를 나누어떨어지게 고른다. 4장이면 4열(본문 폭 1100 이상) · 2열 · 1열(560 미만)이다. 자동 채우기(`auto-fill`)로 두면 1200 화면에서 3 + 1로 감겨 마지막 줄 오른쪽이 비고, 3열 카드에서는 메타 줄이 배지에 밀려 꺾인다.
4. **막힌 곳 띠:** 화면에서 가장 봐야 할 것 하나. 큰 문장과, 무엇을 기다리는지 묶음별 건수·대표 항목 두셋.
5. **최근 변화:** `List`, 날짜(모노) · 한 줄 · 번호. 머리 오른쪽에 더 보기 링크.
6. **질문창:** `ChatPanel` — 이 화면의 자료로만 답한다.

## 바꿔 쓸 때 지킬 것

- 숫자는 손으로 적지 않고 데이터에서 센다. 카드 문장도 상태에서 만들되, 사람이 읽는 문장으로 쓴다(「~가 남았다」).
- 상태 배지는 문장과 같은 뜻이어야 한다. 「거의 됨」 카드의 문장이 막힘을 말하면 배지도 막힘이다.
- 막힌 곳 띠는 하나다. 띠가 둘이면 어느 것도 강조되지 않는다. 막힌 것이 없으면 띠를 그리지 않는다.
- 요약 화면에 표를 넣지 않는다. 표는 카드·타일이 이끄는 목록 화면의 몫이다.

## 해야 할 것

README에 「해야 할 것」 절이 없다. 공통 규칙은 [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md)와 규칙 요약 <https://yjun1806.github.io/armatura/dist/AGENTS.armatura.md>를 따른다.

## 하지 말 것

README에 「하지 말 것」 절이 없다. 공통 규칙은 [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md)와 규칙 요약 <https://yjun1806.github.io/armatura/dist/AGENTS.armatura.md>를 따른다.

## 좁은 폭

README에 좁은 폭 절이 없다. 공통 규칙은 [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md)를 따른다.

## 접근성

부품마다의 키와 낭독 규칙은 각 부품 짝 문서의 「접근성」에 있다. 공통 규칙은 [접근성](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/accessibility.md).

## 간격

- 본문은 쪽 틀(`cherrie-page`)이다. 덩어리 사이는 `gap-section`(`regular` 32), 같은 줄의 카드 사이는 `gap-block`(`regular` 16)이다(`docs/foundations/space.md` 「간격 — 그릇이 정한다」). 앱 틀 상단 막대에 쪽 제목(`h1`)이 있어 쪽 머리는 두지 않는다.
- 큰 진척과 추이는 한 줄(1.1 : 1), 1024px 미만에서 한 열로 쌓인다.
- 768px 미만에서 사이드 탐색은 서랍이 되고, 상단 막대 맨 앞에 메뉴 단추(`cherrie-app-shell__menu`)가 선다. 메뉴 단추 없이 사이드만 숨기면 다른 화면으로 갈 길이 없다. 떠 있는 질문 단추가 마지막 줄을 덮지 않게 쪽 아래 여백을 단추 높이만큼 더 둔다.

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

### Badge

- 분류를 상태 색으로 칠하지 않는다.
- 배지를 눌러 동작하게 만들지 않는다.
- 색만 다르고 글자가 같은 배지를 나란히 두지 않는다.

### Button

- 「확인」「예」처럼 무슨 일인지 알 수 없는 글자를 쓰지 않는다.
- 꺼짐을 `opacity`로 흐리게 만들지 않는다.
- 글자 단추에 바탕이나 좌우 여백을 따로 주지 않는다.
- 아이콘 도구 단추(`cherrie-btn--ghost`)에 글자를 넣지 않는다.
- 위험 단추를 주 단추처럼 화면 곳곳에 쓰지 않는다.
- 키 단추를 목록의 행마다 두거나 한 화면에 둘 이상 두지 않는다.
- `div`나 `span`에 클릭을 달아 단추를 흉내 내지 않는다.
- 글자 없는 단추에 `aria-label`을 빼먹지 않는다.

### TextField

- 자리표시 글자(`placeholder`)로 label을 대신하지 않는다.
- 오류를 빨간 테두리만으로 알리지 않는다.
- 꺼진 칸을 `opacity`로 흐리지 않는다.
- 칸마다 `margin`으로 간격을 주지 않는다.

### Stat

- ▲▼ 글자로 방향을 쓰지 않는다.
- 처음 그릴 때마다 숫자를 튀게 하지 않는다.

### StatusBar

- 칸에 상태 색이 아닌 색(브랜드·차트 색)을 쓰지 않는다.
- 한 화면에 큰 막대를 둘 이상 두지 않는다.
- 막대를 움직이지 않는다.

### Chart

- 계열 색으로 글자를 쓰지 않는다.
- 한 계열 막대에 값 크기대로 색을 입히지 않는다.
- 값을 모든 점 위에 쓰지 않는다.
- 파이·도넛·이중 축·3D를 만들지 않는다.

### Text

- 연한 `--subtle`로 꼭 읽어야 할 문장을 쓰지 않는다.
- 새 글자 크기를 만들지 않는다.
- 화면마다 `toLocaleString`으로 날짜를 따로 짜지 않는다.

### Drawer

- 한 화면에서 끝나는 짧은 확인을 서랍에 담지 않는다.
- 4단 이상 쌓지 않는다.
- 머리 높이를 바꾸지 않는다.
- 서랍 위에 `Dialog`를 겹치지 않는다.

### Chat

- 상대 메시지에도 말풍선을 씌우지 않는다.
- 내 말을 키 컬러나 진한 색으로 칠하지 않는다.
- 위를 읽는 사람을 새 메시지 때문에 바닥으로 끌어내리지 않는다.
- 오류를 토스트로만 알리지 않는다.

### Avatar

- 머리글자를 세 글자 이상 넣지 않는다.
- 상태 점을 장식으로 쓰지 않는다.
- 아바타를 눌러 동작하게 하려면 `button`으로 감싼다.

## 전체 마크업

`components/TemplateDashboard/preview.html` 그대로다. 미리보기용 `standalone.js` 한 줄만 Cherrie 두 줄로 바꾸고, 상대 주소를 공개 주소로 바꿨다. 그려진 모양: <https://yjun1806.github.io/armatura/components/TemplateDashboard/preview.html>

```html
<!doctype html>
<html lang="ko" data-density="regular"><head>
<meta charset="utf-8"><title>TemplateDashboard — preview</title><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="https://yjun1806.github.io/armatura/dist/armatura.css">
<script src="https://yjun1806.github.io/armatura/dist/armatura.js"></script>
<style>
  body { margin: 0; padding: var(--cherrie-space-16); background: var(--cherrie-bg); }
  .pv-device { height: calc(100vh - 2 * var(--cherrie-space-16)); min-height: 560px; border: 1px solid var(--cherrie-border-strong); border-radius: var(--cherrie-radius-lg); overflow: hidden; position: relative; }
  /* 화면 배치: 맨 위 큰 진척 + 추이, 눌리는 요약 타일, 영역 카드, 막힌 곳 띠, 최근 변화. 덩어리 사이는 쪽 틀(cherrie-page)의 gap-section, 카드 사이는 gap-block 이다 */
  .pv-top { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: var(--cherrie-gap-block); }
  .pv-big { justify-content: space-between; gap: var(--cherrie-space-20); }
  .pv-big-n { font: 500 72px/1 var(--cherrie-font-display); letter-spacing: -0.04em; font-variant-numeric: tabular-nums; color: var(--cherrie-text); }
  .pv-big-n small { font-size: 28px; color: var(--cherrie-text-2); letter-spacing: 0; margin-left: 2px; }
  .pv-big-t { margin: var(--cherrie-space-8) 0 0; font: 500 15px/22px var(--cherrie-font-sans); color: var(--cherrie-text); }
  /* 넓은 폭에서 범례는 한 줄에 하나씩 세워 건수를 오른쪽 끝에 맞춘다. 옆 추이 카드와 높이가 비슷해져 큰 숫자와 막대 사이가 비지 않는다 */
  .pv-big .cherrie-status-bar__legend { display: grid; gap: var(--cherrie-space-4); }
  .pv-big .cherrie-status-bar__n { margin-inline-start: auto; }
  /* 카드 바닥: 큰 퍼센트는 왼쪽, 완료 / 전체는 오른쪽 끝. 단위 「%」 뒤에 바로 다른 숫자가 붙지 않는다 */
  .pv-end { display: flex; justify-content: space-between; align-items: baseline; gap: var(--cherrie-space-12); }
  /* 떠 있는 「물어보기」 단추가 마지막 내용을 덮지 않게 본문 끝에 단추 높이와 바깥 여백만큼 비운다 */
  .pv-device .cherrie-page { padding-block-end: calc(var(--cherrie-control-lg) + 2 * var(--cherrie-space-20)); }
  /* 영역 카드 4장은 4열(본문 폭 1100 이상) · 2열 · 1열(560 미만)로만 놓는다. 자동 채우기로 두면 1200 화면(본문 860)에서 3 + 1로 감겨
     마지막 줄 오른쪽 2/3가 비고, 3열 카드에서는 배지 옆 메타 줄 「문서 4개」가 다음 줄로 떨어진다 */
  .pv-cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--cherrie-gap-block); }
  @container cherrie-page (min-width: 1100px) { .pv-cards { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
  @container cherrie-page (max-width: 559.98px) { .pv-cards { grid-template-columns: minmax(0, 1fr); } }
  .pv-band { display: grid; grid-template-columns: minmax(0, 1.2fr) repeat(3, minmax(0, 1fr)); gap: var(--cherrie-space-24); padding: var(--cherrie-space-24); }
  .pv-band h3 { margin: var(--cherrie-space-8) 0 0; font: 600 20px/28px var(--cherrie-font-display); color: var(--cherrie-text); text-wrap: balance; }
  .pv-band h3 em { font-style: normal; color: var(--cherrie-danger-text); }
  .pv-w { display: grid; gap: var(--cherrie-space-8); align-content: start; padding-top: var(--cherrie-space-12); border-top: 1px solid var(--cherrie-border); }
  .pv-w-h { display: flex; justify-content: space-between; align-items: baseline; font: 600 14px/20px var(--cherrie-font-sans); color: var(--cherrie-text); }
  .pv-w-h .cherrie-stat__number { font-size: 28px; line-height: 32px; }
  .pv-w ul { margin: 0; padding: 0; list-style: none; display: grid; gap: var(--cherrie-space-4); font: 400 13px/20px var(--cherrie-font-sans); color: var(--cherrie-text-2); }
  .pv-rc .cherrie-list__row { display: grid; grid-template-columns: 48px minmax(0, 1fr) auto; gap: var(--cherrie-space-12); padding-inline: 0; }
  .pv-rc .cherrie-list__title { font-weight: 400; white-space: normal; }
  .pv-mono { font: 500 12px/16px var(--cherrie-font-mono); color: var(--cherrie-text-3); font-variant-numeric: tabular-nums; }
  @container cherrie-app-shell (max-width: 1023px) {
    .pv-top, .pv-band { grid-template-columns: minmax(0, 1fr); }
    .pv-big .cherrie-status-bar__legend { display: flex; }
    .pv-big .cherrie-status-bar__n { margin-inline-start: 0; }
  }
  .pv-device .cherrie-chat-launcher, .pv-device .cherrie-chat-panel { position: absolute; }
</style></head>
<body class="cherrie-root">
<div class="pv-device">
<div class="cherrie-app-shell" data-cherrie="app-shell">
  <div class="cherrie-app-shell__grid">
    <div class="cherrie-app-shell__side">
      <nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="주 메뉴">
        <p class="cherrie-sidebar__brand">운영 콘솔</p>
        <div class="cherrie-sidebar__group">
          <p class="cherrie-sidebar__group-title">한눈에</p>
          <ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="squares-four" data-weight="fill"></i><span class="cherrie-sidebar__label">요약</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="check-square"></i><span class="cherrie-sidebar__label">할 일</span><span class="cherrie-sidebar__count">83</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="warning"></i><span class="cherrie-sidebar__label">막힘</span><span class="cherrie-sidebar__count cherrie-sidebar__count--danger">29</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="clock"></i><span class="cherrie-sidebar__label">변화</span><span class="cherrie-badge cherrie-badge--count">5</span></a></li>
          </ul>
        </div>
      </nav>
    </div>
    <header class="cherrie-app-shell__top">
      <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-app-shell__menu" data-cherrie-open="pv-nav" aria-label="메뉴 열기" aria-haspopup="dialog"><i class="cherrie-icon" data-icon="list"></i></button>
      <h1 class="cherrie-app-shell__title">요약</h1>
      <div class="cherrie-app-shell__spacer"></div>
      <div class="cherrie-input-wrap cherrie-app-shell__search"><i class="cherrie-icon" data-icon="magnifying-glass"></i><input class="cherrie-input cherrie-input--sm" type="search" placeholder="할 일·요구 검색" aria-label="검색"></div>
    </header>
    <main class="cherrie-app-shell__main" tabindex="-1">
      <div class="cherrie-page">
        <div class="pv-top">
          <section class="cherrie-card pv-big" aria-labelledby="pv-big-l">
            <div>
              <div class="cherrie-stat__label" id="pv-big-l">전체 진행</div>
              <div class="pv-big-n">63<small>%</small></div>
              <p class="pv-big-t">요구 314개 중 199개 구현</p>
            </div>
            <div>
              <div class="cherrie-status-bar cherrie-status-bar--lg" role="img" aria-label="완료 199, 진행 59, 막힘 29, 시작 전 27">
                <i class="cherrie-status-bar__seg cherrie-status-bar__seg--success" style="--_n:199"></i><i class="cherrie-status-bar__seg cherrie-status-bar__seg--info" style="--_n:59"></i><i class="cherrie-status-bar__seg cherrie-status-bar__seg--danger" style="--_n:29"></i><i class="cherrie-status-bar__seg" style="--_n:27"></i>
              </div>
              <ul class="cherrie-status-bar__legend">
                <li class="cherrie-status-bar__key cherrie-status-bar__key--success">완료 <span class="cherrie-status-bar__n">199</span></li>
                <li class="cherrie-status-bar__key cherrie-status-bar__key--info">진행 <span class="cherrie-status-bar__n">59</span></li>
                <li class="cherrie-status-bar__key cherrie-status-bar__key--danger">막힘 <span class="cherrie-status-bar__n">29</span></li>
                <li class="cherrie-status-bar__key">시작 전 <span class="cherrie-status-bar__n">27</span></li>
              </ul>
            </div>
          </section>
          <section class="cherrie-card" aria-label="할 일 추이">
            <div data-cherrie="chart"><script type="application/json" data-chart-spec>{"type":"line","title":"할 일 추이","locale":"ko-KR","height":180,"table":false,"x":{"key":"d","type":"time"},"series":[{"key":"done","label":"완료"},{"key":"total","label":"전체","other":true}],"data":[{"d":"2026-10-06","done":12,"total":162},{"d":"2026-10-08","done":21,"total":162},{"d":"2026-10-10","done":21,"total":162},{"d":"2026-10-12","done":35,"total":162},{"d":"2026-10-14","done":63,"total":162},{"d":"2026-10-16","done":64,"total":162},{"d":"2026-10-19","done":65,"total":162}]}</script></div>
            <div class="cherrie-section__header cherrie-card__end"><p class="cherrie-card__meta" style="margin:0">최근 7일 완료 +30</p><a class="cherrie-link cherrie-link--more" href="#">변화 전체</a></div>
          </section>
        </div>

        <div class="cherrie-stat-group cherrie-stat-group--joined" role="group" aria-label="요약 숫자 — 누르면 그 목록으로 간다">
          <a class="cherrie-stat cherrie-stat--interactive" href="#"><span class="cherrie-stat__label">열린 할 일</span><span class="cherrie-stat__value"><span class="cherrie-stat__number">83</span><span class="cherrie-stat__unit">건</span></span></a>
          <a class="cherrie-stat cherrie-stat--interactive" href="#"><span class="cherrie-stat__label">진행 중</span><span class="cherrie-stat__value"><span class="cherrie-stat__number">12</span><span class="cherrie-stat__unit">건</span></span></a>
          <a class="cherrie-stat cherrie-stat--interactive" href="#"><span class="cherrie-stat__label">막힘</span><span class="cherrie-stat__value"><span class="cherrie-stat__number">29</span><span class="cherrie-stat__unit">건</span></span></a>
          <a class="cherrie-stat cherrie-stat--interactive" href="#"><span class="cherrie-stat__label">확인 대기</span><span class="cherrie-stat__value"><span class="cherrie-stat__number">80</span><span class="cherrie-stat__unit">건</span></span></a>
        </div>

        <section class="cherrie-section" aria-labelledby="pv-ar">
          <div class="cherrie-section__header"><h2 class="cherrie-section__title" id="pv-ar">영역 <span class="cherrie-section__count">4</span></h2><a class="cherrie-link cherrie-link--more" href="#">기획서별 현황</a></div>
          <div class="pv-cards">
            <a class="cherrie-card cherrie-card--interactive cherrie-card--compact" href="#"><div class="cherrie-card__head"><div><h3 class="cherrie-card__title">신고 처리</h3><div class="cherrie-card__meta cherrie-text--meta"><span>검토 그룹</span><span>문서 3개</span></div></div><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>거의 됨</span></div>
              <p class="cherrie-card__body">판정을 내리면 서비스에 반영된다. 접수 당시 내용 보여주기와 탈퇴 회원 기록 지우기가 남았다.</p>
              <div class="cherrie-card__end pv-end"><span class="cherrie-stat__value"><span class="cherrie-stat__number">81</span><span class="cherrie-stat__unit">%</span></span><span class="pv-mono">47 / 58</span></div></a>
            <a class="cherrie-card cherrie-card--interactive cherrie-card--compact" href="#"><div class="cherrie-card__head"><div><h3 class="cherrie-card__title">캡틴 관리</h3><div class="cherrie-card__meta cherrie-text--meta"><span>캡틴·크루 그룹</span><span>문서 4개</span></div></div><span class="cherrie-badge cherrie-badge--danger"><span class="cherrie-badge__dot"></span>핵심 기능 막힘</span></div>
              <p class="cherrie-card__body">목록과 임기를 볼 수 있다. 강제 해임은 서비스 쪽 기능이 없어 누를 수 없다.</p>
              <div class="cherrie-card__end pv-end"><span class="cherrie-stat__value"><span class="cherrie-stat__number">79</span><span class="cherrie-stat__unit">%</span></span><span class="pv-mono">15 / 19</span></div></a>
            <a class="cherrie-card cherrie-card--interactive cherrie-card--compact" href="#"><div class="cherrie-card__head"><div><h3 class="cherrie-card__title">운영 설정</h3><div class="cherrie-card__meta cherrie-text--meta"><span>운영 그룹</span><span>문서 5개</span></div></div><span class="cherrie-badge cherrie-badge--info cherrie-badge--ring"><span class="cherrie-badge__dot"></span>만드는 중</span></div>
              <p class="cherrie-card__body">공지·카테고리를 만들고 고칠 수 있다.</p>
              <div class="cherrie-card__end pv-end"><span class="cherrie-stat__value"><span class="cherrie-stat__number">67</span><span class="cherrie-stat__unit">%</span></span><span class="pv-mono">20 / 30</span></div></a>
            <a class="cherrie-card cherrie-card--interactive cherrie-card--compact" href="#"><div class="cherrie-card__head"><div><h3 class="cherrie-card__title">지표</h3><div class="cherrie-card__meta cherrie-text--meta"><span>지표 그룹</span><span>문서 3개</span></div></div><span class="cherrie-badge"><span class="cherrie-badge__dot"></span>시작 전</span></div>
              <p class="cherrie-card__body">설계는 끝났다. 무엇을 어디서 셀지 기획 정의를 기다린다.</p>
              <div class="cherrie-card__end pv-end"><span class="cherrie-stat__value"><span class="cherrie-stat__number">0</span><span class="cherrie-stat__unit">%</span></span><span class="pv-mono">0 / 26</span></div></a>
          </div>
        </section>

        <section class="cherrie-card pv-band" aria-labelledby="pv-bl">
          <div><a class="cherrie-link cherrie-link--more" style="margin-left:0" href="#">막힌 곳 전체</a><h3 id="pv-bl">요구 29개가 <em>바깥의 준비를 기다린다</em></h3></div>
          <div class="pv-w"><div class="pv-w-h">서비스 백엔드 대기<span class="cherrie-stat__number">18</span></div><ul><li>캡틴 강제 해임 — 해임 요청 기능</li><li>전문가 서류 인증 — 인증 요청 기능</li></ul></div>
          <div class="pv-w"><div class="pv-w-h">기획 결정 대기<span class="cherrie-stat__number">4</span></div><ul><li>인증 알림 — 알림톡·푸시 결정</li><li>서류 인증 취소 — 단추 위치</li></ul></div>
          <div class="pv-w"><div class="pv-w-h">지표 정의 대기<span class="cherrie-stat__number">7</span></div><ul><li>지표 화면 — PM 요청 지표 확정</li><li>이용 지표 — 수집 위치 결정</li></ul></div>
        </section>

        <section class="cherrie-section pv-rc" aria-labelledby="pv-re">
          <div class="cherrie-section__header"><h2 class="cherrie-section__title" id="pv-re">최근 변화</h2><a class="cherrie-link cherrie-link--more" href="#">변화 전체</a></div>
          <ul class="cherrie-list cherrie-list--divided">
            <li><a class="cherrie-list__row" href="#"><span class="pv-mono">10-19</span><span class="cherrie-list__body"><span class="cherrie-list__title">조치 이력 탭에 본부원과 정렬을 더했다</span></span><span class="pv-mono">#257</span></a></li>
            <li><a class="cherrie-list__row" href="#"><span class="pv-mono">10-15</span><span class="cherrie-list__body"><span class="cherrie-list__title">계정 정보 카드를 탭 왼쪽 기둥으로 옮겼다</span></span><span class="pv-mono">#254</span></a></li>
            <li><a class="cherrie-list__row" href="#"><span class="pv-mono">10-15</span><span class="cherrie-list__body"><span class="cherrie-list__title">서류 인증 판정의 본부 정본과 백엔드 연동 설계를 세웠다</span></span><span class="pv-mono">#253</span></a></li>
          </ul>
        </section>
      </div>
    </main>
  </div>
  <dialog class="cherrie-overlay cherrie-overlay--drawer cherrie-app-shell__drawer" id="pv-nav" data-cherrie="drawer" aria-label="주 메뉴">
    <section class="cherrie-drawer cherrie-drawer--left">
      <div class="cherrie-drawer__head"><h2 class="cherrie-drawer__title">운영 콘솔</h2><button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button></div>
      <div class="cherrie-drawer__body"><nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="주 메뉴"><div class="cherrie-sidebar__group"><ul class="cherrie-sidebar__list">
  <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="squares-four" data-weight="fill"></i><span class="cherrie-sidebar__label">요약</span></a></li>
  <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="check-square"></i><span class="cherrie-sidebar__label">할 일</span><span class="cherrie-sidebar__count">83</span></a></li>
  <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="warning"></i><span class="cherrie-sidebar__label">막힘</span><span class="cherrie-sidebar__count cherrie-sidebar__count--danger">29</span></a></li>
  <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="clock"></i><span class="cherrie-sidebar__label">변화</span><span class="cherrie-badge cherrie-badge--count">5</span></a></li>
</ul></div></nav></div>
    </section>
  </dialog>
</div>
<button type="button" class="cherrie-chat-launcher" data-cherrie="chat-launcher" aria-controls="pv-ask" aria-expanded="false"><span class="cherrie-avatar cherrie-avatar--sm" aria-hidden="true"><i class="cherrie-icon" data-icon="sparkle" data-weight="fill"></i></span>물어보기</button>
<section class="cherrie-chat-panel" id="pv-ask" data-cherrie="chat-panel" role="dialog" aria-modal="false" aria-labelledby="pv-ask-t" hidden>
  <header class="cherrie-chat-panel__head"><h2 class="cherrie-chat-panel__title" id="pv-ask-t">도우미에게 묻기<span class="cherrie-chat-panel__sub">이 화면의 자료로만 답합니다</span></h2><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon" data-cherrie-close aria-label="닫기"><i class="cherrie-icon" data-icon="x"></i></button></header>
  <div class="cherrie-chat" data-cherrie="chat" role="log" aria-live="polite" aria-label="대화"><div class="cherrie-chat__intro"><p>막힌 곳과 할 일에 대해 물어보세요.</p><div class="cherrie-chat__suggest"><button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-chat-suggest>기획 결정을 기다리는 요구는?</button></div></div></div>
  <div class="cherrie-chat-panel__foot"><form class="cherrie-composer" data-cherrie="composer"><textarea class="cherrie-composer__input" rows="1" placeholder="무엇이든 물어보세요" aria-label="질문"></textarea><div class="cherrie-composer__bar"><div class="cherrie-composer__tools"></div><button type="submit" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm cherrie-btn--icon cherrie-composer__send" aria-label="보내기"><i class="cherrie-icon" data-icon="arrow-up"></i></button><button type="button" data-cherrie-part="stop" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm cherrie-composer__stop">멈추기</button></div></form></div>
</section>
</div>
<script>document.addEventListener("cherrie-composer:send", e => { e.preventDefault(); });</script>
</body></html>
```

## 관련

- 쓰인 부품: [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [Badge](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Badge.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [TextField](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TextField.md), [Stat](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stat.md), [StatusBar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/StatusBar.md), [Chart](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Chart.md), [Text](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Text.md), [List](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/List.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Chat](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Chat.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md)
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
