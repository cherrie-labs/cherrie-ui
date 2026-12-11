#!/bin/sh
# needs-browser.sh 의 판정표를 본다(브라우저 없이 돈다). 저장소 루트에서 부른다.
set -eu
t() { want=$1; shift; got=$(printf '%s\n' "$@" | sh tools/ci/needs-browser.sh); [ "$got" = "heavy=$want" ] || { echo "기대 heavy=$want, 실제 $got: $*" >&2; exit 1; }; }
# 건너뛴다
t false copy.md
t false CHANGELOG.md ROADMAP.md
t false docs/maintaining.md docs/foundations/color.md
t false cli/bin/x.mjs cli/test/a.test.mjs patterns.md
t false LICENSE
# 전부 돈다(하나라도 밖이면)
t true src/css/button.css
t true components/Button/README.md
t true tokens.css
t true tokens.json
t true themes/x.css
t true scripts/gen/build.mjs
t true scripts/build_dist.py
t true scripts/check_spacing.py
t true tools/headless/scenarios.mjs
t true tools/react/test-react.mjs
t true tools/capture/test-x.mjs
t true tools/ci/ensure-browser.sh
t true examples/sample-site/system/agents/components/Button.md
t true dist/cherrie.css
t true .github/workflows/check.yml
t true install.sh
t true llms.txt
t true index.html
t true README.md src/react/Button.tsx
# React 예를 뽑아 그리는 문서(react 작업의 doc 절이 읽는다)
t true README.md
t true USING.md
t true docs/headless.md
t true CHANGELOG.md USING.md
t true docs/a.md components/Button/README.md
# 목록이 비면 안전 쪽
got=$(printf '' | sh tools/ci/needs-browser.sh); [ "$got" = "heavy=true" ] || { echo "빈 목록은 heavy=true: $got" >&2; exit 1; }
echo "PASS: needs-browser 판정표"
