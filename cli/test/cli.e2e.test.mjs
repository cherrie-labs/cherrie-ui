// CLI 끝에서 끝까지 시험: 임시 폴더에서 init → add Button Dialog → update → migrate(옛 이름 견본) → docs Dialog.
// 내려받지 않고 이 저장소 폴더를 CHERRIE_SOURCE 로 준다. 기대값은 dist/parts.json(JSON)에서 따로 셈한다
// (CLI 는 dist/parts.txt 를 읽으므로, 두 표현이 같은 답을 내는지도 함께 본다).
//
//   node --test cli/test/*.test.mjs
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { PACKAGE_ROOT } from "../paths.mjs";
import { latestTag, layerNameOf } from "../source.mjs";
import { parseParts, resolve } from "../parts.mjs";

const BIN = path.join(PACKAGE_ROOT, "bin", "cherrie.mjs");
const read = (...p) => fs.readFileSync(path.join(PACKAGE_ROOT, ...p), "utf8");
const DATA = JSON.parse(read("dist", "parts.json"));

const mkTmp = () => fs.mkdtempSync(path.join(os.tmpdir(), "cherrie-e2e-"));
function cherrie(cwd, args, { source = PACKAGE_ROOT, env = {} } = {}) {
  const r = spawnSync(process.execPath, [BIN, ...args], {
    cwd,
    encoding: "utf8",
    env: { ...process.env, CHERRIE_SOURCE: source, ...env },
    input: "", // 터미널이 아니다
  });
  return { code: r.status, out: r.stdout, err: r.stderr };
}
const body = (file) => fs.readFileSync(file, "utf8").split("\n").slice(3).join("\n"); // 머리 세 줄 주석을 뗀다

// parts.json 에서 고른 부품이 쓰는 파일 차례를 셈한다
function expectedFiles(names, extraIcons = []) {
  const css = new Set(DATA.always.css);
  const js = new Set(DATA.always.js);
  const icons = new Set(extraIcons);
  for (const n of names) {
    DATA.components[n].css.forEach((f) => css.add(f));
    DATA.components[n].js.forEach((f) => js.add(f));
    DATA.components[n].icons.forEach((i) => icons.add(i));
  }
  const iconFiles = Object.keys(DATA.size).filter((k) => k.startsWith("dist/parts/icons/")).map((k) => k.slice("dist/parts/icons/".length, -".min.js".length)).sort();
  const jsOrder = [];
  for (const f of DATA.order.js) {
    if (f === DATA.iconRuntime) {
      iconFiles.filter((i) => icons.has(i)).forEach((i) => jsOrder.push(`icons/${i}.min.js`));
      jsOrder.push(`js/${f.replace(/\.js$/, ".min.js")}`);
    } else if (js.has(f)) {
      jsOrder.push(`SRC:${f}`);
    }
  }
  return { css: DATA.order.css.filter((f) => css.has(f)), js: jsOrder };
}

function expectedMin(names, extraIcons = []) {
  const e = expectedFiles(names, extraIcons);
  const css = [read("dist", "parts", DATA.tokens ?? "tokens.min.css"), ...e.css.map((f) => read("dist", "parts", "css", f.replace(/\.css$/, ".min.css")))].map((t) => t + "\n").join("");
  const js = e.js.map((f) => (f.startsWith("SRC:") ? read("dist", "parts", "js", f.slice(4).replace(/\.js$/, ".min.js")) : read("dist", "parts", f)) + "\n").join("");
  return { css, js };
}

function expectedSrc(names, layer, extraIcons = []) {
  const e = expectedFiles(names, extraIcons);
  let css = read("tokens.css") + "\n" + `\n@layer ${layer} {\n\n`;
  for (const f of e.css) css += `/* ── ${f} ── */\n` + read("src", "css", f) + "\n";
  css += `} /* @layer ${layer} */\n`;
  // 헤드리스 조각(h-*.js)은 src/js 에 원본이 없어 원본으로 받아도 압축판이 온다
  const js = e.js.map((f) => (f.startsWith("SRC:h-")
    ? read("dist", "parts", "js", f.slice(4).replace(/\.js$/, ".min.js"))
    : f.startsWith("SRC:")
      ? `/* ── ${f.slice(4)} ── */\n` + read("src", "js", f.slice(4))
      : read("dist", "parts", f)) + "\n").join("");
  return { css, js };
}

