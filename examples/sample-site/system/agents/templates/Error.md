# Error

Cherrie 템플릿(화면 견본, 분류: 상태 화면, 밀도: `regular`). 404와 500 두 상태를 같은 틀로 보이는 오류 화면 견본이다. 일러스트 없이 큰 숫자와 글만 쓴다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/component.html?name=TemplateError>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/components/TemplateError/README.md>, <https://cherrie-labs.github.io/cherrie-ui/components/TemplateError/preview.html>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 이 템플릿 스타일로 만들기

1. 아래 「전체 마크업」을 새 HTML 파일로 저장한다. Cherrie 두 줄(`cherrie.css`·`cherrie.js`)은 공개 주소로 넣어 두었다.
2. 제품이면 두 줄을 「불러올 파일」의 이 템플릿 묶음 주소 두 줄(판 고정)로 바꾼다. 부품을 더 쓰면 그 부품까지 합친 묶음으로 바꾼다.
3. 바깥 틀은 그대로 둔다. 이 견본의 배치 부품은 [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md), [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md)이다.
4. 「화면 순서」의 자리마다 글과 데이터를 제품 것으로 바꿔 끼운다. 본문 글, 표·목록 행, `<script>` 안 데이터 배열이 바꿀 자리다.
5. 클래스 이름, `data-*`·`aria-*` 속성 이름과 키워드 값(`data-cherrie="…"`, `aria-expanded` 등), `<style>`의 배치 규칙은 바꾸지 않는다. 사람이 읽는 속성 값(`aria-label`, 오류 문구 `data-error-*`)은 제품 글로 바꾼다. 새 자리가 필요하면 아래 부품의 짝 문서에서 마크업을 옮긴다.
6. 쓰인 부품: [Heading](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Heading.md), [Text](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Text.md), [Button](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Button.md), [Toast](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Toast.md), [Spinner](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Spinner.md). 부품마다 짝 문서의 「하지 말 것」을 지킨다.
7. 「바꿔 쓸 때 지킬 것」과 「하지 말 것」을 지킨다.
8. 「끝나면 확인할 것」을 돈다.

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx @cherrie-labs/ui add TemplateError
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx @cherrie-labs/ui docs <부품>`으로도 읽는다.

React 앱은 `npm i @cherrie-labs/ui` 뒤 진입 파일에서 `import "@cherrie-labs/ui/css";`로 CSS를 한 번 불러오고 `@cherrie-labs/ui/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 템플릿이 쓰는 CSS 파일 12개(토큰 포함)와 스크립트 6개 · 아이콘 0개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 12.2KB · JS 약 27.9KB다(전체 압축판은 CSS 42.4KB · JS 168.7KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/cherrie-labs/cherrie-ui/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/tokens.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/00-base.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/button.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/heading.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/icon.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/link.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/page.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/spinner.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/tabs.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/text.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/toast.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/00-core.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-runtime.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-tabs.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-toast.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/h-start.min.js"></script>
```

이 묶음에 든 아이콘: 없음. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx @cherrie-labs/ui add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Cherrie: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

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
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `button.css`, `heading.css`, `link.css`, `page.css`, `spinner.css`, `tabs.css`, `text.css`, `toast.css`, `zz-reduced-motion.css`. 전용 스크립트: `h-runtime.js`, `h-start.js`, `h-tabs.js`, `h-toast.js`. 아이콘: 없음.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md), [Cluster](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Cluster.md), [Container](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Container.md), [Divider](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Frame.md), [Grid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Grid.md), [Lines](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Lines.md), [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md), [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Section.md), [Stack](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stack.md), [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `@cherrie-labs/ui/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 푸는 문제

- 사용자가 길을 잃거나 서버가 실패했을 때 무슨 일인지, 다음에 무엇을 하면 되는지를 한 화면에 말한다.
- 404는 「주소가 맞지 않다」이고 사용자가 할 일은 돌아가는 것이다. 500은 「서버 문제」이고 할 일은 다시 시도하는 것이다. 둘의 단추 순서가 다르다.

## 쓰는 컴포넌트

`Page`(쪽 틀) · `Tabs`(분할 단추형, 시연용 전환) · `Heading`(`display`, 2단계) · `Text` · `Button` · `Link` · `Spinner`(단추 안) · `Toast`.

## 행동

- 위쪽 탭은 두 상태를 눌러 비교하려는 시연용이다. 제품은 상태가 주소나 오류에서 정해지므로 탭 없이 한 상태만 그린다.
- 500의 「다시 시도」를 누르면 단추가 불러오는 중이 되고, 다시 실패하면 위험 토스트가 뜬다. 토스트는 닫을 때까지 남는다.
- 큰 숫자는 장식이라 `aria-hidden="true"`이고, 화면 낭독기는 `h1`만 읽는다.

## 바꿔 쓸 때 지킬 것

- 404 제목은 「페이지를 찾을 수 없습니다」, 500은 「문제가 생겼습니다」처럼 사실만 말한다. 사과하거나 농담하지 않는다(`copy.md`).
- 500에는 지원팀이 찾을 수 있는 오류 번호를 보인다. 번호는 서버가 준다.
- 사용자가 입력한 내용이 사라지지 않았다면 그 사실을 한 문장으로 알린다.
- 「홈으로」는 항상 있다. 이 견본은 404의 「다시 시도」를 「이전 페이지로」로 바꿨다. 주소가 틀린 페이지는 다시 시도해도 같기 때문이다.

## 해야 할 것

README에 「해야 할 것」 절이 없다. 공통 규칙은 [원칙](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/principles.md)와 규칙 요약 <https://cherrie-labs.github.io/cherrie-ui/dist/AGENTS.cherrie.md>를 따른다.

## 하지 말 것

- 오류 코드와 영어 예외 이름을 사용자에게 설명 없이 보이지 않는다.
- 자동으로 홈으로 보내지 않는다. 사용자가 읽을 시간을 준다.

## 좁은 폭

### 반응형

- 화면 전체가 쪽 틀(`cherrie-page`)이라 여백과 덩어리 사이(`gap-section`)를 쪽 틀이 준다. 본문 폭은 480px에서 멈추고 가운데 축 하나에 놓인다. 단추는 줄이 모자라면 아래 줄로 넘어가며 가운데 놓인다. 따로 규칙이 필요 없다.

## 접근성

부품마다의 키와 낭독 규칙은 각 부품 짝 문서의 「접근성」에 있다. 공통 규칙은 [접근성](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/foundations/accessibility.md).

## 쓰인 부품의 하지 말 것

부품마다 README 「하지 말 것」 항목의 첫 문장이다. 전문과 예시는 그 부품의 짝 문서에 있다.

### Page

- 쪽 머리 1번 자리에 경로와 분류 라벨을 함께 두지 않는다.
- 제품 CSS로 쪽 틀의 여백이나 `--cherrie-page-gutter`·`--cherrie-page-pad-*`를 다시 선언하지 않는다.
- `read` 묶음을 가운데에 놓지 않는다.
- 옆 칸으로 튀어나오는 넓은 덩어리를 두지 않는다.

### Tabs

- 서로 다른 층위의 화면을 탭으로 묶지 않는다.
- 탭 안에 탭을 두지 않는다.
- 선택 표시를 클래스로 따로 만들지 않는다.
- 꺼진 탭을 `opacity`로 흐리지 않는다.

### Link

- 「여기」「클릭」처럼 도착지를 알 수 없는 글자를 링크로 걸지 않는다.
- 링크를 `div`나 `span`에 클릭 처리로 만들지 않는다.
- 링크 색을 `accent`로 쓰지 않는다.

### Heading

- `cherrie-heading` 안에 배지·단추를 넣지 않는다.
- 모양이 마음에 든다는 이유로 태그 단계를 바꾸지 않는다.
- `display`·`display-lg`를 절 제목에 쓰지 않는다.

### Text

- 연한 `--subtle`로 꼭 읽어야 할 문장을 쓰지 않는다.
- 새 글자 크기를 만들지 않는다.
- 화면마다 `toLocaleString`으로 날짜를 따로 짜지 않는다.

### Button

- 「확인」「예」처럼 무슨 일인지 알 수 없는 글자를 쓰지 않는다.
- 꺼짐을 `opacity`로 흐리게 만들지 않는다.
- 글자 단추에 바탕이나 좌우 여백을 따로 주지 않는다.
- 아이콘 도구 단추(`cherrie-btn--ghost`)에 글자를 넣지 않는다.
- 위험 단추를 주 단추처럼 화면 곳곳에 쓰지 않는다.
- 키 단추를 목록의 행마다 두거나 한 화면에 둘 이상 두지 않는다.
- `div`나 `span`에 클릭을 달아 단추를 흉내 내지 않는다.
- 글자 없는 단추에 `aria-label`을 빼먹지 않는다.

### Toast

- 읽어야만 하는 안내나 경고를 Toast에 넣지 않는다.
- 같은 결과를 토스트 여러 개로 반복하지 않는다.
- 토스트 안에 입력 칸이나 긴 글을 넣지 않는다.

### Spinner

- 한 화면에 스피너를 여러 개 흩뿌리지 않는다.
- 오래 걸리는 일에 스피너만 두지 않는다.

## 전체 마크업

`components/TemplateError/preview.html` 그대로다. 미리보기용 `standalone.js` 한 줄만 Cherrie 두 줄로 바꾸고, 상대 주소를 공개 주소로 바꿨다. 그려진 모양: <https://cherrie-labs.github.io/cherrie-ui/components/TemplateError/preview.html>

```html
<!doctype html>
<html lang="ko" data-density="regular"><head>
<meta charset="utf-8"><title>TemplateError — preview</title><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="https://cherrie-labs.github.io/cherrie-ui/dist/cherrie.css">
<script src="https://cherrie-labs.github.io/cherrie-ui/dist/cherrie.js"></script>
<style>
  body { margin: 0; background: var(--cherrie-bg); }
  /* 쪽 틀(cherrie-page)이 여백과 덩어리 사이를 준다. 이 화면만 가운데 축 하나에 놓는다 */
  .pv-center { min-height: 100vh; place-items: center; align-content: center; }
  .pv-body { display: grid; gap: var(--cherrie-space-24); justify-items: center; text-align: center; max-width: 480px; }
  .pv-text { display: grid; gap: var(--cherrie-space-8); justify-items: center; }
  .pv-code { color: var(--cherrie-text-3); }
  .pv-code--danger { color: var(--cherrie-danger-text); }
  .pv-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--cherrie-space-8); }
  .pv-text p { margin: 0; }
  .pv-body[hidden] { display: none; }
</style></head>
<body class="cherrie-root">
<div class="cherrie-page pv-center">
  <div class="cherrie-tabs cherrie-tabs--segmented" data-variant="segmented" data-cherrie="tabs">
    <div class="cherrie-tabs__list" role="tablist" aria-label="오류 종류 보기">
      <button type="button" class="cherrie-tabs__tab" role="tab" id="er-t1" aria-selected="true" aria-controls="er-p1">404 찾을 수 없음</button>
      <button type="button" class="cherrie-tabs__tab" role="tab" id="er-t2" aria-selected="false" aria-controls="er-p2" tabindex="-1">500 서버 오류</button>
    </div>
  </div>

  <main id="er-main">
    <div class="cherrie-tabs">
      <div class="pv-body" role="tabpanel" id="er-p1" aria-labelledby="er-t1">
        <p class="cherrie-heading cherrie-heading--display pv-code" aria-hidden="true">404</p>
        <div class="pv-text">
          <h1 class="cherrie-heading cherrie-heading--2">페이지를 찾을 수 없습니다</h1>
          <p class="cherrie-text cherrie-text--muted">주소가 바뀌었거나 삭제된 페이지입니다. 주소를 다시 확인하거나 홈에서 다시 시작해 주세요.</p>
        </div>
        <div class="pv-actions">
          <a class="cherrie-btn cherrie-btn--primary" href="#">홈으로</a>
          <button type="button" class="cherrie-btn cherrie-btn--secondary" data-back>이전 페이지로</button>
        </div>
        <p class="cherrie-text cherrie-text--sm cherrie-text--subtle">계속 보이면 <a class="cherrie-link" href="#">지원팀에 문의</a>해 주세요.</p>
      </div>

      <div class="pv-body" role="tabpanel" id="er-p2" aria-labelledby="er-t2" hidden>
        <p class="cherrie-heading cherrie-heading--display pv-code pv-code--danger" aria-hidden="true">500</p>
        <div class="pv-text">
          <h1 class="cherrie-heading cherrie-heading--2">문제가 생겼습니다</h1>
          <p class="cherrie-text cherrie-text--muted">서버에서 요청을 처리하지 못했습니다. 잠시 뒤에 다시 시도해 주세요. 입력한 내용은 저장되어 있습니다.</p>
        </div>
        <div class="pv-actions">
          <button type="button" class="cherrie-btn cherrie-btn--primary" id="er-retry">다시 시도</button>
          <a class="cherrie-btn cherrie-btn--secondary" href="#">홈으로</a>
        </div>
        <p class="cherrie-text cherrie-text--sm cherrie-text--subtle">계속 보이면 <a class="cherrie-link" href="#">지원팀에 문의</a>할 때 오류 번호 <code>7F3A-21C9</code>를 알려 주세요.</p>
      </div>
    </div>
  </main>
</div>

<div class="cherrie-toast-region" data-cherrie="toast" id="toast-region"></div>
<script>
(() => {
  function start() {
    const retry = document.getElementById("er-retry");
    retry.addEventListener("click", () => {
      retry.setAttribute("aria-busy", "true"); retry.disabled = true;
      retry.innerHTML = '<span class="cherrie-spinner" aria-hidden="true"></span><span class="cherrie-btn__label">다시 시도하는 중</span>';
      setTimeout(() => {
        retry.removeAttribute("aria-busy"); retry.disabled = false; retry.textContent = "다시 시도";
        Cherrie.get("toast-region").show({ tone: "danger", title: "아직 연결하지 못했습니다", text: "잠시 뒤에 다시 시도해 주세요." });
      }, 1100);
    });
    document.querySelector("[data-back]").addEventListener("click", () => {
      Cherrie.get("toast-region").show({ tone: "info", title: "이전 페이지로 이동합니다" });
    });
  }
  if (window.Cherrie && document.readyState !== "loading") start(); else window.addEventListener("DOMContentLoaded", start);
})();
</script>
</body></html>
```

## 관련

- 쓰인 부품: [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md), [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md), [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md), [Heading](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Heading.md), [Text](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Text.md), [Button](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Button.md), [Toast](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Toast.md), [Spinner](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Spinner.md)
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
