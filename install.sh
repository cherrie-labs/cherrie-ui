#!/bin/sh
# Cherrie 설치 스크립트. 쓰는 부품만 골라 제품 안 한 폴더(기본 cherrie/)에 CSS·JS 한 쌍으로 넣는다.
# curl 과 sh 만 쓴다(jq·Python·Node 없이). Node 가 있으면 같은 일을 하는 CLI(npx @cherrie-labs/ui add …)를 쓴다.
#
#   curl -fsSL https://cherrie-labs.github.io/cherrie-ui/install.sh | sh -s -- add Button Dialog
#   curl -fsSL https://cherrie-labs.github.io/cherrie-ui/install.sh | sh -s -- help
#
# 판(v0.2.N)마다 jsDelivr 의 그 태그 파일을 받는다. 받은 판과 부품은 <폴더>/cherrie.json 에 적고,
# add·remove·update 는 이 기록으로 두 파일을 처음부터 다시 만든다. 그래서 두 파일은 손으로 고치지 않는다.
# 부품마다 드는 파일·아이콘 목록은 dist/parts.txt(scripts/build_dist.py 가 만든다)에서 읽는다.
# 차례 규칙은 scripts/parts.py 와 같다. 두 구현이 같은 답을 내는지는 scripts/test_install.py 가 본다.
# 0.1 판이 남긴 폴더(armatura/armatura.json)는 update --from-armatura 로 옮긴다. 옛 파일은 지우지 않고 .bak 을 붙여 남긴다.
set -eu

REPO="cherrie-labs/cherrie-ui"
# Pages 에 올린 사본에서는 scripts/versioning.py stamp 가 이 줄에 그 판을 넣는다. 비었으면 GitHub 의 가장 새 릴리스를 묻는다
DEFAULT_TAG=""
DOCS="https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/"

say() { printf '%s\n' "$*"; }
die() { printf 'cherrie: %s\n' "$*" >&2; exit 1; }

usage() {
  cat <<'EOF'
Cherrie 설치 — 쓰는 부품만 제품 폴더에 넣는다

  sh install.sh add <부품…> [--icons a,b] [--min] [--dir 폴더] [--tag v0.2.N]
  sh install.sh remove <부품…>
  sh install.sh update [--tag v0.2.N] [--from-armatura]
  sh install.sh list

  add      부품을 더한다. 처음이면 폴더를 만든다. 템플릿은 폴더 이름(TemplateTable)으로 쓴다
  remove   부품이나 아이콘(--icons)을 빼고 다시 만든다
  update   같은 부품을 새 판(또는 --tag 판)으로 다시 받는다
           --from-armatura 는 0.1 판 기록(armatura/armatura.json)의 부품 목록으로 새 폴더에 받고 옛 파일에 .bak 을 붙인다.
           제품 AGENTS.md·CLAUDE.md 의 armatura/AGENTS.armatura.md 줄도 cherrie/AGENTS.cherrie.md 로 고친다
  list     받을 수 있는 부품 이름

  --icons  부품 미리보기 밖에서 더 쓰는 아이콘(data-icon 값), 쉼표로 가른다
  --min    주석 없는 압축판으로 받는다(기본은 주석이 있는 원본). 한 번 정하면 기록에 남는다
  --dir    넣을 폴더. 기본 cherrie
  --tag    받을 판. 처음 받을 때 없으면 가장 새 판이다. add·remove 는 기록된 판을 그대로 쓴다

부품 이름은 빈칸이나 쉼표로 가른다(Button Dialog 또는 Button,Dialog).
EOF
}

# ── 인자 ──
CMD="${1:-help}"
[ $# -gt 0 ] && shift
DIR=""
FROM_LEGACY=""
TAG_ARG=""
ICONS_ARG=""
MIN_ARG=""
NAMES=""
while [ $# -gt 0 ]; do
  case "$1" in
    --dir) [ $# -ge 2 ] || die "--dir 뒤에 폴더가 없다"; DIR="$2"; shift 2 ;;
    --dir=*) DIR="${1#*=}"; shift ;;
    --tag) [ $# -ge 2 ] || die "--tag 뒤에 판이 없다"; TAG_ARG="$2"; shift 2 ;;
    --tag=*) TAG_ARG="${1#*=}"; shift ;;
    --icons) [ $# -ge 2 ] || die "--icons 뒤에 이름이 없다"; ICONS_ARG="$ICONS_ARG $2"; shift 2 ;;
    --icons=*) ICONS_ARG="$ICONS_ARG ${1#*=}"; shift ;;
    --min) MIN_ARG="true"; shift ;;
    --from-armatura) FROM_LEGACY="true"; shift ;;
    -h|--help) CMD="help"; shift ;;
    -*) die "모르는 선택: $1 (sh install.sh help)" ;;
    *) NAMES="$NAMES $1"; shift ;;
  esac
