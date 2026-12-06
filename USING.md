# Armatura로 뼈대 세우기 — 참조 복사 안내

다른 프로젝트나 아티팩트에서 「Armatura 기반으로 디자인 뼈대를 세워 줘」라는 요청을 받은 에이전트가 이 문서를 따른다. Armatura는 설치해서 업데이트를 받는 패키지가 아니라, **읽고 필요한 만큼 복사해 가는 원본**이다. 복사해 간 파일은 그 프로젝트의 것이 된다.

- 원본: https://github.com/yjun1806/armatura (비공개) · 로컬 `~/Documents/projects/armatura`
- 둘러보기: 디자인 시스템 페이지 https://claude.ai/artifact/6L1xX31NxuPSCBpfvx3yZb (컴포넌트를 눌러 볼 수 있다)

- 브라우저 하한: Chrome 105·Safari 16·Firefox 121 이상. CSS가 `:has()`·`@container`를 쓰고, JS는 그에 맞춰 ES2022 문법이다. 복사해 가는 프로젝트가 더 낮은 브라우저를 지원해야 하면 그 프로젝트에서 따로 바꾼다.

## 먼저 읽을 것

1. `README.md` — 규칙 전부(뼈대와 살, 문구, 색·상태, 글자, 간격, 움직임, 접근성, 아이콘, 컴포넌트 목록). 화면을 만들기 전에 끝까지 읽는다.
2. 쓸 컴포넌트마다 `components/<이름>/README.md`(언제 쓰나·마크업·행동·움직임·하지 말 것)와 `preview.html`(그대로 옮겨 쓸 수 있는 마크업 예시).
3. 화면 견본 `components/Template*/` — 목록→상세, 설정, 폼, 로그인, 오류, 첫 사용 빈 화면. 새 화면은 가장 가까운 견본에서 시작한다.
4. `patterns.md`(갱신되는 목록 같은 반복 문제의 해법)와 `copy.md`(표준 문구).

## 절차

### 1. 브랜드를 정한다
대표색이 있으면 원본을 임시로 복제한 곳에서 색 열 단계를 만든다. 원본 저장소의 `tokens.json`은 고치지 않는다.

```bash
git clone git@github.com:yjun1806/armatura.git /tmp/armatura && cd /tmp/armatura
python3 scripts/brand.py "#e8590c"      # brand-50~900 생성 + 두 테마 대비 검사(실패면 종료 코드 1)
python3 scripts/build_bundle.py
```
대표색이 없으면 기본 스타일(검정 주 단추·체리 캔디 키 컬러)을 그대로 쓴다. 글꼴을 바꾸려면 `tokens.json`의 `type.families` 세 줄만 바꾸고 `python3 scripts/build_tokens.py`.

### 2. 필요한 만큼 고른다
`dist/components.json`에 컴포넌트마다 필요한 CSS·JS·아이콘이 적혀 있다. 미리보기에서 `<!-- pv-demo -->`로 감싼 시연용 조작부(OverflowList의 너비 막대 등)는 의존에 넣지 않는다.

```bash
python3 scripts/build_dist.py --pick AppShell,DataTable,Dialog,FormLayout -o /tmp/armatura-kit
```
고른 컴포넌트와 그 의존만 담은 `armatura.css`·`armatura.js`·`USED.md`가 나온다. 전부 필요하면 `python3 scripts/build_dist.py` 뒤 `dist/armatura.css`·`dist/armatura.js`를 쓴다.

### 3. 프로젝트에 넣는다
| 프로젝트 | 넣는 법 |
| --- | --- |
| 정적 HTML·서버 템플릿 | `armatura.css`·`armatura.js`를 `vendor/armatura/`에 두고 불러온다. 마크업은 `preview.html`에서 옮긴다. |
| React·Vue·Svelte | CSS는 그대로 불러오고, 컴포넌트는 그 프레임워크로 다시 짜되 **클래스 이름·속성(`aria-*`, `data-*`)은 미리보기 마크업 그대로** 쓴다. 열고 닫기·포커스 같은 행동은 `armatura.js`를 쓰거나, 그 프레임워크의 접근성 라이브러리(Radix 등)로 대신한다. 아이콘은 `@phosphor-icons/react`·`@phosphor-icons/vue`(이름이 같다). |
| claude.ai 아티팩트 | 아래 「아티팩트에서」. |

공통 규칙:
- 바깥 요소(대개 `body`)에 `class="ui-root"`, 제품 CSS 맨 앞에 `@layer armatura, product;`. 제품 스타일은 `@layer product { … }` 안에 쓴다.
- 복사해 온 `armatura.css`·`armatura.js`는 고치지 않는다. 바꿀 것은 제품 층에서 덮어쓴다. 파일 첫 줄에 원본 커밋을 적어 둔다(`/* Armatura @<git sha> */`).
- 제품에만 있는 컴포넌트는 `ui-` 대신 제품 접두(`app-`)를 쓰고, 값은 Armatura 토큰(`var(--surface)` 등)에서만 가져온다. 새 색·px를 만들지 않는다.
- 아이콘은 Phosphor 한 벌. 손으로 그리지 않는다.
- 글꼴은 링크 두 개로 불러온다. 본문·제목은 Pretendard(쓰는 글자만 받는 분할판), 코드는 IBM Plex Mono:
  `https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css` 와 `https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap`
  Pretendard는 jsDelivr의 npm 경로(`/npm/pretendard@1.3.9/…`)로 부른다. claude.ai 아티팩트의 CSP(불러올 수 있는 주소 목록)가 이 경로를 허용하고, GitHub 경로(`/gh/…`)는 막는다. 저장소의 샘플·미리보기도 모두 이 주소를 쓴다.

