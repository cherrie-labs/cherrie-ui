# 화면 캡처 검사

저장소 루트에서 실행한다. Node.js 20 이상이 필요하다. 브라우저는 Playwright 전용 창 없는 브라우저(`chromium-headless-shell`, 약 100MB)를 한 번 내려받아 쓴다(`browser.mjs`). 설치된 Google Chrome은 창 없는 모드여도 macOS에서 켜질 때마다 Dock 아이콘·창이 잠깐 나타나고 띄우는 데 더 오래 걸려서 바꿨다. 전용 브라우저가 없으면 경고를 내고 설치된 Chrome으로 대신 띄운다. `ARMATURA_BROWSER=chrome`을 주면 처음부터 설치된 Chrome으로 띄운다(대체 경로 시험용). `report.json`의 `shots.browser`에 어느 쪽으로 띄웠는지 남는다.

```sh
npm ci --prefix tools/capture   # playwright-core 와 esbuild·terser(개발 의존. scripts/build_dist.py 가 minify.mjs 로 압축판·부품별 파일을 만든다. JS 는 esbuild 로 줄인 뒤 terser 로 지역 이름을 한 번 더 줄인다)
node tools/capture/node_modules/playwright-core/cli.js install chromium-headless-shell
node tools/capture/capture.mjs
node tools/capture/capture.mjs --only Dialog,DataTable,Cover --out out/capture/sample
node tools/capture/capture.mjs --only 'Sample-*' --out out/capture/sample-site
node tools/capture/capture.mjs --compare out/capture/sample --out out/capture/next
node tools/capture/capture.mjs --only Card,Table --widths 1440,1200 --out out/capture/wide
node tools/capture/capture.mjs --changed --out out/capture/changed   # origin/main 과 견줘 바뀐 파일이 닿는 화면만
```

설치 도구가 내려받기 100% 뒤 압축 풀기에서 멈추면(Node 26에서 확인) 끄고, 로그에 나온 zip 주소를 `curl -L -o hs.zip <주소>`로 받아 `unzip -q hs.zip -d ~/Library/Caches/ms-playwright/chromium_headless_shell-<번호>`로 푼 뒤 그 폴더에 빈 `INSTALLATION_COMPLETE` 파일을 만든다.

**바뀐 것만 찍기(`--changed [기준]`).** 기준(기본 `origin/main`)과의 차이와 커밋 안 된 변경을 모아 찍을 화면을 고른다(`changed.mjs`). 병합 전 확인은 이것으로 하고, 인자 없는 전체 캡처는 토큰을 바꿨거나 여러 단계를 합친 뒤 한 번 돌린다.

| 바뀐 파일 | 찍는 화면 |
| --- | --- |
| `tokens.css`·`tokens.json`·토큰 생성 스크립트, `src/js/00-core.js`, 검사기(`audit`·`capture`·`layout-tokens`·`images`·`image-check`·`png`·`settle`·`browser`) | 전체 |
| `components/<이름>/…` | 그 부품 미리보기 |
| `src/css/<이름>.css`, `src/js/NN-<이름>.js`(지금은 `01-icons`·`02-format`) | 마크업(샘플은 사이트 스크립트 포함)에 `cherrie-<이름>`이 나오는 부품 미리보기와 샘플 쪽 |
| `examples/sample-site/<사이트>/…` | 그 사이트 쪽 전부(`shared/`·샘플 폴더 바로 아래 파일은 샘플 전부) |
| `examples/layouts/…` | 배치 조립 예시 전부(`Layout-*`) |
| 만든 파일(`components/bundle.*`, `dist/`, 문서 사이트 `data.js`·`component-docs.js`, 썸네일·샘플 사이트 썸네일, `01-icons.js`) | 없음(원천 변경을 따라온다) |

`tools/capture/test-changed.mjs`가 이 규칙을 시험한다. 이 규칙에 없는 원천(`src/headless/`·`src/classic/`·`src/design/`, 번호 없는 `src/js` 그리기 스크립트 `chart.js` 등)을 바꾸면 `--changed`는 「찍을 화면이 없습니다.」를 내고 끝난다. 그때는 인자 없는 전체 캡처를 돈다.

`components/*/preview.html` 전체(Cover 포함)와 샘플 모음의 상태 목록(사이트마다 `examples/sample-site/<사이트>/capture.json`. 첫 쪽 `examples/sample-site/index.html`은 문서 사이트로 넘기기만 해서 목록이 없다)을 밝음·어두움 × 1200·700·390px로 찍는다. 폭은 `--widths`로 바꾼다. 동시에 찍는 쪽 수는 기본이 코어 수에서 넷을 뺀 값(2~8)이고 `--jobs N`으로 바꾼다. 12코어에서 156장으로 잰 값은 4개 106초, 8개 56~57초, 12개 45~339초, 16개 72초다. 8을 넘기면 빨라지지 않고, 남는 CPU가 0%까지 떨어져 같은 컴퓨터의 다른 작업이 느려졌다. 고정 2초 기다림과 찍기 줄 세우기를 걷어낸 뒤(2026-12-08) 인자 없는 전체 1,704장은 8개 동시 623초(실패 0)였다. 그 전 전체 기록은 설치된 Chrome으로 1,668장 2,483초다. 같은 부품 30개·샘플 30쪽 360장을 4개 동시로 견주면 348초가 209~233초로 줄었다. 700px는 사이드바가 서랍으로 접히고 쪽 여백이 16으로 모이지만 640px 미만 규칙(44px 조작 요소, 화면 끝까지 붙는 표·목록)은 아직 걸리지 않는 폭이다. 원본의 스타일·스크립트·CDN·본문 속성을 보존한 임시 페이지에 `tokens.css`, `components/bundle.css`, `components/bundle.js`를 넣는다. 이 파일들은 미리 빌드돼 있어야 한다. 원본은 수정하지 않고 임시 페이지는 실행 뒤 지운다. 공용 빌드 파일 세 개는 실행 시작 때 복사해 고정하고 SHA-256을 `report.resources`에 남긴다. 다른 작업자의 재빌드가 한 회차의 중간부터 섞이지 않게 하기 위해서다.

샘플 사이트는 임시 페이지를 만들지 않고 저장소 루트를 띄운 서버에서 쪽 주소를 그대로 연다. 이름은 `Sample-` 뒤에 `capture.json`의 `name`을 붙인다(`Sample-commerce-orders`처럼 사이트 이름으로 시작한다). 경로는 그 `capture.json`이 있는 폴더 기준이다. `--only 'Sample-*'`처럼 끝에 `*`를 붙이면 그 앞부분으로 시작하는 이름을 모두 고른다. 테마는 `data-theme` 대신 `prefers-color-scheme`으로 바꾼다. 앱 틀은 본문 영역 안에서 스크롤하므로, 본문 칸이 더 스크롤하지 않을 만큼 화면을 늘려(본문 칸 아래 탭 막대 높이 포함, 최대 6000px) 전체를 찍는다. 샘플은 `tokens.css`와 빌드 파일을 직접 불러오므로 고정 복사본을 쓰지 않는다. 실행 도중에 다시 빌드하면 샘플 캡처에는 새 빌드가 섞인다.

결과 기본 위치는 `out/capture/YYYYMMDD-HHMM/`이다. 같은 분에 다시 실행하면 같은 파일을 덮어쓰므로 결과를 보존하려면 `--out`을 쓴다. `index.html`을 열면 컴포넌트별로 폭마다 밝음·어두움 두 장을 볼 수 있다. 각 행은 밝음·어두움 순서이며, 위에서부터 넓은 폭이다. `report.json`에는 선택자·글자·대비값·오류 전문이 남는다.

콘솔 error, 실행 오류, 가로 넘침, 빈 화면, 바뀌지 않은 아이콘, 글자 대비 미달, 상태 면 대비 미달(`state-surface`, 아래), 샘플 쪽의 쪽 단위 검사 관문 경고(아래 「쪽 단위 검사」), 찍은 그림 판정(아래 「찍기와 그림 판정」) 중 하나라도 있으면 종료 코드가 1이다. 모두 통과하면 0이다. 대비 기준은 4.5:1이며 24px 이상 또는 굵기 700 이상·19px 이상 글자는 3:1이다. 비활성 요소와 placeholder는 제외한다. 비활성 입력칸에 연결된 label과, 보이는 조작부가 모두 비활성인 복합 입력칸의 글자도 제외한다. 전체 페이지에 보이되 아래로 스크롤해야 하는 글자도 검사하며, 숨김·잘린 글자는 제외한다.

Google Fonts와 외부 CDN은 실제 요청한다. 요청은 최대 15초, 글꼴 준비는 추가 최대 10초 기다린다. 실패해도 나머지 캡처를 계속하며 오류와 글꼴 상태를 보고서에 남긴다. 움직임 줄이기는 요청하지 않는다. 글꼴 준비 뒤에는 쪽이 조용해질 때까지 기다린다(`settle.mjs`, 아래 「찍기와 그림 판정」). 무한 반복 애니메이션은 계속 움직이고, 조용해진 뒤에도 돌고 있으면 예전처럼 준비 2초 뒤의 프레임을 찍는다.

비교는 이름이 같은 PNG의 RGBA 값이 다른 픽셀 수를 전체 픽셀 수로 나눈다. 크기가 다르면 큰 쪽 크기로 투명 여백을 채운다. **0.5% 초과**는 「바뀜」이며 실패로 세지 않는다. 이전 이미지가 없거나 읽지 못하면 「비교 불가」로 남긴다. 글꼴·Chrome 버전·시각·반복 애니메이션도 차이를 만들 수 있다.

대비는 계산된 글자색과 조상 배경색을 투명도와 함께 합성한다. 배경 이미지·그라데이션은 `unsupported`에 표시한다. 겹친 형제 요소·그림자·필터·가상 요소 글자는 완전히 재현하지 못하므로 캡처와 함께 확인한다. 닫힌 메뉴나 대화상자를 열지는 않는다.

