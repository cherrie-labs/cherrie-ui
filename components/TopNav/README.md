서비스 이름·주요 링크·동작을 가로로 놓은 위쪽 내비게이션 막대다. 스크롤하면 그림자가 생긴다.

## 언제 쓰나

- 공개 사이트나 사이드바 없는 앱의 맨 위에 쓴다.
- 막대 폭이 768px 미만이면 링크가 접히고 메뉴 단추(`cherrie-top-nav__toggle`)가 `MobileNav`의 전체 화면 메뉴를 연다.

### 쓰지 않을 때

- 사이드바가 있는 업무 앱은 `AppShell`이다.

## 마크업

```html
<header class="cherrie-top-nav" data-cherrie="top-nav">
  <div class="cherrie-top-nav__inner">
    <button class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle" data-cherrie-open="menu" aria-label="메뉴 열기">…</button>
    <a class="cherrie-top-nav__brand" href="/">서비스 이름</a>
    <nav class="cherrie-top-nav__links" aria-label="주요 메뉴">
      <a class="cherrie-top-nav__link" href="/" aria-current="page">홈</a>
      <div class="cherrie-menu-anchor">
        <button class="cherrie-top-nav__link" data-cherrie="menu" aria-controls="m1">제품 <i class="cherrie-icon" data-icon="caret-down"></i></button>
        <div class="cherrie-menu" id="m1" popover>…</div>
      </div>
    </nav>
    <div class="cherrie-top-nav__actions">…아이콘 단추·알림·아바타 메뉴…</div>
  </div>
</header>
```

- 서비스 이름은 글자만 쓴다. 로고는 제품이 넣는다.
- 현재 페이지 링크는 `aria-current="page"`다(구역 링크는 아래 `--center` 참고). 글자가 `text` 600으로 올라가고, `accent` 밑줄(2px)이 항목의 안쪽 여백까지 포함한 폭으로 붙는다. 「글」처럼 한 글자 메뉴도 밑줄이 38px(글자 + 좌우 12px) 이상이라 점처럼 짧아지지 않는다.
- 메뉴 단추(`__toggle`)는 앱 틀의 메뉴 단추와 같은 40px(`control-md`)다.
- 드롭다운은 `Menu`를 그대로 쓴다. 오른쪽 끝 메뉴는 `cherrie-menu--end`.
- `cherrie-top-nav--full`은 `content-max` 제한을 푼다.
- `cherrie-top-nav--center`는 상표 · 링크 · 동작을 세 칸(`1fr auto 1fr`)에 놓는다. 양 끝 칸의 폭이 같아 상표와 동작 묶음의 폭이 달라도 링크 줄이 막대 한가운데에 선다(1440px 막대에서 링크 줄 가운데 x = 720). 구역 링크가 몇 개뿐인 문서 사이트(상표 왼쪽 끝, 구역 링크 가운데, 아이콘 단추와 알약 주 단추 오른쪽 끝)에 쓴다. 세 칸이 한 줄에 들어가지 않는 화면 1023px 이하에서 링크가 접히고 메뉴 단추가 나온다. 접힌 모양은 767px 이하 기본 모양과 같다. 이 경계는 막대 상자가 아니라 화면 폭(`@media`)이다. 같이 쓰는 `cherrie-page-shell--fold-lg`의 탐색 칸도 화면 폭으로 접혀, 스크롤 막대가 15px을 차지하는 브라우저에서도 창 폭 1024~1038px에서 막대만 접히는 일이 없다.
- 구역 링크이면 지금 쪽이 구역의 첫 쪽일 때 `aria-current="page"`, 구역 안의 다른 쪽일 때 `aria-current="true"`다. 모양은 같다(`text` 600 + 밑줄).
- `cherrie-top-nav`가 있는 문서는 `html`에 `scroll-padding-top: var(--cherrie-bar)`가 걸려, 주소의 `#앵커`로 이동한 제목이 위에 붙은 막대 밑에 가리지 않는다.

## 좁은 폭

