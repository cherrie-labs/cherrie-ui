# 컴포넌트

Cherrie 컴포넌트 101개의 목록. 분류마다 이름 · 한 줄 설명 · 짝 문서다.

- 사람이 보는 쪽: <https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/components.html>
- 원천: <https://cherrie-labs.github.io/cherrie-ui/dist/components.json>, <https://github.com/cherrie-labs/cherrie-ui/tree/main/components>
- 짝 문서 전체 목록: <https://cherrie-labs.github.io/cherrie-ui/llms.txt>

## 기본 요소

| 컴포넌트 | 무엇 |
| --- | --- |
| [Icon](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Icon.md) | Phosphor 아이콘 한 벌. 이름으로 고르고, 글자색을 따라 칠해지며, 세 굵기와 세 크기가 있다. |
| [Typography](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Typography.md) | 글자 스타일 전부를 한글·라틴·숫자로 함께 보는 견본이다. 한글과 라틴·숫자가 어울리는지는 이 카드로 확인한다. |

## 배치

| 컴포넌트 | 무엇 |
| --- | --- |
| [Accordion](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Accordion.md) | 머리 단추를 눌러 내용을 접고 펴는 절이다. |
| [AppShell](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AppShell.md) | 사이드바·상단 막대·본문·오른쪽 상세 패널로 이루어진 앱 바깥 틀이다. 스크롤은 본문만 한다(`--window`는 창이 스크롤한다). |
| [AspectRatio](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/AspectRatio.md) | 이미지나 동영상이 들어갈 자리를 일정한 비율로 유지하는 상자다. 정사각·4:3·16:9·21:9 비율과 비어 있는 자리 표시를 제공한다. |
| [Card](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Card.md) | 내용을 묶는 면. 기본 카드, 눌리는 카드, 움푹한 카드가 있다. |
| [Cluster](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Cluster.md) | 자식을 가로로 놓다가 폭이 모자라면 다음 줄로 내리는 배치 틀이다. |
| [Container](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Container.md) | 본문 폭을 제한하고 가운데에 놓는 상자다. 좌우 여백은 「쪽 여백(`--cherrie-page-gutter`)」과 「본문 최대 폭(`content-max`, 1200px)을 넘는 만큼의 절반」 중 큰 값이다. 그래서 안쪽 폭은 넓은 화면에서 1200px이고, 좁은 화면에서는 쪽 여백만 남는다. |
| [Divider](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Divider.md) | 영역과 항목을 가르는 선이다. 가로, 세로, 글자가 든 선이 있다. |
| [FormLayout](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FormLayout.md) | 폼 칸을 쌓고 묶고 나란히 놓고, 아래 제출 줄과 오류 요약까지 한 틀로 다루는 배치 틀이다. |
| [Frame](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Frame.md) | 화면을 머리·탐색·목록·본문·옆 칸·아래 줄 여섯 영역으로 나누는 영역 틀이다. 영역을 격자 하나에 놓고 접기·스크롤·붙기·겹침 순서를 틀이 한 번만 계산한다. 배치마다 다른 것은 「영역이 어느 칸에 걸치나」 한 값뿐이다. |
| [Grid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Grid.md) | 열 격자다. 고정 열, 자동 열, 칸 걸치기를 갖고 768px 미만에서는 한 열이 된다. |
| [Lines](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Lines.md) | 쪽 여백과 본문 최대 폭을 세 줄 이름(끝에서 끝 `bleed`, 본문 폭 `content`, 글 폭 `text`)으로 주는 폭 선이다. 좌우 여백 식 「쪽 여백과 (폭 − 최대 폭) ÷ 2 중 큰 값」이 이 한 곳에만 있다. |
| [Link](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Link.md) | 글 안에서 다른 곳으로 이어 주는 링크. 색은 `accent-text`이고 밑줄은 늘 긋는다. 평소 밑줄은 옅은 `border-hover`이고, 올리면 글자색으로 진해진다. |
| [Page](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Page.md) | 쪽의 위·아래·좌우 여백과 큰 덩어리 사이 간격을 주는 쪽 틀(`cherrie-page`)이다. 같은 폴더에 쪽 머리(`cherrie-page-header`)·띠(`cherrie-band`)·왼쪽 탐색 틀(`cherrie-page-shell`)이 있다. |
| [ScrollArea](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ScrollArea.md) | 제한된 높이나 너비 안에서 내용을 스크롤하는 영역이다. 얇은 스크롤바와 가장자리 선으로 아직 남은 내용이 있는지 표시한다. |
| [Section](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Section.md) | 화면 안의 절 머리. 제목과 건수, 보조 문장, 오른쪽 동작 단추를 한 줄에 묶는다. |
| [Stack](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stack.md) | 자식을 세로로 쌓고 간격을 부모의 `gap`으로 주는 배치 틀이다. |
| [Table](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Table.md) | 행과 열로 읽는 데이터 표의 마크업 층. 행 높이, 고정 열, 선택·동작·펼침 열, 정렬 머리, 불러오는 중과 빈 상태까지 클래스로 입힌다. 표는 읽기용이다 — 찾기·고르기·쪽 나눔이 필요하면 `DataTable`을 쓴다. |
| [Tabs](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tabs.md) | 같은 자리의 내용을 바꾸는 탭. 밑줄 탭과 분할 단추 두 모양이 있다. |

