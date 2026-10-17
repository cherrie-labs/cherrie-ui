화면을 막고 그 위에 뜨는 대화상자이며, 휴대폰에서는 아래에서 올라오는 시트가 된다.

## 언제 쓰나

- 계속하기 전에 사용자의 결정이 꼭 필요할 때 쓴다: 삭제 확인, 짧은 입력.
- 되돌릴 수 없는 동작은 확인 대화상자로 한 번 막는다.
- 그냥 알리는 것은 `Alert`나 `Toast`다. 설명만 필요하면 `Tooltip`이다.

## 마크업

```html
<div class="ui-overlay">
  <div class="ui-dialog" role="dialog" aria-modal="true" aria-labelledby="dlg-title" aria-describedby="dlg-desc">
    <div class="ui-dialog__head">
      <h2 class="ui-dialog__title" id="dlg-title">프로젝트를 삭제할까요?</h2>
      <button type="button" class="ui-dialog__close" aria-label="닫기"><svg …/></button>
    </div>
    <div class="ui-dialog__body" id="dlg-desc">삭제하면 되돌릴 수 없습니다.</div>
    <div class="ui-dialog__foot">
      <button class="ui-btn ui-btn--secondary">취소</button>
      <button class="ui-btn ui-btn--danger">프로젝트 삭제</button>
    </div>
  </div>
</div>
```

- 변형: `ui-dialog--lg`(폭 720px). 480px 이하에서 시트로 만들려면 오버레이에 `ui-overlay--sheet`를 더한다. 이때 단추는 폭을 나눠 가진다.
- 부분: `__head`, `__title`, `__close`, `__body`, `__foot`.

## 소비자가 주는 것

- 제목, 본문, 단추 글자. 위험한 동작의 확인 단추는 동작 이름을 반복하고 `ui-btn--danger`를 쓴다.
- 포커스: 열리면 안쪽 첫 조작 요소(위험 동작은 취소)로 옮기고, 안에서만 돌게 한다. 닫히면 연 요소로 돌려준다.
- Esc로 닫는다. 오버레이 바깥을 눌러 닫을지는 제품이 정하되, 입력 중인 내용이 있으면 닫지 않는다.
- 열린 동안 뒤 화면의 스크롤을 막고, 뒤 내용은 낭독기에서 가린다.

## 해야 할 것

- 단추는 오른쪽 정렬, 주 동작을 맨 오른쪽에 둔다.
- 제목은 질문이나 동작 이름으로 쓴다.

## 하지 말 것

- 대화상자 위에 대화상자를 겹치지 않는다.
- 「확인」「예」 같은 단추 글자를 쓰지 않는다.
- 긴 폼이나 여러 단계 흐름을 담지 않는다. 그럴 때는 화면 하나를 쓴다.
