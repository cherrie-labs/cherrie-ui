# 고칠 때의 순서

이 저장소를 고칠 때 따르는 순서다. 이 저장소가 Cherrie의 원본이다. [문서 사이트](https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/)는 GitHub Pages가 `main`의 파일을 그대로 내보낸 화면이라, `main`에 병합하면 문서 사이트도 함께 바뀐다. 따로 맞출 사본은 없다.

## 바꾼 뒤 할 일

1. 바꾼 원본에 따라 만든 파일을 다시 만든다.
   - `tokens.json`을 바꿨으면 `python3 scripts/build_tokens.py`로 `tokens.css`를 다시 만든다.
   - `src/`를 바꿨으면 `python3 scripts/build_bundle.py`로 `components/bundle.css`·`bundle.js`를 다시 만든다. 이 두 파일은 직접 고치지 않는다. `bundle.js`는 `src/js`의 디자인 층 스크립트 11개 뒤에, `scripts/build_classic.mjs`가 헤드리스 코어 전부를 IIFE 하나로 묶은 통째 조각(`h-headless.js`)을 이은 것이다. 부품별 파일(`dist/parts/js/`)과 `--pick` 묶음은 같은 스크립트가 코어 모듈마다 만든 조각 67개를 `scripts/js_sources.py`가 정한 차례로 쓴다. 통째 조각은 그 조각을 모두 이은 것과 같은 모듈을 같은 차례로 등록하고 시작하되, 조각마다 붙는 등록부 읽기와 IIFE 껍데기가 없어 압축판 gzip이 약 7KB 작다. `build_classic.mjs`는 `build_bundle.py`와 `build_dist.py`가 부르고, esbuild가 필요하므로 처음 한 번 `npm ci --prefix tools/capture`를 돌린다.
   - `tokens.json`을 바꿨으면 `python3 scripts/build_tailwind.py`로 `dist/tailwind.css`(Tailwind v4 `@theme inline`과 상태 별칭 변형)도 다시 만든다. `--check`는 파일이 원천과 맞는지만 본다. 시험은 `python3 scripts/test_build_tailwind.py`이고, 실제 Tailwind 빌드로 하는 확인(층 순서, 유틸리티가 부품을 이기는지, 별칭 변형과 group-·peer- 조합, preflight 견주기)은 `npm ci --prefix tools/tailwind-check` 뒤 `node tools/tailwind-check/check.mjs`다. 이름공간 대응과 겹침 처리는 `docs/tailwind.md`에 있다.
   - JS를 바꿨으면 `python3 scripts/check_js_syntax.py`로 `var`가 없는지 본다(ES2022 문법). 있으면 종료 코드가 1이다.
   - `src/headless/`·`src/react/`·`src/design/`·`src/vue/`의 JS나 d.ts, `package.json`의 `exports`를 바꿨으면 아래 「타입 게이트」를 돈다. 새 JS 파일은 checkJs 오류 0으로 들인다.
   - `src/headless/`·`src/classic/`·`src/design/`·`src/js/`를 바꿨으면 `python3 scripts/build_bundle.py`로 묶음을 다시 만들고 헤드리스 시험 둘을 돌린다. `node tools/headless/test-core.mjs`는 코어 단위 시험이다. `node tools/headless/test-browser.mjs`(처음 한 번 `npm ci --prefix tools/capture`)는 부품 미리보기와 경계 장면 쪽(`edge.html`)에 지금 묶음을 끼워 그리고, 태그 `legacy-0.1-baseline`의 옛 쪽과 동작·캡처를 견준다. 시험 서버 `tools/headless/serve.mjs`가 미리보기 머리의 `standalone.js` 줄을 지금 묶음(`components/bundle.js`)과 `tools/headless/boot.js`를 싣는 줄로 바꿔 끼운다. 견줄 옛 쪽은 작업 트리의 파일이 아니라 `tools/headless/legacy.json`이 적은 태그의 파일이다. 태그가 없으면 `git fetch origin tag legacy-0.1-baseline`으로 받는다. React·Vue 시험(`node tools/react/test-react.mjs`)도 같은 태그와 견준다. 실패가 있으면 둘 다 종료 코드가 1이다. 계약(`src/headless/CONTRACT.md`·`core/contract.d.ts`)을 바꾸면 그 문서의 「계약 변경 기록」에 한 줄을 더한다.
   - CSS·JS·마크업의 상태 속성을 바꿨으면 `python3 scripts/check_state_attrs.py`로 상태 규칙을 본다. `data-state`·`data-loading`이 남았거나, `src/css`가 `aria-*`·브라우저 상태와 뜻이 같은 `data-*`(`data-selected`·`data-disabled`·`data-busy` 같은 것)를 선택자로 읽으면 종료 코드가 1이다. 시험은 `python3 scripts/test_check_state_attrs.py`.
   - 부위 대응표(`src/partmap/*.json`)나 생성기 틀(`scripts/gen/`)을 바꿨으면 `node scripts/gen/build.mjs`로 `src/design/partmap.js`·`icons.js`·`classes/`와 스타일 입힌 부품(`src/react/`·`src/vue/`)을 다시 만들고, `node scripts/build_packages.mjs`로 npm 패키지가 싣는 `dist/headless`·`dist/react`·`dist/design`을 다시 만든다(`src/headless`·`src/design`의 손 파일을 고쳤을 때도 돌린다). 생성물은 직접 고치지 않는다(`test-built-fresh`가 한 글자 차이도 잡는다). 코어 모듈의 명령형 API나 사건을 바꿨을 때도 `node scripts/gen/build.mjs`를 돌린다. 아래 「명세의 타입」대로 `src/headless/core/spec-types.d.ts`와 `index.d.ts`의 명세 선언 줄이 다시 만들어진다. `node tools/headless/test-partmap.mjs`는 대응표의 클래스가 `src/css`에 있는지, 코어 부위가 모두 대응표에 있는지 본다. React·Vue 쪽 시험은 `npm ci --prefix tools/react && npm ci --prefix tools/react/r18` 뒤 `node tools/react/test-react.mjs`다. 문서(README·USING·`docs/headless.md`·부품 README)의 React 예는 코드 블록 위에 `<!-- doc-example: <이름> -->`을 달아 `tools/react/doc-examples.mjs`의 목록에 올리면 `--only doc` 절이 그 글자 그대로 그려 동작을 보고, `node tools/react/check-doc-use-client.mjs`가 점 표기 부위를 쓰는 예의 `"use client"`와 부위 이름을 본다. 타입(`types-check.tsx`가 지나고 반례 `types-neg.tsx`가 막히는지), 서버 그리기(섬마다 다른 id, 틀 없는 생성 부위 자리), 미리보기와의 동작·캡처 견주기(React 19·18, StrictMode, 수화, 390px 어두운 테마), 제어 값과 여러 루트, 경계 장면(`edge.html`: 요청-승인, 번쩍임, 조건부·Suspense 뿌리, 작성자 ARIA, `onCancel`), Vue Dialog와 템플릿 꼴(`vue-edge.html`), Tailwind만으로 꾸민 쪽을 본다. 코어 없는 부품(`"static": true`)은 `node tools/react/test-static.mjs`(React 19·18·Vue 서버 그리기가 미리보기와 같은 DOM인지, 대응표를 깨뜨리면 잡는지)로도 보고, `test-partmap`이 CSS·미리보기·README의 부품 클래스가 대응표에 빠지지 않았는지 본다. 새 부품 클래스를 CSS에 더했다면 대응표에도 더한다. 꼴은 `src/partmap/README.md`에 있다.
   - CSS·JS·HTML의 화면 폭 쿼리(`@media`·`matchMedia`)를 바꿨으면 `python3 scripts/check_media_widths.py`로 값이 정해진 목록(639.98/640 · 767.98/768 · 1023.98/1024 · 1279.98/1280px와 휴대폰 안 경계 479.98 · 419.98 · 359.98px) 안인지 본다. 목록 밖이면 종료 코드가 1이다. 컨테이너 쿼리(`@container`)는 보지 않는다. 시험은 `python3 scripts/test_check_media_widths.py`다. 범위 문법(`width < 640px`)·em 단위·`matchMedia?.(`·객체 속성 문자열·JS 폭 비교(`innerWidth < N`, `*_BELOW = N`)도 본다. 표 쌓기 컨테이너 경계(639.98px)가 화면 경계와 맞는지는 `node tools/capture/test-table-stack-edge.mjs`(화면 폭 600~640px 에서 쌓기 표가 쌓이고 넘치지 않는지)가 잰다.
   - 합본이나 규칙 문서를 바꿨으면 `python3 scripts/build_dist.py`로 `dist/`(합본·압축판·부품별 압축 파일 `parts/`와 `parts.json`·컴포넌트 목록·규칙 요약 파일)를 다시 만든다. 압축은 `tools/capture`의 개발 의존 esbuild가 하고, JS는 이어서 terser가 지역 이름만 한 번 더 줄인다(`tools/capture/minify.mjs`. 코드 꼴은 바꾸지 않고 맨 위 이름도 그대로 둔다). 그래서 먼저 `npm ci --prefix tools/capture`를 한 번 돌린다. 규칙 요약 파일 `dist/AGENTS.cherrie.md`는 `python3 scripts/build_rules.py`가 `USING.md`·`docs/`에서 만들고, 원천을 고친 뒤 다시 만들지 않으면 `python3 scripts/test_build_dist.py`가 실패한다.
   - 문서 사이트가 읽는 원천(`docs/`·`USING.md`·`patterns.md`·`copy.md`·`tokens.json`·`components/`)을 바꿨으면 `python3 examples/sample-site/system/build.py`로 문서 사이트의 데이터 파일(`assets/data.js` 등)을 다시 만든다.
   - Cherrie에 컴포넌트를 더할 때는 `cherrie-<이름>`으로 짓는다. `docs/extending.md`의 `app-<이름>`은 가져다 쓰는 사람의 제품 컴포넌트 이름이다.
   - 문서 사이트와 짝 문서에는 Cherrie를 가져다 쓰는 사람용 글만 싣는다. 원천 문서의 빌드·시험·캡처 도구 이야기(`build_bundle.py`, `tools/capture/` 같은 이름이 든 문장, 「점검 순서」·「지금 보이는 결함」·「새 아이콘 들이기」 절)는 `examples/sample-site/system/public_scope.py`가 옮길 때 뺀다. 원천에는 그대로 써도 된다. 이름 없이 서술한 고친 기록·판정 설명은 `### 고친 기록`·`### 캡처 판정` 절로 묶어야 빠진다. 이 문서·`docs/repository.md`·`CHANGELOG.md`는 문서 사이트에 쪽이 없다. `node tools/capture/test-public-scope.mjs`가 그린 쪽과 짝 문서에서 그런 이름을 다시 찾는다.
