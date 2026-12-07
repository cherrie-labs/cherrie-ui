해야 할 것과 하지 말 것을 나란히 놓는 두 칸이다. 칸 위의 성공·위험 띠와 판정 이름표가 어느 쪽인지 알리고, 그 아래에 예시와 설명이 온다.

## 언제 쓰나

- 문서에서 같은 상황의 좋은 예와 나쁜 예를 견줘 보일 때 쓴다. 부품 사용 규칙, 문구 규칙, 배치 규칙이 여기에 든다.
- 견줄 예시 없이 규칙만 늘어놓을 때도 쓸 수 있다. 예시 자리를 빼고 이름표와 목록만 둔다.

### 쓰지 않을 때

- 화면의 상태를 알리는 일은 `Alert`·`Banner`다. 이 부품은 규칙을 설명하는 문서용이다.

## 마크업

```html
<div class="ui-do-dont">
  <figure class="ui-do-dont__item ui-do-dont__item--do">
    <div class="ui-do-dont__example">…예시 마크업…</div>
    <figcaption class="ui-do-dont__body">
      <p class="ui-do-dont__verdict"><i class="ui-icon" data-icon="check-circle" data-weight="fill"></i>해야 할 것</p>
      <p class="ui-do-dont__text">확인 단추는 동작 이름을 반복한다.</p>
    </figcaption>
  </figure>
  <figure class="ui-do-dont__item ui-do-dont__item--dont">
    <div class="ui-do-dont__example">…예시 마크업…</div>
    <figcaption class="ui-do-dont__body">
      <p class="ui-do-dont__verdict"><i class="ui-icon" data-icon="x-circle" data-weight="fill"></i>하지 말 것</p>
      <p class="ui-do-dont__text">「확인」「예」처럼 무슨 일인지 알 수 없는 글자를 쓰지 않는다.</p>
    </figcaption>
  </figure>
</div>
```

- 칸 위 4px 띠는 해야 할 것이 `success`, 하지 말 것이 `danger`다. 판정 이름표는 같은 계열의 글자색(`success-text`·`danger-text`)에 채운 아이콘(`check-circle`·`x-circle`)과 글자를 함께 둔다. 색만으로 구별하지 않는다.
- 예시 자리(`__example`)는 `bg-subtle` 바탕에 가운데 정렬, 최소 높이 128px, 안쪽 여백 24px다. 예시가 넓으면 칸 안에서 가로로 민다. 예시가 없으면 이 자리를 빼고, 띠 바로 아래에 이름표가 온다.
- 예시 자리 안의 뜨는 부품(`Menu`·`Popover`·`HoverCard`·`BottomSheet` 판·`Drawer`)은 앵커에 붙어 뜨지 않고 열린 모양을 제자리에 그린다. `Tooltip`은 앵커 위에 뜬 채 늘 보인다.
- 설명은 한 문장이면 `__text`(`body-sm`, `text-2`), 여러 개면 `__list`(점 목록)다.
- 칸은 `surface` 면에 1px `border`, `radius-lg` 모서리다. 두 칸 사이는 16px이다.
- 목록으로 쓸 때는 바깥을 `ul.ui-do-dont`, 칸을 `li.ui-do-dont__item`으로 둬도 된다.

## 좁은 폭

- 칸은 최소 256px이다. 부모 폭이 두 칸에 모자라면 한 줄에 하나씩 쌓이고, 해야 할 것이 위에 온다. 390px 화면에서는 늘 쌓인다.
- 예시가 칸보다 넓으면 예시 자리 안에서 가로로 민다. 칸이 화면 밖으로 넘치지 않는다.

## 행동

없다. 스크립트가 필요 없다.

## 움직임

없다.

## 소비자가 주는 것

- 판정 이름표 글자. 문서 사이트는 README 절 이름과 같은 「해야 할 것」·「하지 말 것」을 쓴다.
- 예시 마크업과 설명 글. 예시는 실제 부품으로 짓는다. 그림 파일로 대신하지 않는다.

## 해야 할 것

- 두 칸은 같은 상황을 다룬다. 해야 할 것 칸과 하지 말 것 칸의 예시는 한 곳만 다르게 만든다.
- 해야 할 것을 먼저(왼쪽·위) 둔다.
- 설명은 규칙 한 문장으로 쓴다. 왜 그런지는 한 절로 덧붙인다.

```html
<div class="ui-do-dont" style="inline-size: min(100%, 320px); grid-template-columns: 1fr 1fr">
  <figure class="ui-do-dont__item ui-do-dont__item--do">
    <figcaption class="ui-do-dont__body"><p class="ui-do-dont__verdict"><i class="ui-icon" data-icon="check-circle" data-weight="fill"></i>해야 할 것</p><p class="ui-do-dont__text">「계정 삭제」</p></figcaption>
  </figure>
  <figure class="ui-do-dont__item ui-do-dont__item--dont">
    <figcaption class="ui-do-dont__body"><p class="ui-do-dont__verdict"><i class="ui-icon" data-icon="x-circle" data-weight="fill"></i>하지 말 것</p><p class="ui-do-dont__text">「확인」</p></figcaption>
  </figure>
</div>
```

## 하지 말 것

- 띠 색만 바꾸고 이름표를 빼지 않는다. 색을 구별하지 못하는 사람에게는 두 칸이 같아 보인다.
- 한 묶음에 칸을 셋 넘게 두지 않는다. 비교가 흐려진다.
- 나쁜 예시를 실제 화면처럼 눌리게 두지 않는다. 예시 안 단추는 시연용이다.

```html
<div class="ui-do-dont" style="inline-size: min(100%, 320px); grid-template-columns: 1fr 1fr">
  <figure class="ui-do-dont__item ui-do-dont__item--do">
    <figcaption class="ui-do-dont__body"><p class="ui-do-dont__text">「계정 삭제」</p></figcaption>
  </figure>
  <figure class="ui-do-dont__item ui-do-dont__item--dont">
    <figcaption class="ui-do-dont__body"><p class="ui-do-dont__text">「확인」</p></figcaption>
  </figure>
</div>
```

