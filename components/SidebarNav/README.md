앱 왼쪽에 고정되는 내비게이션. 서비스 이름, 묶음 머리, 항목, 접히는 하위 목록으로 이루어진다.

## 언제 쓰나

- 화면이 여러 영역으로 나뉘고 사용자가 영역 사이를 자주 오갈 때 쓴다(`bp-lg` 이상의 업무 화면).
- 768px(`bp-md`) 이하에서는 사이드바를 숨기고 `Dialog`의 서랍 모양으로 연다. 상단 바의 메뉴 단추가 서랍을 여는 규칙이다. 미리보기는 넓은 모양만 보여 준다.

### 쓰지 않을 때

- 같은 화면 안의 보기 전환은 `Tabs`다. 현재 위치를 알리는 용도는 `Breadcrumb`이다.

## 마크업

```html
<nav class="cherrie-sidebar" data-cherrie="sidebar" data-select aria-label="주 메뉴">
  <p class="cherrie-sidebar__brand">서비스 이름</p>
  <div class="cherrie-sidebar__group">
    <p class="cherrie-sidebar__group-title">작업 공간</p>
    <ul class="cherrie-sidebar__list">
      <li><a class="cherrie-sidebar__item" href="/" aria-current="page">
        <i class="cherrie-icon" data-icon="house" data-weight="fill"></i><span class="cherrie-sidebar__label">홈</span>
        <span class="cherrie-badge cherrie-badge--count">5</span></a></li>
      <li>
        <button type="button" class="cherrie-sidebar__item" aria-expanded="false" aria-controls="sb-sub">
          <i class="cherrie-icon" data-icon="folder"></i><span class="cherrie-sidebar__label">프로젝트</span>
          <span class="cherrie-sidebar__chevron" aria-hidden="true"><i class="cherrie-icon" data-icon="caret-right"></i></span></button>
        <ul class="cherrie-sidebar__sub" id="sb-sub" hidden>
          <li><a class="cherrie-sidebar__sublink" href="/p/1">웹사이트 개편</a></li>
        </ul>
      </li>
    </ul>
  </div>
</nav>
```

- **간격.** 가로 시작선은 사이드바 여백 `--_inset`(12)과 항목 안쪽 여백 `--_item-pad`(8)의 합(20)이다. 지금 위치 알약은 가장자리에서 `--_inset`만큼 들어가고, 묶음 제목도 `--_item-pad`를 써서 아이콘과 같은 x에 선다. 시작선을 옮기는 틀(왼쪽 탐색 틀은 상표와 맞추려 쪽 여백 − 12)은 `--_item-pad`만 바꾼다. 사이드바 여백을 늘리면 알약이 떠 보인다(2026-12-08, 여백 24 + 항목 8). 세로는 항목 사이 2, 묶음 제목과 첫 항목 4, 묶음 사이 24다. 제목 없는 묶음도 묶음 사이 24 하나로 갈리고 빈 제목 요소를 두지 않는다. 쪽 단위 검사 관문 「사이드바 간격」이 잰다.
- 바탕은 `bg-side`(회색 면)이고 오른쪽 선은 없다. 본문 `bg`와의 경계는 바탕 차이다. 폭은 `side-width`(240px)다.
- 선택된 항목은 `aria-current="page"`다. 현재 위치는 어디서나 흰 알약 하나다. 뜬 면(`surface-raised`, 밝은 테마는 흰 면·어두운 테마는 `neutral-800`) + `shadow-sm` + 1px `border` 고리, 글자 `text` 600, 아이콘 `key`, 개수 `text-2`다. 아이콘은 마크업에서 `data-weight="fill"`로 채운다. 사이드바 안 트리(`TreeList`)의 고른 행(`aria-selected="true"`)도 같은 알약이다.
- hover는 `bg-side-hover`, 누르는 동안은 `surface-pressed`다. `surface-hover`는 회색 면 위에서 거의 보이지 않아 쓰지 않는다. hover 바탕은 지금 항목 알약보다 옆 띠와 덜 갈린다. 어두운 테마에서 알약을 `surface`(24.5%)로, hover를 26%로 두었을 때 마우스를 올린 항목이 지금 항목보다 밝아 위계가 뒤집혔다.
- 숫자는 `cherrie-badge--count`(알림처럼 눈에 띄어야 할 때)나 `cherrie-sidebar__count`(고정폭 숫자, 조용한 건수)로 쓴다. 막힘·실패처럼 봐야 할 건수만 `cherrie-sidebar__count--danger`(`danger-text`)로 칠한다.
- 서비스 이름 자리는 글자만 둔다. 로고는 제품이 넣는다. 넣을 때는 `cherrie-sidebar__brand` 안의 글자 앞에 `<img class="cherrie-sidebar__logo" alt="">`(28px)를 둔다.
- 라벨(`cherrie-sidebar__label`)과 하위 링크(`cherrie-sidebar__sublink`)는 길면 말줄임(…)이다. 옆 개수(`cherrie-sidebar__count`·`cherrie-badge--count`)는 줄지 않는다. 하위 링크에 글자만 두면 블록으로, 라벨·개수를 함께 두면 가로 배치로 그려진다.

