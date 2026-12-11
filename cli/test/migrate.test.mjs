// migrate 시험. scripts/migrate/test_migrate.py 의 사례를 같은 입력·출력으로 옮겼다.
// Python 판과 달라진 사례(오탐 줄이기)는 아래 「바뀐 규칙」 절에 따로 모았다.
//
//   node --test cli/test/*.test.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { compileRules, convert } from "../migrate-core.mjs";
import { DEFAULT_RULES, plan } from "../migrate.mjs";
import { PACKAGE_ROOT } from "../paths.mjs";
import { main } from "../main.mjs";

// 규칙 목록과 무관하게 동작을 시험하도록 작은 규칙을 따로 만든다(test_migrate.py 의 SMALL 과 같다)
const SMALL = {
  class: {
    from: "ui-", to: "cherrie-",
    names: ["btn", "btn--lg", "dialog", "dialog__head", "dialog-in", "type-body", "dialog:open", "alert--text", "btn--surface-x", "alert"],
    stems: ["stack--", "grid--gap-", "cal-", "type-"],
  },
  attribute: { from: "data-ui", to: "data-cherrie", names: ["", "-open", "-close"] },
  cssVar: {
    from: "--", to: "--cherrie-",
    tokens: ["text", "text-2", "surface", "radius-xl", "lines-max", "success", "font-sans", "radius-md"],
    layoutParams: ["lines-max"], publicVars: ["page-bottom"],
    stems: ["type-", "font-"], internalPrefix: "--_",
    anchorNameFrom: "--ui-", anchorNameTo: "--cherrie-",
  },
  layer: { from: "armatura", to: "cherrie" },
  global: { from: "Armatura", to: "Cherrie" },
  event: { names: { "tree:select": "tree-list:select", "toggle:change": "toggle-button:change" } },
};
const small = compileRules(SMALL);
const run = (text, opts) => convert(text, small, opts).text;
const same = (s) => assert.equal(run(s), s, s);

describe("옛 붙임표 이벤트 이름(실제 규칙)", () => {
  const real = compileRules(JSON.parse(fs.readFileSync(DEFAULT_RULES, "utf8")));
  it("cherrie-tabs-change·ui-tabs-change → cherrie-tabs:change", () => {
    for (const old of ["ui-tabs-change", "cherrie-tabs-change"]) {
      const r = convert(`el.addEventListener("${old}", f); new CustomEvent('${old}')`, real);
      assert.equal(r.text, `el.addEventListener("cherrie-tabs:change", f); new CustomEvent('cherrie-tabs:change')`);
      assert.equal(r.counts.get("event"), 2);
    }
  });
  it("경계와 두 번 돌리기", () => {
    for (const s of ["cherrie-tabs-changed", "my-cherrie-tabs-change", "cherrie-tabs:change", "cherrie-tabs-change-x"]) assert.equal(convert(s, real).text, s);
  });
});

describe("클래스로만 알리던 변형에 속성 더하기(실제 규칙 addAttribute)", () => {
  it("옛 바닥 시트(FilterBar 작성자 시트) 부위에 data-cherrie-part", () => {
    const old = '<dialog class="ui-bottom-sheet" id="fs" data-ui="bottom-sheet"><section class="ui-bottom-sheet__panel"><div class="ui-bottom-sheet__head"></div><div class="ui-bottom-sheet__body"></div></section></dialog>';
    const r = convert(old, real);
    assert.equal(r.text, '<dialog class="cherrie-bottom-sheet" id="fs" data-cherrie="bottom-sheet"><section class="cherrie-bottom-sheet__panel" data-cherrie-part="panel"><div class="cherrie-bottom-sheet__head" data-cherrie-part="head"></div><div class="cherrie-bottom-sheet__body" data-cherrie-part="body"></div></section></dialog>');
    assert.equal(r.counts.get("addAttribute"), 3);
    assert.equal(convert(r.text, real).text, r.text, "두 번 돌려도 같다");
    const own = '<div class="cherrie-bottom-sheet__body" data-cherrie-part="list">';
    assert.equal(convert(own, real).text, own, "이미 부위 이름표가 있으면 건드리지 않는다");
  });
  const real = compileRules(JSON.parse(fs.readFileSync(DEFAULT_RULES, "utf8")));
  it("분할 Tabs 에 data-variant=\"segmented\"", () => {
    const r = convert('<div class="cherrie-tabs cherrie-tabs--segmented" data-cherrie="tabs">', real);
    assert.equal(r.text, '<div class="cherrie-tabs cherrie-tabs--segmented" data-variant="segmented" data-cherrie="tabs">');
    assert.equal(r.counts.get("addAttribute"), 1);
    assert.equal(convert("<section class='ui-tabs ui-tabs--segmented'>", real).text, "<section class='cherrie-tabs cherrie-tabs--segmented' data-variant='segmented'>");
    assert.equal(convert('<Tabs.Root className="cherrie-tabs--segmented x">', real).text, '<Tabs.Root className="cherrie-tabs--segmented x" data-variant="segmented">');
  });
  it("이미 있거나 다른 클래스·글 속이면 그대로, 두 번 돌려도 같다", () => {
    for (const s of ['<div class="cherrie-tabs cherrie-tabs--segmented" data-variant="segmented">', '<div data-variant="line" class="cherrie-tabs--segmented">',
      '<div class="cherrie-tabs cherrie-tabs--segmented-x">', '<div class="cherrie-tabs">', 'querySelector(".cherrie-tabs--segmented")']) assert.equal(convert(s, real).text, s);
    const once = convert('<div class="cherrie-tabs--segmented">', real).text;
    assert.equal(convert(once, real).text, once);
  });
});

