여럿을 켜고 끄는 상자. 켜짐·꺼짐·일부 선택이 있고 묶음(`fieldset`)으로도 쓴다.

## 언제 쓰나

- 서로 독립적인 항목을 각각 켜고 끌 때 쓴다(알림 받을 곳).
- 약관 동의처럼 하나를 켜는 일도 여기서 맡는다.
- 상위 상자 하나가 아래 항목들의 일부만 켜졌음을 보일 때 일부 선택을 쓴다.

### 쓰지 않을 때

- 하나만 고르는 목록은 `Radio`, 누르자마자 적용되는 켜기·끄기는 `Switch`다.

## 마크업

```html
<label class="cherrie-check">
  <input type="checkbox" checked>
  <span class="cherrie-check__box">
    <svg class="cherrie-check__tick" viewBox="0 0 24 24" aria-hidden="true">…체크…</svg>
    <svg class="cherrie-check__dash" viewBox="0 0 24 24" aria-hidden="true">…가로선…</svg>
  </span>
  <span>이메일</span>
</label>

<fieldset class="cherrie-choice-group">
  <legend>알림 받을 곳</legend>
  …
</fieldset>
```

- 일부 선택은 속성이 없다. 스크립트로 `input.indeterminate = true`를 준다.
- 설명이 붙으면 글자를 `cherrie-check__text`로 감싸고 그 안에 본문과 `cherrie-check__desc`를 둔다.
- 묶음은 `fieldset.cherrie-choice-group` + `legend`다.

## 행동

- 스크립트는 없다. 누르면 브라우저가 `checked`를 바꾸고 CSS가 모양을 따라간다.
- 상위·하위 연동이 필요하면 하위 상태를 세어 상위의 `checked`·`indeterminate`를 제품이 정한다(미리보기 참고).
- 고른 상자는 잉크 짝이다: 바탕 `check-fill`, 체크 선 `check-mark`. `accent`를 쓰지 않으므로 consumer 프리셋(`data-preset="consumer"`)에서도 체리가 아니라 검정(어두운 테마는 흰 상자에 검은 체크)이다. hover는 `check-fill`을 바탕과 86%로 섞는다.
- 빈 상자·빈 원은 속이 비어 있고(`transparent`) 윤곽은 `check-border`(바탕 대비 3:1)다. 어두운 테마에서도 꺼진 것으로 읽히지 않는다(2026-12-06).
- 체크박스 한 개 바로 뒤의 오류(`.cherrie-check + .cherrie-field__error`)는 묶음 간격을 되돌려 상자 바로 아래(`space-4`)에 붙고, 글 시작선(상자 18px + `space-8`)에 맞춘다. 되돌리는 간격은 `cherrie-form-layout` 24px, `cherrie-form-layout__group`·`cherrie-stack--16` 16px, `cherrie-choice-group` 8px이다.

## 움직임

- 상자 채움: 바탕·테두리색이 `duration-quick`.
- 체크 선 그리기: `stroke-dasharray`·`stroke-dashoffset`으로 `duration-medium`, `ease-smooth-out`. 가로선(일부 선택)도 같다.
- 해제: 선이 `duration-quick`에 걷힌다.

## 소비자가 주는 것

- 항목 글자. label 안에 둔다.
- 켜짐 `checked`, 꺼짐 `disabled`, 오류 `aria-invalid="true"`.
- 일부 선택 상태에서는 `indeterminate`를 직접 켜고 끈다.
- 묶음의 이름(`legend`).

## 해야 할 것

- 항목 글자 어디를 눌러도 켜지게 `label`로 감싼다.
- 관련 항목이 둘 이상이면 `fieldset`과 `legend`로 묶는다.
- 꺼져서 바꿀 수 없는 항목은 이유를 설명 글로 적는다(「보안 알림 (끌 수 없음)」).
- 켜짐·꺼짐은 상자 안 표시(체크·가로선)도 함께 달라진다. 색만으로 말하지 않는다.

```html
<label class="cherrie-check">
  <input type="checkbox" checked>
  <span class="cherrie-check__box"><svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></span>
  <span>이메일로 알림 받기</span>
</label>
```

## 하지 말 것

- label 없이 상자만 두지 않는다.
- 하나만 고르는 목록에 쓰지 않는다.
- 꺼짐을 `opacity`로 흐리지 않는다.
- 상자 크기(18px)를 늘려 맞추지 않는다. 누를 면은 label 전체가 넓혀 준다.

```html
<div class="cherrie-cluster cherrie-cluster--8">
  <input type="checkbox" checked aria-label="이메일로 알림 받기">
  <span>이메일로 알림 받기</span>
</div>
```

## 좁은 폭·손가락 화면

- 상자는 18px 이지만 누름 범위는 `label` 전체다. 390px 화면에서도 글자까지 한 줄로 누를 수 있게 라벨을 상자와 함께 `cherrie-check`로 감싼다.
- 손가락 화면(`pointer: coarse`)과 640px 미만 폭에서 묶음(`cherrie-choice-group`) 안 선택지는 한 줄 높이가 44px 이다. 글자 위아래에 `space-10`을 두고 항목끼리 붙인다(2026-12-07). 데스크톱 간격(32px) 그대로면 옆 항목을 잘못 누르기 쉽다.
- 상자 테두리는 `check-border`(바탕과 3:1 이상)다. hover 때 진해지는 테두리는 마우스가 있는 화면에만 생긴다.
- 고대비 모드(`forced-colors: active`)에서 상자 테두리는 `CanvasText`, 켜진 상자는 `Highlight` 면에 `HighlightText` 표시, 꺼진 상자는 `GrayText`다. 바탕색이 사라져도 켜짐을 읽을 수 있다.
