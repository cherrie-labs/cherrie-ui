// 스타일 입힌 React 부품(src/react, 대응표에서 생성)이 지금 미리보기와 같은 화면·동작인가. 헤드리스 React 의 SSR·StrictMode·제어 값도 본다.
//   npm ci --prefix tools/capture && npm ci --prefix tools/react && npm ci --prefix tools/react/r18   (처음 한 번)
//   node tools/react/test-react.mjs                전부
//   node tools/react/test-react.mjs --quick        React 19 한 판만
//   node tools/react/test-react.mjs --shots <폴더>  캡처를 남긴다
//   node tools/react/test-react.mjs --component Menu  고른 부품만(견주기·SSR)
//   node tools/react/test-react.mjs --only tailwind  한 절만(types · ssr · compare · controlled · edge · vue · tailwind · static)
// 장면(걸음)은 헤드리스 바닐라 시험과 같은 것(tools/headless/scenarios.mjs)을 쓴다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launchBrowser } from '../capture/browser.mjs';
import { harness, SCENARIOS } from '../headless/scenarios.mjs';
import { DATATABLE_NARROW, DATATABLE_NARROW_BEFORE, DATATABLE_CLIENT, DATATABLE_CLIENT_BEFORE, DATATABLE_SERVER, DATATABLE_SERVER_BEFORE, lateServerResponse } from '../headless/scenarios.mjs';
import { build, OUT } from './build.mjs';
import { createServer } from './serve.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const quick = args.includes('--quick');
const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : null;  // ssr | compare | tailwind | vue
const want = k => !only || only === k;
const shotsArg = args.indexOf('--shots');
const shotsDir = shotsArg >= 0 ? args[shotsArg + 1] : null;
if (shotsDir) await fs.mkdir(shotsDir, { recursive: true });

