불러오는 동안 자리 모양을 보이는 회색 틀이다.

## 언제 쓰나

- 곧 채워질 내용의 모양(카드·목록·이미지)을 이미 알 때, 그 자리에 틀을 먼저 깐다.

### 쓰지 않을 때

- 단추 안에서 기다릴 때는 `cherrie-spinner`다. 모양을 모르는 긴 대기도 마찬가지다.
- 비어서 채울 것이 없을 때는 쓰지 않는다. 그것은 `EmptyState`다.

## 마크업

```html
<div class="cherrie-card" aria-busy="true">
  <span class="cherrie-sr-only">불러오는 중</span>
  <div aria-hidden="true">
    <span class="cherrie-skeleton cherrie-skeleton--circle" style="width:40px;height:40px"></span>
    <span class="cherrie-skeleton cherrie-skeleton--title"></span>
    <span class="cherrie-skeleton cherrie-skeleton--text"></span>
  </div>
</div>
```

- 변형: `cherrie-skeleton--text`(글 줄), `--title`(제목 줄), `--circle`(원형, 크기는 소비자가 준다), `--block`(이미지·차트 덩어리).
- 틀은 반짝이는 띠 대신 투명도가 맥박처럼 오르내린다. 움직임 줄이기에서는 멈춘다.
- 내용이 오면 틀을 치우고 내용 덮개에 `cherrie-reveal`을 단다.

## 행동

- 스크립트는 없다. 내용이 오면 소비자가 틀을 내용으로 바꾸고 `aria-busy`를 지운다(미리보기는 「다시 불러오기」로 1.5초 뒤 바꾼다).
- 블록 색은 `surface-skeleton`이다. 두 테마 모두 `border`와 같은 회색 단계다(밝은 테마 `neutral-200`, 어두운 테마 `neutral-750`). `bg`·`surface`·`surface-raised` 위 1.1:1 이상이되 내용보다 튀지 않는다(어두운 테마 `surface` 위 1.49, 대화상자 `surface-raised` 위 1.30). 한 단계 낮은 `neutral-800`은 대화상자 면과 같은 값이라 쓰지 않는다. 어두운 테마에서 `control-track`(42%)은 `surface` 위 1.92:1 로 밝은 테마(1.25)보다 훨씬 튀었고, `surface-sunken`은 바탕과 거의 같다.

## 움직임

- 맥박: 투명도 1에서 0.5, 1000ms, `ease-linear`, 무한 왕복.
- 내용 드러남(`cherrie-reveal`): 투명도 0·`blur-small`에서 선명하게, `duration-slow`, `ease-in-out`.

## 소비자가 주는 것

- 실제 내용과 같은 크기·줄 수의 틀. 내용이 채워질 때 화면이 밀리지 않게 한다.
- 컨테이너에 `aria-busy="true"`, 그리고 낭독용 숨김 글자 「불러오는 중」. 틀 자체는 `aria-hidden="true"`로 가린다.
- 숨김 글자는 `cherrie-sr-only` 클래스로 단다. 원 모양 틀(`cherrie-skeleton--circle`)은 기본 `control-md` 크기이고, 다른 크기는 소비자가 width·height로 준다.
- 내용이 오면 `aria-busy`를 지운다.

## 해야 할 것

- 줄 길이를 조금씩 달리해 글처럼 보이게 한다.
- 로딩이 매우 짧을 수 있으면 약 200ms 뒤에 보인다.

```html
<div class="cherrie-card" aria-busy="true" style="inline-size: min(100%, 240px)">
  <span class="cherrie-sr-only">불러오는 중</span>
  <div class="cherrie-stack cherrie-stack--8" aria-hidden="true">
    <span class="cherrie-skeleton cherrie-skeleton--title"></span>
    <span class="cherrie-skeleton cherrie-skeleton--text"></span>
    <span class="cherrie-skeleton cherrie-skeleton--text" style="inline-size: 80%"></span>
    <span class="cherrie-skeleton cherrie-skeleton--text" style="inline-size: 55%"></span>
  </div>
</div>
```

## 하지 말 것

- 한 화면에 Skeleton과 스피너를 섞지 않는다.
- 진행률 숫자를 지어내지 않는다.
- 실패했을 때 틀을 계속 두지 않는다. 오류를 알린다.

```html
<div class="cherrie-card" aria-busy="true" style="inline-size: min(100%, 240px)">
  <span class="cherrie-sr-only">불러오는 중</span>
  <div class="cherrie-stack cherrie-stack--8" aria-hidden="true">
    <span class="cherrie-skeleton cherrie-skeleton--title"></span>
    <span class="cherrie-spinner cherrie-spinner--md"></span>
    <span class="cherrie-skeleton cherrie-skeleton--text"></span>
  </div>
</div>
```

