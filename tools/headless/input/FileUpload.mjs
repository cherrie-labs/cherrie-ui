// FileUpload — 입력 부품 묶음(0.2 7단계 input)의 시험 자료. 옛 행동 스크립트: src/js/upload.js
// steps: 미리보기(옛)와 헤드리스 쪽에서 같은 걸음을 돌려 견주는 장면(tools/headless/scenarios.mjs 의 꼴)
// edits: 헤드리스 쪽 미리보기 마크업에 더하는 것(tools/headless/serve.mjs MARKUP_EDITS 의 꼴)
// coreTests: 코어 단위 시험(tools/headless/test-core.mjs 가 부른다)
import assert from 'node:assert/strict';
import { upload } from '../../../src/headless/core/upload.js';

export const script = 'upload.js';
export const edits = [
  // 예시 스크립트의 옛 전역 API
  { part: null, from: /Cherrie\.upload\.progress\(row, f\)/g, to: 'CherrieHeadless.get("pv-up").progress(row, f)' }
];

const MB = 1024 * 1024;
/** 두 쪽에서 같은 진행이 나오게 데모의 가짜 진행을 고정한다: 난수는 0.5, 진행 타이머는 기다리지 않고 바로 세 번 돈다 */
const steady = p => p.evaluate(() => { Math.random = () => 0.5; window.setInterval = fn => { for (let i = 0; i < 3; i++) fn(); return 0; }; });
/** 끌어다 놓기: 페이지 안에서 DataTransfer 를 만들어 dragenter·dragover·drop 을 낸다 */
const dropFiles = files => p => p.evaluate(files => {
  const drop = document.querySelector('#pv-up label');
  const dt = new DataTransfer();
  files.forEach(f => dt.items.add(new File([new Uint8Array(f.size)], f.name, { type: f.type })));
  const fire = type => drop.dispatchEvent(new DragEvent(type, { dataTransfer: dt, bubbles: true, cancelable: true }));
  fire('dragenter');
  fire('dragover');
  fire('drop');
}, files);

/** @param {{ click: Function, press: Function, focus: Function, type: Function, fill: Function, exitWait: object }} h */
export const steps = h => [
  ['처음 화면: 진행 행과 오류 행', p => steady(p), { shot: true }],
  ['파일 칸에 Tab 으로 초점', async p => { await p.focus('#pv-up input'); }],
  ['끌고 들어오면 놓는 자리에 data-dragging', p => p.evaluate(() => {
    const drop = document.querySelector('#pv-up label');
    drop.dispatchEvent(new DragEvent('dragenter', { dataTransfer: new DataTransfer(), bubbles: true, cancelable: true }));
  }), { shot: true }],
  ['끌고 나가면 지운다', p => p.evaluate(() => {
    const drop = document.querySelector('#pv-up label');
    drop.dispatchEvent(new DragEvent('dragleave', { dataTransfer: new DataTransfer(), bubbles: true }));
  })],
  ['놓으면 행이 생기고 10MB 넘는 파일은 오류 행', dropFiles([{ name: '견적서.pdf', size: 300 * 1024, type: 'application/pdf' }, { name: '촬영본.mov', size: 12 * MB, type: 'video/quicktime' }]), { wait: 50 }],
  ['파일 칸으로 고르기', p => p.setInputFiles('#pv-up input', [{ name: '사진.png', mimeType: 'image/png', buffer: Buffer.alloc(2048) }]), { wait: 50 }],
    ['새 오류 행을 지우면 나가는 움직임 뒤 빠진다', p => p.click('#pv-up [aria-label="촬영본.mov 지우기"]'), { ...h.exitWait }],
  ['다 올린 행 하나를 지운다', p => p.click('#pv-up [aria-label="견적서.pdf 지우기"]'), { ...h.exitWait, shot: true }],
  ['마크업에 처음부터 있던 오류 행의 지우기', p => p.click('#pv-up [aria-label="현장 영상.mov 지우기"]'), { ...h.exitWait, differs: { inputs: '옛 스크립트는 스스로 만든 행의 지우기 단추에만 듣개를 달아, 마크업에 처음부터 있던 행은 지워지지 않는다. 헤드리스는 처음 행도 상태로 읽어 같은 단추로 지운다', active: '위와 같은 까닭. 지운 행의 단추가 빠지면서 초점이 body 로 간다(옛 스크립트가 만든 행을 지울 때와 같다)' } }]
];

