// 글자 단추(cherrie-btn--text)와 아이콘 도구 단추(cherrie-btn--ghost) 시험. 빌드된 tokens.css·components/bundle.css 를 쓴다(python3 scripts/build_tokens.py · build_bundle.py 먼저).
// 세 밀도 × 1200 · 390px 에서 단추 줄(취소 글자 단추 + 저장 주 단추)의 글자 단추 글자가 위 문단과 같은 x 에서 시작하는지,
// 두 단추의 높이와 세로 가운데가 같은지, 크기 변형(--sm·--xs)에서도 좌우 여백이 0 인지, 부품 단추 묶음의 글자 단추 옆이 16 인지,
// 이름을 적지 않은 상자(cherrie-cluster·cherrie-stack)와 다른 부품의 내부 상자에서는 간격을 바꾸지 않는지 잰다.
// 아이콘 도구 단추는 control-icon 정사각인지, 꺼진 글자 단추·아이콘 도구 단추의 바탕이 투명하고 테두리 두께가 0 인지,
// 꺼진 주·보조 단추는 회색 상자(surface-sunken)를 그대로 갖는지, 글자 단추 hover 가 밑줄인지 본다.
// 390px 에서는 누를 영역이 높이 44px 이상이고 옆 단추를 덮지 않는지(간격 8 인 cherrie-cluster), 480px 미만 폼 바닥의 글자 단추가 늘지 않고 시작선에 서는지 본다.
// 부품 스크립트를 함께 돌려 두 달 달력의 제목 가운데가 달 칸 가운데와 같은지, TopNav 머리 막대의 글자 단추 옆이 16 인지,
// CodeBlock 머리줄·DataTable 일괄 동작 막대의 좌우 여백이 같은지, DateRangeInput 미리 정한 기간을 다시 눌러도 눌림 상태가 맞고 cherrie-toggle-button:change 가 나오지 않는지 잰다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tokens = await fs.readFile(path.join(root, 'tokens.css'), 'utf8');
const css = await fs.readFile(path.join(root, 'components/bundle.css'), 'utf8');
const js = await fs.readFile(path.join(root, 'components/bundle.js'), 'utf8');

