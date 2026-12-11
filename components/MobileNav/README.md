휴대폰 아래 탭 막대와, 위쪽 막대의 메뉴 단추로 여는 전체 화면 메뉴다.

## 언제 쓰나

<!-- 쓰지 않을 때: 없음 -->

- 주요 화면이 넷~다섯일 때 아래 탭 막대(`cherrie-mobile-nav`)를 쓴다. 여섯이 넘으면 전체 화면 메뉴로 보낸다.
- `TopNav`나 상단 막대의 메뉴 단추가 열 패널은 전체 화면 메뉴(`cherrie-mobile-menu`)다.

## 마크업

```html
<nav class="cherrie-mobile-nav cherrie-mobile-nav--fixed" data-cherrie="mobile-nav" data-select aria-label="하단 메뉴">
  <a class="cherrie-mobile-nav__item" href="/" aria-current="page">
    <span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="house"></i></span>
    <span class="cherrie-mobile-nav__label">홈</span>
  </a>
  …
</nav>

<dialog class="cherrie-mobile-menu" id="menu" data-cherrie="mobile-menu" aria-label="메뉴">
  <div class="cherrie-mobile-menu__panel">
    <div class="cherrie-mobile-menu__head"><p class="cherrie-mobile-menu__title">메뉴</p><button data-cherrie-close aria-label="메뉴 닫기">…</button></div>
    <nav class="cherrie-mobile-menu__body">
      <ul class="cherrie-mobile-menu__list"><li><a class="cherrie-mobile-menu__link" href="/">홈</a></li></ul>
    </nav>
    <div class="cherrie-mobile-menu__foot">…</div>
  </div>
</dialog>
```

- 탭 항목의 아이콘은 선 아이콘 한 벌이다. 선택(`aria-current="page"`)이면 같은 아이콘의 색만 `key`(체리)가 되고 글자는 `accent-text` 600이다. 고른 탭만 채운 아이콘으로 바꾸지 않는다 — 채운 아이콘이 더 넓고 무거워 고른 탭만 다른 모양이 된다. 예전 마크업처럼 아이콘을 두 벌 넣으면 두 번째(채운) 아이콘은 그리지 않는다.
- 막대 아래는 `env(safe-area-inset-bottom)`만큼 비운다. `--fixed`는 화면 아래에 붙인다.
- 전체 화면 메뉴는 앱 틀(`AppShell`)의 사이드바 서랍과 한 모양이다. 표면은 두 테마 모두 `surface-raised`, 링크 글자는 15px/24px(높이 `control-lg`), 현재 쪽(`aria-current="page"`)은 `accent-soft` 바탕 + `accent-text` 600에 1px `border` 고리다. 어두운 테마의 `accent-soft`는 메뉴 면(`surface-raised`)과 같은 단계라 바탕만으로는 현재 쪽이 보이지 않는다.
- 쪽이 많아 묶음과 접히는 하위 목록이 필요하면 본문 안에 `nav.cherrie-sidebar`(`data-cherrie="sidebar"`)를 그대로 둔다. 바탕·선·240px 폭이 빠지고, 항목은 15/24 글자에 높이 `control-lg`, 하위 링크는 `control-md`(손가락 화면 44px)가 된다. 앱 틀 서랍 안 사이드바와 같은 모양이다.
- 본문(`__body`)의 좌우 여백 16px이 시작선 하나다. 묶음 제목과 입력 칸은 이 선에서 시작하고, 눌리는 행(`__list`, 본문 바로 안의 `cherrie-tree`·`cherrie-sidebar__list`)은 안쪽 여백 8px만큼 음수 여백으로 밖으로 나가 글자가 같은 16px 선에 선다.
- 바닥(`__foot`)은 위 선, 16px 여백, 단추가 폭을 나눠 가지는 구성이다. 앱 틀 서랍에 바닥을 둘 때도 `cherrie-drawer__foot`(480px 미만에서 같은 구성)을 쓴다.

## 좁은 폭

- 이 부품은 휴대폰 폭(390px 기준)용이다. 넓은 화면에서 탭 막대를 숨기는 일은 제품이 한다. 보통 768px 이상에서 `TopNav`나 `AppShell` 사이드로 바꾼다.
- 탭은 폭을 똑같이 나눈다. 다섯 개면 390px에서 한 탭이 78px이고, 길면 글자가 말줄임(…)이 된다.
- 탭을 누르는 동안 바탕이 `surface-pressed`가 되고 아이콘이 `scale-medium`(0.97배)로 줄었다 돌아온다. 탭 막대에는 hover 바탕이 없다. 전체 화면 메뉴 링크의 hover는 마우스가 있는 화면(`@media (hover: hover)`)에서만 칠한다.
- `--fixed` 탭 막대와 `ActionBar`가 한 화면에 있으면 `ActionBar`가 탭 막대 위(56px + 1px 선 + 안전 영역)에 선다.

