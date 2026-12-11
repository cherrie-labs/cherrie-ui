#!/bin/sh
# 바뀐 파일 목록(표준 입력, 한 줄에 하나)을 읽어 브라우저 시험(browser·react·headless)을 돌려야 하는지 `heavy=true|false` 로 적는다.
# 안전 쪽이다: 모든 바뀐 파일이 아래 "브라우저 시험이 읽지 않는 곳"에 들 때만 false 이고, 하나라도 그 밖이면 true 다.
# 파일이 없거나(목록을 못 읽음) 읽다 실패해도 true 다.
#   - docs/ 아래(원천 문서. 만든 파일은 examples/ 에 있어 바뀌면 거기서 잡힌다)
#   - cli/ 아래(check 작업의 CLI 시험이 본다)
#   - 저장소 루트의 .md 와 LICENSE(CHANGELOG·ROADMAP 등)
# 예외: React 예를 뽑아 그리는 문서(tools/react/doc-examples.mjs 의 EXAMPLES: README.md · USING.md · docs/headless.md)는 react 작업이 읽으므로 전부 돈다.
#       목록이 EXAMPLES 와 맞는지는 tools/react/check-doc-use-client.mjs 가 본다.
# examples/(생성된 짝 문서 agents/*.md 포함)·src/·components/·tokens*·themes/·scripts/·tools/·dist/·.github/ 와 그 밖 모두는 전부 돈다.
heavy=false
n=0
while IFS= read -r f; do
  [ -n "$f" ] || continue
  n=$((n + 1))
  case "$f" in
    README.md|USING.md|docs/headless.md) heavy=true ;;
    docs/*|cli/*|LICENSE) ;;
    */*) heavy=true ;;
    *.md) ;;
    *) heavy=true ;;
  esac
done
[ "$n" -gt 0 ] || heavy=true
echo "heavy=$heavy"
