"""부품마다 「React로 쓰기」 자료를 만든다(build.py · agents.py 가 부른다). 표준 라이브러리만 쓴다.

손으로 쓴 예시를 두지 않는다. 세 원천에서 뽑는다.
  - src/react/index.d.ts: @cherrie-labs/ui/react 가 내보내는 부품 · 부위 · 태그 · 변형 prop · 공급자 prop · 명령형 API. 공개 범위는 이 파일이 정한다
    (대응표에 있어도 여기 없는 부위는 생성 부품이 스스로 그리는 부위라 싣지 않는다)
  - src/partmap/<부품>.json: 부위의 부모(in) · 클래스 · 설명(note)
  - components/<폴더>/preview.html: 감싸개 부위(Table.Wrap, TextField.Field)가 부품 자신을 감싸는지

부위 구조 코드는 그대로 `return ( … )` 안에 넣을 수 있는 꼴로 만든다(test_react_doc.py 가 tsc 로 본다).
  - 코드 하나는 뿌리가 하나다. 서로 무관한 최상위 부위는 코드를 따로 낸다
  - 미리보기에서 부품 자신을 감싸는 최상위 부위는 바깥에 둔다
  - 대응표의 나무(in)는 해부 나무라 DOM 과 다를 수 있다. 표·svg·목록처럼 부모가 정해진 요소는 사이에 HTML 요소(`<thead><tr>`)를 적어 유효한 DOM 으로 만든다

React 부품 이름과 컴포넌트 폴더 이름이 다를 수 있다(Sidebar ↔ SidebarNav). 폴더는 이름 → 스크립트 표지(data-cherrie) → 클래스 블록 순으로 찾고,
어느 폴더에도 이어지지 않는 내보내기가 있으면 멈춘다(조용히 빠뜨리지 않는다).

build() 가 돌려주는 꼴(폴더 이름 → 자료 목록). 자료 하나:
  {"name": "Dialog", "import": "import { Dialog } from \\"@cherrie-labs/ui/react\\";", "static": False, "examples": ["<Dialog>…</Dialog>"],
   "parts": [{"name": "Dialog.Content", "tag": "div", "classes": "cherrie-dialog", "props": ["size?: \\"lg\\" | \\"full\\""], "note": "…"}],
   "provider": {"options": ["alert?: boolean", …], "control": [{"value": "open", "default": "defaultOpen", "change": "onOpenChange"}], "api": ["open", "close"]}}
"""
import functools
import json
import re
from html.parser import HTMLParser
from pathlib import Path

from public_scope import clean_md

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
DTS = ROOT / "src" / "react" / "index.d.ts"
SPEC_TYPES = ROOT / "src" / "headless" / "core" / "spec-types.d.ts"
PARTMAP = ROOT / "src" / "partmap"
COMP = ROOT / "components"
PACKAGE = "@cherrie-labs/ui/react"

DECL = re.compile(r"^export declare const (\w+): (.*?)(?=^export |^type |^/\*\* |\Z)", re.S | re.M)
PART_LINE = re.compile(r"^  (\w+): (.+);$", re.M)
TAG = re.compile(r'(?:ComponentPropsWithoutRef|StaticPart)<"(\w+)"')
# 내용을 받지 않는 태그. 부위 구조 코드에서 닫는 태그 없이 적는다
VOID = {"input", "img", "hr", "br", "col", "source", "area", "wbr", "track", "embed"}
SECTIONS = {"thead", "tbody", "tfoot"}
# 글자를 바로 둘 수 없는 요소 → 내용을 담는 자식 요소
LEAF_FILL = {"table": ["tbody", "tr", "td"], "thead": ["tr", "th"], "tbody": ["tr", "td"], "tfoot": ["tr", "td"], "tr": ["td"],
             "ul": ["li"], "ol": ["li"], "select": ["option"]}
