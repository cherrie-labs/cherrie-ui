아이콘이나 줄인 글자의 이름을 알려 주는 말풍선이다.

## 언제 쓰나

- 글자 없는 아이콘 단추의 이름을 보일 때 쓴다.
- 줄여 쓴 글자의 전체 이름이나 단축키를 보일 때 쓴다.

### 쓰지 않을 때

- 중요한 정보나 동작은 넣지 않는다. 터치 화면에서는 보이지 않을 수 있고, 키보드가 아닌 사용자가 놓칠 수 있다. 꼭 알려야 하면 화면에 글로 쓰거나 `Alert`를 쓴다.

## 마크업

```html
<span class="cherrie-tooltip-anchor" data-cherrie="tooltip">
  <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="검색" aria-describedby="tip-search"><svg …/></button>
  <span class="cherrie-tooltip" data-side="bottom" id="tip-search" role="tooltip">검색 <kbd class="cherrie-kbd">K</kbd></span>
</span>
```

- 기본은 앵커 위쪽에 뜬다. 아래쪽은 말풍선에 `data-side="bottom"`을 단다.
- 줄 맨 앞 아이콘의 말풍선은 `data-align="start"`를 달아 앵커의 왼쪽 끝에 맞춘다. 가운데로 두면 쪽 여백(16px)보다 넓은 말풍선의 왼쪽이 화면 밖으로 나간다. 아이콘 단추에 `cherrie-flush-start`를 달면(`Button`) 앵커의 왼쪽 끝이 아이콘의 왼쪽 끝이라, 말풍선도 위 글과 같은 시작선에서 시작한다.
- 줄 맨 끝 아이콘(막대 오른쪽 끝 단추)의 말풍선은 `data-align="end"`를 달아 앵커의 오른쪽 끝에 맞춘다. 가운데로 두면 390px에서 말풍선 오른쪽이 화면 밖으로 나가 가로 스크롤이 생긴다.
- 앵커에 마우스를 올리거나 포커스가 들어오면 CSS가 `duration-micro`(80ms) 기다린 뒤 보인다. 소비자가 켜야 할 때는 `data-open`을 단다.
- 단축키는 `cherrie-kbd`로 감싼다.
- 최대 폭은 240px이고, 한두 줄 안에서 끝낸다.

## 행동

- 보이고 숨기는 것은 CSS(hover·focus-within)가 한다. `data-cherrie="tooltip"` 스크립트는 둘을 더한다: `aria-describedby` 연결, 그리고 Esc로 닫기(앵커 위에 마우스가 있거나 포커스가 있을 때, 앵커에 `data-dismissed`를 건다). 마우스가 다시 들어오거나 포커스가 다시 오면 풀린다.
- 마우스를 올려 여는 것은 `(hover: hover)` 기기에서만이다. 손가락 화면에서는 앵커를 눌러 포커스가 앵커 안에 있는 동안(`:focus-within`) 보이고, 다른 곳을 눌러 포커스가 빠지면 닫힌다. 누른 뒤 hover로 남아 있지 않는다.

## 움직임

- 나타남: `duration-micro`(80ms) 기다린 뒤 `duration-quick`, `scale-small`에서 1로, 투명도, `ease-out`.
- 사라짐: 50ms.

## 소비자가 주는 것

- 짧은 이름 한 줄. 문장 부호 없이 쓴다.
- 단추와 말풍선을 감싸는 앵커에 `data-cherrie="tooltip"`을 달고 말풍선에 `role="tooltip"`을 쓴다. 스크립트가 말풍선 `id`와 단추의 `aria-describedby` 연결을 보장한다.
- 아이콘 단추에는 `aria-label`도 단다. 툴팁이 이름을 대신하지 않는다.
- 가장자리에서 잘리면 `data-side="bottom"`으로 방향을 바꾼다.

## 해야 할 것

- 앵커는 키보드로 닿을 수 있는 요소로 한다.
- 같은 화면에서 툴팁 문체를 통일한다.

```html
<span class="cherrie-tooltip-anchor">
  <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="검색"><i class="cherrie-icon" data-icon="magnifying-glass"></i></button>
  <span class="cherrie-tooltip" role="tooltip">검색 <kbd class="cherrie-kbd">K</kbd></span>
</span>
```

## 하지 말 것

- 툴팁 안에 단추·링크·입력 칸을 넣지 않는다.
- 꺼진 단추의 이유를 툴팁에만 두지 않는다. 꺼진 단추는 포커스를 못 받을 수 있다.
- 눈에 띄게 하려고 오래 띄워 두지 않는다.

```html
<span class="cherrie-tooltip-anchor">
  <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="공유"><i class="cherrie-icon" data-icon="export"></i></button>
  <span class="cherrie-tooltip" role="tooltip">공유 <a class="cherrie-link" href="#">설정</a></span>
</span>
```

