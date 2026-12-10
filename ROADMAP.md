# Armatura 로드맵

1~4차와 문서 표시 묶음을 이번에 전부 만든다(2026-10-17 결정). 5차(테마 모음·Tailwind·Figma·npm)는 하지 않는다. 5차에 있던 밀도 전환은 2026-12-07에 되살렸다(아래 「밀도 체계」). 쓰임새는 설치형보다 **참조 복사형**이다 — 다른 프로젝트와 아티팩트가 이 저장소를 읽고 필요한 것을 복사해 간다.

## 1차 — 새 제품을 바로 시작하게 하는 것
- [x] 브랜드 색 생성 스크립트(대표색 하나 → `brand-50`~`900` + 대비 검사)
- [x] 화면 캡처 검사(모든 미리보기 × 밝음·어두움 × 데스크톱·휴대폰)
- [x] App Shell
- [x] Top Nav · Mobile Nav
- [x] Stack · Cluster · Grid · Container · Divider
- [x] Form Layout

## 2차 — 입력
- [x] 콤보박스 계열: Combobox(검색되는 선택) · MultiSelect · TagInput
- [x] 날짜 계열: Calendar · DateInput · DateRangeInput · TimeInput · DateTimeInput
- [x] NumberInput
- [x] OtpInput
- [x] ToggleButton · ToggleGroup · SegmentedControl · Toolbar · ButtonGroup
- [x] SelectableCard

## 3차 — 목록·내용·겹침
- [x] List · MetadataList · TreeList · OverflowList
- [x] Heading · Text · Kbd · Blockquote
- [x] Timestamp · Timer
- [x] Banner
- [x] StatusDot
- [x] CommandPalette · ContextMenu · HoverCard
- [x] BottomSheet
- [x] AspectRatio · ScrollArea

## 문서 표시 묶음
- [x] 코드 색 토큰(`code-*`)
- [x] CodeBlock
- [x] Markdown 뷰어(`cherrie-prose`)
- [x] Mermaid 뷰어

## 4차 — 패턴·문구·형식
- [x] 화면 견본: 목록→상세 · 설정 · 폼 · 로그인 · 오류(404·500) · 첫 사용 빈 화면
- [x] 화면 견본: 갤러리 · 긴 글 · 사람 소개 · 요금제
- [x] 데이터 화면 견본: 쪽 전체 표(`TemplateTable`) · 분석(`TemplateAnalytics`) · 세 칸 받은편지함(`TemplateInbox`)
- [x] LiveList 패턴(열린 목록을 깜빡임 없이 갱신)
- [x] 문구 사전
- [x] `Cherrie.format`(날짜·시각·상대 시각·숫자·금액·파일 크기)

## 참조 복사형 쓰임새
- [x] `dist/` 한 파일 묶음(armatura.css · armatura.js)과 컴포넌트별 복사 목록
- [x] `USING.md` — 다른 프로젝트·아티팩트에서 이 시스템으로 뼈대를 세우는 절차

## 밀도 체계

2026-12-07에 「밀도 토큰(화면 전체를 촘촘하게 바꾸는 스위치)은 만들지 않는다(2026-12-06 확인)」를 뒤집었다. 사용자 요구 원문은 「사이트의 특성에 맞춰서 일관된 간격과 구성으로 보여야해. 예를들어 주문목록같은경우는 밀도있는 구성으로 한다면, api문서같은건 평범한 밀도, 블로그같은건 좀더 여유있는 밀도, 랜딩페이지도 여유있는 밀도 구성으로 해야지.」다. 사이트 최상위 요소의 `data-density`(`compact`·`regular`·`spacious`)가 간격·쪽 여백·행 높이·조작 높이·글자 역할을 함께 바꾼다.

- [x] 밀도 역할 토큰과 빌드 검사(`tokens.json`의 `density`, `scripts/density.py`). `DataTable` 행 높이 탭 속성을 `data-rows`로 바꿈
- [x] 부품이 밀도 역할 토큰을 읽게 하기
- [ ] 글자 단추와 아이콘 도구 단추 나누기
- [ ] 쪽 틀·쪽 머리·띠 부품(`components/Page`)과 쪽 단위 검사기
- [ ] 문서 두 사이트를 앱 틀과 읽는 쪽 틀로 다시 짜기
- [x] 샘플 사이트에 밀도와 쪽 틀 적용(문서 사이트·디자인 시스템 사이트는 「문서 두 사이트」 항목에서)
- [x] 쪽 단위 검사를 실패로 올리고 간격·레이아웃 문서 쪽을 고쳐 쓰기, `CHANGELOG.md` 2026-12-07 절에 적기
- [x] 컴포넌트 미리보기 예시마다 마크업 코드와 한 줄 설명 붙이기(`data-example`), README 해야 할 것·하지 말 것 그림 칸 채우기
- [x] 열이 3개 이하인 표의 폭: 명세 결정 21(「열이 3개 이하인 표는 `measure`에서 멈춘다」)은 하지 않기로 했다(2026-12-08). 글 폭은 본문 칸이 정한다는 원칙(`Page` 「글 폭」)과 어긋나고, 표만 680에서 멈추면 한 쪽의 오른쪽 끝선이 둘이 된다. 표는 쪽 끝선까지 가고 남는 폭은 `cherrie-table__primary` 열이 갖는다

