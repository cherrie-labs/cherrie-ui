해야 할 것과 하지 말 것을 나란히 놓는 두 칸이다. 칸은 예시 그림과 그 아래 캡션이고, 캡션 첫 줄의 판정(아이콘 + 「해야 할 것」·「하지 말 것」)이 어느 쪽인지 알린다. 칸에는 면·테두리·색 띠가 없다.

## 언제 쓰나

- 문서에서 같은 상황의 좋은 예와 나쁜 예를 견줘 보일 때 쓴다. 부품 사용 규칙, 문구 규칙, 배치 규칙이 여기에 든다.
- 견줄 예시 없이 규칙만 늘어놓을 때도 쓸 수 있다. 예시 자리를 빼고 판정 줄과 목록만 둔다.

### 쓰지 않을 때

- 화면의 상태를 알리는 일은 `Alert`·`Banner`다. 이 부품은 규칙을 설명하는 문서용이다.

## 마크업

```html
<div class="cherrie-do-dont">
  <figure class="cherrie-do-dont__item cherrie-do-dont__item--do">
    <div class="cherrie-do-dont__example">…예시 마크업…</div>
    <figcaption class="cherrie-do-dont__body">
      <p class="cherrie-do-dont__verdict"><i class="cherrie-icon" data-icon="check-circle" data-weight="fill"></i>해야 할 것</p>
      <p class="cherrie-do-dont__text">확인 단추는 동작 이름을 반복한다.</p>
    </figcaption>
  </figure>
  <figure class="cherrie-do-dont__item cherrie-do-dont__item--dont">
    <div class="cherrie-do-dont__example">…예시 마크업…</div>
    <figcaption class="cherrie-do-dont__body">
      <p class="cherrie-do-dont__verdict"><i class="cherrie-icon" data-icon="x-circle" data-weight="fill"></i>하지 말 것</p>
      <p class="cherrie-do-dont__text">「확인」「예」처럼 무슨 일인지 알 수 없는 글자를 쓰지 않는다.</p>
    </figcaption>
  </figure>
</div>
```

- 칸(`__item`)은 면·테두리·모서리가 없다. 뜻은 색 면이 아니라 판정 줄과 배치가 전한다.
- 판정 줄(`__verdict`)은 채운 아이콘(`check-circle`·`x-circle`)과 글자를 함께 둔다. 색은 글자와 아이콘에만 쓴다. 해야 할 것이 `success-text`, 하지 말 것이 `danger-text`이고 두 테마 모두 쪽 바탕 위 4.5:1 이상이다. 아이콘 모양(✓·✕)과 글자가 따로 구별하므로 색만으로 구별하지 않는다.
- 예시 자리(`__example`)가 칸의 주인공이다. `bg-subtle` 바탕에 1px `border-subtle` 테두리, `radius-lg` 모서리의 틀이고 가운데 정렬, 최소 높이 128px, 안쪽 여백은 `pad-box-block`·`pad-box-inline`(밀도를 따른다)이다. 예시가 넓으면 틀 안에서 가로로 민다.
- 캡션(`__body`)은 예시 틀 아래 `gap-group`만큼 띄워 온다. 예시가 없으면 이 자리를 빼고, 캡션 위에 1px `border` 중립 선을 긋는다. 선은 두 칸이 같은 색이다.
- 예시 자리 안의 뜨는 부품(`Menu`·`Popover`·`HoverCard`·`BottomSheet` 판·`Drawer`)은 앵커에 붙어 뜨지 않고 열린 모양을 제자리에 그린다. `Tooltip`은 앵커 위에 뜬 채 늘 보인다.
- 설명은 한 문장이면 `__text`(`body-sm`, `text-2`), 여러 개면 `__list`(점 목록)다.
- 두 칸 사이는 가로 24px, 쌓였을 때 세로 `gap-block`(regular 16·compact 12·spacious 24px, 그림 있는 짝은 「좁은 폭」의 `gap-section`)이다. 판정 줄과 설명 사이는 `gap-tight`다.
- 목록으로 쓸 때는 바깥을 `ul.cherrie-do-dont`, 칸을 `li.cherrie-do-dont__item`으로 둬도 된다.
- 짝이 어떤 상황의 규칙인지 적을 때는 `cherrie-do-dont` 바로 앞 형제로 상황 줄 `p.cherrie-do-dont__context`를 둔다(`body-sm`, `text-3`). 중립 선은 상황 줄 위에 긋는다. 그 아래 캡션에는 선이 없다. 선이 상황 줄과 짝 사이에 오면 상황 줄이 앞 짝의 꼬리처럼 읽힌다. 상황 줄과 칸 사이는 `gap-group`이다. 상황 줄을 `cherrie-do-dont` 안(격자 칸)에 넣지 않는다. 두 칸을 가로지르면 넓은 화면에서 빈 격자 칸이 접히지 않아 두 칸이 좁아진다.

