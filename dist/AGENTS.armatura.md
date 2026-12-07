# Armatura 규칙 요약

<!-- 손으로 고치지 않는다. Armatura 원본의 scripts/build_rules.py 가 README.md·USING.md 에서 만든다. 원본 판 3. -->

이 프로젝트의 화면은 Armatura 판 3의 토큰과 `ui-` 부품으로 짠다. 아래는 원본의 `USING.md` 절은 그대로, `README.md` 원칙 절은 항목마다 첫 문장만 옮긴 것이다. 규칙 전문과 부품마다의 마크업은 원본 저장소에서 읽는다.

- 원본: https://github.com/yjun1806/armatura (비공개) · 로컬 `~/Documents/projects/armatura`
- 둘러보기: 디자인 시스템 페이지 https://claude.ai/artifact/6L1xX31NxuPSCBpfvx3yZb (컴포넌트를 눌러 볼 수 있다)
- 브라우저 하한: Chrome 105·Safari 16·Firefox 121 이상. CSS가 `:has()`·`@container`를 쓰고, JS는 그에 맞춰 ES2022 문법이다. 복사해 가는 프로젝트가 더 낮은 브라우저를 지원해야 하면 그 프로젝트에서 따로 바꾼다.

## 먼저 읽을 것

원천: `USING.md` 「먼저 읽을 것」

1. `README.md` — 규칙 전부(뼈대와 살, 문구, 색·상태, 글자, 간격, 움직임, 접근성, 아이콘, 컴포넌트 목록). 화면을 만들기 전에 끝까지 읽는다.
2. 쓸 컴포넌트마다 `components/<이름>/README.md`(언제 쓰나·마크업·행동·움직임·하지 말 것)와 `preview.html`(그대로 옮겨 쓸 수 있는 마크업 예시).
3. 화면 견본 `components/Template*/` — 목록→상세, 설정, 폼, 로그인, 오류, 첫 사용 빈 화면. 새 화면은 가장 가까운 견본에서 시작한다.
4. `patterns.md`(갱신되는 목록 같은 반복 문제의 해법)와 `copy.md`(표준 문구).

## 프로젝트에 넣을 때

원천: `USING.md` 「3. 프로젝트에 넣는다」

- 바깥 요소(대개 `body`)에 `class="ui-root"`, 제품 CSS 맨 앞에 `@layer armatura, product;`. 제품 스타일은 `@layer product { … }` 안에 쓴다.
- 부품 CSS와 `tokens.css`를 같은 판으로 복사한다. 부품 CSS는 그 판의 `tokens.css`가 선언하는 역할 토큰(`--gap-block`·`--row-h` 등)을 읽고 폴백 값을 적지 않는다. 한쪽만 새 판으로 바꾸면 없는 변수를 읽은 간격이 0이 된다. `armatura.css`는 둘을 이미 한 파일에 담았다. 판 번호는 `tokens.json`의 `version`이다.
- 복사해 온 `armatura.css`·`armatura.js`는 고치지 않는다. 바꿀 것은 제품 층에서 덮어쓴다. 파일 첫 줄에 원본 커밋을 적어 둔다(`/* Armatura @<git sha> */`).
- 제품에만 있는 컴포넌트는 `ui-` 대신 제품 접두(`app-`)를 쓰고, 값은 Armatura 토큰(`var(--surface)` 등)에서만 가져온다. 새 색·px를 만들지 않는다.
- 아이콘은 Phosphor 한 벌. 손으로 그리지 않는다.
- 글꼴은 링크 두 개로 불러온다. 본문·제목은 Pretendard(쓰는 글자만 받는 분할판), 코드는 IBM Plex Mono:
  `https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css` 와 `https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap`
  Pretendard는 jsDelivr의 npm 경로(`/npm/pretendard@1.3.9/…`)로 부른다. claude.ai 아티팩트의 CSP(불러올 수 있는 주소 목록)가 이 경로를 허용하고, GitHub 경로(`/gh/…`)는 막는다. 저장소의 샘플·미리보기도 모두 이 주소를 쓴다.

## 밀도와 폭

원천: `USING.md` 「4. 밀도와 폭을 고른다」

사이트 하나에 밀도 하나다. 사이트 성격으로 단계를 고른다. 값은 README 「밀도」와 디자인 시스템 문서의 「간격과 밀도」 쪽에 있다.

