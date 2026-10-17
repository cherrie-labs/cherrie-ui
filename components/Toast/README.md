방금 한 동작의 결과를 잠깐 알리고 사라지는 쪽지다.

## 언제 쓰나

- 저장·전송·삭제 같은 동작이 끝났다고 알릴 때 쓴다.
- 되돌리기 같은 짧은 후속 동작을 줄 때 쓴다.
- 화면에 남아야 하는 내용은 `Alert`다. Toast는 잠깐 보이고 사라지므로, 놓쳐도 되는 내용만 담는다.

## 마크업

```html
<div class="ui-toast-region">
  <div class="ui-toast ui-toast--danger" role="alert">
    <svg …aria-hidden="true">…</svg>
    <div class="ui-toast__body">
      <div class="ui-toast__title">메시지를 보내지 못했습니다</div>
      <div class="ui-toast__text">연결을 확인한 뒤 다시 시도해 주세요.</div>
      <button type="button" class="ui-toast__action">되돌리기</button>
    </div>
    <button type="button" class="ui-toast__close" aria-label="닫기"><svg …/></button>
  </div>
</div>
```

- `ui-toast-region`은 화면 오른쪽 아래(휴대폰에서는 아래 가운데 폭)에 고정되어 토스트를 쌓는다. 앱에 하나만 둔다.
- 변형: 기본, `ui-toast--success`·`--warning`·`--danger`·`--info`. 색은 아이콘에만 쓴다.
- 부분: `__body`, `__title`, `__text`, `__action`, `__close`.

## 소비자가 주는 것

- 제목 한 줄. 본문과 동작 단추는 필요할 때만 쓴다.
- `role`: 오류는 `role="alert"`, 나머지는 `role="status"`.
- 자동 닫힘: 오류가 아니면 5초 뒤에 닫는다. 오류는 자동으로 닫지 않고 사용자가 닫게 한다. 동작 단추가 있으면 마우스를 올리거나 포커스가 있는 동안 시간을 멈춘다.
- 여러 개가 쌓일 때는 최근 것을 아래에 둔다.

## 해야 할 것

- 닫기 단추를 늘 둔다.
- 되돌리기를 줄 때는 실제로 되돌려지는 경우에만 준다.

## 하지 말 것

- 읽어야만 하는 안내나 경고를 Toast에 넣지 않는다.
- 같은 결과를 토스트 여러 개로 반복하지 않는다.
- 토스트 안에 입력 칸이나 긴 글을 넣지 않는다.
