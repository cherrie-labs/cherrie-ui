"""상태 속성 이름 바꾸기(0.2 2단계). rules.json 의 "state" 절을 읽어 글에 적용한다.

migrate.py 가 불러 쓴다. 자동으로 바꾸는 꼴과 사람이 봐야 하는 꼴을 가른다.

자동으로 바꾼다.
- data-state="closing"                      → data-closing
- setAttribute("data-state", "closing")     → setAttribute("data-closing", "")
- data-state="done" 같은 목록의 진행 단계 값   → data-status="done"
- data-active                               → data-highlighted

알리기만 한다(notices).
- 목록에 없는 값이나 값 없이 이름만 읽고 지우는 data-state
- data-loading (aria-busy 로 옮기는 일은 마크업·스크립트·CSS 마다 꼴이 달라 손으로 한다)
- 위험 단추(cherrie-btn--danger)가 들었는데 role="alertdialog" 가 없는 <dialog>
"""
import re
from collections import Counter

NAME_TAIL = r"(?![A-Za-z0-9_-])"
DIALOG = re.compile(r"<dialog\b[^>]*>.*?</dialog>", re.S)


class StateRules:
    def __init__(self, spec):
        closing = spec["closing"]
        self.closing_to = closing["to"]
        # data-state="closing" · 'closing' · closing(따옴표 없음)
        self.closing_attr = re.compile(r"(?<![\w-])data-state=(?:\"closing\"|'closing'|closing" + NAME_TAIL + ")")
        self.closing_call = re.compile(r"""(["'])data-state\1(\s*,\s*)(["'])closing\3""")
        status = spec["status"]
        self.status_to = status["to"]
        values = "|".join(re.escape(v) for v in sorted(status["values"], key=lambda v: (-len(v), v)))
        self.status_attr = re.compile(r"(?<![\w-])data-state=(?P<q>[\"']?)(?P<v>" + values + r")(?P=q)" + NAME_TAIL)
        self.status_call = re.compile(r"""(["'])data-state\1(\s*,\s*)(["'])(""" + values + r""")\3""")
        self.renames = [(re.compile(r"(?<![\w-])" + re.escape(r["from"]) + NAME_TAIL), r["to"]) for r in spec["rename"]]
        self.notify = {n["pattern"]: n["reason"] for n in spec["notify"]}
        self.state_left = re.compile(r"(?<![\w-])data-state" + NAME_TAIL)
        self.loading_left = re.compile(r"(?<![\w-])data-loading" + NAME_TAIL)


def convert_states(text, rules):
    """(새 글, 종류별 개수)를 돌려준다."""
    counts = Counter()

    def sub(rx, repl, kind, s):
        def f(m):
            counts[kind] += 1
            return repl(m) if callable(repl) else repl
        return rx.sub(f, s)

    out = sub(rules.closing_call, lambda m: f'{m.group(1)}{rules.closing_to}{m.group(1)}{m.group(2)}{m.group(3)}{m.group(3)}', "state", text)
    out = sub(rules.closing_attr, rules.closing_to, "state", out)
    out = sub(rules.status_call, lambda m: f'{m.group(1)}{rules.status_to}{m.group(1)}{m.group(2)}{m.group(3)}{m.group(4)}{m.group(3)}', "state", out)
    out = sub(rules.status_attr, lambda m: f'{rules.status_to}={m.group("q")}{m.group("v")}{m.group("q")}', "state", out)
    for rx, to in rules.renames:
        out = sub(rx, to, "state", out)
    return out, counts


def notices(text, rules):
    """바꾼 뒤에도 사람이 봐야 하는 꼴을 {알림 이름: 개수}로 돌려준다."""
    found = Counter()
    n = len(rules.state_left.findall(text))
    if n:
        found["data-state"] = n
    n = len(rules.loading_left.findall(text))
    if n:
        found["data-loading"] = n
    for m in DIALOG.finditer(text):
        if "btn--danger" in m.group(0) and "alertdialog" not in m.group(0):
            found["alertdialog-missing"] += 1
    return found
