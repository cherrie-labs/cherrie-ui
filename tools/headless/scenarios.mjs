// 시범 부품의 장면(걸음)과 견주기 도구. 헤드리스 바닐라 시험(test-browser.mjs)과 React 시험(tools/react/test-react.mjs)이 같이 쓴다.
// 걸음마다 본 것(초점, 열림, ARIA, 결과 글자)을 observe() 로 같은 꼴로 적어, 지금 미리보기와 견준다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { decodePNG } from '../capture/png.mjs';
import { compareImages } from '../capture/image-check.mjs';

// 페이지 안에서 지금 상태를 같은 꼴로 적는다. 상태 사전의 이름(data-closing, data-highlighted)으로 읽는다
export function observe() {
  const name = el => {
    if (!el || el === document.body) return 'body';
    // 글자 사이 공백은 뺀다(미리보기 HTML 의 줄바꿈과 JSX 처럼 공백 없이 쓴 마크업이 같게 읽힌다)
    const label = el.getAttribute('aria-label') || (el.textContent || '').replace(/\s+/g, '').slice(0, 24) || el.value || '';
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
    busy: [...document.querySelectorAll('[data-cherrie="combobox"], .cherrie-combobox')].filter(r => r.getAttribute('aria-busy') === 'true').map(r => r.id),
    values: [...document.querySelectorAll('[data-cherrie="combobox"], .cherrie-combobox')].map(r => {
      const input = r.querySelector('input:not([type=hidden])'), hidden = r.querySelector('input[type=hidden]');
      return `${r.id}:${input ? input.value : ''}|${hidden ? `${hidden.name}=${hidden.value}` : '-'}|clear=${(() => { const c = r.querySelector('button[aria-label="선택 지우기"]'); return c ? !c.hidden : null; })()}`;
    }),
    outputs: [...document.querySelectorAll('.pv-out')].map(o => o.textContent.trim()),
    // 목록·나무(List·RowList·TreeList): 결과 줄, 고름·체크, Tab 진입점, 숨은 묶음
    results: [...document.querySelectorAll('.pv-result')].map(o => o.textContent.trim()),
    picked: [...document.querySelectorAll('[role="listbox"]:not([popover]) [role="option"][aria-selected="true"], [role="treeitem"][aria-selected="true"], [role="button"][aria-selected="true"]')].map(e => e.id || e.getAttribute('data-value') || e.getAttribute('data-key')),
    treeChecked: [...document.querySelectorAll('[role="treeitem"][aria-checked]')].map(e => `${e.id}=${e.getAttribute('aria-checked')}`),
    tabstops: [...document.querySelectorAll('[role="listbox"]:not([popover]) [role="option"], [role="treeitem"]')].filter(e => e.getAttribute('tabindex') === '0').map(e => e.id || e.getAttribute('data-value')),
    hiddenGroups: [...document.querySelectorAll('[role="tree"] [role="group"]')].map(g => g.hidden),
    // 디자인 클래스의 자국: cherrie- 클래스를 단 요소마다 「태그.클래스들」(문서 순서). 헤드리스+디자인 묶음이 단 클래스가
    // 옛 스크립트가 단 것과 같아야 한다. 대응표로 설명 못 하는 클래스가 남거나 빠지면 여기서 갈린다(동작 견주기가 동어반복이 되지 않게)
    // 보이는 요소만 센다(옛 목록 상자는 닫혀도 옵션을 남기고 헤드리스는 비운다 — 보이지 않는 내용은 견주지 않는다).
    // 코어가 style 로 숨긴 알림 칸(VISUALLY_HIDDEN)은 옛 .cherrie-sr-only 와 같은 것으로 적는다
    classes: [...document.querySelectorAll('body *')].filter(el => el.checkVisibility()).map(el => {
      const own = [...el.classList].filter(c => c.startsWith('cherrie-'));
      if (!own.length && el.style && el.style.clip === 'rect(0px, 0px, 0px, 0px)' && el.style.position === 'absolute') own.push('cherrie-sr-only');
      return own.length ? `${el.localName}.${own.sort().join('.')}` : null;
    }).filter(Boolean),
    // MultiSelect: 태그(넘친 태그 표시), +N, 숨은 칸, 자리 글자, 지우기 단추
    multi: [...document.querySelectorAll('[data-cherrie="multi-select"]')].map(r => {
      const input = r.querySelector('input:not([type=hidden])');
      const tags = [...r.querySelectorAll('.cherrie-multi-select__tag')].map(t => `${t.textContent.trim()}${t.hasAttribute('data-extra') ? '+extra' : ''}`);
      const more = r.querySelector('.cherrie-multi-select__more');
      const clear = r.querySelector('button[aria-label="모두 지우기"]');
      return `${r.id}:${tags.join(',')}|more=${more && !more.hidden ? `${more.textContent}/${more.getAttribute('aria-label')}` : '-'}|${[...r.querySelectorAll('input[type=hidden]')].map(h => `${h.name}=${h.value}`).join(',')}|ph=${input ? input.getAttribute('placeholder') || '' : ''}|clear=${clear ? !clear.hidden : null}`;
    })
  };
}

