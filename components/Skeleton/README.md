불러오는 동안 자리 모양을 보이는 회색 틀이다.

## 언제 쓰나

- 곧 채워질 내용의 모양(카드·목록·이미지)을 이미 알 때, 그 자리에 틀을 먼저 깐다.
- 단추 안에서 기다릴 때는 `ui-spinner`다. 모양을 모르는 긴 대기도 마찬가지다.
- 비어서 채울 것이 없을 때는 쓰지 않는다. 그것은 `EmptyState`다.

## 마크업

```html
<div class="ui-card" aria-busy="true">
  <span class="visually-hidden">불러오는 중</span>
  <div aria-hidden="true">
    <span class="ui-skeleton ui-skeleton--circle" style="width:40px;height:40px"></span>
    <span class="ui-skeleton ui-skeleton--title"></span>
    <span class="ui-skeleton ui-skeleton--text"></span>
  </div>
</div>
```

- 변형: `ui-skeleton--text`(글 줄), `--title`(제목 줄), `--circle`(원형, 크기는 소비자가 준다), `--block`(이미지·차트 덩어리).
- 반짝임은 `prefers-reduced-motion`에서 꺼진다.

## 소비자가 주는 것

- 실제 내용과 같은 크기·줄 수의 틀. 내용이 채워질 때 화면이 밀리지 않게 한다.
- 컨테이너에 `aria-busy="true"`, 그리고 낭독용 숨김 글자 「불러오는 중」. 틀 자체는 `aria-hidden="true"`로 가린다.
- 숨김 글자는 `ui-sr-only` 클래스로 단다. 원 모양 틀(`ui-skeleton--circle`)은 기본 `control-md` 크기이고, 다른 크기는 소비자가 width·height로 준다.
- 내용이 오면 `aria-busy`를 지운다.

## 해야 할 것

- 줄 길이를 조금씩 달리해 글처럼 보이게 한다.
- 로딩이 매우 짧을 수 있으면 약 200ms 뒤에 보인다.

## 하지 말 것

- 진행률 숫자를 지어내지 않는다.
- 실패했을 때 틀을 계속 두지 않는다. 오류를 알린다.
- 한 화면에 Skeleton과 스피너를 섞지 않는다.
