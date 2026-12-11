#!/usr/bin/env python3
"""npm 꾸러미 이름이 옛 꼴로 남지 않았는지 본다.

꾸러미 이름은 package.json 의 name 하나가 정한다(@cherrie-labs/ui). 문서·시험·도구에
범위 없는 옛 이름으로 적은 가져오기 경로(cherrie/react 꼴)와 설치·실행 명령(npx cherrie, npm i cherrie)이
남으면 종료 코드 1 이다. 명령 이름 cherrie(cherrie init), 클래스 cherrie-, 폴더 cherrie/ 는 대상이 아니다.

  python3 scripts/check_package_name.py
"""
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ENTRIES = r"(?:react|headless|css|js|vue|tailwind\.css|package\.json)"
# (이름, 정규식). 앞이 영문·숫자·_·.·/·@·- 면 다른 이름의 일부(@cherrie-labs/ui/react, node_modules/… 경로)라 보지 않는다
OLD = [
    ("가져오기 경로", re.compile(r"(?<![\w./@-])cherrie/" + ENTRIES + r"(?![\w-])")),
    ("npx 명령", re.compile(r"npx cherrie(?![\w-])")),
    ("설치 명령", re.compile(r"(?:npm (?:i|install|add)|pnpm add|yarn add)(?: -D| --save-dev)? cherrie(?![\w/-])")),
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
