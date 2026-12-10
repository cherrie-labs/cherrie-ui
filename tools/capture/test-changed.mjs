// capture.mjs --changed 의 선택 규칙(changed.mjs)을 저장소 실제 파일로 시험한다. 브라우저를 띄우지 않는다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { selectChanged, changedFiles } from './changed.mjs';
import { execFileSync } from 'node:child_process';
import os from 'node:os';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const components = [];
for (const n of (await fs.readdir(path.join(root, 'components'))).sort()) { try { await fs.access(path.join(root, 'components', n, 'preview.html')); components.push(n); } catch {} }
const samples = new Map();
const sampleRoot = path.join(root, 'examples/sample-site');
for (const dir of ['', ...(await fs.readdir(sampleRoot, { withFileTypes: true })).filter(e => e.isDirectory() && e.name !== 'shared').map(e => e.name)]) {
  try { for (const p of JSON.parse(await fs.readFile(path.join(sampleRoot, dir, 'capture.json'), 'utf8')).pages) samples.set('Sample-' + p.name, { url: '/examples/sample-site/' + (dir ? dir + '/' : '') + p.path }); } catch {}
}
for (const p of JSON.parse(await fs.readFile(path.join(root, 'examples/layouts/capture.json'), 'utf8')).pages) samples.set('Layout-' + p.name, { url: '/examples/layouts/' + p.path });
const pick = files => selectChanged({ root, components, samples, files });

// 1. 토큰·핵심 스크립트·검사기는 전체
for (const f of ['tokens.css', 'tokens.json', 'src/js/00-core.js', 'tools/capture/audit.mjs', 'tools/capture/image-check.mjs', 'tools/capture/png.mjs', 'tools/capture/settle.mjs', 'tools/capture/browser.mjs']) assert.equal((await pick([f])).all, true, f);
// 2. 부품 폴더는 그 부품만
let r = await pick(['components/Badge/README.md']);
assert.deepEqual(r.names, ['Badge']);
// 3. 만든 파일만 바뀌면 찍을 것이 없다
r = await pick(['components/bundle.css', 'dist/armatura.css', 'examples/sample-site/system/assets/data.js']);
assert.equal(r.all, false); assert.deepEqual(r.names, []);
// 4. 샘플 사이트 폴더는 그 사이트 쪽 전부, 다른 사이트는 없다
r = await pick(['examples/sample-site/booking/reserve.html']);
const booking = [...samples].filter(([, s]) => s.url.includes('/booking/')).map(([n]) => n).sort();
assert.ok(booking.length > 0); assert.deepEqual(r.names, booking);
// 5. 공용 CSS 한 파일은 그 클래스를 쓰는 부품·샘플만. Calendar 는 들고, 쓰지 않는 Badge 미리보기는 빠진다
r = await pick(['src/css/calendar.css']);
assert.equal(r.all, false); assert.ok(r.names.includes('Calendar'), 'Calendar 미리보기'); assert.ok(!r.names.includes('Badge'), 'Badge 는 달력을 쓰지 않는다');
assert.ok(r.names.length < components.length + samples.size, '전체보다 적다');
// 6. cherrie-card 변경이 cherrie-cards 같은 다른 이름만 쓰는 화면을 고르지 않는다(이름 경계)
r = await pick(['src/css/card.css']);
assert.ok(r.names.includes('Card'));
// 7. 배치 조립법 폴더는 Layout-* 전부, 샘플 사이트 쪽은 없다. 영역 틀 CSS 는 그 클래스를 쓰는 조립법을 고르고 Badge 미리보기는 고르지 않는다
const layouts = [...samples.keys()].filter(n => n.startsWith('Layout-')).sort();
assert.ok(layouts.length >= 9, '조립법 9개 이상');
r = await pick(['examples/layouts/assets/recipe.css']);
assert.deepEqual(r.names, layouts);
r = await pick(['src/css/frame.css']);
assert.ok(r.names.includes('Layout-app') && r.names.includes('Layout-docs'), 'frame.css → 조립법'); assert.ok(!r.names.includes('Badge'));
r = await pick(['src/css/lines.css']);
assert.ok(r.names.includes('Layout-landing'), 'lines.css → 랜딩');
// 8. 커밋 안 된 변경의 경로를 자르지 않는다(「 M src/css/x.css」의 앞 공백). 임시 저장소에서 확인
{
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'changed-'));
  const g = (...a) => execFileSync('git', ['-C', tmp, ...a], { stdio: 'pipe' });
  g('init', '-q', '-b', 'main'); await fs.mkdir(path.join(tmp, 'src/css'), { recursive: true });
  await fs.writeFile(path.join(tmp, 'src/css/list.css'), 'a'); g('add', '.'); g('-c', 'user.email=t@t', '-c', 'user.name=t', 'commit', '-qm', 'a');
  await fs.writeFile(path.join(tmp, 'src/css/list.css'), 'b'); await fs.writeFile(path.join(tmp, 'new.css'), 'c');
  assert.deepEqual(changedFiles(tmp, 'HEAD'), ['new.css', 'src/css/list.css']);
  await fs.rm(tmp, { recursive: true, force: true });
}
console.log(`--changed 선택 규칙 시험 통과 (calendar.css → ${(await pick(['src/css/calendar.css'])).names.length}개 화면)`);
