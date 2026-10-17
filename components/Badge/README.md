상태를 색·점·낱말로 보이는 작은 칩과, 읽지 않은 개수를 보이는 개수 배지다.

## 언제 쓰나

- 항목의 현재 상태를 한눈에 알릴 때 쓴다: 완료·실패·검토 필요.
- 아이콘이나 메뉴 옆에 읽지 않은 개수를 붙일 때 `ui-badge--count`를 쓴다.
- 분류(종류·출처·부서)에는 쓰지 않는다. 그것은 `Tag`다. Badge는 시간이 지나며 바뀌는 상태를, Tag는 바뀌지 않는 분류를 말한다.

## 마크업

```html
<span class="ui-badge ui-badge--success"><span class="ui-badge__dot"></span>완료</span>
<span class="ui-badge ui-badge--count" aria-label="읽지 않은 알림 3개">3</span>
```

- 변형: 없음(중립), `ui-badge--success`·`--warning`·`--danger`·`--info`·`--accent`, 개수용 `--count`.
- 부분: `ui-badge__dot`은 상태의 진한 색을 따라가는 점이다. 아이콘을 넣으려면 `svg` 하나를 같은 자리에 둔다.
- 색 뜻은 시스템 README의 상태 표를 따른다. `accent`는 새 기능처럼 강조할 때만 쓴다.

## 행동

- 스크립트는 없다. 숫자가 바뀔 때 튀어나오게 하려면 개수 배지에 `Armatura.motion.replay(el, "is-popping")`을 부른다. 처음 그릴 때부터 튀게 하려면 `data-pop` 속성을 단다.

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

## 하지 말 것

- 분류를 상태 색으로 칠하지 않는다.
- 배지를 눌러 동작하게 만들지 않는다. 눌러야 하면 `Button`이나 필터 칩을 쓴다.
- 색만 다르고 글자가 같은 배지를 나란히 두지 않는다.
