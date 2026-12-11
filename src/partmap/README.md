# 부위 대응표

헤드리스 부품의 부위(코어 명세의 `parts`)에 디자인을 대는 표다. 헤드리스 부품마다 JSON 하나를 둔다. 손으로 쓰는 원천이고, 아래 셋이 이 표 하나만 읽는다.

- 바닐라 디자인 묶음(`src/design/decorate.js`): 연결 층이 만들어 넣은 요소와 코어가 그린 VNode에 클래스·아이콘을 단다.
- 생성기(`scripts/gen/`): 프레임워크마다 틀 하나로 스타일 입힌 부품(`src/react/`·`src/vue/`)을 쓴다.
- 일관성 시험(`tools/headless/test-partmap.mjs`): 클래스가 `src/css`에 있는지, 코어 부위가 모두 표에 있는지 본다.

의존은 디자인 → 헤드리스 한쪽이다. 헤드리스 코어는 이 표를 모르고, 클래스를 읽지도 쓰지도 않는다.

## 꼴

```json
{
  "component": "Menu",
  "headless": "menu",
  "parts": {
    "<부위>": { "class": "…", "in": "<부모 부위>", "…": "…" }
  },
  "iconSlots": [{ "part": "<VNode 부위>", "icon": "<아이콘 이름 | *>" }]
}
```

| 칸 | 뜻 |
| --- | --- |
| `component` | 스타일 입힌 부품의 이름(`<Menu>`, `<Menu.Item>`) |
| `headless` | 코어 명세 이름(`src/headless/core/index.js`의 `specs`). 생성 부품은 이 이름의 낮은 낙타 꼴(`metadata-list` → `metadataList`)로 명세를 가져오므로 코어가 그 이름으로 내보내야 한다 |
| `parts.<부위>.name` | 프레임워크용 이름(React·Vue 생성 부품의 `<Dialog.Trigger>`). Radix·Base UI 관례를 따른다. 없으면 부위 이름의 낙타 대문자. 코어 부위 이름·바닐라 속성은 바뀌지 않고, 헤드리스 연결 층(`createComponent`)은 코어 부위 이름(`<Dialog.Opener>`)을 쓴다 |
| `parts.<부위>.class` | 그 부위에 붙는 클래스(빈칸으로 여럿). `null`이면 클래스가 없다 |
| `parts.<부위>.in` | 해부 나무의 부모 부위. 연결 층이 만들어 넣는 부위의 자리(코어 `generate`의 `near`·`up`)를 이 나무에서 푼다 |
| `parts.<부위>.of` | 같은 코어 부위를 다른 이름·클래스로 그리는 부위(사이드바 하위 목록의 링크 `SubItem`은 코어의 `item`이다). 키는 코어에 없는 이름으로 짓고, `of`에 대응표의 코어 부위를 적는다. 생성 부품은 그 코어 부위로 그리고, 바닐라 디자인 묶음은 읽지 않는다 |
| `parts.<부위>.design` | 디자인만의 부위(코어에 없는 감싸개, 예: 메뉴 기준 상자 `anchor`, 대화상자 머리 도구 `tools`). 생성 부품은 태그 하나로 그린다 |
| `parts.<부위>.vnode` | 코어가 `children()`으로 그리는 VNode 부위(`data-cherrie-part` 값). 생성 부품은 만들지 않고, 디자인 묶음이 클래스를 단다 |
| `parts.<부위>.tag` | 생성 부품의 태그. 코어 기본 태그(`PartSpec.tag`)와 다르면 생성 부품이 `as`로 넘긴다(서랍 상자는 `section`) |
| `parts.<부위>.props` | 생성 부품의 기본 prop(`type: "button"`, 닫기 단추의 `aria-label`) |
| `parts.<부위>.icon` | 자식을 주지 않았을 때 그리는 아이콘 |
| `parts.<부위>.variants` | prop → 값 → 클래스. `{ "size": { "lg": "cherrie-dialog--lg" } }`이면 `<Dialog.Content size="lg">`. 변형 이름이 코어 옵션 이름과 같고 코어가 그 옵션을 이 부위의 속성 값으로 읽으면(Tabs `variant` ← 뿌리 `data-variant`), 생성 부품은 클래스와 함께 그 속성도 단다. 그래서 `<Tabs.Root variant="segmented">`만으로 코어 옵션이 닿는다 |
| `parts.<부위>.attrs` | 글자 prop → 속성. `{ "value": "data-value" }`이면 React 생성 부품이 `<Tabs.Panel value="a">`를 받아 `data-value="a"`로 적는다. 그 태그에 없는 속성 이름(div의 `value`)을 prop으로 받을 때 쓴다. 작성자가 그 속성을 직접 주면 그쪽이 이긴다 |
| `parts.<부위>.states` | 디자인 CSS가 읽는 상태(문서용. `data-open`·`aria-expanded`·`:popover-open` …) |
| `parts.<부위>.note` | 생성 부품 주석으로 옮겨지는 설명 |
| `iconSlots` | 코어가 내는 아이콘 자리(`iconSlot`)와 그 아이콘. `*`는 앱이 고르는 아이콘(옵션의 `data-icon`)이라 앱이 등록한다 |
| `designExports` | 디자인 층 함수를 React 묶음(`src/react/index.js`·`index.d.ts`)에서 함께 내보낸다. `[{ "from": "code-lines.js", "names": ["codeLines", "langName"] }]`이면 `src/design/code-lines.js`에서 그 이름들을 내보낸다. 타입은 그 파일 옆 `.d.ts`(`code-lines.d.ts`)가 맡고, 이름이 어긋나면 `test-partmap`이 잡는다. 생성기는 부품 이름으로 갈라지지 않는다 |
| `unpublished` | 공개 묶음(`src/react/index.js`·`index.d.ts`)에서 뺀다. 값은 빼는 까닭이다. 부품 파일(`src/react/Chart.js`)은 만들지만 내보내지 않는다. 지금 `Chart`·`Mermaid`가 이렇다: React 부품이 그림을 그리지 않아 「명령형 그리기 묶음」 전까지 공개하지 않는다 |

