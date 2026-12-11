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
| `{ idref: "aria-controls", from: "toggle" }` | `from` 부위 요소들의 그 속성이 가리키는 id의 요소 모두(겹치면 하나로). 속성이 `href`면 `#` 뒤(고친 꼴)를 id로 읽고, `#`로 시작하지 않는 주소는 가리키는 요소가 없다 |
| `{ labels: true }` | `within` 부위(폼 조작부)의 이름표. 브라우저의 `labels`(`<label for>`, 감싼 `label`)를 그대로 쓴다 |
| `{ opener: "data-cherrie-open" }` | 문서 어디서든 그 속성 값이 뿌리 id와 같은 요소 |
| `{ linkTo: "region" }` | 문서 어디서든 `href="#id"`의 id가 그 부위(모음이면 모두)의 id인 링크(건너뛰기 링크) |
| `{ closest: "[data-cherrie-part=field]" }` | 뿌리(자신 포함)에서 가장 가까운, 그 선택자에 맞는 조상. 태그·속성 조건만 쓴다 |
| `{ part: true }` | `[data-cherrie-part="<부위 이름>"]`. 목록에 없으면 맨 끝에 있다고 본다 |
| `{ attr, anywhere: true }` | 문서 어디서든 그 속성을 단 요소(토스트를 띄우는 단추). `owner`가 있으면 그 속성 값이 뿌리 id인 요소만 가져간다. 값이 없는 요소는 뿌리 하나만 가져간다: 요소가 든 `<dialog>`(모달이 아닌 채 열린 `<dialog open>`은 빼고) 안에 같은 `data-cherrie` 뿌리가 있으면 그것, 없으면 `<dialog>` 밖의 첫 뿌리 |
| `{ sibling: "previous", notParts }` | 뿌리의 바로 앞 형제 요소(복사 단추의 복사할 글자). 앞 형제의 `data-cherrie-part`가 `notParts` 가운데 하나면(앞 단추가 만든 말풍선·알림 칸) 대상이 없다 |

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
| `descendant` | 안쪽의 처음 맞는 요소에서 읽기(단추 안 아이콘의 `data-icon`, 나무 항목의 이름표). `ancestor` 다음에 본다 |
| `depth` | 그 선택자에 맞는 조상의 수(자신 제외). 나무 항목의 깊이 |
| `initial` | 처음 마크업에서만 읽는 값. React·Vue 는 이 속성을 작성자 입력으로 보지 않아 코어 묶음이 이긴다(List·TreeList 의 고름·펼침·체크) |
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
| Select | 원본 `<select>`의 `<option>`(값·글자·`disabled`·`hidden`·`selected`)과 `disabled`·`required`·`aria-invalid`·`aria-describedby`, 원본의 `input`(앱이 값을 바꾸고 낸 것도 따른다) |
| Combobox | 입력 칸의 `disabled`·`readOnly`·`aria-invalid`, 옵션 원천 `<option>` 목록과 `selected`(바뀌면 고른 값도 따른다) |
| ContextMenu | 영역의 `data-context-menu`(메뉴 id), 대상의 `data-context-target`, 항목은 Menu 와 같고 하위 메뉴를 여는 항목의 `aria-haspopup="menu"`·`aria-controls` |
| CommandPalette | Dialog 와 같고, 검색 칸의 `placeholder`(맨 위 단계의 자리 글. 처음 값으로 읽고, 단계 안에서는 코어가 바꿔 적는다), 루트의 `data-empty-title`·`data-empty-text`·`data-shortcut`(off 면 ⌘K 를 듣지 않는다), 목록의 `id` |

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
- `shared(key, make)`는 연결 층 하나(바닐라 `start()` 한 번, React Provider 하나)가 나눠 주는 공유 저장소다. 부품끼리 나누는 기록은 모듈 전역이 아니라 여기에 둔다. 지금 쓰는 키는 둘이다. 서랍 쌓임 `"cherrie:drawer-stack"`(Dialog·Drawer가 쓰고 AppShell이 맨 위 단에 닫기를 부탁한다), 막대 맞추기 `"cherrie:nav-sync:<이름>"`(같은 `data-cherrie-sync` 이름의 Sidebar·MobileNav가 고른 순번을 나눈다). 주지 않으면 기계 하나만의 저장소를 쓴다.
- `create`는 바깥을 건드리지 않는다. 공유 저장소 구독은 `connect()`에서 한다. 연결 층은 붙일 때(바닐라 mount, React `useEffect`) 부르고, 뗄 때 돌려받은 함수를 부른다. 그 함수는 여러 번 불러도 한 번만 돈다. 만들고 버린 기계(React StrictMode)는 아무것도 구독하지 않는다. 명세가 `createMachine`에 `mount: true`를 주면 `connect()`가 사건 `{ type: "$mount" }`를 한 번 보낸다. 붙은 뒤에야 할 일(처음 `change` 알림, 타이머 시작)을 여기서 한다. 만들고 버린 기계는 받지 않는다(OtpInput·TagInput·FileUpload). 첫 그림은 서버와 브라우저에서 같아야 한다(수화). 그래서 기기 시계·시간대에 기대는 글자는 붙은 뒤에 쓴다. 날짜 부품(Calendar·DateInput·DateRangeInput)은 첫 그림의 오늘을 기기 시계의 UTC 날짜(`date.js`의 `firstToday`)로 잡고, `$mount`에서 기기 시간대의 오늘로 바꾸며 오늘 표시(`aria-current="date"`)를 켠다. 오늘이나 범위(`min`·`max`)가 바뀔 때마다(붙기 전이든 뒤든, `$mount`의 오늘 바꾸기 포함) Tab이 닿는 날을 다시 잡는다(`calendar.js`의 `calLive`·`calRefocus`). 값·시작일·시작 달이 있으면 아무것도 옮기지 않고, 사람이 옮긴 Tab 날도 그대로 둔다. 보이는 달은 날 판을 보는 중이고 사람이나 `setView`가 옮기지 않았을 때만 Tab 날을 따라간다(달·연 고르기 판이면 옮기지 않는다). 서버는 UTC로 전날, 브라우저는 현지 시간대로 다음날인 때(한국 0시~9시)에 첫 그림의 오늘(UTC 전날)로 정한 범위·Tab 날이 남지 않게 하는 규칙이다. DateTimeInput의 시간대 줄도 붙은 뒤에 채운다. 계약 변경(0.2 7단계 input)
- 제어 값은 요청-승인이다. 연결 층이 `{ type: "$controlled", name, on: true }`로 「바깥이 이 값을 쥔다」고 알리면, 그 값을 바꾸는 사용자 조작(여는 단추, 닫기, Esc, 바깥 누르기, 고르기)은 상태도 효과도 바꾸지 않고 요청 `{ name, value }`만 쌓는다. 연결 층은 `takeRequests()`로 꺼내 `on<이름>Change(value)`를 부르고, 부모가 값을 바꾸면 `{ type: "$control", name, value }`로 보낸다. `$` 사건과 명세가 `facts`로 적은 사건(대화상자의 `native-close`, 메뉴 popover의 `toggle`)은 브라우저가 이미 한 일이라 관문을 지나지 않는다. 이때 연결 층이 부모에게 알리고, 부모가 받아들이지 않으면 부모 값으로 되돌린다. `ControlSpec.keep`이 있는 값(Combobox `value`·`open`)은 전이를 통째로 버리지 않고 그 값만 되돌린다(치는 글자는 남는다). `ControlSpec.normalize`는 바깥 값을 코어 꼴로 바꾼다(Combobox `value`의 `null`은 「값 없음」 `""`, 숫자는 글자).
- 승인 뒤 효과: 관문이 버린 사용자 전이의 효과(초점 옮기기, 알림, 표시줄 재기)는 요청과 함께 이름별로 기억한다. 그 이름의 `$control`이 와서 새 값이 요청한 값과 같으면(부모가 승인) `$control` 전이의 효과 가운데 기억한 것과 같지 않은 것을 먼저, 기억한 효과를 뒤에 낸다. 그래서 제어 Tabs의 →는 한 번에 다음 탭을 고르고 초점도 옮기고, 제어 Pagination의 「다음」은 초점을 「다음」에 둔다. 부모가 다른 값을 주거나 거부하면(다른 사용자 조작이 먼저 오면) 기억을 버린다. 늦게 온 승인이 낡은 초점을 옮기지 않는다. 모든 묶음(목록·입력·탐색)이 같은 관문을 쓰므로 부품마다 따로 하지 않는다. 같은 까닭으로 `ControlSpec.set`이 만드는 사건은 알림(`change`)을 내지 않아야 한다(부모가 정한 값·기본값은 알리지 않는다). 사용자 조작의 알림은 기억한 효과로 승인 뒤 한 번 나간다.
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

코어는 표준 DOM 이벤트 이름으로만 낸다: `click`, `keydown`, `pointerdown`, `mousedown`, `mousemove`, `focusin`, `focusout`, `input`, `toggle`, `cancel`, `close`, `beforetoggle`(popover가 열리고 닫히기 직전), `contextmenu`, `pointerenter`, `pointerleave`, `pointermove`, `pointerup`, `pointercancel`, `pointerover`. 입력 부품이 `change`, `paste`, `submit`, `dragenter`·`dragover`·`dragleave`·`drop`, `compositionstart`·`compositionend`, 거품이 없는 `focus`·`blur`를 더 쓴다.

| 표준 이름 | 바닐라 | React |
| --- | --- | --- |
| `click`, `keydown`, `pointerdown`, `mousedown`, `mousemove`, `contextmenu`, `pointermove`, `pointerup`, `pointercancel`, `pointerover` | 그대로 | `onClick`·`onContextMenu` 등 낙타 꼴 |
| `focusin`, `focusout` | 그대로 | `onFocus`, `onBlur`(React는 이 둘을 focusin·focusout으로 위임한다) |
| `focus`, `blur` | 그대로 | `onFocus`, `onBlur`. React는 자손에서 온 것을 걸러 그 요소 자신의 것만 넘긴다. 같은 부위가 `focusin`과 함께 내면 한 prop에서 차례로 부른다 |
| `input` | 그대로 | `onChange` |
| `submit`(form) | 그대로 | `onSubmit` |
| `toggle`(popover), `cancel`·`close`(dialog) | 그대로 | `onToggle`, `onCancel`, `onClose` |
| `change` | 그대로 | 요소에 직접 단다. React의 `onChange`는 `input`이라 작성자의 `onChange`는 가로채지 않는다. VNode의 `change`는 React에서 달리지 않는다 |
| `paste`, `submit`, `pointer*`, `drag*`·`drop`, `composition*` | 그대로 | `onPaste`, `onSubmit`, `onPointerUp` 등 낙타 꼴 |

처리기는 `(event, info)`를 받는다. 코어는 `event`에서 `key`, `isComposing`, `keyCode`, `button`, `detail`, `newState`, `clientX`, `clientY`, `pointerType`, `pointerId`, `timeStamp`, `shiftKey`·`ctrlKey`·`metaKey`·`altKey`, `defaultPrevented`, `preventDefault()`, `stopPropagation()`만 읽는다. 요소를 봐야 아는 사실은 연결 층이 모든 이벤트에 같은 방법으로 `info`에 채운다.

| `info` | 뜻 |
| --- | --- |
| `self` | 이벤트 대상이 듣개를 단 요소 자신인가(막 누르기) |
| `relatedInside` | `relatedTarget`이 뿌리 안인가(초점이 부품 밖으로 나갔나) |
| `relatedNone` | `relatedTarget`이 없는가. focusout이면 초점이 문서 밖(창 전환)이나 body로 갔다. 넘침 목록은 이때 상자를 열어 둔다 |
| `popoverInside` | 듣개 단 요소 안에 열린 popover가 있는가. Dialog는 이때 Esc를 막지 않는다(popover가 먼저 닫힌다) |
| `targetParts` | 대상에서 듣개를 단 요소까지 올라가며 만난 부위 이름(가까운 것부터) |
| `value` | 대상의 `value` |
| `focusVisible` | 대상이 `:focus-visible`인가(키보드 초점). 호버 카드가 포인터 초점에는 열지 않는다 |
| `inField` | 대상이 듣개 단 요소 안의 입력 칸(`input`·`textarea`·`select`·`contenteditable`·`data-no-drag`) 안인가. 하단 시트가 끌기를 시작하지 않는다 |
| `checked` | 대상의 `checked`(체크 상자·라디오) |
| `text` | `paste`의 붙여 넣은 글자 |
| `files` | `change`의 대상 `files`(파일 칸), `drop`의 `dataTransfer.files` |
| `noValidate` | `submit`을 누른 단추가 `formnovalidate`인가 |

이 넷은 `dom/facts.js`의 `eventFacts`가 채운다. 바닐라와 요소를 그리는 연결 층이 같이 쓴다.
| `targetItems` | 대상에서 올라가며 만난 모음 부위 항목의 열쇠(부위 이름 → 가장 가까운 항목의 `key`). 오른쪽 단추 메뉴의 대상 |

`pointerenter`·`pointerleave`도 표준 이름으로 낸다(React `onPointerEnter`·`onPointerLeave`). 코어는 여기서 `pointerType`을 더 읽는다(손가락이면 호버 카드가 무시한다).

