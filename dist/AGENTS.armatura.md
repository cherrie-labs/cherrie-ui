# Armatura 규칙 요약

<!-- 손으로 고치지 않는다. Armatura 원본의 USING.md·docs/ 에서 만든 요약이다. 원본 CHANGELOG.md 2026-12-11 절까지. -->

이 프로젝트의 화면은 Armatura의 토큰과 `cherrie-` 부품으로 짠다. 아래는 원본의 `USING.md` 절과 「간격」「상태 색」 절은 그대로, 나머지 `docs/` 규칙 절은 항목마다 첫 문장(짧거나 예외를 말하면 둘째 문장까지)만 옮긴 것이다.

`<Armatura 원본>/`로 시작하는 경로와 글 속의 `docs/foundations/type.md` 「글자」 같은 문서 이름은 이 프로젝트가 아니라 Armatura 원본 저장소를 가리킨다. 규칙 전문과 부품마다의 마크업은 원본에서 읽는다.

## 먼저 읽을 것

원천: `USING.md` 「먼저 읽을 것」

1. `<Armatura 원본>/docs/principles.md`(뼈대와 살, 문구, 조립, 사람이 짠 화면처럼)와 `<Armatura 원본>/docs/foundations/`의 아홉 파일(색·상태, 글자, 간격과 밀도, 모서리, 그림자, 움직임, 아이콘, 레이아웃, 접근성) — 규칙 전부. 화면을 만들기 전에 끝까지 읽는다. 컴포넌트 목록은 `<Armatura 원본>/dist/components.json`이다.
2. 쓸 컴포넌트마다 `<Armatura 원본>/components/<이름>/README.md`(언제 쓰나·마크업·행동·움직임·하지 말 것)와 `preview.html`(그대로 옮겨 쓸 수 있는 마크업 예시). 저장소 없이 공개 주소만 읽을 때는 그 부품의 짝 문서를 연다. 짝 문서는 문서 사이트 폴더(`<Armatura 원본>/examples/sample-site/system/`)의 `agents/components/<이름>.md`이고, 템플릿은 `agents/templates/<이름>.md`다. README·예시 마크업·불러올 파일·끝나면 확인할 것이 한 파일에 있고, 문서 사이트 주소를 짝 문서 주소로 바꾸는 규칙은 `<Armatura 원본>/AGENTS.md`에 있다.
3. 화면 견본 `<Armatura 원본>/components/Template*/` — 목록→상세, 설정, 폼, 로그인, 오류, 첫 사용 빈 화면. 새 화면은 템플릿 쪽(`<Armatura 원본>/examples/sample-site/system/templates.html`, 분류 탭과 큰 썸네일)에서 가장 가까운 견본을 골라 그 `preview.html`을 복사해 시작한다. 문서 사이트는 `<Armatura 원본>/examples/sample-site/index.html`(개요로 넘긴다)에서 시작하고, 부품을 붙인 사이트들은 위 막대 「샘플」(`<Armatura 원본>/examples/sample-site/system/samples.html`)에 있다.
4. `<Armatura 원본>/patterns.md`(갱신되는 목록 같은 반복 문제의 해법)와 `<Armatura 원본>/copy.md`(표준 문구).
5. `<Armatura 원본>/docs/layout.md` — 배치 구조. 화면의 큰 칸은 영역 틀(`Frame`)과 폭 선(`Lines`)으로 짜고, 조립 예시 아홉 개(`<Armatura 원본>/examples/layouts/`) 가운데 가장 가까운 것을 복사해 시작한다. 「새 배치를 만드는 법」이 순서를 적는다.

## 프로젝트에 넣을 때

원천: `USING.md` 「3. 프로젝트에 넣는다」