SVG_SHAPES = {"polyline", "path", "circle", "rect", "line", "polygon", "ellipse", "g"}
# 공개 쪽에 싣지 않는 설명 문장: 구현 파일 경로 · 파일 이름 · 저장소 안 도구 이야기
INTERNAL = re.compile(r"(?:src|scripts|tools|dist)/|\b[\w-]+\.(?:mjs|js|py|json|css)\b|00-core|생성기|대응표|디자인 묶음|decorate|VNode|\bgenerate\b")


# ── index.d.ts 읽기 ─────────────────────────────

def plain_prop(prop):
    """선언의 `a?: X | undefined`, `b?: ((v: T) => void) | undefined` → 문서에 적는 `a?: X`, `b?: (v: T) => void`"""
    prop = re.sub(r" \| undefined$", "", prop)
    return re.sub(r"^(\w+\??: )\((.*\) => .*)\)$", r"\1\2", prop)


def split_props(body):
    """`a?: X; b?: (v: T) => void` 를 깊이 0 의 `;` 에서 가른다. 선택 prop 에 붙은 `| undefined` 는 뗀다"""
    return [plain_prop(p) for p in split_raw(body)]


def split_raw(body):
    """깊이 0 의 `;` 에서 가르기만 한다"""
    out, depth, cur = [], 0, ""
    for i, ch in enumerate(body):
        if ch in "({<[":
            depth += 1
        elif ch in ")}]" or (ch == ">" and body[i - 1:i] != "="):
            depth -= 1
        if ch == ";" and depth == 0:
            out.append(cur.strip())
            cur = ""
        else:
            cur += ch
    out.append(cur.strip())
    return [p for p in out if p]


def braces(text, start):
    """text[start] 의 `{` 와 짝인 `}` 사이 글. 짝이 없으면 빈 글"""
    depth = 0
    for i in range(start, len(text)):
        if text[i] == "{":
            depth += 1
        elif text[i] == "}":
            depth -= 1
            if depth == 0:
                return text[start + 1:i]
    return ""


def angles(text, start):
    """text[start] 의 `<` 와 짝인 `>` 사이 글(화살표 `=>` 의 `>` 는 세지 않는다). 짝이 없으면 빈 글"""
    depth = 0
    for i in range(start, len(text)):
        if text[i] == "<":
            depth += 1
        elif text[i] == ">" and text[i - 1:i] != "=":
            depth -= 1
            if depth == 0:
                return text[start + 1:i]
    return ""


def own_props(type_text):
    """부위 타입 → (그 부위만의 prop(변형), 자식을 받지 않는가). as · 네이티브 속성은 뺀다.
    변형이 없는 꼴(`StaticPart<"div">` 처럼 인자가 하나)도 받는다"""
    body = ""
    at = type_text.find("StaticPart<")
    if at >= 0:
        inner = angles(type_text, at + len("StaticPart"))
        brace = inner.find("{")
        body = braces(inner, brace) if brace >= 0 else ""
    else:
        at = type_text.find("{ as?: React.ElementType")
        body = braces(type_text, at) if at >= 0 else ""
    props = split_props(body)
    return [p for p in props if not p.startswith(("as?:", "children?: never"))], any(p.startswith("children?: never") for p in props)


SPEC_TYPE = re.compile(r"^export type (\w+) = (.*?);\n(?=\n|\Z)", re.S | re.M)


def spec_types():
    """코어 명세의 타입 선언(spec-types.d.ts) → {이름: 타입 글}"""
    return dict(SPEC_TYPE.findall(SPEC_TYPES.read_text()))


def member_names(text):
    """타입 글에서 가장 바깥 중괄호의 멤버 이름(`open: () => void` 의 open). 안쪽 타입의 열쇠는 세지 않는다"""
    out, depth, at_member = [], 0, False
    i = 0
    while i < len(text):
        ch = text[i]
        if ch == "=" and text[i:i + 2] == "=>":
            i += 2
            continue
        if ch in "{([<":
            depth += 1
            at_member = ch == "{" and depth == 1
        elif ch in "})]>":
            depth -= 1
        elif depth == 1 and ch in ",;":
            at_member = True
        elif depth == 1 and at_member and not ch.isspace():
            m = re.match(r"(\w+)\??:", text[i:])
            if m:
                out.append(m.group(1))
            at_member = False
        i += 1
    return out


