여러 단계로 된 흐름(가입·결제)에서 지금 어디인지 보여 주는 진행 표시.

## 언제 쓰나

- 순서가 정해진 두세 단계 이상의 흐름에서 쓴다(가입, 결제, 설정 마법사).

### 쓰지 않을 때

- 단계가 둘뿐이거나 순서가 없으면 쓰지 않는다. 진행률만 알리려면 숫자나 문장(「2 / 4단계」)으로 충분하다.
- 같은 자리의 보기 전환은 `Tabs`다.

## 마크업

```html
<ol class="cherrie-stepper" data-cherrie="stepper">
  <li class="cherrie-stepper__step" data-status="done">
    <span class="cherrie-stepper__marker">
      <span class="cherrie-stepper__num" aria-hidden="true">1</span>
      <svg class="cherrie-stepper__check" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 6 9 17l-5-5" pathLength="1"/></svg>
    </span>
    <span class="cherrie-stepper__body">
      <span class="cherrie-stepper__title">계정 만들기
        <span class="cherrie-sr-only cherrie-stepper__status" data-cherrie-part="status"> (완료)</span></span>
      <span class="cherrie-stepper__desc">이메일과 비밀번호</span>
    </span>
  </li>
  <li class="cherrie-stepper__step" aria-current="step">…</li>
  <li class="cherrie-stepper__step">…</li>
</ol>
```

- 가로가 기본이고, `cherrie-stepper--vertical`을 더하면 세로다.
- 끝난 단계는 `data-status="done"`: `accent` 채움 원에 체크, 뒤따르는 선도 `accent`다. 현재 단계는 `aria-current="step"`: `accent` 테두리와 `accent-text` 번호. 앞으로의 단계는 `border-strong` 테두리와 `text-3` 번호다.
- 각 단계 이름 곁의 `cherrie-stepper__status`는 화면 낭독기에만 읽히는 상태 글자다. 스크립트가 함께 갱신한다. 문구는 기본이 「완료」「진행 중」「예정」이고, 루트에 `data-label-done`·`data-label-current`·`data-label-upcoming`을 달면 그 문구로 바꾼다(예: `data-label-upcoming="대기"`). 마크업의 처음 글자와 `set`이 쓰는 글자를 같은 속성에서 읽는다.

## 행동

- `Cherrie.get(뿌리).set(index)`: `index`(0부터) 앞 단계를 끝남, 그 단계를 현재, 뒤를 예정으로 바꾼다. 단계 수와 같은 값을 주면 모두 끝난다. 바뀌면 `cherrie-stepper:change` 이벤트가 오른다. `Cherrie.get(뿌리).get()`은 현재 번호를 돌려준다.
- 처음 상태는 마크업의 `aria-current="step"` 위치(없으면 루트의 `data-step="<번호>"`)에서 읽는다.
- 단계 원은 누르는 요소가 아니다. 이동 단추는 소비자가 만든다.

## 움직임

- 체크 표시는 선이 그려진다: `stroke-dashoffset` 1에서 0으로, `duration-medium`(350ms), `ease-smooth-out`. 번호는 `duration-quick`으로 사라진다.
- 원 색과 이어지는 선의 색은 `duration-quick`·`duration-medium`으로 바뀐다.

## 소비자가 주는 것

- 단계 이름과 보조 문장.
- 단계를 옮기는 단추와 `set` 호출. 단계 안의 내용 화면.

## 해야 할 것

- 단계 이름은 짧은 명사나 동사구다.
- 현재 단계의 입력 화면 제목도 같은 말을 쓴다.
- 상태는 색뿐 아니라 체크·번호·굵기로도 구분된다. 이 구조를 유지한다.

```html
<ol class="cherrie-stepper" style="inline-size: min(100%, 320px)">
  <li class="cherrie-stepper__step" data-status="done">
    <span class="cherrie-stepper__marker"><span class="cherrie-stepper__num" aria-hidden="true">1</span><svg class="cherrie-stepper__check" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5" pathLength="1"/></svg></span>
    <span class="cherrie-stepper__body"><span class="cherrie-stepper__title">계정 만들기</span></span>
  </li>
  <li class="cherrie-stepper__step" aria-current="step">
    <span class="cherrie-stepper__marker"><span class="cherrie-stepper__num" aria-hidden="true">2</span><svg class="cherrie-stepper__check" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5" pathLength="1"/></svg></span>
    <span class="cherrie-stepper__body"><span class="cherrie-stepper__title">팀 초대</span></span>
  </li>
  <li class="cherrie-stepper__step">
    <span class="cherrie-stepper__marker"><span class="cherrie-stepper__num" aria-hidden="true">3</span><svg class="cherrie-stepper__check" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5" pathLength="1"/></svg></span>
    <span class="cherrie-stepper__body"><span class="cherrie-stepper__title">결제</span></span>
  </li>
</ol>
```