모든 캡처에서 다섯 표식도 실패로 센다. `filled-icon`은 켜진 토글(`aria-pressed`·`aria-checked`) 안 `fill` 아이콘이 잉크 상자(칠한 곳을 감싼 직사각형)의 75%를 넘게 칠한 경우다(글자·정렬 아이콘의 `fill`은 꽉 찬 네모다). `link-color`는 `cherrie-*` 안 글자의 계산된 색이 브라우저 기본 링크 색(`rgb(0,0,238)`·`rgb(85,26,139)`)인 경우다. `program-focus-ring`은 캡처 끝에 포커스가 `tabindex="-1"` 자리(알림·요약·제목·`main`)에 있고 윤곽이 그려진 경우다. `float-anchor`는 열린 떠 있는 층(`position-anchor`로 기준에 붙인 `[popover]`)이 기준 요소를 덮거나(covers), 기준과 가로로 겹치지 않는 칸에 뜨거나(detached), 화면 왼쪽·오른쪽 끝에 붙은(edge) 경우다. `foot-cover`는 스크롤 없는 대화상자에서 발(`cherrie-dialog__foot`)의 위 끝이 머리·본문 아래 끝보다 위에 있는 경우다.
**상태 면 대비**(`audit.stateSurface`, 모든 폭·두 테마)는 면으로 상태를 보이는 자리가 이웃 면과 1.1:1 이상인지 잰다. 대상은 넷이다. (1) 고른·지금·눌린 요소(`aria-selected`·`aria-current`·`aria-pressed`·`aria-checked`, 분할 탭 표시줄·분할 선택 알약)의 바탕을 놓인 면(부모, 표 행은 표 바깥 면)과 견준다. 같은 묶음의 꺼진 형제가 고른 면과 1.1:1 미만이면 「꺼짐과 고름」으로 센다(켜진 채 꺼진 형제는 고름 바탕이 맞으므로 뺀다). 옆 띠(`bg-side`) 위 사이드바(`cherrie-sidebar`)의 지금 항목은 hover 바탕(`--cherrie-bg-side-hover`)을 옆 띠에 칠해 견주어, 알약이 hover보다 옆 띠와 덜 갈리면 「지금과 hover 순서」로 센다(고리가 있어도 센다. rgb 반올림 여유 0.02). (2) 꺼지거나 읽기 전용인 입력 칸은 테두리와 바탕이 있는 가장 가까운 틀을 같은 테마의 보통 칸 바탕(`--cherrie-surface`)과 견준다. (3) 이 둘 안의 태그·배지를 놓인 면과 견준다. (4) 개수 원(`cherrie-badge--count`)을 놓인 면과 견준다(「개수 원」, 분할 탭 틀에 묻힌 회색 원). 바탕이 투명한 요소(밑줄 탭·글자만 바뀌는 링크)와 색이 있는 면(상태색 배지처럼 회색과 색으로 갈리는 면)은 판정 밖이다. 회색끼리만 밝기 대비로 잰다. 고른 면과 태그는 1px 고리(테두리, 번짐 없는 퍼짐 그림자)가 이웃 면과 1.1:1 이상이면 통과하고, 꺼진 칸의 테두리는 보통 칸에도 있으므로 고리로 치지 않는다. 걸리면 실패(`state-surface`)다. 토큰 짝은 `scripts/check_contrast.py`의 `STATE_SURFACES`가 같은 하한으로 잰다. `node tools/capture/test-state-surface.mjs`가 양성 일곱·음성 열둘을 시험한다.

검사기의 기본 판정은 다음 명령으로 검증한다.

```sh
node tools/capture/test.mjs
node tools/capture/test-audit-marks.mjs # filled-icon·link-color·program-focus-ring·float-anchor·foot-cover 와 390px 수렴의 큰 글자(좁은 폭 display 31px 초과) 양성·음성
node tools/capture/test-cli.mjs        # 고정 저장소: 실패 종료·비교·layout strict·샘플 쪽 관문 실패와 --page-advisory
node tools/capture/test-lifecycle.mjs
node tools/capture/test-field-error-place.mjs  # 폼 검사 오류 칸 자리: 칸 묶음 표지·0.1 칸 묶음(.cherrie-field)·나중에 넣은 묶음은 도움말 아래, 둘 다 없으면 칸 바로 뒤
node tools/capture/test-get-api.mjs            # Cherrie.get: 부품이 둘인 뿌리의 합친 API·이름으로 고르기, 문서를 읽는 중에 붙인 탭의 뿌리 밖 패널
node tools/capture/test-part-bundles.mjs       # 부품별 묶음: 부품마다 자기 묶음만으로 쪽 오류·빠진 아이콘·붙지 못한 부품이 없는지
node tools/capture/test-app-shell-opener.mjs   # AppShell openDetail(칸 id, opener): 요소(id 없으면 임시 id)·id 글자·opener 없음, Esc·닫기 단추로 닫으면 그리로 초점
node tools/capture/test-datatable-rows.mjs
node tools/capture/test-density-css.mjs
node tools/capture/test-button-text.mjs
node tools/capture/test-example-code.mjs
node tools/capture/test-capture-stable.mjs
node tools/capture/test-state-surface.mjs  # 상태 면 대비: 고른 알약·꺼진 칸·칸 안 태그·꺼짐=고름·고른 행 배지·지금<hover·개수 원
node tools/capture/test-image-check.mjs     # 같은 띠 반복·그림 폭 판정·잉크·비교·PNG 읽기와 잇기
node tools/capture/test-capture-checks.mjs  # 고정 저장소: scroll·mermaid 실패, 긴 쪽 조각, 디코딩 한계보다 큰 그림, 모달 창 높이, 늦게 그린 쪽 기다리기, 반복 애니메이션 2초
node tools/capture/test-templates-page.mjs  # 문서 사이트 템플릿 쪽: 분류 탭·썸네일·탐색·템플릿 상세·「Template」을 뗀 이름·크게 보기 대화상자(여백·키보드·주소·뒤로·앞으로 가기·절 위치가 있는 주소에서 닫은 뒤 포커스와 스크롤)·패턴 쪽 화면 견본 링크
node tools/capture/test-themes-page.mjs     # 문서 사이트 테마 쪽: 테마 고르기·견본 화면 값·폭·붙는 목록·CSS 복사(실패 포함)·글꼴 받기·넘침
node tools/capture/test-playground.mjs  # 문서 사이트 놀이터: file:// 로 연 미리보기에 CSS·JS·사진이 실림(막힌 불러오기 0)·편집→미리보기·sandbox 격리·템플릿 15개 첫 상호작용·테마·밀도·폭(1280 줄여 보기)·공유 주소·내려받기·불러오기·「놀이터에서 열기」
node tools/capture/test-parts.mjs       # 압축판·부품별 파일: 묶음 주소 규칙(차례·의존 누락·상한 나누기·판 없을 때)과 더한 아이콘(`--icons`)의 자리와 모르는 아이콘 알림, 파이썬·문서 사이트 두 구현이 같은 답, 부품 16개를 원본·압축판·그 부품 묶음만·설치 명령 원본으로 그린 144장이 화소까지 같은지, Button 묶음에 arrow-right 를 더하지 않으면 경고와 함께 빠지고 더하면 그려지는지(--rules 는 규칙만)
node tools/capture/test-agent-docs.mjs   # 에이전트용 짝 문서: 수 = 문서 사이트 쪽 수, 주소 규칙(루트 AGENTS.md 표)대로의 파일, 공개 주소 링크가 모두 실제 파일(폴더 주소는 index.html 이 있을 때만), 쪽 <head> 링크, 미리보기·샘플 사이트 쪽·첫 주소의 <head> 링크, file:// 로 연 쪽 머리와 템플릿 보기 창의 「에이전트용 문서」
node tools/capture/test-file-scheme.mjs  # 문서 사이트 모든 쪽을 file:// 로: 콘솔 「Not allowed to load local resource」 0, iframe 마다 tokens.css·주 단추 바탕
node tools/capture/test-template-data.mjs # 데이터 화면 견본 셋(Table·Analytics·Inbox)의 배치와 행동
node tools/capture/test-narrow-lists.mjs    # 좁은 칸의 RowList 끝선·시작선, SectionSummary 타일 수 × 칸 폭
node tools/capture/test-frame-checks.mjs    # 틀 검사 넷과 날 z-index 양성·음성, 조립 예시 일곱 개를 700~1100px 1px씩 훑어 접기 일치 0
```

캡처(`capture.mjs`)와 쪽 시험 대부분은 저장소를 http 서버(`127.0.0.1`)로 열지만, 문서 사이트와 샘플 사이트는 파일을 바로 여는 것(`file://`)이 기본이다. 둘은 출처가 불투명한 문서에서 갈린다. http 에서는 sandbox srcdoc iframe 도 같은 서버의 파일을 부르지만, `file://` 에서는 「Not allowed to load local resource」로 막힌다. 그래서 놀이터 미리보기가 사용자 화면에서는 꾸밈 없는 글이었는데 캡처는 정상으로 찍혔다(2026-12-08). `test-file-scheme.mjs`가 문서 사이트 모든 쪽(놀이터 템플릿·컴포넌트 상세·템플릿 크게 보기 대화상자 포함)을 `file://`로 열어 이 차이를 막는다.

`test-narrow-lists.mjs`는 빌드된 `tokens.css`·`components/bundle.css`로 미리보기 견본 밖의 경우를 잰다. 미리보기에는 타일 8개·행 11개짜리 견본 하나뿐이라 캡처 검사로는 타일 수와 칸 순서가 바뀌는 경우를 못 본다. `RowList`(목록 폭 358px)는 끝 칸 오른쪽 끝이 모든 행(`+n` 행 포함)에서 행 끝과 같은지, 둘째 줄 첫 칸이 제목 시작선에 서는지(제목 바로 뒤가 숨긴 `data-collapse` 칸이어도), 제목 바로 뒤가 끝 칸이면 행 끝에 서는지 본다. `SectionSummary`는 타일 1~30개 × 칸 폭 23가지(280~2560px)에서 마지막 줄이 타일 하나면 그 타일이 줄 끝까지 닿는지, 한 칸이 148px 이상인지 본다. 고치기 전 규칙을 덧씌운 음성 견본에서는 같은 판정이 걸려야 한다.

`test-example-code.mjs`는 컴포넌트 상세의 예시 틀마다 미리보기와, 그 예시의 코드만 빈 쪽에 붙여 넣은 문서를 800px에서 그려 견준다. 붙여 넣은 쪽의 보이는 부품 요소(배치 부품 Stack·Cluster·Grid 제외)가 미리보기의 85% 미만이면서 셋 이상 모자라거나, 실행 오류가 나면 실패다. 미리보기 조작부(`pv-control`)와 결과 칸(`pv-out`) 안의 요소는 세지 않는다. 또 상세 쪽의 해야 할 것·하지 말 것 그림 칸을 1200·390px에서 열어, 칸이 비었거나 가로로 넘치거나 그림 속 요소가 칸 밖에 그려지면 실패다. `--only Button,DataTable`로 부품을 고르고, `--cells-only`로 그림 칸만 본다. 먼저 `python3 examples/sample-site/system/build.py`로 예시 코드를 만든다.

