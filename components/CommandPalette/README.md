⌘K(Ctrl+K)로 여는 검색 대화상자이며, 페이지 이동과 동작 실행을 키보드만으로 끝내게 한다.

## 언제 쓰나

- 화면이 많거나 동작이 메뉴 깊은 곳에 있는 앱에서 어디서나 빠르게 이동하고 실행하게 할 때 쓴다.
- 단축키가 없는 앱에서는 검색 단추를 달아 `data-cherrie-open`으로 연다. 단축키는 보조 수단이다.

### 쓰지 않을 때

- 한 목록에서 값을 고르는 칸은 `Combobox`다. 페이지 안 검색 결과를 보이는 일은 이 컴포넌트가 아니다.

## 마크업

```html
<dialog class="cherrie-command-palette" id="cp" data-cherrie="command-palette" aria-label="명령 팔레트">
  <div class="cherrie-command-palette__panel" data-cherrie-part="panel">
    <div class="cherrie-command-palette__search">
      <i class="cherrie-icon" data-icon="magnifying-glass"></i>
      <span class="cherrie-command-palette__crumb" data-cherrie-part="crumb" hidden></span>
      <input class="cherrie-command-palette__input" placeholder="명령이나 페이지 검색" aria-label="명령이나 페이지 검색">
    </div>
    <div class="cherrie-command-palette__list" data-cherrie-part="list"></div>
    <div class="cherrie-command-palette__empty cherrie-empty" data-cherrie-part="empty" hidden></div>
    <div class="cherrie-command-palette__foot">…↑↓ 이동 · ↵ 실행 · esc 닫기</div>
  </div>
</dialog>
```

```js
Cherrie.get("cp").setItems([
  { id: "page-home", group: "페이지", name: "홈", hint: "대시보드", icon: "house", kbd: "G H" },
  { id: "theme", group: "동작", name: "테마 바꾸기", icon: "palette", children: [{ id: "dark", name: "어두운 테마" }] }
]);
document.getElementById("cp").addEventListener("cherrie-command-palette:run", e => run(e.detail.id));
```

### 빈 상태

검색 결과가 없으면 `__empty`에 제목과 한 문장을 채운다. 기본은 「「검색어」와 맞는 결과가 없습니다」 + 「검색어를 바꿔 보세요.」(`copy.md` 빈 상태 틀, 받침에 따라 과·와)다.

- 루트의 `data-empty-title`·`data-empty-text`로 문구를 바꾼다. `{q}`는 검색어 자리다(예: `data-empty-title="{q} 문서가 없습니다"`). `data-empty-text=""`면 설명을 뺀다.
- `__empty` 안에 `<div class="cherrie-command-palette__empty-actions">`를 두고 단추를 넣으면 제목·설명 아래에 보인다(`cherrie-empty__actions`와 같은 가운데 줄). 단추 동작은 소비자가 건다. 자리를 두지 않으면 단추는 없다.
- 화면 낭독기에는 제목과 설명이 읽힌다.

```html
<div class="cherrie-command-palette__empty cherrie-empty" data-cherrie-part="empty" hidden>
  <div class="cherrie-command-palette__empty-actions cherrie-empty__actions">
    <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" id="cp-clear">검색어 지우기</button>
  </div>
</div>
```
- 빈 상태에 `cherrie-empty`가 붙어도 팔레트 안에서는 위아래 여백이 32px다(`cherrie-empty` 기본 48px 아님).

## 행동

