// 간격·조작 높이 눈금을 tokens.json 에서 읽는다. audit.mjs 의 auditLayout·auditPage 와 capture.mjs 가 같은 목록을 쓴다.
// 손으로 적은 목록을 두지 않는다: space-96 처럼 눈금이 늘면 검사도 함께 는다.
import fs from 'node:fs/promises';
import path from 'node:path';

export function layoutTokensFrom(tokens) {
  return {
    controlHeights: tokens.size.tokens.filter(t => /^control-/.test(t.name)).map(t => parseFloat(t.value)),
    spacing: tokens.spacing.tokens.map(t => parseFloat(t.value)),
  };
}

export async function loadLayoutTokens(root) {
  const tokens = JSON.parse(await fs.readFile(path.join(root, 'tokens.json'), 'utf8'));
  return layoutTokensFrom(tokens);
}

// 묶음 CSS 의 선택자에 나오는 ui- 클래스 전부. auditPage 의 「없는 클래스」 판정이 쓴다
// 부품이 아는 클래스: bundle.css 의 선택자 + bundle.js 가 만들어 다는 클래스(그림표 축 묶음·FilterBar 단추 글자처럼 스크립트가 고르거나 묶는 이름)
export function bundleClasses(css, js = '') {
  const fromCss = [...css.matchAll(/\.(ui-[A-Za-z0-9_-]+)/g)].map(m => m[1].replace(/\\/g, ''));
  const fromJs = [...js.matchAll(/\b(ui-[a-z0-9]+(?:-[a-z0-9]+)*(?:__[a-z0-9]+(?:-[a-z0-9]+)*)?(?:--[a-z0-9]+(?:-[a-z0-9]+)*)?)\b/g)].map(m => m[1]);
  return [...new Set([...fromCss, ...fromJs])].sort();
}
