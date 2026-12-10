"""Armatura 0.1 -> Cherrie 0.2 이름 바꾸기.

규칙은 같은 폴더의 rules.json 이 갖고, 이 파일은 그 규칙을 문자열과 파일에 적용한다.
저장소 전용 꼼수 없이 제품 코드에도 쓰도록, 바꾸는 이름은 목록과 경계로만 정한다.

  python3 scripts/migrate/migrate.py [--dry-run] [--prefix-all] [--rules rules.json] 경로...

- 경로가 폴더면 안의 글 파일을 모두 본다(.git·node_modules·vendor·out 은 건너뛴다).
- --dry-run 은 파일을 쓰지 않고 바뀔 파일과 이름 종류별 개수를 출력한다.
- 클래스는 rules.json 의 목록(names·stems)에 있는 이름만 바꾼다. 목록에 없는 ui- 이름은 제품이
  따로 지은 것일 수 있어 그대로 두고 끝에 알린다. --prefix-all 을 주면 ui- 로 시작하는 이름을 모두 바꾼다.
- 이미 바뀐 이름은 다시 바꾸지 않는다(두 번 돌려도 결과가 같다).
- CSS 변수는 확실한 자리에서만 바꾼다: var(--x), 선언 `--x:`, @property --x, JS 의
  setProperty/getPropertyValue/removeProperty 의 첫 인자. 글 속의 맨 `--x` 는 이름이 클래스 변형
  (ui-alert--success 의 success)과 겹치면 줄임말일 수 있어 바꾸지 않고 알린다. 겹치지 않으면 토큰으로 보고 바꾼다.
- 바꾸지 못하는 꼴(글 속 맨 `ui-`, 경로 속 이름, `\\bui-` 정규식, dataset.ui*, 조립하는 변수 이름)은
  바꾸지 않고 끝에 알린다. 사람이 직접 본다.
"""
import argparse
import json
import re
import sys
from collections import Counter
from pathlib import Path

import states as state_rules

HERE = Path(__file__).resolve().parent
DEFAULT_RULES = HERE / "rules.json"
SKIP_DIRS = {".git", "node_modules", "vendor", "out", "__pycache__"}
NAME_CHARS = r"A-Za-z0-9_-"


class Rules:
    """rules.json 을 읽어 정규식으로 컴파일해 둔다."""

    def __init__(self, data):
        self.data = data
        cls = data["class"]
        self.class_from, self.class_to = cls["from"], cls["to"]
        self.class_names = set(cls["names"])
        self.class_stems = set(cls["stems"])
        # 이름 끝이 -·_ 면 뒤에 이을 변수 앞까지만 읽은 줄기다. 최대한 길게 읽어 목록과 견준다
        self.class_re = re.compile(r"(?<![\w-])" + re.escape(self.class_from) + r"([" + NAME_CHARS + r"]*)")
        attr = data["attribute"]
        self.attr_from, self.attr_to = attr["from"], attr["to"]
        self.attr_re = re.compile(r"(?<![\w-])" + re.escape(self.attr_from) + r"(?![A-Za-z0-9_])")
        var = data["cssVar"]
        self.var_to = var["to"]
        names = sorted(set(var["tokens"]) | set(var["publicVars"]), key=lambda n: (-len(n), n))
        alt = "|".join(re.escape(n) for n in names)
        # 클래스 변형 이름(ui-alert--success 의 success)과 겹치는 토큰 이름은 글 속에서 줄임말로 쓰이므로 맨 꼴은 알림만
        self.modifier_names = {n.split("--", 1)[1] for n in self.class_names | self.class_stems if "--" in n}
        self.modifier_names = {m for m in self.modifier_names if m} | {m.rstrip("-") for m in self.modifier_names if m.endswith("-")}
        # 확실한 자리(var(, @property, JS 의 속성 함수 첫 인자, 선언 앞의 ':')만 바꾼다. 맨 --이름 은 알림만
        self.var_re = re.compile(
            r"(?P<ctx>var\(\s*|@property\s+|(?:setProperty|getPropertyValue|removeProperty)\(\s*['\"`])--(?P<a>" + alt + r")(?![\w-])"
            r"|(?<![\w-])--(?P<b>" + alt + r")(?![\w-])(?P<decl>\s*:)?")
        stems = sorted(var["stems"], key=lambda n: (-len(n), n))
        self.stem_re = re.compile(r"(?<![\w-])--(" + "|".join(re.escape(s) for s in stems) + r")(?![A-Za-z0-9_-])")
        self.note_res = {
            "정규식 \\bui-": re.compile(r"\\b(?:ui-|data-ui)"),
            "dataset.ui*": re.compile(r"dataset\.ui(?![a-z0-9_])"),
            "조립하는 변수 이름": re.compile(r"var\(--\$\{|['\"]--['\"]\s*\+"),
        }
        self.anchor_re = re.compile(r"(?<![\w-])" + re.escape(var["anchorNameFrom"]))
        self.anchor_to = var["anchorNameTo"]
        lay = data["layer"]
        self.layer_to = lay["to"]
        frm = re.escape(lay["from"])
        self.layer_res = [
            re.compile(r"(?<=layer )" + frm + r"(?![\w-]|\.[a-z])"),
            re.compile(r"(?<=layer\()" + frm + r"(?=\))"),
        ]
        self.state = state_rules.StateRules(data["state"]) if "state" in data else None
        glob = data["global"]
        self.global_to = glob["to"]
        g = re.escape(glob["from"])
        self.global_res = [
            re.compile(r"(?<![\w$-])" + g + r"(?=\\\.|\.[A-Za-z_<\"'`])"),
            re.compile(r"(?<=window\.)" + g + r"(?![\w-])"),
            re.compile(r"(?<=globalThis\.)" + g + r"(?![\w-])"),
            re.compile(r"(?<=typeof )" + g + r"(?![\w-])"),
            re.compile(r"(?<=const )" + g + r"(?= =)"),
            re.compile(r"(?<=let )" + g + r"(?= =)"),
            re.compile(r"(?<== )" + g + r"(?=;)"),
        ]


