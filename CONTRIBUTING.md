# 기여 안내

이 저장소가 Armatura의 원본이다. [문서 사이트](https://yjun1806.github.io/armatura/examples/sample-site/system/)는 GitHub Pages가 `main`의 파일을 그대로 내보낸 화면이라, `main`에 병합하면 문서 사이트도 함께 바뀐다. 따로 맞출 사본은 없다.

## 바꾼 뒤 할 일

1. 바꾼 원본에 따라 만든 파일을 다시 만든다.
   - `tokens.json`을 바꿨으면 `python3 scripts/build_tokens.py`로 `tokens.css`를 다시 만든다.
   - `src/`를 바꿨으면 `python3 scripts/build_bundle.py`로 `components/bundle.css`·`bundle.js`를 다시 만든다. 이 두 파일은 직접 고치지 않는다.
   - JS를 바꿨으면 `python3 scripts/check_js_syntax.py`로 `var`가 없는지 본다(ES2022 문법). 있으면 종료 코드가 1이다.
   - 합본이나 규칙 문서를 바꿨으면 `python3 scripts/build_dist.py`로 `dist/`(합본·컴포넌트 목록·규칙 요약 파일)를 다시 만든다.
   - 문서 사이트가 읽는 원천(`README.md`·`USING.md`·`patterns.md`·`copy.md`·`CHANGELOG.md`·`CONTRIBUTING.md`·`tokens.json`·`components/`)을 바꿨으면 `python3 examples/sample-site/system/build.py`로 문서 사이트의 데이터 파일(`assets/data.js` 등)을 다시 만든다.
2. 검사하고, 화면이 바뀌었으면 찍어 본다.
   - `python3 scripts/check_contrast.py`로 두 테마의 대비를 잰다. 미달이 있으면 종료 코드가 1이다.
   - 화면을 바꿨으면 `node tools/capture/capture.mjs`(처음 한 번 `npm ci --prefix tools/capture`)로 모든 미리보기를 밝음·어두움 × 1200·390px로 찍어 검사한다. 실패가 있으면 종료 코드가 1이고, 결과는 `out/capture/<시각>/index.html`에서 본다. 지난 결과와 견주려면 `--compare <이전 폴더>`.
   - 화면을 바꿨으면 `examples/sample-site/index.html`(문서 사이트 개요로 넘어간다)을 열고 위 막대 「샘플」의 사이트에서 컴포넌트끼리 맞물린 화면을 본다. 점검 순서는 `examples/sample-site/README.md`와 샘플 쪽 끝에 있다.
   - 미리보기가 바뀌었거나 컴포넌트를 더했으면 `node tools/capture/thumbs.mjs --only <이름,…>`(전체는 인자 없이)로 목록 카드 썸네일을 다시 찍고 `python3 scripts/build_bundle.py`로 목록 카드를 다시 만든다.
3. 커밋하고 PR을 연다. `main`은 보호돼 있어 PR을 스쿼시 병합해야 들어간다. 병합하면 GitHub Pages가 문서 사이트를 다시 내보낸다.

## 판 번호와 따라잡기

바뀐 내용은 `CHANGELOG.md`에 판마다 적는다. 기본값이 바뀌어 복사해 간 제품이 고쳐야 하는 것이 있으면, 그 항목을 「복사해 간 제품이 고칠 것」에 쓴다. 판 번호는 `tokens.json`의 `version`이고, git tag는 아직 달지 않는다. 스크립트에는 판 번호가 없다(판 3까지 있던 `Armatura.version`의 `"0.2.0"`은 판 번호와 달라 판 3 뒤에 지웠다). 판을 확인할 때는 `tokens.json`의 `version`을 본다.

가져갈 때 `CHANGELOG.md`에서 날짜가 붙은 맨 위 판 번호를 제품 쪽에 적고(맨 위 「다음 판(미출시)」은 아직 낸 판이 아니다), 다음에는 그 판 이후 항목만 읽어 따라잡는다.
