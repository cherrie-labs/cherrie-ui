Mermaid 문법으로 쓴 흐름도·시퀀스·상태도를 그리는 틀이다. 머리줄(제목·「다이어그램/원문」 탭·확대·축소·맞추기·원문 복사)과 그림 밑 설명(figcaption), 그리는 중·문법 오류 상태를 갖는다.

## 언제 쓰나

- 사용자가 쓴 마크다운 속 그림을 빨리 보일 때, 흐름·순서·상태 전이를 글로 먼저 적어 보는 초안에 쓴다.

### 쓰지 않을 때

- 설명·발표·문서의 대표 그림에는 쓰지 않는다. 그런 그림은 [Diagram](../Diagram/README.md)으로 다시 그린다(지원 문법이면 이 틀이 이미 Diagram 모양으로 그린다). Mermaid 원본 렌더는 자리를 자동으로 잡아서 선이 꼬이거나 라벨이 선과 붙을 수 있고, 한 그림의 초점을 고르는 일도 사람이 해야 한다. diagram-design의 import-mermaid 철학처럼 변환하지 말고 다시 그린다.
- 같은 내용을 Diagram으로 그리면 어떻게 달라지는지는 [Diagram 미리보기](../Diagram/preview.html)의 「아키텍처」 그림과 이 컴포넌트 미리보기의 「주문 조회 경로」를 견준다.
- 데이터를 읽는 차트는 이 컴포넌트가 아니라 차트 도구의 몫이다.

## 렌더 순서

1. **Armatura 렌더 먼저.** 원문이 흐름도·상태도·시퀀스의 지원 문법이면 `Cherrie.diagram.fromMermaid` 가 [Diagram](../Diagram/README.md) 규칙대로 직접 그린다(라이브러리 없이, 지원 문법과 무시하는 문법은 Diagram README). 이 틀의 「다이어그램/원문」 탭·확대·축소·맞추기·원문 복사는 두 렌더에서 똑같이 동작한다. Armatura 렌더는 클래스로 칠해서 테마가 바뀌어도 다시 그리지 않는다. 처음에는 상자 폭에 맞추되 두 렌더 모두 70%까지만 저절로 줄인다(상자 글자 13px가 9px 남짓). 그보다 더 줄여야 들어가는 넓은 그림은 100%로 두고(글자를 읽을 수 있는 크기로) 스크롤하며, 「화면에 맞추기」를 누르면 그때는 끝까지 줄인다. 그래서 390px 화면에서 조금 넓은 상태도가 이름표가 잘린 채 열리지 않는다.
2. **지원 밖이거나 읽지 못하면 Mermaid 렌더.** 간트·파이 같은 종류, 지원하지 않는 문법, ELK 를 불러오지 못한 경우가 여기로 온다. 아래 「겉모양」 이하는 이 렌더 이야기다.
3. **강제.** `data-renderer="mermaid"` 를 주면 1번을 건너뛰고 Mermaid 로 그린다. 어느 쪽이 그렸는지는 `data-renderer-used` 속성에 `armatura` 또는 `mermaid` 로 남는다.

```html
<figure data-cherrie="mermaid" data-renderer="mermaid" data-title="강제 Mermaid">…</figure>
```

Armatura 렌더가 쓰는 ELK 는 무거워서 흐름도·상태도를 처음 그릴 때만 불러온다.

## 마크업

```html
<figure data-cherrie="mermaid" data-title="주문 조회 경로">
  <script type="text/plain" data-mermaid-src>
    flowchart LR
      accTitle: 주문 조회 경로
      accDescr: 요청이 주문 서비스에서 캐시로 간다.
      O[주문 서비스] -- 읽기 --> C[(캐시)]
      classDef focal stroke-width:1.2px
      class C focal
  </script>
</figure>
```

## 겉모양

Diagram과 최대한 같은 규칙으로 칠한다. 자동 배치 자체는 바꿀 수 없다.

- 노드 바탕 `surface`, 테두리 `border-strong`, 글자 `text`. 선과 화살표는 `text-2`, 선 라벨의 바탕은 `surface`라 선이 비치지 않는다. 글꼴은 `font-sans`, 노드 13px·선 라벨 12px.
- 모서리는 6(영역 8), 그림자·그라데이션 없음. 강조색은 기본으로 쓰지 않는다.
- 연결은 곡선 대신 직각(`curve: 'step'`)이고 간격은 노드 48·단 80이다. 상태도의 전이선은 라이브러리가 곡선으로만 그려서 바꿀 수 없다.
- 시퀀스는 같은 색 규칙이다. 참여자 상자는 `surface`, 생명선은 점선, 활성 막대와 노트는 `surface-sunken`, 메시지 글자는 12px이다.
- 색은 CSS 변수로 입히므로 `data-theme`이 바뀌면 그림이 새 색으로 다시 그려진다.

### 초점 하나 고르기

