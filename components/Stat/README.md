요약 타일. 대시보드의 큰 숫자 하나와 라벨·단위·변화량·작은 추이선을 한 칸에 묶는다.

## 언제 쓰나

- 방문자 수·결제 금액처럼 한눈에 읽는 핵심 수치를 보일 때 쓴다.
- 수치가 많으면 `cherrie-stat-group`으로 묶는다.

### 쓰지 않을 때

- 자세한 비교는 `Table`이나 차트가 맡는다.
- 같은 화면 아래 절들의 건수를 보이고 그 절로 가는 타일은 `SectionSummary`다. `Stat`은 집계 숫자다.

## 마크업

```html
<div class="cherrie-stat-group">
  <div class="cherrie-stat">
    <div class="cherrie-stat__label">방문자</div>
    <div class="cherrie-stat__value">
      <span class="cherrie-stat__number" data-cherrie="stat" id="visitors">1,284</span>
      <span class="cherrie-stat__unit">명</span>
    </div>
    <div class="cherrie-stat__delta cherrie-stat__delta--success">
      <i class="cherrie-icon" data-icon="arrow-up"></i><span>12.4%</span><span class="cherrie-stat__vs">지난주보다</span>
    </div>
    <div class="cherrie-stat__spark" data-cherrie="chart">
      <script type="application/json" data-chart-spec>{"type":"sparkline","title":"방문자 추이","x":{"key":"w","type":"category"},"series":[{"key":"v","label":"방문자"}],"data":[{"w":"1주 전","v":98},{"w":"2주 전","v":104},{"w":"이번 주","v":128}]}</script>
    </div>
  </div>
</div>
```

- 라벨은 `overline`(`font-mono`), 숫자는 `stat` 스타일(600, 줄 높이 1.2, 자간 -0.02em)에 `tabular-nums`다. 제목(700)보다 한 단계 가볍다.
- 변화량은 화살표 아이콘과 글자가 같이 간다. 좋은 쪽은 `cherrie-stat__delta--success`, 나쁜 쪽은 `--cherrie-danger`. 위·아래 방향은 아이콘으로 정한다.
- 스파크라인은 선택이다. `Chart`의 `sparkline`이 그린다(축 없이 선 하나, 마지막 점, 올리면 값). 선은 `data-1`이고 spec은 `Chart`의 문서를 따른다. 옛 `svg.cherrie-stat__spark` 직접 그리기도 그대로 동작한다.
- `cherrie-stat-group`은 타일을 자동 열 격자로 놓는다.
- 단위는 숫자에 붙여 쓴다(「24,000원」). 마크업에 공백 문자를 넣지 않고, 숫자와 단위 사이는 CSS가 2px만 띄운다.
- 한 면 묶음 `cherrie-stat-group--joined`: 따로 선 카드 대신 테두리 하나 안에 칸을 1px 선으로 나눈다. 칸 사이에만 선이 생기고, 넓은 화면에서 마지막 줄이 덜 차도 빈 칸은 흰 면이다. 대시보드 첫 줄처럼 숫자가 한 덩어리로 읽혀야 할 때 쓴다.
- 묶음 정밀도 `data-format`: 묶음에 `data-format="compact"`를 달면 그 묶음의 숫자가 모두 줄인 꼴(`301.2만`, 영어 화면은 `3M`)이 된다. 처음 마크업에 쓴 「3,012,345」도 줄여 그린다. 정확한 값은 화면에 남지 않는다(`title` 말풍선도 달지 않는다). 정확한 값을 읽어야 하는 묶음은 `compact`를 쓰지 않는다. 기본은 `exact`(천 단위 쉼표)다. 한 묶음 안에서 「301.2만」과 「42,118」이 섞이지 않게 묶음 단위로 정한다.

```html
<div class="cherrie-stat-group cherrie-stat-group--joined" data-format="compact">…</div>
```
- 480px 이하에서 `cherrie-stat-group`은 한 줄에 둘씩 놓이고, 큰 숫자는 28px다. 안쪽 여백은 카드와 같은 `pad-box-block`·`pad-box-inline`이라 768px 미만에서 16px다.

## 행동

- `data-cherrie="stat"`은 숫자 요소에 단다. 처음 글자를 자릿수별 칸으로 쪼갠다(움직임 없이).
- `Cherrie.stat.set(el, value)`는 숫자를 묶음의 `data-format` 꼴로 다시 그리고 튀어 오르게 한다. `data-decimals`는 `exact`의 소수 자릿수, `compact`의 줄임 소수 자릿수(기본 1)다.

## 움직임

