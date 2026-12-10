# 배치 구조

화면 배치를 맡는 원시 블록을 다섯으로 줄이고, 그 위 층은 원시 블록을 조합만 한다. 이 문서는 그 구조와 옮기는 순서를 적는다. 2026-12-08에 정했고, 단계 0(판정)과 단계 1(영역 틀·폭 선)이 들어왔다.

## 결론

- 원시 블록은 다섯이다. 흐름(`Stack`·`Cluster`), 격자(`Grid`), 영역 틀(`Frame`, `cherrie-frame`), 폭 선(`Lines`, `cherrie-lines`), 뜨는 면(`Layer`, 단계 5)이다.
- 지금의 AppShell, 왼쪽 탐색 틀(`cherrie-page-shell`), TopNav의 자리, Page 배치, Container, Band는 배치 CSS를 잃고 「영역 틀 + 폭 선을 이렇게 조합한다」는 조립법이 된다. 옛 파일은 옮기기가 끝날 때까지 그대로 둔다.
- 근본 원인은 화면 틀마다 같은 다섯 가지 일(칸 배치, 접기, 스크롤과 붙기, 쪽 여백 전달, 겹침 순서)을 따로 구현한 것이다. 쪽 여백 식이 9곳, 접기 경계가 4곳(기준 둘), 막대 높이를 더하는 붙기 계산이 7곳에 있었다. 1024~1038px에서 막대만 접힌 결함, 넓은 미리보기가 목차를 덮은 결함이 여기서 나왔다. 새 구조에서는 다섯 가지를 각각 한 블록이 한 번만 구현한다.
- 부모 블록은 맥락 변수를 내보내고 자식은 그 변수만 읽는다. 자식이 부모 클래스 이름을 선택자에 적지 않는다.
- 조립 예시 아홉 개(`examples/layouts/`)를 2560·1440·1024·768·390 폭, 두 테마, 세 밀도로 찍었다. 탐색 칸이 있는 일곱 개를 폭 700~1100에서 1px씩 훑었을 때 「메뉴 단추 보임」과 「탐색 칸 숨음」이 어긋난 폭은 0개다(`tools/capture/test-frame-checks.mjs`).

## 쌓기 그림

아래 층은 위 층을 모른다. 위 층은 아래 층의 블록을 조합하고 배치 규칙을 새로 쓰지 않는다.

```
5 템플릿        대시보드 · 받은편지함 · 편집기 · 문서 · 가입 …              배치 CSS 0줄
4 화면 조립법   앱형 · 사이트형 · 막대만 · 목록-상세 · 3단 · 읽는 쪽 · 띠 쪽  배치 CSS 0줄, 마크업 예만
3 중간 블록     막대 · 쪽 머리(PageHeader) · 절(Section) · 사이드바 ·        안쪽 모양만. 바깥 자리는 2층이 준다
                폼 줄(FormLayout) · 동작 줄(ActionBar) · 목차(TOC)
2 원시 블록     흐름 Stack·Cluster │ 격자 Grid │ 영역 틀 Frame │ 폭 선 Lines │ 뜨는 면 Layer
                + 속성 둘: data-stick(붙기) · data-grow(남는 자리 받기)
1 토큰          간격 역할 · 폭 · 경계 · 밀도 · 면 단계 · 쌓임 단계
```

## 층별 소유

| 층 | 가진 것 | 갖지 않는 것 |
|---|---|---|
| 1 토큰 | 값 | 선택자 |
| 2 원시 블록 | `display`, 격자 칸, 간격, 스크롤, 접기, 붙기, 쌓임 | 색, 글자, 부품 이름 |
| 3 중간 블록 | 자기 안쪽의 모양(높이, 글자, 선) | 자기 바깥 자리, 화면 폭 판단, 부모 이름 |
| 4 화면 조립법 | 마크업 순서와 속성 값 | CSS |
| 5 템플릿 | 내용 | 배치 CSS |