const row = d => `<section data-density="${d}" id="r-${d}" class="cherrie-stack cherrie-stack--16">
  <p class="cherrie-text" data-k="lead">바꾼 내용은 저장해야 팀에 보입니다.</p>
  <div class="cherrie-cluster cherrie-cluster--16">
    <button type="button" class="cherrie-btn cherrie-btn--text" data-k="text">취소</button>
    <button type="button" class="cherrie-btn cherrie-btn--primary" data-k="primary">저장</button>
  </div>
  <div class="cherrie-cluster cherrie-cluster--16">
    <button type="button" class="cherrie-btn cherrie-btn--secondary" data-k="secondary">초대 보내기</button>
    <button type="button" class="cherrie-btn cherrie-btn--ghost" data-k="ghost" aria-label="더보기">⋮</button>
  </div>
  <div class="cherrie-cluster" data-k="mix">
    <button type="button" class="cherrie-btn cherrie-btn--secondary" data-k="mix-a">초대 보내기</button>
    <button type="button" class="cherrie-btn cherrie-btn--text" data-k="mix-b">취소</button>
    <button type="button" class="cherrie-btn cherrie-btn--primary" data-k="mix-c">저장</button>
  </div>
  <div class="cherrie-stack cherrie-stack--8" data-k="stack" style="flex-direction:row"><button type="button" class="cherrie-btn cherrie-btn--text">취소</button><button type="button" class="cherrie-btn cherrie-btn--text">닫기</button></div>
  <div class="cherrie-btn-group"><button type="button" class="cherrie-btn cherrie-btn--text" data-k="grp-a">취소</button><button type="button" class="cherrie-btn cherrie-btn--secondary" data-k="grp-b">임시 저장</button></div>
  <div class="cherrie-form-layout" style="max-width:420px"><p class="cherrie-text" data-k="fl-lead">이름을 적어 주세요.</p><div class="cherrie-form-layout__actions">
    <button type="button" class="cherrie-btn cherrie-btn--text" data-k="fl-text">취소</button>
    <button type="button" class="cherrie-btn cherrie-btn--primary" data-k="fl-primary">저장</button>
  </div></div>
  <div class="cherrie-list__actions">
    <button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--sm" data-k="text-sm">다시 보내기</button>
    <button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--xs" data-k="text-xs">빼기</button>
    <button type="button" class="cherrie-btn cherrie-btn--text" data-k="text-short">닫기</button>
  </div>
  <div class="cherrie-cluster">
    <button type="button" class="cherrie-btn cherrie-btn--text" disabled data-k="text-off">취소</button>
    <button type="button" class="cherrie-btn cherrie-btn--ghost" disabled data-k="ghost-off" aria-label="삭제">×</button>
    <button type="button" class="cherrie-btn cherrie-btn--text" aria-disabled="true" data-k="text-aria-off">취소</button>
    <button type="button" class="cherrie-btn cherrie-btn--primary" disabled data-k="primary-off">저장</button>
    <button type="button" class="cherrie-btn cherrie-btn--secondary" disabled data-k="secondary-off">초대 보내기</button>
  </div>
  <div class="cherrie-form-layout__actions">
    <button type="button" class="cherrie-btn cherrie-btn--text" data-k="foot-text">취소</button>
    <button type="button" class="cherrie-btn cherrie-btn--primary" data-k="foot-primary">저장</button>
  </div>
  <div class="cherrie-cluster" data-k="cluster"><button type="button" class="cherrie-btn cherrie-btn--text" data-k="cl-a">취소</button><button type="button" class="cherrie-btn cherrie-btn--text" data-k="cl-b">닫기</button></div>
  <div class="cherrie-form-layout__actions">
    <button type="button" class="cherrie-btn cherrie-btn--secondary" data-k="foot-a">임시 저장</button>
    <button type="button" class="cherrie-btn cherrie-btn--primary" data-k="foot-b">저장</button>
  </div>
</section>`;

const doc = body => `<!doctype html><html><head><style>${tokens}
${css}</style></head><body class="cherrie-root" style="margin:0;padding:16px">${body}</body></html>`;

const DENSITIES = ['compact', 'regular', 'spacious'];
const ICON = { 1200: { compact: 32, regular: 40, spacious: 40 }, 390: { compact: 32, regular: 40, spacious: 40 } };