- 여는 법은 `data-cherrie-open="cp"` 단추, `Cherrie.get("cp").open()`, 그리고 문서 전체에서 듣는 ⌘K·Ctrl+K다. 단축키를 끄려면 `data-shortcut="off"`를 단다. 한 문서에 팔레트가 여럿이면 한 번에 하나만 열린다. 다른 팔레트를 열면 열려 있던 것이 닫힌다. 단축키는 문서 순서로 첫째(`data-shortcut="off"`는 뺀다)만 연다. 초점이 쪽 안 iframe 안에 있을 때 키를 넘겨받는 일은 부품이 하지 않는다. 필요한 쪽이 직접 받는다(문서 사이트는 `armatura:shortcut` 메시지를 받는다).
- 항목은 `id`, `name`, `group`(묶음 머리), `hint`(보조), `icon`, `kbd`(문자열 또는 배열), `keywords`, `children`을 가진다. 검색은 이름·보조·`keywords`에서 일치를 찾고 일치한 부분을 굵게 보인다.
- 키보드: ↑↓로 옮기고(끝에서 돈다) Enter로 실행한다. `children`이 있는 항목은 Enter로 하위 목록에 들어가고, 입력이 비었을 때 Backspace로 돌아온다. Esc는 닫는다.
- 실행하면 `cherrie-command-palette:run`(`detail.id`, `detail.item`)이 올라오고 팔레트가 닫힌다. 닫히면 연 요소로 포커스가 돌아간다. 팔레트는 `<dialog>`이고 `showModal()`로 열려 뒤 문서는 브라우저가 비활성으로 둔다. 이름은 `<dialog>`의 `aria-label`이다.
- ARIA는 combobox(입력)와 listbox(목록)이다. 포커스는 입력에 머물고 `aria-activedescendant`가 선택 항목을 가리킨다. 포커스가 입력을 떠나지 않으므로 입력 아래 선을 포커스 링 색으로 바꾸지 않는다. 입력과 목록 사이는 늘 `border` 1px다. 결과 개수는 보이지 않는 `role="status"`로 읽힌다.

## 움직임

Dialog와 같다. 열림은 `duration-fast`, `scale-large`에서 1로, `ease-smooth-out`. 닫힘은 `duration-quick`. 막은 투명도만 바뀐다.

## 소비자가 주는 것

`setItems`로 항목, `cherrie-command-palette:run`을 듣는 처리기. 최근 항목의 순서는 소비자가 정한다.

## 해야 할 것

- 항목 이름은 동사로 시작하는 짧은 말로 쓴다.
- 자주 쓰는 동작에는 `kbd`로 단축키를 알린다.

```html
<div class="cherrie-command-palette__panel" data-cherrie-part="panel">
  <div class="cherrie-command-palette__list" data-cherrie-part="list" role="listbox" aria-label="명령">
    <div class="cherrie-command-palette__item" role="option"><i class="cherrie-icon cherrie-command-palette__icon" data-icon="plus"></i><span class="cherrie-command-palette__text"><span class="cherrie-command-palette__name">프로젝트 만들기</span></span><span class="cherrie-command-palette__keys"><kbd class="cherrie-kbd">N</kbd></span></div>
    <div class="cherrie-command-palette__item" role="option"><i class="cherrie-icon cherrie-command-palette__icon" data-icon="gear"></i><span class="cherrie-command-palette__text"><span class="cherrie-command-palette__name">설정 열기</span></span></div>
    <div class="cherrie-command-palette__item" role="option"><i class="cherrie-icon cherrie-command-palette__icon" data-icon="sign-out"></i><span class="cherrie-command-palette__text"><span class="cherrie-command-palette__name">로그아웃</span></span></div>
  </div>
</div>
```

## 하지 말 것

- 폼 입력이나 긴 설명을 항목에 넣지 않는다.
- 단축키만 여는 길로 두지 않는다. 단추도 함께 둔다.
- 하위 목록을 두 단계보다 깊게 만들지 않는다.

```html
<div class="cherrie-command-palette__panel" data-cherrie-part="panel">
  <div class="cherrie-command-palette__list" data-cherrie-part="list" role="listbox" aria-label="명령">
    <div class="cherrie-command-palette__item" role="option"><i class="cherrie-icon cherrie-command-palette__icon" data-icon="plus"></i><span class="cherrie-command-palette__text"><span class="cherrie-command-palette__name">새 프로젝트를 만들려면 이름과 공개 범위를 입력한 뒤 저장을 누르세요</span></span></div>
  </div>
</div>
```

