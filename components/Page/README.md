쪽의 위·아래·좌우 여백과 큰 덩어리 사이 간격을 주는 쪽 틀(`cherrie-page`)이다. 같은 폴더에 쪽 머리(`cherrie-page-header`)·띠(`cherrie-band`)·왼쪽 탐색 틀(`cherrie-page-shell`)이 있다.

## 언제 쓰나

<!-- 쓰지 않을 때: 없음 -->

- 화면 하나의 본문을 감쌀 때 쓴다. 제품 CSS가 `app-main`·`app-page`·`app-band` 같은 감싸개를 두지 않고 이 틀을 쓴다.
- 쪽 제목·설명·동작 단추를 묶을 때 `cherrie-page-header`를 쓴다. 화면마다 `cherrie-heading-group`·`cherrie-heading-row`를 조립하지 않는다.
- 랜딩처럼 화면 폭을 가로지르는 구역을 쌓을 때 `cherrie-band`를 쓴다.
- 공개 문서처럼 상단 막대 아래 왼쪽에 탐색을 두는 사이트는 `cherrie-page-shell`을 쓴다. 디자인 시스템 문서(system)도 위 막대(`TopNav --full --center`) 아래 이 틀을 쓴다. 업무 화면은 `AppShell`을 쓴다.

## 마크업

```html
<!-- 상단 막대 사이트: 한 열 쪽 -->
<header class="cherrie-top-nav">…</header>
<main class="cherrie-page">
  <header class="cherrie-page-header">…</header>
  …덩어리 또는 절…
</main>

<!-- 앱 틀 사이트: 본문 안의 쪽. 여백은 앱 틀 본문이 준다 -->
<main class="cherrie-app-shell__main">
  <div class="cherrie-page" data-frame="read">
    <header class="cherrie-page-header">…</header>
    <div class="cherrie-page__body">…절…</div>
    <aside class="cherrie-page__aside"><nav class="cherrie-toc cherrie-toc--sticky" data-cherrie="toc">…</nav></aside>
  </div>
</main>

<!-- 띠 쪽 -->
<main class="cherrie-page" data-frame="bands">
  <section class="cherrie-band">…</section>
  <section class="cherrie-band cherrie-band--subtle">…</section>
</main>

<!-- 왼쪽 탐색이 있는 문서 사이트 -->
<header class="cherrie-top-nav cherrie-top-nav--full">…</header>
<div class="cherrie-page-shell">
  <nav class="cherrie-page-shell__nav" aria-label="문서 탐색"><div class="cherrie-sidebar">…</div></nav>
  <main class="cherrie-page" data-frame="read">…</main>
</div>
```

### 쪽 틀과 겉 틀

`data-frame`은 본문 배치만 뜻한다. 값은 셋이고, 없으면 `content`다. 선택자는 언제나 `.cherrie-page[data-frame="…"]`처럼 클래스와 함께 쓴다(`DateRangeInput`의 `data-layout`과 섞이지 않게 이름도 다르다).

| `data-frame` | 배치 | 쓰는 쪽 |
| --- | --- | --- |
| `content`(기본) | 한 열. 표·격자·카드 줄이 쪽 끝선까지 간다 | 목록·설정·상점·예약, 격자뿐인 목록 쪽 |
| `read` | 글 본문(`measure` 680)과 옆 칸(`side-width` 240)을 한 묶음으로 시작선에 붙인다. 옆 칸은 본문 오른쪽 끝에서 `gap-aside` 떨어진다 | 문서 글 쪽, 블로그 글, 커뮤니티 글 |
| `bands` | 화면 폭 띠(`cherrie-band`)를 쌓는다. 쪽 틀은 여백과 간격을 두지 않는다 | 랜딩 |

겉 틀은 `data-frame`이 아니라 어떤 부품을 쓰느냐로 정한다. `AppShell`(사이드 240 + 위 막대 56), `TopNav --full` + `cherrie-page-shell`(왼쪽 탐색 240), `TopNav` 셋이다. 그래서 「앱 틀 안의 읽는 쪽」도 적을 수 있다.