| 사이트 성격 | 단계 | 샘플(`examples/sample-site/`) |
| --- | --- | --- |
| 행 수십~수백 개를 훑고 고치는 업무 화면(주문·재고 관리, 이슈 목록, 관리 콘솔) | `compact` | `commerce`·`workspace` |
| 찾아 읽고 조금 조작하는 화면(문서, 소비자 앱, 설정) | `regular`(기본값) | `docs`·`store`·`community`·`booking`·`finance`·`system` |
| 처음부터 끝까지 읽거나 한 가지를 결정하는 화면(읽는 글, 랜딩) | `spacious` | `blog`·`landing` |

1. 고른 단계를 `<html data-density="…">`로 단다. `regular`도 적는다. 속성이 없으면 정적 검사(`scripts/check_spacing.py`)가 경고한다.
2. 쪽 본문을 `<main class="ui-page">`로 감싼다. `AppShell` 안에서는 `ui-app-shell__main` 안의 `<div class="ui-page">`다.
3. 글 쪽은 쪽 틀에 `data-frame="read"`를 단다. 랜딩 띠 쪽은 `data-frame="bands"`다. 목록·설정 쪽은 달지 않는다.
4. 사이트 전체가 읽는 글이면 `<html>`에 `data-width="read"`를 더 단다. 본문 폭이 `read-max`로 줄어든다.
5. 열이 7개 이상인 업무 목록 쪽은 그 쪽 틀에 `data-width="full"`을 단다.
6. `spacious` 쪽 안의 폼·표·가격 견줌표는 테두리나 바탕이 있는 상자에 `data-density="regular"`를 단다.

`compact` 사이트에서는 `ui-btn--sm`·`ui-table--compact`를 적지 않는다. 행과 밀도가 조작 요소 크기를 정한다. 쪽 틀과 겉 틀(`AppShell`·`TopNav --full` + `ui-page-shell`·`TopNav`)의 조합은 디자인 시스템 문서의 「레이아웃」 쪽에 있다.

## 화면을 짤 때

원천: `USING.md` 「5. 화면을 짠다」

- 바깥은 `AppShell`(사이드바·상단 막대·본문), 화면 안은 `Container`·`Stack`·`Grid`·`Section`으로 배치한다. 요소마다 margin을 주지 않는다.
- 상태는 `Badge`(상태)와 `Tag`(분류)를 섞지 않는다. 빈 자리·불러오는 중·오류는 `EmptyState`·`Skeleton`으로.
- 제품 CSS에서 글자 크기·줄 높이를 직접 쓰지 않는다(`font: 13px/20px …` 금지). `font: var(--type-body-sm)` 또는 `font-size: var(--type-body-sm-size); line-height: var(--type-body-sm-line)`로 쓴다. 변수는 스타일마다 `--type-<이름>`(축약)·`-size`·`-line`·`-weight`와, 자간이 있는 `display-lg`·`display`·`heading-1`~`3`·`overline`의 `-tracking`이다. `font` 축약은 자간을 건드리지 않으니 `letter-spacing: var(--type-heading-2-tracking)`을 따로 쓴다. 크기와 줄 높이를 서로 다른 스타일에서 섞지 않는다. 목록은 README 「글자」.
- 문구는 README 「내용 원칙」과 `copy.md`를 따른다. 날짜·숫자는 `Armatura.format`으로 만든다.
- 쪽 여백은 `--page-gutter` 하나로 맞춘다. 600px 미만에서 표 감싸개(`ui-table-wrap`)·카드 목록(`ui-list--card`)·한 면 요약 묶음(`ui-stat-group--joined`)·테두리 알림(`ui-alert--outline`)은 바깥 상자를 버리고 화면 끝까지 붙는다. 이것이 기본값이다. 부품은 `--page-gutter`만큼 음수 여백을 써서 화면 끝에 닿고, 행 글자는 쪽 제목과 같은 선에서 시작한다. `--page-gutter`는 밀도 역할이라 `<html data-density>`가 값을 정한다(768px 이상 `compact` 24 · `regular`·`spacious` 32, 미만 16). 쪽 본문은 쪽 틀 `<main class="ui-page">`로 감싼다. 쪽 틀이 이 값으로 좌우 여백을 주고 위·아래 여백(`page-pad-top`·`page-pad-bottom`)과 덩어리 사이(`gap-section`)도 준다(`components/Page`). 제품 CSS에서 `--page-gutter`를 다시 선언하지 않는다. 여백을 바꾸려면 사이트 밀도를 고른다. 카드·대화상자·서랍·시트·팝오버 안은 붙지 않는다. 상자를 남겨야 하는 자리에는 그 요소나 조상에 `data-bleed="off"`를 단다. 넘쳐서 끝까지 밀리는 쪽 안 분할 선택(`ui-segmented`)도 이 표시를 따른다.
- 끝나면 두 테마(`data-theme="light"`·`"dark"`)와 휴대폰 폭(390px)에서 한 번씩 본다.

