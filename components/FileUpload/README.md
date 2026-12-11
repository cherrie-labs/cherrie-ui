파일 올리기 칸. 끌어다 놓거나 골라 올릴 파일을 받고, 올린 파일의 목록·진행·오류를 행으로 보인다.

## 언제 쓰나

- 첨부·가져오기처럼 사용자가 컴퓨터의 파일을 넘길 때 쓴다.

### 쓰지 않을 때

- 파일 하나를 단추로만 받을 때는 `Button`과 숨긴 `input type="file"`로 충분하다.

## 마크업

```html
<div class="cherrie-upload" data-cherrie="upload" data-max-size="10485760">
  <label class="cherrie-upload__drop">
    <input class="cherrie-upload__input" type="file" multiple>
    <i class="cherrie-icon cherrie-upload__icon" data-icon="upload-simple"></i>
    <span class="cherrie-upload__title">파일을 끌어다 놓거나 고르세요</span>
    <span class="cherrie-upload__hint">PNG, JPG, PDF · 파일당 최대 10MB</span>
  </label>
  <ul class="cherrie-upload__list" aria-live="polite"></ul>
</div>
```

- 올린 행은 `cherrie-upload__item`: 이름(`__name`)·크기(`__size`)·지우기 단추·진행 막대(`cherrie-progress cherrie-progress--sm`). 이름은 자르지 않고, 긴 이름은 글자 단위로 꺾어 여러 줄로 보인다. 오류 행은 `data-status="error"`와 `cherrie-upload__error` 문장이다.
- 끌고 있는 동안 `__drop`에 `data-dragging`이 붙는다.
- 올린 파일이 없어 목록이 비어 있으면 목록 자리(간격 12px)도 없어진다.

## 행동

- `data-cherrie="upload"`와 `data-max-size`(바이트). 끌어놓기·고르기가 행을 더하고, 크기를 넘으면 오류 행이 된다.
- 실제 올리기는 소비자 몫이다. 행을 더한 뒤 `cherrie-upload:files` 이벤트로 `detail.files`(File 목록)·`rows`·`rejected`를 넘긴다. 지우면 `cherrie-upload:remove`가 간다.
- 명령형: `Cherrie.get(뿌리).progress(행, 0~1)`, `fail(행, 문장)`, `remove(행)`, `rows()`. 행은 행 요소나 그 id다.
- 키보드: 숨긴 input이 포커스를 받고 Enter·Space로 파일 창이 열린다.
- **필수와 오류(2026-12-06).** 파일 칸에 `required`를 달거나 `.cherrie-upload`에 `data-required`를 달면, 올린 파일(오류 행 제외)이 없을 때 칸에 `setCustomValidity`를 건다(문장은 `data-error-missing`, 기본 「파일을 하나 이상 올려 주세요.」). 파일 칸은 고를 때마다 값을 비우므로 브라우저의 `required`는 떼고 이 검사로 바꾼다. `data-cherrie="field-validate"` 폼이 제출 때 칸에 `aria-invalid`와 `cherrie-field__error` 문장을 잇고, 파일이 들어오면 스크립트가 떼어 낸다.
- 칸에 `aria-invalid="true"`가 붙으면 점선과 아이콘이 `danger`, 포커스 링이 `focus-ring-danger`가 된다. 서버 오류도 칸에 `aria-invalid`를 달아 같은 모양을 쓴다.
- 점선 기본 색은 입력 칸과 같은 옅은 `control-border`다. 빈 목록은 감춰져 상자 아래 빈 띠가 생기지 않는다.

## 움직임

- 새 행은 `duration-fast`, `ease-smooth-out`으로 `distance-micro` 아래에서 `blur-small`과 함께 들어온다. 지울 때는 `duration-quick`으로 반대로 나간다.

## 소비자가 주는 것

- `accept`·`multiple`, 조건 글자, 최대 크기.
- `cherrie-upload:files`에서 실제 올리기와 진행률 갱신, 실패 문장.

## 해야 할 것

- 조건(형식·크기)을 칸 안에 미리 적는다.
- 오류는 무엇이 잘못됐고 어떻게 고치는지 쓴다.

```html
<div class="cherrie-upload">
  <label class="cherrie-upload__drop">
    <input class="cherrie-upload__input" type="file" multiple>
    <i class="cherrie-icon cherrie-upload__icon" data-icon="upload-simple"></i>
    <span class="cherrie-upload__title">파일을 끌어다 놓거나 고르세요</span>
    <span class="cherrie-upload__hint">PNG, JPG, PDF · 파일당 최대 10MB</span>
  </label>
</div>
```

## 하지 말 것

- 진행률을 모르는데 막대를 지어내지 않는다.
- input을 `display: none`으로 숨기지 않는다. 키보드 포커스가 사라진다.

```html
<div class="cherrie-stack cherrie-stack--4" style="inline-size: min(100%, 240px)">
  <span>보고서.pdf</span>
  <div class="cherrie-progress" role="progressbar" aria-label="보고서.pdf 올리는 중" aria-valuenow="73"><div class="cherrie-progress__bar" style="--_v: 73%"></div></div>
  <span class="cherrie-text cherrie-text--sm cherrie-text--muted">73% (추정)</span>
</div>
```

