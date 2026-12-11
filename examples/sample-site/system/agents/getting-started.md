# 시작하기

Cherrie 를 제품에 넣는 네 길과 절차(`USING.md`), 제품 층에서 변형·테마·부품을 더하는 법(`docs/extending.md`)이다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/getting-started.html>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/USING.md>, <https://cherrie-labs.github.io/cherrie-ui/docs/extending.md>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## `USING.md`

Cherrie를 제품에 넣는 길은 넷이고, 제품이 React를 쓰는지와 파일을 둘 수 있는지로 고른다. 이 문서는 길마다의 설치 절차, 화면을 짤 때 지킬 규칙, Tailwind·TypeScript와 함께 쓰는 법, 0.1(Armatura)에서 옮기는 법을 적는다.

- 원본: https://github.com/cherrie-labs/cherrie-ui (공개, MIT). npm 패키지 이름은 `@cherrie-labs/ui`다. 설치한 뒤의 명령 이름은 `cherrie`다(`cherrie init`).
- 둘러보기: 문서 사이트 https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/ (컴포넌트·템플릿을 눌러 볼 수 있다)

- 브라우저 기준선: 각 브라우저의 최신 판, Safari 26 이다. CSS가 `popover`·`@starting-style`·anchor positioning 을 쓰고, JS는 ES2022 문법이다. 제품이 더 낮은 브라우저를 지원해야 하면 그 제품에서 따로 바꾼다.

### AI 도구에 붙여 넣기

Claude Code·Codex 같은 AI 도구에 아래 안내문을 그대로 붙여 넣는다. 어떤 견본에서 시작하는지, 무엇을 검사하는지는 안내문이 가리키는 목록과 짝 문서에 있어서 안내문에는 경로를 적지 않는다. 특정 쪽 그대로 만들게 하려면 문서 사이트 그 쪽의 링크를 함께 준다.

```text
이 프로젝트의 화면을 Cherrie 디자인 시스템으로 만든다. https://cherrie-labs.github.io/cherrie-ui/llms.txt 를 원문 그대로 받아 읽고, 거기 적힌 시작 순서를 따른다.
```

CLI(`cherrie init`·`cherrie add`)는 규칙 요약 파일 `AGENTS.cherrie.md`를 제품의 `cherrie/` 폴더에 함께 넣는다. 이 파일은 이 문서와 원칙·기초 규칙의 핵심을 한 파일로 줄인 것이다. 제품의 `AGENTS.md`(없으면 `CLAUDE.md`)에 「화면 규칙은 cherrie/AGENTS.cherrie.md 를 따른다」 한 줄을 더한다.

### 먼저 읽을 것

1. 문서 사이트의 원칙 쪽과 기초 아홉 쪽(색·상태, 글자, 간격과 밀도, 모서리, 그림자, 움직임, 아이콘, 레이아웃, 접근성)이 규칙 전부다. 원본에서는 `docs/principles.md`와 `docs/foundations/`의 아홉 파일이다. 화면을 만들기 전에 끝까지 읽는다.
2. 쓸 컴포넌트마다 그 부품의 짝 문서를 읽는다. `npx @cherrie-labs/ui docs <부품>`이 터미널에 그대로 출력하고, 공개 주소는 문서 사이트 폴더의 `agents/components/<이름>.md`다. 언제 쓰나, 마크업, React로 쓰기, 행동, 하지 말 것, 끝나면 확인할 것이 한 파일에 있다. 원본에서는 `components/<이름>/README.md`와 `preview.html`이다.
3. 새 화면은 화면 견본(템플릿)에서 시작한다. 문서 사이트 템플릿 쪽에서 가장 가까운 견본을 고르고 그 짝 문서(`agents/templates/<이름>.md`, CLI는 `npx @cherrie-labs/ui docs Template<이름>`)의 「전체 마크업」을 옮긴다.
4. 되풀이되는 문제의 해법은 `patterns.md`, 표준 문구는 `copy.md`에 있다. 문서 사이트의 패턴 쪽과 문구 쪽이 같은 글이다.
5. 배치 구조는 `docs/layout.md`에 있다. 화면의 큰 칸은 영역 틀(`Frame`)과 폭 선(`Lines`)으로 짜고, 조립 예시 아홉 개(`examples/layouts/`) 가운데 가장 가까운 것을 복사해 시작한다.

### 절차

#### 1. 브랜드를 정한다

대표색이 없으면 기본 스타일(검정 주 단추·체리색 키 컬러)을 그대로 쓴다. 견본 테마(`ink`·`forest`·`plum`)는 Cherrie CSS 뒤에 `themes/<id>.css`를 더 불러와 쓴다.

대표색이 있으면 원본을 임시로 복제한 곳에서 색 열 단계를 만든다. 원본 저장소의 `tokens.json`은 고치지 않는다.

```bash
git clone https://github.com/cherrie-labs/cherrie-ui.git cherrie-origin && cd cherrie-origin
python3 scripts/brand.py "#e8590c"      # brand-50~900 생성 + tokens.css 다시 쓰기 + 두 테마 대비 검사(실패면 종료 코드 1)
```

글꼴을 바꾸려면 `tokens.json`의 `type.families` 세 줄을 바꾸고 `python3 scripts/build_tokens.py`를 돌린다. 만든 `tokens.css`에서 바뀐 토큰 선언을 제품 CSS로 옮겨 덮어쓴다.

#### 2. 시작하는 길을 고른다

