날짜 칸과 시각 칸을 한 줄로 묶고, 어느 시간대인지 아래에 보이는 입력이다.

## 언제 쓰나

- 회의 시작, 예약 시각처럼 시점을 하나로 받을 때 쓴다.
- 날짜나 시각 중 하나만 필요하면 `DateInput`·`TimeInput`이다.

## 마크업

```html
<div class="ui-field ui-datetime-input" data-ui="datetime-input" data-name="starts_at"
     data-time-step="30" data-quick="today,tomorrow" data-required>
  <span class="ui-field__label">회의 시작</span>
</div>
```

- 날짜 칸·시각 칸·시간대 줄은 스크립트가 만든다. 속성: `data-value`(`YYYY-MM-DDTHH:MM`), `data-min`·`data-max`(날짜 또는 날짜+시각), `data-time-step`, `data-time-min`·`data-time-max`, `data-hour12`, `data-format`, `data-timezone`(IANA 이름, 표시용).
- 꺼짐·읽기 전용은 호스트의 `data-disabled`·`data-readonly`다.

## 행동

- 날짜와 시각이 모두 있어야 값이 생긴다. 하나만 있으면 숨은 입력은 빈 값이고, 필수일 때는 칸을 벗어나면 빈 쪽을 알린다.
- 숨은 입력이 `data-name`으로 `2026-10-17T14:30`을 보낸다. `ui-datetime-input:change`(`detail.value`)가 올라온다(옛 이름도 함께 오르지만 다음 큰 판에서 빠진다).
- 시간대 줄은 `Intl`로 읽은 이 기기의 시간대다(「시간대: 한국 표준시(KST)」).
- 명령형: `Armatura.datetimeInput.get(el)`의 `setValue`·`getValue`·`setOptions`.

## 움직임

- 두 팝오버는 각 칸과 같다. 오류는 `distance-small`·`distance-base` 흔들림.

## 소비자가 주는 것

- label, 도움말, 범위 값, 서버가 해석할 시간대.

## 해야 할 것

- 값에는 시간대 표시가 없다. 서버에서 사용자 시간대를 붙여 UTC로 저장하고, 화면에는 저장한 시간대로 다시 보인다.
- 시간대가 사용자 기기와 다를 수 있는 일정(해외 회의)은 시간대를 따로 고르게 한다.

## 하지 말 것

- 값에 `Z`나 오프셋을 직접 붙이지 않는다. 기기 시간대가 어긋나면 한 시간 단위로 밀린다.
- 시간대 줄을 지우고 「한국 시간」이라 가정하지 않는다.
