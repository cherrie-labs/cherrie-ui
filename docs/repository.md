# 저장소 지도

저장소의 폴더와 파일이 무엇인지, 무엇을 손으로 고치지 않는지 적는다.

## 저장소 지도

| 자리 | 무엇 |
| --- | --- |
| `tokens.json` → `tokens.css` | 토큰 원본과 만들어진 CSS 변수 |
| `themes/` | 견본 테마 세 벌의 원천 `themes.json`과 덮어쓰기 CSS(`<id>.css`, `tokens.css` 다음에 불러온다) |
| `src/css` | 부품 CSS 원본. 부품마다 한 파일이고, `build_bundle.py`가 이 파일들을 묶어 `components/bundle.css`를 만든다 |
| `src/js` | 디자인 층 스크립트 11개. 전역 `Cherrie`(`00-core.js`), 아이콘(`01-icons.js`), 서식(`02-format.js`)과 그리기 여덟 개(`chart.js`·`chat.js`·`code-block.js`·`datatable-draw.js`·`diagram-render.js`·`example.js`·`markdown.js`·`mermaid.js`)다. 부품의 행동(열기·키보드·초점)은 여기 없고 `src/headless`가 맡는다 |
| `src/classic` | 스크립트 태그 묶음의 실행 조각 원천 `runtime.js`. 바닐라 연결 층, DOM 효과, 디자인 꾸밈을 이어 `h-runtime.js`가 된다. `scripts/build_classic.mjs`가 코어 모듈마다 만든 조각(`h-<모듈>.js`)과 시작 조각(`h-start.js`)과 함께 `scripts/js_sources.py`가 정한 차례로 `dist/parts/js/`에 실린다. 전체 묶음(`components/bundle.js`·`dist/cherrie.js`)에는 같은 모듈을 IIFE 하나로 묶은 통째 조각(`h-headless.js`)이 실린다 |
| `src/headless` | 0.2 헤드리스 원본. `core/`는 DOM을 모르는 상태 기계와 속성 묶음(부품마다 한 파일), `dom/`은 효과 실행기, `vanilla/`는 바닐라 연결 층, `react/`·`vue/`는 React·Vue 연결 층(부위 컴포넌트 공장. 공통 일은 `dom/instance.js`). 계약은 `src/headless/CONTRACT.md` |
| `src/partmap` | 부위 대응표 원천. 헤드리스 부품마다 JSON 하나에 부위 → 클래스·변형·기본 prop·아이콘을 적는다. 꼴은 `src/partmap/README.md` |
| `src/design` | 디자인 묶음. `decorate.js`(손으로 씀)가 대응표로 클래스·아이콘을 단다. `describe.js`(손으로 씀)는 부품별 클래스 표로 같은 일을 하는 공용 부분이고 생성 React 부품이 쓴다. `partmap.js`·`icons.js`·`classes/<이름>.js`(부품별 클래스 표)는 생성물 |
| `src/react`·`src/vue` | 스타일 입힌 React 부품(넷)·Vue 부품(시범: Dialog). 생성물이라 고치지 않는다. 원천은 대응표와 `scripts/gen/` 틀 |
| `scripts/gen` | 생성기. `model.mjs`(대응표 + 코어 명세 → 부품 모형), 프레임워크마다 틀 하나(`react.mjs`·`vue.mjs`), `build.mjs`(전부 쓰기) |
| `tools/headless` | 헤드리스 시험과 미리보기 서버. `node tools/headless/test-core.mjs`(코어 단위), `node tools/headless/test-browser.mjs`(옛 미리보기·경계 장면 쪽 `edge.html`과 동작·캡처 비교), `node tools/headless/serve.mjs`(미리보기에 지금 묶음을 끼운 쪽을 내는 서버), `node tools/headless/test-partmap.mjs`(대응표와 CSS·코어 맞춤). 장면은 `scenarios.mjs`. 견줄 옛 쪽은 작업 트리가 아니라 `legacy.json`이 적은 태그의 파일이다(`legacy.mjs`가 git 폴더 안에 풀어 `/legacy/` 주소로 낸다) |
| `tools/react/` | React·Vue 시범 쪽과 시험(`node tools/react/test-react.mjs`, 서버 `serve.mjs`, 묶기 `build.mjs`). 개발 의존(React 19, Tailwind CLI, Vue, esbuild)은 이 폴더 안에만, React 18은 `r18/`에 둔다 |
| `components/` | 컴포넌트별 문서·미리보기와 합본 `bundle.css`·`bundle.js` |
| `dist/` | 한 파일 합본과 압축판(`cherrie.min.*`), 부품별 압축 파일 `parts/`와 묶음 주소 자료 `parts.json`, 컴포넌트 목록 `components.json`, 가져다 쓰는 프로젝트에 두는 규칙 요약 파일 `AGENTS.cherrie.md`, Tailwind v4 연결 파일 `tailwind.css`. 파일과 크기는 `dist/README.md` |
| `tools/tailwind-check/` | Tailwind v4 와 함께 쓰는 약속을 실제 빌드로 확인하는 도구(층 순서, 별칭 변형, preflight 견주기). 개발 의존은 이 폴더 안에만 둔다 |
| `tools/types/` | 타입 게이트(패키지 해석, checkJs 허용 목록, d.ts ↔ 구현 대조, 공개 타입 `any`, 소비자 시험)와 예외 목록 넷. TypeScript 여러 판·attw·publint·vue-tsc 같은 개발 의존은 이 폴더 안에만 둔다(`docs/maintaining.md` 「타입 게이트」) |
| `types/` | 패키지에 싣는 타입 자리. 값이 없는 진입점(`@cherrie-labs/ui/css` 등)의 `side-effect.d.ts` |
| `patterns.md`·`copy.md` | 반복 문제의 해법, 표준 문구 |
| `docs/brand/` | Cherrie 상징 SVG·PNG와 쓰는 법(`docs/brand/README.md`) |
| `docs/layout.md`·`examples/layouts/` | 배치 구조(원시 블록 다섯, 쌓임 설계, 옮기기 단계)와 영역 틀·폭 선 조립 예시 아홉 개 |
| `scripts/` | 만들기와 검사(아래). `build_classic.mjs`(코어에서 스크립트 태그 묶음의 조각을 만든다. esbuild 필요)와 `js_sources.py`(묶음에 싣는 스크립트와 차례)는 `build_bundle.py`·`build_dist.py`가 부른다 |
| `package.json`·`bin/`·`cli/` | npm 패키지 `@cherrie-labs/ui`의 꼴과 CLI `cherrie`(`init`·`add`·`update`·`migrate`·`docs`), CLI 시험 `cli/test/`(`docs/maintaining.md` 「npm 패키지와 CLI」) |
| `.github/workflows/check.yml` | PR·push 검사(`docs/maintaining.md` 「PR 검사」) |
| `docs/principles.md`·`docs/foundations/` | 원칙과 기초 규칙. 문서 사이트 「원칙」·「기초」 쪽의 글이다 |
| `docs/platform.md`·`docs/extending.md`·`docs/decisions.md` | 브라우저 기능과 스크립트 행동, 바꾸고 더하는 법, 사용자 결정으로 정한 예외의 이유 |
| `ROADMAP.md`·`docs/maintaining.md` | 앞으로 할 일, 고친 뒤 다시 만들고 검사하는 순서 |
| `VERSION`·`.github/workflows/release.yml`·`scripts/versioning.py` | 주·부 판(`0.1`), PR이 병합될 때마다 판 태그·릴리스를 만들고 판을 찍은 사본을 Pages에 올리는 워크플로, 그 워크플로가 부르는 판 셈·판 찍기(`docs/maintaining.md` 「판과 릴리스」) |

