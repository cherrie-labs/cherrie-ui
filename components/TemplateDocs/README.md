왼쪽 탐색, 읽는 본문, 오른쪽 목차로 이루어진 문서 쪽 견본이다. 겉 틀은 앱 틀(`cherrie-app-shell`)이고, 본문은 읽는 쪽 틀(`cherrie-page data-frame="read"`)이다.
<!-- template: category=shell -->

## 푸는 문제

- 가이드·API 설명·변경 기록처럼 위에서 아래로 읽는 긴 글을 한 틀에 담는다. 글 줄은 `measure`(680)에서 멈추고, 목차는 그 오른쪽 `side-width`(240) 칸에 붙어 따라온다.
- 왼쪽 탐색에서 지금 읽는 쪽이 흰 알약 하나로 보인다. 다른 앱 틀 화면과 같은 모양이다.
- 쪽 머리에는 경로(`Breadcrumb`)와 제목·설명만 둔다. 본문 위에 다른 장식을 쌓지 않는다.

## 쓰는 컴포넌트

`AppShell`(사이드·상단 막대·서랍) · `SidebarNav` · `Page`(읽는 쪽 틀·쪽 머리) · `Breadcrumb` · `Section` · `Table`(`cherrie-table__nowrap`·`cherrie-table__primary`) · `Markdown`(`cherrie-prose` 글머리 목록) · `CodeBlock` · `TableOfContents`(`--sticky`) · `Button`.

## 행동

- 목차(`data-cherrie="toc"`)는 본문을 스크롤하면 지금 읽는 절을 표시하고, 누르면 그 절로 간다.
- 768px 미만에서 왼쪽 탐색은 상단 막대의 메뉴 단추로 여는 서랍이 된다. 서랍 안에서도 현재 쪽은 같은 흰 알약이다.
- 목차 항목의 긴 camelCase 이름은 단어 경계에서 줄이 바뀐다(`TableOfContents`가 `<wbr>`을 넣는다).

## 반응형

- 쪽 안쪽 폭이 896px(본문 최소 608 + `gap-aside` 48 + 옆 칸 240) 이상이면 목차가 오른쪽 칸에 선다.
- 그보다 좁으면 목차가 쪽 머리 바로 아래, 본문 위로 오고 접힌 한 줄이 된다.
- 768px 미만에서 쪽 좌우 여백은 세 밀도 모두 16이다.

## 바꿔 쓸 때 지킬 것

- 끝선은 하나다. 글·표·코드 상자·그림이 모두 본문 오른쪽 끝(`measure`)에서 멈춘다. 넓은 미리보기가 필요하면 `Example`의 「넓게」로 따로 연다.
- 표는 식별자 열에 `cherrie-table__nowrap`, 설명 열에 `cherrie-table__primary`를 준다. 남는 폭은 설명 열 하나가 갖는다.
- 창 전체가 스크롤하는 사이트(문서 사이트처럼 본문이 길고 주소로 절을 가리키는 곳)는 앱 틀에 `cherrie-app-shell--window`를 더한다. 사이드와 상단 막대가 창에 붙어 따라온다.
- 쪽에 `data-density`를 적는다. 문서 쪽은 `regular`다.

## 하지 말 것

- 본문을 다시 격자(`cherrie-grid`)나 제품 클래스로 감싸 폭을 정하지 않는다. 폭과 목차 자리는 읽는 쪽 틀이 정한다.
- 현재 위치를 연한 회색 칠이나 왼쪽 막대로 따로 그리지 않는다. 흰 알약 하나만 쓴다.
- 목차를 본문 안에 직접 두지 않는다. `cherrie-page__aside` 안에 둬야 좁은 폭에서 본문 위로 접혀 온다.
