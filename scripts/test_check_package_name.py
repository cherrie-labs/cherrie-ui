#!/usr/bin/env python3
"""check_package_name.py 시험: 옛 꼴은 잡고, 새 꼴과 꾸러미 이름이 아닌 cherrie 는 지나간다."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from check_package_name import find  # noqa: E402

BAD = [
    'import { Dialog } from "cherrie/react";',
    "`cherrie/headless`",
    '@import "cherrie/tailwind.css";',
    "npx cherrie add Button",
    "npm i cherrie react",
    "pnpm add -D cherrie",
    "dir/node_modules/cherrie/dist",
]
GOOD = [
    'import { Dialog } from "@cherrie-labs/ui/react";',
    "npx @cherrie-labs/ui add Button",
    "npm i @cherrie-labs/ui",
    "node_modules/@cherrie-labs/ui/dist",
    "cherrie init",
    "cherrie/cherrie.css",
    '<link rel="stylesheet" href="cherrie/cherrie.css">',
    "class=\"cherrie-btn\" data-cherrie=\"dialog\"",
    "npm i cherrie-extra",
    "src/cherrie/react",
]


def main():
    fails = [f"잡지 못함: {s}" for s in BAD if not find(s)]
    fails += [f"잘못 잡음: {s} -> {find(s)}" for s in GOOD if find(s)]
    if fails:
        print("\n".join(fails))
        return 1
    print(f"check_package_name 시험 통과({len(BAD) + len(GOOD)}개)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
