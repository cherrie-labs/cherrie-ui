아이콘이나 줄인 글자의 이름을 알려 주는 말풍선이다.

## 언제 쓰나

- 글자 없는 아이콘 단추의 이름을 보일 때 쓴다.
- 줄여 쓴 글자의 전체 이름이나 단축키를 보일 때 쓴다.
- 중요한 정보나 동작은 넣지 않는다. 터치 화면에서는 보이지 않을 수 있고, 키보드가 아닌 사용자가 놓칠 수 있다. 꼭 알려야 하면 화면에 글로 쓰거나 `Alert`를 쓴다.

## 마크업

```html
<span class="ui-tooltip-anchor">
  <button type="button" class="ui-btn ui-btn--ghost ui-btn--icon" aria-label="검색" aria-describedby="tip-search"><svg …/></button>
  <span class="ui-tooltip ui-tooltip--bottom" id="tip-search" role="tooltip">검색 <kbd class="ui-kbd">K</kbd></span>
</span>
```

- 기본은 앵커 위쪽에 뜬다. 아래쪽은 `ui-tooltip--bottom`.
- 앵커에 마우스를 올리거나 포커스가 들어오면 CSS가 300ms 지연 뒤 보인다. 소비자가 켜야 할 때는 `data-open="true"`를 단다.
- 단축키는 `ui-kbd`로 감싼다.
- 최대 폭은 240px이고, 한두 줄 안에서 끝낸다.

## 소비자가 주는 것

- 짧은 이름 한 줄. 문장 부호 없이 쓴다.
- 앵커의 `aria-describedby`를 툴팁 `id`에 잇고, 툴팁에 `role="tooltip"`을 단다.
- 아이콘 단추에는 `aria-label`도 단다. 툴팁이 이름을 대신하지 않는다.
- Esc를 누르면 닫히게 하려면 `data-open`을 소비자가 관리한다.
- 가장자리에서 잘리면 `ui-tooltip--bottom`으로 방향을 바꾼다.

## 해야 할 것

- 앵커는 키보드로 닿을 수 있는 요소로 한다.
- 같은 화면에서 툴팁 문체를 통일한다.

## 하지 말 것

- 툴팁 안에 단추·링크·입력 칸을 넣지 않는다.
- 꺼진 단추의 이유를 툴팁에만 두지 않는다. 꺼진 단추는 포커스를 못 받을 수 있다.
- 눈에 띄게 하려고 오래 띄워 두지 않는다.
