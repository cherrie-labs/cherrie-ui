"""스크립트 호출 옮기기(rules.json call). migrate.py 가 전역 이름을 바꾼 뒤에 부른다.

- convert 의 호출만 바꾼다: Cherrie.<이름공간>.<메서드>(뿌리, 나머지…) -> Cherrie.get(뿌리)?.<새 메서드>(나머지…).
  첫 인자는 괄호·대괄호·중괄호·따옴표·템플릿 문자열을 세고 주석(/* */, //)을 건너 최상위 쉼표나 닫는 괄호까지로 자른다.
  인자가 없거나, 짝이 안 맞거나, 첫 인자가 전개(...args)이거나, 인자에 정규식일 수 있는 / 가 있으면 바꾸지 않고 알린다(failReason).
  대상이 없을 때 돌려주는 값이 바뀌는 메서드(convertNotify)는 바꾸고 알린다.
- 문자열·주석 안에 적힌 호출은 바꾸지 않고 알린다(literalReason). 줄 안의 따옴표·주석과 앞줄에서 열린 /* 만 본다.
  HTML 사건 속성 값(onclick="…")은 스크립트로 본다.
- 전역을 구조 분해하거나(const { dialog } = Cherrie) ?.·[…]로 읽은 꼴(Cherrie?.dialog, Cherrie['dialog'])은 알리기만 한다(shapeReason).
- statement 의 호출(toast.show)은 반환값을 쓰지 않는 문장 꼴일 때만 이름만 바꾼다(Cherrie.toast.show(…); -> Cherrie.toast(…);).
- notify·removed 의 이름은 바꾸지 않고 알린다. 목록에 없는 이름(남은 전역)은 건드리지 않는다.
- 바꾼 결과(Cherrie.get(…))는 목록에 없어 다시 걸리지 않는다. 두 번 돌려도 같다.

JS 판(cli/migrate-calls.mjs)과 같은 답을 낸다. cli/test/parity.test.mjs 가 견준다.
"""
import re

ID_START = "A-Za-z_$"
ID_CHAR = "A-Za-z0-9_$"
CLOSERS = {")": "(", "]": "[", "}": "{"}
# 문장 꼴을 가를 때 앞뒤에 오면 식의 일부로 보는 글자
EXPR_BEFORE = "=+-*/%&|^,(?:<>![.~"
EXPR_AFTER = ".?[(+-*/%&|^,=<>`)]:"
# 인자 안에서 / 바로 앞의 코드 글자가 이것이거나 없으면 나눗셈이 아니라 정규식일 수 있다
REGEX_BEFORE = "(,=:[!&|?{};+-*%<>~^"
# 인자 앞뒤에서 떼는 빈칸(JS 판과 같은 글자. str.strip() 의 기본값은 JS trim() 과 달라 쓰지 않는다)
SPACE = " \t\r\n\f\v"


def rc(pattern):
    return re.compile(pattern, re.ASCII)


def alternation(names):
    """긴 이름부터(같으면 사전 순) 잇는다. JS 판 longestFirst 와 같은 차례다"""
    return "|".join(re.escape(n) for n in sorted(names, key=lambda n: (-len(n), n)))


class CallRules:
    """rules.json 의 call 묶음을 읽어 둔다. g 는 바꾼 뒤의 전역 이름(Cherrie), old 는 옛 전역 이름(Armatura)"""

    def __init__(self, data, g, old=None):
        self.g = g
        self.convert = {ns: dict(m) for ns, m in data.get("convert", {}).items()}
        self.statement = dict(data.get("statement", {}))
        self.notify = {ns: dict(m) for ns, m in data.get("notify", {}).items()}
        self.removed = set(data.get("removed", []))
        self.removed_reason = data.get("removedReason", "")
        self.fail_reason = data.get("failReason", "")
        self.convert_notify = {ns: dict(m) for ns, m in data.get("convertNotify", {}).items()}
        self.literal_reason = data.get("literalReason", "")
        self.shape_reason = data.get("shapeReason", "")
        names = set(self.convert) | set(self.notify) | self.removed | {k.split(".")[0] for k in self.statement}
        self.call_re = rc(r"(?<![" + ID_CHAR + r"])" + re.escape(g) + r"\.(" + alternation(names) + r")(?![" + ID_CHAR + r"])"
                          r"(?:\.([" + ID_START + r"][" + ID_CHAR + r"]*))?")
        alt = alternation(names)
        gs = alternation({g, old} if old else {g})
        # Cherrie?.dialog · Cherrie['dialog'] · Cherrie?.['dialog'] (옛 전역 Armatura 도). 전역 이름은 바꾸지 않는 꼴이다
        self.shape_re = rc(r"(?<![" + ID_CHAR + r".])(?:" + gs + r")[ \t]*(?:\?\.[ \t]*(?:" + alt + r")(?![" + ID_CHAR + r"])"
                           r"|(?:\?\.)?[ \t]*\[[ \t]*([\"'`])(?:" + alt + r")\1[ \t]*\])")
        # const { dialog } = Cherrie · let { toast: T } = window.Armatura
        self.destructure_re = rc(r"\{([^{}]*)\}[" + SPACE + r"]*=[" + SPACE + r"]*(?:(?:window|globalThis)[ \t]*\.[ \t]*)?(?:" + gs + r")(?![" + ID_CHAR + r".\[?])")
        self.names = names
        ev = dict(data.get("eventNotify", {}))
        self.event_notify = ev
        self.event_re = rc(r"(?<![A-Za-z0-9_.-])(?:ui|cherrie)-(" + alternation(ev) + r")(?![A-Za-z0-9_-])") if ev else None


