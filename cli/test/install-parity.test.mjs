// add 가 만든 두 파일이 옛 install.sh 의 결과와 바이트 단위로 같은지 본다(머리 세 줄 주석만 다르다).
// sh 와 install.sh 가 있을 때만 돈다. install.sh 가 CLI 를 부르는 껍데기로 바뀌면 이 시험은 뺀다.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { PACKAGE_ROOT } from "../paths.mjs";

const INSTALL = path.join(PACKAGE_ROOT, "install.sh");
const BIN = path.join(PACKAGE_ROOT, "bin", "cherrie.mjs");
const hasSh = spawnSync("sh", ["-c", "true"]).status === 0 && fs.existsSync(INSTALL);
// 껍데기는 줄 머리에서 CLI 를 부른다. 주석과 안내 문장 속의 npx 는 세지 않는다
const isLegacyScript = hasSh && !/^\s*(?:exec\s+)?(?:npx|node)\s.*(?:cherrie|@cherrie-labs)/m.test(fs.readFileSync(INSTALL, "utf8"));

const body = (file) => fs.readFileSync(file, "utf8").split("\n").slice(3).join("\n");

describe("install.sh 와 같은 파일", { skip: (!hasSh && "sh 나 install.sh 가 없다") || (!isLegacyScript && "install.sh 가 껍데기로 바뀌었다") }, () => {
  const cases = [
    ["원본", ["Button", "Dialog"]],
    ["원본 + 아이콘", ["Button", "Dialog", "--icons", "arrow-right,x"]],
    ["압축판", ["Button", "Dialog", "--min"]],
    ["부품이 많을 때(압축판)", ["Alert", "DataTable", "Tabs", "Toast", "--min"]],
  ];
  for (const [name, args] of cases) {
    it(`${name}: CSS·JS·규칙 요약이 같다`, () => {
      const d = fs.mkdtempSync(path.join(os.tmpdir(), "cherrie-install-parity-"));
      const sh = spawnSync("sh", [INSTALL, "add", ...args, "--dir", "old"], { cwd: d, encoding: "utf8", env: { ...process.env, CHERRIE_SOURCE: PACKAGE_ROOT } });
      assert.equal(sh.status, 0, sh.stderr);
      const js = spawnSync(process.execPath, [BIN, "add", ...args, "--dir", "new", "--source", PACKAGE_ROOT], { cwd: d, encoding: "utf8" });
      assert.equal(js.status, 0, js.stderr);
      assert.equal(body(path.join(d, "new", "cherrie.css")), body(path.join(d, "old", "cherrie.css")));
      assert.equal(body(path.join(d, "new", "cherrie.js")), body(path.join(d, "old", "cherrie.js")));
      assert.equal(fs.readFileSync(path.join(d, "new", "AGENTS.cherrie.md"), "utf8"), fs.readFileSync(path.join(d, "old", "AGENTS.cherrie.md"), "utf8"));
    });
  }
});
