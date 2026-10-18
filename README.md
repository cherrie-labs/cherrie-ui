모든 제품 디자인 시스템이 올라서는 뼈대다. 이름은 라틴어 armatura(아르마투라)다. 원뜻은 「무장·장비」이고, 이탈리아어에서는 콘크리트 속 철근 뼈대, 영어 armature에서는 조각가가 점토를 붙이기 전에 세우는 철사 뼈대를 뜻한다. 그 뼈대처럼, Armatura 자체는 모양을 고집하지 않는다. 고정된 것은 구조, 곧 토큰 이름과 클래스 규약과 상태의 뜻뿐이다. 그 위에 기본 스타일(Base) 한 벌을 첫 점토로 붙여 두었고, 제품은 이것을 그대로 쓰거나, 값을 바꾸거나, 새 테마·변형·컴포넌트를 덧붙여 어떤 형태로든 뻗어 나간다.

> **원본은 저장소다.** 이 문서와 디자인 시스템 페이지는 https://github.com/yjun1806/armatura (비공개, 로컬 `~/Documents/projects/armatura`)의 사본이다. 이 시스템으로 화면을 만들라는 요청을 받으면 저장소의 `USING.md`를 먼저 읽고, 복사할 파일(`dist/`, `scripts/build_dist.py --pick`)과 최신 컴포넌트는 저장소에서 가져온다. 저장소에 닿을 수 없으면 이 페이지의 `components/bundle.css`·`bundle.js`·`tokens.json`을 쓰되 그 사실을 사용자에게 알린다.

컴포넌트는 프레임워크에 묶이지 않은 HTML 마크업과 `components/bundle.css`의 `ui-` 클래스다. 값은 전부 `tokens.json`의 CSS 변수(`var(--surface)` 같은 것)에서 온다.

## 뼈대와 살

| 층 | 무엇 | 제품이 바꾸나 |
| --- | --- | --- |
| 뼈대 | 의미 토큰의 **이름**(`bg`·`surface`·`text`·`accent`·`success-text` …), 클래스 규약(`ui-<이름>`, `--<변형>`, `__<부분>`), 상태를 거는 속성(`aria-*`·`data-*`), 상태 색의 뜻, 접근성 규칙 | 바꾸지 않는다. 이것이 같아야 컴포넌트가 어느 제품에서나 그대로 맞는다 |
| 살 | 토큰의 **값**(원시 팔레트·글꼴·모서리·그림자·움직임), 컴포넌트의 생김새 | 마음대로 바꾼다 |
| 기본 스타일(Base) | 살의 첫 벌. 흰 바탕·회색 화면·검정 주 단추·체리 캔디 키 컬러·IBM Plex 글꼴·옅은 선으로 가르는 업무용 화면 | 그대로 써도 되고 통째로 갈아도 된다 |

- 스타일시트는 전부 `@layer armatura` 안에 있다. 제품 CSS를 이 층 밖에 쓰면 선택자 세기와 상관없이 제품 쪽이 이긴다. `!important`나 선택자 겹치기로 싸우지 않는다.
- shadcn처럼 **가져가서 내 것으로 만든다.** `bundle.css`와 컴포넌트 마크업을 제품 저장소에 복사해 직접 고치는 것이 정상적인 사용법이다. 고칠 때도 뼈대 층의 이름은 지킨다.

## 제품에 붙이는 법

1. `tokens.css`와 `components/bundle.css`를 차례로 불러오고, 앱 바깥 요소(대개 `body`)에 `class="ui-root"`를 단다. 움직임 줄이기와 한글 줄바꿈 규칙이 이 클래스 아래에서 돈다.
2. 제품 CSS의 맨 앞에서 층 순서를 선언한다: `@layer armatura, product;` 이후 제품 스타일은 `@layer product { … }` 안이나 층 밖에 쓴다.
3. 테마는 루트 요소의 `data-theme`으로 고른다(`light`·`dark`). 속성이 없으면 시스템 설정(`prefers-color-scheme`)을 따른다. 한 테마로 고정하려면 속성을 단다.

## 변형하고 확장하는 법

