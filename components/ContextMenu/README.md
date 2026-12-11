우클릭·메뉴 키·길게 누르기로 포인터 자리에 여는 메뉴이며, 모양과 항목은 `Menu`를 그대로 쓴다.

## 언제 쓰나

- 파일·행·카드처럼 개별 대상에 할 수 있는 동작을 보조로 알릴 때 쓴다.
- 이 메뉴에만 있는 동작을 두지 않는다. 같은 동작을 단추나 `Menu`로도 할 수 있어야 한다.

### 쓰지 않을 때

- 단추 아래에 여는 목록은 `Menu`다.

## 마크업

```html
<ul data-cherrie="context-menu" data-context-menu="cm">
  <li tabindex="0" data-context-target="보고서.pdf">보고서.pdf</li>
</ul>

<div class="cherrie-menu cherrie-context-menu" id="cm" role="menu" aria-label="파일 동작" popover="manual">
  <button class="cherrie-menu__item" role="menuitem" data-value="rename"><span class="cherrie-menu__text">이름 바꾸기</span><kbd class="cherrie-kbd">F2</kbd></button>
  <div class="cherrie-context-menu__sub">
    <button class="cherrie-menu__item" role="menuitem" aria-haspopup="menu" aria-controls="cm-sub"><span class="cherrie-menu__text">내보내기</span><i class="cherrie-icon cherrie-context-menu__next" data-icon="caret-right"></i></button>
    <div class="cherrie-menu cherrie-context-menu__submenu" id="cm-sub" role="menu" hidden>…</div>
  </div>
  <hr class="cherrie-menu__sep" role="separator">
  <button class="cherrie-menu__item cherrie-menu__item--danger" role="menuitem">삭제</button>
</div>
```

- 영역에 `data-cherrie="context-menu"`와 `data-context-menu`(메뉴 id)를 단다. 영역 안 어디서든 열린다.
- 메뉴는 `position: fixed`라서 변형(transform)이 걸린 부모 밖, 되도록 `body` 바로 아래에 둔다.

## 행동

- 우클릭, 포커스된 요소에서 메뉴 키·Shift+F10, 터치 길게 누르기(500ms, 10px 넘게 움직이면 취소)로 연다. 키보드로 열면 첫 항목에 포커스가 간다.
- 화면 밖으로 나가면 뒤집힌다(오른쪽 끝이면 왼쪽으로, 아래쪽 끝이면 위로). 하위 메뉴는 오른쪽으로 열리고 자리가 없으면 왼쪽으로 열린다.
- ↑↓·Home·End로 옮기고, →·Enter로 하위 메뉴에 들어가고 ←로 나온다. Esc는 하위 메뉴만, 한 번 더 누르면 메뉴를 닫고 연 요소로 포커스를 돌린다. 바깥을 누르거나 스크롤·창 크기 변경이 있으면 닫힌다.
- 항목을 고르면 영역에서 `cherrie-context-menu:select`가 올라온다. `detail`은 `item`, `value`, `checked`, 그리고 어느 요소에서 열었는지 알리는 `target`(가장 가까운 `[data-context-target]`)이다.
- 명령형: `Cherrie.get(영역).open(x, y)`, `Cherrie.get(영역).close()`. 열린 영역이 대상이다.

## 움직임

Menu와 같다. 열림은 `duration-fast`, `scale-medium`에서 1로, 포인터 쪽 모서리가 기준이다. 닫힘은 `duration-quick`, 1에서 `scale-tiny`.

## 소비자가 주는 것

영역, 메뉴 마크업, `cherrie-context-menu:select` 처리기.

## 해야 할 것

- 위험한 동작은 `cherrie-menu__item--danger`로 맨 아래에 구분선 뒤에 둔다.
- 영역 안 대상은 키보드로 닿게(`tabindex="0"`) 한다.

```html
<div class="cherrie-menu" role="menu" aria-label="파일 동작" style="inline-size: min(100%, 200px)">
  <button type="button" class="cherrie-menu__item" role="menuitem"><span class="cherrie-menu__text">이름 바꾸기</span><kbd class="cherrie-kbd">F2</kbd></button>
  <button type="button" class="cherrie-menu__item" role="menuitem"><span class="cherrie-menu__text">내보내기</span></button>
  <hr class="cherrie-menu__sep" role="separator">
  <button type="button" class="cherrie-menu__item cherrie-menu__item--danger" role="menuitem"><span class="cherrie-menu__text">삭제</span></button>
</div>
```

## 하지 말 것

- 하위 메뉴를 두 단계보다 깊게 만들지 않는다.
- 브라우저 기본 메뉴가 필요한 곳(입력 칸, 링크 복사)을 영역에 넣지 않는다.

```html
<div class="cherrie-menu" role="menu" aria-label="파일 동작" style="inline-size: min(100%, 200px)">
  <button type="button" class="cherrie-menu__item cherrie-menu__item--danger" role="menuitem"><span class="cherrie-menu__text">삭제</span></button>
  <button type="button" class="cherrie-menu__item" role="menuitem"><span class="cherrie-menu__text">이름 바꾸기</span><kbd class="cherrie-kbd">F2</kbd></button>
  <button type="button" class="cherrie-menu__item" role="menuitem"><span class="cherrie-menu__text">내보내기</span></button>
</div>
```

