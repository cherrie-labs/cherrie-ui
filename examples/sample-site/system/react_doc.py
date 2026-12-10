"""부품마다 「React로 쓰기」 자료를 만든다(build.py 가 부른다). 표준 라이브러리만 쓴다.

손으로 쓴 예시를 두지 않는다. 두 원천에서 뽑는다.
  - src/react/index.d.ts: cherrie/react 가 내보내는 부품 · 부위 · 태그 · 변형 prop · 공급자 prop · 명령형 API. 공개 범위는 이 파일이 정한다
    (대응표에 있어도 여기 없는 부위는 생성 부품이 스스로 그리는 부위라 싣지 않는다)
  - src/partmap/<부품>.json: 부위의 부모(in) · 클래스 · 설명(note). 부위 구조 코드의 들여쓰기가 여기서 나온다

돌려주는 꼴(부품 이름 → 자료). 대응표나 선언이 없는 부품은 없다.
  {"import": "import { Dialog } from \\"cherrie/react\\";", "static": False, "code": "<Dialog>…</Dialog>",
   "parts": [{"name": "Dialog.Content", "tag": "div", "classes": "cherrie-dialog", "props": "size?: \\"lg\\" | \\"full\\"", "note": "…"}],
   "provider": {"props": ["alert?: boolean", …], "control": [{"value": "open", "default": "defaultOpen", "change": "onOpenChange"}], "api": ["open", "close"]}}
"""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
DTS = ROOT / "src" / "react" / "index.d.ts"
PARTMAP = ROOT / "src" / "partmap"
PACKAGE = "cherrie/react"

DECL = re.compile(r"^export declare const (\w+): (.*?)(?=^export |^type |^/\*\* |\Z)", re.S | re.M)
PART_LINE = re.compile(r"^  (\w+): (.+);$", re.M)
TAG = re.compile(r'(?:ComponentPropsWithoutRef|StaticPart)<"(\w+)"')
# 내용을 받지 않는 태그. 부위 구조 코드에서 닫는 태그 없이 적는다
VOID = {"input", "img", "hr", "br", "col", "source", "area", "wbr", "track", "embed"}


def split_props(body):
    """`a?: X; b?: (v: T) => void` 를 깊이 0 의 `;` 에서 가른다"""
    out, depth, cur = [], 0, ""
    for ch in body:
        if ch in "({<[":
            depth += 1
        elif ch in ")}>]":
            depth -= 1
        if ch == ";" and depth == 0:
            out.append(cur.strip())
            cur = ""
        else:
            cur += ch
    out.append(cur.strip())
    return [p for p in out if p]


def braces(text, start):
    """text[start] 의 `{` 와 짝인 `}` 사이 글"""
    depth = 0
    for i in range(start, len(text)):
        if text[i] == "{":
            depth += 1
        elif text[i] == "}":
            depth -= 1
            if depth == 0:
                return text[start + 1:i]
    return ""


def own_props(type_text):
    """부위 타입에서 그 부위만의 prop(변형). as · children 제약 · 네이티브 속성은 뺀다"""
    if "StaticPart<" in type_text:
        at = type_text.index("{", type_text.index("StaticPart<"))
    elif "{ as?: React.ElementType" in type_text:
        at = type_text.index("{ as?: React.ElementType")
    else:
        return []
    props = split_props(braces(type_text, at))
    return [p for p in props if not p.startswith(("as?:", "children?: never"))]


def declarations(text=None):
    """index.d.ts 의 부품 선언 → {이름: {static, tag, props, parts:[(이름, tag, props)], provider}}"""
    text = DTS.read_text() if text is None else text
    out = {}
    for name, body in DECL.findall(text):
        static = body.lstrip().startswith("StaticPart<")
        head, _, tail = body.partition("& {\n")
        if not static:
            # 공급자: ((props: ProviderProps<{ API }> & { PROPS }) => …) & {\n 부위 \n}
            head, _, tail = body.partition(") => React.ReactElement) & {\n")
        parts = []
        for part, type_text in PART_LINE.findall(tail):
            if part in ("Headless",) or "useApi" in part:
                continue
            tag = TAG.search(type_text)
            parts.append((part, tag.group(1) if tag else "div", own_props(type_text)))
        item = {"static": static, "parts": parts}
        if static:
            tag = TAG.search(head)
            item.update(tag=tag.group(1) if tag else "div", props=own_props(head))
        else:
            api_at = head.index("{", head.index("ProviderProps<"))
            api = re.findall(r"(\w+)\(", braces(head, api_at))
            rest = head[api_at + len(braces(head, api_at)) + 2:]
            props = split_props(braces(rest, rest.index("{"))) if "{" in rest else []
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