- **브랜드 색 바꾸기:** `brand-50`~`brand-900` 열 단계만 갈아 끼운다(`python3 scripts/brand.py "#대표색"`). `key`·`key-solid`·`key-text` 같은 의미 토큰은 이 단계를 가리키는 별칭이라 그대로 따라온다. 대표색이 `brand-400`이 되고, 세 조건을 지킨다: `brand-400`이 `neutral-950` 위 4.5:1 이상, `brand-500`이 흰 글자와 4.5:1 이상, `brand-600`이 흰 바탕 위 4.5:1 이상. 주 단추를 브랜드 색으로 칠하려면 `accent` 묶음을 `brand-*`로 다시 가리킨다.
- **글꼴 바꾸기:** `type.families`의 `sans`(본문)·`display`(제목·큰 숫자)·`mono`(표지·코드·숫자) 세 줄만 바꾼다. 스타일 이름(`heading-1`, `body` …)은 그대로 둔다.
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

## 시각 원칙(기본 스타일)

### 색 — 두 층

토큰은 두 층이다. 원시 팔레트(`neutral-*`, `brand-*`)는 값을 담고, 의미 토큰(`bg`, `surface`, `text`, `accent` …)은 쓰임을 담는다. **화면 코드는 의미 토큰만 쓴다.** 원시 팔레트를 직접 쓰면 테마를 바꿀 때 그 자리만 따라오지 않는다.