def api_names(expr, types):
    """명령형 API 타입 글(`DialogApi & { snap: … }`) → 메서드 이름. 가리키는 <부품>Api 타입은 따라가 푼다"""
    names = []
    for ref in re.findall(r"(?<![\w.])(\w+Api)\b", re.sub(r"\{.*\}", "", expr, flags=re.S)):
        names += api_names(types.get(ref, ""), types)
    return names + member_names(expr)


def provider(head):
    """공급자 선언의 앞부분 → (옵션 · 제어 값 prop, 명령형 API 이름). 제네릭 없는 `ProviderProps` 와 prop 없는 꼴도 받는다.
    API 이름은 선언이 가리키는 명세 타입(`SpecApi<DialogSpec>`)의 첫 타입 인자(명령형 API)에서 읽는다"""
    at = head.find("ProviderProps")
    if at < 0:
        return [], []
    api, rest = [], head[at + len("ProviderProps"):]
    if rest.startswith("<"):
        inner = angles(rest, 0)
        spec = re.search(r"SpecApi<(\w+)>", inner)
        if spec:
            types = spec_types()
            body = types.get(spec.group(1), "")
            first = re.match(r"ComponentSpec<\s*(.*?),\n", body, re.S)
            api = list(dict.fromkeys(api_names(first.group(1), types))) if first else []
        rest = rest[len(inner) + 2:]
    brace = rest.find("{")
    return (split_props(braces(rest, brace)) if brace >= 0 else []), api


def dts_text():
    """공개 선언 전부. 선언은 부품마다 한 파일(src/react/<부품>.d.ts)이고 index.d.ts 가 다시 내보낸다. 내보낸 순서로 이어 붙인다"""
    # 줄마다 부품 이름이 먼저 오고 부위의 이름 붙은 내보내기(DialogTrigger …)가 뒤따른다
    names = re.findall(r'^export \{ (\w+)(?:, \w+)* \} from "\./\1\.js";$', DTS.read_text(), re.M)
    return "\n".join((DTS.parent / f"{n}.d.ts").read_text() for n in names)


def declarations(text=None):
    """index.d.ts 의 부품 선언 → {이름: {static, tag, props, parts:[(이름, tag, props, 자식 없음)], provider}}"""
    text = dts_text() if text is None else text
    out = {}
    for name, body in DECL.findall(text):
        # 부위의 이름 붙은 내보내기(`DialogTrigger: (typeof Dialog)["Trigger"]`)는 부품이 아니다
        if body.lstrip().startswith("(typeof "):
            continue
        static = body.lstrip().startswith("StaticPart<")
        sep = "& {\n" if static else ") => React.ReactElement) & {\n"
        head, _, tail = body.partition(sep)
        parts = []
        for part, type_text in PART_LINE.findall(tail):
            if part == "Headless" or "useApi" in part:
                continue
            tag = TAG.search(type_text)
            props, childless = own_props(type_text)
            parts.append((part, tag.group(1) if tag else "div", props, childless))
        item = {"static": static, "parts": parts}
        if static:
            tag = TAG.search(head)
            props, childless = own_props(head)
            item.update(tag=tag.group(1) if tag else "div", props=props, childless=childless)
        else:
            props, api = provider(head)
            item["provider"] = {"props": props, "api": api}
        out[name] = item
    return out


def control_values(props):
    """공급자 prop 에서 제어 값 세 짝(<이름> · default<이름> · on<이름>Change)을 묶는다. 나머지는 옵션이다"""
    names = {p.split("?:")[0].split(":")[0].strip(): p for p in props}
    control, used = [], set()
    for n in names:
        cap = n[0].upper() + n[1:]
        if f"default{cap}" in names and f"on{cap}Change" in names:
            control.append({"value": n, "default": f"default{cap}", "change": f"on{cap}Change"})
            used.update((n, f"default{cap}", f"on{cap}Change"))
    return control, [names[n] for n in names if n not in used]


