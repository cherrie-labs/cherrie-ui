// 간격·조작 높이 눈금을 tokens.json 에서 읽는다. audit.mjs 의 auditLayout·auditPage 와 capture.mjs 가 같은 목록을 쓴다.
// 손으로 적은 목록을 두지 않는다: space-96 처럼 눈금이 늘면 검사도 함께 는다.
import fs from 'node:fs/promises';
import path from 'node:path';

// touchHeights: 손가락 화면·600px 미만에서 조작 요소 역할(control-h·control-h-row)이 바뀌는 높이(tokens.json density.roles 의 touch, 44px).
// 390px 검사(heightOnly)만 이 값도 눈금으로 받는다 — 그 폭의 44px 단추는 규칙대로 커진 것이라 경고가 아니다
export function layoutTokensFrom(tokens) {
  const roles = (tokens.density && tokens.density.roles) || [];
  const touch = roles.filter(r => /^control-/.test(r.name) && r.touch).flatMap(r => Object.values(r.touch).map(v => parseFloat(v)));
  return {
    controlHeights: tokens.size.tokens.filter(t => /^control-/.test(t.name)).map(t => parseFloat(t.value)),
    touchHeights: [...new Set(touch)].filter(n => !Number.isNaN(n)),
    spacing: tokens.spacing.tokens.map(t => parseFloat(t.value)),
  };
}

export async function loadLayoutTokens(root) {
  const tokens = JSON.parse(await fs.readFile(path.join(root, 'tokens.json'), 'utf8'));
  return layoutTokensFrom(tokens);
}

// auditPage 의 「없는 클래스」 판정이 아는 cherrie- 클래스: 묶음 CSS 선택자에 나오는 것, 부품 스크립트(bundle.js)가 마크업에 넣는 것,
// 부품 README 의 html 마크업 견본에 적힌 것(모양 규칙 없이 스크립트·접근성의 손잡이로 쓰는 뿌리 클래스, 예: cherrie-breadcrumb)이다.
// 셋 어디에도 없는 클래스만 지어낸 이름(예: 없는 숫자 변형 cherrie-stack--48)으로 본다
export function bundleClasses(css, js = '', docs = []) {
  const names = [...css.matchAll(/\.(cherrie-[A-Za-z0-9_-]+)/g)].map(m => m[1].replace(/\\/g, ''));
  // 스크립트 글자 안의 클래스 이름. 「cherrie-tag--${tone}」처럼 끝이 잘린 조각(-- 나 - 로 끝남)은 버린다
  for (const m of js.matchAll(/\b(cherrie-[a-z0-9]+(?:[_-]{1,2}[a-z0-9]+)*)(?![\w$-])/g)) names.push(m[1]);
  for (const md of docs) {
    for (const block of md.matchAll(/```html\n([\s\S]*?)```/g)) {
      for (const attr of block[1].matchAll(/class="([^"]*)"/g)) names.push(...attr[1].split(/\s+/).filter(c => /^cherrie-[A-Za-z0-9_-]+$/.test(c)));
    }
  }
  return [...new Set(names)].sort();
}

// components/*/README.md 전부의 글자(bundleClasses 의 docs 인자)
export async function componentReadmes(root) {
  const dir = path.join(root, 'components');
  const out = [];
  for (const name of await fs.readdir(dir)) {
    try { out.push(await fs.readFile(path.join(dir, name, 'README.md'), 'utf8')); } catch { /* README 없는 폴더 */ }
  }
  return out;
}
