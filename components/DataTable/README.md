`Table`에 정렬·검색·선택·쪽 나눔·열 보이기를 얹은 데이터 표. `data-cherrie="datatable"` 하나로 도구 막대, 일괄 동작 막대, 표, 발이 함께 움직인다.

## 언제 쓰나

- 행이 20개를 넘거나, 사용자가 찾고·고르고·한꺼번에 처리해야 할 때 쓴다.
- **클라이언트 모드(기본)**는 행이 수천 개 안쪽일 때, **서버 모드**(`data-mode="server"`)는 수천 개를 넘거나 서버가 정렬·검색을 맡을 때 쓴다.

### 쓰지 않을 때

- 읽기만 하는 짧은 표는 `Table`로 충분하다.

## 마크업

```html
<div class="cherrie-datatable" data-cherrie="datatable" data-size="20">
  <div class="cherrie-datatable__head">
    <div class="cherrie-datatable__toolbar" data-cherrie-part="toolbar">
      <div class="cherrie-input-wrap cherrie-datatable__search">…<input class="cherrie-input cherrie-input--sm" type="search" data-dt="search"></div>
      <div class="cherrie-datatable__filters"><button class="cherrie-tag cherrie-tag--filter" aria-pressed="false"
        data-dt-filter data-col="role" data-value="관리자">관리자</button></div>
      <div class="cherrie-datatable__tools">열 Menu(<code>data-dt-columns</code>) · 행 높이 분할 단추 · 주 동작</div>
    </div>
    <div class="cherrie-datatable__bulk" data-cherrie-part="bulk">
      <span class="cherrie-datatable__count"><span data-dt="count">0</span>개 선택됨</span>
      <button data-action="export">내보내기</button> <button data-dt="clear">선택 해제</button>
    </div>
  </div>
  <div class="cherrie-table-wrap cherrie-table-wrap--scroll"><table class="cherrie-table">
    <thead>… <th data-col="name" data-type="text" aria-sort="none">…</th></thead>
    <tbody><tr data-key="u1"><td data-col="name" data-value="김하늘">…</td></tr></tbody>
  </table></div>
  <div class="cherrie-datatable__foot">
    <span data-dt="range"></span> <span class="cherrie-select-wrap" data-cherrie="select"><select class="cherrie-select cherrie-select--sm" data-dt="size">…</select></span> <nav class="cherrie-pagination" data-dt="pagination"></nav>
  </div>
  <div class="cherrie-sr-only" role="status" aria-live="polite" data-dt="live"></div>
</div>
```