일마다 주인이 하나다.

| 일 | 주인 | 다른 층이 하면 안 되는 것 |
|---|---|---|
| 칸의 자리와 폭 | 영역 틀 | 자식이 옆 칸의 폭을 계산해 넘어간다 |
| 쪽 여백, 본문 최대 폭, 끝까지 붙기 | 폭 선 | 부품이 여백 식을 다시 쓴다 |
| 형제 사이 간격 | 흐름·격자(부모) | 자식이 바깥 여백(margin)을 갖는다 |
| 스크롤 | 영역 틀의 영역, 또는 창 | 부품이 `100dvh`로 높이를 정한다 |
| 접기 | 영역 틀 | 부품이 화면 폭(`@media`)으로 자리를 바꾼다. 부품은 자기 상자 폭으로 자기 안쪽만 바꾼다 |
| 붙기 | `data-stick` + `--cherrie-inset-top` | 부품이 막대 높이(`--cherrie-bar`)를 더한다 |
| 겹침 순서 | 영역 틀(영역 사이), 최상위 층(뜨는 면), 부품(자기 안쪽) | 부품이 영역 밖과 겨루는 `z-index`를 갖는다 |

면 단계도 층과 맞물린다. 영역과 폭 선만 바탕을 바꾼다(`data-surface`). 중간 블록은 카드 면까지, 떠 있는 면은 뜨는 면만 쓴다. 그림자는 겹친 것(겹친 옆 칸, 뜨는 면)에만 둔다. 영역 사이는 바탕 차이나 선 하나(`data-line`)로 나눈다.

| 면 | 토큰 | 고르는 쪽 |
|---|---|---|
| 바탕 | `--cherrie-bg` | 영역(`main`·`head`) `data-surface="base"` |
| 사이드 | `--cherrie-bg-side` | 영역(`nav`) `data-surface="side"` |
| 옅은 띠 | `--cherrie-bg-subtle` | 폭 선 `data-surface="subtle"` |
| 카드 | `--cherrie-surface` | 중간 블록(카드), 겹친 옆 칸 |
| 떠 있는 면 | `--cherrie-surface-raised` + 그림자 | 뜨는 면 |

## 원시 블록

| 블록 | 하는 일 | 문서 |
|---|---|---|
| 흐름 `cherrie-stack`·`cherrie-cluster` | 형제를 한 축으로 간격 두고 놓는다 | `components/Stack`, `components/Cluster` |
| 격자 `cherrie-grid` | 같은 폭 칸을 되풀이한다 | `components/Grid` |
| 영역 틀 `cherrie-frame` | 이름 붙은 영역 여섯(`head`·`nav`·`sub`·`main`·`aside`·`foot`)을 4열 × 4행 격자에 놓고 접기·스크롤·붙기·영역 사이 쌓임을 맡는다 | `components/Frame/README.md` |
| 폭 선 `cherrie-lines` | 쪽 여백과 본문 최대 폭을 세 줄(`bleed`·`content`·`text`)로 준다 | `components/Lines/README.md` |
| 뜨는 면 `cherrie-layer` | 최상위 층에 뜨는 면의 자리와 막(단계 5) | 아직 없다 |

배치는 영역이 걸치는 칸만 다르다.

```css
/* 기본(사이트형): 막대가 끝에서 끝 */
"head head head head"   "stack stack stack stack" "nav sub main aside" "foot foot foot foot"
/* data-arrange="app": 탐색이 위에서 아래 */
"nav head head head"    "nav stack stack stack"   "nav sub main aside" "nav foot foot foot"
/* data-arrange="read": 옆 칸이 머리 높이에서 시작 */
"head head head aside"  "stack stack stack aside" "nav sub main aside" "foot foot foot aside"
```

