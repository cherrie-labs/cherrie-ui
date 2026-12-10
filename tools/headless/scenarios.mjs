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
    // 토스트 영역은 뺀다: 헤드리스는 영역을 popover="manual" 로 띄우고 옛 스크립트는 popover 가 아니다. 대신 float.toasts 가 토스트마다 보이는지 본다
    popovers: [...document.querySelectorAll(':popover-open')].filter(p => !p.matches('.cherrie-toast-region')).map(p => p.id || p.getAttribute('role')),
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
    // 넘침 목록: 줄에 둔 항목 / 상자에 둔 항목 / +N 단추(숨으면 -) / 펼침
    overflows: [...document.querySelectorAll('[data-cherrie="overflow-list"]')].map((r, i) => {
      const names = box => box ? [...box.querySelectorAll('.cherrie-overflow__item')].map(it => it.textContent.trim() || (it.querySelector('[aria-label]') || {}).getAttribute?.('aria-label') || '').join(',') : '';
      const more = r.querySelector('.cherrie-overflow__more'), panel = r.querySelector('.cherrie-overflow__panel');
      return `${r.id || i}|${names(r.querySelector('.cherrie-overflow__track'))}|${names(r.querySelector('.cherrie-overflow__panel-list')).split(',').sort().join(',')}|${more && !more.hidden ? `${more.textContent.trim()}:${more.getAttribute('aria-label')}:${more.getAttribute('aria-expanded')}` : '-'}|${panel && panel.matches(':popover-open') ? 'open' : ''}`;
    }),
    // 넘침 목록 상자 안 항목의 순서(위 overflows 는 상자 안을 집합으로 본다)
    overflowOrder: [...document.querySelectorAll('[data-cherrie="overflow-list"] .cherrie-overflow__panel-list')].map(l => [...l.querySelectorAll('.cherrie-overflow__item')].map(it => it.textContent.trim() || (it.querySelector('[aria-label]') || {}).getAttribute?.('aria-label') || '').join(',')),
    // 하단 시트: 높이 단계·패널을 내린 만큼(--_y)·끄는 중·본문 맨 위
    sheets: [...document.querySelectorAll('[data-cherrie="bottom-sheet"]')].filter(d => d.open).map(d => {
      const panel = d.querySelector('.cherrie-bottom-sheet__panel'), body = d.querySelector('.cherrie-bottom-sheet__body');
      return `${d.id}|${d.getAttribute('data-snap')}|y=${panel ? panel.style.getPropertyValue('--_y') : ''}|${d.hasAttribute('data-dragging') ? 'dragging' : ''}|top=${body ? body.getAttribute('data-at-top') : ''}`;
    }),
    // 7단계 묶음 B(float): 떠 있는 층·알림. 미리보기의 정지 그림(inert·aria-hidden)은 빼고 움직이는 예만 본다
    float: (() => {
      const live = el => !el.closest('[inert], [aria-hidden="true"]');
      const shown = el => !el.hidden && !el.closest('[hidden]');
      return {
        tips: [...document.querySelectorAll('[role="tooltip"], .cherrie-tooltip')].filter(live).map(t => {
          const a = t.parentElement;
          const trigger = a && a.querySelector('button, a[href]');
          return `${t.id}|${trigger ? trigger.getAttribute('aria-describedby') : ''}|${a && a.hasAttribute('data-dismissed') ? 'dismissed' : ''}`;
        }),
        banners: [...document.querySelectorAll('[data-cherrie="banner"]')].map((b, i) => `${b.id || i}:${b.hidden ? 'hidden' : 'shown'}${b.hasAttribute('data-closing') ? '+closing' : ''}`),
        // 보이는지(checkVisibility·높이)와 영역이 든 곳(모달 id, 없으면 body). 닫힌 dialog 안에 남은 토스트는 hidden 이다
        toasts: [...document.querySelectorAll('.cherrie-toast-region .cherrie-toast')].map(t =>
          `${[...t.classList].filter(c => c.startsWith('cherrie-toast--')).join(',')}|${t.textContent.replace(/\s+/g, '')}|${t.closest('[role]') ? t.closest('[role]').getAttribute('role') : ''}${t.hasAttribute('data-closing') ? '+closing' : ''}|${t.checkVisibility() && t.getBoundingClientRect().height > 0 ? 'visible' : 'hidden'}|in=${(t.closest('dialog') || { id: 'body' }).id}`),
        confirms: [...document.querySelectorAll('[data-cherrie="inline-confirm"]')].map(r => {
          const box = r.querySelector('[role="group"]'), ok = r.querySelector('[data-confirm-ok]');
          const err = [...r.querySelectorAll('[role="alert"]')].filter(shown).map(e => e.textContent.trim()).join('');
          return `${r.getAttribute('data-status')}|box=${box ? !box.hidden : null}|ok=${ok ? `${ok.textContent.trim()}${ok.disabled ? '+disabled' : ''}` : ''}|err=${err}`;
        }),
        copies: [...document.querySelectorAll('[data-cherrie="copy"]')].map(b => {
          const bubble = b.nextElementSibling && [b.nextElementSibling, b.nextElementSibling.nextElementSibling].find(n => n && n.matches('[popover], .cherrie-copy__bubble'));
          return `${b.getAttribute('aria-label')}|${b.hasAttribute('data-copied') ? 'copied' : ''}|${bubble && bubble.matches(':popover-open') ? bubble.textContent.trim() : ''}`;
        })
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
      // opts.shotDiffers: { why, visible } 캡처가 일부러 다른 까닭과 그 차이의 화소 수(화면 폭마다 다르면 { 폭: 수 }). 그 수 안이면 시험이 실패로 세지 않고 까닭을 적는다
      // (수를 함께 적어, 의도한 차이에 다른 차이가 섞여 늘면 잡히게 한다)
      const sd = opts.shotDiffers || null;
      shots.push({ label, changedPixels: cmp.changedPixels, visible, percent: Number(cmp.percent.toFixed(4)), why: sd && visible <= (typeof sd.visible === 'number' ? sd.visible : sd.visible[view.width] ?? 0) ? sd.why : null });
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
/**
 * 요소 가운데를 눌러 세로로 dy 만큼 끌고 놓는다. 한 걸음은 10px 안팎(걸음 사이 16ms).
 * 첫 걸음이 크면 포인터를 붙잡기(끌기 시작, 6px) 전에 패널 밖으로 나가 사건이 오지 않는다(옛 스크립트도 같다)
 */
export const drag = (sel, dy) => async p => {
  const b = await p.locator(sel).boundingBox();
  const x = b.x + b.width / 2, y = b.y + b.height / 2;
  const n = Math.max(2, Math.ceil(Math.abs(dy) / 10));
  await p.mouse.move(x, y); await p.mouse.down();
  for (let i = 1; i <= n; i++) { await p.mouse.move(x, y + (dy * i) / n); await p.waitForTimeout(16); }
  await p.waitForTimeout(120);
  await p.mouse.up();
};

/** 미리보기가 아닌 쪽에서 견주는 장면: 경계 장면 쪽(tools/headless/edge.html)의 옛 행동 스크립트판과 헤드리스판 */
export const PAGES = { Edge: { before: '/tools/headless/edge-old.html', after: '/tools/headless/edge.html' } };

// 복사 단추의 의도한 캡처 차이: 헤드리스 말풍선은 처음부터 popover 라 자리를 차지하지 않는다. 옛 스크립트는 처음 복사할 때 popover 를 달아,
// 그 전에는 빈 말풍선이 단추 옆에 2px 를 남겼다(아직 누르지 않은 단추가 있는 표 칸이 2px 넓다)
const COPY_BUBBLE_POPOVER = { why: '복사 말풍선이 처음부터 popover 라 아직 누르지 않은 단추 옆에 2px 빈칸이 남지 않는다(옛 버릇을 버림). 표의 「쓰임」 열 글자가 2px 왼쪽으로 온다', visible: { 1200: 2195, 390: 2442 } };

// 넘침 목록 상자의 id: 옛 스크립트는 cherrie-overflow-panel-<순번>, 헤드리스는 idFor 로 짓는다(번호가 다르다)
// 넘침 목록 상자 안 순서: 옛 스크립트는 접힌 항목을 상자 끝에 붙여, 몇 번에 걸쳐 접히면 원본 순서가 깨진다(390px 에서 「…번역,접근성 검토,문서 작성」).
// 헤드리스는 원본 순서를 지킨다(옛 결함을 고침). 개수·어느 항목이 상자에 있는지는 overflows 가 그대로 견준다
const OVERFLOW_ORDER = '상자 안 순서: 옛 스크립트는 접힌 항목을 상자 끝에 붙여 여러 번 접히면 원본 순서가 깨진다. 헤드리스는 원본 순서를 지킨다(옛 결함을 고침)';
const OVERFLOW_PANEL_ID = '상자 id 의 번호는 헤드리스가 idFor 로 짓는다(옛 스크립트의 순번과 다르다). 초점은 둘 다 상자 자체다';

// 바닐라 전용 장면이 쓰는 쪽(같은 부품의 미리보기 ↔ 헤드리스 시범 쪽)
PAGES.ToastModal = { before: '/components/Toast/preview.html', after: '/components/Toast/headless.html' };
PAGES.SheetFixed = { before: '/components/BottomSheet/preview.html', after: '/components/BottomSheet/headless.html' };
PAGES.CopyEdge = { before: '/components/CopyButton/preview.html', after: '/components/CopyButton/headless.html' };

/** 토스트 띄우기(옛 Cherrie.toast.show ↔ 헤드리스 영역 API)와 모달 열기(옛 Cherrie.modal.open 은 쌓임 차례를 적는다) */
const TOAST_PAGE_HELPERS = `
  window.__show = o => window.CherrieHeadless && CherrieHeadless.get('toast-region') ? CherrieHeadless.get('toast-region').show(o) : Cherrie.toast.show(o);
  window.__open = d => window.Cherrie && Cherrie.modal && Cherrie.modal.open ? Cherrie.modal.open(d) : d.showModal();
`;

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

// 7단계 묶음 B(float): 떠 있는 층·알림
const tipBtn = label => `[data-cherrie="tooltip"] [aria-label="${label}"]`;
Object.assign(SCENARIOS, {
  Popover: [
    ['마우스로 열면 상자 자체에 초점', click('[aria-controls="pop-1"]'), { shot: true }],
    ['Tab 은 첫 조작 요소로', press('Tab')],
    ['Esc 로 닫고 단추로', press('Escape')],
    ['Enter 로 열면 첫 조작 요소에 초점', press('Enter')],
    ['상자 안 닫는 단추(초기화)로 닫으면 단추로', click('#pop-1 [data-cherrie-close]')],
    ['다시 열고 바깥 누르기', async p => { await p.click('[aria-controls="pop-1"]'); await p.mouse.click(700, 600); }]
  ],
  Tooltip: [
    ['가리키면 말풍선', p => p.hover(tipBtn('새 프로젝트')), { shot: true, wait: 300 }],
    ['가리킨 채 Esc 로 닫기', async p => { await p.hover(tipBtn('새 프로젝트')); await p.keyboard.press('Escape'); }, { wait: 200 }],
    ['초점을 옮기면 다시 뜬다', p => p.focus(tipBtn('검색')), { shot: true, wait: 300 }],
    ['초점 상태에서 Esc', press('Escape'), { wait: 200 }],
    ['Tab 으로 다음 단추', press('Tab'), { wait: 300 }]
  ],
  HoverCard: [
    ['링크를 0.5초 가리키면 카드', p => p.hover('[data-cherrie="hover-card"] a.cherrie-link'), { wait: 800, shot: true }],
    ['떠나면 0.2초 뒤 닫힌다', p => p.mouse.move(5, 5), { wait: 500 }],
    ['키보드로 초점이 오면 바로 연다', press('Tab'), { wait: 100, shot: true }],
    ['Tab 으로 카드 안 링크', press('Tab'), { wait: 300 }],
    ['Esc 는 닫고 트리거로', press('Escape'), { wait: 300 }],
    ['다음 트리거로 Tab', press('Tab'), { wait: 300 }],
    ['Esc', press('Escape'), { wait: 300 }]
  ],
  Banner: [
    ['닫기를 누르면 닫히고 알린다', click('#pv-b1 [data-cherrie-close]'), { wait: 450 }],
    ['둘째 띠도 닫기', click('#pv-b2 [data-cherrie-close]'), { wait: 450, shot: true }],
    ['모두 다시 띄우기', click('#pv-reset'), { wait: 600, shot: true }],
    ['키보드로 셋째 띠 닫기', async p => { await p.focus('#pv-b3 [data-cherrie-close]'); await p.keyboard.press('Enter'); }, { wait: 450 }]
  ],
  Toast: [
    ['저장: 성공 토스트', click('button[data-cherrie-toast*="success"]'), { shot: true }],
    ['전송: 오류 토스트(되돌리기 단추)', click('#pv-err'), { shot: true }],
    ['되돌리기를 누르면 닫히고 새 토스트', click('.cherrie-toast-region .cherrie-toast__action'), { wait: 450 }],
    ['첫 토스트를 닫기 단추로 닫기', p => p.click('.cherrie-toast-region .cherrie-toast button[aria-label="닫기"]'), { wait: 450 }],
    ['5초 뒤 저절로 닫힌다', () => {}, { wait: 5300 }],
    // 초점 멈춤: 토스트마다 따로 멈춘다. 첫 토스트에서 다음 토스트로 초점이 옮기면 첫 토스트는 다시 흐른다
    ['포인터를 치우고 저장 두 번', async p => { await p.mouse.move(5, 5); await p.click('button[data-cherrie-toast*="success"]'); await p.click('button[data-cherrie-toast*="success"]'); await p.mouse.move(5, 5); }],
    ['첫 토스트 닫기 단추에 초점', p => p.focus('.cherrie-toast-region [role="status"] > :first-child button[aria-label="닫기"]')],
    ['Tab 으로 둘째 토스트로', press('Tab')],
    ['5초 뒤: 첫 토스트만 닫히고 초점 있는 둘째는 남는다', () => {}, { wait: 5300 }]
  ],
  InlineConfirm: [
    ['시작 단추를 누르면 확인 상자, 초점은 취소', click('#pv-ic [data-confirm-start]'), { shot: true }],
    ['Esc 로 돌아가고 시작 단추에 초점', press('Escape')],
    ['Enter 로 다시 열기', press('Enter')],
    ['Shift+Tab 으로 확인 단추, Enter 로 바쁨', async p => { await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Enter'); }, { shot: true }],
    ['실패하면 문장과 확인 단추에 초점', () => {}, { wait: 1100, shot: true }],
    ['다시 누르면 성공해 처음으로', press('Enter'), { wait: 1100 }]
  ],
  BottomSheet: [
    ['반 높이로 열리고 본문의 첫 조작 요소에 초점', click('[data-cherrie-open="share"]'), { shot: true, wait: 500 }],
    ['손잡이를 누르면 전체', click('#share .cherrie-bottom-sheet__grabber'), { wait: 400 }],
    ['손잡이에서 ArrowDown 은 반 높이', press('ArrowDown'), { wait: 400 }],
    ['ArrowUp 은 전체', press('ArrowUp'), { wait: 400 }],
    ['손잡이를 끌어 내리면 반 높이', drag('#share .cherrie-bottom-sheet__grabber', 300), { wait: 400 }],
    // 끄는 동안 패널이 포인터를 붙잡으므로 놓을 때의 click 은 손잡이가 아니라 패널로 간다(손잡이가 단계를 바꾸지 않는다)
    ['조금 끌다 놓으면 제자리', drag('#share .cherrie-bottom-sheet__grabber', 60), { wait: 400 }],
    ['끄는 도중: data-dragging 과 손가락을 따라온 --_y', async p => {
      const b = await p.locator('#share .cherrie-bottom-sheet__grabber').boundingBox();
      const x = b.x + b.width / 2, y = b.y + b.height / 2;
      await p.mouse.move(x, y); await p.mouse.down();
      for (let i = 1; i <= 10; i++) { await p.mouse.move(x, y + i * 10); await p.waitForTimeout(16); }
    }],
    ['그 자리에서 놓으면 가까운 반 높이로', p => p.mouse.up(), { wait: 400 }],
    ['끌어 올리면 전체', drag('#share .cherrie-bottom-sheet__grabber', -300), { wait: 400 }],
    ['본문을 내려 맨 위가 아니게', p => p.evaluate(() => { document.querySelector('#share .cherrie-bottom-sheet__body').scrollTop = 200; }), { wait: 200 }],
    ['맨 위가 아닌 본문에서는 끌지 않는다', drag('#share .cherrie-bottom-sheet__body', 200), { wait: 300 }],
    ['본문을 맨 위로', p => p.evaluate(() => { document.querySelector('#share .cherrie-bottom-sheet__body').scrollTop = 0; }), { wait: 200 }],
    ['전체에서 아래 끝까지 끌면 닫힌다', drag('#share .cherrie-bottom-sheet__grabber', 760), { wait: 600 }],
    ['다시 열고 목록 줄을 누르면 결과를 적고 닫힌다', async p => { await p.click('[data-cherrie-open="share"]'); await p.waitForTimeout(500); await p.click('#share-list li:nth-child(2) .cherrie-list__row'); }, { wait: 600 }],
    ['adaptive 는 넓은 화면에서 가운데 상자(끌지 않는다)', click('[data-cherrie-open="view"]'), { shot: true, wait: 400 }],
    ['적용 단추로 닫힌다', click('#view .cherrie-bottom-sheet__body [data-cherrie-close]'), { wait: 450 }],
    ['다시 열고 Esc 로 닫는다(닫을 수 있는 시트)', async p => { await p.click('[data-cherrie-open="share"]'); await p.waitForTimeout(500); await p.keyboard.press('Escape'); }, { wait: 600 }],
    // 손가락 끌기가 브라우저에 빼앗기면(pointercancel) 놓은 것과 같이 가까운 단계로 간다(옛 스크립트도 pointercancel 을 pointerup 처럼 받는다)
    ['다시 열고 끄는 도중 pointercancel 이면 가까운 단계로', async p => {
      await p.click('[data-cherrie-open="share"]'); await p.waitForTimeout(500);
      const b = await p.locator('#share .cherrie-bottom-sheet__grabber').boundingBox();
      const x = b.x + b.width / 2, y = b.y + b.height / 2;
      await p.mouse.move(x, y); await p.mouse.down();
      for (let i = 1; i <= 8; i++) { await p.mouse.move(x, y - i * 10); await p.waitForTimeout(16); }
      await p.evaluate(y0 => document.querySelector('#share .cherrie-bottom-sheet__panel').dispatchEvent(new PointerEvent('pointercancel', { bubbles: true, pointerId: 1, pointerType: 'mouse', clientY: y0 - 80 })), y);
    }, { wait: 400 }],
    ['포인터를 놓고 닫기 단추로 닫는다', async p => { await p.mouse.up(); await p.waitForTimeout(100); await p.click('#share [data-cherrie-close]'); }, { wait: 600 }]
  ],
  OverflowList: [
    ['폭 70%: 줄에 들어가는 만큼만 두고 나머지는 +N', () => {}, { shot: true, wait: 300 }],
    ['폭을 35% 로 줄이면 더 접는다', p => p.evaluate(() => { document.getElementById('overflow-wrap').style.width = '35%'; }), { wait: 300 }],
    ['폭을 100% 로 넓히면 다시 편다', p => p.evaluate(() => { document.getElementById('overflow-wrap').style.width = '100%'; }), { wait: 300 }],
    ['다시 50%', p => p.evaluate(() => { document.getElementById('overflow-wrap').style.width = '50%'; }), { wait: 300 }],
    // 「+N」 자리는 「+전체 개수」 글자 폭으로 잡는다(옛 스크립트와 같다). 지금 보이는 「+N」 폭으로 잡으면 이 폭에서 줄에 두는 개수가 하나 달라진다
    ['화면 620px·폭 35%: 「+N」 자리를 「+전체 개수」 폭으로 잡는다', async p => {
      p.olView = p.viewportSize();
      await p.setViewportSize({ width: 620, height: p.olView.height });
      await p.evaluate(() => { document.getElementById('overflow-wrap').style.width = '35%'; });
    }, { wait: 300 }],
    ['화면과 폭을 되돌린다', async p => {
      await p.setViewportSize(p.olView);
      await p.evaluate(() => { document.getElementById('overflow-wrap').style.width = '50%'; });
    }, { wait: 300 }],
    ['+N 을 누르면 상자가 열리고 상자에 초점', click('#topic-overflow .cherrie-overflow__more'), { shot: true, wait: 200, differs: { active: OVERFLOW_PANEL_ID, popovers: OVERFLOW_PANEL_ID },
      // 390px 에서는 열린 상자 안 순서가 달라 글자 자리가 다르다(OVERFLOW_ORDER)
      shotDiffers: { why: OVERFLOW_ORDER, visible: { 390: 3500 } } }],
    ['Esc 로 닫고 +N 에 초점', press('Escape'), { wait: 200 }],
    ['키보드로 열기', press('Enter'), { wait: 200, differs: { active: OVERFLOW_PANEL_ID, popovers: OVERFLOW_PANEL_ID } }],
    ['초점이 부품 밖으로 나가면 닫힌다', p => p.evaluate(() => document.getElementById('overflow-width').focus()), { wait: 200 }],
    ['다시 열고 초점이 문서 밖으로 나가도(창 전환처럼 relatedTarget 없음) 열어 둔다', async p => {
      await p.click('#topic-overflow .cherrie-overflow__more'); await p.waitForTimeout(200);
      await p.evaluate(() => document.activeElement && document.activeElement.blur());
    }, { wait: 200, differs: { popovers: OVERFLOW_PANEL_ID } }],
    ['Esc 로 닫는다', press('Escape'), { wait: 200 }],
    ['data-max 를 5 로', p => p.evaluate(() => document.getElementById('people-overflow').setAttribute('data-max', '5')), { wait: 300 }],
    ['data-max 를 지우면 모두', p => p.evaluate(() => document.getElementById('people-overflow').removeAttribute('data-max')), { wait: 300 }],
    ['data-max 를 1 로', p => p.evaluate(() => document.getElementById('people-overflow').setAttribute('data-max', '1')), { wait: 300 }]
  ],
  // 열린 모달 위 토스트: 모달을 닫아도 보이고, 쌓인 모달에서는 열린 차례로 맨 위 모달에 띄운다(문서 순서가 아니다)
  ToastModal: [
    ['모달 A 를 열고 띄우면 모달 위에 보인다', p => p.evaluate(h => {
      new Function(h)();
      for (const id of ['tm-b', 'tm-a']) { const d = document.createElement('dialog'); d.id = id; d.innerHTML = `<button type="button">${id}</button>`; document.body.appendChild(d); }
      window.__open(document.getElementById('tm-a'));
      window.__show({ tone: 'danger', title: '모달 위' });
    }, TOAST_PAGE_HELPERS), { wait: 400 }],
    ['모달 위 토스트의 닫기 단추를 누른다', p => p.click('#tm-a .cherrie-toast:not([data-closing]) button[aria-label="닫기"]'), { wait: 500 }],
    ['다시 띄우고 모달을 닫으면 토스트가 문서에 보인다', p => p.evaluate(() => { window.__show({ tone: 'danger', title: '닫힌 뒤' }); document.getElementById('tm-a').close(); }), { wait: 400 }],
    ['쌓인 모달: A 를 열고 문서 앞쪽의 B 를 나중에 열어 띄우면 B 위에 뜬다', p => p.evaluate(() => {
      window.__open(document.getElementById('tm-a')); window.__open(document.getElementById('tm-b'));
      window.__show({ tone: 'danger', title: '쌓임' });
    }), { wait: 400 }],
    ['B 위 토스트를 누른다', p => p.click('#tm-b .cherrie-toast:not([data-closing]) button[aria-label="닫기"]'), { wait: 500 }],
    ['B 를 닫으면 남은 토스트가 A 위에 보인다', p => p.evaluate(() => document.getElementById('tm-b').close()), { wait: 400 }],
    ['A 위 토스트를 누른다', p => p.click('#tm-a .cherrie-toast:not([data-closing]) button[aria-label="닫기"]'), { wait: 500 }],
    ['A 를 닫는다', p => p.evaluate(() => document.getElementById('tm-a').close()), { wait: 400 }]
  ],
  // 닫을 수 없는 하단 시트: Esc 를 거듭 눌러도 닫히지 않는다(Chrome 은 사용자 활성화 없이 거듭 온 Esc 의 cancel 을 취소할 수 없게 낸다)
  SheetFixed: [
    ['닫을 수 없는 시트를 넣고 연다', async p => {
      await p.evaluate(() => {
        const src = document.getElementById('share');
        const d = document.createElement('dialog');
        d.className = 'cherrie-bottom-sheet'; d.id = 'fixed'; d.setAttribute('data-cherrie', 'bottom-sheet'); d.setAttribute('data-snap', 'half'); d.setAttribute('data-dismissible', 'false'); d.setAttribute('aria-label', '고정 시트');
        // 헤드리스 쪽 마크업처럼 data-cherrie-part 를 함께 단다(옛 스크립트는 클래스로 찾는다. tools/headless/serve.mjs 의 MARKUP_EDITS 와 같은 부위)
        d.innerHTML = '<section class="cherrie-bottom-sheet__panel" data-cherrie-part="panel"><button type="button" class="cherrie-bottom-sheet__grabber" data-cherrie-part="grabber"></button><div class="cherrie-bottom-sheet__head"><h2 class="cherrie-bottom-sheet__title">고정</h2><button type="button" class="cherrie-bottom-sheet__close" aria-label="닫기" data-cherrie-close data-cherrie-part="close"></button></div><div class="cherrie-bottom-sheet__body" data-cherrie-part="body"><button type="button" id="fixed-first">하나</button></div></section>';
        src.after(d);
        const b = document.createElement('button'); b.type = 'button'; b.id = 'fixed-open'; b.textContent = '고정 시트'; b.setAttribute('data-cherrie-open', 'fixed');
        document.querySelector('[data-cherrie-open="share"]').after(b);
      });
      await p.waitForTimeout(200);
      await p.click('#fixed-open');
    }, { wait: 500 }],
    ['Esc 한 번: 열려 있다', press('Escape'), { wait: 300 }],
    ['Esc 두 번: 열려 있다', press('Escape'), { wait: 300 }],
    ['Esc 세 번: 열려 있다', press('Escape'), { wait: 300 }],
    ['Esc 네 번: 열려 있다', press('Escape'), { wait: 300 }],
    ['닫기 단추로는 닫힌다', click('#fixed [data-cherrie-close]'), { wait: 600 }]
  ],
  // 복사 단추: 누른 때 입력 칸의 값을 복사하고, 붙은 단추는 앞 단추의 말풍선을 대상으로 삼지 않는다. 복사한 글자는 cherrie-copy:done 으로 적는다
  CopyEdge: [
    ['입력 칸과 붙은 단추를 넣는다', p => p.evaluate(() => {
      const box = document.createElement('div');
      box.innerHTML = '<input id="ce-in" value="old-token"><button type="button" id="ce-b1" class="cherrie-btn" data-cherrie="copy" data-copy-target="ce-in">복사</button><span id="ce-s">A</span><button type="button" id="ce-b2" class="cherrie-btn" data-cherrie="copy">둘</button><button type="button" id="ce-b3" class="cherrie-btn" data-cherrie="copy">셋</button><output class="pv-out" id="ce-log"></output>';
      document.body.prepend(box);
      document.addEventListener('cherrie-copy:done', e => { document.getElementById('ce-log').textContent += `[${e.detail.text}]`; });
    }), { wait: 300 }],
    ['입력 칸에 치고 누르면 친 값을 복사한다', async p => { await p.fill('#ce-in', 'typed-token'); await p.click('#ce-b1'); }, { wait: 1300 }],
    ['스크립트가 값을 바꾸고 누르면 바뀐 값', async p => { await p.evaluate(() => { document.getElementById('ce-in').value = 'script-token'; }); await p.click('#ce-b1'); }, { wait: 1300 }],
    ['앞 형제 글자를 복사하는 단추', click('#ce-b2'), { wait: 1300 }],
    ['붙은 다음 단추는 앞 단추의 말풍선을 복사하지 않는다', click('#ce-b3'), { wait: 1300 }],
    ['말풍선이 닫힌다', () => {}, { wait: 3300 }]
  ],
  CopyButton: [
    // 캡처는 말풍선이 모두 닫힌 끝 걸음에서 찍는다. 두 쪽을 차례로 누르므로 누른 때가 1초 넘게 갈리고,
    // 클립보드 실패(1초 기다림) 뒤 3초 말풍선이 찍는 때에 따라 한쪽에만 남았다(React 서버 그리기 쪽에서 6159화소)
    ['data-copy 단추 누르기', click('[data-cherrie="copy"][data-copy="--cherrie-border-subtle"]'), { wait: 1200 }],
    ['앞 형제 글자를 복사하는 단추', p => p.click('.pv-row .cherrie-copy-text:nth-child(2) [data-cherrie="copy"]'), { wait: 1200 }],
    ['말풍선이 사라진다', () => {}, { wait: 3200, shot: true, shotDiffers: COPY_BUBBLE_POPOVER }]
  ]
});


SCENARIOS.OverflowList = SCENARIOS.OverflowList.map(([label, act, o = {}]) => [label, act, { ...o, differs: { ...(o.differs || {}), overflowOrder: OVERFLOW_ORDER } }]);
