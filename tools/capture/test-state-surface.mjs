// 「상태 면 대비」 판정(audit().stateSurface) 시험. 고른 면·꺼진 칸·그 안 태그가 이웃 면과 1.1:1 미만이고 1px 고리도 없으면 잡는다.
// 사이드바 지금 알약이 hover 바탕보다 옆 띠와 덜 갈리면(상태 세기 순서가 뒤집히면) 잡는다
import assert from 'node:assert/strict';
import { launchBrowser } from './browser.mjs';
import { audit } from './audit.mjs';

const browser = await launchBrowser();
try {
  const page = await browser.newPage({ viewport: { width: 800, height: 600 } });
  // 어두운 테마 값 그대로: 틀 rgb(23,27,32)(surface-sunken), 보통 칸 rgb(29,33,39)(surface), 한 단계 밝은 알약 rgb(73,77,84)(control-selected)
  await page.setContent(`<!doctype html><style>
    body{margin:0;background:rgb(11,13,18);color:#eee;font:14px/20px Arial;--cherrie-surface:rgb(29,33,39)}
    .track{display:inline-flex;gap:2px;padding:2px;background:rgb(23,27,32)} .track button{border:0;color:#eee;background:transparent;padding:4px 8px}
    .flat [aria-selected="true"]{background:rgb(29,33,39)}
    .lifted [aria-selected="true"]{background:rgb(73,77,84)}
    .ringed [aria-selected="true"]{background:rgb(23,27,32);box-shadow:inset 0 0 0 1px rgb(90,94,100)}
    .under [aria-selected="true"]{background:transparent;border-bottom:2px solid hotpink}
    .cherrie-input{display:block;margin:8px;height:32px;border:1px solid rgb(57,61,68);color:#eee;padding:0 8px}
    #dis-same{background:rgb(23,27,32)} #dis-deep{background:rgb(11,13,18)}
    .box{display:flex;gap:4px;margin:8px;padding:4px;border:1px solid rgb(57,61,68)} .box input{border:0;background:transparent;color:#eee;width:60px}
    .cherrie-tag{display:inline-block;padding:0 6px;border:1px solid transparent}
    #tags-gone{background:rgb(11,13,18)} #tags-gone .cherrie-tag{background:rgb(11,13,18)}
    #tags-kept{background:rgb(11,13,18)} #tags-kept .cherrie-tag{background:rgb(29,33,39)}
    .group{display:inline-flex;gap:2px;padding:2px;background:rgb(11,13,18)} .group button{border:0;color:#eee;padding:4px 8px;background:transparent}
    #same-gray [aria-pressed="true"],#same-gray :disabled{background:rgb(39,44,50)}
    #clear-off [aria-pressed="true"]{background:rgb(39,44,50)}
    #on-off [aria-pressed="true"]{background:rgb(39,44,50)}
    tr[aria-selected="true"] td{background:rgb(39,44,50)} .cherrie-badge{display:inline-block;padding:0 6px}
    .cherrie-sidebar{--cherrie-bg-side:rgb(23,27,32);background:rgb(23,27,32);padding:4px;margin:8px;width:200px} .cherrie-sidebar a{display:block;color:#eee;padding:4px 8px}
    .cherrie-sidebar [aria-current="page"]{box-shadow:0 0 0 1px rgb(57,61,68)}
    #side-dim{--cherrie-bg-side-hover:rgb(36,41,48)} #side-dim [aria-current="page"]{background:rgb(29,33,39)}
    #side-lift{--cherrie-bg-side-hover:rgb(29,33,39)} #side-lift [aria-current="page"]{background:rgb(40,44,51)}
    #side-menu{--cherrie-bg-side-hover:rgb(36,41,48);background:rgb(40,44,51)} #side-menu [aria-current="page"]{background:rgb(29,33,39)}
    .cherrie-badge--count{display:inline-block;min-width:20px;border-radius:10px}
    #seg-gone .cherrie-badge--count{background:rgb(23,27,32)} #seg-kept .cherrie-badge--count{background:rgb(48,53,60)}
    #row-flat .cherrie-badge{background:rgb(39,44,50)} #row-ringed .cherrie-badge{background:rgb(39,44,50);box-shadow:inset 0 0 0 1px rgb(90,94,100)}
  </style><body>
    <div class="track flat" id="t-flat"><button id="flat" aria-selected="true">주</button><button>월</button></div>
    <div class="track lifted"><button id="lifted" aria-selected="true">주</button><button>월</button></div>
    <div class="track ringed"><button id="ringed" aria-selected="true">주</button><button>월</button></div>
    <div class="track under"><button id="under" aria-selected="true">주</button><button>월</button></div>
    <input class="cherrie-input" id="dis-same" disabled value="조직">
    <input class="cherrie-input" id="dis-deep" readonly value="메일">
    <div class="box" id="tags-gone"><span class="cherrie-tag">접근성</span><input disabled></div>
    <div class="box" id="tags-kept"><span class="cherrie-tag">접근성</span><input readonly></div>
    <div class="group" id="same-gray"><button aria-pressed="true">목록</button><button disabled>지도</button></div>
    <div class="group" id="clear-off"><button aria-pressed="true">목록</button><button disabled>지도</button></div>
    <div class="group" id="on-off"><button aria-pressed="true">굵게</button><button aria-pressed="true" disabled>기울임</button></div>
    <nav class="cherrie-sidebar" id="side-dim"><ul><li><a href="#" aria-current="page" id="cur-dim">홈</a></li><li><a href="#">대시보드</a></li></ul></nav>
    <nav class="cherrie-sidebar" id="side-menu"><ul><li><a href="#" aria-current="page" id="cur-menu">홈</a></li></ul></nav>
    <nav class="cherrie-sidebar" id="side-lift"><ul><li><a href="#" aria-current="page" id="cur-lift">홈</a></li><li><a href="#">대시보드</a></li></ul></nav>
    <div class="track" id="seg-gone"><button>전체 <span class="cherrie-badge cherrie-badge--count">12</span></button></div>
    <div class="track" id="seg-kept"><button>전체 <span class="cherrie-badge cherrie-badge--count">12</span></button></div>
    <table><tbody><tr aria-selected="true" id="row-flat"><td><span class="cherrie-badge">재고 대기</span></td></tr>
    <tr aria-selected="true" id="row-ringed"><td><span class="cherrie-badge">입금 대기</span></td></tr>
    <tr aria-selected="true" id="row-color"><td><span class="cherrie-badge" style="background:rgb(70,52,20)">초대 대기</span></td></tr></tbody></table>
  </body>`);
  const { stateSurface, stateChecked } = await page.evaluate(audit);
  const hit = (kind, text) => stateSurface.some(f => f.kind === kind && f.selector.includes(text));
  // 양성: 틀과 1.07:1 인 고른 알약, 보통 칸과 1.07:1 인 꺼진 칸, 칸 바탕과 같은 태그, 꺼짐과 고름이 같은 회색, 고른 행 바탕과 같은 배지
  assert(hit('고른 면', '#flat'), JSON.stringify(stateSurface));
  assert(hit('꺼진 칸', '#dis-same'));
  assert(hit('상태 면 위 태그', '#tags-gone'));
  assert(hit('꺼짐과 고름', '#same-gray'));
  assert(stateSurface.some(f => f.kind === '상태 면 위 태그' && f.selector.includes('#row-flat')), '고른 행 위 배지');
  // 양성: 옆 띠 위 지금 알약이 고리로 대비는 통과해도, hover 바탕보다 옆 띠와 덜 갈리면 순서가 뒤집혔다
  assert(hit('지금과 hover 순서', '#cur-dim'), JSON.stringify(stateSurface));
  // 양성: 분할 탭 틀(surface-sunken)과 같은 회색의 개수 원
  assert(hit('개수 원', '#seg-gone'), JSON.stringify(stateSurface));
  // 음성: 한 단계 밝은 알약, 1px 고리, 면을 쓰지 않는 밑줄 탭, 한 단계 깊은 꺼진 칸, 바탕을 남긴 태그, 바탕 없는 꺼짐, 고리 있는 배지, 색 있는 상태 배지
  for (const id of ['#lifted', '#ringed', '#under', '#dis-deep', '#tags-kept', '#clear-off', '#on-off', '#cur-lift', '#cur-menu', '#seg-kept']) assert(!stateSurface.some(f => f.selector.includes(id)), id + ' ' + JSON.stringify(stateSurface));
  assert(!stateSurface.some(f => f.selector.includes('#row-ringed')), '고리 있는 배지');
  assert(!stateSurface.some(f => f.selector.includes('#row-color')), '색으로 갈리는 상태 배지는 밝기만으로 재지 않는다');
  assert(stateChecked >= 10, 'checked ' + stateChecked);
  console.log(`PASS: 상태 면 대비 — 양성 7(고른 알약·꺼진 칸·칸 안 태그·꺼짐=고름·고른 행 배지·지금<hover·틀에 묻힌 개수 원) · 음성 12(켜진 채 꺼진 형제·옆 띠 밖 사이드바·틀 위로 뜬 개수 원 포함) · 잰 면 ${stateChecked}`);
} finally { await browser.close(); }
