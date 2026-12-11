표처럼 열이 맞는 목록이다. 행마다 앞 표식·제목·분류·끝 칸이 같은 열 폭을 나눠 써서, 제목이 두 줄이 돼도 옆 칸이 위아래로 맞는다.

## 언제 쓰나

- 할 일·요청·변경처럼 「제목이 주인공이고 옆에 짧은 값 몇 개」가 붙는 목록. 상태 표식(열림·끝남)이 앞에 서고, 끝 칸이 진행 정보를 말한다.

### 쓰지 않을 때

- 열 머리·정렬·선택이 필요한 데이터 표는 `Table`·`DataTable`이다. 칸 폭이 행마다 달라도 되는 목록은 `List`다.

## 마크업

```html
<div class="cherrie-row-list" data-cherrie="row-list" style="--_cols: 28px minmax(0, 1fr) max-content max-content max-content">
  <p class="cherrie-row-list__head">할 일 11개 · 완료 9</p>
  <ul class="cherrie-row-list__rows">
    <li class="cherrie-row-list__row" role="button" tabindex="0" data-key="t-12">
      <span class="cherrie-row-list__mark" aria-label="열림"></span>
      <span class="cherrie-row-list__title">큐 조회 응답에 스냅샷 결합</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-2)">API</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end cherrie-row-list__cell--accent">P0</span>
      <span class="cherrie-row-list__cell cherrie-row-list__more"></span>
    </li>
    <li class="cherrie-row-list__row" role="button" tabindex="0" data-key="t-7" data-status="done">
      <span class="cherrie-row-list__mark" aria-label="완료"></span>
      <span class="cherrie-row-list__title">판정·위반 없음 아지트 Command 호출</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-data-2)">API</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">10-13 · <a class="cherrie-link" href="…" target="_blank" rel="noopener">#234<span aria-hidden="true">↗</span></a></span>
      <span class="cherrie-row-list__cell cherrie-row-list__more">+2<span class="cherrie-sr-only"> PR 더 있음</span></span>
    </li>
  </ul>
</div>
```

- 열은 `--_cols`로 준다(기본 `28px minmax(0, 1fr) max-content`). 행은 그 열을 subgrid로 나눠 쓴다. 행 안 칸의 개수와 순서가 열과 같아야 한다.
- 앞 표식(`__mark`): 없음 = 열림(빈 원), `data-status="done"` = 끝남(채움 원 + 체크, 제목이 한 단계 옅어진다), `data-status="blocked"` = 막힘(빨간 테두리 원). 표식에 `aria-label`로 낱말을 준다.
- 제목(`__title`)은 두 줄까지 보이고 넘치면 자른다. 전체 제목은 행을 열면 나오는 상세에 둔다. 행의 `title` 말풍선에 두지 않는다(손가락 화면에는 마우스 올림이 없다). 아랫줄 설명은 `<small>`이다.
- 분류(`__kind`)는 색 점과 낱말이다. 상태가 아니므로 상태 색이 아니라 차트 색(`--_c: var(--cherrie-data-1)` …)을 쓰고, 한 제품 안에서 분류마다 색을 고정한다.
- 끝 칸(`__cell--end`)은 오른쪽 정렬이고 본문 글꼴에 `tabular-nums`다(날짜·번호의 자릿수 폭이 같다). 상태에 따라 한 칸이 다른 값을 맡는다: 열린 일은 우선순위(`--accent` P0, `--strong` P1), 끝난 일은 완료일과 PR. 둘 이상이면 첫 개만 끝 칸에 두고, 나머지 수 `+n`은 **끝 칸 뒤의 따로 된 열**(`__cell __more`)에 두고, 나머지 PR 번호는 상세에 보인다. 끝 칸 안에 붙이면 그 줄만 날짜·번호가 왼쪽으로 밀려 열이 어긋난다. `+n`이 없는 줄도 빈 칸으로 자리를 지킨다.
- 머리(`__head`)는 표지 한 줄이다(건수는 데이터에서 센다).
- 행 높이 하한은 표 행과 같은 밀도 역할 `row-h`(`compact` 33 · `regular` 45 · `spacious` 55px, 아래 선 포함)다. 위아래 여백은 10px이고, 오른쪽 여백은 `pad-box-inline`(768px 이상 20, 미만 16)이다. 왼쪽은 앞 표식 칸(28px 가운데 18px 원)의 빈 4px만큼 덜어 16(768px 미만 12)이다. 행 안 단추는 `control-h-row`다.

## 행동

