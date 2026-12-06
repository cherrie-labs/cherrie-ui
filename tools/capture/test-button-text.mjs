// 글자 단추(ui-btn--text)와 아이콘 도구 단추(ui-btn--ghost) 시험. 빌드된 tokens.css·components/bundle.css 를 쓴다(python3 scripts/build_tokens.py · build_bundle.py 먼저).
// 세 밀도 × 1200 · 390px 에서 단추 줄(취소 글자 단추 + 저장 주 단추)의 글자 단추 글자가 위 문단과 같은 x 에서 시작하는지,
// 두 단추의 높이와 세로 가운데가 같은지, 크기 변형(--sm·--xs)에서도 좌우 여백이 0 인지, 나란히 붙은 글자 단추 사이와 부품 바닥의 글자 단추 옆이 16 인지, ui-cluster 안에서는 간격을 바꾸지 않는지 잰다.
// 아이콘 도구 단추는 control-icon 정사각인지, 꺼진 글자 단추·아이콘 도구 단추의 바탕이 투명하고 테두리 두께가 0 인지,
// 꺼진 주·보조 단추는 회색 상자(surface-sunken)를 그대로 갖는지, 글자 단추 hover 가 밑줄인지, 390px 에서 누를 영역이 44px 이상인지 본다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tokens = await fs.readFile(path.join(root, 'tokens.css'), 'utf8');
const css = await fs.readFile(path.join(root, 'components/bundle.css'), 'utf8');

const row = d => `<section data-density="${d}" id="r-${d}" class="ui-stack ui-stack--16">
  <p class="ui-text" data-k="lead">바꾼 내용은 저장해야 팀에 보입니다.</p>
  <div class="ui-cluster ui-cluster--group">
    <button type="button" class="ui-btn ui-btn--text" data-k="text">취소</button>
    <button type="button" class="ui-btn ui-btn--primary" data-k="primary">저장</button>
  </div>
  <div class="ui-cluster ui-cluster--group">
    <button type="button" class="ui-btn ui-btn--ghost" data-k="ghost" aria-label="더보기">⋮</button>
    <button type="button" class="ui-btn ui-btn--secondary" data-k="secondary">초대 보내기</button>
  </div>
  <div class="ui-list__actions">
    <button type="button" class="ui-btn ui-btn--text ui-btn--sm" data-k="text-sm">다시 보내기</button>
    <button type="button" class="ui-btn ui-btn--text ui-btn--xs" data-k="text-xs">빼기</button>
    <button type="button" class="ui-btn ui-btn--text" data-k="text-short">닫기</button>
  </div>
  <div class="ui-cluster">
    <button type="button" class="ui-btn ui-btn--text" disabled data-k="text-off">취소</button>
    <button type="button" class="ui-btn ui-btn--ghost" disabled data-k="ghost-off" aria-label="삭제">×</button>
    <button type="button" class="ui-btn ui-btn--text" aria-disabled="true" data-k="text-aria-off">취소</button>
    <button type="button" class="ui-btn ui-btn--primary" disabled data-k="primary-off">저장</button>
    <button type="button" class="ui-btn ui-btn--secondary" disabled data-k="secondary-off">초대 보내기</button>
  </div>
  <div class="ui-form-layout__actions">
    <button type="button" class="ui-btn ui-btn--text" data-k="foot-text">취소</button>
    <button type="button" class="ui-btn ui-btn--primary" data-k="foot-primary">저장</button>
  </div>
  <div class="ui-cluster" data-k="cluster"><button type="button" class="ui-btn ui-btn--text" data-k="cl-a">취소</button><button type="button" class="ui-btn ui-btn--text" data-k="cl-b">닫기</button></div>
  <div class="ui-form-layout__actions">
    <button type="button" class="ui-btn ui-btn--secondary" data-k="foot-a">임시 저장</button>
    <button type="button" class="ui-btn ui-btn--primary" data-k="foot-b">저장</button>
  </div>
</section>`;

const doc = body => `<!doctype html><html><head><style>${tokens}
${css}</style></head><body class="ui-root" style="margin:0;padding:16px">${body}</body></html>`;

const DENSITIES = ['compact', 'regular', 'spacious'];
const ICON = { 1200: { compact: 32, regular: 40, spacious: 40 }, 390: { compact: 32, regular: 40, spacious: 40 } };

const browser = await chromium.launch({ channel: 'chrome', headless: true });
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
          clusterGap: [box('cl-b').left - box('cl-a').right, getComputedStyle(el('cluster')).getPropertyValue('--gap-item').trim()],
          footBoxGap: box('foot-b').left - box('foot-a').right,
          boxGap: box('primary').left - box('text').right,
          groupGap: getComputedStyle(el('primary').parentElement).getPropertyValue('--gap-group').trim(),
          pad: ['text', 'text-sm', 'text-xs'].map(k => [cs(k).paddingLeft, cs(k).paddingRight]),
          off: ['text-off', 'ghost-off', 'text-aria-off'].map(k => [cs(k).backgroundColor, cs(k).borderTopWidth, cs(k).borderLeftWidth, cs(k).color]),
          offColor: getComputedStyle(document.documentElement).getPropertyValue('--text-disabled'),
          boxed: ['primary-off', 'secondary-off'].map(k => [cs(k).backgroundColor, cs(k).borderTopWidth]),
          sunken: (() => { const p = document.createElement('i'); p.style.color = 'var(--surface-sunken)'; sec.append(p); const c = getComputedStyle(p).color; p.remove(); return c; })(),
          disabledInk: (() => { const p = document.createElement('i'); p.style.color = 'var(--text-disabled)'; sec.append(p); const c = getComputedStyle(p).color; p.remove(); return c; })(),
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
      assert.equal(`${m.clusterGap[0]}px`, m.clusterGap[1], `${at}: ui-cluster 안 글자 단추 사이는 제품이 고른 간격(gap-item) 그대로`);
      assert.equal(m.footGap, 16, `${at}: 폼 바닥에서 글자 단추와 주 단추 사이는 16`);
      assert.equal(m.footBoxGap, 8, `${at}: 글자 단추가 없는 폼 바닥은 단추 사이 8 그대로`);
      assert.equal(`${m.boxGap}px`, m.groupGap, `${at}: 글자 단추와 주 단추 사이는 묶음 간격(gap-group) 그대로`);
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
        for (const [content, w, h] of m.hit) {
          assert.notEqual(content, 'none', `${at}: 글자 단추·xs·아이콘 도구 단추에 누를 영역(::after)이 있다`);
          assert.ok(w >= 44 && h >= 44, `${at}: 누를 영역이 44×44px 이상(${w}×${h})`);
        }
      }
    }
    await page.close();
    console.log(`PASS: ${width}px 세 밀도의 단추 줄 시작선·세로 가운데, 아이콘 도구 단추 정사각, 꺼짐 모양${width === 390 ? ', 누를 영역 44px' : ''}`);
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