`pointermove`·`pointerup`·`pointercancel`도 표준 이름이다(React `onPointerMove`·`onPointerUp`·`onPointerCancel`). 하단 시트의 끌기가 여기서 `pointerId`·`button`·`clientY`·`timeStamp`를 더 읽는다.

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

DOM이 필요한 일은 코어가 효과로 요청하고 `dom/effects.js`의 `createEffectRunner({ resolve, send, ownsDom, sendTo })`가 한다. `ownsDom`은 연결 층이 요소 자리를 직접 다루는가(바닐라만 참), `sendTo(el, event)`는 같은 부품의 다른 뿌리 `el`의 기계에 사건을 보낸다(바닐라만, `into-modal`이 쓴다). 실행기는 효과의 종류로만 갈라지고 부품을 모른다. 바닐라·React·나중의 Vue·Svelte가 같은 실행기를 쓴다.

| 효과 | 실행기가 하는 일 |
| --- | --- |
| `focus` | 초점. `onlyIfFocusIn`이 있으면 지금 초점이 그 부위 안(또는 `orBody`면 body)일 때만 |
| `focus-initial` | 규칙(`autofocus`, `tabbable`, `ref`)을 차례로 보고 첫 요소에 초점. 없으면 `fallback`에 `tabindex="-1"`을 달고 초점(`preventScroll`은 이때만) 규칙 `ref`에 `makeFocusable`을 주면 고른 요소가 초점을 받지 못할 때 그때 `tabindex="-1"`을 단다 |
| `remember-focus` | 지금 초점이 있는 요소를 `id`로 기억한다(문서 몸통이면 기억하지 않는다) |
| `restore-focus` | `prefer`가 있으면 그리로, 없으면 같은 `id`로 기억한 요소로 초점을 돌리고 기억을 지운다 |
| `read-headings` | `within`(없으면 `target`의 문서) 안 제목(`selector`, 기본 `h2[id], h3[id]`)을 읽어 `then`에 `items: [{ id, label, level }]`로 보낸다. 이름은 `data-toc-label`, 없으면 제목 글자(제목 자신을 가리키는 링크와 `aria-hidden`은 뺀다) |
| `show-modal`, `close-modal` | `<dialog>`의 `showModal()`·`close()` |
| `show-popover`, `hide-popover` | `showPopover()`·`hidePopover()`. `show-popover`에 `raise`가 있으면 이미 떠 있어도 열린 모달이 있을 때 닫았다 다시 띄워 모달 위로 올린다(DOM 자리는 그대로) |
| `into-modal` | 바닐라 전용(실행기 `io.ownsDom`이 참일 때만). 열린 모달 안에 같은 `data-cherrie` 뿌리가 없으면 대상을 맨 위 모달 안으로 옮기고, 모달이 없으면 옮겨 둔 대상을 원래 자리로 돌린다. 모달 밖 popover는 맨 위 층에 있어도 눌리지 않기 때문이다. 맨 위 모달은 열린 차례(문서의 `beforetoggle` 사건으로 적은 차례)로 정한다. 옮긴 모달이 닫히면 대상을 다음 맨 위 모달이나 원래 자리로 옮기고, 떠 있었으면 다시 띄운다. 모달 안에 같은 뿌리가 따로 있으면 옮기지 않고 `handoff`를 그 뿌리의 기계에 보내고(`io.sendTo`), 보냈으면 `then`을 이 기계에 보낸다(토스트를 모달 안 영역에 넘기고 이쪽에서 거둔다). React·Vue 실행기는 아무것도 하지 않는다 |
| `exit` | CSS 나가는 움직임의 `animationend`(없으면 600ms, 움직임 줄이기면 바로)를 기다렸다가 `then`을 코어에 보낸다 |
| `place` | 바닐라 전용(실행기 `io.ownsDom`이 참일 때만). `target` 요소를 `container` 안 `before` 앞(없으면 끝)으로 옮긴다. 이미 그 자리면 두어 초점이 빠지지 않게 한다. 넘침 목록이 원본 항목을 줄과 상자 사이로 옮긴다. React·Vue 실행기는 아무것도 하지 않는다(작성자가 제어 값 `count`로 항목을 제자리에 그린다) |
| `scroll-top` | 담는 칸을 맨 위로. `top`이 있으면 그 자리로(하단 시트가 맨 위에서 위로 끈 손가락만큼 본문을 민다) |
| `scroll-into-view` | 대상이 보이게 스크롤한다. `container`가 있으면 그 칸의 `scrollTop`만 맞추고(`block` 기본 `nearest`, `margin`만큼 띄운다), 없으면 브라우저 `scrollIntoView`에 맡긴다(움직임 줄이기면 바로). `block`은 `nearest`·`center`·`start`·`end` |
| `pointer-capture` | `setPointerCapture(pointerId)`, `release`면 놓는다. 끄는 동안 포인터가 요소 밖으로 나가도 사건을 받는다 |
| `position` | anchor positioning이 없는 브라우저에서만 기준 요소 아래(자리가 없으면 위)에 둔다 |
| `announce` | 알림 칸의 글자를 비웠다가 30ms 뒤 다시 적는다(같은 문장도 다시 읽힌다. 옛 복사 단추와 같다) |
| `emit` | 이벤트를 낸다(`native`면 `Event`, 아니면 `CustomEvent`). `cancelable`이면 막혔을 때 `otherwise`, 아니면 `then`을 보낸다. `detail`의 최상위 `Ref`는 요소로 바꾼다 |
| `set-prop` | 요소의 살아 있는 값(property)을 다를 때만 한 번 쓴다(원본 select 의 `selectedIndex`, 라디오 `checked`). 속성 묶음의 `value`와 달리 다시 그릴 때 되쓰지 않아 앱이 바꾼 값을 덮지 않는다. 모음 부위면 모두에 쓴다 |
| `timer`, `cancel-timer` | 이름 붙은 타이머 |
| `request-submit` | `target`(form)의 `requestSubmit()` |
| `remember-focus` | 지금 초점이 있는 요소를 `id`로 기억한다(문서 몸통이면 기억하지 않는다) |
| `restore-focus` | `prefer`가 있으면 그리로, 없으면 같은 `id`로 기억한 요소로 초점을 돌리고 기억을 지운다 |
| `autosize` | `target`(글 칸)의 높이를 글에 맞춘다 |
| `scroll-end` | `target`을 끝(맨 아래)으로 넘긴다. `smooth`면 부드럽게, 움직임 줄이기면 바로 |
| `observe-overflow` | `target`의 크기·스크롤 치수를 사건 `then`으로 보낸다(처음·넘길 때·크기가 바뀔 때, `children`이면 자식의 크기가 바뀔 때도(자식이 바뀌면 새 자식을 다시 본다), `content`면 안에 요소·글자가 더해질 때). 같은 `id`로 다시 걸면 앞 감시를 끊는다. 실행기가 없어질 때 모두 끊는다 |
| `measure` | 대상 요소들을 재어(`offsetLeft`·`offsetWidth`·`rect`·스크롤 값과 `css`로 고른 계산 스타일) `then`에 `boxes`로 붙여 보낸다 |
| `observe`, `unobserve` | 이름(`id`) 붙은 지켜보기. `on`은 `scroll`(대상 자체·가장 가까운 스크롤 조상·창, 붙일 때 한 번 보낸다), `resize`(ResizeObserver, `viewport`면 창 크기), `media`(미디어 질의, 붙일 때 한 번). 같은 `id`로 다시 부르면 앞의 것을 끈다. 뗄 때 모두 끈다. `tab-loop`은 걸린 동안 Tab·Shift+Tab이 대상 안 보이는 초점 자리의 끝과 처음에서 감아 돈다(popover처럼 브라우저가 가두지 않는 칸) |
| `listen-key`, `unlisten` | 문서의 `keydown`에서 `keys`의 키가 오면 `{ ...then, key }`를 보낸다(`capture`·`prevent` 선택). `id`로 뗀다. 말풍선·호버 카드의 Esc |
| `clipboard` | `text`(또는 `from` 요소의 글자를 줄 단위로 읽은 것: 블록 자식 줄마다 `textContent`를 `"\n"`으로 잇고 빈 줄도 남긴다)를 `target`(없으면 `from`, 둘 다 없으면 지금 창)의 문서에서 클립보드에 쓴다. 되면 `then`, 안 되거나 `timeout`(기본 1000ms) 안에 답이 없으면 `otherwise`(없으면 보내지 않는다) |
| `select-text` | `target`의 글자를 고른다(입력 칸은 `select()`). 복사가 안 될 때 직접 복사하게 |
| `read-text` | `target`의 지금 글자(입력 칸은 `value`, 그 밖은 `textContent`)를 읽어 `then`에 `text`로 더해 보낸다. 복사 단추가 누른 때의 값을 읽는다 |
| `measure-into` | `target`의 자리(왼쪽·폭)를 재서 `into`에 CSS 변수(`vars.left`·`vars.width`)로 적는다. `reveal`이면 `into`를 가로로 스크롤해 `target`을 보인다 |
| `validity` | 입력 칸의 `setCustomValidity(message)`. 폼 검사가 다른 부품이 건 오류를 알아본다 |
| `replay` | 한 번 도는 움직임(오류 흔들림)을 다시 돌린다. `attr`를 지웠다가 다시 달고 `animationend`에 지운다. 움직임 줄이기면 달지 않는다 |
| `select` | 입력 칸의 글자를 모두 고른다 |
| `pick` | 요소를 누른다(숨긴 파일 칸의 고르기 창). `select`가 있으면 대상들 안에서 그 선택자에 맞는 요소를 문서 차례로 모두 누른다(FilterBar 「초기화」의 칩). `among`이 있으면 그 이름으로 기억한(`mark`) 요소 가운데서만 누른다 |
| `mark`, `unmark` | `mark`는 대상 안에서 `select`에 맞는 지금 요소들을 `id` 이름으로 기억에 더한다. `unmark`는 그 이름의 기억을 지운다(실행기를 없애도 지운다) |
| `request` | 대상(또는 그 안의 `select`에 맞는 것) 부품 뿌리에 `cherrie:request` 사건(`detail`: `event`)을 낸다. 받는 부품은 명세 `requests`에 든 사건 이름만 제 기계로 보낸다(MultiSelect `clear`: 꺼진 상자도 지우고 초점을 옮기지 않는다) |
| `warn` | 개발자 도구에 `Cherrie: <message>`를 알린다(코어는 콘솔을 모른다) |
| `restore-default` | 대상(또는 그 안의 `select`에 맞는 것) 폼 조작부를 처음 값으로 되돌린다. 처음 값은 연결 층이 정한다(바닐라는 `defaultSelected`·`defaultChecked`·`defaultValue`, React·Vue 는 처음 본 값). 바뀐 것만: 체크 칸·라디오는 click, select 는 고른 뒤 `change`, 그 밖은 원형 setter 뒤 `input`·`change` |
| `move`, `move-back` | 대상 요소들을 `into` 끝으로 옮기고 원래 자리에 표시를 남긴다. `move-back`은 표시 자리로 되돌린다. 프레임워크가 그린 요소는 옮기지 않고 그 요소를 그린 연결 층 그릇(`movable` 부위)을 옮긴다. 실행기를 없애면 옮겨 간 것을 모두 되돌리고, 옮겨 간 곳이 든 열린 대화상자를 닫는다(FilterBar 묶음을 시트 몸으로) |
| `fill` | 사용자가 친 것처럼 칸에 글자를 넣는다(value를 바꾸고 `input`·`change`를 낸다). 묶음 부품(DateTimeInput)이 품은 다른 부품의 칸을 바꿀 때 |
| `observe-resize` | `targets`의 크기가 바뀌거나 글꼴을 다 읽으면 `then`을 보낸다. 같은 `id`는 바꿔 단다 |
| `watch-overflow` | 가로로 넘치는 칸에 앞·뒤로 더 있음을 `data-overflow-start`·`data-overflow-end`로 알린다(스크롤·크기 바뀜마다). 옛 `00-core.js`의 가로 넘침 표시 |
| `fit` | `items`를 모두 보이고 `container`가 가로로 넘치면 뒤에서부터 숨긴다(앞 `keep`개는 남기고, `alongside[i-1]`도 같이). 넘치지 않으면 `reserve`를 숨긴다. 숨긴 수를 `{ ...then, count }`로 보낸다 |
| `place-point` | 대상을 뷰포트의 한 점(또는 `at` 요소의 아래쪽)에 fixed 로 두고, 넘치면 점의 왼쪽·위로 뒤집어 `then`에 `{ flipX, flipY, x, y }`를 붙여 보낸다 |
| `measure-fit` | 열린 대상의 상자를 재어 `then`에 `{ flip, shift }`(오른쪽으로 넘침, 위아래로 옮길 px)를 붙여 보낸다 |
| `listen`, `unlisten` | 대상이 든 문서·창에 이름 붙은 듣개를 단다. `outside`면 대상 밖에서 난 것만, `key`면 그 키(`mod`: Ctrl·⌘)만 받고, `prevent`면 기본 동작을 막고 `then`을 보낸다. 실행기를 없애면 모두 뗀다 |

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

