# dist

가져다 쓰는 파일이다. 쓰는 부품만 받으면 Button 하나는 받는 크기가 약 11KB(brotli)이고, 전체 압축판은 194KB다. 이 폴더의 파일은 모두 빌드가 만든다. 손으로 고치지 않는다.

| 파일 | 무엇 |
| --- | --- |
| `parts/` | 부품별 압축 파일 297개. `tokens.min.css`, `css/<원천>.min.css`(원천 `src/css` 파일마다, `@layer cherrie` 블록), `js/<원천>.min.js`(`src/js`의 디자인 층 스크립트 11개와 헤드리스 조각 67개 `h-<모듈>.min.js`), `icons/<이름>.min.js`(아이콘마다 세 굵기) |
| `parts.txt` | CLI와 `install.sh`가 읽는 `parts.json` 요약. 한 줄에 한 항목, 칸은 탭이다 |
| `parts.json` | 묶음 주소를 만드는 자료. 파일 차례(`order`), 늘 드는 파일(`always`), 파일마다 brotli 크기(`size`), 부품마다 쓰는 파일(`components`) |
| `cherrie.min.css`·`cherrie.min.js` | 전체 압축판. 주석과 빈칸을 걷어 낸 합본이다 |
| `cherrie.css`·`cherrie.js` | 전체 원본. 주석이 있는 합본이다 |
| `components.json` | 부품마다 쓰는 CSS 원천·스크립트·아이콘 |
| `AGENTS.cherrie.md` | 규칙 요약. CLI가 제품의 `cherrie/AGENTS.cherrie.md`로 넣는다 |
| `tailwind.css` | Tailwind v4 연결 파일. `@theme inline`으로 토큰을 `bg-surface` 같은 유틸리티에 잇고, 상태 별칭 변형 `cherrie-open:`을 정의한다. `scripts/build_tailwind.py`가 만든다. 쓰는 법은 `docs/tailwind.md` |

## CLI로 받기

CLI(`npx @cherrie-labs/ui`)가 고른 부품의 파일만 받아 제품 폴더 `cherrie/`에 두 파일(`cherrie.css`·`cherrie.js`)로 잇는다. Node 18 이상이 있어야 한다.

```bash
npx @cherrie-labs/ui add Button Dialog
```

받는 파일과 차례는 아래 묶음 주소와 같다. `--min`이면 `parts/`의 압축 파일을 그대로 잇는다. 기본(원본)은 같은 차례의 `tokens.css`와 `src/css/` 파일을 `@layer cherrie` 하나로 감싸고, `src/js/` 파일을 잇는다. 헤드리스 조각(`h-*.js`)은 빌드가 코어에서 만든 파일이라 `src/js/`에 원본이 없다. 그래서 원본 모드에서도 `parts/js/h-*.min.js`를 이어 붙인다. 아이콘은 두 경우 모두 `parts/icons/`와 아이콘 실행 파일 `parts/js/01-icons.min.js`를 쓴다(원본 `src/js/01-icons.js`는 아이콘 전부를 품고 있다). 파일은 판 태그의 jsDelivr 주소(`https://cdn.jsdelivr.net/gh/cherrie-labs/cherrie-ui@v0.2.<N>/…`)에서 받는다. CLI는 이 폴더의 `AGENTS.cherrie.md`를 제품의 `cherrie/AGENTS.cherrie.md`로 함께 넣는다.

저장소 루트의 `install.sh`는 Node 없이 curl과 sh만으로 CLI와 같은 일을 한다. 기본 폴더는 `cherrie/`이고, `cherrie.css`·`cherrie.js`·`cherrie.json`·`AGENTS.cherrie.md`를 CLI와 같은 이름으로 넣는다. 0.1이 남긴 기록(`armatura/armatura.json`)이 있으면 `add`·`remove`는 거절하고 안내한다. 그 폴더는 `sh install.sh update --from-armatura`로 옮긴다. 이 명령은 `armatura.json`의 부품 목록으로 `cherrie/`에 새로 받고, 옛 네 파일(`armatura.css`·`armatura.js`·`armatura.json`·`AGENTS.armatura.md`)에 `.bak`을 붙여 남긴다. `npx @cherrie-labs/ui update --from-armatura`와 같은 동작이다.

## 묶음 주소

