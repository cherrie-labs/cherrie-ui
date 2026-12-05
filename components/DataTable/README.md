`Table`에 정렬·검색·선택·쪽 나눔·열 보이기를 얹은 데이터 표. `data-ui="datatable"` 하나로 도구 막대, 일괄 동작 막대, 표, 발이 함께 움직인다.

## 언제 쓰나

- 행이 20개를 넘거나, 사용자가 찾고·고르고·한꺼번에 처리해야 할 때 쓴다.
- 읽기만 하는 짧은 표는 `Table`로 충분하다.
- **클라이언트 모드(기본)**는 행이 수천 개 안쪽일 때, **서버 모드**(`data-mode="server"`)는 수천 개를 넘거나 서버가 정렬·검색을 맡을 때 쓴다.

## 마크업

```html
<div class="ui-datatable" data-ui="datatable" data-size="20">
  <div class="ui-datatable__head">
    <div class="ui-datatable__toolbar">
      <div class="ui-input-wrap ui-datatable__search">…<input class="ui-input ui-input--sm" type="search" data-dt="search"></div>
      <div class="ui-datatable__filters"><button class="ui-tag ui-tag--filter" aria-pressed="false"
        data-dt-filter data-col="role" data-value="관리자">관리자</button></div>
      <div class="ui-datatable__tools">열 Menu(<code>data-dt-columns</code>) · 행 높이 분할 단추 · 주 동작</div>
    </div>
    <div class="ui-datatable__bulk">
      <span class="ui-datatable__count"><span data-dt="count">0</span>개 선택됨</span>
      <button data-action="export">내보내기</button> <button data-dt="clear">선택 해제</button>
    </div>
  </div>
  <div class="ui-table-wrap ui-table-wrap--scroll"><table class="ui-table">
    <thead>… <th data-col="name" data-type="text" aria-sort="none">…</th></thead>
    <tbody><tr data-key="u1"><td data-col="name" data-value="김하늘">…</td></tr></tbody>
  </table></div>
  <div class="ui-datatable__foot">
    <span data-dt="range"></span> <select data-dt="size">…</select> <nav class="ui-pagination" data-dt="pagination"></nav>
  </div>
  <div class="ui-sr-only" role="status" aria-live="polite" data-dt="live"></div>
</div>
```

- 행은 `tr[data-key]`, 열 칸은 `data-col`. 정렬값은 `data-value`(없으면 글자)이고, 열 머리의 `data-type`(`text`·`number`·`date`)으로 비교 방식을 정한다. 숫자·날짜는 숫자로, 글자는 `localeCompare('ko')`로 비교한다.
- 열 보이기 메뉴 항목은 `role="menuitemcheckbox"`와 `data-value="<열 이름>"`이다. 행 높이는 `ui-tabs--segmented` 탭에 `data-density`(`compact`·`default`·`comfortable`)를 단다.
- 펼침 행은 `tr.ui-table__detail[data-detail-for="<key>"]`, 열 수 있는 행은 `data-href`나 `data-open`(또는 감싸개에 `data-row-open`)이다.

## 행동

| 이벤트(감싸개에서 올라옴) | `detail` |
| --- | --- |
| `ui-datatable:select` | `{ keys }` |
| `ui-datatable:bulk` | `{ action, keys }` |
| `ui-datatable:open` | `{ key, row, href }`(`data-href`가 있고 취소하지 않으면 이동) |
| `ui-datatable:sort` · `search` · `page` · `filter` | 서버 모드만. `{ key, dir }` · `{ q }` · `{ page, size }` · `{ filters }` |

- API: `Armatura.datatable.setRows(el, html, { total })`, `setLoading(el, on)`, `getSelection(el)`, `clearSelection(el)`, `refresh(el)`. 클라이언트 모드에서도 `setRows`는 데이터를 통째로 바꾼다.
- 서버 모드는 정렬·검색·쪽당 개수가 바뀌면 쪽이 1로 돌아간다고 본다. 기다리는 동안 소비자가 `setLoading(el, true)`를 부르고, 결과를 `setRows`로 넣으면 풀린다.
- 선택은 쪽을 넘어도 `key`로 유지된다. 머리의 전체 선택은 현재 쪽 기준이고 일부면 `indeterminate`다.
- 키보드: 정렬 머리는 Enter·Space, 열 수 있는 행은 `tabindex="0"`에 Enter. 다시 그린 뒤에도 포커스는 같은 컨트롤에 남는다.
- 화면 낭독: `aria-live` 영역이 「이메일 오름차순 정렬」「37건 중 3개 선택됨」「검색 결과 4건」을 읽는다.

## 움직임

- 선택이 생기면 도구 막대와 일괄 동작 막대가 글자 바꿈처럼 바뀐다: `duration-quick`, `distance-micro`, `blur-small`, `ease-in-out`.
- 행은 움직이지 않는다. 정렬·검색·쪽 넘김에 애니메이션이 없다.

## 소비자가 주는 것

- 행 `data-key`, 열 `data-col`, 표 이름(`caption`), 선택 체크박스의 `aria-label`.
- 서버 모드: 총 건수와 정렬·검색·쪽 처리, 불러오는 중 표시.
- 일괄 동작·행 동작의 실제 처리와 확인 대화상자.

## 해야 할 것

- 숫자·날짜 열에는 `data-value`(숫자)를 준다.
- 빈 결과에는 검색어와 「검색 지우기」를 보인다(스크립트가 그린다).

## 하지 말 것

- 가상 스크롤과 열 너비 끌기는 이 시스템에 없다. 필요하면 TanStack Table 같은 라이브러리에 `ui-table` 클래스만 입혀 쓴다.
- 행이 수천 개를 넘는데 클라이언트 모드로 쓰지 않는다.
- 일괄 막대를 따로 띄우지 않는다. 선택하면 도구 막대 자리에서 바뀐다.

## 좁은 폭과 넘침

- 펼친 상세 행 안의 하위 표(`tr.ui-table__detail > td > .ui-table`)는 부모 표의 열 폭을 쓴다. 하위 표의 열을 부모의 보이는 열에 끝에서부터 하나씩 맞추고, 남은 앞쪽 부모 열은 하위 표 첫 열로 합친다. 첫 칸 글자는 부모 이름 열 시작선만큼 들여 쓴다. 부모 열 폭이 바뀌면(창 크기, 열 숨김) 다시 맞춘다.
- `aria-sort`가 달린 머리에 정렬 단추가 없으면 스크립트가 `ui-table__sort` 단추와 위·아래 화살표를 만든다. 정렬 중인 머리는 화살표 하나가 늘 보이고 글자 굵기는 다른 머리와 같다.
- 바닥 줄은 「건수 요약」과 「쪽당 개수 + 쪽 넘김」 두 덩어리다. 바닥 줄이 560px보다 좁으면 쪽당 개수를 숨기고, 쪽 넘김은 쪽 번호 목록 대신 「3 / 60」 위치와 이전·다음만 한 줄로 보인다.
- 쪽이 하나뿐이면 쪽 넘김을 숨긴다(`hidden`). 건수 요약은 남는다.
