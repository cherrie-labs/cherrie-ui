메시지를 쓰고 보내는 칸이다. 글이 길어지면 여덟 줄까지 늘어나고, Enter로 보내고 Shift+Enter로 줄을 바꾼다.

## 언제 쓰나

- 대화(`Chat`)의 입력 자리, 댓글·질문 입력처럼 한 번 쓰고 바로 보내는 글.

### 쓰지 않을 때

- 저장하고 고치는 긴 글은 폼의 `textarea.cherrie-input`이다.

## 마크업

```html
<form class="cherrie-composer" data-cherrie="composer">
  <textarea class="cherrie-composer__input" rows="1" placeholder="무엇이든 물어보세요" aria-label="메시지"></textarea>
  <div class="cherrie-composer__bar">
    <div class="cherrie-composer__tools">
      <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon" aria-label="파일 붙이기"><i class="cherrie-icon" data-icon="paperclip"></i></button>
    </div>
    <span class="cherrie-composer__hint cherrie-composer__hint--keys">Enter 보내기 · Shift+Enter 줄바꿈</span>
    <button type="submit" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm cherrie-btn--icon cherrie-composer__send" aria-label="보내기"><i class="cherrie-icon" data-icon="arrow-up"></i></button>
    <button type="button" data-cherrie-part="stop" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm cherrie-composer__stop">멈추기</button>
  </div>
</form>
```

- 바깥 모양은 입력 칸과 같다: 모서리 `radius-md`, 테두리 `control-border`, 포커스에서 `accent`.
- 도구(`__tools`)는 왼쪽, 안내(`__hint`)와 보내기는 오른쪽이다. 도구가 없으면 `__tools`를 비워 둔다.
- 도구 줄의 첫 아이콘 단추는 아이콘의 왼쪽 끝이 입력 글자의 시작선(상자 안쪽 여백 8 + 입력 안쪽 여백 4)에 선다. 부품이 첫 단추에 `--_flush` 음수 여백을 건다(`Button`의 `cherrie-flush-start`와 같은 값). 도구 단추(`cherrie-btn--sm`)는 좁은 폭에서도 보이는 크기를 32px로 두고 누름 범위만 44px로 넓힌다. 44px로 키우면 음수 여백이 상자 테두리를 넘는다. 그래서 좁은 폭·손가락 화면에서는 도구 단추 사이를 20px 띄워 이웃 누름 범위 사이가 8px 남게 한다.
- 키 안내(「Enter 보내기 · Shift+Enter 줄바꿈」)에는 `cherrie-composer__hint--keys`를 단다. 입력 칸 폭이 420px 미만이거나 손가락 화면이면 숨는다. 좁은 칸에서 「줄바꿈」 한 어절만 다음 줄로 떨어지지 않게 하려는 것이다. 상태 안내(「답을 받는 중에는 쓸 수 없습니다」)에는 달지 않는다.

## 행동

- 글이 비었거나 칸이 꺼졌으면 보내기 단추가 꺼진다.
- Enter는 보내고 Shift+Enter는 줄을 바꾼다. **한글을 조합하는 중의 Enter는 보내지 않는다**(`isComposing`). 조합을 확정하는 Enter다.
- 보내면 `cherrie-composer:send`(`detail.text`)가 난다. 소비자가 `preventDefault()`하면 쓴 글을 지우지 않는다. 막지 않으면 칸을 비운다.
- `Cherrie.composer.setStreaming(el, true)`: 답이 흘러나오는 동안 보내기 대신 「멈추기」를 보인다. 누르면 `cherrie-composer:stop`이 난다.
- `Cherrie.composer.setValue(el, text)`: 예시 질문 같은 글을 칸에 넣고 포커스한다.
- 칸을 끄려면 바깥에 `aria-disabled="true"`를 단다.

## 소비자가 주는 것

- 보내기 처리와 실패 처리(`Chat`의 `setStatus`).
- 이름(`aria-label`). 자리표시 글은 이름을 대신하지 않는다.

## 하지 말 것

- 보내는 동안 칸을 꺼서 다음 글을 못 쓰게 하지 않는다. 막는 것은 보내기 단추뿐이다.
- Enter를 줄바꿈으로, Ctrl+Enter를 보내기로 바꾸지 않는다. 한 제품 안에서 보내는 키는 하나다.

```html
<form class="cherrie-composer">
  <textarea class="cherrie-composer__input" rows="1" aria-label="메시지" disabled>다음 질문을 미리 적어 두고 싶은데</textarea>
  <div class="cherrie-composer__bar">
    <span class="cherrie-composer__hint">답을 받는 중에는 쓸 수 없습니다</span>
    <button type="button" data-cherrie-part="stop" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm cherrie-composer__stop">멈추기</button>
  </div>
</form>
```