# ── 대응표 읽기 ─────────────────────────────

def partmaps():
    """대응표 → {부품 이름: 대응표}"""
    out = {}
    for f in sorted(PARTMAP.glob("*.json")):
        data = json.loads(f.read_text())
        out[data["component"]] = data
    return out


def public_name(key, spec):
    """대응표 부위의 프레임워크용 이름. name 이 없으면 부위 이름의 낙타 대문자(코어 부위 이름 그대로)"""
    if spec.get("main"):
        return None
    return spec.get("name") or re.sub(r"(?:^|-)([a-z])", lambda m: m.group(1).upper(), key)


def tree(decl, pmap):
    """해부 나무: 공개 부위를 대응표의 in 을 따라 엮는다. 공개하지 않는 부모는 건너뛰어 가장 가까운 공개 조상에 붙인다.
    돌려주는 것: (부모 → 자식 이름들, 공개 이름 → 대응표 열쇠, 부품 자신인 열쇠). 부모는 공개 이름 · "__main__"(부품 자신) · None(맨 바깥)"""
    specs = pmap["parts"]
    exported = {p[0] for p in decl["parts"]}
    by_name = {}
    for key, spec in specs.items():
        n = public_name(key, spec)
        if n in exported and n not in by_name:
            by_name[n] = key
    main = next((k for k, s in specs.items() if s.get("main")), None)

    def parent(key):
        seen = set()
        cur = specs[key].get("in")
        while cur and cur not in seen:
            seen.add(cur)
            if cur == main:
                return "__main__"
            pn = public_name(cur, specs[cur]) if cur in specs else None
            if pn in by_name and by_name[pn] == cur:
                return pn
            cur = specs.get(cur, {}).get("in")
        return None

    children = {}
    for n, key in by_name.items():
        children.setdefault(parent(key), []).append(n)
    return children, by_name, main


def public_note(note):
    """대응표 note 가운데 공개 쪽에 실을 문장만. 저장소 개발용 글(public_scope)과 구현 파일 이야기가 든 문장은 뺀다"""
    note = clean_md(note or "").strip()
    keep = [s for s in re.split(r"(?<=\.)\s+", note) if s and not INTERNAL.search(s)]
    return " ".join(keep)


# ── 폴더 잇기 ─────────────────────────────

def folders(names, maps):
    """React 부품 이름 → 컴포넌트 폴더 이름. 이름이 같은 폴더 → 그 명세의 data-cherrie 표지를 가진 폴더 → 부위 클래스의 블록을 가장 많이 가진 폴더.
    이어지지 않는 이름이 있으면 멈춘다"""
    from usage import block, markers
    dirs = sorted(d.name for d in COMP.iterdir() if d.is_dir() and not d.name.startswith("Template") and (d / "preview.html").exists())
    marks = markers(dirs)
    out, lost = {}, []
    for n in names:
        if n in marks:
            out[n] = n
            continue
        spec = maps[n].get("headless")
        hit = [d for d in dirs if spec and spec in marks[d]["dataUi"]]
        if not hit:
            vote = {}
            for p in maps[n]["parts"].values():
                for c in (p.get("class") or "").split():
                    for d in dirs:
                        if block(c) in marks[d]["blocks"]:
                            vote[d] = vote.get(d, 0) + 1
            hit = sorted(vote, key=lambda d: (-vote[d], d))
        if hit:
            out[n] = hit[0]
        else:
            lost.append(n)
    if lost:
        raise SystemExit("react_doc.py: @cherrie-labs/ui/react 가 내보내는데 실을 컴포넌트 폴더를 못 찾은 부품: " + ", ".join(lost)
                         + ". 폴더 이름을 맞추거나 folders() 의 잇는 규칙을 더한다")
    return out