2. 검사하고, 화면이 바뀌었으면 찍어 본다.
   - `python3 scripts/check_contrast.py`로 두 테마의 대비를 잰다. 미달이 있으면 종료 코드가 1이다.
   - 화면을 바꿨으면 `node tools/capture/capture.mjs`(처음 한 번 `npm ci --prefix tools/capture`)로 모든 미리보기를 밝음·어두움 × 1200·390px로 찍어 검사한다. 실패가 있으면 종료 코드가 1이고, 결과는 `out/capture/<시각>/index.html`에서 본다. 지난 결과와 견주려면 `--compare <이전 폴더>`.
   - 화면을 바꿨으면 `examples/sample-site/index.html`(문서 사이트 개요로 넘어간다)을 열고 위 막대 「샘플」의 사이트에서 컴포넌트끼리 맞물린 화면을 본다. 점검 순서는 `examples/sample-site/README.md` 「점검 순서」와 각 사이트 README 「점검 순서」에 있다.
   - 미리보기가 바뀌었거나 컴포넌트를 더했으면 `node tools/capture/thumbs.mjs --only <이름,…>`(전체는 인자 없이)로 목록 카드 썸네일을 다시 찍고 `python3 scripts/build_bundle.py`로 목록 카드를 다시 만든다.
3. 커밋하고 PR을 연다. `main`은 보호돼 있어 PR을 스쿼시 병합해야 들어간다. 병합하면 `release` 워크플로가 판 태그와 릴리스를 만들고, 판을 찍은 사본으로 문서 사이트를 다시 내보낸다(아래 「판과 릴리스」).

