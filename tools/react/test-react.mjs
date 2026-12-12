// 스타일 입힌 React 부품(src/react, 대응표에서 생성)이 지금 미리보기와 같은 화면·동작인가. 헤드리스 React 의 SSR·StrictMode·제어 값도 본다.
//   npm ci --prefix tools/capture && npm ci --prefix tools/react && npm ci --prefix tools/react/r18   (처음 한 번)
//   node tools/react/test-react.mjs                전부
//   node tools/react/test-react.mjs --quick        React 19 한 판만
//   node tools/react/test-react.mjs --shots <폴더>  캡처를 남긴다
//   node tools/react/test-react.mjs --component Menu  고른 부품만(견주기·SSR)
//   node tools/react/test-react.mjs --only tailwind  한 절만(types · ssr · compare · controlled · edge · doc · vue · tailwind · static)
//     compare 는 묶음이다: compare-19 · compare-18 · compare-strict · compare-ssr · compare-390 · ssr-tz · audit · strict-emit · portal · dt-late. 쉼표로 여러 절을 고른다
//   node tools/react/test-react.mjs --skip compare-19  그 절만 뺀 나머지
//   node tools/react/test-react.mjs --shard 1/3  절을 3조각으로 나눈 첫째 조각만(CI 용. 조각의 합이 전체와 같음은 test-shard.mjs 가 본다. 규칙은 shard.mjs)
// 장면(걸음)은 헤드리스 바닐라 시험과 같은 것(tools/headless/scenarios.mjs)을 쓴다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launchBrowser } from '../capture/browser.mjs';
import { harness, SCENARIOS } from '../headless/scenarios.mjs';
import { DATATABLE_NARROW, DATATABLE_NARROW_BEFORE, DATATABLE_CLIENT, DATATABLE_CLIENT_BEFORE, DATATABLE_SERVER, DATATABLE_SERVER_BEFORE, lateServerResponse } from '../headless/scenarios.mjs';
import { INPUT_REACT } from '../headless/input/registry.mjs';
import { auditInput } from './audit-input.mjs';
import { checkEdgeInput } from './edge-input.mjs';
import { checkFilterBarEdge } from './filterbar-edge.mjs';
import { checkDocExamples } from './doc-examples.mjs';
import { build, OUT } from './build.mjs';
import { GROUP, parseShard, unitOf, unitsOfShard } from './shard.mjs';
import { createServer } from './serve.mjs';
import { legacyRoot } from '../headless/legacy.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const quick = args.includes('--quick');
const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : null;  // ssr | compare | tailwind | vue (쉼표로 여럿)
const onlySet = only ? new Set(only.split(',')) : null;
const skipSet = new Set(args.includes('--skip') ? args[args.indexOf('--skip') + 1].split(',') : []);
// --shard k/n: 절을 단위(shard.mjs)로 묶어 n 조각 가운데 k 번째만 돈다(CI 가 시간을 나누려고 쓴다)
const shard = args.includes('--shard') ? parseShard(args[args.indexOf('--shard') + 1]) : null;
const shardUnits = shard ? unitsOfShard(shard) : null;
const want = k => !skipSet.has(k) && !skipSet.has(GROUP[k]) && (!onlySet || onlySet.has(k) || onlySet.has(GROUP[k])) && (!shardUnits || shardUnits.has(unitOf(k)));
const shotsArg = args.indexOf('--shots');
const shotsDir = shotsArg >= 0 ? args[shotsArg + 1] : null;
if (shotsDir) await fs.mkdir(shotsDir, { recursive: true });