def load_rules(path=DEFAULT_RULES):
    return Rules(json.loads(Path(path).read_text(encoding="utf-8")))


PATH_EXT = re.compile(r"\.(?:png|jpe?g|gif|svg|webp|avif|ico|html?|css|m?js|json|md|txt|py|woff2?|map)\b")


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

    def var(m):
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
    out = rules.class_re.sub(klass, text)
    out = sub(rules.attr_re, rules.attr_to, "attribute", out)
    out = rules.var_re.sub(var, out)
    out = sub(rules.stem_re, lambda m: rules.var_to + m.group(1), "cssVar", out)
    out = sub(rules.anchor_re, rules.anchor_to, "cssVar", out)
    for rx in rules.layer_res:
        out = sub(rx, rules.layer_to, "layer", out)
    for rx in rules.global_res:
        out = sub(rx, rules.global_to, "global", out)
    if rules.state:
        out, state_counts = state_rules.convert_states(out, rules.state)
        counts.update(state_counts)
        for name, n in state_rules.notices(out, rules.state).items():
            for _ in range(n):
                note("상태 속성(rules.json state.notify 참고): " + rules.state.notify[name], name)
    return out, counts, unknown, notes


def iter_files(paths):
    for p in map(Path, paths):
        if p.is_dir():
            for f in sorted(p.rglob("*")):
                if f.is_file() and not (SKIP_DIRS & set(f.relative_to(p).parts)):
                    yield f
        elif p.is_file():
            yield p
        else:
            print(f"경고: 없는 경로 {p}", file=sys.stderr)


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
    for f in iter_files(args.paths):
        try:
            text = f.read_text(encoding="utf-8")
        except (UnicodeDecodeError, OSError):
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
        if not args.dry_run:
            f.write_text(new, encoding="utf-8")
    verb = "바뀔" if args.dry_run else "바꾼"
    print(f"{verb} 파일 {changed}개 · " + " · ".join(f"{k} {v}" for k, v in sorted(total.items())))
    left = {k: v for k, v in unknown_all.items() if not args.prefix_all}
    if left:
        print(f"목록에 없어 그대로 둔 ui- 이름 {len(left)}개: " + ", ".join(sorted(left)[:40]))
    for kind, items in sorted(notes_all.items()):
        print(f"바꾸지 않고 알림 - {kind} {sum(len(v) for v in items.values())}곳(직접 본다):")
        for what, where in sorted(items.items()):
            print(f"  {what}  {', '.join(where[:3])}" + (f" 외 {len(where) - 3}곳" if len(where) > 3 else ""))
    return 0


if __name__ == "__main__":
    sys.exit(main())