| 길 | 고르는 조건 | 받는 것 |
| --- | --- | --- |
| ① npm + React | React 앱이고 Cherrie 모양을 그대로 쓴다 | `@cherrie-labs/ui/react`의 부품과 `@cherrie-labs/ui/css` |
| ② npm + 헤드리스 | 행동과 접근성만 받고 모양은 직접 정한다(Tailwind 등) | `@cherrie-labs/ui/headless`의 코어와 연결 층 |
| ③ CLI로 파일 넣기 | 프레임워크 없는 HTML·서버 템플릿이거나 쓰는 부품만 파일로 두고 싶다 | 제품 폴더의 `cherrie/cherrie.css`·`cherrie.js` |
| ④ 묶음 주소 | 파일을 둘 수 없다(아티팩트·한 파일 화면) | 판을 고정한 jsDelivr 주소 두 줄 |

네 길 모두 글꼴 링크 두 줄을 `<head>`에 넣고, 앱 바깥 요소에 `class="cherrie-root"`를 단다(3단계 「공통 규칙」).

##### ① npm + React

1. 패키지를 넣는다. React 18 이상이 있어야 한다.

   ```bash
   npm i @cherrie-labs/ui
   ```

2. 앱 진입 파일에서 CSS를 한 번 불러온다.

   ```js
   import "@cherrie-labs/ui/css";
   ```

3. 부품을 가져다 쓴다. 부품마다의 부위와 prop은 그 부품 짝 문서의 「React로 쓰기」에 있다. 서버 구성요소를 쓰는 프레임워크(Next.js App Router)에서는 아래처럼 파일 첫 줄에 `"use client"`를 적는다.

   ```jsx
   "use client";
   import { Button, Dialog } from "@cherrie-labs/ui/react";

   export function DeleteProject({ onDelete }) {
     return (
       <Dialog alert>
         <Dialog.Trigger className="cherrie-btn cherrie-btn--danger">프로젝트 삭제</Dialog.Trigger>
         <Dialog.Overlay>
           <Dialog.Content>
             <Dialog.Header>
               <Dialog.Title>프로젝트를 삭제할까요?</Dialog.Title>
               <Dialog.CloseIcon />
             </Dialog.Header>
             <Dialog.Body>삭제하면 되돌릴 수 없습니다.</Dialog.Body>
             <Dialog.Footer>
               <Dialog.Cancel className="cherrie-btn cherrie-btn--secondary">취소</Dialog.Cancel>
               <Button variant="danger" onClick={onDelete}>프로젝트 삭제</Button>
             </Dialog.Footer>
           </Dialog.Content>
         </Dialog.Overlay>
       </Dialog>
     );
   }
   ```

- `"use client"`가 없는 서버 구성요소 파일에서는 `Dialog.Trigger` 같은 점 표기가 `undefined`가 되어 빌드가 「Element type is invalid」로 실패한다. 서버 구성요소 파일에서 바로 쓰려면 부위를 이름 붙은 내보내기로 가져온다(`import { Dialog, DialogTrigger } from "@cherrie-labs/ui/react"` 뒤 `<DialogTrigger>`). 예는 헤드리스 층 쪽(`docs/headless.md`) 「서버 구성요소에서 쓰기」에 있다.
- `@cherrie-labs/ui/react`의 부품은 스스로 행동을 붙인다. 바닐라 스크립트(`@cherrie-labs/ui/js`)를 함께 부르지 않는다.
- 부품이 쓰는 아이콘(닫기 X, 갈매기표 등)은 묶음에 들어 있다. 제품이 고르는 다른 아이콘은 `addIcons`로 그림을 등록한 뒤 `icon("<이름>")`으로 그린다.
- 제어 값(`open`·`onOpenChange`), 사건(`onSelect`), 명령형 API(`apiRef`), 서버 그리기는 문서 사이트 헤드리스 층 쪽(`docs/headless.md`)에 있다.
- `Chart`와 `Mermaid`는 `@cherrie-labs/ui/react`에 없다. 두 부품은 바닐라 스크립트가 그림을 그린다.

##### ② npm + 헤드리스

1. 패키지를 넣는다.

   ```bash
   npm i @cherrie-labs/ui
   ```

2. React면 코어 명세로 클래스 없는 부품을 만든다.

   ```jsx
   import { dialog } from "@cherrie-labs/ui/headless";
   import { createComponent } from "@cherrie-labs/ui/react";

   const Dialog = createComponent(dialog);
   ```

3. 프레임워크가 없으면 `start`로 문서의 `data-cherrie` 요소에 붙인다.

   ```js
   import { specs, start } from "@cherrie-labs/ui/headless";

   start(specs);
   ```

헤드리스 부품은 클래스를 달지 않는다. 상태는 `data-open`·`data-selected` 같은 값 없는 `data-*`로 읽는다. 속성 목록과 예시는 헤드리스 층 쪽에, 토큰을 Tailwind 유틸리티로 쓰는 법은 아래 「Tailwind와 함께 쓰기」에 있다.

##### ③ CLI로 파일 넣기

Node 18 이상이 있으면 설치 없이 `npx @cherrie-labs/ui`로 돌린다.

1. 제품 폴더에서 시작 파일을 넣는다.

   ```bash
   npx @cherrie-labs/ui init
   ```

   `cherrie/` 폴더에 `start.css`(층 순서가 맞는 시작 CSS), `AGENTS.cherrie.md`(규칙 요약), `cherrie.json`(기록)이 생긴다. Tailwind와 React를 쓰는지는 `package.json`에서 읽고, 터미널이면 묻는다. `--tailwind`·`--no-tailwind`·`--react`·`--no-react`로 직접 정한다.

2. 쓰는 부품을 받는다.

   ```bash
   npx @cherrie-labs/ui add Button Dialog Table
   ```

   `cherrie/cherrie.css`와 `cherrie/cherrie.js`가 생긴다. 고른 부품과 그 부품이 쓰는 부품·아이콘만 든다. 받은 판과 부품은 `cherrie/cherrie.json`에 남는다.

3. 화면에서 두 파일을 부른다.

   ```html
   <link rel="stylesheet" href="cherrie/cherrie.css">
   <script src="cherrie/cherrie.js" defer></script>
   ```

