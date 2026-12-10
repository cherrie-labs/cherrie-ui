열 격자다. 고정 열, 자동 열, 칸 걸치기를 갖고 768px 미만에서는 한 열이 된다.

## 언제 쓰나

- 카드·요약 타일·폼 칸을 같은 너비의 열로 놓을 때 쓴다.
- 칸 개수에 맞춰 열 수가 알아서 정해지게 하려면 자동 열(`cherrie-grid--auto`)을 쓴다.

### 쓰지 않을 때

- 한 줄로 흐르고 줄이 바뀌기만 하면 되는 것은 `Cluster`다.

## 마크업

```html
<div class="cherrie-grid cherrie-grid--3 cherrie-grid--gap-24">…</div>

<div class="cherrie-grid cherrie-grid--12">
  <div class="cherrie-grid__span-8">…</div>
  <div class="cherrie-grid__span-4">…</div>
</div>

<div class="cherrie-grid cherrie-grid--auto" style="--_min: 200px">…</div>

<div class="cherrie-grid cherrie-grid--12 cherrie-grid--gap-section cherrie-grid--top cherrie-grid--align-heads">
  <section class="cherrie-grid__span-7 cherrie-section"><div class="cherrie-section__header">…</div><div class="cherrie-table-wrap">…</div></section>
  <section class="cherrie-grid__span-5 cherrie-section"><div class="cherrie-section__header">…</div><ul class="cherrie-list cherrie-list--card">…</ul></section>
</div>
```

- 고정 열: `cherrie-grid--2|3|4|6|12`. 768px 미만에서는 전부 한 열이다.
- 자동 열: `cherrie-grid--auto`. 칸의 최소 너비는 `--_min`(기본 240px)이고, 남는 폭은 칸이 나눠 가진다.
- 칸 걸치기: `cherrie-grid__span-2|3|4|5|6|7|8|9|10|12`, 한 줄을 다 쓰는 `cherrie-grid__full`. 12칸을 나누는 짝(2+10, 3+9, 4+8, 5+7, 6+6)이 모두 있다. 한 열로 접히면 풀린다. 없는 이름(예: `span-11`)은 오류 없이 한 칸짜리가 되니 이 목록에서만 고른다.
- 간격: 없으면 절 안 덩어리 사이(`gap-block`, `regular` 16 · `compact` 12 · `spacious` 24)다. 큰 열 사이는 `cherrie-grid--gap-section`(`regular` 32)이다. 숫자 변형 `cherrie-grid--gap-8|12|16|24|32`는 밀도가 바뀌어도 그대로다. 맞춤은 `cherrie-grid--top`.
- 나란한 절의 본문 윗선: `cherrie-grid--align-heads`. 같은 줄에 놓인 절(`cherrie-section`, 자식은 머리와 본문 둘)이 머리 행과 본문 행을 함께 쓴다(subgrid). 한쪽 머리에만 단추나 두 줄 설명이 있어도 두 절의 목록·표 상자가 같은 높이에서 시작한다. 본문 상자는 제 내용 높이에서 끝난다(본문 행 높이는 긴 쪽이 정하지만 짧은 쪽 상자가 그만큼 늘어나지 않는다). 절을 칸 걸치기 클래스와 함께 격자 바로 아래에 둔다(감싸는 `div`를 두지 않는다). 768px 미만에서 한 열로 접히면 걸리지 않는다. 쪽 검사 「나란한 절 윗선」이 윗선 어긋남과, 본문 상자가 내용보다 8px 넘게 길어 아래가 비는 것을 경고한다.

## 움직임

없다.

## 소비자가 주는 것

- 칸이 될 자식. 칸 걸치기는 12열 위에서 합이 12가 되게 쓴다.

## 해야 할 것

- 자식 안의 긴 글이 칸을 밀어내지 않는다(자식에 `min-width: 0`이 걸려 있다).
- 열 수보다 칸 너비가 중요하면 자동 열을 쓴다.

```html
<div class="cherrie-grid cherrie-grid--2 cherrie-grid--gap-8" style="inline-size: min(100%, 240px)">
  <div class="cherrie-card"><div class="cherrie-card__body cherrie-text cherrie-text--truncate">https://example.com/reports/2026/q3/summary</div></div>
  <div class="cherrie-card"><div class="cherrie-card__body">3분기</div></div>
</div>
```

## 하지 말 것

- 자식에 너비를 직접 주어 열을 흉내 내지 않는다.
- 폭이 아니라 컨테이너 크기에 맞춰야 하는 틀(AppShell 안 등)에 고정 열을 믿고 쓰지 않는다. 접힘은 화면 폭 기준이다.

```html
<div style="inline-size: min(100%, 240px)">
  <div class="cherrie-card" style="display: inline-block; inline-size: 48%"><div class="cherrie-card__body">1열</div></div>
  <div class="cherrie-card" style="display: inline-block; inline-size: 48%"><div class="cherrie-card__body">2열</div></div>
</div>
```