## 하지 않는 것
Rich Text Editor, Power Search, Carousel, Lightbox, Resize Handle, 가상 스크롤, 열 너비 끌기, 5차의 테마 모음·Tailwind·Figma·npm.

밀도 토큰을 만들지 않는다던 2026-12-06 결정은 2026-12-07에 뒤집었다(위 「밀도 체계」).

판을 내지 않는다던 2026-12-08 결정은 같은 날 뒤집었다. PR이 병합될 때마다 판 `v0.1.<N>`의 N이 저절로 오르고 GitHub 릴리스가 쌓인다(`docs/decisions.md` 「판을 낸다(0.1.N)」). npm 꾸러미는 여전히 내지 않는다.

견본 테마 세 벌(`themes/`, 먹·숲·자두)은 2026-12-07 사용자 요청(「astryx 수준」 디자인 시스템 사이트)으로 더했다. 브랜드 색·글꼴·모서리·그림자 값만 바꾼 예시이고 문서 사이트 테마 쪽에서 비교한다. 5차의 「테마 모음」(배포용 테마 묶음을 늘려 가는 일)은 여전히 하지 않는다.

## 미룬 것
- [ ] 샘플 사이트 상품 사진 교체. 맞는 사진 원천이 없다(`docs/foundations/shadow.md` 「사진」).

## 남은 질문(개편안 2)

개편안 2(PR #6~#10)에서 넣지 않고 미룬 안이다. 각 항목은 무엇을 보면 다시 여는지(뒤집을 조건)를 함께 적었다. 정하는 사람은 사용자다.

| 질문 | 지금 상태 | 다시 여는 조건 |
| --- | --- | --- |
| 한 계열 차트를 `data-1` 파랑 대신 잉크(oklch 30% 이하)로 그릴까 | `data-1` 그대로다(`docs/foundations/color.md` 「색 — 두 층」). 파랑이 검정 단추·체리와 무관한 셋째 색으로 남는다 | 주문 관리·가계부 샘플을 `data-1`과 잉크 두 벌로 찍고 흑백으로 바꿔 견준다. 잉크 막대 30개가 주 데이터로 읽히고 `data-other` 회색과 명도 차가 30%p 이상이면 사용자가 정한다 |
| 가계부 분류 막대에 예산선(1px 세로선)과 빗금을 그릴까 | 넣지 않았다. 글자 라벨 「예산 넘음」으로 알린다. `Chart`에 막대 하나에만 표시를 더하는 경로가 `highlight`뿐이라 새 기능이 된다 | 글자 라벨로 예산 초과가 부족하다는 근거가 나오면 `Chart` 기능 요청으로 따로 다룬다 |
| 예산 사용 막대의 주황 채움을 잉크로 바꿀까 | 주황 그대로다. 「18.6% 썼는데 달은 12% 지남」 경고를 글자 한 줄로만 알리면 첫 화면에서 경고가 약해진다 | 가계부 첫 화면에 유채색이 다섯이라는 지적은 맞다. 알림 상자와 막대 중 한 곳만 주황으로 남기는 두 벌을 찍어 본다 |
| `radius-lg`를 10에서 12로 올릴까 | 10 그대로다. 대신 상자 수를 줄였다(상자 안에 상자를 넣지 않는다) | 상자를 줄인 뒤의 캡처에서도 카드와 단추가 같은 모양으로 읽히면 `radius-lg` 12만 다시 본다(`radius-xl` 16은 보지 않는다) |
| 좁은 폭 `label`을 15/20으로, 주 단추 글자를 600으로 올릴까 | `label` 14/20 500 그대로다 | 700 제목 옆에서 주 단추가 가볍게 보인다는 캡처가 나오면 주 단추 변형만 600으로 먼저 본다 |
| `caption`·`overline`을 좁은 폭에서 13/18로 올릴까 | 12/16 그대로다. 25개 CSS 파일이 쓰고, 13/18이면 `MobileNav` 탭 높이(56px, 여유 0)를 넘길 수 있다 | 390px에서 12px 메타 글자가 읽기 어렵다는 근거(사용자 지적, 캡처)가 나오면 `MobileNav` 줄 높이 고정과 함께 다시 연다 |
| Windows Malgun Gothic에서 600과 700이 같아지는 문제 | 막지 않았다. Pretendard를 받지 못해 Malgun Gothic으로 그려지면 600이 없어 700으로 그려진다. 요약 숫자(`stat` 600)와 제목(700)의 굵기 차이가 사라진다 | Windows에서 글꼴 받기에 실패하는 경우가 실제로 잦다는 근거가 나오면 숫자 크기 차이(28 대 36)만으로 위계가 서는지 캡처로 본다 |