| 프로젝트 | 넣는 법 |
| --- | --- |
| 정적 HTML·서버 템플릿 | `armatura.css`·`armatura.js`를 `vendor/armatura/`에 두고 불러온다. 마크업은 `preview.html`에서 옮긴다. |
| React·Vue·Svelte | CSS는 그대로 불러오고, 컴포넌트는 그 프레임워크로 다시 짜되 **클래스 이름·속성(`aria-*`, `data-*`)은 미리보기 마크업 그대로** 쓴다. 열고 닫기·포커스 같은 행동은 `armatura.js`를 쓰거나, 그 프레임워크의 접근성 라이브러리(Radix 등)로 대신한다. 아이콘은 `@phosphor-icons/react`·`@phosphor-icons/vue`(이름이 같다). |
| claude.ai 아티팩트 | 아래 「아티팩트에서」. |

공통 규칙:
- 바깥 요소(대개 `body`)에 `class="cherrie-root"`, 제품 CSS 맨 앞에 `@layer cherrie, product;`. 제품 스타일은 `@layer product { … }` 안에 쓴다.
- 부품 CSS와 `<Armatura 원본>/tokens.css`를 같은 때 원본에서 함께 복사한다. 부품 CSS는 같은 원본의 `<Armatura 원본>/tokens.css`가 선언하는 역할 토큰(`--cherrie-gap-block`·`--cherrie-row-h` 등)을 읽고 폴백 값을 적지 않는다. 한쪽만 새로 가져오면 없는 변수를 읽은 간격이 0이 된다. `armatura.css`는 둘을 이미 한 파일에 담았다. 가져간 시점은 판(`v0.1.<N>`)과 `<Armatura 원본>/CHANGELOG.md` 맨 위 절의 날짜로 적는다.
- 복사해 온 `armatura.css`·`armatura.js`는 고치지 않는다. 바꿀 것은 제품 층에서 덮어쓴다. 파일 첫 줄에 원본 커밋을 적어 둔다(`/* Armatura @<git sha> */`).
- 견본 테마(`<Armatura 원본>/themes/<id>.css`)는 `armatura.css` 뒤에 불러온다. 합본의 토큰이 층 밖 맨 위에 있어 앞에 둔 테마는 진다. `<Armatura 원본>/tokens.css`·`bundle.css`를 따로 쓰면 그 사이에 둔다(`<Armatura 원본>/themes/README.md` 「쓰는 법」).
- 제품에만 있는 컴포넌트는 `cherrie-` 대신 제품 접두(`app-`)를 쓰고, 값은 Armatura 토큰(`var(--cherrie-surface)` 등)에서만 가져온다. 새 색·px를 만들지 않는다.
- 아이콘은 Phosphor 한 벌. 손으로 그리지 않는다.
- 글꼴은 링크 두 개로 불러온다. 본문·제목은 Pretendard(쓰는 글자만 받는 분할판), 코드는 IBM Plex Mono:
  `https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css` 와 `https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap`
  Pretendard는 jsDelivr의 npm 경로(`/npm/pretendard@1.3.9/…`)로 부른다. claude.ai 아티팩트의 CSP(불러올 수 있는 주소 목록)가 이 경로를 허용하고, GitHub 경로(`/gh/…`)는 막는다. 저장소의 샘플·미리보기도 모두 이 주소를 쓴다.

## 밀도와 폭

원천: `USING.md` 「4. 밀도와 폭을 고른다」

사이트 하나에 밀도 하나다. 사이트 성격으로 단계를 고른다. 값은 `<Armatura 원본>/docs/foundations/space.md` 「밀도」와 문서 사이트의 「간격과 밀도」 쪽(`foundations-space.html`)에 있다.

| 사이트 성격 | 단계 | 샘플(`<Armatura 원본>/examples/sample-site/`) |
| --- | --- | --- |
| 행 수십~수백 개를 훑고 고치는 업무 화면(주문·재고 관리, 이슈 목록, 관리 콘솔) | `compact` | `commerce`·`workspace` |
| 찾아 읽고 조금 조작하는 화면(문서, 소비자 앱, 설정) | `regular`(기본값) | `docs`·`store`·`community`·`booking`·`finance`·`system` |
| 처음부터 끝까지 읽거나 한 가지를 결정하는 화면(읽는 글, 랜딩) | `spacious` | `blog`·`landing` |