- 기준은 `cherrie-top-nav` 상자의 폭이다(`@container cherrie-top-nav`). `--center`의 1023px 경계만 화면 폭이다(위 참고). 767px 이하(390px 휴대폰 포함)에서 링크 줄이 숨고, 메뉴 단추(`__toggle`, 40px)가 이름 앞에 나온다. 좌우 여백은 쪽 여백 역할의 좁은 값(`--cherrie-page-gutter-narrow`, 16px)이 되고 항목 사이 간격은 12px이 된다. 넓을 때 좌우 여백은 `Container`와 같은 식, `max(--cherrie-page-gutter, (100% − content-max) ÷ 2)`다. `regular`에서 쪽 여백은 32px이고, 1264px보다 넓은 화면에서 안쪽 폭은 1200px다. `cherrie-top-nav--full`은 최대 폭 없이 쪽 여백만 둔다.
- 767px 이하에서 메뉴 단추와 `__actions`의 마지막 아이콘 도구 단추(`cherrie-btn--ghost`)는 누를 영역만큼 바깥으로 나간다. 나가는 폭은 (아이콘 16px − 단추 폭) ÷ 2다. 마지막 글자 단추(`cherrie-btn--text`)는 좌우 여백이 없어 그대로 글자가 여백선에 닿는다. 주 단추처럼 바탕이 있는 단추는 여백선 안에 그대로 둔다. 그래서 아이콘·글자 모양이 쪽 여백선(16px)에 닿고 막대가 한쪽으로 기울어 보이지 않는다. 아이콘만 보이는 링크(장바구니 등)는 `cherrie-btn--ghost`다. 개수 배지는 단추 폭을 늘리지 않게 절대 위치로 겹친다.
- `__actions` 안에서 글자 단추와 옆 단추 사이는 16px(간격 4 + 12)다. 글자 단추는 좌우 여백이 없어 간격 4만으로는 글자끼리 붙는다.
- 막대 바탕은 페이지와 같은 `bg`다. 어두운 테마에서도 막대만 밝은 띠가 되지 않고, 구역은 아래 1px `border`로만 나뉜다.
- 메뉴 단추는 `MobileNav`의 전체 화면 메뉴를 연다. 현재 쪽 표시는 그 메뉴 안에서 `accent-soft` 바탕 + `accent-text`로 바뀐다.
- 링크의 hover 바탕은 마우스가 있는 화면(`@media (hover: hover)`)에서만 칠한다. 손가락 화면에서는 누르는 동안의 `surface-pressed`만 보인다.

## 행동

- `data-cherrie="top-nav"`가 스크롤 상자(`data-scroll-target="id"`, 없으면 가장 가까운 스크롤 상자, 없으면 창)를 보고 `data-scrolled`를 건다. 그림자는 이 속성에 따라 `duration-fast`로 나타난다.

## 움직임

그림자의 투명도만 움직인다(`duration-fast`, `ease-smooth-out`). 링크 hover는 `duration-quick`.

## 소비자가 주는 것

- 링크, 동작 단추, 접힌 뒤에 열릴 `cherrie-mobile-menu`.

## 해야 할 것

- 메뉴 항목이 링크이면 `a`에 `role="menuitem"`을 단다.
- 전체 화면 메뉴는 막대 바깥(형제)에 둔다. 막대 안에 두면 막대 크기에 갇힌다.

```html
<div class="cherrie-menu" role="menu" aria-label="제품" style="inline-size: min(100%, 200px)">
  <a class="cherrie-menu__item" role="menuitem" href="#"><span class="cherrie-menu__text">결제</span></a>
  <a class="cherrie-menu__item" role="menuitem" href="#"><span class="cherrie-menu__text">정산</span></a>
</div>
```

## 하지 말 것

- 링크를 여섯 개 넘게 늘어놓지 않는다. 넘치면 드롭다운으로 묶는다.
- 현재 페이지 표시를 색만으로 하지 않는다.

```html
<header class="cherrie-top-nav" style="inline-size: min(100%, 420px)">
  <div class="cherrie-top-nav__inner">
    <a class="cherrie-top-nav__brand" href="#">서비스 이름</a>
    <nav class="cherrie-top-nav__links" aria-label="주요 메뉴">
      <a class="cherrie-top-nav__link" href="#" aria-current="page">홈</a>
      <a class="cherrie-top-nav__link" href="#">제품</a>
      <a class="cherrie-top-nav__link" href="#">요금</a>
      <a class="cherrie-top-nav__link" href="#">문서</a>
      <a class="cherrie-top-nav__link" href="#">고객 사례</a>
      <a class="cherrie-top-nav__link" href="#">블로그</a>
      <a class="cherrie-top-nav__link" href="#">채용</a>
      <a class="cherrie-top-nav__link" href="#">고객 지원</a>
    </nav>
  </div>
</header>
```

