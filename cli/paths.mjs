import path from "node:path";
import { fileURLToPath } from "node:url";

/** 패키지(저장소) 루트. cli/ 의 위 폴더다 */
export const PACKAGE_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
