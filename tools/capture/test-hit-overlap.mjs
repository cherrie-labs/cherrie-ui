// 누름 범위 겹침(auditHitOverlap)의 양성·음성 시험. 실제 tokens.css·bundle.css 를 얹어 좁은 폭(390)의 ::after 누름 범위로 잰다
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';
import { auditHitOverlap } from './audit.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const css = (await fs.readFile(path.join(root, 'tokens.css'), 'utf8')) + (await fs.readFile(path.join(root, 'components/bundle.css'), 'utf8'));
const svg = '<svg viewBox="0 0 16 16"><rect width="16" height="16"/></svg>';
const xs = label => `<button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--xs cherrie-btn--icon" aria-label="${label}">${svg}</button>`;
const tool = label => `<button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon" aria-label="${label}">${svg}</button>`;
const composer = (tools, style = '') => `<form class="cherrie-composer" style="width:358px"><textarea class="cherrie-composer__input" placeholder="쓰기"></textarea><div class="cherrie-composer__bar"><div class="cherrie-composer__tools" style="${style}">${tools}</div><button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm cherrie-btn--icon" aria-label="보내기">${svg}</button></div></form>`;
const browser = await launchBrowser();
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 900 } });
  const run = async body => { await page.setContent(`<!doctype html><html data-theme="light"><style>${css}</style><body class="cherrie-root" style="margin:0;padding:16px">${body}</body></html>`); return page.evaluate(auditHitOverlap); };
  const flagged = (r, x, y) => r.warnings.some(w => w.text.includes(x) && w.text.includes(y));

  // 양성: 좁은 폭에서 32px 도구 단추를 간격 2px 로 붙이면 누름 범위(44px)가 10px 겹쳐 첫 단추의 보이는 오른쪽 끝을 가져간다(Composer 의 예전 간격)
  let r = await run(composer(tool('붙이기') + tool('사진'), 'gap:2px'));
  assert(flagged(r, '붙이기', '사진'), '간격 2px 의 32px 도구 단추 둘: ' + JSON.stringify(r.warnings));
  assert.equal(r.warnings[0].overlap.x, 10);
  r = await run(`<div style="display:flex;gap:4px">${xs('하나')}${xs('둘')}</div>`);
  assert(flagged(r, '하나', '둘'), '줄 안 xs 아이콘 단추 간격 4px: ' + JSON.stringify(r));

  // 음성: 부품 간격(좁은 폭 20px) · 넓은 폭(누름 범위를 넓히지 않음) · 단추 묶음(테두리를 겹친 묶음) · 다른 줄 · 빈 틈에서만 겹침
  r = await run(composer(tool('붙이기') + tool('사진')));
  assert(!r.warnings.length && r.checked === 3, 'Composer 도구 줄은 좁은 폭에서 누름 범위 사이가 8px 남는다: ' + JSON.stringify(r.warnings));
  r = await run(`<div class="cherrie-button-group"><button class="cherrie-btn cherrie-btn--secondary">이전</button><button class="cherrie-btn cherrie-btn--secondary">다음</button></div>`);
  assert(!r.warnings.length, '단추 묶음은 보이는 면끼리 맞닿아 이 판정이 아니다');
  r = await run(`<div>${xs('위')}</div><div>${xs('아래')}</div>`);
  assert(!r.warnings.length, '다른 줄의 단추는 견주지 않는다');
  r = await run(`<div style="display:flex;gap:10px">${xs('왼')}${xs('오른')}</div>`);
  assert(!r.warnings.length, '간격 10px: 누름 범위가 2px 겹치지만 두 단추 사이 빈 틈 안이라 보이는 면은 지켜진다');
  await page.setViewportSize({ width: 1200, height: 900 });
  r = await run(composer(tool('붙이기') + tool('사진'), 'gap:2px'));
  assert(!r.warnings.length, '넓은 폭(마우스)에서는 누름 범위를 넓히지 않는다');
  console.log('PASS: 누름 범위 겹침 — 양성 2(간격 2px Composer 도구·간격 4px xs 아이콘 단추) · 음성 5(부품 간격·단추 묶음·다른 줄·빈 틈 겹침·넓은 폭)');
} finally { await browser.close(); }
