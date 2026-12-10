상태가 아닌 분류를 보이는 태그와, 목록을 거르는 필터 칩이다.

## 언제 쓰나

- 항목의 분류·종류·출처를 붙일 때 쓴다: 디자인, 개발팀, 문서.
- 사용자가 직접 붙이거나 뗄 수 있는 라벨에는 지울 수 있는 태그를 쓴다.
- 목록을 거르는 선택지에는 `cherrie-tag--filter`를 쓴다.

### 쓰지 않을 때

- 상태(완료·실패)는 `Badge`다. Tag는 상태 색을 쓰지 않고 중립 회색 바탕만 쓴다.

## 마크업

```html
<span class="cherrie-tag">디자인</span>

<span class="cherrie-tag">고객 지원
  <button type="button" class="cherrie-tag__remove" aria-label="고객 지원 태그 지우기"><svg …/></button>
</span>

<div class="cherrie-tag-group" role="group" aria-labelledby="filter-label">
  <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="true">전체</button>
  <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">완료</button>
</div>
```

- `cherrie-tag-group`은 여러 태그를 `space-8` 간격으로 감싼다.
- 태그는 **읽기만 하는 표식**이다: 높이 22px, 모서리 `radius-xs`(4), 테두리 없이 `surface-sunken` 바탕. 배지와 같은 표식 모양이고, 상태 점이 없는 것이 배지와의 차이다.
- 필터 칩은 **누르는 조작 요소**다: 단추·검색 칸과 같은 모서리 `radius-md`(8)와 높이 `control-sm`(32px), `control-border` 테두리(입력 칸·보조 단추와 같은 선). 도구 막대에서 검색 칸·정렬과 한 줄로 맞는다. 선택되면 `accent-soft` 바탕에 `accent` 테두리다.
- 칩 안의 건수는 `<span class="cherrie-tag__n">`(모노)다. 화면 코드가 데이터에서 센 값이다.

## 소비자가 주는 것

- 분류 이름. 짧은 명사로 쓴다.
- 필터 칩의 선택 상태는 `aria-pressed="true|false"`로 건다. 클래스로 걸지 않는다.
- 지우기 단추의 `aria-label`에 어떤 태그를 지우는지 적는다. 지운 뒤 포커스는 이웃 태그나 묶음으로 옮긴다.
- 지우기 단추는 보이는 크기 16px이다. 손가락 화면과 640px 미만에서는 누를 영역만 칩 안에서 가로 22 × 세로 20px로 넓힌다(`::after`). 칩 상자 밖으로는 넓히지 않는다 — 칩 글자·이웃 칩·옆 입력 칸을 누를 때 칩이 지워지면 안 된다. 더 큰 누를 영역이 필요하면 칩 자체를 키운다.
- 필터 묶음에는 이름을 가리키는 `aria-labelledby`를 단다.

## 해야 할 것

- 같은 묶음 안에서는 같은 종류의 태그만 둔다.
- 필터 칩이 뜻하는 범위(하나만 고르는지 여럿 고르는지)를 주변 글로 알린다.

```html
<div class="cherrie-cluster cherrie-cluster--8">
  <span class="cherrie-tag">디자인</span>
  <span class="cherrie-tag">개발</span>
  <span class="cherrie-tag">기획</span>
</div>
```

## 하지 말 것

- 태그에 상태 색을 입히지 않는다.
- 일반 태그를 눌러 동작하게 만들지 않는다. 누르는 것은 필터 칩이나 `Button`이다.
- 긴 문장을 태그에 넣지 않는다.

```html
<div class="cherrie-cluster cherrie-cluster--8">
  <span class="cherrie-tag" style="background: var(--cherrie-success-soft); color: var(--cherrie-success-text)">디자인</span>
  <span class="cherrie-tag" style="background: var(--cherrie-danger-soft); color: var(--cherrie-danger-text)">개발</span>
</div>
```

## 좁은 폭·손가락 화면

- 필터 칩(`cherrie-tag--filter`)은 `control-sm` 높이라 손가락 화면(`pointer: coarse`)에서 36px 이다. 거르기 줄(`FilterBar`) 안과, 좁은 폭에서 칩을 옮겨 담는 「필터」 시트 안에서는 손가락 화면과 640px 미만 화면에서 44px다. 줄 끝 +N 단추(`OverflowList`)는 칩 줄에서 칩과 같은 높이·모서리·글자다. 누르는 동안 97%(`scale-medium`)로 줄어들고, 움직임 줄이기 설정에서는 줄지 않는다.
- hover 바탕은 마우스가 있는 화면에만 생긴다. 고른 칩(`aria-pressed="true"`)은 고대비 모드에서 `SelectedItem` 윤곽으로 보인다.
- 칩 안 개수(`cherrie-tag__n`)는 본문 글꼴에 고정 폭 숫자(`tabular-nums`)다.
- 지우기 단추(`cherrie-tag__remove`)는 16px 이라 손가락으로 누르기 어렵다. 손가락 화면에서 지우는 일이 잦으면 태그를 누르면 지우기 확인이 뜨게 한다.
