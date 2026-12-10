// Isolated fixture repository: never writes into the real components directory.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { launchBrowser } from './browser.mjs';
const here = path.dirname(fileURLToPath(import.meta.url));
const fixture = await fs.mkdtemp(path.join(os.tmpdir(), 'armatura-capture-test-'));
async function run(args) {
  return await new Promise((resolve, reject) => {
    // 이 시험의 수(8장 = 컴포넌트 둘 × 1200·390 × 밝음·어두움)는 폭 둘을 기준으로 센다. 기본 폭(1200·700·390)과 따로 둔다
    const child = spawn(process.execPath, [path.join(fixture,'tools/capture/capture.mjs'), ...(args.includes('--widths') ? [] : ['--widths','1200,390']), ...args]);
    let output = '';
    child.stdout.on('data', b => output += b); child.stderr.on('data', b => output += b);
    child.on('error', reject); child.on('exit', code => resolve({ code, output }));
  });
}
try {
  await fs.mkdir(path.join(fixture, 'tools/capture'), {recursive:true});
  await fs.mkdir(path.join(fixture, 'components/Good'), {recursive:true});
  await fs.mkdir(path.join(fixture, 'components/Bad'), {recursive:true});
  for (const name of ['capture.mjs','audit.mjs','images.mjs','layout-tokens.mjs','image-check.mjs','png.mjs','browser.mjs','settle.mjs','zindex.mjs']) await fs.copyFile(path.join(here,name),path.join(fixture,'tools/capture',name));
  await fs.symlink(path.join(here,'node_modules'),path.join(fixture,'tools/capture/node_modules'));
  await fs.writeFile(path.join(fixture,'tokens.css'),'html{--cherrie-bg:white;--cherrie-text:black}');
  await fs.writeFile(path.join(fixture,'components/bundle.css'),'body{margin:0;min-height:100px}');
  // 간격·조작 높이 눈금은 tokens.json 에서만 읽는다(layout-tokens.mjs). 시험 저장소에도 최소한의 토큰을 둔다
  await fs.writeFile(path.join(fixture,'tokens.json'),JSON.stringify({ size:{ tokens:[{name:'control-sm',value:'32px'},{name:'control-md',value:'40px'},{name:'control-lg',value:'48px'}] }, spacing:{ tokens:[0,2,4,6,8,10,12,16,20,24,32,40,48,64].map(n=>({name:'space-'+n,value:n+'px'})) } }));
  await fs.writeFile(path.join(fixture,'components/bundle.js'),'window.bundleReady=true;');
  await fs.writeFile(path.join(fixture,'components/Good/head.js'),'if(!window.bundleReady)throw Error("bundle order");window.headReady=true;');
  await fs.writeFile(path.join(fixture,'components/Good/preview.html'),`<!doctype html><html><head><style>.ok{height:100px;background:white;color:black}</style><script src="head.js"></script></head><body class="ok"><p>정상 글자</p><script>if(!window.headReady||!document.body.classList.contains('ok'))throw Error('preservation');</script></body></html>`);
  await fs.writeFile(path.join(fixture,'components/Bad/preview.html'),`<!doctype html><html><head></head><body><p style="color:#eee;width:2000px">낮은 대비</p><i data-icon="lost"></i><script>console.error('fixture console');throw Error('fixture exception');</script></body></html>`);
  const first = path.join(fixture,'first');
  const initial = await run(['--out',first]);
  assert.equal(initial.code,1,initial.output);
  const report = JSON.parse(await fs.readFile(path.join(first,'report.json')));
  assert.equal(report.summary.total,8);
  assert.equal(report.summary.passed,4);
  for(const c of report.captures.filter(c=>c.component==='Bad')) assert.deepEqual(c.failures,['console','pageerror','overflow','icons','contrast']);
  const identical = await run(['--only','Good','--compare',first,'--out',path.join(fixture,'same')]);
  assert.equal(identical.code,0,identical.output);
  const same = JSON.parse(await fs.readFile(path.join(fixture,'same/report.json')));
  assert(same.captures.every(c=>c.comparison.percent >= 0 && c.comparison.percent <= .5),JSON.stringify(same.captures.map(c=>({condition:c.condition,comparison:c.comparison})),null,2));
  // Replace previous PNGs with black screenshots: all four must be changed, without failing.
  const browser=await launchBrowser();
  try {
    const page=await browser.newPage();
    for(const c of report.captures.filter(c=>c.component==='Good')) {
      await page.setViewportSize({width:c.width,height:900});
      await page.setContent('<body style="margin:0;background:black"></body>');
      await page.screenshot({path:path.join(first,c.image)});
    }
  } finally { await browser.close(); }
  const changed = await run(['--only','Good','--compare',first,'--out',path.join(fixture,'changed')]);
  assert.equal(changed.code,0,changed.output);
  const diff=JSON.parse(await fs.readFile(path.join(fixture,'changed/report.json')));
  assert.equal(diff.summary.changed,4);
  assert(diff.captures.every(c=>c.comparison.percent>99));
  assert((await fs.readFile(path.join(fixture,'changed/index.html'),'utf8')).includes('바뀜'));
  // Layout warnings do not change the default exit code; strict mode opts in.
  await fs.writeFile(path.join(fixture,'components/Good/preview.html'), '<!doctype html><html><head></head><body><button class="cherrie-btn" data-audit-skip="누름 높이: 간격·정렬 경고만 보는 견본" style="height:35px;background:white;color:black">Layout fixture</button></body></html>');
  const advisory = await run(['--only','Good','--out',path.join(fixture,'advisory')]);
  assert.equal(advisory.code,0,advisory.output);
  const advisoryReport=JSON.parse(await fs.readFile(path.join(fixture,'advisory/report.json')));
  assert.equal(advisoryReport.layout.byCategory['control-height'],2);
  assert(advisoryReport.layout.warnings>=2);
  assert.equal(advisoryReport.summary.failed,0);
  const strict = await run(['--only','Good','--layout-strict','--out',path.join(fixture,'strict')]);
  assert.equal(strict.code,1,strict.output);
  // 좁은 폭 검사(auditNarrow)는 관문이다: 390 에서 35px 단추는 「누름 높이」로 실패하고, 1200 은 통과한다
  await fs.writeFile(path.join(fixture,'components/Good/preview.html'), '<!doctype html><html><head></head><body><button class="cherrie-btn" style="height:35px;background:white;color:black">Narrow fixture</button></body></html>');
  const narrow = await run(['--only','Good','--out',path.join(fixture,'narrow')]);
  assert.equal(narrow.code,1,narrow.output);
  const narrowReport=JSON.parse(await fs.readFile(path.join(fixture,'narrow/report.json')));
  assert.deepEqual(narrowReport.captures.filter(c=>c.failures.includes('narrow')).map(c=>c.condition),['light-390']);
  assert.equal(narrowReport.narrow.byCategory['누름 높이'],1);
  const strictReport=JSON.parse(await fs.readFile(path.join(fixture,'strict/report.json')));
  assert.equal(strictReport.summary.failed,2);
  assert(strictReport.captures.filter(c=>c.theme==='light').every(c=>c.failures.includes('layout')));
  const warning=strictReport.captures.find(c=>c.layout?.warnings.length).layout.warnings[0];
  const svg=await fs.readFile(path.join(fixture,'strict',warning.crop),'utf8');
  assert(svg.includes('stroke="#ff2020"'));
  assert((await fs.readFile(path.join(fixture,'strict/index.html'),'utf8')).includes(warning.crop));
  // 쪽 단위 검사: 샘플 쪽의 관문 경고는 기본 실패(종료 코드 1, failures 'page'), --page-advisory 면 경고로만 남는다
  await fs.mkdir(path.join(fixture,'examples/sample-site/demo'), {recursive:true});
  await fs.writeFile(path.join(fixture,'examples/sample-site/demo/capture.json'), JSON.stringify({ pages: [{ name: 'demo-good', path: 'good.html' }, { name: 'demo-bad', path: 'bad.html', note: '<html>에 data-density 가 없다' }] }));
  const samplePage = html => `<!doctype html><html ${html}><head><meta charset="utf-8"><style>body{margin:0;min-height:120px;background:white;color:black}</style></head><body><main><p>샘플 쪽 글</p></main></body></html>`;
  await fs.writeFile(path.join(fixture,'examples/sample-site/demo/good.html'), samplePage('lang="ko" data-density="regular"'));
  await fs.writeFile(path.join(fixture,'examples/sample-site/demo/bad.html'), samplePage('lang="ko"'));
  const gated = await run(['--only','Sample-demo-*','--out',path.join(fixture,'gated')]);
  assert.equal(gated.code,1,gated.output);
  const gatedReport=JSON.parse(await fs.readFile(path.join(fixture,'gated/report.json')));
  assert.equal(gatedReport.page.strict,true);
  for (const c of gatedReport.captures) {
    const bad = c.component==='Sample-demo-bad' && c.theme==='light';
    assert.deepEqual(c.failures, bad ? ['page'] : [], `${c.component} ${c.condition}: ${JSON.stringify(c.page?.warnings)}`);
  }
  assert(gatedReport.captures.find(c=>c.component==='Sample-demo-bad'&&c.condition==='light-1200').page.warnings.some(w=>w.gate&&w.category==='밀도 속성과 섬'));
  const relaxed = await run(['--only','Sample-demo-bad','--page-advisory','--out',path.join(fixture,'relaxed')]);
  assert.equal(relaxed.code,0,relaxed.output);
  const relaxedReport=JSON.parse(await fs.readFile(path.join(fixture,'relaxed/report.json')));
  assert.equal(relaxedReport.page.strict,false);
  assert(relaxedReport.page.gateWarnings>=2 && relaxedReport.summary.failed===0);
  console.log('PASS: HTML 보존·스크립트 순서·4조건·오류 수집·실패 종료·동일/다른 PNG 비교·바뀜 비실패·layout 경고/strict 종료·빨간 상자 확대·샘플 쪽 관문 실패/--page-advisory');
} finally { await fs.rm(fixture,{recursive:true,force:true}); }
