사이드바·상단 막대·본문·오른쪽 상세 패널로 이루어진 앱 바깥 틀이다. 스크롤은 본문만 한다(`--window`는 창이 스크롤한다).

## 언제 쓰나

- 로그인한 뒤의 업무 화면 전체 틀에 쓴다. 쪽이 많은 앱형 문서도 이 틀(`--window`)을 쓸 수 있다. 위 막대가 화면 폭 전체를 가로지르고 그 아래에 탐색이 오는 문서 사이트(system)는 `TopNav --full` + `cherrie-page-shell`이다.
- 폭에 따라 사이드바가 고정 → 아이콘만 → 서랍으로 바뀐다. 기준은 화면이 아니라 `cherrie-app-shell` 상자의 폭이다.

### 쓰지 않을 때

- 공개 페이지는 `TopNav`를 쓴다.

## 마크업

```html
<div class="cherrie-app-shell cherrie-app-shell--rail" data-cherrie="app-shell">
  <a class="cherrie-app-shell__skip" href="#main">본문으로 건너뛰기</a>
  <div class="cherrie-app-shell__grid">
    <div class="cherrie-app-shell__side"><nav class="cherrie-sidebar" data-cherrie="sidebar" data-select data-cherrie-sync="main-nav" aria-label="주 메뉴">…</nav></div>
    <header class="cherrie-app-shell__top">
      <button class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-app-shell__menu" data-cherrie-open="drawer" aria-label="메뉴 열기">…</button>
      <h1 class="cherrie-app-shell__title">홈</h1><div class="cherrie-app-shell__spacer"></div>
      <div class="cherrie-app-shell__actions">…</div>
    </header>
    <main class="cherrie-app-shell__main" id="main" tabindex="-1">…</main>
    <aside class="cherrie-app-shell__detail" id="detail" aria-label="상세" hidden>…</aside>
  </div>
  <dialog class="cherrie-overlay cherrie-overlay--drawer cherrie-app-shell__drawer" id="drawer" data-cherrie="drawer" aria-label="주 메뉴">
    <section class="cherrie-drawer cherrie-drawer--left" data-cherrie-part="panel">…<nav class="cherrie-sidebar" data-cherrie="sidebar" data-select data-cherrie-sync="main-nav">…</nav></section>
  </dialog>
</div>
```

- 1024px 이상: 사이드바 240px 고정. 상세 패널은 오른쪽 320px 열이다.
- 768px 이상 1024px 미만: 기본은 같은 사이드바. `cherrie-app-shell--rail`이면 64px 아이콘 막대가 되고, 글자는 화면 낭독기용으로만 남는다. 상세 패널은 본문 위에 뜬다.
- 768px 미만: 사이드바가 숨고 `__menu` 단추가 `Drawer`를 연다. `__menu`는 위 내비게이션의 메뉴 단추(`cherrie-top-nav__toggle`)와 같은 40px(`control-md`)다. 상단 막대의 다른 단추는 32px(`control-sm`) 그대로다.
- 서랍 안 사이드바(`cherrie-app-shell__drawer`)는 휴대폰 메뉴(`MobileNav`의 전체 화면 메뉴)와 한 모양이다. 좌우 여백 16px이 시작선이고 눌리는 행(`cherrie-sidebar__list`, `cherrie-tree`)은 8px 밖으로 나가 글자가 그 선에 선다. 항목 글자 15px/24px·높이 `control-lg`다. 서랍 면은 넓은 화면의 사이드와 같은 `bg-side`이고, 현재 쪽도 같은 흰 알약이다.
- 높이는 부모가 준다. 앱에서는 `height: 100dvh`인 부모 안에 둔다.
- 틀 안의 두 사이드바(넓은 화면 자리와 서랍 속)는 한쪽에서 고른 항목이 다른 쪽에도 지금 쪽으로 표시된다. 틀 밖의 막대와 맞추거나 틀 안의 사이드바를 따로 두려면 `data-cherrie-sync`로 이름을 준다(같은 이름끼리 맞춘다). 서랍 안 링크를 누르면 서랍이 닫힌다.

