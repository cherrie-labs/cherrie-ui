링크나 아바타에 포인터를 올리면 뜨는 미리보기 카드이며, 안에 링크와 단추를 둘 수 있다.

## 언제 쓰나

- 이동하기 전에 대상을 미리 보여 줄 때 쓴다: 사람 카드, 문서 요약.

### 쓰지 않을 때

- `Tooltip`과의 차이: Tooltip은 이름 한 줄만 알리고 포인터를 받지 않는다. HoverCard는 포인터를 받아 안의 링크·단추를 누를 수 있다.
- 꼭 알려야 하는 정보나 동작은 넣지 않는다. 터치에서는 뜨지 않는다.

## 마크업

```html
<span class="cherrie-hover-card-anchor" data-cherrie="hover-card">
  <a class="cherrie-link" href="/u/jiwon">@이지원</a>
  <span class="cherrie-hover-card" role="dialog" aria-label="이지원 프로필 미리보기" popover="manual">
    <span class="cherrie-hover-card__head"><span class="cherrie-avatar cherrie-avatar--xl">이</span>
      <span class="cherrie-hover-card__who"><span class="cherrie-hover-card__name">이지원</span><span class="cherrie-hover-card__meta">프로덕트 디자이너</span></span></span>
    <span class="cherrie-hover-card__body">디자인 시스템을 맡고 있습니다.</span>
    <span class="cherrie-hover-card__foot"><a class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" href="/u/jiwon">프로필 보기</a></span>
  </span>
</span>
```

- 트리거는 앵커의 첫 요소, 카드는 그 바로 뒤에 둔다. 그래야 Tab이 트리거에서 카드 안으로 이어진다. 문단 안에 쓸 수 있도록 카드 부분도 `span`이다.
- 카드에는 `aria-label`을 단다.

## 행동

- 포인터를 500ms 올리면 뜨고, 벗어난 뒤 200ms가 지나면 닫힌다. 그 사이에 카드로 옮기면 유지된다. `data-open-delay`, `data-close-delay`로 바꾼다.
- 키보드 포커스가 트리거에 들어오면 바로 뜬다(마우스 클릭으로 생긴 포커스는 제외). 포커스가 앵커 밖으로 나가면 닫힌다.
- Esc는 닫고, 포인터나 포커스가 나갔다 들어오기 전까지 다시 뜨지 않는다.
- `(hover: none)` 기기와 터치 포인터에서는 뜨지 않고 링크가 그냥 이동한다.
- 카드는 `popover`(manual)로 최상위 층에 뜨고 CSS anchor positioning으로 트리거에 붙는다. 아래에 자리가 없으면 위로, 옆이 잘리면 반대쪽으로 CSS가 뒤집는다. 명령형 `Cherrie.hoverCard.open(앵커)`, `close(앵커)`, 이벤트 `cherrie-hover-card:open`.

## 움직임

transitions.dev 툴팁 계열이다. `duration-quick`, `scale-small`에서 1로, `ease-out`, 닫힘도 같은 값으로 거꾸로.

## 소비자가 주는 것

트리거, 카드 내용, 카드의 `aria-label`.

## 해야 할 것

- 카드 내용은 요약이 끝이다. 자세한 것은 링크로 보낸다.
- 터치에서도 링크가 이동할 곳을 가진다.

```html
<span class="cherrie-hover-card" role="dialog" aria-label="이지원 프로필 미리보기">
  <span class="cherrie-hover-card__head"><span class="cherrie-avatar cherrie-avatar--xl">이</span>
    <span class="cherrie-hover-card__who"><span class="cherrie-hover-card__name">이지원</span><span class="cherrie-hover-card__meta">프로덕트 디자이너</span></span></span>
  <span class="cherrie-hover-card__body">디자인 시스템을 맡고 있습니다.</span>
  <span class="cherrie-hover-card__foot"><a class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" href="#">프로필 보기</a></span>
</span>
```

## 하지 말 것

- 카드에서만 할 수 있는 동작을 두지 않는다.
- 카드 안에 폼이나 긴 목록을 넣지 않는다.

```html
<span class="cherrie-hover-card" role="dialog" aria-label="이지원 프로필 미리보기">
  <span class="cherrie-hover-card__head"><span class="cherrie-avatar cherrie-avatar--xl">이</span>
    <span class="cherrie-hover-card__who"><span class="cherrie-hover-card__name">이지원</span><span class="cherrie-hover-card__meta">프로덕트 디자이너</span></span></span>
  <span class="cherrie-hover-card__body">디자인 시스템을 맡고 있습니다.</span>
  <span class="cherrie-hover-card__foot"><button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm">팔로우</button></span>
</span>
```

