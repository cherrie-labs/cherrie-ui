한 줄·여러 줄 글자 입력 칸. 이름(label)·도움말·오류·글자 수가 한 틀(`cherrie-field`)로 묶인다.

## 언제 쓰나

- 이름·이메일·메모처럼 사용자가 직접 글자를 적을 때 쓴다.
- 여러 줄은 `textarea`에 같은 `cherrie-input`을 단다.

### 쓰지 않을 때

- 정해진 목록에서 고르면 `Select`, 켜고 끄기면 `Switch`나 `Checkbox`를 쓴다.

## 마크업

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="email">이메일</label>
  <input class="cherrie-input" id="email" type="email"
         aria-invalid="true" aria-describedby="email-err">
  <div class="cherrie-field__error" id="email-err">
    <i class="cherrie-icon" data-icon="warning-circle"></i>
    <span>올바른 이메일 주소를 입력해 주세요.</span>
  </div>
</div>
```

- 도움말은 `cherrie-field__help`, 오류는 `cherrie-field__error`(아이콘 + 문장), 글자 수는 `cherrie-field__count`다.
- 선택 항목은 label 안에 `<span class="cherrie-field__opt">(선택)</span>`을 둔다.
- 아이콘이 붙은 칸은 `cherrie-input-wrap` 안에 아이콘 SVG를 먼저, `cherrie-input`을 뒤에 둔다.
- 작은 칸은 `cherrie-input--sm`, 읽기 전용은 `readonly` 속성이다. 꺼진 칸과 읽기 전용 칸은 `control-disabled` 바탕이다. 보통 칸(`surface`)과 두 테마 모두 1.1:1 이상 갈린다(어두운 테마는 한 단계 깊은 `neutral-950`).
- 값 길이가 정해진 칸은 칸 폭을 값에 맞춘다. 우편번호·연도·수량처럼 짧은 값은 `cherrie-field--short`(`field-short` 120), 전화번호·이름처럼 중간 값은 `cherrie-field--medium`(`field-medium` 240)을 묶음에 단다. 라벨·도움말·오류 문장은 묶음 폭을 그대로 쓴다. 놓인 상자가 더 좁으면 상자 폭에서 멈춘다.

## 행동

- 폼에 `data-cherrie="field-validate"`를 달면 제출 때 `required` 칸을 검사한다. 브라우저 기본 말풍선은 끈다(`novalidate`).
- 비었거나 형식이 틀린 칸에는 `aria-invalid="true"`, 오류 문장(`cherrie-field__error`, 없으면 필드 묶음 `cherrie-field`의 맨 끝, 곧 도움말 아래에 만들고 `aria-describedby`로 잇는다. 묶음이 없으면 칸(체크박스는 `cherrie-check` 라벨) 바로 뒤), 흔들림이 걸리고 첫 칸으로 포커스가 간다. 문장을 바꾸려면 칸에 `data-error`를 단다. 빈 칸과 틀린 꼴에 다른 문장을 주려면 `data-error-missing`(비었을 때)과 `data-error-invalid`(꼴이 틀렸을 때)를 단다. 둘이 없으면 `data-error`를 쓴다. 필수가 아닌 칸도 값이 있으면 꼴(`type`, `pattern`, `min`, `max`, 길이)을 검사한다.
- 고쳐 쓰면 오류가 걷힌다. 모두 통과하면 제출을 막지 않는다.
- 검사는 폼의 capture 단계에서 `submit`을 먼저 듣는다. 제품이 폼에 `submit` 듣개를 먼저 달아도 검사가 앞선다. 틀린 칸이 있으면 `preventDefault`와 `stopImmediatePropagation`으로 멈추므로 **제품의 `submit` 처리기는 검사를 통과한 경우에만 불린다.** `formnovalidate` 단추로 낸 제출은 검사하지 않는다.
- 폼에 결과 이벤트가 올라온다. 틀리면 `cherrie-field-validate:invalid`(`detail.fields`는 틀린 칸 배열), 맞으면 `cherrie-field-validate:valid`다. `valid`는 제품의 처리기보다 먼저 올라온다.
- 다른 부품(`DateInput`의 범위 오류, `NumberInput`의 `data-min` 미만 등)이 칸에 `setCustomValidity`로 건 오류도 틀림으로 본다. 그 부품이 보인 문장을 그대로 쓰고, 제출은 막힌다. 제품이 직접 만든 칸의 서버 검증 오류도 `input.setCustomValidity("문장")`으로 걸면 같은 길로 보인다. 풀 때는 `setCustomValidity("")`다.
- 오류 칸을 스스로 그리는 부품(`DateInput`·`DateRangeInput`·`DateTimeInput`·`TimeInput`·`NumberInput`·`OtpInput`·`TagInput`)의 칸이 그 부품이 건 오류로 틀렸으면, 문장은 그 부품의 오류 칸 하나만 보인다. 폼 검사는 틀림 표시·포커스·흔들림만 하고 오류 칸을 하나 더 만들지 않는다. 이 부품들은 뿌리에 표지 `data-cherrie-error-owner`를 달고, 폼 검사는 부품 이름 대신 이 표지로 가린다. 필수 칸이 비어 틀린 경우는 부품이 문장을 내지 않으므로 폼 검사가 오류 칸을 만든다.
- 입력할 때 오류를 걷는 검사는 고친 칸과 같은 `name`의 칸(라디오 묶음)만 다시 읽는다. 제출할 때만 모든 칸을 읽는다.
- 다른 곳에서 흔들기만 하려면 `Cherrie.motion.replay(el, "cherrie-shake")`.
- 도움말과 오류 문장은 `text-wrap: pretty`라 마지막 줄에 낱말 하나만 넘어가지 않는다(2026-12-06).
- 오류가 보이는 동안 같은 말을 되풀이할 도움말에는 `data-hide-on-error`를 단다. `.cherrie-field` 바로 아래 오류(`cherrie-field__error`)가 보이면 숨는다.
- 오류 칸(`aria-invalid="true"`)과 그 칸을 바로 담은 틀에서는 포커스 링이 `focus-ring-danger`(오류 색)다. 빨간 테두리 밖에 파란 링이 겹치지 않는다. 링은 테두리 위에 겹쳐 그린다(`outline-offset: -1px`). 틈을 두면 빨간 선이 두 겹으로 보이기 때문이다. 숫자 입력·태그 입력 틀도 같다.

## 헤드리스에서 자리 표지

헤드리스 연결 층(React·Vue, 디자인 클래스 없는 마크업)은 클래스를 읽지 않으므로 오류 칸과 흔들림의 자리를 부위 표지로 찾는다. 디자인 클래스를 쓰는 마크업에도 같이 단다.

| 표지 | 다는 곳 | 하는 일 |
| --- | --- | --- |
| `data-cherrie-part="field"` | 라벨·칸·도움말을 묶은 요소(`cherrie-field`) | 폼 검사가 만든 오류 칸을 이 묶음의 맨 끝(도움말 아래)에 둔다. 스크립트 태그 묶음은 제출할 때 표지 없는 `cherrie-field`에 이 표지를 달아 준다. 둘 다 없으면 칸 바로 뒤에 둔다. React·Vue에서 이 자리에 두려면 칸을 묶음의 마지막 자식으로 둔다 |
| `data-cherrie-part="wrap"` | 칸을 감싼 틀(`cherrie-input-wrap`처럼 테두리를 그리는 요소) | 흔들림(`data-shake`)을 칸 대신 이 틀에 건다. 없으면 칸 자신이 흔들린다 |
| `data-cherrie-error-owner` | 오류 칸을 스스로 그리는 부품의 뿌리. 부품이 단다 | 폼 검사가 이 안의 칸에 오류 칸을 하나 더 만들지 않는다(위 「행동」) |

```html
<form data-cherrie="field-validate">
  <div class="cherrie-field" data-cherrie-part="field">
    <label class="cherrie-field__label" for="q">검색어</label>
    <div class="cherrie-input-wrap" data-cherrie-part="wrap">
      <svg aria-hidden="true">…</svg>
      <input class="cherrie-input" id="q" name="q" required>
    </div>
  </div>
