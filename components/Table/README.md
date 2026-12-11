행과 열로 읽는 데이터 표의 마크업 층. 행 높이, 고정 열, 선택·동작·펼침 열, 정렬 머리, 불러오는 중과 빈 상태까지 클래스로 입힌다. 표는 읽기용이다 — 찾기·고르기·쪽 나눔이 필요하면 `DataTable`을 쓴다.

## 언제 쓰나

- 같은 속성을 가진 항목 여럿을 비교하며 읽을 때 쓴다(주문 목록, 팀원 목록).

### 쓰지 않을 때

- 행이 20개를 넘거나 찾기·고르기·일괄 처리가 필요하면 `DataTable`이 맞다. 이 문서의 클래스는 `DataTable` 안에서도 그대로 쓰인다.
- 항목마다 읽을 것이 많고 속성이 적으면 `Card` 목록이 낫다.

## 마크업

```html
<div class="cherrie-table-wrap cherrie-table-wrap--scroll" style="--_max:480px">
  <table class="cherrie-table cherrie-table--compact cherrie-table--fixed">
    <caption>팀원</caption>
    <thead><tr>
      <th scope="col" class="cherrie-table__select">…cherrie-check…</th>
      <th scope="col" class="cherrie-table__sticky" aria-sort="ascending">
        <button type="button" class="cherrie-table__sort">이름 <svg>
          <polyline class="cherrie-table__sort-up" …/><polyline class="cherrie-table__sort-down" …/></svg></button>
      </th>
      <th scope="col" class="cherrie-table__num">프로젝트</th>
      <th scope="col" class="cherrie-table__actions"><span class="cherrie-sr-only">동작</span></th>
    </tr></thead>
    <tbody>
      <tr aria-selected="true">
        <td class="cherrie-table__select">…</td>
        <td class="cherrie-table__sticky"><span class="cherrie-table__primary">김하늘</span>
          <span class="cherrie-table__sub">haneul.kim@example.com</span></td>
        <td class="cherrie-table__num">12</td>
        <td class="cherrie-table__actions"><button class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm" aria-label="…">…</button></td>
      </tr>
    </tbody>
  </table>
</div>
```

