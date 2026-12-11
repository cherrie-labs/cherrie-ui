동작을 일으키는 단추. 주·키·보조·글자·아이콘 도구·위험 여섯 변형과 세 크기, 아이콘 단추, 불러오는 중 상태가 있다.

## 언제 쓰나

- 저장·삭제·초대처럼 지금 무언가 일어나게 할 때 쓴다.
- 한 화면의 가장 중요한 동작은 `cherrie-btn--primary`(검정) 하나다. 나머지는 `cherrie-btn--secondary`, 덜 중요한 것(취소·되돌리기·더 보기)은 글자 단추 `cherrie-btn--text`다.
- 아이콘만으로 뜻이 서는 도구 동작(닫기·더보기·복사·메뉴 열기)은 아이콘 도구 단추 `cherrie-btn--ghost`다. 글자를 넣지 않는다.
- 상세 화면에 하나뿐인 결정적 동작(「결제하기」「가입하기」)은 `cherrie-btn--key`(체리)다. 키 단추가 있는 화면에는 `cherrie-btn--primary`를 함께 두지 않는다.
- 되돌릴 수 없는 동작은 `cherrie-btn--danger`다.

### 쓰지 않을 때

- 목록·설정처럼 단추가 되풀이되는 화면에는 키 단추(`cherrie-btn--key`)를 쓰지 않는다.
- 다른 화면이나 주소로 가는 일은 `a` 링크로 만든다. 단추 모양이 필요하면 같은 클래스를 입혀도 되지만 태그는 `a`로 둔다.

## 마크업

```html
<button type="button" class="cherrie-btn cherrie-btn--primary">저장</button>

<button type="button" class="cherrie-btn cherrie-btn--key cherrie-btn--lg cherrie-btn--block">12,900원 결제하기</button>

<button type="button" class="cherrie-btn cherrie-btn--primary" aria-busy="true">
  <span class="cherrie-spinner" aria-hidden="true"></span>
  <span class="cherrie-btn__label">저장 중</span>
</button>

<button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--icon" aria-label="검색">
  <i class="cherrie-icon" data-icon="magnifying-glass"></i>
</button>

<!-- 단추 줄: 글자 단추(취소) + 주 단추(저장) -->
<div class="cherrie-cluster cherrie-cluster--16">
  <button type="button" class="cherrie-btn cherrie-btn--text">취소</button>
  <button type="submit" class="cherrie-btn cherrie-btn--primary">저장</button>
</div>

<!-- 아이콘 도구 단추 -->
<button type="button" class="cherrie-btn cherrie-btn--ghost" aria-label="더보기">
  <i class="cherrie-icon" data-icon="dots-three-vertical"></i>
</button>
```

