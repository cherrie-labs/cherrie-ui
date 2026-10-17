목록에서 행을 누르면 오른쪽 서랍에 상세가 열리는 업무 화면 견본이다.

## 푸는 문제

- 항목이 많은 목록을 훑다가 한 건만 자세히 보고 목록으로 돌아오는 흐름이다. 화면을 옮기지 않으니 검색어·정렬·쪽이 그대로 남는다.
- 불러오는 동안은 표 자리에 `Skeleton` 틀이 보이고, 데이터가 오면 행이 채워진다.

## 쓰는 컴포넌트

`AppShell` · `SidebarNav` · `Breadcrumb` · `Heading` · `Button` · `DataTable`(검색·상태 필터·정렬·쪽 넘김) · `Badge` · `Drawer` · `Section` · `MetadataList`.

## 행동

- `DataTable`에 `data-row-open`을 달면 행이 눌린다. `ui-datatable:open` 이벤트의 `detail.key`로 데이터를 찾아 서랍 내용을 채우고 `Armatura.drawer.open(id)`를 부른다.
- 목록 불러오기는 `Armatura.datatable.setLoading(el, true)` 뒤 `setRows`로 마친다.
- 서랍은 Esc·막·닫기 단추로 닫히고, 닫히면 포커스가 누른 행으로 돌아온다.

## 반응형

- 1024px 이상: 사이드바 240px. 768~1023px: 아이콘 막대. 768px 미만: 사이드바가 숨고 메뉴 단추가 서랍을 연다(`AppShell` 규칙).
- 표는 좁아지면 가로로 스크롤한다. 상세 서랍은 480px 이하에서 전체 폭이다.
- 상세가 늘 보여야 하는 넓은 화면이면 서랍 대신 `AppShell`의 상세 패널(`ui-app-shell__detail`)을 쓴다.

## 바꿔 쓸 때 지킬 것

- 행의 `data-key`는 바뀌지 않는 값(주문 번호)이다. 순서나 인덱스를 키로 쓰지 않는다.
- 상태는 `Badge`로 그리고 낱말과 색의 대응표를 한 곳에 둔다. 분류는 `Tag`다.
- 서랍 제목에 항목 이름을 넣고, 상세 안의 소제목은 `h3`부터 시작한다.
- 목록이 갱신되는 화면이면 `patterns.md`의 LiveList 규칙을 따른다.

## 하지 말 것

- 행마다 상세 화면으로 이동시키고 목록 상태를 잃지 않는다.
- 서랍 위에 서랍을 둘 넘게 쌓지 않는다.
- 숫자와 날짜를 손으로 적지 않는다. `Armatura.format`으로 만든다.