### 4. 화면을 짠다
- 바깥은 `AppShell`(사이드바·상단 막대·본문), 화면 안은 `Container`·`Stack`·`Grid`·`Section`으로 배치한다. 요소마다 margin을 주지 않는다.
- 상태는 `Badge`(상태)와 `Tag`(분류)를 섞지 않는다. 빈 자리·불러오는 중·오류는 `EmptyState`·`Skeleton`으로.
- 제품 CSS에서 글자 크기·줄 높이를 직접 쓰지 않는다(`font: 13px/20px …` 금지). `font: var(--type-body-sm)` 또는 `font-size: var(--type-body-sm-size); line-height: var(--type-body-sm-line)`로 쓴다. 변수는 스타일마다 `--type-<이름>`(축약)·`-size`·`-line`·`-weight`와, 자간이 있는 `display-lg`·`display`·`heading-1`~`3`·`overline`의 `-tracking`이다. `font` 축약은 자간을 건드리지 않으니 `letter-spacing: var(--type-heading-2-tracking)`을 따로 쓴다. 크기와 줄 높이를 서로 다른 스타일에서 섞지 않는다. 목록은 README 「글자」.
- 문구는 README 「내용 원칙」과 `copy.md`를 따른다. 날짜·숫자는 `Armatura.format`으로 만든다.
- 쪽 여백은 `--page-gutter` 하나로 맞춘다. 600px 미만에서 표 감싸개(`ui-table-wrap`)·카드 목록(`ui-list--card`)·한 면 요약 묶음(`ui-stat-group--joined`)·테두리 알림(`ui-alert--outline`)은 바깥 상자를 버리고 화면 끝까지 붙는다. 이것이 기본값이다. 부품은 `--page-gutter`만큼 음수 여백을 써서 화면 끝에 닿고, 행 글자는 쪽 제목과 같은 선에서 시작한다. `AppShell` 본문과 `Container`는 이 값을 스스로 내려 준다. `TopNav`는 자기 막대 안에만 `--page-gutter`를 둔다. TopNav 아래 본문은 TopNav의 자손이 아니라 이 값을 물려받지 않는다. 그래서 TopNav 아래 본문은 `ui-container`로 감싸거나 `--page-gutter`를 직접 둔다. 이 틀 밖에서 제품 CSS로 쪽 여백을 주는 화면은 그 요소에 `--page-gutter`를 같은 값으로 둔다(예: `main { --page-gutter: 20px; padding-inline: var(--page-gutter); }`). 안 두면 기본값 16px만큼만 밀려 화면 끝과 어긋난다. 카드·대화상자·서랍·시트·팝오버 안은 붙지 않는다. 상자를 남겨야 하는 자리에는 그 요소나 조상에 `data-bleed="off"`를 단다. 넘쳐서 끝까지 밀리는 쪽 안 분할 선택(`ui-segmented`)도 이 표시를 따른다.
- 끝나면 두 테마(`data-theme="light"`·`"dark"`)와 휴대폰 폭(390px)에서 한 번씩 본다.

## 아티팩트에서

아티팩트 페이지는 외부 파일을 불러올 수 없어서(허용된 CDN·Google Fonts만) Armatura를 **인라인으로** 넣는다.

1. 위 2단계로 쓰는 컴포넌트만 고른 최소 묶음을 만든다. 크기를 줄이기 위해서다.
2. 페이지 맨 위 `<style>`에 `armatura.css`를 통째로, 맨 아래 `<script>`에 `armatura.js`를 통째로 넣는다. 제품 스타일은 그 뒤 `<style>`에 `@layer product`로.
3. `body`에 `class="ui-root"`. `data-theme`은 달지 않는다 — 속성이 없으면 시스템 설정(밝음·어두움)을 따르게 짜여 있어 아티팩트 규칙과 맞는다. `body` 바탕은 `var(--bg)`가 이미 칠한다.
4. 글꼴은 위 두 링크(Pretendard npm 경로, IBM Plex Mono Google Fonts)다. 외부 라이브러리가 필요하면(마크다운·코드 색·머메이드) 각 컴포넌트 README에 적힌 고정 버전 CDN 주소를 쓴다.
5. 디자인 시스템이 필요한 아티팩트 유형(슬라이드·디자인)을 만들 때는 Armatura 페이지를 디자인 시스템으로 고른다.

## 하지 말 것
- 원본 저장소의 파일을 다른 프로젝트 요청 때문에 고치지 않는다. 원본에 넣을 만한 개선이면 그 사실을 사용자에게 알리고 원본에서 따로 작업한다.
- 클래스 이름을 바꾸거나 다른 디자인 시스템(shadcn 기본 테마, Material 등)의 생김새와 섞지 않는다.
- 미리보기 마크업의 접근성 속성을 빼고 옮기지 않는다.
