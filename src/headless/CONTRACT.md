# Cherrie 헤드리스 연결 층 계약

Cherrie 헤드리스는 세 겹이다. 코어(`core/`)는 부품마다 상태 기계와 속성 묶음을 낸다. DOM 효과 실행기(`dom/`)는 코어가 요청한 DOM 일을 한다. 연결 층(`vanilla/`, 다음 단계의 `react/`)은 둘을 이어 붙인다. 이 문서는 연결 층 하나를 새로 짓는 데 필요한 약속을 적는다. 타입은 [`core/contract.d.ts`](core/contract.d.ts) 한 파일에 있고, 이 문서와 타입이 다르면 타입이 맞다.

```
코어(상태 기계·속성 묶음·효과 요청)  ──props()/children()/takeEffects()──▶  연결 층  ──resolve(ref)·send()──▶  DOM 효과 실행기
                     ▲                                                  │
                     └──────────────── send(event) ◀── 표준 이벤트 처리기 ┘
```

## 연결 층이 하는 일

연결 층에는 부품 이름으로 갈라지는 분기가 없다. 부품마다 다른 것은 모두 부품 명세(`ComponentSpec`)의 자료에서 온다. 연결 층이 하는 일은 셋이다.

1. 코어를 구독해, 바뀔 때마다 부위마다 `props(part, key)`를 요소에 다시 옮겨 적는다. `children(part)`가 배열이면 그 부위의 자식을 VNode로 맞춘다. 여러 개 부위(`many`)는 항목마다 `children(part, key)`를 묻는다.
2. 속성 묶음의 표준 이벤트 이름을 프레임워크 꼴로 바꿔 단다.
3. 코어가 부위 이름으로 부르는 요소(`Ref`)를 실제 요소로 바꿔 효과 실행기에 넘긴다.

한 요소가 부위 둘을 맡을 수 있다. 한 부품 안에서는 상자를 못 찾으면 뿌리가 상자이고, 머리의 X 단추는 닫는 단추이기도 하다. 부품 둘이 한 요소를 맡기도 한다. 메뉴 항목(`role="menuitem"`)이 `data-cherrie-open`으로 대화상자를 여는 단추이기도 한 경우다.

- 연결 층은 요소마다 맡은 쪽(붙은 부품 하나)별로 묶음을 따로 보관하고, 적을 때 합친다. 한 부품 안의 부위 둘은 먼저 하나로 합친 뒤 그 부품의 몫으로 넣는다.
- 속성은 나중에 붙은 쪽, 같은 부품 안에서는 뒤의 부위가 이긴다(`undefined`는 이기지 않는다).
- 같은 이벤트의 처리기는 모두 붙은 차례로 부른다. 처리기에 넘기는 `info`는 맡은 쪽마다 따로 계산한다.
- 떼면 자기 몫만 빠진다. 자기가 적은 속성 가운데 남은 쪽이 아무도 적지 않는 것만 처음 값으로 되돌린다.

옮겨 적은 뒤에 `takeEffects()`로 효과를 꺼내 실행기에 넘긴다. 속성이 먼저, 효과가 나중이다. 나가는 움직임은 `data-closing`이 붙은 뒤에야 기다릴 수 있고, 초점은 요소가 보인 뒤에야 옮길 수 있기 때문이다.

## 부품 명세

코어는 부품마다 `ComponentSpec`을 낸다(`core/index.js`의 `specs`).

| 필드 | 뜻 |
| --- | --- |
| `name` | 붙는 이름. 바닐라에서는 `data-cherrie` 값, 이벤트 이름 `cherrie-<name>:select`의 가운데 |
| `parts` | 부위 이름 → `PartSpec`(찾기, 만들어 넣기, 항목 읽기) |
| `options` | 옵션 이름 → `ReadSpec`. 바닐라는 마크업에서 읽고, React는 같은 이름의 prop으로 받는다(prop이 없으면 그린 문서에서 같은 규칙으로 읽는다). 제어 값과 이름이 같은 옵션(Dialog의 `open`)은 prop이 아니라 문서에서만 읽는다 |
| `controls` | 바깥에서 제어할 수 있는 값 이름 → `{ get(state), set(value) → 사건 }`. 상태 모양을 모르는 연결 층이 값을 읽고 바꾼다. React는 `<이름>`·`default<이름>`·`on<이름>Change`, Vue는 `v-model:<이름>`으로 받는다. 지금은 Dialog·Drawer `open`, Menu `open`, Combobox `open`·`value` |
| `create(init)` | 상태 기계(`Machine`)를 만든다 |

### 부위 찾기(바닐라)

`PartSpec.find`의 목록을 위에서부터 시도해 처음 찾은 것을 쓴다. 클래스는 한 번도 읽지 않는다.

| 찾기 | 뜻 |
| --- | --- |
| `{ self: true }` | 뿌리(`data-cherrie`가 달린 요소) |
| `{ role: [...] }` | 그 role을 단 자손 |
| `{ native: "select" }` | 네이티브 요소. 태그와 속성 조건만 쓴 선택자 |
| `{ attr: "data-cherrie-close" }` | 그 속성을 단 자손(Q9 속성) |
| `{ idref: "aria-controls" }` | 뿌리의 그 속성이 가리키는 id의 요소 |
| `{ opener: "data-cherrie-open" }` | 문서 어디서든 그 속성 값이 뿌리 id와 같은 요소 |
| `{ part: true }` | `[data-cherrie-part="<부위 이름>"]`. 목록에 없으면 맨 끝에 있다고 본다 |

`within`이 있으면 그 부위 안에서만 찾는다. 안쪽에 붙은 다른 부품이 같은 찾기로 가져가는 요소는 바깥 부품이 가져가지 않는다(대화상자 안 대화상자의 닫기 단추).

`generate`가 있는 부위를 찾지 못하면 연결 층이 만들어 넣는다. 자리는 `near` 부위에서 `up` 단계 올라간 요소를 기준으로 `append`·`prepend`·`before`·`after`다. `near` 부위가 없으면 `fallback`의 자리를 차례로 본다. 서랍의 돌아가기 단추는 제목의 부모, 머리(`data-cherrie-part="head"`), 상자 차례다. `props(part)`가 `null`이면 그 부위는 지금 없어야 하므로 만든 요소를 뺀다. 만든 요소에는 코어가 `data-cherrie-part`를 단다. 클래스는 디자인 묶음이 `decorate` 갈고리로 단다(아래 「디자인 묶음과의 경계」).

React 연결 층은 찾기를 쓰지 않는다. 부위는 부품 컴포넌트(`<Dialog.Panel>` 등)가 렌더하고 ref로 등록한다. 찾기 표는 바닐라 마크업의 약속이다.

요소를 직접 그리는 연결 층(React·Vue)을 위해 `PartSpec`에 두 칸이 있다. 바닐라는 읽지 않는다.

