손으로 자리를 잡아 그리는 편집용 다이어그램이다. 설명하는 글, 발표, 문서의 대표 그림에 쓴다. 인라인 SVG 위에 `ui-diagram__*` 클래스로 색과 글꼴을 입히고, 값은 전부 토큰에서 온다. 밝은 테마와 어두운 테마를 같은 마크업으로 따라간다.

디자인 규칙은 [diagram-design](https://github.com/cathrynlavery/diagram-design)(cathrynlavery, MIT)의 철학을 Armatura 토큰에 맞춘 것이다.

## 언제 쓰나

- 한 가지 주장을 보여 주는 그림이 필요할 때 쓴다. 시스템이 어떻게 이어지는지, 분기가 어떻게 갈리는지, 무엇이 바뀌었는지.
- 자동으로 배치되는 빠른 초안이 필요하면 [Mermaid](../Mermaid/README.md)를 쓴다. 사용자가 쓴 마크다운 속 그림이 그 경우다.
- 머메이드로 시작한 그림을 발표나 문서에 싣게 되면 변환하지 말고 Diagram으로 다시 그린다. 같은 내용을 두 방식으로 비교하려면 이 컴포넌트의 [미리보기](preview.html)의 「아키텍처」 그림과 Mermaid 미리보기의 「주문 조회 경로」를 나란히 본다.
- 데이터를 읽는 차트는 이 컴포넌트가 아니다.

### 그리기 전에

문단이나 표로 말이 되면 그리지 않는다. 그림이 이기는 경우는 관계(누가 누구를 부르는가), 순서, 전후 차이를 한눈에 보여야 할 때뿐이다. 그림 하나는 주장 하나만 말한다.

## 마크업

```html
<figure class="ui-diagram">
  <div class="ui-diagram__scroll" role="region" aria-labelledby="dg-cap" tabindex="0">
    <svg class="ui-diagram__svg" style="--_w:480px" viewBox="0 0 480 160"
         role="img" aria-labelledby="dg-title dg-desc">
      <title id="dg-title">주문 조회 경로</title>
      <desc id="dg-desc">브라우저 요청이 주문 서비스에서 캐시로 간다.</desc>
      <defs>
        <marker id="dg-arrow" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto">
          <polygon class="ui-diagram__head" points="0 0, 10 4, 0 8"/>
        </marker>
      </defs>
      <!-- 화살표를 먼저, 노드를 나중에 그린다 -->
      <path class="ui-diagram__edge" d="M152,64 H248" marker-end="url(#dg-arrow)"/>
      <rect class="ui-diagram__label-mask" x="184" y="40" width="32" height="16" rx="2"/>
      <text class="ui-diagram__label ui-diagram__label--ko" x="200" y="52" text-anchor="middle">요청</text>
      <rect class="ui-diagram__node-mask" x="24" y="32" width="128" height="64" rx="6"/>
      <rect class="ui-diagram__node ui-diagram__node--external" x="24" y="32" width="128" height="64" rx="6"/>
      <text class="ui-diagram__name" x="88" y="70" text-anchor="middle">브라우저</text>
      <!-- … -->
    </svg>
  </div>
  <figcaption class="ui-diagram__caption" id="dg-cap">그림이 말하는 주장을 한 문장으로.</figcaption>
</figure>
```

- 스크립트가 없다. 좌표는 손으로 잡는다. 자동 배치 라이브러리는 쓰지 않는다.
- SVG 안 `fill`·`stroke`·`font`는 속성으로 쓰지 않고 클래스로 칠한다. 리터럴 색은 쓰지 않는다.
- 가로 스크롤 상자(`ui-diagram__scroll`)가 좁은 화면에서 그림을 줄이지 않고 스크롤하게 한다. 이 상자는 `tabindex="0"`이어야 키보드로 옮길 수 있다. `--_w`에는 viewBox 폭을 그대로 적는다. 더 작게 적으면 글자까지 줄어든다.
- 마커 `id`는 그림마다 접두를 붙인다(`dg-arch-arrow`). 한 문서에 그림이 둘이면 접두가 겹치지 않아야 한다.

## 클래스

| 클래스 | 뜻 |
| --- | --- |
| `__node-mask` | 노드 밑에 까는 불투명 바탕. 화살표가 상자 안으로 비치지 않게 한다 |
| `__node` | 노드 상자(테두리 `text`, 바탕 `surface`). 그림자는 없다 |
| `__node--store` · `--external` · `--async` · `--focal` | 저장소(움푹한 바탕) · 외부(옅은 테두리) · 선택(점선 테두리) · 초점(`accent`) |
| `__tag` · `__tag-text` | 종류 꼬리표. 알약이 아니라 모서리 2의 사각형이고, 글자는 라틴 대문자 8px |
| `__name` · `__sub` | 이름(`font-sans` 600, 12px) · 기술 보조 글자(`font-mono` 9px, 포트·URL 같은 라틴만) |
| `__edge` · `--focal` · `--link` · `--async` | 화살표 · 핵심 경로(`accent`, 2px) · 외부·API(`info`) · 선택·응답·비동기(점선 5 4) |
| `__head` · `--focal` · `--link` | 마커 속 삼각형 |
| `__label-mask` · `__label` · `--ko` · `--focal` · `--link` | 화살표 라벨과 그 마스크 |
| `__zone` · `__zone-label` | 신뢰 경계 같은 영역(점선, `surface-sunken`) |
| `__row-label` · `__rule` · `__legend-text` | 행 이름 · 가는 구분선 · 범례 글자 |

## 역할과 토큰

diagram-design의 색 역할을 이렇게 옮겼다.

| 역할 | 토큰 | 쓰임 |
| --- | --- | --- |
| paper | `surface` | 그림 바탕, 노드 바탕, 라벨 마스크 |
| paper-2 | `surface-sunken` | 영역(zone), 저장소 노드 |
| ink | `text` | 이름, 기본 노드 테두리 |
| muted | `text-2` | 기본 화살표, 보조 글자 |
| soft | `text-3` | 라틴 화살표 라벨, 영역 이름 |
| rule | `border` | 바깥 틀, 구분선 |
| rule-solid | `border-strong` | 외부·선택 노드 테두리, 꼬리표 테두리 |
| accent · accent-tint | `accent` · `accent-soft` | 초점 한두 곳. 노드 바탕은 `accent-soft`, 글자는 `accent-text` |
| link | `info` | 외부 시스템·API 화살표 |

한 테마에서 `accent`와 `info`의 색이 가까우면(기본 스타일이 그렇다) 굵기가 둘을 가른다. 핵심 경로는 2px, 외부 호출은 1.2px이고, 범례가 이 둘을 따로 보인다. 색만으로 뜻을 말하지 않는다.

## 규칙

- **초점은 한 그림에 한두 개.** 모든 상자를 강조하면 아무것도 강조되지 않는다. 노드 하나와 그에 닿는 화살표 하나가 보통이다.
- **연결선은 직각만.** 꺾이는 곳은 반지름 8의 사분원이다. 대각선은 쓰지 않는다. 선은 상자 변에 수직으로 나가고 들어가며, 모서리에서 8px 이상 떨어진 자리에 붙는다.
- **라벨은 선 위가 아니라 곁에.** 라벨 마스크와 선 사이에 6~10px 틈을 둔다. 마스크는 불투명이라 뒤의 선이 비치지 않고, 나중에 그린 노드를 덮지 않는다.
- **겹치지 않는다.** 선끼리 같은 길을 달리지 않는다. 한 변에 여러 연결이 닿으면 12px 이상 떨어진 따로 붙는 점을 쓴다. 상관없는 상자 뒤로 선을 지나가게 하지 않는다. 길이 막히면 돌아가거나 그림을 나눈다.
- **4px 격자.** 상자 위치·폭·높이·간격은 4의 배수다. 글자 크기·모서리 반지름·선 굵기는 예외다.
- **예산.** 한 그림에 상자 9개, 화살표 12개 이하. 넘으면 개요와 세부로 둘로 나눈다. 같은 표기가 반복될 때만 범례를 아래 가로 띠로 둔다.
- **접근성.** `svg`에 `role="img"`와 `aria-labelledby`, 첫 자식 `<title>`, 한 문장의 `<desc>`. 그림 밑 `<figcaption>`은 그림이 말하는 주장을 한 문장으로 쓴다. 제목·설명의 `id`는 그림마다 접두를 붙인다.
- **그림자는 없다.** 면은 테두리로 가른다.

## 한글 라벨

- 한글 이름은 12px 아래로 줄이지 않는다. 안 들어가면 이름을 줄인다.
- 화살표 라벨은 라틴이면 `font-mono` 8px 대문자(`HTTPS`), 한글이면 12px `font-sans` 500에 대문자·자간 없음(`__label--ko`)이다. 한글 라벨의 마스크 높이는 16이다.
- 기술 보조 글자는 번역하지 않고 라틴 그대로 둔다(`nginx :443`).
- 폭은 글자마다 센다. 한글 한 글자는 1em, 라틴·숫자·공백은 0.6em이다. 글자 폭에 여백을 더한 값을 4의 배수로 올림해 상자와 마스크 폭을 정한다. 한글 글자 수만 세면 숫자와 공백이 빠져 상자가 좁아진다.

## 움직임

없다. 읽는 그림은 움직이지 않는다.

## 하지 말 것

- 색을 `fill="#…"`로 박지 않는다.
- 화살표를 상자보다 나중에 그리지 않는다. 선이 상자 위로 올라온다.
- 같은 표기가 한 번뿐인데 범례를 달지 않는다.
- 한 그림에 두 가지 이야기를 담지 않는다.