4. 부품 마크업을 본다.

   ```bash
   npx @cherrie-labs/ui docs Dialog
   ```

| 명령 | 하는 일 |
| --- | --- |
| `cherrie init` | 시작 CSS와 규칙 요약을 넣는다. 이미 있는 파일은 건너뛰고, `--force`면 덮어쓴다 |
| `cherrie add <부품…>` | 부품을 더하고 두 파일을 다시 만든다 |
| `cherrie remove <부품…>` | 부품을 빼고 두 파일을 다시 만든다 |
| `cherrie update` | 같은 부품을 가장 새 판으로 다시 받는다. `--tag v0.2.<N>`이면 그 판이다 |
| `cherrie list` | 받을 수 있는 부품 이름 |
| `cherrie docs <부품>` | 부품 짝 문서를 터미널에 출력한다. 템플릿은 `Template<이름>` |
| `cherrie migrate <경로…>` | 0.1 이름을 0.2 이름으로 바꾼다(아래 「0.1에서 옮기기」) |

- 두 파일은 `cherrie.json`으로 처음부터 다시 만든다. 손으로 고치지 않는다.
- 부품 이름은 빈칸이나 쉼표로 가른다(`Button Dialog` 또는 `Button,Dialog`).
- 기본은 주석이 있는 원본이다. 주석 없는 압축판은 `--min`을 붙인다. 한 번 정하면 기록에 남는다.
- 넣을 폴더는 `--dir <폴더>`로 바꾼다. 기본은 `cherrie`다.
- 쪽 틀(`cherrie-page`)을 쓰는 화면이면 `Page`를 함께 고른다.

**아이콘은 따로 더한다.** 부품에 드는 아이콘은 그 부품 미리보기에 나온 것뿐이다(Button은 `magnifying-glass`·`plus`·`trash`). 제품 마크업이 다른 아이콘(`data-icon="arrow-right"`)을 쓰면 `npx @cherrie-labs/ui add --icons arrow-right`로 더한다. 더하지 않으면 그 아이콘은 빈 `<i>`로 남고, 콘솔에는 오류가 아닌 경고(`Cherrie: 없는 아이콘 arrow-right …`)만 찍힌다.

##### ④ 묶음 주소

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 주소로 부른다. 문서 사이트 부품 상세의 「이 부품만 불러오기」(템플릿은 「이 템플릿만 불러오기」)에 그 부품의 `<link>`·`<script>` 두 줄이 있다. 부품을 여럿 쓰면 시작하기 쪽 「쓰는 부품만 불러오기」 칸에서 함께 골라 한 묶음으로 받는다.

두 줄은 판을 고정한 jsDelivr 묶음 주소(`cdn.jsdelivr.net/combine/…`)다. 부품이 쓰는 토큰·CSS·스크립트·아이콘의 압축 파일만 jsDelivr가 차례대로 이어 보낸다. Button 하나면 받는 크기가 약 11KB(brotli)다. 다른 아이콘을 더하려면 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸에서 고른다.

전체 파일은 시험하거나 여러 부품을 넓게 쓸 때 부른다. 압축판 `cherrie.min.css`(토큰 포함)·`cherrie.min.js`가 기본이고, 주석이 있는 원본은 `.min`을 뺀 이름이다.

```text
https://cdn.jsdelivr.net/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/cherrie.min.css
https://cdn.jsdelivr.net/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/cherrie.min.js
```

공개 Pages 주소(`https://cherrie-labs.github.io/cherrie-ui/dist/…`)는 PR이 병합될 때마다 바뀌므로 시험에만 쓴다. 제품은 판을 고정한 주소를 부른다.

견본 테마는 아래 주소의 `<id>`에 테마 이름(`ink`·`forest`·`plum`)을 넣고, Cherrie CSS 줄 뒤에 둔다.

```text
https://cdn.jsdelivr.net/gh/cherrie-labs/cherrie-ui@v0.2.<N>/themes/<id>.css
```

#### 3. 프로젝트에 넣는다

| 프로젝트 | 넣는 법 |
| --- | --- |
| React | `@cherrie-labs/ui/react`의 부품을 쓴다. 부품 짝 문서의 「React로 쓰기」가 부위 컴포넌트와 prop을 적는다. 생성 부품이 없는 부품은 CSS 클래스와 속성(`aria-*`, `data-*`)을 「마크업」 그대로 쓴다. |
| 정적 HTML·서버 템플릿 | CLI로 받은 `cherrie/cherrie.css`·`cherrie.js`를 불러온다. 마크업은 부품 짝 문서의 「마크업」에서 옮긴다. |
| Vue·Svelte | CSS는 그대로 불러오고, 컴포넌트는 그 프레임워크로 짜되 **클래스 이름·속성(`aria-*`, `data-*`)은 「마크업」 그대로** 쓴다. 행동은 바닐라 스크립트(`cherrie.js`)가 `data-cherrie`를 찾아 붙인다. |
| claude.ai 아티팩트 | 아래 「아티팩트에서」. |