/**
 * 장면을 돌릴 도구 한 벌. browser·base(서버 주소)를 받는다. 다른 시험(tools/react)도 같은 걸음을 쓴다.
 * @param {{ browser: any, base: string, shotsDir?: string | null }} env
 */
export function harness({ browser, base, shotsDir = null }) {
async function open(url, { width = 1200, height = 900, ready = null } = {}) {
  const page = await browser.newPage({ viewport: { width, height } });
  page.setDefaultTimeout(2500);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  // 막은 바깥 글꼴의 불러오기 실패는 세지 않는다
  page.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED/.test(m.text())) errors.push(m.text()); });
  // 바깥 글꼴은 막는다: 두 쪽이 같은 글꼴(대체 글꼴)로 그려 캡처를 견줄 수 있게
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  await page.goto(base + url);
  await page.waitForFunction(() => document.readyState === 'complete');
  // 견줄 쪽(미리보기·옛 스크립트판)이 아니면 연결 층이 다 붙었다는 표시를 기다린다. React 쪽은 ready 로 제 표시를 준다
  if (ready) await page.waitForSelector(ready, { state: 'attached' });
  else if (!url.includes('preview.html') && !url.includes('-old.html')) await page.waitForSelector('html[data-headless-ready]', { state: 'attached' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(100);
  return { page, errors };
}

const settle = page => page.evaluate(() => new Promise(r => setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(r)), 0)));
const waitAnimations = page => page.waitForFunction(() => document.getAnimations().every(a => a.playState !== 'running'), null, { timeout: 3000 }).catch(() => {});

/**
 * 장면 하나를 두 쪽에서 돌려 걸음마다 견준다. 기본은 지금 미리보기(옛 행동) ↔ 헤드리스 시범 쪽
 * @param {{ after?: string, ready?: string, width?: number, height?: number, theme?: string, tag?: string }} [o]
 */
async function compare(component, scenario, o = {}) {
  const withTheme = url => (o.theme ? `${url}${url.includes('?') ? '&' : '?'}theme=${o.theme}` : url);
  const view = { width: o.width || 1200, height: o.height || 900 };
  const urls = PAGES[component] || {};
  const before = await open(withTheme(o.before || urls.before || `/components/${component}/preview.html`), view);
  const after = await open(withTheme(o.after || urls.after || `/components/${component}/headless.html`), { ...view, ready: o.ready || null });
  const diffs = [];
  const intended = [];
  const shots = [];
  const seen = { before: new Set(), after: new Set() };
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
    // 클래스 자국은 걸음마다 견주지 않고 장면 전체에서 본 종류를 모아 끝에 견준다(닫히는 움직임 동안 보이는 때가 쪽마다 조금 다르다)
    a.classes.forEach(c => seen.before.add(c)); b.classes.forEach(c => seen.after.add(c));
    delete a.classes; delete b.classes;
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
        await fs.writeFile(path.join(shotsDir, `${component}${o.tag || ''}-${step}-before.png`), pa);
        await fs.writeFile(path.join(shotsDir, `${component}${o.tag || ''}-${step}-after.png`), pb);
      }
    }
  }
  // 장면 전체에서 본 디자인 클래스 자국이 같아야 한다. 대응표로 설명 못 하는 클래스가 새 쪽에 남거나, 대응표에서 빠져 새 쪽에 없으면 실패다
  const onlyBefore = [...seen.before].filter(c => !seen.after.has(c)).sort();
  const onlyAfter = [...seen.after].filter(c => !seen.before.has(c)).sort();
  if (onlyBefore.length || onlyAfter.length) {
    diffs.push({ step: '끝', label: '장면 전체의 디자인 클래스 자국', before: { classes: onlyBefore }, after: { classes: onlyAfter, failures: [] } });
  }
  const errors = { before: before.errors, after: after.errors };
  await before.page.close(); await after.page.close();
  return { component, steps: step, diffs, intended, shots, errors, classKinds: seen.after.size };
}
return { open, compare, settle, waitAnimations };
}

export const click = sel => p => p.click(sel);
export const press = key => p => p.keyboard.press(key);
export const focus = sel => p => p.focus(sel);
export const type = (sel, text) => async p => { await p.focus(sel); await p.keyboard.type(text); };
export const fill = (sel, text) => p => p.fill(sel, text);
export const exitWait = { wait: 450 };

