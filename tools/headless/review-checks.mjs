// 반대 검토(PR #107)에서 나온 결함을 다시 잡는 검사. test-browser.mjs 가 장면 견주기 뒤에 부른다.
// 옛 미리보기와 견줄 수 없는 것(샘플 사이트·저장소 전체·연결 층의 듣개 수)을 여기서 본다.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

/** 바꾼 사건 이름(rules.json 의 event)이 저장소에 옛 꼴로 남았나. 이름 바꾸기 규칙·그 시험·바뀐 내용 기록·빌드 산출물은 뺀다 */
export function staleEventNames() {
  const rules = JSON.parse(fs.readFileSync(path.join(root, 'scripts/migrate/rules.json'), 'utf8'));
  const olds = Object.keys(rules.event.names);
  const files = execFileSync('git', ['ls-files'], { cwd: root, encoding: 'utf8' }).split('\n').filter(Boolean)
    .filter(f => !/^(scripts\/migrate\/|cli\/test\/|CHANGELOG\.md$|src\/headless\/CONTRACT\.md$|examples\/sample-site\/system\/(agents|assets)\/|dist\/|components\/bundle\.)/.test(f))
    .filter(f => /\.(js|mjs|jsx|tsx|ts|html|md|css|json|py)$/.test(f));
  const re = new RegExp(`(?<![A-Za-z0-9_.-])(?:ui|cherrie)-(?:${olds.map(o => o.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![A-Za-z0-9_-])`);
  const hits = [];
  for (const f of files) {
    const text = fs.readFileSync(path.join(root, f), 'utf8');
    text.split('\n').forEach((line, i) => { if (re.test(line)) hits.push(`${f}:${i + 1}`); });
  }
  return hits;
}

/**
 * @param {{ open: (url: string, o?: any) => Promise<{ page: import('playwright').Page, errors: string[] }> }} h
 * @returns {Promise<Array<[boolean, string]>>}
 */
