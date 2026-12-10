카드 전체를 눌러 고르는 선택지. 요금제·배송 방법처럼 설명이 붙는 선택에 쓴다.

## 언제 쓰나

- 선택지마다 제목·가격·설명이 있어 `Radio` 한 줄로는 모자랄 때.
- 하나만 고르면 라디오 카드, 여럿이면 체크 카드(`cherrie-selectable-card--check`)다.

### 쓰지 않을 때

- 누르면 다른 곳으로 가는 카드는 `Card`의 눌리는 카드다. 이쪽은 값을 고르는 폼 요소다.
- 선택지가 글자 한두 개면 `Radio`·`SegmentedControl`로 충분하다.

## 마크업

```html
<fieldset class="cherrie-selectable-card-group">
  <legend>요금제</legend>
  <label class="cherrie-selectable-card">
    <input class="cherrie-selectable-card__input" type="radio" name="plan" value="team" checked>
    <span class="cherrie-selectable-card__body">
      <span class="cherrie-selectable-card__head">팀 <span class="cherrie-badge cherrie-badge--accent">추천</span></span>
      <span class="cherrie-selectable-card__price">9,000원<small> / 월</small></span>
      <span class="cherrie-selectable-card__desc">여럿이 함께 일하는 팀을 위한 요금제입니다.</span>
    </span>
    <span class="cherrie-selectable-card__mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>
  </label>
</fieldset>
```

- 실제 `input`이 카드 안에 있고 카드가 `label`이라 어디를 눌러도 고른다. 이름·값·`checked`·`disabled`는 `input`이 가진다.
- 고른 카드는 `check-fill` 테두리(1px 선 + 1px 그림자), `surface` 바탕 그대로, 오른쪽 위 표시는 `check-fill` 바탕에 `check-mark` 체크다. consumer 프리셋에서도 체리가 아니라 잉크다. 체크 선은 `Checkbox`처럼 그려지는 인라인 svg다.
- 가격(`__price`)은 제목과 같은 `title` 크기에 `tabular-nums`다. 카드 안에서 가격이 이름보다 먼저 읽히지 않게 한다. 단위·주기는 `small`로 붙인다.
- 마우스가 있는 기기에서만 올렸을 때 테두리가 진해진다(`(hover: hover)`). 손가락 화면에서는 누른 뒤 hover 모양이 남지 않는다.
- 추천은 제목 옆 `Badge`다. 꺼진 카드는 `disabled`다.
- 묶음(`cherrie-selectable-card-group`)은 폭 200px 이상으로 칸을 나눠 채운다.

## 행동

- 스크립트는 없다. 방향키 이동(라디오)과 Space(체크)는 브라우저가 한다.
- 값은 폼 제출이나 `change` 이벤트로 읽는다.

## 움직임

- 바탕·테두리 전환은 `duration-quick`이다. 체크 선은 고를 때 `duration-medium`으로 그려지고, 풀 때 `duration-quick`으로 지워진다.

## 소비자가 주는 것

- `fieldset`·`legend`로 묶음의 이름.
- 카드 내용(제목·가격·설명)과 추천 여부.
- 선택이 바뀌었을 때 화면이 할 일(합계 갱신 등).

## 해야 할 것

- 꺼진 카드는 왜 꺼졌는지 설명 한 줄을 카드 안에 쓴다.
- 카드 높이는 내용에 맞추되 한 줄의 카드는 같은 구조로 쓴다.

```html
<fieldset class="cherrie-selectable-card-group" style="inline-size: min(100%, 280px)">
  <legend>요금제</legend>
  <label class="cherrie-selectable-card">
    <input class="cherrie-selectable-card__input" type="radio" name="dd-sc-a" checked>
    <span class="cherrie-selectable-card__body">
      <span class="cherrie-selectable-card__head">팀</span>
      <span class="cherrie-selectable-card__desc">여럿이 함께 일하는 팀용</span>
    </span>
  </label>
  <label class="cherrie-selectable-card">
    <input class="cherrie-selectable-card__input" type="radio" name="dd-sc-a" disabled>
    <span class="cherrie-selectable-card__body">
      <span class="cherrie-selectable-card__head">기업</span>
      <span class="cherrie-selectable-card__desc">준비 중이라 아직 고를 수 없습니다</span>
    </span>
  </label>
</fieldset>
```

## 하지 말 것

- 카드 안에 링크나 단추를 넣지 않는다. 라벨 안에서 누름이 겹친다.
- 선택 표시를 색으로만 알리지 않는다. 체크와 테두리가 함께 간다.

```html
<fieldset class="cherrie-selectable-card-group" style="inline-size: min(100%, 280px)">
  <legend>요금제</legend>
  <label class="cherrie-selectable-card">
    <input class="cherrie-selectable-card__input" type="radio" name="dd-sc-b" checked>
    <span class="cherrie-selectable-card__body">
      <span class="cherrie-selectable-card__head">팀</span>
      <span class="cherrie-selectable-card__desc">여럿이 함께 일하는 팀용</span><a class="cherrie-link" href="#">자세히 보기</a>
    </span>
  </label>
</fieldset>
```

## 좁은 폭

- 묶음은 칸 폭 200px 이상으로 자동 열이라 390px에서는 한 줄에 하나다. 가격이 `title` 크기라 「9,000원 / 월」이 한 줄에 들어간다.