class Contains(HTMLParser):
    """미리보기 HTML 에서 (조상 클래스, 자손 클래스) 짝을 모은다"""

    def __init__(self):
        super().__init__()
        self.stack, self.pairs = [], set()

    def handle_starttag(self, tag, attrs):
        cls = [c for c in (dict(attrs).get("class") or "").split() if c.startswith("cherrie-")]
        for _, above in self.stack:
            for a in above:
                for c in cls:
                    self.pairs.add((a, c))
        if tag not in VOID:
            self.stack.append((tag, cls))

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                del self.stack[i:]
                break


def contains(folder):
    p = Contains()
    p.feed((COMP / folder / "preview.html").read_text())
    return p.pairs


# ── 부위 구조 코드 ─────────────────────────────

class Node:
    def __init__(self, label, tag, kids=None, closed=False):
        self.label, self.tag, self.kids, self.closed = label, tag, kids or [], closed

    def copy(self, kids):
        return Node(self.label, self.tag, kids, self.closed)


def wrap_path(parent, child):
    """parent 요소 바로 아래에 child 요소를 둘 때 사이에 있어야 하는 HTML 요소들(없으면 빈 목록)"""
    if parent == "table":
        if child in SECTIONS or child in ("caption", "colgroup"):
            return []
        return {"tr": ["tbody"], "th": ["thead", "tr"], "td": ["tbody", "tr"]}.get(child, ["thead", "tr", "th"])
    if parent in SECTIONS:
        cell = "th" if parent == "thead" else "td"
        return [] if child == "tr" else ["tr"] if child in ("th", "td") else ["tr", cell]
    if parent == "tr":
        return [] if child in ("th", "td") else ["td"]
    if child in SECTIONS:
        return ["table"]
    if child == "tr":
        return ["table", "tbody"]
    if child in ("th", "td"):
        return ["table", "tbody", "tr"]
    if child in SVG_SHAPES and parent not in ("svg", "g"):
        return ["svg"]
    if child == "li" and parent not in ("ul", "ol", "menu"):
        return ["ul"]
    if child == "option" and parent not in ("select", "optgroup", "datalist"):
        return ["select"]
    return []


def fix_dom(node):
    """해부 나무를 유효한 DOM 으로 고친다. 표의 행 부위는 머리 · 본문 부위 안으로 옮기고, 부모가 정해진 요소는 사이 요소를 적는다"""
    kids = list(node.kids)
    if node.tag == "table":
        sections = [k for k in kids if k.tag in SECTIONS]
        rows = [k for k in kids if k.tag == "tr"]
        if sections and rows:
            kids = [k for k in kids if k.tag != "tr"]
            for s in sections:
                moved = []
                for r in rows:
                    part = [c for c in r.kids if (c.tag == "th") == (s.tag == "thead")]
                    if part or not r.kids:
                        moved.append(r.copy(part))
                s.kids = moved + s.kids
    out = []
    for k in kids:
        at = out
        for tag in wrap_path(node.tag, k.tag):
            hit = next((n for n in at if n.label == tag and n.tag == tag), None)
            if not hit:
                hit = Node(tag, tag)
                at.append(hit)
            at = hit.kids
        at.append(k)
    node.kids = out
    if not node.kids and not node.closed and node.tag in LEAF_FILL:
        # 글자를 바로 둘 수 없는 요소(행 · 목록)는 내용 자리를 그 자식 요소로 적는다
        at = node
        for tag in LEAF_FILL[node.tag]:
            at.kids = [Node(tag, tag)]
            at = at.kids[0]
    for k in node.kids:
        fix_dom(k)
    return node


def dom_problems(node, path=""):
    """고친 뒤에도 남은 잘못된 부모·자식 짝(있으면 build 가 멈춘다)"""
    out = []
    for k in node.kids:
        if node.tag is not None and wrap_path(node.tag, k.tag):
            out.append(f"{path}<{node.label}> 바로 아래 <{k.label}>({k.tag})")
        out += dom_problems(k, f"{path}<{node.label}> ")
    return out


