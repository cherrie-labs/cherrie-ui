// 시범 부품의 장면(걸음)과 견주기 도구. 헤드리스 바닐라 시험(test-browser.mjs)과 React 시험(tools/react/test-react.mjs)이 같이 쓴다.
// 걸음마다 본 것(초점, 열림, ARIA, 결과 글자)을 observe() 로 같은 꼴로 적어, 지금 미리보기와 견준다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { decodePNG } from '../capture/png.mjs';
import { compareImages } from '../capture/image-check.mjs';
import { inputScenarios, INPUT_CLASS_STRIP } from './input/registry.mjs';
import { legacyUrl } from './legacy.mjs';

// 페이지 안에서 지금 상태를 같은 꼴로 적는다. 상태 사전의 이름(data-closing, data-highlighted)으로 읽는다
export function observe() {
  const name = el => {
    if (!el || el === document.body) return 'body';
    // 글자 사이 공백은 뺀다(미리보기 HTML 의 줄바꿈과 JSX 처럼 공백 없이 쓴 마크업이 같게 읽힌다)
    const label = el.getAttribute('aria-label') || (el.textContent || '').replace(/\s+/g, '').slice(0, 24) || el.value || '';
    // 연결 층이 지은 id(cherrie- 로 시작: 바닐라는 차례 번호, React 는 useId)는 두 쪽이 다르게 지으므로 적지 않는다
    return `${el.tagName.toLowerCase()}${el.id && !el.id.startsWith('cherrie-') && el.getAttribute('role') !== 'option' ? `#${el.id}` : ''}${el.getAttribute('role') ? `[${el.getAttribute('role')}]` : ''}:${label}`;
  };
  const listbox = [...document.querySelectorAll('[role="listbox"]')].find(l => l.matches(':popover-open'));
  const active = document.activeElement;
  const ad = active && active.getAttribute('aria-activedescendant');
  return {
    active: name(active),
    activedescendant: ad ? name(document.getElementById(ad)) : null,
    dialogs: [...document.querySelectorAll('dialog')].filter(d => d.open).map(d => ({
      // 연결 층이 지은 id(cherrie- 로 시작: 옛 FilterBar 시트는 문서 차례 번호, 헤드리스는 코어 공용 번호)는 두 쪽이 다르게 지으므로 이름표로 적는다
      id: d.id && !d.id.startsWith('cherrie-') ? d.id : `(지은 id)${d.getAttribute('aria-label') || (d.getAttribute('aria-labelledby') && document.getElementById(d.getAttribute('aria-labelledby')) ? document.getElementById(d.getAttribute('aria-labelledby')).textContent.trim() : '')}`,
      closing: d.hasAttribute('data-closing'),
      under: d.getAttribute('data-under') === 'true' || d.hasAttribute('data-under'),
      level: d.getAttribute('data-level')
    })),
    back: [...document.querySelectorAll('.cherrie-drawer__back, [data-cherrie-part="back"]')].map(b => `${b.getAttribute('aria-label')}|${b.textContent.trim()}`),
    // 토스트 영역은 뺀다: 헤드리스는 영역을 popover="manual" 로 띄우고 옛 스크립트는 popover 가 아니다. 대신 float.toasts 가 토스트마다 보이는지 본다
    // 연결 층이 지은 id(cherrie- 로 시작)는 두 쪽이 다르게 지으므로 역할로 적는다(아래 expanded 와 같은 규칙)
    popovers: [...document.querySelectorAll(':popover-open')].filter(p => !p.matches('.cherrie-toast-region')).map(p => (p.id && !p.id.startsWith('cherrie-') ? p.id : '') || p.getAttribute('role') || 'popover'),
    // 연결 층이 지은 id(cherrie- 로 시작: 바닐라는 차례 번호, React 는 useId)는 두 쪽이 다르게 지으므로 이름표·글자로 적는다
    expanded: [...document.querySelectorAll('[aria-expanded]')].map(e => `${(e.id && !e.id.startsWith('cherrie-') ? e.id : '') || e.getAttribute('aria-label') || e.textContent.trim().slice(0, 8)}=${e.getAttribute('aria-expanded')}`),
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
      return `${(f.getAttribute('data-title') || '').replace('Armatura', 'Cherrie')}|${[...f.querySelectorAll('[role="tab"]')].map(t => `${t.getAttribute('aria-selected')}${t.tabIndex}`).join(',')}|${q('.cherrie-mermaid__zoom') ? q('.cherrie-mermaid__zoom').textContent : ''}|${q('button[aria-label="축소"]') && q('button[aria-label="축소"]').disabled ? 'out!' : ''}${q('button[aria-label="확대"]') && q('button[aria-label="확대"]').disabled ? 'in!' : ''}|${q('.cherrie-mermaid__status') ? q('.cherrie-mermaid__status').textContent : ''}|${icon ? icon.getAttribute('data-icon') : '-'}|${q('.cherrie-mermaid__source') ? q('.cherrie-mermaid__source').hidden : ''}`;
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
    }),
    // 넘침 목록: 줄에 둔 항목 / 상자에 둔 항목 / +N 단추(숨으면 -) / 펼침
    overflows: [...document.querySelectorAll('[data-cherrie="overflow-list"]')].map((r, i) => {
      const names = box => box ? [...box.querySelectorAll('.cherrie-overflow__item')].map(it => it.textContent.trim() || (it.querySelector('[aria-label]') || {}).getAttribute?.('aria-label') || '').join(',') : '';
      const more = r.querySelector('.cherrie-overflow__more'), panel = r.querySelector('.cherrie-overflow__panel');
      return `${r.id || i}|${names(r.querySelector('.cherrie-overflow__track'))}|${names(r.querySelector('.cherrie-overflow__panel-list')).split(',').sort().join(',')}|${more && !more.hidden ? `${more.textContent.trim()}:${more.getAttribute('aria-label')}:${more.getAttribute('aria-expanded')}` : '-'}|${panel && panel.matches(':popover-open') ? 'open' : ''}`;
    }),
    // 넘침 목록 상자 안 항목의 순서(위 overflows 는 상자 안을 집합으로 본다)
    overflowOrder: [...document.querySelectorAll('[data-cherrie="overflow-list"] .cherrie-overflow__panel-list')].map(l => [...l.querySelectorAll('.cherrie-overflow__item')].map(it => it.textContent.trim() || (it.querySelector('[aria-label]') || {}).getAttribute?.('aria-label') || '').join(',')),
    // 하단 시트: 높이 단계·패널을 내린 만큼(--_y)·끄는 중·본문 맨 위
    // 시트 이름: 작성자 id, 만든 시트(Select 의 바닥 시트)는 id 번호가 두 쪽에서 달라(SHEET_WHY) 제목 글자로 적는다
    sheets: [...document.querySelectorAll('[data-cherrie="bottom-sheet"]')].filter(d => d.open).map(d => {
      const panel = d.querySelector('.cherrie-bottom-sheet__panel'), body = d.querySelector('.cherrie-bottom-sheet__body');
      const title = d.getAttribute('aria-labelledby') && document.getElementById(d.getAttribute('aria-labelledby'));
      const label = (d.matches('.cherrie-select__sheet') || d.id.startsWith('cherrie-')) && title ? `title:${title.textContent.trim()}` : d.id;
      return `${label}|${d.getAttribute('data-snap')}|y=${panel ? panel.style.getPropertyValue('--_y') : ''}|${d.hasAttribute('data-dragging') ? 'dragging' : ''}|top=${body ? body.getAttribute('data-at-top') : ''}`;
    }),
    // 7단계 묶음 B(float): 떠 있는 층·알림. 미리보기의 정지 그림(inert·aria-hidden)은 빼고 움직이는 예만 본다
    float: (() => {
      const live = el => !el.closest('[inert], [aria-hidden="true"]');
      const shown = el => !el.hidden && !el.closest('[hidden]');
      return {
        tips: [...document.querySelectorAll('[role="tooltip"], .cherrie-tooltip')].filter(live).map(t => {
          const a = t.parentElement;
          const trigger = a && a.querySelector('button, a[href]');
          // 스크립트가 지은 id(옛 cherrie-tip-1·2·3…, 헤드리스는 36진 고유 번호)는 숫자를 보지 않고, 단추가 그 말풍선을 가리키는지만 본다
          const ids = trigger ? (trigger.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean) : [];
          const linked = !!t.id && ids.includes(t.id);
          const own = /^cherrie-tip-/.test(t.id) ? 'auto' : t.id;
          return `${own}|${linked ? 'linked' : `unlinked:${ids.join(' ')}`}|${a && a.hasAttribute('data-dismissed') ? 'dismissed' : ''}`;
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
        }),
        // 복사 단추가 있는 쪽의 숨은 낭독 칸에 남은 글과 role·aria-live(옛 스크립트는 문서에 하나, 헤드리스는 단추마다 하나라 빈 칸은 빼고 겹친 글은 한 번만 센다)
        copyLive: document.querySelector('[data-cherrie="copy"]') ? [...new Set([...document.querySelectorAll('[role="status"], [aria-live]')]
          .filter(e => e.classList.contains('cherrie-sr-only') || (e.style.clip === 'rect(0px, 0px, 0px, 0px)' && e.style.position === 'absolute'))
          .filter(e => e.textContent.trim()).map(e => `${e.getAttribute('role') || ''}|${e.getAttribute('aria-live') || ''}|${e.textContent.trim()}`))].sort() : []
      };
    })(),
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
    })(),
    // 입력 부품 묶음(0.2 7단계 input): 뿌리마다 칸 값·틀림·고름·지금·눌림·값 글자를 ARIA·브라우저 상태로 적는다(data-* 는 읽지 않는다)
    // 뿌리: 바닐라는 data-cherrie, React 쪽은 data-cherrie 가 없으므로 같은 이름의 뿌리 클래스(cherrie-<이름>)로도 찾는다
    inputs: (names => [...document.querySelectorAll(names.flatMap(n => [`[data-cherrie~="${n}"]`, `.cherrie-${n}`]).join(','))]
      .map(r => [r, names.find(n => r.matches(`.cherrie-${n}`))]))(
      ['calendar', 'date-input', 'date-range-input', 'datetime-input', 'time-input', 'number-input', 'otp-input', 'tag-input', 'slider', 'field-validate', 'form-layout', 'upload']).map(([r, byClass]) => {
      const q = s => [...r.querySelectorAll(s)];
      const text = e => (e.getAttribute('aria-label') || e.textContent || '').replace(/\s+/g, ' ').trim();
      return {
        id: r.id || r.getAttribute('data-cherrie') || byClass,
        // 이름 차례: name → aria-label → 작성자 id(만든 칸의 id 는 두 쪽이 다르게 짓는다) → type
        values: q('input, textarea, select').map(i => `${i.name || i.getAttribute('aria-label') || (i.id && !i.hasAttribute('data-cherrie-part') ? i.id : '') || i.type}=${i.type === 'checkbox' || i.type === 'radio' ? i.checked : i.value}${i.getAttribute('aria-invalid') === 'true' ? '!' : ''}${i.disabled ? '#dis' : ''}`),
        // 닫힌 popover 안(옛 시각 목록은 닫은 뒤에도 지난 열림의 고름을 남긴다)은 보이지 않으므로 세지 않는다
        selected: q('[aria-selected="true"]').filter(e => !e.closest('[popover]:not(:popover-open)')).map(text),
        current: q('[aria-current]:not([aria-current="false"])').map(e => `${e.getAttribute('aria-current')}:${text(e)}`),
        pressed: q('[aria-pressed="true"]').map(text),
        valuetext: q('[aria-valuetext], [aria-valuenow]').map(e => e.getAttribute('aria-valuetext') || e.getAttribute('aria-valuenow')),
        invalid: q('[aria-invalid="true"]').length,
        // 초점: 뿌리 안 조작 요소 가운데 몇째인가(헤드리스가 만든 칸은 id 가 있어 active 의 #id 가 옛과 다르다. 자리로 견준다). 단추는 글자와 꺼짐
        // 닫힌 대화상자 안(Select 의 바닥 시트)의 단추는 세지 않는다(아래 buttons 와 같은 까닭)
        focus: q('input:not([type=hidden]), textarea, select, button').filter(e => !e.closest('dialog:not([open])')).indexOf(document.activeElement),
        // 닫힌 대화상자 안(Select 의 바닥 시트)은 보이지 않으므로 세지 않는다
        buttons: q('button').filter(b => !b.closest('dialog:not([open])')).map(b => `${text(b)}${b.disabled ? '#dis' : ''}${b.hidden ? '#hid' : ''}`)
      };
    }),
    // 보이는 오류 문장(필드 묶음 어디에 붙든)
    fieldErrors: [...document.querySelectorAll('.cherrie-field__error')].filter(e => !e.hidden && e.offsetParent !== null).map(e => e.textContent.replace(/\s+/g, ' ').trim()),
    // 켜고 끄는 단추·라디오 단추(ToggleButton·ToggleGroup), 라디오 입력(Segmented), roving tabindex(Toolbar·ToggleGroup)
    pressed: [...document.querySelectorAll('[aria-pressed], button[role="radio"]')].map(b => `${name(b)}=${b.getAttribute('aria-pressed') || ''}${b.getAttribute('aria-checked') || ''}`),
    radios: [...document.querySelectorAll('input[type="radio"]')].filter(r => r.checked).map(r => `${r.name}=${r.value}`),
    tabstops: [...document.querySelectorAll('[role="toolbar"] [tabindex], [role="radiogroup"] button[tabindex], [role="group"] button[tabindex]')].map(b => `${name(b)}=${b.getAttribute('tabindex')}`),
    // 알약 자리는 SegmentedControl·Toolbar 쪽만 본다(다른 쪽의 미리보기 폭 조절 칸은 그 쪽 부품이 아니다. Vue 시범 쪽은 그것을 붙이지 않는다)
    segments: !/\/(SegmentedControl|Toolbar)\//.test(location.pathname) ? [] : [...document.querySelectorAll('[role="radiogroup"]:has(input[type="radio"])')].map(g => `${g.getAttribute('aria-label')}:${g.style.getPropertyValue('--_i')}|${g.hasAttribute('data-ready')}|${g.scrollLeft}`),
    hiddenGroups: [...document.querySelectorAll('[role="toolbar"] [hidden]:not(.cherrie-toolbar__more)')].length,
    moreItems: [...document.querySelectorAll('.cherrie-toolbar__more:not([hidden]) [role^="menuitem"]')].map(m => `${m.textContent.trim()}${m.getAttribute('aria-checked') ? `=${m.getAttribute('aria-checked')}` : ''}${m.disabled ? '+dis' : ''}`),
    // 목록·나무(List·RowList·TreeList): 결과 줄, 고름(대화상자 안의 목록 상자는 그 부품의 칸이 본다)·체크, Tab 진입점(listTabstops), 숨은 묶음(treeGroups)
    results: [...document.querySelectorAll('.pv-result')].map(o => o.textContent.trim()),
    // 고른 항목: 닫힌 popover 안(옛 시각 목록은 닫힌 뒤에도 고름을 남긴다)은 세지 않고, 지어 붙인 id(cherrie-…)는 쪽마다 달라 값·열쇠·글자로 적는다
    picked: [...document.querySelectorAll('[role="listbox"]:not([popover]) [role="option"][aria-selected="true"], [role="treeitem"][aria-selected="true"], [role="button"][aria-selected="true"]')].filter(e => !e.closest('dialog') && !e.closest('[popover]:not(:popover-open)')).map(e => (e.id && !e.id.startsWith('cherrie-') ? e.id : '') || e.getAttribute('data-value') || e.getAttribute('data-key') || e.textContent.trim()),
    treeChecked: [...document.querySelectorAll('[role="treeitem"][aria-checked]')].map(e => `${e.id}=${e.getAttribute('aria-checked')}`),
    listTabstops: [...document.querySelectorAll('[role="listbox"]:not([popover]) [role="option"], [role="treeitem"]')].filter(e => e.getAttribute('tabindex') === '0').map(e => e.id || e.getAttribute('data-value')),
    treeGroups: [...document.querySelectorAll('[role="tree"] [role="group"]')].map(g => g.hidden),
    // 디자인 클래스의 자국: cherrie- 클래스를 단 요소마다 「태그.클래스들」(문서 순서). 헤드리스+디자인 묶음이 단 클래스가
    // 옛 스크립트가 단 것과 같아야 한다. 대응표로 설명 못 하는 클래스가 남거나 빠지면 여기서 갈린다(동작 견주기가 동어반복이 되지 않게)
    // 보이는 요소만 센다(옛 목록 상자는 닫혀도 옵션을 남기고 헤드리스는 비운다 — 보이지 않는 내용은 견주지 않는다).
    // 코어가 style 로 숨긴 알림 칸(VISUALLY_HIDDEN)은 옛 .cherrie-sr-only 와 같은 것으로 적는다
    classes: [...document.querySelectorAll('body *')].filter(el => el.checkVisibility()).map(el => {
      const own = [...el.classList].filter(c => c.startsWith('cherrie-'));
      if (!own.length && el.style && el.style.clip === 'rect(0px, 0px, 0px, 0px)' && el.style.position === 'absolute') own.push('cherrie-sr-only');
      return own.length ? `${el.localName}.${own.sort().join('.')}` : null;
    }).filter(Boolean),
    // FilterBar: 바마다 자식 차례(묶음은 이름표, 「필터 N」 단추는 글자·눌림), 시트 몸으로 옮겨 간 묶음과 그 안의 칸 값.
    // 「필터 N」 단추가 가리키는 시트(aria-controls)와 바의 data-sheet 가 같은지도 본다(id 값은 두 쪽이 다르게 짓는다)
    filterBars: [...document.querySelectorAll('.cherrie-filter-bar')].filter(b => b.hasAttribute('data-sheet') || b.querySelector(':scope > [data-narrow], :scope > [data-cherrie-holder] > [data-narrow]')).map(b => {
      const toggle = b.querySelector(':scope > .cherrie-filter-bar__sheet-toggle');
      // React·Vue 는 옮길 수 있는 묶음을 그릇(data-cherrie-holder, display: contents)에 그리고 제자리 표시(data-cherrie-anchor, 숨김)를 둔다.
      // 화면에 차지하는 자리가 없는 연결 층 구조라 건너 본다
      const flat = el => [...el.children].flatMap(c => (c.hasAttribute('data-cherrie-anchor') ? [] : c.hasAttribute('data-cherrie-holder') ? [...c.children] : [c]));
      const sheet = b.getAttribute('data-sheet') ? document.getElementById(b.getAttribute('data-sheet')) : null;
      const kid = c => (c === toggle ? `[${c.textContent.trim()}|${c.getAttribute('aria-pressed')}|${c.getAttribute('aria-haspopup')}]` : c.getAttribute('aria-label') || c.className.split(' ').filter(x => x.startsWith('cherrie-filter-bar__'))[0] || c.localName);
      const vals = g => [...g.querySelectorAll('select, input')].map(i => (i.type === 'checkbox' || i.type === 'radio' ? `${i.checked}` : i.value)).join(',');
      return {
        kids: flat(b).map(kid),
        linked: toggle ? toggle.getAttribute('aria-controls') === b.getAttribute('data-sheet') : null,
        sheet: sheet ? { open: sheet.open, body: [...sheet.querySelectorAll('.cherrie-bottom-sheet__body')].flatMap(flat).map(g => `${g.getAttribute('aria-label')}:${vals(g)}`) } : null,
        values: [...b.querySelectorAll('.cherrie-filter-bar__group')].map(vals).join('|')
      };
    }),
    // MultiSelect: 태그(넘친 태그 표시), +N, 숨은 칸, 자리 글자, 지우기 단추
    multi: [...document.querySelectorAll('[data-cherrie="multi-select"]')].map(r => {
      const input = r.querySelector('input:not([type=hidden])');
      const tags = [...r.querySelectorAll('.cherrie-multi-select__tag')].map(t => `${t.textContent.trim()}${t.hasAttribute('data-extra') ? '+extra' : ''}`);
      const more = r.querySelector('.cherrie-multi-select__more');
      const clear = r.querySelector('button[aria-label="모두 지우기"]');
      return `${r.id}:${tags.join(',')}|more=${more && !more.hidden ? `${more.textContent}/${more.getAttribute('aria-label')}` : '-'}|${[...r.querySelectorAll('input[type=hidden]')].map(h => `${h.name}=${h.value}`).join(',')}|ph=${input ? input.getAttribute('placeholder') || '' : ''}|clear=${clear ? !clear.hidden : null}`;
    }),
    // Select: 원본 select 의 값과 트리거 글자(자리 글자 표시), 꺼짐
    selects: [...document.querySelectorAll('select.cherrie-select')].map(sel => {
      const t = document.getElementById(`${sel.id}-trigger`);
      return `${sel.id}=${sel.value}|${t ? `${t.textContent.trim()}${t.querySelector('[data-placeholder]') ? '+ph' : ''}${t.disabled ? '+dis' : ''}|${t.getAttribute('aria-labelledby') ? 'named' : '-'}` : '-'}`;
    }),
    // 열린 대화상자 안 입력 칸의 자리 글(CommandPalette 의 단계 안 「… 안에서 검색」과 맨 위로 돌아온 처음 값)
    // 연결 층이 지은 시트 id(cherrie- 로 시작)는 두 쪽이 다르게 지으므로 적지 않는다(위 dialogs 와 같은 규칙)
    dialogHints: [...document.querySelectorAll('dialog[open] input[placeholder]')].map(i => `${i.closest('dialog').id.startsWith('cherrie-') ? '(지은 id)' : i.closest('dialog').id}:${i.placeholder}`)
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
/** 쪽 → 손가락 화면으로 열었나(isMobile) */
const MOBILE = new WeakMap();

