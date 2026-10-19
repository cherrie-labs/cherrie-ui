목록·표 위의 도구 한 줄이다. 찾기·거르기·정렬과 동작을 성격별로 묶고, 묶음 사이를 간격으로 갈라 「무엇을 보고 있나」와 「무엇을 할 수 있나」가 섞이지 않게 한다.

## 언제 쓰나

- 표·목록·카드 묶음 위에서 검색, 필터 칩, 정렬, 내보내기 같은 동작을 한 줄에 둘 때.
- 글 서식처럼 아이콘 단추가 이어지는 편집 도구는 `Toolbar`다.

## 마크업

```html
<div class="ui-section__header">
  <h3 class="ui-section__title">열린 할 일 <span class="ui-section__count">83</span></h3>
</div>
<div class="ui-filter-bar" role="group" aria-label="할 일 도구">
  <div class="ui-input-wrap ui-filter-bar__search"><i class="ui-icon" data-icon="magnifying-glass"></i><input class="ui-input ui-input--sm" type="search" aria-label="할 일 찾기"></div>
  <div class="ui-tag-group ui-filter-bar__group" role="group" aria-label="상태로 거르기">
    <button type="button" class="ui-tag ui-tag--filter" aria-pressed="true">전체 <span class="ui-tag__n">83</span></button>
    <button type="button" class="ui-tag ui-tag--filter" aria-pressed="false">막힘 <span class="ui-tag__n">29</span></button>
  </div>
  <div class="ui-filter-bar__actions">
    <button type="button" class="ui-btn ui-btn--secondary ui-btn--sm">내보내기</button>
  </div>
</div>
```

- 묶음은 셋이다: 찾기(`__search`), 거르기·정렬(`__group`, 칩끼리 4px), 동작(`__actions`). 묶음 사이는 16px다.
- 동작 묶음은 `margin-left: auto`로 오른쪽 끝에 붙는다. 거르기 칩과 같은 줄에 있어도 맥락이 다르다는 것을 자리로 말한다.
- 정렬처럼 이름이 필요한 묶음은 앞에 `ui-filter-bar__label`(「정렬」)을 둔다. 거르기와 정렬 사이를 더 갈라야 하면 `<hr class="ui-filter-bar__sep">`(세로 1px)을 둔다.
- 절 제목과 한 줄에 둘 때는 제목 바로 뒤에 둔다. 제목과 24px 떨어진다.
- 모든 조작 요소는 `control-sm`(32px)이다. 한 줄에 높이가 섞이지 않는다.

## 주의 띠

```html
<div class="ui-attention" role="status">
  <span class="ui-attention__count">분류 대기 <b>7</b></span>
  <p class="ui-attention__text">과제가 정해지지 않은 할 일이 있다. 영역 담당이 과제를 고른다.</p>
  <button type="button" class="ui-tag ui-tag--filter" aria-pressed="false">분류 대기만 보기</button>
</div>
```

- 목록 위, FilterBar 아래에 둔다. 위아래 선으로 목록과 가른다. 건수가 0이면 그리지 않는다.
- 칩을 누르면 그것만 보이고 글자가 「분류 대기만 보는 중」으로 바뀐다.

## 소비자가 주는 것

- 묶음 이름(`aria-label`). 칩 안의 건수는 화면 코드가 센 값이다(`ui-tag__n`).
- 동작은 많아야 둘이다. 더 많으면 `Menu`로 접는다.

## 해야 할 것

- 거르기 칩은 고르지 않은 상태가 조용하다(글자 400·`text-2`). 동작 단추(글자 500·`text`)와 나란히 있어도 선택지와 동작이 갈린다.
- 줄이 좁아지면 줄바꿈한다. 동작 묶음은 줄이 바뀌어도 오른쪽 끝에 남는다.

## 하지 말 것

- 동작 단추를 거르기 칩 바로 옆에 같은 간격으로 붙이지 않는다. 칩 하나처럼 읽힌다.
- 주 단추(검정)를 이 줄에 두지 않는다. 화면의 주 동작은 화면 머리(`ui-heading-row__actions`)에 둔다.
