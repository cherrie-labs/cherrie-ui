# Cherrie 헤드리스 연결 층 계약

Cherrie 헤드리스는 세 겹이다. 코어(`core/`)는 부품마다 상태 기계와 속성 묶음을 낸다. DOM 효과 실행기(`dom/`)는 코어가 요청한 DOM 일을 한다. 연결 층(`vanilla/`, 다음 단계의 `react/`)은 둘을 이어 붙인다. 이 문서는 연결 층 하나를 새로 짓는 데 필요한 약속을 적는다. 타입은 [`core/contract.d.ts`](core/contract.d.ts) 한 파일에 있고, 이 문서와 타입이 다르면 타입이 맞다.

```
코어(상태 기계·속성 묶음·효과 요청)  ──props()/children()/takeEffects()──▶  연결 층  ──resolve(ref)·send()──▶  DOM 효과 실행기
                     ▲                                                  │
                     └──────────────── send(event) ◀── 표준 이벤트 처리기 ┘
```

## 연결 층이 하는 일

연결 층에는 부품 이름으로 갈라지는 분기가 없다. 부품마다 다른 것은 모두 부품 명세(`ComponentSpec`)의 자료에서 온다. 연결 층이 하는 일은 셋이다.

1. 코어를 구독해, 바뀔 때마다 부위마다 `props(part, key)`를 요소에 다시 옮겨 적는다. `children(part)`가 배열이면 그 부위의 자식을 VNode로 맞춘다.
2. 속성 묶음의 표준 이벤트 이름을 프레임워크 꼴로 바꿔 단다.
3. 코어가 부위 이름으로 부르는 요소(`Ref`)를 실제 요소로 바꿔 효과 실행기에 넘긴다.

한 요소가 부위 둘을 맡을 수 있다. 한 부품 안에서는 상자를 못 찾으면 뿌리가 상자이고, 머리의 X 단추는 닫는 단추이기도 하다. 부품 둘이 한 요소를 맡기도 한다. 메뉴 항목(`role="menuitem"`)이 `data-cherrie-open`으로 대화상자를 여는 단추이기도 한 경우다.

- 연결 층은 요소마다 맡은 쪽(붙은 부품 하나)별로 묶음을 따로 보관하고, 적을 때 합친다. 한 부품 안의 부위 둘은 먼저 하나로 합친 뒤 그 부품의 몫으로 넣는다.
- 속성은 나중에 붙은 쪽, 같은 부품 안에서는 뒤의 부위가 이긴다(`undefined`는 이기지 않는다). 다만 `aria-invalid`와 짝 `data-invalid`는 한 쪽이라도 켜면 켜진다(`aria-invalid`는 `"true"`, 값 없는 `data-invalid`는 있으면 켜짐. 틀렸다는 판정은 합친다). 이 규칙은 모든 연결 층이 `dom/attr-merge.js` 하나로 쓴다. 한 요소를 맡은 여러 부위·여러 부품, 그리고 React prop·Vue 속성으로 작성자가 준 값에도 같다.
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
| `{ closest: "[data-cherrie-part=field]" }` | 뿌리(자신 포함)에서 가장 가까운, 그 선택자에 맞는 조상. 태그·속성 조건만 쓴다 |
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
  children(part: string): Array<VNode | string> | undefined;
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
- `create`는 바깥을 건드리지 않는다. 공유 저장소 구독은 `connect()`에서 한다. 연결 층은 붙일 때(바닐라 mount, React `useEffect`) 부르고, 뗄 때 돌려받은 함수를 부른다. 그 함수는 여러 번 불러도 한 번만 돈다. 만들고 버린 기계(React StrictMode)는 아무것도 구독하지 않는다. 명세가 `createMachine`에 `mount: true`를 주면 `connect()`가 사건 `{ type: "$mount" }`를 한 번 보낸다. 붙은 뒤에야 할 일(처음 `change` 알림, 타이머 시작)을 여기서 한다. 만들고 버린 기계는 받지 않는다(OtpInput·TagInput·FileUpload).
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

코어는 표준 DOM 이벤트 이름으로만 낸다: `click`, `keydown`, `pointerdown`, `mousedown`, `mousemove`, `focusin`, `focusout`, `input`, `toggle`, `cancel`, `close`. 입력 부품이 `change`, `paste`, `submit`, `pointerup`·`pointermove`·`pointerover`·`pointerleave`·`pointercancel`, `dragenter`·`dragover`·`dragleave`·`drop`, `compositionstart`·`compositionend`, 거품이 없는 `focus`·`blur`를 더 쓴다.

