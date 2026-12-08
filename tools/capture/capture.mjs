#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { launchBrowser, browserKind } from './browser.mjs';
import { settleInit, settle } from './settle.mjs';
import { audit, auditLayout, auditPage, auditNarrow, auditWrap, auditIconStart, auditHitOverlap, auditFrame, PAGE_GATES, NARROW_GATES, WRAP_WARNINGS, FRAME_WARNINGS } from './audit.mjs';
import { auditZIndex, cssFiles } from './zindex.mjs';
import { loadLayoutTokens, bundleClasses, componentReadmes } from './layout-tokens.mjs';
import { eagerImagesInit, loadImages } from './images.mjs';
import { pixelHashes, findRepeat, widthCheck } from './image-check.mjs';
import { stackPNG } from './png.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const args = process.argv.slice(2), options = {};
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--help') { console.log('node tools/capture/capture.mjs [--only A,B,Sample-*] [--changed [base]] [--out folder] [--compare previous-folder] [--widths 1200,700,390] [--jobs N] [--layout-strict] [--page-advisory]'); process.exit(0); }
  if (args[i] === '--layout-strict') { options.layoutStrict = true; continue; }
  // 쪽 단위 검사의 관문 열다섯은 샘플 사이트에서(부품 미리보기는 「절 안 시작선」·「열 폭 불균형」만) 기본 실패다. --page-advisory 는 경고로만 남긴다(옮기는 중인 사이트를 볼 때)
  if (args[i] === '--page-advisory') { options.pageAdvisory = true; continue; }
  // --changed [기준]: 기준(기본 origin/main)과 견줘 바뀐 파일(커밋 안 된 변경 포함)이 닿는 화면만 찍는다
  if (args[i] === '--changed') { options.changed = args[i + 1] && !args[i + 1].startsWith('--') ? args[++i] : 'origin/main'; continue; }
  if (!['--only', '--out', '--compare', '--widths', '--jobs'].includes(args[i]) || !args[i + 1] || args[i + 1].startsWith('--')) throw new Error('알 수 없거나 값이 없는 옵션: ' + args[i]);
  options[args[i].slice(2)] = args[++i];
}
const now = new Date();
const stamp = `${now.getFullYear()}${String(now.getMonth()+1).padStart(2,'0')}${String(now.getDate()).padStart(2,'0')}-${String(now.getHours()).padStart(2,'0')}${String(now.getMinutes()).padStart(2,'0')}`;
const out = path.resolve(options.out || path.join(root, 'out/capture', stamp));
const compare = options.compare ? path.resolve(options.compare) : null;
// 동시에 찍을 쪽 수. 기본은 코어 수에서 넷을 뺀 값(2~8). 12코어에서 잰 결과 8을 넘기면 빨라지지 않고 다른 작업의 CPU 를 다 가져갔다.
const jobs = options.jobs ? Number(options.jobs) : Math.min(8, Math.max(2, os.cpus().length - 4));
if (!Number.isInteger(jobs) || jobs < 1) throw new Error('--jobs 는 1 이상의 정수여야 합니다.');
if (compare === out) throw new Error('--compare 와 --out 은 다른 폴더여야 합니다.');
const available = [];
for (const name of (await fs.readdir(path.join(root, 'components'))).sort()) {
  try { await fs.access(path.join(root, 'components', name, 'preview.html')); available.push(name); } catch {}
}
// Sample site pages are captured as they are served, one entry per URL state (query string).
// Each site folder (commerce/, blog/ …, and the docs site system/) has its own capture.json, with paths relative
// to that folder. examples/sample-site/index.html only redirects to system/index.html, so the folder root has no list
// (a capture.json there would still be read).
const samples = new Map();
const sampleRoot = path.join(root, 'examples/sample-site');
async function readManifest(dir, prefix) {
  try {
    const manifest = JSON.parse(await fs.readFile(path.join(sampleRoot, dir, 'capture.json'), 'utf8'));
    for (const p of manifest.pages) samples.set('Sample-' + prefix + p.name, { url: '/examples/sample-site/' + (dir ? dir + '/' : '') + p.path, note: p.note || '' });
  } catch (error) { if (error.code !== 'ENOENT') throw error; }
}
await readManifest('', '');
// 배치 조립법(examples/layouts)도 쪽처럼 찍는다. 이름은 Layout-<이름>, 주소는 /examples/layouts/<path>
try {
  const manifest = JSON.parse(await fs.readFile(path.join(root, 'examples/layouts/capture.json'), 'utf8'));
  for (const p of manifest.pages) samples.set('Layout-' + p.name, { url: '/examples/layouts/' + p.path, note: p.note || '' });
} catch (error) { if (error.code !== 'ENOENT') throw error; }
try {
  for (const entry of (await fs.readdir(sampleRoot, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))) {
    if (entry.isDirectory() && entry.name !== 'shared') await readManifest(entry.name, '');
  }
} catch (error) { if (error.code !== 'ENOENT') throw error; }
available.push(...samples.keys());
// --changed: 바뀐 파일 → 찍을 화면. 공용 값(토큰·핵심 스크립트·검사기)이 바뀌면 전체, 아니면 닿는 것만
if (options.changed) {
  if (options.only) throw new Error('--changed 와 --only 는 함께 쓰지 않습니다.');
  const { selectChanged } = await import('./changed.mjs');
  const picked = await selectChanged({ root, base: options.changed, components: available.filter(n => !samples.has(n)), samples });
  console.log(`--changed ${options.changed}: 바뀐 파일 ${picked.files.length}개 → ${picked.all ? '전체(' + picked.reason + ')' : '화면 ' + picked.names.length + '개'}`);
  if (!picked.all) {
    if (!picked.names.length) { console.log('찍을 화면이 없습니다.'); process.exit(0); }
    options.only = picked.names.join(',');
  }
}
// --only accepts exact names and a trailing * as a prefix match (Sample-*).
const names = options.only ? [...new Set(options.only.split(',').map(n => n.trim()).filter(Boolean).flatMap(n => n.endsWith('*') ? available.filter(a => a.startsWith(n.slice(0, -1))) : [n]))] : available;
if (!names.length || names.some(n => !available.includes(n))) throw new Error('컴포넌트·샘플 이름을 확인하세요: ' + (options.only || names.join(',')));
await fs.mkdir(out, { recursive: true });
const temporary = await fs.mkdtemp(path.join(os.tmpdir(), 'armatura-capture-'));
const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
// 폭은 1200·700·390 이 기본이다. 700 은 사이드바가 서랍으로 접혔지만 600px 미만 규칙(44px 조작·끝까지 붙기)은 아직 걸리지 않는 폭이다
const widths = (options.widths || '1200,700,390').split(',').map(w => Number(w.trim()));
if (!widths.length || widths.some(w => !Number.isInteger(w) || w < 320)) throw new Error('--widths 는 320 이상 정수를 쉼표로 잇는다: ' + options.widths);
const conditions = widths.flatMap(width => ['light', 'dark'].map(theme => ({ width, theme, id: `${theme}-${width}` })));
const report = { version: 1, startedAt: now.toISOString(), root, output: out, compare, conditions, components: names, samples: Object.fromEntries(names.filter(n => samples.has(n)).map(n => [n, samples.get(n)])), captures: [], notes: ['정지 화면만 검사하며 닫힌 메뉴·대화상자와 상호작용 이후 상태는 열지 않습니다. 주소로 연 겹침(모달·팝오버)이 있는 상태 화면은 창 높이(900, 600px 미만은 844)로만 찍습니다.', '배경 이미지·그라데이션·겹친 형제 요소·가상 요소의 글자는 대비 계산에서 완전히 재현하지 못합니다. unsupported 항목과 캡처를 함께 확인하세요.', '쪽이 조용해질 때(기다리는 타이머·끝나는 애니메이션·요청이 없을 때)까지 기다려 찍습니다. 반복 애니메이션은 끄지 않으며, 있으면 2초 뒤의 프레임을 찍습니다. 픽셀 비교는 글꼴·브라우저·시간 의존 콘텐츠의 영향도 받습니다.'] };
// 간격·조작 높이 눈금은 tokens.json 에서만 읽는다(layout-tokens.mjs). auditLayout·auditPage 가 같은 목록을 쓴다
const layoutTokens = await loadLayoutTokens(root);
// 쪽 단위 검사(auditPage): 샘플 사이트의 밝음 1200·700·390. 부품 미리보기는 밝음 1200·390 에서 시작선 판정 둘과 표·짧은 칸 판정 다섯만(아래 PREVIEW_PAGE_CHECKS). 관문 열다섯(PAGE_GATES)과 이유 없는 건너뛰기는 기본 실패(item.failures 의 'page'),
// 나머지 판정은 끝까지 경고다. --page-advisory 를 주면 관문도 경고로만 남는다
report.page = { strict: !options.pageAdvisory, conditions: ['light-1200', 'light-700', 'light-390'], previewConditions: ['light-1200', 'light-390'], previewChecks: ['절 안 시작선(관문)', '열 폭 불균형(관문)', '같은 관계의 다른 단계(관문, 견본 묶음 사이만)', 'select 화살표 없음(관문)', '시작선 수(경고)', '칸 빈칸(경고)', '긴 짧은 칸(경고)', '표 가로 스크롤(경고)', '열 머리 정렬선(경고)', '그림 틀 빈칸(경고)', 'Template*: 머리표 뒤 글 시작·쌓인 표 빈 이름표·제목 되풀이·도움말 되풀이·감긴 마지막 줄(경고)', '1600 이상(--widths): 한 열 몰림(경고)'], gates: PAGE_GATES, warnings: 0, gateWarnings: 0, byCategory: {}, bySite: {}, skipped: 0, checkedCaptures: 0 };
report.layout = { strict: !!options.layoutStrict, conditions: ['light-1200: all five checks', 'light-390: control-height only'], tokens: layoutTokens, warnings: 0, byCategory: {}, checkedCaptures: 0, textMethod: 'Range.getClientRects() first visual line; multi-line list body group box; native input content-box approximation', scope: 'pv-* layout branches excluded; nested ui-* component starts a fresh scope', notes: ['닫힌 상태와 상호작용 뒤 상태는 검사하지 않습니다.', '텍스트 Range 상자는 글꼴 메트릭 상자이며 실제 잉크 윤곽과 다를 수 있습니다.', 'calc/auto 및 토큰에서 1px 차이는 눈금 밖(계산) 후보로 분류합니다. 원인 확정은 CSS 확인이 필요합니다.'] };
// 줄바꿈 단위 검사(auditWrap): 모든 화면의 밝음 세 폭. 「낱말 안 줄바꿈」·「감긴 마지막 줄」(글 문단) 둘 다 경고다
report.wrap = { conditions: ['light-*'], judgments: WRAP_WARNINGS, warnings: 0, byCategory: {}, checkedCaptures: 0 };
// 틀 검사(audit.mjs auditFrame)와 날 z-index(zindex.mjs, CSS 파일을 한 번 읽는다). 모두 경고이며 실패로 세지 않는다
report.frame = { conditions: ['light-*'], judgments: [...FRAME_WARNINGS, '날 z-index'], warnings: 0, byCategory: {}, checkedCaptures: 0, zindex: await auditZIndex(await cssFiles(root)) };
const pageOptions = { spacing: layoutTokens.spacing, classes: [] };
const PREVIEW_PAGE_CHECKS = ['절 안 시작선', '시작선 수', '칸 빈칸', '긴 짧은 칸', '열 폭 불균형', '표 가로 스크롤', '열 머리 정렬선', '같은 관계의 다른 단계', 'select 화살표 없음', '그림 틀 빈칸'], PREVIEW_PAGE_GATES = ['절 안 시작선', '열 폭 불균형', '같은 관계의 다른 단계', 'select 화살표 없음'];
// 쪽 하나를 통째로 보이는 화면 견본(Template*)은 구성 경고 다섯도 잰다 — 쪽 제목과 첫 묶음 제목이 같은 말(TemplateSettings 「프로필」), 빈 상태와 쪽 머리가 같은 말, 머리표 뒤 글 시작, 쌓인 표 빈 이름표, 칸 도움말과 오류가 같은 말, 카드 격자의 외톨이 끝 줄(TemplateDashboard 영역 카드 3 + 1)
const TEMPLATE_PAGE_CHECKS = [...PREVIEW_PAGE_CHECKS, '머리표 뒤 글 시작', '쌓인 표 빈 이름표', '제목 되풀이', '도움말 되풀이', '감긴 마지막 줄'];
// 예시 틀(Example) 막대의 조작 묶음(테마·폭 분할 선택, 코드, 복사)이 찍은 그림에 실제로 그려졌는지 본다.
// DOM 에는 있는데 그림에서 빠지는 일이 있었다: 여러 쪽을 함께 찍을 때 뒤에 있는 탭의 전체 쪽 그림이 예전 화면 조각으로 채워졌다.
// exampleMarks 는 찍기 직전 조작 묶음의 문서 좌표, inkMissing 은 그 자리에 글자·테두리가 있는지(한 색이 아닌지) 센다.
// 좌표를 못 잰 묶음(접힘·숨김·스크롤 상자 밖)과 그림 밖으로 나간 묶음은 skipped 로 센다(조용히 빠지지 않게).
// 묶음마다 보이는 조작 수(테마·폭·코드·복사)를 DOM 에서 세어, 예시 틀 설정으로 기대한 수보다 적으면 short 로 센다.
// 한계: 다른 예시의 막대가 같은 자리에 찍힌 경우는 글자가 있어 잡지 못한다(test-capture-stable.mjs 가 Example 쪽에서 화소로 본다)
function exampleMarks() {
  let skipped = 0, short = 0, controls = 0;
  // 닫힌 접기(details)·넘침을 자르는 조상 밖으로 나간 부분은 그려지지 않으므로 잘린 상자만 본다
  const marks = [...document.querySelectorAll('.ui-example__controls')].map(el => {
    const root = el.closest('.ui-example');
    if (root) {
      const code = root.querySelector('.ui-example__code');
      const expected = (root.getAttribute('data-themes') !== 'off') + (root.getAttribute('data-widths') !== 'off') + (code ? (code.hidden ? 2 : 1) : 0);
      const seen = [...el.children].filter(c => !c.hidden && getComputedStyle(c).display !== 'none').length;
      controls += seen;
      if (seen < expected) short++;
    }
    if (el.closest('details:not([open]), [hidden], [inert]')) return null;
    let { left, top, right, bottom } = el.getBoundingClientRect();
    for (let a = el.parentElement; a && a !== document.documentElement && a !== document.body; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (s.visibility === 'hidden' || Number(s.opacity) === 0) return null;
      if (s.overflowX !== 'visible' || s.overflowY !== 'visible') {
        const c = a.getBoundingClientRect();
        left = Math.max(left, c.left); top = Math.max(top, c.top); right = Math.min(right, c.right); bottom = Math.min(bottom, c.bottom);
      }
    }
    return { x: Math.round(left + scrollX), y: Math.round(top + scrollY), w: Math.round(right - left), h: Math.round(bottom - top) };
  }).filter(r => { const ok = r && r.w > 8 && r.h > 8; if (!ok) skipped++; return ok; });
  return { marks, skipped, short, controls };
}
async function inkMissing({ src, marks }) {
  const img = new Image(); img.src = src; await img.decode();
  const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
  const ctx = c.getContext('2d', { willReadFrequently: true }); ctx.drawImage(img, 0, 0);
  const missing = [], outside = [];
  for (const m of marks) {
    if (m.y < 0 || m.x < 0 || m.y + m.h > c.height || m.x + m.w > c.width) { outside.push(m); continue; }
    const d = ctx.getImageData(m.x, m.y, m.w, m.h).data;
    let differ = 0;
    for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - d[0]) + Math.abs(d[i + 1] - d[1]) + Math.abs(d[i + 2] - d[2]) > 48) differ++;
    if (differ / (m.w * m.h) < 0.02) missing.push(m);
  }
  return { missing, outside: outside.length };
}
// 열린 겹침(모달 대화상자·서랍·시트, 열린 팝오버·메뉴)이 있는 상태 화면. 이런 쪽은 창 높이 그대로 찍는다.
// 전체 쪽으로 찍으면 고정 위치 막이 첫 화면(900px)까지만 덮고 시트가 쪽 중간에 떴다. 창을 늘리거나 스크롤을 되돌리면
// 메뉴·팝오버가 resize·scroll 에 닫혀(보드 오른쪽 클릭 메뉴) 열린 상태를 찍지 못했다
function openOverlays() {
  return [...document.querySelectorAll('dialog, [popover]')]
    .filter(el => el.matches('dialog:modal, :popover-open'))
    .filter(el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'; })
    .map(el => el.id ? '#' + el.id : '.' + (el.classList[0] || el.tagName.toLowerCase()));
}
// 앵커(#…)·포커스·scrollIntoView 로 내려간 쪽을 맨 위로 되돌린다. 앱 틀은 본문 칸이 스크롤하므로 그 칸도 되돌린다.
// 전체 쪽 그림은 고정·sticky 요소를 지금 스크롤 자리에 그려, 내려간 채 찍으면 상단 막대·옆 칸이 쪽 중간에 박혔다
function scrollHome() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  for (const m of document.querySelectorAll('.ui-app-shell__main, .ui-frame[data-scroll="regions"] > [data-region]')) m.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  return new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}
function scrollState() {
  // 영역 틀(ui-frame data-scroll="regions")은 영역마다 스크롤한다. 가장 많이 내려간 영역의 값을 main 으로 남긴다
  const mains = document.querySelectorAll('.ui-app-shell__main, .ui-frame[data-scroll="regions"] > [data-region]');
  return { x: Math.round(scrollX), y: Math.round(scrollY), main: Math.max(0, ...[...mains].map(m => Math.round(m.scrollTop))) };
}
// 전체 쪽 그림은 화면 아래에 붙은 막대(구매 단추 줄 등)를 첫 화면 바닥(900·844px)에 그려 쪽 중간을 가렸다.
// 끝까지 스크롤했을 때처럼 옮긴다: 고정(fixed) 막대는 쪽 맨 아래로, 아래에 붙는 sticky 막대는 제 흐름 자리로. 옮긴 수를 돌려준다
function dropBottomBars() {
  const delta = document.documentElement.scrollHeight - innerHeight;
  if (delta <= 1) return 0;
  let moved = 0;
  for (const el of document.body.querySelectorAll('*')) {
    const s = getComputedStyle(el);
    if (s.display === 'none') continue;
    if (s.position === 'sticky' && s.bottom !== 'auto' && s.top === 'auto') {
      el.style.setProperty('position', 'relative', 'important');
      el.style.setProperty('bottom', 'auto', 'important');
      moved++;
      continue;
    }
    if (s.position !== 'fixed') continue;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height || r.top < innerHeight / 2 || r.bottom < innerHeight - 120) continue;
    el.style.setProperty('top', 'auto', 'important');
    el.style.setProperty('bottom', `${(parseFloat(s.bottom) || 0) - delta}px`, 'important');
    moved++;
  }
  return moved;
}
// Mermaid 틀(.ui-mermaid)은 화면에 들어올 때 그린다. 전체 쪽 캡처는 스크롤하지 않아 첫 화면 밖 틀이 뼈대(Skeleton)로 남았다.
// 아직 안 그린 틀(data-state="idle")을 그리게 하고, 모든 틀이 drawn 이나 error 가 될 때까지 기다린다(쪽·iframe 모두)
async function settleMermaid(page, timeout = 20000) {
  const result = { total: 0, drawn: 0, error: 0, pending: 0 };
  for (const frame of page.frames()) {
    let n = 0;
    try { n = await frame.evaluate(() => { const els = [...document.querySelectorAll('.ui-mermaid')]; for (const el of els) if ((el.getAttribute('data-state') || 'idle') === 'idle') el.__armaturaMermaid?.redraw(); return els.length; }); } catch { continue; }
    if (!n) continue;
    await frame.waitForFunction(() => [...document.querySelectorAll('.ui-mermaid')].every(el => ['drawn', 'error'].includes(el.getAttribute('data-state'))), null, { timeout }).catch(() => {});
    // 막 그린 그림은 나타나는 움직임(ui-mermaid__rendered)으로 흐리게 시작한다. 끝날 때까지 기다려야 대비 검사와 그림이 맞다
    await frame.evaluate(() => Promise.race([
      Promise.all([...document.querySelectorAll('.ui-mermaid')].flatMap(el => el.getAnimations({ subtree: true })).filter(a => a.effect?.getComputedTiming().iterations !== Infinity).map(a => a.finished.catch(() => {}))),
      new Promise(resolve => setTimeout(resolve, 3000)),
    ])).catch(() => {});
    const c = await frame.evaluate(() => [...document.querySelectorAll('.ui-mermaid')].map(el => el.getAttribute('data-state') || 'idle')).catch(() => []);
    result.total += c.length; result.drawn += c.filter(x => x === 'drawn').length; result.error += c.filter(x => x === 'error').length;
    result.pending += c.filter(x => x !== 'drawn' && x !== 'error').length;
  }
  return result.total ? result : null;
}
// Chrome 은 16,384px 보다 긴 전체 쪽 그림에서 그 아래를 쪽 맨 위 조각으로 다시 채웠다. 그보다 긴 쪽은 16,000px 씩 잘라 찍어 잇는다(png.mjs)
const PIECE = 16000;
// 설치된 Chrome 으로 띄웠을 때만 찍기(screenshot)를 차례로 세운다(serialShots). 불러오기·기다리기·검사는 그대로 동시에 한다.
// Chrome 에서는 여러 탭이 동시에 전체 쪽을 찍으면 화면 밖 부분이 다른 탭·예전 크기의 조각으로 채워졌다.
// 전용 브라우저(chromium-headless-shell)는 63장을 잠금 없이 8개 동시에 찍어도 차이가 재촬영 흔들림 수준이라 세우지 않는다
let shotQueue = Promise.resolve(), serialShots = true;
function shotLock(task) {
  if (!serialShots) return task();
  const run = shotQueue.then(task, task);
  shotQueue = run.catch(() => {});
  return run;
}
let browser, server;
const contexts = new Set();
const files = new Map();
try {
  // Freeze shared built assets for one run, even if another worker rebuilds them.
  report.resources = {};
  for (const relative of ['tokens.css','components/bundle.css','components/bundle.js']) {
    const bytes = await fs.readFile(path.join(root,relative));
    const target = path.join(temporary,path.basename(relative));
    await fs.writeFile(target,bytes); files.set('/'+relative,target);
    report.resources[relative] = { sha256: createHash('sha256').update(bytes).digest('hex'), bytes: bytes.length };
  }
  pageOptions.classes = bundleClasses(await fs.readFile(files.get('/components/bundle.css'), 'utf8'), await fs.readFile(files.get('/components/bundle.js'), 'utf8'), await componentReadmes(root));
  for (const name of names.filter(n => !samples.has(n))) {
    const preview = await fs.readFile(path.join(root, 'components', name, 'preview.html'), 'utf8');
    for (const condition of conditions) {
      // Preserve the complete preview, including head scripts, CDN links and body attributes.
      let html = preview.replace(/<html\b([^>]*)>/i, (_, attrs) => `<html${attrs.replace(/\sdata-theme\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')} data-theme="${condition.theme}">`);
      html = html.replace(/<head\b[^>]*>/i, match => `${match}\n<base href="/components/${encodeURIComponent(name)}/"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><link rel="stylesheet" href="/tokens.css"><link rel="stylesheet" href="/components/bundle.css"><style>html{background:var(--bg);color:var(--text)}</style><script src="/components/bundle.js"></script>`);
      const key = `${name}-${condition.id}.html`, filename = path.join(temporary, key);
      await fs.writeFile(filename, html); files.set('/harness/' + key, filename);
    }
  }
  server = http.createServer(async (req, res) => {
    try {
      const url = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      let filename = files.get(url);
      if (!filename) {
        const base = url.startsWith('/capture/') ? out : url.startsWith('/baseline/') && compare ? compare : root;
        const relative = base === root ? url.slice(1) : url.split('/').slice(2).join('/');
        filename = path.resolve(base, relative);
        if (!filename.startsWith(base + path.sep)) { res.writeHead(403); res.end(); return; }
      }
      const mime = { '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript', '.png':'image/png', '.svg':'image/svg+xml', '.json':'application/json' }[path.extname(filename)] || 'application/octet-stream';
      const bytes = await fs.readFile(filename); res.writeHead(200, { 'Content-Type': mime }); res.end(bytes);
    } catch { res.writeHead(404); res.end('Not found'); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const origin = `http://127.0.0.1:${server.address().port}`;
  browser = await launchBrowser();
  report.browser = browser.version();
  serialShots = browserKind(browser) !== 'headless-shell';
  report.shots = { browser: browserKind(browser), serial: serialShots };
  // 쪽마다 따로 연 컨텍스트에서 찍는다. 한 컨텍스트를 함께 쓰면 같은 사이트의 다른 쪽이 localStorage 를 바꿔
  // 같은 상태 화면이 조건마다 달라졌다(store-checkout-done 이 어떤 조건에서는 빈 장바구니로 찍혔다)
  async function jobContext(job) {
    const ctx = await browser.newContext({ viewport: { width: job.width, height: job.height }, colorScheme: job.theme, reducedMotion: 'no-preference', locale: 'ko-KR', timezoneId: 'Asia/Seoul' });
    // 지연 로딩 사진: 문서에 들어오는 img 를 그 자리에서 eager 로 바꾼다(데이터를 받은 뒤 그리는 샘플 포함). images.mjs
    await ctx.addInitScript(eagerImagesInit);
    // 쪽 스크립트의 짧은 setTimeout·requestAnimationFrame 을 센다(settle.mjs). 데이터를 늦게 넘겨 그리는 샘플을 고정 2초 없이 기다린다
    await ctx.addInitScript(settleInit);
    // Actually fetch Google Fonts and external CDN resources; bound a stalled network.
    await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, async route => {
      try { await route.fulfill({ response: await route.fetch({ timeout: 15000 }) }); }
      catch { await route.abort('timedout').catch(() => {}); }
    });
    contexts.add(ctx);
    return ctx;
  }
  // 창 높이: 600px 미만(390)은 휴대폰 화면 높이 844, 그 위는 900. 겹침이 열린 상태 화면은 이 높이로만 찍는다
  const queue = names.flatMap(name => conditions.map(condition => ({ name, ...condition, height: condition.width < 600 ? 844 : 900 })));
  // 브라우저가 도중에 죽으면(다른 캡처와 겹친 부하 등) 다음 쪽의 컨텍스트 열기가 실패해 실행 전체가 report.json 없이 끝났다.
  // 끊겼으면 한 번만 다시 띄운다(동시 작업이 함께 기다린다). 그래도 못 열면 그 쪽만 capture 실패로 남기고 이어 간다
  let relaunching = null;
  async function openPage(job) {
    for (let attempt = 0; ; attempt++) {
      const used = browser;
      try { const ctx = await jobContext(job); return { ctx, page: await ctx.newPage() }; }
      catch (error) {
        if (attempt || used.isConnected()) throw error;
        if (browser === used) relaunching ||= launchBrowser().then(b => { browser = b; serialShots = browserKind(b) !== 'headless-shell'; report.shots.serial ||= serialShots; report.browserRelaunched = (report.browserRelaunched || 0) + 1; }).finally(() => { relaunching = null; });
        await relaunching;
      }
    }
  }
  async function run() {
    while (queue.length) {
      const job = queue.shift();
      const sample = samples.get(job.name);
      const item = { component: job.name, kind: sample ? 'sample' : 'component', url: sample?.url, condition: job.id, theme: job.theme, width: job.width, image: `${job.name}-${job.id}.png`, consoleErrors: [], pageErrors: [], networkFailures: [], fonts: null, comparison: null };
      let ctx, page;
      try { ({ ctx, page } = await openPage(job)); }
      catch (error) {
        item.captureError = error.message; item.failures = ['capture']; item.passed = false;
        report.captures.push(item);
        console.log(`${report.captures.length}/${names.length * conditions.length} ${job.name} ${job.id}: capture`);
        continue;
      }
      page.on('console', message => { if (message.type() === 'error') item.consoleErrors.push(message.text()); });
      page.on('pageerror', error => item.pageErrors.push(error.message));
      // 끝나지 않은 요청은 기다리기(settle)가 센다
      const requests = new Set();
      page.on('request', request => requests.add(request));
      page.on('requestfinished', request => requests.delete(request));
      page.on('requestfailed', request => { requests.delete(request); item.networkFailures.push({ url: request.url(), error: request.failure()?.errorText }); });
      try {
        // Samples carry no data-theme, so the system setting picks the theme, as in a real product.
        await page.emulateMedia({ colorScheme: job.theme });
        await page.goto(sample ? origin + encodeURI(sample.url) : `${origin}/harness/${job.name}-${job.id}.html`, { waitUntil: 'load', timeout: 45000 });
        item.fonts = await page.evaluate(async () => {
          await Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 10000))]);
          return { status: document.fonts.status, faces: [...document.fonts].map(f => ({ family: f.family, status: f.status })) };
        });
        // 예전의 고정 2초 대신 쪽이 조용해질 때까지 기다린다(settle.mjs). 조용해진 뒤에도 반복 애니메이션이 돌면 2초 뒤의 프레임을 찍는다
        item.settle = await settle(page, requests);
        // 스크립트가 늦게 그린 쪽(문서 사이트 상세의 예시 틀)은 iframe 이 늦게 생긴다. 한 번 더 eager 로 바꾸고 기다린 뒤 높이 알림을 받는다
        const late = await loadImages(page);
        if (late.frames) await page.waitForTimeout(1500);
        item.mermaid = await settleMermaid(page);
        const overlays = await page.evaluate(openOverlays);
        item.shot = overlays.length ? { mode: 'viewport', overlays } : { mode: 'full' };
        if (sample && !overlays.length) {
          // 앱 틀은 본문 칸 안에서 스크롤한다. 본문 칸이 더 스크롤하지 않을 만큼 창을 늘린다(최대 6000px).
          // 본문 칸 아래의 아래 탭 막대 높이까지 더한다(예전에는 본문 높이만 더해 막대가 본문 끝 57px 을 덮었다)
          for (let i = 0; i < 3; i++) {
            // 영역 틀(ui-frame data-scroll="regions")은 영역마다 스크롤하므로 가장 길게 남은 영역만큼 늘린다
            const need = await page.evaluate(() => { const ms = [...document.querySelectorAll('.ui-app-shell__main, .ui-frame[data-scroll="regions"] > [data-region]')]; return ms.length ? Math.max(...ms.map(m => Math.ceil(innerHeight + m.scrollHeight - m.clientHeight))) : 0; });
            const now = page.viewportSize().height;
            if (need <= now || now >= 6000) break;
            item.viewportHeight = Math.min(need, 6000);
            await page.setViewportSize({ width: job.width, height: item.viewportHeight });
            await page.waitForTimeout(400);
          }
        }
        if (!overlays.length) await page.evaluate(scrollHome);
        // 데이터를 받은 뒤 그린 사진·iframe 까지 모두 불러온 다음 검사하고 찍는다. 스크롤하지 않으므로 기다릴 것은 decode 와 load 뿐이다
        item.images = await loadImages(page);
        item.audit = await page.evaluate(audit);
        // 간격·정렬은 밝음 1200(다섯 판정)과 밝음 390(조작 높이만)에서만 잰다. 다른 폭은 화면 검사만 한다
        if (job.theme === 'light' && (job.width === 1200 || job.width === 390)) item.layout = await page.evaluate(auditLayout, { ...layoutTokens, heightOnly: job.width === 390 });
        // 줄 맨 앞 아이콘 시작선: 밝음 1200·390 의 모든 화면(부품 미리보기와 샘플 쪽). 바탕 없는 단추의 아이콘이 줄 시작선보다 들어가 있으면 실패다(audit.mjs auditIconStart)
        if (job.theme === 'light' && (job.width === 1200 || job.width === 390)) item.iconStart = await page.evaluate(auditIconStart);
        // 누름 범위 겹침: 밝음 390 의 모든 화면. 좁은 폭에서 ::after 로 넓힌 이웃 단추의 누름 범위가 한 단추의 보이는 면까지 겹치면 실패다(audit.mjs auditHitOverlap)
        if (job.theme === 'light' && job.width === 390) item.hitOverlap = await page.evaluate(auditHitOverlap);
        // 쪽 단위 검사는 샘플 사이트의 밝음 1200·700·390 에서만 잰다(탐침을 잠깐 넣었다 지운다. 찍기 전에 끝난다)
        if (sample && job.theme === 'light' && [1200, 700, 390].includes(job.width)) item.page = await page.evaluate(auditPage, pageOptions);
        // 부품 미리보기(밝음 1200·390)에는 시작선 판정 둘과 표·짧은 칸 판정 다섯만 돈다. 「절 안 시작선」·「열 폭 불균형」은 관문(실패), 나머지는 경고다 —
        // 미리보기는 견본을 휴대폰 틀·가운데 좁은 틀·나란한 칸에 놓아 덩어리 상자의 x 가 일부러 여럿이다(덩어리 안 글자 시작은 그래도 하나여야 한다)
        else if (!sample && job.theme === 'light' && (job.width === 1200 || job.width === 390)) {
          item.page = await page.evaluate(auditPage, { ...pageOptions, only: /^Template/.test(job.name) ? TEMPLATE_PAGE_CHECKS : PREVIEW_PAGE_CHECKS, previews: true });
          item.page.scope = 'preview';
          for (const w of item.page.warnings) w.gate = PREVIEW_PAGE_GATES.includes(w.category);
        }
        // 넓은 화면(--widths 로 1600 이상을 찍을 때)은 「한 열 몰림」 하나만 잰다(경고). 다른 쪽 판정은 1200·700·390 기준이라 돌리지 않는다
        else if (job.theme === 'light' && job.width >= 1600) {
          item.page = await page.evaluate(auditPage, { ...pageOptions, only: ['한 열 몰림'], previews: !sample });
          item.page.scope = 'wide';
          for (const w of item.page.warnings) w.gate = false;
        }
        // 좁은 폭 검사(칸 넘침·누름 높이·390px 수렴)는 부품 미리보기와 샘플 사이트의 밝음 모든 폭에서 잰다. 셋 모두 관문이라 걸리면 실패다(item.failures 의 'narrow')
        if (job.theme === 'light') item.narrow = await page.evaluate(auditNarrow, { preview: !sample });
        if (job.theme === 'light') item.wrap = await page.evaluate(auditWrap);
        // 틀 검사(영역 겹침·접기 일치·뜬 면이 맨 위·선 맞춤): 밝음의 모든 폭. 지금은 모두 경고다(README 「틀 검사」)
        if (job.theme === 'light') item.frame = await page.evaluate(auditFrame);
        // 아래 막대 옮기기는 검사가 끝난 뒤에 한다. 먼저 옮기면 sticky 막대가 쪽 흐름의 형제로 바뀌어
        // 쪽 검사가 실제 화면에 없는 간격(막대 위 31px)을 결함으로 잡았다(Sample-store-product 390)
        if (!overlays.length) { await page.evaluate(scrollHome); item.shot.bottomBars = await page.evaluate(dropBottomBars); }
        const { marks, skipped: marksSkipped, short: controlsShort, controls: controlsSeen } = await page.evaluate(exampleMarks);
        // 설치된 Chrome 으로 띄웠으면 한 번에 한 쪽만, 앞으로 꺼내 찍는다(shotLock·bringToFront). 여러 탭이 동시에 전체 쪽(fullPage)을 찍으면 Chrome 이 화면 밖 부분을 다른 탭·예전 크기의 조각으로 채운 그림을 돌려줬다.
        // 위 800px 쯤 되는 띠가 아래로 되풀이되거나 700px 쪽에 1200px 배치의 조각이 섞였고, 그 자리의 예시 틀 막대가 조작 묶음 없이 보이거나 다른 예시 막대로 바뀌었다.
        // 전용 브라우저는 둘 다 하지 않는다. 섞임은 아래 그림 판정(image-repeat·image-width·example-controls)이 계속 본다.
        // 찍기 직전과 직후의 스크롤 자리를 함께 남긴다(찍을 때 scrollY 0 판정)
        const shoot = ({ fullPage, truncate }) => shotLock(async () => {
          if (serialShots) await page.bringToFront();
          const before = await page.evaluate(scrollState);
          let png;
          const size = fullPage ? await page.evaluate(() => ({ w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight })) : null;
          if (fullPage && size.h > PIECE) {
            const pieces = [];
            for (let y = 0; y < size.h; y += PIECE) pieces.push(await page.screenshot({ animations: 'allow', timeout: 30000, fullPage: true, clip: { x: 0, y, width: size.w, height: Math.min(PIECE, size.h - y) } }));
            png = stackPNG(pieces);
            item.imagePieces = pieces.length;
          } else png = await page.screenshot({ animations: 'allow', timeout: 30000, fullPage: Boolean(fullPage) });
          if (truncate) item.imageTruncated = truncate;
          await fs.writeFile(path.join(out, item.image), png);
          return { png, scroll: [before, await page.evaluate(scrollState)] };
        });
        // 아주 긴 쪽(Catalog 390 은 약 27,000px)은 Chrome 이 한 장으로 못 찍을 때가 있다. 전체 실행 중 부하가 클 때는 19,000px 쪽도 가끔 실패한다. 1초 쉬고 한 번 더 찍고, 그래도 안 되면 위 12,000px, 다시 안 되면 6,000px 만 찍고 표시한다.
        // 검사(audit·layout)는 이미 쪽 전체 DOM 에서 끝났으므로 그림만 잘린다. 겹침이 열린 쪽은 처음부터 창 높이로 찍는다
        const full = !overlays.length;
        const attempts = [
          { wait: 0, fullPage: full },
          { wait: 1000, fullPage: full },
          ...(full ? [{ wait: 1000, height: 12000 }, { wait: 1000, height: 6000 }] : []),
        ];
        let shot, lastError;
        for (const attempt of attempts) {
          try {
            if (attempt.wait) await page.waitForTimeout(attempt.wait);
            if (attempt.height) await page.setViewportSize({ width: page.viewportSize().width, height: attempt.height });
            shot = await shoot({ fullPage: attempt.fullPage, truncate: attempt.height });
            break;
          } catch (error) { lastError = error; }
        }
        if (!shot) throw lastError;
        // 찍은 그림 판정. 하나라도 걸리면 1초 쉬고 다시 찍는다(두 번까지). 그래도 걸리면 실패로 남긴다.
        //  - 그림 폭 = 요청 폭: 가로 넘침(overflow 실패로 이미 센다)이 없는데 폭이 다르면 다른 크기 화면의 그림이다
        //  - 같은 띠 반복 없음: 위 띠·왼쪽 띠가 그림 다른 자리에 그대로 다시 나온다(image-check.mjs)
        //  - 찍을 때 scrollY 0: 전체 쪽 그림을 찍기 직전·직후에 창과 앱 틀 본문 칸의 스크롤이 0 이다
        //  - 예시 틀 조작 묶음(exampleMarks)이 그림에 그려졌다
        if (marks.length || marksSkipped || controlsShort) item.exampleControls = { checked: marks.length, missing: 0, retried: 0, skipped: marksSkipped, controls: controlsSeen, short: controlsShort };
        for (let retry = 0; ; retry++) {
          const hashes = await page.evaluate(pixelHashes, `${origin}/capture/${encodeURIComponent(item.image)}?${retry}`);
          const repeat = findRepeat(hashes);
          const scrolled = full && shot.scroll.some(s => s.x || s.y || s.main);
          item.imageCheck = { ...widthCheck(shot.png, job.width, item.audit?.overflow), repeat, scroll: shot.scroll, scrollOk: !scrolled, retried: retry };
          let inkOk = true;
          if (marks.length) {
            const { missing, outside } = await page.evaluate(inkMissing, { src: `${origin}/capture/${encodeURIComponent(item.image)}?${retry}`, marks });
            item.exampleControls.checked = marks.length - outside; item.exampleControls.skipped = marksSkipped + outside;
            item.exampleControls.missing = missing.length; item.exampleControls.at = missing.map(m => [m.x, m.y, m.w, m.h]);
            item.exampleControls.retried = retry;
            inkOk = !missing.length;
          }
          if ((item.imageCheck.widthOk && !repeat && !scrolled && inkOk) || retry === 2) break;
          await page.waitForTimeout(1000);
          if (scrolled) await page.evaluate(scrollHome);
          shot = await shoot({ fullPage: full && !item.imageTruncated, truncate: item.imageTruncated });
        }
        const png = shot.png;
        item.imageSize = { width: png.readUInt32BE(16), height: png.readUInt32BE(20) };
        if (compare) {
          try {
            await fs.access(path.join(compare, item.image));
            item.comparison = await page.evaluate(async ({ current, previous }) => {
              async function load(src) { const img = new Image(); img.src = src; await img.decode(); return img; }
              const [a, b] = await Promise.all([load(current), load(previous)]);
              const w = Math.max(a.naturalWidth, b.naturalWidth), h = Math.max(a.naturalHeight, b.naturalHeight);
              function pixels(img) { const c = document.createElement('canvas'); c.width = w; c.height = h; const ctx = c.getContext('2d', {willReadFrequently:true}); ctx.drawImage(img, 0, 0); return ctx.getImageData(0, 0, w, h).data; }
              const ap = pixels(a), bp = pixels(b); let changed = 0;
              for (let i = 0; i < ap.length; i += 4) if (ap[i] !== bp[i] || ap[i+1] !== bp[i+1] || ap[i+2] !== bp[i+2] || ap[i+3] !== bp[i+3]) changed++;
              const percent = changed / (w * h) * 100;
              return { percent, changed: percent > .5, changedPixels: changed, totalPixels: w*h, currentSize: [a.naturalWidth,a.naturalHeight], previousSize: [b.naturalWidth,b.naturalHeight] };
            }, { current: `${origin}/capture/${encodeURIComponent(item.image)}`, previous: `${origin}/baseline/${encodeURIComponent(item.image)}` });
          } catch (error) { item.comparison = { error: error.message, missingOrUnreadable: true }; }
        }
      } catch (error) { item.captureError = error.message; }
      finally { await page.close(); await ctx.close().catch(() => {}); contexts.delete(ctx); }
      item.failures = [];
      if (item.captureError) item.failures.push('capture');
      if (item.exampleControls?.missing) item.failures.push('example-controls');
      // 그림 판정(위 「찍은 그림 판정」). 다시 찍어도 남으면 실패다
      if (item.imageCheck && !item.imageCheck.widthOk) item.failures.push('image-width');
      if (item.imageCheck?.repeat) item.failures.push('image-repeat');
      if (item.imageCheck && !item.imageCheck.scrollOk) item.failures.push('scroll');
      // Mermaid 뼈대 남음: 20초 기다려도 drawn·error 가 아닌 틀이 있다
      if (item.mermaid?.pending) item.failures.push('mermaid');
      if (item.consoleErrors.length) item.failures.push('console');
      if (item.pageErrors.length) item.failures.push('pageerror');
      // 표지(Cover)는 960px 고정 그림을 페이지가 줄여 보이는 규약이라 넘침을 보지 않는다
      if (item.audit?.overflow && item.component !== 'Cover') item.failures.push('overflow');
      if (item.audit?.blank) item.failures.push('blank');
      if (item.audit?.icons.length) item.failures.push('icons');
      if (item.audit?.contrast.length) item.failures.push('contrast');
      if (item.audit?.filledIcons?.length) item.failures.push('filled-icon');
      if (item.audit?.linkLeaks?.length) item.failures.push('link-color');
      if (item.audit?.programFocusRing) item.failures.push('program-focus-ring');
      if (item.audit?.floatAnchors?.length) item.failures.push('float-anchor');
      if (item.audit?.footCover?.length) item.failures.push('foot-cover');
      // 상태 면 대비(audit.stateSurface): 고른 면·꺼진 칸·그 안 태그가 이웃 면과 1.1:1 미만이고 1px 고리도 없으면 실패. 두 테마 모두 잰다
      if (item.audit?.stateSurface?.length) item.failures.push('state-surface');
      if (item.iconStart?.warnings.length) item.failures.push('icon-start');
      if (item.hitOverlap?.warnings.length) item.failures.push('hit-overlap');
      if (options.layoutStrict && item.layout?.warnings.length) item.failures.push('layout');
      if (!options.pageAdvisory && item.page?.warnings.some(w => w.gate)) item.failures.push('page');
      if (item.narrow?.warnings.length) item.failures.push('narrow');
      item.passed = !item.failures.length;
      report.captures.push(item);
      console.log(`${report.captures.length}/${names.length * conditions.length} ${job.name} ${job.id}: ${item.passed ? 'PASS' : item.failures.join(', ')}${item.comparison?.changed ? ' 바뀜' : ''}${item.layout?.warnings.length ? ' · 간격/정렬 경고 '+item.layout.warnings.length : ''}${item.page?.warnings.length ? ' · 쪽 경고 '+item.page.warnings.length+'(관문 '+item.page.warnings.filter(w=>w.gate).length+')' : ''}${item.wrap?.warnings.length ? ' · 줄바꿈 경고 '+item.wrap.warnings.length : ''}${item.iconStart?.warnings.length ? ' · 줄 맨 앞 아이콘 '+item.iconStart.warnings.map(w=>w.text+' '+w.ink+'≠'+w.start).join(' / ') : ''}${item.hitOverlap?.warnings.length ? ' · 누름 범위 겹침 '+item.hitOverlap.warnings.map(w=>w.text.join('↔')+' '+w.overlap.x+'px').join(' / ') : ''}`);
    }
  }
  await Promise.all(Array.from({ length: jobs }, run));
} finally {
  for (const ctx of contexts) await ctx.close().catch(() => {});
  await browser?.close();
  if (server) await new Promise(resolve => server.close(resolve));
  await fs.rm(temporary, { recursive: true, force: true });
}
report.captures.sort((a,b) => names.indexOf(a.component)-names.indexOf(b.component) || conditions.findIndex(c => c.id===a.condition)-conditions.findIndex(c => c.id===b.condition));
report.finishedAt = new Date().toISOString();
const exampleTotals = { checked: 0, missing: 0, retried: 0, skipped: 0, controls: 0, short: 0 };
for (const c of report.captures) if (c.exampleControls) for (const k of Object.keys(exampleTotals)) exampleTotals[k] += c.exampleControls[k] || 0;
report.summary = { elapsedSeconds: Math.round((Date.now() - now.getTime()) / 1000), exampleControls: exampleTotals, total: report.captures.length, passed: report.captures.filter(c => c.passed).length, failed: report.captures.filter(c => !c.passed).length, changed: report.captures.filter(c => c.comparison?.changed).length, byCondition: Object.fromEntries(conditions.map(c => { const rows=report.captures.filter(r=>r.condition===c.id);return [c.id,{passed:rows.filter(r=>r.passed).length,failed:rows.filter(r=>!r.passed).length}]; })) };
// CSS source locations are candidates: matching rules and variables still need
// cascade/contents review before attributing a defect to a particular rule.
const sourceRules = new Map();
const normalizeRule = value => value.replace(/\s+/g,' ').trim();
try {
  for (const file of await fs.readdir(path.join(root,'src/css'))) {
    if (!file.endsWith('.css')) continue;
    const css = await fs.readFile(path.join(root,'src/css',file),'utf8');
    const clean = css.replace(/\/\*[\s\S]*?\*\//g, match=>match.replace(/[^\n]/g,' '));
    for (const match of clean.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const rule = normalizeRule(match[1]);
      if (!rule.includes('.ui-')) continue;
      const offset = match.index+match[1].search(/\S/);
      const entry = { file: 'src/css/'+file, line: clean.slice(0,offset).split('\n').length, rule };
      if (!sourceRules.has(rule)) sourceRules.set(rule,[]);
      sourceRules.get(rule).push(entry);
    }
  }
} catch (error) { if (error.code !== 'ENOENT') throw error; }
function sourceHints(w) {
  const authored = [...(w.authored||[]), ...(w.values||[]).flatMap(v=>v.authored||[])];
  return [...new Map(authored.flatMap(a=>sourceRules.get(normalizeRule(a.rule))||[]).map(s=>[s.file+':'+s.line,s])).values()];
}
for (const c of report.captures) if (c.page) {
  report.page.checkedCaptures++;
  report.page.warnings += c.page.warnings.length;
  report.page.skipped += c.page.skipped.length;
  const part = (samples.get(c.component)?.url || '').startsWith('/examples/layouts/') ? 'layouts' : (samples.get(c.component)?.url || '').split('/')[3] || c.component;
  const site = part.endsWith('.html') ? 'portal' : part;
  const bySite = report.page.bySite[site] ||= { warnings: 0, gateWarnings: 0, byCategory: {} };
  for (const w of c.page.warnings) {
    report.page.byCategory[w.category] = (report.page.byCategory[w.category] || 0) + 1;
    bySite.byCategory[w.category] = (bySite.byCategory[w.category] || 0) + 1;
    bySite.warnings++;
    if (w.gate) { report.page.gateWarnings++; bySite.gateWarnings++; }
  }
}
report.narrow = { conditions: ['light-*'], gates: NARROW_GATES, warnings: 0, byCategory: {}, checkedCaptures: 0 };
for (const c of report.captures) if (c.narrow) {
  report.narrow.checkedCaptures++;
  report.narrow.warnings += c.narrow.warnings.length;
  for (const w of c.narrow.warnings) report.narrow.byCategory[w.category] = (report.narrow.byCategory[w.category] || 0) + 1;
}
for (const c of report.captures) if (c.wrap) {
  report.wrap.checkedCaptures++;
  report.wrap.warnings += c.wrap.warnings.length;
  for (const w of c.wrap.warnings) report.wrap.byCategory[w.category] = (report.wrap.byCategory[w.category] || 0) + 1;
}
for (const c of report.captures) if (c.frame) {
  report.frame.checkedCaptures++;
  report.frame.warnings += c.frame.warnings.length;
  for (const w of c.frame.warnings) report.frame.byCategory[w.category] = (report.frame.byCategory[w.category] || 0) + 1;
}
report.frame.byCategory['날 z-index'] = report.frame.zindex.warnings.length;
for (const c of report.captures) if (c.layout) {
  report.layout.checkedCaptures++;
  report.layout.warnings += c.layout.warnings.length;
  for (const w of c.layout.warnings) {
    w.sourceCandidates = sourceHints(w);
    report.layout.byCategory[w.category] = (report.layout.byCategory[w.category] || 0) + 1;
  }
}
// Standalone SVG crops reuse the unchanged PNG: red boxes show the actual
// measured geometry, and viewBox supplies a zoom without changing the page.
await fs.mkdir(path.join(out,'layout'), { recursive:true });
function layoutSVG(c, rectangles, crop = false) {
  const docHeight = c.imageSize?.height || 900, docWidth = c.imageSize?.width || c.width;
  const left = Math.max(0, Math.min(...rectangles.map(r=>r.x))-12);
  const top = Math.max(0, Math.min(...rectangles.map(r=>r.y))-12);
  const right = Math.min(docWidth, Math.max(...rectangles.map(r=>r.x+r.width))+12);
  const bottom = Math.min(docHeight, Math.max(...rectangles.map(r=>r.y+r.height))+12);
  const view = crop ? [left,top,Math.max(1,right-left),Math.max(1,bottom-top)] : [0,0,docWidth,docHeight];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.min(1400,view[2]*2)}" height="${Math.min(1200,view[3]*2)}" viewBox="${view.join(' ')}"><image href="../${escape(c.image)}" width="${docWidth}" height="${docHeight}" preserveAspectRatio="xMinYMin meet"/>${rectangles.map(r=>`<rect x="${r.x}" y="${r.y}" width="${Math.max(.5,r.width)}" height="${Math.max(.5,r.height)}" fill="none" stroke="#ff2020" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`).join('')}</svg>`;
}
for (const c of report.captures) if (c.layout?.warnings.length) {
  const prefix = `${c.component}-${c.condition}`;
  const rectangles = c.layout.warnings.flatMap(w=>w.peers?.map(p=>p.textRect || p.rect) || [w.rect]);
  c.layout.annotated = `layout/${prefix}.svg`;
  await fs.writeFile(path.join(out,c.layout.annotated), layoutSVG(c,rectangles));
  for (const [i,w] of c.layout.warnings.entries()) {
    w.crop = `layout/${prefix}-${i+1}.svg`;
    const boxes = w.peers?.map(p=>p.textRect || p.rect) || [w.rect];
    await fs.writeFile(path.join(out,w.crop), layoutSVG(c,boxes,true));
  }
}
await fs.writeFile(path.join(out, 'report.json'), JSON.stringify(report, null, 2) + '\n');
function layoutHTML(c) {
  const narrowHTML = !c.narrow ? '' : !c.narrow.warnings.length ? '<p>좁은 폭 경고 0</p>' : `<details open><summary>좁은 폭 실패 ${c.narrow.warnings.length}</summary><ol>${c.narrow.warnings.map(w=>`<li><strong>${escape(w.category)}</strong> · ${escape(w.message)}<br><code>${escape(w.selector)}</code></li>`).join('')}</ol></details>`;
  return narrowHTML + layoutBody(c);
}
function layoutBody(c) {
  const wrapHTML = !c.wrap?.warnings.length ? '' : `<details><summary>줄바꿈 경고 ${c.wrap.warnings.length}</summary><ol>${c.wrap.warnings.map(w=>`<li><strong>${escape(w.category)}</strong> · ${escape(w.message)}<br><code>${escape(w.selector)}</code></li>`).join('')}</ol></details>`;
  const pageHTML = wrapHTML + (!c.page ? '' : !c.page.warnings.length ? '<p>쪽 경고 0</p>' : `<details><summary>쪽 경고 ${c.page.warnings.length}(관문 ${c.page.warnings.filter(w=>w.gate).length})</summary><ol>${c.page.warnings.map(w=>`<li><strong>${escape(w.category)}</strong>${w.gate?' · 관문':''} · ${escape(w.message)}<br><code>${escape(w.selector)}</code></li>`).join('')}</ol></details>`);
  if (!c.layout) return pageHTML;
  if (!c.layout.warnings.length) return '<p>간격·정렬 경고 0</p>' + pageHTML;
  return pageHTML + `<details><summary>간격·정렬 경고 ${c.layout.warnings.length}</summary><p><a href="${escape(c.layout.annotated)}">빨간 상자 전체 캡처</a></p><ol>${c.layout.warnings.map(w=>`<li><strong>${escape(w.category)}</strong> · ${escape(w.message)}<br><code>${escape(w.classes || w.selector)}</code> · <a href="${escape(w.crop)}" target="_blank">빨간 상자로 확대</a><details><summary>확대 캡처 보기</summary><iframe loading="lazy" title="${escape(w.category+' '+w.classes)}" src="${escape(w.crop)}" width="100%" height="220"></iframe></details><details><summary>위치·실측값</summary><pre>${escape(JSON.stringify(w,null,2))}</pre></details></li>`).join('')}</ol></details>`;
}
const cards = names.map(name => `<section><h2>${escape(name)}</h2>${samples.has(name) ? `<p><code>${escape(samples.get(name).url)}</code> ${escape(samples.get(name).note)}</p>` : ''}<div class="grid">${report.captures.filter(c=>c.component===name).map(c=>`<article class="${c.passed?'pass':'fail'}"><h3>${escape(c.condition)} · ${c.passed?'통과':'실패'}</h3><p>${escape(c.failures.join(', '))}${c.comparison ? c.comparison.error ? ' · 비교 불가' : ` · ${c.comparison.percent.toFixed(3)}% ${c.comparison.changed?'바뀜':'동일 범위'}` : ''}</p><a href="${escape(c.image)}"><img loading="lazy" src="${escape(c.image)}" alt="${escape(name+' '+c.condition)}"></a>${layoutHTML(c)}<details><summary>검사 상세</summary><pre>${escape(JSON.stringify({failures:c.failures,consoleErrors:c.consoleErrors,pageErrors:c.pageErrors,captureError:c.captureError,audit:c.audit,narrow:c.narrow,iconStart:c.iconStart,hitOverlap:c.hitOverlap,layout:c.layout,frame:c.frame,comparison:c.comparison,networkFailures:c.networkFailures},null,2))}</pre></details></article>`).join('')}</div></section>`).join('');
await fs.writeFile(path.join(out,'index.html'), `<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Armatura 화면 캡처 검사</title><style>body{margin:24px;font:14px/1.5 system-ui;background:#eee;color:#222}section{margin:32px 0}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}article{padding:12px;background:white;border:2px solid #398044;min-width:0}.fail{border-color:#b42318}h3,p{margin:4px 0 8px}img{display:block;width:100%;max-height:500px;object-fit:contain;object-position:top;background:#ddd}pre{overflow:auto;max-height:500px;font-size:12px}@media(max-width:600px){body{margin:8px}.grid{gap:6px}article{padding:6px}}</style><h1>Armatura 화면 캡처 검사</h1><p>${escape(report.startedAt)} · Chrome ${escape(report.browser)} · 전체 ${report.summary.total}, 통과 ${report.summary.passed}, 실패 ${report.summary.failed}, 바뀜 ${report.summary.changed} · 간격·정렬 경고 ${report.layout.warnings}${report.layout.strict?' (실패 판정)':' (참고)'} · 쪽 경고 ${report.page.warnings}(관문 ${report.page.gateWarnings}${report.page.strict?', 관문은 실패 판정':', 참고'})</p><p><a href="report.json">report.json</a> · 각 행의 왼쪽은 밝음, 오른쪽은 어두움입니다. 첫 행은 1200px, 둘째 행은 390px입니다.</p><ul>${report.notes.map(n=>`<li>${escape(n)}</li>`).join('')}</ul>${cards}</html>`);
console.log(JSON.stringify({ output: out, ...report.summary, layout: report.layout, narrow: report.narrow, wrap: { warnings: report.wrap.warnings, byCategory: report.wrap.byCategory }, frame: { warnings: report.frame.warnings, byCategory: report.frame.byCategory }, page: { strict: report.page.strict, warnings: report.page.warnings, gateWarnings: report.page.gateWarnings, byCategory: report.page.byCategory, bySite: Object.fromEntries(Object.entries(report.page.bySite).map(([k,v])=>[k,{ warnings: v.warnings, gateWarnings: v.gateWarnings }])) } }, null, 2));
process.exitCode = report.summary.failed ? 1 : 0;
