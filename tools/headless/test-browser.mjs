// 헤드리스 + 디자인 CSS = 지금 미리보기와 같은 화면과 동작인가.
// 같은 장면(누르기·키보드)을 지금 미리보기(components/<부품>/preview.html, 옛 행동 스크립트)와
// 시범 화면(components/<부품>/headless.html, 새 헤드리스)에서 돌리고, 걸음마다 본 것(초점, 열림, ARIA, 결과 글자)과
// 몇 장면의 화면 캡처를 견준다. 클래스 없는 맨 쪽(tools/headless/bare.html)의 동작도 본다.
//   node tools/headless/test-browser.mjs            (처음 한 번 npm ci --prefix tools/capture)
//   node tools/headless/test-browser.mjs --shots <폴더>   캡처를 남긴다
//   node tools/headless/test-browser.mjs --only Edge      고른 장면만
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { launchBrowser } from '../capture/browser.mjs';
import { decodePNG } from '../capture/png.mjs';
import { compareImages } from '../capture/image-check.mjs';
import { createServer } from './serve.mjs';
import { harness, SCENARIOS } from './scenarios.mjs';

const shotsArg = process.argv.indexOf('--shots');
const shotsDir = shotsArg > 0 ? process.argv[shotsArg + 1] : null;
if (shotsDir) await fs.mkdir(shotsDir, { recursive: true });
// --only Edge,Menu : 고른 장면만 돈다(고치는 동안 빨리 보려고). 맨 쪽은 늘 본다
const onlyArg = process.argv.indexOf('--only');
const only = onlyArg > 0 ? process.argv[onlyArg + 1].split(',') : null;

