시간순 기록. 왼쪽 세로 선 위에 상태 점·시각·제목·보조 문장·사람을 늘어놓는다.

## 언제 쓰나

- 주문·검토·승인처럼 한 건에 일어난 일을 시간 순서로 남길 때 쓴다.

### 쓰지 않을 때

- 서로 다른 건을 비교하는 목록은 `Table`을 쓴다.

## 마크업

```html
<ol class="cherrie-timeline">
  <li class="cherrie-timeline__item cherrie-timeline__item--success">
    <span class="cherrie-timeline__dot"></span>
    <div class="cherrie-timeline__body">
      <time class="cherrie-timeline__time">10-15 16:46</time>
      <p class="cherrie-timeline__title">승인 완료</p>
      <p class="cherrie-timeline__desc">결제가 정상 처리되었습니다.</p>
      <span class="cherrie-timeline__who"><span class="cherrie-avatar cherrie-avatar--sm">김</span>김서연</span>
    </div>
  </li>
</ol>
```

- 점 색: `--cherrie-success` · `--cherrie-info` · `--cherrie-warning` · `--cherrie-danger`, 없으면 중립. 뜻은 상태 색 표를 따른다.
- 진행 중인 항목은 `aria-current="step"`이다. 점이 속 빈 링이 된다.
- 시각은 한 제품 안에서 한 꼴(`10-15 16:46`)로 쓴다.
- 사람은 `Avatar`의 `cherrie-avatar cherrie-avatar--sm`을 재사용한다.

## 움직임

- 새 항목이 위에 들어올 때 `data-state="new"`를 단다. `duration-very-slow`, `ease-smooth-out`으로 `distance-medium` 아래에서 `blur-medium`과 함께 드러난다.
- 한꺼번에 들어오면 `--_i`(0, 1, 2 …)를 주어 항목마다 `duration-stagger`씩 늦춘다.

## 소비자가 주는 것

- 항목 데이터(시각·제목·문장·사람)와 상태 변형. 시각은 한 함수에서 만든다.
- 새 항목을 목록 맨 위에 넣는 일.

## 해야 할 것

- 점 색만으로 뜻을 말하지 않고 제목에 낱말을 쓴다.
- 최신이 위인지 아래인지 한 목록 안에서 통일한다.

```html
<ol class="cherrie-timeline" style="inline-size: min(100%, 260px)">
  <li class="cherrie-timeline__item cherrie-timeline__item--success">
    <span class="cherrie-timeline__dot"></span>
    <div class="cherrie-timeline__body"><time class="cherrie-timeline__time">10-15 16:46</time><p class="cherrie-timeline__title">승인 완료</p></div>
  </li>
  <li class="cherrie-timeline__item cherrie-timeline__item--danger">
    <span class="cherrie-timeline__dot"></span>
    <div class="cherrie-timeline__body"><time class="cherrie-timeline__time">10-15 14:02</time><p class="cherrie-timeline__title">결제 실패</p></div>
  </li>
</ol>
```

## 하지 말 것

- 선과 점을 이미지로 그리지 않는다.
- 데이터를 읽는 표를 타임라인으로 바꾸지 않는다.

```html
<ol class="cherrie-timeline" style="inline-size: min(100%, 260px)">
  <li class="cherrie-timeline__item">
    <span class="cherrie-timeline__dot"></span>
    <div class="cherrie-timeline__body"><time class="cherrie-timeline__time">10-14 09:10</time><p class="cherrie-timeline__title">주문 접수</p></div>
  </li>
  <li class="cherrie-timeline__item cherrie-timeline__item--success">
    <span class="cherrie-timeline__dot"></span>
    <div class="cherrie-timeline__body"><time class="cherrie-timeline__time">10-15 16:46</time><p class="cherrie-timeline__title">승인 완료</p></div>
  </li>
  <li class="cherrie-timeline__item">
    <span class="cherrie-timeline__dot"></span>
    <div class="cherrie-timeline__body"><time class="cherrie-timeline__time">10-15 10:20</time><p class="cherrie-timeline__title">검토 시작</p></div>
  </li>
</ol>
```

