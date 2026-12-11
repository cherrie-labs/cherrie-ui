인증번호 칸. 4·6자리를 한 칸씩 받고, 다 채우면 알린다.

## 언제 쓰나

- 문자·이메일로 받은 일회용 번호를 받을 때 쓴다.

### 쓰지 않을 때

- 길이가 정해지지 않은 코드나 영문이 섞인 코드는 `TextField`다.

## 마크업

```html
<div class="cherrie-field">
  <span class="cherrie-field__label" id="code-l">인증번호 6자리</span>
  <div class="cherrie-otp-input" data-cherrie="otp-input" data-length="6" data-name="code" data-timer="180" role="group" aria-labelledby="code-l">
    <div class="cherrie-otp-input__resend">
      <span>남은 시간 <span class="cherrie-type-numeric" data-otp-timer>03:00</span></span>
      <button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--sm" data-otp-resend disabled>다시 보내기</button>
    </div>
  </div>
</div>
```

- 칸은 스크립트가 만든다. 첫 칸이 `autocomplete="one-time-code"`라 문자 자동 채움을 받는다. 칸 이름은 「인증번호 6자리 중 3번째」로 붙는다.
- 다시 보내기 줄은 없어도 된다. `data-timer`(초)가 있으면 시작하고, 0이 되면 단추가 켜진다.
- 속성: `data-length`(4·6)·`data-name`(폼 값)·`data-value`(처음 값)·`data-invalid="문장"`(처음부터 오류)·`data-disabled`·`data-readonly`.

## 행동

- 숫자만 받는다. 한 자리를 치면 다음 칸으로 옮긴다. 붙여넣거나 자동 채움이 한꺼번에 들어오면 칸마다 나눠 담는다.
- Backspace는 값이 있는 칸을 비우고, 빈 칸이면 앞 칸으로 가서 지운다. ←·→·Home·End로 옮긴다.
- 다 채우면 `cherrie-otp-input:complete`(`detail.value`)가 나간다. 바뀔 때마다 `cherrie-otp-input:change`.
- 틀리면 `Cherrie.get(뿌리).setError(문장)`: 칸이 `danger` 테두리가 되고 좌우로 흔들리며(`cherrie-shake`) 오류 문장이 뜬다. 다시 치면 오류가 걷힌다.
- 다시 보내기: `cherrie-otp-input:resend`를 받아 소비자가 발송하고 `Cherrie.get(뿌리).startTimer(초)`를 부른다. 만료 때 `cherrie-otp-input:expire`.
- 명령형: `Cherrie.get(뿌리)`의 `getValue()`·`setValue(값)`·`setError(문장)`·`clearError()`·`reset()`·`focus()`·`startTimer(초)`. 뿌리는 `data-cherrie="otp-input"` 요소다.
- 칸에 포커스가 오면 값을 고르지만 선택 강조는 그리지 않는다(`::selection` 투명). 오류 칸의 포커스 링은 `focus-ring-danger`라 오류 테두리와 같은 색이고, 테두리 위에 겹쳐 그려 칸이 두 겹 선으로 보이지 않는다(2026-12-06).

## 움직임

오류 흔들림은 `distance-base`·`distance-small`, `duration-micro` 토막으로 `cherrie-shake`를 다시 쓴다. 그 밖의 움직임은 없다.

## 소비자가 주는 것

- 라벨 글자와 `aria-labelledby`, 자릿수, 폼 이름.
- 번호 확인과 발송, 오류 문장(남은 시도 횟수 같은 것), 타이머 시간.

## 해야 할 것

- 오류 문장은 무엇이 틀렸고 어떻게 하면 되는지 쓴다.
- 만료 뒤에는 다시 보내기만 켜 둔다.

```html
<div class="cherrie-field">
  <span class="cherrie-field__label">인증번호 6자리</span>
  <div class="cherrie-field__error"><i class="cherrie-icon" data-icon="warning-circle"></i><span>인증번호가 맞지 않습니다. 문자로 받은 6자리를 다시 입력해 주세요.</span></div>
</div>
```

## 하지 말 것

- 틀렸을 때 말없이 칸만 비우지 않는다. 이유를 문장으로 쓴다.
- 칸을 영문·기호 입력에 쓰지 않는다.
- 붙여넣기를 막지 않는다. 비밀번호 관리자와 문자 자동 채움이 쓴다.

```html
<div class="cherrie-field">
  <span class="cherrie-field__label">인증번호 6자리</span>
  <div class="cherrie-field__error"><i class="cherrie-icon" data-icon="warning-circle"></i><span>오류</span></div>
</div>
```

## 좁은 폭·손가락 화면

- 480px 미만(390px 포함)에서 칸 폭은 `control-md`, 높이는 `control-lg`, 칸 사이는 `space-4`로 줄어든다. 여섯 칸이 손가락 화면(44px)에서도 288px 안에 들어간다.
- 칸 테두리는 입력 칸과 같은 옅은 `control-border`다. hover 때 진해지는 테두리는 마우스가 있는 화면에만 생긴다.
- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.