async function open(url, { width = 1200, height = 900, ready = null, touch = false, clock = null } = {}) {
  // touch: 손가락 화면(pointer: coarse)으로 연다
  const page = await browser.newPage({ viewport: { width, height }, ...(touch ? { hasTouch: true, isMobile: true } : {}) });
  // 캡처 전 다시 래스터(기기 화소 비율 바꾸기)가 연 모양(isMobile)을 그대로 되돌리게 적어 둔다
  MOBILE.set(page, touch);
  page.setDefaultTimeout(2500);
  // 시계 멈추기(CLOCKS): Date.now 만 고정하고 타이머는 그대로 돈다
  if (clock) await page.clock.setFixedTime(new Date(clock));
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
const waitAnimations = page => page.waitForFunction(() => document.getAnimations().every(a => a.playState !== 'running'), null, { timeout: 3000 }).catch(() => {});

/**
 * 장면 하나를 두 쪽에서 돌려 걸음마다 견준다. 기본은 얼린 기준의 미리보기(옛 행동) ↔ 헤드리스 시범 쪽
 * @param {{ after?: string, ready?: string, width?: number, height?: number, theme?: string, tag?: string }} [o]
 */
async function compare(component, scenario, o = {}) {
  const withTheme = url => (o.theme ? `${url}${url.includes('?') ? '&' : '?'}theme=${o.theme}` : url);
  const urls = PAGES[component] || {};
  // 쪽 표(PAGES)가 보기(폭·높이·손가락 화면)를 주기도 한다
  const view = { width: o.width || urls.width || 1200, height: o.height || urls.height || 900, touch: !!(o.touch || urls.touch) };
  const clock = o.clock || CLOCKS[component] || null;
  // 옛 쪽은 작업 트리가 아니라 얼린 기준(legacy.mjs)에서 연다. 주소는 저장소 뿌리 기준으로 적고 여기서 한 번 옮긴다
  const before = await open(legacyUrl(withTheme(o.before || urls.before || `/components/${component}/preview.html`)), { ...view, clock });
  const after = await open(withTheme(o.after || urls.after || `/components/${component}/headless.html`), { ...view, ready: o.ready || null, clock });
  const diffs = [];
  const intended = [];
  const shots = [];
  const seen = { before: new Set(), after: new Set() };
  // classStrip: 자국에서 떼고 보는 클래스(옛 스크립트는 클래스, 헤드리스는 속성으로 다는 움직임 표시 등). 쪽 표(PAGES)나 o 로 준다
  const stripped = new Set([...(urls.classStrip || []), ...(o.classStrip || [])]);
  const strip = c => (stripped.size ? c.split('.').filter((t, i) => i === 0 || !stripped.has(t)).join('.') : c);
  let step = 0;
  for (const [label, act, opts = {}] of scenario) {
    step++;
    const failures = [];
    for (const side of [before, after]) {
      try { await act(side.page); } catch (e) { failures.push(`${side === before ? '옛' : '새'}: ${String(e.message).split('\n')[0]}`); }
      await settle(side.page);
      if (opts.wait) await side.page.waitForTimeout(opts.wait);
    }
    // gone: 관찰 전에 두 쪽 모두에서 사라져야 하는 요소(나가는 움직임이 끝나면 지우는 것). 시간만 기다리면 쪽의 타이머가 밀릴 때
    // (부하가 큰 CI) 옛 쪽의 정리가 관찰보다 늦어 흔들린다. 3초 안에 안 사라지면 그대로 관찰해 차이로 드러낸다
    if (opts.gone) await Promise.all([before, after].map(side => side.page.waitForFunction(sel => !document.querySelector(sel), opts.gone, { timeout: 3000 }).catch(() => {})));
    const [a, b] = await Promise.all([before.page.evaluate(observe), after.page.evaluate(observe)]);
    // 클래스 자국은 걸음마다 견주지 않고 장면 전체에서 본 종류를 모아 끝에 견준다(닫히는 움직임 동안 보이는 때가 쪽마다 조금 다르다)
    a.classes.forEach(c => seen.before.add(strip(c))); b.classes.forEach(c => seen.after.add(strip(c)));
    delete a.classes; delete b.classes;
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
      await Promise.all([waitAnimations(before.page), waitAnimations(after.page)]);
      // 쪽 전체를 한 번 다시 그린 뒤 찍는다. 부분 다시 그리기만 거친 초점 고리 모서리는 같은 쪽끼리 찍어도
      // 안티에일리어싱이 달라진다(말풍선 장면에서 옛 미리보기끼리 견줘도 24화소가 오락가락했다)
      await Promise.all([before.page, after.page].map(pg => pg.evaluate(() => new Promise(r => {
        const b = document.body; b.style.opacity = '0.99'; void b.offsetHeight;
        requestAnimationFrame(() => { b.style.opacity = ''; requestAnimationFrame(() => requestAnimationFrame(r)); });
      }))));
      await Promise.all([settle(before.page), settle(after.page)]);
      // 찍기 전에 쪽 전체를 다시 래스터한다(기기 화소 비율을 잠깐 2로 바꿨다 되돌림). 앞 캡처가 굳힌 래스터 조각은
      // 행이 밀렸다 돌아올 때 일부만 다시 그려져 획 가장자리가 1~3 단계 흔들린다(TreeList 체크 표시에서 확인: 첫 캡처·펼침·접힘이
      // 함께 있을 때만 나고 다시 래스터하면 0). 지금 DOM 을 처음부터 그리므로 실제 차이(폴더 아이콘 모양 등)는 그대로 잡힌다
      for (const pg of [before.page, after.page]) {
        const cdp = await pg.context().newCDPSession(pg);
        const v = pg.viewportSize();
        for (const deviceScaleFactor of [2, 1]) {
          await cdp.send('Emulation.setDeviceMetricsOverride', { width: v.width, height: v.height, deviceScaleFactor, mobile: !!MOBILE.get(pg) });
          await settle(pg);
        }
        await cdp.detach();
      }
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
  // 장면 전체에서 본 디자인 클래스 자국이 같아야 한다. 대응표로 설명 못 하는 클래스가 새 쪽에 남거나, 대응표에서 빠져 새 쪽에 없으면 실패다
  // 쪽 표(PAGES)의 tagSwap: { 새 자국: [옛 자국, 까닭] } — 클래스가 같은 요소의 태그만 다를 때(구문상 그 자리에 둘 수 없는 태그). 클래스는 그대로 견주고 태그만 넘긴다
  Object.entries(urls.tagSwap || {}).forEach(([now, [old, why]]) => {
    if (now.slice(now.indexOf('.')) !== old.slice(old.indexOf('.'))) throw new Error(`tagSwap 은 태그만 바꿀 수 있다: ${now} ↔ ${old}`);
    if (seen.after.has(now) && seen.before.has(old) && !seen.after.has(old) && !seen.before.has(now)) {
      seen.after.delete(now); seen.after.add(old);
      intended.push({ step: '끝', label: '디자인 클래스 자국', key: 'classes', why: `${old} → ${now}: ${why}` });
    }
  });
  // o.classIgnore: { 자국: 까닭 } — 쪽 구성이 달라 생기는 차이(Vue 증명 쪽에는 정적 「열린 모양」 예가 없다). 쪽 표(PAGES)의 classIgnore 도 같다
  Object.entries({ ...(urls.classIgnore || {}), ...(o.classIgnore || {}) }).forEach(([c, why]) => {
    if (seen.before.has(c) !== seen.after.has(c)) intended.push({ step: '끝', label: '디자인 클래스 자국', key: 'classes', why: `${c}: ${why}` });
    seen.before.delete(c); seen.after.delete(c);
  });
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
// 바닥 시트의 id: 옛 스크립트는 문서 전체 번호를 붙이고(sel-a-sheet-7), 헤드리스는 원본 id 에서 짓는다(sel-a-sheet). 떼면 시트도 지우므로 다시 그려도 겹치지 않는다
const SHEET_WHY = '시트 id 번호: 옛 스크립트는 문서 전체 번호를 붙이고(sel-a-sheet-7) 헤드리스는 원본 id 에서 짓는다(sel-a-sheet). 떼면 시트도 지우므로 다시 그려도 id 가 겹치지 않는다';
const SHEET_ID = { active: SHEET_WHY, dialogs: SHEET_WHY };
/** Toolbar 더보기 메뉴의 id 번호: 옛 스크립트는 막대마다 번호를 세고(cherrie-toolbar-menu-1), 헤드리스는 코어 공용 번호로 짓는다 */
const MENU_ID = { popovers: '더보기 메뉴 id 의 번호만 다르다(옛 cherrie-toolbar-menu-1, 새 코어 공용 번호). 열린 메뉴는 같다' };

/** 미리보기가 아닌 쪽에서 견주는 장면: 경계 장면 쪽(tools/headless/edge.html)의 옛 행동 스크립트판과 헤드리스판 */
/**
 * 스크롤 칸을 top 으로 옮기고, 그 자리에 닿은 scroll 이벤트가 난 뒤(다음 그리기까지)를 기다린다.
 * 대화 목록은 scroll-behavior: smooth 라 scrollTop 을 바꿔도 여러 그리기에 걸쳐 움직인다. 시간만 기다리면 바쁜 CI 에서
 * 아직 바닥 48px 안에 있을 때 다음 걸음이 시작돼, 그 쪽은 「바닥을 보고 있다」고 옳게 판단하고 새 메시지를 따라간다.
 * 부품의 scroll 듣개가 먼저 달려 있으니, 여기서 단 듣개가 불리면 부품도 그 이벤트를 받았다. 3초 안에 못 닿으면 실패한다
 */
export const scrollAndSettle = (p, sel, top) => p.evaluate(([s, t]) => new Promise((done, fail) => {
  const el = document.querySelector(s);
  if (Math.abs(el.scrollTop - t) < 1) { done(); return; }
  const timer = setTimeout(() => { el.removeEventListener('scroll', on); fail(new Error(`${s} 가 ${t} 에 닿지 않았다(${el.scrollTop})`)); }, 3000);
  function on() {
    if (Math.abs(el.scrollTop - t) >= 1) return;
    el.removeEventListener('scroll', on); clearTimeout(timer);
    requestAnimationFrame(() => done());
  }
  el.addEventListener('scroll', on);
  el.scrollTop = t;
}), [sel, top]);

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
// Select 의 바닥 시트: 같은 미리보기를 좁은 손가락 화면(390px, pointer coarse)으로 연다
PAGES.SelectSheet = { before: '/components/Select/preview.html', after: '/components/Select/headless.html', width: 390, height: 844, touch: true };
// 코드로 바꾼 원본 select 값을 트리거가 따른다(옛 README 약속). 바닐라만(React 는 원본을 부모가 쥔다)
PAGES.SelectProgrammatic = { before: '/components/Select/preview.html', after: '/components/Select/headless.html' };
// 시트 꼴 대화상자 안의 Select(390px 손가락 화면). 바닐라만(React 쪽은 마크업을 붙여 넣어 만들 수 없다)
PAGES.SelectInSheet = PAGES.SelectSheet;
// 입력 부품 묶음(0.2 7단계 input): 클래스 자국에서 떼고 보는 클래스(input/registry.mjs)
for (const [n, list] of Object.entries(INPUT_CLASS_STRIP)) PAGES[n] = { ...(PAGES[n] || {}), classStrip: list };

// FilterBar: 390px 폭(바가 좁은 배치라 「필터 N」 단추가 보인다)
PAGES.FilterBar = { before: '/components/FilterBar/preview.html', after: '/components/FilterBar/headless.html', width: 390, height: 844 };

/** FilterBar 「주문 도구」 바에 접는 묶음 하나를 더 붙인다. 옛 스크립트는 붙을 때의 묶음만 알므로, 바를 문서에서 뺀 뒤(detachOrderBar, 한 틱 뒤)
    묶음을 더해 다시 넣어 두 쪽 모두 처음부터 붙인다: 선택 상자·체크 칸·슬라이더·MultiSelect(기본값과 다르게 바꾼 수를 센다). React 쪽은 window.pvAddFilterControls */
function detachOrderBar() {
  // 바를 빼면 그 안의 초점이 body 로 떨어진다. React 쪽(빼지 않는다)도 같게 초점을 먼저 놓는다
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  if (window.pvAddFilterControls) return;
  const bar = document.querySelector('[aria-label="주문 도구"]');
  window.pvDetached = { bar, parent: bar.parentNode, next: bar.nextSibling };
  bar.remove();
}
function addFilterControls() {
  if (window.pvAddFilterControls) { window.pvAddFilterControls(); return; }
  const { bar, parent, next } = window.pvDetached;
  const actions = bar.querySelector(':scope > .cherrie-filter-bar__actions');
  actions.insertAdjacentHTML('beforebegin', '<div class="cherrie-filter-bar__group" role="group" aria-label="조건" data-narrow="sheet">'
    + '<span class="cherrie-filter-bar__label">조건</span>'
    + '<select aria-label="창고"><option selected>전체 창고</option><option>서울</option><option>부산</option></select>'
    + '<label class="cherrie-checkbox"><input type="checkbox" aria-label="재고 있음만"> 재고 있음만</label>'
    + '<input type="range" min="0" max="100" value="50" aria-label="최소 금액">'
    + '<div class="cherrie-multi-select" data-cherrie="multi-select" id="fb-ms-root"><div class="cherrie-multi-select__control"><div class="cherrie-multi-select__tags">'
    + '<input class="cherrie-multi-select__input" id="fb-ms" type="text" placeholder="택배사" aria-label="택배사"></div></div>'
    + '<select class="cherrie-multi-select__source" hidden multiple><option value="c0">한진</option><option value="c1">우체국</option><option value="c2">로젠</option></select></div>'
    + '</div>');
  parent.insertBefore(bar, next);
}

/** 슬라이더 값을 사용자가 옮긴 것처럼 바꾼다(input·change) */
const slide = (sel, v) => p => p.evaluate(([s, val]) => {
  const r = document.querySelector(s);
  r.value = val;
  r.dispatchEvent(new Event('input', { bubbles: true }));
  r.dispatchEvent(new Event('change', { bubbles: true }));
}, [sel, v]);

/** 시트 꼴 대화상자(cherrie-overlay--sheet + data-sheet-form) 안에 Select 하나를 붙인다 */
function addSheetDialog() {
  document.body.insertAdjacentHTML('beforeend', '<button type="button" id="sh-open" data-cherrie-open="sh-dlg">시트 대화상자</button>'
    + '<dialog class="cherrie-overlay cherrie-overlay--sheet" id="sh-dlg" data-cherrie="dialog" data-sheet-form aria-labelledby="sh-t">'
    + '<div class="cherrie-dialog"><div class="cherrie-dialog__head"><h2 class="cherrie-dialog__title" id="sh-t">일정</h2></div>'
    + '<div class="cherrie-dialog__body"><label class="cherrie-label" for="sh-sel">반복</label>'
    + '<div class="cherrie-select-wrap"' + (window.CherrieHeadless ? ' data-cherrie="select"' : '') + '><select class="cherrie-select" id="sh-sel"><option>안 함</option><option>매일</option><option>매주</option></select></div>'
    + '</div></div></dialog>');
}

// CommandPalette: 같은 쪽에 팔레트를 하나 더 붙인다(한 번에 하나만 열림을 보려고). React 시범 쪽은 window.pvAddPalette 로 같은 마크업을 그린다
function addSecondPalette() {
  if (window.pvAddPalette) { window.pvAddPalette(); return; }
  document.body.insertAdjacentHTML('beforeend', '<button type="button" data-cherrie-open="command-palette-2">두 번째 팔레트</button>'
    + '<dialog class="cherrie-command-palette" id="command-palette-2" data-cherrie="command-palette" data-shortcut="off" aria-label="두 번째 팔레트">'
    + '<div class="cherrie-command-palette__panel" data-cherrie-part="panel"><div class="cherrie-command-palette__search">'
    + '<span class="cherrie-command-palette__crumb" data-cherrie-part="crumb" hidden></span>'
    + '<input class="cherrie-command-palette__input" type="text" placeholder="두 번째 팔레트 검색" aria-label="두 번째 팔레트 검색"></div>'
    + '<div class="cherrie-command-palette__list" data-cherrie-part="list"></div>'
    + '<div class="cherrie-command-palette__empty cherrie-empty" data-cherrie-part="empty" hidden></div></div></dialog>');
}

// 복사 단추의 의도한 캡처 차이: 헤드리스 말풍선은 처음부터 popover 라 자리를 차지하지 않는다. 옛 스크립트는 처음 복사할 때 popover 를 달아,
// 그 전에는 빈 말풍선이 단추 옆에 2px 를 남겼다(아직 누르지 않은 단추가 있는 표 칸이 2px 넓다)

// 넘침 목록 상자의 id: 옛 스크립트는 cherrie-overflow-panel-<순번>, 헤드리스는 idFor 로 짓는다(번호가 다르다)
// 넘침 목록 상자 안 순서: 옛 스크립트는 접힌 항목을 상자 끝에 붙여, 몇 번에 걸쳐 접히면 원본 순서가 깨진다(390px 에서 「…번역,접근성 검토,문서 작성」).
// 헤드리스는 원본 순서를 지킨다(옛 결함을 고침). 개수·어느 항목이 상자에 있는지는 overflows 가 그대로 견준다
const OVERFLOW_ORDER = '상자 안 순서: 옛 스크립트는 접힌 항목을 상자 끝에 붙여 여러 번 접히면 원본 순서가 깨진다. 헤드리스는 원본 순서를 지킨다(옛 결함을 고침)';
const OVERFLOW_PANEL_ID = '상자 id 의 번호는 헤드리스가 idFor 로 짓는다(옛 스크립트의 순번과 다르다). 초점은 둘 다 상자 자체다';

// 바닐라 전용 장면이 쓰는 쪽(같은 부품의 미리보기 ↔ 헤드리스 시범 쪽)
PAGES.ToastModal = { before: '/components/Toast/preview.html', after: '/components/Toast/headless.html' };
PAGES.SheetFixed = { before: '/components/BottomSheet/preview.html', after: '/components/BottomSheet/headless.html' };
PAGES.CopyEdge = { before: '/components/CopyButton/preview.html', after: '/components/CopyButton/headless.html' };
// 낭독 칸: 옛 스크립트는 body 끝에 div 하나를 두고, 헤드리스는 단추 옆(단추가 든 span.cherrie-copy-text 안)에 만든다. span 안이라 div 를 둘 수 없다
PAGES.CopyButton = { tagSwap: { 'span.cherrie-sr-only': ['div.cherrie-sr-only', '낭독 칸이 단추 옆 글줄 안에 생겨 span 이다(옛 스크립트는 body 끝의 div). 보이지 않는 칸이고 글·role 은 같다'] } };
PAGES.CopyEdge.tagSwap = PAGES.CopyButton.tagSwap;
// 넘침 목록의 측정 상자: 헤드리스가 「+N」 자리를 「+전체 개수」 폭으로 재려고 뿌리 끝에 둔 화면 밖 상자(aria-hidden·inert). 옛 스크립트에는 없다
// 쪽당 개수 고르기: 옛 select.js 는 원본의 크기 클래스(--sm)를 트리거에 옮겨 달았다. 헤드리스 Select 는 트리거에 달지 않고 디자인 CSS(:has)로 크기를 따른다(Select 이관의 결정)
{
  const why = '헤드리스 Select 트리거는 크기 클래스를 옮겨 달지 않고 .cherrie-select-wrap:has(> select.cherrie-select--sm) 로 같은 높이·글자 크기를 받는다';
  PAGES.DataTable = { ...(PAGES.DataTable || {}), classIgnore: { 'button.cherrie-select.cherrie-select--sm.cherrie-select__trigger': why, 'button.cherrie-select.cherrie-select__trigger': why } };
}
PAGES.OverflowList = { classIgnore: { 'div.cherrie-overflow__measure': '「+N」 자리를 「+전체 개수」 폭으로 재는 화면 밖 측정 상자(aria-hidden·inert). 옛 스크립트는 보이는 단추를 쟀다' } };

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
  MultiSelect: [
    ['칸을 누르면 열린다(고른 옵션에 체크)', click('#ms-skill'), { shot: true }],
    ['↓ 는 첫 행', press('ArrowDown')],
    ['Enter 는 고른 옵션을 푼다(강조는 그 자리)', press('Enter')],
    ['「ja」를 치면 걸러지고 첫 행 강조', p => p.keyboard.type('ja'), { shot: true }],
    ['Enter 로 고르면 칸이 비고 태그가 는다', press('Enter')],
    ['빈 칸에서 Backspace 는 마지막 태그를 지운다', press('Backspace')],
    ['Esc 로 닫기', press('Escape')],
    ['다시 누르고 옵션을 마우스로 고르기', async p => { await p.click('#ms-skill'); await p.click('#ms-skill-root [role="option"]:nth-child(5)'); }],
    ['마우스로 행 위를 지나면 강조', p => p.hover('#ms-skill-root [role="option"]:nth-child(3)')],
    ['태그의 지우기 단추', p => p.click('#ms-skill-root button[aria-label="Python 지우기"]')],
    ['바깥을 누르면 닫히고 넘친 태그는 +N 으로', p => p.mouse.click(1100, 850), { shot: true }],
    ['최대 개수: 셋을 고르면 나머지가 꺼진다', async p => { await p.focus('#ms-team'); for (let i = 0; i < 3; i++) { await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); } await p.keyboard.press('ArrowDown'); }, { shot: true }],
    ['모두 지우기 단추', p => p.click('#ms-team-root button[aria-label="모두 지우기"]')],
    ['▾ 단추로 닫기', p => p.click('#ms-team-root button[aria-label="목록 열기"]')],
    ['▾ 다시 누르면 열림', p => p.click('#ms-team-root button[aria-label="목록 열기"]')],
    ['결과가 없으면 상태 행(좁은 화면에서 가리지 않게 앞 목록을 Esc 로 닫고)', async p => { await p.keyboard.press('Escape'); await p.click('#ms-err'); await p.keyboard.type('zz'); }],
    ['Tab 은 닫고 글자를 비운다', press('Tab')],
    ['꺼진 칸은 열리지 않는다', p => p.click('#ms-dis', { force: true })],
    ['읽기 전용 칸은 열리지 않는다', async p => { await p.click('#ms-ro'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Backspace'); }],
    ['틀 빈 곳을 누르면 입력 칸에 초점', p => p.click('#ms-err-root .cherrie-multi-select__control', { position: { x: 300, y: 10 } })]
  ],
  Select: [
    ['처음: 열린 목록 견본(묶음·꺼진 항목·고른 표시)', () => {}, { shot: true }],
    ['트리거를 누르면 고른 항목을 강조해 열린다(앞 목록은 닫힌다)', click('#sel-a-trigger'), { shot: true }],
    ['↓', press('ArrowDown')],
    ['↓ 끝에서 멈춘다', press('ArrowDown')],
    ['Home', press('Home')],
    ['Enter 로 고르면 닫히고 트리거에 초점', press('Enter')],
    // 자판 밖 글자(한글 자모)는 Playwright 가 누를 수 없어 keydown 을 직접 낸다
    ['닫힌 채 첫소리 ㅂ 을 치면 열리고 「보기 전용」', p => p.evaluate(() => document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'ㅂ', bubbles: true, cancelable: true })))],
    ['Esc 로 닫기', press('Escape')],
    ['Space 로 열기', press(' ')],
    ['End 다음 Space 로 고르기', async p => { await p.keyboard.press('End'); await p.waitForTimeout(700); await p.keyboard.press(' '); }],
    ['이름표를 누르면 트리거에 초점', click('label[for="sel-b"]')],
    ['↑ 로 열면 고른 「선택해 주세요」 강조', press('ArrowUp')],
    ['PageDown 은 끝까지', press('PageDown')],
    ['Alt+↑ 는 고르고 닫는다', press('Alt+ArrowUp')],
    ['묶음 목록: 누르면 열린다', click('#sel-d-trigger'), { shot: true }],
    ['↓ 두 번(꺼진 항목은 건너뛴다)', async p => { await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); }],
    ['마우스로 항목 위를 지나면 강조', p => p.hover('#sel-d-list [role="option"]')],
    ['마우스로 고르기', p => p.click('#sel-d-list [role="option"]')],
    ['트리거를 다시 누르면 열고, 또 누르면 닫는다', async p => { await p.click('#sel-d-trigger'); await p.click('#sel-d-trigger'); }],
    ['바깥을 누르면 닫힌다', async p => { await p.click('#sel-a-trigger'); await p.mouse.click(1100, 850); }],
    ['Tab 은 닫고 다음으로', async p => { await p.focus('#sel-a-trigger'); await p.keyboard.press('Enter'); await p.keyboard.press('Tab'); }],
    ['꺼진 칸은 열리지 않는다', p => p.click('#sel-c-trigger', { force: true })]
  ],
  // Select 의 바닥 시트(390px 손가락 화면, PAGES.SelectSheet)
  SelectSheet: [
    ['손가락으로 트리거를 누르면 바닥 시트가 열리고 목록에 초점(고른 항목 강조)', p => p.tap('#sel-a-trigger'), { wait: 500, shot: true, differs: SHEET_ID }],
    ['↓ 는 다음 항목(활성 바탕을 다시 그린다)', press('ArrowDown'), { differs: SHEET_ID }],
    ['Enter 로 고르면 시트가 닫히고 트리거에 초점', press('Enter'), { wait: 500 }],
    ['키(↓)로 열어도 시트', press('ArrowDown'), { wait: 500, shot: true, differs: SHEET_ID }],
    ['Esc 로 닫는다', press('Escape'), { wait: 500 }],
    ['시트의 항목을 누르면 고르고 닫힌다', async p => { await p.tap('#sel-b-trigger'); await p.waitForTimeout(500); await p.tap('dialog[open] [role="option"]:nth-child(3)'); }, { wait: 500 }],
    ['닫기 단추로 닫는다', async p => { await p.tap('#sel-a-trigger'); await p.waitForTimeout(500); await p.tap('dialog[open] [aria-label="닫기"]'); }, { wait: 500 }],
    ['손잡이를 누르면 시트가 전체 높이가 된다', async p => { await p.tap('#sel-d-trigger'); await p.waitForTimeout(500); await p.tap('dialog[open] [aria-label="시트 높이 바꾸기"]'); }, { wait: 500, differs: SHEET_ID }],
    ['키를 눌러 다시 그려도 전체 높이가 남는다', async p => { await p.focus('dialog[open] [role="listbox"]'); await p.keyboard.press('ArrowDown'); }, { wait: 300, shot: true, differs: SHEET_ID }],
    ['Esc 로 닫는다(전체 높이에서)', press('Escape'), { wait: 500 }]
  ],
  // 원본 select 를 코드로 바꾼다: selectedIndex·value 대입(사건 없음), change 만 내기, 속성값만 바꾸고 sync
  SelectProgrammatic: [
    ['selectedIndex = 2 를 트리거가 따른다', p => p.evaluate(() => { document.getElementById('sel-a').selectedIndex = 2; }), { wait: 100 }],
    ['value = "관리자" 를 트리거가 따른다', p => p.evaluate(() => { document.getElementById('sel-a').value = '관리자'; }), { wait: 100 }],
    ['option.selected 를 바꾸고 change 만 낸다', p => p.evaluate(() => {
      const s = document.getElementById('sel-a');
      s.options[1].selected = true;
      s.dispatchEvent(new Event('change', { bubbles: true }));
    }), { wait: 100 }],
    ['option.selected 만 바꾸고 sync 를 부른다', p => p.evaluate(() => {
      const s = document.getElementById('sel-a');
      s.options[2].selected = true;
      if (window.CherrieHeadless) window.CherrieHeadless.sync(s); else window.Cherrie.select.sync(s);
    }), { wait: 100, shot: true }],
    ['고른 뒤 selectedIndex 를 처음 값으로 되돌려도 따른다', async p => {
      await p.click('#sel-a-trigger'); await p.waitForTimeout(200);
      await p.click('#sel-a-list [role="option"]:nth-child(1)'); await p.waitForTimeout(200);
      await p.evaluate(() => { document.getElementById('sel-a').selectedIndex = 1; });
    }, { wait: 100 }]
  ],
  // 시트 꼴 대화상자 안의 칸은 시트를 겹쳐 쌓지 않고 팝업으로 연다(옛 스크립트는 클래스로, 헤드리스는 Dialog 가 적는 data-sheet-form 으로 안다)
  SelectInSheet: [
    ['시트 꼴 대화상자를 붙이고 연다', async p => { await p.evaluate(addSheetDialog); await p.waitForTimeout(200); await p.tap('#sh-open'); }, { wait: 500 }],
    ['안의 Select 를 누르면 시트가 아니라 팝업 목록', p => p.tap('#sh-sel-trigger'), { wait: 500, shot: true }],
    ['Esc 로 목록만 닫는다', press('Escape'), { wait: 300 }]
  ],
  // FilterBar(390px): 「필터 N」 단추, 묶음을 시트로 옮기기·되돌리기, 수 세기, 초기화
  FilterBar: [
    ['처음: 접는 묶음이 있는 바에만 「필터」 단추가 선다', () => {}, { shot: true }],
    ['「주문 도구」의 「필터」를 누르면 두 묶음이 시트 몸으로 옮겨 가고 시트가 열린다', click('[aria-label="주문 도구"] .cherrie-filter-bar__sheet-toggle'), { wait: 500, shot: true }],
    ['시트 안의 칩 「결제 완료」를 누르면 「필터 1」', click('dialog[open] >> text=결제 완료')],
    ['「카드」도 누르면 「필터 2」', click('dialog[open] >> text=카드')],
    ['「초기화」를 누르면 기본 칩으로 돌아가 「필터」', click('dialog[open] [data-filter-reset]')],
    ['「배송 중」을 누르고 「결과 보기」로 닫으면 묶음이 제자리로 돌아오고 「필터 1」', async p => { await p.click('dialog[open] >> text=배송 중'); await p.click('dialog[open] >> text=결과 보기'); }, { wait: 500, shot: true }],
    ['다시 열고 Esc 로 닫는다', async p => { await p.click('[aria-label="주문 도구"] .cherrie-filter-bar__sheet-toggle'); await p.waitForTimeout(500); await p.keyboard.press('Escape'); }, { wait: 500 }],
    ['선택 상자·체크 칸·슬라이더·MultiSelect 를 든 묶음을 더 붙인다', async p => { await p.evaluate(detachOrderBar); await p.waitForTimeout(50); await p.evaluate(addFilterControls); }, { wait: 200 }],
    ['열고 선택 상자를 바꾸면 수가 는다', async p => { await p.click('[aria-label="주문 도구"] .cherrie-filter-bar__sheet-toggle'); await p.waitForTimeout(500); await p.selectOption('dialog[open] select[aria-label="창고"]', { label: '부산' }); }],
    ['체크 칸을 켠다', p => p.check('dialog[open] input[aria-label="재고 있음만"]')],
    ['슬라이더를 옮긴다', slide('dialog[open] input[type=range]', '80')],
    ['MultiSelect 에서 하나 고른다', async p => { await p.click('#fb-ms'); await p.waitForTimeout(200); await p.click('[role="option"] >> text=우체국'); }, { wait: 200 }],
    ['「초기화」는 칩·선택 상자·체크 칸·슬라이더·MultiSelect 를 모두 처음 값으로', click('dialog[open] [data-filter-reset]'), { wait: 200 }],
    ['머리의 닫기 단추로 닫는다', click('dialog[open] [aria-label="닫기"]'), { wait: 500 }],
    ['「할 일 도구」 바의 「필터」를 열고 칩을 누른 뒤 닫는다', async p => { await p.click('[aria-label="할 일 도구"] .cherrie-filter-bar__sheet-toggle'); await p.waitForTimeout(500); await p.click('dialog[open] >> text=막힘'); await p.click('dialog[open] >> text=결과 보기'); }, { wait: 500, shot: true }]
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
    ['Frame: 목록 단추로 돌아가기', click('#e-fr-back')],
    ['(정리) 칸 밖을 눌러 목록을 닫는다', p => p.mouse.click(1100, 850), { wait: 300 }],
    ['필수 Select 가 빈 채 제출하면 트리거로 초점', click('#e-form-submit'), { wait: 300 }],
    ['optgroup 사이에 낀 항목은 원본 차례 그대로 선다', press('ArrowDown'), { wait: 300 }],
    ['항목을 고른다', async p => { await p.keyboard.press('End'); await p.keyboard.press('Enter'); }, { wait: 300 }],
    ['폼 reset 이면 트리거 글자도 처음 값으로', click('#e-form-reset'), { wait: 300 }]
  ],
  // 7단계 묶음 A: 켜기·묶음·막대
  ToggleButton: [
    ['처음 모양: 켜진 별은 채운 굵기', () => {}, { shot: true }],
    ['굵게를 누르면 켜진다', click('[data-demo="굵게"]')],
    ['기울임을 누르면 꺼진다', click('[data-demo="기울임"]')],
    ['밑줄에서 Space', async p => { await p.focus('[data-demo="밑줄"]'); await p.keyboard.press('Space'); }],
    ['Enter 로 다시 끈다', press('Enter')],
    ['관심 등록: 하트가 채워진다', click('#pv-fav'), { shot: true, wait: 300 }],
    ['꺼진 단추는 누르지 못한다', p => p.click('button[disabled][aria-pressed="false"]', { force: true })]
  ],
  ToggleGroup: [
    ['처음 모양', () => {}, { shot: true }],
    ['여러 개: 담당자를 누르면 켜진다', click('#pv-multi [data-value="담당자"]')],
    ['여러 개: 이름에서 → 는 옮기기만 한다', async p => { await p.focus('#pv-multi [data-value="이름"]'); await p.keyboard.press('ArrowRight'); }],
    ['Space 로 켜고 끈다', press('Space')],
    ['← ← 는 처음을 지나 끝으로 감아 돈다', async p => { await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft'); }],
    ['Home', press('Home')],
    ['End', press('End')],
    ['하나만: 가운데를 누르면 그것만 켜진다', click('#pv-single [data-value="가운데"]')],
    ['→ 는 옮기면서 고른다', press('ArrowRight')],
    ['→ 끝에서 처음으로', press('ArrowRight')],
    ['↓ 도 옮긴다', press('ArrowDown')],
    ['꺼진 칸은 건너뛴다', async p => { await p.focus('[aria-label="보기 방식"] button'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); }, { shot: true }]
  ],
  SegmentedControl: [
    ['처음 모양: 알약이 고른 칸에', () => {}, { shot: true, wait: 200 }],
    ['연간을 누르면 알약이 옮겨 간다', click('#pv-seg1 label:nth-of-type(2)'), { shot: true, wait: 400 }],
    ['→ 로 평생', press('ArrowRight'), { wait: 300 }],
    ['→ 끝에서 처음으로', press('ArrowRight'), { wait: 300 }],
    ['꺼진 칸은 고르지 못한다', p => p.click('[aria-label="공개 범위"] label:nth-of-type(3)', { force: true }), { wait: 300 }],
    ['넘치는 띠: 뒤쪽 칸을 누르면 띠가 밀려 보인다', click('[aria-label="주문 단계"] label:nth-of-type(5)'), { shot: true, wait: 400 }],
    ['명령형 set: 알리지 않고 옮긴다', p => p.evaluate(() => (window.CherrieHeadless ? window.CherrieHeadless.get('pv-seg1').set('평생') : window.Cherrie.segmented.set('pv-seg1', '평생'))), { wait: 400, shot: true }]
  ],
  Toolbar: [
    ['처음 모양', () => {}, { shot: true, wait: 200 }],
    ['첫 칸에서 → 로 옮긴다', async p => { await p.focus('[aria-label="글 서식"] [data-demo="b"]'); await p.keyboard.press('ArrowRight'); }],
    ['End 는 마지막 칸', press('End')],
    ['→ 끝에서 처음으로', press('ArrowRight')],
    ['← 처음에서 끝으로', press('ArrowLeft')],
    ['Home', press('Home')],
    ['Space 로 굵게를 켠다(ToggleButton 이 맡는다)', press('Space')],
    ['정렬 묶음 안에서 → 는 옮기기만 한다(Toolbar 가 맡는다)', async p => { for (const _ of [1, 2, 3, 4]) await p.keyboard.press('ArrowRight'); }],
    ['Enter 로 가운데 정렬을 고른다(ToggleGroup 이 맡는다)', press('Enter')],
    ['Tab 은 막대를 한 번에 지나간다', press('Tab')],
    ['Shift+Tab 으로 돌아오면 마지막 칸', press('Shift+Tab')],
    // wideOnly: 390px 에서는 첫 막대도 넘쳐 링크 칸이 더보기로 접힌다(옛 쪽도 누를 수 없다). 좁은 폭 실행에서는 건너뛴다
    ['링크 단추를 누르면 그 칸이 다음 Tab 자리', click('[aria-label="글 서식"] [aria-label="링크"]'), { shot: true, wideOnly: true }],
    ['보통 폭: 뒤쪽 묶음이 더보기로 접힌다', click('[aria-label="막대 폭"] label:nth-of-type(2)'), { wait: 300 }],
    ['좁게: 더 접힌다', click('[aria-label="막대 폭"] label:nth-of-type(3)'), { wait: 300, shot: true }],
    ['더보기를 누르면 접힌 칸이 메뉴로', click('[aria-label="글 서식 (좁은 폭 시연)"] [aria-label="더보기"]'), { wait: 200, shot: true, differs: MENU_ID }],
    ['메뉴의 가운데 정렬(라디오)을 누르면 원래 묶음이 고른다', p => p.click('[aria-label="글 서식 (좁은 폭 시연)"] [role="menu"] [role="menuitemradio"]:nth-of-type(2)'), { wait: 200 }],
    ['다시 열면 메뉴 표시가 따라와 있다', click('[aria-label="글 서식 (좁은 폭 시연)"] [aria-label="더보기"]'), { wait: 200, differs: MENU_ID }],
    ['Esc 로 닫는다', press('Escape'), { wait: 200 }],
    ['넓게: 모두 다시 보인다', click('[aria-label="막대 폭"] label:nth-of-type(1)'), { wait: 300 }]
  ],
  ContextMenu: [
    ['둘째 행에서 오른쪽 단추: 누른 자리에 열리고 메뉴에 초점', p => p.click('[data-context-target="디자인 시안"]', { button: 'right', position: { x: 120, y: 20 } }), { shot: true }],
    ['↓ 는 첫 항목', press('ArrowDown')],
    ['↓ ↓ ↓ 하위 메뉴 항목', async p => { await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); }],
    ['→ 로 하위 메뉴를 열고 첫 항목', press('ArrowRight'), { shot: true }],
    ['← 로 하위 메뉴를 닫고 그 항목으로', press('ArrowLeft'), { wait: 300 }],
    ['다시 → 와 ↓ Enter 로 고르기: 닫히고 행으로', async p => { await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); }, { wait: 300 }],
    ['첫 행에서 Shift+F10: 행 아래에 열리고 첫 항목', async p => { await p.focus('[data-context-target="분기 보고서.pdf"]'); await p.keyboard.press('Shift+F10'); }, { shot: true }],
    ['End·Home', async p => { await p.keyboard.press('End'); await p.keyboard.press('Home'); }],
    ['Esc 로 닫고 행으로', press('Escape')],
    ['셋째 행 오른쪽 단추, 하위 메뉴 항목을 가리키면 열린다', async p => { await p.click('[data-context-target="회의록 10월.txt"]', { button: 'right', position: { x: 60, y: 20 } }); await p.hover('[aria-controls="file-menu-sub"]'); }, { wait: 50 }],
    ['다른 항목을 가리키면 하위 메뉴가 닫힌다', p => p.hover('#file-menu [data-value="copy"]'), { wait: 300 }],
    ['삭제를 누르면 고른 동작과 대상', p => p.click('#file-menu [data-value="delete"]'), { wait: 100 }],
    ['다시 열고 바깥 누르기로 닫기', async p => { await p.click('[data-context-target="디자인 시안"]', { button: 'right' }); await p.mouse.click(5, 500); }],
    ['Tab 은 닫는다', async p => { await p.focus('[data-context-target="디자인 시안"]'); await p.keyboard.press('Shift+F10'); await p.keyboard.press('Tab'); }]
  ],
  CommandPalette: [
    ['단추로 열면 검색 칸에 초점, 첫 행 강조', click('[data-cherrie-open="command-palette"]'), { shot: true, wait: 300 }],
    ['맞는 것이 없으면 빈 상태', p => p.keyboard.type('없는말'), { shot: true }],
    ['빈 상태의 단추로 검색어를 지운다', click('#pv-cp-clear')],
    ['↓ ↓', async p => { await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); }],
    ['↑ 세 번은 처음을 지나 끝으로 감아 돈다', async p => { for (let i = 0; i < 3; i++) await p.keyboard.press('ArrowUp'); }],
    ['「보고」를 치면 걸러지고 일치 구간 표시', p => p.keyboard.type('보고'), { shot: true }],
    ['「테마」로 걸러 Enter: 하위 단계로, 경로와 자리 글', async p => { await p.fill('#command-palette input', ''); await p.keyboard.type('테마'); await p.keyboard.press('Enter'); }, { shot: true }],
    ['빈 칸의 Backspace 는 위 단계로', press('Backspace')],
    ['다시 들어가 ↓ Enter: 실행하고 닫는다', async p => { await p.keyboard.type('테마'); await p.keyboard.press('Enter'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); }, { wait: 400 }],
    ['⌘K(Ctrl+K)로 연다', press('ControlOrMeta+k'), { wait: 300 }],
    ['행을 가리키면 강조가 옮겨 간다', p => p.hover('#command-palette [role=option] >> text=링크 복사')],
    ['행을 누르면 실행하고 닫는다', p => p.click('#command-palette [role=option] >> text=알림'), { wait: 400 }],
    ['⌘K 로 열고 다시 ⌘K 로 닫는다', async p => { await p.keyboard.press('ControlOrMeta+k'); await p.waitForTimeout(300); await p.keyboard.press('ControlOrMeta+k'); }, { wait: 400 }],
    ['다시 열고 Esc 로 닫는다', async p => { await p.click('[data-cherrie-open="command-palette"]'); await p.waitForTimeout(300); await p.keyboard.press('Escape'); }, { wait: 400 }],
    ['연 단추에 초점을 두고 ⌘K 로 열어 행을 실행하면 연 단추로 초점이 돌아온다', async p => { await p.focus('[data-cherrie-open="command-palette"]'); await p.keyboard.press('ControlOrMeta+k'); await p.waitForTimeout(300); await p.keyboard.type('링크'); await p.keyboard.press('Enter'); }, { wait: 400 }],
    ['다른 팔레트를 더해 그것을 연다', async p => { await p.evaluate(addSecondPalette); await p.waitForSelector('[data-cherrie-open="command-palette-2"]'); await p.waitForTimeout(100); await p.click('[data-cherrie-open="command-palette-2"]'); }, { wait: 400 }],
    ['⌘K 로 첫 팔레트를 열면 열려 있던 다른 팔레트는 닫힌다(한 번에 하나)', press('ControlOrMeta+k'), { wait: 500 }],
    ['Esc 로 닫는다', press('Escape'), { wait: 400 }],
    ['다른 팔레트를 단추로 다시 열고 Esc 로 닫으면 그 단추로 초점이 돌아온다', async p => { await p.click('[data-cherrie-open="command-palette-2"]'); await p.waitForTimeout(300); await p.keyboard.press('Escape'); }, { wait: 400 }]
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
      // 부드러운 스크롤이 맨 위에 닿을 때까지 기다린다(시간으로 기다리면 CI 에서 한쪽만 아직 바닥 근처라 따라 내려갔다)
      await scrollAndSettle(p, '#pv-chat', 0);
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
        // 헤드리스 쪽 마크업처럼 data-cherrie-part 를 함께 단다(옛 스크립트는 클래스로 찾는다. 새 묶음의 마크업과 같은 부위)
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
    ['말풍선이 사라진다', () => {}, { wait: 3200, shot: true }]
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
    ['처음: 그림이 그려진다', p => p.waitForFunction(sel => document.querySelector(sel).getAttribute('data-status') === 'drawn', MMD, { timeout: 15000 }), { wait: 300, shot: true,
      shotDiffers: { why: '옛 미리보기의 그림 제목은 「Armatura 렌더」이고 지금은 「Cherrie 렌더」다(제품 이름 표기 변경). 제목 글자가 달라 그 둘레가 다르게 찍힌다', visible: 14000 } }],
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
    // 앞 걸음이 남긴 스크롤(숨긴 원본 select 에 selectOption 할 때 두 판이 다르게 굴린다)에 기대지 않게 맨 위에서 틀로 굴린다
    ['390px 틀: 처음', async p => { await p.setViewportSize({ width: 390, height: 900 }); await p.evaluate(() => window.scrollTo(0, 0)); await p.locator('#dt-narrow').scrollIntoViewIfNeeded(); }, { wait: 200, shot: true }],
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
   걸음은 바닐라 장면(SCENARIOS.DataTable)의 것을 그대로 쓴다. 행 높이 탭은 생성 Tabs(분할 단추), 쪽당 개수는 생성 Select,
   행 메뉴·열 메뉴는 생성 Menu 로 그리고 견준다 */
const stripOthers = async p => {
  await p.evaluate(() => document.querySelectorAll('.pv-stack > section, .pv-density').forEach(s => { if (getComputedStyle(s).display === 'none') s.remove(); }));
  await listenTable(p);
};
const dtSteps = SCENARIOS.DataTable;
const dtAt = label => dtSteps.findIndex(s => s[0] === label);
export const DATATABLE_CLIENT_BEFORE = `/components/DataTable/preview.html?example=${encodeURIComponent('클라이언트 모드')}`;
export const DATATABLE_CLIENT = [
  ['처음: 37명 가운데 1쪽 10행', stripOthers, { shot: true }],
  ...dtSteps.slice(1, dtAt('서버: 첫 응답'))
];
export const DATATABLE_SERVER_BEFORE = `/components/DataTable/preview.html?example=${encodeURIComponent('서버 모드')}`;
// 서버 절의 첫 걸음: 가짜 서버(600ms)의 첫 응답이 온 뒤에 본다. 쪽을 여는 데 걸린 시간(수화 등)에 따라 불러오는 중·첫 응답 가운데 하나를 보면 경주가 된다
const firstResponse = async p => {
  await stripOthers(p);
  await p.waitForFunction(() => /^응답/.test((document.getElementById('dt-out-s') || { textContent: '' }).textContent), null, { timeout: 5000 });
  // 응답 알림(「37건」)은 비운 뒤 30ms 타이머로 적는다. 응답 글자보다 늦게 올 수 있어 따로 기다린다
  await p.waitForFunction(() => /건/.test((document.querySelector('#dt-server [data-dt="live"]') || { textContent: '' }).textContent), null, { timeout: 5000 });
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
SCENARIOS.OverflowList = SCENARIOS.OverflowList.map(([label, act, o = {}]) => [label, act, { ...o, differs: { ...(o.differs || {}), overflowOrder: OVERFLOW_ORDER } }]);

// 입력 부품 묶음(0.2 7단계 input)의 장면. 부품마다 tools/headless/input/<부품>.mjs 에 있다
Object.assign(SCENARIOS, inputScenarios({ click, press, focus, type, fill, exitWait }));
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
    // 펼친 폴더는 열린 꼴 아이콘으로 보인다(마크업의 두 아이콘 가운데 CSS 가 aria-expanded 로 고른다)
    ['갈매기를 누르면 펼침만 바뀐다', click('#assets .cherrie-tree__caret'), { shot: true, wait: 400 }],
    ['Space 로 고르기', async p => { await p.focus('#logo-file'); await p.keyboard.press(' '); }],
    ['글자를 이어 치면(re) 그 이름', async p => { await p.keyboard.press('r'); await p.keyboard.press('e'); }, { wait: 800 }],
    ['체크 트리: 폴더를 누르면 자손 모두 체크', click('#export-src .cherrie-tree__label'), { shot: true, wait: 400 }],
    ['자식 하나를 풀면 부모는 mixed', click('#export-style .cherrie-tree__label'), { shot: true, wait: 400 }],
    ['맨 위를 Space 로 체크', async p => { await p.focus('#export-root'); await p.keyboard.press(' '); }],
    ['다시 Space 로 모두 풀기', press(' '), { shot: true, wait: 400 }]
  ]
});

