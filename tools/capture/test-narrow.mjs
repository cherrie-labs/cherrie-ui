// 좁은 폭 검사(auditNarrow) 시험. 판정 셋(칸 넘침·누름 높이·390px 수렴)마다 걸려야 하는 견본(양성)과 걸리면 안 되는 견본(음성)을 함께 둔다.
// 부품 CSS 없이 손으로 짠 견본만 쓴다. 판정이 부품 규칙이 아니라 좌표·계산값만 보는지 확인하려는 것이다.
import assert from 'node:assert/strict';
import { launchBrowser } from './browser.mjs';
import { auditNarrow, NARROW_GATES } from './audit.mjs';

const css = `*{box-sizing:border-box}body{margin:0;padding:16px;font:16px/24px Arial}
  .box{position:relative;width:200px;margin-bottom:16px}
  .box .cherrie-input{width:100%;height:44px;padding:0 80px 0 12px;font:16px Arial;border:1px solid #888}
  .box .cherrie-btn{position:absolute;top:6px;width:32px;height:32px;padding:0;border:0}
  .cell{display:grid;width:150px;margin-bottom:16px}
  .cherrie-number-input{display:flex;height:44px;border:1px solid #888}
  .cherrie-number-input__btn{width:42px;border:0;padding:0}
  .cherrie-number-input__input{width:60px;border:0;padding:0 8px;font:16px Arial}
  .row{min-height:32px}
  .cherrie-btn{height:32px}`;
const html = `<!doctype html><style>${css}</style><body>
  <!-- 칸 넘침: 값이 칸보다 길다(양성) / 짧다(음성) -->
  <div class="box"><input class="cherrie-input" id="long" value="2026년 10월 17일 (토) 오후 2:30"></div>
  <div class="box"><input class="cherrie-input" id="short" value="10-17"></div>
  <!-- 칸 넘침: 안쪽 여백이 단추 자리를 비우지 않아 값 글자와 단추가 겹친다(양성) / 비운다(음성) -->
  <div class="box"><input class="cherrie-input" id="under" style="padding-right:12px" value="2026-10-17"><button class="cherrie-btn" style="left:60px" aria-label="지우기"></button></div>
  <div class="box"><input class="cherrie-input" id="clear" value="2026-10-17"><button class="cherrie-btn" style="right:4px" aria-label="지우기"></button></div>
  <!-- 칸 넘침: 숫자 입력이 놓인 칸(150px)보다 넓다(양성) / 칸 안에 든다(음성) / 가로로 미는 상자 안(음성) -->
  <div class="cell"><div class="cherrie-number-input" id="wide" style="width:220px"><button class="cherrie-number-input__btn">-</button><input class="cherrie-number-input__input" value="3"><button class="cherrie-number-input__btn">+</button></div></div>
  <div class="cell"><div class="cherrie-number-input" id="fits"><button class="cherrie-number-input__btn">-</button><input class="cherrie-number-input__input" value="3"><button class="cherrie-number-input__btn">+</button></div></div>
  <div style="width:150px;overflow-x:auto"><div style="display:grid;width:150px"><div class="cherrie-number-input" id="scrolled" style="width:220px"><button class="cherrie-number-input__btn">-</button><input class="cherrie-number-input__input" value="3"><button class="cherrie-number-input__btn">+</button></div></div></div>
  <!-- 칸 넘침: 세로로 미는 상자(서랍 본문)는 넘침을 가린다. 빼지 않는다(양성) -->
  <div style="width:150px;overflow:auto;height:80px"><div style="display:grid;width:150px"><div class="cherrie-number-input" id="drawer" style="width:220px"><button class="cherrie-number-input__btn">-</button><input class="cherrie-number-input__input" value="3"><button class="cherrie-number-input__btn">+</button></div><div style="height:200px"></div></div></div>
  <!-- 누름 높이: 32px 단추(양성) / ::after 로 44px 까지 넓힌 단추(음성) / 꺼진 단추(음성) / 이유 붙여 뺀 단추(음성) -->
  <button class="cherrie-btn" id="small">작음</button>
  <button class="cherrie-btn" id="extended" style="position:relative">넓힘</button>
  <button class="cherrie-btn" id="off" disabled>꺼짐</button>
  <button class="cherrie-btn" id="skipped" data-audit-skip="누름 높이: 시험용 견본">뺌</button>
  <button class="cherrie-btn" id="noreason" data-audit-skip="누름 높이:">이유 없음</button>
  <style>#extended::after{content:"";position:absolute;inset:-6px 0}#extended{border:0}</style>
  <!-- 누름 높이: 틀 안 칸은 틀 높이로 잰다(음성) -->
  <div class="cherrie-number-input" id="framed" style="width:150px"><button class="cherrie-number-input__btn" style="height:42px" id="framed-btn">-</button><input class="cherrie-number-input__input" value="3"></div>
  <!-- 누름 높이: 묶음 안 라디오 행 24px(양성) -->
  <fieldset class="cherrie-choice-group" style="border:0;padding:0"><label class="cherrie-radio" id="radio" style="display:flex"><input type="radio">월간</label></fieldset>
  <!-- 390px 수렴(미리보기): 32px 목록 행(양성) / 44px 행(음성) -->
  <div class="cherrie-list"><div class="cherrie-list__row row" id="row32">짧은 행</div><div class="cherrie-list__row" id="row44" style="min-height:44px">긴 행</div></div>
</body>`;

