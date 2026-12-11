머리 단추를 눌러 내용을 접고 펴는 절이다.

## 언제 쓰나

- 자주 보지 않는 보조 정보를 줄여 두고 필요한 사람만 펴게 할 때 쓴다: 자주 묻는 질문, 고급 설정.

### 쓰지 않을 때

- 같은 자리에서 내용을 바꾸는 것은 `Tabs`다.

## 마크업

```html
<div class="cherrie-accordion" data-cherrie="accordion">
  <details class="cherrie-accordion__item" name="faq" open>
    <summary class="cherrie-accordion__trigger">
      <span class="cherrie-accordion__title">요금은 언제 청구되나요?</span>
      <svg class="cherrie-accordion__icon" …/>
    </summary>
    <div class="cherrie-accordion__inner"><div class="cherrie-accordion__content">…</div></div>
  </details>
</div>
```

- 절 하나가 `<details>`, 머리가 `<summary>`다. 갈매기 아이콘은 `cherrie-accordion__icon`. 펼쳐 둘 절에는 `open`을 단다.
- 하나만 열리게 하려면 같은 묶음의 `<details>`에 같은 `name`을 준다. `name`이 없으면 여럿이 열린다.
- `<summary>`는 단추 역할이라 안의 제목 태그가 낭독기에서 제목으로 읽히지 않을 수 있다. 머리는 `__title` 글자로 쓴다.
- 머리 글자와 펼친 내용은 절 제목·표 같은 바깥 요소와 같은 왼쪽 선에서 시작한다. 누름 면(초점 테두리 자리)만 좌우로 4px 바깥에 나온다. hover 때 바탕을 칠하지 않는다. 구분선 사이에 둥근 면이 떠 보이기 때문이다. 대신 제목에 밑줄이 생기고 아이콘이 글자색으로 진해진다.
- 이 밑줄·아이콘 색은 `(hover: hover)` 기기에서만 hover로 켜진다. 손가락 화면에서는 누르는 동안(`:active`)만 같은 밑줄·아이콘 색이 보이고, 손을 떼면 사라진다.

## 행동

- 열고 닫는 데 스크립트가 필요 없다. 누르기·Enter·Space로 열고 닫기, 같은 `name` 끼리 하나만 열기는 브라우저가 한다.
- 명령형: `Cherrie.get(뿌리).toggle(순번, 강제값)`. 순번은 0부터이고, 뿌리 안의 `<details>`를 문서 순서로 센다. 안쪽에 붙은 다른 접이 묶음(`data-cherrie="accordion"`)의 절은 세지 않는다. 범위 밖 순번은 아무 일도 하지 않는다. 강제값(참·거짓)을 주지 않으면 지금 상태를 뒤집는다. 뿌리에 `data-cherrie="accordion"`이 없으면 붙지 않아 `Cherrie.get(뿌리)`가 `null`이다. `details.open = true`로 직접 바꿔도 된다.
- 닫힌 내용은 브라우저가 감춰 Tab과 낭독기가 지나치지 않는다. 페이지 찾기(⌘F)로 닫힌 절의 글자를 찾으면 그 절이 열린다.
- 상태는 `open` 속성이고 CSS가 `[open]`을 읽는다. 바뀔 때 `<details>`에서 `toggle` 이벤트가 난다.

## 움직임

- 높이는 내용 칸(`::details-content`)의 `grid-template-rows: 0fr → 1fr`로 `duration-fast`, `ease-smooth-out`. 높이를 직접 움직이지 않는다.
- 갈매기는 같은 길이로 180도 돈다. 내용은 투명도로 나타난다.

## 소비자가 주는 것

- 절 제목, 내용, 처음에 펼칠 절(`open`), 하나만 열 묶음의 `name`.

## 해야 할 것

- 머리 글자는 내용을 짐작할 수 있는 질문이나 이름으로 쓴다.
- 머리 단추 한 줄 전체를 눌리게 한다.

```html
<div class="cherrie-accordion" data-cherrie="accordion">
  <details class="cherrie-accordion__item">
    <summary class="cherrie-accordion__trigger"><span class="cherrie-accordion__title">요금은 언제 청구되나요?</span><i class="cherrie-icon cherrie-accordion__icon" data-icon="caret-down"></i></summary>
    <div class="cherrie-accordion__inner"><div class="cherrie-accordion__content">매월 가입한 날짜에 청구됩니다.</div></div>
  </details>
  <details class="cherrie-accordion__item">
    <summary class="cherrie-accordion__trigger"><span class="cherrie-accordion__title">해지하면 남은 기간은 어떻게 되나요?</span><i class="cherrie-icon cherrie-accordion__icon" data-icon="caret-down"></i></summary>
    <div class="cherrie-accordion__inner"><div class="cherrie-accordion__content">남은 기간이 끝날 때까지 쓸 수 있습니다.</div></div>
  </details>
</div>
```

## 하지 말 것

- 꼭 읽어야 하는 안내나 오류를 접어 두지 않는다.
- 기본 스타일은 내용을 접어 숨기지 않는 것이 원칙이다(`docs/foundations/layout.md` 「배치」). 아코디언은 자주 안 보는 보조 정보(FAQ·고급 설정)에만 쓴다.
- 절 안에 아코디언을 또 넣지 않는다.

```html
<div class="cherrie-accordion" data-cherrie="accordion">
  <details class="cherrie-accordion__item">
    <summary class="cherrie-accordion__trigger"><span class="cherrie-accordion__title">결제 안내</span><i class="cherrie-icon cherrie-accordion__icon" data-icon="caret-down"></i></summary>
    <div class="cherrie-accordion__inner"><div class="cherrie-accordion__content">카드가 만료되어 다음 결제가 실패합니다. 카드를 바꿔 주세요.</div></div>
  </details>
</div>
```