둘째 줄 `stack`은 접힌 옆 칸(`data-fold="stack"`)이 머리와 본문 사이로 내려오는 자리이고, 평소에는 높이 0이다. 설계 초안은 3행이었다. 높이가 내용으로 정해지는 틀(쪽 안의 읽는 틀)에서 남는 높이 줄(`minmax(0, 1fr)`)이 WebKit 16.4에서 0이 되어, 그 줄로 내려온 목차가 본문 위에 겹쳤다. 틀 자신의 행은 컨테이너 쿼리로 바꿀 수 없으므로(쿼리는 조상 틀을 본다) 처음부터 줄을 따로 두고, 가운데 줄이 남는 높이를 받는 것은 스크롤 주인인 틀(`data-scroll`)만으로 했다.

접기 기준은 틀 상자의 폭이다(`container: cherrie-frame`). 막대 단추, 막대 링크, 탐색 칸이 같은 컨테이너에 묻으므로 다른 폭에서 접히지 않는다. 경계는 `md` 768과 `lg` 1024 둘이고, 읽는 쪽 목차만 896(본문 608 + 사이 48 + 목차 240)에서 접힌다. 표기는 넓은 쪽 `min-width: N`, 좁은 쪽 `max-width: N − 0.02` 한 벌이다.

## 맥락 계약

부모가 내보내고 자식이 읽는 변수다. 자식은 부모 이름을 모른다.

| 변수 | 내보내는 쪽 | 읽는 쪽 | 대신하는 것 |
|---|---|---|---|
| `--cherrie-inset-top` | 영역 틀. `page` 스크롤이면 막대 높이, `regions`면 0. 기본값 0은 `tokens.css`의 `:root` | `data-stick`, 목차, 표 머리 | 막대 높이를 더하는 7곳 |
| `--cherrie-page-gutter` · `--cherrie-page-pad-*` | 토큰. 틀이 768 미만이면 영역 틀이 좁은 값으로 바꿔 끼운다 | 폭 선 | 3곳의 바꿔 끼우기 |
| `--cherrie-bleed-inline` | 폭 선(쪽 여백 값). 기본값 0 | 끝까지 붙는 표·목록·ActionBar의 음수 여백 | 5개 파일 10줄의 `:not(:is(…))` 목록 |
| 면 값 | `data-surface` | 안쪽 부품 | `00-base.css`의 부모 목록 |

블록 매개변수(`--cherrie-lines-max`·`--cherrie-lines-gap`·`--cherrie-lines-pad-top`·`--cherrie-lines-pad-bottom`·`--cherrie-frame-areas`·`--cherrie-frame-gap`·`--cherrie-nav-size`·`--cherrie-sub-size`·`--cherrie-aside-size`·`--cherrie-stick-gap`)는 `tokens.json`의 `layout.params`에 적고 `build_tokens.py`가 `@property … { inherits: false }`로 등록한다. 띠의 간격 0이 안쪽 폭 선까지 내려가 카드 사이가 붙는 일을 막는다. 규칙은 「맥락 변수만 물려주고 매개변수는 물려주지 않는다」다.

단계 2 전까지 옛 틀(`cherrie-app-shell__main` 등)은 이 변수를 내보내지 않는다. 옛 부품은 계속 부모 이름으로 자리를 판단한다.

## 쌓임 설계

단계는 셋만 남기고 뜨는 것은 모두 최상위 층으로 보낸다.

| 단계 | 값 | 누가 쓰나 |
|---|---|---|
| 부품 안쪽 | 1~4, 날 숫자 허용 | 부품. 뿌리에 `isolation: isolate`가 있어야 한다 |
| `--cherrie-z-stick` | 10 | `data-stick`(표 머리, 목차, 폼 옆 요약). 영역 안에서만 겨룬다 |
| `--cherrie-z-head` | 20 | 영역 틀의 `head`·`foot` |
| `--cherrie-z-panel` | 30 | `over`로 겹친 옆 칸, 건너뛰기 링크 |
| 최상위 층 | `z-index` 없음 | 서랍·시트·대화상자(`<dialog>.showModal()`), 메뉴·팝오버·목록 상자·말풍선·토스트(`popover`) |

