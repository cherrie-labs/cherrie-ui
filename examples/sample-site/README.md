# 샘플 모음

Armatura 컴포넌트를 분야가 다른 열 사이트와 디자인 시스템 문서 사이트(`system/`)에 붙여 본 정적 HTML 모음이다. 첫 쪽(`index.html`)은 문서 사이트 개요(`system/index.html`)로 넘기기만 한다(스크립트 없는 meta refresh와 링크). 사이트 목록은 문서 사이트 위 막대 「샘플」(`system/samples.html`)에 있다. 왼쪽 탐색에 사이트마다 한 줄, 본문에 썸네일 카드가 있고, 사이트를 고르면(`samples.html?site=<폴더>`) 무엇을 보는지와 쪽·상태 목록이 나온다. 컴포넌트 미리보기는 부품을 하나씩 보여 준다. 여기서는 부품끼리 맞물릴 때 생기는 어긋남을 찾는다. 간격, 높이, 글자 위계, 테마, 좁은 폭, 행동 버그를 본다.

원칙: 부품을 어디에 붙여도 기본값만으로 맞아야 한다. 예를 들어 앱 틀 상단 막대와 서랍 머리는 같은 높이(`bar` 토큰, 56px)라 나란히 놓여도 선이 맞는다. 사이트에서 어긋나 보이면 사이트의 `app.css`로 덮지 않고 `src/`를 고친다.

## 여는 법

1. `src/`를 바꿨으면 `python3 scripts/build_bundle.py`를 실행한다.
2. `examples/sample-site/index.html`을 브라우저로 연다. 문서 사이트 개요로 넘어간다. 서버는 필요 없다. 샘플 사이트는 위 막대 「샘플」에서 고르고, 각 사이트 폴더의 `index.html`을 바로 열어도 된다.

사이트 파일은 상대 경로(`../../../tokens.css`, `../shared/`, `../system/samples.html`)만 쓴다. 사이트의 「샘플 모음」 링크는 문서 사이트 샘플 쪽(`../system/samples.html`)으로 간다(`shared/sample-link.js`). 네트워크가 필요한 것은 웹 글꼴과 일부 CDN(코드 색칠)뿐이고, 없어도 화면은 열린다.

## 사이트

| 폴더 | 사이트 | 분야 | 주로 보는 것 |
| --- | --- | --- | --- |
| `system/` | Armatura 디자인 시스템 | 디자인 시스템 | 원칙, 토큰, 컴포넌트 목록(미리보기로 연결) |
| `commerce/` | 소담 공방 주문 관리 | 업무 관리 | 상태가 많은 데이터 표, 서랍 상세, 일괄 처리, 차트 |
| `blog/` | 느린 기록 | 블로그 | 긴 본문, 목차, 코드 블록, 댓글, 글 목록 |
| `landing/` | 모아 | 랜딩 페이지 | 첫 화면, 가격표, 자주 묻는 질문, 문의 폼, 단계형 가입 |
| `docs/` | 잇다 문서 | 개발 문서 | 문서 트리, 코드 탭, API 표, 검색 창, 옛 버전 띠 |
| `workspace/` | 한마당 | 협업 도구 | 이슈 목록과 보드, 이슈 서랍, 달력, 팀원 관리 |
| `store/` | 소담 공방 상점 | 쇼핑몰 | 상품 격자와 상세, 옵션, 장바구니, 단계형 주문. 열 사이트 가운데 이곳만 소비자 화면 프리셋(`<html data-preset="consumer">`, 주 단추가 체리)을 쓴다 |
| `community/` | 마실 | 커뮤니티 | 게시판 목록, 댓글과 답글, 글쓰기, 프로필 |
| `booking/` | 자리 | 예약 | 날짜·시간대 고르기, 남은 자리, 단계형 예약과 취소 |
| `finance/` | 살림 | 가계부 | 큰 숫자, 차트, 거래 표, 예산 사용률 |
| `cloud/` | 띄움 | 개발자용 클라우드 서비스 소개 | 공지 띠, 가운데 메뉴 상단 막대, 제품 화면 모형(배포 목록), 4열 카드 격자, 어두운 띠, 사진 카드, 코드 탭, 월 요금 계산기, 스크롤 등장 |

