# 시작하기

Armatura 를 다른 프로젝트에 붙이는 절차(`USING.md`)와 제품 층에서 변형·테마·부품을 더하는 법(`docs/extending.md`)이다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/getting-started.html>
- 원천: <https://yjun1806.github.io/armatura/USING.md>, <https://yjun1806.github.io/armatura/docs/extending.md>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## `USING.md`

다른 프로젝트나 아티팩트에서 「Armatura 기반으로 디자인 뼈대를 세워 줘」라는 요청을 받은 에이전트가 이 문서를 따른다. Armatura는 설치해서 업데이트를 받는 패키지가 아니라, **읽고 필요한 만큼 복사해 가는 원본**이다. 복사해 간 파일은 그 프로젝트의 것이 된다.

- 원본: https://github.com/yjun1806/armatura (공개). 이 문서는 원본을 내려받은 폴더를 「원본을 받은 폴더」라 부른다.
- 둘러보기: 문서 사이트 https://yjun1806.github.io/armatura/examples/sample-site/system/ (컴포넌트·템플릿을 눌러 볼 수 있다)

- 브라우저 기준선: 각 브라우저의 최신 판, Safari 26 이다. CSS가 `popover`·`@starting-style`·anchor positioning 을 쓰고, JS는 ES2022 문법이다(`docs/platform.md` 「브라우저와 플랫폼 기능」). 복사해 가는 프로젝트가 더 낮은 브라우저를 지원해야 하면 그 프로젝트에서 따로 바꾼다.

### AI 도구에 붙여 넣기

Claude Code·Codex 같은 AI 도구에 아래 안내문을 그대로 붙여 넣는다. 원본을 어디서 가져오는지, 어떤 견본에서 시작하는지, 무엇을 검사하는지는 안내문이 가리키는 목록과 짝 문서에 있어서 안내문에는 경로를 적지 않는다. 특정 쪽 그대로 만들게 하려면 문서 사이트 그 쪽의 링크를 함께 준다.

```text
이 프로젝트의 화면을 Armatura 디자인 시스템으로 만든다. https://yjun1806.github.io/armatura/llms.txt 를 원문 그대로 받아 읽고, 거기 적힌 시작 순서를 따른다.
```

`dist/AGENTS.armatura.md`는 이 문서와 `docs/`의 핵심 규칙을 한 파일로 줄인 규칙 요약 파일이다. 이 문서의 절과 `docs/foundations/space.md` 「간격」, `docs/foundations/color.md` 「상태 색」 절은 그대로 옮긴다. `docs/foundations/type.md` 「글자」와 원칙 절(`docs/principles.md`, 「접근성」「아이콘」)은 항목마다 첫 문장(짧거나 예외를 말하면 둘째 문장까지)만 옮긴다. 제품 루트에 놓이는 파일이라, 원본 경로는 `<Armatura 원본>/docs/principles.md`처럼 앞에 원본 표시를 붙인다. `python3 scripts/build_dist.py`가 합본과 함께 만든다.

### 먼저 읽을 것