1. 고른 단계를 `<html data-density="…">`로 단다. `regular`도 적는다. 속성이 없으면 정적 검사(`<Armatura 원본>/scripts/check_spacing.py`)가 경고한다.
2. 쪽 본문을 `<main class="cherrie-page">`로 감싼다. `AppShell` 안에서는 `cherrie-app-shell__main` 안의 `<div class="cherrie-page">`다.
3. 글 쪽은 쪽 틀에 `data-frame="read"`를 단다. 랜딩 띠 쪽은 `data-frame="bands"`다. 목록·설정 쪽은 달지 않는다.
4. 사이트 전체가 읽는 글이면 `<html>`에 `data-width="read"`를 더 단다. 본문 폭이 `read-max`로 줄어든다.
5. 열이 7개 이상인 업무 목록 쪽은 그 쪽 틀에 `data-width="full"`을 단다.
6. `spacious` 쪽 안의 폼·표·가격 견줌표는 테두리나 바탕이 있는 상자에 `data-density="regular"`를 단다.

`compact` 사이트에서는 `cherrie-btn--sm`·`cherrie-table--compact`를 적지 않는다. 행과 밀도가 조작 요소 크기를 정한다. 쪽 틀과 겉 틀(`AppShell`·`TopNav --full` + `cherrie-page-shell`·`TopNav`)의 조합은 문서 사이트의 「레이아웃」 쪽(`foundations-layout.html`)에 있다.

## 화면을 짤 때

원천: `USING.md` 「5. 화면을 짠다」

- 바깥은 영역 틀 `Frame`(`cherrie-frame`, 머리·탐색·목록·본문·옆 칸·아래 줄)과 폭 선 `Lines`(`cherrie-lines`)로, 화면 안은 `Stack`·`Grid`·`Section`으로 배치한다. 요소마다 margin을 주지 않는다. 기존 화면의 `AppShell`·`Container`는 옮기기 단계(`<Armatura 원본>/docs/layout.md`)가 끝날 때까지 그대로 쓴다.
- 상태는 `Badge`(상태)와 `Tag`(분류)를 섞지 않는다. 빈 자리·불러오는 중·오류는 `EmptyState`·`Skeleton`으로.
- 제품 CSS에서 글자 크기·줄 높이를 직접 쓰지 않는다(`font: 13px/20px …` 금지). `font: var(--cherrie-type-body-sm)` 또는 `font-size: var(--cherrie-type-body-sm-size); line-height: var(--cherrie-type-body-sm-line)`로 쓴다. 변수는 스타일마다 `--cherrie-type-<이름>`(축약)·`-size`·`-line`·`-weight`와, 자간이 있는 `display-lg`·`display`·`heading-1`~`3`·`stat`의 `-tracking`이다. `font` 축약은 자간을 건드리지 않으니 `letter-spacing: var(--cherrie-type-heading-2-tracking)`을 따로 쓴다. 크기와 줄 높이를 서로 다른 스타일에서 섞지 않는다. 목록은 `<Armatura 원본>/docs/foundations/type.md` 「글자」.
- 문구는 `<Armatura 원본>/docs/principles.md` 「내용 원칙」과 `<Armatura 원본>/copy.md`를 따른다. 날짜·숫자는 `Cherrie.format`으로 만든다.
- 쪽 여백은 `--cherrie-page-gutter` 하나로 맞춘다. 640px 미만에서 표 감싸개(`cherrie-table-wrap`)·카드 목록(`cherrie-list--card`)·한 면 요약 묶음(`cherrie-stat-group--joined`)·테두리 알림(`cherrie-alert--outline`)은 바깥 상자를 버리고 화면 끝까지 붙는다. 이것이 기본값이다. 부품은 `--cherrie-page-gutter`만큼 음수 여백을 써서 화면 끝에 닿고, 행 글자는 쪽 제목과 같은 선에서 시작한다. `--cherrie-page-gutter`는 밀도 역할이라 `<html data-density>`가 값을 정한다(768px 이상 `compact` 24 · `regular`·`spacious` 32, 미만 16). 쪽 본문은 쪽 틀 `<main class="cherrie-page">`로 감싼다. 쪽 틀이 이 값으로 좌우 여백을 주고 위·아래 여백(`page-pad-top`·`page-pad-bottom`)과 덩어리 사이(`gap-section`)도 준다(`<Armatura 원본>/components/Page`). 제품 CSS에서 `--cherrie-page-gutter`를 다시 선언하지 않는다. 여백을 바꾸려면 사이트 밀도를 고른다. 카드·대화상자·서랍·시트·팝오버 안은 붙지 않는다. 상자를 남겨야 하는 자리에는 그 요소나 조상에 `data-bleed="off"`를 단다. 넘쳐서 끝까지 밀리는 쪽 안 분할 선택(`cherrie-segmented`)도 이 표시를 따른다.
- 끝나면 두 테마(`data-theme="light"`·`"dark"`)와 휴대폰 폭(390px)에서 한 번씩 본다.