describe("클래스 이름", () => {
  it("마크업과 선택자의 목록 이름", () => {
    assert.equal(run('<button class="ui-btn ui-btn--lg">'), '<button class="cherrie-btn cherrie-btn--lg">');
    assert.equal(run(".ui-dialog__head > .ui-btn:hover {}"), ".cherrie-dialog__head > .cherrie-btn:hover {}");
  });
  it("키프레임·컨테이너·이벤트", () => {
    assert.equal(run("animation: ui-dialog-in 1s; container: ui-dialog / inline-size;"),
      "animation: cherrie-dialog-in 1s; container: cherrie-dialog / inline-size;");
    assert.equal(run('new CustomEvent("ui-dialog:open")'), 'new CustomEvent("cherrie-dialog:open")');
  });
  it("단어 경계", () => {
    for (const s of ["gui-btn", "aui-btn", "build-ui-btn", "app-ui-btn", "x_ui-btn", "ui_btn", "UI-btn", "ui"]) same(s);
  });
  it("앞이 - 이면 단어 중간이다", () => {
    assert.equal(run("ui-btn--lg"), "cherrie-btn--lg");
    assert.equal(run("app-btn--ui-btn"), "app-btn--ui-btn");
  });
  it("뒤에 변수를 잇는 줄기", () => {
    assert.equal(run("`ui-stack--${n}` 'ui-grid--gap-' + g"), "`cherrie-stack--${n}` 'cherrie-grid--gap-' + g");
  });
  it("목록에 없는 이름은 그대로 두고 알린다. --prefix-all 이면 바꾼다", () => {
    const r = convert("a ui-mine b", small);
    assert.equal(r.text, "a ui-mine b");
    assert.deepEqual([...r.unlisted], [["ui-mine", 1]]);
    assert.equal(run("a ui-mine b", { prefixAll: true }), "a cherrie-mine b");
  });
  it("이름을 끝까지 읽는다", () => {
    same("ui-btn-extra");
    same("ui-btn--lg-x");
  });
  it("경계는 ASCII 다. 한글 바로 뒤의 ui- 는 바꾼다", () => assert.equal(run("한ui-btn"), "한cherrie-btn"));
});

describe("사건 이름", () => {
  it("목록의 사건 이름만 부품 이름 꼴로 바꾼다. 옛 앞부분 ui-·cherrie- 둘 다, 두 번 돌려도 같다", () => {
    assert.equal(run('el.addEventListener("ui-tree:select", f)'), 'el.addEventListener("cherrie-tree-list:select", f)');
    assert.equal(run("on('cherrie-toggle:change')"), "on('cherrie-toggle-button:change')");
    same('"cherrie-tree-list:select"');
  });
  it("선택자·목록에 없는 사건·단어 중간은 그대로", () => {
    for (const s of [".cherrie-tree:hover {}", "cherrie-tree:focus", "my-cherrie-tree:select", ".cherrie-tree:select"]) same(s);
  });
});

describe("data 속성", () => {
  it("모든 꼴", () => {
    assert.equal(run('<div data-ui="dialog" data-ui-open data-ui-close>'), '<div data-cherrie="dialog" data-cherrie-open data-cherrie-close>');
    assert.equal(run("[data-ui], [data-ui-open]"), "[data-cherrie], [data-cherrie-open]");
    assert.equal(run("data-ui-future"), "data-cherrie-future");
  });
  it("경계", () => {
    for (const s of ["data-uis", "mydata-ui", "x-data-ui", "data-ui_x", "data-uix"]) same(s);
  });
});

describe("CSS 변수", () => {
  it("다른 토큰의 앞부분인 토큰", () => {
    assert.equal(run("color: var(--text); background: var(--text-2);"), "color: var(--cherrie-text); background: var(--cherrie-text-2);");
    assert.equal(run("--text: red;--text-2:blue"), "--cherrie-text: red;--cherrie-text-2:blue");
  });
  it("토큰이 아닌 것", () => {
    for (const s of ["--text-3", "--textual", "--surface-2", "--_text", "--strict", "a--text", "var(--sm)"]) same(s);
  });
  it("부품 안쪽 변수 --_* 는 그대로", () => {
    assert.equal(run("--_h: var(--radius-xl); height: var(--_h)"), "--_h: var(--cherrie-radius-xl); height: var(--_h)");
  });
  it("JS 문자열과 공개 변수", () => {
    assert.equal(run("getPropertyValue('--surface'); setProperty(\"--page-bottom\", x)"),
      "getPropertyValue('--cherrie-surface'); setProperty(\"--cherrie-page-bottom\", x)");
    assert.equal(run("@property --lines-max { syntax: '*'; }"), "@property --cherrie-lines-max { syntax: '*'; }");
  });
  it("줄기와 앵커 이름", () => {
    assert.equal(run("`--type-${n}-size` '--font-' + k"), "`--cherrie-type-${n}-size` '--cherrie-font-' + k");
    assert.equal(run("`--type-*` 와 --type-"), "`--cherrie-type-*` 와 --cherrie-type-");
    assert.equal(run('name = "--ui-anchor-" + n'), 'name = "--cherrie-anchor-" + n');
    same("--type-body-size"); // 줄기는 뒤가 이어지면 바꾸지 않는다(이름 목록이 맡는다)
  });
});