1. `docs/principles.md`(뼈대와 살, 문구, 조립, 사람이 짠 화면처럼)와 `docs/foundations/`의 아홉 파일(색·상태, 글자, 간격과 밀도, 모서리, 그림자, 움직임, 아이콘, 레이아웃, 접근성) — 규칙 전부. 화면을 만들기 전에 끝까지 읽는다. 컴포넌트 목록은 `dist/components.json`이다.
2. 쓸 컴포넌트마다 `components/<이름>/README.md`(언제 쓰나·마크업·행동·움직임·하지 말 것)와 `preview.html`(그대로 옮겨 쓸 수 있는 마크업 예시). 저장소 없이 공개 주소만 읽을 때는 그 부품의 짝 문서를 연다. 짝 문서는 문서 사이트 폴더(`examples/sample-site/system/`)의 `agents/components/<이름>.md`이고, 템플릿은 `agents/templates/<이름>.md`다. README·예시 마크업·불러올 파일·끝나면 확인할 것이 한 파일에 있고, 문서 사이트 주소를 짝 문서 주소로 바꾸는 규칙은 `AGENTS.md`에 있다.
3. 화면 견본 `components/Template*/` — 목록→상세, 설정, 폼, 로그인, 오류, 첫 사용 빈 화면. 새 화면은 템플릿 쪽(`examples/sample-site/system/templates.html`, 분류 탭과 큰 썸네일)에서 가장 가까운 견본을 골라 그 `preview.html`을 복사해 시작한다. 문서 사이트는 `examples/sample-site/index.html`(개요로 넘긴다)에서 시작하고, 부품을 붙인 사이트들은 위 막대 「샘플」(`examples/sample-site/system/samples.html`)에 있다.
4. `patterns.md`(갱신되는 목록 같은 반복 문제의 해법)와 `copy.md`(표준 문구).
5. `docs/layout.md` — 배치 구조. 화면의 큰 칸은 영역 틀(`Frame`)과 폭 선(`Lines`)으로 짜고, 조립 예시 아홉 개(`examples/layouts/`) 가운데 가장 가까운 것을 복사해 시작한다. 「새 배치를 만드는 법」이 순서를 적는다.

### 절차

#### 1. 브랜드를 정한다
대표색이 있으면 원본을 임시로 복제한 곳에서 색 열 단계를 만든다. 원본 저장소의 `tokens.json`은 고치지 않는다.

```bash
git clone https://github.com/yjun1806/armatura.git /tmp/armatura && cd /tmp/armatura
python3 scripts/brand.py "#e8590c"      # brand-50~900 생성 + tokens.css 다시 쓰기 + 두 테마 대비 검사(실패면 종료 코드 1)
```
대표색이 없으면 기본 스타일(검정 주 단추·체리 캔디 키 컬러)을 그대로 쓴다. 글꼴을 바꾸려면 `tokens.json`의 `type.families` 세 줄만 바꾸고 `python3 scripts/build_tokens.py`.

#### 2. 쓰는 부품만 받는다
제품 저장소에서는 설치 명령으로 쓰는 부품만 제품 폴더에 넣는다. `curl`과 `sh`만 쓴다(npm 꾸러미는 없다).

```bash
curl -fsSL https://yjun1806.github.io/armatura/install.sh | sh -s -- add Button Dialog Table
```

- 제품의 `armatura/` 폴더에 고른 부품과 그 부품이 쓰는 부품·아이콘만 담은 `armatura.css`·`armatura.js`, 규칙 요약 `AGENTS.armatura.md`, 받은 판과 부품을 적은 `armatura.json`이 생긴다. 화면은 `<link rel="stylesheet" href="armatura/armatura.css">`와 `<script src="armatura/armatura.js" defer></script>`로 부른다.
- 같은 명령의 `add <이름>`이 부품을 더하고, `remove <이름>`이 빼고, `update`가 같은 부품을 새 판으로 다시 받는다. `list`는 받을 수 있는 이름이다. 두 파일은 `armatura.json`으로 다시 만들므로 손으로 고치지 않는다.
- 기본은 주석이 있는 원본이다. 주석 없는 압축판은 `--min`, 미리보기 밖 아이콘은 `--icons arrow-right,x`, 판 고정은 `--tag v0.1.<N>`을 붙인다. 판을 주지 않으면 공개 사이트에 올라간 가장 새 판을 받는다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 주소로 부른다. 문서 사이트 부품 상세의 「이 부품만 불러오기」(템플릿은 「이 템플릿만 불러오기」)에 그 부품의 `<link>`·`<script>` 두 줄이 있다. 부품을 여럿 쓰면 시작하기 쪽 「쓰는 부품만 불러오기」 칸에서 함께 골라 한 묶음으로 받는다. 두 줄은 판을 고정한 jsDelivr 묶음 주소(`cdn.jsdelivr.net/combine/…`)다. 부품이 쓰는 토큰·CSS 원천 파일·스크립트·아이콘의 압축 파일(`dist/parts/`)만 jsDelivr가 차례대로 이어 보낸다. Button 하나면 받는 크기가 약 11KB(brotli)로, 전체 압축판 158KB의 7%다.

