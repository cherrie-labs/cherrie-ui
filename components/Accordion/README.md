머리 단추를 눌러 내용을 접고 펴는 절이다.

## 언제 쓰나

- 자주 보지 않는 보조 정보를 줄여 두고 필요한 사람만 펴게 할 때 쓴다: 자주 묻는 질문, 고급 설정.
- 같은 자리에서 내용을 바꾸는 것은 `Tabs`다.

## 마크업

```html
<div class="ui-accordion" data-ui="accordion" data-single>
  <div class="ui-accordion__item">
    <h3 class="ui-accordion__heading">
      <button class="ui-accordion__trigger" id="a1-t" aria-expanded="false" aria-controls="a1-p">
        <span class="ui-accordion__title">요금은 언제 청구되나요?</span>
        <svg class="ui-accordion__icon" …/>
      </button>
    </h3>
    <div class="ui-accordion__panel" id="a1-p" aria-labelledby="a1-t">
      <div class="ui-accordion__inner"><div class="ui-accordion__content">…</div></div>
    </div>
  </div>
</div>
```

- 갈매기 아이콘은 `ui-accordion__icon`. 펼쳐진 절은 처음부터 `aria-expanded="true"`로 둔다.
- `data-single`이 있으면 하나만 열린다. 없으면 여럿이 열린다.
- 머리 글자와 펼친 내용은 절 제목·표 같은 바깥 요소와 같은 왼쪽 선에서 시작한다. 누름 면(초점 테두리 자리)만 좌우로 4px 바깥에 나온다. hover 때 바탕을 칠하지 않는다. 구분선 사이에 둥근 면이 떠 보이기 때문이다. 대신 제목에 밑줄이 생기고 아이콘이 글자색으로 진해진다.

## 행동

- 머리 단추를 누르거나 Enter·Space를 누르면 토글된다. 상태는 `aria-expanded`에만 있고 CSS가 이를 읽는다.
- 닫힌 내용은 `visibility`로 감춰 Tab과 낭독기가 지나치지 않는다.
- 명령형: `Armatura.accordion.toggle(머리 단추, 강제값)`.

## 움직임

- 높이는 `grid-template-rows: 0fr → 1fr`로 `duration-fast`, `ease-smooth-out`. 높이를 직접 움직이지 않는다.
- 갈매기는 같은 길이로 180도 돈다. 내용은 투명도로 나타난다.

## 소비자가 주는 것

- 절 제목, 내용, 처음에 펼칠 절. `id`와 `aria-controls`가 짝이 맞아야 한다.

## 해야 할 것

- 머리 글자는 내용을 짐작할 수 있는 질문이나 이름으로 쓴다.
- 머리 단추 한 줄 전체를 눌리게 한다.

## 하지 말 것

- 기본 스타일은 내용을 접어 숨기지 않는 것이 원칙이다(README 「배치」). 아코디언은 자주 안 보는 보조 정보(FAQ·고급 설정)에만 쓴다.
- 꼭 읽어야 하는 안내나 오류를 접어 두지 않는다.
- 절 안에 아코디언을 또 넣지 않는다.