- **여백.** `cherrie-page`는 위 `page-pad-top`, 아래 `page-pad-bottom`, 좌우 `max(page-gutter, (100% − content-max) ÷ 2)`를 준다. 좌우 식은 `Container`·`TopNav` 안쪽·`AppShell` 본문과 같다. 1440px `TopNav` 사이트에서 상표와 쪽 제목이 x=120에서 만난다.
- **앱 틀 안.** `.cherrie-app-shell__main > .cherrie-page`는 여백이 0이다. 앱 틀 본문이 같은 식으로 여백을 이미 준다. 쪽 틀은 배치(`gap-section`, `read` 격자)만 준다.
- **큰 덩어리 사이.** 쪽 머리 ↔ 첫 덩어리, 절 ↔ 절은 `gap-section`이다. 쪽 머리는 아래 여백을 갖지 않는다. `cherrie-page__body`도 자식 사이를 `gap-section`으로 둔다.
- **폭.** `.cherrie-page[data-width="full"]`은 그 쪽만 본문 폭을 `content-max` + 옆 칸 둘(1200 + 240 × 2 = 1680)까지 넓힌다. 열이 7개 이상인 업무 목록 쪽에 단다. 상한이 없으면 2560 화면에서 표가 2,300px로 늘고 남는 폭을 갖는 열 하나에 1,500px이 빈다. 상한보다 넓은 화면에서는 좌우 여백이 같게 가운데에 선다. 겉 틀의 막대도 함께 넓어진다. 앱 틀 안에서는 본문과 상단 막대의 좌우 여백이 모두 `page-gutter` 하나가 되고, `TopNav` 사이트에서는 쪽 틀과 같은 부모 아래의 `TopNav` 안쪽 여백이 `page-gutter`가 된다. 그래서 1920px에서도 막대 제목·상표와 쪽 제목이 같은 x에서 시작한다. 사이트 전체가 읽는 사이트면 `<html data-width="read">`를 단다(`content-max`가 `read-max`가 된다).
- **채우는 읽는 쪽.** `.cherrie-page[data-frame="read"][data-width="fill"]`은 본문 칸이 `measure`에서 멈추지 않고 남는 폭을 받는다. 옆 칸이 있으면 쪽 안쪽 폭 상한이 `content-max` + `gap-aside` + 옆 칸(1200 + 48 + 240 = 1488)이라, 넓은 화면에서 본문 칸 자체가 `content-max`(1200)까지 넓어지고 목차는 그 오른쪽에 선다. 2560px 문서 사이트에서 본문 656~1856, 목차 1904~2144다(전에는 본문이 912에서 멈췄다). 목차는 쪽 안쪽 폭 오른쪽 끝에 붙어 넓은 화면에서도 좌우 여백이 같다. 앱 틀 안에서는 앱 틀 본문 폭(`--_content`)을 같은 상한으로 넓히고, TopNav 사이트에서는 같은 부모 아래 막대(`cherrie-top-nav__inner`)도 같은 상한을 써서 상표와 쪽 제목이 한 세로선에서 시작한다(1920px에서 둘 다 216). 표·코드·견본이 많은 문서 사이트(system)에 단다. 문단(`cherrie-text--prose`·쪽 머리 설명·`cherrie-prose`)도 본문 칸 끝까지 간다(아래 「글 폭」). 2560px에서 본문 칸 1200은 16px 한글 한 줄 약 85~90자다. 읽기에 긴 편이지만 칸을 줄이면 미리보기·표도 함께 줄어 2026-12-08 이전(본문 912)으로 돌아가므로 두었다.
- **옆 칸 자리 잡아 두기.** `.cherrie-page[data-aside="reserve"]`는 옆 칸(목차)이 있든 없든 채우는 읽는 쪽의 옆 칸이 있을 때와 같은 여백(상한 1488)과 칸 나눔(본문 `1fr` + `gap-aside` + 옆 칸 240)을 쓴다. 옆 칸이 없으면 그 칸은 빈다. `data-frame`이 `content`든 `read`든 단다. 쪽마다 목차 유무가 달라도 본문 시작선과 폭이 같아야 하는 문서 사이트(system)의 모든 문서 쪽에 단다. 왼쪽 탐색이 있는 1440px 화면에서 본문 칸은 목차 쪽·목록 쪽 모두 272~1120(848), 2560px에서 656~1856(1200)이다. 쪽 안쪽 968px 미만에서는 빈 칸을 두지 않고 한 열이 된다(채우는 읽는 쪽과 같은 경계). 목록 쪽 격자가 1440px에서 288px 좁아지는 손해가 있다(템플릿 카드가 한 줄에 세 장 → 두 장). 쪽 안쪽 폭이 968을 막 넘는 화면(왼쪽 탐색이 있으면 1208~1295px)에서는 빈 칸이 생기면서 본문 칸이 더 좁은 1200px 화면보다 좁다(1280px 688, 1200px 896). 목차 쪽도 전부터 같으며 쪽끼리 폭은 같다. 앱 틀 안과 `TopNav` 사이트의 막대 정렬은 채우는 읽는 쪽과 같은 짝 규칙을 따른다. `data-width="full"`·`narrow`와 함께 달지 않는다.
- **밀도.** 쪽 여백(`page-pad-*`·`page-gutter`)은 `<html>`과 `.cherrie-page`의 `data-density`만 따른다. 쪽 안의 상자에 단 `data-density`(섬)는 쪽 여백을 바꾸지 않는다.
- **폼 폭.** `FormLayout`은 쪽 틀 안이든 밖이든 놓인 칸의 폭을 그대로 쓴다. 글 끝선(`measure`)에서 왼쪽에 붙어 멈추면 넓은 화면에서 폼 오른쪽만 빈다(아래 「한쪽 빈 상자」). 칸 하나하나의 폭은 필드가 정한다(`cherrie-field--short` 120 · `cherrie-field--medium` 240). 폼을 좁게 두려면 읽는 쪽(`read`)의 옆 칸에 도움말·요약을 두거나, 쪽 전체를 가운데 한 열(`data-width="narrow"`)로 둔다.
- **가운데 한 열.** `.cherrie-page[data-width="narrow"]`는 쪽 머리와 본문을 글 폭(`measure` 680) 한 열에 담고 쪽 안쪽 폭 가운데에 둔다. 한 열 폼·가입 흐름처럼 좁은 내용만 있는 쪽에 단다(커뮤니티 글쓰기, 랜딩 가입, `TemplateForm`). 칸을 억지로 채우지 않고 좌우 여백을 같게 해 1200·1440·2560px에서 균형이 같다. 쪽 제목은 상단 막대 상표와 다른 x에서 시작한다. 쪽 검사 「상표와 쪽 제목」은 이 쪽에서 상표 x 대신 한 열의 좌우 여백이 같은지(1px 안) 잰다. 옆 칸이 있는 읽는 쪽에는 달지 않는다. 쪽 폭이 `measure`보다 좁으면 한 열이 쪽 폭을 다 쓴다.
- **가로 flex 안.** 쪽 틀은 `inline-size` 컨테이너라 안 내용으로 폭을 정하지 못한다. 그래서 `flex: 1 1 auto`로 남는 폭을 받는다. 제품이 짠 가로 flex 줄(사이드바 + 쪽)에 `cherrie-page`를 놓아도 0 폭이 되지 않는다. 세로 flex 줄 안에서는 쪽 틀이 남는 높이를 받는다.
- **바닥글.** 쪽 틀(`cherrie-page`·`cherrie-page-shell`)을 `body`에 바로 둔 사이트는 `body`가 화면 높이(`min-height: 100dvh`)의 세로 flex 줄이 된다(`page.css`의 `body.cherrie-root:has(> .cherrie-page, > .cherrie-page-shell)`). 쪽 틀이 남는 높이를 받아, 빈 상태·오류처럼 내용이 짧은 쪽에서도 바닥글이 화면 아래에 붙는다. 제품 CSS가 `body`를 다시 세로 flex로 짤 필요가 없다. 쪽 검사 「바닥글 위치」가 쪽이 창보다 짧은데 바닥글 아래가 100px 넘게 비면 경고한다.
- **상태 화면.** 빈 상태·오류 화면도 쪽 머리(쪽 제목·설명·주 동작)는 정상 화면과 같게 두고, 목록·본문 자리에만 `EmptyState`를 넣는다(`patterns.md` 「빈·불러오는 중·오류 세 상태 고르기」). 쪽 제목을 「아직 글이 없습니다」 같은 상태 문장으로 바꾸거나 쪽 머리를 지우지 않는다. 쪽 검사 「제목 되풀이」가 잰다.

