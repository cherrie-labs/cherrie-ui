// 쪽 판정 둘 「조사 겹쳐 적기」·「홀로 꺾인 단추」를 고정 HTML 로 시험한다. 판정마다 걸려야 할 쪽(양성)과 걸리지 않아야 할 쪽(음성)을 둘 다 띄운다.
// 빌드된 tokens.css · components/bundle.css 를 쓴다.
//   node tools/capture/test-page-copy.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';
import { auditPage, PAGE_WARNINGS } from './audit.mjs';
import { loadLayoutTokens } from './layout-tokens.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tokensCss = await fs.readFile(path.join(root, 'tokens.css'), 'utf8');
const bundleCss = await fs.readFile(path.join(root, 'components/bundle.css'), 'utf8');
const { spacing } = await loadLayoutTokens(root);
const NAMES = ['조사 겹쳐 적기', '홀로 꺾인 단추', '빈 상태 주 단추'];
for (const n of NAMES) assert(PAGE_WARNINGS.includes(n), `${n} 이 PAGE_WARNINGS 에 없다`);

const browser = await launchBrowser();
const page = await browser.newPage();
// outside: main 밖(body 바로 아래)에 둘 것 — 대화상자·토스트 영역. 대화상자는 showModal 로 맨 위 층에 띄운다
async function run(body, { width = 1200, css = '', outside = '' } = {}) {
  await page.setViewportSize({ width, height: 900 });
  await page.setContent(`<!doctype html><html lang="ko" data-density="regular"><head><meta charset="utf-8"><style>${tokensCss}\n${bundleCss}\nbody{font-family:Arial}${css}</style></head><body class="cherrie-root"><main class="cherrie-page">${body}</main>${outside}</body></html>`);
  await page.evaluate(() => { for (const d of document.querySelectorAll('dialog[data-modal]')) d.showModal(); for (const a of document.getAnimations()) a.finish(); });
  return page.evaluate(auditPage, { spacing, only: NAMES });
}
const PAIR = /[가-힣A-Za-z0-9)」』'"”}]\s?(은\(는\)|는\(은\)|이\(가\)|가\(이\)|을\(를\)|를\(을\)|과\(와\)|와\(과\)|\(으\)로|\(이\)라)/;
const blank = m => m.replace(/[^\n]/g, ' ');
// 주석(/* */, <!-- -->, 줄 앞이나 공백 뒤 //)을 지우고 조사 둘을 함께 적은 줄 번호를 돌려준다
function scanSource(text) {
  const code = text.replace(/\/\*[\s\S]*?\*\//g, blank).replace(/<!--[\s\S]*?-->/g, blank).replace(/(^|\s)\/\/.*$/gm, '$1');
  return code.split('\n').flatMap((l, i) => (PAIR.test(l) ? [i + 1] : []));
}
async function files(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'node_modules') out.push(...await files(p)); } else if (/\.(js|html)$/.test(e.name)) out.push(p);
  }
  return out;
}
const hits = (r, category) => r.warnings.filter(w => w.category === category);
const yes = (r, category, why) => assert(hits(r, category).length > 0, `${category} 가 걸려야 한다: ${why}`);
const no = (r, category, why) => assert.deepEqual(hits(r, category).map(w => w.message), [], `${category} 가 걸리면 안 된다: ${why}`);