</form>
```

## 움직임

- 오류 흔들림(`cherrie-shake`): 좌우 `distance-base`, `distance-small` 순으로 오가며 토막마다 `duration-micro`, `ease-smooth-out`. 총 400ms.
- 테두리색 전환: `duration-quick`.

## 소비자가 주는 것

- 보이는 label 글자와 `for`·`id` 연결.
- 도움말·오류·글자 수의 `id`를 `aria-describedby`로 칸에 잇는다.
- 오류일 때 `aria-invalid="true"`와 `cherrie-field__error` 문장. 문장은 무엇이 잘못됐고 어떻게 고치는지 쓴다.
- 입력 종류에 맞는 `type`·`autocomplete`·`inputmode`.
- 꺼짐은 `disabled`다.

## 해야 할 것

- 모든 칸에 보이는 label을 둔다.
- 오류는 테두리(`danger`)와 문장을 함께 보인다. 문장에는 아이콘이 붙는다.
- 글자 수 제한이 있으면 `maxlength`와 `cherrie-field__count`를 함께 쓴다.
- 칸을 꺼야 하는 이유가 있으면 도움말로 적는다.

```html
<div class="cherrie-field" style="inline-size: min(100%, 240px)">
  <label class="cherrie-field__label" for="dd-tf-a">이메일</label>
  <input class="cherrie-input" id="dd-tf-a" type="email" placeholder="name@example.com">
</div>
```

## 하지 말 것

- 자리표시 글자(`placeholder`)로 label을 대신하지 않는다. 자리표시는 입력 예시만 맡는다.
- 오류를 빨간 테두리만으로 알리지 않는다.
- 꺼진 칸을 `opacity`로 흐리지 않는다.
- 칸마다 `margin`으로 간격을 주지 않는다. 부모의 `gap`을 쓴다.

```html
<div class="cherrie-field" style="inline-size: min(100%, 240px)">
  <input class="cherrie-input" type="email" placeholder="이메일" aria-label="이메일">
</div>
```

## 칸 끝 단추

비밀번호 보이기·지우기처럼 칸 안 오른쪽에 붙는 작은 단추는 `cherrie-input-wrap` 안에 `cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-input-wrap__end`로 둔다. 칸의 오른쪽 안쪽 여백은 자동으로 늘어난다. 단추에는 `aria-label`을, 보이기 토글에는 `aria-pressed`를 단다.

## 좁은 폭·손가락 화면

- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(밀도 역할 `control-h`), `--sm` 칸은 36px(`control-sm`)이다. 입력 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css).
- 테두리는 `control-border`다. 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(`docs/foundations/color.md` 「색 — 두 층」). 마우스를 올렸을 때 진해지는 테두리(`border-hover`)는 마우스가 있는 화면에만 생긴다.
- 칸 끝 단추(`cherrie-btn--icon cherrie-btn--sm`)는 손가락 화면에서 누름 범위가 44px 로 넓어진다. 보이는 크기와 칸의 오른쪽 여백은 그대로다.
- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.
