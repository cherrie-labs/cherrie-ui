// 미리보기 예시 코드 시험. 컴포넌트 상세의 예시 틀(examples/sample-site/system/build.py 가 만든 component-docs.js)마다
// 미리보기(preview.html?example=<이름>)와, 그 예시의 코드만 빈 쪽에 붙여 넣은 문서를 800px 에서 그려 견준다.
//   - 붙여 넣은 쪽에 보이는 부품 요소(cherrie-* 클래스, 배치 부품 Stack·Cluster·Grid 제외)가 미리보기보다 크게 적으면 실패
//     (미리보기 조작부 pv-control·결과 칸 pv-out 안의 요소는 코드에 없으므로 세지 않는다)
//   - 붙여 넣은 쪽에서 실행 오류가 나면 실패
// 또 컴포넌트 상세(component.html?name=)의 해야 할 것·하지 말 것 그림 칸(DoDont)을 1200·390px 에서 본다.
//   - 그림 칸이 비었거나(보이는 요소 없음), 가로로 넘치거나(scrollWidth > clientWidth), 그림 속 요소가 칸 밖에 그려지면 실패
// 빌드된 tokens.css·components/bundle.css·bundle.js 와 component-docs.js 를 쓴다(python3 examples/sample-site/system/build.py 먼저).
// --only Button,DataTable 처럼 부품을 고를 수 있다. --cells-only 는 그림 칸만 본다.
// --shard 1/4 처럼 쓰면 부품을 번호순으로 4묶음 나눠 그 첫째 묶음만 본다(CI 가 시간을 나누려고 쓴다. 묶음 4개를 다 돌면 전부와 같다).
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launchBrowser } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const args = process.argv.slice(2);
const onlyArg = args.includes('--only') ? args[args.indexOf('--only') + 1].split(',') : null;
const shardArg = args.includes('--shard') ? args[args.indexOf('--shard') + 1].match(/^(\d+)\/(\d+)$/) : null;
if (args.includes('--shard') && !shardArg) throw new Error('--shard 는 1/4 꼴로 쓴다');
const shard = shardArg ? { k: Number(shardArg[1]), n: Number(shardArg[2]) } : null;
if (shard && !(shard.k >= 1 && shard.k <= shard.n)) throw new Error(`--shard ${shard.k}/${shard.n}: 번호는 1 이상 ${shard.n} 이하`);
const cellsOnly = args.includes('--cells-only'); // 그림 칸만 본다
const src = await fs.readFile(path.join(root, 'examples/sample-site/system/assets/component-docs.js'), 'utf8');
const docs = new Function('window', `${src}; return window.SystemComponentDocs;`)({});
// 부품 이름을 번호순(docs 의 순서)으로 세어 묶음에 나눈다. 새 부품도 어느 묶음에든 든다
const only = shard ? Object.keys(docs).filter((n, i) => i % shard.n === shard.k - 1 && (!onlyArg || onlyArg.includes(n))) : onlyArg;
const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'armatura-example-code-'));
const href = p => pathToFileURL(path.join(root, p)).href;

// 크게 적다: 미리보기의 85% 미만이면서 셋 이상 모자라다. 글자 폭에 따라 한두 개가 줄바꿈으로 갈리는 차이는 넘긴다
const fewer = (a, b) => b < a * 0.85 && a - b >= 3 || (a > 0 && b === 0);

function probe() {
  const LAYOUT = /^cherrie-(root|stack|cluster|grid)(--|$)/;
  let n = 0;
  for (const e of document.body.querySelectorAll('*')) {
    if (!Array.prototype.some.call(e.classList, c => c.startsWith('cherrie-') && !LAYOUT.test(c))) continue;
    if (e.closest('.pv-control, .pv-controls, .pv-out, .pv-result, dialog:not([open]), [popover]:not(:popover-open), [hidden]')) continue;
    const r = e.getBoundingClientRect();
    if (!r.width && !r.height) continue;
    if (getComputedStyle(e).visibility === 'hidden') continue;
    n += 1;
  }
  return n;
}