## 탐색

| 컴포넌트 | 무엇 |
| --- | --- |
| [Breadcrumb](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Breadcrumb.md) | 현재 위치까지의 경로를 앞에서부터 보여 주고, 앞 항목으로 돌아가는 링크가 된다. |
| [MobileNav](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/MobileNav.md) | 휴대폰 아래 탭 막대와, 위쪽 막대의 메뉴 단추로 여는 전체 화면 메뉴다. |
| [Pagination](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Pagination.md) | 긴 목록을 쪽으로 나눠 넘기는 단추 묶음. 쪽 번호형과, 건수 글자와 이전·다음만 두는 작은 형이 있다. |
| [SectionSummary](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/SectionSummary.md) | 이 화면의 절마다 몇 건이 있는지 보이고, 누르면 그 절로 가는 목차 타일 줄이다. |
| [SidebarNav](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/SidebarNav.md) | 앱 왼쪽에 고정되는 내비게이션. 서비스 이름, 묶음 머리, 항목, 접히는 하위 목록으로 이루어진다. |
| [Stepper](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stepper.md) | 여러 단계로 된 흐름(가입·결제)에서 지금 어디인지 보여 주는 진행 표시. |
| [TableOfContents](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/TableOfContents.md) | 쪽 안의 절로 건너가는 목차다. 넓은 폭에서는 본문 옆에 붙어 따라오며 지금 읽는 절을 표시하고, 좁은 폭에서는 본문 위의 접힌 단추 한 줄이 된다. |
| [TopNav](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/TopNav.md) | 서비스 이름·주요 링크·동작을 가로로 놓은 위쪽 내비게이션 막대다. 스크롤하면 그림자가 생긴다. |

## 동작

| 컴포넌트 | 무엇 |
| --- | --- |
| [ActionBar](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ActionBar.md) | 화면의 주 동작 단추 1~2개를 담는 줄이다. 768px 이상에서는 오른쪽 정렬한 단추 줄이고, 768px 미만에서는 화면 바닥에 붙는다. |
| [Button](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Button.md) | 동작을 일으키는 단추. 주·키·보조·글자·아이콘 도구·위험 여섯 변형과 세 크기, 아이콘 단추, 불러오는 중 상태가 있다. |
| [ButtonGroup](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ButtonGroup.md) | 이음매를 붙인 단추 묶음. 같은 종류의 동작 둘셋이나 분할 단추(주 동작 + 갈매기 Menu)에 쓴다. |
| [CopyButton](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/CopyButton.md) | 이름·값 옆에 붙는 작은 복사 단추다. 누르면 글자를 클립보드에 넣고, 아이콘이 체크로 바뀌며 단추 위에 「복사했습니다」가 잠깐 뜬다. |
| [SegmentedControl](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/SegmentedControl.md) | 값 하나를 고르는 알약 선택 칸. 고른 칸으로 흰 알약이 미끄러진다. |
| [ToggleButton](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ToggleButton.md) | 켜고 끄는 단추. 굵게·즐겨찾기처럼 눌러 두면 그 상태가 남는 동작에 쓴다. |
| [ToggleGroup](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ToggleGroup.md) | 토글 단추를 묶어 여러 개를 켜거나 하나만 켜게 하는 묶음. 체크 성격과 라디오 성격 두 모드가 있다. |
| [Toolbar](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Toolbar.md) | 편집기 같은 화면의 도구 막대. 화살표 키로 옮기고, 넘치면 뒤쪽 묶음이 「더보기」 메뉴로 접힌다. |

## 입력

