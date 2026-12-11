<h1><picture><source media="(prefers-color-scheme: dark)" srcset="docs/brand/mark-dark.svg"><img src="docs/brand/mark-light.svg" width="40" height="40" alt="" align="absmiddle"></picture> Cherrie UI</h1>

Cherrie UI는 헤드리스 층과 디자인 층 두 겹으로 된 웹 디자인 시스템이다. 헤드리스 층은 부품의 행동과 접근성만 맡고, 디자인 층은 CSS 변수 토큰과 `cherrie-` 클래스의 부품 CSS다. 화면 견본(템플릿) <!-- count:templates -->21<!-- /count -->종을 포함해 컴포넌트 <!-- count:components -->122<!-- /count -->개가 있고, HTML 마크업과 React 양쪽에서 쓴다.

개인 용도로 만든 디자인 시스템이다. MIT 라이선스로 자유롭게 가져다 써도 되지만, 이슈·PR 같은 기여는 받지 않는다.

![붓을 든 동그란 캐릭터 양옆에 화면 부품 견본이 놓여 있다. 왼쪽 부품은 선만 있고 오른쪽 부품은 색이 칠해져 있다](docs/armatura-hero.svg)

**문서 사이트: https://cherrie-labs.github.io/cherrie-ui/** — 컴포넌트·템플릿·기초 규칙·패턴을 눌러 보며 읽는다. 규칙과 사용법의 상세는 모두 문서 사이트에 있다.

0.1까지의 이름은 Armatura였다. 0.2에서 이름과 클래스 접두가 바뀌었고, 옮기는 법은 아래 「0.1에서 옮기기」에 있다.

## 두 겹

| 겹 | 맡는 일 | 내는 것 |
| --- | --- | --- |
| 헤드리스 | 열고 닫기, 키보드, 초점, `role`·`aria-*`, 상태 속성. 클래스를 읽지도 쓰지도 않는다 | 프레임워크를 모르는 코어, 바닐라 연결 층, React 연결 층 |
| 디자인 | 색·글자·간격 토큰과 부품의 모양 | 토큰(`--cherrie-*`), 부품 CSS(`@layer cherrie`), 디자인을 입힌 React 부품, Tailwind v4 연결 파일 |

디자인 층은 헤드리스 층 위에 선다. Cherrie 모양을 그대로 쓰는 사람은 두 겹을 함께 받는다. 헤드리스 층만 받아 Tailwind로 모양을 정해도 된다.

## 쓰는 법

시작하는 길은 넷이다. 제품이 React를 쓰는지, 파일을 둘 수 있는지로 고른다.

### ① npm + React

```bash
npm i @cherrie-labs/ui
```

<!-- doc-example: readme-dialog -->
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

서버 구성요소를 쓰는 프레임워크(Next.js App Router)에서는 점 표기(`Dialog.Trigger`)를 쓰는 파일 첫 줄에 `"use client"`를 적는다. 적지 않으면 서버 구성요소 파일에서 `Dialog.Trigger`가 `undefined`가 되어 빌드가 「Element type is invalid」로 실패한다. 서버 구성요소 파일에서 바로 쓰려면 이름 붙은 내보내기(`DialogTrigger`)를 가져온다. 두 꼴의 예는 [`docs/headless.md`](docs/headless.md) 「서버 구성요소에서 쓰기」에 있다.

### ② npm + 헤드리스

행동과 접근성만 받고 모양은 직접 정한다. 헤드리스 부품은 클래스를 달지 않고, 상태를 `data-open` 같은 값 없는 `data-*`로 낸다.

```jsx
import { dialog } from "@cherrie-labs/ui/headless";
import { createComponent } from "@cherrie-labs/ui/react";

const Dialog = createComponent(dialog);
```

부위 이름, 상태 속성, 제어 값, 사건은 문서 사이트 헤드리스 층 쪽([`docs/headless.md`](docs/headless.md))에 있다.

### ③ CLI로 쓰는 부품만 넣기

프레임워크 없는 HTML이나 서버 템플릿에서는 CLI가 고른 부품만 담은 파일 두 개를 제품 폴더에 넣는다. Node 18 이상이 있어야 한다.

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

네 길의 전체 절차(글꼴, 밀도와 폭, 아티팩트, 검사)는 [`USING.md`](USING.md)에 있다.

