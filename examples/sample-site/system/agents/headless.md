# 헤드리스 층

Cherrie 헤드리스 층이다(`docs/headless.md` 그대로). 붙이는 속성, 상태 속성 사전, 사건, 제어 값, React 에서 쓰는 법을 적는다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/headless.html>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/docs/headless.md>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

Cherrie 헤드리스는 부품의 행동과 접근성만 맡고 모양은 정하지 않는다. 열고 닫기, 키보드, 초점, `role`·`aria-*` 속성을 헤드리스 층이 적고, 클래스는 읽지도 쓰지도 않는다. 모양은 Cherrie 디자인 CSS를 입히거나 Tailwind 유틸리티로 직접 정한다.

헤드리스 층은 두 부분이다. 코어는 부품마다 상태와 부위별 속성을 계산하고, 프레임워크를 모른다. 연결 층은 코어가 계산한 속성을 요소에 옮겨 적는다. 0.2.0은 바닐라 연결 층과 React 연결 층을 낸다.

| 쓰는 곳 | 불러오는 것 | 요소를 누가 그리나 |
| --- | --- | --- |
| HTML 마크업(프레임워크 없음) | `@cherrie-labs/ui/js` 또는 CLI가 만든 `cherrie.js`, 묶음 주소 | 작성자가 마크업으로 쓴다. 연결 층이 `data-cherrie`를 찾아 붙는다 |
| React, Cherrie 디자인 그대로 | `@cherrie-labs/ui/react`의 부품(`Dialog`, `Menu` …) | 부품이 `cherrie-` 클래스를 단 요소를 그린다 |
| React, 모양은 직접 | `@cherrie-labs/ui/headless`의 명세와 `@cherrie-labs/ui/react`의 `createComponent` | 부위 컴포넌트가 클래스 없는 요소를 그린다 |

## 스크립트 태그 한 줄로 쓰기

`cherrie.js`(압축판 `cherrie.min.js`, 묶음 주소)를 `<script>` 한 줄로 부르면 전역 `Cherrie`가 생기고 스스로 시작한다. 시작 코드를 따로 쓰지 않는다. 문서를 읽는 중이면 `DOMContentLoaded` 뒤에 붙고, 이미 다 읽었으면 스크립트가 실행될 때 붙는다.

```html
<script src="cherrie/cherrie.js" defer></script>
```

시작한 뒤에는 `Cherrie`에 다섯 메서드가 생긴다. 묶음의 헤드리스 부분이 끝날 때(전체 묶음은 통째 조각 `h-headless.js`의 끝, 부품별 파일은 마지막 조각 `h-start.js`) 생기므로, 묶음 `<script>`보다 먼저 실행되는 코드에서는 `Cherrie.get`이 아직 없다.

| 호출 | 하는 일 |
| --- | --- |
| `Cherrie.get(뿌리 요소나 id)` | 그 부품의 명령형 API를 돌려준다. 아직 붙지 않은 뿌리면 그 자리에서 붙인다. 한 뿌리에 부품이 둘이면(`data-cherrie="field-validate form-layout"`) 두 부품의 API를 합쳐 주고, `Cherrie.get(x, "form-layout")`처럼 부품 이름을 주면 그 부품 것만 준다. 문서를 읽는 중이어도 이미 읽힌 뿌리는 붙이고, 아직 읽히지 않은 뒤쪽 요소의 id는 찾지 못해 `null`이다. 뿌리(`data-cherrie`가 달린 요소) 안쪽 요소, `data-cherrie`가 없거나 실리지 않은 부품 이름인 요소, 문서에 없는 요소도 `null`이다. 대상이 없을 수 있으면 `Cherrie.get(x)?.open()`으로 쓴다 |
| `Cherrie.sync(요소)` | 그 뿌리(또는 그 안의 원본 요소)의 부품이 문서를 다시 읽는다. 속성이 아니라 값(`option.selected = true`)을 코드로 바꾸고 사건을 내지 않았을 때 부른다 |
| `Cherrie.stop()` | 붙인 부품을 모두 떼고 문서 감시를 멈춘다 |
| `Cherrie.machine(요소)` | 붙은 상태 기계를 돌려준다. 시험용이다 |
| `Cherrie.toast(opts)` | 알림 하나를 띄우고 `{ id, close }`를 돌려준다. 문서에 알림 영역(`data-cherrie="toast"`)이 있으면 첫 영역에, 없으면 `body` 끝에 기본 영역(`<div class="cherrie-toast-region" data-cherrie="toast">`) 하나를 만들어 띄운다. 영역이 없는 문서의 `data-cherrie-toast` 단추도 이 기본 영역에 뜬다. 알림은 뿌리 없이 부르는 유일한 부품이라 이 편의는 스크립트 태그 묶음에만 있다. ESM으로 `start`를 직접 부르는 쪽은 영역을 마크업에 둔다 |

