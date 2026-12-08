# 샘플 모음

Armatura 컴포넌트를 분야가 다른 아홉 사이트와 디자인 시스템 문서 사이트(`system/`)에 붙여 본 정적 HTML 모음이다. 포털은 문서 사이트를 맨 위 절에 따로 두고, 아홉 사이트를 3열 카드로 둔다. 컴포넌트 미리보기는 부품을 하나씩 보여 준다. 여기서는 부품끼리 맞물릴 때 생기는 어긋남을 찾는다. 간격, 높이, 글자 위계, 테마, 좁은 폭, 행동 버그를 본다.

원칙: 부품을 어디에 붙여도 기본값만으로 맞아야 한다. 예를 들어 앱 틀 상단 막대와 서랍 머리는 같은 높이(`bar` 토큰, 56px)라 나란히 놓여도 선이 맞는다. 사이트에서 어긋나 보이면 사이트의 `app.css`로 덮지 않고 `src/`를 고친다.

## 여는 법

1. `src/`를 바꿨으면 `python3 scripts/build_bundle.py`를 실행한다.
2. `examples/sample-site/index.html`(포털)을 브라우저로 연다. 서버는 필요 없다. 각 사이트 폴더의 `index.html`을 바로 열어도 된다.

사이트 파일은 상대 경로(`../../../tokens.css`, `../shared/`, `../index.html`)만 쓴다. 네트워크가 필요한 것은 웹 글꼴과 일부 CDN(코드 색칠)뿐이고, 없어도 화면은 열린다.

## 사이트

| 폴더 | 사이트 | 분야 | 주로 보는 것 |
| --- | --- | --- | --- |
| `system/` | Armatura 디자인 시스템 | 디자인 시스템 | 원칙, 토큰, 컴포넌트 목록(미리보기로 연결) |
| `commerce/` | 소담 공방 주문 관리 | 업무 관리 | 상태가 많은 데이터 표, 서랍 상세, 일괄 처리, 차트 |
| `blog/` | 느린 기록 | 블로그 | 긴 본문, 목차, 코드 블록, 댓글, 글 목록 |
| `landing/` | 모아 | 랜딩 페이지 | 첫 화면, 가격표, 자주 묻는 질문, 문의 폼, 단계형 가입 |
| `docs/` | 잇다 문서 | 개발 문서 | 문서 트리, 코드 탭, API 표, 검색 창, 옛 버전 띠 |
| `workspace/` | 한마당 | 협업 도구 | 이슈 목록과 보드, 이슈 서랍, 달력, 팀원 관리 |
| `store/` | 소담 공방 상점 | 쇼핑몰 | 상품 격자와 상세, 옵션, 장바구니, 단계형 주문. 아홉 사이트 가운데 이곳만 소비자 화면 프리셋(`<html data-preset="consumer">`, 주 단추가 체리)을 쓴다 |
| `community/` | 마실 | 커뮤니티 | 게시판 목록, 댓글과 답글, 글쓰기, 프로필 |
| `booking/` | 자리 | 예약 | 날짜·시간대 고르기, 남은 자리, 단계형 예약과 취소 |
| `finance/` | 살림 | 가계부 | 큰 숫자, 차트, 거래 표, 예산 사용률 |

각 폴더의 `README.md`에 쪽별 컴포넌트, 데이터 구성, 주소로 여는 상태(`?scenario=empty`, `?scenario=error` 등), 점검 순서, 지금 보이는 결함이 있다.

## 함께 쓰는 것

- `shared/lib/faker-ko-10.6.0.min.js`: 목업 데이터 라이브러리 faker의 한국어판(MIT). 사이트마다 씨앗값과 기준 시각(2026-12-04 14:00 KST)을 고정해 열 때마다 같은 화면이 나온다. 다시 묶는 법은 `commerce/README.md` 「데이터」.
- `shared/images.js`: 사진 주소 목록(전역 `SampleImages`). 상품·표지·장소 사진은 picsum.photos 번호로 고정한다. 인물 사진(`people`)은 비워 두어 아바타는 머리글자가 기본이다.
- `shared/tab-bar.js`·`shared/tab-bar.css`: 앱 틀 샘플(commerce·finance·workspace)의 767px 이하 아래 탭 막대(MobileNav). 상단 막대의 메뉴 단추를 숨기고 앱 틀 높이를 막대만큼 줄인다.
- `shared/detail-host.js`: 목록 화면의 상세를 1024px 이상에서는 앱 틀 상세 칸(비모달, ↑↓로 행을 옮기면 따라 바뀜)에, 그보다 좁으면 서랍에 연다. commerce `orders.html`과 workspace `issues.html`이 쓴다.
- `portal.css`: 포털 쪽 배치.

## 캡처 검사

```sh
node tools/capture/capture.mjs --only 'Sample-*' --out out/capture/samples
node tools/capture/capture.mjs --only 'Sample-blog-*' --out out/capture/blog
```

포털은 이 폴더의 `capture.json`, 각 사이트는 자기 폴더의 `capture.json`에 상태를 적는다. 경로는 그 폴더 기준이고, 이름은 `<사이트>-<상태>`로 쓴다. 캡처 이름 앞에는 `Sample-`이 붙는다.

## 사이트를 더하는 법

1. 폴더를 만들고 `../../../tokens.css`, `../../../components/bundle.css`, `../../../components/bundle.js`를 불러온다.
2. 쪽 전용 배치는 `assets/app.css`에 `@layer product`로 두고 값은 토큰에서만 가져온다.
3. `README.md`와 `capture.json`을 둔다.
4. 포털 `index.html`의 `SITES`에 한 항목을 더한다.
