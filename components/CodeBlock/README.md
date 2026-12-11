머리줄(파일 이름·언어·복사)이 달린 코드 상자와, 글 속에 끼우는 인라인 코드다. 줄 번호·줄 강조·diff·긴 줄 처리·펼치기를 갖춘다.

## 언제 쓰나

- 설정·명령·응답 예시처럼 여러 줄 코드를 보여 줄 때 쓴다.

### 쓰지 않을 때

- 글 속 낱말 하나(`order_id`, `retry()`)는 인라인 `cherrie-code`다.
- 코드를 고치게 하려면 코드 상자가 아니라 입력 칸(TextField)을 쓴다. 이 상자는 읽기 전용이다.

## 마크업

```html
<figure class="cherrie-code-block cherrie-code-block--numbered" data-cherrie="code-block"
        data-file="cart.js" data-lang="javascript" data-highlight="3,5-7">
  <pre><code>function total(items) { … }</code></pre>
</figure>

<p>주문 번호는 <code class="cherrie-code">order_id</code> 로 넘긴다.</p>
```

- 코드 속 `<`·`&` 는 `&lt;`·`&amp;` 로 적는다.
- 변형: `--numbered`(줄 번호, 선택되지 않음) · `--wrap`(긴 줄 줄바꿈, 기본은 가로 스크롤).
- 머리줄은 스크립트가 `data-file`·`data-lang` 으로 만든다. 언어는 `<code class="language-js">` 에서도 읽는다. 언어 이름은 아는 값이면 사람이 읽는 이름(`js` → JavaScript)이고, `text`·`plaintext`·`nohighlight`는 「텍스트」, 목록에 없는 값은 첫 글자만 대문자(`rust` → Rust)다. 다른 이름을 보이려면 `data-lang-label`을 준다.
- 인라인 코드(`cherrie-code`)는 한 덩어리다. 줄 안 상자(`inline-block`, `max-width: 100%`)라 붙임표에서 꺾이지 않고(「radius- / md」가 생기지 않는다) 줄에 남은 폭이 모자라면 통째로 다음 줄로 넘어간다. 줄 폭보다 긴 코드만 상자 안에서 꺾인다. 줄 안 상자 앞뒤는 브라우저가 줄바꿈 자리로 보므로, 칩 바로 뒤에 붙은 쉼표·조사(「`surface`,」, 「`TopNav`의」)가 「surface / ,」처럼 다음 줄 첫머리로 떨어질 수 있다. `bundle.js`가 칩(칩 하나만 담은 링크면 그 링크)과 바로 뒤 글자 조각을 `<span class="cherrie-code-glue">`로 감싸 한 덩어리로 둔다. 스크립트 없이 쓰는 쪽은 같은 span 을 손으로 단다. 링크 안 코드는 링크 밑줄을 그대로 받는다. 표 칸 안에서는 아예 꺾지 않고, 열이 모자라면 표가 가로로 스크롤된다. 고정폭 글꼴 스택에는 한글 대체 글꼴이 뒤따라 코드 속 한글 주석이 다른 글꼴로 비지 않는다. 다만 빈칸은 고정폭이라 한글 문장 줄(결과·안내)은 코드 글꼴로 쓰지 않는다.
- `--wrap`에서 칠한 낱조각(문자열·속성 이름처럼 안에 다른 조각이 없는 것)은 한 덩어리로 다음 줄로 넘어간다. `class="cherrie-field__label"`이 「cherrie-」 / 「field__label」로 갈리지 않는다. 태그 전체처럼 다른 조각을 담은 묶음, 주석, 줄의 첫 조각은 덩어리로 만들지 않는다. 그래야 감긴 줄이 들여쓰기를 지키고, 들여쓰기 빈칸만 든 줄이 생기지 않는다. 칠하지 않은 코드(highlight.js 없음)는 브라우저 기본 줄바꿈이다. 빈칸 없는 낱말 하나가 줄 폭보다 길면(긴 주소) 들여쓰기 뒤에 둘 수 없어 다음 줄 0열에서 시작한다.

## 행동

- `data-highlight="3,5-7"` 줄 강조. `data-diff` 는 줄 앞 `+`·`-` 로 바탕을 칠하고(`data-lang="diff"` 도 같다), 칠할 언어는 `data-lang` 이 정한다.
- `data-max-height="240"` 을 넘으면 「펼치기」 단추가 생긴다(`aria-expanded`).
- 복사 단추는 `clipboard` 로 원문을 복사하고 1.5초 동안 체크 아이콘과 「복사했습니다」를 보인다. 막히거나 1초 안에 답이 없으면 글자를 선택해 두고 직접 복사하라고 알린다. `data-copy="false"` 로 끈다.
- `window.hljs`(highlight.js)가 있으면 칠하고, 없거나 모르는 언어면 칠하지 않은 채로 둔다. 상자 자체는 라이브러리에 기대지 않는다.
- 코드 영역은 `tabindex="0"` 이라 키보드로 가로 스크롤한다.

## 움직임

- 복사 아이콘 교체: `duration-quick`, `scale-large`→1, 투명도, `ease-smooth-out`.
- 펼치기 화살표 회전: `duration-quick`. 높이는 움직이지 않는다.

## 소비자가 주는 것

- 코드 원문, 언어(`data-lang`), 파일 이름(있으면).
- highlight.js 와 필요한 언어. 라이브러리의 기본 테마 CSS 는 불러오지 않는다. `.hljs-*` 클래스를 `code-*` 토큰에 잇는 규칙이 `code-block.css` 에 있다.

## 해야 할 것

- 파일 이름이 있으면 머리줄에 적어 어디에 넣을 코드인지 알린다.
- diff 의 기호 색은 `success-text`·`danger-text` 다. 색만으로 말하지 않게 `+`·`-` 글자를 그대로 둔다.

```html
<figure class="cherrie-code-block" data-file="cart.js">
  <pre><code>function total(items) {
  return items.reduce((s, i) => s + i.price, 0);
}</code></pre>
</figure>
```

## 하지 말 것

- 코드에 리터럴 색을 직접 입히지 않는다. 문법 색은 `code-*` 토큰만 쓴다.
- highlight.js 기본 테마 CSS 를 함께 불러오지 않는다. 두 테마와 토큰이 어긋난다.
- 사용자 입력을 이스케이프 없이 `pre > code` 안에 넣지 않는다.

```html
<figure class="cherrie-code-block">
  <pre><code><span style="color: #c678dd">function</span> total(items) { … }</code></pre>
</figure>
```

## 좁은 폭과 넘침

- 긴 줄이 넘치면 더 있는 쪽 끝이 24px 흐려진다(`pre`에 `data-overflow-start`·`data-overflow-end`, 코어 스크립트가 잰다). 줄 끝 여백은 줄(`__line`)의 오른쪽 안쪽 여백 16px이 맡는다.