디자인 층의 그리기 스크립트와 도우미(`Cherrie.icon`, `Cherrie.format`, `Cherrie.datatable.*`, `Cherrie.chart` …)도 같은 전역에 있다. 부품의 행동(열기·키보드·초점·속성)은 이 전역이 아니라 코어가 맡는다.

## 바닐라 마크업에 붙이기

행동이 있는 부품은 뿌리 요소에 `data-cherrie="<이름>"`을 단다. 스크립트가 문서에서 이 속성을 찾아 붙고, 나중에 들어오거나 빠지는 요소도 지켜본다.

```html
<button type="button" data-cherrie-open="dlg">프로젝트 삭제</button>

<dialog id="dlg" data-cherrie="dialog" aria-labelledby="dlg-title">
  <h2 id="dlg-title">프로젝트를 삭제할까요?</h2>
  <button type="button" data-cherrie-close data-cherrie-part="cancel">취소</button>
  <button type="button">프로젝트 삭제</button>
</dialog>
```

헤드리스 층이 요소를 찾는 속성은 넷이다.

| 속성 | 뜻 |
| --- | --- |
| `data-cherrie="<이름>"` | 이 요소가 그 부품의 뿌리다 |
| `data-cherrie-open="<id>"` | 그 id의 부품을 여는 단추다 |
| `data-cherrie-close` | 자신이 든 부품을 닫는 단추다 |
| `data-cherrie-part="<부위>"` | `role`이나 태그로 가를 수 없는 부위의 이름이다 |

부위는 `role`, 네이티브 요소, `data-cherrie-part` 차례로 찾는다. 그래서 위 예시처럼 `cherrie-` 클래스가 하나도 없어도 열리고 닫히며, 초점이 취소 단추로 간다. 부품마다 쓰는 부위 이름은 그 부품 문서의 「마크업」에 있다.

## 상태 속성

헤드리스 코어는 상태를 두 가지 꼴로 함께 적고, 둘을 늘 한 번에 바꾼다. 하나는 ARIA·브라우저 상태(`aria-expanded="true"`, `open`, `checked`)이고, 다른 하나는 같은 뜻의 값 없는 `data-*`(`data-expanded`, `data-open`, `data-checked`)다.

- Cherrie 디자인 CSS는 ARIA·브라우저 상태를 읽는다. 스크립트가 붙기 전에도 화면이 맞게 칠해진다.
- Tailwind로 꾸미는 사람은 `data-*`를 읽는다(`data-open:` 또는 별칭 `cherrie-open:`).
- 작성자가 처음 상태를 적을 때는 ARIA·브라우저 속성으로만 적는다(`aria-selected="true"`, `open`, `checked`). `data-*` 상태는 헤드리스 코어만 붙인다.
- 참·거짓은 값 없는 속성(`data-open`)이다. 값이 셋 이상이면 값 있는 속성(`data-side="top"`)이다.
- ARIA에 대응이 없는 상태(`data-closing`, `data-highlighted`, `data-side`)는 `data-*` 하나뿐이고, 디자인 CSS와 Tailwind가 함께 읽는다.

