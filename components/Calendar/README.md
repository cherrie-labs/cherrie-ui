달 단위로 날짜를 보여 주고 하나 또는 기간을 고르게 하는 달력이다.

## 언제 쓰나

- 날짜 칸의 팝오버, 일정 고르기처럼 달력 모양이 곧 화면인 곳에 쓴다.
- 날짜를 글자로 받아도 되면 `DateInput`이 먼저다.

## 마크업

```html
<div data-ui="calendar" data-value="2026-10-17"
     data-min="2026-10-08" data-week-start="1" data-disable-weekends></div>
<div data-ui="calendar" data-mode="range" data-months="2"
     data-start="2026-10-12" data-end="2026-10-20"></div>
```

- 속성: `data-mode`(`single`·`range`), `data-months`(1·2), `data-min`·`data-max`(`YYYY-MM-DD`), `data-week-start`(0 일요일, 1 월요일), `data-name`·`data-name-start`·`data-name-end`(숨은 입력).
- 안은 스크립트가 그린다. 표는 `role="grid"`, 날은 단추다.

## 행동

- 날을 누르면 `ui-calendar:change`가 올라온다(옛 이름도 함께 오르지만 다음 큰 판에서 빠진다)(`detail.value`, 기간은 `start`·`end`·`complete`).
- 기간은 시작을 고르고 마우스를 옮기면 범위가 미리 보인다. 끝이 시작보다 앞이면 자리를 바꾼다.
- 키보드: 화살표 하루·일주, PageUp·PageDown 달, Shift와 함께 연, Home·End 주의 처음·끝, Enter 선택, Esc 연·월 보기에서 나오기.
- 머리의 「2026년 10월」을 누르면 월 고르기, 다시 누르면 연 고르기가 열린다.
- 명령형: `Armatura.calendar.mount(el, opts)`가 `setValue`·`setRange`·`setOptions({ isDisabled(date) })`를 가진 제어기를 준다.

## 움직임

- 달을 넘기면 페이지 슬라이드다. `duration-fast`, `distance-base`만큼 좌우에서 들어오고 이전 쪽은 반대로 나간다. `blur-medium`, `ease-smooth-out`.

## 소비자가 주는 것

- 값과 범위(`data-min`·`data-max`), 고를 수 없는 날을 가르는 `isDisabled` 콜백.

## 해야 할 것

- 날짜는 `YYYY-MM-DD` 문자열로 주고받는다. 표시 꼴은 제품에서 한 가지로 통일한다(`2026-10-17`, 연도가 필요 없는 기록은 `10-17`).
- 고를 수 없는 날에는 이유를 근처 글로 알린다.

## 하지 말 것

- `Date`를 UTC 자정으로 만들어 넘기지 않는다. 달력의 날은 시간대 없는 날짜이고, 하루가 밀린다.
- 달력만 보여 주고 키보드 입력 칸을 빼지 않는다.