공통 규칙:
- 바깥 요소(대개 `body`)에 `class="cherrie-root"`를 단다. 움직임 줄이기와 한글 줄바꿈 규칙이 이 아래에서 돈다.
- 제품 CSS 맨 앞에 `@layer cherrie, product;`를 둔다. 제품 스타일은 `@layer product { … }` 안에 쓴다. Tailwind를 쓰면 층 순서가 다르다(`docs/tailwind.md`).
- Cherrie 파일(`cherrie.css`·`cherrie.js`, 패키지의 `@cherrie-labs/ui/css`)은 고치지 않는다. 바꿀 것은 제품 층에서 덮어쓴다.
- 토큰과 부품 CSS는 같은 판을 쓴다. 부품 CSS는 같은 판의 토큰이 선언하는 역할 토큰(`--cherrie-gap-block`·`--cherrie-row-h` 등)을 읽고 폴백 값을 적지 않는다. 판이 어긋나면 없는 변수를 읽은 간격이 0이 된다. `cherrie.css`와 `@cherrie-labs/ui/css`는 둘을 한 파일에 담았다.
- 견본 테마(`themes/<id>.css`)는 Cherrie CSS 뒤에 불러온다. 토큰이 층 밖 맨 위에 있어 앞에 둔 테마는 진다.
- 제품에만 있는 컴포넌트는 `cherrie-` 대신 제품 접두(`app-`)를 쓰고, 값은 Cherrie 토큰(`var(--cherrie-surface)` 등)에서만 가져온다. 새 색·px를 만들지 않는다.
- 아이콘은 Phosphor 한 벌. 손으로 그리지 않는다.
- 글꼴은 링크 두 개로 불러온다. 본문·제목은 Pretendard(쓰는 글자만 받는 분할판), 코드는 IBM Plex Mono:
  `https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css` 와 `https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap`
  Pretendard는 jsDelivr의 npm 경로(`/npm/pretendard@1.3.9/…`)로 부른다. claude.ai 아티팩트의 CSP(불러올 수 있는 주소 목록)가 이 경로를 허용하고, GitHub 경로(`/gh/…`)는 막는다.
- `data-theme`은 `light`·`dark`다. 속성이 없으면 시스템 설정을 따른다.

#### 4. 밀도와 폭을 고른다
사이트 하나에 밀도 하나다. 사이트 성격으로 단계를 고른다. 값은 `docs/foundations/space.md` 「밀도」와 문서 사이트의 「간격과 밀도」 쪽(`foundations-space.html`)에 있다.

| 사이트 성격 | 단계 | 샘플(`examples/sample-site/`) |
| --- | --- | --- |
| 행 수십~수백 개를 훑고 고치는 업무 화면(주문·재고 관리, 이슈 목록, 관리 콘솔) | `compact` | `commerce`·`workspace` |
| 찾아 읽고 조금 조작하는 화면(문서, 소비자 앱, 설정) | `regular`(기본값) | `docs`·`store`·`community`·`booking`·`finance`·`system` |
| 처음부터 끝까지 읽거나 한 가지를 결정하는 화면(읽는 글, 랜딩) | `spacious` | `blog`·`landing` |

1. 고른 단계를 `<html data-density="…">`로 단다. `regular`도 적는다. 속성이 없으면 정적 검사(`scripts/check_spacing.py`)가 경고한다.
2. 쪽 본문을 `<main class="cherrie-page">`로 감싼다. `AppShell` 안에서는 `cherrie-app-shell__main` 안의 `<div class="cherrie-page">`다.
3. 글 쪽은 쪽 틀에 `data-frame="read"`를 단다. 랜딩 띠 쪽은 `data-frame="bands"`다. 목록·설정 쪽은 달지 않는다.
4. 사이트 전체가 읽는 글이면 `<html>`에 `data-width="read"`를 더 단다. 본문 폭이 `read-max`로 줄어든다.
5. 열이 7개 이상인 업무 목록 쪽은 그 쪽 틀에 `data-width="full"`을 단다.
6. `spacious` 쪽 안의 폼·표·가격 견줌표는 테두리나 바탕이 있는 상자에 `data-density="regular"`를 단다.

`compact` 사이트에서는 `cherrie-btn--sm`·`cherrie-table--compact`를 적지 않는다. 행과 밀도가 조작 요소 크기를 정한다. 쪽 틀과 겉 틀(`AppShell`·`TopNav --full` + `cherrie-page-shell`·`TopNav`)의 조합은 문서 사이트의 「레이아웃」 쪽(`foundations-layout.html`)에 있다.

#### 5. 화면을 짠다
- 바깥은 영역 틀 `Frame`(`cherrie-frame`, 머리·탐색·목록·본문·옆 칸·아래 줄)과 폭 선 `Lines`(`cherrie-lines`)로, 화면 안은 `Stack`·`Grid`·`Section`으로 배치한다. 요소마다 margin을 주지 않는다. 기존 화면의 `AppShell`·`Container`는 옮기기 단계(`docs/layout.md`)가 끝날 때까지 그대로 쓴다.
- 상태는 `Badge`(상태)와 `Tag`(분류)를 섞지 않는다. 빈 자리·불러오는 중·오류는 `EmptyState`·`Skeleton`으로.
- 제품 CSS에서 글자 크기·줄 높이를 직접 쓰지 않는다(`font: 13px/20px …` 금지). `font: var(--cherrie-type-body-sm)` 또는 `font-size: var(--cherrie-type-body-sm-size); line-height: var(--cherrie-type-body-sm-line)`로 쓴다. 변수는 스타일마다 `--cherrie-type-<이름>`(축약)·`-size`·`-line`·`-weight`와, 자간이 있는 `display-lg`·`display`·`heading-1`~`3`·`stat`의 `-tracking`이다. `font` 축약은 자간을 건드리지 않으니 `letter-spacing: var(--cherrie-type-heading-2-tracking)`을 따로 쓴다. 크기와 줄 높이를 서로 다른 스타일에서 섞지 않는다. 목록은 `docs/foundations/type.md` 「글자」.
- 문구는 `docs/principles.md` 「내용 원칙」과 `copy.md`를 따른다. 날짜·숫자는 `Cherrie.format`으로 만든다.
- 쪽 여백은 `--cherrie-page-gutter` 하나로 맞춘다. 640px 미만에서 표 감싸개(`cherrie-table-wrap`)·카드 목록(`cherrie-list--card`)·한 면 요약 묶음(`cherrie-stat-group--joined`)·테두리 알림(`cherrie-alert--outline`)은 바깥 상자를 버리고 화면 끝까지 붙는다. 이것이 기본값이다. 부품은 `--cherrie-page-gutter`만큼 음수 여백을 써서 화면 끝에 닿고, 행 글자는 쪽 제목과 같은 선에서 시작한다. `--cherrie-page-gutter`는 밀도 역할이라 `<html data-density>`가 값을 정한다(768px 이상 `compact` 24 · `regular`·`spacious` 32, 미만 16). 쪽 본문은 쪽 틀 `<main class="cherrie-page">`로 감싼다. 쪽 틀이 이 값으로 좌우 여백을 주고 위·아래 여백(`page-pad-top`·`page-pad-bottom`)과 덩어리 사이(`gap-section`)도 준다(`components/Page`). 제품 CSS에서 `--cherrie-page-gutter`를 다시 선언하지 않는다. 여백을 바꾸려면 사이트 밀도를 고른다. 카드·대화상자·서랍·시트·팝오버 안은 붙지 않는다. 상자를 남겨야 하는 자리에는 그 요소나 조상에 `data-bleed="off"`를 단다. 넘쳐서 끝까지 밀리는 쪽 안 분할 선택(`cherrie-segmented`)도 이 표시를 따른다.
- 끝나면 두 테마(`data-theme="light"`·`"dark"`)와 휴대폰 폭(390px)에서 한 번씩 본다.