- 변형: `cherrie-btn--primary` · `cherrie-btn--key` · `cherrie-btn--secondary` · `cherrie-btn--text` · `cherrie-btn--ghost` · `cherrie-btn--danger`. 변형 클래스가 없는 단추(React는 `variant` 없는 `<Button>`)는 `cherrie-btn--secondary`와 같은 모양이다.
- 크기: `cherrie-btn--xs`(`control-xs`, 모서리 6·12px) · `cherrie-btn--sm`(`control-sm`) · 기본(밀도 역할 `control-h`: `compact` 32 · `regular`·`spacious` 40) · `cherrie-btn--lg`(`control-lg`). 카드·절 머리처럼 좁은 자리의 보조 동작은 `cherrie-btn--xs`다. 한 줄에 놓이는 조작 요소는 같은 크기를 쓴다(도구 막대는 `--sm`). 손가락으로 누르는 화면의 주 동작은 `cherrie-btn--lg`다.
- `cherrie-btn--icon`은 글자 없는 정사각 단추, `cherrie-btn--block`은 한 줄을 다 채우는 단추다.
- `cherrie-btn--pill`은 모서리를 다 둥글린(`radius-full`) 알약 단추다. 위 막대 오른쪽 끝의 주 동작 하나(문서 사이트의 「시작하기」)처럼 줄에서 하나만 도드라져야 할 때 `cherrie-btn--primary`와 함께 쓴다. 한 화면에 알약 단추를 여럿 두지 않는다.
- 글자 단추 `cherrie-btn--text`는 좌우 여백·바탕·테두리가 없다. 높이는 다른 단추와 같은 `--_h`(기본 `control-h`, 크기 변형이면 그 높이)라 한 줄에 놓으면 세로 가운데가 맞는다. 글자의 왼쪽 끝이 단추의 왼쪽 끝이어서, 위 문단·입력 칸과 같은 시작선에 선다. `--sm`·`--xs`와 함께 써도 좌우 여백은 0이다. 아이콘을 앞에 둘 수 있다(「＋ 줄 더하기」).
- 글자 단추의 hover는 밑줄이다(1px, 글자 아래 3px). 글자색은 바꾸지 않는다. `accent`가 본문 글자색과 같은 검정이라 색으로는 hover가 보이지 않기 때문이다. 포커스 윤곽은 다른 단추와 같은 2px `focus-ring`이고, 여백이 없으니 글자 상자 둘레에 붙어 그려진다.
- 아이콘 도구 단추 `cherrie-btn--ghost`는 바탕·테두리 없는 정사각 단추다. 크기는 밀도 역할 `control-icon`(크기 변형이면 그 높이)이고, 마우스를 올리면 `surface-hover` 면이, 누르면 `surface-pressed` 면이 생긴다. 2026-12-07 전에 쓰던 `cherrie-btn--ghost cherrie-btn--icon`은 그대로 같은 모양이다.
- 부품의 단추 묶음에서는 글자 단추 옆의 가로 간격(`column-gap`)이 16px다. 글자 단추끼리 붙어도, 글자 단추가 상자 단추 옆에 붙어도 같다. 여백이 없어 묶음 간격 4·8px만으로는 두 낱말이 한 덩어리로 읽히고, 글자가 상자 단추에 붙어 보이기 때문이다. `margin`이 아니라 간격을 바꾸므로 줄이 감겨도 둘째 줄 첫 단추가 시작선에 선다. 이 규칙이 걸리는 묶음은 `cherrie-btn-group`, `Card`·`Dialog`·`Drawer`·`Popover`·`HoverCard` 바닥, `FormLayout`·`Alert`·`Banner`·`Section`·`Heading`·`List`·`EmptyState`·`InlineConfirm`·`FilterBar`·`Timer` 단추 줄, `MobileNav` 바닥, `DataTable` 일괄 동작, `DateInput` 빠른 고르기다. 이름을 적은 묶음에만 걸어, 다른 부품이 정한 간격(`Calendar` 머리 24 등)과 제품 상자의 다른 자식 사이 간격은 바꾸지 않는다.
- `TopNav`·`AppShell` 머리 막대의 동작 묶음은 간격 4에 글자 단추 옆 `margin` 12를 더해 16px로 벌린다.
- 배치 부품(`cherrie-cluster`·`cherrie-grid`)과 제품이 만든 상자는 간격을 바꾸지 않는다. 글자 단추가 든 단추 줄은 `cherrie-cluster cherrie-cluster--16`으로 묶어, 부품 바닥과 같은 16px를 준다. 블록 상자처럼 간격이 없는 부모에 단추를 늘어놓지 않는다.
- 줄 맨 앞에 놓인 바탕 없는 단추(아이콘 도구 단추 `cherrie-btn--ghost`, 변형 없는 `cherrie-btn--icon`)는 아이콘이 단추 가장자리에서 (단추 폭 − 아이콘 폭) ÷ 2만큼 들어가 있다(`regular` 40px 단추의 16px 아이콘이면 12px). 보이는 시작은 아이콘의 왼쪽 끝이므로, 그 단추에 `cherrie-flush-start`를 달아 아이콘을 위 문단과 같은 시작선에 세운다. 단추가 그 차이를 `--_flush`(바탕·테두리 있는 단추는 0)로 알려 주고 `cherrie-flush-start`가 그만큼 음수 `margin-inline-start`를 준다. 줄 끝에 놓인 단추는 같은 값을 `margin-inline-end`로 쓴다(`TopNav` 막대 끝). 부품이 자리를 아는 경우는 부품이 건다: `Composer` 도구 줄의 첫 단추, 좁은 `List` 행에서 본문 아래 줄로 내려간 첫 동작 단추, `TopNav`·`AppShell`의 메뉴 단추. 단추가 상자를 채우는 묶음(`Toolbar`·`ToggleGroup`·단추 묶음·쪽 넘김)의 첫 단추에는 달지 않는다 — 단추 면이 곧 묶음의 가장자리다. 단추 줄에서는 아이콘 도구 단추를 상자 단추 뒤에 둔다.
- `tools/capture/capture.mjs`가 밝음 1200·390px의 모든 화면에서 이 규칙을 잰다(`auditIconStart`, 실패 이름 `icon-start`). 바탕 없는 단추가 줄 맨 앞에 있고 아이콘·글자의 왼쪽 끝이 줄 시작선보다 0.5px 넘게 들어가 있으면 실패다.
- 단추 여럿은 `cherrie-btn-group`으로 묶는다. 간격은 `gap`이 준다.

