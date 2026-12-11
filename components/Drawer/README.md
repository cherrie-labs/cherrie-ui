화면 오른쪽(기본)·왼쪽·아래에서 들어오는 패널이며, 아래 변형은 휴대폰 시트가 된다.

## 언제 쓰나

- 지금 화면을 두고 대상의 자세한 정보나 긴 폼을 옆에서 다룰 때 쓴다: 상세 보기, 설정.

### 쓰지 않을 때

- 짧은 확인과 결정은 `Dialog`다. 단추 옆 작은 설정은 `Popover`다.

## 마크업

```html
<button class="cherrie-btn" data-cherrie-open="dr1">설정 열기</button>

<dialog class="cherrie-overlay cherrie-overlay--drawer" id="dr1" data-cherrie="drawer" aria-labelledby="dr1-t">
  <section class="cherrie-drawer" data-cherrie-part="panel">
    <div class="cherrie-drawer__head">
      <h2 class="cherrie-drawer__title" id="dr1-t">프로젝트 설정</h2>
      <button class="cherrie-drawer__close" data-cherrie-close aria-label="닫기"><svg …/></button>
    </div>
    <div class="cherrie-drawer__body" data-cherrie-part="body">…</div>
    <div class="cherrie-drawer__foot">…</div>
  </section>
</dialog>
```

- 변형: `cherrie-drawer--left`, `cherrie-drawer--bottom`. 폭은 `--_w`(기본 480px)로 바꾼다. 480px 미만에서는 전체 폭이다.
- 부분: `__head`, `__title`, `__close`, `__body`(세로 스크롤), `__foot`.
- 제목은 한 줄 말줄임이라 머리 높이가 늘 `--cherrie-bar`(56px)다. 상단 막대와 선이 어긋나지 않는다. 제목에 다 들어가지 않는 이름(긴 이슈 제목)은 몸 첫 줄에 전체를 다시 쓴다. 전체 글을 `title` 말풍선에만 두지 않는다.
- 서랍도 `form`으로 감쌀 수 있다(`.cherrie-drawer > form`은 `display: contents`).
- 서랍 몸 안의 `cherrie-heading--3`은 14px로 내려가 서랍 제목(16px)보다 커지지 않는다.

## 행동

- 여는 단추 `data-cherrie-open="id"`, 닫는 단추 `data-cherrie-close`. 막을 누르거나 Esc를 눌러도 닫힌다.
- 막은 `<dialog>`이고 `showModal()`로 열린다. 이름(`aria-labelledby`·`aria-label`)은 `<dialog>`에 단다. 뒤 문서는 브라우저가 비활성으로 만들고, 닫히면 연 요소로 포커스가 돌아온다.
- 열리면 `data-autofocus`(또는 `autofocus`)가 달린 요소로 포커스가 간다. 없으면 패널(`cherrie-drawer`, `tabindex="-1"`) 자체가 포커스를 받고(`preventScroll`, 패널에는 윤곽을 그리지 않는다), 본문(`__body`)은 늘 맨 위(`scrollTop = 0`)에서 시작한다. 본문 아래쪽 조작부로 포커스를 보내 본문이 스크롤된 채 열리거나 그 단추에 포커스 윤곽이 남지 않게 하기 위해서다. Tab 한 번이면 머리의 닫기 단추부터 차례로 간다.
- 열자마자 입력을 받아야 하는 서랍(편집 폼)은 첫 입력 칸에 `data-autofocus`를 단다.
- 열린 동안 뒤 화면 스크롤이 막힌다(CSS `html:has(dialog:modal)`).
- 서랍 위에 서랍은 최대 3단이다. 아래 단은 흐려지고 브라우저가 비활성으로 두며, 위 단이 닫히면 돌아온다.
- 명령형: `Cherrie.get(id).open()`, `Cherrie.get(id).close()`.
- 손가락 화면(`pointer: coarse`)과 640px 미만 폭에서 닫기 단추(`cherrie-drawer__close`)는 보이는 크기(`control-sm`)를 그대로 두고 `::after`로 누름 범위만 44 × 44px 로 넓힌다(`Button` 아이콘 단추와 같은 방법).

## 움직임

- 열림 `duration-slow`, 패널 폭만큼 옆에서(translate 100%), `blur-small`, `ease-smooth-out`. 막은 투명도로 나타난다.
- 닫힘 `duration-medium`.

## 소비자가 주는 것

- 제목, 본문, 발의 단추. 저장하지 않은 입력이 있을 때 닫을지는 제품이 정한다.

## 해야 할 것

- 저장은 발 오른쪽 맨 끝의 주 단추로 둔다.
- 서랍 위에 서랍을 열 단추는 아래 서랍 안에 둔다. 상세에서 관련 항목(연결된 결정·근거)을 따라갈 때 쓴다.
- 쌓이면 아래 단은 위에 쌓인 단 수만큼 24px씩 왼쪽으로 밀려 가장자리가 보이고 흐려진다. 막은 한 번만 깔린다.
- 둘째 단부터 머리 왼쪽에 「← 아래 단 제목」(`cherrie-drawer__back`)이 저절로 생긴다. 누르거나 Esc를 누르면 맨 위 단만 닫히고, 포커스는 그 단을 연 요소로 돌아간다.

```html
<section class="cherrie-drawer" data-cherrie-part="panel" role="dialog" aria-label="프로젝트 설정" style="--_w: 280px">
  <div class="cherrie-drawer__head"><h2 class="cherrie-drawer__title">프로젝트 설정</h2></div>
  <div class="cherrie-drawer__body" data-cherrie-part="body">이름과 공개 범위를 고칩니다.</div>
  <div class="cherrie-drawer__foot"><button type="button" class="cherrie-btn cherrie-btn--secondary">취소</button><button type="button" class="cherrie-btn cherrie-btn--primary">저장</button></div>
</section>
```

## 하지 말 것

- 한 화면에서 끝나는 짧은 확인을 서랍에 담지 않는다.
- 4단 이상 쌓지 않는다.
- 머리 높이를 바꾸지 않는다. 서랍 머리는 상단 막대와 같은 56px라 화면의 가로선이 이어진다.
- 서랍 위에 `Dialog`를 겹치지 않는다.

```html
<section class="cherrie-drawer" data-cherrie-part="panel" role="dialog" aria-label="보관할까요?" style="--_w: 280px">
  <div class="cherrie-drawer__head"><h2 class="cherrie-drawer__title">보관할까요?</h2></div>
  <div class="cherrie-drawer__body" data-cherrie-part="body">보관하면 목록에서 숨겨집니다.</div>
  <div class="cherrie-drawer__foot"><button type="button" class="cherrie-btn cherrie-btn--primary">이 항목 보관</button></div>
</section>
```