### Tailwind와 함께 쓰기

Tailwind v4만 대상으로 한다. `@cherrie-labs/ui/tailwind.css`를 불러오면 Cherrie 토큰이 `bg-surface`·`p-space-16`·`rounded-md` 같은 유틸리티가 되고, 상태 별칭 변형(`cherrie-open:`·`cherrie-selected:` 등 열아홉 개)이 생긴다.

```css
@layer theme, base, cherrie, components, utilities;   /* 반드시 import 앞 */

@import "tailwindcss";
@import "@cherrie-labs/ui/css";
@import "@cherrie-labs/ui/tailwind.css";
```

- 층 순서 선언이 `cherrie` 층을 `utilities` 앞에 세운다. 그래서 Cherrie 부품에 유틸리티를 곁들이면 유틸리티가 이긴다.
- `npx @cherrie-labs/ui init --tailwind`가 층을 나눠 부르는 시작 CSS를 `cherrie/start.css`에 넣는다.
- 테마와 밀도는 유틸리티에도 닿는다. 어두운 상자 안의 `bg-surface`는 어두운 값이다.
- Tailwind 기본 테마와 이름이 같은 13개(`rounded-md`, `shadow-md`, `font-sans` 등)는 Cherrie 값이 덮는다.

이름 대응표, 별칭 변형 목록, preflight가 부품에 주는 영향은 문서 사이트 Tailwind 쪽(`docs/tailwind.md`)에 있다.

### TypeScript

Cherrie 소스는 JavaScript와 JSDoc이고, 패키지가 타입 선언(`.d.ts`)을 함께 낸다. TypeScript 프로젝트는 설정 없이 `@cherrie-labs/ui/react`와 `@cherrie-labs/ui/headless`의 타입을 받는다.

- 부품의 변형 prop은 값의 합집합 타입이다(`<Button variant="primary" size="sm">`, `<Dialog.Content size="lg">`). 없는 값은 타입 오류다.
- 부위 컴포넌트는 그 태그의 네이티브 prop을 받는다. `as`로 태그를 바꾼다.
- 공급자의 제어 값은 `<이름>`·`default<이름>`·`on<이름>Change`로 타입이 잡혀 있다.
- 명령형 API 타입은 `ApiOf`로 꺼낸다.

```tsx
import { Dialog, type ApiOf } from "@cherrie-labs/ui/react";

const api = React.useRef<ApiOf<typeof Dialog> | null>(null);
```

### 0.1에서 옮기기

0.1(Armatura)의 이름은 0.2에서 모두 바뀌었고, 옛 이름을 받아 주는 호환 층은 없다. 스크립트 호출과 마크업 구조도 바뀌었다. `cherrie migrate`가 이름, 클래스로 알 수 있는 마크업 표시, 인자의 뜻이 그대로인 스크립트 호출 68개를 바꾼다. 그중 대상이 없을 때 돌려주는 값이 달라지는 4개(`stepper.get`·`pagination.get`·`timer.state`·`toggleButton.isOn`)는 바꾸고 알린다. 인자나 반환의 뜻이 바뀐 호출은 바꾸지 않고 알리므로 직접 옮긴다.

| 무엇 | 0.1 | 0.2 |
| --- | --- | --- |
| 부품 클래스 | `ui-dialog` | `cherrie-dialog` |
| 바깥 요소 | `ui-root` | `cherrie-root` |
| 토큰 변수 | `--surface` | `--cherrie-surface` |
| 행동 붙이기 | `data-ui="dialog"` | `data-cherrie="dialog"` |
| 여는·닫는 단추 | `data-ui-open` · `data-ui-close` | `data-cherrie-open` · `data-cherrie-close` |
| 닫는 중 상태 | `data-state="closing"` | `data-closing` |
| CSS 층 | `@layer armatura` | `@layer cherrie` |
| 전역 객체 | `Armatura` | `Cherrie` |
| 명령형 API | `Armatura.dialog.open(id)` | `Cherrie.get(id)?.open()`(`cherrie migrate`가 바꾼다) |
| 인자가 달라진 호출 | `Armatura.accordion.toggle(details, force)` · `Armatura.sidebar.toggle(단추, open)` · `Armatura.appShell.openDetail(패널, 여는 요소)` | `Cherrie.get(뿌리).toggle(순번, force)` · `Cherrie.get(뿌리).toggle(목록 id, open)` · `Cherrie.get(앱 틀).openDetail(패널 id, 여는 요소)`(여는 요소는 요소나 그 id) |
| 알림 영역 | 스크립트가 쪽 끝에 만든다. `Cherrie.toast.show(opts)`가 `{ el, close }`를 돌려준다 | 스크립트 태그 묶음은 영역이 없으면 `body` 끝에 기본 영역을 만든다. `Cherrie.toast(opts)`가 `{ id, close }`를 돌려준다. 자리를 정하려면 `<div class="cherrie-toast-region" data-cherrie="toast" id="toast-region"></div>`를 두고 `Cherrie.get("toast-region").show(opts)`로도 부른다. ESM으로 `start`를 직접 부르는 쪽은 영역을 마크업에 둔다 |
| 스크립트가 만들던 구조 | 클래스만 쓰면 스크립트가 감싸거나 표시를 달았다 | `data-cherrie-part`·`data-cherrie` 표시를 마크업에 쓴다(`cherrie migrate`가 단다) |
| 제품 폴더의 파일 | `armatura/armatura.css` · `armatura.js` · `armatura.json` · `AGENTS.armatura.md` | `cherrie/cherrie.css` · `cherrie.js` · `cherrie.json` · `AGENTS.cherrie.md` |