- `tag`: 부위 컴포넌트의 기본 태그(`<Dialog.Root>`는 `dialog`, `<Menu.Root>`는 `button`). 작성자가 `as`로 바꿀 수 있다.
- `also`: 이 부위의 요소가 함께 맡는 부위. 머리의 X 단추(`close`)는 닫는 단추(`closer`)이기도 하다. 바닐라 마크업은 두 표시를 다 달고, 부위 컴포넌트는 두 묶음을 합쳐 단다.

### 항목과 옵션 읽기

`many: true` 부위(메뉴 항목, `<select>`의 `<option>`)는 항목마다 `read`의 필드를 읽어 `ItemData`(`{ key, ...필드 }`)로 넘긴다. `key`는 연결 층이 정하고 요소가 남아 있는 동안 바뀌지 않는다. 옵션도 같은 `ReadSpec`으로 읽는다.

| `ReadSpec` | 뜻 |
| --- | --- |
| `attr` | 속성 값. `equals`가 있으면 같은지(참·거짓), `present`면 있는지 |
| `prop` | DOM 프로퍼티(`disabled`, `readOnly`, `value`) |
| `text` | 글자 내용(앞뒤 공백 뺌) |
| `ancestor` | 가장 가까운 그 태그 조상에서 읽기 |
| `part` | 다른 부위에서 읽기(옵션 전용) |
| `any` | 차례로 읽어 처음 참인 값 |
| `number`, `default` | 수로 바꾸기, 비었을 때의 값 |
| `propType` | 요소를 그리는 연결 층 prop의 타입(TypeScript 꼴). 읽은 값 말고도 받는 꼴이 있을 때(Timestamp `now`: `"Date \| string"`). 생성 타입이 이것을 쓴다 |
| `internal` | 연결 층·그리기가 적는 안쪽 값(Chart의 `count`·`drawn`). 공개 prop이 아니고 늘 문서에서 읽는다 |
| `fact` | 브라우저 상태가 원천인 옵션(ChatPanel 창의 `hidden`). 요소를 그리는 연결 층에서 공급자 prop은 처음 값만 정하고, 붙은 뒤로는 문서에서 읽는다. 연결 층은 뿌리의 옵션 속성을 지켜보다 바뀌면 다시 읽는다 |

문서가 바뀌면 연결 층은 다시 읽고, 달라졌을 때만 `{ type: "$items", part, items }`와 `{ type: "$options", options }`를 보낸다. 같은 값을 다시 보내지 않아야 코어가 쓴 속성(`aria-checked` 등)을 다시 읽는 고리가 생기지 않는다.

**원천은 마크업과 브라우저다.** 사람이(앱이) 쓴 ARIA와 브라우저의 상태가 코어 상태보다 앞선다. 코어는 `$items`·`$options`로 받은 값을 그대로 받아들이고, 같이 내는 `data-*`를 맞춘다. 코어가 고른 결과는 묶음으로 먼저 마크업에 적히므로 다시 읽어도 같은 값이 돌아온다.

| 부품 | 원천으로 읽는 것 |
| --- | --- |
| Dialog·Drawer | `<dialog>`의 `open`(앱이 `showModal()`·`close()`를 직접 불러도, 마크업이 처음부터 `open`이어도 따른다), 뿌리나 상자의 `role="alertdialog"` |
| Menu | 항목의 `aria-checked`, `disabled`·`aria-disabled`, `role` |
| Combobox | 입력 칸의 `disabled`·`readOnly`·`aria-invalid`, 옵션 원천 `<option>` 목록과 `selected`(바뀌면 고른 값도 따른다) |

연결 층이 지켜보는 속성 이름은 명세에서 모은다. 찾기의 `role`·`attr`·`idref`·`opener`, 늘 붙는 `data-cherrie-part`, `read`·`options`가 보는 속성이다. 연결 층 자신은 `data-cherrie`와 `id`만 안다.

## 상태 기계

```ts
interface Machine {
  getState(): unknown;
  subscribe(listener: () => void): () => void;
  send(event: MachineEvent): void;
  props(part: string, key?: string): PropBundle | null;
  children(part: string, key?: string): Array<VNode | string> | undefined;
  takeEffects(): Effect[];
  takeRequests(): Array<{ name: string; value: unknown }>;   // 제어 값 요청
  api: Record<string, Function>;   // open, close, setOptions …
  connect(): () => void;           // 붙일 때 부르고, 돌려받은 함수로 뗀다
  destroy(): void;
}
```

- `subscribe`의 듣개는 상태가 바뀌거나 효과가 쌓이면 불린다. 인자는 없다. React는 `useSyncExternalStore(subscribe, getState)`로 쓴다. `getState()`는 바뀔 때마다 새 객체이고, 안 바뀌면 같은 객체다.
- `send` 도중에 다시 들어온 사건은 지금 전이가 끝난 뒤 차례로 처리한다.
- 같은 값 사건은 같은 상태를 돌려준다. 전이가 겉 칸이 모두 같은 새 객체를 내면 틀(`createMachine`)이 옛 상태를 그대로 둔다. 그래서 연결 층이 맞추기를 되풀이해도 다시 그리기가 돌지 않는다.
- 전이 함수는 순수하다. 상태 밖의 기록(서랍 쌓임)은 상태가 바뀐 뒤 `after(prev, next, send)`에서 맞춘다. 제어 값 관문이 전이를 버릴 수 있어야 하기 때문이다.
- `init`(`MachineInit`)은 `name`, `options`, `ids`(작성자가 적은 부위 id), `items`(모음 부위의 첫 항목), `label`(뿌리의 이름: `aria-labelledby`가 가리키는 글자, 없으면 `aria-label`), `shared`, `idBase`다.
- `idBase`는 코어가 짓는 이름(대화상자 쌓임 id, 메뉴·목록 상자 id, anchor 이름)의 접두다. 있으면 모듈 전역 번호 대신 `<idBase>-<이름>`으로 짓는다. 서버에서 그린 HTML과 수화한 것이 같은 이름이어야 하는 React 연결 층이 `useId()`로 지어 준다. 바닐라는 주지 않는다. CSS 이름에 들어가므로 영문자·숫자·`-`·`_`만 쓴다.
- 연결 층은 뿌리의 이름이 바뀌면 `{ type: "$label", label }`을 보낸다. React는 제목이 그려진 뒤에야 이름을 알기 때문이다(서랍 쌓임의 「← 아래 단 제목」이 쓴다).
- `shared(key, make)`는 연결 층 하나(바닐라 `start()` 한 번, React Provider 하나)가 나눠 주는 공유 저장소다. 부품끼리 나누는 기록은 모듈 전역이 아니라 여기에 둔다. 지금 쓰는 키는 서랍 쌓임 `"cherrie:drawer-stack"` 하나다. 주지 않으면 기계 하나만의 저장소를 쓴다.
- `create`는 바깥을 건드리지 않는다. 공유 저장소 구독은 `connect()`에서 한다. 연결 층은 붙일 때(바닐라 mount, React `useEffect`) 부르고, 뗄 때 돌려받은 함수를 부른다. 그 함수는 여러 번 불러도 한 번만 돈다. 만들고 버린 기계(React StrictMode)는 아무것도 구독하지 않는다.
- 제어 값은 요청-승인이다. 연결 층이 `{ type: "$controlled", name, on: true }`로 「바깥이 이 값을 쥔다」고 알리면, 그 값을 바꾸는 사용자 조작(여는 단추, 닫기, Esc, 바깥 누르기, 고르기)은 상태도 효과도 바꾸지 않고 요청 `{ name, value }`만 쌓는다. 연결 층은 `takeRequests()`로 꺼내 `on<이름>Change(value)`를 부르고, 부모가 값을 바꾸면 `{ type: "$control", name, value }`로 보낸다. `$` 사건과 명세가 `facts`로 적은 사건(대화상자의 `native-close`, 메뉴 popover의 `toggle`)은 브라우저가 이미 한 일이라 관문을 지나지 않는다. 이때 연결 층이 부모에게 알리고, 부모가 받아들이지 않으면 부모 값으로 되돌린다. `ControlSpec.keep`이 있는 값(Combobox `value`·`open`)은 전이를 통째로 버리지 않고 그 값만 되돌린다(치는 글자는 남는다). `ControlSpec.normalize`는 바깥 값을 코어 꼴로 바꾼다(Combobox `value`의 `null`은 「값 없음」 `""`, 숫자는 글자).
- `props()`·`children()`은 상태만 읽는다. 쌓임 자리처럼 바깥에서 온 값은 사건(`stack`)으로 상태에 담은 뒤 읽는다.
- `destroy`는 여러 번 불러도 된다. 남은 연결도 끊는다.