## 변경 기록과 따라잡기

바뀐 내용은 `CHANGELOG.md`의 오늘 날짜 절(`## 2026-12-08` 꼴)에 적는다. 맨 위 절이 오늘 날짜가 아니면 그 위에 새 날짜 절을 연다. 기본값이 바뀌어 복사해 간 제품이 고쳐야 하는 것이 있으면, 그 항목을 그 날짜 절의 「복사해 간 제품이 고칠 것」에 쓴다. 판마다의 변경 목록(병합된 PR 제목과 링크)은 GitHub 릴리스가 따로 쌓는다.

가져갈 때 판(`v0.1.12` 꼴)과 `CHANGELOG.md` 맨 위 절의 날짜를 제품 쪽에 적는다. 다음에는 그 판 뒤의 릴리스와 그 날짜 절부터 위로 읽어 따라잡는다. 가져간 날 절도 다시 읽는 것은 가져간 뒤 같은 날에 더한 항목이 있을 수 있어서다.

## 판과 릴리스

판은 `v<주>.<부>.<N>`이다. 주·부 판은 저장소 루트 `VERSION` 파일(`0.1`)이 정하고, N은 사람이 정하지 않는다. `main`에 PR 하나가 병합되면 `.github/workflows/release.yml`이 돈다. 이 워크플로가 같은 주·부 판의 태그(`v0.1.*`) 가운데 가장 큰 N에 1을 더해(태그가 없으면 0) 그 커밋에 태그를 달고 GitHub 릴리스를 만든다. 릴리스 본문은 GitHub가 지난 판 뒤 병합된 PR 제목과 링크로 채우고(`--generate-notes`), 판 머리를 찍은 `cherrie.css`·`cherrie.js`와 압축판 `cherrie.min.css`·`cherrie.min.js`를 첨부한다. 부품별 압축 파일(`dist/parts/`)에는 판을 찍지 않는다. jsDelivr 묶음 주소가 그 태그의 저장소 파일을 그대로 이어 보낸다. 목록은 <https://github.com/cherrie-labs/cherrie-ui/releases>.

- **판을 올리지 않는다.** N은 병합마다 저절로 오른다. 태그를 손으로 달거나 지우지 않는다.
- **주·부 판 바꾸기:** 호환이 깨지는 큰 묶음을 낼 때 `VERSION`을 `0.2`로 바꾸는 PR을 병합한다. 그 병합 커밋이 `v0.2.0`이 되고 N은 0부터 다시 센다.
- **판을 커밋하지 않는다.** 저장소의 `dist/`·문서 사이트·`llms.txt`에는 판 자리표시만 있다. 배포 작업이 올릴 사본에서만 `python3 scripts/versioning.py stamp`로 판을 찍는다. 판 올림 커밋을 보호된 `main`에 밀어 넣을 수 없고, 판마다 파일이 바뀌면 만든 파일 검사(`test-built-fresh`)가 깨지기 때문이다. 로컬에서 연 문서 사이트(`file://`)에는 위 막대 판 표기가 없다.
- **다시 실행해도 같은 판:** 이미 판 태그가 있는 커밋이면 그 태그를 다시 쓰고, 릴리스가 있으면 건너뛴다. 사이트를 다시 올리려면 Actions 탭에서 `release`를 손으로 돌린다(`workflow_dispatch`).
- **몰린 병합:** 워크플로는 한 번에 하나만 돈다. 대기가 둘 넘게 쌓이면 GitHub가 가운데 대기를 지운다. 그 커밋은 태그 없이 다음 판 릴리스 노트에 함께 실린다.
- **시험:** `python3 scripts/test_versioning.py`가 판 셈을 임시 git 저장소에서(태그 0개, `v0.1.0`~`2`, 같은 커밋 재실행, `0.2`로 바꿈), 판 찍기를 이 저장소 파일의 복사본에서, npm 게시 여부(`npm-version`: 0.1은 막힘, 0.2 이상은 태그에서 `v`를 뗀 판)를 임시 폴더의 `VERSION`으로 시험한다. 워크플로 문법은 `actionlint .github/workflows/release.yml`.

## npm 게시

`release.yml`의 `npm` 작업이 npm 게시를 한다. 판은 git 태그에서 앞의 `v`만 뗀 값이다(`v0.2.7`은 npm `0.2.7`). 이 대응은 `scripts/versioning.py npm-version`에만 있고, CLI가 받는 태그 꼴(`cli/source.mjs`의 `TAG_RE`)과 같다. 꾸러미 이름은 `package.json`의 `name`에서 읽는다.

