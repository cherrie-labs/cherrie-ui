# Profile

Cherrie 템플릿(화면 견본, 분류: 콘텐츠, 밀도: `regular`). 사람 한 명의 이름·역할·상태를 쪽 머리에 두고, 아래에 활동·맡은 일·소개 탭과 옆 칸의 팀·연락 카드를 두는 소개 쪽 견본이다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/component.html?name=TemplateProfile>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/components/TemplateProfile/README.md>, <https://cherrie-labs.github.io/cherrie-ui/components/TemplateProfile/preview.html>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 이 템플릿 스타일로 만들기

1. 아래 「전체 마크업」을 새 HTML 파일로 저장한다. Cherrie 두 줄(`cherrie.css`·`cherrie.js`)은 공개 주소로 넣어 두었다.
2. 제품이면 두 줄을 「불러올 파일」의 이 템플릿 묶음 주소 두 줄(판 고정)로 바꾼다. 부품을 더 쓰면 그 부품까지 합친 묶음으로 바꾼다.
3. 바깥 틀은 그대로 둔다. 이 견본의 배치 부품은 [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md), [Grid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Grid.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md), [Stack](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stack.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md), [Cluster](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Cluster.md)이다.
4. 「화면 순서」의 자리마다 글과 데이터를 제품 것으로 바꿔 끼운다. 본문 글, 표·목록 행, `<script>` 안 데이터 배열이 바꿀 자리다.
5. 클래스 이름, `data-*`·`aria-*` 속성 이름과 키워드 값(`data-cherrie="…"`, `aria-expanded` 등), `<style>`의 배치 규칙은 바꾸지 않는다. 사람이 읽는 속성 값(`aria-label`, 오류 문구 `data-error-*`)은 제품 글로 바꾼다. 새 자리가 필요하면 아래 부품의 짝 문서에서 마크업을 옮긴다.
6. 쓰인 부품: [TopNav](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/TopNav.md), [Button](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Button.md), [Icon](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Icon.md), [Avatar](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Avatar.md), [MobileNav](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/MobileNav.md), [Badge](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Badge.md), [Text](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Text.md), [Timeline](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Timeline.md), [List](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/List.md), [MetadataList](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/MetadataList.md), [Toast](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Toast.md). 부품마다 짝 문서의 「하지 말 것」을 지킨다.
7. 「바꿔 쓸 때 지킬 것」과 「하지 말 것」을 지킨다.
8. 「끝나면 확인할 것」을 돈다.

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx @cherrie-labs/ui add TemplateProfile
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx @cherrie-labs/ui docs <부품>`으로도 읽는다.

React 앱은 `npm i @cherrie-labs/ui` 뒤 진입 파일에서 `import "@cherrie-labs/ui/css";`로 CSS를 한 번 불러오고 `@cherrie-labs/ui/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 템플릿이 쓰는 CSS 파일 24개(토큰 포함)와 스크립트 10개 · 아이콘 6개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 23.1KB · JS 약 33.5KB다(전체 압축판은 CSS 42.4KB · JS 168.7KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/cherrie-labs/cherrie-ui/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/tokens.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/00-base.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/app-shell.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/avatar.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/badge.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/button.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/card.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/cluster.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/dialog.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/drawer.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/grid.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/icon.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/link.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/list.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/metadata-list.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/page.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/stack.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/tabs.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/text.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/timeline.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/toast.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/top-nav.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/00-core.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/caret-right.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/chat-circle.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/copy.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/list.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/map-pin.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/x.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-runtime.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-stack.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-dialog.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-mobile-nav.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-tabs.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-toast.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-top-nav.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-start.min.js"></script>
```

이 묶음에 든 아이콘: `caret-right`, `chat-circle`, `copy`, `list`, `map-pin`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx @cherrie-labs/ui add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Cherrie: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

부품을 여럿 쓰면 부품마다 줄을 따로 넣지 않고 한 묶음으로 합친다. 각 부품 짝 문서의 묶음 주소에서 쉼표로 가른 `gh/…` 항목을 모아 같은 항목은 한 번만 두고, CSS 는 `tokens.min.css`를 맨 앞에 두고 나머지 `css/…`를 파일 이름 차례로, JS 는 `js/00-core.min.js`, `icons/…`(이름 차례), `js/01-icons.min.js`, 나머지 `js/…`(파일 이름 차례) 순으로 잇는다. 한 주소가 8,000자를 넘으면 차례를 지킨 채 두 주소로 나눠 `<link>`·`<script>`를 한 줄씩 더 둔다. CSS 와 JS 를 한 주소에 섞지 않는다(jsDelivr 가 400 을 돌려준다).

전체 파일은 시험하거나 여러 부품을 넓게 쓸 때 부른다. 공개 주소는 저장소 `main`을 내보내므로 PR이 병합될 때마다 바뀐다. 제품에는 판을 고정한 주소를 부르거나 그 판의 파일을 내려받는다.

판은 `v0.2.<N>` 꼴이고, PR이 병합될 때마다 N이 하나씩 오른다. 판 목록과 판마다 바뀐 내용은 <https://github.com/cherrie-labs/cherrie-ui/releases>에 있다. 판 고정 주소의 `<N>`에 고른 판 번호를 넣는다. 내려받으려면 `curl -fsSLO https://github.com/cherrie-labs/cherrie-ui/releases/download/v0.2.<N>/cherrie.min.css`(스크립트는 `cherrie.min.js`, 주석이 있는 원본은 `.min`을 뺀 이름)로 그 판의 릴리스 파일을 받는다. 릴리스 파일은 첫 줄에 판 머리(`/* Cherrie @v0.2.<N> …`)가 찍혀 있다.

| 무엇 | 공개 주소(시험용) | 판 고정 주소(제품용) | 원본 저장소 안 경로 |
| --- | --- | --- | --- |
| CSS(토큰 포함) | https://cherrie-labs.github.io/cherrie-ui/dist/cherrie.css | https://cdn.jsdelivr.net/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/cherrie.css | `dist/cherrie.css` |
| 스크립트 | https://cherrie-labs.github.io/cherrie-ui/dist/cherrie.js | https://cdn.jsdelivr.net/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/cherrie.js | `dist/cherrie.js` |
| CSS 압축판(토큰 포함, 주석·빈칸 없음) | https://cherrie-labs.github.io/cherrie-ui/dist/cherrie.min.css | https://cdn.jsdelivr.net/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/cherrie.min.css | `dist/cherrie.min.css` |
| 스크립트 압축판 | https://cherrie-labs.github.io/cherrie-ui/dist/cherrie.min.js | https://cdn.jsdelivr.net/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/cherrie.min.js | `dist/cherrie.min.js` |
| 본문 글꼴 Pretendard | https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css | 왼쪽과 같다 | 없음(CDN) |
| 코드 글꼴 IBM Plex Mono | https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap | 왼쪽과 같다 | 없음(CDN) |

- `class="cherrie-root"`를 앱 바깥 요소에 단다. `data-theme`은 `light`·`dark`이고, 없으면 시스템 설정을 따른다.
- `data-density`는 `compact` · `regular` · `spacious`다. 사이트 하나에 밀도 하나다([간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)).
- 견본 테마(`ink`(먹) · `forest`(숲) · `plum`(자두))를 쓰려면 Cherrie CSS 뒤에 `https://cherrie-labs.github.io/cherrie-ui/themes/<id>.css`를 더 불러온다([테마](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/themes.md)).
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `app-shell.css`, `avatar.css`, `badge.css`, `button.css`, `card.css`, `cluster.css`, `dialog.css`, `drawer.css`, `grid.css`, `icon.css`, `link.css`, `list.css`, `metadata-list.css`, `mobile-nav.css`, `page.css`, `stack.css`, `tabs.css`, `text.css`, `timeline.css`, `toast.css`, `top-nav.css`, `zz-reduced-motion.css`. 전용 스크립트: `h-dialog.js`, `h-mobile-nav.js`, `h-runtime.js`, `h-stack.js`, `h-start.js`, `h-tabs.js`, `h-toast.js`, `h-top-nav.js`. 아이콘: `caret-right`, `chat-circle`, `copy`, `list`, `map-pin`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [Cluster](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Cluster.md), [Container](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Container.md), [Divider](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Frame.md), [Grid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Grid.md), [Lines](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Lines.md), [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md), [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Section.md), [Stack](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stack.md), [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `@cherrie-labs/ui/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 푸는 문제

- 「이 사람이 누구고, 요즘 무엇을 하고, 어떻게 연락하나」를 한 화면에서 읽는다.
- 자주 바뀌는 것(최근 활동)과 거의 안 바뀌는 것(팀·연락)을 나눈다. 바뀌는 것은 탭 안에, 안 바뀌는 것은 옆 칸 카드에 둔다.

## 화면 순서 (위에서 아래로)

1. **상단 막대(`TopNav`):** 서비스 이름 · 쪽 링크 · 내 계정 아바타.
2. **쪽 머리:** 머리글자 아바타(`--xl`) · 이름과 상태 배지 · 동작 둘(「프로필 주소 복사」 보조, 「메시지 보내기」 주) · 한 줄 역할 · 메타 줄(일하는 곳, 입사 시기). 아바타는 제목 위 줄이라 쪽 제목이 상표와 같은 x에서 시작한다.
3. **본문 8칸:** 탭(`Tabs`) 셋.
   - 활동: `Timeline`. 시각(`12-04 14:20` 한 꼴) · 한 줄 제목 · 한 줄 설명. 점 색은 상태 색 표의 뜻을 따른다.
   - 맡은 일: 카드 목록(`List --card --divided`). 이름 · 마감 · 상태 배지. 탭의 개수 배지는 이 목록에서 센다.
   - 소개: 문단 하나와 가로 메타 목록(`MetadataList --horizontal`).
4. **옆 4칸:** 팀 카드(이름 · 인원 · 「팀 보기」 링크 · 팀원 머리글자와 역할)와 연락 카드(`MetadataList`).

## 쓰는 컴포넌트

`TopNav` · `MobileNav`(전체 화면 메뉴) · `Page`(쪽 틀·쪽 머리) · `Avatar` · `Badge` · `Button` · `Grid`(12열, `--gap-section`) · `Tabs` · `Timeline` · `List` · `MetadataList` · `Card` · `Link`(`--more`) · `Stack` · `Cluster` · `Toast`.

## 행동

- 「프로필 주소 복사」는 지금 주소를 클립보드에 넣고 성공 알림을 띄운다. 복사하지 못하면 실패 알림으로 주소 칸에서 직접 복사하라고 알린다.
- 탭은 ←·→ 키로 옮긴다(`Tabs`).
- 768px 미만에서 두 칸이 한 열로 쌓인다. 탭이 먼저, 팀·연락 카드가 뒤에 온다. 쪽 머리의 동작 단추는 설명 아래 줄로 내려간다.

## 바꿔 쓸 때 지킬 것

- 사람 이름·역할·활동은 제품 데이터로 바꾼다. 이 견본의 사람과 팀은 지어낸 예시다.
- 활동 문장은 「무엇을 했다」 한 줄로 쓰고, 숫자(건수·마감)는 데이터에서 만든다.
- 팀 카드에서 이동하는 길은 머리의 「팀 보기」 하나다. 팀원 줄을 따로 링크로 만들려면 카드 전체가 아니라 각 줄을 `a`로 둔다.
- 쪽에 `data-density="regular"`를 적는다.

## 해야 할 것

README에 「해야 할 것」 절이 없다. 공통 규칙은 [원칙](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/principles.md)와 규칙 요약 <https://cherrie-labs.github.io/cherrie-ui/dist/AGENTS.cherrie.md>를 따른다.

## 하지 말 것

- 남의 얼굴이나 무작위 인물 사진을 아바타에 넣지 않는다. 사진은 본인이 올린 경우에만 쓰고, 기본은 머리글자다.
- 팔로워 수·평점처럼 근거 없는 숫자로 머리를 채우지 않는다.
- 옆 칸 카드를 탭 안에 넣지 않는다. 탭을 바꿀 때마다 연락처가 사라진다.

## 좁은 폭

README에 좁은 폭 절이 없다. 공통 규칙은 [레이아웃](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/layout.md)를 따른다.

## 접근성

| 키 | 동작 |
| --- | --- |
| ← · → | 탭은 ←·→ 키로 옮긴다(`Tabs`). |

부품마다의 키와 낭독 규칙은 각 부품 짝 문서의 「접근성」에 있다. 공통 규칙은 [접근성](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/accessibility.md).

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

### Tabs

- 서로 다른 층위의 화면을 탭으로 묶지 않는다.
- 탭 안에 탭을 두지 않는다.
- 선택 표시를 클래스로 따로 만들지 않는다.
- 꺼진 탭을 `opacity`로 흐리지 않는다.

### Stack

- 자식에 `margin-top`을 주어 간격을 만들지 않는다.
- 가로 배치에 쓰지 않는다.

### Card

- 눌리는 카드 안에 단추나 링크를 또 넣지 않는다.
- 평소 카드에 그림자를 주지 않는다.
- `div`에 클릭만 달아 눌리는 카드를 만들지 않는다.
- 제목 없이 내용만 담은 카드를 만들지 않는다.

### Link

- 「여기」「클릭」처럼 도착지를 알 수 없는 글자를 링크로 걸지 않는다.
- 링크를 `div`나 `span`에 클릭 처리로 만들지 않는다.
- 링크 색을 `accent`로 쓰지 않는다.

### Cluster

- 줄 사이 간격과 칸 사이 간격을 따로 주려고 margin을 쓰지 않는다.
- 열이 맞아야 하는 표 모양에 쓰지 않는다.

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

### Avatar

- 머리글자를 세 글자 이상 넣지 않는다.
- 상태 점을 장식으로 쓰지 않는다.
- 아바타를 눌러 동작하게 하려면 `button`으로 감싼다.

### MobileNav

- 탭이 여섯 개를 넘지 않게 한다.
- 선택 표시를 색만으로 하지 않는다(글자가 600으로 굵어지고 `aria-current`가 같이 간다).

### Badge

- 분류를 상태 색으로 칠하지 않는다.
- 배지를 눌러 동작하게 만들지 않는다.
- 색만 다르고 글자가 같은 배지를 나란히 두지 않는다.

### Text

- 연한 `--subtle`로 꼭 읽어야 할 문장을 쓰지 않는다.
- 새 글자 크기를 만들지 않는다.
- 화면마다 `toLocaleString`으로 날짜를 따로 짜지 않는다.

### Timeline

- 선과 점을 이미지로 그리지 않는다.
- 데이터를 읽는 표를 타임라인으로 바꾸지 않는다.

### Toast

- 읽어야만 하는 안내나 경고를 Toast에 넣지 않는다.
- 같은 결과를 토스트 여러 개로 반복하지 않는다.
- 토스트 안에 입력 칸이나 긴 글을 넣지 않는다.

## 전체 마크업

`components/TemplateProfile/preview.html` 그대로다. 미리보기용 `standalone.js` 한 줄만 Cherrie 두 줄로 바꾸고, 상대 주소를 공개 주소로 바꿨다. 그려진 모양: <https://cherrie-labs.github.io/cherrie-ui/components/TemplateProfile/preview.html>

```html
<!doctype html>
<html lang="ko" data-density="regular"><head>
<meta charset="utf-8"><title>TemplateProfile — preview</title><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="https://cherrie-labs.github.io/cherrie-ui/dist/cherrie.css">
<script src="https://cherrie-labs.github.io/cherrie-ui/dist/cherrie.js"></script>
<style>
  body { margin: 0; background: var(--cherrie-bg); }
  /* 배치만: 팀원 목록은 글머리 표 없는 세로 묶음이다 */
  .pv-members { margin: 0; padding: 0; list-style: none; }
  .pv-members p { margin: 0; }
</style></head>
<body class="cherrie-root">
<a class="cherrie-app-shell__skip" href="#pf-main">본문으로 건너뛰기</a>

<header class="cherrie-top-nav" data-cherrie="top-nav">
  <div class="cherrie-top-nav__inner">
    <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle" data-cherrie-open="pf-menu" aria-label="메뉴 열기" aria-haspopup="dialog"><i class="cherrie-icon" data-icon="list"></i></button>
    <a class="cherrie-top-nav__brand" href="#">서비스 이름</a>
    <nav class="cherrie-top-nav__links" aria-label="주요 메뉴">
      <a class="cherrie-top-nav__link" href="#">홈</a>
      <a class="cherrie-top-nav__link" href="#" aria-current="page">사람</a>
      <a class="cherrie-top-nav__link" href="#">팀</a>
    </nav>
    <div class="cherrie-top-nav__actions">
      <span class="cherrie-avatar cherrie-avatar--sm" role="img" aria-label="내 계정">나</span>
    </div>
  </div>
</header>

<dialog class="cherrie-mobile-menu" id="pf-menu" data-cherrie="mobile-menu" aria-label="메뉴">
  <div class="cherrie-mobile-menu__panel">
    <div class="cherrie-mobile-menu__head"><p class="cherrie-mobile-menu__title">서비스 이름</p><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button></div>
    <nav class="cherrie-mobile-menu__body" aria-label="전체 메뉴">
      <ul class="cherrie-mobile-menu__list">
        <li><a class="cherrie-mobile-menu__link" href="#">홈<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
        <li><a class="cherrie-mobile-menu__link" href="#" aria-current="page">사람<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
        <li><a class="cherrie-mobile-menu__link" href="#">팀<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
      </ul>
    </nav>
  </div>
</dialog>

<main class="cherrie-page" id="pf-main" tabindex="-1">
  <!-- 머리: 머리글자 아바타 · 이름 · 역할 · 메타 · 동작. 아바타는 제목 위 줄이라 쪽 제목이 상표와 같은 x 에서 시작한다 -->
  <header class="cherrie-page-header">
    <div><span class="cherrie-avatar cherrie-avatar--xl" aria-hidden="true">김</span></div>
    <div class="cherrie-page-header__row">
      <h1 class="cherrie-page-header__title">김하늘</h1>
      <span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>접속 중</span>
      <div class="cherrie-page-header__actions">
        <button type="button" class="cherrie-btn cherrie-btn--secondary"><i class="cherrie-icon" data-icon="copy"></i>프로필 주소 복사</button>
        <button type="button" class="cherrie-btn cherrie-btn--primary"><i class="cherrie-icon" data-icon="chat-circle"></i>메시지 보내기</button>
      </div>
    </div>
    <p class="cherrie-page-header__desc">디자인 시스템 팀에서 화면 견본과 문서 쪽을 만듭니다.</p>
    <div class="cherrie-page-header__meta">
      <span class="cherrie-text cherrie-text--sm cherrie-text--subtle"><i class="cherrie-icon" data-icon="map-pin" aria-hidden="true"></i> 서울 사무실</span>
      <span class="cherrie-text cherrie-text--sm cherrie-text--subtle" aria-hidden="true">·</span>
      <span class="cherrie-text cherrie-text--sm cherrie-text--subtle">2024년 3월 입사</span>
    </div>
  </header>

  <div class="cherrie-grid cherrie-grid--12 cherrie-grid--gap-section cherrie-grid--top">
    <div class="cherrie-grid__span-8">
      <div class="cherrie-tabs" data-cherrie="tabs">
        <div class="cherrie-tabs__list" role="tablist" aria-label="프로필 보기">
          <button type="button" class="cherrie-tabs__tab" role="tab" id="pf-t1" aria-selected="true" aria-controls="pf-p1">활동</button>
          <button type="button" class="cherrie-tabs__tab" role="tab" id="pf-t2" aria-selected="false" aria-controls="pf-p2" tabindex="-1">맡은 일 <span class="cherrie-badge cherrie-badge--count">3</span></button>
          <button type="button" class="cherrie-tabs__tab" role="tab" id="pf-t3" aria-selected="false" aria-controls="pf-p3" tabindex="-1">소개</button>
        </div>

        <div class="cherrie-tabs__panel" role="tabpanel" id="pf-p1" aria-labelledby="pf-t1">
          <ol class="cherrie-timeline" aria-label="최근 활동">
            <li class="cherrie-timeline__item cherrie-timeline__item--success">
              <span class="cherrie-timeline__dot"></span>
              <div class="cherrie-timeline__body">
                <time class="cherrie-timeline__time" datetime="2026-12-04T14:20">12-04 14:20</time>
                <p class="cherrie-timeline__title">「주문 목록」 화면 시안을 마쳤습니다</p>
                <p class="cherrie-timeline__desc">검토 의견 4건을 반영해 열 순서와 빈 화면 문장을 고쳤습니다.</p>
              </div>
            </li>
            <li class="cherrie-timeline__item cherrie-timeline__item--info">
              <span class="cherrie-timeline__dot"></span>
              <div class="cherrie-timeline__body">
                <time class="cherrie-timeline__time" datetime="2026-12-03T10:05">12-03 10:05</time>
                <p class="cherrie-timeline__title">「설정」 견본에 의견을 남겼습니다</p>
                <p class="cherrie-timeline__desc">위험 구역의 확인 문장이 동작 이름을 되풀이하지 않는다고 적었습니다.</p>
              </div>
            </li>
            <li class="cherrie-timeline__item">
              <span class="cherrie-timeline__dot"></span>
              <div class="cherrie-timeline__body">
                <time class="cherrie-timeline__time" datetime="2026-12-01T16:40">12-01 16:40</time>
                <p class="cherrie-timeline__title">「문서 쪽」 목차 동작을 확인했습니다</p>
                <p class="cherrie-timeline__desc">쪽 안쪽 폭이 896px보다 좁을 때 목차가 본문 위 한 줄로 접히는지 휴대폰에서 봤습니다.</p>
              </div>
            </li>
            <li class="cherrie-timeline__item">
              <span class="cherrie-timeline__dot"></span>
              <div class="cherrie-timeline__body">
                <time class="cherrie-timeline__time" datetime="2026-11-28T11:15">11-28 11:15</time>
                <p class="cherrie-timeline__title">디자인 시스템 팀으로 옮겼습니다</p>
                <p class="cherrie-timeline__desc">팀장 이서준이 팀 공간에 초대했습니다.</p>
              </div>
            </li>
          </ol>
        </div>

        <div class="cherrie-tabs__panel" role="tabpanel" id="pf-p2" aria-labelledby="pf-t2" hidden>
          <ul class="cherrie-list cherrie-list--card cherrie-list--divided" aria-label="맡은 일">
            <li><a class="cherrie-list__row" href="#">
              <span class="cherrie-list__body"><span class="cherrie-list__title">주문 목록 화면</span><span class="cherrie-list__description">목록과 상세를 한 화면에 · 마감 12월 12일</span></span>
              <span class="cherrie-list__meta"><span class="cherrie-badge cherrie-badge--info"><span class="cherrie-badge__dot"></span>검토 중</span></span>
            </a></li>
            <li><a class="cherrie-list__row" href="#">
              <span class="cherrie-list__body"><span class="cherrie-list__title">설정 화면 견본</span><span class="cherrie-list__description">알림·권한·위험 구역 · 마감 12월 19일</span></span>
              <span class="cherrie-list__meta"><span class="cherrie-badge cherrie-badge--warning"><span class="cherrie-badge__dot"></span>진행 중</span></span>
            </a></li>
            <li><a class="cherrie-list__row" href="#">
              <span class="cherrie-list__body"><span class="cherrie-list__title">문서 쪽 목차</span><span class="cherrie-list__description">좁은 폭 접힘 확인 · 12월 1일 마침</span></span>
              <span class="cherrie-list__meta"><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>마침</span></span>
            </a></li>
          </ul>
        </div>

        <div class="cherrie-tabs__panel" role="tabpanel" id="pf-p3" aria-labelledby="pf-t3" hidden>
          <div class="cherrie-stack cherrie-stack--block">
            <p class="cherrie-text cherrie-text--prose">화면 견본을 만들고, 견본을 복사해 간 팀이 막히는 곳을 문서에 옮깁니다. 표·폼처럼 칸이 많은 업무 화면을 주로 맡습니다.</p>
            <dl class="cherrie-metadata cherrie-metadata--horizontal">
              <div class="cherrie-metadata__item"><dt>맡은 분야</dt><dd>업무 화면 견본, 문서 쪽</dd></div>
              <div class="cherrie-metadata__item"><dt>쓰는 말</dt><dd>한국어, 영어</dd></div>
              <div class="cherrie-metadata__item"><dt>회의 가능한 시간</dt><dd>평일 10:00~17:00</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </div>

    <div class="cherrie-grid__span-4 cherrie-stack cherrie-stack--block">
      <section class="cherrie-card" aria-labelledby="pf-team">
        <div class="cherrie-card__head">
          <div><h2 class="cherrie-card__title" id="pf-team">디자인 시스템 팀</h2><div class="cherrie-card__meta">4명</div></div>
          <a class="cherrie-link cherrie-link--more" href="#">팀 보기</a>
        </div>
        <ul class="cherrie-stack cherrie-stack--group pv-members" aria-label="팀원">
          <li class="cherrie-cluster cherrie-cluster--item cherrie-cluster--nowrap"><span class="cherrie-avatar" aria-hidden="true">이</span><div><p class="cherrie-text cherrie-text--medium">이서준</p><p class="cherrie-text cherrie-text--sm cherrie-text--subtle">팀장</p></div></li>
          <li class="cherrie-cluster cherrie-cluster--item cherrie-cluster--nowrap"><span class="cherrie-avatar" aria-hidden="true">김</span><div><p class="cherrie-text cherrie-text--medium">김하늘</p><p class="cherrie-text cherrie-text--sm cherrie-text--subtle">프로덕트 디자이너</p></div></li>
          <li class="cherrie-cluster cherrie-cluster--item cherrie-cluster--nowrap"><span class="cherrie-avatar" aria-hidden="true">박</span><div><p class="cherrie-text cherrie-text--medium">박도윤</p><p class="cherrie-text cherrie-text--sm cherrie-text--subtle">프런트엔드 개발자</p></div></li>
          <li class="cherrie-cluster cherrie-cluster--item cherrie-cluster--nowrap"><span class="cherrie-avatar" aria-hidden="true">최</span><div><p class="cherrie-text cherrie-text--medium">최유나</p><p class="cherrie-text cherrie-text--sm cherrie-text--subtle">문서 담당</p></div></li>
        </ul>
      </section>
      <section class="cherrie-card" aria-labelledby="pf-contact">
        <div class="cherrie-card__head"><h2 class="cherrie-card__title" id="pf-contact">연락</h2></div>
        <dl class="cherrie-metadata">
          <div class="cherrie-metadata__item"><dt>메일</dt><dd>hanul.kim@example.com</dd></div>
          <div class="cherrie-metadata__item"><dt>일하는 시간</dt><dd>평일 9:00~18:00</dd></div>
        </dl>
      </section>
    </div>
  </div>
</main>

<div class="cherrie-toast-region" data-cherrie="toast" id="toast-region"></div>
<script>
(() => {
  /* 프로필 주소 복사: 시연은 지금 주소를 복사하고 알림을 띄운다 */
  function start() {
    const btn = document.querySelector(".cherrie-page-header__actions .cherrie-btn--secondary");
    btn.addEventListener("click", () => {
      const done = () => Cherrie.get("toast-region").show({ tone: "success", title: "프로필 주소를 복사했습니다" });
      const fail = () => Cherrie.get("toast-region").show({ tone: "danger", title: "주소를 복사하지 못했습니다", text: "브라우저 주소 칸에서 직접 복사해 주세요." });
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, fail); else fail();
    });
  }
  if (window.Cherrie && document.readyState !== "loading") start(); else window.addEventListener("DOMContentLoaded", start);
})();
</script>
</body></html>
```

## 관련

- 쓰인 부품: [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md), [Grid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Grid.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md), [Stack](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stack.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md), [Cluster](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Cluster.md), [TopNav](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/TopNav.md), [Button](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Button.md), [Icon](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Icon.md), [Avatar](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Avatar.md), [MobileNav](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/MobileNav.md), [Badge](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Badge.md), [Text](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Text.md), [Timeline](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Timeline.md), [List](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/List.md), [MetadataList](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/MetadataList.md), [Toast](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Toast.md)
- 기초 규칙: [레이아웃](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/layout.md) · [간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md) · [접근성](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/accessibility.md)
- 다른 템플릿: [템플릿](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/templates.md) · 원칙: [원칙](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/principles.md) · 패턴: [패턴](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/patterns.md)

## 끝나면 확인할 것

1. 콘솔 오류가 0개인지 본다.
2. 아이콘 자리가 모두 그려졌는지 본다. 콘솔에서 `document.querySelectorAll('i.cherrie-icon[data-icon]').length`가 `0`이면 Cherrie 스크립트가 모두 svg 로 바꿨다. 0이 아니거나 콘솔에 경고 `Cherrie: 없는 아이콘 <이름>`이 있으면, 묶음 주소에 그 아이콘(`icons/<이름>.min.js`)이 빠진 것이다. 「불러올 파일」의 아이콘 더하기대로 더한다.
3. `<html data-theme>`을 `light`와 `dark`로 바꿔 한 번씩 연다. 글자가 바탕에 묻히지 않는지 본다.
4. 색을 Cherrie 토큰(`var(--cherrie-text)` 같은)으로만 칠했는지 본다. 토큰끼리의 대비는 원본 검사 `scripts/check_contrast.py`(글자 4.5:1, 선·큰 글자 3:1)를 통과한 값이다. 제품이 새 색을 더했으면 그 글자·바탕 쌍을 같은 기준으로 잰다.
5. 창 폭을 390px로 줄여 연다. 콘솔에서 `document.documentElement.scrollWidth <= innerWidth`가 `true`여야 가로 넘침이 없다. 이 문서의 「좁은 폭」 절대로 배치가 바뀌는지 본다.
6. 키보드 Tab 으로 조작 요소를 모두 지나가 본다. 포커스 윤곽(2px `focus-ring`)이 보이고, 글자 없는 단추에는 `aria-label`이 있어야 한다.
7. 간격 규칙을 검사한다. 검사기는 `tokens.json`을 한 폴더 위에서 읽는다:

   ```sh
   mkdir -p .cherrie-check/scripts
   curl -fsSL -o .cherrie-check/scripts/check_spacing.py https://cherrie-labs.github.io/cherrie-ui/scripts/check_spacing.py
   curl -fsSL -o .cherrie-check/tokens.json https://cherrie-labs.github.io/cherrie-ui/tokens.json
   python3 .cherrie-check/scripts/check_spacing.py --root <화면 폴더> --verbose
   ```

   나온 경고(원시 간격 `padding: 13px`, `data-density` 없음 등)를 고친다.
8. 「화면 순서」의 자리가 모두 있고, 바꿔 끼운 글이 `copy.md` 문구 규칙(동사 단추, 「확인」 단추 금지)을 따르는지 본다.
9. 넓은 폭(1440px)과 390px에서 각각 「반응형」·「좁은 폭」 절에 적힌 대로 배치가 바뀌는지 본다.

브라우저나 웹을 쓸 수 없어 위 번호 가운데 돌리지 못한 것이 있으면, 그 대신 글로 대조한다. 쓴 `cherrie-` 클래스가 모두 이 문서나 관련 짝 문서에 나오는지, `style`과 `<style>`의 색·간격이 모두 `var(--…)`인지, 글자 없는 단추에 `aria-label`이 있는지 본다. 돌리지 못한 확인은 결과 보고에 적는다.
