// Dialog 첫 초점 시험. 위험 확인(role="alertdialog")의 첫 초점은 data-autofocus → 취소 단추(data-cherrie-part="cancel") → 대화상자 자체다.
// 어떤 경우에도 위험 단추(「삭제」)에는 초점이 가지 않는다. 위험 단추가 앞에 오든, 위험 단추만 data-cherrie-close 를 달았든,
// 취소 표시가 없든 마찬가지다. role 이 없는 대화상자는 몸의 첫 조작부로 간다(위험 단추 클래스는 읽지 않는다).
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const bundle = await fs.readFile(path.join(root, 'components/bundle.js'), 'utf8');
const danger = (extra = '') => `<button type="button" class="cherrie-btn cherrie-btn--danger" id="del"${extra}>삭제</button>`;
const cancel = (extra = '') => `<button type="button" class="cherrie-btn cherrie-btn--secondary" id="cancel"${extra}>취소</button>`;

// 이름: [발 단추 마크업, role="alertdialog" 일 때 초점, role 이 없을 때 초점]
const shapes = {
  '위험 앞 + 둘 다 닫기': [danger(' data-cherrie-close') + cancel(' data-cherrie-close data-cherrie-part="cancel"'), 'cancel', 'dialog-name'],
  '위험에만 닫기, 취소는 cancel 부위': [cancel(' data-cherrie-part="cancel"') + danger(' data-cherrie-close'), 'cancel', 'dialog-name'],
  '취소 부위 없음(닫기 단추만)': [cancel(' data-cherrie-close') + danger(' data-cherrie-close'), 'd', 'dialog-name'],
  '취소 부위 없음, 위험 앞': [danger(' data-cherrie-close') + cancel(' data-cherrie-close'), 'd', 'dialog-name'],
  '일반 순서(취소 + data-autofocus)': [cancel(' data-cherrie-close data-autofocus data-cherrie-part="cancel"') + danger(), 'cancel', 'cancel']
};

const page = (role, foot) => `<!doctype html><html><head><script>${bundle.replace(/<\/script/gi, '<\\/script')}</script></head><body>
<button type="button" data-cherrie-open="d" id="open">열기</button>
<dialog class="cherrie-overlay" id="d" data-cherrie="dialog"${role} aria-labelledby="t"><div class="cherrie-dialog" id="panel">
  <div class="cherrie-dialog__head"><h2 class="cherrie-dialog__title" id="t">삭제할까요?</h2><button type="button" class="cherrie-dialog__close" aria-label="닫기" data-cherrie-close data-cherrie-part="close">×</button></div>
  <div class="cherrie-dialog__body"><input id="dialog-name" class="cherrie-input" aria-label="이름"></div>
  <div class="cherrie-dialog__foot">${foot}</div></div></dialog></body></html>`;

const browser = await launchBrowser();
try {
  const errors = [];
  for (const [name, [foot, alertWants, plainWants]] of Object.entries(shapes)) {
    for (const [role, wants] of [[' role="alertdialog"', alertWants], ['', plainWants]]) {
      // setContent 는 같은 window 에 번들을 다시 돌려 듣개가 겹치므로 경우마다 새 쪽을 쓴다
      const p = await browser.newPage({ viewport: { width: 800, height: 600 } });
      p.on('pageerror', e => errors.push(e.message));
      await p.setContent(page(role, foot));
      await p.click('#open');
      await p.waitForTimeout(150);
      const got = await p.evaluate(() => {
        const a = document.activeElement;
        return { id: a.id, tag: a.tagName };
      });
      assert.notEqual(got.id, 'del', `${name}${role ? ' (alertdialog)' : ''}: 위험 단추에 초점이 가면 안 된다`);
      assert.equal(got.id, wants, `${name}${role ? ' (alertdialog)' : ''}: 첫 초점`);
      // 초점이 상자(비조작 요소)에 있어도 Enter 가 위험 단추를 누르지 않는다
      if (wants === 'd') {
        await p.keyboard.press('Enter');
        assert.equal(await p.evaluate(() => document.getElementById('d').open), true, `${name}: 상자에 초점일 때 Enter 가 아무것도 닫지 않는다`);
      }
      await p.close();
    }
  }
  assert.deepEqual(errors, []);
  console.log('Dialog 첫 초점: 통과');
} finally {
  await browser.close();
}
