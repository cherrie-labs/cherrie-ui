# dist

가져다 쓰는 파일이다. 쓰는 부품만 받으면 Button 하나는 받는 크기가 10KB 안팎(brotli)이고, 전체 압축판은 158KB다. 이 폴더의 파일은 모두 빌드가 만든다. 손으로 고치지 않는다.

| 파일 | 무엇 |
| --- | --- |
| `parts/` | 부품별 압축 파일. `tokens.min.css`, `css/<원천>.min.css`(원천 `src/css` 파일마다, `@layer cherrie` 블록), `js/<원천>.min.js`(`src/js` 파일마다), `icons/<이름>.min.js`(아이콘마다 세 굵기) |
| `parts.txt` | CLI와 `install.sh`가 읽는 `parts.json` 요약. 한 줄에 한 항목, 칸은 탭이다 |
| `parts.json` | 묶음 주소를 만드는 자료. 파일 차례(`order`), 늘 드는 파일(`always`), 파일마다 brotli 크기(`size`), 부품마다 쓰는 파일(`components`) |
| `armatura.min.css`·`armatura.min.js` | 전체 압축판. 주석과 빈칸을 걷어 낸 합본이다 |
| `armatura.css`·`armatura.js` | 전체 원본. 주석이 있는 합본이다 |
| `components.json` | 부품마다 쓰는 CSS 원천·스크립트·아이콘 |
| `AGENTS.armatura.md` | 규칙 요약. CLI가 제품의 `cherrie/AGENTS.cherrie.md`로 넣는다 |
| `tailwind.css` | Tailwind v4 연결 파일. `@theme inline`으로 토큰을 `bg-surface` 같은 유틸리티에 잇고, 상태 별칭 변형 `cherrie-open:`을 정의한다. `scripts/build_tailwind.py`가 만든다. 쓰는 법은 `docs/tailwind.md` |

## CLI로 받기

CLI(`npx cherrie`)가 고른 부품의 파일만 받아 제품 폴더 `cherrie/`에 두 파일(`cherrie.css`·`cherrie.js`)로 잇는다. Node 18 이상이 있어야 한다.

```bash
npx cherrie add Button Dialog
```

받는 파일과 차례는 아래 묶음 주소와 같다. `--min`이면 `parts/`의 압축 파일을 그대로 잇는다. 기본(원본)은 같은 차례의 `tokens.css`와 `src/css/` 파일을 `@layer cherrie` 하나로 감싸고, `src/js/` 파일을 잇는다. 아이콘은 두 경우 모두 `parts/icons/`와 아이콘 실행 파일 `parts/js/01-icons.min.js`를 쓴다(원본 `src/js/01-icons.js`는 아이콘 전부를 품고 있다). 파일은 판 태그의 jsDelivr 주소(`https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.2.<N>/…`)에서 받는다. CLI는 이 폴더의 `AGENTS.armatura.md`를 제품의 `cherrie/AGENTS.cherrie.md`로 함께 넣는다.

저장소 루트의 `install.sh`는 0.1의 쉘 구현이다. 같은 파일을 제품 폴더 `armatura/`에 `armatura.css`·`armatura.js`로 넣는다. 0.1로 넣은 제품은 `npx cherrie update --from-armatura`로 옮긴다.

## 묶음 주소

