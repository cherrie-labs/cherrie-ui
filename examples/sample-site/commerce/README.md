# 샘플 사이트

Armatura 컴포넌트를 실제 제품처럼 조합한 정적 HTML 네 쪽이다. 컴포넌트 미리보기는 하나씩 따로 보여 주기 때문에, 컴포넌트끼리 맞물릴 때 생기는 어긋남(간격, 글자 위계, 테마, 좁은 폭)과 행동 버그를 이 화면으로 확인한다.

가상의 도자기 공방 「소담 공방」의 주문 관리 화면이다. 상점·고객·주문은 모두 예시 데이터다. 데이터는 목업 데이터 라이브러리 faker(한국어)로 만든다. 씨앗값과 기준 시각(2026-12-04 금요일 14:00 KST)을 고정해서, 몇 번을 열어도 같은 화면이 나온다.

## 여는 법

저장소의 빌드 결과를 그대로 불러온다. 복사본은 없다.

1. `src/`를 바꿨으면 `python3 scripts/build_bundle.py`를 실행한다.
2. `examples/sample-site/index.html`을 브라우저로 연다. 서버는 필요 없다.

## 화면과 쓰는 컴포넌트

| 파일 | 화면 | 쓰는 컴포넌트 |
| --- | --- | --- |
| `index.html` | 오늘 현황. 출고 마감 기준의 제목(마감 전·후, 주말을 건너뛴 다음 출고일), 어제 같은 시각과 견준 요약 숫자, 확인이 필요한 주문, 30일 주문 차트, 많이 팔린 상품, 오래 기다린 출고 준비 주문 | AppShell, SidebarNav, Drawer, Heading, Button, Stat, Chart(막대·가로 막대·스파크라인), Grid, Section, List, Badge, Table, EmptyState, Banner, Skeleton, Toast |
| `orders.html` | 주문 목록. 묶음(전체·처리 필요·진행 중·끝난 주문), 상태 거르기, 검색, 정렬, 쪽 넘김이 있다. 행을 누르면 서랍에 상세와 처리 기록이 열린다. 상태마다 다른 동작(송장 등록, 입금 확인, 취소 승인과 되돌리기 등)이 있고, 여러 건을 골라 한 번에 출고한다 | DataTable, SegmentedControl, Tag(거르기), Checkbox, Pagination, Drawer, Alert, MetadataList, Table, Timeline, Dialog, Select, TextField, FieldValidate, Toast |
| `products.html` | 상품과 재고. 옵션별 재고를 행 펼치기로 본다. 품절·일부 품절·재고 부족·주문 제작·판매 중지 상태가 있다 | DataTable(펼침 행), Alert, Badge, Table(겹친 표), Code |
| `settings.html` | 상점 정보 폼, 알림 스위치, 상점 닫기와 열기 | Container, FormLayout, TextField, Select, FieldValidate, Switch, List, Dialog, Spinner, Banner, Toast |

## 데이터

| 파일 | 하는 일 |
| --- | --- |
| `assets/lib/faker-ko-10.6.0.min.js` | `@faker-js/faker` 10.6.0의 한국어판을 브라우저용 파일 하나로 묶은 것(MIT). 전역 `SampleFaker`로 쓴다 |
| `assets/data/catalog.js` | 손으로 정한 값. 주문 상태 14가지와 뜻, 상품 14개와 옵션·재고, 지역별 추가 배송비, 택배사, 결제 수단, 요청 사항과 취소·반품 사유, 일부러 넣는 긴 값 |
| `assets/data/generate.js` | faker로 고객·주소·주문을 만들고, 주문마다 기준 시각에 따라 상태·줄별 상태·환불·송장·처리 기록을 계산한다. 드문 상태(부분 출고, 배송 지연, 주소 확인 필요 등)는 최소 건수를 보장한다 |
| `assets/app.js` | 네 쪽이 함께 쓰는 조각: 불러오는 중, 오류와 다시 시도, 상점 닫힘 띠, 사이드바 개수 |
| `assets/shell.js` | 사이드바, 상단 막대, 휴대폰 메뉴 서랍을 채운다 |
| `assets/order-detail.js` | 주문 상세 서랍의 내용과 상태별 동작 단추 |

faker의 이름·주소는 그대로 쓴다. 그 밖의 값은 직접 만든다.

- 메일 주소: faker 한국어판의 사용자 이름 생성기가 깨진 문자열을 내서 직접 조합한다.
- 상품 이름: faker가 영어로 내서 `catalog.js`에 손으로 적었다.

faker를 다시 묶는 법:

```sh
mkdir fk && cd fk && npm init -y && npm i @faker-js/faker@10.6.0 esbuild
echo "export { faker } from '@faker-js/faker/locale/ko';" > entry.mjs
npx esbuild entry.mjs --bundle --format=iife --global-name=SampleFaker --minify > faker-ko-10.6.0.min.js
```

데이터에 일부러 넣은 어려운 경우:

- 긴 받는 분 이름 「알렉산드라 크리스티나 페트로바」(`SD-25190`)와 긴 상세 주소·요청 사항
- 회사 이름 받는 분 「(주)온담디자인스튜디오 구매팀」(`SD-25186`)
- 한 주문 안에서 줄마다 다른 상태(부분 출고, 제작 중)
- 부분 환불(왕복 배송비 차감), 제주·울릉 추가 배송비, 쿠폰 할인, 무료 배송 기준
- 무통장입금의 입금 기한과 기한 넘김
- 주문 약 9,900건(`huge`), 0건(`empty`), 불러오기 실패(`error`)

