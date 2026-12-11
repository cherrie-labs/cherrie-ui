달 단위로 날짜를 보여 주고 하나 또는 기간을 고르게 하는 달력이다.

## 언제 쓰나

- 날짜 칸의 팝오버, 일정 고르기처럼 달력 모양이 곧 화면인 곳에 쓴다.

### 쓰지 않을 때

- 날짜를 글자로 받아도 되면 `DateInput`이 먼저다.

## 마크업

```html
<div class="cherrie-calendar" data-cherrie="calendar" data-value="2026-10-17"
     data-min="2026-10-08" data-week-start="1" data-disable-weekends></div>
<div class="cherrie-calendar" data-cherrie="calendar" data-mode="range" data-months="2"
     data-start="2026-10-12" data-end="2026-10-20"></div>
```

- 「오늘」 표시는 기기 시계가 아니라 기준 시각을 따른다. 전역은 `Cherrie.config({ now })` 또는 `<html data-cherrie-now="2026-12-04T14:00:00+09:00">`, 이 달력(과 그 안의 `DateInput`·`DateRangeInput`)만이면 `data-today="2026-12-05"`다. 설정이 없으면 실제 시계다. 기준일을 주지 않은 달력은 그리는 동안 시계를 읽지 않고, 붙은 뒤에 기기 시간대의 오늘을 정한다. 서버에서 그린 첫 화면과 수화가 어긋나지 않고, 그리는 중의 시계 읽기를 막는 정적 생성(Next.js `cacheComponents`)도 지난다. 붙기 전에는 오늘 표시가 없다. 값·시작일·시작 달(`data-month`)도 없으면 보일 달을 정할 수 없어 달력 안을 감추고 자리만 지킨다(뿌리의 `data-today-pending`). 서버에서 그린 첫 화면부터 달을 보이려면 `data-today`(React는 `today`)나 값·시작 달을 준다. 붙은 뒤에는 값·시작 달이 없고 초점 날을 아직 옮기지 않았으면 초점 날을 기기의 오늘로 옮기고, `min`·`max`·오늘이 바뀌어도 같게 따른다. 보이는 달은 `setView`나 넘기기로 옮긴 적이 없고 날 판을 보는 중일 때만 함께 따라간다.
- 처음 보이는 달은 값(`data-value`·`data-start`) → `data-month="2026-12"` → 오늘이 있는 달 순이다. 고를 수 있는 날이 하나도 없으면(모든 날이 `data-min`·`data-max`·`isDisabled`로 꺼짐) 마지막 달이 아니라 이 달을 연다.
- 속성: `data-mode`(`single`·`range`), `data-months`(1·2), `data-min`·`data-max`(`YYYY-MM-DD`), `data-week-start`(0 일요일, 1 월요일), `data-name`·`data-name-start`·`data-name-end`(숨은 입력).
- 안은 스크립트가 그린다. 표는 `role="grid"`, 날은 단추다.
- **달력은 최대 폭에서 멈추고 가운데에 선다(2026-12-06, 가운데는 2026-12-07).** 날짜 칸 하나는 `--_cell + space-16`(56 × 40px)을 넘지 않아 선택 표시가 정사각형에 가깝다. 달력 전체는 7 × 56px + 좌우 안쪽 여백 `space-4` = 400px(두 달은 두 배 + `space-24`)에서 멈추고 놓인 칸의 가운데에 선다(`margin-inline: auto`). 카드 안쪽 폭이 400px보다 넓어도 왼쪽에 붙어 오른쪽만 비지 않는다(`Page` README 「한쪽 빈 상자」). 폼 칸(`cherrie-field`)·`FormLayout` 안에서는 가운데로 가지 않고 라벨·도움말과 같은 시작선에 붙는다(폼 칸은 시작선에 붙는 것이 폼 규칙이다). 넓은 칸이나 격자의 `auto` 열에 넣어도 늘어나 옆 칸을 누르지 않고, 넘김 단추는 이 폭의 양 끝이라 제목과 가깝다. 좌우 `space-4` 여백 덕분에 토요일·일요일을 골라도 선택 바탕이 테두리에 붙지 않는다. 400px보다 좁은 칸에서는 열이 같이 줄어든다.
- 일정 보기처럼 놓인 칸을 다 채우려면 `cherrie-calendar--fill`을 단다. 이때만 날짜 칸이 칸 폭을 따라 가로로 늘어난다.
- 날짜 글자는 세 상태로 갈린다: 이번 달 고를 수 있음 `text`, 다른 달이지만 고를 수 있음 `text-3`, 고를 수 없음 `text-disabled` + 옅은 가로줄. 다른 달 표시(`td[data-outside]`)는 처음 그릴 때뿐 아니라 값·옵션이 바뀌어 다시 칠할 때도 표의 달(`table[data-pane-month]`)과 견줘 다시 붙인다.
- 옛 고정 크기(7 × 40px = 280px)는 `cherrie-calendar--fixed`와 팝오버(`DateInput`·`DateRangeInput`) 안의 달력이 지킨다. 칸이 넓어도 작게 두고 싶으면 `cherrie-calendar--fixed`를 단다.
- 손가락 화면(`pointer: coarse`)과 640px 미만 폭에서는 날 칸 높이가 밀도와 상관없이 44px 이다(누를 자리 44px). 팝오버 달력도 7 × 44 = 308px 이라 390px 화면에 들어간다.
- 640px 미만 폭에서 두 달 달력(`data-months="2"`)은 두 달을 세로로 쌓는다(2026-12-07). 첫 달 제목 → 첫 달 → 둘째 달 제목 → 둘째 달 순이고, 이전·다음 단추는 첫 제목 줄 양끝에 남는다. 나란히 두면 390px에서 날 칸이 20px 안팎으로 줄어 두 자리 날이 꺾였다. 팝오버 안 두 달 달력도 같다.

