화면을 머리·탐색·목록·본문·옆 칸·아래 줄 여섯 영역으로 나누는 영역 틀이다. 영역을 격자 하나에 놓고 접기·스크롤·붙기·겹침 순서를 틀이 한 번만 계산한다. 배치마다 다른 것은 「영역이 어느 칸에 걸치나」 한 값뿐이다.

## 언제 쓰나

- 화면의 큰 칸(탐색 칸, 목록 칸, 본문, 상세·목차 옆 칸, 막대, 입력 줄)을 나눌 때 쓴다. 앱 화면, 문서 쪽, 메일처럼 세 칸인 화면, 편집기, 대화 화면, 대화상자 안의 설정 화면이 모두 이 틀 하나로 된다.
- 틀 안에 다시 틀을 둘 수 있다. 편집기의 본문 칸 안에 도구 막대·바탕·속성 칸을 둔 틀, 대화 화면의 본문 칸 안에 대화와 입력 줄을 둔 틀이 그 예다.
- 조립 예시 아홉 개가 `examples/layouts/`에 있다. 설계와 옮기기 단계는 `docs/layout.md`에 있다.

### 쓰지 않을 때

- 본문 폭과 쪽 여백만 필요하면 `Lines`(폭 선)를 쓴다. 랜딩·가입 화면처럼 칸이 하나인 쪽은 `Lines`만으로 된다.
- 카드 안, 표 칸 안 같은 작은 상자의 배치는 `Stack`·`Cluster`·`Grid`가 맡는다.

## 마크업

```html
<a class="cherrie-skip" href="#main">본문으로 건너뛰기</a>
<div class="cherrie-frame" data-cherrie="frame" data-arrange="app" data-scroll="regions">
  <header data-region="head" data-line="bottom">
    <div class="cherrie-lines" data-pad="0">
      <div class="cherrie-cluster cherrie-cluster--between">
        <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-frame-open popovertarget="app-nav" aria-label="메뉴 열기">…</button>
        <p>제품팀</p>
        <button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm">새 이슈</button>
      </div>
    </div>
  </header>
  <nav data-region="nav" id="app-nav" popover data-surface="side" aria-label="주 메뉴">
    <div class="cherrie-sidebar">…</div>
  </nav>
  <main data-region="main" id="main" tabindex="-1">
    <div class="cherrie-lines">…</div>
  </main>
</div>
```

- 틀은 `cherrie-frame` 하나다. 영역은 틀의 바로 아래 자식에 `data-region`을 단다. 영역 안의 여백과 본문 폭은 영역이 아니라 안쪽 `cherrie-lines`가 준다.
- 영역 요소는 뜻에 맞는 태그를 쓴다. 머리는 `header`, 탐색은 `nav`, 본문은 `main`(바깥 틀에 하나), 옆 칸은 `aside`, 아래 줄은 `footer`다. 안쪽 틀의 본문 영역은 `div`나 `section`이다.

## 영역

| 영역 | 놓이는 칸 | 폭 | 쓰임 |
|---|---|---|---|
| `head` | 맨 윗줄 | 틀 폭(앱형은 탐색 칸 오른쪽) | 막대, 도구 막대, 쪽 머리 |
| `nav` | 왼쪽 첫 열 | `--cherrie-nav-size`, 기본 `side-width`(240) | 주 탐색. `popover`를 달면 좁은 폭에서 서랍이 된다 |
| `sub` | 둘째 열 | `--cherrie-sub-size`, 기본 `sub-width`(360) | 목록 칸(메일 목록, 대화 목록) |
| `main` | 셋째 열 | 남는 폭 전부 | 본문 |
| `aside` | 넷째 열 | `--cherrie-aside-size`, 기본 `aside-width`(320). 읽는 쪽은 `side-width`(240) | 상세, 속성, 목차 |
| `foot` | 맨 아랫줄 | 틀 폭(앱형은 탐색 칸 오른쪽) | 입력 줄, 상태 줄, 쪽 바닥글 |

