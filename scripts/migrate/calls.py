"""스크립트 호출 옮기기(rules.json call). migrate.py 가 전역 이름을 바꾼 뒤에 부른다.

- convert 의 호출만 바꾼다: Cherrie.<이름공간>.<메서드>(뿌리, 나머지…) -> Cherrie.get(뿌리)?.<새 메서드>(나머지…).
  첫 인자는 괄호·대괄호·중괄호·따옴표·템플릿 문자열을 세어 최상위 쉼표나 닫는 괄호까지로 자른다.
  인자가 없거나, 짝이 안 맞거나, 첫 인자가 전개(...args)면 바꾸지 않고 알린다(failReason).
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
# 인자 앞뒤에서 떼는 빈칸(JS 판과 같은 글자. str.strip() 의 기본값은 JS trim() 과 달라 쓰지 않는다)
SPACE = " \t\r\n\f\v"


def rc(pattern):
    return re.compile(pattern, re.ASCII)


def alternation(names):
    """긴 이름부터(같으면 사전 순) 잇는다. JS 판 longestFirst 와 같은 차례다"""
    return "|".join(re.escape(n) for n in sorted(names, key=lambda n: (-len(n), n)))


class CallRules:
    """rules.json 의 call 묶음을 읽어 둔다. g 는 바꾼 뒤의 전역 이름(Cherrie)"""

    def __init__(self, data, g):
        self.g = g
        self.convert = {ns: dict(m) for ns, m in data.get("convert", {}).items()}
        self.statement = dict(data.get("statement", {}))
        self.notify = {ns: dict(m) for ns, m in data.get("notify", {}).items()}
        self.removed = set(data.get("removed", []))
        self.removed_reason = data.get("removedReason", "")
        self.fail_reason = data.get("failReason", "")
        names = set(self.convert) | set(self.notify) | self.removed | {k.split(".")[0] for k in self.statement}
        self.call_re = rc(r"(?<![" + ID_CHAR + r"])" + re.escape(g) + r"\.(" + alternation(names) + r")(?![" + ID_CHAR + r"])"
                          r"(?:\.([" + ID_START + r"][" + ID_CHAR + r"]*))?")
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
    """i 는 여는 괄호 다음 자리. (첫 최상위 쉼표 자리 또는 None, 닫는 괄호 자리). 짝이 안 맞으면 None"""
    stack = ["("]
    comma = None
    while i < len(s):
        c = s[i]
        top = stack[-1]
        if top == "`":
            if c == "\\":
                i += 2
            elif c == "`":
                stack.pop()
                i += 1
            elif c == "$" and s.startswith("{", i + 1):
                stack.append("${")
                i += 2
            else:
                i += 1
            continue
        if c in "\"'":
            nxt = skip_string(s, i)
            if nxt is None:
                return None
            i = nxt
            continue
        if c == "`" or c in "([{":
            stack.append(c)
        elif c in CLOSERS:
            if top != CLOSERS[c] and not (c == "}" and top == "${"):
                return None
            stack.pop()
            if not stack:
                return comma, i
        elif c == "," and len(stack) == 1 and comma is None:
            comma = i
        i += 1
    return None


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
    comma, close = args
    first = text[paren:close if comma is None else comma].strip(SPACE)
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
        if new is not None:
            done = rewrite(text, paren, args, new, rules, counts, note)
            if done is not None:
                out.append(done)
                counts["call"] += 1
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