const browser = await launchBrowser();
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 900 } });
  await page.setContent(html);
  const result = await page.evaluate(auditNarrow, { preview: true });
  assert.deepEqual(result.gates, NARROW_GATES);
  const hit = (category, id) => result.warnings.some(w => w.category === category && w.selector.endsWith('#' + id));
  // 칸 넘침
  assert(hit('칸 넘침', 'long'), '값이 칸보다 긴 입력');
  assert(!hit('칸 넘침', 'short'), '짧은 값');
  assert(hit('칸 넘침', 'under'), '단추와 겹친 값');
  assert(!hit('칸 넘침', 'clear'), '단추 자리를 비운 값');
  assert(hit('칸 넘침', 'wide'), '칸보다 넓은 숫자 입력');
  assert(!hit('칸 넘침', 'fits'), '칸 안 숫자 입력');
  assert(!hit('칸 넘침', 'scrolled'), '가로로 미는 상자 안');
  assert(hit('칸 넘침', 'drawer'), '세로로 미는 상자 안은 빼지 않는다');
  // 누름 높이
  assert(hit('누름 높이', 'small'), '32px 단추');
  assert(!hit('누름 높이', 'extended'), '::after 로 넓힌 단추');
  assert(!hit('누름 높이', 'off'), '꺼진 단추');
  assert(!hit('누름 높이', 'skipped'), '이유 붙여 뺀 단추');
  assert(result.skipped.some(s => s.judgment === '누름 높이' && s.reason === '시험용 견본'));
  assert(result.warnings.some(w => w.category === '건너뛰기 이유 없음'), '이유 없는 건너뛰기는 실패');
  assert(!hit('누름 높이', 'framed-btn'), '틀 안 칸은 틀 높이');
  assert(hit('누름 높이', 'radio'), '24px 라디오 행');
  // 390px 수렴
  assert(hit('390px 수렴', 'row32'), '32px 목록 행');
  assert(!hit('390px 수렴', 'row44'), '44px 목록 행');
  console.log('PASS: 390 — 칸 넘침(긴 값·단추 겹침·칸 밖·세로 스크롤 상자) · 누름 높이(::after·꺼짐·건너뛰기·틀) · 390px 수렴');

  // 넓은 폭: 누름 높이·390px 수렴은 재지 않고, 칸 넘침은 잰다
  await page.setViewportSize({ width: 1200, height: 900 });
  const wide = await page.evaluate(auditNarrow, { preview: true });
  assert(!wide.warnings.some(w => w.category === '누름 높이' || w.category === '390px 수렴'), '600px 이상에서는 누름 높이·390px 수렴을 재지 않는다');
  assert(wide.warnings.some(w => w.category === '칸 넘침' && w.selector.endsWith('#long')), '칸 넘침은 모든 폭');
  // 샘플 사이트(preview: false)에서는 390px 수렴을 auditPage 가 잰다
  await page.setViewportSize({ width: 390, height: 900 });
  const sample = await page.evaluate(auditNarrow, { preview: false });
  assert(!sample.warnings.some(w => w.category === '390px 수렴'));
  console.log('PASS: 1200 — 칸 넘침만 · 샘플은 390px 수렴을 auditPage 에 맡긴다');
} finally {
  await browser.close();
}