done
# 쉼표·빈칸으로 가른 이름 → 빈칸 하나로 가른 목록. 겹친 이름은 처음 것만 남긴다
words() { printf '%s' "$*" | tr ',' ' ' | tr -s ' ' '\n' | awk 'NF && !seen[$0]++' | tr '\n' ' ' | sed 's/ $//'; }
NAMES=$(words "$NAMES")
ICONS_ARG=$(words "$ICONS_ARG")

case "$CMD" in
  help|-h|--help) usage; exit 0 ;;
  add|remove|update|list) ;;
  *) usage >&2; die "모르는 명령: $CMD" ;;
esac
case "$TAG_ARG" in ""|v[0-9]*.[0-9]*.[0-9]*) ;; *) die "판은 v0.2.N 꼴이다: $TAG_ARG" ;; esac

# ── 받기 ──
# CHERRIE_SOURCE 에 저장소 폴더를 주면 내려받는 대신 그 폴더에서 복사한다(시험과 개발용)
SOURCE="${CHERRIE_SOURCE:-}"
command -v curl >/dev/null 2>&1 || [ -n "$SOURCE" ] || die "curl 이 없다"

TMP=$(mktemp -d 2>/dev/null || mktemp -d -t cherrie)
trap 'rm -rf "$TMP"' EXIT INT TERM

fetch() { # fetch <저장소 안 경로> <저장할 파일>
  if [ -n "$SOURCE" ]; then
    [ -f "$SOURCE/$1" ] || die "$SOURCE/$1 이 없다"
    cp "$SOURCE/$1" "$2"
  else
    curl -fsSL --retry 2 "https://cdn.jsdelivr.net/gh/$REPO@$TAG/$1" -o "$2" \
      || die "$1 을(를) 받지 못했다(판 $TAG). 판 이름과 인터넷 연결을 확인한다"
  fi
}

latest_tag() {
  if [ -n "$SOURCE" ]; then say "local"; return; fi
  if [ -n "$DEFAULT_TAG" ]; then say "$DEFAULT_TAG"; return; fi
  t=$(curl -fsSL "https://api.github.com/repos/$REPO/releases/latest" 2>/dev/null \
      | sed -n 's/.*"tag_name"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' | head -n 1) || true
  [ -n "$t" ] || die "가장 새 판을 알아내지 못했다. --tag v0.2.N 으로 판을 준다"
  say "$t"
}

# ── 기록(cherrie.json) ──
# 0.1 판 기록: 폴더를 주지 않았으면 armatura/armatura.json, 주었으면 그 폴더의 armatura.json
LEGACY_DIR="${DIR:-armatura}"
LEGACY=""
[ -f "${DIR:-cherrie}/cherrie.json" ] || { [ -f "$LEGACY_DIR/armatura.json" ] && LEGACY="true"; }
DIR="${DIR:-cherrie}"
STATE="$DIR/cherrie.json"
if [ -n "$LEGACY" ]; then
  [ "$CMD" = "update" ] && [ -n "$FROM_LEGACY" ] || [ "$CMD" = "list" ] \
    || die "$LEGACY_DIR/armatura.json(0.1 판 기록)이 있다. 제품 마크업을 새 이름으로 옮긴 뒤(npx @cherrie-labs/ui migrate <제품 폴더>) sh install.sh update --from-armatura 를 돈다. 옛 파일은 .bak 으로 남는다"
elif [ -n "$FROM_LEGACY" ]; then
  die "--from-armatura 는 0.1 판 기록(armatura.json)이 있을 때만 쓴다"
fi
READ="$STATE"
[ -z "$LEGACY" ] || READ="$LEGACY_DIR/armatura.json"
OLD_TAG=""; OLD_MIN=""; OLD_NAMES=""; OLD_ICONS=""
if [ -f "$READ" ]; then
  field() { sed -n "s/^  \"$1\": \(.*\)$/\1/p" "$READ" | sed 's/,$//'; }
  list_of() { field "$1" | tr -d '[]",' | tr -s ' ' | sed 's/^ //; s/ $//'; }
  OLD_TAG=$(field tag | tr -d '"')
  OLD_MIN=$(field min)
  OLD_NAMES=$(list_of components)
  OLD_ICONS=$(list_of icons)
