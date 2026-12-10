상태별 건수를 한 줄 막대로 잇는 누적 막대다. 칸 너비가 건수에 비례해, 전체 중 얼마가 끝났고 얼마가 막혔는지를 한눈에 보인다.

## 언제 쓰나

- 한 묶음(과제·문서·팀) 안의 항목이 상태별로 몇 개인지 보일 때. 화면 맨 위의 전체 진척, 표의 진행 열, 눌리는 카드 아래 한 줄.

### 쓰지 않을 때

- 값이 하나뿐인 진행(올리기 60%)은 `Progress`다. 상태가 둘 이상으로 갈리면 이 막대다.
- 계열을 시간에 따라 견주거나 축이 필요하면 `Chart`(`stacked`, `share`)다. 이 막대는 축·눈금·툴팁이 없는 표식이다.

## 마크업

```html
<div class="cherrie-status-bar cherrie-status-bar--lg" role="img" aria-label="완료 199, 진행 59, 막힘 29, 시작 전 27">
  <i class="cherrie-status-bar__seg cherrie-status-bar__seg--success" style="--_n:199"></i>
  <i class="cherrie-status-bar__seg cherrie-status-bar__seg--info" style="--_n:59"></i>
  <i class="cherrie-status-bar__seg cherrie-status-bar__seg--danger" style="--_n:29"></i>
  <i class="cherrie-status-bar__seg" style="--_n:27"></i>
</div>
<ul class="cherrie-status-bar__legend">
  <li class="cherrie-status-bar__key cherrie-status-bar__key--success">완료 <span class="cherrie-status-bar__n">199</span></li>
  <li class="cherrie-status-bar__key cherrie-status-bar__key--info">진행 <span class="cherrie-status-bar__n">59</span></li>
  <li class="cherrie-status-bar__key cherrie-status-bar__key--danger">막힘 <span class="cherrie-status-bar__n">29</span></li>
  <li class="cherrie-status-bar__key">시작 전 <span class="cherrie-status-bar__n">27</span></li>
</ul>

<!-- 표의 진행 열: 막대 + 완료/전체 -->
<div class="cherrie-status-bar-field">
  <div class="cherrie-status-bar" role="img" aria-label="13개 중 완료 13, 진행 2">…</div>
  <span class="cherrie-status-bar-field__value">13 / 15</span>
</div>
```

- 칸은 `cherrie-status-bar__seg`이고 건수는 `--_n`이다. 칸 색은 채움 색(`success-fill` 등, 진한 상태 색보다 채도가 낮다)이고 상태 변형 `--cherrie-success`·`--cherrie-info`·`--cherrie-warning`·`--cherrie-danger`, 없으면 중립(시작 전), `--later`는 빗금(이번 범위 밖)이다. 뜻은 README의 상태 색 표를 따른다.
- 크기: 기본 6px(표·카드 안), `cherrie-status-bar--lg` 10px(화면 맨 위 하나).
- 범례는 `cherrie-status-bar__legend` 안의 `cherrie-status-bar__key`(같은 상태 변형)와 건수 `cherrie-status-bar__n`이다.
- 막대와 비율 숫자를 한 줄에 두려면 `cherrie-status-bar-field`로 감싸고 숫자는 `__value`다.

## 소비자가 주는 것

- 상태별 건수. 화면 코드가 데이터에서 센다. 0인 상태의 칸은 그리지 않는다(최소 너비 2px이 남기 때문이다).
- 칸 순서: 완료 → 진행 → 대기 → 막힘 → 시작 전 → 범위 밖. 한 제품 안에서 순서를 바꾸지 않는다.
- 막대 전체의 이름(`role="img"`와 `aria-label`에 상태별 건수를 낱말로). 범례가 보이는 자리에서도 단다.

## 해야 할 것

- 화면 맨 위의 큰 막대에는 범례를 붙인다. 표·카드 안의 작은 막대는 옆의 `완료 / 전체` 숫자가 범례를 대신한다.
- 칸 사이는 2px 틈으로 가른다(큰 막대는 4px). 칸 모서리는 2px다.

```html
<div class="cherrie-stack cherrie-stack--8" style="inline-size: min(100%, 280px)">
  <div class="cherrie-status-bar cherrie-status-bar--lg" role="img" aria-label="완료 199, 진행 59, 막힘 29, 시작 전 27">
    <i class="cherrie-status-bar__seg cherrie-status-bar__seg--success" style="--_n:199"></i>
    <i class="cherrie-status-bar__seg cherrie-status-bar__seg--info" style="--_n:59"></i>
    <i class="cherrie-status-bar__seg cherrie-status-bar__seg--danger" style="--_n:29"></i>
    <i class="cherrie-status-bar__seg" style="--_n:27"></i>
  </div>
  <ul class="cherrie-status-bar__legend">
    <li class="cherrie-status-bar__key cherrie-status-bar__key--success">완료 <span class="cherrie-status-bar__n">199</span></li>
    <li class="cherrie-status-bar__key cherrie-status-bar__key--info">진행 <span class="cherrie-status-bar__n">59</span></li>
    <li class="cherrie-status-bar__key cherrie-status-bar__key--danger">막힘 <span class="cherrie-status-bar__n">29</span></li>
    <li class="cherrie-status-bar__key">시작 전 <span class="cherrie-status-bar__n">27</span></li>
  </ul>
</div>
```

## 하지 말 것

- 칸에 상태 색이 아닌 색(브랜드·차트 색)을 쓰지 않는다.
- 한 화면에 큰 막대를 둘 이상 두지 않는다. 요약 타일·사이드바에는 막대 대신 숫자만 둔다.
- 막대를 움직이지 않는다. 데이터를 읽는 표식이 움직이면 값을 잘못 읽는다.

```html
<div class="cherrie-status-bar cherrie-status-bar--lg" role="img" aria-label="웹 40, 앱 30, 서버 20" style="inline-size: min(100%, 280px)">
  <i class="cherrie-status-bar__seg" style="--_n:40; background: var(--cherrie-data-1)"></i>
  <i class="cherrie-status-bar__seg" style="--_n:30; background: var(--cherrie-data-3)"></i>
  <i class="cherrie-status-bar__seg" style="--_n:20; background: var(--cherrie-data-5)"></i>
</div>
```

