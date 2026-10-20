휴대폰 아래에서 올라오는 시트이며, 손잡이로 높이 단계를 바꾸고 끌어 내려 닫는다.

## 언제 쓰나

- 휴대폰에서 공유·선택·필터처럼 짧은 작업을 화면 위에 올릴 때 쓴다.
- `Drawer`의 아래 변형과의 차이: Drawer는 고정 높이의 패널이다. BottomSheet는 손잡이를 끌어 절반(`half`)과 거의 전체(`full`) 사이를 오가고, 끌어 내려 닫을 수 있다. 끌기가 필요 없으면 Drawer가 가볍다.
- 한 번 확인하는 질문은 `Dialog`다.

## 마크업

```html
<button class="ui-btn ui-btn--primary" data-ui-open="sheet">공유하기</button>
<dialog class="ui-bottom-sheet" id="sheet" data-ui="bottom-sheet" data-snap="half" aria-labelledby="sheet-t">
  <section class="ui-bottom-sheet__panel">
    <button class="ui-bottom-sheet__grabber"></button>
    <div class="ui-bottom-sheet__head"><h2 class="ui-bottom-sheet__title" id="sheet-t">공유하기</h2>
      <button class="ui-bottom-sheet__close" aria-label="닫기" data-ui-close><i class="ui-icon" data-icon="x"></i></button></div>
    <div class="ui-bottom-sheet__body">…</div>
  </section>
</dialog>
```

- `ui-bottom-sheet--adaptive`를 달면 폭 768px(`bp-md`) 이상에서 가운데 Dialog처럼 보이고 끌기와 손잡이가 사라진다.
- 동작 단추는 본문 안에 둔다. 절반 높이에서는 시트 아래쪽이 화면 밖에 걸쳐 있다.

## 행동

- 단계는 `data-snap="half|full"`. 손잡이를 누르거나 ↑↓를 누르면 바뀌고 `ui-bottom-sheet:snap`이 올라온다.
- 손잡이·머리를 끌 수 있다(pointer 이벤트). 끌기 중에는 transition이 꺼진다. 놓을 때 자리와 속도(200ms 뒤 예상 자리)로 전체·절반·닫힘 중 가까운 곳을 고른다. 전체에서는 한 번 내려서 곧바로 닫히지 않는다.
- 본문이 맨 위(`scrollTop` 0)일 때만 본문에서 시작한 끌기가 시트를 움직인다. 아래로 끌면 시트가 내려가고, 절반일 때 위로 끌면 전체가 된다. 스크롤이 내려가 있으면 본문이 스크롤된다.
- 막을 누르거나 Esc로 닫는다(`data-dismissible="false"`면 닫히지 않는다). 시트는 `<dialog>`이고 `showModal()`로 열려 뒤 문서는 브라우저가 비활성으로 두며, 닫으면 연 요소로 포커스가 돌아온다. 이름(`aria-labelledby`)은 `<dialog>`에 단다. 아래 여백은 `env(safe-area-inset-bottom)`을 더한다.
- 명령형: `Armatura.bottomSheet.open(el)`, `close(el)`, `snap(el, "full")`.

## 움직임

열림은 `duration-slow`, 아래에서 올라오며 `blur-small`, `ease-smooth-out`. 닫힘은 `duration-medium`. 단계 전환은 `duration-medium`이다. `--adaptive`의 데스크톱 모양은 Dialog와 같다(열림 `duration-fast`·`scale-large`, 닫힘 `duration-quick`).

## 소비자가 주는 것

제목과 본문, 시작 단계.

## 해야 할 것

- 끌기를 못 하는 사용자를 위해 닫기 단추를 둔다.
- 긴 목록은 본문에서 스크롤되게 둔다.

## 하지 말 것

- 시트 위에 시트를 쌓지 않는다.
- 본문 안 가로 스크롤 영역을 `data-no-drag` 없이 두지 않는다. 시트 끌기와 겹친다.
