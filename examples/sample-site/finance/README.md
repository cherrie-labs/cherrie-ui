# 가계부: 살림

샘플 모음(`../README.md`)의 하나다. 한 가구의 수입·지출·예산을 적는 가계부 앱을 흉내 냈다. 큰 숫자, 차트, 부호 붙은 금액이 가득한 거래 표, 예산 사용률 막대처럼 숫자가 중심인 화면에서 컴포넌트끼리 맞물리는지 본다.

가구·거래·가게 이름은 모두 예시 데이터다. 가게 이름은 실제 상호가 아니라 「동네 마트」「버스」「월세」 같은 일반 이름으로 지었다. 데이터는 faker(한국어)로 만든다. 씨앗값(`20261204`)과 기준 시각(2026-12-04 금요일 14:00 KST)을 고정해서, 몇 번을 열어도 같은 화면이 나온다.

## 여는 법

1. `src/`를 바꿨으면 `python3 scripts/build_bundle.py`를 실행한다.
2. `examples/sample-site/finance/index.html`을 브라우저로 연다. 서버는 필요 없다.

## 화면과 쓰는 컴포넌트

| 파일 | 화면 | 쓰는 컴포넌트 |
| --- | --- | --- |
| `index.html` | 이번 달. 남은 예산을 제목으로 크게, 예산 사용 막대(달이 지난 만큼보다 많이 쓰면 노랑, 달이 지난 자리에 「오늘」 눈금), 수입·지출·저축·저축률과 지난달 같은 기간 대비(한 면 묶음, 천 단위 쉼표), 예산 넘은 분류 알림(채운 경고, 수입 안내 알림과 같은 꼴), 날짜별 누적 지출(이번 달은 key 색 지금 계열, 지난달은 회색 비교 계열, 오늘 점은 집계 중), 분류별 지출(가로 막대), 다가오는 고정 지출 2주, 최근 거래 6건 | AppShell, SidebarNav, MobileNav, Drawer, Heading, Button, Progress(`cherrie-progress-track`, `cherrie-progress__mark`), Stat(`--joined`), Alert, Chart(선·가로 막대, `role`, `partialFrom`), Grid, Section, List, Table, Tag, Avatar, EmptyState, Skeleton |
| `transactions.html` | 거래 내역. 기간(DateRangeInput), 분류(MultiSelect), 종류(전체·지출·수입·저축·이체)로 거르고, 표 안에서 검색·정렬·쪽 넘김을 한다. 행을 누르면 서랍에서 내용·분류(Combobox)·메모를 고치고 한 거래를 2~3개 분류로 나눈다. 여러 건을 골라 분류를 바꾸거나 CSV로 받는다. 거래 추가 대화상자는 금액을 NumberInput으로 받고 검증한다 | DataTable, DateRangeInput, MultiSelect, SegmentedControl, Checkbox, Pagination, Drawer, MetadataList, Combobox, TextField, Select, NumberInput, Section, Dialog, DateInput, FieldValidate, Toast |
| `budget.html` | 분류별 예산. 표의 칸마다 NumberInput으로 예산을 바꾸면 사용률 막대가 바로 다시 그려지고, 저장 전 바뀐 칸에 「바뀜」 배지와 저장된 값이 붙는다. 넘은 분류는 위 알림과 빨간 막대로 보인다 | Stat, Alert, Section, Table, NumberInput, Progress, Badge, FormLayout(제출 줄), Toast |
| `report.html` | 연간 보고. 올해 수입·지출·저축(간단 표기)과 저축률, 억 단위 이체를 수입에서 뺐다는 안내, 달마다 수입·지출 묶음 막대(이번 달은 집계 중이라 옅게), 14분류 × 12달 표(첫 열 고정), CSV 내려받기 | Stat, Alert, Chart(묶음 막대), Section, Table(`cherrie-table__sticky`), Button, Toast |

금액 글자는 모두 `Cherrie.format`(`currency`·`number`·`percent`·`compact`)으로 만든다. 들어온 돈은 `+`, 나간 돈은 `-`를 붙이고 금액 아래에 「수입」「지출」「환불」「저축」「나간 이체」를 글자로 쓴다. 색으로 수입·지출을 가르지 않는다.