def render(node, depth=0):
    pad = "  " * depth
    if node.closed or node.tag in VOID or (node.tag in SVG_SHAPES and node.tag != "g" and not node.kids):
        return [f"{pad}<{node.label} />"]
    if not node.kids:
        return [f"{pad}<{node.label}>…</{node.label}>"]
    return [f"{pad}<{node.label}>"] + [l for k in node.kids for l in render(k, depth + 1)] + [f"{pad}</{node.label}>"]


def examples(component, decl, pmap, pairs):
    """부위 구조 코드 목록. 하나하나가 뿌리 하나짜리 JSX 다"""
    children, by_name, main = tree(decl, pmap)
    specs = pmap["parts"]
    info = {p[0]: p for p in decl["parts"]}

    def build(n):
        _, tag, _, childless = info[n]
        return Node(f"{component}.{n}", tag, [build(k) for k in children.get(n, [])], childless or bool(specs[by_name[n]].get("icon")))

    first_class = lambda key: ((specs.get(key, {}).get("class") or "").split() or [None])[0]
    roots = []
    if decl["static"]:
        me = Node(component, decl.get("tag", "div"), [build(k) for k in children.get("__main__", [])], decl.get("childless", False))
        alone = True
        tops = {n: build(n) for n in children.get(None, [])}
        # 미리보기에서 다른 최상위 부위 안에만 놓이는 부위는 그 안으로 옮긴다(Heading.Eyebrow 는 Heading.Group 안)
        for n in list(tops):
            cn = first_class(by_name[n])
            home = next((m for m in tops if m != n and cn and (first_class(by_name[m]), cn) in pairs
                         and (cn, first_class(by_name[m])) not in pairs and tops[m].tag not in VOID and not tops[m].closed), None)
            if home:
                tops[home].kids.append(tops.pop(n))
        for n, w in tops.items():
            if (first_class(by_name[n]), first_class(main)) in pairs and w.tag not in VOID and not w.closed:
                # 감싸개: 부품 자신을 안에 둔다. 라벨이 있으면 그 뒤에 둔다(라벨 → 칸 순서)
                # 안으로 옮겨 온 부위 가운데 부품 자신을 감싸는 것이 있으면 그 안에 둔다(Heading.Group > Heading.Row > Heading)
                inner = next((k for k in w.kids if k.label.split(".")[-1] in by_name and k.tag not in VOID and not k.closed
                              and (first_class(by_name[k.label.split(".")[-1]]), first_class(main)) in pairs), w)
                at = max((i + 1 for i, k in enumerate(inner.kids) if k.tag == "label"), default=0)
                inner.kids.insert(at, me.copy(list(me.kids)))
                roots.insert(0 if alone else len(roots), w)
                alone = False
            else:
                roots.append(w)
        if alone:
            roots.insert(0, me)
    else:
        # 공급자는 DOM 을 그리지 않는다. 자식의 부모 요소는 정해지지 않았으므로 tag 는 None 이다
        roots.append(Node(component, None, [build(k) for k in children.get(None, []) + children.get("__main__", [])]))
    out = []
    for r in roots:
        if r.tag is not None:
            # 맨 바깥 요소가 표의 행처럼 부모가 정해진 요소면 그 부모부터 적는다
            holder = fix_dom(Node("", "div", [r]))
            r = holder.kids[0]
        else:
            fix_dom(r)
        bad = dom_problems(r)
        if bad:
            raise SystemExit(f"react_doc.py: {component} 부위 구조가 유효한 DOM 이 아니다: " + "; ".join(bad))
        out.append("\n".join(render(r)))
    return out