describe("부품 차례", () => {
  it("parts.txt 로 셈한 차례가 parts.json 으로 셈한 것과 같다(부품 전부)", () => {
    const data = parseParts(read("dist", "parts.txt"));
    assert.deepEqual([...data.comps.keys()].sort(), Object.keys(DATA.components).sort());
    for (const name of Object.keys(DATA.components)) {
      const { ops } = resolve(data, [name]);
      const e = expectedFiles([name]);
      assert.deepEqual(ops.filter((o) => o.kind === "css").map((o) => o.file), e.css, name);
      const js = ops.filter((o) => o.kind !== "css").map((o) => (o.kind === "js" ? `SRC:${o.file}` : o.kind === "icon" ? `icons/${o.file}.min.js` : `js/${o.file.replace(/\.js$/, ".min.js")}`));
      assert.deepEqual(js, e.js, name);
    }
  });
  it("CHERRIE_DEFAULT_TAG 가 있으면 가장 새 판을 묻지 않고 그 판을 쓴다", async () => {
    process.env.CHERRIE_DEFAULT_TAG = "v0.2.7";
    try {
      assert.equal(await latestTag(), "v0.2.7");
      process.env.CHERRIE_DEFAULT_TAG = "latest";
      await assert.rejects(latestTag(), /v0\.2\.N 꼴/);
    } finally {
      delete process.env.CHERRIE_DEFAULT_TAG;
    }
  });
  it("층 이름은 받은 tokens.css 가 정한다", () => {
    assert.equal(layerNameOf("/* x */\n@layer armatura {\n"), "armatura");
    assert.equal(layerNameOf("@layer cherrie {\n.a{}"), "cherrie");
    assert.throws(() => layerNameOf(":root{}"), /@layer 이름/);
  });
});