- 열은 탐색·목록·본문·옆 칸 넷, 줄은 머리·내려온 칸(`stack`)·가운데·아래 넷이다. `stack` 줄은 옆 칸이 접혀 머리와 본문 사이로 내려올 때만 쓰고 평소에는 높이 0이다. 옆 열은 폭이 `auto`라 영역이 없거나 `hidden`이면 폭이 0이 된다.
- 기본 배치는 `"head head head head" "stack stack stack stack" "nav sub main aside" "foot foot foot foot"`이다. `--cherrie-frame-areas`도 이 네 줄 꼴로 준다.
- 영역은 모두 쌓임 맥락이다(`isolation: isolate`). 본문 안의 어떤 `z-index`도 머리 위로 올라오지 못한다.
- 영역의 외자식(사이드바, 목록, 폼)은 영역 폭을 채운다. 칸 폭은 틀이 정하고, 자식은 자기 기본 폭을 들고 오지 않는다.

## 속성

| 속성 | 다는 곳 | 값 | 하는 일 |
|---|---|---|---|
| `data-arrange` | 틀 | 없음 · `app` · `read` | 영역이 걸치는 칸. 없으면 머리·아래 줄이 틀 폭 전체, `app`은 탐색 칸이 위에서 아래까지, `read`는 옆 칸(목차)이 머리 높이에서 시작해 본문 끝까지 따라온다 |
| `data-scroll` | 틀 | 없음 · `regions` · `page` | 스크롤 주인. 없으면 틀은 스크롤을 모른다(쪽 안의 틀, 대화상자 안의 틀). `regions`는 틀이 부모 높이를 채우고 영역마다 스크롤한다. `page`는 창이 스크롤하고 머리가 위에 붙는다 |
| `--cherrie-frame-areas` | 틀 | `grid-template-areas` 네 줄 | `data-arrange` 밖의 배치. 영역 이름 여섯과 `stack`, 4열 × 4행 순서는 그대로 두고 걸치는 칸만 바꾼다 |
| `--cherrie-frame-gap` | 틀 | 길이 | 본문과 옆 칸 사이. 기본 0, 읽는 쪽은 `gap-aside` |
| `--cherrie-nav-size` · `--cherrie-sub-size` · `--cherrie-aside-size` | 틀 | 길이 | 칸 폭 |
| `popover` | `nav` 영역 | — | 좁은 폭에서 같은 요소가 서랍이 된다. 넓은 폭에서는 격자 칸에 선다 |
| `data-fold-at` | `popover` 영역, `aside` | `md` · `lg` | 접는 틀 폭. 서랍은 기본 `md`(768), `lg`면 1024. 옆 칸은 기본 1024, `md`면 768 |
| `data-fold` | `aside` · `sub` | `over` · `stack` · `swap` | 접힌 모양. 아래 「접기」 |
| `data-frame-open` | 단추 | — | 서랍을 여는 단추. 틀이 접혔을 때만 보인다. `popovertarget`으로 서랍 id를 가리킨다 |
| `data-frame-view` | 단추 | `main` · `sub` | `swap`으로 접힌 틀에서 본문·목록 중 하나를 보인다 |
| `data-when` | 아무 요소 | `wide` · `folded` | 틀이 펼쳤을 때만 · 접혔을 때만 보인다 |
| `data-track="main"` | `head` | — | 머리 안쪽을 본문 열 선에 맞춘다. 옆 칸이 열려도 막대 끝 단추가 본문 칸 끝에 선다 |
| `data-surface` | 영역, `cherrie-lines` | `base` · `side` · `subtle` · `card` | 바탕 면. 영역 사이는 바탕 차이나 선 하나로만 나눈다 |
| `data-line` | 영역, `cherrie-lines` | `top` · `bottom` · `start` · `end`(여럿 가능) | 영역 가장자리 선 |
| `data-stick` | 영역 안 아무 요소 | — | 가장 가까운 스크롤 주인의 위 끝에 붙는다. 가려지는 높이(`--cherrie-inset-top`)는 틀이 정한다. `--cherrie-stick-gap`으로 더 띄운다 |
| `data-grow` | 세로 흐름의 자식 | — | 남는 높이를 받는다(대화 + 입력 칸) |