## 속성 묶음

```ts
interface PropBundle {
  attrs: Record<string, string | number | boolean | null | undefined>;
  on: Partial<Record<EventName, (event, info) => void>>;
  style?: Record<string, string | null>;
}
```

### 속성 값

| 값 | 연결 층이 할 일 |
| --- | --- |
| 문자열·숫자 | 그 값으로 적는다 |
| `true` | 값 없는 속성으로 적는다(`data-open=""`). React는 `true`를 `"true"`로 렌더하므로 `""`로 바꿔 넘긴다 |
| `false`, `null` | 속성을 지운다 |
| `undefined` | 건드리지 않는다. 작성자가 적은 값을 그대로 둔다 |

`value`는 속성이 아니라 요소의 값(property)이다. 바닐라는 `el.value`가 다를 때만 적는다. React는 제어되는 값으로 넘기고 `input` 처리기를 `onChange`에 단다.

`attrs`에 `class`는 없다. 상태는 상태 사전대로 ARIA·브라우저 속성과, 그와 같은 뜻의 값 없는 `data-*`를 한 묶음에서 함께 낸다(`aria-expanded="true"`와 `data-expanded`). 코어는 ARIA 참·거짓을 `"true"`·`"false"`로 적는다.

### style

동작에 꼭 필요한 모양만 담는다. 화면 낭독기 전용 숨김, anchor positioning 이름(`anchor-name`, `position-anchor`), 서랍 쌓임 깊이(`--_depth`)다. 키는 CSS 속성 이름 그대로(케밥)다. React는 사용자 정의 속성(`--`)을 그대로 두고 나머지를 낙타 꼴(`anchorName`)로 바꾼다.

### 이벤트 이름

코어는 표준 DOM 이벤트 이름으로만 낸다: `click`, `keydown`, `pointerdown`, `mousedown`, `mousemove`, `focusin`, `focusout`, `input`, `submit`, `toggle`, `cancel`, `close`.

| 표준 이름 | 바닐라 | React |
| --- | --- | --- |
| `click`, `keydown`, `pointerdown`, `mousedown`, `mousemove` | 그대로 | `onClick` 등 낙타 꼴 |
| `focusin`, `focusout` | 그대로 | `onFocus`, `onBlur`(React는 이 둘을 focusin·focusout으로 위임한다) |
| `input` | 그대로 | `onChange` |
| `submit`(form) | 그대로 | `onSubmit` |
| `toggle`(popover), `cancel`·`close`(dialog) | 그대로 | `onToggle`, `onCancel`, `onClose` |

처리기는 `(event, info)`를 받는다. 코어는 `event`에서 `key`, `isComposing`, `keyCode`, `shiftKey`, `detail`, `newState`, `preventDefault()`, `stopPropagation()`만 읽는다. 요소를 봐야 아는 사실은 연결 층이 모든 이벤트에 같은 방법으로 `info`에 채운다.

| `info` | 뜻 |
| --- | --- |
| `self` | 이벤트 대상이 듣개를 단 요소 자신인가(막 누르기) |
| `relatedInside` | `relatedTarget`이 뿌리 안인가(초점이 부품 밖으로 나갔나) |
| `targetParts` | 대상에서 듣개를 단 요소까지 올라가며 만난 부위 이름(가까운 것부터) |
| `value` | 대상의 `value` |

## VNode(연결 층이 만들어 넣는 내용)

목록 상자의 옵션, 돌아가기 단추의 아이콘과 글자처럼 코어가 모양을 정해 연결 층이 만들어 넣는 내용이다.

```ts
interface VNode { tag: string; key?: string; attrs?; style?; on?; children?: Array<VNode | string> }
```

- `tag`가 `svg`면 SVG 이름공간으로 만든다.
- `key`가 같은 요소는 다시 쓴다. 마우스가 가리키던 옵션이 다시 그려도 같은 요소로 남는다.
- `children`이 `undefined`면 그 요소의 자식을 건드리지 않는다. 아이콘 자리(`svg[data-icon]`)가 이렇다. 안의 그림은 디자인 묶음이 채운다.
- React는 VNode를 `createElement`로 그대로 렌더한다. 부품별 코드가 필요 없다.

## 요소 참조

코어는 요소를 쥐지 않는다. `Ref`(`{ $part, key? }`)로 부른다.

- `key`가 없으면 그 부위의 요소(모음 부위면 전부).
- 모음 부위에서 `key`는 항목 열쇠.
- 모음이 아닌 부위에서 `key`는 그 부위가 그린 VNode 안 요소의 `id`(목록 상자 옵션).

바닐라는 찾아 둔 요소와 만든 요소로 바꾼다. React는 부위 컴포넌트가 ref 콜백으로 등록한 요소로 바꾼다.

## 효과

DOM이 필요한 일은 코어가 효과로 요청하고 `dom/effects.js`의 `createEffectRunner({ resolve, send })`가 한다. 실행기는 효과의 종류로만 갈라지고 부품을 모른다. 바닐라·React·나중의 Vue·Svelte가 같은 실행기를 쓴다.