describe("끝에서 끝까지", () => {
  const dir = mkTmp();

  it("init: Tailwind 없이", () => {
    const r = cherrie(dir, ["init", "--no-tailwind", "--no-react"]);
    assert.equal(r.code, 0, r.err);
    const start = fs.readFileSync(path.join(dir, "cherrie", "start.css"), "utf8");
    assert.match(start, /^@layer cherrie, product;$/m);
    assert.ok(start.indexOf("@layer cherrie, product;") < start.indexOf("@import"));
    assert.ok(fs.readFileSync(path.join(dir, "cherrie", "AGENTS.cherrie.md"), "utf8").length > 1000);
    assert.deepEqual(JSON.parse(fs.readFileSync(path.join(dir, "cherrie", "cherrie.json"), "utf8")).project, { tailwind: false, react: false });
  });

  it("init: 이미 있는 파일은 건너뛰고 --force 면 덮어쓴다", () => {
    const file = path.join(dir, "cherrie", "start.css");
    fs.writeFileSync(file, "/* 내가 고침 */\n");
    assert.match(cherrie(dir, ["init", "--no-tailwind", "--no-react"]).out, /건너뜀/);
    assert.equal(fs.readFileSync(file, "utf8"), "/* 내가 고침 */\n");
    assert.equal(cherrie(dir, ["init", "--no-tailwind", "--no-react", "--force"]).code, 0);
    assert.match(fs.readFileSync(file, "utf8"), /@layer cherrie, product;/);
  });

  it("init: Tailwind 이면 import 순서가 theme → base → cherrie → utilities", () => {
    const d = mkTmp();
    const r = cherrie(d, ["init", "--tailwind", "--react"]);
    assert.equal(r.code, 0, r.err);
    const start = fs.readFileSync(path.join(d, "cherrie", "start.css"), "utf8");
    const at = ["theme.css", "preflight.css", '"@cherrie-labs/ui/css"', '"@cherrie-labs/ui/tailwind.css"', "utilities.css"].map((s) => start.indexOf(`@import "${s.startsWith('"') ? s.slice(1, -1) : "tailwindcss/" + s}`));
    assert.ok(at.every((n, i) => n >= 0 && (i === 0 || n > at[i - 1])), at.join());
    assert.match(r.out, /npm i @cherrie-labs\/ui react react-dom/);
  });

  it("init: package.json 에 tailwindcss 가 있으면 터미널이 아닐 때 Tailwind 로 본다", () => {
    const d = mkTmp();
    fs.writeFileSync(path.join(d, "package.json"), JSON.stringify({ devDependencies: { tailwindcss: "^4.0.0" } }));
    const r = cherrie(d, ["init"]);
    assert.equal(r.code, 0, r.err);
    assert.match(fs.readFileSync(path.join(d, "cherrie", "start.css"), "utf8"), /tailwindcss\/theme\.css/);
  });

  it("add Button Dialog: 원본은 parts.json 으로 셈한 파일을 같은 차례로 잇고 @layer cherrie 로 감싼다", () => {
    const r = cherrie(dir, ["add", "Button", "Dialog"]);
    assert.equal(r.code, 0, r.err);
    const e = expectedSrc(["Button", "Dialog"], "cherrie");
    assert.equal(body(path.join(dir, "cherrie", "cherrie.css")), e.css);
    assert.equal(body(path.join(dir, "cherrie", "cherrie.js")), e.js);
    const state = JSON.parse(fs.readFileSync(path.join(dir, "cherrie", "cherrie.json"), "utf8"));
    assert.deepEqual({ ...state, project: undefined }, { tag: "local", min: false, components: ["Button", "Dialog"], icons: [], project: undefined });
    assert.deepEqual(state.project, { tailwind: false, react: false }, "init 이 적은 project 를 add 가 지우지 않는다");
    assert.match(fs.readFileSync(path.join(dir, "cherrie", "cherrie.css"), "utf8"), /^\/\* Cherrie @local — /);
  });

  it("add 를 거듭하면 부품이 쌓이고, remove 가 빼고, list 가 부품을 보인다", () => {
    assert.equal(cherrie(dir, ["add", "Alert", "--icons", "arrow-right"]).code, 0);
    let e = expectedSrc(["Button", "Dialog", "Alert"], "cherrie", ["arrow-right"]);
    assert.equal(body(path.join(dir, "cherrie", "cherrie.css")), e.css);
    assert.equal(body(path.join(dir, "cherrie", "cherrie.js")), e.js);
    assert.equal(cherrie(dir, ["remove", "Alert", "--icons", "arrow-right"]).code, 0);
    e = expectedSrc(["Button", "Dialog"], "cherrie");
    assert.equal(body(path.join(dir, "cherrie", "cherrie.css")), e.css);
    const list = cherrie(dir, ["list"]);
    assert.equal(list.code, 0);
    assert.ok(list.out.includes("  Dialog\n") && list.out.includes("  Button\n"));
  });

  it("add 는 모르는 부품이면 아무것도 쓰지 않고 실패한다", () => {
    const before = fs.readFileSync(path.join(dir, "cherrie", "cherrie.css"), "utf8");
    const r = cherrie(dir, ["add", "NoSuchPart"]);
    assert.equal(r.code, 1);
    assert.match(r.err, /없는 부품: NoSuchPart/);
    assert.equal(fs.readFileSync(path.join(dir, "cherrie", "cherrie.css"), "utf8"), before);
    assert.equal(cherrie(dir, ["add", "Button", "--icons", "no-such-icon"]).code, 1);
    assert.equal(fs.readFileSync(path.join(dir, "cherrie", "cherrie.css"), "utf8"), before);
  });

  it("update: 같은 부품을 처음부터 다시 만든다(손으로 고친 것은 사라진다)", () => {
    const css = path.join(dir, "cherrie", "cherrie.css");
    const original = fs.readFileSync(css, "utf8");
    fs.appendFileSync(css, "/* 손으로 고침 */\n");
    const r = cherrie(dir, ["update"]);
    assert.equal(r.code, 0, r.err);
    assert.equal(fs.readFileSync(css, "utf8"), original);
  });

  it("--min 은 압축 파일을 그대로 잇고 기록에 남는다. update 가 기록을 따른다", () => {
    const d = mkTmp();
    assert.equal(cherrie(d, ["add", "Button", "Dialog", "--min"]).code, 0);
    const e = expectedMin(["Button", "Dialog"]);
    assert.equal(body(path.join(d, "cherrie", "cherrie.css")), e.css);
    assert.equal(body(path.join(d, "cherrie", "cherrie.js")), e.js);
    assert.equal(JSON.parse(fs.readFileSync(path.join(d, "cherrie", "cherrie.json"), "utf8")).min, true);
    assert.equal(cherrie(d, ["add", "Alert"]).code, 0);
    assert.equal(body(path.join(d, "cherrie", "cherrie.css")), expectedMin(["Button", "Dialog", "Alert"]).css, "--min 을 다시 주지 않아도 기록대로");
  });

  it("migrate: 옛 이름 견본은 목록만 보이고 --yes 에서만 고친다", () => {
    const sample = path.join(dir, "old.html");
    const OLD = '<link rel="stylesheet" href="armatura/armatura.css">\n<style>@layer armatura, product; .ui-card { color: var(--text); }</style>\n'
      + '<div class="ui-dialog" data-ui="dialog" data-ui-open><button class="ui-btn ui-btn--lg">확인</button></div>\n<script>Armatura.dialog.open(el)</script>\n';
    fs.writeFileSync(sample, OLD);
    const dry = cherrie(dir, ["migrate", "old.html", "--dry-run"]);
    assert.equal(dry.code, 0, dry.err);
    assert.match(dry.out, /old\.html: .*클래스/);
    assert.match(dry.out, /old\.html: .*스크립트 호출 1/);
    assert.equal(fs.readFileSync(sample, "utf8"), OLD);
    assert.equal(cherrie(dir, ["migrate", "old.html"]).code, 2, "터미널이 아니면 확인을 못 받는다");
    assert.equal(fs.readFileSync(sample, "utf8"), OLD);
    const r = cherrie(dir, ["migrate", "old.html", "--yes"]);
    assert.equal(r.code, 0, r.err);
    const after = fs.readFileSync(sample, "utf8");
    assert.match(after, /@layer cherrie, product;/);
    assert.match(after, /\.cherrie-card \{ color: var\(--cherrie-text\); \}/);
    assert.match(after, /<div class="cherrie-dialog" data-cherrie="dialog" data-cherrie-open><button class="cherrie-btn cherrie-btn--lg">/);
    assert.match(after, /<script>Cherrie\.get\(el\)\?\.open\(\)<\/script>/);
    assert.match(after, /href="armatura\/armatura\.css"/, "파일 경로는 알아서 바꾸지 않는다");
    assert.equal(cherrie(dir, ["migrate", "old.html", "--yes"]).out.includes("바뀔 파일 0개"), true, "두 번 돌려도 같다");
  });

  it("docs Dialog: 짝 문서를 그대로 출력한다", () => {
    const r = cherrie(dir, ["docs", "Dialog"]);
    assert.equal(r.code, 0, r.err);
    assert.equal(r.out, read("examples", "sample-site", "system", "agents", "components", "Dialog.md").replace(/\n$/, "") + "\n");
    assert.match(r.out, /Dialog/);
    assert.equal(cherrie(dir, ["docs", "dialog"]).out, r.out, "대소문자는 가리지 않는다");
  });

  it("docs: 없는 부품은 실패하고 비슷한 이름을 알린다. 이름이 없으면 목록", () => {
    const r = cherrie(dir, ["docs", "Dial"]);
    assert.equal(r.code, 1);
    assert.match(r.err, /비슷한 이름: .*Dialog/);
    const list = cherrie(dir, ["docs"]);
    assert.equal(list.code, 0);
    assert.match(list.out, /부품 \d+개: .*Button/);
  });

  it("모르는 명령·선택은 종료 코드 1", () => {
    assert.equal(cherrie(dir, ["nope"]).code, 1);
    assert.equal(cherrie(dir, ["add", "Button", "--nope"]).code, 1);
    assert.equal(cherrie(dir, ["--version"]).out.trim(), JSON.parse(read("package.json")).version);
  });
});

