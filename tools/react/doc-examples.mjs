// 문서의 React 예를 파일에서 그대로 뽑아 그리고 동작을 본다. test-react.mjs 의 doc 절이 부른다(쪽은 tools/react/doc-examples.html).
// 예를 손으로 옮겨 적지 않는다: 문서를 고치면 시험이 그 글자를 그대로 그린다.
//   표지: 시험할 코드 블록 바로 위 줄에 <!-- doc-example: <이름> --> 를 단다(표지와 울타리 사이에는 빈 줄과 다른 HTML 주석만 둔다).
//   블록 꼴 둘: 구성요소 선언까지 있는 모듈 꼴(export function …)과 조각 꼴(가져오기 줄 + JSX). 조각은 구성요소 하나로 감싼다.
//   꾸러미 이름(package.json 의 name 과 그 exports)은 저장소의 dist/ 로 잇는다. 쓰는 사람이 받는 파일 그대로다("use client" 포함).
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');

/** 시험하는 예: 이름 → 문서 파일(저장소 루트 기준) */
export const EXAMPLES = [
  { name: 'using-dialog', file: 'USING.md' },
  { name: 'readme-dialog', file: 'README.md' },
  { name: 'headless-client', file: 'docs/headless.md' },
  { name: 'headless-server', file: 'docs/headless.md' },
  { name: 'tabs-value', file: 'components/Tabs/README.md' },
  { name: 'datatable-view', file: 'components/DataTable/README.md' }
];

/** 문서가 쓰는 꾸러미 이름들. 지금 이름(package.json)과 문서에 남은 이름을 함께 받는다 */
export const PACKAGE_NAMES = ['cherrie', '@cherrie-labs/ui'];

/**
 * 표지 아래의 코드 블록을 뽑는다. 목록 안에 들여 쓴 블록은 들여쓰기를 걷는다. 표지가 없으면 null
 * @param {string} md @param {string} name @returns {string | null}
 */
