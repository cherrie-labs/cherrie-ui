값 하나를 고르는 알약 선택 칸. 고른 칸으로 흰 알약이 미끄러진다.

## 언제 쓰나

- 두세 개 안에서 값을 고를 때: 월간·연간, 목록·바둑판, 공개 범위. `radiogroup`이다.
- 같은 자리에서 보는 내용을 바꾸는 일은 `Tabs`의 분할 단추(`ui-tabs--segmented`)다. 탭은 아래의 패널을 바꾸고, SegmentedControl은 **값**을 바꾼다. 폼이나 필터 줄에 놓이면 이쪽이다.
- 선택지가 넷을 넘거나 글자가 길면 `Select`나 `Radio`로 간다.
- 켜고 끄는 선택지 둘이면 `Switch`나 `ToggleButton`이 맞다.

## 마크업

```html
<div class="ui-segmented" data-ui="segmented" role="radiogroup" aria-label="청구 주기">
  <span class="ui-segmented__thumb" aria-hidden="true"></span>
  <label class="ui-segmented__item">
    <input class="ui-segmented__input" type="radio" name="cycle" value="month" checked><span>월간</span>
  </label>
  <label class="ui-segmented__item">
    <input class="ui-segmented__input" type="radio" name="cycle" value="year"><span>연간</span>
  </label>
</div>
```

- 아이콘만: 라벨에 `ui-segmented__item--icon`, 이름은 `input`의 `aria-label`. 아이콘과 글자를 같이 넣어도 된다.
- 크기: 기본(`control-md`) · `ui-segmented--sm`(`control-sm`). 한 줄을 채우려면 `ui-segmented--block`.
- 칸은 모두 같은 폭이다(가장 긴 칸 기준). 알약이 `translate`만으로 움직이기 때문이다.
- 알약 바탕은 `control-selected`다. 밝은 테마에서는 흰색, 어두운 테마에서는 틀(`surface-sunken`)보다 밝은 `neutral-700`이라 어느 테마에서나 고른 칸이 틀과 갈린다.

## 행동

- 실제 `radio` 입력이라 방향키 이동·Tab 한 번 정지·폼 제출이 브라우저 그대로다.
- 바뀌면 `ui-segmented:change`(`detail.value`)가 오른다. 일반 `change`도 그대로 오른다.
- 명령형: `Armatura.segmented.value(el)` · `.set(el, 값)`.

## 움직임

- 알약이 고른 칸으로 미끄러진다: `duration-fast`, `ease-smooth-out`(transitions.dev의 탭 이동). 처음 자리는 움직임 없이 잡는다.

## 소비자가 주는 것

- 그룹 이름(`aria-label`)과 `name`·`value`.
- 시작 선택(`checked`). 늘 하나는 골라져 있어야 한다.
- 선택이 바뀌었을 때 화면이 할 일.

## 해야 할 것

- 칸 글자는 한두 낱말로 짧게 쓴다.
- 아이콘만 쓸 때는 `aria-label`을 단다.

## 하지 말 것

- 칸마다 내용 패널을 달지 않는다. 그건 `Tabs`다.
- 아무것도 고르지 않은 상태를 만들지 않는다.
- 알약을 `width`로 움직이는 코드를 더하지 않는다.

## 좁은 폭과 넘침

- 칸은 글자 폭 + 같은 좌우 여백이다. 같은 폭이 필요하면 `--block`(칸 폭이 같고 전체 폭)을 쓴다.
- 칸이 넘치면 마지막 칸 뒤에 여백이 생기고, 더 있는 쪽 끝이 흐려진다(`data-overflow-start`·`data-overflow-end`, 코어 스크립트가 잰다).

## 좁은 폭·손가락 화면

- 칸 높이는 `control-md`보다 4px 낮아 손가락 화면(`pointer: coarse`)에서 40px, `--sm`은 32px 이다.
- 누르는 칸은 97%(`scale-medium`)로 줄어든다. 움직임 줄이기 설정에서는 줄지 않고, 흰 알약도 미끄러지지 않고 바로 옮겨 간다.
- 칸 글자의 hover 색은 마우스가 있는 화면에만 생긴다.
- 고대비 모드(`forced-colors: active`)에서 고른 칸은 `SelectedItem` 윤곽, 포커스는 `Highlight` 윤곽이다.
