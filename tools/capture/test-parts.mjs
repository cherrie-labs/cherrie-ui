// 압축판과 부품별 파일(dist/parts/)의 시험. 저장소 루트에서 실행한다.
//   node tools/capture/test-parts.mjs            # 규칙 시험 + 그림 비교(브라우저)
//   node tools/capture/test-parts.mjs --rules    # 규칙 시험만(브라우저 없이 몇 초)
// 1. 묶음 주소 규칙: 부품 몇 개 → 기대 파일 목록과 차례, 늘 드는 파일, 의존 누락 없음(components.json 의 파일이 다 든다),
//    없는 파일 없음, 긴 목록 나누기(주소마다 상한 이하·차례 유지), 판 없을 때 대신 쓰는 주소, 더한 아이콘(미리보기 밖 아이콘)의 자리와
//    모르는 아이콘 알림, 파이썬(scripts/parts.py)과 문서 사이트(assets/parts-url.js) 두 구현이 부품마다 같은 답.
// 3. 더한 아이콘 그리기: Button 묶음만으로 미리보기에 없는 아이콘(arrow-right)은 빈 <i> 로 남고(이 결함을 막으려고 더하는 길이 있다),
//    그 아이콘을 더한 묶음은 svg 로 그린다.
// 2. 그림 비교: 대표 부품·템플릿 미리보기를 ① 원본(tokens.css + bundle.css + bundle.js) ② 전체 압축판(armatura.min.*)
//    ③ 그 부품의 묶음만(resolve 결과 파일을 차례대로 이은 것 — jsDelivr combine 이 하는 일)으로 그려 ①과 화소를 견준다.
//    ④ install.sh 로 그 부품만 원본(주석 있는 src 파일)으로 받은 두 파일. 압축판(--min) 설치는 ③과 같은 파일을 같은 차례로 잇는다(scripts/test_install.py).
//    1200 밝음·1200 어두움·390 밝음. 다른 화소가 하나라도 있으면 실패다. 시연용 조작부(pv-demo)는 세 그림 모두에서 걷는다.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const data = JSON.parse(await fs.readFile(path.join(root, 'dist/parts.json'), 'utf8'));
const comps = JSON.parse(await fs.readFile(path.join(root, 'dist/components.json'), 'utf8'));
const sandbox = {};
vm.runInNewContext(await fs.readFile(path.join(root, 'examples/sample-site/system/assets/parts-url.js'), 'utf8'), sandbox);
const P = sandbox.ArmaturaParts;
const plain = x => JSON.parse(JSON.stringify(x)); // vm 안에서 만든 배열은 다른 영역의 Array 라 deepEqual 이 어긋난다
const resolve = (names, icons) => plain(P.resolve(names, data, icons));
const urls = (names, tag, icons) => plain(P.urls(names, data, tag, icons));

// ── 1. 규칙 ──
let rules = 0;
const ok = (cond, msg) => { assert.ok(cond, msg); rules++; };

// 원천과 같은 차례·같은 수
const srcCss = (await fs.readdir(path.join(root, 'src/css'))).filter(f => f.endsWith('.css')).sort();
// JS 는 묶음에 싣는 목록(scripts/js_sources.py 의 shipped_js: 옛 스크립트가 남은 그리기 스크립트는 뺀다)과 견준다
const srcJs = JSON.parse(execFileSync('python3', ['-c', 'import json, sys; sys.path.insert(0, "scripts"); from js_sources import shipped_js; print(json.dumps([p.name for p in shipped_js()]))'], { cwd: root, encoding: 'utf8' }));
assert.ok(srcJs.length > 10, 'js_sources.shipped_js 목록이 비었다');
assert.deepEqual(data.order.css, srcCss, 'order.css 가 src/css 파일 이름 차례가 아니다'); rules++;
assert.deepEqual(data.order.js, srcJs, 'order.js 가 묶음에 싣는 src/js 목록(js_sources.shipped_js)의 차례가 아니다'); rules++;
assert.deepEqual(data.components, comps, 'parts.json 의 components 가 components.json 과 다르다'); rules++;

