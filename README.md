# Armatura

![반은 철사 뼈대, 반은 체리색으로 칠해진 동그란 친구가 붓을 들고 웃는다](docs/armatura-hero.svg)

**뼈대는 그대로, 살은 마음대로.** 어떤 제품 디자인 시스템이든 세울 수 있는 철사 뼈대에, 바로 쓸 수 있는 첫 점토 한 벌을 붙여 두었다.

이름은 라틴어 armatura(아르마투라)다. 원뜻은 「무장·장비」이고, 이탈리아어에서는 콘크리트 속 철근 뼈대, 영어 armature에서는 조각가가 점토를 붙이기 전에 세우는 철사 뼈대를 뜻한다. 그 뼈대처럼, Armatura 자체는 모양을 고집하지 않는다. 고정된 것은 구조, 곧 토큰 이름과 클래스 규약과 상태의 뜻뿐이다. 그 위에 기본 스타일(Base) 한 벌을 첫 점토로 붙여 두었고, 제품은 이것을 그대로 쓰거나, 값을 바꾸거나, 새 테마·변형·컴포넌트를 덧붙여 어떤 형태로든 뻗어 나간다.

> **원본은 저장소다.** 이 문서와 디자인 시스템 페이지는 https://github.com/yjun1806/armatura (비공개, 로컬 `~/Documents/projects/armatura`)의 사본이다. 이 시스템으로 화면을 만들라는 요청을 받으면 저장소의 `USING.md`를 먼저 읽고, 복사할 파일(`dist/`, `scripts/build_dist.py --pick`)과 최신 컴포넌트는 저장소에서 가져온다. 저장소에 닿을 수 없으면 이 페이지의 `components/bundle.css`·`bundle.js`·`tokens.json`을 쓰되 그 사실을 사용자에게 알린다.

컴포넌트는 프레임워크에 묶이지 않은 HTML 마크업과 `components/bundle.css`의 `ui-` 클래스다. 값은 전부 `tokens.json`의 CSS 변수(`var(--surface)` 같은 것)에서 온다.

## 한눈에

| | |
| --- | --- |
| 컴포넌트 | <!-- count:components -->101<!-- /count -->개. 기초·배치·탐색·동작·입력·상태·겹침·데이터·내용·사람, 그리고 화면 견본 7종 |
| 토큰 | 색·글자·간격·모서리·그림자·움직임을 `tokens.json` 하나에서 CSS 변수로 |
| 테마 | 라이트·다크. 글자와 바탕의 대비는 `check_contrast.py`가 모든 쌍을 검사한다 |
| 의존 | 없다. HTML 마크업 + `ui-` 클래스 + 프레임워크 없는 스크립트 하나 |
| 쓰는 법 | 설치하지 않고 **복사해 가서 내 것으로 만든다**(shadcn 방식) |
| 브라우저 | 최신 Chrome·Edge·Safari·Firefox(데스크톱·모바일). 오래된 브라우저는 지원하지 않고 폴리필도 두지 않는다 |

## 빨리 시작하기

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">

<body class="ui-root">
  <button class="ui-btn ui-btn--primary">저장</button>
  <span class="ui-badge ui-badge--success">완료</span>
  <script src="components/bundle.js"></script>
