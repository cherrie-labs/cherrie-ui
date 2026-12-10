화면 안의 절 머리. 제목과 건수, 보조 문장, 오른쪽 동작 단추를 한 줄에 묶는다.

## 언제 쓰나

- 한 화면을 여러 묶음으로 나눌 때 각 묶음 위에 쓴다.
- 대화상자·서랍 안의 소제목에도 쓴다.

### 쓰지 않을 때

- 누르지 않는 묶음을 카드로 감싸지 않는다. 절 제목과 구분선으로 나눈다. 카드(`Card`)는 눌리는 것에 먼저 쓴다.

## 마크업

```html
<section class="cherrie-section" aria-labelledby="s-open">
  <div class="cherrie-section__header">
    <div class="cherrie-section__heading">
      <p class="cherrie-section__eyebrow">이번 주</p>
      <div class="cherrie-section__titleline">
        <h2 class="cherrie-section__title" id="s-open">열린 항목</h2>
        <span class="cherrie-section__count">3</span>
      </div>
      <p class="cherrie-section__desc">아직 끝나지 않은 일을 보여 줍니다.</p>
    </div>
    <div class="cherrie-section__actions">
      <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">항목 추가</button>
    </div>
  </div>
  …내용…
</section>
```

- 제목은 밀도 역할 `heading-section`의 `h2`다. `compact` 15/24 · `regular` 17/24(`title-lg`) · `spacious` 20/28이고, 640px 미만에서 `compact`·`regular`는 17/24다. 쪽 제목 > 절 제목 > 카드 제목 순서를 세 밀도가 모두 지킨다. 건수는 `numeric`처럼 고정폭 숫자(`cherrie-section__count`), 보조 문장은 `text-3`다.
- 표지 글자(`cherrie-section__eyebrow`)는 `overline` 스타일이고 선택이다.
- 절 머리와 본문, 본문 안 덩어리 사이는 `gap-block`(`regular` 16)이다. `cherrie-section--divided`를 더하면 위에 `border` 구분선과 절 사이 간격(`gap-section`, `regular` 32)만큼의 여백이 생겨 선 위아래가 같은 간격이 된다. 절 사이 간격은 부모의 `gap`(`gap-section`)으로 준다.
- 절은 부모 폭(`minmax(0, 1fr)`)에 맞춘다. 긴 보조 문장이 있어도 좁은 화면에서 부모 밖으로 넘치지 않는다.
- 절 안의 `cherrie-heading--3`은 14px로 내려가(`cherrie-heading--4`와 같다) 절 제목(`regular` 17px)보다 커지지 않는다.
- 개수(`cherrie-section__count`)는 본문 글꼴 + `tabular-nums`다. 코드 글꼴을 쓰지 않아 한글 제목 옆에서 모양이 튀지 않는다(2026-12-06).

## 절 리듬

쪽 안의 절은 아래 값을 기본으로 쓴다. 모두 밀도 역할이라 사이트 밀도(`data-density`)를 바꾸면 함께 바뀐다.

| 관계 | 역할 | `compact` | `regular` | `spacious` |
| --- | --- | --- | --- | --- |
| 절 ↔ 절 | `gap-section` | 24 | 32 | 48 |
| 절 머리 ↔ 절 본문 | `gap-block` | 12 | 16 | 24 |
| 절 제목 ↔ 절 설명 | `gap-tight` | 4 | 4 | 8 |
| 절 본문 안 덩어리 ↔ 덩어리 | `gap-block` | 12 | 16 | 24 |
| 구분선 절(`--divided`)의 선 아래 | `gap-section` | 24 | 32 | 48 |
| 절 제목 글자 | `heading-section` | 15/24 | 17/24 | 20/28 |

- 절 ↔ 절은 절 본문 안 간격의 2배다. 제목 아래(`gap-block`)가 제목 위(`gap-section`)보다 작아야 제목이 아래 내용에 붙어 읽힌다. 그래서 절 제목과 그 아래 표·미리보기를 한 `Section` 안에 둔다.
- 절 사이 간격은 부모가 준다. 쪽 틀(`cherrie-page`, `cherrie-page__body`)이 `gap-section`을 준다.
- 읽는 글(`cherrie-prose`)도 같은 역할을 읽는다. 문단 ↔ 문단 `gap-block`, 제목 위 `gap-section`, 제목 아래 `gap-group`이다.
- 카드처럼 테두리가 있는 상자 사이도 `gap-block`이다. 테두리가 묶음을 가르므로 값을 따로 두지 않는다.

## 움직임

- 없다.

## 값이 없는 절

- 같은 종류의 상세(할 일 상세, 결정 상세)는 절 순서가 늘 같다. 값이 없는 절도 빼지 않고 제목 아래 `<p class="cherrie-section__none">— 없음</p>`을 둔다(`patterns.md` 「목록은 줄이고 상세는 고정한다」).

## 소비자가 주는 것

- 제목, 필요하면 건수·보조 문장·표지 글자·동작 단추.
- 절 사이 간격을 주는 부모 레이아웃.
- 건수 숫자. 손으로 적지 않고 데이터에서 센다.

## 해야 할 것

- 한 절에 동작 단추는 많아야 둘이다. 주 동작은 `secondary`, 덜 중요한 것은 글자 단추(`cherrie-btn--text`)다.
- `section`에 `aria-labelledby`로 제목을 잇는다.
- 화면 제목(`h1`) 아래에서 제목 단계를 건너뛰지 않는다.

```html
<section class="cherrie-section" aria-labelledby="dd-sec-155" style="inline-size: min(100%, 320px)">
  <div class="cherrie-section__header">
    <div class="cherrie-section__heading">
      <div class="cherrie-section__titleline">
        <h2 class="cherrie-section__title" id="dd-sec-155">열린 항목</h2>
        <span class="cherrie-section__count">3</span>
      </div>
    </div>
    <div class="cherrie-section__actions"><button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--sm">모두 보기</button><button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">항목 추가</button></div>
  </div>
</section>
```

## 하지 말 것

- 제목 옆에 상태 색 배지를 건수 대신 쓰지 않는다.
- 누르지 않는 묶음을 카드로 감싸지 않는다.
- 보조 문장을 두 줄 넘게 쓰지 않는다.

```html
<section class="cherrie-section" aria-labelledby="dd-sec-b" style="inline-size: min(100%, 320px)">
  <div class="cherrie-section__header">
    <div class="cherrie-section__heading">
      <div class="cherrie-section__titleline">
        <h2 class="cherrie-section__title" id="dd-sec-b">열린 항목</h2>
        <span class="cherrie-badge cherrie-badge--danger"><span class="cherrie-badge__dot"></span>많음</span>
      </div>
    </div>
  </div>
</section>
```