- **0.2 미만은 게시하지 않는다.** `npm-gate` 작업이 `VERSION`을 읽어 0.2 미만이면 `publish=false`를 내고, `npm` 작업은 돌지 않는다. 0.1의 병합과 0.1 커밋에서 손으로 돌린 `release`도 같다.
- **토큰이 없다.** 신뢰 게시(OIDC)라 저장소에 npm 시크릿을 두지 않는다. 신뢰 게시는 GitHub 제공 러너에서만 동작해서 `npm` 작업만 `ubuntu-latest`에서 돌고, 나머지 작업은 자체 러너에 있다.
- **다시 실행해도 안전하다.** 그 판이 이미 npm에 있으면 게시를 건너뛰고 성공으로 끝난다.
- **판을 맞추는 순서.** 커밋된 `package.json`의 `version`은 `VERSION` + `.0`이어야 `check-package`가 통과한다. 그래서 작업은 검사(`build_packages --check`, `check-package --strict`, CLI 시험)를 먼저 돌리고, 그 뒤에 `dist/` 판 머리와 `package.json`의 `version`을 태그 판으로 맞춰 `npm publish --ignore-scripts`로 올린다.
- **실패하면 무엇을 할지 로그에 나온다.** 꾸러미가 npm에 없거나 신뢰 게시 등록이 없으면 `npm` 작업이 아래 첫 출시 전 절차를 가리키며 실패한다.

첫 출시 전에 사람이 한다. 순서를 지킨다. 등록은 꾸러미가 npm에 있어야 할 수 있다.

1. 꾸러미 이름으로 자리 표시용 판을 한 번 게시한다. `0.2.N`과 겹치지 않는 판(예: `0.0.0`)을 쓴다. 확인: `npm view <이름> name`이 이름을 돌려준다.
2. `npm trust github <이름> --file release.yml --repo <소유자/저장소> --allow-publish`로 신뢰 게시를 등록한다. 2단계 인증이 필요하다. 등록 뒤 이틀 안에 첫 게시가 성공해야 하므로 곧바로 다음 단계로 간다.
3. `VERSION`을 `0.2`로 바꾼 PR을 병합한다. 확인: Actions 탭의 `release`에서 `npm` 작업이 `<이름>@0.2.0`을 게시한다.

저장소 이름을 바꾸면 `package.json`의 `repository.url`과 `npm trust` 등록을 새 이름으로 다시 맞춘다. 등록은 파일 이름 `release.yml`로 하므로 이 파일 이름도 바꾸지 않는다. 게시 작업을 `workflow_call`로 빼면 검사가 부른 쪽 파일 이름으로 바뀌어 등록과 어긋난다.

## PR 검사

`.github/workflows/check.yml`이 모든 base의 PR과 모든 push에서 돈다. 작업은 둘이다.

- `check`: 브라우저 없이 되는 검사를 돈다. `scripts/test_*.py`, `scripts/migrate/test_migrate.py`, `scripts/check_*.py`, `build_rules.py --check`, `tools/capture`의 `test-built-fresh.mjs`·`test-image-check.mjs`, CLI 시험 `node --test cli/test/*.test.mjs`, 패키지 꼴 `node cli/check-package.mjs`, 아래 「타입 게이트」의 일곱 검사와 PR이면 `check-lists.mjs --base origin/<base>`.
- `browser`: Playwright 전용 브라우저를 설치해 `tools/capture/test-*.mjs`(위 두 개와 아래 「로컬 필수, CI 제외」 넷 빼고)를 돈다. 러너에 Pretendard(공식 릴리스 otf)와 IBM Plex Mono를 먼저 깐다.

로컬 필수, CI 제외(환경 의존): `test-page-copy.mjs`, `test-parts.mjs`, `test-token-pages.mjs`, `test-wrap.mjs`. 시험이 웹 글꼴을 막고 시스템 글꼴로 줄바꿈 위치·글 너비·그림 픽셀을 기준값과 견주는데, 글꼴을 깔아도 Linux 러너의 글자 모양과 배치가 기준을 만든 macOS와 달라 실패한다(2026-12-10 실행 48474263466: 열 시작 x 불일치, `radius-`와 `md` 줄 갈림, 그림 3장 차이, 단추 줄 꺾임). 코드 결함이 아니라 기준 환경 차이다. 화면이나 글꼴 규칙을 바꾸면 이 넷을 로컬에서 돌려야 하고, CI에서 같은 기준으로 돌리려면 기준값을 Linux에서 다시 잡아야 한다.

전체 캡처(`capture.mjs`)는 1,700장이라 돌리지 않는다. 화면을 바꾼 PR은 위 「바꾼 뒤 할 일」대로 손으로 돌린다. 로컬에서 같은 검사를 도는 순서는 이 파일 위쪽 명령과 같고, 워크플로 문법은 `actionlint .github/workflows/check.yml`로 본다.

## npm 패키지와 CLI

루트 `package.json`이 npm 패키지 `@cherrie-labs/ui`를 정한다(명령 이름은 `cherrie`). 범위 꾸러미라 `publishConfig.access`를 `public`으로 둔다. 문서와 시험에 범위 없는 옛 이름으로 적은 가져오기 경로나 설치·실행 명령이 남으면 `python3 scripts/check_package_name.py`가 실패한다. 판은 `VERSION`에 `.0`을 붙인 값이다(`0.2` → `0.2.0`). `cli/check-package.mjs`가 둘이 맞는지 본다.

| 경로 | 가리키는 파일 | 만드는 쪽 |
| --- | --- | --- |
| `@cherrie-labs/ui/css` | `dist/cherrie.css` | `build_dist.py` |
| `@cherrie-labs/ui/js` | `dist/cherrie.js` | `build_dist.py`. 스크립트 태그 한 줄로 싣는 합본이다(전역 `Cherrie`, 문서가 준비되면 스스로 시작). 헤드리스 코어와 바닐라 연결 층, 디자인 층 꾸밈을 `scripts/build_classic.mjs`가 묶는다 |
| `@cherrie-labs/ui/headless` | `dist/headless/index.js`(타입 `index.d.ts`) | `scripts/build_packages.mjs`. 원천은 `src/headless/index.js`다: 코어(`core/index.js`)가 내보내는 것 전부와 바닐라 연결 층의 `start`. 타입은 손으로 쓰고 `tools/types/check-dts.mjs`가 구현과 대조한다 |
| `@cherrie-labs/ui/react` | `dist/react/index.js`(타입 `index.d.ts`) | `scripts/build_packages.mjs`. 원천은 `scripts/gen/build.mjs`가 만든 `src/react/`다. React 연결 층(`createComponent`·`CherrieRoot`)도 여기서 내보낸다 |
| `@cherrie-labs/ui/tailwind.css` | `dist/tailwind.css` | Tailwind 생성기 |

