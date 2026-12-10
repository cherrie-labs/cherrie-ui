"""상태 속성 이름 바꾸기(0.2 2단계). rules.json 의 "state" 절을 읽어 글에 적용한다.

migrate.py 가 불러 쓴다. 자동으로 바꾸는 꼴과 사람이 봐야 하는 꼴을 가른다.

자동으로 바꾼다.
- data-state="closing"                      → data-closing
- setAttribute("data-state", "closing")     → setAttribute("data-closing", "")
- data-state="done" 같은 목록의 진행 단계 값   → data-status="done"
- data-active                               → data-highlighted (목록 상자류 줄에서만. 그 밖은 알림)
- data-current="2" (Stepper 루트 숫자 값)    → data-step="2"
- 부위 이름표: rules.json state.parts.classes 의 클래스(cherrie-chat__msg …)를 단 시작 태그에 data-cherrie-part 가 없으면 단다
  (헤드리스 대화 묶음이 메시지·글·다시 보내기·멈추기를 클래스 없이 이 이름표로 찾는다)

알리기만 한다(notices).
- 목록에 없는 값이나 값 없이 이름만 읽고 지우는 data-state
- data-loading (aria-busy 로 옮기는 일은 마크업·스크립트·CSS 마다 꼴이 달라 손으로 한다)
- 읽는 쪽 JS: dataset.state·active·loading 와 getAttribute("data-state") 는 바꾸지 않고 늘 알린다(HTML 만 바뀌고 스크립트가 남는 조용한 깨짐을 막는다)
- 목록 상자류가 아닌 줄의 data-active, FilterBar 토글의 data-active
- data-open="false"·setAttribute("data-open", String(…)) 꼴(값이 false 여도 [data-open] 이 걸려 툴팁이 뜬다)
- 위험 단추(cherrie-btn--danger)가 들었는데 role="alertdialog" 가 없는 <dialog>
- alertdialog 이거나 위험 단추가 든 <dialog> 에 취소 단추 data-cherrie-part="cancel" 이 없는 꼴(없으면 첫 초점이 대화상자 자체로 간다)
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
        self.renames = [(re.compile(r"(?<![\w-])" + re.escape(r["from"]) + NAME_TAIL), r["to"], re.compile(r["onlyLineWith"]) if r.get("onlyLineWith") else None) for r in spec["rename"]]
        step = spec["step"]
        self.step_to = step["to"]
        self.step_attr = re.compile(r"(?<![\w-])" + re.escape(step["from"]) + r"=(?P<q>[\"']?)(?P<v>\d+)(?P=q)" + NAME_TAIL)
        self.filter_toggle = re.compile(r"sheet-toggle")
        self.active_left = re.compile(r"(?<![\w-])data-active" + NAME_TAIL)
        self.dataset_read = re.compile(r"dataset\.(?:state|active|loading)(?![\w])|dataset\[\s*[\"'](?:state|active|loading)[\"']")
        self.open_value = re.compile(r"data-open=[\"']?false|[\"']data-open[\"']\s*,\s*(?:String\(|[\"']?(?:true|false)[\"']?\s*\))")
        self.notify = {n["pattern"]: n["reason"] for n in spec["notify"]}
        self.state_left = re.compile(r"(?<![\w-])data-state" + NAME_TAIL)
        self.part_classes = dict((spec.get("parts") or {}).get("classes") or {})
        self.loading_left = re.compile(r"(?<![\w-])data-loading" + NAME_TAIL)
        self.tooltip_side = re.compile(r"(?<![\w-])cherrie-tooltip--(?:bottom|start|end)(?![\w-])")


OPEN_TAG = re.compile(r"<([A-Za-z][\w-]*)(\s[^<>]*?)?(/?)>")
CLASS_ATTR = re.compile(r"(?<![\w-])class(?:Name)?=([\"'])(.*?)\1")


def label_parts(text, rules, counts=None):
    """부위 이름표 달기. 클래스 토큰이 rules.part_classes 에 있고 data-cherrie-part 가 없는 시작 태그에 단다."""
    if not rules.part_classes:
        return text

    def f(m):
        attrs = m.group(2) or ""
        if "data-cherrie-part" in attrs:
            return m.group(0)
        c = CLASS_ATTR.search(attrs)
        if not c:
            return m.group(0)
        part = next((rules.part_classes[t] for t in c.group(2).split() if t in rules.part_classes), None)
        if not part:
            return m.group(0)
        if counts is not None:
            counts["part"] += 1
        # 이름표는 class 바로 앞에 둔다
        at = c.start()
        return f"<{m.group(1)}{attrs[:at]}data-cherrie-part=\"{part}\" {attrs[at:]}{m.group(3)}>"

    return OPEN_TAG.sub(f, text)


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
    out = sub(rules.step_attr, lambda m: f'{rules.step_to}={m.group("q")}{m.group("v")}{m.group("q")}', "state", out)
    for rx, to, only in rules.renames:
        if only:
            out = "".join(sub(rx, to, "state", ln) if only.search(ln) else ln for ln in out.splitlines(keepends=True))
        else:
            out = sub(rx, to, "state", out)
    out = label_parts(out, rules, counts)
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
    for ln in text.splitlines():
        if rules.active_left.search(ln):
            found["filter-toggle-active" if rules.filter_toggle.search(ln) else "data-active"] += 1
    n = len(rules.dataset_read.findall(text))
    if n:
        found["dataset"] = n
    n = len(rules.open_value.findall(text))
    if n:
        found["data-open-value"] = n
    n = len(rules.tooltip_side.findall(text))
    if n:
        found["tooltip-side-class"] = n
    for m in DIALOG.finditer(text):
        if "btn--danger" in m.group(0) and "alertdialog" not in m.group(0):
            found["alertdialog-missing"] += 1
        if ("btn--danger" in m.group(0) or "alertdialog" in m.group(0)) and 'data-cherrie-part="cancel"' not in m.group(0):
            found["alertdialog-cancel"] += 1
    return found
