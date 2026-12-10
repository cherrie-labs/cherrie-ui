# Gallery

Cherrie 템플릿(화면 견본, 분류: 갤러리, 밀도: `spacious`). 사진을 정사각 칸 격자로 늘어놓고, 분류로 거르고, 누르면 대화상자에서 크게 보는 갤러리 쪽 견본이다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=TemplateGallery>
- 원천: <https://yjun1806.github.io/armatura/components/TemplateGallery/README.md>, <https://yjun1806.github.io/armatura/components/TemplateGallery/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 이 템플릿 스타일로 만들기

1. 아래 「전체 마크업」을 새 HTML 파일로 저장한다. Cherrie 두 줄(`armatura.css`·`armatura.js`)은 공개 주소로 넣어 두었다.
2. 제품이면 두 줄을 「불러올 파일」의 이 템플릿 묶음 주소 두 줄(판 고정)로 바꾼다. 부품을 더 쓰면 그 부품까지 합친 묶음으로 바꾼다.
3. 바깥 틀은 그대로 둔다. 이 견본의 배치 부품은 [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md)이다.
4. 「화면 순서」의 자리마다 글과 데이터를 제품 것으로 바꿔 끼운다. 본문 글, 표·목록 행, `<script>` 안 데이터 배열이 바꿀 자리다.
5. 클래스 이름, `data-*`·`aria-*` 속성 이름과 키워드 값(`data-cherrie="…"`, `aria-expanded` 등), `<style>`의 배치 규칙은 바꾸지 않는다. 사람이 읽는 속성 값(`aria-label`, 오류 문구 `data-error-*`)은 제품 글로 바꾼다. 새 자리가 필요하면 아래 부품의 짝 문서에서 마크업을 옮긴다.
6. 쓰인 부품: [TopNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TopNav.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [MobileNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/MobileNav.md), [Dialog](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Dialog.md), [Text](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Text.md), [SegmentedControl](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SegmentedControl.md), [EmptyState](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/EmptyState.md). 부품마다 짝 문서의 「하지 말 것」을 지킨다.
7. 「바꿔 쓸 때 지킬 것」과 「하지 말 것」을 지킨다.
8. 「끝나면 확인할 것」을 돈다.

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add TemplateGallery
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 템플릿이 쓰는 CSS 파일 40개(토큰 포함)와 스크립트 22개 · 아이콘 15개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 40.6KB · JS 약 57.1KB다(전체 압축판은 CSS 42.4KB · JS 118.8KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/app-shell.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/aspect-ratio.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/card.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/empty.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/grid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/listbox.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/multi-select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/page.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/spinner.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/stack.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/top-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-left.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/arrow-right.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-right.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/funnel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/image.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/list.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/upload-simple.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/03-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/drawer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid-actions.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mobile-nav.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/multi-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/segmented.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/top-nav.min.js"></script>
```

이 묶음에 든 아이콘: `arrow-down`, `arrow-left`, `arrow-right`, `caret-down`, `caret-right`, `check`, `copy`, `funnel`, `image`, `list`, `plus`, `trash`, `upload-simple`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `app-shell.css`, `aspect-ratio.css`, `avatar.css`, `bottom-sheet.css`, `button.css`, `card.css`, `chart.css`, `chat.css`, `code-block.css`, `context-menu.css`, `diagram.css`, `dialog.css`, `drawer.css`, `empty.css`, `field.css`, `filter-bar.css`, `grid.css`, `icon.css`, `listbox.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `multi-select.css`, `page.css`, `prose.css`, `segmented.css`, `select.css`, `skeleton.css`, `spinner.css`, `stack.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `tooltip.css`, `top-nav.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `03-listbox.js`, `bottom-sheet.js`, `chart-actions.js`, `chart.js`, `chat-actions.js`, `chat.js`, `code-block-actions.js`, `code-block.js`, `diagram-render.js`, `dialog.js`, `drawer.js`, `filter-bar.js`, `mermaid-actions.js`, `mermaid.js`, `mobile-nav.js`, `multi-select.js`, `segmented.js`, `select.js`, `top-nav.js`. 아이콘: `arrow-down`, `arrow-left`, `arrow-right`, `caret-down`, `caret-right`, `check`, `copy`, `funnel`, `image`, `list`, `plus`, `trash`, `upload-simple`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 푸는 문제

- 사진 수십 장을 한 화면에서 훑고, 한 장을 골라 크게 본다. 크게 본 채로 화살표 단추나 키로 앞뒤 사진을 넘긴다.
- 분류마다 몇 장인지 거르기 칸 이름 옆에 보인다. 건수는 사진 목록에서 센다.
- 사진 칸 격자가 쪽 끝선까지 채운다. 칸 최소 폭으로 열 수를 정해 1440px 다섯 열, 1200px 네 열, 700·390px 두 열이다. 넓은 화면에서도 한쪽만 비지 않는다.

## 화면 순서 (위에서 아래로)

1. **상단 막대(`TopNav`):** 서비스 이름 · 쪽 링크 · 「사진 올리기」 주 단추. 768px 미만에서는 메뉴 단추가 전체 화면 메뉴(`MobileNav`)를 연다.
2. **쪽 머리(`cherrie-page-header`):** 제목과 한 줄 설명(「팀이 올린 사진을 분류별로 모았습니다. …」).
3. **분류 거르기(`SegmentedControl`):** 「전체」와 사진이 있는 분류만. 640px 미만에서는 화면 끝까지 밀린 띠가 되어 옆으로 민다.
4. **사진 격자:** `cherrie-grid--auto` 안의 눌리는 상품 카드(`cherrie-card--product cherrie-card--interactive`). 사진은 1:1 정사각, 아래에 사진 설명 한 줄과 분류 한 줄.
5. **크게 보기(`Dialog --lg`):** 제목은 사진 설명, 본문은 4:3 칸에 잘라 내지 않은 사진(`object-fit: contain`)과 「분류 · 3 / 6」, 바닥은 「이전 사진」「다음 사진」. 480px 미만에서는 아래에서 올라오는 시트다. 화면 높이가 낮으면 사진 칸만 줄어, 머리(제목·닫기)와 바닥 단추가 늘 함께 보인다(배치 CSS가 상자 줄을 `auto minmax(0, 1fr) auto`로 둔다).

## 쓰는 컴포넌트

`TopNav` · `MobileNav`(전체 화면 메뉴) · `Page`(쪽 틀·쪽 머리) · `Stack` · `SegmentedControl` · `Grid`(`--auto`) · `Card`(`--product`, `--interactive`) · `AspectRatio` · `Dialog`(`--lg`, `cherrie-overlay--sheet`) · `Button` · `EmptyState`.

## 행동

- 사진 칸은 `a`(`id`와 `href`가 모두 `#<사진 id>`)다. 누르면 스크립트가 주소 이동을 막고 크게 보기를 연다. 크게 보기가 열려 있는 동안 주소의 `#` 뒤는 보는 사진의 id이고(`history.replaceState`), 닫으면 지운다. 그 주소로 들어오면 같은 사진이 크게 열린다. 지금 거르기에 없는 사진이면 「전체」로 돌린 뒤 연다.
- 크게 보기를 열면 첫 초점은 「다음 사진」이다(`data-autofocus`). Enter를 한 번 더 누르면 다음 사진으로 넘어간다.
- 크게 보기에서 ←·→ 키가 앞뒤 사진으로 넘긴다. 마지막 사진 다음은 첫 사진이다. 사진이 한 장이면 두 단추가 꺼진다.
- 닫으면 보던 사진의 칸으로 포커스가 돌아온다(크게 보기에서 넘긴 사진이면 그 칸이다).
- 거르기를 바꾸면 격자를 다시 그리고, 낭독기에 「사진 6장」을 알린다(`aria-live`).
- 사진 목록은 샘플 사이트 공용 사진(`examples/sample-site/shared/images.js`)에서 읽는다. 사진이 0장이면(그 파일이 없는 곳에서 열 때도) 「아직 올린 사진이 없습니다」 빈 상태(`EmptyState`)와 「사진 올리기」 단추를 보인다.

## 바꿔 쓸 때 지킬 것

- 사진 목록과 분류는 제품 데이터로 바꾼다. 분류 이름 옆 숫자는 손으로 적지 않고 목록에서 센다.
- 사진 설명(`alt`)은 사진에 보이는 것을 적는다. 격자 칸의 `img`는 아래 설명 줄이 이름을 주므로 `alt=""`이고, 크게 보기의 `img`에 설명을 단다.
- 열 수는 카드가 아니라 격자의 칸 최소 폭(`--_min`, 배치 CSS)으로 정한다.
- 쪽에 `data-density="spacious"`를 적는다. 갤러리는 넉넉한 밀도다.

## 해야 할 것

README에 「해야 할 것」 절이 없다. 공통 규칙은 [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md)와 규칙 요약 <https://yjun1806.github.io/armatura/dist/AGENTS.armatura.md>를 따른다.

## 하지 말 것

- 사진 칸에 「크게 보기」 단추를 따로 두지 않는다. 칸 전체가 누르는 자리 하나다.
- 크게 보기에서 사진을 칸에 맞춰 자르지 않는다. 격자는 잘라도 되지만 크게 보기는 사진 전체를 보인다.
- 격자 칸에 그림자나 테두리를 더하지 않는다. 눌리는 상품 카드는 올리면 사진만 살짝 어두워진다.

## 좁은 폭

README에 좁은 폭 절이 없다. 공통 규칙은 [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md)를 따른다.

## 접근성

| 키 | 동작 |
| --- | --- |
| Enter | Enter를 한 번 더 누르면 다음 사진으로 넘어간다. |
| ← · → | 크게 보기에서 ←·→ 키가 앞뒤 사진으로 넘긴다. |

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

### Stack

- 자식에 `margin-top`을 주어 간격을 만들지 않는다.
- 가로 배치에 쓰지 않는다.

### Grid

- 자식에 너비를 직접 주어 열을 흉내 내지 않는다.
- 폭이 아니라 컨테이너 크기에 맞춰야 하는 틀(AppShell 안 등)에 고정 열을 믿고 쓰지 않는다.

### Card

- 눌리는 카드 안에 단추나 링크를 또 넣지 않는다.
- 평소 카드에 그림자를 주지 않는다.
- `div`에 클릭만 달아 눌리는 카드를 만들지 않는다.
- 제목 없이 내용만 담은 카드를 만들지 않는다.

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

### Dialog

- 「확인」「예」 같은 단추 글자를 쓰지 않는다.
- 대화상자 위에 대화상자를 겹치지 않는다.
- 긴 폼이나 여러 단계 흐름을 담지 않는다.

### Text

- 연한 `--subtle`로 꼭 읽어야 할 문장을 쓰지 않는다.
- 새 글자 크기를 만들지 않는다.
- 화면마다 `toLocaleString`으로 날짜를 따로 짜지 않는다.

### SegmentedControl

- 칸마다 내용 패널을 달지 않는다.
- 아무것도 고르지 않은 상태를 만들지 않는다.
- 알약을 `width`로 움직이는 코드를 더하지 않는다.

### EmptyState

- 「데이터가 없습니다」처럼 이유도 다음 동작도 없는 문구로 끝내지 않는다.
- 빈 상태 제목과 같은 말을 쪽 제목·쪽 머리 설명·바로 위 절 제목에 되풀이하지 않는다(쪽 제목 「아직 올린 글이 없습니다」 + 빈 상태 「첫 글을 준비하고 있습니다」).
- 오류를 비었음과 같은 모양으로 그리지 않는다.
- 일러스트나 이모지로 마크를 대신하지 않는다.
- 제목을 낫표(「」)로 시작하거나 낫표 뒤에 조사를 붙여 끝내지 않는다.

## 전체 마크업

`components/TemplateGallery/preview.html` 그대로다. 미리보기용 `standalone.js` 한 줄만 Cherrie 두 줄로 바꾸고, 상대 주소를 공개 주소로 바꿨다. 그려진 모양: <https://yjun1806.github.io/armatura/components/TemplateGallery/preview.html>

```html
<!doctype html>
<html lang="ko" data-density="spacious"><head>
<meta charset="utf-8"><title>TemplateGallery — preview</title><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="https://yjun1806.github.io/armatura/dist/armatura.css">
<script src="https://yjun1806.github.io/armatura/dist/armatura.js"></script>
<style>
  body { margin: 0; background: var(--cherrie-bg); }
  /* 배치만: 사진 격자는 칸 최소 폭으로 열 수를 정한다(1440 다섯 열, 1200 네 열, 700·390 두 열). 칸이 쪽 끝선까지 채운다 */
  .pv-photos { --_min: 220px; margin: 0; padding: 0; list-style: none; }
  @media (max-width: 639.98px) { .pv-photos { --_min: 150px; } }
  /* 크게 보기: 사진 전체가 보이게 잘라 내지 않는다(AspectRatio 「해야 할 것」의 contain) */
  .pv-view img { object-fit: contain; }
  /* 크게 보기 높이: 화면이 낮으면 사진 칸이 줄어 머리(제목·닫기)와 바닥 단추가 함께 보인다.
     상자 최대 높이 안에서 몸 줄(1fr)만 줄고, 사진 칸은 4:3 높이에서 줄어든 줄 높이까지 내려간다 */
  #gl-viewer .cherrie-dialog { grid-template-rows: auto minmax(0, 1fr) auto; }
  #gl-viewer .cherrie-dialog__body { min-height: 0; }
  .pv-view { flex: 0 1 auto; min-height: var(--cherrie-space-96); }
</style></head>
<body class="cherrie-root">
<a class="cherrie-app-shell__skip" href="#gl-main">본문으로 건너뛰기</a>

<header class="cherrie-top-nav" data-cherrie="top-nav">
  <div class="cherrie-top-nav__inner">
    <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle" data-cherrie-open="gl-menu" aria-label="메뉴 열기" aria-haspopup="dialog"><i class="cherrie-icon" data-icon="list"></i></button>
    <a class="cherrie-top-nav__brand" href="#">서비스 이름</a>
    <nav class="cherrie-top-nav__links" aria-label="주요 메뉴">
      <a class="cherrie-top-nav__link" href="#" aria-current="page">사진</a>
      <a class="cherrie-top-nav__link" href="#">앨범</a>
      <a class="cherrie-top-nav__link" href="#">올리는 법</a>
    </nav>
    <div class="cherrie-top-nav__actions">
      <button type="button" class="cherrie-btn cherrie-btn--primary"><i class="cherrie-icon" data-icon="upload-simple"></i>사진 올리기</button>
    </div>
  </div>
</header>

<dialog class="cherrie-mobile-menu" id="gl-menu" data-cherrie="mobile-menu" aria-label="메뉴">
  <div class="cherrie-mobile-menu__panel">
    <div class="cherrie-mobile-menu__head"><p class="cherrie-mobile-menu__title">서비스 이름</p><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button></div>
    <nav class="cherrie-mobile-menu__body" aria-label="전체 메뉴">
      <ul class="cherrie-mobile-menu__list">
        <li><a class="cherrie-mobile-menu__link" href="#" aria-current="page">사진<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
        <li><a class="cherrie-mobile-menu__link" href="#">앨범<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
        <li><a class="cherrie-mobile-menu__link" href="#">올리는 법<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
      </ul>
    </nav>
  </div>
</dialog>

<main class="cherrie-page" id="gl-main" tabindex="-1">
  <header class="cherrie-page-header">
    <div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title">사진</h1></div>
    <p class="cherrie-page-header__desc" id="gl-desc">팀이 올린 사진을 분류별로 모았습니다. 사진을 누르면 크게 보고, 화살표 키로 앞뒤 사진을 넘깁니다.</p>
  </header>

  <div class="cherrie-stack cherrie-stack--block">
    <!-- 분류 거르기(SegmentedControl)는 사진 목록에서 건수를 센 뒤 스크립트가 이 자리에 놓는다 -->
    <div id="gl-filter" hidden></div>
    <p class="cherrie-sr-only" id="gl-count" aria-live="polite"></p>
    <ul class="cherrie-grid cherrie-grid--auto pv-photos" id="gl-grid" aria-label="사진 목록"></ul>
  </div>
</main>

<!-- 크게 보기: 대화상자(Dialog --lg). 480px 미만에서는 아래에서 올라오는 시트가 된다 -->
<dialog class="cherrie-overlay cherrie-overlay--sheet" id="gl-viewer" data-cherrie="dialog" data-sheet-form aria-labelledby="gl-v-title">
  <div class="cherrie-dialog cherrie-dialog--lg">
    <div class="cherrie-dialog__head">
      <h2 class="cherrie-dialog__title" id="gl-v-title">사진</h2>
      <button type="button" class="cherrie-dialog__close" aria-label="닫기" data-cherrie-close><i class="cherrie-icon" data-icon="x"></i></button>
    </div>
    <div class="cherrie-dialog__body cherrie-stack cherrie-stack--group">
      <div class="cherrie-aspect cherrie-aspect--4-3 pv-view" id="gl-v-photo"></div>
      <p class="cherrie-text cherrie-text--sm cherrie-text--subtle" id="gl-v-meta" aria-live="polite"></p>
    </div>
    <div class="cherrie-dialog__foot">
      <button type="button" class="cherrie-btn cherrie-btn--secondary" id="gl-prev"><i class="cherrie-icon" data-icon="arrow-left"></i>이전 사진</button>
      <button type="button" class="cherrie-btn cherrie-btn--secondary" id="gl-next" data-autofocus>다음 사진<i class="cherrie-icon" data-icon="arrow-right"></i></button>
    </div>
  </div>
</dialog>

<!-- 사진 목록은 샘플 사이트 공용 사진(examples/sample-site/shared/images.js)에서 읽는다. 제품은 자기 사진 목록으로 바꾼다.
     그 파일이 없는 곳에서 열면 사진이 0장이라 「아직 올린 사진이 없습니다」 빈 상태가 보인다 -->
<script src="https://yjun1806.github.io/armatura/examples/sample-site/shared/images.js"></script>
<script>
(() => {
  /* 분류: 공용 사진 묶음 이름 → 화면에 보일 이름. 건수는 목록에서 센다 */
  const GROUPS = [
    { key: "places", label: "가게와 공간" },
    { key: "workspace", label: "일하는 자리" },
    { key: "products", label: "그릇과 소품" },
    { key: "covers", label: "일상" }
  ];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  function photos() {
    const src = window.SampleImages;
    if (!src) return [];
    return GROUPS.flatMap(g => {
      const list = Array.isArray(src[g.key]) ? src[g.key] : Object.values(src[g.key] || {});
      return list.map((p, i) => ({ id: `${g.key}-${i + 1}`, group: g.key, groupLabel: g.label, src: p.src, alt: p.alt }));
    });
  }

  function start() {
    const all = photos();
    const $ = id => document.getElementById(id);
    const grid = $("gl-grid");
    let shown = all, current = -1;

    /* 분류 거르기: 「전체」 + 사진이 있는 분류만. 칸 이름 옆 숫자는 목록에서 센 건수다 */
    const groups = [{ key: "all", label: "전체", n: all.length }].concat(GROUPS.map(g => ({ key: g.key, label: g.label, n: all.filter(p => p.group === g.key).length })).filter(g => g.n));
    const filter = document.createElement("div");
    filter.className = "cherrie-segmented";
    filter.id = "gl-filter";
    filter.setAttribute("data-cherrie", "segmented");
    filter.setAttribute("role", "radiogroup");
    filter.setAttribute("aria-label", "사진 분류");
    filter.innerHTML = '<span class="cherrie-segmented__thumb" aria-hidden="true"></span>' + groups.map((g, i) =>
      `<label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="gl-group" value="${g.key}"${i ? "" : " checked"}><span>${esc(g.label)} ${g.n}</span></label>`).join("");
    if (all.length) $("gl-filter").replaceWith(filter);

    function render() {
      if (!all.length) {
        grid.outerHTML = '<section class="cherrie-empty"><div class="cherrie-empty__mark"><i class="cherrie-icon" data-icon="image" aria-hidden="true"></i></div><h2 class="cherrie-empty__title">아직 올린 사진이 없습니다</h2><p class="cherrie-empty__text">처음 올린 사진이 이 자리에 보입니다.</p><div class="cherrie-empty__actions"><button type="button" class="cherrie-btn cherrie-btn--primary"><i class="cherrie-icon" data-icon="upload-simple"></i>사진 올리기</button></div></section>';
        return;
      }
      grid.innerHTML = shown.map((p, i) =>
        `<li><a class="cherrie-card cherrie-card--product cherrie-card--interactive" id="${p.id}" href="#${p.id}" data-index="${i}"><span class="cherrie-aspect"><img src="${esc(p.src)}" alt="" loading="lazy"></span><span class="cherrie-card__title">${esc(p.alt)}</span><span class="cherrie-card__body">${esc(p.groupLabel)}</span></a></li>`).join("");
      $("gl-count").textContent = `사진 ${shown.length}장`;
    }

    function show(i) {
      current = (i + shown.length) % shown.length;
      const p = shown[current];
      $("gl-v-title").textContent = p.alt;
      $("gl-v-photo").innerHTML = `<img src="${esc(p.src)}" alt="${esc(p.alt)}">`;
      $("gl-v-meta").textContent = `${p.groupLabel} · ${current + 1} / ${shown.length}`;
      $("gl-prev").disabled = $("gl-next").disabled = shown.length < 2;
      /* 주소를 보는 사진에 맞춘다. 이 주소로 다시 들어오면 같은 사진이 크게 열린다 */
      history.replaceState(null, "", `#${p.id}`);
    }

    /* 주소의 사진 id 로 크게 보기를 연다. 지금 거르기에 없는 사진이면 「전체」 목록에서 찾는다 */
    function openFromHash() {
      const id = decodeURIComponent(location.hash.slice(1));
      if (!id || $("gl-viewer").open) return;
      let i = shown.findIndex(p => p.id === id);
      if (i < 0 && all.some(p => p.id === id)) {
        Cherrie.segmented.set(filter, "all");
        shown = all;
        render();
        i = shown.findIndex(p => p.id === id);
      }
      if (i < 0) return;
      show(i);
      Cherrie.dialog.open("gl-viewer");
    }

    grid.addEventListener("click", e => {
      const a = e.target.closest("a[data-index]");
      if (!a) return;
      e.preventDefault();
      show(Number(a.dataset.index));
      Cherrie.dialog.open("gl-viewer");
    });
    $("gl-prev").addEventListener("click", () => show(current - 1));
    $("gl-next").addEventListener("click", () => show(current + 1));
    $("gl-viewer").addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") { e.preventDefault(); show(current - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); show(current + 1); }
    });
    /* 닫으면 보던 사진의 칸으로 포커스를 돌려준다(목록이 다시 그려졌을 수 있어 번호로 찾는다) */
    $("gl-viewer").addEventListener("cherrie-dialog:close", () => {
      history.replaceState(null, "", location.pathname + location.search);
      const a = grid.querySelector(`a[data-index="${current}"]`);
      if (a) a.focus();
    });
    window.addEventListener("hashchange", openFromHash);
    filter.addEventListener("cherrie-segmented:change", e => {
      const key = e.detail.value;
      shown = key === "all" ? all : all.filter(p => p.group === key);
      render();
    });
    render();
    openFromHash();
  }
  if (window.Cherrie && document.readyState !== "loading") start(); else window.addEventListener("DOMContentLoaded", start);
})();
</script>
</body></html>
```

## 관련

- 쓰인 부품: [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [TopNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TopNav.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [MobileNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/MobileNav.md), [Dialog](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Dialog.md), [Text](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Text.md), [SegmentedControl](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SegmentedControl.md), [EmptyState](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/EmptyState.md)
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
