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
    // data 묶음(7단계): 숫자 칸, 시각 글자, 타이머, 복사 단추
    stats: [...document.querySelectorAll('[data-cherrie~="stat"]')].map(e => {
      const kids = [...e.children];
      const sr = kids.find(k => k.getAttribute('aria-hidden') !== 'true');
      const digits = kids.filter(k => k.getAttribute('aria-hidden') === 'true');
      return `${sr ? sr.textContent : ''}|${digits.map(d => d.textContent).join('')}|pop=${digits.filter(d => d.hasAttribute('data-pop')).length}`;
    }),
    timestamps: [...document.querySelectorAll('[data-cherrie~="timestamp"]')].map(e => e.textContent),
    timers: [...document.querySelectorAll('[data-cherrie~="timer"]')].map(t => [
      t.getAttribute('data-status'), t.getAttribute('data-tone'),
      [...t.querySelectorAll('[data-timer-display]')].map(d => d.textContent).join(','),
      [...t.querySelectorAll('[data-timer-action]')].map(b => `${b.getAttribute('data-timer-action')}:${b.getAttribute('aria-pressed')}:${b.disabled}`).join(','),
      [...t.querySelectorAll('[data-timer-when]')].filter(w => !w.hidden).map(w => w.textContent.trim()).join(','),
      [...t.querySelectorAll('[role="status"]')].map(l => l.textContent).join(',')
    ].join('|')),
    timerLog: (document.getElementById('pv-log') || { textContent: null }).textContent,
    copies: [...document.querySelectorAll('[data-cherrie~="metadata-list"] [data-copy]')].map(b => {
      const icon = b.querySelector('svg[data-icon]');
      return `copied=${b.hasAttribute('data-copied')}|${icon ? icon.getAttribute('data-icon') : '-'}`;
    }),
    // 복사 단추 이름: 복사한 동안에도 작성자 이름 그대로다(「복사했습니다.」는 알림 칸만 읽는다)
    copyNames: [...document.querySelectorAll('[data-cherrie~="metadata-list"] [data-copy]')].map(b => b.getAttribute('aria-label')),
    copyLive: [...document.querySelectorAll('[data-cherrie~="metadata-list"] + [role="status"]')].map(l => l.textContent).filter(t => t),
    clip: document.body.dataset.clip || null,
    // CodeBlock: 접힘, 복사 단추(표시·글자), 펼치기 단추(aria-expanded·글자), 알림 칸, 고른 글자 길이
    codeBlocks: [...document.querySelectorAll('[data-cherrie~="code-block"]')].map(r => {
      const q = n => r.querySelector(`[data-cherrie-part="${n}"]`);
      const copy = q('copy'), expand = q('expand'), status = q('status');
      return [r.hasAttribute('data-collapsible'), r.hasAttribute('data-collapsed'),
        copy ? `${copy.hasAttribute('data-copied')}:${copy.textContent.trim()}` : '-',
        expand ? `${expand.getAttribute('aria-expanded')}:${expand.textContent.trim()}` : '-',
        status ? status.textContent : '-'].join('|');
    }),
    selected: String(getSelection()).length,
    // 코드 칸의 넘침 표시(앞·뒤·아래). 옛 00-core 넘침 감시를 코어 code-block 으로 옮겼다
    codeOverflow: [...document.querySelectorAll('[data-cherrie~="code-block"] pre')].map(p => ['start', 'end', 'bottom'].filter(k => p.hasAttribute(`data-overflow-${k}`)).join(',')),
    // 대화 묶음: 목록(새 메시지 단추·바닥에 있나·메시지 수), 쓰는 칸(값·보내기 꺼짐·상태·높이), 대화창(숨김·닫는 중), 복사 단추 이름, 받은 이벤트
    chats: [...document.querySelectorAll('[data-cherrie~="chat"]')].map(l => {
      const j = l.querySelector('.cherrie-chat__jump');
      return `${j ? j.hidden : '-'}|${l.scrollHeight - l.scrollTop - l.clientHeight < 2}|${l.querySelectorAll('.cherrie-chat__msg').length}`;
    }),
    composers: [...document.querySelectorAll('[data-cherrie~="composer"]')].map(c => {
      const ta = c.querySelector('textarea'), send = c.querySelector('[type=submit]');
      return `${ta.value}|${send ? send.disabled : '-'}|${c.getAttribute('data-status')}|${ta.style.height}`;
    }),
    panels: [...document.querySelectorAll('[data-cherrie~="chat-panel"]')].map(p => `${p.hidden}|${p.hasAttribute('data-closing')}`),
    chatCopies: [...document.querySelectorAll('[data-chat-copy]')].map(b => `${b.getAttribute('aria-label')}|${b.hasAttribute('data-copied')}|${(b.querySelector('svg[data-icon]') || { getAttribute: () => '-' }).getAttribute('data-icon')}`),
    chatLive: [...document.querySelectorAll('[data-cherrie~="chat"] + [role="status"]')].map(l => l.textContent).filter(t => t),
    // 차트: 범례 단추(켜짐·막힘), 그린 막대·선 수, 툴팁(보이나·제목), 알림 칸 글
    // Mermaid: 탭 선택·배율 글자·막힌 확대 단추·알림·복사 아이콘·원문 칸 숨김. 고치기 전 그리기와도 견주도록 클래스·역할·이름으로 찾는다
    mermaids: [...document.querySelectorAll('figure[data-cherrie~="mermaid"]')].map(f => {
      const q = sel => f.querySelector(sel);
      const copy = q('button[aria-label="원문 복사"]');
      const icon = copy && copy.querySelector('svg[data-icon]');
      return `${f.getAttribute('data-title')}|${[...f.querySelectorAll('[role="tab"]')].map(t => `${t.getAttribute('aria-selected')}${t.tabIndex}`).join(',')}|${q('.cherrie-mermaid__zoom') ? q('.cherrie-mermaid__zoom').textContent : ''}|${q('button[aria-label="축소"]') && q('button[aria-label="축소"]').disabled ? 'out!' : ''}${q('button[aria-label="확대"]') && q('button[aria-label="확대"]').disabled ? 'in!' : ''}|${q('.cherrie-mermaid__status') ? q('.cherrie-mermaid__status').textContent : ''}|${icon ? icon.getAttribute('data-icon') : '-'}|${q('.cherrie-mermaid__source') ? q('.cherrie-mermaid__source').hidden : ''}`;
    }),
    selection: String(window.getSelection() || '').length,
    charts: [...document.querySelectorAll('[data-cherrie~="chart"] .cherrie-chart__legend')].map(lg => {
      const c = lg.closest('[data-cherrie~="chart"]');
      const tip = c.querySelector('.cherrie-chart__tip');
      const live = c.querySelector('[aria-live]');
      return `${c.id}|${[...lg.querySelectorAll('button')].map(b => `${b.getAttribute('aria-pressed')}${b.getAttribute('aria-disabled') === 'true' ? '!' : ''}`).join(',')}|${c.querySelectorAll('.cherrie-chart__bar, .cherrie-chart__line').length}|${tip && !tip.hidden ? (tip.querySelector('.cherrie-chart__tip-title') || {}).textContent : '-'}|${live ? live.textContent : ''}`;
    }),
    events: document.body.dataset.events || null,
    // 데이터 표(7단계): 행 차례와 행마다 상태(선택·현재·탭 차례·체크·펼침), 머리 정렬, 전체 선택 칸, 선택 수, 막대 inert, 범위·쪽 넘김, 알림, 쪽당 개수, 검색 칸, 거르기, 숨긴 열, 행 높이
    tables: [...document.querySelectorAll('[data-cherrie~="datatable"]')].map(r => {
      const tb = r.querySelector('table.cherrie-table > tbody');
      const all = r.querySelector('thead input[type="checkbox"]');
      const q = sel => r.querySelector(sel);
      const rows = tb ? [...tb.children].map(tr => {
        if (tr.hasAttribute('data-key')) {
          const cb = tr.querySelector(':scope > td input[type="checkbox"]'), ex = tr.querySelector(':scope > td > button[aria-expanded]');
          return `${tr.getAttribute('data-key')}:${tr.getAttribute('aria-selected') || '-'}${tr.getAttribute('aria-current') || '-'}${tr.getAttribute('tabindex') ?? '_'}${cb ? (cb.checked ? 'x' : 'o') : ''}${ex ? ex.getAttribute('aria-expanded')[0] : ''}${[...tr.cells].filter(c => c.hidden).length}${tr.className}`;
        }
        return `${tr.className || tr.tagName}:${tr.getAttribute('data-detail-for') || ''}:${tr.textContent.replace(/\s+/g, '').slice(0, 30)}`;
      }) : [];
      const pager = q('[data-dt="pagination"]');
      return [
        r.id, r.getAttribute('data-bulk'), rows.join(','),
        [...r.querySelectorAll('thead th')].map(th => `${th.getAttribute('aria-sort') || ''}${th.hidden ? 'H' : ''}${th.style.minWidth ? 'w' : ''}`).join(','),
        all ? `${all.checked}${all.indeterminate}${all.disabled}` : '-',
        q('[data-dt="count"]') ? q('[data-dt="count"]').textContent : '-',
        [...r.querySelectorAll('.cherrie-datatable__toolbar, .cherrie-datatable__bulk')].map(b => b.inert).join(','),
        q('[data-dt="range"]') ? q('[data-dt="range"]').textContent : '-',
        pager ? `${pager.hidden}:${[...pager.querySelectorAll('button')].map(b => `${b.getAttribute('data-pg')}${b.disabled ? '!' : ''}${b.getAttribute('aria-current') ? '*' : ''}`).join(' ')}:${pager.textContent.replace(/\s+/g, '')}` : '-',
        q('[data-dt="live"]') ? q('[data-dt="live"]').textContent : '-',
        q('select[data-dt="size"]') ? q('select[data-dt="size"]').value : '-',
        q('input[data-dt="search"]') ? q('input[data-dt="search"]').value : '-',
        [...r.querySelectorAll('[data-dt-filter]')].map(f => f.getAttribute('aria-pressed')).join(','),
        tb ? `${tb.getAttribute('aria-busy')}` : '-',
        (q('table.cherrie-table') || { className: '' }).className,
        (q('.cherrie-table-wrap') || { scrollTop: 0 }).scrollTop
      ].join(' | ');
    })
  };
}