| 클래스 | 뜻 |
| --- | --- |
| `cherrie-table--compact` · `--comfortable` | 이 표 하나만 행 높이를 33px · 55px로 바꾼다(기본은 사이트 밀도의 `row-h`). 손가락 화면·640px 미만에서 `--compact`는 45px다 |
| `cherrie-table--single` | 보조 줄(`cherrie-table__sub`)을 숨겨 모든 행을 한 줄 행 높이로 둔다. `DataTable`의 「한 줄」 탭이 단다 |
| `cherrie-table--fixed` | 고정 배치. 열 너비는 `col`로 준다 |
| `cherrie-table-wrap--scroll` | 세로 스크롤. 높이는 `--_max`(기본 480px), 머리는 위에 붙는다 |
| `cherrie-table__sticky` | 첫 열 고정. 오른쪽 구분선은 같은 칸의 안쪽 그림자(`inset -1px 0 var(--cherrie-border)`)라 아래 선과 끊기지 않는다 |
| `cherrie-table__select` | 선택 열(폭 40px, `cherrie-check`를 가운데). 선택된 행은 `aria-selected="true"` |
| `cherrie-table__actions` | 행 동작 열. 포인터에서는 행에 올리거나 포커스가 들어올 때만 진하고, 터치에서는 늘 보인다 |
| `cherrie-table__truncate` | 안쪽 요소를 한 줄로 줄인다. 폭은 `--_w`(기본 240px). 남는 폭을 가질 열의 칸(`td.cherrie-table__primary`) 안에서는 열 폭을 다 쓴다. 전체 글은 펼친 행(`cherrie-table__detail`)이나 행을 열면 나오는 상세에 둔다. `title` 말풍선에만 두지 않는다 |
| `cherrie-table__sub` | 칸 안의 두 번째 줄(`text-3`) |
| `[data-collapse]`(th·td) | 상세 칸이 열려 본문이 좁아지면 접히는 열. 같은 열의 머리와 칸에 모두 단다 |
| `cherrie-table__group` · `cherrie-table__group-name` | 묶음 머리 행(`tr`). 아래 행들을 묶는 이름 줄로, 바탕이 `surface-sunken` 한 단계이고 이름은 굵다. 보조 줄은 `cherrie-table__sub`, 묶음 합계는 오른쪽 `cherrie-table__num` 칸이다 |
| `cherrie-table__expand` · `tr.cherrie-table__detail` | 펼침 단추(`aria-expanded`)와 `colspan` 상세 행. 단추는 24×24px이고, 손가락 화면·640px 미만에서는 보이는 크기를 두고 누름 범위만 44×44px로 넓힌다 |
| `cherrie-table__sort` | 정렬 머리 단추. 모양이 `aria-sort`를 따른다(위아래 → 위 → 아래) |
| `tbody[aria-busy="true"]` · `tr.cherrie-table__loading` | 스켈레톤 행 |
| `tr.cherrie-table__empty` | 빈 행. 안에 `cherrie-empty cherrie-empty--compact` |
| `cherrie-table__primary` · `cherrie-table__num` · `cherrie-table__row--interactive` | 주된 글자 · 숫자 열 · 눌리는 행. 눌리는 행은 포인터를 올리면(`hover: hover` 화면만) `surface-hover`, 누르는 동안 `surface-pressed`다 |
| `th.cherrie-table__primary`(열 머리) · `col.cherrie-table__primary` | 남는 폭을 가질 열. 표 하나에 한 열이다. 이 열이 표의 남는 폭을 모두 갖고(`width: 100%`, 최소 `--_min` 기본 160px. 짧은 이름 열처럼 하한이 커서 좁은 화면에서 표를 미는 열은 `style="--_min: var(--cherrie-space-96)"`로 내린다), 다른 열은 내용 폭으로 준다. 다른 열 머리는 줄을 바꾸지 않는다. 이름·제목·상품 같은 글 열에 단다 |
| `td.cherrie-table__primary` | 남는 폭을 가질 열의 칸. 칸 안 말줄임 글(`cherrie-table__truncate`)이 240px에서 멈추지 않고 열 폭을 다 쓰며, 표의 최소 폭을 늘리지 않는다. 칸 글자는 주된 글자(굵기 500, 본문 색)다 |
| `td.cherrie-table__primary`와 같은 행의 `cherrie-table__nowrap` 칸 | 식별자 표(API 참조). 식별자 칸에 `cherrie-table__nowrap`, 설명 칸에 `cherrie-table__primary`를 단다. 같은 행에 꺾지 않는 칸이 있으면 열 머리에 표시가 없어도 설명 열이 남는 폭을 모두 갖고, 식별자 열은 내용 폭에 맞는다. 좁은 화면에서 식별자 칸의 꺾기를 풀면(`white-space: normal`) 같은 폭 규칙 안에서 설명 칸도 `width: auto`로 돌린다. 그러지 않으면 식별자 열이 최소 폭까지 눌려 두 글자씩 꺾인다 |
| `cherrie-table__muted` · `cherrie-table__danger` | 칸 안 짧은 상태 값의 글자색(`text-2` · `danger-text` 600). 칸 글자 크기를 그대로 둔다. `cherrie-text--*`는 본문 글자를 다시 정해 칸 글자와 크기가 갈린다 |
| `cherrie-table--stack` + `cherrie-table-wrap--stack` | 감싸개가 640px 미만이면 행을 2~3줄 목록 모양으로 쌓는다. 칸 자리는 `data-narrow`(아래 「좁은 폭」) |