// Button: 기대 목록 그대로
const btn = resolve(['Button']);
assert.deepEqual(btn.css, ['tokens.min.css', ...[...new Set([...comps.Button.css, ...data.always.css])].sort().map(f => `css/${f.slice(0, -4)}.min.css`)], 'Button CSS 목록(토큰 → 파일 이름 차례)'); rules++;
assert.deepEqual(btn.js, ['js/00-core.min.js', ...comps.Button.icons.slice().sort().map(n => `icons/${n}.min.js`), 'js/01-icons.min.js'], 'Button JS 목록(코어 → 아이콘 자료 → 아이콘 실행)'); rules++;
assert.deepEqual(btn.unknown, []); rules++;
assert.deepEqual(btn.unknownIcons, []); rules++;

// 더한 아이콘: 미리보기 밖 아이콘은 이름 차례로 아이콘 자료 사이에 들고, 이미 든 아이콘은 두 번 들지 않는다. 모르는 이름은 따로 돌려준다
const names = plain(P.iconNames(data));
ok(names.length === Object.keys(data.size).filter(k => k.startsWith(`${data.dir}icons/`)).length && names.includes('arrow-right'), '아이콘 이름 목록이 dist/parts/icons 와 다르다');
ok(!comps.Button.icons.includes('arrow-right'), 'Button 미리보기에 arrow-right 가 생겼다 — 시험할 아이콘을 바꾼다');
const btnIcon = resolve(['Button'], ['arrow-right', 'plus', '없는아이콘']);
assert.deepEqual(btnIcon.js, ['js/00-core.min.js', ...[...new Set([...comps.Button.icons, 'arrow-right'])].sort().map(n => `icons/${n}.min.js`), 'js/01-icons.min.js'], 'Button + arrow-right JS 목록'); rules++;
assert.deepEqual(btnIcon.css, btn.css, '아이콘을 더해도 CSS 는 같다'); rules++;
assert.deepEqual(btnIcon.unknownIcons, ['없는아이콘'], '모르는 아이콘을 알리지 않았다'); rules++;
ok(resolve([], ['x']).js.join() === 'js/00-core.min.js,icons/x.min.js,js/01-icons.min.js', '부품 없이 아이콘만 더한 목록');
ok(urls(['Button'], 'v0.1.1', ['arrow-right']).js[0].includes('/icons/arrow-right.min.js,'), '판 고정 주소에 더한 아이콘이 없다');

// 늘 드는 파일: 아무 부품도 고르지 않아도 토큰·기본·아이콘·움직임 줄이기와 코어·아이콘 실행
const none = resolve([]);
assert.deepEqual(none.css, ['tokens.min.css', 'css/00-base.min.css', 'css/icon.min.css', 'css/zz-reduced-motion.min.css'], '빈 목록 CSS'); rules++;
assert.deepEqual(none.js, ['js/00-core.min.js', 'js/01-icons.min.js'], '빈 목록 JS'); rules++;

// 없는 이름은 따로 돌려준다
ok(resolve(['Button', '없는부품']).unknown.join() === '없는부품', '없는 이름을 알리지 않았다');

