// 샘플 사이트를 밀도·쪽 틀로 옮긴 뒤의 자리를 실제 샘플 쪽에서 잰다. 고정 HTML 이 아니라 샘플을 띄운다.
//   node tools/capture/test-sample-density.mjs
// 빌드된 tokens.css · components/bundle.css · bundle.js 를 쓴다(python3 scripts/build_tokens.py · build_bundle.py 먼저).
// 바깥 글꼴 요청은 막는다(대체 글꼴로 잰다).
//   1. 표의 남는 폭: 1920·1440·1280px 에서 표마다 열 머리에 cherrie-table__primary 가 하나이고, 그 열을 뺀 열의 남는 폭이 48px 이하다.
//      표가 본문 폭(1200)보다 넓으면 남는 폭을 열마다 나누므로 대신 어느 열도 표 폭의 40% 넘게 비지 않는지 본다
//   2. 1280px 이슈 표: 감싸개가 가로로 넘치지 않는다(라벨 열이 잘리지 않는다)
//   3. 390px 알림 팝오버 바닥의 「모두 읽음」 단추가 44px 이상이다(상단 막대 단추 규칙이 팝오버 안까지 걸리지 않는다)
//   4. 390px 소개 쪽의 회색 띠(cherrie-band--plain-narrow)는 바탕이 bg 다(회색 띠 위 회색 판 두 겹이 없다)
//   5. 1920·1440px auditPage 의 「칸 빈칸」·「끝선 수」 경고가 없다
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';
import { auditPage } from './audit.mjs';
import { loadLayoutTokens, bundleClasses } from './layout-tokens.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const { spacing } = await loadLayoutTokens(root);
const options = { spacing, classes: bundleClasses(await fs.readFile(path.join(root, 'components/bundle.css'), 'utf8'), await fs.readFile(path.join(root, 'components/bundle.js'), 'utf8')) };
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.json': 'application/json' };
const server = http.createServer(async (req, res) => {
  try {
    const file = path.resolve(root, decodeURIComponent(new URL(req.url, 'http://x').pathname).slice(1));
    if (!file.startsWith(root)) throw new Error('outside');
    const body = await fs.readFile(file);
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' }); res.end(body);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/examples/sample-site/`;

const TABLE_PAGES = ['commerce/orders.html', 'commerce/products.html', 'workspace/issues.html', 'workspace/team.html', 'finance/transactions.html'];
const SLACK = 48;

// 열마다 [머리 글자, 남는 폭, 남는 폭을 가질 열인가]. 내용 폭은 auditPage 「칸 빈칸」과 같은 식(글자 상자·자식 상자의 오른쪽 끝)이다
const columns = () => [...document.querySelectorAll('main table.cherrie-table, .cherrie-app-shell__main table.cherrie-table')].filter(t => t.getBoundingClientRect().height > 0 && t.tHead && !t.closest('.cherrie-table__detail')).map(t => {
  const head = t.tHead.rows[t.tHead.rows.length - 1];
  const rows = [...t.tBodies].flatMap(b => [...b.rows]).filter(r => r.getBoundingClientRect().height > 0 && !r.matches('.cherrie-table__detail, .cherrie-table__group, .cherrie-table__empty')).slice(0, 30);
  const range = document.createRange();
  const right = c => {
    const rs = []; const walk = document.createTreeWalker(c, NodeFilter.SHOW_TEXT);
    for (let n = walk.nextNode(); n; n = walk.nextNode()) { if (!n.textContent.trim()) continue; const p = n.parentElement; if (p.closest('.cherrie-sr-only') || getComputedStyle(p).visibility === 'hidden') continue; range.selectNodeContents(n); rs.push(...[...range.getClientRects()].map(r => r.right)); }
    const kids = [...c.children].filter(k => k.getBoundingClientRect().width > 0 && !k.matches('.cherrie-sr-only')).map(k => k.getBoundingClientRect().right);
    return Math.max(c.getBoundingClientRect().left, ...rs, ...kids);
  };
  return {
    caption: (t.caption && t.caption.textContent.trim()) || t.getAttribute('aria-label') || '',
    wrapOver: (w => w ? w.scrollWidth - w.clientWidth : 0)(t.closest('.cherrie-table-wrap')),
    width: Math.round(t.getBoundingClientRect().width),
    cols: [...head.cells].filter(th => th.getBoundingClientRect().width > 0).map(th => {
      const i = th.cellIndex; const cells = [th, ...rows.map(r => r.cells[i]).filter(Boolean)];
      const cs = getComputedStyle(th); const inner = th.getBoundingClientRect().width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const content = Math.max(...cells.map(c => right(c) - c.getBoundingClientRect().left - parseFloat(getComputedStyle(c).paddingLeft)));
      return { head: th.textContent.trim() || '□', slack: Math.round(inner - content), primary: th.classList.contains('cherrie-table__primary') };
    }),
  };
});

const browser = await launchBrowser();
const context = await browser.newContext({ locale: 'ko-KR', timezoneId: 'Asia/Seoul' });
await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
async function open(url, width, height = 900) {
  const page = await context.newPage();
  await page.setViewportSize({ width, height });
  await page.goto(base + url, { waitUntil: 'load' });
  await page.waitForTimeout(800);
  return page;
}
let checks = 0;
try {
  // 1·2. 표의 남는 폭
  for (const url of TABLE_PAGES) for (const width of [1920, 1440, 1280]) {
    const page = await open(url, width);
    const tables = await page.evaluate(columns);
    assert(tables.length > 0, `${url} ${width}px: 표가 없다`);
    for (const t of tables) {
      const where = `${url} ${width}px [${t.caption}]`;
      assert.equal(t.cols.filter(c => c.primary).length, 1, `${where}: 열 머리의 cherrie-table__primary 가 하나가 아니다`);
      if (t.width > 1200) {
        // 본문 폭(1200)보다 넓은 표: 넓은 쪽 규칙(table.css @container cherrie-page (min-width: 1201px))이 남는 폭을 열마다 나눈다. 한 열이 표 폭의 40% 넘게 비지 않는다(쪽 검사 「한 열 몰림」)
        const hog = t.cols.filter(c => c.slack > t.width * .4);
        assert.deepEqual(hog.map(c => `${c.head} ${c.slack}px`), [], `${where}: 표 폭 ${t.width}px 가운데 한 열이 40% 넘게 빈다`);
      } else {
        const loose = t.cols.filter(c => !c.primary && c.slack > SLACK);
        assert.deepEqual(loose.map(c => `${c.head} ${c.slack}px`), [], `${where}: 남는 폭을 가질 열이 아닌데 ${SLACK}px 넘게 빈 열`);
      }
      if (url === 'workspace/issues.html' && width === 1280) assert.equal(t.wrapOver, 0, `${where}: 표 감싸개가 가로로 ${t.wrapOver}px 넘친다`);
      checks++;
    }
    await page.close();
  }

  // 3. 390px 알림 팝오버 단추
  {
    const page = await open('workspace/issues.html', 390);
    await page.click('[data-noti-btn]');
    await page.waitForSelector('#noti-read-all', { state: 'visible' });
    // 팝오버가 열리며 커지는 움직임 중에도 같은 값이 나오게 변형 전 높이(offsetHeight)를 잰다
    const h = await page.evaluate(() => document.getElementById('noti-read-all').offsetHeight);
    assert(h >= 44 - 0.5, `390px 알림 팝오버 「모두 읽음」 높이 ${h}px < 44px`);
    const bar = await page.evaluate(() => [...document.querySelectorAll('.cherrie-app-shell__top .cherrie-btn:not(.cherrie-btn--icon):not(.cherrie-btn--ghost)')].filter(b => !b.closest('.cherrie-popover') && b.getBoundingClientRect().height > 0).map(b => b.offsetHeight));
    for (const v of bar) assert.equal(Math.round(v), 32, '상단 막대 바로 아래 글자 단추는 그대로 control-sm(32)이다');
    await page.close(); checks++;
  }

  // 4. 390px 소개 쪽 회색 띠
  {
    const page = await open('landing/index.html', 390);
    const r = await page.evaluate(() => [...document.querySelectorAll('.cherrie-band--plain-narrow')].map(b => [getComputedStyle(b).backgroundColor, getComputedStyle(document.body).backgroundColor]));
    assert(r.length >= 1, '소개 쪽에 cherrie-band--plain-narrow 띠가 없다');
    for (const [band, body] of r) assert.equal(band, body, '390px 회색 띠 바탕이 쪽 바탕(bg)과 다르다');
    await page.close();
    const wide = await open('landing/index.html', 1200);
    const w = await wide.evaluate(() => { const b = document.querySelector('.cherrie-band--plain-narrow'); return [getComputedStyle(b).backgroundColor, getComputedStyle(document.body).backgroundColor, getComputedStyle(b).borderTopWidth]; });
    assert.notEqual(w[0], w[1], '1200px 회색 띠는 bg-subtle 바탕이다');
    assert.equal(w[2], '1px', '회색 띠는 위아래 선을 긋는다');
    await wide.close(); checks++;
  }

  // 5. 넓은 폭 auditPage 경고
  const AUDIT = [...TABLE_PAGES, 'workspace/issues.html?scenario=huge&view=board', 'workspace/issues.html?view=board', 'commerce/index.html', 'finance/index.html'];
  for (const url of AUDIT) for (const width of [1920, 1440]) {
    const page = await open(url, width);
    const r = await page.evaluate(auditPage, options);
    const bad = r.warnings.filter(w => w.category === '칸 빈칸' || w.category === '끝선 수').map(w => `${w.category}: ${w.message}`);
    assert.deepEqual(bad, [], `${url} ${width}px auditPage`);
    await page.close(); checks++;
  }
  console.log(`샘플 밀도 시험 통과(${checks}개 확인)`);
} finally {
  await browser.close();
  server.close();
}
