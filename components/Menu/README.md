단추를 누르면 그 아래에 열리는 동작 목록이다(드롭다운 메뉴).

## 언제 쓰나

- 한 대상에 할 수 있는 동작이 여럿이고 단추를 여러 개 늘어놓기 부담스러울 때 쓴다: 「더보기」, 정렬 기준.
- 주 동작은 메뉴에 숨기지 않고 단추로 따로 둔다.
- 폼 값을 고르는 칸은 `Select`다. 설명이나 설정 상자는 `Popover`다.

## 마크업

```html
<div class="ui-menu-anchor">
  <button class="ui-btn ui-btn--secondary ui-btn--icon" data-ui="menu" aria-controls="m1" aria-label="더보기">…</button>
  <div class="ui-menu" id="m1" hidden>
    <button class="ui-menu__item" role="menuitem"><span class="ui-menu__text">이름 바꾸기</span><kbd class="ui-kbd">F2</kbd></button>
    <hr class="ui-menu__sep" role="separator">
    <button class="ui-menu__item ui-menu__item--danger" role="menuitem"><span class="ui-menu__text">삭제</span></button>
  </div>
</div>
```

- 부분: `__item`, `__text`, `__check`, `__sep`, `__label`(묶음 머리). 변형: `ui-menu__item--danger`, `ui-menu--end`(오른쪽 정렬).
- 꺼진 항목은 `disabled`. 체크 항목은 `role="menuitemcheckbox"`·`menuitemradio`와 `aria-checked`를 쓰고 안에 `__check` 칸을 둔다.

## 행동

- 트리거는 `data-ui="menu"`와 `aria-controls`. `aria-haspopup`·`aria-expanded`는 스크립트가 맞춘다.
- 키보드: 트리거에서 ↓·↑로 열고 첫·끝 항목으로 간다. 열린 뒤 ↑↓·Home·End로 옮기고, Esc는 닫고 트리거로 포커스를 돌린다. Tab은 닫는다.
- 바깥을 누르면 닫힌다. 항목을 고르면 닫히고 트리거에서 `ui-menu:select`가 올라온다(`detail.item`, `detail.value`, `detail.checked`). 닫힐 때 포커스는 트리거로 돌아가지만, 선택 처리기가 대화상자를 여는 등 포커스를 다른 곳으로 옮겼으면 되돌리지 않는다.
- 화면 오른쪽에 넘치면 자동으로 오른쪽 정렬(`data-align="end"`)이 된다.
- 단추 아래 공간이 메뉴 높이보다 모자라고 위 공간이 더 크면 위로 열린다(`data-side="top"`, 단추 위 4px). 화면 아래쪽 단추의 마지막 항목(「신고」 등)이 잘리지 않는다.
- 위아래 어느 쪽도 모자라면 넓은 쪽에 열고 그 공간만큼 높이를 묶어(`data-fit`, `--_menu-max-h`) 메뉴 안에서 스크롤한다. 화면 끝에서 8px는 비운다.
- 명령형: `Armatura.menu.open(트리거)`, `Armatura.menu.close(트리거)`.

## 움직임

- 열림 `duration-fast`, `scale-medium`→1, 투명도, 위쪽 기준. `ease-smooth-out`.
- 닫힘 `duration-quick`, 1→`scale-tiny`.

## 소비자가 주는 것

- 항목 글자(동사), `data-value`, 단축키 표기. 선택 뒤 할 일은 `ui-menu:select`를 받아 제품이 처리한다.

## 해야 할 것

- 위험한 항목은 `--danger`로 따로 칠하고 구분선 아래에 둔다.
- 아이콘 단추가 트리거면 `aria-label`을 단다.

## 하지 말 것

- 메뉴 안에 메뉴를 겹치지 않는다.
- 항목 글자를 「확인」처럼 모호하게 쓰지 않는다.
- 항목을 흐리게 만들어 꺼짐을 나타내지 않는다. `disabled`를 쓴다.