### 읽는 쪽(`read`)

| | 2560px `AppShell`(`fill`) | 1440px `AppShell`(`fill`) | 1280px `AppShell`(`fill`) | 1200px `AppShell`(`fill`) | 1440px `TopNav` |
| --- | --- | --- | --- | --- | --- |
| 쪽 제목 x | 656 | 272 | 272 | 272 | 120 |
| 본문 | 656~1856(1200) | 272~1120(848) | 272~960(688) | 272~1168(896) | 120~800 |
| 옆 칸 | 1904~2144 | 1168~1408 | 1008~1248 | 접혀 본문 위 한 줄 | 848~1088 |

`AppShell` 두 칸은 `cherrie-page-shell`의 문서 사이트(system)와 같은 자리로, `data-width="fill"`을 단 읽는 쪽이다. `fill`이 없으면 1440px `AppShell`에서 본문 272~952(680), 옆 칸 1000~1240이고 옆 칸 오른쪽 168px이 빈다. 쪽 안쪽 폭이 읽는 묶음(본문 680 + `gap-aside` 48 + 옆 칸 240 = 968)보다 넓은 곳(`AppShell`, `cherrie-page-shell`)에서는 `fill`을 단다. `TopNav` 사이트는 `<html data-width="read">`로 쪽 안쪽 폭을 묶음 폭에 맞춘다.

옆 칸이 없는 읽는 쪽은 빈 옆 칸 자리를 남기지 않는다. 본문 칸이 쪽 안쪽 폭을 다 받고, 문단·카드·폼·단계 표시가 모두 쪽 끝선까지 간다.

- 쪽 안쪽 폭이 896px(본문 최소 608 + `gap-aside` 48 + 옆 칸 240) 이상이면 옆 칸을 둔다. 본문은 608~680 사이에서 남는 폭을 갖는다.
- 채우는 읽는 쪽(`fill`)은 경계가 968px(본문 `measure` 680 + 48 + 240)이다. 본문 칸에 미리보기·표·예시 틀이 놓이므로 본문 칸이 글 폭보다 좁아지기 전에 목차를 접는다. 1200px 화면의 `AppShell`·`cherrie-page-shell`은 안쪽 896이라 목차가 접히고 본문이 896이다. 전에는 목차가 옆에 남고 본문이 608이어서, 화면 견본이 600px 미만 규칙으로 쌓여 보였다.
- 본문 요소는 옆 칸에 들어가지 않는다. 예시 틀 「넓게」(`cherrie-example[data-width="full"]`)를 고르면 그동안 옆 칸을 좁은 폭처럼 접어 쪽 머리 아래 한 줄로 올린다. 칸 나눔은 그대로라 본문 칸 폭이 바뀌지 않고, 고른 예시만 비워진 옆 칸 자리까지 편다(`Example`). 본문 칸을 넓히면 자동 열 격자의 열 수가 늘어 다른 예시가 좁아진다. 쪽 틀은 옆 칸이 옆에 설 때(쪽 안쪽 896px 이상, `fill`은 968px 이상) 본문 자식에 `--_full-extra`(gap-aside + 옆 칸)와 `--_full-ok: 1`을 준다. 전에는 넓은 예시가 목차 칸까지 펴졌고, 붙어 따라오는 목차가 스크롤하면 그 위에 겹쳤다. 캡처 관문 「옆 칸 겹침」이 잰다.
- 896px(`fill`은 968px)보다 좁으면 옆 칸이 쪽 머리 바로 아래, 본문 위로 온다. 옆 칸 안의 `TableOfContents`는 접힌 한 줄이 된다. 목차가 아닌 옆 칸(글쓴이 소개·태그·관련 글)은 `cherrie-page__aside--end`를 달아 본문 뒤로 보낸다. 다 읽은 뒤 이어 갈 곳이라 본문 앞에 두면 글이 화면 아래로 밀린다. 접힘은 `cherrie-page` 컨테이너 쿼리(와 「넓게」 예시)가 정하고, 목차 스크립트는 쪽 틀이나 옆 칸의 폭이 바뀔 때 그 결과(옆 칸의 `--_folded`)를 읽는다.
- 옆 칸은 쪽 머리와 본문 두 줄을 함께 차지한다. 목차가 쪽 머리 높이에서 시작해 본문 끝까지 따라온다. 목차가 쪽 머리와 본문을 합친 것보다 길면 남는 높이는 본문 줄이 받는다. 쪽 머리와 본문 사이는 그대로 `gap-section`이다.
- 본문은 `cherrie-page__body` 하나에 담는다. 절을 쪽 틀에 바로 넣으면 첫 절이 본문 줄이 되어, 목차가 길 때 첫 절과 둘째 절 사이가 벌어진다. 앱 틀 안에서는 목차가 본문 위 여백(`page-pad-top`) 높이에 멈추고, 목차의 스크롤 상자는 앱 틀 본문이다.
- 묶음을 가운데에 놓지 않는다. 옆 칸이 없는 쪽도 본문 x가 같다.
- 끝선은 하나다. 글·표·코드 상자·그림이 모두 본문 오른쪽 끝에서 멈춘다. 옆 칸으로 튀어나오는 덩어리는 없다. `fill` 쪽도 같다(아래 「글 폭」).

