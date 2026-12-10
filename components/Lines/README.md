쪽 여백과 본문 최대 폭을 세 줄 이름(끝에서 끝 `bleed`, 본문 폭 `content`, 글 폭 `text`)으로 주는 폭 선이다. 좌우 여백 식 「쪽 여백과 (폭 − 최대 폭) ÷ 2 중 큰 값」이 이 한 곳에만 있다.

## 언제 쓰나

- 영역 틀(`Frame`)의 영역 안, 또는 쪽 전체에 본문 폭과 쪽 여백을 줄 때 쓴다. 막대와 본문이 같은 폭 선을 쓰면 막대 제목과 쪽 제목이 같은 세로선에 선다.
- 바탕은 화면 끝까지 가고 글은 본문 폭에 서는 띠(랜딩의 절)를 만들 때 쓴다. 띠 자식을 `data-span="bleed"`로 두고 그 안에 다시 폭 선을 둔다.
- 가입·로그인처럼 칸이 하나인 쪽은 폭 선 하나로 된다(`--cherrie-lines-max: 400px`).

### 쓰지 않을 때

- 칸을 나누어야 하면(탐색 칸, 옆 칸) `Frame`을 쓴다. 폭 선은 한 칸 안의 가로 여백과 최대 폭만 정한다.
- 카드 안, 대화상자 본문 안처럼 이미 안쪽 여백이 있는 상자에는 쓰지 않는다.

## 마크업

```html
<main data-region="main">
  <div class="cherrie-lines">
    <header class="cherrie-page-header">…</header>
    <div class="cherrie-grid cherrie-grid--3">…</div>
    <p>설명 문단도 본문 줄 끝까지 간다. 격자와 같은 오른쪽 끝에 선다.</p>
  </div>
</main>

<!-- 띠: 바탕은 끝까지, 안쪽 글은 바깥과 같은 본문 줄 -->
<div class="cherrie-lines" data-pad="0" data-gap="0">
  <section data-span="bleed" data-surface="subtle">
    <div class="cherrie-lines" data-pad="band">…</div>
  </section>
</div>
```

- 글 묶음은 따로 폭을 자르지 않는다(`Page` 「글 폭」). 한 줄을 짧게 둘 화면은 폭 선 자체를 `data-max="text"`로 둔다(가입, 대화, 받은편지함 읽기 창). 자식의 `data-span="text"`는 랜딩 첫 화면 제목 묶음처럼 그 덩어리 하나만 좁게 세우는 예외다. 나란한 표·격자 옆 문단에 달면 오른쪽 끝선이 둘이 된다.
- 폭 선은 열 셋인 격자다. `[bleed-start] 쪽 여백 이상 [content-start] 최대 폭까지 [content-end] 쪽 여백 이상 [bleed-end]`. 자식은 기본으로 `content` 열에 선다.
- 자식 사이 세로 간격은 `gap-section`, 위아래 여백은 쪽 위·아래 여백(`page-pad-top`·`page-pad-bottom`)이 기본이다.
- 폭 선은 맥락 변수 `--cherrie-bleed-inline`(쪽 여백 값)을 내보낸다. 좁은 폭에서 화면 끝까지 붙는 부품(표, 카드 목록)이 음수 여백으로 쓴다.

## 속성

| 속성 | 다는 곳 | 값 | 하는 일 |
|---|---|---|---|
| `data-max` | 폭 선 | 없음 · `text` · `wide` · `none` | 본문 최대 폭. 없으면 `content-max`(1200), `text`는 글 폭 `measure`(680), `wide`는 `wide-max`(본문 + 옆 칸 둘, 1680), `none`은 쪽 여백만 두고 끝까지 |
| `data-pad` | 폭 선 | 없음 · `0` · `band` | 위아래 여백. `0`은 막대·띠 묶음처럼 바깥이 여백을 정할 때, `band`는 띠 하나의 위아래(`band-pad`) |
| `data-gap` | 폭 선 | 없음 · `0` · `tight` · `item` · `group` · `block` | 자식 사이 세로 간격. 역할 이름만 받고 값은 밀도가 정한다. 없으면 `gap-section` |
| `data-span` | 폭 선의 자식 | `bleed` · `text` | `bleed`는 끝에서 끝까지(띠 바탕, 끝까지 붙는 그림), `text`는 글 폭에서 멈춘다 |
| `data-surface` · `data-line` | 폭 선 | `Frame`과 같다 | 폭 선 자체의 바탕과 가장자리 선 |
| `--cherrie-lines-max` | 폭 선 | 길이 | `data-max` 밖의 최대 폭(가입 폼 400 등) |
| `--cherrie-lines-gap` · `--cherrie-lines-pad-top` · `--cherrie-lines-pad-bottom` | 폭 선 | 길이 | 간격·여백을 역할 밖 값으로 줄 때. 새 화면은 `data-gap`·`data-pad`를 쓴다 |

- 매개변수(`--cherrie-lines-max`·`--cherrie-lines-gap`·`--cherrie-lines-pad-*`)는 물려주지 않는다(`@property … inherits: false`). 띠의 간격 0이 안쪽 폭 선으로 새지 않는다.

## 접기

폭 선은 따로 접히지 않는다. 폭이 좁아지면 가운데 열이 줄고 양옆 열이 쪽 여백만 남는다. 영역 틀이 768 미만으로 좁아지면 틀이 영역 안의 쪽 여백 셋을 좁은 값으로 바꿔 끼우므로, 폭 선도 그 값을 쓴다.

## 접근성

- 폭 선은 모양만 정하고 뜻을 더하지 않는다. 쪽 구조(`main`, `section`, 제목 순서)는 안의 요소가 맡는다.
- 자식 순서가 곧 읽는 순서다. `data-span`은 폭만 바꾸고 순서를 바꾸지 않는다.

## 움직임

없다.

## 소비자가 주는 것

- 안에 넣을 내용. 자식 사이 간격은 `data-gap`, 위아래 여백은 `data-pad`로 고른다.

## 해야 할 것

- 막대(`head` 영역)와 본문(`main` 영역)에 같은 `data-max`의 폭 선을 둔다. 막대 폭 선은 `data-pad="0"`이다.
- 띠 바탕은 `data-span="bleed"` 자식이 갖고, 그 안의 폭 선이 글을 본문 줄에 세운다.

```html
<div class="cherrie-lines" data-pad="0" data-gap="0" style="--cherrie-content-max: 200px; inline-size: min(100%, 320px)">
  <section data-span="bleed" style="background: var(--cherrie-bg-subtle)">
    <div class="cherrie-lines" data-pad="0" style="--cherrie-content-max: 200px; padding-block: var(--cherrie-space-12)">
      <p style="margin: 0; background: var(--cherrie-surface)">바탕은 끝까지, 글은 본문 줄에</p>
    </div>
  </section>
</div>
```

## 하지 말 것

- 자식에 `padding-inline`이나 `max-width`를 따로 주어 본문 줄을 다시 만들지 않는다. 같은 쪽의 막대·표·띠가 서로 다른 세로선에 선다.
- 폭 선 안에 `Container`를 또 겹치지 않는다. 쪽 여백이 두 번 들어간다.

```html
<div class="cherrie-lines" data-pad="0" style="inline-size: min(100%, 320px)">
  <div class="cherrie-container"><p style="margin: 0">여백이 두 번 들어간 글</p></div>
</div>
```
