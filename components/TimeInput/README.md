시각을 직접 쓰거나 간격 목록에서 고르는 입력이다.

## 언제 쓰나

- 회의 시각, 영업 시작 시각처럼 하루 안의 시각 하나를 받을 때 쓴다.

### 쓰지 않을 때

- 날짜와 함께면 `DateTimeInput`이다.

## 마크업

```html
<div class="cherrie-field cherrie-time-input" data-cherrie="time-input" data-name="meeting_time"
     data-step="30" data-min="09:00" data-max="18:00">
  <label class="cherrie-field__label" for="t">회의 시각</label>
  <div class="cherrie-input-wrap cherrie-time-input__box" data-cherrie-part="box"><input class="cherrie-input" id="t" placeholder="14:30"></div>
</div>
```

- 속성: `data-value`(`HH:MM`), `data-step`(분, 기본 30), `data-min`, `data-max`, `data-hour12`.
- 꺼짐·읽기 전용은 `input`의 `disabled`·`readonly`다.
- 숨은 입력이 `HH:MM`(24시간)을 보낸다. 12시간 표시여도 같다.

## 행동

- `14:30`, `1430`, `14`, `오후 2:30`, `오후 2시 30분`, `2:30 PM`을 읽는다. 목록에 없는 `14:37`도 받는다.
- 칸을 누르거나 위·아래 화살표로 목록이 열린다. 위·아래로 옮기고 Enter로 고르고 Esc로 닫는다. 포커스는 계속 입력 칸에 있다(`combobox`·`listbox`).
- 범위 밖이면 「09:00부터 18:00까지 고를 수 있습니다」처럼 말한다.
- `cherrie-time-input:change`(`detail.value`). 명령형: `Cherrie.get(뿌리).getValue()`·`setValue("HH:MM")`·`setOptions({ min, max, step, hour12 })`·`open()`·`close()`·`validate()`.

## 움직임

- 목록 열림 `duration-fast`, `scale-medium`→1, `ease-smooth-out`.

## 소비자가 주는 것

- label, 간격, 가능한 시각 범위.

## 해야 할 것

- 표시 꼴은 제품에서 한 가지만 쓴다. 업무 도구는 24시간(`14:30`), 고객 화면은 12시간(`오후 2:30`)이 기본이다.
- 24시를 `24:00`으로 쓰지 않는다. 하루의 끝은 `23:59`다.

```html
<div class="cherrie-field" style="inline-size: min(100%, 200px)">
  <label class="cherrie-field__label" for="dd-tm-a">회의 시각</label>
  <input class="cherrie-input" id="dd-tm-a" type="text" value="14:30">
</div>
```

## 하지 말 것

- 시각에 시간대를 붙이지 않는다. 날짜가 없어 서머타임·자정 넘김을 판단할 수 없다.
- 목록 간격이 곧 입력 제한인 것처럼 안내하지 않는다.

```html
<div class="cherrie-field" style="inline-size: min(100%, 200px)">
  <label class="cherrie-field__label" for="dd-tm-b">회의 시각</label>
  <input class="cherrie-input" id="dd-tm-b" type="text" value="14:30 KST">
</div>
```

## 좁은 폭·손가락 화면

- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(밀도 역할 `control-h`), `--sm` 칸은 36px(`control-sm`)이다. 입력 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css).
- 테두리는 `control-border`다. 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(`docs/foundations/color.md` 「색 — 두 층」). 마우스를 올렸을 때 진해지는 테두리(`border-hover`)는 마우스가 있는 화면에만 생긴다.
- 시각 목록 항목의 hover 바탕은 마우스가 있는 화면에만 생긴다. 고른 항목은 고대비 모드에서 `SelectedItem` 윤곽으로 보인다.
- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.
