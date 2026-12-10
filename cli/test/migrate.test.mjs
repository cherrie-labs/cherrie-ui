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
import { DEFAULT_RULES } from "../migrate.mjs";
import { main } from "../main.mjs";

// 규칙 목록과 무관하게 동작을 시험하도록 작은 규칙을 따로 만든다(test_migrate.py 의 SMALL 과 같다)
const SMALL = {
  class: {
    from: "ui-", to: "cherrie-",
    names: ["btn", "btn--lg", "dialog", "dialog__head", "dialog-in", "type-body", "dialog:open", "alert--text", "btn--surface-x"],
    stems: ["stack--", "grid--gap-", "cal-", "type-"],
  },
  attribute: { from: "data-ui", to: "data-cherrie", names: ["", "-open", "-close"] },
  cssVar: {
    from: "--", to: "--cherrie-",
    tokens: ["text", "text-2", "surface", "radius-xl", "lines-max", "success"],
    layoutParams: ["lines-max"], publicVars: ["page-bottom"],
    stems: ["type-", "font-"], internalPrefix: "--_",
    anchorNameFrom: "--ui-", anchorNameTo: "--cherrie-",
  },
  layer: { from: "armatura", to: "cherrie" },
  global: { from: "Armatura", to: "Cherrie" },
};
const small = compileRules(SMALL);
const run = (text, opts) => convert(text, small, opts).text;
const same = (s) => assert.equal(run(s), s, s);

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
  it("한글 바로 뒤의 ui- 는 단어 중간이다(Python \\w 와 같다)", () => same("한ui-btn"));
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
