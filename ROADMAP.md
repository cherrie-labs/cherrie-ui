# Armatura 로드맵

1~4차와 문서 표시 묶음을 이번에 전부 만든다(2026-10-17 결정). 5차(테마 모음·밀도 전환·Tailwind·Figma·npm)는 하지 않는다. 쓰임새는 설치형보다 **참조 복사형**이다 — 다른 프로젝트와 아티팩트가 이 저장소를 읽고 필요한 것을 복사해 간다.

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
- [x] Markdown 뷰어(`ui-prose`)
- [x] Mermaid 뷰어

## 4차 — 패턴·문구·형식
- [x] 화면 견본: 목록→상세 · 설정 · 폼 · 로그인 · 오류(404·500) · 첫 사용 빈 화면
- [x] LiveList 패턴(열린 목록을 깜빡임 없이 갱신)
- [x] 문구 사전
- [x] `Armatura.format`(날짜·시각·상대 시각·숫자·금액·파일 크기)

## 참조 복사형 쓰임새
- [x] `dist/` 한 파일 묶음(armatura.css · armatura.js)과 컴포넌트별 복사 목록
- [x] `USING.md` — 다른 프로젝트·아티팩트에서 이 시스템으로 뼈대를 세우는 절차

## 하지 않는 것
Rich Text Editor, Power Search, Carousel, Lightbox, Resize Handle, 가상 스크롤, 열 너비 끌기, 5차 전부.

밀도 토큰(화면 전체를 촘촘하게 바꾸는 스위치)도 만들지 않는다(2026-12-06 확인). 데이터 화면은 `ui-table--compact`를 기본으로 고른다(`patterns.md`의 「데이터 화면의 밀도」).

## 미룬 것
- [ ] 판 태그(git tag). 지금은 `CHANGELOG.md`만 둔다. 태그는 사용자가 정할 때 단다.
- [ ] 샘플 사이트 상품 사진 교체. 맞는 사진 원천이 없다(`README.md`의 「사진」).