- 행은 `tr[data-key]`, 열 칸은 `data-col`. 정렬값은 `data-value`(없으면 글자)이고, 열 머리의 `data-type`(`text`·`number`·`date`)으로 비교 방식을 정한다. 숫자·날짜는 숫자로, 글자는 `localeCompare('ko')`로 비교한다.
- 열 폭: 숫자·날짜 열(`data-type="number"`·`"date"`) 칸에는 스크립트가 `cherrie-table__nowrap`을 달아 「12-07 / 20:56」처럼 감기지 않고 내용 폭이다(`Table` 「남는 폭을 가질 열은 하나다」). 글 열이 둘 이상이면 이름 열 머리에 `cherrie-table__primary`를 달고, 역할처럼 띄어쓰기가 있는 짧은 값(「보기 전용」) 칸에는 `cherrie-table__nowrap`을 단다. 남는 폭을 가질 열이 있는 표는 거르기·탭으로 행이 바뀌어도 짧은 열이 한 번 넓어진 폭 아래로 줄지 않는다(창 폭이 바뀌면 다시 잰다). 펼친 하위 표의 첫 칸 글자는 부모 이름 칸의 글자(썸네일 뒤)에 맞춘다.
- 열 보이기 메뉴 항목은 `role="menuitemcheckbox"`와 `data-value="<열 이름>"`이다. 행 높이는 `cherrie-tabs--segmented` 탭에 `data-rows`를 단다. 값은 `single`·`default`·`comfortable`이고, 라벨은 「한 줄 · 기본 · 넉넉」이다. 세 탭은 사이트 밀도와 상관없이 모두 둔다. `single`은 표에 `cherrie-table--compact`(행 33px)와 `cherrie-table--single`을 건다. `cherrie-table--single`은 보조 줄(`cherrie-table__sub`)을 화면에서만 숨겨 모든 행을 한 줄로 만든다. 화면 낭독기는 보조 줄을 그대로 읽는다. 스크립트는 숨긴 글을 그 칸의 `title`로도 옮긴다. 640px 미만에서 쌓인 표는 보조 줄을 숨기지 않는다(손가락 화면에는 `title`을 볼 방법이 없다). 다른 탭으로 돌아오면 원래 `title`로 되돌린다. 보조 줄의 내용은 행을 열면 나오는 상세에도 둔다. `comfortable`은 `cherrie-table--comfortable`을 건다. `default`는 변형 없이 사이트 밀도를 따른다. 640px 미만에서 표가 카드처럼 쌓이면 세 값 모두 행 높이가 같다. 2026-12-07 전에 쓰던 `data-density`(값 `compact`·`default`·`comfortable`)도 당분간 읽는다. 스크립트가 시작할 때 이 속성을 `data-rows`로 바꿔 쓰고 지운다. 값 `compact`는 `single`로 바꾼다. 탭 단추에 `data-density`가 남으면 밀도 선택자(`[data-density]`)가 그 단추에 걸리므로, 마크업도 `data-rows`로 고친다. 모르는 값을 적으면 콘솔에 경고를 남긴다.
- 펼침 행은 `tr.cherrie-table__detail[data-detail-for="<key>"]`, 열 수 있는 행은 `data-href`나 `data-open`(또는 감싸개에 `data-row-open`)이다.

## 행동

| 이벤트(감싸개에서 올라옴) | `detail` |
| --- | --- |
| `cherrie-datatable:select` | `{ keys }` |
| `cherrie-datatable:bulk` | `{ action, keys }` |
| `cherrie-datatable:open` | `{ key, row, href }`(`data-href`가 있고 취소하지 않으면 이동) |
| `cherrie-datatable:sort` · `search` · `page` · `filter` | 서버 모드만. `{ key, dir }` · `{ q }` · `{ page, size }` · `{ filters }` |

- API: `Cherrie.datatable.setRows(el, html, { total })`, `setLoading(el, on)`, `getSelection(el)`, `clearSelection(el)`, `setCurrent(el, key)`, `refresh(el)`. 클라이언트 모드에서도 `setRows`는 데이터를 통째로 바꾼다.
- 서버 모드는 정렬·검색·쪽당 개수가 바뀌면 쪽이 1로 돌아간다고 본다. 기다리는 동안 소비자가 `setLoading(el, true)`를 부르고, 결과를 `setRows`로 넣으면 풀린다.
- 선택은 쪽을 넘어도 `key`로 유지된다. 머리의 전체 선택은 현재 쪽 기준이고 일부면 `indeterminate`다.
- 키보드: 정렬 머리는 Enter·Space다. 열 수 있는 행은 roving tabindex로 하나만 탭 순서에 든다(`tabindex="0"`, 나머지 `-1`). 행에 초점이 있을 때 ↑↓는 이전·다음 행, Home·End는 처음·끝 행으로 옮기고, Enter는 연다. 행 안의 입력 칸·단추에서 누른 화살표는 가로채지 않는다. 다시 그린 뒤에도 포커스는 같은 컨트롤에 남는다.
- 상세를 따라 바꾸기: 열린 행을 `Cherrie.datatable.setCurrent(el, key)`로 표시하면 그 행에 `aria-current="true"`가 붙는다. 표시가 있는 동안 ↑↓로 초점을 옮기면 옮겨 간 행으로 `cherrie-datatable:open`이 다시 난다. 상세를 닫으면 `setCurrent(el, null)`로 지운다. 모달 서랍처럼 닫힌 뒤 다시 뜨면 안 되는 상세는 서랍이 열린 동안만 표시하고 닫을 때 지운다. 표시된 행은 고른 행과 같은 옅은 바탕(`--cherrie-accent-soft`)에 첫 칸 왼쪽 2px 막대(`--cherrie-accent`)가 붙는다. 쌓기 모드에서는 행 왼쪽에 같은 막대가 붙는다.
- 화면 낭독: `aria-live` 영역이 「이메일 오름차순 정렬」「37건 중 3개 선택됨」「검색 결과 4건」을 읽는다.

