"""Armatura 0.1 -> Cherrie 0.2 이름 바꾸기.

규칙은 같은 폴더의 rules.json 이 갖고, 이 파일은 그 규칙을 문자열과 파일에 적용한다.
저장소 전용 꼼수 없이 제품 코드에도 쓰도록, 바꾸는 이름은 목록과 경계로만 정한다.

  python3 scripts/migrate/migrate.py [--dry-run] [--prefix-all] [--rules rules.json] 경로...

- 경로가 폴더면 안의 글 파일을 모두 본다(.git·node_modules·vendor·out 은 건너뛴다). 설치 폴더 armatura·cherrie 는
  받은 파일이라 건너뛰고 알린다. 그 폴더를 경로로 직접 주면 node_modules 처럼 그 안을 본다.
- --dry-run 은 파일을 쓰지 않고 바뀔 파일과 이름 종류별 개수를 출력한다.
- 클래스는 rules.json 의 목록(names·stems)에 있는 이름만 바꾼다. 목록에 없는 ui- 이름은 제품이
  따로 지은 것일 수 있어 그대로 두고 끝에 알린다. --prefix-all 을 주면 ui- 로 시작하는 이름을 모두 바꾼다.
- 이미 바뀐 이름은 다시 바꾸지 않는다(두 번 돌려도 결과가 같다).
- CSS 변수는 확실한 자리에서만 바꾼다: var(--x), 선언 `--x:`, @property --x, JS 의
  setProperty/getPropertyValue/removeProperty 의 첫 인자. 글 속의 맨 `--x` 는 이름이 클래스 변형
  (ui-alert--success 의 success)과 겹치면 줄임말일 수 있어 바꾸지 않고 알린다. 겹치지 않으면 토큰으로 보고 바꾼다.
- 스크립트 호출은 rules.json call 의 목록대로 Cherrie.<이름공간>.<메서드>(뿌리, …) -> Cherrie.get(뿌리)?.<메서드>(…) 로 바꾼다
  (calls.py). 인자나 반환의 뜻이 바뀐 호출과 없어진 이름공간, 문자열·주석 안의 호출, 구조 분해·?.·[…] 꼴은 바꾸지 않고 알린다.
  대상이 없을 때 돌려주는 값만 바뀐 호출(stepper.get 등)은 바꾸고 알린다.
- 바꾸지 못하는 꼴(글 속 맨 `ui-`, 경로 속 이름, `\\bui-` 정규식, dataset.ui*, 조립하는 변수 이름)은
  바꾸지 않고 끝에 알린다. 사람이 직접 본다.
"""
import argparse
import json
import os
import re
import sys
from collections import Counter
from pathlib import Path

import calls as call_rules
import states as state_rules

HERE = Path(__file__).resolve().parent
DEFAULT_RULES = HERE / "rules.json"
SKIP_DIRS = {".git", "node_modules", "vendor", "out", "dist", "build", ".next", "coverage", "__pycache__"}
# 설치 명령이 받은 파일을 둔 폴더(0.1 armatura/, 0.2 cherrie/). 손으로 고치지 않는 파일이라 건너뛰고 알린다
INSTALL_DIRS = {"armatura", "cherrie"}
MAX_BYTES = 2 * 1024 * 1024  # 넘는 파일은 건너뛰고 알린다


def rc(pattern, flags=0):
    """경계(\\w, \\b)를 ASCII 로 정한다. JS 판(cli/migrate-core.mjs)과 같은 답을 내려는 것이다. 한글은 단어 문자가 아니다."""
    return re.compile(pattern, flags | re.ASCII)

NAME_CHARS = r"A-Za-z0-9_-"