부품마다 드는 파일은 `dist/parts.json`의 `components`(`dist/components.json`과 같다)에 있다. 미리보기에서 `<!-- pv-demo -->`로 감싼 시연용 조작부(OverflowList의 너비 막대 등)는 의존에 넣지 않는다. 다른 부품 안에서만 꾸미는 규칙(`.cherrie-chat__actions .cherrie-btn`, `body.cherrie-root:has(> .cherrie-page, > .cherrie-page-shell)`)도 의존으로 세지 않는다. 쪽 틀(`cherrie-page`)을 쓰는 화면이면 `Page`를 함께 고른다.

**아이콘은 따로 더한다.** 부품에 드는 아이콘은 그 부품 미리보기에 나온 것뿐이다(Button은 `magnifying-glass`·`plus`·`trash`). 제품 마크업이 다른 아이콘(`data-icon="arrow-right"`)을 쓰면 설치 명령에 `--icons arrow-right`를 붙이고, 주소로 부르면 시작하기 쪽 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸에서 고른다. 주소를 손으로 고치려면 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/yjun1806/armatura@v0.1.<N>/dist/parts/icons/arrow-right.min.js`를 쉼표로 더한다. 더하지 않으면 그 아이콘은 빈 `<i>`로 남고, 콘솔에는 오류가 아닌 경고(`Armatura: 없는 아이콘 arrow-right …`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py Button --icons arrow-right --tag v0.1.<N>`이 같은 주소를 만든다.

**전체 파일:** 시험하거나 여러 부품을 넓게 쓸 때는 합본을 부른다. 압축판 `armatura.min.css`(토큰 포함)·`armatura.min.js`가 기본이고, 주석이 있는 원본은 `.min`을 뺀 이름이다. npm 꾸러미는 내지 않는다. 판은 `v0.1.<N>`이고, PR이 병합될 때마다 N이 하나씩 오른다. 판 목록과 판마다 바뀐 내용은 <https://github.com/yjun1806/armatura/releases>에 있다.

```text
https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.1.<N>/dist/armatura.min.css
https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.1.<N>/dist/armatura.min.js
```

파일로 넣으려면 그 판의 릴리스 파일을 받는다. 아래 명령은 가장 새 판을 `TAG`에 담고 압축판 두 파일을 받는다. 다른 판에 고정하려면 `TAG=` 뒤에 그 판(`v0.1.12` 꼴)을 직접 넣는다. 묶음 주소도 `curl -fsSL '<주소>' -o armatura.css`처럼 받아 넣을 수 있다.

```bash
TAG=$(git ls-remote --tags --refs --sort=-version:refname https://github.com/yjun1806/armatura.git 'v[0-9]*' | head -1 | sed 's#.*refs/tags/##')
: "${TAG:?판 태그가 아직 없다}"
mkdir -p vendor/armatura && cd vendor/armatura
curl -fsSL -o armatura.css "https://github.com/yjun1806/armatura/releases/download/$TAG/armatura.min.css"
curl -fsSL -o armatura.js "https://github.com/yjun1806/armatura/releases/download/$TAG/armatura.min.js"
head -1 armatura.css   # /* Armatura @v0.1.<N> (<커밋>) — 릴리스 주소 */
```

1. 받은 두 파일을 제품 저장소에 넣는다.
2. 두 파일의 판 머리 줄(`/* Armatura @v0.1.<N> … */`)을 지우지 않는다. 다음에 따라잡을 때 이 판 뒤의 릴리스부터 읽는다.
3. 제품 쪽 `<link>`·`<script>`는 넣은 파일이나 판을 고정한 jsDelivr 주소를 부른다. 공개 Pages 주소(`https://yjun1806.github.io/armatura/dist/…`)는 PR이 병합될 때마다 바뀌므로 시험에만 쓴다.