`test-template-data.mjs`는 `TemplateTable`·`TemplateAnalytics`·`TemplateInbox`를 1440·1200·700·390px × 두 테마로 띄워 스크립트·콘솔 오류와 가로 넘침이 없는지 본다. 받은편지함은 1200px에서 목록·읽기 창이 나란하고 읽는 글 열이 창 가운데인지, 700·390px에서 한 칸씩 보이고 고르면 읽기 창이 본문 폭을 다 쓰며 「← 받은편지함」으로 돌아오면 포커스가 연 행에 오는지, 보관과 「되돌리기」가 목록 수를 맞추는지 본다. 둘을 보관하고 차례로 되돌려도 받은 시각 순서가 그대로인지, 찾기 결과가 없을 때 제목 단계가 h1 → h2로 이어지는지, 좁은 폭에서 처음 열 때와 보관 뒤에 보지 않은 메일이 읽음으로 바뀌지 않는지, 돋보기 단추가 찾기 줄을 열어 찾기·빈 상태·Esc 닫기가 되는지, 390px 상단 막대 단추의 누를 자리가 44px 이상인지도 본다. 분석은 지표 타일 줄에 빈 칸이 없는지(넓은 화면 4칸, 700·390px 2칸), 한 줄 카드 높이가 같은지, 한 열로 쌓인 카드 사이가 고른지, 머문 시간 구간 이름 여섯이 다 보이는지, 기간을 바꾸면 숫자가 바뀌는지 본다. 1440px에서 선 차트를 표로 바꿔 두 계열 합이 지표 타일의 방문자 수·변화량과 같은지(차트와 타일이 같은 지난 기간을 쓰는지), 전환율 변화가 %p인지 본다. 표는 열 메뉴로 끈 열이 머리·칸에서 함께 숨는지, 행을 고르면 일괄 동작 줄이 뜨는지, 창고 거르기가 행과 칩 건수를 그 창고로 맞추는지, 「내보내기」가 거른 행 수를 말하는지, 표 감싸개에 인라인 `--_max`가 없는지, 700px에서 표가 가로로 넘치지 않고 안전 재고·단가가 숨어 열 메뉴에도 꺼져 보이는지(1200px은 다 보임), 390px에서 행이 쌓이고 「고르기」로 선택 칸이 나오며 제목과 둘째 줄이 같은 선에서 시작하는지 본다.

`test-capture-stable.mjs`는 `Example` 미리보기를 일곱 폭 × 두 테마로 한 번은 `--jobs 1`, 다섯 번은 `--jobs 8`로 찍어, 동시에 찍은 70장이 한 쪽씩 찍은 그림과 같은지(크기가 다르거나 32×32 칸 하나에서 다른 화소가 64개를 넘으면 실패, 글자 경계에 흩어진 안티에일리어싱 흔들림은 넘기고 건수만 알린다), 보고서의 `exampleControls`에 빠진 조작 묶음이 없는지 본다. 설치된 Chrome으로 띄웠을 때는 `capture.mjs`가 찍기(screenshot)만 한 번에 한 쪽씩, 탭을 앞으로 꺼내 한다(`shotLock`·`bringToFront`, `report.json`의 `shots.serial`). Chrome에서 여러 탭이 함께 전체 쪽을 찍으면 화면 밖 부분이 다른 탭·예전 크기의 조각으로 채워졌다. 전용 브라우저는 63장을 잠금 없이 8개 동시에 찍어도 한 장씩 찍은 그림과의 차이가 재촬영 흔들림(8~27화소) 수준이어서 둘 다 하지 않는다. 찍은 그림에서 예시 틀 막대의 조작 묶음 자리(`.cherrie-example__controls`, 닫힌 접기와 자르는 조상 밖은 뺀다)에 글자·테두리가 있는지 보고, 없으면 두 번까지 다시 찍는다. 그래도 없으면 실패(`example-controls`)다. 좌표를 못 잰 묶음·그림 밖 묶음은 `skipped`, 보이는 조작 수가 설정보다 적은 묶음은 `short`로 세고, `report.json`의 `summary.exampleControls`에 합계를, `summary.elapsedSeconds`에 걸린 시간을 적는다. 다른 예시의 막대가 같은 자리에 찍힌 경우는 글자가 있어 이 검사로는 못 잡는다.

썸네일은 `node tools/capture/thumbs.mjs [--only A,B]`로 찍고, `--check`로 찍지 않고 두 테마 썸네일이 모두 있는지·크기(부품 440×275, 템플릿 880×550)·빈 그림이 아닌지 본다. 템플릿(미리보기 1행 `group="Templates"`)은 1200×750 화면으로 열고 576×360 창을 880×550으로 찍는다(문서 사이트 템플릿 쪽의 큰 썸네일, 가장 좁은 카드 292px에서도 0.5배 이상). 창 자리는 글자·그림이 그려진 범위(앱 틀 견본은 본문 칸만)로 정한다. 범위가 창보다 좁으면 가운데, 넓으면 왼쪽 위다. 찍을 때도 빈 그림이 나오면 종료 코드 1이고, 원래 파일을 덮어쓰지 않고 `<이름>-<테마>.blank.jpg`로 쓴다. 열리는 부품(`OPEN`)이 열리지 않아도 종료 코드 1이다. 자동 영역이 읽히지 않는 부품은 파일 위쪽 예외 표(`REGION`·`PREP`·`WAIT`)로 다룬다. `PLAIN`에 든 부품(Dialog)은 연 대화상자 뒤의 쪽을 숨기고 찍는다. 막 뒤로 「열린 모양」 그림이 비쳐 대화상자 둘이 겹친 것처럼 보이지 않게 한다. 화면 한 장짜리 미리보기(첫 줄 `@dsCard`에 `page`)는 아래 끝에 걸린 것 때문에 영역 높이를 끊지 않는다. 끊으면 폭도 같은 비율로 줄어 오른쪽 끝(주 단추·마지막 열)이 잘린다. 표 칸(`td`·`th`·`tr`)은 바탕이 칠해져 있어도 작은 상자로 세지 않는다. 표의 일부라, 작은 상자로 세면 행마다 걸려 높이를 한 행씩 계속 끊는다. 끝에서 잘린 글자, 옆 끝에서 잘린 큰 상자, 아무것도 그려지지 않은 칸이 65%를 넘는 썸네일은 경고만 한다.

샘플 사이트 썸네일(문서 사이트 샘플 쪽 카드)은 `node tools/capture/sample-thumbs.mjs [--only commerce,blog]`로 찍는다. 사이트 폴더(`capture.json`이 있는 폴더, `system`·`shared` 빼고)마다 `index.html`을 1200×750 화면에 2배 해상도로 열어 첫 화면 전체를 한 번 찍는다. 그 한 장에서 카드용 880×550 JPEG(`examples/sample-site/system/assets/sample-thumbs/<폴더>-<테마>.jpg`)와 설명 화면용 2400×1500 JPEG(`<폴더>-<테마>-large.jpg`, 찍은 그대로)를 만든다. 설명 화면 그림 틀은 본문 칸 끝까지 가서(쪽 안 오른쪽 끝선 하나) 최대 1200px이라, 카드 그림을 늘려 쓰면 2배 화면에서 2.7배로 커져 글자가 뭉개진다. 테마는 `prefers-color-scheme`으로 바꾼다. 카드가 사이트의 겉 틀(앱 틀·상단 막대·띠 쪽)을 알아보게 하는 그림이라 템플릿처럼 창을 잘라 글자를 키우지 않는다. 데이터와 사진이 그려지고 쪽이 조용해질 때까지 기다린다(`settle.mjs`, `images.mjs`). 빈 그림·스크립트 오류는 종료 코드 1이고, `--check`는 네 장(두 테마 × 두 크기)이 있는지와 크기만 본다. 찍은 뒤 `system/build.py`를 다시 돌린다.

Cherrie 상징 PNG는 `node tools/capture/brand-png.mjs`가 `docs/brand/*.svg`를 이 폴더의 브라우저(`launchBrowser`)로 그려 `docs/brand/png/`에 쓴다(파비콘 16·32, apple-touch 180, 512 세 장). SVG를 고친 뒤 돌리고 함께 커밋한다. 쓰는 법은 `docs/brand/README.md`.

`test-lifecycle.mjs`는 빌드된 `components/bundle.js`로 `data-cherrie` 행동의 정리와 다시 붙이기를 시험한다. 문서에서 빠진 요소의 정리 함수가 불리는지, 다시 붙은 요소가 한 겹으로 다시 지어지고 값·쪽을 이어받는지, 같은 순간에 옮겨진 요소는 그대로인지 본다. 명령형 차트와 원문 없는 `data-cherrie` 차트는 빠지면 크기 감시를 멈추고 다시 붙으면 다시 거는지 본다. 한 순간에 붙었다 빠진 요소에 듣개가 남지 않는지, 시트가 열린 채 FilterBar가 빠져도 토스트가 문서 안에 뜨는지도 본다. 끝으로 상태를 가진 부품 열일곱 경우를 `components/*/preview.html`에서 「값 바꿈 → 뗌 → 붙임 → 값 비교」로 시험한다.

`test-datatable-rows.mjs`는 `DataTable` 행 높이 탭을 시험한다. `data-rows`(`single`·`default`·`comfortable`)와 당분간 함께 읽는 옛 `data-density`(`compact`·`default`·`comfortable`) 탭을 눌러, 표에 걸리는 변형(`cherrie-table--compact`·`--comfortable`)이 같은지 본다. 처음부터 골라져 있는 탭도 읽는지 본다. 「한 줄」 탭이 보조 줄을 숨기고 그 글을 칸의 `title`로 옮기는지, 모든 행이 33px인지, 다른 탭으로 돌아오면 원래 `title`로 되돌리는지 본다. 옛 속성이 시작할 때 `data-rows`로 바뀌고 지워지는지, `data-rows="compact"`도 `single`로 읽는지, 모르는 값이면 콘솔 경고를 내는지 본다. `tokens.css`를 넣고 탭 단추의 `--cherrie-control-h`·`--cherrie-page-gutter`·`--cherrie-gap-block`이 `:root`와 같은지 본다.

`test-density-css.mjs`는 `tokens.css`만 넣은 1200px 쪽에서 밀도 역할 토큰의 계산값을 잰다. 뜨는 면이 가장 가까운 `data-density` 조상과 자기 속성을 따르는지, 섬이 쪽 여백 역할(`--cherrie-page-gutter`·`--cherrie-page-pad-*`)을 바깥에서 물려받는지, `.cherrie-page[data-frame="read"]`가 글자 역할을 바꿔 끼우는지 본다.

