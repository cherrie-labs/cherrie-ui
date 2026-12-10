본문 폭을 제한하고 가운데에 놓는 상자다. 좌우 여백은 「쪽 여백(`--cherrie-page-gutter`)」과 「본문 최대 폭(`content-max`, 1200px)을 넘는 만큼의 절반」 중 큰 값이다. 그래서 안쪽 폭은 넓은 화면에서 1200px이고, 좁은 화면에서는 쪽 여백만 남는다.

## 언제 쓰나

<!-- 쓰지 않을 때: 없음 -->

- 페이지 본문이 넓은 화면에서 끝없이 늘어나지 않게 할 때 쓴다.
- 긴 글(설명·약관·글 본문)만 담는 쪽은 읽는 글 변형으로 상자 자체를 680px(`measure`)로 좁힌다. 글 묶음 부품은 폭을 따로 자르지 않으므로 한 줄 길이는 이 상자가 정한다(`Page` 「글 폭」).

## 마크업

```html
<main class="cherrie-container">…</main>
<article class="cherrie-container cherrie-container--prose">…</article>
<div class="cherrie-container cherrie-container--fluid">…</div>
```

- 기본: `content-max`(1200px)에서 멈춘다.
- `cherrie-container--prose`: 본문 최대 폭이 `measure`(680px)다. 좌우 여백은 같은 식으로 더한다.
- `cherrie-container--fluid`: 폭 제한이 없고 좌우 여백만 준다.
- 쪽 여백은 밀도 역할이다. 768px 이상에서 `regular`·`spacious` 32px, `compact` 24px이고, 768px 미만은 세 밀도 모두 16px이다. 이 상자는 쪽 여백을 다시 선언하지 않는다. `TopNav` 안쪽과 `AppShell` 본문도 같은 식을 쓰므로 상표와 쪽 제목이 같은 세로선에서 시작한다.
- `cherrie-container--prose`는 본문 최대 폭을 읽는 폭(`measure`)으로, `cherrie-container--fluid`는 100%로 바꾼다.
- 이 여백을 `--cherrie-page-gutter`로 내려 준다. 640px 미만에서 안의 표·카드 목록·한 면 요약 묶음·테두리 알림은 이 값만큼 음수 여백을 써서 화면 끝까지 붙는다(각 부품 README의 「좁은 폭」).
- 앱 틀 본문(`cherrie-app-shell__main`) 안에 둔 `cherrie-container`는 좌우 여백이 0이고 본문의 `--cherrie-page-gutter`를 그대로 물려받는다. 본문이 이미 쪽 여백을 준다. 안쪽 상자가 여백을 한 번 더 얹으면 글은 32에서 시작하는데 끝까지 붙는 목록은 16까지만 나가 화면 끝에도 글 시작선에도 닿지 않는다. `cherrie-container--prose`는 이때 글 폭 `measure`에서 멈춘다.
- 읽는 글 상자 안의 이미지나 표는 글 폭보다 넓게 두지 않는다. 넓게 보여야 하면 그 부분만 기본 상자로 뺀다.

## 움직임

없다.

## 소비자가 주는 것

- 안에 넣을 내용. 상자 안의 세로 간격은 `Stack`이 준다.

## 해야 할 것

- 배경을 화면 끝까지 깔아야 하면 바깥 요소가 배경을 갖고 그 안에 `cherrie-container`를 둔다.
- 가장 바깥 한 겹으로만 쓴다. 안쪽에 또 겹치지 않는다. 앱 틀 본문 안은 예외로, 폭만 제한하고 여백은 본문 것을 쓴다.

```html
<div style="background: var(--cherrie-bg-subtle); inline-size: min(100%, 320px)">
  <div class="cherrie-container" style="--cherrie-content-max: 200px">
    <p style="margin: 0; padding-block: var(--cherrie-space-12); background: var(--cherrie-surface)">바탕은 끝까지, 글은 최대 폭 안에</p>
  </div>
</div>
```

## 하지 말 것

- 카드 안 같은 작은 상자에 쓰지 않는다.
- 좌우 여백을 따로 주려고 padding을 더 얹지 않는다. 여백을 바꿔야 하면 사이트의 밀도(`data-density`)를 고른다. 그래야 끝까지 붙는 부품이 같은 값을 쓴다.

```html
<article class="cherrie-card" style="inline-size: min(100%, 240px)">
  <div class="cherrie-container">
    <div class="cherrie-card__body">카드 안에 쪽 틀을 또 둔 모양</div>
  </div>
</article>
```

