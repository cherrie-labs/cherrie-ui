바로 적용되는 켜기·끄기. 누르는 즉시 결과가 반영되는 설정에 쓴다.

## 언제 쓰나

- 알림 받기, 다크 모드처럼 누르면 곧바로 적용되는 설정에 쓴다.

### 쓰지 않을 때

- 저장 단추를 눌러야 반영되는 폼 항목은 `Checkbox`를 쓴다.
- 여러 선택지 중 고르기는 `Radio`다.

## 마크업

```html
<label class="cherrie-switch">
  <input type="checkbox" role="switch" checked>
  <span class="cherrie-switch__track"></span>
  <span>새 댓글 알림 받기</span>
</label>
```

- 상태는 `checked` 속성이 정한다. 클래스를 바꾸지 않는다.
- 꺼진 상태는 `disabled`다. 손잡이와 선이 `border-strong` 쪽으로 바뀐다. 켜진 채 꺼지면 트랙이 `border-strong` 회색 면, 손잡이가 `surface`다. 켜진 트랙의 잉크(`check-fill`)를 남기지 않는다.

## 행동

- 스크립트는 없다. 체크박스 입력이 상태를 갖고 CSS가 모양을 따라간다.
- 꺼진 바탕은 `control-track`, 윤곽은 `check-border`(바탕 대비 3:1)다. 켜진 트랙은 `check-fill`, 켜진 손잡이는 `check-mark`다(잉크 짝). consumer 프리셋에서도 체리가 되지 않는다. 마우스를 올리면 켜진 트랙이 `check-fill` 86% 섞음이 된다.

## 움직임

- 손잡이 이동: `duration-medium`, `ease-bounce`.
- 바탕·테두리·손잡이 색: `duration-quick`, `ease-smooth-out`.

## 소비자가 주는 것

- 설정 이름 글자. 켜면 무슨 일이 일어나는지 알 수 있게 쓴다.
- `checked` 상태와 바꿀 때의 처리. 서버 저장이 실패하면 상태를 되돌리고 오류를 알린다.
- 못 바꾸는 이유가 있으면 옆에 도움말로 적는다.

## 해야 할 것

- 글자는 상태가 아니라 설정 이름이다(「알림 받기」). 켜짐·꺼짐은 트랙과 손잡이 위치가 말한다.
- 글자 어디를 눌러도 바뀌게 `label`로 감싼다.
- `role="switch"`를 단다. 화면 낭독기가 켜짐·꺼짐으로 읽는다.
- 즉시 적용됨을 사용자가 알 수 있게 필요하면 `Toast`로 결과를 알린다.

```html
<label class="cherrie-switch"><input type="checkbox" role="switch" checked><span class="cherrie-switch__track"></span><span>새 댓글 알림 받기</span></label>
```

## 하지 말 것

- 글자를 「켜기」「끄기」로 뒤집지 않는다. 지금 상태인지 누르면 될 상태인지 헷갈린다.
- 저장해야 반영되는 항목에 쓰지 않는다. 사용자는 이미 바뀐 줄 안다.
- 꺼짐을 `opacity`로 흐리지 않는다.
- 트랙 색만으로 상태를 말하지 않는다. 손잡이 위치가 함께 다르다.

```html
<label class="cherrie-switch"><input type="checkbox" role="switch"><span class="cherrie-switch__track"></span><span>알림 끄기</span></label>
```

## 좁은 폭·손가락 화면

- 트랙은 40×24px 이지만 누름 범위는 `label` 전체다. 390px 화면의 설정 목록에서는 줄 전체를 라벨로 감싼다.
- 트랙 테두리는 `check-border`(바탕과 3:1 이상)다. 움직임 줄이기 설정에서는 손잡이가 미끄러지지 않고 바로 옮겨 간다.
- 고대비 모드(`forced-colors: active`)에서 트랙 테두리는 `CanvasText`, 켜진 트랙은 `Highlight` 면이다. 손잡이는 꺼짐에서 `CanvasText`, 켜짐에서 `HighlightText`다.