try {
  // ── 조사 겹쳐 적기 ──
  const J = '조사 겹쳐 적기';
  yes(await run('<p>국그릇은(는) 담은 뒤에 다 팔렸습니다.</p>'), J, '은(는)');
  yes(await run('<div role="status">찻잔 세트을(를) 뺐습니다</div>'), J, '을(를)');
  yes(await run('<p>서울(으)로 보냅니다</p>'), J, '(으)로');
  no(await run('<p>국그릇은 담은 뒤에 다 팔렸습니다. 머그는 남았습니다.</p>'), J, '조사를 하나만 골랐다');
  no(await run('<p>괄호 안 설명(는 아니다)</p><pre><code>name + "은(는)"</code></pre>'), J, '낱말 뒤가 아니거나 코드 견본 안이다');
  no(await run('<p style="display:none">국그릇은(는)</p>'), J, '보이지 않는 글자');
  no(await run('<p>「국그릇은(는)」처럼 둘을 함께 적지 않는다.</p>'), J, '틀린 꼴을 낫표로 감싸 예로 들었다');
  yes(await run('<p>장바구니</p>', { outside: '<div class="cherrie-toast-region"><div class="cherrie-toast" role="status"><p class="cherrie-toast__title">국그릇을(를) 뺐습니다</p></div></div>' }), J, '토스트 문구 — 떠 있는 층도 본다');
  yes(await run('<p>글쓰기</p>', { outside: '<dialog class="cherrie-overlay" data-modal><div class="cherrie-dialog"><p>「산책」은(는) 열 글자를 넘습니다</p></div></dialog>' }), J, '열린 대화상자 안 문구');
  no(await run('<p>글쓰기</p>', { outside: '<dialog class="cherrie-overlay"><div class="cherrie-dialog"><p>「산책」은(는) 열 글자를 넘습니다</p></div></dialog>' }), J, '닫힌 대화상자');

  // ── 홀로 꺾인 단추 ──
  const B = '홀로 꺾인 단추';
  const row = (w, last = '<button class="cherrie-btn cherrie-btn--text">쿠폰 빼기</button>') => `<div class="cherrie-cluster cherrie-cluster--item" style="width:${w}px"><span class="cherrie-badge">WINTER10</span><span>10% 할인(최대 15,000원) · 15,000원 적용</span>${last}</div>`;
  yes(await run(row(360)), B, '배지·설명은 윗줄, 단추만 아랫줄');
  yes(await run('<div style="display:flex;flex-wrap:wrap;gap:8px;width:360px"><button class="cherrie-btn cherrie-btn--secondary">계속 쓰기</button><button class="cherrie-btn cherrie-btn--secondary">저장하지 않고 나가기</button><button class="cherrie-btn cherrie-btn--primary">임시 저장하고 나가기</button></div>'), B, '단추 셋이 2+1 로 꺾였다');
  const leave = foot => `<dialog class="cherrie-overlay" data-modal><div class="cherrie-dialog"><h2 class="cherrie-dialog__title">쓰던 글을 두고 나갈까요?</h2><div class="cherrie-dialog__foot"${foot}><button class="cherrie-btn cherrie-btn--secondary">계속 쓰기</button><button class="cherrie-btn cherrie-btn--secondary">저장하지 않고 나가기</button><button class="cherrie-btn cherrie-btn--primary">임시 저장하고 나가기</button></div></div></dialog>`;
  yes(await run('<p>글쓰기</p>', { width: 390, outside: leave(' style="flex-wrap:wrap"') }), B, '열린 대화상자 발의 단추 셋이 2+1 로 꺾였다');
  no(await run('<p>글쓰기</p>', { width: 390, outside: leave(' style="flex-direction:column-reverse"') }), B, '대화상자 발 단추를 세로로 쌓았다');
  no(await run(row(900)), B, '한 줄에 다 들어간다');
  no(await run('<div style="display:flex;flex-direction:column;gap:8px;width:360px"><span>가</span><span>나</span><button class="cherrie-btn">단추</button></div>'), B, '세로 쌓기');
  no(await run(`<div style="display:flex;flex-wrap:wrap;gap:8px;width:200px"><span style="width:180px">긴 설명</span><span style="width:180px">둘째 줄 설명</span><button class="cherrie-btn">단추</button></div>`), B, '앞 자식도 줄마다 하나씩 쌓였다');
  no(await run(row(360, '<span>끝</span>')), B, '마지막이 단추가 아니다');

  // ── 빈 상태 주 단추 ──
  const E = '빈 상태 주 단추';
  const head = btn => `<div class="cherrie-heading-row"><h1 class="cherrie-heading cherrie-heading--1">게시판</h1><div class="cherrie-heading-row__actions">${btn}</div></div>`;
  const empty = btn => `<section class="cherrie-empty"><p class="cherrie-empty__title">아직 올라온 글이 없습니다</p>${btn}</section>`;
  yes(await run(head('<a class="cherrie-btn cherrie-btn--primary" href="#">글쓰기</a>') + empty('<a class="cherrie-btn cherrie-btn--primary" href="#">첫 글 쓰기</a>')), E, '쪽 머리와 빈 상태에 주 단추가 둘');
  no(await run(head('<a class="cherrie-btn cherrie-btn--primary" href="#">글쓰기</a>') + empty('<a class="cherrie-btn cherrie-btn--secondary" href="#">이 게시판에 글쓰기</a>')), E, '빈 상태 단추가 보조');
  no(await run(head('') + empty('<a class="cherrie-btn cherrie-btn--primary" href="#">첫 글 쓰기</a>')), E, '주 단추가 빈 상태 하나뿐');
  no(await run(head('<a class="cherrie-btn cherrie-btn--primary" href="#">글쓰기</a>') + empty(''), { outside: '<dialog class="cherrie-overlay" data-modal><div class="cherrie-dialog"><button class="cherrie-btn cherrie-btn--primary">확인</button></div></dialog>' }), E, '빈 상태에 단추가 없다');

  // ── 소스 속 조사 겹쳐 적기 ──
  // 화면 검사는 캡처가 띄운 화면의 보이는 글자만 본다. 입력 검증 문구·aria-label·누른 뒤에 뜨는 토스트처럼 캡처에 안 나오는 글자는
  // 소스 문자열에서 찾는다: src/js · components · examples 의 .js·.html 에서 주석을 지운 뒤 「은(는)」꼴을 찾는다(만든 파일은 뺀다)
  const S = '소스 속 조사 겹쳐 적기';
  assert.deepEqual(scanSource('t => `「${t}」은(는) 열 글자를 넘습니다`'), [1], `${S}: 따옴표 뒤 은(는)`);
  assert.deepEqual(scanSource('el.textContent = `${v} 을(를) 골랐습니다.`;'), [1], `${S}: 띄어 쓴 을(를)`);
  assert.deepEqual(scanSource('b.setAttribute("aria-label", name + "(으)로 돌아가기");'), [1], `${S}: aria-label 의 (으)로`);
  assert.deepEqual(scanSource('/* 「은(는)」처럼 둘을 적지 않는다 */\n// 이름(으)로 쓴다\nconst a = `${josa(t, "은/는")}`;'), [], `${S}: 주석과 josa 는 뺀다`);
  const found = [];
  for (const dir of ['src/js', 'components', 'examples']) {
    for (const f of await files(path.join(root, dir))) {
      if (/(^|\/)(bundle\.js|data\.js|component-docs\.js)$/.test(f)) continue;
      for (const line of scanSource(await fs.readFile(f, 'utf8'))) found.push(`${path.relative(root, f)}:${line}`);
    }
  }
  assert.deepEqual(found, [], `${S}: 받침에 맞춰 Cherrie.format.particle·josa 로 고른다`);
  console.log(`test-page-copy: 양성 9 · 음성 13 · 소스 검사 넷과 저장소 ${found.length}건 통과`);
} finally {
  await browser.close();
}