class Rules:
    """rules.json 을 읽어 정규식으로 컴파일해 둔다."""

    def __init__(self, data):
        self.data = data
        cls = data["class"]
        self.class_from, self.class_to = cls["from"], cls["to"]
        self.class_names = set(cls["names"])
        self.class_stems = set(cls["stems"])
        self.class_preserve = set(cls.get("preserve", []))
        # 이름 끝이 -·_ 면 뒤에 이을 변수 앞까지만 읽은 줄기다. 최대한 길게 읽어 목록과 견준다
        self.class_re = rc(r"(?<![\w-])" + re.escape(self.class_from) + r"([" + NAME_CHARS + r"]*)")
        attr = data["attribute"]
        self.attr_from, self.attr_to = attr["from"], attr["to"]
        self.attr_re = rc(r"(?<![\w-])" + re.escape(self.attr_from) + r"(?![A-Za-z0-9_])")
        var = data["cssVar"]
        self.var_to = var["to"]
        self.theme_decl_re = rc(r"(?<![\w-])--([A-Za-z0-9_-]+)\s*:")
        self.theme_open_re = rc(r"@theme\b[^{};]*\{")
        names = sorted(set(var["tokens"]) | set(var["publicVars"]), key=lambda n: (-len(n), n))
        alt = "|".join(re.escape(n) for n in names)
        # 클래스 변형 이름(ui-alert--success 의 success)과 겹치는 토큰 이름은 글 속에서 줄임말로 쓰이므로 맨 꼴은 알림만
        self.modifier_names = {n.split("--", 1)[1] for n in self.class_names | self.class_stems if "--" in n}
        self.modifier_names = {m for m in self.modifier_names if m} | {m.rstrip("-") for m in self.modifier_names if m.endswith("-")}
        # 확실한 자리(var(, @property, JS 의 속성 함수 첫 인자, 선언 앞의 ':')만 바꾼다. 맨 --이름 은 알림만
        self.var_re = rc(
            r"(?P<ctx>var\(\s*|@property\s+|(?:setProperty|getPropertyValue|removeProperty)\(\s*['\"`])--(?P<a>" + alt + r")(?![\w-])"
            r"|(?<![\w-])--(?P<b>" + alt + r")(?![\w-])(?P<decl>\s*:)?")
        stems = sorted(var["stems"], key=lambda n: (-len(n), n))
        self.stem_re = rc(r"(?<![\w-])--(" + "|".join(re.escape(s) for s in stems) + r")(?![A-Za-z0-9_-])")
        self.note_res = {
            "정규식 \\bui-": rc(r"\\b(?:ui-|data-ui)"),
            "dataset.ui*": rc(r"dataset\.ui(?![a-z0-9_])"),
            "조립하는 변수 이름": rc(r"var\(--\$\{|['\"]--['\"]\s*\+"),
            "분기점 토큰 bp-sm(480→640px)·bp-xl(1440→1280px) 값이 바뀜": rc(r"(?<![\w-])(?:--(?:cherrie-|armatura-)?)?bp-(?:sm|xl)(?![\w-])"),
            "옛 화면 폭 쿼리 599.98·600px(→ 639.98·640px)": rc(r"(?:@media|matchMedia\()[^{};]*?(?:max-width\s*:\s*(?:599(?:\.98)?|600)px|min-width\s*:\s*600px)"),
        }
        self.anchor_re = rc(r"(?<![\w-])" + re.escape(var["anchorNameFrom"]))
        self.anchor_to = var["anchorNameTo"]
        lay = data["layer"]
        self.layer_to = lay["to"]
        frm = re.escape(lay["from"])
        self.layer_res = [
            rc(r"(?<=layer )" + frm + r"(?![\w-]|\.[a-z])"),
            rc(r"(?<=layer\()" + frm + r"(?=\))"),
        ]
        self.state = state_rules.StateRules(data["state"]) if "state" in data else None
        # 접두 없는 옛 change 이벤트 이름(rules.json event). 앞이 글자·-·: 면 다른 이름의 일부라 건드리지 않는다
        self.event_res = [
            (rc(r"(?<![\w:-])" + re.escape(r["from"]) + r"(?![\w-])"), r["to"])
            for r in data.get("event", {}).get("rename", [])
        ]
        # 사건 이름(0.2 7단계): 목록의 cherrie-<옛>:<사건>·ui-<옛>:<사건> 만 cherrie-<새>:<사건> 으로. 선택자의 :hover 등은 목록에 없어 그대로다
        ev = data.get("event", {}).get("names", {})
        self.event_names = dict(ev)
        self.event_re = rc(r"(?<![A-Za-z0-9_.-])(?:ui|cherrie)-(" + "|".join(re.escape(k) for k in sorted(ev, key=len, reverse=True)) + r")(?![A-Za-z0-9_-])") if ev else None
        # 클래스로만 알리던 변형에 행동이 읽는 속성을 더한다(cherrie-tabs--segmented -> data-variant="segmented"). 클래스 이름을 바꾼 뒤에 적용한다
        self.add_attrs = [(r["class"], r["name"], r["value"], rc(r"(?<![\w-])" + re.escape(r["name"]) + r"(?![\w-])"))
                          for r in data.get("addAttribute", {}).get("rules", [])]
        glob = data["global"]
        self.global_to = glob["to"]
        g = re.escape(glob["from"])
        self.global_res = [
            rc(r"(?<![\w$-])" + g + r"(?=\\\.|\.[A-Za-z_<\"'`])"),
            rc(r"(?<=window\.)" + g + r"(?![\w-])"),
            rc(r"(?<=globalThis\.)" + g + r"(?![\w-])"),
            rc(r"(?<=typeof )" + g + r"(?![\w-])"),
            rc(r"(?<=const )" + g + r"(?= =)"),
            rc(r"(?<=let )" + g + r"(?= =)"),
            rc(r"(?<== )" + g + r"(?=;)"),
        ]
        # 스크립트 호출(rules.json call): Cherrie.<이름공간>.<메서드>(뿌리, …) -> Cherrie.get(뿌리)?.<메서드>(…). 전역 이름을 바꾼 뒤에 돈다
        self.call = call_rules.CallRules(data["call"], self.global_to, glob["from"]) if "call" in data else None