## 사이드와 본문의 바탕

- 사이드 영역(`__side`)은 회색 `bg-side`, 본문(`__main`)은 흰 `bg`다. 두 영역 사이에는 선이 없다. 바탕 차이가 경계다.
- 사이드 안 현재 항목(`aria-current="page"`)은 흰 알약이다. 뜬 면(`surface-raised`, 밝은 테마는 흰 면)에 `shadow-sm`과 1px `border` 고리를 두고, 글자 `text` 600, 아이콘 `key`(마크업에서 `data-weight="fill"`), 개수 `text-2`다. 아이콘 막대(`--rail`, 768px 이상 1024px 미만)와 서랍의 현재 항목도 같은 알약이다.
- 알약·hover·눌림은 사이드바(`SidebarNav`)가 정한다. 앱 틀은 따로 덮지 않는다. 그래서 앱 틀 사이드, 왼쪽 탐색 틀(`cherrie-page-shell`), 단독 사이드바의 현재 위치가 같은 계산 스타일이다.
- 사이드 안 hover는 `bg-side-hover`, 눌림은 `surface-pressed`다. `surface-hover`는 회색 사이드 위에서 거의 보이지 않아 쓰지 않는다. hover는 마우스가 있는 화면(`@media (hover: hover)`)에서만 칠한다.
- 어두운 테마에서는 본문 `bg`(16%)보다 사이드 `bg-side`(`neutral-900`, 22%)가 밝아 1.12:1 로 갈린다. 18.5%일 때는 1.04:1 이라 사이드와 본문이 한 면으로 보였다. 현재 항목은 `surface-raised`(`neutral-800`, 옆 띠와 1.23:1)에 1px `border` 고리이고, hover는 그보다 옅은 `neutral-850`(1.07:1)이다. 알약을 `surface`(24.5%)로 두면 옆 띠와 1.07:1 이라 고리로만 갈리고 hover보다 어두웠다.

## 좁은 폭

기준은 화면이 아니라 `cherrie-app-shell` 상자의 폭이다(`@container cherrie-app-shell`).

- 1024px 이상: 사이드 240px 고정. 상세(`__detail`)는 본문 오른쪽 320px 열로 열리고 본문이 그만큼 좁아진다. 목록 화면은 행을 누르면 `Cherrie.get(뿌리).openDetail("detail", 누른 행)`을 부르고, 상세 안의 닫기 단추에 `data-cherrie-close`를 단다. 본문의 `[data-collapse]` 열은 상세가 열린 동안 접힌다. 상세가 열려 있는 동안 상단 막대의 좌우 여백은 본문 열 기준으로 잰다. 제목은 본문 열 왼쪽 끝선, 막대의 단추는 본문 열 오른쪽 끝선에 선다.
- 768px 이상 1024px 미만: 상세는 본문 위에 그림자(`shadow-lg`)를 두고 뜬다. 본문 폭은 그대로다.
- 767px 이하(390px 휴대폰 포함): 사이드가 숨고 상단 막대의 `__menu` 단추가 서랍을 연다. 상단 막대·본문의 쪽 여백 셋(`--cherrie-page-gutter`·`--cherrie-page-pad-top`·`--cherrie-page-pad-bottom`)이 좁은 값(`-narrow`)으로 바뀐다. `regular`에서 좌우 16px, 위 24px(넓은 화면 32px), 아래 32px(넓은 화면 48px)이다. `__menu`의 아이콘은 누를 영역만큼 왼쪽으로 나가 16px 선에 닿는다. 검색 칸은 돋보기 단추(`__search-icon`)로 바뀐다. 상세는 화면 폭 전체(`min(320px, 100%)`)를 덮는다.
- 서랍 면은 `bg-side`라 현재 항목이 넓은 화면과 같은 흰 알약이다.
- 본문 바닥에 주 동작 단추를 붙이려면 `__main`의 마지막 자식으로 `ActionBar`(`cherrie-action-bar`)를 둔다. 767px 이하에서 본문 스크롤 바닥에 붙고, 본문 여백만큼 음수 여백을 써서 좌우 가장자리까지 닿는다.