def open_paren(s, i):
    """i 부터 빈칸·탭을 건너 ( 가 오면 그 다음 자리, 아니면 None"""
    while i < len(s) and s[i] in " \t":
        i += 1
    return i + 1 if i < len(s) and s[i] == "(" else None


def skip_string(s, i):
    """s[i] 가 여는 따옴표. 닫는 따옴표 다음 자리, 줄이 끝나거나 글이 끝나면 None"""
    q = s[i]
    j = i + 1
    while j < len(s):
        c = s[j]
        if c == "\\":
            j += 2
            continue
        if c == q:
            return j + 1
        if c in "\r\n":
            return None
        j += 1
    return None


def split_args(s, i):
    """i 는 여는 괄호 다음 자리. (첫 최상위 쉼표 자리 또는 None, 닫는 괄호 자리, 첫 인자에 // 주석이 있는가).
    짝이 안 맞거나 주석이 닫히지 않거나 정규식일 수 있는 / 가 있으면 None"""
    stack = ["("]
    comma = None
    line_comment = False
    prev = "("  # 마지막으로 본 빈칸 아닌 코드 글자
    while i < len(s):
        c = s[i]
        top = stack[-1]
        if top == "`":
            if c == "\\":
                i += 2
            elif c == "`":
                stack.pop()
                prev = c
                i += 1
            elif c == "$" and s.startswith("{", i + 1):
                stack.append("${")
                prev = "{"
                i += 2
            else:
                i += 1
            continue
        if c in "\"'":
            nxt = skip_string(s, i)
            if nxt is None:
                return None
            prev = c
            i = nxt
            continue
        if c == "/" and s.startswith("/", i + 1):
            ends = [k for k in (s.find("\n", i), s.find("\r", i)) if k >= 0]
            if not ends:
                return None
            line_comment = line_comment or comma is None
            i = min(ends)
            continue
        if c == "/" and s.startswith("*", i + 1):
            end = s.find("*/", i + 2)
            if end < 0:
                return None
            i = end + 2
            continue
        if c == "/" and prev in REGEX_BEFORE:
            return None
        if c not in SPACE:
            prev = c
        if c == "`" or c in "([{":
            stack.append(c)
        elif c in CLOSERS:
            if top != CLOSERS[c] and not (c == "}" and top == "${"):
                return None
            stack.pop()
            if not stack:
                return comma, i, line_comment
        elif c == "," and len(stack) == 1 and comma is None:
            comma = i
        i += 1
    return None


# HTML 사건 속성(onclick="…")의 값을 여는 따옴표 앞. 그 값은 스크립트다
ON_ATTR = rc(r"(?<![A-Za-z0-9_-])on[a-z]+[ \t]*=[ \t]*$")


def template_at(s, i, start):
    """s[i] 가 여는 `. start 가 글자 부분이면 "string", ${ } 안이면 None, 템플릿이 start 앞에서 닫히면 닫는 ` 다음 자리"""
    j, depth = i + 1, 0
    while j < len(s) and j < start:
        c = s[j]
        if depth == 0 and c == "\\":
            j += 2
            continue
        if depth == 0 and c == "`":
            return j + 1
        if depth == 0 and c == "$" and s.startswith("{", j + 1):
            depth = 1
            j += 2
            continue
        if depth and c in "{}":
            depth += 1 if c == "{" else -1
        j += 1
    return "string" if depth == 0 else None


def line_literal(s, ls, start):
    """ls(줄 머리)부터 start 앞까지 읽어 start 가 문자열·주석 안이면 "string"·"comment", 코드면 None"""
    i, attr = ls, None
    while i < start:
        c = s[i]
        if attr is not None and c == attr:
            attr = None
            i += 1
            continue
        if c == "/" and s.startswith("/", i + 1):
            return "comment"
        if c == "/" and s.startswith("*", i + 1):
            end = s.find("*/", i + 2)
            if end < 0 or end + 2 > start:
                return "comment"
            i = end + 2
            continue
        if c in "\"'":
            if attr is None and ON_ATTR.search(s[ls:i]):
                attr = c
                i += 1
                continue
            end = skip_string(s, i)
            if end is None or end > start:
                return "string"
            i = end
            continue
        if c == "`":
            end = template_at(s, i, start)
            if not isinstance(end, int):
                return end
            i = end
            continue
        i += 1
    return None