부품 상세 쪽의 「이 부품만 불러오기」와 시작하기 쪽의 「쓰는 부품만 불러오기」가 jsDelivr 묶음 주소를 만든다. 고른 부품이 쓰는 `parts/` 파일을 차례대로 쉼표로 이은 주소 하나를 jsDelivr가 한 파일로 이어 보낸다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,…,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/plus.min.js,…,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js"></script>
```

차례는 셋을 지킨다.

1. CSS는 `tokens.min.css`가 맨 앞이고, 나머지는 원천 파일 이름 차례다. 합본과 같은 차례라 캐스케이드가 같다. `00-base`·`icon`·`zz-reduced-motion`은 늘 든다.
2. JS는 `js/00-core.min.js`, 아이콘 자료 `icons/…`, 아이콘 실행 `js/01-icons.min.js`, 나머지 `js/…` 순이다. 아이콘 자료가 실행 파일보다 먼저 와야 `defer`로 불러도 아이콘이 빠지지 않는다.
3. 한 주소가 8,000자를 넘으면 차례를 지킨 채 다음 주소로 나눈다. jsDelivr는 8,192자 안팎에서 414를 돌려준다. CSS와 JS를 한 주소에 섞으면 400이다(2026-12-08 확인).

묶음에 드는 아이콘은 고른 부품의 미리보기에 나온 것뿐이다(`parts.json`의 `components.<이름>.icons`). 제품이 다른 아이콘을 쓰면 `icons/<이름>.min.js`를 2번 차례대로 더한다. 시작하기 쪽의 「더 쓸 아이콘」 칸과 `python3 scripts/parts.py <부품> --icons <이름,…>`가 이를 해 준다. 더하지 않은 아이콘은 빈 `<i>`로 남고, 아이콘 실행 파일이 콘솔에 경고(`Armatura: 없는 아이콘 <이름> — … icons/<이름>.min.js 를 더한다`)를 남긴다.

판이 없는 문서 사이트(로컬 사본)는 묶음 주소 대신 Pages의 전체 압축판 주소를 보인다. 같은 규칙을 파이썬(`scripts/parts.py`)과 문서 사이트(`examples/sample-site/system/assets/parts-url.js`)가 함께 쓴다.

## 크기

2026-12-08 `main` 기준이다. gzip은 9, brotli는 품질 11로 잰 바이트다. jsDelivr가 실제로 보내는 압축은 이 값과 조금 다를 수 있다.

| 파일 | 원본 | 압축판 | 줄어든 비율 |
| --- | --- | --- | --- |
| CSS | 515.8KB | 323.8KB | 37% |
| CSS gzip | 120.4KB | 52.2KB | 57% |
| CSS brotli | 89.7KB | 40.9KB | 54% |
| JS | 750.4KB | 459.3KB | 39% |
| JS gzip | 209.1KB | 141.9KB | 32% |
| JS brotli | 161.5KB | 117.3KB | 27% |

CSS가 더 많이 준다. 원본 CSS의 30%(154KB)가 주석이고 대부분 한국어라서다. JS는 아이콘 SVG 경로가 압축판에서도 그대로 남아 덜 준다. 묶음 주소는 쓰는 아이콘만 담아 이 몫도 줄인다.

| 묶음 | CSS(원본·brotli) | JS(원본·brotli) | 전체 압축판 brotli 대비 |
| --- | --- | --- | --- |
| Button | 44.2KB · 6.6KB | 10.7KB · 3.7KB | 6% |
| Dialog | 56.5KB · 8.5KB | 14.0KB · 4.6KB | 8% |
| DataTable | 113.2KB · 15.8KB | 59.8KB · 16.8KB | 21% |
| Table 템플릿 | 180.0KB · 24.2KB | 148.4KB · 41.5KB | 42% |

묶음의 brotli는 이어 붙인 글을 한 번에 압축한 값이다. 문서 사이트가 보이는 「받는 크기」는 파일마다 따로 잰 값의 합이라 이보다 크게 잡힌다(위 넷에서 9~36%). 묶음의 CSS 가운데 약 37KB(원본)는 늘 드는 토큰이다.

## 압축판과 같게 그려지는지

`node tools/capture/test-parts.mjs`가 부품 14개와 템플릿 2개의 미리보기를 원본 합본, 전체 압축판, 그 부품의 묶음만으로 그려 화소를 견준다. 1200px 밝음·어두움과 390px 밝음에서 96장 모두 원본과 같았다. 시연용 조작부(`<!-- pv-demo -->`)는 다른 부품을 빌려 써 의존에 넣지 않으므로, 세 그림 모두에서 걷어 내고 견준다.
