// system 문서 사이트의 「간격과 밀도」·「레이아웃」 쪽이 tokens.json 과 샘플 사이트의 실제 모습을 옮기는지 잰다.
//   node tools/capture/test-foundation-pages.mjs
// 빌드된 tokens.css · components/bundle.css · bundle.js 와 system/assets/data.js 를 쓴다(build_tokens · build_bundle · system/build.py 먼저).
//   1. 탐색: 두 쪽이 system 탐색에 「간격과 밀도」·「레이아웃」으로 있다
//   2. 두 쪽을 밝음 1440·1200·700·390px로 띄워 auditPage 관문이 0건이고(클래스 목록은 capture.mjs 와 같이 부품 README 마크업까지 센다) 스크립트 오류가 없다
//   3. 역할 표: tokens.json density.roles 의 역할마다 id="token-<이름>" 행이 있고, regular 값 칸이 tokens.json 값(px)과 같다
//   4. 밀도 바꿔 보기: 분할 선택으로 세 단계를 고르면 견본 표의 행 높이가 그 단계의 row-h 다
//   5. 쪽 틀 표: build.py 가 HTML 에서 읽은 샘플 쪽마다 띄운 쪽의 겉 틀·data-frame·data-width 가 같다
//   6. 읽는 쪽 좌표: 레이아웃 쪽 「읽는 쪽 1440px 좌표」 표의 세 경우가 그 경우 샘플 쪽에서 잰 쪽 제목 x·본문·옆 칸과 같다
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { auditPage } from './audit.mjs';
import { loadLayoutTokens, bundleClasses, componentReadmes } from './layout-tokens.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const { spacing } = await loadLayoutTokens(root);
const options = { spacing, classes: bundleClasses(await fs.readFile(path.join(root, 'components/bundle.css'), 'utf8'), await fs.readFile(path.join(root, 'components/bundle.js'), 'utf8'), await componentReadmes(root)) };
const tokens = JSON.parse(await fs.readFile(path.join(root, 'tokens.json'), 'utf8'));
const dataJs = await fs.readFile(path.join(root, 'examples/sample-site/system/assets/data.js'), 'utf8');
const D = JSON.parse(dataJs.slice(dataJs.indexOf('{'), dataJs.lastIndexOf('}') + 1));
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml' };
const server = http.createServer(async (req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  try { const b = await fs.readFile(path.join(root, p)); res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); res.end(b); }
  catch { res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const ctx = await browser.newContext({ locale: 'ko-KR' });
let checks = 0;

async function open(url, width) {
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.setViewportSize({ width, height: 900 });
  await page.goto(`${origin}/examples/sample-site/${url}`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  return { page, errors };
}

try {
  // 1. 탐색
  const navItems = JSON.stringify(D.nav);
  assert.ok(navItems.includes('"foundations-space.html"') && navItems.includes('"간격과 밀도"'), '탐색에 「간격과 밀도」(foundations-space.html)가 없다');
  assert.ok(navItems.includes('"foundations-layout.html"') && navItems.includes('"레이아웃"'), '탐색에 「레이아웃」(foundations-layout.html)이 없다');
  checks++;

  // 2. 관문 0건
  for (const file of ['foundations-space.html', 'foundations-layout.html']) {
    for (const width of [1440, 1200, 700, 390]) {
      const { page, errors } = await open(`system/${file}`, width);
      const r = await page.evaluate(auditPage, options);
      const gates = r.warnings.filter(w => w.gate).map(w => `${w.category}: ${w.message}`);
      assert.deepEqual(gates, [], `${file} ${width}px 관문`);
      assert.deepEqual(errors, [], `${file} ${width}px 스크립트 오류`);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert.ok(over <= 0, `${file} ${width}px 가로 넘침 ${over}px`);
      await page.close();
      checks++;
    }
  }

  // 3. 역할 표 · 4. 밀도 바꿔 보기
  {
    const { page } = await open('system/foundations-space.html', 1440);
    const px = v => {
      const m = /^\{([a-z0-9-]+)\}$/.exec(String(v));
      if (!m) return String(v).endsWith('px') ? parseFloat(v) : null;
      const t = tokens.spacing.tokens.concat(tokens.size.tokens).find(x => x.name === m[1]);
      return t ? px(String(t.value).replace(/^var\(--([a-z0-9-]+)\)$/, '{$1}')) : null;
    };
    for (const r of tokens.density.roles) {
      const cell = await page.evaluate(name => {
        const id = document.getElementById(`token-${name}`);
        const row = id && id.closest('tr');
        return row ? [...row.cells].map(c => c.querySelector('.app-mono') ? c.querySelector('.app-mono').textContent.trim() : '') : null;
      }, r.name);
      assert.ok(cell, `역할 표에 ${r.name} 행(id="token-${r.name}")이 없다`);
      if (r.kind === 'space' || r.kind === 'size') {
        const want = px(r.values.regular);
        assert.equal(parseFloat(cell[2]), want, `역할 표 ${r.name} regular 값`);
      }
    }
    checks++;
    for (const level of ['compact', 'regular', 'spacious']) {
      await page.check(`input[name="density-demo"][value="${level}"]`, { force: true });
      const h = await page.evaluate(() => [...document.querySelectorAll('[data-density-demo] .ui-table tbody tr')].map(r => Math.round(r.getBoundingClientRect().height * 10) / 10));
      const want = parseFloat(tokens.density.roles.find(r => r.name === 'row-h').values[level]);
      assert.equal(h.length, 5, '밀도 견본 표는 5행이다');
      // 마지막 행은 아래 선이 없어 1px 낮다
      assert.deepEqual(h.slice(0, -1), [want, want, want, want], `밀도 견본 ${level} 행 높이`);
      assert.equal(await page.getAttribute('[data-density-demo]', 'data-density'), level);
    }
    await page.close();
    checks++;
  }

  // 5. 쪽 틀 표 = 띄운 쪽
  for (const site of D.guides.foundations.sites) {
    for (const p of site.pages) {
      const url = `${site.folder ? `${site.folder}/` : ''}${p.file}`;
      const { page } = await open(url, 1440);
      const got = await page.evaluate(() => {
        const ui = document.querySelector('.ui-page');
        return {
          shell: document.querySelector('.ui-app-shell') ? 'AppShell' : document.querySelector('.ui-page-shell') ? 'page-shell' : document.querySelector('.ui-top-nav') ? 'TopNav' : '',
          frame: ui ? ui.getAttribute('data-frame') || 'content' : '',
          full: !!(ui && ui.getAttribute('data-width') === 'full'),
          width: document.documentElement.getAttribute('data-width') || '',
          density: document.documentElement.getAttribute('data-density') || ''
        };
      });
      assert.deepEqual(got, { shell: p.shell, frame: p.frame, full: p.full, width: p.width, density: p.density }, `${url}: 쪽 틀 표와 띄운 쪽이 다르다`);
      await page.close();
    }
  }
  checks++;

  // 6. 읽는 쪽 좌표
  {
    const { page } = await open('system/foundations-layout.html', 1440);
    const rows = await page.evaluate(() => {
      const t = [...document.querySelectorAll('table')].find(x => x.querySelector('caption') && /읽는 쪽 1440px 좌표/.test(x.querySelector('caption').textContent));
      return t ? [...t.tBodies[0].rows].map(r => ({ links: [...r.cells[0].querySelectorAll('a[data-sample-link]')].map(a => a.getAttribute('href')), cells: [...r.cells].slice(1).map(c => c.textContent.trim()) })) : null;
    });
    await page.close();
    assert.ok(rows && rows.length === 3, '읽는 쪽 좌표 표의 행이 셋이 아니다');
    const span = s => s.split('~').map(Number);
    for (const row of rows) {
      assert.ok(row.links.length, `좌표 행(${row.cells.join(' | ')})에 샘플 링크가 없다`);
      for (const href of row.links) {
        // 사이트 링크는 그 경우에 든 첫 쪽(…/post.html 등)이다
        const url = new URL(href, `${origin}/examples/sample-site/system/`).pathname.replace('/examples/sample-site/', '');
        const { page: sp } = await open(url, 1440);
        const m = await sp.evaluate(() => {
          const r = el => el && el.getBoundingClientRect();
          const h = document.querySelector('.ui-page .ui-page-header__title') || document.querySelector('.ui-page h1');
          if (!h) return { x: null, body: null, aside: null };
          const range = document.createRange(); range.selectNodeContents(h);
          // 본문 줄: 쪽 머리와 옆 칸이 아닌 첫 자식(ui-page__body, 또는 쪽 틀에 바로 둔 폼)
          const read = document.querySelector('.ui-page[data-frame="read"]');
          const body = r(read && [...read.children].find(c => !c.matches('.ui-page-header, .ui-page__aside')));
          const aside = r(document.querySelector('.ui-page[data-frame="read"] > .ui-page__aside'));
          return { x: Math.round(range.getClientRects()[0].left), body: body && [Math.round(body.left), Math.round(body.right)], aside: aside && [Math.round(aside.left), Math.round(aside.right)] };
        });
        await sp.close();
        assert.equal(m.x, Number(row.cells[0]), `${url} 쪽 제목 x`);
        assert.deepEqual(m.body, span(row.cells[1]), `${url} 본문`);
        if (m.aside) assert.deepEqual(m.aside, span(row.cells[2]), `${url} 옆 칸`);
      }
    }
    checks++;
  }
  console.log(`간격과 밀도 · 레이아웃 쪽 시험 통과(${checks}개 확인)`);
} finally {
  await browser.close();
  server.close();
}
