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
| `parts.<부위>.design` | 디자인만의 부위(코어에 없는 감싸개, 예: 메뉴 기준 상자 `anchor`, 대화상자 머리 도구 `tools`). 생성 부품은 태그 하나로 그린다 |
| `parts.<부위>.vnode` | 코어가 `children()`으로 그리는 VNode 부위(`data-cherrie-part` 값). 생성 부품은 만들지 않고, 디자인 묶음이 클래스를 단다 |
| `parts.<부위>.tag` | 생성 부품의 태그. 코어 기본 태그(`PartSpec.tag`)와 다르면 생성 부품이 `as`로 넘긴다(서랍 상자는 `section`) |
| `parts.<부위>.props` | 생성 부품의 기본 prop(`type: "button"`, 닫기 단추의 `aria-label`) |
| `parts.<부위>.icon` | 자식을 주지 않았을 때 그리는 아이콘 |
| `parts.<부위>.variants` | prop → 값 → 클래스. `{ "size": { "lg": "cherrie-dialog--lg" } }`이면 `<Dialog.Content size="lg">` |
| `parts.<부위>.states` | 디자인 CSS가 읽는 상태(문서용. `data-open`·`aria-expanded`·`:popover-open` …) |
| `parts.<부위>.note` | 생성 부품 주석으로 옮겨지는 설명 |
| `iconSlots` | 코어가 내는 아이콘 자리(`iconSlot`)와 그 아이콘. `*`는 앱이 고르는 아이콘(옵션의 `data-icon`)이라 앱이 등록한다 |

쓸 수 있는 칸은 위 표의 것뿐이다. 모르는 칸(`clas` 같은 오타)이나 기준 부위(`in`)가 없는 `vnode` 부위가 있으면 생성기와 `test-partmap`이 멈춘다(`scripts/gen/model.mjs`의 `schemaProblems`).

코어가 만들어 넣는 부위(`generate`)는 스타일 입힌 부품의 공개 부위가 아니다(`<Combobox.Listbox>`는 없다). 생성 부품이 코어의 자리(`near`·`up`·`where`)와 `fallback`을 이 표의 나무(`in`)에서 풀어 자리 후보로 두고, 앞선 후보 하나에 스스로 그린다. 예: 숨은 칸은 `Control` 뒤, `Control`이 없으면 입력 칸 뒤.

## 고친 뒤

```sh
node scripts/gen/build.mjs          # src/design/partmap.js·icons.js, src/react/*, src/vue/* 를 다시 쓴다
node tools/headless/test-partmap.mjs
```

생성물을 손으로 고치지 않는다. 손으로 고칠 일이 생기면 표에 칸을 더하거나 틀을 고친다. `tools/capture/test-built-fresh.mjs`가 생성물과 생성기 출력이 한 글자라도 다르면 실패한다.

## 변형 prop 이름

변형 prop은 뜻에 따라 이름을 고른다. 방향은 `orientation`, 시각 모양은 `variant`(solid·subtle·outline·ghost·joined 같은 것), 의미·색은 `tone`, 촘촘함은 `density`, 크기는 `size`, 배치 꼴(칸 수·격자처럼 자식을 늘어놓는 방법)은 `layout`이다. 예약된 이름과 네이티브 HTML 속성 이름(`as`·`className`·`children`·`style`·`key`·`ref`·`icon`·`type`·`value`·`name`·`width`·`height`·`color`·`hidden`·`title` 등)은 변형 이름으로 쓰지 않는다.