## 접기

접는 기준은 화면 폭이 아니라 틀 상자의 폭이다(`container: cherrie-frame`). 막대의 메뉴 단추와 탐색 칸이 같은 상자에 묻으므로, 둘이 다른 폭에서 접히는 일이 없다. 대화상자나 견본 상자처럼 화면보다 좁은 자리에 둔 틀도 자기 폭으로 접힌다.

- 경계는 둘이다. `md` 768과 `lg` 1024다. 표기는 한 벌로, 넓은 쪽은 `min-width: N`, 좁은 쪽은 `max-width: N − 0.02`다.
- 서랍(`popover` 탐색 칸): 768 미만에서 칸이 숨고 막대의 `data-frame-open` 단추가 보인다. 단추를 누르면 같은 요소가 최상위 층에 왼쪽 서랍(`drawer-width` 288)으로 열린다. 닫기, Esc, 바깥 누르기는 브라우저 `popover`가 한다. 포커스 옮기기는 틀 스크립트가 한다(아래 「행동」).
- `over`(옆 칸): 1024 미만에서 옆 칸이 본문 칸 위에 겹쳐 끝에 붙는다(`--cherrie-z-panel`, 그림자). 768 미만에서는 본문 폭 전부를 덮는다.
- `stack`(옆 칸): 접히면 머리와 본문 사이 줄(`stack`)로 내려온다. 읽는 쪽(`read`)은 본문 608 + 사이 48 + 목차 240 = 896 미만에서 내려온다. 내려온 칸 안의 `data-stick`은 붙지 않는다.
- `swap`(목록 칸): 768 미만에서 목록과 본문을 한 칸씩 본다. 틀의 `data-view="main"`이면 본문, 아니면 목록이다. 목록 행의 `data-frame-view="main"` 단추와 본문의 `data-frame-view="sub"`(돌아가기) 단추가 바꾼다. 넓은 폭에서 돌아가기 단추는 숨는다.
- 768 미만에서 영역 안의 쪽 여백 셋(`--cherrie-page-gutter`·`--cherrie-page-pad-top`·`--cherrie-page-pad-bottom`)은 좁은 값으로 바뀐다. 화면이 넓어도 틀이 좁으면 좁은 여백이다.

## 행동

`data-cherrie="frame"`이 달린 틀의 행동 층이 CSS에 없는 셋만 맡는다.

- 서랍이 열린 동안 틀의 다른 영역을 `inert`로 둔다. `popover`는 뒤를 비활성으로 만들지 않기 때문이다.
- 서랍이 열리면 포커스를 서랍 안 현재 항목(`aria-current`)으로, 없으면 첫 항목으로 옮긴다. 연 단추가 든 머리 영역도 `inert`가 되므로 옮기지 않으면 포커스가 `body`로 빠진다.
- 서랍이 열린 동안 Tab은 서랍 끝에서 처음으로, Shift+Tab은 처음에서 끝으로 돈다. `popover`는 Tab을 가두지 않는다.
- 서랍이 닫힐 때는 `beforetoggle`에서 `inert`를 먼저 푼다. 그래서 Esc로 닫으면 브라우저가 연 단추로 포커스를 돌려준다. 바깥을 눌러 닫아 포커스가 `body`에 남으면 틀 스크립트가 연 단추로 돌려준다.
- 서랍이 열린 채 틀이 접는 폭 이상으로 넓어지면 서랍을 닫는다.
- `data-frame-view` 단추를 누르면 틀의 `data-view`를 바꾸고, 바뀐 칸의 첫 제목이나 현재 항목으로 포커스를 옮긴다.
- 건너뛰기 링크(`cherrie-skip`)의 대상이 `swap`으로 숨은 본문 칸이면, 지금 보이는 `swap` 칸(목록)으로 건너뛴다.

## 접근성

