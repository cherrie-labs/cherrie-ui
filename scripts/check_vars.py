"""묶은 CSS 안의 var(--x) 가 모두 선언됐는지 본다.

build_bundle.py(tokens.css + bundle.css)와 build_dist.py(armatura.css, --pick 최소 묶음)가 묶음을 쓸 때 부른다.

두 가지를 본다.
1. 폴백이 없는 var(--x) 는 같은 묶음 안에서 `--x:` 로 선언돼 있거나, 부품 스크립트가 값을 넣는 변수여야 한다
   (src/js 의 style.setProperty("--x", …), 헤드리스 코어·디자인 층 꾸밈의 스타일 묶음 열쇠 "--_x").
2. 이름이 `--_` 로 시작하지 않는 변수(토큰·역할 이름)를 폴백 없이 읽으면, 그 이름은 전역 블록
   (:root · html · [data-density] · [data-theme] · [data-preset] · .cherrie-root 가 든 선택자)에서 선언돼 있거나,
   읽는 규칙과 같은 선택자에서 선언돼 있어야 한다. 부품 안 한 선택자에서만 선언한 역할 이름을 다른 부품이 읽으면 걸린다.

폴백이 있는 var(--x, …) 는 선언이 없어도 폴백으로 그려지므로 세지 않는다(부품 안 조절 손잡이 --_py 등).
밀도 역할 토큰(--cherrie-gap-block 등)은 폴백 없이 읽으므로, tokens.css 없이 부품 CSS 만 묶으면 여기서 걸린다.

보지 않는 것(한계): 전역 선언이 있는 이름을 어떤 부품이 자기 안에서 다시 선언해 값이 바뀌는 경우,
그리고 선언이 실제로 읽는 요소의 조상에 걸리는지(캐스케이드)는 보지 않는다. 이름이 있느냐와 선언 자리만 본다."""
import re
import sys

from tokens_lib import ROOT

COMMENT = re.compile(r"/\*.*?\*/", re.S)
DECL = re.compile(r"(--[A-Za-z0-9_-]+)\s*:")
USE = re.compile(r"var\(\s*(--[A-Za-z0-9_-]+)\s*([,)])")
JS_SET = re.compile(r"setProperty\(\s*[\"'`](--[A-Za-z0-9_-]+)[\"'`]")
GLOBAL = re.compile(r":root|(^|[\s,>+~(])html\b|\[data-density|\[data-theme|\[data-preset|\.cherrie-root\b")


# 헤드리스 코어와 디자인 층은 setProperty 를 부르지 않고 스타일 묶음의 열쇠("--_x": 값)로 적는다. 부품 안에서만 쓰는 이름(--_)만 센다
JS_KEY = re.compile(r"[\"'](--_[A-Za-z0-9_-]+)[\"']")


def script_vars():
    """부품 스크립트가 값을 넣는 변수 이름. 디자인 층 스크립트(src/js)는 style.setProperty 로,
    헤드리스 코어·연결 층·디자인 층 꾸밈(src/headless, src/design)은 스타일 묶음의 열쇠로 넣는다."""
    names = set()
    for f in (ROOT / "src" / "js").glob("*.js"):
        names |= set(JS_SET.findall(f.read_text()))
    for folder in ("headless", "design"):
        for f in (ROOT / "src" / folder).rglob("*.js"):
            text = f.read_text()
            names |= set(JS_SET.findall(text)) | set(JS_KEY.findall(text))
    return names


def rules(text):
    """(선택자, 본문) 쌍. @media 같은 묶음 안의 규칙은 안쪽 선택자로 센다. 본문에는 안쪽 블록이 들지 않는다."""
    out, stack, buf = [], [], ""
    for ch in text:
        if ch == "{":
            stack.append([buf.strip(), ""])
            buf = ""
        elif ch == "}":
            if stack:
                sel, body = stack.pop()
                out.append((sel, body + buf))
            buf = ""
        elif ch == ";" and stack:
            stack[-1][1] += buf + ";"
            buf = ""
        else:
            buf += ch
    return out


def undefined_vars(css, extra=()):
    """폴백 없이 읽는데 선언이 없는 변수 이름을 정렬해 돌려준다."""
    text = COMMENT.sub("", css)
    declared = set(DECL.findall(text)) | set(extra)
    missing = set()
    for name, end in USE.findall(text):
        if end == ")" and name not in declared:
            missing.add(name)
    return sorted(missing)


def local_only_vars(css):
    """전역 블록에 선언이 없는 토큰·역할 이름(--_ 가 아닌 이름)을, 선언한 선택자 밖에서 폴백 없이 읽는 자리.
    (이름, 읽는 선택자) 쌍을 정렬해 돌려준다. 선언이 아예 없는 이름은 undefined_vars 가 따로 잡는다."""
    text = COMMENT.sub("", css)
    rs = rules(text)
    global_names, local = set(), {}
    for sel, body in rs:
        names = set(DECL.findall(body))
        if GLOBAL.search(sel):
            global_names |= names
        for n in names:
            local.setdefault(n, set()).add(sel)
    bad = set()
    for sel, body in rs:
        for name, end in USE.findall(body):
            if end != ")" or name.startswith("--_") or name in global_names or name not in local:
                continue
            if sel not in local[name]:
                bad.add((name, sel))
    return sorted(bad)


def check(css, label):
    """없으면 아무것도 하지 않고, 있으면 이름을 적고 종료 코드 1로 끝낸다."""
    missing = undefined_vars(css, script_vars())
    if missing:
        sys.exit(f"{label}: 선언 없이 폴백 없이 읽는 변수 {len(missing)}개 — " + ", ".join(missing)
                 + "\n  tokens.css 나 부품 CSS 에 선언하거나, 부품 안 조절 변수면 var(--x, 기본값) 으로 쓴다")
    stray = local_only_vars(css)
    if stray:
        sys.exit(f"{label}: 전역 선언 없이 다른 선택자에서만 선언된 이름을 읽는 자리 {len(stray)}개 — "
                 + "; ".join(f"{n} ← {s}" for n, s in stray)
                 + "\n  이름을 tokens.css 전역 블록에 선언하거나, 부품 안 변수면 --_ 로 시작하는 이름으로 바꾼다")
