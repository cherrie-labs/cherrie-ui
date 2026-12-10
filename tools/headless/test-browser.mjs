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

// 페이지 안에서 지금 상태를 같은 꼴로 적는다. 상태 사전의 이름(data-closing, data-highlighted)으로 읽는다
function observe() {
  const name = el => {
    if (!el || el === document.body) return 'body';
    const label = el.getAttribute('aria-label') || (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 24) || el.value || '';
    return `${el.tagName.toLowerCase()}${el.id && el.getAttribute('role') !== 'option' ? `#${el.id}` : ''}${el.getAttribute('role') ? `[${el.getAttribute('role')}]` : ''}:${label}`;
  };
  const listbox = [...document.querySelectorAll('[role="listbox"]')].find(l => l.matches(':popover-open'));
  const active = document.activeElement;
  const ad = active && active.getAttribute('aria-activedescendant');
  return {
    active: name(active),
    activedescendant: ad ? name(document.getElementById(ad)) : null,
    dialogs: [...document.querySelectorAll('dialog')].filter(d => d.open).map(d => ({
      id: d.id,
      closing: d.hasAttribute('data-closing'),
      under: d.getAttribute('data-under') === 'true' || d.hasAttribute('data-under'),
      level: d.getAttribute('data-level')
    })),
    back: [...document.querySelectorAll('.cherrie-drawer__back, [data-cherrie-part="back"]')].map(b => `${b.getAttribute('aria-label')}|${b.textContent.trim()}`),
    popovers: [...document.querySelectorAll(':popover-open')].map(p => p.id || p.getAttribute('role')),
    expanded: [...document.querySelectorAll('[aria-expanded]')].map(e => `${e.id || e.getAttribute('aria-label') || e.textContent.trim().slice(0, 8)}=${e.getAttribute('aria-expanded')}`),
    checked: [...document.querySelectorAll('[role^="menuitem"][aria-checked]')].map(e => `${e.getAttribute('data-value')}=${e.getAttribute('aria-checked')}`),
    options: listbox ? [...listbox.querySelectorAll('[role="option"]')].map(o =>
      `${o.textContent.trim()}${o.getAttribute('aria-selected') === 'true' ? '+sel' : ''}${o.getAttribute('aria-disabled') === 'true' ? '+dis' : ''}${o.hasAttribute('data-highlighted') ? '+hl' : ''}`) : null,
    listStatus: listbox ? [...listbox.querySelectorAll('[role="presentation"]')].map(s => s.textContent.trim()).filter(Boolean) : null,
    busy: [...document.querySelectorAll('[data-cherrie="combobox"]')].filter(r => r.getAttribute('aria-busy') === 'true').map(r => r.id),
    values: [...document.querySelectorAll('[data-cherrie="combobox"]')].map(r => {
      const input = r.querySelector('input:not([type=hidden])'), hidden = r.querySelector('input[type=hidden]');
      return `${r.id}:${input ? input.value : ''}|${hidden ? `${hidden.name}=${hidden.value}` : '-'}|clear=${(() => { const c = r.querySelector('button[aria-label="선택 지우기"]'); return c ? !c.hidden : null; })()}`;
    }),
    outputs: [...document.querySelectorAll('.pv-out')].map(o => o.textContent.trim())
  };
}

async function open(url) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  page.setDefaultTimeout(2500);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  // 막은 바깥 글꼴의 불러오기 실패는 세지 않는다
  page.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED/.test(m.text())) errors.push(m.text()); });
  // 바깥 글꼴은 막는다: 두 쪽이 같은 글꼴(대체 글꼴)로 그려 캡처를 견줄 수 있게
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  await page.goto(base + url);
  await page.waitForFunction(() => document.readyState === 'complete');
  if (!url.includes('preview.html') && !url.includes('-old.html')) await page.waitForSelector('html[data-headless-ready]', { state: 'attached' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(100);
  return { page, errors };
}

const settle = page => page.evaluate(() => new Promise(r => setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(r)), 0)));
const waitAnimations = page => page.waitForFunction(() => document.getAnimations().every(a => a.playState !== 'running'), null, { timeout: 3000 }).catch(() => {});