def load_rules(path=DEFAULT_RULES):
    return Rules(json.loads(Path(path).read_text(encoding="utf-8")))


# 파일 이름처럼 보이는 꼴. 이름 바로 뒤에 이 확장자가 오면 경로로 보고 알림만 한다(경계는 ASCII, 한글 조사가 붙어도 같다)
PATH_EXT = rc(r"\.(?:png|jpe?g|gif|svg|webp|avif|ico|html?|css|scss|sass|less|m?js|cjs|tsx?|jsx|vue|svelte|json|md|txt|py|woff2?|map)\b")


# 여는 태그와 그 안의 class(JSX 는 className) 속성. JS 판(cli/migrate-core.mjs OPEN_TAG·CLASS_ATTR)과 같은 꼴이다
OPEN_TAG = rc(r"<[A-Za-z][A-Za-z0-9.-]*(?:\s[^<>]*)?>")
CLASS_ATTR = rc(r"(?<![\w-])(?:class|className)\s*=\s*([\"'])(.*?)\1")


def add_attributes(text, rules, counts):
    """class 에 그 클래스가 있고 그 속성이 없는 여는 태그에 속성을 더한다(class 속성 바로 뒤). 바꾼 수는 counts['addAttribute'] 에 센다"""
    if not rules.add_attrs:
        return text

    def one(t):
        tag = t.group(0)
        m = CLASS_ATTR.search(tag)
        if not m:
            return tag
        names = re.split(r"\s+", m.group(2))
        extra = ""
        for cls, name, value, has in rules.add_attrs:
            if cls not in names or has.search(tag) or has.search(extra):
                continue
            extra += f" {name}={m.group(1)}{value}{m.group(1)}"
            counts["addAttribute"] += 1
        if not extra:
            return tag
        return tag[:m.end()] + extra + tag[m.end():]

    return OPEN_TAG.sub(one, text)


def theme_names(text, rules):
    """같은 글의 Tailwind @theme { } 블록이 선언한 변수 이름(앞의 -- 뺀 것). 사용자 테마라서 Armatura 토큰과 이름이 같아도 바꾸지 않는다"""
    names = set()
    for m in rules.theme_open_re.finditer(text):
        depth, i = 1, m.end()
        while i < len(text) and depth:
            depth += {"{": 1, "}": -1}.get(text[i], 0)
            i += 1
        names.update(d.group(1) for d in rules.theme_decl_re.finditer(text, m.end(), i))
    return names



