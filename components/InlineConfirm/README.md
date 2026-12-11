되돌릴 수 없지만 가벼운 동작을 그 자리에서 한 번 더 묻는 확인이다. 단추가 있던 자리가 결과를 말하는 상자로 바뀌고, 모달을 띄우지 않는다.

## 언제 쓰나

확인 방식은 되돌릴 수 있는지와 무게로 셋이다(`patterns.md` 「확인 세 칸」).

| 동작 | 방식 |
| --- | --- |
| 되돌릴 수 있다(보관·휴지통) | 확인 없이 하고 `Toast`에 「되돌리기」 |
| 되돌릴 수 없지만 가볍다(연결 해제·게시·초대 취소) | **이 컴포넌트** — 그 자리에서 결과 한 문장과 확인 |
| 되돌릴 수 없고 무겁다(계정·데이터 삭제) | `Dialog` + 대상 이름 다시 입력 |

## 마크업

```html
<div class="cherrie-inline-confirm" data-cherrie="inline-confirm">
  <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-confirm-start data-cherrie-part="start">연결 해제</button>
  <div class="cherrie-inline-confirm__box" role="group" aria-label="연결 해제 확인" hidden>
    <p class="cherrie-inline-confirm__text">연결을 해제하면 <b>새 대화는 더 이상 정리되지 않습니다.</b> 이미 정리된 결과는 남습니다.</p>
    <div class="cherrie-inline-confirm__actions">
      <button type="button" class="cherrie-btn cherrie-btn--danger cherrie-btn--sm" data-confirm-ok data-cherrie-part="confirm" data-busy-label="해제하는 중…">연결 해제</button>
      <button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--sm" data-confirm-cancel data-cherrie-close>취소</button>
    </div>
  </div>
</div>
```

- 시작 단추(`data-confirm-start`)는 상자가 열리면 숨는다. 상자(`__box`)는 `surface-sunken` 바탕에 결과 문장(`__text`)과 단추 둘이다.
- 확인 단추는 동작 이름을 반복한다(「연결 해제」). 진행 중 글자는 `data-busy-label`이다.

## 행동

- 상태는 `idle → confirm → busy`다. 열면 처음 포커스는 **취소**다. Esc는 취소와 같다.
- 확인을 누르면 두 단추가 잠기고(두 번 제출 방지) `cherrie-inline-confirm:confirm`이 난다. 서버에 묻는 일이면 이벤트에서 `preventDefault()` 하고, 끝나면 `detail.done()`, 실패하면 `detail.fail("문장")`을 부른다.
- 실패하면 상자를 닫지 않는다. 문장 아래에 오류(`__error`, `role="alert"`)를 보이고 다시 누를 수 있다.
- 성공하면 시작 단추 자리로 돌아가 포커스를 준다. 결과는 화면이 그 자리의 내용을 바꿔 보이고, 필요하면 `Toast`로 알린다.
- `Cherrie.get(뿌리).open()`·`close()`.

## 소비자가 주는 것

- 결과 한 문장: 무엇이 멈추고 무엇이 남는지. 「정말 하시겠습니까?」로 끝내지 않는다.
- 실패 문장: 무엇이 안 됐고 어떻게 하면 되는지.

## 하지 말 것

- 확인 상자 안에 입력 칸을 넣지 않는다. 입력이 필요하면 폼이나 `Dialog`다.
- 무거운 삭제(계정·데이터 파기)를 이 상자로 묻지 않는다. 그것은 `Dialog`다.
- 같은 화면에서 확인 상자를 둘 이상 동시에 열어 두지 않는다.

```html
<div class="cherrie-inline-confirm__box" role="group" aria-label="연결 해제 확인">
  <p class="cherrie-inline-confirm__text">해제 이유를 적어 주세요.</p>
  <input class="cherrie-input cherrie-input--sm" type="text" aria-label="해제 이유">
  <div class="cherrie-inline-confirm__actions">
    <button type="button" class="cherrie-btn cherrie-btn--danger cherrie-btn--sm">연결 해제</button>
    <button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--sm">취소</button>
  </div>
</div>
```