## 행동

- 날을 누르면 `cherrie-calendar:change`가 올라온다(`detail.value`, 기간은 `start`·`end`·`complete`).
- 기간은 시작을 고르고 마우스를 옮기면 범위가 미리 보인다. 끝이 시작보다 앞이면 자리를 바꾼다.
- 키보드: 화살표 하루·일주, PageUp·PageDown 달, Shift와 함께 연, Home·End 주의 처음·끝, Enter 선택, Esc 연·월 보기에서 나오기.
- 머리의 「2026년 10월」을 누르면 월 고르기, 다시 누르면 연 고르기가 열린다.
- 날마다 표시: `Cherrie.get(달력).mark({ "2026-12-05": 3, "2026-12-09": true }, { label: "일정 {n}건" })` 또는 `data-marks='{"2026-12-05":3}'`·`data-mark-label="일정 {n}건"`. 값은 개수(점 1~3개로 보인다)·`true`(점 1개)·`{ count, label }`이다. 날 단추의 낭독 이름 뒤에 「, 일정 3건」이 붙는다(`label`을 안 주면 「3건」, `true`는 「표시 있음」). 부르면 이전 표시는 모두 바뀌고, 빈 객체면 지운다.
- 명령형: `Cherrie.get(달력)`의 `getValue`·`getRange`·`setValue(iso)`·`setRange(시작, 끝)`·`setOptions({ min, max, isDisabled(date) })`·`setView(연, 월)`·`mark`·`reset`·`focus`.

## 움직임

- 달을 넘기면 페이지 슬라이드다. `duration-fast`, `distance-base`만큼 좌우에서 들어오고 이전 쪽은 반대로 나간다. `blur-medium`, `ease-smooth-out`.

## 소비자가 주는 것

- 값과 범위(`data-min`·`data-max`), 고를 수 없는 날을 가르는 `isDisabled` 콜백.

## 해야 할 것

- 고를 수 없는 날에는 이유를 근처 글로 알린다.
- 날짜는 `YYYY-MM-DD` 문자열로 주고받는다. 표시 꼴은 제품에서 한 가지로 통일한다(`2026-10-17`, 연도가 필요 없는 기록은 `10-17`).

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="dd-f2">배송 날짜</label>
  <input class="cherrie-input" id="dd-f2" type="text" value="2026-10-17">
  <div class="cherrie-field__help">주말에는 배송하지 않아 고를 수 없습니다.</div>
</div>
```

## 하지 말 것

- 달력만 보여 주고 키보드 입력 칸을 빼지 않는다.
- `Date`를 UTC 자정으로 만들어 넘기지 않는다. 달력의 날은 시간대 없는 날짜이고, 하루가 밀린다.

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="dd-f3">배송 날짜</label>
  <input class="cherrie-input" id="dd-f3" type="text" value="2026-10-17" readonly>
  <div class="cherrie-field__help">달력에서만 고를 수 있습니다.</div>
</div>
```