## React에서 행 그리기

`@cherrie-labs/ui/react`의 `DataTable`은 행을 옮기지 않는다. 정렬·검색·거르기·쪽 넘김의 결과를 `onView`로 알리고, 앱이 그 `keys` 차례로 행을 그린다. `keys` 차례로 그리지 않으면 머리를 누르거나 검색해도 화면이 바뀌지 않는다.

1. 붙은 뒤 `apiRef`의 `setRows`로 행 자료를 준다. 행마다 `key`와, 열 이름(`data-col`)마다 칸의 글자를 준다. 정렬값이 글자와 다르면 `{ text, value }`로 준다. 자료가 바뀌면 다시 부른다.
2. `onView`가 주는 `keys`를 상태에 담는다. `keys`는 거르고 찾고 정렬한 뒤 지금 쪽에 보일 행의 `key`다. `ready`가 `false`인 첫 알림은 행 자료를 받기 전이라 건너뛴다.
3. `keys` 차례로 `<DataTable.Row data-key>`를 그린다.

<!-- doc-example: datatable-view -->
```jsx
"use client";
import * as React from "react";
import { DataTable } from "@cherrie-labs/ui/react";

const people = [
  { key: "u1", name: "김하늘", tasks: 12 },
  { key: "u2", name: "박바다", tasks: 3 },
  { key: "u3", name: "이구름", tasks: 7 },
];

export function PeopleTable() {
  const api = React.useRef(null);
  const [keys, setKeys] = React.useState(() => people.map((p) => p.key));

  React.useEffect(() => {
    api.current?.setRows(people.map((p) => ({ key: p.key, cells: { name: p.name, tasks: String(p.tasks) } })));
  }, []);

  return (
    <DataTable apiRef={api} onView={(view) => { if (view.ready) setKeys(view.keys); }}>
      <DataTable.Root>
        <DataTable.Header>
          <DataTable.Toolbar>
            <DataTable.SearchBox>
              <DataTable.Search aria-label="팀원 검색" />
            </DataTable.SearchBox>
          </DataTable.Toolbar>
        </DataTable.Header>
        <DataTable.Wrap>
          <DataTable.Table>
            <caption className="cherrie-sr-only">팀원</caption>
            <thead>
              <tr>
                <DataTable.ColumnHeader data-col="name" data-type="text">
                  <DataTable.SortButton>이름</DataTable.SortButton>
                </DataTable.ColumnHeader>
                <DataTable.ColumnHeader data-col="tasks" data-type="number">
                  <DataTable.SortButton>작업</DataTable.SortButton>
                </DataTable.ColumnHeader>
              </tr>
            </thead>
            <DataTable.Body>
              {keys.map((key) => {
                const p = people.find((x) => x.key === key);
                return p && (
                  <DataTable.Row key={key} data-key={key}>
                    <td data-col="name">{p.name}</td>
                    <td data-col="tasks">{p.tasks}</td>
                  </DataTable.Row>
                );
              })}
            </DataTable.Body>
          </DataTable.Table>
        </DataTable.Wrap>
        <DataTable.Live />
      </DataTable.Root>
    </DataTable>
  );
}
```

- 정렬 머리에 `aria-sort`를 적지 않는다. `<DataTable.SortButton>`이 든 머리가 정렬 머리이고, `aria-sort`는 부품이 정렬에 맞춰 단다. `aria-sort="none"`을 직접 적으면 정렬해도 그 값이 남는다. 처음부터 정렬해 두려면 공급자에 `defaultSort="name"`(내림차순은 `"-name"`)을 준다.
- 쪽 넘김 단추, 범위 글자(「1–20 / 37」), 빈 행, 불러오는 중 행도 `onView`의 `page`·`pages`·`from`·`to`·`total`·`loading`으로 앱이 그린다.
- 서버 모드(`mode="server"`)는 `onSort`·`onSearch`·`onPage`·`onFilter`로 요청을 받고, 받아 온 행을 `setRows(rows, { total, id })`로 넣는다. `id`에는 요청 사건의 `detail.id`를 돌려준다. 늦게 온 옛 응답을 버린다.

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

