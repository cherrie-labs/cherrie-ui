# 브라우저와 스크립트

Cherrie가 기대는 브라우저 기능과 `components/bundle.js`의 행동 규칙이다.

## 브라우저와 플랫폼 기능

웹(데스크톱·모바일 브라우저)만을 위한 시스템이다. 대상은 각 브라우저의 최신 판이고, 기준선은 **Safari 26**이다. **HTML·CSS가 할 수 있는 일은 스크립트로 하지 않는다.** 스크립트는 HTML·CSS에 없는 행동(키보드 이동, 검색·필터, 끌기, 표·차트·달력 그리기, 한국어 오류 문장)만 맡는다.

| 하는 일 | 쓰는 기능 | 컴포넌트 |
| --- | --- | --- |
| 화면을 막는 층, 뒤 문서 비활성, 포커스 가두기·복귀, Esc | `<dialog>` + `showModal()`, `::backdrop`, `html:has(dialog:modal)` 스크롤 잠금 | Dialog, Drawer, BottomSheet, CommandPalette, MobileNav 메뉴 |
| 떠 있는 상자, 바깥 누르기·Esc로 닫기 | `popover` 속성(`popovertarget`, `auto`·`manual`) | Popover, Menu, ContextMenu, HoverCard, OverflowList, Select 목록, 목록 상자, 날짜·시각 상자 |
| 기준 요소에 붙이기, 자리가 없으면 뒤집기 | CSS anchor positioning(`anchor-name`, `position-anchor`, `position-area`, `position-try-fallbacks`, `anchor-size()`) | 위와 같음 |
| 열림·닫힘 움직임 | `@starting-style`, `transition-behavior: allow-discrete`(`display`·`overlay`) | 떠 있는 층 전부 |
| 접고 펴기, 하나만 열기 | `<details name>`, `::details-content` | Accordion |
| 스크롤 가장자리 표시 | scroll-driven animation(`animation-timeline: scroll()`) | ScrollArea |
| 부모 상태에 따른 모양, 폭에 따른 배치 | `:has()`, 컨테이너 쿼리(`@container`) | 곳곳 |

- 최상위 층(top layer)에 뜨는 상자는 부모의 `overflow`·`z-index`에 잘리거나 가려지지 않는다. z-index 싸움을 하지 않는다.
- 모달이 열린 동안 바깥은 브라우저가 비활성으로 만든다. 그 위에 떠야 하는 토스트는 Toast가 맨 위 모달 안으로 옮겨 띄운다.
- 한 브라우저만 아직 모르는 기능은 폴리필 대신 작게 물러선다. CSS anchor positioning을 모르면 열 때 한 번 좌표로 두고, `animation-timeline`을 모르면 ScrollArea가 스크롤을 지켜 속성을 단다.

## 제품에 붙이는 법

1. `tokens.css`와 `components/bundle.css`를 차례로 불러오고, 앱 바깥 요소(대개 `body`)에 `class="cherrie-root"`를 단다. 움직임 줄이기와 한글 줄바꿈 규칙이 이 클래스 아래에서 돈다.
2. 제품 CSS의 맨 앞에서 층 순서를 선언한다: `@layer cherrie, product;` 이후 제품 스타일은 `@layer product { … }` 안이나 층 밖에 쓴다.
3. 테마는 루트 요소의 `data-theme`으로 고른다(`light`·`dark`). 속성이 없으면 시스템 설정(`prefers-color-scheme`)을 따른다. 한 테마로 고정하려면 속성을 단다.

## 행동(스크립트)

`components/bundle.js`는 프레임워크 없는 스크립트 하나이고, `window.Cherrie`를 만든다. 생김새는 CSS만으로 되고, 열고 닫기·키보드·포커스 같은 행동만 이 스크립트가 맡는다.

