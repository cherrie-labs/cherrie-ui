import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { audit } from './audit.mjs';
import { eagerImagesInit, loadImages } from './images.mjs';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 900 } });
  await page.setContent(`<html style="background:white"><body style="margin:0;background:white;color:black"><div id="good">검정 글자</div><div id="bad" style="color:rgb(200 200 200)">흐린 글자</div><div id="transparent" style="background:rgba(0,0,0,.5);color:white">반투명 배경</div><div style="display:none;color:#eee">숨김</div><div style="height:0;overflow:hidden"><span>잘린 글자</span></div><div style="opacity:0">투명 글자</div><div style="position:absolute;clip:rect(0,0,0,0);width:1px;height:1px;overflow:hidden">낭독 전용</div><button disabled style="color:#eee">꺼진 단추</button><div aria-disabled="true" style="color:#eee">꺼진 영역</div><input placeholder="힌트" style="color:#eee"><div id="large" style="font-size:24px;color:#888">큰 글자</div><div id="bold" style="font-size:19px;font-weight:700;color:#888">굵은 글자</div><div id="small" style="font-size:18px;font-weight:700;color:#888">작은 글자</div><div id="oklch" style="color:oklch(90% .03 240)">OKLCH</div><div id="p3" style="color:color(display-p3 .8 .8 .8)">P3</div><label style="color:#eee"><input type="checkbox" disabled><span>꺼진 체크 이름</span></label><label for="disabled-input" style="color:#eee">꺼진 칸 이름</label><input id="disabled-input" disabled><div data-ui="fixture"><input disabled value="5"><span style="color:#eee">꺼진 단위</span></div><i data-icon="missing"></i><div style="width:450px">넓음</div></body></html>`);
  const result = await page.evaluate(audit);
  const ids = result.contrast.map(r => r.selector);
  assert.deepEqual(ids.sort(), ['#bad', '#transparent', '#small', '#oklch', '#p3'].sort());
  assert.equal(result.overflow.scrollWidth, 450);
  assert.equal(result.icons.length, 1);
  assert.equal(result.blank, null);
  assert(result.contrast.find(r=>r.selector==='#transparent').ratio > 3.8);
  await page.setContent('<body style="margin:0"><div style="height:100px"></div></body>');
  assert.equal((await page.evaluate(audit)).blank.visibleCharacters, 0);
  await page.setContent('<!doctype html><body style="margin:0;height:20px"><span>짧음</span></body>');
  assert((await page.evaluate(audit)).blank.bodyHeight < 40);
  await page.setContent('<body style="margin:0;background:rgb(20 20 20);height:100px"><div style="color:white">밝은 글자</div></body>');
  assert.equal((await page.evaluate(audit)).contrast.length, 0);
  console.log('PASS: 대비·투명 배경·크기 기준·비활성·숨김·OKLCH·P3·넘침·아이콘·빈 화면');

  // 지연 로딩 사진: load 뒤에 그려진 사진과 스크롤 칸 깊숙한 사진도 찍기 전에 불러온다
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
  const fixture = `<!doctype html><body style="margin:0"><div id="view"></div><div style="height:300px;overflow:auto" id="scroller"><div style="height:6000px"></div><img id="deep" loading="lazy" src="http://fixture.test/deep.png" width="10" height="10"></div>
<div style="height:5000px"></div><iframe id="frame" loading="lazy" src="http://fixture.test/frame.html" width="100" height="50"></iframe>
<script>window.scrolls = 0; addEventListener('scroll', () => { window.scrolls++; }, true);
setTimeout(() => { document.getElementById('view').innerHTML = '<div style="height:8000px"></div><img id="late" loading="lazy" src="http://fixture.test/late.png" width="10" height="10">'; }, 300);</script></body>`;
  const lazyContext = await browser.newContext({ viewport: { width: 390, height: 600 } });
  await lazyContext.route('http://fixture.test/**', route => route.request().url().endsWith('.png')
    ? route.fulfill({ body: png, contentType: 'image/png' })
    : route.fulfill({ body: route.request().url().endsWith('frame.html') ? '<p>frame</p>' : fixture, contentType: 'text/html' }));
  const plain = await lazyContext.newPage();
  await plain.goto('http://fixture.test/page.html', { waitUntil: 'load' });
  await plain.waitForFunction(() => document.getElementById('late'));
  assert.equal(await plain.evaluate(() => document.getElementById('late').naturalWidth), 0, '바탕 조건: 화면 밖 lazy 사진은 아직 안 불렀다');
  const plainResult = await loadImages(plain, { timeout: 5000 });
  assert.deepEqual(plainResult, { total: 2, pending: [], frames: 1, framesPending: [] });
  assert.equal(await plain.evaluate(() => document.getElementById('frame').contentDocument.body.textContent), 'frame', '화면 밖 lazy iframe 도 불러온다');
  // 스크롤에 반응하는 쪽 상태(목차 현재 절, 스크롤 때 닫히는 메뉴)를 바꾸지 않도록 쪽과 칸을 스크롤하지 않는다
  assert.deepEqual(await plain.evaluate(() => [window.scrolls, scrollY, document.getElementById('scroller').scrollTop]), [0, 0, 0], '스크롤하지 않는다');
  await lazyContext.addInitScript(eagerImagesInit);
  const early = await lazyContext.newPage();
  await early.goto('http://fixture.test/page.html', { waitUntil: 'load' });
  await early.waitForFunction(() => document.getElementById('late'));
  assert.deepEqual(await early.evaluate(() => [...document.images, ...document.querySelectorAll('iframe')].map(i => i.loading)), ['eager', 'eager', 'eager']);
  await early.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth > 0), null, { timeout: 5000 });
  await lazyContext.close();
  console.log('PASS: 지연 로딩 사진·iframe(load 뒤에 그린 사진·스크롤 칸 안 사진·화면 밖 iframe, 스크롤 없음)');
} finally { await browser.close(); }
