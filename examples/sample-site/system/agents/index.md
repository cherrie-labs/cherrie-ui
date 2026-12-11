# Cherrie UI

Cherrie UI는 헤드리스 층과 디자인 층 두 겹으로 된 웹 디자인 시스템이다. 헤드리스 층은 부품의 행동과 접근성만 맡고, 디자인 층은 CSS 변수 토큰과 `cherrie-` 클래스의 부품 CSS다. 화면 견본(템플릿) 21종을 포함해 컴포넌트 122개가 있고, HTML 마크업과 React 양쪽에서 쓴다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/index.html>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/README.md>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>
- 판: 개발 사본이라 판 번호가 없다. 공개 사이트는 배포할 때 이 줄에 판 번호를 찍는다. 판 목록과 바뀐 내용은 <https://github.com/cherrie-labs/cherrie-ui/releases>.

## 시작 순서

1. 받은 쪽의 짝 문서를 연다(「문서 사이트 주소 → 짝 문서」 표). 링크를 받지 않았으면 [템플릿](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/templates.md)에서 가장 가까운 화면 견본을 고른다.
2. 길을 고른다. React 앱이면 `npm i @cherrie-labs/ui` 뒤 `import "@cherrie-labs/ui/css";`와 `@cherrie-labs/ui/react`의 부품을 쓴다(짝 문서 「React로 쓰기」). 프레임워크 없는 HTML이면 CLI `npx @cherrie-labs/ui add <부품 이름…>`으로 제품 폴더 `cherrie/`에 고른 부품만 담은 `cherrie.css`·`cherrie.js`를 넣는다(짝 문서 「불러올 파일」 첫 코드). 파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 「불러올 파일」의 묶음 주소를 쓰고, 부품이 여럿이면 합치기 규칙대로 한 묶음으로 합친다. 모양을 직접 정하려면 헤드리스 층만 쓴다([헤드리스 층](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md), Tailwind는 [Tailwind](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/tailwind.md)). 어느 길이든 글꼴 두 줄을 넣는다.
3. 규칙 요약을 읽는다. CLI(`npx @cherrie-labs/ui init`·`add`)가 `cherrie/AGENTS.cherrie.md`로 함께 넣고, 공개 주소는 <https://cherrie-labs.github.io/cherrie-ui/dist/AGENTS.cherrie.md>다. 제품 `AGENTS.md`(없으면 `CLAUDE.md`)가 그 파일을 가리키게 한다.
4. 짝 문서의 「마크업」(React면 「React로 쓰기」)을 옮긴다. 쓰는 부품마다 그 부품 짝 문서의 「하지 말 것」을 지킨다. 원칙은 [원칙](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/principles.md), 문구는 [문구](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/content.md).
5. 짝 문서의 「끝나면 확인할 것」을 돈다.

## 문서 사이트 주소 → 짝 문서

문서 사이트 쪽마다 에이전트용 짝 문서가 하나씩 있다. 받은 쪽 주소를 아래 규칙으로 바꿔 연다.

| 받은 주소 | 열 짝 문서 |
| --- | --- |
| `…/system/component.html?name=<이름>` (컴포넌트) | `…/system/agents/components/<이름>.md` |
| `…/system/component.html?name=Template<이름>` (템플릿) | `…/system/agents/templates/<이름>.md` (앞의 `Template`을 뗀다) |
| `…/system/templates.html#preview=Template<이름>` (템플릿 보기 창) | `…/system/agents/templates/<이름>.md` (앞의 `Template`을 뗀다) |
| `https://cherrie-labs.github.io/cherrie-ui/components/<이름>/preview.html` (미리보기만 연 창) | `…/system/agents/components/<이름>.md`. 이름이 `Template`으로 시작하면 그 말을 뗀 `…/system/agents/templates/<이름>.md` |
| `…/system/foundations-<쪽>.html` (기초) | `…/system/agents/foundations/<쪽>.md` |
| `…/system/samples.html?site=<폴더>` (샘플 사이트 설명) | `…/system/agents/samples/<폴더>.md` |
| `https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/<폴더>/<쪽>.html` (샘플 사이트의 쪽) | `…/system/agents/samples/<폴더>.md` |
| `…/system/component.html` (이름 없음) | `…/system/agents/components.md` |
| `…/system/theme-preview.html` (테마 쪽 안의 견본 화면) | `…/system/agents/themes.md` |
| `…/system/<쪽>.html` (위에 없는 쪽) | `…/system/agents/<쪽>.md` |
| `https://cherrie-labs.github.io/cherrie-ui/` · `https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/` · `…/system/` (첫 화면) | `…/system/agents/index.md` |

`…/system/`은 `https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/`이다. `file://`로 받은 저장소 안 주소도 같은 규칙으로 바꾸고, 그 저장소의 `examples/sample-site/system/agents/` 파일을 연다. `#preview=`는 그 값(템플릿 이름)만 쓰고 뒤의 `&width=`·`&theme=`는 뗀다. 그 밖의 `#…` 절 주소와 `scenario`·`theme`·`example` 같은 다른 쿼리는 떼고 연다.

전체 목록은 <https://cherrie-labs.github.io/cherrie-ui/llms.txt>에 종류별로 있다. 짝 문서는 154개다.

## 쓰는 법

시작하는 길은 넷이다. 제품이 React를 쓰는지, 파일을 둘 수 있는지로 고른다.

패키지 관리자는 npm·pnpm·yarn·bun 어느 것이든 된다. 아래 설치 명령과 `npx` 자리는 쓰는 도구의 명령으로 바꿔 읽는다.

