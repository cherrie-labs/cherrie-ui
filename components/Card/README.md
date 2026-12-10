내용을 묶는 면. 기본 카드, 눌리는 카드, 움푹한 카드가 있다.

## 언제 쓰나

- 서로 관련된 제목·메타·본문·동작을 한 덩어리로 보이고 싶을 때 쓴다.
- 눌러서 다른 화면으로 가는 목록 항목은 `cherrie-card--interactive`를 단 `a`다.
- 배경과 구분이 약한 보조 설명은 `cherrie-card--sunken`이다.

### 쓰지 않을 때

- 카드 안에 카드를 겹치지 않는다.

## 마크업

```html
<article class="cherrie-card">
  <div class="cherrie-card__head">
    <div>
      <h3 class="cherrie-card__title">3분기 보고서</h3>
      <div class="cherrie-card__meta">김하늘 · 3분 전 수정</div>
    </div>
    <span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>게시됨</span>
  </div>
  <div class="cherrie-card__body">…</div>
  <div class="cherrie-card__foot">
    <button type="button" class="cherrie-btn cherrie-btn--primary">저장</button>
  </div>
</article>

<a class="cherrie-card cherrie-card--interactive" href="/teams/1" aria-current="true">…</a>
```

- 부분: `cherrie-card__head` · `cherrie-card__title` · `cherrie-card__meta` · `cherrie-card__body` · `cherrie-card__foot` · `cherrie-card__end`.
- 바깥 테두리는 `border`, 발(`__foot`) 위 선은 한 단계 옅은 `border-subtle`이다(선 두 단계).
- 제목은 밀도 역할 `heading-card`다. `compact` 14/20 · `regular` 15/24(`title`) · `spacious` 17/24이고 굵기는 600이다. 600px 미만에서도 같다. 절 제목(`regular` 17)보다 작고 카드 본문(`copy-card`, `regular` 15/24)보다 작지 않다. 촘촘한 카드·상품 카드는 각자 크기를 지킨다.
- 카드 안의 표·카드 목록·한 면 요약 묶음은 600px 미만에서도 화면 끝까지 붙지 않고 상자 그대로다.
- 카드는 세로로 흐른다. 같은 줄의 카드가 높이를 맞추면 발(`__foot`)과 끝 줄(`__end`, 큰 숫자·링크 줄처럼 바닥에 둘 것)이 **바닥에 붙어** 줄마다 수평선이 맞는다.
- 카드에서 이동하는 길은 하나다. 카드 전체가 눌리거나(`cherrie-card--interactive`), 눌리지 않는 카드의 머리 오른쪽 끝에 더 보기 링크(`cherrie-link--more`)를 둔다. 둘을 함께 두지 않는다.
- `cherrie-card--compact`: 대시보드처럼 작은 카드가 여럿 놓이는 자리. 여백 위아래 16·좌우 `pad-box-inline`(768px 이상 20, 미만 16. 보통 카드와 같은 시작선), 제목 15px, 본문 13px/20px. 기본 카드는 문서처럼 넉넉한 자리에 쓴다.
- 선택된 눌리는 카드는 `aria-current="true"`(또는 `aria-selected="true"`)로 건다.
- 누르면 이동하지 않고 그 자리에서 동작하는 카드(추천 작업을 입력 칸에 넣기)는 `<button class="cherrie-card cherrie-card--interactive">`다. 단추의 기본 글꼴·가운데 정렬을 카드 글로 되돌리고 폭을 칸에 채운다. 안에는 제목을 `h3`, 본문을 `div.cherrie-card__body`로 둔다(`p`의 기본 여백이 줄 사이를 벌린다). 견본: `TemplateAiStart`.
- 평소 면은 그림자 없이 `border`로 가른다. 눌리는 카드만 hover에서 테두리가 `border-strong`으로 바뀌고 `shadow-sm`이 붙는다. hover는 마우스가 있는 기기에서만 걸린다(`(hover: hover)`). 누르는 순간에는 99%로 살짝 줄고 그림자가 빠진다.

### 상품 카드

```html
<a class="cherrie-card cherrie-card--product cherrie-card--interactive" href="/goods/12">
  <div class="cherrie-aspect cherrie-aspect--1-1"><img src="/goods/12.jpg" alt="린넨 셔츠 아이보리"></div>
  <h3 class="cherrie-card__title">린넨 셔츠</h3>
  <p class="cherrie-card__body">통기성 좋은 여름 린넨, 아이보리</p>
  <span class="cherrie-card__price">39,000원</span>
</a>
```

- `cherrie-card--product`는 테두리·여백·바탕이 없다. 사진은 폭 전체의 1:1 정사각이고 모서리는 `radius-lg`다. `img`를 바로 두거나 `AspectRatio`로 감싼다.
- 이름은 `title` 한 줄, 설명은 `body-sm` 한 줄이며 넘치면 말줄임표다. 가격(`cherrie-card__price`)은 `title`에 `tabular-nums`다.
- 눌리는 상품 카드는 hover에서 사진만 살짝 어두워진다.
- 열 수는 카드가 아니라 감싸는 격자가 정한다. 권하는 열 수는 1200px 이상 4열, 768px 이상 3열, 그 아래 2열이다. 390px 2열(간격 16px, 화면 여백 16px)에서 사진은 약 170px 정사각이다.

## 소비자가 주는 것

- 제목 글자와 알맞은 제목 단계(`h2`~`h4`).
- 눌리는 카드는 `a`와 `href`. 카드 전체가 하나의 링크다.
- 선택 상태의 `aria-current`.
- 발에 둘 동작. 주 단추는 오른쪽 끝에 하나다.

## 해야 할 것

- 카드 하나에 동작 하나를 기본으로 한다.
- 선택된 카드는 테두리와 옅은 바탕이 함께 바뀐다. 접근성 이름(`aria-current`)도 단다.
- 묶음 간격은 부모의 `gap`이 준다.
- 눌리는 카드의 포커스 링을 그대로 둔다.

```html
<article class="cherrie-card">
  <div class="cherrie-card__head"><h3 class="cherrie-card__title">3분기 보고서</h3></div>
  <div class="cherrie-card__body">매출이 지난 분기보다 12% 늘었습니다.</div>
  <div class="cherrie-card__foot"><button type="button" class="cherrie-btn cherrie-btn--secondary">보고서 열기</button></div>
</article>
```

## 하지 말 것

- 눌리는 카드 안에 단추나 링크를 또 넣지 않는다. 중첩 조작 요소는 키보드와 낭독기에서 깨진다.
- 평소 카드에 그림자를 주지 않는다.
- `div`에 클릭만 달아 눌리는 카드를 만들지 않는다.
- 제목 없이 내용만 담은 카드를 만들지 않는다. 낭독기에서 무엇인지 알 수 없다.

```html
<a class="cherrie-card cherrie-card--interactive" href="#">
  <div class="cherrie-card__head"><h3 class="cherrie-card__title">3분기 보고서</h3></div>
  <div class="cherrie-card__foot"><button type="button" class="cherrie-btn cherrie-btn--secondary">내려받기</button></div>
</a>
```