초점은 사용자가 정할 때만 `accent`를 쓴다. 원문에 `focal`이라는 클래스를 달면 된다.

```
flowchart LR
  A[요청] --> B[캐시]
  classDef focal stroke-width:1.2px
  class B focal
```

한 그림에 한두 노드만 단다. `style`·`classDef`에 색을 적지 않는다(아래 「하지 말 것」). 색은 컴포넌트가 칠한다.

## 행동

- `data-cherrie="mermaid"` 가 `window.mermaid` 를 `securityLevel: 'strict'`, `theme: 'base'` 로 초기화한다. `themeVariables` 는 지금 계산된 CSS 변수(`--cherrie-surface`, `--cherrie-text`, `--cherrie-border-strong`, `--cherrie-font-sans` 등)에서 읽는다.
- 화면에 들어올 때 그린다(IntersectionObserver). 그리는 중에는 Skeleton 이 보인다. 틀의 `data-status` 가 `idle`(아직 안 그림)·`loading`(그리는 중)·`drawn`(그림)·`error`(문법 오류) 중 지금 상태를 알린다. 캡처 도구는 `idle` 인 틀을 `__armaturaMermaid.redraw()` 로 그리게 하고 `drawn`·`error` 가 될 때까지 기다린다.
- `data-theme` 이 바뀌면 다시 그린다.
- 그림 `svg`는 `role="img"`다. 원문에 `accTitle`·`accDescr` 가 있으면 라이브러리가 단 제목·설명 연결을 쓰고, 없으면 `data-title` 로 `aria-label` 을 단다.
- 그림 밑 설명(`figcaption`)은 `data-caption` 이 먼저이고, 없으면 `accDescr` 문장이다. 둘 다 없으면 만들지 않는다.
- 확대·축소는 25%씩(25~300%), 맞추기는 상자 폭에 맞춘다. 상자보다 넓으면 상자 안에서 스크롤한다. 그림에 포커스를 두고 `+`·`-`·`0` 으로도 바꾼다.
- 문법 오류는 Alert danger 모양 상자에 오류 메시지와 원문 줄 번호를 보인다. 「원문」 탭은 항상 열린다.
- 탭은 좌우 방향키로 옮긴다. 명령형으로는 `Cherrie.mermaid.create(source, {title})` 가 요소를 만든다.

## 움직임

- 그림 나타남: `duration-slow`, 흐림 `blur-small`, `ease-in-out`(Skeleton 과 같다).
- 확대·축소: `transform: scale`, `duration-quick`, `ease-smooth-out`.

## 소비자가 주는 것

- Mermaid 원문과 `data-title`. mermaid 10 라이브러리(필요한 화면에서만 늦게 불러온다).

## 해야 할 것

- 선택지·조건에는 화살표 라벨을 단다(`A -- 예 --> B`). 라벨 없는 분기는 읽는 사람이 추측해야 한다.
- 원문에 `accTitle`·`accDescr` 를 적는다. 화면 낭독기가 그림의 제목과 설명을 읽고, 그림 밑 설명도 된다.
- 노드는 9개 안팎으로 둔다. 넘으면 그림을 나눈다.
- mermaid 는 3MB 가량이라 무겁다. 다이어그램이 있는 화면에서만 스크립트를 늦게 불러온다.
- 엄격 모드(strict)를 유지한다.

```html
<figure class="cherrie-code-block"><pre><code>flowchart LR
  accTitle: 주문 승인 흐름
  A[주문] --> B{재고 있음?}
  B -- 예 --> C[출고]
  B -- 아니요 --> D[입고 대기]</code></pre></figure>
```

## 하지 말 것

- 색을 원문 `style` 줄로 하나씩 박지 않는다. 테마가 바뀔 때 따라오지 않는다.
- `securityLevel` 을 `loose` 로 풀지 않는다. 원문 속 HTML 과 클릭 동작이 열린다.
- 사용자가 쓴 원문을 검증 없이 믿지 않는다. 오류는 이 컴포넌트가 상자로 받는다.
- 발표·문서의 대표 그림을 머메이드로 두지 않는다. Diagram 으로 다시 그린다.

```html
<figure class="cherrie-code-block"><pre><code>flowchart LR
  A[주문] --> B[출고]
  style A fill:#ffd400
  style B fill:#00b3a4</code></pre></figure>
```

## 크기

그림은 기본으로 전체 높이를 보인다. 높이를 묶으려면 `data-max="480px"`처럼 준다. 그림이 틀보다 넓으면 한글 글자를 12px 아래로 줄이지 않으려고 가로 스크롤로 두고, 틀 아래에 「옆으로 넘겨 보아야 합니다」를 띄운다. 「화면에 맞추기」를 누르면 줄여서 맞춘다. 좁은 화면에 들어갈 그림은 `flowchart TD`(위에서 아래)로 쓰는 편이 낫다.