const check = (names, r) => {
  const tag = names.join(',');
  // 차례: tokens 맨 앞, CSS 는 order.css 의 부분 열, zz- 는 맨 뒤
  ok(r.css[0] === 'tokens.min.css', `${tag}: tokens 가 맨 앞이 아니다`);
  const cssIdx = r.css.slice(1).map(p => data.order.css.indexOf(p.slice(4).replace('.min.css', '.css')));
  ok(cssIdx.every((v, i) => v >= 0 && (i === 0 || v > cssIdx[i - 1])), `${tag}: CSS 차례가 합본 차례가 아니다`);
  ok(r.css.at(-1) === 'css/zz-reduced-motion.min.css', `${tag}: 움직임 줄이기가 맨 뒤가 아니다`);
  // JS: 코어 맨 앞, 아이콘 자료는 모두 실행 파일 앞, 나머지는 order.js 차례
  ok(r.js[0] === 'js/00-core.min.js', `${tag}: 코어가 맨 앞이 아니다`);
  const run = r.js.indexOf('js/01-icons.min.js');
  ok(r.js.every((p, i) => !p.startsWith('icons/') || i < run), `${tag}: 아이콘 자료가 실행 파일 뒤에 있다`);
  const jsIdx = r.js.filter(p => p.startsWith('js/')).map(p => data.order.js.indexOf(p.slice(3).replace('.min.js', '.js')));
  ok(jsIdx.every((v, i) => v >= 0 && (i === 0 || v > jsIdx[i - 1])), `${tag}: JS 차례가 합본 차례가 아니다`);
  // 의존 누락 없음: 고른 부품의 components.json 파일이 모두 든다
  for (const n of names) {
    for (const f of comps[n].css) ok(r.css.includes(`css/${f.slice(0, -4)}.min.css`), `${n}: CSS ${f} 가 빠졌다`);
    for (const f of comps[n].js) ok(r.js.includes(`js/${f.slice(0, -3)}.min.js`), `${n}: JS ${f} 가 빠졌다`);
    for (const i of comps[n].icons) ok(r.js.includes(`icons/${i}.min.js`), `${n}: 아이콘 ${i} 가 빠졌다`);
  }
  // 같은 파일이 두 번 들지 않는다
  ok(new Set(r.css).size === r.css.length && new Set(r.js).size === r.js.length, `${tag}: 같은 파일이 두 번 들었다`);
};
const all = Object.keys(comps);
for (const n of all) check([n], resolve([n]));
const sets = [['Button', 'Dialog'], ['DataTable', 'Pagination', 'FilterBar'], ['Combobox', 'Select', 'MultiSelect', 'DateInput'], ['TemplateTable'], ['AppShell', 'SidebarNav', 'TopNav', 'Toast'], all];
for (const s of sets) check(s, resolve(s));
// 부품 여럿 = 부품 하나씩의 합(파일 집합)
const union = new Set(['Button', 'Dialog'].flatMap(n => [...resolve([n]).css, ...resolve([n]).js]));
const both = resolve(['Button', 'Dialog']);
assert.deepEqual(new Set([...both.css, ...both.js]), union, '두 부품의 묶음이 하나씩의 합과 다르다'); rules++;

// 나오는 파일이 모두 dist/parts 에 있다
const every = resolve(all);
for (const p of [...every.css, ...every.js]) await fs.access(path.join(root, data.dir, p)).then(() => rules++, () => assert.fail(`없는 파일: ${data.dir}${p}`));
// dist/parts 의 파일은 모두 크기 표에 있다
const listed = (await fs.readdir(path.join(root, data.dir), { recursive: true })).filter(f => /\.min\.(css|js)$/.test(f));
for (const f of listed) ok(data.size[data.dir + f.split(path.sep).join('/')] > 0, `크기 표에 없다: ${f}`);

// 판 고정 주소: 주소마다 상한 이하, 이어 붙이면 파일 차례 그대로, CSS·JS 를 섞지 않는다(jsDelivr 는 섞으면 400)
const tag = 'v0.1.123';
const big = urls(all, tag);
ok(big.pinned && big.css.length >= 1 && big.js.length >= 2, `부품 전부 묶음이 나뉘지 않았다(CSS ${big.css.length}·JS ${big.js.length}줄)`);
for (const kind of ['css', 'js']) {
  for (const u of big[kind]) ok(u.length <= data.limit && u.startsWith(data.cdn), `${kind} 주소가 상한 ${data.limit} 을 넘는다: ${u.length}`);
  const joined = big[kind].flatMap(u => u.slice(data.cdn.length).split(','));
  assert.deepEqual(joined, every[kind].map(p => `gh/${data.repo}@${tag}/${data.dir}${p}`), `${kind} 주소를 이으면 파일 차례와 다르다`); rules++;
  ok(joined.every(e => e.endsWith(kind === 'css' ? '.css' : '.js')), `${kind} 주소에 다른 종류가 섞였다`);
}
const one = urls(['Button'], tag);
ok(one.css.length === 1 && one.js.length === 1, 'Button 은 두 줄이어야 한다');
ok(one.br.css === btn.css.reduce((n, p) => n + data.size[data.dir + p], 0), 'Button 받는 크기가 파일 크기 합이 아니다');
ok(one.br.css + one.br.js < (data.size[data.full.css] + data.size[data.full.js]) / 5, 'Button 묶음이 전체 압축판의 5분의 1 보다 크다');

