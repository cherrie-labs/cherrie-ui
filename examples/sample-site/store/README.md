# 상점: 소담 공방 상점

샘플 모음(`../README.md`)의 하나다. 관리 화면 `commerce/`와 같은 가상의 도자기 공방 「소담 공방」의 고객용 온라인 상점이다. 휴대폰부터 짜는 고객 화면에서 상품 격자, 옵션 고르기, 장바구니, 단계형 주문이 맞물리는지 본다.

상품 14개의 이름·옵션·가격·재고·배송비·출고 마감은 `../commerce/assets/data/catalog.js`를 그대로 불러온다(그 파일은 고치지 않는다). 그래서 관리 화면에서 품절인 국그릇과 분청 접시 30cm는 여기서도 품절이고, 판매 중지한 소금단지(P14)는 목록에 없다. 상점·상품·주문은 모두 예시 데이터이고 실제로 결제되지 않는다. 기준 시각은 2026-12-04(금) 14:00 KST로 고정했다.

## 여는 법

1. `src/`를 바꿨으면 `python3 scripts/build_bundle.py`를 실행한다.
2. `examples/sample-site/store/index.html`을 브라우저로 연다. 서버는 필요 없다.
3. 장바구니가 비어 있으면 `cart.html?cart=demo`로 예시 장바구니를 채운다.

## 화면과 쓰는 컴포넌트

| 파일 | 화면 | 쓰는 컴포넌트 |
| --- | --- | --- |
| `index.html` | 상품 목록. 분류 거르기(개수 포함), 가격 상한 슬라이더, 품절 상품 빼기, 정렬, 상품 카드 격자(품절·일부 품절·주문 제작·겨울 할인 표시), 결과 없음 | TopNav, MobileNav(전체 화면 메뉴), Container, Heading, Tag(거르기), Slider(가격 상한), Checkbox, Select, Grid(자동 열), Card(눌리는 카드), AspectRatio, Badge, Text(두 줄 자르기), EmptyState, Skeleton |
| `product.html?id=P02` | 상품 상세. 사진 세 장과 작은 사진 고르기, 옵션(품절 옵션은 꺼짐), 각인 글자(P09, 12자, 글자 수와 오류), 포장(긴 이름), 수량, 합계, 장바구니 담기와 바로 주문(휴대폰 폭 768px 미만에서는 두 단추가 옵션·수량을 고르는 아래 시트를 연다), 배송 안내(출고 마감·제주·도서산간), 상세 정보 | Breadcrumb, AspectRatio, BottomSheet(휴대폰 폭에서 옵션·수량), SelectableCard, TextField(글자 수·오류·흔들림), Radio, NumberInput, Button, Alert, Section, MetadataList, Accordion, Toast(동작 단추) |
| `cart.html` | 장바구니. 수량 바꾸기, 빼기와 되돌리기, 품절된 줄 경고와 한 번에 빼기, 무료 배송까지 남은 금액, 빈 장바구니 | Heading, Badge, Alert, NumberInput(작게), Button, Progress(필드), Toast(되돌리기), EmptyState |
| `checkout.html` | 단계형 주문. 배송지 폼 검사(오류 요약), 결제 수단과 무통장입금 기한, 쿠폰(없는 번호·끝난 쿠폰·최소 금액), 확인과 동의, 결제 거절, 주문 완료 | Stepper, FormLayout(오류 요약), TextField, Select, SelectableCard, Alert, Badge, Checkbox, MetadataList(복사 단추), List, Spinner |

## 데이터

| 파일 | 하는 일 |
| --- | --- |
| `../commerce/assets/data/catalog.js` | 상품·옵션·가격·재고, 기본 배송비 3,000원, 무료 배송 기준 50,000원, 출고 마감 16시, 지역별 추가 배송비(제주 3,000원, 울릉군 5,000원), 입금 기한 3일. 읽기만 한다 |
| `assets/data/store-data.js` | 상점에만 쓰는 값: 분류, 상품 설명·크기·무게, 겨울 할인(찻잔 2인 세트 10%, 술잔 2개 15%), 포장, 쿠폰 셋, 결제 수단, 예시 장바구니 둘. faker(씨앗값 20261204)로 예시 주문자 셋(제주·서울·울릉)과 주문 번호를 만든다 |
| `assets/app.js` | 시나리오, 불러오기와 다시 시도, 장바구니 저장(localStorage), 금액 계산, 사진 자리, 날짜 꼴 |
| `assets/shell.js` | 위쪽 내비게이션, 휴대폰 메뉴, 아래 안내 줄 |
| `assets/index.js` · `product.js` · `cart.js` · `checkout.js` | 쪽마다의 화면 |