### 탐색·쪽 틀(7단계 묶음 D)

- Tabs는 `role="tablist"`·`tab`·`tabpanel`로 찾는다. 패널은 탭의 `aria-controls`가 가리키는 id로 먼저 찾아(뿌리 밖이어도 된다, 0.1과 같다) 없으면 뿌리 안의 `role="tabpanel"`을 쓴다. 고른 탭은 `aria-selected`·`data-selected`·`tabindex`를 함께 바꾸고, 패널은 고른 탭이 가리키는 것만 보인다. 표시줄(`indicator`)은 목록 맨 앞에 만들어 넣고 고른 탭을 재어(`measure`) 목록의 `--_x`·`--_w`·`--_px`와 `data-ready`로 놓는다. 분할 단추는 뿌리의 `data-variant="segmented"`(React·Vue는 `variant`)로 안다. 목록이 가로로 넘치면 `data-overflow-start`·`data-overflow-end`를 단다(지금 00-core의 넘침 표시를 코어로 옮겼다). 이벤트는 `cherrie-tabs:change`이고 옛 붙임표 이름은 내지 않는다(migrate가 바꾼다).
- Sidebar·MobileNav는 같은 코어다. `aria-current`를 원천으로 `data-current`를 함께 단다. 뿌리에 `data-select`가 있을 때만 누른 항목이 지금 쪽이 되고 `cherrie-<이름>:select`를 낸다. 하위 목록 단추는 `aria-controls`+`aria-expanded`를 단 단추이고, 가리키는 목록의 `hidden`을 맞춘다.
- MobileMenu(전체 화면 메뉴)는 Dialog 코어를 쓴다. 다른 점은 셋이다. 여는 단추에 `aria-expanded`·`data-expanded`, 첫 초점은 첫 링크, 링크를 누르면 닫는다.
- Stepper 뿌리는 `data-step`(지금 단계 번호, 0부터)이다. 단계는 `aria-current="step"`·`data-current`·`data-status="done"`, 낭독 글자는 `data-cherrie-part="status"` 부위에 채운다.
- Pagination은 안을 모두 그린다(VNode). 쪽 단추·이전·다음에 id를 달아 누른 단추가 다시 그려져도 초점을 돌린다. 이벤트는 `cherrie-pagination:change`. `data-page`는 코어도 적으므로 값이 바뀔 때만 앱의 지시로 따른다.
- Sidebar·MobileNav 뿌리에 `data-cherrie-sync="<이름>"`이 있으면 같은 연결 층 안 같은 이름의 막대끼리 고른 순번을 맞춘다(AppShell의 데스크톱 사이드바와 서랍 속 사이드바). 받은 쪽은 `aria-current`만 옮기고 알림을 내지 않는다. 이름이 없는 Sidebar가 앱 틀(`data-cherrie="app-shell"`) 안에 있으면 그 틀의 id(없으면 `app-shell`)를 이름으로 쓴다. 그래서 틀 안의 사이드바끼리는 이름을 달지 않아도 맞는다(옛 `app-shell.js`와 같은 범위).
- AppShell은 상세 칸(`data-cherrie-toggle="칸 id"` 단추의 `aria-expanded`·`data-expanded`, 칸의 `hidden`)을 맡는다. 열면 칸 제목으로 초점·`data-entering`(여는 움직임이 끝나면 지운다)·`cherrie-app-shell:detail-open`, 닫으면(칸 안 `data-cherrie-close`, 칸 안 Esc, 단추) 연 단추로 초점·`detail-close`. API `openDetail(칸 id, opener)`로 열었으면 닫을 때 `opener`로 초점이 돌아간다. `opener`는 요소의 id 글자나 요소(`id` 칸이 있는 것)다. 요소를 받으면 상태에는 그 id 만 두고, id 가 빈 요소에는 임시 id `cherrie-back-<번호>`를 단다. `opener`가 없으면 열 때 초점이 있던 요소로 돌아간다. 서랍 안 링크를 누르면 서랍 쌓임의 맨 위 단을 닫는다. 서랍은 Drawer 부품이다.
- TableOfContents(`data-cherrie="toc"`)는 링크가 가리키는 절(`{ idref: "href", from: "link" }`)을 재어 지난 마지막 절의 링크에 `aria-current="location"`·`data-current`를 달고 `cherrie-toc:change`를 낸다. 기준선은 `data-offset`, 없으면 스크롤 상자의 `scroll-padding-top` + 8px + 절의 `scroll-margin-top`이다. 접힘(`data-folded`)은 `data-fold` 폭 질의나 뿌리의 계산 값 `--_folded: 1`(클래스 `cherrie-toc--fold`, 접힌 쪽 틀의 옆 칸)이다. 접히면 만들어 넣은 단추가 `data-open`을 여닫는다.
- Frame(`data-cherrie="frame"`)은 popover 서랍 영역이 열린 동안 다른 영역에 `inert`를 달고, `beforetoggle`(닫힘)에서 먼저 푼다. 열면 서랍 안 지금 항목, 바깥 누르기로 닫혀 초점이 갈 곳이 없으면 `popovertarget` 단추로 초점. 틀이 접는 폭(768px, `data-fold-at="lg"`면 1024px) 이상이 되면 서랍을 닫는다. `data-frame-view` 단추가 `data-view`를 바꾸고 그 칸 제목으로 초점, 건너뛰기 링크(`{ linkTo: "region" }`)의 대상 칸이 숨었으면 보이는 swap 칸으로 간다.
- TopNav는 `data-scroll-target`이 가리키는 상자(없으면 가장 가까운 스크롤 조상)를 지켜 `data-scrolled`를 단다. ScrollArea는 CSS 스크롤 타임라인이 없을 때만 `data-at-top`·`data-at-bottom`(`"true"`/`"false"`, 지금 CSS와 맞추려고 값이 있다)을 단다.

### Field(폼 검사)·입력 부품의 오류 칸

- 폼 검사(`field-validate`)는 클래스를 읽지 않는다. 오류 칸은 칸에서 가장 가까운 `[data-cherrie-part="field"]`의 맨 끝에 만들고, 없으면 칸 바로 뒤에 둔다(`GenerateSpec.each`와 `Placement.closest`). 스크립트 태그 묶음의 디자인 층(`src/js/00-core.js`)은 폼 검사 폼을 제출하는 순간(문서의 잡기 단계, 폼 검사보다 먼저) 그 폼 안의 표지 없는 칸 묶음 `.cherrie-field`에 `data-cherrie-part="field"`를 달아 준다(쪽을 열 때 달면 서버가 그린 React 마크업의 수화가 어긋난다). 그래서 0.1 마크업도 오류 칸이 묶음 끝(도움말 아래)에 온다. React·Vue 부품은 이 표지를 달지 않는다. 흔들림(`replay`의 `data-shake`)은 칸에서 가장 가까운 `[data-cherrie-part="wrap"]`에, 없으면 칸에 건다(`replay`의 `closest`).
- 오류 칸을 스스로 그리는 부품(DateInput·DateRangeInput·DateTimeInput·TimeInput·NumberInput·OtpInput·TagInput)은 뿌리에 값 없는 표지 `data-cherrie-error-owner`를 단다(`core/field-error.js`의 `ERROR_OWNER`). 폼 검사는 칸을 읽을 때 이 표지가 조상(자신 포함)에 있는지 본다(`ReadSpec.ancestor`). 표지 안의 칸이 `setCustomValidity`로 틀렸으면 그 부품이 문장을 보이므로, 폼 검사는 틀림 표시·초점·흔들림만 하고 오류 칸과 `aria-describedby`를 더하지 않는다. 필수 칸이 비어 틀렸으면 폼 검사가 오류 칸을 만든다. 부품 이름으로 가리지 않는다.
- 칸은 `live` 모음 부위다. `submit`에서는 모든 칸을, 입력(`input`·`change`)에서는 바뀐 칸과 같은 `name`의 칸만 다시 읽는다(`PartSpec.live`의 `{ full: ["submit"], group: "name" }`). 코어는 일부만 받은 칸을 지금 목록에 열쇠로 얹는다.
- `submit`은 폼에서 잡기 단계(`capture`)로 듣는다. 옛 스크립트는 `document`에서 들었다.

### Combobox(비동기)

- `cherrie-combobox:query`의 `detail`은 `{ q, id }`다. `id`는 요청마다 하나씩 는다.
- 응답은 `setOptions(list, meta)`로 준다. `meta`에 `{ id }`나 `{ q }`를 주면 마지막 요청과 같을 때만 받고, 늦게 온 옛 응답은 버린다. `meta`가 없으면 늘 받는다(지금 스크립트와 같다).
- 기다리는 동안 칸을 떠나면 그 요청을 버린다. 불러오는 중(`aria-busy`)을 끄고, 다음에 열 때 다시 요청한다.
- 한글 조합 중인 키(`isComposing`, Safari는 `keyCode` 229)는 고르기·이동에 쓰지 않는다.

### 떠 있는 층·알림(7단계 float)

- 떠 있는 층의 자리는 `core/float.js`가 맡는다. `createAnchor(init)`가 anchor 이름과 양쪽 `style`을, `placeEffect(떠 있는 부위, 기준 부위)`가 `position` 효과를 낸다. Menu·Combobox·Popover·HoverCard가 같이 쓴다.
- Tooltip: 말풍선은 `role="tooltip"`, 열림은 값 없는 `data-open`, 놓인 쪽은 `data-side`(top·bottom)·`data-align`(start·center·end)을 말풍선에서 읽어 그대로 다시 적는다. Esc로 닫으면 뿌리에 `data-dismissed`를 달고 다시 가리킬 때 뗀다.
- Toast·Banner는 닫을 때 `data-closing`을 달고 `exit` 효과 뒤에 뺀다(배너는 `hidden`). 배너의 `cherrie-banner:dismiss`는 막을 수 있다.
- BottomSheet는 Dialog 기계를 그대로 쓰고(`createDialog`의 `extend`) 높이 단계와 끌기만 더한다. 패널·몸·손잡이는 `data-cherrie-part`로 찾는다(서랍과 같다). 높이는 연 뒤 `measure`로 잰다: 뿌리의 `clientHeight`, 패널의 `offsetHeight`와 계산된 `translate`. `translate`가 `none`이면 가운데 상자(`--adaptive`의 넓은 화면)로 보고 `--_y`를 두지 않고 끌지 않는다. 클래스는 읽지 않는다. 창 크기는 `observe` resize, 본문의 `data-at-top`은 `observe` scroll로 맞춘다. 제어 값은 `open`과 `snap`(React `snap`·`defaultSnap`·`onSnapChange`). 바닐라는 뿌리의 `data-snap`으로 시작한다. `data-dismissible="false"`면 Esc·막 누르기(닫기 요청에 `via`가 붙는다)·끌어 내리기로 닫지 않는다.
- OverflowList는 줄(`track`)·항목(`item`)·+N 단추(`more`)·상자(`panel`)·상자 목록(`list`)을 `data-cherrie-part`로 찾는다. 뿌리 끝에 숨은 측정 상자(`measure`, `aria-hidden`)와 그 안의 측정 단추(`gauge`, +N 단추와 같은 클래스, 글자 「+전체 개수」 고정)를 만들어 넣는다. 연결되면 `observe` resize로 줄·항목·측정 단추를 지켜보고, 바뀌면 다음 틱에 `measure`로 줄의 `clientWidth`·`column-gap`·좌우 안쪽 여백, 측정 단추와 항목의 `rect.width`를 잰다. +N 자리는 옛 스크립트처럼 「+전체 개수」 폭으로 잡는다. 보이는 단추는 글자가 바뀌므로 재지 않는다. 폭 0(그려지기 전의 측정 단추, 닫힌 상자의 항목)은 잰 값으로 받지 않고 앞서 잰 폭을 쓴다. 셈은 옛 스크립트와 같다: 다 들어가면 모두, 아니면 앞에서부터 「항목 + 간격 + 단추」가 들어가는 데까지, `data-max`가 위 끝. 바닐라는 `place`로 원본 항목을 옮긴다(뒤에서부터 「다음 항목 앞」에 놓아 원래 순서를 지킨다). 제어 값은 `count`(수)다. React는 `onCountChange`로 받은 개수만큼 Track에, 나머지는 PanelList에 그린다. 제어 중에는 잰 폭은 남기고 개수와 옮기기만 되돌린다(`keep`).
- Toast 영역(`data-cherrie="toast"`)은 작성자가 마크업에 둔다. 코어와 연결 층(`start`)은 처음 띄울 때 영역을 만들지 않는다. 스크립트 태그 묶음만 영역이 없을 때 기본 영역을 만든다(아래 계약 변경 기록의 「전환(알림 편의)」 행). `show(opts)`는 `{ id, close }`를 돌려준다. 영역은 `popover="manual"`로 맨 위 층에 뜬다. 열린 모달 안에 토스트 영역이 있으면 그 영역에, 없으면 문서 영역에 띄운다. 바닐라는 문서 영역을 열린 모달 위에 띄울 때 영역을 모달 안으로 옮기고(`into-modal`), 모달이 닫힌 뒤 띄우면 원래 자리로 돌린다. React는 영역을 옮기지 않으므로 `Dialog.Content` 안에 `<Toast.Region>`을 두고 그 `<Toast>` 공급자로 띄운다. 단추(`data-cherrie-toast`)는 `data-cherrie-toast-region="<영역 id>"`로 영역을 고르고, 없으면 위 규칙의 영역 하나에만 묶인다.
- CopyButton: 말풍선은 처음부터 `popover="manual"`이다. 단추에 글자도 `aria-label`도 없으면 지금 복사할 글자로 이름을 지어 단다(「<글자> 복사」, 40자 넘으면 「복사」). 다시 읽은 `aria-label`이 지어 단 이름과 같으면 작성자 이름으로 보지 않는다.
- InlineConfirm: 시작 단추는 `data-cherrie-part="start"`, 확인 단추는 `data-cherrie-part="confirm"`, 취소는 `data-cherrie-close`. `cherrie-inline-confirm:confirm`의 `detail`은 `{ done, fail }`이고, 막지 않으면(`preventDefault` 없음) `data-async`가 아닐 때 바로 끝낸다.