- `package.json`은 `"type": "module"`이고 ESM 전용이다. `scripts/build_packages.mjs`가 두 진입점(`src/headless/index.js`·`src/react/index.js`)에서 닿는 모듈만 `dist/headless`·`dist/react`·`dist/design`에 원천과 같은 자리로 옮긴다(`build_dist.py`가 끝에 부른다). 한 파일로 묶지 않는다. JS는 esbuild(`tools/capture`의 개발 의존)로 주석을 모두 걷고(JSDoc 포함. 타입은 옆의 d.ts가 싣는다) 압축하지 않으며, d.ts는 그대로 옮긴다. 파일 첫 줄에 라이선스와 원천 경로를 적는다. `react`·`react-dom`을 직접 가져오는 모듈에는 첫 문장으로 `"use client"`를 단다(원천에는 적지 않는다). React 진입점 `dist/react/index.js`에도 단다(없으면 webpack이 서버 구성요소가 가져온 부품 하나에 부품 전부를 딸려 넣는다). 서버에서 부르는 순수 함수는 `"use client"` 없는 진입점(`@cherrie-labs/ui/code-lines`)으로 낸다. 같은 원천이면 같은 바이트가 나오고, `--check`는 쓰지 않고 견주기만 한다. Vue 연결 층, Chart·Mermaid의 React 부품(`src/react/Chart.js`·`Mermaid.js`), 대응표 전체(`src/design/partmap.js`)는 진입점에서 닿지 않아 빠진다. Chart·Mermaid의 코어 명세는 `@cherrie-labs/ui/headless`가 내보내므로 `dist/headless/core`에 있고 `specs`에도 든다. React는 묶지 않는다(선택 `peerDependencies`). 부품별 진입점 `@cherrie-labs/ui/react/<부품>`(exports의 `./react/*`)은 같은 스크립트가 `src/react/index.js`의 부품 줄마다 `dist/react/entry/<부품>.js`와 `.d.ts`로 만든다. 그 부품 모듈의 이름을 다시 내보내는 한 줄짜리 클라이언트 모듈이고, 파일 이름은 부품 이름을 낱말마다 끊은 소문자·하이픈 꼴이다.
- 쓰는 부품만 앱 묶음에 담기도록 넷을 지킨다. `src/headless/core/index.js`의 `specs`는 배열 리터럴 하나로 적는다(최상위에서 `push`하면 부작용이라 명세 하나만 가져와도 전부 딸려 온다). `package.json`의 `sideEffects`에는 CSS와 바닐라 합본만 적는다. 생성 부품은 명세를 `core/index.js`가 아니라 정의 모듈(`core/dialog.js`)에서 가져온다. 클래스 표는 부품마다 한 파일(`src/design/classes/<이름>.js`)이다. `node tools/react/test-package.mjs`가 `npm pack` 결과를 깨끗한 폴더에 풀어 다섯 가지를 본다. node로 `@cherrie-labs/ui/headless`를 가져온다. React 18·19로 Dialog를 서버에서 그린다. 부품마다 보이는 이름(`displayName`)이 내보낸 이름과 같다. `"use client"` 규칙을 흉내 낸 적재 갈고리와 `react-server` 조건으로 `@cherrie-labs/ui/react`를 가져온다(`react`를 가져오는데 표지가 없는 모듈이 있으면 실패). 부품 95개와 명세 63개를 하나씩 esbuild로 묶어 한도 표 `tools/react/bundle-budget.json`(잰 값 + 5%)과 견준다. 표에 없는 이름은 실패하므로 부품을 더하면 `--update-budget`으로 표를 다시 쓴다. 처음 한 번 `npm ci --prefix tools/react`와 `npm ci --prefix tools/react/r18`을 돌린다.
- `node cli/check-package.mjs`는 exports·bin·files가 가리키는 파일이 모두 있는지 보고, `--strict`는 `npm publish` 직전(`prepublishOnly`)에 돈다. 빌드가 채울 산출물이 다시 생기면 `cli/check-package.mjs`의 `PENDING`에 적는다.
- 진입점마다 `exports`에 `types` 조건을 맨 앞에 둔다. node10 해석용 사본 `typesVersions`도 같은 파일을 가리켜야 한다. 진입점을 더하거나 옮기면 두 곳을 함께 고친다. `tools/types/check-package-types.mjs`가 두 곳이 어긋나면 실패한다. 값이 없는 진입점(`css`·`tailwind.css`·`js`)은 `types/side-effect.d.ts`를 가리킨다. 이 자리가 없으면 `noUncheckedSideEffectImports`가 켜진 TypeScript(6 이상의 기본값)에서 `import "@cherrie-labs/ui/css"`가 오류다.
- `dist/` 파일 이름을 바꿀 때는 `package.json`의 `exports`·`files`와 `cli/check-package.mjs`도 함께 고친다.
- 배포 대상은 `files`로 좁힌다. 확인은 `npm pack --dry-run`이다. jsDelivr 묶음 주소는 `gh/<저장소>@<판>/dist/parts/…`로 저장소 파일을 직접 읽으므로 `package.json`의 영향을 받지 않는다(`cli/test/package.test.mjs`가 `parts.json`의 `cdn`·`dir`·파일을 본다).
- **`npm publish`는 사람이 한다.** 이 저장소의 워크플로는 배포하지 않는다.