const browser = await launchBrowser();
try {
  for (const width of [1200, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 1400 } });
    await page.setContent(doc(DENSITIES.map(row).join('')));
    for (const d of DENSITIES) {
      const m = await page.evaluate(d => {
        const sec = document.getElementById(`r-${d}`);
        const el = k => sec.querySelector(`[data-k="${k}"]`);
        const textLeft = node => { const r = document.createRange(); r.selectNodeContents(node); return r.getClientRects()[0].left; };
        const box = k => el(k).getBoundingClientRect();
        const cs = k => getComputedStyle(el(k));
        const after = k => getComputedStyle(el(k), '::after');
        return {
          lead: textLeft(el('lead')), text: box('text').left, glyph: textLeft(el('text')),
          textH: box('text').height, primH: box('primary').height,
          textMid: box('text').top + box('text').height / 2, primMid: box('primary').top + box('primary').height / 2,
          ghost: [box('ghost').width, box('ghost').height],
          pairGap: box('text-xs').left - box('text-sm').right,
          footGap: box('foot-primary').left - box('foot-text').right,
          clusterGap: [box('cl-b').left - box('cl-a').right, getComputedStyle(el('cluster')).getPropertyValue('--cherrie-gap-item').trim()],
          footBoxGap: box('foot-b').left - box('foot-a').right,
          mixGap: [box('mix-b').left - box('mix-a').right, getComputedStyle(el('mix')).getPropertyValue('--cherrie-gap-item').trim()],
          stackGap: getComputedStyle(el('stack')).columnGap,
          grpGap: box('grp-b').left - box('grp-a').right,
          fl: { lead: textLeft(el('fl-lead')), glyph: textLeft(el('fl-text')), w: box('fl-text').width, prim: box('fl-primary').width, tw: (() => { const r = document.createRange(); r.selectNodeContents(el('fl-text')); return r.getClientRects()[0].width; })() },
          // 간격 8 인 cherrie-cluster 에서 옆 단추 가장자리 1px 안쪽을 누르면 그 단추가 잡혀야 한다
          hitEdge: (() => { const at = (x, y) => document.elementFromPoint(x, y)?.closest('[data-k]')?.dataset.k;
            el('mix').scrollIntoView({ block: 'center' });
            const a = box('mix-a'), c = box('mix-c'), b = box('mix-b');
            return [at(a.right - 1, a.top + a.height / 2), at(c.left + 1, c.top + c.height / 2), at(b.left + b.width / 2, b.top + b.height / 2)]; })(),
          textW: box('text-short').width,
          boxGap: box('primary').left - box('text').right,
          groupGap: getComputedStyle(el('primary').parentElement).getPropertyValue('--cherrie-gap-group').trim(),
          pad: ['text', 'text-sm', 'text-xs'].map(k => [cs(k).paddingLeft, cs(k).paddingRight]),
          off: ['text-off', 'ghost-off', 'text-aria-off'].map(k => [cs(k).backgroundColor, cs(k).borderTopWidth, cs(k).borderLeftWidth, cs(k).color]),
          offColor: getComputedStyle(document.documentElement).getPropertyValue('--cherrie-text-disabled'),
          boxed: ['primary-off', 'secondary-off'].map(k => [cs(k).backgroundColor, cs(k).borderTopWidth]),
          sunken: (() => { const p = document.createElement('i'); p.style.color = 'var(--cherrie-surface-sunken)'; sec.append(p); const c = getComputedStyle(p).color; p.remove(); return c; })(),
          disabledInk: (() => { const p = document.createElement('i'); p.style.color = 'var(--cherrie-text-disabled)'; sec.append(p); const c = getComputedStyle(p).color; p.remove(); return c; })(),
          hit: ['text-short', 'text-xs', 'ghost'].map(k => [after(k).content, parseFloat(after(k).width), parseFloat(after(k).height)]),
        };
      }, d);
      const at = `${d} ${width}px`;
      assert.equal(m.text, m.lead, `${at}: 글자 단추 왼쪽 x 가 위 문단 시작선과 같다`);
      assert.ok(Math.abs(m.glyph - m.lead) < 0.5, `${at}: 글자 단추의 글자가 시작선에서 시작한다(${m.glyph} vs ${m.lead})`);
      assert.equal(m.textH, m.primH, `${at}: 글자 단추와 주 단추 높이가 같다`);
      assert.ok(Math.abs(m.textMid - m.primMid) < 0.5, `${at}: 글자 단추와 주 단추의 세로 가운데가 같다`);
      assert.deepEqual(m.ghost, [ICON[width][d], ICON[width][d]], `${at}: 아이콘 도구 단추는 control-icon 정사각`);
      assert.equal(m.pairGap, 16, `${at}: 나란히 붙은 글자 단추 사이는 16`);
      assert.equal(`${m.clusterGap[0]}px`, m.clusterGap[1], `${at}: cherrie-cluster 안 글자 단추 사이는 제품이 고른 간격(gap-item) 그대로`);
      assert.equal(m.footGap, 16, `${at}: 폼 바닥에서 글자 단추와 주 단추 사이는 16`);
      assert.equal(m.footBoxGap, 8, `${at}: 글자 단추가 없는 폼 바닥은 단추 사이 8 그대로`);
      assert.equal(m.boxGap, 16, `${at}: cherrie-cluster--16 단추 줄에서 글자 단추와 주 단추 사이는 16`);
      assert.equal(`${m.mixGap[0]}px`, m.mixGap[1], `${at}: 간격을 고르지 않은 cherrie-cluster 의 글자 단추 옆은 gap-item 그대로`);
      assert.notEqual(m.stackGap, '16px', `${at}: 이름을 적지 않은 상자(cherrie-stack)는 글자 단추 둘이 붙어도 간격을 바꾸지 않는다`);
      assert.equal(m.grpGap, 16, `${at}: cherrie-btn-group 에서 글자 단추 옆은 16`);
      if (width === 390) {
        assert.ok(Math.abs(m.fl.glyph - m.fl.lead) < 0.5, `${at}: 480px 미만 폼 바닥의 글자 단추 글자가 시작선에 선다(${m.fl.glyph} vs ${m.fl.lead})`);
        assert.ok(Math.abs(m.fl.w - m.fl.tw) < 0.5, `${at}: 480px 미만 폼 바닥의 글자 단추는 글자 폭 그대로다(${m.fl.w} vs ${m.fl.tw})`);
        assert.ok(m.fl.prim > m.fl.w * 3, `${at}: 남은 폭은 주 단추가 채운다(${m.fl.prim})`);
        assert.deepEqual(m.hitEdge, ['mix-a', 'mix-c', 'mix-b'], `${at}: 글자 단추의 누를 영역이 간격 8 옆 단추를 덮지 않는다`);
      }
      for (const [l, r] of m.pad) assert.deepEqual([l, r], ['0px', '0px'], `${at}: 글자 단추(--sm·--xs 포함) 좌우 여백 0`);
      for (const [bg, bt, bl, color] of m.off) {
        assert.equal(bg, 'rgba(0, 0, 0, 0)', `${at}: 꺼진 글자·아이콘 도구 단추 바탕은 투명`);
        assert.deepEqual([bt, bl], ['0px', '0px'], `${at}: 꺼진 글자·아이콘 도구 단추 테두리 두께 0`);
        assert.equal(color, m.disabledInk, `${at}: 꺼진 글자·아이콘 도구 단추 글자는 text-disabled`);
      }
      for (const [bg, bt] of m.boxed) {
        assert.equal(bg, m.sunken, `${at}: 꺼진 주·보조 단추는 surface-sunken 상자를 그대로 갖는다`);
        assert.equal(bt, '1px', `${at}: 꺼진 주·보조 단추는 테두리가 남는다`);
      }
      if (width === 390) {
        for (const [i, [content, w, h]] of m.hit.entries()) {
          assert.notEqual(content, 'none', `${at}: 글자 단추·xs·아이콘 도구 단추에 누를 영역(::after)이 있다`);
          assert.ok(h >= 44, `${at}: 누를 영역 높이가 44px 이상(${w}×${h})`);
          if (i === 0) assert.ok(Math.abs(w - m.textW) < 0.5, `${at}: 글자 단추의 누를 영역 폭은 글자 폭 그대로(${w} vs ${m.textW})`);
          else if (i === 2) assert.ok(w >= 44, `${at}: 아이콘 도구 단추의 누를 영역 폭이 44px 이상(${w})`);
        }
      }
    }
    await page.close();
    console.log(`PASS: ${width}px 세 밀도의 단추 줄 시작선·세로 가운데, 아이콘 도구 단추 정사각, 꺼짐 모양${width === 390 ? ', 누를 영역 44px' : ''}`);
  }

  // 부품 견본: 부품 스크립트가 만든 마크업에서 잰다
  {
    const parts = `<div style="display:grid;gap:24px">
  <div class="cherrie-calendar" data-cherrie="calendar" data-mode="range" data-months="2" data-start="2026-10-27" data-end="2026-11-05" id="cal2"></div>
  <header class="cherrie-top-nav"><div class="cherrie-top-nav__inner"><a class="cherrie-top-nav__brand" href="#">상표</a>
    <div class="cherrie-top-nav__actions" id="tn"><a class="cherrie-btn cherrie-btn--text cherrie-btn--sm" href="#" data-k="tn-a">샘플 모음</a><a class="cherrie-btn cherrie-btn--text cherrie-btn--sm" href="#" data-k="tn-b">도입 문의</a><a class="cherrie-btn cherrie-btn--primary" href="#" data-k="tn-c">무료로 시작</a></div>
  </div></header>
  <figure class="cherrie-code-block" data-cherrie="code-block" data-file="button.css" data-lang="css" id="cb"><pre><code>.cherrie-btn { height: 40px; }</code></pre></figure>
  <div class="cherrie-datatable" data-bulk="true"><div class="cherrie-datatable__head"><div class="cherrie-datatable__toolbar"></div>
    <div class="cherrie-datatable__bulk" id="bulk"><span class="cherrie-datatable__count" data-k="bulk-count">2건 고름</span><div class="cherrie-datatable__bulk-actions"><button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--sm">내보내기</button><button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--sm">보관</button></div><button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--sm cherrie-datatable__bulk-end" data-k="bulk-end">선택 해제</button></div>
  </div></div>
  <div class="cherrie-field cherrie-date-range-input" id="drp" data-cherrie="date-range-input" data-presets="last7,last30"><span class="cherrie-field__label" data-cherrie-part="label">기간</span></div>
</div>`;
    for (const width of [1200, 390]) {
      const page = await browser.newPage({ viewport: { width, height: 1400 } });
      await page.setContent(doc(parts));
      await page.addScriptTag({ content: js });
      await page.waitForFunction(() => document.querySelectorAll('#cal2 .cherrie-calendar__title').length === 2 && document.querySelector('#cb .cherrie-code-block__copy'));
      const m = await page.evaluate(() => {
        const mid = r => (r.left + r.right) / 2;
        const cal = document.getElementById('cal2');
        const titles = [...cal.querySelectorAll('.cherrie-calendar__title:not([hidden])')].map(t => mid(t.getBoundingClientRect()));
        const panes = [...cal.querySelectorAll('.cherrie-calendar__panes > *')].map(t => mid(t.getBoundingClientRect()));
        const k = n => document.querySelector(`[data-k="${n}"]`).getBoundingClientRect();
        const glyph = el => { const r = document.createRange(); r.selectNodeContents(el); const rs = [...r.getClientRects()].filter(x => x.width); return [Math.min(...rs.map(x => x.left)), Math.max(...rs.map(x => x.right))]; };
        const inset = (boxEl, first, last) => { const b = boxEl.getBoundingClientRect(); const cs = getComputedStyle(boxEl); const bl = parseFloat(cs.borderLeftWidth), br = parseFloat(cs.borderRightWidth); return [glyph(first)[0] - b.left - bl, b.right - br - glyph(last)[1]]; };
        const cb = document.getElementById('cb');
        const bulk = document.getElementById('bulk');
        return {
          titles, panes,
          tn: [k('tn-b').left - k('tn-a').right, k('tn-c').left - k('tn-b').right],
          cb: inset(cb.querySelector('.cherrie-code-block__head'), cb.querySelector('.cherrie-code-block__file'), cb.querySelector('.cherrie-code-block__copy-label')),
          bulk: inset(bulk, document.querySelector('[data-k="bulk-count"]'), document.querySelector('[data-k="bulk-end"]')),
        };
      });
      const at = `${width}px`;
      if (m.titles.length === 2) {
        m.titles.forEach((t, i) => assert.ok(Math.abs(t - m.panes[i]) < 0.5, `${at}: 두 달 달력 ${i + 1}번째 제목 가운데가 달 칸 가운데와 같다(${t} vs ${m.panes[i]})`));
      } else {
        assert.ok(width < 640, `${at}: 넓은 화면에서는 두 달 달력의 제목이 둘이다`);
      }
      if (width === 1200) assert.deepEqual(m.tn, [16, 16], `${at}: TopNav 머리 막대에서 글자 단추 옆은 16(간격 4 + margin 12)`);
      assert.ok(Math.abs(m.cb[0] - m.cb[1]) < 0.5, `${at}: CodeBlock 머리줄의 파일 이름 왼쪽 들임과 「복사」 글자 오른쪽 들임이 같다(${m.cb.join(' / ')})`);
      assert.ok(Math.abs(m.bulk[0] - m.bulk[1]) < 0.5, `${at}: DataTable 일괄 동작 막대의 「N건 고름」 왼쪽 들임과 「선택 해제」 오른쪽 들임이 같다(${m.bulk.join(' / ')})`);

      // DateRangeInput 미리 정한 기간: 고른 기간을 다시 눌러도 다시 열었을 때 눌림 상태가 맞고, ToggleButton 이벤트가 나오지 않는다
      const pres = await page.evaluate(async () => {
        const host = document.getElementById('drp');
        const toggles = []; document.addEventListener('cherrie-toggle-button:change', e => toggles.push(e.target.dataset.preset));
        const wait = () => new Promise(r => setTimeout(r, 250));
        const open = async () => { host.querySelector('.cherrie-date-range-input__open').click(); await wait(); };
        const pick = async k => { host.querySelector(`[data-preset="${k}"]`).click(); await wait(); };
        const state = () => host.querySelector('[data-preset="last7"]').getAttribute('aria-pressed');
        await open(); await pick('last7');
        const afterPick = state();
        await open(); await pick('last7');
        const afterAgain = state();
        await open();
        return { afterPick, afterAgain, reopened: state(), toggles };
      });
      assert.equal(pres.afterAgain, 'true', `${at}: 고른 기간을 다시 눌러도 그 단추의 눌림 상태가 true 로 남는다`);
      assert.equal(pres.reopened, 'true', `${at}: 다시 연 팝오버에서 고른 기간 단추가 눌려 있다`);
      assert.deepEqual(pres.toggles, [], `${at}: 미리 정한 기간 단추는 cherrie-toggle-button:change 를 보내지 않는다`);
      await page.close();
      console.log(`PASS: ${width}px 부품 견본(두 달 달력 제목 가운데, TopNav 글자 단추 간격, CodeBlock·DataTable 좌우 들임, DateRangeInput 미리 정한 기간)`);
    }
  }

  // hover: 글자 단추는 밑줄, 아이콘 도구 단추는 면. 꺼진 글자 단추는 밑줄이 생기지 않는다
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  await page.setContent(doc(row('regular')));
  const hover = async k => { await page.hover(`[data-k="${k}"]`, { force: true }); await page.waitForTimeout(250); return page.evaluate(k => { const s = getComputedStyle(document.querySelector(`[data-k="${k}"]`)); return [s.textDecorationLine, s.backgroundColor]; }, k); };
  const [line, bg] = await hover('text');
  assert.equal(line, 'underline', 'hover 한 글자 단추에 밑줄이 생긴다');
  assert.equal(bg, 'rgba(0, 0, 0, 0)', 'hover 한 글자 단추에 면이 생기지 않는다');
  const [, ghostBg] = await hover('ghost');
  assert.notEqual(ghostBg, 'rgba(0, 0, 0, 0)', 'hover 한 아이콘 도구 단추에 면이 생긴다');
  const [offLine] = await hover('text-aria-off');
  assert.equal(offLine, 'none', '꺼진 글자 단추는 hover 해도 밑줄이 없다');
  console.log('PASS: 글자 단추 hover 밑줄, 아이콘 도구 단추 hover 면, 꺼진 글자 단추 hover');
} finally {
  await browser.close();
}
