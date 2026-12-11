토글 단추를 묶어 여러 개를 켜거나 하나만 켜게 하는 묶음. 체크 성격과 라디오 성격 두 모드가 있다.

## 언제 쓰나

- 여럿을 동시에 켤 수 있는 보기 옵션: 보이는 열, 필터 조건. `data-mode="multiple"`이다.
- 서로 배타적인 선택: 글자 정렬, 보기 방식. `data-mode="single"`이고 `radiogroup`이 된다.
- 서식 도구 막대처럼 다른 단추와 한 줄에 놓이면 `Toolbar` 안에 넣는다.

### 쓰지 않을 때

- 선택지가 글자 몇 개이고 값을 고르는 칸이면 `SegmentedControl`이 더 어울린다. ToggleGroup은 아이콘 단추나 도구 막대 안 묶음에 맞다.

## 마크업

```html
<div class="cherrie-toggle-group" data-cherrie="toggle-group" data-mode="single" aria-label="글자 정렬">
  <button type="button" class="cherrie-toggle-button cherrie-toggle-button--icon" data-cherrie="toggle-button" data-value="left" aria-checked="true" aria-label="왼쪽 정렬">
    <i class="cherrie-icon" data-icon="text-align-left"></i>
  </button>
  <button type="button" class="cherrie-toggle-button cherrie-toggle-button--icon" data-cherrie="toggle-button" data-value="center" aria-checked="false" aria-label="가운데 정렬">…</button>
</div>
```

- `multiple`이면 단추는 `aria-pressed`, `single`이면 `aria-checked`를 쓴다. 역할(`group`·`radiogroup`, `radio`)은 스크립트가 단다.
- `cherrie-toggle-group--outline`은 묶음 전체를 `control-border` 테두리 상자로 감싼다. 누르는 요소의 테두리는 모두 이 선 하나라(입력 칸·보조 단추·칩·+N) 한 줄에 놓여도 선 색이 섞이지 않는다.

## 행동

- 바뀔 때마다 `cherrie-toggle-group:change`가 오른다. `detail.value`는 `multiple`이면 켜진 `data-value`의 배열, `single`이면 하나의 값이다.
- 명령형: `Cherrie.get(뿌리).value()`(`single`은 문자열 또는 `null`, `multiple`은 배열) · `Cherrie.get(뿌리).set(값 또는 배열)`.
- 키보드는 roving tabindex다. 묶음에서 Tab 정지점은 하나이고, 방향키·Home·End로 옮긴다. `single`은 옮기면서 바로 고르고, `multiple`은 옮기기만 하고 Space·Enter로 켠다.
- `single`은 켜진 것을 다시 눌러도 꺼지지 않는다. 하나는 늘 켜져 있다.
- `Toolbar` 안에서는 이동을 도구 막대가 맡는다.

## 움직임

- 켜짐 색 전환은 `duration-quick`, `ease-smooth-out`이다. 켜진 단추의 아이콘은 ToggleButton과 같은 규칙을 따른다. 별·하트·종 같은 모양 아이콘만 `fill` 굵기가 되고, 글자·정렬 아이콘은 `regular`로 남는다.

## 소비자가 주는 것

- 묶음의 이름(`aria-label`)과 단추마다 `data-value`.
- 시작 상태. `single`은 하나를 켜 둔다.
- 값이 바뀌었을 때 할 일.

## 해야 할 것

- 단추 사이 간격은 `gap`이 준다. 묶음 안에 margin을 따로 주지 않는다.
- 아이콘 단추에는 모두 `aria-label`을 단다.

```html
<div class="cherrie-toggle-group" role="radiogroup" aria-label="글자 정렬">
  <button type="button" class="cherrie-toggle-button cherrie-toggle-button--icon" data-cherrie="toggle-button" role="radio" aria-checked="true" aria-label="왼쪽 정렬"><i class="cherrie-icon" data-icon="text-align-left"></i></button>
  <button type="button" class="cherrie-toggle-button cherrie-toggle-button--icon" data-cherrie="toggle-button" role="radio" aria-checked="false" aria-label="가운데 정렬"><i class="cherrie-icon" data-icon="text-align-center"></i></button>
  <button type="button" class="cherrie-toggle-button cherrie-toggle-button--icon" data-cherrie="toggle-button" role="radio" aria-checked="false" aria-label="오른쪽 정렬"><i class="cherrie-icon" data-icon="text-align-right"></i></button>
</div>
```

## 하지 말 것

- 서로 영향을 주는 선택지를 `multiple`로 만들지 않는다.
- 단추가 여섯을 넘으면 `Select`나 `Menu`로 바꾼다.

```html
<div class="cherrie-toggle-group" role="radiogroup" aria-label="글자 정렬">
  <button type="button" class="cherrie-toggle-button cherrie-toggle-button--icon" data-cherrie="toggle-button" role="radio" aria-checked="true" aria-label="왼쪽 정렬" style="margin-inline-end: 12px"><i class="cherrie-icon" data-icon="text-align-left"></i></button>
  <button type="button" class="cherrie-toggle-button cherrie-toggle-button--icon" data-cherrie="toggle-button" role="radio" aria-checked="false" aria-label="가운데 정렬" style="margin-inline-end: 12px"><i class="cherrie-icon" data-icon="text-align-center"></i></button>
  <button type="button" class="cherrie-toggle-button cherrie-toggle-button--icon" data-cherrie="toggle-button" role="radio" aria-checked="false" aria-label="오른쪽 정렬" style="margin-inline-end: 12px"><i class="cherrie-icon" data-icon="text-align-right"></i></button>
</div>
```

## 좁은 폭·손가락 화면

- 손가락 화면(`pointer: coarse`)에서 안의 토글은 44px(밀도 역할 `control-h`)이다. 390px 화면에서 넘치면 줄바꿈된다(`flex-wrap`).
- 토글마다 누르는 동안 97%로 줄어든다(ToggleButton 참고).
- 고대비 모드(`forced-colors: active`)에서 고른 토글은 `SelectedItem` 윤곽이다.
