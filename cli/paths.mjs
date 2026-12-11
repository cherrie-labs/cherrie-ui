import path from "node:path";
import { fileURLToPath } from "node:url";

/** 패키지(저장소) 루트. cli/ 의 위 폴더다 */
export const PACKAGE_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/** 안내 문장 속 명령 머리. 전역 설치가 없어도 되는 꼴로 적는다(맨 cherrie 는 전역 설치나 npx 안에서만 있다) */
export const RUN = "npx @cherrie-labs/ui";
