화면을 막고 그 위에 뜨는 대화상자이며, 휴대폰에서는 아래에서 올라오는 시트가 된다.

## 언제 쓰나

- 계속하기 전에 사용자의 결정이 꼭 필요할 때 쓴다: 삭제 확인, 짧은 입력.
- 되돌릴 수 없는 동작은 확인 대화상자로 한 번 막는다.

### 쓰지 않을 때

- 그냥 알리는 것은 `Alert`나 `Toast`다. 설명만 필요하면 `Tooltip`이다.

## 마크업

```html
<button type="button" class="cherrie-btn" data-cherrie-open="dlg">프로젝트 삭제</button>

<dialog class="cherrie-overlay" id="dlg" data-cherrie="dialog" role="alertdialog" aria-labelledby="dlg-title" aria-describedby="dlg-desc">
  <div class="cherrie-dialog">
    <div class="cherrie-dialog__head">
      <h2 class="cherrie-dialog__title" id="dlg-title">프로젝트를 삭제할까요?</h2>
      <button type="button" class="cherrie-dialog__close" data-cherrie-part="close" aria-label="닫기" data-cherrie-close><svg …/></button>
    </div>
    <div class="cherrie-dialog__body" id="dlg-desc">삭제하면 되돌릴 수 없습니다.</div>
    <div class="cherrie-dialog__foot">
      <button class="cherrie-btn cherrie-btn--secondary" data-cherrie-close data-autofocus data-cherrie-part="cancel">취소</button>
      <button class="cherrie-btn cherrie-btn--danger">프로젝트 삭제</button>
    </div>
  </div>
</dialog>
```

- 변형: `cherrie-dialog--lg`(폭 720px). `cherrie-dialog--full`(거의 화면 전체)은 막의 안쪽 여백(상하좌우 같은 `space-24`)만 남기고 화면을 채운다. 몸(`__body`)이 남는 높이를 다 받고, 넘치면 몸만 스크롤한다. 640px 미만에서는 여백·모서리 없이 화면 전체이고 안쪽 여백이 `space-16`이다. 미리보기 iframe·큰 그림처럼 화면을 넓게 써야 하는 내용에 쓴다(문서 사이트의 템플릿 「크게 열기」). 480px 미만에서 시트로 만들려면 오버레이에 `cherrie-overlay--sheet`를 더한다. 같은 뿌리에 `data-sheet-form`도 단다. React는 공급자 `<Dialog sheet>` 하나로 정한다(`Dialog.Overlay`에는 `sheet`가 없다). 헤드리스 Dialog가 이 표지를 뿌리에 적고 CSS가 클래스 없이도 이 표지로 시트 꼴을 그린다. 안의 Select가 클래스 대신 이것으로 「이미 시트 안」을 알아 시트를 겹쳐 열지 않는다. 이때 단추는 폭을 나눠 가진다. 시트에서 발(`cherrie-dialog__foot`)은 위에 `border` 1px 선을 두고 시트 아래에 붙는다. 긴 폼을 열어도 취소·제출 단추가 첫 화면에 남는다. 스크롤이 없는 짧은 대화상자에서는 발이 제자리(시트 맨 아래)에 있어 본문 마지막 줄을 덮지 않는다.
- 부분: `__head`, `__title`, `__close`, `__body`, `__foot`, `__tools`.
- 머리 도구(`__tools`): 제목과 닫기 사이에 두는 분할 선택·작은 단추 묶음이다. `__head` 안에서 `__title`(또는 제목을 감싼 상자) 다음, `__close` 앞에 둔다. 머리는 이때 「제목 · 닫기」 줄과 그 아래 도구 줄로 나뉜다. `cherrie-dialog--full`의 폭이 880px 이상이면 도구가 제목과 같은 줄 오른쪽으로 올라간다.
- `form`으로 감싸도 머리·몸·발의 간격이 같다(`.cherrie-dialog > form`은 `display: contents`). 폼 대화상자는 `<dialog class="cherrie-overlay" …><div class="cherrie-dialog"><form method="dialog"><div class="cherrie-dialog__head">…</div><div class="cherrie-dialog__body">…</div><div class="cherrie-dialog__foot">…</div></form></div></dialog>`다. 역할은 `<dialog>`가 갖으므로 `role="dialog"`를 따로 달지 않는다.
- 제목은 줄이 모자라면 긴 낱말도 꺾어 가로로 넘치지 않는다.

## 행동