```bash
python3 scripts/build_tokens.py     # tokens.json → tokens.css, themes/themes.json → themes/*.css
python3 scripts/build_bundle.py     # src → components/bundle.*, 전체 목록(헤드리스 조각을 만드는 scripts/build_classic.mjs 를 부른다. esbuild: npm ci --prefix tools/capture)
python3 scripts/build_tailwind.py   # tokens.json → dist/tailwind.css (Tailwind v4 @theme inline + 상태 별칭 변형, --check 는 맞는지만)
python3 scripts/build_dist.py       # dist/ 합본·압축판·부품별 압축 파일과 규칙 요약 파일(esbuild: npm ci --prefix tools/capture)
python3 scripts/parts.py Button,Dialog --tag v0.1.12   # 고른 부품의 jsDelivr 묶음 주소 두 줄
python3 scripts/build_rules.py --check   # dist/AGENTS.cherrie.md 가 docs/·USING.md 와 맞는지
python3 scripts/check_contrast.py   # 글자·바탕 대비 검사
python3 scripts/brand.py "#E64885"  # 대표색 하나로 brand 열 단계 만들기
python3 scripts/test_versioning.py # 판 셈(임시 git 저장소)과 판 찍기 시험
python3 scripts/test_build_tailwind.py   # tailwind.css 생성기: 값을 복사하지 않고 var() 로 잇는지, 이름 겹침, 상태 변형
python3 scripts/test_install.py    # 설치 명령(install.sh)이 parts.py 와 같은 파일을 같은 차례로 잇는지, add·remove·update 기록
```

만든 파일(`tokens.css` · `components/bundle.*` · `components/Catalog/preview.html` · `dist/`(`dist/README.md` 빼고) · `examples/sample-site/system/assets/data.js`·`component-docs.js`, README 의 `count:` 표식 안 숫자)은 손으로 고치지 않는다. 브랜치를 합칠 때 이 파일들이 충돌하면 원본(`src/` · `components/*/README.md`·`preview.html` · `tokens.json`)만 풀고, main 위에서 위 명령과 `python3 examples/sample-site/system/build.py`를 다시 돌려 만든다.

## 컴포넌트 폴더

- 컴포넌트마다 `components/<이름>/README.md`(언제 쓰나·마크업·하지 말 것)와 `preview.html`(그대로 옮겨 쓰는 예시)이 있다.

각 컴포넌트의 마크업은 `components/<이름>/preview.html`이 보여 주고(브라우저로 바로 열어도 된다. 파일로 열면 `components/standalone.js`가 `tokens.css`·`bundle.*`를 불러온다), 언제 쓰고 무엇을 넘기는지는 같은 폴더의 `README.md`가 말한다. 반복 문제의 해법은 `patterns.md`, 표준 문구는 `copy.md`, 다른 프로젝트·아티팩트에서 가져다 쓰는 법은 `USING.md`에 있다.
