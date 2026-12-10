#!/bin/sh
# capture-shard.sh 가 시험을 빠짐없이·겹치지 않게 나누는지 본다(브라우저 없이 돈다). 저장소 루트에서 부른다.
set -eu
all=$(ls tools/capture/test-*.mjs | grep -v -E 'test-(built-fresh|image-check|page-copy|parts|token-pages|wrap|example-code)\.mjs$' | sort)
[ -n "$all" ] || { echo "시험 파일을 못 찾았다" >&2; exit 1; }
for n in 1 2 3 4; do
  got=$(for k in $(seq 1 $n); do LIST_ONLY=1 sh tools/ci/capture-shard.sh "$k" "$n"; done | grep -v 'test-example-code' | sort)
  [ "$got" = "$all" ] || { echo "n=$n: 조각의 합이 전체와 다르다" >&2; echo "$got" | diff - "$(printf '%s\n' "$all" | { f=$(mktemp); cat > "$f"; echo "$f"; })" >&2 || true; exit 1; }
  ex=$(for k in $(seq 1 $n); do LIST_ONLY=1 sh tools/ci/capture-shard.sh "$k" "$n"; done | grep 'test-example-code' | sort)
  want=$(for k in $(seq 1 $n); do echo "tools/capture/test-example-code.mjs --shard $k/$n"; done | sort)
  [ "$ex" = "$want" ] || { echo "n=$n: test-example-code 조각이 빠졌다" >&2; exit 1; }
done
# 양성 대조: 한 조각을 빼면 합이 달라져야 한다
part=$(LIST_ONLY=1 sh tools/ci/capture-shard.sh 1 2 | grep -v test-example-code | sort)
[ "$part" != "$all" ] || { echo "양성 대조 실패: 한 조각이 전체와 같다" >&2; exit 1; }
echo "PASS: capture-shard 가 시험 $(echo "$all" | wc -l | tr -d ' ')개를 n=1..4 조각에서 빠짐·겹침 없이 나눈다"