- 오버레이는 `<dialog>`이고 `showModal()`로 열린다. 최상위 층(top layer)에 뜨므로 부모의 `overflow`·`z-index`에 잘리거나 가려지지 않는다. 이름(`aria-labelledby`·`aria-describedby`)은 `<dialog>`에 단다.
- 여는 단추에 `data-cherrie-open="<dialog id>"`를 단다. 여는 단추에는 스크립트가 `aria-haspopup="dialog"`를 단다.
- 닫는 단추에 `data-cherrie-close`를 단다. 막(대화상자 바깥)을 누르거나 Esc를 눌러도 닫힌다. 겹쳐 열려 있으면 맨 위 것만 닫힌다.
- 열면 첫 포커스를 아래 순서로 정한다. 머리의 닫기 단추(`__close`)는 첫 포커스 후보에서 늘 빠진다. 브라우저는 첫 조작 요소(대개 닫기 단추)로 보내므로 스크립트가 열고 나서 다시 옮긴다.
  1. `data-autofocus`·`autofocus`가 달린 요소.
  2. 위험 확인(`role="alertdialog"`)이면 바닥의 취소 단추(`data-cherrie-part="cancel"`). 클래스는 읽지 않는다. 취소 단추가 없으면 어떤 단추에도 초점을 주지 않고 대화상자 자체(`tabindex="-1"`)에 준다. Enter를 잘못 눌러도 되돌릴 수 없는 동작이 일어나지 않는다. 0.2부터는 위험 단추의 클래스(`cherrie-btn--danger`)로는 위험 확인을 알아보지 않는다.
  3. 본문(`__body`)의 첫 조작 요소(입력 칸 등).
  4. 바닥의 첫 조작 요소, 그다음 대화상자 자체.
- 뒤 문서는 브라우저가 비활성(inert)으로 만들어 Tab·클릭·낭독기가 닿지 않는다. 닫으면 연 요소로 포커스가 돌아온다.
- 열린 동안 문서 스크롤이 멈춘다(CSS `html:has(dialog:modal)`).
- 명령형: `Cherrie.get(id).open()`, `Cherrie.get(id).close()`. 열고 닫힐 때 `cherrie-dialog:open`·`cherrie-dialog:close` 이벤트가 오른다.
- 손가락 화면(`pointer: coarse`)과 640px 미만 폭에서 닫기 단추(`cherrie-dialog__close`)는 보이는 크기(`control-sm`)를 그대로 두고 `::after`로 누름 범위만 44 × 44px 로 넓힌다(`Button` 아이콘 단추와 같은 방법).

## 움직임

- 열림: `duration-fast`, `scale-large`에서 1로, 투명도, `ease-smooth-out`. 막(`cherrie-overlay`)도 같이 나타난다.
- 닫힘: `duration-quick`, 1에서 `scale-large`로. `<dialog>`에 `data-closing`이 걸려 막과 대화상자가 함께 사라진 뒤 `close()`된다.

## 소비자가 주는 것

- 제목, 본문, 단추 글자. 위험한 동작의 확인 단추는 동작 이름을 반복하고 `cherrie-btn--danger`를 쓴다. 대화상자에는 `role="alertdialog"`를 단다.
- 위험 동작은 대화상자에 `role="alertdialog"`를 달고 취소 단추에 `data-cherrie-part="cancel"`을 단다. 처음 포커스가 그 단추로 간다. 취소 단추의 자리나 `data-cherrie-close` 여부는 보지 않는다. 취소 단추는 누르면 대화상자를 닫는다(`data-cherrie-close`를 함께 달지 않아도 닫는다). React에서는 `<Dialog alert>`가 뿌리에 `role="alertdialog"`를 달고 `<Dialog.Cancel>`이 취소 단추다. 표시가 없으면 어떤 단추에도 포커스를 주지 않고 대화상자 자체로 보낸다(위험 단추에 Enter가 먼저 닿지 않게). 확인 단추의 `cherrie-btn--danger`는 색만 정하고 동작에는 영향이 없다.
- 입력 중인 내용이 있으면 막 클릭으로 닫히지 않게 제품이 막는다.

## 해야 할 것

- 단추는 오른쪽 정렬, 주 동작을 맨 오른쪽에 둔다.
- 제목은 질문이나 동작 이름으로 쓴다.

```html
<div class="cherrie-dialog" role="dialog" aria-label="프로젝트를 삭제할까요?">
  <div class="cherrie-dialog__head"><h2 class="cherrie-dialog__title">프로젝트를 삭제할까요?</h2></div>
  <div class="cherrie-dialog__body">삭제하면 되돌릴 수 없습니다.</div>
  <div class="cherrie-dialog__foot">
    <button type="button" class="cherrie-btn cherrie-btn--secondary">취소</button>
    <button type="button" class="cherrie-btn cherrie-btn--danger">프로젝트 삭제</button>
  </div>
</div>
```

## 하지 말 것

- 「확인」「예」 같은 단추 글자를 쓰지 않는다.
- 대화상자 위에 대화상자를 겹치지 않는다.
- 긴 폼이나 여러 단계 흐름을 담지 않는다. 그럴 때는 화면 하나를 쓴다. `cherrie-dialog--full`도 폼을 담는 화면 대신이 아니다 — 지금 쪽을 떠나지 않고 큰 내용을 잠깐 보는 데 쓴다.

```html
<div class="cherrie-dialog" role="dialog" aria-label="프로젝트를 삭제할까요?">
  <div class="cherrie-dialog__head"><h2 class="cherrie-dialog__title">프로젝트를 삭제할까요?</h2></div>
  <div class="cherrie-dialog__body">삭제하면 되돌릴 수 없습니다.</div>
  <div class="cherrie-dialog__foot">
    <button type="button" class="cherrie-btn cherrie-btn--secondary">아니요</button>
    <button type="button" class="cherrie-btn cherrie-btn--danger">예</button>
  </div>
</div>
```