1. 영역 틀의 영역은 모두 쌓임 맥락이다(`isolation: isolate`). 본문 안의 어떤 `z-index`도 막대 위로 올라오지 못한다.
2. 안쪽 `z-index`를 쓰는 부품은 뿌리에서 맥락을 닫는다. 지금은 Segmented만 닫는다. 「날 z-index」 판정이 남은 10개 파일을 알린다.
3. 화면 흐름 밖에 뜨는 면은 최상위 층에만 둔다. 순서는 연 순서다. 대화상자 안에서 연 메뉴는 대화상자보다 나중에 열려 위에 선다. 단계 5에서 `--cherrie-z-dropdown`·`--cherrie-z-overlay`·`--cherrie-z-modal`·`--cherrie-z-toast`·`--cherrie-z-tooltip` 다섯 토큰을 지운다.
4. 토스트는 `popover="manual"`로 띄우고, 모달이 열리면 다시 띄워 맨 위로 올린다. 말풍선도 `popover="manual"`과 기준 요소 맞춤(anchor positioning)으로 옮긴다.

캡처 판정 다섯으로 잡는다. 지금은 모두 경고다. 관문으로 올리는 단계는 `tools/capture/README.md` 「틀 검사」에 있다.

| 판정 | 재는 것 | 잡는 결함 |
|---|---|---|
| 영역 겹침 | 한 틀의 보이는 영역 상자가 서로 겹치지 않는다(`over` 영역과 창 스크롤 틀의 붙는 머리는 뺀다). 새 틀은 영역 안 요소가 옆 영역으로 넘어가는 것도 본다 | 미리보기가 목차 칸을 덮음 |
| 접기 일치 | 「메뉴 단추 보임」 = 「탐색 칸 숨음」, 그리고 탐색 칸이 접는 폭에서 바뀐다 | 막대만 접힘 |
| 뜬 면이 맨 위 | 열린 뜨는 면의 가운데 점에서 맨 위 요소가 뜬 면 안이다 | 서랍 밑 말풍선, 대화상자 밑 메뉴 |
| 선 맞춤 | 머리와 본문이 같은 폭 선을 쓰면 본문 줄의 왼쪽·오른쪽 끝이 같다 | 옆 칸이 열릴 때 어긋남 |
| 날 `z-index` | CSS 파일의 5 이상 날 숫자, 뿌리에 `isolation`이 없는 파일의 날 숫자 | 맥락 밖과 겨루는 부품 |

## 시스템이 코드로 갖는 것과 조립법으로 두는 것

시스템은 역학을 코드로 갖고 배치 결정은 조립법으로 둔다.

| | 뜻 | 예 | 두는 곳 |
|---|---|---|---|
| 역학 | 값 하나를 정하면 여러 곳이 함께 맞아야 하는 계산 | 쪽 여백 식, 접히는 폭, 붙는 자리, 스크롤 주인, 겹침 순서, 서랍의 포커스 | 원시 블록의 코드 |
| 배치 결정 | 이 화면에 어떤 영역을 두고 어디에 걸치게 하나 | 앱형인가 사이트형인가, 옆 칸을 둘까, 본문을 글 폭으로 할까 | 조립법(마크업 예)과 제품 |

경계를 가르는 물음은 하나다. 「두 곳이 따로 구현하면 어긋날 수 있나」. 어긋날 수 있으면 역학이고 코드로 한 번만 쓴다. 어긋날 것이 없고 화면마다 답이 다르면 결정이고 조립법이다. 이 저장소에서 어긋난 네 건(여백 식 9벌, 768 경계 세 표기, 1024~1038px 막대만 접힘, 목차 덮음)은 모두 규칙을 지킨 구현 둘이 서로 어긋난 것이다. 글로 적은 규칙은 「같은 값을 쓴다」까지만 묶고 「같은 계산을 한다」는 묶지 못한다.