/** 미리보기가 아닌 쪽에서 견주는 장면: 경계 장면 쪽(tools/headless/edge.html)의 옛 행동 스크립트판과 헤드리스판 */
export const PAGES = { Edge: { before: '/tools/headless/edge-old.html', after: '/tools/headless/edge.html' } };

export const SCENARIOS = {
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
    // Enter 의 click 이 연 popover 의 toggle 사건은 다음 작업에 온다. 그 전에 End 가 닿으면 단추가 받는다(사람 손으로는 없는 간격이라 기다린다)
    ['체크 항목 고르기: 뒤집기', async p => { await p.keyboard.press('Enter'); await p.waitForFunction(() => document.activeElement && document.activeElement.closest('[role="menu"]')); await p.keyboard.press('End'); await p.keyboard.press('Enter'); }],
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

// 목록·선택 묶음 A: List·RowList·TreeList
Object.assign(SCENARIOS, {
  List: [
    ['둘째 항목을 누르면 초점과 고름이 옮겨 간다', click('#notice-filter [data-value="mentions"]'), { shot: true, wait: 400 }],
    ['↓ 는 초점만 옮긴다', press('ArrowDown')],
    ['↓ 끝에서 멈춘다', press('ArrowDown')],
    ['Enter 로 고르기', press('Enter')],
    ['Home', press('Home')],
    ['Space 로 고르기', press(' ')],
    ['End', press('End')],
    ['Shift+Tab 으로 나갔다가 Tab 으로 돌아오면 지금 항목', async p => { await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Tab'); }],
    ['↑', press('ArrowUp'), { shot: true, wait: 400 }]
  ],
  RowList: [
    ['행을 누르면 열린다', click('#todo-rows [data-key="t-0"] .cherrie-row-list__title'), { shot: true, wait: 400 }],
    ['행 안의 링크는 행을 열지 않는다', p => p.evaluate(() => { const a = document.querySelector('#todo-rows [data-key="t-3"] a'); a.addEventListener('click', e => e.preventDefault(), { once: true }); a.click(); })],
    ['Enter 로 열기', async p => { await p.focus('#todo-rows [data-key="t-1"]'); await p.keyboard.press('Enter'); }],
    ['Tab 다음 행에서 Space', async p => { await p.keyboard.press('Tab'); await p.keyboard.press(' '); }, { shot: true, wait: 400 }],
    ['행 안 링크에 초점을 두고 Enter 는 행을 열지 않는다', p => p.evaluate(() => { const a = document.querySelector('#todo-rows [data-key="t-4"] a'); a.focus(); a.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); })]
  ],
  TreeList: [
    ['파일 이름을 누르면 고른다', click('#app-file .cherrie-tree__label'), { shot: true, wait: 400 }],
    ['↓ 보이는 다음 항목', press('ArrowDown')],
    ['→ 접힌 폴더를 펼친다', press('ArrowRight')],
    ['→ 첫 자식으로', press('ArrowRight')],
    ['← 부모로', press('ArrowLeft')],
    ['← 접는다', press('ArrowLeft')],
    ['글자 r 로 이름 찾기', press('r')],
    ['Enter 로 고르기', press('Enter')],
    ['Home', press('Home')],
    ['← 맨 위 폴더를 접는다', press('ArrowLeft')],
    ['End 는 보이는 끝', press('End')],
    ['→ 다시 펼치고 End', async p => { await p.keyboard.press('ArrowRight'); await p.keyboard.press('End'); }],
    ['갈매기를 누르면 펼침만 바뀐다', click('#assets .cherrie-tree__caret')],
    ['Space 로 고르기', async p => { await p.focus('#logo-file'); await p.keyboard.press(' '); }],
    ['글자를 이어 치면(re) 그 이름', async p => { await p.keyboard.press('r'); await p.keyboard.press('e'); }, { wait: 800 }],
    // 옛 스크립트는 펼치면 폴더 아이콘을 folder-open 으로 바꿔 그린다. 헤드리스는 아이콘 모양을 바꾸지 않는다(의도한 차이, 디자인 몫).
    // 아래 캡처가 그 차이를 다시 재지 않게 펼친 폴더를 처음 모양으로 접어 둔다
    ['갈매기를 다시 눌러 접는다(폴더 아이콘은 처음 모양)', click('#assets .cherrie-tree__caret')],
    ['체크 트리: 폴더를 누르면 자손 모두 체크', click('#export-src .cherrie-tree__label'), { shot: true, wait: 400 }],
    ['자식 하나를 풀면 부모는 mixed', click('#export-style .cherrie-tree__label'), { shot: true, wait: 400 }],
    ['맨 위를 Space 로 체크', async p => { await p.focus('#export-root'); await p.keyboard.press(' '); }],
    ['다시 Space 로 모두 풀기', press(' '), { shot: true, wait: 400 }]
  ]
});