CLI는 `bin/cherrie.mjs`와 `cli/`다. 외부 의존이 없고 Node 18 이상이다.

| 명령 | 하는 일 |
| --- | --- |
| `init` | `<폴더>/start.css`(층 순서가 맞는 시작 CSS)와 `AGENTS.cherrie.md`를 넣는다. Tailwind·React 여부는 플래그나 질문, `package.json` 감지로 정한다 |
| `add <부품…>` | 고른 부품만 담은 `<폴더>/cherrie.css`·`cherrie.js`를 만든다. `dist/parts.txt`를 읽는 규칙은 `scripts/parts.py`의 `resolve`·옛 `install.sh`와 같다 |
| `update` | 기록(`<폴더>/cherrie.json`)대로 새 판으로 다시 만든다. 판을 안 주면 이 CLI 판(0.2)의 가장 새 릴리스다. 0.1 태그로는 만들지 않는다. 0.1 판 기록(`armatura/armatura.json`)이 있으면 `add`·`remove`와 함께 거절하고, `cherrie migrate` 뒤 `update --from-armatura`를 돌리면 `cherrie/`에 새로 만들고 옛 파일을 `.bak`으로 옮긴다(지우지 않는다). 같은 명령이 제품 루트 `AGENTS.md`·`CLAUDE.md`의 `<옛 폴더>/AGENTS.armatura.md`를 `<새 폴더>/AGENTS.cherrie.md`로 고친다(`cli/bundle.mjs`의 `relinkAgents`, `install.sh`의 `relink_agents`가 같은 규칙) |
| `migrate <경로…>` | `scripts/migrate/rules.json`으로 옛 이름을 새 이름으로 바꾼다. 경로는 필수다(`.`로 돌지 않는다). 목록을 먼저 보이고 확인을 받는다(`--yes`, `--dry-run`). `dist`·`build`·`.next`·`out`·`coverage`·`node_modules`·`.git`·`vendor`와 2MB 넘는 파일은 건너뛴다. 설치 폴더 `armatura`·`cherrie`는 건너뛰고 알린다(경로로 직접 주면 안을 본다). 스크립트 호출은 인자 안 주석을 건너 자르고, 정규식일 수 있는 `/`가 든 호출과 문자열·주석 안의 호출은 바꾸지 않고 알린다. BOM·CRLF를 보존하고, 모든 대상의 쓰기 권한을 먼저 본 뒤 임시 파일에 써서 바꿔 넣는다. CSS 표준 `ui-monospace` 같은 키워드와 Tailwind `@theme` 블록이 선언한 변수는 바꾸지 않는다 |
| `docs <부품>` | `examples/sample-site/system/agents/components/<이름>.md`를 그대로 출력한다 |
| `remove`·`list` | 옛 `install.sh`가 하던 일이다. `list`는 읽기만 하므로 0.1 판 기록이 있어도 돈다 |

- 내려받는 곳은 판 태그의 jsDelivr 주소다. `--source <저장소 폴더>`(또는 `CHERRIE_SOURCE`)를 주면 그 폴더에서 읽는다. 시험이 이 방법을 쓴다.
- 부품 CSS를 감싸는 층 이름은 받은 `tokens.css`의 `@layer <이름> {` 줄이 정한다(0.1은 `armatura`, 0.2는 `cherrie`). `install.sh`와 같은 방법이다.
- 규칙 원천은 `rules.json` 하나다. Python 판(`scripts/migrate/migrate.py`)과 JS 판(`cli/migrate-core.mjs`)이 같은 파일을 읽는다. 상태 속성(`state`)과 스크립트 호출(`call`)은 두 판 모두 따로 떼어 둔 모듈이 맡는다(Python `states.py`·`calls.py`, JS `cli/migrate-states.mjs`·`cli/migrate-calls.mjs`). 규칙을 고치면 두 시험(`test_migrate.py`, `cli/test/migrate.test.mjs`)을 함께 돈다. `cli/test/parity.test.mjs`가 두 판에 같은 글을 넣어 답이 같은지 본다.
- 시험은 `node --test cli/test/*.test.mjs`다. 끝에서 끝까지 시험(`cli.e2e.test.mjs`)이 임시 폴더에서 init → add → update → migrate → docs를 돈다.

## 타입 게이트

TypeScript로 Cherrie를 쓰는 사람이 모든 공개 진입점에서 맞는 타입을 받는지, 타입과 구현이 어긋나지 않는지 본다. 소스는 빌드 없는 JS(ESM)이고, 타입은 JSDoc(checkJs)과 d.ts가 맡는다. 도구는 `tools/types/`에 있고 처음 한 번 `npm ci --prefix tools/types`를 돌린다.