`test-button-text.mjs`는 빌드된 `tokens.css`·`components/bundle.css`·`components/bundle.js`로 글자 단추(`cherrie-btn--text`)와 아이콘 도구 단추(`cherrie-btn--ghost`)를 시험한다. 세 밀도 × 1200·390px에서 단추 줄(취소 글자 단추 + 저장 주 단추)의 글자가 위 문단과 같은 x에서 시작하는지, 두 단추의 높이와 세로 가운데가 같은지 잰다. 크기 변형에서도 좌우 여백이 0인지, 부품 단추 묶음(폼 바닥·`cherrie-btn-group`)의 글자 단추 옆이 16px인지, `cherrie-cluster`·`cherrie-stack`처럼 이름을 적지 않은 상자에서는 간격을 바꾸지 않는지 본다. 아이콘 도구 단추가 `control-icon` 정사각인지, 꺼진 두 변형의 바탕이 투명하고 테두리 두께가 0인지, 꺼진 주·보조 단추는 회색 상자를 그대로 갖는지 본다. 글자 단추 hover가 밑줄인지도 본다. 390px에서는 누를 영역의 높이가 44px 이상이고, 글자 단추의 누를 영역이 간격 8인 `cherrie-cluster`의 옆 단추를 덮지 않는지, 480px 미만 폼 바닥의 글자 단추가 늘지 않고 시작선에 서는지 잰다. 부품 스크립트를 돌린 견본에서는 두 달 달력의 제목 가운데와 달 칸 가운데가 같은지, `TopNav` 머리 막대의 글자 단추 옆이 16px인지, `CodeBlock` 머리줄과 `DataTable` 일괄 동작 막대에서 양 끝 글자의 들임이 같은지, `DateRangeInput` 미리 정한 기간을 다시 눌러도 눌림 상태가 맞고 `cherrie-toggle-button:change`가 나오지 않는지 잰다.

## 찍기와 그림 판정

쪽마다 따로 연 브라우저 컨텍스트에서 찍는다. 함께 쓰면 같은 사이트의 다른 쪽이 localStorage 를 바꿔 같은 상태 화면이 조건마다 달라졌다(`store-checkout-done`). 창 높이는 640px 미만(390)이 844, 그 위가 900이다. 찍기 전에 다음을 맞춘다.

- **폭마다 새로 연다.** 같은 쪽을 한 번 열고 창 폭만 바꿔 찍으면(`setViewportSize`) 고른 60쪽에서 20% 더 빨랐지만, 폭만 바꿔 찍은 250쪽 중 45쪽이 폭마다 새로 연 그림과 0.05% 넘게 달랐다. 넓은 폭에서 연 편집기 속성 창이 좁은 폭에서도 열린 채 남았고(`TemplateEditor`), 대화 목록 스크롤이 맨 아래가 아니었고(`TemplateChat`), 주문 상세가 모달 대신 옆 칸으로 남았다(`commerce` 주문 상세). 이런 화면은 좁은 폭의 실제 결함을 가리므로 폭만 바꿔 찍지 않는다.
- **조용해질 때까지.** 예전에는 글꼴 준비 뒤 2초를 고정으로 쉬었다. 이제 쪽 스크립트가 건 짧은 `setTimeout`(지연 2초 이하이고 2초 안에 울릴 것)·`requestAnimationFrame`, 2초 안에 끝나는 애니메이션·전환(모든 frame), 1초 안에 난 스크롤(겹쳐 뜨는 스크롤 막대가 사라질 때까지), 끝나지 않은 요청이 모두 없는 상태가 두 번 이어지면 찍는다(상한 3초, 넘으면 캡처의 `settle.timedOut`). 샘플 사이트는 데이터를 `setTimeout(…, 300)` 뒤에 넘겨 그리므로 타이머를 센다. 조용해진 뒤에도 반복 애니메이션이 돌면 준비 2초 뒤까지 기다린다. 캡처의 `settle`에 기다린 시간(`ms`)과 반복 애니메이션 수가 남는다. 시계·남은 시간처럼 시각을 보이는 화면은 예전(2초 뒤)과 다른 시각이 찍힌다.

- **Mermaid.** 아직 안 그린 `.cherrie-mermaid`(`data-status="idle"`)를 그리게 하고, 모든 틀이 `drawn`·`error`가 되고 나타나는 움직임이 끝날 때까지 기다린다(쪽·iframe, 최대 20초). 전체 쪽 캡처는 스크롤하지 않아 첫 화면 밖 틀이 뼈대로 남았다.
- **열린 겹침.** 모달 대화상자·서랍·시트(`dialog:modal`)나 열린 팝오버·메뉴(`:popover-open`)가 있으면 창 높이로만 찍고(`shot.mode: "viewport"`), 창을 늘리거나 스크롤을 되돌리지 않는다. 전체 쪽으로 찍으면 막이 첫 화면까지만 덮었고, 창을 늘리면 메뉴가 `resize`에 닫혔다.
- **스크롤.** 그 밖의 쪽은 창과 앱 틀 본문 칸을 맨 위로 되돌린다. 앵커·포커스로 내려간 채 찍으면 상단 막대·옆 칸이 쪽 중간에 박혔다.
- **아래 막대.** 화면 아래에 붙는 고정 막대는 쪽 맨 아래로, 아래에 붙는 sticky 막대(ActionBar)는 제 흐름 자리로 옮겨 끝까지 스크롤한 모습으로 찍는다(`shot.bottomBars`에 옮긴 수). 옮기기는 화면·간격·쪽 검사가 끝난 뒤에 한다. 먼저 옮기면 sticky 막대가 쪽 흐름의 형제가 되어 쪽 검사가 실제 화면에 없는 간격을 잡는다.
- **브라우저가 죽으면.** 다음 쪽의 컨텍스트를 못 열면 브라우저를 한 번 다시 띄워 이어 찍는다(`report.browserRelaunched`). 그래도 못 연 쪽은 `capture` 실패로 남기고, `report.json`은 끝까지 쓴다.
- **긴 쪽.** 16,000px 보다 긴 쪽은 16,000px 씩 잘라 찍고 `png.mjs`로 잇는다(`imagePieces`). Chrome 은 16,384px 아래를 쪽 맨 위 조각으로 다시 채웠다.
- **그림은 Node 에서 읽는다.** 아래 그림 판정(`image-repeat`·`example-controls`)과 `--compare` 비교는 `png.mjs`의 `decodePNG`가 푼 RGBA 를 `image-check.mjs`의 `pixelHashes`·`inkMissing`·`compareImages`로 본다. 예전에는 브라우저 `<img>.decode()`로 읽었는데, Chrome 141 은 2^26 = 67,108,864화소를 넘는 그림을 `EncodingError: The source image cannot be decoded`로 거절했다(1440px 은 46,604px, 2560px 은 26,215px 부터). 문서 사이트 변경 기록 쪽(1440 × 49,250 = 70,920,000화소)과 2560px 의 변경 기록·Table 구조 쪽이 모두 `capture` 실패였다. 디코더가 그림 전체를 거절하므로 캔버스에 세로 조각씩 그려 읽는 방법은 막히고, 저장을 조각 파일로 나누면 `image` 한 장을 전제로 한 `--compare`·보고서 `index.html`·`layout/*.svg`가 함께 바뀌어야 해 Node 에서 읽는 쪽을 골랐다. 2560 × 49,250 그림 하나를 풀고 판정하는 데 약 1.3초, 1200 × 900 은 약 20ms 가 든다. 보고서 `index.html`의 그림 칸은 이런 그림도 줄여 그린다. 같은 그림에 `decode()`를 부르면 실패하지만, 브라우저가 화면에 그리는 경로는 이 한계에 막히지 않는다.

찍은 뒤 그림을 판정하고, 걸리면 1초 쉬고 두 번까지 다시 찍는다. 그래도 걸리면 실패다. 결과는 각 캡처의 `imageCheck`에 남는다.

| 실패 이름 | 판정 |
| --- | --- |
| `image-width` | 그림 폭 = 요청 폭. 가로 넘침(`overflow`)이 없는데 폭이 다르면 실패 |
| `image-repeat` | 같은 띠 반복 없음. 위 띠(최대 800줄)나 왼쪽 띠(최대 400열)가 그림의 다른 자리에 화소 하나 다르지 않고 120줄(열) 이상 다시 나오면 실패. 단색 띠는 빼려고 띠 안에 서로 다른 줄이 24개 이상이어야 센다(`image-check.mjs`) |
| `scroll` | 찍을 때 scrollY 0. 전체 쪽을 찍기 직전·직후에 창 스크롤과 앱 틀 본문 칸 스크롤이 모두 0 |
| `mermaid` | Mermaid 뼈대 남음. 기다린 뒤에도 `drawn`·`error`가 아닌 틀이 있다 |

같은 띠 반복 판정을 이전 전체 캡처 1,608장에 돌리면 19장이 걸렸고, 열어 본 그림은 모두 실제로 망가진 그림이었다(예전 크기 조각이 가로로 되풀이된 그림 10장, 16,384px 아래가 맨 위로 다시 채워진 그림 8장, 쪽 중간에서 맨 위가 다시 나온 그림 1장). `test-image-check.mjs`가 반복·폭 판정(`widthCheck`)·잉크(`inkMissing`)·비교(`compareImages`), 2^26화소보다 큰 그림(1440 × 46,700)의 반복 판정, PNG 읽기(RGB·RGBA, 줄 필터 다섯)와 잇기를, `test-capture-checks.mjs`가 고정 저장소에서 `scroll`·`mermaid`·긴 쪽·모달 창 높이를 양성·음성으로 시험한다. 같은 시험이 1440 × 47,000 쪽을 찍고 그 결과와 `--compare`로 한 번 더 찍어, 디코딩 한계보다 큰 그림에서 그림 판정·예시 틀 막대 판정·비교가 실패 없이 도는지 본다. 같은 시험이 300ms 뒤에 그리는 쪽을 그린 뒤에 검사하는지, 반복 애니메이션이 도는 쪽은 2초 뒤 프레임을 찍고 불러오는 동안만 돈 회전 표시는 기다리지 않는지도 본다.

## 간격·높이·세로 정렬 검사

기본 실행은 간격·정렬 문제를 **경고**로 기록하며 종료 코드에 영향을 주지 않는다. 경고도 실패로 세려면 `--layout-strict`를 붙인다. 기존 대비·콘솔 등 검사의 실패 규칙은 그대로 적용된다.

```sh
node tools/capture/capture.mjs --layout-strict --out out/capture/layout
node tools/capture/test-layout.mjs
```

레이아웃은 각 미리보기의 **밝음 1200px에서 다섯 판정**, **밝음 390px에서 조작 요소 높이만** 잰다. 어두움은 기존 화면 검사를 계속 수행한다. `report.json`의 최상위 `layout`에 조건·토큰·판정별 경고 수가, 각 캡처의 `layout`에 선택자·클래스·실측값·문서 좌표·관련 요소가 남는다. 계산값에 영향을 줄 수 있는 선언과 `src/css` 파일·줄 후보는 `authored`, `sourceCandidates`에 기록하며 실제 원인은 CSS 우선순위와 내용을 확인해 판단한다. `index.html`에서 컴포넌트별 경고와 빨간 상자로 표시한 전체/확대 캡처를 연다. 확대 SVG는 원본 PNG를 참조하므로 결과 폴더 전체를 함께 보관해야 한다. 파일을 옮기거나 브라우저가 로컬 참조를 제한하면 결과 폴더를 HTTP로 제공한다.