```html
<div class="cherrie-table-wrap"><table class="cherrie-table">
  <thead><tr><th>이름</th><th class="cherrie-table__num">결제 금액</th></tr></thead>
  <tbody>
    <tr><td>김하늘</td><td class="cherrie-table__num" data-value="129000">129,000원</td></tr>
    <tr><td>이서준</td><td class="cherrie-table__num" data-value="98000">98,000원</td></tr>
  </tbody>
</table></div>
```

## 하지 말 것

- 일괄 막대를 따로 띄우지 않는다. 선택하면 도구 막대 자리에서 바뀐다.
- 가상 스크롤과 열 너비 끌기는 이 시스템에 없다. 필요하면 TanStack Table 같은 라이브러리에 `cherrie-table` 클래스만 입혀 쓴다.
- 행이 수천 개를 넘는데 클라이언트 모드로 쓰지 않는다.

```html
<div class="cherrie-stack cherrie-stack--8">
  <div class="cherrie-cluster cherrie-cluster--8">
    <input class="cherrie-input cherrie-input--sm" type="search" aria-label="검색">
    <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">내보내기</button>
  </div>
  <div class="cherrie-cluster cherrie-cluster--8"><span>2개 선택됨</span><button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">내보내기</button></div>
</div>
```

## 좁은 폭

표 감싸개(`cherrie-table-wrap`) 폭이 640px보다 좁으면 행을 2~3줄 목록 모양으로 쌓는다(기본 `data-narrow-layout="stack"`). 스크립트가 표에 `cherrie-table--stack`, 감싸개에 `cherrie-table-wrap--stack`을 달고, 모양은 `Table`의 쌓기 규칙이 그린다. 390px 휴대폰에서는 1행에 이름과 (`data-narrow="end"`를 단) 상태·금액, 2행에 나머지 값이 「 · 」로 이어진다. 가로 스크롤과 고정 열은 이 폭에서 꺼진다.

열마다 자리는 열 머리 `th[data-narrow]`로 고른다. 스크립트가 같은 열의 칸(`td`)에 값을 옮겨 단다. 칸에 직접 단 `data-narrow`가 머리 값보다 먼저다.

| 값 | 자리 | 머리에 값이 없을 때 고르는 열 |
| --- | --- | --- |
| `title` | 1행 왼쪽, 남은 폭을 다 쓴다 | 첫 글자 열(`data-col`이 있고 `cherrie-table__num`이 아닌 열) |
| `end` | 1행 오른쪽, 한 줄 | 동작 열, `data-col`이 없는 열(펼침) |
| `meta` | 2행, 「 · 」로 이은 한 줄(`type-body-sm`, `text-2`) | 나머지 열(숫자 열 포함) |
| `hide` | 숨김 | — |

