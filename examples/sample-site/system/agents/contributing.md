# 고치는 법

Armatura 저장소를 고치는 순서와 저장소 지도, 변형·확장하는 법이다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/contributing.html>
- 원천: <https://yjun1806.github.io/armatura/docs/maintaining.md>, <https://yjun1806.github.io/armatura/docs/repository.md>, <https://yjun1806.github.io/armatura/docs/extending.md>. 이 파일은 `examples/sample-site/system/build.py`(`agents.py`)가 원천에서 만든다. 손으로 고치지 않는다.
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## `docs/maintaining.md`

이 저장소를 고칠 때 따르는 순서다. 개인 용도로 만든 저장소라 이슈·PR 같은 기여는 받지 않는다. 이 저장소가 Armatura의 원본이다. [문서 사이트](https://yjun1806.github.io/armatura/examples/sample-site/system/)는 GitHub Pages가 `main`의 파일을 그대로 내보낸 화면이라, `main`에 병합하면 문서 사이트도 함께 바뀐다. 따로 맞출 사본은 없다.

### 바꾼 뒤 할 일

1. 바꾼 원본에 따라 만든 파일을 다시 만든다.
   - `tokens.json`을 바꿨으면 `python3 scripts/build_tokens.py`로 `tokens.css`를 다시 만든다.
   - `src/`를 바꿨으면 `python3 scripts/build_bundle.py`로 `components/bundle.css`·`bundle.js`를 다시 만든다. 이 두 파일은 직접 고치지 않는다.
   - JS를 바꿨으면 `python3 scripts/check_js_syntax.py`로 `var`가 없는지 본다(ES2022 문법). 있으면 종료 코드가 1이다.
   - 합본이나 규칙 문서를 바꿨으면 `python3 scripts/build_dist.py`로 `dist/`(합본·컴포넌트 목록·규칙 요약 파일)를 다시 만든다.
   - 문서 사이트가 읽는 원천(`docs/`·`USING.md`·`patterns.md`·`copy.md`·`CHANGELOG.md`·`tokens.json`·`components/`)을 바꿨으면 `python3 examples/sample-site/system/build.py`로 문서 사이트의 데이터 파일(`assets/data.js` 등)을 다시 만든다.
2. 검사하고, 화면이 바뀌었으면 찍어 본다.
   - `python3 scripts/check_contrast.py`로 두 테마의 대비를 잰다. 미달이 있으면 종료 코드가 1이다.
   - 화면을 바꿨으면 `node tools/capture/capture.mjs`(처음 한 번 `npm ci --prefix tools/capture`)로 모든 미리보기를 밝음·어두움 × 1200·390px로 찍어 검사한다. 실패가 있으면 종료 코드가 1이고, 결과는 `out/capture/<시각>/index.html`에서 본다. 지난 결과와 견주려면 `--compare <이전 폴더>`.
   - 화면을 바꿨으면 `examples/sample-site/index.html`(문서 사이트 개요로 넘어간다)을 열고 위 막대 「샘플」의 사이트에서 컴포넌트끼리 맞물린 화면을 본다. 점검 순서는 `examples/sample-site/README.md`와 샘플 쪽 끝에 있다.
   - 미리보기가 바뀌었거나 컴포넌트를 더했으면 `node tools/capture/thumbs.mjs --only <이름,…>`(전체는 인자 없이)로 목록 카드 썸네일을 다시 찍고 `python3 scripts/build_bundle.py`로 목록 카드를 다시 만든다.
3. 커밋하고 PR을 연다. `main`은 보호돼 있어 PR을 스쿼시 병합해야 들어간다. 병합하면 `release` 워크플로가 판 태그와 릴리스를 만들고, 판을 찍은 사본으로 문서 사이트를 다시 내보낸다(아래 「판과 릴리스」).

### 변경 기록과 따라잡기

바뀐 내용은 `CHANGELOG.md`의 오늘 날짜 절(`## 2026-12-08` 꼴)에 적는다. 맨 위 절이 오늘 날짜가 아니면 그 위에 새 날짜 절을 연다. 기본값이 바뀌어 복사해 간 제품이 고쳐야 하는 것이 있으면, 그 항목을 그 날짜 절의 「복사해 간 제품이 고칠 것」에 쓴다. 판마다의 변경 목록(병합된 PR 제목과 링크)은 GitHub 릴리스가 따로 쌓는다.

가져갈 때 판(`v0.1.12` 꼴)과 `CHANGELOG.md` 맨 위 절의 날짜를 제품 쪽에 적는다. 다음에는 그 판 뒤의 릴리스와 그 날짜 절부터 위로 읽어 따라잡는다. 가져간 날 절도 다시 읽는 것은 가져간 뒤 같은 날에 더한 항목이 있을 수 있어서다.

### 판과 릴리스

판은 `v<주>.<부>.<N>`이다. 주·부 판은 저장소 루트 `VERSION` 파일(`0.1`)이 정하고, N은 사람이 정하지 않는다. `main`에 PR 하나가 병합되면 `.github/workflows/release.yml`이 돈다. 이 워크플로가 같은 주·부 판의 태그(`v0.1.*`) 가운데 가장 큰 N에 1을 더해(태그가 없으면 0) 그 커밋에 태그를 달고 GitHub 릴리스를 만든다. 릴리스 본문은 GitHub가 지난 판 뒤 병합된 PR 제목과 링크로 채우고(`--generate-notes`), 판 머리를 찍은 `armatura.css`·`armatura.js`를 첨부한다. 목록은 <https://github.com/yjun1806/armatura/releases>.

- **판을 올리지 않는다.** N은 병합마다 저절로 오른다. 태그를 손으로 달거나 지우지 않는다.
- **주·부 판 바꾸기:** 호환이 깨지는 큰 묶음을 낼 때 `VERSION`을 `0.2`로 바꾸는 PR을 병합한다. 그 병합 커밋이 `v0.2.0`이 되고 N은 0부터 다시 센다.
- **판을 커밋하지 않는다.** 저장소의 `dist/`·문서 사이트·`llms.txt`에는 판 자리표시만 있다. 배포 작업이 올릴 사본에서만 `python3 scripts/versioning.py stamp`로 판을 찍는다. 판 올림 커밋을 보호된 `main`에 밀어 넣을 수 없고, 판마다 파일이 바뀌면 만든 파일 검사(`test-built-fresh`)가 깨지기 때문이다. 로컬에서 연 문서 사이트(`file://`)에는 위 막대 판 표기가 없다.
- **다시 실행해도 같은 판:** 이미 판 태그가 있는 커밋이면 그 태그를 다시 쓰고, 릴리스가 있으면 건너뛴다. 사이트를 다시 올리려면 Actions 탭에서 `release`를 손으로 돌린다(`workflow_dispatch`).
- **몰린 병합:** 워크플로는 한 번에 하나만 돈다. 대기가 둘 넘게 쌓이면 GitHub가 가운데 대기를 지운다. 그 커밋은 태그 없이 다음 판 릴리스 노트에 함께 실린다.
- **시험:** `python3 scripts/test_versioning.py`가 판 셈을 임시 git 저장소에서(태그 0개, `v0.1.0`~`2`, 같은 커밋 재실행, `0.2`로 바꿈), 판 찍기를 이 저장소 파일의 복사본에서 시험한다. 워크플로 문법은 `actionlint .github/workflows/release.yml`.

## `docs/repository.md`

저장소의 폴더와 파일이 무엇인지, 무엇을 손으로 고치지 않는지 적는다.

### 저장소 지도

| 자리 | 무엇 |
| --- | --- |
| `tokens.json` → `tokens.css` | 토큰 원본과 만들어진 CSS 변수 |
| `themes/` | 견본 테마 세 벌의 원천 `themes.json`과 덮어쓰기 CSS(`<id>.css`, `tokens.css` 다음에 불러온다) |
| `src/css`·`src/js` | 컴포넌트 원본. 컴포넌트마다 한 파일이고, `build_bundle.py`가 이 파일들을 묶어 `components/bundle.*`를 만든다 |
| `components/` | 컴포넌트별 문서·미리보기와 합본 `bundle.css`·`bundle.js` |
| `dist/` | 한 파일 합본과 컴포넌트 목록 `components.json`, 가져다 쓰는 프로젝트에 두는 규칙 요약 파일 `AGENTS.armatura.md` |
| `patterns.md`·`copy.md` | 반복 문제의 해법, 표준 문구 |
| `docs/brand/` | Armatura 상징 SVG·PNG와 쓰는 법(`docs/brand/README.md`) |
| `docs/layout.md`·`examples/layouts/` | 배치 구조(원시 블록 다섯, 쌓임 설계, 옮기기 단계)와 영역 틀·폭 선 조립 예시 아홉 개 |
| `scripts/` | 만들기와 검사(아래) |
| `docs/principles.md`·`docs/foundations/` | 원칙과 기초 규칙. 문서 사이트 「원칙」·「기초」 쪽의 글이다 |
| `docs/platform.md`·`docs/extending.md`·`docs/decisions.md` | 브라우저 기능과 스크립트 행동, 바꾸고 더하는 법, 사용자 결정으로 정한 예외의 이유 |
| `ROADMAP.md`·`docs/maintaining.md` | 앞으로 할 일, 고친 뒤 다시 만들고 검사하는 순서 |
| `VERSION`·`.github/workflows/release.yml`·`scripts/versioning.py` | 주·부 판(`0.1`), PR이 병합될 때마다 판 태그·릴리스를 만들고 판을 찍은 사본을 Pages에 올리는 워크플로, 그 워크플로가 부르는 판 셈·판 찍기(`docs/maintaining.md` 「판과 릴리스」) |

```bash
python3 scripts/build_tokens.py     # tokens.json → tokens.css, themes/themes.json → themes/*.css
python3 scripts/build_bundle.py     # src → components/bundle.*, 전체 목록
python3 scripts/build_dist.py       # dist/ 합본과 규칙 요약 파일
python3 scripts/build_rules.py --check   # dist/AGENTS.armatura.md 가 docs/·USING.md 와 맞는지
python3 scripts/check_contrast.py   # 글자·바탕 대비 검사
python3 scripts/brand.py "#E64885"  # 대표색 하나로 brand 열 단계 만들기
python3 scripts/test_versioning.py # 판 셈(임시 git 저장소)과 판 찍기 시험
```

만든 파일(`tokens.css` · `components/bundle.*` · `components/Catalog/preview.html` · `dist/` · `examples/sample-site/system/assets/data.js`·`component-docs.js`, README 의 `count:` 표식 안 숫자)은 손으로 고치지 않는다. 브랜치를 합칠 때 이 파일들이 충돌하면 원본(`src/` · `components/*/README.md`·`preview.html` · `tokens.json`)만 풀고, main 위에서 위 명령과 `python3 examples/sample-site/system/build.py`를 다시 돌려 만든다.

### 컴포넌트 폴더

- 컴포넌트마다 `components/<이름>/README.md`(언제 쓰나·마크업·하지 말 것)와 `preview.html`(그대로 옮겨 쓰는 예시)이 있다.

각 컴포넌트의 마크업은 `components/<이름>/preview.html`이 보여 주고(브라우저로 바로 열어도 된다. 파일로 열면 `components/standalone.js`가 `tokens.css`·`bundle.*`를 불러온다), 언제 쓰고 무엇을 넘기는지는 같은 폴더의 `README.md`가 말한다. 반복 문제의 해법은 `patterns.md`, 표준 문구는 `copy.md`, 다른 프로젝트·아티팩트에서 가져다 쓰는 법은 `USING.md`에 있다.

## `docs/extending.md`

브랜드 색·글꼴·모양을 바꾸고 테마·변형·컴포넌트·토큰을 더하는 법이다.

### 변형하고 확장하는 법

- **브랜드 색 바꾸기:** `brand-50`~`brand-900` 열 단계만 갈아 끼운다(`python3 scripts/brand.py "#대표색"`). `key`·`key-solid`·`key-text` 같은 의미 토큰은 이 단계를 가리키는 별칭이라 그대로 따라온다. 대표색이 `brand-400`이 되고, 세 조건을 지킨다: `brand-400`이 `neutral-950` 위 4.5:1 이상, `brand-500`이 흰 글자와 4.5:1 이상, `brand-600`이 흰 바탕 위 4.5:1 이상. 대표색의 색상각은 `danger`와 30도 이상 떨어져야 한다. 더 가까우면 `brand.py`가 값을 쓰지 않고 종료 코드 1로 멈춘다(「색 — 두 층」). 주 단추를 브랜드 색으로 칠하려면 `accent` 묶음을 `brand-*`로 다시 가리킨다.
- **글꼴 바꾸기:** `type.families`의 `sans`(본문·표지)·`display`(제목·큰 숫자)·`mono`(코드) 세 줄만 바꾼다. 스타일 이름(`heading-1`, `body` …)은 그대로 둔다. 화면에서 쓰는 클래스는 `ui-type-heading-1`, `ui-type-body`처럼 `ui-type-` 접두가 붙는다.
- **모양 바꾸기:** 모서리를 더 둥글게, 그림자를 더 깊게 하려면 `radius-*`·`shadow-*` 값을 바꾼다. 컴포넌트 CSS는 손대지 않아도 따라온다.
- **견본 테마에서 시작하기:** `themes/<id>.css`(먹·숲·자두)를 `tokens.css` 바로 다음에 불러오면 브랜드 색·글꼴·모서리·그림자가 한꺼번에 바뀐다. 한 파일 합본 `dist/armatura.css`를 쓰면 테마를 그 뒤에 불러온다. 합본의 토큰이 층 밖 맨 위에 있어 앞에 둔 테마는 지기 때문이다. 합본을 `<style>`에 통째로 넣는 아티팩트는 테마를 별도 `<style>`로 두고 `@import`를 그 맨 위에 둔다(`themes/README.md` 「쓰는 법」). 내 테마는 `themes/themes.json`에 대표색 하나와 글꼴·모서리·그림자 값을 적고 `python3 scripts/build_tokens.py`로 만든다. 이 네 묶음 밖의 토큰(의미 토큰·간격·밀도)을 적으면 `build_themes.py`가 멈추고, `check_contrast.py`가 견본 테마마다 두 테마 × 프리셋 대비와 키·위험 색상각을 다시 잰다.
- **테마 더하기:** 새 테마는 의미 토큰만 다시 정의하는 블록 하나다. 원시 팔레트는 건드리지 않는다.

  ```css
  [data-theme="ocean"] {
    --bg: var(--neutral-50);
    --accent: oklch(55% 0.13 200);
    --accent-text: oklch(48% 0.12 200);
    --focus-ring: oklch(60% 0.13 200);
  }
  ```
- **변형 더하기:** 기존 컴포넌트에 `ui-<이름>--<새 변형>` 클래스를 제품 층에 더한다. 컴포넌트가 내부 변수(`--_h`, `--_soft`, `--_ink` 같은 `--_` 접두)로 짜인 곳은 그 변수만 바꾸면 된다.

  ```css
  @layer product {
    .ui-btn--brand-outline { background: transparent; color: var(--accent-text); border-color: var(--accent); }
    .ui-badge--neutral-strong { --_soft: var(--text); --_ink: var(--bg); --_dot: var(--bg); }
  }
  ```
- **새 컴포넌트 만들기:** 이름은 `ui-<이름>`, 부분은 `__<부분>`, 변형은 `--<변형>`이다. 값은 의미 토큰에서만 가져오고, 상태는 클래스가 아니라 `aria-*`·`data-*`·`:disabled`로 건다. 포커스는 아래 「상태 표시」의 링을 그대로 쓴다.
- **토큰 더하기:** 새 의미 토큰이 필요하면 쓰임 이름으로 짓고(`sidebar-bg`, `chart-grid`), 값은 원시 팔레트의 별칭으로 둔다. 화면 코드가 원시 팔레트(`neutral-*`, `brand-*`)를 직접 쓰게 하지 않는다.
