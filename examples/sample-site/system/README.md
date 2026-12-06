# 디자인 시스템

Armatura 자체를 소개하는 사이트다. 개요, 원칙, 토큰, 컴포넌트 목록과 컴포넌트 상세 다섯 종류의 쪽이 있다. 화면의 숫자·원칙·목록은 저장소의 `README.md`·`tokens.json`·`components/`와 샘플 사이트의 마크업에서 만들었고, 지어낸 데이터가 없다. 샘플 모음 포털(`../index.html`)에서 들어오고, 서버 없이 `index.html`을 파일로 연다.

디자인 시스템이나 샘플 사이트를 바꾸면 다음 명령을 다시 실행한다. `assets/data.js`가 새로 만들어진다.

```sh
python3 examples/sample-site/system/build.py
```

## 쪽과 컴포넌트

| 쪽 | 내용 | 쓰는 컴포넌트 |
| --- | --- | --- |
| `index.html` 개요 | Armatura가 무엇인지와 지금 개수, 원칙 세 절의 요약(원칙 쪽으로 가는 행), 쓰는 법 네 단계, 샘플 모음으로 가는 단추 | TopNav, MobileNav, Container, Stack, Heading, List, CodeBlock, Section(구분선), Button |
| `principles.html` 원칙 | 저장소 README의 「내용 원칙」「조립 원칙」「사람이 짠 화면처럼」(위계와 강조·묶음과 배치·장식과 기호·내용·취향) 전문 | Heading, Section(구분선), Link, Text |
| `tokens.html` 토큰 | 색 88개(쓰임별 표, 밝음·어두움 두 열, 별칭과 실제 값, 대비가 가장 낮은 쌍), 원시 팔레트, 글꼴과 글자 스타일 14개, 간격 막대, 모서리, 두 테마의 그림자, 크기(control·bar 막대 옆에 실제 단추·입력 칸), 움직임 재생, 겹침 순서, 폭 기준 | Heading, Section, Table, Link, Button, TextField, Icon, Text, Grid, Cluster |
| `components.html` 컴포넌트 | 분류별 카드 85개(화면 견본 6개는 뺐다). 썸네일, 이름, README 첫 문단, 샘플에서 쓴 곳 수. 검색, 분류 거르기, 「샘플에서 아직 쓰지 않은 것만」 | TextField, Tag(필터 칩), Section, Grid, Card, AspectRatio, EmptyState |
| `component.html?name=<이름>` 상세 | 경로, 미리보기(iframe, 위 막대에서 고른 테마로 열고 내용 높이에 맞춤), README 본문(코드 블록은 글 폭 안에서 줄바꿈), 샘플 사이트에서 쓴 곳(사이트·쪽 링크), 이전·다음 컴포넌트(분류가 바뀌면 분류 이름을 함께 표시) | Breadcrumb, Heading, Tag, Markdown, CodeBlock, List, EmptyState, Grid, Button, Icon |

공통: `assets/shell.js`가 위 막대와 좁은 폭 메뉴, 테마 전환(SegmentedControl: 밝음·어두움·자동, 고른 값은 localStorage에 둔다)을, `assets/app.js`가 불러오기(불러오는 중·오류·다시 시도)와 짧은 마크다운(`**굵게**`·`코드`·링크)을 맡는다. 쪽 전용 배치는 `assets/app.css`(`@layer product`)에 있고 값은 토큰에서만 가져온다.

화면 견본(`Template*`)을 목록에서 뺀 까닭은 같은 일을 샘플 모음의 사이트가 더 실제에 가깝게 하기 때문이다. `component.html?name=TemplateAuth`처럼 열면 샘플 모음으로 안내한다.

## 데이터

`build.py`와 `usage.py`(표준 라이브러리만)가 만든다.

- 원칙: 저장소 `README.md`의 `## 내용 원칙`·`## 조립 원칙`·`## 사람이 짠 화면처럼` 절. 한 줄 전체가 `**굵게**`인 줄을 묶음 제목으로, `- `로 시작하는 줄을 규칙으로 읽는다.
- 색: `tokens.json`의 `color.tokens`. 별칭은 `scripts/tokens_lib.py`의 `resolve`로 끝까지 따라간다. 대비는 `scripts/check_contrast.py`의 `pairs()`가 정한 쌍을 같은 계산식으로 잰다. 표에는 가장 낮은 값을 보인다. 바탕 토큰에는 그 위 `text*` 글자의 값을 보이고, 검사 쌍에 없는 토큰은 「검사 안 함」이다.
- 컴포넌트: `components/<이름>/preview.html` 첫 줄의 `group`·`height`, 같은 폴더 `README.md`(첫 문단과 전문). 분류 이름과 순서는 `scripts/build_catalog.py`를 쓴다.
- 샘플에서 쓴 곳(`usage.py`):
  1. 컴포넌트마다 자기 표지를 정한다. `scripts/build_dist.py`의 색인(`src/css`가 정의하는 `ui-` 클래스, `src/js`의 `Armatura.register` 이름과 `Armatura.<api>` 정의)을 쓰되, 이름이 같은 자기 파일의 것만 고른다. 이름이 다른 것은 `OWN_FILES`(Checkbox → `check`, TextField → `field` 등)로 잇는다.
  2. 클래스는 블록 단위(`ui-btn`, `ui-tag-group`)로 센다. 블록의 정의가 가장 많이 든 파일이 자기 파일일 때만 자기 블록이다. 여러 부품이 함께 쓰는 막 `ui-overlay`는 세지 않는다.
  3. 사이트 쪽마다 HTML과 그 쪽이 불러오는 사이트 안 JS를 합쳐 글자로 훑는다. JS 문자열 속 클래스, `data-ui`, `setAttribute("data-ui", …)`, `Armatura.<api>` 호출이 걸린다.
  4. 사이트 이름과 순서는 포털 `index.html`의 `SITES`를 따른다. `system`·`shared`는 뺀다.
  - 글자로 세므로 주석 속 이름도 걸린다. 수는 추정치다. 셀 자기 표지가 없는 컴포넌트(Typography)는 「셀 수 있는 클래스·행동이 없습니다」로 보인다.