- 행 높이는 밀도 역할 `row-h`다. 한 줄 행은 `compact` 33px · `regular` 45px · `spacious` 55px(아래 선 1px 포함)이고, 손가락 화면·640px 미만에서는 45 · 45 · 55px다. 글자 칸의 위아래 여백은 `pad-row-block`(6 · 12 · 16px, 손가락 화면·640px 미만 12 · 12 · 16px)이다. 한 줄 글자는 행 높이에 꼭 맞고, 줄이 감기는 칸(긴 설명 열)은 여백을 그대로 두고 행이 늘어난다. 행 안 단추·입력 칸·선택 상자·체크 상자·스위치·배지·태그·아바타·펼침 단추(와 그 묶음 `cherrie-tag-group`·`cherrie-menu-anchor` 등)를 칸의 바로 아래 자식으로 둔 칸은 위아래 여백을 `(row-h − 1 − control-h-row) ÷ 2`(2 · 6 · 11px, 손가락 화면·640px 미만 0 · 0 · 5px)로 줄인다. 그래서 높이가 `control-h-row` 이하인 요소가 든 행도 한 줄 행과 같은 높이다. 복사 단추가 붙은 이름(`CopyButton`의 `cherrie-copy-text`)도 조작 요소로 본다. 이름 칸 글자(`cherrie-table__primary`·`cherrie-table__nowrap`)에 한 겹 싸여 있거나, 조작 요소(`cherrie-copy-text`·단추·배지·태그)만 든 `cherrie-cluster`에 모여 있어도 같다. 요소를 제목·설명과 함께 다른 상자 안에 넣은 칸은 여러 줄 칸으로 보고 `pad-row-block`을 지킨다. 행 안 단추·입력 칸은 `control-h-row`(28 · 32 · 32px)가 되고, `cherrie-btn--sm`·`cherrie-input--sm`·`cherrie-select--sm`을 적어도 같은 높이다. 빈 상태·상세 행 안의 단추는 제 크기 그대로다.
- 보조 줄(`cherrie-table__sub`)이 있는 두 줄 행은 위아래 여백 `pad-row-block`을 둔다. 보조 줄과 조작 요소가 한 칸에 함께 있어도 여백을 줄이지 않는다. 행 높이는 `compact` 49 · `regular` 61 · `spacious` 71px다.
- `cherrie-table--single`은 보조 줄을 화면에서만 숨긴다(`cherrie-sr-only`와 같은 방식). 화면 낭독기는 보조 줄을 그대로 읽는다. 640px 미만에서 쌓인 표(`cherrie-table--stack`)는 보조 줄을 숨기지 않는다.
- 첫 칸 왼쪽과 끝 칸 오른쪽 여백은 상자 안쪽 여백 `pad-box-inline`(768px 이상 20px, 미만 16px)이라 같은 열의 카드 글자와 시작선이 맞는다. 칸과 칸 사이는 16px다. 640px 미만에서 쌓인 표는 이 여백을 0으로 되돌리고 행 여백에서 시작한다.
- 머리 칸은 둘로 갈린다. `thead`·`scope="col"`은 옅은 바탕에 위에 붙는 열 머리이고, `tbody`의 `<th scope="row">`는 칸처럼 읽히는 행 머리(본문 글자색, 12px 아닌 13px, 붙지 않음)다.
- 열 머리는 낱말 단위로 줄을 바꾼다. 긴 머리가 열을 넓히지 않는다. 숫자 열 머리(`cherrie-table__num`)와 동작 열만 한 줄이다. 남는 폭을 가질 열(`th.cherrie-table__primary`)이 있는 표에서는 그 열을 뺀 모든 열 머리가 한 줄이다.
- **남는 폭을 가질 열은 하나다.** 짧은 열은 내용 폭(`width: 1%`, 한 줄)이다: 숫자 칸(`cherrie-table__num`), 꺾지 않는 칸(`td.cherrie-table__nowrap`), 배지 하나만 든 상태 칸, 펼침 단추만 든 칸, `DataTable`의 숫자·날짜 열 머리(`data-type="number"`·`"date"`, 스크립트가 그 열 칸에 `cherrie-table__nowrap`을 단다). 그래서 남는 폭은 짧은 열이 아닌 글 열로 간다. 글 열이 둘 이상이면(이름과 역할, 함수와 하는 일) 남는 폭을 가질 열 머리 하나에 `cherrie-table__primary`를 단다. 말줄임 글(`cherrie-table__truncate`)이 든 열이 그 열이면 칸에도 `cherrie-table__primary`를 달아 240px에서 멈추지 않게 한다. 한 열이 절반 넘게(48px 이상) 비는데 다른 열 글이 두 줄로 꺾이거나 말줄임으로 잘리면 쪽 검사 「열 폭 불균형」이 실패다(샘플 사이트와 부품 미리보기).
- 본문 폭(`content-max` 1200)보다 넓은 쪽(`.cherrie-page[data-width="full"]`, 2560 화면에서 1680)에서는 이 규칙을 풀어 남는 폭을 열마다 내용 폭에 비례해 나눈다. 한 열에 몰면 이름 뒤로 1,000px 가까이 비어 표 상자 안 한쪽만 빈다. 이 폭에서는 짧은 열이 꺾일 일이 없다. `--widths`로 1600px 이상을 찍으면 쪽 검사 「한 열 몰림」(경고)이 한 열이 표 폭의 40% 넘게 비는지 본다.
- 오른쪽 정렬 숫자 열(`th.cherrie-table__num`) 머리의 정렬 화살표(`cherrie-table__sort`)는 글자 왼쪽에 있다. 머리 글자의 오른쪽 끝이 값의 오른쪽 끝과 한 선에 선다. `data-type="number"`만 단 왼쪽 정렬 열(번호·마감일)은 화살표가 글자 뒤에 남아 머리 글자의 시작이 값의 시작과 맞는다.
- 좁은 칸(640px 안팎)에 넣는 표는 열을 줄이거나(대시보드 「나에게 배정된 이슈」는 우선순위 열을 뺐다), 쌓기 표(`cherrie-table--stack`)로 둔다. 1200px 화면에서 표가 가로로 밀리면 쪽 검사 「표 가로 스크롤」 경고다(첫 열 고정 표는 뺀다).
- 남는 폭을 가질 열이 있는 표에서 다른 열은 내용 폭까지 준다. 띄어쓰기가 있는 짧은 값(날짜·결제 수단·금액 보조 줄)의 칸에는 `cherrie-table__nowrap`을 단다. 달지 않으면 그 열이 낱말 폭까지 줄어 줄이 감긴다. 꺾지 않는 칸 안의 태그 묶음(`cherrie-tag-group`)도 한 줄이다. 칸 안의 인라인 코드(`code`), 날짜·시각(`<time>`), 숫자 칸(`td.cherrie-table__num`, 「12 / 24」)은 클래스 없이도 한 줄이다. 날짜는 `<time datetime="…">10-17 09:12</time>`으로 감싼다. 감싸지 않은 「10-17 09:12」는 날짜와 시각 사이에서 꺾인다. 좁은 화면에서는 남는 폭을 가질 열이 먼저 `--_min`까지 줄고, 그래도 모자라면 표가 가로로 밀린다.

