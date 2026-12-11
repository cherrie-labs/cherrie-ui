# Pricing

Cherrie 템플릿(화면 견본, 분류: 콘텐츠, 밀도: `spacious`). 요금제 세 칸, 요금제별 기능 비교표, 자주 묻는 질문을 띠 셋으로 쌓은 요금 쪽 견본이다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=TemplatePricing>
- 원천: <https://yjun1806.github.io/armatura/components/TemplatePricing/README.md>, <https://yjun1806.github.io/armatura/components/TemplatePricing/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 이 템플릿 스타일로 만들기

1. 아래 「전체 마크업」을 새 HTML 파일로 저장한다. Cherrie 두 줄(`armatura.css`·`armatura.js`)은 공개 주소로 넣어 두었다.
2. 제품이면 두 줄을 「불러올 파일」의 이 템플릿 묶음 주소 두 줄(판 고정)로 바꾼다. 부품을 더 쓰면 그 부품까지 합친 묶음으로 바꾼다.
3. 바깥 틀은 그대로 둔다. 이 견본의 배치 부품은 [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md)이다.
4. 「화면 순서」의 자리마다 글과 데이터를 제품 것으로 바꿔 끼운다. 본문 글, 표·목록 행, `<script>` 안 데이터 배열이 바꿀 자리다.
5. 클래스 이름, `data-*`·`aria-*` 속성 이름과 키워드 값(`data-cherrie="…"`, `aria-expanded` 등), `<style>`의 배치 규칙은 바꾸지 않는다. 사람이 읽는 속성 값(`aria-label`, 오류 문구 `data-error-*`)은 제품 글로 바꾼다. 새 자리가 필요하면 아래 부품의 짝 문서에서 마크업을 옮긴다.
6. 쓰인 부품: [TopNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TopNav.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [MobileNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/MobileNav.md), [SegmentedControl](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SegmentedControl.md), [Heading](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Heading.md), [Text](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Text.md), [Badge](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Badge.md). 부품마다 짝 문서의 「하지 말 것」을 지킨다.
7. 「바꿔 쓸 때 지킬 것」과 「하지 말 것」을 지킨다.
8. 「끝나면 확인할 것」을 돈다.

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add TemplatePricing
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 템플릿이 쓰는 CSS 파일 36개(토큰 포함)와 스크립트 23개 · 아이콘 8개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 37.0KB · JS 약 71.6KB다(전체 압축판은 CSS 42.4KB · JS 167.0KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/accordion.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/app-shell.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/badge.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/card.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/cluster.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/copy-button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/example.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/grid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/heading.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/page.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/section-summary.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/section.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/stack.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/top-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-right.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/list.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/example.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-runtime.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-accordion.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-stack.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chat-panel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-float.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-composer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-copy-button.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-mobile-nav.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-segmented.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-top-nav.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-start.min.js"></script>
```

이 묶음에 든 아이콘: `caret-down`, `caret-right`, `check`, `copy`, `list`, `trash`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `accordion.css`, `alert.css`, `app-shell.css`, `avatar.css`, `badge.css`, `button.css`, `card.css`, `chart.css`, `chat.css`, `cluster.css`, `code-block.css`, `copy-button.css`, `diagram.css`, `dialog.css`, `drawer.css`, `example.css`, `grid.css`, `heading.css`, `icon.css`, `mermaid.css`, `mobile-nav.css`, `page.css`, `prose.css`, `section-summary.css`, `section.css`, `segmented.css`, `skeleton.css`, `stack.css`, `table.css`, `tabs.css`, `text.css`, `tooltip.css`, `top-nav.css`, `zz-reduced-motion.css`. 전용 스크립트: `01-icons.js`, `02-format.js`, `chart.js`, `chat.js`, `code-block.js`, `diagram-render.js`, `example.js`, `h-accordion.js`, `h-chart.js`, `h-chat-panel.js`, `h-chat.js`, `h-composer.js`, `h-copy-button.js`, `h-dialog.js`, `h-float.js`, `h-mobile-nav.js`, `h-runtime.js`, `h-segmented.js`, `h-stack.js`, `h-start.js`, `h-top-nav.js`, `mermaid.js`. 아이콘: `caret-down`, `caret-right`, `check`, `copy`, `list`, `trash`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 푸는 문제

- 「어느 요금제가 나에게 맞고, 얼마이고, 무엇이 다른가」를 한 쪽에서 답한다. 세 칸으로 고르고, 비교표로 확인하고, 질문으로 남은 걱정을 푼다.
- 결제 주기(월간·연간)를 바꾸면 요금과 그 아래 설명이 함께 바뀐다.
- 세 칸이 한 줄일 때 카드의 다섯 줄(머리·설명·요금·단추·포함 목록)이 카드끼리 같은 높이에 선다. 설명이 한 줄인 카드도 요금이 옆 카드와 같은 선이다.

## 화면 순서 (위에서 아래로)

1. **상단 막대(`TopNav`):** 서비스 이름 · 쪽 링크 · 「로그인」 글자 단추 · 「무료로 시작」 주 단추.
2. **세 칸 띠:** 쪽 머리(제목 · 요금 원칙 한두 문장 · 결제 주기 `SegmentedControl`) + `Grid --3`의 요금제 카드. 카드는 이름과 「추천」 배지 · 한 문장 설명 · 큰 요금과 단위 · 내는 방식 한 줄 · 단추 · 포함 목록. 추천 요금제만 주 단추다.
3. **기능 비교 띠:** `Section` 제목과 `Table --fixed`. 묶음 머리 행(`cherrie-table__group`) 아래 기능 행. 포함은 체크 아이콘, 없음은 「—」이고 둘 다 낭독기 글자(「포함」「없음」)가 있다. 첫 열(`cherrie-table__sticky`)은 표를 옆으로 밀어도 제자리다.
4. **자주 묻는 질문 띠(`cherrie-band--subtle`):** 왼쪽 4칸 제목, 오른쪽 8칸 `Accordion`. 첫 질문만 열어 둔다. 띠 제목은 비교표 띠와 같은 절 제목(`cherrie-section__title`)이다.

제목 단계는 h1(요금제) → h2(눈에 안 보이는 「요금제 세 가지」, 요금제별 기능 비교, 자주 묻는 질문) → h3(카드의 요금제 이름)이다.

## 쓰는 컴포넌트

`TopNav` · `MobileNav`(전체 화면 메뉴) · `Page`(띠 쪽 틀 · 띠 · 쪽 머리) · `SegmentedControl` · `Grid` · `Card` · `Badge` · `Heading` · `Text` · `Button`(`--lg`, `--block`, `--text`) · `Stack` · `Cluster` · `Section` · `Table` · `Icon` · `Accordion`.

## 행동

- 결제 주기를 바꾸면 요금 숫자(`data-month`·`data-year`)와 설명 줄(`data-note-month`·`data-note-year`)을 바꿔 끼운다. 연간 요금은 월간 요금의 10/12다(두 달 치를 뺀다).
- 결제 주기를 바꾸면 낭독기에 바뀐 요금을 알린다(`aria-live`). 예: 「연간 결제: 팀 8,000원(사람당 · 월). 1년 치 96,000원을 한 번에 냅니다.」
- 표를 담은 칸이 표 최소 폭(640px)보다 좁으면 「표를 옆으로 밀어 봅니다」 안내가 보인다. 쪽 좌우 여백이 16px씩인 좁은 화면에서는 화면 폭 약 672px 미만이다. 칸이 넓어지면 안내가 숨는다.
- 768px 미만에서 세 칸은 한 열로 쌓이고, 카드끼리 줄 맞춤은 풀린다.

## 바꿔 쓸 때 지킬 것

- 요금·기능은 제품 데이터로 바꾼다. 이 견본의 서비스·요금·기능은 지어낸 예시다.
- 요금 옆 단위(「사람당 · 월」)와 내는 방식 줄은 요금이 무엇을 뜻하는지 한 번에 읽히게 쓴다. 할인율 대신 실제 금액(「1년 치 96,000원」)을 적는다.
- 비교표의 기능 이름 열이 남는 폭을 갖고, 요금제 열은 같은 폭이다(`col` 폭은 배치 CSS).
- 쪽에 `data-density="spacious"`를 적는다. 요금 쪽은 랜딩과 같은 넉넉한 밀도다.

## 해야 할 것

README에 「해야 할 것」 절이 없다. 공통 규칙은 [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md)와 규칙 요약 <https://yjun1806.github.io/armatura/dist/AGENTS.armatura.md>를 따른다.

## 하지 말 것

- 지어낸 후기·고객 수·인증 표시를 넣지 않는다.
- 추천 요금제를 둘 이상 두지 않는다. 주 단추는 세 칸에 하나다.
- 체크·「—」만 두고 낭독기 글자를 빼지 않는다. 표를 귀로 읽는 사람은 무엇이 포함인지 알 수 없다.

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

### Grid

- 자식에 너비를 직접 주어 열을 흉내 내지 않는다.
- 폭이 아니라 컨테이너 크기에 맞춰야 하는 틀(AppShell 안 등)에 고정 열을 믿고 쓰지 않는다.

### Card

- 눌리는 카드 안에 단추나 링크를 또 넣지 않는다.
- 평소 카드에 그림자를 주지 않는다.
- `div`에 클릭만 달아 눌리는 카드를 만들지 않는다.
- 제목 없이 내용만 담은 카드를 만들지 않는다.

### Stack

- 자식에 `margin-top`을 주어 간격을 만들지 않는다.
- 가로 배치에 쓰지 않는다.

### Cluster

- 줄 사이 간격과 칸 사이 간격을 따로 주려고 margin을 쓰지 않는다.
- 열이 맞아야 하는 표 모양에 쓰지 않는다.

### Section

- 제목 옆에 상태 색 배지를 건수 대신 쓰지 않는다.
- 누르지 않는 묶음을 카드로 감싸지 않는다.
- 보조 문장을 두 줄 넘게 쓰지 않는다.

### Table

- 상태를 점이나 색 하나로만 말하지 않는다.
- 화면 배치를 잡으려고 표를 쓰지 않는다.
- 행 전체를 누르게 하면서 안에 단추를 겹쳐 두지 않는다.
- 행 높이 변형이나 `--_max`를 인라인 값으로 새로 만들지 않는다.

### Accordion

- 꼭 읽어야 하는 안내나 오류를 접어 두지 않는다.
- 기본 스타일은 내용을 접어 숨기지 않는 것이 원칙이다(`docs/foundations/layout.md` 「배치」).
- 절 안에 아코디언을 또 넣지 않는다.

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

### SegmentedControl

- 칸마다 내용 패널을 달지 않는다.
- 아무것도 고르지 않은 상태를 만들지 않는다.
- 알약을 `width`로 움직이는 코드를 더하지 않는다.

### Heading

- `cherrie-heading` 안에 배지·단추를 넣지 않는다.
- 모양이 마음에 든다는 이유로 태그 단계를 바꾸지 않는다.
- `display`·`display-lg`를 절 제목에 쓰지 않는다.

### Text

- 연한 `--subtle`로 꼭 읽어야 할 문장을 쓰지 않는다.
- 새 글자 크기를 만들지 않는다.
- 화면마다 `toLocaleString`으로 날짜를 따로 짜지 않는다.

### Badge

- 분류를 상태 색으로 칠하지 않는다.
- 배지를 눌러 동작하게 만들지 않는다.
- 색만 다르고 글자가 같은 배지를 나란히 두지 않는다.

## 전체 마크업

`components/TemplatePricing/preview.html` 그대로다. 미리보기용 `standalone.js` 한 줄만 Cherrie 두 줄로 바꾸고, 상대 주소를 공개 주소로 바꿨다. 그려진 모양: <https://yjun1806.github.io/armatura/components/TemplatePricing/preview.html>

```html
<!doctype html>
<html lang="ko" data-density="spacious"><head>
<meta charset="utf-8"><title>TemplatePricing — preview</title><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="https://yjun1806.github.io/armatura/dist/armatura.css">
<script src="https://yjun1806.github.io/armatura/dist/armatura.js"></script>
<style>
  body { margin: 0; background: var(--cherrie-bg); }
  /* 배치만: 요금제 카드의 포함 목록은 글머리 표 없는 세로 묶음, 비교표는 좁으면 옆으로 민다(첫 열은 제자리) */
  .pv-points { margin: 0; padding: 0; list-style: none; }
  .pv-points .cherrie-icon { flex: none; }
  .pv-compare { min-width: 640px; }
  .pv-compare__label { width: 34%; }
  /* 요금제 세 열은 값을 칸 가운데에 둔다. 위 카드 격자(세 칸)와 열 수가 달라 왼쪽 시작선을 맞출 수 없으므로, 「무료」 열이 「팀」 카드 아래에서 시작하는 것처럼 읽히지 않게 한다 */
  .pv-compare :is(thead th, td):not(:first-child) { text-align: center; }
  /* 묶음 이름은 표를 옆으로 밀어도 첫 열 자리에 남는다 */
  .pv-sticky-name { position: sticky; left: var(--cherrie-space-16); width: fit-content; }
  /* 세 칸이 한 줄일 때(768px 이상) 카드 다섯 줄(머리·설명·요금·단추·목록)을 카드끼리 맞춘다. 설명이 한 줄인 카드도 요금이 같은 높이에 선다 */
  @media (min-width: 768px) {
    #pr-plans > .cherrie-card { display: grid; grid-row: span 5; grid-template-rows: subgrid; row-gap: var(--cherrie-gap-group); align-content: start; }
  }
</style></head>
<body class="cherrie-root">
<a class="cherrie-app-shell__skip" href="#pr-main">본문으로 건너뛰기</a>

<header class="cherrie-top-nav" data-cherrie="top-nav">
  <div class="cherrie-top-nav__inner">
    <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle" data-cherrie-open="pr-menu" aria-label="메뉴 열기" aria-haspopup="dialog"><i class="cherrie-icon" data-icon="list"></i></button>
    <a class="cherrie-top-nav__brand" href="#">서비스 이름</a>
    <nav class="cherrie-top-nav__links" aria-label="주요 메뉴">
      <a class="cherrie-top-nav__link" href="#">기능</a>
      <a class="cherrie-top-nav__link" href="#" aria-current="page">요금</a>
      <a class="cherrie-top-nav__link" href="#">도움말</a>
    </nav>
    <div class="cherrie-top-nav__actions">
      <a class="cherrie-btn cherrie-btn--text" href="#">로그인</a>
      <a class="cherrie-btn cherrie-btn--primary" href="#">무료로 시작</a>
    </div>
  </div>
</header>

<dialog class="cherrie-mobile-menu" id="pr-menu" data-cherrie="mobile-menu" aria-label="메뉴">
  <div class="cherrie-mobile-menu__panel">
    <div class="cherrie-mobile-menu__head"><p class="cherrie-mobile-menu__title">서비스 이름</p><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button></div>
    <nav class="cherrie-mobile-menu__body" aria-label="전체 메뉴">
      <ul class="cherrie-mobile-menu__list">
        <li><a class="cherrie-mobile-menu__link" href="#">기능<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
        <li><a class="cherrie-mobile-menu__link" href="#" aria-current="page">요금<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
        <li><a class="cherrie-mobile-menu__link" href="#">도움말<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
        <li><a class="cherrie-mobile-menu__link" href="#">로그인<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
      </ul>
    </nav>
    <div class="cherrie-mobile-menu__foot"><a class="cherrie-btn cherrie-btn--primary cherrie-btn--lg" href="#">무료로 시작</a></div>
  </div>
</dialog>

<main class="cherrie-page" data-frame="bands" id="pr-main" tabindex="-1">
  <!-- 1. 세 칸: 결제 주기를 바꾸면 요금과 아래 설명이 바뀐다 -->
  <section class="cherrie-band" aria-labelledby="pr-title">
    <header class="cherrie-page-header">
      <div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title" id="pr-title">요금제</h1></div>
      <p class="cherrie-page-header__desc">무료로 시작해 팀이 늘면 바꿉니다. 연간으로 내면 두 달 치 요금을 뺍니다. 표시한 요금은 부가세를 포함합니다.</p>
      <div class="cherrie-page-header__actions">
        <div class="cherrie-segmented" data-cherrie="segmented" role="radiogroup" aria-label="결제 주기" id="pr-billing">
          <span class="cherrie-segmented__thumb" data-cherrie-part="thumb" aria-hidden="true"></span>
          <label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="pr-billing" value="month" checked><span>월간 결제</span></label>
          <label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="pr-billing" value="year"><span>연간 결제</span></label>
        </div>
      </div>
    </header>
    <!-- 카드 제목(h3) 위 단계: 세 칸은 눈으로는 쪽 머리 아래 바로 오지만, 제목 단계는 h1 → h2 → h3 로 잇는다 -->
    <h2 class="cherrie-sr-only" id="pr-plans-title">요금제 세 가지</h2>
    <p class="cherrie-sr-only" id="pr-billing-live" aria-live="polite"></p>
    <div class="cherrie-grid cherrie-grid--3" id="pr-plans">
      <article class="cherrie-card" aria-labelledby="pr-free">
        <div class="cherrie-card__head"><h3 class="cherrie-card__title" id="pr-free">무료</h3></div>
        <div class="cherrie-card__body">세 사람까지 문서 공간 하나를 써 보는 요금제입니다.</div>
        <div class="cherrie-stack cherrie-stack--tight">
          <p class="cherrie-cluster cherrie-cluster--baseline cherrie-cluster--tight"><span class="cherrie-heading cherrie-heading--1">0원</span></p>
          <p class="cherrie-text cherrie-text--sm cherrie-text--subtle">카드를 등록하지 않습니다.</p>
        </div>
        <a class="cherrie-btn cherrie-btn--secondary cherrie-btn--lg cherrie-btn--block" href="#" aria-describedby="pr-free">무료로 시작</a>
        <ul class="cherrie-stack cherrie-stack--item pv-points" aria-label="무료 요금제에 드는 것"><li class="cherrie-cluster cherrie-cluster--tight cherrie-cluster--nowrap cherrie-cluster--top"><i class="cherrie-icon" data-icon="check" aria-hidden="true"></i><span class="cherrie-text">멤버 3명까지</span></li><li class="cherrie-cluster cherrie-cluster--tight cherrie-cluster--nowrap cherrie-cluster--top"><i class="cherrie-icon" data-icon="check" aria-hidden="true"></i><span class="cherrie-text">저장 공간 1GB</span></li><li class="cherrie-cluster cherrie-cluster--tight cherrie-cluster--nowrap cherrie-cluster--top"><i class="cherrie-icon" data-icon="check" aria-hidden="true"></i><span class="cherrie-text">변경 기록 7일 보관</span></li></ul>
      </article>
      <article class="cherrie-card" aria-labelledby="pr-team">
        <div class="cherrie-card__head"><h3 class="cherrie-card__title" id="pr-team">팀</h3><span class="cherrie-badge cherrie-badge--accent">추천</span></div>
        <div class="cherrie-card__body">팀 전체가 문서를 쓰고 공간마다 권한을 나누는 요금제입니다.</div>
        <div class="cherrie-stack cherrie-stack--tight">
          <p class="cherrie-cluster cherrie-cluster--baseline cherrie-cluster--tight"><span class="cherrie-heading cherrie-heading--1 cherrie-text--tabular" data-month="9,600원" data-year="8,000원">9,600원</span><span class="cherrie-text cherrie-text--muted">사람당 · 월</span></p>
          <p class="cherrie-text cherrie-text--sm cherrie-text--subtle" data-note-month="매달 쓴 사람 수만큼 냅니다." data-note-year="1년 치 96,000원을 한 번에 냅니다.">매달 쓴 사람 수만큼 냅니다.</p>
        </div>
        <a class="cherrie-btn cherrie-btn--primary cherrie-btn--lg cherrie-btn--block" href="#" aria-describedby="pr-team">팀 요금제로 시작</a>
        <ul class="cherrie-stack cherrie-stack--item pv-points" aria-label="팀 요금제에 드는 것"><li class="cherrie-cluster cherrie-cluster--tight cherrie-cluster--nowrap cherrie-cluster--top"><i class="cherrie-icon" data-icon="check" aria-hidden="true"></i><span class="cherrie-text">멤버 수 제한 없음</span></li><li class="cherrie-cluster cherrie-cluster--tight cherrie-cluster--nowrap cherrie-cluster--top"><i class="cherrie-icon" data-icon="check" aria-hidden="true"></i><span class="cherrie-text">사람당 저장 공간 10GB</span></li><li class="cherrie-cluster cherrie-cluster--tight cherrie-cluster--nowrap cherrie-cluster--top"><i class="cherrie-icon" data-icon="check" aria-hidden="true"></i><span class="cherrie-text">변경 기록 1년 보관</span></li><li class="cherrie-cluster cherrie-cluster--tight cherrie-cluster--nowrap cherrie-cluster--top"><i class="cherrie-icon" data-icon="check" aria-hidden="true"></i><span class="cherrie-text">공간별 권한 관리</span></li></ul>
      </article>
      <article class="cherrie-card" aria-labelledby="pr-biz">
        <div class="cherrie-card__head"><h3 class="cherrie-card__title" id="pr-biz">기업</h3></div>
        <div class="cherrie-card__body">통합 로그인과 감사 기록이 필요한 회사를 위한 요금제입니다.</div>
        <div class="cherrie-stack cherrie-stack--tight">
          <p class="cherrie-cluster cherrie-cluster--baseline cherrie-cluster--tight"><span class="cherrie-heading cherrie-heading--1">따로 정함</span></p>
          <p class="cherrie-text cherrie-text--sm cherrie-text--subtle" data-note-month="쓰는 사람 수와 계약 기간으로 정합니다." data-note-year="쓰는 사람 수와 계약 기간으로 정합니다.">쓰는 사람 수와 계약 기간으로 정합니다.</p>
        </div>
        <a class="cherrie-btn cherrie-btn--secondary cherrie-btn--lg cherrie-btn--block" href="#" aria-describedby="pr-biz">도입 문의</a>
        <ul class="cherrie-stack cherrie-stack--item pv-points" aria-label="기업 요금제에 드는 것"><li class="cherrie-cluster cherrie-cluster--tight cherrie-cluster--nowrap cherrie-cluster--top"><i class="cherrie-icon" data-icon="check" aria-hidden="true"></i><span class="cherrie-text">팀 요금제의 모든 기능</span></li><li class="cherrie-cluster cherrie-cluster--tight cherrie-cluster--nowrap cherrie-cluster--top"><i class="cherrie-icon" data-icon="check" aria-hidden="true"></i><span class="cherrie-text">사람당 저장 공간 100GB</span></li><li class="cherrie-cluster cherrie-cluster--tight cherrie-cluster--nowrap cherrie-cluster--top"><i class="cherrie-icon" data-icon="check" aria-hidden="true"></i><span class="cherrie-text">통합 로그인(SSO)</span></li><li class="cherrie-cluster cherrie-cluster--tight cherrie-cluster--nowrap cherrie-cluster--top"><i class="cherrie-icon" data-icon="check" aria-hidden="true"></i><span class="cherrie-text">감사 기록 내려받기</span></li></ul>
      </article>
    </div>
  </section>

  <!-- 2. 기능 표: 요금제 열은 같은 폭, 기능 이름 열이 남는 폭을 갖는다 -->
  <section class="cherrie-band" aria-labelledby="pr-compare-title">
    <section class="cherrie-section" aria-labelledby="pr-compare-title">
      <div class="cherrie-section__header"><div class="cherrie-section__heading">
        <div class="cherrie-section__titleline"><h2 class="cherrie-section__title" id="pr-compare-title">요금제별 기능 비교</h2></div>
        <p class="cherrie-section__desc" id="pr-compare-hint" hidden>표를 옆으로 밀어 봅니다. 첫 열은 제자리에 남습니다.</p>
      </div></div>
      <div class="cherrie-table-wrap" id="pr-compare" data-density="regular" tabindex="0" role="region" aria-labelledby="pr-compare-title">
        <table class="cherrie-table cherrie-table--fixed pv-compare">
          <caption class="cherrie-sr-only">요금제별 기능 비교</caption>
          <colgroup><col class="pv-compare__label"><col><col><col></colgroup>
          <thead><tr><th scope="col" class="cherrie-table__sticky">기능</th><th scope="col">무료</th><th scope="col">팀</th><th scope="col">기업</th></tr></thead>
          <tbody><tr class="cherrie-table__group"><td colspan="4"><span class="cherrie-table__group-name pv-sticky-name">사람과 공간</span></td></tr><tr><th scope="row" class="cherrie-table__sticky">멤버 수</th><td>3명까지</td><td>제한 없음</td><td>제한 없음</td></tr><tr><th scope="row" class="cherrie-table__sticky">문서 공간</th><td>1개</td><td>제한 없음</td><td>제한 없음</td></tr><tr><th scope="row" class="cherrie-table__sticky">저장 공간</th><td>1GB</td><td>사람당 10GB</td><td>사람당 100GB</td></tr></tbody>
          <tbody><tr class="cherrie-table__group"><td colspan="4"><span class="cherrie-table__group-name pv-sticky-name">기록</span></td></tr><tr><th scope="row" class="cherrie-table__sticky">변경 기록 보관</th><td>7일</td><td>1년</td><td>제한 없음</td></tr><tr><th scope="row" class="cherrie-table__sticky">문서 내려받기(PDF·마크다운)</th><td><i class="cherrie-icon cherrie-icon--sm" data-icon="check"></i><span class="cherrie-sr-only">포함</span></td><td><i class="cherrie-icon cherrie-icon--sm" data-icon="check"></i><span class="cherrie-sr-only">포함</span></td><td><i class="cherrie-icon cherrie-icon--sm" data-icon="check"></i><span class="cherrie-sr-only">포함</span></td></tr><tr><th scope="row" class="cherrie-table__sticky">감사 기록</th><td><span aria-hidden="true">—</span><span class="cherrie-sr-only">없음</span></td><td><span aria-hidden="true">—</span><span class="cherrie-sr-only">없음</span></td><td><i class="cherrie-icon cherrie-icon--sm" data-icon="check"></i><span class="cherrie-sr-only">포함</span></td></tr></tbody>
          <tbody><tr class="cherrie-table__group"><td colspan="4"><span class="cherrie-table__group-name pv-sticky-name">관리와 보안</span></td></tr><tr><th scope="row" class="cherrie-table__sticky">공간별 권한</th><td><span aria-hidden="true">—</span><span class="cherrie-sr-only">없음</span></td><td><i class="cherrie-icon cherrie-icon--sm" data-icon="check"></i><span class="cherrie-sr-only">포함</span></td><td><i class="cherrie-icon cherrie-icon--sm" data-icon="check"></i><span class="cherrie-sr-only">포함</span></td></tr><tr><th scope="row" class="cherrie-table__sticky">외부 공유 링크</th><td><i class="cherrie-icon cherrie-icon--sm" data-icon="check"></i><span class="cherrie-sr-only">포함</span></td><td><i class="cherrie-icon cherrie-icon--sm" data-icon="check"></i><span class="cherrie-sr-only">포함</span></td><td><i class="cherrie-icon cherrie-icon--sm" data-icon="check"></i><span class="cherrie-sr-only">포함</span></td></tr><tr><th scope="row" class="cherrie-table__sticky">통합 로그인(SSO)</th><td><span aria-hidden="true">—</span><span class="cherrie-sr-only">없음</span></td><td><span aria-hidden="true">—</span><span class="cherrie-sr-only">없음</span></td><td><i class="cherrie-icon cherrie-icon--sm" data-icon="check"></i><span class="cherrie-sr-only">포함</span></td></tr></tbody>
          <tbody><tr class="cherrie-table__group"><td colspan="4"><span class="cherrie-table__group-name pv-sticky-name">지원</span></td></tr><tr><th scope="row" class="cherrie-table__sticky">도움말 문서</th><td><i class="cherrie-icon cherrie-icon--sm" data-icon="check"></i><span class="cherrie-sr-only">포함</span></td><td><i class="cherrie-icon cherrie-icon--sm" data-icon="check"></i><span class="cherrie-sr-only">포함</span></td><td><i class="cherrie-icon cherrie-icon--sm" data-icon="check"></i><span class="cherrie-sr-only">포함</span></td></tr><tr><th scope="row" class="cherrie-table__sticky">메일 문의</th><td><span aria-hidden="true">—</span><span class="cherrie-sr-only">없음</span></td><td>영업일 하루 안 답</td><td>영업일 하루 안 답</td></tr><tr><th scope="row" class="cherrie-table__sticky">전담 담당자</th><td><span aria-hidden="true">—</span><span class="cherrie-sr-only">없음</span></td><td><span aria-hidden="true">—</span><span class="cherrie-sr-only">없음</span></td><td><i class="cherrie-icon cherrie-icon--sm" data-icon="check"></i><span class="cherrie-sr-only">포함</span></td></tr></tbody>
        </table>
      </div>
    </section>
  </section>

  <!-- 3. 자주 묻는 질문: 왼쪽 4칸 제목, 오른쪽 8칸 아코디언 -->
  <section class="cherrie-band cherrie-band--subtle" aria-labelledby="pr-faq-title">
    <div class="cherrie-grid cherrie-grid--12 cherrie-grid--gap-section cherrie-grid--top">
      <!-- 띠 제목은 비교표 띠와 같은 절 제목(Section)이다. 쪽 제목(h1)만 쪽 머리 크기다 -->
      <header class="cherrie-grid__span-4 cherrie-section__heading">
        <div class="cherrie-section__titleline"><h2 class="cherrie-section__title" id="pr-faq-title">자주 묻는 질문</h2></div>
        <p class="cherrie-section__desc">여기 없는 질문은 도움말의 문의하기로 남겨 주세요.</p>
      </header>
      <div class="cherrie-grid__span-8">
        <div class="cherrie-accordion" data-cherrie="accordion">
          <details class="cherrie-accordion__item" open>
            <summary class="cherrie-accordion__trigger"><span class="cherrie-accordion__title">요금제를 중간에 바꿀 수 있나요?</span><i class="cherrie-icon cherrie-accordion__icon" data-icon="caret-down"></i></summary>
            <div class="cherrie-accordion__inner"><div class="cherrie-accordion__content">언제든 바꿉니다. 올리면 남은 날짜만큼의 차액을 그날 결제하고, 내리면 다음 결제일부터 낮은 요금을 냅니다.</div></div>
          </details>
          <details class="cherrie-accordion__item">
            <summary class="cherrie-accordion__trigger"><span class="cherrie-accordion__title">사람 수는 어떻게 세나요?</span><i class="cherrie-icon cherrie-accordion__icon" data-icon="caret-down"></i></summary>
            <div class="cherrie-accordion__inner"><div class="cherrie-accordion__content">결제일 전 한 달 동안 한 번이라도 로그인한 멤버를 셉니다. 초대만 받고 들어오지 않은 사람은 세지 않습니다.</div></div>
          </details>
          <details class="cherrie-accordion__item">
            <summary class="cherrie-accordion__trigger"><span class="cherrie-accordion__title">연간 결제를 중간에 그만두면 어떻게 되나요?</span><i class="cherrie-icon cherrie-accordion__icon" data-icon="caret-down"></i></summary>
            <div class="cherrie-accordion__inner"><div class="cherrie-accordion__content">남은 달의 요금을 돌려 드리지 않고, 계약한 기간이 끝날 때까지 그대로 씁니다. 다음 해부터 월간 결제로 바뀝니다.</div></div>
          </details>
          <details class="cherrie-accordion__item">
            <summary class="cherrie-accordion__trigger"><span class="cherrie-accordion__title">무료 요금제에서 멤버가 3명을 넘으면 어떻게 되나요?</span><i class="cherrie-icon cherrie-accordion__icon" data-icon="caret-down"></i></summary>
            <div class="cherrie-accordion__inner"><div class="cherrie-accordion__content">네 번째 사람은 초대를 받아도 들어오지 못합니다. 팀 요금제로 바꾸면 그 자리에서 들어옵니다.</div></div>
          </details>
          <details class="cherrie-accordion__item">
            <summary class="cherrie-accordion__trigger"><span class="cherrie-accordion__title">해지하면 문서는 어떻게 되나요?</span><i class="cherrie-icon cherrie-accordion__icon" data-icon="caret-down"></i></summary>
            <div class="cherrie-accordion__inner"><div class="cherrie-accordion__content">해지한 날부터 30일 동안 모든 문서를 마크다운 파일로 내려받을 수 있습니다. 30일이 지나면 지웁니다.</div></div>
          </details>
        </div>
      </div>
    </div>
  </section>
</main>

<script>
(() => {
  function start() {
    const billing = document.getElementById("pr-billing");
    /* 결제 주기: 요금 숫자와 그 아래 설명을 data-month·data-year 값으로 바꾼다.
       눈으로는 숫자만 바뀌므로, 낭독기에는 바뀐 요금을 「연간 결제: 팀 8,000원(사람당 · 월). 1년 치 …」로 알린다 */
    const live = document.getElementById("pr-billing-live");
    billing.addEventListener("cherrie-segmented:change", e => {
      const key = e.detail.value === "year" ? "year" : "month";
      document.querySelectorAll("#pr-plans [data-month]").forEach(el => { el.textContent = el.dataset[key]; });
      document.querySelectorAll("#pr-plans [data-note-month]").forEach(el => { el.textContent = el.dataset[key === "year" ? "noteYear" : "noteMonth"]; });
      const label = billing.querySelector(".cherrie-segmented__input:checked + span").textContent;
      const changed = [...document.querySelectorAll("#pr-plans [data-month]")].map(price => {
        const card = price.closest(".cherrie-card");
        const unit = price.nextElementSibling ? `(${price.nextElementSibling.textContent})` : "";
        const note = card.querySelector("[data-note-month]");
        return `${card.querySelector(".cherrie-card__title").textContent} ${price.textContent}${unit}.${note ? " " + note.textContent : ""}`;
      });
      live.textContent = `${label}: ${changed.join(" ")}`;
    });
    /* 표 밀기 안내는 표가 칸보다 넓을 때만 보인다 */
    const wrap = document.getElementById("pr-compare"), hint = document.getElementById("pr-compare-hint");
    const check = () => { hint.hidden = wrap.scrollWidth <= wrap.clientWidth + 1; };
    check();
    new ResizeObserver(check).observe(wrap);
  }
  if (window.Cherrie && document.readyState !== "loading") start(); else window.addEventListener("DOMContentLoaded", start);
})();
</script>
</body></html>
```

## 관련

- 쓰인 부품: [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [TopNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TopNav.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [MobileNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/MobileNav.md), [SegmentedControl](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SegmentedControl.md), [Heading](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Heading.md), [Text](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Text.md), [Badge](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Badge.md)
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
