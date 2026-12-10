#!/bin/sh
# tools/capture 의 시험을 n 조각으로 나눠 k 번째 조각만 돈다. 저장소 루트에서 `tools/ci/capture-shard.sh k n`.
#   - 시험 파일을 이름순으로 세어 i % n 번째 조각에 준다(새 시험 파일도 어느 조각에든 든다).
#   - test-example-code 는 가장 오래 걸려 부품을 n 조각으로 나눠 조각마다 하나씩 돈다(--shard k/n).
#   - LIST_ONLY=1 이면 돌지 않고 이 조각이 맡은 시험 이름만 적는다(tools/ci/test-capture-shard.sh 가 조각의 합을 본다).
# CI 에서 건너뛰는 시험은 이 파일의 skip 에만 둔다.
set -u
k=$1; n=$2
i=0
status=0
for t in tools/capture/test-*.mjs; do
  case "$t" in
    # check 작업이 이미 돈다
    tools/capture/test-built-fresh.mjs|tools/capture/test-image-check.mjs) continue ;;
    # 환경 의존: 글꼴을 깔아도 러너의 줄바꿈·너비·그림 기준이 기준값을 만든 환경과 달라 실패한다. 로컬에서는 필수다(docs/maintaining.md)
    tools/capture/test-page-copy.mjs|tools/capture/test-parts.mjs|tools/capture/test-token-pages.mjs|tools/capture/test-wrap.mjs)
      [ -n "${LIST_ONLY:-}" ] || echo "::notice::$t 는 환경 의존이라 CI 에서 건너뛴다(로컬 필수)"; continue ;;
    # 부품을 조각으로 나눠 조각마다 하나씩 돈다(아래)
    tools/capture/test-example-code.mjs) continue ;;
  esac
  i=$((i + 1))
  [ $((i % n + 1)) -eq "$k" ] || continue
  if [ -n "${LIST_ONLY:-}" ]; then echo "$t"; continue; fi
  echo "::group::$t"
  node "$t" || { echo "::error::$t 실패"; status=1; }
  echo "::endgroup::"
done
t=tools/capture/test-example-code.mjs
if [ -n "${LIST_ONLY:-}" ]; then echo "$t --shard $k/$n"; exit 0; fi
echo "::group::$t --shard $k/$n"
node "$t" --shard "$k/$n" || { echo "::error::$t --shard $k/$n 실패"; status=1; }
echo "::endgroup::"
exit $status
