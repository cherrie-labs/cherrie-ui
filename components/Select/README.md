정해진 목록에서 하나를 고르는 칸. 기본 `select`를 쓰고 화살표만 그린다.

## 언제 쓰나

- 선택지가 대략 다섯 개 이상이고 한 가지만 고를 때 쓴다.
- 선택지가 둘에서 넷이고 한눈에 비교해야 하면 `Radio`가 낫다.
- 목록에서 여럿을 고르거나 검색이 필요하면 별도 컴포넌트를 쓴다.

## 마크업

```html
<div class="ui-field">
  <label class="ui-field__label" for="role">역할</label>
  <div class="ui-select-wrap">
    <select class="ui-select" id="role">
      <option>관리자</option>
      <option selected>편집자</option>
    </select>
    <i class="ui-icon" data-icon="caret-down"></i>
  </div>
</div>
```

- 화살표 SVG는 `ui-select-wrap` 안에서 `select` 뒤에 둔다. 클릭은 `select`가 받는다.
- 이름·도움말·오류는 `TextField`와 같은 `ui-field` 틀이다.
- 작은 칸은 `ui-select--sm`이다.

## 소비자가 주는 것

- 보이는 label과 `for`·`id` 연결.
- `option` 목록. 아직 고르지 않았다면 첫 `option`에 「선택해 주세요」를 둔다.
- 오류는 `aria-invalid="true"`, 도움말·오류의 `id`는 `aria-describedby`로 잇는다.
- 꺼짐은 `disabled`다.

## 해야 할 것

- 선택지 글자는 사용자가 아는 이름으로 쓴다.
- 필수인데 고르지 않았다면 오류 문장으로 고르라고 말한다(「공개 범위를 골라 주세요.」).
- 꺼진 이유를 도움말로 적는다.

## 하지 말 것

- label 없이 쓰지 않는다.
- 동작을 일으키는 용도로 쓰지 않는다. 고르자마자 화면이 바뀌면 사용자가 놀란다. 그런 일은 `Button`이나 `Tabs`가 맡는다.
- 화살표 SVG에 `aria-hidden="true"`를 빼먹지 않는다.
- 꺼진 칸을 `opacity`로 흐리지 않는다.

## 좁은 폭·손가락 화면

- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(`control-md`)이다. `--sm` 칸은 손가락 화면과 600px 미만 화면에서 44px다(넓은 화면 32px). 거르기 줄·DataTable 도구 줄 안의 칸도 같다. 입력 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css).
- 테두리는 `control-border`다. 보조 단추·칩·토글·+N·분할 선택 틀과 같은 선이다. 칸 바탕과 3:1 이상이라 390px 화면에서도 칸 경계가 보인다. 마우스를 올렸을 때 진해지는 테두리(`border-hover`)는 마우스가 있는 화면에만 생긴다.
- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.
