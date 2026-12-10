// system 문서 사이트의 「간격과 밀도」·「레이아웃」 쪽이 tokens.json 과 샘플 사이트의 실제 모습을 옮기는지 잰다.
//   node tools/capture/test-foundation-pages.mjs
// 빌드된 tokens.css · components/bundle.css · bundle.js 와 system/assets/data.js 를 쓴다(build_tokens · build_bundle · system/build.py 먼저).
//   1. 탐색: 두 쪽이 system 탐색에 「간격과 밀도」·「레이아웃」으로 있다
//   2. 두 쪽을 밝음 1440·1200·700·390px로 띄워 auditPage 관문이 0건이고(클래스 목록은 capture.mjs 와 같이 부품 README 마크업까지 센다) 스크립트 오류가 없다.
//      쪽도, 쪽 안의 표 감싸개(cherrie-table-wrap)도 가로로 넘치지 않는다(1200px 본문 606에서 표 끝 열이 잘리던 회귀)
//   2b. 390px 쪽 길이가 회귀 상한(H390_CEIL) 이하다. 웹 글꼴을 막은 조건에서 잰다(test-token-pages.mjs 와 같다)
//   3. 역할 표: tokens.json density.roles 의 역할마다 id="token-<이름>" 행이 있고, 세 단계 값 칸(간격·크기·글자·합)이
//      1440px 쪽에 밀도 탐침(.cherrie-page[data-density])을 넣고 잰 값과 같다
//   3b. 좁은 폭 표: 「좁은 폭 값」 표의 행마다 그 조건이 걸리는 폭(700px: 768px 미만, 390px: 셋 다)으로 쪽을 띄워 잰 값과 같다
//   4. 밀도 바꿔 보기: 분할 선택으로 세 단계를 고르면 견본 표의 행 높이가 그 단계의 row-h 다
//   5. 쪽 틀 표: build.py 가 HTML 에서 읽은 샘플 쪽마다 띄운 쪽의 겉 틀·data-frame·data-width 가 같다
//   6. 읽는 쪽 좌표: 레이아웃 쪽 「읽는 쪽 1440px 좌표」 표의 세 경우가 그 경우 샘플 쪽에서 잰 쪽 제목 x·본문·옆 칸과 같다
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';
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
const browser = await launchBrowser();
const ctx = await browser.newContext({ locale: 'ko-KR' });
let checks = 0;
// 390px 쪽 길이 회귀 상한(웹 글꼴을 막은 조건). 600px 미만 역할 표가 세 값을 한 줄로 잇게 고친 뒤 잰 값 + 5% 안쪽이다.
// 2026-12-08: 간격과 밀도 쪽은 #56~#67 로 설명·예시가 늘어 27,915px(1440px 의 1.60배)가 됐다. 역할 표가 다시 세로로 풀리면 1.9배를 넘으므로 상한을 29,500 으로 둔다.
// 고치기 전(세 값을 한 줄씩 쌓음)은 간격 33,291px · 레이아웃 27,925px, 밀도 체계 전(origin/main fb439e1 앞)은 9,639px · 9,925px 였다.
// 밀도 체계 뒤 쪽은 1440px 길이도 그 전의 3배쯤(간격 5,004 → 16,997px)이라, 390 ÷ 1440 비율(그 전 1.93 → 1.5 안팎)로 좁은 폭에서만 늘어난 길이가 없는지 본다
// 레이아웃 쪽은 #60(상태 화면 규칙·가운데 한 열 쪽)이 Page 설명을 더해 390px 27,931px(main 28,225px)로 늘어, 상한을 29,000px로 올렸다. 역할 표가 다시 쌓이면 수천 px가 늘어 여전히 걸린다
// 2026-12-08: 영역 틀·폭 선을 들이며 크기 토큰 넷(wide-max · sub-width · aside-width · drawer-width)과 쌓임 토큰 셋(z-stick · z-head · z-panel)이 표에 더해져 레이아웃 쪽 390px 이 29,781px 가 됐다. 상한을 31,000px 로 올린다
const H390_CEIL = { 'foundations-space.html': 29500, 'foundations-layout.html': 31000 };
const levels = tokens.density.levels.map(l => l.id);

