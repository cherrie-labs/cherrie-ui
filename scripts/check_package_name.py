#!/usr/bin/env python3
"""npm 꾸러미 이름이 옛 꼴로 남지 않았는지 본다.

꾸러미 이름은 package.json 의 name 하나가 정한다(@cherrie-labs/ui). 문서·시험·도구에
범위 없는 옛 이름으로 적은 가져오기 경로(cherrie/react, from "cherrie", require("cherrie"), import("cherrie")),
package.json 의존 줄("cherrie": "^0.2.0"), 설치·실행 명령(npx -y cherrie, npm i -S cherrie, pnpm dlx cherrie)이
남으면 종료 코드 1 이다. 명령 이름 cherrie(cherrie init), bin 의 "cherrie": "bin/cherrie.mjs", 클래스 cherrie-,
폴더 이름 "cherrie"·cherrie/, 층 이름 cherrie 는 대상이 아니다.

  python3 scripts/check_package_name.py
"""
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ENTRIES = r"(?:react|headless|css|js|vue|tailwind\.css|package\.json)"
# 설치·실행 명령과 꾸러미 이름 사이에 올 수 있는 선택(-D, --save, -y 등)
FLAGS = r"(?: (?:-[DSEgy]|--save(?:-dev|-exact|-optional|-peer)?|--global|--yes))*"
# (이름, 정규식). 앞이 영문·숫자·_·.·/·@·- 면 다른 이름의 일부(@cherrie-labs/ui/react, node_modules/… 경로)라 보지 않는다
OLD = [
    ("가져오기 경로", re.compile(r"(?<![\w./@-])cherrie/" + ENTRIES + r"(?![\w-])")),
    # 하위 경로 없는 꾸러미 이름. 따옴표 안이 꼭 cherrie 하나일 때만 본다(폴더 이름 "cherrie" 는 from·require·import 뒤에 오지 않는다)
    ("가져오기 경로", re.compile(r"\bfrom\s*([\"'])cherrie\1")),
    ("가져오기 경로", re.compile(r"\b(?:require|import)\s*\(\s*([\"'`])cherrie\1\s*\)")),
    ("가져오기 경로", re.compile(r"\bimport\s+([\"'])cherrie\1")),
    # package.json 의 의존 줄. 값이 판 범위(^1.0, ~0.2, 1.2.3, *, latest, workspace:…)일 때만 본다. bin 의 "cherrie": "bin/…" 는 지나간다
    ("의존 줄", re.compile(r"\"cherrie\"\s*:\s*\"(?:[\^~<>=*]|\d|x\b|latest|next|workspace:|npm:|file:|link:|github:|git\+)")),
    ("npx 명령", re.compile(r"(?:npx|pnpx|bunx|pnpm dlx|yarn dlx)" + FLAGS + r" cherrie(?![\w/-])")),
    ("설치 명령", re.compile(r"(?:npm (?:i|install|add)|pnpm (?:add|i|install)|yarn (?:global )?add|bun add)" + FLAGS + r" cherrie(?![\w/-])")),
    ("node_modules 경로", re.compile(r"node_modules/cherrie(?![\w-])")),
]
TEXT = (".md", ".mjs", ".js", ".cjs", ".py", ".json", ".ts", ".tsx", ".jsx", ".vue", ".html", ".sh", ".yml", ".css", ".txt")
SKIP = ("scripts/check_package_name.py", "scripts/test_check_package_name.py")


def find(text):
    """[(이름, 줄 번호, 걸린 글)]"""
    out = []
    for i, line in enumerate(text.split("\n"), 1):
        for name, rx in OLD:
            for m in rx.finditer(line):
                out.append((name, i, m.group(0)))
    return out


def tracked():
    r = subprocess.run(["git", "ls-files"], cwd=ROOT, capture_output=True, text=True, check=True)
    return [f for f in r.stdout.split("\n") if f.endswith(TEXT) and f not in SKIP and "package-lock" not in f]


def main():
    name = json.loads((ROOT / "package.json").read_text())["name"]
    bad = []
    if not name.startswith("@") or "/" not in name:
        bad.append(f"package.json: name 이 범위 꾸러미가 아니다({name})")
    for f in tracked():
        p = ROOT / f
        if not p.is_file():
            continue
        try:
            text = p.read_text()
        except UnicodeDecodeError:
            continue
        bad += [f"{f}:{line}: {kind} 「{hit}」" for kind, line, hit in find(text)]
    if bad:
        print("\n".join(bad))
        print(f"\n꾸러미 이름은 {name} 이다. 위 {len(bad)}곳을 {name}/… 꼴로 고친다")
        return 1
    print(f"꾸러미 이름 검사 통과({name})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