| 효과 | 실행기가 하는 일 |
| --- | --- |
| `focus` | 초점. `onlyIfFocusIn`이 있으면 지금 초점이 그 부위 안(또는 `orBody`면 body)일 때만 |
| `focus-initial` | 규칙(`autofocus`, `tabbable`, `ref`)을 차례로 보고 첫 요소에 초점. 없으면 `fallback`에 `tabindex="-1"`을 달고 초점(`preventScroll`은 이때만) |
| `show-modal`, `close-modal` | `<dialog>`의 `showModal()`·`close()` |
| `show-popover`, `hide-popover` | `showPopover()`·`hidePopover()` |
| `exit` | CSS 나가는 움직임의 `animationend`(없으면 600ms, 움직임 줄이기면 바로)를 기다렸다가 `then`을 코어에 보낸다 |
| `scroll-top`, `scroll-into-view` | 스크롤 맞추기 |
| `position` | anchor positioning이 없는 브라우저에서만 기준 요소 아래(자리가 없으면 위)에 둔다 |
| `announce` | 알림 칸의 글자를 비웠다가 다시 적는다(같은 문장도 다시 읽힌다) |
| `emit` | 이벤트를 낸다(`native`면 `Event`, 아니면 `CustomEvent`). `cancelable`이면 막혔을 때 `otherwise`, 아니면 `then`을 보낸다. `detail`의 최상위 `Ref`는 요소로 바꾼다 |
| `timer`, `cancel-timer` | 이름 붙은 타이머 |
| `clipboard` | `text`(또는 `from` 요소의 글자를 줄 단위로 읽은 것: 블록 자식 줄마다 `textContent`를 `"\n"`으로 잇고 빈 줄도 남긴다)를 클립보드에 쓴다(`navigator.clipboard.writeText`, `timeout`이 있으면 그 안에). 되면 `then`, 안 되거나 클립보드가 없으면 `otherwise`를 보낸다 |
| `select-text` | `target` 요소의 글자를 모두 고른다 |
| `fill` | `target`(입력 칸)에 `value`를 넣고 `input` 이벤트를 내고 초점을 준다 |
| `request-submit` | `target`(form)의 `requestSubmit()` |
| `remember-focus` | 지금 초점이 있는 요소를 `id`로 기억한다(문서 몸통이면 기억하지 않는다) |
| `restore-focus` | `prefer`가 있으면 그리로, 없으면 같은 `id`로 기억한 요소로 초점을 돌리고 기억을 지운다 |
| `autosize` | `target`(글 칸)의 높이를 글에 맞춘다 |
| `scroll-end` | `target`을 끝(맨 아래)으로 넘긴다. `smooth`면 부드럽게, 움직임 줄이기면 바로 |
| `observe-overflow` | `target`의 크기·스크롤 치수를 사건 `then`으로 보낸다(처음·넘길 때·크기가 바뀔 때, `children`이면 자식의 크기가 바뀔 때도(자식이 바뀌면 새 자식을 다시 본다), `content`면 안에 요소·글자가 더해질 때). 같은 `id`로 다시 걸면 앞 감시를 끊는다. 실행기가 없어질 때 모두 끊는다 |
| `unobserve` | `id` 감시를 끊는다 |

모르는 효과를 받으면 실행기는 오류를 던진다. 코어와 실행기의 판이 어긋났다는 뜻이기 때문이다.

React에서 `emit`은 DOM 이벤트로 내도 되고, 연결 층이 `cherrie-<name>:<event>`를 `on<Event>` prop 호출로 바꿔도 된다. 바꾸는 규칙은 이름에서 기계적으로 나오므로 부품별 코드가 아니다.

## 부품별 약속

### Dialog·Drawer

- 위험 확인은 뿌리(`<dialog>`)나 상자의 `role="alertdialog"`로 안다. 첫 초점은 `data-autofocus` → 취소 부위(`data-cherrie-part="cancel"`) → 상자 자체 순이다. 취소 부위가 없으면 어떤 단추에도 초점을 주지 않는다. 위험 단추의 클래스(`cherrie-btn--danger`)와 `data-cherrie-close`가 달렸는지, 단추의 자리는 읽지 않는다. 지금 스크립트는 그 클래스가 있는 `role="dialog"`도 위험 확인으로 보지만, 헤드리스에서는 `role="alertdialog"`를 달아야 한다.
- 앱이 `showModal()`로 직접 열면 코어가 열림을 따라잡고 첫 초점 규칙, 쌓임, `cherrie-<이름>:open`을 같게 한다. 따라잡기 전에 온 Esc는 막지 않는다.
- 서랍의 돌아가기 단추는 제목이 없으면(`aria-label`로 이름을 단 서랍) 머리, 그것도 없으면 상자 맨 앞에 둔다.

### Timestamp·Stat·MetadataList·Timer(7단계 data 묶음)

