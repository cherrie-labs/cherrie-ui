값 하나를 고르는 알약 선택 칸. 고른 칸으로 흰 알약이 미끄러진다.

## 언제 쓰나

- 두세 개 안에서 값을 고를 때: 월간·연간, 목록·바둑판, 공개 범위. `radiogroup`이다.

### 쓰지 않을 때

- 같은 자리에서 보는 내용을 바꾸는 일은 `Tabs`의 분할 단추(`cherrie-tabs--segmented`)다. 탭은 아래의 패널을 바꾸고, SegmentedControl은 **값**을 바꾼다. 폼이나 필터 줄에 놓이면 이쪽이다.
- 선택지가 넷을 넘거나 글자가 길면 `Select`나 `Radio`로 간다.
- 켜고 끄는 선택지 둘이면 `Switch`나 `ToggleButton`이 맞다.

## 마크업

```html
<div class="cherrie-segmented" data-cherrie="segmented" role="radiogroup" aria-label="청구 주기">
  <span class="cherrie-segmented__thumb" data-cherrie-part="thumb" aria-hidden="true"></span>
  <label class="cherrie-segmented__item">
    <input class="cherrie-segmented__input" type="radio" name="cycle" value="month" checked><span>월간</span>
  </label>
  <label class="cherrie-segmented__item">
    <input class="cherrie-segmented__input" type="radio" name="cycle" value="year"><span>연간</span>
  </label>
</div>
```

- 아이콘만: 라벨에 `cherrie-segmented__item--icon`, 이름은 `input`의 `aria-label`. 아이콘과 글자를 같이 넣어도 된다.
- 크기: 기본(밀도 역할 `control-h`. `compact` 32 · `regular`·`spacious` 40) · `cherrie-segmented--sm`(`control-sm`). 높이는 틀 바깥 높이다. 한 줄을 채우려면 `cherrie-segmented--block`.
- 바깥 틀은 선이 없다. 옅은 바탕(`surface-sunken`)과 `radius-md` 모서리로만 묶고, 고른 칸은 그 위에 그림자(`shadow-sm`)를 단 알약으로 뜬다. 진한 틀 선이 다른 면과 따로 논다는 사용자 의견으로 선을 뺐다(2026-12-06).
- 틀 바탕이 놓인 바탕과 같으면 틀이 사라진다. 앱 틀 옆 띠(`bg-side`)·`cherrie-sidebar`·`cherrie-card--sunken`·표 펼친 행 안에서는 틀이 한 단계 진한 `surface-pressed`가 된다. 그 밖의 옅은 바탕(`bg-subtle`·`surface-sunken`) 위에 둘 때는 `cherrie-segmented--on-sunken`을 단다. `check_contrast.py`가 틀과 바탕이 같아지는 조합을 막는다.
- 고른 칸은 `text` 글자에 600, 안 고른 칸은 `text-2`다. 굵기가 바뀌어 칸 폭이 늘면 스크립트가 알약을 다시 잰다.
- 쪽 안 거르기(세로 쌓기 `cherrie-stack` 바로 안)는 내용 폭이다. 줄 폭으로 늘어나지 않는다.
- 알약 바탕은 `control-selected`다. 밝은 테마에서는 흰색, 어두운 테마에서는 틀(`surface-sunken`)보다 밝은 `neutral-700`이라 어느 테마에서나 고른 칸이 틀과 갈린다.

## 행동

- 실제 `radio` 입력이라 방향키 이동·Tab 한 번 정지·폼 제출이 브라우저 그대로다.
- 바뀌면 `cherrie-segmented:change`(`detail.value`)가 오른다. 일반 `change`도 그대로 오른다.
- 명령형: `Cherrie.get(뿌리).value()`(고른 값, 없으면 `null`) · `Cherrie.get(뿌리).set(값)`. `set`은 이벤트를 내지 않는다.

## 움직임

- 알약이 고른 칸으로 미끄러진다: `duration-fast`, `ease-smooth-out`(transitions.dev의 탭 이동). 처음 자리는 움직임 없이 잡는다.

## 소비자가 주는 것

- 그룹 이름(`aria-label`)과 `name`·`value`.
- 시작 선택(`checked`). 늘 하나는 골라져 있어야 한다.
- 선택이 바뀌었을 때 화면이 할 일.

## 해야 할 것

- 칸 글자는 한두 낱말로 짧게 쓴다.
- 아이콘만 쓸 때는 `aria-label`을 단다.