변형 prop 이름은 `orientation`·`variant`·`tone`·`density`·`size`·`align`(가로 맞춤) 가운데서 고른다. 값이 여럿이면 문자열 값으로 두고(`variant: "card" | "plain"`), 기본값은 클래스 없이 `null`로 적는다(`"plain": null`). 예약어와 네이티브 HTML 속성 이름(`hidden`·`type`·`name` 같은 것. 그 부위의 태그가 받는 속성만 따진다)은 변형 이름으로 쓰지 않는다. 다만 `size`가 네이티브 속성과 겹치면 생성 타입이 그 속성을 빼고 변형 쪽을 둔다. 구분선·감싸기 같은 켜고 끄는 꼴은 불리언을 허용한다(`divided`, `wrap`). 함께 켤 수 있는 꼴을 값 하나로 묶지 않는다.

쓸 수 있는 칸은 위 표의 것뿐이다. 모르는 칸(`clas` 같은 오타)이나 기준 부위(`in`)가 없는 `vnode` 부위가 있으면 생성기와 `test-partmap`이 멈춘다(`scripts/gen/model.mjs`의 `schemaProblems`).

코어가 만들어 넣는 부위(`generate`)는 스타일 입힌 부품의 공개 부위가 아니다(`<Combobox.Listbox>`는 없다). 생성 부품이 코어의 자리(`near`·`up`·`where`)와 `fallback`을 이 표의 나무(`in`)에서 풀어 자리 후보로 두고, 앞선 후보 하나에 스스로 그린다. 예: 숨은 칸은 `Control` 뒤, `Control`이 없으면 입력 칸 뒤.

## 고친 뒤