- Timestamp 글자는 붙은 뒤(`connect`)에 처음 센다. 서버 그리기와 수화 첫 그림에서는 빈 `<time datetime>`이다. 기준 시각은 옵션 `now`(조상 `data-now`, 없으면 `<html data-cherrie-now>`), 없으면 지금이다. 꼴 옵션 이름은 React `style`과 겹치지 않게 `format`(마크업은 그대로 `data-style`)이다.
- Stat은 숫자 묶음의 꼴을 조상 `[data-format]`에서 읽는다(지금 스크립트는 `.cherrie-stat-group` 클래스에서 읽었다). 칸으로 나눈 글자는 `aria-hidden`, 읽히는 글자는 `sr` 부위 하나다.
- MetadataList 복사 단추의 이름(`aria-label`)은 작성자 것이 원천이라 복사한 동안에도 바꾸지 않는다. 「복사했습니다.」는 목록 뒤 알림 칸(`live`)만 읽는다. 작성자가 이름을 주지 않았을 때만 「값 복사」를 단다. 복사한 1.5초 동안은 값 없는 `data-copied`와 check 아이콘이다.
- Timer는 시각을 `clockSource.now()`에서 읽고 250ms마다 다시 센다. 토글 단추는 `aria-pressed`와 `data-pressed`를 함께 바꾼다.
- CodeBlock 코어는 복사와 펼치기만 한다. 줄 나누기·칠하기·머리줄·펼칠 만큼 긴지 재기는 디자인 층이 맡는다(바닐라 `src/js/code-block.js`, React `src/design/code-lines.js`). 그리기가 조작부에 `data-cherrie-part`(`copy`·`copy-label`·`status`·`expand`·`expand-label`)를 달고, 길다고 재면 뿌리에 `data-collapsible`을 단다(옵션 `collapsible`). 복사는 코드 칸(`pre`)의 보이는 글자를 쓴다. 옛 스크립트의 원문과 같은 글자다(diff 기호 칸 포함).
- Chat 코어는 목록 따라가기와 메시지 단추만 한다. 메시지를 짓고 붙이는 일(`Cherrie.chat.append`·`typing`, React 상태)은 디자인 층이 맡고, 그리기가 메시지·글 칸·다시 보내기에 `data-cherrie-part`(`message`·`text`·`retry`)를 단다. 메시지 단추(근거·다시 보내기·복사)는 그 이름표로 자기를 품은 메시지를 찾아 사건에 넘긴다. 바닥에서 48px 안을 보고 있으면 새 내용이 올 때 끝으로 따라가고, 아니면 「새 메시지」 단추만 띄운다. 복사가 되면 1.5초 동안 단추에 `data-copied`와 check 아이콘을 달고 목록 뒤 알림 칸에 「복사했습니다.」를 쓴다. 단추 이름(`aria-label`)은 작성자 것 그대로 둔다(MetadataList 와 같은 규칙).
- Composer 코어는 Enter 보내기(Shift+Enter·한글 조합 중에는 보내지 않는다), 빈 칸·꺼짐·흘러나오는 중의 보내기 막기, 멈추기, 높이 늘리기를 한다. `cherrie-composer:send`는 취소할 수 있고, 취소하지 않으면 칸을 비운다. 흘러나오기가 시작되면 보내기 단추를 끄고, 그 뒤 글을 치면 다시 켠다(보내기 자체는 흘러나오는 동안 막힌다). 흘러나오는 중은 React `streaming` prop, 바닐라 `data-status="streaming"` 또는 `setStreaming()`으로 준다.
- ChatPanel 코어는 모달이 아닌 대화창의 열고 닫기를 한다. 열면 쓰는 칸에 초점을 두고 목록 끝으로 넘긴다. 창 안의 Esc·닫기 단추는 나가는 움직임 뒤 숨기고 초점을 여는 단추로, 여는 단추가 없으면 열 때 초점이 있던 요소로 돌린다. 창 밖의 Esc 는 닫지 않는다. 제안 단추는 그 글을 쓰는 칸에 채우고 폼을 제출한다(`fill`·`request-submit`).
- Chart 코어는 범례 켜고 끄기와 키보드로 값 훑기만 한다. 축·막대·선·툴팁·표는 디자인 층(바닐라 `src/js/chart.js`)이 그리고, 범례 단추에 `data-cherrie-part="legend-item"`·`data-key`, 그림 칸에 `data-cherrie-part="plot"`·`data-count`(훑을 수 있는 점 수), 뿌리에 그릴 때마다 새 `data-chart-id`를 단다. 코어는 범례 단추에 `aria-pressed`·`data-pressed`, 마지막 하나에 `aria-disabled`를 적고 `cherrie-chart:series { hidden }`·`cherrie-chart:active { index, key }`를 낸다. 그리기는 그 사건으로 다시 그리고 툴팁을 띄우며, 가리킨 점은 API `point(i)`·`clear()`로 알린다. `data-chart-id`가 바뀌면 꺼 둔 계열과 훑던 점을 비운다.
- Mermaid 코어는 보기 탭, 확대·축소, 원문 복사만 한다. 그림은 디자인 층(바닐라 `src/js/mermaid.js`: Armatura 렌더 또는 mermaid 라이브러리)이 그리고 조작부에 `data-cherrie-part`(`tablist`·`tab`·`zoom-out`·`zoom-in`·`fit`·`zoom-label`·`viewport`·`source`·`copy`·`status`)를 단다. 탭은 `data-mermaid-view`로 보기를 밝힌다. 코어는 뿌리에 `data-view`·`data-zoom`을 적고 `cherrie-mermaid:view { view }`·`zoom { zoom }`·`fit`을 낸다. 맞추기 배율은 칸 너비를 재야 하므로 그리기가 셈해 `data-zoom`에 적고, 코어는 그 값을 옵션으로 읽는다. 복사는 원문 칸의 글자를 쓰고, 못 하면 원문 탭으로 바꿔 골라 둔다. 복사하지 못했을 때 check 아이콘을 띄우지 않는다(옛 스크립트는 띄웠다).
- DataTable 코어는 정렬·검색·거르기·선택·펼침·쪽 상태와 행 사이 키 이동만 한다. 행을 옮기지 않는다. 행 자료(열마다 보이는 글자와 정렬값 `{ key, cells: { 열: { text, value } } }`)는 그리기가 API `sync`·`setRows`로 주고, 코어는 거르고 찾고 정렬한 행 차례와 지금 쪽의 범위를 셈해 상태가 바뀔 때마다 `cherrie-datatable:view { ready, keys, order, from, to, total, page, pages, size, loading, q, expanded, selected, current, part, reason }`를 낸다. 처음 붙으면 `ready: false` 뷰로 자료를 달라고 한다. 바닐라 그리기(`src/js/datatable-draw.js`)와 React 앱이 그 `keys` 차례대로 행을 놓고, 쪽 넘김·빈 행·불러오는 중 행·좁은 폭 자리·열 폭 잠금을 그린다. 서버 모드(`data-mode="server"`)의 정렬·쪽당 개수·쪽 이동은 `part: "foot"`(쪽 넘김만 다시), 검색·거르기는 사건만 낸다. 제어 값은 `sort`(`"name"`·`"-name"`·`""`), `selected`·`expanded`(행 key 배열, 같은 내용이면 같은 참조), `page`(쪽만 옮기는 조작은 통째로 버리고, 정렬·거르기는 받고 쪽만 되돌린다), `search`(적용된 검색어. 칸에 친 글자는 150ms 뒤 적용될 때 요청이 되고, 거부하면 칸 글자만 남는다), `pageSize`(쪽당 개수)다. 옵션 `search`·`pageSize`는 제어 값과 이름이 같아 마크업(검색 칸 value, 뿌리 `data-size`)에서만 읽는다. 쪽당 개수의 공개 prop 은 제어 값 `pageSize`·`defaultPageSize` 하나다(옵션 prop `size`는 없다). 행을 받기 전에 맞춘 쪽당 개수는 마크업 `data-size`와 같아 서버 모드의 `page` 사건도, 알림도 내지 않는다. 알림 칸은 옛 스크립트처럼 비웠다가 30ms 뒤에 적는다. 도구 막대·일괄 막대는 바닐라 마크업에 `data-cherrie-part`(`toolbar`·`bulk`)를 단다.

### Combobox(비동기)

- `cherrie-combobox:query`의 `detail`은 `{ q, id }`다. `id`는 요청마다 하나씩 는다.
- 응답은 `setOptions(list, meta)`로 준다. `meta`에 `{ id }`나 `{ q }`를 주면 마지막 요청과 같을 때만 받고, 늦게 온 옛 응답은 버린다. `meta`가 없으면 늘 받는다(지금 스크립트와 같다).
- 기다리는 동안 칸을 떠나면 그 요청을 버린다. 불러오는 중(`aria-busy`)을 끄고, 다음에 열 때 다시 요청한다.
- 한글 조합 중인 키(`isComposing`, Safari는 `keyCode` 229)는 고르기·이동에 쓰지 않는다.

