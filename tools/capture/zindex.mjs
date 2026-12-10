// 날 z-index 판정(auditZIndex). 쌓임 설계(docs/layout.md 「쌓임 설계」)의 다섯째 판정이다. 화면이 아니라 CSS 파일을 읽으므로 Node 에서 돈다.
// 잡는 것 둘(지금은 경고):
//  - 5 이상의 날 숫자: z-index: 10 처럼 토큰(var(--cherrie-z-…)) 없이 5 이상을 쓴 선언. 부품 안쪽은 1~4 만 날 숫자로 쓴다
//  - 맥락을 닫지 않은 부품: 날 숫자 z-index 를 쓰는 파일에 isolation: isolate 가 한 곳도 없다(부품 뿌리에서 맥락을 닫아야 막대 위로 못 올라온다)
// 토큰을 쓰는 선언(var(--cherrie-z-…))·auto·0·음수는 보지 않는다.
import fs from 'node:fs/promises';
import path from 'node:path';

export async function auditZIndex(files) {
  const warnings = [];
  let declarations = 0;
  for (const file of files) {
    const text = await fs.readFile(file, 'utf8');
    const stripped = text.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' '));
    const raw = [];
    for (const m of stripped.matchAll(/z-index\s*:\s*([^;}]+)/g)) {
      declarations++;
      const value = m[1].trim();
      const line = stripped.slice(0, m.index).split('\n').length;
      if (!/^-?\d+$/.test(value)) continue;
      const n = Number(value);
      if (n <= 0) continue;
      raw.push({ line, value: n });
      if (n >= 5) warnings.push({ category: '날 z-index', file, line, message: `z-index: ${n} — 5 이상은 토큰(--cherrie-z-stick·--cherrie-z-head·--cherrie-z-panel)이나 최상위 층(popover·dialog)으로 옮긴다` });
    }
    if (raw.length && !/isolation\s*:\s*isolate/.test(stripped)) {
      warnings.push({ category: '날 z-index', file, line: raw[0].line, message: `날 숫자 z-index ${raw.length}곳을 쓰는데 isolation: isolate 로 맥락을 닫은 곳이 없다` });
    }
  }
  return { mode: 'zindex', files: files.length, declarations, warnings };
}

export async function cssFiles(root, dirs = ['src/css', 'examples']) {
  const out = [];
  async function walk(dir) {
    let entries = [];
    try { entries = await fs.readdir(dir, { withFileTypes: true }); } catch { return; }
    for (const e of entries) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) { if (!['node_modules', 'vendor'].includes(e.name)) await walk(p); }
      else if (e.name.endsWith('.css')) out.push(p);
    }
  }
  for (const d of dirs) await walk(path.join(root, d));
  return out.sort();
}
