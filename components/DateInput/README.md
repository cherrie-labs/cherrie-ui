날짜를 직접 쓰거나 달력에서 고르는 한 칸짜리 입력이다.

## 언제 쓰나

- 예약일, 마감일처럼 날짜 하나를 받을 때 쓴다.

### 쓰지 않을 때

- 기간이면 `DateRangeInput`, 시각까지면 `DateTimeInput`이다.

## 마크업

```html
<div class="cherrie-field cherrie-date-input" data-cherrie="date-input" data-name="visit_date"
     data-min="2026-10-17" data-quick="today,tomorrow">
  <label class="cherrie-field__label" for="visit">예약일</label>
  <div class="cherrie-input-wrap cherrie-date-input__box" data-cherrie-part="box"><input class="cherrie-input" id="visit" placeholder="YYYY-MM-DD" required></div>
  <div class="cherrie-field__help">오늘부터 예약할 수 있습니다.</div>
</div>
```

- 속성: `data-value`, `data-min`, `data-max`, `data-format`(`iso`·`long`), `data-quick`(`today`·`tomorrow`·`yesterday`), `data-week-start`, `data-disable-weekends`, `data-today`(「오늘」·빠른 고르기의 기준일을 고정. 기본은 `Cherrie.config({ now })`·`<html data-cherrie-now>`, 그것도 없으면 기기 시계).
- 범위를 벗어난 날짜의 오류 문장은 칸의 `setCustomValidity`에도 걸린다. `data-cherrie="field-validate"` 폼은 이 오류를 알아보고 제출을 막는다. 문장은 필드 묶음의 맨 끝(도움말 아래)에 붙는다.
- 꺼짐·읽기 전용은 `input`의 `disabled`·`readonly`다.
- 폼에는 숨은 입력이 `data-name`으로 `YYYY-MM-DD`를 보낸다. 보이는 칸에는 `name`이 붙지 않는다.

## 행동

- `2026-10-17`, `2026. 10. 17.`, `2026/10/17`, `20261017`, `2026년 10월 17일`을 읽는다. 칸을 벗어나거나 Enter를 누르면 확정하고 고른 표시 꼴로 고쳐 쓴다.
- 잘못이면 값을 비우고 오류 문장을 칸 아래에 보인다. 범위 밖이면 고를 수 있는 범위를 말한다.
- 달력 단추, 아래 화살표로 팝오버가 열린다. 날을 고르면 닫히고 포커스가 칸으로 돌아온다. Esc·바깥 누르기로도 닫힌다.
- `cherrie-date-input:change`(`detail.value`)가 올라오고 숨은 입력은 `change`를 낸다.
- 명령형: `Cherrie.get(칸)`의 `getValue`·`setValue`·`setOptions`·`open`·`close`·`setDisabled`·`setReadOnly`·`validate`.
- 지우기(×)는 칸에 글자가 있으면 보인다. 잘못 친 날짜로 오류가 난 동안(값은 비었지만 글자가 남은 때)에도 보여 한 번에 비울 수 있다(2026-12-06).
- 오류 문장이 보이는 동안 같은 필드의 도움말(`cherrie-field__help`)은 숨는다. 오류 문장이 범위를 다시 말하기 때문이다. 남겨야 하는 도움말에는 `data-keep-on-error`를 단다.

## 움직임

- 팝오버는 `Popover`와 같다: `duration-fast`, `scale-medium`→1. 오류는 `distance-small`·`distance-base` 흔들림.

## 소비자가 주는 것

- 보이는 label, 도움말, 범위 값. 쉬는 날 같은 규칙은 `setOptions({ isDisabled })`로 준다.

## 해야 할 것

- 표시 꼴은 제품에서 한 가지만 쓴다. 기본은 `2026-10-17`이고, 요일이 필요하면 `long`(`2026년 10월 17일 (토)`)이다.
- 날짜에 시간대를 붙이지 않는다. 서버가 필요한 시간대로 해석한다.

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="dd-di-a">예약일</label>
  <input class="cherrie-input" id="dd-di-a" type="text" value="2026-10-17">
  <div class="cherrie-field__help">오늘부터 예약할 수 있습니다.</div>
</div>
```

## 하지 말 것

- 입력 칸을 읽기 전용으로 막고 달력만 쓰게 하지 않는다.
- 서버 검증을 이 칸의 검증으로 갈음하지 않는다.

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="dd-di-b">예약일</label>
  <input class="cherrie-input" id="dd-di-b" type="text" value="2026-10-17" readonly>
  <div class="cherrie-field__help">달력에서만 고를 수 있습니다.</div>
</div>
```

## 좁은 폭·손가락 화면

- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(밀도 역할 `control-h`), `--sm` 칸은 36px(`control-sm`)이다. 입력 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css). 달력·지우기 단추(`cherrie-btn--icon cherrie-btn--sm`)는 36px 로 보이고 누름 범위는 44px 다.
- 테두리는 `control-border`다. 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(`docs/foundations/color.md` 「색 — 두 층」). 마우스를 올렸을 때 진해지는 테두리(`border-hover`)는 마우스가 있는 화면에만 생긴다.
- 긴 표시 꼴(`data-format="long"`, 「2026년 10월 17일 (토)」)은 칸 폭이 240px 이상인 자리에 둔다. 값은 달력·지우기 단추 앞에서 멈추고, 칸이 값보다 좁으면 줄임표로 끝난다(2026-12-07).
- 390px 화면에서 달력은 칸 아래로 펼쳐지고, 자리가 모자라면 위로 뒤집힌다(00-base.css 의 떠 있는 층 규칙).
- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.