### 글 폭

글 폭은 본문 칸이 정한다. 글 묶음이 따로 자르지 않는다.

- 글 묶음 부품(`cherrie-prose`, `cherrie-text--prose`, 쪽 머리 설명 `cherrie-page-header__desc`, 제목 설명 `cherrie-heading__desc`, 폼 설명 `cherrie-form-layout__desc`, 인용 본문, 그림 설명)은 최대 폭(`max-width`)이 없다. 놓인 칸 끝까지 간다.
- 한 줄을 짧게 둘 쪽은 칸을 좁힌다. 읽는 쪽(`read`)의 본문 칸은 `measure`(680)이고, 가운데 한 열(`data-width="narrow"`)과 폭 선의 `data-max="text"`도 칸 자체가 680이다. 칸이 좁으니 글·표·폼이 같은 오른쪽 끝에 선다. 블로그 글(`TopNav` + `data-width="read"`)과 가입 쪽(`narrow`)이 이렇다.
- 폭 선의 `data-span="text"`는 덩어리 하나만 글 폭에서 멈추는 예외다. 랜딩 첫 화면 제목 묶음처럼 쪽 안에 그 덩어리와 나란히 끝선을 견줄 형제가 없을 때만 쓴다(`docs/layout.md` 「폭 선」). 캡처 관문 「오른쪽 끝선 어긋남」은 `data-span="text"`를 단 요소를 뺀다.
- 고친 까닭(2026-12-08): 채우는 읽는 쪽(`fill`) 문서 사이트에서 본문 칸은 1440px 272~1120(848), 2560px 656~1856(1200)인데 문단·목록·쪽 머리 설명만 680에서 끊겨 오른쪽 168~520px이 비었다. 미리보기·표는 칸 끝까지 가서 한 쪽 안의 오른쪽 끝선이 들쭉날쭉했다. 같은 모양이 문서 샘플(docs) 네 쪽, 대시보드·목록 쪽의 제목 설명(`cherrie-heading__desc`, 1200 칸에서 520px 빔), 상점·업무·가계부·예약 쪽의 쪽 머리 설명, 커뮤니티 글 본문(789 칸에서 109px), 문서 사이트 원칙 쪽 목록(`app-rules`)과 기초 쪽 문서 표(남는 폭 열이 없는 표 680)에 있었다.
- 캡처 관문 「오른쪽 끝선 어긋남」(`tools/capture/README.md`)이 글 묶음이 자기 최대 폭 때문에 같은 부모의 형제 블록보다 64px 넘게 짧게 끊긴 것을 잡는다. 글이 실제로 짧은 것(줄이 상한에 닿지 않음)과 좌우 여백이 같은 가운데 한 열은 뺀다.
- `read` 안에서는 글자 역할 셋을 다시 선언한다(`tokens.css`). 쪽 머리 설명(`copy-lead`)이 본문(`copy-prose`) 크기가 되고, `regular`의 표 칸(`copy-cell`)은 `body` 14/22, 절 제목(`heading-section`)은 읽는 글 h2(`heading-prose-2`)가 된다.

### PageHeader

쪽 머리(`cherrie-page-header`)는 자리 넷이다. 1·3·4는 선택이다.

```html
<header class="cherrie-page-header">
  <nav class="cherrie-breadcrumb" aria-label="경로">…</nav>        <!-- 1. 경로, 또는 <p class="cherrie-page-header__label">분류</p> -->
  <div class="cherrie-page-header__row">                          <!-- 2. 제목 줄 -->
    <h1 class="cherrie-page-header__title">주문</h1>
    <span class="cherrie-badge">…</span>
    <div class="cherrie-page-header__actions">…단추…</div>
  </div>
  <p class="cherrie-page-header__desc">…</p>                      <!-- 3. 설명 -->
  <div class="cherrie-page-header__meta">…</div>                  <!-- 4. 메타 줄 또는 쪽 사이 탭 -->
</header>
```