1. **조작 요소 높이**: `tokens.json`의 `control-*`(32·40·48px)에 ±0.5px 이내여야 한다. 390px 검사는 손가락 화면 높이(`density.roles`의 `control-h`·`control-h-row` `touch` 값, 44px)도 눈금으로 본다. 그 폭의 44px 단추는 640px 미만 규칙대로 커진 것이라 경고가 아니다(`layout-tokens.mjs`의 `touchHeights`). 단추·입력·선택·복합 입력 칸 틀·숫자·날짜·시각 칸 틀·세그먼트 바깥틀·토글·페이지 단추를 검사한다. textarea, 체크박스·스위치 트랙, 칸 안의 지우기·열기 단추와 세그먼트 내부 항목은 바깥 조작 틀의 부속이므로 높이 검사에서 제외한다.
2. **같은 줄 높이**: 같은 부모의 가로 흐름에 들어 있는 조작 틀의 렌더 높이가 0.5px 넘게 다르면 경고다. 중간 묶음 안의 단추도 비교한다. 실제로 다른 줄로 감긴 요소와 절대 위치의 칸 끝 장식은 비교하지 않는다. 크기 변형을 나란히 보여 주는 `.pv-*` 배치 줄은 제외한다.
3. **세로 중심**: 가로 flex의 `align-items:center`, 아이콘이 있는 인라인 흐름, 알림·토스트·체크·라디오·오류 문구의 첫 줄을 비교한다. `align-items:center` 줄에서 `align-self`로 가운데를 일부러 벗어난 자식(여러 줄 목록 행의 메타·아이콘을 제목 첫 줄에 맞춘 `List` 등)은 견주지 않는다. 차이가 **1px 초과**면 경고다. 글자는 텍스트 노드의 `Range.getClientRects()`에서 첫 번째 보이는 줄의 상자를 쓴다. 이는 줄 높이 상자 대신 글꼴 메트릭 상자를 쓰는 방법이며 실제 글자 잉크의 윤곽까지 재지는 못한다. 여러 줄 목록 본문은 스크롤로 다음 줄이 가려져 있어도 전체 묶음 중심으로 비교하고, 알림·토스트·체크박스 라벨은 첫 줄로 비교한다. native input/select 값은 텍스트 노드를 제공하지 않아 테두리·padding을 뺀 내용 상자 중심으로 근사한다. `peers[].method`가 각 측정 방법을 밝힌다. SVG는 그림의 실제 채움 윤곽이 아닌 요소 상자를 쓴다.
4. **간격 눈금**: 컴포넌트 내부의 계산된 gap·padding·margin(가로·세로 논리 속성 선언 포함)을 spacing 토큰과 대조한다. 눈금은 `tokens.json`의 `spacing.tokens`(0·2·4·6·8·10·12·16·20·24·32·40·48·64·96px)에서 `layout-tokens.mjs`가 읽고, `auditLayout`은 이 목록을 받지 않으면 멈춘다. 손으로 적은 기본 목록은 없다. 오차는 0.05px다. `calc()`/auto/% 선언 또는 토큰에서 1px 차이는 별도 **눈금 밖(계산)** 후보로 묶는다. 이는 테두리 보정의 확정 판정이 아니며 CSS 확인이 필요하다. 음수 여백도 기록한다. SVG 내부 도형의 CSS 여백은 제외한다.
5. **반복 요소**: 같은 부모 아래 동일한 전체 클래스 집합의 행·항목·탭·카드·표 행·페이지 단추 중 한 줄 요소끼리 높이와 네 방향 padding을 비교한다(0.5px 초과). 다른 크기 변형과 여러 줄 내용은 비교하지 않는다. `tr`는 행 자체 padding만 재므로 셀의 차이는 경고의 관련 요소와 CSS를 함께 확인한다.

미리보기 전용 `.pv-*` 요소와 그 아래 일반 설명·배치 요소는 제외한다. 다만 실제 컴포넌트도 모두 `.pv-stack`/`.pv-row` 안에 있으므로 **중첩된 `cherrie-*` 컴포넌트에서 검사 범위를 다시 시작한다**. 그 아래의 `.pv-*` 가지는 다시 제외한다. 캡처별 `layout.skipped`에 범위 밖 요소 수(`previewElements`, 미리보기 배치·설명 등 전체), 숨김·잘림 요소 수(`hiddenElements`), 여러 줄이라 반복 비교에서 뺀 요소 수(`multilineRepeated`)를 남긴다. 이 수는 각각 해당 판정의 제외 관찰이며 서로 합쳐서 DOM 전체 수로 해석하지 않는다. 숨김·투명·완전히 잘린 요소도 제외하며, 화면 아래로 스크롤해야 하는 요소는 검사한다.

자동 경고는 수정 지시가 아니다. 의도된 작은 부속, 음수 이음매, 아이콘의 비대칭 도형, 글꼴 메트릭, 내용 길이·상태에 따른 차이를 사람이 확인해야 한다. 닫힌 메뉴·대화상자나 단추를 눌러야 생기는 토스트는 기본 캡처에서 열지 않는다. 따라서 경고 0은 모든 상호작용 상태가 정렬됐다는 뜻이 아니다.

## 줄 맨 앞 아이콘 시작선(auditIconStart)

밝음 1200·390px의 모든 화면(부품 미리보기와 샘플 쪽)에서 잰다. 걸리면 그 캡처는 실패(`failures`의 `icon-start`)이고 종료 코드가 1이다. 캡처의 `iconStart`에 잰 단추 수(`checked`)와 걸린 단추(`warnings`: 아이콘 x `ink`, 줄 시작선 x `start`)가 남는다.

- 대상: 바탕·테두리·그림자가 없는 `cherrie-btn`·`cherrie-toggle-button`(아이콘 도구 단추, 테두리 없는 토글). 보이는 시작은 단추 가장자리가 아니라 첫 아이콘(svg)이나 글자의 왼쪽 끝이다.
- 줄 시작선: 단추에서 위로 가로 칸(flex 가로 줄·inline·여러 열 grid의 칸)을 따라 올라가 세로로 쌓는 상자에서 멈춘다. 지나온 상자들과 그 세로 상자의 안쪽 왼쪽 끝 가운데 가장 안쪽 x다. 줄에 손으로 준 음수 여백이 시작선을 옮기지 못한다.
- 단추가 줄 맨 앞(같은 줄에서 아이콘보다 앞에 글자·요소가 없음)이고 아이콘·글자의 왼쪽 끝이 시작선보다 0.5px 넘게 들어가 있으면 걸린다. 고치는 법은 단추에 `cherrie-flush-start`다(`components/Button/README.md`).
- 거꾸로 더 당겨진 것도 걸린다: 아이콘이 시작선보다 0.5px 넘게 밖으로 나가 있거나(이미 맞은 단추에 음수 여백을 또 줌), 음수 여백을 받은 단추가 같은 줄의 앞 요소와 겹친다(줄 맨 앞이 아닌 단추에 `cherrie-flush-start`).
- 빼는 곳: 가운데·오른쪽 정렬 줄(표 동작 칸), 담은 상자 폭을 다 쓰고 글자가 가운데인 단추(보드 칸 맨 아래 「17개 더 보기」), `margin-inline-start: auto`로 오른쪽 끝에 민 묶음(감겨서 줄 앞에 와도), 단추가 상자를 채우는 묶음(`Toolbar`·`role="toolbar"`·`ToggleGroup`·분할 선택·단추 묶음·쪽 넘김·달력 머리·예시 틀 조작 묶음), 겹쳐 뜨는 층(대화상자·팝오버·메뉴·말풍선·토스트 등).
- 시험: `node tools/capture/test-icon-start.mjs`(실제 `tokens.css`·`bundle.css`를 얹어 양성 4 · 더 당겨짐 3 · 음성 9 · 좁은 List).
- 쪽 단위 검사의 「상자 안 글자 시작」도 첫 내용이 아이콘이면 아이콘 글리프의 왼쪽 끝을 잰다(`firstInkX`).

## 누름 범위 겹침(auditHitOverlap)

밝음 390px의 모든 화면에서 잰다. 걸리면 그 캡처는 실패(`failures`의 `hit-overlap`)이고 종료 코드가 1이다. 캡처의 `hitOverlap`에 잰 단추 수(`checked`)와 걸린 쌍(`warnings`: 두 단추 이름 `text`, 겹친 폭·높이 `overlap`)이 남는다.

- 좁은 폭·손가락 화면에서 아이콘 단추·글자 단추는 보이는 크기를 두고 `::after`로 누름 범위만 44px로 넓힌다(`button.css`). 누름 범위는 테두리 상자와 `::after` 상자를 합친 것이다.
- 같은 줄(세로 가운데가 1px 안)에 나란히 선 이웃 단추(가장 가까운 공통 조상이 세 단계 안)의 누름 범위가 0.5px 넘게 겹치고, 겹친 자리가 한 단추의 보이는 면까지 들어가면 걸린다. 그 면을 눌러도 뒤에 그려진 옆 단추가 잡힌다.
- 빼는 것: 보이는 면끼리 이미 맞닿은 묶음(`ButtonGroup`), 두 단추 사이 빈 틈 안에서만 겹친 경우, 중첩된 단추.
- 고치는 법: 단추 사이 간격을 (44 − 보이는 크기) + 8 이상으로 벌린다. Composer 도구 줄은 좁은 폭에서 20px이다.
- 시험: `node tools/capture/test-hit-overlap.mjs`(양성 2 · 음성 5).

## 쪽 단위 검사(auditPage)

샘플 사이트(`Sample-*`)의 **밝음 1200·700·390px**에서 띄운 쪽 전체를 잰다(`audit.mjs`의 `auditPage`). 관문 열다섯에 걸린 경고(`gate: true`)가 하나라도 있으면 그 캡처는 실패(`failures`의 `page`)이고 종료 코드가 1이다. 나머지 스물네 판정은 경고로만 남는다. 부품 미리보기는 **밝음 1200·390px**에서 「절 안 시작선」·「열 폭 불균형」·「같은 관계의 다른 단계」(견본 묶음 사이만)·「select 화살표 없음」(관문, 실패)과 「시작선 수」·칸 빈칸·긴 짧은 칸·표 가로 스크롤·열 머리 정렬선·그림 틀 빈칸(경고)만 잰다. 쪽 하나를 통째로 보이는 화면 견본(`Template*`)은 머리표 뒤 글 시작·쌓인 표 빈 이름표·제목 되풀이·도움말 되풀이·감긴 마지막 줄(경고)도 잰다. `--widths`로 1600px 이상을 찍으면 그 폭에서는 「한 열 몰림」(경고) 하나만 잰다(`previews: true`로 `pv-*` 틀 안도 잰다. 미리보기 틀은 견본을 휴대폰 틀·좁은 틀에 놓아 덩어리 x가 일부러 여럿이라 「시작선 수」는 경고다). 쪽 틀로 옮기는 중인 사이트를 볼 때는 `--page-advisory`를 붙인다. 그러면 관문도 경고로만 남고 종료 코드에 영향을 주지 않는다. `report.json`의 최상위 `page`에 실패 판정 여부(`strict`), 판정별·사이트별 경고 수(`byCategory`·`bySite`), 관문 경고 수(`gateWarnings`)가 남는다. 각 캡처의 `page`에는 경고 목록·뺀 요소(`skipped`)·돈 판정(`checked`)이 남는다. `index.html`의 캡처 카드에 「쪽 경고」가 펼쳐진다.

