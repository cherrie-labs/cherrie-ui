자식을 가로로 놓다가 폭이 모자라면 다음 줄로 내리는 배치 틀이다.

## 언제 쓰나

- 태그 줄, 단추 줄, 메타 정보 줄처럼 개수가 정해지지 않은 가로 묶음에 쓴다.
- 제목 한쪽·동작 한쪽처럼 양끝으로 갈라야 할 때 `--between`을 쓴다.

### 쓰지 않을 때

- 칸 너비를 맞춰야 하면 `Grid`를 쓴다.

## 마크업

```html
<div class="cherrie-cluster cherrie-cluster--8">
  <span class="cherrie-tag">디자인</span>
  <span class="cherrie-tag">개발</span>
</div>

<div class="cherrie-cluster cherrie-cluster--12 cherrie-cluster--between">
  <h2>최근 작업</h2>
  <div class="cherrie-cluster cherrie-cluster--8">…단추…</div>
</div>
```

- 간격(역할): `cherrie-cluster--tight` · `--item` · `--group` · `--block` · `--section`. 뜻과 값은 `Stack`의 역할 변형과 같고 밀도(`data-density`)를 따른다. 없으면 `--item`과 같다(`regular` 8).
- 간격(숫자): `cherrie-cluster--2|4|8|12|16|24|32`. 밀도가 바뀌어도 그대로다.
- 가로 정렬: `--start` · `--center` · `--end` · `--between`.
- 세로 정렬: 기본은 가운데, `--top` · `--bottom` · `--baseline`.
- `--nowrap`은 줄바꿈을 끈다. 넘치는 것을 자식이 스스로 줄일 때만 쓴다.
- 자식이 하나뿐이어도 쓸 수 있다. 개수가 변해도 간격 규칙이 같다.
- 안쪽 자식에 `margin-left: auto`를 주어 밀지 않는다. 양끝 정렬은 `--between`이다.
- 자식은 `min-width: 0`이다. 긴 낱말 하나(제목 등)가 한 줄을 부모 폭 밖으로 밀지 않고 꺾인다.

## 움직임

없다.

## 소비자가 주는 것

- 자식과 간격 변형.

## 해야 할 것

- 줄이 바뀌어도 의미가 같게 자식을 서로 독립된 덩어리로 둔다.
- 양끝 정렬 줄은 좁아져 줄이 바뀔 때 두 덩어리가 위아래로 쌓여도 읽히는지 본다.

```html
<div class="cherrie-cluster cherrie-cluster--8">
  <span class="cherrie-tag">디자인</span>
  <span class="cherrie-tag">개발</span>
  <span class="cherrie-tag">기획</span>
  <span class="cherrie-tag">운영</span>
</div>
```

## 하지 말 것

- 줄 사이 간격과 칸 사이 간격을 따로 주려고 margin을 쓰지 않는다. 둘 다 `gap` 하나다.
- 열이 맞아야 하는 표 모양에 쓰지 않는다.

```html
<div class="cherrie-cluster">
  <span class="cherrie-tag" style="margin: 0 var(--cherrie-space-8) var(--cherrie-space-4) 0">디자인</span>
  <span class="cherrie-tag" style="margin: 0 var(--cherrie-space-8) var(--cherrie-space-4) 0">개발</span>
  <span class="cherrie-tag" style="margin: 0 var(--cherrie-space-8) var(--cherrie-space-4) 0">기획</span>
</div>
```