/** 장면 하나를 두 쪽에서 돌려 걸음마다 견준다 */
async function compare(component, scenario) {
  const urls = PAGES[component] || { before: `/components/${component}/preview.html`, after: `/components/${component}/headless.html` };
  const before = await open(urls.before);
  const after = await open(urls.after);
  const diffs = [];
  const intended = [];
  const shots = [];
  let step = 0;
  for (const [label, act, opts = {}] of scenario) {
    step++;
    const failures = [];
    for (const side of [before, after]) {
      try { await act(side.page); } catch (e) { failures.push(`${side === before ? '옛' : '새'}: ${String(e.message).split('\n')[0]}`); }
      await settle(side.page);
      if (opts.wait) await side.page.waitForTimeout(opts.wait);
    }
    const [a, b] = await Promise.all([before.page.evaluate(observe), after.page.evaluate(observe)]);
    // 의도한 차이(opts.differs: 칸 → 까닭)는 견주지 않고 따로 적는다
    const allowed = opts.differs || {};
    for (const k of Object.keys(allowed)) {
      if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) intended.push({ step, label, key: k, why: allowed[k], before: a[k], after: b[k] });
      delete a[k]; delete b[k];
    }
    try { assert.deepEqual(b, a); assert.deepEqual(failures, []); } catch {
      diffs.push({ step, label, before: { ...a, failures: [] }, after: { ...b, failures } });
    }
    if (opts.shot) {
      // 마우스를 먼저 치우고(가리킴 전환이 끝나게) 깜빡이는 입력 커서는 감춘 뒤 찍는다
      await before.page.mouse.move(0, 0); await after.page.mouse.move(0, 0);
      for (const pg of [before.page, after.page]) await pg.addStyleTag({ content: '* { caret-color: transparent !important; }' });
      await Promise.all([waitAnimations(before.page), waitAnimations(after.page)]);
      await Promise.all([settle(before.page), settle(after.page)]);
      const [pa, pb] = await Promise.all([before.page.screenshot(), after.page.screenshot()]);
      const ia = decodePNG(pa), ib = decodePNG(pb);
      const cmp = compareImages(ib, ia);
      // 눈에 띄는 차이: 한 채널이라도 2 단계보다 크게 다른 화소(모서리 안티에일리어싱의 ±1 은 뺀다)
      let visible = 0;
      if (ia.width === ib.width && ia.height === ib.height) {
        for (let i = 0; i < ia.data.length; i += 4) {
          if (Math.abs(ia.data[i] - ib.data[i]) > 2 || Math.abs(ia.data[i + 1] - ib.data[i + 1]) > 2 || Math.abs(ia.data[i + 2] - ib.data[i + 2]) > 2) visible++;
        }
      } else visible = cmp.changedPixels;
      shots.push({ label, changedPixels: cmp.changedPixels, visible, percent: Number(cmp.percent.toFixed(4)) });
      if (shotsDir) {
        await fs.writeFile(path.join(shotsDir, `${component}-${step}-before.png`), pa);
        await fs.writeFile(path.join(shotsDir, `${component}-${step}-after.png`), pb);
      }
    }
  }
  const errors = { before: before.errors, after: after.errors };
  await before.page.close(); await after.page.close();
  return { component, steps: step, diffs, intended, shots, errors };
}

const click = sel => p => p.click(sel);
const press = key => p => p.keyboard.press(key);
const focus = sel => p => p.focus(sel);
const type = (sel, text) => async p => { await p.focus(sel); await p.keyboard.type(text); };
const fill = (sel, text) => p => p.fill(sel, text);
const exitWait = { wait: 450 };

/** 미리보기가 아닌 쪽에서 견주는 장면: 경계 장면 쪽(tools/headless/edge.html)의 옛 행동 스크립트판과 헤드리스판 */
const PAGES = { Edge: { before: '/tools/headless/edge-old.html', after: '/tools/headless/edge.html' } };