/** 시계를 멈춰 둘 부품(두 쪽의 Date.now 를 같게 한다. 타이머는 setInterval 이 돌고, 시각만 걸음이 정한다) */
export const CLOCKS = { Timer: '2026-12-10T10:00:00+09:00', Timestamp: '2026-12-10T10:00:00+09:00' };
/** 걸음에서 멈춘 시계를 ms 만큼 옮긴다 */
export const advance = ms => async p => {
  const now = await p.evaluate(() => Date.now());
  await p.clock.setFixedTime(now + ms);
};

/**
 * 장면을 돌릴 도구 한 벌. browser·base(서버 주소)를 받는다. 다른 시험(tools/react)도 같은 걸음을 쓴다.
 * @param {{ browser: any, base: string, shotsDir?: string | null }} env
 */
export function harness({ browser, base, shotsDir = null }) {
async function open(url, { width = 1200, height = 900, ready = null, clock = null } = {}) {
  const page = await browser.newPage({ viewport: { width, height } });
  page.setDefaultTimeout(2500);
  // 시계 멈추기(CLOCKS): Date.now 만 고정하고 타이머는 그대로 돈다
  if (clock) await page.clock.setFixedTime(new Date(clock));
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
  const clock = o.clock || CLOCKS[component] || null;
  const before = await open(withTheme(o.before || urls.before || `/components/${component}/preview.html`), { ...view, clock });
  const after = await open(withTheme(o.after || urls.after || `/components/${component}/headless.html`), { ...view, ready: o.ready || null, clock });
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
      // 가리킴이 풀린 뒤의 전환(배경색 등)이 시작된 다음에 기다린다. 바로 재면 아직 시작하지 않은 전환을 놓친다
      await Promise.all([settle(before.page), settle(after.page)]);
      await Promise.all([waitAnimations(before.page), waitAnimations(after.page)]);
      // 쪽 전체를 한 번 다시 그린 뒤 찍는다. 부분 다시 그리기만 거친 초점 고리 모서리는 같은 쪽끼리 찍어도
      // 안티에일리어싱이 달라진다(말풍선 장면에서 옛 미리보기끼리 견줘도 24화소가 오락가락했다)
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
/**
 * 클립보드 권한을 주고 눌러 복사한 뒤 그 쪽에서 바로 읽어 body 의 data-clip 에 둔다.
 * 클립보드는 브라우저 하나에 하나라, 옛·새 쪽을 다 누른 뒤 따로 읽으면 두 쪽 모두 나중에 쓴 글자를 읽는다(견줌이 늘 같아진다)
 */
export const copyRead = (sel, max = 0) => async p => {
  await p.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await p.evaluate(() => getSelection().removeAllRanges());
  await p.click(sel);
  await p.waitForTimeout(150);
  await p.evaluate(async n => { const t = await navigator.clipboard.readText(); document.body.dataset.clip = n ? t.slice(0, n) : t; }, max);
};

/** 미리보기가 아닌 쪽에서 견주는 장면: 경계 장면 쪽(tools/headless/edge.html)의 옛 행동 스크립트판과 헤드리스판 */
/** 대화 묶음의 이벤트를 body 의 data-events 에 적는다(관찰 events) */
export const listenChat = p => p.evaluate(() => {
  const log = t => { document.body.dataset.events = `${document.body.dataset.events || ''}${t};`; };
  document.addEventListener('cherrie-chat:cite', e => log(`cite:${e.detail.cite}:${!!(e.detail.message && e.detail.message.matches('.cherrie-chat__msg'))}`));
  document.addEventListener('cherrie-chat:retry', e => log(`retry:${!!(e.detail.message && e.detail.message.matches('.cherrie-chat__msg'))}`));
  document.addEventListener('cherrie-chat:copy', e => log(`copy:${e.detail.text}`));
  document.addEventListener('cherrie-composer:send', e => log(`send:${e.detail.text}`));
  document.addEventListener('cherrie-composer:stop', () => log('stop'));
  document.addEventListener('cherrie-chat-panel:open', () => log('open'));
  document.addEventListener('cherrie-chat-panel:close', () => log('close'));
});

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
    ['틀 빈 곳을 누르면 입력 칸에 초점', p => p.click('#cb-err-root .cherrie-combobox__control', { position: { x: 300, y: 10 } })],
    // 반대 검토: 질의 듣개 안에서 바로(동기) 답하면, 그 답의 알림(결과 수)이 질의의 「검색하는 중」보다 뒤에 남는다
    ['비동기: 질의 듣개 안에서 바로 답하면 결과 수를 알린다', async p => {
      await p.evaluate(() => {
        const root = document.getElementById('cb-async-root');
        const list = [{ value: 'kr', label: '한국' }, { value: 'jp', label: '일본' }];
        root.addEventListener('cherrie-combobox:query', e => {
          e.stopImmediatePropagation();
          const H = /** @type {any} */ (window).CherrieHeadless;
          const api = H && (H.get(root) || H.get(root.id));
          if (api) api.setOptions(list, { id: e.detail.id });
          else /** @type {any} */ (window).Cherrie.combobox.setOptions(root, list);
        }, true);
      });
      // 고른 값을 지우기 단추로 비운다(글자를 지우면 숨은 폼 값을 비우는 때가 옛 스크립트와 다르다)
      await p.click('#cb-async-root button[aria-label="선택 지우기"]');
      await p.focus('#cb-async');
      await p.keyboard.type('한');
      await p.waitForTimeout(300);
      // 알림 칸 글을 견주는 출력 칸(.pv-out)에 옮겨 적는다
      await p.evaluate(() => {
        const live = document.querySelector('#cb-async-root [aria-live], #cb-async-root [role="status"]');
        const out = document.createElement('output');
        out.className = 'pv-out';
        out.textContent = `cb-async live: ${live ? live.textContent : '-'}`;
        document.body.appendChild(out);
      });
    }]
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

/** 두 쪽에서 같은 값을 넣는다(옛 Cherrie.stat.set ↔ 헤드리스 api.set). 미리보기의 「새로 고침」은 난수라 쓰지 않는다 */
const statSet = values => p => p.evaluate(v => {
  Object.entries(v).forEach(([id, n]) => (window.CherrieHeadless ? window.CherrieHeadless.get(id).set(n) : window.Cherrie.stat.set(id, n)));
}, values);

// data 묶음(7단계)
Object.assign(SCENARIOS, {
  Timestamp: [
    ['처음: 상대 시각과 꼴별 글자', () => {}, { shot: true }],
    ['시간을 1분 앞으로(datetime 을 바꾼다)', click('#pv-skip'), { wait: 400 }],
    ['방금 일 추가', click('#pv-new'), { wait: 400, shot: true }],
    ['기준 시각이 2시간 흐른 뒤 다시 세기(refresh)', async p => {
      await advance(2 * 3600000)(p);
      await p.evaluate(() => document.querySelectorAll('#activity time').forEach(el => (window.CherrieHeadless ? window.CherrieHeadless.get(el).refresh() : window.Cherrie.timestamp.refresh(el))));
    }, { wait: 400 }],
    // 기준 시각의 차례(옛 00-core): config({ now })(함수도) 가 <html data-cherrie-now> 보다 먼저다
    ['전역 기준 시각 config({ now: 함수 })가 data-cherrie-now 보다 먼저', async p => {
      await p.evaluate(() => {
        document.documentElement.setAttribute('data-cherrie-now', '2026-12-10T20:00:00+09:00');
        // 옛 쪽·바닐라 헤드리스는 옛 전역 Cherrie.config(바닐라는 boot 가 헤드리스 설정으로 잇는다), React 쪽은 코어의 config
        ((window.CherrieHeadless && window.CherrieHeadless.config) || window.Cherrie.config)({ now: () => '2026-12-11T09:00:00+09:00' });
        document.querySelectorAll('[data-cherrie~="timestamp"]').forEach(el => (window.CherrieHeadless ? window.CherrieHeadless.get(el).refresh() : window.Cherrie.timestamp.refresh(el)));
      });
    }, { wait: 400 }]
  ],
  Stat: [
    ['처음: 칸으로 나뉜 숫자(exact·compact)', () => {}, { shot: true }],
    ['값 바꾸기: 묶음 꼴로 다시 그리고 튀어 오른다', statSet({ 'pv-s1': 5321, 'pv-s2': 7654321, 'pv-s3': 7, 'pv-j1': 12345678 }), { wait: 100 }],
    ['움직임이 끝난 화면', () => {}, { wait: 1200, shot: true }]
  ],
  MetadataList: [
    ['처음', () => {}, { shot: true }],
    ['클립보드를 못 쓰면 직접 복사하라고 알린다', click('#order-meta [data-copy]'), { wait: 200 }],
    ['클립보드 권한을 주고 누르면 체크·알림 칸 「복사했습니다.」, 복사한 글자', copyRead('#order-meta [data-copy]'), { wait: 50, shot: true  }],
    ['1.5초 뒤 단추가 돌아온다', () => {}, { wait: 1600 }],
    ['키보드로 다시 누르기', async p => { await p.focus('#order-meta [data-copy]'); await p.keyboard.press('Enter'); }, { wait: 200  }]
  ],
  CodeBlock: [
    ['처음: 긴 코드는 접힌 채', () => {}, { shot: true }],
    ['클립보드를 못 쓰면 코드를 골라 두고 직접 복사하라고 알린다', click('[data-cherrie="code-block"] [data-cherrie-part="copy"]'), { wait: 200 }],
    ['1.5초 뒤 단추 글자가 돌아온다', () => {}, { wait: 1600 }],
    ['클립보드 권한을 주고 누르면 「복사했습니다」, 빈 줄이 있는 원문 그대로 복사한다', copyRead('[data-cherrie="code-block"] [data-cherrie-part="copy"]'), { wait: 50, shot: true }],
    ['1.5초 뒤 단추 글자가 다시 돌아온다', () => {}, { wait: 1600 }],
    ['diff 블록 복사: 기호가 붙은 원문', copyRead('[data-cherrie="code-block"][data-diff] [data-cherrie-part="copy"]'), { wait: 50 }],
    ['펼치기', click('[data-cherrie="code-block"][data-max-height] [data-cherrie-part="expand"]'), { wait: 300, shot: true }],
    ['키보드로 접기', async p => { await p.focus('[data-cherrie="code-block"][data-max-height] [data-cherrie-part="expand"]'); await p.keyboard.press('Enter'); }, { wait: 300 }],
    ['가로로 넘치는 코드 칸을 끝까지 넘기면 앞에 더 있다는 표시만 남는다', async p => {
      await p.evaluate(() => { [...document.querySelectorAll('[data-cherrie~="code-block"] pre')].forEach(pre => { pre.scrollLeft = pre.scrollWidth; }); });
    }, { wait: 200 }],
    ['처음으로 되돌리면 뒤에 더 있다는 표시', async p => {
      await p.evaluate(() => { [...document.querySelectorAll('[data-cherrie~="code-block"] pre')].forEach(pre => { pre.scrollLeft = 0; }); });
    }, { wait: 200 }]
  ],
  Chat: [
    // 첫 화면에는 쓰는 중 점 셋이 끝없이 움직여 캡처가 그 위상에 따라 다르다. 캡처는 점이 걷힌 뒤에 한다
    ['처음: 목록은 끝까지 넘겨져 있다', listenChat, { wait: 50 }],
    ['Shift+Enter 는 줄을 바꾸고 보내지 않는다', async p => { await p.focus('#pv-comp textarea'); await p.keyboard.type('첫 줄'); await p.keyboard.press('Shift+Enter'); await p.keyboard.type('둘째 줄'); }, { wait: 100 }],
    ['Enter 로 보내면 칸을 비우고 내 메시지·쓰는 중이 붙고 끝으로 따라간다', press('Enter'), { wait: 200 }],
    ['답이 붙는다', () => {}, { wait: 1300, shot: true }],
    ['위로 올려 둔 채 새 메시지가 오면 「새 메시지」 단추만 뜬다', async p => {
      await p.evaluate(() => { document.getElementById('pv-chat').scrollTop = 0; });
      await p.waitForTimeout(100);
      await p.focus('#pv-comp textarea'); await p.keyboard.type('하나 더'); await p.keyboard.press('Enter');
    }, { wait: 1500 }],
    ['「새 메시지」 단추로 끝까지 내려간다', click('#pv-chat .cherrie-chat__jump'), { wait: 900 }],
    ['근거 단추는 cite 이벤트', click('#pv-chat [data-cite="req:230"]'), { wait: 50 }],
    ['다시 보내기는 retry 이벤트', click('#pv-chat .cherrie-chat__retry'), { wait: 50 }],
    ['복사가 되면 data-copied·check·알림 칸 「복사했습니다.」(단추 이름은 그대로), 복사한 글자', copyRead('#pv-chat [data-chat-copy]'), { wait: 50 }],
    ['1.5초 뒤 되돌린다', () => {}, { wait: 1600 }]
  ],
  Composer: [
    ['처음: 빈 칸은 보내기가 꺼지고, 흘러나오는 중·막힌 칸', listenChat, { shot: true }],
    ['글을 치면 보내기가 켜지고 칸이 늘어난다', fill('[data-cherrie="composer"] textarea', '첫 줄\n둘째 줄\n셋째 줄'), { wait: 100 }],
    ['보내기를 막으면(미리보기) 글이 남는다', click('[data-cherrie="composer"] [type=submit]'), { wait: 100 }],
    ['흘러나오는 중에 글을 치면 보내기 단추가 다시 켜진다(보내기는 멈추기 단추에 가려 있다)', fill('[data-cherrie="composer"][data-status="streaming"] textarea', '다음 질문'), { wait: 100 }],
    ['한글 조합 중 Enter 는 보내지 않는다', async p => {
      await p.focus('[data-cherrie="composer"] textarea');
      await p.evaluate(() => {
        const ta = document.querySelector('[data-cherrie="composer"] textarea');
        ta.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', isComposing: true, bubbles: true, cancelable: true }));
        ta.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', keyCode: 229, bubbles: true, cancelable: true }));
      });
    }, { wait: 50 }],
    ['흘러나오는 중의 멈추기', click('[data-cherrie="composer"][data-status="streaming"] .cherrie-composer__stop'), { wait: 50 }],
    ['칸을 비우면 보내기가 꺼진다', fill('[data-cherrie="composer"] textarea', ''), { wait: 100 }]
  ],
  ChatPanel: [
    ['처음: 열린 대화창(여는 단추는 열린 동안 숨는다)', listenChat, { shot: true }],
    ['닫기 단추: 나가는 움직임 뒤 숨고 초점이 여는 단추로', click('#ask [data-cherrie-close]'), { wait: 400 }],
    ['여는 단추: 쓰는 칸에 초점, 목록 끝으로', click('.cherrie-chat-launcher'), { wait: 200 }],
    ['창 안에서 Esc 는 닫는다', press('Escape'), { wait: 400 }],
    ['창 밖에서 Esc 는 닫지 않는다(모달이 아니다)', async p => { await p.click('.cherrie-chat-launcher'); await p.waitForTimeout(200); await p.evaluate(() => document.activeElement && document.activeElement.blur()); await p.keyboard.press('Escape'); }, { wait: 300 }],
    ['제안 단추: 그 글을 보내고 답이 흘러나온다(멈추기 단추)', click('#ask [data-chat-suggest]'), { wait: 300 }],
    ['멈추기', click('#ask .cherrie-composer__stop'), { wait: 100 }],
    // 열림의 원천은 창의 hidden 이다. 앱이 직접 숨긴 뒤 여는 단추는 닫기가 아니라 열기다
    ['앱이 panel.hidden = true 로 창을 직접 숨긴다', async p => { await p.evaluate(() => { document.getElementById('ask').hidden = true; }); }, { wait: 200,
      differs: { expanded: '옛 스크립트는 앱이 숨겨도 여는 단추의 aria-expanded 를 true 로 두어 단추가 CSS 로 숨은 채였다. 헤드리스는 hidden 을 읽어 false 로 맞추고 단추가 다시 보인다' } }],
    ['그 뒤 여는 단추는 창을 연다(쓰는 칸에 초점)', async p => { await p.evaluate(() => document.querySelector('.cherrie-chat-launcher').click()); }, { wait: 200 }],
    // 여는 단추를 떼고 제목에 초점을 둔 채 API 로 연다. 닫으면 초점이 제목으로 돌아온다(옛 스크립트와 같다)
    ['여는 단추가 없으면 닫을 때 열 때 초점이 있던 요소로 돌아온다', async p => {
      await p.click('#ask [data-cherrie-close]');
      await p.waitForTimeout(400);
      await p.evaluate(() => {
        document.querySelector('.cherrie-chat-launcher').remove();
        const h = document.querySelector('.pv-page h1');
        h.tabIndex = -1; h.focus();
        if (window.CherrieHeadless) window.CherrieHeadless.get('ask').open(); else window.Cherrie.chatPanel.open('ask');
      });
      await p.waitForTimeout(200);
      await p.click('#ask [data-cherrie-close]');
    }, { wait: 400 }]
  ],
  Timer: [
    ['처음: 거꾸로 세기 01:10, 자동 시작한 타이머', () => {}, { shot: true }],
    ['시작', click('#pv-cd [data-timer-action="toggle"]'), { wait: 100 }],
    ['2초 흐름', advance(2000), { wait: 400 }],
    ['멈춤', click('#pv-cd [data-timer-action="toggle"]'), { wait: 100 }],
    ['멈춘 동안 시간이 흘러도 그대로', advance(5000), { wait: 400 }],
    ['계속', click('#pv-cd [data-timer-action="toggle"]'), { wait: 100 }],
    ['남은 59초: 경고 색(data-tone=warning)', advance(9000), { wait: 400, shot: true }],
    ['끝: data-tone=danger, 알림 칸, 다시 보내기 단추가 켜진다', advance(60000), { wait: 400, shot: true }],
    ['재설정', click('#pv-cd [data-timer-action="reset"]'), { wait: 100 }],
    ['다시 보내기: 다시 센다', click('#pv-resend'), { wait: 400 }]
  ]
});


/* data 묶음(7단계): Chart — 범례 켜고 끄기와 키보드로 값 훑기. 그림은 그리기(chart.js)가 그린다 */
export const listenChart = p => p.evaluate(() => {
  const log = t => { document.body.dataset.events = `${document.body.dataset.events || ''}${t};`; };
  document.addEventListener('cherrie-chart:series', e => log(`series:${e.target.id}:${e.detail.hidden.join('+')}`));
});
const legend = (id, n) => `#${id} .cherrie-chart__legend button:nth-child(${n})`;
Object.assign(SCENARIOS, {
  Chart: [
    ['처음: 모든 계열이 켜져 있다', listenChart, { shot: true }],
    ['범례 둘째 단추: 그 계열을 끈다', click(legend('pv-revenue', 2)), { wait: 100 }],
    ['셋째도 끄면 남은 하나는 막힌다', click(legend('pv-revenue', 3)), { wait: 100 }],
    // aria-disabled 단추는 Playwright 가 누를 수 없다고 보고 기다리므로 강제로 누른다
    ['마지막 하나는 끄지 않는다', p => p.click(legend('pv-revenue', 1), { force: true }), { wait: 100 }],
    ['Shift+누르기: 그 계열만 남긴다', p => p.click(legend('pv-revenue', 3), { modifiers: ['Shift'] }), { wait: 100 }],
    ['그것만 남은 계열을 Shift+누르면 모두 켠다', p => p.click(legend('pv-revenue', 3), { modifiers: ['Shift'], force: true }), { wait: 100 }],
    ['그림 칸에서 →: 첫 값과 알림', async p => { await p.focus('#pv-revenue .cherrie-chart__plot'); await p.keyboard.press('ArrowRight'); }, { wait: 100 }],
    ['End: 마지막 값', press('End'), { wait: 100 }],
    ['←: 하나 앞', press('ArrowLeft'), { wait: 100 }],
    ['Esc: 푼다', press('Escape'), { wait: 100 }],
    ['가리킨 값에서 →로 이어 간다', async p => { await p.hover('#pv-revenue [data-i="4"]'); await p.keyboard.press('ArrowRight'); }, { wait: 100 }],
    ['초점이 떠나면 푼다', async p => { await p.mouse.move(0, 0); await p.keyboard.press('Shift+Tab'); }, { wait: 100 }],
    ['선 차트: Home 은 첫 값', async p => { await p.focus('#pv-current .cherrie-chart__plot'); await p.keyboard.press('Home'); }, { wait: 100 }],
    // 선 차트(pv-current)는 선 끝에 계열 이름을 달아 범례를 숨긴다. 범례가 보이는 막대 차트로 본다
    ['꺼 둔 뒤 다시 그리면(update) 처음 상태', async p => {
      await p.click(legend('texture-chart', 2));
      await p.evaluate(() => window.Cherrie.chart.update('texture-chart', { title: '다시 그린 차트' }));
      await p.waitForTimeout(100);
      await p.click(legend('texture-chart', 1));
    }, { wait: 150 }]
  ]
});

/* data 묶음(7단계): Mermaid — 보기 탭, 확대·축소, 원문 복사. 그림은 그리기(mermaid.js)가 그린다 */
// 시험은 바깥 주소를 막는다. mermaid 라이브러리가 없으면 Armatura 가 직접 그리는 시퀀스 그림만 그려진다
const MMD = '[data-title="로그인 요청 순서"]';
Object.assign(SCENARIOS, {
  Mermaid: [
    ['처음: 그림이 그려진다', p => p.waitForFunction(sel => document.querySelector(sel).getAttribute('data-status') === 'drawn', MMD, { timeout: 15000 }), { wait: 300, shot: true }],
    ['확대 단추: 25% 커진다', click(`${MMD} button[aria-label="확대"]`), { wait: 100 }],
    ['그림 칸의 - 는 축소', async p => { await p.focus(`${MMD} .cherrie-mermaid__viewport`); await p.keyboard.press('-'); }, { wait: 100 }],
    ['0 은 맞추기', press('0'), { wait: 100 }],
    ['300% 에 닿으면 확대 단추가 막힌다', async p => { for (let i = 0; i < 12; i++) await p.keyboard.press('='); }, { wait: 100 }],
    ['원문 탭', click(`${MMD} [role="tab"]:nth-child(2)`), { wait: 100 }],
    ['탭 목록에서 ← 는 다이어그램(그 탭에 초점)', press('ArrowLeft'), { wait: 100 }],
    ['End 는 원문', press('End'), { wait: 100 }],
    ['클립보드를 못 쓰면 원문 탭에서 원문을 골라 두고 알린다', click(`${MMD} button[aria-label="원문 복사"]`), { wait: 1200,
      differs: { mermaids: '옛 스크립트는 복사하지 못했어도 check 아이콘을 띄웠다. 헤드리스는 성공할 때만 띄운다' } }],
    ['1.5초 뒤 알림이 걷힌다', () => {}, { wait: 1600 }],
    ['클립보드 권한을 주고 누르면 check 와 「원문을 복사했습니다.」, 복사한 글자는 원문', copyRead(`${MMD} button[aria-label="원문 복사"]`, 40), { wait: 50 }]
  ]
});

/* 7단계: DataTable — 정렬·검색·거르기·선택·펼침·쪽·행 키보드. 행은 그리기(datatable-draw.js)가 코어의 차례대로 놓는다 */
// 표의 공개 사건을 body 의 data-events 에 적는다(그리기용 view 는 옛 스크립트에 없는 내부 사건이라 적지 않는다)
export const listenTable = p => p.evaluate(() => {
  const log = t => { document.body.dataset.events = `${(document.body.dataset.events || '').slice(-600)}${t};`; };
  ['select', 'bulk', 'open', 'sort', 'search', 'page', 'filter'].forEach(n => document.addEventListener(`cherrie-datatable:${n}`, e => {
    const d = { ...e.detail };
    if (d.row) d.row = d.row.getAttribute('data-key');
    // 서버 모드 요청 사건의 id(응답 짝짓기 번호)는 헤드리스가 더한 칸이라 옛 스크립트에 없다. 짝짓기는 lateServerResponse 가 따로 본다
    delete d.id;
    log(`${e.target.id}:${n}:${JSON.stringify(d)}`);
  }));
});
const DT = '#dt-client';
const head = (id, col) => `${id} th[data-col="${col}"] .cherrie-table__sort`;
const rowSel = (id, key) => `${id} tr[data-key="${key}"]`;
const tick = (id, key) => `${rowSel(id, key)} label.cherrie-check`;
/** API 를 부른다. 헤드리스 쪽도 같은 전역 이름(Cherrie.datatable)을 그리기가 내놓는다 */
const api = (fn, ...args) => p => p.evaluate(([f, a]) => {
  const out = window.Cherrie.datatable[f](...a);
  if (out !== undefined) document.body.dataset.api = JSON.stringify(out);
}, [fn, args]);
const T = { wait: 120 };
Object.assign(SCENARIOS, {
  DataTable: [
    ['처음: 37명 가운데 1쪽 10행', listenTable, { shot: true }],
    ['이름 머리: 오름차순', click(head(DT, 'name')), T],
    ['한 번 더: 내림차순', click(head(DT, 'name')), T],
    ['세 번째: 정렬 해제', click(head(DT, 'name')), T],
    ['프로젝트(숫자) 오름차순', click(head(DT, 'projects')), T],
    ['마지막 접속(날짜) 내림차순은 빈 값이 뒤로', async p => { await p.click(head(DT, 'seen')); await p.click(head(DT, 'seen')); }, T],
    ['검색: 친 뒤 150ms 기다린다(바로는 그대로)', type(`${DT} input[data-dt="search"]`, '김'), { wait: 20 }],
    ['150ms 뒤 걸러진다', () => {}, { wait: 250 }],
    ['Enter 는 기다리지 않는다', async p => { await p.fill(`${DT} input[data-dt="search"]`, 'example'); await p.keyboard.press('Enter'); }, T],
    ['맞는 것이 없으면 빈 행과 「검색 지우기」', async p => { await p.fill(`${DT} input[data-dt="search"]`, '없는사람'); await p.keyboard.press('Enter'); }, { wait: 120, shot: true }],
    ['검색 지우기: 칸을 비우고 초점', click(`${DT} [data-dt="clear-search"]`), T],
    ['역할 거르기: 관리자', click(`${DT} [data-dt-filter][data-value="관리자"]`), T],
    ['편집자도 더한다', click(`${DT} [data-dt-filter][data-value="편집자"]`), T],
    ['관리자를 뺀다', click(`${DT} [data-dt-filter][data-value="관리자"]`), T],
    ['편집자도 빼면 전부', click(`${DT} [data-dt-filter][data-value="편집자"]`), T],
    ['행 고르기: 일괄 막대가 나온다', click(tick(DT, 'u1')), { wait: 120, shot: true }],
    ['둘째 행도: 전체 선택 칸은 일부', click(tick(DT, 'u2')), T],
    ['전체 선택: 이 쪽 모두', click(`${DT} thead label.cherrie-check`), T],
    ['다시 누르면 이 쪽 선택을 푼다', click(`${DT} thead label.cherrie-check`), T],
    ['두 행을 고르고 일괄 「내보내기」', async p => { await p.click(tick(DT, 'u15')); await p.click(tick(DT, 'u24')); await p.click(`${DT} [data-action="export"]`); }, T],
    ['API getSelection', api('getSelection', 'dt-client'), T],
    ['선택 해제 단추: 검색 칸으로 초점', click(`${DT} [data-dt="clear"]`), T],
    ['고른 행을 「삭제」하면 예시가 행을 다시 넣는다', async p => { await p.click(tick(DT, 'u5')); await p.click(`${DT} [data-action="remove"]`); }, { wait: 120, shot: true }],
    ['펼치기: 상세 행', click(`${rowSel(DT, 'u1')} .cherrie-table__expand`), T],
    ['다시 누르면 접는다', click(`${rowSel(DT, 'u1')} .cherrie-table__expand`), T],
    ['펼친 채 2쪽으로: 감싸개가 맨 위로', async p => {
      await p.click(`${rowSel(DT, 'u2')} .cherrie-table__expand`);
      await p.evaluate(() => { document.querySelector('#dt-client .cherrie-table-wrap').scrollTop = 200; });
      await p.click(`${DT} [data-pg="2"]`);
    }, T],
    ['다음 쪽', click(`${DT} [data-pg="next"]`), T],
    ['이전 쪽', click(`${DT} [data-pg="prev"]`), T],
    ['1쪽으로 돌아오면 펼친 행이 그대로', click(`${DT} [data-pg="1"]`), T],
    ['쪽당 20개', p => p.selectOption(`${DT} select[data-dt="size"]`, '20'), T],
    ['행 누르기: 연다', click(`${rowSel(DT, 'u7')} td[data-col="status"]`), T],
    ['행의 체크 칸 누르기는 열지 않는다', click(tick(DT, 'u8')), T],
    ['행 메뉴 단추도 열지 않는다', async p => { await p.click(`${rowSel(DT, 'u9')} [data-cherrie="menu"]`); await p.keyboard.press('Escape'); }, T],
    ['행에 초점을 두고 ↓', async p => { await p.focus(rowSel(DT, 'u7')); await p.keyboard.press('ArrowDown'); }, T],
    ['End·Home', async p => { await p.keyboard.press('End'); await p.keyboard.press('Home'); }, T],
    ['Shift+↓ 는 옮기지 않는다', press('Shift+ArrowDown'), T],
    ['Enter 는 연다', press('Enter'), T],
    ['고른 행이 있으면 도구 막대가 잠긴다(inert). 선택 해제', click(`${DT} [data-dt="clear"]`), T],
    ['열 메뉴: 역할 열을 숨긴다', async p => { await p.click(`${DT} [data-dt-columns]`); await p.click('#dt-cols [data-value="role"]'); }, T],
    ['숨긴 열은 검색하지 않는다', async p => { await p.keyboard.press('Escape'); await p.fill(`${DT} input[data-dt="search"]`, '보기 전용'); await p.keyboard.press('Enter'); }, T],
    ['역할 열을 다시 보인다', async p => { await p.fill(`${DT} input[data-dt="search"]`, ''); await p.keyboard.press('Enter'); await p.click(`${DT} [data-dt-columns]`); await p.click('#dt-cols [data-value="role"]'); await p.keyboard.press('Escape'); }, T],
    ['행 높이 「한 줄」: 보조 줄은 title 로', click(`${DT} [role="tab"][data-rows="single"]`), { wait: 150, shot: true }],
    ['「넉넉」', click(`${DT} [role="tab"][data-rows="comfortable"]`), T],
    ['API clearSelection·refresh', async p => { await api('clearSelection', 'dt-client')(p); await api('refresh', 'dt-client')(p); }, T],
    // 반대 검토: 행 안의 표시 부품(조작 요소가 아닌 시각 표시)을 눌러도 행이 열린다
    ['행 안의 시각 표시(Timestamp)를 눌러도 행을 연다', async p => {
      await p.evaluate(sel => {
        const td = document.querySelector(`${sel} tbody tr[data-key] td[data-col="status"]`);
        const t = document.createElement('time');
        t.id = 'dt-probe-time';
        t.className = 'cherrie-timestamp';
        t.setAttribute('data-cherrie', 'timestamp');
        t.setAttribute('datetime', '2026-01-01T00:00:00Z');
        t.textContent = '1월 1일';
        td.appendChild(t);
      }, DT);
      await p.click('#dt-probe-time');
    }, T],
    // 서버 모드: 표는 사건만 내고, 예시가 600ms 뒤 setLoading·setRows 로 결과를 넣는다
    ['서버: 첫 응답', () => {}, { wait: 800, shot: true }],
    ['서버: 이름 정렬은 사건만 내고 불러오는 중', click(head('#dt-server', 'name')), { wait: 60 }],
    ['서버: 응답', () => {}, { wait: 800 }],
    ['서버: 2쪽', click('#dt-server [data-pg="2"]'), { wait: 800 }],
    ['서버: 쪽당 10개', p => p.selectOption('#dt-server select[data-dt="size"]', '10'), { wait: 800 }],
    ['서버: 검색', async p => { await p.fill('#dt-server input[data-dt="search"]', '김'); await p.keyboard.press('Enter'); }, { wait: 800 }],
    ['서버: 행 고르기', click(tick('#dt-server', 'u1')), T],
    // 390px 틀: 열 수 있는 행 사이를 ↑↓ 로, 연 뒤에는 ↑↓ 가 연 행을 따라 바꾼다
    ['390px 틀: 처음', async p => { await p.setViewportSize({ width: 390, height: 900 }); await p.locator('#dt-narrow').scrollIntoViewIfNeeded(); }, { wait: 200, shot: true }],
    ['좁은 폭: 행에 초점을 두고 ↓', async p => { await p.focus(rowSel('#dt-narrow', 'u1')); await p.keyboard.press('ArrowDown'); }, T],
    ['Enter: 열고 setCurrent', press('Enter'), T],
    ['연 뒤 ↓ 는 다음 행을 연다', press('ArrowDown'), T],
    ['End', press('End'), T],
    ['API setCurrent(null): 따라가기를 멈춘다', async p => { await api('setCurrent', 'dt-narrow', null)(p); await p.focus(rowSel('#dt-narrow', 'u2')); await p.keyboard.press('ArrowDown'); }, T],
    // 390px 틀 안에서는 머리 줄이 숨는다(목록 모양). 단추를 직접 누른다
    ['이름 머리 정렬(단추를 만들어 단다)', p => p.evaluate(sel => document.querySelector(sel).click(), head('#dt-narrow', 'name')), { wait: 150, shot: true }],
    ['첫 행을 Enter 로 두 번 연다(같은 행 다시 열기)', async p => { await p.focus('#dt-narrow tbody > tr[data-key]:first-child'); await p.keyboard.press('Enter'); await p.keyboard.press('Enter'); }, T]
  ]
});

/* 7단계: DataTable 의 React 장면. 미리보기의 「390px 틀」 절 하나만 견준다(React 시범은 그 절을 앱이 그린다).
   앞쪽은 미리보기를 ?example 로 그 절만 남겨 연다 */
const DN = '#dt-narrow';
export const DATATABLE_NARROW_BEFORE = '/components/DataTable/preview.html?example=390px%20%ED%8B%80';
export const DATATABLE_NARROW = [
  // ?example 은 다른 절을 숨기기만 한다. 관찰이 그 절의 표·기록 칸까지 읽지 않게 숨은 절을 걷어낸다(React 쪽에는 숨은 절이 없다)
  ['처음: 6행씩 7쪽', async p => {
    await p.evaluate(() => document.querySelectorAll('.pv-stack > section, .pv-density').forEach(s => { if (getComputedStyle(s).display === 'none') s.remove(); }));
    await listenTable(p);
  }, { shot: true }],
  ['검색: 친 뒤 150ms 뒤에 거른다', type(`${DN} input[data-dt="search"]`, '김'), { wait: 250 }],
  ['맞는 것이 없으면 빈 행', async p => { await p.fill(`${DN} input[data-dt="search"]`, '없는사람'); await p.keyboard.press('Enter'); }, { wait: 120, shot: true }],
  ['검색 지우기', click(`${DN} [data-dt="clear-search"]`), T],
  ['이름 머리: 오름차순', p => p.evaluate(sel => document.querySelector(sel).click(), head(DN, 'name')), T],
  ['한 번 더: 내림차순', p => p.evaluate(sel => document.querySelector(sel).click(), head(DN, 'name')), T],
  // 좁은 폭에서는 쪽 번호 단추가 숨고 이전·다음과 「1 / 7」만 보인다. 번호 단추는 직접 누른다
  ['2쪽', p => p.evaluate(sel => document.querySelector(sel).click(), `${DN} [data-pg="2"]`), T],
  ['다음 쪽', click(`${DN} [data-pg="next"]`), T],
  ['행에 초점을 두고 ↓', async p => { await p.focus(`${DN} tbody > tr[data-key]:first-child`); await p.keyboard.press('ArrowDown'); }, T],
  ['Enter: 열고 setCurrent', press('Enter'), T],
  ['연 뒤 ↓ 는 다음 행을 연다', press('ArrowDown'), T],
  ['End·Home', async p => { await p.keyboard.press('End'); await p.keyboard.press('Home'); }, T],
  ['Shift+↓ 는 옮기지 않는다', press('Shift+ArrowDown'), T],
  ['API setCurrent(null): 따라가기를 멈춘다', async p => { await api('setCurrent', 'dt-narrow', null)(p); await p.keyboard.press('ArrowDown'); }, T],
  ['행 누르기: 연다', click(`${DN} tbody > tr[data-key]:nth-child(2) td[data-col="status"]`), T],
  ['마지막 쪽', p => p.evaluate(sel => document.querySelector(sel).click(), `${DN} [data-pg="7"]`), { wait: 120, shot: true }],
  ['정렬 해제', p => p.evaluate(sel => document.querySelector(sel).click(), head(DN, 'name')), T]
];

/* 7단계: DataTable 의 React 장면(넓힌 것). 미리보기의 「클라이언트 모드」·「서버 모드」 절을 앱이 그린 쪽과 견준다.
   걸음은 바닐라 장면(SCENARIOS.DataTable)의 것을 그대로 쓴다. 행 높이 탭 두 걸음만 뺀다: 아직 생성 React 부품(Tabs·SegmentedControl)이 없어
   React 시범이 옛 tabs.js 를 붙인 생 마크업으로 그리기만 한다(#107 이 base 에 들어오면 넣는다). 행 메뉴·열 메뉴는 생성 Menu 로 그리고 견준다 */
const stripOthers = async p => {
  await p.evaluate(() => document.querySelectorAll('.pv-stack > section, .pv-density').forEach(s => { if (getComputedStyle(s).display === 'none') s.remove(); }));
  await listenTable(p);
};
const REACT_SKIP = new Set(['행 높이 「한 줄」: 보조 줄은 title 로', '「넉넉」']);
const dtSteps = SCENARIOS.DataTable;
const dtAt = label => dtSteps.findIndex(s => s[0] === label);
export const DATATABLE_CLIENT_BEFORE = `/components/DataTable/preview.html?example=${encodeURIComponent('클라이언트 모드')}`;
export const DATATABLE_CLIENT = [
  ['처음: 37명 가운데 1쪽 10행', stripOthers, { shot: true }],
  ...dtSteps.slice(1, dtAt('서버: 첫 응답')).filter(s => !REACT_SKIP.has(s[0]))
];
export const DATATABLE_SERVER_BEFORE = `/components/DataTable/preview.html?example=${encodeURIComponent('서버 모드')}`;
// 서버 절의 첫 걸음: 가짜 서버(600ms)의 첫 응답이 온 뒤에 본다. 쪽을 여는 데 걸린 시간(수화 등)에 따라 불러오는 중·첫 응답 가운데 하나를 보면 경주가 된다
const firstResponse = async p => {
  await stripOthers(p);
  await p.waitForFunction(() => /^응답/.test((document.getElementById('dt-out-s') || { textContent: '' }).textContent), null, { timeout: 5000 });
};
export const DATATABLE_SERVER = [
  ['처음: 첫 응답을 받은 뒤', firstResponse, { shot: true }],
  ...dtSteps.slice(dtAt('서버: 첫 응답'), dtAt('390px 틀: 처음'))
];

/**
 * 서버 모드의 늦게 온 옛 응답(시험 쪽에서 직접 본다. 옛 스크립트는 응답 id 를 짝짓지 않아 견주기 장면에 넣을 수 없다).
 * 가짜 서버 지연(window.dtServerDelay)을 요청마다 바꿔 첫 검색의 응답이 둘째 검색의 응답보다 늦게 오게 한다.
 * 표는 마지막 요청(둘째 검색)의 행만 보이고 불러오는 중이 풀려 있어야 한다
 * @param {import('playwright').Page} p
 * @returns {Promise<{ rows: string[], busy: string | null, want: string, stale: string }>}
 */
export async function lateServerResponse(p) {
  const S = '#dt-server';
  await p.waitForFunction(() => /^응답/.test((document.getElementById('dt-out-s') || { textContent: '' }).textContent), null, { timeout: 5000 });
  const search = async (q, delay) => {
    await p.evaluate(d => { /** @type {any} */ (window).dtServerDelay = d; }, delay);
    await p.fill(`${S} input[data-dt="search"]`, q);
    await p.keyboard.press('Enter');
  };
  const stale = '김', want = '이';
  await search(stale, 900);
  await p.waitForTimeout(50);
  await search(want, 100);
  await p.waitForTimeout(1300);
  return p.evaluate(({ sel, stale, want }) => ({
    rows: [...document.querySelectorAll(`${sel} tbody tr[data-key] td[data-col="name"]`)].map(td => td.textContent.trim()),
    busy: document.querySelector(`${sel} tbody`).getAttribute('aria-busy'),
    want, stale
  }), { sel: S, stale, want });
}
