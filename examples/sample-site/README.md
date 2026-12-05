# 샘플 사이트

Armatura 컴포넌트를 실제 제품처럼 조합한 정적 HTML 세 쪽이다. 컴포넌트 미리보기는 하나씩 따로 보여 주기 때문에, 컴포넌트끼리 맞물릴 때 생기는 어긋남(간격, 글자 위계, 테마, 좁은 폭)과 행동 버그를 이 화면으로 확인한다.

가상의 도자기 공방 「소담 공방」의 주문 관리 화면이다. 상점·고객·주문은 모두 `assets/data.js`가 만든 예시 데이터이고, 화면이 날마다 바뀌지 않도록 기준 시각을 2026-12-05 14:00(KST)으로 고정했다.

## 여는 법

저장소의 빌드 결과를 그대로 불러온다. 복사본은 없다.

1. `src/`를 바꿨으면 `python3 scripts/build_bundle.py`를 실행한다.
2. `examples/sample-site/index.html`을 브라우저로 연다. 서버는 필요 없다.

불러오는 파일은 `tokens.css`, `components/bundle.css`, `components/bundle.js` 세 개다. 따라서 이 화면은 늘 마지막 빌드를 보여 준다.

## 화면과 쓰는 컴포넌트

| 파일 | 화면 | 쓰는 컴포넌트 |
| --- | --- | --- |
| `index.html` | 오늘 현황: 「출고할 주문 N건」 제목, 요약 숫자 셋, 최근 14일 막대 차트, 방금 들어온 주문, 오래 기다린 출고 준비 주문 | AppShell, SidebarNav, Drawer, Heading, Button, Stat, Chart, Grid, Section, List, Badge, Table, Avatar, Toast |
| `orders.html` | 주문 목록: 검색·상태 필터·정렬·쪽 넘김. 행을 누르면 서랍에 상세와 처리 기록이 열리고, 여러 건을 골라 출고 처리한다 | DataTable, Tag(필터), Checkbox, Pagination, Drawer, MetadataList, Timeline, Badge, Toast |
| `settings.html` | 상점 정보 폼, 알림 스위치, 「상점 닫기」 확인 대화상자 | Container, FormLayout, TextField, Select, Switch, List, Dialog, Spinner, Toast |

주소 뒤에 붙이는 값으로 특정 상태를 바로 연다: `orders.html?status=출고 준비`는 필터를 켜고, `orders.html?open=SD-31236`은 그 주문의 서랍을 연다.

## 점검 순서

1. 세 쪽을 1440px와 390px에서 연다.
2. 밝음과 어두움 두 테마에서 연다. 시스템 설정이나 개발자 도구의 `prefers-color-scheme`으로 바꾼다.
3. 다음 동작을 차례로 해 본다.
   - 주문 행 누르기
   - Esc로 서랍 닫기
   - 두 건 골라 출고 처리하기
   - 저장하기
   - 스위치 켜고 끄기
   - 「상점 닫기…」 누르기
4. 다음 세 가지를 확인한다. 하나라도 걸리면 결함으로 기록한다.
   - 가로 넘침이 없다.
   - 아이콘이 빠지지 않았다.
   - 콘솔에 오류가 없다.

`assets/app.css`에는 이 샘플에만 있는 배치만 둔다. Armatura의 결함을 여기서 덮어 가리지 않는다. 결함은 `src/`에서 고친다.

## 지금 보이는 결함(2026-12-05 검토)

| 어디서 보이나 | 무엇 | 원인 |
| --- | --- | --- |
| 오늘 현황의 요약 숫자 라벨, 주문 표의 「결제 금액」 머리 | 「오늘  들어온  주문」처럼 낱말 사이가 넓다 | `ui-stat__label`, `ui-table__num` 머리 등이 고정폭 글꼴(IBM Plex Mono)을 쓴다. 이 글꼴에는 한글이 없어, 한글은 다른 글꼴로 대신 그려지고 공백만 고정폭 너비로 남는다 |
| 주문 목록 390px | 주문 번호가 `SD-` / `31248`로, 상품 이름이 글자 단위로 꺾인다 | 표에 좁은 폭 규칙(줄바꿈 금지 열, 카드형 행)이 없다 |
| 오늘 현황 390px | 동작 단추가 제목과 설명 사이에서 오른쪽에 붙는다 | `ui-heading-row__actions`의 `margin-inline-start: auto`가 줄이 꺾인 뒤에도 남는다 |
| 오늘 현황의 「출고 준비 주문 모두 보기」 | (단추로 바꿔 피했다) `ui-link`를 절 머리에 두면 옆 글자보다 크다 | `ui-link`에 글자 크기가 없어 감싸는 요소의 크기를 그대로 받는다 |