jsDelivr 주소는 그 태그의 저장소 파일을 그대로 내보내므로 판 머리 줄이 없다. 판 머리가 있는 파일은 릴리스 파일과 Pages 주소다.

견본 테마는 `dist/` 밖, 저장소 맨 위 `themes/`에 있다. 아래 주소의 `<id>`에 테마 이름(`ink`·`forest`·`plum`)을 넣고, Armatura CSS 줄 뒤에 둔다.

```text
https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.1.<N>/themes/<id>.css
```

#### 3. 프로젝트에 넣는다
| 프로젝트 | 넣는 법 |
| --- | --- |
| 정적 HTML·서버 템플릿 | `armatura.css`·`armatura.js`를 `vendor/armatura/`에 두고 불러온다. 마크업은 `preview.html`에서 옮긴다. |
| React·Vue·Svelte | CSS는 그대로 불러오고, 컴포넌트는 그 프레임워크로 다시 짜되 **클래스 이름·속성(`aria-*`, `data-*`)은 미리보기 마크업 그대로** 쓴다. 열고 닫기·포커스 같은 행동은 `armatura.js`를 쓰거나, 그 프레임워크의 접근성 라이브러리(Radix 등)로 대신한다. 아이콘은 `@phosphor-icons/react`·`@phosphor-icons/vue`(이름이 같다). |
| claude.ai 아티팩트 | 아래 「아티팩트에서」. |

공통 규칙:
- 바깥 요소(대개 `body`)에 `class="cherrie-root"`, 제품 CSS 맨 앞에 `@layer cherrie, product;`. 제품 스타일은 `@layer product { … }` 안에 쓴다.
- 부품 CSS와 `tokens.css`를 같은 때 원본에서 함께 복사한다. 부품 CSS는 같은 원본의 `tokens.css`가 선언하는 역할 토큰(`--cherrie-gap-block`·`--cherrie-row-h` 등)을 읽고 폴백 값을 적지 않는다. 한쪽만 새로 가져오면 없는 변수를 읽은 간격이 0이 된다. `armatura.css`는 둘을 이미 한 파일에 담았다. 가져간 시점은 판(`v0.1.<N>`)과 `CHANGELOG.md` 맨 위 절의 날짜로 적는다.
- 복사해 온 `armatura.css`·`armatura.js`는 고치지 않는다. 바꿀 것은 제품 층에서 덮어쓴다. 파일 첫 줄에 원본 커밋을 적어 둔다(`/* Armatura @<git sha> */`).
- 견본 테마(`themes/<id>.css`)는 `armatura.css` 뒤에 불러온다. 합본의 토큰이 층 밖 맨 위에 있어 앞에 둔 테마는 진다. `tokens.css`·`bundle.css`를 따로 쓰면 그 사이에 둔다(`themes/README.md` 「쓰는 법」).
- 제품에만 있는 컴포넌트는 `cherrie-` 대신 제품 접두(`app-`)를 쓰고, 값은 Armatura 토큰(`var(--cherrie-surface)` 등)에서만 가져온다. 새 색·px를 만들지 않는다.
- 아이콘은 Phosphor 한 벌. 손으로 그리지 않는다.
- 글꼴은 링크 두 개로 불러온다. 본문·제목은 Pretendard(쓰는 글자만 받는 분할판), 코드는 IBM Plex Mono:
  `https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css` 와 `https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap`
  Pretendard는 jsDelivr의 npm 경로(`/npm/pretendard@1.3.9/…`)로 부른다. claude.ai 아티팩트의 CSP(불러올 수 있는 주소 목록)가 이 경로를 허용하고, GitHub 경로(`/gh/…`)는 막는다. 저장소의 샘플·미리보기도 모두 이 주소를 쓴다.

#### 4. 밀도와 폭을 고른다
사이트 하나에 밀도 하나다. 사이트 성격으로 단계를 고른다. 값은 `docs/foundations/space.md` 「밀도」와 문서 사이트의 「간격과 밀도」 쪽(`foundations-space.html`)에 있다.

