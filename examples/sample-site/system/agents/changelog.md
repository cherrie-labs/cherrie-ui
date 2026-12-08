# 변경 기록

Armatura 변경 기록이다. 복사해 간 제품이 따라잡을 때 읽는다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/changelog.html>
- 원천: <https://yjun1806.github.io/armatura/CHANGELOG.md>. 이 파일은 `examples/sample-site/system/build.py`(`agents.py`)가 원천에서 만든다. 손으로 고치지 않는다.
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

판별 변경은 GitHub 릴리스(<https://github.com/yjun1806/armatura/releases>)에 자동으로 쌓인다. `main`에 PR이 병합될 때마다 판 `v0.1.<N>`의 N이 하나 오르고, 릴리스 본문은 그 판에 들어간 PR 제목과 링크다(`docs/maintaining.md` 「판과 릴리스」).

이 파일은 Armatura를 복사해 간 제품이 따라잡을 때 읽는 기록이고, 바뀐 날짜로 묶는다. 가져갈 때 판과 맨 위 절의 날짜를 제품 쪽에 적어 두고, 다음에는 그 날짜 절부터 읽는다. 가져간 날 절에는 가져간 뒤에 더한 항목이 있을 수 있어서다. 날짜마다 「복사해 간 제품이 고칠 것」을 먼저 읽는다. 나머지는 고치지 않아도 기존 화면이 깨지지 않는 추가다.

새 변경은 그날 날짜 절(`## 2026-12-08` 꼴)에 적는다. 맨 위 절이 오늘 날짜가 아니면 그 위에 오늘 날짜 절을 새로 연다. 판 태그는 손으로 달지 않는다. 워크플로가 단다.

아래는 가장 최근 날짜 절 그대로다. 전체 기록은 <https://yjun1806.github.io/armatura/CHANGELOG.md>.

## 2026-12-09

### 복사해 간 제품이 고칠 것

| 무엇이 바뀌었나 | 제품이 할 일 |
| --- | --- |
| 가져간 시점을 날짜만이 아니라 판(`v0.1.<N>`)과 날짜로 적는다. 2026-12-08 절의 「`CHANGELOG.md`의 날짜로 적는다」를 이 줄이 바꾼다. 판은 릴리스 파일 첫 줄(`/* Armatura @v0.1.<N> … */`)에 있다. `USING.md`의 가장 새 판 고르기 명령은 `v` 뒤가 숫자인 가벼운 태그만 읽고(`'v[0-9]*'`·`--refs`), 판 태그가 없으면 멈춘다 | 제품 쪽에 적어 둔 가져간 시점에 판을 더한다. 2026-12-08 절까지 가져간 제품은 `v0.1.0` 전이라 판이 없으니 날짜만 둔다 |

## 지난 날짜

- 2026-12-08: <https://yjun1806.github.io/armatura/examples/sample-site/system/changelog.html#d-2026-12-08>
- 2026-12-07: <https://yjun1806.github.io/armatura/examples/sample-site/system/changelog.html#d-2026-12-07>
- 2026-12-06: <https://yjun1806.github.io/armatura/examples/sample-site/system/changelog.html#d-2026-12-06>
