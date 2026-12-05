화면을 막고 그 위에 뜨는 대화상자이며, 휴대폰에서는 아래에서 올라오는 시트가 된다.

## 언제 쓰나

- 계속하기 전에 사용자의 결정이 꼭 필요할 때 쓴다: 삭제 확인, 짧은 입력.
- 되돌릴 수 없는 동작은 확인 대화상자로 한 번 막는다.
- 그냥 알리는 것은 `Alert`나 `Toast`다. 설명만 필요하면 `Tooltip`이다.

## 마크업

```html
<button type="button" class="ui-btn" data-ui-open="dlg">프로젝트 삭제</button>

<div class="ui-overlay" id="dlg" data-ui="dialog" hidden>
  <div class="ui-dialog" role="dialog" aria-modal="true" aria-labelledby="dlg-title" aria-describedby="dlg-desc">
    <div class="ui-dialog__head">
      <h2 class="ui-dialog__title" id="dlg-title">프로젝트를 삭제할까요?</h2>
      <button type="button" class="ui-dialog__close" aria-label="닫기" data-ui-close><svg …/></button>
    </div>
    <div class="ui-dialog__body" id="dlg-desc">삭제하면 되돌릴 수 없습니다.</div>
    <div class="ui-dialog__foot">
      <button class="ui-btn ui-btn--secondary" data-ui-close data-autofocus>취소</button>
      <button class="ui-btn ui-btn--danger">프로젝트 삭제</button>
    </div>
  </div>
</div>
```

- 변형: `ui-dialog--lg`(폭 720px). 480px 이하에서 시트로 만들려면 오버레이에 `ui-overlay--sheet`를 더한다. 이때 단추는 폭을 나눠 가진다.
- 부분: `__head`, `__title`, `__close`, `__body`, `__foot`.
- `form`으로 감싸도 머리·몸·발의 간격이 같다(`.ui-dialog > form`은 `display: contents`). 폼 대화상자는 `<div class="ui-dialog" role="dialog" …><form method="dialog"><div class="ui-dialog__head">…</div><div class="ui-dialog__body">…</div><div class="ui-dialog__foot">…</div></form></div>`다.
- 제목은 줄이 모자라면 긴 낱말도 꺾어 가로로 넘치지 않는다.

## 행동

- 여는 단추에 `data-ui-open="<overlay id>"`를 단다. 오버레이는 처음에 `hidden`이다.
- 닫는 단추에 `data-ui-close`를 단다. 오버레이의 빈 곳을 누르거나 Esc를 눌러도 닫힌다. 겹쳐 열려 있으면 맨 위 것만 닫힌다.
- 열면 첫 포커스를 아래 순서로 정한다. 머리의 닫기 단추(`__close`)는 첫 포커스 후보에서 늘 빠진다.
  1. `data-autofocus`·`autofocus`가 달린 요소.
  2. 위험 확인(`role="alertdialog"`이거나 안에 `ui-btn--danger`가 있음)이면 바닥(`__foot`)의 안전한 단추. 위험·주 단추가 아닌 단추(대개 `ui-btn--secondary`의 「취소」「돌아가기」)다. Enter를 잘못 눌러도 되돌릴 수 없는 동작이 일어나지 않는다.
  3. 본문(`__body`)의 첫 조작 요소(입력 칸 등).
  4. 바닥의 첫 조작 요소, 그다음 대화상자 자체.
- `Armatura.focus.trap`으로 Tab이 안에서만 돈다. 닫으면 연 요소로 돌아온다.
- 열린 동안 `body`의 스크롤을 막는다. 닫힌 동안 오버레이는 `hidden`이다.
- 명령형: `Armatura.dialog.open(id)`, `Armatura.dialog.close(id)`. 열고 닫힐 때 `ui-dialog:open`·`ui-dialog:close` 이벤트가 오른다(옛 이름도 함께 오르지만 다음 큰 판에서 빠진다).

## 움직임

- 열림: `duration-fast`, `scale-large`에서 1로, 투명도, `ease-smooth-out`. 막(`ui-overlay`)도 같이 나타난다.
- 닫힘: `duration-quick`, 1에서 `scale-large`로. 오버레이에 `data-state="closing"`이 걸려 막과 대화상자가 함께 사라진 뒤 `hidden`이 된다.

## 소비자가 주는 것

- 제목, 본문, 단추 글자. 위험한 동작의 확인 단추는 동작 이름을 반복하고 `ui-btn--danger`를 쓴다.
- 위험 동작은 확인 단추에 `ui-btn--danger`를 쓰면 처음 포커스가 저절로 취소 단추로 간다. 취소 단추에 `data-autofocus`를 달아도 같다.
- 입력 중인 내용이 있으면 막 클릭으로 닫히지 않게 제품이 막는다.
- 뒤 내용을 낭독기에서 가리는 일(`inert` 등)은 제품이 한다.

## 해야 할 것

- 단추는 오른쪽 정렬, 주 동작을 맨 오른쪽에 둔다.
- 제목은 질문이나 동작 이름으로 쓴다.

## 하지 말 것

- 대화상자 위에 대화상자를 겹치지 않는다.
- 「확인」「예」 같은 단추 글자를 쓰지 않는다.
- 긴 폼이나 여러 단계 흐름을 담지 않는다. 그럴 때는 화면 하나를 쓴다.