const srv = createServer();
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${srv.address().port}`;
const browser = await launchBrowser();

// 장면과 견주기 도구는 scenarios.mjs 에 있다. React 시험(tools/react/test-react.mjs)도 같은 장면을 쓴다
const { open, compare } = harness({ browser, base, shotsDir });
const results = [];
try {
  for (const [component, scenario] of Object.entries(SCENARIOS)) {
    if (!only || only.includes(component)) results.push(await compare(component, scenario));
  }

  // 클래스 없는 맨 쪽
  const bare = await open('/tools/headless/bare.html');
  const p = bare.page;
  const classes = await p.evaluate(() => document.querySelectorAll('[class]').length);
  await p.click('#bare-open');
  const dlgFocus = await p.evaluate(() => document.activeElement.id);
  await p.keyboard.press('Escape');
  await p.waitForTimeout(700);
  const dlgBack = await p.evaluate(() => ({ open: document.getElementById('bare-dlg').open, active: document.activeElement.id }));
  await p.click('#bare-alert-open');
  const alertFocus = await p.evaluate(() => document.activeElement.id);
  await p.keyboard.press('Escape');
  await p.waitForTimeout(700);
  await p.click('#bare-drawer-open');
  const drawerFocus = await p.evaluate(() => document.activeElement.getAttribute('data-cherrie-part'));
  await p.click('#bare-drawer-2-open');
  const back = await p.evaluate(() => { const b = document.querySelector('#bare-drawer-2 [data-cherrie-part="back"]'); return b && b.getAttribute('aria-label'); });
  const under = await p.evaluate(() => document.getElementById('bare-drawer').hasAttribute('data-under'));
  await p.keyboard.press('Escape'); await p.waitForTimeout(700);
  await p.keyboard.press('Escape');
  await p.waitForFunction(() => ![...document.querySelectorAll('dialog')].some(d => d.open));
  await p.focus('#bare-menu-btn');
  await p.keyboard.press('Enter');
  // popover 의 toggle 이벤트는 비동기라 초점이 항목에 올 때까지 기다린다
  await p.waitForFunction(() => document.activeElement.hasAttribute('data-value')).catch(() => {});
  const menuFocus = await p.evaluate(() => document.activeElement.getAttribute('data-value'));
  await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown');
  const menuSkip = await p.evaluate(() => document.activeElement.getAttribute('data-value'));
  await p.keyboard.press('Enter');
  await p.waitForFunction(() => document.activeElement.id === 'bare-menu-btn').catch(() => {});
  const menuOut = await p.evaluate(() => ({ out: document.getElementById('bare-menu-out').textContent, active: document.activeElement.id, checked: document.querySelector('[data-value="dir"]').getAttribute('aria-checked') }));
  await p.click('#bare-cb');
  await p.keyboard.type('부');
  const cbList = await p.evaluate(() => [...document.querySelectorAll('#bare-cb-root [role="option"]')].map(o => o.textContent + (o.hasAttribute('data-highlighted') ? '+hl' : '')));
  await p.keyboard.press('Enter');
  const cbOut = await p.evaluate(() => ({ out: document.getElementById('bare-cb-out').textContent, hidden: document.querySelector('#bare-cb-root input[type=hidden]').value, name: document.querySelector('#bare-cb-root input[type=hidden]').name }));
  const classesAfter = await p.evaluate(() => document.querySelectorAll('[class]').length);
  // 한 요소를 두 부품이 맡을 때 한쪽을 떼면 자기 몫만 빠진다(경계 장면 쪽, 헤드리스만)
  const ed = await open('/tools/headless/edge.html');
  const shareCheck = await ed.page.evaluate(async () => {
    const item = document.querySelector('#e-menu [data-value="delete"]');
    const read = () => ({ tabindex: item.getAttribute('tabindex'), haspopup: item.getAttribute('aria-haspopup') });
    const before = read();
    document.getElementById('e-menu-btn').remove(); // 메뉴를 뗀다
    await new Promise(r => setTimeout(r, 50));
    const after = read();
    item.click();
    await new Promise(r => setTimeout(r, 50));
    return { before, after, opened: document.getElementById('dA').open };
  });
  await ed.page.close();
  console.log('\n두 부품이 맡은 요소에서 메뉴만 떼기:', JSON.stringify(shareCheck));
  assert.deepEqual(shareCheck, { before: { tabindex: '-1', haspopup: 'dialog' }, after: { tabindex: null, haspopup: 'dialog' }, opened: true }, '메뉴의 몫(tabindex)만 빠지고 대화상자의 몫(aria-haspopup, click)은 남는다');
  assert.deepEqual(ed.errors, []);
  console.log('PASS: 한 요소를 두 부품이 맡아도 처리기·속성이 덮이지 않고, 떼면 자기 몫만 빠진다');

  // 7단계 float: 토스트 단추는 영역 하나에만 묶이고(값 없으면 첫 영역), 모달 위에서도 토스트를 누를 수 있다(헤드리스만)
  if (!only || only.includes('Toast')) {
    const tp = await open('/components/Toast/headless.html');
    const toastCheck = await tp.page.evaluate(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const count = id => document.querySelectorAll(`#${id} [data-cherrie-part="toast"]`).length;
      const r2 = document.createElement('div');
      r2.id = 'toast-region-2'; r2.className = 'cherrie-toast-region'; r2.setAttribute('data-cherrie', 'toast');
      document.body.appendChild(r2);
      const mk = (id, region) => {
        const b = document.createElement('button');
        b.id = id; b.type = 'button'; b.textContent = id;
        b.setAttribute('data-cherrie-toast', JSON.stringify({ tone: 'danger', title: id }));
        if (region) b.setAttribute('data-cherrie-toast-region', region);
        document.querySelector('.pv-row').appendChild(b);
        return b;
      };
      const plain = mk('t-plain'), to2 = mk('t-to2', 'toast-region-2');
      await wait(100);
      plain.click(); await wait(50);
      const afterPlain = [count('toast-region'), count('toast-region-2')];
      to2.click(); await wait(50);
      const afterTo2 = [count('toast-region'), count('toast-region-2')];
      return { afterPlain, afterTo2 };
    });
    // 열린 모달 위의 토스트: 모달 안에 영역이 없으면 문서 영역을 모달 안으로 옮겨 띄운다(모달 밖 popover 는 눌리지 않는다).
    // 실제 포인터로 닫기 단추를 누르고, Tab 으로 초점을 받는지 본다
    await tp.page.evaluate(() => {
      const dlg = document.createElement('dialog');
      dlg.id = 't-dlg';
      dlg.innerHTML = '<button type="button" id="t-dlg-first">모달 단추</button>';
      document.body.appendChild(dlg);
      dlg.showModal();
      window.CherrieHeadless.get('toast-region').show({ tone: 'danger', title: '모달 위' });
    });
    await tp.page.waitForTimeout(400);
    const inModal = await tp.page.evaluate(() => {
      const region = document.getElementById('toast-region');
      const close = [...region.querySelectorAll('[data-cherrie-part="toast"]')].pop().querySelector('[data-cherrie-part="close"]');
      const r = close.getBoundingClientRect();
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return { moved: document.getElementById('t-dlg').contains(region), open: region.matches(':popover-open'), hit: !!hit && close.contains(hit), before: region.querySelectorAll('[data-cherrie-part="toast"]').length };
    });
    await tp.page.click('#toast-region [data-cherrie-part="toast"]:last-child [data-cherrie-part="close"]');
    await tp.page.waitForTimeout(500);
    const afterClick = await tp.page.evaluate(() => document.querySelectorAll('#toast-region [data-cherrie-part="toast"]').length);
    await tp.page.evaluate(() => { window.CherrieHeadless.get('toast-region').show({ tone: 'danger', title: '초점' }); document.getElementById('t-dlg-first').focus(); });
    await tp.page.waitForTimeout(300);
    // 모달 단추에서 Tab: 모달 안으로 옮긴 영역이므로 토스트 단추가 Tab 차례에 든다
    let tabbedToToast = false;
    for (let i = 0; i < 6 && !tabbedToToast; i++) {
      await tp.page.keyboard.press('Tab');
      tabbedToToast = await tp.page.evaluate(() => !!document.activeElement.closest('#toast-region [data-cherrie-part="toast"]'));
    }
    // 모달을 닫고 띄우면 영역이 원래 자리로 돌아간다
    const back = await tp.page.evaluate(async () => {
      document.getElementById('t-dlg').close();
      window.CherrieHeadless.get('toast-region').show({ tone: 'info', title: '돌아옴' });
      await new Promise(r => setTimeout(r, 100));
      return document.getElementById('toast-region').parentElement === document.body;
    });
    // 모달 안에 영역이 있으면 모달 안의 단추는 그 영역에 띄운다(문서 영역은 옮기지 않는다)
    const ownRegion = await tp.page.evaluate(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const dlg = document.createElement('dialog');
      dlg.innerHTML = '<button type="button" id="t-in" data-cherrie-toast=\'{"tone":"danger","title":"모달 영역"}\'>안</button><div class="cherrie-toast-region" data-cherrie="toast" id="toast-region-m"></div>';
      document.body.appendChild(dlg);
      await wait(100);
      dlg.showModal();
      const docBefore = document.querySelectorAll('#toast-region [data-cherrie-part="toast"]').length;
      document.getElementById('t-in').click();
      await wait(100);
      const out = { inModalRegion: document.querySelectorAll('#toast-region-m [data-cherrie-part="toast"]').length, docAdded: document.querySelectorAll('#toast-region [data-cherrie-part="toast"]').length - docBefore, docStayed: document.getElementById('toast-region').parentElement === document.body };
      dlg.close();
      return out;
    });
    const modalCheck = { inModal, afterClick, tabbedToToast, back, ownRegion };
    await tp.page.close();
    console.log('\n토스트 영역 묶기:', JSON.stringify(toastCheck), '\n모달 위:', JSON.stringify(modalCheck));
    assert.deepEqual(toastCheck, { afterPlain: [1, 0], afterTo2: [1, 1] }, '값 없는 단추는 첫 영역에만, 영역 id 를 단 단추는 그 영역에만 띄운다');
    assert.deepEqual(modalCheck, {
      inModal: { moved: true, open: true, hit: true, before: inModal.before }, afterClick: inModal.before - 1, tabbedToToast: true, back: true,
      ownRegion: { inModalRegion: 1, docAdded: 0, docStayed: true }
    }, '열린 모달 안에 영역이 없으면 문서 영역을 모달 안으로 옮겨 누르고 초점을 받게 하고, 모달 안에 영역이 있으면 그 영역에 띄운다');
    assert.deepEqual(tp.errors, []);
    console.log('PASS: 토스트 단추는 영역 하나에만 묶인다. 열린 모달 위 토스트를 누르고 초점을 받는다(모달 안에 영역이 있으면 그 영역에 띄운다)');
  }

  const bareResult = { classes, classesAfter, dlgFocus, dlgBack, alertFocus, drawerFocus, back, under, menuFocus, menuSkip, menuOut, cbList, cbOut, errors: bare.errors };
  await p.close();

  // ── 보고 ──
  let failed = false;
  for (const r of results) {
    const errs = [...r.errors.before.map(e => `옛: ${e}`), ...r.errors.after.map(e => `새: ${e}`)];
    console.log(`\n${r.component}: 걸음 ${r.steps}개, 동작 차이 ${r.diffs.length}개, 콘솔 오류 ${errs.length}개`);
    for (const d of r.diffs) {
      failed = true;
      console.log(`  ✗ ${d.step}. ${d.label}`);
      for (const k of Object.keys(d.before)) {
        if (JSON.stringify(d.before[k]) !== JSON.stringify(d.after[k])) console.log(`      ${k}: 옛 ${JSON.stringify(d.before[k])}\n      ${' '.repeat(k.length)}  새 ${JSON.stringify(d.after[k])}`);
      }
    }
    for (const d of r.intended) console.log(`  의도한 차이 ${d.step}. ${d.label} — ${d.key}: ${d.why}`);
    for (const s of r.shots) {
      console.log(`  캡처 「${s.label}」: 다른 화소 ${s.changedPixels} (${s.percent}%), 그 가운데 2 단계 넘게 다른 화소 ${s.visible}`);
      if (s.visible > 0 && s.why) console.log(`    의도한 캡처 차이: ${s.why}`);
      else if (s.visible > 0) failed = true;
    }
    errs.forEach(e => { console.log(`  콘솔: ${e}`); failed = true; });
  }
  console.log('\n맨 쪽(클래스 없음):', JSON.stringify(bareResult, null, 2));
  assert.equal(bareResult.classes, 0, '맨 쪽 마크업에 class 가 없다');
  assert.equal(bareResult.classesAfter, 0, '헤드리스가 클래스를 달지 않는다');
  assert.equal(bareResult.dlgFocus, 'bare-name', '몸의 첫 조작부에 초점(X 는 건너뜀)');
  assert.deepEqual(bareResult.dlgBack, { open: false, active: 'bare-open' });
  assert.equal(bareResult.alertFocus, 'bare-alert-cancel', 'alertdialog 는 cancel 부위(도움말 링크보다 먼저)');
  assert.equal(bareResult.drawerFocus, 'panel');
  assert.equal(bareResult.back, '설정으로 돌아가기');
  assert.equal(bareResult.under, true);
  assert.equal(bareResult.menuFocus, 'new', '체크된 항목에 초점');
  assert.equal(bareResult.menuSkip, 'dir', '꺼진 항목을 건너뜀');
  assert.deepEqual(bareResult.menuOut, { out: 'dir', active: 'bare-menu-btn', checked: 'true' });
  assert.deepEqual(bareResult.cbList, ['부산+hl']);
  assert.deepEqual(bareResult.cbOut, { out: 'busan', hidden: 'busan', name: 'city' });
  assert.deepEqual(bareResult.errors, []);
  console.log('PASS: 맨 쪽 — 클래스 0개로 대화상자·위험 확인·서랍 쌓기·메뉴·콤보박스가 동작한다');
  if (failed) { console.log('\nFAIL: 지금 미리보기와 다른 곳이 있다'); process.exitCode = 1; }
  else console.log('PASS: 세 부품(+서랍) 미리보기와 동작·캡처가 같다');
} finally {
  await browser.close();
  srv.close();
}