```bash
node tools/capture/capture.mjs --only 'Sample-*' --out out/capture/page
node tools/capture/capture.mjs --only 'Sample-blog-*' --page-advisory --out out/capture/page-wip   # 관문을 경고로만
node tools/capture/test-page.mjs       # 관문 열다섯(옆 칸 겹침 양성 셋·음성 일곱, 오른쪽 끝선 어긋남 양성 셋·음성 일곱 포함)·한쪽 빈 상자·감긴 마지막 줄·표 판정의 고정 HTML 시험
node tools/capture/test-wrap.mjs       # 줄바꿈 단위(낱말 안 줄바꿈·감긴 마지막 줄·줄 끝 가운뎃점·빈 들여쓰기 줄·링크 밑줄 빠짐)의 고정 HTML 시험
node tools/capture/test-page-frame.mjs # 쪽 틀(components/Page) 좌표
node tools/capture/test-site-compose.mjs # 구성 경고(머리표 뒤 글 시작·쌓인 표 빈 이름표·한 열 몰림·도움말 되풀이·카드 격자 감긴 마지막 줄·제목 되풀이)의 양성·음성 고정 HTML 시험
node tools/capture/test-docs-sites.mjs # 문서 두 사이트·TemplateDocs 좌표(목차 y, 예시 기본 = 본문 칸·넓게는 목차 접고 그 예시만 펌·다른 예시 폭과 누른 높이 그대로·목차가 접힌 폭에서 칸 없음, 알약 크기, 390 표)
node tools/capture/test-public-scope.mjs  # 문서 사이트 쪽 전부(탐색 쪽·컴포넌트와 템플릿 상세·샘플 설명)와 짝 문서·llms.txt·AGENTS.md 링크 진입 부분에 개인 경로·저장소 빌드와 시험 스크립트·캡처 도구·유지 문서가 없는지, 고친 기록·할 일 메모(「현재 상태:」 등)·예시 코드의 `data-audit-` 속성이 없는지, 시작하기의 제품 컴포넌트 이름 규칙(`app-`)이 한 가지인지, 뺀 쪽(변경 기록·고치는 법)의 옛 주소가 넘어가는지
node tools/capture/test-docs-shell.mjs  # 문서 사이트 겉 틀 뼈대: 그리기 전(외부 스크립트 막음)·후 위 막대·상표·왼쪽 탐색·첫 항목·지금 항목·쪽 제목(샘플 설명 ?site= 포함)·본문 칸·목차 칸 4px 안, CLS 알림(--root <저장소> 로 다른 판을 잰다)
node tools/capture/test-docs-width.mjs  # 문서 사이트 본문 폭: 문서 쪽 26곳(상세 넷 · 샘플 설명 셋 포함, 놀이터 · 테마 제외) × 2560·1920·1440·1200·1024·768·390 에서 제목 x · 본문 칸 x · 폭 차이 0, 가로 넘침 0(--root <저장소> 로 다른 판을 잰다. 2026-12-09 전 판은 목차 유무로 갈려 실패한다)
node tools/capture/test-template-tools.mjs # 도구 견본 셋(Editor·Board·Calendar): 1440·1200·700·390 × 두 테마 auditPage 경고 0·넘침 0·대비·상자 안 한쪽만 빈 덩어리 0(가로)·옆 칸보다 일찍 끝난 카드 0(세로), 견본별 행동(밝음 1440·1200·1000·390, 어두움 1440·390: 거른 채 끌어 놓기, 묶음 행, 맞추기 배율 한 단계, 150% 판 잘림, 숫자 칸 범위 오류, 다른 달 새 일정, 하루 종일, 640px 미만 누를 자리 44px). --shots <폴더> 로 찍는다
node tools/capture/test-component-docs.mjs # system 부품 상세: 구성 요소 표(차례·이름·들여쓰기), 색 대비 표 = check_contrast 값, 왼쪽 탐색 거르기 칸(↓↑·Enter·Esc·결과 없음), 390 메뉴 칸 44px
node tools/capture/test-token-pages.mjs # system 토큰·기초 쪽 표 폭(끝선·남는 폭 열 하나·감긴 열, 1440·1200·700), 색 쪽 역할 표(열 폭 맞춤·펼침·⌘K·쓰임 요약)·팔레트 띠·390 두 줄 행·누름 범위·쪽 길이
node tools/capture/test-foundation-pages.mjs # system 「간격과 밀도」·「레이아웃」 쪽: 탐색, 관문 0건·표 가로 넘침 0건(1440·1200·700·390), 390px 쪽 길이 상한, 역할 표·좁은 폭 표 값 = 띄운 쪽에서 잰 값, 밀도 견본 행 높이, 샘플 쪽 틀 표 = 띄운 쪽, 읽는 쪽 1440px 좌표 = 샘플에서 잰 좌표
```

