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
import { main } from "../main.mjs";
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
  "ui-alert.md에서 본다 ui-btn.scss ui-btn.tsx ui-btn.vue ui-btn.svelte ui-btn.cjs 한ui-btn var(--text)에서 --text: red",
  "font-family: ui-monospace, ui-sans-serif, ui-serif, ui-rounded, monospace;",
  "@theme {\n  --font-sans: Inter;\n  --radius-md: 4px;\n  --scale-large: 2;\n}\n.a { font-family: var(--font-sans); border-radius: var(--radius-md); color: var(--text); transform: scale(var(--scale-large)); }",
  "@theme inline { --color-surface: var(--surface); } .b { color: var(--surface); }",
  "--ui-anchor-x `--type-${n}-size` '--font-' + k 한ui-btn ui-mine",
  'on("time-input:change") on("datetime-input:change") 한date-range-input:change cherrie-time-input:change time-input:changed',
  // 상태 속성(rules.json state, Python 판 states.py)
  '<dialog data-ui="dialog" data-state="closing"></dialog>\nel.setAttribute("data-state","closing"); el.setAttribute(\'data-state\', \'closing\')',
  "<div data-state='closing' data-state=closing data-state=closingx>",
  '<li data-state="done"> <li data-state=current> <li data-state="streaming"> el.setAttribute("data-state", "error"); el.setAttribute("data-state", "weird")',
  '<li data-state="unknown"> el.getAttribute("data-state") el.removeAttribute("data-state") 한data-state="done" x-data-state="done"',
  '<ol class="ui-stepper" data-current="2"> <ol data-current=\'3\'> <li data-current> aria-current="step" data-current="x"',
  '<li role="option" data-active>a</li>\n<div class="ui-tabs" data-active>\n<button class="ui-filter-bar__sheet-toggle" data-active>\r<ul role="listbox"><li data-active></li></ul>',
  "el.dataset.state = 'closing'; el.dataset.active; el.dataset['loading']; el.dataset.stateful; <div data-loading> [data-loading]",
  '<span data-open="false"> el.setAttribute("data-open", String(open)); el.setAttribute(\'data-open\', "true")',
  '<span class="ui-tooltip ui-tooltip--bottom"> .ui-tooltip--start .ui-tooltip--end .ui-tooltip--top',
  '<dialog><button class="ui-btn ui-btn--danger">지우기</button></dialog>\n<dialog role="alertdialog"><button data-ui-part="cancel">취소</button></dialog>\n<dialog role="alertdialog"><button>확인</button></dialog>',
  '<div class="ui-chat__msg"><p class="ui-chat__text x">a</p><button class="ui-chat__retry" data-cherrie-part="retry"></button></div><button className="ui-composer__stop"/>',
  '<li data-active role="option">\u2028<div data-active>\v<li role=option data-active>',
  // \uc2a4\ud06c\ub9bd\ud2b8 \ud638\ucd9c(rules.json call, Python \ud310 calls.py)
  'Armatura.dialog.open(document.getElementById("a"), { x: [1, 2] }); Armatura.stepper.set(el, 2); Cherrie.chat.scrollToEnd(l, false)',
  "Cherrie.pagination.set(`p-${f(\")\", [1, 2])}`, ',', 3) Cherrie.toc.build( nav ,\n  [{ id: 'a', label: \"(\" }]\n) Cherrie.dialog.open(Cherrie.stepper.get(s) ? a : b)",
  "Cherrie.dialog.open() Cherrie.dialog.open(...args) btn.onclick = Cherrie.dialog.close; Cherrie.dialog.open('a) Cherrie.dialog.open(a, (b)",
  "Cherrie.accordion.toggle(d, true) Cherrie.sidebar.select(i) Cherrie.select.sync(s) Cherrie.modal.open(x) Cherrie.nowFor(el) const U = Cherrie.dateUtil; Cherrie.numberInput.getValue(n)",
  "Cherrie.toast.show({ text: '\uc800\uc7a5' });\nconst t = Cherrie.toast.show(o);\nif (ok) {\n  Cherrie.toast.show(o)\n}\nCherrie.toast.show(o)\n  .close()\nx => Cherrie.toast.show(o)\nif (ok) { Cherrie.toast.show(o) }",
  'Cherrie.icon("x"); Cherrie.datatable.setRows(t, h); Cherrie.chat.append(l, m); Cherrie.toast({}); Cherrie.get("a")?.open(); MyCherrie.dialog.open(x); Cherrie.dialogs.open(x)',
  'on("ui-dialog-open", f); on("cherrie-dialog-close", f); on("cherrie-dialog:open", f) Cherrie.dialog.open(`a${"}"}`, \'\\\'\') Cherrie.dialog.open(\u{1F600}, "\u{1F600}\\\u{1F600}")',
  // 검토 5: 같음 시험이 덮지 않던 분기(EXPR_AFTER 의 :, 문자열 안 줄바꿈, ( 앞 줄바꿈, 문장 앞의 ), 템플릿 ${)
  "a ? Cherrie.toast.show(o)\n: b\nCherrie.toast.show(o)\n:x",
  "Cherrie.dialog.open('a\nb') Cherrie.dialog.open(\"x\r\") Cherrie.dialog.open(`a\nb`, c)",
  "Cherrie.dialog.open\n(x) Cherrie.dialog.open \t(y) Cherrie.dialog.open\r\n(z)",
  "if (ok) Cherrie.toast.show(o); while (x) Cherrie.toast.show(p)\nfor (;;) Cherrie.toast.show(q).close()",
  "Cherrie.dialog.open(`a${b}`, c) Cherrie.dialog.open(`${`x${y}`}`) Cherrie.dialog.open(`\\${a}`, `}`) Cherrie.dialog.open(`${a}${b}`.trim(), `${c})`)",
  // 검토 6: 인자 안 주석·정규식, 문자열·주석 안 호출, 사건 속성, 구조 분해·?.·[…], 대상 없을 때 반환이 바뀌는 호출
  "Cherrie.dialog.open(a /* ) */) Cherrie.dialog.open(a // x, y\n, c) Cherrie.dialog.open(a, b /* , */) Cherrie.dialog.open(a /* )",
  "Cherrie.dialog.open(/\\)/.test(s) ? a : b) Cherrie.dialog.open(a, /x/) Cherrie.dialog.open(a / 2, b) Cherrie.dialog.open((a) / 2) Cherrie.dialog.open(f(() => { a; /x/ }))",
  'x = "Cherrie.dialog.open(x)"; y = \'Cherrie.toast.show(o)\'; `Cherrie.dialog.open(x)`; `${Cherrie.dialog.open(x)}` // Cherrie.dialog.open(x)',
  "/* Cherrie.dialog.open(x) */ Cherrie.dialog.open(y)\n/**\n * Cherrie.dialog.open(x)\n */\nCherrie.dialog.open(z) /* a */ x /* Cherrie.dialog.open(w)\n */ Cherrie.dialog.open(v)",
  "src/*.js\nCherrie.dialog.open(x)\n'/*' Cherrie.dialog.open(y)\n// /*\nCherrie.dialog.open(z)",
  '<button onclick="Armatura.dialog.open(\'d\')" title="Cherrie.dialog.open(x)"> <a onclick = \'Cherrie.toast.show({ text: "a" })\'>',
  "const { dialog } = Cherrie; const {\n dialog,\n toast: T\n} = window.Armatura; let { get, icon } = Cherrie; Cherrie?.dialog.open(x) Cherrie['dialog'].open(x) Armatura['dialog'].open(x) Armatura?.[\"stepper\"].get(s) Cherrie [ `toast` ]",
  "n = Armatura.stepper.get(s); p = Cherrie.pagination.get(el); t = Cherrie.timer.state(el); on = Cherrie.toggleButton.isOn(b); Cherrie.stepper.get()",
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

  it("파일 단위로도 같다: BOM·CRLF·LF 를 그대로 두고 같은 바이트를 쓴다", () => {
    const files = {
      "bom-crlf.css": Buffer.from("\xef\xbb\xbf.ui-btn {\r\n  color: var(--text);\r\n}\r\n", "latin1"),
      "lf.html": Buffer.from('<p class="ui-btn ui-dialog">한ui-btn ui-alert.md에서</p>\n'),
      "mixed.css": Buffer.from(".ui-btn {\r\n}\n@layer armatura {}\n"),
      "theme.css": Buffer.from("@theme { --font-sans: x; }\n.a { font-family: var(--font-sans), ui-monospace; }\n"),
      "noop.txt": Buffer.from("그대로\n"),
      "armatura/armatura.css": Buffer.from(".ui-btn{}\n"),
      "web/cherrie/cherrie.css": Buffer.from(".ui-btn{}\n"),
      "build/x.css": Buffer.from(".ui-btn{}\n"),
    };
    const mk = () => {
      const d = fs.mkdtempSync(path.join(os.tmpdir(), "cherrie-parity-files-"));
      for (const [n, b] of Object.entries(files)) {
        fs.mkdirSync(path.dirname(path.join(d, n)), { recursive: true });
        fs.writeFileSync(path.join(d, n), b);
      }
      return d;
    };
    const a = mk();
    const b = mk();
    const r = spawnSync("python3", [path.join(PACKAGE_ROOT, "scripts", "migrate", "migrate.py"), "--rules", DEFAULT_RULES, a], { encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    const sink = { stdin: { isTTY: false }, stderr: process.stderr, out() {}, err() {} };
    return main(["migrate", b, "--yes"], sink).then((code) => {
      assert.equal(code, 0);
      for (const n of Object.keys(files)) {
        assert.deepEqual([...fs.readFileSync(path.join(b, n))], [...fs.readFileSync(path.join(a, n))], n);
      }
      assert.ok(fs.readFileSync(path.join(a, "bom-crlf.css")).includes(Buffer.from("\r\n")));
      assert.equal(fs.readFileSync(path.join(a, "bom-crlf.css"))[0], 0xef);
      assert.ok(fs.readFileSync(path.join(a, "theme.css"), "utf8").includes("ui-monospace"));
    });
  });
});
