# 디자인 시스템

Cherrie 자체를 소개하는 사이트다. 지금은 개요·시작하기·원칙, 토큰 개요와 기초 쪽 아홉(색·글자·간격·모서리·그림자·움직임·아이콘·레이아웃·접근성), 컴포넌트 목록과 상세, 템플릿 목록과 상세, 견본 테마 비교, 샘플 사이트 목록과 사이트 설명, 패턴·문구 쪽이 있고, 모든 쪽이 위 막대(구역 링크)·지금 구역의 왼쪽 탐색·이 쪽 목차·⌘K 검색·이전·다음이 있는 한 쪽 틀을 쓴다. 화면의 숫자·원칙·목록·안내 글은 저장소의 `README.md`·`USING.md`·`patterns.md`·`copy.md`·`tokens.json`·`components/`와 샘플 사이트의 마크업에서 만들었고, 지어낸 데이터가 없다. 샘플 묶음의 첫 쪽(`../index.html`)이 이 사이트 개요(`index.html`)로 넘기고, 서버 없이 파일로 연다. 공개 주소는 https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/ 이고, `main`에 PR이 병합될 때마다 `release` 워크플로가 판을 찍은 사본을 GitHub Pages에 올린다(`docs/maintaining.md` 「판과 릴리스」). 샘플 사이트 목록은 샘플 쪽(`samples.html`)이다.

이 사이트의 독자는 Cherrie를 가져다 쓰는 사람과 에이전트다. 저장소를 고치는 사람용 글(저장소 빌드·시험 스크립트, `tools/capture/`, `CHANGELOG.md`·`docs/maintaining.md`·`docs/repository.md`, 샘플 README의 「점검 순서」·「지금 보이는 결함」, 개인 경로)은 싣지 않는다. 원천 마크다운을 화면과 짝 문서로 옮길 때 `public_scope.py`가 걷어 내고, `tools/capture/test-public-scope.mjs`가 그린 쪽 전부와 짝 문서에서 다시 찾는다. 가져다 쓰는 사람이 돌리는 명령(`brand.py`·`check_spacing.py`·`check_contrast.py`·`build_dist.py`·`build_tokens.py`)은 남긴다. 2026-12-08까지 있던 `changelog.html`(변경 기록)·`contributing.html`(고치는 법)은 개요로 넘기는 옛 주소만 남았고(`<meta name="armatura-moved">`, `contributing.html#k-extend`는 시작하기 `#u-extend`), `docs/extending.md`는 시작하기 「변형하고 확장하는 법」 절이 옮긴다. 이름 없이 서술한 개발 기록도 싣지 않는다. 원천 README에서는 `### 캡처 판정`·`### 고친 기록` 절로 묶어 두면 빠지고, 「현재 상태:」 메모와 `data-audit-` 속성(예시 코드·놀이터·템플릿 전체 마크업)도 빠진다. 그려지는 미리보기는 원천 `preview.html` 그대로라 캡처 판정은 그대로 돈다.

디자인 시스템이나 샘플 사이트를 바꾸면 다음 명령을 다시 실행한다. `assets/data.js`가 새로 만들어진다.

```sh
python3 examples/sample-site/system/build.py
```

## 쪽과 컴포넌트