def literal_at(s, start):
    """s[start] 가 문자열·주석 안인가. 앞줄에서 열려 닫히지 않은 /* 와 같은 줄의 따옴표·주석만 본다"""
    ls = max(s.rfind("\n", 0, start), s.rfind("\r", 0, start)) + 1
    opened = s.rfind("/*", 0, ls)
    if opened >= 0 and s.rfind("*/", 0, ls) < opened + 2:
        ols = max(s.rfind("\n", 0, opened), s.rfind("\r", 0, opened)) + 1
        if line_literal(s, ols, opened) is None:
            end = s.find("*/", ls)
            if end < 0 or end + 2 > start:
                return "comment"
            return line_literal(s, end + 2, start)
    return line_literal(s, ls, start)


def is_statement(s, start, close):
    """s[start:close+1] 이 반환값을 쓰지 않는 문장 하나인가(앞이 문장 시작, 뒤가 ;·}·줄 끝)"""
    i, crossed = start - 1, False
    while i >= 0 and s[i] in " \t\r\n":
        crossed = crossed or s[i] in "\r\n"
        i -= 1
    if i >= 0 and s[i] not in ";{})" and not (crossed and s[i] not in EXPR_BEFORE):
        return False
    j = close + 1
    while j < len(s) and s[j] in " \t":
        j += 1
    if j < len(s) and s[j] in ";}":
        return True
    if j < len(s) and s[j] not in "\r\n":
        return False
    while j < len(s) and s[j] in " \t\r\n":
        j += 1
    return j >= len(s) or s[j] not in EXPR_AFTER


def reason_for(rules, ns, member):
    """바꾸지 않는 이름의 알림 문장. 목록에 없으면 빈 글(남은 전역)"""
    own = rules.notify.get(ns, {})
    reason = (own.get(member) if member else None) or own.get("*")
    return reason or (rules.removed_reason if ns in rules.removed else "")


def rewrite(text, paren, args, new, rules, counts, note):
    """convert 의 호출 하나를 Cherrie.get(뿌리)?.<새 메서드>(나머지) 로. 첫 인자를 못 읽으면 None"""
    if not args:
        return None
    comma, close, line_comment = args
    raw = text[paren:close if comma is None else comma]
    # 첫 인자가 // 주석을 품으면 끝 줄바꿈을 남긴다(지우면 닫는 괄호가 주석에 묻힌다)
    first = raw.lstrip(SPACE).rstrip(" \t") if line_comment else raw.strip(SPACE)
    if not first or first.startswith("..."):
        return None
    rest = "" if comma is None else text[comma + 1:close].lstrip(SPACE)
    root = convert_calls(first, rules, counts, note)
    tail = convert_calls(rest, rules, counts, note)
    return f"{rules.g}.get({root})?.{new}({tail})"


def convert_calls(text, rules, counts, note):
    """text 의 옛 호출을 옮긴 새 글. 바꾼 수는 counts['call'], 알릴 것은 note(이유, 글)로 남긴다"""
    out, pos = [], 0
    while True:
        m = rules.call_re.search(text, pos)
        if not m:
            break
        ns, member, what = m.group(1), m.group(2), m.group(0)
        start, end = m.start(), m.end()
        out.append(text[pos:start])
        paren = open_paren(text, end)
        args = split_args(text, paren) if paren is not None else None
        new = rules.convert.get(ns, {}).get(member) if member else None
        sure = new is not None or (member and f"{ns}.{member}" in rules.statement)
        if sure and literal_at(text, start):
            note(rules.literal_reason, what)
            out.append(what)
            pos = end
            continue
        if new is not None:
            done = rewrite(text, paren, args, new, rules, counts, note)
            if done is not None:
                out.append(done)
                counts["call"] += 1
                changed = rules.convert_notify.get(ns, {}).get(member)
                if changed:
                    note(changed, what)
                pos = args[1] + 1
                continue
            note(rules.fail_reason, what)
        elif member and f"{ns}.{member}" in rules.statement and args and is_statement(text, start, args[1]):
            out.append(f"{rules.g}.{rules.statement[ns + '.' + member]}")
            counts["call"] += 1
            pos = end
            continue
        else:
            reason = reason_for(rules, ns, member)
            if reason:
                note(reason, what)
        out.append(what)
        pos = end
    out.append(text[pos:])
    return "".join(out)


def event_notices(text, rules):
    """0.1 이 함께 보내던 붙임표 사건 이름: [(이유, 글)]"""
    if not rules.event_re:
        return []
    return [(rules.event_notify[m.group(1)], m.group(0)) for m in rules.event_re.finditer(text)]


def shape_notices(text, rules):
    """바꾸지 않는 꼴(구조 분해, ?.·[…]로 읽은 이름공간): [(이유, 글)]. 글의 빈칸 줄은 빈칸 하나로 줄인다"""
    flat = lambda t: re.sub("[" + SPACE + "]+", " ", t)
    out = [(rules.shape_reason, flat(m.group(0))) for m in rules.shape_re.finditer(text)]
    for m in rules.destructure_re.finditer(text):
        keys = re.findall("[" + ID_START + "][" + ID_CHAR + "]*", m.group(1))
        if any(k in rules.names for k in keys):
            out.append((rules.shape_reason, flat(m.group(0))))
    return out