fi
# 0.1 기록의 판(v0.1.N)으로는 만들지 않는다. 옮길 때는 가장 새 판(또는 --tag)을 받는다
[ -z "$LEGACY" ] || OLD_TAG=""

case "$CMD" in
  add)
    [ -n "$NAMES$ICONS_ARG" ] || die "더할 부품이 없다. 예: sh install.sh add Button Dialog"
    [ -z "$OLD_TAG" ] || [ -z "$TAG_ARG" ] || [ "$TAG_ARG" = "$OLD_TAG" ] \
      || die "이미 $OLD_TAG 로 받았다. 판을 바꾸려면 update --tag $TAG_ARG"
    TAG="${OLD_TAG:-${TAG_ARG:-$(latest_tag)}}"
    NEW_NAMES=$(words "$OLD_NAMES $NAMES")
    NEW_ICONS=$(words "$OLD_ICONS $ICONS_ARG")
    MIN="${MIN_ARG:-${OLD_MIN:-false}}"
    ;;
  remove)
    [ -f "$STATE" ] || die "$STATE 가 없다. 먼저 add 로 받는다"
    [ -n "$NAMES$ICONS_ARG" ] || die "뺄 부품이 없다"
    TAG="$OLD_TAG"
    NEW_NAMES=""; for n in $OLD_NAMES; do case " $NAMES " in *" $n "*) ;; *) NEW_NAMES="$NEW_NAMES $n" ;; esac; done
    NEW_ICONS=""; for n in $OLD_ICONS; do case " $ICONS_ARG " in *" $n "*) ;; *) NEW_ICONS="$NEW_ICONS $n" ;; esac; done
    for n in $NAMES; do case " $OLD_NAMES " in *" $n "*) ;; *) say "cherrie: $n 은(는) 받은 적이 없다" >&2 ;; esac; done
    NEW_NAMES=$(words "$NEW_NAMES"); NEW_ICONS=$(words "$NEW_ICONS")
    [ -n "$NEW_NAMES$NEW_ICONS" ] || die "다 빼면 남는 부품이 없다. 폴더 $DIR 를 지운다"
    MIN="${MIN_ARG:-${OLD_MIN:-false}}"
    ;;
  update)
    [ -f "$READ" ] || die "$STATE 가 없다. 먼저 add 로 받는다"
    TAG="${TAG_ARG:-$(latest_tag)}"
    NEW_NAMES="$OLD_NAMES"; NEW_ICONS="$OLD_ICONS"
    MIN="${MIN_ARG:-${OLD_MIN:-false}}"
    ;;
  list)
    TAG="${TAG_ARG:-${OLD_TAG:-$(latest_tag)}}"
    ;;
esac

fetch dist/parts.txt "$TMP/parts.txt"

if [ "$CMD" = "list" ]; then
  say "판 $TAG 에서 받을 수 있는 부품:"
  awk -F '\t' '$1 == "c" { print "  " $2 }' "$TMP/parts.txt"
  exit 0
fi

# ── 고른 부품 → 파일 차례(scripts/parts.py 의 resolve 와 같은 규칙) ──
# 나오는 줄: css <src/css 파일> · js <src/js 파일> · icon <이름> · runtime <파일> · unknown <부품> · unknownicon <이름>
awk -F '\t' -v names="$NEW_NAMES" -v icons="$NEW_ICONS" '
  BEGIN { n = split(names, want, " "); m = split(icons, wantIcon, " ") }
  $1 == "always" { split($2, a, " "); for (i in a) css[a[i]] = 1; split($3, b, " "); for (i in b) js[b[i]] = 1 }
  $1 == "order" { cssOrder = $2; jsOrder = $3 }
  $1 == "iconRuntime" { runtime = $2 }
  $1 == "icons" { allIcons = $2; k = split($2, ic, " "); for (i = 1; i <= k; i++) haveIcon[ic[i]] = 1 }
  $1 == "c" { comp[$2] = 1; cCss[$2] = $3; cJs[$2] = $4; cIcons[$2] = $5 }
  END {
    for (i = 1; i <= n; i++) {
      w = want[i]
      if (!(w in comp)) { print "unknown " w; continue }
      split(cCss[w], a, " "); for (j in a) if (a[j] != "-") css[a[j]] = 1
      split(cJs[w], a, " "); for (j in a) if (a[j] != "-") js[a[j]] = 1
      split(cIcons[w], a, " "); for (j in a) if (a[j] != "-") useIcon[a[j]] = 1
    }
    for (i = 1; i <= m; i++) { if (wantIcon[i] in haveIcon) useIcon[wantIcon[i]] = 1; else print "unknownicon " wantIcon[i] }
    k = split(cssOrder, o, " "); for (i = 1; i <= k; i++) if (o[i] in css) print "css " o[i]
    k = split(jsOrder, o, " ")
    for (i = 1; i <= k; i++) {
      if (o[i] == runtime) {
        q = split(allIcons, ic, " "); for (j = 1; j <= q; j++) if (ic[j] in useIcon) print "icon " ic[j]
        print "runtime " o[i]
      } else if (o[i] in js) print "js " o[i]
    }
  }' "$TMP/parts.txt" > "$TMP/plan"