| 쪽 | 내용 | 쓰는 컴포넌트 |
| --- | --- | --- |
| `index.html` 개요 | Cherrie가 무엇인지와 지금 개수, 원칙 세 절의 요약(원칙 쪽으로 가는 행), 쓰는 법 네 단계, 샘플 모음으로 가는 단추 | Heading, List, CodeBlock, Section(구분선), Button |
| `principles.html` 원칙 | `docs/principles.md`의 「내용 원칙」「조립 원칙」「사람이 짠 화면처럼」(위계와 강조·묶음과 배치·장식과 기호·내용·취향) 전문 | Heading, Section(구분선), Link, Text |
| `getting-started.html` 시작하기 | `USING.md` 전부(먼저 읽을 것·절차 1~5단계·아티팩트에서·하지 말 것). 코드 블록마다 머리줄 복사. 글 속 `patterns.md`·`copy.md`와 부품 이름은 이 사이트의 쪽으로 잇는다. 「AI 도구에 붙여 넣기」 다음 절 「쓰는 부품만 불러오기」(`#u-pick`): 부품과 템플릿(분류별 묶음)을 여럿 고르는 `MultiSelect`, 부품 미리보기 밖 아이콘을 더 고르는 「더 쓸 아이콘」 `MultiSelect`(`dist/parts/icons/` 이름 전부), 받는 크기 한 줄, 고른 것만 이은 묶음 주소 `<link>`·`<script>` 줄(`CodeBlock`, 200px 넘으면 펼치기), 든 아이콘 한 줄. 고를 때마다 다시 그린다(`cherrie-multi-select:change`) | Heading, Section, Markdown(Prose), CodeBlock, Table, Link, MultiSelect, Field |
| `tokens.html` 토큰 | 기초 쪽 아홉으로 가는 카드(묶음별 개수, 원천 첫 문단). 토큰이 한 쪽이던 때의 주소(`#s-color`·`#s-size`·`#token-<이름>`)는 그 값이 옮겨 간 기초 쪽으로 보낸다 | Card(interactive), Grid |
| `foundations-color.html` 색 | 쓰임별 표(밝음·어두움 값을 한 칸에, 대비가 가장 낮은 쌍), 원시 팔레트. 쓰임별 표 뒤에 `docs/foundations/color.md` 「색 — 두 층」「상태 색」의 그 묶음 규칙(640px 미만 본문 폭에서 접힘) | Table, CopyButton, Accordion |
| `foundations-type.html` 글자 | 글꼴, 묶음별 글자 스타일(그 묶음 규칙과 함께), 좁은 화면의 글자, 줄 길이와 줄바꿈, CSS 변수와 클래스 | Table, CopyButton |
| `foundations-space.html` 간격과 밀도 | 그릇 다섯 겹 그림, 밀도 역할 28개 표(간격·쪽과 띠 여백·상자와 행 안쪽·높이·글자·폭), 견본의 밀도를 바꿔 보는 상자, 샘플 사이트별 밀도, 섞는 규칙과 짝 둘, 행 높이(`Table`·`DataTable` 「밀도 세 단계」 예시), 좁은 폭 값, 검사기 셋의 판정. 원시 눈금은 역할 표 바로 뒤. `docs/foundations/space.md` 「간격」「밀도」 문장은 그 규칙을 보이는 절 안에 | SegmentedControl, PageHeader, Table, Card, Grid, DoDont, Example, Badge, CopyButton |
| `foundations-radius.html` 모서리 | 상자 견본, 표, 역할별 모양, 한 줄의 높이(`docs/foundations/radius.md` 「모양」) | Grid, Table, CopyButton |
| `foundations-shadow.html` 그림자 | 두 테마 판, 표, 사진(`docs/foundations/shadow.md` 「면과 그림자」「사진」) | Table, CopyButton |
| `foundations-motion.html` 움직임 | 길이·곡선·거리·비율·흐림 표마다 재생 단추와 「모두 재생」, 부품별 열림과 닫힘, 움직임을 거는 법(`docs/foundations/motion.md` 「움직임」) | Button, Table, CopyButton |
| `foundations-icons.html` 아이콘 | `vendor/phosphor`의 93개 격자. 이름 검색(결과 없음은 copy.md 「검색만 0개」), 굵기·크기 분할 선택, 이름 복사, 쓰는 부품 수(`dist/components.json`). 크기 토큰 표, 마크업과 쓰는 법(`docs/foundations/icons.md` 「아이콘」) | TextField, SegmentedControl, Icon, CopyButton, EmptyState |
| `foundations-layout.html` 레이아웃 | 폭 토큰과 시작선 하나·끝선 하나 그림, 쪽 틀 셋·겉 틀 셋·폭 속성 둘과 쓰는 샘플(`Page` README 「쪽 틀과 겉 틀」과 예시 셋), 쪽 머리 값, 절 리듬과 제목 순서, 읽는 쪽 1440px 좌표 세 경우, 띠 값, 표와 폼의 폭, 격자와 폭 기준(Grid·Container), 쪽 여백 그림, 줄 맞추기, 업무 화면에서 덜 그리기, 크기, 겹침 순서(`docs/foundations/layout.md` 「배치」「정렬」「덜 그리기」는 그 규칙을 보이는 절 안에) | Table, Example, Grid, Card, CodeBlock, DoDont |
| `foundations-accessibility.html` 접근성 | `check_contrast.py`의 검사 넷 전부: 대비 쌍(프리셋별, 요약 통계, 전체·3:1·프리셋이 바꾼 쌍·미달 거르기, 글자·선 색 묶음별 소제목, 두 테마 견본), 상태 짝, 키·위험 색상각, 프리셋 고정 토큰. 포커스 링(견본 칸으로 포커스 옮기기, `00-base.css` 규칙), 조작 요소의 상태 표시, 움직임 줄이기(`zz-reduced-motion.css` 전부), 마크업과 누름 범위(`docs/foundations/accessibility.md` 「접근성」「상태 표시」) | Stat, SegmentedControl, Table, CodeBlock, Button, TextField, Checkbox |
| `components.html` 컴포넌트 | 분류별 썸네일 카드 격자(화면 견본은 템플릿 쪽에 따로 싣는다, 1200px에서 세 줄). 썸네일은 지금 보이는 테마의 판, 이름, README 첫 문단, 샘플에서 쓴 곳 수. 이름·설명 거르기, 분류 칩, 「샘플에서 아직 쓰지 않은 것만」, 결과 없음 상태 | TextField, Tag(필터 칩), Section, Grid, Card(compact), AspectRatio, EmptyState |
| `component.html?name=<이름>` 상세 | 모든 부품이 같은 차례의 표준 절을 쓴다(아래 「컴포넌트 상세의 표준 절」). 원천이 없는 절은 그리지 않는다 | Breadcrumb, Heading, Tag, Example, DoDont, Table, Kbd, CodeBlock, CopyButton, List, Card, AspectRatio, Accordion, EmptyState, Grid, Icon |
| `templates.html` 템플릿 | 화면 견본(`Template*`, 미리보기 1행 `group="Templates"`) 카드 격자. 분류 탭(전체 + 견본이 있는 분류, 고른 탭은 주소의 `?category=`), 카드마다 미리 찍은 큰 썸네일(1200px 화면에서 글자가 있는 576×360 창, 880×550, 늦게 불러오지 않는다)·이름(h2, 상세로, 폴더 이름에서 「Template」을 뗀 것)·README 첫 문장·분류·밀도·「README」·「크게 열기」(쪽을 옮기지 않고 거의 화면 전체의 대화상자로 `preview.html`을 연다. 아래 「템플릿 크게 보기」). 1440px 세 줄, 1200·700px 두 줄, 390px 한 줄. 덜 찬 마지막 줄은 가운데로 민다. 주소로 고른 탭이 넘치는 탭 목록 밖이면 목록만 넘겨 보이게 한다. 분류는 README 둘째 줄의 `<!-- template: category=<값> -->` 주석, 밀도는 미리보기 `<html>`의 `data-density`(없으면 보통)에서 읽는다. 공용 목록 파일이 없어 `Template*` 폴더를 더하고 `build.py`를 다시 돌리면 쪽에 나타난다 | Tabs, Badge(개수), Grid, Card, AspectRatio, Button, EmptyState, Dialog(`cherrie-dialog--full`), SegmentedControl |
| `samples.html` 샘플 | 샘플 사이트 카드 격자(미리 찍은 첫 화면 썸네일 880×550, 늦게 불러오지 않는다 · 이름 · 분야 · 밀도 · 한 줄 설명 · 「설명」 · 「열기」)와 점검 순서. `?site=<폴더>`이면 그 사이트 설명: 경로, 「사이트 열기」·README, 첫 화면 그림, 무엇을 보나(주로 쓰는 부품은 상세 쪽 링크), 쪽 목록, 상태 목록(`capture.json`의 쿼리·앵커가 붙은 경로와 note). 없는 폴더 이름이면 경고 알림과 전체 카드 | Card, Grid, AspectRatio, Breadcrumb, List, Alert, EmptyState |
| `themes.html` 테마 | 견본 테마(`themes/themes.json`) 비교. 왼쪽 칸 맨 위 「이 테마 CSS 복사」(파일 글 그대로, 기본 스타일은 꺼짐. 실패하면 아래 코드 상자를 펼쳐 글자를 선택하고 옆 글 「선택했습니다」, 낭독 「복사하지 못했습니다. 선택된 글자를 직접 복사해 주세요.」), 그 아래 목록 「기본 스타일과 견본 테마 3벌」(라디오 카드: 이름은 그 테마의 제목 글꼴, 한 줄 설명, 브랜드 열 단계 띠, 본문·제목 글꼴과 `radius-md`). 오른쪽 견본 화면 iframe(`theme-preview.html`, 견본 쪽 높이만큼 늘어난다)과 그 위 폭 고르기 「넓은 화면」(1,024px 배치를 칸 폭에 맞춰 줄여 보인다. 문서 쪽 640px 이상의 처음 값)·「휴대폰」(390px 배치 그대로 가운데). 고른 테마는 주소의 `?id=`, 견본 화면의 밝음·어두움은 위 막대를 따른다(다시 열지 않고 메시지로 바꾼다). 아래 「이 테마 CSS」(파일·대표색·글꼴·모서리·대비 쌍 수와 가장 여유가 적은 쌍, CSS 코드 블록)와 「쓰는 법」. 화면 1100px 이상은 목록 300 · 견본 나머지이고 목록 칸이 위 막대 아래에 붙어 견본을 내려 봐도 남는다. 그 아래는 위아래(목록 카드 두 칸). 640px 미만은 목록 카드 대신 테마 이름 Segmented 가 위 막대 아래에 붙는다 | SelectableCard, SegmentedControl, Button, MetadataList, CodeBlock, Section, EmptyState |
| `theme-preview.html` 테마 견본 화면 | 테마 쪽 iframe 이 여는 한 쪽(탐색에 없다). `?id=<견본 테마>`로 `themes/<id>.css`를 `tokens.css` 뒤에 건다. 샘플 상점 「소담 공방」 데이터(`../commerce/assets/data/catalog.js`·`../store/assets/data/store-data.js`)로 그린 상점 머리 막대(분류 링크, 768px 미만은 메뉴 단추가 여는 서랍), 상품 카드 넷(900px 미만 두 칸 두 줄), 주문 폼과 상담 대화창(나란히 같은 높이, 768px 미만 위아래), 재고 표(상태 탭으로 거르기, 640px 미만 쌓기). 손님 화면 셋은 `data-preset="consumer"`, 재고 표는 프리셋 없이 둔다 | TopNav, Drawer, SidebarNav, Card(product), Badge, Button, TextField, SelectableCard, Progress, MetadataList, Checkbox, ChatPanel, Chat, Composer, Avatar, Tabs, Table |
| `playground.html` 놀이터 | 왼쪽 HTML 편집 칸(textarea를 코드 블록 면 위에 겹치고, 밑의 pre가 highlight.js 문법 색으로 같은 글을 그린다)과 오른쪽 미리보기(iframe `srcdoc`, `sandbox`에 `allow-same-origin`이 없어 미리보기 스크립트는 이 사이트의 문서·저장소에 닿지 못한다. srcdoc 문서에서 던지는 `history.replaceState` 오류는 미리보기에만 끼운 스크립트가 삼킨다). 편집 칸은 HTML 문서 한 벌이고 `tokens.css` · `bundle.css` · `bundle.js`를 `<link>`·`<script>`로 부른다(srcdoc의 기준 주소가 이 쪽이라 상대 주소가 맞는다). 미리보기는 출처가 불투명해 이 쪽을 `file://`로 열면 저장소 파일을 부르지 못하므로(「Not allowed to load local resource」), 미리보기를 그릴 때만 그 줄을 `assets/playground-assets.js`에 담긴 글로 바꿔 `<style>`·`<script>`·`data:` 사진으로 넣는다. http로 열어도 같은 길로 그리고, 편집 칸 글·내려받기·공유 주소는 `<link>` 그대로다. 미리보기 테마와 history 오류를 삼키는 스크립트는 글을 넣기 전의 코드에 건다(넣은 `bundle.js` 주석에도 `<html …>` 글이 있어, `<html>`·`<head>` 없는 조각 코드에서 넣은 뒤에 찾으면 스크립트가 중간에 끊긴다). 미리보기 테마(밝음·어두움)와 폭(1280·390, 무대가 640px 보다 좁으면 390으로 연다)은 미리보기에만 걸고(무대가 고른 폭보다 좁으면 그 폭 화면을 `transform: scale`로 줄이고 막대에 비율을 적는다), 밀도와 견본 테마(`themes/themes.json`이 있을 때만 보인다)는 코드의 `data-density`와 테마 `<link>`(tokens.css와 bundle.css 사이)를 고친다. 불러오기는 템플릿 전부와 부품 예시 묶음 전부다(「불러오기」를 눌러야 편집 중인 글을 덮는다). 고칠 때마다 주소의 `#c=`에 코드·테마·폭을 deflate-raw(`CompressionStream`)로 줄여 담고, 「주소 복사」가 그 주소를 복사한다(deflate-raw를 못 하면 `#t=`, 잘린 주소를 열면 경고 토스트, 8,000자를 넘는 주소는 내려받기를 권하는 경고 토스트). 「HTML 내려받기」는 상대 주소를 이 쪽 기준 절대 주소로 바꾼 파일이다. 주소의 `?template=<이름>` · `?component=<부품>&example=<묶음 이름>`으로 열면 그 코드를 불러오고, 없는 이름이면 경고 토스트와 기본 예시(Card 첫 예시)를 연다. 1440px에서 편집 칸 왼쪽 · 미리보기 오른쪽(2 : 3), 놀이터 폭 960px 미만은 위아래 | PageHeader, Button, SegmentedControl, Select, CodeBlock(면·문법 색), Toast |
| `patterns.html` 패턴 | `patterns.md` 15절. 위에 절 목록, 절 끝에 그 절 글에 이름이 나온 부품·화면 견본(`Template*`, 「Template」을 뗀 이름, 누르면 「템플릿 크게 보기」 대화상자)·샘플 화면과 그 패턴을 「」로 부르는 부품 README | List, Section, MetadataList, CodeBlock, Table |
| `content.html` 문구 | `docs/principles.md` 「내용 원칙」 + `copy.md` 11절. 「쓴다」「대신」과 「쓰지 않는다」 열이 있는 표(위치 단어, 짧게 쓰는 문구)만 해야 할 것·하지 말 것 짝으로 그린다 | DoDont, Table, Section |

`build.py`의 `NAV`가 탐색의 파일 이름을 정한다. 파일이 없으면 `exists: false`로 적어 화면이 거른다. 지금은 스물한 쪽이 모두 있다.
`build.py`의 `SECTIONS`가 위 막대 가운데의 구역 링크 여섯과, 구역마다 맡는 `NAV` 묶음을 정한다. 묶음마다 구역이 꼭 하나여야 하고(아니면 `build.py`가 멈춘다), 왼쪽 탐색은 지금 쪽이 든 구역의 묶음만 그린다.

