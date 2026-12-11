시작일과 종료일을 한 칸에서 받는 기간 입력이다.

## 언제 쓰나

- 조회 기간 필터, 이용 기간처럼 두 날짜가 한 쌍일 때 쓴다.

### 쓰지 않을 때

- 날짜 하나면 `DateInput`이다.

## 마크업

```html
<div class="cherrie-field cherrie-date-range-input" data-cherrie="date-range-input"
     data-name-start="from" data-name-end="to" data-max="2026-10-17">
  <span class="cherrie-field__label" data-cherrie-part="label">조회 기간</span>
  <div class="cherrie-field__help" data-cherrie-part="help">오늘까지의 기록만 볼 수 있습니다.</div>
</div>
```

- 두 입력과 팝오버는 스크립트가 만든다. 속성: `data-start`·`data-end`, `data-min`·`data-max`, `data-format`, `data-presets`(비우면 목록 없음), `data-week-start`, `data-today`(기준일을 고정, 기본은 기준 시각 설정이나 실제 시계).
- 꺼짐·읽기 전용은 호스트의 `data-disabled`·`data-readonly`다.
- 숨은 입력 둘이 `YYYY-MM-DD`를 보낸다. 한쪽만 입력하면 다른 쪽은 빈 값이다.

## 행동

- 두 칸 모두 `DateInput`과 같은 꼴로 읽는다. 끝이 시작보다 앞이면 자리를 바꾸고 화면 낭독기에 알린다.
- 팝오버: 폭이 `bp-lg` 이상이면 두 달을 나란히, 좁으면 한 달과 빠른 범위 줄이다. 빠른 범위 기본은 과거 쪽 다섯 개(`today`·`last7`·`last30`·`thisMonth`·`lastMonth`)다. `data-presets`에 이름을 쉼표로 적어 고른다. 미래 쪽은 `tomorrow`(내일)·`next7`(다음 7일, 오늘 포함)·`next30`·`thisWeek`(이번 주)·`nextWeek`(다음 주)·`weekend`(이번 주말, 일요일이면 그날만)·`nextMonth`(다음 달)이고, 주는 `data-week-start`를 따른다(예: `data-presets="today,next7,weekend,nextMonth"`). 어느 쪽이든 `data-max`·`data-min` 밖은 잘라서 쓴다.
- 시작을 누르면 마우스를 옮기는 동안 범위와 일수가 미리 보인다. 끝을 누르면 닫힌다. 중간에 닫으면 원래 값으로 돌아간다.
- `cherrie-date-range-input:change`(`detail.start`·`end`). 명령형은 `Cherrie.get(칸)`의 `setValue(시작, 끝)`·`getValue`·`setOptions`·`open`·`close`·`setDisabled`·`setReadOnly`·`validate`.
- 두 날짜는 다른 입력 칸처럼 왼쪽 안쪽 여백(`space-12`)에서 시작하고 내용 폭만 차지한다(`field-sizing: content`, 모르는 브라우저는 `10ch`). 「~」는 첫 날짜 바로 뒤에 오고, 남는 폭은 지우기·달력 단추 앞 빈칸으로 간다. 비었을 때 「시작일 ~ 종료일」도 같은 선에서 시작한다(2026-12-06).
- 오류 문장이 보이는 동안 도움말은 숨는다(`DateInput`과 같다, `data-keep-on-error`로 남긴다).

## 움직임

- 팝오버 열림 `duration-fast`, `scale-medium`→1. 달 넘김은 `Calendar`의 페이지 슬라이드.

## 소비자가 주는 것

- label, 도움말, 가능한 범위. 서버에는 두 값을 따로 받는다.

## 해야 할 것

- 표시 꼴은 제품에서 한 가지로 통일한다(`2026-10-01 ~ 2026-10-17`).
- 종료일은 그날을 포함한다. 서버에서 「종료일 다음 날 0시 미만」으로 바꿀 때는 그렇게 적는다.

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="dd-dr-a">조회 기간</label>
  <input class="cherrie-input" id="dd-dr-a" type="text" value="2026-10-01 ~ 2026-10-17">
</div>
```

## 하지 말 것

- 한쪽만 있는 기간을 완성된 값으로 서버에 보내지 않는다.
- 빠른 범위 이름을 날짜 계산 규칙 없이 바꾸지 않는다. 「지난 7일」은 오늘 포함 7일이다.

```html
<div class="cherrie-stack cherrie-stack--8">
  <code class="cherrie-code">from=2026-10-01&amp;to=</code>
  <span class="cherrie-text cherrie-text--sm cherrie-text--muted">끝 날짜 없이 보낸 기간</span>
</div>
```

## 좁은 폭·손가락 화면

- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(밀도 역할 `control-h`), `--sm` 칸은 36px(`control-sm`)이다. 입력 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css).
- 테두리는 `control-border`다. 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(`docs/foundations/color.md` 「색 — 두 층」). 마우스를 올렸을 때 진해지는 테두리(`border-hover`)는 마우스가 있는 화면에만 생긴다.
- 스크립트가 화면 폭을 재서 팝오버의 `data-layout`을 정한다. 390px 화면에서는 `narrow`라 미리 정한 기간(`presets`) 단추가 달력 위에서 줄바꿈되고, 넓은 화면에서만 왼쪽 세로 줄(`wide`)로 놓인다.
- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.
