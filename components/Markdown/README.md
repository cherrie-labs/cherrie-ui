마크다운이 바뀐 HTML 을 시스템 글꼴과 간격으로 읽게 하는 글 스타일 `cherrie-prose` 와, 변환·정화·렌더를 한 번에 하는 `Cherrie.markdown.render` 다.

## 언제 쓰나

- 도움말·공지·README 처럼 마크다운으로 쓴 글을 화면에 보일 때 쓴다.

### 쓰지 않을 때

- 입력 칸이 있는 화면의 구성에는 쓰지 않는다. 글만 읽히는 영역이다.

## 마크업

```html
<div id="doc" class="cherrie-prose"></div>
<script src=".../marked.min.js"></script>
<script src=".../purify.min.js"></script>
<script>Cherrie.markdown.render('doc', source);</script>
```

- 글자는 밀도 역할을 읽는다. 본문은 `copy-prose`(`compact` 14 · `regular` 16 · `spacious` 17), h2는 `heading-prose-2`(20 · 20 · 26), h3은 `heading-prose-3`(16 · 17 · 20), h4는 본문 크기에 굵기 600이다. 문단 사이는 `gap-block`, 제목 위는 `gap-section`, 제목 아래는 `gap-group`이다.
- 제목(h1~h4)·문단·목록·작업 목록·인용·표·구분선·그림(figure/figcaption)·코드·각주·`kbd`·`mark`·`details` 의 모양이 정해져 있다. 표는 Table 클래스 없이도 같은 모양이다.
- 인용(`blockquote`)은 `Blockquote` 부품과 한 모양이다. 바탕 없이 본문 글자(`text`), 왼쪽에 따옴표 기호(`quotes` fill, `text-3`, 24px), 본문은 기호 폭 + 12px 들여 쓴다. 글 안에 `cherrie-blockquote` 부품을 넣으면 이 규칙은 그 안에 걸리지 않는다(`:where(.cherrie-prose) blockquote:not(.cherrie-blockquote *)`).
- 절 안 짧은 본문은 `cherrie-prose cherrie-prose--nested`로 둔다. 상세 칸·서랍의 「설명」 절처럼 절 제목(`cherrie-section__title`) 아래 놓인 글이면 글 안 제목(`#`~`####`)이 모두 label 크기·굵기 600으로 내려가 절 제목보다 커지지 않는다. 부모 제목보다 큰 자식 제목은 쪽 검사 「제목 순서」(관문)가 잡는다.
- 글 폭은 놓인 칸이 정한다(`Page` 「글 폭」). `cherrie-prose`는 최대 폭을 두지 않아 미리보기·표와 같은 오른쪽 끝에 선다. 한 줄을 짧게 둘 쪽은 칸을 좁힌다(읽는 쪽 `read`의 본문 칸 680). 한글은 `keep-all` 이다.
- 서랍·패널 안에 두는 글은 `cherrie-prose cherrie-prose--sm`(14px, 제목 15px 이하)을 쓴다. 서랍 제목보다 글 제목이 커 보이지 않는다.
- 문단 뒤의 `figure`도 다른 요소처럼 16px 간격이 생긴다. 인라인 코드는 한 덩어리로 다음 줄로 넘어가고(붙임표에서 꺾이지 않는다) 줄 폭보다 긴 코드만 안에서 꺾인다. 표 칸 안의 코드는 꺾지 않고, 모자라면 표가 가로로 스크롤된다. 글 문단은 마지막 줄에 한 어절만 남지 않는다(`cherrie-root`의 `text-wrap-style: pretty`).

## 행동

- `Cherrie.markdown.render(el, source, {sanitize})`: `window.marked` 로 변환하고 **`window.DOMPurify` 로 정화한 뒤에만** 넣는다. `sanitize` 는 DOMPurify 설정 객체로, 허용을 더할 때만 준다. 정화를 끌 수는 없다.
- DOMPurify 가 없으면 렌더를 거부하고 콘솔에 경고하며 원문을 글자로 보인다.
- 제목에는 id 와 앵커(`#`)가 붙는다. 가리키면 나타난다.
- 따옴표 제목(`![대체](x.png "설명")`, `[글](url "설명")`)은 `title` 말풍선으로 남기지 않는다. 휴대폰에는 마우스 올림이 없다. 문단에 그림 하나만 있으면 제목이 `figcaption` 이 된다. 글 사이 그림과 링크는 제목을 지우고, 요소 바로 뒤에 「(설명)」 글자(`cherrie-prose__title-note`)로 붙인다. 링크 글자와 같은 제목은 지우기만 한다.
- ```` ```mermaid ```` 코드 블록은 Mermaid 뷰어로, 다른 코드 블록은 CodeBlock 으로 감싼다. 뷰어는 Armatura 렌더(Diagram 규칙, 흐름도·상태도·시퀀스의 지원 문법)를 먼저 시도하고, 지원 밖이면 mermaid 라이브러리로 그린다. 글 요소에 `data-mermaid-renderer="mermaid"` 를 주거나 `render(el, src, {mermaid: "mermaid"})` 로 부르면 Mermaid 로 강제한다. 뷰어(Mermaid 컴포넌트)가 없으면 Diagram 그림만 직접 넣고, 지원 밖이면 코드 블록으로 남는다. mermaid 라이브러리는 지원 밖 종류에만 필요하다.
- `data-cherrie="markdown"` 요소 속 `<script type="text/markdown">` 도 같은 길로 그린다.

## 움직임

- 앵커 `#` 나타남: `duration-quick`, `ease-smooth-out`, 투명도만.

## 소비자가 주는 것

- 마크다운 원문, marked·DOMPurify(필수), highlight.js·mermaid(코드·다이어그램을 쓸 때).
- 각주는 marked 가 만들지 않는다. `sup` 링크와 `ol.footnotes` 를 HTML 로 직접 적는다.

## 해야 할 것

- 그림에는 대체 글을 적고, 설명이 필요하면 따옴표 제목을 단다. 문단에 그림 하나만 있으면 제목이 `figcaption` 이 된다.
- 마크다운은 늘 `render` 를 거쳐 넣는다. 사용자가 쓴 글이면 더 그렇다. 정화 설정을 넓힐 땐 허용할 태그를 하나씩 적는다.

```html
<figure style="margin: 0">
  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='72'/%3E" width="160" height="72" alt="3분기 매출 막대 그래프" style="background: var(--cherrie-surface-sunken)">
  <figcaption class="cherrie-text cherrie-text--sm cherrie-text--muted">3분기 매출은 지난 분기보다 12% 늘었다</figcaption>
</figure>
```

## 하지 말 것

- 글 묶음에 최대 폭을 따로 달아 본문 칸보다 좁게 자르지 않는다. 표·미리보기만 칸 끝까지 가서 한 쪽의 오른쪽 끝선이 들쭉날쭉하다. 줄이 길어 읽기 어려우면 칸을 좁힌다. 캡처 관문 「오른쪽 끝선 어긋남」이 잡는다.
- **정화 없이 `innerHTML` 에 변환 결과를 넣지 않는다.** marked 는 HTML 을 걸러 주지 않아 스크립트가 그대로 실행될 수 있다.
- `render` 를 부르지 않고 `marked.parse` 결과를 직접 붙이지 않는다.

```html
<div class="cherrie-prose" style="max-inline-size: 60%">
  <p>글 묶음만 따로 좁게 자르면 옆의 표·미리보기는 칸 끝까지 가고 이 문단만 먼저 끊겨, 한 쪽의 오른쪽 끝선이 둘이 된다.</p>
</div>
```

