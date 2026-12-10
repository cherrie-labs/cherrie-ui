// Tailwind v4 와 함께 쓸 때의 약속을 실제 빌드로 확인한다(설계 「Tailwind와 함께 쓰기」·「시범 판정 조건」).
//   npm ci --prefix tools/tailwind-check && npm ci --prefix tools/capture   (처음 한 번)
//   node tools/tailwind-check/check.mjs            전부(약속 시험 + preflight 견주기)
//   node tools/tailwind-check/check.mjs --cases    약속 시험만
//   node tools/tailwind-check/check.mjs --preflight  preflight 견주기만
// 결과: out/tailwind-check/ (빌드한 CSS, 그림, preflight-report.json, overlaps.json)
//
// 시험하는 약속
//  토큰   유틸리티(bg-surface · p-space-16 · rounded-md …)가 Cherrie 값을 읽는다
//  섬     data-theme·data-density 를 건 안쪽 상자 안에서도 값이 맞다(@theme inline 의 근거). inline 을 빼면 깨진다
//  (a)    Cherrie 부품 위에 유틸리티를 곁들이면 선택자 무게와 상관없이 유틸리티가 이긴다(hover·focus·disabled 포함)
//  (c)    Cherrie 애니메이션이 도는 동안 유틸리티는 진다. 뒤에 !를 붙이면 이긴다
//  변형   별칭 변형 전부가 단독·group-·peer-·not-·has- 와 함께 작동한다
//  (b)    Tailwind preflight 가 Cherrie 부품 모양을 바꾸는지: 미리보기를 preflight 있을 때와 없을 때로 찍어 견준다
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from '../capture/browser.mjs';
import { decodePNG } from '../capture/png.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const BUILD = path.join(here, '.build');
const OUT = path.join(root, 'out/tailwind-check');
const TW = path.join(here, 'node_modules/.bin/tailwindcss');
const args = new Set(process.argv.slice(2));
const wantCases = args.has('--cases') || !args.has('--preflight');
const wantPreflight = args.has('--preflight') || !args.has('--cases');

const distCss = ['cherrie.css', 'armatura.css'].find(f => existsSync(path.join(root, 'dist', f))) ?? 'armatura.css';

