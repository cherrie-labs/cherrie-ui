같은 자리의 내용을 바꾸는 탭. 밑줄 탭과 분할 단추 두 모양이 있다.

## 언제 쓰나

- 한 화면 안에서 같은 층위의 보기 몇 개를 오갈 때 쓴다(개요·작업·멤버).
- 분할 단추(`ui-tabs--segmented`)는 짧은 글자의 선택지를 한 줄로 고를 때 쓴다(일·주·월).
- 화면 이동은 탭이 아니라 내비게이션과 링크다.
- 탭이 일곱 개를 넘으면 구조를 다시 본다.

## 마크업

```html
<div class="ui-tabs">
  <div class="ui-tabs__list" role="tablist" aria-label="프로젝트 보기">
    <button type="button" class="ui-tabs__tab" role="tab"
            id="t1" aria-selected="true" aria-controls="p1">개요</button>
    <button type="button" class="ui-tabs__tab" role="tab"
            id="t2" aria-selected="false" aria-controls="p2" tabindex="-1">
      작업 <span class="ui-badge ui-badge--count">12</span>
    </button>
  </div>
  <div class="ui-tabs__panel" role="tabpanel" id="p1" aria-labelledby="t1">…</div>
  <div class="ui-tabs__panel" role="tabpanel" id="p2" aria-labelledby="t2" hidden>…</div>
</div>
```

- 분할 단추는 바깥 요소에 `ui-tabs--segmented`를 더한다.
- 개수는 탭 안의 `ui-badge ui-badge--count`다.

## 소비자가 주는 것

- 탭 글자. 짧은 명사로 쓴다.
- `role="tablist"`에 `aria-label`, 탭마다 `role="tab"`·`id`·`aria-selected`·`aria-controls`, 패널마다 `role="tabpanel"`·`aria-labelledby`.
- 선택이 바뀔 때 `aria-selected`, `tabindex`(선택된 것만 0), 패널의 `hidden`을 갱신하는 스크립트.
- 방향키로 탭을 옮기고 Home·End로 처음·끝에 가는 처리.
- 못 쓰는 탭은 `disabled`다.

## 해야 할 것

- 선택된 탭은 글자색(`accent-text`)과 굵기와 밑줄이 함께 바뀐다. 색만으로 알리지 않는다.
- 탭이 많아 넘치면 목록이 가로로 스크롤된다. 글자를 줄이지 않는다.
- 개수 배지는 숫자만 넣는다.

## 하지 말 것

- 서로 다른 층위의 화면을 탭으로 묶지 않는다.
- 탭 안에 탭을 두지 않는다.
- 선택 표시를 클래스로 따로 만들지 않는다. `aria-selected`가 스타일을 켠다.
- 꺼진 탭을 `opacity`로 흐리지 않는다.