- 바깥 틀의 본문 영역은 `main`에 `id`와 `tabindex="-1"`을 단다. `body` 맨 앞의 `cherrie-skip` 링크가 이 영역으로 건너뛴다. 건너뛰기 링크는 포커스를 받을 때만 왼쪽 위에 나온다. 768 미만에서 `swap`이 본문 칸을 숨긴 동안에는 보이는 목록 칸으로 건너뛴다.
- 탐색 영역은 `nav`에 `aria-label`을 단다. 서랍을 여는 단추는 `aria-label`(「메뉴 열기」)을 단다. 서랍이 열리면 포커스가 서랍 안으로 가고, Tab이 서랍 안에서만 돈다. Esc로 닫으면 포커스가 연 단추로 돌아온다. `tools/capture/test-frame-checks.mjs`가 조립 예시 일곱 개에서 이 셋을 시험한다.
- 영역이 스크롤하는 틀(`regions`)에서 각 영역은 자기 스크롤을 가진다. 키보드 사용자는 영역 안의 요소로 들어가면 그 영역을 스크롤할 수 있다.
- `swap`으로 칸을 바꾸면 포커스가 새 칸의 제목으로 간다. 화면 읽기 프로그램 사용자가 바뀐 칸을 바로 듣는다.
- 영역의 순서는 마크업 순서다(머리 → 탐색 → 목록 → 본문 → 옆 칸 → 아래 줄). 격자 칸 순서와 같아 Tab 순서와 보이는 순서가 어긋나지 않는다.

## 움직임

- 서랍이 열릴 때 왼쪽에서 `distance-large`만큼 밀려 들어오며 나타난다(`duration-medium`). 움직임 줄이기 설정에서는 공통 규칙이 움직임을 끈다.

## 소비자가 주는 것

- 영역 요소와 그 안의 내용. 영역 안 여백과 본문 폭은 `cherrie-lines`로 준다.
- 서랍 id와 여는 단추의 `popovertarget`, 단추 이름.
- 틀이 스크롤 주인일 때(`regions`) 틀의 높이. `body`의 바로 아래 자식이면 `100dvh`를 저절로 받는다. 안쪽 틀은 부모가 높이를 준다.

## 해야 할 것

- 배치가 `data-arrange` 둘에 없으면 `--cherrie-frame-areas` 한 줄로 걸치는 칸만 바꾼다. 새 `display: grid`를 쓰지 않는다.
- 머리와 본문은 같은 폭 선(`cherrie-lines`)을 쓴다. 그래야 막대 제목과 쪽 제목이 같은 세로선에 선다.
- 붙어야 하는 요소(표 머리, 목차)는 `data-stick`을 단다. `top` 값을 직접 계산하지 않는다.

```html
<div class="cherrie-frame" data-cherrie="frame" style="--cherrie-aside-size: 96px; block-size: 160px; border: 1px solid var(--cherrie-border)">
  <header data-region="head" data-line="bottom"><div class="cherrie-lines" data-pad="0"><p style="margin: 0; padding-block: var(--cherrie-space-8)">막대</p></div></header>
  <main data-region="main"><div class="cherrie-lines" data-pad="0"><p style="margin: 0; padding-block: var(--cherrie-space-8)">본문</p></div></main>
  <aside data-region="aside" data-line="start"><p style="margin: 0; padding: var(--cherrie-space-8)">옆 칸</p></aside>
</div>
```

## 하지 말 것

- 화면 폭 조건(`@media (max-width: …)`)으로 탐색 칸을 숨기고 막대 단추를 따로 보이지 않는다. 둘이 다른 폭에서 바뀌어 막대만 접힌 화면이 생긴다.
- 영역이나 영역 안 요소에 날 숫자 `z-index`를 주어 머리 위로 올리지 않는다. 뜨는 면은 `popover`나 `<dialog>`로 최상위 층에 띄운다.
- 영역에 `padding`을 주어 여백을 만들지 않는다. 쪽 여백은 안쪽 `cherrie-lines`가 준다.

```html
<div style="display: grid; grid-template-columns: 96px 1fr; block-size: 120px; border: 1px solid var(--cherrie-border)">
  <nav style="padding: 12px; background: var(--cherrie-bg-side)">탐색</nav>
  <main style="padding: 20px 28px">본문 여백을 영역마다 따로 줌</main>
</div>
```