| 컴포넌트 | 무엇 |
| --- | --- |
| [Calendar](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Calendar.md) | 달 단위로 날짜를 보여 주고 하나 또는 기간을 고르게 하는 달력이다. |
| [Checkbox](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Checkbox.md) | 여럿을 켜고 끄는 상자. 켜짐·꺼짐·일부 선택이 있고 묶음(`fieldset`)으로도 쓴다. |
| [Combobox](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Combobox.md) | 검색되는 선택 상자. 입력 칸에 글자를 치면 목록이 걸러지고, 하나를 골라 폼 값으로 담는다. |
| [Composer](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Composer.md) | 메시지를 쓰고 보내는 칸이다. 글이 길어지면 여덟 줄까지 늘어나고, Enter로 보내고 Shift+Enter로 줄을 바꾼다. |
| [DateInput](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/DateInput.md) | 날짜를 직접 쓰거나 달력에서 고르는 한 칸짜리 입력이다. |
| [DateRangeInput](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/DateRangeInput.md) | 시작일과 종료일을 한 칸에서 받는 기간 입력이다. |
| [DateTimeInput](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/DateTimeInput.md) | 날짜 칸과 시각 칸을 한 줄로 묶고, 어느 시간대인지 아래에 보이는 입력이다. |
| [FileUpload](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FileUpload.md) | 파일 올리기 칸. 끌어다 놓거나 골라 올릴 파일을 받고, 올린 파일의 목록·진행·오류를 행으로 보인다. |
| [MultiSelect](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/MultiSelect.md) | 여러 개를 골라 칸 안 태그로 보이는 선택 상자. `Combobox`와 같은 목록 상자를 쓴다. |
| [NumberInput](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/NumberInput.md) | 숫자 입력 칸과 빼기·더하기 단추. 범위·간격·단위를 갖고 천 단위 쉼표로 보인다. |
| [OtpInput](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/OtpInput.md) | 인증번호 칸. 4·6자리를 한 칸씩 받고, 다 채우면 알린다. |
| [Radio](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Radio.md) | 여럿 중 하나를 고르는 동그라미 묶음. 같은 `name`으로 묶인 것 중 하나만 켜진다. |
| [Select](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Select.md) | 정해진 목록에서 하나를 고르는 칸. 기본 `select`를 쓰고, 스크립트가 그 위에 Cherrie 목록 팝업(Menu와 같은 면)을 얹는다. 휴대폰에서는 같은 목록을 바닥 시트로 연다. |
| [SelectableCard](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/SelectableCard.md) | 카드 전체를 눌러 고르는 선택지. 요금제·배송 방법처럼 설명이 붙는 선택에 쓴다. |
| [Slider](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Slider.md) | 범위 입력. 네이티브 `input type="range"`를 꾸민 것으로, 끌어서 숫자 값을 고른다. |
| [Switch](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Switch.md) | 바로 적용되는 켜기·끄기. 누르는 즉시 결과가 반영되는 설정에 쓴다. |
| [TagInput](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/TagInput.md) | 자유 입력 태그(Tokenizer). Enter·쉼표로 태그를 만들고, 형식이 틀린 태그는 붉게 표시한다. |
| [TextField](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/TextField.md) | 한 줄·여러 줄 글자 입력 칸. 이름(label)·도움말·오류·글자 수가 한 틀(`cherrie-field`)로 묶인다. |
| [TimeInput](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/TimeInput.md) | 시각을 직접 쓰거나 간격 목록에서 고르는 입력이다. |

## 상태

| 컴포넌트 | 무엇 |
| --- | --- |
| [Alert](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Alert.md) | 화면 안에 계속 남아 상태를 알리는 알림 상자다. |
| [Badge](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Badge.md) | 상태를 색·점·낱말로 보이는 작은 칩과, 읽지 않은 개수를 보이는 개수 배지다. |
| [Banner](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Banner.md) | 페이지 맨 위에 붙는 띠. 점검 안내, 체험판 남은 기간, 오프라인 같은 화면 전체에 걸린 소식을 알린다. |
| [EmptyState](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/EmptyState.md) | 내용이 비었거나 불러오지 못했을 때 이유와 첫 동작을 보이는 상자다. |
| [InlineConfirm](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/InlineConfirm.md) | 되돌릴 수 없지만 가벼운 동작을 그 자리에서 한 번 더 묻는 확인이다. 단추가 있던 자리가 결과를 말하는 상자로 바뀌고, 모달을 띄우지 않는다. |
| [Progress](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Progress.md) | 진행 막대. 올리기·처리처럼 끝이 있는 일이 얼마나 왔는지 보이고, 값을 모르면 흐르는 띠로 바뀐다. |
| [Skeleton](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Skeleton.md) | 불러오는 동안 자리 모양을 보이는 회색 틀이다. |
| [Spinner](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Spinner.md) | 독립 스피너. 단추 밖에서 불러오는 중임을 알리며, 크기 넷과 강조색이 있다. |
| [StatusDot](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/StatusDot.md) | 독립된 상태 점. 상태 색 다섯 가지와 브랜드 점 하나, 크기 셋, 진행 중을 알리는 맥박 변형이 있다. |
| [Tag](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tag.md) | 상태가 아닌 분류를 보이는 태그와, 목록을 거르는 필터 칩이다. |
| [Toast](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Toast.md) | 방금 한 동작의 결과를 잠깐 알리고 사라지는 쪽지다. |