- `data-cherrie="row-list"`: `role="button"` 행을 누르거나 Enter·Space를 누르면 `cherrie-row-list:open`(`detail.key`·`detail.row`)이 난다. 상세 칸(`Cherrie.get(앱 틀).openDetail(칸 id, 행)`)을 열 때 쓴다.
- 행 안의 링크·단추는 행보다 먼저 받는다. PR 번호를 눌러도 행이 열리지 않는다.
- 다른 화면으로 가는 행은 `a.cherrie-row-list__row`로 쓴다. 그때는 행 안에 링크를 두지 않는다.
- 고른 행은 `aria-selected="true"`(`accent-soft` 바탕)다.
- 눌리는 행(`role="button"`·`a`)은 포인터를 올리면(`hover: hover` 화면만) `surface-hover`, 누르는 동안 `surface-pressed`다. 손가락 화면에서는 손을 뗀 뒤 hover 바탕이 남지 않는다.

## 소비자가 주는 것

- 행 데이터와 열 구성. **값이 있는 열만 만든다** — 모든 행에서 비는 열은 `--_cols`에서 빼고 칸도 그리지 않는다(`patterns.md` 「목록은 줄이고 상세는 고정한다」).
- 목록 폭이 480px 미만일 때 숨길 칸에는 `data-collapse`를 단다.

## 하지 말 것

- 분류에 상태 색(초록·빨강)을 쓰지 않는다.
- 행마다 칸 수를 다르게 두지 않는다. 열이 어긋난다. 값이 없는 칸은 빈 `<span>`으로 자리를 지킨다.
- 우선순위·완료일·PR을 따로 열로 늘리지 않는다. 끝 칸 하나가 상태에 맞는 값을 맡는다.

```html
<div class="cherrie-row-list" style="--_cols: 28px minmax(0, 1fr) max-content max-content; inline-size: min(100%, 320px)">
  <ul class="cherrie-row-list__rows">
    <li class="cherrie-row-list__row">
      <span class="cherrie-row-list__mark" aria-label="열림"></span>
      <span class="cherrie-row-list__title">큐 조회 응답에 스냅샷 결합</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-success)">API</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">P0</span>
    </li>
    <li class="cherrie-row-list__row">
      <span class="cherrie-row-list__mark" aria-label="열림"></span>
      <span class="cherrie-row-list__title">최근 수정 시각 표시</span>
      <span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind" style="--_c: var(--cherrie-danger)">웹</span></span>
      <span class="cherrie-row-list__cell cherrie-row-list__cell--end">P1</span>
    </li>
  </ul>
</div>
```

## 좁은 폭

RowList는 목록 폭이 480px 미만이면 줄을 쌓는다(2026-12-07에 「줄을 쌓지 않는다」에서 바꿨다). 390px 휴대폰(목록 폭 358px)에서 한 줄로 두면 제목 칸이 120px 남짓으로 줄어 가장 중요한 제목이 가장 좁아졌기 때문이다.

- 첫 줄은 표식과 제목이다. 제목이 목록 폭을 다 쓴다. 둘째 줄에 나머지 칸(분류·날짜·번호)이 제목 시작선에서 한 줄로 서고, 끝 칸(`--end`)은 행 끝에 붙어 위아래 행끼리 맞는다.
- 기준은 화면 폭이 아니라 목록(`cherrie-row-list`) 폭이다(컨테이너 쿼리). 넓은 화면 안의 좁은 칸에서도 같은 모양이다. 그래서 RowList는 놓인 칸의 폭을 다 쓰는 자리에 둔다. 내용 폭으로 줄어드는 칸(`width: fit-content`, 가운데 정렬 격자의 칸)에 넣으면 폭이 0으로 잡힌다.
- 좁은 목록에서는 `[data-collapse]` 칸이 숨고, 비어 있는 `__more` 칸은 자리를 차지하지 않는다. 둘째 줄의 시작선은 숨은 칸을 건너뛰고 처음 보이는 칸이 잡는다. 제목 바로 뒤가 `data-collapse` 칸이어도 분류가 제목 시작선에 선다.
- 좁은 목록의 `+n`은 끝 칸 앞에 선다(「+3 10-07 · #191」). 끝 칸 뒤에 두면 `+n`이 있는 줄만 끝 칸이 왼쪽으로 밀려 위아래 행의 끝선이 어긋난다.
- 제목은 두 줄까지 꺾이고, 넘치면 자른다. 전체 제목은 상세에 있다. 끝 칸은 줄을 바꾸지 않는다.
- 390px 캡처에서 볼 것: 제목이 첫 줄의 폭을 다 쓰는가, 둘째 줄 칸이 제목 시작선에서 시작하는가, 끝 칸 날짜·번호가 위아래로 맞는가.
