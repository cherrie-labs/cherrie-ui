여러 개를 골라 칸 안 태그로 보이는 선택 상자. `Combobox`와 같은 목록 상자를 쓴다.

## 언제 쓰나

- 담당 팀·기술 스택처럼 후보가 많고 여러 개를 고를 때 쓴다.

### 쓰지 않을 때

- 하나만 고르면 `Combobox`, 후보 밖의 말을 받으면 `TagInput`이다.
- 후보가 대여섯 개뿐이면 `Checkbox` 묶음이 더 낫다.

## 마크업

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="skills">기술 스택</label>
  <div class="cherrie-multi-select" data-cherrie="multi-select" data-name="skills" data-max-visible="3">
    <div class="cherrie-multi-select__control">
      <div class="cherrie-multi-select__tags">
        <input class="cherrie-multi-select__input" id="skills" type="text" placeholder="기술을 검색합니다">
      </div>
    </div>
    <select class="cherrie-multi-select__source" hidden multiple>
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
- `cherrie-multi-select:change`(`detail.values·options`)가 선택이 바뀔 때마다 나간다.
- 명령형: `Cherrie.get(칸)`의 `setOptions(목록)`·`setValue(값 배열)`·`getValue()`·`open()`·`close()`·`clear()`.
- 키보드와 포커스는 `Combobox`와 같다. 고르고 나서도 활성 항목은 그 자리에 남는다.

## 움직임

목록은 `Menu`와 같다(열림 `duration-fast`·`scale-medium`, 닫힘 `duration-quick`·`scale-tiny`).

## 소비자가 주는 것

- 이름표와 `id`, 옵션 목록, 폼 이름(`data-name`).
- 오류는 입력 칸에 `aria-invalid="true"`와 `cherrie-field__error` 문장. 꺼짐은 `disabled`, 읽기 전용은 `readonly`. 두 상태 모두 칸은 `control-disabled` 바탕이고, 칸 안 태그는 바탕을 지우지 않고 흰 면(`surface`)으로 띄운다.

## 해야 할 것

- 상한이 있으면 도움말에 숫자를 적는다.
- 태그 글자는 짧게 둔다. 길면 줄임표로 잘린다.

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="dd-ms-a">기술 스택</label>
  <div class="cherrie-multi-select" data-cherrie="multi-select" data-name="skills" data-max="3">
    <div class="cherrie-multi-select__control">
      <div class="cherrie-multi-select__tags">
        <input class="cherrie-multi-select__input" id="dd-ms-a" type="text" placeholder="기술을 검색합니다">
      </div>
    </div>
    <select class="cherrie-multi-select__source" hidden multiple>
      <option value="ts" selected>TypeScript</option>
      <option value="py" selected>Python</option>
      <option value="go">Go</option>
    </select>
  </div>
  <div class="cherrie-field__help">세 개까지 고를 수 있습니다.</div>
</div>
```

## 하지 말 것

- 선택 수가 한두 개로 정해져 있으면 쓰지 않는다.
- 태그 안에 다른 동작 단추를 넣지 않는다. 태그에는 지우기 단추뿐이다.
- 「+3」을 눌러서 펼치는 동작으로 만들지 않는다. 포커스가 들어오면 이미 펼쳐진다.

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="dd-ms-b">성별</label>
  <div class="cherrie-multi-select" data-cherrie="multi-select" data-name="gender">
    <div class="cherrie-multi-select__control">
      <div class="cherrie-multi-select__tags">
        <input class="cherrie-multi-select__input" id="dd-ms-b" type="text">
      </div>
    </div>
    <select class="cherrie-multi-select__source" hidden multiple>
      <option value="f" selected>여성</option>
      <option value="m">남성</option>
    </select>
  </div>
</div>
```

## 좁은 폭·손가락 화면

- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(밀도 역할 `control-h`), `--sm` 칸은 36px(`control-sm`)이다. 입력 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css).
- 거르기 줄(`FilterBar`) 안에서는 칸 틀이 `control-sm` 높이와 13px(`body-sm`) 글자를 지킨다. 칸에서 나가 있을 때는 앞 몇 개만 보이고 나머지가 「+N」으로 줄어 한 줄이다.
- 테두리는 `control-border`다. 보조 단추·칩·토글·+N과 같은 선이다. 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(`docs/foundations/color.md` 「색 — 두 층」). 마우스를 올렸을 때 진해지는 테두리(`border-hover`)는 마우스가 있는 화면에만 생긴다.
- 칸에서 나가면 앞 몇 개만 보이고 나머지는 「+3」으로 줄어든다. 390px 화면에서도 칸이 한 줄 높이를 지킨다.
- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.
