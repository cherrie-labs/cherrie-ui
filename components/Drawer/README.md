화면 오른쪽(기본)·왼쪽·아래에서 들어오는 패널이며, 아래 변형은 휴대폰 시트가 된다.

## 언제 쓰나

- 지금 화면을 두고 대상의 자세한 정보나 긴 폼을 옆에서 다룰 때 쓴다: 상세 보기, 설정.
- 짧은 확인과 결정은 `Dialog`다. 단추 옆 작은 설정은 `Popover`다.

## 마크업

```html
<button class="ui-btn" data-ui-open="dr1">설정 열기</button>

<dialog class="ui-overlay ui-overlay--drawer" id="dr1" data-ui="drawer" aria-labelledby="dr1-t">
  <section class="ui-drawer">
    <div class="ui-drawer__head">
      <h2 class="ui-drawer__title" id="dr1-t">프로젝트 설정</h2>
      <button class="ui-drawer__close" data-ui-close aria-label="닫기"><svg …/></button>
    </div>
    <div class="ui-drawer__body">…</div>
    <div class="ui-drawer__foot">…</div>
  </section>
</dialog>
```

- 변형: `ui-drawer--left`, `ui-drawer--bottom`. 폭은 `--_w`(기본 480px)로 바꾼다. 480px 이하에서는 전체 폭이다.
- 부분: `__head`, `__title`, `__close`, `__body`(세로 스크롤), `__foot`.

## 행동

- 여는 단추 `data-ui-open="id"`, 닫는 단추 `data-ui-close`. 막을 누르거나 Esc를 눌러도 닫힌다.
- 막은 `<dialog>`이고 `showModal()`로 열린다. 이름(`aria-labelledby`·`aria-label`)은 `<dialog>`에 단다.
- 열리면 본문의 첫 조작 요소(`data-autofocus`가 있으면 그것)로 포커스가 간다. 뒤 문서는 브라우저가 비활성으로 만든다. 닫히면 연 요소로 돌아온다.
- 열린 동안 뒤 화면 스크롤이 막힌다(CSS `html:has(dialog:modal)`).
- 서랍 위에 서랍은 최대 3단이다. 아래 단은 흐려지고 브라우저가 비활성으로 두며, 위 단이 닫히면 돌아온다.
- 명령형: `Armatura.drawer.open(id)`, `Armatura.drawer.close(id)`.

## 움직임

- 열림 `duration-slow`, 패널 폭만큼 옆에서(translate 100%), `blur-small`, `ease-smooth-out`. 막은 투명도로 나타난다.
- 닫힘 `duration-medium`.

## 소비자가 주는 것

- 제목, 본문, 발의 단추. 저장하지 않은 입력이 있을 때 닫을지는 제품이 정한다.

## 해야 할 것

- 저장은 발 오른쪽 맨 끝의 주 단추로 둔다.
- 서랍 위에 서랍을 열 단추는 아래 서랍 안에 둔다. 상세에서 관련 항목(연결된 결정·근거)을 따라갈 때 쓴다.
- 쌓이면 아래 단은 위에 쌓인 단 수만큼 24px씩 왼쪽으로 밀려 가장자리가 보이고 흐려진다. 막은 한 번만 깔린다.
- 둘째 단부터 머리 왼쪽에 「← 아래 단 제목」(`ui-drawer__back`)이 저절로 생긴다. 누르거나 Esc를 누르면 맨 위 단만 닫히고, 포커스는 그 단을 연 요소로 돌아간다.

## 하지 말 것

- 4단 이상 쌓지 않는다.
- 머리 높이를 바꾸지 않는다. 서랍 머리는 상단 막대와 같은 56px라 화면의 가로선이 이어진다.
- 한 화면에서 끝나는 짧은 확인을 서랍에 담지 않는다.
- 서랍 위에 `Dialog`를 겹치지 않는다.
