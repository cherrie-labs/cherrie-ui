정해진 목록에서 하나를 고르는 칸. 기본 `select`를 쓰고, 스크립트가 그 위에 Cherrie 목록 팝업(Menu와 같은 면)을 얹는다. 휴대폰에서는 같은 목록을 바닥 시트로 연다.

## 언제 쓰나

- 선택지가 대략 다섯 개 이상이고 한 가지만 고를 때 쓴다.

### 쓰지 않을 때

- 선택지가 둘에서 넷이고 한눈에 비교해야 하면 `Radio`가 낫다.
- 고를 것이 열 개를 넘어 찾아야 하면 `Combobox`, 여럿을 고르면 `MultiSelect`다.
- 동작 목록(「더보기」·「복제」·「지우기」)은 `Menu`다. Select 는 폼 값을 고른다.

## 마크업

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="role">역할</label>
  <div class="cherrie-select-wrap" data-cherrie="select">
    <select class="cherrie-select" id="role">
      <option>관리자</option>
      <option selected>편집자</option>
    </select>
    <i class="cherrie-icon" data-icon="caret-down"></i>
  </div>
</div>
```

- `select`는 `data-cherrie="select"`를 단 `div.cherrie-select-wrap` 안에 둔다. 감싸개가 뿌리다. 감싸지 않은 `select`에는 스크립트가 붙지 않는다. 글 줄 안에 둘 때는 `span`으로 감싼다. 스크립트가 나중에 그린 마크업 안의 감싸개에도 붙는다.
- 화살표 아이콘은 `cherrie-select-wrap` 안에서 `select` 뒤에 직접 둔다.
- 이름·도움말·오류는 `TextField`와 같은 `cherrie-field` 틀이다.
- 작은 칸은 `cherrie-select--sm`, 큰 칸은 `cherrie-select--lg`다. 트리거가 같은 클래스를 받는다.
- 묶음은 `optgroup`, 꺼진 항목은 `option disabled`, 목록에서 뺄 항목은 `option hidden`이다.
- 여럿 고르기(`multiple`)와 펼친 목록(`size` 2 이상)에는 붙지 않는다. 그 칸은 기본 `select`로 남는다.

## 스크립트가 만드는 것

| 요소 | 하는 일 |
| --- | --- |
| 트리거 `button.cherrie-select.cherrie-select__trigger` | `role="combobox"`, `aria-haspopup="listbox"`, `aria-expanded`, `aria-controls`. 이름은 원본의 `label`(없으면 원본의 `aria-label`)을 잇는다. `disabled`·`aria-invalid`·`aria-describedby`·`required`(→`aria-required`)를 원본에서 따라 쓴다 |
| 목록 `div.cherrie-menu.cherrie-select__list[role="listbox"]` | 최상위 층(popover)에 뜨고 트리거 아래에 붙는다. 아래에 자리가 없으면 위로 뒤집힌다. 폭은 트리거보다 좁지 않다 |
| 항목 `div.cherrie-menu__item.cherrie-select__option[role="option"]` | Menu 항목과 같은 높이·글자·모서리. 고른 항목은 `aria-selected="true"`와 왼쪽 체크 표시, 꺼진 항목은 `aria-disabled="true"` |
| 휴대폰 시트 `dialog.cherrie-bottom-sheet.cherrie-select__sheet` | 640px 미만 손가락 화면(`pointer: coarse`)에서만 만든다. 제목은 칸 이름표, 본문은 같은 항목 목록(`cherrie-select__sheet-list`, 항목 48px). 시트 높이는 항목 수에 맞추고(`data-fit`), 화면 절반보다 길면 절반에서 멈춘다. 바닥 시트·시트 모양 대화상자(`data-sheet-form`을 단 `cherrie-overlay--sheet`)·서랍·휴대폰 메뉴 안의 칸은 시트를 겹쳐 쌓지 않고 팝업으로 연다. 시트의 id는 원본 `select`의 id에 `-sheet`를 붙여 짓는다(`role` → `role-sheet`). 시트 `id`에는 번호가 붙어, 같은 `id`의 칸을 다시 그려도 겹치지 않는다. 원본 `select`가 문서에서 빠지면 시트와 감시도 함께 정리된다 |

원본 `select`는 값·폼 제출·`required` 검사·`disabled`·`change` 이벤트의 원천으로 남는다. 트리거 아래에 투명하게 겹쳐 있고, 탭 순서와 낭독에서는 빠진다(`tabindex="-1"`, `aria-hidden="true"`). 이름표를 누르거나 폼 검사가 원본에 포커스를 주면 스크립트가 트리거로 넘긴다. 스크립트가 없으면 원본이 그대로 OS 목록을 연다.

## 행동

- 트리거를 누르면 목록이 열리고, 다시 누르거나 바깥을 누르면 닫힌다. 항목을 누르면 고르고 닫힌다. 포커스는 트리거에 남는다.
- 닫힌 트리거에서 ↓·↑·Enter·Space를 누르면 열린다. 열면 고른 항목이 활성이다. Home·End는 열면서 첫·끝 항목으로 간다.
- 열린 목록에서 ↑↓는 한 칸, PageUp·PageDown은 열 칸, Home·End는 처음·끝으로 간다. Enter·Space로 고르고 닫는다. Esc는 고르지 않고 닫는다(대화상자 안이면 대화상자는 닫히지 않는다). Tab은 목록을 닫고 다음 칸으로 간다.
- 글자를 치면 그 글자로 시작하는 항목으로 간다. 이어 치면 이어진 글자로 찾고, 같은 글자를 거듭 치면 그 글자로 시작하는 다음 항목으로 간다. 한글은 첫소리로도 맞춘다(「ㅂ」→「보통」). 닫힌 트리거에서 치면 열면서 찾는다.
- 활성 항목은 포커스가 아니라 `aria-activedescendant`로 가리킨다. 시트에서는 목록 자신이 포커스를 받는다.
- 고르면 스크립트가 원본의 값을 바꾸고, 원본에서 `input`, `change`가 차례로 올라온다. 같은 항목을 다시 고르면 이벤트가 나지 않는다.
- 원본을 스크립트로 바꿔도 트리거가 따라온다: `select.value = …`, `selectedIndex`, `option` 더하기·지우기, `option`의 `selected`·`label`·`hidden`·`disabled` 속성, 원본의 `disabled`·`aria-invalid` 속성, 폼 `reset`. 속성이 아니라 속성값(`option.selected = true`)을 바꾸고 `change`를 올리지 않았다면 `Cherrie.sync(select)`로 다시 읽힌다.
- 원본의 `aria-invalid`는 한 박자 늦게(다음 마이크로태스크) 트리거에 옮겨진다. 같은 묶음에 틀린 칸이 남았는지 셀 때는 원본 칸만 센다(`[aria-invalid="true"]:not(.cherrie-select__trigger)`). `field-validate`가 그렇게 센다.
- 열린 트리거는 테두리 색을 바꾸지 않는다. 열린 것은 목록과 `aria-expanded`가 알린다. 틀린 칸은 열어도 빨간 테두리가 남는다.
- 꺼진 항목은 바탕 없이 옅은 글자(`text-disabled`)로만 보인다. 키보드·마우스가 가리키는 항목만 `surface-hover` 바탕이다. 손가락으로 연 시트는 가리키는 항목도 칠하지 않는다.
- 값이 빈 첫 항목(「선택해 주세요」)이 골라져 있으면 트리거 글자가 자리 글자처럼 옅다(`text-3`).
- 명령형: `Cherrie.get(감싸개).open({ focus, sheet })`, `Cherrie.get(감싸개).close()`. `focus: false`면 포커스를 옮기지 않고, `sheet: false`면 휴대폰에서도 팝업으로 연다. 원본을 코드로 바꾼 뒤 바로 다시 읽히려면 `Cherrie.sync(select)`를 부른다.

## 소비자가 주는 것

- 보이는 label과 `for`·`id` 연결. 이름표를 보일 자리가 없는 칸(표 도구 줄의 정렬 등)은 원본에 `aria-label`을 단다.
- `option` 목록. 아직 고르지 않았다면 첫 `option`에 값이 빈 「선택해 주세요」를 둔다.
- 오류는 원본에 `aria-invalid="true"`, 도움말·오류의 `id`는 원본의 `aria-describedby`로 잇는다. 트리거가 따라 쓴다.
- 꺼짐은 원본의 `disabled`다.
- 값이 바뀐 뒤 할 일은 원본의 `change`로 받는다. 원본의 `click`·`focus`·`mousedown`은 더 오지 않는다.

## 해야 할 것

- 선택지 글자는 사용자가 아는 이름으로 쓴다.
- 필수인데 고르지 않았다면 오류 문장으로 고르라고 말한다(「공개 범위를 골라 주세요.」).
- 꺼진 이유를 도움말로 적는다.

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="dd-sl-a">역할</label>
  <div class="cherrie-select-wrap" data-cherrie="select">
    <select class="cherrie-select" id="dd-sl-a"><option>관리자</option><option>편집자</option><option>보기만</option></select>
    <i class="cherrie-icon" data-icon="caret-down"></i>
  </div>
</div>
```