견본 색은 `data.js`의 값이 아니라 `tokens.css`의 CSS 변수로 칠한다. 그래서 `tokens.json`과 `tokens.css`가 어긋나면 표의 글자 값과 견본 색이 다르게 보인다.

README 본문은 Markdown 컴포넌트(`Armatura.markdown.render`)가 그린다. 이 컴포넌트가 요구하는 marked·DOMPurify는 `components/Markdown/preview.html`과 같은 판을 CDN에서 불러온다. 인터넷이 없으면 README.md 원문 링크를 대신 보인다.

미리보기 iframe은 처음에 `preview.html` 첫 줄의 `height`로 열린다. 열린 뒤에는 `components/standalone.js`가 내용 높이를 `postMessage`로 알려 와 그 높이에 맞춘다. 파일로 열어 부모가 iframe 안을 읽지 못해도 이 메시지는 닿는다. 테마는 주소의 `?theme=light|dark`로 넘기고, `standalone.js`가 그 값을 `html[data-theme]`에 건다. 위 막대에서 테마를 바꾸면 미리보기를 새 주소로 다시 연다.

## 주소로 여는 상태

| 주소 | 상태 |
| --- | --- |
| `principles.html#p-2` | 「사람이 짠 화면처럼」 절 |
| `tokens.html#s-size` | 크기 절. 막대와 실제 컴포넌트 높이 견주기 |
| `components.html?q=날짜` | 검색 |
| `components.html?group=Forms` | 분류 거르기(`Foundations`·`Layout`·`Navigation`·`Actions`·`Forms`·`Feedback`·`Overlays`·`Data`·`Content`·`Identity`) |
| `components.html?unused=1` | 샘플에서 아직 쓰지 않은 컴포넌트만 |
| `components.html?q=없는부품` | 검색 결과 0개 |
| `component.html?name=DataTable` | 상세. 세 사이트에서 쓴 컴포넌트 |
| `component.html?name=Toolbar` | 상세. 샘플에서 쓰지 않은 컴포넌트 |
| `component.html?name=TemplateAuth` | 목록에서 뺀 화면 견본. 샘플 모음 안내 |
| `<아무 쪽>?scenario=error` | 불러오기 실패. 다시 시도해도 같은 오류가 난다 |
| `components.html?scenario=empty` | 컴포넌트 0개 |

`scenario`는 위 막대 링크가 이어 붙인다.

## 점검 순서

1. 1440px 밝음에서 개요·원칙·토큰·컴포넌트 쪽을 연다. 위 막대 아래 선과 제목 줄이 쪽마다 같은 자리인지 본다.
2. `tokens.html` 크기 절에서 막대와 단추·입력 칸의 높이가 같은지 본다(32·40·48·56px).
3. `components.html`에서 「샘플에서 아직 쓰지 않은 것만」을 켠다. 남은 컴포넌트가 샘플에 붙일 다음 후보다.
4. 카드를 눌러 상세로 간다. 미리보기가 잘리지 않는지, 쓴 곳 링크가 그 사이트 쪽을 여는지, 이전·다음이 분류 순서대로 가는지 본다.
5. 390px로 줄여 메뉴 단추로 전체 화면 메뉴를 열고 Esc로 닫는다. 넓은 표와 코드가 상자 안에서 가로로 밀리는지 본다.
6. 어두움에서 같은 순서를 되풀이한다. 썸네일과 미리보기가 어두운 판으로 바뀌는지 본다.

## 지금 보이는 결함

| 어디서 | 무엇 | 원인 |
| --- | --- | --- |
| `component.html?name=DataTable` 설명 첫 목록 | `**클라이언트 모드(기본)**는`이 굵게 바뀌지 않고 별표가 그대로 보인다. 한국어 README에서 「닫는 괄호 + `**` + 조사」 꼴은 흔하다 | Markdown 컴포넌트가 쓰는 marked가 CommonMark 강조 규칙을 따른다. 닫는 `**` 앞이 문장부호이고 뒤가 글자면 닫는 표시로 보지 않는다. 한국어 조사를 붙여 쓰는 경우를 렌더 쪽에서 다루지 않는다(추정) |
| `Section` 안의 소제목 | 절 제목(`ui-section__title`, 15px)보다 그 아래 `ui-heading--3`(16px)이 커서 위계가 뒤집힌다. 이 사이트는 긴 문서 쪽의 절을 `ui-heading--2`로 바꿔 피했다 | `Section`은 촘촘한 업무 화면용 제목 크기만 있고, 그 아래 단계를 어떻게 잇는지 README에 없다 |

### 고쳐진 것(2026-12-05 확인)

처음 만들 때 적었던 결함 네 건은 `src/`에서 고쳐져 지금은 보이지 않는다. `.ui-code`의 낱말 가운데 줄바꿈, `ui-aspect` 안 `<picture>`가 상자를 채우지 않던 것, 표 밖 `ui-empty--compact`의 단추 자리, 48px 입력 칸(`ui-input--lg`)이 없던 것이다. 접두 없는 글자 클래스(`.title`·`.body`)도 `tokens.css`에서 `.ui-type-*`로 바뀌었다.