## 계약 변경 기록

| 판 | 바뀐 것 | 소비자가 할 일 |
| --- | --- | --- |
| 3단계 검토 반영 | `Machine.connect()` 추가. 서랍 쌓임 구독이 만들 때에서 붙일 때로 옮겼다 | 연결 층은 붙일 때 `connect()`, 뗄 때 돌려받은 함수 |
| 3단계 검토 반영 | `MachineInit.shared` 추가. 모듈 전역 `drawerStack` 삭제 | 연결 층 하나마다 저장소 하나를 만들어 `create`에 넘긴다 |
| 3단계 검토 반영 | `GenerateSpec.fallback` 추가 | 만들어 넣는 자리를 차례로 찾는다 |
| 3단계 검토 반영 | 한 요소를 여러 부품이 맡으면 맡은 쪽별로 보관·합치기·떼기 | 연결 층의 적기·떼기에 맡은 쪽을 넘긴다 |
| 3단계 검토 반영 | Dialog 옵션 `open`, `alert`가 상자의 role도 읽음. 상태 `stackRev` → `pos` | 없음(명세 자료로 온다) |
| 3단계 검토 반영 | Menu `$items`의 `checked`를 그대로 받음 | 없음 |
| 3단계 검토 반영 | Combobox `query` detail에 `id`, `setOptions(list, meta)`, `$items`(옵션 원천) 처리 | 응답 짝짓기를 쓰려면 `meta`를 넘긴다 |
| 2단계 검토 반영 | Dialog 부위 `cancel` 추가. alertdialog의 첫 초점이 「발의 첫 닫는 단추」에서 「`data-autofocus` → `cancel` 부위 → 상자 자체」로 바뀜 | 위험 확인 대화상자의 취소 단추에 `data-cherrie-part="cancel"`을 단다. 없으면 초점이 상자로 간다 |
| 7단계 data 묶음 | `Machine.children(part, key?)`: 여러 개 부위는 항목마다 자식을 준다(복사 단추의 아이콘, 타이머 글자 칸) | 연결 층은 `many` 부위의 항목마다 `key`를 넘겨 묻는다. 한 개 부위는 그대로 |
| 7단계 data 묶음 | 효과 `clipboard` 추가 | DOM 실행기가 `text`를 클립보드에 쓰고 `then`·`otherwise`를 보낸다 |
| 7단계 data 묶음(CodeBlock) | `clipboard`에 `from`(요소의 줄 글자), 효과 `select-text` 추가 | DOM 실행기가 `from` 요소의 글자를 줄 단위로 읽어 쓰고(빈 줄을 버리는 `innerText`는 쓰지 않는다), `select-text`는 그 요소의 글자를 고른다 |
| 7단계 Composer | 표준 이벤트 `submit` 추가(React `onSubmit`). 중립 이벤트에 `keyCode`·`shiftKey` 추가 | React 연결 층이 넘긴다(바닐라·Vue 는 브라우저 이벤트를 그대로 넘겨 이미 있다). React 에서 Combobox 의 keyCode 229 검사가 이제 동작한다 |
| 7단계 Chat | `Ref`에 `closest`·`inner`(그 요소를 품은 부위·그 안의 부위, `data-cherrie-part`로 찾는다), emit detail 의 `text`(요소 대신 보이는 글자), 효과 `fill`·`request-submit` 추가 | DOM 실행기가 효과의 참조를 풀 때 따른다. 디자인 그리기는 메시지·글 칸에 부위 이름표를 단다 |
| 7단계 넘침 감시 | 효과 `observe-overflow`·`unobserve`·`scroll-end`·`autosize` 추가. 크기·스크롤 치수가 사건으로 코어에 온다. `content` 감시는 더해진 요소와 글이 든 글자 노드를 늘어남으로 센다 | DOM 실행기가 감시를 걸고 끊는다. 넘침 표시와 「바닥을 보고 있나」는 코어가 치수로 셈한다 |
| 7단계 검토 반영(생성 타입) | `ReadSpec.propType`·`internal` 추가. Composer `disabled`는 `aria-disabled="true"`를 참·거짓으로 읽는다 | 생성 타입: Composer `disabled?: boolean`, Timestamp `now?: Date \| string`, Chart `count`·`drawn`은 prop에서 빠진다. 연결 층은 `internal` 옵션을 prop에서 받지 않는다 |
| 7단계 검토 반영(ChatPanel) | `ReadSpec.fact` 추가. 요소를 그리는 연결 층이 뿌리의 옵션 속성(`attr`)을 지켜보다 바뀌면 다시 읽는다 | 앱이 `panel.hidden`을 직접 바꾸면 코어가 열림을 맞춘다(바닐라는 이미 문서 감시로 읽었다). React 공급자의 `hidden` prop은 처음 값만 정한다 |
| 7단계 ChatPanel | 효과 `remember-focus`·`restore-focus` 추가 | DOM 실행기가 id 별로 초점 요소를 기억하고 돌려준다. 브라우저가 돌려주지 않는 모달 아닌 창(ChatPanel)이 쓴다 |
| 7단계 넘침 표시 | 명세 `overflow` 추가. `observe-overflow`에 `children`(자식의 크기도 본다. 자식이 바뀌면 다시 건다) 추가 | 표 감싸개(`Table.Wrap`)의 생성 부품이 `overflow` 명세를 붙인다. 코드 블록의 코드 칸은 CodeBlock 코어가 같은 셈(`overflowFlags`)으로 `data-overflow-start·end·bottom`을 단다. 바닐라는 지금처럼 00-core 의 넘침 감시가 단다. 계약 변경(7단계 DataTable): `overflow` 명세의 뿌리는 `data-overflow-headless`를 늘 단다. 00-core 넘침 감시는 이 표시가 있는 칸을 건너뛴다(바닐라 스크립트를 함께 실은 SSR 쪽에서 감시가 수화 전에 `data-overflow-*`를 적어 서버 HTML 과 어긋나지 않게) |
| 4단계 검토 반영 | 제어 값은 요청-승인: `ControlSpec.type`·`normalize`·`keep`, 사건 `$controlled`·`$control`, `Machine.takeRequests()`. `createMachine`의 `controls`·`facts`·`after`. 같은 값 사건은 같은 상태. Dialog 전이를 순수하게(쌓임은 `after`). Menu 항목의 기본 `role="menuitem"`. Combobox 숨은 칸·지우기·열기 단추에 `generate.fallback`(입력 칸 뒤) | 바닐라는 없음. 요소를 그리는 연결 층은 `$controlled`·`$control`로 제어 값을 맞추고 `takeRequests()`를 `on<이름>Change`로 전한다 |
| 4단계(React 연결 층) | `PartSpec.tag`·`also`, `ComponentSpec.controls`, `MachineInit.idBase`, 사건 `$label` 추가. 코어 이름 짓기가 `idFor(init, 이름)`으로 바뀜 | 바닐라는 없음(모두 선택 칸). 직접 그리는 연결 층은 `idBase`를 주고 `controls`로 제어 값을 맞춘다 |
| 7단계 DataTable | `LiveProp`에 `checked`·`indeterminate`(참·거짓) 추가 | 바닐라는 요소의 값으로 적는다. React 는 `checked`를 거짓도 `false`로 넘기고(제어되는 칸), `indeterminate`는 그린 뒤 요소에 적는다 |
| 7단계 DataTable | `EventInfo.interactive`(대상과 듣개 사이에 조작 요소가 있나), 중립 키 이벤트에 `altKey`·`ctrlKey`·`metaKey` | 바닐라·React·Vue 연결 층이 채운다. 행을 누르면 여는 표가 행 안의 단추·체크 상자·메뉴를 가른다 |
| 7단계 DataTable | 효과 `navigate { href }` | DOM 실행기가 `location.assign` 한다 |
| 7단계 DataTable | `ControlSpec.type`에 `number`·`string[]` | 생성기가 `number`·`readonly string[]` 타입을 쓴다 |
| 7단계 DataTable | 바닐라·React·Vue 연결 층: 효과를 실행하는 동안(emit 듣개 안에서 API 를 부른 경우) 보낸 사건은 사건 알림(emit)만 그 자리에서 낸다. 나머지 효과(알림 칸·초점·타이머 등)는 바깥 차례의 효과가 다 돈 뒤에 실행한다(바닐라는 속성을 먼저 적고 바깥 차례가 한 번 더 돈다. React·Vue 는 다음 그리기 뒤). 바깥에 남은 옛 효과가 새 효과를 덮지 않는다(Combobox 질의 듣개 안에서 바로 답하면 「검색하는 중」 뒤에 결과 수). React 18 에서는 `inert` 를 빈 글자로 넘긴다. 전에는 이번 차례가 끝난 뒤(React·Vue 는 다시 그린 뒤)로 미뤘다 | 없음. 옛 스크립트처럼 듣개가 돌아오기 전에 결과 사건(`select` 등)이 나간다. 같은 사건 이름의 on<사건> prop 은 겹쳐 실행해도 한 번만 부른다 |
| 7단계 DataTable 검토 반영 | `EventInfo.interactive`의 조작 요소를 요소와 역할로만 고른다(`[data-cherrie]` 뺌) | 행 안의 비조작 부품(시각 표시 등)을 눌러도 행이 열린다(옛 스크립트와 같다) |
| 7단계 DataTable 검토 반영 | DataTable 서버 모드 요청 사건(`sort`·`search`·`page`·`filter`)의 detail 에 `id`, `setRows(rows, { id })`, API `isLatest(id)` | 마지막 요청이 아닌 id 의 응답(늦게 온 옛 응답)은 코어가 버리고 불러오는 중을 그대로 둔다. id 를 주지 않으면 예전처럼 늘 받는다. 바닐라 그리기는 옛 응답의 행을 들이지 않는다 |
| 7단계 DataTable 검토 반영 | 행을 받기 전에 들어온 제어 값(`$set-*`: 처음 맞추는 default<값>·제어 값)은 상태만 바꾼다 | 사건(서버 모드 sort·search·page)·알림을 내지 않는다. 쪽(page)은 행을 받은 뒤 범위로 자른다(`defaultPage` 를 지킨다) |
| 7단계 DataTable 검토 반영 | 대응표: 헤드리스 부품의 디자인만의 부위에도 `behavior` | `DataTable.Wrap`이 `Table.Wrap`과 같은 넘침 명세(`overflow`)와 변형(`scroll`·`stack`)을 쓴다 |