async function open(url, width, opts = {}) {
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  if (opts.noFonts) await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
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
      const wraps = await page.evaluate(() => [...document.querySelectorAll('.cherrie-table-wrap')].filter(w => w.getClientRects().length && w.scrollWidth > w.clientWidth + 1)
        .map(w => `${(w.querySelector('caption') || {}).textContent || '(이름 없음)'} ${w.clientWidth} < ${w.scrollWidth}`));
      assert.deepEqual(wraps, [], `${file} ${width}px 표 감싸개 가로 넘침`);
      await page.close();
      checks++;
    }
  }

  // 2b. 390px 쪽 길이
  for (const file of Object.keys(H390_CEIL)) {
    const { page } = await open(`system/${file}`, 390, { noFonts: true });
    const h = await page.evaluate(() => document.scrollingElement.scrollHeight);
    const wide = await (async () => { await page.setViewportSize({ width: 1440, height: 900 }); await page.waitForTimeout(400); return page.evaluate(() => document.scrollingElement.scrollHeight); })();
    await page.close();
    assert.ok(h <= H390_CEIL[file], `${file} 390px 길이 ${h}px 가 회귀 상한 ${H390_CEIL[file]}px 를 넘었다`);
    console.log(`${file}: 390px ${h}px(상한 ${H390_CEIL[file]}) · 1440px ${wide}px · 비율 ${(h / wide).toFixed(2)}`);
    checks++;
  }

  // 밀도 탐침: 쪽에 .cherrie-page[data-density] 를 잠깐 넣고 역할 값을 잰다. 간격·크기·합은 width: var(--역할) 인 자식의 폭, 글자는 font: var(--역할) 인 자식의 계산값
  const measureRoles = (page, list) => page.evaluate(({ list, levels }) => {
    const out = {};
    for (const lv of levels) {
      const box = document.createElement('div');
      box.className = 'cherrie-page'; box.setAttribute('data-density', lv);
      box.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden;padding:0;';
      document.body.appendChild(box);
      for (const r of list) {
        const el = document.createElement(r.kind === 'type' ? 'span' : 'div');
        if (r.kind === 'type') el.style.font = `var(--cherrie-${r.name})`;
        else el.style.cssText = `position:absolute;height:1px;width:var(--cherrie-${r.name});`;
        el.textContent = r.kind === 'type' ? '가' : '';
        box.appendChild(el);
        const cs = getComputedStyle(el);
        out[`${r.name}|${lv}`] = r.kind === 'type' ? { size: parseFloat(cs.fontSize), line: parseFloat(cs.lineHeight), weight: Number(cs.fontWeight) } : Math.round(el.getBoundingClientRect().width * 10) / 10;
      }
      box.remove();
    }
    return out;
  }, { list, levels });
  // 표 칸 글자 → 견줄 값. 「15/24 600」은 크기/줄 높이와 굵기
  const parseCell = text => {
    const t = String(text).trim();
    const m = /^(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)(?:\s+(\d+))?$/.exec(t);
    return m ? { size: +m[1], line: +m[2], weight: m[3] ? +m[3] : null } : parseFloat(t);
  };
  const same = (got, cell, label) => {
    const want = parseCell(cell);
    if (typeof want === 'number') { assert.equal(got, want, label); return; }
    assert.equal(got.size, want.size, `${label} 크기`);
    assert.equal(got.line, want.line, `${label} 줄 높이`);
    if (want.weight != null) assert.equal(got.weight, want.weight, `${label} 굵기`);
  };

  // 3. 역할 표 · 4. 밀도 바꿔 보기
  {
    const { page } = await open('system/foundations-space.html', 1440);
    const measured = await measureRoles(page, tokens.density.roles.map(r => ({ name: r.name, kind: r.kind })));
    for (const r of tokens.density.roles) {
      const cell = await page.evaluate(name => {
        const id = document.getElementById(`token-${name}`);
        const row = id && id.closest('tr');
        return row ? [...row.cells].map(c => c.querySelector('.app-mono') ? c.querySelector('.app-mono').textContent.trim() : '') : null;
      }, r.name);
      assert.ok(cell, `역할 표에 ${r.name} 행(id="token-${r.name}")이 없다`);
      levels.forEach((lv, i) => same(measured[`${r.name}|${lv}`], cell[i + 1], `역할 표 ${r.name} ${lv}(1440px에서 잰 값)`));
    }
    checks++;
    for (const level of ['compact', 'regular', 'spacious']) {
      await page.check(`input[name="density-demo"][value="${level}"]`, { force: true });
      const h = await page.evaluate(() => [...document.querySelectorAll('[data-density-demo] .cherrie-table tbody tr')].map(r => Math.round(r.getBoundingClientRect().height * 10) / 10));
      const want = parseFloat(tokens.density.roles.find(r => r.name === 'row-h').values[level]);
      assert.equal(h.length, 5, '밀도 견본 표는 5행이다');
      // 마지막 행은 아래 선이 없어 1px 낮다
      assert.deepEqual(h.slice(0, -1), [want, want, want, want], `밀도 견본 ${level} 행 높이`);
      assert.equal(await page.getAttribute('[data-density-demo]', 'data-density'), level);
    }
    await page.close();
    checks++;
  }

  // 3b. 좁은 폭 표 = 그 폭에서 잰 값. 700px 에서는 「768px 미만」 행, 390px 에서는 모든 행(세 조건이 다 걸린다)
  {
    const rowsAt = async page => page.evaluate(() => {
      const ts = [...document.querySelectorAll('table')].filter(x => x.querySelector('caption') && x.querySelector('caption').textContent.trim().startsWith('좁은 폭 값'));
      return ts.length ? ts.flatMap(t => [...t.tBodies[0].rows].map(r => ({ role: r.cells[0].textContent.trim(), media: r.cells[0].querySelector('[data-media]').dataset.media, cells: [...r.cells].slice(1).map(c => c.querySelector('.app-mono').textContent.trim()) }))) : null;
    });
    const roleOf = name => tokens.density.roles.find(r => r.name === name);
    let seen = 0;
    // 「표에 없는 역할은 폭에 따라 바뀌지 않는다」: 1440px 과 390px 에서 잰 값이 다른 역할은 모두 표에 있어야 한다
    const allRoles = tokens.density.roles.map(r => ({ name: r.name, kind: r.kind }));
    const at = async width => { const { page } = await open('system/foundations-space.html', width); const m = await measureRoles(page, allRoles); const rows = await rowsAt(page); await page.close(); return { m, rows }; };
    const wide = await at(1440), small = await at(390);
    const listed = new Set(small.rows.map(r => r.role));
    const changed = allRoles.filter(r => levels.some(lv => JSON.stringify(wide.m[`${r.name}|${lv}`]) !== JSON.stringify(small.m[`${r.name}|${lv}`]))).map(r => r.name);
    assert.deepEqual(changed.filter(n => !listed.has(n)), [], '390px 에서 값이 바뀌는데 좁은 폭 표에 없는 역할');
    for (const [width, media] of [[700, ['narrow']], [390, ['narrow', 'touch', 'typeNarrow']]]) {
      const { page } = await open('system/foundations-space.html', width);
      const rows = await rowsAt(page);
      assert.ok(rows && rows.length, '좁은 폭 값 표가 없다');
      const pick = rows.filter(r => media.includes(r.media));
      assert.ok(pick.length, `${width}px 에서 견줄 좁은 폭 행이 없다`);
      // 한 역할에 조건이 둘이면(간격의 768 미만 + 손가락) 390px 에서는 뒤 조건이 이긴다. 같은 역할의 행이 여럿이면 마지막 행과 견준다
      const last = new Map(pick.map(r => [r.role, r]));
      const measured = await measureRoles(page, [...last.keys()].map(n => ({ name: n, kind: roleOf(n).kind })));
      for (const r of last.values()) levels.forEach((lv, i) => same(measured[`${r.role}|${lv}`], r.cells[i], `좁은 폭 표 ${r.role} ${lv}(${width}px에서 잰 값, 조건 ${r.media})`));
      seen += last.size;
      await page.close();
    }
    // 글자 역할이 표에 있어야 한다(heading-page 는 600px 미만에서 heading-1 24/32 로 바뀐다)
    assert.ok(seen > 0);
    checks++;
  }

  // 5. 쪽 틀 표 = 띄운 쪽
  for (const site of D.guides.foundations.sites) {
    for (const p of site.pages) {
      const url = `${site.folder ? `${site.folder}/` : ''}${p.file}`;
      const { page } = await open(url, 1440);
      const got = await page.evaluate(() => {
        const ui = document.querySelector('.cherrie-page');
        return {
          shell: document.querySelector('.cherrie-app-shell') ? 'AppShell' : document.querySelector('.cherrie-page-shell') ? 'page-shell' : document.querySelector('.cherrie-top-nav') ? 'TopNav' : '',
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
    assert.ok(rows && rows.length === 3, '읽는 쪽 좌표 표의 행이 셋이 아니다(왼쪽 탐색 틀 문서 · 가운데 한 열 · 읽는 사이트)');
    const span = s => s.split('~').map(Number);
    for (const row of rows) {
      assert.ok(row.links.length, `좌표 행(${row.cells.join(' | ')})에 샘플 링크가 없다`);
      for (const href of row.links) {
        // 사이트 링크는 그 경우에 든 첫 쪽(…/post.html 등)이다
        const url = new URL(href, `${origin}/examples/sample-site/system/`).pathname.replace('/examples/sample-site/', '');
        const { page: sp } = await open(url, 1440);
        const m = await sp.evaluate(() => {
          const r = el => el && el.getBoundingClientRect();
          const h = document.querySelector('.cherrie-page .cherrie-page-header__title') || document.querySelector('.cherrie-page h1');
          if (!h) return { x: null, body: null, aside: null };
          const range = document.createRange(); range.selectNodeContents(h);
          // 본문 줄: 쪽 머리와 옆 칸이 아닌 첫 자식(cherrie-page__body, 또는 쪽 틀에 바로 둔 폼). 그리지 않는 noscript 는 넘긴다(문서 사이트 개요가 이 경우의 첫 쪽이 된 뒤 2026-12-08)
          const read = document.querySelector('.cherrie-page[data-frame="read"]');
          const body = r(read && [...read.children].find(c => !c.matches('.cherrie-page-header, .cherrie-page__aside, noscript, script, template')));
          const aside = r(document.querySelector('.cherrie-page[data-frame="read"] > .cherrie-page__aside'));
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
