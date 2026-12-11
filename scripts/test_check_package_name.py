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
    'import { init } from "cherrie";',
    "import { init } from 'cherrie'",
    'const c = require("cherrie");',
    "const c = await import('cherrie');",
    'import "cherrie";',
    '    "cherrie": "^0.2.0",',
    '"cherrie":"~0.2"',
    '"cherrie": "0.2.1"',
    '"cherrie": "latest"',
    "npm i -S cherrie",
    "npm i --save cherrie",
    "npm install -g cherrie",
    "yarn add -D cherrie",
    "pnpm dlx cherrie init",
    "npx -y cherrie add Button",
    "npx --yes cherrie init",
    "yarn dlx cherrie init",
    "bunx cherrie init",
    "npx cherrie@0.2.1 init",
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
    "cherrie add Button Dialog",
    "npx @cherrie-labs/ui init",
    'import { init } from "@cherrie-labs/ui";',
    'require("@cherrie-labs/ui/react")',
    '"bin": { "cherrie": "bin/cherrie.mjs" }',
    '  "cherrie": "bin/cherrie.mjs"',
    '"@cherrie-labs/ui": "^0.2.0"',
    'export const DEFAULT_DIR = "cherrie";',
    'path.join(dir, "cherrie")',
    'fs.mkdirSync("cherrie")',
    "@layer cherrie, product;",
    '"layer": "cherrie"',
    'from "cherrie-extra"',
    'require("./cherrie")',
    "pnpm exec cherrie init",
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