## 요소를 그리는 연결 층(React·Vue)

React(`react/index.js`)와 Vue(`vue/index.js`, 증명판)는 `createComponent(spec, { decorate })` 하나로 공급자 컴포넌트와 부위 컴포넌트(부위 이름의 낙타 대문자: `<Dialog.Root>`, `<Combobox.SourceOption>`)를 만든다. 부품 이름으로 갈라지는 코드는 없다. 프레임워크와 무관한 일은 `dom/instance.js`가 한다.

- 부위 등록: 부위 컴포넌트가 ref로 요소를 등록하고, 인스턴스가 `Ref`를 요소로 바꿔 효과 실행기에 넘긴다. 모음 부위는 문서 순서로 정렬한다. 그리지 않은 부위가 찾기에 「뿌리 자신」을 두면 뿌리로 본다(상자가 없는 대화상자).
- 그린 뒤 맞추기: `$items`·`$label`을 보내고, 제어 값을 맞추고, 효과를 실행한 뒤 옵션을 문서에서 읽어 `$options`를 보낸다. 옵션을 효과 뒤에 읽는 까닭은 `<dialog>`의 `open`처럼 효과가 바꾸는 브라우저 상태가 옵션의 원천이기 때문이다.
- 제어 값(요청-승인): 처음 붙을 때 `<이름>`(없으면 `default<이름>`)으로 맞추고 알리지 않는다. prop이 있으면 제어 모드다. 사용자 조작은 `on<이름>Change` 요청만 내고, 부모가 prop을 바꾸기 전에는 여닫기 효과(움직임, `showModal`·`close`)가 없다(Radix와 같다). 부모가 바꾼 값은 `on<이름>Change`로 되울리지 않는다. 닫히는 중에 부모가 다시 열면 닫힘이 끝난 뒤 연다. 값은 `normalize`를 거쳐 견준다. 브라우저가 먼저 바꾼 값(메뉴 popover, `<dialog>`를 앱이 직접 `close()`)은 알린 뒤 부모 값으로 되돌린다. 그래서 제어하는 메뉴를 부모가 거부하면 popover가 한 틀 보였다가 닫힐 수 있다. prop이 없으면(비제어) 코어가 바꾼 값을 `on<이름>Change`로 알린다.
- 뿌리가 없을 때: 조건부로 그리거나 Suspense 뒤에 있어 뿌리가 아직 없어도 제어 값과 요청은 맞춘다. 효과는 기다렸다가 뿌리가 붙을 때 실행한다. 끝을 알리는 효과(`then`이 있는 `exit`·`timer`)는 바로 실행해 닫는 중에 뿌리가 사라져도 닫힘으로 끝나게 한다.
- 작성자 속성: 부위 컴포넌트에 준 속성은 요소에 그대로 간다. 코어가 읽는 속성(모음 항목의 `read`, 그 부위를 가리키는 `options`의 속성: 메뉴 항목의 `role`·`aria-checked`·`aria-disabled`, 상자의 `role` 등)을 작성자가 주면 그것이 원천이고 코어 묶음이 덮지 않는다. 그래서 체크 항목은 앱 상태로 `aria-checked`를 쥐고 `onSelect`로 바꾼다. 그 밖의 속성은 코어 묶음이 이긴다. 같은 이름의 처리기는 작성자 것이 먼저 불리고, `preventDefault()`하면 코어 처리기를 부르지 않는다. 요소에 직접 다는 `toggle`·`cancel`·`close`(`onCancel` 등)도 같다.
- 연결 속성: `find`가 `idref`인 부위(대화상자 `title`, 메뉴 `content`)는 id가 없으면 `<idBase>-<부위>`를 받고, 뿌리는 그 id를 가리키는 속성(`aria-labelledby`, `aria-controls`)을 받는다. 작성자가 같은 속성을 주면 작성자 것이 이긴다. 서버 그리기에는 붙지 않고 붙은 뒤에 단다.
- 사건: `cherrie-<name>:<사건>`을 공급자의 `on<사건>` prop으로 부른다(`onSelect`, `onQuery`).
- 만들어 넣는 부위(`generate`가 있는 부위: 목록 상자, 숨은 칸, 지우기·열기 단추, 알림 칸, 돌아가기 단추): 헤드리스 연결 층은 만들어 넣지 않고 작성자가 부위 컴포넌트로 그린다. 스타일 입힌 부품(생성물)은 이 부위를 공개 부위로 내보내지 않고 스스로 그린다. 그래서 작성자가 같은 부위를 또 그려 id가 겹칠 수 없다. 자리는 코어 `generate`(`near`·`up`·`where`)와 `fallback`을 대응표 나무에서 풀어 후보로 두고, 앞선 후보 하나만 그린다(`Slot`·`Scope`). 틀(`Combobox.Control`)이 없으면 입력 칸 뒤에, 머리가 없는 서랍은 상자 맨 앞에 둔다.
- id: 부위 id는 `<idBase>-<부위>`다. 작성자 id가 필요한 부위는 공급자 `ids`로 준다(`<Menu ids={{ content: "m1" }}>`). 코어가 짓는 id(메뉴 `content` 등)는 부위 컴포넌트의 `id` prop보다 앞선다.
- 공유 저장소: 기본은 문서 하나에 저장소 하나다. 서로 모르는 앱 둘을 한 쪽에 띄우거나 시험에서 매번 새 저장소가 필요하면 `<CherrieRoot>`로 감싼다. 서랍 쌓임은 같은 `CherrieRoot` 안에서만 나눈다.
- 섬 여럿: React 루트(섬)를 한 쪽에 여럿 띄우면 `useId`가 섬마다 같은 값을 내 id가 겹친다. 섬마다 `<CherrieRoot idPrefix="섬이름">`을 주고, 서버 그리기는 `renderToString(…, { identifierPrefix })`에도 같은 값을 준다. id는 `cherrie-<idPrefix>-<useId>-<부위>`가 된다(Vue `CherrieRoot`도 `idPrefix`를 받는다).
- Vue 템플릿: 공급자는 속성을 선언하지 않으므로 연결 층이 명세 자료로 읽는다. 케밥 이름(`default-open`)은 낙타 이름으로도 찾고, 참·거짓인 이름(제어 값 `type: "boolean"`과 그 `default`, 참·거짓 옵션)의 값 없는 속성(`defaultOpen`)은 참으로 읽는다. `v-model:open`과 `@update:open`을 함께 쓰면 둘 다 부른다.
- 붙기·떼기: 만들 때는 부작용이 없고, 붙을 때(`useLayoutEffect`, Vue `onMounted`) `connect()`, 뗄 때 끊고 기계를 없앤다. StrictMode가 붙였다 떼었다 다시 붙이면 새 기계를 만든다.
- 서버 그리기: `renderToString`은 처음 상태(닫힘, 빈 목록 상자)를 그린다. 처음 `open`·`value`, 문서에서 읽는 항목·옵션은 수화한 뒤에 붙는다. id·anchor 이름은 `idBase`로 지어 서버와 같다.
- 이름 바꾸기: React는 표준 이벤트 이름을 `onClick`·`onKeyDown`…으로, `focusin`·`focusout`을 `onFocus`·`onBlur`로, `input`을 `onChange`로 바꾼다. React 18이 위임하지 않는 `toggle`·`cancel`·`close`는 요소에 직접 단다. `popovertarget`은 React 19에서 `popoverTarget`, 18에서 소문자 그대로 넘긴다. Vue는 모든 이벤트를 요소에 직접 달므로 `on<이름>` 그대로다.
- 디자인 묶음: `decorate({ component, part, tag, attrs })`가 `{ className, html, attrs }`를 돌려주면 VNode에 클래스와 아이콘 그림을 단다(`src/design/decorate.js`의 `describe`). 스타일 입힌 부품(`src/react`·`src/vue`)은 부위 대응표(`src/partmap`)에서 생성기가 만든다. 생성 부품의 부위 이름은 대응표의 `name`(Radix·Base UI 관례: `<Dialog.Trigger>`·`<Dialog.Content>`·`<Menu.Item>`)이고, 헤드리스 연결 층의 부위 이름은 코어 부위 이름(`<Dialog.Opener>`·`<Dialog.Panel>`) 그대로다.