| 명령 | 보는 것 | 실패 조건 |
| --- | --- | --- |
| `node tools/types/check-package-types.mjs` | `npm pack` 결과를 attw로 node10·node16(ESM)·bundler 해석, publint `--strict` | 문제 하나라도. 진입점에 `types`가 없거나 맨 앞이 아니거나, `typesVersions`가 다른 파일을 가리킬 때. ESM 전용이라 node16(CJS)의 `cjs-resolves-to-esm`만 뺀다 |
| `node tools/types/check-js.mjs` | `tools/types/tsconfig.check.json`(`allowJs`·`checkJs`·`strict`)으로 `src/headless`·`src/react`·`src/design`·`src/vue` 전부 | 기준선(`checkjs-allow.json`, 파일별 오류 수) 밖 파일의 오류가 0이 아닐 때. 기준선 안 파일의 수가 늘었을 때. 줄면 통과하고 `--update`로 기준선을 낮추라고 알린다. 새 파일과 옮긴 파일은 기준선에 없으므로 오류 0이어야 한다. `src/headless/` 파일이 기준선에 있으면 그것도 실패다(헤드리스 층은 늘 0). 지금 기준선은 비어 있어 네 폴더 모두 오류 0이다. 부분별(코어·DOM·연결 층·생성 부품) 합계도 출력한다 |
| `node tools/types/check-dts.mjs` | 공개 d.ts 다섯(`src/headless/index.d.ts`, `src/headless/core/index.d.ts`, `src/headless/vanilla/index.d.ts`, `src/headless/react/index.d.ts`, 생성물 `src/react/index.d.ts`)을 구현 JS에서 뽑은 선언과 대조. 내보낸 이름, 함수 여부, 인자 수, 구현 타입이 d.ts 타입에 대입되는지를 본다. 명세 63개는 더 본다. 생성 선언(`spec-types.d.ts`)의 명령형 API와 사건 표가 코어 모듈의 JSDoc과 양방향으로 대입되는지, 부위 표(부위 이름 → 기본 태그)와 API 메서드 이름이 실행 값과 같은지다 | 어긋남이 하나라도 있을 때(`dts-allow.json`은 비어 있다). 구현 쪽 타입이 `any`라 견줄 수 없는 값(미검증)이 하나라도 있을 때 |
| `node tools/types/check-emits.mjs` | 코어 모듈의 알림 효과(`{ type: "emit" }`)마다 사건 표와 맞춘 표시(`@satisfies {Emit<<부품>Events, "<사건>">}`)가 있는지. 표시가 있으면 사건 이름과 detail이 표와 맞는지는 `check-js.mjs`가 본다 | 표시 없는 자리가 하나라도 있을 때. 브라우저 사건(`native: true`)은 뺀다 |
| `node tools/types/check-api.mjs` | 코어 모듈의 명령형 API 구현(`api: (send, get) => /** @satisfies {<부품>Api} */ ({ … })`)이 `<부품>Api` 타입과 양방향으로 맞는지. 메서드 인자마다 타입 주석이 있는지, 인자 수가 같은지도 본다 | 표시가 없거나, 인자에 주석이 없거나 `unknown`이거나, 타입이 구현보다 넓거나 좁거나, 구현이 읽지 않는 인자를 타입이 약속할 때 |
| `node tools/types/check-decl.mjs` | `tsconfig.decl.json`(`allowJs`·`emitDeclarationOnly`)으로 JSDoc에서 선언을 뽑아 `.build/decl`에 내고, 공개 d.ts의 내보낸 값마다 「같음」(any 없고 서로 대입됨)·「생성 any」·「다름」으로 견준다. 생성 선언 파일별 `any` 수를 `decl-any-baseline.json`과 견준다 | 생성 선언의 `any`가 파일별로 늘었을 때, 기준선에 없는 파일에 `any`가 있을 때. 줄면 통과하고 `--update`로 낮추라고 알린다. 견줌 판정은 실패로 치지 않는다 |
| `node tools/types/check-any.mjs` | 소비자에게 닿는 cherrie d.ts(`@cherrie-labs/ui/headless`·`@cherrie-labs/ui/react`가 싣는 선언)의 명시 `any`와 해석 실패 | 명시 `any`가 하나라도 있을 때(공개 범위 `any`는 0으로 고정이다. `any-baseline.json`은 비어 있어야 하고 자리를 적으면 실패한다). 해석 실패 하나라도. Vue 묶음은 공개 진입점이 아니라 세지 않는다 |
| `node tools/types/check-consumer.mjs` | `npm pack` 결과를 임시 소비자에 깔고 `tools/types/consumer/`의 대표 코드(`docs.tsx`는 README·`USING.md`·`docs/headless.md`의 import 예와 Dialog 제어 값·Select·Tabs·DataTable 서버 모드·`createComponent`·`apiRef`·`icon`을 옮긴 것이고, 시험 자리에서 만드는 `all.ts`는 꾸러미의 부품 전부를 가져온다. `precise.tsx`는 사건 detail 추론·API 서명·닫힌 prop·`as` 다형성·선택 prop 그대로 넘기기·배열·직접 쓴 명세(`interface`)의 대표 사례이고, `consumer-neg.mjs`가 만드는 `neg.tsx`는 부품 56개마다 없는 prop·오타 사건·없는 부위·없는 메서드, 사건 71개마다 detail 추론과 틀린 detail, 메서드 174개마다 인자 수는 맞고 타입만 틀린 호출을 적은 `@ts-expect-error` 781개와, 소비자가 보는 메서드 서명·사건 detail(필드마다)이 코어 원천의 typedef와 정확히 같은지 보는 단언 `Expect<Equal<…>>` 790개다)를 TypeScript 5.0·5.4·5.9·최신(7.0) × `bundler`·`node16`·`nodenext` × `@types/react` 18·19로 검사. `strict`·`exactOptionalPropertyTypes`·`noUncheckedIndexedAccess`·`skipLibCheck: false`, 5.6 이상은 `noUncheckedSideEffectImports`. `App.vue`는 vue-tsc | 한 경우라도 오류. 대표 코드의 `@ts-expect-error` 반례가 막히지 않으면(타입이 `any`로 샜으면) 그것도 오류다. 선언이 원천보다 넓거나 좁으면 `Expect<Equal<…>>` 단언이 오류다. 알려진 빈틈(`consumer-gaps.json`)은 실패해야 하고, 통과하면 목록에서 빼라고 실패한다 |
| `node tools/types/check-lists.mjs --base origin/<base>` | 예외 목록 다섯(`checkjs-allow.json`·`decl-any-baseline.json`·`any-baseline.json`·`dts-allow.json`·`consumer-gaps.json`)을 base 브랜치의 것과 견줌 | 새 항목이 생기거나 수가 늘었을 때. 목록을 손으로 늘려 게이트를 넘을 수 없다 |

### 명세의 타입

부품의 명령형 API와 사건의 타입은 코어 모듈 한 곳에만 적는다. 부품별 d.ts를 손으로 쓰지 않는다.

