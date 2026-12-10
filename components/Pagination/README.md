긴 목록을 쪽으로 나눠 넘기는 단추 묶음. 쪽 번호형과, 건수 글자와 이전·다음만 두는 작은 형이 있다.

## 언제 쓰나

- 표나 목록이 한 화면에 다 들어가지 않고, 사용자가 몇 번째 쪽인지 알아야 할 때 쓴다.
- 쪽 번호형은 데스크톱 표에, 작은 형(`cherrie-pagination--compact`)은 좁은 패널과 휴대폰에 쓴다.

### 쓰지 않을 때

- 끝없이 이어 읽는 목록에는 쓰지 않는다. 「더 보기」 단추를 쓴다.

## 마크업

```html
<nav class="cherrie-pagination" data-cherrie="pagination"
     data-total="12" data-page="5" aria-label="쪽 넘김"></nav>

<nav class="cherrie-pagination cherrie-pagination--compact" data-cherrie="pagination"
     data-count="1284" data-size="20" aria-label="쪽 넘김"></nav>
```

- `data-total`은 전체 쪽 수, `data-page`는 현재 쪽(1부터)이다. 스크립트가 안쪽 단추를 그린다.
- `data-count`(전체 건수)와 `data-size`(한 쪽 건수)를 주면 작은 형이 된다. 「1–20 / 1,284건」 글자는 스크립트가 센다.
- 이전·다음은 `cherrie-btn--secondary cherrie-btn--sm`이다. 첫 쪽의 「이전」, 끝 쪽의 「다음」은 `disabled`다.
- 현재 쪽은 `aria-current="page"`, `accent-soft` 바탕에 `accent-text` 글자다. 숫자는 `tabular-nums`다.

## 행동

- 단추를 누르면 쪽이 바뀌고 `cherrie-pagination:change` 이벤트가 오른다. `event.detail.page`에 새 쪽이 들어 있다.
- `Cherrie.pagination.set(el, page)`로 코드에서 쪽을 바꾼다(이벤트도 오른다). `get(el)`은 현재 쪽을 돌려준다.
- 거르기·검색으로 전체 쪽 수가 바뀌면 `Cherrie.pagination.set(el, { total, page })`를 부른다. 건수 형은 `{ count, size, page }`다. 주지 않은 값은 그대로 두고, 현재 쪽이 새 전체보다 크면 마지막 쪽으로 당긴다. 쪽이 달라지면 `cherrie-pagination:change`가 오르고, `silent: true`를 함께 주면 오르지 않는다. 건수 형에서는 `total`을 무시하고 `count`·`size`로 센다.
- `data-total`·`data-page`·`data-count`·`data-size` 속성을 바꿔도 따라간다(`MutationObserver`). 이 경로는 이벤트를 올리지 않으며, 쪽이 당겨지면 `data-page`가 고쳐 쓰인다.
- 쪽이 많으면 처음·끝·현재 앞뒤 하나만 두고 나머지는 「…」로 줄인다.
- 키보드: Tab으로 단추를 옮기고 Enter·Space로 누른다. 다시 그린 뒤 포커스는 누른 단추 자리에 남는다.

## 움직임

- 바탕과 글자색 전환은 `duration-quick`, `ease-smooth-out`이다. 쪽 내용이 바뀌는 움직임은 소비자가 정한다.

## 소비자가 주는 것

- 전체 쪽 수(또는 건수와 쪽 크기)와 현재 쪽. 거르기로 바뀌면 `set(el, { total, page })`로 다시 준다.
- `cherrie-pagination:change`를 받아 해당 쪽의 데이터를 불러와 그리는 코드.
- `aria-label`.

## 해야 할 것

- 건수는 천 단위 쉼표로 쓴다(`1,284건`).
- 쪽을 바꾸면 표나 목록 영역의 스크롤을 위로 올리고, 바뀐 사실을 `aria-live` 영역에 알린다.
- 전체가 한 쪽이면 묶음 자체를 숨긴다.

```html
<nav class="cherrie-pagination cherrie-pagination--compact" data-cherrie="pagination" data-count="1284" data-size="20" aria-label="쪽 넘김"></nav>
```

## 하지 말 것

- 끝 쪽에서 「다음」을 흐리게(`opacity`) 만들지 않고 `disabled`로 둔다.
- 쪽 번호를 열 개 넘게 펼치지 않는다.
- 현재 쪽을 색만으로 알리지 않는다. `aria-current`와 굵기가 함께 간다.

```html
<div class="cherrie-cluster cherrie-cluster--8">
  <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">이전</button>
  <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" style="opacity: .4">다음</button>
</div>
```

## 좁은 폭과 넘침

- 쪽 넘김은 한 줄이다(줄바꿈 없음). 자기 폭이 420px보다 좁으면 쪽 번호 목록을 숨기고 「3 / 60」 위치(`cherrie-pagination__summary cherrie-pagination__position`, 화면 낭독은 「60쪽 중 3쪽」)와 이전·다음만 보인다. 폭은 쪽 넘김 자신을 재므로(`container-type: inline-size`) 블록 폭을 받는 자리에 둔다. 내용 폭으로 줄어드는 줄 안에 넣을 때는 바깥 줄을 컨테이너로 삼는다(DataTable 바닥 줄이 그 예).
- 600px 미만 화면에서는 건수 글자(`--compact`의 「1–20 / 140건」)와 쪽 번호 목록을 빼고 「이전 · 1 / 7 · 다음」만 가운데 둔다. 쪽이 하나뿐인 `--compact`는 넘길 곳이 없으니 거꾸로 이전·다음을 빼고 건수 글자만 둔다(스크립트가 `data-single`을 단다). 이전·다음과 쪽 번호 단추는 손가락 화면과 600px 미만 화면에서 44px다.
- 전체 쪽이 1이면 스크립트가 `hidden`을 단다. 건수 요약이 있는 `--compact`(`data-count`)는 요약을 보이려고 남긴다.
- 꺼진 이전·다음은 켜진 단추와 같은 테두리 모양에 흐린 글자(`text-disabled`)다. 회색 채움으로 바뀌지 않는다.
