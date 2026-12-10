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

한 요소가 부위 둘을 맡을 수 있다. 상자를 못 찾으면 뿌리가 상자이고, 머리의 X 단추는 닫는 단추이기도 하다. 연결 층은 요소마다 묶음을 모아 하나로 합친 뒤 적는다. 속성은 뒤의 부위가(`undefined`가 아니면) 이기고, 같은 이벤트의 처리기는 모두 차례로 부른다.

옮겨 적은 뒤에 `takeEffects()`로 효과를 꺼내 실행기에 넘긴다. 속성이 먼저, 효과가 나중이다. 나가는 움직임은 `data-closing`이 붙은 뒤에야 기다릴 수 있고, 초점은 요소가 보인 뒤에야 옮길 수 있기 때문이다.

## 부품 명세

코어는 부품마다 `ComponentSpec`을 낸다(`core/index.js`의 `specs`).

| 필드 | 뜻 |
| --- | --- |
| `name` | 붙는 이름. 바닐라에서는 `data-cherrie` 값, 이벤트 이름 `cherrie-<name>:select`의 가운데 |
| `parts` | 부위 이름 → `PartSpec`(찾기, 만들어 넣기, 항목 읽기) |
| `options` | 옵션 이름 → `ReadSpec`. 바닐라는 마크업에서 읽고, React는 같은 이름의 prop으로 받는다 |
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

`generate`가 있는 부위를 찾지 못하면 연결 층이 만들어 넣는다. 자리는 `near` 부위에서 `up` 단계 올라간 요소를 기준으로 `append`·`prepend`·`before`·`after`다. `props(part)`가 `null`이면 그 부위는 지금 없어야 하므로 만든 요소를 뺀다. 만든 요소에는 코어가 `data-cherrie-part`를 단다. 클래스는 디자인 묶음이 `decorate` 갈고리로 단다(아래 「디자인 묶음과의 경계」).

React 연결 층은 찾기를 쓰지 않는다. 부위는 부품 컴포넌트(`<Dialog.Panel>` 등)가 렌더하고 ref로 등록한다. 찾기 표는 바닐라 마크업의 약속이다.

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

## 상태 기계

```ts
interface Machine {
  getState(): unknown;
  subscribe(listener: () => void): () => void;
  send(event: MachineEvent): void;
  props(part: string, key?: string): PropBundle | null;
  children(part: string): Array<VNode | string> | undefined;
  takeEffects(): Effect[];
  api: Record<string, Function>;   // open, close, setOptions …
  destroy(): void;
}
```

- `subscribe`의 듣개는 상태가 바뀌거나 효과가 쌓이면 불린다. 인자는 없다. React는 `useSyncExternalStore(subscribe, getState)`로 쓴다. `getState()`는 바뀔 때마다 새 객체이고, 안 바뀌면 같은 객체다.
- `send` 도중에 다시 들어온 사건은 지금 전이가 끝난 뒤 차례로 처리한다.
- `init`(`MachineInit`)은 `name`, `options`, `ids`(작성자가 적은 부위 id), `items`(모음 부위의 첫 항목), `label`(뿌리의 이름: `aria-labelledby`가 가리키는 글자, 없으면 `aria-label`)이다.
- `destroy`는 여러 번 불러도 된다.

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

코어는 표준 DOM 이벤트 이름으로만 낸다: `click`, `keydown`, `pointerdown`, `mousedown`, `mousemove`, `focusin`, `focusout`, `input`, `toggle`, `cancel`, `close`.

| 표준 이름 | 바닐라 | React |
| --- | --- | --- |
| `click`, `keydown`, `pointerdown`, `mousedown`, `mousemove` | 그대로 | `onClick` 등 낙타 꼴 |
| `focusin`, `focusout` | 그대로 | `onFocus`, `onBlur`(React는 이 둘을 focusin·focusout으로 위임한다) |
| `input` | 그대로 | `onChange` |
| `toggle`(popover), `cancel`·`close`(dialog) | 그대로 | `onToggle`, `onCancel`, `onClose` |

처리기는 `(event, info)`를 받는다. 코어는 `event`에서 `key`, `isComposing`, `detail`, `newState`, `preventDefault()`, `stopPropagation()`만 읽는다. 요소를 봐야 아는 사실은 연결 층이 모든 이벤트에 같은 방법으로 `info`에 채운다.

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

모르는 효과를 받으면 실행기는 오류를 던진다. 코어와 실행기의 판이 어긋났다는 뜻이기 때문이다.

React에서 `emit`은 DOM 이벤트로 내도 되고, 연결 층이 `cherrie-<name>:<event>`를 `on<Event>` prop 호출로 바꿔도 된다. 바꾸는 규칙은 이름에서 기계적으로 나오므로 부품별 코드가 아니다.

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

`start`는 문서의 `[data-cherrie]`를 찾아 붙이고, 이후 들어오고 빠지는 요소를 지켜본다. 뿌리가 문서에서 빠지면 떼고, 적었던 속성을 처음 값으로 되돌리고, 만든 요소를 뺀다.