1. 코어 모듈(`src/headless/core/<모듈>.js`)에 JSDoc typedef 둘을 적는다. `<부품>Api`는 메서드마다 화살표 속성으로(`{ open: () => void }`), `<부품>Events`는 사건 이름마다 받는 쪽이 보는 detail로 적는다(코어가 `ref()`를 넣은 자리는 연결 층이 요소로 바꾸므로 `Element | null`). 두 typedef에는 내장 타입, DOM 타입, `import("./contract").이름`, 다른 코어 모듈의 `…Api`·`…Events`만 쓴다.
2. 명세의 타입 주석을 `import("./contract").ComponentSpec<<부품>Api, <부품>Events>`로 적는다. `api`는 `api: (send, get) => /** @satisfies {<부품>Api} */ ({ … })` 꼴로 적고 메서드 인자마다 `/** @type {…} */`을 단다(인자 타입을 구현에 따로 적어야 `<부품>Api`를 넓히거나 좁혔을 때 `check-api.mjs`가 잡는다). 배열을 받는 인자는 `readonly` 배열로 적는다. API가 없으면 `NoApi`, 사건이 없으면 `NoEvents`다.
3. 알림 효과마다 `/** @satisfies {import("./contract").Emit<<부품>Events, "<사건>">} */ ({ type: "emit", … })`로 감싼다. `@type` 단언은 표시로 치지 않는다(필수 detail이 빠져도 통과하기 때문이다).
4. `node scripts/gen/build.mjs`를 돌린다. `scripts/gen/spec-types.mjs`가 typedef를 `spec-types.d.ts`로 옮기고, 실행 값에서 부위 표(`spec.parts`의 태그)·옵션 표(`spec.options`)·제어 값 표(`spec.controls`)를 읽어 명세마다 `<이름>Spec` 타입을 만든다. React 연결 층(`src/headless/react/types.d.ts`)과 생성 부품의 선언이 이 타입에서 `on<사건>` prop, 옵션·제어 값 prop, 부위 컴포넌트의 속성을 낸다.
5. 옵션 값이 정해진 글자 몇 개뿐이면 명세의 그 옵션에 `propType: '"line" | "segmented"'`를 적는다. 적지 않은 글자 옵션은 `string`이다.

예외 목록 다섯은 줄어들기만 한다. 공개 d.ts를 생성 선언으로 바꾸는 시점은 `check-decl.mjs`의 그 파일 판정이 모두 「같음」이고 생성 선언의 `any`가 0일 때다. 고친 뒤 목록을 낮추는 순서는 다음과 같다.

1. 고친 파일이 든 검사를 돌린다. 확인: checkJs·생성 선언은 「줄었다」 알림을 내고 통과한다. any 기준·d.ts 대조·소비자 시험은 「사라졌다」「더는 어긋나지 않는다」로 실패한다.
2. checkJs 기준선은 `node tools/types/check-js.mjs --update`로, 생성 선언 기준선은 `node tools/types/check-decl.mjs --update`로 낮춘다. 확인: `checkjs-allow.json`·`decl-any-baseline.json`의 수가 줄거나 항목이 빠진다. 옮기기 PR은 이 단계를 그 PR 안에서 한다.
3. any 기준은 `node tools/types/check-any.mjs --update`로 낮춘다. 확인: `any-baseline.json`의 자리가 빠진다.
4. `dts-allow.json`·`consumer-gaps.json`은 손으로 항목을 지운다. 확인: 같은 검사를 다시 돌려 통과한다.

`--update`는 목록을 늘리지 않는다. 늘어야 할 파일이 있으면 아무것도 고치지 않고 실패한다.

- 진입점 d.ts를 고치면 `check-dts.mjs`와 `check-consumer.mjs`를 함께 돈다. `@cherrie-labs/ui/headless`의 `index.js`에 내보내기를 더하면 `index.d.ts`에도 한 줄을 더한다. 더하지 않으면 `check-dts.mjs`가 「구현이 내보내는데 d.ts에 없다」로 실패한다. 명세에 부위를 더하거나 빼면 `node scripts/gen/build.mjs`로 `spec-types.d.ts`의 부위 표를 다시 만든다.
- 구현의 JSDoc과 공개 d.ts가 함께 읽는 타입은 짝 없는 `types.d.ts`(`src/headless/react/types.d.ts`, `src/headless/vanilla/types.d.ts`, `src/react/types.d.ts`)와 `core/contract.d.ts`에 둔다. `index.d.ts`처럼 같은 이름의 JS가 있는 d.ts는 구현을 검사할 때 빠지므로 JSDoc이 읽을 수 없다.
- 배포 선언은 이 d.ts들을 그대로 옮긴 것이다(`dist/**/*.d.ts`). JSDoc에서 뽑은 선언은 대조에만 쓰고 싣지 않는다. 생성 선언에 남은 `any`(코어·DOM 내부 모듈, Vue)는 `decl-any-baseline.json`이 줄어드는 쪽으로만 잡는다.
- 생성물(`src/react/*.js`·`src/vue/*.js`)의 checkJs 오류는 생성기(`scripts/gen/`)를 고쳐 줄인다. 생성물을 직접 고치면 `test-built-fresh`가 실패한다.
- 결과 파일은 `tools/types/.build/`에 쌓이고 저장소에 넣지 않는다.
- `node tools/types/seed-lists.mjs`는 예외 목록 넷(`checkjs-allow.json`·`decl-any-baseline.json`·`any-baseline.json`·`dts-allow.json`)을 지금 코드에서 다시 뽑는다. 목록을 처음 들이는 PR에서만 쓴다. 다른 PR에서 쓰면 늘어난 목록을 `check-lists.mjs --base`가 막는다. `dts-allow.json`에는 생성 d.ts의 「구현 타입이 맞지 않는다」만 넣고, 이름·인자 수가 어긋나면 넣지 않고 실패한다.