## 움직임

- 데이터를 읽는 표는 움직이지 않는다. 정렬·필터로 행이 바뀌어도 애니메이션이 없다.
- 움직이는 것은 펼침 갈매기의 회전(`duration-fast`)뿐이다.

## 소비자가 주는 것

- `caption`이나 `aria-label`, 모든 머리 칸의 `scope="col"`.
- 정렬 머리의 `aria-sort`와 정렬 처리, 선택 상태, 행 클릭·Enter 처리. 이 모두를 대신 해 주는 것이 `DataTable`이다.
- 숫자는 천 단위 쉼표를 찍고 단위는 머리에 둔다.

## 해야 할 것

- 숫자 열은 오른쪽으로 맞춘다. 상태는 낱말이 든 `Badge`로 보인다.
- 아이콘 단추에는 `aria-label`을 단다.
- 불러오는 중에는 `aria-busy`와 스켈레톤을, 비면 첫 동작이 있는 빈 행을 둔다.

```html
<div class="cherrie-table-wrap" style="inline-size: min(100%, 300px)"><table class="cherrie-table">
  <thead><tr><th>주문</th><th class="cherrie-table__num">금액</th><th>상태</th></tr></thead>
  <tbody>
    <tr><td>#1042</td><td class="cherrie-table__num">12,900원</td><td><span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>완료</span></td></tr>
    <tr><td>#1041</td><td class="cherrie-table__num">29,000원</td><td><span class="cherrie-badge cherrie-badge--warning"><span class="cherrie-badge__dot"></span>대기</span></td></tr>
  </tbody>
</table></div>
```