describe("층과 전역 이름", () => {
  it("층", () => {
    assert.equal(run("@layer armatura, product;\n@layer armatura {"), "@layer cherrie, product;\n@layer cherrie {");
    assert.equal(run("@layer product { } /* layer armatura */"), "@layer product { } /* layer cherrie */");
    for (const s of ["@layer product", "dist/armatura.css", "layer armatura.css", "layer armaturas"]) same(s);
  });
  it("전역 객체", () => {
    assert.equal(run("Armatura.dialog.open(el); window.Armatura && Armatura.register('a', f)"),
      "Cherrie.dialog.open(el); window.Cherrie && Cherrie.register('a', f)");
    assert.equal(run("const Armatura = (() => {});\nwindow.Armatura = Armatura;"),
      "const Cherrie = (() => {});\nwindow.Cherrie = Cherrie;");
    assert.equal(run("re.compile(r'Armatura\\.register\\(')"), "re.compile(r'Cherrie\\.register\\(')");
    assert.equal(run("re.compile(r'Armatura\\.([a-z]+)\\s*=')"), "re.compile(r'Cherrie\\.([a-z]+)\\s*=')");
    assert.equal(run('code.startswith("Armatura.")'), 'code.startswith("Cherrie.")');
    assert.equal(run("Armatura.<api> 호출"), "Cherrie.<api> 호출");
  });
  it("브랜드 글자는 그대로", () => {
    for (const s of ["Armatura 디자인 시스템", "# Armatura", "Armatura는 토큰", "<title>Armatura</title>", "armatura.css", "MyArmatura.x", "Armatura. 다음"]) same(s);
  });
});

describe("0.2 에서 뺀 접두 없는 옛 이벤트 이름", () => {
  const real = compileRules(JSON.parse(fs.readFileSync(DEFAULT_RULES, "utf8")));
  const conv = (s) => convert(s, real);
  it("접두를 붙인다", () => {
    const r = conv('el.addEventListener("time-input:change", f); on("datetime-input:change"); x.on(\'date-range-input:change\')');
    assert.equal(r.text, 'el.addEventListener("cherrie-time-input:change", f); on("cherrie-datetime-input:change"); x.on(\'cherrie-date-range-input:change\')');
    assert.equal(r.counts.get("event"), 3);
  });
  it("이미 접두가 있거나 더 긴 이름은 그대로", () => {
    for (const s of ["cherrie-time-input:change", "cherrie-datetime-input:change", "my-time-input:change", "time-input:changed", "a:time-input:change"]) {
      assert.equal(conv(s).text, s, s);
    }
  });
  it("옛 ui- 접두는 한 번만 바뀐다", () => assert.equal(conv('"ui-time-input:change"').text, '"cherrie-time-input:change"'));
});

describe("두 번 돌려도 같다", () => {
  const SAMPLE = '<link rel="stylesheet" href="armatura.css"><div class="ui-dialog ui-btn--lg" data-ui="dialog" data-ui-open>'
    + "<style>@layer armatura, product; .ui-dialog { color: var(--text); gap: var(--text-2); --_h: 1px; }"
    + "@keyframes ui-dialog-in {}</style><script>Armatura.dialog.open(window.Armatura); "
    + "x.className = `ui-stack--${n}`; style.setProperty('--page-bottom', 0)</script>";
  it("작은 규칙", () => {
    const once = run(SAMPLE);
    assert.notEqual(once, SAMPLE);
    assert.equal(run(once), once);
  });
  it("실제 규칙(--prefix-all)", () => {
    const rules = compileRules(JSON.parse(fs.readFileSync(DEFAULT_RULES, "utf8")));
    const once = convert(SAMPLE, rules, { prefixAll: true }).text;
    assert.equal(convert(once, rules, { prefixAll: true }).text, once);
  });
});

describe("규칙 파일", () => {
  const data = JSON.parse(fs.readFileSync(DEFAULT_RULES, "utf8"));
  it("꼴", () => {
    const toks = data.cssVar.tokens;
    assert.equal(toks.length, new Set(toks).size);
    assert.equal(toks.length, 367); // test_migrate.py 와 같은 수: 토큰 357 + 배치 매개변수 10
    assert.equal(toks.filter((t) => t.startsWith("_") || t.startsWith("cherrie-")).length, 0);
    assert.ok(data.cssVar.layoutParams.every((t) => toks.includes(t)));
    assert.equal(data.class.names.filter((n) => n.startsWith("ui-")).length, 0);
    assert.equal(convert("var(--space-16)", compileRules(data)).text, "var(--cherrie-space-16)");
  });
});

