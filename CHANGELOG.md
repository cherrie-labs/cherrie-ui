# 바뀐 내용

Armatura를 복사해 간 제품이 따라잡을 때 읽는 기록이다. 판 번호는 `tokens.json`의 `version`이다. 가져갈 때 날짜가 붙은 맨 위 판 번호를 제품 쪽에 적어 두고, 다음에는 그 판 이후 항목만 읽는다(`SYNC.md`). 판마다 「복사해 간 제품이 고칠 것」을 먼저 읽는다. 나머지는 고치지 않아도 기존 화면이 깨지지 않는 추가다.

git tag는 아직 달지 않는다. 새 변경은 맨 위 「다음 판(미출시)」 절에 적는다. 판을 내면 `tokens.json`의 `version`을 올리고, 「다음 판(미출시)」 제목을 「번호 — 날짜」(예: `2 — 2026-12-07`)로 바꾼 뒤, 그 위에 빈 「다음 판(미출시)」 절을 새로 연다.

## 다음 판(미출시)

판 3으로 낼 밀도 체계를 여기에 모은다. 2026-12-07에 사용자 요구 「사이트의 특성에 맞춰서 일관된 간격과 구성으로 보여야해. 예를들어 주문목록같은경우는 밀도있는 구성으로 한다면, api문서같은건 평범한 밀도, 블로그같은건 좀더 여유있는 밀도, 랜딩페이지도 여유있는 밀도 구성으로 해야지.」에 따라 「밀도 토큰은 만들지 않는다(2026-12-06 확인)」를 뒤집었다(`ROADMAP.md`의 「밀도 체계」). 사이트 최상위 요소에 `data-density`(`compact` 촘촘·`regular` 보통·`spacious` 여유)를 달면 간격·쪽 여백·행 높이·조작 높이·글자 역할이 함께 바뀐다. 지금까지 들어온 것은 역할 토큰과 빌드 검사, 그리고 부품이 역할 토큰을 읽는 일이다. 속성이 없는 사이트는 `regular`로 그려지고, 아래 「고칠 것」 표의 자리가 움직인다. 쪽 틀(`ui-page`)·쪽 머리·띠 부품은 아직 없다.

### 복사해 간 제품이 고칠 것

| 무엇이 바뀌었나 | 제품이 할 일 |
| --- | --- |
| `--page-gutter`가 원시 간격(`spacing`)에서 밀도 역할(`density.roles`)로 옮겼다. `:root`의 값이 768px 이상에서 16에서 32가 된다(`regular`. `compact`는 24). 768px 미만은 세 밀도 모두 16 그대로다. `Container`·`TopNav`·`AppShell` 본문은 더 이상 자기 안에서 다시 선언하지 않고 이 값을 읽는다(아래 행) | 제품 CSS가 이 세 부품 밖에서 넓은 화면의 `var(--page-gutter)`를 읽어 16을 기대했다면 그 자리를 `var(--space-16)`으로 바꾼다 |
| `DataTable` 행 높이 탭의 속성이 `data-density`에서 `data-rows`로, 값 `compact`가 `single`로 바뀌었다. 라벨은 「한 줄 · 기본 · 넉넉」이다. 「한 줄」은 33px 행에 보조 줄(`ui-table__sub`)을 숨기고(`ui-table--single`), 숨긴 글을 그 칸의 `title`로 옮긴다. 판 3 동안은 옛 속성(`data-density`)과 옛 값(`compact`)도 읽는다. 스크립트가 시작할 때 옛 속성을 `data-rows`로 바꿔 쓰고 지운다 | 탭 단추의 `data-density="compact"`·`"default"`·`"comfortable"`을 `data-rows="single"`·`"default"`·`"comfortable"`로 바꾸고 라벨 「촘촘」을 「한 줄」로 바꾼다. 보조 줄의 내용이 행 상세에도 있는지 본다. 스크립트가 돌기 전(또는 스크립트 없이)에는 옛 속성에 밀도 선택자(`[data-density]`)가 걸려, 그 탭 단추 하나에 밀도 역할 토큰이 다시 선언된다 |
| 제목 스타일 넷의 좁은 폭 값이 `heading.css`의 클래스 규칙에서 글자 토큰(`tokens.json`의 `narrow`)으로 올라갔다. 경계도 500px에서 599.98px 하나로 합쳤다. 600px 미만에서 `display` 31/38, `heading-1` 24/32, `heading-2` 18/26 600(자간 -0.01em), `heading-3` 17/24다. 그래서 `ui-heading--*`뿐 아니라 `--type-display*`·`--type-heading-1~3*`을 읽는 모든 자리가 함께 바뀐다. 카드·빈 상태·폼 묶음 제목, 대화상자·서랍·시트 제목, 읽는 글 h1~h3, 클래스 없는 `ui-heading`, 상단 막대 상표, 요약 숫자(`ui-section-summary__count`), 타이머 숫자, OTP 칸이 그렇다. 500~599px에서는 `ui-heading--1`·`--display`도 이제 작은 값이다. 600px 미만의 `ui-heading--display-lg`는 36/44가 아니라 `display`의 좁은 폭 값(31/38)으로 내려간다. 읽는 글(`ui-prose`)의 h2와 h3은 600px 미만에서 18/26 600과 17/24 600이 된다(전에는 20/28 700과 16/24 600). 둘의 크기 차는 1px이고 굵기가 같다. 같은 쪽 절 제목(`ui-section__title`, 17/24 600)과 h3도 같다 | 제품 CSS가 600px 미만에서 이 변수를 읽어 넓은 폭 크기를 기대했다면 그 자리를 다시 본다. 500px 경계에 맞춰 제목 크기를 따로 적은 규칙은 지운다. 읽는 글 h2와 h3을 600px 미만에서도 갈라 보여야 하면 제품 층에서 `.ui-prose h2`의 굵기를 700으로 둔다 |
| `Container`·`TopNav` 안쪽의 좌우 여백이 768px 이상에서 24→32, 안쪽 최대 폭이 1152→1200이 됐다. 세 부품(`AppShell` 본문 포함)이 `max(--page-gutter, (100% − content-max) ÷ 2)` 한 식을 쓴다. 1440px에서 상표와 쪽 제목이 x=144에서 x=120으로 옮긴다. 1200px 화면에서는 안쪽 폭이 1152→1136으로 준다. `AppShell`의 `--_gutter`는 없어졌다(`--_content`는 남는다) | 768~1200px에서 줄바꿈이 달라진 자리를 다시 본다. `.ui-app-shell { --_gutter: … }`를 적었다면 지우고 사이트 밀도로 고른다. `.ui-container`·`.ui-top-nav__inner`에 `max-width`를 따로 준 제품 CSS는 지운다 |
| 요약 타일(`ui-stat-group`) 사이 12→16, 구분선 절(`ui-section--divided`) 선 아래 24→32, 폼 묶음(`ui-form-layout`) 사이 24→32. 768px 미만의 카드·요약 타일 안쪽 여백 20→16(480px 이하 타일은 전에도 16) | 이 간격을 제품 CSS로 다시 맞춘 곳이 있으면 지운다 |
| 표 첫 칸 왼쪽·끝 칸 오른쪽과 목록 행(`ui-list__row`) 좌우 여백이 768px 이상에서 16→20(`pad-box-inline`)이다. 한 줄 표 행은 높이가 `row-h`(33·45·55)로 고정된다. 행 안 단추가 있던 행도 45px(`regular`)이고, 행 동작 칸의 위아래 4px 덮기는 없어졌다. 보조 줄(`ui-table__sub`)이 있는 행은 61px(`regular`)이다. 행 안 단추·입력 칸은 크기 변형 없이 `control-h-row`(`regular` 32)가 된다. `ui-table--compact`·`--comfortable`이 `--_py` 대신 `--row-h`·`--pad-row-block`을 다시 선언하고, 손가락 화면·600px 미만에서 `--compact` 행은 45px다 | 표 칸에 `--_py`를 적었다면 지우고 `ui-table--compact`·`--comfortable`을 쓴다. 행 안 단추의 `ui-btn--sm`은 지워도 같은 높이(32)다. 표 칸에 높이나 위아래 여백을 따로 준 제품 CSS는 지운다 |
| 절 제목(`ui-section__title`)이 600px 이상에서 15/24→17/24다(밀도 역할 `heading-section`) | 절 제목 크기를 제품 CSS로 올렸다면 지운다 |
| 카드 제목(`ui-card__title`)이 16/24→15/24다(밀도 역할 `heading-card`). 600px 미만에서 17/24로 올리던 규칙도 없어져 390px에서도 15/24다 | 카드 제목을 절 제목보다 크게 쓰던 화면은 제목 위계를 다시 본다 |
| 읽는 글(`ui-prose`) h3이 16/24→17/24, h4가 15/24→16/26(본문 크기에 600)이다 | 없음. 글 안 제목 크기를 제품 CSS로 고친 곳이 있으면 지운다 |
| 읽는 폭 `measure`(옛 이름 `prose-max`)가 640→680이다. `ui-prose`·쪽 머리 설명(`ui-heading__desc`)·폼 설명·`ui-container--prose`·인용·그림 설명이 함께 넓어진다. 판 1의 「글 폭은 640px에서 멈춘다」는 이제 680이다 | 640에 맞춰 둔 그림·표 폭이 있으면 680으로 다시 본다 |
| 크기 변형 없는 글자 단추·입력 칸·선택 상자·숫자 입력·기간 입력·토글 단추·분할 선택·`Combobox`·`MultiSelect`·`TagInput` 틀이 밀도 역할 `control-h`를 읽는다. 마우스를 쓰는 600px 미만 화면에서 입력 칸·선택 상자·숫자 입력·기간 입력·토글 단추가 40→44다(글자 단추는 전에도 44). `button.css`·`segmented.css`가 600px 미만에서 `--control-md`를 44로 바꾸던 규칙은 없어졌다 | 600px 미만에서 입력 칸 높이를 40으로 가정한 제품 CSS를 다시 본다. 단추 안에서 `--control-md`를 바꿔 높이를 조절했다면 `--control-h`를 쓴다 |

