// 헤드리스 + 디자인 CSS = 지금 미리보기와 같은 화면과 동작인가.
// 같은 장면(누르기·키보드)을 옛 미리보기(components/<부품>/preview.html, 옛 행동 스크립트. 작업 트리가 아니라 legacy.mjs 의 얼린 기준에서 연다)와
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
import { legacyUrl, legacyRoot } from './legacy.mjs';
import { harness, SCENARIOS, lateServerResponse } from './scenarios.mjs';
import { checkFormOwner } from './input/form-owner.mjs';
import { checkIme } from './input/ime.mjs';
import { reviewChecks } from './review-checks.mjs';

const shotsArg = process.argv.indexOf('--shots');
const shotsDir = shotsArg > 0 ? process.argv[shotsArg + 1] : null;
if (shotsDir) await fs.mkdir(shotsDir, { recursive: true });
// --only Edge,Menu : 고른 장면만 돈다(고치는 동안 빨리 보려고). 맨 쪽은 늘 본다
const onlyArg = process.argv.indexOf('--only');
const only = onlyArg > 0 ? process.argv[onlyArg + 1].split(',') : null;

// 견줄 옛 쪽(얼린 기준)을 먼저 마련한다. 태그가 없으면 여기서 멈춘다
await legacyRoot();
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

  // DataTable 서버 모드: 늦게 온 옛 응답은 버린다(옛 스크립트에는 없는 짝짓기라 견주지 않고 헤드리스 쪽만 본다)
  if (!only || only.includes('DataTable')) {
    const dt = await open(`/components/DataTable/headless.html?example=${encodeURIComponent('서버 모드')}`);
    const late = await lateServerResponse(dt.page);
    await dt.page.close();
    console.log('\nDataTable 늦게 온 옛 응답:', JSON.stringify(late));
    assert.ok(late.rows.length > 0 && late.rows.every(t => t.includes(late.want)), `마지막 검색(${late.want})의 행만 보인다(${late.rows})`);
    assert.equal(late.busy, null, '불러오는 중이 풀린다');
    assert.deepEqual(dt.errors, []);
    console.log('PASS: DataTable 서버 모드는 늦게 온 옛 응답(요청 id 가 다르다)을 버린다');
  }
  // 양성 대조: 대응표에서 부위 하나의 클래스를 지우면 견주기가 실패해야 한다(클래스 자국이 동어반복이 아님을 보인다)
  const control = [];
  // 부품마다 한 줄: [장면, 지울 부위(<부품>.<부위>), 돌릴 걸음 수]. 지울 부위는 첫 몇 걸음 안에 보이는 것
  const CONTROLS = [
    ['Combobox', 'combobox.option', 2],
    ['MultiSelect', 'multi-select.tag', 3],
    ['Select', 'select.option', 2],
    // Toolbar: 디자인 묶음이 클래스를 다는 곳은 코어가 만드는 더보기 묶음뿐이다(칸·묶음의 클래스는 작성자 마크업에 있다). 좁게 한 걸음(14)에서 보인다
    ['Toolbar', 'toolbar.more', 14],
    // ContextMenu 는 없다: 그 클래스는 모두 작성자 마크업에서 오고 코어가 그려 대응표 클래스를 받는 요소가 없다
    ['CommandPalette', 'command-palette.item-next', 1],
    // FilterBar: 코어가 만드는 「필터 N」 단추의 클래스. 첫 걸음(390px)에서 보인다
    ['FilterBar', 'filter-bar.toggle', 1],
    // List·RowList·TreeList 는 없다: 클래스가 모두 작성자 마크업에 있고 코어가 그려 대응표 클래스를 받는 요소가 없다
  ];
  for (const [component, drop, n] of CONTROLS) {
    if (only && !only.includes(component)) continue;
    if (!SCENARIOS[component]) continue;  // 이 갈래에 아직 없는 부품
    const r = await compare(component, SCENARIOS[component].slice(0, n).map(([l, a, o = {}]) => [l, a, { ...o, shot: false }]), { after: `/components/${component}/headless.html?drop=${drop}` });
    const caught = r.diffs.some(d => d.step === '끝');
    control.push(`${drop}: ${caught ? '잡음' : '못 잡음'}`);
    assert.ok(caught, `양성 대조: 대응표에서 ${drop} 의 클래스를 지웠는데 견주기가 못 잡는다`);
  }
  if (control.length) console.log(`PASS: 양성 대조 — 대응표 부위 클래스를 지우면 클래스 자국 견주기가 실패한다(${control.join(', ')})`);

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
  // 입력 부품 묶음(0.2 7단계 input): 폼 검사 안의 오류 칸 주인
  await checkFormOwner(open);
  await checkIme(open);

  // 7단계 FilterBar 경계(PR #118 반대 검토 3·4·5·6, 헤드리스만): 작성자 시트 표지, 연 채 바를 떼면 시트도 닫힘,
  // 몸 없는 작성자 시트는 열지 않고 알림, 꺼진 MultiSelect 도 초기화가 지우고 초점을 옮기지 않는다
  if (!only || only.includes('FilterBar')) {
    const fp = await open('/components/FilterBar/headless.html', { width: 390, height: 844 });
    const fbCheck = await fp.page.evaluate(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const warns = [];
      const ow = console.warn;
      console.warn = (...a) => { warns.push(String(a[0])); ow(...a); };
      const bar = (id, sheet) => `<div class="cherrie-filter-bar" role="group" aria-label="${id}" id="${id}" data-cherrie="filter-bar" data-sheet="${sheet}">`
        + `<div class="cherrie-filter-bar__search"><input class="cherrie-input" type="search" aria-label="${id} 찾기"></div>`
        + `<div class="cherrie-tag-group cherrie-filter-bar__group" role="group" aria-label="${id} 상태" data-narrow="sheet">`
        + '<button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="true" data-default>전체</button>'
        + '<button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">진행 중</button></div></div>';
      const sheet = (id, body) => `<dialog class="cherrie-bottom-sheet" id="${id}" data-cherrie="bottom-sheet" aria-label="${id}">`
        + '<section class="cherrie-bottom-sheet__panel" data-cherrie-part="panel" tabindex="-1">'
        + `<div class="cherrie-bottom-sheet__body"${body ? ' data-cherrie-part="body"' : ''}></div>`
        + '<button type="button" data-filter-reset>초기화</button><button type="button" data-cherrie-close>닫기</button></section></dialog>';
      document.body.insertAdjacentHTML('beforeend', bar('fa', 'fa-sheet') + sheet('fa-sheet', true) + bar('fb', 'fb-sheet') + sheet('fb-sheet', false));
      await wait(100);
      const fa = document.getElementById('fa'), faSheet = document.getElementById('fa-sheet');
      const mark = faSheet.getAttribute('data-filter-bar-sheet');
      fa.querySelector('[data-cherrie-part="toggle"]').click();
      await wait(300);
      const opened = { open: faSheet.open, moved: !!faSheet.querySelector('[data-cherrie-part="body"] [data-narrow]') };
      fa.remove();
      await wait(200);
      const afterRemove = { open: faSheet.open, inBody: !!faSheet.querySelector('[data-narrow]') };
      const fb = document.getElementById('fb'), fbSheet = document.getElementById('fb-sheet'), fbToggle = fb.querySelector('[data-cherrie-part="toggle"]');
      const openAttr = fbToggle.getAttribute('data-cherrie-open');
      fbToggle.click();
      await wait(300);
      const noBody = { open: fbSheet.open, stayed: !!fb.querySelector(':scope > [data-narrow]'), warned: warns.some(w => /data-cherrie-part="body"/.test(w)) };
      console.warn = ow;
      return { mark, opened, afterRemove, openAttr, noBody };
    });
    console.log('\nFilterBar 작성자 시트:', JSON.stringify(fbCheck));
    assert.deepEqual(fbCheck, {
      mark: 'author',
      opened: { open: true, moved: true },
      afterRemove: { open: false, inBody: false },
      openAttr: null,
      noBody: { open: false, stayed: true, warned: true }
    }, '작성자 시트 표지·떼면 닫힘·몸 없으면 열지 않고 알림');
    // 꺼진 MultiSelect: 「주문 도구」에 조건 묶음을 더하고 하나 고른 뒤 끈다. 초기화가 지우고, 초점은 초기화 단추에 남는다
    const msCheck = await fp.page.evaluate(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const bar = document.querySelector('[aria-label="주문 도구"]');
      bar.querySelector(':scope > .cherrie-filter-bar__actions').insertAdjacentHTML('beforebegin', '<div class="cherrie-filter-bar__group" role="group" aria-label="조건" data-narrow="sheet">'
        + '<div class="cherrie-multi-select" data-cherrie="multi-select" id="fd-ms-root"><div class="cherrie-multi-select__control"><div class="cherrie-multi-select__tags">'
        + '<input class="cherrie-multi-select__input" id="fd-ms" type="text" placeholder="택배사" aria-label="택배사"></div></div>'
        + '<select class="cherrie-multi-select__source" hidden multiple><option value="c0" selected>한진</option><option value="c1">우체국</option></select></div></div>');
      await wait(200);
      const input = document.getElementById('fd-ms');
      input.disabled = true;
      input.setAttribute('disabled', '');
      await wait(100);
      const tags = () => document.querySelectorAll('#fd-ms-root [data-cherrie-part="tag"]').length;
      const before = tags();
      const label = () => bar.querySelector('[data-cherrie-part="toggle-label"]').textContent;
      const labelBefore = label();
      bar.querySelector('[data-cherrie-part="toggle"]').click();
      await wait(300);
      const sheet = document.getElementById(bar.getAttribute('data-sheet'));
      const reset = sheet.querySelector('[data-filter-reset]');
      reset.focus();
      reset.click();
      await wait(300);
      return { before, labelBefore, after: tags(), labelAfter: label(), focusStays: document.activeElement === reset };
    });
    await fp.page.close();
    console.log('FilterBar 꺼진 MultiSelect 초기화:', JSON.stringify(msCheck));
    assert.deepEqual(msCheck, { before: 1, labelBefore: '필터 1', after: 0, labelAfter: '필터', focusStays: true }, '꺼진 MultiSelect 도 지우고 초점을 옮기지 않는다');
    assert.deepEqual(fp.errors, []);
    console.log('PASS: FilterBar 작성자 시트(표지·떼면 닫힘·몸 없으면 알림)와 꺼진 MultiSelect 초기화');
  }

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
    // API(문서 영역)로 띄웠는데 맨 위 모달 안에 영역이 따로 있으면 그 영역에 넘긴다(handoff). 모달 위에서 누를 수 있다
    const handoff = await tp.page.evaluate(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const dlg = document.createElement('dialog');
      dlg.id = 't-dlg-h';
      dlg.innerHTML = '<p>모달</p><div class="cherrie-toast-region" data-cherrie="toast" id="toast-region-h"></div>';
      document.body.appendChild(dlg);
      await wait(100);
      dlg.showModal();
      const docBefore = document.querySelectorAll('#toast-region [data-cherrie-part="toast"]:not([data-closing])').length;
      const api = window.CherrieHeadless.get('toast-region').show({ tone: 'danger', title: '넘김' });
      await wait(200);
      return { inModalRegion: document.querySelectorAll('#toast-region-h [data-cherrie-part="toast"]').length, docAdded: document.querySelectorAll('#toast-region [data-cherrie-part="toast"]:not([data-closing])').length - docBefore, sameId: !!document.getElementById(api.id) && !!document.getElementById(api.id).closest('#toast-region-h') };
    });
    await tp.page.click('#toast-region-h [data-cherrie-part="toast"] [data-cherrie-part="close"]', { timeout: 2000 }).catch(() => {});
    await tp.page.waitForTimeout(500);
    handoff.afterClick = await tp.page.evaluate(() => { const n = document.querySelectorAll('#toast-region-h [data-cherrie-part="toast"]').length; document.getElementById('t-dlg-h').close(); return n; });
    const modalCheck = { inModal, afterClick, tabbedToToast, back, ownRegion, handoff };
    await tp.page.close();
    console.log('\n토스트 영역 묶기:', JSON.stringify(toastCheck), '\n모달 위:', JSON.stringify(modalCheck));
    assert.deepEqual(toastCheck, { afterPlain: [1, 0], afterTo2: [1, 1] }, '값 없는 단추는 첫 영역에만, 영역 id 를 단 단추는 그 영역에만 띄운다');
    assert.deepEqual(modalCheck, {
      inModal: { moved: true, open: true, hit: true, before: inModal.before }, afterClick: inModal.before - 1, tabbedToToast: true, back: true,
      ownRegion: { inModalRegion: 1, docAdded: 0, docStayed: true },
      handoff: { inModalRegion: 1, docAdded: 0, sameId: true, afterClick: 0 }
    }, '열린 모달 안에 영역이 없으면 문서 영역을 모달 안으로 옮겨 누르고 초점을 받게 하고, 모달 안에 영역이 있으면 그 영역에 띄운다');
    assert.deepEqual(tp.errors, []);
    console.log('PASS: 토스트 단추는 영역 하나에만 묶인다. 열린 모달 위 토스트를 누르고 초점을 받는다(모달 안에 영역이 있으면 그 영역에 띄운다)');
  }

  // 넘침 목록: 몇 번에 걸쳐 접고 펴도 줄 + 상자의 차례가 원래 차례(100% 폭에서 줄의 차례)와 같다(헤드리스).
  // 양성 대조: 같은 검사가 옛 스크립트(접힌 항목을 상자 끝에 붙인다)의 순서 깨짐을 잡는다
  if (!only || only.includes('OverflowList')) {
    const orderOf = async url => {
      const o = await open(url, { width: 390, height: 844 });
      const res = await o.page.evaluate(async () => {
        const wait = ms => new Promise(r => setTimeout(r, ms));
        const wrap = document.getElementById('overflow-wrap'), root = document.getElementById('topic-overflow');
        const name = it => it.textContent.trim();
        const read = () => [...root.querySelectorAll('.cherrie-overflow__track .cherrie-overflow__item')].map(name).concat([...root.querySelectorAll('.cherrie-overflow__panel-list .cherrie-overflow__item')].map(name));
        wrap.style.width = '100%'; await wait(300);
        const full = read();
        const bad = [];
        for (const w of ['35%', '100%', '50%', '20%', '70%', '35%']) { wrap.style.width = w; await wait(300); const now = read(); if (now.join() !== full.join()) bad.push(`${w}: ${now.join()}`); }
        return { full: full.length, bad };
      });
      await o.page.close();
      return res;
    };
    const fresh = await orderOf('/components/OverflowList/headless.html');
    const old = await orderOf(legacyUrl('/components/OverflowList/preview.html'));
    console.log('\n넘침 목록 차례:', JSON.stringify({ fresh, old }));
    assert.ok(fresh.full > 3 && fresh.bad.length === 0, `헤드리스는 원래 차례를 지킨다: ${fresh.bad.join(' / ')}`);
    assert.ok(old.bad.length > 0, '양성 대조: 같은 검사가 옛 스크립트의 차례 깨짐을 잡는다');
    console.log('PASS: 넘침 목록은 여러 번 접고 펴도 원래 차례를 지킨다(같은 검사가 옛 스크립트의 깨짐을 잡는다)');
  }
  // 반대 검토 4·8·9·11: 탐색 부품 경계(클래스 없는 쪽)
  const ne = await open('/tools/headless/nav-edge.html');
  const np = ne.page;
  const navEdge = {};
  navEdge.asideInertAtStart = await np.evaluate(() => document.getElementById('ne-aside').hasAttribute('inert'));
  await np.click('#ne-step-move');
  await np.waitForTimeout(100);
  navEdge.stepper = await np.evaluate(() => ({
    step: document.getElementById('ne-steps').getAttribute('data-step'),
    status: [...document.querySelectorAll('#ne-steps li')].map(li => li.getAttribute('data-status') || (li.getAttribute('aria-current') ? 'current' : ''))
  }));
  await np.click('#ne-open');
  await np.waitForTimeout(200);
  navEdge.open = await np.evaluate(() => ({
    inner: document.getElementById('ne-inner').hasAttribute('inert'),
    main: document.querySelector('#ne-frame > main').hasAttribute('inert'),
    aside: document.getElementById('ne-aside').hasAttribute('inert')
  }));
  // 서랍 안에서 Tab: 지금 항목(홈) 다음은 안쪽 영역의 링크다(안쪽이 inert 면 건너뛰고 감아 돈다)
  navEdge.focusOpen = await np.evaluate(() => document.activeElement.id);
  await np.keyboard.press('Tab');
  navEdge.tab = await np.evaluate(() => document.activeElement.id);
  await np.keyboard.press('Escape');
  await np.waitForTimeout(200);
  navEdge.closed = await np.evaluate(() => ({
    main: document.querySelector('#ne-frame > main').hasAttribute('inert'),
    aside: document.getElementById('ne-aside').hasAttribute('inert')
  }));
  await np.click('#ne-sb1 a[href="#c"]');
  await np.waitForTimeout(100);
  navEdge.shellSync = await np.evaluate(() => ['ne-sb1', 'ne-sb2', 'ne-sb3'].map(id => [...document.querySelectorAll(`#${id} a`)].findIndex(a => a.getAttribute('aria-current') === 'page')));
  await np.evaluate(() => window.scrollTo(0, 400));
  await np.waitForTimeout(150);
  navEdge.topScrolled = await np.evaluate(() => document.getElementById('ne-top').hasAttribute('data-scrolled'));
  navEdge.errors = ne.errors;
  await np.close();
  console.log('\n탐색 부품 경계:', JSON.stringify(navEdge));
  assert.deepEqual(navEdge, {
    asideInertAtStart: true,
    stepper: { step: '2', status: ['done', 'done', 'current'] },
    open: { inner: false, main: true, aside: true },
    focusOpen: 'ne-nav-a',
    tab: 'ne-inner-a',
    closed: { main: false, aside: true },
    shellSync: [2, 2, 0],
    topScrolled: true,
    errors: []
  }, '앱이 옮긴 aria-current 를 따르고, 서랍 안 data-region 은 영역이 아니고, 작성자 inert 는 남고, 없는 스크롤 대상은 창으로');
  console.log('PASS: 탐색 부품 경계 — Stepper 작성자 aria-current, Frame 직계 영역·작성자 inert, 없는 스크롤 대상은 창');

  const bareResult = { classes, classesAfter, dlgFocus, dlgBack, alertFocus, drawerFocus, back, under, menuFocus, menuSkip, menuOut, cbList, cbOut, errors: bare.errors };
  await p.close();

  // ── 보고 ──
  // 캡처 허용: 「부품/걸음 이름」 → { visible, why }. 원인을 확인하기 전에는 아무것도 적지 않는다(React 쪽 SHOT_ALLOW 와 같은 꼴)
  const SHOT_ALLOW = {};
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
      const allow = SHOT_ALLOW[`${r.component}/${s.label}`];
      if (s.visible > 0 && s.why) console.log(`    의도한 캡처 차이: ${s.why}`);
      else if (s.visible > 0 && allow && s.visible <= allow.visible) console.log(`    허용: ${allow.why}`);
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
  // 반대 검토(PR #107)에서 나온 결함: 샘플 사이트·저장소 전체·연결 층
  for (const [ok, msg] of await reviewChecks({ open })) { console.log(`${ok ? 'PASS' : '  ✗ FAIL'}: 검토 — ${msg}`); if (!ok) failed = true; }
  if (failed) { console.log('\nFAIL: 지금 미리보기와 다른 곳이 있다'); process.exitCode = 1; }
  else console.log('PASS: 세 부품(+서랍) 미리보기와 동작·캡처가 같다');
} finally {
  await browser.close();
  srv.close();
}