const SCENARIOS = {
  Dialog: [
    ['연 단추를 누르면 열리고 data-autofocus(취소)에 초점', click('[data-cherrie-open="dlg"]'), { shot: true }],
    ['Tab 은 대화상자 안을 돈다 1', press('Tab')],
    ['Tab 은 대화상자 안을 돈다 2', press('Tab')],
    ['Tab 은 대화상자 안을 돈다 3', press('Tab')],
    ['Shift+Tab', press('Shift+Tab')],
    ['Esc 로 닫는 중', press('Escape')],
    ['닫히고 연 단추로 초점 복귀', () => {}, exitWait],
    ['키보드 Enter 로 다시 열기', press('Enter')],
    ['막(바깥)을 누르면 닫힌다', p => p.mouse.click(10, 10), exitWait],
    ['다시 열고 취소 단추', click('[data-cherrie-open="dlg"]')],
    ['취소로 닫기', click('#dlg [data-autofocus]'), exitWait],
    ['크게 열기: 머리 도구의 첫 조작부에 초점(X 는 건너뜀)', click('[data-cherrie-open="dlg-full"]'), { shot: true }],
    ['X 로 닫기', click('#dlg-full [data-cherrie-close]'), exitWait]
  ],
  Drawer: [
    ['오른쪽 서랍: 패널에 초점', click('[data-cherrie-open="dr-right"]'), { shot: true, wait: 400 }],
    ['둘째 단: 아래 단이 밀리고 돌아가기 단추', click('#dr-right [data-cherrie-open="dr-stack"]'), { shot: true, wait: 400 }],
    ['Esc 는 위 단만 닫는다', press('Escape'), { wait: 450 }],
    ['다시 둘째 단', click('#dr-right [data-cherrie-open="dr-stack"]'), { wait: 400 }],
    ['돌아가기 단추로 위 단 닫기', click('#dr-stack .cherrie-drawer__back'), { wait: 450 }],
    ['다시 둘째 단을 열고', click('#dr-right [data-cherrie-open="dr-stack"]'), { wait: 400 }],
    ['아래 단을 닫으면 위 단부터 닫힌다', p => p.evaluate(() => (window.CherrieHeadless ? window.CherrieHeadless.get('dr-right') : window.Cherrie.drawer).close(window.CherrieHeadless ? undefined : 'dr-right')), { wait: 450 }],
    ['아래 시트', click('[data-cherrie-open="dr-bottom"]'), { shot: true, wait: 400 }],
    ['닫기 단추', click('#dr-bottom .cherrie-drawer__foot [data-cherrie-close]'), { wait: 450 }]
  ],
  Menu: [
    ['마우스로 열면 초점은 단추에 남는다', click('[aria-controls="menu-2"]'), { shot: true }],
    ['Esc 로 닫고 단추로', press('Escape')],
    ['Enter 로 열면 체크된 항목에 초점', press('Enter')],
    ['↓', press('ArrowDown')],
    ['↓', press('ArrowDown')],
    ['↓ (구분선 건너뜀)', press('ArrowDown')],
    ['↓ 끝에서 처음으로', press('ArrowDown')],
    ['End', press('End')],
    ['Home', press('Home')],
    ['↓ 다음 Enter 로 이름순 고르기 — 닫히고 단추로', async p => { await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); }],
    ['체크 항목 고르기: 뒤집기', async p => { await p.keyboard.press('Enter'); await p.keyboard.press('End'); await p.keyboard.press('Enter'); }],
    ['첫 메뉴: 단추에서 ↓ 로 열면 첫 항목', async p => { await p.focus('[aria-controls="menu-1"]'); await p.keyboard.press('ArrowDown'); }],
    ['↑ 는 끝(꺼진 항목은 건너뜀)', press('ArrowUp')],
    ['↑', press('ArrowUp')],
    ['↑ 꺼진 「이동」을 건너뜀', press('ArrowUp')],
    ['Tab 은 닫고 다음으로', press('Tab')],
    ['다시 열고 바깥 누르기', async p => { await p.click('[aria-controls="menu-1"]'); await p.mouse.click(700, 600); }],
    ['마우스로 열고 항목 누르기', async p => { await p.click('[aria-controls="menu-1"]'); await p.click('#menu-1 [data-value="copy"]'); }]
  ],
  Combobox: [
    ['칸을 누르면 열린다', click('#cb-country'), { shot: true }],
    ['「일」을 치면 걸러지고 첫 행 강조', p => p.keyboard.type('일'), { shot: true }],
    ['↓', press('ArrowDown')],
    ['Enter 로 고르기', press('Enter')],
    ['다시 ↓ 로 열면 고른 값 강조', press('ArrowDown')],
    ['↑', press('ArrowUp')],
    ['Home·End 는 열려 있고 강조가 있을 때만', async p => { await p.keyboard.press('End'); await p.keyboard.press('Home'); }],
    ['Esc 로 닫기', press('Escape')],
    ['글자를 고치고 닫힌 채 Esc 는 되돌린다', async p => { await p.keyboard.type('x'); await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); }],
    ['글자를 고치고 바깥으로 나가면 되돌린다', async p => { await p.keyboard.type('y'); await p.mouse.click(1100, 850); }],
    ['칸을 비우면 고른 값이 풀린다', async p => { await p.click('#cb-country'); await p.keyboard.press('Control+a'); await p.keyboard.press('Meta+a'); await p.keyboard.press('Backspace'); }, { differs: { values: '옛 스크립트는 칸을 비워 고른 값을 풀어도 숨은 칸(폼 값)을 다음 sync 까지 옛 값으로 둔다. 헤드리스는 바로 비운다' } }],
    ['Tab 은 닫는다', press('Tab')],
    ['도시: 묶음 머리·아이콘·꺼진 항목', click('#cb-city'), { shot: true }],
    ['목록에 없는 도시는 새로 만들기 행', p => p.keyboard.type('대전'), { shot: true }],
    ['새로 만들기를 Enter', press('Enter')],
    ['다시 열면 만든 도시가 목록 끝에', async p => { await p.keyboard.press('Control+a'); await p.keyboard.press('Meta+a'); await p.keyboard.press('Backspace'); await p.keyboard.type('대'); }, { differs: { values: '옛 스크립트는 칸을 비워 고른 값을 풀어도 숨은 칸(폼 값)을 다음 sync 까지 옛 값으로 둔다. 헤드리스는 바로 비운다' } }],
    ['마우스로 행 위를 지나면 강조', p => p.hover('#cb-city-root [role="option"]'), { differs: { values: '옛 스크립트는 칸을 비워 고른 값을 풀어도 숨은 칸(폼 값)을 다음 sync 까지 옛 값으로 둔다. 헤드리스는 바로 비운다' } }],
    ['마우스로 고르기', p => p.click('#cb-city-root [role="option"]')],
    ['▾ 단추로 열고 닫기', async p => { await p.click('#cb-city-root button[aria-label="목록 열기"]'); }],
    ['▾ 다시 누르면 닫힘', p => p.click('#cb-city-root button[aria-label="목록 열기"]')],
    ['지우기 단추', p => p.click('#cb-sel-root button[aria-label="선택 지우기"]')],
    ['비동기: 치면 불러오는 중', type('#cb-async', '아'), { shot: true }],
    ['0.4초 뒤 결과', () => {}, { wait: 900, shot: true }],
    ['↓ Enter 로 고르기', async p => { await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); }],
    ['꺼진 칸은 열리지 않는다', p => p.click('#cb-dis', { force: true })],
    ['읽기 전용 칸은 열리지 않는다', async p => { await p.click('#cb-ro'); await p.keyboard.press('ArrowDown'); }],
    ['틀 빈 곳을 누르면 입력 칸에 초점', p => p.click('#cb-err-root .cherrie-combobox__control', { position: { x: 300, y: 10 } })]
  ],
  // 반대 검토에서 나온 경계 장면
  Edge: [
    ['메뉴 항목이 대화상자를 여는 단추이기도 하다: 열리고 「취소」에 초점', async p => { await p.click('#e-menu-btn'); await p.click('#e-menu [data-value="delete"]'); }, { wait: 300 }],
    ['Esc 로 닫기', press('Escape'), exitWait],
    ['앱이 showModal() 로 연 대화상자', click('#e-dB-show'), { wait: 100, differs: { active: '옛 스크립트는 앱이 직접 연 대화상자에 첫 초점 규칙을 쓰지 않아 브라우저가 고른 상자에 초점이 있다. 헤드리스는 열림을 따라잡고 같은 규칙(몸의 첫 입력 칸)을 쓴다' } }],
    ['그 대화상자도 Esc 로 닫힌다', press('Escape'), exitWait],
    ['다시 showModal(), 닫기 단추로 닫힌다', async p => { await p.click('#e-dB-show'); await p.waitForTimeout(100); await p.click('#dB-close'); }, exitWait],
    ['(정리) 열린 대화상자를 모두 닫는다', p => p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())), exitWait],
    ['앱이 showModal() 로 연 서랍을 Esc 로 닫는다', async p => { await p.click('#e-drB-show'); await p.waitForTimeout(400); await p.keyboard.press('Escape'); }, { ...exitWait, differs: { dialogs: '옛 서랍 스크립트는 앱이 직접 showModal() 한 서랍의 Esc 를 막고 닫지 않는다(옛 결함). 헤드리스는 브라우저의 실제 열림을 따라 닫는다', active: '위와 같은 까닭(옛은 서랍 안 닫기 단추에 초점이 남는다)' } }],
    ['(정리) 열린 대화상자를 모두 닫는다', p => p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())), exitWait],
    ['앱이 메뉴 항목의 aria-checked 를 바꾼다', click('#e-set-wrap'), { wait: 50 }],
    ['Enter 로 열면 앱이 체크한 항목에 초점', async p => { await p.focus('#e-menu2-btn'); await p.keyboard.press('Enter'); }, { wait: 100 }],
    ['그 항목을 누르면 꺼진다', p => p.click('#e-wrap'), { wait: 50 }],
    ['(정리) 열린 대화상자를 모두 닫는다', p => p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())), exitWait],
    ['위험 단추가 있는 role=dialog(data-autofocus 없음)', click('#e-dD-open'), { differs: { active: '옛 스크립트는 .cherrie-btn--danger 클래스를 읽어 위험 확인으로 보고 발의 「취소」에 초점을 준다. 헤드리스는 클래스를 읽지 않으므로 role="alertdialog" 를 달아야 같은 규칙이 걸린다(없으면 몸의 첫 조작부)' } }],
    ['닫기', press('Escape'), exitWait],
    ['(정리) 열린 대화상자를 모두 닫는다', p => p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())), exitWait],
    ['위험 앞 + 둘 다 닫기: 「취소」(cancel 부위)에 초점, 「지우기」가 아니다', click('#e-dF1-open'), { wait: 300 }],
    ['닫기', press('Escape'), exitWait],
    ['위험에만 닫기: cancel 부위가 닫기 단추가 아니어도 「취소」에 초점', click('#e-dF2-open'), { wait: 300 }],
    ['닫기', press('Escape'), exitWait],
    ['cancel 부위 없음: 어떤 단추에도 초점을 주지 않고 대화상자 자체에 준다', click('#e-dF3-open'), { wait: 300 }],
    ['닫기', press('Escape'), exitWait],
    ['(정리) 열린 대화상자를 모두 닫는다', p => p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())), exitWait],
    ['aria-label 로 이름을 단 서랍을 둘째 단으로', async p => { await p.click('#e-drE1-open'); await p.waitForTimeout(400); await p.click('#e-drE2-open'); }, { wait: 400 }],
    ['Esc 두 번', async p => { await p.keyboard.press('Escape'); await p.waitForTimeout(450); await p.keyboard.press('Escape'); }, exitWait],
    ['(정리) 열린 대화상자를 모두 닫는다', p => p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())), exitWait],
    ['비동기: 치고 기다리는 동안 칸을 떠난다', async p => { await p.focus('#e-cb'); await p.keyboard.type('호'); await p.mouse.click(1100, 850); }, { wait: 600 }],
    ['다시 누르면 다시 요청해 결과가 온다', click('#e-cb'), { wait: 600 }]
  ]
};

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
      if (s.visible > 0) failed = true;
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