def tree(component, decl, pmap):
    """부위 구조: 공개 부위를 대응표의 in 을 따라 나무로 엮는다. 공개하지 않는 부모는 건너뛰어 가장 가까운 공개 조상에 붙인다"""
    specs = pmap["parts"]
    exported = {p[0]: p for p in decl["parts"]}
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


def code(component, decl, pmap):
    children, by_name, main = tree(component, decl, pmap)
    tags = {p[0]: p[1] for p in decl["parts"]}
    # 자식을 주지 않으면 아이콘을 스스로 그리는 부위(닫기 X 등)는 닫는 태그 없이 적는다
    self_drawn = {n for n, key in by_name.items() if pmap["parts"][key].get("icon")}

    def node(n, depth):
        pad = "  " * depth
        full = f"{component}.{n}"
        kids = children.get(n, [])
        if tags.get(n) in VOID or n in self_drawn:
            return [f"{pad}<{full} />"]
        if not kids:
            return [f"{pad}<{full}>…</{full}>"]
        return [f"{pad}<{full}>"] + [l for k in kids for l in node(k, depth + 1)] + [f"{pad}</{full}>"]

    lines = []
    if decl["static"]:
        inner = [l for k in children.get("__main__", []) for l in node(k, 1)]
        if decl.get("tag") in VOID:
            lines.append(f"<{component} />")
        elif inner:
            lines += [f"<{component}>"] + inner + [f"</{component}>"]
        else:
            lines.append(f"<{component}>…</{component}>")
        # 부품 자신 밖에 서는 부위(입력 칸을 감싸는 Field 등)
        for k in children.get(None, []):
            lines += node(k, 0)
    else:
        inner = [l for k in children.get(None, []) + children.get("__main__", []) for l in node(k, 1)]
        lines += [f"<{component}>"] + inner + [f"</{component}>"]
    return "\n".join(lines)


def build():
    decls, maps = declarations(), partmaps()
    out = {}
    for name, decl in decls.items():
        pmap = maps.get(name)
        if not pmap:
            continue
        specs = pmap["parts"]
        _, by_name, main = tree(name, decl, pmap)
        rows = []
        if decl["static"] and main:
            s = specs[main]
            rows.append({"name": name, "tag": decl.get("tag", "div"), "classes": s.get("class") or "", "props": decl.get("props", []), "note": s.get("note", "")})
        for part, tag, props in decl["parts"]:
            s = specs.get(by_name.get(part, ""), {})
            rows.append({"name": f"{name}.{part}", "tag": tag, "classes": s.get("class") or "", "props": props, "note": s.get("note", "")})
        item = {"import": f'import {{ {name} }} from "{PACKAGE}";', "static": decl["static"], "code": code(name, decl, pmap), "parts": rows}
        if not decl["static"]:
            control, options = control_values(decl["provider"]["props"])
            item["provider"] = {"options": options, "control": control, "api": decl["provider"]["api"]}
        out[name] = item
    return out