금액 규칙은 한 함수(`App.totals`)에 있다. 무료 배송 기준은 겨울 할인을 뺀 상품 금액이다. 쿠폰은 그 뒤에 빼고, 제주·도서산간 배송비는 무료 배송이어도 붙는다. 품절된 줄은 금액에 넣지 않는다.

사진: `shared/images.js`(전역 `SampleImages.products`, 키 P01~P14)가 생기면 `App.photo`가 사진을 쓰고, 없으면 「사진 준비 중」 빈 자리를 그린다. 2026-12-05 현재 파일이 없어 네 쪽의 `<script>`에 넣지 않았다. 파일이 생기면 각 쪽의 `catalog.js` 줄 앞에 `<script src="../shared/images.js"></script>`를 더한다. 없는 파일을 부르면 콘솔 오류가 난다.

데이터에 일부러 넣은 어려운 경우:

- 비싼 옵션: 달항아리 화병 중 148,000원(남은 수량 1개), 다기 세트 186,000원
- 긴 옵션 이름: 「선물 포장(한지 보자기와 손글씨 카드, 가격표는 빼고 보냅니다)」
- 할인·쿠폰·추가 배송비가 겹친 합계: 예시 장바구니 + 제주 + WINTER10 → 상품 335,000원, 할인 −5,600원, 쿠폰 −15,000원, 제주 3,000원, 합계 317,400원
- 담은 뒤 품절된 줄(국그릇), 주문 제작 줄(각인 머그, 각인 「할머니 여든 생신 축하」)
- 긴 상세 주소(제주 예시 주문자, `commerce`와 같은 문장)
- 끝난 쿠폰 FIRST3000, 최소 금액이 모자란 쿠폰

## 주소로 여는 상태

| 값 | 뜻 |
| --- | --- |
| `?cart=demo` | 예시 장바구니 다섯 줄로 바꾼다. 채운 뒤 주소에서 이 값을 지워, 새로 고쳐도 다시 덮지 않는다 |
| `?cart=small` | 수저받침·향꽂이 두 줄(28,000원). 무료 배송까지 22,000원 |
| `?scenario=late` | 같은 날 17:30. 출고 마감이 지나 12월 7일(월) 출고를 안내한다 |
| `?scenario=empty` | 파는 상품이 없고 장바구니도 비어 있다 |
| `?scenario=error` | 첫 불러오기가 실패한다. 「다시 시도」를 누르면 불러온다 |
| `index.html?cat=deco&price=20000&avail=1&sort=low` | 거르기 상태. 화면에서 바꾸면 주소에도 남는다. `price`는 가격 상한(원, 10,000 단위, 맨 끝 190,000이면 거르지 않아 주소에서 빠진다). `cat=deco&price=10000`은 결과 0개 |
| `product.html?id=P14` | 판매 중지 상품. `id=X99`는 없는 상품 |
| `checkout.html?step=1\|2\|3` | 그 단계를 연다. 배송지가 덜 채워졌으면 1단계로 돌아간다 |
| `checkout.html?fill=jeju\|seoul\|ulleung` | faker 예시 주문자로 배송지를 채운다 |
| `checkout.html?pay=card\|easy\|deposit&coupon=WINTER10` | 결제 수단과 쿠폰을 미리 고른다 |
| `checkout.html?invalid=1` | 빈 배송지로 제출해 오류 다섯 칸과 요약을 보인다 |
| `checkout.html?payfail=1` | 카드·간편결제 제출이 한 번 거절된다 |
| `checkout.html?done=1` | 주문 완료 화면 |