### TreeList

- 항목의 깊이는 조상 `role="treeitem"` 수다. 가지 항목은 `aria-expanded`를 달고 바로 안에 `role="group"` 하나를 둔다. 묶음은 문서 차례로 가지 항목과 짝짓는다.
- 항목 이름은 `[data-cherrie-part="label"]`의 글자다. 코어가 `aria-label`로 함께 적는다(`aria-labelledby`가 있으면 건드리지 않는다). 갈매기(`[data-cherrie-part="caret"]`)를 거친 누르기는 펼침만 바꾼다.
- 사건 이름은 `cherrie-tree-list:select`·`:check`·`:toggle`이다(부품 이름에서 나온다). 0.1과 그 전 0.2 판의 `cherrie-tree:*`는 별칭 없이 바뀌었고, `scripts/migrate`가 옮긴다.
- 체크 트리의 장식 체크 상자(`aria-hidden`)는 건드리지 않는다. 디자인 CSS가 항목의 `aria-checked`로 상자를 그린다.

## 계약 변경 기록

| 판 | 바뀐 것 | 소비자가 할 일 |
| --- | --- | --- |
| 0.2.0 정밀 타입 | 타입만 바뀌었다(실행 동작 같음. 명세의 옵션 15개에 타입 글 `propType`을 더했다). `ComponentSpec<A, E, P, O, C>`의 타입 인자가 부위 이름 하나에서 명령형 API·사건 표·부위 표·옵션 표·제어 값 표 다섯으로 바뀌고, 타입 전용 표지가 `__parts`에서 `__types`로 바뀌었다. `Machine<S, A>`와 `createMachine<S, A>`가 API 타입을 싣는다. 알림 효과의 꼴 `Emit<E, K>`, 꺼내는 타입 `SpecApi<S>`·`SpecEvents<S>`, `NoApi`·`NoEvents`·`ApiShape` 추가. 코어 명세는 `<이름>Spec` 타입으로 선언한다. 타입을 가리지 않고 명세를 받는 자리(`nested`, 바닐라 `start`의 목록)는 `AnySpec`이다. Upload 사건의 파일은 `File`, `DatetimeInputApi.setValue`는 `string \| null`, API가 받는 배열은 `readonly` 배열 | `ComponentSpec<"root" \| …>`로 부위 이름을 적던 곳은 타입 인자를 지우거나 `DialogSpec` 같은 명세 타입을 쓴다. 명세를 직접 만들 때 API·사건 타입을 주려면 `ComponentSpec<MyApi, MyEvents>`로 적는다(`type`이든 `interface`든 된다). 코어 모듈을 더할 때는 `api`가 돌려주는 객체에 `/** @satisfies {<부품>Api} */`를 붙이고 메서드 인자마다 타입을 적는다 |
| 0.2.0 배포 빌드 | 타입만 바뀌었다(실행 동작 같음). `ControlSpec<S>`의 기본 상태 타입과 `set`의 값이 `any`에서 `unknown`으로. `ComponentSpec<Part>`에 부위 이름을 싣는 타입 인자와 타입 전용 표지 `__parts`(실행 때 없다) 추가. `createMachine`의 `api` 함수 인자가 `any[]`에서 `never[]`로 | 제어 값의 `get`·`set`에서 상태나 값을 읽을 때 타입을 적는다(`get: (s: MyState) => …`). 명세를 직접 만들면 고칠 것이 없다(부위 이름을 적지 않으면 `string`) |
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
| 7단계 Chat | `Ref`에 `closest`·`inner`(그 요소를 품은 부위·그 안의 부위, `data-cherrie-part`로 찾는다), emit detail 의 `text`(요소 대신 보이는 글자), 효과 `request-submit` 추가(제안 단추의 값 넣기는 입력 묶음의 공용 `fill`을 쓰고 초점은 `focus` 효과로 옮긴다) | DOM 실행기가 효과의 참조를 풀 때 따른다. 디자인 그리기는 메시지·글 칸에 부위 이름표를 단다 |
| 7단계 넘침 감시 | 효과 `observe-overflow`·`unobserve`·`scroll-end`·`autosize` 추가. 크기·스크롤 치수가 사건으로 코어에 온다. `content` 감시는 더해진 요소와 글이 든 글자 노드를 늘어남으로 센다 | DOM 실행기가 감시를 걸고 끊는다. 넘침 표시와 「바닥을 보고 있나」는 코어가 치수로 셈한다 |
| 7단계 검토 반영(생성 타입) | `ReadSpec.propType`·`internal` 추가. Composer `disabled`는 `aria-disabled="true"`를 참·거짓으로 읽는다 | 생성 타입: Composer `disabled?: boolean`, Timestamp `now?: Date \| string`, Chart `count`·`drawn`은 prop에서 빠진다. 연결 층은 `internal` 옵션을 prop에서 받지 않는다 |
| 7단계 검토 반영(ChatPanel) | `ReadSpec.fact` 추가. 요소를 그리는 연결 층이 뿌리의 옵션 속성(`attr`)을 지켜보다 바뀌면 다시 읽는다 | 앱이 `panel.hidden`을 직접 바꾸면 코어가 열림을 맞춘다(바닐라는 이미 문서 감시로 읽었다). React 공급자의 `hidden` prop은 처음 값만 정한다 |
| 7단계 ChatPanel | 효과 `remember-focus`·`restore-focus` 추가 | DOM 실행기가 id 별로 초점 요소를 기억하고 돌려준다. 브라우저가 돌려주지 않는 모달 아닌 창(ChatPanel)이 쓴다 |
| 7단계 넘침 표시 | 명세 `overflow` 추가. `observe-overflow`에 `children`(자식의 크기도 본다. 자식이 바뀌면 다시 건다) 추가 | 표 감싸개(`Table.Wrap`)의 생성 부품이 `overflow` 명세를 붙인다. 코드 블록의 코드 칸은 CodeBlock 코어가 같은 셈(`overflowFlags`)으로 `data-overflow-start·end·bottom`을 단다. 바닐라는 지금처럼 00-core 의 넘침 감시가 단다 |
| 7단계 묶음 D | 효과 `measure`·`observe`·`unobserve`와 타입 `Measure`·`ScrollState` 추가 | 실행기를 이 판으로 올린다. 모르는 효과는 오류를 던진다 |
| 7단계 묶음 D | `Machine.children(part, key?)`: 여러 개인 부위는 요소마다 내용을 받는다 | 연결 층은 여러 개인 부위에도 `children(이름, 키)`를 불러 채운다 |
| 7단계 묶음 D | `ControlSpec.type`에 `"number"` 추가(Pagination `page`, Stepper `step`) | 생성기는 `page?: number`·`onPageChange(page: number)`로 쓴다 |
| 7단계 묶음 D | 요소를 그리는 연결 층은 제어 값·`default<이름>`을 기계를 만들 때 첫 상태에 넣는다. 그때 낸 효과는 붙은 뒤 실행한다. **아래 「묶음 D 반대 검토」 행이 바꿨다**: 항목을 모르는 첫 상태에 넣으면 항목 기준 값(탭·접이 항목·단계)이 버려져 서버 그리기 첫 화면이 틀렸다 | 없음(연결 층 규칙) |
| 7단계 묶음 D | Accordion 제어 값 `value`(열린 절의 값, 빈칸으로 이음. 절 값은 `data-value`→id→순번). 제어 중이면 머리 누르기·`toggle()`은 요청(`onValueChange`)만 낸다. 브라우저가 연 것(찾기)은 사실(`native-toggle`) | 절마다 `open`을 주던 React 작성자는 뿌리의 `value`·`defaultValue`로 옮긴다 |
| 7단계 묶음 D | 찾기 `{ idref, from }`를 바닐라 찾기가 구현(가리키는 요소 모두) | 없음 |
| 7단계 묶음 D | Dialog 코어를 다른 부품이 다시 쓰도록 `createDialog(init, { first, closeOn, expanded })` | 없음(코어 안의 재사용) |
| 7단계 묶음 D 후속 | 공유 저장소 키 `"cherrie:nav-sync:<이름>"`와 Sidebar·MobileNav 옵션 `data-cherrie-sync` | AppShell의 두 사이드바를 맞추려면 둘에 같은 `data-cherrie-sync`를 단다(옛 스크립트는 앱 틀 안을 클래스로 찾았다) |
| 7단계 묶음 D 후속 | `ScrollState`에 `top`(상자의 화면 위 자리, 창은 0)·`scrollPaddingTop` | 실행기를 이 판으로 올린다 |
| 7단계 묶음 D 후속 | 찾기 `idref`가 `href`면 `#` 뒤를 id로 읽는다. 찾기 `{ linkTo }` 추가 | 바닐라 찾기를 이 판으로 올린다 |
| 7단계 묶음 D 후속 | 이벤트 이름 `beforetoggle` 추가(Frame 서랍) | React 연결 층은 `toggle`처럼 요소에 직접 단다 |
| 7단계 묶음 D 후속 | TableOfContents·Frame은 `data-cherrie="toc"`·`"frame"`으로 붙는다. 늘 접는 목차는 `--_folded: 1`(CSS가 `cherrie-toc--fold`에 준다) | Frame 마크업에 `data-cherrie="frame"`을 단다(옛 스크립트는 클래스로 찾았다) |
| 7단계 묶음 D 후속 | 효과 `remember-focus`·`restore-focus` 추가(묶음 E와 같은 이름·모양) | AppShell 상세 칸이 API로 열린 뒤 닫힐 때 opener나 열 때의 초점 요소로 돌아간다 |
| 7단계 묶음 D 후속 | 지켜보기 `tab-loop`, 초점 규칙 `ref`의 `makeFocusable` 추가 | Frame 서랍이 열린 동안 Tab을 가두고, 칸 제목에는 초점을 옮길 때만 `tabindex="-1"`을 단다(옛 동작) |
| 7단계 묶음 D 후속 | 효과 `read-headings`, 읽기 칸 `elements`(`<wbr>`을 뺀 자식 요소 수)·`exclusive` 추가 | 목차의 `build`·`fromHeadings`·`<wbr>` 끊기. `exclusive` 읽기(지금 쪽의 `aria-current`)는 React에서 작성자가 한 항목에라도 주면 모음 전체를 작성자가 맡는다 |
| 7단계 묶음 D 반대 검토 | `createMachine` 관문: 막힌 사용자 전이의 효과를 기억했다가 같은 값의 `$control`(승인) 때 낸다. 다른 값·다음 사용자 조작이면 버린다. Tabs `ControlSpec.set`은 알리지 않는다(`silent`) | 연결 층은 할 일 없음. 코어를 짓는 쪽은 `ControlSpec.set`이 알림을 내지 않게 한다 |
| 7단계 묶음 D 반대 검토 | 요소를 그리는 연결 층: 기계를 만들 때 `$control`을 보내지 않는다. 붙기 전 그림은 작성자 prop에서 읽은 항목으로 만든 미리 보기 기계로 그리고, 처음 값은 붙은 뒤 첫 맞추기에서 넣는다. 코어가 바로잡은 제어 값은 한 번만 요청한다(묶음 C와 같은 `give`·`fixed`·`sameValue`). Tabs·Stepper는 항목을 모를 때 받은 값을 대기 값으로 둔다 | 다른 연결 층(Vue)은 `inst.view()`로 내용을 묻는다 |
| 7단계 묶음 D 반대 검토 | Stepper `$items`가 작성자 `aria-current="step"`을 지금 단계로 받는다. Frame 영역은 틀의 직계 자식 `[data-region]`만, 작성자가 둔 `inert`는 서랍을 여닫아도 남는다. Combobox는 값의 이름표를 모르면 입력 칸을 비운다 | 없음 |
| 7단계 묶음 D 반대 검토 | 지켜보기 `scroll`에 `orWindow`(대상이 없으면 그 부위가 든 창). Sidebar는 앱 틀(`data-cherrie="app-shell"`) 안이면 `data-cherrie-sync` 없이 틀 단위로 맞춘다(옛 `app-shell.js`와 같은 범위) | 실행기를 이 판으로 올린다. 옛 템플릿 마크업은 고치지 않아도 된다 |
| 7단계 묶음 D 후속 | React: 작성자가 준 `aria-*` 입력이 있으면 같은 뜻의 `data-*`(상태 사전의 짝)도 그 값을 따른다. 코어가 그린 VNode가 모음 부위 이름표(`data-cherrie-part`)를 달면 그 부위 항목으로 등록하고, 그리지 않은 `idref … from` 모음 부위는 문서에서 찾는다 | 바닐라와 같은 규칙. 표시가 두 곳에 남지 않는다 |
| 4단계 검토 반영 | 제어 값은 요청-승인: `ControlSpec.type`·`normalize`·`keep`, 사건 `$controlled`·`$control`, `Machine.takeRequests()`. `createMachine`의 `controls`·`facts`·`after`. 같은 값 사건은 같은 상태. Dialog 전이를 순수하게(쌓임은 `after`). Menu 항목의 기본 `role="menuitem"`. Combobox 숨은 칸·지우기·열기 단추에 `generate.fallback`(입력 칸 뒤) | 바닐라는 없음. 요소를 그리는 연결 층은 `$controlled`·`$control`로 제어 값을 맞추고 `takeRequests()`를 `on<이름>Change`로 전한다 |
| 4단계(React 연결 층) | `PartSpec.tag`·`also`, `ComponentSpec.controls`, `MachineInit.idBase`, 사건 `$label` 추가. 코어 이름 짓기가 `idFor(init, 이름)`으로 바뀜 | 바닐라는 없음(모두 선택 칸). 직접 그리는 연결 층은 `idBase`를 주고 `controls`로 제어 값을 맞춘다 |
| 7단계 float | 이벤트 `pointerenter`·`pointerleave`, `event.pointerType`, `info.focusVisible`. 이벤트 `pointermove`·`pointerup`·`pointercancel`, `event.pointerId`·`button`·`clientY`·`timeStamp`, `info.inField`·`relatedNone`. 효과 `listen-key`·`unlisten`·`clipboard`·`select-text`·`pointer-capture`, `show-popover`의 `raise`, `scroll-top`의 `top`, 바닐라 전용 `into-modal`·`place`(실행기 `io.ownsDom`). Dialog 기계의 `extend`(덧대는 부품의 상태·전이·속성·API·제어 값)와 Esc·막 누르기 닫기 요청의 `via`. 찾기 `{ attr, anywhere, owner }`·`{ sibling: "previous" }`. 떠 있는 층 공용 `core/float.js`(Menu·Combobox도 씀). 생성기가 명세를 `hover-card` → `hoverCard`처럼 낙타 꼴 이름으로 가져온다 | 직접 그리는 연결 층은 `onPointerEnter`·`onPointerLeave`·`onPointerMove`·`onPointerUp`·`onPointerCancel`을 잇고 `pointerType`·`pointerId`·`button`·`clientY`·`timeStamp`·`focusVisible`·`inField`·`relatedNone`을 채운다. 효과 실행기를 같은 판으로 올린다 |
| 7단계 float 검토 | `info.popoverInside`. 효과 `read-text`, `into-modal`의 `handoff`·`then`(실행기 `io.sendTo`). 찾기 `{ sibling: "previous", notParts }` | 직접 그리는 연결 층은 `popoverInside`를 채운다. 바닐라 실행기에 `sendTo`를 넘긴다. 효과 실행기를 같은 판으로 올린다 |
| 7단계 묶음 D | 효과 `measure`·`observe`·`unobserve`와 타입 `Measure`·`ScrollState` 추가. `ControlSpec.type`에 `"number"` 추가(Pagination `page`, Stepper `step`, OverflowList `count`) | 실행기를 이 판으로 올린다. 모르는 효과는 오류를 던진다 |
| 7단계 input | 이벤트 이름 `change`·`paste`·`submit`·`pointer*`·`drag*`·`drop`·`composition*`, `NeutralEvent`의 `keyCode`·수정 키, `EventInfo`의 `checked`·`text`·`files`·`noValidate`·`selection`(paste 때 고른 구간, `dom/facts.js`), 효과 `validity`·`replay`·`select`·`pick`, 찾기 `closest`, `scroll-into-view`의 `block`과 `container` 생략(옛 `reveal` 효과와 `center`를 이 하나로 합침), `NeutralEvent.button`, `ControlSpec.type`의 `"number"`(값 없음은 `null`). F1(날짜): `Ref.key`의 속성 선택자(`[`로 시작), 효과 `fill`, 한 요소를 여럿이 맡을 때 `aria-invalid`·`data-invalid`는 한 쪽이라도 켜면 켜짐(모든 연결 층, `dom/attr-merge.js`. 부위끼리·부품끼리·작성자 속성과 코어 사이). F4(파일·폼): `ReadSpec.prop` 점 경로, `PartSpec.live`(`true`는 늘 전부, `{ full, group }`은 `full` 사건만 전부 읽고 나머지는 대상 항목과 같은 `group` 값의 항목만. `dom/live.js`)와 `EventInfo.items`, `PropBundle.capture`, `NeutralEvent.stopImmediatePropagation`, `GenerateSpec.each`·`Placement.closest`, `Machine.children(part, key)`, `emit` detail 의 Ref 배열, `replay`의 `closest`, `createMachine`의 `mount`와 사건 `$mount`, 오류 칸 주인 표지 `data-cherrie-error-owner`(`core/field-error.js` `ERROR_OWNER`, 「부품별 약속」). 검토 반영: 칸 글자 맞추기(`dom/settle.js`, 사건 `input`·`compositionend` 뒤), 제어 값 배열 견주기·바로잡은 값 한 번 요청·붙기 전 맞추기와 붙을 때 알림 한 번(`dom/instance.js`), `aria-invalid`와 짝 `data-invalid` 합치기, TagInput 제어 값은 보이는 모든 태그(틀린 것 포함), NumberInput 치는 중의 값은 초안(확정·단추·키에서만 요청), Slider `step` 옵션과 범위 칸 값 정리, 달력 오늘 표시와 DateTimeInput 시간대 이름은 붙은 뒤(`$mount`. 서버와 브라우저의 시각·시간대·로캘 자료가 달라 수화가 어긋나지 않게), `composing`은 `machine.js` | 연결 층은 새 이벤트를 프레임워크 꼴로 단다(React는 `change`를 요소에 직접). 효과 실행기는 새 효과를 한다. F4: 바닐라는 `capture` 이벤트를 잡기 단계로 달고 `each` 부위를 항목마다 만든다. React는 `capture`를 `on…Capture`로 단다(`each` 부위는 그리지 않는다) |
| 7단계 input(React·Vue 견주기 F4) | 공급자 prop `defaultItems`(`{ 부위: 항목[] }`, `dom/instance.js`가 `MachineInit.items`로 넘긴다). React·Vue 연결 층이 `GenerateSpec.each` 부위를 항목 요소 바로 뒤에 그린다(조상 `closest` 자리에는 끼우지 못한다). Vue 연결 층도 `PropBundle.capture`를 `on…Capture`로 단다 | 코어가 목록을 그리는 부위의 처음 항목(Upload 의 처음 행)은 마크업 대신 `defaultItems`로 준다. 오류 칸을 묶음(`[data-cherrie-part=field]`) 끝에 두려면 칸을 묶음의 마지막 자식으로 둔다(바닐라와 같은 자리가 된다) |
| 7단계 묶음 A(MultiSelect) | `ControlSpec.type`에 `"string[]"`(고른 값 배열). 배열 제어 값의 `get`은 같은 상태면 같은 배열을 돌려준다(=== 견주기). 생성기는 코어 명세를 붙는 이름의 낙타 꼴(`multi-select` → `multiSelect`)로 가져온다 | 없음. React 생성 부품은 `value?: readonly string[] \| null`, `onValueChange(value: readonly string[])` |
| 7단계 묶음 A(Select) | 찾기 `{ labels: true }`, 효과 `set-prop`, 코어가 읽는 이벤트 칸 `altKey`·`ctrlKey`·`metaKey` 추가 | 바닐라는 `find.js`, 효과 실행기는 `set-prop` 하나. React 는 중립 이벤트에 수정 키 셋을 옮긴다. Vue 는 없음(DOM 이벤트를 그대로 넘긴다) |
| 7단계(list-b) | 효과 `measure`(**아래 「묶음 D·A 합치기」 행이 `measure-into`로 이름을 바꿨다**)·`observe-resize`·`fit`·`watch-overflow`, `ReadSpec.descendant` 추가(`set-prop`은 Select 줄의 것을 같이 쓴다). Toolbar·ToggleGroup 방향 옵션 `orientation`. 부품 ToggleButton·ToggleGroup·SegmentedControl·Toolbar | 직접 그리는 연결 층의 효과 실행기는 새 효과 넷을 처리한다(바닐라·React·Vue는 공용 `dom/effects.js`) |
| 7단계 묶음 A(ContextMenu) | 이벤트 이름 `contextmenu`·`pointermove`·`pointerup`·`pointercancel`·`pointerover`, `NeutralEvent`의 `clientX`·`clientY`·`pointerType`·`shiftKey`(Alt·Ctrl·⌘ 는 Select 줄의 것을 같이 쓴다), `EventInfo.targetItems`, 효과 `place-point`·`measure-fit`·`listen`·`unlisten` 추가. 코어 명세의 내보낸 이름은 명세 이름의 낙타 꼴(`contextMenu`)이고 생성기 틀이 그 이름으로 가져온다 | 연결 층은 새 이벤트 이름을 프레임워크 꼴로 바꾸고(React `onContextMenu` 등), 중립 이벤트에 새 칸을 옮기고, `info`에 `targetItems`를 채운다. 효과는 공용 실행기가 한다 |
| 7단계 묶음 A(CommandPalette) | Dialog 코어가 정의 `dialogDef(init, holder)`와 `DIALOG_PARTS`·`DIALOG_CONTROLS`를 내보내 다른 부품이 감싸 쓴다. 사건 이름은 늘 `cherrie-<name>:*`다(옛 `cherrie-command:*`는 `cherrie-command-palette:*`로 바뀐다. migrate 규칙) | 없음 |
| 7단계(목록 묶음 A) | `ReadSpec.depth`(나무 항목의 깊이. 이름표는 list-b 줄의 `descendant`를 같이 쓴다, 수정 키는 Select 줄의 것을 같이 쓴다). `ReadSpec.initial`(처음 상태만 마크업에서). List·RowList·TreeList 명세 추가 | 연결 층의 값 읽기(`vanilla/find.js`의 `readValue`, React·Vue 는 같은 함수)에 `depth` 한 칸. `dom/instance.js`의 작성자 입력 목록이 `initial` 칸을 뺀다. 이벤트는 플랫폼 것을 그대로 넘기면 된다 |
| 7단계 묶음 A(Toolbar React) | `ComponentSpec.nested`(이 부품의 VNode 안에 `data-cherrie="<이름>"`으로 그리는 부품의 명세). Toolbar 는 `nested: [menu]`. 더보기 단추는 코어가 상태 안의 칸으로 다루고(문서에서 찾지 않음), 숨은·꺼진 칸의 tabindex 는 마지막 초점 칸이면 0, 아니면 -1 | 요소를 그리는 연결 층(React·Vue)은 VNode 내용을 그린 부위 요소 안에서 `nested` 부품만 바닐라 규칙으로 붙인다(`dom/nested.js`, 바닐라 `start`의 `root`·`shared`). `createComponent`의 `decorateElement`(생성 부품이 디자인 묶음의 `createDecorator()`를 넘긴다). 바닐라는 없음 |
| 7단계 묶음 A(List·TreeList 제어 값) | List `controls.value`(고른 항목의 `data-value`, 없으면 null), TreeList `controls.value`(단일 선택 나무에서 고른 값, 체크 나무는 늘 null)·`controls.expanded`(펼친 가지의 `data-value` 목록, `"string[]"`, 같은 내용이면 같은 배열). 제어하는 동안 누르기·키는 요청만 하고 초점 이동은 남긴다(`keep`). 바깥이 정한 값은 사건(`:select`·`:toggle`)을 내지 않는다. 두 value 는 `ControlSpec.nullable`(새 칸, 알리는 값이 null 일 수 있음. 생성기만 읽는다)이다. 체크 나무의 체크 값은 이번에 제어하지 않는다 | 없음. React 생성 부품이 `value`·`defaultValue`·`onValueChange`, TreeList 는 `expanded`·`defaultExpanded`·`onExpandedChange`도 받는다. `nullable`이면 `on<이름>Change` 인자 타입에 `| null`(Combobox 는 그대로 `string`) |
| 7단계 묶음 A(Select 회복) | 효과 `observe`(`on: "media"`. 미디어 질의가 맞는지 곧바로, 그 뒤 바뀔 때마다 `{ ...then, matches }`)·`unobserve`. 꼴은 묶음 D(PR #106)의 `observe`와 같고 이 갈래에는 media 만 있다. 연결 층 규칙: 뿌리를 품은 폼이 `reset` 되면 다음 틱에 지난 읽기 기록을 비우고 모음 부위·옵션을 다시 읽는다(폼 reset 은 속성이 아니라 값을 되돌려 문서 감시에 걸리지 않는다). Select 의 바닥 시트(639.98px 이하 손가락 화면)는 생성 부위 `sheet`(`<dialog data-cherrie="bottom-sheet">`)로 그리고 여닫기는 `data-cherrie-open`·`data-cherrie-close` 관례로 바닥 시트 부품에 맡긴다. 목록 상자 그리기 `runs`(이어진 같은 묶음끼리만 묶어 원본 차례를 지킨다) | 효과는 공용 실행기(`dom/effects.js`)가 한다. 바닐라 `begin()`은 문서 `reset` 을, `dom/instance.js`는 뿌리의 문서 `reset` 을 듣고 다시 읽는다 |
| 7단계 묶음 A(시트 안 Select) | Dialog 옵션 `sheet`(마크업 `data-sheet-form`. React `<Dialog sheet>`)를 코어가 뿌리에 `data-sheet-form`으로 다시 적는다. Select 의 「이미 시트·서랍 안」 판정은 클래스 대신 `[data-cherrie~="dialog"][data-sheet-form]`을 조상에서 찾는다 | 없음 |
| 7단계 묶음 A(검토: 원본 값 따라가기) | 이벤트 이름 `change`(원본 select 에 앱이 change 만 낸다). Select 원본 부위가 `input`·`change` 둘 다 듣는다 | 바닐라 연결 층 일반 규칙: 네이티브 폼 요소(select·input·textarea) 부위의 `value`·`selectedIndex` 대입을 요소에 얹은 속성으로 받아 그 요소를 맡은 부품을 다시 읽는다(지난 읽기 기록을 비운다). 떼면 걷어 낸다. 바닐라 컨트롤러 `sync(idOrEl)`(옛 `Cherrie.select.sync`). React 는 `change`를 잇지 않는다(onChange 가 받는다). Vue 는 DOM 이벤트 그대로 |
| 7단계 묶음 A(검토: 제어 값 되울림) | 코어 도우미 `values.js`(intern·normalizeList·askedOr). MultiSelect `value`·TreeList `expanded` 의 get 은 부모가 준 값과 뜻이 같으면(차례가 다르거나 없는 값이 섞여도) 그 값을 그대로 돌려준다. MultiSelect `normalize` 는 같은 내용이면 같은 배열 | DOM 연결 층 일반 규칙: 네이티브 폼 요소에 브라우저 사건(input·change)을 낸 뒤 지난 읽기 기록을 비우고 다시 읽는다. 프레임워크가 제어하는 원본(React `<select value>`)이 거부한 값을 사건 없이 되돌려도 트리거가 원본을 따른다 |
| 7단계 묶음 A(검토: 생성 옵션 타입) | 바뀌지 않음 | 생성기: 여럿 중 하나(`any`)로 읽는 옵션은 갈래들의 타입을 모은다. MultiSelect·Combobox `name` 이 `boolean` → `string` |
| 7단계 묶음 A(검토: 시트 꼴 하나로) | 바뀌지 않음(옵션 `sheet` → 뿌리 `data-sheet-form`) | React·Vue: 시트 꼴은 공급자 `<Dialog sheet>` 하나가 정한다. 대응표 Overlay 의 `sheet` 변형을 뗐다. CSS 는 `.cherrie-overlay--sheet` 와 `.cherrie-overlay[data-sheet-form]` 를 함께 받는다 |
| 7단계 묶음 A(검토: iframe ⌘K) | 효과 `listen` 에 `frames`(key 와 함께: 이 문서 안 iframe 이 `armatura:shortcut` 메시지로 넘긴 같은 키도 받는다). CommandPalette 의 ⌘K 듣기가 켠다 | DOM 효과 실행기가 창의 message 를 듣고 보낸 쪽이 이 문서의 iframe 인지 본다. 배포 묶음(src/js CommandPalette)도 다시 받는다. 문서 사이트(app.js)의 받기는 뗐다(두 번 뒤집히지 않게) |
| 7단계 묶음 A(검토: 연결 층의 자기 쓰기) | 바뀌지 않음 | DOM 연결 층 `dom/own-write.js`: 효과 `set-prop`·속성 적용이 쓰는 값은 「연결 층의 쓰기」로 표시한다. 바닐라 값 가로채기는 앱이 쓴 값만 다시 읽는다. React·Vue 의 다시 읽기는 코어가 set-prop 으로 쓴 값을 부모가 되돌렸을 때만 한다(코어에만 있는 항목, 예: Combobox 가 만든 항목을 지우지 않는다) |
| 7단계 묶음 A(검토: 공개 타입의 any) | 바뀌지 않음 | 생성 React 타입: 명령형 API 이름을 코어 명세에서 읽어(`apiMethods`) `useApi()`·`apiRef` 를 부품마다 정확한 꼴로, `Headless` 는 `HeadlessComponent`, on<사건> 은 `(...args: never[]) => void`. 도우미 타입 `ApiOf<typeof 부품>`. 인자·돌려주는 값은 코어가 타입을 적지 않아 `unknown` |
| 7단계 float 병합(Select 바닥 시트) | Select 가 그리는 바닥 시트 안 부위 이름을 바닥 시트 부품의 부위 이름(`panel`·`grabber`·`head`·`close`·`body`)으로 맞췄다(옛 `sheet-panel`…). 바닥 시트 부품이 만든 시트를 찾아 끌기·높이 단계·맨 위 표시를 맡는다. `sheet-title`·`sheet-list`는 그대로 | 없음(VNode 부위라 공개 부품 이름은 바뀌지 않는다) |
| 7단계 묶음 D·A 합치기 | 효과 이름이 겹쳐 list-b의 `measure`(`{ target, into, vars, reveal }`, CSS 변수로 적기)를 `measure-into`로 바꿨다. `measure`는 묶음 D의 재서 알리기(`{ target, css, then }`)다. `observe`는 묶음 D 판 하나(`scroll`·`resize`·`media`·`tab-loop`)로 두고, `media`는 창이 없거나 `matchMedia`가 없으면 `matches: false`를 한 번 보낸다(Select 회복 행의 동작) | 실행기를 이 판으로 올린다. Segmented 코어는 `measure-into`를 낸다 |
| 7단계 input(#107 병합: 한 벌로) | 묶음 A와 같은 일을 하던 것을 하나로 합쳤다. 미디어 지켜보기는 효과 `observe`(`on: "media"`)·`unobserve` 하나(`media`·`cancel-media`를 뗐다). 안쪽 요소에서 읽기는 `ReadSpec.descendant` 하나(`child`를 뗐다). 사건이 난 항목은 `EventInfo.targetItems` 하나(`targetKey`를 뗐다. 폼 검사는 `targetItems.control`). 제어 값 견주기는 `values.js`의 `sameValue`(배열은 칸마다) 하나(`intern`을 뗐다. 배열 `get`이 같은 객체를 돌려줄 필요가 없다). `ControlSpec.nullable`은 「알리는 값이 null 일 수 있다」 하나(NumberInput `value`는 `nullable: true`, Slider는 달지 않는다). `ControlSpec.type`은 `"boolean" \| "string" \| "number" \| "string[]"`(TagInput `value`는 `"string[]"`) | DOM 연결 층: 칸 글자 맞추기(`dom/settle.js`)의 쓰기도 연결 층의 쓰기(`asOwnWrite`)로 표시해 바닐라 값 가로채기가 다시 읽지 않는다. React 생성 타입: NumberInput `value?: number \| null`·`onValueChange(value: number \| null)`, Slider `onValueChange(value: number)`, TagInput `value?: readonly string[] \| null` |
| 7단계 묶음 D·input 합치기 | `Machine.children(part, key)`의 `key` 하나가 두 쓰임을 맡는다: 모음 부위 항목 요소 안의 자식(묶음 D)과 `generate.each`로 만드는 부위의 자식(input). 제어 값 맞추기(`sameValue`·`give`·`fixed`)는 input 판 하나다 | 없음 |
| 0.2 날짜 시간대 결함 | 날짜 부품은 오늘·`min`·`max`가 바뀔 때마다 아직 처음 자리인 Tab 날을 다시 잡는다(`calRefocus`, 전에는 첫 `$mount` 한 번만). 보이는 달은 날 판이고 옮긴 적이 없을 때만 따라가고, 값·시작일·시작 달이 있으면 전과 같이 아무것도 옮기지 않는다. DateInput·DateRangeInput은 열 때 오늘도 달력에 넘기고(`calOptions`의 `today`), Calendar는 붙은 뒤 `today`·`now` 속성이 바뀌면 기기 시간대의 오늘을 쓴다 | 없음. 한국 0시~9시에 첫 그림의 오늘(UTC 전날)로 정한 `max`·Tab 날이 남던 결함을 고친다 |
| 7단계 넘침 표시 | 명세 `overflow` 추가. `observe-overflow`에 `children`(자식의 크기도 본다. 자식이 바뀌면 다시 건다) 추가 | 표 감싸개(`Table.Wrap`)의 생성 부품이 `overflow` 명세를 붙인다. 코드 블록의 코드 칸은 CodeBlock 코어가 같은 셈(`overflowFlags`)으로 `data-overflow-start·end·bottom`을 단다. 바닐라는 지금처럼 00-core 의 넘침 감시가 단다. 계약 변경(7단계 DataTable): `overflow` 명세의 뿌리는 `data-overflow-headless`를 늘 단다. 00-core 넘침 감시는 이 표시가 있는 칸을 건너뛴다(바닐라 스크립트를 함께 실은 SSR 쪽에서 감시가 수화 전에 `data-overflow-*`를 적어 서버 HTML 과 어긋나지 않게) |
| 7단계 DataTable | `LiveProp`에 `checked`·`indeterminate`(참·거짓) 추가 | 바닐라는 요소의 값으로 적는다. React 는 `checked`를 거짓도 `false`로 넘기고(제어되는 칸), `indeterminate`는 그린 뒤 요소에 적는다 |
| 7단계 DataTable | `EventInfo.interactive`(대상과 듣개 사이에 조작 요소가 있나), 중립 키 이벤트에 `altKey`·`ctrlKey`·`metaKey` | 바닐라·React·Vue 연결 층이 채운다. 행을 누르면 여는 표가 행 안의 단추·체크 상자·메뉴를 가른다 |
| 7단계 DataTable | 효과 `navigate { href }` | DOM 실행기가 `location.assign` 한다 |
| 7단계 DataTable | `ControlSpec.type`에 `number`·`string[]` | 생성기가 `number`·`readonly string[]` 타입을 쓴다 |
| 7단계 DataTable | 바닐라·React·Vue 연결 층: 효과를 실행하는 동안(emit 듣개 안에서 API 를 부른 경우) 보낸 사건은 사건 알림(emit)만 그 자리에서 낸다. 나머지 효과(알림 칸·초점·타이머 등)는 바깥 차례의 효과가 다 돈 뒤에 실행한다(바닐라는 속성을 먼저 적고 바깥 차례가 한 번 더 돈다. React·Vue 는 다음 그리기 뒤). 바깥에 남은 옛 효과가 새 효과를 덮지 않는다(Combobox 질의 듣개 안에서 바로 답하면 「검색하는 중」 뒤에 결과 수). React 18 에서는 `inert` 를 빈 글자로 넘긴다. 전에는 이번 차례가 끝난 뒤(React·Vue 는 다시 그린 뒤)로 미뤘다 | 없음. 옛 스크립트처럼 듣개가 돌아오기 전에 결과 사건(`select` 등)이 나간다. 같은 사건 이름의 on<사건> prop 은 겹쳐 실행해도 한 번만 부른다 |
| 7단계 DataTable 검토 반영 | `EventInfo.interactive`의 조작 요소를 요소와 역할로만 고른다(`[data-cherrie]` 뺌) | 행 안의 비조작 부품(시각 표시 등)을 눌러도 행이 열린다(옛 스크립트와 같다) |
| 7단계 DataTable 검토 반영 | DataTable 서버 모드 요청 사건(`sort`·`search`·`page`·`filter`)의 detail 에 `id`, `setRows(rows, { id })`, API `isLatest(id)` | 마지막 요청이 아닌 id 의 응답(늦게 온 옛 응답)은 코어가 버리고 불러오는 중을 그대로 둔다. id 를 주지 않으면 예전처럼 늘 받는다. 바닐라 그리기는 옛 응답의 행을 들이지 않는다 |
| 7단계 DataTable 검토 반영 | 행을 받기 전에 들어온 제어 값(`$set-*`: 처음 맞추는 default<값>·제어 값)은 상태만 바꾼다 | 사건(서버 모드 sort·search·page)·알림을 내지 않는다. 쪽(page)은 행을 받은 뒤 범위로 자른다(`defaultPage` 를 지킨다) |
| 7단계 DataTable 검토 반영 | 대응표: 헤드리스 부품의 디자인만의 부위에도 `behavior` | `DataTable.Wrap`이 `Table.Wrap`과 같은 넘침 명세(`overflow`)와 변형(`scroll`·`stack`)을 쓴다 |
| 7단계 DataTable 마무리 | DataTable 짧은 열 폭 잠그기를 코어로 옮김: 다시 그린 뒤 효과 `measure`로 뿌리 폭(`clientWidth`)과 정렬 머리 칸(`css: display, --_fill`)을 재고, 머리 칸 묶음의 `style["min-width"]`로 낸다. API `relock()`(잠근 것을 풀고 다시 잰다), 뿌리 크기 지켜보기(`observe resize`) | 바닐라 그리기·React 시범이 하던 DOM 재기(`lockShortCols`)를 뺐다. 앱이 그리는 쪽(React)은 그린 행을 다시 읽을 때(`$items row`) 한 번 더 잰다. 남는 폭을 갖는 열은 디자인 CSS 가 머리 칸에 `--_fill: 1` 을 둔다(table.css). 글꼴을 다 받으면 `relock()` |
| 7단계 DataTable 마무리 | 행을 받기 전에 들어온 제어 값(`$set-*`)은 서버 모드 요청 번호(`reqId`)도 올리지 않는다 | 버린 요청 사건의 번호가 남아 첫 응답(id 0)을 늦게 온 옛 응답으로 버리던 것을 고쳤다(React `pageSize` 제어 값) |
| 7단계 FilterBar | `Placement.where`에 `"body"`(near 부위가 든 문서의 body 끝에 만든다). `ReadSpec`에 `count`(선택자에 맞는 요소 수)·`changed`(`count`와 함께: 처음 값과 다른 폼 조작부만 센다). 효과 `pick`의 `select`, `restore-default`, `move`·`move-back`. 요소를 그리는 연결 층(`dom/instance.js`)은 `count`로 읽는 모음 부위 요소의 안쪽 바뀜(속성·자식)을 지켜보다가 맞추기를 건다(React·Vue 는 작성자 상태를 나중에 그려 사건 처리기 안에서 읽으면 앞 값이다. 프로그램으로 바꾼 값도 따라간다). FilterBar 초기화는 세 박자(`timer` 0)로 나눠 작성자 화면이 그린 뒤 남은 칩을 찾는다 | 바닐라: 옮겨 간 요소를 그 부위의 것으로 계속 보고, 만든 것 안쪽 판정은 옮긴 요소에서 멈춘다. 떼면 만든 `<dialog>`가 열려 있으면 닫고 뺀다. `count` 선택자의 속성 이름을 지켜본다. React: `"body"` 부위는 `<CherrieRoot>`가 끝에 그리는 층 그릇(`data-cherrie-layer`, `display: contents`)으로, 없으면 near 부위의 부모 끝으로 포털한다. 둘 다 React 뿌리 그릇 안이다(문서 body 로 내면 그 안으로 옮긴 작성자 요소의 React 사건이 죽는다. React 내부 표시는 읽지 않는다). Vue: `Teleport to="body"`. 생성기: `"body"` 자리는 기준 부위 안 끝으로 잡는다. FilterBar 작성자 마크업: 직접 둔 시트의 몸에 `data-cherrie-part="body"`, 직접 둔 「필터」 단추에 `data-cherrie-part="toggle"`(옛 스크립트는 클래스로 찾았다) |
| 7단계 FilterBar(#104 병합: 헤드리스 바닥 시트) | FilterBar 가 만드는 시트 안 부위 이름을 바닥 시트 부품의 부위 이름(`panel`·`grabber`·`head`·`close`·`body`)으로 맞췄다(옛 `sheet-panel`…, Select 와 같은 규칙). 명세에 `nested: [bottomSheet]`. 「필터」 단추의 click 은 잡기 단계(`PropBundle.capture`)에서 들어, 같은 단추에 여는 표식(`data-cherrie-open`)으로 붙는 바닥 시트 부품보다 먼저 묶음을 옮긴다(시트가 열 때 바로 주는 첫 초점이 옮겨 온 첫 조작부로 가게) | 바닐라: 이미 있는 요소에 나중에 `data-cherrie`가 적혀도 그 요소에 부품을 붙인다(만든 요소 자신이어도. 만든 시트의 `data-cherrie="bottom-sheet"`는 연결 층이 적은 뒤에 생긴다). React·Vue: `nested`로 만든 시트에 바닥 시트 부품을 붙인다. 실행기: 효과 `move`가 쓰는 요소 옮기기를 `dom/move.js`에서 가져오는 이름을 `moveMarked`로 바꿨다(#104 의 알림 층 옮기기 `moveInto`와 이름이 겹쳐 가려졌다) |
| 전환(스크립트 태그 묶음) | 바닐라 `get(idOrEl)`이 아직 붙지 않은 뿌리(`data-cherrie`)를 그 자리에서 붙인다. 시작 전(문서를 읽는 중)에 붙인 뿌리는 `DOMContentLoaded` 때 부위를 다시 찾는다 | 없음. 마크업 바로 뒤의 스크립트나 마크업을 넣은 직후에 `get(…)`을 불러도 API 를 얻는다. 뿌리가 아니거나 문서 밖이면 전처럼 `null` |
| 전환(스크립트 태그 묶음) | 바닐라 `get(idOrEl, name?)`이 한 뿌리에 붙은 부품이 여럿이면(`data-cherrie="field-validate form-layout"`) 그 API 들을 합쳐 돌려준다. 같은 이름의 메서드는 먼저 붙은 부품 것이다(저장소가 함께 쓰는 조합은 `tools/headless/test-core.mjs`가 겹침을 막는다). `name`(명세 이름)을 주면 그 부품의 API 만 주고, 그 뿌리에 없으면 `null`이다. `machine(idOrEl, name?)`도 같은 이름을 받는다 | 없음. 부품이 하나인 뿌리는 전과 같은 객체를 받는다 |
| 전환(알림 편의) | 스크립트 태그 묶음(`src/classic/runtime.js`)이 전역 `Cherrie.toast(opts)`를 둔다. 문서에 알림 영역(`data-cherrie="toast"`)이 있으면 첫 영역에, 없으면 `body` 끝에 기본 영역(`<div class="cherrie-toast-region" data-cherrie="toast">`) 하나를 만들어 `get(영역).show(opts)`를 부른다. 반환은 `{ id, close }`다. 문서를 읽는 중에 부르면 다 읽은 뒤에 띄우고(`id`는 뜬 뒤에 채워진다), 묶음에 알림 명세가 없으면 콘솔에 한 번 알리고 `null`을 돌려준다. 영역이 없는 문서의 `data-cherrie-toast` 단추도 같은 기본 영역에 뜬다. 알림은 뿌리 없이 부르는 유일한 부품이라 이 편의만 둔다. 코어 명세와 바닐라 `start`의 계약은 그대로다 | ESM으로 `start`를 직접 부르는 쪽은 영역을 마크업에 두고 `get(영역).show(opts)`로 부른다. 스크립트 태그 묶음을 쓰는 쪽은 할 일 없음 |
| 7단계 FilterBar(PR #118 반대 검토) | `PartSpec.movable`(프레임워크가 그린 부위는 연결 층 그릇에 포털로 그리고 효과 `move`는 그릇을 옮긴다. 바닐라만 요소를 옮긴다). `ComponentSpec.requests`(효과 `request`로 받을 사건 이름 목록. MultiSelect 는 `clear`). 새 효과 `mark`·`unmark`(지금 맞는 요소를 이름으로 기억), `pick`의 `among`(기억한 것 가운데서만), `request`(대상 부품 뿌리에 `cherrie:request` 사건을 내고 받는 부품이 `requests`에 든 사건만 제 기계로 보낸다), `warn`(실행기가 `console.warn`으로 낸다. 코어는 콘솔을 모른다). `restore-default`의 처음 값은 연결 층이 정한다(바닐라 default 속성, React·Vue 처음 본 값). 체크 칸·라디오는 click 으로 되돌린다. 실행기를 떼면 `move`로 옮겨 간 곳이 든 열린 대화상자(작성자 시트 포함)를 닫는다. React `CherrieRoot`의 층 그릇을 없애고 body 부위는 문서 body 로 포털한다. FilterBar: 초기화는 두 박자(첫 박자에 눌린 칩을 기억하고 기본 칩·처음 값·MultiSelect 지우기, 둘째 박자는 기억한 칩 가운데 아직 눌린 것만). 초점 효과를 뺐다. 작성자 시트에 `data-filter-bar-sheet="author"`(만든 시트는 `"made"`), 몸(`data-cherrie-part="body"`)이 없으면 열지 않고 알린다 |
| 전환(PR #129 반대 검토: 폼 검사 오류 칸 자리) | 코어는 그대로다. 스크립트 태그 묶음의 디자인 층(`src/js/00-core.js`)이 폼 검사 폼을 제출할 때 그 안의 표지 없는 `.cherrie-field`에 `data-cherrie-part="field"`를 달아, 폼 검사의 오류 칸이 0.1처럼 칸 묶음 끝(도움말 아래)에 온다. 저장소 안 폼 검사 마크업(템플릿·샘플 사이트)에는 표지를 직접 적었다 | 스크립트 태그 묶음: 없음(0.1 마크업 그대로 맞는다). 바닐라 `start`만 쓰는 쪽은 칸 묶음에 `data-cherrie-part="field"`를 적는다. React·Vue 는 바뀌지 않는다 |
| 전환(PR #129 반대 검토: AppShell opener) | AppShell API `openDetail(칸 id, opener)`의 `opener`가 id 글자 말고 요소(`id` 칸이 있는 것)도 받는다. 상태에는 id 만 두고, id 가 빈 요소에는 임시 id `cherrie-back-<번호>`를 단다 | 없음. 누른 행을 그대로 넘기면 닫을 때 그 행으로 초점이 돌아간다. id 글자를 넘기던 호출은 그대로 맞는다 |
| 0.2 그리는 중 시계 읽기 없앰 | 날짜 부품(Calendar·DateInput·DateRangeInput·DateTimeInput)은 오늘(`today`·`now`)을 받지 않으면 만들고 그리는 동안 기기 시계를 읽지 않는다(전에는 첫 그림에 UTC 날짜를 썼다). 붙기 전에는 자리 날(`date.js`의 `NO_TODAY`)을 쥐고 `Cal.pending`을 켠다. 값·시작일·시작 달도 없으면 달력 뿌리에 `data-today-pending`을 달아 디자인 CSS가 달력 안을 감춘다. 붙으면(`$mount`) 기기의 오늘을 정하고 표시를 뗀다. `firstToday()`는 오늘을 모르면 `null`을 돌려준다 | 없음 |

## 요소를 그리는 연결 층(React·Vue)

React(`react/index.js`)와 Vue(`vue/index.js`, 증명판)는 `createComponent(spec, { decorate })` 하나로 공급자 컴포넌트와 부위 컴포넌트(부위 이름의 낙타 대문자: `<Dialog.Root>`, `<Combobox.SourceOption>`)를 만든다. 부품 이름으로 갈라지는 코드는 없다. 프레임워크와 무관한 일은 `dom/instance.js`가 한다.

- 부위 등록: 부위 컴포넌트가 ref로 요소를 등록하고, 인스턴스가 `Ref`를 요소로 바꿔 효과 실행기에 넘긴다. 모음 부위는 문서 순서로 정렬한다. 그리지 않은 부위가 찾기에 「뿌리 자신」을 두면 뿌리로 본다(상자가 없는 대화상자).
- 붙을 때(connect): 문서에서 `$items`·`$label`을 읽고, 제어 값·기본값을 맞춘 뒤 기계를 붙인다(`$mount`). 붙을 때의 알림(TagInput의 처음 `change`)이 맞춘 값을 싣고, 맞추며 낸 알림 가운데 붙을 때 같은 이름으로 다시 나가는 것은 버린다(알림은 한 번). 계약 변경(0.2 7단계 input)
- 그린 뒤 맞추기: `$items`·`$label`을 보내고, 제어 값을 맞추고, 효과를 실행한 뒤 옵션을 문서에서 읽어 `$options`를 보낸다. 옵션을 효과 뒤에 읽는 까닭은 `<dialog>`의 `open`처럼 효과가 바꾸는 브라우저 상태가 옵션의 원천이기 때문이다.
- 제어 값(요청-승인): 처음 붙을 때 `<이름>`(없으면 `default<이름>`)으로 맞추고 알리지 않는다. prop이 있으면 제어 모드다. 사용자 조작은 `on<이름>Change` 요청만 내고, 부모가 prop을 바꾸기 전에는 여닫기 효과(움직임, `showModal`·`close`)가 없다(Radix와 같다). 부모가 바꾼 값은 `on<이름>Change`로 되울리지 않는다. 닫히는 중에 부모가 다시 열면 닫힘이 끝난 뒤 연다. 제어 값 견주기는 한 규칙이다. (1) 값은 `normalize`를 거쳐 `core/values.js`의 `sameValue`로 견준다. 배열은 칸마다, 그 밖은 `Object.is`라 부모가 그릴 때마다 새 배열을 줘도 같은 값이다. (2) 코어의 `get`은 부모가 준 값과 뜻이 같으면 그 값을 그대로 돌려준다(`askedOr`. MultiSelect `value`·TreeList `expanded`는 차례가 다르거나 없는 값이 섞여도 같다). (3) 그래도 다르면 코어가 받은 값을 바로잡은 것이다(범위 밖, step 어긋남, 시작 > 끝). 바로잡은 값을 `on<이름>Change`로 한 번 요청하고, 부모가 거부해 같은 값을 다시 주면 다시 요청하지 않고 바로잡은 상태로 머문다. Tabs·Pagination·Stepper도 같다(없는 탭 id, `page=99`에 `total=5`, 단계 수보다 큰 `step`). 바로잡은 값은 그릴 때마다 `$control`로 다시 보내지 않는다. 한 번에 같은 이름의 알림이 둘 나가도 `on<사건>` 처리기는 알림마다 한 번 불린다. 브라우저가 먼저 바꾼 값(메뉴 popover, `<dialog>`를 앱이 직접 `close()`)은 알린 뒤 부모 값으로 되돌린다. 그래서 제어하는 메뉴를 부모가 거부하면 popover가 한 틀 보였다가 닫힐 수 있다. prop이 없으면(비제어) 코어가 바꾼 값을 `on<이름>Change`로 알린다.
- 칸 글자 맞추기(`dom/settle.js`): 브라우저가 칸 글자를 바꾸는 사건(`input`·`compositionend`)의 처리기가 끝나면, 칸의 `value`를 코어 묶음의 `value`로 맞춘다. 코어가 친 글자를 걸러 상태가 그대로여도(숫자 칸의 「a」) 걸러진 글자가 칸에 남지 않는다. 한글 조합 중(`isComposing`, Safari는 `keyCode` 229)에는 건드리지 않고 `compositionend`에서 맞춘다. 코어는 거른 글자를 상태에 두기만 하고 효과를 내지 않는다. 바닐라와 Vue가 쓰고, React는 제어 칸을 스스로 되돌린다. 계약 변경(0.2 7단계 input)
- 뿌리가 없을 때: 조건부로 그리거나 Suspense 뒤에 있어 뿌리가 아직 없어도 제어 값과 요청은 맞춘다. 효과는 기다렸다가 뿌리가 붙을 때 실행한다. 끝을 알리는 효과(`then`이 있는 `exit`·`timer`)는 바로 실행해 닫는 중에 뿌리가 사라져도 닫힘으로 끝나게 한다.
- 작성자 속성: 부위 컴포넌트에 준 속성은 요소에 그대로 간다. 코어가 읽는 속성(모음 항목의 `read`, 그 부위를 가리키는 `options`의 속성: 메뉴 항목의 `role`·`aria-checked`·`aria-disabled`, 상자의 `role` 등)을 작성자가 주면 그것이 원천이고 코어 묶음이 덮지 않는다. 그래서 체크 항목은 앱 상태로 `aria-checked`를 쥐고 `onSelect`로 바꾼다. 그 밖의 속성은 코어 묶음이 이긴다. 같은 이름의 처리기는 작성자 것이 먼저 불리고, `preventDefault()`하면 코어 처리기를 부르지 않는다. 요소에 직접 다는 `toggle`·`cancel`·`close`(`onCancel` 등)도 같다.
- 연결 속성: `find`가 `idref`인 부위(대화상자 `title`, 메뉴 `content`)는 id가 없으면 `<idBase>-<부위>`를 받고, 뿌리는 그 id를 가리키는 속성(`aria-labelledby`, `aria-controls`)을 받는다. 작성자가 같은 속성을 주면 작성자 것이 이긴다. 서버 그리기에는 붙지 않고 붙은 뒤에 단다.
- 사건: `cherrie-<name>:<사건>`을 공급자의 `on<사건>` prop으로 부른다(`onSelect`, `onQuery`).
- 만들어 넣는 부위(`generate`가 있는 부위: 목록 상자, 숨은 칸, 지우기·열기 단추, 알림 칸, 돌아가기 단추): 헤드리스 연결 층은 만들어 넣지 않고 작성자가 부위 컴포넌트로 그린다. 스타일 입힌 부품(생성물)은 이 부위를 공개 부위로 내보내지 않고 스스로 그린다. 그래서 작성자가 같은 부위를 또 그려 id가 겹칠 수 없다. 자리는 코어 `generate`(`near`·`up`·`where`)와 `fallback`을 대응표 나무에서 풀어 후보로 두고, 앞선 후보 하나만 그린다(`Slot`·`Scope`). 틀(`Combobox.Control`)이 없으면 입력 칸 뒤에, 머리가 없는 서랍은 상자 맨 앞에 둔다.
- id: 부위 id는 `<idBase>-<부위>`다. 작성자 id가 필요한 부위는 공급자 `ids`로 준다(`<Menu ids={{ content: "m1" }}>`). 코어가 짓는 id(메뉴 `content` 등)는 부위 컴포넌트의 `id` prop보다 앞선다.
- 공유 저장소: 기본은 문서 하나에 저장소 하나다. 서로 모르는 앱 둘을 한 쪽에 띄우거나 시험에서 매번 새 저장소가 필요하면 `<CherrieRoot>`로 감싼다. 서랍 쌓임은 같은 `CherrieRoot` 안에서만 나눈다.
- 섬 여럿: React 루트(섬)를 한 쪽에 여럿 띄우면 `useId`가 섬마다 같은 값을 내 id가 겹친다. 섬마다 `<CherrieRoot idPrefix="섬이름">`을 주고, 서버 그리기는 `renderToString(…, { identifierPrefix })`에도 같은 값을 준다. id는 `cherrie-<idPrefix>-<useId>-<부위>`가 된다(Vue `CherrieRoot`도 `idPrefix`를 받는다).
- body 부위: `generate.where = "body"` 부위(FilterBar 시트)는 `CherrieRoot`와 상관없이 문서 body 로 포털한다(React `createPortal`, Vue `Teleport`). React 포털 안의 사건은 React 나무를 따라 올라오므로 처리기가 산다. `<CherrieRoot>`는 DOM 을 그리지 않는다(0.2 7단계 FilterBar 반대 검토에서 층 그릇을 없앴다).
- 옮길 수 있는 부위(`PartSpec.movable`): 프레임워크가 그린 요소는 그 프레임워크가 옮긴다. 연결 층은 그 부위를 처음부터 자기 그릇(`<div data-cherrie-holder style="display: contents">`)에 포털로 그리고 제자리에 숨은 표시(`<span hidden data-cherrie-anchor>`)를 둔다. 효과 `move`·`move-back`은 요소 대신 그릇을 옮긴다. 포털 대상이 늘 같은 그릇이라 옮겨도 다시 붙지 않고 안쪽 비제어 칸·부품 상태가 남는다. 앱이 그 사이 부위를 넣고 빼도 React·Vue 의 DOM 조작과 부딪히지 않는다. 서버 그리기·수화 중에는 제자리에 그리고 수화가 끝나면 그릇으로 옮겨 그린다(이때 한 번 다시 붙는다). 바닐라만 요소 자체를 옮긴다.
- 처음 값(`restore-default`·`ReadSpec.changed`): 바닐라는 `defaultValue`·`defaultChecked`·`defaultSelected`(form.reset 과 같은 값, 작성자가 바꾸면 따른다)를 쓴다. React·Vue 는 제어 조작부가 그 속성을 지금 값에 맞춰 적으므로 연결 층이 그 요소를 처음 본 값을 기억해 견준다. 되돌리기는 체크 칸·라디오는 실제 click(상태가 다를 때만), 그 밖은 원형 value setter 뒤 `input`·`change`라서 React `onChange`가 칸마다 한 번 불린다.
- Vue 템플릿: 공급자는 속성을 선언하지 않으므로 연결 층이 명세 자료로 읽는다. 케밥 이름(`default-open`)은 낙타 이름으로도 찾고, 참·거짓인 이름(제어 값 `type: "boolean"`과 그 `default`, 참·거짓 옵션)의 값 없는 속성(`defaultOpen`)은 참으로 읽는다. `v-model:open`과 `@update:open`을 함께 쓰면 둘 다 부른다.
- 붙기·떼기: 만들 때는 부작용이 없고, 붙을 때(`useLayoutEffect`, Vue `onMounted`) `connect()`, 뗄 때 끊고 기계를 없앤다. StrictMode가 붙였다 떼었다 다시 붙이면 새 기계를 만든다.
- 서버 그리기와 첫 그림: 붙기 전에는 모음 부위 컴포넌트가 그리는 동안 작성자 prop을 그 부위의 `read`로 읽어 둔다(문서에서 읽는 것과 같은 값). 연결 층은 그 항목과 제어 값·`default<이름>`으로 미리 보기 기계를 만들어 속성과 내용을 묻는다(그 기계의 효과는 버린다). 붙은 뒤에는 진짜 기계가 문서에서 항목을 읽은 다음 처음 값을 넣고, 미리 보기로 그린 부위를 한 번 다시 그린다. 그래서 `defaultValue` 탭·열린 접이 항목·지금 단계는 서버 그리기 첫 화면부터 맞다. 미리 보기는 붙은 뒤와 같은 차례(항목 없이 값을 넣고, 그다음 항목)를 따른다. 항목을 모를 때 받은 값은 코어가 대기 값으로 두었다가 그 항목이 들어오면 적용한다. 뒤에 그려지는 항목을 가리키는 값(입력 칸 뒤의 옵션 이름표)은 그 항목을 그리기 전에는 모르므로, Combobox 입력 칸은 코드값 대신 빈 칸으로 그리고 붙은 뒤 이름표를 채운다. 닫힘·빈 목록 상자처럼 문서에서만 읽는 옵션은 수화한 뒤에 붙는다. id·anchor 이름은 `idBase`로 지어 서버와 같다.
- 미리 훑기(`PartSpec.ahead`): 서버 그리기는 앞에서부터 한 번만 그리므로, 항목보다 먼저 그려지는 부위(Combobox·MultiSelect의 입력 칸과 태그)는 위 방법으로 항목을 알 수 없다. 모음 부위에 `ahead: true`를 적으면 공급자가 그릴 때 자식 요소를 따라 내려가며 그 부위의 요소를 찾아 prop을 `read`로 미리 읽는다. 값만 싣는 항목(원본 `select`의 `option`)에만 쓴다. 미리 읽은 항목의 열쇠는 그린 항목의 열쇠와 달라서, 항목마다 속성을 묻는 부위에는 쓸 수 없다. 그리는 중에 읽은 항목이 미리 읽은 수만큼 모이면 그쪽을 쓴다. 작성자 컴포넌트가 안에서 만들어 그리는 항목은 미리 보이지 않는다. 반대로 작성자 컴포넌트가 자식으로 받은 항목 가운데 일부만 그리면 그리지 않을 항목까지 미리 읽어, 서버 그리기의 값이 붙은 뒤와 다를 수 있다. 생성 부품은 감싼 컴포넌트를 `H.alias(감싼 컴포넌트, 부위 이름)`으로 알린다.
- 이름 바꾸기: React는 표준 이벤트 이름을 `onClick`·`onKeyDown`…으로, `focusin`·`focusout`을 `onFocus`·`onBlur`로, `input`을 `onChange`로 바꾼다. 거품이 없는 `focus`·`blur`도 `onFocus`·`onBlur`로 받되 그 요소 자신의 것만 넘긴다. React 18이 위임하지 않는 `toggle`·`cancel`·`close`는 요소에 직접 단다. `popovertarget`은 React 19에서 `popoverTarget`, 18에서 소문자 그대로 넘긴다. Vue는 모든 이벤트를 요소에 직접 달므로 `on<이름>` 그대로다.
- 디자인 묶음: `decorate({ component, part, tag, attrs })`가 `{ className, html, attrs }`를 돌려주면 VNode에 클래스와 아이콘 그림을 단다(`src/design/decorate.js`의 `describe`). React는 같은 `html`이면 같은 `{ __html }` 객체를 넘긴다. React 19는 객체가 바뀌면 글자가 같아도 안쪽 노드를 갈아 끼워, 누르는 도중 다시 그리면 click이 나지 않는다. 스타일 입힌 부품(`src/react`·`src/vue`)은 부위 대응표(`src/partmap`)에서 생성기가 만든다. 생성 부품의 부위 이름은 대응표의 `name`(Radix·Base UI 관례: `<Dialog.Trigger>`·`<Dialog.Content>`·`<Menu.Item>`)이고, 헤드리스 연결 층의 부위 이름은 코어 부위 이름(`<Dialog.Opener>`·`<Dialog.Panel>`) 그대로다.
- 중첩 부품: 코어가 낸 VNode 안의 요소에 `data-cherrie="<이름>"`이 있고 그 이름이 명세의 `nested`에 있으면, 연결 층은 VNode 내용을 그린 부위 요소 안에서 그 부품을 바닐라 연결 층과 같은 규칙으로 붙인다(`dom/nested.js`가 바닐라 `start`를 그 요소 안으로 좁혀 돌린다). 요소가 생기면 붙고, 다시 그려도 유지되고(지켜보며 항목·옵션을 다시 읽는다), 사라지거나 부위가 떨어지면 뗀다. 공유 저장소는 공급자의 것을 같이 쓰고, 중첩 부품이 만들어 넣는 요소의 디자인은 `createComponent`의 `decorateElement`(바닐라 꼴 갈고리)가 적는다. 부품 이름으로 가르지 않는다. 바닐라는 문서 전체를 지켜보므로 `nested`를 읽지 않고도 같은 요소에 같은 부품이 붙는다(Toolbar 더보기 단추의 Menu).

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