def convert(text, rules, prefix_all=False):
    """text 의 옛 이름을 새 이름으로 바꾼다.

    (새 글, 종류별 개수, 목록에 없어 남긴 ui- 이름, 바꾸지 않고 알릴 것) 을 돌려준다.
    알릴 것은 {종류: Counter(글)} 이다.
    """
    counts = Counter()
    unknown = Counter()
    notes = {}

    def note(kind, what):
        notes.setdefault(kind, Counter())[what] += 1

    def klass(m):
        rest = m.group(1)
        s, b, e = m.string, m.start(), m.end()
        if m.group(0) in rules.class_preserve:
            return m.group(0)  # CSS 표준 키워드(ui-monospace 등)
        if b > 0 and s[b - 1] == "/":
            note("경로 속 이름", m.group(0))
            return m.group(0)
        if rest in rules.class_names or rest in rules.class_stems:
            if PATH_EXT.match(s, e):
                note("경로 속 이름", m.group(0) + PATH_EXT.match(s, e).group(0))
                return m.group(0)
            counts["class"] += 1
            return rules.class_to + rest
        if rest == "":
            # 따옴표로 닫힌 "ui-"(조립하는 접두, 속성 선택자)나 ui-${…} 만 바꾼다. 글 속 맨 ui- 는 알림
            quoted = b > 0 and s[b - 1] in "\"'" and s[e:e + 1] == s[b - 1]
            if quoted or s.startswith("${", e):
                counts["class"] += 1
                return rules.class_to
            note("글 속 맨 ui-", m.group(0))
            return m.group(0)
        unknown[rules.class_from + rest] += 1
        if prefix_all:
            counts["class"] += 1
            return rules.class_to + rest
        return m.group(0)

    def sub(regex, repl, kind, s):
        def f(m):
            counts[kind] += 1
            return repl(m) if callable(repl) else repl
        return regex.sub(f, s)

    theme = theme_names(text, rules)

    def var(m):
        name = m.group("a") if m.group("ctx") is not None else m.group("b")
        if name in theme:
            note("Tailwind @theme 변수(사용자 테마로 보고 건너뜀)", "--" + name)
            return m.group(0)
        if m.group("ctx") is not None:
            counts["cssVar"] += 1
            return m.group("ctx") + rules.var_to + m.group("a")
        if m.group("decl"):
            counts["cssVar"] += 1
            return rules.var_to + m.group("b") + m.group("decl")
        if m.group("b") in rules.modifier_names:
            note("글 속 맨 --이름(클래스 변형 줄임말일 수 있음)", "--" + m.group("b"))
            return m.group(0)
        counts["cssVar"] += 1
        return rules.var_to + m.group("b")

    for kind, rx in rules.note_res.items():
        for m in rx.finditer(text):
            note(kind, m.group(0))
    out = text
    if rules.event_re:
        out = sub(rules.event_re, lambda m: "cherrie-" + rules.event_names[m.group(1)], "event", out)
    out = rules.class_re.sub(klass, out)
    out = sub(rules.attr_re, rules.attr_to, "attribute", out)
    out = add_attributes(out, rules, counts)
    out = rules.var_re.sub(var, out)
    out = sub(rules.stem_re, lambda m: rules.var_to + m.group(1), "cssVar", out)
    out = sub(rules.anchor_re, rules.anchor_to, "cssVar", out)
    for rx in rules.layer_res:
        out = sub(rx, rules.layer_to, "layer", out)
    for rx in rules.global_res:
        out = sub(rx, rules.global_to, "global", out)
    if rules.call:
        out = call_rules.convert_calls(out, rules.call, counts, lambda why, what: note("스크립트 호출(rules.json call 참고): " + why, what))
    for rx, to in rules.event_res:
        out = sub(rx, to, "event", out)
    if rules.state:
        out, state_counts = state_rules.convert_states(out, rules.state)
        counts.update(state_counts)
        for name, n in state_rules.notices(out, rules.state).items():
            for _ in range(n):
                note("상태 속성(rules.json state.notify 참고): " + rules.state.notify[name], name)
    if rules.call:
        for why, what in call_rules.shape_notices(out, rules.call):
            note("스크립트 호출(rules.json call 참고): " + why, what)
        for why, what in call_rules.event_notices(out, rules.call):
            note("사건 이름(rules.json call.eventNotify 참고): " + why, what)
    return out, counts, unknown, notes


def skip_reason(rel):
    """상대 경로의 폴더 부분에서 처음 걸리는 건너뛸 폴더. SKIP_DIRS 면 None, INSTALL_DIRS 면 그 폴더까지의 상대 경로, 없으면 False"""
    for k, part in enumerate(rel[:-1]):
        if part in SKIP_DIRS:
            return None
        if part in INSTALL_DIRS:
            return Path(*rel[:k + 1])
    return False


def iter_files(paths, skipped=None, skipped_dirs=None):
    """경로 아래 글 파일을 차례로 낸다. 크기가 MAX_BYTES 를 넘는 파일은 건너뛰고 skipped 목록에 적는다.
    폴더를 훑을 때 SKIP_DIRS 는 말없이, INSTALL_DIRS 는 skipped_dirs 에 적고 건너뛴다. 경로로 직접 준 폴더는 이름을 보지 않는다."""
    for p in map(Path, paths):
        if p.is_dir():
            for f in sorted(p.rglob("*")):
                rel = f.relative_to(p).parts
                why = skip_reason(rel + ("",) if f.is_dir() else rel)
                if why is not False:
                    if why is not None and skipped_dirs is not None and p / why not in skipped_dirs:
                        skipped_dirs.append(p / why)
                    continue
                if not f.is_file():
                    continue
                if f.stat().st_size > MAX_BYTES:
                    if skipped is not None:
                        skipped.append(f)
                    continue
                yield f
        elif p.is_file():
            yield p
        else:
            print(f"경고: 없는 경로 {p}", file=sys.stderr)


