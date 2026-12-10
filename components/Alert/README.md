화면 안에 계속 남아 상태를 알리는 알림 상자다.

## 언제 쓰나

- 페이지나 영역에 대한 안내·경고·오류를 사용자가 읽을 때까지 남겨 두어야 할 때 쓴다.
- 점검 예정, 저장 공간 부족, 폼 전체의 실패처럼 한참 뒤에도 유효한 내용에 쓴다.

### 쓰지 않을 때

- 방금 한 동작의 결과를 잠깐 알리는 것은 `Toast`다. Alert는 화면 흐름 안에 자리를 차지하고 사라지지 않는다.

## 마크업

```html
<div class="cherrie-alert cherrie-alert--danger" role="alert">
  <i class="cherrie-icon" data-icon="warning-circle"></i>
  <div class="cherrie-alert__body">
    <div class="cherrie-alert__title">파일을 올리지 못했습니다</div>
    <div class="cherrie-alert__text">10MB 이하인지 확인한 뒤 다시 올려 주세요.</div>
    <div class="cherrie-alert__actions"><button class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">다시 올리기</button></div>
  </div>
</div>
```

- 변형: 기본(info), `cherrie-alert--success`·`--cherrie-warning`·`--cherrie-danger`.
- 테두리 변형 `cherrie-alert--outline`은 상태 수식어와 함께 쓴다(`cherrie-alert cherrie-alert--warning cherrie-alert--outline`). 바탕은 `surface`, 테두리는 1px `border`, 제목은 `text`이고 아이콘만 상태색이다. 카드·표처럼 흰 면이 많은 화면에서 옅은 색 면이 튀어 보일 때 쓴다. 기본은 상태별 옅은 바탕이다.
- 부분: `__body`, `__title`, `__text`, `__actions`. 아이콘은 첫 자식 `svg`다(`icon-md`).
- 상태 색은 아이콘과 제목에 쓰고, 본문은 `text` 색이다.
- 본문 안 목록(`cherrie-alert__body`의 `ul`·`ol`, 예: 폼 오류 요약)은 넓은 폭에서 점이 제목 글자 시작선에 오고 글은 그 뒤에 온다. 600px 미만에서는 점이 본문 글과 같은 상자 안쪽 여백(16) 선에 온다. `cherrie-alert--danger` 안의 포커스 링은 `focus-ring-danger`다(2026-12-06).

## 소비자가 주는 것

- 상태에 맞는 아이콘: success 체크 원, warning 삼각 느낌표, danger 원 느낌표, info 원 i.
- 제목 한 줄과 본문 한두 문장. 오류는 무엇이 잘못됐고 어떻게 고치는지를 쓴다.
- `role`: 오류는 `role="alert"`, 나머지는 `role="status"`.
- 동작이 필요하면 `cherrie-alert__actions`에 작은 단추를 둔다.

## 해야 할 것

- 알림이 가리키는 영역 바로 위에 둔다.
- 한 화면에 같은 시점의 Alert를 둘 이하로 둔다.

```html
<div class="cherrie-stack cherrie-stack--8">
  <div class="cherrie-alert cherrie-alert--danger" role="alert">
    <i class="cherrie-icon" data-icon="warning-circle"></i>
    <div class="cherrie-alert__body">
      <div class="cherrie-alert__title">파일을 올리지 못했습니다</div>
      <div class="cherrie-alert__text">10MB 이하인지 확인해 주세요.</div>
    </div>
  </div>
  <div class="cherrie-field">
    <label class="cherrie-field__label" for="dd-f1">첨부 파일</label>
  <input class="cherrie-input" id="dd-f1" type="file">
  </div>
</div>
```

## 하지 말 것

- 색만으로 상태를 말하지 않는다. 아이콘과 제목이 같이 간다.
- 동작 결과를 알리려고 Alert를 띄우지 않는다. `Toast`를 쓴다.
- 닫기 단추를 임의로 붙이지 않는다. 사라져도 되는 내용이면 Alert가 아니다.

```html
<div class="cherrie-alert cherrie-alert--danger" role="alert">
  <div class="cherrie-alert__body">
    <div class="cherrie-alert__text">10MB 이하인지 확인해 주세요.</div>
  </div>
</div>
```

## 좁은 폭

- 격자가 아이콘 · 본문 · 끝 칸 세 줄이고, 단추 묶음(`__actions`)은 본문(`__body`) 안 마지막 줄이라 390px에서도 제목·설명 아래에 온다. 단추가 한 줄에 다 들어가지 않으면 다음 줄로 넘어간다.
- 왼쪽 색 막대는 어느 폭에서도 쓰지 않는다(`docs/foundations/accessibility.md` 「상태 표시(조작 요소)」).
- 제목(`__title`)은 `section-title` 스타일(15/24·600, 600px 미만 17/24)이다.
- `__actions`의 첫 단추가 글자 단추(`cherrie-btn--text`)면 좌우 여백이 없어 단추 글자가 본문 시작선에 선다.
- 600px 미만에서는 모든 알림(옅은 바탕·테두리 변형)이 아이콘을 제목 옆에 두고, 본문 글·목록·단추를 아이콘 칸 아래까지 넓힌다. 화면 여백·상자 여백·아이콘 칸이 겹쳐 본문이 64px에서 시작하던 것이 상자 안쪽 여백(16) 선으로 온다. 옅은 바탕 알림은 상자(모서리·바탕)를 그대로 둔다. 아이콘이 없으면 제목도 본문과 같은 선에서 시작한다. 닫기 단추처럼 오른쪽 칸에 놓일 것이 없으면 열을 둘로 둬, 제목도 본문과 같은 폭까지 쓴다. 아이콘은 `svg`든 아직 바뀌기 전의 `<i class="cherrie-icon">`든 첫 칸에 놓인다.
- 같은 폭에서 테두리 변형만 테두리·모서리를 빼고 옅은 상태색 띠(`--_soft`)로 화면 끝까지 붙는다(`--cherrie-page-gutter`만큼 음수 여백, 안쪽 여백은 `--cherrie-page-gutter`). 띠 색이 알림이라는 뜻을 남긴다. 카드(`cherrie-card`)·대화상자·서랍·바닥 시트·팝오버·앱 틀 상세 안, 그리고 알림 자신이나 조상에 `data-bleed="off"`를 달면 상자 그대로다.
