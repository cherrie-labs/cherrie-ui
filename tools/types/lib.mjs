// 타입 게이트 스크립트가 함께 쓰는 것: 경로, 공개 진입점 목록, npm pack, 엄격 컴파일러 옵션.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

export const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(HERE, "../..");
export const BUILD = path.join(HERE, ".build");
export const PKG = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));

/**
 * package.json exports 에서 뽑은 공개 진입점. 타입이 있어야 하는 것(JS·부작용)만이고 ./package.json 은 뺀다.
 * @returns {{ subpath: string, specifier: string, types: string | undefined, target: string | undefined }[]}
 */
export function entries() {
  return Object.entries(PKG.exports)
    .filter(([k]) => k !== "./package.json")
    .map(([k, v]) => ({
      subpath: k,
      specifier: `${PKG.name}/${k.slice(2)}`,
      types: typeof v === "object" ? v.types : undefined,
      target: typeof v === "object" ? v.default ?? v.import : v
    }));
}

/** 진입점 가운데 값을 내보내는 것(부작용 진입점 css·tailwind.css·js 는 뺀다) */
export const valueEntries = () => entries().filter((e) => e.types && !e.types.endsWith("side-effect.d.ts"));

/** npm pack 으로 묶음을 만들고 그 경로를 돌려준다. 이미 같은 실행에서 만들었으면 다시 쓴다 */
export function pack() {
  const dir = path.join(BUILD, "pack");
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const out = execFileSync("npm", ["pack", "--silent", "--pack-destination", dir], { cwd: ROOT, encoding: "utf8" });
  const name = out.trim().split("\n").pop();
  return path.join(dir, name);
}

/** 묶음을 node_modules/<이름> 꼴로 풀어 둔다. npm install 처럼 의존을 받지 않는다(cherrie 는 의존이 없다) */
export function unpackInto(tgz, nodeModules) {
  const dest = path.join(nodeModules, PKG.name);
  fs.rmSync(dest, { recursive: true, force: true });
  fs.mkdirSync(dest, { recursive: true });
  execFileSync("tar", ["-xzf", tgz, "-C", dest, "--strip-components=1"]);
  return dest;
}

/** 소비자 시험과 any 검사가 함께 쓰는 엄격 옵션 */
export const STRICT_FLAGS = {
  strict: true,
  exactOptionalPropertyTypes: true,
  noUncheckedIndexedAccess: true,
  skipLibCheck: false
};

/** 저장소 기준 상대 경로(슬래시) */
export const rel = (p) => path.relative(ROOT, p).split(path.sep).join("/");