- 시험에서 요소 핸들(`page.$()`의 결과)을 `assert.equal`·`deepEqual`에 값으로 넘기지 않는다. 판정이 어긋나면 node가 그 핸들(브라우저 연결 전체)을 글로 풀다가 메모리를 수십 GB까지 쓰고 출력 없이 137로 죽는다. `assert(!await page.$(…), '메시지')`처럼 참·거짓으로 넘긴다. 시험을 돌릴 때는 `node --max-old-space-size=2048`을 걸고 RSS를 지켜본다.
- 기대값은 탐침으로 읽는다. 재려는 요소 안에 `width: var(--역할)`인 보이지 않는 요소를 잠깐 넣어 폭을 재고 지운다. 섬(`data-density`를 단 상자) 안에서는 섬의 값이다. 허용 오차는 0.5px다. 간격 눈금은 `layout-tokens.mjs`로 `tokens.json`에서 읽고, 「없는 클래스」의 클래스 목록은 `components/bundle.css`의 선택자에서 만든다.
- **관문 열다섯**(`PAGE_GATES`, 샘플에서 실패): 밀도 속성과 섬 · 상표와 쪽 제목(겉 틀 셋: `TopNav`는 상표 x = 쪽 제목 x, `AppShell`은 상표 x = 사이드 항목 안쪽 x, `cherrie-page-shell`은 상표 x = 탐색 항목 안쪽 x. 상표 x는 첫 잉크의 왼쪽 끝이다 — 「상징 + 이름」 상표는 글자가 아니라 상징 svg가 시작선에 선다. 트리 행이면 첫 펼침 화살표가 이 x에 선다. 가운데 한 열 쪽 `.cherrie-page[data-width="narrow"]`는 상표 x 대신 한 열의 좌우 여백이 1px 안에서 같은지 본다) · 시작선 수(1~7px 어긋남, 16·24 배수 밖 들여쓰기) · 절 안 시작선(테두리·바탕 없는 덩어리 — 상자 밖 목록의 행·묶음 머리·목록 안 빈 상태, 작은 빈 상태, 밑줄 탭 첫 탭 — 의 첫 잉크 x = 덩어리 왼쪽 끝, 허용 0.5px. 첫 잉크는 글자·아이콘·아바타, 면이 있는 배지·코드 조각 안 글자면 그 면의 왼쪽. 앞 표시 없는 행이 다른 행의 제목 열에 맞춘 것은 통과. 카드 목록·카드·팝오버·메뉴 안 목록은 뺀다. 단 목록 안 제목 열 — 앞 표시 있는 행끼리 제목 x 하나, 앞 표시 없는 행 본문 x = 그 제목 x 또는 앞 표시 x, 아래 줄 메타·동작 x = 본문 x — 은 상자 안 목록에서도 잰다) · 같은 관계의 다른 단계(쪽·절·상자 직속 형제 사이, 막대 아래 ↔ 쪽 머리. 부품 미리보기에서는 이 관계 대신 견본 묶음 사이만 잰다 — 견본(`data-example`)이 둘 넘게 든 가장 바깥 그릇의 형제 사이는 `gap-section` 하나, 안쪽 그릇(한 이름표 아래 묶은 칸, 나란한 칸 격자)은 값 하나. 같은 줄의 나란한 칸은 사이로 세지 않고, 대신 칸마다 주 상자(테두리를 두른 바깥 상자 중 가장 높은 것)의 윗선이 같아야 하며 120px 이상인 판은 아랫선도 같아야 한다. 작은 카드 `--compact`는 따로 견주고, 카드 아래 줄처럼 `margin-top: auto`로 밀어 내린 줄은 세지 않는다) · 행 높이(한 표·한 목록 안. 글자가 접힌 행, 글자 없는 견본 묶음이 두 줄로 감긴 행, 묶음 머리 행은 빼고, 보조 줄 행끼리는 따로 견준다) · 제목 순서(쪽 > 절 > 카드, 절 제목 ≥ 그 절 본문 안 글 제목 — 크면 실패, 같은 크기면 더 굵을 때 실패. 안쪽 절·카드·빈 상태·알림·목록·표 안 제목은 뺀다 — , 읽는 글 소제목 ≥ 본문, 읽는 쪽 `copy-lead` ≥ `copy-prose`) · 390px 수렴(640px 미만에서 시작선 16, 좁은 폭 display(31px)보다 큰 글자 없음, 행·글자 조작 요소 44 이상) · 없는 클래스 · 제목 아래 < 제목 위 · 열 폭 불균형(한 열이 절반 넘게, 48px 이상 비는데 다른 열 글이 두 줄로 꺾이거나 말줄임으로 잘린다. 말줄임 칸은 제 열이 비어도 걸린다. 쌓인 표·하위 표·열 머리 없는 표는 보지 않는다). select 화살표 없음(선택 상자 감싸개 `cherrie-select-wrap`에 아래 화살표 `cherrie-icon`·그린 `svg`가 없다. 템플릿 안은 뺀다) · 사이드바 간격(앱 틀 사이드·왼쪽 탐색 틀의 `cherrie-sidebar`: 항목 면이 가장자리에서 4~16px 안쪽이고 좌우가 같다, 묶음 사이 간격이 모두 같다, 비었거나 높이 0 인 묶음 제목이 없다, 묶음 사이 글자 거리가 항목 사이 글자 거리의 1.5배 이상이다. 2026-12-08 문서 사이트에서 사이드바 여백 24 + 항목 안쪽 8 로 알약이 24px 떠 있었고 묶음 사이 16 이 항목 사이와 갈리지 않았다) · 옆 칸 겹침(본문 요소가 쪽 옆 칸 `cherrie-page__aside`·왼쪽 탐색 `cherrie-page-shell__nav`·앱 틀 사이드 `cherrie-app-shell__side` 칸에 가로로 1px 넘게 들어간다. 옆 칸은 붙어 따라오므로 스크롤하면 그 위에 겹친다. 옆 칸이 본문 옆에 설 때만 잰다 — 접혀 본문 위로 온 목차는 뺀다. 위에서부터 내려가며 걸린 요소 하나만 알리고, 넘침을 자르는 상자(표 감싸개·앱 틀 본문) 안은 보지 않는다. 문서 사이트 템플릿 상세 21쪽과 DataTable·Table 상세가 2560·1440·1200px에서 걸렸다 — 「넓게」로 연 개요 미리보기가 목차 칸까지 펴졌다) · 오른쪽 끝선 어긋남(글 묶음 — 문단·목록·`cherrie-prose`·`cherrie-text`·쪽 머리·절·제목 설명·인용·그림 설명 — 이 자기 최대 폭(`max-width`) 때문에 같은 부모 안 형제 블록보다 64px 넘게 짧게 끊긴다. 글 줄이 상한에서 32px 안까지 와야 「상한 때문」으로 본다 — 글이 실제로 짧은 것은 뺀다. 좌우 여백이 같은 가운데 한 열, 더 넓은 형제가 없는 칸, 폭 선이 글 폭에서 멈추게 고른 덩어리(`data-span="text"`, 예외 쪽)도 뺀다. 문서 사이트가 1440px에서 본문 칸 848 안 문단·설명만 680에서 끊겨 168px이 비었다(2026-12-08). 글 폭은 본문 칸이 정한다 — `components/Page/README.md` 「글 폭」).
- **끝까지 경고**(`PAGE_WARNINGS`): 리듬 밖 값 · 가운데 축 · 상자 안 글자 시작 · 끝선 수 · 옆 칸 거리 · 막대 안 높이 · 칸 빈칸 · 긴 짧은 칸 · 한쪽 빈 상자 · 감긴 마지막 줄(아래 「한쪽 빈 상자 검사」. 테두리 없는 카드 격자도 카드가 두 줄 이하이고 마지막 줄이 첫 줄의 절반에 못 미치면 걸린다 — 영역 카드 4장이 3열에 3 + 1) · 표 가로 스크롤(1200px 이상에서 표 감싸개가 가로로 밀린다. 첫 열 고정 표는 뺀다. 읽는 글 표 감싸개 `cherrie-prose__scroll`은 모든 폭에서 본다) · 열 머리 정렬선(열 머리 글자의 시작이, 오른쪽 정렬 열은 끝이, 그 열 값의 60% 이상이 함께 선 선과 2px 넘게 어긋난다. 면을 칠한 상자는 상자 끝을 보고, 머리의 정렬 화살표는 세지 않는다) · 한 열 몰림(본문 폭 1200보다 넓은 표에서 한 열이 표 폭의 40% 넘게 빈다. 2560 화면에서 상품 열이 이름 뒤로 1,000px 빈 TemplateTable. 넓은 쪽은 남는 폭을 열마다 나눈다) · 머리표 뒤 글 시작(행마다 배지·칩이 앞에 서는 목록에서 같은 줄 글의 시작 x가 행마다 2px 넘게 다르다. 배지 글자 길이를 따라 설명 x가 갈린 변경 기록) · 쌓인 표 빈 이름표(600px 미만 쌓인 표에서 값 없는 `data-label` 칸이 이름표만 보인다) · 제목 되풀이(상태 화면 규칙 — 절 제목 없이 목록 자리에 놓인 빈 상태가 보이는 쪽에서 h1이 상태 문장 「~습니다」이거나, h1이 빈 상태와 함께 「없다」를 말하거나, 쪽 머리 설명이 빈 상태 제목과 핵심 낱말 둘 이상(또는 「없다」)을 나누거나, 쪽 제목이 없다. 절 제목(h2·h3) 아래 빈 상태는 절 제목이 상태 문장이면서 빈 상태와 낱말을 나눌 때만 걸린다. 카드·패널 안 빈 상태와 작은 빈 상태(`--compact`)는 쪽 머리와 견주지 않는다. 머리(쪽 머리·`__head`)의 배지·태그, 또는 알림 바로 앞 형제 덩어리(조상 세 단계까지, 목록·표 빼고 배지 셋 이하 — 상세 칸 맨 위 상태 줄)의 배지와 알림 제목이 같은 말이어도 걸린다. 앱 틀에서는 상단 막대의 h1(상표·맥락) 대신 본문 칸의 첫 쪽 제목(`cherrie-page-header__title`·`cherrie-heading--1`·`cherrie-heading--display`)을 쪽 제목으로 본다. 첫 묶음 제목은 앱 틀 머리 막대 제목과도 견준다. h1이 빈 상태 안에 있는 404 같은 화면은 뺀다. 쪽 제목 바로 다음 첫 묶음·절·카드 제목이 쪽 제목과 글자까지 같아도 걸린다 — 「프로필」 쪽의 「프로필」 묶음) · 도움말 되풀이(한 칸에 도움말과 오류가 함께 보이는데 오류의 한 문장이 낱말 둘 이상이고 그 2/3 넘게 도움말에 있다. 조사와 「입력해 주세요」 같은 요청 말은 떼고 센다. 「…인증번호를 문자로 보냅니다」 도움말 아래 「…입력해 주세요. 인증번호를 문자로 보냅니다.」) · 바닥글 위치(앱 틀 밖에서 쪽이 창보다 짧은데 `main` 뒤 마지막 흐름 요소 아래가 100px 넘게 빈다) · 나란한 절 윗선(격자 한 줄에 나란히 선 두 절의 본문 — 머리 다음 덩어리 — 윗선이 2px 넘게 어긋난다. 고치는 법은 `cherrie-grid--align-heads`. 두 본문 상자 가운데 하나가 마지막 자식보다 8px 넘게 길어 상자 아래가 비어도 걸린다) · 오류 요약 순서(`cherrie-form-layout__errors` 링크가 가리키는 칸이 문서 순서가 아니다) · 그림 틀 빈칸(`cherrie-aspect`나 `aspect-ratio`를 정한 상자 안 사진이 틀보다 2px 넘게 작거나, 비율이 2% 넘게 다른데 `object-fit`이 `contain`·`scale-down`·`none`(빈 띠)·`fill`(늘어남)이다). `node tools/capture/test-page-state.mjs`가 이 셋과 가운데 한 열 쪽을 양성 열하나·음성 열여덟으로 시험한다. `node tools/capture/test-site-layout.mjs`가 제목 순서의 절 안 제목, 앱 틀 쪽 제목·상세 상태 줄 배지를 쓰는 제목 되풀이, 나란한 절 윗선, 오류 요약 순서를 양성·음성으로 시험한다. · 조사 겹쳐 적기(보이는 글자에 「은(는)」「을(를)」「(으)로」처럼 조사 둘을 함께 적었다. `pre`·`code` 안과, 틀린 꼴을 낫표로 감싸 예로 든 글은 뺀다) · 홀로 꺾인 단추(감싸는 flex 줄의 자식이 셋 이상인데 마지막 단추만 다음 줄에 홀로 떨어졌다 — 배지·설명 뒤 글자 단추, 단추 셋의 2+1). 이 둘은 다른 판정과 달리 열린 대화상자·바닥 시트·토스트 안도 본다(닫힌 것은 뺀다) · 빈 상태 주 단추(빈 상태 안 채운 주 단추와 같은 화면 다른 자리의 주 단추가 함께 보인다 — 쪽 머리 「글쓰기」와 빈 상태 「첫 글 쓰기」). `node tools/capture/test-page-copy.mjs`가 이 셋을 양성 아홉·음성 열셋으로 시험하고, 캡처에 안 나오는 글자(입력 검증 문구·`aria-label`·누른 뒤 뜨는 토스트)는 `src/js`·`components`·`examples`의 소스 문자열에서 주석을 빼고 「은(는)」꼴을 찾아 0건인지 본다. `node tools/capture/test-built-fresh.mjs`는 빌드 셋(`build_bundle`·`build_dist`·`system/build.py`)을 다시 돌려 만든 파일(압축판과 `dist/parts/` 파일 목록 포함)이 소스와 맞는지 보고, 작업 폴더는 원래대로 되돌린다.
- **빼는 곳**: 뜨는 면(대화상자·팝오버·메뉴·토스트·질문창), 미리보기 전용 `.pv-*`, 고정 위치 막대, 숨김 요소. 요소에 `data-audit-skip="<판정 이름>: <이유>"`를 달면 그 요소와 자손을 그 판정에서 뺀다. 이유가 비면 「건너뛰기 이유 없음」이고 관문과 같이 실패다. 뺀 요소와 이유는 캡처의 `page.skipped`에 남는다.

## 좁은 폭 검사(auditNarrow)

`capture.mjs`가 부품 미리보기와 샘플 사이트의 **밝음 모든 폭**에서 `auditNarrow`를 돌린다. 판정 셋(`NARROW_GATES`)은 모두 관문이라 하나라도 걸리면 그 캡처가 실패(`narrow`)다(2026-12-07). 결과는 캡처의 `narrow`와 `report.narrow`에 남는다.

- **칸 넘침**(모든 폭): 입력 칸 값이 칸보다 길다(`scrollWidth > clientWidth`). 칸 안에 절대 위치로 놓인 단추(지우기·달력)가 값 글자 상자(캔버스로 잰 글자 폭)와 겹친다. 조작 요소(숫자 입력·입력 감싸개·선택 상자·단추 묶음·분할 선택 등)가 놓인 칸 안쪽 끝이나 화면 밖으로 나간다. 표 감싸개와 가로로만 미는 상자 안은 뺀다. 세로로 미는 서랍·대화상자 본문은 넘침을 가리므로 빼지 않는다.
- **누름 높이**(640px 미만): 단추·입력·선택 상자·묶음 안 체크·라디오 행·숫자 입력 단추·달력 날·탭의 누를 자리가 44px 보다 낮다. 누를 자리는 요소 상자와 절대 위치 `::before`·`::after`(아이콘 단추가 넓힌 범위) 중 큰 쪽이다. 틀 안에 꽉 찬 칸(숫자 입력의 빼기·더하기, 분할 탭)은 틀 높이를 잰다. 꺼진 요소는 뺀다.
- **390px 수렴**(640px 미만, 부품 미리보기만): 표 행·목록 행 높이가 44px 보다 낮다. `auditPage`의 같은 이름 판정은 `.pv-*` 견본 안을 빼서 부품 미리보기에서는 거의 재지 않았다. 샘플 사이트는 `auditPage`가 잰다.
- `data-audit-skip="<판정>: <이유>"`로 뺄 수 있다(이유 없으면 실패).

## 한쪽 빈 상자 검사(check-balance.mjs)

