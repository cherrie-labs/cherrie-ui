방금 한 동작의 결과를 잠깐 알리고 사라지는 쪽지다.

## 언제 쓰나

- 저장·전송·삭제 같은 동작이 끝났다고 알릴 때 쓴다.
- 되돌리기 같은 짧은 후속 동작을 줄 때 쓴다.

### 쓰지 않을 때

- 화면에 남아야 하는 내용은 `Alert`다. Toast는 잠깐 보이고 사라지므로, 놓쳐도 되는 내용만 담는다.

## 마크업

```html
<div class="cherrie-toast-region" data-cherrie="toast" id="toast-region">
  <div class="cherrie-toast cherrie-toast--danger" role="alert">
    <i class="cherrie-icon" data-icon="warning-circle"></i>
    <div class="cherrie-toast__body">
      <div class="cherrie-toast__title">메시지를 보내지 못했습니다</div>
      <div class="cherrie-toast__text">연결을 확인한 뒤 다시 시도해 주세요.</div>
      <button type="button" class="cherrie-toast__action">되돌리기</button>
    </div>
    <button type="button" class="cherrie-toast__close" aria-label="닫기"><i class="cherrie-icon" data-icon="x"></i></button>
  </div>
</div>
```

- `cherrie-toast-region`은 화면 오른쪽 아래(휴대폰에서는 아래 가운데 폭)에 고정되어 토스트를 쌓는다. 앱에 하나만 두고, `data-cherrie="toast"`와 `id`를 달아 쪽 끝(`</body>` 앞)에 직접 쓴다. 스크립트 태그 묶음(`cherrie.js`)은 영역이 없으면 `body` 끝에 기본 영역 하나를 만든다(아래 「행동」). ESM으로 `start`를 직접 부르는 쪽은 영역이 없으면 토스트를 띄울 곳이 없다. 영역 안의 토스트는 `show()`가 만든다. 위 마크업은 띄운 뒤의 모양이다.
- 변형: 기본, `cherrie-toast--success`·`--warning`·`--danger`·`--info`. 색은 아이콘에만 쓴다.
- 부분: `__body`, `__title`, `__text`, `__action`, `__close`.
- 서랍(`cherrie-overlay--drawer`)이나 시트(`cherrie-bottom-sheet`, 휴대폰의 `cherrie-overlay--sheet`)가 열려 있으면 토스트 영역이 80px 올라가 아래 단추 줄을 가리지 않는다(CSS `:has` 규칙이라 스크립트가 필요 없다).
- 페이지 아래에 고정된 동작 막대(구매 단추 줄, 저장 막대)에는 `data-sticky-bottom`을 단다. 그 요소가 문서에 있고 `hidden`이 아니면 토스트 영역이 `--cherrie-sticky-bottom-h`(기본 72px = `control-lg` + 위아래 12px)만큼 올라간다. 막대 높이가 다르면 `:root { --cherrie-sticky-bottom-h: 88px; }`처럼 제품이 준다. 넓은 화면에서 막대를 CSS로만 감추면 규칙이 그대로 걸리니, 막대가 없는 화면에서는 `hidden`을 달거나 같은 미디어 조건에서 `--cherrie-sticky-bottom-h: 0px`을 준다.
- 화면 끝에서 띄우는 기본 거리는 `--cherrie-toast-offset-bottom`(넓은 화면 24px, 480px 미만 16px + 홈 막대 안전 영역)이다. 바꾸려면 `.cherrie-toast-region`에 이 변수를 준다.
- 본문 칸은 닫기 단추 앞까지 다 쓴다(`minmax(0, 1fr)`). 표시 아이콘이 없는 토스트도 본문이 넓은 칸에 놓인다.

## 행동