- 숫자 열(`cherrie-table__num`)은 기본이 `meta`이고, 스크립트가 머리 글자를 칸의 `data-label`로 붙여 값 앞에 보인다(「프로젝트 3」, 2026-12-07). 머리 없이 1행 끝에 「3」만 남으면 무엇인지 알 수 없었다. 금액처럼 단위가 붙어 혼자 읽히는 숫자를 1행 오른쪽에 두려면 머리에 `data-narrow="end"`를 단다. 이름표를 바꾸려면 머리에 `data-label`을 단다.
- 비었거나 줄표(—) 하나인 `meta` 칸은 숨는다(`data-empty`). 「·」는 뒤에 보이는 칸이 있을 때만 붙고, 배지·태그가 든 칸 옆에서는 점 대신 `gap-item`만큼 띄운다.
- 열 머리는 화면에서만 숨고(`sr-only` 방식) 화면 낭독기에는 남는다. 이 폭에서 정렬 단추는 보이지 않는다.
- 행 여백은 `space-12` `space-16`, 행 최소 높이는 44px다. `[data-collapse]` 칸은 숨는다.
- 선택 열은 평소 숨고, 일괄 동작 중(`data-bulk="true"`)이거나 바깥 요소(`cherrie-datatable`)에 `data-narrow-select`를 단 동안만 1행 맨 앞에 나온다. 선택 칸은 행 왼쪽의 44×44px 누를 자리이고 체크 상자(18px)는 그 가운데다. 체크 상자 왼쪽이 글자 시작선(16px)에 온다. 선택 칸이 나온 행은 2행(메타)과 `block` 칸도 1행 제목과 같은 선(선택 칸 뒤)에서 시작한다. 행 왼쪽 여백을 선택 칸이 차지하는 폭(35px)만큼 늘리고 선택 칸을 그만큼 더 왼쪽으로 낸다. 그러지 않으면 한 행의 왼쪽 끝선이 제목과 메타로 갈린다.
- 쌓인 행 사이 선은 `border-subtle`이다(Table의 쌓기 규칙). 좁은 폭에서 고르기를 쓰는 화면은 「고르기」 단추로 `data-narrow-select`를 켠다.
- 상태와 금액을 1행에 함께 두려면 상태 열 머리에 `data-narrow="end"`를 단다. 기본값으로는 상태가 2행 meta로 간다.
- 이전 동작(표를 가로로 밂)이 필요하면 바깥 요소(`cherrie-datatable`)에 `data-narrow-layout="scroll"`을 단다. 스크립트가 `cherrie-datatable--scroll`을 달고 쌓기 수식어를 달지 않는다.
- 도구 줄은 같은 폭에서 검색 칸이 한 줄을 다 쓰고, 도구(`__tools`)는 다음 줄 오른쪽에 붙는다. 검색 글자는 16px라 초점이 가도 휴대폰 화면이 확대되지 않는다.
- 390px 캡처에서 볼 것: 가로 스크롤 막대가 없는가, 1행 오른쪽 값이 한 줄인가, 2행 첫 값 앞에 「·」가 붙지 않았는가, 행에 초점을 두고 ↑↓로 옮길 때 초점 링이 행 안쪽에 그려지는가.

## 도구 줄

- 도구 줄(`__toolbar`) 안의 입력·선택 상자·단추·분할 단추는 모두 `control-sm`(32px)이다. 손가락 화면과 640px 미만 화면에서는 도구 줄·일괄 동작 줄·바닥 줄의 컨트롤이 모두 44px다.
- 640px 미만 화면의 바닥 줄은 건수 글자(`__range`)를 빼고 「이전 · 1 / 7 · 다음」만 가운데 둔다.

## 좁은 폭과 넘침

- 펼친 상세 행 안의 하위 표(`tr.cherrie-table__detail > td > .cherrie-table`)는 부모 표의 열 폭을 쓴다. 하위 표의 열을 부모의 보이는 열에 끝에서부터 하나씩 맞추고, 남은 앞쪽 부모 열은 하위 표 첫 열로 합친다. 첫 칸 글자는 부모 이름 열 시작선만큼 들여 쓴다. 부모 열 폭이 바뀌면(창 크기, 열 숨김) 다시 맞춘다.
- `aria-sort`가 달린 머리에 정렬 단추가 없으면 스크립트가 `cherrie-table__sort` 단추와 위·아래 화살표를 만든다. 정렬 중인 머리는 화살표 하나가 늘 보이고 글자 굵기는 다른 머리와 같다.
- 바닥 줄은 「건수 요약」과 「쪽당 개수 + 쪽 넘김」 두 덩어리다. 바닥 줄이 560px보다 좁으면 쪽당 개수를 숨기고, 쪽 넘김은 쪽 번호 목록 대신 「3 / 60」 위치와 이전·다음만 한 줄로 보인다.
- 쪽이 하나뿐이면 쪽 넘김을 숨긴다(`hidden`). 건수 요약은 남는다. 640px 미만 화면에서도 이때는 건수 글자가 보인다.
