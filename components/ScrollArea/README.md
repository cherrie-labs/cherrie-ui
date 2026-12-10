제한된 높이나 너비 안에서 내용을 스크롤하는 영역이다. 얇은 스크롤바와 가장자리 선으로 아직 남은 내용이 있는지 표시한다.

## 언제 쓰나

- 상세 패널의 기록, 긴 항목 목록, 가로로 이어지는 단계처럼 한 구역의 크기를 제한해야 할 때 쓴다.

### 쓰지 않을 때

- 페이지 전체의 일반적인 읽기 흐름은 브라우저 스크롤을 그대로 쓴다.

## 마크업

```html
<div class="cherrie-scroll-area" data-cherrie="scroll-area"
     tabindex="0" aria-label="주문 처리 기록"
     style="--_max: calc(var(--cherrie-control-lg) * 5)">
  <ul class="cherrie-list"><li>주문을 접수했습니다</li></ul>
</div>

<div class="cherrie-scroll-area cherrie-scroll-area--horizontal"
     data-cherrie="scroll-area" tabindex="0" aria-label="주문 단계">
  <div style="display:flex; width:max-content; gap:var(--cherrie-space-16)">
    <span>주문 접수</span><span>결제 확인</span><span>상품 준비</span>
  </div>
</div>
```

높이 한계는 `--_max`이며 기본값은 `control-lg`의 다섯 배다. `--horizontal`은 가로 스크롤이다. 안쪽 내용이 실제 영역보다 넓게 되도록 소비자가 배치한다. 스크롤바는 `scrollbar-width: thin`과 WebKit 선택자로 꾸미고 `border-strong`을 사용한다.

## 행동

가장자리 선은 CSS의 scroll-driven animation(`animation-timeline: scroll(self)`)이 그린다. 스크롤 위치에 따라 위(가로형은 시작)는 맨 위가 아닐 때, 아래(가로형은 끝)는 맨 끝이 아닐 때 선이 보인다. 내용이 전부 들어가면 선이 없다. 스크롤 이벤트를 지켜보지 않으므로 메인 스레드 일이 없다.

`animation-timeline`을 모르는 브라우저에서는 스크립트가 대신 스크롤·크기 변화·내용 변경을 지켜 `data-at-top`·`data-at-bottom`(false면 선)을 단다. 이때는 `Cherrie.scrollArea.refresh(rootOrId)`로 다시 잴 수 있다. `tabindex`를 빼면 스크립트가 0을 붙인다. 이름은 소비자가 제공한다. 방향키·Page Up·Page Down·Home·End는 브라우저의 기본 스크롤 동작을 따른다.

## 움직임

스크롤 위치를 강제로 보간하거나 그림자를 움직이지 않는다. 남은 내용을 가리는 그라데이션 대신 테두리가 즉시 바뀐다. 미리보기의 처음·마지막 이동 단추도 즉시 스크롤한다.

## 소비자가 주는 것

내용, 한계 높이, 가로형 내부 배치, 영역을 설명하는 `aria-label`을 준다. 기록 추가 뒤 포커스를 어디에 둘지, 새 항목으로 자동 이동할지도 소비자가 정한다.

## 해야 할 것

키보드로 영역에 진입하고 빠져나올 수 있게 둔다. 내부 링크와 단추의 기본 Tab 순서를 지킨다. 좁은 화면에서 중첩 스크롤이 필요한지 확인한다. 빈 영역이나 짧은 내용에서도 양쪽 표시가 없는지 점검한다.

## 하지 말 것

키보드 이벤트를 가로채 기본 스크롤을 막지 않는다. 스크롤바를 완전히 숨기지 않는다. 테두리만으로 영역의 이름을 대신하지 않는다. 필요 없이 고정 높이를 주거나 긴 본문을 작은 창에 가두지 않는다.