## 간격

원천: `docs/foundations/space.md` 「간격 — 그릇이 정한다」

- 간격은 원시 값(`space-*`)이 아니라 역할 토큰에서 고른다. 역할은 요소가 어느 그릇 안에 있느냐로 정해진다. 항목 안 낱말과 아이콘 사이는 `space-4`, 한 항목의 두 줄 사이 `gap-tight`, 줄 안 `gap-item`, 상자 안 `gap-group`, 절 안 `gap-block`, 쪽 안 `gap-section`이다.
- **묶음 안은 가깝게, 묶음 사이는 멀게.** 절 안 덩어리 사이(`gap-block`)와 쪽 안 덩어리 사이(`gap-section`)는 모든 밀도와 모든 폭에서 1:2다. 두 값이 비슷하면 모든 것이 고르게 떠서 답답해 보인다. 그래서 절 제목 아래(`gap-block`)는 절 위(`gap-section`)보다 좁다.
- 한 그릇 안의 형제 사이는 한 값이다. 요소마다 margin을 주지 않고 부모의 `gap`으로 준다. 쪽의 위·아래·좌우 여백과 큰 덩어리 사이는 쪽 틀(`cherrie-page`)이 준다(`Page`).
- 카드·타일 안쪽은 `pad-box-block`·`pad-box-inline`, 표·목록 행의 위아래는 `pad-row-block`이다. 행의 첫 칸 왼쪽과 끝 칸 오른쪽은 `pad-box-inline`이라 카드 안 글자와 표 안 글자가 같은 선에서 시작한다.
- 부품 안쪽의 고정 치수(배지 안쪽, 메뉴 항목 높이)만 `space-*`를 직접 쓴다. 화면을 조립하는 CSS는 `space-16` 이상을 직접 쓰지 않는다. `<Armatura 원본>/scripts/check_spacing.py`가 샘플 사이트에서 이 자리를 센다.

## 상태 색

원천: `docs/foundations/color.md` 「상태 색 — 색 하나에 뜻 하나」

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

## 글자

원천: `docs/foundations/type.md` 「글자」 · 항목마다 첫 문장