## 창 스크롤(`--window`)

긴 글을 읽는 문서 사이트는 `cherrie-app-shell--window`를 단다. 본문 상자 대신 창이 스크롤한다.

- 사이드와 상단 막대는 창 위쪽에 붙어 따라온다(`position: sticky`). 사이드가 길면 사이드 안에서 스크롤하고, 사이드 이름 줄은 위에 남아 상단 막대 아래 선과 한 줄로 이어진다.
- 높이는 내용이 정한다. 부모에 `height: 100dvh`를 두지 않는다.
- 주소의 `#절`, 뒤로 가기의 스크롤 자리, 브라우저 찾기가 창 기준으로 동작한다. `#절`로 갈 때 절 제목이 막대 아래에 가리지 않게 창의 `scroll-padding-top`이 막대 높이 + 16이다.
- 읽는 쪽 틀(`cherrie-page[data-frame="read"]`)의 목차는 상단 막대 아래 `page-pad-top` 자리에 멈추고, 지금 읽는 절은 창 스크롤로 정한다.
- 업무 화면(목록·상세)은 기본 모양(본문 상자가 스크롤)을 쓴다. 상세 칸과 `ActionBar`가 본문 상자를 기준으로 붙는다.

## 행동

- 사이드바 두 벌(데스크톱·서랍)의 선택 항목을 맞춘다. 서랍에서 고르면 서랍이 닫힌다.
- 단추 `data-cherrie-toggle="상세 id"`가 상세 패널을 열고 닫고 `aria-expanded`를 맞춘다. 패널 안 `[data-cherrie-close]`도 닫는다. `Cherrie.get(뿌리).toggleDetail(id)`.
- 서랍은 `Drawer`의 규약 그대로다(Esc, 포커스 가두기와 복귀).

## 움직임

서랍은 `Drawer`와 같다. 열림 `duration-slow`, 닫힘 `duration-medium`, `blur-small`. 건너뛰기 링크는 `duration-quick`으로 나타난다.

## 소비자가 주는 것

- 사이드바 항목, 상단 막대 내용, 본문, 상세 내용. 사이드바 항목은 서랍에 같은 순서로 한 벌 더 둔다.

## 해야 할 것

- landmark를 지킨다: `nav`·`header`·`main`·`aside`. 건너뛰기 링크가 `main`을 가리키게 한다.
- 본문은 `content-max`(1200px)에서 멈추고 가운데에 놓인다. 좌우 여백은 「쪽 여백(`--cherrie-page-gutter`, `regular` 32px)」과 「최대 폭을 넘는 만큼의 절반」 중 큰 값이고, 상단 막대도 같은 식이라 상단 막대의 제목과 본문의 제목이 한 세로선에서 시작한다. 끝까지 쓰려면 `.cherrie-app-shell { --_content: 100%; }`.
- 상세 칸은 **목록을 떠나지 않는 상세**다(`patterns.md`). 막이 없고 본문은 계속 눌린다. `Cherrie.get(뿌리).openDetail(id, opener)`로 열면(`opener`는 닫을 때 포커스를 돌려줄 요소나 그 id. id가 없는 요소에는 `cherrie-back-<번호>` id 를 달아 준다) 옆에서 미끄러져 들어오고 머리(`cherrie-app-shell__detail-head`, 56px: `__detail-title`·닫기)로 포커스가 간다. Esc·닫기(`data-cherrie-close`)는 opener 로 포커스를 돌려준다. `closeDetail(id)`·`toggleDetail(id)`도 있다. 뿌리는 `data-cherrie="app-shell"`이 달린 요소다.
- 상세가 열리면 본문 안의 `[data-collapse]` 요소(표의 덜 중요한 열)가 접힌다. 접히는 값은 상세가 갖는다.
- 행 하나를 읽는 넓은 상세는 `cherrie-app-shell--wide-detail`(480px)이다. 기본은 320px.
- 사이드바 이름 줄(`cherrie-sidebar__brand`)은 상단 막대와 같은 높이(56px)에 같은 아래 선을 둔다. 두 선이 한 줄로 이어진다.