시나리오 값은 화면 안의 링크를 따라가도 유지된다.

## 점검 순서

1. 캡처 검사를 돌린다. 이 폴더의 `capture.json`에 적힌 10개 상태를 찍는다.

   ```sh
   node tools/capture/capture.mjs --only 'Sample-store-*' --out out/capture/store
   ```

2. 찍은 화면을 390px과 1440px, 밝음과 어두움에서 눈으로 본다.
3. 직접 눌러 본다.
   - 목록: 분류 칩, 가격 상한(슬라이더를 끌고 방향키·Home·End로 옮긴다), 품절 상품 빼기, 정렬. `화병과 소품` + 가격 상한 10,000원이면 결과 없음과 「조건 지우기」
   - 상세(휴대폰 폭 390px): 「장바구니에 담기」가 옵션·수량 시트를 연다. P09는 시트 안에서 빈 각인으로 담으면 시트가 열린 채 오류가 나고, 바르게 쓰면 시트가 닫히고 담기 알림이 뜬다. 창을 768px 이상으로 넓히면 칸이 쪽 안으로 돌아간다
   - 상세(P09): 빈 각인으로 담기 → 오류와 흔들림, 「!」를 넣으면 다른 오류, 바르게 쓰면 담기 알림과 위쪽 개수 배지가 튄다
   - 상세(P04): 「중」을 담은 뒤 한 번 더 담으면 남은 수량 알림
   - 장바구니: 수량 더하기로 무료 배송 막대가 바뀌는지, 빼기 뒤 「되돌리기」로 같은 자리에 돌아오는지
   - 주문: 1단계 빈 제출 → 오류 요약 링크, 2단계 무통장입금 고르기와 쿠폰 셋, 3단계 동의 없이 제출, `payfail=1`로 거절 알림

`assets/app.css`에는 이 샘플에만 있는 배치만 둔다. Armatura의 결함을 여기서 덮어 가리지 않는다. 결함은 `src/`에서 고친다.

## 지금 보이는 결함

2026-12-05 ego 브라우저로 1440·390px, 밝음·어두움에서 확인했다.

| 어디서 보이나 | 무엇 | 원인 |
| --- | --- | --- |
| 위쪽 내비게이션의 장바구니 개수(`ui-badge--count`) | 0개일 때 `hidden`을 달아도 「0」 배지가 보인다. 이 샘플은 0개면 배지를 그리지 않는 것으로 피했다(`app.js` `updateCount`) | `bundle.css`에 전역 `[hidden] { display: none }`이 없고 컴포넌트마다 따로 둔다. `.ui-badge { display: inline-flex }`가 브라우저 기본 `[hidden]`을 이긴다. Badge 말고도 `[hidden]` 규칙이 없는 부품은 같을 것으로 추정 |
| `cart.html?cart=demo` 주문 금액의 무료 배송 막대 값(`ui-progress-field__value`) | 「329,400원 / 50,000원」의 「원」이 고정폭 글꼴 대체 글자로 그려져 글자 사이가 벌어진다 | 값 자리가 `font-mono`다. README 「글자」는 한글 문장에 고정폭 글꼴을 쓰지 말라고 하는데, 값에 단위가 붙으면 한글이 들어간다 |
| `checkout.html?…&done=1` 주문 번호 줄(`ui-metadata--horizontal` + `ui-metadata__copy`) | 키 「주문 번호」가 값 글자보다 약 7px 위에 놓인다 | 값 칸 안의 32px 복사 단추가 줄 높이를 키우는데 키는 위쪽에 맞춘다(추정) |
| 상품 상세 「자세한 정보」(`ui-section__title` 아래 `ui-accordion`) | 아코디언 제목이 절 제목보다 4px 안쪽에서 시작한다 | 아코디언 머리 단추의 좌우 안쪽 여백. 의도한 것인지 확인이 필요하다 |

결함은 아니지만 알아 둘 것: Phosphor 묶음(`vendor/phosphor/`)에 장바구니·가방·트럭 아이콘이 없어 장바구니 단추는 글자로만 둔다.
