자유 입력 태그(Tokenizer). Enter·쉼표로 태그를 만들고, 형식이 틀린 태그는 붉게 표시한다.

## 언제 쓰나

- 초대할 이메일, 키워드처럼 후보 밖의 말을 여러 개 받을 때 쓴다.
- 제안 목록을 붙일 수 있다. 제안은 참고일 뿐이고 직접 친 말도 태그가 된다.

### 쓰지 않을 때

- 정해진 후보에서만 고르면 `MultiSelect`다.

## 마크업

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="invitees">초대할 사람</label>
  <div class="cherrie-tag-input" data-cherrie="tag-input" data-name="invitees" data-max="5" data-validate="email">
    <div class="cherrie-tag-input__control" data-cherrie-part="control">
      <input class="cherrie-tag-input__input" id="invitees" type="text" placeholder="이메일을 입력하고 Enter">
    </div>
    <select class="cherrie-tag-input__source" hidden><option>제안 하나</option></select>
  </div>
</div>
```

- 제안 목록(`cherrie-tag-input__source`)은 없어도 된다. 있으면 `Combobox`와 같은 목록 상자가 뜬다.
- 시작 태그는 `data-initial="a,b"`. 유효한 태그마다 `data-name`의 숨은 `input`이 생기고, 틀린 태그는 폼에 담기지 않는다.
- React·Vue 제어 값 `value`는 칸에 보이는 모든 태그의 글자 배열이다(보이는 차례, 틀린 태그 포함). 틀린 태그는 칸에서 틀림으로 보이고, 폼 값과 `change`의 `values`에는 들지 않는다. 같은 태그를 다른 차례로 주면 그 차례로 선다.

## 행동

- Enter·쉼표로 만든다. 한글 조합 중에는 만들지 않는다. 칸을 떠날 때 남은 글자도 태그가 된다.
- 쉼표·줄바꿈·세미콜론이 든 글을 붙이면 나뉘어 한꺼번에 태그가 된다.
- 중복과 `data-max` 초과는 막고 칸을 흔든다. 이유는 오류 줄에 쓰고, 다음 입력에서 사라진다.
- 검증: `data-validate="email"` 또는 `data-pattern="정규식"`, 문구는 `data-invalid-text`. 코드에서는 `Cherrie.get(뿌리).setValidator(text => 오류문장 또는 "")`. 실패한 태그는 `danger` 테두리로 남고 오류 줄에 이유가 나온다.
- `cherrie-tag-input:change`(`detail.values`·`invalid`). 명령형: `Cherrie.get(뿌리)`의 `getValue()`·`setValue(목록)`·`add(목록)`·`clear()`·`setValidator(함수)`·`setSuggestions(목록)`. 뿌리는 `data-cherrie="tag-input"` 요소다.
- 꺼짐(`disabled`)과 읽기 전용(`readonly`)에서 칸은 `control-disabled` 바탕이고, 칸 안 태그는 바탕을 지우지 않고 흰 면(`surface`)으로 띄운다. 칸과 태그가 같은 회색이면 태그 모양이 사라진다. 지우기(×) 단추는 숨는다.
- Backspace는 입력 칸이 비었을 때 마지막 태그를 지운다. 제안 목록의 키보드는 `Combobox`와 같다.

## 움직임

흔들림은 `cherrie-shake`(`distance-base`→`distance-small`, `duration-micro` 토막)다. 제안 목록은 `Menu`와 같다.

## 소비자가 주는 것

- 이름표와 `id`, 폼 이름, 상한, 검증 규칙과 오류 문장.
- 형식이 틀린 태그가 있을 때 저장을 막을지는 소비자가 정한다(`detail.invalid`).

## 해야 할 것

- 오류 문장에 무엇이 틀렸고 어떻게 고치는지 쓴다(「name@example.com 처럼 입력해 주세요」).
- 상한이 있으면 도움말에 적는다.

```html
<div class="cherrie-field" style="inline-size: min(100%, 280px)">
  <label class="cherrie-field__label" for="dd-ti-a">초대할 사람</label>
  <input class="cherrie-input" id="dd-ti-a" type="text" value="kim@" aria-invalid="true">
  <div class="cherrie-field__error"><i class="cherrie-icon" data-icon="warning-circle"></i><span>name@example.com 처럼 입력해 주세요.</span></div>
</div>
```

## 하지 말 것

- 쉼표가 들어가는 값(주소 등)을 받는 칸에 쓰지 않는다.
- 틀린 태그를 말없이 지우지 않는다. 사람이 보고 고치게 남긴다.
- 정해진 후보만 받는 곳에 쓰지 않는다. `MultiSelect`를 쓴다.

```html
<div class="cherrie-cluster cherrie-cluster--8" style="inline-size: min(100%, 280px)">
  <span class="cherrie-tag">서울시 강남구</span>
  <span class="cherrie-tag">테헤란로 1</span>
  <span class="cherrie-text cherrie-text--sm cherrie-text--muted">「서울시 강남구, 테헤란로 1」이 둘로 나뉨</span>
</div>
```

## 좁은 폭·손가락 화면

- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(밀도 역할 `control-h`), `--sm` 칸은 36px(`control-sm`)이다. 입력 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css).
- 테두리는 `control-border`다. 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(`docs/foundations/color.md` 「색 — 두 층」). 마우스를 올렸을 때 진해지는 테두리(`border-hover`)는 마우스가 있는 화면에만 생긴다.
- 태그가 많으면 칸이 여러 줄로 늘어난다. 390px 화면에서도 입력 자리는 96px 이상 남는다.
- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.
