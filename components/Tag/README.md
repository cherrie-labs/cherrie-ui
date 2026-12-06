상태가 아닌 분류를 보이는 태그와, 목록을 거르는 필터 칩이다.

## 언제 쓰나

- 항목의 분류·종류·출처를 붙일 때 쓴다: 디자인, 개발팀, 문서.
- 사용자가 직접 붙이거나 뗄 수 있는 라벨에는 지울 수 있는 태그를 쓴다.
- 목록을 거르는 선택지에는 `ui-tag--filter`를 쓴다.
- 상태(완료·실패)는 `Badge`다. Tag는 상태 색을 쓰지 않고 중립 회색 바탕만 쓴다.

## 마크업

```html
<span class="ui-tag">디자인</span>

<span class="ui-tag">고객 지원
  <button type="button" class="ui-tag__remove" aria-label="고객 지원 태그 지우기"><svg …/></button>
</span>

<div class="ui-tag-group" role="group" aria-labelledby="filter-label">
  <button type="button" class="ui-tag ui-tag--filter" aria-pressed="true">전체</button>
  <button type="button" class="ui-tag ui-tag--filter" aria-pressed="false">완료</button>
</div>
```

- `ui-tag-group`은 여러 태그를 `space-8` 간격으로 감싼다.
- 태그는 **읽기만 하는 표식**이다: 높이 22px, 모서리 `radius-xs`(4), 테두리 없이 `surface-sunken` 바탕. 배지와 같은 표식 모양이고, 상태 점이 없는 것이 배지와의 차이다.
- 필터 칩은 **누르는 조작 요소**다: 단추·검색 칸과 같은 모서리 `radius-md`(8)와 높이 `control-sm`(32px), `border-strong` 테두리. 도구 막대에서 검색 칸·정렬과 한 줄로 맞는다. 선택되면 `accent-soft` 바탕에 `accent` 테두리다.
- 칩 안의 건수는 `<span class="ui-tag__n">`(모노)다. 화면 코드가 데이터에서 센 값이다.

## 소비자가 주는 것

- 분류 이름. 짧은 명사로 쓴다.
- 필터 칩의 선택 상태는 `aria-pressed="true|false"`로 건다. 클래스로 걸지 않는다.
- 지우기 단추의 `aria-label`에 어떤 태그를 지우는지 적는다. 지운 뒤 포커스는 이웃 태그나 묶음으로 옮긴다.
- 필터 묶음에는 이름을 가리키는 `aria-labelledby`를 단다.

## 해야 할 것

- 같은 묶음 안에서는 같은 종류의 태그만 둔다.
- 필터 칩이 뜻하는 범위(하나만 고르는지 여럿 고르는지)를 주변 글로 알린다.

## 하지 말 것

- 태그에 상태 색을 입히지 않는다.
- 일반 태그를 눌러 동작하게 만들지 않는다. 누르는 것은 필터 칩이나 `Button`이다.
- 긴 문장을 태그에 넣지 않는다.