// 확실한 자리에서만 바꾸고 나머지는 알림만 남긴다(Python 판 BareVarsAreNotTokens 등과 같은 규칙)
describe("알림만 남기는 것", () => {
  const notesOf = (text) => convert(text, small).notes;
  it("var()·선언·속성 함수·@property 는 바꾼다", () => {
    assert.equal(run("var(--surface)"), "var(--cherrie-surface)");
    assert.equal(run("var( --success , red)"), "var( --cherrie-success , red)".replace("success", "success"));
    assert.equal(run(".a { --surface: green }"), ".a { --cherrie-surface: green }");
    assert.equal(run("el.style.getPropertyValue('--surface')"), "el.style.getPropertyValue('--cherrie-surface')");
  });
  it("클래스 변형 이름과 겹치는 맨 --text 는 두고 알린다. 겹치지 않는 맨 --surface 는 바꾼다", () => {
    const r = convert("`ui-alert--text`·`--text` 와 변형 --text, 토큰 --surface", small);
    assert.equal(r.text, "`cherrie-alert--text`·`--text` 와 변형 --text, 토큰 --cherrie-surface");
    assert.equal([...r.notes.get("글 속 맨 --이름(클래스 변형 줄임말일 수 있음)").values()][0], 2);
  });
  it("경로 속 이름은 바꾸지 않고 알린다", () => {
    for (const s of ["src/ui-btn.css", "./ui-btn", "</ui-btn>", "ui-btn.png"]) {
      const r = convert(s, small);
      assert.equal(r.text, s, s);
      assert.ok(r.notes.has("경로 속 이름"), s);
    }
  });
  it("글 속 맨 ui- 는 알리고, 따옴표로 닫힌 \"ui-\" 와 ui-${…} 는 바꾼다", () => {
    const r = convert("ui- 로 시작한다", small);
    assert.equal(r.text, "ui- 로 시작한다");
    assert.ok(r.notes.has("글 속 맨 ui-"));
    assert.equal(run("`ui-${name}`"), "`cherrie-${name}`");
  });
  it("정규식 \\bui-, dataset.ui*, 조립하는 변수 이름은 알린다", () => {
    assert.ok(notesOf("/\\bui-btn/").has("정규식 \\bui-"));
    assert.ok(notesOf("el.dataset.uiOpen").has("dataset.ui*"));
    assert.ok(notesOf("var(--${name})").has("조립하는 변수 이름"));
  });
  it("분기점 토큰 값 변경과 옛 화면 폭 쿼리(599.98·600px)는 알린다", () => {
    const bp = "분기점 토큰 bp-sm(480→640px)·bp-xl(1440→1280px) 값이 바뀜";
    for (const s of ["max-width: var(--cherrie-bp-sm);", "max-width: var(--armatura-bp-sm);", "width: var(--bp-xl)", "tokens: bp-xl 를 쓴다"]) assert.ok(notesOf(s).has(bp), s);
    for (const s of ["var(--cherrie-bp-md)", "var(--cherrie-bp-lg)", "--cherrie-bp-smx: 1px"]) assert.ok(!notesOf(s).has(bp), s);
    const old = "옛 화면 폭 쿼리 599.98·600px(→ 639.98·640px)";
    for (const s of ["@media (max-width: 599.98px) { .a {} }", "@media (min-width: 600px) { .a {} }", "@media (pointer: coarse), (max-width: 600px) {}", "window.matchMedia('(max-width: 599px)')"]) assert.ok(notesOf(s).has(old), s);
    for (const s of ["@media (max-width: 639.98px) { .a {} }", "@media (min-width: 640px) { .a {} }", "@container (max-width: 599.98px) { .a {} }", ".a { max-width: 600px; }"]) assert.ok(!notesOf(s).has(old), s);
  });
});

describe("표준 이름과 Tailwind 테마", () => {
  const real = compileRules(JSON.parse(fs.readFileSync(DEFAULT_RULES, "utf8")));
  it("CSS 표준 ui- 글꼴 키워드는 늘 그대로다(--prefix-all 에서도)", () => {
    const t = "font-family: ui-monospace, ui-sans-serif, ui-serif, ui-rounded, monospace;";
    assert.equal(convert(t, real).text, t);
    assert.equal(convert(t, real, { prefixAll: true }).text, t);
    assert.ok(!JSON.parse(fs.readFileSync(DEFAULT_RULES, "utf8")).class.names.includes("monospace"));
  });
  it("@theme 안의 --font-*·--radius-* 선언과 그 var() 참조는 건너뛰고 알린다", () => {
    const t = "@theme {\n  --font-sans: Inter;\n  --radius-md: 4px;\n}\n.a { font-family: var(--font-sans); border-radius: var(--radius-md); color: var(--text); }";
    const r = convert(t, small);
    assert.ok(r.text.includes("--font-sans: Inter;") && r.text.includes("var(--font-sans)") && r.text.includes("var(--radius-md)"));
    assert.ok(r.text.includes("var(--cherrie-text)"));
    assert.ok([...r.notes.keys()].some((k) => k.includes("Tailwind")));
  });
});

describe("경계와 바이트", () => {
  it("한글 조사가 붙은 파일 이름은 경로로 보고 알린다", () => {
    const r = convert("ui-alert.md에서 본다", small);
    assert.equal(r.text, "ui-alert.md에서 본다");
    assert.ok(r.notes.has("경로 속 이름"));
  });
  it("경로 확장자를 더 안다", () => {
    for (const ext of ["scss", "sass", "less", "ts", "tsx", "jsx", "vue", "svelte", "mjs", "cjs", "json", "md"]) same(`import ui-btn.${ext} 를 본다`);
  });
  it("조사가 붙은 토큰도 바꾼다", () => assert.equal(run("var(--text)에서 --text: red"), "var(--cherrie-text)에서 --cherrie-text: red"));
});

