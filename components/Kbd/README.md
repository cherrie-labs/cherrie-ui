키보드 키를 글자로 보이는 작은 자판 모양 표시. 기본 `cherrie-kbd`는 툴팁 CSS에 있고, 이 컴포넌트가 크기와 키 조합을 더한다.

## 언제 쓰나

- 단축키 안내, 도움말 문장 안의 키 이름, 메뉴 항목 오른쪽의 단축키 표시에 쓴다.

### 쓰지 않을 때

- 눌러서 동작하는 요소가 아니다. 동작은 `Button`이 맡는다.

## 마크업

```html
<kbd class="cherrie-kbd">Esc</kbd>

<span class="cherrie-kbd-combo">
  <kbd class="cherrie-kbd">⌘</kbd><span class="cherrie-kbd-combo__sep" aria-hidden="true">+</span><kbd class="cherrie-kbd">K</kbd>
</span>
```

- 크기: `cherrie-kbd--sm` · 기본 · `cherrie-kbd--lg`. 문장 안에서는 기본, 단축키 목록에서는 `--lg`가 읽기 좋다.
- `cherrie-kbd--sm`은 글자 11px, 높이 20px(선 포함), 최소 폭 20px다. 작은 단추(`cherrie-btn--sm`, 32px) 안의 「⌘ K」처럼 좁은 자리에 쓴다. 11px 아래로는 ⌘ 같은 기호가 읽히지 않아 더 줄이지 않는다. 글 속 키(`cherrie-prose kbd`, 12px·21px)와는 한 단계 차이다.
- 키 조합은 `cherrie-kbd-combo`로 묶는다. 사이의 「+」는 `aria-hidden`이고, 조합이 줄 중간에서 갈라지지 않는다(`nowrap`).
- 툴팁 안에서는 `cherrie-tooltip .cherrie-kbd`가 투명 바탕으로 바뀐다.

## 움직임

없다.

## 소비자가 주는 것

- 키 이름. 맥 전용 기호(⌘ ⌥ ⇧)와 글자(Ctrl Alt Shift)는 제품이 사용자 환경에 맞춰 고른다.
- 단축키가 실제로 동작하게 하는 일. 이 컴포넌트는 모양만 준다.

## 해야 할 것

- 키 하나는 `kbd` 하나다. 조합은 `kbd`를 나란히 둔다.
- 실제 키 이름 그대로 쓴다(`Esc`, `Enter`). 영문 키 표기는 대소문자를 키보드 글자대로 맞춘다.
- 단축키를 알려 줄 때 무엇을 하는 단축키인지 같은 문장에 쓴다.

```html
<span class="cherrie-kbd-combo">
  <kbd class="cherrie-kbd">Ctrl</kbd><span class="cherrie-kbd-combo__sep" aria-hidden="true">+</span><kbd class="cherrie-kbd">K</kbd>
</span>
```

## 하지 말 것

- 「Ctrl+K」를 한 `kbd` 안에 통째로 넣지 않는다. 낭독기와 줄바꿈이 둘 다 어긋난다.
- `cherrie-kbd`를 단추처럼 눌리게 만들지 않는다.
- 장식 용도로 쓰지 않는다.

```html
<kbd class="cherrie-kbd">Ctrl+K</kbd>
```