| 자리 | 내용 | 간격 |
| --- | --- | --- |
| 1 | 경로(`Breadcrumb`) 또는 제목에 없는 정보를 담은 작은 라벨(`__label`, 날짜·분류). 둘 중 하나만 둔다 | 아래로 `gap-item` |
| 2 | 제목(`__title`, `heading-page`) + 배지, 오른쪽 끝에 동작 단추(`__actions`) | 제목 ↔ 배지 ↔ 동작 `gap-item`. 줄 높이는 제목 줄 높이다 |
| 3 | 설명(`__desc`, `copy-lead`, 색 `text-2`, 쪽 머리 폭을 다 씀) | 제목에서 `gap-tight` |
| 4 | 메타 줄(`__meta`, 글쓴이·날짜) 또는 쪽 사이 탭 | 위로 `gap-group` |

| | `compact` | `regular` | `spacious` |
| --- | --- | --- | --- |
| 쪽 위 여백(`page-pad-top`) | 24 | 32 | 48 |
| 제목 | 20/28 | 26/32 | 36/44 |
| 설명 | 14/22 | 14/22(`read` 안 16/26) | 17/28 |
| 제목 ↔ 설명 | 4 | 4 | 8 |
| 동작 단추 높이 | 32 | 40 | 40 |
| 동작 단추 자리 | 제목 줄 오른쪽 끝 | 제목 줄 오른쪽 끝 | 설명 아래 줄 |
| 쪽 머리 ↔ 첫 덩어리(`gap-section`) | 24 | 32 | 48 |

- 제목 줄의 동작 단추가 제목 줄보다 높으면(`regular` 40 > 32) 위아래로 음수 여백을 줘 줄 높이를 늘리지 않는다. 그래서 제목 ↔ 설명은 동작 단추가 있든 없든 위 표의 값이다.
- 동작을 설명 아래 줄에 두려면 `__actions`를 제목 줄 밖, 설명 뒤에 둔다(`spacious` 쪽 머리, 띠 제목 묶음). 위로 `gap-group` 떨어진다.
- 쪽 머리 폭이 520px보다 좁으면 제목 줄을 풀어 동작 단추만 설명 아래 줄로 보낸다. 제목과 배지는 한 줄에 남는다.
- 640px 미만에서 `compact`의 제목은 `regular`와 같은 24/32다(`heading-page`의 좁은 폭 값).
- 제목 태그는 쪽의 제목 단계에 맞춘다. 앱 틀 상단 막대에 이미 `h1`(`cherrie-app-shell__title`)이 있으면 쪽 머리 제목은 `h2`다. 글자 모양은 태그가 아니라 `__title`이 정한다.

### Band

- `cherrie-band`는 화면 폭 전체를 쓰는 가로 구역이다. 안쪽 위아래 여백은 `band-pad`(`compact` 48 · `regular` 64 · `spacious` 96, 768px 미만 32·48·64)다. 좌우는 쪽 틀과 같은 식이라 띠 안의 내용이 `content-max` 안에 놓인다.
- 띠 제목 묶음은 `cherrie-page-header`를 쓴다. 제목이 `heading-page`(`spacious` 36)라 띠 소개 문단(`copy-lead`, `spacious` 17)과 2배 넘게 차이 난다. 띠 제목 묶음 ↔ 띠 내용은 `gap-section`이다.
- **바탕이 같은 띠가 이어지면 둘째 띠의 위 여백을 접는다.** 내용 사이가 `band-pad` 한 번이다. 바탕이 바뀌는 띠(`cherrie-band--subtle`, 바탕 `bg-subtle`)에서만 위아래 여백을 모두 둔다.
- 바탕이 바뀌는 띠(`cherrie-band--subtle`)는 위아래 선(`border`)을 긋는다. 밝음에서 `bg`와 `bg-subtle`의 차이가 옅어서다. 이어진 회색 띠 사이에는 선을 한 번만 긋는다.
- `cherrie-band--plain-narrow`를 `cherrie-band--subtle`에 함께 달면 640px 미만에서 띠 바탕이 `bg`, 선이 `border-subtle`이 된다. 띠 안의 움푹한 판(`surface-sunken`)이 좁은 폭에서 화면 끝까지 붙는 띠에 단다. 달지 않으면 회색 띠 위에 회색 판이 두 겹으로 겹친다.
- 띠 제목은 왼쪽 정렬이 기본이다. 가운데 정렬은 히어로나 마지막 가입 띠 하나에만 쓴다.

### Page shell

