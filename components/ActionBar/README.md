화면의 주 동작 단추 1~2개를 담는 줄이다. 768px 이상에서는 오른쪽 정렬한 단추 줄이고, 768px 미만에서는 화면 바닥에 붙는다.

## 언제 쓰나

- 상품 상세의 「장바구니」·「바로 구매」, 편집 화면의 「취소」·「저장」처럼 그 화면에서 끝내야 할 동작이 1~2개일 때 쓴다.
- 동작이 셋 이상이면 주 동작 하나만 이 줄에 두고 나머지는 `Menu`로 보낸다.

### 쓰지 않을 때

- 대화 상자 안의 단추 줄은 `Dialog`의 바닥(`cherrie-dialog__foot`)이다. 이 부품을 쓰지 않는다.

## 마크업

```html
<div class="cherrie-action-bar" data-sticky-bottom>
  <button type="button" class="cherrie-btn cherrie-btn--secondary">장바구니</button>
  <button type="button" class="cherrie-btn cherrie-btn--primary">바로 구매</button>
</div>
```

- 주 동작(`cherrie-btn--primary`)을 오른쪽 끝, 즉 마지막에 둔다.
- `data-sticky-bottom`을 달면 알림(`Toast`)이 이 줄 위로 뜬다. 줄 높이는 위 선 1px을 빼면 72px(`control-lg` + 위아래 12px)이고, 알림이 비키는 기본 높이(72px)와 같다.
- 스크립트는 없다.

## 좁은 폭

- 768px 이상: 제자리(`static`)에 놓인다. 단추는 크기 변형이 없으면 밀도 역할 `control-h`(`compact` 32, `regular`·`spacious` 40) 높이이고 오른쪽 끝에 모인다. 앱 틀 본문(`cherrie-app-shell__main`)의 마지막 자식이면 위 내용과 24px 띄운다.
- 767px 이하(390px 휴대폰 포함): `position: sticky; bottom: 0`으로 스크롤 상자 바닥에 붙는다. 바탕은 `surface`, 위 선은 1px `border`, 여백은 위아래 12px다. 좌우 여백은 아래 두 경우처럼 음수 여백으로 가장자리까지 나간 줄에만 `--cherrie-page-gutter`(16px)이고, 상자·폼 안에 놓인 줄은 0이다. 그래서 단추의 바깥 끝이 위 글자·선과 같은 시작선·끝선에 선다. 단추는 폭을 똑같이 나눠 가지고 높이는 `control-lg`(48px), 글자는 `title` 크기다.
- 아이폰의 홈 막대 영역은 `env(safe-area-inset-bottom)`만큼 아래 여백을 더 둔다. 이 값을 쓰려면 페이지의 `<meta name="viewport">`에 `viewport-fit=cover`가 있어야 한다.
- 좁은 폭 판단은 두 가지다. 페이지에 바로 놓이면 화면 폭(`@media (max-width: 767.98px)`)을 본다. 앱 틀 본문 안이면 앱 틀 상자 폭(`@container cherrie-app-shell (max-width: 767px)`)도 본다. 그래서 넓은 화면 안의 좁은 앱 틀에서도 같은 모양이 된다.
- 앱 틀 안에서는 본문(`__main`)이 스크롤 상자라 본문 바닥에 붙는다. 본문의 바로 아래 자식이면 본문 여백(좌우 `--cherrie-page-gutter`, 아래 `--cherrie-page-pad-bottom`. 767px 이하에서 `compact`·`regular` 32px, `spacious` 48px)만큼 음수 여백을 써서 가장자리까지 닿는다.
- 쪽 틀(`cherrie-page`, `Page`)의 마지막 자식이면 쪽의 아래 여백(`--cherrie-page-pad-bottom`)과 좌우 여백(`--cherrie-page-gutter`)만큼 음수 여백을 쓴다. 막대가 화면 가장자리까지 닿고, 끝까지 내렸을 때 바닥(다음 구역의 윗선)에 붙는다. 쪽 틀이 여백을 스스로 알므로 제품이 값을 알려 줄 일이 없다. 앱 틀 본문 안의 쪽 틀(아래 여백 없음)에서는 이 규칙이 걸리지 않고, 앱 틀 본문의 여백만큼 낸다(위 항목과 같은 값, 위 간격은 쪽 틀의 `gap`).
- 쪽 틀을 쓰지 않는 옛 마크업: 앱 틀 밖에서 `main`의 마지막 자식이면 `main`의 아래 여백만큼 음수 여백을 쓴다. `main`은 자기 아래 여백을 `--cherrie-page-bottom`으로 알려 준다(예: `.app-main { --cherrie-page-bottom: var(--cherrie-space-64); padding-bottom: var(--cherrie-page-bottom); }`). 값을 주지 않으면 0이다. 쪽 틀로 옮기면 `main`에 선언하던 `--cherrie-page-bottom`·`--cherrie-page-gutter`를 지운다.
- 같은 자리에서 막대는 위로 1px 겹친다. 바로 위가 아랫선 있는 목록·아코디언이면 막대 윗선과 한 줄로 겹쳐 두 줄로 보이지 않는다.
- `MobileNav`의 `--fixed` 탭 막대가 같은 화면에 있으면 탭 막대 위에 선다. 바닥에서 `bar`(56px) + 1px 선 + 안전 영역만큼 띄우고, 안전 영역 여백은 탭 막대가 비우므로 이 줄에서는 빼서 아래 여백이 12px이 된다.

## 행동

- 없다. 단추의 동작은 제품이 붙인다. 단추에 `aria-busy="true"`를 달면 처리 중에 다시 눌리지 않는다(`Button`의 규칙).

## 소비자가 주는 것

- 단추 1~2개와 그 동작.
- sticky는 부모 상자 안에서만 붙는다. 화면 전체에서 바닥에 붙어 있게 하려면 이 줄을 본문(스크롤 상자)의 바로 아래 자식, 또는 본문 끝까지 이어지는 상자의 마지막 자식으로 둔다.

## 해야 할 것

- 단추 글자는 동작 그대로 짧게 쓴다(「저장」, 「바로 구매」).
- 휴대폰에서 줄이 마지막 내용을 가리지 않는지 본다. sticky는 문서 흐름 안에 자리를 차지하므로 따로 아래 여백을 줄 필요는 없다.

```html
<div class="cherrie-action-bar">
  <button type="button" class="cherrie-btn cherrie-btn--secondary">장바구니</button>
  <button type="button" class="cherrie-btn cherrie-btn--primary">바로 구매</button>
</div>
```

## 하지 말 것

- 단추를 셋 넘게 두지 않는다. 390px에서 셋이면 한 단추가 100px 안팎이라 글자가 잘린다.
- 이 줄을 `position: fixed`로 덮어쓰지 않는다. fixed로 바꾸면 본문 끝이 줄 뒤에 가려 별도 여백을 계산해야 한다.

```html
<div class="cherrie-action-bar">
  <button type="button" class="cherrie-btn cherrie-btn--secondary">공유</button>
  <button type="button" class="cherrie-btn cherrie-btn--secondary">찜하기</button>
  <button type="button" class="cherrie-btn cherrie-btn--secondary">장바구니</button>
  <button type="button" class="cherrie-btn cherrie-btn--primary">바로 구매</button>
</div>
```