## 좁은 폭

- 사이드바는 폭 240px 고정 부품이다. 768px 미만에서는 제품이 사이드바를 숨기고 서랍(`Drawer`) 안에 한 벌 더 둔다. 앱 틀(`AppShell`)을 쓰면 앱 틀이 이 전환을 맡는다.
- 단독으로 쓸 때, 앱 틀 사이드(`cherrie-app-shell__side`), 왼쪽 탐색 틀(`cherrie-page-shell__nav`), 앱 틀 서랍 모두 바탕이 `bg-side`이고 현재 위치가 같은 흰 알약이다. 앱 틀 서랍은 면을 `bg-side`로 칠해 흰 알약이 보인다.
- 상단 막대 사이트의 휴대폰 메뉴(`MobileNav`) 안에 사이드바 나무를 넣으면, 메뉴 면(`surface-raised`)에 맞춰 현재 위치가 메뉴 링크와 같은 `accent-soft` 바탕 + `accent-text`에 1px `border` 고리다. 흰 면 위의 흰 알약은 보이지 않기 때문이다.
- hover 바탕은 마우스가 있는 화면(`@media (hover: hover)`)에서만 칠한다. 손가락 화면에서는 누르는 동안의 `surface-pressed`만 보이고, 뗀 뒤 바탕이 남지 않는다.

## 행동

- `data-cherrie="sidebar"`는 하위 목록 펼침을 맡는다. `aria-expanded`가 있는 단추를 누르면 `aria-controls`가 가리키는 목록의 `hidden`이 바뀐다.
- 바깥 요소에 `data-select`를 달면 항목을 누를 때 `aria-current="page"`가 옮겨 가고 `a`의 이동은 막힌다(시연용). 실제 제품은 이 속성을 빼고 라우터가 `aria-current`를 건다. 선택이 바뀌면 `cherrie-sidebar:select` 이벤트가 오른다.
- 명령형: `Cherrie.get(뿌리).toggle(목록 id, 열기?)`(목록 id는 단추의 `aria-controls` 값, 열기를 주지 않으면 뒤집는다), `Cherrie.get(뿌리).select(순번)`(항목 순번, 0부터).
- 키보드: Tab으로 항목을 옮기고 Enter·Space로 누른다.
- 개수(`cherrie-sidebar__count`)는 본문 글꼴 + `tabular-nums`다(2026-12-06).

## 움직임

- 바탕과 글자색 전환은 `duration-quick`, `ease-smooth-out`이다. 하위 목록의 갈매기는 `duration-fast`로 90도 돈다. 목록 높이는 움직이지 않는다.

## 소비자가 주는 것

- 서비스 이름, 묶음 머리 글자, 항목 이름·아이콘·주소.
- 현재 주소에 맞춰 `aria-current="page"`를 거는 코드.
- 768px 이하에서 서랍으로 여는 배선.

## 해야 할 것

- `nav`에 `aria-label`을 단다. 항목은 목록(`ul`)으로 묶는다.
- 묶음 머리는 짧은 명사다. 한 사이드바에 묶음은 많아야 넷이다.
- 아이콘은 선 아이콘 한 벌에서 고른다. 현재 항목은 색과 굵기가 함께 바뀐다.

```html
<nav class="cherrie-sidebar" aria-label="주 메뉴" style="inline-size: min(100%, 240px)">
  <ul class="cherrie-sidebar__list">
    <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="house" data-weight="fill"></i><span class="cherrie-sidebar__label">홈</span></a></li>
    <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="folder"></i><span class="cherrie-sidebar__label">프로젝트</span></a></li>
    <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="gear"></i><span class="cherrie-sidebar__label">설정</span></a></li>
  </ul>
</nav>
```

## 하지 말 것

- 항목마다 개수 배지를 달지 않는다. 눈에 띄어야 하는 것만 배지다.
- 하위 목록을 두 단계 넘게 겹치지 않는다.
- 선택 표시를 클래스로 따로 만들지 않는다.

```html
<nav class="cherrie-sidebar" aria-label="주 메뉴" style="inline-size: min(100%, 240px)">
  <ul class="cherrie-sidebar__list">
    <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="house" data-weight="fill"></i><span class="cherrie-sidebar__label">홈</span><span class="cherrie-badge cherrie-badge--count">12</span></a></li>
    <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="folder"></i><span class="cherrie-sidebar__label">프로젝트</span><span class="cherrie-badge cherrie-badge--count">8</span></a></li>
    <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="users"></i><span class="cherrie-sidebar__label">멤버</span><span class="cherrie-badge cherrie-badge--count">5</span></a></li>
    <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="gear"></i><span class="cherrie-sidebar__label">설정</span><span class="cherrie-badge cherrie-badge--count">2</span></a></li>
  </ul>
</nav>
```

