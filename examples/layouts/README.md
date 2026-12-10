# 배치 조립 예시

영역 틀(`cherrie-frame`)과 폭 선(`cherrie-lines`)만으로 짠 화면 구성 아홉 개다. 새 화면은 가장 가까운 예시를 복사해 시작한다. 구조와 「새 배치를 만드는 법」은 `docs/layout.md`, 속성은 `components/Frame/README.md`·`components/Lines/README.md`에 있다.

| 파일 | 구성 | 보는 것 |
| --- | --- | --- |
| `app.html` | 앱형 + 대시보드 | 탐색 칸이 위에서 아래까지, 영역마다 스크롤. 768 미만에서 같은 탐색 요소가 서랍(`popover`)이 된다 |
| `panel.html` | 목록 + 옆 칸 상세 | 1024 미만에서 옆 칸이 본문 위에 뜬다(`data-fold="over"`). 막대가 본문 열 선을 따른다(`data-track="main"`) |
| `mail.html` | 세 칸(탐색 · 목록 · 본문) | 768 미만에서 목록과 본문을 한 칸씩(`data-fold="swap"`) |
| `editor.html` | 틀 안의 틀 | 본문 영역 안에 도구 막대 · 바탕 · 속성 칸 · 아래 줄 |
| `chat.html` | 대화 | 본문 영역 안 틀의 아래 줄에 입력 칸. 대화 열은 글 폭 |
| `docs.html` | 문서 | 창이 스크롤하고, 읽는 틀의 목차가 896 미만에서 본문 위로 쌓인다. 탐색은 1024에서 접힌다(`data-fold-at="lg"`) |
| `landing.html` | 랜딩 | 탐색 칸 없음. 끝까지 가는 띠 안에 같은 본문 줄 |
| `signup.html` | 가입 | 폭 선 하나(`--cherrie-lines-max: 400px`)로 가운데 폼 |
| `modal.html` | 대화상자 안 앱 틀 | 최상위 층의 대화상자가 영역 틀을 품는다. 안쪽 틀은 대화상자 폭으로 접힌다 |

`assets/recipe.css`에는 막대 높이·제목 글자·차트 자리처럼 내용 모양만 있고 배치 규칙은 없다.

## 주소로 여는 상태

- `?density=compact|regular|spacious`: `<html data-density>`를 바꾼다.
- `?theme=light|dark`: `<html data-theme>`를 바꾼다.
- `?open=<id>`: 쪽을 다 그린 뒤 그 `popover`(접힌 탐색 서랍)를 연다. 넓은 폭에서는 탐색이 칸으로 서 있어 열지 않는다.
- `modal.html?menu=1`: 대화상자 안의 메뉴까지 연다(「뜬 면이 맨 위」 판정용).

## 캡처

`capture.json`의 상태가 `Layout-<name>`으로 캡처에 들어간다(`node tools/capture/capture.mjs --only 'Layout-*'`). 이 폴더의 파일이 바뀌면 `--changed`가 `Layout-*` 전부를 고른다. 틀 검사(영역 겹침 · 접기 일치 · 뜬 면이 맨 위 · 선 맞춤)는 `tools/capture/README.md` 「틀 검사」에 있다.