export async function reviewChecks({ open }) {
  /** @type {Array<[boolean, string]>} */
  const out = [];
  const stale = staleEventNames();
  out.push([stale.length === 0, `옛 사건 이름이 저장소에 없다${stale.length ? `: ${stale.join(', ')}` : ''}`]);

  // 문서 샘플: 트리 항목을 고르면 그 쪽으로 간다(cherrie-tree-list:select 를 듣는다). 접힌 폴더를 펼치면 열린 꼴 아이콘이 보인다
  const { page, errors } = await open('/examples/sample-site/docs/index.html', { ready: '[data-docs-tree] [role="treeitem"]' });
  await page.waitForSelector('[data-docs-tree] [role="treeitem"]');
  const visibleIcon = () => page.evaluate(() => {
    const g = [...document.querySelectorAll('#app-side [data-docs-tree] > [role="treeitem"], [data-docs-tree] > [role="treeitem"]')]
      .find(li => li.getAttribute('aria-expanded') === 'false');
    if (!g) return null;
    g.setAttribute('data-test-folder', '');
    return [...g.querySelector('.cherrie-tree__row').querySelectorAll('.cherrie-tree__folder')]
      .filter(i => getComputedStyle(i).display !== 'none').map(i => i.getAttribute('data-icon')).join();
  });
  const closed = await visibleIcon();
  await page.locator('[data-test-folder] > .cherrie-tree__row .cherrie-tree__caret').first().click();
  const opened = await page.evaluate(() => {
    const g = document.querySelector('[data-test-folder]');
    return [...g.querySelector('.cherrie-tree__row').querySelectorAll('.cherrie-tree__folder')]
      .filter(i => getComputedStyle(i).display !== 'none').map(i => i.getAttribute('data-icon')).join();
  });
  out.push([closed === 'folder' && opened === 'folder-open', `문서 샘플: 접힌 폴더는 folder, 펼치면 folder-open 하나만 보인다(${closed} → ${opened})`]);
  const target = await page.evaluate(() => {
    const it = [...document.querySelectorAll('[data-docs-tree] [role="treeitem"][data-value]')]
      .find(li => li.offsetParent && !li.getAttribute('data-value').startsWith('index.html') && !li.getAttribute('data-value').startsWith('#'));
    if (!it) return null;
    it.setAttribute('data-test-go', '');
    return it.getAttribute('data-value').split(/[?#]/)[0];
  });
  let went = '';
  if (target) {
    await Promise.all([
      page.waitForURL(u => u.pathname.endsWith('/' + target), { timeout: 3000 }).catch(() => {}),
      page.locator('[data-test-go] > .cherrie-tree__row .cherrie-tree__label').first().click()
    ]);
    went = new URL(page.url()).pathname.split('/').pop();
  }
  out.push([!!target && went === target, `문서 샘플: 트리 항목을 누르면 그 쪽으로 간다(${target} → ${went})`]);
  errors.forEach(e => out.push([false, `문서 샘플 콘솔: ${e}`]));
  await page.close();

  // ⌘K 넘기기: 초점이 쪽 안 iframe 에 있으면 그 문서(components/standalone.js)가 armatura:shortcut 메시지로 넘긴다.
  // 배포 묶음(옛 미리보기, 문서 사이트가 쓴다)과 헤드리스 모두 받아 팔레트를 연다. 이 문서 안 iframe 이 보낸 것만 받는다
  for (const [label, url, opts] of [['배포 묶음', '/components/CommandPalette/preview.html', {}], ['헤드리스', '/components/CommandPalette/headless.html', { ready: null }]]) {
    const pal = await open(url, opts);
    const r = await pal.page.evaluate(async () => {
      const dlg = document.getElementById('command-palette');
      const wait = () => new Promise(res => setTimeout(res, 150));
      window.postMessage({ type: 'armatura:shortcut', key: 'k' }, '*');
      await wait();
      const self = dlg.open;
      const f = document.body.appendChild(Object.assign(document.createElement('iframe'), { srcdoc: '<p>미리보기</p>' }));
      await new Promise(res => f.addEventListener('load', res, { once: true }));
      f.contentWindow.eval("window.parent.postMessage({ type: 'armatura:shortcut', key: 'k' }, '*')");
      await wait();
      return { self, fromFrame: dlg.open };
    });
    out.push([r.self === false && r.fromFrame === true, `${label}: iframe 이 넘긴 ⌘K 로 팔레트가 열리고, iframe 이 아닌 곳의 메시지는 받지 않는다(${JSON.stringify(r)})`]);
    pal.errors.forEach(e => out.push([false, `${label} 팔레트 콘솔: ${e}`]));
    await pal.page.close();
  }

  // 바닐라 연결 층: start·stop 을 되풀이해도 문서의 reset 듣개가 쌓이지 않는다(stop 이 begin 이 단 것을 뗀다)
  const bare = await open('/tools/headless/bare.html');
  const leak = await bare.page.evaluate(async () => {
    const { specs } = await import('/src/headless/core/index.js');
    const { start } = await import('/src/headless/vanilla/index.js');
    let n = 0;
    const add = document.addEventListener, remove = document.removeEventListener;
    document.addEventListener = function (type, ...rest) { if (type === 'reset') n++; return add.call(this, type, ...rest); };
    document.removeEventListener = function (type, ...rest) { if (type === 'reset') n--; return remove.call(this, type, ...rest); };
    const box = document.body.appendChild(document.createElement('div'));
    for (let i = 0; i < 5; i++) start(specs, { root: box }).stop();
    document.addEventListener = add; document.removeEventListener = remove;
    return n;
  });
  out.push([leak === 0, `바닐라 연결 층: start·stop 다섯 번 뒤 남은 reset 듣개 ${leak}개(0이어야 한다)`]);
  bare.errors.forEach(e => out.push([false, `맨 쪽 콘솔: ${e}`]));
  await bare.page.close();
  return out;
}