describe("파일과 명령", () => {
  const sink = () => {
    const lines = [];
    return { lines, io: { stdin: { isTTY: false }, stderr: process.stderr, out: (s = "") => lines.push(s), err: (s = "") => lines.push(s) } };
  };
  const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), "cherrie-migrate-"));
  const setup = () => {
    const d = tmp();
    const f = path.join(d, "a.html");
    fs.writeFileSync(f, '<p class="ui-btn">x</p>\n');
    fs.mkdirSync(path.join(d, "vendor"));
    fs.writeFileSync(path.join(d, "vendor", "b.css"), ".ui-btn{}");
    fs.writeFileSync(path.join(d, "c.png"), Buffer.from([0x89, 0x50, 0x4e, 0x47, 0, 0xff]));
    return { d, f };
  };

  it("--dry-run 은 쓰지 않는다. --yes 는 쓰고 vendor·바이너리는 건드리지 않는다", async () => {
    const { d, f } = setup();
    const a = sink();
    assert.equal(await main(["migrate", d, "--dry-run"], a.io), 0);
    assert.equal(fs.readFileSync(f, "utf8"), '<p class="ui-btn">x</p>\n');
    assert.ok(a.lines.some((l) => l.includes("바뀔 파일 1개")));
    const b = sink();
    assert.equal(await main(["migrate", d, "--yes"], b.io), 0);
    assert.equal(fs.readFileSync(f, "utf8"), '<p class="cherrie-btn">x</p>\n');
    assert.equal(fs.readFileSync(path.join(d, "vendor", "b.css"), "utf8"), ".ui-btn{}");
    assert.deepEqual([...fs.readFileSync(path.join(d, "c.png"))], [0x89, 0x50, 0x4e, 0x47, 0, 0xff]);
  });

  it("확인을 받을 수 없으면(터미널이 아님, --yes 없음) 목록만 보이고 쓰지 않은 채 종료 코드 2", async () => {
    const { d, f } = setup();
    const a = sink();
    assert.equal(await main(["migrate", d], a.io), 2);
    assert.equal(fs.readFileSync(f, "utf8"), '<p class="ui-btn">x</p>\n');
    assert.ok(a.lines.some((l) => l.includes("a.html")));
  });

  it("바꿀 것이 없으면 종료 코드 0", async () => {
    const d = tmp();
    fs.writeFileSync(path.join(d, "a.html"), '<p class="cherrie-btn">x</p>\n');
    const a = sink();
    assert.equal(await main(["migrate", d], a.io), 0);
  });
});

describe("migrate 파일 처리", () => {
  const sink = () => {
    const lines = [];
    return { lines, io: { stdin: { isTTY: false }, stderr: process.stderr, out: (s = "") => lines.push(s), err: (s = "") => lines.push(s) } };
  };
  const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), "cherrie-migrate2-"));

  it("BOM 과 CRLF 를 그대로 둔다", async () => {
    const d = tmp();
    fs.writeFileSync(path.join(d, "a.css"), Buffer.from("\xef\xbb\xbf.ui-btn {\r\n  color: red;\r\n}\r\n", "latin1"));
    fs.writeFileSync(path.join(d, "b.css"), ".ui-btn {\n}\n");
    assert.equal(await main(["migrate", d, "--yes"], sink().io), 0);
    assert.deepEqual([...fs.readFileSync(path.join(d, "a.css"))], [...Buffer.from("\xef\xbb\xbf.cherrie-btn {\r\n  color: red;\r\n}\r\n", "latin1")]);
    assert.equal(fs.readFileSync(path.join(d, "b.css"), "utf8"), ".cherrie-btn {\n}\n");
  });

  it("결과물·의존 폴더와 2MB 넘는 파일은 건너뛰고 알린다", async () => {
    const d = tmp();
    for (const n of ["dist", "build", ".next", "out", "coverage", "node_modules", ".git"]) {
      fs.mkdirSync(path.join(d, n));
      fs.writeFileSync(path.join(d, n, "x.css"), ".ui-btn{}");
    }
    fs.writeFileSync(path.join(d, "big.css"), ".ui-btn{}" + " ".repeat(2 * 1024 * 1024 + 1));
    fs.writeFileSync(path.join(d, "ok.css"), ".ui-btn{}");
    const a = sink();
    assert.equal(await main(["migrate", d, "--yes"], a.io), 0);
    assert.equal(fs.readFileSync(path.join(d, "ok.css"), "utf8"), ".cherrie-btn{}");
    assert.ok(fs.readFileSync(path.join(d, "big.css"), "utf8").startsWith(".ui-btn{}"));
    for (const n of ["dist", "build", ".next", "out", "coverage", "node_modules", ".git"]) assert.equal(fs.readFileSync(path.join(d, n, "x.css"), "utf8"), ".ui-btn{}", n);
    assert.ok(a.lines.some((l) => l.includes("2MB") && l.includes("big.css")));
  });

  it("설치 폴더 armatura·cherrie 는 건너뛰고 알린다. 경로로 직접 주면 안을 본다", async () => {
    const d = tmp();
    for (const n of ["armatura", "cherrie", path.join("web", "armatura")]) {
      fs.mkdirSync(path.join(d, n), { recursive: true });
      fs.writeFileSync(path.join(d, n, "x.css"), ".ui-btn{}");
    }
    fs.writeFileSync(path.join(d, "ok.css"), ".ui-btn{}");
    const a = sink();
    assert.equal(await main(["migrate", d, "--yes"], a.io), 0);
    assert.equal(fs.readFileSync(path.join(d, "ok.css"), "utf8"), ".cherrie-btn{}");
    for (const n of ["armatura", "cherrie", path.join("web", "armatura")]) assert.equal(fs.readFileSync(path.join(d, n, "x.css"), "utf8"), ".ui-btn{}", n);
    assert.ok(a.lines.some((l) => l.includes("설치 폴더라 건너뛴 폴더 3개")), a.lines.join("\n"));
    assert.equal(await main(["migrate", path.join(d, "armatura"), "--yes"], sink().io), 0);
    assert.equal(fs.readFileSync(path.join(d, "armatura", "x.css"), "utf8"), ".cherrie-btn{}");
  });

  it("경로를 주지 않으면 실패한다(. 로 돌지 않는다)", async () => {
    const a = sink();
    assert.equal(await main(["migrate"], a.io), 1);
    assert.ok(a.lines.some((l) => l.includes("경로")));
  });

  it("쓸 수 없는 파일이 하나라도 있으면 아무것도 쓰기 전에 한 줄 오류로 멈춘다", async (t) => {
    const d = tmp();
    const a = path.join(d, "a.css");
    const b = path.join(d, "b.css");
    fs.writeFileSync(a, ".ui-btn{}");
    fs.writeFileSync(b, ".ui-btn{}");
    fs.chmodSync(b, 0o444);
    try {
      try { fs.accessSync(b, fs.constants.W_OK); t.skip("읽기 전용을 지킬 수 없는 환경(root)"); return; } catch { /* 지켜진다 */ }
      const s = sink();
      assert.equal(await main(["migrate", d, "--yes"], s.io), 1);
      assert.equal(fs.readFileSync(a, "utf8"), ".ui-btn{}");
      assert.ok(s.lines.some((l) => l.startsWith("cherrie: ") && l.includes("b.css")));
      assert.ok(!s.lines.some((l) => l.includes("    at ")));
    } finally {
      fs.chmodSync(b, 0o644);
    }
  });

  it("쓰는 도중 실패하면 어디까지 썼는지 알린다", async () => {
    const d = tmp();
    fs.writeFileSync(path.join(d, "a.css"), ".ui-btn{}");
    fs.writeFileSync(path.join(d, "b.css"), ".ui-btn{}");
    fs.mkdirSync(path.join(d, ".b.css.cherrie-tmp")); // b.css 의 임시 파일 자리를 막아 두 번째 쓰기를 실패시킨다
    const s = sink();
    assert.equal(await main(["migrate", d, "--yes"], s.io), 1);
    assert.equal(fs.readFileSync(path.join(d, "a.css"), "utf8"), ".cherrie-btn{}");
    assert.equal(fs.readFileSync(path.join(d, "b.css"), "utf8"), ".ui-btn{}");
    assert.ok(s.lines.some((l) => l.startsWith("cherrie: ") && l.includes("b.css") && l.includes("여기까지 썼다(1개)") && l.includes("a.css")), s.lines.join("\n"));
    assert.ok(!s.lines.some((l) => l.includes("    at ")));
  });
});