bad=$(sed -n 's/^unknown //p' "$TMP/plan" | tr '\n' ' ')
[ -z "$bad" ] || die "없는 부품: $bad(이름은 sh install.sh list)"
bad=$(sed -n 's/^unknownicon //p' "$TMP/plan" | tr '\n' ' ')
[ -z "$bad" ] || die "없는 아이콘: $bad(이름은 문서 사이트 기초 > 아이콘)"

# ── 두 파일 만들기 ──
stem() { printf '%s' "${1%.*}"; }
mode="원본"; [ "$MIN" = "true" ] && mode="압축판"
HEAD="Cherrie @$TAG — install.sh 로 받은 $mode. 손으로 고치지 않는다. 다시 만들기: sh install.sh update
   부품: ${NEW_NAMES:-없음}
   더한 아이콘: ${NEW_ICONS:-없음}"
printf '/* %s */\n' "$HEAD" > "$TMP/cherrie.css"
printf '/* %s */\n' "$HEAD" > "$TMP/cherrie.js"
i=0
part() { i=$((i + 1)); fetch "$1" "$TMP/p$i"; cat "$TMP/p$i" >> "$2"; printf '\n' >> "$2"; }

if [ "$MIN" = "true" ]; then
  part dist/parts/tokens.min.css "$TMP/cherrie.css"
else
  part tokens.css "$TMP/cherrie.css"
  # 층 이름은 받은 판이 정한다(0.1 은 armatura, 0.2 는 cherrie). 받은 tokens.css 의 `@layer <이름> {` 줄에서 읽는다
  LAYER=$(sed -n 's/^@layer \([A-Za-z][A-Za-z0-9_-]*\) *{.*/\1/p' "$TMP/p$i" | head -n 1)
  [ -n "$LAYER" ] || die "판 $TAG 의 tokens.css 에서 @layer 이름을 읽지 못했다"
  printf '\n@layer %s {\n\n' "$LAYER" >> "$TMP/cherrie.css"
fi
while read -r kind f; do
  case "$kind" in
    css)
      if [ "$MIN" = "true" ]; then part "dist/parts/css/$(stem "$f").min.css" "$TMP/cherrie.css"
      else printf '/* ── %s ── */\n' "$f" >> "$TMP/cherrie.css"; part "src/css/$f" "$TMP/cherrie.css"; fi ;;
    js)
      # 헤드리스 조각(h-*.js)은 빌드가 코어에서 만든 파일이라 src/js 에 원본이 없다. 원본으로 받아도 압축판을 쓴다
      case "$f" in h-*) HEADLESS=true ;; *) HEADLESS=false ;; esac
      if [ "$MIN" = "true" ] || [ "$HEADLESS" = "true" ]; then part "dist/parts/js/$(stem "$f").min.js" "$TMP/cherrie.js"
      else printf '/* ── %s ── */\n' "$f" >> "$TMP/cherrie.js"; part "src/js/$f" "$TMP/cherrie.js"; fi ;;
    icon) part "dist/parts/icons/$f.min.js" "$TMP/cherrie.js" ;;
    # 아이콘 실행 파일은 원본(src/js/01-icons.js)이 아이콘 전부를 품고 있어, 원본으로 받아도 자료를 뺀 압축판을 쓴다
    runtime) part "dist/parts/js/$(stem "$f").min.js" "$TMP/cherrie.js" ;;
  esac