## 문구

원천: `README.md` 「내용 원칙」 · 항목마다 첫 문장

- 화면 문구는 한 제품 안에서 한 말투로 통일한다.
- 단추 글자는 무슨 일이 일어나는지 동사로 쓴다: 「저장」「초대 보내기」.
- 오류 문구는 무엇이 잘못됐고 어떻게 고치는지를 한 문장씩 쓴다: 「비밀번호가 맞지 않습니다. 대소문자를 확인해 주세요.」 사과나 「알 수 없는 오류」로 끝내지 않는다.
- 사람이 아는 이름으로 부른다.
- 빈 상태는 무엇이 비었는지와 첫 동작을 쓴다: 「아직 프로젝트가 없습니다」 + 「새 프로젝트」 단추.
- 숫자는 손으로 적지 않고 화면 코드가 데이터에서 센다.
- 날짜·시각은 한 제품 안에서 한 꼴로 통일하고, 한 함수에서 만든다.
- 제품 이름은 공식 표기 그대로 쓴다(GitHub, Slack).

## 조립

원천: `README.md` 「조립 원칙」 · 항목마다 첫 문장

- **기본값만으로 맞는다.** 부품을 어디에 붙여도 덮어쓰기 없이 높이·간격·글자 위계가 맞아야 한다.
- **같은 역할은 같은 값이다.** 같은 관계의 요소 사이 간격은 같은 단계, 같은 역할의 글자는 같은 크기와 굵기다.
- **어려운 내용에서 깨지지 않는다.** 긴 이름, 0건, 수천 건, 오류, 390px 폭, 어두운 테마에서도 잘리거나 넘치거나 겹치지 않아야 한다.

## 사람이 짠 화면처럼

원천: `README.md` 「사람이 짠 화면처럼」 · 항목마다 첫 문장

**위계와 강조**

- 제목 하나로 말한다.
- 강조는 크기와 굵기의 위계로 한다.
- 글자 크기는 정해진 단계(`type`)에서 고른다.
- 첫 화면에는 시선을 받을 것 하나(큰 숫자, 그림, 제목)에 힘을 준다.

**묶음과 배치**

- 모든 내용을 카드에 담지 않는다.
- 구역에 01·02·03 번호를 붙이지 않는다.
- 구역 제목은 왼쪽 정렬이 기본이다.
- 똑같은 크기의 카드 세 개를 가로로 나란히 두는 배치를 습관으로 쓰지 않는다.
- 장식으로 기울이지 않는다.

**장식과 기호**

- 단추와 링크 끝에 `→`·`↗`를 붙이지 않는다.
- 독자가 쓰지 않는 기술 수치(상태 표시, 버전 번호, 좌표)를 장식으로 붙이지 않는다.
- 곳곳에 작은 보조 문구를 달지 않는다.
- 보라·파랑 그라데이션 배경, 네온 강조색, 카드 왼쪽의 색 막대, 아이콘 대신 쓴 이모지를 쓰지 않는다.

**내용**

- 제목은 무엇을 주는지 한 문장으로 쓴다.
- 혜택만 말하고 멈추지 않는다.
- 지어낸 후기, 실적 숫자, 인증, 고객 로고를 넣지 않는다.

**취향**

- 주제에서 출발한다.
- 대담함보다 마감이 먼저다.

## 접근성

원천: `README.md` 「접근성」 · 항목마다 첫 문장