```sh
node scripts/gen/build.mjs          # src/design/partmap.js·icons.js·classes/*, src/react/*(부품마다 .js 와 .d.ts), src/vue/* 를 다시 쓴다
node scripts/build_packages.mjs     # npm 패키지가 싣는 dist/headless·dist/react·dist/design 을 다시 쓴다
node tools/headless/test-partmap.mjs
```

생성물을 손으로 고치지 않는다. 손으로 고칠 일이 생기면 표에 칸을 더하거나 틀을 고친다. `tools/capture/test-built-fresh.mjs`가 생성물과 생성기 출력이 한 글자라도 다르면 실패한다.

## 코어 없는 부품(순수 표현 부품)

스크립트(행동)가 없고 CSS 클래스만 있는 부품(Button, Card, Alert, Table …)은 코어 명세가 없다. 이런 부품은 맨 위에 `"static": true`를 달고 `headless`를 달지 않는다. 부위는 모두 태그 하나(`design`)로 그려지고, 부품 자신인 부위는 이름이 `root`이고 `"main": true`를 단다.

```json
{
  "component": "Button",
  "static": true,
  "parts": {
    "root": { "main": true, "tag": "button", "class": "cherrie-btn", "props": { "type": "button" },
      "variants": { "variant": { "primary": "cherrie-btn--primary" }, "block": { "true": "cherrie-btn--block" } } }
  }
}
```

| 칸 | 뜻 |
| --- | --- |
| `static` | 코어 없는 부품. 생성 부품은 공급자·헤드리스 연결 층 없이 `forwardRef` 컴포넌트(Vue는 `defineComponent`)만 낸다 |
| `parts.root.main` | 부품 자신. `<Button>`이 이 부위이고, 나머지 부위는 `<Card.Header>`처럼 붙는다. `name`은 달지 않는다 |
| `parts.<부위>.tag` | 기본 태그(없으면 `div`). 호출 쪽이 `as`로 바꾼다(`<Card as="a" href>`) |
| `parts.<부위>.props` | 기본 prop. 이름에 따라 붙는 조건이 둘로 갈린다. 태그에 묶인 속성(`type`, `scope`)은 그 부위의 기본 태그일 때만 붙는다(`<Table.HeaderCell as="td">`에는 `scope`가 없다). 그 밖의 속성(`role`, `aria-*`, `points` …)은 `as`를 바꿔도 늘 붙는다(`<Breadcrumb.Current as="a">`는 `aria-current="page"`를 지킨다). 끄려면 호출 쪽이 `undefined`를 넘긴다. 어느 쪽인지는 `scripts/gen/attrs.mjs`의 `TAG_BOUND` 한 곳에서 정한다 |
| `parts.<부위>.propsWhen` | 조건부 기본 prop(`"aria-label": { "role": "img" }`, 앞에 `!`를 붙이면 그 prop이 없을 때: `"!aria-label": { "aria-hidden": "true" }`). 기본 태그일 때만 붙는다 |
| 결과 태그가 `button`일 때 | 대응표에 적지 않아도 `type="button"`이 붙는다(작성자가 `type`을 주면 그것). 폼 안에서 제출로 새는 것을 막는 늘 같은 규칙이다 |
| `parts.<부위>.variantTags` | 변형이 태그와 속성을 정한다(`"orientation": { "vertical": { "tag": "span", "props": { "role": "separator" } } }`). 우선순위는 `as` > 변형이 정한 태그 > 기본 태그이고, `as`를 직접 주면 변형이 정한 속성은 붙지 않는다 |
| `parts.<부위>.asIcon`·`iconWeight` | 부위 자신이 아이콘(`svg`)이다(`Blockquote.Mark`). 아이콘 이름과 굵기(`regular`·`bold`·`fill`)를 적는다. 굵기는 `icons.js`에 필요한 것만 들어간다 |
| `parts.<부위>.wrapText` | 글자 덩어리가 정확히 하나일 때만 `{ "part": "<부위>", "unless": "<변형>" }`의 부위로 감싼다(바닐라 `badge-text` 스크립트와 같은 규칙. `Badge`는 `count`일 때 제외) |
| `parts.<부위>.behavior` | 그 부위에 헤드리스 동작을 붙인다. 값은 코어 명세 이름이고 지금은 `overflow`(가로·세로 넘침 표시 `data-overflow-start·end·bottom`) 하나다. 생성 부품이 그 명세의 공급자 안에서 뿌리 부위로 그린다(`Table.Wrap`). 헤드리스 부품에서는 디자인만의 부위(`design`)에만 단다(`DataTable.Wrap`). Vue 는 `as`에 컴포넌트를 주면 동작 없이 그린다 |
| `parts.<부위>.allowNative` | 변형 이름이 네이티브 속성 이름과 겹쳐도 허용한다(`TextField`의 `size`). 생성 타입이 그 네이티브 속성을 뺀다 |
| `parts.<부위>.variants` | prop → 값 → 클래스. 값은 타입에서 허용 값으로 막힌다. 값이 숫자 꼴(`"16"`)이면 숫자도 받는다(`<Stack gap={16}>`). 키가 `true` 하나뿐이면 참·거짓 prop이다 |
| `parts.<부위>.states` | 디자인 CSS가 읽는 상태(문서용). 상태는 prop이 아니라 ARIA·네이티브 속성(`disabled`, `aria-busy`, `aria-current`)을 그대로 넘긴다 |

