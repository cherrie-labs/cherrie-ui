여럿 중 하나를 고르는 동그라미 묶음. 같은 `name`으로 묶인 것 중 하나만 켜진다.

## 언제 쓰나

- 선택지가 둘에서 넷쯤이고 한 가지만 고르며, 선택지를 한눈에 비교해야 할 때 쓴다.

### 쓰지 않을 때

- 선택지가 많으면 `Select`를 쓴다.
- 독립된 여러 항목을 켜는 일은 `Checkbox`다.

## 마크업

```html
<fieldset class="cherrie-choice-group">
  <legend>결제 주기</legend>
  <label class="cherrie-radio">
    <input type="radio" name="cycle" checked>
    <span class="cherrie-radio__dot"></span>
    <span>월간</span>
  </label>
  <label class="cherrie-radio">
    <input type="radio" name="cycle">
    <span class="cherrie-radio__dot"></span>
    <span>연간</span>
  </label>
</fieldset>
```

- 설명이 붙으면 글자를 `cherrie-check__text`로 감싸고 `cherrie-check__desc`를 둔다.
- 간격은 `cherrie-choice-group`의 `gap`이 준다.

## 소비자가 주는 것

- 묶음의 이름(`legend`)과 항목 글자.
- 같은 묶음 항목에 같은 `name`, 항목마다 다른 `value`.
- 처음 고른 항목의 `checked`. 항상 하나는 켜 둔다.
- 못 고르는 항목은 `disabled`다.

## 해야 할 것

- 묶음마다 `fieldset`과 `legend`를 둔다.
- 기본값이 있으면 미리 켜 둔다. 켜진 것을 끄는 방법은 없기 때문이다.
- 꺼진 항목에는 왜 못 고르는지 글자로 적는다(「분기 (준비 중)」).

```html
<fieldset class="cherrie-choice-group">
  <legend>결제 주기</legend>
  <label class="cherrie-radio"><input type="radio" name="dd-rd-a" checked><span class="cherrie-radio__dot"></span><span>월간</span></label>
  <label class="cherrie-radio"><input type="radio" name="dd-rd-a"><span class="cherrie-radio__dot"></span><span>연간</span></label>
</fieldset>
```

## 하지 말 것

- 항목 하나만 두지 않는다. 하나를 켜고 끄려면 `Checkbox`나 `Switch`다.
- 고르면 바로 화면이 바뀌는 용도로 쓰지 않는다.
- 꺼짐을 `opacity`로 흐리지 않는다.
- 선택된 항목을 색 하나로만 알리지 않는다. 안쪽 점이 함께 나타난다.

```html
<label class="cherrie-radio"><input type="radio" name="dd-rd-b" checked><span class="cherrie-radio__dot"></span><span>이용 약관에 동의합니다</span></label>
```

## 좁은 폭·손가락 화면

- 점은 18px 이지만 누름 범위는 `label` 전체다. 390px 화면에서 선택지는 세로로 쌓는다(`cherrie-choice-group`).
- 손가락 화면(`pointer: coarse`)과 640px 미만 폭에서 묶음(`cherrie-choice-group`) 안 선택지는 한 줄 높이가 44px 이다. 글자 위아래에 `space-10`을 두고 항목끼리 붙인다(2026-12-07). 데스크톱 간격(32px) 그대로면 옆 항목을 잘못 누르기 쉽다.
- 고른 원은 잉크 짝이다: 바탕 `check-fill`, 가운데 점 `check-mark`. consumer 프리셋에서도 체리가 아니다. hover는 `check-fill` 86% 섞음이다.
- 테두리는 `check-border`(바탕과 3:1 이상)다. hover 때 진해지는 테두리는 마우스가 있는 화면에만 생긴다.
- 고대비 모드(`forced-colors: active`)에서 테두리는 `CanvasText`, 고른 점은 `Highlight` 면에 `HighlightText` 가운데 점이다.