- 바탕은 흰색 한 장이 기본이다. 페이지 `bg`, 카드·표·입력 칸 `surface`, 대화상자·메뉴처럼 뜨는 것 `surface-raised`, 움푹한 자리(코드·읽기 전용 칸·스켈레톤) `surface-sunken`. 넓은 면에 색을 깔지 않는다.
- 글자는 세 단계다. 제목·본문 `text`, 보조 `text-2`, 메타·자리표시 `text-3`. 세 단계 모두 `bg`·`surface`·`surface-sunken` 위에서 4.5:1 이상이다. 꺼진 요소만 `text-disabled`를 쓴다.
- 화면의 대부분은 회색이다. 바탕·면·선·글자가 모두 `neutral-*`에서 오고, 색은 상태와 브랜드 표시에만 남긴다.
- `accent`(검정)는 주 동작 색이다. 주 단추·선택된 체크박스·켜진 스위치·탭 밑줄·진행 막대에 쓴다. 링크와 선택된 탭 글자는 `accent-text`(본문과 같은 잉크)이고, 링크는 밑줄로 구분한다. 선택된 행·메뉴 항목의 바탕은 회색 `accent-soft`다.
- `key`(체리 캔디 #EB4766)는 브랜드 키 컬러다. 면을 칠하지 않고, 회색 화면에서 **시선이 가야 할 강조 포인트**에만 켠다:
  - 진행 막대(`ui-progress`), 선택된 탭·상단 메뉴의 밑줄, 사이드바·하단 메뉴에서 지금 있는 곳의 아이콘
  - 개수 배지(`ui-badge--count`), 새 소식 점(`ui-status-dot--key`), 스파크라인
  - 차트에서 지금·강조 계열 하나(이번 달 선, 현재 막대). 비교 계열은 회색으로 둔다
  - 할인율·혜택 숫자 같은 한두 글자 강조(`key-text`)
  - 상세 화면에 하나뿐인 결정적 동작의 키 단추(`ui-btn--key`) — 「결제하기」「가입하기」 정도. 목록·설정·폼의 주 단추는 검정이다.
- 체리를 넓은 면·제목·본문 글자·카드 바탕·주 단추·장식에 칠하지 않는다. 한 화면에서 키 컬러가 여러 곳에 보여도 하나하나는 작은 표시여야 한다.
- 선은 세 단계다. 면을 가르는 장식 선은 `border`, 입력 칸·선택 상자·보조 단추의 테두리는 조금 더 진한 `border-strong`, 포인터가 올라가거나 작은 조작 요소(체크박스·라디오·스위치)처럼 옅으면 안 보이는 곳은 `border-hover`다. 기본 스타일은 테두리를 옅게 두고 상태가 바뀔 때만 진해진다.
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
- 상태를 더 나눠야 하면(예: 「이번 범위 밖」) 새 색을 만들지 말고 기존 색에 모양(빗금·속 빈 점)을 더한 변형으로 만든다.

### 글자

- 세 역할이다. 제목·큰 숫자는 `font-display`(`display`, `heading-*`), 본문은 `font-sans`(IBM Plex Sans KR), 표지·코드·자릿수 숫자는 `font-mono`(IBM Plex Mono, `overline`·`code`·`numeric`).
- 스타일은 정해진 것에서 고른다: `display`, `heading-1`~`heading-3`, `title`, `body-lg`·`body`·`body-sm`, `label`·`label-sm`, `caption`, `overline`, `code`, `numeric`. 새 크기를 만들지 않는다.
- 한글 본문에는 `word-break: keep-all`(`ui-root`가 건다), 제목에는 `text-wrap: balance`. 읽는 글은 `prose-max`(640px)에서 멈춘다. 줄을 맞추는 숫자는 `tabular-nums`.

### 간격·크기·모서리

- 간격은 `space-*`에서 고른다. 요소 사이는 `space-8`~`space-16`, 카드 안쪽은 `space-16`~`space-24`, 절 사이는 `space-24` 이상이다. 원시 px를 새로 만들지 않는다.
- 조작 요소의 높이는 `control-sm`(32px)·`control-md`(40px)·`control-lg`(48px) 셋이다. 손가락으로 누르는 화면의 주 동작은 `control-lg`다.
- 모서리는 크기를 따라 커진다. 체크박스·코드 `radius-xs`(4), 배지·태그·작은 단추 `radius-sm`(6), 단추·입력 칸·행 `radius-md`(8), 카드·표·알림 `radius-lg`(10), 대화상자·떠 있는 패널 `radius-xl`(14), 스위치·아바타·알약 필터 `radius-full`.

### 면과 그림자

- 평소 면은 그림자 없이 `border`로 가른다. 누르지 않는 묶음은 카드로 감싸기보다 절 제목과 구분선으로 나누고, 카드 모양은 눌리는 것에 우선 쓴다. 옆줄 강조(왼쪽 색 막대)는 쓰지 않는다.
- 그림자는 떠 있는 것에만 한 겹이다: 메뉴·툴팁·토스트 `shadow-md`, 대화상자·서랍 `shadow-lg`. 눌리는 카드의 hover만 `shadow-sm`을 더한다.
- 어두운 테마에서는 뜨는 면을 한 단계 밝은 바탕(`surface-raised`)으로 띄운다. 토큰이 이미 그렇게 짜여 있다.
- 겹침 순서는 `z-sticky` < `z-dropdown` < `z-overlay` < `z-modal` < `z-toast` < `z-tooltip`이다.

### 상태 표시(조작 요소)

- hover는 바탕을 한 단계(`surface-hover`), 누름은 두 단계(`surface-pressed`) 바꾼다. 주 단추는 `accent-hover`·`accent-pressed`다. 카드는 바탕 대신 테두리(`border` → `border-strong`)로 알린다.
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
- 움직이는 것은 상태가 바뀐 것뿐이다. 데이터를 읽는 그림(차트·흐름도·표)은 움직이지 않는다. `prefers-reduced-motion: reduce`에서는 전부 끈다(`ui-root`가 건다).
- 나가는 움직임은 `data-state="closing"`으로 건다. 스크립트는 `Armatura.motion.leave(el, done)`으로 그 움직임이 끝난 뒤 요소를 치운다.

### 배치

- 폭 기준은 `bp-sm`(480px)·`bp-md`(768px)·`bp-lg`(1024px)·`bp-xl`(1440px)이다. 기본 스타일은 데스크톱 업무 화면을 먼저 짜고, 고객용 제품은 휴대폰부터 짠다.
- 본문 영역은 `content-max`(1200px)에서 멈춘다. 480px 이하에서 대화상자는 아래에서 올라오는 시트(`ui-overlay--sheet`)가 된다.
- 내용을 접어 숨기지 않는 것이 기본이다. 훑기 좋게 하려면 소제목과 개요 목록을 쓴다.
- 묶음 간격은 요소마다 margin을 주지 않고 부모의 `gap`으로 준다.

## 접근성

- 글자 대비는 두 테마 모두 4.5:1 이상(24px 이상 제목은 3:1), 포커스 링·뜻을 가진 아이콘은 3:1 이상이다.
- **알고 넘어가는 예외:** 입력 칸·선택 상자 테두리(`border-strong`)는 옅게 두어 흰 바탕 위 약 1.5:1이라 WCAG 1.4.11(조작 경계 3:1)에 못 미친다. 대신 모든 입력 칸에 보이는 라벨이 있고, hover에 `border-hover`, 포커스에 `focus-ring`으로 진해진다. 공공·접근성 인증이 필요한 제품은 `border-strong`을 `neutral-400` 이상으로 올린다. 기본 스타일 값은 이 기준으로 검사해 두었다. 값을 바꾸거나 테마를 더하면 같은 쌍을 다시 잰다.
- 누르는 것은 실제 `button`·`a`·`input`으로 만든다. `div`에 클릭을 달아야 하면 `role`, `tabindex="0"`, Enter·Space 처리를 함께 단다.
- 모든 입력 칸에는 보이는 `label`이 있다. 도움말과 오류는 `aria-describedby`로 칸에 잇는다. 화면 낭독기에만 읽힐 글자는 `ui-sr-only`로 단다.
- 대화상자는 `role="dialog" aria-modal="true"`와 `aria-labelledby`를 갖고, 열리면 포커스를 안으로 옮기고 닫히면 연 요소로 돌려준다. Esc로 닫힌다.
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

## 컴포넌트

모두 91개다(맨 앞의 전체 목록 카드 `Catalog` 제외). 묶음은 디자인 시스템 페이지의 분류와 같다.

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
| `SidebarNav` | 앱 왼쪽에 고정되는 내비게이션. |
| `Stepper` | 여러 단계로 된 흐름(가입·결제)에서 지금 어디인지 보여 주는 진행 표시. |
| `TopNav` | 서비스 이름·주요 링크·동작을 가로로 놓은 위쪽 내비게이션 막대다. |

### 동작

| 이름 | 한 줄 |
| --- | --- |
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
| `Skeleton` | 불러오는 동안 자리 모양을 보이는 회색 틀이다. |
| `Spinner` | 독립 스피너. |
| `StatusDot` | 독립된 상태 점. |
| `Tag` | 상태가 아닌 분류를 보이는 테두리 태그와, 목록을 거르는 필터 칩이다. |
| `Toast` | 방금 한 동작의 결과를 잠깐 알리고 사라지는 쪽지다. |

### 겹침

| 이름 | 한 줄 |
| --- | --- |
| `BottomSheet` | 휴대폰 아래에서 올라오는 시트이며, 손잡이로 높이 단계를 바꾸고 끌어 내려 닫는다. |
| `CommandPalette` | ⌘K(Ctrl+K)로 여는 검색 대화상자이며, 페이지 이동과 동작 실행을 키보드만으로 끝내게 한다. |
| `ContextMenu` | 우클릭·메뉴 키·길게 누르기로 포인터 자리에 여는 메뉴이며, 모양과 항목은 `Menu`를 그대로 쓴다. |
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
| `TemplateListDetail` | 목록에서 행을 누르면 오른쪽 서랍에 상세가 열리는 업무 화면 견본이다. |
| `TemplateSettings` | 왼쪽에 설정 분류를 두고 오른쪽에 분류별 내용을 보이는 설정 화면 견본이다. |

### 사람

| 이름 | 한 줄 |
| --- | --- |
| `Avatar` | 사람이나 팀의 얼굴 사진 또는 머리글자를 동그랗게 보이는 표시이며, 겹친 묶음도 있다. |

각 컴포넌트의 마크업은 `components/<이름>/preview.html`이 보여 주고, 언제 쓰고 무엇을 넘기는지는 같은 폴더의 `README.md`가 말한다. 반복 문제의 해법은 `patterns.md`, 표준 문구는 `copy.md`, 다른 프로젝트·아티팩트에서 가져다 쓰는 법은 `USING.md`에 있다.

## 행동(스크립트)

`components/bundle.js`는 프레임워크 없는 스크립트 하나이고, `window.Armatura`를 만든다. 생김새는 CSS만으로 되고, 열고 닫기·키보드·포커스 같은 행동만 이 스크립트가 맡는다.

- 마크업에 `data-ui="<이름>"`을 달면 행동이 자동으로 붙는다. 나중에 들어온 요소에도 붙는다. 여는 단추는 `data-ui-open="<대상 id>"`, 닫는 단추는 `data-ui-close`다.
- 명령형으로도 부른다: `Armatura.dialog.open('id')`, `Armatura.toast.show({ tone: 'success', title: '저장했습니다' })`.
- React·Vue 같은 프레임워크를 쓰면 이 스크립트 대신 그 프레임워크의 접근성 라이브러리(Radix 등)를 쓰고, 클래스와 토큰만 가져가도 된다. 뼈대는 클래스와 토큰이고, 스크립트는 기본 살이다.
- 새 행동은 `Armatura.register('<이름>', el => { … return cleanup })`로 더한다.