## 하지 말 것

- 상태를 점이나 색 하나로만 말하지 않는다.
- 화면 배치를 잡으려고 표를 쓰지 않는다.
- 행 전체를 누르게 하면서 안에 단추를 겹쳐 두지 않는다.
- 행 높이 변형이나 `--_max`를 인라인 값으로 새로 만들지 않는다. 정해진 변형 중에서 고른다.

```html
<div class="cherrie-table-wrap" style="inline-size: min(100%, 300px)"><table class="cherrie-table">
  <thead><tr><th>주문</th><th class="cherrie-table__num">금액</th><th>상태</th></tr></thead>
  <tbody>
    <tr><td>#1042</td><td class="cherrie-table__num">12,900원</td><td><span class="cherrie-status-dot cherrie-status-dot--success" aria-hidden="true"></span></td></tr>
    <tr><td>#1041</td><td class="cherrie-table__num">29,000원</td><td><span class="cherrie-status-dot cherrie-status-dot--warning" aria-hidden="true"></span></td></tr>
  </tbody>
</table></div>
```

## 선 두 단계

- 바깥 틀과 열 머리 아래 선은 `border`, 행 사이(행 머리 칸·`td`·쌓인 행)는 한 단계 옅은 `border-subtle`이다. 고정 첫 열의 세로선(안쪽 그림자)은 `border` 그대로다.
- 열 묶음 머리(`th[scope="colgroup"]`)는 13px·600 글자에 `bg-subtle` 바탕이다. 여러 칸을 덮는(`colspan`) 칸에는 첫 열 고정의 세로선을 긋지 않는다.
- 정렬 화살표(`cherrie-table__sort`)는 정렬된 열(`aria-sort`)에만 늘 보인다. 나머지 열은 머리에 포인터를 올리거나 키보드 초점이 왔을 때만 보인다.

## 좁은 폭과 넘침

- 숫자 칸(`cherrie-table__num`)은 본문 글꼴에 `tabular-nums`다. 같은 화면의 다른 금액과 숫자 모양이 같다.
- `cherrie-table-wrap`이 가로로 넘치면 더 있는 쪽 끝에 안쪽 그림자가 생긴다. 넘침은 스크립트(`bundle.js` 코어)가 재어 `data-overflow-start`·`data-overflow-end`를 단다. 첫 열이 고정된 표는 시작 쪽 그림자 대신 고정 칸의 구분선이 그 몫을 한다.
- 감싸개는 표와 그림자를 한 칸에 겹치는 격자(`minmax(min-content, 1fr)`)다. 표 말고 다른 요소를 감싸개에 직접 넣지 않는다.
- 상세 행 안에 하위 표(`td > .cherrie-table`)를 두면 칸 여백 없이 부모 열 격자에 붙는다. DataTable이 부모 열 폭을 복사해 숫자 열을 위아래로 맞춘다.

## 좁은 폭