1. 바뀔 목록을 본다. 파일은 바뀌지 않는다.

   ```bash
   npx @cherrie-labs/ui migrate src --dry-run
   ```

   파일마다 바뀔 클래스·속성·변수·층·전역·스크립트 호출의 수가 나온다. 「바꾸지 않고 알림」 줄은 자동으로 바꾸지 못한 자리와 손으로 할 일이다.

2. 작업 폴더를 커밋해 둔다. `cherrie migrate`는 파일을 그 자리에서 고친다.

3. 이름을 바꾼다.

   ```bash
   npx @cherrie-labs/ui migrate src
   ```

   같은 목록을 보인 뒤 「이 목록대로 고칠까요?」를 묻는다. `--yes`는 묻지 않고 고친다.

4. 「바꾸지 않고 알림」에 나온 자리를 직접 고친다.

5. 남은 스크립트 호출을 옮긴다. 부품마다 있던 전역(`Armatura.dialog.open(id)`)은 없어지고 `Cherrie.get(뿌리 요소나 id).<메서드>()` 하나가 되었다. 뿌리는 `data-cherrie`가 달린 요소다. 3번이 첫 인자가 그대로 뿌리인 호출을 `Cherrie.get(뿌리)?.<메서드>(…)`로 바꿨다. 4번의 「스크립트 호출」 알림이 남은 호출이다. 옮기는 법은 `CHANGELOG.md`의 2026-12-11 절 「도구가 알리기만 하는 호출」 표에 있고, 각 부품의 메서드는 `components/<이름>/README.md`의 「행동」 절에 있다.

6. 마크업 구조를 확인한다. 옛 스크립트가 스스로 감싸거나 달던 것을 마크업이 직접 쓴다. 3번이 클래스로 알 수 있는 표시(`data-cherrie-part`, `data-cherrie="select"` 등)를 달았다. 나머지는 손으로 쓴다. 알림 영역(Toast), 감싸는 상자 없는 Select, DateInput·TimeInput의 입력 칸 상자, Calendar의 `cherrie-calendar` 클래스가 그 예다. 전체 목록은 그 절의 「마크업」 표에 있다.

7. 0.1 설치 명령으로 받은 `armatura/` 폴더가 있으면 0.2 파일로 다시 받는다.

   ```bash
   npx @cherrie-labs/ui update --from-armatura
   ```

   `armatura.json`의 부품 목록으로 `cherrie/` 폴더를 만든다. 0.1 파일은 지우지 않고 `.bak`을 붙여 남긴다. 저장소의 `install.sh`(`curl … | sh -s -- …`)로 받았다면 같은 일을 `sh install.sh update --from-armatura`가 한다.

8. 화면의 `<link>`·`<script>` 경로를 `cherrie/cherrie.css`·`cherrie/cherrie.js`로 바꾼다.

9. 제품 `AGENTS.md`(없으면 `CLAUDE.md`)의 규칙 줄을 확인한다. 7번 명령은 두 파일에 적힌 `armatura/AGENTS.armatura.md`를 `cherrie/AGENTS.cherrie.md`로 고친다. 고친 파일마다 「`AGENTS.md`: … 로 고쳤다」 한 줄이 나온다. 그 줄이 없으면 「화면 규칙은 cherrie/AGENTS.cherrie.md를 따른다」를 직접 더한다.

10. 두 테마와 390px 폭에서 화면을 연다. 콘솔 오류가 0개인지 본다. 뿌리를 문서에서 뺐다 다시 붙이는 화면이면, 값이 기계 안에 사는 부품(MultiSelect·TagInput·OtpInput·Tabs·Pagination·Calendar·Timer·TableOfContents·Mermaid·Combobox)이 마크업의 처음 값으로 돌아가는지도 본다.

- 경로를 주지 않으면 `cherrie migrate`는 돌지 않는다. 현재 폴더 전체를 실수로 바꾸지 않게 한다.
- `node_modules`·`vendor`·`dist`·`build`·`.next`·`.git` 폴더와 2MB가 넘는 파일은 건너뛴다.
- 설치 폴더 `armatura/`·`cherrie/`는 건너뛰고 「설치 폴더라 건너뛴 폴더」로 알린다. 안의 파일은 설치 명령이 받은 것이라 7번이 새로 받는다. 그 폴더를 경로로 직접 주면 `node_modules`와 같이 안을 고친다.
- 문자열·주석 안에 적힌 호출, 인자에 정규식일 수 있는 `/`가 있는 호출, 전역을 구조 분해하거나 `?.`·`[…]`로 읽은 꼴(`const { dialog } = Cherrie`, `Cherrie['dialog']`)은 바꾸지 않고 「스크립트 호출」로 알린다.
- 목록에 없는 `ui-` 이름(제품이 따로 지은 이름일 수 있다)은 그대로 두고 알린다. 모두 바꾸려면 `--prefix-all`을 붙인다.
- Tailwind `@theme` 블록이 선언한 변수(`--font-sans`, `--radius-md` 등)는 제품의 테마라 바꾸지 않고 알린다.