done < "$TMP/plan"
[ "$MIN" = "true" ] || printf '} /* @layer %s */\n' "$LAYER" >> "$TMP/cherrie.css"

fetch dist/AGENTS.cherrie.md "$TMP/AGENTS.cherrie.md"

json_list() { out=""; for x in $1; do out="$out${out:+, }\"$x\""; done; printf '[%s]' "$out"; }
{
  say "{"
  say "  \"tag\": \"$TAG\","
  say "  \"min\": $MIN,"
  say "  \"components\": $(json_list "$NEW_NAMES"),"
  say "  \"icons\": $(json_list "$NEW_ICONS")"
  say "}"
} > "$TMP/cherrie.json"

mkdir -p "$DIR"
for f in cherrie.css cherrie.js AGENTS.cherrie.md cherrie.json; do mv "$TMP/$f" "$DIR/$f"; done
# 제품 루트(현재 폴더)의 AGENTS.md·CLAUDE.md 에 적힌 <옛 폴더>/AGENTS.armatura.md 를 <새 폴더>/AGENTS.cherrie.md 로 고친다.
# 앞이 이름 글자·.·/ 면 다른 경로의 일부라 두고, ./ 로 시작하는 꼴은 고친다(CLI 의 relinkAgents 와 같은 규칙). sed -E 만 쓴다
slash_dir() { printf '%s' "$1" | sed 's#^\(\./\)*##; s#/*$##'; }
ere() { printf '%s' "$1" | sed 's/[][\\.*^$+?(){}|]/\\&/g'; }
repl() { printf '%s' "$1" | sed 's/[\\&#]/\\&/g'; }
AG_FIXED=""
relink_agents() {
  from="$(slash_dir "$LEGACY_DIR")/AGENTS.armatura.md"
  to="$(slash_dir "$DIR")/AGENTS.cherrie.md"
  pat="(^|[^A-Za-z0-9_./-]|\./)$(ere "$from")"
  for f in AGENTS.md CLAUDE.md; do
    [ -f "$f" ] && grep -Eq "$pat" "$f" || continue
    sed -E "s#$(printf '%s' "$pat" | sed 's/#/\\#/g')#\1$(repl "$to")#g" "$f" > "$TMP/agents" || die "$f 을(를) 고치지 못했다"
    cat "$TMP/agents" > "$f"
    AG_FIXED="true"
    say "$f: $from 을(를) $to 로 고쳤다"
  done
}

# 0.1 판 파일은 지우지 않고 .bak 을 붙여 남긴다(같은 .bak 이 있으면 .bak.1, .bak.2 …)
if [ -n "$LEGACY" ]; then
  for f in armatura.css armatura.js armatura.json AGENTS.armatura.md; do
    [ -f "$LEGACY_DIR/$f" ] || continue
    to="$LEGACY_DIR/$f.bak"; i=1
    while [ -e "$to" ]; do to="$LEGACY_DIR/$f.bak.$i"; i=$((i + 1)); done
    mv "$LEGACY_DIR/$f" "$to"
  done
  say "0.1 판 파일은 $LEGACY_DIR/ 에 .bak 으로 남겼다. 화면의 <link>·<script> 경로를 $DIR/cherrie.css·$DIR/cherrie.js 로 바꾼다"
  relink_agents
fi

kb() { wc -c < "$1" | awk '{ printf "%.1fKB", $1 / 1024 }'; }
say "Cherrie($TAG)를 $DIR/ 에 넣었다 ($mode · CSS $(kb "$DIR/cherrie.css") · JS $(kb "$DIR/cherrie.js"))"
say "  부품: ${NEW_NAMES:-없음}"
[ -z "$NEW_ICONS" ] || say "  더한 아이콘: $NEW_ICONS"
if [ -z "$OLD_TAG" ]; then
  cat <<EOF

화면 <head> 에 넣을 줄(글꼴 두 줄 + 받은 두 파일):
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">
  <link rel="stylesheet" href="$DIR/cherrie.css">
  <script src="$DIR/cherrie.js" defer></script>

EOF
  # 옮기면서 AGENTS.md·CLAUDE.md 의 줄을 고쳤으면 더할 줄이 없다
  [ -n "$AG_FIXED" ] || say "에이전트에게 맡기면 제품의 AGENTS.md(없으면 CLAUDE.md)에 「화면 규칙은 $DIR/AGENTS.cherrie.md 를 따른다」를 더한다."
  say "마크업은 문서 사이트 부품 쪽에서 옮긴다: $DOCS"
fi