| 표준 이름 | 바닐라 | React |
| --- | --- | --- |
| `click`, `keydown`, `pointerdown`, `mousedown`, `mousemove` | 그대로 | `onClick` 등 낙타 꼴 |
| `focusin`, `focusout` | 그대로 | `onFocus`, `onBlur`(React는 이 둘을 focusin·focusout으로 위임한다) |
| `focus`, `blur` | 그대로 | `onFocus`, `onBlur`. React는 자손에서 온 것을 걸러 그 요소 자신의 것만 넘긴다. 같은 부위가 `focusin`과 함께 내면 한 prop에서 차례로 부른다 |
| `input` | 그대로 | `onChange` |
| `toggle`(popover), `cancel`·`close`(dialog) | 그대로 | `onToggle`, `onCancel`, `onClose` |
| `change` | 그대로 | 요소에 직접 단다. React의 `onChange`는 `input`이라 작성자의 `onChange`는 가로채지 않는다. VNode의 `change`는 React에서 달리지 않는다 |
| `paste`, `submit`, `pointer*`, `drag*`·`drop`, `composition*` | 그대로 | `onPaste`, `onSubmit`, `onPointerUp` 등 낙타 꼴 |

처리기는 `(event, info)`를 받는다. 코어는 `event`에서 `key`, `isComposing`, `keyCode`, `shiftKey`·`ctrlKey`·`metaKey`·`altKey`, `detail`, `newState`, `preventDefault()`, `stopPropagation()`만 읽는다. 요소를 봐야 아는 사실은 연결 층이 모든 이벤트에 같은 방법으로 `info`에 채운다.

| `info` | 뜻 |
| --- | --- |
| `self` | 이벤트 대상이 듣개를 단 요소 자신인가(막 누르기) |
| `relatedInside` | `relatedTarget`이 뿌리 안인가(초점이 부품 밖으로 나갔나) |
| `targetParts` | 대상에서 듣개를 단 요소까지 올라가며 만난 부위 이름(가까운 것부터) |
| `value` | 대상의 `value` |
| `checked` | 대상의 `checked`(체크 상자·라디오) |
| `text` | `paste`의 붙여 넣은 글자 |
| `files` | `change`의 대상 `files`(파일 칸), `drop`의 `dataTransfer.files` |
| `noValidate` | `submit`을 누른 단추가 `formnovalidate`인가 |

이 넷은 `dom/facts.js`의 `eventFacts`가 채운다. 바닐라와 요소를 그리는 연결 층이 같이 쓴다.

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
- 모음이 아닌 부위에서 `key`는 그 부위가 그린 VNode 안 요소의 `id`(목록 상자 옵션). `[`로 시작하면 그 부위 안에서 찾는 속성 선택자다(달력의 초점 받을 날 `[data-cherrie-part="day"][tabindex="0"]`). id를 달면 화면 낭독기·시험이 보는 이름이 바뀌는 요소에 쓴다.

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
| `scroll-top` | 담는 칸을 맨 위로 |
| `scroll-into-view` | 대상이 보이게 스크롤한다. `container`가 있으면 그 칸의 `scrollTop`만 맞추고(`block` 기본 `nearest`, `margin`만큼 띄운다), 없으면 브라우저 `scrollIntoView`에 맡긴다(움직임 줄이기면 바로). `block`은 `nearest`·`center`·`start`·`end` |
| `position` | anchor positioning이 없는 브라우저에서만 기준 요소 아래(자리가 없으면 위)에 둔다 |
| `announce` | 알림 칸의 글자를 비웠다가 다시 적는다(같은 문장도 다시 읽힌다) |
| `emit` | 이벤트를 낸다(`native`면 `Event`, 아니면 `CustomEvent`). `cancelable`이면 막혔을 때 `otherwise`, 아니면 `then`을 보낸다. `detail`의 최상위 `Ref`는 요소로 바꾼다 |
| `timer`, `cancel-timer` | 이름 붙은 타이머 |
| `validity` | 입력 칸의 `setCustomValidity(message)`. 폼 검사가 다른 부품이 건 오류를 알아본다 |
| `replay` | 한 번 도는 움직임(오류 흔들림)을 다시 돌린다. `attr`를 지웠다가 다시 달고 `animationend`에 지운다. 움직임 줄이기면 달지 않는다 |
| `select` | 입력 칸의 글자를 모두 고른다 |
| `pick` | 요소를 누른다(숨긴 파일 칸의 고르기 창) |
| `fill` | 사용자가 친 것처럼 칸에 글자를 넣는다(value를 바꾸고 `input`·`change`를 낸다). 묶음 부품(DateTimeInput)이 품은 다른 부품의 칸을 바꿀 때 |
| `media`, `cancel-media` | 미디어 쿼리를 지켜본다. 붙일 때와 바뀔 때마다 `{ type: event, matches }`를 보낸다(기간 칸의 두 달 달력, 1024px) |