| 구역(위 막대) | 묶음 | 파일(없으면 숨김) |
| --- | --- | --- |
| 문서 | 시작하기 | `index.html`(개요), `getting-started.html`, `principles.html` |
| 문서 | 기초 | `tokens.html`, `foundations-color.html`, `foundations-type.html`, `foundations-space.html`, `foundations-radius.html`, `foundations-shadow.html`, `foundations-motion.html`, `foundations-icons.html`, `foundations-layout.html`, `foundations-accessibility.html` |
| 컴포넌트 | 컴포넌트 | `components.html`(전체 목록), 분류마다 접히는 묶음 아래 `component.html?name=<이름>` |
| 템플릿 | 템플릿 | `templates.html`(전체 목록), 템플릿 분류(`build.py`의 `TEMPLATE_CATEGORIES` 차례, 견본이 있는 분류만)마다 접히는 묶음 아래 `component.html?name=<Template 이름>` |
| 테마 | 테마 | `themes.html`(견본 테마). 쪽이 하나라 왼쪽 탐색이 없다 |
| 놀이터 | 놀이터 | `playground.html`(HTML 편집과 미리보기). 쪽이 하나라 왼쪽 탐색이 없다 |
| 문서 | (묶음 이름 없음) | `patterns.html`(패턴), `content.html`(문구). 원천에 이 둘을 묶는 이름이 없어 탐색에서 묶음 제목 없이 둔다 |
| 샘플 | 샘플 | `samples.html`(전체 목록: 사이트 카드·점검 순서), 사이트마다 `samples.html?site=<폴더>`(무엇을 보나·쪽·상태). 사이트 목록은 `samples.py`가 `../<폴더>/capture.json`과 `../README.md` 「사이트」 표에서 읽는다 |

탐색의 이름은 쪽이 있으면 그 쪽 `<title>`의 「 — 」 앞 글자, 없으면 `NAV`의 이름이다. 「전체 목록」만 이름을 고정했다.

### 쪽 틀

모든 쪽이 `assets/app.js` 한 곳의 쪽 틀을 쓴다. 새 쪽은 아래 뼈대를 그대로 두고 `SystemApp.boot`의 render 안에서 본문만 그린다. 스크립트 순서는 `data.js` → `app.js` → `bundle.js`다. `app.js`가 틀을 `bundle.js`보다 먼저 그려, Cherrie가 처음 훑을 때 완성된 마크업을 본다.

모든 쪽의 `<head>`에는 `<title>` 바로 뒤에 파비콘 세 줄을 둔다. PNG 대체를 먼저, SVG를 뒤에 두어야 SVG를 읽는 브라우저가 SVG를 고른다.

```html
<link rel="icon" href="../../../docs/brand/png/favicon-32.png" type="image/png" sizes="32x32">
<link rel="icon" href="../../../docs/brand/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="../../../docs/brand/png/apple-touch-icon.png">
```

```html
<body class="cherrie-root" data-page="<NAV 의 key>">
<a class="cherrie-app-shell__skip" href="#main">본문으로 건너뛰기</a>
<div class="cherrie-page-shell cherrie-page-shell--fold-lg" data-shell="frame">
  <main id="main" class="cherrie-page" data-frame="read" data-width="fill" data-aside="reserve" tabindex="-1"><div id="view" class="cherrie-page__body">…불러오는 중 뼈대…</div></main>
</div>
<script src="assets/data.js"></script>
<script src="assets/app.js"></script>
<script src="../../../components/bundle.js"></script>
<script>SystemApp.boot((data, view) => { view.innerHTML = …; });</script>
```

**본문 폭은 모든 문서 쪽이 같다.** 왼쪽 탐색이 있는 쪽은 목차가 있든 없든, 읽는 쪽(`read`)이든 목록 쪽(`content`: 토큰·컴포넌트·템플릿·샘플)이든 쪽 틀에 `data-aside="reserve"`를 단다(`Page` 「옆 칸 자리 잡아 두기」). 목차가 없는 쪽은 목차 칸을 비워 둔다. 그래서 본문 칸이 폭마다 한 자리다: 2560px x 656 · 폭 1200, 1920px 336 · 1200, 1440px 272 · 848, 1200px 272 · 896, 1024px 272 · 720, 768px 32 · 704, 390px 16 · 358. 전에는 1440px에서 목차 쪽 848 · 목록 쪽 1136, 2560px에서 시작선 656 · 800으로 갈렸다(2026-12-09). 빼는 쪽은 둘이다. 놀이터는 편집기 도구 쪽이라 `data-width="full"`로 넓히고, 테마는 왼쪽 탐색이 없는 구역이라 시작선이 탐색 칸만큼 다르며 고르기 칸 + 견본 화면 두 칸을 자기 폭으로 짠다. 1440px에서 테마 쪽을 848로 줄이면 견본 화면(1024px 배치)이 86%에서 약 60%로 줄어 글자가 읽히지 않는다. `node tools/capture/test-docs-width.mjs`가 문서 쪽 26곳(상세 넷 · 샘플 설명 셋 포함) × 7폭에서 제목 x · 본문 칸 x · 폭 차이 0을 시험한다.

