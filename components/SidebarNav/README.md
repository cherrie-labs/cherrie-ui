앱 왼쪽에 고정되는 내비게이션. 서비스 이름, 묶음 머리, 항목, 접히는 하위 목록으로 이루어진다.

## 언제 쓰나

- 화면이 여러 영역으로 나뉘고 사용자가 영역 사이를 자주 오갈 때 쓴다(`bp-lg` 이상의 업무 화면).
- 768px(`bp-md`) 이하에서는 사이드바를 숨기고 `Dialog`의 서랍 모양으로 연다. 상단 바의 메뉴 단추가 서랍을 여는 규칙이다. 미리보기는 넓은 모양만 보여 준다.
- 같은 화면 안의 보기 전환은 `Tabs`다. 현재 위치를 알리는 용도는 `Breadcrumb`이다.

## 마크업

```html
<nav class="ui-sidebar" data-ui="sidebar" data-select aria-label="주 메뉴">
  <p class="ui-sidebar__brand">서비스 이름</p>
  <div class="ui-sidebar__group">
    <p class="ui-sidebar__group-title">작업 공간</p>
    <ul class="ui-sidebar__list">
      <li><a class="ui-sidebar__item" href="/" aria-current="page">
        <i class="ui-icon" data-icon="house" data-weight="fill"></i><span class="ui-sidebar__label">홈</span>
        <span class="ui-badge ui-badge--count">5</span></a></li>
      <li>
        <button type="button" class="ui-sidebar__item" aria-expanded="false" aria-controls="sb-sub">
          <i class="ui-icon" data-icon="folder"></i><span class="ui-sidebar__label">프로젝트</span>
          <span class="ui-sidebar__chevron" aria-hidden="true"><i class="ui-icon" data-icon="caret-right"></i></span></button>
        <ul class="ui-sidebar__sub" id="sb-sub" hidden>
          <li><a class="ui-sidebar__sublink" href="/p/1">웹사이트 개편</a></li>
        </ul>
      </li>
    </ul>
  </div>
</nav>
```

- 바탕은 `bg-subtle`, 오른쪽에 `border`. 폭은 240px이다.
- 선택된 항목은 `aria-current="page"`다. `accent-soft` 바탕에 `accent-text` 글자, hover는 `surface-hover`다.
- 숫자는 `ui-badge--count`(알림처럼 눈에 띄어야 할 때)나 `ui-sidebar__count`(고정폭 숫자, 조용한 건수)로 쓴다. 막힘·실패처럼 봐야 할 건수만 `ui-sidebar__count--danger`(`danger-text`)로 칠한다.
- 서비스 이름 자리는 글자만 둔다. 로고는 제품이 넣는다. 넣을 때는 `ui-sidebar__brand` 안의 글자 앞에 `<img class="ui-sidebar__logo" alt="">`(28px)를 둔다.
- 라벨(`ui-sidebar__label`)과 하위 링크(`ui-sidebar__sublink`)는 길면 말줄임(…)이다. 옆 개수(`ui-sidebar__count`·`ui-badge--count`)는 줄지 않는다. 하위 링크에 글자만 두면 블록으로, 라벨·개수를 함께 두면 가로 배치로 그려진다.

## 좁은 폭

- 사이드바는 폭 240px 고정 부품이다. 768px 미만에서는 제품이 사이드바를 숨기고 서랍(`Drawer`) 안에 한 벌 더 둔다. 앱 틀(`AppShell`)을 쓰면 앱 틀이 이 전환을 맡는다.
- 앱 틀 밖에서 단독으로 쓰면 바탕은 `bg-subtle`, 오른쪽 선 1px, 현재 항목은 `accent-soft` 바탕 + `accent-text`다.
- 앱 틀 사이드(`ui-app-shell__side`) 안에서는 바탕이 `bg-side`가 되고 오른쪽 선이 사라진다. 현재 항목은 흰 면(`surface`) + `shadow-xs` + 1px `border` 고리다. 서랍 안에서는 단독일 때와 같은 `accent-soft` 표시다(서랍 면이 흰색이라 흰 면이 보이지 않는다).
- hover 바탕은 마우스가 있는 화면(`@media (hover: hover)`)에서만 칠한다. 손가락 화면에서는 누르는 동안의 `surface-pressed`만 보이고, 뗀 뒤 바탕이 남지 않는다.

## 행동

- `data-ui="sidebar"`는 하위 목록 펼침을 맡는다. `aria-expanded`가 있는 단추를 누르면 `aria-controls`가 가리키는 목록의 `hidden`이 바뀐다.
- 바깥 요소에 `data-select`를 달면 항목을 누를 때 `aria-current="page"`가 옮겨 가고 `a`의 이동은 막힌다(시연용). 실제 제품은 이 속성을 빼고 라우터가 `aria-current`를 건다. 선택이 바뀌면 `ui-sidebar:select` 이벤트가 오른다.
- `Armatura.sidebar.toggle(button, open?)`, `Armatura.sidebar.select(item)`.
- 키보드: Tab으로 항목을 옮기고 Enter·Space로 누른다.
- 개수(`ui-sidebar__count`)는 본문 글꼴 + `tabular-nums`다(2026-12-06).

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

## 하지 말 것

- 하위 목록을 두 단계 넘게 겹치지 않는다.
- 항목마다 개수 배지를 달지 않는다. 눈에 띄어야 하는 것만 배지다.
- 선택 표시를 클래스로 따로 만들지 않는다.