| 상태 | ARIA·브라우저 상태 | 헤드리스가 함께 내는 것 | 이 속성을 내는 부품 |
| --- | --- | --- | --- |
| 열림 | `[open]` · `:popover-open` | `data-open` | Accordion, Combobox, ContextMenu, CopyButton, DataTable, DateInput, DateRangeInput, Dialog, Drawer, HoverCard, Menu, MultiSelect, Popover, Select, TableOfContents, TagInput, TimeInput, Tooltip |
| 펼침(여는 단추) | `aria-expanded="true"` | `data-expanded` | Combobox, ContextMenu, DataTable, DateInput, DateRangeInput, Dialog, Drawer, HoverCard, Menu, MobileNav, MultiSelect, OverflowList, Popover, Select, Sidebar, TagInput, TimeInput, TreeList |
| 닫는 중 | 없음 | `data-closing` | Banner, ChatPanel, ContextMenu, Dialog, Drawer, Toast, Upload |
| 고름 | `aria-selected="true"` | `data-selected` | Calendar, Combobox, CommandPalette, DataTable, List, MultiSelect, Select, Tabs, TagInput, TimeInput, ToggleGroup, Toolbar, TreeList |
| 체크 | `aria-checked` | `data-checked` · `data-indeterminate` | `data-checked`: Menu, ToggleButton, ToggleGroup, TreeList. `data-indeterminate`: TreeList. |
| 눌림 | `aria-pressed="true"` | `data-pressed` | Calendar, Chart, DataTable, DateRangeInput, FilterBar, Timer, ToggleButton, ToggleGroup |
| 지금 위치 | `aria-current="page"` 등 | `data-current` | Calendar, MobileNav, Pagination, Sidebar, Stepper, TableOfContents |
| 강조(키보드) | 없음 | `data-highlighted` | Combobox, CommandPalette, List, Menu, MultiSelect, Select, TagInput, TimeInput, ToggleGroup, Toolbar, TreeList |
| 꺼짐 | `:disabled` · `aria-disabled="true"` | `data-disabled` | Calendar, Combobox, CommandPalette, DateRangeInput, DateTimeInput, List, Menu, MultiSelect, NumberInput, OtpInput, Select, Tabs, TagInput, TimeInput, ToggleButton, ToggleGroup, Toolbar, TreeList |
| 틀림 | `aria-invalid="true"` | `data-invalid` | Combobox, DateInput, DateRangeInput, DateTimeInput, FieldValidate, MultiSelect, NumberInput, OtpInput, Select, TagInput, TimeInput |
| 바쁨 | `aria-busy="true"` | `data-busy` | Combobox, InlineConfirm |
| 놓인 쪽 | 없음 | `data-side="top·bottom·left·right"` · `data-align="start·center·end"` | `data-side`: ContextMenu, Tooltip. `data-align`: Tooltip. |
| 진행 단계 | 없음 | `data-status="<값>"` | Composer, InlineConfirm, Stepper, Timer, Upload |

넷째 칸은 헤드리스 코어가 그 `data-*`를 실제로 적는 부품이다. Checkbox·Radio·Button처럼 스크립트가 없는 부품에는 `data-*` 상태가 없으니 `:checked`·`:disabled`·`aria-*`로 읽는다.

## 사건과 명령형 API

부품은 `cherrie-<이름>:<사건>` 꼴의 사건을 뿌리 요소에서 올린다. 사건은 위로 전파되므로 문서에서 한 번에 들을 수 있다. 부품마다 내는 사건과 `detail`의 꼴은 그 부품 문서의 「행동」에 있다.

```js
document.addEventListener("cherrie-dialog:close", (event) => {
  console.log(event.target.id);
});
```