## 좁은 폭

- 칸은 최소 256px이다. 부모 폭이 두 칸에 모자라면(536px 미만) 한 줄에 하나씩 쌓이고, 해야 할 것이 위에 온다. 390px 화면에서는 늘 쌓인다.
- 쌓였을 때 그림 있는 짝은 칸 사이를 `gap-section`(regular 32·compact 24·spacious 48px)으로 벌린다. 그림과 제 캡션 사이(`gap-group`)의 세 배라, 하지 말 것 그림이 위 칸 캡션에 붙어 보이지 않는다.
- 쌓였을 때 그림 없는 짝은 중립 선 하나 아래에 두 캡션이 이어진다. 하지 말 것 캡션 위에는 선을 긋지 않는다. 선마다 한 짝이라 여러 짝을 늘어놓아도 짝이 갈린다. 폭은 `cherrie-do-dont` 자기 폭으로 잰다(`container-type: inline-size`). 그래서 내용 폭으로 줄어드는 자리(가운데 정렬 격자 등)에 둘 때는 폭을 준다.
- 예시가 칸보다 넓으면 예시 자리 안에서 가로로 민다. 칸이 화면 밖으로 넘치지 않는다.

## 행동

없다. 스크립트가 필요 없다.

## 움직임

없다.

## 소비자가 주는 것

- 판정 줄 글자. 문서 사이트는 README 절 이름과 같은 「해야 할 것」·「하지 말 것」을 쓴다.
- 예시 마크업과 설명 글. 예시는 실제 부품으로 짓는다. 그림 파일로 대신하지 않는다.

## 해야 할 것

- 두 칸은 같은 상황을 다룬다. 해야 할 것 칸과 하지 말 것 칸의 예시는 한 곳만 다르게 만든다.
- 해야 할 것을 먼저(왼쪽·위) 둔다.
- 설명은 규칙 한 문장으로 쓴다. 왜 그런지는 한 절로 덧붙인다.

```html
<div class="cherrie-do-dont" style="inline-size: min(100%, 320px)">
  <figure class="cherrie-do-dont__item cherrie-do-dont__item--do">
    <figcaption class="cherrie-do-dont__body"><p class="cherrie-do-dont__verdict"><i class="cherrie-icon" data-icon="check-circle" data-weight="fill"></i>해야 할 것</p><p class="cherrie-do-dont__text">「계정 삭제」</p></figcaption>
  </figure>
  <figure class="cherrie-do-dont__item cherrie-do-dont__item--dont">
    <figcaption class="cherrie-do-dont__body"><p class="cherrie-do-dont__verdict"><i class="cherrie-icon" data-icon="x-circle" data-weight="fill"></i>하지 말 것</p><p class="cherrie-do-dont__text">「확인」</p></figcaption>
  </figure>
</div>
```

## 하지 말 것

- 판정 줄을 빼지 않는다. 아이콘과 글자가 없으면 두 칸이 같아 보인다.
- 칸에 색 띠·색 테두리·색 바탕을 더하지 않는다. 색 면 카드는 콜아웃처럼 읽혀 예시 그림보다 먼저 눈에 띈다.
- 한 묶음에 칸을 셋 넘게 두지 않는다. 비교가 흐려진다.
- 나쁜 예시를 실제 화면처럼 눌리게 두지 않는다. 예시 안 단추는 시연용이다.

```html
<div class="cherrie-do-dont" style="inline-size: min(100%, 320px)">
  <figure class="cherrie-do-dont__item cherrie-do-dont__item--do">
    <figcaption class="cherrie-do-dont__body"><p class="cherrie-do-dont__text">「계정 삭제」</p></figcaption>
  </figure>
  <figure class="cherrie-do-dont__item cherrie-do-dont__item--dont">
    <figcaption class="cherrie-do-dont__body"><p class="cherrie-do-dont__text">「확인」</p></figcaption>
  </figure>
</div>
```

