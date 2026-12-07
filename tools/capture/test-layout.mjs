import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { auditLayout } from './audit.mjs';
import { loadLayoutTokens } from './layout-tokens.mjs';
const tokens = await loadLayoutTokens(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'));
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  await page.setContent(`<!doctype html><style>
    *{box-sizing:border-box}body{margin:0;font:14px/20px Arial}
    .ui-btn{height:40px;display:inline-flex;align-items:center;padding:0 12px;border:0;font:14px/20px Arial}
    .ui-input{height:40px}.ui-toolbar{display:flex;gap:8px;align-items:center}
    .ui-row{display:flex;align-items:center;gap:8px}.ui-icon{width:16px;height:16px;flex:none}
    .ui-list__item{height:40px;padding:8px}.ui-alert{display:flex;align-items:flex-start;gap:8px}
    .pv-row{display:flex;gap:13px;padding:3px}.pv-note{padding:13px}
  </style><body>
    <div class="pv-row"><button class="ui-btn" id="valid">Good</button><span class="pv-note">preview</span></div>
    <button class="ui-btn" id="height" style="height:35px">Bad height</button>
    <button class="ui-btn" id="tolerance" style="height:40.5px">Allowed</button>
    <div class="ui-toolbar" id="row"><input class="ui-input"><button class="ui-btn" style="height:32px">Small</button></div>
    <div class="ui-row" id="aligned"><svg class="ui-icon"></svg><span>Text</span></div>
    <div class="ui-row" id="offset"><svg class="ui-icon" style="transform:translateY(-4px)"></svg><span>Text</span></div>
    <div class="ui-alert" id="firstline"><svg class="ui-icon" style="margin-top:2px"></svg><span>First line<br>Second line</span></div>
    <div class="ui-row" id="spacing" style="gap:13px;padding:5px"><span>Off grid</span></div>
    <div class="ui-row" id="computed" style="padding:calc(8px - 1px)">Calc</div>
    <div class="ui-list" id="repeat"><div class="ui-list__item">One</div><div class="ui-list__item" style="height:48px;padding:12px">Two</div></div>
    <div class="ui-list" id="multi"><div class="ui-list__item">One</div><div class="ui-list__item" style="height:60px">Two<br>lines</div></div>
    <div class="ui-row" style="display:none;height:13px;padding:13px"><button class="ui-btn" style="height:17px">Hidden</button></div>
  </body>`);
  const result = await page.evaluate(auditLayout, tokens);
  const warnings = result.warnings;
  const has = (category,id) => warnings.some(w=>w.category===category && w.selector===`#${id}`);
  assert(has('control-height','height'));
  assert(!has('control-height','valid'));
  assert(!has('control-height','tolerance'));
  assert(has('row-height','row'));
  assert(has('vertical-center','offset'));
  assert(!has('vertical-center','aligned'));
  assert(!has('vertical-center','firstline'), JSON.stringify(warnings.filter(w=>w.selector==='#firstline')));
  assert(has('spacing-calculated','spacing')); // 5 and 13 are one pixel off token grid
  assert(has('spacing-calculated','computed'));
  assert(has('repeated-consistency','repeat'));
  assert(!has('repeated-consistency','multi'));
  assert(warnings.every(w=>!w.classes.includes('pv-')));
  assert(result.checked.spacingElements>0, 'pv wrapper must not erase nested real component checks');
  assert(warnings.every(w=>w.rect && w.selector && w.category));
  assert(warnings.find(w=>w.selector==='#offset').peers.some(p=>p.method==='Range-first-line'));
  const mobile = await page.evaluate(auditLayout,{...tokens,heightOnly:true});
  assert(mobile.warnings.every(w=>w.category==='control-height'));
  assert.equal(mobile.checked.spacingElements,0);
  // align-self 로 가운데를 일부러 벗어난 자식은 세로 중심 비교에서 빠진다. 가운데에 있어야 할 자식이 어긋나면 그대로 경고다
  await page.setContent(`<style>body{margin:0;font:14px/20px Arial}.ui-list__row{display:flex;align-items:center;gap:8px;height:68px}.ui-list__body{display:grid}.ui-list__meta{align-self:flex-start;margin-top:12px}</style><div class="ui-list__row" id="selfstart"><span class="ui-list__body"><span>Title</span><span>Description</span></span><span class="ui-list__meta">09:42</span></div><div class="ui-list__row" id="offcenter"><span class="ui-list__body"><span>Title</span><span>Description</span></span><span class="ui-list__meta" style="align-self:auto;margin-top:24px">09:42</span></div>`);
  const selfStart = (await page.evaluate(auditLayout, tokens)).warnings.filter(w=>w.category==='vertical-center');
  assert(!selfStart.some(w=>w.selector==='#selfstart'), 'align-self:flex-start 자식은 견주지 않는다');
  assert(selfStart.some(w=>w.selector==='#offcenter'), '가운데 정렬 자식이 어긋나면 경고다');
  // 손가락 화면 높이(44px)는 390px 검사(heightOnly)에서만 눈금이다. 넓은 화면 검사에서는 여전히 경고다
  assert(tokens.touchHeights.includes(44), 'tokens.json density.roles 의 touch 값(44px)을 읽는다');
  await page.setContent(`<style>.ui-btn{height:44px;display:inline-flex;border:0}</style><button class="ui-btn" id="touch">Touch</button>`);
  assert(!(await page.evaluate(auditLayout,{...tokens,heightOnly:true})).warnings.some(w=>w.selector==='#touch'), '390 검사에서 44px 단추는 경고가 아니다');
  assert((await page.evaluate(auditLayout, tokens)).warnings.some(w=>w.category==='control-height'&&w.selector==='#touch'), '넓은 화면 검사에서 44px 단추는 경고다');
  // Composite wrappers still participate in the same toolbar row.
  await page.setContent(`<style>*{box-sizing:border-box}.ui-toolbar{display:flex;align-items:center;gap:8px}.ui-input{height:40px}.ui-btn{height:32px}</style><div class="ui-toolbar" id="nested"><div class="ui-input-wrap"><input class="ui-input"></div><div class="ui-button-group"><button class="ui-btn">Small</button></div></div>`);
  assert((await page.evaluate(auditLayout, tokens)).warnings.some(w=>w.category==='row-height'&&w.selector==='#nested'));
  // Padding-only changes are caught even when explicit heights remain equal.
  await page.setContent(`<style>.ui-list__item{box-sizing:border-box;height:40px;padding:8px}</style><div class="ui-list" id="padding"><div class="ui-list__item">One</div><div class="ui-list__item" style="padding:12px">Two</div></div>`);
  assert((await page.evaluate(auditLayout, tokens)).warnings.some(w=>w.category==='repeated-consistency'&&w.selector==='#padding'));
  // A clipped second line must not turn a two-line body into a one-line label.
  await page.setContent(`<style>body{margin:0;font:14px/20px Arial}.ui-scroll-area{height:30px;overflow:hidden}.ui-list__row{display:flex;align-items:center;height:60px;gap:8px}.ui-list__body{display:grid;height:40px}.ui-list__meta{height:20px}</style><div class="ui-scroll-area"><div class="ui-list__row" id="clipped"><span class="ui-list__body"><span>First</span><span>Second</span></span><span class="ui-list__meta">Meta</span></div></div>`);
  assert(!(await page.evaluate(auditLayout, tokens)).warnings.some(w=>w.category==='vertical-center'&&w.selector==='#clipped'));
  // Logical auto margins belong to calculated-layout warnings, not raw tokens.
  await page.setContent('<div class="ui-container" id="logical" style="width:500px;margin-inline:auto">Centered</div>');
  const logical = await page.evaluate(auditLayout, tokens);
  assert(logical.warnings.some(w=>w.category==='spacing-calculated'&&w.selector==='#logical'));
  assert(!logical.warnings.some(w=>w.category==='spacing-grid'&&w.selector==='#logical'));
  // A non-token spacing value at least two pixels away gets the raw-grid bucket.
  await page.setContent('<div class="ui-example" id="raw" style="padding:28px">Raw</div>');
  assert((await page.evaluate(auditLayout, tokens)).warnings.some(w=>w.category==='spacing-grid'&&w.selector==='#raw'));
  console.log('PASS: 5 layout checks · first-line text · 0.5/1px thresholds · multiline/hidden/preview exclusions · mobile height only');
} finally { await browser.close(); }