const fakeSource = (version, layer) => {
  const src = mkTmp();
  const put = (rel, text) => { fs.mkdirSync(path.dirname(path.join(src, rel)), { recursive: true }); fs.writeFileSync(path.join(src, rel), text); };
  put("VERSION", version + "\n");
  put("tokens.css", `@layer ${layer} {\n:root{--text:#000}\n}\n`);
  put("src/css/00-base.css", ".base{}\n");
  put("src/css/x.css", ".x{}\n");
  put("src/js/00-core.js", "core()\n");
  put("dist/parts/js/01-icons.min.js", "icons()\n");
  put("dist/AGENTS.armatura.md", "# 규칙\n");
  put("dist/parts.txt", [
    "always\t00-base.css\t00-core.js",
    "order\t00-base.css x.css\t00-core.js 01-icons.js",
    "iconRuntime\t01-icons.js",
    "icons\t",
    "c\tX\t00-base.css x.css\t-\t-",
  ].join("\n") + "\n");
  return { src, put };
};

describe("옛 판(0.1) 기록과 섞일 때", () => {
  const legacy = () => {
    const d = mkTmp();
    fs.mkdirSync(path.join(d, "armatura"));
    const files = { "armatura.css": "/* 손으로 고침 */ .mine{}", "armatura.js": "mine()", "AGENTS.armatura.md": "옛 규칙", "armatura.json": JSON.stringify({ tag: "v0.1.9", min: false, components: ["Button"], icons: [] }, null, 2) };
    for (const [n, t] of Object.entries(files)) fs.writeFileSync(path.join(d, "armatura", n), t);
    return { d, files };
  };

  it("플래그 없이 update·add·remove 하면 거절하고 옛 파일을 하나도 건드리지 않는다. list 는 받는다", () => {
    const { d, files } = legacy();
    for (const args of [["update"], ["add", "Alert"], ["remove", "Button"]]) {
      const r = cherrie(d, args);
      assert.equal(r.code, 1, args.join(" "));
      assert.match(r.err, /npx @cherrie-labs\/ui migrate/);
      assert.match(r.err, /npx @cherrie-labs\/ui update --from-armatura/);
    }
    const list = cherrie(d, ["list"]);
    assert.equal(list.code, 0, list.err);
    assert.match(list.out, /^ {2}Button$/m);
    assert.deepEqual(fs.readdirSync(path.join(d, "armatura")).sort(), Object.keys(files).sort());
    for (const [n, t] of Object.entries(files)) assert.equal(fs.readFileSync(path.join(d, "armatura", n), "utf8"), t, n);
    assert.equal(fs.existsSync(path.join(d, "cherrie")), false);
  });

  it("update --from-armatura 는 cherrie/ 에 새로 만들고 옛 파일은 .bak 으로 옮긴다(지우지 않는다)", () => {
    const { d, files } = legacy();
    const r = cherrie(d, ["update", "--from-armatura"]);
    assert.equal(r.code, 0, r.err);
    assert.equal(body(path.join(d, "cherrie", "cherrie.css")), expectedSrc(["Button"], "cherrie").css);
    for (const [n, t] of Object.entries(files)) {
      assert.equal(fs.existsSync(path.join(d, "armatura", n)), false, `${n} 은 .bak 으로 옮겨졌다`);
      assert.equal(fs.readFileSync(path.join(d, "armatura", `${n}.bak`), "utf8"), t, `${n}.bak`);
    }
    assert.deepEqual(JSON.parse(fs.readFileSync(path.join(d, "cherrie", "cherrie.json"), "utf8")).components, ["Button"]);
    // 제품 AGENTS.md 가 없으면 규칙 줄을 더하라고 안내한다
    assert.match(r.out, /「화면 규칙은 cherrie\/AGENTS\.cherrie\.md 를 따른다」를 더한다/);
    // 같은 .bak 이 이미 있으면 덮어쓰지 않고 번호를 붙인다
    fs.writeFileSync(path.join(d, "armatura", "armatura.css"), "또 고침");
    fs.writeFileSync(path.join(d, "armatura", "armatura.json"), files["armatura.json"]);
    assert.equal(cherrie(d, ["update", "--from-armatura", "--dir", "armatura"]).code, 0);
    assert.equal(fs.readFileSync(path.join(d, "armatura", "armatura.css.bak"), "utf8"), files["armatura.css"]);
    assert.equal(fs.readFileSync(path.join(d, "armatura", "armatura.css.bak.1"), "utf8"), "또 고침");
  });

  it("update --from-armatura 는 제품 AGENTS.md·CLAUDE.md 의 옛 규칙 요약 경로를 새 경로로 고치고 알린다", () => {
    const { d } = legacy();
    const agents = "# 제품\n화면 규칙은 armatura/AGENTS.armatura.md 를 따른다.\r\n같은 줄 ./armatura/AGENTS.armatura.md, 다른 경로 web/armatura/AGENTS.armatura.md\n";
    const claude = "@AGENTS.md\n";
    fs.writeFileSync(path.join(d, "AGENTS.md"), agents);
    fs.writeFileSync(path.join(d, "CLAUDE.md"), claude);
    const r = cherrie(d, ["update", "--from-armatura"]);
    assert.equal(r.code, 0, r.err);
    assert.equal(fs.readFileSync(path.join(d, "AGENTS.md"), "utf8"),
      "# 제품\n화면 규칙은 cherrie/AGENTS.cherrie.md 를 따른다.\r\n같은 줄 ./cherrie/AGENTS.cherrie.md, 다른 경로 web/armatura/AGENTS.armatura.md\n");
    assert.equal(fs.readFileSync(path.join(d, "CLAUDE.md"), "utf8"), claude);
    assert.match(r.out, /AGENTS\.md: armatura\/AGENTS\.armatura\.md 을\(를\) cherrie\/AGENTS\.cherrie\.md 로 고쳤다/);
    assert.doesNotMatch(r.out, /를 따른다」를 더한다/);
    assert.ok(fs.existsSync(path.join(d, "cherrie", "AGENTS.cherrie.md")));
  });

  it("받은 tokens.css 의 층 이름이 armatura 면 그 이름으로 감싼다(가짜 저장소 폴더로)", () => {
    const { src } = fakeSource("0.1", "armatura");
    const d = mkTmp();
    const r = cherrie(d, ["add", "X"], { source: src });
    assert.equal(r.code, 0, r.err);
    const css = fs.readFileSync(path.join(d, "cherrie", "cherrie.css"), "utf8");
    assert.match(css, /\n@layer armatura \{\n/);
    assert.match(css, /\} \/\* @layer armatura \*\/\n$/);
    assert.doesNotMatch(css, /@layer cherrie/);
  });
});

