같은 자리의 내용을 바꾸는 탭. 밑줄 탭과 분할 단추 두 모양이 있다.

## 언제 쓰나

- 한 화면 안에서 같은 층위의 보기 몇 개를 오갈 때 쓴다(개요·작업·멤버).
- 분할 단추(`cherrie-tabs--segmented`)는 짧은 글자의 선택지를 한 줄로 고를 때 쓴다(일·주·월). 손가락 화면과 640px 미만 폭에서 틀 높이는 44px(칸 40 + 틀 안쪽 여백 2 × 2)이다(2026-12-07). SegmentedControl 과 같은 누를 자리다.
- 탭이 일곱 개를 넘으면 구조를 다시 본다.

### 쓰지 않을 때

- 화면 이동은 탭이 아니라 내비게이션과 링크다.

## 마크업

```html
<div class="cherrie-tabs" data-cherrie="tabs">
  <div class="cherrie-tabs__list" role="tablist" aria-label="프로젝트 보기">
    <button type="button" class="cherrie-tabs__tab" role="tab"
            id="t1" aria-selected="true" aria-controls="p1">개요</button>
    <button type="button" class="cherrie-tabs__tab" role="tab"
            id="t2" aria-selected="false" aria-controls="p2" tabindex="-1">
      작업 <span class="cherrie-badge cherrie-badge--count">12</span>
    </button>
  </div>
  <div class="cherrie-tabs__panel" role="tabpanel" id="p1" aria-labelledby="t1">…</div>
  <div class="cherrie-tabs__panel" role="tabpanel" id="p2" aria-labelledby="t2" hidden>…</div>
</div>
```

- 분할 단추는 바깥 요소에 `cherrie-tabs--segmented`와 `data-variant="segmented"`를 함께 단다. 클래스는 모양을, `data-variant`는 행동을 맡는다. 행동은 `data-variant`로 분할을 알아 표시줄을 탭 끝에서 끝까지 채운다.
- 개수는 탭 안의 `cherrie-badge cherrie-badge--count`다. 탭 안에서는 체리 원이 아니라 중립 회색 원(`surface-hover` 바탕, `text-2` 글자)이고, 고른 탭의 개수 글자만 `text`다. 분할 탭(`--segmented`)은 틀이 `surface-sunken`이라 고르지 않은 탭의 개수 원을 한 단계 진한 `surface-pressed`로 띄운다(틀과 같은 값이면 원이 사라지고 숫자만 뜬다). 원 바탕을 `surface-sunken`으로 두면 어두운 테마 카드(`surface`) 위에서 1.07:1 이라 카드 안 탭의 개수 원이 사라진다. 체리는 한 화면 세 자리까지라 탭 개수가 그 자리를 다 쓰지 않게 한다.
- 표시줄(`cherrie-tabs__indicator`)은 스크립트가 목록 맨 앞에 만든다. 표시줄이 생기면 탭의 `::after` 밑줄은 숨는다.
- 밑줄 탭의 첫 탭은 앞 여백이 0이다. 첫 글자와 밑줄이 탭 줄 위의 제목·아래 본문과 같은 x에서 시작한다. 밑줄은 글자 양쪽으로 탭 여백 − 4px(다른 탭은 4px, 첫 탭 앞쪽은 0) 나온다. 분할 단추(`--segmented`)는 상자라 그대로다. 쪽 검사 「절 안 시작선」이 첫 탭 글자 x를 잰다.

### React에서 탭과 패널 잇기

`@cherrie-labs/ui/react`의 `Tabs`는 탭과 패널에 `id`·`aria-controls`·`aria-labelledby`를 주지 않아도 된다. 탭과 패널에 같은 `value`를 주면 그 둘이 짝이고, `value`가 없으면 같은 순번끼리 짝이다. 짝지은 탭과 패널의 `id`·`aria-controls`·`aria-labelledby`는 부품이 지어 단다. 서버에서 그린 HTML과 브라우저에서 다시 그린 것이 같은 `id`를 갖는다.

<!-- doc-example: tabs-value -->
```jsx
"use client";
import * as React from "react";
import { Tabs } from "@cherrie-labs/ui/react";

export function ProjectTabs() {
  const [tab, setTab] = React.useState("overview");
  return (
    <Tabs value={tab} onValueChange={setTab}>
      <Tabs.Root>
        <Tabs.List aria-label="프로젝트 보기">
          <Tabs.Tab value="overview">개요</Tabs.Tab>
          <Tabs.Tab value="tasks">작업</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="overview">개요 내용</Tabs.Panel>
        <Tabs.Panel value="tasks">작업 내용</Tabs.Panel>
      </Tabs.Root>
    </Tabs>
  );
}
```