| 블록 | 구분 | 이유 |
|---|---|---|
| 단추·입력·표·카드 같은 원자 부품 | 부품 | 더 쪼갤 수 없다 |
| 흐름, 격자 | 부품(배치 원시) | 간격의 주인을 하나로 둔다 |
| 영역 틀 | 부품(배치 원시) | 접기·스크롤·붙기·영역 사이 쌓임을 한 번만 계산한다 |
| 폭 선 | 부품(배치 원시) | 여백 식을 한 번만 쓴다 |
| 뜨는 면 | 부품(배치 원시) | 최상위 층, 포커스, 막 |
| `data-stick` · `data-grow` | 부품(속성) | 붙는 자리 계산 |
| 막대, 쪽 머리, 사이드바, 목차, ActionBar, FormLayout | 부품(중간 블록) | 안쪽 모양과 키보드 행동이 있다. 바깥 자리는 갖지 않는다 |
| 앱형·사이트형·막대만·목록-상세·3단·읽는 쪽·띠 쪽 | 조립법 | 영역을 고르고 걸침을 정하는 결정이다. CSS 0줄 |
| AppShell, `cherrie-page-shell`, TopNav의 자리, Page, Container, Band | 조립법으로 내린다 | 지금은 부품이다. 결정과 역학이 한 파일에 섞여 있다 |
| 템플릿 | 조립법 | 조립법에 내용을 채운 견본이다 |

조립법 쪽의 안전망은 둘이다. 조립 예시(`examples/layouts/`)를 복사해 시작하고, 캡처 판정 다섯이 접기·겹침·선 어긋남을 알린다.

흐름·격자의 간격은 역할 이름(`tight`·`item`·`group`·`block`·`section`)만 받는다. 숫자 변형(`--8`·`--16` 등)은 밀도를 바꿔도 값이 그대로라 `compact` 화면에서 그 자리만 넓게 남는다. 폭 선의 `data-gap`은 처음부터 역할만 받는다. Stack·Cluster의 숫자 변형은 옮길 때 사람이 역할을 고른다.

## 새 배치를 만드는 법

1. 조립 예시 아홉 개(`examples/layouts/`) 가운데 가장 가까운 것을 복사한다. 앱형(`app`), 옆 칸 상세(`panel`), 세 칸(`mail`), 틀 안의 틀(`editor`), 대화(`chat`), 문서(`docs`), 랜딩(`landing`), 가입(`signup`), 대화상자 안 틀(`modal`)이다.
2. 영역 여섯으로 그릴 수 있는지 본다. 그릴 수 있으면 영역을 넣고 뺀다. CSS는 쓰지 않는다. 막대만 있는 사이트형은 `nav`를 빼면 된다.
3. 영역이 걸치는 칸이 다르면 제품 층에 한 줄을 쓴다. 예: 옆 칸이 막대 옆까지 올라가는 배치는 `.inspector { --cherrie-frame-areas: "nav head head aside" "nav stack stack aside" "nav sub main aside" "nav foot foot aside"; }`다. 네 줄 꼴(머리 · `stack` · 가운데 · 아래)을 지킨다.
4. 영역 안이 다시 나뉘면 그 영역 안에 틀을 하나 더 둔다. 안쪽 틀은 `data-scroll` 없이 두면 바깥의 스크롤과 붙는 자리를 물려받는다.
5. 폭이 다르면 폭 선의 `data-max`(`text`·`wide`·`none`)와 자식의 `data-span`(`bleed`·`text`)을 고른다. 그 밖의 폭은 `--cherrie-lines-max` 한 값이다.
6. 접히는 모양은 영역 속성으로 고른다. 탐색은 `popover`, 옆 칸은 `data-fold="over|stack"`, 목록은 `data-fold="swap"`이다. 막대에서 접힐 때만 보일 것은 `data-when="folded"`, 펼 때만 보일 것은 `data-when="wide"`다.
7. 다섯으로 안 되면 아래 「영역 틀로 못 만드는 것」에 해당하는지 본다. 해당하면 원시 블록에 속성을 더하는 일이고, 화면 틀을 새로 만드는 일이 아니다.
8. 캡처를 돌려 틀 검사 경고가 없는지 본다(`node tools/capture/capture.mjs --only Layout-*`처럼 고른 화면만).