## 소비자가 주는 것

- 단추 글자. 일어나는 일을 동사로 쓴다(「저장」「초대 보내기」).
- `type`. 폼 안에서는 `submit`·`button`을 분명히 적는다.
- 꺼짐은 `disabled`. 불러오는 중은 `aria-busy="true"`와 `cherrie-spinner`다. 불러오는 중인 단추는 다시 눌리지 않는다(CSS 가 포인터를, 코어 스크립트가 키보드·스크립트 클릭을 막는다). 작업이 끝나면 `aria-busy`를 지우는 일은 소비자 몫이다.
- 아이콘 단추의 이름은 `aria-label`로 준다.

## 해야 할 것

- 확인 단추는 동작 이름을 반복한다. 삭제 대화상자의 단추는 「계정 삭제」다.
- 주 단추는 화면에 하나만 둔다. 키 단추는 그보다 드물게, 앱 전체에서 손꼽을 만큼만 쓴다.
- 단추 안 아이콘은 `aria-hidden="true"`로 숨기고 글자가 이름을 맡게 한다.
- 꺼진 이유가 궁금할 만한 곳에는 옆에 도움말이나 툴팁을 둔다.
- 포커스 링을 그대로 둔다.

```html
<div class="cherrie-cluster cherrie-cluster--16">
  <button type="button" class="cherrie-btn cherrie-btn--text">취소</button>
  <button type="button" class="cherrie-btn cherrie-btn--danger">계정 삭제</button>
</div>
```

## 하지 말 것

- 「확인」「예」처럼 무슨 일인지 알 수 없는 글자를 쓰지 않는다.
- 꺼짐을 `opacity`로 흐리게 만들지 않는다. 바탕·테두리가 있는 단추(주·키·보조·위험)는 `disabled`가 `surface-sunken`·`text-disabled`와 옅은 `border` 테두리를 입힌다. 테두리가 남아 있어 회색 배지와 헷갈리지 않는다. 글자 단추와 아이콘 도구 단추는 꺼져도 면과 테두리가 생기지 않고 글자색만 `text-disabled`가 된다. 켜졌을 때와 같은 모양에서 색만 흐려진다.
- 글자 단추에 바탕이나 좌우 여백을 따로 주지 않는다. 여백이 필요하면 보조 단추를 쓴다.
- 아이콘 도구 단추(`cherrie-btn--ghost`)에 글자를 넣지 않는다. 정사각이라 글자가 넘친다. 2026-12-07 전에 쓰던 글자 든 `ghost`는 `cherrie-btn--text`로 바꾼다.
- 위험 단추를 주 단추처럼 화면 곳곳에 쓰지 않는다. 색은 한 번 눌러 보라는 경고다.
- 키 단추를 목록의 행마다 두거나 한 화면에 둘 이상 두지 않는다. 체리가 흔해지면 포인트가 사라진다.
- `div`나 `span`에 클릭을 달아 단추를 흉내 내지 않는다.
- 글자 없는 단추에 `aria-label`을 빼먹지 않는다.

