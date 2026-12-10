폼 칸을 쌓고 묶고 나란히 놓고, 아래 제출 줄과 오류 요약까지 한 틀로 다루는 배치 틀이다.

## 언제 쓰나

- `cherrie-field`·`cherrie-input`·`cherrie-select`·`cherrie-check` 같은 칸을 여럿 담는 폼에 쓴다.

### 쓰지 않을 때

- 칸 하나만 있는 검색 상자 같은 곳에는 쓰지 않는다.

## 마크업

```html
<form class="cherrie-form-layout" data-cherrie="form-layout" novalidate>
  <div class="cherrie-alert cherrie-alert--danger cherrie-form-layout__summary" role="alert" tabindex="-1" hidden>
    <i class="cherrie-icon" data-icon="warning-circle"></i>
    <div class="cherrie-alert__body">
      <div class="cherrie-alert__title">입력을 확인해 주세요</div>
      <ul class="cherrie-form-layout__errors"></ul>
    </div>
  </div>
  <fieldset class="cherrie-form-layout__group">
    <legend class="cherrie-form-layout__legend">기본 정보</legend>
    <p class="cherrie-form-layout__desc">다른 멤버에게 보입니다.</p>
    <div class="cherrie-field">…</div>
    <div class="cherrie-form-layout__row"><div class="cherrie-field">…</div><div class="cherrie-field">…</div></div>
  </fieldset>
  <div class="cherrie-form-layout__actions">
    <button type="reset" class="cherrie-btn cherrie-btn--text">취소</button>
    <button type="submit" class="cherrie-btn cherrie-btn--primary">저장</button>
  </div>
</form>
```

- 기본은 세로 쌓기다. `cherrie-form-layout--horizontal`은 라벨을 왼쪽 두 열로 놓고, 폼 상자가 600px 미만이면 세로로 접힌다. 라벨 폭은 `--_label`(200px)이다.
- `__row`는 두 칸 나란히(`__row--3`은 세 칸), 폼 상자가 480px 미만이면 한 칸씩이다.
- `__group`은 fieldset 묶음이다. 제목 `__legend`, 설명 `__desc`.
- `__actions`는 오른쪽 정렬이고 480px 미만에서는 상자 단추가 폭을 나눠 가진다. 글자 단추(`cherrie-btn--text`, 「취소」)는 늘지 않고 글자 폭 그대로 시작선에 서며, 남은 폭은 옆 상자 단추가 채운다.

## 행동

- `data-cherrie="form-layout"`이 오류 요약의 링크(`<a href="#칸id">`)를 누르면 그 칸으로 스크롤하고 포커스를 둔다.
- `Cherrie.formLayout.showSummary(form, [{ id, message }])`가 요약을 채우고 보이고 포커스를 요약으로 옮긴다. 요약은 `tabindex="-1"`이라 포커스 링을 그리지 않는다(낭독기가 읽기 시작할 자리일 뿐 Tab으로 닿는 자리가 아니다). `hideSummary(form)`으로 숨긴다. `focusField(id)`도 있다.

## 움직임

없다. 요약이 나타나는 것은 상태 바뀜이라 움직이지 않는다.

## 소비자가 주는 것

- 칸, 검증 규칙, 오류 문구. 칸마다 `aria-invalid`와 `cherrie-field__error`는 소비자가 건다.

## 해야 할 것

- 오류 요약은 제출 뒤 한 번에 모아 보이고, 각 칸 아래에도 같은 문구를 남긴다.
- 요약의 문구는 무엇이 잘못됐고 어떻게 고치는지 한 문장이다.
- 요약은 칸이 화면에 놓인 순서(문서 순서)다. `showSummary`가 넘겨받은 목록을 칸의 문서 위치로 다시 줄 세운다. 손으로 요약을 짜도 같은 순서로 둔다. 쪽 검사 「오류 요약 순서」(경고)가 링크가 가리키는 칸의 순서를 잰다.
- 칸 아래 오류 문장은 그 칸의 도움말을 되풀이하지 않는다. 도움말이 「이 번호로 문자를 보냅니다」면 오류는 「전화번호를 입력해 주세요. 예: 02-123-4567」처럼 고칠 꼴을 말한다.

```html
<div class="cherrie-stack cherrie-stack--12" style="inline-size: min(100%, 280px)">
  <div class="cherrie-alert cherrie-alert--danger" role="alert">
    <i class="cherrie-icon" data-icon="warning-circle"></i>
    <div class="cherrie-alert__body">
      <div class="cherrie-alert__title">입력을 확인해 주세요</div>
      <ul class="cherrie-form-layout__errors"><li><a href="#dd-fl-a">이메일을 name@example.com 처럼 입력해 주세요.</a></li></ul>
    </div>
  </div>
  <div class="cherrie-field">
    <label class="cherrie-field__label" for="dd-fl-a">이메일</label>
    <input class="cherrie-input" id="dd-fl-a" type="email" value="name@" aria-invalid="true">
    <div class="cherrie-field__error"><i class="cherrie-icon" data-icon="warning-circle"></i><span>이메일을 name@example.com 처럼 입력해 주세요.</span></div>
  </div>
</div>
```

## 하지 말 것

- 제출 줄에 「확인」「예」 같은 단추 글자를 쓰지 않는다.
- 칸 사이 간격을 칸마다 margin으로 주지 않는다.

```html
<div class="cherrie-form-layout__actions">
  <button type="reset" class="cherrie-btn cherrie-btn--text">아니요</button>
  <button type="submit" class="cherrie-btn cherrie-btn--primary">확인</button>
</div>
```

## 따라오는 제출 줄

화면보다 긴 폼은 `cherrie-form-layout__actions--sticky`를 더해 제출 줄이 화면 아래에 붙어 따라오게 한다. 바탕은 `bg`로 칠해 아래 내용이 비치지 않는다. 줄 위 24px은 바탕색으로 흐려져, 밑으로 지나가는 제목이나 칸이 위쪽 선에 잘린 것처럼 보이지 않는다.