// test_migrate.py 의 ScriptCalls 와 같은 사례다. rules.json call: 부품별 전역 호출을 Cherrie.get(뿌리)?.<메서드>(…)로 옮긴다
describe("스크립트 호출(실제 규칙 call)", () => {
  const real = compileRules(JSON.parse(fs.readFileSync(DEFAULT_RULES, "utf8")));
  const CALL_NOTES = ["스크립트 호출(rules.json call 참고): ", "사건 이름(rules.json call.eventNotify 참고): "];
  /** 실제 규칙으로 바꾼다: 새 글, 개수, 스크립트 호출·사건 이름 알림 { 글: 횟수 } */
  const conv = (text) => {
    const r = convert(text, real);
    const calls = {};
    for (const [kind, items] of r.notes) {
      if (!CALL_NOTES.some((p) => kind.startsWith(p))) continue;
      for (const [what, n] of items) calls[what] = (calls[what] ?? 0) + n;
    }
    return { text: r.text, counts: r.counts, calls };
  };

  it("전역 이름을 바꾼 뒤 Cherrie.get(뿌리)?.<메서드>(…)로 옮긴다", () => {
    const r = conv('Armatura.dialog.open("dlg"); Cherrie.stepper.set(el, 2);');
    assert.equal(r.text, 'Cherrie.get("dlg")?.open(); Cherrie.get(el)?.set(2);');
    assert.equal(r.counts.get("call"), 2);
    assert.deepEqual(r.calls, {});
  });

  it("첫 인자는 최상위 쉼표나 닫는 괄호까지로 자른다", () => {
    const cases = {
      'Cherrie.dialog.open(document.getElementById("a"), { x: [1, 2] })': 'Cherrie.get(document.getElementById("a"))?.open({ x: [1, 2] })',
      "Cherrie.pagination.set(`p-${f(\")\", [1, 2])}`, ',', 3)": "Cherrie.get(`p-${f(\")\", [1, 2])}`)?.set(',', 3)",
      "Cherrie.toc.build( nav ,\n  [{ id: 'a', label: \"(\" }]\n)": "Cherrie.get(nav)?.build([{ id: 'a', label: \"(\" }]\n)",
      "Cherrie.bottomSheet.snap(sheets[i], 'full')": "Cherrie.get(sheets[i])?.snap('full')",
      "Cherrie.dialog.open(Cherrie.stepper.get(s) ? a : b)": "Cherrie.get(Cherrie.get(s)?.get() ? a : b)?.open()",
      "Cherrie.chat.scrollToEnd(list, false)": "Cherrie.get(list)?.scrollToEnd(false)",
    };
    for (const [old, want] of Object.entries(cases)) assert.equal(conv(old).text, want, old);
  });

  it("이름이 바뀐 메서드는 규칙의 새 이름으로 부른다", () => {
    const rules = compileRules({ ...SMALL, call: { convert: { calendar: { mark: "setMarks" } } } });
    const r = convert("Armatura.calendar.mark(cal, { '2026-12-05': 3 }, opts)", rules);
    assert.equal(r.text, "Cherrie.get(cal)?.setMarks({ '2026-12-05': 3 }, opts)");
    assert.equal(r.counts.get("call"), 1);
  });

  it("인자를 읽지 못하는 호출은 그대로 두고 알린다", () => {
    for (const s of ["Cherrie.dialog.open()", "Cherrie.dialog.open(...args)", "Cherrie.dialog.open(a, (b)", "Cherrie.dialog.open('a)", "btn.onclick = Cherrie.dialog.close;"]) {
      const r = conv(s);
      assert.equal(r.text, s, s);
      assert.equal(r.counts.get("call"), undefined, s);
      assert.ok(Object.keys(r.calls).some((w) => w.startsWith("Cherrie.dialog.")), s);
    }
  });

  it("인자·반환의 뜻이 바뀐 호출과 없어진 이름은 알리기만 한다", () => {
    const cases = {
      "Cherrie.accordion.toggle(details, true)": "Cherrie.accordion.toggle",
      "Cherrie.sidebar.select(item)": "Cherrie.sidebar.select",
      "Cherrie.toc.fromHeadings(nav, main)": "Cherrie.toc.fromHeadings",
      "Cherrie.contextMenu.open(area, 10, 20, row)": "Cherrie.contextMenu.open",
      "Cherrie.appShell.setDetail(panel, true, btn)": "Cherrie.appShell.setDetail",
      "Cherrie.treeList.expand(item, false)": "Cherrie.treeList.expand",
      "Cherrie.select.open(sel, { focus: false })": "Cherrie.select.open",
      "Cherrie.upload.progress(row, 0.5)": "Cherrie.upload.progress",
      "Cherrie.copy.write(text)": "Cherrie.copy.write",
      "Cherrie.metadataList.copy(btn)": "Cherrie.metadataList.copy",
      "const U = Cherrie.dateUtil;": "Cherrie.dateUtil",
      "Cherrie.calendar.mount(el, {})": "Cherrie.calendar.mount",
      "Cherrie.numberInput.getValue(input)": "Cherrie.numberInput.getValue",
      "Cherrie.modal.open(dlg)": "Cherrie.modal.open",
      "Cherrie.nowFor(el)": "Cherrie.nowFor",
      "const t = Cherrie.toast.show({ text: 'a' })": "Cherrie.toast.show",
      "const D = Cherrie.dialog;": "Cherrie.dialog",
      'el.addEventListener("ui-dialog-open", f)': "cherrie-dialog-open",
      "on('cherrie-dialog-close', f)": "cherrie-dialog-close",
    };
    for (const [old, what] of Object.entries(cases)) {
      const r = conv(old);
      assert.equal(r.counts.get("call"), undefined, old);
      assert.ok(what in r.calls, `${old} ${JSON.stringify(r.calls)}`);
    }
  });

  it("toast.show 는 반환값을 쓰지 않는 문장일 때만 Cherrie.toast 로 바꾼다", () => {
    assert.equal(conv("Cherrie.toast.show({ text: '저장했습니다' });").text, "Cherrie.toast({ text: '저장했습니다' });");
    assert.equal(conv("if (ok) {\n  Cherrie.toast.show(opts)\n}\n").text, "if (ok) {\n  Cherrie.toast(opts)\n}\n");
    assert.equal(conv("if (ok) { Cherrie.toast.show(opts) }").text, "if (ok) { Cherrie.toast(opts) }");
    for (const s of ["const t = Cherrie.toast.show(opts);", "return Cherrie.toast.show(opts);", "f(Cherrie.toast.show(opts))",
      "Cherrie.toast.show(opts).close();", "x => Cherrie.toast.show(opts)", "Cherrie.toast.show(opts)\n  .close()"]) {
      assert.equal(conv(s).text, s, s);
    }
  });

  it("두 번 돌려도 같다", () => {
    const once = conv('Armatura.dialog.open(document.getElementById("a"), { x: [1, 2] });\nArmatura.toast.show(o);\n'
      + "Cherrie.accordion.toggle(d); Cherrie.dialog.open(Cherrie.pagination.get(p));").text;
    const twice = conv(once);
    assert.equal(twice.text, once);
    assert.equal(twice.counts.get("call"), undefined);
  });

  it("남은 전역은 건드리지도 알리지도 않는다", () => {
    const s = 'Cherrie.icon("x"); Cherrie.format.number(1); Cherrie.byId("a"); Cherrie.config({ now }); Cherrie.now();'
      + " Cherrie.motion.reduced(); Cherrie.onRemove(el, f); Cherrie.register('a', f); Cherrie.init(el);"
      + " Cherrie.datatable.setRows(t, html); Cherrie.chat.append(list, m); Cherrie.chart.render(el, d);"
      + " Cherrie.markdown.render(s); Cherrie.mermaid.render(el); Cherrie.codeBlock.highlight(el); Cherrie.diagram.render(el);"
      + " Cherrie.example.mount(el); Cherrie.get('a')?.open(); Cherrie.sync(sel); Cherrie.machine(el); Cherrie.stop();"
      + " Cherrie.toast({ text: 'a' }); Cherrie.dialogs.open(x); MyCherrie.dialog.open(x);";
    const r = conv(s);
    assert.equal(r.text, s);
    assert.equal(r.counts.get("call"), undefined);
    assert.deepEqual(r.calls, {});
  });
});

