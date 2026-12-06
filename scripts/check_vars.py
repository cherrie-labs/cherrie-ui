"""묶은 CSS 안의 var(--x) 가 모두 선언됐는지 본다.

build_bundle.py(tokens.css + bundle.css)와 build_dist.py(armatura.css, --pick 최소 묶음)가 묶음을 쓸 때 부른다.
폴백이 없는 var(--x) 는 같은 묶음 안에서 `--x:` 로 선언돼 있거나, 부품 스크립트(src/js)가 이름을 적어 값을 넣는 변수여야 한다.
폴백이 있는 var(--x, …) 는 선언이 없어도 폴백으로 그려지므로 세지 않는다(부품 안 조절 손잡이 --_py 등).
밀도 역할 토큰(--gap-block 등)은 폴백 없이 읽으므로, tokens.css 없이 부품 CSS 만 묶으면 여기서 걸린다."""
import re
import sys

from tokens_lib import ROOT

COMMENT = re.compile(r"/\*.*?\*/", re.S)
DECL = re.compile(r"(--[A-Za-z0-9_-]+)\s*:")
USE = re.compile(r"var\(\s*(--[A-Za-z0-9_-]+)\s*([,)])")
JS_NAME = re.compile(r"[\"'`](--[A-Za-z0-9_-]+)[\"'`]")


def script_vars():
    """부품 스크립트가 style.setProperty 등으로 값을 넣는 변수 이름."""
    names = set()
    for f in (ROOT / "src" / "js").glob("*.js"):
        names |= set(JS_NAME.findall(f.read_text()))
    return names


def undefined_vars(css, extra=()):
    """폴백 없이 읽는데 선언이 없는 변수 이름을 정렬해 돌려준다."""
    text = COMMENT.sub("", css)
    declared = set(DECL.findall(text)) | set(extra)
    missing = set()
    for name, end in USE.findall(text):
        if end == ")" and name not in declared:
            missing.add(name)
    return sorted(missing)


def check(css, label):
    """없으면 아무것도 하지 않고, 있으면 이름을 적고 종료 코드 1로 끝낸다."""
    missing = undefined_vars(css, script_vars())
    if missing:
        sys.exit(f"{label}: 선언 없이 폴백 없이 읽는 변수 {len(missing)}개 — " + ", ".join(missing)
                 + "\n  tokens.css 나 부품 CSS 에 선언하거나, 부품 안 조절 변수면 var(--x, 기본값) 으로 쓴다")