- 세 역할이다. 제목·큰 숫자는 `font-display`(`display-lg`, `display`, `heading-*`), 본문은 `font-sans`(Pretendard), 코드는 `font-mono`(IBM Plex Mono, `code`)다.
- **제목 굵기는 크기로 정한다.** 20px 이상 제목은 700, 15~17px 제목과 요약 숫자는 600, 라벨·캡션은 500, 본문은 400이다.
- 스타일은 아래 표에서 고른다. 새 크기는 밀도 역할 표(`<Armatura 원본>/tokens.json`의 `density.roles`)에 그 크기가 들어갈 자리가 있을 때만 더한다.

  | 스타일 | 크기/줄 높이 | 굵기 | 좁은 폭 | 쓰는 곳 |
  | --- | --- | --- | --- | --- |
  | `display-lg` | 56/64 | 700 | 31/38(`display`의 좁은 폭 값과 같다) | 랜딩 첫 제목. 한 화면에 하나 |
  | `display` | 36/44 | 700 | 31/38 | 답 숫자를 담은 화면 제목(「오늘 출고할 주문 9건」) |
  | `heading-1` | 26/32 | 700 | 24/32 | 화면 제목 h1, 상품 이름 |
  | `heading-2` | 20/28 | 700 | 18/26 600, 자간 -0.01em | 대화상자·서랍·시트 제목, 랜딩 절 제목 |
  | `heading-3` | 16/24 | 600 | 17/24 | 카드 제목, 상단 막대 제목 |
  | `title` | 15/24 | 600 | 15/24 그대로 | 입력 칸 글자, 체크·스위치 라벨, 큰 단추, 목록 상자 항목 |
  | `section-title` | 15/24 | 600 | 17/24 | 절 제목(`cherrie-section__title`), 차트 제목, 알림 제목 |
  | `title-lg` | 17/24 | 600 | 그대로 | 밀도 역할용. `regular`의 절 제목·읽는 글 h3, `spacious`의 카드 제목 |
  | `stat` | `clamp(20px, 13cqi, 28px)`/1.2 | 600 | 같은 식(390px 2열에서 20) | 요약 타일 숫자. `tabular-nums` |
  | `body-xl` | 17/28 | 400 | 그대로 | 밀도 역할용. `spacious`의 읽는 글과 쪽 머리 설명 |
  | `body-lg` | 16/26 | 400 | 그대로 | 읽는 글, 랜딩 소개 문단 |
  | `body` | 14/22 | 400 | 16/24 | 기본 본문 |
  | `body-sm` | 13/20 | 400 | 14/20 | 표 칸, 도움말, 도구 줄 컨트롤 글자, 쌓인 행 메타 줄 |
  | `label` | 14/20 | 500 | 그대로 | 단추·탭·입력 칸 이름 |
  | `label-sm` | 12/16 | 600 | 그대로 | 작은 단추, 사진 위 배지 |
  | `caption`·`overline` | 12/16 | 500 | 그대로 | 시각·메타, 요약 타일 라벨 |
  | `code` | 12.5/18 | 400 | 그대로 | 코드(IBM Plex Mono) |
  | `numeric` | 13/20 | 500 | 그대로 | 자릿수를 맞추는 숫자 |

- **요약 숫자는 제목보다 한 단계 가볍다.** `stat`은 600이고 상한 28px이다.
- **좁은 폭에서 절 제목은 본문보다 크다.** 640px 미만에서 본문이 16px로 커지므로 `section-title`·`cherrie-heading--3`·카드 제목은 17/24, 절·서랍 안 소제목은 16/24 600이다.
- 제품 CSS 는 글자 크기·줄 높이를 숫자로 쓰지 않고 변수로 쓴다.
- **좁은 화면(640px 미만)에서는 본문 두 단계와 절 제목(`section-title`)이 커지고, 큰 제목 넷의 값이 바뀐다.** `body`가 14/22에서 16/24로, `body-sm`이 13/20에서 14/20으로, `section-title`이 15/24에서 17/24로 바뀐다.
- 마크업에서 스타일을 통째로 입히는 클래스는 `cherrie-type-display`, `cherrie-type-heading-1`, `cherrie-type-body`, `cherrie-type-label`, `cherrie-type-code` …처럼 `cherrie-type-` 접두가 붙고 `@layer cherrie` 안에 있다.
- `hidden` 속성은 부품이 `display`를 정해 둔 곳(`cherrie-alert`·`cherrie-card`·`cherrie-btn`·`cherrie-stack` …)에서도 늘 감춘다(`00-base`의 전역 규칙, 층 안 `!important`).
- 한글 본문에는 `word-break: keep-all`(`cherrie-root`가 건다), 제목에는 `text-wrap: balance`.
- **줄바꿈 단위.** 한 덩어리로 읽는 값은 줄 사이에서 갈라지지 않는다.
- 읽는 글의 폭은 본문 칸이 정한다. 글 묶음(`cherrie-prose`·`cherrie-text--prose`·쪽 머리 설명)은 자기 최대 폭을 두지 않고 놓인 칸 끝까지 간다.

## 문구

원천: `docs/principles.md` 「내용 원칙」 · 항목마다 첫 문장