| 자리 | 무엇 | 컴포넌트 |
| --- | --- | --- |
| 위 막대 | `app.js`가 틀(`data-shell="frame"`) 앞에 끼우는 `TopNav --full --center`. 왼쪽 끝 상표(개요로): Cherrie 상징 24px(`docs/brand/mark.svg`와 같은 인라인 SVG. 잎은 `currentColor`라 어두운 테마에서 밝아지고 열매 둘은 체리색 #C7304F·#E64885 고정) + 8 + 「Cherrie UI」. 링크 이름은 글자 「Cherrie UI」 하나이고 상징은 `aria-hidden`이다. 390px에서도 상표는 줄거나 꺾이지 않는다(`.app-brand`), 화면 한가운데 구역 링크 여섯(문서·컴포넌트·템플릿·테마·놀이터·샘플. 세 칸 `1fr auto 1fr`이라 양옆 폭이 달라도 가운데 축이 화면 가운데다. 지금 구역은 `aria-current`(구역 첫 쪽이면 `page`, 아니면 `true`)와 600 굵기·밑줄), 오른쪽 묶음 맨 앞 판 표기(공개 사이트에만. 「v0.1.12」 같은 태그 글자 링크로 그 판의 GitHub 릴리스를 연다. `cherrie-btn--text cherrie-btn--sm`, 보조 글자색 `text-2`, 숫자 폭 고정, 이름 「v0.1.12 릴리스 노트」. 뒤 단추와 12 띄운다. 저장소의 `app.js`와 쪽 HTML에는 자리표시만 있어 로컬에서 연 사이트에는 없다. 배포 작업의 `scripts/versioning.py stamp`가 `app.js`의 `SITE_VERSION`과 정적 위 막대의 `<!-- cherrie-version -->`를 같은 링크로 바꿔, 그리기 전과 뒤의 자리가 같다), 검색 아이콘 단추(⌘K 팔레트를 연다, 이름·말풍선 「검색 ⌘K」), 테마 아이콘 단추(밝을 때 달, 어두울 때 해. 처음은 시스템 설정을 따르고 누르면 반대 테마를 `localStorage`의 `armatura-docs-theme`에 기억한다), 진한 알약 「시작하기」(`cherrie-btn--primary cherrie-btn--pill`, `getting-started.html`). 상표와 막대 오른쪽 끝은 쪽 여백(`page-gutter`)에 선다. 1023px 이하에서는 구역 링크가 접히고 메뉴 단추가 상표 앞에 나온다. 이 경계는 막대 상자가 아니라 창 폭이라, 스크롤 막대가 폭을 차지하는 브라우저에서도 왼쪽 탐색과 같은 폭에서 접힌다. 640px 미만에서는 「시작하기」가 숨고(서랍의 문서 구역에 있다) 양 끝 아이콘이 쪽 여백선(16)에 닿는다. 손가락 화면에서 아이콘 단추는 44px다 | TopNav, Button, Tooltip, Kbd |
| 왼쪽 탐색 | 지금 구역의 묶음만 그린 위 표의 나무(`cherrie-page-shell__nav`). 문서 구역은 시작하기·기초·안내 넷, 컴포넌트 구역은 전체 목록과 분류 묶음(묶음이 하나뿐인 구역은 묶음 제목이 위 막대 구역 이름을 되풀이하므로 두지 않는다), 템플릿 구역은 전체 목록과 분류 묶음이다. 항목이 하나뿐인 구역(테마·놀이터)은 왼쪽 탐색을 두지 않고 쪽 틀이 화면 폭을 다 받는다. 컴포넌트 묶음 위에 이름 거르기 칸(TextField `cherrie-input--sm`)이 있다. 글자를 치면 이름에 그 글자가 든 컴포넌트만 남기고 남은 분류를 펼치며 건수를 남은 수로 바꾼다. ↓는 첫 결과로, 결과 안 ↑·↓는 앞뒤로, 첫 결과에서 ↑는 칸으로, Enter는 첫 결과를 열고, Esc는 지워 처음 펼침으로 돌아간다. 한글 입력기가 조합 중인 키(조합을 끝내는 Enter)는 받지 않는다. 결과가 없으면 「「<글자>」에 맞는 컴포넌트가 없다.」. 컴포넌트는 분류마다 접히는 묶음(건수 표시)이고, 지금 쪽이 든 묶음만 펼쳐져 있다. 위 막대 아래에 붙어 따라오고 길면 탐색 안에서 스크롤한다. 지금 항목이 보이게 탐색만 처음 한 번 스크롤한다. 1023px 이하에서는 숨고 서랍이 같은 나무를 보인다 | SidebarNav, TextField, Page(`cherrie-page-shell`) |
| 서랍 | 1023px 이하에서 위 막대의 메뉴 단추로 여는 왼쪽 서랍. 맨 위 「구역」 묶음에 구역 링크 여섯(지금 구역은 흰 알약), 그 아래 왼쪽 탐색과 같은 지금 구역 나무. 거르기 칸에 들어가거나 글자를 치면 서랍 본문을 굴려 칸을 서랍 머리 바로 아래에 둔다(칸 아래 내용이 짧으면 목록 끝 빈 자리를 늘려 굴릴 거리를 만든다. 결과가 칸 아래에 바로 보이고 가상 키보드에 가리지 않는다). Esc는 처음에 글자를 지우고, 칸이 비었으면 서랍을 닫는다. 연 채 창을 1024px 이상으로 넓히면 서랍이 닫힌다 | Drawer, SidebarNav |
| 이 쪽 목차 | 본문의 `h2[id]`로 만든다(쪽의 `body`에 `data-toc-levels="3"`이면 `h3[id]`까지). 쪽 안쪽 폭이 968px 이상(왼쪽 탐색이 있는 화면 1272px 이상)이면 본문 오른쪽 칸에 붙어 따라오며 지금 절을 표시한다(DOM에서는 본문 뒤라 키보드·화면 낭독기가 h1을 먼저 만난다). 본문 칸은 이때 680px 이상이고, 2560px에서 1200px까지 넓어진다(`Page` 「채우는 읽는 쪽」). 그보다 좁거나 예시 틀을 「넓게」 보는 동안은 쪽 머리(h1과 설명) 바로 뒤의 접힌 단추 한 줄이다. 「넓게」는 그 예시만 목차 자리까지 펴고 다른 예시 폭은 그대로 두며, 목차가 이미 접힌 폭(1024~1271px)에서는 칸이 없다. 본문 요소(미리보기·표·예시 틀)는 목차 칸에 들어가지 않는다 — 캡처 관문 「옆 칸 겹침」. 부품·템플릿 상세의 개요 미리보기는 기본 폭(본문 칸)으로 연다. 다른 자리에 두려면 render가 `<div data-toc-slot></div>`를 둔다. 절이 셋 미만이면 숨긴다 | TableOfContents |
| 쪽 끝 이전·다음 | 왼쪽 탐색과 같은 차례로 앞뒤 쪽. 위에 「이전 · 묶음」을 적고(이름 없는 묶음은 「이전」만), 컴포넌트는 「컴포넌트 · 탐색」처럼 분류까지 적는다. 지금 쪽이 데이터에 없으면(없는 컴포넌트) 이전·다음을 그리지 않는다. 640px 미만에서는 위아래로 쌓인다 | Card(interactive, compact), Icon |
| 검색(⌘K) | 빈 검색어면 쪽 목록, 글자를 치면 쪽·컴포넌트·토큰·클래스에서 찾는다(이름이 같거나 검색어로 시작하는 것이 앞, 묶음마다 20~30개). 고르면 그 쪽·행으로 간다. 결과가 없으면 `copy.md` 「빈 상태」의 검색 줄(「「<검색어>」와 맞는 결과가 없습니다」·「검색어를 바꿔 보세요.」)과 「검색어 지우기」·「컴포넌트 목록」 | CommandPalette, Kbd, Button |

`app.js`는 이 밖에 불러오기(불러오는 중·오류·다시 시도)와 짧은 마크다운(`**굵게**`·`코드`·링크), 빈 상태 마크업을 맡는다. 본문을 나중에 다시 그리면 `SystemApp.frame.refresh()`로 목차를 다시 만든다. 쪽 전용 배치는 `assets/app.css`(`@layer product`)에 있고 값은 토큰에서만 가져온다.

문서 쪽이 쓸 부품 셋을 Cherrie에 더했다. `Example`(예시 틀: 테마·폭 390 전환과 코드 펼치기·복사), `DoDont`(해야 할 것·하지 말 것 두 칸), `CopyButton`(이름 옆 복사 단추)이다. 컴포넌트 상세가 셋을 모두 쓰고, 기초·안내 쪽은 표 이름 칸마다 `CopyButton`을, 문구 쪽은 `DoDont`를, 레이아웃 쪽 Grid 예시는 `Example`을 쓴다. `Example`에 `data-theme-value`를 주지 않으면 위 막대에서 고른 테마를 따라가고, 예시 막대에서 테마를 고른 뒤에는 그 값에 머문다.

놀이터 데이터는 `playground.py`가 만든다(`build.py`가 부르고 `assets/playground-data.js`에 쓴다). 템플릿 목록은 `build.py`가 찾은 `Template*` 폴더 그대로라 템플릿을 더하면 `build.py` 재실행만으로 불러오기에 들어간다. 템플릿 미리보기의 `<script src="../standalone.js">` 줄은 Cherrie 세 줄(`tokens.css`·`bundle.css`·`bundle.js`, 첫 `<style>` 앞)로 바꾸고, 나머지 상대 주소는 놀이터 쪽 기준으로 다시 적는다. 이 줄이 없는 템플릿이면 `build.py`가 멈춘다. 예시는 상세 쪽 「변형과 상태」의 예시 묶음 코드를 쪽 틀(`<main class="cherrie-page">`)에 넣은 문서다. 부품 예시의 상대 주소(사진 등)도 상세 쪽 예시 틀(`components/<부품>/preview.html`) 기준이라 같은 방식으로 다시 적는다. `playground.py`는 편집 칸 코드가 부르는 저장소 파일(Cherrie 세 파일 · 견본 테마 CSS · 스타일시트 `<link>`·`<script src>`·`<img src>`로 부르는 파일, 사진은 `data:` 주소)의 글을 `assets/playground-assets.js`(`window.PlaygroundAssets`, 약 1.3MB)에도 쓴다. `bundle.css`·`bundle.js`를 다시 만들면 `build.py`도 다시 돌려야 놀이터 미리보기에 반영된다(`test-built-fresh.mjs`가 잡는다). `python3 examples/sample-site/system/test_playground.py`가 데이터를, `node tools/capture/test-playground.mjs`가 쪽을(`file://`로 연 미리보기 포함), `node tools/capture/test-file-scheme.mjs`가 모든 쪽을 `file://`로 시험한다.

화면 견본(`Template*`)은 컴포넌트 목록에서 빼고 템플릿 쪽(`templates.html`)에 싣는다. 상세는 같은 `component.html?name=<이름>`이다. 템플릿은 자기 클래스·스크립트가 없어 「클래스·속성·이벤트·토큰」과 「샘플에서 쓴 곳」을 그리지 않고, 「해야 할 것」「하지 말 것」은 그림 칸 없는 목록 절이며, 「관련 부품」은 「쓰는 부품」이다. 경로는 「템플릿」, 분류 태그는 템플릿 쪽의 그 분류 탭으로 가고, 메타 줄 첫 칸은 밀도다. README 절 「쓰는 부품」과 「화면 순서」는 「구성」 절로 간다. 컴포넌트의 「구성 요소」 절과 같은 자리이고, 템플릿에는 부분 표가 없어 절 이름이 「구성」이다. 분류 값은 dashboard(대시보드) · table(표) · form(입력 폼) · settings(설정) · auth(로그인) · tools(도구) · content(콘텐츠) · ai(AI) · gallery(갤러리) · shell(앱 틀) · state(상태 화면)이고, 주석이 없거나 모르는 값이면 `build.py`가 멈춘다. 화면에 보이는 템플릿 이름(카드 제목, 상세 제목·경로·문서 제목, 왼쪽 탐색, ⌘K 검색 결과, 이전·다음 쪽, 놀이터 불러오기 목록, 크게 보기 머리, 패턴 쪽 「화면 견본」 링크)은 폴더 이름에서 「Template」을 뗀 이름이다(`build.py`의 `template_label`, data.js 의 `label`, TemplateDashboard → Dashboard). 부품 이름처럼 영어 PascalCase 로 둔다. 폴더 이름 `components/Template*`는 바꾸지 않는다 — Calendar·Chat·Table 은 같은 이름의 부품 폴더가 있다. 같은 까닭으로 템플릿 상세의 문서 제목(탭 제목)은 「Calendar 템플릿 — Cherrie 디자인 시스템」처럼 「템플릿」을 붙인다. 주소(`component.html?name=`, `#preview=`, 놀이터 `?template=`)와 썸네일 파일 이름은 폴더 이름을 그대로 쓴다.

**템플릿 크게 보기**(`assets/template-viewer.js`): 템플릿 쪽 카드와 템플릿 상세 메타 줄의 「크게 열기」, 패턴 쪽 「화면 견본」 링크(`data-tpl-view="<폴더 이름>"`)는 Dialog 의 `cherrie-dialog--full`을 열고 안에 `preview.html`을 iframe 으로 띄운다. 막의 상하좌우 여백은 24px 로 같고, 640px 미만에서는 화면 전체다. 머리 줄은 이름 · 고른 화면 설명(분류 · 밀도 · 화면 폭과 줄인 비율) · 폭(넓게·태블릿·390) · 테마(밝음·어두움) · 「새 탭에서 열기」(예전 동작) · 「놀이터에서 열기」 · 닫기다. 폭은 놀이터와 같은 방식이다. iframe 은 고른 폭(넓게는 1280px 과 무대 폭 가운데 큰 값, 태블릿 768, 390) 그대로 두고 무대가 좁으면 `transform: scale`로 줄인다. 처음 폭은 무대가 640px 미만이면 390, 1024px 미만이면 태블릿, 그 밖은 넓게다. 테마는 쪽 테마를 따르고, 고르면 같은 출처에서는 미리보기 문서의 `data-theme`만 바꾼다(file:// 에서는 `?theme=`으로 다시 연다). 열린 동안 주소에 `#preview=<폴더 이름>`(고른 폭·테마는 `&width=`·`&theme=`)이 붙는다. 단추로 열면 기록이 하나 늘어 뒤로 가기가 대화상자를 닫고, 그 주소를 바로 열면 열린 채 시작한다. 앞으로 가기로 다시 연 대화상자도 닫을 때 그 기록을 되돌린다(같은 주소가 둘 남지 않는다). 아는 견본이 아닌 `#preview=`는 열지 않고 주소에서 지운다. Esc · 막 누르기 · 닫기로 닫히고 포커스는 연 단추로 돌아온다. 주소에 절 위치(`#s-…`)가 있어 닫으며 뒤로 가는 이동이 그 절로 스크롤하더라도, 연 때의 스크롤 위치와 연 단추의 포커스를 되돌린다. 미리보기 안에 포커스가 있을 때의 Esc 도 닫는다(같은 출처일 때). iframe 은 열 때마다 새로 만들고 닫을 때 뗀다 — 있는 iframe 의 주소를 바꾸면 그 이동이 쪽 기록에 쌓여 뒤로 가기가 미리보기만 되돌린다.

`python3 examples/sample-site/system/test_templates.py`가 새 폴더를 더했을 때 목록에 드는지 시험하고, `node tools/capture/test-templates-page.mjs`가 쪽을 1440·700·390px 두 테마로 시험한다.

### 컴포넌트 상세의 표준 절

`component_doc.py`가 README 절 이름을 아래 표준 절로 잇는다(`SECTION_MAP`). 잇지 못한 절은 「변형과 상태」 바로 뒤에 README 이름 그대로 절 하나씩(`#s-readme-<번호>`) 선다. 쪽 끝에 몰지 않는다. 화면은 `assets/component-page.js`가 그린다.

| 차례 | 절 | 원천 |
| --- | --- | --- |
| 1 | 개요 | README 첫 문단(쪽 머리 설명), 그 뒤 머리글 문단과 「푸는 문제」, `preview.html` 전체를 담은 `Example` |
| 2 | 언제 쓰나 | 「언제 쓰나」 절. README가 `### 쓰지 않을 때` 소제목으로 가른 부품만 「쓸 때」「쓰지 않을 때」 두 묶음으로 보인다. 소제목이 없는 절(표·문단 하나)은 차례 그대로다. 글을 읽어 짐작하지 않는다. 다른 부품 이름은 그 상세로 잇는다 |
| 3 | 구성 요소(템플릿은 「구성」) | 부분 표(`component_doc.py`의 `anatomy_table`). README에 부분 클래스를 행 머리에 둔 표(머리 「클래스·요소·부분 \| 뜻·하는 일·역할·설명·내용」)가 있으면 그 표에서 첫 칸이 클래스 이름만인 행을 그대로 옮긴다(클래스마다 `CopyButton`, 복사 값은 태그를 뗀 이름). 속성 선택자가 든 상태 행(`tbody[aria-busy="true"]`)과 첫 칸에 쓰는 법이 붙은 행은 뺀다. `cherrie-table__truncate` 같은 도우미 클래스는 BEM 부분이라 남긴다. 그런 표가 없으면 「마크업」 html 코드의 자기 부분 클래스(나온 차례, 감싼 부분 수만큼 들여 씀)와 태그, 그 뒤에 코드에 없지만 README 「부분:」 목록에 있거나 README가 이름·역할을 준 부분(요소 칸 —). 이름 칸은 README가 「이름(`__부분`)」(괄호 안이 그 부분 코드 하나일 때)이나 「이름은 `__부분`」 꼴로 부른 낱말. 「README 문장」 칸은 그 부분이 주어인 문장(「`__foot`은 …」)이나 정의하는 문장(「날짜 구분은 `cherrie-chat__day`」), 없으면 이 부품의 부분 가운데 그 부분 하나만 부르는 문장에 「언급」 표시. 문장은 README 문단과 글머리표 항목에서만 찾는다(표 칸·번호 목록의 조각은 역할이 아니다). 줄인 이름(`__avatar`)은 자기 부분 가운데 그 접미사가 하나뿐이고 부품 블록이 하나이거나 그 부분이 주된 블록(코드에 먼저 나온 블록)의 것일 때만 센다. 이름이나 문장이 있는 부분이 둘 미만이거나 빈 행이 절반을 넘으면 표 없이 메모만 둔다. 표 아래 「구성 메모」는 「마크업」·「클래스」 항목 가운데 `__부분` 이름이 든 것과 「쓰는 컴포넌트」. 표가 있으면 「부분:」 목록 항목과 표에 든 문장을 문장 단위로 뺀다(뺀 문장의 부분 이름은 이름표 줄에 남는다) |
| 4 | 변형과 상태 | 「마크업」 항목 가운데 `--변형`·`aria-`·`disabled`·「변형」「상태」가 든 것, `preview.html`의 예시 묶음(`data-example`)마다 `Example` 하나(`?example=<이름>`). 30줄 이하인 코드는 처음부터 펼쳐져 있고(`data-code="open"`, 더 긴 코드는 「코드」 단추로 연다), 무대와 코드 사이 한 줄 설명(`__note`)에 묶음의 설명과 「이 모양을 만드는 클래스·속성」(그 부품의 API 표에 든 클래스·속성 가운데 코드에 쓰인 것)을 적는다. 처음 넷만 바로 보이고, 여섯 개 이상이면 나머지는 접힌 `Accordion` 안에 둔다(iframe 수와 Tab 횟수를 줄인다) 예시 틀 막대의 제목 뒤에 「놀이터에서 열기」(`playground.html?component=<부품>&example=<묶음 이름>`)가 있다. 템플릿 상세는 쪽 머리 메타 줄에 같은 링크(`?template=<이름>`)를 둔다 |
| 4-1 | README 절 이름 그대로 | 위에 잇지 못한 부품만의 절(Chart 「색」, AppShell 「머리 막대」 …). 절 하나에 h2 하나 |
| 4-2 | 행동과 움직임 | 「행동」 가운데 키·접근성 문장(6번 절로 간다)을 뺀 나머지와 「움직임」. 한쪽만 있으면 절 이름이 「행동」이나 「움직임」이고, 「움직임」이 「없다.」 한 문장뿐이면(문단이든 항목 하나짜리 목록이든) 그리지 않는다 |
| 5 | 해야 할 것과 하지 말 것 | 같은 이름의 절. `DoDont` 두 칸. 칸마다 README 절 끝의 `html` 코드 블록을 그림 칸(`__example`)에 그린다. 목록·첫 그림 밖 글(문단, 둘째 예시 코드)은 두 칸 아래에 둔다. 목록 없이 문단만 있는 README(`List`·`TreeList` …)는 「해야 할 것」「하지 말 것」 두 절에 문단으로 둔다 |
| 6 | 접근성과 키보드 | 「행동」·「접근성」 문장 가운데 키 이름(Tab·Enter·Space·Esc·방향키·Home·End·Shift+↑ 등)이 든 조각으로 만든 `Kbd` 표. 「키보드:」 문장은 쉼표마다 한 행이다. 좁은 폭 절은 이름 있는 키(Esc·Enter 등)가 든 문장만 쓰고 「캡처에서 볼 것」 메모는 뺀다. 앞뒤가 띄어 쓰인 「→」(「15px → 17px」)는 흐름 표시로 보고, 「화살표」는 같은 조각에 키·방향·누르기·옮기기가 있을 때만 키로 센다. 「행동」의 접근성 항목(aria·포커스·낭독 등). 그 아래 「색 대비」 표: 이 부품 몫 CSS 규칙이 읽는 색 토큰(`component_doc.py`의 `rule_tokens`. 주어 클래스가 다른 부품 블록인 규칙은 그 부품 몫이라 tooltip.css 의 `.cherrie-kbd`는 Kbd 표에 든다)끼리의 조합 가운데 `check_contrast.py`의 `pairs()`에 있는 것. 두 색이 실제로 한 자리에서 겹치는지는 보지 않는다. 바탕 짝이 부품 규칙에 하나도 없는 글자·선 토큰은 쪽 바탕(`bg`·`surface`) 위에서 잰 행(「쪽 바탕」)이다. 값은 `build.py`가 같은 계산식으로 기본 프리셋 두 테마에서 잰 것, 기준과 WCAG 항목(4.5:1 → 1.4.3, 3:1 → 1.4.11). 테마 칸 이름은 열 머리에만 있고(쌓인 표에서는 칸 위 `data-label`), 칸 안 묶음은 줄바꿈되어 표가 본문 폭(1200px에서 606px)을 넘지 않는다. 수치는 고정 폭(7ch)이라 배지 시작선이 행마다 같다. 16쌍을 넘으면 접힌 `Accordion`이다. 표가 없는 컴포넌트는 까닭(자기 CSS 파일 없음 · 색 토큰 없음 · 읽는 색 토큰이 짝에 없음)을 한 줄로 적는다 |
| 7 | 휴대폰 모양 | 폭 390으로 연 `Example`, 「좁은 폭」·「좁은 폭·손가락 화면」·「좁은 폭과 넘침」·「반응형」 |
| 7-1 | 이 부품만 불러오기(템플릿은 「이 템플릿만 불러오기」) | `dist/parts.json`(`assets/parts-data.js`의 `window.SystemParts`). 받는 크기 한 줄(파일마다 잰 brotli 합, 전체 압축판 대비 %)과 이 부품 묶음 주소 `<link>`·`<script>` 두 줄(`CodeBlock`, 주소는 글자 어디서나 끊어 하이픈 자리에서 「-」만 한 줄에 남지 않게 한다), 그 아래 든 아이콘 목록과 빠진 아이콘을 더하는 길(시작하기 「더 쓸 아이콘」, `icons/<이름>.min.js` 항목) 한 줄. 판은 배포 때 `app.js`에 찍힌 태그이고, 판이 없는 사본(로컬·`file://`)은 Pages 전체 압축판 주소를 보이고 그 사실을 크기 줄에 적는다. 주소 규칙은 `assets/parts-url.js`(= `scripts/parts.py`, `tools/capture/test-parts.mjs`가 두 구현을 견준다). 그리기는 `app.js`의 `partsCode` |
| 8 | 코드 | 「마크업」의 코드 블록(`CodeBlock`, 복사), 나머지 문장, 「소비자가 주는 것」 |
| 9 | 클래스·속성·이벤트·토큰 | 자기 파일(`usage.py`의 `own_stems`)의 `src/css`·`src/js`. 클래스는 자기 블록만, 속성은 `data-`·`aria-`, 이벤트는 `cherrie-x:y` 문자열, 명령형은 README 「명령형:」 줄, 토큰은 `var(--…)` 가운데 `tokens.json`에 있는 것. 설명 칸은 그 이름을 `코드`로 처음 부르는 README 문장이다. 그런 문장이 없는 이름은 표에 넣지 않고 표 아래에 이름만 모은다. 이름마다 `CopyButton` |
| 10 | 관련 부품 | README 글(코드 블록 밖)에 나오는 다른 부품 이름, 처음 나온 차례. 썸네일 카드 |
| 11 | 샘플에서 쓴 곳 | `usage.py`. 640px 미만에서는 접힌 `Accordion`으로 시작한다 |

옛 주소 `#s-more`(쪽 끝 「더 읽기」)는 그 글이 옮겨 간 첫 절(`#s-readme-1` 또는 `#s-behavior`)로 바뀐다.

## 데이터

`build.py`와 `usage.py`(표준 라이브러리만)가 만든다.

- 안내 쪽(`guides.py`): `USING.md`·`patterns.md`·`copy.md`·`CHANGELOG.md`·`docs/maintaining.md`를 블록 목록(제목·문단·목록·표·코드·인용)으로 바꿔 `data.js`의 `guides`에 둔다. 화면은 `assets/doc.js`가 Prose·CodeBlock·Table(쌓기)·DoDont로 그린다. 글 속 파일 이름은 그 글을 보이는 쪽으로 잇고, 사이트에 쪽이 없는 `docs/*.md`(`docs/decisions.md`·`docs/platform.md` …)는 저장소의 원본 파일로 잇는다(`doc.js`의 `docHref`). 기초 쪽 글은 쪽마다 파일 하나인 `docs/foundations/<쪽>.md`의 절이다. 쪽 끝에 절째 붙이지 않는다. `guides.py`의 `FOUNDATION_FLOW`가 그 파일의 절을 낱개(문단·표·목록 항목)로 쪼개, 낱개마다 쪽 머리 설명(`lead`), 어느 절의 시각화 앞(`s-id^`)·뒤(`s-id`), 또는 뺌(`None`, 쪽의 토큰 표·견본이 같은 값을 보일 때)을 정한다. 원천에 낱개가 늘거나 첫 글자가 바뀌어 짝이 맞지 않으면 빌드가 멈춘다. 원천 글만으로 된 절(글자 「좁은 화면의 글자」, 레이아웃 「줄 맞추기」 …)의 제목도 여기서 정한다. 쪽 머리 메타 줄에 「<파일> 원문」 링크와 옮긴 절 이름이 있다. 옛 주소 `#<접두>-rule-<번호>`(쪽 끝 README 절)는 그 글이 처음 놓인 절로 바뀐다(`moved`). 글 대부분이 다른 절에 놓이면 `FOUNDATION_FLOW`의 `moved`에 직접 적는다(`#a-rule-1` → `#s-feedback`). 아이콘은 `vendor/phosphor/`의 파일과 `build_dist.py`의 부품별 아이콘 색인이다.
- 원칙: `docs/principles.md`의 `## 내용 원칙`·`## 조립 원칙`·`## 사람이 짠 화면처럼` 절. 한 줄 전체가 `**굵게**`인 줄을 묶음 제목으로, `- `로 시작하는 줄을 규칙으로 읽는다.
- 색: `tokens.json`의 `color.tokens`. 별칭은 `scripts/tokens_lib.py`의 `resolve`로 끝까지 따라간다. 대비는 `scripts/check_contrast.py`의 `pairs()`가 정한 쌍을 같은 계산식으로 잰다. 표에는 가장 낮은 값을 보인다. 바탕 토큰에는 그 위 `text*` 글자의 값을 보이고, 검사 쌍에 없는 토큰은 「검사 안 함」이다.
- 컴포넌트: `components/<이름>/preview.html` 첫 줄의 `group`·`height`, 같은 폴더 `README.md` 첫 문단. 분류 이름과 순서는 `scripts/build_catalog.py`를 쓴다.
- 묶음 주소: `dist/parts.json`(`scripts/build_dist.py`가 만든다)을 그대로 `assets/parts-data.js`(`window.SystemParts`, 약 50KB)에 둔다. 부품 상세 「이 부품만 불러오기」와 시작하기 「쓰는 부품만 불러오기」만 쓰므로 모든 쪽이 받는 `data.js`에 넣지 않고, `component.html`·`getting-started.html`만 이 파일과 `assets/parts-url.js`를 부른다.
- 컴포넌트 상세의 표준 절: `component_doc.py`가 `assets/component-docs.js`(`window.SystemComponentDocs`, 약 1MB)로 따로 쓴다. `component.html`만 이 파일을 읽는다.
- 놀이터(`playground.py`): `assets/playground-data.js`(`window.PlaygroundData`, 약 0.7MB)에 템플릿 문서·부품 예시 묶음 코드·견본 테마 목록(`themes/themes.json`이 있고 `themes/<id>.css`가 있는 것)을 따로 쓴다. `playground.html`만 이 파일을 읽는다. 미리보기에 글로 넣을 파일(`tokens.css`·`bundle.css`·`bundle.js`·견본 테마·템플릿과 예시가 부르는 파일)은 `assets/playground-assets.js`(`window.PlaygroundAssets`, 약 1.3MB)에 따로 쓰고, 이것도 `playground.html`만 읽는다.
- 탐색(`nav`): `build.py`의 `NAV` 표. 쪽 파일이 있는지(`exists`)와 그 쪽 `<title>`을 읽는다.
- 검색 색인(`search`): 컴포넌트(이름·분류·README 첫 문장), 토큰(`tokens.json`의 색·글꼴·글자 스타일·간격·모서리·그림자·크기·움직임·겹침·폭 기준, 쓰임 첫 문장), 클래스(`src/css`가 정의하는 `cherrie-` 클래스 가운데 블록이 어느 컴포넌트의 자기 블록인 것, 아래 「샘플에서 쓴 곳」과 같은 표지). 토큰은 그 묶음의 기초 쪽(`foundations-*.html`)이 있으면 그 쪽의 `#token-<이름>`으로, 없으면 `tokens.html`의 같은 행으로 간다. 클래스는 그 컴포넌트 상세로 간다. 쪽은 `app.js`가 탐색 나무에서 더한다.
- 샘플에서 쓴 곳(`usage.py`):
  1. 컴포넌트마다 자기 표지를 정한다. `scripts/build_dist.py`의 색인(`src/css`가 정의하는 `cherrie-` 클래스, `src/js`의 `Cherrie.register` 이름과 `Cherrie.<api>` 정의)을 쓰되, 이름이 같은 자기 파일의 것만 고른다. 이름이 다른 것은 `OWN_FILES`(Checkbox → `check`, TextField → `field` 등)로 잇는다.
  2. 클래스는 블록 단위(`cherrie-btn`, `cherrie-tag-group`)로 센다. 블록의 정의가 가장 많이 든 파일이 자기 파일일 때만 자기 블록이다. 여러 부품이 함께 쓰는 막 `cherrie-overlay`는 세지 않는다.
  3. 사이트 쪽마다 HTML과 그 쪽이 불러오는 사이트 안 JS를 합쳐 글자로 훑는다. JS 문자열 속 클래스, `data-cherrie`, `setAttribute("data-cherrie", …)`, `Cherrie.<api>` 호출이 걸린다.
  4. 사이트 이름과 순서는 `examples/sample-site/README.md` 「사이트」 표를 따른다(`samples.py`의 `readme_rows`). `system`·`shared`는 뺀다.
  - 글자로 세므로 주석 속 이름도 걸린다. 수는 추정치다. 셀 자기 표지가 없는 컴포넌트(Typography)는 「셀 수 있는 클래스·행동이 없습니다」로 보인다.

견본 색은 `data.js`의 값이 아니라 `tokens.css`의 CSS 변수로 칠한다. 그래서 `tokens.json`과 `tokens.css`가 어긋나면 표의 글자 값과 견본 색이 다르게 보인다.

README 글은 `build.py`가 블록(문단·목록·표·코드)으로 미리 나눠 두고, 상세 쪽이 `cherrie-prose`·`CodeBlock`·`Table`로 그린다. 그래서 CDN의 marked·DOMPurify가 없어도 상세 쪽이 그려진다.

미리보기는 `Example`의 `data-src` iframe이다. 처음 높이는 320px이고, 열린 뒤에는 `components/standalone.js`가 내용 높이를 `postMessage`로 알려 와 그 높이에 맞춘다. 파일로 열어 부모가 iframe 안을 읽지 못해도 이 메시지는 닿는다. 테마는 주소의 `?theme=light|dark`로 넘기고, `standalone.js`가 그 값을 `html[data-theme]`에 건다. 위 막대에서 테마를 바꾸면 막대에서 테마를 고르지 않은 예시가 따라 바뀌고 iframe을 새 주소로 다시 연다. `?example=<이름>`을 붙이면 `standalone.js`가 그 예시 묶음만 남긴다(예전 `?section=<번호>`도 열린다).

### 미리보기 예시 묶음(`data-example`)

`preview.html`의 예시마다 묶음 경계를 단다. `build.py`가 이 묶음으로 미리보기를 나눠 「변형과 상태」의 예시 틀을 만들고, 표시가 빠진 미리보기가 있으면 문제를 찍고 1로 끝난다.

| 속성·클래스 | 뜻 |
|---|---|
| `data-example="<이름>"` | 예시 묶음 하나. 이름은 쪽 안에서 겹치지 않는다. 묶음 안에 묶음을 두지 않는다 |
| `data-example-note="<글>"` | 한 줄 설명. 없으면 묶음 이름표(`pv-cap`)의 「이름 — 설명」에서 설명을 따온다 |
| `data-example-with="<id> <id>"` | 묶음 밖에 둔 짝 요소(여는 단추가 가리키는 `dialog`·서랍)를 코드와 `?example=` 화면에 함께 넣는다 |
| `<template data-example-code>` | 스크립트가 채우는 부품처럼 화면 마크업을 그대로 옮길 수 없을 때 코드 글자를 직접 준다 |
| `data-example-figure` | 열린 대화상자·토스트처럼 스크립트가 띄우는 모양을 멈춘 채 그린 묶음. 상세 쪽에 코드 칸과 「놀이터에서 열기」 없이 그림만 보이고 놀이터 목록에서 빠진다(따라 쓰면 닫기·포커스 가두기가 없는 가짜 부품이 된다). `data-example-note`(무엇을 그렸고 따라 쓸 예시는 어느 것인지)와 `inert`·`aria-hidden="true"`가 함께 있어야 한다 |
| `<script data-example-script>` | 묶음 안에서 그 예시를 채우는 스크립트(표에 행을 넣는 `setRows` 등). 다른 스크립트와 달리 코드에 남아, 붙여 넣으면 같은 행이 그려진다 |
| `pv-control`·`pv-controls`·`pv-out`·`pv-result`·`pv-filler` | 미리보기 조작부(폭 바꾸기 단추 등), 결과 칸, 스크롤을 만드는 채움 글. 코드에서 빠지고 묶음 밖에 있어도 된다 |

코드는 묶음 마크업에서 미리보기 도우미(`pv-*`)를 걷어 낸 것이다. 이름표(`pv-cap` 등)는 빠지고, 묶음 상자는 풀리고, 줄 배치 도우미는 같은 간격의 `cherrie-cluster`·`cherrie-stack`으로 바뀐다. 그대로 빈 문서에 붙여 넣으면 미리보기와 같게 그려진다.

### 해야 할 것·하지 말 것 그림 칸

README의 「해야 할 것」「하지 말 것」 절 끝에 `html` 코드 블록을 하나씩 둔다. 그 절의 첫 항목을 그린 예시이고, 상세 쪽의 `DoDont` 그림 칸(`__example`)이 된다. 목록이 있는데 그림이 없으면 `build.py`가 문제로 찍는다.

## 에이전트용 짝 문서

문서 사이트의 쪽마다 에이전트가 읽는 마크다운이 하나씩 있다(`agents/`, 짝 문서). 사람이 「이 컴포넌트로」「이 템플릿 스타일로」 하며 쪽 링크를 주면, 에이전트가 그 쪽의 짝 문서를 열어 일한다. 쪽은 스크립트로 그려 HTML 본문이 비어 있으므로, 공개 주소만 받은 에이전트(클로드 앱·코덱스 앱 등)도 읽을 수 있는 정적 파일을 둔다. `build.py`가 부르는 `agents.py`가 만들고, 손으로 쓴 사본은 없다.

| 쪽 | 짝 문서 | 원천 |
| --- | --- | --- |
| `component.html?name=<이름>` | `agents/components/<이름>.md` | 부품 README(절 이름 그대로, 표준 차례로 다시 놓음), `component_doc.py`의 예시 묶음 코드·키 표·색 대비·관련 부품, `dist/components.json`의 CSS 조각·스크립트·아이콘 |
| `component.html?name=Template<이름>` | `agents/templates/<이름>.md` | 템플릿 README, `preview.html` 전체(「이 템플릿 스타일로 만들기」 순서, 배치 부품과 쓰인 부품) |
| `foundations-<쪽>.html` | `agents/foundations/<쪽>.md` | `docs/foundations/<쪽>.md` 전부, 그 쪽 토큰 표(`tokens.json` 값, 검색 색인이 정한 토큰 → 쪽) |
| `samples.html?site=<폴더>` | `agents/samples/<폴더>.md` | 사이트 README·`capture.json`의 쪽 |
| `templates.html#preview=Template<이름>`(템플릿 보기 창) | `agents/templates/<이름>.md` | 위 템플릿 짝 문서 그대로. 카드를 누르면 주소가 이 꼴이 되어, 사람이 「이 템플릿 스타일로」 하며 가장 흔히 주는 주소다 |
| `components/<이름>/preview.html`(「새 탭에서 열기」·「미리보기만 따로 열기」) | `agents/components/<이름>.md`, 템플릿은 `agents/templates/<이름>.md` | 위 컴포넌트·템플릿 짝 문서 그대로 |
| `examples/sample-site/<폴더>/<쪽>.html`(샘플 사이트의 쪽) | `agents/samples/<폴더>.md` | 위 사이트 설명 짝 문서 그대로 |
| `component.html`(이름 없음) · `theme-preview.html`(테마 쪽 iframe) | `agents/components.md` · `agents/themes.md` | 목록 쪽 · 테마 쪽 짝 문서 그대로 |
| 그 밖의 `<쪽>.html` | `agents/<쪽>.md` | 시작하기 `USING.md`·`docs/extending.md`, 원칙 `docs/principles.md`, 패턴 `patterns.md`, 문구 `copy.md`, 테마 `themes/themes.json`·`themes/README.md`, 목록 쪽은 `data.js`의 목록 |

컴포넌트·템플릿 짝 문서는 차례가 같다: 한 줄 설명 → 불러올 파일(공개 주소와 복사 경로, 글꼴, 테마·밀도) → 언제 쓰나 → 마크업 → 예시 묶음 → 소비자가 주는 것 → 해야 할 것 → 하지 말 것 → 좁은 폭 → 접근성(키 표, 색 대비 요약) → 행동·움직임 → 그 밖의 README 절 → 관련(짝 문서 링크) → 끝나면 확인할 것(콘솔 오류, 아이콘, 두 테마, 390px 넘침, 키보드, `check_spacing.py`). README에 「해야 할 것」「하지 말 것」「좁은 폭」 절이 없으면 없다고 적고 따를 공통 규칙으로 잇는다. 원천의 상대 링크는 공개 주소(https://cherrie-labs.github.io/cherrie-ui/…)로, 짝 문서가 있는 원천은 짝 문서 주소로 바꾼다. 파일 하나만 받아도 링크가 살도록 짝 문서끼리 절대 주소로 잇고, 글 속 주소는 `<…>`로 감싸 뒤에 붙는 조사가 주소로 읽히지 않게 한다.

쪽 안에서 짝 문서를 가리키는 자리는 넷이다.

- `<head>` 끝의 `<link rel="alternate" type="text/markdown" href="agents/….md">`와 `llms.txt` 링크. 표지 주석 사이를 `shell.py`가 다시 쓴다. 쿼리로 내용이 바뀌는 `component.html`·`samples.html`은 이름마다 한 줄(`data-agent-for="<이름>"`, `component.html` 123줄)을 둔다. 쿼리는 정적 파일이 읽지 못하므로, 스크립트 없이 HTML을 읽는 에이전트가 이름으로 고를 수 있는 목록을 둔 것이다. 쪽마다 정적 HTML(`component/Button.html` 같은)을 만드는 길은 쪽 122개가 더 생기고 상세 쪽 주소가 둘이 되어 버렸다.
- 템플릿 보기 창(`template-viewer.js`) 이름 아래 설명 줄 끝의 「에이전트용 문서」. 주소는 `templates.html`·`component.html` `<head>`의 템플릿마다 한 줄(`data-agent-for="Template<이름>"`)에서 읽는다. 창 뒤 쪽 머리의 링크는 그 쪽(템플릿 목록)의 짝 문서 그대로다.
- `<main>` 맨 앞의 `<noscript>` 한 줄. `<head>`를 버리고 본문만 글로 바꾸는 가져오기 도구도 짝 문서 경로와 주소 규칙을 읽는다. 스크립트가 도는 화면에는 보이지 않는다.
- 쪽 머리 맨 아래의 「에이전트용 문서」 링크(`app.js`의 `placeAgentLink`, `cherrie-link`, `body-sm`·`text-2`). 쪽 머리 메타 줄 크기라 제목·설명보다 한참 작다. 링크만 늘어선 상세 쪽 메타 줄(「README.md 원문」 옆)에는 그 끝에, 글로 된 메타 줄이 있거나 없는 쪽에는 한 줄을 따로 둔다. 원천 설명 글 끝에 붙이면 그 글의 일부로 읽혔다(2026-12-08 테마 쪽 「원천 … → themes/<id>.css 에이전트용 문서」). 없는 컴포넌트 상세에는 두지 않는다.

문서 사이트 밖 HTML도 `<head>`에 같은 표지 주석 묶음을 둔다(`agents.py`의 `write_heads`): 부품 미리보기 `components/<이름>/preview.html` 122개, 샘플 사이트의 쪽, 저장소 첫 주소 `index.html`(공개 주소 https://cherrie-labs.github.io/cherrie-ui/)과 샘플 묶음 첫 주소 `examples/sample-site/index.html`. 첫 주소 둘은 넘기기만 하는 쪽이라 넘김(meta refresh)을 따르지 않는 가져오기 도구가 본문만 보므로, 본문에도 `llms.txt`·`AGENTS.md` 링크를 손으로 적어 둔다. 미리보기 마크업을 옮겨 쓰는 템플릿 「전체 마크업」과 놀이터는 이 묶음을 뺀다(`strip_agent_head`). 옮긴 자리에서는 상대 주소가 틀린다. 짝 문서의 「원천」 줄이 저장소 폴더를 가리킬 때는 GitHub 폴더 보기(`https://github.com/cherrie-labs/cherrie-ui/tree/main/…`)로 잇는다. GitHub Pages는 `index.html` 없는 폴더를 404로 돌려준다.

`llms.txt`는 저장소 루트(공개 주소 https://cherrie-labs.github.io/cherrie-ui/llms.txt)와 이 폴더에 같은 글로 있다. 시작 순서, 주소 규칙 표, 짝 문서 전체 목록(시작과 안내 · 기초 규칙 · 컴포넌트 · 템플릿 · 샘플 사이트)이다. 짝 문서를 모두 이은 `llms-full.txt`는 두지 않는다. 153개를 이으면 4,090KB(2026-12-08, `build.py`가 「에이전트용 짝 문서」 줄에 찍는 합계)라 한 번에 읽기에 크다. 루트 `AGENTS.md`와 `skills/cherrie/SKILL.md`의 주소 규칙 표도 `agents.py`의 `ADDRESS_RULES`에서 쓴다.

`node tools/capture/test-agent-docs.mjs`가 짝 문서 수 = 쪽 수, 주소 규칙대로의 파일, 짝 문서 · `llms.txt` · `AGENTS.md` · `SKILL.md`의 공개 주소 링크(2026-12-08 7,682개)가 저장소의 실제 파일인지, 상대 링크와 조사가 붙은 주소가 없는지, 쪽 `<head>` 링크, 문서 사이트 폴더의 HTML 파일마다 주소 규칙이 가리키는 짝 문서가 있는지, 문서 사이트 밖 HTML 158개의 `<head>` 링크가 주소 규칙과 같은지, `file://`로 연 쪽 12개와 템플릿 보기 창(주소로 연 것과 카드를 눌러 연 것)의 「에이전트용 문서」가 실제 파일로 가는지 본다. 폴더 주소는 그 폴더에 `index.html`이 있을 때만 산 링크로 센다. `test-built-fresh.mjs`가 빌드를 빠뜨린 짝 문서를 잡는다.

## 주소로 여는 상태

| 주소 | 상태 |
| --- | --- |
| `principles.html#p-2` | 「사람이 짠 화면처럼」 절. 목차의 지금 절도 그 절이다 |
| `tokens.html#s-size` | 옛 주소. 레이아웃 쪽 크기 절(`foundations-layout.html#s-size`)로 간다 |
| `tokens.html#token-border-subtle` | 옛 주소. 색 쪽의 그 행으로 간다 |
| `foundations-color.html#token-border-subtle` | 검색이 여는 토큰 행 |
| `foundations-accessibility.html` | 거르기 「미달」을 고르면 빈 상태 「미달인 쌍이 없습니다」 |
| `foundations-icons.html` | 이름 칸에 없는 이름을 치면 빈 상태와 「검색어 지우기」 |
| `components.html?q=날짜` | 이름·설명 거르기 |
| `components.html?group=Forms` | 분류 거르기(`Foundations`·`Layout`·`Navigation`·`Actions`·`Forms`·`Feedback`·`Overlays`·`Data`·`Content`·`Identity`) |
| `components.html?unused=1` | 샘플에서 아직 쓰지 않은 컴포넌트만 |
| `components.html?q=없는부품` | 검색 결과 0개 |
| `component.html?name=DataTable` | 상세. 표준 절이 모두 있는 컴포넌트 |
| `component.html?name=Button#s-variants` | 변형과 상태. 이름표 다섯 개가 예시 틀 하나씩 |
| `component.html?name=Calendar#s-a11y` | 키 표(「키보드:」 문장을 쪼갠 행) |
| `component.html?name=Chat#s-anatomy` | 구성 요소 표. 마크업 차례의 부분, `__msg` 안 부분은 들여 쓰고 코드 밖 `__jump`는 끝에 |
| `component.html?name=Table#s-anatomy` | README 「클래스 \| 뜻」 표에서 옮긴 구성 요소 표 |
| `component.html?name=Button#s-a11y` | 색 대비 18쌍(글자 4.5:1, 선 3:1), 접힌 `Accordion` 안 |
| `component.html?name=Dialog#s-api` | 클래스·속성·이벤트·명령형·토큰 의존 표 |
| `component.html?name=Chart#s-readme-1` | 표준 절에 잇지 못한 README 절. 「변형과 상태」 뒤에 README 이름 그대로 |
| `component.html?name=Toolbar` | 상세. 샘플에서 쓰지 않은 컴포넌트 |
| `component.html?name=Icon` | 첫 컴포넌트. 이전은 「전체 목록」이고 왼쪽 탐색의 「기본 요소」 묶음이 펼쳐져 있다 |
| `templates.html?category=state` | 템플릿 분류 거르기(상태 화면 2) |
| `templates.html?scenario=empty` | 템플릿 0개. 본문 빈 상태, 왼쪽 탐색에 분류 묶음이 없다 |
| `component.html?name=TemplateDashboard` | 템플릿 상세. 제목·경로 「Dashboard」, 경로 「템플릿」, 분류 태그, 밀도, 크게 열기 |
| `templates.html#preview=TemplateDashboard&width=390&theme=dark` | 템플릿 크게 보기 대화상자가 390 화면 · 어두운 테마로 열린 채 시작 |
| `component.html?name=TemplateNone` | 없는 템플릿. 템플릿 목록 안내 |
| `playground.html?template=TemplateDashboard` | 놀이터에 템플릿을 불러온 상태(템플릿 상세의 「놀이터에서 열기」) |
| `playground.html?component=Button&example=변형` | 놀이터에 부품 예시 묶음을 불러온 상태(예시 틀 막대의 「놀이터에서 열기」) |
| `playground.html?template=TemplateNone` | 없는 이름. 경고 토스트와 기본 예시 |
| `<아무 쪽>?search=border` | ⌘K 검색이 열린 채, 검색어 `border`의 결과 |
| `<아무 쪽>?search=없는부품` | ⌘K 검색 결과 없음. 「검색어 지우기」·「컴포넌트 목록」 |
| `<아무 쪽>?scenario=error` | 불러오기 실패. 다시 시도해도 같은 오류가 난다 |
| `components.html?scenario=empty` | 컴포넌트 0개. 왼쪽 탐색·휴대폰 메뉴에 컴포넌트 하위 목록이 없고, 검색 색인에서도 컴포넌트·클래스가 빠진다 |
| `component.html?name=DataTable&scenario=empty` | 없는 컴포넌트. 탐색에 지금 쪽 표시가 없고 이전·다음도 없다 |

`scenario`는 위 막대·왼쪽 탐색·이전·다음·검색 결과 링크가 이어 붙인다. 쪽 본문과 틀(탐색·이전·다음·검색)은 `app.js`의 같은 시나리오 변환을 거친 데이터를 쓴다.

## 점검 순서

1. 1440px 밝음에서 개요·원칙·토큰·컴포넌트 쪽을 연다. 위 막대 아래 선, 왼쪽 탐색, 제목 줄이 쪽마다 같은 자리인지 본다.
2. 색 쪽을 끝까지 내린다. 오른쪽 목차의 지금 절이 스크롤을 따라 바뀌고, 맨 끝에서 마지막 절이 켜지는지 본다.
3. ⌘K(Ctrl+K)로 검색을 열어 `border-subtle`을 친다. 고르면 색 쪽의 그 행으로 가는지 본다. 없는 이름을 치면 「검색어 지우기」가 나오는지 본다.
4. `components.html`에서 카드를 눌러 상세로 간다. 왼쪽 탐색에서 그 분류가 펼쳐져 있고 지금 항목이 표시되는지, 쪽 끝 이전·다음이 분류 순서대로 가고 분류가 바뀌면 분류 이름이 바뀌는지 본다.
5. 1024px로 줄인다. 목차가 본문 위의 접힌 단추가 되고, 눌러 펼친 뒤 링크를 누르면 닫히는지 본다.
6. 390px로 줄여 메뉴 단추로 전체 화면 메뉴를 연다. 왼쪽 탐색과 같은 나무인지 보고 Esc로 닫는다. 넓은 표와 코드가 상자 안에서 가로로 밀리는지 본다.
7. 어두움에서 같은 순서를 되풀이한다. 썸네일과 미리보기가 어두운 판으로 바뀌는지 본다.

## 지금 보이는 결함

| 어디서 | 무엇 | 원인 |
| --- | --- | --- |
| 상세 「접근성과 키보드」 | 키 표의 행 나눔이 낱말 규칙(`component_doc.py`의 `KEY`·`FLOW_ARROW`·`ARROW_WORD_OK`)이다. Calendar의 「Shift와 함께 연」처럼 조합을 말로 적은 문장은 키 칸에 Shift 하나만 보인다 | README가 키 조작을 표로 적지 않는다. 동작 칸은 README 글 그대로라 내용이 지어지지는 않는다 |
| 상세 「클래스·속성·이벤트·토큰」 | 클래스·속성·이벤트 1,474개 가운데 739개는 README에 그 이름을 부르는 문장이 없어 표 아래 이름 목록에만 있다 | 원천 README가 그 이름을 설명하지 않는다. 설명을 채우려면 각 부품 README에 문장을 더한다 |
| `Section` 안의 소제목 | 절 제목(`cherrie-section__title`, 15px)보다 그 아래 `cherrie-heading--3`(16px)이 커서 위계가 뒤집힌다. 이 사이트는 긴 문서 쪽의 절을 `cherrie-heading--2`로 바꿔 피했다 | `Section`은 촘촘한 업무 화면용 제목 크기만 있고, 그 아래 단계를 어떻게 잇는지 README에 없다 |

### 고쳐진 것(2026-12-05 확인)

처음 만들 때 적었던 결함 네 건은 `src/`에서 고쳐져 지금은 보이지 않는다. `.cherrie-code`의 낱말 가운데 줄바꿈, `cherrie-aspect` 안 `<picture>`가 상자를 채우지 않던 것, 표 밖 `cherrie-empty--compact`의 단추 자리, 48px 입력 칸(`cherrie-input--lg`)이 없던 것이다. 접두 없는 글자 클래스(`.title`·`.body`)도 `tokens.css`에서 `.cherrie-type-*`로 바뀌었다.
