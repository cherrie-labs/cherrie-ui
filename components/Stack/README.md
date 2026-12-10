자식을 세로로 쌓고 간격을 부모의 `gap`으로 주는 배치 틀이다.

## 언제 쓰나

- 제목·문단·단추처럼 세로로 늘어놓는 묶음 사이 간격을 줄 때 쓴다.
- 자식에 margin을 주지 않는다. 간격은 `cherrie-stack` 하나가 정한다.

### 쓰지 않을 때

- 가로로 늘어놓고 넘치면 줄을 바꿔야 하면 `Cluster`, 열 격자는 `Grid`를 쓴다.

## 마크업

```html
<div class="cherrie-stack cherrie-stack--16">
  <h2>알림 설정</h2>
  <p>받을 알림을 고릅니다.</p>
  <div class="cherrie-stack cherrie-stack--4 cherrie-stack--start">…</div>
</div>
```

- 간격(역할): `cherrie-stack--tight`(한 항목의 두 줄) · `--item`(한 줄에 나란한 요소) · `--group`(상자 안 줄) · `--block`(절 안 덩어리) · `--section`(쪽 안 큰 덩어리). 값은 밀도(`data-density`)를 따른다. `regular`에서 4·8·12·16·32, `compact`에서 4·8·8·12·24, `spacious`에서 8·12·16·24·48이다. 없으면 `--item`과 같다(`regular` 8).
- 간격(숫자): `cherrie-stack--2|4|8|12|16|24|32`(각각 `space-*`). 밀도가 바뀌어도 그대로다. 새 화면은 역할 변형을 쓴다.
- 정렬(가로 방향): `cherrie-stack--start` · `--center` · `--end` · `--stretch`. 기본은 자식이 폭을 가득 채운다.
- 내부 변수 `--_gap`을 바꾸면 토큰에 없는 간격도 줄 수 있지만, 토큰 안에서 고르는 것이 기본이다.
- 자식이 `hr`이나 `Divider`이면 선 위아래 간격도 같은 `gap`이 준다.
- 정렬을 `start`·`center`·`end`로 주면 자식이 내용 폭만큼만 차지한다. 폭을 채워야 하는 자식(입력 칸)이 있으면 정렬을 주지 않는다.

## 움직임

없다.

## 소비자가 주는 것

- 쌓을 자식과 간격 변형 하나.

## 해야 할 것

- 간격이 의미를 가르게 한다. 같은 묶음 안은 작게(`4`~`8`), 묶음 사이는 크게(`16`~`32`) 준다.
- 안쪽 묶음도 `cherrie-stack`으로 겹쳐 쓴다.
- 자식이 줄어들어야 하면 자식에 `min-width: 0`이 걸려 있다(자동).

```html
<div class="cherrie-stack cherrie-stack--24" style="inline-size: min(100%, 240px)">
  <div class="cherrie-stack cherrie-stack--4">
    <strong>알림 설정</strong>
    <span class="cherrie-text cherrie-text--sm cherrie-text--muted">받을 알림을 고릅니다.</span>
  </div>
  <div class="cherrie-stack cherrie-stack--4">
    <strong>결제 정보</strong>
    <span class="cherrie-text cherrie-text--sm cherrie-text--muted">카드와 청구지를 바꿉니다.</span>
  </div>
</div>
```

## 하지 말 것

- 자식에 `margin-top`을 주어 간격을 만들지 않는다.
- 가로 배치에 쓰지 않는다. `flex-direction`을 바꾸는 대신 `Cluster`를 쓴다.

```html
<div style="inline-size: min(100%, 240px)">
  <strong style="display: block">알림 설정</strong>
  <span class="cherrie-text cherrie-text--sm cherrie-text--muted" style="display: block; margin-top: 4px">받을 알림을 고릅니다.</span>
  <strong style="display: block; margin-top: 24px">결제 정보</strong>
</div>
```

## 좁은 폭과 넘침

- 자식은 줄어들지 않는다(`flex-shrink: 0`). 높이가 묶인 칸(스크롤 본문 등)에서 넘치면 자식이 눌리지 않고 부모가 스크롤한다. 이 규칙은 세기가 0(`:where`)이라 자식 부품이 스스로 정한 `flex` 값이 늘 이긴다.
