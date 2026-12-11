# Article

Cherrie 템플릿(화면 견본, 분류: 콘텐츠, 밀도: `regular`). 상단 막대 아래에 쪽 머리, 본문, 오른쪽 목차를 두고 글 끝에 글쓴이 카드를 두는 긴 글 쪽 견본이다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=TemplateArticle>
- 원천: <https://yjun1806.github.io/armatura/components/TemplateArticle/README.md>, <https://yjun1806.github.io/armatura/components/TemplateArticle/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 이 템플릿 스타일로 만들기

1. 아래 「전체 마크업」을 새 HTML 파일로 저장한다. Cherrie 두 줄(`armatura.css`·`armatura.js`)은 공개 주소로 넣어 두었다.
2. 제품이면 두 줄을 「불러올 파일」의 이 템플릿 묶음 주소 두 줄(판 고정)로 바꾼다. 부품을 더 쓰면 그 부품까지 합친 묶음으로 바꾼다.
3. 바깥 틀은 그대로 둔다. 이 견본의 배치 부품은 [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md)이다.
4. 「화면 순서」의 자리마다 글과 데이터를 제품 것으로 바꿔 끼운다. 본문 글, 표·목록 행, `<script>` 안 데이터 배열이 바꿀 자리다.
5. 클래스 이름, `data-*`·`aria-*` 속성 이름과 키워드 값(`data-cherrie="…"`, `aria-expanded` 등), `<style>`의 배치 규칙은 바꾸지 않는다. 사람이 읽는 속성 값(`aria-label`, 오류 문구 `data-error-*`)은 제품 글로 바꾼다. 새 자리가 필요하면 아래 부품의 짝 문서에서 마크업을 옮긴다.
6. 쓰인 부품: [TopNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TopNav.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [MobileNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/MobileNav.md), [Breadcrumb](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Breadcrumb.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md), [Text](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Text.md), [Tag](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tag.md), [Markdown](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Markdown.md), [CodeBlock](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/CodeBlock.md), [TableOfContents](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TableOfContents.md). 부품마다 짝 문서의 「하지 말 것」을 지킨다.
7. 「바꿔 쓸 때 지킬 것」과 「하지 말 것」을 지킨다.
8. 「끝나면 확인할 것」을 돈다.

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add TemplateArticle
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 템플릿이 쓰는 CSS 파일 41개(토큰 포함)와 스크립트 22개 · 아이콘 15개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 41.4KB · JS 약 58.2KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/app-shell.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/aspect-ratio.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/breadcrumb.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/card.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/cluster.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/grid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/page.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table-of-contents.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/top-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-right.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-right.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/funnel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/image.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/list.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/magnifying-glass.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/03-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/drawer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mobile-nav.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/multi-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/table-of-contents.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/top-nav.min.js"></script>
```

이 묶음에 든 아이콘: `arrow-down`, `arrow-left`, `arrow-right`, `caret-down`, `caret-right`, `check`, `copy`, `funnel`, `image`, `list`, `magnifying-glass`, `plus`, `trash`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `app-shell.css`, `aspect-ratio.css`, `avatar.css`, `bottom-sheet.css`, `breadcrumb.css`, `button.css`, `card.css`, `chart.css`, `chat.css`, `cluster.css`, `code-block.css`, `context-menu.css`, `diagram.css`, `dialog.css`, `drawer.css`, `field.css`, `filter-bar.css`, `grid.css`, `icon.css`, `listbox.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `multi-select.css`, `page.css`, `prose.css`, `segmented.css`, `select.css`, `skeleton.css`, `spinner.css`, `table-of-contents.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `tooltip.css`, `top-nav.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `03-listbox.js`, `bottom-sheet.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `filter-bar.js`, `mermaid-actions.js`, `mermaid.js`, `mobile-nav.js`, `multi-select.js`, `select.js`, `table-of-contents.js`, `top-nav.js`. 아이콘: `arrow-down`, `arrow-left`, `arrow-right`, `caret-down`, `caret-right`, `check`, `copy`, `funnel`, `image`, `list`, `magnifying-glass`, `plus`, `trash`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 푸는 문제

- 블로그 글·공지·사례 글처럼 위에서 아래로 끝까지 읽는 글을 한 틀에 담는다. 본문 줄은 `measure`(680)에서 멈추고, 목차는 그 오른쪽 `side-width`(240) 칸에서 스크롤을 따라온다.
- 쪽 전체가 가운데에 선다. `<html data-width="read">`가 본문 폭을 본문 + `gap-aside` + 목차 폭(`read-max`, `regular` 968)으로 줄여, 1440px에서 왼쪽 여백 236과 오른쪽 여백 236이 같다.
- 쪽 머리에는 이름·날짜·읽는 시간·분류만, 글쓴이 소개는 글 끝 카드 하나에 둔다.

## 화면 순서 (위에서 아래로)

1. **상단 막대(`TopNav`):** 서비스 이름 · 쪽 링크 · 검색 아이콘 단추. 읽는 사이트라 막대 안쪽 폭도 `read-max`다.
2. **쪽 머리:** 경로(`Breadcrumb`) · 제목 · 한두 문장 요약 · 메타 줄(머리글자 아바타, 글쓴이, 날짜, 읽는 시간, 분류 `Tag`).
3. **표지 그림:** 16:9 `AspectRatio`와 설명 한 줄. 본문 끝선에서 멈춘다.
4. **본문(`cherrie-prose`):** 문단 · `h2`/`h3` · 인용 · 표(`cherrie-table-wrap` 안 `cherrie-table`) · 코드 상자.
5. **글쓴이 카드(`Card`):** 머리글자 아바타 · 이름 · 한 줄 소개 · 「다른 글」 보조 단추.
6. **이전 글·다음 글:** 두 칸 격자의 눌리는 카드.
7. **오른쪽 목차(`TableOfContents --sticky`):** 쪽 머리 높이에서 시작해 본문 끝까지 따라온다.

## 쓰는 컴포넌트

`TopNav` · `MobileNav`(전체 화면 메뉴) · `Page`(읽는 쪽 틀·쪽 머리) · `Breadcrumb` · `Avatar` · `Tag` · `AspectRatio` · `Markdown`(`cherrie-prose`) · `Table` · `Card`(`--interactive`) · `Grid` · `Cluster` · `Button` · `Link` · `TableOfContents`.

## 행동

- 목차(`data-cherrie="toc"`)는 지금 읽는 절을 표시하고, 누르면 그 절로 간다.
- 쪽 안쪽 폭이 896px보다 좁으면 목차가 쪽 머리 아래, 본문 위로 와서 접힌 한 줄이 된다.
- 목차 링크를 누르면 그 절 제목이 지금 읽는 절로 표시된다. 목차는 제목의 `scroll-margin-top`(24px)까지 더한 선을 기준으로 삼는다.
- 표지 사진은 샘플 사이트 공용 사진(`examples/sample-site/shared/images.js`)에서 읽는다. 그 파일이 없는 곳에서는 「표지 사진 자리」가 남는다. 설명 줄(`figcaption`)이 사진 내용을 말하므로 사진의 `alt`는 비운다. 제품은 사진과 설명 줄을 함께 바꾼다.
- 목차 랜드마크 이름(「이 글 목차」)은 `nav`에만 단다. 감싸는 `aside`에는 이름을 달지 않는다.

## 바꿔 쓸 때 지킬 것

- 끝선은 하나다. 표지·표·코드 상자·글쓴이 카드가 모두 본문 오른쪽 끝에서 멈춘다.
- 본문 안 표는 `cherrie-table-wrap`으로 감싸고 남는 폭을 가질 칸에 `cherrie-table__primary`, 짧은 값 칸에 `cherrie-table__nowrap`을 준다.
- 목차가 아닌 옆 칸(태그·관련 글)을 두려면 `cherrie-page__aside--end`를 달아 좁은 폭에서 본문 뒤로 보낸다.
- 쪽에 `data-density="regular"`를 적는다. 글 쪽은 보통 밀도다.

## 해야 할 것

README에 「해야 할 것」 절이 없다. 공통 규칙은 [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md)와 규칙 요약 <https://yjun1806.github.io/armatura/dist/AGENTS.armatura.md>를 따른다.

## 하지 말 것

- `data-width="read"` 없이 읽는 쪽 틀만 쓰지 않는다. 넓은 화면에서 쪽 묶음이 왼쪽에 붙고 오른쪽만 빈다.
- 쪽 머리에 글쓴이 소개 문단을 넣지 않는다. 본문이 화면 아래로 밀린다.
- 글쓴이 사진으로 남의 얼굴이나 무작위 인물 사진을 넣지 않는다. 기본은 머리글자다(`Avatar`).

## 좁은 폭

README에 좁은 폭 절이 없다. 공통 규칙은 [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md)를 따른다.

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

### Table

- 상태를 점이나 색 하나로만 말하지 않는다.
- 화면 배치를 잡으려고 표를 쓰지 않는다.
- 행 전체를 누르게 하면서 안에 단추를 겹쳐 두지 않는다.
- 행 높이 변형이나 `--_max`를 인라인 값으로 새로 만들지 않는다.

### Card

- 눌리는 카드 안에 단추나 링크를 또 넣지 않는다.
- 평소 카드에 그림자를 주지 않는다.
- `div`에 클릭만 달아 눌리는 카드를 만들지 않는다.
- 제목 없이 내용만 담은 카드를 만들지 않는다.

### Cluster

- 줄 사이 간격과 칸 사이 간격을 따로 주려고 margin을 쓰지 않는다.
- 열이 맞아야 하는 표 모양에 쓰지 않는다.

### Grid

- 자식에 너비를 직접 주어 열을 흉내 내지 않는다.
- 폭이 아니라 컨테이너 크기에 맞춰야 하는 틀(AppShell 안 등)에 고정 열을 믿고 쓰지 않는다.

### TopNav

- 링크를 여섯 개 넘게 늘어놓지 않는다.
- 현재 페이지 표시를 색만으로 하지 않는다.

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

### MobileNav

- 탭이 여섯 개를 넘지 않게 한다.
- 선택 표시를 색만으로 하지 않는다(글자가 600으로 굵어지고 `aria-current`가 같이 간다).

### Breadcrumb

- 마지막 항목을 링크로 만들지 않는다.
- 구분 기호를 글자(`>`·`/`)로 적어 화면 낭독기가 읽게 하지 않는다.
- 경로에 없는 화면(최근 본 것)을 섞지 않는다.

### Avatar

- 머리글자를 세 글자 이상 넣지 않는다.
- 상태 점을 장식으로 쓰지 않는다.
- 아바타를 눌러 동작하게 하려면 `button`으로 감싼다.

### Text

- 연한 `--subtle`로 꼭 읽어야 할 문장을 쓰지 않는다.
- 새 글자 크기를 만들지 않는다.
- 화면마다 `toLocaleString`으로 날짜를 따로 짜지 않는다.

### Tag

- 태그에 상태 색을 입히지 않는다.
- 일반 태그를 눌러 동작하게 만들지 않는다.
- 긴 문장을 태그에 넣지 않는다.

### Markdown

- 글 묶음에 최대 폭을 따로 달아 본문 칸보다 좁게 자르지 않는다.
- **정화 없이 `innerHTML` 에 변환 결과를 넣지 않는다.** marked 는 HTML 을 걸러 주지 않아 스크립트가 그대로 실행될 수 있다.
- `render` 를 부르지 않고 `marked.parse` 결과를 직접 붙이지 않는다.

### CodeBlock

- 코드에 리터럴 색을 직접 입히지 않는다.
- highlight.js 기본 테마 CSS 를 함께 불러오지 않는다.
- 사용자 입력을 이스케이프 없이 `pre > code` 안에 넣지 않는다.

### TableOfContents

- 쪽 사이 링크를 섞지 않는다.
- 세 단계 넘게 겹치지 않는다.
- 지금 절 표시를 클래스로 따로 만들지 않는다.

## 전체 마크업

`components/TemplateArticle/preview.html` 그대로다. 미리보기용 `standalone.js` 한 줄만 Cherrie 두 줄로 바꾸고, 상대 주소를 공개 주소로 바꿨다. 그려진 모양: <https://yjun1806.github.io/armatura/components/TemplateArticle/preview.html>

```html
<!doctype html>
<html lang="ko" data-density="regular" data-width="read"><head>
<meta charset="utf-8"><title>TemplateArticle — preview</title><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="https://yjun1806.github.io/armatura/dist/armatura.css">
<script src="https://yjun1806.github.io/armatura/dist/armatura.js"></script>
<style>
  body { margin: 0; background: var(--cherrie-bg); }
  /* 배치만: 표지 그림과 설명 줄 사이 */
  .pv-figure { display: grid; gap: var(--cherrie-gap-tight); margin: 0; }
</style></head>
<body class="cherrie-root">
<a class="cherrie-app-shell__skip" href="#ar-main">본문으로 건너뛰기</a>

<header class="cherrie-top-nav" data-cherrie="top-nav">
  <div class="cherrie-top-nav__inner">
    <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle" data-cherrie-open="ar-menu" aria-label="메뉴 열기" aria-haspopup="dialog"><i class="cherrie-icon" data-icon="list"></i></button>
    <a class="cherrie-top-nav__brand" href="#">서비스 이름</a>
    <nav class="cherrie-top-nav__links" aria-label="주요 메뉴">
      <a class="cherrie-top-nav__link" href="#" aria-current="page">글</a>
      <a class="cherrie-top-nav__link" href="#">분류</a>
      <a class="cherrie-top-nav__link" href="#">소개</a>
    </nav>
    <div class="cherrie-top-nav__actions">
      <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="글 검색"><i class="cherrie-icon" data-icon="magnifying-glass"></i></button>
    </div>
  </div>
</header>

<dialog class="cherrie-mobile-menu" id="ar-menu" data-cherrie="mobile-menu" aria-label="메뉴">
  <div class="cherrie-mobile-menu__panel">
    <div class="cherrie-mobile-menu__head"><p class="cherrie-mobile-menu__title">서비스 이름</p><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button></div>
    <nav class="cherrie-mobile-menu__body" aria-label="전체 메뉴">
      <ul class="cherrie-mobile-menu__list">
        <li><a class="cherrie-mobile-menu__link" href="#" aria-current="page">글<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
        <li><a class="cherrie-mobile-menu__link" href="#">분류<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
        <li><a class="cherrie-mobile-menu__link" href="#">소개<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
      </ul>
    </nav>
  </div>
</dialog>

<main class="cherrie-page" data-frame="read" id="ar-main" tabindex="-1">
  <header class="cherrie-page-header">
    <nav class="cherrie-breadcrumb" aria-label="경로"><ol class="cherrie-breadcrumb__list"><li class="cherrie-breadcrumb__item"><a class="cherrie-breadcrumb__link" href="#">글</a><span class="cherrie-breadcrumb__sep" aria-hidden="true"><i class="cherrie-icon" data-icon="caret-right"></i></span></li><li class="cherrie-breadcrumb__item"><span class="cherrie-breadcrumb__current" aria-current="page">화면 만들기</span></li></ol></nav>
    <div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title" id="ar-title">긴 글 쪽을 읽히게 짜는 다섯 가지</h1></div>
    <p class="cherrie-page-header__desc">한 줄 길이, 제목 단계, 목차, 그림과 표의 폭, 글쓴이 자리를 차례로 정합니다. 이 쪽이 그 다섯 가지로 짠 견본입니다.</p>
    <div class="cherrie-page-header__meta">
      <span class="cherrie-avatar cherrie-avatar--sm" aria-hidden="true">김</span>
      <span class="cherrie-text cherrie-text--sm cherrie-text--medium">김하늘</span>
      <span class="cherrie-text cherrie-text--sm cherrie-text--subtle" aria-hidden="true">·</span>
      <time class="cherrie-text cherrie-text--sm cherrie-text--subtle" datetime="2026-12-04">2026년 12월 4일</time>
      <span class="cherrie-text cherrie-text--sm cherrie-text--subtle" aria-hidden="true">·</span>
      <span class="cherrie-text cherrie-text--sm cherrie-text--subtle">6분 읽기</span>
      <span class="cherrie-tag">화면 만들기</span>
    </div>
  </header>

  <div class="cherrie-page__body">
    <figure class="pv-figure">
      <div class="cherrie-aspect cherrie-aspect--16-9" id="ar-cover" role="img" aria-label="표지 사진 자리"><span class="cherrie-aspect__placeholder"><i class="cherrie-icon" data-icon="image"></i><span>표지 사진 자리</span></span></div>
      <figcaption class="cherrie-text cherrie-text--sm cherrie-text--subtle">펼쳐 놓은 두꺼운 책</figcaption>
    </figure>

    <article class="cherrie-prose" aria-labelledby="ar-title">
      <p>긴 글 쪽은 읽는 사람이 끝까지 내려가는 화면입니다. 다른 화면보다 꾸밀 곳이 적고, 그만큼 폭과 간격이 글의 읽힘을 정합니다. 아래 다섯 가지는 이 견본이 정한 값과 그 이유입니다.</p>

      <h2 id="ar-measure">한 줄 길이는 680px에서 멈춘다</h2>
      <p>본문 줄은 <code>measure</code>(680px)에서 멈춥니다. 한국어 본문 16px 글자로 한 줄에 40자 남짓입니다. 줄이 더 길면 다음 줄 첫머리를 찾는 눈길이 길어집니다.</p>
      <p>쪽 전체는 가운데에 둡니다. 읽는 사이트는 <code>&lt;html data-width="read"&gt;</code>를 달아 본문 폭을 본문과 목차를 합친 폭으로 줄입니다. 그래서 넓은 화면에서도 좌우 여백이 같습니다.</p>

      <h2 id="ar-heading">제목은 두 단계까지 쓴다</h2>
      <p>글 안의 제목은 <code>h2</code>와 <code>h3</code> 두 단계입니다. 세 단계가 필요하면 글을 둘로 나눌 때가 많습니다.</p>
      <h3 id="ar-heading-gap">제목 위가 아래보다 넓다</h3>
      <p>제목은 앞 문단보다 다음 문단에 붙어야 어느 절의 제목인지 읽힙니다. <code>cherrie-prose</code>가 제목 위 여백을 아래 여백보다 넓게 줍니다.</p>

      <blockquote>
        <p>목차는 길을 찾는 도구입니다. 장식으로 넣으면 본문과 눈길을 다툽니다.</p>
      </blockquote>

      <h2 id="ar-toc">목차는 오른쪽 칸에 붙는다</h2>
      <p>쪽 안쪽 폭이 896px 이상이면 목차가 본문 오른쪽 240px 칸에 서서 스크롤을 따라옵니다. 그보다 좁으면 목차는 쪽 머리 아래에서 접힌 한 줄이 됩니다.</p>

      <h2 id="ar-figure">그림과 표는 본문 끝선에서 멈춘다</h2>
      <p>그림·표·코드 상자도 본문 폭을 넘지 않습니다. 끝선이 하나라야 글을 읽다가 덩어리가 튀어나와 보이지 않습니다.</p>
      <div class="cherrie-table-wrap">
      <table class="cherrie-table">
        <caption class="cherrie-sr-only">읽는 쪽의 폭</caption>
        <thead><tr><th scope="col">자리</th><th scope="col" class="cherrie-table__num">폭</th><th scope="col">토큰</th></tr></thead>
        <tbody>
          <tr><td class="cherrie-table__primary">본문</td><td class="cherrie-table__num">680px</td><td class="cherrie-table__nowrap"><code class="cherrie-code">measure</code></td></tr>
          <tr><td class="cherrie-table__primary">본문과 목차 사이</td><td class="cherrie-table__num">48px</td><td class="cherrie-table__nowrap"><code class="cherrie-code">gap-aside</code></td></tr>
          <tr><td class="cherrie-table__primary">목차 칸</td><td class="cherrie-table__num">240px</td><td class="cherrie-table__nowrap"><code class="cherrie-code">side-width</code></td></tr>
        </tbody>
      </table>
      </div>
      <pre><code>&lt;main class="cherrie-page" data-frame="read"&gt;
  &lt;header class="cherrie-page-header"&gt;…&lt;/header&gt;
  &lt;div class="cherrie-page__body"&gt;…&lt;/div&gt;
  &lt;aside class="cherrie-page__aside"&gt;…목차…&lt;/aside&gt;
&lt;/main&gt;</code></pre>

      <h2 id="ar-author">글쓴이는 글 끝에 한 번</h2>
      <p>쪽 머리에는 이름과 날짜만 둡니다. 소개는 글을 다 읽은 뒤에 보이는 자리, 본문 끝 카드 하나에 둡니다.</p>
    </article>

    <section class="cherrie-card" aria-labelledby="ar-author-name">
      <div class="cherrie-cluster cherrie-cluster--item cherrie-cluster--nowrap">
        <span class="cherrie-avatar cherrie-avatar--lg" aria-hidden="true">김</span>
        <div>
          <h2 class="cherrie-card__title" id="ar-author-name">김하늘</h2>
          <div class="cherrie-card__meta">글쓴이 · 화면 견본과 문서 쪽을 만듭니다</div>
        </div>
      </div>
      <div class="cherrie-card__body">이 글은 견본 화면을 위해 쓴 예시 글입니다. 이름과 소개를 제품의 글쓴이 정보로 바꿉니다.</div>
      <div class="cherrie-card__foot"><a class="cherrie-btn cherrie-btn--secondary" href="#">김하늘의 다른 글</a></div>
    </section>

    <nav class="cherrie-grid cherrie-grid--2" aria-label="이전 글과 다음 글">
      <a class="cherrie-card cherrie-card--interactive" href="#"><span class="cherrie-text cherrie-text--sm cherrie-text--subtle"><i class="cherrie-icon" data-icon="arrow-left" aria-hidden="true"></i> 이전 글</span><span class="cherrie-card__title">표의 열 폭을 정하는 순서</span></a>
      <a class="cherrie-card cherrie-card--interactive" href="#"><span class="cherrie-text cherrie-text--sm cherrie-text--subtle">다음 글 <i class="cherrie-icon" data-icon="arrow-right" aria-hidden="true"></i></span><span class="cherrie-card__title">빈 화면에 쓸 한 문장</span></a>
    </nav>
  </div>

  <!-- 랜드마크 이름은 안의 nav 가 갖는다. aside 에도 같은 이름을 달면 랜드마크 목록에 「이 글 목차」가 두 번 나온다 -->
  <aside class="cherrie-page__aside">
    <nav class="cherrie-toc cherrie-toc--sticky" data-cherrie="toc" aria-label="이 글 목차">
      <p class="cherrie-toc__title">목차</p>
      <ol class="cherrie-toc__list">
        <li><a class="cherrie-toc__link" href="#ar-measure">한 줄 길이는 680px에서 멈춘다</a></li>
        <li><a class="cherrie-toc__link" href="#ar-heading">제목은 두 단계까지 쓴다</a></li>
        <li><a class="cherrie-toc__link" href="#ar-toc">목차는 오른쪽 칸에 붙는다</a></li>
        <li><a class="cherrie-toc__link" href="#ar-figure">그림과 표는 본문 끝선에서 멈춘다</a></li>
        <li><a class="cherrie-toc__link" href="#ar-author">글쓴이는 글 끝에 한 번</a></li>
      </ol>
    </nav>
  </aside>
</main>

<!-- 표지 사진은 샘플 사이트 공용 사진(examples/sample-site/shared/images.js)에서 읽는다. 없으면 자리 표시가 남는다.
     설명 줄(figcaption)이 사진 내용을 말하므로 사진의 alt 는 비운다. 제품은 사진과 설명 줄을 함께 바꾼다 -->
<script src="https://yjun1806.github.io/armatura/examples/sample-site/shared/images.js"></script>
<script>
(() => {
  const pic = window.SampleImages && window.SampleImages.covers && window.SampleImages.covers[3];
  if (!pic) return;
  const box = document.getElementById("ar-cover");
  box.removeAttribute("role"); box.removeAttribute("aria-label");
  const img = document.createElement("img");
  img.src = pic.src; img.alt = "";
  box.replaceChildren(img);
})();
</script>
</body></html>
```

## 관련

- 쓰인 부품: [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [TopNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TopNav.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [MobileNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/MobileNav.md), [Breadcrumb](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Breadcrumb.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md), [Text](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Text.md), [Tag](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tag.md), [Markdown](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Markdown.md), [CodeBlock](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/CodeBlock.md), [TableOfContents](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TableOfContents.md)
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