export function extractExample(md, name) {
  const lines = md.split('\n');
  const mark = new RegExp(`<!--\\s*doc-example:\\s*${name.replace(/[^a-z0-9-]/gi, '')}\\s*-->`);
  const at = lines.findIndex(l => mark.test(l));
  if (at < 0) return null;
  let i = at + 1;
  // 표지와 울타리 사이: 빈 줄과 다른 HTML 주석만
  while (i < lines.length && (/^\s*$/.test(lines[i]) || /^\s*<!--.*-->\s*$/.test(lines[i]))) i++;
  const open = /^(\s*)(`{3,})\s*(jsx|tsx|js|ts)\s*$/.exec(lines[i] || '');
  if (!open) return null;
  const [, indent, fence] = open;
  const body = [];
  for (i++; i < lines.length; i++) {
    if (lines[i].trim() === fence) return body.map(l => (l.startsWith(indent) ? l.slice(indent.length) : l.trimStart())).join('\n');
    body.push(lines[i]);
  }
  return null;
}

/**
 * 뽑은 블록을 기본 내보내기가 있는 모듈로. 문서의 글자는 고치지 않고 앞뒤에만 더한다.
 *   모듈 꼴: 내보낸 구성요소(대문자로 시작하는 첫 export function·const)를 기본 내보내기로 다시 내보낸다.
 *   조각 꼴: 지시문·가져오기 줄은 위에 두고, 첫 JSX 줄 앞의 문장은 함수 몸에, JSX 는 <>…</> 로 감싸 돌려준다.
 * @param {string} code @returns {string}
 */
export function toModule(code) {
  if (/^\s*export\s+default\b/m.test(code)) return `${code}\n`;
  const named = /^\s*export\s+(?:async\s+)?(?:function|const|class)\s+([A-Z]\w*)/m.exec(code);
  if (named) return `${code}\nexport default ${named[1]};\n`;
  const lines = code.split('\n');
  /** @type {string[]} */
  const head = [];
  let i = 0;
  for (; i < lines.length; i++) {
    const l = lines[i];
    if (/^\s*$/.test(l) || /^\s*["']use client["'];?\s*$/.test(l)) { head.push(l); continue; }
    if (/^\s*import\b/.test(l)) {
      // 여러 줄 가져오기는 from "…" 이나 맨몸 가져오기("…")가 닫을 때까지
      head.push(l);
      while (!/["'];?\s*$/.test(lines[i]) && i + 1 < lines.length) head.push(lines[++i]);
      continue;
    }
    break;
  }
  const rest = lines.slice(i);
  const jsxAt = rest.findIndex(l => /^\s*</.test(l));
  const statements = jsxAt < 0 ? rest : rest.slice(0, jsxAt);
  const jsx = jsxAt < 0 ? [] : rest.slice(jsxAt);
  return `${head.join('\n')}\nexport default function DocExample() {\n${statements.join('\n')}\n  return (<>\n${jsx.join('\n')}\n  </>);\n}\n`;
}

/** 꾸러미 이름 + 하위 경로 → 저장소 파일(package.json 의 exports). css 는 쪽이 따로 부르므로 빈 모듈로 잇는다 */
async function packageAlias(empty) {
  const pkg = JSON.parse(await fs.readFile(path.join(root, 'package.json'), 'utf8'));
  /** @type {Record<string, string>} */
  const alias = {};
  for (const name of new Set([pkg.name, ...PACKAGE_NAMES])) {
    for (const [sub, target] of Object.entries(pkg.exports)) {
      if (sub === './package.json') continue;
      const file = typeof target === 'string' ? target : target.default;
      // 패턴 진입점(./react/* → dist/react/entry/*.js)은 그 폴더의 파일마다 하나씩 잇는다
      if (sub.includes('*')) {
        const dir = path.join(root, path.dirname(file));
        const tail = path.basename(file).split('*')[1];
        for (const f of await fs.readdir(dir)) {
          if (f.endsWith(tail) && !f.endsWith('.d.ts')) alias[`${name}${sub.slice(1).replace('*', f.slice(0, -tail.length))}`] = path.join(dir, f);
        }
        continue;
      }
      alias[`${name}${sub.slice(1)}`] = /\.css$/.test(file) ? empty : path.join(root, file);
    }
  }
  return alias;
}

/**
 * 예를 뽑아 .build/doc/ 에 쓰고 묶는다(build.mjs 가 부른다).
 * 낸 것: doc-examples(-18).js(브라우저), doc-examples-ssr(-18).mjs(node), doc/index.js(이름 → 구성요소, 표지 없는 이름 목록)
 * @param {{ esbuild: any, common: object, r19: object, r18: object, node: object, OUT: string }} env
 */
export async function buildDocExamples({ esbuild, common, r19, r18, node, OUT }) {
  const dir = path.join(OUT, 'doc');
  await fs.rm(dir, { recursive: true, force: true });
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, 'empty.js'), 'export {};\n');
  /** @type {string[]} */
  const found = [];
  /** @type {string[]} */
  const missing = [];
  for (const { name, file } of EXAMPLES) {
    const md = await fs.readFile(path.join(root, file), 'utf8').catch(() => '');
    const code = extractExample(md, name);
    if (code === null) { missing.push(name); continue; }
    await fs.writeFile(path.join(dir, `${name}.jsx`), `// 뽑은 곳: ${file} 의 <!-- doc-example: ${name} -->\n${toModule(code)}`);
    found.push(name);
  }
  const id = n => `Ex${found.indexOf(n)}`;
  await fs.writeFile(path.join(dir, 'index.js'), `${found.map(n => `import ${id(n)} from "./${n}.jsx";`).join('\n')}
export const examples = { ${found.map(n => `${JSON.stringify(n)}: ${id(n)}`).join(', ')} };
export const missing = ${JSON.stringify(missing)};
`);
  const alias = await packageAlias(path.join(dir, 'empty.js'));
  // 문서 예는 React 를 가져오지 않고 JSX 를 쓴다(새 JSX 변환). 뽑은 파일과 쪽은 자동 변환으로 묶는다
  const opts = { ...common, jsx: 'automatic', jsxDev: false, alias, loader: { '.jsx': 'jsx', '.js': 'jsx' } };
  const page = path.join(here, 'pages/doc-examples.jsx');
  const server = path.join(here, 'pages/doc-examples-ssr.jsx');
  await Promise.all([
    esbuild.build({ ...opts, entryPoints: [page], outfile: path.join(OUT, 'doc-examples.js'), format: 'esm', plugins: [r19] }),
    esbuild.build({ ...opts, entryPoints: [page], outfile: path.join(OUT, 'doc-examples-18.js'), format: 'esm', plugins: [r18] }),
    esbuild.build({ ...opts, entryPoints: [server], outfile: path.join(OUT, 'doc-examples-ssr.mjs'), format: 'esm', ...node, plugins: [r19] }),
    esbuild.build({ ...opts, entryPoints: [server], outfile: path.join(OUT, 'doc-examples-ssr-18.mjs'), format: 'esm', ...node, plugins: [r18] })
  ]);
  return { found, missing };
}