/** @param {{ test: Function, ev: Function, info: Function, fire: Function, types: Function, sharedScope: Function }} t */
export function coreTests(t) {
  const { test, ev, info, fire, types } = t;
  const init = (options = {}, rows = []) => ({ name: 'upload', options: { maxSize: 10 * MB, ...options }, ids: {}, items: { row: rows }, idBase: 'u' });
  const kids = m => m.children('list');

  test('Upload: 마크업의 행을 처음 상태로 읽어 그린다(진행 60%, 오류 행)', () => {
    const m = upload.create(init({}, [
      { key: 'k1', name: '분기 보고서.pdf', size: '2.4MB', progress: 60 },
      { key: 'k2', name: '현장 영상.mov', size: '48.2MB', status: 'error', error: '너무 큽니다' }
    ]));
    const [a, b] = kids(m);
    assert.equal(a.attrs['data-status'], null);
    const bar = a.children.find(c => c.key === 'progress');
    assert.equal(bar.attrs['aria-valuenow'], '60');
    assert.equal(bar.style['--_v'], '0.6');
    assert.equal(b.attrs['data-status'], 'error');
    assert.equal(b.children.find(c => c.key === 'error').children[0], '너무 큽니다');
  });

  test('Upload: 고른 파일은 행이 되고, 큰 파일은 오류 행. files 이벤트에 받은 파일·행·거절', () => {
    const m = upload.create(init());
    fire(m, 'input', 'change', ev(), info({ files: [{ name: 'a.png', size: 2048, type: 'image/png' }, { name: 'b.mov', size: 12 * MB, type: 'video/quicktime' }] }));
    const rows = kids(m);
    assert.equal(rows.length, 2);
    assert.equal(rows[0].children[0].children[1].children[0], '2KB');
    assert.equal(rows[1].attrs['data-status'], 'error');
    assert.match(rows[1].children.find(c => c.key === 'error').children[0], /10MB 이하/);
    const fx = m.takeEffects();
    const files = fx.find(f => f.name === 'cherrie-upload:files');
    assert.equal(files.detail.files.length, 1);
    assert.deepEqual(files.detail.rows, [{ $part: 'list', key: rows[0].attrs.id }]);
    assert.equal(files.detail.rejected[0].reason, 'size');
  });

  test('Upload: 끌고 들어오면 data-dragging, 들고 나간 만큼 빠지면 지운다. 꺼진 칸은 놓아도 행이 없다', () => {
    const m = upload.create(init());
    const e = fire(m, 'drop', 'dragenter');
    assert.equal(e.prevented, true);
    fire(m, 'drop', 'dragenter');
    assert.equal(m.props('drop').attrs['data-dragging'], true);
    fire(m, 'drop', 'dragleave');
    assert.equal(m.props('drop').attrs['data-dragging'], true);
    fire(m, 'drop', 'dragleave');
    assert.equal(m.props('drop').attrs['data-dragging'], false);
    const off = upload.create(init({ disabled: true }));
    fire(off, 'drop', 'drop', ev(), info({ files: [{ name: 'a', size: 1, type: '' }] }));
    assert.equal(kids(off).length, 0);
  });

  test('Upload: 실패 행을 지우면 data-status="error" 와 data-closing 이 함께 남는다(옛 결함: closing 이 error 를 덮었다)', () => {
    const m = upload.create(init());
    fire(m, 'input', 'change', ev(), info({ files: [{ name: 'a.png', size: 10, type: '' }] }));
    const id = kids(m)[0].attrs.id;
    m.api.fail(id, '서버 오류');
    m.takeEffects();
    kids(m)[0].children.find(c => c.key === 'remove').on.click(ev(), info());
    const row = kids(m)[0];
    assert.equal(row.attrs['data-status'], 'error');
    assert.equal(row.attrs['data-closing'], true);
    const fx = m.takeEffects();
    assert.deepEqual(types(fx), ['exit']);
    m.send(fx[0].then);
    assert.equal(kids(m).length, 0);
    assert.equal(m.takeEffects().find(f => f.name === 'cherrie-upload:remove').detail.file.name, 'a.png');
  });

  test('Upload: 필수면 올린 행이 없을 때 setCustomValidity, 파일이 들어오면 지우고 input 을 내 폼 검사가 다시 본다', () => {
    const m = upload.create(init({ required: true, errorMissing: '첨부가 필요합니다' }));
    const stop = m.connect();
    let fx = m.takeEffects();
    assert.deepEqual(fx, [{ type: 'validity', target: { $part: 'input' }, message: '첨부가 필요합니다' }]);
    assert.equal(m.props('root').attrs['data-required'], true);
    assert.equal(m.props('input').attrs.required, false);
    fire(m, 'drop', 'drop', ev(), info({ files: [{ name: 'big', size: 11 * MB, type: '' }] }));
    fx = m.takeEffects();
    assert.equal(fx.some(f => f.type === 'validity'), false, '오류 행만으로는 틀림이 풀리지 않는다');
    fire(m, 'drop', 'drop', ev(), info({ files: [{ name: 'ok', size: 10, type: '' }] }));
    fx = m.takeEffects();
    assert.deepEqual(fx.filter(f => f.type === 'validity').map(f => f.message), ['']);
    assert.ok(fx.some(f => f.type === 'emit' && f.name === 'input' && f.native));
    stop();
  });

  test('Upload: progress·fail 은 행 요소(id 를 가진 것)나 id 로 부른다', () => {
    const m = upload.create(init());
    fire(m, 'input', 'change', ev(), info({ files: [{ name: 'a', size: 10, type: '' }] }));
    const id = kids(m)[0].attrs.id;
    m.api.progress({ id }, 0.42);
    assert.equal(kids(m)[0].children.find(c => c.key === 'progress').attrs['aria-valuenow'], '42');
    m.api.progress(id, 7);
    assert.equal(kids(m)[0].children.find(c => c.key === 'progress').style['--_v'], '1');
  });
}
/** React 쪽(tools/react/pages/input/FileUpload.jsx)이 있으면 true. 아이콘: React 쪽이 쓰는 대응표 밖 아이콘 */
export const react = true;
export const icons = ['upload-simple'];
