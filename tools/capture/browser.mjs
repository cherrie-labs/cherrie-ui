// 캡처·시험이 쓰는 브라우저 하나를 띄운다.
// Playwright 전용 창 없는 브라우저(chromium-headless-shell)를 쓴다. 설치된 Google Chrome 은 창 없는 모드여도
// macOS 에서 켜질 때마다 Dock 아이콘·창이 잠깐 나타나고, 띄우는 데도 더 오래 걸린다.
// 전용 브라우저가 없으면 설치 명령을 알리고, 그동안은 설치된 Chrome 으로 대신 띄운다.
//
// 남은 브라우저 정리: 캡처를 강제로 끝내면(kill -9, 시간 초과) Node 만 죽고 브라우저는 남는다. 2026-12-08 에
// 이렇게 남은 브라우저가 25개, 길게는 6시간째 떠 있었다. 그래서 처음 띄울 때 부모가 이미 죽은(PPID 1)
// 전용 브라우저 주 프로세스를 먼저 끈다. 사용자의 Chrome 은 건드리지 않는다(ms-playwright 경로만).
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const INSTALL = 'node tools/capture/node_modules/playwright-core/cli.js install chromium-headless-shell';
let warned = false;
let reaped = false;
// 띄운 브라우저가 어느 쪽인지: 'headless-shell'(전용) 또는 'chrome'(설치된 Chrome 대체). browserKind 로 읽는다
const kinds = new WeakMap();

function reapOrphans() {
  if (reaped || process.platform === 'win32') return;
  reaped = true;
  try {
    const out = execFileSync('ps', ['-eo', 'pid=,ppid=,args='], { encoding: 'utf8' });
    for (const line of out.split('\n')) {
      const m = line.trim().match(/^(\d+)\s+(\d+)\s+(.*)$/);
      if (!m || m[2] !== '1') continue;
      if (!/ms-playwright\/chromium_headless_shell-[^/]+\/.*headless_shell /.test(m[3]) || / --type=/.test(m[3])) continue;
      try { process.kill(Number(m[1])); } catch { /* 이미 끝남 */ }
    }
  } catch { /* ps 가 없으면 건너뛴다 */ }
}

// 캡처는 Chrome 일 때만 찍기를 한 줄로 세운다(capture.mjs shotLock). 전용 브라우저는 동시에 찍어도 그림이 섞이지 않았다
export function browserKind(browser) {
  return kinds.get(browser) || 'unknown';
}

// ARMATURA_BROWSER=chrome 이면 처음부터 설치된 Chrome 으로 띄운다(대체 경로 시험용)
export async function launchBrowser(options = {}) {
  reapOrphans();
  if (process.env.ARMATURA_BROWSER === 'chrome' && !options.channel) options = { ...options, channel: 'chrome' };
  const kind = options.channel ? String(options.channel) : 'headless-shell';
  try {
    const browser = await chromium.launch({ headless: true, ...options });
    kinds.set(browser, kind);
    return browser;
  } catch (error) {
    if (!/Executable doesn't exist/.test(String(error?.message))) throw error;
    if (!warned) {
      warned = true;
      console.warn(`전용 창 없는 브라우저가 없어 설치된 Chrome 으로 띄웁니다. 설치: ${INSTALL}`);
    }
    const browser = await chromium.launch({ channel: 'chrome', headless: true, ...options });
    kinds.set(browser, 'chrome');
    return browser;
  }
}
