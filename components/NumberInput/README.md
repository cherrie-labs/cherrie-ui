숫자 입력 칸과 빼기·더하기 단추. 범위·간격·단위를 갖고 천 단위 쉼표로 보인다.

## 언제 쓰나

- 수량·금액·비율처럼 정확한 숫자를 넣을 때 쓴다.

### 쓰지 않을 때

- 대략의 값을 끌어서 정하면 `Slider`다.
- 계좌·전화번호처럼 계산하지 않는 숫자열은 `TextField`다.

## 마크업

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="price">결제 금액</label>
  <div class="cherrie-number-input" data-cherrie="number-input" data-min="1000" data-max="1000000" data-step="1000" data-unit="원" data-name="price">
    <input class="cherrie-number-input__input" id="price" type="text" value="25000">
  </div>
  <div class="cherrie-field__help">1,000원 단위로 바뀝니다.</div>
</div>
```

- 빼기·더하기 단추와 단위 글자, 폼 값을 담는 숨은 `input`은 스크립트가 만든다. 보이는 칸은 쉼표가 붙어서 폼 이름은 숨은 칸이 갖는다.
- 속성: `data-min`·`data-max`·`data-step`(기본 1)·`data-page-step`(기본 step×10)·`data-unit`·`data-decimals`·`data-format="plain"`(쉼표 끔). 크기는 `cherrie-number-input--sm`·`--lg`.
- 칸은 `role="spinbutton"`, `inputmode="decimal"`이다.
- **폭은 내용 폭이다(2026-12-06).** 단추 둘 + 숫자 칸(`--_chars`, 기본 `8ch` = 「000,000」) + 단위 글자다. 넓은 칸에서도 늘지 않아 − 단추와 숫자 사이가 비지 않는다. 표 칸은 이 폭을 내용 폭으로 받아 「650,000 원」이 잘리지 않는다. 폭이 정해진 칸(격자 칸)이 이 폭보다 좁으면 숫자 칸만 줄어 상자가 칸 안에 든다(`min-width: 0`, 2026-12-07). 390px 두 열 격자(칸 약 175px)에서 + 단추가 칸 밖으로 잘리던 것을 고쳤다. 기본 크기·단위 「원」이면 약 190px, `--sm`이면 약 164px이다.
- 자릿수가 다르면 `--_chars`를 바꾼다: 수량(최대 99)은 `style="--_chars: 3ch"`, 억 단위 금액은 `--_chars: 11ch`. 스크립트가 `data-max`의 자릿수(쉼표 포함)로 `--_chars`를 정해 줄 수 있다 — `el.style.setProperty("--_chars", `${Cherrie.format.number(max).length}ch`)`. 지금 `number-input.js`는 이 계산을 하지 않으므로 필요하면 제품 스크립트에서 넣는다.
- 놓인 칸을 다 채워야 하면 `cherrie-number-input--block`을 단다. 이때만 가운데 숫자 칸이 늘어난다.
- 입력 칸 `cherrie-input--lg`(48px, `control-lg`)도 있어 `cherrie-btn--lg`와 높이가 맞는다.

## 행동

- ↑·↓는 한 간격, Shift+↑·↓는 열 간격, PageUp·PageDown은 `data-page-step`, Home·End는 최소·최대다. 단추는 누르고 있으면 반복한다.
- 입력 중에는 원값(`25000`), 칸을 떠나면 쉼표(`25,000`)로 보인다. 숫자와 소수점·빼기만 받는다(다른 글자는 바로 지워지고, 한글 조합 중에는 조합이 끝난 뒤 지운다).
- React·Vue 제어 값 `value`: 치는 동안의 값은 초안이라 요청하지 않고, 확정(Enter·칸 떠남)과 단추·키에서 `onValueChange`를 부른다. 부모가 받아들이지 않으면 칸 글자도 승인된 값으로 돌아온다.
- 오류 문장은 필드 묶음 `cherrie-field`의 맨 끝(도움말 아래)에 붙는다. 범위 밖 값에는 칸의 `setCustomValidity`도 걸려, `data-cherrie="field-validate"` 폼이 제출을 막는다.
- 단추와 키는 범위 안으로 맞춘다. 직접 친 범위 밖 값은 남겨 두고 오류를 보인다(「1,000원 이상 1,000,000원 이하로 입력해 주세요」, 문구는 `data-range-error`).
- 칸이 비어 있을 때 처음 누르면 범위에 든 0이 들어간다.
- `cherrie-number-input:change`(`detail.value·valid`). 명령형: `Cherrie.get(뿌리).getValue()`(숫자, 비었으면 `null`), `Cherrie.get(뿌리).setValue(값)`. 뿌리는 `data-cherrie="number-input"` 요소다.

## 움직임

단추 바탕은 `duration-quick`으로 바뀐다. 따로 움직이는 것은 없다.

## 소비자가 주는 것

- 이름표와 `id`, 범위·간격·단위, 폼 이름.
- 꺼짐·읽기 전용은 칸의 `disabled`·`readonly`(바꾼 뒤에는 `refresh`). 서버 검증 오류는 `aria-invalid`와 오류 문장으로 건다.

## 해야 할 것

- 단위는 `data-unit`으로 붙이고 라벨에 반복하지 않는다.
- 범위는 도움말에도 적는다.

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="dd-ni-a">결제 금액</label>
  <div class="cherrie-number-input" data-cherrie="number-input" data-min="1000" data-max="1000000" data-step="1000" data-unit="원">
    <input class="cherrie-number-input__input" id="dd-ni-a" type="text" value="25000">
  </div>
</div>
```

## 하지 말 것

- 단위를 입력 글자 안에 섞어 쓰지 않는다. 값은 숫자뿐이다.
- 자릿수가 긴 식별 번호에 쓰지 않는다.
- `type="number"`로 바꾸지 않는다. 쉼표 표시와 한글 입력기 처리가 깨진다.

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="dd-ni-b">결제 금액(원)</label>
  <input class="cherrie-input" id="dd-ni-b" type="text" value="25,000원">
</div>
```

## 좁은 폭·손가락 화면

- 손가락 화면(`pointer: coarse`)과 640px 미만 폭에서 기본 칸과 `--sm` 칸이 모두 44px 이다(2026-12-07, 작은 단추가 44px 로 커지는 규칙과 같다). 입력 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css). 빼기·더하기 단추 폭은 칸 높이를 따라 손가락 화면에서 42px 이 된다.
- 테두리는 `control-border`다. 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(`docs/foundations/color.md` 「색 — 두 층」). 마우스를 올렸을 때 진해지는 테두리(`border-hover`)는 마우스가 있는 화면에만 생긴다.
- 빼기·더하기 단추의 hover 바탕은 마우스가 있는 화면에만 생긴다.
- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.
