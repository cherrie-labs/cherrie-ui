# 저장소와 디자인 시스템 페이지 맞추기

이 저장소가 Armatura의 원본이다. claude.ai의 디자인 시스템 페이지(https://claude.ai/artifact/6L1xX31NxuPSCBpfvx3yZb)는 이 저장소의 파일을 그대로 올려 보여 주는 화면이다. 고치는 일은 저장소에서 하고 페이지는 따라오게 한다.

## 파일이 놓이는 자리

| 저장소 | 페이지(`project/` 아래) | 설명 |
| --- | --- | --- |
| `README.md` | `README.md` | 규칙 문서(브랜드 북) |
| `USING.md`, `patterns.md`, `copy.md` | 같은 이름 | 페이지에서 규칙 문서 뒤에 붙는 절(복사 안내·패턴·문구 사전) |
| `tokens.json` | `tokens.json` | 토큰 원본 |
| `components/**` | `components/**` | 컴포넌트 규칙·미리보기·표지, 그리고 빌드된 `bundle.css`·`bundle.js` |
| `src/css/*.css`, `src/js/*.js` | 올리지 않는다 | `bundle.css`·`bundle.js`의 원본. 컴포넌트마다 한 파일 |
| `artifact/design-system.json` | `design-system.json` | 페이지 목차(제목·이름공간·변경 기록) |
| `tokens.css` | 올리지 않는다 | 페이지가 스스로 만든다. 저장소의 것은 제품에서 불러 쓰는 용도다 |
| `scripts/`, `tools/`, `vendor/`, `dist/`, `examples/`, `SYNC.md`, `ROADMAP.md` | 올리지 않는다 | 저장소 전용 |

## 바꾼 뒤 할 일

1. 바꾼 원본에 따라 만든 파일을 다시 만든다.
   - `tokens.json`을 바꿨으면 `python3 scripts/build_tokens.py`로 `tokens.css`를 다시 만든다.
   - `src/`를 바꿨으면 `python3 scripts/build_bundle.py`로 `components/bundle.css`·`bundle.js`를 다시 만든다. 이 두 파일은 직접 고치지 않는다.
   - JS를 바꿨으면 `python3 scripts/check_js_syntax.py`로 `var`가 없는지 본다(ES2022 문법). 있으면 종료 코드가 1이다.
2. 검사하고, 화면이 바뀌었으면 찍어 본다.
   - `python3 scripts/check_contrast.py`로 두 테마의 대비를 잰다. 미달이 있으면 종료 코드가 1이다.
   - 화면을 바꿨으면 `node tools/capture/capture.mjs`(처음 한 번 `npm ci --prefix tools/capture`)로 모든 미리보기를 밝음·어두움 × 1200·390px로 찍어 검사한다. 실패가 있으면 종료 코드가 1이고, 결과는 `out/capture/<시각>/index.html`에서 본다. 지난 결과와 견주려면 `--compare <이전 폴더>`.
   - 화면을 바꿨으면 `examples/sample-site/index.html`(문서 사이트 개요로 넘어간다)을 열고 위 막대 「샘플」의 사이트에서 컴포넌트끼리 맞물린 화면을 본다. 점검 순서는 `examples/sample-site/README.md`와 샘플 쪽 끝에 있다.
   - 미리보기가 바뀌었거나 컴포넌트를 더했으면 `node tools/capture/thumbs.mjs --only <이름,…>`(전체는 인자 없이)로 목록 카드 썸네일을 다시 찍고 `python3 scripts/build_bundle.py`로 목록 카드를 다시 만든다.
3. 커밋하고 푸시한다.
4. Claude Code에서 「Armatura 페이지를 저장소 기준으로 동기화해줘」라고 하면 바뀐 파일만 페이지에 올린다.

## 판 번호와 따라잡기

바뀐 내용은 `CHANGELOG.md`에 판마다 적는다. 기본값이 바뀌어 복사해 간 제품이 고쳐야 하는 것이 있으면, 그 항목을 「복사해 간 제품이 고칠 것」에 쓴다. 판 번호는 `tokens.json`의 `version`이고, git tag는 아직 달지 않는다. 스크립트에는 판 번호가 없다(판 3까지 있던 `Armatura.version`의 `"0.2.0"`은 판 번호와 달라 판 3 뒤에 지웠다). 판을 확인할 때는 `tokens.json`의 `version`을 본다.

가져갈 때 `CHANGELOG.md`에서 날짜가 붙은 맨 위 판 번호를 제품 쪽에 적고(맨 위 「다음 판(미출시)」은 아직 낸 판이 아니다), 다음에는 그 판 이후 항목만 읽어 따라잡는다.

## 페이지에서 고친 경우

페이지에서 토큰이나 문서를 직접 고쳤다면, 저장소로 먼저 가져온다. 「Armatura 페이지에서 바뀐 것을 저장소로 가져와줘」라고 하면 페이지 파일을 읽어 저장소와 다른 곳을 보여 주고 반영한다. 양쪽을 동시에 고치지 않는다.