- transitions.dev의 Number pop-in이다. 자릿수마다 `distance-base` 아래·`blur-small`에서 올라오고, `duration-very-slow`, `cubic-bezier(0.34, 1.45, 0.64, 1)`(토큰에 없어 CSS의 `--_ease`로 둔다), 자릿수 간 70ms다.
- 화면 낭독기에는 숫자 전체가 한 번에 읽힌다.

## 눌리는 타일

- 요약 숫자는 그 조건의 목록으로 가는 입구다. 다른 화면으로 가면 `a.cherrie-stat.cherrie-stat--interactive`, 같은 화면의 목록을 거르면 `button.cherrie-stat.cherrie-stat--interactive[aria-pressed]`다.
- hover는 테두리(`border-strong`), 눌린 거르기 타일은 `accent` 2px 테두리다. 바탕은 바뀌지 않는다. 한 면 묶음 안에서는 테두리가 없으므로 hover에 바탕이 `surface-hover`가 된다.
- hover는 마우스가 있는 기기에서만 걸린다(`(hover: hover)`). 누르는 순간 타일이 99%로 살짝 준다.
- 거르기 타일과 필터 칩이 같은 조건을 가리키면 둘의 눌림을 함께 맞춘다.

## 소비자가 주는 것

- 값·단위·변화량과 그 방향·좋고 나쁨. 숫자는 화면 코드가 데이터에서 센다.

## 해야 할 것

- 변화량에는 비교 기준(「지난주보다」)을 적는다.
- 데이터가 바뀔 때만 `set`을 부른다.

```html
<div class="cherrie-stat" style="inline-size: min(100%, 200px)">
  <div class="cherrie-stat__label">방문자</div>
  <div class="cherrie-stat__value"><span class="cherrie-stat__number">1,284</span><span class="cherrie-stat__unit">명</span></div>
  <div class="cherrie-stat__delta cherrie-stat__delta--success"><i class="cherrie-icon" data-icon="arrow-up"></i><span>12.4%</span><span class="cherrie-stat__vs">지난주보다</span></div>
</div>
```

## 하지 말 것

- ▲▼ 글자로 방향을 쓰지 않는다. 화살표 아이콘을 쓴다.
- 처음 그릴 때마다 숫자를 튀게 하지 않는다. 움직임은 바뀐 순간만이다.

```html
<div class="cherrie-stat" style="inline-size: min(100%, 200px)">
  <div class="cherrie-stat__label">방문자</div>
  <div class="cherrie-stat__value"><span class="cherrie-stat__number">1,284</span><span class="cherrie-stat__unit">명</span></div>
  <div class="cherrie-stat__delta cherrie-stat__delta--success"><span>▲ 12.4%</span></div>
</div>
```

## 좁은 폭과 넘침

- 카드가 자기 폭을 잰다(`container-type: inline-size`). 큰 숫자는 카드 폭에 맞춰 20~28px(`clamp(20px, 13cqi, 28px)`)로 줄고, 자릿수 중간에서 꺾이지 않는다. 자리가 모자라면 단위만 다음 줄로 내려간다. 그래서 카드는 격자 칸이나 블록 폭을 받는 자리에 둔다.
- 휴대폰(480px 이하)에서는 두 열이고, 마지막 카드가 홀로 남으면 두 칸을 다 쓴다. 이때도 숫자 크기는 옆 카드와 같다(넓어진 폭만큼 커지지 않는다).
- 화면 폭 600px 미만에서 한 면 묶음(`--joined`)은 바깥 상자를 버리고 화면 끝까지 붙는다. 쪽 여백(`--cherrie-page-gutter`)만큼 음수 여백을 쓰고, 좌우 테두리·모서리를 없애고 위·아래 선만 `border-subtle`로 남긴다. 칸 바탕은 페이지 바탕(`bg`)이고, 768px 미만 칸 안쪽 여백이 16px이라 1열 숫자가 쪽 제목과 같은 선에서 시작한다. 카드(`cherrie-card`)·대화상자·서랍·바닥 시트·팝오버·앱 틀 상세 안, 그리고 `data-bleed="off"`를 단 요소 안에서는 상자 그대로다.
- 한 면 묶음의 칸 사이 선은 `border-subtle`, 바깥 테두리는 `border`다.
- 한 면 묶음(`--joined`)도 390px에서 두 열이다. 1px 선은 칸 사이에만 생기고, 홀수 마지막 칸은 두 칸을 다 쓴다. 비교 문구(「지난주보다」)는 칸이 좁으면 줄을 바꾼다.
- 보조 문구(`cherrie-stat__vs`)는 혼자 쓰이면 라벨·숫자와 같은 시작선이고, 변화량 뒤에 붙을 때만 4px 띄운다.