- 마크업에 `data-cherrie="<이름>"`을 달면 행동이 자동으로 붙는다. 나중에 들어온 요소에도 붙는다. 여는 단추는 `data-cherrie-open="<대상 id>"`, 닫는 단추는 `data-cherrie-close`다.
- 컴포넌트가 올리는 이벤트 이름은 `cherrie-<부품>:<사건>`이다(예: `cherrie-tabs:change`, `cherrie-dialog:open`, `cherrie-datatable:bulk`). 붙임표 이름(`cherrie-dialog-open`·`cherrie-dialog-close`)이나 접두 없는 이름(`date-input:change`·`calendar:change`)은 오르지 않는다. 옛 이름을 듣는 제품 코드는 `npx @cherrie-labs/ui migrate`가 고친다. 접두 없는 이름은 새 이름으로 바꾸고, `cherrie-dialog-open`·`cherrie-dialog-close`는 바꾸지 않고 `cherrie-dialog:open`·`:close`로 옮기라고 알린다.
- **기준 시각.** 「오늘」(Calendar·DateInput·DateRangeInput)과 상대 시각(Timestamp)은 기기 시계가 기본이다. 샘플·스크린샷처럼 시각을 고정하려면 `Cherrie.config({ now: "2026-12-04T14:00:00+09:00" })`(Date·밀리초·ISO 글자·함수) 또는 `<html data-cherrie-now="…">`를 준다. 부품 하나만이면 날짜 부품에 `data-today="2026-12-05"`, Timestamp에 `data-now="…"`(요소나 조상)를 단다. `Cherrie.now()`가 지금 쓰는 기준 시각을 돌려준다.
- **오류 문장 자리.** 모든 부품의 오류 문장(`cherrie-field__error`)은 필드 묶음 `cherrie-field`의 맨 끝, 도움말 아래에 붙는다. 부품이 입력 칸에 `setCustomValidity`로 오류를 걸면 `data-cherrie="field-validate"` 폼이 제출 때 그 오류를 알아본다.
- **상태 속성.** 디자인 CSS는 상태를 속성 하나로 읽는다. 브라우저 상태(`:checked`·`[open]`·`:disabled`·`:popover-open`)가 있으면 그것을, 없으면 ARIA(`aria-selected`·`aria-expanded`·`aria-busy` 같은 것)를, 둘 다 없으면 `data-*`를 읽는다. ARIA·브라우저 상태와 뜻이 같은 `data-*`는 읽지 않아서, 스크립트가 뜨기 전에도 화면이 맞게 칠해진다. ARIA에 짝이 없는 상태는 처음부터 `data-*`다. 닫는 중은 값 없는 `data-closing`, 키보드로 강조한 항목은 `data-highlighted`, 진행 단계는 값이 있는 `data-status="done"`(`current`·`error`·`streaming` 같은 값)이다. 동시에 참일 수 있는 상태는 속성을 나눈다(업로드 항목은 `data-status="error"`와 `data-closing`이 함께 붙는다). 불러오는 중은 `aria-busy="true"`다.
- 명령형으로도 부른다. `Cherrie.get(뿌리 요소 또는 id)`가 그 부품의 메서드 묶음을 돌려준다: `Cherrie.get('dlg').open()`, `Cherrie.get('toast-region').show({ tone: 'success', title: '저장했습니다' })`. 뿌리(`data-cherrie`가 달린 요소)가 아니거나 문서에 없으면 `null`이고, 아직 붙지 않은 뿌리면 그 자리에서 붙인다. 속성값만 바꾸고(`option.selected = true`) 사건을 내지 않았다면 `Cherrie.sync(요소)`로 그 부품이 문서를 다시 읽게 한다. Toast는 알림 영역(`<div class="cherrie-toast-region" data-cherrie="toast" id="toast-region"></div>`)을 쪽에 하나 둔다.
- React·Vue 같은 프레임워크를 쓰면 이 스크립트 대신 그 프레임워크의 접근성 라이브러리(Radix 등)를 쓰고, 클래스와 토큰만 가져가도 된다. 뼈대는 클래스와 토큰이고, 스크립트는 기본 살이다.
- 요소(또는 그 조상)가 문서에서 빠지면 연결 층이 그 요소의 부품을 떼어 정리하고(문서에 단 듣개와 감시를 모두 걷는다), 같은 요소가 다시 붙으면 마크업을 읽어 새로 붙인다. 같은 순간에 다른 자리로 옮겨진 요소는 정리하지 않고, 같은 순간에 붙었다 다시 빠진 요소에는 붙이지 않는다. 연결 층을 통째로 멈추려면 `Cherrie.stop()`이다. `data-cherrie` 없이 명령형으로 붙인 디자인 층 행동(차트 등)은 `Cherrie.onRemove(el, fn)`으로 정리 함수를 건다. `fn`이 함수를 돌려주면 같은 요소가 다시 붙을 때 그 함수를 부른다.
- **문법과 묶음.** JS는 ES2022 문법으로 쓴다(`var` 대신 `let`·`const`, 화살표 함수, 템플릿 문자열, `??`·`?.`). 근거: CSS가 기대는 `popover`·`@starting-style`·`::details-content`를 아는 브라우저(위 「브라우저와 플랫폼 기능」의 기준선 Safari 26)는 ES2022를 모두 안다. 모듈이 아니라 전역 스크립트(IIFE)로 묶는 것은 `file://`로 열기 위해서다. `python3 scripts/check_js_syntax.py`가 `var`가 다시 들어오면 실패시킨다.