| 도구 | 설치 | CLI 실행 |
| --- | --- | --- |
| npm | `npm i @cherrie-labs/ui` | `npx @cherrie-labs/ui` |
| pnpm | `pnpm add @cherrie-labs/ui` | `pnpm dlx @cherrie-labs/ui` |
| yarn | `yarn add @cherrie-labs/ui` | `yarn dlx @cherrie-labs/ui` |
| bun | `bun add @cherrie-labs/ui` | `bunx @cherrie-labs/ui` |

`dlx`는 yarn 2 이상에만 있다. yarn 1은 `yarn add`로 설치한 뒤 `yarn cherrie`로 CLI를 돌린다.

### ① npm + React

```bash
npm i @cherrie-labs/ui    # pnpm add · yarn add · bun add 도 같다
```

```jsx
"use client";
import "@cherrie-labs/ui/css";
import { Button, Dialog } from "@cherrie-labs/ui/react";

<Button variant="primary">저장</Button>

<Dialog>
  <Dialog.Trigger className="cherrie-btn">열기</Dialog.Trigger>
  <Dialog.Overlay>
    <Dialog.Content>
      <Dialog.Header>
        <Dialog.Title>제목</Dialog.Title>
        <Dialog.CloseIcon />
      </Dialog.Header>
      <Dialog.Body>본문</Dialog.Body>
    </Dialog.Content>
  </Dialog.Overlay>
</Dialog>
```

React 18 이상이 있어야 한다. 부품마다의 부위와 prop은 문서 사이트 부품 쪽의 「React로 쓰기」에 있다.

서버 구성요소를 쓰는 프레임워크(Next.js App Router)에서는 점 표기(`Dialog.Trigger`)를 쓰는 파일 첫 줄에 `"use client"`를 적는다. 적지 않으면 서버 구성요소 파일에서 `Dialog.Trigger`가 `undefined`가 되어 빌드가 「Element type is invalid」로 실패한다. 서버 구성요소 파일에서 바로 쓰려면 부품별 경로에서 이름 붙은 내보내기를 가져온다(`import { Dialog, DialogTrigger } from "@cherrie-labs/ui/react/dialog"`). 두 꼴의 예는 [`docs/headless.md`](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md) 「서버 구성요소에서 쓰기」에 있다.

### ② npm + 헤드리스

행동과 접근성만 받고 모양은 직접 정한다. 헤드리스 부품은 클래스를 달지 않고, 상태를 `data-open` 같은 값 없는 `data-*`로 낸다.

```jsx
import { dialog } from "@cherrie-labs/ui/headless";
import { createComponent } from "@cherrie-labs/ui/react";

const Dialog = createComponent(dialog);
```

부위 이름, 상태 속성, 제어 값, 사건은 문서 사이트 헤드리스 층 쪽([`docs/headless.md`](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/headless.md))에 있다.

### ③ CLI로 쓰는 부품만 넣기

프레임워크 없는 HTML이나 서버 템플릿에서는 CLI가 고른 부품만 담은 파일 두 개를 제품 폴더에 넣는다. Node 18 이상이 있어야 한다. 아래는 `npx`로 적었고, 다른 도구는 위 표의 「CLI 실행」 명령을 쓴다.

```bash
npx @cherrie-labs/ui init                  # cherrie/start.css 와 규칙 요약 cherrie/AGENTS.cherrie.md
npx @cherrie-labs/ui add Button Dialog     # cherrie/cherrie.css · cherrie/cherrie.js
npx @cherrie-labs/ui docs Dialog           # 부품 마크업과 규칙을 터미널에 출력
```

```html
<!doctype html>
<html lang="ko" data-theme="light" data-density="regular">
<head>
  <link rel="stylesheet" href="cherrie/cherrie.css">
  <style>
    @layer cherrie, product;
    @layer product { /* 제품 스타일 */ }
  </style>
</head>
<body class="cherrie-root">
  <button class="cherrie-btn cherrie-btn--primary">저장</button>
  <span class="cherrie-badge cherrie-badge--success">완료</span>
  <script src="cherrie/cherrie.js" defer></script>
</body>
</html>
```

부품을 더하면 `add`, 빼면 `remove`, 판을 올리면 `update`를 돌린다.

### ④ 묶음 주소

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 문서 사이트 부품 쪽의 「이 부품만 불러오기」에 있는 `<link>`·`<script>` 두 줄을 쓴다. 판을 고정한 jsDelivr 묶음 주소이고, Button 하나면 약 11KB(brotli)다. 부품이 여럿이면 시작하기 쪽 「쓰는 부품만 불러오기」에서 함께 고른다.

### 공통

- `class="cherrie-root"`를 앱 바깥 요소에 단다. 움직임 줄이기와 한글 줄바꿈 규칙이 이 아래에서 돈다.
- `data-theme`은 `light`·`dark`다. 속성이 없으면 시스템 설정을 따른다.
- `data-density`는 `compact`(업무 화면)·`regular`(기본값)·`spacious`(읽는 글·랜딩)다. 사이트 하나에 밀도 하나다.
- 새 화면은 가장 가까운 템플릿에서 시작한다.

네 길의 전체 절차(글꼴, 밀도와 폭, 아티팩트, 검사)는 [`USING.md`](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/getting-started.md)에 있다.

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

브라우저나 웹을 쓸 수 없어 위 번호 가운데 돌리지 못한 것이 있으면, 그 대신 글로 대조한다. 쓴 `cherrie-` 클래스가 모두 이 문서나 관련 짝 문서에 나오는지, `style`과 `<style>`의 색·간격이 모두 `var(--…)`인지, 글자 없는 단추에 `aria-label`이 있는지 본다. 돌리지 못한 확인은 결과 보고에 적는다.