## 데이터

| 파일 | 하는 일 |
| --- | --- |
| `../shared/lib/faker-ko-10.6.0.min.js` | faker 한국어판. 가구원 이름과 날마다 흩뿌리는 거래의 수·시각·금액에만 쓴다 |
| `assets/data/catalog.js` | 손으로 정한 값. 분류 19개(지출 14·수입 3·저축·이체)와 한 달 예산, 결제 수단, 가게 30곳과 금액 범위, 매달 같은 날 오가는 돈 15가지, 일부러 넣는 긴 값 |
| `assets/data/generate.js` | 2026-01-01부터 기준 시각까지 거래를 만들고 어려운 거래를 더한다. 합계·분류별 지출·다가오는 고정 지출 계산도 여기 있다 |
| `assets/app.js` | 네 쪽이 함께 쓰는 조각: 불러오는 중, 오류와 다시 시도, 이번 달 계산, 부호 붙은 금액, 가구원 아바타, 사이드바의 「예산 넘은 분류」 개수 |
| `assets/shell.js` | 사이드바, 상단 막대, 휴대폰 메뉴 서랍, 767px 이하의 아래 탭 막대(`../shared/tab-bar.js`)를 채운다 |

금액 부호(`flow`)는 지갑 기준이다. 지출 -12,000, 지출 환불 +59,000, 수입 +3,412,000, 저축 -1,200,000, 이체 ±.

데이터에 일부러 넣은 어려운 경우:

- 예산 0원 분류(경조사)에 12월 2일 50,000원 지출
- 의료 예산 100,000원에 치과 380,000원(380% 사용)
- 지출 환불 +59,000원(11월 14일 「옷 가게 환불」). 의류의 9~11월 평균이 음수가 된다
- 0원 거래(12월 4일 「동네 빵집」, 포인트로 전액 결제)
- 외화 결제 US$23.99, 환율 1,384.52원(11월 22일 「해외 온라인 서점」)
- 억 단위 이체: 정기예금 만기 +105,000,000원과 대출 상환 -100,000,000원(6월 30일). 수입·지출 합계에서 뺀다
- 한 거래를 두 분류로 나눈 것(12월 3일 「동네 마트」 87,400원 = 식비 62,400 + 생활용품 25,000)
- 긴 내용과 긴 메모(12월 1일 「아파트 단지 주민 공동 시설 이용료(…)」)
- 가구원 두 사람은 글자 아바타다. `../shared/images.js`의 `people`은 비어 있어(2026-12-06, 인물 사진을 걷음) 스크립트를 넣어도 머리글자 그대로다

## 주소로 여는 상태

| 값 | 뜻 |
| --- | --- |
| `?scenario=noincome` | 이번 달 수입이 아직 없다. 수입 0원, 저축률 「—」, 안내 알림 |
| `?scenario=empty` | 가입 첫날. 거래 0건, 예산도 정하지 않음 |
| `?scenario=error` | 불러오기가 실패한다. 「다시 시도」 단추가 나온다(다시 눌러도 실패한다) |
| `?scenario=huge` | 거래 정확히 2,000건. 거래 내역은 `&from=2026-01-01`을 붙여야 전부 보인다 |
| `transactions.html?open=T10123` | 그 거래의 서랍을 연다. `open=split`·`fx`·`refund`·`zero`·`big`·`long`은 그런 거래의 첫 건을 연다 |
| `transactions.html?open=…&split=1` | 서랍에서 나누기 줄을 편다 |
| `transactions.html?cat=의료,경조사&from=2026-12-01&to=2026-12-04` | 분류·기간을 정해서 연다 |
| `transactions.html?add=1` | 거래 추가 대화상자를 연다. `&invalid=1`이면 빈 내용과 0원으로 제출해 오류를 보인다 |
| `budget.html?changed=1` | 식비·의료·경조사 예산을 저장하지 않고 바꿔 둔다 |
| `budget.html?invalid=1` | 외식 예산에 -50,000원을 넣고 저장해 막힌 상태를 보인다 |