변형 이름 규칙(스키마 검사가 어기면 멈춘다)

- 모양 변형은 `variant`, 크기는 `size`, 밀도는 `density`, 방향은 `orientation`, 본문 폭은 `measure`(`width`는 네이티브 속성 이름이라 쓰지 않는다), 칸·열 수는 `columns`다. 여러 부품에서 같은 뜻이면 같은 이름을 쓴다(`Heading`의 크기는 `size`, `Alert`·`Card`의 모양은 `variant`).
- 예약 이름(`as`, `className`, `children`, `icon` …)과 네이티브 HTML 속성 이름(`type`, `title`, `width`, `disabled` …)은 쓸 수 없다. 단추의 아이콘 전용 모양은 `iconOnly`다. `size`만은 변형 이름이 우선이라 `input`·`select` 부위에서 쓰려면 `allowNative`에 적는다.
- 참·거짓 변형은 키가 `true` 하나뿐이다. 참·거짓과 글자 값을 섞을 수 없다.
- 상태(`disabled`, `aria-*`)는 변형이 아니라 네이티브 속성이다.

`Table.Wrap`의 넘침 감지(`.cherrie-table-wrap`이 넘치면 표시를 다는 일)는 `behavior: "overflow"`로 헤드리스 명세 `overflow`가 맡는다(7단계 묶음 E). 바닐라에서는 지금처럼 00-core 의 넘침 감시가 단다.

코어가 없으므로 `vnode`·`iconSlots`는 쓸 수 없고, 코어 부위와의 일관성 검사는 건너뛴다. 클래스 존재 검사와 아이콘 검사는 같다.

`node tools/react/test-static.mjs`가 생성한 React(19·18)·Vue 부품을 서버에서 그려 지금 `components/*/preview.html`의 요소와 같은 DOM인지 본다(부위별로 미리보기의 모든 요소를 되풀어 그리고, 대표 마크업은 부품을 겹쳐 짜서 견준다). 대응표가 미리보기를 설명하지 못하면(풀리지 않는 부품 클래스, 대부분의 요소가 다는데 기본 prop에 없는 속성, 허용 목록 밖의 `as`) 그것만으로 실패한다. 대응표를 메모리에서 깨뜨려 이 시험이 잡는지 보는 양성 대조도 함께 돈다. `node tools/headless/test-partmap.mjs`의 완전성 검사는 CSS·미리보기·README에 나오는 부품 클래스가 대응표에 모두 있는지 본다(일부러 뺀 것은 `COMPLETE_IGNORE`에 까닭과 함께 적는다). 타입은 `tools/react/types-check.tsx`·`types-neg.tsx`가 본다.
