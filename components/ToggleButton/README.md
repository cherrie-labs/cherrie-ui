켜고 끄는 단추. 굵게·즐겨찾기처럼 눌러 두면 그 상태가 남는 동작에 쓴다.

## 언제 쓰나

- 눌러 두면 켜진 채로 남는 동작: 굵게, 알림 받기, 즐겨찾기, 초안만 보기.

### 쓰지 않을 때

- 누를 때마다 무슨 일이 한 번 일어나는 동작은 `Button`이다. 켜짐이 화면에 남지 않는다.
- 설정을 켜고 끄고 저장은 따로 하는 폼이면 `Switch`가 맞다. ToggleButton은 도구 막대나 필터처럼 바로 보이는 자리에 둔다.
- 여럿을 묶어 하나만 켜야 하면 `ToggleGroup`, 값을 고르는 칸이면 `SegmentedControl`이다.

## 마크업

```html
<button type="button" class="cherrie-toggle-button" data-cherrie="toggle-button" aria-pressed="false">
  <i class="cherrie-icon" data-icon="star"></i>즐겨찾기
</button>

<button type="button" class="cherrie-toggle-button cherrie-toggle-button--icon" data-cherrie="toggle-button" aria-pressed="false" aria-label="굵게">
  <i class="cherrie-icon" data-icon="text-b"></i>
</button>
```

- 변형: 기본(투명) · `cherrie-toggle-button--outline`(`control-border` 테두리). 크기: 기본(밀도 역할 `control-h`. `compact` 32 · `regular`·`spacious` 40) · `cherrie-toggle-button--sm`(`control-sm`). 글자 없는 정사각은 `cherrie-toggle-button--icon`.
- 켜짐은 `accent-soft` 바탕에 `accent-text` 글자다.
- 줄 맨 앞의 기본(투명) 토글에는 `cherrie-flush-start`를 단다. 아이콘·글자 앞의 안쪽 여백과 투명한 1px 테두리만큼 음수 여백을 줘, 꺼져 있을 때 보이는 시작이 위 글과 같은 선에 선다(`Button`의 같은 규칙). 켜져서 바탕이 생겨도 여백은 그대로라 누를 때 줄이 움직이지 않는다. 테두리 변형(`--outline`)은 테두리가 곧 시작이라 0이다.

## 행동

- `data-cherrie="toggle-button"`을 단 `cherrie-toggle-button`에 붙는다. 누르면 `aria-pressed`가 뒤집히고, 바뀐 값은 `cherrie-toggle-button:change` 이벤트(`detail.pressed`)로 알린다.
- 켜지면 모양 아이콘(`star`·`heart`·`bell`·`eye`·`lock-simple`, 이 다섯 개가 목록이다)만 `fill` 굵기로 바뀌고, 꺼지면 `regular`로 돌아온다. 디자인 스크립트가 `aria-pressed`를 읽고 `Cherrie.icon`으로 다시 그린다. 글자·정렬 아이콘(`text-b`·`text-italic`·`text-align-left` …)은 켜져도 `regular`다. 이 아이콘의 `fill` 굵기는 속이 찬 네모라 무슨 단추인지 알아볼 수 없기 때문이다. 켜짐은 `accent-soft` 바탕이 보여 준다. 목록 밖 아이콘을 채우려면 아이콘에 `data-fill-on`을 달고, 목록 안 아이콘을 채우지 않으려면 `data-fill-on="false"`를 단다.
- 명령형: `Cherrie.get(단추).set(true)` · `.toggle()` · `.isOn()`. 단추 자신이 뿌리다.
- 키보드는 단추 그대로다. Tab으로 오고 Space·Enter로 켜고 끈다.

## 움직임

- 바탕·테두리·글자 색 전환은 `duration-quick`, `ease-smooth-out`이다. 아이콘은 굵기만 바뀌고 움직이지 않는다.

## 소비자가 주는 것

- 시작 상태: `aria-pressed="true|false"`. 이 속성이 없으면 붙지 않는다.
- 글자 없는 단추의 이름(`aria-label`). 이름은 켜짐과 상관없이 같게 둔다(「굵게」). 「굵게 켜기」로 바꾸지 않는다.
- 켜졌을 때 실제로 일어날 일(서식 적용, 필터 적용). `cherrie-toggle-button:change`를 받아 처리한다.

## 해야 할 것

- 켜짐과 꺼짐이 아이콘 굵기와 바탕으로 함께 달라 보이게 둔다. 색만으로 알리지 않는다.
- 도구 막대에서는 `cherrie-toggle-button--sm`과 아이콘 단추를 쓴다.

```html
<div class="cherrie-cluster cherrie-cluster--8">
  <button type="button" class="cherrie-toggle-button" data-cherrie="toggle-button" aria-pressed="false"><i class="cherrie-icon" data-icon="star"></i>즐겨찾기</button>
  <button type="button" class="cherrie-toggle-button" data-cherrie="toggle-button" aria-pressed="true"><i class="cherrie-icon" data-icon="star" data-weight="fill"></i>즐겨찾기</button>
</div>
```

## 하지 말 것

- 글자를 켜짐에 따라 바꾸지 않는다(「켜기」↔「끄기」). `aria-pressed`가 이미 뜻을 말한다.
- 한 번 누르고 끝나는 동작에 쓰지 않는다.
- 꺼짐을 `opacity`로 만들지 않는다. `disabled`는 바탕 없이 `text-disabled` 글자만 입힌다. 회색 바탕을 두면 켜짐(`accent-soft`)과 같은 회색이라 꺼진 칸이 켜진 칸처럼 보인다. 테두리 변형은 테두리를 옅은 `border`로 낮춰 칸 모양을 남긴다. 켜진 채 꺼진 단추는 켜짐 바탕(`accent-soft`)을 남기고 글자만 `text-disabled`로 낮춘다(테두리 변형은 `border-strong`). 바탕까지 지우면 켜진 꺼진 단추와 꺼진 꺼진 단추가 같아 보여 지금 값을 알 수 없다.

```html
<div class="cherrie-cluster cherrie-cluster--8">
  <button type="button" class="cherrie-toggle-button" data-cherrie="toggle-button" aria-pressed="false"><i class="cherrie-icon" data-icon="star"></i>즐겨찾기 켜기</button>
  <button type="button" class="cherrie-toggle-button" data-cherrie="toggle-button" aria-pressed="true"><i class="cherrie-icon" data-icon="star" data-weight="fill"></i>즐겨찾기 끄기</button>
</div>
```

## 좁은 폭·손가락 화면

- 손가락 화면(`pointer: coarse`)에서 기본은 44px(밀도 역할 `control-h`), `--sm`은 36px 이다. 도구 줄(`FilterBar`·DataTable 도구 줄) 안에서는 손가락 화면과 640px 미만 화면에서 44px다.
- `--outline` 테두리는 `control-border`다. 입력 칸·보조 단추·칩·+N과 같은 선이다.
- 누르는 동안 97%(`scale-medium`)로 줄어든다. 꺼진 토글은 줄지 않고, 움직임 줄이기 설정에서도 줄지 않는다.
- hover 바탕은 마우스가 있는 화면에만 생긴다.
- 고대비 모드(`forced-colors: active`)에서 눌린 토글(`aria-pressed`·`aria-checked`)은 `SelectedItem` 윤곽, 꺼진 토글은 `GrayText`다.
