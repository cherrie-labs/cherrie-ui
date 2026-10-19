행과 열로 읽는 데이터 표의 마크업 층. 행 높이, 고정 열, 선택·동작·펼침 열, 정렬 머리, 불러오는 중과 빈 상태까지 클래스로 입힌다. 표는 읽기용이다 — 찾기·고르기·쪽 나눔이 필요하면 `DataTable`을 쓴다.

## 언제 쓰나

- 같은 속성을 가진 항목 여럿을 비교하며 읽을 때 쓴다(주문 목록, 팀원 목록).
- 행이 20개를 넘거나 찾기·고르기·일괄 처리가 필요하면 `DataTable`이 맞다. 이 문서의 클래스는 `DataTable` 안에서도 그대로 쓰인다.
- 항목마다 읽을 것이 많고 속성이 적으면 `Card` 목록이 낫다.

## 마크업

```html
<div class="ui-table-wrap ui-table-wrap--scroll" style="--_max:480px">
  <table class="ui-table ui-table--compact ui-table--fixed">
    <caption>팀원</caption>
    <thead><tr>
      <th scope="col" class="ui-table__select">…ui-check…</th>
      <th scope="col" class="ui-table__sticky" aria-sort="ascending">
        <button type="button" class="ui-table__sort">이름 <svg>
          <polyline class="ui-table__sort-up" …/><polyline class="ui-table__sort-down" …/></svg></button>
      </th>
      <th scope="col" class="ui-table__num">프로젝트</th>
      <th scope="col" class="ui-table__actions"><span class="ui-sr-only">동작</span></th>
    </tr></thead>
    <tbody>
      <tr aria-selected="true">
        <td class="ui-table__select">…</td>
        <td class="ui-table__sticky"><span class="ui-table__primary">김하늘</span>
          <span class="ui-table__sub">haneul.kim@example.com</span></td>
        <td class="ui-table__num">12</td>
        <td class="ui-table__actions"><button class="ui-btn ui-btn--ghost ui-btn--icon ui-btn--sm" aria-label="…">…</button></td>
      </tr>
    </tbody>
  </table>
</div>
```

| 클래스 | 뜻 |
| --- | --- |
| `ui-table--compact` · `--comfortable` | 셀 세로 `space-6` · `space-16`(기본 `space-12`) |
| `ui-table--fixed` | 고정 배치. 열 너비는 `col`로 준다 |
| `ui-table-wrap--scroll` | 세로 스크롤. 높이는 `--_max`(기본 480px), 머리는 위에 붙는다 |
| `ui-table__sticky` | 첫 열 고정. 가로로 밀면 오른쪽에 `border` 선이 생긴다 |
| `ui-table__select` | 선택 열(폭 40px, `ui-check`를 가운데). 선택된 행은 `aria-selected="true"` |
| `ui-table__actions` | 행 동작 열. 포인터에서는 행에 올리거나 포커스가 들어올 때만 진하고, 터치에서는 늘 보인다 |
| `ui-table__truncate` | 안쪽 요소를 한 줄로 줄인다. 폭은 `--_w`(기본 240px). `title`로 전체를 보인다 |
| `ui-table__sub` | 칸 안의 두 번째 줄(`text-3`) |
| `[data-collapse]`(th·td) | 상세 칸이 열려 본문이 좁아지면 접히는 열. 같은 열의 머리와 칸에 모두 단다 |
| `ui-table__group` · `ui-table__group-name` | 묶음 머리 행(`tr`). 아래 행들을 묶는 이름 줄로, 바탕이 `surface-sunken` 한 단계이고 이름은 굵다. 보조 줄은 `ui-table__sub`, 묶음 합계는 오른쪽 `ui-table__num` 칸이다 |
| `ui-table__expand` · `tr.ui-table__detail` | 펼침 단추(`aria-expanded`)와 `colspan` 상세 행 |
| `ui-table__sort` | 정렬 머리 단추. 모양이 `aria-sort`를 따른다(위아래 → 위 → 아래) |
| `tbody[aria-busy="true"]` · `tr.ui-table__loading` | 스켈레톤 행 |
| `tr.ui-table__empty` | 빈 행. 안에 `ui-empty ui-empty--compact` |
| `ui-table__primary` · `ui-table__num` · `ui-table__row--interactive` | 첫 열 주된 글자 · 숫자 열 · 눌리는 행 |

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

## 하지 말 것

- 화면 배치를 잡으려고 표를 쓰지 않는다.
- 행 전체를 누르게 하면서 안에 단추를 겹쳐 두지 않는다.
- 상태를 점이나 색 하나로만 말하지 않는다.
- 행 높이 변형이나 `--_max`를 인라인 값으로 새로 만들지 않는다. 정해진 변형 중에서 고른다.
