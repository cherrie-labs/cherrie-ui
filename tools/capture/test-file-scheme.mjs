// 문서 사이트(examples/sample-site/system/)의 모든 쪽을 file:// 로 열어, 쪽과 그 안 iframe 이 저장소 파일을 부르는지 시험한다.
//   node tools/capture/test-file-scheme.mjs
// 이 사이트는 파일로 여는 것이 기본인데 캡처(capture.mjs)와 쪽 시험은 http 서버로 연다. http 에서는 출처가 불투명한 문서
// (sandbox srcdoc iframe 등)도 저장소 파일을 부를 수 있어, file:// 에서만 막히는 결함을 놓친다(2026-12-08 「놀이터는 css 적용 안 됨」:
// 놀이터 미리보기가 tokens.css · bundle.css · bundle.js 를 부르지 못해 꾸밈 없는 글만 보였다).
// 본다(1440px, 바깥 주소는 막는다):
// - 콘솔 「Not allowed to load local resource」 0(쪽과 모든 iframe).
// - 문서가 있는 iframe 마다 tokens.css(--cherrie-bg)가 실리고 .cherrie-btn--primary 바탕이 투명이 아니다.
// - 템플릿 쪽 「크게 열기」 대화상자의 미리보기 iframe 도 같다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launchBrowser } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const site = path.join(root, 'examples/sample-site/system');
const pages = (await fs.readdir(site)).filter(f => f.endsWith('.html')).sort();
// 주소 조건이 있어야 iframe 이 생기는 쪽: 컴포넌트 상세(예시 틀)·놀이터 템플릿
const extra = ['component.html?name=Button', 'component.html?name=TemplateDashboard', 'playground.html?template=TemplateGallery'];
const LOCAL_BLOCKED = /Not allowed to load local resource/;

const browser = await launchBrowser();
let checks = 0;
async function visit(url, act) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'light', locale: 'ko-KR' });
  await ctx.route(/^https?:\/\//, r => r.abort());
  const page = await ctx.newPage();
  const blocked = [];
  page.on('console', m => { if (LOCAL_BLOCKED.test(m.text())) blocked.push(m.text()); });
  await page.goto(pathToFileURL(path.join(site, url.split('?')[0])).href + (url.includes('?') ? `?${url.split('?')[1]}` : ''), { waitUntil: 'load' });
  await page.waitForFunction(() => !document.querySelector('#view .cherrie-skeleton'), null, { timeout: 15000 }).catch(() => {});
  if (act) await act(page);
  await page.waitForTimeout(1200);
  const frames = page.frames().filter(f => f !== page.mainFrame());
  const bad = [];
  for (const f of frames) {
    const r = await f.evaluate(() => {
      if (!document.body || location.href === 'about:blank') return null;
      const b = document.createElement('button');
      b.className = 'cherrie-btn cherrie-btn--primary';
      document.body.appendChild(b);
      const bg = getComputedStyle(b).backgroundColor;
      b.remove();
      return { url: location.href.slice(-60), token: getComputedStyle(document.documentElement).getPropertyValue('--cherrie-bg').trim(), bg };
    }).catch(() => null);
    if (r && (!r.token || r.bg === 'rgba(0, 0, 0, 0)')) bad.push(`${r.url}: --cherrie-bg「${r.token}」 단추 바탕 ${r.bg}`);
  }
  assert.deepEqual(blocked, [], `file:// ${url}: 막힌 파일 불러오기 0`);
  assert.deepEqual(bad, [], `file:// ${url}: iframe 에 Armatura CSS 가 실린다`);
  checks += 2;
  await ctx.close();
  return frames.length;
}
try {
  let framed = 0;
  for (const p of [...pages, ...extra]) framed += (await visit(p)) > 0 ? 1 : 0;
  // 템플릿 쪽: 첫 카드의 「크게 열기」 대화상자
  const n = await visit('templates.html', async page => {
    await page.locator('#view button:has-text("크게 열기")').first().click();
    await page.waitForSelector('.app-tpl-view__frame', { timeout: 5000 });
  });
  assert.ok(n > 0, '템플릿 크게 보기 대화상자에 미리보기 iframe 이 있다');
  checks++;
  console.log(`test-file-scheme: ${pages.length + extra.length + 1}쪽(iframe 있는 쪽 ${framed + 1}) ${checks}개 통과`);
} finally {
  await browser.close();
}
