이음매를 붙인 단추 묶음. 같은 종류의 동작 둘셋이나 분할 단추(주 동작 + 갈매기 Menu)에 쓴다.

## 언제 쓰나

- 한 덩어리로 읽히는 선택지: 이전·오늘·다음, 내보내기 형식.
- 분할 단추: 「저장」을 누르면 바로 저장하고, 옆 갈매기를 누르면 다른 저장 방법이 열린다.

### 쓰지 않을 때

- **`cherrie-btn-group`(띄운 묶음)과의 차이.** `cherrie-btn-group`은 서로 다른 동작을 `gap`으로 띄워 놓는다(취소·저장). `cherrie-button-group`은 같은 부류를 붙인다. 뜻이 다른 주 동작과 보조 동작은 띄운다.
- 하나가 켜져 남는 묶음이면 `ToggleGroup`·`SegmentedControl`이다.

## 마크업

```html
<div class="cherrie-button-group" role="group" aria-label="쪽 이동">
  <button type="button" class="cherrie-btn cherrie-btn--secondary">이전</button>
  <button type="button" class="cherrie-btn cherrie-btn--secondary">다음</button>
</div>

<div class="cherrie-button-group" role="group" aria-label="저장">
  <button type="button" class="cherrie-btn cherrie-btn--primary">저장</button>
  <div class="cherrie-menu-anchor">
    <button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--icon" data-cherrie="menu"
            aria-controls="save-menu" aria-label="다른 저장 방법"><i class="cherrie-icon" data-icon="caret-down"></i></button>
    <div class="cherrie-menu cherrie-menu--end" id="save-menu" popover>…</div>
  </div>
</div>
```

- 이음매는 모서리를 없애고 테두리를 1px 겹친다. 바깥 모서리만 `radius-md`다.
- 세로로 붙이려면 `cherrie-button-group--vertical`.
- `cherrie-btn--secondary`·`cherrie-btn--primary`와 쓴다. 테두리 없는 글자 단추(`cherrie-btn--text`)와 아이콘 도구 단추(`cherrie-btn--ghost`)는 붙일 이음매가 없어 맞지 않는다.

## 행동

- 스크립트는 없다. 분할 단추의 갈매기는 `Menu`의 행동(`data-cherrie="menu"`)을 그대로 쓴다.
- hover·포커스된 단추는 이웃 위로 올라와 테두리와 포커스 링이 가려지지 않는다.

## 움직임

- 색 전환만 `duration-quick`이다. 메뉴는 `Menu`의 움직임을 따른다.

## 소비자가 주는 것

- 묶음의 이름(`role="group"` + `aria-label`).
- 단추마다 글자나 `aria-label`. 갈매기 단추의 이름은 「다른 저장 방법」처럼 무엇이 열리는지 말한다.

## 해야 할 것

- 한 묶음에는 같은 변형만 쓴다.
- 분할 단추의 왼쪽은 가장 흔한 동작 하나만 맡는다.

```html
<div class="cherrie-button-group" role="group" aria-label="쪽 이동">
  <button type="button" class="cherrie-btn cherrie-btn--secondary">이전</button>
  <button type="button" class="cherrie-btn cherrie-btn--secondary">다음</button>
</div>
```

## 하지 말 것

- 서로 반대되는 동작(취소·삭제)을 붙이지 않는다. 실수로 눌린다.
- 한 묶음에 넷 넘게 붙이지 않는다.

```html
<div class="cherrie-button-group" role="group" aria-label="글 동작">
  <button type="button" class="cherrie-btn cherrie-btn--secondary">취소</button>
  <button type="button" class="cherrie-btn cherrie-btn--danger">삭제</button>
</div>
```

## 좁은 폭·손가락 화면

- 손가락 화면(`pointer: coarse`)과 640px 미만 폭에서 붙은 단추는 44px 이고 `--sm`도 44px 이다(`button.css`). 분할 단추의 아이콘 쪽(▾)도 묶음 안에서는 글자 단추와 같은 `control-h`를 따라, 붙은 단추의 아래 끝이 한 선에 선다(2026-12-07). 390px 화면에서 묶음이 넘치면 가로 묶음 대신 `cherrie-button-group--vertical`이나 메뉴로 접는다.
- 붙은 단추도 낱개 단추처럼 누르는 동안 97%로 줄어들고, `aria-busy="true"`인 단추는 다시 눌리지 않는다(Button 참고).
- hover 때 단추를 앞으로 올리는 규칙은 마우스가 있는 화면에만 걸린다.
- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.