## 하지 말 것

- 단계가 일곱을 넘으면 가로로 늘어놓지 않는다. 세로나 절 나누기를 쓴다.
- 끝난 단계의 원을 눌러 이동하는 동작을 이 요소에 직접 달지 않는다.
- 이어지는 선의 색을 상태 색(`success`)으로 바꾸지 않는다.

```html
<ol class="cherrie-stepper" style="inline-size: min(100%, 320px)">
  <li class="cherrie-stepper__step" data-status="done">
    <span class="cherrie-stepper__marker"><span class="cherrie-stepper__num" aria-hidden="true">1</span><svg class="cherrie-stepper__check" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5" pathLength="1"/></svg></span>
    <span class="cherrie-stepper__body"><span class="cherrie-stepper__title">약관</span></span>
  </li>
  <li class="cherrie-stepper__step" data-status="done">
    <span class="cherrie-stepper__marker"><span class="cherrie-stepper__num" aria-hidden="true">2</span><svg class="cherrie-stepper__check" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5" pathLength="1"/></svg></span>
    <span class="cherrie-stepper__body"><span class="cherrie-stepper__title">계정</span></span>
  </li>
  <li class="cherrie-stepper__step" aria-current="step">
    <span class="cherrie-stepper__marker"><span class="cherrie-stepper__num" aria-hidden="true">3</span><svg class="cherrie-stepper__check" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5" pathLength="1"/></svg></span>
    <span class="cherrie-stepper__body"><span class="cherrie-stepper__title">본인 확인</span></span>
  </li>
  <li class="cherrie-stepper__step">
    <span class="cherrie-stepper__marker"><span class="cherrie-stepper__num" aria-hidden="true">4</span><svg class="cherrie-stepper__check" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5" pathLength="1"/></svg></span>
    <span class="cherrie-stepper__body"><span class="cherrie-stepper__title">회사</span></span>
  </li>
  <li class="cherrie-stepper__step">
    <span class="cherrie-stepper__marker"><span class="cherrie-stepper__num" aria-hidden="true">5</span><svg class="cherrie-stepper__check" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5" pathLength="1"/></svg></span>
    <span class="cherrie-stepper__body"><span class="cherrie-stepper__title">팀</span></span>
  </li>
  <li class="cherrie-stepper__step">
    <span class="cherrie-stepper__marker"><span class="cherrie-stepper__num" aria-hidden="true">6</span><svg class="cherrie-stepper__check" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5" pathLength="1"/></svg></span>
    <span class="cherrie-stepper__body"><span class="cherrie-stepper__title">결제</span></span>
  </li>
  <li class="cherrie-stepper__step">
    <span class="cherrie-stepper__marker"><span class="cherrie-stepper__num" aria-hidden="true">7</span><svg class="cherrie-stepper__check" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5" pathLength="1"/></svg></span>
    <span class="cherrie-stepper__body"><span class="cherrie-stepper__title">알림</span></span>
  </li>
  <li class="cherrie-stepper__step">
    <span class="cherrie-stepper__marker"><span class="cherrie-stepper__num" aria-hidden="true">8</span><svg class="cherrie-stepper__check" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5" pathLength="1"/></svg></span>
    <span class="cherrie-stepper__body"><span class="cherrie-stepper__title">완료</span></span>
  </li>
</ol>
```

## 좁은 폭과 넘침

- 가로형에서 이웃 단계의 설명이 몇 줄이든 원·연결선 줄은 위에 붙어 한 줄로 맞는다(`align-content: start`).
- 가로형의 마지막 단계는 연결선이 없으니 내용 폭만 쓴다. 앞 단계들이 남은 폭을 나눠 단계 막대가 오른쪽 끝까지 찬다.
- 640px 미만 폭에서 가로형은 지금 단계(`aria-current="step"`)의 설명만 보인다(2026-12-07). 390px 에서 네 단계 설명을 모두 보이면 칸이 80px 안팎이라 한 단계만 두 줄로 꺾이고 마지막 설명이 화면 끝에 닿았다. 단계 이름은 모두 남는다.