- 화면 문구는 한 제품 안에서 한 말투로 통일한다. 고객이 보는 화면은 합니다체(「저장했습니다」), 내부 도구는 한다체(「막힌 항목이 없다」)가 기본값이다.
- 단추 글자는 무슨 일이 일어나는지 동사로 쓴다: 「저장」「초대 보내기」.
- 오류 문구는 무엇이 잘못됐고 어떻게 고치는지를 한 문장씩 쓴다: 「비밀번호가 맞지 않습니다. 대소문자를 확인해 주세요.」 사과나 「알 수 없는 오류」로 끝내지 않는다.
- 사람이 아는 이름으로 부른다. 「웹훅 설정」 대신 「알림 받을 곳」.
- 빈 상태는 무엇이 비었는지와 첫 동작을 쓴다: 「아직 프로젝트가 없습니다」 + 「새 프로젝트」 단추.
- 빈 상태·오류 화면도 쪽 머리는 정상 화면과 같다. 목록 자리에만 빈 상태·오류를 넣고, 쪽 제목을 상태 문장으로 바꾸거나 쪽 머리를 지우지 않는다(`<Armatura 원본>/patterns.md` 「빈·불러오는 중·오류 세 상태 고르기」).
- 숫자는 손으로 적지 않고 화면 코드가 데이터에서 센다. 천 단위 쉼표(`1,284`), 단위는 붙여 쓴다(`10MB`, `3분 전`).
- 이름 뒤 조사는 `Cherrie.format.particle(이름, "은/는")`으로 받침에 맞춰 고른다.
- 날짜·시각은 한 제품 안에서 한 꼴로 통일하고, 한 함수에서 만든다.
- 제품 이름은 공식 표기 그대로 쓴다(GitHub, Slack).

## 조립

원천: `docs/principles.md` 「조립 원칙」 · 항목마다 첫 문장

- **기본값만으로 맞는다.** 부품을 어디에 붙여도 덮어쓰기 없이 높이·간격·글자 위계가 맞아야 한다.
- **같은 역할은 같은 값이다.** 같은 관계의 요소 사이 간격은 같은 단계, 같은 역할의 글자는 같은 크기와 굵기다.
- **어려운 내용에서 깨지지 않는다.** 긴 이름, 0건, 수천 건, 오류, 390px 폭, 어두운 테마에서도 잘리거나 넘치거나 겹치지 않아야 한다.

## 사람이 짠 화면처럼

원천: `docs/principles.md` 「사람이 짠 화면처럼」 · 항목마다 첫 문장

**위계와 강조**

- 제목 하나로 말한다. 제목 위의 작은 라벨(`overline`)은 제목에 없는 정보(날짜, 분류)가 있을 때만 쓰고, 제목을 되풀이하지 않는다.
- 강조는 크기와 굵기의 위계로 한다. 제목 속 한 단어만 기울이거나 다른 색으로 칠하지 않는다.
- 글자 크기는 정해진 단계(`type`)에서 고른다. 제목이 본문의 네 배를 넘는 것은 첫 화면의 결과 숫자나 이름 하나뿐이다.
- 첫 화면에는 시선을 받을 것 하나(큰 숫자, 그림, 제목)에 힘을 준다.

**묶음과 배치**

- 모든 내용을 카드에 담지 않는다. 구역은 제목, 여백, 구분선으로 나눈다.
- 구역에 01·02·03 번호를 붙이지 않는다. 번호는 실제 순서가 있는 절차(`cherrie-stepper`, 설치 단계)에만 쓴다.
- 구역 제목은 왼쪽 정렬이 기본이다. 가운데 정렬은 첫 화면 한 구역이나 빈 상태처럼 홀로 선 블록에만 쓴다.
- 똑같은 크기의 카드 세 개를 가로로 나란히 두는 배치를 습관으로 쓰지 않는다.
- 장식으로 기울이지 않는다. 카드, 휴대폰 목업, 스티커를 비스듬히 놓는 것은 기울임에 뜻이 있을 때만 쓴다.

**장식과 기호**

