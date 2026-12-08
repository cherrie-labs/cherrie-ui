// 찍기 전 기다리기. 예전에는 글꼴 준비 뒤 쪽마다 2초를 고정으로 쉬었다(1,650장이면 약 7분이 기다리기만 했다).
// 이제는 쪽이 조용해질 때까지만 기다린다. 조용하다는 것은 아래 셋이 모두 0 인 상태가 두 번 이어진 것이다(사이에 requestAnimationFrame 두 번).
//  - 기다리는 타이머: 쪽 스크립트가 건 setTimeout 중 지연이 2초 이하이고 기다림 시작 2초 안에 울릴 것.
//    샘플 사이트는 데이터를 서버 응답처럼 setTimeout(…, 300) 뒤에 넘겨 그린다(assets/data/generate.js). 2초 넘게 걸린 타이머는
//    예전에도 찍은 뒤에 울렸으므로 세지 않는다. 1초마다 다시 거는 시계도 2초가 지나면 세지 않는다
//  - 기다리는 requestAnimationFrame: 기다림 시작 2초 안에만 센다. 문서 사이트는 앵커 대상까지 450ms 동안 프레임마다 다시 굴린다(foundations.js)
//  - 끝나는 애니메이션·전환(document.getAnimations, 모든 frame): 2초 안에 끝날 것만 센다
//  - 1초 안에 난 스크롤: 쪽 스크립트가 가로 목록 등을 굴리면 겹쳐 뜨는 스크롤 막대가 잠깐 보였다가 사라진다(문서 사이트 API 쪽 700px 에서 찍혔다)
//  - 아직 끝나지 않은 요청(capture.mjs 가 page 의 request 이벤트로 센다)
// 조용해진 뒤에도 반복 애니메이션(iterations: Infinity)이 돌고 있으면 예전처럼 기다림 시작 2초 뒤의 프레임을 찍는다.
// 상한은 3초다. 상한에 걸리면 timedOut 을 남기고 그대로 찍는다.

export const SETTLE_WINDOW = 2000;
export const SETTLE_CAP = 3000;

// context.addInitScript 로 쪽 스크립트보다 먼저 건다. 쪽의 setTimeout 을 감싸 울릴 시각을 적어 둔다.
// 캡처 도구가 page.evaluate 안에서 거는 긴 타이머(글꼴 10초·사진 10초 상한)는 지연이 2초를 넘어 세지 않는다
export function settleInit() {
  const pending = new Map();
  const set = window.setTimeout, clear = window.clearTimeout;
  window.setTimeout = function (handler, delay, ...rest) {
    if (typeof handler !== 'function') return set.call(window, handler, delay, ...rest);
    const wait = Number(delay) || 0;
    let id;
    id = set.call(window, function (...a) { pending.delete(id); return handler.apply(this, a); }, delay, ...rest);
    if (wait <= 2000) pending.set(id, Date.now() + wait);
    return id;
  };
  window.clearTimeout = function (id) { pending.delete(id); return clear.call(window, id); };
  const frames = new Set(), raf = window.requestAnimationFrame, caf = window.cancelAnimationFrame;
  window.requestAnimationFrame = function (callback) {
    let id;
    id = raf.call(window, time => { frames.delete(id); return callback(time); });
    frames.add(id);
    return id;
  };
  window.cancelAnimationFrame = function (id) { frames.delete(id); return caf.call(window, id); };
  let scrolled = 0;
  window.addEventListener('scroll', () => { scrolled = Date.now(); }, { capture: true, passive: true });
  Object.defineProperty(window, '__armaturaScrolled', { get: () => scrolled });
  Object.defineProperty(window, '__armaturaTimers', { value: pending });
  Object.defineProperty(window, '__armaturaFrames', { value: frames });
}

// 한 frame 의 바쁜 정도. limit 는 기다림 시작 + 2초(Date.now 기준)
function settleState(limit) {
  const now = Date.now();
  const timers = (window.__armaturaTimers ? [...window.__armaturaTimers.values()].filter(due => due <= limit).length : 0)
    + (window.__armaturaFrames && now <= limit ? window.__armaturaFrames.size : 0)
    + (now <= limit && now - (window.__armaturaScrolled || 0) < 1000 ? 1 : 0);
  let finite = 0, infinite = 0;
  for (const a of document.getAnimations()) {
    if (a.playState !== 'running') continue;
    const t = a.effect?.getComputedTiming();
    if (!t) continue;
    if (t.iterations === Infinity) { infinite++; continue; }
    const left = (t.endTime - (t.localTime ?? 0)) / Math.abs(a.playbackRate || 1);
    if (now + left <= limit) finite++;
  }
  return { timers, finite, infinite };
}

function frames() {
  return new Promise(resolve => {
    const t = setTimeout(resolve, 200);
    requestAnimationFrame(() => requestAnimationFrame(() => { clearTimeout(t); resolve(); }));
  });
}

// 쪽이 조용해질 때까지 기다린다. requests 는 끝나지 않은 요청의 Set(capture.mjs 가 채운다)
export async function settle(page, requests) {
  const start = Date.now(), limit = start + SETTLE_WINDOW;
  let quiet = 0, infinite = 0, busy = null, timedOut = false;
  for (;;) {
    const states = await Promise.all(page.frames().map(f => f.evaluate(settleState, limit).catch(() => null)));
    const sum = k => states.reduce((n, s) => n + (s?.[k] || 0), 0);
    // 반복 애니메이션은 조용해진 때의 것만 센다. 데이터를 기다리는 동안 잠깐 도는 뼈대(Skeleton)·회전 표시는 찍는 화면에 없다
    infinite = sum('infinite');
    busy = { timers: sum('timers'), animations: sum('finite'), requests: requests.size };
    if (!busy.timers && !busy.animations && !busy.requests) { if (++quiet >= 2) break; }
    else quiet = 0;
    if (Date.now() - start >= SETTLE_CAP) { timedOut = true; break; }
    await page.evaluate(frames).catch(() => {});
  }
  if (infinite) {
    const left = start + SETTLE_WINDOW - Date.now();
    if (left > 0) await page.waitForTimeout(left);
  }
  await page.evaluate(frames).catch(() => {});
  return { ms: Date.now() - start, infinite, ...(timedOut ? { timedOut, busy } : {}) };
}