모르는 효과를 받으면 실행기는 오류를 던진다. 코어와 실행기의 판이 어긋났다는 뜻이기 때문이다.

React에서 `emit`은 DOM 이벤트로 내도 되고, 연결 층이 `cherrie-<name>:<event>`를 `on<Event>` prop 호출로 바꿔도 된다. 바꾸는 규칙은 이름에서 기계적으로 나오므로 부품별 코드가 아니다.

## 부품별 약속

### Dialog·Drawer

- 위험 확인은 뿌리(`<dialog>`)나 상자의 `role="alertdialog"`로 안다. 첫 초점은 `data-autofocus` → 취소 부위(`data-cherrie-part="cancel"`) → 상자 자체 순이다. 취소 부위가 없으면 어떤 단추에도 초점을 주지 않는다. 위험 단추의 클래스(`cherrie-btn--danger`)와 `data-cherrie-close`가 달렸는지, 단추의 자리는 읽지 않는다. 지금 스크립트는 그 클래스가 있는 `role="dialog"`도 위험 확인으로 보지만, 헤드리스에서는 `role="alertdialog"`를 달아야 한다.
- 앱이 `showModal()`로 직접 열면 코어가 열림을 따라잡고 첫 초점 규칙, 쌓임, `cherrie-<이름>:open`을 같게 한다. 따라잡기 전에 온 Esc는 막지 않는다.
- 서랍의 돌아가기 단추는 제목이 없으면(`aria-label`로 이름을 단 서랍) 머리, 그것도 없으면 상자 맨 앞에 둔다.

### Field(폼 검사)·입력 부품의 오류 칸