시나리오 값은 화면 안의 링크를 따라가도 유지된다.

## 점검 순서

1. 캡처 검사를 돌린다. 이 폴더의 `capture.json`에 적힌 10개 상태를 찍는다.

   ```sh
   node tools/capture/capture.mjs --only 'Sample-finance-*' --out out/capture/finance
   ```

2. 결과를 눈으로 본다. 특히 390px에서 거래 표와 예산 표가 어떻게 접히는지 본다.
3. 직접 눌러 본다.
   - 거래 내역: 기간 바꾸기, 분류 두 개 고르기, 종류 바꾸기, 검색 결과 없음
   - 서랍: 외화 거래 열기, 나누기에서 금액을 덜 넣어 「남았습니다」 문구 보기, 맞춰서 저장한 뒤 알림의 「되돌리기」
   - 일괄: 수입과 지출이 섞인 세 건을 골라 분류 바꾸기(건너뛴 건수가 대화상자에 나온다)
   - 거래 추가: 0원으로 제출해 오류를 본 뒤 바르게 추가하기
   - 예산: 칸을 바꾸면 막대와 「바뀜」이 바로 바뀌는지, 「되돌리기」와 「저장」
   - 연간 보고: CSV 받기

`assets/app.css`에는 이 샘플에만 있는 배치만 둔다. Armatura 결함을 여기서 덮지 않는다.

## 지금 보이는 결함

2026-12-05에 1440·390px, 밝음·어두움으로 찍어 보고 찾았다. 고치지 않고 적어만 둔다.

| 어디서 보이나 | 무엇 | 원인(추정 포함) |
| --- | --- | --- |
| `budget.html`, 390px | 표 칸 안의 NumberInput이 21px로 줄어 빼기 단추만 남고 입력 칸이 사라진다 | `.cherrie-number-input`에 최소 폭이 없다. 자동 배치 표가 칸을 줄이면 입력 칸(16px)까지 줄어든다 |
| `budget.html` 분류 열 | 행 머리(`<th scope="row">`)가 열 머리처럼 회색 바탕·12px·`text-3` 글자에 `position: sticky; top: 0`까지 받는다 | `table.css`의 `.cherrie-table th`가 `thead`에 한정되지 않는다 |
| `transactions.html?add=1`, 직접 0 입력 | NumberInput 범위 밖 값(예: 최소 1에 0)을 `field-validate` 폼이 막지 않는다. 이 샘플은 페이지 코드로 따로 막는다 | `field.js`는 칸의 `validity`만 본다. 글자 칸이라 0도 유효하고, NumberInput의 `data-range-invalid`를 모른다 |
| 거래 추가 대화상자 금액 칸 | 오류 문장이 도움말 아래에 붙는다. 내용 칸 같은 TextField는 칸 바로 아래다 | NumberInput은 오류 상자를 `.cherrie-field` 끝에 붙이고, `field.js`는 칸 바로 뒤에 붙인다 |
| `transactions.html` 서랍(나누기 줄), `budget.html` 알림 묶음 | `hidden` 속성을 단 `cherrie-stack`이 그대로 보인다. 이 샘플은 바깥 `div`에 `hidden`을 달아 피했다 | `.cherrie-stack { display: flex }`가 브라우저 기본 `[hidden]`을 이긴다. 컴포넌트마다 `[hidden]` 규칙을 따로 두고 배치 틀에는 없다(추정: `cherrie-grid`·`cherrie-cluster`도 같다) |
| `transactions.html?open=long` | 서랍 제목이 두 줄이 되면 머리가 65px로 늘어 상단 막대(56px)와 선이 어긋난다 | `.cherrie-drawer__title`에 줄 수 제한이나 말줄임이 없다 |
| `transactions.html`, 390px | 금액 열이 화면 밖에 있어 가로로 밀어야 보인다. 긴 내용이 내용 열을 넓힌다 | DataTable에 좁은 폭용 열 우선순위나 카드 보기가 없다. `cherrie-table__truncate`가 자동 배치 표에서는 열 폭을 막지 못한다 |
| `index.html` 분류별 지출 | 가장 긴 막대 끝의 값 「38만원」이 마지막 격자선(40만) 위에 겹친다 | 가로 막대 차트가 값 글자 자리를 축 범위에 넣지 않는다(추정) |
| 모든 쪽, 390px | Stat 네 개가 한 줄에 하나씩 쌓여 첫 화면의 절반을 쓴다 | `cherrie-stat-group`의 자동 열이 좁은 폭에서 두 열로 가지 않는다. 결함인지 의도인지 정해야 한다 |