## Tailwind와 함께 쓰기

Tailwind v4와 함께 쓴다. `@cherrie-labs/ui/tailwind.css`가 토큰을 `bg-surface`·`p-space-16` 같은 유틸리티로 잇고, 상태 별칭 변형 `cherrie-open:`을 더한다. Cherrie CSS는 `utilities`보다 앞 층에 있어서 유틸리티를 곁들이면 유틸리티가 이긴다.

```css
@layer theme, base, cherrie, components, utilities;

@import "tailwindcss";
@import "@cherrie-labs/ui/css";
@import "@cherrie-labs/ui/tailwind.css";
```

이름 대응과 별칭 변형 열아홉 개는 [`docs/tailwind.md`](docs/tailwind.md)에 있다.

## TypeScript

소스는 JavaScript와 JSDoc이고, 패키지가 타입 선언을 함께 낸다. `@cherrie-labs/ui/react`와 `@cherrie-labs/ui/headless`는 설정 없이 타입이 잡힌다. 변형 prop은 값의 합집합 타입이라 없는 값은 타입 오류다.

## 0.1에서 옮기기

0.1(Armatura)의 이름은 한 번에 바뀌었고 호환 층은 없다. `cherrie migrate`가 제품 코드의 `ui-` 클래스, 토큰 변수, `data-ui` 속성, `@layer armatura`, 전역 `Armatura`를 새 이름으로 바꾸고, 인자의 뜻이 그대로인 스크립트 호출(`Armatura.dialog.open(id)` → `Cherrie.get(id)?.open()`)을 옮긴다. 바뀔 목록을 먼저 보이고 확인받은 뒤 고친다.

```bash
npx @cherrie-labs/ui migrate src --dry-run     # 목록만 본다
npx @cherrie-labs/ui migrate src               # 확인받고 고친다
npx @cherrie-labs/ui update --from-armatura    # armatura/ 폴더의 파일을 cherrie/ 로 다시 받는다
```

이름 대응표와 순서는 [`USING.md`](USING.md) 「0.1에서 옮기기」에 있다.

## 판

판은 `v0.2.<N>` 꼴이다. PR이 병합될 때마다 N이 하나씩 오른다. 판 목록과 판마다 바뀐 내용은 [릴리스](https://github.com/cherrie-labs/cherrie-ui/releases)에 있다.

## 에이전트에게 맡길 때

문서 사이트 쪽 링크를 에이전트에게 주면 된다. 에이전트는 [`AGENTS.md`](AGENTS.md)의 순서대로 그 쪽의 짝 문서(에이전트용 마크다운)를 열고, 짝 문서 전체 목록은 [`llms.txt`](llms.txt)에 있다. 제품 저장소에서 계속 쓸 때는 아래 셋을 더 한다.

1. [`USING.md`](USING.md) 「AI 도구에 붙여 넣기」의 안내문을 Claude Code·Codex 같은 도구에 붙여 넣는다.
2. 그 도구가 CLI로 부품을 받는다. 규칙 요약 파일 `AGENTS.cherrie.md`도 `cherrie/` 폴더에 함께 들어온다.
3. 제품의 `AGENTS.md`(없으면 `CLAUDE.md`)가 그 파일을 가리키게 한다.

## 저장소 구조

| 자리 | 무엇 |
| --- | --- |
| `bin/`·`cli/` | CLI `cherrie` |
| `src/headless/` | 헤드리스 코어와 연결 층 |
| `src/css/`·`tokens.json` | 부품 CSS와 토큰의 원천 |
| `src/react/` | 디자인을 입힌 React 부품 |
| `dist/` | 한 파일 합본과 압축판, 부품별 압축 파일 `parts/`, Tailwind 연결 파일 `tailwind.css`, 규칙 요약 파일 |
| `components/` | 컴포넌트마다 `README.md`(언제 쓰나·마크업·하지 말 것)와 `preview.html` |
| `docs/` | 원칙(`principles.md`), 기초 규칙(`foundations/`), 헤드리스 층(`headless.md`), Tailwind(`tailwind.md`) |

만드는 명령과 고치는 순서는 [`docs/repository.md`](docs/repository.md)와 [`docs/maintaining.md`](docs/maintaining.md)에 있다.

## 라이선스

[MIT](LICENSE).