```html
<div class="cherrie-stack cherrie-stack--4">
  <a class="cherrie-link" href="#main">본문으로 건너뛰기</a>
  <code class="cherrie-code">&lt;nav&gt;</code> 주 메뉴 · <code class="cherrie-code">&lt;header&gt;</code> 상단 막대 · <code class="cherrie-code">&lt;main id="main"&gt;</code> 본문 · <code class="cherrie-code">&lt;aside&gt;</code> 상세
</div>
```

## 하지 말 것

- 본문 말고 `body`가 스크롤하게 하지 않는다.
- 서랍 안 사이드바에 데스크톱과 다른 항목을 두지 않는다.

```html
<div class="cherrie-stack cherrie-stack--4">
  <code class="cherrie-code">body { overflow: auto }</code>
  <span class="cherrie-text cherrie-text--sm cherrie-text--muted">본문 대신 문서 전체가 밀려 상단 막대와 사이드바가 함께 사라진다</span>
</div>
```

## 상단 막대 높이

상단 막대 안의 단추는 CSS가 `control-sm`(32px)로 맞춘다. 검색 칸은 `cherrie-input--sm`을 쓴다. 한 줄에 놓인 조작 요소의 높이를 하나로 맞추기 위해서다. 손가락 화면과 640px 미만 폭에서는 아이콘 단추가 `control-md`, 글자가 든 단추(「검색」)가 `control-h`(44px)로 커진다(2026-12-07).

## 쪽 여백 전달(`--cherrie-page-gutter`)

- `__main`의 좌우 최소 여백은 밀도 역할 `--cherrie-page-gutter`다(넓은 화면 `regular` 32px · `compact` 24px, 앱 틀이 767px 이하이면 `--cherrie-page-gutter-narrow` 16px). 위·아래 여백은 `--cherrie-page-pad-top`·`--cherrie-page-pad-bottom`이다.
- 안의 부품은 이 값을 읽는다. 640px 미만에서 표(`cherrie-table-wrap`)·카드 목록(`cherrie-list--card`)·한 면 요약 묶음(`cherrie-stat-group--joined`)·테두리 알림(`cherrie-alert--outline`)은 이 값만큼 음수 여백을 써서 화면 끝까지 붙고, 행 글자는 쪽 제목과 같은 선(16px)에서 시작한다. 바닥 `ActionBar`도 이 값으로 가장자리까지 닿는다.
- 본문 안에 좌우 여백이 다른 상자를 새로 만들면 그 상자에서 `--cherrie-page-gutter`를 다시 정한다.

## 머리 막대

- 제목(`__title`)은 `heading-3` 크기에 `text`·600이다. 같은 가게·화면 이름이 앱 틀 안팎에서 같은 무게로 보인다.
- 동작 묶음 안의 글자 링크(`a.cherrie-btn--text`)는 `text-2`다. 제목보다 흐리게 둔다. 글자 단추는 좌우 여백이 없어, 옆 단추와의 사이를 16px(간격 4 + 12)로 벌린다.
- 막대 바탕은 본문과 같은 `bg`다. 어두운 테마에서도 막대만 밝은 띠가 되지 않고, 구역은 아래 1px `border`로만 나뉜다.

## 선 두 단계

- 묶음 안의 선(표 행 사이, 목록 구분선, 요약 칸 사이, 카드 발 위 선)은 `border-subtle`, 바깥 틀과 열 머리 아래는 `border`다.
- `border-subtle`은 흰 바탕 기준의 옅은 선이라 회색 사이드와 떠 있는 면 위에서는 거의 사라진다. 그래서 `__side`·`cherrie-popover`·`cherrie-menu`·`cherrie-dialog`·`cherrie-drawer`·`cherrie-bottom-sheet__panel`·`cherrie-mobile-menu__panel` 안에서는 `--cherrie-border-subtle`을 `--cherrie-border`로 덮는다. 이 규칙은 언제나 들어가는 `00-base.css` 한 곳에 있다. 그래서 `--pick`으로 AppShell 없이 만든 묶음에서도 대화상자·시트 안 선이 `border`다.