- 단추와 링크 끝에 `→`·`↗`를 붙이지 않는다. 동사로 된 단추 글자로 충분하다.
- 독자가 쓰지 않는 기술 수치(상태 표시, 버전 번호, 좌표)를 장식으로 붙이지 않는다.
- 곳곳에 작은 보조 문구를 달지 않는다. 보조 문구 없이 읽히게 본문을 고친다.
- 보라·파랑 그라데이션 배경, 네온 강조색, 카드 왼쪽의 색 막대, 아이콘 대신 쓴 이모지를 쓰지 않는다.

**내용**

- 제목은 무엇을 주는지 한 문장으로 쓴다. 「빠르게. 쉽게. 함께.」처럼 짧은 구절을 늘어놓은 슬로건으로 쓰지 않는다.
- 혜택만 말하고 멈추지 않는다. 어떻게, 얼마나, 무엇으로 증명되는지까지 쓴다.
- 지어낸 후기, 실적 숫자, 인증, 고객 로고를 넣지 않는다.

**취향**

- 주제에서 출발한다. 색, 사진, 글꼴 변형은 그 제품의 세계에서 가져온다.
- 대담함보다 마감이 먼저다. 눌림, 포커스, 꺼짐, 빈 상태, 오류, 바닥글까지 빈 데 없이 채운 화면이 반쯤 만든 대담한 화면을 이긴다.

## 접근성

원천: `docs/foundations/accessibility.md` 「접근성」 · 항목마다 첫 문장

- 글자 대비는 두 테마 모두 4.5:1 이상(24px 이상 제목은 3:1), 포커스 링·뜻을 가진 아이콘은 3:1 이상이다.
- 체크박스·라디오·스위치·슬라이더 손잡이의 꺼진 윤곽은 `check-border`이고, 두 테마의 모든 바탕(`bg`·`bg-side`·`surface`·`surface-raised`·`surface-sunken`) 위 3:1 이상이다(WCAG 1.4.11).
- 입력 칸·선택 상자·보조 단추의 평소 테두리(`control-border`)는 3:1 이 되지 않는다. 사용자 결정에 따른 예외다(`<Armatura 원본>/docs/decisions.md` 「조작 요소 테두리를 3:1 로 두지 않는다」).
- 고대비 모드(`forced-colors: active`)를 지원한다.
- 손가락 화면(`pointer: coarse`)과 640px 미만 화면에서 기본 단추·입력 칸과 작은 컨트롤(`--sm` 단추·입력 칸·선택 상자, 분할 선택, 도구 줄·쪽 넘김 안 컨트롤)은 44px이다.
- **정보를 `title` 말풍선에만 두지 않는다.** 마우스를 올려야 보이는 OS 기본 말풍선은 휴대폰에서 볼 길이 없다.
- 움직임 줄이기(`prefers-reduced-motion: reduce`)에서는 투명도·색 변화만 남는다(「움직임」).
- 누르는 것은 실제 `button`·`a`·`input`으로 만든다.
- 모든 입력 칸에는 보이는 `label`이 있다. 도움말과 오류는 `aria-describedby`로 칸에 잇는다.
- 대화상자·서랍·시트는 `<dialog>`를 `showModal()`로 열고 `aria-labelledby`(또는 `aria-label`)를 `<dialog>`에 단다.
- 토스트 영역은 `role="status"`(오류는 `role="alert"`)라 화면 낭독기가 읽는다.

## 아이콘

원천: `docs/foundations/icons.md` 「아이콘」 · 항목마다 첫 문장

