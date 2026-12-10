// migrate 의 JS 판(cli/migrate-core.mjs)과 Python 판(scripts/migrate/migrate.py)이 같은 답을 내는지 본다.
// 같은 rules.json 으로 같은 글을 두 쪽에 넣어 새 글·종류별 개수·남긴 이름·알림을 견준다. python3 가 없으면 건너뛴다.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { compileRules, convert } from "../migrate-core.mjs";
import { DEFAULT_RULES } from "../migrate.mjs";
import { PACKAGE_ROOT } from "../paths.mjs";

const have = spawnSync("python3", ["-V"]).status === 0;

// 현재 파일(새 이름)을 옛 이름으로 거꾸로 돌려 옛 제품 코드 비슷한 글을 만든다
const oldify = (t) => t
  .replace(/--cherrie-/g, "--")
  .replace(/(?<![\w-])cherrie-/g, "ui-")
  .replace(/data-cherrie/g, "data-ui")
  .replace(/@layer cherrie/g, "@layer armatura")
  .replace(/Cherrie\./g, "Armatura.");

const EDGE = [
  '<button class="ui-btn ui-btn--lg" data-ui="dialog" data-ui-open>',
  "var(--text) var( --success ) --success: red; `--success` 변형 --warning 은 --surface",
  'className = "ui-" + name; [class*="ui-"] `ui-${n}` ui- 로 시작',
  "src/ui-btn.css ./ui-dialog.png </ui-btn> 파일 ui-dialog.js ui-btn.css",
  "/\\bui-btn/ el.dataset.uiOpen var(--${n}) '--' + k",
  "getPropertyValue('--surface'); setProperty(\"--page-bottom\", x); @property --lines-max { syntax: '*'; }",
  "@layer armatura, product; Armatura.dialog.open(window.Armatura); const Armatura = 1;",
  "--ui-anchor-x `--type-${n}-size` '--font-' + k 한ui-btn ui-mine",
];

function corpus() {
  const out = [...EDGE];
  const files = [];
  for (const dir of ["components", "src/css", "src/js"]) {
    const base = path.join(PACKAGE_ROOT, dir);
    for (const f of fs.readdirSync(base, { recursive: true })) {
      if (/\.(html|md|css|js)$/.test(f) && !/bundle\./.test(f)) files.push(path.join(base, f));
    }
  }
  files.sort().filter((_, i) => i % 7 === 0).forEach((f) => out.push(oldify(fs.readFileSync(f, "utf8"))));
  return out;
}

const PY = `
import json, sys
sys.path.insert(0, sys.argv[1])
import migrate
rules = migrate.load_rules(sys.argv[2])
texts = json.load(open(sys.argv[3], encoding="utf-8"))
res = []
for prefix_all in (False, True):
    for t in texts:
        new, counts, unknown, notes = migrate.convert(t, rules, prefix_all)
        res.append({"text": new, "counts": dict(counts), "unknown": dict(unknown),
                    "notes": {k: dict(v) for k, v in notes.items()}})
print(json.dumps(res, ensure_ascii=False))
`;

describe("Python 판과 같은 답", { skip: !have && "python3 가 없다" }, () => {
  it("같은 규칙·같은 글이면 새 글·개수·남긴 이름·알림이 같다(--prefix-all 둘 다)", () => {
    const texts = corpus();
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "cherrie-parity-"));
    const input = path.join(dir, "texts.json");
    fs.writeFileSync(input, JSON.stringify(texts));
    const r = spawnSync("python3", ["-c", PY, path.join(PACKAGE_ROOT, "scripts", "migrate"), DEFAULT_RULES, input], { encoding: "utf8", maxBuffer: 1 << 28 });
    assert.equal(r.status, 0, r.stderr);
    const py = JSON.parse(r.stdout);
    const rules = compileRules(JSON.parse(fs.readFileSync(DEFAULT_RULES, "utf8")));
    const obj = (m) => Object.fromEntries(m);
    let i = 0;
    for (const prefixAll of [false, true]) {
      for (const t of texts) {
        const js = convert(t, rules, { prefixAll });
        const want = py[i++];
        const got = { text: js.text, counts: obj(js.counts), unknown: obj(js.unlisted), notes: Object.fromEntries([...js.notes].map(([k, v]) => [k, obj(v)])) };
        assert.deepEqual(got, want, `글 ${(i - 1) % texts.length} (${t.slice(0, 60).replace(/\n/g, " ")})`);
      }
    }
    assert.ok(texts.length > 30);
  });
});