- 공급자 `<Tabs>`의 `value`·`defaultValue`·`onValueChange`는 탭의 `value`로 탭을 부른다. 탭에 `value`가 없으면 탭의 `id`로 부른다. `id`도 주지 않았으면 부품이 지은 `id`가 오므로, 고른 탭을 앱이 쥐려면 `value`를 준다.
- 처음 고를 탭만 정하면 `<Tabs defaultValue="tasks">`로 충분하다. `value`도 `defaultValue`도 없으면 첫 탭이 골라진다.
- 손으로 준 `id`와 `aria-controls`가 있으면 그것이 먼저다(패널 하나를 여러 탭이 나눠 쓸 때는 `aria-controls`로 잇는다).
- 바닐라 마크업도 같은 규칙이다. `id`와 `aria-controls`를 빼면 탭과 패널의 `data-value`가 같은 것끼리, 없으면 같은 순번끼리 짝짓고 스크립트가 `id`를 지어 단다.

## 행동

- `data-cherrie="tabs"`를 단 요소에 붙는다. 탭을 누르면 `aria-selected`, `tabindex`(선택된 것만 0), 패널의 `hidden`을 스크립트가 갱신한다. 패널은 탭의 `aria-controls`가 가리키는 id로 찾으므로 탭 뿌리 밖에 두어도 된다. 분할 단추처럼 패널 하나를 나눠 쓰면 패널의 `aria-labelledby`만 바뀐다.
- 좌우 화살표는 꺼지지 않은 다음·이전 탭으로 옮기며 바로 선택한다(끝에서 돌아온다). Home·End는 처음·끝이다.
- 선택이 바뀌면 `cherrie-tabs:change` 이벤트가 오른다(옛 이름도 함께 오르고, 저장소 안 사용처를 다 옮기면 지운다)(`detail.tab`).
- 목록이나 탭의 크기가 바뀌면(`ResizeObserver`, 글꼴 로딩 포함) 표시줄 자리를 다시 잡는다.

## 움직임

- 표시줄이 선택 탭으로 미끄러진다: `duration-fast`, `ease-smooth-out`. 자리는 `--_x`(위치)·`--_w`(폭 배율)로 받고 `translate`·`scale`로 움직인다.
- 분할 단추의 고른 알약은 `SegmentedControl`과 같은 `control-selected` 바탕이다(밝은 테마 흰색, 어두운 테마 `neutral-700`). `surface`는 어두운 테마에서 틀(`surface-sunken`)과 1.07:1 이라 고른 칸이 보이지 않았다.
- 분할 단추는 흰 알약이 같은 시간·곡선으로 미끄러진다. 알약은 모서리가 일그러지지 않게 `scale` 대신 `width`를 쓴다.
- 처음 자리는 움직임 없이 잡는다.

## 소비자가 주는 것

- 탭 글자. 짧은 명사로 쓴다.
- `role="tablist"`에 `aria-label`, 탭마다 `role="tab"`·`id`·`aria-selected`·`aria-controls`, 패널마다 `role="tabpanel"`·`aria-labelledby`.
- 못 쓰는 탭은 `disabled`다.

## 해야 할 것

- 선택된 탭은 글자색(`accent-text`)과 굵기와 밑줄이 함께 바뀐다. 색만으로 알리지 않는다.
- 탭이 많아 넘치면 목록이 가로로 스크롤된다. 글자를 줄이지 않는다.
- 개수 배지는 숫자만 넣는다.

```html
<div class="cherrie-tabs" style="inline-size: min(100%, 300px)">
  <div class="cherrie-tabs__list" role="tablist" aria-label="프로젝트 보기">
    <button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="true">개요</button>
    <button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="false" tabindex="-1">작업 <span class="cherrie-badge cherrie-badge--count">12</span></button>
    <button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="false" tabindex="-1">파일</button>
  </div>
</div>
```

## 하지 말 것

- 서로 다른 층위의 화면을 탭으로 묶지 않는다.
- 탭 안에 탭을 두지 않는다.
- 선택 표시를 클래스로 따로 만들지 않는다. `aria-selected`가 스타일을 켠다.
- 꺼진 탭을 `opacity`로 흐리지 않는다.

```html
<div class="cherrie-tabs" style="inline-size: min(100%, 300px)">
  <div class="cherrie-tabs__list" role="tablist" aria-label="프로젝트 보기">
    <button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="true">개요</button>
    <button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="false" tabindex="-1">계정 설정</button>
    <button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="false" tabindex="-1">결제 내역</button>
  </div>
</div>
```

## 좁은 폭과 넘침

- hover 때 글자가 진해지는 것은 `(hover: hover)` 기기에서만이다. 손가락 화면에서는 누르는 동안만 눌림 바탕(`surface-pressed`)이 보이고, 손을 떼면 남지 않는다.
- 탭이 넘치면 마지막 탭 뒤에 16px 여백이 생기고, 더 있는 쪽 끝이 24px 흐려진다. 넘침은 스크립트(`bundle.js` 코어)가 재어 `data-overflow-start`·`data-overflow-end`를 단다.