### 판

- 판은 `v0.2.<N>` 꼴이다. PR이 병합될 때마다 N이 하나씩 오른다. 판 목록과 판마다 바뀐 내용은 <https://github.com/cherrie-labs/cherrie-ui/releases>에 있다.
- 0.1과 0.2는 이름이 달라 섞어 쓰지 못한다. 0.2 CLI는 `v0.2.<N>` 판만 받는다.
- CLI로 받은 파일은 `cherrie/cherrie.json`의 `tag`가 받은 판이다. `npx @cherrie-labs/ui update`가 가장 새 판으로 올리고, `--tag v0.2.<N>`으로 판을 정한다.
- 묶음 주소와 전체 파일 주소는 주소 안의 `@v0.2.<N>`이 판이다.
- npm 패키지는 `package.json`의 판 범위로 고정한다.

### 내 코드가 규칙을 지키나

간격 정적 검사(`scripts/check_spacing.py`)를 내 프로젝트 폴더에 돌린다. 검사기는 원본 저장소에 있다. `--root`에 화면 코드가 든 폴더를 준다.

```bash
# 걸린 자리마다 한 줄씩 보인다(<원본을 받은 폴더>는 원본을 내려받은 경로)
python3 <원본을 받은 폴더>/scripts/check_spacing.py --root ./src --verbose
# 경고가 하나라도 있으면 종료 코드 1(지속 통합에서 막을 때)
python3 <원본을 받은 폴더>/scripts/check_spacing.py --root ./src --strict
```

- 읽는 파일은 `.html`·`.css`·`.scss`·`.js`·`.jsx`·`.ts`·`.tsx`·`.vue`·`.svelte`다. `.scss`의 `//` 줄 주석은 읽지 않는다.
- 스크립트와 `.vue`·`.svelte`에서는 `style="…"` 문자열, `.style.padding =` 대입, 객체 속성(`style={{ padding: 16 }}`, `:style="{ padding: '13px' }"`, `const s = { gap: '24px' }`)을 읽는다. 따옴표 없는 숫자는 px로 본다. styled-components·emotion의 `styled.div`·`css` 뒤 템플릿 글자 안 CSS와 Svelte의 `style:padding="…"`도 읽는다.
- 읽지 않는 꼴도 있다. 변수나 계산으로 만든 값(`padding: base * 2`), Tailwind 같은 유틸리티 클래스(`p-4`), 실행할 때 만드는 스타일은 세지 않는다. 경고가 0이어도 이런 자리는 직접 본다.
- 보지 않는 폴더는 `node_modules`·`vendor`·`dist`·`build`·`.git`·`.next`·`.nuxt`·`.svelte-kit`이다. `lib`(`src/lib`)는 화면 코드라 본다.
- 받아 온 Cherrie 파일은 보지 않는다. CSS가 `@layer cherrie {` 블록을 여는 파일, 묶음 주소로 받아 jsDelivr 머리(`Combined by jsDelivr.`)에 원본 저장소 파일이 적힌 파일, 이름이 `cherrie.css`·`cherrie.js`인 파일이다.
- 판정은 일곱이다(밀도 속성·원시 간격·역할 건너뛰기·숫자 변형·역할 토큰 덮기·작은 변형·옛 쪽 여백). 다른 폴더를 볼 때는 모두 경고이고, `--strict`를 붙이지 않으면 종료 코드는 0이다.
- 밀도는 `--density compact`처럼 준다. 주지 않으면 검사가 `--root`에서 위로 올라가며 `index.html`·`public/index.html`·`src/app.html`·`app.html`의 `<html data-density>`를 찾는다. `package.json`이나 `.git`이 있는 폴더에서 멈춘다. 못 찾으면 출력 첫 줄에 「밀도: 모른다」를 알리고 「작은 변형」을 세지 않는다.
- 이 검사는 글자만 읽는다. 브라우저로 띄운 화면은 재지 않으므로, 화면은 두 테마와 390px 폭에서 직접 열어 본다.

### 아티팩트에서

아티팩트 페이지는 외부 파일을 불러올 수 없어서(허용된 CDN·Google Fonts만) Cherrie를 **인라인으로** 넣는다.

1. 「④ 묶음 주소」의 두 줄을 `curl -fsSL '<주소>'`로 받는다. 쓰는 부품만 담아 크기가 작다. 아티팩트에서는 jsDelivr의 GitHub 경로를 불러올 수 없어 주소를 그대로 걸지 않는다.
2. 페이지 맨 위 `<style>`에 받은 CSS를 통째로, 맨 아래 `<script>`에 받은 스크립트를 통째로 넣는다. 제품 스타일은 그 뒤 `<style>`에 `@layer product`로.
   견본 테마(`themes/<id>.css`)를 쓰면 Cherrie CSS 뒤에 별도 `<style>`로 넣고, 테마의 `@import` 줄을 그 `<style>` 맨 위에 둔다.
3. `body`에 `class="cherrie-root"`. `data-theme`은 달지 않는다 — 속성이 없으면 시스템 설정(밝음·어두움)을 따르게 짜여 있어 아티팩트 규칙과 맞는다. `body` 바탕은 `var(--cherrie-bg)`가 이미 칠한다.
4. 글꼴은 위 두 링크(Pretendard npm 경로, IBM Plex Mono Google Fonts)다. 외부 라이브러리가 필요하면(마크다운·코드 색·머메이드) 각 컴포넌트 문서에 적힌 고정 버전 CDN 주소를 쓴다.