// 판이 없으면(개발 사본·file://) 전체 압축판 Pages 주소
for (const t of [undefined, '', '__ARMATURA_VERSION__', 'main', 'v0.1']) {
  const u = urls(['Button'], t);
  ok(!u.pinned && u.css[0] === `${data.pages}dist/armatura.min.css` && u.js[0] === `${data.pages}dist/armatura.min.js`, `판 ${t}: 대신 쓰는 주소가 아니다`);
}
ok(P.html(one).length === 2 && P.html(one)[0].startsWith('<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/') && P.html(one)[1].startsWith('<script src="'), 'html 두 줄 꼴');

// 파이썬과 같은 답: 부품 하나씩 전부 + 여러 묶음, 판 있음·없음
const ICON_CASES = [[['Button'], ['arrow-right']], [['Button', 'Dialog'], ['x', 'arrow-right', 'plus']], [[], ['x']], [['Button'], ['없는아이콘']], [all, names]];
const cases = [...[...all.map(n => [n]), ...sets, ['Button', '없는부품'], []].map(c => [c, []]), ...ICON_CASES];
const py = JSON.parse(execFileSync('python3', ['-c', `
import json, sys
sys.path.insert(0, "scripts")
import parts
data = parts.load()
cases = json.loads(sys.stdin.read())
print(json.dumps([[parts.resolve(c, data, i), parts.urls(c, data, "${tag}", i), parts.urls(c, data, None, i), parts.html(parts.urls(c, data, "${tag}", i))] for c, i in cases], ensure_ascii=False))
`], { cwd: root, input: JSON.stringify(cases), maxBuffer: 1 << 28 }).toString());
cases.forEach(([c, ic], i) => {
  assert.deepEqual([resolve(c, ic), urls(c, tag, ic), urls(c, undefined, ic), plain(P.html(P.urls(c, data, tag, ic)))], py[i], `파이썬과 JS 가 다르다: ${c.join(',')} + 아이콘 ${ic.join(',')}`);
  rules++;
});
// CLI: 모르는 아이콘이면 1 로 끝나고, 더한 아이콘은 파일 목록에 든다
ok(execFileSync('python3', ['scripts/parts.py', 'Button', '--icons', 'arrow-right', '--files'], { cwd: root }).toString().includes('icons/arrow-right.min.js'), 'CLI --icons 가 파일 목록에 없다');
try { execFileSync('python3', ['scripts/parts.py', 'Button', '--icons', '없는아이콘'], { cwd: root, stdio: 'pipe' }); assert.fail('모르는 아이콘인데 0 으로 끝났다'); } catch (e) { ok(e.status === 1, `모르는 아이콘 종료 코드 ${e.status}`); }
console.log(`test-parts 규칙: ${rules}건 통과(부품 ${all.length}개, 묶음 ${sets.length}개, 두 구현 ${cases.length}건 같음)`);

if (process.argv.includes('--rules')) process.exit(0);

// ── 2. 그림 비교 ──
const { launchBrowser } = await import('./browser.mjs');
const { decodePNG } = await import('./png.mjs');
const { compareImages } = await import('./image-check.mjs');
const { settle, settleInit } = await import('./settle.mjs');