### 영역 틀로 못 만드는 것

| 구성 | 빠진 것 |
|---|---|
| 끌어서 칸 폭을 바꾸는 분할 | 손잡이 부품과 스크립트. 틀은 `--cherrie-aside-size`를 받으므로 스크립트가 그 값만 바꾸면 된다 |
| 열 다섯 개 이상 | 틀을 중첩한다. 한 틀의 영역은 여섯이다 |
| 768·1024·896 밖의 접는 폭 | 컨테이너 쿼리는 사용자 속성을 못 읽는다. 경계 값마다 규칙을 한 벌 써야 한다 |
| 높이가 제각각인 카드 벽(masonry) | CSS가 아직 없다 |
| 아이콘만 남는 사이드바(`--rail`) | 틀이 `--cherrie-nav-size`를 64px로 줄이고, 글자를 감추는 일은 사이드바가 자기 폭으로 판단한다. 아직 넣지 않았다 |

## 옮기기 단계

| 단계 | 하는 일 | 끝났다는 판정 | 상태 |
|---|---|---|---|
| 0 | 판정 다섯을 `tools/capture/audit.mjs`(`auditFrame`)와 `tools/capture/zindex.mjs`에 더한다. 지금 코드에서 먼저 돌려 실패 목록을 받는다 | 판정이 양성·음성 시험을 통과한다 | 됨 |
| 1 | `frame.css`·`lines.css`·`frame.js`와 쌓임 토큰 셋, 폭 토큰 넷, 매개변수 등록을 더한다. 옛 파일은 그대로 둔다. 새 블록의 문서와 조립 예시를 만든다 | 조립 예시 아홉 개가 캡처에 들어가고 판정을 통과한다 | 됨 |
| 2 | 맥락 계약을 먼저 옮긴다. 옛 틀도 `--cherrie-inset-top`·`--cherrie-bleed-inline`을 내보내게 하고, 부품 13개 파일의 부모 이름 선택자를 변수 읽기로 바꾼다. 쪽 여백 밀도를 `[data-region]`에도 건다 | 부모 이름 선택자 0줄. 전체 캡처 그림 차이 0. 「선 맞춤」 관문 | |
| 3 | 문서 사이트(system)를 옮긴다. 틀을 `assets/app.js` 한 곳이 만들므로 22쪽이 한 번에 바뀐다. 넓은 미리보기는 본문 칸 끝까지로 바꾼다. 목차가 없는 쪽도 옆 열을 비워 두어 본문 시작선과 폭을 모든 쪽에서 같게 둔다(지금은 `data-aside="reserve"`, `tools/capture/test-docs-width.mjs`). 읽는 쪽 글자 규칙을 새 읽는 틀에도 건다 | 22쪽이 판정을 통과한다. 「영역 겹침」 관문 | |
| 4 | 템플릿과 샘플 사이트를 codemod로 옮긴다. 틀 두 겹 → 한 겹, 서랍용 사이드바 지우기, 클래스 → `data-region`. 템플릿의 로컬 배치 CSS는 손으로 지운다 | `cherrie-app-shell`·`cherrie-page-shell` 사용 0. 템플릿 `<style>`에 `grid-template` 0. 「접기 일치」 관문 | |
| 5 | 뜨는 면을 옮긴다. Drawer·BottomSheet·MobileMenu·Dialog의 겉 틀을 `cherrie-layer`로, 말풍선·토스트를 `popover`로 | `--cherrie-z-overlay` 이상 토큰 사용 0. 「뜬 면이 맨 위」·「날 z-index」 관문 | |
| 6 | 옛 CSS·JS를 지우고 CHANGELOG·USING.md·`dist/AGENTS.armatura.md`를 고친다 | `dist/armatura.css` 크기를 전후로 적는다 | |