### 하지 말 것
- 원본 저장소의 파일을 다른 프로젝트 요청 때문에 고치지 않는다. 원본에 넣을 만한 개선이면 그 사실을 사용자에게 알리고 원본에서 따로 작업한다.
- 받아 온 Cherrie 파일(`cherrie.css`·`cherrie.js`)을 손으로 고치지 않는다. CLI가 기록으로 다시 만들 때 사라진다.
- 클래스 이름을 바꾸거나 다른 디자인 시스템(shadcn 기본 테마, Material 등)의 생김새와 섞지 않는다.
- 문서의 마크업에 있는 접근성 속성을 빼고 옮기지 않는다.
- `data-open`·`data-selected` 같은 상태 `data-*`를 손으로 달지 않는다. 처음 상태는 `open`·`aria-selected="true"` 같은 ARIA·브라우저 속성으로 적는다.
- 짝 문서에 없는 `cherrie-` 클래스나 React prop을 지어내지 않는다.

## `docs/extending.md`

브랜드 색·글꼴·모양을 바꾸고 테마·변형·컴포넌트·토큰을 더하는 법이다.

### 변형하고 확장하는 법

- **브랜드 색 바꾸기:** `brand-50`~`brand-900` 열 단계만 갈아 끼운다(`python3 scripts/brand.py "#대표색"`). `key`·`key-solid`·`key-text` 같은 의미 토큰은 이 단계를 가리키는 별칭이라 그대로 따라온다. 대표색이 `brand-400`이 되고, 세 조건을 지킨다: `brand-400`이 `neutral-950` 위 4.5:1 이상, `brand-500`이 흰 글자와 4.5:1 이상, `brand-600`이 흰 바탕 위 4.5:1 이상. 대표색의 색상각은 `danger`와 30도 이상 떨어져야 한다. 더 가까우면 `brand.py`가 값을 쓰지 않고 종료 코드 1로 멈춘다(기초 「색」 쪽의 키·위험 색상각). 주 단추를 브랜드 색으로 칠하려면 `accent` 묶음을 `brand-*`로 다시 가리킨다.
- **글꼴 바꾸기:** `type.families`의 `sans`(본문·표지)·`display`(제목·큰 숫자)·`mono`(코드) 세 줄만 바꾼다. 스타일 이름(`heading-1`, `body` …)은 그대로 둔다. 화면에서 쓰는 클래스는 `cherrie-type-heading-1`, `cherrie-type-body`처럼 `cherrie-type-` 접두가 붙는다.
- **모양 바꾸기:** 모서리를 더 둥글게, 그림자를 더 깊게 하려면 `radius-*`·`shadow-*` 값을 바꾼다. 컴포넌트 CSS는 손대지 않아도 따라온다.
- **견본 테마에서 시작하기:** `themes/<id>.css`(먹·숲·자두)를 `tokens.css` 바로 다음에 불러오면 브랜드 색·글꼴·모서리·그림자가 한꺼번에 바뀐다. 한 파일 합본 `dist/cherrie.css`를 쓰면 테마를 그 뒤에 불러온다. 합본의 토큰이 층 밖 맨 위에 있어 앞에 둔 테마는 지기 때문이다. 합본을 `<style>`에 통째로 넣는 아티팩트는 테마를 별도 `<style>`로 두고 `@import`를 그 맨 위에 둔다(`themes/README.md` 「쓰는 법」). 내 테마는 `themes/themes.json`에 대표색 하나와 글꼴·모서리·그림자 값을 적고 `python3 scripts/build_tokens.py`로 만든다. 이 네 묶음 밖의 토큰(의미 토큰·간격·밀도)을 적으면 `build_tokens.py`가 테마를 만들다 멈추고, `check_contrast.py`가 견본 테마마다 두 테마 × 프리셋 대비와 키·위험 색상각을 다시 잰다.
- **테마 더하기:** 새 테마는 의미 토큰만 다시 정의하는 블록 하나다. 원시 팔레트는 건드리지 않는다.

  ```css
  [data-theme="ocean"] {
    --cherrie-bg: var(--cherrie-neutral-50);
    --cherrie-accent: oklch(55% 0.13 200);
    --cherrie-accent-text: oklch(48% 0.12 200);
    --cherrie-focus-ring: oklch(60% 0.13 200);
  }
  ```
- **변형 더하기:** 기존 컴포넌트에 `cherrie-<이름>--<새 변형>` 클래스를 제품 층에 더한다. 컴포넌트가 내부 변수(`--_h`, `--_soft`, `--_ink` 같은 `--_` 접두)로 짜인 곳은 그 변수만 바꾸면 된다.

  ```css
  @layer product {
    .cherrie-btn--brand-outline { background: transparent; color: var(--cherrie-accent-text); border-color: var(--cherrie-accent); }
    .cherrie-badge--neutral-strong { --_soft: var(--cherrie-text); --_ink: var(--cherrie-bg); --_dot: var(--cherrie-bg); }
  }
  ```
- **새 컴포넌트 만들기:** 제품에만 있는 컴포넌트는 `cherrie-` 대신 제품 접두를 써서 `app-<이름>`으로 짓는다. `cherrie-`는 Cherrie 부품의 이름이라, 같은 접두를 쓰면 다음에 원본을 다시 복사할 때 이름이 겹친다. 부분은 `__<부분>`, 변형은 `--<변형>`이다. 값은 의미 토큰에서만 가져오고, 상태는 클래스가 아니라 `aria-*`·`data-*`·`:disabled`로 건다. 포커스는 Cherrie의 포커스 링(`--cherrie-focus-ring`, 기초 「접근성」 쪽 「조작 요소의 상태 표시」)을 그대로 쓴다.
- **토큰 더하기:** 새 의미 토큰이 필요하면 쓰임 이름으로 짓고(`sidebar-bg`, `chart-grid`), 값은 원시 팔레트의 별칭으로 둔다. 화면 코드가 원시 팔레트(`neutral-*`, `brand-*`)를 직접 쓰게 하지 않는다.