const PICK = ['Button', 'Dialog', 'DataTable', 'Tabs', 'Select', 'Combobox', 'Card', 'Alert', 'TextField', 'Menu', 'Accordion', 'Toast', 'SegmentedControl', 'Pagination', 'TemplateForm', 'TemplateSettings'];
const CONDS = [{ id: '1200-light', width: 1200, theme: 'light' }, { id: '1200-dark', width: 1200, theme: 'dark' }, { id: '390-light', width: 390, theme: 'light' }];
const read = rel => fs.readFile(path.join(root, rel), 'utf8');
const virtual = new Map(); // 주소 → 글
virtual.set('/v/full.css', (await read('tokens.css')) + '\n' + (await read('components/bundle.css')));
virtual.set('/v/full.js', await read('components/bundle.js'));
virtual.set('/v/min.css', await read('dist/armatura.min.css'));
virtual.set('/v/min.js', await read('dist/armatura.min.js'));
for (const n of PICK) {
  const r = resolve([n]);
  // jsDelivr combine 처럼 파일을 줄바꿈 하나로 잇는다
  virtual.set(`/v/parts-${n}.css`, (await Promise.all(r.css.map(p => read(data.dir + p)))).join('\n'));
  virtual.set(`/v/parts-${n}.js`, (await Promise.all(r.js.map(p => read(data.dir + p)))).join('\n'));
}
// ④ install.sh 원본 설치. 내려받는 대신 이 저장소에서 복사한다(ARMATURA_SOURCE)
const os = await import('node:os');
for (const n of PICK) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'armatura-install-'));
  execFileSync('sh', [path.join(root, 'install.sh'), 'add', n], { cwd: dir, env: { ...process.env, ARMATURA_SOURCE: root }, stdio: 'pipe' });
  virtual.set(`/v/install-${n}.css`, await fs.readFile(path.join(dir, 'armatura/armatura.css'), 'utf8'));
  virtual.set(`/v/install-${n}.js`, await fs.readFile(path.join(dir, 'armatura/armatura.js'), 'utf8'));
  await fs.rm(dir, { recursive: true, force: true });
}
const harness = (name, variant, theme) => {
  const preview = virtual.get(`/src/${name}`);
  const own = variant === 'parts' || variant === 'install';
  const css = own ? `/v/${variant}-${name}.css` : `/v/${variant}.css`;
  const js = own ? `/v/${variant}-${name}.js` : `/v/${variant}.js`;
  let html = preview.replace(/<html\b([^>]*)>/i, (_, a) => `<html${a.replace(/\sdata-theme\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')} data-theme="${theme}">`);
  return html.replace(/<head\b[^>]*>/i, m => `${m}\n<base href="/components/${name}/"><link rel="icon" href="data:,"><link rel="stylesheet" href="${css}"><style>html{background:var(--cherrie-bg);color:var(--cherrie-text)}</style><script src="${js}"></script>`);
};
// 시연용 조작부(<!-- pv-demo --> … <!-- /pv-demo -->)는 다른 부품을 빌려 쓰는 시연이라 의존에 넣지 않는다(build_dist.py preview_text).
// 그래서 세 그림 모두에서 걷어 내고, 부품 자기 마크업이 같게 그려지는지만 본다
const DEMO = /<!--\s*pv-demo\s*-->[\s\S]*?<!--\s*\/pv-demo\s*-->/g;
for (const n of PICK) virtual.set(`/src/${n}`, (await read(`components/${n}/preview.html`)).replace(DEMO, ''));