호환은 단계 1~5 동안 옛 클래스의 CSS를 그대로 두는 것으로 한다. 옛 마크업은 감싸는 요소가 두 겹이고 사이드바가 두 벌이라, 새 규칙에 옛 클래스 이름만 붙여서는 같은 그림이 나오지 않는다. Armatura를 복사해 간 프로젝트에는 codemod 스크립트와 아래 대응표를 준다.

### 대응표

| 옛 것 | 새 것 |
|---|---|
| `cherrie-app-shell` + `__grid` | `cherrie-frame[data-arrange="app"][data-scroll="regions"]` |
| `cherrie-app-shell--window` | `data-scroll="page"` |
| `__side` · `__top` · `__main` · `__detail` | `data-region="nav"` · `head` · `main` · `aside[data-fold="over"]` |
| `__drawer`와 둘째 사이드바 | 지운다. `nav` 영역에 `popover` |
| `__skip` | `cherrie-skip` |
| `cherrie-page-shell` · `--fold-lg` | `cherrie-frame[data-scroll="page"]` · `nav`에 `data-fold-at="lg"` |
| `cherrie-top-nav` · `--full` | `head` 영역 + 폭 선 · `data-max="none"` |
| `cherrie-page` | `cherrie-lines` |
| `data-frame="read"` · `cherrie-page__aside` | 안쪽 `cherrie-frame[data-arrange="read"]` · `aside[data-fold="stack"]` |
| `data-frame="bands"` · `cherrie-band` | `cherrie-lines[data-pad="0"]` · `cherrie-lines[data-span="bleed"][data-pad="band"]` |
| `data-width="narrow"` · `full` | `data-max="text"` · `data-max="wide"` |
| `data-aside="reserve"`(옆 칸이 없어도 그 열을 비워 둔다) | 단계 3에서 정한다. 영역 틀의 옆 열은 `auto`라 영역이 없으면 0이 되므로, 빈 열 폭을 `--cherrie-aside-size`로 남기는 속성이 하나 필요하다 |
| `cherrie-container` | `cherrie-lines` |

### 위험

| 위험 | 막는 법 |
|---|---|
| `popover`를 단 탐색 영역은 CSS가 안 실리면 넓은 화면에서도 숨는다 | 넓은 폭에서 `display: block`으로 덮는다. CSS 없이 여는 쪽을 지원해야 하면 스크립트가 좁을 때만 `popover`를 달게 한다 |
| `popover` 서랍은 모달이 아니다 | `frame.js`가 열린 동안 다른 영역을 `inert`로 두고, 포커스를 서랍 안으로 옮기고 Tab을 서랍 안에 가둔다. 닫을 때는 `inert`를 먼저 풀어 포커스가 연 단추로 돌아오게 한다 |
| 단계 2가 그림을 바꿀 수 있다(여백 1px, 붙는 자리) | 그 단계만 전체 캡처로 전후를 견준다 |
| Safari·Firefox에서 `subgrid` 영역 이름 선, 닫힌 `popover`를 `display: block`으로 덮는 동작 | 2026-12-08 WebKit 16.4(Playwright 내장판)로 조립 예시 9개 × 1440·1024·390을 열어 틀 검사 경고 0, 가로 넘침 0, 700~1100 2px 간격 1,407번 접기 일치 0을 확인했다. 이때 읽는 틀의 내려온 목차가 본문 위에 겹친 것을 찾아 `stack` 줄로 고쳤다. Firefox는 설치된 것이 113판이라(`popover`·`:has`·`@property` 없음) 현재 Firefox 결과로 볼 수 없다. 현재판 WebKit·Firefox로 다시 여는 것은 단계 2 전에 한다 |