/**
 * 쪽을 열어 문서 예의 동작을 본다
 * @param {(url: string, o?: object) => Promise<{ page: import('playwright').Page, errors: string[] }>} open
 * @param {string} v 판 이름(적기용)
 * @param {string} q 주소 뒤 쿼리(?react=18, ?ssr)
 * @returns {Promise<{ results: boolean[], problems: string[] }>}
 */
export async function checkDocExamples(open, v, q) {
  const { page, errors } = await open(`/tools/react/doc-examples.html${q}`, { ready: 'html[data-react-ready]' });
  /** @type {boolean[]} */
  const results = [];
  /** @type {string[]} */
  const problems = [];
  /** @param {boolean} ok @param {string} msg */
  const check = (ok, msg) => { results.push(ok); if (!ok) problems.push(`문서 예(${v}): ${msg}`); };
  const w = (/** @type {number} */ ms) => page.waitForTimeout(ms);
  /** 걸음 하나가 던져도 나머지 예를 본다 @param {string} name @param {() => Promise<void>} fn */
  const step = async (name, fn) => {
    try { await fn(); } catch (e) { check(false, `${name}: 걸음이 멈췄다(${String(/** @type {Error} */ (e).message).split('\n')[0]})`); }
  };
  const info = await page.evaluate(() => ({ missing: window.T.missing, names: window.T.names, ssr: window.T.ssr, ssrError: window.T.ssrError }));
  const has = (/** @type {string} */ n) => info.names.includes(n);

  for (const n of info.missing) check(false, `${n}: 표지 없음(${EXAMPLES.find(e => e.name === n).file} 에 <!-- doc-example: ${n} --> 와 코드 블록이 없다)`);
  if (q.includes('ssr')) check(info.ssr && !info.ssrError, `서버 그리기가 되고 수화로 붙는다(${info.ssrError || (info.ssr ? '' : '서버가 그린 내용이 없다')})`);
  const rendered = await page.evaluate(() => Object.fromEntries(window.T.names.map(n => [n, document.getElementById(`ex-${n}`).childElementCount])));
  for (const n of info.names) check(rendered[n] > 0, `${n}: 그려진 것이 없다`);

  /** 대화상자 하나의 상태 @param {string} n */
  const dlg = n => page.evaluate(name => {
    const sec = document.getElementById(`ex-${name}`);
    const d = sec.querySelector('dialog');
    const a = document.activeElement;
    return {
      open: !!(d && d.open),
      alert: !!(d && (d.getAttribute('role') === 'alertdialog' || d.querySelector('[role="alertdialog"]'))),
      focus: a ? (a.textContent || a.getAttribute('aria-label') || a.tagName).trim() : ''
    };
  }, n);
  /** 예 안에서 대화상자 밖의 첫 단추(여는 단추) @param {string} n */
  const openDialog = n => page.evaluate(name => {
    const sec = document.getElementById(`ex-${name}`);
    const b = [...sec.querySelectorAll('button')].find(x => !x.closest('dialog') && x.getAttribute('aria-haspopup') === 'dialog');
    if (!b) throw new Error('여는 단추가 없다');
    b.focus(); b.click();
  }, n);
  /** 대화상자 안에서 글자나 이름이 맞는 단추 @param {string} n @param {string} label */
  const press = (n, label) => page.evaluate(([name, text]) => {
    const d = document.getElementById(`ex-${name}`).querySelector('dialog');
    const b = [...d.querySelectorAll('button')].find(x => x.textContent.trim() === text || x.getAttribute('aria-label') === text);
    if (!b) throw new Error(`「${text}」 단추가 없다`);
    b.click();
  }, [n, label]);

  /* 1. USING.md 의 위험 확인 대화상자: 열림, role=alertdialog, 첫 초점이 취소, 취소로 닫힘 */
  if (has('using-dialog')) await step('using-dialog', async () => {
    check(!(await dlg('using-dialog')).open, 'using-dialog: 처음에는 닫혀 있다');
    await openDialog('using-dialog');
    await w(300);
    let s = await dlg('using-dialog');
    check(s.open, 'using-dialog: 여는 단추를 누르면 열린다');
    check(s.alert, 'using-dialog: <Dialog alert> 가 role="alertdialog" 를 단다');
    check(s.focus === '취소', `using-dialog: 첫 초점이 취소 단추다(지금 「${s.focus}」)`);
    await press('using-dialog', '취소');
    await w(500);
    s = await dlg('using-dialog');
    check(!s.open, 'using-dialog: 「취소」를 누르면 닫힌다');
  });

  /* 2. README ① 의 대화상자: 열림, X 단추로 닫힘 */
  if (has('readme-dialog')) await step('readme-dialog', async () => {
    await openDialog('readme-dialog');
    await w(300);
    check((await dlg('readme-dialog')).open, 'readme-dialog: 여는 단추를 누르면 열린다');
    await press('readme-dialog', '닫기');
    await w(500);
    check(!(await dlg('readme-dialog')).open, 'readme-dialog: X 단추를 누르면 닫힌다');
  });

  /* docs/headless.md 「서버 구성요소에서 쓰기」의 첫째 길(점 표기 + "use client"): 열리고 「취소」로 닫힌다 */
  if (has('headless-client')) await step('headless-client', async () => {
    await openDialog('headless-client');
    await w(300);
    check((await dlg('headless-client')).open, 'headless-client: 여는 단추를 누르면 열린다');
    await press('headless-client', '취소');
    await w(500);
    check(!(await dlg('headless-client')).open, 'headless-client: 「취소」를 누르면 닫힌다');
  });

  /* 둘째 길(이름 붙은 내보내기): 그대로 그려지고 열린다 */
  if (has('headless-server')) await step('headless-server', async () => {
    await openDialog('headless-server');
    await w(300);
    check((await dlg('headless-server')).open, 'headless-server: 여는 단추를 누르면 열린다');
    await page.keyboard.press('Escape');
    await w(500);
    check(!(await dlg('headless-server')).open, 'headless-server: Esc 로 닫힌다');
  });

  /* 3. Tabs: id 를 손으로 잇지 않은 탭과 패널. 문서 예(tabs-value)와 짝 문서 뼈대 꼴(tabs-literal, 쪽에 직접 적음) */
  const tabsOf = (/** @type {string} */ n) => page.evaluate(name => {
    const sec = document.getElementById(`ex-${name}`);
    const tabs = [...sec.querySelectorAll('[role="tab"]')];
    const panels = [...sec.querySelectorAll('[role="tabpanel"]')];
    const shown = panels.filter(p => !p.hidden);
    const out = sec.querySelector('output');
    return {
      tabs: tabs.length, panels: panels.length,
      shown: shown.map(p => panels.indexOf(p)),
      shownId: shown.length === 1 ? shown[0].id : '',
      labelledby: shown.length === 1 ? shown[0].getAttribute('aria-labelledby') || '' : '',
      selected: tabs.map(t => t.getAttribute('aria-selected') === 'true'),
      controls: tabs.map(t => t.getAttribute('aria-controls') || ''),
      ids: tabs.map(t => t.id),
      output: out ? out.textContent : null
    };
  }, n);
  for (const n of ['tabs-value', 'tabs-literal'].filter(has)) await step(n, async () => {
    const a = await tabsOf(n);
    check(a.tabs >= 2 && a.panels >= 2, `${n}: 탭과 패널이 둘 이상이다(탭 ${a.tabs}, 패널 ${a.panels})`);
    check(a.shown.join() === '0', `${n}: 처음에 첫 패널만 보인다(보이는 패널 ${JSON.stringify(a.shown)})`);
    check(a.selected[0] === true && !!a.controls[0] && a.controls[0] === a.shownId, `${n}: 고른 탭의 aria-controls 가 보이는 패널의 id 다(${JSON.stringify(a.controls[0])} ↔ ${JSON.stringify(a.shownId)})`);
    await page.evaluate(name => { const t = document.getElementById(`ex-${name}`).querySelectorAll('[role="tab"]')[1]; t.focus(); t.click(); }, n);
    await w(200);
    const b = await tabsOf(n);
    check(b.shown.join() === '1', `${n}: 둘째 탭을 누르면 둘째 패널만 보인다(보이는 패널 ${JSON.stringify(b.shown)})`);
    check(b.selected[1] === true && !!b.controls[1] && b.controls[1] === b.shownId, `${n}: 둘째 탭의 aria-controls 가 보이는 패널의 id 다(${JSON.stringify(b.controls[1])} ↔ ${JSON.stringify(b.shownId)})`);
    check(!!b.ids[1] && b.labelledby === b.ids[1], `${n}: 보이는 패널의 aria-labelledby 가 고른 탭의 id 다(${JSON.stringify(b.labelledby)} ↔ ${JSON.stringify(b.ids[1])})`);
    // onValueChange: 예가 받은 값을 <output> 에 적는다(tabs-literal 은 늘, 문서 예는 <output> 이 있을 때)
    if (a.output !== null) check(b.output !== a.output && b.output !== '', `${n}: onValueChange 가 온다(<output> ${JSON.stringify(a.output)} → ${JSON.stringify(b.output)})`);
    else check(n !== 'tabs-literal', `${n}: 값을 적는 <output> 이 없다`);
  });

  /* 4. DataTable: 정렬 단추를 누르면 행 차례가 바뀌고, 검색어를 넣으면 행이 걸러진다 */
  if (has('datatable-view')) await step('datatable-view', async () => {
    const rows = () => page.evaluate(() => [...document.getElementById('ex-datatable-view').querySelectorAll('tbody tr')].filter(r => !r.hidden).map(r => r.textContent.replace(/\s+/g, ' ').trim()));
    const first = await rows();
    check(first.length >= 2, `datatable-view: 행이 둘 이상이다(${first.length})`);
    // 첫 누름이 처음 차례와 같은 오름차순일 수 있다. 열마다 두 번까지 눌러 차례가 바뀌는지 본다
    const sortCount = await page.evaluate(() => document.getElementById('ex-datatable-view').querySelectorAll('thead th button').length);
    check(sortCount > 0, 'datatable-view: 정렬 단추가 있다');
    let changed = false;
    for (let c = 0; c < sortCount && !changed; c++) {
      for (let k = 0; k < 2 && !changed; k++) {
        await page.evaluate(i => { const b = document.getElementById('ex-datatable-view').querySelectorAll('thead th button')[i]; b.focus(); b.click(); }, c);
        await w(250);
        const now = await rows();
        changed = now.join('|') !== first.join('|') && [...now].sort().join('|') === [...first].sort().join('|');
      }
    }
    check(changed, 'datatable-view: 정렬 단추를 누르면 행 차례가 바뀐다(같은 행, 다른 차례)');
    const word = await page.evaluate(() => {
      const cell = document.getElementById('ex-datatable-view').querySelector('tbody tr td, tbody tr th');
      return cell ? cell.textContent.trim() : '';
    });
    const search = page.locator('#ex-datatable-view input[type="search"], #ex-datatable-view [role="searchbox"]').first();
    check(await search.count() > 0 && !!word, 'datatable-view: 검색 칸과 찾을 글자가 있다');
    if (await search.count() > 0 && word) {
      await search.fill(word);
      await w(600);
      const hit = await rows();
      check(hit.length >= 1 && hit.length < first.length && hit.every(r => r.includes(word)), `datatable-view: 「${word}」를 넣으면 그 행만 남는다(${first.length}행 → ${hit.length}행)`);
    }
  });

  /* 5. 콘솔 오류·React 경고·수화 불일치 0 */
  const log = await page.evaluate(() => window.T.log.slice());
  log.forEach((/** @type {string} */ l) => check(false, `쪽 기록: ${l}`));
  errors.forEach(e => check(false, `콘솔: ${e.split('\n')[0]}`));
  check(true, '끝까지 돌았다');
  await page.close();
  return { results, problems };
}