## 하지 말 것

- label 없이 쓰지 않는다.
- 동작을 일으키는 용도로 쓰지 않는다. 고르자마자 화면이 바뀌면 사용자가 놀란다. 그런 일은 `Button`·`Menu`·`Tabs`가 맡는다.
- 트리거(`cherrie-select__trigger`)를 마크업에 직접 쓰지 않는다. 스크립트가 만든다.
- 꺼진 칸을 `opacity`로 흐리지 않는다.

```html
<div class="cherrie-field">
  <div class="cherrie-select-wrap" data-cherrie="select">
    <select class="cherrie-select" id="dd-sl-b"><option>역할을 고르세요</option><option>관리자</option><option>편집자</option></select>
    <i class="cherrie-icon" data-icon="caret-down"></i>
  </div>
</div>
```

## 움직임

목록은 Menu와 같다. 열림은 `duration-fast`·`scale-medium`에서, 닫힘은 `duration-quick`·`scale-tiny`로 간다. 휴대폰 시트는 BottomSheet 움직임을 따른다.

## 좁은 폭·손가락 화면

- 640px 미만 손가락 화면에서는 목록을 바닥 시트(BottomSheet)로 연다. 절반 높이로 열리고 끌어 올리면 전체가 된다. 항목은 48px(`control-lg`)이고 본문 글자 크기다. 고르면 시트가 닫히고 포커스가 트리거로 돌아온다. 이미 바닥 시트 안에 있는 칸(FilterBar 「필터」 시트 등)은 시트를 겹쳐 쌓지 않고 팝업으로 연다.
- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(밀도 역할 `control-h`)이다. `--sm` 칸은 손가락 화면과 640px 미만 화면에서 44px다(넓은 화면 32px). 거르기 줄·DataTable 도구 줄 안의 칸도 같다. 칸 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css).
- 테두리는 `control-border`다. 보조 단추·칩·토글·+N과 같은 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(`docs/foundations/color.md` 「색 — 두 층」). 마우스를 올리면 `border-hover`(3:1 이상)로 진해지고, 목록이 열린 동안에도 같은 선이다.
- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로, 고른 항목을 `SelectedItem` 윤곽으로 그린다.
