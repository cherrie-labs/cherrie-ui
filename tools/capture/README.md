# 화면 캡처 검사

저장소 루트에서 실행한다. 설치된 Google Chrome을 쓰며 브라우저를 따로 내려받지 않는다. Node.js 20 이상이 필요하다.

```sh
npm ci --prefix tools/capture
node tools/capture/capture.mjs
node tools/capture/capture.mjs --only Dialog,DataTable,Cover --out out/capture/sample
node tools/capture/capture.mjs --compare out/capture/sample --out out/capture/next
```

`components/*/preview.html` 전체(Cover 포함)를 밝음·어두움 × 1200·390px로 찍는다. 원본의 스타일·스크립트·CDN·본문 속성을 보존한 임시 페이지에 `tokens.css`, `components/bundle.css`, `components/bundle.js`를 넣는다. 이 파일들은 미리 빌드돼 있어야 한다. 원본은 수정하지 않고 임시 페이지는 실행 뒤 지운다.

결과 기본 위치는 `out/capture/YYYYMMDD-HHMM/`이다. 같은 분에 다시 실행하면 같은 파일을 덮어쓰므로 결과를 보존하려면 `--out`을 쓴다. `index.html`을 열면 컴포넌트별 네 장을 볼 수 있다. 각 행은 밝음·어두움 순서이며, 위는 1200px, 아래는 390px다. `report.json`에는 선택자·글자·대비값·오류 전문이 남는다.

콘솔 error, 실행 오류, 가로 넘침, 빈 화면, 바뀌지 않은 아이콘, 글자 대비 미달 중 하나라도 있으면 종료 코드가 1이다. 모두 통과하면 0이다. 대비 기준은 4.5:1이며 24px 이상 또는 굵기 700 이상·19px 이상 글자는 3:1이다. 비활성 요소와 placeholder는 제외한다. 비활성 입력칸에 연결된 label과, 보이는 조작부가 모두 비활성인 복합 입력칸의 글자도 제외한다. 전체 페이지에 보이되 아래로 스크롤해야 하는 글자도 검사하며, 숨김·잘린 글자는 제외한다.

Google Fonts와 외부 CDN은 실제 요청한다. 요청은 최대 15초, 글꼴 준비는 추가 최대 10초 기다린다. 실패해도 나머지 캡처를 계속하며 오류와 글꼴 상태를 보고서에 남긴다. 움직임 줄이기는 요청하지 않고, 준비 뒤 2초 기다려 전체 높이를 찍는다. 무한 반복 애니메이션은 계속 움직인다.

비교는 이름이 같은 PNG의 RGBA 값이 다른 픽셀 수를 전체 픽셀 수로 나눈다. 크기가 다르면 큰 쪽 크기로 투명 여백을 채운다. **0.5% 초과**는 「바뀜」이며 실패로 세지 않는다. 이전 이미지가 없거나 읽지 못하면 「비교 불가」로 남긴다. 글꼴·Chrome 버전·시각·반복 애니메이션도 차이를 만들 수 있다.

대비는 계산된 글자색과 조상 배경색을 투명도와 함께 합성한다. 배경 이미지·그라데이션은 `unsupported`에 표시한다. 겹친 형제 요소·그림자·필터·가상 요소 글자는 완전히 재현하지 못하므로 캡처와 함께 확인한다. 닫힌 메뉴나 대화상자를 열지는 않는다.

검사기의 기본 판정은 다음 명령으로 검증한다.

```sh
node tools/capture/test.mjs
node tools/capture/test-cli.mjs
```