`auditPage`의 「한쪽 빈 상자」(놓인 칸보다 좁아 한쪽에 붙은 덩어리, 칸을 다 쓰지 않는 그리드·가로 줄. 결과 좌표로 잰다)와 「감긴 마지막 줄」(테두리 상자로 묶인 칸 줄과 두 줄 이하 카드 격자의 덜 찬 마지막 줄) 판정만 골라(`options.only`) 샘플 사이트 모든 쪽과 부품 미리보기 전부(`Template*` 포함)를 **1440·1200·700·390px**에서 잰다. 찍지 않아 전체가 약 3분이다. 경고가 하나라도 있으면 종료 코드가 1이다. 판정 기준과 고친 목록은 `components/Page/README.md` 「한쪽 빈 상자」에 있다.

```bash
node tools/capture/check-balance.mjs                                   # 전부
node tools/capture/check-balance.mjs --only 'Calendar,Sample-booking-*' --widths 1440,700
node tools/capture/check-balance.mjs --skip-system --json              # 문서 사이트(system) 쪽 빼기, JSON 출력
```

`capture.mjs`는 샘플 쪽의 밝음 1200·700·390에서 이 판정을 다른 경고와 함께 남긴다(실패로 세지 않는다). 1440px와 부품 미리보기는 이 검사기만 본다.

## 지연 로딩 이미지

샘플은 데이터를 받은 뒤(load 이벤트 뒤) 화면을 그리므로, load 직후에는 사진이 아직 문서에 없다. 그래서 `images.mjs`가 두 단계로 사진과 iframe을 불러온다.

- `eagerImagesInit`: `capture.mjs`·`components.mjs`가 쪽 스크립트보다 먼저 건다. 문서에 들어오는 `img`·`iframe`의 `loading="lazy"`를 그 자리에서 `eager`로 바꾼다.
- `loadImages`: 남은 lazy 사진·iframe을 eager로 바꾼 뒤, 사진은 `decode()`를, iframe(문서 사이트의 예시 틀)은 load를 합쳐 최대 10초 기다린다. `capture.mjs`는 쪽이 조용해진 뒤 한 번(늦게 생기는 예시 틀용), 찍기 직전(화면 높이를 늘린 뒤) 한 번 부른다. `thumbs.mjs`도 이것을 쓴다.

`loadImages`는 쪽을 스크롤하지 않는다. 스크롤하면 목차의 현재 절 표시나 스크롤 때 닫히는 메뉴가 바뀐 채로 찍힌다.

못 불러온 사진은 `report.json`의 `images.pending`에, 못 불러온 iframe은 `images.framesPending`에 주소로 남는다. `node tools/capture/test.mjs`가 load 뒤에 그린 사진·스크롤 칸 안 사진·lazy iframe으로 두 단계를 시험하고, 스크롤 이벤트가 나지 않는지 확인한다.


## 줄바꿈 단위 검사

`audit.mjs`의 `auditWrap`은 모든 화면(부품 미리보기·샘플 쪽)의 밝음 세 폭에서 돈다. 모두 경고이고 `report.json`의 `report.wrap`에 합계가 남는다. 「낱말 안 줄바꿈」은 인라인 코드·표 칸·`time` 안에서 줄이 공백이 아닌 자리(「radius- / md」), 또는 숫자 묶음 사이(「12 / 24」, 「10-17 / 09:12」)에서 바뀐 것을 잡는다. 글 문단 안에서는 붙임표 뒤가 숫자인 자리(「12- / 05(토)」, 「JR- / 48452」)만 본다. 가운뎃점·빗금 뒤, 여는 괄호 앞, 두 요소의 경계, 줄 폭을 다 채운 긴 코드는 넘긴다. 「감긴 마지막 줄」은 글 문단(줄 안 요소만 담은 블록)의 마지막 줄이 한 어절(한글 4자 이하·라틴 6자 이하)이고 바로 앞 줄은 여러 어절인 것을 잡는다. 표 칸은 열 폭 문제라 넘긴다. 「줄 끝 가운뎃점」은 앞뒤가 빈칸인 글자 「 · 」 뒤에서 줄이 바뀐 메타 줄(「13:25 등록 · / 뒷자리 4508」)을 잡는다. 마침표로 끝나는 문장이 든 덩어리는 넘긴다(문장 속 「 · 」는 쉼표처럼 줄 끝에 와도 된다). 「빈 들여쓰기 줄」은 코드 상자(`cherrie-code-block`)의 한 줄이 감기면서 들여쓰기 빈칸만 든 줄이 생긴 것을 잡는다. 첫 낱말 하나가 줄 폭보다 긴 줄(빈칸 없는 긴 주소)은 넘긴다. 「링크 밑줄 빠짐」은 밑줄 있는 링크 안 `code`가 줄 안 상자라 밑줄 없이 그려진 것을 잡는다. `inert` 안도 본다(조작만 막을 뿐 화면에 그려진다). 빼려면 `data-audit-skip="<판정>: <이유>"`.

## 틀 검사(auditFrame)와 날 z-index(zindex.mjs)

배치 구조(`docs/layout.md` 「쌓임 설계」)의 캡처 판정 다섯이다. `capture.mjs`가 **밝음 모든 폭**의 모든 화면(부품 미리보기·샘플 쪽·조립 예시)에서 `auditFrame`을 돌리고, 캡처마다 `frame`, 합계는 `report.frame`에 남긴다. 날 z-index는 화면이 아니라 CSS 파일(`src/css`·`examples` 아래 `.css`)을 실행마다 한 번 읽어 `report.frame.zindex`에 남긴다. 지금은 모두 경고이고 실패로 세지 않는다.

| 판정 | 재는 것 | 관문으로 올리는 단계 |
| --- | --- | --- |
| 영역 겹침 | 한 틀의 보이는 영역 상자끼리 겹친다. 새 틀(`cherrie-frame`)과 옛 틀(AppShell의 사이드·막대·본문·상세, 왼쪽 탐색 틀의 탐색 칸과 쪽)을 본다. 뜬 영역(`over`·열린 서랍, `z-index` 30 이상·고정 위치)과 창이 스크롤하는 틀에서 위에 붙는 머리는 뺀다. 새 틀은 넘침을 자르지 않는 영역 안 요소가 옆 영역 상자로 2px 넘게 들어간 것도 잡는다. 옛 읽는 쪽의 본문 → 옆 칸 넘침은 `auditPage`의 「옆 칸 겹침」이 본다 | 3(문서 사이트를 옮긴 뒤) |
| 접기 일치 | 새 틀: `popover` 탐색 칸이 칸으로 보이면 메뉴 단추(`data-frame-open`)가 숨고 반대도 같다. 탐색 칸은 틀 폭 768(`data-fold-at="lg"`면 1024) 이상에서만 칸이다. 서랍 없는 틀에 메뉴 단추가 보이면 경고다. 옛 틀: AppShell 사이드 ⇔ 메뉴 단추(아래 탭 막대 `cherrie-mobile-nav`가 보이면 단추가 없어도 된다), TopNav 링크 줄 ⇔ 메뉴 단추, 왼쪽 탐색 칸이 숨었을 때 막대 메뉴 단추 | 4(템플릿·샘플을 옮긴 뒤) |
| 뜬 면이 맨 위 | 열린 `dialog`·`popover`, 고정·절대 위치의 토스트 자리(`cherrie-toast-region`)·말풍선(`cherrie-tooltip`)의 가운데 점에서 맨 위 요소(`elementFromPoint`, 잠깐 모든 요소의 `pointer-events`를 켠다)가 어떤 뜬 면 안에도 없다. 흐름 안 견본, 감춘 말풍선(`opacity: 0`), `inert` 안은 뺀다 | 5(뜨는 면을 옮긴 뒤) |
| 선 맞춤 | 새 틀: 머리와 본문 영역의 첫 폭 선이 같은 최대 폭(`data-max`·`--cherrie-lines-max`)이고 영역 가로 범위가 같거나 머리가 `data-track`이면, 본문 줄(`grid-column: content` 탐침)의 왼쪽·오른쪽 끝이 1px 안에서 같다. 옛 틀: TopNav(`--full` 아님) 안쪽 줄과 같은 폭의 변형 없는 Container 안쪽 줄의 왼쪽 끝 | 2(맥락 계약을 옮긴 뒤) |
| 날 z-index | `z-index: 5` 이상 날 숫자, 그리고 날 숫자 `z-index`를 쓰면서 `isolation: isolate`가 한 곳도 없는 파일. 토큰(`var(--cherrie-z-…)`)·`auto`·0·음수·주석은 보지 않는다 | 5 |

2026-12-08 main(872bd33)에서 285쪽(부품 미리보기 122 · 샘플 상태 163) × 1440·1200·1024·768·700·390으로 처음 돌린 결과는 이렇다. 브라우저 판정 넷은 0건이다. 처음 판정은 88건(AppShell 「사이드 숨음 + 메뉴 단추 없음」, commerce·finance)·76건(TopNav와 쪽 줄, landing·signup·community)·30건(Toast·Tooltip 미리보기)을 냈는데, 모두 판정이 잘못 잡은 것이었다. 아래 탭 막대가 메뉴 단추를 대신하는 틀, 띠와 가운데 폼처럼 일부러 다른 줄을 쓰는 쪽(`cherrie-page`·`cherrie-container--*`), 흐름 안 견본과 `inert` 안 견본을 빼서 고쳤다. 날 z-index는 11개 파일이다(`app-shell` `aspect-ratio` `button-group` `calendar` `chat` `context-menu` `dialog` `example` `row-list` `table`, 샘플 `store/assets/app.css`). 모두 「날 숫자를 쓰는데 맥락을 닫지 않음」이고 5 이상 날 숫자는 없다.

이 판정을 들인 가지에서 `--only 'Layout-*,Frame,Lines,AppShell,Page,TopNav'`와 샘플 일곱 상태(commerce 넷·docs 둘·finance 하나)를 4조건 × 1200·700·390으로 찍은 150장은 실패 0이다. 틀 판정 경고도 0건이다. 쪽 검사(`auditPage`)는 영역 틀에 맞춰 두 곳을 고쳤다. 좁은 폭에서 `data-fold="swap"`이 본문을 숨기고 목록 칸을 보이면 그 목록 칸을 본문 자리로 잰다(전에는 `body`로 떨어져 막대 제목까지 본문 시작선으로 셌다). 폭 선의 띠(`cherrie-lines data-pad="band"`)는 `cherrie-band`처럼 「제목 아래 < 제목 위」의 경계로 본다.

`test-frame-checks.mjs`가 판정마다 양성·음성을 시험하고, 탐색 칸이 있는 조립 예시 일곱 개(`app` `panel` `mail` `editor` `chat` `docs` `modal`)를 폭 700~1100에서 1px씩 훑어 「접기 일치」가 0건인지 본다(2,807번).

