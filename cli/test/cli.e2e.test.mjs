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
import { latestTag, layerNameFor } from "../source.mjs";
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
  const js = e.js.map((f) => (f.startsWith("SRC:")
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
  it("층 이름은 판을 따른다: 0.1 은 armatura, 0.2 부터 cherrie", () => {
    assert.equal(layerNameFor([0, 1]), "armatura");
    assert.equal(layerNameFor([0, 2]), "cherrie");
    assert.equal(layerNameFor([0, 3]), "cherrie");
    assert.equal(layerNameFor([1, 0]), "cherrie");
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
    const at = ["theme.css", "preflight.css", '"cherrie/css"', '"cherrie/tailwind.css"', "utilities.css"].map((s) => start.indexOf(`@import "${s.startsWith('"') ? s.slice(1, -1) : "tailwindcss/" + s}`));
    assert.ok(at.every((n, i) => n >= 0 && (i === 0 || n > at[i - 1])), at.join());
    assert.match(r.out, /npm i cherrie react react-dom/);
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
    assert.equal(fs.readFileSync(sample, "utf8"), OLD);
    assert.equal(cherrie(dir, ["migrate", "old.html"]).code, 2, "터미널이 아니면 확인을 못 받는다");
    assert.equal(fs.readFileSync(sample, "utf8"), OLD);
    const r = cherrie(dir, ["migrate", "old.html", "--yes"]);
    assert.equal(r.code, 0, r.err);
    const after = fs.readFileSync(sample, "utf8");
    assert.match(after, /@layer cherrie, product;/);
    assert.match(after, /\.cherrie-card \{ color: var\(--cherrie-text\); \}/);
    assert.match(after, /<div class="cherrie-dialog" data-cherrie="dialog" data-cherrie-open><button class="cherrie-btn cherrie-btn--lg">/);
    assert.match(after, /Cherrie\.dialog\.open\(el\)/);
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

describe("옛 판(0.1) 기록과 섞일 때", () => {
  it("update 가 armatura.json 기록을 cherrie.json 으로 옮기고 옛 파일을 지운다", () => {
    const d = mkTmp();
    fs.mkdirSync(path.join(d, "armatura"));
    for (const f of ["armatura.css", "armatura.js", "AGENTS.armatura.md"]) fs.writeFileSync(path.join(d, "armatura", f), "old");
    fs.writeFileSync(path.join(d, "armatura", "armatura.json"), JSON.stringify({ tag: "v0.1.9", min: false, components: ["Button"], icons: [] }, null, 2));
    const r = cherrie(d, ["update"]);
    assert.equal(r.code, 0, r.err);
    assert.deepEqual(fs.readdirSync(path.join(d, "armatura")).sort(), ["AGENTS.cherrie.md", "cherrie.css", "cherrie.js", "cherrie.json"]);
    assert.match(r.out, /0\.1 판 기록/);
    assert.equal(body(path.join(d, "armatura", "cherrie.css")), expectedSrc(["Button"], "cherrie").css);
  });

  it("받는 판이 0.1 이면 부품 CSS 를 @layer armatura 로 감싼다(가짜 저장소 폴더로)", () => {
    const src = mkTmp();
    const put = (rel, text) => { fs.mkdirSync(path.dirname(path.join(src, rel)), { recursive: true }); fs.writeFileSync(path.join(src, rel), text); };
    put("VERSION", "0.1\n");
    put("tokens.css", ":root{--text:#000}\n");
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
    const d = mkTmp();
    const r = cherrie(d, ["add", "X"], { source: src });
    assert.equal(r.code, 0, r.err);
    const css = fs.readFileSync(path.join(d, "cherrie", "cherrie.css"), "utf8");
    assert.match(css, /\n@layer armatura \{\n/);
    assert.match(css, /\} \/\* @layer armatura \*\/\n$/);
    assert.doesNotMatch(css, /@layer cherrie/);
    // 같은 폴더를 0.2 저장소로 update 하면 층 이름이 cherrie 로 따라간다
    assert.equal(cherrie(d, ["update"], { source: PACKAGE_ROOT }).code, 1, "부품 X 는 0.2 저장소에 없다");
  });
});
