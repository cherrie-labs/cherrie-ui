// 패키지 꼴 시험: exports·bin·files 가 실제 파일을 가리키고, 판이 VERSION 과 맞고, jsDelivr 묶음 주소 자료가 그대로다.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { check, PENDING } from "../check-package.mjs";
import { PACKAGE_ROOT } from "../paths.mjs";

const pkg = JSON.parse(fs.readFileSync(path.join(PACKAGE_ROOT, "package.json"), "utf8"));

describe("package.json", () => {
  it("이름·판·하위 경로", () => {
    assert.equal(pkg.name, "@cherrie-labs/ui");
    assert.deepEqual(pkg.publishConfig, { access: "public" });
    assert.equal(pkg.version, fs.readFileSync(path.join(PACKAGE_ROOT, "VERSION"), "utf8").trim() + ".0");
    assert.deepEqual(Object.keys(pkg.exports).filter((k) => k !== "./package.json"), ["./headless", "./react", "./react/*", "./code-lines", "./css", "./js", "./tailwind.css"]);
    assert.equal(pkg.bin.cherrie, "bin/cherrie.mjs");
    assert.equal(pkg.type, "module");
  });

  it("React 는 선택 의존성이고 CLI 는 외부 의존이 없다", () => {
    assert.ok(pkg.peerDependencies.react);
    assert.equal(pkg.peerDependenciesMeta.react.optional, true);
    assert.equal(pkg.dependencies, undefined);
  });

  it("없는 파일이 없다. 아직 없어도 되는 것은 빌드가 채울 산출물뿐이다", () => {
    const { missing, pending } = check({ strict: false });
    assert.deepEqual(missing, []);
    for (const p of pending) assert.ok(PENDING.some((x) => p.includes(x)), p);
  });

  it("./js(스크립트 태그 합본)와 압축판이 files 에 든다", () => {
    assert.equal(pkg.exports["./js"].default, "./dist/cherrie.js");
    assert.ok(pkg.files.includes("dist/cherrie.js") && pkg.files.includes("dist/cherrie.min.js"));
  });

  it("files 가 시험·개발용 폴더를 담지 않는다", () => {
    for (const f of pkg.files) assert.doesNotMatch(f, /test|tools|node_modules/);
  });
});

describe("jsDelivr 묶음 주소", () => {
  it("parts.json 이 저장소 경로 기준(gh/<repo>@<판>/dist/parts/)을 그대로 가리키고 그 파일이 있다", () => {
    const data = JSON.parse(fs.readFileSync(path.join(PACKAGE_ROOT, "dist", "parts.json"), "utf8"));
    assert.equal(data.cdn, "https://cdn.jsdelivr.net/combine/");
    assert.equal(data.dir, "dist/parts/");
    assert.match(data.repo, /^[\w-]+\/[\w-]+$/);
    for (const key of Object.keys(data.size)) assert.ok(fs.existsSync(path.join(PACKAGE_ROOT, key)), key);
  });
});
