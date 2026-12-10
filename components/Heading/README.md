화면과 절의 제목. 모양 단계(`display`·1·2·3)와 제목 옆 배지·동작 줄, 위 설명(eyebrow)이 있다.

## 언제 쓰나

- 화면 제목, 절 제목, 카드 제목처럼 아래 내용의 이름이 될 때 쓴다.
- `cherrie-heading--display`는 제목 자리에 큰 글자가 필요한 첫 화면용이다.

### 쓰지 않을 때

- 절 머리에 건수·동작이 붙는 구조는 `Section`이 이미 갖고 있다. 이 컴포넌트는 글자 모양과 제목 줄만 맡는다.
- 큰 숫자는 제목이 아니다. 요약 수치는 `Stat`을 쓴다.

## 마크업

```html
<div class="cherrie-heading-group">
  <p class="cherrie-heading__eyebrow">이번 주</p>
  <div class="cherrie-heading-row">
    <h2 class="cherrie-heading cherrie-heading--1">주문 현황</h2>
    <span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>정상</span>
    <div class="cherrie-heading-row__actions">
      <button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm">새 주문</button>
    </div>
  </div>
  <p class="cherrie-heading__desc">지난 7일 동안 들어온 주문을 상태별로 모았습니다.</p>
</div>
```

- 모양: `cherrie-heading--display-lg`(56px) · `--display`(36px) · `--1`(26px, 599px 이하 24px) · `--2`(20px) · `--3`(16px). 클래스만 쓰면 `--2`다. 글자는 모두 `--cherrie-type-*` 토큰이다.
- `cherrie-heading--display-lg`는 랜딩 첫 화면의 큰 제목(히어로) 하나에만 쓴다. `display-lg` 토큰(700 56/64, 자간 -0.035em)에 `text-wrap: balance`다.
- **태그 단계와 모양 단계는 따로 고른다.** 문서 구조는 `h1`~`h6`로, 보이는 크기는 `--1`~`--3`로 정한다. 절 제목이 `h2`여도 화면에서 작게 보여야 하면 `<h2 class="cherrie-heading cherrie-heading--3">`이다. 단계를 건너뛰지 않는다.
- `cherrie-heading__eyebrow`는 `overline` 스타일의 위 설명이다. `cherrie-heading__desc`는 아래 설명이다.
- `cherrie-heading-row`는 제목·배지·동작을 한 줄에 놓고, 좁으면 줄을 바꾼다. 동작은 `cherrie-heading-row__actions`로 묶어 오른쪽 끝으로 민다. 줄의 폭이 520px 이하이면 동작이 다음 줄 왼쪽에서 시작한다(컨테이너 쿼리라 화면 폭이 아니라 줄의 폭을 본다).
- 4단 `cherrie-heading--4`(14px)가 있다. 절(`Section`)·서랍 몸 안의 `cherrie-heading--3`도 같은 14px로 내려가 절 제목(15px)과 서랍 제목(16px)의 위계를 뒤집지 않는다.

## 움직임

없다. 제목은 움직이지 않는다.

## 소비자가 주는 것

- 제목 글자와 알맞은 태그(`h1`~`h6`). 화면에 `h1`은 하나다.
- 배지 글자, 동작 단추.

## 해야 할 것

- 제목은 무엇의 이름인지 한눈에 읽히게 쓴다.
- 한 화면에 모양 단계를 세 개 넘게 쓰지 않는다.
- 제목에는 `text-wrap: balance`가 걸려 있다. 줄바꿈을 직접 넣지 않는다.

```html
<div class="cherrie-heading-row">
  <h2 class="cherrie-heading cherrie-heading--2">주문 현황</h2>
  <span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>정상</span>
  <div class="cherrie-heading-row__actions">
    <button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm">새 주문</button>
  </div>
</div>
```

## 하지 말 것

- `cherrie-heading` 안에 배지·단추를 넣지 않는다. `cherrie-heading-row`에 나란히 둔다.
- 모양이 마음에 든다는 이유로 태그 단계를 바꾸지 않는다. 낭독기 사용자가 구조를 잃는다.
- `display`·`display-lg`를 절 제목에 쓰지 않는다. `display-lg`는 앱 화면(대시보드·목록)에 쓰지 않는다.

```html
<h2 class="cherrie-heading cherrie-heading--2">주문 현황 <span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>정상</span> <button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm">새 주문</button></h2>
```

## 좁은 폭과 넘침

- 제목 줄(`cherrie-heading-row`)이 든 묶음(`cherrie-heading-group`)은 자기 폭을 잰다. 520px보다 좁으면 단추(`__actions`)가 설명 뒤 줄로 간다. 순서는 제목(+배지) → 설명 → 단추다. 넓은 화면 배치는 그대로다.
- 600px 미만에서는 `display-lg`가 `display` 크기로 내려간다. 56px로는 390px 한 줄에 네댓 글자만 들어간다. 600px 미만에서 `display`는 31/38, `--1`은 24/32다. 이 값은 글자 토큰의 좁은 폭 값(`tokens.json`의 `narrow`)이다.
- 600px 미만에서 `--2`는 18/26·600으로 내려간다. `--1`(600px 미만 24)과 6px 이상, `--3`(17)과 1px 벌어지고 굵기는 `--1`(700)과 갈린다. 구역 제목과 그 아래 기능 제목이 같은 단계로 읽히지 않는다.
- 600px 미만에서 `--3`은 17/24다(카드 제목·절 제목과 같은 크기). 절·서랍 안의 소제목(`--4`, `.cherrie-section .cherrie-heading--3`, `.cherrie-drawer__body .cherrie-heading--3`)은 16/24·600이라 본문(좁은 폭 16px)보다 작지 않다.
