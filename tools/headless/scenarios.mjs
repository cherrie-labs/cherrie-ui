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
    // 7단계 묶음 D(탐색·쪽 틀): 고름·지금 위치·숨김·열림·뿌리 표시. 그 부품이 있는 쪽에서만 적는다(다른 쪽의 견주기를 바꾸지 않는다)
    nav: (() => {
      const roots = [...document.querySelectorAll('.cherrie-tabs, .cherrie-stepper, .cherrie-pagination, .cherrie-sidebar, .cherrie-mobile-nav, .cherrie-mobile-menu, .cherrie-top-nav, .cherrie-accordion, .cherrie-scroll-area, .cherrie-app-shell, .cherrie-toc, .cherrie-frame')];
      if (!roots.length) return null;
      const inside = sel => roots.flatMap(r => [...(r.matches(sel) ? [r] : []), ...r.querySelectorAll(sel)]).filter((e, i, a) => a.indexOf(e) === i);
      // id 를 빼고 부른다(헤드리스가 짓는 id 는 옛 스크립트에 없다)
      const lab = e => (e && e !== document.body ? `${e.tagName.toLowerCase()}:${e.getAttribute('aria-label') || (e.textContent || '').replace(/\s+/g, '').slice(0, 24)}` : 'body');
      return {
        focus: lab(document.activeElement),
        selected: inside('[aria-selected="true"]').map(lab),
        tabindex: inside('[role="tab"]').map(e => e.tabIndex).join(','),
        current: inside('[aria-current]').map(e => `${lab(e)}=${e.getAttribute('aria-current')}`),
        hidden: inside('[hidden]').map(e => e.id || lab(e)),
        open: inside('details').map(d => (d.open ? 1 : 0)).join(''),
        marks: inside('[data-step], [data-scrolled], [data-page], [data-single], [data-status]').map(e => ['data-step', 'data-scrolled', 'data-page', 'data-single', 'data-status'].map(a => e.getAttribute(a)).join('|')),
        views: inside('.cherrie-frame').map(e => e.getAttribute('data-view')),
        inert: inside('[inert]').map(e => e.getAttribute('data-region') || lab(e)),
        folds: inside('.cherrie-toc').map(e => `${e.hasAttribute('data-folded')}|${e.hasAttribute('data-open')}`),
        text: inside('.cherrie-pagination, .cherrie-stepper, .cherrie-app-shell__title, .cherrie-toc__toggle').map(e => (e.hidden ? '(숨김)' : e.textContent.replace(/\s+/g, ' ').trim()))
      };
    })()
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
  // 캡처를 흔드는 두 가지는 문서가 생길 때 두 쪽에 똑같이 끈다(끝 상태는 바뀌지 않는다).
  // - 깜빡이는 입력 커서. 전에는 캡처 직전에 스타일을 넣었는데, 그 스타일 계산이 이미 그려진 아이콘 svg 의 래스터를 한쪽에서만 바꾸는 때가 있었다
  // - CSS 전환(transition). 변형 전환(scale·rotate)이 끝난 뒤에도 합성 층이 남느냐에 따라 소수 화소 자리의 아이콘 가장자리가
  //   매번 다르게 그려졌다(MobileNav 탭 아이콘의 :active scale, Accordion ▾ 의 rotate). 같은 쪽을 두 번 찍어도 화소 10~21개가 달랐고,
  //   그 전환을 끄면 같다. 전환 목록에서 변형만 골라 끌 수 없어 전환 전체를 끈다. 그래서 캡처는 끝 상태만 본다(전환 중간 모양은 보지 않는다).
  //   나가는 움직임(keyframes animation)은 그대로 돈다
  await page.addInitScript(() => {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync('* { caret-color: transparent !important; } *, ::before, ::after { transition-property: none !important; }');
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
  });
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
// 쪽 전체를 새로 그린다. 뿌리의 불투명도를 잠깐 바꾸면 배치·창 크기·초점은 그대로 둔 채 모든 칸을 다시 그린다
// (창 폭을 1px 바꿔도 새로 그려지지만, resize 를 받는 부품(옛 목차 스크립트)이 지금 절을 다시 골라 장면이 달라졌다)
const repaint = async page => {
  const was = await page.evaluate(() => { const s = document.documentElement.style; const w = s.opacity; s.opacity = '0.999'; return w; });
  await settle(page);
  await page.evaluate(w => { document.documentElement.style.opacity = w; }, was);
  await settle(page);
};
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
    // 양쪽이 같은 동작에서 똑같이 실패하면(390px 에서 숨은 단추처럼 장면이 그 폭에 맞지 않음) 차이로 세지 않는다. 남은 상태는 위에서 견준다
    const oneSided = failures.length === 1;
    try { assert.deepEqual(b, a); assert.equal(oneSided, false); } catch {
      diffs.push({ step, label, before: { ...a, failures: [] }, after: { ...b, failures } });
    }
    if (opts.shot) {
      // 마우스를 먼저 치우고(가리킴 전환이 끝나게) 찍는다. 입력 커서는 쪽을 열 때 감췄다(open)
      await before.page.mouse.move(0, 0); await after.page.mouse.move(0, 0);
      // 가리킴을 뗀 전환은 다음 그리기의 스타일 계산 때 생긴다. 한 번 그린 뒤에 움직임을 기다려야 전환 중간을 찍지 않는다
      // (전에는 전환이 생기기 전에 기다림을 지나, 먼저 누른 쪽 아이콘이 색 전환 중간으로 찍혔다)
      await Promise.all([settle(before.page), settle(after.page)]);
      // 찍기 전에 화면을 통째로 새로 그린다. 마우스로 누른 뒤 브라우저는 바뀐 곳만 다시 그리는데, 그렇게 부분만 다시 그린 아이콘 가장자리는
      // 그릴 때마다 안티에일리어싱이 한두 단계 달랐다(MobileNav 「검색」을 눌렀을 때 같은 미리보기끼리도 열네 번 중 예닐곱 번 22 화소가 달랐다.
      // DOM·계산 스타일·초점은 같았고, 스크립트 click() 이나 빈 곳 클릭은 갈리지 않았다). 통째로 새로 그리면 처음 그릴 때와 같아진다
      await Promise.all([repaint(before.page), repaint(after.page)]);
      await Promise.all([waitAnimations(before.page), waitAnimations(after.page)]);
      // 쪽 전체를 한 번 다시 그린 뒤 찍는다. 부분 다시 그리기만 거친 가장자리는 같은 쪽끼리 찍어도
      // 안티에일리어싱이 달라진다(7단계 묶음 B가 찾은 흔들림)
      await Promise.all([before.page, after.page].map(pg => pg.evaluate(() => new Promise(r => {
        const b = document.body; b.style.opacity = '0.99'; void b.offsetHeight;
        requestAnimationFrame(() => { b.style.opacity = ''; requestAnimationFrame(() => requestAnimationFrame(r)); });
      }))));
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
  const errors = { before: before.errors, after: after.errors };
  await before.page.close(); await after.page.close();
  return { component, steps: step, diffs, intended, shots, errors };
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
  // 7단계 묶음 D(탐색·쪽 틀)
  Tabs: [
    ['둘째 탭을 누르면 고르고 패널이 바뀐다', click('#t2'), { shot: true, wait: 300 }],
    ['→ 는 다음 탭(꺼진 「결제」는 건너뛰고 감아 돈다)', press('ArrowRight')],
    ['→', press('ArrowRight')],
    ['← 는 앞 탭으로 감아 돈다', press('ArrowLeft')],
    ['End', press('End')],
    ['Home', press('Home')],
    ['분할 단추: 「월」을 누르면 알약이 미끄러지고 글자가 바뀐다', click('#s3'), { shot: true, wait: 300 }],
    ['분할 단추에서 ← 두 번', async p => { await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft'); }, { wait: 300, shot: true }]
  ],
  Accordion: [
    ['처음 모양', () => {}, { shot: true }],
    ['둘째 절을 열면 같은 name 의 첫 절이 닫힌다', async p => { const s = await p.$$('details[name="faq-1"] summary'); await s[1].click(); }, { wait: 400, shot: true }],
    ['여럿 열기: 두 절을 연다', async p => { const s = await p.$$('[data-example="여럿 열기"] summary'); await s[0].click(); await s[2].click(); }, { wait: 400 }],
    ['Enter 로 닫기', async p => { await p.focus('[data-example="여럿 열기"] summary'); await p.keyboard.press('Enter'); }, { wait: 400, shot: true }]
  ],
  Stepper: [
    ['처음: 둘째 단계가 지금', () => {}, { shot: true }],
    ['다음', click('#next'), { wait: 400, shot: true }],
    ['다음(마지막)', click('#next'), { wait: 400, shot: true }],
    ['다음(모두 끝남)', click('#next'), { wait: 400, shot: true }],
    ['이전', click('#prev'), { wait: 400, shot: true }],
    ['이전 셋(첫 단계)', async p => { await p.click('#prev'); await p.click('#prev'); await p.click('#prev'); }, { wait: 400 }]
  ],
  Pagination: [
    ['처음 모양', () => {}, { shot: true }],
    ['6쪽을 누르면 넘어가고 그 단추에 초점', click('#pg-main [aria-label="6쪽"]'), { shot: true, differs: { active: '헤드리스는 초점을 돌릴 단추를 id 로 부르므로 쪽 단추에 id 가 있다(초점이 간 단추는 focus 칸으로 본다)' } }],
    ['다음', click('#pg-main button:has-text("다음")'), { differs: { active: '위와 같은 까닭(id)' } }],
    ['끝 쪽 12', click('#pg-main [aria-label="12쪽"]'), { differs: { active: '위와 같은 까닭(id)' } }],
    ['「다음」이 꺼진 끝 쪽에서 이전', click('#pg-main button:has-text("이전")'), { differs: { active: '위와 같은 까닭(id)' } }],
    ['첫 쪽 묶음: 2쪽', click('[data-example="첫 쪽"] [aria-label="2쪽"]'), { differs: { active: '위와 같은 까닭(id)' } }],
    ['건수형: 다음', click('.cherrie-pagination--compact button:has-text("다음")'), { shot: true, differs: { active: '위와 같은 까닭(id)' } }],
    ['거르기(3쪽): 5쪽이 3쪽으로 당겨진다', click('#pg-filter'), { shot: true }],
    ['되돌리기(12쪽)', click('#pg-reset')],
    ['좁은 폭(390): 위치 「5 / 12」', p => p.setViewportSize({ width: 390, height: 900 }), { shot: true }]
  ],
  SidebarNav: [
    ['처음 모양', () => {}, { shot: true }],
    ['「받은 알림」을 누르면 지금 쪽이 옮겨 가고 제목이 바뀐다', click('.cherrie-sidebar a:has-text("받은 알림")'), { shot: true }],
    ['「프로젝트」를 누르면 하위 목록이 접힌다', click('[aria-controls="sb-sub"]'), { shot: true }],
    ['다시 누르면 펼쳐진다', click('[aria-controls="sb-sub"]')],
    ['하위 링크 「모바일 앱」', click('a:has-text("모바일 앱")'), { shot: true }]
  ],
  MobileNav: [
    ['아래 탭 「검색」', click('.cherrie-mobile-nav a:has-text("검색")'), { shot: true }],
    ['메뉴 열기: 첫 링크에 초점', click('[data-cherrie-open="mn-menu"]'), { shot: true, wait: 400 }],
    ['Esc 로 닫고 여는 단추로', press('Escape'), exitWait],
    ['다시 열고 링크를 누르면 닫힌다', async p => { await p.click('[data-cherrie-open="mn-menu"]'); await p.waitForTimeout(400); await p.click('#mn-menu a:has-text("예약 내역")'); }, exitWait],
    ['다시 열고 「로그아웃」(닫는 단추)', async p => { await p.click('[data-cherrie-open="mn-menu"]'); await p.waitForTimeout(400); await p.click('#mn-menu button:has-text("로그아웃")'); }, exitWait],
    ['쪽이 많은 메뉴: 「결제」 하위 목록 펴기', click('[aria-controls="mn-sub-pay"]'), { shot: true }]
  ],
  TopNav: [
    ['처음: 그림자 없음', () => {}, { shot: true }],
    ['내용을 스크롤하면 data-scrolled', p => p.evaluate(() => { document.querySelector('.pv-scroll').scrollTop = 200; }), { wait: 100, shot: true }],
    ['맨 위로 돌리면 지운다', p => p.evaluate(() => { document.querySelector('.pv-scroll').scrollTop = 0; }), { wait: 100 }]
  ],
  ScrollArea: [
    ['처음: 아래 선만', () => {}, { shot: true }],
    ['Tab 으로 스크롤 상자에 초점', press('Tab')],
    ['PageDown 으로 스크롤하면 위 선도', press('PageDown'), { wait: 300, shot: true }]
  ],
  AppShell: [
    ['처음 모양', () => {}, { shot: true }],
    ['사이드바 「대시보드」: 서랍 속 사이드바도 같은 항목이 지금 쪽, 제목이 바뀐다', click('.cherrie-app-shell__side a:has-text("대시보드")'), { shot: true }],
    ['상세 패널 열기: 칸 제목에 초점', click('[data-cherrie-toggle="as-detail"]'), { wait: 500, shot: true }],
    ['칸 안 Esc 로 닫고 연 단추로', press('Escape')],
    ['다시 열고 닫기 단추', async p => { await p.click('[data-cherrie-toggle="as-detail"]'); await p.waitForTimeout(500); await p.click('#as-detail [data-cherrie-close]'); }],
    ['같은 단추로 열고 다시 눌러 닫기', async p => { await p.click('[data-cherrie-toggle="as-detail"]'); await p.waitForTimeout(500); await p.click('[data-cherrie-toggle="as-detail"]'); }],
    // API 로 연 칸: 옛 openDetail(칸, opener 요소) ↔ 헤드리스 openDetail(칸 id, opener id). 닫으면 opener, 없으면 열 때 초점이 있던 요소로
    ['API 로 열고 닫으면 열 때 초점이 있던 사이드바 항목으로', async p => {
      await p.focus('.cherrie-app-shell__side a:has-text("멤버")');
      await p.evaluate(() => { const w = /** @type {any} */ (window); const root = document.querySelector('[data-cherrie="app-shell"]'); if (w.CherrieHeadless) w.CherrieHeadless.get(root).openDetail('as-detail'); else w.Cherrie.appShell.openDetail('as-detail'); });
      await p.waitForTimeout(500);
      await p.evaluate(() => { const w = /** @type {any} */ (window); const root = document.querySelector('[data-cherrie="app-shell"]'); if (w.CherrieHeadless) w.CherrieHeadless.get(root).closeDetail('as-detail'); else w.Cherrie.appShell.closeDetail('as-detail'); });
    }],
    ['API 에 opener 를 주면 닫을 때 그 요소로', async p => {
      await p.evaluate(() => { const w = /** @type {any} */ (window); const root = document.querySelector('[data-cherrie="app-shell"]'); const el = document.querySelector('.cherrie-app-shell__side a'); el.id = 'as-row-opener'; if (w.CherrieHeadless) w.CherrieHeadless.get(root).openDetail('as-detail', 'as-row-opener'); else w.Cherrie.appShell.openDetail('as-detail', el); });
      await p.waitForTimeout(500);
      await p.keyboard.press('Escape');
    }],
    ['휴대폰 폭: 메뉴 단추로 서랍 열기', async p => { await p.click('[data-w="390px"]'); await p.waitForTimeout(100); await p.click('.cherrie-app-shell__menu'); }, { wait: 450, shot: true }],
    ['서랍에서 「멤버」를 고르면 서랍이 닫히고 두 사이드바가 맞는다', click('#as-drawer a:has-text("멤버")'), { ...exitWait, shot: true }]
  ],
  TableOfContents: [
    ['처음: 첫 절이 지금, 좁은 목차 둘은 접힘(하나는 펼침)', () => {}, { shot: true }],
    ['상자를 내리면 지난 마지막 절로', p => p.evaluate(() => { document.getElementById('toc-scroll').scrollTop = 260; }), { wait: 200, shot: true }],
    ['끝까지 내리면 화면 안의 마지막 절', p => p.evaluate(() => { document.getElementById('toc-scroll').scrollTop = 99999; }), { wait: 200, shot: true }],
    ['맨 위로', p => p.evaluate(() => { document.getElementById('toc-scroll').scrollTop = 0; }), { wait: 200 }],
    ['접힌 목차의 단추를 누르면 펼친다', click('[data-example="좁은 폭 · 접힘"] button'), { shot: true }],
    ['Esc 로 접고 단추로', press('Escape')],
    ['펼친 목차의 링크를 누르면 접힌다', click('#toc-open a:has-text("글자")'), { wait: 300, shot: true }],
    // 목록 만들기: 옛 Cherrie.toc.fromHeadings(목차, 뿌리) ↔ 헤드리스 fromHeadings(뿌리 id). 낙타 표기 이름·고리 링크(Markdown 이 다는 꼴)·data-toc-label 을 섞는다.
    // 고리 링크: 옛 스크립트는 클래스로, 헤드리스는 「제목 자신을 가리키는 링크」로 뺀다(클래스를 읽지 않는다)
    // 만든 수는 본문에 글자로 적어 캡처로 견준다
    ['제목으로 첫 목차를 다시 만든다(fromHeadings)', p => p.evaluate(() => {
      const w = /** @type {any} */ (window);
      const sec = document.querySelector('#toc-type').parentElement;
      sec.insertAdjacentHTML('beforeend', '<h3 class="cherrie-heading cherrie-heading--3" id="toc-api">getElementById 로 찾기<a class="cherrie-prose__anchor" href="#toc-api" aria-label="이 제목 링크">#</a></h3><p class="cherrie-text">id 로 찾는다.</p><h3 class="cherrie-heading cherrie-heading--3" id="toc-long" data-toc-label="짧은 이름">아주 길어서 목차에서는 줄이는 제목</h3>');
      const nav = document.querySelector('[data-scroll-target="toc-scroll"]');
      const n = w.CherrieHeadless ? w.CherrieHeadless.get(nav).fromHeadings('toc-scroll') : w.Cherrie.toc.fromHeadings(nav, 'toc-scroll');
      sec.insertAdjacentHTML('beforeend', `<p class="cherrie-text" id="toc-count">${n}</p>`);
    }), { wait: 300, shot: true }],
    ['만든 목록에서 상자를 내리면 지금 절이 바뀐다', p => p.evaluate(() => { document.getElementById('toc-scroll').scrollTop = 330; }), { wait: 300, shot: true }],
    ['항목으로 목록을 만든다(build)', p => p.evaluate(() => {
      const w = /** @type {any} */ (window);
      const nav = document.querySelector('[data-scroll-target="toc-scroll"]');
      const items = [{ id: 'toc-color', label: 'colorTokens', level: 2 }, { id: 'toc-status', label: '상태 색', level: 3 }, { id: 'toc-space', label: '간격', level: 2 }];
      if (w.CherrieHeadless) w.CherrieHeadless.get(nav).build(items); else w.Cherrie.toc.build(nav, items);
      document.getElementById('toc-scroll').scrollTop = 0;
    }), { wait: 300, shot: true }],
    ['좁은 화면(390)', p => p.setViewportSize({ width: 390, height: 844 }), { wait: 300, shot: true }],
    // 접힌 목차를 펼치면 목차 자신의 크기가 바뀐다. 헤드리스는 이때 지금 절을 다시 고르고, 옛 스크립트는 창 크기 변화 때만 다시 고른다
    ['창 크기가 바뀐 뒤 상자를 맨 위로(창 스크롤만 보는 목차는 그대로)', async p => {
      await p.evaluate(() => { document.getElementById('toc-scroll').scrollTop = 99999; });
      await p.waitForTimeout(150);
      const v = p.viewportSize(); await p.setViewportSize({ width: v.width + 1, height: v.height }); await p.waitForTimeout(150); await p.setViewportSize(v);
      await p.waitForTimeout(150);
      await p.evaluate(() => { document.getElementById('toc-scroll').scrollTop = 0; });
    }, { wait: 200 }],
    ['그 목차를 펼치면 지금 절을 다시 고른다', click('[data-example="좁은 폭 · 접힘"] button'), { differs: { nav: '헤드리스는 접힌 목차를 펼쳐 목차 자신의 크기가 바뀌면 지금 절을 다시 고른다(상자를 맨 위로 올린 지금 자리의 「색」). 옛 스크립트는 그 크기 변화를 접힘 판정에만 쓰고 창 크기 변화 때 고른 「간격」을 그대로 둔다(낡은 표시)', active: '위와 같은 까닭(단추 이름에 지금 절이 든다)', expanded: '위와 같은 까닭(단추 이름에 지금 절이 든다)' } }]
  ],
  Frame: [
    ['처음 모양', () => {}, { shot: true }],
    ['틀 420px: 탐색 칸이 숨고 메뉴 단추', click('[data-example="틀 폭으로 접기"] [data-stage-width="420px"]'), { wait: 200, shot: true }],
    ['메뉴 단추로 서랍 열기: 지금 항목에 초점, 다른 영역은 inert', click('[data-frame-open]'), { wait: 300, shot: true }],
    ['열린 서랍에서 Tab 을 여러 번: 끝에서 처음으로 돈다', async p => { for (let i = 0; i < 9; i++) await p.keyboard.press('Tab'); }],
    ['Shift+Tab 을 여러 번: 처음에서 끝으로 돈다', async p => { for (let i = 0; i < 11; i++) await p.keyboard.press('Shift+Tab'); }],
    ['Esc 로 닫으면 연 단추로', press('Escape'), { wait: 300 }],
    ['다시 열고 바깥(본문)을 누르면 닫히고 연 단추로', async p => { await p.click('[data-frame-open]'); await p.waitForTimeout(300); const b = await p.locator('#frame-demo-nav').boundingBox(); await p.mouse.click(b.x + b.width + 60, b.y + 120); }, { wait: 300 }],
    ['다시 열고 틀을 넓히면 서랍이 닫힌다', async p => { await p.click('[data-frame-open]'); await p.waitForTimeout(300); await p.evaluate(() => { document.querySelector('.pv-stage--app').style.inlineSize = '100%'; }); }, { wait: 400, shot: true }],
    ['swap 420px', click('[data-example="목록과 본문을 한 칸씩(swap)"] [data-stage-width="420px"]'), { wait: 200 }],
    ['목록 행을 누르면 본문 칸과 그 제목으로', click('[data-frame-view="main"] >> nth=0'), { wait: 200, shot: true }],
    ['목록 단추로 돌아가기', click('[data-frame-view="sub"]'), { wait: 200 }]
  ],
  // 반대 검토에서 나온 경계 장면
  Edge: [
    ['메뉴 항목이 대화상자를 여는 단추이기도 하다: 열리고 「취소」에 초점', async p => { await p.click('#e-menu-btn'); await p.click('#e-menu [data-value="delete"]'); }, { wait: 300 }],
    ['Esc 로 닫기', press('Escape'), exitWait],
    ['앱이 showModal() 로 연 대화상자', click('#e-dB-show'), { wait: 100, differs: { active: '옛 스크립트는 앱이 직접 연 대화상자에 첫 초점 규칙을 쓰지 않아 브라우저가 고른 상자에 초점이 있다. 헤드리스는 열림을 따라잡고 같은 규칙(몸의 첫 입력 칸)을 쓴다', nav: '위와 같은 까닭(nav.focus 는 active 와 같은 초점이다. 이 쪽에 Frame 이 있어 nav 칸이 생겼다)' } }],
    ['그 대화상자도 Esc 로 닫힌다', press('Escape'), exitWait],
    ['다시 showModal(), 닫기 단추로 닫힌다', async p => { await p.click('#e-dB-show'); await p.waitForTimeout(100); await p.click('#dB-close'); }, exitWait],
    ['(정리) 열린 대화상자를 모두 닫는다', p => p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())), exitWait],
    ['앱이 showModal() 로 연 서랍을 Esc 로 닫는다', async p => { await p.click('#e-drB-show'); await p.waitForTimeout(400); await p.keyboard.press('Escape'); }, { ...exitWait, differs: { dialogs: '옛 서랍 스크립트는 앱이 직접 showModal() 한 서랍의 Esc 를 막고 닫지 않는다(옛 결함). 헤드리스는 브라우저의 실제 열림을 따라 닫는다', active: '위와 같은 까닭(옛은 서랍 안 닫기 단추에 초점이 남는다)', nav: '위와 같은 까닭(nav.focus 는 active 와 같은 초점이다)' } }],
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
    ['다시 누르면 다시 요청해 결과가 온다', click('#e-cb'), { wait: 600 }],
    ['Frame: 건너뛰기 링크의 대상(본문 칸)이 숨었으면 보이는 목록 칸의 제목으로', async p => { await p.focus('#e-skip'); await p.keyboard.press('Enter'); }],
    ['Frame: 목록의 행을 누르면 본문 칸(data-view="main")과 그 제목으로', click('#e-fr-open')],
    ['Frame: 이제 본문 칸이 보이므로 건너뛰기 링크는 브라우저대로 본문 칸으로', async p => { await p.focus('#e-skip'); await p.keyboard.press('Enter'); }],
    ['Frame: 목록 단추로 돌아가기', click('#e-fr-back')]
  ]
};