def write_all(changes):
    """모든 대상의 쓰기 권한을 먼저 보고, 각 파일을 같은 폴더의 임시 파일에 쓴 뒤 바꿔 넣는다. 실패하면 어디까지 썼는지 알리고 1."""
    blocked = [f for f, _ in changes if not os.access(f, os.W_OK) or not os.access(f.parent, os.W_OK)]
    if blocked:
        print("cherrie: 쓸 수 없는 파일이 있어 아무것도 쓰지 않았다: " + ", ".join(map(str, blocked[:5])), file=sys.stderr)
        return False
    done = []
    for f, data in changes:
        tmp = f.with_name(f".{f.name}.cherrie-tmp")
        try:
            tmp.write_bytes(data)
            os.chmod(tmp, f.stat().st_mode & 0o7777)
            os.replace(tmp, f)
        except OSError as e:
            tmp.unlink(missing_ok=True)
            print(f"cherrie: {f} 을(를) 쓰지 못했다({e.strerror}). 여기까지 썼다({len(done)}개): " + ", ".join(map(str, done)), file=sys.stderr)
            return False
        done.append(f)
    return True


def main(argv=None):
    ap = argparse.ArgumentParser(description="Armatura 0.1 이름을 Cherrie 0.2 이름으로 바꾼다")
    ap.add_argument("paths", nargs="+")
    ap.add_argument("--dry-run", action="store_true", help="쓰지 않고 바뀔 목록만 출력한다")
    ap.add_argument("--prefix-all", action="store_true", help="목록에 없는 ui- 이름도 모두 바꾼다")
    ap.add_argument("--rules", default=str(DEFAULT_RULES))
    args = ap.parse_args(argv)
    rules = load_rules(args.rules)
    total, unknown_all, changed = Counter(), Counter(), 0
    notes_all = {}
    skipped = []
    skipped_dirs = []
    changes = []
    for f in iter_files(args.paths, skipped, skipped_dirs):
        try:
            raw = f.read_bytes()
            text = raw.decode("utf-8")  # BOM(\ufeff)과 줄바꿈(CRLF)을 그대로 둔다
        except (UnicodeDecodeError, OSError):
            continue
        if "\0" in text:
            continue
        new, counts, unknown, notes = convert(text, rules, args.prefix_all)
        unknown_all.update(unknown)
        for kind, c in notes.items():
            for what, n in c.items():
                notes_all.setdefault(kind, {}).setdefault(what, []).append(f"{f}×{n}")
        if new == text:
            continue
        changed += 1
        total.update(counts)
        print(f"{f}: " + " ".join(f"{k} {v}" for k, v in sorted(counts.items())))
        changes.append((f, new.encode("utf-8")))
    verb = "바뀔" if args.dry_run else "바꾼"
    print(f"{verb} 파일 {changed}개 · " + " · ".join(f"{k} {v}" for k, v in sorted(total.items())))
    left = {k: v for k, v in unknown_all.items() if not args.prefix_all}
    if left:
        print(f"목록에 없어 그대로 둔 ui- 이름 {len(left)}개: " + ", ".join(sorted(left)[:40]))
    if skipped:
        print(f"2MB 넘어 건너뛴 파일 {len(skipped)}개: " + ", ".join(map(str, skipped[:5])))
    if skipped_dirs:
        print(f"설치 폴더라 건너뛴 폴더 {len(skipped_dirs)}개(받은 파일은 update 로 새 판을 받는다): " + ", ".join(map(str, sorted(skipped_dirs)[:5])))
    for kind, items in sorted(notes_all.items()):
        print(f"바꾸지 않고 알림 - {kind} {sum(len(v) for v in items.values())}곳(직접 본다):")
        for what, where in sorted(items.items()):
            print(f"  {what}  {', '.join(where[:3])}" + (f" 외 {len(where) - 3}곳" if len(where) > 3 else ""))
    if not args.dry_run and changes and not write_all(changes):
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
