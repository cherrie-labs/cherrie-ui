여러 개를 골라 칸 안 태그로 보이는 선택 상자. `Combobox`와 같은 목록 상자를 쓴다.

## 언제 쓰나

- 담당 팀·기술 스택처럼 후보가 많고 여러 개를 고를 때 쓴다.
- 하나만 고르면 `Combobox`, 후보 밖의 말을 받으면 `TagInput`이다.
- 후보가 대여섯 개뿐이면 `Checkbox` 묶음이 더 낫다.

## 마크업

```html
<div class="ui-field">
  <label class="ui-field__label" for="skills">기술 스택</label>
  <div class="ui-multi-select" data-ui="multi-select" data-name="skills" data-max-visible="3">
    <div class="ui-multi-select__control">
      <div class="ui-multi-select__tags">
        <input class="ui-multi-select__input" id="skills" type="text" placeholder="기술을 검색합니다">
      </div>
    </div>
    <select class="ui-multi-select__source" hidden multiple>
      <option value="ts" selected>TypeScript</option>
      <option value="py">Python</option>
    </select>
  </div>
</div>
```

- 옵션 원천과 옵션 속성(`data-icon`·`data-meta`·`optgroup`)은 `Combobox`와 같다.
- 고른 것마다 `data-name`으로 이름 붙은 숨은 `input`이 하나씩 생긴다.

## 행동

- 목록은 열어 둔 채 계속 고른다. 고르면 입력 칸이 비고, 고른 옵션에는 체크가 붙는다(`aria-selected`, `aria-multiselectable`).
- 칸을 벗어나면 앞 `data-max-visible`개(기본 3)만 보이고 나머지는 「+3」으로 줄어든다. 포커스가 들어오면 모두 펼쳐진다.
- Backspace는 입력 칸이 비었을 때 마지막 태그를 지운다. 태그의 ✕와 「모두 지우기」 단추로도 지운다.
- `data-max`: 상한에 닿으면 안 고른 항목이 꺼진다.
- `ui-multi-select:change`(`detail.values·options`)가 선택이 바뀔 때마다 나간다.
- 명령형: `Armatura.multiSelect.setOptions·setValue(el, 값 배열)·getValue·open·close·clear`.
- 키보드와 포커스는 `Combobox`와 같다. 고르고 나서도 활성 항목은 그 자리에 남는다.

## 움직임

목록은 `Menu`와 같다(열림 `duration-fast`·`scale-medium`, 닫힘 `duration-quick`·`scale-tiny`).

## 소비자가 주는 것

- 이름표와 `id`, 옵션 목록, 폼 이름(`data-name`).
- 오류는 입력 칸에 `aria-invalid="true"`와 `ui-field__error` 문장. 꺼짐은 `disabled`, 읽기 전용은 `readonly`.

## 해야 할 것

- 태그 글자는 짧게 둔다. 길면 줄임표로 잘린다.
- 상한이 있으면 도움말에 숫자를 적는다.

## 하지 말 것

- 선택 수가 한두 개로 정해져 있으면 쓰지 않는다.
- 태그 안에 다른 동작 단추를 넣지 않는다. 태그에는 지우기 단추뿐이다.
- 「+3」을 눌러서 펼치는 동작으로 만들지 않는다. 포커스가 들어오면 이미 펼쳐진다.
