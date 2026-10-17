Mermaid 문법으로 쓴 흐름도·시퀀스·상태도를 그리는 틀이다. 머리줄(제목·「다이어그램/원문」 탭·확대·축소·맞추기·원문 복사)과 그리는 중·문법 오류 상태를 갖는다.

## 언제 쓰나

- 흐름·순서·상태 전이를 글로 쓴 원문에서 바로 그릴 때 쓴다.
- 데이터를 읽는 차트는 이 컴포넌트가 아니라 차트 도구의 몫이다.

## 마크업

```html
<figure data-ui="mermaid" data-title="결제 승인 흐름">
  <script type="text/plain" data-mermaid-src>
    flowchart LR
      accTitle: 결제 승인 흐름
      accDescr: 한도를 확인해 승인하거나 거절한다.
      A[결제 요청] --> B{한도 확인}
  </script>
</figure>
```

## 행동

- `data-ui="mermaid"` 가 `window.mermaid` 를 `securityLevel: 'strict'`, `theme: 'base'` 로 초기화한다. `themeVariables` 는 지금 계산된 CSS 변수(`--surface`, `--text`, `--accent`, `--accent-soft`, `--border-strong`, `--font-sans` 등)에서 읽는다.
- 화면에 들어올 때 그린다(IntersectionObserver). 그리는 중에는 Skeleton 이 보인다.
- `data-theme` 이 바뀌면 다시 그린다.
- 확대·축소는 25%씩(25~300%), 맞추기는 상자 폭에 맞춘다. 상자보다 넓으면 상자 안에서 스크롤한다. 그림에 포커스를 두고 `+`·`-`·`0` 으로도 바꾼다.
- 문법 오류는 Alert danger 모양 상자에 오류 메시지와 원문 줄 번호를 보인다. 「원문」 탭은 항상 열린다.
- 탭은 좌우 방향키로 옮긴다. 명령형으로는 `Armatura.mermaid.create(source, {title})` 가 요소를 만든다.

## 움직임

- 그림 나타남: `duration-slow`, 흐림 `blur-small`, `ease-in-out`(Skeleton 과 같다).
- 확대·축소: `transform: scale`, `duration-quick`, `ease-smooth-out`.

## 소비자가 주는 것

- Mermaid 원문과 `data-title`. mermaid 10 라이브러리(필요한 화면에서만 늦게 불러온다).

## 해야 할 것

- 원문에 `accTitle`·`accDescr` 를 적는다. 화면 낭독기가 그림의 제목과 설명을 읽는다.
- mermaid 는 3MB 가량이라 무겁다. 다이어그램이 있는 화면에서만 스크립트를 늦게 불러온다.
- 엄격 모드(strict)를 유지한다.

## 하지 말 것

- `securityLevel` 을 `loose` 로 풀지 않는다. 원문 속 HTML 과 클릭 동작이 열린다.
- 색을 원문 `style` 줄로 하나씩 박지 않는다. 테마가 바뀔 때 따라오지 않는다.
- 사용자가 쓴 원문을 검증 없이 믿지 않는다. 오류는 이 컴포넌트가 상자로 받는다.