## 주소로 여는 상태

| 값 | 뜻 |
| --- | --- |
| `?scenario=late` | 같은 날 17:30. 출고 마감이 지나 다음 출고일(월요일)을 안내한다 |
| `?scenario=closed` | 상점을 닫아 둔 상태. 모든 쪽 위에 띠가 뜬다 |
| `?scenario=empty` | 상점을 막 열어 주문이 없다 |
| `?scenario=error` | 불러오기가 실패한다. 「다시 시도」 단추가 나온다 |
| `?scenario=huge` | 주문 약 9,900건 |
| `orders.html?group=action` | 「처리 필요」 묶음 |
| `orders.html?status=출고 준비` | 그 상태로 거른다 |
| `orders.html?open=SD-25190` | 그 주문의 서랍을 연다. `open=status:부분 출고`는 그 상태의 첫 주문을 연다 |
| `orders.html?open=…&act=invoice` | 서랍에 이어 송장 등록 대화상자를 연다. `&invalid=1`을 붙이면 빈 칸으로 제출해 오류를 보인다 |
| `products.html?expand=P02` | 그 상품의 옵션을 펼친다 |
| `settings.html?invalid=1` | 폼 세 칸에 틀린 값을 넣고 제출한다 |
| `settings.html?act=close` | 상점 닫기 확인 대화상자를 연다 |

시나리오 값은 화면 안의 링크를 따라가도 유지된다.

## 점검 순서

1. 캡처 검사를 돌린다. `capture.json`에 적힌 18개 상태를 밝음·어두움 × 1200·390px로 찍고, 콘솔 오류·넘침·아이콘·대비를 검사한다.

   ```sh
   node tools/capture/capture.mjs --only 'Sample-*' --out out/capture/sample-site
   ```

2. `out/capture/sample-site/index.html`을 열어 눈으로 본다. 검사를 통과해도 배치가 무너질 수 있다. 예를 들어 없는 그리드 칸 이름을 써도 오류가 나지 않는다.
3. 직접 눌러 본다.
   - 주문: 묶음 바꾸기, 상태 거르기, 검색 결과 없음
   - 서랍: 행 누르기, Esc로 닫기
   - 처리: 입금 확인(사이드바 개수가 준다), 취소 승인 뒤 알림의 「되돌리기」
   - 송장 등록: 틀린 번호로 오류를 본 뒤 바르게 등록하기
   - 일괄 처리: 상태가 섞인 다섯 건을 골라 출고하면, 건너뛴 건수가 알림에 나온다
   - 설정: 상점 닫기와 열기

`assets/app.css`에는 이 샘플에만 있는 배치만 둔다. Armatura의 결함을 여기서 덮어 가리지 않는다. 결함은 `src/`에서 고친다.

## 지금 보이는 결함(2026-12-05 검토)

| 어디서 보이나 | 무엇 | 원인 |
| --- | --- | --- |
| 오늘 현황의 요약 숫자 라벨, 표의 숫자 열 머리, 쪽 넘김의 「1–20 / 1,192건」 | 「오늘  들어온  주문」처럼 낱말 사이가 넓다 | `ui-stat__label`, `ui-table__num` 머리, `ui-datatable__range` 등이 고정폭 글꼴(IBM Plex Mono)을 쓴다. 이 글꼴에는 한글이 없어, 한글은 다른 글꼴로 대신 그려지고 공백만 고정폭 너비로 남는다 |
| 주문 390px | 묶음 고르기의 마지막 칸 「끝난 주문 1,134」가 오른쪽에서 잘린다. 넘침 검사에는 걸리지 않는다 | `ui-segmented`가 좁은 폭에서 줄을 바꾸지도, 가로로 스크롤하지도 않는다 |
| 오늘 현황 넓은 폭 | 7:5 배치를 쓰려 했으나 `ui-grid__span-7`이 없다. 쓰면 오류 없이 한 칸짜리로 무너진다(6:6으로 바꿔 피했다) | 칸 이름이 2·3·4·5·6·8·9·12만 있다. 5는 있는데 짝인 7이 없다 |
| 송장 등록, 설정 폼 | 빈 칸과 틀린 꼴에 같은 오류 문구가 나온다 | `data-error`가 한 문구만 받는다 |
| 이벤트 이름 | `ui-datatable:open`, `ui-segmented:change`는 쌍점을 쓰고 `ui-tabs-change`, `ui-dialog-open`은 붙임표를 쓴다 | 컴포넌트마다 이름 규칙이 다르다 |
| 오늘 현황 390px | 동작 단추가 제목과 설명 사이에서 오른쪽에 붙는다 | `ui-heading-row__actions`의 `margin-inline-start: auto`가 줄이 꺾인 뒤에도 남는다 |
| 절 머리의 링크 | (단추로 바꿔 피했다) `ui-link`를 절 머리에 두면 옆 글자보다 크다 | `ui-link`에 글자 크기가 없어 감싸는 요소의 크기를 그대로 받는다 |