| 사이트 성격 | 단계 | 샘플(`examples/sample-site/`) |
| --- | --- | --- |
| 행 수십~수백 개를 훑고 고치는 업무 화면(주문·재고 관리, 이슈 목록, 관리 콘솔) | `compact` | `commerce`·`workspace` |
| 찾아 읽고 조금 조작하는 화면(문서, 소비자 앱, 설정) | `regular`(기본값) | `docs`·`store`·`community`·`booking`·`finance`·`system` |
| 처음부터 끝까지 읽거나 한 가지를 결정하는 화면(읽는 글, 랜딩) | `spacious` | `blog`·`landing` |

1. 고른 단계를 `<html data-density="…">`로 단다. `regular`도 적는다. 속성이 없으면 정적 검사(`scripts/check_spacing.py`)가 경고한다.
2. 쪽 본문을 `<main class="cherrie-page">`로 감싼다. `AppShell` 안에서는 `cherrie-app-shell__main` 안의 `<div class="cherrie-page">`다.
3. 글 쪽은 쪽 틀에 `data-frame="read"`를 단다. 랜딩 띠 쪽은 `data-frame="bands"`다. 목록·설정 쪽은 달지 않는다.
4. 사이트 전체가 읽는 글이면 `<html>`에 `data-width="read"`를 더 단다. 본문 폭이 `read-max`로 줄어든다.
5. 열이 7개 이상인 업무 목록 쪽은 그 쪽 틀에 `data-width="full"`을 단다.
6. `spacious` 쪽 안의 폼·표·가격 견줌표는 테두리나 바탕이 있는 상자에 `data-density="regular"`를 단다.

`compact` 사이트에서는 `cherrie-btn--sm`·`cherrie-table--compact`를 적지 않는다. 행과 밀도가 조작 요소 크기를 정한다. 쪽 틀과 겉 틀(`AppShell`·`TopNav --full` + `cherrie-page-shell`·`TopNav`)의 조합은 문서 사이트의 「레이아웃」 쪽(`foundations-layout.html`)에 있다.

#### 5. 화면을 짠다
- 바깥은 영역 틀 `Frame`(`cherrie-frame`, 머리·탐색·목록·본문·옆 칸·아래 줄)과 폭 선 `Lines`(`cherrie-lines`)로, 화면 안은 `Stack`·`Grid`·`Section`으로 배치한다. 요소마다 margin을 주지 않는다. 기존 화면의 `AppShell`·`Container`는 옮기기 단계(`docs/layout.md`)가 끝날 때까지 그대로 쓴다.
- 상태는 `Badge`(상태)와 `Tag`(분류)를 섞지 않는다. 빈 자리·불러오는 중·오류는 `EmptyState`·`Skeleton`으로.
- 제품 CSS에서 글자 크기·줄 높이를 직접 쓰지 않는다(`font: 13px/20px …` 금지). `font: var(--cherrie-type-body-sm)` 또는 `font-size: var(--cherrie-type-body-sm-size); line-height: var(--cherrie-type-body-sm-line)`로 쓴다. 변수는 스타일마다 `--cherrie-type-<이름>`(축약)·`-size`·`-line`·`-weight`와, 자간이 있는 `display-lg`·`display`·`heading-1`~`3`·`stat`의 `-tracking`이다. `font` 축약은 자간을 건드리지 않으니 `letter-spacing: var(--cherrie-type-heading-2-tracking)`을 따로 쓴다. 크기와 줄 높이를 서로 다른 스타일에서 섞지 않는다. 목록은 `docs/foundations/type.md` 「글자」.
- 문구는 `docs/principles.md` 「내용 원칙」과 `copy.md`를 따른다. 날짜·숫자는 `Cherrie.format`으로 만든다.
- 쪽 여백은 `--cherrie-page-gutter` 하나로 맞춘다. 600px 미만에서 표 감싸개(`cherrie-table-wrap`)·카드 목록(`cherrie-list--card`)·한 면 요약 묶음(`cherrie-stat-group--joined`)·테두리 알림(`cherrie-alert--outline`)은 바깥 상자를 버리고 화면 끝까지 붙는다. 이것이 기본값이다. 부품은 `--cherrie-page-gutter`만큼 음수 여백을 써서 화면 끝에 닿고, 행 글자는 쪽 제목과 같은 선에서 시작한다. `--cherrie-page-gutter`는 밀도 역할이라 `<html data-density>`가 값을 정한다(768px 이상 `compact` 24 · `regular`·`spacious` 32, 미만 16). 쪽 본문은 쪽 틀 `<main class="cherrie-page">`로 감싼다. 쪽 틀이 이 값으로 좌우 여백을 주고 위·아래 여백(`page-pad-top`·`page-pad-bottom`)과 덩어리 사이(`gap-section`)도 준다(`components/Page`). 제품 CSS에서 `--cherrie-page-gutter`를 다시 선언하지 않는다. 여백을 바꾸려면 사이트 밀도를 고른다. 카드·대화상자·서랍·시트·팝오버 안은 붙지 않는다. 상자를 남겨야 하는 자리에는 그 요소나 조상에 `data-bleed="off"`를 단다. 넘쳐서 끝까지 밀리는 쪽 안 분할 선택(`cherrie-segmented`)도 이 표시를 따른다.
- 끝나면 두 테마(`data-theme="light"`·`"dark"`)와 휴대폰 폭(390px)에서 한 번씩 본다.