## 겹침

| 컴포넌트 | 무엇 |
| --- | --- |
| [BottomSheet](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/BottomSheet.md) | 휴대폰 아래에서 올라오는 시트이며, 손잡이로 높이 단계를 바꾸고 끌어 내려 닫는다. |
| [ChatPanel](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ChatPanel.md) | 화면 오른쪽 아래에 떠 있는 대화창과 여는 단추다. 어느 화면에서든 같은 자리에서 열고, 열려 있어도 화면은 그대로 쓸 수 있다. |
| [CommandPalette](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/CommandPalette.md) | ⌘K(Ctrl+K)로 여는 검색 대화상자이며, 페이지 이동과 동작 실행을 키보드만으로 끝내게 한다. |
| [ContextMenu](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/ContextMenu.md) | 우클릭·메뉴 키·길게 누르기로 포인터 자리에 여는 메뉴이며, 모양과 항목은 `Menu`를 그대로 쓴다. |
| [Dialog](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Dialog.md) | 화면을 막고 그 위에 뜨는 대화상자이며, 휴대폰에서는 아래에서 올라오는 시트가 된다. |
| [Drawer](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Drawer.md) | 화면 오른쪽(기본)·왼쪽·아래에서 들어오는 패널이며, 아래 변형은 휴대폰 시트가 된다. |
| [HoverCard](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/HoverCard.md) | 링크나 아바타에 포인터를 올리면 뜨는 미리보기 카드이며, 안에 링크와 단추를 둘 수 있다. |
| [Menu](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Menu.md) | 단추를 누르면 그 아래에 열리는 동작 목록이다(드롭다운 메뉴). |
| [Popover](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Popover.md) | 단추 옆에 뜨는 작은 상자이며, 필터 설정이나 짧은 설명을 담는다. |
| [Tooltip](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Tooltip.md) | 아이콘이나 줄인 글자의 이름을 알려 주는 말풍선이다. |

## 데이터

| 컴포넌트 | 무엇 |
| --- | --- |
| [Chart](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Chart.md) | 막대·선·스파크라인 차트. 라이브러리 없이 인라인 SVG로 그리고, 색은 `data-1`~`data-8` 토큰이라 테마가 바뀌어도 다시 그리지 않는다. |
| [DataTable](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/DataTable.md) | `Table`에 정렬·검색·선택·쪽 나눔·열 보이기를 얹은 데이터 표. `data-cherrie="datatable"` 하나로 도구 막대, 일괄 동작 막대, 표, 발이 함께 움직인다. |
| [FilterBar](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/FilterBar.md) | 목록·표 위의 도구 한 줄이다. 찾기·거르기·정렬과 동작을 성격별로 묶고, 묶음 사이를 간격으로 갈라 「무엇을 보고 있나」와 「무엇을 할 수 있나」가 섞이지 않게 한다. |
| [List](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/List.md) | 제목·설명·앞 표시·뒤 동작을 한 행으로 묶는 목록이다. 알림이나 검색 결과처럼 같은 형태의 항목을 훑을 때 쓴다. |
| [MetadataList](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/MetadataList.md) | 주문 상세처럼 이름과 값을 짝지어 읽는 목록이다. 세로·가로·두 열 배치를 지원하고 복사 단추의 성공 상태를 표시한다. |
| [OverflowList](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/OverflowList.md) | 한 줄에 들어가는 항목만 표시하고 나머지를 +N 단추로 펼치는 목록이다. 가용 너비와 항목의 실제 폭을 재서 표시 개수를 결정한다. |
| [RowList](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/RowList.md) | 표처럼 열이 맞는 목록이다. 행마다 앞 표식·제목·분류·끝 칸이 같은 열 폭을 나눠 써서, 제목이 두 줄이 돼도 옆 칸이 위아래로 맞는다. |
| [Stat](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Stat.md) | 요약 타일. 대시보드의 큰 숫자 하나와 라벨·단위·변화량·작은 추이선을 한 칸에 묶는다. |
| [StatusBar](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/StatusBar.md) | 상태별 건수를 한 줄 막대로 잇는 누적 막대다. 칸 너비가 건수에 비례해, 전체 중 얼마가 끝났고 얼마가 막혔는지를 한눈에 보인다. |
| [Timeline](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Timeline.md) | 시간순 기록. 왼쪽 세로 선 위에 상태 점·시각·제목·보조 문장·사람을 늘어놓는다. |
| [Timer](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Timer.md) | 카운트다운과 스톱워치. 시작·멈춤·재설정, 끝났다는 이벤트, 「N초 뒤 다시」 작은 변형이 있다. |
| [Timestamp](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Timestamp.md) | 시각을 「3분 전」「12월 3일」처럼 읽기 쉬운 글자로 보이고 알아서 새로 고치는 `time` 요소. |
| [TreeList](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/TreeList.md) | 프로젝트 폴더처럼 부모와 자식이 있는 자료를 탐색하는 트리다. 단일 선택과 부모의 일부 선택 상태를 표시하는 체크 트리를 제공한다. |

