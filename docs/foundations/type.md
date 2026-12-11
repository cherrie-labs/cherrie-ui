# 글자

문서 사이트 「글자」 쪽(`foundations-type.html`)의 규칙 글이다.

## 글자

- 세 역할이다. 제목·큰 숫자는 `font-display`(`display-lg`, `display`, `heading-*`), 본문은 `font-sans`(Pretendard), 코드는 `font-mono`(IBM Plex Mono, `code`)다. 자릿수를 맞추는 숫자(`numeric`)는 고정폭 글꼴이 아니라 본문 글꼴에 `tabular-nums`를 켠 것이다. `cherrie-type-numeric` 클래스는 `tabular-nums`까지 입히지만, `font: var(--cherrie-type-numeric)` 축약은 `font-variant-numeric`을 담지 못한다. 그래서 부품·제품 CSS에서 축약을 쓰면 `font-variant-numeric: tabular-nums`를 따로 단다. 표지 글자(`overline`)는 한글이므로 본문 글꼴로 쓴다. 고정폭 글꼴에는 한글이 없어 한글 문장에 쓰면 낱말 사이가 벌어진다. 그래서 `mono` 스택은 한글이 나오면 Pretendard → Apple SD Gothic Neo → Malgun Gothic 순으로 받는다. 그래도 빈칸은 고정폭 글꼴의 넓은 빈칸이라 낱말 사이가 벌어져 보인다. 한글 문장(폼 값 결과 줄, 이벤트 기록, 안내)은 `mono`로 쓰지 않고 본문 글꼴에 `tabular-nums`를 켠다. 코드 속 주석의 한글만 `mono`다.
- **제목 굵기는 크기로 정한다.** 20px 이상 제목은 700, 15~17px 제목과 요약 숫자는 600, 라벨·캡션은 500, 본문은 400이다. 650처럼 중간 굵기는 쓰지 않는다. 대체 글꼴(Apple SD Gothic Neo, Malgun Gothic)에 그런 굵기가 없다.
- 스타일은 아래 표에서 고른다. 새 크기는 밀도 역할 표(`tokens.json`의 `density.roles`)에 그 크기가 들어갈 자리가 있을 때만 더한다. `title-lg`·`body-xl`이 그렇게 더한 것이다. 크기·줄 높이는 px이다. 「좁은 폭」은 640px 미만 화면이다. 「…만」이라고 적은 칸은 토큰 값은 그대로이고 그 클래스만 바뀐다.

  | 스타일 | 크기/줄 높이 | 굵기 | 좁은 폭 | 쓰는 곳 |
  | --- | --- | --- | --- | --- |
  | `display-lg` | 56/64 | 700 | 31/38(`display`의 좁은 폭 값과 같다) | 랜딩 첫 제목. 한 화면에 하나 |
  | `display` | 36/44 | 700 | 31/38 | 답 숫자를 담은 화면 제목(「오늘 출고할 주문 9건」) |
  | `heading-1` | 26/32 | 700 | 24/32 | 화면 제목 h1, 상품 이름 |
  | `heading-2` | 20/28 | 700 | 18/26 600, 자간 -0.01em | 대화상자·서랍·시트 제목, 랜딩 절 제목 |
  | `heading-3` | 16/24 | 600 | 17/24 | 카드 제목, 상단 막대 제목 |
  | `title` | 15/24 | 600 | 15/24 그대로 | 입력 칸 글자, 체크·스위치 라벨, 큰 단추, 목록 상자 항목 |
  | `section-title` | 15/24 | 600 | 17/24 | 절 제목(`cherrie-section__title`), 차트 제목, 알림 제목 |
  | `title-lg` | 17/24 | 600 | 그대로 | 밀도 역할용. `regular`의 절 제목·읽는 글 h3, `spacious`의 카드 제목 |
  | `stat` | `clamp(20px, 13cqi, 28px)`/1.2 | 600 | 같은 식(390px 2열에서 20) | 요약 타일 숫자. `tabular-nums` |
  | `body-xl` | 17/28 | 400 | 그대로 | 밀도 역할용. `spacious`의 읽는 글과 쪽 머리 설명 |
  | `body-lg` | 16/26 | 400 | 그대로 | 읽는 글, 랜딩 소개 문단 |
  | `body` | 14/22 | 400 | 16/24 | 기본 본문 |
  | `body-sm` | 13/20 | 400 | 14/20 | 표 칸, 도움말, 도구 줄 컨트롤 글자, 쌓인 행 메타 줄 |
  | `label` | 14/20 | 500 | 그대로 | 단추·탭·입력 칸 이름 |
  | `label-sm` | 12/16 | 600 | 그대로 | 작은 단추, 사진 위 배지 |
  | `caption`·`overline` | 12/16 | 500 | 그대로 | 시각·메타, 요약 타일 라벨 |
  | `code` | 12.5/18 | 400 | 그대로 | 코드(IBM Plex Mono) |
  | `numeric` | 13/20 | 500 | 그대로 | 자릿수를 맞추는 숫자 |

