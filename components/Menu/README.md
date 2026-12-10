단추를 누르면 그 아래에 열리는 동작 목록이다(드롭다운 메뉴).

## 언제 쓰나

- 한 대상에 할 수 있는 동작이 여럿이고 단추를 여러 개 늘어놓기 부담스러울 때 쓴다: 「더보기」, 정렬 기준.
- 주 동작은 메뉴에 숨기지 않고 단추로 따로 둔다.

### 쓰지 않을 때

- 폼 값을 고르는 칸은 `Select`다. 설명이나 설정 상자는 `Popover`다.

## 마크업

```html
<div class="cherrie-menu-anchor">
  <button class="cherrie-btn cherrie-btn--secondary cherrie-btn--icon" data-cherrie="menu" aria-controls="m1" aria-label="더보기">…</button>
  <div class="cherrie-menu" id="m1" popover>
    <button class="cherrie-menu__item" role="menuitem"><span class="cherrie-menu__text">이름 바꾸기</span><kbd class="cherrie-kbd">F2</kbd></button>
    <hr class="cherrie-menu__sep" role="separator">
    <button class="cherrie-menu__item cherrie-menu__item--danger" role="menuitem"><span class="cherrie-menu__text">삭제</span></button>
  </div>
</div>
```

- 부분: `__item`, `__text`, `__check`, `__sep`, `__label`(묶음 머리). 변형: `cherrie-menu__item--danger`, `cherrie-menu--end`(오른쪽 정렬).
- 다른 화면으로 가는 항목은 `<a class="cherrie-menu__item" role="menuitem" href="…">`로 쓴다. 밑줄은 없다(덩어리째 눌리는 링크).
- 꺼진 항목은 `disabled`. 체크 항목은 `role="menuitemcheckbox"`·`menuitemradio`와 `aria-checked`를 쓰고 안에 `__check` 칸을 둔다.

## 행동

- 트리거는 `data-cherrie="menu"`와 `aria-controls`, 메뉴는 `popover` 속성을 가진다. 스크립트가 트리거에 `popovertarget`을 달고 `aria-haspopup`·`aria-expanded`를 맞춘다. 열고 닫기와 바깥 누르기·Esc는 브라우저가 한다.
- 키보드: 트리거에서 ↓·↑로 열고 첫·끝 항목으로 간다. 열린 뒤 ↑↓·Home·End로 옮기고, Esc는 닫고 트리거로 포커스를 돌린다. Tab은 닫는다.
- 바깥을 누르면 닫힌다. 항목을 고르면 닫히고 트리거에서 `cherrie-menu:select`가 올라온다(`detail.item`, `detail.value`, `detail.checked`). 닫힐 때 포커스는 트리거로 돌아가지만, 선택 처리기가 대화상자를 여는 등 포커스를 다른 곳으로 옮겼으면 되돌리지 않는다.
- 메뉴는 최상위 층에 떠 표·스크롤 상자에 잘리지 않고, CSS anchor positioning으로 트리거에 붙어 스크롤을 따라간다. 아래·오른쪽 자리가 모자라면 CSS가 위·끝 맞춤으로 뒤집는다. 처음부터 끝에 맞추려면 `cherrie-menu--end`.
- 명령형: `Cherrie.menu.open(트리거)`, `Cherrie.menu.close(트리거)`.

## 움직임

- 열림 `duration-fast`, `scale-medium`→1, 투명도, 위쪽 기준. `ease-smooth-out`.
- 닫힘 `duration-quick`, 1→`scale-tiny`.

## 소비자가 주는 것

- 항목 글자(동사), `data-value`, 단축키 표기. 선택 뒤 할 일은 `cherrie-menu:select`를 받아 제품이 처리한다.

## 해야 할 것

- 위험한 항목은 `--cherrie-danger`로 따로 칠하고 구분선 아래에 둔다.
- 아이콘 단추가 트리거면 `aria-label`을 단다.

```html
<div class="cherrie-menu" role="menu" aria-label="파일 동작" style="inline-size: min(100%, 200px)">
  <button type="button" class="cherrie-menu__item" role="menuitem"><span class="cherrie-menu__text">이름 바꾸기</span></button>
  <button type="button" class="cherrie-menu__item" role="menuitem"><span class="cherrie-menu__text">복제</span></button>
  <hr class="cherrie-menu__sep" role="separator">
  <button type="button" class="cherrie-menu__item cherrie-menu__item--danger" role="menuitem"><span class="cherrie-menu__text">삭제</span></button>
</div>
```

## 하지 말 것

- 항목 글자를 「확인」처럼 모호하게 쓰지 않는다.
- 메뉴 안에 메뉴를 겹치지 않는다.
- 항목을 흐리게 만들어 꺼짐을 나타내지 않는다. `disabled`를 쓴다.

```html
<div class="cherrie-menu" role="menu" aria-label="파일 동작" style="inline-size: min(100%, 200px)">
  <button type="button" class="cherrie-menu__item" role="menuitem"><span class="cherrie-menu__text">확인</span></button>
  <button type="button" class="cherrie-menu__item" role="menuitem"><span class="cherrie-menu__text">처리</span></button>
</div>
```