def markdown(name, item, headless_link):
    """짝 문서의 「React로 쓰기」 절"""
    esc = lambda s: s.replace("|", "\\|")
    out = ["## React로 쓰기", "",
           f"`{PACKAGE}`에서 가져온다(`{name}`). 아래 코드는 부위가 놓이는 자리를 들여쓰기로 적은 부위 구조다. "
           "부모가 정해지지 않은 부위는 맨 바깥 줄에 적었다. 내용과 `aria-*`·`role` 같은 속성은 위 「마크업」과 같게 준다. "
           "부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다.", "",
           "```jsx", item["import"], "", item["code"], "```", "",
           "| 부위 | 요소 | 클래스 | 변형 prop | 설명 |", "| --- | --- | --- | --- | --- |"]
    for r in item["parts"]:
        props = " · ".join(f"`{esc(p)}`" for p in r["props"]) or "없음"
        classes = f"`{r['classes']}`" if r["classes"] else "없음"
        out.append(f"| `<{r['name']}>` | `{r['tag']}` | {classes} | {props} | {esc(r['note'])} |")
    out.append("")
    if item["static"]:
        out += ["행동이 없는 부품이라 공급자가 없다. 부위는 모두 그 태그의 네이티브 prop을 받고, `as`로 태그를 바꾼다.", ""]
        return out
    p = item["provider"]
    out += [f"공급자(`<{name}>`)는 DOM을 그리지 않고 상태를 쥔다.", ""]
    for c in p["control"]:
        out.append(f"- 제어 값: `{c['value']}` · `{c['default']}` · `{c['change']}`. 값 prop(`{c['value']}`)을 주면 제어 모드이고, 사용자가 조작하면 요청만 온다(`{c['change']}`).")
    if p["options"]:
        out.append(f"- 옵션: {' · '.join(f'`{esc(o)}`' for o in p['options'])}")
    if p["api"]:
        calls = " · ".join(f"`{a}()`" for a in p["api"])
        out.append(f"- 명령형 API: {calls}. 공급자 `apiRef`로 받거나 공급자 안에서 `{name}.useApi()`로 읽는다.")
    out += [f"- 사건: 이 문서의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).",
            f"- 모양 없이 행동만 쓰려면 `{name}.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 {headless_link}에 있다.", ""]
    return out


def blocks(name, item):
    """문서 사이트 부품 쪽의 「React로 쓰기」 절(component-page.js 의 blocks() 가 그리는 꼴). 글은 markdown() 과 같다"""
    out = [{"t": "p", "text": "부위가 놓이는 자리를 들여쓰기로 적은 부위 구조다. 부모가 정해지지 않은 부위는 맨 바깥 줄에 적었다. "
                              "내용과 `aria-*`·`role` 같은 속성은 「코드」 절의 마크업과 같게 준다. 부위 컴포넌트에 준 `className`은 Cherrie 클래스 뒤에 더해진다."},
           {"t": "code", "lang": "jsx", "text": f"{item['import']}\n\n{item['code']}"},
           {"t": "table", "head": ["부위", "요소", "클래스", "변형 prop", "설명"],
            "rows": [[f"`<{r['name']}>`", f"`{r['tag']}`", f"`{r['classes']}`" if r["classes"] else "없음",
                      " · ".join(f"`{p}`" for p in r["props"]) or "없음", r["note"]] for r in item["parts"]]}]
    if item["static"]:
        out.append({"t": "p", "text": "행동이 없는 부품이라 공급자가 없다. 부위는 모두 그 태그의 네이티브 prop을 받고, `as`로 태그를 바꾼다."})
        return out
    p = item["provider"]
    lines = [f"제어 값: `{c['value']}` · `{c['default']}` · `{c['change']}`. 값 prop(`{c['value']}`)을 주면 제어 모드이고, 사용자가 조작하면 요청만 온다(`{c['change']}`)." for c in p["control"]]
    if p["options"]:
        lines.append("옵션: " + " · ".join(f"`{o}`" for o in p["options"]))
    if p["api"]:
        lines.append("명령형 API: " + " · ".join(f"`{a}()`" for a in p["api"]) + f". 공급자 `apiRef`로 받거나 공급자 안에서 `{name}.useApi()`로 읽는다.")
    lines += ["사건: 「클래스·속성·이벤트·토큰」 절의 `cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`cherrie-…:select` → `onSelect`).",
              f"모양 없이 행동만 쓰려면 `{name}.Headless`를 쓴다. 제어 값과 작성자 속성의 규칙은 [헤드리스 층](headless.html)에 있다."]
    out += [{"t": "p", "text": f"공급자(`<{name}>`)는 DOM을 그리지 않고 상태를 쥔다."}, {"t": "ul", "items": [{"text": l} for l in lines]}]
    return out