부품 상세 쪽의 「이 부품만 불러오기」와 시작하기 쪽의 「쓰는 부품만 불러오기」가 jsDelivr 묶음 주소를 만든다. 고른 부품이 쓰는 `parts/` 파일을 차례대로 쉼표로 이은 주소 하나를 jsDelivr가 한 파일로 이어 보낸다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/tokens.min.css,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/00-base.min.css,…,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/00-core.min.js,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/icons/plus.min.js,…,gh/cherrie-labs/cherrie-ui@v0.2.<N>/dist/parts/js/01-icons.min.js"></script>
```

차례는 셋을 지킨다.

1. CSS는 `tokens.min.css`가 맨 앞이고, 나머지는 원천 파일 이름 차례다. 합본과 같은 차례라 캐스케이드가 같다. `00-base`·`icon`·`zz-reduced-motion`은 늘 든다.
2. JS는 `js/00-core.min.js`, 아이콘 자료 `icons/…`, 아이콘 실행 `js/01-icons.min.js`, 나머지 디자인 층 스크립트 `js/…`, 실행 조각 `js/h-runtime.min.js`, 그 부품이 쓰는 코어 조각 `js/h-<모듈>.min.js`(의존하는 조각이 먼저), 시작 조각 `js/h-start.min.js` 순이다. 아이콘 자료가 실행 파일보다 먼저 와야 `defer`로 불러도 아이콘이 빠지지 않는다. 조각은 서로를 전역 `Cherrie`의 등록부로 읽으므로 실행 조각이 코어 조각 앞에 오고, 시작 조각이 맨 뒤에서 등록된 부품을 문서에 붙인다.
3. 한 주소가 8,000자를 넘으면 차례를 지킨 채 다음 주소로 나눈다. jsDelivr는 8,192자 안팎에서 414를 돌려준다. CSS와 JS를 한 주소에 섞으면 400이다(2026-12-08 확인).

묶음에 드는 아이콘은 고른 부품의 미리보기에 나온 것뿐이다(`parts.json`의 `components.<이름>.icons`). 제품이 다른 아이콘을 쓰면 `icons/<이름>.min.js`를 2번 차례대로 더한다. 시작하기 쪽의 「더 쓸 아이콘」 칸과 `python3 scripts/parts.py <부품> --icons <이름,…>`가 이를 해 준다. 더하지 않은 아이콘은 빈 `<i>`로 남고, 아이콘 실행 파일이 콘솔에 경고(`Cherrie: 없는 아이콘 <이름> — … icons/<이름>.min.js 를 더한다`)를 남긴다.

판이 없는 문서 사이트(로컬 사본)는 묶음 주소 대신 Pages의 전체 압축판 주소를 보인다. 같은 규칙을 파이썬(`scripts/parts.py`)과 문서 사이트(`examples/sample-site/system/assets/parts-url.js`)가 함께 쓴다.

## 크기

2026-12-11 기준이다. KB는 1,024바이트이고, gzip은 9, brotli는 품질 11로 잰 바이트다. jsDelivr가 실제로 보내는 압축은 이 값과 조금 다를 수 있다.

| 파일 | 원본 | 압축판 | 줄어든 비율 |
| --- | --- | --- | --- |
| CSS | 589.8KB | 392.4KB | 33% |
| CSS gzip | 126.1KB | 55.0KB | 56% |
| CSS brotli | 92.6KB | 42.4KB | 54% |
| JS | 1,120.5KB | 639.7KB | 43% |
| JS gzip | 276.3KB | 188.6KB | 32% |
| JS brotli | 210.7KB | 151.5KB | 28% |

압축판은 원본에서 CSS의 197.3KB, JS의 480.8KB를 덜어 낸다. gzip·brotli로 잰 줄어든 비율은 CSS가 JS보다 크다. JS는 아이콘 SVG 경로가 압축판에도 그대로 남아서로 보인다(추정). `parts/js/`의 파일 크기를 합치면 헤드리스 조각 67개가 415.9KB(그중 실행 조각 `h-runtime.min.js` 66.3KB)이고, 디자인 층 스크립트 11개가 124.9KB다. JS 압축은 esbuild로 줄인 뒤 terser로 지역 이름을 한 번 더 줄인다. 원본 바이트는 거의 그대로지만, 같은 짧은 이름이 되풀이되어 전체 압축판 gzip이 12.1KB 더 작다. 전체 묶음(`cherrie.js`·`cherrie.min.js`)은 조각 67개를 잇지 않고 같은 코어를 IIFE 하나(`h-headless.js`)로 묶어 싣는다. 조각마다 붙는 등록부 읽기와 껍데기가 빠져, 조각을 이을 때보다 압축판 gzip이 7.2KB 작다(terser 전에 잰 값). 묶음 주소는 쓰는 아이콘만 담아 아이콘 몫을 줄인다.

| 묶음 | CSS(이어 붙인 크기·brotli) | JS(이어 붙인 크기·brotli) | 전체 압축판 brotli 대비 |
| --- | --- | --- | --- |
| Button | 57.8KB · 6.8KB | 9.1KB · 3.1KB | 5% |
| Select | 79.0KB · 9.3KB | 105.0KB · 30.2KB | 20% |
| Dialog | 72.3KB · 8.8KB | 85.3KB · 24.9KB | 17% |
| DataTable | 134.0KB · 15.8KB | 158.1KB · 43.6KB | 31% |
| Table 템플릿 | 201.7KB · 23.3KB | 228.1KB · 61.6KB | 44% |

묶음의 brotli는 이어 붙인 글을 한 번에 압축한 값이다. 문서 사이트가 보이는 「받는 크기」는 파일마다 따로 잰 값의 합이라 이보다 크게 잡힌다(위 다섯에서 10~29%). 행동이 있는 부품의 JS에는 실행 조각 `h-runtime.min.js`(66.3KB)가 늘 든다. Button은 행동 스크립트가 없어 들지 않는다. 묶음의 CSS 가운데 약 51.2KB는 늘 드는 토큰과 기본 CSS(`tokens.min.css`, `00-base`, `icon`, `zz-reduced-motion`)다.

## 압축판과 같게 그려지는지

`node tools/capture/test-parts.mjs`가 부품 14개와 템플릿 2개의 미리보기를 원본 합본(`tokens.css`와 `components/bundle.*`)으로 먼저 그린다. 같은 미리보기를 전체 압축판, 그 부품의 묶음만, `install.sh`로 그 부품만 원본으로 받은 두 파일로 다시 그려 원본 합본의 그림과 화소를 견준다. 1200px 밝음·어두움과 390px 밝음 세 조건이므로 16 × 3 × 3으로 144장이고, 한 화소라도 다르거나 빈 `<i>` 아이콘이 남거나 콘솔 오류가 원본보다 많으면 실패한다. 시연용 조작부(`<!-- pv-demo -->`)는 다른 부품을 빌려 써 의존에 넣지 않으므로, 네 그림 모두에서 걷어 내고 견준다.