const browser = await launchBrowser();
const fails = [];
let count = 0;
try {
  const jobs = [];
  for (const [name, d] of Object.entries(docs)) {
    if (only && !only.includes(name)) continue;
    // 그림만 보이는 묶음(data-example-figure: 열린 대화상자를 멈춘 채 그린 것)은 붙여 넣을 코드가 없다. 대신 코드가 정말 비었는지 본다
    if (!cellsOnly) for (const ex of d.examples || []) {
      if (ex.figure) { if (ex.source) fails.push(`${name} / ${ex.name}: 그림만 보이는 묶음인데 코드가 있다`); continue; }
      jobs.push({ name, ex });
    }
  }
  const run = async (job, i) => {
    const page = await browser.newPage({ viewport: { width: 800, height: 900 } });
    const errs = [];
    page.on('pageerror', e => errs.push(String(e).slice(0, 200)));
    // 바깥 라이브러리(mermaid·ELK·marked)를 쓰는 예시는 늦게 그려진다. 나머지도 가짜 서버 응답(600ms)이 끝나도록 1초 기다린다
    const slow = /mermaid|diagram|markdown/i.test(job.ex.source) ? 2500 : 1000;
    try {
      await page.goto(`${href(`components/${job.name}/preview.html`)}?example=${encodeURIComponent(job.ex.name)}`, { waitUntil: 'load' });
      await page.waitForTimeout(slow);
      const a = await page.evaluate(probe);
      errs.length = 0;
      const file = path.join(tmp, `${i}.html`);
      await fs.writeFile(file, `<!doctype html><html lang="ko"><head><meta charset="utf-8"><link rel="stylesheet" href="${href('tokens.css')}"><link rel="stylesheet" href="${href('components/bundle.css')}"><style>html{background:var(--cherrie-bg);color:var(--cherrie-text)}body{margin:0;padding:var(--cherrie-space-16)}</style><script src="${href('components/bundle.js')}"></script></head><body class="cherrie-root">\n${job.ex.source}\n</body></html>`);
      await page.goto(pathToFileURL(file).href, { waitUntil: 'load' });
      await page.waitForTimeout(slow);
      const b = await page.evaluate(probe);
      if (fewer(a, b)) fails.push(`${job.name} 「${job.ex.name}」: 붙여 넣은 코드의 부품 요소 ${b}개 < 미리보기 ${a}개`);
      if (errs.length) fails.push(`${job.name} 「${job.ex.name}」: 붙여 넣은 코드 실행 오류 ${errs[0]}`);
      count += 1;
    } finally {
      await page.close();
    }
  };
  const width = Math.max(2, Math.min(8, os.cpus().length - 4));
  let next = 0;
  await Promise.all(Array.from({ length: width }, async () => {
    while (next < jobs.length) { const i = next++; await run(jobs[i], i); }
  }));
  // 해야 할 것·하지 말 것 그림 칸
  const names = Object.keys(docs).filter(n => (!only || only.includes(n)) && (docs[n].doExample || docs[n].dontExample));
  // 그림 속 DoDont(DoDont 부품 자기 예시)는 세지 않는다. 스크롤 상자 안에서 잘려 보이는 요소는 칸 밖으로 나간 것이 아니다
  const cellProbe = () => [...document.querySelectorAll('.cherrie-do-dont__item')].filter(item => !item.parentElement.closest('.cherrie-do-dont__example')).map(item => {
    const kind = item.classList.contains('cherrie-do-dont__item--dont') ? '하지 말 것' : '해야 할 것';
    const ex = item.querySelector('.cherrie-do-dont__example');
    if (!ex) return { kind, missing: true };
    const box = item.getBoundingClientRect();
    let shown = 0, escaped = '';
    for (const e of ex.querySelectorAll('*')) {
      const r = e.getBoundingClientRect();
      if (!r.width || !r.height || getComputedStyle(e).visibility === 'hidden') continue;
      shown += 1;
      let clip = false;
      for (let a = e.parentElement; a && a !== ex; a = a.parentElement) { const st = getComputedStyle(a); if (st.overflowX !== 'visible' || st.overflowY !== 'visible') { clip = true; break; } }
      if (!clip && !escaped && (r.left < box.left - 1 || r.right > box.right + 1 || r.top < box.top - 1 || r.bottom > box.bottom + 1)) escaped = e.className || e.tagName.toLowerCase();
    }
    return { kind, shown, escaped, over: ex.scrollWidth - ex.clientWidth };
  });
  for (const w of [1200, 390]) {
    const page = await browser.newPage({ viewport: { width: w, height: 900 } });
    try {
      for (const name of names) {
        await page.goto(`${href('examples/sample-site/system/component.html')}?name=${encodeURIComponent(name)}`, { waitUntil: 'load' });
        await page.waitForTimeout(300);
        for (const c of await page.evaluate(cellProbe)) {
          if (c.missing) fails.push(`${name} ${w}px ${c.kind}: 그림 칸이 없다`);
          else if (!c.shown) fails.push(`${name} ${w}px ${c.kind}: 그림 칸이 비었다`);
          else {
            if (c.over > 1) fails.push(`${name} ${w}px ${c.kind}: 그림 칸이 가로로 ${c.over}px 넘친다`);
            if (c.escaped) fails.push(`${name} ${w}px ${c.kind}: 그림 속 ${String(c.escaped).slice(0, 60)} 이(가) 칸 밖에 그려진다`);
          }
        }
      }
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
  await fs.rm(tmp, { recursive: true, force: true });
}
if (fails.length) {
  console.error(fails.join('\n'));
  console.error(`예시 코드 시험 실패 ${fails.length}건 (예시 ${count}개)`);
  process.exit(1);
}
console.log(`예시 코드 시험 통과: 예시 ${count}개를 붙여 넣어 미리보기와 부품 요소 수·실행 오류를 견줬고, 해야 할 것·하지 말 것 그림 칸을 1200·390px 에서 봤다`);