@functools.lru_cache(maxsize=None)
def build():
    """컴포넌트 폴더 이름 → 그 쪽에 실을 React 부품 자료 목록(폴더와 이름이 같은 부품이 먼저)"""
    decls, maps = declarations(), partmaps()
    missing = sorted(n for n in decls if n not in maps)
    if missing:
        raise SystemExit("react_doc.py: index.d.ts 에 있는데 대응표가 없는 부품: " + ", ".join(missing))
    home = folders(sorted(decls), maps)
    pairs = {}
    out = {}
    for name, decl in decls.items():
        pmap, folder = maps[name], home[name]
        if folder not in pairs:
            pairs[folder] = contains(folder)
        specs = pmap["parts"]
        _, by_name, main = tree(decl, pmap)
        rows = []
        if decl["static"] and main:
            s = specs[main]
            rows.append({"name": name, "tag": decl.get("tag", "div"), "classes": s.get("class") or "", "props": decl.get("props", []), "note": public_note(s.get("note"))})
        for part, tag, props, _ in decl["parts"]:
            s = specs.get(by_name.get(part, ""), {})
            rows.append({"name": f"{name}.{part}", "tag": tag, "classes": s.get("class") or "", "props": props, "note": public_note(s.get("note"))})
        item = {"name": name, "import": f'import {{ {name} }} from "{PACKAGE}";', "static": decl["static"],
                "examples": examples(name, decl, pmap, pairs[folder]), "parts": rows}
        if not decl["static"]:
            control, options = control_values(decl["provider"]["props"])
            item["provider"] = {"options": options, "control": control, "api": decl["provider"]["api"]}
        out.setdefault(folder, []).append(item)
    for folder, items in out.items():
        items.sort(key=lambda it: (it["name"] != folder, it["name"]))
    return out


# ── 글 ─────────────────────────────

INTRO = ("코드 하나하나는 그대로 `return ( … )` 안에 넣을 수 있는 한 덩어리이고, 부위가 놓이는 자리를 들여쓰기로 적었다. "
         "`…`에는 내용을 넣는다. 부위 컴포넌트가 없는 사이 요소는 HTML 요소(`<thead>`, `<tr>`)로 적었다. "
         "이름(`aria-label`)처럼 내용에 따라 달라지는 속성은 {markup}과 같게 준다. "
         "부위를 잇는 `id`·`aria-controls`·`aria-labelledby`와 상태 속성(`aria-selected`·`aria-expanded`·`aria-sort`)은 부품이 스스로 단다. "
         "손으로 준 것이 있으면 그것을 쓰므로, 상태 속성을 직접 적으면 그 값에 묶인다. "
         "부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.")
# 서버 구성요소에서 쓰는 법. 예 바로 앞에 둔다(규칙의 원문은 docs/headless.md 「서버 구성요소에서 쓰기」)
SERVER = ("서버 구성요소를 쓰는 프레임워크(Next.js App Router)에서는 이 코드를 첫 줄에 `\"use client\"`를 적은 파일에 둔다. "
          "서버 구성요소 파일에서는 `{dot}` 같은 점 표기가 `undefined`가 되어 빌드가 「Element type is invalid」로 실패한다. "
          "서버 구성요소 파일에서 바로 쓰려면 부품별 경로 `{path}`에서 부위를 이름 붙은 내보내기로 가져온다(`<{dot}>` → `<{named}>`). 두 꼴의 예는 {headless} 「서버 구성요소에서 쓰기」에 있다.")


def entry_paths():
    """부품·부위 이름 → 부품별 진입점 경로(@cherrie-labs/ui/react/<부품>). React 진입점(src/react/index.js)의 부품 줄에서 읽는다.
    파일 이름을 낱말마다 끊어 소문자·하이픈으로 바꾼다(scripts/build_packages.mjs 의 partEntryName 과 같은 규칙)"""
    out = {}
    for names, file in re.findall(r'^export \{ ([^}]+) \} from "\./([A-Z]\w*)\.js";$', (DTS.parent / "index.js").read_text(encoding="utf-8"), re.M):
        slug = re.sub(r"([A-Z])([A-Z][a-z])", r"\1-\2", re.sub(r"([a-z0-9])([A-Z])", r"\1-\2", file)).lower()
        for name in names.split(","):
            out[name.strip()] = f"{PACKAGE}/{slug}"
    return out


