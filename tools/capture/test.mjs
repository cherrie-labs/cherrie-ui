import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { audit } from './audit.mjs';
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
} finally { await browser.close(); }
