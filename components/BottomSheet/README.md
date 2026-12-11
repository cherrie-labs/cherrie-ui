휴대폰 아래에서 올라오는 시트이며, 손잡이로 높이 단계를 바꾸고 끌어 내려 닫는다.

## 언제 쓰나

- 휴대폰에서 공유·선택·필터처럼 짧은 작업을 화면 위에 올릴 때 쓴다.

### 쓰지 않을 때

- `Drawer`의 아래 변형과의 차이: Drawer는 고정 높이의 패널이다. BottomSheet는 손잡이를 끌어 절반(`half`)과 거의 전체(`full`) 사이를 오가고, 끌어 내려 닫을 수 있다. 끌기가 필요 없으면 Drawer가 가볍다.
- 한 번 확인하는 질문은 `Dialog`다.

## 마크업

```html
<button class="cherrie-btn cherrie-btn--primary" data-cherrie-open="sheet">공유하기</button>
<dialog class="cherrie-bottom-sheet" id="sheet" data-cherrie="bottom-sheet" data-snap="half" aria-labelledby="sheet-t">
  <section class="cherrie-bottom-sheet__panel" data-cherrie-part="panel">
    <button class="cherrie-bottom-sheet__grabber" data-cherrie-part="grabber"></button>
    <div class="cherrie-bottom-sheet__head" data-cherrie-part="head"><h2 class="cherrie-bottom-sheet__title" id="sheet-t">공유하기</h2>
      <button class="cherrie-bottom-sheet__close" data-cherrie-part="close" aria-label="닫기" data-cherrie-close><i class="cherrie-icon" data-icon="x"></i></button></div>
    <div class="cherrie-bottom-sheet__body" data-cherrie-part="body">…</div>
  </section>
</dialog>
```

- `cherrie-bottom-sheet--adaptive`를 달면 폭 768px(`bp-md`) 이상에서 가운데 Dialog처럼 보이고 끌기와 손잡이가 사라진다.
- 동작 단추는 본문 안에 둔다. 절반 높이에서는 시트 아래쪽이 화면 밖에 걸쳐 있다.

## 행동

- 단계는 `data-snap="half|full"`. 손잡이를 누르거나 ↑↓를 누르면 바뀌고 `cherrie-bottom-sheet:snap`이 올라온다. React에서는 뿌리에 `data-snap`을 쓰지 않는다(작성자 prop이 바뀐 단계를 덮는다). 처음 단계는 `defaultSnap`, 부모가 쥐려면 `snap`과 `onSnapChange`를 준다.
- 손잡이·머리를 끌 수 있다(pointer 이벤트). 끌기 중에는 transition이 꺼진다. 놓을 때 자리와 속도(200ms 뒤 예상 자리)로 전체·절반·닫힘 중 가까운 곳을 고른다. 전체에서는 한 번 내려서 곧바로 닫히지 않는다.
- 본문이 맨 위(`scrollTop` 0)일 때만 본문에서 시작한 끌기가 시트를 움직인다. 아래로 끌면 시트가 내려가고, 절반일 때 위로 끌면 전체가 된다. 스크롤이 내려가 있으면 본문이 스크롤된다. 입력 칸(`input`·`textarea`·`select`·`contenteditable`)과 `data-no-drag`를 단 요소에서는 끌기를 시작하지 않는다.
- 막을 누르거나 Esc로 닫는다(`data-dismissible="false"`면 닫히지 않는다). 시트는 `<dialog>`이고 `showModal()`로 열려 뒤 문서는 브라우저가 비활성으로 두며, 닫으면 연 요소로 포커스가 돌아온다. 이름(`aria-labelledby`)은 `<dialog>`에 단다. 본문에 조작 요소가 없어 패널(`__panel`) 자체가 포커스를 받을 때는 윤곽을 그리지 않는다. 아래 여백은 `env(safe-area-inset-bottom)`을 더한다.
- 명령형: `Cherrie.get(시트).open()`, `close()`, `snap("full")`. 인자 없는 `snap()`은 지금 단계를 돌려주고, `isOpen()`은 열림 여부를 돌려준다.

## 움직임

열림은 `duration-slow`, 아래에서 올라오며 `blur-small`, `ease-smooth-out`. 닫힘은 `duration-medium`. 단계 전환은 `duration-medium`이다. `--adaptive`의 데스크톱 모양은 Dialog와 같다(열림 `duration-fast`·`scale-large`, 닫힘 `duration-quick`).

## 소비자가 주는 것

제목과 본문, 시작 단계.

## 해야 할 것

- 끌기를 못 하는 사용자를 위해 닫기 단추를 둔다.
- 긴 목록은 본문에서 스크롤되게 둔다.

```html
<section class="cherrie-bottom-sheet__panel" data-cherrie-part="panel" aria-label="공유하기">
  <div class="cherrie-bottom-sheet__head" data-cherrie-part="head">
    <h2 class="cherrie-bottom-sheet__title">공유하기</h2>
    <button type="button" class="cherrie-bottom-sheet__close" data-cherrie-part="close" aria-label="닫기"><i class="cherrie-icon" data-icon="x"></i></button>
  </div>
  <div class="cherrie-bottom-sheet__body" data-cherrie-part="body">링크 복사 · 메일 · 메시지</div>
</section>
```

## 하지 말 것

- 시트 위에 시트를 쌓지 않는다.
- 본문 안 가로 스크롤 영역을 `data-no-drag` 없이 두지 않는다. 시트 끌기와 겹친다.

```html
<div class="cherrie-stack cherrie-stack--8">
  <section class="cherrie-bottom-sheet__panel" data-cherrie-part="panel" aria-label="공유하기">
    <div class="cherrie-bottom-sheet__head" data-cherrie-part="head"><h2 class="cherrie-bottom-sheet__title">공유하기</h2></div>
  </section>
  <section class="cherrie-bottom-sheet__panel" data-cherrie-part="panel" aria-label="받는 사람 고르기">
    <div class="cherrie-bottom-sheet__head" data-cherrie-part="head"><h2 class="cherrie-bottom-sheet__title">받는 사람 고르기</h2></div>
  </section>
</div>
```

## 좁은 폭과 넘침

- 합계·주 동작처럼 늘 보여야 하는 것은 패널의 마지막 자식 `cherrie-bottom-sheet__foot`에 둔다. 본문(`__body`)만 스크롤하고 바닥은 고정된다. 바닥은 위 구분선, 안쪽 여백 16px, 화면 아래 안전 영역 여백을 갖고, 안의 단추는 높이 `control-lg`(48px)다. 시트가 화면 밖에 걸친 만큼(`--_y`)은 바닥이 아래 여백으로 맡아 단추가 화면 안에 보인다.

  ```html
  <section class="cherrie-bottom-sheet__panel" data-cherrie-part="panel" aria-labelledby="t">
    <button class="cherrie-bottom-sheet__grabber" data-cherrie-part="grabber" aria-label="시트 높이 바꾸기"></button>
    <div class="cherrie-bottom-sheet__head" data-cherrie-part="head">…</div>
    <div class="cherrie-bottom-sheet__body cherrie-stack cherrie-stack--24" data-cherrie-part="body">옵션·수량…</div>
    <div class="cherrie-bottom-sheet__foot">
      <div class="cherrie-cluster">합계 <strong>32,000원</strong></div>
      <button class="cherrie-btn cherrie-btn--primary cherrie-btn--block">장바구니에 담기</button>
    </div>
  </section>
  ```
- 본문에 `cherrie-stack`을 같이 붙여도 자식이 눌리지 않는다(Stack 의 자식은 줄어들지 않는다). 넘치면 본문이 스크롤한다.
