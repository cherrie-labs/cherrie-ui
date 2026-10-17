행과 열로 읽는 데이터 표. 정렬 머리, 숫자 열, 눌리는 행, 선택된 행을 지원한다.

## 언제 쓰나

- 같은 속성을 가진 항목 여럿을 비교하며 읽을 때 쓴다(주문 목록).
- 항목마다 읽을 것이 많고 속성이 적으면 `Card` 목록이 낫다.
- 폭이 좁으면 표 바깥 `ui-table-wrap`이 가로로 스크롤된다.

## 마크업

```html
<div class="ui-table-wrap">
  <table class="ui-table">
    <caption>최근 주문</caption>
    <thead>
      <tr>
        <th scope="col" aria-sort="ascending">
          <button type="button" class="ui-table__sort">이름 <svg aria-hidden="true">…</svg></button>
        </th>
        <th scope="col" class="ui-table__num">금액</th>
      </tr>
    </thead>
    <tbody>
      <tr class="ui-table__row--interactive" tabindex="0" aria-selected="true">
        <td class="ui-table__primary">김하늘</td>
        <td class="ui-table__num">128,000</td>
      </tr>
    </tbody>
  </table>
</div>
```

- 첫 열의 주된 글자는 `ui-table__primary`다.
- 숫자 열은 머리와 칸 모두 `ui-table__num`(오른쪽 맞춤, 고정폭, 자릿수 정렬)이다.
- 눌리는 행은 `ui-table__row--interactive`와 `tabindex="0"`, 선택된 행은 `aria-selected="true"`다.
- 상태 칸은 `Badge`를 쓴다. 낱말과 점이 함께 간다.

## 소비자가 주는 것

- `caption`이나 `aria-label`로 표 이름.
- 모든 머리 칸의 `scope="col"`.
- 정렬 가능한 머리의 `button.ui-table__sort`와 현재 정렬을 말하는 `aria-sort`(`ascending`·`descending`·`none`). 정렬은 소비자가 처리한다.
- 눌리는 행의 클릭·Enter 처리, 선택 상태.
- 숫자는 천 단위 쉼표를 찍고 단위는 열 머리에 둔다.

## 해야 할 것

- 숫자 열은 오른쪽으로 맞춘다.
- 상태는 낱말이 들어간 `Badge`로 보인다.
- 데이터가 없으면 표 대신 `EmptyState`로 첫 동작을 안내한다.

## 하지 말 것

- 화면 배치를 잡으려고 표를 쓰지 않는다.
- 표 안의 숫자를 문자로 이어 붙이지 않는다. 쉼표·단위를 규칙대로 맞춘다.
- 상태를 점이나 색 하나로만 말하지 않는다.
- 행 전체를 누르게 하면서 안의 단추까지 겹쳐 두지 않는다. 행의 동작이 하나여야 한다.