```html
<div class="cherrie-cluster cherrie-cluster--16">
  <button type="button" class="cherrie-btn cherrie-btn--text">아니요</button>
  <button type="button" class="cherrie-btn cherrie-btn--danger">확인</button>
</div>
```

## 좁은 폭·손가락 화면

- 보조 단추(`cherrie-btn--secondary`)의 테두리는 옅은 회색 `control-border`이고, 마우스를 올리면 한 단계 진한 `border-hover`가 된다. 누르거나 입력하는 요소(입력 칸·선택 상자·칩·토글·+N)는 모두 이 선 하나를 쓴다. 표·카드·목록처럼 묶기만 하는 상자는 `border`·`border-subtle`이다.
- 아이콘 단추 안 마지막에 건수 배지(`cherrie-badge--count`)를 넣으면 아이콘 오른쪽 위 모서리에 겹쳐 붙는다(`Badge` 참고).

- 손가락 화면(`pointer: coarse`)과 640px 미만 화면에서 글자가 있는 기본 단추와 `cherrie-btn--sm`은 모두 44px다. 마우스를 쓰는 좁은 화면에서도 같다. 작은 단추만 44px로 올라가 옆의 40px 기본 단추보다 커지던 것을 없앴다. 390px 화면의 주 동작은 `cherrie-btn--lg cherrie-btn--block`으로 한 줄을 채운다.
- 아이콘 단추(`cherrie-btn--icon`)의 기본 크기는 밀도 역할 `control-icon`(`compact` 32 · `regular`·`spacious` 40)이다. 표·목록 행 안에 놓인 단추·입력 칸은 행 안 조작 높이 `control-h-row`(28·32·32)를 따르므로 크기 변형을 적지 않는다.
- `cherrie-btn--icon`·`cherrie-btn--ghost`·`cherrie-btn--text`·`cherrie-btn--xs`는 손가락 화면과 640px 미만 화면에서 보이는 크기는 그대로 두고, 투명한 `::after`로 누름 범위만 44×44px로 넓힌다. 글자 단추는 높이만 44px 이상으로 넓히고 폭은 글자 폭 그대로다. 옆으로 넓히면 「취소」처럼 짧은 글자 단추의 누름 범위가 간격 8px를 넘어 옆 단추를 덮기 때문이다. 새로고침·알림 같은 아이콘 단추가 여기에 든다. 아이콘 단추·아이콘 도구 단추·`xs` 단추를 서로 44px 보다 가깝게 붙이면 누름 범위가 겹치므로 `gap`을 `space-8` 이상 둔다.
- 누르는 동안 단추가 97%(`scale-medium`)로 줄어든다. 꺼진 단추와 불러오는 중인 단추는 줄지 않는다. 움직임 줄이기 설정에서는 줄지 않고 색만 바뀐다.
- hover 바탕은 마우스가 있는 화면에만 생긴다. 손가락으로 누른 뒤 hover 색이 남지 않는다. 누르는 동안의 색(`--pressed`)은 모든 변형이 hover 보다 한 단계 진하다.
- `aria-busy="true"`인 단추는 다시 눌리지 않는다. CSS 가 포인터를 막고, 코어 스크립트(`00-core.js`)가 키보드 Enter·Space 와 스크립트 클릭을 문서 캡처 단계에서 끊는다.
- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 `Highlight`로, 눌린 토글(`aria-pressed="true"`)을 `SelectedItem` 윤곽으로, 꺼진 단추를 `GrayText`로 그린다.
