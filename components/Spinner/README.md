독립 스피너. 단추 밖에서 불러오는 중임을 알리며, 크기 넷과 강조색이 있다.

## 언제 쓰나

- 얼마나 걸릴지 모르는 짧은 불러오기에 쓴다. 단추 안에서는 기본 크기를 그대로 쓴다.

### 쓰지 않을 때

- 자리 모양을 아는 곳은 `Skeleton`이 낫다. 진행률을 알면 `Progress`를 쓴다.

## 마크업

```html
<span class="cherrie-loading" role="status">
  <span class="cherrie-spinner cherrie-spinner--md cherrie-spinner--accent" aria-hidden="true"></span>
  불러오는 중
</span>

<span role="status">
  <span class="cherrie-spinner cherrie-spinner--lg" aria-hidden="true"></span>
  <span class="cherrie-sr-only">불러오는 중</span>
</span>
```

- 기본 `cherrie-spinner`(16px, 선 2px)는 `Button`과 같은 클래스다. 크기 변형만 더한다: `--md` 20px · `--lg` 24px(선 2.5px) · `--xl` 32px.
- 색은 글자색(`currentColor`)을 따른다. `--cherrie-accent`는 강조색이다.
- `cherrie-loading`은 스피너와 「불러오는 중」 글자를 가로로 놓는다(`text-2`).

## 움직임

- 회전 720ms, `ease-linear` 되풀이. 움직임 줄이기에서는 공통 규칙이 멈춘다.

## 소비자가 주는 것

- 글자 `불러오는 중`(보이게, 또는 `cherrie-sr-only`로). 영역에는 `role="status"`.
- 끝나면 스피너를 치운다. 치우는 일은 소비자 몫이다.

## 해야 할 것

- 글자 없이 스피너만 둘 때는 `cherrie-sr-only` 글자를 함께 둔다.
- 스피너 아이콘에는 `aria-hidden="true"`를 단다.

```html
<span role="status">
  <span class="cherrie-spinner cherrie-spinner--lg" aria-hidden="true"></span>
  <span class="cherrie-sr-only">불러오는 중</span>
</span>
```

## 하지 말 것

- 한 화면에 스피너를 여러 개 흩뿌리지 않는다.
- 오래 걸리는 일에 스피너만 두지 않는다. 진행률을 알면 `Progress`를 쓴다.

```html
<div class="cherrie-grid cherrie-grid--3 cherrie-grid--gap-8" style="inline-size: min(100%, 240px)">
  <div class="cherrie-card"><div class="cherrie-card__body"><span class="cherrie-spinner" aria-hidden="true"></span></div></div>
  <div class="cherrie-card"><div class="cherrie-card__body"><span class="cherrie-spinner" aria-hidden="true"></span></div></div>
  <div class="cherrie-card"><div class="cherrie-card__body"><span class="cherrie-spinner" aria-hidden="true"></span></div></div>
</div>
```

