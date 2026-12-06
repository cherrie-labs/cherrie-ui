// 지연 로딩(loading="lazy") 사진과 iframe 을 찍기 전에 모두 불러온다.
// 샘플은 데이터를 받은 뒤(load 이벤트 뒤) view.innerHTML 로 사진을 그리므로, load 직후 한 번 eager 로 바꾸는 것으로는 늦게 들어온 사진을 놓친다.
// 1) eagerImagesInit: 쪽 스크립트보다 먼저 돌며, 문서에 들어오는 모든 img·iframe 을 그 자리에서 eager 로 바꾼다(context.addInitScript 로 건다).
// 2) loadImages: 찍기 직전에 남은 lazy 사진·iframe 을 eager 로 바꾸고, 사진은 decode, iframe 은 load 될 때까지 기다린다.
// 쪽을 스크롤하지 않는다. 스크롤하면 목차의 현재 절 표시나 스크롤 때 닫히는 메뉴처럼 스크롤에 반응하는 상태가 바뀐 채로 찍힌다.

export function eagerImagesInit() {
  const lazy = 'img[loading="lazy"], iframe[loading="lazy"]';
  const eager = node => {
    if (node.nodeType !== 1) return;
    if (node.matches(lazy)) node.loading = 'eager';
    if (node.querySelectorAll) for (const el of node.querySelectorAll(lazy)) el.loading = 'eager';
  };
  new MutationObserver(records => {
    for (const r of records) {
      if (r.type === 'attributes') eager(r.target);
      else r.addedNodes.forEach(eager);
    }
  }).observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['loading'] });
}

// timeout 안에 못 불러온 사진은 pending 에, 못 불러온 iframe 은 framesPending 에 주소로 남긴다.
// 문서 사이트의 예시 틀(Example data-src)이 lazy iframe 이라, 기다리지 않으면 전체 쪽 캡처에서 화면 밖 예시가 빈 상자로 찍힌다.
export async function loadImages(page, { timeout = 10000 } = {}) {
  return page.evaluate(async timeout => {
    const loaded = frame => { try { const d = frame.contentDocument; return !!d && d.readyState === 'complete' && d.URL !== 'about:blank'; } catch { return false; } };
    for (const img of document.images) if (img.loading === 'lazy') img.loading = 'eager';
    const imgs = [...document.images];
    const frames = [...document.querySelectorAll('iframe')];
    const waits = frames.map(frame => {
      const done = new Promise(resolve => frame.addEventListener('load', resolve, { once: true }));
      if (frame.loading === 'lazy') frame.loading = 'eager';
      return loaded(frame) ? null : done;
    }).filter(Boolean);
    await Promise.race([
      Promise.all([...imgs.map(img => img.decode().catch(() => {})), ...waits]),
      new Promise(resolve => setTimeout(resolve, timeout)),
    ]);
    return {
      total: imgs.length, pending: imgs.filter(i => !i.complete || !i.naturalWidth).map(i => i.currentSrc || i.src),
      frames: frames.length, framesPending: frames.filter(f => !loaded(f)).map(f => f.src),
    };
  }, timeout);
}