- **요약 숫자는 제목보다 한 단계 가볍다.** `stat`은 600이고 상한 28px이다. 화면 제목 `display` 36px의 78%라, 요약 타일 숫자가 화면 제목과 겨루지 않는다. 상품 상세의 대표 가격도 이름보다 작게 둔다. 샘플 상점은 가격 22/28 600(좁은 폭 20), 이름 `heading-1` 26(640px 미만 24)이다.
- **좁은 폭에서 절 제목은 본문보다 크다.** 640px 미만에서 본문이 16px로 커지므로 `section-title`·`cherrie-heading--3`·카드 제목은 17/24, 절·서랍 안 소제목은 16/24 600이다. 컨트롤이 빌려 쓰는 `title` 토큰은 바꾸지 않는다. 입력 칸 글자와 단추 글자가 17px로 커지지 않게 하려는 것이다.
- 제품 CSS 는 글자 크기·줄 높이를 숫자로 쓰지 않고 변수로 쓴다. 스타일마다 `--cherrie-type-<이름>-size`·`-line`·`-weight`, 자간이 있는 것(`display-lg`·`display`·`heading-1`~`3`·`stat`)은 `-tracking`, 그리고 한 줄로 쓰는 `--cherrie-type-<이름>`(`<굵기> <크기>/<줄 높이> <글꼴>`)이 있다. 이름은 위 19개 스타일과 같다. `font: var(--cherrie-type-body-sm)` 또는 `font-size: var(--cherrie-type-body-sm-size); line-height: var(--cherrie-type-body-sm-line)`. `font` 축약은 자간을 건드리지 않으니 자간이 있으면 `letter-spacing: var(--cherrie-type-heading-2-tracking)`을 따로 쓴다. 크기와 줄 높이를 서로 다른 스타일에서 섞지 않는다(`-size`는 `body`, `-line`은 `body-sm` 같은 조합 금지). 값은 테마에 따라 바뀌지 않고 `:root`에 있다.
- **좁은 화면(640px 미만)에서는 본문 두 단계와 절 제목(`section-title`)이 커지고, 큰 제목 넷의 값이 바뀐다.** `body`가 14/22에서 16/24로, `body-sm`이 13/20에서 14/20으로, `section-title`이 15/24에서 17/24로 바뀐다. `display`는 31/38, `heading-1`은 24/32, `heading-2`는 18/26 600(자간 -0.01em), `heading-3`은 17/24다(2026-12-07에 `heading.css`의 클래스 규칙에서 토큰으로 올렸다. 경계도 500px에서 599px 하나로 합쳤다). 390px 휴대폰에서 본문은 16px, 표 칸 글자는 14px이다. `:root` 변수는 컨테이너 쿼리로 바꿀 수 없어 화면 폭 `@media (max-width: 639.98px)`로 나눈다. 그래서 넓은 화면 안의 좁은 상자에서는 커지지 않는다. 변수를 읽는 부품은 따로 고치지 않아도 따라온다. 이 일곱 밖의 스타일(`label`·`caption`·`stat` 등)은 미디어 쿼리로 바뀌지 않는다.
- 마크업에서 스타일을 통째로 입히는 클래스는 `cherrie-type-display`, `cherrie-type-heading-1`, `cherrie-type-body`, `cherrie-type-label`, `cherrie-type-code` …처럼 `cherrie-type-` 접두가 붙고 `@layer cherrie` 안에 있다. 값은 위 변수를 읽는다. 제품의 `.title`·`.label`·`.code` 같은 이름과 부딪치지 않는다. 접두 없는 옛 이름(`.title`, `.body` …)은 없앴다. 옛 이름을 쓰던 제품은 마크업을 `cherrie-type-*`로 바꾸거나, 바꾸는 동안 제품 CSS에 `.title { font: var(--cherrie-type-title); }`처럼 필요한 줄만 둔다.
- `hidden` 속성은 부품이 `display`를 정해 둔 곳(`cherrie-alert`·`cherrie-card`·`cherrie-btn`·`cherrie-stack` …)에서도 늘 감춘다(`00-base`의 전역 규칙, 층 안 `!important`). 보이려면 `hidden`을 뗀다. 브라우저 찾기에 열리는 `hidden="until-found"`는 뺀다.
- 한글 본문에는 `word-break: keep-all`(`cherrie-root`가 건다), 제목에는 `text-wrap: balance`. 그 밖의 글에는 `cherrie-root`가 `text-wrap-style: pretty`를 물려, 문단 마지막 줄에 한 어절(「주세요.」)만 남지 않는다.
- **줄바꿈 단위.** 한 덩어리로 읽는 값은 줄 사이에서 갈라지지 않는다. 인라인 코드(`cherrie-prose`의 `code`, `cherrie-code`)는 줄 안 상자라 붙임표(「radius- / md」)에서 꺾이지 않고 통째로 다음 줄로 넘어간다. 줄 폭보다 긴 코드만 안에서 꺾인다. 표 칸 안의 코드·날짜는 아예 꺾지 않는다. 날짜·시각은 `<time>`으로 감싼다(`cherrie-root` 안의 `time`은 한 줄이다). 표의 숫자 칸(`cherrie-table__num`, 「12 / 24」)도 한 줄이다. 주문 번호처럼 붙임표가 든 값은 `cherrie-table__nowrap`. 가운뎃점으로 잇는 메타 줄은 글자 「 · 」로 잇지 않고 항목마다 span 으로 감싸 `cherrie-text--meta`를 단다. 점이 줄 끝에 매달리지 않고, 「담당 / 선이안」처럼 항목이 갈리지 않는다. 문장 속에 이름을 늘어놓을 때(「클래스·속성: `cherrie-btn`, `cherrie-btn--primary`」)는 쉼표로 잇는다. 링크 안 인라인 코드는 링크 밑줄을 그대로 받는다(줄 안 상자라 `text-decoration: inherit`로 잇는다). 칩 바로 뒤에 붙은 쉼표·조사는 칩과 한 덩어리다(`bundle.js`가 `cherrie-code-glue`로 감싼다). 오류 번호는 문장 끝 괄호 「(503).」 대신 「(오류 503).」로 쓰고 「오류」와 숫자 사이는 줄바꿈 없는 빈칸(U+00A0)이다. 화면 검사의 「낱말 안 줄바꿈」·「감긴 마지막 줄」·「줄 끝 가운뎃점」·「빈 들여쓰기 줄」·「링크 밑줄 빠짐」 경고가 이 규칙을 본다.
- 읽는 글의 폭은 본문 칸이 정한다. 글 묶음(`cherrie-prose`·`cherrie-text--prose`·쪽 머리 설명)은 자기 최대 폭을 두지 않고 놓인 칸 끝까지 간다. 한 줄을 짧게 둘 쪽은 칸 자체를 `measure`(680px, 옛 이름 `prose-max`)로 좁힌다(읽는 쪽 `read`의 본문 칸, 가운데 한 열 `data-width="narrow"`, 폭 선 `data-max="text"`). 680px 칸은 16px 글자로 한 줄 약 42자, 줄 번호가 붙은 코드 상자에 약 80자가 들어간다. 줄을 맞추는 숫자는 `tabular-nums`.