- 폼 검사(`field-validate`)는 클래스를 읽지 않는다. 오류 칸은 칸에서 가장 가까운 `[data-cherrie-part="field"]`의 맨 끝에 만들고, 없으면 칸 바로 뒤에 둔다(`GenerateSpec.each`와 `Placement.closest`). 흔들림(`replay`의 `data-shake`)은 칸에서 가장 가까운 `[data-cherrie-part="wrap"]`에, 없으면 칸에 건다(`replay`의 `closest`).
- 오류 칸을 스스로 그리는 부품(DateInput·DateRangeInput·DateTimeInput·TimeInput·NumberInput·OtpInput·TagInput)은 뿌리에 값 없는 표지 `data-cherrie-error-owner`를 단다(`core/field-error.js`의 `ERROR_OWNER`). 폼 검사는 칸을 읽을 때 이 표지가 조상(자신 포함)에 있는지 본다(`ReadSpec.ancestor`). 표지 안의 칸이 `setCustomValidity`로 틀렸으면 그 부품이 문장을 보이므로, 폼 검사는 틀림 표시·초점·흔들림만 하고 오류 칸과 `aria-describedby`를 더하지 않는다. 필수 칸이 비어 틀렸으면 폼 검사가 오류 칸을 만든다. 부품 이름으로 가리지 않는다.
- 칸은 `live` 모음 부위다. `submit`에서는 모든 칸을, 입력(`input`·`change`)에서는 바뀐 칸과 같은 `name`의 칸만 다시 읽는다(`PartSpec.live`의 `{ full: ["submit"], group: "name" }`). 코어는 일부만 받은 칸을 지금 목록에 열쇠로 얹는다.
- `submit`은 폼에서 잡기 단계(`capture`)로 듣는다. 옛 스크립트는 `document`에서 들었다.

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
| 4단계 검토 반영 | 제어 값은 요청-승인: `ControlSpec.type`·`normalize`·`keep`, 사건 `$controlled`·`$control`, `Machine.takeRequests()`. `createMachine`의 `controls`·`facts`·`after`. 같은 값 사건은 같은 상태. Dialog 전이를 순수하게(쌓임은 `after`). Menu 항목의 기본 `role="menuitem"`. Combobox 숨은 칸·지우기·열기 단추에 `generate.fallback`(입력 칸 뒤) | 바닐라는 없음. 요소를 그리는 연결 층은 `$controlled`·`$control`로 제어 값을 맞추고 `takeRequests()`를 `on<이름>Change`로 전한다 |
| 4단계(React 연결 층) | `PartSpec.tag`·`also`, `ComponentSpec.controls`, `MachineInit.idBase`, 사건 `$label` 추가. 코어 이름 짓기가 `idFor(init, 이름)`으로 바뀜 | 바닐라는 없음(모두 선택 칸). 직접 그리는 연결 층은 `idBase`를 주고 `controls`로 제어 값을 맞춘다 |
| 7단계 input | 이벤트 이름 `change`·`paste`·`submit`·`pointer*`·`drag*`·`drop`·`composition*`, `NeutralEvent`의 `keyCode`·수정 키, `EventInfo`의 `checked`·`text`·`files`·`noValidate`·`selection`(paste 때 고른 구간, `dom/facts.js`), 효과 `validity`·`replay`·`select`·`pick`, 찾기 `closest`, `scroll-into-view`의 `block`과 `container` 생략(옛 `reveal` 효과와 `center`를 이 하나로 합침), `NeutralEvent.button`, `ControlSpec.type`의 `"number"`(값 없음은 `null`). F1(날짜): `Ref.key`의 속성 선택자(`[`로 시작), 효과 `media`·`cancel-media`·`fill`, 한 요소를 여럿이 맡을 때 `aria-invalid`·`data-invalid`는 한 쪽이라도 켜면 켜짐(모든 연결 층, `dom/attr-merge.js`. 부위끼리·부품끼리·작성자 속성과 코어 사이). F4(파일·폼): `ReadSpec.child`·`prop` 점 경로, `PartSpec.live`(`true`는 늘 전부, `{ full, group }`은 `full` 사건만 전부 읽고 나머지는 대상 항목과 같은 `group` 값의 항목만. `dom/live.js`)와 `EventInfo.items`·`targetKey`, `PropBundle.capture`, `NeutralEvent.stopImmediatePropagation`, `GenerateSpec.each`·`Placement.closest`, `Machine.children(part, key)`, `emit` detail 의 Ref 배열, `replay`의 `closest`, `createMachine`의 `mount`와 사건 `$mount`, 오류 칸 주인 표지 `data-cherrie-error-owner`(`core/field-error.js` `ERROR_OWNER`, 「부품별 약속」). 검토 반영: 칸 글자 맞추기(`dom/settle.js`, 사건 `input`·`compositionend` 뒤), 제어 값 배열 견주기·바로잡은 값 한 번 요청·붙기 전 맞추기와 붙을 때 알림 한 번(`dom/instance.js`), `aria-invalid`와 짝 `data-invalid` 합치기, TagInput 제어 값은 보이는 모든 태그(틀린 것 포함), NumberInput 치는 중의 값은 초안(확정·단추·키에서만 요청), Slider `step` 옵션과 범위 칸 값 정리, 달력 오늘 표시와 DateTimeInput 시간대 이름은 붙은 뒤(`$mount`. 서버와 브라우저의 시각·시간대·로캘 자료가 달라 수화가 어긋나지 않게), `composing`은 `machine.js` | 연결 층은 새 이벤트를 프레임워크 꼴로 단다(React는 `change`를 요소에 직접). 효과 실행기는 새 효과를 한다. F4: 바닐라는 `capture` 이벤트를 잡기 단계로 달고 `each` 부위를 항목마다 만든다. React는 `capture`를 `on…Capture`로 단다(`each` 부위는 그리지 않는다) |
| 7단계 input(React·Vue 견주기 F4) | 공급자 prop `defaultItems`(`{ 부위: 항목[] }`, `dom/instance.js`가 `MachineInit.items`로 넘긴다). React·Vue 연결 층이 `GenerateSpec.each` 부위를 항목 요소 바로 뒤에 그린다(조상 `closest` 자리에는 끼우지 못한다). Vue 연결 층도 `PropBundle.capture`를 `on…Capture`로 단다 | 코어가 목록을 그리는 부위의 처음 항목(Upload 의 처음 행)은 마크업 대신 `defaultItems`로 준다. 오류 칸을 묶음(`[data-cherrie-part=field]`) 끝에 두려면 칸을 묶음의 마지막 자식으로 둔다(바닐라와 같은 자리가 된다) |

## 요소를 그리는 연결 층(React·Vue)