def server_note(items, headless):
    """점 표기 부위가 있는 부품에만 싣는 서버 구성요소 안내. 부위가 없으면(부품 자신뿐이면) 빈 글"""
    for item in items:
        for row in item["parts"]:
            if "." in row["name"]:
                named = row["name"].replace(".", "")
                return SERVER.format(dot=row["name"], named=named, headless=headless, path=entry_paths().get(named, PACKAGE))
    return ""
STATIC_NOTE = "행동이 없는 부품이라 공급자가 없다. 부위는 모두 그 태그의 네이티브 prop을 받고, `as`로 태그를 바꾼다."


def provider_lines(item, events, headless):
    name, p = item["name"], item["provider"]
    lines = [f"제어 값: `{c['value']}` · `{c['default']}` · `{c['change']}`. 값 prop(`{c['value']}`)을 주면 제어 모드이고, 사용자가 조작하면 요청만 온다(`{c['change']}`)."
             for c in p["control"]]
    if p["options"]:
        lines.append("옵션: " + " · ".join(f"`{o}`" for o in p["options"]))
    if p["api"]:
        lines.append("명령형 API: " + " · ".join(f"`{a}()`" for a in p["api"]) + f". 공급자 `apiRef`로 받거나 공급자 안에서 `{name}.useApi()`로 읽는다.")
    lines += [f"사건: {events}의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).",
              f"모양 없이 행동만 쓰려면 `{name}.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 {headless}에 있다."]
    return lines


def part_rows(item):
    return [[f"`<{r['name']}>`", f"`{r['tag']}`", f"`{r['classes']}`" if r["classes"] else "없음",
             " · ".join(f"`{p}`" for p in r["props"]) or "없음", r["note"]] for r in item["parts"]]


HEAD = ["부위", "요소", "클래스", "변형 prop", "설명"]


def markdown(folder, items, headless_link):
    """짝 문서의 「React로 쓰기」 절"""
    esc = lambda s: s.replace("|", "\\|")
    out = ["## React로 쓰기", "", INTRO.format(markup="위 「마크업」"), ""]
    note = server_note(items, headless_link)
    if note:
        out += [note, ""]
    for item in items:
        name = item["name"]
        if len(items) > 1:
            out += [f"### {name}", ""]
        for i, code in enumerate(item["examples"]):
            out += ["```jsx"] + ([item["import"], ""] if i == 0 else []) + [code, "```", ""]
        if item["parts"]:
            out += ["| " + " | ".join(HEAD) + " |", "| --- | --- | --- | --- | --- |"]
            out += ["| " + " | ".join(esc(c) for c in row) + " |" for row in part_rows(item)]
            out.append("")
        if item["static"]:
            out += [STATIC_NOTE, ""]
            continue
        out += [f"공급자(`<{name}>`)는 DOM을 그리지 않고 상태를 쥔다.", ""]
        out += [f"- {l}" for l in provider_lines(item, "이 문서", headless_link)] + [""]
    return out


def blocks(folder, items):
    """문서 사이트 부품 쪽의 「React로 쓰기」 절(component-page.js 의 blocks() 가 그리는 꼴). 글은 markdown() 과 같다"""
    out = [{"t": "p", "text": INTRO.format(markup="「코드」 절의 마크업")}]
    note = server_note(items, "[헤드리스 층](headless.html)")
    if note:
        out.append({"t": "p", "text": note})
    for item in items:
        name = item["name"]
        if len(items) > 1:
            out.append({"t": "h3", "text": name})
        for i, code in enumerate(item["examples"]):
            out.append({"t": "code", "lang": "jsx", "text": (f"{item['import']}\n\n" if i == 0 else "") + code})
        if item["parts"]:
            out.append({"t": "table", "head": HEAD, "rows": part_rows(item)})
        if item["static"]:
            out.append({"t": "p", "text": STATIC_NOTE})
            continue
        out += [{"t": "p", "text": f"공급자(`<{name}>`)는 DOM을 그리지 않고 상태를 쥔다."},
                {"t": "ul", "items": [{"text": l} for l in provider_lines(item, "「클래스·속성·이벤트·토큰」 절", "[헤드리스 층](headless.html)")]}]
    return out