await build();
const srv = createServer();
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${srv.address().port}`;
const browser = await launchBrowser();
const { open, compare } = harness({ browser, base, shotsDir });

/** React 판이 있는 장면(경계 장면 Edge 는 바닐라 마크업만의 것이다) */
const pickArg = args.includes('--component') ? args[args.indexOf('--component') + 1].split(',') : null;  // --component Menu,Dialog
const REACT_SCENARIOS = ['Dialog', 'Drawer', 'Menu', 'Combobox'].filter(n => !pickArg || pickArg.includes(n)).map(n => [n, SCENARIOS[n]]);
// data 묶음(7단계)
REACT_SCENARIOS.push(...['Timestamp', 'Stat', 'MetadataList', 'Timer', 'CodeBlock', 'Chat', 'Composer', 'ChatPanel'].filter(n => !pickArg || pickArg.includes(n)).map(n => [n, SCENARIOS[n]]));

/** 캡처 차이 허용(부품/장면 → 화소 수, 까닭). 따로 띄우면 같은 화소이고 장면을 이어 돌릴 때만 나는 차이만 적는다 */
const SHOT_ALLOW = {};

let failed = false;
const fail = msg => { failed = true; console.log(`  ✗ ${msg}`); };
const pass = msg => console.log(`PASS: ${msg}`);

/** 견주기 결과를 적는다. 캡처는 2 단계 넘게 다른 화소가 0 이어야 한다 */
function report(title, r) {
  const errs = [...r.errors.before.map(e => `옛: ${e}`), ...r.errors.after.map(e => `새: ${e}`)];
  console.log(`\n${title}: 걸음 ${r.steps}개, 동작 차이 ${r.diffs.length}개, 콘솔 오류 ${errs.length}개`);
  let ok = true;
  for (const d of r.diffs) {
    ok = false;
    console.log(`  ✗ ${d.step}. ${d.label}`);
    for (const k of Object.keys(d.before)) {
      if (JSON.stringify(d.before[k]) !== JSON.stringify(d.after[k])) console.log(`      ${k}: 옛 ${JSON.stringify(d.before[k])}\n      ${' '.repeat(k.length)}  새 ${JSON.stringify(d.after[k])}`);
    }
  }
  for (const d of r.intended) console.log(`  의도한 차이 ${d.step}. ${d.label} — ${d.key}`);
  for (const s of r.shots) {
    console.log(`  캡처 「${s.label}」: 다른 화소 ${s.changedPixels} (${s.percent}%), 그 가운데 2 단계 넘게 다른 화소 ${s.visible}`);
    const allow = SHOT_ALLOW[`${title.split(' — ')[0]}/${s.label}`];
    if (s.visible > 0 && allow && s.visible <= allow.visible) console.log(`    허용: ${allow.why}`);
    else if (s.visible > 0) ok = false;
  }
  errs.forEach(e => { console.log(`  콘솔: ${e}`); ok = false; });
  if (!ok) failed = true;
  return ok;
}

/** 캡처만 하는 장면: 장면의 shot 걸음까지 그대로 따라가되 캡처를 찍는 걸음만 남긴다(390px 어두운 테마) */
const shotOnly = scenario => scenario.map(([label, act, o = {}]) => [label, act, { ...o }]);
/** 좁은 폭(390px)에서는 표 머리·체크 칸·쪽당 개수가 목록 모양 뒤로 숨는다. 두 쪽 모두 누르기·고르기를 요소에 직접 보낸다(같은 걸음을 두 쪽에 똑같이) */
const direct = scenario => scenario.map(([label, act, o = {}]) => [label, p => act(new Proxy(p, {
  get(t, k) {
    // 마우스로 누르면 단추가 초점을 받는다. 그것까지 흉내 낸다(메뉴가 닫히며 초점을 돌려줄 자리가 같게)
    if (k === 'click') return sel => t.evaluate(s => { const el = /** @type {HTMLElement} */ (document.querySelector(s)); el.focus({ preventScroll: true }); el.click(); }, sel);
    if (k === 'selectOption') return (sel, v) => t.evaluate(([s, val]) => {
      const el = /** @type {HTMLSelectElement} */ (document.querySelector(s));
      el.value = val;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    }, [sel, v]);
    const v = Reflect.get(t, k);
    return typeof v === 'function' ? v.bind(t) : v;
  }
})), { ...o }]);

try {
  /* 0. 타입: 생성한 index.d.ts 와 헤드리스 연결 층 d.ts 로 짠 코드(types-check.tsx)가 tsc 를 지나고, 반례(types-neg.tsx 의 @ts-expect-error)가 모두 오류다 */
  if (want('types')) {
    try {
      execFileSync(path.join(here, 'node_modules/.bin/tsc'), ['-p', path.join(here, 'tsconfig.json')], { stdio: 'pipe' });
      pass('타입 — 스타일 입힌 부품과 헤드리스 React 연결 층의 .d.ts 로 짠 코드가 tsc(strict)를 지나고, 반례(types-neg.tsx)는 모두 막힌다');
    } catch (e) { fail(`tsc: ${String(e.stdout || e.message).trim()}`); }
  }

  /* 1. SSR: renderToString 이 오류 없이 첫 화면을 낸다 */
  for (const v of !want('ssr') ? [] : quick ? ['19'] : ['19', '18']) {
    const mod = await import(pathToFileURL(path.join(OUT, v === '18' ? 'ssr-18.mjs' : 'ssr.mjs')).href);
    const errors = [];
    const orig = console.error;
    console.error = (...a) => errors.push(a.join(' '));
    try {
      for (const [name] of REACT_SCENARIOS) {
        const html = mod.render(name);
        const strictHtml = mod.render(name, true);
        assert.ok(html.length > 1000, `${name} 서버 그리기가 비었다`);
        assert.equal(strictHtml, html, `${name}: StrictMode 서버 그리기가 다르다`);
        if (name === 'Dialog') {
          assert.match(html, /<dialog[^>]*class="cherrie-overlay"/);
          assert.match(html, /aria-haspopup="dialog"/);
          assert.doesNotMatch(html, /<dialog[^>]* open/, '닫힌 대화상자');
        }
        if (name === 'Menu') {
          assert.match(html, /role="menu" popover="auto"/);
          assert.match(html, /aria-expanded="false"/);
        }
        if (name === 'Combobox') {
          assert.match(html, /role="combobox"/);
          assert.match(html, /class="cherrie-listbox"[^>]*role="listbox"|role="listbox"[^>]*class="cherrie-listbox"/);
          assert.match(html, /aria-label="목록 열기"/);
        }
      }
      // 경계: 섬마다 idPrefix 로 id 가 갈린다. 틀(Control) 없이 입력 칸만 두어도 숨은 칸이 하나 생긴다(generate.fallback). 생성 부위는 내보내지 않는다
      const e = mod.edge();
      const ids = html => [...html.matchAll(/(?:\sid|popovertarget|popoverTarget|aria-controls)="([^"]+)"/g)].map(m => m[1]);
      const shared = ids(e.islandA).filter(x => ids(e.islandB).includes(x));
      assert.ok(ids(e.islandA).length > 0 && shared.length === 0, `섬 둘의 id 가 겹친다(${shared})`);
      assert.equal((e.noControl.match(/type="hidden"/g) || []).length, 1, 'Control 없이 name 만 준 콤보박스에 숨은 칸이 하나');
      assert.equal((e.withControl.match(/type="hidden"/g) || []).length, 1, 'Control 이 있으면 숨은 칸이 하나(입력 칸 옆에 또 만들지 않는다)');
      assert.equal((e.noControl.match(/aria-label="목록 열기"/g) || []).length, 1, 'Control 없이도 열기 단추가 하나');
      assert.equal((e.withControl.match(/role="listbox"/g) || []).length, 1, '목록 상자가 하나');
      assert.deepEqual(e.exported, [], '생성 부위(Listbox·HiddenInput·Clear·Trigger·Live)는 공개 부위가 아니다');
    } finally { console.error = orig; }
    assert.deepEqual(errors, [], `React ${v} 서버 그리기 경고`);
    pass(`SSR(React ${mod.version}) — 네 쪽이 renderToString 에서 오류·경고 없이 첫 화면(닫힌 대화상자, popover 메뉴, combobox 역할)을 내고, 섬마다 id 가 갈리고, 생성 부위가 틀 없이도 한 번만 생긴다`);
  }

  /* 2. 미리보기와 견주기: React 19 1200px 밝은 테마(캡처 포함) */
  const variants = quick
    ? [{ tag: '', q: '' }]
    : [{ tag: '', q: '' }, { tag: '-18', q: '?react=18' }, { tag: '-strict', q: '?strict' }, { tag: '-ssr', q: '?ssr' }];
  const titles = { '': 'React 19', '-18': 'React 18', '-strict': 'React 19 StrictMode', '-ssr': 'React 19 SSR 수화' };
  for (const v of want('compare') ? variants : []) {
    for (const [component, scenario] of REACT_SCENARIOS) {
      const r = await compare(component, scenario, { after: `/components/${component}/react.html${v.q}`, ready: 'html[data-react-ready]', tag: v.tag });
      report(`${component} — ${titles[v.tag]}`, r);
    }
  }

  /* 2-1. 7단계 DataTable: 앱이 코어의 뷰대로 행을 그린다. 미리보기의 절(클라이언트 모드·서버 모드·390px 틀)마다 ?example 로 그 절만 남겨 견준다(서버 그리기·수화 포함) */
  const dtWanted = !pickArg || pickArg.includes('DataTable');
  const DT_SETS = [
    ['클라이언트 모드', DATATABLE_CLIENT, DATATABLE_CLIENT_BEFORE],
    ['서버 모드', DATATABLE_SERVER, DATATABLE_SERVER_BEFORE],
    ['390px 틀', DATATABLE_NARROW, DATATABLE_NARROW_BEFORE]
  ];
  const dtAfter = (example, q) => `/components/DataTable/react.html?example=${encodeURIComponent(example)}${q ? `&${q.slice(1)}` : ''}`;
  for (const v of want('compare') && dtWanted ? variants : []) {
    for (const [example, scenario, before] of DT_SETS) {
      const r = await compare('DataTable', scenario, { before, after: dtAfter(example, v.q), ready: 'html[data-react-ready]', tag: `-${example.replace(/\s+/g, '')}${v.tag}` });
      report(`DataTable(${example}) — ${titles[v.tag]}`, r);
    }
  }
  for (const [example, scenario, before] of want('compare') && dtWanted ? DT_SETS : []) {
    const r = await compare('DataTable', example === '390px 틀' ? shotOnly(scenario) : direct(scenario), { before, after: dtAfter(example, ''), ready: 'html[data-react-ready]', width: 390, height: 844, theme: 'dark', tag: `-${example.replace(/\s+/g, '')}-390-dark` });
    report(`DataTable(${example}) — 390px 어두운 테마`, r);
  }

  // 서버 모드의 늦게 온 옛 응답: 앱이 요청 id 를 돌려주면 표와 앱의 행 자료가 마지막 요청의 것만 받는다(옛 스크립트에 없는 짝짓기라 직접 본다)
  for (const [v, q] of want('compare') && dtWanted ? (quick ? [['19', '']] : [['19', ''], ['18', '?react=18']]) : []) {
    const { page, errors } = await open(dtAfter('서버 모드', q), { ready: 'html[data-react-ready]' });
    const late = await lateServerResponse(page);
    await page.close();
    const ok = late.rows.length > 0 && late.rows.every(t => t.includes(late.want)) && late.busy === null && !errors.length;
    if (ok) console.log(`PASS: DataTable 늦게 온 옛 응답을 버린다(React ${v})`);
    else fail(`DataTable 늦게 온 옛 응답(React ${v}): ${JSON.stringify(late)} ${errors.join(' ')}`);
  }

  /* 3. 390px 어두운 테마 캡처 */
  for (const [component, scenario] of want('compare') ? REACT_SCENARIOS : []) {
    const r = await compare(component, shotOnly(scenario), { after: `/components/${component}/react.html`, ready: 'html[data-react-ready]', width: 390, height: 844, theme: 'dark', tag: '-390-dark' });
    report(`${component} — 390px 어두운 테마`, r);
  }

  /* 5. 제어·비제어 값, 여러 루트(공유 저장소 경계), StrictMode. React 19·18 */
  for (const [v, q] of want('controlled') ? (quick ? [['19', '']] : [['19', ''], ['19 StrictMode', '?strict'], ['18', '?react=18'], ['18 StrictMode', '?react=18&strict']]) : []) {
    const { page, errors } = await open(`/tools/react/controlled.html${q}`, { ready: 'html[data-react-ready]' });
    const results = [];
    const check = (ok, msg) => { results.push(ok); if (!ok) fail(`제어 값(React ${v}): ${msg}`); };
    const state = () => page.evaluate(() => ({
      acc: document.getElementById('acc-dlg').open, rej: document.getElementById('rej-dlg').open, def: document.getElementById('def-dlg').open,
      accOut: document.getElementById('acc-state').textContent,
      valAcc: document.getElementById('val-acc').value, valAccOut: document.getElementById('val-acc-state').textContent,
      valRej: document.getElementById('val-rej').value, log: window.T.log.slice()
    }));
    // 이 쪽에는 CSS 움직임이 없어 닫기는 효과 실행기의 대비 시간(600ms) 뒤에 끝난다
    const tick = () => page.waitForTimeout(80);

    let s = await state();
    check(s.def === true, 'defaultOpen 은 처음부터 연다');
    check(s.valAcc === '대한민국' && s.valRej === '대한민국', `제어 value="kr" 이 입력 칸 글자로 나온다(${s.valAcc}, ${s.valRej})`);
    await page.click('#def-close'); await page.waitForTimeout(750);
    s = await state();
    check(s.def === false && s.log.includes('default:false'), '비제어는 스스로 닫고 onOpenChange(false) 를 알린다');

    await page.click('#acc-open'); await tick();
    s = await state();
    check(s.acc === true && s.accOut === 'true' && s.log.includes('accept:true'), '받아들이는 부모: 연 단추 → onOpenChange(true) → 열림');
    await page.click('#acc-close'); await page.waitForTimeout(750);
    s = await state();
    check(s.acc === false && s.accOut === 'false', '받아들이는 부모: 닫기 단추 → 닫힘');
    await page.evaluate(() => window.T.setAccept(true)); await tick();
    s = await state();
    check(s.acc === true, '부모가 open 을 true 로 바꾸면 열린다');
    await page.evaluate(() => window.T.setAccept(false)); await page.waitForTimeout(750);
    s = await state();
    check(s.acc === false, '부모가 open 을 false 로 바꾸면 닫힌다');

    await page.click('#rej-open'); await page.waitForTimeout(750);
    s = await state();
    check(s.rej === false && s.log.includes('reject:true'), `거부하는 부모: onOpenChange(true) 는 오지만 열림이 되돌려진다(open ${s.rej})`);

    await page.evaluate(() => window.T.setValue('jp')); await tick();
    s = await state();
    check(s.valAcc === '일본', `부모가 value 를 jp 로 바꾸면 칸이 따른다(${s.valAcc})`);
    // 글자를 지우면 고른 값이 풀리므로(거부하는 부모는 그것도 되돌린다) 화살표로 고른다: 열면 고른 값 강조 → ↓ 로 다음 행
    for (const [id, steps] of [['val-acc', 1], ['val-rej', 2]]) {
      await page.focus(`#${id}`);
      await page.keyboard.press('ArrowDown');
      for (let i = 0; i < steps; i++) await page.keyboard.press('ArrowDown');
      await page.keyboard.press('Enter');
      await tick();
    }
    s = await state();
    check(s.valAcc === '미국' && s.valAccOut === 'us', `받아들이는 부모: 고르면 onValueChange(us) → 미국(${s.valAcc}, ${s.valAccOut})`);
    check(s.valRej === '대한민국' && s.log.includes('val-rej:us'), `거부하는 부모: onValueChange(us) 는 오지만 kr 로 되돌아간다(${s.valRej})`);

    // 7단계 DataTable: 사용자 조작은 요청(on<값>Change)만, 받아들이는 부모는 따르고 거부하는 부모는 그대로. 코드로 바꾼 값은 따르고, 같은 내용의 배열 되울림은 다시 알리지 않는다
    const dt = id => page.evaluate(i => {
      const q = s => document.querySelector(s);
      const all = /** @type {HTMLInputElement} */ (q(`#${i}-all`));
      return {
        state: q(`#${i}-state`).textContent, sort: q(`#${i}-head`).getAttribute('aria-sort'), q: /** @type {HTMLInputElement} */ (q(`#${i}-q`)).value,
        size: /** @type {HTMLSelectElement} */ (q(`#${i}-size`)).value, all: `${all.checked}${all.indeterminate}`,
        checked: [...document.querySelectorAll(`#${i} tbody tr`)].filter(tr => /** @type {HTMLInputElement} */ (tr.querySelector('input')).checked).map(tr => tr.getAttribute('data-key')).join(',')
      };
    }, id);
    const logOf = async pre => (await page.evaluate(() => window.T.log.slice())).filter(l => l.startsWith(pre));
    let d = await dt('dt-acc');
    check(d.state === '1/a,b' && d.sort === 'none', `DataTable 처음: 1쪽 a,b(${d.state})`);
    for (const id of ['dt-acc', 'dt-rej']) {
      await page.click(`#${id}-sort`); await tick();
      await page.click(`#${id} tbody tr[data-key="a"] input`); await tick();
      await page.fill(`#${id}-q`, '보'); await page.press(`#${id}-q`, 'Enter'); await tick();
    }
    d = await dt('dt-acc');
    check(d.sort === 'ascending' && d.checked === '' && d.state === '1/b' && d.q === '보', `받아들이는 부모: 정렬·검색을 따른다(${JSON.stringify(d)})`);
    const r = await dt('dt-rej');
    check(r.sort === 'none' && r.checked === '' && r.state === '1/a,b' && r.q === '보', `거부하는 부모: 정렬·고르기·검색이 그대로(칸 글자만 남는다)(${JSON.stringify(r)})`);
    const rl = await logOf('dt-rej:');
    check(['dt-rej:sort:"name"', 'dt-rej:selected:["a"]', 'dt-rej:search:"보"'].every(x => rl.includes(x)), `거부하는 부모도 요청은 받는다(${rl})`);
    const al = await logOf('dt-acc:selected');
    check(al.includes('dt-acc:selected:["a"]'), `받아들이는 부모: 고르기 요청(${al})`);
    // 코드로 바꾼다: 검색 지우기·쪽당 5·고른 행 둘·내림차순
    await page.evaluate(() => { const t = window.T['dt-acc']; t.setSearch(''); t.setPageSize(5); t.setSelected(['a', 'c']); t.setSort('-name'); }); await tick();
    d = await dt('dt-acc');
    check(d.q === '' && d.size === '5' && d.sort === 'descending' && d.state === '1/b,e,d,c,a', `코드로 바꾼 값: 검색·쪽당 개수·정렬(${JSON.stringify(d)})`);
    check(d.checked.split(',').sort().join(',') === 'a,c' && d.all === 'falsetrue', `코드로 고른 행: 체크와 전체 칸 일부(${JSON.stringify(d)})`);
    const before = (await logOf('dt-acc:')).length;
    const n0 = await page.evaluate(() => window.T['dt-acc'].renders());
    await page.evaluate(() => window.T['dt-acc'].setSelected(['a', 'c'])); await tick();
    const n1 = await page.evaluate(() => window.T['dt-acc'].renders());
    check((await logOf('dt-acc:')).length === before, '같은 내용의 배열을 다시 내려도 onSelectedChange 를 부르지 않는다(되울림 없음)');
    check(n1 - n0 <= 2, `같은 내용의 배열 되울림은 한 번만 다시 그린다(${n1 - n0})`);
    // 거부하는 부모: 쪽당 개수·쪽 넘김도 요청만
    await page.selectOption('#dt-rej-size', '5'); await tick();
    await page.click('#dt-rej-next'); await tick();
    const r2 = await dt('dt-rej');
    check(r2.size === '2' && r2.state.startsWith('1/'), `거부하는 부모: 쪽당 개수·쪽이 그대로(${JSON.stringify(r2)})`);
    const rl2 = await logOf('dt-rej:');
    check(rl2.includes('dt-rej:pageSize:5') && rl2.includes('dt-rej:page:2'), `거부하는 부모: 쪽당 개수·쪽 요청(${rl2})`);

    // 처음 값(default<값>)은 사용자 조작이 아니다: 서버 모드 표가 sort·search·page 사건과 알림을 내지 않고 2쪽을 지킨다
    const def = await page.evaluate(() => ({
      state: document.getElementById('dt-def-state').textContent, live: document.getElementById('dt-def-live').textContent,
      log: window.T.log.filter(l => l.startsWith('dt-def:'))
    }));
    check(def.log.length === 0, `처음 값은 서버 모드 sort·search·page 사건을 내지 않는다(${def.log})`);
    check(def.live === '', `처음 값은 알리지 않는다(${def.live})`);
    check(def.state === '2/c,d', `defaultPage=2 를 지킨다(${def.state})`);

    // 여러 루트: 첫 루트의 서랍 A·B 는 쌓이고, 둘째 루트의 서랍 A 는 따로 첫 단이다
    await page.click('#r1-a-open'); await page.waitForTimeout(400);
    await page.click('#r1-b-open'); await page.waitForTimeout(400);
    const lv = await page.evaluate(() => ['r1-a', 'r1-b'].map(id => document.getElementById(id).getAttribute('data-level')));
    check(lv[1] === '2', `같은 CherrieRoot 의 서랍은 쌓인다(단 ${lv})`);
    await page.evaluate(() => window.T.r2B.open()); await page.waitForTimeout(400);
    const lv2 = await page.evaluate(() => document.getElementById('r2-b').getAttribute('data-level'));
    check(lv2 === null || lv2 === '1', `다른 CherrieRoot 의 서랍은 따로 첫 단이다(단 ${lv2})`);

    errors.forEach(e => fail(`제어 값(React ${v}) 콘솔: ${e}`));
    await page.close();
    console.log(`${results.every(Boolean) && !errors.length ? 'PASS' : 'FAIL'}: 제어·비제어 값과 여러 루트(React ${v}) — 확인 ${results.length}개`);
  }

  /* 5-1. 경계 장면(반대 검토의 재현). 제어 값은 요청-승인: 사용자 조작은 on<값>Change 만 내고 부모가 값을 바꾸기 전에는 효과가 없다 */
  for (const [v, q] of want('edge') ? (quick ? [['19', '']] : [['19', ''], ['18', '?react=18']]) : []) {
    const { page, errors } = await open(`/tools/react/edge.html${q}`, { ready: 'html[data-react-ready]' });
    const results = [];
    const check = (ok, msg) => { results.push(ok); if (!ok) fail(`경계(React ${v}): ${msg}`); };
    const T = () => page.evaluate(() => ({ log: window.T.log.splice(0), seen: JSON.parse(JSON.stringify(window.T.seen)) }));
    const el = (id, f) => page.evaluate(([i, src]) => { const e = document.getElementById(i); return e ? new Function('e', `return (${src})(e)`)(e) : null; }, [id, String(f)]);
    const w = ms => page.waitForTimeout(ms);
    // 누르지 못하면(모달에 가림) 확인 실패로 적고 다음으로 간다
    const tap = sel => page.click(sel, { timeout: 1000 }).catch(() => check(false, `${sel} 을 누를 수 없다`));
    await w(300);
    let t = await T();
    check(!t.log.some(l => /Maximum update depth|UNCAUGHT/.test(l)), `value={null}·숫자에 무한 갱신이 없다(${t.log.filter(l => /UNCAUGHT|CE/.test(l)).join(' | ')})`);
    check(await el('null-in', e => e.value) === '', 'value={null} 은 값 없음(빈 칸)');
    check(await el('num-in', e => e.value) === 'One', `value={1} 은 "1" 과 같은 값(One)(${await el('num-in', e => e.value)})`);
    check(!t.log.some(l => /^(null|num):/.test(l)), `처음 맞추기는 onValueChange 를 부르지 않는다(${t.log.filter(l => /^(null|num):/.test(l))})`);

    // 거부: 닫기를 눌러도 닫는 효과(움직임·close)가 없다. 요청만 한 번
    await tap('#refuse-close'); await w(800);
    t = await T();
    check(JSON.stringify(t.log.filter(l => l.startsWith('refuse'))) === '["refuse:false"]', `거부하는 부모(open): 닫기 → onOpenChange(false) 한 번, onClose 없음(${t.log})`);
    check(await el('refuse-dlg', e => e.open) === true && !t.seen['refuse-dlg'].some(x => x !== 'open'), `거부하는 부모(open): 닫히는 중·닫힘이 한 번도 보이지 않는다(${t.seen['refuse-dlg']})`);
    await page.evaluate(() => window.T.hideRefuse()); await w(100);
    await tap('#reject-open'); await w(800);
    t = await T();
    check(JSON.stringify(t.log.filter(l => l.startsWith('reject'))) === '["reject:true"]', `거부하는 부모(닫힘): 열기 → onOpenChange(true) 한 번, onOpen 없음(${t.log})`);
    check(t.seen['reject-dlg'].every(x => x === '-'), `거부하는 부모(닫힘): 열림이 한 번도 보이지 않는다(${t.seen['reject-dlg']})`);

    // 되울림: 부모가 바꾼 값은 onOpenChange 로 돌아오지 않는다
    await page.evaluate(() => window.T.setEcho(true)); await w(150);
    await page.evaluate(() => window.T.setEcho(false)); await w(800);
    t = await T();
    check(!t.log.some(l => /^echo:(true|false)$/.test(l)), `부모가 바꾼 open 은 되울리지 않는다(${t.log})`);
    check(t.log.includes('echo:onOpen'), '부모가 연 것은 열기 효과를 실행한다(onOpen)');
    // 요청-승인 순서: 요청 → (부모가 받아들임) → 열림
    await tap('#echo-open'); await w(150);
    t = await T();
    check(JSON.stringify(t.log) === '["echo:true","echo:onOpen"]', `받아들이는 부모: 요청 다음에 열린다(${t.log})`);
    await tap('#echo-close'); await w(800);
    t = await T();
    check(JSON.stringify(t.log) === '["echo:false"]' && await el('echo-dlg', e => e.open) === false, `받아들이는 부모: 닫기 요청 한 번, 닫힘(${t.log})`);

    // 조건부 뿌리: 뿌리가 없을 때 연 단추 → 요청 → 부모가 뿌리를 그리면 열린다. 닫으면 뿌리가 사라지고 다시 열 수 있다
    for (const round of [1, 2]) {
      await tap('#cond-open'); await w(200);
      check(await el('cond-dlg', e => e.open) === true, `조건부 뿌리 ${round}번째: 열기 요청을 부모가 받아 뿌리를 그리면 열린다`);
      await tap('#cond-close'); await w(800);
      check(await el('cond-dlg', e => e.open) === null, `조건부 뿌리 ${round}번째: 닫으면 뿌리가 사라진다`);
    }
    t = await T();
    check(JSON.stringify(t.log.filter(l => l.startsWith('cond'))) === '["cond:true","cond:false","cond:true","cond:false"]', `조건부 뿌리: 요청 순서(${t.log})`);
    // Suspense 뒤의 뿌리(비제어): 뿌리가 오기 전에 열면 뿌리가 붙을 때 열린다
    await tap('#lazy-open'); await w(100);
    await page.evaluate(() => window.T.resolveLazy()); await w(300);
    check(await el('lazy-dlg', e => e.open) === true, 'Suspense 뒤의 뿌리: 붙기 전에 연 것이 붙을 때 열린다');
    await tap('#lazy-close'); await w(800);
    check(await el('lazy-dlg', e => e.open) === false, 'Suspense 뒤의 뿌리: 닫힌다');

    // 작성자 ARIA 가 원천: aria-checked 를 앱이 쥔다. 역할을 안 준 항목은 menuitem
    check(await el('cm-plain', e => e.getAttribute('role')) === 'menuitem' && await el('pm-a', e => e.getAttribute('role')) === 'menuitem', 'Menu.Item 의 기본 역할은 menuitem(스타일·헤드리스)');
    await page.evaluate(() => window.T.setGrid(false)); await w(100);
    check(await el('cm-grid', e => e.getAttribute('aria-checked')) === 'false', `앱이 aria-checked 를 false 로 바꾸면 따른다(${await el('cm-grid', e => e.getAttribute('aria-checked'))})`);
    await tap('#cm-root'); await w(150); await tap('#cm-grid'); await w(150);
    t = await T();
    check(t.log.includes('menu:grid:true') && await el('cm-grid', e => e.getAttribute('aria-checked')) === 'true', `고르면 onSelect(checked true) → 앱 상태 → aria-checked true(${t.log})`);

    // 작성자 onCancel 의 preventDefault 를 존중한다
    await page.evaluate(() => window.T.blk.open()); await w(200);
    await page.focus('#blk-in'); await page.keyboard.press('Escape'); await w(800);
    t = await T();
    check(await el('blk-dlg', e => e.open) === true && t.log.includes('blk:prevented') && !t.log.includes('blk:false'), `작성자가 cancel 을 막으면 닫지 않는다(${t.log})`);
    await page.evaluate(() => window.T.blk.close()); await w(800);

    // 제목이 aria-labelledby 로 저절로 이어진다
    const tl = await el('tl-dlg', e => [e.getAttribute('aria-labelledby'), e.querySelector('h2') && e.querySelector('h2').id]);
    check(!!tl[0] && tl[0] === tl[1], `Dialog.Title 이 aria-labelledby 로 이어진다(${tl})`);

    // 머리 없이 제목만 둔 둘째 단 서랍: 돌아가기 단추가 상자 맨 앞에
    await tap('#bn-a-open'); await w(400); await tap('#bn-b-open'); await w(400);
    const back = await el('bn-b', e => { const b = e.querySelector('[data-cherrie-part="back"]'); return b && [b.parentElement.tagName, b.getAttribute('aria-label')]; });
    check(!!back, `머리 없는 둘째 단 서랍에 돌아가기 단추(${back})`);
    await page.keyboard.press('Escape'); await w(450); await page.keyboard.press('Escape'); await w(450);

    // as 규칙(디자인만의 부위): 결과 태그가 button 이면 type="button"(작성자가 주면 그것), role 은 as 를 바꿔도 남는다
    check(await el('as-btn', e => e.getAttribute('type')) === 'button', '디자인 부위 as="button" 에 type="button"');
    check(await el('as-btn-sub', e => e.getAttribute('type')) === 'submit', '작성자가 준 type 이 이긴다');
    check(await el('as-role', e => e.tagName + ':' + e.getAttribute('role')) === 'DIV:status', 'as 를 바꿔도 role 이 남는다');

    // 표 감싸개의 넘침 표시(헤드리스 overflow): 처음엔 뒤(end)·아래(bottom), 끝까지 넘기면 앞(start)만. 맨 div 에는 없다(양성 대조)
    const ov = id => el(id, e => ['start', 'end', 'bottom'].filter(k => e.hasAttribute(`data-overflow-${k}`)).join(','));
    check(await ov('wo-wrap') === 'end,bottom', `Table.Wrap: 넘치면 data-overflow-end·bottom(${await ov('wo-wrap')})`);
    // DataTable.Wrap 도 Table.Wrap 과 같은 넘침 명세(대응표 behavior)와 변형(scroll)을 쓴다
    check(await ov('dw-wrap') === 'end,bottom', `DataTable.Wrap: 넘치면 data-overflow-end·bottom(${await ov('dw-wrap')})`);
    check(await el('dw-wrap', e => e.className) === 'cherrie-table-wrap cherrie-table-wrap--scroll', `DataTable.Wrap scroll 변형 클래스(${await el('dw-wrap', e => e.className)})`);
    check(await ov('wo-plain') === '', `동작 없는 맨 감싸개에는 넘침 표시가 없다(${await ov('wo-plain')})`);
    await el('wo-wrap', e => { e.scrollLeft = e.scrollWidth; e.scrollTop = e.scrollHeight; return 0; }); await w(150);
    check(await ov('wo-wrap') === 'start', `Table.Wrap: 끝까지 넘기면 data-overflow-start 만(${await ov('wo-wrap')})`);
    // 자식이 바뀐 뒤: 새 표의 크기도 본다(처음 자식만 보면 새 표가 넓어져도 표시가 없다)
    check(await ov('ws-wrap') === '', `좁은 표에는 넘침 표시가 없다(${await ov('ws-wrap')})`);
    await page.evaluate(() => window.T.wrapSwap()); await w(150);
    await page.evaluate(() => window.T.wrapWiden()); await w(200);
    check(await ov('ws-wrap') === 'end', `갈아 끼운 표가 넓어지면 data-overflow-end(${await ov('ws-wrap')})`);

    // Timer: 뿌리의 data-duration(prop 없음)을 따르고, duration prop 을 바꾸면 따른다
    const txt = id => el(id, e => e.textContent);
    check(await txt('tm-attr-d') === '00:05', `Timer.Root data-duration="5" 를 따른다(${await txt('tm-attr-d')})`);
    check(await txt('tm-prop-d') === '00:10', `duration={10}(${await txt('tm-prop-d')})`);
    await page.evaluate(() => window.T.setDur(20)); await w(100);
    check(await txt('tm-prop-d') === '00:20', `duration prop 을 20 으로 바꾸면 따른다(${await txt('tm-prop-d')})`);
    // 도는 초시계: 2초 동안 다시 그림은 초가 바뀔 때만(째깍은 250ms 마다지만 같은 초 안에서는 상태가 그대로다)
    const r0 = await page.evaluate(() => window.T.renders.tm);
    await w(2000);
    const r1 = await page.evaluate(() => window.T.renders.tm);
    check(r1 - r0 >= 1 && r1 - r0 <= 3, `도는 타이머는 2초에 다시 그림 1~3번(째깍마다면 8번)(${r1 - r0})`);

    t = await T();
    errors.forEach(e => fail(`경계(React ${v}) 콘솔: ${e}`));
    t.log.filter(l => /^(ERR|CE|UNCAUGHT)/.test(l)).forEach(l => fail(`경계(React ${v}): ${l}`));
    await page.close();
    console.log(`${results.every(Boolean) && !errors.length ? 'PASS' : 'FAIL'}: 경계 장면(React ${v}) — 확인 ${results.length}개`);
  }

  /* 6. Vue 증명: Vue 연결 층 + Vue 틀로 만든 Dialog. 미리보기의 눌러 보는 두 예만 옮겼으므로(정적 「열린 모양」 예는 없다) 캡처는 견주지 않고 동작만 견준다 */
  if (want('vue')) {
    const noShots = SCENARIOS.Dialog.map(([label, act, o = {}]) => [label, act, { ...o, shot: false }]);
    const r = await compare('Dialog', noShots, { after: '/components/Dialog/vue.html', ready: 'html[data-react-ready]', tag: '-vue' });
    report('Dialog — Vue 3', r);
    // 템플릿 꼴: 선언하지 않은 속성의 케밥 이름(default-open)과 값 없는 참(defaultOpen), v-model:open
    const { page: vp, errors: verr } = await open('/tools/react/vue-edge.html', { ready: 'html[data-react-ready]' });
    await vp.waitForTimeout(200);
    const vopen = id => vp.evaluate(i => document.getElementById(i).open, id);
    const vchecks = [];
    const vcheck = (ok, msg) => { vchecks.push(msg); if (!ok) fail(`Vue 템플릿: ${msg}`); };
    vcheck(await vopen('v-kebab') === true, '케밥 이름 default-open 으로 처음부터 열린다');
    vcheck(await vopen('v-short') === true, '값 없는 defaultOpen 은 참');
    await vp.evaluate(() => { document.getElementById('v-kebab').close(); document.getElementById('v-short').close(); });
    await vp.waitForTimeout(100);
    await vp.click('#v-model-open', { timeout: 1000 }).catch(() => vcheck(false, '연 단추를 누를 수 없다'));
    await vp.waitForTimeout(150);
    vcheck(await vopen('v-model') === true && await vp.textContent('#v-model-state') === 'true', 'v-model:open — 연 단추 → update:open(true) → 열림');
    await vp.click('#v-model-close', { timeout: 1000 }).catch(() => vcheck(false, '닫기 단추를 누를 수 없다'));
    await vp.waitForTimeout(800);
    vcheck(await vopen('v-model') === false && await vp.textContent('#v-model-state') === 'false', 'v-model:open — 닫기 → false → 닫힘');
    const vlog = await vp.evaluate(() => window.T.log.slice());
    vcheck(JSON.stringify(vlog) === '["model:true","model:false"]', `v-model 알림은 요청마다 한 번(${vlog})`);
    const vov = () => vp.evaluate(() => { const e = document.getElementById('v-wo-wrap'); return e ? ['start', 'end', 'bottom'].filter(k => e.hasAttribute(`data-overflow-${k}`)).join(',') : null; });
    vcheck(await vov() === 'end,bottom', `Table.Wrap(Vue): 넘치면 data-overflow-end·bottom(${await vov()})`);
    await vp.evaluate(() => { const e = document.getElementById('v-wo-wrap'); e.scrollLeft = e.scrollWidth; e.scrollTop = e.scrollHeight; });
    await vp.waitForTimeout(150);
    vcheck(await vov() === 'start', `Table.Wrap(Vue): 끝까지 넘기면 data-overflow-start 만(${await vov()})`);
    verr.forEach(e => fail(`Vue 템플릿 콘솔: ${e}`));
    await vp.close();
    console.log(`Vue 템플릿 꼴: 확인 ${vchecks.length}개 — ${vchecks.join(' / ')}`);
    if (shotsDir) {
      const { page } = await open('/components/Dialog/vue.html', { ready: 'html[data-react-ready]' });
      await page.click('[data-cherrie-open="dlg"]');
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(shotsDir, 'vue-dialog.png') });
      await page.close();
    }
  }

  /* 4. 헤드리스 React + Tailwind 만으로 꾸민 쪽(디자인 CSS 없음, StrictMode). 별칭 변형이 상태 속성을 읽는가 */
  if (want('tailwind')) {
    const { page, errors } = await open('/tools/react/tailwind.html', { ready: 'html[data-react-ready]' });
    const css = sel => page.$eval(sel, (el, ) => { const c = getComputedStyle(el); return { display: c.display, bg: c.backgroundColor }; });
    const raised = await page.evaluate(() => { const d = document.createElement('div'); d.style.background = 'var(--cherrie-surface-raised)'; document.body.append(d); const v = getComputedStyle(d).backgroundColor; d.remove(); return v; });
    const checks = [];
    const check = (ok, msg) => { checks.push(msg); if (!ok) fail(`Tailwind 쪽: ${msg}`); };
    await page.click('#tw-open');
    await page.waitForFunction(() => document.activeElement?.id === 'tw-cancel');
    const root = await css('#tw-dlg');
    check(root.display === 'grid', `열면 cherrie-open:grid 가 걸린다(display ${root.display})`);
    const panel = await page.$eval('#tw-dlg > div', el => getComputedStyle(el).backgroundColor);
    check(panel === raised, `패널 바탕이 토큰 surface-raised(${raised})다(${panel})`);
    check(await page.textContent('#tw-open-state') === '열림', '제어 open 이 부모 상태로 올라간다');
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.getElementById('tw-dlg').open);
    await page.waitForFunction(() => document.activeElement?.id === 'tw-open');
    check(await page.textContent('#tw-open-state') === '닫힘', 'Esc 로 닫히고 초점이 연 단추로 돌아간다');
    await page.click('#tw-menu-btn');
    await page.waitForFunction(() => document.getElementById('tw-menu').matches(':popover-open[data-open]'));
    check((await css('#tw-menu')).display === 'grid', '메뉴를 열면 cherrie-open:grid');
    check(await page.$eval('#tw-menu-btn', el => el.hasAttribute('data-expanded')), '단추에 data-expanded(cherrie-expanded:)');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    const hl = await page.$eval('#tw-menu [data-highlighted]', el => [el.textContent, getComputedStyle(el).backgroundColor]);
    check(hl[0].includes('이름순') && hl[1] !== 'rgba(0, 0, 0, 0)', `↓ 두 번에 「이름순」 강조, cherrie-highlighted: 바탕(${hl[1]})`);
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => document.getElementById('tw-menu-out').textContent);
    check(await page.textContent('#tw-menu-out') === 'name (켜짐)', `라디오를 고르면 onSelect 에 checked(${await page.textContent('#tw-menu-out')})`);
    const marks = await page.$$eval('#tw-menu [role=menuitemradio] span', els => els.map(e => getComputedStyle(e).opacity));
    check(marks[0] === '0' && marks[1] === '1', `라디오 표시가 group-cherrie-checked: 로 옮겨 간다(${marks})`);
    if (shotsDir) {
      await page.click('#tw-open');
      await page.waitForFunction(() => document.activeElement?.id === 'tw-cancel');
      await page.waitForTimeout(300);
      await page.screenshot({ path: path.join(shotsDir, 'tailwind-dialog.png') });
    }
    errors.forEach(e => fail(`Tailwind 쪽 콘솔: ${e}`));
    await page.close();
    console.log(`\nTailwind 쪽: 확인 ${checks.length}개 — ${checks.join(' / ')}`);
  }

  /* 코어 없는 부품(순수 표현 부품): 생성한 React·Vue 부품이 지금 미리보기와 같은 DOM 을 낸다(SSR, test-static.mjs) */
  if (want('static')) {
    try {
      execFileSync(process.execPath, [path.join(here, 'test-static.mjs'), ...(quick ? ['--quick'] : [])], { stdio: 'inherit' });
    } catch { fail('코어 없는 부품의 서버 그리기 견주기(test-static.mjs)'); }
  }

  if (failed) { console.log('\nFAIL'); process.exitCode = 1; }
  else console.log(`\nPASS: React 시험${only ? ` (${only})` : ' 전부'}`);
} finally {
  await browser.close();
  srv.close();
}
