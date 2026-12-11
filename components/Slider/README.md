범위 입력. 네이티브 `input type="range"`를 꾸민 것으로, 끌어서 숫자 값을 고른다.

## 언제 쓰나

- 볼륨·가격 범위처럼 연속된 값에서 대략 맞는 위치를 고를 때 쓴다.

### 쓰지 않을 때

- 정확한 숫자가 필요하면 `TextField`를 쓴다.

## 마크업

```html
<div class="cherrie-slider" data-cherrie="slider" data-unit="원" data-format="comma">
  <div class="cherrie-slider__head">
    <label class="cherrie-slider__label" for="price">최대 가격</label>
    <output class="cherrie-slider__value" for="price">20,000원</output>
  </div>
  <input class="cherrie-slider__input" id="price" type="range" min="1000" max="50000" step="1000" value="20000">
  <div class="cherrie-slider__scale"><span>1,000원</span><span>50,000원</span></div>
</div>
```

## 행동

- `data-cherrie="slider"`는 `.cherrie-slider`에 단다. 끄는 동안 채운 부분(`--_p`, 0~1)과 `output` 글자를 갱신한다.
- `data-unit`은 값 뒤에 붙일 단위, `data-format="comma"`는 천 단위 쉼표다.
- 명령형: `Cherrie.get(뿌리).set(값)`(`setValue(값)`도 같다), 값은 `Cherrie.get(뿌리).getValue()`로 읽는다. 브라우저 범위 칸처럼 범위 안으로 당기고 `step`에 맞춘다(`step="1000"`에 21500 → 22,000).
- 키보드는 네이티브 그대로다. 화살표 키·Home·End·PageUp·PageDown이 먹는다.
- 채운 트랙은 `check-fill`(선택 표시와 같은 잉크), 빈 트랙은 `control-track`, 손잡이는 `control-knob`(흰색) + `check-border` 윤곽이다. 현재값(`cherrie-slider__value`)은 아래 최소·최대와 같은 본문 글꼴 + `tabular-nums`다(2026-12-06).

## 움직임

- 누르는 동안 손잡이가 `scale(1.1)`로 커지고 테두리가 `check-fill`이 된다. `duration-quick`, `ease-smooth-out`.

## 소비자가 주는 것

- `min`·`max`·`step`·`value`와 보이는 `label`(`for`로 잇는다).
- 단위와 형식, 최소·최대 눈금 글자.
- 꺼짐은 `disabled`.

## 해야 할 것

- 현재 값을 `output`으로 늘 보인다.
- 눈금 글자는 최소·최대를 같은 단위로 쓴다.
- 포커스 링(손잡이 바깥 2px)을 그대로 둔다.

```html
<div class="cherrie-slider" style="inline-size: min(100%, 240px)">
  <div class="cherrie-slider__head">
    <label class="cherrie-slider__label" for="dd-sd-a">최대 가격</label>
    <output class="cherrie-slider__value" for="dd-sd-a">20,000원</output>
  </div>
  <input class="cherrie-slider__input" id="dd-sd-a" type="range" min="1000" max="50000" step="1000" value="20000">
  <div class="cherrie-slider__scale"><span>1,000원</span><span>50,000원</span></div>
</div>
```

## 하지 말 것

- 값 하나를 정확히 입력해야 하는 곳에 슬라이더만 두지 않는다.
- 트랙이나 손잡이를 `div`로 새로 그리지 않는다. 키보드와 낭독기 지원이 사라진다.

```html
<div class="cherrie-slider" style="inline-size: min(100%, 240px)">
  <div class="cherrie-slider__head"><label class="cherrie-slider__label" for="dd-sd-b">사업자 등록 번호 끝자리</label></div>
  <input class="cherrie-slider__input" id="dd-sd-b" type="range" min="0" max="99999" value="41234">
</div>
```

## 좁은 폭·손가락 화면

- 손잡이는 18px, 입력 높이도 18px 이라 손가락으로 잡기에는 작다. 390px 화면에서는 값 칸(NumberInput)을 함께 두어 정확한 값을 넣을 수 있게 한다.
- 손잡이 테두리는 `check-border`(바탕과 3:1 이상)다. 움직임 줄이기 설정에서는 누를 때 손잡이가 커지지 않는다.
- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.