await build();
// 견줄 옛 쪽(얼린 기준)을 먼저 마련한다. 태그가 없으면 여기서 멈춘다
await legacyRoot();
const srv = createServer();
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${srv.address().port}`;
const browser = await launchBrowser();
const { open, compare } = harness({ browser, base, shotsDir });

/** React 판이 있는 장면(경계 장면 Edge 는 바닐라 마크업만의 것이다) */
const pickArg = args.includes('--component') ? args[args.indexOf('--component') + 1].split(',') : null;  // --component Menu,Dialog
const REACT_SCENARIOS = ['Dialog', 'Drawer', 'Menu', 'Combobox', 'MultiSelect', 'Select', 'ToggleButton', 'ToggleGroup', 'SegmentedControl'].filter(n => !pickArg || pickArg.includes(n)).map(n => [n, SCENARIOS[n]]);
for (const n of ['ContextMenu', 'CommandPalette']) if (!pickArg || pickArg.includes(n)) REACT_SCENARIOS.push([n, SCENARIOS[n]]);
for (const n of ['List', 'RowList', 'TreeList']) if (!pickArg || pickArg.includes(n)) REACT_SCENARIOS.push([n, SCENARIOS[n]]);
// Toolbar: 더보기 단추의 Menu 는 연결 층이 중첩 부품(명세의 nested)으로 붙인다
if (!pickArg || pickArg.includes('Toolbar')) REACT_SCENARIOS.push(['Toolbar', SCENARIOS.Toolbar]);
// Select 의 바닥 시트(390px 손가락 화면). 쪽은 Select 의 것을 쓴다(이름 끝 Sheet 를 뗀다)
if (!pickArg || pickArg.includes('Select')) REACT_SCENARIOS.push(['SelectSheet', SCENARIOS.SelectSheet]);
// data 묶음(7단계)
REACT_SCENARIOS.push(...['Timestamp', 'Stat', 'MetadataList', 'Timer', 'CodeBlock', 'Chat', 'Composer', 'ChatPanel'].filter(n => !pickArg || pickArg.includes(n)).map(n => [n, SCENARIOS[n]]));
/** 같은 쪽을 다른 보기로 여는 장면 → 그 쪽 폴더(이름 끝 Sheet 를 떼지 않는다: BottomSheet 는 제 쪽이다) */
const VIEW_OF = { SelectSheet: 'Select' };
const pageOf = n => VIEW_OF[n] || n;
// 7단계 묶음 B(float)
for (const n of ['Popover', 'Tooltip', 'Banner', 'InlineConfirm', 'HoverCard', 'Toast', 'CopyButton', 'BottomSheet', 'OverflowList']) if (!pickArg || pickArg.includes(n)) REACT_SCENARIOS.push([n, SCENARIOS[n]]);
// 7단계 묶음 D(탐색·쪽 틀)
for (const n of ['Tabs', 'Accordion', 'Stepper', 'Pagination', 'SidebarNav', 'MobileNav', 'TopNav', 'ScrollArea', 'TableOfContents']) if (!pickArg || pickArg.includes(n)) REACT_SCENARIOS.push([n, SCENARIOS[n]]);
// 입력 부품 묶음(0.2 7단계 input)
for (const n of INPUT_REACT) if (!pickArg || pickArg.includes(n)) REACT_SCENARIOS.push([n, SCENARIOS[n]]);
// 7단계 FilterBar(390px): 「필터 N」 단추, body 로 포털한 바닥 시트, 묶음 옮기기
if (!pickArg || pickArg.includes('FilterBar')) REACT_SCENARIOS.push(['FilterBar', SCENARIOS.FilterBar]);

/** 오늘에 매인 날짜 부품. 시간대 시험(ssr-tz)이 한국 0시 30분 시계로 한 번 더 견준다 */
const DATE_COMPONENTS = ['Calendar', 'DateInput', 'DateRangeInput', 'DateTimeInput'];

/** 캡처 차이 허용(부품/장면 → 화소 수, 까닭). 원인을 확인하기 전에는 아무것도 적지 않는다(눈으로 같아도 허용으로 덮지 않는다) */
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
    if (s.visible > 0 && s.why) console.log(`    의도한 캡처 차이: ${s.why}`);
    else if (s.visible > 0 && allow && s.visible <= allow.visible) console.log(`    허용: ${allow.why}`);
    else if (s.visible > 0) ok = false;
  }
  errs.forEach(e => { console.log(`  콘솔: ${e}`); ok = false; });
  if (!ok) failed = true;
  return ok;
}

/** 캡처만 하는 장면: 장면의 shot 걸음까지 그대로 따라가되 캡처를 찍는 걸음만 남긴다(390px 어두운 테마) */
// 넓은 폭에서만 뜻이 있는 걸음(wideOnly: 좁으면 그 칸이 접혀 옛 쪽도 누를 수 없다)은 뺀다
const shotOnly = scenario => scenario.filter(([, , o = {}]) => !o.wideOnly).map(([label, act, o = {}]) => [label, act, { ...o }]);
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
    // 헤드리스 층을 포함한 JSDoc 전체의 strict 검사(checkJs, 오류 0)는 타입 게이트 tools/types/check-js.mjs 가 맡는다(docs/maintaining.md 「타입 게이트」)
  }

  /* 1. SSR: renderToString 이 오류 없이 첫 화면을 낸다 */
  for (const v of !want('ssr') ? [] : quick ? ['19'] : ['19', '18']) {
    const mod = await import(pathToFileURL(path.join(OUT, v === '18' ? 'ssr-18.mjs' : 'ssr.mjs')).href);
    const errors = [];
    const orig = console.error;
    console.error = (...a) => errors.push(a.join(' '));
    try {
      // 시트 장면(SelectSheet)은 같은 쪽(Select)이라 서버 그리기를 다시 하지 않는다
      for (const [name] of REACT_SCENARIOS.filter(([n]) => !(n in VIEW_OF))) {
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
        // 서버가 그린 트리거에 고른 값의 글자가 있다(수화 전에 빈 칸으로 보이지 않는다). 붙기 전에는 원본의 value·defaultValue 와 항목의 글자로 정한다
        if (name === 'Select') {
          const valueOf = id => (html.match(new RegExp(`<span id="${id}-value"[^>]*>([^<]*)</span>`)) || [])[1];
          const triggerOf = id => (html.match(new RegExp(`<button[^>]*id="${id}-trigger"[^>]*>`)) || [''])[0];
          assert.equal(valueOf('sel-a'), '편집자', 'defaultValue 의 글자가 서버 그리기에 있다');
          assert.equal(valueOf('sel-b'), '선택해 주세요', '값이 빈 첫 항목(안내 글)이 서버 그리기에 있다');
          assert.match(html, /<span id="sel-b-value"[^>]*data-placeholder=""/, '안내 글 표시(data-placeholder)');
          assert.equal(valueOf('sel-c'), '한국어', 'value 가 없으면 첫 항목');
          assert.equal(valueOf('sel-d'), '경기', '묶음(optgroup) 안 항목');
          assert.match(triggerOf('sel-b'), /aria-invalid="true"/, '원본의 aria-invalid 가 트리거에 있다');
          assert.match(triggerOf('sel-b'), /aria-describedby="sel-b-d"/);
          assert.match(triggerOf('sel-c'), / disabled=""/, '원본의 disabled 가 트리거에 있다');
          assert.doesNotMatch(triggerOf('sel-a'), / disabled=""/);
        }
        // 7단계 묶음 D: 제어 값·default<이름> 은 서버 그리기 첫 화면부터 맞다
        if (name === 'Pagination') {
          assert.match(html, /id="pg-main"[^>]*data-page="5"|data-page="5"[^>]*id="pg-main"/, 'defaultPage=5 가 서버 그리기에 있다');
          assert.match(html, /aria-current="page"[^>]*aria-label="5쪽"|aria-label="5쪽"[^>]*aria-current="page"/, '5쪽 단추가 지금 쪽');
        }
        if (name === 'Stepper') {
          assert.match(html, /id="stp"[^>]*data-step="1"|data-step="1"[^>]*id="stp"/, '제어 step=1 이 서버 그리기에 있다');
          assert.match(html, /data-step="2"/, 'defaultStep=2 가 서버 그리기에 있다');
        }
        // 반대 검토 3: 항목 기준 값(탭·접이 항목·단계)도 서버 그리기 첫 화면부터 맞다. 붙기 전에는 작성자 prop 에서 읽은 항목으로 그린다
        const tagOf = (re) => (html.match(re) || [''])[0];
        if (name === 'Tabs') {
          assert.match(html, /role="tablist"/);
          // 분할 단추: 데모는 Tabs.Root 에만 variant 를 준다. 생성 부품이 그 값을 data-variant 로도 내야 코어 옵션에 닿는다
          assert.match(html, /<section[^>]*id="pv-seg"[^>]*>/, '분할 단추 데모가 서버 그리기에 있다');
          assert.match(html.match(/<section[^>]*id="pv-seg"[^>]*>/)[0], /data-variant="segmented"/, 'Tabs.Root variant="segmented" 가 data-variant 를 낸다');
          for (const [on, offs, panel, hiddenPanels] of [['t1', ['t2', 't3'], 'p1', ['p2', 'p3']], ['s2', ['s1', 's3'], null, []]]) {
            const t = tagOf(new RegExp(`<button[^>]*id="${on}"[^>]*>`));
            assert.match(t, /aria-selected="true"/, `defaultValue 탭 ${on} 이 골라져 있다: ${t}`);
            assert.match(t, /tabindex="0"/, `${on} 만 Tab 으로 닿는다`);
            for (const off of offs) {
              const o = tagOf(new RegExp(`<button[^>]*id="${off}"[^>]*>`));
              assert.match(o, /aria-selected="false"/, `${off} 는 고르지 않았다: ${o}`);
              assert.match(o, /tabindex="-1"/);
            }
            if (panel) assert.doesNotMatch(tagOf(new RegExp(`<div[^>]*id="${panel}"[^>]*>`)), /hidden/, `${panel} 은 보인다`);
            for (const hp of hiddenPanels) assert.match(tagOf(new RegExp(`<div[^>]*id="${hp}"[^>]*>`)), /hidden=""/, `${hp} 는 숨는다`);
          }
          assert.match(tagOf(/<div[^>]*id="sp1"[^>]*>/), /aria-labelledby="s2"/, '분할 탭 패널은 고른 탭(s2)을 가리킨다');
        }
        if (name === 'Accordion') {
          assert.match(html, /<details name="[^"]*" data-value="faq-0"[^>]*open=""/, 'defaultValue 항목(faq-0)이 열려 있다');
          assert.doesNotMatch(html, /<details[^>]*data-value="faq-1"[^>]*open=""/, '다른 항목은 닫혀 있다');
        }
        if (name === 'Stepper') {
          const lis = html.match(/<li class="cherrie-stepper__step"[^>]*>/g) || [];
          assert.equal(lis[1], '<li class="cherrie-stepper__step" aria-current="step" data-current="">', '제어 step=1: 둘째 단계가 지금');
          assert.match(lis[0], /data-status="done"/);
          assert.equal(lis[6], '<li class="cherrie-stepper__step" aria-current="step" data-current="">', 'defaultStep=2: 둘째 목록의 셋째 단계가 지금');
          const status = [...html.matchAll(/cherrie-stepper__status">([^<]*)</g)].map(m => m[1]);
          assert.deepEqual(status.slice(0, 4), [' (완료)', ' (진행 중)', ' (예정)', ' (예정)'], '화면 낭독기 상태 글자');
        }
        if (name === 'MultiSelect') {
          // 서버가 그린 칸에 고른 항목의 태그가 있고 자리 글자는 비었다(수화 전에 빈 칸으로 보이지 않는다)
          const fieldOf = id => html.slice(html.indexOf(`id="${id}-root"`), html.indexOf('<select', html.indexOf(`id="${id}-root"`)));
          const tagsOf = id => [...fieldOf(id).matchAll(/class="cherrie-tag__text">([^<]*)</g)].map(m => m[1]);
          assert.deepEqual(tagsOf('ms-skill'), ['TypeScript', 'Python', 'Go', 'SQL', 'Docker'], 'defaultValue 다섯 개의 태그(고른 차례)');
          assert.match(tagOf(new RegExp('<input[^>]*id="ms-skill"[^>]*>')), / placeholder=""/, '고른 것이 있으면 자리 글자를 비운다');
          assert.deepEqual(tagsOf('ms-ro'), ['프론트엔드', '데이터', '운영', '보안']);
          assert.deepEqual(tagsOf('ms-team'), [], '값이 없으면 태그도 없다');
          assert.match(tagOf(new RegExp('<input[^>]*id="ms-team"[^>]*>')), / placeholder="팀을 고릅니다"/);
        }
        if (name === 'Combobox') {
          // 서버가 그린 입력 칸에 고른 값의 이름표가 있다. 입력 칸이 옵션 원천보다 먼저 그려지므로 공급자가 자식에서 옵션을 미리 훑는다(명세의 ahead).
          // 반대 검토 10: 코드값(kr)을 그대로 보이지 않는다
          assert.match(tagOf(/<input[^>]*id="cb-sel"[^>]*>/), / value="대한민국"/, `defaultValue="kr" 입력 칸: ${tagOf(/<input[^>]*id="cb-sel"[^>]*>/)}`);
          assert.match(tagOf(/<input[^>]*id="cb-ro"[^>]*>/), / value="일본"/, '읽기 전용 칸의 defaultValue');
          assert.match(tagOf(/<input[^>]*id="cb-country"[^>]*>/), / value=""/, '값이 없으면 빈 칸');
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
    ? [{ tag: '', q: '', key: 'compare-19' }]
    : [{ tag: '', q: '', key: 'compare-19' }, { tag: '-18', q: '?react=18', key: 'compare-18' }, { tag: '-strict', q: '?strict', key: 'compare-strict' }, { tag: '-ssr', q: '?ssr', key: 'compare-ssr' }];
  const titles = { '': 'React 19', '-18': 'React 18', '-strict': 'React 19 StrictMode', '-ssr': 'React 19 SSR 수화' };
  for (const v of variants.filter(v => want(v.key))) {
    for (const [component, scenario] of REACT_SCENARIOS) {
      const r = await compare(component, scenario, { after: `/components/${pageOf(component)}/react.html${v.q}`, ready: 'html[data-react-ready]', tag: v.tag });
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
  for (const v of dtWanted ? variants.filter(v => want(v.key)) : []) {
    for (const [example, scenario, before] of DT_SETS) {
      const r = await compare('DataTable', scenario, { before, after: dtAfter(example, v.q), ready: 'html[data-react-ready]', tag: `-${example.replace(/\s+/g, '')}${v.tag}` });
      report(`DataTable(${example}) — ${titles[v.tag]}`, r);
    }
  }
  for (const [example, scenario, before] of want('compare-390') && dtWanted ? DT_SETS : []) {
    const r = await compare('DataTable', example === '390px 틀' ? shotOnly(scenario) : direct(scenario), { before, after: dtAfter(example, ''), ready: 'html[data-react-ready]', width: 390, height: 844, theme: 'dark', tag: `-${example.replace(/\s+/g, '')}-390-dark` });
    report(`DataTable(${example}) — 390px 어두운 테마`, r);
  }

  // 서버 모드의 늦게 온 옛 응답: 앱이 요청 id 를 돌려주면 표와 앱의 행 자료가 마지막 요청의 것만 받는다(옛 스크립트에 없는 짝짓기라 직접 본다)
  for (const [v, q] of want('dt-late') && dtWanted ? (quick ? [['19', '']] : [['19', ''], ['18', '?react=18']]) : []) {
    const { page, errors } = await open(dtAfter('서버 모드', q), { ready: 'html[data-react-ready]' });
    const late = await lateServerResponse(page);
    await page.close();
    const ok = late.rows.length > 0 && late.rows.every(t => t.includes(late.want)) && late.busy === null && !errors.length;
    if (ok) console.log(`PASS: DataTable 늦게 온 옛 응답을 버린다(React ${v})`);
    else fail(`DataTable 늦게 온 옛 응답(React ${v}): ${JSON.stringify(late)} ${errors.join(' ')}`);
  }
  /* 1-2. FilterBar 시트의 포털 자리: <CherrieRoot> 안팎 모두 document.body(바 부모의 글꼴·정렬을 물려받지 않는다). 층 그릇은 없다.
     React 포털 안 사건은 React 나무를 따라 올라오므로 시트로 옮긴 칩의 onClick 이 산다(장면 견주기가 그 동작을 본다) */
  if (want('portal') && REACT_SCENARIOS.some(([n]) => n === 'FilterBar')) {
    for (const [q, label] of [['', 'React 19'], ['?react=18', 'React 18']]) {
      const { page, errors } = await open(`/components/FilterBar/react.html${q}`, { ready: 'html[data-react-ready]' });
      const where = await page.evaluate(() => ['주문 도구', '할 일 도구'].map(name => {
        const bar = document.querySelector(`[aria-label="${name}"]`);
        const sheet = bar && document.getElementById(bar.getAttribute('data-sheet') || '');
        if (!sheet) return 'none';
        const inRoot = document.getElementById('root').contains(sheet);
        return `${sheet.parentElement === document.body ? 'body' : 'other'}${inRoot ? ':inside-root' : ''}${document.querySelector('[data-cherrie-layer]') ? ':layer' : ''}`;
      }));
      await page.close();
      try {
        assert.deepEqual(where, ['body', 'body']);
        assert.deepEqual(errors, []);
        pass(`FilterBar 포털 자리(${label}) — CherrieRoot 안팎 모두 document.body, 층 그릇 없음`);
      } catch (e) { fail(`FilterBar 포털 자리(${label}): ${JSON.stringify(where)} ${errors.join(' ')}`); }
    }
  }

  /* 2-1. 시간대·로캘이 다른 SSR 수화: 서버(이 Node)는 UTC, 브라우저는 UTC+14·en-US 로 띄운다.
     같은 시간대의 개발 기기에서는 서버 그림과 브라우저 첫 그림이 같아 시각·시간대 의존 글자(오늘, 시간대 이름)가 숨는다.
     그런 글자는 붙은 뒤($mount)에 채워야 수화가 어긋나지 않는다 */
  if (want('ssr-tz')) {
    const tz0 = process.env.TZ;
    process.env.TZ = 'UTC';
    const ctx = await browser.newContext({ timezoneId: 'Pacific/Kiritimati', locale: 'en-US' });
    try {
      // 같은 쪽을 다른 보기로 여는 장면(SelectSheet 는 Select 쪽)은 그 쪽 하나로 센다
      for (const component of new Set(REACT_SCENARIOS.map(([n]) => pageOf(n)))) {
        const page = await ctx.newPage();
        const errs = [];
        page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
        page.on('pageerror', e => errs.push(String(e)));
        await page.goto(`${base}/components/${component}/react.html?ssr`);
        await page.waitForSelector('html[data-react-ready]');
        await page.waitForTimeout(200);
        await page.close();
        if (errs.length) fail(`${component}: 서버 UTC·브라우저 UTC+14 en-US 수화에서 콘솔 오류 ${errs.length}개\n      ${errs[0].split('\n').filter(l => /^\s*[+-] /.test(l)).concat(errs[0].split('\n')[0]).slice(0, 8).join('\n      ')}`);
        else pass(`${component}: 서버와 브라우저의 시간대·로캘이 달라도 SSR 수화에 콘솔 오류 0개`);
      }
    } finally {
      await ctx.close();
      if (tz0 === undefined) delete process.env.TZ; else process.env.TZ = tz0;
    }

    /* 서버는 UTC 로 전날, 브라우저는 현지(한국 UTC+9)로 다음날인 때: 한국 0시 30분. 첫 그림의 오늘은 UTC 날짜(date.js firstToday)라
       붙은 뒤 오늘과 그로부터 나온 값(오늘 표시, Tab 날, 보는 달, 예시의 min·max, 빠른 범위)이 모두 기기의 오늘로 넘어가야 한다.
       브라우저 시계는 이 시험이 도는 UTC 날짜의 15시 30분(한국 다음날 0시 30분)에 멈춘다. 서버 그림의 오늘(실제 UTC 날짜)과 같은 날이라
       수화는 같은 첫 그림을 받고, 옛 쪽(미리보기)도 같은 시계로 견준다 */
    const now = new Date();
    const kstAt = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 15, 30));
    const kstContexts = new Set();
    const kst = harness({
      base, shotsDir,
      browser: {
        /** @param {Record<string, unknown>} o */
        newPage: async o => {
          const c = await browser.newContext({ ...o, timezoneId: 'Asia/Seoul' });
          kstContexts.add(c);
          const page = await c.newPage();
          await page.clock.setFixedTime(kstAt);
          page.on('close', () => { kstContexts.delete(c); c.close().catch(() => {}); });
          return page;
        }
      }
    });
    process.env.TZ = 'UTC';
    try {
      for (const [component, scenario] of REACT_SCENARIOS.filter(([n]) => DATE_COMPONENTS.includes(n))) {
        for (const v of [{ tag: '-kst', q: '' }, { tag: '-kst-ssr', q: '?ssr' }]) {
          const r = await kst.compare(component, scenario, { after: `/components/${component}/react.html${v.q}`, ready: 'html[data-react-ready]', tag: v.tag });
          report(`${component} — 서버 UTC 전날·브라우저 한국 다음날 0시 30분${v.q ? ' SSR 수화' : ''}`, r);
        }
      }
    } finally {
      await Promise.all([...kstContexts].map(c => c.close().catch(() => {})));
      if (tz0 === undefined) delete process.env.TZ; else process.env.TZ = tz0;
    }
  }

  /* 3. 390px 어두운 테마 캡처 */
  for (const [component, scenario] of want('compare-390') ? REACT_SCENARIOS : []) {
    const r = await compare(component, shotOnly(scenario), { after: `/components/${pageOf(component)}/react.html`, ready: 'html[data-react-ready]', width: 390, height: 844, theme: 'dark', tag: '-390-dark' });
    report(`${component} — 390px 어두운 테마`, r);
  }

  /* 3-1. 입력 부품 묶음(0.2 7단계 input): 견주기가 동어반복이 아닌가(손으로 적은 대응표 클래스, 설명 못 하는 클래스, 양성 대조) */
  if (want('audit')) {
    const list = INPUT_REACT.filter(n => !pickArg || pickArg.includes(n));
    if (list.length) await auditInput({ open, components: list, fail, pass });
  }

  /* 3-2. 입력 부품 묶음: StrictMode 로 붙였다 떼었다 다시 붙여도 붙을 때의 바깥 알림(처음 change 등)이 한 번만 나간다 */
  if (want('strict-emit')) {
    const list = INPUT_REACT.filter(n => !pickArg || pickArg.includes(n));
    const sent = async (component, q) => {
      const page = await browser.newPage();
      // 문서에 보내는 cherrie-<부품>:<사건> 을 모두 적는다(사건 이름을 몰라도 세도록 dispatchEvent 를 감싼다)
      await page.addInitScript(() => {
        window.__sent = [];
        const orig = EventTarget.prototype.dispatchEvent;
        EventTarget.prototype.dispatchEvent = function (e) {
          if (/^cherrie-[a-z-]+:/.test(e.type)) window.__sent.push(`${e.type} ${JSON.stringify(e.detail ?? null)}`);
          return orig.call(this, e);
        };
      });
      await page.goto(`${base}/components/${component}/react.html${q}`);
      await page.waitForSelector('html[data-react-ready]');
      await page.waitForTimeout(300);
      const out = await page.evaluate(() => window.__sent);
      await page.close();
      return out;
    };
    for (const component of list) {
      const once = await sent(component, ''), strict = await sent(component, '?strict');
      if (JSON.stringify(strict) === JSON.stringify(once)) pass(`${component}: StrictMode 에서도 붙을 때의 알림이 한 번(${once.length}개)`);
      else fail(`${component}: StrictMode 의 붙을 때 알림 ${strict.length}개, 보통 ${once.length}개\n      보통 ${JSON.stringify(once)}\n      Strict ${JSON.stringify(strict)}`);
    }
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
    const dtBefore = (await logOf('dt-acc:')).length;
    const n0 = await page.evaluate(() => window.T['dt-acc'].renders());
    await page.evaluate(() => window.T['dt-acc'].setSelected(['a', 'c'])); await tick();
    const n1 = await page.evaluate(() => window.T['dt-acc'].renders());
    check((await logOf('dt-acc:')).length === dtBefore, '같은 내용의 배열을 다시 내려도 onSelectedChange 를 부르지 않는다(되울림 없음)');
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

    // List·TreeList 제어 값(요청-승인): 누르기는 on<값>Change 만, 부모가 받아들여야 바뀐다
    const sel = ids => page.evaluate(ids => ids.map(id => document.getElementById(id).getAttribute('aria-selected')), ids);
    const exp = id => page.evaluate(id => document.getElementById(id).getAttribute('aria-expanded'), id);
    check((await sel(['ls-acc-b', 'ls-rej-b'])).join() === 'true,true', '제어 List value="b" 가 aria-selected 로 나온다');
    await page.click('#ls-acc-c'); await page.click('#ls-rej-a'); await tick();
    let l = await sel(['ls-acc-b', 'ls-acc-c', 'ls-rej-a', 'ls-rej-b']);
    s = await state();
    check(l.join() === 'false,true,false,true' && s.log.includes('ls-acc:c') && s.log.includes('ls-rej:a'),
      `List: 받아들이면 c 로, 거부하면 b 그대로(onValueChange 는 둘 다 온다)(${l})`);
    check(await page.evaluate(() => document.activeElement && document.activeElement.id) === 'ls-rej-a', 'List: 거부해도 누른 항목으로 초점은 옮긴다');
    await page.evaluate(() => window.T.setListValue('a')); await tick();
    check((await sel(['ls-acc-a', 'ls-acc-c'])).join() === 'true,false', '부모가 List value 를 a 로 바꾸면 따른다');
    check((await sel(['tr-acc-r', 'tr-rej-r'])).join() === 'true,true' && await exp('tr-acc-p') === 'false', '제어 TreeList value="r"·expanded=[] 가 속성으로 나온다(마크업의 펼침보다 제어 값)');
    await page.click('#tr-acc-p-caret'); await page.click('#tr-rej-p-caret'); await tick();
    s = await state();
    check(await exp('tr-acc-p') === 'true' && await exp('tr-rej-p') === 'false' && s.log.includes('tr-acc:expanded:p') && s.log.includes('tr-rej:expanded:p'),
      `TreeList: 갈매기 → onExpandedChange([p]), 받아들이면 펼치고 거부하면 접힌 그대로(${await exp('tr-acc-p')}, ${await exp('tr-rej-p')})`);
    await page.click('#tr-acc-a'); await tick();
    check((await sel(['tr-acc-a', 'tr-acc-r'])).join() === 'true,false', 'TreeList: 받아들이면 누른 항목을 고른다');
    await page.click('#tr-rej-p'); await tick();
    s = await state();
    check((await sel(['tr-rej-p', 'tr-rej-r'])).join() === 'false,true' && s.log.includes('tr-rej:value:p'), 'TreeList: 거부하면 고름이 그대로(onValueChange 는 온다)');
    await page.evaluate(() => window.T.setTreeExpanded([])); await tick();
    check(await exp('tr-acc-p') === 'false', '부모가 expanded 를 []로 바꾸면 접는다');

    // Select: 원본 <select> value 를 부모가 쥔다. 거부하면 화면(트리거)과 폼 값(원본) 모두 a 로 남는다
    const pickSel = async id => { await page.click(`#${id}-trigger`); await tick(); await page.click(`#${id}-list [role="option"]:nth-child(2)`); await page.waitForTimeout(150); };
    await pickSel('se-acc'); await pickSel('se-rej');
    const selOut = await page.evaluate(() => ['se-acc', 'se-rej'].map(id => [document.getElementById(id).value, document.getElementById(`${id}-trigger`).textContent.trim()]));
    s = await state();
    check(selOut[0][0] === 'b' && selOut[0][1] === '비', `Select 받아들임: 원본 b, 트리거 비(${selOut[0]})`);
    check(selOut[1][0] === 'a' && selOut[1][1] === '에이' && s.log.includes('se-rej:b'), `Select 거부: onChange(b) 는 오지만 원본·트리거 모두 a(${selOut[1]})`);

    // MultiSelect: 거부하면 태그·폼 값이 그대로다. 부모가 다른 차례·없는 값을 줘도 onValueChange 가 다시 오지 않는다(되울림 없음)
    const tags = id => page.evaluate(id => ({ hidden: [...document.querySelectorAll(`input[type=hidden][name="${id}"]`)].map(i => i.value).join(',') }), id);
    for (const id of ['mu-acc', 'mu-rej']) { await page.focus(`#${id}`); await page.keyboard.press('ArrowDown'); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); await page.keyboard.press('Escape'); await tick(); }
    const ma = await tags('mu-acc'), mr = await tags('mu-rej');
    s = await state();
    check(ma.hidden === 'a,b' && s.log.includes('mu-acc:a,b'), `MultiSelect 받아들임: 폼 값 a,b(${JSON.stringify(ma)})`);
    check(mr.hidden === 'a' && s.log.includes('mu-rej:a,b'), `MultiSelect 거부: onValueChange(a,b) 는 오지만 폼 값은 a(${JSON.stringify(mr)})`);
    const before = (await state()).log.length;
    await page.evaluate(() => window.T.setMulti(['b', 'a', 'zz'])); await tick();
    await page.evaluate(() => window.T.setMulti(['c'])); await tick();
    const echoed = (await state()).log.slice(before).filter(l => l.startsWith('mu-acc:'));
    check(echoed.length === 0 && (await tags('mu-acc')).hidden === 'c', `MultiSelect: 부모가 ["b","a","zz"]·["c"] 를 줘도 되울리지 않는다(${echoed.join(' ')})`);

    // 시트 꼴 대화상자: 공급자 <Dialog sheet> 하나가 정한다. 코어가 뿌리에 data-sheet-form 을 적고, CSS 가 390px 에서 그 표지로 시트 꼴을 그린다
    await page.addStyleTag({ path: path.join(here, '../../dist/cherrie.css') });
    await page.setViewportSize({ width: 390, height: 800 });
    const sheetOut = await page.evaluate(() => ['sheet-dlg', 'plain-dlg'].map(id => {
      const el = document.getElementById(id);
      return [el.hasAttribute('data-sheet-form'), getComputedStyle(el).placeItems];
    }));
    check(sheetOut[0][0] && sheetOut[0][1] === 'end stretch', `<Dialog sheet>: 뿌리 data-sheet-form, 390px 에서 시트 꼴(${sheetOut[0]})`);
    check(!sheetOut[1][0] && sheetOut[1][1] !== 'end stretch', `<Dialog>: 표지·시트 꼴 없음(${sheetOut[1]})`);

    // 알림으로 받은 배열을 앱이 고쳐도(push) 코어 상태는 그대로다: 연결 층이 사본을 넘긴다
    for (const key of ['a', 'b']) { await page.click(`#dt-mut tbody tr[data-key="${key}"] input`); await tick(); }
    const mut = await page.evaluate(() => window.T['dt-mut'].selection());
    const mutLog = await logOf('dt-mut:selected');
    check(JSON.stringify(mut) === '["a","b"]', `비제어 표: 받은 배열에 push 해도 고른 행은 a,b 다(${JSON.stringify(mut)})`);
    check(mutLog.join('|') === 'dt-mut:selected:["a"]|dt-mut:selected:["a","b"]', `비제어 표: 알림에 앱이 넣은 값이 섞이지 않는다(${mutLog})`);
    for (const key of ['a', 'b']) { await page.click(`#dt-mut-ctl tbody tr[data-key="${key}"] input`); await tick(); }
    const ctl = await page.evaluate(() => ({ sel: window.T['dt-mut-ctl'].selection(), fixed: window.T['dt-mut-ctl'].fixed() }));
    const ctlLog = await logOf('dt-mut-ctl:selected');
    check(ctl.sel.length === 0 && ctl.fixed.length === 0, `제어 표(거부): 받은 배열에 push 해도 코어 상태와 부모 값이 그대로다(${JSON.stringify(ctl)})`);
    check(ctlLog.length === 2 && ctlLog.every((l, i) => l === `dt-mut-ctl:selected:["${'ab'[i]}"]`), `제어 표(거부): 요청마다 깨끗한 배열이 온다(${ctlLog})`);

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

    // 모달 위 토스트: Dialog.Content 안의 <Toast.Region> 에 띄우면 모달 위에서 누르고 초점을 받는다
    await tap('#tm-open'); await w(400); await tap('#tm-show'); await w(400);
    const tm = await page.evaluate(() => {
      const close = document.querySelector('#tm-region [data-cherrie-part="close"]');
      if (!close) return null;
      const r = close.getBoundingClientRect();
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      close.focus();
      return { hit: !!hit && close.contains(hit), focused: document.activeElement === close };
    });
    check(!!tm && tm.hit && tm.focused, `모달 안 토스트 영역: 닫기 단추를 누를 수 있고 초점을 받는다(${JSON.stringify(tm)})`);
    // 경계 쪽에는 토스트 움직임 CSS 가 없어 나가는 움직임의 끝(600ms)까지 기다린다
    await tap('#tm-region [data-cherrie-part="close"]'); await w(900);
    check(await page.evaluate(() => document.querySelectorAll('#tm-region [data-cherrie-part="toast"]').length) === 0, '모달 안 토스트를 포인터로 닫는다');
    await page.keyboard.press('Escape'); await w(500);

    // 머리 없이 제목만 둔 둘째 단 서랍: 돌아가기 단추가 상자 맨 앞에
    await tap('#bn-a-open'); await w(400); await tap('#bn-b-open'); await w(400);
    const back = await el('bn-b', e => { const b = e.querySelector('[data-cherrie-part="back"]'); return b && [b.parentElement.tagName, b.getAttribute('aria-label')]; });
    check(!!back, `머리 없는 둘째 단 서랍에 돌아가기 단추(${back})`);
    await page.keyboard.press('Escape'); await w(450); await page.keyboard.press('Escape'); await w(450);
    // aria-invalid 합치기: 작성자 "true" 는 코어 "false" 에 덮이지 않는다. 표시 없는 칸은 코어 값 "false"(양성 대조)
    const invA = await el('inv-author', e => e.getAttribute('aria-invalid')), invC = await el('inv-core', e => e.getAttribute('aria-invalid'));
    check(invA === 'true' && invC === 'false', `aria-invalid: 작성자 true 는 남고(${invA}), 표시 없으면 코어 값(${invC})`);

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
    // 작성자 aria-current 가 원천(묶음 D 후속): 코어 선택이 표시를 하나 더 얹지 않는다. aria-current 와 data-current 는 늘 짝
    const cur = root => page.evaluate(r => [...document.querySelectorAll(`#${r} a`)].map(a => `${a.getAttribute('aria-current') || '-'}/${a.hasAttribute('data-current') ? 'd' : '-'}`).join(' '), root);
    check(await cur('ac-auth') === 'page/d -/- -/-' && await cur('ac-bare') === '-/- -/- -/-', `처음: 작성자 표시만(${await cur('ac-auth')} | ${await cur('ac-bare')})`);
    // 앞 장면의 겹이 화면을 가릴 수 있어 요소를 바로 누른다(가림과 무관한 확인)
    await page.evaluate(() => ['ac-a-1', 'ac-b-1'].forEach(id => document.getElementById(id).click())); await w(200);
    check(await cur('ac-auth') === 'page/d -/- -/-', `작성자가 aria-current 를 쥔 사이드바: 다른 항목을 눌러도 지금 표시는 작성자 것 하나(${await cur('ac-auth')})`);
    check(await cur('ac-bare') === '-/- page/d -/-', `작성자 표시가 없는 사이드바: 코어가 누른 항목을 지금으로(${await cur('ac-bare')})`);

    // 반대 검토(PR #106) 1·2·5: 탐색 부품의 제어 값
    const nav = () => page.evaluate(() => window.T.nav.splice(0));
    const selOf = p => page.evaluate(pp => [1, 2, 3].map(i => { const t = document.getElementById(`${pp}${i}`); return `${t.getAttribute('aria-selected')}/${t.getAttribute('tabindex')}`; }).join(' '), p);
    const active = () => page.evaluate(() => document.activeElement && (document.activeElement.id || document.activeElement.textContent.trim()));
    // 앞 장면의 모달이 남아 있으면 뒤가 inert 라 초점·누르기가 막힌다
    await page.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(700);
    let n = await nav();
    // 붙을 때: 기본값·부모 값은 알리지 않는다(change 없음). 범위 밖 값은 코어가 바로잡은 값을 한 번만 요청한다
    check(!n.some(x => /change$/.test(x)), `기본값·부모 값으로 붙을 때 change 를 내지 않는다(${n})`);
    check(n.filter(x => x.startsWith('cto:')).join() === 'cto:cto1', `없는 탭 id 는 첫 탭을 한 번 요청한다(${n})`);
    check(n.filter(x => x.startsWith('pgo:')).join() === 'pgo:5', `page=99 total=5 는 5쪽을 한 번 요청한다(${n})`);
    check(n.filter(x => x.startsWith('sto:')).join() === 'sto:3', `step=10(단계 3개)은 3 을 한 번 요청한다(${n})`);
    check(await selOf('ctd') === 'false/-1 true/0 false/-1', `defaultValue 탭(${await selOf('ctd')})`);
    // 부모가 값을 바꾸지 않고 다시 그려도(범위 밖 값 그대로) 요청을 되풀이하지 않는다
    await page.evaluate(() => window.T.setCur(0)); await page.evaluate(() => window.T.setTab('cta1')); await w(100);
    n = await nav();
    check(!n.some(x => /^(cto|pgo|sto):/.test(x)), `다시 그려도 바로잡기 요청을 되풀이하지 않는다(${n})`);

    // 제어 Tabs 키보드: 승인하는 부모는 → 한 번에 고르고 초점도 옮긴다. 거부하는 부모는 그대로(초점도 그대로)
    await page.focus('#cta1'); await page.keyboard.press('ArrowRight'); await w(100);
    check(await selOf('cta') === 'false/-1 true/0 false/-1' && await active() === 'cta2', `승인: → 한 번에 둘째 탭이 골라지고 초점도 간다(${await selOf('cta')}, 초점 ${await active()})`);
    n = await nav();
    check(n.join() === 'cta:cta2,cta:change', `승인: 요청 한 번, change 한 번(${n})`);
    await page.focus('#ctr1'); await page.keyboard.press('ArrowRight'); await w(100);
    check(await selOf('ctr') === 'true/0 false/-1 false/-1' && await active() === 'ctr1', `거부: 고른 탭과 초점이 그대로(${await selOf('ctr')}, 초점 ${await active()})`);
    n = await nav();
    check(n.join() === 'ctr:ctr2', `거부: 요청만 한 번(${n})`);
    // 코드로 select(): 제어 중이면 요청, 부모가 받으면 고른다(초점은 옮기지 않는다)
    await page.evaluate(() => window.T.tabsApi.current.select('cta3')); await w(100);
    check(await selOf('cta') === 'false/-1 false/-1 true/0', `select() 를 부모가 받으면 셋째 탭(${await selOf('cta')})`);
    // 앱이 aria-selected 를 옮긴다(비제어)
    await page.evaluate(() => window.T.setUsel('ctu3')); await w(100);
    check(await selOf('ctu') === 'false/-1 false/-1 true/0', `앱이 aria-selected 를 옮기면 따른다(${await selOf('ctu')})`);
    nav();

    // 제어 Accordion: 승인하는 부모는 열고, 거부하는 부모는 닫힌 채. toggle() 도 요청
    const openOf = p => page.evaluate(pp => [0, 1].map(i => document.getElementById(`${pp}-${i}`).open ? 'o' : '-').join(''), p);
    await page.evaluate(() => document.getElementById('cacc-0-t').click()); await w(150);
    await page.evaluate(() => document.getElementById('cacr-0-t').click()); await w(150);
    check(await openOf('cacc') === 'o-' && await openOf('cacr') === '--', `Accordion 승인은 열고 거부는 닫힌 채(${await openOf('cacc')} ${await openOf('cacr')})`);
    await page.evaluate(() => window.T.accApi.current.toggle(1)); await w(150);
    check(await openOf('cacc') === 'oo', `toggle(1) 을 부모가 받으면 둘째도 열린다(${await openOf('cacc')})`);
    n = await nav();
    check(n.includes('cacr:cacr-0') && n.includes('cacc:cacc-0 cacc-1'), `Accordion 요청(${n})`);

    // 제어 Pagination: 「다음」을 승인하면 4쪽, 초점은 「다음」에 남는다(쪽 번호로 튀지 않는다)
    await page.evaluate(() => { const b = [...document.querySelectorAll('#cpg button')].find(x => /다음/.test(x.textContent)); b.focus(); b.click(); }); await w(150);
    const pg = await page.evaluate(() => ({ page: document.getElementById('cpg').getAttribute('data-page'), focus: document.activeElement.textContent.trim() }));
    check(pg.page === '4' && /다음/.test(pg.focus), `Pagination 「다음」 승인 뒤 4쪽, 초점은 「다음」(${JSON.stringify(pg)})`);
    // 앱이 Stepper 의 aria-current 를 옮긴다
    await page.evaluate(() => window.T.setCur(2)); await w(100);
    const st = await page.evaluate(() => document.getElementById('cstc').getAttribute('data-step'));
    check(st === '2', `앱이 aria-current="step" 을 옮기면 Stepper 가 따른다(data-step ${st})`);
    nav();
    // 문서 예 그대로의 Tabs(id·aria-controls 없음): 순번·value 로 짝짓고 id 를 지어 잇는다. 서버 그리기 뒤 수화에서도 같다
    {
      /** 탭 목록과 패널의 상태: 고름, 잇기(aria-controls 가 가리키는 패널이 있고 그 패널의 aria-labelledby 가 고른 탭인가), 보이는 패널의 글 */
      const tabsOf = root => page.evaluate(r => {
        const el = document.getElementById(r);
        const tabs = [...el.querySelectorAll('[role="tab"]')], panels = [...el.querySelectorAll('[role="tabpanel"]')];
        const shown = panels.filter(p => !p.hidden);
        const sel = tabs.find(t => t.getAttribute('aria-selected') === 'true');
        return {
          sel: tabs.map(t => t.getAttribute('aria-selected')).join(),
          linked: tabs.every(t => t.id && document.getElementById(t.getAttribute('aria-controls') || '') && document.getElementById(t.getAttribute('aria-controls')).getAttribute('role') === 'tabpanel'),
          shown: shown.map(p => p.textContent).join(),
          labelled: shown.length === 1 && !!sel && shown[0].getAttribute('aria-labelledby') === sel.id && sel.getAttribute('aria-controls') === shown[0].id,
          ids: [...tabs, ...panels].map(x => x.id)
        };
      }, root);
      const clickTab = (root, i) => page.evaluate(([r, n]) => document.getElementById(r).querySelectorAll('[role="tab"]')[n].click(), [root, i]);
      await nav();
      let b = await tabsOf('bt-bare');
      check(b.sel === 'true,false' && b.shown === '개요 내용' && b.linked && b.labelled, `id 없는 Tabs: 첫 탭이 골라지고 첫 패널만 보이고 id 가 이어진다(${JSON.stringify(b)})`);
      check(new Set(b.ids).size === 4 && b.ids.every(x => /^cherrie-bt-/.test(x)), `id 없는 Tabs: 지은 id 가 서로 다르고 공급자 id 로 시작한다(${b.ids})`);
      await clickTab('bt-bare', 1); await w(150);
      b = await tabsOf('bt-bare');
      n = await nav();
      check(b.sel === 'false,true' && b.shown === '작업 내용' && b.labelled, `id 없는 Tabs: 둘째 탭을 누르면 둘째 패널만 보인다(${JSON.stringify(b)})`);
      check(n.length === 1 && n[0] === `bt-bare:${b.ids[1]}`, `id 없는 Tabs: onValueChange 가 고른 탭의 id 로 한 번 온다(${n})`);
      let vt = await tabsOf('bt-val');
      check(vt.sel === 'false,true' && vt.shown === '작업 내용' && vt.linked && vt.labelled, `value Tabs: defaultValue="tasks" 로 둘째 탭과 그 값의 패널이 보인다(${JSON.stringify(vt)})`);
      await clickTab('bt-val', 0); await w(150);
      vt = await tabsOf('bt-val');
      n = await nav();
      check(vt.sel === 'true,false' && vt.shown === '개요 내용' && n.join() === 'bt-val:overview', `value Tabs: 누르면 그 값의 패널이 보이고 onValueChange 가 값으로 온다(${JSON.stringify(vt)} ${n})`);
      await clickTab('bt-ctl', 1); await w(150);
      let ct = await tabsOf('bt-ctl');
      n = await nav();
      check(ct.sel === 'false,true' && ct.shown === '작업 내용' && n.join() === 'bt-ctl:tasks', `제어 value Tabs: 요청을 받은 부모가 값을 바꾸면 고른다(${JSON.stringify(ct)} ${n})`);
      await page.evaluate(() => window.T.setBareValue('overview')); await w(150);
      ct = await tabsOf('bt-ctl');
      check(ct.sel === 'true,false' && ct.shown === '개요 내용' && (await nav()).length === 0, `제어 value Tabs: 부모가 값을 바꾸면 따르고 되울리지 않는다(${JSON.stringify(ct)})`);
      // 서버 그리기: 패널의 보임·숨김과 id 가 첫 HTML 부터 맞고, 수화 뒤 id 가 그대로다
      for (const name of ['bt-ssr', 'bt-ssr-strict']) {
        const html = await page.evaluate(k => window.T.ssr[k], name);
        const panels = [...html.matchAll(/<div[^>]*role="tabpanel"[^>]*>([^<]*)/g)].map(m => `${/ hidden=""/.test(m[0]) ? 'h' : 'v'}:${m[1]}`);
        check(panels.join() === 'v:개요 내용,h:작업 내용,v:작업 내용,h:개요 내용', `${name}: 서버 그리기 HTML 에서 고른 탭의 패널만 보인다(${panels})`);
        const ssrIds = [...html.matchAll(/\sid="(cherrie-[^"]+)"/g)].map(m => m[1]);
        const live = [...(await tabsOf(`${name}-bare`)).ids, ...(await tabsOf(`${name}-val`)).ids];
        check(ssrIds.length > 0 && ssrIds.every(x => live.includes(x)), `${name}: 서버가 그린 id 가 수화 뒤에도 그대로다(${ssrIds} / ${live})`);
        const hb = await tabsOf(`${name}-bare`), hv = await tabsOf(`${name}-val`);
        check(hb.linked && hb.labelled && hb.shown === '개요 내용' && hv.linked && hv.labelled && hv.shown === '작업 내용', `${name}: 수화 뒤 탭과 패널이 이어져 있다(${JSON.stringify(hb)} ${JSON.stringify(hv)})`);
        await clickTab(`${name}-bare`, 1); await w(150);
        check((await tabsOf(`${name}-bare`)).shown === '작업 내용', `${name}: 수화 뒤 누르면 패널이 바뀐다`);
      }
      const herr = await page.evaluate(() => window.T.hydrateErrors);
      check(herr.length === 0, `id 없는 Tabs 의 수화 불일치가 없다(${herr})`);
      await nav();
    }
    // 짝 문서 뼈대 그대로의 HoverCard·Sidebar(role·id·aria-controls 없음)
    {
      const card = await page.evaluate(() => { const c = document.querySelector('#bl-hover > [popover]'); return c ? c.getAttribute('role') : null; });
      check(card === 'dialog', `role 을 주지 않은 HoverCard 가 그려지고 카드에 role=dialog 가 있다(${card})`);
      const subs = () => page.evaluate(() => [...document.querySelectorAll('#bl-side button')].map(t => {
        const sub = document.getElementById(t.getAttribute('aria-controls') || '');
        return `${t.getAttribute('aria-expanded')}/${sub ? (sub.hidden ? 'h' : 'v') : 'none'}`;
      }).join(' '));
      check(await subs() === 'false/h false/h', `id 없는 Sidebar: 단추마다 제 하위 목록을 가리키고 처음에는 접혀 있다(${await subs()})`);
      await page.evaluate(() => document.querySelectorAll('#bl-side button')[1].click()); await w(150);
      check(await subs() === 'false/h true/v', `id 없는 Sidebar: 둘째 단추는 둘째 목록만 편다(${await subs()})`);
      const bl = (await T()).log.filter(l => /UNCAUGHT BareLinks/.test(l));
      check(bl.length === 0, `뼈대 그대로의 HoverCard·Sidebar 에 끝없는 다시 그리기가 없다(${bl})`);
    }
    // 분할 Tabs: 공급자에 variant 없이 Tabs.Root 의 variant 만으로 분할로 동작한다(표시줄이 고른 탭 끝에서 끝까지)
    {
      const { page: tp, errors: terr } = await open(`/components/Tabs/react.html${q}`, { ready: 'html[data-react-ready]' });
      await tp.waitForTimeout(300);
      const seg = await tp.evaluate(() => {
        const r = document.getElementById('pv-seg');
        const bar = r && r.querySelector('[data-cherrie-part="indicator"]');
        const tab = r && r.querySelector('[role="tab"][aria-selected="true"]');
        if (!bar || !tab) return null;
        const a = bar.getBoundingClientRect(), b = tab.getBoundingClientRect();
        return { variant: r.getAttribute('data-variant'), dx: Math.abs(a.left - b.left), dw: Math.abs(a.width - b.width), w: b.width };
      });
      check(!!seg && seg.variant === 'segmented', `분할 Tabs: Tabs.Root variant 가 data-variant="segmented" 를 단다(${seg && seg.variant})`);
      check(!!seg && seg.w > 0 && seg.dx <= 1 && seg.dw <= 1, `분할 Tabs: 표시줄이 고른 탭을 꽉 채운다(${JSON.stringify(seg)})`);
      terr.forEach(e => fail(`분할 Tabs(React ${v}) 콘솔: ${e}`));
      await tp.close();
    }
    // 폼 안의 Select: 필수 칸을 비운 채 제출하면 트리거로 초점, optgroup 사이 항목은 원본 차례, reset 이면 트리거 글자가 처음 값으로
    const fsText = () => el('fs-sel-trigger', e => e.textContent.trim());
    // 앞 장면에서 남은 서랍을 닫는다(모달 뒤는 누를 수 없다)
    await page.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())); await w(450);
    await tap('#fs-submit'); await w(200);
    check(await page.evaluate(() => document.activeElement && document.activeElement.id) === 'fs-sel-trigger', `필수 Select 를 비운 채 제출하면 트리거로 초점`);
    await page.keyboard.press('ArrowDown'); await w(200);
    const order = await el('fs-sel-list', e => [...e.children].map(c => c.getAttribute('role') === 'group' ? `[${c.textContent.trim()}]` : c.textContent.trim()).join(' '));
    check(order === '선택해 주세요 [개발프론트엔드] 디자인 [개발인프라]', `optgroup 사이의 항목은 원본 차례 그대로(${order})`);
    await page.keyboard.press('End'); await page.keyboard.press('Enter'); await w(200);
    check(await fsText() === '인프라', `고른 값이 트리거에(${await fsText()})`);
    await tap('#fs-reset'); await w(200);
    check(await fsText() === '선택해 주세요' && await el('fs-sel', e => e.value) === '', `폼 reset 이면 트리거 글자도 처음 값으로(${await fsText()})`);

    t = await T();
    errors.forEach(e => fail(`경계(React ${v}) 콘솔: ${e}`));
    t.log.filter(l => /^(ERR|CE|UNCAUGHT)/.test(l)).forEach(l => fail(`경계(React ${v}): ${l}`));
    await page.close();
    console.log(`${results.every(Boolean) && !errors.length ? 'PASS' : 'FAIL'}: 경계 장면(React ${v}) — 확인 ${results.length}개`);
  }
  // 입력 부품의 제어 값 경계(0.2 7단계 input): 같은 값의 $control 은 같은 상태, 알림은 사건마다 한 번, 바로잡은 값은 한 번 요청
  for (const [v, q] of want('edge') ? (quick ? [['19', '']] : [['19', ''], ['18', '?react=18']]) : []) {
    const r = await checkEdgeInput(open, v, q);
    r.problems.forEach(p => fail(p));
    console.log(`${r.problems.length ? 'FAIL' : 'PASS'}: 입력 부품 제어 값 경계(React ${v}) — 확인 ${r.results.length}개`);
  }
  // FilterBar 경계(PR #118 반대 검토 1·2·6): 시트 연 채 묶음 넣고 빼기, 제어 조작부 초기화, 꺼진 MultiSelect 지우기
  for (const [v, q] of want('edge') || want('filterbar-edge') ? [['React 19', ''], ['React 18', '?react=18'], ['React 19 StrictMode', '?strict'], ['React 18 StrictMode', '?react=18&strict']] : []) {
    const r = await checkFilterBarEdge(open, v, q);
    r.problems.forEach(p => fail(p));
    console.log(`${r.problems.length ? 'FAIL' : 'PASS'}: FilterBar 경계(${v}) — 확인 ${r.results.length}개`);
  }

  // 문서의 React 예(README·USING·docs·부품 README 에서 뽑은 그대로): 열고 닫기, id 없는 Tabs, DataTable 정렬·검색, 서버 그리기 뒤 수화
  for (const [v, q] of want('doc') ? (quick ? [['React 19', '']] : [['React 19', ''], ['React 18', '?react=18'], ['React 19 수화', '?ssr'], ['React 18 수화', '?react=18&ssr']]) : []) {
    const r = await checkDocExamples(open, v, q);
    r.problems.forEach(p => fail(p));
    console.log(`${r.problems.length ? 'FAIL' : 'PASS'}: 문서의 React 예(${v}) — 확인 ${r.results.length}개`);
  }

  /* 6. Vue 증명: Vue 연결 층 + Vue 틀로 만든 Dialog. 미리보기의 눌러 보는 두 예만 옮겼으므로(정적 「열린 모양」 예는 없다) 캡처는 견주지 않고 동작만 견준다 */
  if (want('vue')) {
    const noShots = SCENARIOS.Dialog.map(([label, act, o = {}]) => [label, act, { ...o, shot: false }]);
    const r = await compare('Dialog', noShots, { after: '/components/Dialog/vue.html', ready: 'html[data-react-ready]', tag: '-vue', classIgnore: { 'div.cherrie-overlay': 'Vue 증명 쪽은 눌러 보는 두 예만 옮겨 정적 「열린 모양」 예(막만 그린 div)가 없다' } });
    report('Dialog — Vue 3', r);
    // FilterBar: 시트를 body 로 Teleport 하고 묶음을 옮긴다. Vue 는 처리기를 요소에 직접 달아 옮긴 칩의 onClick 이 산다.
    // 칩 상태가 그려지기 전(다음 틱)에 수를 읽는지, 초기화의 두 번째 pick 이 앞 pick 결과를 보는지 본다(실행기 settle 은 Vue 에 주지 않는다)
    if (!pickArg || pickArg.includes('FilterBar')) {
      const rf = await compare('FilterBar', SCENARIOS.FilterBar, { after: '/components/FilterBar/vue.html', ready: 'html[data-react-ready]', tag: '-vue' });
      report('FilterBar — Vue 3', rf);
      // 경계(PR #118 반대 검토 1): 시트가 열린 채 묶음을 끄고 앞에 넣어도 Vue 가 쥔 요소의 자리는 바뀌지 않는다(그릇을 옮긴다)
      const { page, errors } = await open('/components/FilterBar/vue.html', { ready: 'html[data-react-ready]' });
      const at = () => page.evaluate(() => {
        const bar = document.querySelector('[aria-label="주문 도구"]');
        const sheet = document.getElementById(bar.getAttribute('data-sheet') || '');
        const flat = el => [...el.children].flatMap(c => (c.hasAttribute('data-cherrie-anchor') ? [] : c.hasAttribute('data-cherrie-holder') ? [...c.children] : [c]));
        const names = el => flat(el).filter(c => c.hasAttribute('data-narrow')).map(c => c.getAttribute('aria-label')).join();
        const body = sheet && sheet.querySelector('[data-cherrie-part="body"]');
        return `${names(bar)}/${body ? names(body) : ''}/${!!(sheet && sheet.open)}`;
      });
      const seen = [];
      await page.evaluate(() => /** @type {HTMLElement} */ (document.querySelector('[aria-label="주문 도구"] [data-cherrie-part="toggle"]')).click());
      await page.waitForTimeout(400);
      seen.push(await at());
      await page.evaluate(() => window.pvFilterEdge.hidePay());
      await page.waitForTimeout(200);
      seen.push(await at());
      await page.evaluate(() => window.pvFilterEdge.front());
      await page.waitForTimeout(200);
      seen.push(await at());
      await page.evaluate(() => { const b = document.querySelector('[aria-label="주문 도구"]'); /** @type {HTMLElement} */ (document.getElementById(b.getAttribute('data-sheet')).querySelector('[data-cherrie-close]')).click(); });
      await page.waitForTimeout(500);
      seen.push(await at());
      await page.close();
      try {
        assert.deepEqual(seen, ['/상태,결제 수단/true', '/상태/true', '앞/상태/true', '앞,상태//false']);
        assert.deepEqual(errors, []);
        pass('FilterBar 경계(Vue 3) — 시트 연 채 묶음을 끄고 앞에 넣어도 오류 없이, 닫으면 Vue 가 그린 차례로 돌아온다');
      } catch (e) { fail(`FilterBar 경계(Vue 3): ${JSON.stringify(seen)} ${errors.join(' ')}`); }
    }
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
    const vinv = await vp.evaluate(() => ['v-inv-author', 'v-inv-core'].map(i => document.getElementById(i)?.getAttribute('aria-invalid')));
    vcheck(vinv[0] === 'true' && vinv[1] === 'false', `aria-invalid: 작성자 true 는 코어 false 에 덮이지 않고, 표시 없으면 코어 값(${vinv})`);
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
  else console.log(`\nPASS: React 시험${shard ? ` (조각 ${shard.k}/${shard.n})` : only ? ` (${only})` : skipSet.size ? ` (${[...skipSet]} 뺀 나머지)` : ' 전부'}`);
} finally {
  await browser.close();
  srv.close();
}