// ── 빌드 ──
const variants = [...(await fs.readFile(path.join(root, 'dist/tailwind.css'), 'utf8')).matchAll(/@custom-variant (\S+) \(&\[([^\]]+)\]\);/g)]
  .map(m => ({ alias: m[1], attr: m[2].replace(/"/g, '') }));
assert.ok(variants.length >= 19, `별칭 변형이 적다: ${variants.length}`);

const entry = ({ preflight = true, tailwindFile = path.join(root, 'dist/tailwind.css'), inline = false } = {}) => [
  '@layer theme, base, cherrie, components, utilities;',
  '@import "tailwindcss/theme.css" layer(theme);',
  preflight ? '@import "tailwindcss/preflight.css" layer(base);' : '',
  `@import "${path.join(root, 'dist', distCss)}";`,
  `@import "${tailwindFile}";`,
  '@import "tailwindcss/utilities.css" layer(utilities) source(none);',
  `@source "${path.join(here, 'pages')}";`,
  inline ? `@source inline("{,group-,peer-,not-,has-}{${variants.map(v => v.alias).join(',')}}:underline");` : ''
].join('\n') + '\n';

// 일반 한 줄 꼴 `@import "tailwindcss";`. 층 순서 선언(decl)을 import 앞에 두는지, 그 사이에 두는지, 아예 빼는지
const oneLine = decl => [
  decl === 'before' ? '@layer theme, base, cherrie, components, utilities;' : '',
  '@import "tailwindcss" source(none);',
  decl === 'between' ? '@layer theme, base, cherrie, components, utilities;' : '',
  `@import "${path.join(root, 'dist', distCss)}";`,
  `@import "${path.join(root, 'dist/tailwind.css')}";`,
  `@source "${path.join(here, 'pages')}";`
].filter(Boolean).join('\n') + '\n';

function build(name, text) {
  const input = path.join(BUILD, `${name}.entry.css`);
  const output = path.join(OUT, `${name}.css`);
  return fs.writeFile(input, text).then(() => execFileSync(TW, ['-i', input, '-o', output], { stdio: 'pipe' })).then(() => output);
}

await fs.mkdir(BUILD, { recursive: true });
await fs.mkdir(OUT, { recursive: true });
// 비교용: @theme inline 에서 inline 을 뺀 파일
const noInlineFile = path.join(BUILD, 'tailwind-no-inline.css');
await fs.writeFile(noInlineFile, (await fs.readFile(path.join(root, 'dist/tailwind.css'), 'utf8')).replace('@theme inline {', '@theme {'));
await build('cases', entry({ inline: true }));
await build('cases-no-inline', entry({ inline: true, tailwindFile: noInlineFile }));
await build('oneline-before', oneLine('before'));
await build('oneline-between', oneLine('between'));
await build('oneline-none', oneLine('none'));
await build('with-preflight', entry());
await build('without-preflight', entry({ preflight: false }));
const builtWith = await fs.readFile(path.join(OUT, 'with-preflight.css'), 'utf8');
const builtWithout = await fs.readFile(path.join(OUT, 'without-preflight.css'), 'utf8');
console.log(`빌드: 층 선언 ${/@layer theme, base, cherrie, components, utilities;/.test(builtWith) ? '있음' : '없음'} · preflight 있음 ${builtWith.length}자 / 없음 ${builtWithout.length}자`);

// ── 정적 서버(저장소 루트) ──
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.md': 'text/plain' };
const server = http.createServer(async (req, res) => {
  const file = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
  try { res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' }).end(await fs.readFile(file)); }
  catch { res.writeHead(404).end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await launchBrowser();

// 두 그림의 다른 화소 수. 크기가 다르면 -1
function pixelDiff(A, B) {
  if (A.width !== B.width || A.height !== B.height) return -1;
  let d = 0;
  for (let i = 0; i < A.data.length; i += 4) if (A.data[i] !== B.data[i] || A.data[i + 1] !== B.data[i + 1] || A.data[i + 2] !== B.data[i + 2]) d++;
  return d;
}
const cs = (page, sel, prop) => page.$eval(sel, (e, p) => getComputedStyle(e)[p], prop);
// 같은 자리에서 값이 무엇이 되는지 잰다(안쪽 상자의 테마·밀도를 물려받도록 부모에 단다)
const probe = (page, sel, prop, value) => page.$eval(sel, (e, [p, v]) => {
  const i = document.createElement('i');
  i.style[p] = v; e.parentElement.appendChild(i);
  const r = getComputedStyle(i)[p]; i.remove(); return r;
}, [prop, value]);

try {
  if (wantCases) {
    const open = async (css, w = 1200) => {
      const page = await browser.newPage({ viewport: { width: w, height: 900 } });
      await page.goto(`${base}/tools/tailwind-check/pages/cases.html`);
      // 링크가 가리키는 파일 이름만 바꾼다
      if (css !== 'cases') {
        await page.route('**/out/tailwind-check/cases.css', route => route.fulfill({ path: path.join(OUT, `${css}.css`), contentType: 'text/css' }));
        await page.reload();
      }
      return page;
    };
    const page = await open('cases');
    const log = [];
    const ok = (name) => log.push(name);

    // 토큰 이름공간
    assert.equal(await cs(page, '#t-color', 'backgroundColor'), await probe(page, '#t-color', 'backgroundColor', 'var(--cherrie-surface-sunken)'));
    assert.equal(await cs(page, '#t-color', 'color'), await probe(page, '#t-color', 'color', 'var(--cherrie-text-2)'));
    assert.equal(await cs(page, '#t-color', 'borderTopColor'), await probe(page, '#t-color', 'borderTopColor', 'var(--cherrie-border-strong)'));
    assert.equal(await cs(page, '#t-space', 'paddingTop'), '16px');
    assert.equal(await cs(page, '#t-space', 'height'), await probe(page, '#t-space', 'height', 'var(--cherrie-control-md)'));
    assert.equal(await cs(page, '#t-space', 'maxWidth'), await probe(page, '#t-space', 'maxWidth', 'var(--cherrie-measure)'));
    assert.equal(await cs(page, '#t-space', 'rowGap'), await probe(page, '#t-space', 'rowGap', 'var(--cherrie-gap-block)'));
    assert.equal(await cs(page, '#t-radius', 'borderTopLeftRadius'), '8px', 'rounded-md 는 Cherrie 의 8px(Tailwind 기본 6px 아님)');
    assert.ok((await cs(page, '#t-radius', 'boxShadow')).includes((await probe(page, '#t-radius', 'boxShadow', 'var(--cherrie-shadow-md)'))), 'shadow-md');
    assert.equal(await cs(page, '#t-text', 'fontSize'), await probe(page, '#t-text', 'fontSize', 'var(--cherrie-type-heading-1-size)'));
    assert.equal(await cs(page, '#t-text', 'fontWeight'), await probe(page, '#t-text', 'fontWeight', 'var(--cherrie-type-heading-1-weight)'));
    assert.match(await cs(page, '#t-text', 'fontFamily'), /IBM Plex Mono/, 'font-mono 는 Cherrie 글꼴');
    assert.equal(await cs(page, '#t-z', 'zIndex'), '310');
    assert.equal(await cs(page, '#t-motion', 'transitionDuration'), '0.25s');
    assert.equal(await cs(page, '#t-motion', 'transitionTimingFunction'), 'cubic-bezier(0.22, 1, 0.36, 1)');
    assert.equal(await cs(page, '#t-motion', 'scale'), '0.98');
    assert.equal(await cs(page, '#t-motion', 'filter'), 'blur(2px)');
    ok('토큰 이름공간 17항');

    // 섬: inline 이어야 안쪽 상자의 값이 유틸리티에 닿는다
    const island = async p => ({
      lightBg: await cs(p, '#i-light', 'backgroundColor'), darkBg: await cs(p, '#i-dark', 'backgroundColor'),
      darkWant: await probe(p, '#i-dark', 'backgroundColor', 'var(--cherrie-surface)'),
      compactPad: await cs(p, '#d-compact', 'paddingTop'), spaciousPad: await cs(p, '#d-spacious', 'paddingTop'),
      compactWant: await probe(p, '#d-compact', 'paddingTop', 'var(--cherrie-pad-box-block)'),
      spaciousWant: await probe(p, '#d-spacious', 'paddingTop', 'var(--cherrie-pad-box-block)'),
      compactH: await cs(p, '#d-compact', 'height'), compactHWant: await probe(p, '#d-compact', 'height', 'var(--cherrie-control-h)')
    });
    const inl = await island(page);
    assert.notEqual(inl.lightBg, inl.darkBg, '어두운 섬의 surface 가 밝은 섬과 같다');
    assert.equal(inl.darkBg, inl.darkWant);
    assert.equal(inl.compactPad, inl.compactWant); assert.equal(inl.spaciousPad, inl.spaciousWant);
    assert.notEqual(inl.compactPad, inl.spaciousPad, '밀도 섬 두 개의 패딩이 같다');
    assert.equal(inl.compactH, inl.compactHWant);
    ok(`섬 따라감(@theme inline): 어두운 섬 ${inl.darkBg}, 촘촘 ${inl.compactPad} · 여유 ${inl.spaciousPad}`);
    const pageNo = await open('cases-no-inline');
    const noi = await island(pageNo);
    assert.equal(noi.darkBg, noi.lightBg, 'inline 이 없는데도 어두운 섬이 맞다면 inline 을 쓰는 근거가 없다');
    assert.equal(noi.compactPad, noi.spaciousPad, 'inline 이 없는데도 밀도 섬이 맞다면 inline 을 쓰는 근거가 없다');
    ok(`섬 안 따라감(@theme 만): 어두운 섬 ${noi.darkBg} = 밝은 섬, 촘촘 ${noi.compactPad} = 여유 ${noi.spaciousPad}`);
    await pageNo.close();

    // (a) 부품 위의 유틸리티
    const danger = await probe(page, '#a-btn', 'backgroundColor', 'var(--cherrie-danger)');
    assert.equal(await cs(page, '#a-btn', 'backgroundColor'), danger);
    assert.notEqual(await cs(page, '#a-btn-plain', 'backgroundColor'), danger, '대조 단추가 이미 danger 색이다');
    assert.equal(await cs(page, '#a-btn', 'borderTopLeftRadius'), '9999px');
    assert.equal(await cs(page, '#a-btn', 'paddingTop'), '4px');
    const plainBase = await cs(page, '#a-btn-plain', 'backgroundColor');
    await page.hover('#a-btn-plain');
    assert.notEqual(await cs(page, '#a-btn-plain', 'backgroundColor'), plainBase, '대조 단추의 hover 가 배경을 안 바꾼다(시험이 아무것도 못 잡는다)');
    await page.hover('#a-btn');
    assert.equal(await cs(page, '#a-btn', 'backgroundColor'), danger, 'hover 일 때 Cherrie 규칙이 유틸리티를 이겼다');
    assert.equal(await cs(page, '#a-btn-off', 'backgroundColor'), danger, ':disabled 일 때 Cherrie 규칙이 유틸리티를 이겼다');
    const inputPlain = await cs(page, '#a-input-plain', 'borderTopColor');
    await page.focus('#a-input-plain');
    const inputPlainFocus = await cs(page, '#a-input-plain', 'borderTopColor');
    await page.focus('#a-input');
    const dangerBorder = await probe(page, '#a-input', 'borderTopColor', 'var(--cherrie-danger)');
    assert.equal(await cs(page, '#a-input', 'borderTopColor'), dangerBorder, 'focus 일 때 Cherrie 규칙이 유틸리티를 이겼다');
    ok(`(a) 유틸리티가 이김: 기본·hover·:disabled·focus (대조 입력 테두리 ${inputPlain} → focus ${inputPlainFocus})`);

    // 일반 한 줄 꼴: 층 순서 선언이 import 앞에 있어야 Cherrie 층이 utilities 앞에 선다
    for (const [name, wins] of [['oneline-before', true], ['oneline-between', false], ['oneline-none', false]]) {
      const p = await open(name);
      const dangerBg = await probe(p, '#a-btn', 'backgroundColor', 'var(--cherrie-danger)');
      const got = (await cs(p, '#a-btn', 'backgroundColor')) === dangerBg;
      const order = (await fs.readFile(path.join(OUT, `${name}.css`), 'utf8')).match(/@layer [a-z, ]+;/g)?.find(x => x.includes('utilities'));
      assert.equal(got, wins, `${name}: 유틸리티가 ${wins ? '이겨야' : '져야(층 순서가 어긋남)'} 한다. 층 선언 ${order}`);
      await p.close();
      ok(`한 줄 꼴 ${name}: 층 ${order} → 유틸리티가 ${got ? '이김' : '짐'}`);
    }

    // (c) 애니메이션 중: 새로 만든 요소의 애니메이션을 처음에 세우고 읽는다
    const anim = await page.evaluate(() => {
      const read = (sel, t) => {
        const el = document.querySelector(sel).cloneNode(true);
        el.removeAttribute('id');
        document.body.append(el);
        const a = el.getAnimations().find(x => x.animationName);
        if (!a) { el.remove(); return null; }
        a.pause(); a.currentTime = t;
        const s = getComputedStyle(el);
        const r = { name: a.animationName, opacity: s.opacity, scale: s.scale };
        try { a.finish(); } catch { /* 끝없는 애니메이션 */ }
        const e = getComputedStyle(el);
        r.afterOpacity = e.opacity; r.afterScale = e.scale; el.remove(); return r;
      };
      return { skeleton: read('#c-skeleton', 0), skeletonImp: read('#c-skeleton-imp', 0), dialog: read('#c-dialog', 0), dialogImp: read('#c-dialog-imp', 0) };
    });
    assert.equal(anim.skeleton.opacity, '1', '도는 동안 opacity-25 가 이겼다(애니메이션이 이겨야 한다)');
    assert.equal(anim.skeletonImp.opacity, '0.25', 'opacity-25! 가 애니메이션을 못 이겼다');
    assert.equal(anim.dialog.opacity, '0', '열리는 중 opacity-50 이 이겼다');
    assert.equal(anim.dialog.scale, '0.96', '열리는 중 scale-small 이 이겼다');
    assert.equal(anim.dialog.afterOpacity, '0.5', '애니메이션이 끝난 뒤에도 opacity-50 이 못 이겼다');
    assert.equal(anim.dialog.afterScale, '0.98');
    assert.equal(anim.dialogImp.opacity, '0.5'); assert.equal(anim.dialogImp.scale, '0.98');
    ok(`(c) 도는 동안 유틸리티가 진다(${anim.skeleton.name} opacity ${anim.skeleton.opacity}, ${anim.dialog.name} opacity ${anim.dialog.opacity}·scale ${anim.dialog.scale}); 끝나면 이긴다(${anim.dialog.afterOpacity}·${anim.dialog.afterScale}); 뒤에 ! 를 붙이면 도는 동안에도 이긴다`);

    // 별칭 변형: 단독·group-·peer-·not-·has-
    const matrix = await page.evaluate(vs => {
      const box = document.querySelector('#variants');
      const attrs = a => a ? ` ${a}` : '';
      const out = [];
      for (const { alias, attr } of vs) {
        const [name, val] = attr.split('=');
        const on = val === undefined ? name : `${name}="${val}"`;
        const w = h => `<div>${h}</div>`;
        box.insertAdjacentHTML('beforeend', `<div data-case="${alias}">` +
          `<div data-k="d1" class="${alias}:underline"${attrs(on)}>d1</div><div data-k="d0" class="${alias}:underline">d0</div>` +
          w(`<div class="group"${attrs(on)}><span data-k="g1" class="group-${alias}:underline">g1</span></div>`) +
          w(`<div class="group"><span data-k="g0" class="group-${alias}:underline">g0</span></div>`) +
          w(`<i class="peer"${attrs(on)}></i><span data-k="p1" class="peer-${alias}:underline">p1</span>`) +
          w(`<i class="peer"></i><span data-k="p0" class="peer-${alias}:underline">p0</span>`) +
          `<div data-k="n0" class="not-${alias}:underline"${attrs(on)}>n0</div><div data-k="n1" class="not-${alias}:underline">n1</div>` +
          w(`<div data-k="h1" class="has-${alias}:underline"><i${attrs(on)}></i></div>`) +
          w(`<div data-k="h0" class="has-${alias}:underline"><i></i></div>`) + '</div>');
        const line = k => { const e = box.querySelector(`[data-case="${alias}"] [data-k="${k}"]`); return e ? getComputedStyle(e).textDecorationLine : 'missing'; };
        out.push(Object.fromEntries([['alias', alias], ...['d1', 'd0', 'g1', 'g0', 'p1', 'p0', 'n1', 'n0', 'h1', 'h0'].map(k => [k, line(k)])]));
      }
      return out;
    }, variants);
    const bad = [];
    for (const m of matrix) {
      for (const k of ['d1', 'g1', 'p1', 'n1', 'h1']) if (m[k] !== 'underline') bad.push(`${m.alias} ${k}=${m[k]} (underline 이어야 함)`);
      for (const k of ['d0', 'g0', 'p0', 'n0', 'h0']) if (m[k] !== 'none') bad.push(`${m.alias} ${k}=${m[k]} (none 이어야 함)`);
    }
    assert.deepEqual(bad, [], `별칭 변형 조합이 어긋났다:\n${bad.join('\n')}`);
    ok(`별칭 변형 ${variants.length}개 × 단독·group-·peer-·not-·has- ${variants.length * 5}조합이 켜짐·꺼짐 모두 맞음`);
    await page.close();
    console.log(log.map(l => `  통과 ${l}`).join('\n'));

    // 정적 견본 한 쪽: cherrie-* 부품 클래스 없이 유틸리티와 별칭 변형만으로 꾸민 열린 메뉴
    const menu = await browser.newPage({ viewport: { width: 1200, height: 800 } });
    await menu.goto(`${base}/tools/tailwind-check/pages/menu-sample.html`);
    const html = await menu.content();
    assert.deepEqual(html.match(/class="[^"]*\bcherrie-[a-z-]+(?=[\s"])/g) || [], [], '견본에 부품 클래스가 들어 있다');
    assert.equal(await cs(menu, '#light-closed', 'display'), 'none', 'data-open 이 없는 메뉴가 보인다');
    assert.notEqual(await cs(menu, '#light-menu', 'display'), 'none');
    const item = (menuId, n) => `#${menuId} > li:nth-child(${n})`;
    assert.equal(await cs(menu, item('light-menu', 2), 'backgroundColor'), await probe(menu, item('light-menu', 2), 'backgroundColor', 'var(--cherrie-surface-hover)'), 'data-highlighted 항목 배경');
    assert.equal(await cs(menu, item('light-menu', 1), 'backgroundColor'), 'rgba(0, 0, 0, 0)', '강조 아닌 항목은 투명');
    assert.equal(await cs(menu, `${item('light-menu', 3)} > span`, 'opacity'), '1', 'group-cherrie-checked: 체크 표시');
    assert.equal(await cs(menu, item('light-menu', 4), 'color'), await probe(menu, item('light-menu', 4), 'color', 'var(--cherrie-text-disabled)'), 'data-disabled 글자색');
    assert.equal(await cs(menu, '#light-trigger', 'backgroundColor'), await probe(menu, '#light-trigger', 'backgroundColor', 'var(--cherrie-surface-pressed)'), 'data-expanded 단추 배경');
    assert.notEqual(await cs(menu, '#light-menu', 'backgroundColor'), await cs(menu, '#dark-menu', 'backgroundColor'), '두 테마의 메뉴 배경이 같다');
    assert.equal((await cs(menu, '#light-menu', 'transformOrigin')).split(' ')[1], '0px', 'cherrie-side-bottom:origin-top');
    assert.equal((await cs(menu, '#dark-menu', 'transformOrigin')).split(' ')[1], await cs(menu, '#dark-menu', 'height'), 'cherrie-side-top:origin-bottom');
    // 상태 속성을 걷으면 모양이 돌아온다
    await menu.evaluate(() => {
      document.querySelector('#light-menu > li:nth-child(2)').removeAttribute('data-highlighted');
      document.querySelector('#light-menu > li:nth-child(3)').removeAttribute('data-checked');
      document.querySelector('#light-trigger').removeAttribute('data-expanded');
    });
    assert.equal(await cs(menu, item('light-menu', 2), 'backgroundColor'), 'rgba(0, 0, 0, 0)');
    assert.equal(await cs(menu, `${item('light-menu', 3)} > span`, 'opacity'), '0');
    assert.equal(await cs(menu, '#light-trigger', 'backgroundColor'), await probe(menu, '#light-trigger', 'backgroundColor', 'var(--cherrie-surface)'));
    await menu.evaluate(() => document.querySelector('#light-menu').removeAttribute('data-open'));
    assert.equal(await cs(menu, '#light-menu', 'display'), 'none', 'data-open 을 걷어도 메뉴가 남는다');
    await menu.reload();
    await menu.screenshot({ path: path.join(OUT, 'menu-sample-1200.png'), fullPage: true });
    await menu.setViewportSize({ width: 390, height: 800 });
    await menu.screenshot({ path: path.join(OUT, 'menu-sample-390.png'), fullPage: true });
    assert.ok(await menu.evaluate(() => document.documentElement.scrollWidth <= innerWidth), '390px 에서 가로로 넘친다');
    await menu.close();
    console.log('  통과 정적 견본 pages/menu-sample.html: 부품 클래스 없이 data-open·data-highlighted·data-checked·data-disabled·data-expanded·data-side 가 작동, 두 테마, 390px 가로 넘침 없음');

    // 이름 겹침: Tailwind 기본 테마와 같은 이름
    const defaults = await fs.readFile(path.join(here, 'node_modules/tailwindcss/theme.css'), 'utf8');
    const defVars = new Map([...defaults.matchAll(/^\s+(--[a-z0-9-]+):\s*([^;]+);/gm)].map(m => [m[1], m[2].trim()]));
    const mine = new Map([...(await fs.readFile(path.join(root, 'dist/tailwind.css'), 'utf8')).matchAll(/^\s+(--[a-z0-9-]+):\s*([^;]+);/gm)].map(m => [m[1], m[2].trim()]));
    const overlaps = [...mine].filter(([k]) => defVars.has(k)).map(([k, v]) => ({ name: k, cherrie: v, tailwind: defVars.get(k) }));
    await fs.writeFile(path.join(OUT, 'overlaps.json'), JSON.stringify(overlaps, null, 2));
    console.log(`겹치는 이름 ${overlaps.length}개: ${overlaps.map(o => o.name).join(' ')}`);
  }

  if (wantPreflight) {
    const only = (process.argv.find(a => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);
    const ALL = ['Button', 'TextField', 'Dialog', 'Card', 'Table', 'Checkbox', 'Select', 'Switch', 'Tabs', 'Menu', 'Link', 'Heading', 'Markdown', 'List', 'Typography', 'CodeBlock', 'Blockquote', 'Avatar', 'DataTable', 'Alert'];
    const COMPONENTS = only.length ? only : ALL;
    const SHOTS = [{ theme: 'light', width: 1200 }, { theme: 'dark', width: 390 }];
    const css = { without: await fs.readFile(path.join(OUT, 'without-preflight.css'), 'utf8'), with: await fs.readFile(path.join(OUT, 'with-preflight.css'), 'utf8') };
    await fs.mkdir(path.join(OUT, 'shots'), { recursive: true });
    const report = [];
    // 그림이 달라졌다고 보는 기준: 쪽 크기가 다르거나, 다른 화소가 같은 CSS 를 두 번 찍었을 때의 흔들림보다 많다
    const visible = r => r.sizeDiffers || r.diffPixels > r.selfDiff;
    const shoot = async (name, shot, cssText) => {
      const context = await browser.newContext({ viewport: { width: shot.width, height: 900 } });
      const page = await context.newPage();
      await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
      await page.route('**/components/bundle.css', r => r.fulfill({ body: cssText, contentType: 'text/css' }));
      await page.route('**/tokens.css', r => r.fulfill({ body: '', contentType: 'text/css' }));
      await page.goto(`${base}/components/${name}/preview.html?theme=${shot.theme}`, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await page.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}' });
      await page.waitForTimeout(150);
      const png = await page.screenshot({ fullPage: true });
      const dom = await page.evaluate(() => {
        const props = Object.keys(getComputedStyle(document.documentElement)).filter(k => !/^\d+$/.test(k));
        const list = [...document.body.querySelectorAll('*')].filter(e => !['SCRIPT', 'STYLE', 'LINK'].includes(e.tagName));
        return list.map(e => {
          const s = getComputedStyle(e);
          return { id: `${e.tagName.toLowerCase()}${e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/)[0] : ''}`, style: Object.fromEntries(props.map(p => [p, s[p]])) };
        });
      });
      await context.close();
      return { png, dom };
    };
    for (const name of COMPONENTS) {
      for (const shot of SHOTS) {
        const a = await shoot(name, shot, css.without), b = await shoot(name, shot, css.with), a2 = await shoot(name, shot, css.without);
        const self = pixelDiff(decodePNG(a.png), decodePNG(a2.png));
        const tag = `${name}-${shot.theme}-${shot.width}`;
        await fs.writeFile(path.join(OUT, 'shots', `${tag}-without.png`), a.png);
        await fs.writeFile(path.join(OUT, 'shots', `${tag}-with.png`), b.png);
        const A = decodePNG(a.png), B = decodePNG(b.png);
        const diff = pixelDiff(A, B);
        const props = new Map();
        if (a.dom.length === b.dom.length) {
          a.dom.forEach((ea, i) => {
            for (const [p, v] of Object.entries(ea.style)) {
              const w = b.dom[i].style[p];
              if (v !== w) {
                const key = `${ea.id} | ${p}`;
                const cur = props.get(key) || { count: 0, from: v, to: w };
                cur.count++; props.set(key, cur);
              }
            }
          });
        }
        report.push({ name, theme: shot.theme, width: shot.width, size: `${A.width}x${A.height} / ${B.width}x${B.height}`, sizeDiffers: A.width !== B.width || A.height !== B.height, domCount: [a.dom.length, b.dom.length],
          diffPixels: diff, selfDiff: self, props: [...props].map(([k, v]) => ({ key: k, ...v })) });
      }
    }
    await fs.writeFile(path.join(OUT, 'preflight-report.json'), JSON.stringify(report, null, 2));
    const changed = report.filter(visible);
    // 원인 분리: 달라진 쪽마다 preflight 규칙을 하나씩 빼고 다시 찍어, 없을 때와의 다른 화소가 얼마나 남는지 본다
    const pre = await fs.readFile(path.join(here, 'node_modules/tailwindcss/preflight.css'), 'utf8');
    const drop = (t, head) => { const r = t.replace(new RegExp(`\\n${head}[^{]*\\{[^}]*\\}`), '\n'); assert.notEqual(r, t, `preflight 에서 ${head} 규칙을 못 찾았다`); return r; };
    const edits = [
      ['(변경 없음: 같은 preflight 를 다시 빌드)', t => t],
      ['html line-height 1.5', t => { const r = t.replace('line-height: 1.5; /* 1 */', ''); assert.notEqual(r, t); return r; }],
      ['* margin·padding·border 초기화', t => { const r = t.replace(/  margin: 0; \/\* 2 \*\/\n  padding: 0; \/\* 2 \*\/\n  border: 0 solid; \/\* 3 \*\/\n/, ''); assert.notEqual(r, t); return r; }],
      ['img·svg display:block · vertical-align:middle', t => drop(t, 'img,\\nsvg')],
      ['button·input·select font·color 물려받기', t => drop(t, 'button,\\ninput')],
      ['hr', t => drop(t, 'hr ')], ['제목 크기·굵기', t => drop(t, 'h1,')], ['a 색·밑줄', t => drop(t, 'a ')],
      ['ol·ul 목록 모양', t => drop(t, 'ol,')], ['table', t => drop(t, 'table ')], ['code·pre 글꼴', t => drop(t, 'code,')]
    ];
    const isolation = [];
    const targets = report.filter(visible).map(r => ({ key: `${r.name} ${r.theme} ${r.width}px`, name: r.name, shot: SHOTS.find(x => x.theme === r.theme && x.width === r.width) }));
    for (const [label, edit] of edits) {
      const file = path.join(BUILD, 'preflight-edited.css');
      await fs.writeFile(file, edit(pre));
      const out = await build('variant', entry({ preflight: false }).replace('@import "tailwindcss/utilities.css"', `@import "${file}" layer(base);\n@import "tailwindcss/utilities.css"`));
      const text = await fs.readFile(out, 'utf8');
      const row = { label };
      for (const t of targets) {
        const a = await shoot(t.name, t.shot, css.without), b = await shoot(t.name, t.shot, text);
        row[t.key] = pixelDiff(decodePNG(a.png), decodePNG(b.png));
      }
      isolation.push(row);
    }
    await fs.writeFile(path.join(OUT, 'preflight-isolation.json'), JSON.stringify({ targets: targets.map(t => t.key), isolation }, null, 2));
    console.log('원인 분리(이 규칙을 뺀 preflight 로 찍었을 때 없을 때와 다른 화소, -1 은 쪽 크기가 다름):');
    console.log('  전체 preflight', targets.map(t => { const r = report.find(x => x.name === t.name && x.theme === t.shot.theme && x.width === t.shot.width); return `${t.key} ${r.sizeDiffers ? -1 : r.diffPixels}`; }).join(' · '));
    for (const row of isolation) console.log(`  빼기 ${row.label}:`, targets.map(t => `${t.key} ${row[t.key]}`).join(' · '));
    console.log(`preflight 견주기: ${report.length}장 중 그림이 달라진 것 ${changed.length}장(같은 CSS 를 두 번 찍어도 나는 흔들림은 뺐다). 계산된 스타일만 다른 것은 preflight-report.json`);
    for (const r of changed) console.log(`  ${r.name} ${r.theme} ${r.width}px 크기 ${r.size} 다른 화소 ${r.diffPixels}(같은 CSS 를 두 번 찍어도 ${r.selfDiff}) 속성 ${r.props.length}개`);
  }
} finally {
  await browser.close();
  server.close();
}