### 내 코드가 규칙을 지키나

간격 정적 검사(`scripts/check_spacing.py`)를 내 프로젝트 폴더에 돌린다. `--root`에 화면 코드가 든 폴더를 준다.

```bash
# 걸린 자리마다 한 줄씩 보인다(<원본을 받은 폴더>는 원본을 내려받은 경로)
python3 <원본을 받은 폴더>/scripts/check_spacing.py --root ./src --verbose
# 경고가 하나라도 있으면 종료 코드 1(지속 통합에서 막을 때)
python3 <원본을 받은 폴더>/scripts/check_spacing.py --root ./src --strict
```

- 읽는 파일은 `.html`·`.css`·`.scss`·`.js`·`.jsx`·`.ts`·`.tsx`·`.vue`·`.svelte`다. `.scss`의 `//` 줄 주석은 읽지 않는다.
- 스크립트와 `.vue`·`.svelte`에서는 `style="…"` 문자열, `.style.padding =` 대입, 객체 속성(`style={{ padding: 16 }}`, `:style="{ padding: '13px' }"`, `const s = { gap: '24px' }`)을 읽는다. 따옴표 없는 숫자는 px로 본다. styled-components·emotion의 `styled.div`·`css` 뒤 템플릿 글자 안 CSS와 Svelte의 `style:padding="…"`도 읽는다.
- 읽지 않는 꼴도 있다. 변수나 계산으로 만든 값(`padding: base * 2`), Tailwind 같은 유틸리티 클래스(`p-4`), 실행할 때 만드는 스타일은 세지 않는다. 경고가 0이어도 이런 자리는 직접 본다.
- 보지 않는 폴더는 `node_modules`·`vendor`·`dist`·`build`·`.git`·`.next`·`.nuxt`·`.svelte-kit`이다. `lib`(`src/lib`)는 화면 코드라 본다.
- 복사해 온 Armatura 파일은 보지 않는다. 이름이 `armatura.css`·`armatura.js`이거나, 첫 세 줄에 원본 머리(`/* Armatura @v0.1.<N> …`, 예전 꼴 `/* Armatura @<sha> */`, `/* Armatura — …`, `/* @ds-bundle`)가 있거나, 묶음 주소로 받아 jsDelivr 머리(`Combined by jsDelivr.`)에 이 저장소 파일이 적혔거나, CSS가 `@layer cherrie {` 블록을 여는 파일이다. 그래서 `tokens.css`·`bundle.css`를 따로 복사했거나 `armatura.min.css`처럼 이름을 바꿔도 빠진다.
- 판정은 일곱이다(밀도 속성·원시 간격·역할 건너뛰기·숫자 변형·역할 토큰 덮기·작은 변형·옛 쪽 여백). 다른 폴더를 볼 때는 모두 경고이고, `--strict`를 붙이지 않으면 종료 코드는 0이다.
- 밀도는 `--density compact`처럼 준다. 주지 않으면 검사가 `--root`에서 위로 올라가며 `index.html`·`public/index.html`·`src/app.html`·`app.html`의 `<html data-density>`를 찾는다. `package.json`이나 `.git`이 있는 폴더에서 멈춘다. 못 찾으면 출력 첫 줄에 「밀도: 모른다」를 알리고 「작은 변형」을 세지 않는다.
- 이 검사는 글자만 읽는다. 브라우저로 띄운 화면은 재지 않으므로, 화면은 두 테마와 390px 폭에서 직접 열어 본다.