const server = http.createServer(async (req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const m = url.match(/^\/h\/([A-Za-z]+)\/(full|min|parts|install)\/(light|dark)$/);
  const type = p => ({ '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json' }[path.extname(p)] || 'application/octet-stream');
  try {
    if (m) { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(harness(m[1], m[2], m[3])); return; }
    if (virtual.has(url)) { res.writeHead(200, { 'Content-Type': type(url) }); res.end(virtual.get(url)); return; }
    const file = path.resolve(root, url.slice(1));
    if (!file.startsWith(root + path.sep)) throw new Error('밖');
    const bytes = await fs.readFile(file);
    res.writeHead(200, { 'Content-Type': type(file) }); res.end(bytes);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await launchBrowser();
const failures = [], results = [];
const JOBS = Number(process.env.JOBS || 2);
try {
  const jobs = PICK.flatMap(n => CONDS.map(c => ({ n, c })));
  const shoot = async (n, c, variant) => {
    const ctx = await browser.newContext({ viewport: { width: c.width, height: 800 }, colorScheme: c.theme, reducedMotion: 'reduce', locale: 'ko-KR', timezoneId: 'Asia/Seoul' });
    await ctx.addInitScript(settleInit);
    // 시각을 고정한다(Calendar·Timestamp 처럼 지금을 읽는 부품이 세 번 찍는 사이에 바뀌지 않게)
    await ctx.addInitScript(() => { const T = Date.UTC(2026, 11, 8, 3, 0, 0); const D = Date; globalThis.Date = class extends D { constructor(...a) { super(...(a.length ? a : [T])); } static now() { return T; } }; });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    const requests = new Set();
    page.on('request', r => requests.add(r)); page.on('requestfinished', r => requests.delete(r)); page.on('requestfailed', r => requests.delete(r));
    await page.goto(`${origin}/h/${n}/${variant}/${c.theme}`, { waitUntil: 'load', timeout: 30000 });
    await page.evaluate(() => document.fonts.ready).catch(() => {});
    await settle(page, requests);
    const icons = await page.evaluate(() => document.querySelectorAll('i.cherrie-icon[data-icon], span.cherrie-icon[data-icon]').length);
    const png = await page.screenshot({ fullPage: true, animations: 'disabled', timeout: 30000 });
    await ctx.close();
    return { png, errors, icons };
  };
  let next = 0;
  await Promise.all(Array.from({ length: JOBS }, async () => {
    while (next < jobs.length) {
      const { n, c } = jobs[next++];
      const base = await shoot(n, c, 'full');
      const baseImg = decodePNG(base.png);
      for (const variant of ['min', 'parts', 'install']) {
        const got = await shoot(n, c, variant);
        const cmp = compareImages(decodePNG(got.png), baseImg);
        const row = { name: n, cond: c.id, variant, diff: cmp.changedPixels, size: cmp.currentSize, base: cmp.previousSize, errors: got.errors, icons: got.icons };
        results.push(row);
        if (cmp.changedPixels || got.errors.length > base.errors.length || got.icons) {
          failures.push(row);
          if (process.env.OUT) {
            await fs.mkdir(process.env.OUT, { recursive: true });
            await fs.writeFile(path.join(process.env.OUT, `${n}-${c.id}-${variant}.png`), got.png);
            await fs.writeFile(path.join(process.env.OUT, `${n}-${c.id}-full.png`), base.png);
          }
        }
      }
    }
  }));

  // ── 3. 더한 아이콘 그리기 ──
  const iconPage = async (icons) => {
    const r = resolve(['Button'], icons);
    const css = (await Promise.all(r.css.map(p => read(data.dir + p)))).join('\n');
    const js = (await Promise.all(r.js.map(p => read(data.dir + p)))).join('\n');
    const ctx = await browser.newContext({ viewport: { width: 390, height: 200 } });
    const page = await ctx.newPage();
    const warns = [];
    page.on('console', m => { if (m.type() === 'warning') warns.push(m.text()); });
    await page.setContent(`<!doctype html><html lang="ko"><head><style>${css}</style><script>${js}</script></head><body>` +
      `<button class="cherrie-btn" type="button"><i class="cherrie-icon" data-icon="plus"></i>더하기</button>` +
      `<button class="cherrie-btn" type="button">다음<i class="cherrie-icon" data-icon="arrow-right"></i></button></body></html>`);
    await page.waitForFunction(() => !document.querySelector('i[data-icon="plus"]'), null, { timeout: 10000 });
    const drawn = await page.evaluate(() => ({ plus: !!document.querySelector('svg[data-icon="plus"]'), arrow: !!document.querySelector('svg[data-icon="arrow-right"]') }));
    await ctx.close();
    return { ...drawn, warns };
  };
  const without = await iconPage([]);
  assert.ok(without.plus && !without.arrow && without.warns.some(w => w.includes('arrow-right') && w.includes('icons/arrow-right.min.js')), `더하지 않은 아이콘: ${JSON.stringify(without)}`);
  const withIcon = await iconPage(['arrow-right']);
  assert.ok(withIcon.plus && withIcon.arrow && !withIcon.warns.length, `더한 아이콘이 그려지지 않았다: ${JSON.stringify(withIcon)}`);
  console.log('test-parts 아이콘: 더하지 않은 arrow-right 는 경고와 함께 빠지고, 더하면 svg 로 그려짐');
} finally {
  await browser.close();
  server.close();
}
for (const f of failures) console.error(`다름: ${f.name} ${f.cond} ${f.variant} — 다른 화소 ${f.diff}, 크기 ${f.size.join('×')}(원본 ${f.base.join('×')}), 남은 아이콘 ${f.icons}, 오류 ${f.errors.join(' | ') || '없음'}`);
assert.equal(failures.length, 0, `그림이 원본과 다르다: ${failures.length}장`);
console.log(`test-parts 그림: 부품 ${PICK.length}개 × ${CONDS.length}조건 × (압축판·부품 묶음·설치 원본) ${results.length}장이 원본과 화소까지 같음`);