```html
<div class="cherrie-segmented" data-cherrie="segmented" role="radiogroup" aria-label="보기">
  <span class="cherrie-segmented__thumb" data-cherrie-part="thumb" aria-hidden="true"></span>
  <label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="dd-sg-a" checked><span>목록</span></label>
  <label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="dd-sg-a"><span>보드</span></label>
  <label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="dd-sg-a"><span>달력</span></label>
</div>
```

## 하지 말 것

- 칸마다 내용 패널을 달지 않는다. 그건 `Tabs`다.
- 아무것도 고르지 않은 상태를 만들지 않는다.
- 알약을 `width`로 움직이는 코드를 더하지 않는다.

```html
<div class="cherrie-stack cherrie-stack--12" style="inline-size: min(100%, 280px)">
<div class="cherrie-segmented" data-cherrie="segmented" role="radiogroup" aria-label="보기">
  <span class="cherrie-segmented__thumb" data-cherrie-part="thumb" aria-hidden="true"></span>
  <label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="dd-sg-b" checked><span>개요</span></label>
  <label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="dd-sg-b"><span>멤버</span></label>
  <label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="dd-sg-b"><span>설정</span></label>
</div>
  <div class="cherrie-card"><div class="cherrie-card__body">프로젝트 개요 내용 …</div></div>
</div>
```

## 좁은 폭과 넘침

- 칸은 글자 폭 + 같은 좌우 여백이다. 같은 폭이 필요하면 `--block`(칸 폭이 같고 전체 폭)을 쓴다.
- 칸이 넘치면 마지막 칸 뒤에 여백이 생기고, 더 있는 쪽 끝이 24px 흐려진다(`data-overflow-start`·`data-overflow-end`, 코어 스크립트가 잰다). 고른 칸은 스크립트가 보이는 자리로 스크롤한다.
- 640px 미만에서 쪽 안 거르기(`cherrie-stack` 바로 안)가 넘치거나, 바로 다음 형제가 목록·표(`cherrie-datatable`·`cherrie-table-wrap`·`cherrie-list`·`cherrie-row-list`)이면 화면 끝까지 밀린 띠가 된다. 목록 바로 위라면 칸이 넘치지 않아도 띠다. 조건은 바로 다음 형제일 때만이다 — 합계 글처럼 다른 요소가 사이에 있으면 상자로 남으므로, 그런 글은 분할 선택 위에 둔다.
- 띠는 쪽 여백(`--cherrie-page-gutter`)만큼 음수 여백을 쓴다. 안쪽 시작 여백은 쪽 여백에서 칸 좌우 여백(`--_pad-x`, 기본 12px, `--sm` 8px)을 뺀 값이라, 칸 상자가 아니라 첫 칸 글자가 쪽 제목과 같은 선(16)에서 시작한다. 끝 여백은 흐림만큼(24px) 둔다. 띠가 된 줄은 좌우 테두리·모서리·위아래 선이 없다.
- 칸 좌우 여백을 줄이려면 칸에 `padding-inline`을 주지 말고 분할 선택 요소에 `--_pad-x`를 둔다(예: `#groups { --_pad-x: 6px }`). 칸 padding을 직접 바꾸면 띠 시작 여백 계산과 어긋나 첫 칸 글자가 쪽 여백선에서 벗어난다.
- 카드·대화상자·서랍·시트·팝오버·앱 틀 상세 안, 그리고 자신이나 조상에 `data-bleed="off"`를 단 줄은 밀리지 않는다. 제목 줄·도구 줄에 놓인 작은 분할 선택(차트/표, 목록/보드)은 세로 쌓기 바로 안이 아니라 상자 그대로다.
- 알약 자리(`--_x`·`--_w`)는 고른 칸의 실제 자리와 소수점 폭이다. 틀과 칸을 `ResizeObserver`로 보고, 칸이 다시 그려지거나 새로 들어오면 `MutationObserver`가 새 칸을 관찰에 넣고 다시 잰다. Pretendard가 늦게 들어오거나 「전체 1,192」처럼 건수 글자가 바뀌어도 알약이 고른 칸에 맞는다.

## 좁은 폭·손가락 화면

- 손가락 화면(`pointer: coarse`)과 640px 미만 화면에서 틀 높이는 기본·`--sm`·도구 줄 안 모두 44px다. 넓은 화면에서는 기본 40px, `--sm`과 도구 줄 안은 32px다.
- 누르는 칸은 97%(`scale-medium`)로 줄어든다. 움직임 줄이기 설정에서는 줄지 않고, 흰 알약도 미끄러지지 않고 바로 옮겨 간다.
- 칸 글자의 hover 색은 마우스가 있는 화면에만 생긴다.
- 고대비 모드(`forced-colors: active`)에서 고른 칸은 `SelectedItem` 윤곽, 포커스는 `Highlight` 윤곽이다.
