날짜 칸과 시각 칸을 한 줄로 묶고, 어느 시간대인지 아래에 보이는 입력이다.

## 언제 쓰나

- 회의 시작, 예약 시각처럼 시점을 하나로 받을 때 쓴다.

### 쓰지 않을 때

- 날짜나 시각 중 하나만 필요하면 `DateInput`·`TimeInput`이다.

## 마크업

```html
<div class="cherrie-field cherrie-datetime-input" data-cherrie="datetime-input" data-name="starts_at"
     data-time-step="30" data-quick="today,tomorrow" data-required>
  <span class="cherrie-field__label" data-cherrie-part="label">회의 시작</span>
  <div class="cherrie-datetime-input__row" data-cherrie-part="row">
    <div class="cherrie-field cherrie-date-input" data-cherrie="date-input" data-quick="today,tomorrow">
      <div class="cherrie-input-wrap cherrie-date-input__box" data-cherrie-part="box"><input class="cherrie-input" aria-label="날짜" placeholder="YYYY-MM-DD"></div>
    </div>
    <div class="cherrie-field cherrie-time-input" data-cherrie="time-input" data-step="30">
      <div class="cherrie-input-wrap cherrie-time-input__box" data-cherrie-part="box"><input class="cherrie-input" aria-label="시각" placeholder="14:30"></div>
    </div>
  </div>
  <p class="cherrie-field__help cherrie-datetime-input__tz" data-cherrie-part="tz"></p>
  <div class="cherrie-field__help" data-cherrie-part="help">참석자 모두에게 이 시간대 기준으로 안내합니다.</div>
</div>
```

- 날짜 칸(`DateInput`)·시각 칸(`TimeInput`)은 `row` 안에 직접 쓴다. 시간대 줄(`tz`)을 안 쓰면 도움말 앞에 만들어 준다. 속성: `data-value`(`YYYY-MM-DDTHH:MM`), `data-min`·`data-max`(날짜 또는 날짜+시각), `data-time-step`, `data-time-min`·`data-time-max`, `data-hour12`, `data-format`, `data-timezone`(IANA 이름, 표시용).
- 꺼짐·읽기 전용은 호스트의 `data-disabled`·`data-readonly`다.

## 행동

- 날짜와 시각이 모두 있어야 값이 생긴다. 하나만 있으면 숨은 입력은 빈 값이고, 필수일 때는 칸을 벗어나면 빈 쪽을 알린다.
- 숨은 입력이 `data-name`으로 `2026-10-17T14:30`을 보낸다. `cherrie-datetime-input:change`(`detail.value`)가 올라온다.
- 시간대 줄은 `Intl`로 읽은 이 기기의 시간대다(「시간대: 한국 표준시(KST)」). 서버에서 그린 첫 화면에서는 비어 있고, 브라우저에 붙은 뒤 채운다. 서버의 시간대 이름이 사용자 기기와 다를 수 있어서다.
- 명령형: `Cherrie.get(칸)`의 `setValue`·`getValue`·`setOptions`·`setDisabled`·`setReadOnly`·`validate`.
- 날짜 칸과 시각 칸 모두 글자가 있으면 지우기(×)가 보인다(시각 칸의 ×는 `cherrie-datetime-input__clear`, 2026-12-06).
- 오류 테두리는 문제가 있는 칸에만 걸린다. 범위 밖이면 날짜가 경계일과 같을 때 시각 칸, 다르면 날짜 칸이고, 필수인데 한쪽만 찼으면 빈 칸이다. 오류 문장은 묶음 아래 하나다.
- 시간대(「시간대: 한국 표준시(KST)」)는 기본이 칸 아래 도움말 줄이다. 호스트 안(대개 라벨 안)에 `<span data-tz-slot></span>`을 두면 그 자리에 보조 글자(`cherrie-datetime-input__tz-inline`, `text-3`)로 들어간다.

## 움직임

- 두 팝오버는 각 칸과 같다. 오류는 `distance-small`·`distance-base` 흔들림.

## 소비자가 주는 것

- label, 도움말, 범위 값, 서버가 해석할 시간대.

## 해야 할 것

- 시간대가 사용자 기기와 다를 수 있는 일정(해외 회의)은 시간대를 따로 고르게 한다.
- 값에는 시간대 표시가 없다. 서버에서 사용자 시간대를 붙여 UTC로 저장하고, 화면에는 저장한 시간대로 다시 보인다.

```html
<div class="cherrie-stack cherrie-stack--8">
<div class="cherrie-field">
  <label class="cherrie-field__label" for="dd-dt-a">회의 시작</label>
  <input class="cherrie-input" id="dd-dt-a" type="text" value="2026-10-20 09:00">
</div>
  <div class="cherrie-field">
    <label class="cherrie-field__label" for="dd-dt-b">시간대</label>
    <div class="cherrie-select-wrap" data-cherrie="select"><select class="cherrie-select" id="dd-dt-b"><option>America/New_York</option><option>Asia/Seoul</option></select></div>
  </div>
</div>
```

## 하지 말 것

- 값에 `Z`나 오프셋을 직접 붙이지 않는다. 기기 시간대가 어긋나면 한 시간 단위로 밀린다.
- 시간대 줄을 지우고 「한국 시간」이라 가정하지 않는다.

```html
<code class="cherrie-code">2026-10-20T09:00:00Z</code>
```

## 좁은 폭·손가락 화면

- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(밀도 역할 `control-h`), `--sm` 칸은 36px(`control-sm`)이다. 입력 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css).
- 테두리는 `control-border`다. 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(`docs/foundations/color.md` 「색 — 두 층」). 마우스를 올렸을 때 진해지는 테두리(`border-hover`)는 마우스가 있는 화면에만 생긴다.
- 날짜 칸(최소 14rem)과 시각 칸(최소 9rem)은 넓은 자리에서 3:2 로 한 줄에 놓인다. 두 최소 폭이 한 줄에 안 들어가면(390px 화면의 본문 358px 등) 시각 칸이 다음 줄로 내려가 두 칸 모두 줄 폭을 다 쓴다(2026-12-07). 칸 끝 단추 두 개가 각 칸의 오른쪽 72px 를 차지해, 한 줄에 두면 긴 날짜 꼴과 「오후 2:30」이 지우기 단추 밑으로 들어갔다.
- 그래도 값이 칸보다 길면 줄임표로 끝난다. 단추 밑으로 들어가지 않는다.
- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.
