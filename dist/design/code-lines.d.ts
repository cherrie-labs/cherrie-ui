/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/design/code-lines.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* code-lines.js 의 타입. React 묶음(src/react/index.d.ts)이 대응표 code-block.json 의 designExports 로 다시 내보낸다.
   이름이 code-lines.js 와 어긋나면 tools/headless/test-partmap.mjs 가 잡는다 */

/** codeLines 가 부르는 highlight.js 의 두 함수. highlight.js 의 기본 내보내기(hljs)를 그대로 넘기면 맞는다 */
export interface Highlighter {
  getLanguage?: (name: string) => unknown;
  highlight: (code: string, options: { language: string; ignoreIllegals: boolean }) => { value: string };
}

/** CodeBlock 줄 나누기(디자인 층). CodeBlock.Line 에 html 을 넣는다. hljs 를 주면 칠한다 */
export declare function codeLines(o: { source: string; lang?: string; diff?: boolean; diffLang?: string; highlight?: string; hljs?: Highlighter | null }): {
  source: string; lang: string; label: string; digits: number;
  lines: { html: string; diff?: "add" | "del" | "ctx" | "hunk"; hl: boolean }[];
};

/** 머리줄에 보일 언어 이름. 목록에 없으면 첫 글자만 대문자(rust → Rust) */
export declare function langName(lang: string): string;