React(`react/index.js`)와 Vue(`vue/index.js`, 증명판)는 `createComponent(spec, { decorate })` 하나로 공급자 컴포넌트와 부위 컴포넌트(부위 이름의 낙타 대문자: `<Dialog.Root>`, `<Combobox.SourceOption>`)를 만든다. 부품 이름으로 갈라지는 코드는 없다. 프레임워크와 무관한 일은 `dom/instance.js`가 한다.

- 부위 등록: 부위 컴포넌트가 ref로 요소를 등록하고, 인스턴스가 `Ref`를 요소로 바꿔 효과 실행기에 넘긴다. 모음 부위는 문서 순서로 정렬한다. 그리지 않은 부위가 찾기에 「뿌리 자신」을 두면 뿌리로 본다(상자가 없는 대화상자).
- 붙을 때(connect): 문서에서 `$items`·`$label`을 읽고, 제어 값·기본값을 맞춘 뒤 기계를 붙인다(`$mount`). 붙을 때의 알림(TagInput의 처음 `change`)이 맞춘 값을 싣고, 맞추며 낸 알림 가운데 붙을 때 같은 이름으로 다시 나가는 것은 버린다(알림은 한 번). 계약 변경(0.2 7단계 input)
- 그린 뒤 맞추기: `$items`·`$label`을 보내고, 제어 값을 맞추고, 효과를 실행한 뒤 옵션을 문서에서 읽어 `$options`를 보낸다. 옵션을 효과 뒤에 읽는 까닭은 `<dialog>`의 `open`처럼 효과가 바꾸는 브라우저 상태가 옵션의 원천이기 때문이다.
- 제어 값(요청-승인): 처음 붙을 때 `<이름>`(없으면 `default<이름>`)으로 맞추고 알리지 않는다. prop이 있으면 제어 모드다. 사용자 조작은 `on<이름>Change` 요청만 내고, 부모가 prop을 바꾸기 전에는 여닫기 효과(움직임, `showModal`·`close`)가 없다(Radix와 같다). 부모가 바꾼 값은 `on<이름>Change`로 되울리지 않는다. 닫히는 중에 부모가 다시 열면 닫힘이 끝난 뒤 연다. 값은 `normalize`를 거쳐 견준다(배열 값은 칸마다 견주므로 부모가 그릴 때마다 새 배열을 줘도 같은 값이다). 코어가 받은 값을 바로잡으면(범위 밖, step 어긋남, 시작 > 끝) 바로잡은 값을 `on<이름>Change`로 한 번 요청하고, 부모가 거부해 같은 값을 다시 주면 다시 요청하지 않고 바로잡은 상태로 머문다. 한 번에 같은 이름의 알림이 둘 나가도 `on<사건>` 처리기는 알림마다 한 번 불린다. 브라우저가 먼저 바꾼 값(메뉴 popover, `<dialog>`를 앱이 직접 `close()`)은 알린 뒤 부모 값으로 되돌린다. 그래서 제어하는 메뉴를 부모가 거부하면 popover가 한 틀 보였다가 닫힐 수 있다. prop이 없으면(비제어) 코어가 바꾼 값을 `on<이름>Change`로 알린다.
- 칸 글자 맞추기(`dom/settle.js`): 브라우저가 칸 글자를 바꾸는 사건(`input`·`compositionend`)의 처리기가 끝나면, 칸의 `value`를 코어 묶음의 `value`로 맞춘다. 코어가 친 글자를 걸러 상태가 그대로여도(숫자 칸의 「a」) 걸러진 글자가 칸에 남지 않는다. 한글 조합 중(`isComposing`, Safari는 `keyCode` 229)에는 건드리지 않고 `compositionend`에서 맞춘다. 코어는 거른 글자를 상태에 두기만 하고 효과를 내지 않는다. 바닐라와 Vue가 쓰고, React는 제어 칸을 스스로 되돌린다. 계약 변경(0.2 7단계 input)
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
- 이름 바꾸기: React는 표준 이벤트 이름을 `onClick`·`onKeyDown`…으로, `focusin`·`focusout`을 `onFocus`·`onBlur`로, `input`을 `onChange`로 바꾼다. 거품이 없는 `focus`·`blur`도 `onFocus`·`onBlur`로 받되 그 요소 자신의 것만 넘긴다. React 18이 위임하지 않는 `toggle`·`cancel`·`close`는 요소에 직접 단다. `popovertarget`은 React 19에서 `popoverTarget`, 18에서 소문자 그대로 넘긴다. Vue는 모든 이벤트를 요소에 직접 달므로 `on<이름>` 그대로다.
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