## 행동

- 탭 막대: `data-select`가 있으면 누른 탭이 선택되고 `cherrie-mobile-nav:select`(`detail.item`)가 뜬다. 명령형: `Cherrie.get(탭 막대).select(순번)`. 순번은 0부터이고 막대 안의 `a[href]`를 문서 순서로 센다. 그 탭에 `aria-current="page"`를 달고 나머지에서 지운 뒤 `cherrie-mobile-nav:select`를 낸다. `data-select`가 없어도 된다. 범위 밖 순번은 아무 일도 하지 않는다. 탭 막대는 Sidebar와 같은 명세라 `toggle(목록 id, open)`도 있지만, 탭 막대에는 하위 목록이 없어 쓸 일이 없다.
- 전체 화면 메뉴: 여는 단추 `data-cherrie-open="id"`, 닫는 단추 `data-cherrie-close`. 링크를 누르거나 Esc를 누르면 닫힌다. 메뉴는 `<dialog>`이고 `showModal()`로 열려, 뒤 문서는 브라우저가 비활성으로 두고 닫히면 포커스가 단추로 돌아온다. 이름은 `<dialog>`의 `aria-label`이다. `Cherrie.get(id).open()` · `close()`.

## 움직임

전체 화면 메뉴는 옆에서 들어온다. 열림 `duration-slow`, 닫힘 `duration-medium`, `blur-small`, `ease-smooth-out`. 탭 아이콘 색 바뀜은 `duration-quick`.

## 소비자가 주는 것

- 탭 항목(아이콘·글자), 메뉴 링크, 하단 동작 단추.

## 해야 할 것

- 탭 글자는 짧게(두~네 글자) 쓴다. 아이콘만 두지 않는다.
- 본문 아래가 탭 막대에 가리지 않게 `--fixed`를 쓸 때는 본문에 막대 높이만큼 여백을 둔다.

```html
<nav class="cherrie-mobile-nav" aria-label="하단 메뉴" style="inline-size: min(100%, 320px)">
  <a class="cherrie-mobile-nav__item" href="#" aria-current="page"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="house"></i></span><span class="cherrie-mobile-nav__label">홈</span></a>
  <a class="cherrie-mobile-nav__item" href="#"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="magnifying-glass"></i></span><span class="cherrie-mobile-nav__label">검색</span></a>
  <a class="cherrie-mobile-nav__item" href="#"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="heart"></i></span><span class="cherrie-mobile-nav__label">찜</span></a>
  <a class="cherrie-mobile-nav__item" href="#"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="user"></i></span><span class="cherrie-mobile-nav__label">내 정보</span></a>
</nav>
```

## 하지 말 것

- 탭이 여섯 개를 넘지 않게 한다.
- 선택 표시를 색만으로 하지 않는다(글자가 600으로 굵어지고 `aria-current`가 같이 간다).

```html
<nav class="cherrie-mobile-nav" aria-label="하단 메뉴" style="inline-size: min(100%, 320px)">
  <a class="cherrie-mobile-nav__item" href="#" aria-current="page"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="house"></i></span><span class="cherrie-mobile-nav__label">홈</span></a>
  <a class="cherrie-mobile-nav__item" href="#"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="magnifying-glass"></i></span><span class="cherrie-mobile-nav__label">검색</span></a>
  <a class="cherrie-mobile-nav__item" href="#"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="heart"></i></span><span class="cherrie-mobile-nav__label">찜</span></a>
  <a class="cherrie-mobile-nav__item" href="#"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="bell"></i></span><span class="cherrie-mobile-nav__label">알림</span></a>
  <a class="cherrie-mobile-nav__item" href="#"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="chat-circle"></i></span><span class="cherrie-mobile-nav__label">채팅</span></a>
  <a class="cherrie-mobile-nav__item" href="#"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="receipt"></i></span><span class="cherrie-mobile-nav__label">주문</span></a>
  <a class="cherrie-mobile-nav__item" href="#"><span class="cherrie-mobile-nav__icon"><i class="cherrie-icon" data-icon="user"></i></span><span class="cherrie-mobile-nav__label">내 정보</span></a>
</nav>
```