### 새로 생긴 것

- **부품이 읽는 역할:** `Stack`·`Cluster`·`Grid`·`Section`·`Heading`·`Card`·`Stat`·`FormLayout`·`Field`·`Markdown`·`Text`·`Table`·`List`·`RowList`·`Container`·`TopNav`·`AppShell`과 조작 요소가 간격·여백·행 높이·조작 높이·글자 역할을 읽는다. 사이트 최상위나 상자에 `data-density`를 달면 이 부품들이 함께 바뀐다. 각 부품 `preview.html`에 세 밀도를 나란히 보이는 절이 있다.
- **역할 변형:** `ui-stack`·`ui-cluster`의 `--tight`·`--item`·`--group`·`--block`·`--section`, `ui-grid--gap-section`. 숫자 변형은 남는다.
- **표 변형:** `ui-table--single`(보조 줄 숨김).
- **선언 없는 `var()` 검사:** `build_bundle.py`·`build_dist.py`가 묶음을 쓸 때, 폴백 없이 읽는데 묶음 안 어디에도 선언이 없는 `var(--x)`를 찾으면 종료 코드 1로 끝난다(`scripts/check_vars.py`). 최소 묶음(`--pick`)마다도 본다. 부품 CSS의 역할 토큰은 폴백을 적지 않으므로 `tokens.css`를 같은 판으로 함께 복사한다.
- **캡처 폭:** `tools/capture/capture.mjs`가 1200·700·390px를 찍는다. `--widths`로 바꾼다.
- **밀도 역할(`tokens.json`의 `density`):** 단계 셋(`compact`·`regular`·`spacious`, 속성이 없으면 `regular`)과 역할 토큰. 간격 `gap-tight`·`gap-item`·`gap-group`·`gap-block`·`gap-section`·`gap-aside`, 쪽 여백 `page-pad-top`·`page-pad-bottom`·`page-gutter`(좁은 값 `-narrow`), 띠 `band-pad`, 안쪽 여백 `pad-box-block`·`pad-box-inline`·`pad-row-block`, 조작 높이 `control-h`·`control-icon`·`control-h-row`, 행 높이 `row-h`(33·45·55, 손가락 화면과 600px 미만 45·45·55), 글자 `copy-body`·`copy-prose`·`copy-lead`·`copy-cell`·`copy-card`·`heading-page`·`heading-section`·`heading-card`·`heading-prose-2`·`heading-prose-3`, 폭 `read-max`. 글자 역할은 축약값과 `-size`·`-line`·`-tracking`을 낸다. 안쪽 상자에 `data-density`를 달면 그 상자만 바뀐다(섬). 섬은 쪽 여백 역할(`page-gutter`·`page-pad-*`)을 다시 선언하지 않고 바깥 값을 물려받는다. 그 역할은 `<html>`과 `.ui-page`의 `data-density`만 따른다. 뜨는 면(대화상자·서랍·팝오버·메뉴 등)은 가장 가까운 `data-density` 조상이 `spacious`이면 `regular` 값이고, 자기 `data-density`를 달면 그 값이다.
- **읽는 쪽 틀 블록:** `.ui-page[data-frame="read"]` 안에서 쪽 머리 설명(`copy-lead`)은 본문(`copy-prose`) 크기, `regular`의 표 칸(`copy-cell`)은 `body`(14/22), 절 제목(`heading-section`)은 읽는 글 h2(`heading-prose-2`)가 된다. `compact`의 절 제목은 쪽 제목(`heading-2`)과 같아지지 않게 그대로 둔다. `ui-page`를 쓰는 부품이 생기기 전이라 지금은 이 블록에 맞는 요소가 없다.
- **폭 속성:** `<html data-width="read">`는 `content-max`를 `read-max`로 줄이고, `.ui-page[data-width="full"]`은 그 쪽의 `content-max`를 없앤다.
- **토큰:** `space-96`(`spacious` 띠 여백), `measure`(읽는 글 폭 680), `side-width`(240), `field-short`(120), `field-medium`(240). 글자 스타일 `title-lg`(17/24 600)와 `body-xl`(17/28 400).
- **옛 이름:** 읽는 글 폭 토큰 `prose-max`는 이제 `var(--measure)`를 가리킨다. 새 CSS는 `--measure`를 읽는다.
- **빌드 검사:** `build_tokens.py`가 밀도 역할을 `tokens.css`에 낼 때 일곱 가지를 본다. 세 밀도의 변수 집합이 같은지, 블록 순서, 참조하는 토큰과 간격 눈금, 모든 밀도·폭에서 `gap-section` = 2 × `gap-block`, 제목 순서, 뜨는 면 목록과 `00-base.css`(목록 밖 뜨는 면은 `floating.outsideBase`에 따로 적는다), 읽는 쪽 틀 안의 `copy-lead` ≥ `copy-prose`다. 제목 순서와 읽는 쪽 검사는 `tokens.css`에 낸 블록의 선언을 따라가 크기를 구하고, 읽는 쪽 틀에서도 제목 순서를 본다. 어기면 `tokens.css`를 쓰지 않고 종료 코드 1로 끝난다. `scripts/test_density.py`가 일곱 검사를 하나씩 어겨 본다. `tools/capture/test-datatable-rows.mjs`가 `DataTable` 행 높이 탭의 새·옛 속성을 시험하고, `tools/capture/test-density-css.mjs`가 뜨는 면·섬·읽는 쪽 틀의 계산값을 잰다.

## 2 — 2026-12-07

