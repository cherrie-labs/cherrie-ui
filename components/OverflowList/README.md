한 줄에 들어가는 항목만 표시하고 나머지를 +N 단추로 펼치는 목록이다. 가용 너비와 항목의 실제 폭을 재서 표시 개수를 결정한다.

## 언제 쓰나

- 분류 Tag나 담당자 Avatar처럼 짧은 항목을 한 줄 안에 모을 때 쓴다.

### 쓰지 않을 때

- 모든 항목을 동시에 비교해야 한다면 줄바꿈하는 일반 목록이 알맞다.

## 마크업

```html
<div class="cherrie-overflow" data-cherrie="overflow-list" id="topics" data-max="3">
  <div class="cherrie-overflow__track" data-cherrie-part="track">
    <span class="cherrie-overflow__item" data-cherrie-part="item"><span class="cherrie-tag">기획</span></span>
    <span class="cherrie-overflow__item" data-cherrie-part="item"><span class="cherrie-tag">개발</span></span>
    <span class="cherrie-overflow__item" data-cherrie-part="item"><span class="cherrie-tag">운영</span></span>
    <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm cherrie-overflow__more" data-cherrie-part="more" hidden>
      더 보기
    </button>
  </div>
  <div class="cherrie-popover cherrie-overflow__panel" data-cherrie-part="panel" popover>
    <div class="cherrie-overflow__panel-list" data-cherrie-part="list"></div>
  </div>
</div>
```

`data-max`는 너비가 넉넉해도 한 줄에서 표시할 최대 개수다. 생략하면 너비만 기준으로 삼는다. 0이면 전부 +N 뒤에 둔다. 각 항목을 `cherrie-overflow__item`으로 감싸고 펼칠 상자는 비워 둔다.

## 행동

ResizeObserver로 줄·항목·+N 단추의 크기가 바뀌면 다시 잰다. 항목과 +N 단추의 폭, 항목 사이 간격을 포함한다. +N 단추 자리는 「+전체 개수」 글자 폭으로 잡는다. 남은 수가 바뀌어 단추 글자가 짧아져도 줄에 두는 개수가 흔들리지 않는다. 항목 폭은 보일 때(줄 안이나 열린 상자 안) 잰 값을 기억해 쓰므로, 닫힌 상자에 있는 항목도 다시 펼 자리를 셀 수 있다. 원본 항목을 줄과 패널 사이로 옮기므로 항목의 이벤트 리스너와 상태가 유지된다. 줄과 상자 안 항목은 늘 원래 순서를 지킨다.

React에서는 항목을 옮기지 않는다. 공급자 `<OverflowList>`의 `onCountChange`로 줄에 둘 개수를 받아, 앞 `count`개는 `<OverflowList.Track>` 안에, 나머지는 `<OverflowList.PanelList>` 안에 그린다. 처음에는 모두 줄에 둔다(폭을 재야 하므로 `count`의 첫 값은 항목 수). 최대 개수는 공급자의 `max` prop으로 준다.

```jsx
const [count, setCount] = useState(items.length);
<OverflowList max="3" count={count} onCountChange={setCount}>
  <OverflowList.Root>
    <OverflowList.Track>
      {items.slice(0, count).map(render)}
      <OverflowList.More />
    </OverflowList.Track>
    <OverflowList.Panel>
      <OverflowList.PanelList>{items.slice(count).map(render)}</OverflowList.PanelList>
    </OverflowList.Panel>
  </OverflowList.Root>
</OverflowList>
```

+N 단추는 단추 크기가 아니라 **옆 항목의 모양**을 따른다. 항목 종류는 CSS `:has`로 가른다(단추에 `cherrie-btn--sm` 같은 클래스를 함께 달아도 이 모양이 이긴다).

| 옆 항목 | +N 모양 |
| --- | --- |
| 태그(`cherrie-tag`) | 22px 높이, 모서리 `radius-xs`(4), 12px 글자, 바탕 없음 |
| 거르기 칩(`cherrie-tag--filter`) | `control-sm` 높이, 모서리 `radius-md`(8), 13px(`body-sm`) 글자, `surface` 바탕. 칩과 한 모양이다 |
| 아바타(`cherrie-avatar`) | 아바타와 같은 크기의 원(32px, `--sm`이면 24px) |

손가락 화면과 640px 미만에서는 보이는 모양을 그대로 두고 `::after`로 누를 영역만 44×44px로 넓힌다. 이 폭에서 줄(`__track`)은 사방 11px 안쪽 여백과 같은 크기의 음수 바깥 여백을 받는다. 보이는 자리는 그대로이고 자르는 상자만 넓어져, Safari를 포함한 모든 브라우저에서 넓힌 영역이 잘리지 않는다. 스크립트는 줄 폭에서 이 안쪽 여백을 빼고 잰다. 가로로는 앞 항목을 덮지 않도록 「보이는 폭 + 양쪽 줄 간격」까지만 넓힌다. 그래서 작은 아바타(24px) 줄은 이 폭에서 줄 간격이 8px가 아니라 10px다. 줄 둘레 11px 안에 다른 누를 요소를 붙여 두면 넓힌 영역이 그 위에 겹치니 띄워 둔다.

테두리는 어느 줄에서나 `control-border`다. 입력 칸·보조 단추·칩과 같은 선이라 「눌러서 펼치는 것」으로 읽힌다. 펼친 동안은 hover와 같은 바탕이다. 거르기 줄이 좁은 폭에서 「필터 N」 시트로 접히면 칩이 시트 안에 모두 펼쳐지고 +N은 숨는다.

+N을 누르면 이름 있는 비모달 dialog가 열리고 패널로 포커스가 간다. 패널은 +N 단추의 `popover`(`popovertarget`)라 최상위 층에 떠 잘리지 않고, 단추 끝에 맞춰 붙는다(자리가 없으면 CSS가 뒤집는다). Esc는 닫고 단추로 돌아온다. 바깥 누르기나 목록 밖으로의 포커스 이동도 닫는다. Tab을 가두지 않는다. `Cherrie.get(뿌리).open()`·`.close()`·`.refresh()`·`.count()`(숨은 항목 수)를 제공한다. 동적으로 항목을 추가하거나 제거한 뒤에는 `refresh()`를 부른다.

## 움직임

열림은 Popover의 `duration-fast` 250ms·`scale-medium`·`ease-smooth-out`, 닫힘은 `duration-quick` 150ms·`scale-tiny`다. 닫힘은 `Cherrie.motion.leave`를 사용한다. 항목 너비나 목록 높이는 애니메이션하지 않는다.

## 소비자가 주는 것

고정된 순서의 짧은 항목, 각 Avatar의 이름, 필요한 항목 동작과 최대 개수를 준다. 루트가 들어갈 가용 너비는 부모 레이아웃이 정한다. 팝오버를 자르는 overflow 조상을 피한다.

## 해야 할 것

아이콘이나 Avatar에는 접근 가능한 이름을 준다. 복잡한 폼보다 짧은 Tag·Avatar를 넣는다. 동적으로 만든 요소를 초기화한 뒤 크기를 다시 확인한다. +N이 들어갈 최소 너비는 확보한다.

## 하지 말 것

숨긴 개수를 하드코딩하지 않는다. 항목을 문자열로 다시 만들어 기존 이벤트와 상태를 잃지 않는다. 패널의 사본을 별도로 관리하지 않는다. 남은 항목을 보려면 마우스가 꼭 필요하도록 만들지 않는다.