- 띄우는 길은 둘이다. 영역을 마크업에 두었으면 `Cherrie.get("toast-region").show({ tone, title, text, action: { label, onClick }, duration })`가 그 영역에 토스트를 쌓는다. 스크립트 태그 묶음에서는 `Cherrie.toast(opts)`도 된다. 문서에 영역이 있으면 첫 영역에 띄우고, 없으면 `body` 끝에 기본 영역(`<div class="cherrie-toast-region" data-cherrie="toast">`) 하나를 만들어 띄운다. 두 길 모두 `{ id, close }`를 돌려준다. `Cherrie.toast(opts)`를 문서를 읽는 중에 부르면 다 읽은 뒤에 띄우고, 그때 `id`는 뜬 뒤에 채워진다. 부품 묶음에 Toast가 없으면 콘솔에 한 번 알리고 `null`을 돌려준다. 영역의 자리를 정하거나 모달 안에 따로 두려면 영역을 마크업에 둔다. `tone`은 `success`·`warning`·`danger`·`info`(기본 `info`)다.
- 영역 안에 낭독 영역이 둘 생긴다: 오류는 `role="alert"`, 나머지는 `role="status"`. 모달(`<dialog>`)이 열린 동안에는 바깥이 비활성이라 영역을 맨 위 모달(가장 나중에 연 모달) 안으로 옮겨 토스트를 누를 수 있게 하고, 그 모달이 닫히면 다음 맨 위 모달이나 원래 자리로 되돌린다. 모달 안에 영역(`data-cherrie="toast"`)을 따로 두면 그 모달 안의 단추는 그 영역에 띄우고, 문서 영역에 띄우라는 요청(`show()`, 모달 밖 단추)도 그 영역으로 넘긴다. React에서는 영역을 옮기지도 넘기지도 않는다: 모달 위에 토스트를 띄우려면 `Dialog.Content` 안에 `<Toast.Region>`을 두고, 그 `<Toast>` 공급자 안의 단추(`Toast.Trigger`)나 `useApi`로 띄운다. 앱 전체를 감싼 `<Toast>` 공급자로 모달이 열린 동안 띄운 토스트는 모달 아래에 떠서 보이기는 하지만 누르거나 초점을 줄 수 없다.
- 오류가 아니면 5초(`duration`, 밀리초) 뒤에 닫힌다. 오류는 자동으로 닫히지 않는다. `duration: 0`이면 안 닫힌다. 마우스를 올리거나 포커스가 안에 있는 동안 시간이 멈춘다.
- 닫기 단추와 동작 단추를 누르면 닫힌다. 반환값 `{ id, close }`의 `close()`로 직접 닫고, `Cherrie.get("toast-region").dismiss(id)`로도 닫는다.
- 선언형: `<button data-cherrie-toast='{"tone":"success","title":"저장했습니다"}'>` 같은 단추도 된다. 영역이 여럿이면 단추에 `data-cherrie-toast-region="<영역 id>"`로 고른다. 스크립트 태그 묶음에서는 영역이 없어도 이 단추가 같은 기본 영역에 띄운다.

## 움직임

- 열림: `duration-medium`, 16px(`space-16`) 아래·`scale-medium`·`blur-small`에서 제자리로, `ease-smooth-out`.
- 닫힘: `duration-fast`, 같은 모양으로 되돌아가며 사라진다(`data-closing`).

## 소비자가 주는 것

- 제목 한 줄. 본문과 동작 단추는 필요할 때만 쓴다.
- 낭독 영역(`role`)과 자동 닫힘은 스크립트가 맡는다. 직접 마크업을 쓸 때만 오류에 `role="alert"`, 나머지에 `role="status"`를 단다.
- 여러 개가 쌓일 때는 최근 것을 아래에 둔다.

## 해야 할 것

- 닫기 단추를 늘 둔다.
- 되돌리기를 줄 때는 실제로 되돌려지는 경우에만 준다.

```html
<div class="cherrie-toast" role="status" style="inline-size: min(100%, 300px)">
  <i class="cherrie-icon" data-icon="check-circle"></i>
  <div class="cherrie-toast__body"><div class="cherrie-toast__title">저장했습니다</div></div>
  <button type="button" class="cherrie-toast__close" aria-label="닫기"><i class="cherrie-icon" data-icon="x"></i></button>
</div>
```

## 하지 말 것

- 읽어야만 하는 안내나 경고를 Toast에 넣지 않는다.
- 같은 결과를 토스트 여러 개로 반복하지 않는다.
- 토스트 안에 입력 칸이나 긴 글을 넣지 않는다.

```html
<div class="cherrie-toast cherrie-toast--danger" role="alert" style="inline-size: min(100%, 300px)">
  <i class="cherrie-icon" data-icon="warning-circle"></i>
  <div class="cherrie-toast__body">
    <div class="cherrie-toast__title">계정이 내일 정지됩니다</div>
    <div class="cherrie-toast__text">밀린 요금을 오늘 안에 내야 계속 쓸 수 있습니다.</div>
  </div>
</div>
```