각 폴더의 `README.md`에 쪽별 컴포넌트, 데이터 구성, 주소로 여는 상태(`?scenario=empty`, `?scenario=error` 등), 점검 순서, 지금 보이는 결함이 있다.

## 함께 쓰는 것

- `shared/lib/faker-ko-10.6.0.min.js`: 목업 데이터 라이브러리 faker의 한국어판(MIT). 사이트마다 씨앗값과 기준 시각(2026-12-04 14:00 KST)을 고정해 열 때마다 같은 화면이 나온다. 다시 묶는 법은 `commerce/README.md` 「데이터」.
- `shared/images.js`: 사진 주소 목록(전역 `SampleImages`). 상품·표지·장소 사진은 picsum.photos 번호로 고정한다. 인물 사진(`people`)은 비워 두어 아바타는 머리글자가 기본이다.
- `shared/tab-bar.js`·`shared/tab-bar.css`: 앱 틀 샘플(commerce·finance·workspace)의 767px 이하 아래 탭 막대(MobileNav). 상단 막대의 메뉴 단추를 숨기고 앱 틀 높이를 막대만큼 줄인다.
- `shared/detail-host.js`: 목록 화면의 상세를 1024px 이상에서는 앱 틀 상세 칸(비모달, ↑↓로 행을 옮기면 따라 바뀜)에, 그보다 좁으면 서랍에 연다. commerce `orders.html`과 workspace `issues.html`이 쓴다.

## 점검 순서

샘플 사이트나 그 사이트가 쓰는 부품을 고친 뒤 돈다. 저장소를 고치는 사람용 절차라 문서 사이트 샘플 쪽에는 싣지 않는다(2026-12-08).

1. `python3 scripts/build_bundle.py`로 빌드한다. 사이트는 늘 마지막 빌드를 보여 준다.
2. `node tools/capture/capture.mjs --only 'Sample-*'`로 캡처 검사를 돌린다. 사이트마다 폴더의 `capture.json`에 적힌 상태를 밝음·어두움, 1200·700·390px로 찍고 콘솔 오류·넘침·대비를 검사한다.
3. 찍은 화면을 눈으로 본다. 검사를 통과해도 배치가 무너질 수 있다. 사이트끼리 견주어 같은 부품이 같은 높이·간격·글자로 보이는지 본다.
4. 직접 눌러 본다. 각 사이트 README 「점검 순서」를 따라 서랍·대화상자·폼 오류·키보드 이동을 해 본다.

## 캡처 검사

```sh
node tools/capture/capture.mjs --only 'Sample-*' --out out/capture/samples
node tools/capture/capture.mjs --only 'Sample-blog-*' --out out/capture/blog
```

각 사이트는 자기 폴더의 `capture.json`에 상태를 적는다(첫 쪽 `index.html`은 넘기기만 하므로 목록이 없다). 경로는 그 폴더 기준이고, 이름은 `<사이트>-<상태>`로 쓴다. 캡처 이름 앞에는 `Sample-`이 붙는다.

## 사이트를 더하는 법

1. 폴더를 만들고 `../../../tokens.css`, `../../../components/bundle.css`, `../../../components/bundle.js`를 불러온다.
2. 쪽 전용 배치는 `assets/app.css`에 `@layer product`로 두고 값은 토큰에서만 가져온다.
3. `README.md`와 `capture.json`을 둔다. `capture.json`의 `"site"`에 아이콘(`vendor/phosphor`에 있는 이름)·한 줄 설명·주로 쓰는 부품을 적는다(`{"icon": "tray", "desc": "…", "parts": ["AppShell", …]}`).
4. 이 README 「사이트」 표에 폴더·사이트·분야·주로 보는 것 한 행을 더한다. 표의 차례가 샘플 쪽 차례다.
5. `node tools/capture/sample-thumbs.mjs --only <폴더>`로 썸네일을 찍고 `python3 examples/sample-site/system/build.py`를 다시 돌린다. 문서 사이트 샘플 쪽(`system/samples.py`)이 폴더를 읽어 카드·왼쪽 탐색·검색에 더한다. 표 행이나 `"site"`가 빠지면 `build.py`가 멈춘다.
