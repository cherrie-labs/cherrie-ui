상태를 색·점·낱말로 보이는 작은 칩과, 읽지 않은 개수를 보이는 개수 배지다.

## 언제 쓰나

- 항목의 현재 상태를 한눈에 알릴 때 쓴다: 완료·실패·검토 필요.
- 아이콘이나 메뉴 옆에 읽지 않은 개수를 붙일 때 `cherrie-badge--count`를 쓴다.

### 쓰지 않을 때

- 분류(종류·출처·부서)에는 쓰지 않는다. 그것은 `Tag`다. Badge는 시간이 지나며 바뀌는 상태를, Tag는 바뀌지 않는 분류를 말한다.

## 마크업

```html
<span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>완료</span>
<span class="cherrie-badge cherrie-badge--count" aria-label="읽지 않은 알림 3개">3</span>
```

- 변형: 없음(중립), `cherrie-badge--success`·`--cherrie-warning`·`--cherrie-danger`·`--cherrie-info`·`--cherrie-accent`, 개수용 `--count`.
- 배지는 **읽기만 하는 표식**이다: 높이 22px, 모서리 `radius-xs`(4), 테두리 없이 옅은 바탕, 글자 500. 단추(모서리 8·테두리·28px 이상)보다 진해 보이지 않게 둔다. 개수 배지만 알약이다.
- 모양 변형: `cherrie-badge--ring`은 「한 단계 남은 진행」(만드는 중·확인 대기)이다. 바탕 없이 테두리, 점은 속 빈 링이며 상태 변형과 함께 쓴다(`cherrie-badge--info cherrie-badge--ring`). `cherrie-badge--later`는 「이번 범위 밖」이다. 중립 바탕에 빗금 점이다. 새 상태 색을 만들지 않고 모양으로 가른다.
- 옅은 변형 `cherrie-badge--subtle`은 상태 배지가 한 화면에 많을 때 쓴다. 바탕은 `surface-sunken`, 글자는 `text-2`이고 점만 상태색이다(`cherrie-badge--warning cherrie-badge--subtle`은 회색 바탕에 주황 점). 펼친 행(`cherrie-table__detail`)처럼 바탕이 이미 `surface-sunken`이면 바탕이 `surface`로 바뀐다. 기본 상태 배지는 상태별 옅은 바탕 그대로이고, `--subtle`은 수식어로만 붙인다.
- 부분: `cherrie-badge__dot`은 상태의 진한 색을 따라가는 점이다. 아이콘을 넣으려면 `svg` 하나를 같은 자리에 둔다.
- 색 뜻은 시스템 README의 상태 표를 따른다. `accent`는 새 기능처럼 강조할 때만 쓴다.

## 행동

- 스크립트는 없다. 숫자가 바뀔 때 튀어나오게 하려면 개수 배지에 `Cherrie.motion.replay(el, "is-popping")`을 부른다. 처음 그릴 때부터 튀게 하려면 `data-pop` 속성을 단다.

## 움직임

- 개수 배지 등장(`data-pop`·`is-popping`): `duration-very-slow`, `ease-bounce`, 크기 0에서 1, 투명도.

## 소비자가 주는 것

- 상태를 말하는 짧은 낱말. 색만으로 상태를 말하지 않는다.
- 개수 배지에는 `aria-label`로 "읽지 않은 알림 3개"처럼 무엇의 개수인지 적는다.
- 99를 넘는 개수를 줄여 보일지는 제품이 정한다. 줄이면 `aria-label`에 실제 값을 둔다.

## 해야 할 것

- 낱말은 두세 글자로 짧게 쓴다.
- 한 항목에 상태 배지를 하나만 둔다.
- 같은 뜻에는 늘 같은 색을 쓴다.

```html
<div class="cherrie-cluster cherrie-cluster--8">
  <span class="cherrie-badge cherrie-badge--success"><span class="cherrie-badge__dot"></span>완료</span>
  <span class="cherrie-badge cherrie-badge--warning"><span class="cherrie-badge__dot"></span>대기</span>
  <span class="cherrie-badge cherrie-badge--danger"><span class="cherrie-badge__dot"></span>실패</span>
</div>
```

## 하지 말 것

- 분류를 상태 색으로 칠하지 않는다.
- 배지를 눌러 동작하게 만들지 않는다. 눌러야 하면 `Button`이나 필터 칩을 쓴다.
- 색만 다르고 글자가 같은 배지를 나란히 두지 않는다.

```html
<div class="cherrie-cluster cherrie-cluster--8">
  <span class="cherrie-badge cherrie-badge--success">디자인</span>
  <span class="cherrie-badge cherrie-badge--danger">개발</span>
  <span class="cherrie-badge cherrie-badge--warning">기획</span>
</div>
```

## 아이콘 단추 위 건수

```html
<button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="알림, 읽지 않은 알림 5개">
  <i class="cherrie-icon" data-icon="bell"></i><span class="cherrie-badge cherrie-badge--count" aria-hidden="true">5</span>
</button>
```

- 아이콘 단추(`cherrie-btn--icon`) 안 마지막에 `cherrie-badge--count`를 넣으면 아이콘 오른쪽 위 모서리에 겹쳐 붙는다. 16px 원에 11px 600 숫자, 바탕색 2px 고리다. 배지의 왼쪽 아래 4×4px(고리까지 6px)만 16px 아이콘의 오른쪽 위 모서리에 겹쳐, 종·장바구니 윤곽이 대부분 보인다. 배지는 누름을 가로채지 않고, 단추의 누를 자리는 손가락 화면·600px 미만에서 44×44px다.
- 건수는 단추 이름(`aria-label`)에 넣고 배지는 `aria-hidden`이다.

## 어두운 테마

- 중립 배지(수식어 없음·`--subtle`)는 어두운 테마에서 `surface-raised` 바탕이다. `surface-sunken`은 페이지 바탕(`bg`)과 거의 같아 끝까지 붙은 목록 행 위에서 배지 모양이 사라진다. 고른 행·지금 행(`aria-selected="true"`·`aria-current`) 안에서는 행 바탕(`accent-soft`)이 `surface-raised`와 같은 단계라, 한 단계 더 밝은 `control-selected` 바탕이다. 밝은 테마에서는 행 바탕(`accent-soft`)과 배지 바탕(`surface-sunken`)이 같은 회색이라 흰 면(`surface`)으로 바꾼다. 두 테마 모두 1px `border` 고리를 더한다.

## 좁은 폭과 넘침

- 배지는 flex 항목이어도 줄어들지 않는다(`flex: none`). 칸이 배지보다 좁을 때만 글자가 말줄임표로 끝난다. 말줄임표가 붙도록 스크립트가 맨 글자를 `cherrie-badge__text`로 감싼다(마크업에 직접 써도 된다). 글자가 요소 사이에 흩어져 있으면 감싸지 않는다.
- 390px에서도 높이(22px)와 글자(`caption`)는 그대로다. `--subtle`도 같다.