화면 폭 640px 미만에서 감싸개(`cherrie-table-wrap`)는 바깥 상자를 버리고 화면 끝까지 붙는다. 쪽 여백(`--cherrie-page-gutter`)만큼 음수 여백을 쓰고, 좌우 테두리·모서리를 없애고 위·아래 선만 `border-subtle`로 남긴다. 첫 칸·끝 칸(쌓인 표는 행 좌우)의 안쪽 여백이 `--cherrie-page-gutter`와 같아져 행 글자가 쪽 제목과 같은 선(16px)에서 시작한다. 첫 칸이 선택 칸(`cherrie-table__select`)이면 칸이 그만큼 넓어져 체크 상자 왼쪽이 같은 선에 온다. 칸 바탕은 페이지 바탕(`bg`)이라 어두운 테마에서도 표만 다른 띠가 되지 않는다. 카드(`cherrie-card`)·대화상자·서랍·바닥 시트·팝오버·앱 틀 상세 안, 그리고 `data-bleed="off"`를 단 요소 안에서는 상자 그대로다.

쌓인 표의 행 사이 선은 글자 시작선(16px)에서 오른쪽 끝까지 긋는다. 선은 행의 배경 그림이라 고른 행·눌린 행의 바탕이 바뀌어도 남는다.

수식어가 없는 `cherrie-table`은 390px에서도 표 모양을 지키고 가로로 스크롤한다. 행을 목록 모양으로 쌓으려면 표에 `cherrie-table--stack`, 감싸개에 `cherrie-table-wrap--stack`을 단다. 감싸개가 컨테이너(`cherrie-table-stack`)이고, 감싸개 폭이 640px보다 좁을 때만 쌓는다. `DataTable`은 이 수식어를 스스로 단다.

```html
<div class="cherrie-table-wrap cherrie-table-wrap--stack">
  <table class="cherrie-table cherrie-table--stack">
    <thead>…</thead>
    <tbody><tr>
      <td data-narrow="title"><span class="cherrie-table__primary">A-20418</span><span class="cherrie-table__sub">무선 이어폰 외 1건</span></td>
      <td data-narrow="meta">김하늘</td>
      <td data-narrow="end"><span class="cherrie-badge cherrie-badge--info">…배송 중</span></td>
      <td class="cherrie-table__num" data-narrow="end">128,000원</td>
    </tr></tbody>
  </table>
</div>
```

| `data-narrow` | 640px 미만에서 |
| --- | --- |
| `title` | 1행 왼쪽. 남은 폭을 다 쓰고, `cherrie-table__sub`가 그 아래 둘째 줄이 된다 |
| `end` | 1행 오른쪽, 한 줄. 금액·상태·동작 단추 |
| `meta` | 2행. 칸끼리 「 · 」로 이어진 한 줄이고 `type-body-sm`·`text-2`다 |
| `block` | 메타 줄 아래에서 한 줄을 다 쓴다. 칸끼리 「·」로 잇지 않는다. 설명 문장·색 견본처럼 긴 칸에 쓴다. `data-label="쓰임"`을 달면 그 글자가 칸 위에 작은 이름표로 붙는다(열 머리가 숨으므로). 값이 빈 `block` 칸은 이름표와 함께 숨는다. 1행 제목 칸(`title`)도 문장이라 짝이 필요하면 `data-label`을 달아 같은 이름표를 붙인다 |
| `hide` | 숨김 |
| (없음) | `td`는 `meta`, `tbody`의 행 머리 `th`는 `title`로 본다 |

- 열 머리(`thead`)는 화면에서만 숨고 화면 낭독기에는 남는다. 칸 여백·선·바탕은 없어지고 행이 바탕과 아래 선을 맡는다. 행 여백은 `space-12` `space-16`, 최소 높이는 44px다.
- 선택 칸(`cherrie-table__select`)과 `[data-collapse]` 칸은 숨는다. 표에 `data-narrow-select`를 달면 선택 칸이 1행 맨 앞에 나온다.
- 고정 열(`cherrie-table__sticky`)과 가로 넘침 그림자는 이 폭에서 꺼진다. 상세 행·묶음 머리 행·빈 행은 한 칸이 줄을 다 쓴다.
- 390px 캡처에서 볼 것: 표가 가로로 밀리지 않는가, 1행 오른쪽 값이 줄을 바꾸지 않는가, 2행 첫 값 앞에 「·」가 없는가.