</body>
```

- 한 파일로 가져가려면 `dist/armatura.css`(토큰 포함)·`dist/armatura.js`를 쓴다. 필요한 컴포넌트만 고르려면 `python3 scripts/build_dist.py --pick Button,Badge,Table -o <폴더>`다(의존까지 함께 담는다).
- 컴포넌트마다 `components/<이름>/README.md`(언제 쓰나·마크업·하지 말 것)와 `preview.html`(그대로 옮겨 쓰는 예시)이 있다.
- 새 화면은 가장 가까운 견본 `components/Template*/`에서 시작한다. 다른 프로젝트에 붙이는 절차는 [`USING.md`](USING.md)다.

## 브라우저와 플랫폼 기능

웹(데스크톱·모바일 브라우저)만을 위한 시스템이다. 대상은 각 브라우저의 최신 판이고, 기준선은 **Safari 26**이다. **HTML·CSS가 할 수 있는 일은 스크립트로 하지 않는다.** 스크립트는 HTML·CSS에 없는 행동(키보드 이동, 검색·필터, 끌기, 표·차트·달력 그리기, 한국어 오류 문장)만 맡는다.

| 하는 일 | 쓰는 기능 | 컴포넌트 |
| --- | --- | --- |
| 화면을 막는 층, 뒤 문서 비활성, 포커스 가두기·복귀, Esc | `<dialog>` + `showModal()`, `::backdrop`, `html:has(dialog:modal)` 스크롤 잠금 | Dialog, Drawer, BottomSheet, CommandPalette, MobileNav 메뉴 |
| 떠 있는 상자, 바깥 누르기·Esc로 닫기 | `popover` 속성(`popovertarget`, `auto`·`manual`) | Popover, Menu, ContextMenu, HoverCard, OverflowList, 목록 상자, 날짜·시각 상자 |
| 기준 요소에 붙이기, 자리가 없으면 뒤집기 | CSS anchor positioning(`anchor-name`, `position-anchor`, `position-area`, `position-try-fallbacks`, `anchor-size()`) | 위와 같음 |
| 열림·닫힘 움직임 | `@starting-style`, `transition-behavior: allow-discrete`(`display`·`overlay`) | 떠 있는 층 전부 |
| 접고 펴기, 하나만 열기 | `<details name>`, `::details-content` | Accordion |
| 스크롤 가장자리 표시 | scroll-driven animation(`animation-timeline: scroll()`) | ScrollArea |
| 부모 상태에 따른 모양, 폭에 따른 배치 | `:has()`, 컨테이너 쿼리(`@container`) | 곳곳 |

- 최상위 층(top layer)에 뜨는 상자는 부모의 `overflow`·`z-index`에 잘리거나 가려지지 않는다. z-index 싸움을 하지 않는다.
- 모달이 열린 동안 바깥은 브라우저가 비활성으로 만든다. 그 위에 떠야 하는 토스트는 맨 위 모달 안으로 옮겨 단다(`Armatura.modal.top()`).
- 한 브라우저만 아직 모르는 기능은 폴리필 대신 작게 물러선다. CSS anchor positioning을 모르면 열 때 한 번 좌표로 두고, `animation-timeline`을 모르면 ScrollArea가 스크롤을 지켜 속성을 단다.

## 저장소 지도

| 자리 | 무엇 |
| --- | --- |
| `tokens.json` → `tokens.css` | 토큰 원본과 만들어진 CSS 변수 |
| `src/css`·`src/js` | 컴포넌트 원본 |
| `components/` | 컴포넌트별 문서·미리보기와 합본 `bundle.css`·`bundle.js` |
| `dist/` | 한 파일 합본과 컴포넌트 목록 `components.json` |
| `patterns.md`·`copy.md` | 반복 문제의 해법, 표준 문구 |
| `scripts/` | 만들기와 검사(아래) |
| `ROADMAP.md`·`SYNC.md` | 앞으로 할 일, 디자인 시스템 페이지와 맞추는 법 |

```bash
python3 scripts/build_tokens.py     # tokens.json → tokens.css
python3 scripts/build_bundle.py     # src → components/bundle.*, 전체 목록
python3 scripts/build_dist.py       # dist/ 합본
python3 scripts/check_contrast.py   # 글자·바탕 대비 검사
python3 scripts/brand.py "#E64885"  # 대표색 하나로 brand 열 단계 만들기
```

## 뼈대와 살

| 층 | 무엇 | 제품이 바꾸나 |
| --- | --- | --- |
| 뼈대 | 의미 토큰의 **이름**(`bg`·`surface`·`text`·`accent`·`success-text` …), 클래스 규약(`ui-<이름>`, `--<변형>`, `__<부분>`), 상태를 거는 속성(`aria-*`·`data-*`), 상태 색의 뜻, 접근성 규칙 | 바꾸지 않는다. 이것이 같아야 컴포넌트가 어느 제품에서나 그대로 맞는다 |
| 살 | 토큰의 **값**(원시 팔레트·글꼴·모서리·그림자·움직임), 컴포넌트의 생김새 | 마음대로 바꾼다 |
| 기본 스타일(Base) | 살의 첫 벌. 흰 바탕·회색 화면·검정 주 단추·체리 캔디 키 컬러·Pretendard 글꼴·옅은 선으로 가르는 업무용 화면 | 그대로 써도 되고 통째로 갈아도 된다 |

- 스타일시트는 전부 `@layer armatura` 안에 있다. 제품 CSS를 이 층 밖에 쓰면 선택자 세기와 상관없이 제품 쪽이 이긴다. `!important`나 선택자 겹치기로 싸우지 않는다.
- shadcn처럼 **가져가서 내 것으로 만든다.** `bundle.css`와 컴포넌트 마크업을 제품 저장소에 복사해 직접 고치는 것이 정상적인 사용법이다. 고칠 때도 뼈대 층의 이름은 지킨다.

## 제품에 붙이는 법

1. `tokens.css`와 `components/bundle.css`를 차례로 불러오고, 앱 바깥 요소(대개 `body`)에 `class="ui-root"`를 단다. 움직임 줄이기와 한글 줄바꿈 규칙이 이 클래스 아래에서 돈다.
2. 제품 CSS의 맨 앞에서 층 순서를 선언한다: `@layer armatura, product;` 이후 제품 스타일은 `@layer product { … }` 안이나 층 밖에 쓴다.
3. 테마는 루트 요소의 `data-theme`으로 고른다(`light`·`dark`). 속성이 없으면 시스템 설정(`prefers-color-scheme`)을 따른다. 한 테마로 고정하려면 속성을 단다.

## 변형하고 확장하는 법

- **브랜드 색 바꾸기:** `brand-50`~`brand-900` 열 단계만 갈아 끼운다(`python3 scripts/brand.py "#대표색"`). `key`·`key-solid`·`key-text` 같은 의미 토큰은 이 단계를 가리키는 별칭이라 그대로 따라온다. 대표색이 `brand-400`이 되고, 세 조건을 지킨다: `brand-400`이 `neutral-950` 위 4.5:1 이상, `brand-500`이 흰 글자와 4.5:1 이상, `brand-600`이 흰 바탕 위 4.5:1 이상. 대표색의 색상각은 `danger`와 30도 이상 떨어져야 한다. 더 가까우면 `brand.py`가 값을 쓰지 않고 종료 코드 1로 멈춘다(「색 — 두 층」). 주 단추를 브랜드 색으로 칠하려면 `accent` 묶음을 `brand-*`로 다시 가리킨다.
- **글꼴 바꾸기:** `type.families`의 `sans`(본문·표지)·`display`(제목·큰 숫자)·`mono`(코드) 세 줄만 바꾼다. 스타일 이름(`heading-1`, `body` …)은 그대로 둔다. 화면에서 쓰는 클래스는 `ui-type-heading-1`, `ui-type-body`처럼 `ui-type-` 접두가 붙는다.
- **모양 바꾸기:** 모서리를 더 둥글게, 그림자를 더 깊게 하려면 `radius-*`·`shadow-*` 값을 바꾼다. 컴포넌트 CSS는 손대지 않아도 따라온다.
- **테마 더하기:** 새 테마는 의미 토큰만 다시 정의하는 블록 하나다. 원시 팔레트는 건드리지 않는다.

  ```css
  [data-theme="ocean"] {
    --bg: var(--neutral-50);
    --accent: oklch(55% 0.13 200);
    --accent-text: oklch(48% 0.12 200);
    --focus-ring: oklch(60% 0.13 200);
  }
  ```
- **변형 더하기:** 기존 컴포넌트에 `ui-<이름>--<새 변형>` 클래스를 제품 층에 더한다. 컴포넌트가 내부 변수(`--_h`, `--_soft`, `--_ink` 같은 `--_` 접두)로 짜인 곳은 그 변수만 바꾸면 된다.

  ```css
  @layer product {
    .ui-btn--brand-outline { background: transparent; color: var(--accent-text); border-color: var(--accent); }
    .ui-badge--neutral-strong { --_soft: var(--text); --_ink: var(--bg); --_dot: var(--bg); }
  }
  ```
- **새 컴포넌트 만들기:** 이름은 `ui-<이름>`, 부분은 `__<부분>`, 변형은 `--<변형>`이다. 값은 의미 토큰에서만 가져오고, 상태는 클래스가 아니라 `aria-*`·`data-*`·`:disabled`로 건다. 포커스는 아래 「상태 표시」의 링을 그대로 쓴다.
- **토큰 더하기:** 새 의미 토큰이 필요하면 쓰임 이름으로 짓고(`sidebar-bg`, `chart-grid`), 값은 원시 팔레트의 별칭으로 둔다. 화면 코드가 원시 팔레트(`neutral-*`, `brand-*`)를 직접 쓰게 하지 않는다.

## 내용 원칙

- 화면 문구는 한 제품 안에서 한 말투로 통일한다. 고객이 보는 화면은 합니다체(「저장했습니다」), 내부 도구는 한다체(「막힌 항목이 없다」)가 기본값이다. 한 화면에 둘을 섞지 않는다.
- 단추 글자는 무슨 일이 일어나는지 동사로 쓴다: 「저장」「초대 보내기」. 「확인」「예」처럼 무엇을 하는지 알 수 없는 말은 피한다. 위험한 동작의 확인 단추는 동작 이름을 그대로 반복한다(「계정 삭제」).
- 오류 문구는 무엇이 잘못됐고 어떻게 고치는지를 한 문장씩 쓴다: 「비밀번호가 맞지 않습니다. 대소문자를 확인해 주세요.」 사과나 「알 수 없는 오류」로 끝내지 않는다.
- 사람이 아는 이름으로 부른다. 「웹훅 설정」 대신 「알림 받을 곳」. 화면에 내부 동작(「캐시를 갱신하는 중」)을 설명하지 않는다.
- 빈 상태는 무엇이 비었는지와 첫 동작을 쓴다: 「아직 프로젝트가 없습니다」 + 「새 프로젝트」 단추.
- 숫자는 손으로 적지 않고 화면 코드가 데이터에서 센다. 천 단위 쉼표(`1,284`), 단위는 붙여 쓴다(`10MB`, `3분 전`). 자리가 좁은 큰 수는 `Armatura.format.compact`로 줄인다 — 한국어 화면은 `1.2만`·`3.5억`, 영어 화면은 `1.2K`·`2.5M`. 표처럼 정확한 값을 견줘야 하는 자리에서는 줄이지 않는다.
- 날짜·시각은 한 제품 안에서 한 꼴로 통일하고, 한 함수에서 만든다. 기본 스타일의 꼴은 `10-15 16:46`(월-일 시:분), 연도가 필요한 기록에서만 `2026-10-15 16:46`이다.
- 제품 이름은 공식 표기 그대로 쓴다(GitHub, Slack). 이모지를 장식으로 쓰지 않는다.

## 조립 원칙

- **기본값만으로 맞는다.** 부품을 어디에 붙여도 덮어쓰기 없이 높이·간격·글자 위계가 맞아야 한다. 예를 들어 머리 막대는 앱 틀 상단, 위 내비게이션, 서랍 머리, 휴대폰 메뉴 머리, 사이드바 이름 줄이 모두 `bar`(56px) 하나를 쓴다. 그래서 나란히 놓여도 구분선이 한 줄로 이어진다. 제품에서 어긋나 보이면 제품 CSS로 덮지 않고 이 저장소를 고친다.
- **같은 역할은 같은 값이다.** 같은 관계의 요소 사이 간격은 같은 단계, 같은 역할의 글자는 같은 크기와 굵기다. 1~3px 어긋난 「거의 맞는」 정렬을 남기지 않는다.
- **어려운 내용에서 깨지지 않는다.** 긴 이름, 0건, 수천 건, 오류, 390px 폭, 어두운 테마에서도 잘리거나 넘치거나 겹치지 않아야 한다. `examples/sample-site/`의 사이트들이 이 상황을 일부러 담고 있다.

## 사람이 짠 화면처럼

모델이 만든 화면에 유독 자주 나오고 사람 디자이너의 작업에는 드문 습관들이 있다. 하나하나가 틀린 것은 아니지만, 여럿이 겹치면 화면이 기계로 찍어 낸 것처럼 읽힌다. 근거는 전문 디자이너가 사람과 AI의 결과물을 블라인드로 고른 평가(Contra Labs Frontier Design, 2026-11)다. 이 평가에서는 규칙 점수가 높아도 이런 습관이 많은 쪽이 졌다. Armatura의 부품은 이 습관을 기본값으로 갖지 않는다. 화면을 조립할 때도 아래를 지킨다.

**위계와 강조**

- 제목 하나로 말한다. 제목 위의 작은 라벨(`overline`)은 제목에 없는 정보(날짜, 분류)가 있을 때만 쓰고, 제목을 되풀이하지 않는다. 제목 아래 작은 라벨·태그를 세 층 이상 쌓지 않는다. 위계는 제목과 본문 두 단계로 끝낸다.
- 강조는 크기와 굵기의 위계로 한다. 제목 속 한 단어만 기울이거나 다른 색으로 칠하지 않는다.
- 글자 크기는 정해진 단계(`type`)에서 고른다. 제목이 본문의 네 배를 넘는 것은 첫 화면의 결과 숫자나 이름 하나뿐이다.
- 첫 화면에는 시선을 받을 것 하나(큰 숫자, 그림, 제목)에 힘을 준다. 모든 요소를 같은 무게로 늘어놓지 않는다.

**묶음과 배치**

- 모든 내용을 카드에 담지 않는다. 구역은 제목, 여백, 구분선으로 나눈다. `ui-card`는 눌리는 것이나 서로 바꿀 수 있는 항목(상품, 글, 요금제)에만 쓴다.
- 구역에 01·02·03 번호를 붙이지 않는다. 번호는 실제 순서가 있는 절차(`ui-stepper`, 설치 단계)에만 쓴다.
- 구역 제목은 왼쪽 정렬이 기본이다. 가운데 정렬은 첫 화면 한 구역이나 빈 상태처럼 홀로 선 블록에만 쓴다.
- 똑같은 크기의 카드 세 개를 가로로 나란히 두는 배치를 습관으로 쓰지 않는다. 항목 수와 무게가 다르면 배치도 달라야 한다.
- 장식으로 기울이지 않는다. 카드, 휴대폰 목업, 스티커를 비스듬히 놓는 것은 기울임에 뜻이 있을 때만 쓴다.

**장식과 기호**

- 단추와 링크 끝에 `→`·`↗`를 붙이지 않는다. 동사로 된 단추 글자로 충분하다. 바깥 사이트로 나가는 링크만 표시한다.
- 독자가 쓰지 않는 기술 수치(상태 표시, 버전 번호, 좌표)를 장식으로 붙이지 않는다.
- 곳곳에 작은 보조 문구를 달지 않는다. 보조 문구 없이 읽히게 본문을 고친다.
- 보라·파랑 그라데이션 배경, 네온 강조색, 카드 왼쪽의 색 막대, 아이콘 대신 쓴 이모지를 쓰지 않는다. 색은 「색 — 두 층」의 역할대로 쓰고, 강조색은 한 화면에 한두 곳이다.

**내용**

- 제목은 무엇을 주는지 한 문장으로 쓴다. 「빠르게. 쉽게. 함께.」처럼 짧은 구절을 늘어놓은 슬로건으로 쓰지 않는다. 구역 라벨은 구역의 이름을 그대로 쓴다.
- 혜택만 말하고 멈추지 않는다. 어떻게, 얼마나, 무엇으로 증명되는지까지 쓴다. 주장 하나에 근거 하나를 붙인다.
- 지어낸 후기, 실적 숫자, 인증, 고객 로고를 넣지 않는다. 보기용 예시 내용이면 그렇다고 한 번 밝힌다.

**취향**

- 주제에서 출발한다. 색, 사진, 글꼴 변형은 그 제품의 세계에서 가져온다. 주제에 고유한 모양이 없으면(업무, 돈, 데이터) 분명한 시각 규칙 하나를 정해 끝까지 지킨다.
- 대담함보다 마감이 먼저다. 눌림, 포커스, 꺼짐, 빈 상태, 오류, 바닥글까지 빈 데 없이 채운 화면이 반쯤 만든 대담한 화면을 이긴다.

## 시각 원칙(기본 스타일)

### 색 — 두 층

토큰은 두 층이다. 원시 팔레트(`neutral-*`, `brand-*`)는 값을 담고, 의미 토큰(`bg`, `surface`, `text`, `accent` …)은 쓰임을 담는다. **화면 코드는 의미 토큰만 쓴다.** 원시 팔레트를 직접 쓰면 테마를 바꿀 때 그 자리만 따라오지 않는다.

- 바탕은 흰색 한 장이 기본이다. 페이지 `bg`, 카드·표·입력 칸 `surface`, 대화상자·메뉴처럼 뜨는 것 `surface-raised`, 움푹한 자리(코드·읽기 전용 칸·스켈레톤) `surface-sunken`. 넓은 면에 색을 깔지 않는다.
- 앱 틀(`AppShell`)의 사이드 영역만 회색 `bg-side`다. 본문은 흰 `bg` 그대로이고, 두 영역 사이에 선을 긋지 않는다. 사이드에서 지금 있는 메뉴 항목은 흰 면(`surface`)에 `shadow-xs`와 1px `border` 고리를 둔다. 회색 사이드 위의 hover 바탕은 `bg-side-hover`다(`surface-hover`는 회색 위에서 거의 보이지 않는다). 사이드바를 앱 틀 밖에 따로 쓰거나 휴대폰 서랍 안에 둘 때는 지금 항목이 회색 `accent-soft` 바탕이다. 서랍 면이 흰 `surface-raised`라 흰 면 강조가 보이지 않기 때문이다.
- 글자는 세 단계다. 제목·본문 `text`, 보조 `text-2`, 메타·자리표시 `text-3`. 표 칸·목록 행처럼 읽어야 하는 값은 `text`이고, `text-2`는 설명 문장에만 쓴다. 옅은 글자가 많아지면 화면 전체가 흐려 보인다. 세 단계 모두 `bg`·`surface`·`surface-sunken` 위에서 4.5:1 이상이다. 꺼진 요소만 `text-disabled`를 쓴다.
- 화면의 대부분은 회색이다. 바탕·면·선·글자가 모두 `neutral-*`에서 오고, 색은 상태와 브랜드 표시에만 남긴다.
- `accent`(검정)는 주 동작 색이다. 주 단추·선택된 체크박스·켜진 스위치·탭 밑줄·진행 막대에 쓴다. 링크와 선택된 탭 글자는 `accent-text`(본문과 같은 잉크)이고, 글 안의 링크는 밑줄로 구분한다. 메뉴 항목·목록 행·사이드바·카드·타일처럼 덩어리째 눌리는 링크는 `<a>`여도 밑줄을 긋지 않는다. 생김새(바탕·테두리·올렸을 때 바뀜)가 이미 눌린다고 말하기 때문이다. 선택된 행·메뉴 항목의 바탕은 회색 `accent-soft`다.
- `key`(체리 캔디 #E64885, `oklch(64% 0.199 1)`)는 브랜드 키 컬러다. 면을 칠하지 않고, 회색 화면에서 **시선이 가야 할 강조 포인트**에만 켠다:
  - 진행 막대(`ui-progress`), 선택된 탭·상단 메뉴의 밑줄, 사이드바·하단 메뉴에서 지금 있는 곳의 아이콘
  - 개수 배지(`ui-badge--count`), 새 소식 점(`ui-status-dot--key`)
  - 차트 하나에 한 곳. 비교 계열이 함께 있을 때의 지금 계열(가계부의 이번 달 선, 비교 계열은 회색), 또는 막대 하나(오늘·선택된 막대, `Chart`의 `highlight`)다. 계열이 하나뿐인 막대·선 차트와 스파크라인은 `data-1`로 그린다. 막대 30개나 선 전체를 체리로 칠하면 화면이 진해진다
  - 할인율·혜택 숫자 같은 한두 글자 강조(`key-text`)
  - 상세 화면에 하나뿐인 결정적 동작의 키 단추(`ui-btn--key`) — 「결제하기」「가입하기」 정도. 목록·설정·폼의 주 단추는 검정이다.
- 체리를 넓은 면·제목·본문 글자·카드 바탕·주 단추·장식에 칠하지 않는다. 한 화면에서 키 컬러가 여러 곳에 보여도 하나하나는 작은 표시여야 한다.
- `key`와 `danger`는 색상각(oklch hue)이 30도 이상 떨어져야 한다. 더 가까우면 개수 배지·진행 막대 같은 키 컬러 표시가 오류로 읽힌다. `python3 scripts/brand.py`가 두 테마에서 이 간격을 재고, 30도 미만이면 `tokens.json`을 고치지 않고 종료 코드 1로 끝낸다(`--force`로만 넘긴다). `check_contrast.py`도 같은 간격을 잰다. 기본 스타일은 두 테마 모두 32도 떨어져 있다.
- **소비자 화면 프리셋.** 상점·가입처럼 손님이 보는 화면 묶음은 최상위 요소에 `data-preset="consumer"`를 달 수 있다. 그 안에서만 `accent`·`accent-hover`·`accent-pressed`가 `key-solid` 계열로, `text-on-accent`가 `text-on-key`로 바뀌어 주 단추가 체리 면이 된다. `accent-soft`·`accent-text`·`focus-ring`은 회색·잉크 그대로다. 기본값은 여전히 검정 주 단추이고, 프리셋은 고객 화면 묶음에만 건다. 업무 화면·설정·폼에 걸면 체리가 화면 곳곳의 주 단추를 칠해 위의 「작은 표시」 규칙이 깨진다. 샘플에서는 `examples/sample-site/store`만 이 프리셋을 쓴다.
- 묶는 선은 두 단계(`border-subtle`·`border`)이고, 누르거나 입력하는 요소의 테두리는 `control-border` 하나다.

  | 토큰 | 쓰는 곳 | 대비 |
  | --- | --- | --- |
  | `border-subtle` | 묶음 안의 선: 표 행 사이·목록 구분선·차트 격자선·요약 칸 사이. `bg-side`·`surface-raised` 위에서는 `border`를 쓴다 | 요구 없음. `border`와 값이 같으면 `check_contrast.py`가 실패한다 |
  | `border` | 묶음의 경계: 카드·표 바깥 틀·표 머리 아래 선 | 요구 없음 |
  | `border-strong` | `border`보다 진한 구분선 | 요구 없음(장식에 가까운 선) |
  | `control-border` | 누르거나 입력하는 모든 요소: 입력 칸·선택 상자·OTP·숫자 입력 칸·보조 단추·칩·토글·「+N」·분할 선택 틀, 꺼진 체크박스·라디오·스위치·슬라이더 손잡이 | `bg`·`bg-side`·`surface`·`surface-raised`·`surface-sunken` 위 3:1 이상(WCAG 1.4.11) |
  | `border-hover` | 포인터가 올라간 조작 요소 | `control-border`보다 한 단계 진하다 |

  조작 요소 테두리를 `border-strong`으로 칠하지 않는다. `check_contrast.py`는 `control-border`의 3:1을 검사하고, `border-strong`은 검사하지 않는다.
- 선택 표시(켜진 체크박스·라디오·스위치, 고른 선택 카드)는 `check-fill` 바탕에 `check-mark` 모양이다. 두 테마 모두 잉크(밝은 테마 검정, 어두운 테마 흰색)이고 프리셋이 바꾸지 않는다. 그래서 `consumer` 프리셋에서 주 단추가 체리가 되어도 선택 표시는 잉크로 남는다. `check_contrast.py`가 모든 테마·프리셋에서 `check-mark`/`check-fill`과 `check-fill`/`bg` 3:1을 재고, 프리셋이 이 둘을 바꾸면 실패한다.
- 차트 색은 하는 일로 고른다. 계열 구분은 `data-1`~`data-8`을 이 순서대로 고정해 쓰고(필터로 계열이 줄어도 남은 계열의 색은 바뀌지 않는다), 아홉째부터는 `data-other`(회색 「기타」)로 묶는다. 크기는 한 색상의 `data-seq-1`~`5`, 양·음은 `data-div-neg`·`data-div-mid`·`data-div-pos`. 상태 색(`success` 등)을 차트 계열로 쓰지 않는다. 이 팔레트는 dataviz 스킬의 검증된 기본값이며, 색만으로 계열을 구분하지 않도록 범례와 직접 라벨을 함께 둔다(자세히는 `Chart`).

### 상태 색 — 색 하나에 뜻 하나

| 상태 | 진한 색(아이콘·점·테두리) | 옅은 바탕 | 글자 | 뜻 |
| --- | --- | --- | --- | --- |
| success | `success` | `success-soft` | `success-text` | 끝났다·정상이다 |
| info | `info` | `info-soft` | `info-text` | 진행 중이다·알아 두면 좋다 |
| warning | `warning` | `warning-soft` | `warning-text` | 누군가의 답·확인을 기다린다·곧 문제가 된다 |
| danger | `danger` | `danger-soft` | `danger-text` | 막혔다·실패했다·되돌릴 수 없다 |
| 중립 | `text-3` | `surface-sunken` | `text-2` | 시작 전·꺼짐·판단할 수 없음 |

- 자리마다 낱말이 달라도(완료·반영됨·성공) 뜻이 같으면 같은 상태 색을 쓴다. 제품은 낱말을 상태에 놓는 대응표를 하나 갖는다.
- 상태 색은 브랜드 색을 따라 바뀌지 않는다. 브랜드가 빨강이어도 `danger`는 그대로다.
- 색만으로 상태를 말하지 않는다. 낱말이나 아이콘이 늘 같이 간다(`Badge`, `Alert`, `Toast`).
- 분류(종류·출처·부서)는 상태가 아니다. 상태 색 대신 테두리만 있는 중립 `Tag`로 그린다. 같은 색이 상태로 읽히기 때문이다.
- 상태 색은 두 벌이다. 점·아이콘·테두리처럼 작은 표식은 진한 색(`success` …), 누적 막대 칸처럼 면적이 있는 표식은 채도를 낮춘 채움 색(`success-fill`·`info-fill`·`warning-fill`·`danger-fill`)이다. 진한 색을 넓게 칠하면 여러 칸이 이어질 때 화면이 시끄러워진다. 채움 색도 `surface` 위 3:1 이상이다.
- 상태를 더 나눠야 하면(예: 「이번 범위 밖」) 새 색을 만들지 말고 기존 색에 모양(빗금·속 빈 점)을 더한 변형으로 만든다.

### 글자

- 세 역할이다. 제목·큰 숫자는 `font-display`(`display-lg`, `display`, `heading-*`), 본문은 `font-sans`(Pretendard), 코드는 `font-mono`(IBM Plex Mono, `code`)다. 자릿수를 맞추는 숫자(`numeric`)는 고정폭 글꼴이 아니라 본문 글꼴에 `tabular-nums`를 켠 것이다. `ui-type-numeric` 클래스는 `tabular-nums`까지 입히지만, `font: var(--type-numeric)` 축약은 `font-variant-numeric`을 담지 못한다. 그래서 부품·제품 CSS에서 축약을 쓰면 `font-variant-numeric: tabular-nums`를 따로 단다. 표지 글자(`overline`)는 한글이므로 본문 글꼴로 쓴다. 고정폭 글꼴에는 한글이 없어 한글 문장에 쓰면 낱말 사이가 벌어진다. 그래서 `mono` 스택은 한글이 나오면 Pretendard → Apple SD Gothic Neo → Malgun Gothic 순으로 받는다.
- 스타일은 정해진 것에서 고른다: `display-lg`(56/64, 랜딩 첫 제목 하나), `display`, `heading-1`~`heading-3`, `title`, `section-title`(절 제목, 599px 이하 17/24), `stat`(요약 타일 숫자), `body-lg`·`body`·`body-sm`, `label`·`label-sm`, `caption`, `overline`, `code`, `numeric`. 새 크기를 만들지 않는다.
- 제목 굵기는 크기로 정한다. `display-lg`·`display`·`heading-1`·`heading-2`는 700, `heading-3`·`title`·`section-title`은 600이다. 요약 숫자(`stat`)는 600이라 제목보다 한 단계 가볍다.
- 제품 CSS 는 글자 크기·줄 높이를 숫자로 쓰지 않고 변수로 쓴다. 스타일마다 `--type-<이름>-size`·`-line`·`-weight`, 자간이 있는 것(`display-lg`·`display`·`heading-1`~`3`·`stat`)은 `-tracking`, 그리고 한 줄로 쓰는 `--type-<이름>`(`<굵기> <크기>/<줄 높이> <글꼴>`)이 있다. 이름은 위 17개 스타일과 같다. `font: var(--type-body-sm)` 또는 `font-size: var(--type-body-sm-size); line-height: var(--type-body-sm-line)`. `font` 축약은 자간을 건드리지 않으니 자간이 있으면 `letter-spacing: var(--type-heading-2-tracking)`을 따로 쓴다. 크기와 줄 높이를 서로 다른 스타일에서 섞지 않는다(`-size`는 `body`, `-line`은 `body-sm` 같은 조합 금지). 값은 테마에 따라 바뀌지 않고 `:root`에 있다.
- **좁은 화면(599px 이하)에서는 본문 두 단계와 절 제목(`section-title`)이 커진다.** `body`가 14/22에서 16/24로, `body-sm`이 13/20에서 14/20으로, `section-title`이 15/24에서 17/24로 바뀐다. 390px 휴대폰에서 본문은 16px, 표 칸 글자는 14px이다. `:root` 변수는 컨테이너 쿼리로 바꿀 수 없어 화면 폭 `@media (max-width: 599.98px)`로 나눈다. 그래서 넓은 화면 안의 좁은 상자에서는 커지지 않는다. 변수를 읽는 부품은 따로 고치지 않아도 따라온다. 이 셋 밖의 스타일(`label`·`caption`·`heading-*`·`stat` 등)은 미디어 쿼리로 바뀌지 않는다.
- 마크업에서 스타일을 통째로 입히는 클래스는 `ui-type-display`, `ui-type-heading-1`, `ui-type-body`, `ui-type-label`, `ui-type-code` …처럼 `ui-type-` 접두가 붙고 `@layer armatura` 안에 있다. 값은 위 변수를 읽는다. 제품의 `.title`·`.label`·`.code` 같은 이름과 부딪치지 않는다. 접두 없는 옛 이름(`.title`, `.body` …)은 없앴다. 옛 이름을 쓰던 제품은 마크업을 `ui-type-*`로 바꾸거나, 바꾸는 동안 제품 CSS에 `.title { font: var(--type-title); }`처럼 필요한 줄만 둔다.
- `hidden` 속성은 부품이 `display`를 정해 둔 곳(`ui-alert`·`ui-card`·`ui-btn`·`ui-stack` …)에서도 늘 감춘다(`00-base`의 전역 규칙, 층 안 `!important`). 보이려면 `hidden`을 뗀다. 브라우저 찾기에 열리는 `hidden="until-found"`는 뺀다.
- 한글 본문에는 `word-break: keep-all`(`ui-root`가 건다), 제목에는 `text-wrap: balance`. 읽는 글은 `prose-max`(640px)에서 멈춘다. 줄을 맞추는 숫자는 `tabular-nums`.

### 간격 — 두 단계 리듬

- 간격은 `space-*`에서 고른다. 원시 px를 새로 만들지 않는다.
- **묶음 안은 가깝게, 묶음 사이는 멀게.** 같은 묶음의 형제(카드 줄·요약 타일·칩)는 `space-12`, 화면의 큰 덩어리 사이(제목 → 본문, 표 ↔ 옆 칸, 절과 절)는 `space-32`다. 두 값이 비슷하면 모든 것이 고르게 떠서 답답해 보인다.
- 덩어리 안의 작은 간격은 `space-4`(낱말과 아이콘)·`space-8`(제목과 설명, 행 안 요소)이다. 이 넷(4·8·12·32)이 화면 간격의 대부분이다.
- 카드 안쪽은 기본 `space-20`, 작은 카드가 여럿 놓이는 자리는 `ui-card--compact`(위아래 16·좌우 20)다. 위아래를 좌우보다 작게 두면 같은 상자에서도 글이 숨을 쉰다.

### 정렬 — 선을 잇는다

- **세로선:** 상단 막대의 제목과 본문의 제목은 같은 세로선에서 시작한다. `AppShell`의 상단 막대와 본문은 같은 좌우 여백 식을 쓴다.
- **가로선:** 사이드바 이름 줄·상단 막대·서랍 머리·떠 있는 창의 머리는 같은 높이(56px)에 아래 선을 둔다. 화면을 가로지르는 선이 하나로 이어진다.
- **끝 맞추기:** 나란한 카드는 높이를 맞추고, 큰 숫자·링크 줄·발은 바닥에 붙인다(`ui-card__end`, `ui-card__foot`). 내용 길이가 달라도 숫자들이 한 수평선에 놓인다.
- **머리 한 줄:** 표·목록 위의 절 제목과 거르기·정렬은 한 줄에 둔다(제목 왼쪽, 도구 오른쪽). 제목 줄과 도구 줄을 따로 쌓지 않는다.
- **성격이 다르면 간격도 다르다:** 한 줄의 도구는 찾기·거르기·정렬과 동작(내보내기·만들기)으로 묶는다. 묶음 안은 4~8, 묶음 사이는 16 이상, 동작은 오른쪽 끝이다(`FilterBar`). 같은 모양의 상자가 같은 간격으로 이어지면 한 묶음으로 읽힌다.
- **최대 폭:** 본문은 `content-max`에서 멈추고 가운데에 놓인다. 넓은 화면에서 표의 열 사이가 벌어지지 않는다.
- 숫자 열은 오른쪽 정렬·`tabular-nums`, 숫자와 단위는 기준선(baseline)으로 맞춘다.
- **키·값, 라벨·글처럼 옆으로 놓인 글은 기준선으로 맞춘다.** 가운데 맞춤은 한쪽에 단추·배지가 들어와 줄이 커지는 순간 어긋난다. 글줄 안에 놓이는 작은 단추(복사·편집)와 배지는 위아래 음수 여백으로 줄 높이를 키우지 않는다.

### 모양 — 모양 하나에 뜻 하나

모서리·높이·테두리가 그 요소가 **누르는 것인지 읽는 것인지**를 말한다. 크기만으로 가르지 않는다.

| 역할 | 무엇 | 모서리 | 높이 | 테두리·바탕 | 반응 |
| --- | --- | --- | --- | --- | --- |
| 조작 | 단추·필터 칩·검색·입력 칸·선택 상자·분할 선택 | `radius-md`(8), 28px는 `radius-sm`(6) | 28 이상(`control-xs`~`lg`) | 테두리 또는 잉크 채움 | hover·누름·포커스 |
| 표식 | 배지·태그·키 | `radius-xs`(4) | 22 이하 | 테두리 없이 옅은 바탕 | 없음 |
| 면 | 카드·표·알림 | `radius-lg`(10) | — | `border` | 눌리는 카드만 |
| 떠 있는 것 | 대화상자·떠 있는 창 | `radius-xl`(14) | — | 그림자 한 겹 | — |
| 동그란 것 | 개수 배지·아바타·스위치·점·떠 있는 단추 | `radius-full` | — | — | — |

- **한 줄에 놓이는 조작 요소는 같은 높이**다. 도구 막대는 모두 `control-sm`(32), 폼은 모두 `control-md`(40)다. 검색 칸 옆의 칩이 더 작거나 둥글면 줄이 어긋나 보인다.
- **표식 줄 안의 조작 요소**(태그 줄 끝의 `+N`, 답 안의 근거 칩)는 단추 크기를 쓰지 않고 그 줄의 표식 높이·모서리를 따른다. 누를 수 있다는 것은 바탕 없는 테두리로만 알린다. 한 줄에 크기가 다른 상자가 섞이지 않게 한다.
- 표식은 조작보다 진해 보이지 않는다. 배지·태그 글자는 500이고, 꺼진 단추도 테두리를 남겨 회색 배지와 헷갈리지 않게 한다.
- 손가락으로 누르는 화면의 주 동작은 `control-lg`다.
- **손가락 화면(`pointer: coarse`)에서는 높이 토큰 둘이 커진다.** `control-md`가 40에서 44px, `control-sm`이 32에서 36px이 된다. `control-xs`(28)와 `control-lg`(48)는 그대로다. 폭과 상관없이 기기의 포인터로 가른다. 아이콘 단추(`ui-btn--icon`)와 `ui-btn--xs`는 보이는 크기를 두고 누름 범위만 44px로 넓힌다.

### 면과 그림자

- 평소 면은 그림자 없이 `border`로 가른다. 누르지 않는 묶음은 카드로 감싸기보다 절 제목과 구분선으로 나누고, 카드 모양은 눌리는 것에 우선 쓴다. 옆줄 강조(왼쪽 색 막대)는 쓰지 않는다.
- 그림자는 떠 있는 것에만 한 겹이다: 메뉴·툴팁·토스트 `shadow-md`, 대화상자·서랍 `shadow-lg`. 눌리는 카드의 hover만 `shadow-sm`을 더한다. 예외는 회색 `bg-side` 위에서 지금 항목을 띄우는 `shadow-xs` 하나다. 이 그림자를 흰 바탕 위의 평소 면(카드·표·목록)에 쓰지 않는다.
- 어두운 테마에서는 뜨는 면을 한 단계 밝은 바탕(`surface-raised`)으로 띄운다. 토큰이 이미 그렇게 짜여 있다.
- 겹침 순서는 `z-sticky` < `z-dropdown` < `z-overlay` < `z-modal` < `z-toast` < `z-tooltip`이다.

### 덜 그리기 — 업무용 대시보드

회색 화면이 깔끔하게 읽히는 것은 토큰보다 **화면에 그리는 요소의 개수**에서 온다. 정보가 많은 업무용 화면(상황판·관리 콘솔)은 아래를 기본으로 한다.

- 큰 막대는 화면 맨 위에 하나만 둔다(`StatusBar --lg` 또는 `Progress`). 표에는 진행 열의 작은 막대만, 요약 타일에는 숫자만 둔다.
- 단추·변화량 글자 옆에 덧붙이는 장식 아이콘은 뺀다. 아이콘은 글자를 대신할 때(아이콘만 있는 단추, 상태 아이콘)와 사이드바 메뉴처럼 훑을 때 자리를 잡아 주는 곳에 쓴다.
- 표는 테두리 하나로 감싼다. 행마다 테두리를 두르지 않는다.
- 묶음은 간격(12/32)과 절 제목으로 나눈다. 구분선은 화면 머리·사이드바처럼 영역이 바뀌는 곳에만 긋는다.
- 접지 않는다. 아코디언·더보기 뒤에 내용을 숨기지 않고, 훑기 좋게 하려면 절 제목과 개요 목록을 쓴다.

### 상태 표시(조작 요소)

- hover는 바탕을 한 단계(`surface-hover`), 누름은 두 단계(`surface-pressed`) 바꾼다. 칠한 단추는 바탕 토큰마다 hover·누름 짝이 있다.

  | 단추 | 바탕 | hover | 누름 | 글자 |
  | --- | --- | --- | --- | --- |
  | 주(`--primary`) | `accent` | `accent-hover` | `accent-pressed` | `text-on-accent` |
  | 키(`--key`) | `key-solid` | `key-solid-hover` | `key-solid-pressed` | `text-on-key` |
  | 위험(`--danger`) | `danger` | `danger-hover` | `danger-pressed` | `text-on-danger` |

  카드는 바탕 대신 테두리(`border` → `border-strong`)로 알린다.
- **hover는 hover가 되는 기기에서만 그린다.** hover 바탕·테두리·밑줄은 `@media (hover: hover)` 안에 둔다. 손가락 화면은 누른 뒤에도 `:hover`가 남아, 감싸지 않으면 방금 누른 행이 계속 칠해져 보인다. 대신 손가락 화면에서도 누르는 동안(`:active`)의 모양은 보인다. 행·메뉴 항목·탭·날짜 칸은 누르는 동안 `surface-pressed`를 칠한다.
- **누름은 작게 줄어든다.** 단추(`ui-btn`)·토글 단추·분할 선택 칸·필터 칩은 `:active`에서 `scale: var(--scale-medium)`(0.97)이다. 꺼진 단추와 `aria-busy="true"` 단추는 줄지 않는다.
- 키보드 포커스는 모든 요소가 같다: `focus-ring` 2px 실선, 오프셋 2px. `:focus-visible`에만 그리고, 지우지 않는다.
- 꺼짐은 `surface-sunken` 바탕과 `text-disabled` 글자다. 흐리게(opacity) 만들지 않는다.
- 오류는 `aria-invalid="true"`로 걸고, 테두리 `danger`와 그 아래 `danger-text` 문장이 같이 간다.
- 불러오는 중은 자리 모양을 아는 곳이면 `Skeleton`, 단추 안이면 `ui-spinner`다. 진행률을 모르면 숫자를 지어내지 않는다.

### 움직임

움직임은 [transitions.dev](https://transitions.dev/)의 모션 토큰과 방식을 이름·값 그대로 따른다. 새 길이·곡선을 만들지 않고 아래 토큰에서 고른다.

- **길이:** `duration-stagger`(40ms, 항목 간격) · `duration-micro`(80ms) · `duration-quick`(150ms) · `duration-fast`(250ms) · `duration-medium`(350ms) · `duration-slow`(400ms) · `duration-very-slow`(500ms, 강조 순간).
- **곡선:** 기본은 `ease-smooth-out`이다. 제자리에서 바뀌는 것은 `ease-in-out`, 툴팁은 `ease-out`, 되풀이는 `ease-linear`, 한 번 튀어나오는 것은 `ease-bounce`다.
- **거리·크기·흐림:** 움직임은 `distance-*`(4·6·8·12·30px)만큼 옮기고, 떠오르는 것은 `scale-*`(0.96~0.99)에서 1로 커지며, 바뀌는 순간에 `blur-*`(2·3·8px)를 짧게 건다.

| 무엇 | 열림 | 닫힘 |
| --- | --- | --- |
| 대화상자 | `duration-fast`, `scale-large`→1, 투명도, `ease-smooth-out` | `duration-quick`, 1→`scale-large` |
| 메뉴·팝오버 | `duration-fast`, `scale-medium`→1, 위쪽 기준 | `duration-quick`, 1→`scale-tiny` |
| 서랍·패널 | `duration-slow`, 옆에서 들어옴, `blur-small` | `duration-medium` |
| 토스트 | `duration-medium`, 16px 아래·`scale-medium`·`blur-small`에서 | `duration-fast` |
| 툴팁 | `duration-micro` 기다린 뒤 `duration-quick`, `scale-small`→1, `ease-out` | 50ms |
| 탭 표시줄 | 선택 탭으로 미끄러짐 `duration-fast`, `ease-smooth-out` | — |
| 체크박스 | 상자 채움 `duration-quick`, 체크 선 그리기 `duration-medium` | `duration-quick` |
| 스위치 | 손잡이 이동 `duration-medium`, `ease-bounce` | 같음 |
| 개수 배지 | `duration-very-slow`, `ease-bounce`로 튀어나옴 | — |
| 입력 오류 | `distance-small`·`distance-base` 좌우 흔들림, `duration-micro` 토막 | — |
| 스켈레톤 | 맥박 1000ms `ease-linear`, 내용 드러남 `duration-slow`·`blur-small`·`ease-in-out` | — |

- 닫을 때가 열 때보다 빠르다. 사람은 닫은 뒤를 기다리지 않는다.
- `opacity`·`transform`·`filter`만 움직인다. 너비·높이·위치(레이아웃)를 직접 움직이지 않고, `transition: all`을 쓰지 않는다.
- 움직이는 것은 상태가 바뀐 것뿐이다. 데이터를 읽는 그림(차트·흐름도·표)은 움직이지 않는다. `prefers-reduced-motion: reduce`에서는 옮김·커짐·흐림을 끄고 투명도·색 변화만 남긴다. `ui-root`가 `distance-*`를 0, `scale-*`를 1, `blur-*`를 0으로 덮고 전환 길이를 `duration-quick` 하나로 맞춘다. 이 토큰을 읽는 부품은 따로 고치지 않아도 따라온다.
- 나가는 움직임은 `data-state="closing"`으로 건다. 스크립트는 `Armatura.motion.leave(el, done)`으로 그 움직임이 끝난 뒤 요소를 치운다.

### 배치

- 폭 기준은 `bp-sm`(480px)·`bp-md`(768px)·`bp-lg`(1024px)·`bp-xl`(1440px)이다. 기본 스타일은 데스크톱 업무 화면을 먼저 짜고, 고객용 제품은 휴대폰부터 짠다.
- 본문 영역은 `content-max`(1200px)에서 멈춘다. `AppShell`이 기본으로 그렇게 둔다. 480px 이하에서 대화상자는 아래에서 올라오는 시트(`ui-overlay--sheet`)가 된다.
- 내용을 접어 숨기지 않는 것이 기본이다. 훑기 좋게 하려면 소제목과 개요 목록을 쓴다.
- 묶음 간격은 요소마다 margin을 주지 않고 부모의 `gap`으로 준다.
- 좁은 폭 규칙은 부품 기본값에 들어 있다. 부품 안의 배치는 컨테이너 쿼리로 자기 폭을 보고 바뀌고, `:root` 토큰처럼 컨테이너로 바꿀 수 없는 것만 화면 폭 `@media`를 쓴다. 좁은 폭에서 모양이 바뀌는 부품은 390px에서 무엇이 바뀌는지를 자기 README에 적었다. 목록 화면을 390px에서 짜는 법은 `patterns.md`의 「390px 목록 화면」이다.

## 접근성

- 글자 대비는 두 테마 모두 4.5:1 이상(24px 이상 제목은 3:1), 포커스 링·뜻을 가진 아이콘은 3:1 이상이다.
- 입력 칸·선택 상자·체크박스·라디오·스위치의 꺼진 윤곽은 `control-border`이고, 두 테마의 모든 바탕(`bg`·`bg-side`·`surface`·`surface-raised`·`surface-sunken`) 위 3:1 이상이다(WCAG 1.4.11). `check_contrast.py`가 이 쌍을 검사하고 예외를 두지 않는다. 값을 바꾸거나 테마를 더하면 같은 검사를 다시 돌린다.
- 고대비 모드(`forced-colors: active`)를 지원한다. 선택·켜짐 상태는 시스템 색 `SelectedItem` 윤곽으로, 포커스는 `Highlight`로 보인다. 바탕색에만 기댄 상태 표시가 사라지지 않게 한다.
- 손가락 화면(`pointer: coarse`)에서 기본 단추·입력 칸은 `control-md` 44px이다. 아이콘 단추와 `xs` 단추는 보이는 크기를 두고 누름 범위만 44px로 넓힌다. 남은 한계: 태그 지우기 단추(16px)와 슬라이더 손잡이(18px)는 이웃 요소와 겹쳐 누름 범위를 넓히지 않았다(각 부품 README).
- 움직임 줄이기(`prefers-reduced-motion: reduce`)에서는 투명도·색 변화만 남는다(「움직임」).
- 누르는 것은 실제 `button`·`a`·`input`으로 만든다. `div`에 클릭을 달아야 하면 `role`, `tabindex="0"`, Enter·Space 처리를 함께 단다.
- 모든 입력 칸에는 보이는 `label`이 있다. 도움말과 오류는 `aria-describedby`로 칸에 잇는다. 화면 낭독기에만 읽힐 글자는 `ui-sr-only`로 단다.
- 대화상자·서랍·시트는 `<dialog>`를 `showModal()`로 열고 `aria-labelledby`(또는 `aria-label`)를 `<dialog>`에 단다. 뒤 문서 비활성, 포커스 가두기와 복귀, Esc는 브라우저가 한다.
- 토스트 영역은 `role="status"`(오류는 `role="alert"`)라 화면 낭독기가 읽는다.

## 아이콘

- 아이콘은 [Phosphor](https://phosphoricons.com)(MIT) 한 벌만 쓴다. 다른 세트를 섞지 않고, 손으로 그리지 않는다. 없는 아이콘이 필요하면 Phosphor 안에서 가장 가까운 것을 고른다.
- 마크업은 `<i class="ui-icon" data-icon="trash"></i>`다. `bundle.js`가 실제 svg로 바꾼다. 스크립트에서는 `Armatura.icon('trash')`. 저장소에는 쓰는 아이콘만 `vendor/phosphor/`에 들여 두고, 새로 쓰려면 `python3 scripts/build_icons.py add --from <@phosphor-icons/core 의 assets> <이름>`으로 들인다.
- 굵기는 `regular`가 기본이다. 선택·켜짐 상태(선택된 내비 항목 등)는 `data-weight="fill"`, 16px 이하에서 가늘어 보이면 `bold`. 그 밖의 굵기(thin·light·duotone)는 쓰지 않는다.
- 색은 글자색을 따르고(`fill: currentColor`), 상태 아이콘만 상태의 진한 색을 쓴다.
- 크기는 `icon-sm`(16px)·`icon-md`(20px)·`icon-lg`(24px) 셋이다. 바깥으로 나가는 링크는 아이콘 대신 끝에 ↗를 붙인다.
- 다른 스택에서는 같은 아이콘을 공식 패키지로 쓴다: React `@phosphor-icons/react`, Vue `@phosphor-icons/vue`. 이름이 같아서 마크업을 옮겨도 아이콘이 바뀌지 않는다.
- 체크박스의 체크 선, 단계 표시의 체크, 스피너, 표의 정렬 표시는 아이콘이 아니라 컴포넌트가 그리는 표식이다. 선을 그리는 움직임이 있어 Phosphor로 바꾸지 않는다.
- 글자 없는 아이콘 단추(`ui-btn--icon`)에는 `aria-label`을 달고 툴팁으로 이름을 보인다. 장식 아이콘은 `aria-hidden="true"`다.
- 로고와 마스코트는 뼈대에 없다. 제품이 자기 파일로 넣는다.

## 사진

- 사람은 머리글자 아바타가 기본이다(`Avatar`의 머리글자 변형). 얼굴 사진은 그 사람이 직접 올린 사진이 있을 때만 쓴다. 지어낸 인물 사진이나 남의 얼굴 사진을 자리 채우기로 넣지 않는다.
- 상품 사진은 실제 상품과 맞는 것만 쓴다. 이름은 「가죽 지갑」인데 사진이 다른 물건이면 손님은 사진을 믿고, 화면 전체를 믿지 않게 된다. 맞는 사진이 없으면 중립 자리표시를 쓴다. 자리표시는 `ui-aspect`(1:1) 상자에 `surface-sunken` 바탕과 회색 아이콘 하나다.
- 사진에는 무엇이 찍혔는지 `alt`를 단다. 장식 사진만 `alt=""`다.
- 현재 상태: 샘플 사이트의 상품 사진은 아직 바꾸지 않았다. `examples/sample-site/shared/images.js`가 picsum.photos 사진을 번호로 고정해 쓰는데, 일부는 상품과 다르다(예: 「분청 접시」 자리에 샐러드 그릇 사진). 사진이 저장소 밖에 있어 인터넷이 없으면 빈다. 맞는 사진 원천을 구하면 저장소 안 사진으로 바꾼다.

## 컴포넌트

모두 <!-- count:components -->101<!-- /count -->개다(맨 앞의 전체 목록 카드 `Catalog` 제외). 이 숫자는 `scripts/build_catalog.py`가 `components/` 폴더를 세어 채운다. 묶음은 디자인 시스템 페이지의 분류와 같다.

### 기초

| 이름 | 한 줄 |
| --- | --- |
| `Icon` | Phosphor 아이콘 한 벌. |
| `Typography` | 글자 스타일 전부를 한글·라틴·숫자로 함께 보는 견본(토큰에서 자동 생성). |

### 배치

| 이름 | 한 줄 |
| --- | --- |
| `Accordion` | 머리 단추를 눌러 내용을 접고 펴는 절이다. |
| `AppShell` | 사이드바·상단 막대·본문·오른쪽 상세 패널로 이루어진 앱 바깥 틀이다. |
| `AspectRatio` | 이미지나 동영상이 들어갈 자리를 일정한 비율로 유지하는 상자다. |
| `Card` | 내용을 묶는 면. |
| `Cluster` | 자식을 가로로 놓다가 폭이 모자라면 다음 줄로 내리는 배치 틀이다. |
| `Container` | 본문 폭을 제한하고 가운데에 놓는 상자다. |
| `Divider` | 영역과 항목을 가르는 선이다. |
| `FormLayout` | 폼 칸을 쌓고 묶고 나란히 놓고, 아래 제출 줄과 오류 요약까지 한 틀로 다루는 배치 틀이다. |
| `Grid` | 열 격자다. |
| `Link` | 글 안에서 다른 곳으로 이어 주는 링크. |
| `ScrollArea` | 제한된 높이나 너비 안에서 내용을 스크롤하는 영역이다. |
| `Section` | 화면 안의 절 머리. |
| `Stack` | 자식을 세로로 쌓고 간격을 부모의 `gap`으로 주는 배치 틀이다. |
| `Table` | 행과 열로 읽는 데이터 표의 마크업 층. |
| `Tabs` | 같은 자리의 내용을 바꾸는 탭. |

### 탐색

| 이름 | 한 줄 |
| --- | --- |
| `Breadcrumb` | 현재 위치까지의 경로를 앞에서부터 보여 주고, 앞 항목으로 돌아가는 링크가 된다. |
| `MobileNav` | 휴대폰 아래 탭 막대와, 위쪽 막대의 메뉴 단추로 여는 전체 화면 메뉴다. |
| `Pagination` | 긴 목록을 쪽으로 나눠 넘기는 단추 묶음. |
| `SectionSummary` | 이 화면의 절마다 몇 건이 있는지 보이고, 누르면 그 절로 가는 목차 타일 줄이다. |
| `SidebarNav` | 앱 왼쪽에 고정되는 내비게이션. |
| `Stepper` | 여러 단계로 된 흐름(가입·결제)에서 지금 어디인지 보여 주는 진행 표시. |
| `TopNav` | 서비스 이름·주요 링크·동작을 가로로 놓은 위쪽 내비게이션 막대다. |

### 동작

| 이름 | 한 줄 |
| --- | --- |
| `ActionBar` | 화면의 주 동작 단추 1~2개를 담는 줄이다. 768px 미만에서는 화면 바닥에 붙는다. |
| `Button` | 동작을 일으키는 단추. |
| `ButtonGroup` | 이음매를 붙인 단추 묶음. |
| `SegmentedControl` | 값 하나를 고르는 알약 선택 칸. |
| `ToggleButton` | 켜고 끄는 단추. |
| `ToggleGroup` | 토글 단추를 묶어 여러 개를 켜거나 하나만 켜게 하는 묶음. |
| `Toolbar` | 편집기 같은 화면의 도구 막대. |

### 입력

| 이름 | 한 줄 |
| --- | --- |
| `Calendar` | 달 단위로 날짜를 보여 주고 하나 또는 기간을 고르게 하는 달력이다. |
| `Checkbox` | 여럿을 켜고 끄는 상자. |
| `Combobox` | 검색되는 선택 상자. |
| `Composer` | 메시지를 쓰고 보내는 칸(Enter 보내기·한글 조합 보호·멈추기). |
| `DateInput` | 날짜를 직접 쓰거나 달력에서 고르는 한 칸짜리 입력이다. |
| `DateRangeInput` | 시작일과 종료일을 한 칸에서 받는 기간 입력이다. |
| `DateTimeInput` | 날짜 칸과 시각 칸을 한 줄로 묶고, 어느 시간대인지 아래에 보이는 입력이다. |
| `FileUpload` | 파일 올리기 칸. |
| `MultiSelect` | 여러 개를 골라 칸 안 태그로 보이는 선택 상자. |
| `NumberInput` | 숫자 입력 칸과 빼기·더하기 단추. |
| `OtpInput` | 인증번호 칸. |
| `Radio` | 여럿 중 하나를 고르는 동그라미 묶음. |
| `Select` | 정해진 목록에서 하나를 고르는 칸. |
| `SelectableCard` | 카드 전체를 눌러 고르는 선택지. |
| `Slider` | 범위 입력. |
| `Switch` | 바로 적용되는 켜기·끄기. |
| `TagInput` | 자유 입력 태그(Tokenizer). |
| `TextField` | 한 줄·여러 줄 글자 입력 칸. |
| `TimeInput` | 시각을 직접 쓰거나 간격 목록에서 고르는 입력이다. |

### 상태

| 이름 | 한 줄 |
| --- | --- |
| `Alert` | 화면 안에 계속 남아 상태를 알리는 알림 상자다. |
| `Badge` | 상태를 색·점·낱말로 보이는 작은 칩과, 읽지 않은 개수를 보이는 개수 배지다. |
| `Banner` | 페이지 맨 위에 붙는 띠. |
| `EmptyState` | 내용이 비었거나 불러오지 못했을 때 이유와 첫 동작을 보이는 상자다. |
| `Progress` | 진행 막대. |
| `StatusBar` | 상태별 건수를 잇는 누적 막대와 범례. |
| `Skeleton` | 불러오는 동안 자리 모양을 보이는 회색 틀이다. |
| `Spinner` | 독립 스피너. |
| `StatusDot` | 독립된 상태 점. |
| `Tag` | 상태가 아닌 분류를 보이는 테두리 태그와, 목록을 거르는 필터 칩이다. |
| `InlineConfirm` | 되돌릴 수 없지만 가벼운 동작을 그 자리에서 한 번 더 묻는 확인. |
| `Toast` | 방금 한 동작의 결과를 잠깐 알리고 사라지는 쪽지다. |

### 겹침

| 이름 | 한 줄 |
| --- | --- |
| `BottomSheet` | 휴대폰 아래에서 올라오는 시트이며, 손잡이로 높이 단계를 바꾸고 끌어 내려 닫는다. |
| `CommandPalette` | ⌘K(Ctrl+K)로 여는 검색 대화상자이며, 페이지 이동과 동작 실행을 키보드만으로 끝내게 한다. |
| `ContextMenu` | 우클릭·메뉴 키·길게 누르기로 포인터 자리에 여는 메뉴이며, 모양과 항목은 `Menu`를 그대로 쓴다. |
| `ChatPanel` | 오른쪽 아래 떠 있는 대화창과 여는 단추. 화면을 막지 않는다. |
| `Dialog` | 화면을 막고 그 위에 뜨는 대화상자이며, 휴대폰에서는 아래에서 올라오는 시트가 된다. |
| `Drawer` | 화면 오른쪽(기본)·왼쪽·아래에서 들어오는 패널이며, 아래 변형은 휴대폰 시트가 된다. |
| `HoverCard` | 링크나 아바타에 포인터를 올리면 뜨는 미리보기 카드이며, 안에 링크와 단추를 둘 수 있다. |
| `Menu` | 단추를 누르면 그 아래에 열리는 동작 목록이다(드롭다운 메뉴). |
| `Popover` | 단추 옆에 뜨는 작은 상자이며, 필터 설정이나 짧은 설명을 담는다. |
| `Tooltip` | 아이콘이나 줄인 글자의 이름을 알려 주는 말풍선이다. |

### 데이터

| 이름 | 한 줄 |
| --- | --- |
| `Chart` | 막대(세로·가로·묶음·누적·비율)·선·면·스파크라인 차트. dataviz 규칙(고정 색 순서·한 축·범례와 직접 라벨·hover·표 보기). |
| `DataTable` | `Table`에 정렬·검색·선택·쪽 나눔·열 보이기를 얹은 데이터 표. |
| `FilterBar` | 목록 위의 도구 한 줄. 찾기·거르기·동작을 간격으로 가른다. |
| `RowList` | 표처럼 열이 맞는 목록: 앞 표식·제목·분류·끝 칸이 같은 열 폭을 나눠 쓴다. |
| `List` | 제목·설명·앞 표시·뒤 동작을 한 행으로 묶는 목록이다. |
| `MetadataList` | 주문 상세처럼 이름과 값을 짝지어 읽는 목록이다. |
| `OverflowList` | 한 줄에 들어가는 항목만 표시하고 나머지를 +N 단추로 펼치는 목록이다. |
| `Stat` | 요약 타일. |
| `Timeline` | 시간순 기록. |
| `Timer` | 카운트다운과 스톱워치. |
| `Timestamp` | 시각을 「3분 전」처럼 읽기 쉬운 글자로 보이고 알아서 새로 고치는 `time` 요소. |
| `TreeList` | 프로젝트 폴더처럼 부모와 자식이 있는 자료를 탐색하는 트리다. |

### 내용

| 이름 | 한 줄 |
| --- | --- |
| `Diagram` | 설명용 그림을 손으로 배치해 그리는 편집용 다이어그램(diagram-design 규칙). |
| `Blockquote` | 다른 사람의 말을 따옴표 기호와 출처 줄로 보이는 인용. |
| `Chat` | 대화 목록: 내 말풍선·상대와 AI의 글·보내는 중과 실패·입력 중·근거. |
| `CodeBlock` | 머리줄(파일 이름·언어·복사)이 달린 코드 상자와, 글 속에 끼우는 인라인 코드다. |
| `Heading` | 화면과 절의 제목. |
| `Kbd` | 키보드 키를 글자로 보이는 작은 자판 모양 표시. |
| `Markdown` | 마크다운이 바뀐 HTML 을 시스템 글꼴과 간격으로 읽게 하는 글 스타일 `ui-prose` 와, 변환·정화·렌더를 한 번에 하는 `Armatura.markdown.render` 다. |
| `Mermaid` | Mermaid 문법으로 쓴 흐름도·시퀀스·상태도를 그리는 틀이다. |
| `Text` | 본문 글자의 크기·색·굵기와 줄 자르기, 형광 강조. |

### 화면 견본

| 이름 | 한 줄 |
| --- | --- |
| `TemplateAuth` | 가운데 카드 하나로 이루어진 로그인 화면 견본이다. |
| `TemplateEmpty` | 처음 쓰는 사람이 데이터 없는 화면을 만났을 때 보이는 첫 사용 화면 견본이다. |
| `TemplateError` | 404와 500 두 상태를 같은 틀로 보이는 오류 화면 견본이다. |
| `TemplateForm` | 입력 칸이 많은 긴 폼의 견본이다. |
| `TemplateDashboard` | 진척을 한 화면에서 훑고 봐야 할 곳으로 들어가는 요약 화면 견본. |
| `TemplateListDetail` | 행을 누르면 오른쪽 상세 칸이 목록을 밀어내며 열리는 업무 화면 견본이다. |
| `TemplateSettings` | 왼쪽에 설정 분류를 두고 오른쪽에 분류별 내용을 보이는 설정 화면 견본이다. |

### 사람

| 이름 | 한 줄 |
| --- | --- |
| `Avatar` | 사람이나 팀의 얼굴 사진 또는 머리글자를 동그랗게 보이는 표시이며, 겹친 묶음도 있다. |

각 컴포넌트의 마크업은 `components/<이름>/preview.html`이 보여 주고(브라우저로 바로 열어도 된다. 파일로 열면 `components/standalone.js`가 `tokens.css`·`bundle.*`를 불러온다), 언제 쓰고 무엇을 넘기는지는 같은 폴더의 `README.md`가 말한다. 반복 문제의 해법은 `patterns.md`, 표준 문구는 `copy.md`, 다른 프로젝트·아티팩트에서 가져다 쓰는 법은 `USING.md`에 있다.

## 행동(스크립트)

`components/bundle.js`는 프레임워크 없는 스크립트 하나이고, `window.Armatura`를 만든다. 생김새는 CSS만으로 되고, 열고 닫기·키보드·포커스 같은 행동만 이 스크립트가 맡는다.

- 마크업에 `data-ui="<이름>"`을 달면 행동이 자동으로 붙는다. 나중에 들어온 요소에도 붙는다. 여는 단추는 `data-ui-open="<대상 id>"`, 닫는 단추는 `data-ui-close`다.
- 컴포넌트가 올리는 이벤트 이름은 `ui-<부품>:<사건>`이다(예: `ui-tabs:change`, `ui-dialog:open`, `ui-datatable:bulk`). 2026-12-05 전의 붙임표 이름(`ui-tabs-change`, `ui-dialog-open`, `date-input:change` 등)은 한동안 함께 오르지만 다음 큰 판에서 뺀다.
- **기준 시각.** 「오늘」(Calendar·DateInput·DateRangeInput)과 상대 시각(Timestamp)은 기기 시계가 기본이다. 샘플·스크린샷처럼 시각을 고정하려면 `Armatura.config({ now: "2026-12-04T14:00:00+09:00" })`(Date·밀리초·ISO 글자·함수) 또는 `<html data-ui-now="…">`를 준다. 부품 하나만이면 날짜 부품에 `data-today="2026-12-05"`, Timestamp에 `data-now="…"`(요소나 조상)를 단다. `Armatura.now()`가 지금 쓰는 기준 시각을 돌려준다.
- **오류 문장 자리.** 모든 부품의 오류 문장(`ui-field__error`)은 필드 묶음 `ui-field`의 맨 끝, 도움말 아래에 붙는다. 부품이 입력 칸에 `setCustomValidity`로 오류를 걸면 `data-ui="field-validate"` 폼이 제출 때 그 오류를 알아본다.
- 명령형으로도 부른다: `Armatura.dialog.open('id')`, `Armatura.toast.show({ tone: 'success', title: '저장했습니다' })`.
- React·Vue 같은 프레임워크를 쓰면 이 스크립트 대신 그 프레임워크의 접근성 라이브러리(Radix 등)를 쓰고, 클래스와 토큰만 가져가도 된다. 뼈대는 클래스와 토큰이고, 스크립트는 기본 살이다.
- 새 행동은 `Armatura.register('<이름>', el => { … return cleanup })`로 더한다.
- **문법과 묶음.** JS는 ES2022 문법으로 쓴다(`var` 대신 `let`·`const`, 화살표 함수, 템플릿 문자열, `??`·`?.`). 근거: CSS가 요구하는 브라우저 하한(`:has()`·`@container` — Chrome 105·Safari 16·Firefox 121 이상)과 같다. 모듈이 아니라 전역 스크립트(IIFE)로 묶는 것은 `file://`로 열기 위해서다. `python3 scripts/check_js_syntax.py`가 `var`가 다시 들어오면 실패시킨다.
