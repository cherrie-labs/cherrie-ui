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
- 크기: `ui-btn--xs`(`control-xs`, 모서리 6·12px) · `ui-btn--sm`(`control-sm`) · 기본(`control-md`) · `ui-btn--lg`(`control-lg`). 카드·절 머리처럼 좁은 자리의 보조 동작은 `ui-btn--xs`다. 한 줄에 놓이는 조작 요소는 같은 크기를 쓴다(도구 막대는 `--sm`). 손가락으로 누르는 화면의 주 동작은 `ui-btn--lg`다.
- `ui-btn--icon`은 글자 없는 정사각 단추, `ui-btn--block`은 한 줄을 다 채우는 단추다.
- 단추 여럿은 `ui-btn-group`으로 묶는다. 간격은 `gap`이 준다.

## 소비자가 주는 것

- 단추 글자. 일어나는 일을 동사로 쓴다(「저장」「초대 보내기」).
- `type`. 폼 안에서는 `submit`·`button`을 분명히 적는다.
- 꺼짐은 `disabled`. 불러오는 중은 `aria-busy="true"`와 `ui-spinner`다. 불러오는 중에도 다시 눌리지 않게 막는 일은 소비자 몫이다.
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