describe("판과 입력 검사", () => {
  it("0.1 태그로는 cherrie 파일을 만들지 않고 옛 install.sh 를 안내한다", () => {
    for (const args of [["add", "Button", "--tag", "v0.1.6"], ["update", "--tag", "v0.1.6"]]) {
      const d = mkTmp();
      if (args[0] === "update") { cherrie(d, ["add", "X"], { source: fakeSource("0.2", "cherrie").src }); }
      const r = cherrie(d, args, { source: "" });
      assert.equal(r.code, 1, args.join(" "));
      assert.match(r.err, /install\.sh/);
      assert.equal(fs.existsSync(path.join(d, "cherrie", "cherrie.css")), args[0] === "update");
    }
  });

  it("cherrie.json 의 tag 가 0.1 판이거나 꼴이 아니면 거절한다", () => {
    for (const tag of ["v0.1.9", "../../etc", "latest", "v0.2.1/../../x"]) {
      const d = mkTmp();
      fs.mkdirSync(path.join(d, "cherrie"));
      fs.writeFileSync(path.join(d, "cherrie", "cherrie.json"), JSON.stringify({ tag, min: false, components: ["X"], icons: [] }));
      const r = cherrie(d, ["update"], { source: "" });
      assert.equal(r.code, 1, tag);
      assert.match(r.err, /판/);
    }
  });

  it("가장 새 판은 CLI 자신의 판(0.2)에서만 고른다", async () => {
    const { pickLatest } = await import("../source.mjs");
    assert.equal(pickLatest(["v0.1.9", "v0.2.3", "v0.2.10", "v0.3.0", "x", "v0.2.9"]), "v0.2.10");
    assert.throws(() => pickLatest(["v0.1.9", "v0.3.0"]), /v0\.2\.N 릴리스가 아직 없다/);
    process.env.CHERRIE_DEFAULT_TAG = "v0.1.5";
    try { await assert.rejects(latestTag(), /받는 판\(0\.2\)/); } finally { delete process.env.CHERRIE_DEFAULT_TAG; }
  });

  it("부품 목록의 파일 이름이 경로를 벗어나면 거절한다", () => {
    const { src, put } = fakeSource("0.2", "cherrie");
    put("dist/parts.txt", fs.readFileSync(path.join(src, "dist/parts.txt"), "utf8").replace("00-base.css x.css", "00-base.css ../../evil.css"));
    const d = mkTmp();
    const r = cherrie(d, ["add", "X"], { source: src });
    assert.equal(r.code, 1);
    assert.match(r.err, /이름/);
    assert.equal(fs.existsSync(path.join(d, "cherrie", "cherrie.css")), false);
  });

  it("저장소 폴더 밖 경로는 읽지 않는다", async () => {
    const { openSource } = await import("../source.mjs");
    const src = openSource({ source: PACKAGE_ROOT });
    assert.equal(await src.tryText("../package.json"), null);
    assert.ok(await src.tryText("package.json"));
  });

  it("규칙 요약 받기: 없음(404)과 네트워크 실패를 가른다", async () => {
    const { openSource, textOf } = await import("../source.mjs");
    const real = globalThis.fetch;
    try {
      globalThis.fetch = async () => ({ ok: false, status: 404 });
      assert.equal(await openSource({ tag: "v0.2.1" }).tryText("dist/AGENTS.cherrie.md"), null);
      await assert.rejects(textOf(openSource({ tag: "v0.2.1" }), "dist/AGENTS.cherrie.md", "dist/AGENTS.armatura.md"), /그 판에 없다/);
      globalThis.fetch = async () => { throw new TypeError("fetch failed"); };
      await assert.rejects(openSource({ tag: "v0.2.1" }).tryText("dist/AGENTS.cherrie.md"), /네트워크/);
      globalThis.fetch = async () => ({ ok: false, status: 503 });
      await assert.rejects(openSource({ tag: "v0.2.1" }).tryText("x"), /네트워크|503/);
    } finally {
      globalThis.fetch = real;
    }
  });

  it("--min 은 층 null 을 찍지 않고, --no-min 이 압축을 되돌린다", () => {
    const d = mkTmp();
    const r = cherrie(d, ["add", "Button", "--min"]);
    assert.equal(r.code, 0, r.err);
    assert.doesNotMatch(r.out, /null/);
    assert.equal(cherrie(d, ["add", "Alert", "--no-min"]).code, 0);
    assert.equal(JSON.parse(fs.readFileSync(path.join(d, "cherrie", "cherrie.json"), "utf8")).min, false);
    assert.equal(body(path.join(d, "cherrie", "cherrie.css")), expectedSrc(["Button", "Alert"], "cherrie").css);
  });
});