## 내용

| 컴포넌트 | 무엇 |
| --- | --- |
| [Blockquote](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Blockquote.md) | 다른 사람의 말을 따옴표 기호와 출처 줄로 보이는 인용. 옆줄 강조 대신 큰 따옴표 기호로 인용임을 알린다. |
| [Chat](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Chat.md) | 대화 목록이다. 내 말은 오른쪽 말풍선, 상대·AI의 말은 왼쪽에 말풍선 없이 글로 두고, 보내는 중·실패·입력 중·근거를 같은 틀로 보인다. |
| [CodeBlock](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/CodeBlock.md) | 머리줄(파일 이름·언어·복사)이 달린 코드 상자와, 글 속에 끼우는 인라인 코드다. 줄 번호·줄 강조·diff·긴 줄 처리·펼치기를 갖춘다. |
| [Diagram](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Diagram.md) | 손으로 자리를 잡아 그리는 편집용 다이어그램이다. 설명하는 글, 발표, 문서의 대표 그림에 쓴다. 인라인 SVG 위에 `cherrie-diagram__*` 클래스로 색과 글꼴을 입히고, 값은 전부 토큰에서 온다. 밝은 테마와 어두운 테마를 같은 마크업으로 따라간다. |
| [DoDont](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/DoDont.md) | 해야 할 것과 하지 말 것을 나란히 놓는 두 칸이다. 칸은 예시 그림과 그 아래 캡션이고, 캡션 첫 줄의 판정(아이콘 + 「해야 할 것」·「하지 말 것」)이 어느 쪽인지 알린다. 칸에는 면·테두리·색 띠가 없다. |
| [Example](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Example.md) | 부품 예시를 보이는 틀이다. 위 막대에서 테마(밝음·어두움)와 폭(기본·넓게·390)을 바꾸고, 예시의 코드를 펼치거나 복사한다. |
| [Heading](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Heading.md) | 화면과 절의 제목. 모양 단계(`display`·1·2·3)와 제목 옆 배지·동작 줄, 위 설명(eyebrow)이 있다. |
| [Kbd](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Kbd.md) | 키보드 키를 글자로 보이는 작은 자판 모양 표시. 기본 `cherrie-kbd`는 툴팁 CSS에 있고, 이 컴포넌트가 크기와 키 조합을 더한다. |
| [Markdown](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Markdown.md) | 마크다운이 바뀐 HTML 을 시스템 글꼴과 간격으로 읽게 하는 글 스타일 `cherrie-prose` 와, 변환·정화·렌더를 한 번에 하는 `Cherrie.markdown.render` 다. |
| [Mermaid](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Mermaid.md) | Mermaid 문법으로 쓴 흐름도·시퀀스·상태도를 그리는 틀이다. 머리줄(제목·「다이어그램/원문」 탭·확대·축소·맞추기·원문 복사)과 그림 밑 설명(figcaption), 그리는 중·문법 오류 상태를 갖는다. |
| [Text](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Text.md) | 본문 글자의 크기·색·굵기와 줄 자르기, 형광 강조. 날짜·숫자를 같은 꼴로 만드는 `Cherrie.format`도 이 폴더의 규칙이다. |

## 사람

| 컴포넌트 | 무엇 |
| --- | --- |
| [Avatar](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/components/Avatar.md) | 사람이나 팀의 얼굴 사진 또는 머리글자를 동그랗게 보이는 표시이며, 겹친 묶음도 있다. |

화면 하나를 통째로 시작하려면 템플릿 목록 [템플릿](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/templates.md)에서 고른다.
