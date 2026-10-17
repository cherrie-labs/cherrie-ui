본문 폭을 제한하고 가운데에 놓는 상자다. 좌우 여백은 휴대폰에서 16px, 768px 이상에서 24px다.

## 언제 쓰나

- 페이지 본문이 넓은 화면에서 끝없이 늘어나지 않게 할 때 쓴다.
- 긴 글(설명·약관·글 본문)은 읽는 글 변형으로 한 줄 길이를 640px 안에 둔다.

## 마크업

```html
<main class="ui-container">…</main>
<article class="ui-container ui-container--prose">…</article>
<div class="ui-container ui-container--fluid">…</div>
```

- 기본: `content-max`(1200px)에서 멈춘다.
- `ui-container--prose`: `prose-max`(640px) 본문에 좌우 여백을 더한 폭이다.
- `ui-container--fluid`: 폭 제한이 없고 좌우 여백만 준다.
- 여백이 바뀌는 기준은 화면 폭 768px이다. 그보다 좁으면 16px(`space-16`), 같거나 넓으면 24px(`space-24`)다.
- 읽는 글 상자 안의 이미지나 표는 글 폭보다 넓게 두지 않는다. 넓게 보여야 하면 그 부분만 기본 상자로 뺀다.

## 움직임

없다.

## 소비자가 주는 것

- 안에 넣을 내용. 상자 안의 세로 간격은 `Stack`이 준다.

## 해야 할 것

- 가장 바깥 한 겹으로만 쓴다. 안쪽에 또 겹치지 않는다.
- 배경을 화면 끝까지 깔아야 하면 바깥 요소가 배경을 갖고 그 안에 `ui-container`를 둔다.

## 하지 말 것

- 좌우 여백을 따로 주려고 padding을 더 얹지 않는다.
- 카드 안 같은 작은 상자에 쓰지 않는다.