- `cherrie-page-shell`은 `TopNav --full` 아래에 왼쪽 탐색(`__nav`, `side-width` 240)과 쪽 틀을 놓는다. 탐색은 상단 막대 아래에 붙어 따라오고(`top: bar`), 길면 탐색 안에서 스크롤한다.
- 탐색 바탕은 `AppShell` 사이드와 같은 `bg-side`다. 바탕은 탐색이 짧아도 화면 아래 끝까지 이어진다(틀 자체에 탐색 폭만큼 칠한다). 현재 위치는 `SidebarNav`의 흰 알약(`surface-raised` 면 + `shadow-sm` + 1px 고리, 아이콘 `key`) 그대로이고, 이 틀이 따로 덮지 않는다. hover는 `bg-side-hover`다.
- 틀 안 읽는 쪽의 붙는 목차(`cherrie-toc--sticky`)는 상단 막대 아래 `page-pad-top`에서 멈춘다.
- 탐색 항목의 안쪽 x(항목 왼쪽 + 안쪽 여백, 묶음 라벨과 같은 x)가 상단 막대 상표와 같은 x(`page-gutter`, `regular` 32)다. 아이콘이 없는 항목은 글자가 이 x에서 시작하고, 아이콘이나 트리 펼침 화살표(`TreeList`)가 있는 항목은 그 첫 아이콘이 이 x에 서고 글자는 그 뒤에서 시작한다. 1440px에서 쪽 제목은 x=272다(탐색 240 + 쪽 여백 32). 사이드바 여백은 12 그대로이고 항목 안쪽 여백(`--_item-pad`)이 쪽 여백 − 12(20)로 늘어, 지금 위치 알약은 탐색 칸 가장자리에서 12 들어간 자리에 선다.
- 탐색 칸(`__nav`)이 없는 틀은 빈 회색 칸을 남기지 않고 쪽 틀이 화면 폭을 다 받는다. 구역에 쪽이 하나뿐이라 탐색할 것이 없는 쪽(system의 테마·놀이터)이 이렇다. 쪽 틀의 좌우 여백 식 그대로라 1440px에서 본문이 120~1320, 좌우 여백이 같다.
- `cherrie-page-shell--fold-lg`는 탐색이 서랍으로 가는 폭을 1023px 이하로 넓힌다. 위 막대가 `TopNav --center`이면 그 막대가 메뉴 단추로 접히는 폭과 같아, 메뉴 단추 하나가 구역 링크와 탐색 나무를 함께 연다. 둘 다 화면 폭(`@media`)을 기준으로 해, 스크롤 막대가 폭을 차지하는 브라우저에서도 같은 폭에서 접힌다.
- 768px 미만에서는 탐색이 서랍으로 간다. 탐색 칸을 숨기고, 상단 막대 메뉴 단추(`cherrie-top-nav__toggle`, `data-cherrie-open="서랍 id"`)가 여는 왼쪽 서랍(`Drawer`, `cherrie-drawer--left`)에 같은 `cherrie-sidebar` 나무를 넣는다. `AppShell`의 좁은 폭 탐색과 같은 모양이다. 이 경계는 화면 폭(`@media`)이다.

### ActionBar와 쪽 끝

- 768px 미만에서 쪽 틀의 마지막 자식인 `ActionBar`는 쪽의 아래 여백(`page-pad-bottom`)과 좌우 여백(`page-gutter`)만큼 음수 여백을 쓴다. 줄이 화면 가장자리까지 닿고, 끝까지 내리면 바닥글 윗선에 붙는다. 390px 견본에서 막대 아래 끝과 바닥글 윗선이 같은 y다(`tools/capture/test-page-frame.mjs`).
- 앱 틀 본문 안의 쪽 틀은 아래 여백이 없다. 그 안의 마지막 `ActionBar`는 앱 틀 본문의 여백만큼 낸다(`ActionBar` README).

## 한쪽 빈 상자

상자(카드·패널·쪽 본문) 안에서 덩어리가 놓인 칸보다 좁아 한쪽에 붙으면 반대쪽만 빈다. 이렇게 두지 않는다. 그 자리에 맞게 셋 가운데 하나로 고친다.

- **채우기**: 최대 폭을 풀어 덩어리가 칸을 채운다. 그림·견본·폼·표처럼 늘어나도 읽히는 것.
- **가운데**: `margin-inline: auto`로 좌우 빈 폭을 같게 한다. 달력·휴대폰 틀처럼 늘리면 모양이 깨지는 것.
- **상자 폭 맞추기**: 상자를 덩어리 폭으로 줄인다(`inline-size: fit-content`).

글과 폼은 예외다. 읽는 폭(`measure`)에서 멈춘 글, 말줄임 글, 폼 조작 칸(시작선에 붙는 것이 폼 규칙이다), 640px 미만에서 시작선 16에 붙은 덩어리는 한쪽이 비어도 그대로 둔다. 폼(`FormLayout`)과 쪽 본문 덩어리는 글이 아니라서 `measure`에서 멈추면 위 셋 가운데 하나로 고친다.

테두리 상자 하나로 묶인 칸 줄(한 면 지표 묶음 같은 것)이 감기면 마지막 줄이 첫 줄보다 덜 차지 않게 한다(3 + 1로 두지 않는다). 칸 넷 지표 묶음(`cherrie-stat-group`)은 4열이 들어가지 않으면 2 + 2로 감긴다.

### 캡처 판정

`tools/capture/audit.mjs` `auditPage`의 「한쪽 빈 상자」와 「감긴 마지막 줄」 판정(경고)이 이것을 잰다. `node tools/capture/check-balance.mjs`가 샘플 사이트 모든 쪽과 부품 미리보기(`Template*` 포함)를 1440·1200·700·390px에서 돌리고, 한 건이라도 있으면 실패한다.