## 디자인 묶음과의 경계

- 헤드리스는 클래스를 읽지도 쓰지도 않는다.
- 연결 층이 요소를 만들면 `decorate({ component, part, element })` 갈고리를 부른다. 디자인 묶음은 부위 대응표를 보고 이 갈고리에서 클래스를 달고 아이콘 자리를 채운다. 의존은 디자인 → 헤드리스 한쪽이다.
- 디자인 CSS는 ARIA·브라우저 상태를 읽는다. 헤드리스가 함께 내는 `data-*`는 Tailwind 사용자가 읽는다.

## 바닐라 연결 층 쓰기

```js
import { specs } from "./core/index.js";
import { start } from "./vanilla/index.js";

const cherrie = start(specs, { decorate });   // decorate 는 디자인 묶음이 준다(없어도 된다)
cherrie.get("dlg").open();                    // 명령형 API
```

`start`는 문서의 `[data-cherrie]`를 찾아 붙이고, 이후 들어오고 빠지는 요소를 지켜본다. 뿌리가 문서에서 빠지면 떼고, 그 부품이 적었던 속성을 처음 값으로 되돌리고(같은 요소를 맡은 다른 부품의 몫은 남긴다), 만든 요소를 뺀다.

## 미결

- 그리기가 명령형인 부품(Chart·Mermaid)의 React 시범. 두 부품은 범례 단추·그림 칸·탭까지 그리기(바닐라 스크립트, Mermaid 라이브러리)가 명령형으로 짓는데, React 연결 층은 React 가 그린 부위에만 속성과 처리기를 단다. 그래서 지금은 바닐라 비교와 코어 시험까지만 한다. 따로 묶어 할 일: 그리기가 React 가 그린 뼈대(머리·범례·그림 칸)를 받아 그 안만 그리는 방식, 서버 그리기에서도 범례를 그리도록 계열 이름·색 계산을 순수 함수(`src/design/`)로 떼기.