바닐라 묶음은 전역 `Cherrie.get`으로 명령형 API를 낸다. 뿌리 요소(`data-cherrie`가 달린 요소) 또는 그 `id`를 넘기면 그 부품의 메서드 묶음을 돌려준다. 뿌리가 아니거나 문서에 없으면 `null`이다.

```js
Cherrie.get("dlg").open();
Cherrie.get("dlg").close();
```

## React에서 쓰기

`@cherrie-labs/ui/react`의 부품은 공급자 하나와 부위 컴포넌트로 되어 있다. 공급자(`<Dialog>`)는 DOM을 그리지 않고 상태를 쥔다. 부위 컴포넌트(`<Dialog.Content>`)가 요소를 그린다. 여는 단추와 닫는 단추처럼 모양을 작성자가 고르는 부위는 클래스가 없으므로 `className`으로 Button 클래스를 준다.

```jsx
"use client";
import { Dialog } from "@cherrie-labs/ui/react";

export function DeleteProject() {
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
            <Dialog.Close className="cherrie-btn cherrie-btn--danger">프로젝트 삭제</Dialog.Close>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Overlay>
    </Dialog>
  );
}
```

### 제어 값

제어 값은 `<이름>` · `default<이름>` · `on<이름>Change` 세 prop이다. Dialog는 `open` · `defaultOpen` · `onOpenChange`, Tabs는 `value` · `defaultValue` · `onValueChange`다.

- `<이름>` prop을 주면 제어 모드다. 사용자가 조작하면 부품은 `on<이름>Change`로 요청만 한다. 부모가 prop을 바꾸기 전에는 열리거나 닫히지 않는다.
- `<이름>` prop이 없으면 비제어 모드다. 부품이 값을 스스로 바꾸고 `on<이름>Change`로 알린다. 처음 값은 `default<이름>`으로 준다.
- 부모가 바꾼 값은 `on<이름>Change`로 되돌아오지 않는다.
- 부모가 범위 밖 값을 주면(없는 탭 id, `total`보다 큰 `page`) 부품이 바로잡은 값을 `on<이름>Change`로 한 번 요청한다.

```jsx
const [open, setOpen] = React.useState(false);

<Dialog open={open} onOpenChange={setOpen}>…</Dialog>
```

### 사건과 명령형 API

`cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`onSelect`, `onQuery`). 처리 함수는 `(detail, event)`를 받는다. 명령형 API는 `apiRef`로 받거나 공급자 안에서 `useApi()`로 읽는다.

TypeScript에서는 사건 이름, detail, 메서드의 인자가 부품마다 정해져 있다. 줄 안에 쓴 처리 함수의 `detail`은 타입을 적지 않아도 추론되고, 없는 사건(`onOpenChagne`)·없는 prop·틀린 인자는 타입 오류다. `createComponent`에 직접 만든 명세를 넘기면 타입을 적지 않은 만큼 어떤 이름이든 받는다.

```jsx
import { Dialog, type ApiOf } from "@cherrie-labs/ui/react";

const api = React.useRef<ApiOf<typeof Dialog> | null>(null);

<Dialog apiRef={api} onClose={() => save()}>…</Dialog>
<button onClick={() => api.current?.open()}>열기</button>