- **재는 법**: 어떤 CSS로 좁아졌는지(`max-width`의 px·%·`calc`, `width`, `fit-content`, 그림의 제 폭, 그리드 열 폭)는 따지지 않고 결과 좌표로 본다. 칸은 블록 흐름이면 부모 안쪽 폭, 세로 flex면 부모 안쪽 폭, 그리드면 그 덩어리의 그리드 칸이다. 옆에 다른 칸이 있어도 그 덩어리의 칸 안에서 잰다. 칸 안쪽 폭을 W, 왼쪽 빈 폭을 L, 오른쪽 빈 폭을 R이라 하면 |L − R| ≥ max(24px, W × 8%)일 때 걸린다.
- **줄 묶음 자신**: 그리드의 칸 덩어리들이 차지한 폭이 그리드 안쪽보다 좁아도 걸린다(열 합이 그릇보다 좁거나, 옆 칸이 비었다). 같은 폭 열을 되풀이한 카드 격자의 빈 뒤 칸은 덜 찬 줄이라 여기서 보지 않는다. 앞으로 모으는 가로 flex 줄에 상자 덩어리만 들었는데 줄 폭을 다 쓰지 않아도 걸린다.
- **늘리지 않는 정렬**: `align-items`·`justify-items`가 `start`처럼 내용 폭으로 줄이는 정렬 안에서는 테두리 상자·그림·폭을 못 박은 덩어리만 본다. 글만 든 상자(말풍선)는 글이다.
- **빼는 것**: 읽는 폭(measure 절반 이상)에서 멈춘 글 요소(`p`·제목·`li`·`cherrie-prose`·`cherrie-text`·설명 같은 글 선택자에 맞는 것)와 글만 든 그리드 칸, 읽는 쪽(`read`)·`cherrie-prose` 안에서 `measure`에서 멈춘 글 목록·표, 말줄임 글, 표 칸 안, 폼 조작 칸(`cherrie-field`·입력 칸·단추·폼 안 달력 — 시작선에 붙는 것이 폼 규칙이다), 폭 120px 미만이나 높이 32px 미만인 작은 요소, 줄 안 요소, 띄운 요소, 가로 flex 줄의 칸 하나하나(줄 정렬은 다른 판정이 본다), 들여쓰기(자동이 아닌 `margin`만큼 좁아진 것), 640px 미만에서 시작선에 붙은 덩어리(「390px 수렴」 — 좁은 화면은 시작선 16이 규칙이다), 옆 칸 자리를 잡아 둔 쪽 틀(`cherrie-page[data-aside="reserve"]`)의 빈 옆 칸(위 「옆 칸 자리 잡아 두기」). 폼(`FormLayout`)·쪽 본문 덩어리는 글이 아니라 `measure`에서 멈추면 걸린다. 폭을 일부러 보여 주는 견본은 `data-audit-skip="한쪽 빈 상자: <이유>"`로 뺀다.
- **감긴 마지막 줄**: 테두리 상자 하나로 묶인 칸 줄(한 면 지표 묶음 같은 것)이 감겨 마지막 줄이 첫 줄보다 덜 차면 걸린다(3 + 1). 칸 넷 지표 묶음(`cherrie-stat-group`)은 4열이 들어가지 않으면 2 + 2로 감긴다.
- **옆 칸 자리 잡아 두기**: `data-aside="reserve"` 쪽 틀의 빈 옆 칸은 일부러 비운 자리라 「줄 묶음 자신」 판정에서 뺀다.

### 고친 기록

2026-12-07에 고친 곳이다. 판정을 처음 돌렸을 때 폭별로 168건이 걸렸고, 못 박은 폭과 짧은 글 상자까지 넓힌 뒤 52건이 더 걸렸다. 표 칸의 말줄임 글 28건은 글이라 판정에서 뺐다. 결과 좌표로 재는 판정으로 바꾼 뒤 그리드 열·% 최대 폭·폼·가로 줄·감긴 줄에서 더 걸렸다. 모두 아래처럼 고쳐 0건이 됐다.

| 자리 | 걸린 모습 | 고친 법 |
|---|---|---|
| `Calendar`(예약 「날짜와 시간 고르기」 카드, 업무 「일정」 쪽 카드) | 400px에서 멈춰 왼쪽에 붙고 오른쪽만 39~234px 빔 | 가운데: 부품 기본을 `margin-inline: auto`로. 폼 칸·`FormLayout` 안에서는 라벨 시작선에 붙는다 |
| 쪽 틀 안 한 열 `FormLayout`(가게 설정·팀 초대·글쓰기·주소 입력·댓글 폼, `TemplateForm`) | `measure`(680)에서 멈춰 쪽·칸 오른쪽만 109~520px 빔 | 채우기: 쪽 틀의 폼 `measure` 제한을 없앴다(위 「폼 폭」) |
| 옆 칸 없는 읽는 쪽(가입 네 쪽, 글쓰기 쪽) | 본문 묶음이 680에서 멈춰 빈 옆 칸 자리 304~520px이 빔 | 채우기: 옆 칸이 없으면 본문 칸이 쪽 폭을 받는다(위 「읽는 쪽」) |
| 문서 샘플(docs) 네 쪽, `Page`·`TemplateDocs` 미리보기의 앱 틀 읽는 쪽 | 읽는 묶음(968)이 쪽 안쪽(1136)보다 좁아 오른쪽 168px 빔 | 채우기: `data-width="fill"` |
| 커뮤니티 글 머리, 상점 주문 완료 덩어리, `TemplateSettings` 패널 | 제품 CSS가 `measure`에서 멈춰 칸 오른쪽만 109~422px 빔 | 채우기: 제품 CSS의 최대 폭을 지움 |
| 한 면 지표 묶음(상점·가계부 첫 쪽 700px) | 칸 넷이 3 + 1로 감겨 테두리 안 오른쪽 445px 빔 | 2 + 2로 감김(`cherrie-stat-group` 칸 넷 규칙) |
| 부품 미리보기 47개와 `Link`의 맨 바깥 견본 묶음(`pv-stack`·`pv-col`·`pv-page`·`pv-box`) | 넓은 화면에서 왼쪽에 붙고 오른쪽만 빔 | 가운데 |
| `Calendar`·`Timer` 미리보기의 견본 줄, `Calendar` 두 달 견본 | 줄·카드가 왼쪽에 모여 오른쪽 3분의 1~558px 빔 | 가운데(줄과 묶음) |
| `Table` 미리보기 밀도 견본의 좁은 표, `ActionBar`·`Button`·`Stepper`·`TableOfContents`·`Text` 미리보기의 좁은 폭 견본 | 이름표와 함께 왼쪽에 붙음 | 가운데(이름표와 견본을 한 묶음으로) |
| `ActionBar`·`DataTable`·`FilterBar`·`List`·`MobileNav`·`RowList`·`Table` 미리보기의 390px 휴대폰 틀, `OverflowList`·`SegmentedControl`의 300px 넘침 견본, `Stepper` 세로 견본 | 못 박은 폭이라 왼쪽에 붙음 | 640px 이상에서 가운데(이름표와 틀을 틀 폭으로 묶어). 640px 미만은 시작선 16 |
| `Text` 미리보기 「숫자 정렬」 카드 | 160px 숫자 칸이 카드 왼쪽에 붙음 | 상자 폭 맞추기 |
| 문서 사이트 「레이아웃」 쪽 여백 그림(`app-gutter__screen`) | 320px에서 멈춰 칸 오른쪽만 빔 | 채우기 |
| 문서 사이트(system)의 목록 쪽과 목차가 셋 미만이라 숨는 쪽(2026-12-09) | 1440px 본문이 목차 쪽 848 · 목록 쪽 1136, 2560px 시작선이 656 · 800으로 갈려 쪽을 넘길 때 본문이 넓어졌다 좁아졌다 함 | 모든 문서 쪽에 `data-aside="reserve"`(위 「옆 칸 자리 잡아 두기」) |
| `Cover`(960px 고정 표지 그림), `Stack` 정렬 견본의 120px 칸 | 폭 자체가 보여 줄 대상 | `data-audit-skip`에 이유 |