고친 기록(2026-12-08, 화면 구성 검토): 상단 막대 제목을 상표 「살림」으로 맞췄다(사이드·서랍과 같은 이름). 오류 상태에서도 상단 막대의 프로필 자리에 기본 아바타를 두어 막대 모양이 정상 화면과 같다. 오류·빈 화면은 쪽 제목을 화면 이름(「이번 달」)으로 남기고 빈 상태 하나가 상태를 말한다. 예산 넘음 알림과 고정 지출 알림을 같은 채운 꼴로 맞췄다(`cherrie-alert--outline`을 걷었다). 아래 두 절(다가오는 고정 지출·최근 거래)은 `cherrie-grid--align-heads`라 목록과 표가 같은 높이에서 시작한다. 연간 보고 표의 첫 열(「지출 합계」)은 꺾지 않는다.

고친 기록(2026-12-07, 밀도 적용): 네 쪽에 `regular` 밀도를 명시했다(`<html data-density="regular">`). 본문 자리는 쪽 틀(`cherrie-page`)이고 거래 내역 쪽 머리는 `cherrie-page-header`다. 거래 내역 표에만 `cherrie-table--compact`를 달아 한 화면에 거래를 더 보인다. 작은 단추 변형과 숫자 변형을 지우고 역할 변형을 쓴다. 대시보드의 두 열 절 사이는 `cherrie-grid--gap-section`이다. 나누기 서랍의 「줄 더하기」 글자 단추 줄만 `cherrie-cluster--16`을 남긴다. 여백 없는 글자 단추 옆은 부품 바닥처럼 밀도와 관계없이 16이다(CHANGELOG 「글자 단추와 아이콘 도구 단추를 나눴다」). 거래 표는 내용 열이 남는 폭을 갖는다(열 머리 `cherrie-table__primary`). 분류 칸은 꺾지 않아(`cherrie-table__nowrap`) 나눈 거래의 태그 둘이 한 줄에 선다.

고친 기록(2026-12-06, 샘플 화면 검토): 거래 나누기 줄의 금액 칸이 메모 칸보다 짧던 것은 NumberInput 폭이 내용에 맞춰지는 탓이라 `cherrie-number-input--block`을 붙였고, 「셋째 줄 지우기」를 줄 밖으로 옮겼다. 검색 칸 폭을 기간 칸과 맞췄다. 390px 거래 표는 분류·결제 수단·금액 칸을 감추고 첫 칸 아래 줄에 태그와 금액을 둬 가로 스크롤 없이 보인다(내용 줄임 폭도 줄였다). 예산 표는 390px에서 줄마다 덩어리로 쌓는다. 가구원 칸은 아바타 하나에 전체 이름을 aria-label로 단다.

고친 기록(2026-12-06, 모바일 CSS 작업): 예산 사용 막대에 달이 지난 비율 자리의 「오늘」 눈금을 달았다. 예산 넘은 분류 알림을 테두리 경고(`cherrie-alert--warning cherrie-alert--outline`)로 바꿨다. 요약 숫자를 한 면 묶음으로 묶었다. 누적 지출 선은 이번 달을 지금 계열, 지난달을 비교 계열로 그린다. 거래 내역과 연간 보고의 위치 안내 문장(「오른쪽에서」, 「왼쪽 상자로」, 「왼쪽 분류 열」)을 위치 낱말 없는 문장으로 바꿨다. 767px 이하에서는 상단 막대의 메뉴 단추 대신 아래 탭 막대(MobileNav) 네 칸을 쓴다.
