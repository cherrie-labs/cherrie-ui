// 표 쌓기와 화면 분기점(640px) 경계 시험. 표 쌓기 컨테이너 경계(table.css 의 cherrie-table-stack)가 화면 경계(639.98px)와 같은지 본다.
// 화면 폭 600·610·620·631·639·640px 에서 아래 쪽들의 쌓기 표(cherrie-table-wrap--stack)가
//   - 화면 폭 640px 미만이면 모두 쌓여 있고(열 머리가 화면에서 숨고 행이 flex), 640px 이상에서는 쌓이거나 가로로 넘치지 않으며,
//   - 쌓기 표 감싸개가 가로로 넘치지 않고, 쪽 전체도 화면 폭보다 넓어지지 않는지(가로 넘침 0) 잰다.
//   - DataTable 안 FilterBar 는 표와 같은 폭에서 같은 배치다(바가 좁은 배치라 「필터 N」 단추가 보이는 것 ⇔ 표가 쌓인 것).
// 경계가 어긋나면(감싸개는 화면 끝까지 붙는데 쌓이지 않던 600~639px) 표가 넘쳐 여기서 실패한다.
// 빌드된 파일을 쓴다(python3 scripts/build_tokens.py · build_bundle.py 와 문서 사이트 build.py 먼저).
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml' };
const server = http.createServer(async (req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  try { const b = await fs.readFile(path.join(root, p)); res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); res.end(b); }
  catch { res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;

const WIDTHS = [600, 610, 620, 631, 639, 640];
const PAGES = [
  ['commerce 주문', 'examples/sample-site/commerce/orders.html'],
  ['DataTable 컴포넌트 쪽', 'examples/sample-site/system/component.html?name=DataTable'],
  ['Button 컴포넌트 쪽(API 표)', 'examples/sample-site/system/component.html?name=Button'],
  ['기초 색 쪽', 'examples/sample-site/system/foundations-color.html'],
  ['기초 간격 쪽', 'examples/sample-site/system/foundations-space.html'],
];

const browser = await launchBrowser();
let checks = 0;
let pairCount = 0;
try {
  for (const [label, url] of PAGES) {
    for (const width of WIDTHS) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, locale: 'ko-KR' });
      await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.goto(`${origin}/${url}`, { waitUntil: 'load' });
      await page.waitForFunction(() => !document.querySelector('#view .cherrie-skeleton, main .cherrie-skeleton') && document.querySelector('.cherrie-table-wrap--stack'), null, { timeout: 15000 });
      await page.waitForTimeout(500);
      const r = await page.evaluate(() => {
        const wraps = [...document.querySelectorAll('.cherrie-table-wrap--stack')].filter(e => e.offsetParent && e.getBoundingClientRect().width > 0);
        const pairs = [...document.querySelectorAll('.cherrie-datatable')].filter(d => d.offsetParent).map(d => {
          const toggle = d.querySelector('.cherrie-filter-bar__sheet-toggle');
          const head = d.querySelector('.cherrie-table')?.tHead;
          if (!toggle || !head) return null;
          return { barNarrow: getComputedStyle(toggle).display !== 'none', stacked: getComputedStyle(head).position === 'absolute', id: d.id };
        }).filter(Boolean);
        return {
          pairs,
          docOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          wraps: wraps.map(e => {
            const head = e.querySelector('table')?.tHead;
            return { stacked: !!head && getComputedStyle(head).position === 'absolute', width: Math.round(e.getBoundingClientRect().width), overflow: e.scrollWidth - e.clientWidth, id: e.closest('[id]')?.id || '' };
          }),
        };
      });
      const where = `${label} ${width}px`;
      assert.ok(r.wraps.length > 0, `${where}: 쌓기 표가 하나도 없다`);
      assert.ok(r.docOverflow <= 1, `${where}: 쪽이 화면보다 ${r.docOverflow}px 넓다`);
      for (const w of r.wraps) {
        assert.ok(w.overflow <= 1, `${where}: 쌓기 표 감싸개(폭 ${w.width}px, #${w.id})가 ${w.overflow}px 넘친다`);
        // 감싸개가 화면 끝까지 붙는 640px 미만에서는 쌓이지 않은 표가 있으면 안 된다
        if (width < 640) assert.ok(w.stacked, `${where}: 쌓기 표(폭 ${w.width}px, #${w.id})가 쌓이지 않았다`);
      }
      for (const p of r.pairs) {
        assert.equal(p.barNarrow, p.stacked, `${where}: DataTable(#${p.id})의 FilterBar 는 ${p.barNarrow ? '좁은' : '넓은'} 배치인데 표는 ${p.stacked ? '쌓였다' : '쌓이지 않았다'}`);
        pairCount++;
      }
      assert.deepEqual(errors, [], `${where} 스크립트 오류`);
      await context.close();
      checks++;
    }
  }
  console.log(`표 쌓기 경계 시험 통과: ${PAGES.length}쪽 × 화면 폭 ${WIDTHS.join('·')}px = ${checks}개(DataTable 안 FilterBar·표 짝 ${pairCount}쌍), 쌓기 표는 640px 미만에서 모두 쌓이고 넘침이 없다`);
  assert.ok(pairCount > 0, 'FilterBar 와 표를 함께 든 DataTable 을 하나도 못 봤다');
} finally {
  await browser.close();
  server.close();
}