- 글자 대비는 두 테마 모두 4.5:1 이상(24px 이상 제목은 3:1), 포커스 링·뜻을 가진 아이콘은 3:1 이상이다.
- 체크박스·라디오·스위치·슬라이더 손잡이의 꺼진 윤곽은 `check-border`이고, 두 테마의 모든 바탕(`bg`·`bg-side`·`surface`·`surface-raised`·`surface-sunken`) 위 3:1 이상이다(WCAG 1.4.11).
- 입력 칸·선택 상자·보조 단추의 평소 테두리(`control-border`)는 3:1 이 되지 않는다.
- 고대비 모드(`forced-colors: active`)를 지원한다.
- 손가락 화면(`pointer: coarse`)과 600px 미만 화면에서 기본 단추·입력 칸과 작은 컨트롤(`--sm` 단추·입력 칸·선택 상자, 분할 선택, 도구 줄·쪽 넘김 안 컨트롤)은 44px이다.
- **정보를 `title` 말풍선에만 두지 않는다(2026-12-07 결정).** 마우스를 올려야 보이는 OS 기본 말풍선은 휴대폰에서 볼 길이 없다.
- 움직임 줄이기(`prefers-reduced-motion: reduce`)에서는 투명도·색 변화만 남는다(「움직임」).
- 누르는 것은 실제 `button`·`a`·`input`으로 만든다.
- 모든 입력 칸에는 보이는 `label`이 있다.
- 대화상자·서랍·시트는 `<dialog>`를 `showModal()`로 열고 `aria-labelledby`(또는 `aria-label`)를 `<dialog>`에 단다.
- 토스트 영역은 `role="status"`(오류는 `role="alert"`)라 화면 낭독기가 읽는다.

## 아이콘

원천: `README.md` 「아이콘」 · 항목마다 첫 문장

- 아이콘은 [Phosphor](https://phosphoricons.com)(MIT) 한 벌만 쓴다.
- 마크업은 `<i class="ui-icon" data-icon="trash"></i>`다.
- 굵기는 `regular`가 기본이다.
- 색은 글자색을 따르고(`fill: currentColor`), 상태 아이콘만 상태의 진한 색을 쓴다.
- 크기는 `icon-sm`(16px)·`icon-md`(20px)·`icon-lg`(24px) 셋이다.
- 다른 스택에서는 같은 아이콘을 공식 패키지로 쓴다: React `@phosphor-icons/react`, Vue `@phosphor-icons/vue`.
- 체크박스의 체크 선, 단계 표시의 체크, 스피너, 표의 정렬 표시는 아이콘이 아니라 컴포넌트가 그리는 표식이다.
- 글자 없는 아이콘 단추(`ui-btn--icon`)에는 `aria-label`을 달고 툴팁으로 이름을 보인다.
- 로고와 마스코트는 뼈대에 없다.

## 하지 말 것

원천: `USING.md` 「하지 말 것」

- 원본 저장소의 파일을 다른 프로젝트 요청 때문에 고치지 않는다. 원본에 넣을 만한 개선이면 그 사실을 사용자에게 알리고 원본에서 따로 작업한다.
- 클래스 이름을 바꾸거나 다른 디자인 시스템(shadcn 기본 테마, Material 등)의 생김새와 섞지 않는다.
- 미리보기 마크업의 접근성 속성을 빼고 옮기지 않는다.

## 검사

원본의 간격 정적 검사를 이 프로젝트 폴더에 돌린다. 판정은 아래 일곱이고, 다른 폴더를 볼 때는 모두 경고다. `--strict`를 붙이면 경고가 하나라도 있을 때 종료 코드 1이다.

```bash
python3 <Armatura 원본>/scripts/check_spacing.py --root <화면 코드 폴더> --verbose
```

- **밀도 속성** — 사이트의 `<html>` 에 data-density 가 없거나 값이 compact·regular·spacious 밖이다
- **원시 간격** — gap·padding·margin 에 px 숫자가 있다. 0, ±1px(선 겹침), 44·48·56px(누를 영역)는 뺀다
- **역할 건너뛰기** — gap·padding·margin 이 --space-16 이상을 직접 읽는다. 줄에 /* spacing: 이유 */ 가 있으면 뺀다
- **숫자 변형** — 마크업이 ui-stack--16 이상, ui-grid--gap-16 이상을 쓴다. ui-cluster 의 숫자 변형은 뺀다 — 글자 단추·글자 링크 줄은 부품 바닥처럼 밀도와 관계없이 16 이라 ui-cluster--16 을 쓴다(CHANGELOG 「글자 단추와 아이콘 도구 단추를 나눴다」). 그 밖의 ui-cluster 숫자 변형은 이 검사가 세지 않으니 샘플 README 에 남긴 이유를 적는다
- **역할 토큰 덮기** — CSS·style 속성·setProperty 가 밀도 역할(tokens.json density.roles)과 measure·content-max 를 다시 선언한다
- **작은 변형** — compact 사이트의 마크업에 ui-btn--sm·ui-table--compact·ui-card--compact 가 있다
- **옛 쪽 여백** — 쪽 틀(ui-page) 이전의 이름 --page-bottom 을 선언한다. 쪽 틀로 옮긴 뒤 지울 선언이다 (샘플을 쪽 틀로 옮긴 2026-12-07부터 샘플에서 실패다)