## 좁은 폭

- 768px 미만에서 쪽 좌우 여백은 세 밀도 모두 16, 위·아래는 `page-pad-top-narrow`·`page-pad-bottom-narrow`다. 앱 틀 안에서는 앱 틀 폭(767px 이하)으로 바꿔 끼운다.
- 640px 미만에서 쪽 안의 표 감싸개·카드 목록·한 면 요약 묶음은 쪽 여백만큼 밖으로 나가 화면 끝까지 붙는다. 행 글자가 쪽 제목과 같은 x=16에서 시작한다.
- `read` 쪽은 쪽 안쪽 폭 896px 미만(`fill`은 968px 미만)에서 한 열이 된다(위 「읽는 쪽」).

## 움직임

없다.

## 소비자가 주는 것

- 쪽 머리의 제목·설명·동작, 본문 덩어리, 읽는 쪽의 옆 칸 내용(목차·요약).
- 쪽 제목 단계(`h1`·`h2`). 앱 틀 상단 막대에 `h1`이 있으면 쪽 머리는 `h2`다.
- 사이트 밀도(`<html data-density>`)와 폭 속성(`data-width`).

## 해야 할 것

- 절 제목과 그 아래 표·미리보기를 한 `Section` 안에 둔다. 절 제목 아래 간격(`gap-block`)이 절 위 간격(`gap-section`)보다 작아야 제목이 아래 내용에 붙어 읽힌다.
- 한 쪽에 `cherrie-page` 하나만 둔다. 쪽 틀 안에 쪽 틀을 겹치지 않는다.
- 열이 7개 이상인 업무 목록 쪽은 `data-width="full"`을 단다.

```html
<section class="cherrie-section" aria-label="최근 주문" style="inline-size: min(100%, 280px)">
  <div class="cherrie-section__header"><div class="cherrie-section__heading"><div class="cherrie-section__titleline"><h2 class="cherrie-section__title">최근 주문</h2></div></div></div>
  <div class="cherrie-table-wrap"><table class="cherrie-table"><tbody><tr><td>#1042</td><td class="cherrie-table__num">12,900원</td></tr></tbody></table></div>
</section>
```

## 하지 말 것

- 쪽 머리 1번 자리에 경로와 분류 라벨을 함께 두지 않는다. 둘 중 하나만 둔다.
- 제품 CSS로 쪽 틀의 여백이나 `--cherrie-page-gutter`·`--cherrie-page-pad-*`를 다시 선언하지 않는다. 여백을 바꿔야 하면 사이트 밀도를 고른다(`scripts/check_spacing.py`가 샘플에서 실패로 잡는다).
- `read` 묶음을 가운데에 놓지 않는다. 목록 쪽에서 글 쪽으로 넘어갈 때 쪽 제목의 시작선이 옮겨 간다.
- 옆 칸으로 튀어나오는 넓은 덩어리를 두지 않는다. 넓은 표는 자기 상자 안에서 가로로 스크롤한다(`cherrie-table-wrap`).

```html
<div class="cherrie-stack cherrie-stack--4">
  <nav class="cherrie-breadcrumb" aria-label="경로"><ol class="cherrie-breadcrumb__list"><li class="cherrie-breadcrumb__item"><a class="cherrie-breadcrumb__link" href="#">설정</a></li></ol></nav>
  <span class="cherrie-badge">관리</span>
  <h1 class="cherrie-heading cherrie-heading--1" style="margin: 0">알림</h1>
</div>
```