<DataTable onView={(detail) => load(detail.page, detail.size)}>…</DataTable>
```

### 작성자 속성

부위 컴포넌트에 준 속성은 요소에 그대로 간다. 규칙은 셋이다.

- 코어가 읽는 속성(메뉴 항목의 `role` · `aria-checked` · `aria-disabled`)을 작성자가 주면 작성자 값이 원천이다. 체크 항목은 앱 상태로 `aria-checked`를 쥐고 `onSelect`에서 바꾼다.
- 그 밖의 속성이 겹치면 코어가 적은 값이 이긴다.
- 같은 이름의 처리기는 작성자 것이 먼저 불린다. 작성자 처리기가 `preventDefault()`를 부르면 코어 처리기는 불리지 않는다.

부위 id는 공급자가 짓는다. 작성자 id가 필요한 부위는 공급자 `ids`로 준다(`<Menu ids={{ content: "m1" }}>`).

### 서버 그리기와 React 루트 여럿

서버에서 그린 첫 화면은 제어 값과 `default<이름>`을 반영한다. `defaultValue` 탭, 열린 접이 항목, 지금 단계가 첫 화면부터 맞다.

한 쪽에 React 루트를 여럿 띄우면 `useId`가 루트마다 같은 값을 내 id가 겹친다. 루트마다 `<CherrieRoot idPrefix="<이름>">`으로 감싼다. 서버 그리기는 `renderToString`의 `identifierPrefix`에도 같은 값을 준다.

### 서버 구성요소에서 쓰기

`@cherrie-labs/ui/react`의 부품은 클라이언트 구성요소다. 진입점과 부품 모듈마다 첫 줄에 `"use client"`가 있어서, 서버 구성요소(React Server Components)를 쓰는 프레임워크에서 가져와도 빌드가 깨지지 않고, 서버 구성요소가 가져온 부품만 브라우저 묶음에 담긴다. 묶음은 앱 단위로 합쳐진다. 서버 구성요소 쪽 여럿이 서로 다른 부품을 가져오면, 그 쪽들은 가져온 부품을 모두 합친 묶음을 함께 받는다(Next.js 14 webpack, Next.js 16 webpack·Turbopack에서 같다). 쪽마다 쓰는 부품만 받게 하려면 부품별 경로 `@cherrie-labs/ui/react/<부품>`에서 가져온다(아래 「둘째」).

`@cherrie-labs/ui/react`가 내보내는 것은 서버 구성요소 파일에서 모두 클라이언트 참조다. 그릴 수는 있지만 함수로 부를 수는 없다. 서버에서 불러야 하는 CodeBlock의 줄 나누기 함수 `codeLines`와 `langName`은 `"use client"`가 없는 진입점 `@cherrie-labs/ui/code-lines`에서 가져온다(`import { codeLines } from "@cherrie-labs/ui/code-lines"`). 클라이언트 파일에서는 어느 쪽에서 가져와도 같다.

서버 구성요소 파일에서는 `<Dialog.Trigger>`처럼 점으로 부위를 꺼낼 수 없다. React가 서버에서 클라이언트 모듈의 속성을 읽지 못하게 막아서 `Dialog.Trigger`가 `undefined`가 되고, 빌드가 「Element type is invalid」로 실패한다. 타입 검사는 이것을 잡지 못한다. 쓰는 길은 둘이다.

첫째, 부품을 조립하는 파일 첫 줄에 `"use client"`를 적는다. 점 표기를 그대로 쓴다. 상태(`useState`)나 처리 함수(`onClick`)를 함께 두는 파일은 이 길로 간다. `icon()`과 `addIcons()`도 클라이언트 파일에서 부른다.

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

서버 구성요소는 이 파일의 `DeleteProject`를 가져다 쓴다.

둘째, 서버 구성요소 파일에서 바로 쓰려면 부위를 이름 붙은 내보내기로 가져온다. 이름은 부품 이름에 부위 이름을 붙인 것이고(`Dialog.Trigger` → `DialogTrigger`), 점 표기와 같은 컴포넌트다. 가져오는 경로는 부품별 진입점 `@cherrie-labs/ui/react/<부품>`을 쓴다. `<부품>`은 부품 이름을 낱말마다 끊은 소문자·하이픈 꼴이다(`Dialog` → `dialog`, `DataTable` → `data-table`, `OtpInput` → `otp-input`). 이 경로로 가져오면 쪽마다 그 쪽이 쓴 부품만 브라우저 묶음에 담긴다. `@cherrie-labs/ui/react` 하나에서 가져와도 동작하지만, 서버 구성요소 쪽 여럿이 서로 다른 부품을 가져오면 그 쪽들이 합친 묶음을 함께 받는다. 서버 구성요소는 함수를 prop으로 넘길 수 없으므로 `onClick` 같은 처리 함수가 필요한 자리는 첫째 길로 만든 클라이언트 구성요소를 둔다.

```jsx
import {
  Dialog, DialogTrigger, DialogOverlay, DialogContent, DialogHeader, DialogTitle,
  DialogCloseIcon, DialogBody, DialogFooter, DialogCancel,
} from "@cherrie-labs/ui/react/dialog";

