동작을 일으키는 단추. 주·키·보조·고스트·위험 다섯 변형과 세 크기, 아이콘 단추, 불러오는 중 상태가 있다.

## 언제 쓰나

- 저장·삭제·초대처럼 지금 무언가 일어나게 할 때 쓴다.
- 다른 화면이나 주소로 가는 일은 `a` 링크로 만든다. 단추 모양이 필요하면 같은 클래스를 입혀도 되지만 태그는 `a`로 둔다.
- 한 화면의 가장 중요한 동작은 `ui-btn--primary`(검정) 하나다. 나머지는 `ui-btn--secondary`, 덜 중요한 것은 `ui-btn--ghost`다.
- 상세 화면에 하나뿐인 결정적 동작(「결제하기」「가입하기」)은 `ui-btn--key`(체리)다. 키 단추가 있는 화면에는 `ui-btn--primary`를 함께 두지 않는다. 목록·설정처럼 단추가 되풀이되는 화면에는 쓰지 않는다.
- 되돌릴 수 없는 동작은 `ui-btn--danger`다.

## 마크업

```html
<button type="button" class="ui-btn ui-btn--primary">저장</button>

<button type="button" class="ui-btn ui-btn--key ui-btn--lg ui-btn--block">12,900원 결제하기</button>

<button type="button" class="ui-btn ui-btn--primary" aria-busy="true">
  <span class="ui-spinner" aria-hidden="true"></span>
  <span class="ui-btn__label">저장 중</span>
</button>

<button type="button" class="ui-btn ui-btn--secondary ui-btn--icon" aria-label="검색">
  <i class="ui-icon" data-icon="magnifying-glass"></i>
</button>
```

- 변형: `ui-btn--primary` · `ui-btn--key` · `ui-btn--secondary` · `ui-btn--ghost` · `ui-btn--danger`.
- 크기: `ui-btn--xs`(`control-xs`, 모서리 6·12px) · `ui-btn--sm`(`control-sm`) · 기본(밀도 역할 `control-h`: `compact` 32 · `regular`·`spacious` 40) · `ui-btn--lg`(`control-lg`). 카드·절 머리처럼 좁은 자리의 보조 동작은 `ui-btn--xs`다. 한 줄에 놓이는 조작 요소는 같은 크기를 쓴다(도구 막대는 `--sm`). 손가락으로 누르는 화면의 주 동작은 `ui-btn--lg`다.
- `ui-btn--icon`은 글자 없는 정사각 단추, `ui-btn--block`은 한 줄을 다 채우는 단추다.
- 단추 여럿은 `ui-btn-group`으로 묶는다. 간격은 `gap`이 준다.

## 소비자가 주는 것

- 단추 글자. 일어나는 일을 동사로 쓴다(「저장」「초대 보내기」).
- `type`. 폼 안에서는 `submit`·`button`을 분명히 적는다.
- 꺼짐은 `disabled`. 불러오는 중은 `aria-busy="true"`와 `ui-spinner`다. 불러오는 중인 단추는 다시 눌리지 않는다(CSS 가 포인터를, 코어 스크립트가 키보드·스크립트 클릭을 막는다). 작업이 끝나면 `aria-busy`를 지우는 일은 소비자 몫이다.
- 아이콘 단추의 이름은 `aria-label`로 준다.

## 해야 할 것

- 주 단추는 화면에 하나만 둔다. 키 단추는 그보다 드물게, 앱 전체에서 손꼽을 만큼만 쓴다.
- 확인 단추는 동작 이름을 반복한다. 삭제 대화상자의 단추는 「계정 삭제」다.
- 단추 안 아이콘은 `aria-hidden="true"`로 숨기고 글자가 이름을 맡게 한다.
- 꺼진 이유가 궁금할 만한 곳에는 옆에 도움말이나 툴팁을 둔다.
- 포커스 링을 그대로 둔다.

## 하지 말 것

- 「확인」「예」처럼 무슨 일인지 알 수 없는 글자를 쓰지 않는다.
- 꺼짐을 `opacity`로 흐리게 만들지 않는다. `disabled`가 `surface-sunken`·`text-disabled`와 옅은 `border` 테두리를 입힌다. 테두리가 남아 있어 회색 배지와 헷갈리지 않는다.
- 위험 단추를 주 단추처럼 화면 곳곳에 쓰지 않는다. 색은 한 번 눌러 보라는 경고다.
- 키 단추를 목록의 행마다 두거나 한 화면에 둘 이상 두지 않는다. 체리가 흔해지면 포인트가 사라진다.
- `div`나 `span`에 클릭을 달아 단추를 흉내 내지 않는다.
- 글자 없는 단추에 `aria-label`을 빼먹지 않는다.

## 좁은 폭·손가락 화면

- 보조 단추(`ui-btn--secondary`)의 테두리는 옅은 회색 `control-border`이고, 마우스를 올리면 한 단계 진한 `border-hover`가 된다. 누르거나 입력하는 요소(입력 칸·선택 상자·칩·토글·+N)는 모두 이 선 하나를 쓴다. 표·카드·목록처럼 묶기만 하는 상자는 `border`·`border-subtle`이다.
- 아이콘 단추 안 마지막에 건수 배지(`ui-badge--count`)를 넣으면 아이콘 오른쪽 위 모서리에 겹쳐 붙는다(`Badge` 참고).

- 손가락 화면(`pointer: coarse`)과 600px 미만 화면에서 글자가 있는 기본 단추와 `ui-btn--sm`은 모두 44px다. 마우스를 쓰는 좁은 화면에서도 같다. 작은 단추만 44px로 올라가 옆의 40px 기본 단추보다 커지던 것을 없앴다. 390px 화면의 주 동작은 `ui-btn--lg ui-btn--block`으로 한 줄을 채운다.
- 아이콘 단추(`ui-btn--icon`)의 기본 크기는 밀도 역할 `control-icon`(`compact` 32 · `regular`·`spacious` 40)이다. 표·목록 행 안에 놓인 단추·입력 칸은 행 안 조작 높이 `control-h-row`(28·32·32)를 따르므로 크기 변형을 적지 않는다.
- `ui-btn--icon`과 `ui-btn--xs`는 손가락 화면과 600px 미만 화면에서 보이는 크기는 그대로 두고, 투명한 `::after`로 누름 범위만 44×44px로 넓힌다. 새로고침·알림 같은 아이콘 단추가 여기에 든다. 이 단추를 서로 44px 보다 가깝게 붙이면 누름 범위가 겹치므로 `gap`을 `space-8` 이상 둔다.
- 누르는 동안 단추가 97%(`scale-medium`)로 줄어든다. 꺼진 단추와 불러오는 중인 단추는 줄지 않는다. 움직임 줄이기 설정에서는 줄지 않고 색만 바뀐다.
- hover 바탕은 마우스가 있는 화면에만 생긴다. 손가락으로 누른 뒤 hover 색이 남지 않는다. 누르는 동안의 색(`--pressed`)은 모든 변형이 hover 보다 한 단계 진하다.
- `aria-busy="true"`인 단추는 다시 눌리지 않는다. CSS 가 포인터를 막고, 코어 스크립트(00-core.js)가 키보드 Enter·Space 와 스크립트 클릭을 문서 캡처 단계에서 끊는다.
- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 `Highlight`로, 눌린 토글(`aria-pressed="true"`)을 `SelectedItem` 윤곽으로, 꺼진 단추를 `GrayText`로 그린다.
