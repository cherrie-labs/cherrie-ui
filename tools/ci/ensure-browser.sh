#!/bin/sh
# 시험이 쓰는 Playwright 전용 브라우저(chromium-headless-shell)가 이 Mac 에 있게 한다. 저장소 루트에서 부른다.
# 자체 러너 여러 대가 같은 캐시(~/Library/Caches/ms-playwright)를 쓰므로 이미 있으면 설치하지 않고, 없을 때만 한 번에 한 작업씩 설치한다
# (동시에 install 하면 "Unable to update lock within the stale threshold" 로 실패한다).
set -eu
CORE=tools/capture/node_modules/playwright-core

present() {
  node -e "
const { registry } = require('./$CORE/lib/server/registry/index.js');
process.exit(require('fs').existsSync(registry.findExecutable('chromium-headless-shell').executablePath()) ? 0 : 1);
" 2>/dev/null
}

if present; then echo "브라우저가 이미 있다: 설치를 건너뛴다"; exit 0; fi

LOCK=/tmp/armatura-pw-install.lock
waited=0
until mkdir "$LOCK" 2>/dev/null; do
  # 15분 넘게 남은 잠금은 죽은 작업이 남긴 것이라 치운다
  if [ -n "$(find "$LOCK" -maxdepth 0 -mmin +15 2>/dev/null)" ]; then rmdir "$LOCK" 2>/dev/null || true; continue; fi
  waited=$((waited + 5)); [ "$waited" -le 1200 ] || { echo "설치 잠금을 20분 넘게 못 잡았다" >&2; exit 1; }
  sleep 5
done
trap 'rmdir "$LOCK" 2>/dev/null || true' EXIT INT TERM

# 기다리는 동안 다른 작업이 설치를 끝냈으면 그대로 쓴다
if present; then echo "다른 작업이 설치를 끝냈다"; exit 0; fi
node "$CORE/cli.js" install chromium-headless-shell