휴대폰(390px)과 손가락 화면에서 맞는 규칙을 부품 기본값에 넣었다. 조작 요소 테두리를 옅은 회색 하나로 맞췄고, `Select`가 OS 목록 대신 Armatura 목록 팝업을 연다. 글꼴을 Pretendard로 바꿨고, 키 컬러를 위험 빨강에서 떼어 냈다. 개편안 2(PR #6~#10)으로 제목 굵기, 선 두 단계, 선택 표시 색, 600px 미만 끝까지 붙기, 조작 요소 테두리, 44px 컨트롤, 차트 막대가 바뀌었다. 부품 스크립트가 정보를 `title` 말풍선에만 두지 않게 `title`을 걷었고, 상대 시각은 하루가 넘으면 날짜로 보인다. 부품이 문서에서 빠지면 행동을 정리하고 다시 붙으면 상태를 잇는다(`Armatura.onRemove` 추가). 이 판부터 `tokens.json`의 `version`은 `2`다.

### 복사해 간 제품이 고칠 것

| 무엇이 바뀌었나 | 제품이 할 일 |
| --- | --- |
| 본문·제목 글꼴이 IBM Plex Sans KR(제목은 Space Grotesk 대체)에서 Pretendard Variable로 바뀌었다. 코드는 IBM Plex Mono 그대로다 | 글꼴 링크를 `USING.md`의 두 줄(Pretendard 분할판, IBM Plex Mono)로 바꾼다. 글자 폭이 달라지므로 px로 폭을 못 박은 자리는 다시 본다 |
| Pretendard 주소가 jsDelivr GitHub 경로(`cdn.jsdelivr.net/gh/…/pretendard@v1.3.9/…`)에서 npm 경로(`cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css`)로 바뀌었다. 같은 판(1.3.9) 같은 파일이다. claude.ai 아티팩트의 CSP가 GitHub 경로를 막아 아티팩트에서 글꼴이 대체 글꼴로 그려졌다 | 글꼴 링크의 주소를 npm 경로로 바꾼다. 아티팩트에 넣은 페이지는 꼭 바꾼다 |
| 토큰 `ease-bounce-strong`을 지웠다 | `var(--ease-bounce-strong)`을 `var(--ease-bounce)`로 바꾼다. 남겨 두면 그 전환은 곡선 없이 기본값으로 돈다 |
| 입력 칸·선택 상자·OTP·숫자 입력 칸과 `Combobox`·`MultiSelect`·`TagInput` 입력 틀의 테두리가 `border-strong`에서 `control-border`로 바뀌었다. `control-border` 값은 아래 「조작 요소 테두리를 옅게」 줄을 따른다 | 제품이 `border-strong`을 바꿔 입력 칸 테두리를 조절했다면, 그 값을 `control-border`로 옮긴다 |
| `border-hover`가 바뀌었다(밝은 `neutral-400`→`oklch(74% 0.008 260)`, 어두운 `neutral-500`→`neutral-400`). 밝은 테마는 전보다 옅다. 바탕과 3:1 을 요구하지 않고 `control-border`와 1.4:1 이상만 지킨다. 63%는 「검은 테두리」로 보인다는 의견을 받은 값이라 hover 때도 쓰지 않는다. 같은 토큰을 쓰는 링크 밑줄(`ui-link`)·`ui-composer` hover·`ui-chat__cite` hover·`ui-chat-launcher` hover·`ui-overflow__more` hover와 열림도 함께 옅어졌다 | 링크 밑줄이나 hover 선을 진하게 두어야 하는 제품은 제품 층에서 `--border-hover`를 덮는다 |
| **조작 요소 테두리를 옅게(2026-12-06).** `control-border`가 3:1 회색(밝은 `oklch(63% 0.01 260)`, 어두운 `oklch(58% 0.012 260)`)에서 `border-strong`과 같은 옅은 회색(밝은 `neutral-300` 86%, 어두운 `neutral-600` 46%)으로 바뀌었다. 사용자가 「분할 선택의 검정 테두리가 별로이고, 검정 테두리를 단 조작 요소들이 이질감이 든다」고 했다. 입력 칸의 평소 경계는 이제 바탕과 3:1(WCAG 1.4.11)이 되지 않는다. 평소 경계는 WCAG 1.4.11 미충족이고, 사용자 결정에 따른 예외다. hover 선은 손가락·키보드 사용자에게 생기지 않으므로 이 예외를 메우지 못한다. `check_contrast.py`는 포커스 윤곽(`focus-ring`)을 모든 바탕 위, 포커스 테두리(`accent`)를 hover 바탕을 뺀 모든 바탕 위 3:1로 검사하고, hover 선은 「hover 가 보이는지」(`control-border`와 1.4:1)만 본다. 보조 단추·필터 칩·`ui-toggle-button--outline`도 마우스를 올리면 `border-hover`가 된다. 답의 근거 칩(`ui-chat__cite`)과 대화 여는 단추(`ui-chat-launcher`)는 `border-strong`에서 `control-border`로 옮겼다 | 제품이 3:1 테두리가 필요한 화면(공공·접근성 인증 대상)이면 제품 층에서 `--control-border`를 `var(--check-border)`로 덮는다. `control-border`를 따로 덮어 두었다면 그 값이 의도한 것인지 본다 |
| 체크박스·라디오·스위치 트랙·슬라이더 손잡이의 꺼진 윤곽이 `control-border`에서 새 토큰 `check-border`(전의 3:1 값 그대로)로 옮겼다. `SelectableCard` 표식(`ui-selectable-card__mark`)과 `RowList` 빈 원(`ui-row-list__mark`)도 `border-strong`에서 `check-border`로 옮겼다. 선택 카드 표식의 hover 선은 `text-3`다 | 이 표식들의 윤곽을 `--control-border`·`--border-strong`으로 덮었다면 `--check-border`로 옮긴다 |
| **`SegmentedControl` 바깥 틀에서 선을 뺐다.** 옅은 바탕(`--_frame`, 기본 `surface-sunken`)과 모서리로만 묶고 고른 칸은 그 위에 뜬 알약이다. 앱 틀 옆 띠·`ui-sidebar`·`ui-card--sunken`·표 펼친 행 안과 `ui-segmented--on-sunken` 변형은 한 단계 진한 `surface-pressed` 틀이다(옆 띠 `bg-side` 96.6% 위에서 `surface-sunken` 97.2% 틀은 바탕보다 밝아 사라진다). `check_contrast.py`가 틀과 놓인 바탕이 같아지는 조합을 막는다. 칸 높이(`--_h`)는 틀 높이에서 안쪽 여백 4px만 뺀다(전에는 테두리 2px도 뺐다) | 칸 높이를 px로 맞춰 둔 제품 CSS가 있으면 2px 커진 칸을 다시 본다 |
| **`Select`가 OS 목록 대신 Armatura 목록 팝업을 연다.** `select.ui-select`마다 스크립트(`select.js`)가 같은 모양의 트리거 단추(`role="combobox"`)와 목록(`role="listbox"`, Menu와 같은 면)을 만든다. 600px 미만 손가락 화면에서는 바닥 시트로 연다. 원본 `select`는 값·폼 제출·`required`·`disabled`·`change`의 원천으로 남고, 트리거 아래에 투명하게 겹쳐 있다 | 마크업은 그대로 둔다. 원본 `select`에 직접 단 `click`·`focus`·`mousedown` 처리기는 더 불리지 않으므로 `change`로 옮긴다. `option`을 더하거나 지우거나, `option`의 `selected`·`label`·`hidden`·`disabled` 속성을 바꾸면 트리거가 따라오고, `select.value = …`·`selectedIndex`도 따라온다. 속성값(`option.selected = true`)을 바꾸는 것처럼 그 밖의 길로 값을 바꿨다면 `Armatura.select.sync(select)`를 부른다. 원본의 `aria-invalid`는 한 박자 늦게 트리거로 옮겨지므로, 묶음 안 틀린 칸을 직접 센다면 `.ui-select__trigger`를 빼고 센다 |
| **떠 있는 층의 틈 변수 이름이 `--_gap`에서 `--_float-gap`으로 바뀌었다.** `ui-popover`·`ui-menu`·`ui-listbox`·`ui-hover-card`·`ui-overflow__panel`의 `[popover]`가 기준 요소와 띄우는 틈이다. 전에는 stack·grid·cluster가 상속해 주는 `--_gap`(배치 간격 24·32px)을 그대로 받아, 배치 안에 둔 목록이 그만큼 떨어져 뜨고 아래 칸을 덮었다 | 떠 있는 층의 틈을 `--_gap`으로 바꿨다면 `--_float-gap`으로 옮긴다 |
| 열린 `Select` 트리거가 테두리 색을 바꾸지 않는다(전에는 `border-hover`). 틀린 칸은 열어도 빨간 테두리가 남는다. `Select` 목록의 꺼진 항목은 바탕 없이 옅은 글자로만 보인다 | 바꿀 것은 없다 `--pick`으로 고른 묶음은 `ui-select`를 쓰면 `select.js`·`bottom-sheet.js`·`menu.css`를 함께 담는다 |
| 어두운 테마의 선이 갈렸다. `border`는 `neutral-700`→`neutral-750`(더 어둡게), `border-strong`은 `neutral-700`→`neutral-600`(더 밝게) | 어두운 테마 화면에서 `border`와 `border-strong`이 같은 색이라고 기대한 자리가 있으면 다시 본다 |
| 대표색이 `#EB4766`에서 `#E64885`(`oklch(64% 0.199 1)`)로 바뀌었고, `brand-50`~`900`의 색상각이 모두 1도가 되었다 | 기본 체리를 그대로 쓰는 제품은 `tokens.json`의 `brand-*` 열 단계를 새로 가져온다. 자기 대표색을 쓰는 제품은 바꿀 것이 없다 |
| `brand.py`와 `check_contrast.py`가 `key`와 `danger`의 색상각이 30도 미만이면 실패한다 | 대표색이 빨강에 가까운 제품은 `python3 scripts/brand.py "#대표색"`을 다시 돌려 본다. 실패하면 대표색의 색상을 옮기거나 `--force`로 쓴다 |
| 글자 스타일 `numeric`이 고정폭(IBM Plex Mono)에서 본문 글꼴(Pretendard)+`tabular-nums`로 바뀌었다 | `font: var(--type-numeric)` 축약을 쓰는 제품 CSS에는 `font-variant-numeric: tabular-nums`를 더한다. 축약은 이 속성을 담지 못한다. `ui-type-numeric` 클래스는 그대로 맞는다 |
| 599px 이하 화면에서 `body`가 14/22→16/24, `body-sm`이 13/20→14/20, `section-title`이 15/24→17/24가 된다 | 높이를 px로 못 박은 제품 요소(한 줄 칸, 고정 높이 카드)가 있으면 390px에서 넘치지 않는지 본다 |
| 손가락 화면(`pointer: coarse`)에서 `control-md`가 40→44px, `control-sm`이 32→36px이 된다 | 단추·입력 칸 높이에 맞춰 px로 짠 배치가 있으면 휴대폰에서 다시 본다 |
| `DataTable`이 600px 미만에서 열 머리를 숨기고 행을 두 줄 목록으로 쌓는다(기본) | 가로 스크롤을 남기려면 바깥 요소에 `data-narrow-layout="scroll"`을 단다. 쌓을 때 상태 열이 2행으로 밀리면 `th`에 `data-narrow="end"`를 단다(`patterns.md`의 「390px 목록 화면」) |
| hover 바탕·테두리·밑줄을 `@media (hover: hover)` 안으로 옮겼다(hover가 있는 부품 거의 전부) | 제품 CSS가 부품의 `:hover`를 덮어썼다면 같은 `@media`로 감싼다. 감싸지 않으면 손가락 화면에서 누른 뒤 hover 모양이 남는다 |
| `ui-btn[aria-busy="true"]`가 포인터 누름과 Enter·Space를 모두 막는다 | 진행 중 단추에 클릭 처리기를 따로 달아 두 번 보내기를 막던 코드는 지워도 된다. 진행 중에도 눌려야 하는 단추에는 `aria-busy`를 달지 않는다 |
| `SelectableCard` 가격(`__price`) 글자가 `heading-1`에서 `title`로 작아졌다 | 큰 가격을 원하면 제품 층에서 덮는다 |
| 앱 틀(`AppShell`) 사이드 영역이 `bg-subtle` 바탕과 오른쪽 선에서 `bg-side` 바탕, 선 없음으로 바뀌었다. 사이드의 지금 항목은 흰 면(`surface`)+`shadow-xs`+1px `border` 고리다 | 사이드 바탕이나 지금 항목을 제품 CSS로 칠했다면 지운다. 사이드바를 앱 틀 밖에서 쓰거나 서랍 안에 두면 지금처럼 `accent-soft`다 |
| 제목 굵기가 올랐다. `display-lg`·`display`·`heading-1`·`heading-2`가 700이다(전에는 500·500·600·600). `display-lg`는 56/60, -0.04em에서 56/64, -0.035em으로, `display`는 36/40에서 36/44로 줄 높이가 늘었다 | 제목 높이를 px로 못 박은 자리(머리 줄, 한 줄 카드)가 있으면 두 줄 제목이 넘치지 않는지 본다. 굵기를 제품 CSS로 덮어 500·600으로 두었다면 지운다 |
| 누르거나 입력하는 요소의 테두리가 `control-border` 하나가 됐다. 보조 단추(`ui-btn--secondary`)·필터 칩(`ui-tag--filter`)·「+N」(`ui-overflow__more`)·`Composer`·`ui-toggle-button--outline`·`ui-toggle-group--outline`이 `border-strong`에서 `control-border`로 바뀌어 전보다 진하다. `border-strong`의 설명에서 「보조 단추·태그·칩 테두리」를 뺐다 | 제품 CSS가 보조 단추·칩·토글 테두리를 `border-strong`으로 칠했다면 `control-border`로 바꾼다 |
| 요약 타일 숫자(`ui-stat__number`)가 `display` 굵기(500)·20~36px에서 글자 스타일 `stat`(600, `clamp(20px, 13cqi, 28px)`/1.2, 자간 -0.02em)으로 바뀌었다. 제목보다 한 단계 가볍고 작다 | 숫자 크기를 px로 맞춰 둔 배치가 있으면 다시 본다. 제품 CSS로 숫자를 키웠다면 `font: var(--type-stat)`과 견준다 |
| `Timer` 숫자 굵기가 500(작은 판 600)에서 600으로 고정됐다. 큰 판 줄 높이는 `display`를 따라 40→44px이다 | 타이머 높이를 px로 못 박았다면 다시 본다 |
| 대화상자·서랍·바닥 시트 제목이 600 고정에서 `--type-heading-2-weight`(700)를 읽는다. 화면 안 `heading-2` 절 제목과 같은 굵기다 | 바꿀 것은 없다. 제목 굵기를 제품 CSS로 덮었다면 지운다 |
| 600px 미만에서 표 감싸개(`ui-table-wrap`)·카드 목록(`ui-list--card`)·한 면 요약 묶음(`ui-stat-group--joined`)·테두리 알림(`ui-alert--outline`)이 바깥 상자를 버리고 화면 끝까지 붙는다. 음수 여백은 `--page-gutter`다. `ui-container`·`ui-app-shell__main`이 이 값을 내려 준다. `ui-top-nav`는 막대 안에만 이 값을 두므로 그 아래 본문은 따로 감싸야 한다. 카드·대화상자·서랍·시트·팝오버·앱 틀 상세 안은 상자 그대로다 | `TopNav` 아래 본문을 `ui-container`로 감싸지 않은 화면과, 쪽 여백을 `ui-container`나 앱 틀이 아닌 제품 CSS로 준 화면은 그 요소에 `--page-gutter`를 같은 값으로 둔다. 안 두면 기본 16px만큼 밀린다. 상자를 남겨야 하는 자리는 그 요소나 조상에 `data-bleed="off"`를 단다 |
| 구분선이 있는 카드 목록(`.ui-list--card.ui-list--divided`)이 안쪽 여백 0과 `overflow: hidden`이 됐다. 행과 구분선이 상자 끝까지 닿고, 행의 hover·고름 바탕은 상자 모서리가 자른다. 개편안 1은 `ui-list--card` 전체의 여백 0을 「캡처에서 다시 확인되지 않았다」는 이유로 뺐다. 이번에는 구분선이 상자 끝에서 끊기는 결함이 확인된 구분선 있는 카드 목록으로 범위를 좁혔다. 구분선 없는 `ui-list--card`는 그대로다 | 제품 CSS가 이 목록에 안쪽 여백을 따로 주었다면 지운다. 행 안 글자의 시작선이 상자 여백만큼 바깥으로 옮겨지므로 목록 옆 글과 줄을 맞춘 자리는 다시 본다 |
| 표 행 사이(행 머리 칸·`td`·쌓인 행)·목록 구분선·요약 칸 사이·카드 발 위 선이 `border`에서 `border-subtle`로 옅어졌다. 바깥 틀과 열 머리 아래는 `border` 그대로다. 회색 사이드와 떠 있는 면(팝오버·메뉴·대화상자·서랍·시트·휴대폰 메뉴) 안에서는 `00-base.css`가 `--border-subtle`을 `--border`로 덮는다. 이 덮기는 언제나 들어가는 파일에 있어 `--pick` 묶음에도 빠지지 않는다 | 바꿀 것은 없다. 제품 CSS가 이 선을 `border`로 다시 칠했다면 지운다 |
| 읽는 글(`ui-prose`) 안에서 표를 `ui-table-wrap`으로 감싸면 표 자신의 테두리·모서리가 빠지고 틀은 감싸개만 그린다. 전에는 선이 두 겹이었고, 600px 미만에서 감싸개가 화면 끝까지 붙을 때 표의 왼쪽 선과 둥근 모서리가 화면 끝에 남았다 | 바꿀 것은 없다. 제품 CSS로 두 겹 선을 지워 두었다면 그 규칙을 지운다 |
| 앱 틀 머리 막대(`ui-app-shell__top`)와 위 내비게이션(`ui-top-nav`)의 바탕이 `surface`에서 `bg`로 바뀌었다. 밝은 테마는 같은 흰색이고, 어두운 테마에서 막대가 본문과 같은 색이 된다 | 어두운 테마에서 막대가 밝은 띠이길 기대했다면 제품 층에서 덮는다 |
| 머리 막대 제목(`ui-app-shell__title`)이 600 고정이고, 그 옆 보조 링크(`ui-app-shell__actions` 안 글자 `a.ui-btn--ghost`)가 `text-2`로 한 단계 흐려졌다. 767px 이하 머리 막대·위 내비게이션의 양 끝 ghost 단추(메뉴 단추, 마지막 동작 단추)는 음수 여백으로 아이콘·글자가 쪽 여백선(16)에 닿는다 | 보조 링크를 본문 색으로 두려면 제품 층에서 덮는다. 막대 양 끝에 여백을 따로 준 제품 CSS가 있으면 지운다 |
| 앱 틀 본문(`ui-app-shell__main`) 안의 `ui-container`가 좌우 여백을 0으로 두고 본문의 `--page-gutter`를 물려받는다. `ui-container--prose`는 그 자리에서 640px에서 멈춘다. 넓은 화면의 글 위치는 그대로이고, 767px 이하에서 글이 32에서 16으로 당겨진다 | 앱 틀 안 `ui-container`에 여백을 기대어 배치를 맞춘 자리가 있으면 390px에서 다시 본다 |
| 767px 이하 앱 틀 본문 위 여백이 16에서 24px로 늘었다 | 첫 화면 높이를 px로 맞춘 배치가 있으면 다시 본다 |
| 정렬 화살표(`ui-table__sort`)가 정렬되지 않은 열에서는 hover·초점일 때만 보인다 | 바꿀 것은 없다 |
| 탭(`ui-tabs__tab`) 안 개수 배지(`ui-badge--count`)가 체리 원에서 중립 회색 원(`surface-sunken` 바탕, `text-2` 글자, 고른 탭은 `text`)으로 바뀌었다. 탭 밖 개수 배지(아이콘 단추 위 건수 등)는 체리 그대로다 | 탭 개수를 체리로 두어 강조하던 화면은 강조가 정말 필요한지 본다. 체리는 한 화면 세 자리까지다 |
| 600px 미만에서 `ui-heading--2`가 18/26·600, `ui-heading--3`·`ui-card__title`이 17/24, 500px 이하 `ui-heading--1`이 22/28에서 24/32가 되고, 절·서랍 안 4단 소제목이 16/24·600이 된다. 절 제목(`ui-section__title`)과 알림 제목(`ui-alert__title`)은 `section-title`을 쓴다 | 제목 높이를 px로 못 박은 자리가 있으면 390px에서 다시 본다 |
| 사진 칸(`ui-aspect`)에 `::after` 사진 고리(`photo-ring`, `z-index: 1`)가 생겼다 | 사진 위에 얹은 배지·단추는 `z-index: 2` 이상으로 둔다. `ui-aspect::after`를 제품이 따로 쓰고 있었다면 다른 요소로 옮긴다 |
| 앱 틀 밖 `main`의 마지막 자식인 `ActionBar`가 767px 이하에서 `main` 아래 여백만큼 내려가 바닥에 붙는다 | `main`의 아래 여백을 `--page-bottom`으로 둔다(예: `--page-bottom: var(--space-64); padding-bottom: var(--page-bottom)`). 안 두면 지금처럼 여백 위에 멈춘다 |
| 손가락 화면(`pointer: coarse`)과 600px 미만 화면에서 `ui-btn--sm`·`ui-input--sm`·`ui-select--sm`·`ui-segmented`(기본·`--sm`)와 `FilterBar`(좁은 폭 「필터」 시트 안 포함)·DataTable 도구 줄·일괄 동작 줄·바닥 줄·`Pagination` 안의 컨트롤이 44px가 된다. 마우스를 쓰는 600px 미만 화면에서도 글자가 있는 기본 단추가 44px다. `FilterBar`와 DataTable 도구 줄 컨트롤의 글자는 `body-sm`(13px, 좁은 폭 14px)으로 맞췄다. 600px 미만 검색 칸만 `body`(16px)다 — 초점이 갈 때 화면 확대를 막는다. DataTable 쌓인 행의 선택 칸은 44×44px 누를 자리다. 아이콘 단추·`xs` 단추의 44×44 누름 범위도 600px 미만 화면에 생긴다 | 작은 단추 높이(32·36px)에 맞춰 px로 짠 배치가 있으면 390px에서 다시 본다. 겉모양을 작게 둬야 하는 자리는 `ui-btn--icon`처럼 `::after` 누름 범위로 넓힌다 |
| `SegmentedControl` 바깥 틀에 `control-border` 1px 선이 생겼다(뒤에 다시 뺐다 — 위 「`SegmentedControl` 바깥 틀에서 선을 뺐다」). 높이 변수는 칸 높이(`--_h`) 대신 틀 바깥 높이(`--_size`)다. 고른 칸은 600 굵기다. 세로 쌓기(`ui-stack`) 바로 안의 분할 선택은 줄 폭으로 늘지 않고 내용 폭(`width: fit-content`)이다. 스크립트가 칸 폭 변화(글꼴 로딩, 600 굵기, 건수 글자 교체, 칸 교체)를 모두 다시 재어 알약을 고른 칸에 맞춘다 | 제품 CSS가 `.ui-segmented { --_h: … }`로 높이를 맞췄다면 `--_size`(틀 바깥 높이)로 바꾼다. 600px 미만에서 쪽 안 분할 선택이 넘치면 화면 끝까지 밀리므로, 쪽 여백을 제품 CSS로 준 화면은 `--page-gutter`를 같은 값으로 둔다 |
| 차트가 놓인 바탕색(`ui-chart`의 `--_surface`) 기본값이 `surface`에서 `bg`로 바뀌었다. 카드·통계 칸(`ui-stat`)·앱 틀 상세(`ui-app-shell__detail`) 안은 `surface`, 대화상자·서랍·바닥 시트·팝오버·호버 카드 안은 `surface-raised`, `ui-card--sunken` 안은 `surface-sunken`이다. 600px 미만 이어 붙인 통계 띠의 칸 안은 칸 바탕(`--_cell-bg`, `bg`)을 따른다. 이 값은 값 이름표 글자 둘레선·점 둘레선·집계 중 막대 섞임색에 쓰인다. 전에는 어두운 테마 본문 위 차트에서 이름표마다 회청색 상자가 보였다 | 차트를 위 목록에 없는 면(제품이 칠한 바탕) 위에 두었다면 그 요소에 `.ui-chart { --_surface: 그 바탕색 }`을 둔다 |
| 600px 미만에서 세로 쌓기(`ui-stack`) 바로 안의 분할 선택이 목록·표(`ui-datatable`·`ui-table-wrap`·`ui-list`·`ui-row-list`) 바로 위에 있으면, 칸이 넘치지 않아도 화면 끝까지 밀린 띠가 된다. 끝까지 밀린 띠의 첫 칸 글자는 쪽 제목과 같은 선(`--page-gutter`)에서 시작한다(안쪽 시작 여백이 쪽 여백 − 12px). 전에는 칸 상자 왼쪽이 그 선에 있어 글자가 12px 안쪽이었다. 넘친 띠에서 칸을 고르면 스크립트가 띠의 `scroll-padding`(시작 = 쪽 여백 − 칸 여백, 끝 24px)만큼 비켜 칸을 보이게 하므로, 고른 칸 글자도 같은 선에 온다 | 목록 위 분할 선택을 상자로 남겨야 하면 그 요소나 조상에 `data-bleed="off"`를 단다. 띠가 되는 조건은 목록·표가 바로 다음 형제일 때뿐이다. 합계 글처럼 사이에 낀 요소가 있으면 상자로 남으므로 그 글을 분할 선택 위로 옮긴다. 분할 선택 칸 좌우 여백을 `.ui-segmented__item { padding-inline }`으로 바꿨다면 분할 선택 요소의 `--_pad-x`로 옮긴다. 그래야 끝까지 밀린 띠의 첫 칸 글자가 쪽 여백선에 온다. 분할 선택에 `scroll-padding`을 따로 줬다면 스크립트가 그 값을 비켜 둘 여백으로 쓴다 |
| 「+N」(`ui-overflow__more`)이 옆 항목 모양을 따른다. 거르기 칩 줄에서는 칩 모양(`control-sm`·`radius-md`·13px·`surface` 바탕), 아바타 줄에서는 원(기본 32px, 작은 아바타 줄 24px), 태그 줄에서는 지금처럼 22px 태그다. 테두리는 `control-border`다 | +N 모양을 제품 CSS로 맞춰 뒀다면 지운다 |
| 체크박스·라디오·스위치·슬라이더 채움·`SelectableCard`의 선택 표시가 `accent`·`text-on-accent`에서 `check-fill`·`check-mark`로 바뀌었다. consumer 프리셋에서도 체리가 아니라 잉크다. `SelectableCard`의 고른 바탕은 `accent-soft`에서 `surface`다 | 제품이 `--accent`를 바꿔 선택 표시 색을 맞췄다면 `--check-fill`·`--check-mark`를 같은 짝으로 바꾼다. 두 값의 대비가 3:1 아래로 내려가면 `check_contrast.py`가 실패한다 |
| `MobileNav`의 고른 탭이 채운 아이콘으로 바뀌지 않는다. 같은 선 아이콘에 색만 `key`다. 두 번째(`data-weight="fill"`) 아이콘은 그리지 않는다 | 탭마다 넣은 두 번째 아이콘은 지워도 된다 |
| `Pagination`·DataTable 바닥 줄이 600px 미만에서 건수 글자를 빼고 「이전 · 1 / 7 · 다음」만 가운데 둔다. `--compact` 쪽 넘김에도 위치 글자(`ui-pagination__position`)가 생겼고, 건수 글자에 `ui-pagination__range`가 붙었다. 예외로 쪽이 하나뿐인 `--compact`는 스크립트가 `data-single`을 달아, 600px 미만에서도 건수 글자를 남기고 넘길 곳 없는 이전·다음을 숨긴다 | 건수를 390px에서도 보여야 하면 쪽 넘김 밖 제품 글로 둔다 |
| 아이콘 단추와 `--xs` 단추의 누를 영역(`::after`)이 손가락 화면과 600px 미만에서 44×44px다. 전에는 테두리 1px만큼 모자란 42×42px였다 | 이 차이를 메우려고 제품 CSS에 단추마다 `::after` 누를 영역을 따로 뒀다면 지운다 |
| 넘치는 분할 선택·탭 줄·다이어그램(`ui-diagram__scroll`)의 끝 흐림(`mask-image`)이 테두리 자리를 비켜 간다. 분할 선택 틀과 다이어그램 상자의 위·아래·끝 선과 모서리, 탭 줄 아래 선이 흐림 쪽 끝에서 더는 사라지지 않는다. 흐림은 `mask-image` 세 층과 `mask-clip`·`mask-composite`로 테두리 고리만 남긴다 | 이 세 부품의 `mask-image`를 제품 CSS에서 한 층으로 덮어썼다면 `mask-clip`·`mask-composite`도 같은 세 층으로 맞춘다. 제품이 만든 가로 스크롤 줄에 테두리와 흐림이 함께 있으면 같은 방법을 쓴다(상점 샘플 분류 줄이 그 예) |
| 아이콘 단추 위 건수 배지(`.ui-btn--icon > .ui-badge--count`)가 18px에서 16px로 작아지고 자리가 옮겨졌다. 전에는 16px 아이콘의 위쪽 11px, 오른쪽 7px을 덮어 종·장바구니 모양을 알아볼 수 없었다. 이제 배지의 왼쪽 아래 4×4px(바탕색 고리까지 6px)만 아이콘 오른쪽 위 모서리에 겹친다. 단추의 누를 자리는 그대로다 | 제품 CSS로 배지 `top`·`left`를 옮겨 두었다면 지운다. 배지를 18px로 기대해 둔 배치가 있으면 다시 본다 |
| 손가락 화면과 600px 미만에서 「+N」(`ui-overflow__more`)의 누를 영역이 `::after`로 44×44px까지 넓어진다. 보이는 모양(태그 줄 22px, 아바타 줄 32·24px 원)은 그대로다. 줄(`ui-overflow__track`)은 같은 폭에서 사방 11px 안쪽 여백과 같은 크기의 음수 바깥 여백을 받아, Safari에서도 넓힌 영역이 잘리지 않는다. 가로는 앞 항목을 덮지 않게 「보이는 폭 + 양쪽 줄 간격」까지만 넓히고, 작은 아바타 줄은 이 폭에서 줄 간격이 10px다 | 제품 CSS로 +N을 키워 누를 자리를 맞췄다면 지운다. 제품 CSS가 줄에 안쪽 여백이나 바깥 여백을 줬다면 이 폭에서 덮이니 다시 본다 |
| 600px 미만의 알림 본문 재배치(아이콘은 제목 옆, 본문 글·목록·단추는 상자 안쪽 여백 16에서 시작)가 테두리 변형(`ui-alert--outline`)만이 아니라 모든 `ui-alert`에 걸린다. 옅은 바탕 알림의 본문이 390px에서 x=64에서 시작하던 것이 상자 안쪽 여백 선으로 온다. 옅은 바탕 알림의 상자(모서리·바탕)는 그대로이고, 화면 끝까지 붙는 띠는 지금처럼 테두리 변형만이다. 닫기 단추처럼 오른쪽 칸에 놓일 것이 없으면 열을 둘로 둬 제목이 본문과 같은 폭을 쓴다. 본문 안 목록의 점은 이 폭에서 본문과 같은 안쪽 여백 선에 온다 | 제품 CSS로 좁은 폭 알림의 격자나 본문 여백을 덮었다면 지운다 |
| 차트 막대가 가늘어졌다(칸의 60%, 최대 20px, 끝 모서리 2px). 전에는 칸의 72%, 최대 24px, 모서리 4px였다. 8px보다 가늘면 칸의 70%·모서리 0에 `is-thin`이다. 집계 중(partial) 막대는 45% 옅은 채움에서 30% 채움 + 계열색 1.5px 테두리가 됐고, `is-thin` 막대는 테두리 없이 55% 채움이다. 채움은 `color-mix(in oklab, …)`로 섞어 계열색의 색상각을 지킨다. 격자선이 `border-subtle`, 제목이 `type-section-title`이고, 그림 영역의 좌우 안쪽 여백이 없어졌다 | 차트 옆에 그림 영역 왼쪽 여백(28px)을 기대어 맞춘 글·범례가 있으면 다시 본다. 그림 폭이 400px 미만이면 x축 눈금이 5개 이하로 솎인다 |
| **정보를 `title` 말풍선에만 두지 않는다(2026-12-07).** 마우스를 올려야 보이는 OS 기본 말풍선은 휴대폰에서 볼 길이 없다. 부품 스크립트가 `title`을 달지 않는다: `Timestamp`(전체 시각), `Stat` 줄인 꼴(정확한 값), `TreeList`(잘린 이름), `FileUpload`(파일 이름), `MultiSelect` 모두 지우기 단추(`aria-label`은 그대로), `Chart` 줄인 축 라벨(SVG `title`). `Markdown`은 글 사이 그림·링크의 따옴표 제목을 `title`로 남기지 않고 요소 뒤에 「(설명)」 글자로 붙인다(문단에 그림 하나면 지금처럼 `figcaption`) | 제품이 이 `title`을 읽거나 CSS `[title]`로 골랐다면 지운다. 줄인 꼴 `Stat`의 정확한 값이 필요하면 묶음을 `exact`로 바꾼다. 잘린 트리 이름을 고른 뒤 다른 자리에 보이지 않는 트리는 `ui-tree--wrap`을 단다. 제품 마크업의 `title`도 같은 규칙으로 본다(`README.md` 「접근성」) |
| **상대 시각이 하루가 넘으면 날짜다.** `Armatura.format.relative`(그래서 `Timestamp`의 `relative`)가 「어제」「3일 전」과 7일 넘은 `10-07` 대신 「12월 3일」을 돌려준다. 해가 다르면 「2025년 12월 3일」, 영어 화면은 `Dec 3`이다. 미래도 하루가 넘으면 「내일」 대신 「후」 없는 날짜(「12월 9일」)다. 하루 안(「방금」「3분 전」「3시간 전」)은 그대로이고, 영어 로캘에서도 한국어 글자다. 그래서 영어 화면에서는 「2시간 전」과 `Dec 1`이 한 화면에 섞인다 | 「N일 전」이 꼭 필요한 자리(날짜 바로 아래에서 지난 날수를 세는 칸)는 제품 코드가 날수를 직접 센다(`copy.md` 「날짜·숫자 꼴」의 예외). 영어 화면은 `relative` 대신 `datetime`을 고른다. 날짜 줄 바로 아래에 `relative`를 두었다면 같은 날짜가 두 번 찍히는지 본다 |
| `FileUpload`의 파일 이름(`ui-upload__name`)이 말줄임 대신 글자 단위로 꺾여 여러 줄로 보인다 | 올린 행 높이를 px로 못 박았다면 지운다 |
| **`data-ui` 행동이 요소가 문서에서 빠질 때 정리된다.** 전에는 `Select` 같은 선택자 행동만 정리 함수가 불렸다. 이제 `data-ui`로 붙은 행동의 정리 함수도 그 요소나 조상이 빠지면 불린다. 같은 요소가 다시 붙으면 행동 함수가 다시 돈다. 같은 순간에 다른 자리로 옮겨진 요소는 건드리지 않는다. 샘플 열아홉 쪽에서 `render`를 다섯 번 다시 부른 시험에서, 전에는 `document`·`window` 듣개(가계부 예산 쪽 140개)와 살아 있는 감시자(이슈 쪽 `MutationObserver`·`ResizeObserver` 각 110개), `body` 아래 시트가 쌓였다. 이제 모두 0개 늘어난다 | 제품이 직접 등록한 행동(`Armatura.register`)의 정리 함수가 요소 안에 지은 칸을 걷지 않으면, 요소가 다시 붙을 때 칸이 두 겹이 된다. 정리 함수에서 지은 칸을 걷고 `document`·`window`에 단 듣개를 뗀다. 값은 `data-*`로 넘긴다(`README.md`의 「행동」) |
| 날짜·시각·기간 칸(`DateInput`·`TimeInput`·`DateTimeInput`·`DateRangeInput`), `CodeBlock`, `Mermaid`, `Example`의 정리 함수가 지은 칸을 걷어 처음 마크업으로 되돌린다. 지금 값은 `data-value`(기간은 `data-start`·`data-end`)에 적어 둔다. 다시 붙은 부품은 빠질 때의 상태를 잇는다. `Combobox`는 옵션과 고른 값(지운 경우 빈 값)을 잇고 원문 `<option selected>`로 돌아가지 않는다. `MultiSelect`는 옵션과 고른 값, `TagInput`은 태그·제안·검사 함수, `OtpInput`은 친 숫자·오류 문장·남은 시간, `Timer`는 상태와 지난 시간(도는 중이면 떨어져 있던 시간도 센다)을 잇는다. `Calendar`는 `setOptions`로 바꾼 설정·고른 날·날마다 표시·보는 달을, `DateRangeInput`은 잘못 친 글자와 오류 문장을, `TimeInput`은 잘못 친 글자를 잇는다. `Mermaid`는 보기(다이어그램·원문)와 배율, `Example`은 코드 펼침, `TableOfContents`는 펼침을 잇는다. `DataTable`은 쪽·불러오는 중·고른 행·펼친 행을 잇고, 빠질 때 모든 행을 처음 순서로 `tbody`에 되돌려 둔다 | 문서에서 뺀 칸의 `data-value`·`data-start`·`data-end`를 읽는 코드가 있으면, 그 값이 이제 빠질 때의 값이라는 점을 본다 |
| `Calendar`가 보는 판(날·달·연)을 `data-mode`가 아니라 `data-view`에 적는다. 전에는 선택 방식 `data-mode="range"`를 `days`로 덮어써, 범위 달력을 다시 붙이면 하루 고르기 달력이 됐다 | 제품 CSS가 `.ui-calendar[data-mode="months"]`·`[data-mode="years"]`로 꾸몄다면 `data-view`로 바꾼다 |
| `Armatura.chart.render`로 그린 차트도 요소가 빠지면 크기 감시(`ResizeObserver`)를 멈추고, 다시 붙으면 다시 건다. 원문 없이 `data-ui="chart"`만 단 차트도 같다. 떨어져 있는 동안과 다시 붙은 뒤에도 `Armatura.chart.update`가 된다 | 바꿀 것은 없다 |
| 시트가 열린 채 `FilterBar`가 문서에서 빠지면 시트를 바로 닫는다. `Armatura.modal.top()`은 문서 밖이거나 닫힌 dialog를 건너뛴다. 전에는 문서 밖 dialog가 맨 위 모달로 남아 그 뒤 토스트가 모두 그 안에 들어가 보이지 않았다 | 바꿀 것은 없다 |
| `Combobox`·`MultiSelect` 목록과 `Menu`의 꺼진 항목이 바탕 없이 글자색(`text-disabled`)으로만 보인다. 전에는 `surface-sunken` 바탕이라 밝은 테마에서 가리키는 항목(`surface-hover`)과 같은 회색이었다. `Select` 목록(#16)과 같은 규칙이다. 꺼진 메뉴 항목은 마우스를 올려도 칠하지 않는다 | 꺼진 항목에 바탕을 기대한 제품 CSS가 있으면 지운다 |
| 가로형 `MetadataList`(`ui-metadata--horizontal`)의 키 열이 키 글자 6자 폭(`6em`, 목록 폭의 40% 이하)보다 좁아지지 않는다. 키가 짧은 목록을 이어 두면(아코디언 항목마다 목록 하나) 값의 시작선이 같아진다. 예약 상세·예약하기 쪽 목록의 값 시작선이 같아졌다. 상점 상품 쪽 1200px에서 「배송 안내」와 「상품 정보」의 값 시작선이 x=790과 767로 어긋나던 것은, 쪽 CSS가 `--_key-min: 4.5em`을 주어 둘 다 790이 됐다(기본 6em이면 첫 목록 값 칸이 좁아져 한 줄 는다). 최소 폭은 `--_key-min`으로 바꾼다 | 키가 짧은 가로형 목록의 값이 전보다 오른쪽에서 시작한다. 더 좁게 두려면 `--_key-min`이나 `--_key-width`를 준다. 6자보다 긴 키가 섞인 목록을 이어 두면 공통 부모에 `--_key-width`를 준다 |

### 새로 생긴 것

- **코어:** `Armatura.onRemove(el, fn)`. `data-ui` 없이 명령형으로 붙인 행동의 정리 함수를 건다. 요소가 문서에서 빠지면 `fn`을 한 번 부른다. `fn`이 함수를 돌려주면 같은 요소가 다시 문서에 붙을 때 그 함수를 한 번 부른다. `onRemove`가 돌려준 함수를 부르면 등록을 지운다.
- **화면 캡처(`tools/capture`):** 지연 로딩 사진과 iframe을 load 뒤에 그려진 것까지 불러온 다음 찍는다(`images.mjs`). 전에는 데이터를 받은 뒤 그리는 상점 목록·「많이 팔린 상품」 사진이 빈 칸으로 찍혔다. 쪽을 스크롤하지 않으므로 목차의 현재 절 표시 같은 스크롤 상태가 바뀌지 않는다. `test-lifecycle.mjs`가 행동의 정리와 다시 붙이기, 상태를 가진 부품 열일곱 경우의 「값 바꿈 → 뗌 → 붙임 → 값 비교」를 시험한다.
- **토큰:** `bg-side`·`bg-side-hover`(앱 틀 사이드), `shadow-xs`(회색 사이드 위 지금 항목), `key-solid-pressed`, `danger-hover`·`danger-pressed`·`text-on-danger`(위험 단추). 위험 단추는 이제 hover·누름 색이 따로 있다.
- **토큰(개편안 2):** `border-subtle`(묶음 안 행 사이·목록 구분선·차트 격자선), `check-fill`·`check-mark`(선택 표시 짝, 프리셋이 바꾸지 않는다), `photo-ring`(사진 안쪽 1px 고리), `page-gutter`(쪽 여백, 기본 `space-16`). 글자 스타일 `section-title`(15/24 600, 599px 이하 17/24)과 `stat`(600, `clamp(20px, 13cqi, 28px)`/1.2). `check_contrast.py`가 `check-mark`/`check-fill`·`check-fill`/`bg` 3:1, `border-subtle`과 `border`가 다른지, 프리셋이 `check-*`를 바꾸지 않는지 잰다.
- **프리셋:** `data-preset="consumer"`. 상점·가입처럼 손님이 보는 화면 묶음의 최상위 요소에 달면 주 단추가 검정 대신 체리 면이 된다. 기본값은 여전히 검정이다(`README.md`의 「색 — 두 층」).
- **부품:** `ActionBar`(화면 주 동작 1~2개, 768px 미만에서 바닥에 붙음).
- **부품(문서용):** `TableOfContents`(쪽 안 목차, 지금 절 표시, 좁은 폭에서 접힘), `DoDont`(해야 할 것·하지 말 것 두 칸), `CopyButton`(이름 옆 복사 단추와 「복사했습니다」 말풍선), `Example`(예시 틀: 테마·폭 390 전환, 코드 펼치기·복사). `MobileNav`의 전체 화면 메뉴 본문에 `ui-sidebar`(묶음·접히는 하위 목록)를 그대로 넣을 수 있다.
- **미리보기 문서(`components/standalone.js`):** `preview.html?section=<번호>`로 열면 그 번째 절만 남기고 그 절의 이름표 글은 숨긴다. 절 이름표는 `<caption>`이 아니고 앞 절 안에 들지 않은 `pv-cap`이다. 그림 아래 이름표·줄 안 이름표는 절로 세지 않는다. 문서 사이트의 「변형과 상태」 예시 틀이 이 주소를 쓴다. iframe 안에서 ⌘K·Ctrl+K를 누르면 `armatura:shortcut` 메시지로 부모 문서에 넘기고, 부모의 `CommandPalette`가 받아 연다. 미리보기를 iframe으로 넣는 제품은 `standalone.js`를 새로 가져가면 된다.
- **테마 경계:** 테마별 부품 규칙(어두운 테마의 중립 `Badge` 바탕, `Mermaid` 색)이 가장 가까운 `data-theme`을 따른다. 어두운 쪽 안에 `data-theme="light"` 상자를 두면 그 안은 밝은 규칙으로 그려진다. `data-preset` 안의 `data-theme` 상자에도 프리셋 값이 다시 걸린다. 쪽 일부만 다른 테마로 보이는 제품은 따로 고칠 것이 없다.
- **문구(`copy.md`):** 복사 실패(「복사하지 못했습니다」·「선택된 글자를 직접 복사해 주세요.」·단추 옆 「선택했습니다」)와 필터 없는 검색 0개(「「<검색어>」와 맞는 결과가 없습니다」·「검색어를 바꿔 보세요.」) 줄을 더했다. 컴포넌트 분류 `Foundations`의 한국어 이름을 「기초」에서 「기본 요소」로 바꿨다(문서 사이트의 토큰·기초 쪽 묶음과 겹치지 않게).
- **토큰:** `check-border`(체크박스·라디오·스위치·슬라이더 손잡이의 꺼진 윤곽, 모든 바탕 위 3:1).
- **Select:** `Armatura.select.open(select, { focus, sheet })`·`close(select)`·`sync(select)`. 목록은 ↑↓·Home·End·PageUp·PageDown으로 움직이고, 글자를 치면 그 글자로 시작하는 항목으로 간다(한글은 첫소리로도 맞춘다). Enter·Space로 고르고 Esc로 닫는다. 고르면 원본에서 `input`·`change`가 난다. 값이 빈 첫 항목(「선택해 주세요」)이 골라져 있으면 트리거 글자가 옅다.
- **build_dist:** `Armatura.register(이름, 함수, { selector })`로 붙는 행동도 `--pick` 의존에 들어간다. 미리보기나 다른 부품 스크립트가 그 선택자의 `ui-` 클래스를 쓰면 담는다.
- **변형:** `ui-badge--subtle`(회색 바탕, 점만 상태색), `ui-alert--outline`(흰 바탕, 테두리, 아이콘만 상태색), `ui-stat-group--joined`(통계 타일을 한 면으로), `ui-stat-group[data-format="exact|compact"]`, `ui-card--product`와 `ui-card__price`(상품 격자 카드), `ui-progress-track`과 `ui-progress__mark`(진행 막대 위 「오늘」 눈금), `ui-heading--display-lg`(랜딩 첫 제목), `ui-table-wrap--stack`·`ui-table--stack`(마크업 표 쌓기).
- **차트:** `series[].role = "current" | "comparison"`(비교 계열이 함께 있을 때 지금 계열은 키 색, 비교 계열은 회색. 계열이 하나뿐이면 `data-1`), `spec.highlight`(한 계열 막대 차트에서 막대 하나만 키 색), `spec.partialFrom` 또는 행의 `partial: true`(집계가 끝나지 않은 구간을 옅은 막대·점선으로).
- **차트:** 행의 `note`·`tone`(상태 글자 「 · 예산 넘음」을 값 라벨 뒤에 tone 글자색으로 붙인다. 막대 색은 그대로). 480px 미만 가로 막대는 이름·값을 막대 위 한 줄로 올린다. 선 끝 이름이 그려지면 범례를 숨긴다.
- **Badge:** 아이콘 단추(`ui-btn--icon`) 안 마지막의 `ui-badge--count`가 아이콘 오른쪽 위 모서리에 겹쳐 붙는다. 어두운 테마의 중립 배지 바탕이 `surface-raised`이고, 고른 행·지금 행 안에서는 한 단계 더 밝은 `control-selected`다.
- **Table:** 열 묶음 머리(`th[scope="colgroup"]`)가 13px 600 글자에 `bg-subtle` 바탕이다. 여러 칸을 덮는(colspan) 고정 열 칸에는 세로선을 긋지 않는다. 고대비 모드에서 쌓인 행 사이 선을 `CanvasText` 아래 테두리로 긋는다. 쌓인 표(`ui-table--stack`)에 칸 종류 `data-narrow="block"`이 생겼다. 설명 문장·견본처럼 긴 칸이 1행 아래에서 한 줄을 다 쓰고, 「·」로 잇지 않는다. `data-label="쓰임"`을 달면 그 글자가 칸 위 작은 이름표가 된다(열 머리가 숨으므로).
- **끝까지 붙기 끄기:** `data-bleed="off"`를 요소나 조상에 달면 600px 미만에서도 상자 그대로다. 표 감싸개·카드 목록·한 면 요약 묶음·테두리 알림·쪽 안 분할 선택이 모두 이 표시를 따른다.
- **문서(개편안 2):** `README.md` 「글자」 표와 굵기·요약 숫자·좁은 폭 절 제목 규칙, 「색 — 두 층」의 선 두 단계·조작 요소 테두리·체리 세 자리, 차트 그리기 규칙, 「면과 그림자」의 상자 안 상자 금지, 「배치」의 600px 미만 끝까지 붙기. `patterns.md`의 「쪽 머리」(상단 막대 제목과 h1, 휴대폰 주 동작 자리)·「도구 줄」·쌓인 행 두 줄 규칙. `copy.md`의 좁은 폭 검색 자리표시와 「짧게 쓰는 문구」. `USING.md`의 `--page-gutter` 쓰는 법.
- **FilterBar:** 거르기 묶음에 `data-narrow="sheet"`를 달면 600px 미만에서 「필터 N」 단추 뒤 시트로 접힌다.
- **DataTable:** `th[data-narrow="title|end|meta|hide"]`, `data-narrow-select`, `Armatura.datatable.setCurrent(표, 키 | null)`(상세를 연 행에 `aria-current="true"`, 표시가 있는 동안 ↑↓가 옆 행 상세를 연다). 행 키보드 이동(↑↓ Home End Enter).
- **누름 표시:** 단추·토글 단추·분할 선택 칸·필터 칩은 누르는 동안 `scale-medium`(0.97)으로 줄어든다. 행·메뉴 항목·탭·날짜 칸·트리 항목은 누르는 동안 `surface-pressed`를 칠한다.
- **접근성:** 고대비 모드(`forced-colors`)에서 선택 상태는 `SelectedItem` 윤곽, 포커스는 `Highlight`. 손가락 화면에서 아이콘 단추·`xs` 단추의 누름 범위가 44px.
- **문서:** `README.md`의 「사진」 절, `patterns.md`의 「상태 낱말을 색에 놓는 대응표」·「390px 목록 화면」·「데이터 화면의 밀도」, `copy.md`의 「위치 단어와 조작 설명」, `README.md` 부품 수 자동 채움(`<!-- count:components -->`).
- **서식:** `Armatura.format.day(v, now?)` — 「12월 3일」, 해가 다르면 「2025년 12월 3일」.
- **문서:** `README.md` 「접근성」의 「정보를 `title` 말풍선에만 두지 않는다」, `copy.md`의 상대 시각·말풍선 줄.

### 390px에서 달라지는 것

| 부품 | 390px에서 |
| --- | --- |
| 글자 | 본문 16px, 표 칸 14px |
| `FilterBar` | 첫 줄에 검색 칸·「필터 N」·동작 아이콘. `data-narrow="sheet"` 묶음은 시트로 |
| `DataTable` | 행이 두 줄 목록(1행 제목·끝 칸, 2행 meta). 행 최소 높이 44px, 가로 스크롤과 고정 열은 꺼짐 |
| `DataTable` 일괄 동작 줄 | 두 줄로 고정. 1행은 「N건 고름」과 오른쪽 끝 「고르기 해제」, 2행은 일괄 동작 단추이고 첫 글자 단추가 「N건 고름」과 같은 선에서 시작한다. 단추가 그때그때 감겨 해제 단추만 둘째 줄 끝에 떨어지던 것을 고쳤다 |
| `Table` | 기본은 지금처럼 가로 스크롤. `ui-table--stack`을 달면 `DataTable`처럼 쌓임. 1행 끝 칸(`end`)이 없는 쌓인 행에서 제목 칸이 폭 0으로 줄던 것을 고쳤다(제목 칸 최소 폭 1px) |
| `ActionBar` | 스크롤 상자 바닥에 붙음. 단추 높이 48px, 폭을 반씩 |
| `AppShell` | 767px 이하에서 사이드가 숨고 서랍으로 열림(전과 같음). 서랍 안 지금 항목은 `accent-soft` |
| `ui-stat-group--joined` | 2열, 칸 사이에만 1px `border-subtle` 선. 바깥 상자 없이 화면 끝까지 붙는다 |
| `ui-table-wrap`·`ui-list--card` | 바깥 상자 없이 화면 끝까지 붙는다. 행 글자가 쪽 제목과 같은 x=16에서 시작한다. 카드·대화상자·서랍·시트 안은 상자 그대로 |
| `ui-alert--outline` | 아이콘을 제목 옆에 두고, 상자 대신 옅은 상태색 띠로 화면 끝까지 붙는다. 본문이 x=16에서 시작한다 |
| `ui-alert`(옅은 바탕) | 아이콘을 제목 옆에 두고, 본문 글·단추가 상자 안쪽 여백 16에서 시작한다. 상자 모양은 그대로다 |
| 아이콘 단추 위 건수·「+N」 | 건수 배지는 아이콘 오른쪽 위 모서리에만 겹친다. +N은 보이는 모양 그대로 누를 영역이 44×44px다 |
| `SegmentedControl` | 44px. 쪽 안 분할 선택이 넘치거나 목록·표 바로 위에 있으면 화면 끝까지 밀리고, 넘칠 때 오른쪽 끝 24px를 흐린다 |
| `Pagination`·DataTable 바닥 줄 | 「이전 · 1 / 7 · 다음」만 가운데. 건수 글자는 숨는다 |
| `Select` | 손가락 화면이면 목록을 바닥 시트로 연다. 항목 높이 48px, 시트 제목은 칸 이름표. 바닥 시트(「필터」 시트 등) 안의 선택 상자는 시트를 겹쳐 쌓지 않고 팝업으로 연다 |
| `Heading`·절 제목 | `ui-heading--2` 18/26 600, `ui-heading--3`·카드 제목·절 제목 17/24, 절 안 소제목 16/24, 500px 이하 `ui-heading--1` 24/32 |
| `AppShell` 본문 | 위 여백 24px(767px 이하), 앱 틀 안 `ui-container`는 여백 0으로 본문 여백을 물려받는다 |
| `ui-heading--display-lg` | `display` 크기(36/44)로 내려감 |
| 손가락 화면 전체 | hover 모양이 누른 뒤 남지 않음. 기본 단추·입력 칸과 작은 컨트롤 44px |

### 알려진 한계

- `Tag` 지우기 단추(16px)와 `Slider` 손잡이(18px)는 누름 범위를 44px로 넓히지 않았다. 이웃 요소와 누름 범위가 겹친다.
- `DataTable` 쌓기에서는 열 머리를 화면에서 숨기므로 정렬 단추가 보이지 않는다. 좁은 폭용 정렬 선택은 아직 없다.
- 샘플 사이트 상품 사진은 바꾸지 않았다(`README.md`의 「사진」).

## 1 — 2026-12-06

이 기록을 시작한 판이다. `origin/main`을 병합한 시점(커밋 `45264e0`)의 상태이고, 그 전 변경은 `git log`에 있다.