export default function Page() {
  return (
    <Dialog>
      <DialogTrigger className="cherrie-btn">약관 보기</DialogTrigger>
      <DialogOverlay>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>이용 약관</DialogTitle>
            <DialogCloseIcon />
          </DialogHeader>
          <DialogBody>약관 본문</DialogBody>
          <DialogFooter>
            <DialogCancel className="cherrie-btn cherrie-btn--secondary">닫기</DialogCancel>
          </DialogFooter>
        </DialogContent>
      </DialogOverlay>
    </Dialog>
  );
}
```

## 헤드리스만 쓰고 모양은 직접 정하기

`createComponent`에 코어 명세를 주면 클래스가 없는 부품이 나온다. 부위 컴포넌트의 이름은 코어 부위 이름 그대로다(`Dialog.Opener`, `Dialog.Root`, `Dialog.Panel`). `@cherrie-labs/ui/react`의 디자인 입힌 부품과 이름이 다르다(`Dialog.Trigger`, `Dialog.Overlay`, `Dialog.Content`).

```jsx
import { dialog } from "@cherrie-labs/ui/headless";
import { createComponent } from "@cherrie-labs/ui/react";

const Dialog = createComponent(dialog);

<Dialog>
  <Dialog.Opener className="rounded-md bg-danger px-space-12 text-text-on-danger">프로젝트 삭제</Dialog.Opener>
  <Dialog.Root className="m-auto bg-transparent backdrop:bg-overlay cherrie-open:grid">
    <Dialog.Panel className="grid gap-space-16 rounded-xl bg-surface-raised p-space-24 shadow-lg">
      <Dialog.Title className="text-title">프로젝트를 삭제할까요?</Dialog.Title>
      <Dialog.Body className="text-text-2">삭제하면 되돌릴 수 없습니다.</Dialog.Body>
      <Dialog.Footer className="flex justify-end gap-space-8">
        <Dialog.Closer data-autofocus>취소</Dialog.Closer>
        <Dialog.Closer>프로젝트 삭제</Dialog.Closer>
      </Dialog.Footer>
    </Dialog.Panel>
  </Dialog.Root>
</Dialog>
```

디자인 입힌 부품에서 같은 헤드리스 부품을 꺼내려면 `Dialog.Headless`를 쓴다. 토큰 유틸리티(`bg-surface-raised`)와 별칭 변형(`cherrie-open:`)은 [Tailwind와 함께 쓰기](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/tailwind.md)에 있다.

프레임워크 없이 헤드리스만 붙이려면 `@cherrie-labs/ui/headless`의 `start`에 명세 목록을 준다.

```js
import { specs, start } from "@cherrie-labs/ui/headless";

const cherrie = start(specs);
cherrie.get("dlg")?.open?.();
```

`start`는 문서의 `[data-cherrie]`를 찾아 붙이고, 이후 들어오고 빠지는 요소를 지켜본다. 뿌리가 문서에서 빠지면 그 부품이 적었던 속성을 처음 값으로 되돌린다.

## 지금 없는 것

- Vue 연결 층은 시범 단계다. 0.2.0은 `@cherrie-labs/ui/vue` 경로를 내지 않는다.
- `Chart`와 `Mermaid`는 `@cherrie-labs/ui/react`에 없다. 두 부품은 바닐라 스크립트가 그림을 그린다.