### 아티팩트에서

아티팩트 페이지는 외부 파일을 불러올 수 없어서(허용된 CDN·Google Fonts만) Armatura를 **인라인으로** 넣는다.

1. 위 2단계의 묶음 주소 두 줄을 `curl -fsSL '<주소>'`로 받는다. 쓰는 부품만 담아 크기가 작다. 아티팩트에서는 jsDelivr의 GitHub 경로를 불러올 수 없어 주소를 그대로 걸지 않는다.
2. 페이지 맨 위 `<style>`에 받은 CSS를 통째로, 맨 아래 `<script>`에 받은 스크립트를 통째로 넣는다. 제품 스타일은 그 뒤 `<style>`에 `@layer product`로.
   견본 테마(`themes/<id>.css`)를 쓰면 `armatura.css` 뒤에 별도 `<style>`로 넣고, 테마의 `@import` 줄을 그 `<style>` 맨 위에 둔다(`themes/README.md` 「쓰는 법」).
3. `body`에 `class="cherrie-root"`. `data-theme`은 달지 않는다 — 속성이 없으면 시스템 설정(밝음·어두움)을 따르게 짜여 있어 아티팩트 규칙과 맞는다. `body` 바탕은 `var(--cherrie-bg)`가 이미 칠한다.
4. 글꼴은 위 두 링크(Pretendard npm 경로, IBM Plex Mono Google Fonts)다. 외부 라이브러리가 필요하면(마크다운·코드 색·머메이드) 각 컴포넌트 README에 적힌 고정 버전 CDN 주소를 쓴다.

### 하지 말 것
- 원본 저장소의 파일을 다른 프로젝트 요청 때문에 고치지 않는다. 원본에 넣을 만한 개선이면 그 사실을 사용자에게 알리고 원본에서 따로 작업한다.
- 클래스 이름을 바꾸거나 다른 디자인 시스템(shadcn 기본 테마, Material 등)의 생김새와 섞지 않는다.
- 미리보기 마크업의 접근성 속성을 빼고 옮기지 않는다.

## `docs/extending.md`

브랜드 색·글꼴·모양을 바꾸고 테마·변형·컴포넌트·토큰을 더하는 법이다.

### 변형하고 확장하는 법