// test_migrate.py 의 test_repo_dry_run_changes_nothing 과 같다. 상태 속성 규칙까지 켠 채로, 이미 새 이름인 이 저장소에는 바꿀 파일이 없다
// 검토에서 나온 꼴(주석·정규식·문자열 안 호출·구조 분해·대상 없을 때 반환). Python 시험(test_migrate.py ScriptCallShapes)과 같은 사례다
describe("스크립트 호출의 까다로운 꼴(실제 규칙 call)", () => {
  const real = compileRules(JSON.parse(fs.readFileSync(DEFAULT_RULES, "utf8")));
  const CALL_NOTES = ["스크립트 호출(rules.json call 참고): ", "사건 이름(rules.json call.eventNotify 참고): "];
  const conv = (text) => {
    const r = convert(text, real);
    const calls = {};
    for (const [kind, items] of r.notes) {
      if (!CALL_NOTES.some((p) => kind.startsWith(p))) continue;
      for (const [what, n] of items) calls[what] = (calls[what] ?? 0) + n;
    }
    return { text: r.text, counts: r.counts, calls };
  };
  const SAFE_CONVERT = {
    "Cherrie.dialog.open(a /* ) */)": "Cherrie.get(a /* ) */)?.open()",
    "Cherrie.dialog.open(a // x, y\n, c)": "Cherrie.get(a // x, y\n)?.open(c)",
    "Cherrie.dialog.open(a, b /* , */)": "Cherrie.get(a)?.open(b /* , */)",
    "Cherrie.dialog.open(a / 2, b)": "Cherrie.get(a / 2)?.open(b)",
    "<button onclick=\"Armatura.dialog.open('d')\">": "<button onclick=\"Cherrie.get('d')?.open()\">",
    "/*\n * x\n */ Cherrie.dialog.open(y)": "/*\n * x\n */ Cherrie.get(y)?.open()",
    "f(\"a\"); Cherrie.dialog.open(`${a}`)": "f(\"a\"); Cherrie.get(`${a}`)?.open()",
  };
  const LEFT_WITH_NOTE = [
    "Cherrie.dialog.open(/\\)/.test(s) ? a : b)",
    "Cherrie.dialog.open(a, /x/)",
    "Cherrie.dialog.open(a /* )",
    "x = \"Cherrie.dialog.open(x)\"",
    "x = 'Cherrie.dialog.open(x)'",
    "`Cherrie.dialog.open(x)`",
    "// Cherrie.dialog.open(x)",
    "/* Cherrie.dialog.open(x) */",
    "/**\n * Cherrie.dialog.open(x)\n */",
  ];
  const SHAPES = {
    "const { dialog } = Cherrie;": ["const { dialog } = Cherrie;", "{ dialog } = Cherrie"],
    "const {\n  dialog,\n  toast: T\n} = window.Armatura;": ["const {\n  dialog,\n  toast: T\n} = window.Cherrie;", "{ dialog, toast: T } = window.Cherrie"],
    "Cherrie?.dialog.open(x)": ["Cherrie?.dialog.open(x)", "Cherrie?.dialog"],
    "Cherrie['dialog'].open(x)": ["Cherrie['dialog'].open(x)", "Cherrie['dialog']"],
    "Armatura['dialog'].open(x)": ["Armatura['dialog'].open(x)", "Armatura['dialog']"],
    "Armatura?.[\"stepper\"].get(s)": ["Armatura?.[\"stepper\"].get(s)", "Armatura?.[\"stepper\"]"],
  };
  const CHANGED_RESULT = {
    "n = Armatura.stepper.get(s)": ["n = Cherrie.get(s)?.get()", "Cherrie.stepper.get"],
    "p = Cherrie.pagination.get(el)": ["p = Cherrie.get(el)?.get()", "Cherrie.pagination.get"],
    "t = Cherrie.timer.state(el)": ["t = Cherrie.get(el)?.state()", "Cherrie.timer.state"],
    "on = Cherrie.toggleButton.isOn(b)": ["on = Cherrie.get(b)?.isOn()", "Cherrie.toggleButton.isOn"],
  };

  it("인자 안 주석은 건너 자른다(// 주석이 있으면 줄바꿈을 남긴다)", () => {
    for (const [old, want] of Object.entries(SAFE_CONVERT)) {
      const r = conv(old);
      assert.equal(r.text, want, old);
      assert.equal(r.counts.get("call"), 1, old);
      assert.deepEqual(r.calls, {}, old);
    }
  });

  it("정규식일 수 있는 인자와 문자열·주석 안의 호출은 그대로 두고 알린다", () => {
    for (const s of LEFT_WITH_NOTE) {
      const r = conv(s);
      assert.equal(r.text, s, s);
      assert.equal(r.counts.get("call"), undefined, s);
      assert.ok("Cherrie.dialog.open" in r.calls, s);
    }
  });

  it("구조 분해·?.·[…] 로 읽은 이름공간은 알리기만 한다", () => {
    for (const [old, [want, what]] of Object.entries(SHAPES)) {
      const r = conv(old);
      assert.equal(r.text, want, old);
      assert.equal(r.counts.get("call"), undefined, old);
      assert.ok(what in r.calls, `${old} ${JSON.stringify(r.calls)}`);
    }
    assert.deepEqual(conv("const { get, icon } = Cherrie;").calls, {});
  });

  it("대상이 없을 때 반환이 바뀌는 호출은 바꾸고 알린다", () => {
    for (const [old, [want, what]] of Object.entries(CHANGED_RESULT)) {
      const r = conv(old);
      assert.equal(r.text, want, old);
      assert.equal(r.counts.get("call"), 1, old);
      assert.ok(what in r.calls, old);
    }
  });

  it("두 번 돌려도 같다", () => {
    for (const s of [...Object.keys(SAFE_CONVERT), ...LEFT_WITH_NOTE, ...Object.keys(SHAPES), ...Object.keys(CHANGED_RESULT)]) {
      const once = conv(s).text;
      const r = conv(once);
      assert.equal(r.text, once, s);
      assert.equal(r.counts.get("call"), undefined, s);
    }
  });
});

describe("저장소는 이전할 것이 없다", () => {
  it("src·components·tokens.css 를 실제 규칙으로 훑으면 바뀔 파일 0개", () => {
    const rules = compileRules(JSON.parse(fs.readFileSync(DEFAULT_RULES, "utf8")));
    assert.ok(rules.state, "rules.json 의 상태 규칙을 읽지 못했다");
    const { files } = plan(["src", "components", "tokens.css"].map((d) => path.join(PACKAGE_ROOT, d)), rules, {});
    assert.deepEqual(files.map((f) => path.relative(PACKAGE_ROOT, f.file)), []);
  });
});