- 아이콘은 [Phosphor](https://phosphoricons.com)(MIT) 한 벌만 쓴다.
- 마크업은 `<i class="cherrie-icon" data-icon="trash"></i>`다.
- 굵기는 `regular`가 기본이다. 선택·켜짐 상태(선택된 내비 항목 등)는 `data-weight="fill"`(글자·정렬 아이콘은 채우면 속이 찬 네모가 되므로 제외), 16px 이하에서 가늘어 보이면 `bold`.
- 색은 글자색을 따르고(`fill: currentColor`), 상태 아이콘만 상태의 진한 색을 쓴다.
- 크기는 `icon-sm`(16px)·`icon-md`(20px)·`icon-lg`(24px) 셋이다. 바깥으로 나가는 링크는 아이콘 대신 끝에 ↗를 붙인다.
- 다른 스택에서는 같은 아이콘을 공식 패키지로 쓴다: React `@phosphor-icons/react`, Vue `@phosphor-icons/vue`.
- 체크박스의 체크 선, 단계 표시의 체크, 스피너, 표의 정렬 표시는 아이콘이 아니라 컴포넌트가 그리는 표식이다.
- 글자 없는 아이콘 단추(`cherrie-btn--icon`)에는 `aria-label`을 달고 툴팁으로 이름을 보인다.
- 로고와 마스코트는 뼈대에 없다. 제품이 자기 파일로 넣는다.

## 하지 말 것

원천: `USING.md` 「하지 말 것」

- 원본 저장소의 파일을 다른 프로젝트 요청 때문에 고치지 않는다. 원본에 넣을 만한 개선이면 그 사실을 사용자에게 알리고 원본에서 따로 작업한다.
- 클래스 이름을 바꾸거나 다른 디자인 시스템(shadcn 기본 테마, Material 등)의 생김새와 섞지 않는다.
- 미리보기 마크업의 접근성 속성을 빼고 옮기지 않는다.

## 원본과 브라우저 하한

원천: `USING.md` 첫 절 앞 목록

- 원본: https://github.com/yjun1806/armatura (공개). 이 문서는 원본을 내려받은 폴더를 「원본을 받은 폴더」라 부른다.
- 둘러보기: 문서 사이트 https://yjun1806.github.io/armatura/examples/sample-site/system/ (컴포넌트·템플릿을 눌러 볼 수 있다)
- 브라우저 기준선: 각 브라우저의 최신 판, Safari 26 이다. CSS가 `popover`·`@starting-style`·anchor positioning 을 쓰고, JS는 ES2022 문법이다(`<Armatura 원본>/docs/platform.md` 「브라우저와 플랫폼 기능」). 복사해 가는 프로젝트가 더 낮은 브라우저를 지원해야 하면 그 프로젝트에서 따로 바꾼다.

## 검사

원본의 간격 정적 검사를 이 프로젝트 폴더에 돌린다. 판정은 아래 일곱이고, 다른 폴더를 볼 때는 모두 경고다. `--strict`를 붙이면 경고가 하나라도 있을 때 종료 코드 1이다. 읽는 파일과 꼴, 밀도를 찾는 법은 원본 `USING.md` 「내 코드가 규칙을 지키나」에 있다.

```bash
python3 <Armatura 원본>/scripts/check_spacing.py --root <화면 코드 폴더> --verbose
```

- **밀도 속성** — 사이트의 `<html>`에 `data-density`가 없거나 값이 `compact`·`regular`·`spacious` 밖이다
- **원시 간격** — `gap`·`padding`·`margin`에 px 숫자가 있다. 0, ±1px(선 겹침), 44·48·56px(누를 영역)는 뺀다
- **역할 건너뛰기** — `gap`·`padding`·`margin`이 `--cherrie-space-16` 이상을 직접 읽는다. 줄에 `/* spacing: 이유 */`가 있으면 뺀다
- **숫자 변형** — 마크업이 `cherrie-stack--16` 이상, `cherrie-grid--gap-16` 이상을 쓴다. `cherrie-cluster`의 숫자 변형은 뺀다 — 글자 단추·글자 링크 줄은 밀도와 관계없이 16이라 `cherrie-cluster--16`을 쓴다
- **역할 토큰 덮기** — CSS·`style` 속성·`setProperty`가 밀도 역할(`<Armatura 원본>/tokens.json`의 `density.roles`)과 `measure`·`content-max`를 다시 선언한다
- **작은 변형** — `compact` 사이트의 마크업에 `cherrie-btn--sm`·`cherrie-table--compact`·`cherrie-card--compact`가 있다
- **옛 쪽 여백** — 쪽 틀(`cherrie-page`) 이전의 이름 `--cherrie-page-bottom`을 선언한다. 쪽 틀로 옮긴 뒤 지울 선언이다