- **브랜드 색 바꾸기:** `brand-50`~`brand-900` 열 단계만 갈아 끼운다(`python3 scripts/brand.py "#대표색"`). `key`·`key-solid`·`key-text` 같은 의미 토큰은 이 단계를 가리키는 별칭이라 그대로 따라온다. 대표색이 `brand-400`이 되고, 세 조건을 지킨다: `brand-400`이 `neutral-950` 위 4.5:1 이상, `brand-500`이 흰 글자와 4.5:1 이상, `brand-600`이 흰 바탕 위 4.5:1 이상. 대표색의 색상각은 `danger`와 30도 이상 떨어져야 한다. 더 가까우면 `brand.py`가 값을 쓰지 않고 종료 코드 1로 멈춘다(기초 「색」 쪽의 키·위험 색상각). 주 단추를 브랜드 색으로 칠하려면 `accent` 묶음을 `brand-*`로 다시 가리킨다.
- **글꼴 바꾸기:** `type.families`의 `sans`(본문·표지)·`display`(제목·큰 숫자)·`mono`(코드) 세 줄만 바꾼다. 스타일 이름(`heading-1`, `body` …)은 그대로 둔다. 화면에서 쓰는 클래스는 `cherrie-type-heading-1`, `cherrie-type-body`처럼 `cherrie-type-` 접두가 붙는다.
- **모양 바꾸기:** 모서리를 더 둥글게, 그림자를 더 깊게 하려면 `radius-*`·`shadow-*` 값을 바꾼다. 컴포넌트 CSS는 손대지 않아도 따라온다.
- **견본 테마에서 시작하기:** `themes/<id>.css`(먹·숲·자두)를 `tokens.css` 바로 다음에 불러오면 브랜드 색·글꼴·모서리·그림자가 한꺼번에 바뀐다. 한 파일 합본 `dist/armatura.css`를 쓰면 테마를 그 뒤에 불러온다. 합본의 토큰이 층 밖 맨 위에 있어 앞에 둔 테마는 지기 때문이다. 합본을 `<style>`에 통째로 넣는 아티팩트는 테마를 별도 `<style>`로 두고 `@import`를 그 맨 위에 둔다(`themes/README.md` 「쓰는 법」). 내 테마는 `themes/themes.json`에 대표색 하나와 글꼴·모서리·그림자 값을 적고 `python3 scripts/build_tokens.py`로 만든다. 이 네 묶음 밖의 토큰(의미 토큰·간격·밀도)을 적으면 `build_tokens.py`가 테마를 만들다 멈추고, `check_contrast.py`가 견본 테마마다 두 테마 × 프리셋 대비와 키·위험 색상각을 다시 잰다.
- **테마 더하기:** 새 테마는 의미 토큰만 다시 정의하는 블록 하나다. 원시 팔레트는 건드리지 않는다.

  ```css
  [data-theme="ocean"] {
    --cherrie-bg: var(--cherrie-neutral-50);
    --cherrie-accent: oklch(55% 0.13 200);
    --cherrie-accent-text: oklch(48% 0.12 200);
    --cherrie-focus-ring: oklch(60% 0.13 200);
  }
  ```
- **변형 더하기:** 기존 컴포넌트에 `cherrie-<이름>--<새 변형>` 클래스를 제품 층에 더한다. 컴포넌트가 내부 변수(`--_h`, `--_soft`, `--_ink` 같은 `--_` 접두)로 짜인 곳은 그 변수만 바꾸면 된다.

  ```css
  @layer product {
    .cherrie-btn--brand-outline { background: transparent; color: var(--cherrie-accent-text); border-color: var(--cherrie-accent); }
    .cherrie-badge--neutral-strong { --_soft: var(--cherrie-text); --_ink: var(--cherrie-bg); --_dot: var(--cherrie-bg); }
  }
  ```
- **새 컴포넌트 만들기:** 제품에만 있는 컴포넌트는 `cherrie-` 대신 제품 접두를 써서 `app-<이름>`으로 짓는다. `cherrie-`는 Armatura 부품의 이름이라, 같은 접두를 쓰면 다음에 원본을 다시 복사할 때 이름이 겹친다. 부분은 `__<부분>`, 변형은 `--<변형>`이다. 값은 의미 토큰에서만 가져오고, 상태는 클래스가 아니라 `aria-*`·`data-*`·`:disabled`로 건다. 포커스는 Armatura의 포커스 링(`--cherrie-focus-ring`, 기초 「접근성」 쪽 「조작 요소의 상태 표시」)을 그대로 쓴다.
- **토큰 더하기:** 새 의미 토큰이 필요하면 쓰임 이름으로 짓고(`sidebar-bg`, `chart-grid`), 값은 원시 팔레트의 별칭으로 둔다. 화면 코드가 원시 팔레트(`neutral-*`, `brand-*`)를 직접 쓰게 하지 않는다.
