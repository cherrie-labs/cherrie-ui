// Runs in Chrome; keep this function self-contained for page.evaluate().
export function audit() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const colorCache = new Map();
  function rgba(css) {
    if (colorCache.has(css)) return colorCache.get(css);
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = css;
    ctx.fillRect(0, 0, 1, 1);
    const p = ctx.getImageData(0, 0, 1, 1).data;
    const value = [p[0], p[1], p[2], p[3] / 255];
    colorCache.set(css, value);
    return value;
  }
  function over(a, b) {
    const alpha = a[3] + b[3] * (1 - a[3]);
    return alpha ? [0, 1, 2].map(i => (a[i] * a[3] + b[i] * b[3] * (1 - a[3])) / alpha).concat(alpha) : [0, 0, 0, 0];
  }
  function luminance(c) {
    return c.slice(0, 3).map(v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; })
      .reduce((n, v, i) => n + v * [.2126, .7152, .0722][i], 0);
  }
  function selector(el) {
    if (el.id) return '#' + CSS.escape(el.id);
    const parts = [];
    while (el && el !== document.documentElement) {
      let part = el.tagName.toLowerCase();
      if (el.id) { parts.unshift('#' + CSS.escape(el.id)); break; }
      part += [...el.classList].slice(0, 2).map(c => '.' + CSS.escape(c)).join('');
      const peers = el.parentElement ? [...el.parentElement.children].filter(e => e.tagName === el.tagName) : [];
      if (peers.length > 1) part += ':nth-of-type(' + (peers.indexOf(el) + 1) + ')';
      parts.unshift(part); el = el.parentElement;
    }
    return parts.join(' > ');
  }
  function isVisible(el, rects) {
    let opacity = 1;
    for (let p = el; p; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (s.display === 'none' || s.visibility !== 'visible' || s.contentVisibility === 'hidden') return false;
      opacity *= Number(s.opacity);
      if (s.clip !== 'auto' && s.clip !== 'none' || s.clipPath !== 'none') {
        const r = p.getBoundingClientRect();
        if (r.width <= 1 || r.height <= 1) return false; // screen-reader-only text
      }
    }
    if (opacity <= .001) return false;
    return [...rects].some(rect => {
      let left = Math.max(0, rect.left), right = Math.min(innerWidth, rect.right);
      let top = Math.max(0, rect.top), bottom = Math.min(document.documentElement.scrollHeight, rect.bottom);
      for (let p = el; p; p = p.parentElement) {
        const s = getComputedStyle(p), r = p.getBoundingClientRect();
        if (/(hidden|clip|scroll|auto)/.test(s.overflowX)) { left = Math.max(left, r.left); right = Math.min(right, r.right); }
        if (/(hidden|clip|scroll|auto)/.test(s.overflowY)) { top = Math.max(top, r.top); bottom = Math.min(bottom, r.bottom); }
      }
      return right - left > .5 && bottom - top > .5;
    });
  }
  // Compose each ancestor's background, then group opacity, from text outward.
  function paint(el, ink) {
    let layer = ink || [0, 0, 0, 0];
    for (let p = el; p; p = p.parentElement) {
      const s = getComputedStyle(p);
      layer = over(layer, rgba(s.backgroundColor));
      layer[3] *= Number(s.opacity);
    }
    return over(layer, [255, 255, 255, 1]);
  }
  const failures = [], unsupported = [], entries = new Map();
  let visibleCharacters = 0, checkedText = 0;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode, el = node.parentElement;
    if (!el || el.closest('script,style,noscript,template,option,textarea')) continue;
    const text = node.textContent.replace(/\s+/g, ' ').trim();
    if (!text) continue;
    const range = document.createRange(); range.selectNodeContents(node);
    if (!isVisible(el, range.getClientRects())) continue;
    visibleCharacters += text.length;
    entries.set(el, (entries.get(el) || '') + ' ' + text);
  }
  for (const el of document.querySelectorAll('input,textarea,select')) {
    if (!isVisible(el, el.getClientRects())) continue;
    const text = el.tagName === 'SELECT' ? [...el.selectedOptions].map(o => o.text).join(' ') : el.value;
    if (!text || el.type === 'hidden' || ['checkbox', 'radio', 'range', 'color', 'file'].includes(el.type)) continue;
    visibleCharacters += text.length; entries.set(el, text);
  }
  function isDisabled(el) {
    if (el.closest(':disabled,[disabled],[aria-disabled="true"]')) return true;
    const label = el.closest('label');
    if (label?.control && (label.control.matches(':disabled') || label.control.getAttribute('aria-disabled') === 'true')) return true;
    // A composite widget can style sibling labels/tags/units from its disabled input.
    // Exempt its text only when every visible control in that widget is disabled.
    for (let p = el; p && p !== document.body; p = p.parentElement) {
      if (!p.matches('[data-cherrie],[role="combobox"],[role="spinbutton"],[role="checkbox"],[role="switch"]')) continue;
      const controls = [...p.querySelectorAll('input:not([type="hidden"]),select,textarea,button')]
        .filter(c => isVisible(c, c.getClientRects()));
      if (controls.length && controls.every(c => c.matches(':disabled') || c.closest('[aria-disabled="true"]'))) return true;
    }
    return false;
  }
  for (const [el, text] of entries) {
    if (isDisabled(el)) continue;
    const s = getComputedStyle(el);
    const fontSize = parseFloat(s.fontSize), fontWeight = parseFloat(s.fontWeight) || 400;
    const threshold = fontSize >= 24 || fontSize >= 19 && fontWeight >= 700 ? 3 : 4.5;
    const bg = paint(el), fg = paint(el, rgba(s.color));
    const a = luminance(fg), b = luminance(bg), ratio = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
    const images = [];
    for (let p = el; p; p = p.parentElement) if (getComputedStyle(p).backgroundImage !== 'none') images.push(selector(p));
    if (images.length) unsupported.push({ selector: selector(el), reason: 'background-image', ancestors: images });
    checkedText++;
    if (ratio < threshold) failures.push({ selector: selector(el), text: text.trim().slice(0, 100), ratio: +ratio.toFixed(3), threshold, color: s.color, foreground: fg.slice(0, 3).map(Math.round), background: bg.slice(0, 3).map(Math.round), fontSize, fontWeight, backgroundImage: images.length > 0 });
  }
  // 켜진 아이콘 칠 면적: 켜진 토글(aria-pressed·aria-checked) 안 fill 굵기 아이콘을 64px 칸에 칠해, 칠한 픽셀이 잉크 상자(칠한 곳을 감싼 직사각형)의
  // 몇 %인지 잰다. 75% 를 넘으면 글자 모양을 오려 낸 꽉 찬 네모라 무슨 단추인지 알아볼 수 없다.
  // 잰 값: text-italic 90%·text-b 81%·text-align-left 78%·list-bullets 82% / star 53%·heart 72%·bell 70%·eye 60%
  const filledIcons = [];
  const ic = document.createElement('canvas'); ic.width = ic.height = 64;
  const ictx = ic.getContext('2d', { willReadFrequently: true });
  for (const svg of document.querySelectorAll(':is([aria-pressed="true"], [aria-checked="true"]) svg[data-weight="fill"]')) {
    if (!isVisible(svg, svg.getClientRects())) continue;
    const vb = svg.viewBox && svg.viewBox.baseVal;
    ictx.setTransform(1, 0, 0, 1, 0, 0); ictx.clearRect(0, 0, 64, 64);
    ictx.setTransform(64 / (vb && vb.width || 256), 0, 0, 64 / (vb && vb.height || 256), 0, 0);
    for (const p of svg.querySelectorAll('path')) { try { ictx.fill(new Path2D(p.getAttribute('d')), p.getAttribute('fill-rule') === 'evenodd' ? 'evenodd' : 'nonzero'); } catch {} }
    const px = ictx.getImageData(0, 0, 64, 64).data;
    let inked = 0, x0 = 64, y0 = 64, x1 = -1, y1 = -1;
    for (let i = 0; i < 4096; i++) if (px[i * 4 + 3] > 127) { inked++; const x = i % 64, y = i >> 6; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    if (!inked) continue;
    const ratio = inked / ((x1 - x0 + 1) * (y1 - y0 + 1));
    if (ratio > .75) filledIcons.push({ selector: selector(svg), icon: svg.getAttribute('data-icon'), ratio: +ratio.toFixed(3) });
  }
  // cherrie-* 안 기본 링크 색: 브라우저 기본 링크 색(파랑 rgb(0,0,238)·방문 보라 rgb(85,26,139))이 계산값으로 남은 글자. 부품이 <a> 를 감쌀 때 color 를 이어받지 않은 것이다
  const linkLeaks = [];
  for (const [el] of entries) {
    if (!el.closest('[class*="cherrie-"]')) continue;
    const c = getComputedStyle(el).color;
    if (c === 'rgb(0, 0, 238)' || c === 'rgb(85, 26, 139)') linkLeaks.push({ selector: selector(el), text: (el.textContent || '').trim().slice(0, 40), color: c });
  }
  // 프로그램 포커스 링: 스크립트가 포커스를 옮긴 자리(tabindex="-1" 인 알림·요약·제목·main)에 윤곽이 그려져 있다.
  // Tab 으로 닿지 않는 자리라 링이 뜻을 더하지 않고, 빨강·초록 알림 테두리 밖에 파란 테가 한 겹 더 생긴다
  let programFocusRing = null;
  const active = document.activeElement;
  const focusable = 'a, button, input, select, textarea, summary, [contenteditable], [role="option"], [role="menuitem"], [role="menuitemradio"], [role="menuitemcheckbox"], [role="tab"], [role="treeitem"], [role="gridcell"], [role="row"], [role="radio"], [role="checkbox"], [role="switch"], [role="button"], [role="link"], [role="slider"], [role="spinbutton"]';
  if (active && active !== document.body && active.matches('[tabindex="-1"]') && !active.matches(focusable) && isVisible(active, active.getClientRects())) {
    const s = getComputedStyle(active);
    if (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) programFocusRing = { selector: selector(active), outline: `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor}` };
  }
  // 떠 있는 층과 기준 요소: Cherrie.float 로 연 층(position-anchor ↔ 기준의 anchor-name)이 기준을 덮거나(covers),
  // 기준과 가로로 한 점도 겹치지 않는 다른 칸에 뜨거나(detached), 화면 왼쪽·오른쪽 끝에 붙으면(edge) 실패다.
  // 잡은 결함: 좁은 폭 팝오버 규칙이 시각 목록(cherrie-time-input__pop)까지 왼쪽 여백선으로 옮긴 것, --top·--end 팝오버가 x=0 에 붙거나 단추를 덮은 것
  // 최상위 층(top layer)의 요소는 문서 높이 밖에 있을 수 있어 isVisible 대신 상자 크기와 visibility 로 본다
  const shown = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility === 'visible' && !el.closest('dialog:not([open]), [hidden]'); };
  const floatAnchors = [];
  const anchored = [...document.querySelectorAll('[style*="anchor-name"]')];
  for (const pop of document.querySelectorAll('[popover]')) {
    if (!pop.matches(':popover-open') || !shown(pop)) continue;
    const name = pop.style.getPropertyValue('position-anchor');
    const ref = name && anchored.find(el => el.style.getPropertyValue('anchor-name') === name);
    if (!ref || !shown(ref)) continue;
    const p = pop.getBoundingClientRect(), a = ref.getBoundingClientRect();
    const ox = Math.min(p.right, a.right) - Math.max(p.left, a.left), oy = Math.min(p.bottom, a.bottom) - Math.max(p.top, a.top);
    const problems = [];
    if (ox > 2 && oy > 2) problems.push('covers');
    if (ox <= 0) problems.push('detached');
    if (p.left < 1 || p.right > innerWidth - 1) problems.push('edge');
    if (problems.length) floatAnchors.push({ selector: selector(pop), anchor: selector(ref), problems, float: [p.left, p.top, p.right, p.bottom].map(Math.round), ref: [a.left, a.top, a.right, a.bottom].map(Math.round) });
  }
  // 대화상자 발이 본문을 덮음: 스크롤이 없는 대화상자에서 발(cherrie-dialog__foot)의 위 끝이 앞 형제(머리·본문)의 아래 끝보다 위에 있으면 실패다.
  // 스크롤되는 긴 시트는 발이 본문 위에 붙는 것이 뜻이라 뺀다. 잡은 결함: 시트 발 sticky 가 안쪽 여백만큼 떠올라 본문 마지막 줄을 덮은 것
  const footCover = [];
  for (const foot of document.querySelectorAll('.cherrie-dialog__foot')) {
    const dlg = foot.closest('.cherrie-dialog');
    if (!dlg || !shown(foot) || dlg.scrollHeight > dlg.clientHeight + 1) continue;
    const f = foot.getBoundingClientRect();
    for (let sib = foot.previousElementSibling; sib; sib = sib.previousElementSibling) {
      const r = sib.getBoundingClientRect();
      if (r.height > 0 && r.bottom > f.top + 1) { footCover.push({ selector: selector(foot), covered: selector(sib), overlap: Math.round(r.bottom - f.top) }); break; }
    }
  }
  // 상태 면 대비: 고른·지금·눌린 요소, 꺼지거나 읽기 전용인 입력 칸, 그 안의 태그·배지가 면으로 상태를 보일 때
  // 이웃 면과 바탕 대비가 1.1:1 이상인지 잰다(두 테마 모두). 1px 고리(테두리·퍼짐 그림자)가 이웃 면과 1.1:1 이상이면 고리로 통과한다.
  // 글자 대비만 재던 contrast 는 어두운 테마에서 고른 알약이 틀과 1.07:1 이어도 통과시켰다.
  const STATE_MIN = 1.1;
  const ratioOf = (x, y) => { const a = luminance(x), b = luminance(y); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); };
  const ownBg = el => rgba(getComputedStyle(el).backgroundColor);
  function splitShadows(value) {
    const out = []; let depth = 0, cur = '';
    for (const ch of value) { if (ch === '(') depth++; if (ch === ')') depth--; if (ch === ',' && !depth) { out.push(cur); cur = ''; } else cur += ch; }
    if (cur.trim()) out.push(cur); return out.map(s => s.trim());
  }
  // 고리 색: 테두리(1px 이상)와 번짐 없는 퍼짐 그림자(0 0 0 1px)의 색을 놓인 면 위에 칠해 둔다
  function rings(el, base) {
    const s = getComputedStyle(el), out = [];
    for (const side of ['Top', 'Right', 'Bottom', 'Left']) {
      if (parseFloat(s['border' + side + 'Width']) >= 1 && !['none', 'hidden'].includes(s['border' + side + 'Style'])) out.push(over(rgba(s['border' + side + 'Color']), base));
    }
    if (s.boxShadow !== 'none') for (const part of splitShadows(s.boxShadow)) {
      const color = part.match(/(rgba?|oklch|oklab|lab|lch|hsla?|color)\([^)]*\)|#[0-9a-f]{3,8}/i);
      const nums = part.replace(color ? color[0] : '', '').replace('inset', '').trim().split(/\s+/).map(parseFloat);
      if (color && nums.length >= 4 && nums[0] === 0 && nums[1] === 0 && nums[2] === 0 && nums[3] >= 1) out.push(over(rgba(color[0]), base));
    }
    return out;
  }
  const stateSurface = [], stateSeen = new Set();
  let stateChecked = 0;
  // 꺼진 칸의 테두리는 보통 칸에도 있으므로 상태 표시가 아니다(allowRing=false). 고른 면·태그는 1px 고리로도 통과한다
  function judge(kind, el, against, againstLabel, allowRing = true) {
    if (stateSeen.has(el)) return; stateSeen.add(el);
    if (ownBg(el)[3] < .5) return; // 면으로 상태를 보이지 않는 요소(밑줄 탭·글자만 바뀌는 링크)는 이 판정 밖이다
    stateChecked++;
    const face = paint(el), ratio = ratioOf(face, against);
    // 상태색 배지처럼 색이 있는 면은 밝기가 같아도 색으로 갈린다. 회색끼리만 밝기 대비로 잰다
    const chroma = c => Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]);
    if (chroma(face) > 12 && Math.abs(chroma(face) - chroma(against)) > 12) return;
    const ring = allowRing ? Math.max(1, ...rings(el, against).map(c => ratioOf(c, against))) : 1;
    if (ratio < STATE_MIN && ring < STATE_MIN) stateSurface.push({ kind, selector: selector(el), ratio: +ratio.toFixed(3), ring: +ring.toFixed(3), face: face.slice(0, 3).map(Math.round), against: against.slice(0, 3).map(Math.round), againstLabel, threshold: STATE_MIN });
  }
  const stateShown = el => isVisible(el, el.getClientRects());
  const contexts = [];
  // 1) 고른·지금·눌린 요소: 놓인 면(부모)과 견준다. 표 행은 칸(td)이 면을 칠하므로 표 바깥 면과 견준다
  for (const el of document.querySelectorAll('[aria-selected="true"], [aria-current]:not([aria-current="false"]), [aria-pressed="true"], [aria-checked="true"]:not(input), .cherrie-tabs__indicator, .cherrie-segmented__thumb')) {
    if (!el.parentElement || !stateShown(el)) continue;
    contexts.push(el);
    const row = el.tagName === 'TR', faceEl = row ? el.querySelector(':scope > td, :scope > th') : el;
    if (!faceEl) continue;
    judge('고른 면', faceEl, paint(row ? (el.closest('table')?.parentElement || el.parentElement) : el.parentElement), '놓인 면');
    // 상태 세기 순서: 사이드바의 지금 항목은 같은 목록의 hover 바탕(--cherrie-bg-side-hover)보다 옆 띠와 더 갈려야 한다.
    // hover 는 캡처에 찍히지 않으므로 토큰 값을 옆 띠에 칠해 견준다. 고리가 있어도 면이 hover 보다 약하면 마우스를 올린 항목이 더 눈에 띈다
    if (!row && faceEl.closest('.cherrie-sidebar') && ownBg(faceEl)[3] >= .5) {
      // 옆 띠(bg-side) 위에 놓인 사이드바만 본다. 휴대폰 메뉴처럼 다른 면에 둔 사이드바는 hover 규칙도 다르다
      const cs = getComputedStyle(faceEl), hoverCss = cs.getPropertyValue('--cherrie-bg-side-hover').trim(), sideCss = cs.getPropertyValue('--cherrie-bg-side').trim();
      const side = paint(el.parentElement);
      if (hoverCss && sideCss && ratioOf(side, over(rgba(sideCss), [255, 255, 255, 1])) < 1.01) {
        stateChecked++;
        const face = paint(faceEl), hover = over(rgba(hoverCss), side);
        const rc = ratioOf(face, side), rh = ratioOf(hover, side);
        // 0.02 는 rgb 반올림 여유다(밝은 테마는 알약 1.103·hover 1.097 로 거의 같다)
        if (rc + .02 < rh) stateSurface.push({ kind: '지금과 hover 순서', selector: selector(faceEl), ratio: +rc.toFixed(3), ring: 1, hover: +rh.toFixed(3), face: face.slice(0, 3).map(Math.round), against: side.slice(0, 3).map(Math.round), againstLabel: '옆 띠(hover ' + rh.toFixed(3) + ')', threshold: +rh.toFixed(3) });
      }
    }
    // 같은 묶음의 꺼진 형제가 고른 면과 같은 바탕이면 꺼짐이 고름처럼 보인다
    if (ownBg(faceEl)[3] < .5) continue;
    for (const sib of el.parentElement.children) {
      // 켜진 채 꺼진 형제는 고름 바탕을 남기는 것이 맞다(켜져 있으나 바꿀 수 없음). 고르지 않은 꺼진 형제만 견준다
      if (sib === el || !sib.matches(':disabled, [aria-disabled="true"]') || sib.matches('[aria-pressed="true"], [aria-checked="true"], [aria-selected="true"]') || ownBg(sib)[3] < .5 || !stateShown(sib)) continue;
      stateChecked++;
      const a = paint(sib), b = paint(faceEl), r = ratioOf(a, b);
      if (r < STATE_MIN) stateSurface.push({ kind: '꺼짐과 고름', selector: selector(sib), ratio: +r.toFixed(3), ring: 1, face: a.slice(0, 3).map(Math.round), against: b.slice(0, 3).map(Math.round), againstLabel: selector(faceEl), threshold: STATE_MIN });
    }
  }
  // 2) 꺼지거나 읽기 전용인 입력 칸: 테두리와 바탕이 있는 가장 가까운 틀을 같은 테마의 보통 칸 바탕(--cherrie-surface)과 견준다
  for (const input of document.querySelectorAll('input:not([type="hidden"], [type="checkbox"], [type="radio"], [type="range"], [type="file"], [type="color"]):is(:disabled, [readonly]), textarea:is(:disabled, [readonly]), select:disabled')) {
    let box = null;
    for (let p = input, depth = 0; p && depth < 4; p = p.parentElement, depth++) {
      if (parseFloat(getComputedStyle(p).borderTopWidth) >= 1 && ownBg(p)[3] >= .5) { box = p; break; }
    }
    if (!box || !stateShown(box)) continue;
    contexts.push(box);
    const normal = over(rgba(getComputedStyle(box).getPropertyValue('--cherrie-surface').trim() || 'transparent'), [255, 255, 255, 1]);
    judge('꺼진 칸', box, normal, '보통 칸(--cherrie-surface)', false);
  }
  // 3) 상태 면 안의 태그·배지: 놓인 면과 같은 바탕이면 태그인지 알 수 없다
  for (const ctx of contexts) for (const chip of ctx.querySelectorAll('.cherrie-tag, .cherrie-badge:not(.cherrie-badge--count)')) {
    if (chip.parentElement && stateShown(chip)) judge('상태 면 위 태그', chip, paint(chip.parentElement), '놓인 면');
  }
  // 4) 중립 개수 원(탭 안 개수 등): 놓인 면과 같은 회색이면 원 모양이 사라지고 숫자만 뜬다. 색 있는 개수 원은 judge 가 색으로 통과시킨다
  for (const chip of document.querySelectorAll('.cherrie-badge--count')) {
    if (chip.parentElement && stateShown(chip)) judge('개수 원', chip, paint(chip.parentElement), '놓인 면');
  }
  const width = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
  const height = document.body.getBoundingClientRect().height;
  return {
    filledIcons, linkLeaks, programFocusRing, floatAnchors, footCover,
    stateSurface, stateChecked,
    overflow: width > innerWidth ? { scrollWidth: width, viewportWidth: innerWidth } : null,
    blank: height < 40 || visibleCharacters === 0 ? { bodyHeight: height, visibleCharacters } : null,
    icons: [...document.querySelectorAll('i[data-icon]')].map(el => ({ selector: selector(el), icon: el.dataset.icon })),
    contrast: failures, checkedText, visibleCharacters, bodyHeight: height, unsupported,
  };
}

// Layout is deliberately separate from the contrast gate: it is advisory unless
// the caller opts into --layout-strict. No DOM/style mutations are made here.
// 줄 맨 앞 아이콘 시작선(auditIconStart). 바탕·테두리 없는 단추(아이콘 도구 단추, 테두리 없는 토글)가 줄 맨 앞에 오면
// 보이는 시작선은 단추 가장자리가 아니라 아이콘(글자)의 왼쪽 끝이다. 그 끝이 줄의 시작선(단추를 감싼 상자들의 안쪽 왼쪽 끝 중 가장 안쪽)보다
// 0.5px 넘게 들어가 있으면 잡는다. 고치는 법은 단추에 cherrie-flush-start(--_flush 만큼 음수 여백)다.
// 거꾸로 더 당겨진 것도 잡는다: 아이콘이 시작선보다 0.5px 넘게 밖에 있거나(이미 맞은 단추에 음수 여백을 또 줌), 음수 여백을 받은 단추가 같은 줄의 앞 요소와 겹친다(줄 맨 앞이 아닌 단추에 cherrie-flush-start).
// 빼는 경우: 가운데·오른쪽 정렬 줄(표의 동작 칸), 담은 상자 폭을 다 쓰는 단추의 가운데 글자(보드 칸의 「더 보기」), margin-inline-start: auto 로 오른쪽 끝에 민 묶음, 같은 줄에서 아이콘 앞에 다른 글자·요소가 있음, 단추가 상자를 채우는 묶음(Toolbar·ToggleGroup·분할 선택·단추 묶음·쪽 넘김·달력 머리·예시 틀 조작 묶음),
// 겹쳐 뜨는 층(메뉴·대화상자·말풍선 등)
export function auditIconStart() {
  const TOL = .5, warnings = [];
  let checked = 0;
  const round = n => Math.round(n * 10) / 10;
  const style = el => getComputedStyle(el);
  const rect = el => el.getBoundingClientRect();
  const clear = c => !c || c === 'transparent' || /^rgba\(.*,\s*0\)$/.test(c);
  const painted = el => { const s = style(el); return !clear(s.backgroundColor) || s.boxShadow !== 'none' || ['Top', 'Right', 'Bottom', 'Left'].some(k => parseFloat(s['border' + k + 'Width']) > 0 && !clear(s['border' + k + 'Color'])); };
  const FLOATING = 'dialog, [popover], .cherrie-overlay, .cherrie-menu, .cherrie-tooltip, .cherrie-popover, .cherrie-hover-card, .cherrie-toast, .cherrie-toast-region, .cherrie-command-palette, .cherrie-bottom-sheet, .cherrie-mobile-menu, .cherrie-sr-only, template';
  // 단추가 상자를 채우는 묶음: 첫 단추의 면이 묶음 상자의 가장자리이므로 아이콘을 당기지 않는다
  // 날짜 칸이 가운데 정렬인 달력 머리, 예시 틀 막대의 조작 묶음도 같은 묶음으로 본다(위아래에 맞출 글자 시작선이 없다)
  const GROUPS = '.cherrie-toolbar, [role="toolbar"], .cherrie-toggle-group, .cherrie-segmented, .cherrie-btn-group, .cherrie-button-group, .cherrie-pagination, .cherrie-calendar__head, .cherrie-example__controls';
  function visible(el) {
    const r = rect(el);
    if (r.width < .5 || r.height < .5) return false;
    for (let p = el; p && p.nodeType === 1; p = p.parentElement) { const s = style(p); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity <= .001) return false; }
    return true;
  }
  const contentLeft = el => { const s = style(el); return rect(el).left + parseFloat(s.borderLeftWidth) + parseFloat(s.paddingLeft); };
  function inkRight(b) {
    const xs = [];
    for (const svg of b.querySelectorAll('svg')) if (visible(svg)) xs.push(rect(svg).right);
    const walker = document.createTreeWalker(b, NodeFilter.SHOW_TEXT, { acceptNode: n => n.textContent.trim() && !n.parentElement.closest('.cherrie-sr-only, .cherrie-badge') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
    const range = document.createRange();
    for (let n = walker.nextNode(); n; n = walker.nextNode()) { range.selectNodeContents(n); for (const q of range.getClientRects()) if (q.width > .5) xs.push(q.right); }
    return xs.length ? Math.max(...xs) : null;
  }
  function inkLeft(b) {
    const xs = [];
    for (const svg of b.querySelectorAll('svg')) if (visible(svg)) xs.push(rect(svg).left);
    const walker = document.createTreeWalker(b, NodeFilter.SHOW_TEXT, { acceptNode: n => n.textContent.trim() && !n.parentElement.closest('.cherrie-sr-only, .cherrie-badge') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
    const range = document.createRange();
    for (let n = walker.nextNode(); n; n = walker.nextNode()) { range.selectNodeContents(n); for (const r of range.getClientRects()) if (r.width > .5) xs.push(r.left); }
    return xs.length ? Math.min(...xs) : null;
  }
  const selector = el => { const parts = []; while (el && el !== document.documentElement) { if (el.id) { parts.unshift('#' + CSS.escape(el.id)); break; } parts.unshift(el.localName + [...el.classList].slice(0, 3).map(c => '.' + CSS.escape(c)).join('')); el = el.parentElement; } return parts.join(' > '); };
  for (const b of document.querySelectorAll('.cherrie-btn, .cherrie-toggle-button')) {
    if (b.closest(FLOATING) || b.closest(GROUPS) || !visible(b) || painted(b)) continue;
    const r = rect(b), ink = inkLeft(b);
    if (ink == null) continue;
    // 음수 여백(cherrie-flush-start·부품의 --_flush)을 받은 단추가 같은 줄의 앞 요소와 겹치면 줄 맨 앞이 아닌데 당긴 것이다
    if (parseFloat(style(b).marginLeft) < -TOL) {
      const row = el => { const s = style(el); return /^inline/.test(s.display) || (/flex/.test(s.display) && !/column/.test(s.flexDirection)); };
      let x = b, prev = null;
      while (!prev && x.parentElement && x.parentElement !== document.body) {
        prev = x.previousElementSibling;
        while (prev && !visible(prev)) prev = prev.previousElementSibling;
        if (prev || !row(x.parentElement)) break;
        x = x.parentElement;
      }
      const pr = prev && rect(prev);
      if (pr && pr.bottom > r.top + 1 && pr.top < r.bottom - 1 && r.left < pr.right - TOL) {
        warnings.push({ category: '줄 맨 앞 아이콘', message: `음수 여백을 받은 단추가 같은 줄의 앞 요소(x ${round(pr.left)}–${round(pr.right)})와 ${round(pr.right - r.left)}px 겹친다. 줄 맨 앞이 아니면 cherrie-flush-start 를 떼라`, selector: selector(b), classes: [...b.classList].join(' '), text: (b.getAttribute('aria-label') || b.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40), ink: round(ink), start: round(pr.right), rect: { x: round(r.left + scrollX), y: round(r.top + scrollY), width: round(r.width), height: round(r.height) } });
        continue;
      }
    }
    const inset = ink - r.left;
    if (inset <= TOL) continue;
    // 칸 폭으로 늘린 단추의 가운데 글자(보드 칸 맨 아래 「17개 더 보기」처럼 줄 폭을 다 쓰는 단추)는 줄 맨 앞 글자가 아니다.
    // 단추가 담은 상자의 안쪽 폭을 다 쓰고(1px 안, 칸 폭으로 늘어남) 글자 좌우 빈 폭이 같으면(2px 안) 가운데 정렬 줄로 보고 뺀다
    const inkR = inkRight(b), host = b.parentElement, hs = style(host);
    const hostWidth = rect(host).width - parseFloat(hs.paddingLeft) - parseFloat(hs.paddingRight) - parseFloat(hs.borderLeftWidth) - parseFloat(hs.borderRightWidth);
    if (inkR != null && Math.abs(inset - (r.right - inkR)) <= 2 && r.width >= hostWidth - 1 && r.width - (inkR - ink) > 48) continue;
    // 줄 상자: 가로로 놓인 칸(flex 가로 줄·inline·여러 열 grid의 칸)이면 그 부모로 올라간다. 세로로 쌓는 상자에서 멈춘다.
    // 올라가며 지난 상자들(말풍선 고정점·도구 줄)의 안쪽 왼쪽 끝 중 가장 안쪽이 줄의 시작선이다
    const across = el => { const s = style(el); return /^inline/.test(s.display) || (/flex/.test(s.display) && !/column/.test(s.flexDirection)) || (/grid/.test(s.display) && s.gridTemplateColumns.trim().split(/\s+/).length > 1); };
    let line = b.parentElement, start = contentLeft(line);
    while (line.parentElement && line.parentElement !== document.body && across(line.parentElement)) { line = line.parentElement; start = Math.max(start, contentLeft(line)); }
    // 줄 상자를 담은 세로 상자의 안쪽 왼쪽 끝도 본다: 줄에 손으로 준 음수 여백(margin-left: -8px)이 시작선을 따라 옮기지 않게 한다
    if (line.parentElement && line.parentElement !== document.body) start = Math.max(start, contentLeft(line.parentElement));
    const ls = style(line);
    if (/^(center|right|end)$/.test(ls.textAlign) || (/flex/.test(ls.display) && !/column/.test(ls.flexDirection) && /center|end|right|space-around|space-evenly/.test(ls.justifyContent))) continue;
    if (r.left > start + TOL) continue; // 줄 시작선보다 뒤에서 시작한다(앞에 다른 것이 있거나 가운데·끝 정렬)
    // flex 가로 줄에서 단추를 담은 칸이 줄 안쪽 왼쪽 끝보다 뒤에 있으면(margin-inline-start: auto 로 오른쪽 끝에 민 도구 묶음이 감긴 줄) 줄 맨 앞이 아니다
    if (/flex/.test(ls.display) && !/column/.test(ls.flexDirection)) { let item = b; while (item.parentElement !== line) item = item.parentElement; if (item !== b && rect(item).left > contentLeft(line) + TOL) continue; }
    // 같은 줄에서 아이콘보다 앞에 놓인 글자·요소가 있으면 줄 맨 앞이 아니다
    const sameRow = q => q.right <= ink + TOL && q.bottom > r.top + 1 && q.top < r.bottom - 1;
    if ([...line.querySelectorAll('svg, img, input, select, textarea, button, a, .cherrie-avatar, .cherrie-badge')].some(el => el !== b && !b.contains(el) && !el.contains(b) && visible(el) && sameRow(rect(el)))) continue;
    const texts = document.createTreeWalker(line, NodeFilter.SHOW_TEXT, { acceptNode: n => n.textContent.trim() && !b.contains(n) && visible(n.parentElement) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
    let textBefore = false;
    const range = document.createRange();
    for (let n = texts.nextNode(); n && !textBefore; n = texts.nextNode()) { range.selectNodeContents(n); textBefore = [...range.getClientRects()].some(q => q.width > .5 && sameRow(q)); }
    if (textBefore) continue;
    checked++;
    if (Math.abs(ink - start) > TOL) warnings.push({ category: '줄 맨 앞 아이콘', message: ink > start ? `바탕 없는 단추의 아이콘·글자가 x ${round(ink)} 에서 시작해 줄 시작선 x ${round(start)} 보다 ${round(ink - start)}px 들어가 있다(cherrie-flush-start)` : `바탕 없는 단추의 아이콘·글자가 x ${round(ink)} 에서 시작해 줄 시작선 x ${round(start)} 보다 ${round(start - ink)}px 밖으로 나가 있다(이미 시작선에 맞은 단추에 음수 여백을 또 줬다)`, selector: selector(b), classes: [...b.classList].join(' '), text: (b.getAttribute('aria-label') || b.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40), ink: round(ink), start: round(start), rect: { x: round(r.left + scrollX), y: round(r.top + scrollY), width: round(r.width), height: round(r.height) } });
  }
  return { checked, warnings };
}

// 누름 범위 겹침(auditHitOverlap). 좁은 폭·손가락 화면에서 아이콘 단추·글자 단추는 보이는 크기를 두고 ::after 로 누름 범위만 44px 로 넓힌다(button.css).
// 이웃한 두 단추의 누름 범위(테두리 상자와 ::after 상자를 합친 것)가 0.5px 넘게 겹치면, 앞 단추의 보이는 가장자리를 눌러도 뒤에 그려진 단추가 눌린다.
// 한 단추가 다른 단추 안에 든 경우(중첩)는 뺀다. 고치는 법은 단추 사이 간격을 (44 − 보이는 크기) + 8 이상으로 벌리는 것이다
export function auditHitOverlap() {
  const TOL = .5, warnings = [];
  const round = n => Math.round(n * 10) / 10;
  const selector = el => { const parts = []; while (el && el !== document.documentElement) { if (el.id) { parts.unshift('#' + CSS.escape(el.id)); break; } parts.unshift(el.localName + [...el.classList].slice(0, 3).map(c => '.' + CSS.escape(c)).join('')); el = el.parentElement; } return parts.join(' > '); };
  function visible(el) {
    const r = el.getBoundingClientRect();
    if (r.width < .5 || r.height < .5) return false;
    for (let p = el; p && p.nodeType === 1; p = p.parentElement) { const s = getComputedStyle(p); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity <= .001 || s.pointerEvents === 'none') return false; }
    return true;
  }
  function hitRect(b) {
    const r = b.getBoundingClientRect();
    let box = { left: r.left, right: r.right, top: r.top, bottom: r.bottom };
    const a = getComputedStyle(b, '::after');
    if (a.content === 'none' || a.position !== 'absolute' || a.pointerEvents === 'none') return box;
    const s = getComputedStyle(b);
    const padLeft = r.left + parseFloat(s.borderLeftWidth), padTop = r.top + parseFloat(s.borderTopWidth);
    let ty = 0;
    if (a.translate && a.translate !== 'none') ty = parseFloat(a.translate.split(/\s+/)[1] || '0');
    const left = padLeft + parseFloat(a.left), top = padTop + parseFloat(a.top) + ty;
    const width = parseFloat(a.width), height = parseFloat(a.height);
    if (![left, top, width, height].every(Number.isFinite)) return box;
    return { left: Math.min(box.left, left), right: Math.max(box.right, left + width), top: Math.min(box.top, top), bottom: Math.max(box.bottom, top + height) };
  }
  const depth = (el, top) => { let n = 0; for (let p = el; p && p !== top; p = p.parentElement) n++; return n; };
  function near(x, y) { let c = x.parentElement; while (c && !c.contains(y)) c = c.parentElement; return c && depth(x, c) <= 3 && depth(y, c) <= 3; }
  const items = [...document.querySelectorAll('.cherrie-btn, .cherrie-toggle-button')].filter(visible).map(el => ({ el, r: el.getBoundingClientRect(), hit: hitRect(el) }));
  const checked = items.length;
  for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
    const a = items[i], b = items[j];
    if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
    // 보이는 면끼리 이미 맞닿거나 겹친 단추(ButtonGroup 처럼 테두리를 겹친 묶음)는 이 판정이 아니다. 넓힌 누름 범위가 만든 겹침만 본다
    if (Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left) > -TOL && Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top) > -TOL) continue;
    // 같은 줄의 이웃만 견준다: 가장 가까운 공통 조상이 두 단추에서 세 단계 안이어야 한다(다른 층·다른 구역의 단추가 우연히 가까운 경우는 뺀다)
    if (!near(a.el, b.el)) continue;
    // 같은 줄(세로 가운데가 1px 안)에 나란히 선 단추만 본다
    if (Math.abs((a.r.top + a.r.bottom) - (b.r.top + b.r.bottom)) / 2 > 1) continue;
    const x0 = Math.max(a.hit.left, b.hit.left), x1 = Math.min(a.hit.right, b.hit.right), y0 = Math.max(a.hit.top, b.hit.top), y1 = Math.min(a.hit.bottom, b.hit.bottom);
    if (x1 - x0 <= TOL || y1 - y0 <= TOL) continue;
    // 겹친 자리가 한 단추의 보이는 면까지 들어가면, 그 면을 눌러도 옆 단추가 잡힐 수 있다(뒤에 그려진 쪽이 가져간다)
    const face = q => Math.min(x1, q.right) - Math.max(x0, q.left) > TOL && Math.min(y1, q.bottom) - Math.max(y0, q.top) > TOL;
    if (!face(a.r) && !face(b.r)) continue; // 두 단추 사이 빈 틈에서만 겹치면 어느 쪽이 잡혀도 보이는 면은 지켜진다
    warnings.push({ category: '누름 범위 겹침', message: `두 단추의 누름 범위가 ${round(x1 - x0)}×${round(y1 - y0)}px 겹쳐, 한 단추의 보이는 면 안을 눌러도 옆 단추가 잡힐 수 있다`, a: selector(a.el), b: selector(b.el), text: [a.el, b.el].map(el => (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 30)), overlap: { x: round(x1 - x0), y: round(y1 - y0) } });
  }
  return { checked, warnings };
}

export function auditLayout(options = {}) {
  // 눈금은 tokens.json 에서 만든 목록을 받는다(layout-tokens.mjs). 손으로 적은 기본값은 두지 않는다
  if (!Array.isArray(options.controlHeights) || !Array.isArray(options.spacing)) throw new Error('auditLayout: controlHeights·spacing 을 layout-tokens.mjs 로 읽어 넘기세요');
  const heightOnly = options.heightOnly === true;
  // 390px 검사(heightOnly)는 손가락 화면 높이(touchHeights, 44px)도 눈금으로 본다
  const heights = heightOnly && Array.isArray(options.touchHeights) ? [...new Set([...options.controlHeights, ...options.touchHeights])].sort((a, b) => a - b) : options.controlHeights;
  const spacing = options.spacing;
  const warnings = [], checked = { controls: 0, rows: 0, alignment: 0, spacingElements: 0, repeatedGroups: 0 };
  const skipped = { previewElements: 0, hiddenElements: 0, multilineRepeated: 0 };
  const round = n => +n.toFixed(3);
  const styleCache = new Map(), rectCache = new Map();
  const style = el => { if (!styleCache.has(el)) styleCache.set(el, getComputedStyle(el)); return styleCache.get(el); };
  const rect = el => { if (!rectCache.has(el)) rectCache.set(el, el.getBoundingClientRect()); return rectCache.get(el); };
  const ui = el => [...el.classList].some(c => c.startsWith('cherrie-') && c !== 'cherrie-root');
  const preview = el => [...el.classList].some(c => c.startsWith('pv-'));
  function inComponent(el) {
    // A cherrie-* component starts a fresh scope inside a pv-* demonstration wrapper.
    // A nested pv-* branch ends that scope until the next real component.
    for (let p = el; p && p !== document.body; p = p.parentElement) {
      if (preview(p)) return false;
      if (ui(p)) return true;
    }
    return false;
  }
  function visible(el, ignoreClip = false) {
    const r = rect(el);
    if (r.width < .5 || r.height < .5 || r.right <= 0 || r.left >= innerWidth) return false;
    for (let p = el; p; p = p.parentElement) {
      const s = style(p);
      if (s.display === 'none' || s.visibility !== 'visible' || +s.opacity <= .001 || s.contentVisibility === 'hidden') return false;
      const b = rect(p);
      if (s.clip !== 'auto' && s.clip !== 'none' && b.width <= 1 && b.height <= 1) return false;
      if (!ignoreClip && /(hidden|clip|auto|scroll)/.test(s.overflowY) && (r.bottom <= b.top || r.top >= b.bottom)) return false;
      if (!ignoreClip && /(hidden|clip|auto|scroll)/.test(s.overflowX) && (r.right <= b.left || r.left >= b.right)) return false;
    }
    return true;
  }
  function selector(el) {
    const parts = [];
    while (el && el !== document.documentElement) {
      if (el.id) { parts.unshift('#' + CSS.escape(el.id)); break; }
      let p = el.localName + [...el.classList].slice(0, 3).map(c => '.' + CSS.escape(c)).join('');
      const peers = el.parentElement ? [...el.parentElement.children].filter(c => c.localName === el.localName) : [];
      if (peers.length > 1) p += `:nth-of-type(${peers.indexOf(el) + 1})`;
      parts.unshift(p); el = el.parentElement;
    }
    return parts.join(' > ');
  }
  const box = r => ({ x: round(r.left + scrollX), y: round(r.top + scrollY), width: round(r.width), height: round(r.height) });
  const describe = el => ({ selector: selector(el), classes: [...el.classList].join(' '), tag: el.localName, text: (el.value || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80), rect: box(rect(el)) });
  function warn(category, el, message, data = {}) {
    warnings.push({ category, message, ...describe(el), ...data });
  }
  const rules = [];
  function walkRules(list) {
    for (const rule of list) {
      if (rule.conditionText && rule.constructor.name === 'CSSMediaRule' && !matchMedia(rule.conditionText).matches) continue;
      if (rule.selectorText && rule.style) rules.push(rule);
      else if (rule.cssRules) walkRules(rule.cssRules);
    }
  }
  for (const sheet of document.styleSheets) { try { walkRules(sheet.cssRules); } catch {} }
  function authored(el, property) {
    const base = property.startsWith('padding') ? 'padding' : property.startsWith('margin') ? 'margin' : property.endsWith('gap') ? 'gap' : property;
    const side = property.split('-').at(-1), horizontal = ['left','right'].includes(side);
    const logicalSide = horizontal ? ((side==='left') !== (style(el).direction==='rtl') ? 'start' : 'end') : (side==='top' ? 'start' : 'end');
    const axis = horizontal ? 'inline' : 'block';
    const aliases = base==='padding' || base==='margin' ? [property, `${base}-${axis}-${logicalSide}`, `${base}-${axis}`, base] : [property,base];
    const declaration = css => aliases.map(p=>({ property:p, value:css.getPropertyValue(p) })).find(v=>v.value);
    const result = [];
    for (const r of rules) {
      const authoredValue = declaration(r.style);
      const value = authoredValue?.value;
      if (!value) continue;
      try { if (el.matches(r.selectorText)) result.push({ rule: r.selectorText, property: authoredValue.property, value }); } catch {}
    }
    const inlineValue = el.style && declaration(el.style);
    if (inlineValue) result.push({ rule: 'style attribute', ...inlineValue });
    return result.slice(-5);
  }
  const controlsSelector = '.cherrie-btn,input.cherrie-input,select.cherrie-select,.cherrie-combobox__control,.cherrie-multi-select__control,.cherrie-tag-input__control,.cherrie-number-input,.cherrie-date-input__box,.cherrie-time-input__box,.cherrie-datetime-input__box,.cherrie-date-range-input__box,.cherrie-segmented,.cherrie-toggle-button,.cherrie-pagination__page';
  let controls = [...document.querySelectorAll(controlsSelector)].filter(visible);
  // Date/time wrappers and their cherrie-input have the same outer rectangle. Measure
  // the wrapper once, and do not mistake internal controls for peer fields.
  controls = controls.filter(el => !controls.some(p => p !== el && p.contains(el) && !p.matches('.cherrie-segmented')));
  for (const el of controls) {
    checked.controls++;
    const h = rect(el).height;
    if (!heights.some(n => Math.abs(n - h) <= .5)) warn('control-height', el, `조작 요소 높이 ${round(h)}px (기준 ${heights.join('/')}px ±0.5)`, { height: round(h), expected: heights, authored: authored(el, 'height') });
  }
  if (heightOnly) return { mode: 'height-only', textMethod: 'Range.getClientRects() first visual line; group center for multi-line list bodies; native input content box approximation', checked, skipped, warnings };
  const all = [...document.body.querySelectorAll('*')].filter(el => {
    if (!inComponent(el)) { skipped.previewElements++; return false; }
    if (!visible(el)) { skipped.hiddenElements++; return false; }
    return true;
  });
  // Same-parent row checks include input/button wrappers and groups in toolbars.
  // Preview arrangement rows intentionally compare different size variants.
  const parents = new Set(controls.map(el => el.parentElement));
  for (const el of all) if (/(flex|inline)/.test(style(el).display)) parents.add(el);
  for (const parent of parents) {
    if (!parent || preview(parent) || !inComponent(parent)) continue;
    const s = style(parent);
    if (s.flexDirection?.startsWith('column') || !/(flex|inline|block)/.test(s.display)) continue;
    const peers = controls.filter(el => parent.contains(el) && !controls.some(p => p !== el && parent.contains(p) && p.contains(el)));
    if (peers.length < 2) continue;
    // Partition actual rendered lines. Wrapped controls on different rows are
    // not compared; absolute end adornments do not count as neighboring fields.
    const rows = [];
    for (const el of peers) {
      if (['absolute', 'fixed'].includes(style(el).position)) continue;
      const r = rect(el), cy = r.top + r.height / 2;
      const row = rows.find(g => Math.abs(g.center - cy) <= Math.max(2, Math.min(g.height, r.height) / 2));
      if (row) row.items.push(el); else rows.push({ center: cy, height: r.height, items: [el] });
    }
    for (const row of rows.filter(g => g.items.length > 1)) {
      checked.rows++;
      const values = row.items.map(el => rect(el).height);
      if (Math.max(...values) - Math.min(...values) > .5) warn('row-height', parent, `같은 줄 높이: ${values.map(round).join(' / ')}px`, { peers: row.items.map(describe), heights: values.map(round), delta: round(Math.max(...values) - Math.min(...values)) });
    }
  }
  function textLines(el, includeClipped = false) {
    const result = [], walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.textContent.trim() || node.parentElement.closest('svg,script,style,.cherrie-sr-only')) continue;
      if (!visible(node.parentElement, includeClipped)) continue;
      const range = document.createRange(); range.selectNodeContents(node);
      for (const r of range.getClientRects()) if (r.width > .5 && r.height > .5) result.push({ r, el: node.parentElement, text: node.textContent.trim().slice(0, 60) });
    }
    return result.sort((a,b) => a.r.top - b.r.top || a.r.left - b.r.left);
  }
  function lineCount(lines) {
    const rows = [];
    for (const {r} of lines) {
      const row = rows.find(g=>Math.min(g.bottom,r.bottom)-Math.max(g.top,r.top) > Math.min(g.height,r.height)*.4);
      if (!row) rows.push({top:r.top,bottom:r.bottom,height:r.height});
    }
    return rows.length;
  }
  const atomic = 'svg,.cherrie-icon,.cherrie-avatar,.cherrie-badge,.cherrie-spinner,.cherrie-status-dot,.cherrie-badge__dot,.cherrie-check__box,.cherrie-radio__dot,.cherrie-switch__track,kbd,.cherrie-kbd';
  const firstLine = '.cherrie-alert,.cherrie-toast,.cherrie-check,.cherrie-radio,.cherrie-field__error,.cherrie-banner';
  function part(el, useFirstLine) {
    const r = rect(el), s = style(el);
    if (el.matches(atomic) || el.matches('button') && el.querySelector('svg') && !el.textContent.trim()) return { ...describe(el), center: round(r.top + r.height/2), method: 'element-box' };
    if (el.matches('input,select')) {
      if (['checkbox','radio','hidden'].includes(el.type)) return null;
      const top = parseFloat(s.borderTopWidth) + parseFloat(s.paddingTop);
      const bottom = parseFloat(s.borderBottomWidth) + parseFloat(s.paddingBottom);
      return { ...describe(el), center: round(r.top + top + (r.height-top-bottom)/2), method: 'native-input-content-box' };
    }
    const lines = textLines(el);
    if (!lines.length) {
      if (el.querySelector(atomic) || el.matches('.cherrie-list__actions')) return { ...describe(el), center: round(r.top+r.height/2), method: 'element-group-box' };
      return null;
    }
    const count = lineCount(textLines(el, true));
    if (count > 1 && !useFirstLine) return { ...describe(el), center: round(r.top+r.height/2), method: 'multiline-group-box', lines: count };
    const line = lines[0];
    return { ...describe(el), center: round(line.r.top+line.r.height/2), textRect: box(line.r), method: 'Range-first-line', text: line.text };
  }
  for (const parent of all) {
    if (parent.matches('svg,svg *')) continue;
    const s = style(parent), first = parent.matches(firstLine);
    const row = /flex/.test(s.display) && !s.flexDirection.startsWith('column');
    const inline = s.display === 'inline' && (parent.querySelector(atomic) || parent.matches('.cherrie-breadcrumb__item,.cherrie-status'));
    if (!first && !(row && s.alignItems === 'center') && !inline) continue;
    const parts = [];
    for (const node of parent.childNodes) {
      if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
        const range = document.createRange(); range.selectNodeContents(node);
        const r = [...range.getClientRects()].find(r => r.width > .5 && r.height > .5);
        if (r) parts.push({ selector: selector(parent) + '::text', classes: parent.className.baseVal ?? parent.className, text: node.textContent.trim().slice(0,60), rect: box(r), center: round(r.top+r.height/2), method: 'Range-first-line' });
      } else if (node.nodeType === Node.ELEMENT_NODE && visible(node) && !preview(node)) {
        // align-items:center 줄에서 align-self 로 가운데를 일부러 벗어난 자식(예: 여러 줄 목록 행의 메타·아이콘을 제목 첫 줄에 맞춤)은 견주지 않는다
        if (!first && row && !/^(auto|normal|center|stretch)$/.test(style(node).alignSelf)) continue;
        const p = part(node, first); if (p) parts.push(p);
      }
    }
    if (parts.length < 2) continue;
    // Only overlapping horizontal siblings; ignore intentional wraps.
    const groups = [];
    for (const p of parts) {
      const g = groups.find(g => p.rect.y < g.bottom-.5 && p.rect.y+p.rect.height > g.top+.5);
      if (g) { g.parts.push(p); g.top=Math.max(g.top,p.rect.y); g.bottom=Math.min(g.bottom,p.rect.y+p.rect.height); }
      else groups.push({top:p.rect.y,bottom:p.rect.y+p.rect.height,parts:[p]});
    }
    for (const g of groups.filter(g=>g.parts.length>1)) {
      checked.alignment++;
      const centers = g.parts.map(p=>p.center), delta = Math.max(...centers)-Math.min(...centers);
      if (delta > 1) warn('vertical-center', parent, `세로 중심 차이 ${round(delta)}px${first ? ' (첫 줄 기준)' : ''}`, { delta: round(delta), reference: first ? 'first-line' : 'row', peers: g.parts, authored: authored(parent, 'align-items') });
    }
  }
  const properties = ['row-gap','column-gap','padding-top','padding-right','padding-bottom','padding-left','margin-top','margin-right','margin-bottom','margin-left'];
  for (const el of all) {
    if (el.matches('svg,svg *')) continue;
    checked.spacingElements++;
    const s = style(el), groups = { 'spacing-grid': [], 'spacing-calculated': [] };
    for (const property of properties) {
      const raw = s.getPropertyValue(property), n = parseFloat(raw);
      if (!raw.endsWith('px') || !Number.isFinite(n) || spacing.some(v=>Math.abs(v-n)<=.05)) continue;
      const source = authored(el, property);
      const computed = source.some(v=>/calc\(|auto|%/.test(v.value)) || spacing.some(v=>Math.abs(Math.abs(v-n)-1)<=.05);
      groups[computed ? 'spacing-calculated' : 'spacing-grid'].push({ property, value: round(n), authored: source, classification: computed ? 'calc/auto or possible 1px border correction (candidate)' : 'outside spacing tokens' });
    }
    for (const [category, values] of Object.entries(groups)) if (values.length) warn(category, el, `${category==='spacing-calculated'?'눈금 밖(계산)':'간격 눈금 밖'}: ${values.map(v=>v.property+' '+v.value+'px').join(', ')}`, { values });
  }
  const repeatedPattern = /(?:__row|__item|__option|__tab|(?:^|-)card|__page)$/;
  for (const parent of [document.body, ...all]) {
    const buckets = new Map();
    for (const el of parent.children) {
      if (!inComponent(el) || !visible(el)) continue;
      // Full class set keeps deliberate small/large variants in separate groups.
      if (![...el.classList].some(c=>c.startsWith('cherrie-') && repeatedPattern.test(c)) && !el.matches('tr')) continue;
      const key = [...el.classList].sort().join(' ') + '|' + el.localName;
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(el);
    }
    for (const peers of buckets.values()) {
      const single = peers.filter(el => {
        const lines = textLines(el, true);
        if (lineCount(lines)>1) { skipped.multilineRepeated++; return false; }
        return true;
      });
      if (single.length<2) continue;
      checked.repeatedGroups++;
      const measurements = single.map(el=>({ ...describe(el), height: round(rect(el).height), padding: ['Top','Right','Bottom','Left'].map(side=>parseFloat(style(el)['padding'+side])) }));
      if (measurements.some(m=>Math.abs(m.height-measurements[0].height)>.5 || m.padding.some((v,i)=>Math.abs(v-measurements[0].padding[i])>.5))) warn('repeated-consistency', parent, `반복 요소 ${single[0].className}: 높이·안쪽 여백 다름`, { peers: measurements });
    }
  }
  return { mode: 'full', textMethod: 'Range.getClientRects() first visual line; group center for multi-line list bodies; native input content box approximation', thresholds: { controlHeight: .5, rowHeight: .5, verticalCenter: 1, spacing: .05, repeated: .5 }, controlHeights: heights, spacingTokens: spacing, checked, skipped, warnings };
}

// ─────────────────────────────────────────────────────────────────────────────
// 쪽 단위 검사(auditPage). 샘플 사이트를 띄운 화면 전체를 재서 밀도·쪽 틀 규칙을 본다(명세 7절 「쪽 단위 검사」).
// 아래 열(PAGE_GATES)은 관문이다. capture.mjs 가 샘플 사이트에서 관문 경고(gate: true)를 실패로 센다(--page-advisory 면 경고). 나머지(PAGE_WARNINGS)는 끝까지 경고다.
// 기대값은 탐침으로 읽는다: 재려는 요소 안에 width: var(--역할) 인 보이지 않는 요소를 잠깐 넣고 폭을 잰 뒤 지운다.
// 요소에 data-audit-skip="<판정>: <이유>" 를 달면 그 요소와 자손을 그 판정에서 뺀다. 이유가 비면 「건너뛰기 이유 없음」이고 관문과 같이 실패다(명세 7절). 뺀 것은 skipped 에 남는다.
export const PAGE_GATES = ['밀도 속성과 섬', '상표와 쪽 제목', '시작선 수', '절 안 시작선', '같은 관계의 다른 단계', '행 높이', '제목 순서', '390px 수렴', '없는 클래스', '제목 아래 < 제목 위', '열 폭 불균형', 'select 화살표 없음', '사이드바 간격', '옆 칸 겹침', '오른쪽 끝선 어긋남'];
export const PAGE_WARNINGS = ['리듬 밖 값', '가운데 축', '상자 안 글자 시작', '끝선 수', '옆 칸 거리', '막대 안 높이', '칸 빈칸', '긴 짧은 칸', '한쪽 빈 상자', '감긴 마지막 줄', '표 가로 스크롤', '열 머리 정렬선', '한 열 몰림', '머리표 뒤 글 시작', '쌓인 표 빈 이름표', '제목 되풀이', '도움말 되풀이', '바닥글 위치', '그림 틀 빈칸', '조사 겹쳐 적기', '홀로 꺾인 단추', '빈 상태 주 단추', '나란한 절 윗선', '오류 요약 순서'];

export function auditPage(options = {}) {
  if (!Array.isArray(options.spacing)) throw new Error('auditPage: spacing 을 layout-tokens.mjs 로 읽어 넘기세요');
  // page.evaluate 는 이 함수 글자만 브라우저로 보내므로 판정 이름을 안에 다시 적는다. test-page.mjs 가 PAGE_GATES 와 같은지 본다
  const PAGE_GATES = ['밀도 속성과 섬', '상표와 쪽 제목', '시작선 수', '절 안 시작선', '같은 관계의 다른 단계', '행 높이', '제목 순서', '390px 수렴', '없는 클래스', '제목 아래 < 제목 위', '열 폭 불균형', 'select 화살표 없음', '사이드바 간격', '옆 칸 겹침', '오른쪽 끝선 어긋남'];
  const known = new Set(options.classes || []);
  const TOL = .5;
  const warnings = [], skipped = [], checked = {};
  const round = n => Math.round(n * 10) / 10;
  // 메타 줄(cherrie-text--meta)은 줄 첫머리 점 띠만큼 시작선 왼쪽으로 내밀고 그 띠를 잘라 숨긴다. 보이는 시작선은 띠 오른쪽이다
  const rect = el => {
    const r = el.getBoundingClientRect();
    if (!el.matches || !el.matches('.cherrie-text--meta')) return r;
    const band = -parseFloat(getComputedStyle(el).marginLeft) || 0;
    return band > 0 ? new DOMRect(r.left + band, r.top, r.width - band, r.height) : r;
  };
  const style = el => getComputedStyle(el);
  const narrow = innerWidth < 600;
  const count = name => { checked[name] = (checked[name] || 0) + 1; };
  // options.only: 이 판정들만 돌린다(check-balance.mjs 가 「한쪽 빈 상자」만 볼 때). 없으면 모두 돈다
  const off = name => Array.isArray(options.only) && !options.only.includes(name);
  // 주소의 #절로 내려온 쪽(댓글로 건너뛴 글 등)도 같은 기준으로 잰다: 창과 앱 틀 본문을 맨 위로 올려 재고, 끝나면 되돌린다.
  // 붙어 따라오는 막대·목차(sticky)가 스크롤 자리에 따라 다른 좌표를 주지 않게 한다
  const scrollers = [document.scrollingElement || document.documentElement, ...document.querySelectorAll('.cherrie-app-shell__main, .cherrie-frame[data-scroll="regions"] > [data-region]')].map(el => ({ el, top: el.scrollTop, left: el.scrollLeft }));
  for (const s of scrollers) { s.el.scrollTop = 0; s.el.scrollLeft = 0; }

  // ── 화면에 보이는가, 검사에서 뺄 곳인가 ──
  const FLOATING = 'dialog, [popover], .cherrie-overlay, .cherrie-menu, .cherrie-toast, .cherrie-toast-region, .cherrie-tooltip, .cherrie-popover, .cherrie-hover-card, .cherrie-chat-panel, .cherrie-chat-launcher, .cherrie-command-palette, .cherrie-bottom-sheet, .cherrie-mobile-menu, .cherrie-app-shell__skip, .cherrie-sr-only, template, script, style';
  function preview(el) { for (let p = el; p && p !== document.body; p = p.parentElement) if ([...p.classList].some(c => c.startsWith('pv-'))) return true; return false; }
  function fixedBar(el) { for (let p = el; p && p !== document.body; p = p.parentElement) { const pos = style(p).position; if (pos === 'fixed') return true; } return false; }
  function visible(el) {
    if (!el || !el.isConnected || el.closest(FLOATING)) return false;
    const r = rect(el);
    if (r.width < .5 || r.height < .5) return false;
    for (let p = el; p; p = p.parentElement) { const s = style(p); if (s.display === 'none' || s.visibility === 'hidden' || s.contentVisibility === 'hidden' || +s.opacity <= .001) return false; }
    return true;
  }
  // options.previews: 부품 미리보기(pv-* 틀 안)도 잰다. capture.mjs 가 미리보기에 시작선·표 판정만 돌릴 때 켠다
  const usable = el => visible(el) && (options.previews || !preview(el)) && !fixedBar(el);
  function skipFor(el, name) {
    for (let p = el; p && p !== document.documentElement; p = p.parentElement) {
      const v = p.getAttribute && p.getAttribute('data-audit-skip');
      if (!v) continue;
      for (const part of v.split(/\s*;\s*/)) {
        const [judgment, ...rest] = part.split(':');
        if (judgment.trim() !== name) continue;
        const reason = rest.join(':').trim();
        if (!reason) { warn('건너뛰기 이유 없음', p, `data-audit-skip="${v}" 에 이유가 없다`); return false; }
        if (!skipped.some(s => s.el === p && s.judgment === name)) skipped.push({ el: p, judgment: name, reason });
        return true;
      }
    }
    return false;
  }
  function selector(el) {
    const parts = [];
    while (el && el !== document.documentElement) {
      if (el.id) { parts.unshift('#' + CSS.escape(el.id)); break; }
      let p = el.localName + [...el.classList].slice(0, 3).map(c => '.' + CSS.escape(c)).join('');
      const peers = el.parentElement ? [...el.parentElement.children].filter(c => c.localName === el.localName) : [];
      if (peers.length > 1) p += `:nth-of-type(${peers.indexOf(el) + 1})`;
      parts.unshift(p); el = el.parentElement;
    }
    return parts.join(' > ');
  }
  const box = r => ({ x: round(r.left + scrollX), y: round(r.top + scrollY), width: round(r.width), height: round(r.height) });
  function warn(category, el, message, data = {}) {
    warnings.push({ category, gate: PAGE_GATES.includes(category) || category === '건너뛰기 이유 없음', message, selector: selector(el), classes: [...(el.classList || [])].join(' '), tag: el.localName, text: (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80), rect: box(rect(el)), ...data });
  }

  // ── 탐침: 그 자리의 역할 값을 px 로 ──
  const probeCache = new Map();
  function probe(el, name) {
    const host = el.nodeType === 1 ? el : document.body;
    const key = name;
    if (!probeCache.has(host)) probeCache.set(host, {});
    const cache = probeCache.get(host);
    if (key in cache) return cache[key];
    const p = document.createElement('div');
    p.setAttribute('aria-hidden', 'true');
    p.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;height:0;min-width:0;max-width:none;padding:0;border:0;margin:0;width:var(--cherrie-${name})`;
    host.appendChild(p);
    const w = p.getBoundingClientRect().width;
    p.remove();
    return (cache[key] = w);
  }
  const GAPS = ['gap-tight', 'gap-item', 'gap-group', 'gap-block', 'gap-section', 'gap-aside'];
  const rhythm = el => GAPS.map(g => probe(el, g));

  // ── 글자 상자: 첫 글자 줄의 왼쪽 x ──
  // except: 이 선택자 안의 글자는 뺀다(글 폭에서 스크롤하는 표·코드)
  function textRects(el, except) {
    const range = document.createRange();
    const out = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n => n.textContent.trim() && visible(n.parentElement) && !(except && n.parentElement.closest(except)) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
    for (let n = walker.nextNode(); n; n = walker.nextNode()) { range.selectNodeContents(n); for (const r of range.getClientRects()) if (r.width > .5 && r.height > .5) out.push(r); }
    return out;
  }
  function firstTextX(el) { const rs = textRects(el); return rs.length ? rs[0].left : null; }
  // 눈에 보이는 시작 x: 첫 글자가 면이 있는 작은 상자(코드 조각·키·배지) 안에 있으면 그 상자의 왼쪽 끝이다(글자는 상자 안쪽 여백만큼 들어가 있다).
  // 글자보다 아이콘(svg)이 먼저 나오면 아이콘 글리프의 왼쪽 끝이다 — 바탕 없는 아이콘 단추는 단추 가장자리가 아니라 아이콘이 보이는 시작이다
  function firstInkX(el) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, { acceptNode: n => {
      if (n.nodeType === 1) return n.localName === 'svg' ? (visible(n) && !n.closest('.cherrie-sr-only') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT) : NodeFilter.FILTER_SKIP;
      return n.textContent.trim() && visible(n.parentElement) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    } });
    const n = walker.nextNode();
    if (!n) return null;
    let r;
    if (n.nodeType === 1) r = rect(n);
    else { const range = document.createRange(); range.selectNodeContents(n); r = [...range.getClientRects()].find(x => x.width > .5 && x.height > .5); }
    if (!r) return null;
    let x = r.left;
    for (let p = n.parentElement; p && p !== el; p = p.parentElement) {
      const s = style(p);
      const painted = s.backgroundColor !== 'rgba(0, 0, 0, 0)' && s.backgroundColor !== 'transparent' || parseFloat(s.borderLeftWidth) > 0;
      // 줄 안 상자는 flex 칸 안에서 block 으로 바뀌므로 display 대신 「면이 있고 글자 몇 개를 감쌀 만큼 작은가」로 본다
      if (painted && (/^inline/.test(s.display) || rect(p).width < rect(el).width / 2)) x = Math.min(x, rect(p).left);
    }
    return x;
  }
  function lineCount(el) { const tops = new Set(textRects(el).map(r => Math.round(r.top))); return tops.size; }
  const centered = el => { for (let p = el; p && p !== document.body; p = p.parentElement) if (style(p).textAlign === 'center') return true; return false; };

  // ── 쪽의 본문 영역과 겉 틀 ──
  const appShell = document.querySelector('.cherrie-app-shell');
  const pageShell = document.querySelector('.cherrie-page-shell');
  const topNav = document.querySelector('.cherrie-top-nav');
  // 영역 틀의 swap 은 좁은 폭에서 본문(main)을 숨기고 목록 칸을 보인다. 그때는 보이는 목록 칸이 본문 자리다(없으면 body 로 떨어져 막대까지 본문으로 쟀다)
  const main = [document.querySelector('.cherrie-app-shell__main'), document.querySelector('main'), document.querySelector('.cherrie-frame > [data-region="sub"][data-fold="swap"]'), document.querySelector('.cherrie-page'), document.body].find(el => el && visible(el));
  const bar = [document.querySelector('.cherrie-app-shell__top'), topNav].find(el => el && visible(el));

  // 1. 밀도 속성과 섬
  (() => {
    const name = '밀도 속성과 섬'; if (off(name)) return; count(name);
    const root = document.documentElement, levels = ['compact', 'regular', 'spacious'];
    const d = root.getAttribute('data-density');
    if (!d) warn(name, root, '<html> 에 data-density 가 없다(regular 로 그려진다)');
    else if (!levels.includes(d)) warn(name, root, `data-density="${d}" 는 세 단계 밖이다`);
    for (const el of document.querySelectorAll('body [data-density]')) {
      if (!visible(el) || skipFor(el, name) || el.matches('.cherrie-page, dialog, [popover], .cherrie-overlay')) continue;
      if (el.matches('.cherrie-datatable [data-density], [role="tablist"] [data-density], .cherrie-segmented [data-density]')) continue;
      const s = style(el);
      const edge = ['Top', 'Right', 'Bottom', 'Left'].some(k => parseFloat(s['border' + k + 'Width']) > 0) || (s.backgroundColor !== 'rgba(0, 0, 0, 0)' && s.backgroundColor !== 'transparent') || s.boxShadow !== 'none';
      if (!edge) warn(name, el, `섬(data-density="${el.getAttribute('data-density')}")이 테두리·바탕이 있는 상자가 아닌 요소에 달렸다`);
    }
    for (const el of document.querySelectorAll('form, .cherrie-table, .cherrie-filter-bar')) {
      if (!usable(el) || skipFor(el, name)) continue;
      const island = el.closest('[data-density]');
      if (!island || island.getAttribute('data-density') !== 'spacious') continue;
      if (el.matches('form') && el.querySelectorAll('input:not([type=hidden]), select, textarea').length <= 1 && el.querySelectorAll('button, .cherrie-btn').length <= 1) continue;
      warn(name, el, `spacious 쪽 안의 ${el.matches('form') ? '폼' : el.matches('.cherrie-table') ? '표' : '거르기 막대'}가 regular 섬 밖에 있다`);
    }
  })();

  // 2. 상표와 쪽 제목 — 겉 틀 셋으로 가른다
  (() => {
    const name = '상표와 쪽 제목'; if (off(name)) return; count(name);
    if (appShell) {
      const brand = appShell.querySelector('.cherrie-app-shell__side .cherrie-sidebar__brand');
      const item = appShell.querySelector('.cherrie-app-shell__side .cherrie-sidebar__item');
      if (brand && item && visible(brand) && visible(item) && !skipFor(brand, name)) {
        // 상표의 시작은 첫 잉크다 — 글자 앞에 상징(svg)이 서면 상징의 왼쪽 끝이 시작선이다
        const bx = firstInkX(brand), ix = rect(item).left + parseFloat(style(item).paddingLeft);
        if (bx != null && Math.abs(bx - ix) > TOL) warn(name, brand, `앱 틀: 상표 x ${round(bx)} ≠ 사이드 항목 안쪽 x ${round(ix)}`, { brandX: round(bx), itemX: round(ix), shell: 'AppShell' });
      }
      return;
    }
    const brand = topNav && topNav.querySelector('.cherrie-top-nav__brand');
    if (!brand || !visible(brand) || skipFor(brand, name)) return;
    // 상표의 시작은 첫 잉크다 — 「상징 + 이름」 상표는 상징 svg 의 왼쪽 끝이 시작선이다(글자는 상징 폭과 사이만큼 뒤에 선다)
    const bx = firstInkX(brand) ?? rect(brand).left;
    // 왼쪽 탐색 틀이 좁아 탐색이 서랍으로 간 폭에서는 상표가 메뉴 단추 뒤에 선다. 앱 틀 서랍 폭과 같이 이 판정을 하지 않는다
    if (pageShell && !visible(pageShell.querySelector('.cherrie-page-shell__nav'))) return;
    if (pageShell) {
      // 안쪽 x: 항목 왼쪽 + 안쪽 여백. 트리(TreeList) 행이면 첫 펼침 화살표·아이콘이 이 x 에 선다(글자는 그 뒤)
      const item = pageShell.querySelector('.cherrie-page-shell__nav :is(.cherrie-sidebar__item, .cherrie-tree__row), .cherrie-page-shell__nav a');
      if (!item) return;
      const ix = rect(item).left + parseFloat(style(item).paddingLeft);
      if (Math.abs(bx - ix) > TOL) warn(name, brand, `왼쪽 탐색 틀: 상표 x ${round(bx)} ≠ 탐색 항목 안쪽 x ${round(ix)}`, { brandX: round(bx), itemX: round(ix), shell: 'cherrie-page-shell' });
      return;
    }
    const h1 = [...document.querySelectorAll('h1')].find(h => usable(h) && !h.closest('.cherrie-top-nav'));
    if (!h1 || centered(h1) || skipFor(h1, name)) return;
    // 가운데 한 열 쪽(data-width="narrow"): 한 열 폼처럼 좁은 쪽은 상표 시작선 대신 쪽 안쪽 폭 가운데에 선다. 좌우 여백이 같은지 잰다
    const narrowPage = h1.closest('.cherrie-page[data-width="narrow"]');
    if (narrowPage) {
      const col = [...narrowPage.children].find(c => c.contains(h1));
      const pr = rect(narrowPage), ps = style(narrowPage), cr = rect(col);
      const lg = cr.left - (pr.left + parseFloat(ps.paddingLeft)), rg = pr.right - parseFloat(ps.paddingRight) - cr.right;
      if (Math.abs(lg - rg) > 1) warn(name, h1, `가운데 한 열: 왼쪽 여백 ${round(lg)} ≠ 오른쪽 여백 ${round(rg)}`, { leftGap: round(lg), rightGap: round(rg), shell: 'TopNav', frame: 'narrow' });
      return;
    }
    // 제목이 배지·태그(공지·말머리)로 시작하면 그 상자의 왼쪽 끝이 제목의 시작선이다
    const lead = h1.firstElementChild && h1.firstElementChild.matches('.cherrie-badge, .cherrie-tag') && visible(h1.firstElementChild) ? rect(h1.firstElementChild).left : null;
    const textX = firstTextX(h1) ?? rect(h1).left;
    const hx = lead != null ? Math.min(lead, textX) : textX;
    // 좁은 폭에서 메뉴 단추가 상표 앞에 서면 막대의 시작선은 그 단추의 왼쪽 끝이다(상표는 단추 뒤로 밀린다)
    const toggle = topNav.querySelector('.cherrie-top-nav__toggle');
    if (toggle && visible(toggle) && rect(toggle).right <= rect(brand).left + TOL) {
      // 메뉴 단추는 아이콘 글리프가 시작선에 오도록 바깥으로 물려 있다. 아이콘의 왼쪽 끝을 잰다
      const glyph = toggle.querySelector('svg, .cherrie-icon');
      const tx = rect(glyph && visible(glyph) ? glyph : toggle).left;
      if (Math.abs(tx - hx) > TOL) warn(name, h1, `상단 막대: 메뉴 단추 x ${round(tx)} ≠ 쪽 제목 x ${round(hx)}`, { toggleX: round(tx), titleX: round(hx), shell: 'TopNav' });
      return;
    }
    if (Math.abs(bx - hx) > TOL) warn(name, h1, `상단 막대: 상표 x ${round(bx)} ≠ 쪽 제목 x ${round(hx)}`, { brandX: round(bx), titleX: round(hx), shell: 'TopNav' });
  })();

  // ── 본문 영역의 덩어리(시작선·끝선·390px 수렴이 함께 쓴다) ──
  const BLOCK = 'h1, h2, h3, .cherrie-page-header, .cherrie-do-dont, .cherrie-timeline, .cherrie-heading-group, .cherrie-heading-row, .cherrie-section__header, .cherrie-prose, p, .cherrie-table-wrap, .cherrie-datatable, .cherrie-card, .cherrie-grid, figure, .cherrie-alert, .cherrie-form-layout, .cherrie-list, .cherrie-stat-group, .cherrie-tabs__list, .cherrie-filter-bar, .cherrie-breadcrumb, .cherrie-empty, .cherrie-callout, .cherrie-row-list';
  const BOXES = '.cherrie-banner, .cherrie-card, .cherrie-do-dont, .cherrie-timeline, .cherrie-table-wrap, .cherrie-datatable, .cherrie-list, .cherrie-grid, .cherrie-alert, .cherrie-form-layout, .cherrie-stat-group, .cherrie-empty, .cherrie-prose, .cherrie-page-header, .cherrie-heading-group, .cherrie-heading-row, .cherrie-section__header, figure, .cherrie-filter-bar, .cherrie-tabs__list, .cherrie-callout, .cherrie-row-list, p, h1, h2, h3, .cherrie-breadcrumb';
  const blocks = main ? [...main.querySelectorAll(BLOCK)].filter(el => usable(el) && !centered(el) && !el.parentElement.closest(BOXES) && !el.closest('.cherrie-page__aside, .cherrie-app-shell__detail, aside, nav:not(.cherrie-breadcrumb), .cherrie-top-nav, .cherrie-page-shell__nav')) : [];
  // 첫 열: 왼쪽에 세로로 겹치는 다른 덩어리가 없는 덩어리
  const firstColumn = blocks.filter(el => { const r = rect(el); return !blocks.some(o => o !== el && rect(o).right <= r.left + 1 && rect(o).bottom > r.top + 1 && rect(o).top < r.bottom - 1); });
  const fullBleed = el => { const r = rect(el); return r.left <= .5 && r.right >= document.documentElement.clientWidth - .5; };

  // 2-2. 사이드바 간격 — 옆 칸(앱 틀 사이드·왼쪽 탐색 틀)의 사이드바(SidebarNav). 2026-12-08 문서 사이트에서 사이드바 여백 24 + 항목 안쪽 8 이
  //      겹쳐 지금 위치 알약이 가장자리에서 24px 떠 있었고, 묶음 사이(16)가 항목 사이와 거의 같아 묶음이 갈려 보이지 않았다.
  //      (1) 알약 면(항목 상자)이 사이드바 가장자리에서 4~16px 안쪽, 왼쪽과 오른쪽이 같다
  //      (2) 묶음 사이(앞 묶음 아래 끝 → 다음 묶음 위 끝)가 모두 같다 — 제목 없는 묶음도 같은 간격 하나다
  //      (3) 비었거나 높이 0 인 묶음 제목이 없다(제목 없는 묶음은 제목 요소를 두지 않는다)
  //      (4) 묶음 사이 글자 거리(앞 묶음 마지막 항목 글자 아래 → 다음 묶음 첫 글자 위)가 항목 사이 글자 거리의 1.5배 이상이다
  (() => {
    const name = '사이드바 간격'; if (off(name)) return; count(name);
    for (const sb of document.querySelectorAll('.cherrie-app-shell__side .cherrie-sidebar, .cherrie-page-shell__nav .cherrie-sidebar')) {
      if (!visible(sb) || skipFor(sb, name)) continue;
      const sr = rect(sb);
      const item = [...sb.querySelectorAll('.cherrie-sidebar__item, .cherrie-tree__row')].find(visible);
      if (item) {
        const ir = rect(item), l = ir.left - sr.left, r = sr.right - ir.right;
        if (l < 4 - TOL || l > 16 + TOL) warn(name, item, `항목 면이 사이드바 가장자리에서 ${round(l)}px 들어가 있다(4~16)`, { inset: round(l) });
        else if (Math.abs(l - r) > 1) warn(name, item, `항목 면의 왼쪽 ${round(l)} ≠ 오른쪽 ${round(r)}`, { left: round(l), right: round(r) });
      }
      for (const t of sb.querySelectorAll('.cherrie-sidebar__group-title')) {
        if (style(t).display === 'none' || t.closest('[hidden]')) continue;
        if (!t.textContent.trim() || t.getBoundingClientRect().height < 1) warn(name, t, '비었거나 높이 0 인 묶음 제목이 자리를 차지한다');
      }
      const groups = [...sb.children].filter(g => g.matches('.cherrie-sidebar__group') && visible(g));
      const gaps = groups.slice(1).map((g, i) => rect(g).top - rect(groups[i]).bottom);
      if (gaps.some(g => Math.abs(g - gaps[0]) > 1)) warn(name, sb, `묶음 사이 간격이 갈린다: ${gaps.map(round).join(' · ')}`, { gaps: gaps.map(round) });
      // 글자 거리: 라벨(cherrie-sidebar__label)이 보일 때만(접힌 레일 모양은 라벨을 숨긴다)
      const label = el => { const x = el && el.querySelector('.cherrie-sidebar__label'); return x && visible(x) ? rect(x) : null; };
      let itemGap = null;
      for (const g of groups) {
        const its = [...g.querySelectorAll(':scope > .cherrie-sidebar__list > li > .cherrie-sidebar__item')].filter(visible);
        for (let i = 1; i < its.length && itemGap == null; i++) { const a = label(its[i - 1]), b = label(its[i]); if (a && b) itemGap = b.top - a.bottom; }
      }
      if (itemGap == null) continue;
      for (let i = 1; i < groups.length; i++) {
        const prev = [...groups[i - 1].querySelectorAll('.cherrie-sidebar__item')].filter(visible).pop();
        const title = [...groups[i].querySelectorAll(':scope > .cherrie-sidebar__group-title')].find(visible);
        const first = title ? rect(title) : label([...groups[i].querySelectorAll('.cherrie-sidebar__item')].find(visible));
        const a = label(prev);
        if (!a || !first) continue;
        const gap = first.top - a.bottom;
        if (gap < itemGap * 1.5 - TOL) warn(name, groups[i], `묶음 사이 글자 거리 ${round(gap)} < 항목 사이 글자 거리 ${round(itemGap)} × 1.5`, { groupGap: round(gap), itemGap: round(itemGap) });
      }
    }
  })();

  // 3. 시작선 수
  (() => {
    const name = '시작선 수'; if (off(name)) return; count(name);
    const items = firstColumn.filter(el => !skipFor(el, name) && !(narrow && fullBleed(el)));
    if (items.length < 2) return;
    const xs = items.map(el => ({ el, x: round(rect(el).left) }));
    const base = Math.min(...xs.map(v => v.x));
    const lines = [...new Set(xs.map(v => v.x))].sort((a, b) => a - b);
    const odd = xs.filter(v => { const d = v.x - base; if (d <= TOL) return false; if (d < 8) return true; return !(Math.abs(d % 16) <= TOL || Math.abs(d % 24) <= TOL); });
    for (const v of xs.filter(v => v.x - base > TOL && v.x - base < 8)) warn(name, v.el, `시작선이 ${round(v.x - base)}px 어긋났다(${base} · ${v.x})`, { lines });
    const far = odd.filter(v => v.x - base >= 8);
    if (far.length) warn(name, far[0].el, `한 열의 시작선이 ${lines.length}개다: ${lines.join(' · ')}`, { lines, count: far.length });
  })();

  // 3-2. 절 안 시작선: 테두리·바탕이 없는 덩어리(상자 밖 목록·묶음 머리·작은 빈 상태·밑줄 탭 줄)는 글자·앞 표시가 덩어리의 왼쪽 끝에서 시작한다.
  //   「시작선 수」는 덩어리 상자의 x 만 재서, 상자는 절 제목에 맞는데 행 안쪽 여백만큼 글자가 들어간 목록을 놓쳤다(허용 0.5px).
  //   잰 값: 행·묶음 머리·빈 상태·첫 탭마다 첫 잉크의 x — 글자 줄 상자, 아이콘·그림·아바타·체크 상자의 왼쪽, 면이 있는 작은 상자(배지·코드 조각) 안 글자면 그 상자의 왼쪽.
  //   빼는 곳: 안쪽 여백이 행 여백을 대신하지 않는 테두리 상자(카드 목록·카드·팝오버·메뉴) 안의 목록·묶음 머리, 떠 있는 층, 가운데 정렬 덩어리.
//   단 목록 안 제목 열(앞 표시 없는 행·아래 줄 메타·동작)은 상자 안 목록에서도 잰다
  (() => {
    const name = '절 안 시작선'; if (off(name)) return; count(name);
    const BOXED = '.cherrie-list--card, .cherrie-card, .cherrie-popover, .cherrie-menu';
    const MEDIA = 'svg, img, .cherrie-icon, .cherrie-aspect, .cherrie-avatar, .cherrie-empty__mark, .cherrie-skeleton, .cherrie-check, .cherrie-switch, input, select, textarea';
    const paintedBox = el => { const s = style(el); return (s.backgroundColor !== 'rgba(0, 0, 0, 0)' && s.backgroundColor !== 'transparent') || ['Left', 'Top'].some(k => parseFloat(s['border' + k + 'Width']) > 0 && s['border' + k + 'Style'] !== 'none'); };
    function inkLeft(el) {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, { acceptNode: n => n.nodeType === 3 ? (n.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP) : (n.matches(MEDIA) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP) });
      let best = null;
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        const host = n.nodeType === 3 ? n.parentElement : n;
        if (!visible(host) || host.closest('.cherrie-sr-only')) continue;
        let x;
        if (n.nodeType === 3) { const range = document.createRange(); range.selectNodeContents(n); const r = [...range.getClientRects()].find(q => q.width > .5 && q.height > .5); if (!r) continue; x = r.left; }
        else { const r = rect(n); if (r.width < .5 || r.height < .5) continue; x = r.left; }
        // 면이 있는 상자(코드 조각·배지·키·태그) 안 글자는 그 면의 왼쪽이 보이는 시작이다. 줄이 꺾인 줄 안 상자는 첫 줄 상자의 왼쪽
        for (let p = host; p && p !== el; p = p.parentElement) if (paintedBox(p)) x = Math.min(x, (p.getClientRects()[0] || rect(p)).left);
        best = best == null ? x : Math.min(best, x);
      }
      return best;
    }
    const targets = [];
    for (const list of document.querySelectorAll('.cherrie-list')) {
      if (list.matches('.cherrie-list--card') || list.closest(BOXED.replace('.cherrie-list--card, ', '')) || !usable(list) || centered(list) || paintedBox(list) || skipFor(list, name)) continue;
      // 앞 표시가 있는 행의 본문 x: 앞 표시 없는 행은 이 x(제목 열)에서 시작해도 된다(List 가 본문을 앞 칸 폭만큼 민다)
      const LEAD = ':scope > :is(.cherrie-list__leading, .cherrie-avatar)';
      const titleXs = [...list.querySelectorAll('.cherrie-list__row')].filter(r => r.querySelector(LEAD) && r.querySelector(':scope > .cherrie-list__body')).map(r => rect(r.querySelector(':scope > .cherrie-list__body')).left);
      for (const row of list.querySelectorAll(':scope > .cherrie-list__row, :scope > li > .cherrie-list__row, :scope > .cherrie-list__heading, :scope > li > .cherrie-list__heading, :scope > .cherrie-empty, :scope > li > .cherrie-empty')) targets.push({ el: row, edge: list, what: row.matches('.cherrie-list__heading') ? '묶음 머리' : row.matches('.cherrie-empty') ? '목록 안 빈 상태' : '목록 행', also: row.matches('.cherrie-list__row') && !row.querySelector(LEAD) ? titleXs : [] });
    }
    for (const h of document.querySelectorAll('.cherrie-list__heading')) if (!h.closest('.cherrie-list') && !h.closest(BOXED)) targets.push({ el: h, edge: h, what: '묶음 머리' });
    for (const e of document.querySelectorAll('.cherrie-empty--compact')) if (!e.closest('.cherrie-list')) targets.push({ el: e, edge: e.parentElement.closest('td, th') || e, what: '작은 빈 상태' });
    for (const t of document.querySelectorAll('.cherrie-tabs__list')) if (!t.closest('.cherrie-tabs--segmented') && !paintedBox(t.parentElement || t)) { const first = t.querySelector(':scope > [role="tab"], :scope > .cherrie-tabs__tab'); if (first) targets.push({ el: first, edge: t, what: '밑줄 탭 첫 탭' }); }
    for (const t of targets) {
      // 가운데 정렬은 덩어리(목록·탭 줄)에서 본다. 단추로 된 탭·행은 글자 가운데 정렬이 기본값이다
      if (!usable(t.el) || centered(t.edge.matches('td, th') ? t.el : t.edge) || skipFor(t.el, name) || t.el.closest(FLOATING)) continue;
      // 바탕·테두리를 스스로 칠한 행(고른 행 바탕은 빼고)과 덩어리는 상자다
      if (t.el !== t.edge && t.el.matches('.cherrie-empty') && paintedBox(t.el)) continue;
      // 고른 탭으로 가로 스크롤된 탭 줄은 처음 자리로 돌려 재고 되돌린다
      const scrolled = t.edge.scrollLeft;
      if (scrolled) t.edge.scrollLeft = 0;
      const x = inkLeft(t.el);
      if (scrolled) t.edge.scrollLeft = scrolled;
      if (x == null) continue;
      const es = style(t.edge), er = rect(t.edge);
      const edgeX = er.left + parseFloat(es.borderLeftWidth) + (t.edge.matches('td, th') ? parseFloat(es.paddingLeft) : 0);
      const d = round(x - edgeX);
      if (Math.abs(d) > TOL && !(t.also || []).some(v => Math.abs(x - v) <= TOL)) warn(name, t.el, `${t.what} 글자가 덩어리 왼쪽 끝(${round(edgeX)})보다 ${d}px ${d > 0 ? '들어갔다' : '나갔다'}(${round(x)})`, { edgeX: round(edgeX), inkX: round(x), offset: d, part: t.what });
    }
    // 목록 안 제목 열: 테두리 상자(카드·카드 목록) 안 목록도 본다. 위 판정은 상자 안 목록을 통째로 빼서, 앞 칸 폭을 잘못 알고 민 행을 놓쳤다.
    //   ① 앞 표시 있는 행끼리 제목 x 가 같다. ② 앞 표시 없는 행의 본문 x 는 그 제목 x 나 앞 표시 x(행 시작선) 둘 중 하나다 — 그 사이 어중간한 x 가 아니다.
    //   ③ 본문 아래 줄로 내려간 메타·동작은 본문과 같은 x 에서 시작한다(본문만 밀고 동작은 안 밀면 한 행 안 시작선이 둘이다).
//      메타와 한 줄에 선 동작은 본문 오른쪽 끝에 맞으면 된다
    for (const list of document.querySelectorAll('.cherrie-list')) {
      if (!usable(list) || centered(list) || skipFor(list, name) || list.closest(FLOATING)) continue;
      const LEAD = ':scope > :is(.cherrie-list__leading, .cherrie-avatar)', BODY = ':scope > .cherrie-list__body';
      const rowsIn = [...list.querySelectorAll(':scope > .cherrie-list__row, :scope > li > .cherrie-list__row')].filter(r => usable(r) && !skipFor(r, name) && r.querySelector(BODY));
      const led = rowsIn.filter(r => r.querySelector(LEAD)).map(r => ({ row: r, title: inkLeft(r.querySelector(BODY)), lead: inkLeft(r.querySelector(LEAD)) })).filter(v => v.title != null);
      const titles = led.map(v => v.title), leads = led.map(v => v.lead).filter(v => v != null);
      if (titles.length > 1 && Math.max(...titles) - Math.min(...titles) > TOL) warn(name, led.find(v => Math.abs(v.title - Math.min(...titles)) > TOL)?.row || led[0].row, `앞 표시 있는 행의 제목 x 가 여럿이다: ${[...new Set(titles.map(round))].join(' · ')}`, { titleXs: titles.map(round), part: '목록 제목 열' });
      if (titles.length) for (const row of rowsIn.filter(r => !r.querySelector(LEAD))) {
        const x = inkLeft(row.querySelector(BODY)); if (x == null) continue;
        if (![...titles, ...leads].some(v => Math.abs(x - v) <= TOL)) warn(name, row, `앞 표시 없는 행의 본문(${round(x)})이 다른 행의 제목(${round(titles[0])})에도 앞 표시(${leads.length ? round(leads[0]) : '-'})에도 맞지 않는다`, { inkX: round(x), titleX: round(titles[0]), leadX: leads.length ? round(leads[0]) : null, part: '앞 표시 없는 행' });
      }
      for (const row of rowsIn) {
        const br = rect(row.querySelector(BODY));
        for (const side of row.querySelectorAll(':scope > :is(.cherrie-list__meta, .cherrie-list__actions)')) {
          if (!usable(side)) continue;
          const sr = rect(side); if (sr.width < .5 || sr.top < br.bottom - TOL) continue;
          const d = round(sr.left - br.left);
          // 메타와 한 줄을 나눠 쓰는 동작은 행 끝(본문 오른쪽 끝)에 선다. 그 경우는 오른쪽 끝선으로 본다
          if (side.matches('.cherrie-list__actions') && Math.abs(sr.right - br.right) <= TOL && row.querySelector(':scope > .cherrie-list__meta')) continue;
          if (Math.abs(d) > TOL) warn(name, row, `본문 아래 줄로 내려간 ${side.matches('.cherrie-list__actions') ? '동작' : '메타'}(${round(sr.left)})가 본문(${round(br.left)})과 ${d}px 어긋났다`, { bodyX: round(br.left), sideX: round(sr.left), offset: d, part: '아래 줄 메타·동작' });
        }
      }
    }
  })();

  // 4. 같은 관계의 다른 단계 + 리듬 밖 값 — 그릇마다 형제 사이 거리를 모은다
  // 형제는 화면에 놓인 순서(위에서 아래)로 본다. 쪽 틀이 order 로 자리를 바꾼 칸(접힌 옆 칸)도 보이는 차례대로 잰다
  // margin-top 이 auto 인 요소: 계산값은 px 로 풀리므로 Typed OM 의 지정값(keyword auto)으로 가린다
  const pushedDown = el => { try { const v = el.computedStyleMap && el.computedStyleMap().get('margin-top'); return !!v && String(v) === 'auto'; } catch { return false; } };
  const stackedGaps = parent => {
    const kids = [...parent.children].filter(usable).sort((a, b) => rect(a).top - rect(b).top);
    const out = [];
    for (let i = 1; i < kids.length; i++) {
      const a = rect(kids[i - 1]), b = rect(kids[i]);
      if (b.top < a.bottom - 1) continue; // 같은 줄(줄바꿈·가로 배치)
      if (pushedDown(kids[i])) continue; // 바닥으로 밀어 내린 줄(카드 아래 줄 margin-top: auto)은 간격이 아니라 남는 높이다
      out.push({ prev: kids[i - 1], el: kids[i], gap: round(b.top - a.bottom) });
    }
    return out;
  };
  // 견본 묶음 사이: 견본([data-example])이 둘 넘게 든 그릇(견본 바깥)의 직속 형제 사이 거리는 한 값이어야 한다.
  // 가장 바깥 그릇은 그 값이 gap-section 이다. 안쪽 그릇(나란한 칸 격자, 한 이름표 아래 묶은 칸들)은 값 하나로만 맞춘다.
  // 견본은 이름표·조작부·부품을 한 덩어리로 담고, 그 덩어리 사이가 쪽마다 24·30·40·60px 로 흩어지던 것을 잡는다(Combobox·Pagination·Card 밀도 견본)
  function exampleGaps(name) {
    const hasExample = el => el.matches('[data-example]') || !!el.querySelector('[data-example]');
    const holders = [document.body, ...document.body.querySelectorAll('*')].filter(p => !p.closest('[data-example]') && !p.matches('script, style, template') && usable(p) && [...p.children].filter(c => usable(c) && hasExample(c)).length >= 2);
    for (const parent of holders) {
      if (skipFor(parent, name)) continue;
      const outer = !holders.some(h => h !== parent && h.contains(parent));
      const expected = round(probe(parent, 'gap-section'));
      const gaps = stackedGaps(parent).filter(g => !skipFor(g.el, name));
      if (!gaps.length) continue;
      const values = [...new Set(gaps.map(g => g.gap))];
      const offStep = outer ? gaps.filter(g => Math.abs(g.gap - expected) > TOL) : [];
      if (values.length > 1 || offStep.length) warn(name, (offStep[0] || gaps.find(g => g.gap !== gaps[0].gap) || gaps[0]).el, `견본 묶음 사이가 ${values.join(' · ')}px 다(${outer ? `기대 gap-section ${expected}` : '한 값이어야 한다'})`, { relation: outer ? '견본 묶음 사이' : '안쪽 견본 묶음 사이', values, expected: outer ? expected : null });
    }
    sideBySide(name, holders, hasExample);
  }
  // 나란한 견본 상자: 한 줄에 나란히 선 견본(같은 그릇의 직속 형제, 윗변이 같은 것)마다 주 상자를 찾는다 —
  // 테두리를 두른 요소 중 다른 테두리 상자 안에 들지 않은 것에서 가장 높은 것(카드·차트 판·입력 칸. 이름표 줄의 작은 단추는 아니다).
  // 주 상자들의 윗선이 다르면 한 줄에 놓은 뜻이 무너진다(Chart 미리보기: 한 칸에만 단추가 카드 위에 있어 카드 윗선이 43px 아래로 밀렸다).
  // 주 상자가 높으면(PANEL px 이상, 카드·차트 판) 아랫선도 같아야 한다. 낮은 상자(입력 칸)는 크기 견본처럼 일부러 높이가 다르므로 윗선만 본다.
  function sideBySide(name, holders, hasExample) {
    const PANEL = 120;
    const bordered = el => { const s = style(el); return parseFloat(s.borderTopWidth) > 0 && parseFloat(s.borderBottomWidth) > 0 && parseFloat(s.borderLeftWidth) > 0; };
    const mainBox = root => {
      const all = [...root.querySelectorAll('*')].filter(el => !el.closest('svg, template') && usable(el) && bordered(el));
      const outerMost = all.filter(el => !all.some(o => o !== el && o.contains(el)));
      return outerMost.sort((a, b) => rect(b).height - rect(a).height)[0] || null;
    };
    for (const parent of holders) {
      if (skipFor(parent, name)) continue;
      const kids = [...parent.children].filter(c => usable(c) && hasExample(c) && !skipFor(c, name));
      const rows = [];
      for (const k of kids) { const top = rect(k).top, row = rows.find(r => Math.abs(r.top - top) <= TOL); if (row) row.kids.push(k); else rows.push({ top, kids: [k] }); }
      for (const row of rows) {
        if (row.kids.length < 2) continue;
        const boxes = row.kids.map(mainBox).filter(Boolean);
        if (boxes.length < 2) continue;
        const tops = boxes.map(b => round(rect(b).top)), spreadTop = round(Math.max(...tops) - Math.min(...tops));
        if (spreadTop > 1) { warn(name, boxes[tops.indexOf(Math.max(...tops))], `나란한 견본의 상자 윗선이 ${spreadTop}px 어긋난다(한 칸에만 상자 위 조작부·긴 이름표가 있으면 이름표 줄을 subgrid 로 맞춘다)`, { relation: '나란한 견본 윗선', values: tops }); continue; }
        const panels = boxes.filter(b => rect(b).height >= PANEL);
        if (panels.length < 2) continue;
        const bottoms = panels.map(b => round(rect(b).bottom)), spreadBottom = round(Math.max(...bottoms) - Math.min(...bottoms));
        if (spreadBottom > 1) warn(name, panels[bottoms.indexOf(Math.min(...bottoms))], `나란한 견본의 판 아랫선이 ${spreadBottom}px 어긋난다(생김이 같은 견본끼리 짝을 짓거나 높이를 맞춘다)`, { relation: '나란한 견본 아랫선', values: bottoms });
      }
    }
  }
  (() => {
    const name = '같은 관계의 다른 단계'; if (off(name)) return; count(name);
    // 부품 미리보기(options.previews)는 견본 묶음 사이만 본다. 쪽·절·상자 관계는 견본 안의 부품이 정하고 샘플 사이트에서 잰다
    if (options.previews) { exampleGaps(name); return; }
    const relations = [
      { kind: '쪽 직속 형제', sel: '.cherrie-page:not([data-frame="bands"]), .cherrie-page__body', role: 'gap-section' },
      { kind: '절 직속 형제', sel: '.cherrie-section', role: 'gap-block' },
      { kind: '상자 직속 형제', sel: '.cherrie-card:not(.cherrie-card--product, .cherrie-card--compact)', role: 'gap-group' },
      // 작은 카드(--compact)는 줄 사이가 역할 토큰이 아니라 부품이 정한 값(8)이다. 같은 관계끼리 따로 모으고 기대값은 그 카드의 gap 이다
      { kind: '작은 상자 직속 형제', sel: '.cherrie-card--compact:not(.cherrie-card--product)', role: null },
    ];
    for (const rel of relations) {
      const byIsland = new Map();
      for (const parent of document.querySelectorAll(rel.sel)) {
        if (!usable(parent) || skipFor(parent, name)) continue;
        if (rel.kind === '쪽 직속 형제' && parent.matches('.cherrie-page[data-frame="read"]')) continue; // 읽는 쪽은 __body 로 본다
        const island = parent.closest('[data-density]') || document.documentElement;
        const expected = round(rel.role ? probe(parent, rel.role) : parseFloat(style(parent).rowGap) || 0);
        for (const g of stackedGaps(parent)) {
          if (skipFor(g.el, name)) continue;
          if (!byIsland.has(island)) byIsland.set(island, []);
          byIsland.get(island).push({ ...g, expected, parent });
        }
      }
      for (const list of byIsland.values()) {
        const values = [...new Set(list.map(v => v.gap))];
        const off = list.filter(v => Math.abs(v.gap - v.expected) > TOL);
        if (values.length > 1 || off.length) warn(name, (off[0] || list[0]).el, `${rel.kind} 사이가 ${values.join(' · ')}px 다(기대 ${rel.role || "카드 gap"} ${list[0].expected})`, { relation: rel.kind, values, expected: list[0].expected });
      }
    }
    // 막대 아래 ↔ 쪽 머리: 앱 틀 본문 안이면 본문 윗선부터, 아니면 상단 막대 아랫선부터.
    // 띠 쪽(bands)은 쪽 틀이 위 여백을 두지 않고 첫 띠의 안쪽 여백(band-pad)이 준다
    const header = main && [...main.querySelectorAll('.cherrie-page-header, .cherrie-heading-group, h1')].find(usable);
    // 쪽 머리 위에 다른 내용(상점 닫힘 알림 띠 같은 것)이 먼저 오면 이 관계가 아니다
    const above = header && [...main.querySelectorAll('*')].some(el => !el.contains(header) && !header.contains(el) && usable(el) && rect(el).height > 0 && rect(el).bottom <= rect(header).top + TOL && !el.closest('.cherrie-page-header, .cherrie-heading-group'));
    // 막대와 쪽 틀 사이에 알림 띠(옛 판 문서 알림 같은 cherrie-banner)가 끼어도 이 관계가 아니다. 띠는 나타나는 움직임(투명도·위로 민 자리) 중에도 자리를 차지하므로 아랫선만 본다
    const banner = bar && header && [...document.querySelectorAll('.cherrie-banner')].some(b => !b.closest('[hidden]') && rect(b).height > 0 && !b.contains(header) && rect(b).bottom > rect(bar).bottom + TOL && rect(b).bottom <= rect(header).top + TOL);
    if (bar && header && !above && !banner && !skipFor(header, name) && !centered(header)) {
      const scroller = header.closest('.cherrie-app-shell__main');
      const gap = round(rect(header).top - (scroller ? rect(scroller).top : rect(bar).bottom));
      const band = header.closest('.cherrie-page[data-frame="bands"] > .cherrie-band');
      const expected = band ? round(probe(band, 'band-pad')) : round(probe(header.closest('.cherrie-page') || main, 'page-pad-top'));
      if (Math.abs(gap - expected) > TOL) warn(name, header, `막대 아래 ↔ 쪽 머리가 ${gap}px 다(기대 ${band ? 'band-pad' : 'page-pad-top'} ${expected})`, { relation: '막대 아래 ↔ 쪽 머리', values: [gap], expected });
    }
  })();
  (() => {
    const name = '리듬 밖 값'; if (off(name)) return; count(name);
    for (const parent of document.querySelectorAll('.cherrie-page, .cherrie-page__body, .cherrie-section, .cherrie-stack, .cherrie-grid, .cherrie-card')) {
      if (!usable(parent) || skipFor(parent, name)) continue;
      const allowed = rhythm(parent).map(round);
      const bad = stackedGaps(parent).filter(g => g.gap > 1 && !allowed.some(a => Math.abs(a - g.gap) <= 1));
      if (bad.length) warn(name, bad[0].el, `형제 사이 ${[...new Set(bad.map(b => b.gap))].join(' · ')}px 가 리듬(${[...new Set(allowed)].join('·')}) 밖이다`, { values: bad.map(b => b.gap), allowed });
    }
  })();

  // 5. 가운데 축
  (() => {
    const name = '가운데 축'; if (off(name)) return; count(name);
    for (const el of (main ? main.querySelectorAll('*') : [])) {
      if (style(el).textAlign !== 'center' || (el.parentElement && style(el.parentElement).textAlign === 'center')) continue;
      if (!usable(el) || skipFor(el, name) || el.matches('th, td, button, .cherrie-btn, .cherrie-badge, .cherrie-tag, input, label, .cherrie-avatar, .cherrie-tabs__tab, .cherrie-segmented, .cherrie-step, .cherrie-stepper *, .cherrie-pagination *, .cherrie-table *, .cherrie-calendar *')) continue;
      const kids = [...el.children].filter(usable);
      if (kids.length < 2) continue;
      const centers = kids.map(k => { const rs = textRects(k); const r = rs.length && style(k).display === 'block' ? { left: Math.min(...rs.map(x => x.left)), right: Math.max(...rs.map(x => x.right)) } : rect(k); return round((r.left + r.right) / 2); });
      const axes = [...new Set(centers.map(c => Math.round(c)))];
      if (Math.max(...centers) - Math.min(...centers) > 1) warn(name, el, `가운데 정렬 덩어리의 축이 ${axes.length}개다: ${axes.join(' · ')}`, { centers });
    }
  })();

  // 6. 상자 안 글자 시작
  (() => {
    const name = '상자 안 글자 시작'; if (off(name)) return; count(name);
    // 상품 카드는 테두리·바탕·여백이 없어 상자가 아니다(글자가 사진 왼쪽 끝에서 시작한다)
    const boxes = firstColumn.filter(el => el.matches('.cherrie-card:not(.cherrie-card--product), .cherrie-table-wrap, .cherrie-datatable') && !skipFor(el, name) && !(narrow && fullBleed(el)));
    const groups = new Map();
    for (const el of boxes) { const k = Math.round(rect(el).left); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(el); }
    for (const list of groups.values()) {
      if (list.length < 2) continue;
      const xs = list.map(el => { const t = el.matches('.cherrie-card') ? el : el.querySelector('th, td') || el; const x = firstInkX(t); return x == null ? null : round(x); }).filter(x => x != null);
      const distinct = [...new Set(xs)];
      if (distinct.length > 1 && Math.max(...xs) - Math.min(...xs) > TOL) warn(name, list[0], `한 열의 카드·표 상자 안 글자가 ${distinct.join(' · ')} 에서 시작한다`, { values: distinct });
    }
  })();

  // 7. 끝선 수
  (() => {
    const name = '끝선 수'; if (off(name)) return; count(name);
    // 가로 flex 줄(Cluster 등)의 늘지 않는 자식도 내용 폭으로 줄어드는 요소다
    const rowItem = el => { const ps = el.parentElement && style(el.parentElement); return !!ps && /flex/.test(ps.display) && !/column/.test(ps.flexDirection) && parseFloat(style(el).flexGrow) === 0; };
    const shrink = el => /inline/.test(style(el).display) || rowItem(el) || el.matches('.cherrie-btn, .cherrie-badge, .cherrie-segmented, .cherrie-field--short, .cherrie-field--medium, .cherrie-breadcrumb, h1, h2, h3, .cherrie-tabs__list');
    const items = firstColumn.filter(el => !shrink(el) && !fullBleed(el) && !skipFor(el, name));
    if (items.length < 2) return;
    const rights = [...new Set(items.map(el => round(rect(el).right)))].sort((a, b) => a - b);
    // 읽는 쪽 본문은 measure 끝선 하나다. 채우는 읽는 쪽(data-width="fill")은 본문 칸이 본문 폭을 채워, 한 열 쪽처럼 measure · 칸 끝 둘을 허용한다
    const readBody = items.every(el => el.closest('.cherrie-page[data-frame="read"]:not([data-width="fill"])'));
    const limit = readBody ? 1 : 2;
    const close = rights.some((r, i) => i && r - rights[i - 1] > TOL && r - rights[i - 1] < 8);
    if (rights.length > limit || close) warn(name, items[0], `한 열의 끝선이 ${rights.length}개다: ${rights.join(' · ')}${readBody ? '(읽는 쪽 본문)' : ''}`, { values: rights });
  })();

  // 8. 오른쪽 끝선 어긋남(관문): 글 폭은 본문 칸이 정한다. 글 묶음(문단·목록·설명·읽는 글)이 자기 최대 폭(max-width) 때문에
  //    같은 부모 안 형제 블록(표·미리보기·제목 줄)보다 64px 넘게 짧게 끊기면 한 쪽의 오른쪽 끝선이 들쭉날쭉하다(2026-12-08 문서 사이트:
  //    1440 본문 칸 848 에서 문단만 680 에서 끊겨 168px 이 빔). 글이 실제로 짧아 끝이 비는 것(줄이 상한에 닿지 않음)과
  //    가운데 한 열(좌우 여백이 같은 칸 — 가입 폼, 받은편지함 읽기 창)은 칸 자체의 폭이라 세지 않는다. 폭 선의 data-span="text" 도 뺀다
  (() => {
    const name = '오른쪽 끝선 어긋남'; if (off(name)) return; count(name);
    const TEXT = 'p, ul, ol, dl, blockquote, .cherrie-prose, .cherrie-text, .cherrie-page-header__desc, .cherrie-heading__desc, .cherrie-section__desc, .cherrie-form-layout__desc, .cherrie-blockquote__body, .cherrie-diagram__caption';
    const wide = 'pre, table, figure, .cherrie-code-block, .cherrie-prose__scroll, .cherrie-table-wrap';
    const seen = [];
    for (const el of document.querySelectorAll(TEXT)) {
      if (!usable(el) || skipFor(el, name) || seen.some(s => s.contains(el))) continue;
      // 폭 선이 글 폭에서 멈추게 고른 덩어리(data-span="text")는 예외 쪽(랜딩 첫 화면)의 의도라 뺀다(docs/layout.md 「폭 선」)
      if (el.closest('[data-span="text"]')) continue;
      const parent = el.parentElement;
      if (!parent || /inline/.test(style(el).display)) continue;
      const cs = style(el);
      const capText = [cs.maxWidth, cs.maxInlineSize].find(v => v && v !== 'none' && !v.endsWith('%'));
      if (!capText) continue;
      const cap = parseFloat(capText), r = rect(el);
      if (!(cap > 0) || Math.abs(r.width - cap) > 1) continue;
      // 글이 상한에 닿아 꺾였는가: 줄 오른쪽 끝이 상자 끝 가까이(32px 안)까지 온다
      const lines = textRects(el, wide);
      if (!lines.length || Math.max(...lines.map(x => x.right)) < r.right - 32) continue;
      // 가운데 한 열: 부모 안쪽 좌우 여백이 같다
      const ps = style(parent), pr = rect(parent);
      const innerL = pr.left + parseFloat(ps.borderLeftWidth) + parseFloat(ps.paddingLeft), innerR = pr.right - parseFloat(ps.borderRightWidth) - parseFloat(ps.paddingRight);
      if (r.left - innerL > 1 && Math.abs((r.left - innerL) - (innerR - r.right)) <= 1) continue;
      const sibs = [...parent.children].filter(o => o !== el && usable(o) && !/inline/.test(style(o).display) && style(o).position !== 'absolute' && style(o).position !== 'fixed');
      const ref = Math.max(-Infinity, ...sibs.map(o => rect(o).right).filter(x => x > r.right + 64));
      if (!Number.isFinite(ref)) continue;
      seen.push(el);
      warn(name, el, `글 묶음이 최대 폭 ${round(cap)}px 에서 끊겨 오른쪽 끝 ${round(r.right)} 이 형제 블록 끝 ${round(ref)} 보다 ${round(ref - r.right)}px 짧다`, { cap: round(cap), right: round(r.right), sibling: round(ref) });
    }
  })();

  // 9. 옆 칸 거리
  (() => {
    const name = '옆 칸 거리'; if (off(name)) return; count(name);
    for (const page of document.querySelectorAll('.cherrie-page[data-frame="read"]')) {
      const body = page.querySelector(':scope > .cherrie-page__body'), aside = page.querySelector(':scope > .cherrie-page__aside');
      if (!body || !aside || !usable(body) || !usable(aside) || skipFor(aside, name)) continue;
      if (style(aside).getPropertyValue('--_folded').trim() === '1') continue;
      const gap = round(rect(aside).left - rect(body).right), expected = round(probe(page, 'gap-aside'));
      if (Math.abs(gap - expected) > TOL) warn(name, aside, `본문 ↔ 옆 칸 ${gap}px (기대 gap-aside ${expected})`, { gap, expected });
    }
  })();

  // 10. 행 높이 — 한 표·한 목록 안. 글자가 두 줄 넘게 접힌 행과 묶음 머리 행은 뺀다. 보조 줄이 있는 행끼리는 따로 견준다
  (() => {
    const name = '행 높이'; if (off(name)) return; count(name);
    const groups = [];
    for (const tbody of document.querySelectorAll('.cherrie-table tbody')) {
      if (!usable(tbody) || skipFor(tbody, name)) continue;
      const table = tbody.closest('.cherrie-table');
      // 쌓인 표: 좁은 화면이거나, 넓은 화면이어도 칸이 좁아 행이 쌓였으면(컨테이너 쿼리) 행 높이를 재지 않는다
      if (table.matches('.cherrie-table--stack') && (narrow || (tbody.rows[0] && style(tbody.rows[0]).display !== 'table-row'))) continue;
      const rows = [...tbody.rows].filter(r => usable(r) && !r.matches('.cherrie-table__group, .cherrie-table__detail, .cherrie-table__empty') && !r.querySelector('th[scope="rowgroup"], th[scope="colgroup"], td[colspan]'));
      const single = [], double = [];
      for (const r of rows) {
        const sub = r.querySelector('.cherrie-table__sub');
        const subShown = sub && visible(sub);
        // 글자가 없는 칸(색 견본·배지 묶음)이 두 줄로 감긴 것도 접힌 행이다: 칸 안 자식 상자를 모은 높이가 줄 높이의 1.8 배를 넘으면 뺀다
        const stackedKids = c => { const ks = [...c.children].filter(usable); if (!ks.length || subShown && c.contains(sub)) return false; const rs = ks.map(rect); const lh = parseFloat(style(c).lineHeight) || 20; return Math.max(...rs.map(x => x.bottom)) - Math.min(...rs.map(x => x.top)) > lh * 1.8 && [...c.querySelectorAll('*')].some(k => usable(k) && rect(k).top >= Math.min(...rs.map(x => x.top)) + lh); };
        const wrapped = [...r.cells].some(c => lineCount(c) > (subShown && c.contains(sub) ? 2 : 1) || stackedKids(c));
        if (wrapped) continue;
        (subShown ? double : single).push(r);
      }
      groups.push({ el: tbody, rows: single, expected: round(probe(tbody, 'row-h')), label: '한 줄 행' });
      groups.push({ el: tbody, rows: double, expected: null, label: '보조 줄 행' });
    }
    for (const list of document.querySelectorAll('.cherrie-list')) {
      if (!usable(list) || skipFor(list, name)) continue;
      const rows = [...list.querySelectorAll(':scope > li > .cherrie-list__row, :scope > .cherrie-list__row')].filter(r => usable(r) && lineCount(r) <= 1);
      groups.push({ el: list, rows, expected: null, label: '목록 한 줄 행' });
    }
    for (const g of groups) {
      if (g.rows.length < 2 && g.expected == null) continue;
      if (!g.rows.length) continue;
      // 표 전체의 마지막 행은 아래 선이 없다. 높이가 내용으로 정해지는 행(보조 줄)은 선 두께만큼 낮아진다.
      // 그 행은 선을 더한 값이 다른 행과 같으면 같은 높이로 본다(높이가 고정된 행은 선이 없어도 그대로다)
      const line = r => r.cells ? Math.max(0, ...[...r.cells].map(c => parseFloat(style(c).borderBottomWidth) || 0)) : 0;
      const maxLine = Math.max(0, ...g.rows.map(line));
      const raw = g.rows.map(r => round(rect(r).height));
      const lined = new Set(raw.filter((h, i) => line(g.rows[i]) === maxLine));
      const hs = raw.map((h, i) => line(g.rows[i]) < maxLine && !lined.has(h) && lined.has(round(h + maxLine - line(g.rows[i]))) ? round(h + maxLine - line(g.rows[i])) : h);
      const distinct = [...new Set(hs)];
      if (Math.max(...hs) - Math.min(...hs) > TOL) warn(name, g.el, `${g.label} 높이가 ${distinct.join(' · ')}px 다`, { values: distinct });
      else if (g.expected != null && !narrow && Math.abs(hs[0] - g.expected) > TOL) warn(name, g.el, `${g.label} 높이 ${hs[0]}px ≠ row-h ${g.expected}px`, { values: distinct, expected: g.expected });
    }
  })();

  // 11. 막대 안 높이
  (() => {
    const name = '막대 안 높이'; if (off(name)) return; count(name);
    for (const b of document.querySelectorAll('.cherrie-top-nav, .cherrie-app-shell__top')) {
      if (!visible(b) || skipFor(b, name)) continue;
      const btns = [...b.querySelectorAll('.cherrie-btn:not(.cherrie-btn--icon):not(.cherrie-btn--ghost)')].filter(x => visible(x) && x.textContent.trim() && !x.closest(FLOATING));
      const hs = [...new Set(btns.map(x => round(rect(x).height)))];
      if (hs.length > 1 && Math.max(...hs) - Math.min(...hs) > TOL) warn(name, b, `막대 안 글자 단추 높이가 ${hs.join(' · ')}px 다`, { values: hs });
    }
  })();

  // 12. 칸 빈칸(경고)
  (() => {
    const name = '칸 빈칸'; if (off(name)) return; count(name);
    for (const table of document.querySelectorAll('.cherrie-table:not(.cherrie-table--fixed)')) {
      if (!usable(table) || rect(table).width < 960 || skipFor(table, name)) continue;
      const head = table.tHead && table.tHead.rows[0];
      if (!head) continue;
      const rows = [...table.querySelectorAll('tbody tr')].filter(visible).slice(0, 30);
      let loose = 0;
      [...head.cells].forEach((th, i) => {
        const cells = [th, ...rows.map(r => r.cells[i]).filter(Boolean)];
        const content = Math.max(...cells.map(c => { const rs = textRects(c); const kids = [...c.children].filter(visible).map(k => rect(k).right); const right = Math.max(...rs.map(r => r.right), ...kids, rect(c).left); return right - rect(c).left - parseFloat(style(c).paddingLeft); }));
        const inner = rect(th).width - parseFloat(style(th).paddingLeft) - parseFloat(style(th).paddingRight);
        if (inner - content > 160) loose++;
      });
      if (loose >= 2) warn(name, table, `남는 폭이 160px 넘는 열이 ${loose}개다(남는 폭을 가질 열은 하나)`, { columns: loose });
    }
  })();

  // 13. 긴 짧은 칸(경고)
  (() => {
    const name = '긴 짧은 칸'; if (off(name)) return; count(name);
    if (narrow) return;
    for (const el of document.querySelectorAll('form input[type="tel"], form input[type="number"], form input[type="date"], form input[autocomplete="postal-code"]')) {
      if (!usable(el) || skipFor(el, name)) continue;
      const w = rect(el.closest('.cherrie-input-wrap, .cherrie-number-input, .cherrie-date-input') || el).width;
      if (w > 320) warn(name, el, `짧은 값 칸이 ${round(w)}px 로 넓다(cherrie-field--short 120 · --medium 240)`, { width: round(w) });
    }
  })();

  // 13-2. 열 폭 불균형(관문) — 한 열이 절반 넘게(내용 폭 이상, 48px 이상) 비는데 다른 열의 글이 두 줄로 꺾이거나 말줄임으로 잘린다.
  // 남는 폭을 가질 열은 하나다(docs/foundations/layout.md 「끝선은 하나다」). 짧은 열(숫자·날짜·상태)은 내용 폭, 남는 폭은 cherrie-table__primary 열 하나가 갖는다.
  // 쌓인 표(display: block)와 열 머리가 없는 표는 열이 없어 보지 않는다. 행 묶음·상세·빈 행처럼 칸 수가 다른 행도 뺀다
  // 13-2-2. 한 열 몰림(경고) — 본문 폭(1200)보다 넓은 표에서 한 열이 표 폭의 40% 넘게 비어 상자 안 한쪽만 빈다(2560 화면 TemplateTable 의 상품 열 1,000px).
  // 넓은 쪽에서는 남는 폭을 열마다 나눈다(table.css 의 @container cherrie-page (min-width: 1201px)). 같은 측정을 쓰므로 열 폭 불균형과 한 묶음으로 돈다
  (() => {
    const name = '열 폭 불균형', mono = '한 열 몰림'; if (off(name) && off(mono)) return;
    if (!off(name)) count(name);
    if (!off(mono)) count(mono);
    for (const table of document.querySelectorAll('.cherrie-table, .cherrie-prose table')) {
      if (!usable(table) || style(table).display !== 'table') continue;
      if (table.parentElement.closest('.cherrie-table__detail')) continue; // 하위 표는 부모 열 폭을 복사한다
      const head = table.tHead && [...table.tHead.rows].at(-1);
      if (!head || head.cells.length < 2) continue;
      const rows = [...table.tBodies].flatMap(b => [...b.rows]).filter(r => visible(r) && r.cells.length === head.cells.length && !r.matches('.cherrie-table__detail, .cherrie-table__group, .cherrie-table__empty, .cherrie-table__loading')).slice(0, 30);
      if (!rows.length) continue;
      const cols = [...head.cells].map((th, i) => ({ i, th, cells: rows.map(r => r.cells[i]) }));
      // 글이 아닌 내용(배지·단추·견본 막대): 줄 안 상자(inline-*)·바탕을 칠한 끝 상자·그림·입력, 그리고 가로 줄(flex·grid) 안의 칸은 제 폭이 곧 내용 폭이다
      const drawn = c => [...c.querySelectorAll('*')].filter(e => { const d = style(e).display, pd = style(e.parentElement).display; const painted = !e.children.length && style(e).backgroundColor !== 'rgba(0, 0, 0, 0)'; return visible(e) && (/^inline-/.test(d) || painted || /^(svg|img|input|select|textarea)$/.test(e.localName) || /flex|grid/.test(pd) && e.parentElement !== c); }).map(rect);
      for (const col of cols) {
        const s = style(col.th);
        col.inner = rect(col.th).width - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight);
        let content = 0, squeezed = null;
        for (const c of [col.th, ...col.cells]) {
          const rs = [...textRects(c), ...drawn(c)].filter(r => r.width > .5);
          if (rs.length) content = Math.max(content, Math.max(...rs.map(r => r.right)) - Math.min(...rs.map(r => r.left)));
          if (c === col.th || squeezed) continue;
          // 꺾임: 글 조각 하나가 두 줄 이상에 걸친다. 말줄임: 줄이는 상자의 글이 상자보다 넓다
          const range = document.createRange();
          const walker = document.createTreeWalker(c, NodeFilter.SHOW_TEXT, { acceptNode: n => n.textContent.trim() && visible(n.parentElement) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
          for (let n = walker.nextNode(); n && !squeezed; n = walker.nextNode()) {
            range.selectNodeContents(n);
            const tops = [...range.getClientRects()].filter(r => r.width > .5).map(r => r.top);
            if (tops.length > 1 && Math.max(...tops) - Math.min(...tops) > 4) squeezed = { cell: c, how: '두 줄로 꺾였다', text: n.textContent.trim().slice(0, 30) };
          }
          for (const t of c.querySelectorAll('.cherrie-table__truncate')) if (!squeezed && visible(t) && t.scrollWidth > t.clientWidth + 1) squeezed = { cell: c, how: '말줄임으로 잘렸다', text: t.textContent.trim().slice(0, 30) };
        }
        col.content = content; col.loose = col.inner - content; col.squeezed = squeezed;
      }
      const roomy = cols.filter(c => !c.th.matches('.cherrie-table__select, .cherrie-table__actions') && c.loose >= Math.max(48, c.content)).sort((a, b) => b.loose - a.loose);
      // 말줄임 칸은 제 열이 비어도 걸린다(말줄임 상자가 240px 에서 멈춰 열 폭을 다 쓰지 않는다)
      const tight = cols.find(c => c.squeezed && roomy.some(l => l !== c || c.squeezed.how === '말줄임으로 잘렸다'));
      const tableWidth = rect(table).width;
      if (!off(mono) && !skipFor(table, mono) && tableWidth > 1200 && roomy[0] && roomy[0].loose > tableWidth * .4) warn(mono, roomy[0].th, `${roomy[0].i + 1}열 「${roomy[0].th.textContent.trim().slice(0, 12)}」이 표 폭 ${round(tableWidth)}px 가운데 ${round(roomy[0].loose)}px 빈다 — 넓은 표는 남는 폭을 열마다 나눈다`, { column: roomy[0].i + 1, empty: round(roomy[0].loose), tableWidth: round(tableWidth) });
      if (off(name) || skipFor(table, name)) continue;
      const loose = tight && (roomy.find(l => l !== tight) || tight);
      if (loose && tight) warn(name, tight.squeezed.cell, `${loose.i + 1}열 「${loose.th.textContent.trim().slice(0, 12)}」이 내용 ${round(loose.content)}px 보다 ${round(loose.loose)}px 비는데 ${tight.i + 1}열 「${tight.squeezed.text}」가 ${tight.squeezed.how}`, { looseColumn: loose.i + 1, empty: round(loose.loose), content: round(loose.content), squeezedColumn: tight.i + 1 });
    }
  })();

  // 13-5. 머리표 뒤 글 시작(경고) — 행마다 배지·칩(머리표)이 앞에 서고 같은 줄에 글이 이어지는 목록에서, 글이 시작하는 x 가 행마다 다르다.
  // 배지 글자 길이(「추가」·「쓰지 않음」)에 따라 설명 x 가 371·395 로 갈렸던 변경 기록을 잡는다. 머리표 열은 가장 넓은 배지 폭으로 맞춘다(격자 열)
  (() => {
    const name = '머리표 뒤 글 시작'; if (off(name)) return; count(name);
    for (const list of document.querySelectorAll('ul, ol')) {
      if (!usable(list) || skipFor(list, name)) continue;
      const rows = [...list.children].filter(li => li.localName === 'li' && visible(li));
      if (rows.length < 3) continue;
      const xs = [];
      for (const li of rows) {
        const mark = li.firstElementChild;
        if (!mark || !mark.matches('.cherrie-badge, .cherrie-tag, .cherrie-chip') || !visible(mark)) { xs.length = 0; break; }
        const m = rect(mark);
        const after = textRects(li).filter(r => r.left >= m.right - .5 && r.top < m.bottom && r.bottom > m.top);
        if (!after.length) { xs.length = 0; break; }
        xs.push({ li, x: Math.min(...after.map(r => r.left)) });
      }
      if (xs.length < 3) continue;
      const min = Math.min(...xs.map(v => v.x)), max = Math.max(...xs.map(v => v.x));
      if (max - min > 2) warn(name, xs.find(v => v.x === max).li, `머리표 뒤 글이 행마다 다른 x 에서 시작한다(${[...new Set(xs.map(v => round(v.x)))].join(' · ')}). 머리표 열을 가장 넓은 배지 폭으로 맞춘다`, { spread: round(max - min) });
    }
  })();

  // 13-6. 쌓인 표 빈 이름표(경고) — 600px 미만에서 행을 쌓은 표의 이름표 칸(data-label)에 값이 없어 「메모」 같은 이름표만 홀로 남는다
  (() => {
    const name = '쌓인 표 빈 이름표'; if (off(name)) return; count(name);
    for (const td of document.querySelectorAll('.cherrie-table--stack td[data-label]')) {
      if (!usable(td) || skipFor(td, name) || style(td.closest('table')).display === 'table') continue;
      if (!td.textContent.trim() && !td.querySelector('img, svg, input, select, textarea, canvas')) warn(name, td, `값 없는 칸이 이름표 「${td.getAttribute('data-label')}」만 보인다. 값이 없으면 칸을 숨긴다(data-narrow="hide")`);
    }
  })();

  // 13-3. 표 가로 스크롤(경고) — 넓은 화면(1200 이상)에서 표가 가로로 밀린다. 첫 열 고정 표(cherrie-table__sticky)는 밀기를 전제로 짠 표라 뺀다.
  // 읽는 글 표 감싸개(cherrie-prose__scroll)는 모든 폭에서 본다. 글 속 표는 몇 열짜리라 390 에서도 칸에 들어가야 한다(칸 하한 폭이 끝 열 값을 잘랐던 회귀)
  (() => {
    const name = '표 가로 스크롤'; if (off(name)) return; count(name);
    for (const wrap of document.querySelectorAll(innerWidth < 1200 ? '.cherrie-prose__scroll' : '.cherrie-table-wrap, .cherrie-prose__scroll')) {
      if (!usable(wrap) || skipFor(wrap, name) || wrap.querySelector('.cherrie-table__sticky')) continue;
      if (wrap.scrollWidth > wrap.clientWidth + 1) warn(name, wrap, `표가 ${round(wrap.clientWidth)}px 칸에서 ${round(wrap.scrollWidth - wrap.clientWidth)}px 넘쳐 가로로 밀린다`, { overflow: round(wrap.scrollWidth - wrap.clientWidth), width: round(wrap.clientWidth) });
    }
  })();

  // 13-4. 열 머리 정렬선(경고) — 열 머리 글자의 시작(오른쪽 정렬 열은 끝)이 그 열 값들이 함께 선 선과 2px 넘게 어긋난다.
  // 왼쪽 정렬 숫자 열 머리의 정렬 화살표를 글자 앞으로 돌려 머리 글자가 값보다 16px 오른쪽에 섰던 결함을 잡는다.
  // 값의 선은 칸 안 첫 글자·배지·아바타·그림의 끝이고, 값 칸 열에 셋 중 둘 이상(60%)이 한 선(1px 안)에 서야 선이 있다고 본다. 가운데 정렬 열·고르기 열·동작 열은 보지 않는다
  (() => {
    const name = '열 머리 정렬선'; if (off(name)) return; count(name);
    // 칸 안 내용의 시작(끝) x: 글자, 면을 칠한 상자(코드 조각·배지·썸네일)는 상자 끝, media 가 참이면 그림·입력도. 칸 자신만 한 상자(행 바탕)는 뺀다
    const edge = (c, end, media) => {
      const cw = rect(c).width - 1;
      const boxes = [...c.querySelectorAll('*')].filter(e => {
        if (!visible(e)) return false;
        if (/^(svg|img|input|select|textarea|video|canvas)$/.test(e.localName)) return media;
        if (e.closest('svg')) return false;
        const es = style(e);
        return (es.backgroundColor !== 'rgba(0, 0, 0, 0)' && es.backgroundColor !== 'transparent' || parseFloat(es.borderLeftWidth) > 0 || es.backgroundImage !== 'none') && rect(e).width < cw;
      }).map(rect);
      const rs = [...textRects(c), ...boxes].filter(r => r.width > .5);
      return rs.length ? (end ? Math.max(...rs.map(r => r.right)) : Math.min(...rs.map(r => r.left))) : null;
    };
    for (const table of document.querySelectorAll('.cherrie-table, .cherrie-prose table')) {
      if (!usable(table) || skipFor(table, name) || style(table).display !== 'table') continue;
      const head = table.tHead && [...table.tHead.rows].at(-1);
      if (!head || head.cells.length < 2) continue;
      const rows = [...table.tBodies].flatMap(b => [...b.rows]).filter(r => visible(r) && r.cells.length === head.cells.length && !r.matches('.cherrie-table__detail, .cherrie-table__group, .cherrie-table__empty, .cherrie-table__loading')).slice(0, 30);
      if (rows.length < 2) continue;
      [...head.cells].forEach((th, i) => {
        if (!visible(th) || th.matches('.cherrie-table__select, .cherrie-table__actions')) return;
        const align = style(th).textAlign;
        if (align === 'center') return;
        const end = align === 'right' || align === 'end';
        // 머리의 정렬 화살표·아이콘(svg)은 세지 않는다 — 화살표가 글자 앞으로 오는 것이 잡을 결함이다
        const headX = edge(th, end, false);
        if (headX == null) return;
        const xs = rows.map(r => r.cells[i]).filter(c => c && visible(c)).map(c => edge(c, end, true)).filter(x => x != null).sort((a, b) => a - b);
        if (xs.length < 2) return;
        const line = xs[Math.floor(xs.length / 2)];
        if (xs.filter(x => Math.abs(x - line) <= 1).length < Math.max(2, xs.length * .6)) return;
        const d = headX - line;
        if (Math.abs(d) > 2) warn(name, th, `${i + 1}열 머리 「${th.textContent.trim().slice(0, 12)}」 글자 ${end ? '끝' : '시작'}이 값의 선보다 ${round(Math.abs(d))}px ${d > 0 ? '오른쪽' : '왼쪽'}에 있다`, { column: i + 1, offset: round(d) });
      });
    }
  })();

  // 14. 제목 순서 — 쪽 제목 > 절 제목 > 카드 제목, 읽는 글 소제목 ≥ 본문, 읽는 쪽 copy-lead ≥ copy-prose
  (() => {
    const name = '제목 순서'; if (off(name)) return; count(name);
    const size = el => parseFloat(style(el).fontSize);
    const pick = sel => [...document.querySelectorAll(sel)].filter(el => usable(el) && !el.matches('.cherrie-heading--display, .cherrie-heading--display-lg') && !skipFor(el, name));
    const pages = pick('.cherrie-page-header__title, main h1, .cherrie-app-shell__main h1, h1.cherrie-heading');
    const sections = pick('.cherrie-section__title');
    const cards = pick('.cherrie-card__title');
    const levels = [['쪽 제목', pages], ['절 제목', sections], ['카드 제목', cards]].filter(([, l]) => l.length);
    for (let i = 1; i < levels.length; i++) {
      const [upName, up] = levels[i - 1], [downName, down] = levels[i];
      const upMin = Math.min(...up.map(size)), big = down.find(el => size(el) >= upMin);
      if (big) warn(name, big, `${downName} ${size(big)}px 가 ${upName} ${upMin}px 보다 작지 않다`, { upper: upMin, lower: size(big) });
    }
    for (const prose of document.querySelectorAll('.cherrie-prose')) {
      if (!usable(prose) || skipFor(prose, name)) continue;
      const p = [...prose.querySelectorAll('p')].find(visible);
      if (!p) continue;
      for (const h of prose.querySelectorAll('h2, h3, h4')) if (visible(h) && size(h) < size(p)) warn(name, h, `읽는 글 소제목 ${size(h)}px 가 본문 ${size(p)}px 보다 작다`, { heading: size(h), body: size(p) });
    }
    // 절 제목 아래 본문 안 제목: 절 안 글(상세 칸의 「설명」 절 속 마크다운 ### 등)의 제목이 절 제목보다 크거나, 같은 크기에 더 굵으면 부모가 자식보다 약하다.
    // 안쪽 절·카드·빈 상태·알림·대화상자 제목은 저마다 단계가 따로 있어 뺀다
    const weight = el => parseFloat(style(el).fontWeight) || 400;
    for (const title of sections) {
      const sec = title.closest('.cherrie-section');
      if (!sec) continue;
      for (const h of sec.querySelectorAll('h1, h2, h3, h4, h5, h6, .cherrie-heading')) {
        if (h === title || !usable(h) || h.closest('.cherrie-section') !== sec || h.closest('.cherrie-section__header, .cherrie-card, .cherrie-empty, .cherrie-alert, .cherrie-list, table') || skipFor(h, name)) continue;
        const a = size(h), b = size(title);
        if (a > b + .1 || (Math.abs(a - b) <= .1 && weight(h) > weight(title))) warn(name, h, `절 「${(title.textContent || '').trim().slice(0, 20)}」(${b}px) 안의 제목이 ${a}px${a > b + .1 ? '로 더 크다' : `에 더 굵다(${weight(h)})`} — 절 안 글 제목은 절 제목보다 낮춘다(cherrie-prose--nested)`, { section: b, inner: a });
      }
    }
    for (const page of document.querySelectorAll('.cherrie-page[data-frame="read"]')) {
      const lead = page.querySelector('.cherrie-page-header__desc');
      const body = page.querySelector('.cherrie-page__body .cherrie-prose p, .cherrie-page__body p');
      if (lead && body && visible(lead) && visible(body) && size(lead) < size(body)) warn(name, lead, `읽는 쪽 설명(copy-lead) ${size(lead)}px 가 본문(copy-prose) ${size(body)}px 보다 작다`, { lead: size(lead), body: size(body) });
    }
  })();

  // 15. 390px 수렴 — 600px 미만에서만
  (() => {
    const name = '390px 수렴'; if (off(name)) return; count(name);
    if (!narrow) return;
    for (const el of firstColumn) {
      if (fullBleed(el) || skipFor(el, name)) continue;
      const x = round(rect(el).left);
      if (Math.abs(x - 16) > TOL) warn(name, el, `600px 미만 시작선 x=${x} (기대 16)`, { x });
    }
    // 좁은 폭 가장 큰 글자 단계(display, 31px)보다 큰 글자: 좁은 폭 값이 없는 글자 단계(예: display-lg 56px)가 390 에서도 그대로면
    // 숫자 하나·낱말 하나가 다음 줄로 밀린다. 밀도마다 쪽 제목(heading-page)은 heading-1·2 일 수 있어, 그보다 큰 display 숫자는 허용하고 display 를 한도로 둔다
    const pageTitle = probe(document.body, 'type-display-size');
    if (pageTitle > 0) {
      const seen = new Set();
      const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n => n.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
      for (let n = tw.nextNode(); n; n = tw.nextNode()) {
        const el = n.parentElement;
        if (!el || seen.has(el) || el.closest('svg, script, style, template')) continue;
        seen.add(el);
        if (!usable(el) || skipFor(el, name)) continue;
        const size = parseFloat(style(el).fontSize);
        if (size > pageTitle + TOL) warn(name, el, `600px 미만 글자 ${round(size)}px > 좁은 폭 display ${round(pageTitle)}px`, { fontSize: round(size), pageTitle: round(pageTitle) });
      }
    }
    for (const r of document.querySelectorAll('.cherrie-table tbody tr, .cherrie-list__row')) {
      if (!usable(r) || skipFor(r, name) || r.matches('.cherrie-table__group, .cherrie-table__detail, .cherrie-table__empty') || r.querySelector('th[scope="colgroup"]')) continue;
      const h = round(rect(r).height);
      if (h < 44 - TOL) warn(name, r, `600px 미만 행 높이 ${h}px < 44`, { height: h });
    }
    for (const c of document.querySelectorAll('.cherrie-btn:not(.cherrie-btn--icon):not(.cherrie-btn--ghost), .cherrie-input:not(textarea), .cherrie-select')) {
      if (!usable(c) || skipFor(c, name) || c.closest('.cherrie-table, .cherrie-list__row, .cherrie-input-wrap__end, .cherrie-pagination, .cherrie-tag, .cherrie-chip') || centered(c) && c.matches('.cherrie-btn--text')) continue;
      if (c.matches('.cherrie-btn') && !c.textContent.trim()) continue;
      const h = round(rect(c).height);
      if (h < 44 - TOL) warn(name, c, `600px 미만 글자 조작 요소 ${h}px < 44`, { height: h });
    }
  })();

  // 16-1. select 화살표 없음 — 선택 상자 감싸개(cherrie-select-wrap)에 아래 화살표(cherrie-icon caret-down, 그린 뒤에는 svg)가 없으면 글 입력 칸처럼 보인다.
  // 클래스는 맞아도 마크업 한 줄이 빠진 것이라 「없는 클래스」처럼 관문이다(Stack·Cluster·Grid·FormLayout 미리보기에서 빠졌었다)
  (() => {
    const name = 'select 화살표 없음'; if (off(name)) return; count(name);
    for (const wrap of document.querySelectorAll('.cherrie-select-wrap')) {
      if (wrap.closest('template') || !visible(wrap) || skipFor(wrap, name)) continue;
      if (![...wrap.children].some(c => c.matches('svg, .cherrie-icon'))) warn(name, wrap, '선택 상자 감싸개에 아래 화살표(<i class="cherrie-icon" data-icon="caret-down">)가 없다');
    }
  })();

  // 16. 없는 클래스
  (() => {
    const name = '없는 클래스'; if (off(name)) return; count(name);
    if (!known.size) return;
    const missing = new Map();
    for (const el of document.querySelectorAll('[class*="cherrie-"]')) {
      if (el.closest('template')) continue;
      for (const c of el.classList) if (c.startsWith('cherrie-') && !known.has(c) && !skipFor(el, name)) { if (!missing.has(c)) missing.set(c, el); }
    }
    for (const [c, el] of missing) warn(name, el, `클래스 ${c} 가 components/bundle.css 에 없다`, { className: c });
  })();

  // 17. 제목 아래 < 제목 위
  (() => {
    const name = '제목 아래 < 제목 위'; if (off(name)) return; count(name);
    // 폭 선의 띠(cherrie-lines data-pad="band")는 cherrie-band 와 같다: 띠 위 여백이 제목 위 공간이고 띠끼리는 맞붙는다
    const BOUNDARY = '.cherrie-card, .cherrie-page, .cherrie-page__body, main, .cherrie-app-shell__main, .cherrie-band, .cherrie-lines[data-pad="band"], body';
    const prevUsable = el => { let p = el.previousElementSibling; while (p && !usable(p)) p = p.previousElementSibling; return p; };
    const gapBetween = (a, b) => { const ra = rect(a), rb = rect(b); return rb.top >= ra.bottom - 1 ? rb.top - ra.bottom : null; };
    // 제목 위: 제목(또는 그 절)의 앞 형제까지. 앞 형제가 없으면 그릇을 하나씩 올라가되 쪽·카드 경계에서 멈춘다
    const above = el => { for (let e = el; e && !e.matches(BOUNDARY); e = e.parentElement) { const p = prevUsable(e); if (p) return gapBetween(p, e); } return null; };
    const below = el => { let n = el.nextElementSibling; while (n && !usable(n)) n = n.nextElementSibling; return n ? gapBetween(el, n) : null; };
    const heads = main ? [
      ...[...main.querySelectorAll('.cherrie-section > .cherrie-section__header')].filter(usable),
      ...[...main.querySelectorAll('h2, h3')].filter(h => usable(h) && !h.closest('.cherrie-card, .cherrie-section__header, .cherrie-page-header, .cherrie-heading-group, .cherrie-heading-row, .cherrie-prose, .cherrie-table, .cherrie-empty, .cherrie-alert, header, .cherrie-band, .cherrie-lines[data-pad="band"], dl')),
    ] : [];
    for (const h of heads) {
      if (skipFor(h, name)) continue;
      const down = below(h), up = above(h.matches('.cherrie-section__header') ? h.parentElement : h);
      if (down == null || up == null) continue;
      if (down >= up - TOL) warn(name, h, `제목 아래 ${round(down)}px 가 제목 위 ${round(up)}px 보다 작지 않다`, { below: round(down), above: round(up) });
    }
  })();

  // 20. 제목 되풀이(경고) — 상태 화면 규칙: 쪽 머리는 정상 화면과 같게 두고 목록 자리에만 빈 상태·오류를 넣는다.
  // 절 제목 없이 목록 자리에 놓인 빈 상태(cherrie-empty)가 보이는 쪽에서 (1) 쪽 제목(h1)이 상태 문장(「~습니다」)이거나, (2) 쪽 제목이 빈 상태와 함께 「없다」를 말하거나
  // 쪽 머리 설명이 빈 상태 제목과 핵심 낱말 둘 이상(또는 「없다」)을 나누거나, (3) 쪽 제목이 아예 없으면 걸린다. 절 제목(h2·h3) 아래 빈 상태는 절 제목이 상태 문장이면서 빈 상태와 낱말을 나눌 때만 걸린다. 머리(쪽 머리·상세 머리)의 배지·태그와 알림 제목이 같은 말을 해도 걸린다.
  // 쪽 전체가 상태인 화면(h1 이 빈 상태 안에 있는 404 등)은 뺀다. (4) 쪽 제목 바로 다음 첫 묶음·절·카드 제목이 쪽 제목과 같은 말이어도 걸린다(「프로필」 쪽의 「프로필」 묶음)
  (() => {
    const name = '제목 되풀이'; if (off(name)) return; count(name);
    const STOP = new Set(['아직', '첫', '수', '것', '더', '이', '그', '저', '모든', '새', '지금', '여기', '합니다', '입니다', '있습니다', '있어요', '주세요', '보세요', '하세요', '해']);
    const words = t => new Set((t || '').split(/[^가-힣A-Za-z0-9]+/)
      .map(w => w.replace(/(으로|에서|까지|부터|에게|이|가|을|를|은|는|에|의|로|과|와|도|만)$/, (m, _, i) => i > 0 ? '' : m))
      .map(w => /^없/.test(w) ? '없음' : w).filter(w => w && !STOP.has(w)));
    const shared = (a, b) => { const B = words(b); return [...words(a)].filter(w => B.has(w)); };
    const sentence = t => /(습니다|니다|어요|아요|해요|세요|까요)[.!?]?$/.test((t || '').trim());
    const text = el => (el && el.textContent || '').replace(/\s+/g, ' ').trim();
    // 쪽 제목: 앱 틀에서는 상단 막대의 h1(상표·맥락)이 아니라 본문 칸의 첫 쪽 제목(쪽 머리 제목 · heading-1 · display, 보통 h2)이다
    const PAGE_TITLE = '.cherrie-page-header__title, .cherrie-heading--1, .cherrie-heading--display, .cherrie-heading--display-lg';
    const h1 = appShell
      ? (main ? [...main.querySelectorAll(`${PAGE_TITLE}, h1`)].find(h => usable(h) && !h.closest('.cherrie-app-shell__top, .cherrie-empty, .cherrie-card, .cherrie-section')) : null)
      : [...document.querySelectorAll('h1')].find(h => usable(h) && !h.closest('.cherrie-top-nav'));
    const descBox = h1 && h1.closest('.cherrie-page-header, .cherrie-heading-group');
    const desc = descBox ? descBox.querySelector('.cherrie-page-header__desc, .cherrie-heading__desc') : null;
    const empties = main ? [...main.querySelectorAll('.cherrie-empty')].filter(e => usable(e) && !skipFor(e, name)) : [];
    let pageDone = false;
    for (const empty of empties) {
      if (h1 && empty.contains(h1)) continue;
      const et = text(empty.querySelector('.cherrie-empty__title')) || text(empty.querySelector('.cherrie-empty__text'));
      if (!et) continue;
      // 바로 위 절 제목: 빈 상태와 그 조상의 앞 형제 가운데 가장 가까운 h2·h3. 절 제목이 있으면 빈 상태는 그 절(댓글·하위 목록)의 상태다
      let head = null, atTitle = false;
      for (let n = empty; n && n !== main && !head && !atTitle; n = n.parentElement) {
        for (let sib = n.previousElementSibling; sib && !head && !atTitle; sib = sib.previousElementSibling) {
          if (!visible(sib) || sib.matches('.cherrie-page-header')) continue;
          head = sib.matches('h2, h3') ? sib : [...sib.querySelectorAll('h2, h3')].filter(visible).pop() || null;
          // 쪽 제목(앱 틀 본문의 h2)에 닿으면 절 제목이 아니라 쪽 머리다: 아래에서 쪽 머리와 견준다
          if (head && h1 && (head === h1 || h1.contains(head) || head.contains(h1))) { head = null; atTitle = true; }
        }
      }
      if (head && !empty.contains(head)) {
        // 절 제목은 이름(「결과」·「오래 기다린 출고 준비 주문」)이면 통과다. 상태 문장이면서 빈 상태와 낱말(「없다」 포함)을 나누면 같은 말을 두 번 한다
        const st = text(head), both = shared(st, et);
        if (!skipFor(head, name) && sentence(st) && both.length >= 1) warn(name, head, `절 제목 「${st}」과 빈 상태 제목 「${et}」이 같은 말을 한다(${both.join('·')}) — 절 제목은 이름으로 둔다`, { sectionTitle: st, emptyTitle: et, words: both });
        continue;
      }
      // 절 제목 없이 쪽 머리 바로 아래 목록 자리에 놓인 빈 상태: 쪽 머리와 견준다.
      // 카드·패널(테두리나 바탕이 있는 상자) 안이나 작은 빈 상태(--compact)는 그 상자의 상태라 쪽 머리와 견주지 않는다(랜딩의 제품 화면 견본 등)
      let boxed = empty.matches('.cherrie-empty--compact');
      for (let p = empty.parentElement; p && p !== main && !boxed; p = p.parentElement) {
        const ps = style(p);
        boxed = ['Top', 'Right', 'Bottom', 'Left'].some(k => parseFloat(ps['border' + k + 'Width']) > 0) || (ps.backgroundColor !== 'rgba(0, 0, 0, 0)' && ps.backgroundColor !== 'transparent' && ps.backgroundColor !== style(main).backgroundColor);
      }
      if (boxed) continue;
      if (!h1 && !pageDone) { pageDone = true; warn(name, empty, `빈 상태·오류를 보이는 쪽에 쪽 제목(h1)이 없다 — 쪽 머리는 정상 화면과 같게 둔다`, { emptyTitle: et }); }
      if (h1 && !pageDone && !skipFor(h1, name)) {
        const ht = text(h1), both = shared(ht, et), withDesc = desc && visible(desc) ? shared(text(desc), et) : [];
        if (sentence(ht)) { pageDone = true; warn(name, h1, `빈 상태를 보이는 쪽의 제목이 상태 문장이다(「${ht}」) — 쪽 제목은 정상 화면과 같게 두고 빈 상태(「${et}」)만 상태를 말한다`, { pageTitle: ht, emptyTitle: et }); }
        else if (both.includes('없음')) { pageDone = true; warn(name, h1, `쪽 제목 「${ht}」과 빈 상태 제목 「${et}」이 둘 다 「없다」를 말한다`, { pageTitle: ht, emptyTitle: et, words: both }); }
        else if (withDesc.length >= 2 || withDesc.includes('없음')) { pageDone = true; warn(name, desc, `쪽 머리 설명과 빈 상태 제목 「${et}」이 같은 말을 한다(${withDesc.join('·')})`, { emptyTitle: et, words: withDesc }); }
      }
    }
    // 쪽 제목 바로 다음 첫 묶음·절·카드 제목이 쪽 제목과 글자까지 같다. 쪽 제목은 앱 틀 머리 막대의 h1 도 친다(TemplateSettings 의 #st-title)
    // 앱 틀에서는 본문 칸의 쪽 제목과 머리 막대 제목(cherrie-app-shell__title) 둘 다와 견준다
    const barTitle = appShell ? [...appShell.querySelectorAll('.cherrie-app-shell__title')].find(usable) : null;
    const flat = t => (t || '').replace(/\s+/g, '').replace(/[()·:.,]/g, '');
    for (const top of [...new Set([h1, barTitle].filter(Boolean))]) {
      if (skipFor(top, name)) continue;
      const next = [...document.querySelectorAll('h2, h3, legend, .cherrie-section__title, .cherrie-card__title')]
        .find(h => usable(h) && h !== top && !top.contains(h) && !(h1 && h1.contains(h)) && h !== h1 && (top.compareDocumentPosition(h) & Node.DOCUMENT_POSITION_FOLLOWING));
      if (next && flat(text(next)) && flat(text(next)) === flat(text(top)) && !skipFor(next, name)) { warn(name, next, `첫 묶음 제목 「${text(next).slice(0, 20)}」이 쪽 제목과 같다 — 묶음이 담는 내용으로 이름을 짓는다`, { pageTitle: text(top), sectionTitle: text(next) }); break; }
    }
    // 머리의 배지·태그와 알림 제목: 상태를 배지와 알림이 두 번 말한다(서랍 안 상세 머리도 본다)
    const shown = el => { const r = el.getBoundingClientRect(); if (r.width < .5 || r.height < .5) return false; for (let p = el; p; p = p.parentElement) { const s = style(p); if (s.display === 'none' || s.visibility === 'hidden') return false; } return true; };
    const badges = [...document.querySelectorAll('.cherrie-badge, .cherrie-tag')].filter(b => shown(b) && b.closest('header, .cherrie-page-header, [class*="__head"]') && text(b).length >= 2);
    // 알림 바로 앞 형제(조상 세 단계까지)의 배지도 머리 배지로 본다: 상세 칸·서랍 맨 위 상태 줄(배지 + 주문 시각) 바로 아래 알림.
    // 목록·표는 행마다 배지가 있어 빼고, 배지가 셋 넘게 든 덩어리도 뺀다
    const before = alert => {
      const out = [];
      for (let n = alert, d = 0; n && d < 3 && n !== main; n = n.parentElement, d++) {
        for (let sib = n.previousElementSibling; sib; sib = sib.previousElementSibling) {
          if (sib.matches('ul, ol, table, .cherrie-table-wrap, .cherrie-list, .cherrie-alert') || !shown(sib)) continue;
          const bs = [...(sib.matches('.cherrie-badge, .cherrie-tag') ? [sib] : []), ...sib.querySelectorAll('.cherrie-badge, .cherrie-tag')].filter(b => shown(b) && text(b).length >= 2);
          if (bs.length && bs.length <= 3) out.push(...bs);
        }
      }
      return out;
    };
    for (const at of document.querySelectorAll('.cherrie-alert__title')) {
      if (!shown(at) || skipFor(at, name)) continue;
      const t = text(at), flat = t.replace(/\s+/g, '');
      const hit = [...badges, ...before(at.closest('.cherrie-alert'))].find(b => { const bt = text(b).replace(/\s+/g, ''); return !at.closest('.cherrie-alert').contains(b) && (flat.includes(bt) && bt.length >= 4 || shared(t, text(b)).length >= 2); });
      if (hit) warn(name, at, `알림 제목 「${t}」이 머리 배지 「${text(hit)}」와 같은 말을 한다 — 알림 제목은 다음 할 일을 말한다`, { alertTitle: t, badge: text(hit) });
    }
  })();

  // 20-2. 도움말 되풀이(경고) — 한 칸에 도움말과 오류가 함께 보이는데 오류가 도움말과 같은 말을 한 번 더 한다
  // (「다음 단계에서 이 번호로 인증번호를 문자로 보냅니다」 아래 「…입력해 주세요. 인증번호를 문자로 보냅니다.」). 오류는 무엇을 고칠지만 말한다.
  // 낱말은 조사를 떼고 견준다. 「입력해 주세요」 같은 요청 말과 「번호」처럼 칸 이름에 흔한 말은 세지 않는다
  (() => {
    const name = '도움말 되풀이'; if (off(name)) return; count(name);
    const STOP = new Set(['이', '그', '수', '것', '더', '주세요', '해', '입력해', '골라', '합니다', '입니다', '있습니다', '다음', '이름', '번호']);
    const words = t => new Set((t || '').split(/[^가-힣A-Za-z0-9]+/)
      .map(w => w.replace(/(으로|에서|까지|부터|에게|이|가|을|를|은|는|에|의|로|과|와|도|만)$/, (m, _, i) => i > 0 ? '' : m))
      .filter(w => w.length > 1 && !STOP.has(w)));
    for (const field of document.querySelectorAll('.cherrie-field')) {
      if (!usable(field) || skipFor(field, name)) continue;
      const help = [...field.querySelectorAll(':scope > .cherrie-field__help')].find(visible), error = [...field.querySelectorAll(':scope > .cherrie-field__error')].find(visible);
      if (!help || !error) continue;
      // 오류의 문장 하나하나를 도움말과 견준다. 낱말이 둘 이상인 문장에서 2/3 넘게 도움말에 있으면 그 문장은 도움말을 되풀이한다
      const H = words(help.textContent);
      const repeated = error.textContent.split(/(?<=[.!?。])\s+/).map(t => [...words(t)]).find(ws => ws.length >= 2 && ws.filter(w => H.has(w)).length * 3 >= ws.length * 2);
      const both = repeated ? repeated.filter(w => H.has(w)) : [];
      if (repeated) warn(name, error, `오류 문장이 도움말과 같은 말을 한다(${both.join('·')}) — 오류는 무엇을 고칠지만 말한다`, { help: help.textContent.trim().slice(0, 40), error: error.textContent.trim().slice(0, 40), words: both });
    }
  })();

  // 23. 나란한 절 윗선(경고) — 격자 한 줄에 나란히 선 절(cherrie-section)의 본문(머리 다음 덩어리: 목록·표 상자)이 같은 높이에서 시작하지 않는다.
  // 한쪽 머리에만 단추·두 줄 설명이 있으면 두 상자의 윗선이 계단이 된다. 고치는 법은 격자에 cherrie-grid--align-heads(머리 행·본문 행을 subgrid 로 나눠 씀)
  // 같은 줄 두 절의 본문 상자가 제 내용보다 8px 넘게 길어(늘어나) 상자 아래가 비는 것도 잰다
  (() => {
    const name = '나란한 절 윗선'; if (off(name)) return; count(name);
    const secOf = el => el.matches('.cherrie-section') ? el : (el.firstElementChild && el.firstElementChild.matches('.cherrie-section') && el.children.length === 1 ? el.firstElementChild : null);
    for (const grid of document.querySelectorAll('.cherrie-grid')) {
      if (!usable(grid)) continue;
      const secs = [...grid.children].map(c => ({ c, s: secOf(c) })).filter(x => x.s && usable(x.s) && !skipFor(x.s, name));
      const body = s => { const h = s.querySelector(':scope > .cherrie-section__header'); const b = h && h.nextElementSibling; return b && visible(b) ? b : null; };
      // 상자 안쪽 아랫선(테두리·안 여백 뺌)과 마지막 보이는 자식 아래(바깥 여백 더함)의 차이
      const slack = b => {
        const kids = [...b.children].filter(k => visible(k)); if (!kids.length) return 0;
        const cs = style(b), last = kids[kids.length - 1], r = b.getBoundingClientRect();
        const inner = r.bottom - parseFloat(cs.borderBottomWidth) - parseFloat(cs.paddingBottom);
        return round(inner - (last.getBoundingClientRect().bottom + Math.max(0, parseFloat(style(last).marginBottom) || 0)));
      };
      for (let i = 0; i < secs.length; i++) for (let j = i + 1; j < secs.length; j++) {
        const A = secs[i].c.getBoundingClientRect(), B = secs[j].c.getBoundingClientRect();
        if (Math.abs(A.top - B.top) > 2 || !(A.right <= B.left + 1 || B.right <= A.left + 1)) continue;
        const ba = body(secs[i].s), bb = body(secs[j].s);
        if (!ba || !bb) continue;
        const d = round(Math.abs(ba.getBoundingClientRect().top - bb.getBoundingClientRect().top));
        if (d > 2) warn(name, bb, `나란한 두 절의 본문 윗선이 ${d}px 어긋난다 — 머리 높이가 다르면 격자에 cherrie-grid--align-heads 를 단다`, { delta: d });
        // 윗선을 맞추느라 짧은 쪽 본문 상자가 긴 쪽 높이까지 늘어나면 상자 아래가 빈다(마지막 자식 아래 ~ 상자 안쪽 아랫선)
        for (const b of [ba, bb]) { const sl = slack(b); if (sl > 8) warn(name, b, `나란한 절의 본문 상자가 내용보다 ${sl}px 길다 — 상자 아래가 빈다. 본문을 align-self: start 로 둔다`, { slack: sl }); }
      }
    }
  })();

  // 24. 오류 요약 순서(경고) — 폼 오류 요약(cherrie-form-layout__errors)의 링크가 가리키는 칸이 화면 순서(문서 순서)가 아니다. 요약을 읽고 위에서 아래로 고칠 수 없다
  (() => {
    const name = '오류 요약 순서'; if (off(name)) return; count(name);
    for (const list of document.querySelectorAll('.cherrie-form-layout__errors')) {
      if (!visible(list) || skipFor(list, name)) continue;
      const targets = [...list.querySelectorAll('a[href^="#"]')].map(a => ({ a, el: document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1))) })).filter(x => x.el);
      for (let i = 1; i < targets.length; i++) {
        if (targets[i - 1].el.compareDocumentPosition(targets[i].el) & Node.DOCUMENT_POSITION_PRECEDING) {
          warn(name, targets[i].a, `오류 요약 ${i + 1}번째(「${targets[i].a.textContent.trim().slice(0, 24)}」)가 가리키는 칸이 앞 항목의 칸보다 위에 있다 — 요약은 칸이 놓인 순서로 적는다`, { index: i });
          break;
        }
      }
    }
  })();

  // 21. 바닥글 위치(경고) — 쪽이 창보다 짧은데 바닥글이 화면 중간에 떠 아래가 100px 넘게 빈다. 쪽 틀(body 에 바로 둔 cherrie-page · cherrie-page-shell)은
  // 세로 flex(min-height 100dvh)라 바닥글이 화면 아래에 붙는다(page.css). 앱 틀은 본문 칸이 스크롤하므로 뺀다
  (() => {
    const name = '바닥글 위치'; if (off(name)) return; count(name);
    if (appShell) return;
    const kids = [...document.body.children];
    const mi = kids.findIndex(el => el.matches('main, .cherrie-page, .cherrie-page-shell') || el.querySelector('main, .cherrie-page'));
    if (mi < 0) return;
    const after = kids.slice(mi + 1).filter(el => visible(el) && !/^(fixed|absolute|sticky)$/.test(style(el).position));
    const foot = after[after.length - 1];
    if (!foot || skipFor(foot, name)) return;
    if (document.documentElement.scrollHeight > innerHeight + 1) return;
    const gap = innerHeight - foot.getBoundingClientRect().bottom;
    if (gap > 100) warn(name, foot, `쪽이 창(${innerHeight}px)보다 짧은데 바닥글 아래가 ${round(gap)}px 빈다 — 쪽 틀을 세로 flex(min-height: 100dvh)로 둔다`, { gap: round(gap), viewport: innerHeight });
  })();

  // 22. 그림 틀 빈칸(경고) — 비율 틀(cherrie-aspect 또는 aspect-ratio 를 정한 상자) 안 사진이 틀을 다 채우지 못해 한쪽에 빈 띠가 남는다(사진 높이 < 틀 높이 − 2px).
  // 틀을 채웠어도 object-fit 이 contain·scale-down 이면 비율이 다를 때 띠가 남고, fill 이면 사진이 늘어난다
  (() => {
    const name = '그림 틀 빈칸'; if (off(name)) return; count(name);
    for (const img of document.querySelectorAll('img')) {
      if (!usable(img) || skipFor(img, name)) continue;
      const frame = img.parentElement && img.parentElement.matches('picture') ? img.parentElement.parentElement : img.parentElement;
      if (!frame || (!frame.matches('.cherrie-aspect') && style(frame).aspectRatio === 'auto')) continue;
      const ir = img.getBoundingClientRect(), fw = frame.clientWidth, fh = frame.clientHeight;
      if (fw < 40 || fh < 40) continue;
      if (ir.height < fh - 2 || ir.width < fw - 2) { warn(name, img, `사진(${round(ir.width)}×${round(ir.height)})이 그림 틀(${fw}×${fh})을 다 채우지 못한다 — 틀 안 사진은 width·height 100%와 object-fit: cover`, { image: [round(ir.width), round(ir.height)], frame: [fw, fh] }); continue; }
      const fit = style(img).objectFit, nw = img.naturalWidth, nh = img.naturalHeight;
      if (!nw || !nh) continue;
      const off2 = Math.abs((nw / nh) / (ir.width / ir.height) - 1);
      if (off2 > .02 && /^(contain|scale-down|none|fill)$/.test(fit)) warn(name, img, fit === 'fill' ? `사진 비율(${nw}×${nh})과 틀 비율이 달라 사진이 늘어난다(object-fit: fill)` : `사진 비율(${nw}×${nh})과 틀 비율이 달라 틀 안에 빈 띠가 남는다(object-fit: ${fit})`, { objectFit: fit, natural: [nw, nh], frame: [fw, fh] });
    }
  })();

  // 18. 한쪽 빈 상자(경고) — 덩어리가 놓인 칸(부모 안쪽 폭, 그리드 칸)보다 좁아 한쪽에 붙고 반대쪽만 빈다.
  // 어떤 CSS 로 좁아졌는지(max-width px·%·calc, width, fit-content, 그림의 제 폭)는 따지지 않고 결과 좌표로 본다.
  // 기준: 칸 안쪽 폭 W 에서 왼쪽 빈 폭 L 과 오른쪽 빈 폭 R 의 차 |L − R| 가 max(24px, W × 8%) 이상이다.
  // 칸: 블록 흐름이면 부모 안쪽 폭, 세로 flex 면 부모 안쪽 폭(늘리지 않는 정렬이면 폭을 못 박은 덩어리·그림만), 그리드면 그 덩어리의 그리드 칸.
  // 그리드 자신도 본다: 칸 덩어리들이 차지한 폭(합집합)이 그리드 안쪽 폭보다 좁아 한쪽만 비면 걸린다(열 합 < 그릇 폭, 빈 옆 칸).
  // 빼는 것: 읽는 폭(measure 절반 이상)에서 멈춘 글 요소(TEXT)와 글만 든 그리드 칸, 읽는 쪽 안에서 measure 에서 멈춘 글 목록·표, 말줄임 글, 표 칸 안, 폼 조작 칸(시작선에 붙는 것이 폼 규칙이다),
  // 작은 요소(폭 120px 미만·높이 32px 미만), 줄 안 요소, 띄운 요소, 가로 flex 줄의 칸(줄 배치는 정렬 규칙이 맡는다),
  // 들여쓰기(자동이 아닌 margin 만큼 좁아진 것), 600px 미만에서 시작선에 붙은 것(390px 수렴: 시작선 16),
  // data-audit-skip="한쪽 빈 상자: <이유>".
  // 19. 감긴 마지막 줄(경고) — 테두리 상자 하나로 묶인 줄(한 면 묶음 등)이 감겨 마지막 줄이 덜 차 상자 안 한쪽이 빈다(3 + 1).
  // 고치는 법은 그 자리에 맞게 셋 중 하나다: 채우기(최대 폭을 풀거나 --fill) · 가운데(margin-inline: auto) · 상자 폭을 내용에 맞추기
  (() => {
    const name = '한쪽 빈 상자', wrapName = '감긴 마지막 줄';
    const onMain = !off(name), onWrap = !off(wrapName);
    if (onMain) count(name);
    if (onWrap) count(wrapName);
    if (!onMain && !onWrap) return;
    const measure = probe(document.body, 'measure');
    const TEXT = 'p, h1, h2, h3, h4, h5, h6, li, dt, dd, blockquote, label, figcaption, caption, pre, code, .cherrie-prose, .cherrie-text, .cherrie-heading, .cherrie-heading__desc, .cherrie-page-header__desc, .cherrie-section__desc, .cherrie-card__desc, .cherrie-field__help, .cherrie-field__error, .cherrie-empty__desc, .cherrie-empty__text, .cherrie-alert__text';
    const CONTROL = 'input, select, textarea, button, .cherrie-btn, .cherrie-field, .cherrie-input, .cherrie-input-wrap, .cherrie-select, .cherrie-number-input, .cherrie-date-input, .cherrie-time-input, .cherrie-datetime-input, .cherrie-date-range-input, .cherrie-combobox, .cherrie-multi-select, .cherrie-tag-input, .cherrie-otp, .cherrie-segmented, .cherrie-slider, .cherrie-search, .cherrie-avatar, .cherrie-badge, .cherrie-tag, .cherrie-toggle-group, .cherrie-button-group, .cherrie-toolbar';
    const MEDIA = 'img, video, canvas, iframe, picture, object, embed, svg';
    const px = v => parseFloat(v) || 0;
    const clear = c => c === 'rgba(0, 0, 0, 0)' || c === 'transparent';
    const edged = el => { const s = style(el); return px(s.borderLeftWidth) > 0 && px(s.borderRightWidth) > 0 || !clear(s.backgroundColor) || s.boxShadow !== 'none'; };
    const inner = el => { const s = style(el), r = rect(el); return { left: r.left + px(s.borderLeftWidth) + px(s.paddingLeft), right: r.right - px(s.borderRightWidth) - px(s.paddingRight) }; };
    const typed = (el, prop) => { try { return String(el.computedStyleMap().get(prop)); } catch { return ''; } };
    const inFlow = el => { if (!visible(el)) return false; const s = style(el); return !['absolute', 'fixed'].includes(s.position) && s.float === 'none' && s.display !== 'contents'; };
    const limitOf = W => Math.max(24, W * .08);
    // 배치 칸이 되는 자식: display: contents 는 그 자식들이 칸이다. 칸이 되는 글 마디(익명 칸)는 글자 상자로 센다
    const cells = el => {
      const out = [];
      for (const n of el.childNodes) {
        if (n.nodeType === 3 && n.textContent.trim()) { const range = document.createRange(); range.selectNodeContents(n); for (const x of range.getClientRects()) if (x.width > .5) out.push({ rect: x }); }
        else if (n.nodeType === 1 && style(n).display === 'contents') out.push(...cells(n));
        else if (n.nodeType === 1 && inFlow(n)) out.push({ el: n, rect: rect(n) });
      }
      return out;
    };
    // 안에 글·조작 칸만 들었다(자신의 테두리·바탕은 따지지 않는다: 말풍선·배지 같은 글 상자)
    const textInside = el => [...el.children].filter(visible).every(k => /^inline/.test(style(k).display) && !k.matches(MEDIA) || textual(k));
    // 상자 덩어리: 글·조작 칸만 든 것이 아니다(카드·그림·표·테두리 상자를 담았다)
    const boxy = el => !textual(el);
    // 글만 든 덩어리: 글 요소·조작 칸·줄 안 요소만 담은 테두리 없는 감싸개(쪽 머리, 글 본문)
    const textual = (el, depth = 0) => {
      if (el.matches(TEXT) || el.matches(CONTROL) || el.matches('.cherrie-skeleton--text, .cherrie-skeleton--title, .cherrie-skeleton--circle')) return true; // 글 자리 표시(뼈대)도 글이다
      if (!el.textContent.trim() && !el.matches(MEDIA)) { const b = rect(el); return b.width < 120 || b.height < 32; } // 글 없는 작은 요소(구분선·점)는 줄 안 부품, 큰 빈 상자는 글이 아니다
      if (depth > 8 || el.matches(MEDIA) || edged(el)) return false;
      return [...el.children].filter(visible).every(k => /^inline/.test(style(k).display) && !k.matches(MEDIA) || textual(k, depth + 1));
    };
    // 폭을 못 박았나(늘리지 않는 정렬 안에서만 쓴다): max-width 에 닿았거나 width 를 길이로 줬다
    const capped = (el, s, r) => {
      const extra = s.boxSizing === 'border-box' ? 0 : px(s.paddingLeft) + px(s.paddingRight) + px(s.borderLeftWidth) + px(s.borderRightWidth);
      if (s.maxWidth !== 'none' && Math.abs(r.width - (px(s.maxWidth) + extra)) <= 1) return true;
      const w = typed(el, 'width');
      return w !== '' && w !== 'auto' && !/content/.test(w);
    };
    // 그리드 칸: 덩어리를 잠깐 칸 폭(width: 100%)으로 펴서 잰다. 칸 경계와 이미 맞으면 펴지 않는다
    const gridArea = (el, p, ps, r) => {
      const box = inner(p), tracks = ps.gridTemplateColumns.split(/\s+/).filter(v => /px$/.test(v)).map(parseFloat), gap = px(ps.columnGap);
      if (tracks.length && /^(normal|start|stretch|left|flex-start)$/.test(ps.justifyContent)) {
        const edges = []; let x = box.left;
        for (const t of tracks) { edges.push([x, x + t]); x += t + gap; }
        if (edges.some(e => Math.abs(e[0] - r.left) <= 1) && edges.some(e => Math.abs(e[1] - r.right) <= 1)) return { left: r.left, right: r.right };
      }
      const saved = el.getAttribute('style');
      for (const [k, v] of [['width', '100%'], ['max-width', 'none'], ['min-width', '0'], ['margin-left', '0'], ['margin-right', '0'], ['justify-self', 'stretch'], ['box-sizing', 'border-box']]) el.style.setProperty(k, v, 'important');
      const a = rect(el);
      if (saved == null) el.removeAttribute('style'); else el.setAttribute('style', saved);
      return { left: a.left, right: a.right };
    };
    const flagged = [];
    const judge = (el, r, slot, host, why) => {
      const W = slot.right - slot.left;
      if (W <= r.width + 1) return;
      const L = r.left - slot.left, R = slot.right - r.right;
      if (L < -1 || R < -1) return; // 칸 밖으로 넘친 것(가로 스크롤)은 다른 판정이 본다
      if (narrow && L <= 1) return; // 600px 미만은 시작선에 붙는 것이 규칙이다(390px 수렴: 시작선 16)
      const diff = Math.abs(L - R), limit = limitOf(W);
      if (diff < limit || skipFor(el, name)) return;
      flagged.push(el);
      warn(name, el, `${L < R ? '오른쪽' : '왼쪽'}만 ${round(Math.max(L, R))}px 빈다(왼쪽 ${round(L)} · 오른쪽 ${round(R)}, 칸 안쪽 ${round(W)}px, 덩어리 ${round(r.width)}px, ${why}, 기준 ${round(limit)}px)`, { left: round(L), right: round(R), inner: round(W), width: round(r.width), limit: round(limit), why, host: selector(host) });
    };
    for (const el of document.body.querySelectorAll('*')) {
      if (!visible(el) || fixedBar(el) || el.parentElement.closest('svg')) continue;
      const s = style(el), media = el.matches(MEDIA);
      if (!media && (/^inline/.test(s.display) || /^(table-|ruby)/.test(s.display)) || s.display === 'contents' || ['absolute', 'fixed'].includes(s.position) || s.float !== 'none') continue;
      const r = rect(el);
      if (r.width < 120 || r.height < 32) continue;
      const p = el.parentElement, ps = style(p);
      // 19. 감긴 마지막 줄: 테두리 상자인 줄 묶음(가로 flex 감김, 그리드)
      // 테두리 없는 카드 격자(같은 폭 열을 되풀이한 그리드)도 본다. 카드가 두 줄 이하인 작은 묶음(영역 카드 4장이 3열에 3 + 1)에서 마지막 줄이 첫 줄의 절반에 못 미치면 걸린다.
      // 카드가 많은 목록(갤러리·상품 격자)의 덜 찬 끝 줄은 개수가 바뀌는 자리라 보지 않는다
      const cardGrid = !edged(el) && /grid/.test(s.display) && !/^inline/.test(s.display);
      if (onWrap && (edged(el) || cardGrid) && (/grid/.test(s.display) || /flex/.test(s.display) && !s.flexDirection.startsWith('column') && s.flexWrap === 'wrap') && !skipFor(el, wrapName)) {
        const kids = [...el.children].filter(inFlow);
        const items = kids.length > 1 && kids.every(k => edged(k) && !k.matches(CONTROL)) ? kids.map(rect) : [];
        const lines = [];
        for (const ir of items) { const line = lines.find(l => Math.abs(l.top - ir.top) <= 1); if (line) line.items.push(ir); else lines.push({ top: ir.top, items: [ir] }); }
        if (lines.length > 1) {
          lines.sort((a, b) => a.top - b.top);
          const box = inner(el), W = box.right - box.left, right = l => Math.max(...l.items.map(i => i.right));
          const full = Math.max(...lines.map(right)), last = lines.at(-1), gapRight = full - right(last);
          const smallSet = lines.length === 2 && last.items.length * 2 < lines[0].items.length;
          if ((!cardGrid || smallSet) && lines[0].items.length > last.items.length && gapRight >= limitOf(W)) warn(wrapName, el, `${lines.length}줄로 감겨 마지막 줄이 ${last.items.length}칸이다(첫 줄 ${lines[0].items.length}칸). 상자 안 오른쪽 ${round(gapRight)}px 가 빈다`, { lines: lines.map(l => l.items.length), empty: round(gapRight), inner: round(W) });
        }
      }
      if (!onMain || flagged.some(f => f.contains(el))) continue;
      // 글: 읽는 폭(measure 의 절반 이상)에서 멈춘 글 요소·말줄임(text-overflow: ellipsis)으로 자르는 글 상자·표 칸 안(칸 글은 시작선에 붙는다)
      if (el.matches(TEXT) && r.width >= measure / 2 - 1 || s.textOverflow === 'ellipsis' || el.closest('td, th')) continue;
      // 읽는 쪽 글 흐름의 목록·표: 읽는 쪽(read)·읽는 글(cherrie-prose) 안에서 글만 든 목록(ul·ol·dl)과 표가 글 끝선(measure)에서 멈춘 것은 문단과 같은 읽는 폭이다
      if (Math.abs(r.width - measure) <= 1 && el.matches('ul, ol, dl, table, .cherrie-table-wrap') && el.closest('.cherrie-page[data-frame="read"], .cherrie-prose') && (el.matches('.cherrie-table-wrap, table') || textual(el))) continue;
      // 폼 조작 칸과 폼 안 달력은 라벨 시작선에 붙는다
      if (el.matches(CONTROL) || el.closest('.cherrie-field, .cherrie-input-wrap, label, .cherrie-toolbar') || el.matches('.cherrie-form-layout .cherrie-calendar')) continue;
      // 그리드 자신: 칸 덩어리들이 차지한 폭이 그리드 안쪽보다 좁다(열 합 < 그릇 폭, 빈 옆 칸). 칸이 모두 글뿐이면 읽는 폭이라 뺀다
      // 줄 묶음 자신: 칸 덩어리들이 차지한 폭(합집합)이 묶음 안쪽보다 좁다.
      // 그리드(늘리는 정렬)는 열 합 < 그릇 폭이거나 옆 칸이 빈 것, 가로 flex 줄(앞으로 모으는 정렬)은 상자 덩어리가 줄 폭을 다 쓰지 않는 것.
      // 같은 폭 열을 되풀이한 격자(카드 격자)의 빈 뒤 칸은 덜 찬 줄이라 여기서 보지 않는다. 칸이 모두 글·조작 칸뿐이면 글 줄이라 뺀다
      const grid = /grid/.test(s.display) && !/^inline/.test(s.display) && /^(normal|stretch|legacy)$/.test(s.justifyItems);
      const flexRow = s.display === 'flex' && !s.flexDirection.startsWith('column') && /^(normal|start|flex-start|left)$/.test(s.justifyContent);
      if (grid || flexRow) {
        const items = cells(el);
        const tracks = s.gridTemplateColumns.split(/\s+/).filter(v => /px$/.test(v)).map(parseFloat);
        const repeated = grid && tracks.length > 1 && tracks.every(t => Math.abs(t - tracks[0]) <= 1);
        const boxes = items.filter(c => c.el && boxy(c.el));
        // 그리드에 칸 하나·열 하나면 그 덩어리를 칸 기준으로 잰다(아래). 가로 줄의 칸은 아래에서 재지 않으니 하나여도 여기서 잰다
        // 옆 칸 자리를 잡아 둔 쪽 틀(cherrie-page[data-aside="reserve"])의 빈 옆 칸은 일부러 비운 자리다. 목차가 있는 쪽과 본문 시작선 · 폭을 맞춘다(Page README 「옆 칸 자리 잡아 두기」)
        const reserved = grid && el.matches('.cherrie-page[data-aside="reserve"]');
        if (!reserved && (items.length > 1 || tracks.length > 1 || flexRow) && !repeated && (grid ? boxes.length : boxes.length === items.length)) {
          const rs = items.map(c => c.rect);
          // 가로 줄은 가장 넓은 한 줄로 잰다(감긴 줄은 감긴 마지막 줄이 본다)
          const used = { left: Math.min(...rs.map(x => x.left)), right: Math.max(...rs.map(x => x.right)) };
          const box = inner(el);
          if (used.right - used.left < box.right - box.left - 1) { judge(el, { left: used.left, right: used.right, width: used.right - used.left }, box, el, grid ? '칸 덩어리가 그리드 폭을 다 쓰지 않는다' : '가로 줄 덩어리가 줄 폭을 다 쓰지 않는다'); if (flagged.includes(el)) continue; }
        }
      }
      // 칸 찾기
      let slot, why;
      if (/grid/.test(ps.display)) {
        const just = s.justifySelf === 'auto' ? ps.justifyItems : s.justifySelf;
        if (!/^(normal|stretch|legacy)$/.test(just) && !media && (!capped(el, s, r) && !edged(el) || textInside(el))) continue; // 내용 폭으로 줄어드는 정렬(테두리 상자·그림·폭을 못 박은 것만 본다. 글만 든 말풍선은 글이다)
        slot = gridArea(el, p, ps, r); why = '그리드 칸보다 좁다';
      }
      else if (/flex/.test(ps.display)) {
        if (!ps.flexDirection.startsWith('column')) continue; // 가로 줄의 칸
        const align = /^(auto|normal)$/.test(s.alignSelf) ? ps.alignItems : s.alignSelf;
        if (!/^(normal|stretch)$/.test(align) && !media && (!capped(el, s, r) && !edged(el) || textInside(el))) continue; // 내용 폭으로 줄어드는 정렬(테두리 상자·그림·폭을 못 박은 것만 본다. 글만 든 말풍선은 글이다)
        slot = inner(p); why = '세로 줄 폭보다 좁다';
      } else {
        if (/^inline/.test(ps.display) && !media) continue;
        slot = inner(p); why = media ? '그림이 제 폭에서 멈췄다' : '부모 폭보다 좁다';
      }
      // 들여쓰기: 자동이 아닌 좌우 margin 만큼만 좁아졌다
      if (!media && !/grid/.test(ps.display)) {
        const ml = typed(el, 'margin-left'), mr = typed(el, 'margin-right');
        if (ml !== 'auto' && mr !== 'auto' && Math.abs(r.width + px(s.marginLeft) + px(s.marginRight) - (slot.right - slot.left)) <= 1) continue;
      }
      judge(el, r, slot, p, why);
    }
  })();

  // 23·24 는 떠 있는 층(대화상자·바닥 시트·토스트)도 본다. 「쓰던 글을 두고 나갈까요?」의 단추 줄과 「국그릇을 뺐습니다」 토스트가 이 결함이 실제로 난 자리다.
  // visible() 은 떠 있는 층과 고정 막대를 빼므로 여기서는 크기·표시 여부만 본다. 닫힌 dialog·popover 는 display: none 이라 빠진다
  const shown = el => {
    if (!el || !el.isConnected || el.closest('template, script, style, .cherrie-sr-only')) return false;
    const r = el.getBoundingClientRect();
    if (r.width < .5 || r.height < .5) return false;
    for (let p = el; p; p = p.parentElement) { const s = style(p); if (s.display === 'none' || s.visibility === 'hidden' || s.contentVisibility === 'hidden' || +s.opacity <= .001) return false; }
    return options.previews || !preview(el);
  };

  // 23. 조사 겹쳐 적기(경고) — 「국그릇은(는)」「상품을(를)」처럼 받침을 모른 채 조사 둘을 함께 적으면 템플릿 문자열을 그대로 보인 티가 난다.
  // 이름 뒤 조사는 Cherrie.format.particle 로 고른다. 보이는 글자만 본다(코드 견본 pre·code 는 뺀다)
  (() => {
    const name = '조사 겹쳐 적기'; if (off(name)) return; count(name);
    const RE = /[가-힣A-Za-z0-9)」』'"](은\(는\)|는\(은\)|이\(가\)|가\(이\)|을\(를\)|를\(을\)|과\(와\)|와\(과\)|\(으\)로|\(이\)라)/;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n => RE.test(n.textContent) && !n.parentElement.closest('pre, code') && shown(n.parentElement) && !skipFor(n.parentElement, name) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
    for (let n; (n = walker.nextNode());) {
      const m = n.textContent.match(RE);
      // 「국그릇은(는)」처럼 틀린 꼴을 낫표·따옴표로 감싸 예로 든 문서 글은 뺀다(바로 뒤가 닫는 낫표·따옴표)
      if (/^[」』"”']/.test(n.textContent.slice(m.index + m[0].length))) continue;
      warn(name, n.parentElement, `「${n.textContent.slice(Math.max(0, m.index - 8), m.index + m[0].length).trim()}」 — 조사를 둘 다 적었다. 받침에 맞춰 하나만 쓴다(Cherrie.format.particle)`, { found: m[1] });
    }
  })();

  // 24. 홀로 꺾인 단추(경고) — 감싸는 flex 줄(flex-wrap)의 마지막 단추가 혼자 다음 줄로 떨어졌다(쿠폰 배지·설명 뒤 「쿠폰 빼기」, 단추 셋의 2+1).
  // 무엇에 딸린 단추인지 흐려지고 그 오른쪽이 빈다. 단추를 줄 끝에 고정하고 글을 아래로 내리거나, 좁은 폭에서 단추를 모두 세로로 쌓는다.
  // 자식이 셋 이상이고, 앞 자식들이 모두 윗줄에 있을 때만 본다(둘이면 그냥 세로 쌓임이다)
  (() => {
    const name = '홀로 꺾인 단추'; if (off(name)) return; count(name);
    for (const box of document.body.querySelectorAll('*')) {
      if (!shown(box) || skipFor(box, name)) continue;
      const cs = getComputedStyle(box);
      if (!/flex/.test(cs.display) || cs.flexWrap === 'nowrap' || /column/.test(cs.flexDirection)) continue;
      const kids = [...box.children].filter(k => shown(k) && getComputedStyle(k).position !== 'absolute');
      if (kids.length < 3) continue;
      const last = kids[kids.length - 1];
      if (!last.matches('.cherrie-btn, button')) continue;
      const lr = rect(last), prev = kids.slice(0, -1).map(rect);
      if (!prev.every(r => r.bottom <= lr.top + 1)) continue;
      const lineTop = Math.max(...prev.map(r => r.top));
      if (prev.filter(r => Math.abs(r.top - lineTop) < 4).length < 2) continue;
      warn(name, last, `「${(last.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 30)}」 단추만 다음 줄에 홀로 떨어졌다(앞 ${prev.length}개는 윗줄) — 단추를 줄 끝에 고정하거나 모두 세로로 쌓는다`, { siblings: prev.length });
    }
  })();

  // 25. 빈 상태 주 단추(경고) — 빈 상태 안에 채운 주 단추(cherrie-btn--primary)가 있는데 같은 화면 다른 자리(쪽 머리 「글쓰기」 등)에도 주 단추가 보인다.
  // 같은 화면에 주 단추는 하나다(patterns.md 「빈 상태는 쪽 머리·절 제목과 같은 말을 되풀이하지 않는다」). 빈 상태 단추를 빼거나 보조 단추로 둔다.
  // 떠 있는 층·고정 막대 안 단추는 세지 않는다(usable)
  (() => {
    const name = '빈 상태 주 단추'; if (off(name)) return; count(name);
    const primaries = [...document.body.querySelectorAll('.cherrie-btn--primary')].filter(usable);
    const outside = primaries.filter(b => !b.closest('.cherrie-empty'));
    if (!outside.length) return;
    for (const b of primaries) {
      const empty = b.closest('.cherrie-empty');
      if (!empty || skipFor(b, name)) continue;
      const other = outside[0];
      warn(name, b, `빈 상태 단추 「${(b.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 20)}」와 「${(other.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 20)}」가 둘 다 채운 주 단추다 — 빈 상태 단추를 빼거나 보조 단추로 둔다`, { others: outside.length });
    }
  })();

  // 26. 옆 칸 겹침(관문) — 본문 요소가 쪽 옆 칸(읽는 쪽 cherrie-page__aside, 목차)이나 왼쪽 탐색(cherrie-page-shell__nav · cherrie-app-shell__side) 칸에 가로로 1px 넘게 들어간다.
  // 옆 칸은 붙어 따라오므로(sticky) 스크롤하면 그 본문 위에 겹친다. 문서 사이트 템플릿 상세에서 「넓게」 미리보기가 1440 화면 목차 칸(1168~1408)까지 펴졌었다(2026-12-08).
  // 옆 칸이 본문 옆에 설 때만 잰다(접혀 본문 위로 온 옆 칸은 칸이 아니다). 위에서부터 내려가며, 걸린 요소는 그 요소만 알리고 자손은 보지 않는다.
  // 걸리지 않은 요소가 넘침을 자르면(overflow ≠ visible) 자손도 칸에 닿지 못하므로 내려가지 않는다. 떠 있는 층·고정 막대·iframe 안은 뺀다
  (() => {
    const name = '옆 칸 겹침'; if (off(name)) return; count(name);
    const regions = [];
    for (const pg of document.querySelectorAll('.cherrie-page')) {
      const aside = [...pg.children].find(c => c.matches('.cherrie-page__aside') && visible(c));
      if (!aside) continue;
      const pr = pg.getBoundingClientRect(), ar = aside.getBoundingClientRect();
      const start = pr.left + (parseFloat(style(pg).paddingLeft) || 0);
      if (ar.left <= start + 1) continue;
      regions.push({ label: '쪽 옆 칸(cherrie-page__aside)', side: aside, roots: [...pg.children].filter(c => c !== aside), x0: ar.left, x1: ar.right, y0: pr.top, y1: pr.bottom });
    }
    for (const nav of document.querySelectorAll('.cherrie-page-shell__nav, .cherrie-app-shell__side')) {
      if (!visible(nav)) continue;
      const shell = nav.closest('.cherrie-page-shell, .cherrie-app-shell');
      if (!shell) continue;
      const shellNav = nav.matches('.cherrie-page-shell__nav');
      const roots = shellNav ? [...nav.parentElement.children].filter(c => c !== nav) : [...shell.querySelectorAll('.cherrie-app-shell__main')];
      const nr = nav.getBoundingClientRect(), sr = shell.getBoundingClientRect();
      regions.push({ label: shellNav ? '왼쪽 탐색(cherrie-page-shell__nav)' : '앱 틀 사이드(cherrie-app-shell__side)', side: nav, roots, x0: nr.left, x1: nr.right, y0: sr.top, y1: sr.bottom });
    }
    for (const reg of regions) {
      const walk = el => {
        if (el === reg.side || el.closest(FLOATING)) return;
        const s = style(el);
        if (s.display === 'none' || s.visibility === 'hidden' || s.position === 'fixed') return;
        const r = el.getBoundingClientRect();
        if (r.width >= .5 && r.height >= .5) {
          const dx = Math.min(r.right, reg.x1) - Math.max(r.left, reg.x0), dy = Math.min(r.bottom, reg.y1) - Math.max(r.top, reg.y0);
          if (dx > 1 && dy > 1) {
            if (!skipFor(el, name)) warn(name, el, `본문 요소(x ${round(r.left)}~${round(r.right)})가 ${reg.label} 칸(x ${round(reg.x0)}~${round(reg.x1)})에 ${round(dx)}px 들어간다 — 붙어 따라오는 옆 칸이 스크롤하면 그 위에 겹친다. 본문 요소는 본문 칸 안에 둔다`, { overlap: round(dx), region: [round(reg.x0), round(reg.x1)] });
            return;
          }
          if (s.overflowX !== 'visible' && s.overflowY !== 'visible') return;
        }
        if (el.localName === 'iframe') return;
        for (const c of el.children) walk(c);
      };
      for (const root of reg.roots) walk(root);
    }
  })();

  for (const s of scrollers) { s.el.scrollTop = s.top; s.el.scrollLeft = s.left; }
  const byCategory = {};
  for (const w of warnings) byCategory[w.category] = (byCategory[w.category] || 0) + 1;
  return { mode: 'page', width: innerWidth, density: document.documentElement.getAttribute('data-density'), gates: PAGE_GATES, checked, byCategory, skipped: skipped.map(s => ({ judgment: s.judgment, reason: s.reason, selector: selector(s.el) })), warnings };
}

// ─────────────────────────────────────────────────────────────────────────────
// 좁은 폭 검사(auditNarrow). 부품 미리보기와 샘플 사이트 모두에서 돈다(capture.mjs: 밝음 테마의 모든 폭). 세 판정 모두 관문이다(실패로 센다).
// - 칸 넘침(모든 폭): 입력 칸 안 값이 칸보다 길거나(scrollWidth > clientWidth), 칸 안에 절대 위치로 놓인 단추(지우기·달력)가 값 글자 상자와 겹치거나,
//   조작 요소(입력·선택·숫자 입력·단추 묶음)가 놓인 칸(부모 안쪽 폭)이나 화면 밖으로 나간다. 가로 스크롤 상자 안은 뺀다.
// - 누름 높이(600px 미만): 눌리는 요소의 누를 자리 높이가 44px 보다 낮다. 누를 자리는 요소 상자와, 절대 위치로 넓힌 ::before·::after 상자 중 큰 쪽이다.
// - 390px 수렴(600px 미만, 미리보기 견본 포함): 표 행·목록 행 높이가 44px 보다 낮다. auditPage 의 같은 판정은 pv-* 견본 안을 빼므로 부품 미리보기에서는 이것이 대신 돈다.
// data-audit-skip="<판정>: <이유>" 로 뺄 수 있다(auditPage 와 같은 규칙. 이유가 없으면 「건너뛰기 이유 없음」으로 실패).
export const NARROW_GATES = ['칸 넘침', '누름 높이', '390px 수렴'];
export function auditNarrow(options = {}) {
  const NARROW_GATES = ['칸 넘침', '누름 높이', '390px 수렴'];
  const previewMode = options.preview === true;
  const TOL = .5, TARGET = 44;
  const warnings = [], skipped = [], checked = {};
  const round = n => Math.round(n * 10) / 10;
  const rect = el => el.getBoundingClientRect();
  const style = (el, pseudo) => getComputedStyle(el, pseudo);
  const narrow = innerWidth < 600;
  const count = name => { checked[name] = (checked[name] || 0) + 1; };
  const scrollers = [document.scrollingElement || document.documentElement, ...document.querySelectorAll('.cherrie-app-shell__main, .cherrie-frame[data-scroll="regions"] > [data-region]')].map(el => ({ el, top: el.scrollTop, left: el.scrollLeft }));
  for (const s of scrollers) { s.el.scrollTop = 0; s.el.scrollLeft = 0; }
  const FLOATING = 'dialog:not([open]), [popover]:not(:popover-open), template, script, style, .cherrie-sr-only, [inert]';
  function visible(el) {
    if (!el || !el.isConnected || el.closest(FLOATING)) return false;
    const r = rect(el);
    if (r.width < .5 || r.height < .5) return false;
    for (let p = el; p; p = p.parentElement) { const s = style(p); if (s.display === 'none' || s.visibility === 'hidden' || s.contentVisibility === 'hidden' || +s.opacity <= .001) return false; }
    return true;
  }
  function selector(el) {
    const parts = [];
    while (el && el !== document.documentElement) {
      if (el.id) { parts.unshift('#' + CSS.escape(el.id)); break; }
      let p = el.localName + [...el.classList].slice(0, 3).map(c => '.' + CSS.escape(c)).join('');
      const peers = el.parentElement ? [...el.parentElement.children].filter(c => c.localName === el.localName) : [];
      if (peers.length > 1) p += `:nth-of-type(${peers.indexOf(el) + 1})`;
      parts.unshift(p); el = el.parentElement;
    }
    return parts.join(' > ');
  }
  const box = r => ({ x: round(r.left + scrollX), y: round(r.top + scrollY), width: round(r.width), height: round(r.height) });
  function warn(category, el, message, data = {}) {
    warnings.push({ category, gate: true, message, selector: selector(el), classes: [...(el.classList || [])].join(' '), tag: el.localName, text: (el.value || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80), rect: box(rect(el)), ...data });
  }
  function skipFor(el, name) {
    for (let p = el; p && p !== document.documentElement; p = p.parentElement) {
      const v = p.getAttribute && p.getAttribute('data-audit-skip');
      if (!v) continue;
      for (const part of v.split(/\s*;\s*/)) {
        const [judgment, ...rest] = part.split(':');
        if (judgment.trim() !== name) continue;
        const reason = rest.join(':').trim();
        if (!reason) { warn('건너뛰기 이유 없음', p, `data-audit-skip="${v}" 에 이유가 없다`); return false; }
        if (!skipped.some(s => s.el === p && s.judgment === name)) skipped.push({ el: p, judgment: name, reason });
        return true;
      }
    }
    return false;
  }
  // 가로로 미는 상자 안인가: 표 감싸개이거나, 가로로 밀 수 있고(overflow-x auto·scroll) 세로로는 밀리지 않는 상자(내용 높이 ≤ 상자 높이).
  // overflow-x 만 적어도 계산값은 overflow-y 도 auto 라 값으로는 가를 수 없어 실제로 세로로 밀리는지를 본다.
  // 세로로 미는 서랍·대화상자 본문은 넘친 칸을 가리므로 빼지 않는다
  const scrollsX = el => {
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const s = style(p);
      if (p.matches('.cherrie-table-wrap')) return true;
      if (/(auto|scroll)/.test(s.overflowX) && p.scrollHeight <= p.clientHeight + 1) return true;
    }
    return false;
  };
  const disabled = el => el.matches(':disabled, [aria-disabled="true"]') || !!el.closest('fieldset:disabled, [aria-disabled="true"]');

  // 1. 칸 넘침
  (() => {
    const name = '칸 넘침'; count(name);
    const ctx = document.createElement('canvas').getContext('2d');
    const TEXT = 'input:not([type=checkbox], [type=radio], [type=range], [type=color], [type=file], [type=hidden], [type=submit], [type=button])';
    for (const input of document.querySelectorAll(TEXT)) {
      if (!visible(input) || skipFor(input, name) || scrollsX(input) && input.closest('.cherrie-table-wrap')) continue;
      const shown = input.value || input.placeholder || '';
      if (!shown.trim()) continue;
      const s = style(input);
      if (input.value && input.scrollWidth > input.clientWidth + 1) { warn(name, input, `입력 칸 값이 칸보다 길다(값 폭 ${input.scrollWidth}px > 칸 안쪽 ${input.clientWidth}px)`, { scrollWidth: input.scrollWidth, clientWidth: input.clientWidth }); continue; }
      // 값 글자 상자: 왼쪽 안쪽 여백에서 글자 폭만큼(가운데·오른쪽 정렬은 글자가 놓인 자리)
      ctx.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
      const r = rect(input), pl = parseFloat(s.paddingLeft) + parseFloat(s.borderLeftWidth), pr = parseFloat(s.paddingRight) + parseFloat(s.borderRightWidth);
      const inner = r.width - pl - pr, w = Math.min(ctx.measureText(shown).width, inner);
      const left = s.textAlign === 'center' ? r.left + pl + (inner - w) / 2 : /right|end/.test(s.textAlign) ? r.right - pr - w : r.left + pl;
      const text = { left, right: left + w, top: r.top, bottom: r.bottom };
      const host = input.parentElement;
      for (const b of host ? host.querySelectorAll(':scope > .cherrie-btn, :scope > button') : []) {
        if (b === input || !visible(b) || !['absolute', 'fixed'].includes(style(b).position)) continue;
        const br = rect(b);
        if (br.left < text.right - TOL && br.right > text.left + TOL && br.top < text.bottom && br.bottom > text.top) warn(name, input, `칸 안 단추(${b.getAttribute('aria-label') || b.className})가 값 글자 상자와 겹친다(글자 끝 x ${round(text.right)} > 단추 x ${round(br.left)})`, { textRight: round(text.right), buttonLeft: round(br.left) });
      }
    }
    const CONTROLS = '.cherrie-number-input, .cherrie-input-wrap, .cherrie-select-wrap, .cherrie-date-input__box, .cherrie-time-input__box, .cherrie-date-range-input__box, .cherrie-button-group, .cherrie-segmented, input.cherrie-input, select.cherrie-select';
    const vw = document.documentElement.clientWidth;
    for (const c of document.querySelectorAll(CONTROLS)) {
      if (!visible(c) || skipFor(c, name) || scrollsX(c)) continue;
      // 스스로 가로로 미는 띠(분할 선택이 쪽 여백 밖까지 밀린 것)는 화면 안이면 칸 밖으로 나가도 된다
      const selfScroll = /(auto|scroll)/.test(style(c).overflowX);
      if (c.parentElement && c.parentElement.closest(CONTROLS)) continue;
      const r = rect(c), p = c.parentElement, ps = style(p), pr = rect(p);
      const right = pr.right - parseFloat(ps.borderRightWidth) - parseFloat(ps.paddingRight);
      if (r.right > vw + TOL) warn(name, c, `조작 요소가 화면 밖으로 나간다(오른쪽 끝 x ${round(r.right)} > 화면 ${vw})`, { right: round(r.right), viewport: vw });
      else if (!selfScroll && /^(block|flex|grid|flow-root)$/.test(ps.display) && r.right > right + TOL) warn(name, c, `조작 요소가 놓인 칸 밖으로 나간다(오른쪽 끝 x ${round(r.right)} > 칸 안쪽 끝 ${round(right)})`, { right: round(r.right), slotRight: round(right) });
    }
  })();

  // 2. 누름 높이 — 600px 미만
  (() => {
    const name = '누름 높이'; count(name);
    if (!narrow) return;
    const TARGETS = '.cherrie-btn, input.cherrie-input, select.cherrie-select, .cherrie-choice-group > .cherrie-check, .cherrie-choice-group > .cherrie-radio, .cherrie-number-input__btn, .cherrie-calendar__day, .cherrie-tabs__tab';
    // 틀 안에 꽉 찬 칸(숫자 입력의 빼기·더하기, 분할 탭의 칸)은 틀이 누를 자리다(SegmentedControl 「틀 높이 44px」 규칙)
    const FRAME = { '.cherrie-number-input__btn': '.cherrie-number-input', '.cherrie-tabs--segmented .cherrie-tabs__tab': '.cherrie-tabs__list' };
    const hit = el => {
      let h = rect(el).height;
      for (const [sel, frame] of Object.entries(FRAME)) if (el.matches(sel) && el.closest(frame)) h = Math.max(h, rect(el.closest(frame)).height);
      for (const pseudo of ['::before', '::after']) {
        const s = style(el, pseudo);
        if (s.content === 'none' || s.content === 'normal' || !['absolute', 'fixed'].includes(s.position)) continue;
        const ph = parseFloat(s.height);
        if (Number.isFinite(ph)) h = Math.max(h, ph);
      }
      return h;
    };
    for (const el of document.querySelectorAll(TARGETS)) {
      if (!visible(el) || disabled(el) || skipFor(el, name)) continue;
      if (el.matches('.cherrie-calendar__day') && el.closest('td[data-outside]') && el.closest('.cherrie-calendar[data-months="2"]')) continue;
      const h = round(hit(el));
      if (h < TARGET - TOL) warn(name, el, `600px 미만 누를 자리 높이 ${h}px < 44`, { height: h });
    }
  })();

  // 3. 390px 수렴(미리보기) — 600px 미만, 표 행·목록 행
  (() => {
    const name = '390px 수렴'; count(name);
    if (!narrow || !previewMode) return;
    for (const r of document.querySelectorAll('.cherrie-table tbody tr, .cherrie-list__row')) {
      if (!visible(r) || skipFor(r, name) || r.matches('.cherrie-table__group, .cherrie-table__detail, .cherrie-table__empty, .cherrie-table__loading') || r.querySelector('th[scope="colgroup"]')) continue;
      const h = round(rect(r).height);
      if (h < TARGET - TOL) warn(name, r, `600px 미만 행 높이 ${h}px < 44`, { height: h });
    }
  })();

  for (const s of scrollers) { s.el.scrollTop = s.top; s.el.scrollLeft = s.left; }
  const byCategory = {};
  for (const w of warnings) byCategory[w.category] = (byCategory[w.category] || 0) + 1;
  return { mode: 'narrow', width: innerWidth, gates: NARROW_GATES, checked, byCategory, skipped: skipped.map(s => ({ judgment: s.judgment, reason: s.reason, selector: selector(s.el) })), warnings };
}

// ─────────────────────────────────────────────────────────────────────────────
// 줄바꿈 단위 검사(auditWrap). 모든 화면(부품 미리보기·샘플 쪽)의 밝음 세 폭에서 잰다. 둘 다 경고다.
// 「낱말 안 줄바꿈」: 인라인 코드(pre·코드 상자 밖 code), 표 칸(td·th), 시각(time) 안에서 줄이 바뀐 자리가 공백이 아니다
//   (「radius- / md」, 「JR- / 48452」), 또는 공백이어도 앞뒤가 모두 숫자 조각이다(「12 / 24」, 「10-17 / 09:12」).
//   글자마다 Range 상자를 재 줄 윗변이 바뀐 자리를 찾는다. 앞뒤 글자의 세로 차가 줄 높이의 절반을 넘으면 줄이 바뀐 것이다.
//   공백 없이 두 글 마디(요소 경계)가 갈린 자리는 보지 않는다(이름 아래 보조 줄, 이름 옆 배지).
//   줄 안 상자(코드 칩) 바로 뒤에 붙은 쉼표·조사가 칩과 갈려 줄 첫머리에 온 자리도 본다(「칩 뒤 갈림」).
//   글 문단 안에서는 붙임표 뒤가 숫자인 자리만 본다(「12- / 05(토)」, 「JR- / 48452」). 번호·날짜는 <time>이나 code 로 감싸 한 덩어리로 둔다.
// 「감긴 마지막 줄」(글): 글 문단(줄 안 요소만 담은 블록)이 두 줄 이상으로 감겨 마지막 줄이 한 어절(한글 4자 이하·라틴 6자 이하)만 남았다(「주세요.」, 「데스크」). 바로 앞 줄도 한 어절이면 옮길 어절이 없어 넘긴다.
//   상자 묶음의 감긴 마지막 줄(auditPage 19번)과 이름이 같다. 여기서는 글 줄을 본다.
//   가운뎃점·빗금·대시·쉼표 뒤와 여는 괄호 앞은 글의 줄바꿈 자리라 보지 않는다(코드 안은 본다). 줄 폭을 다 채운 inline-block 코드(줄보다 긴 코드)는 안에서 꺾는 것이 규칙이라 뺀다.
//   표 칸(td·th)은 「감긴 마지막 줄」에서 뺀다: 칸의 감김은 열 폭이 정한다(「열 폭 불균형」이 본다).
// 「줄 끝 가운뎃점」: 메타 줄(글쓴이 · 시각 · 조회 수처럼 짧은 항목을 「 · 」로 이은 줄)에서 「 · 」가 줄 끝에 매달렸다(「13:25 등록 · / 뒷자리 4508」).
//   메타 줄은 항목을 span 으로 감싸 cherrie-text--meta 를 단다(점은 항목 앞에 그리고 줄 첫머리 점을 숨긴다). 앞뒤가 빈칸인 글자 「·」만 본다(「값·옵션」은 글이다).
//   문장으로 된 글(마침표로 끝나는 문장이 든 덩어리)은 보지 않는다: 문장 속 「 · 」는 쉼표처럼 줄 끝에 와도 된다(가운뎃점은 줄 첫머리에 오지 않는 문장 부호다).
// 「빈 들여쓰기 줄」: 코드 상자(cherrie-code-block)의 한 줄이 감기면서 들여쓰기 빈칸만 든 줄이 생기고 첫 글자가 그 아래 줄 0열에서 시작한다.
//   칠한 조각 묶음(태그 전체)이나 줄 첫 조각을 줄 안 상자로 만들면 생긴다(code-block.css 는 줄 첫 조각이 아닌 낱조각만 덩어리로 둔다).
//   첫 낱말 하나가 줄 폭보다 긴 줄(빈칸 없는 긴 주소)은 들여쓰기 뒤에 둘 방법이 없어 넘긴다.
// 「링크 밑줄 빠짐」: 밑줄 있는 링크(a) 안 코드(code)가 줄 안 상자(inline-block)라 링크 밑줄을 받지 못하고 밑줄 없이 그려진다. 같은 줄의 링크 글자와 모양이 갈린다.
// 빼는 것: 화면 낭독기 글자(cherrie-sr-only), 미리보기 조작부(pv-control)·결과 칸(pv-out), pre·코드 상자 안(「빈 들여쓰기 줄」만 코드 상자를 본다), data-audit-skip="<판정>: <이유>".
//   inert 는 조작만 막고 화면에는 그려지므로 빼지 않는다(첫 화면 목업).
export const WRAP_WARNINGS = ['낱말 안 줄바꿈', '감긴 마지막 줄', '줄 끝 가운뎃점', '빈 들여쓰기 줄', '링크 밑줄 빠짐'];
export function auditWrap() {
  const warnings = [], checked = { words: 0, paragraphs: 0, dots: 0, codeLines: 0, linkCode: 0 };
  const style = el => getComputedStyle(el);
  const round = n => Math.round(n * 10) / 10;
  function selector(el) {
    const parts = [];
    while (el && el !== document.documentElement) {
      if (el.id) { parts.unshift('#' + CSS.escape(el.id)); break; }
      let p = el.localName + [...el.classList].slice(0, 3).map(c => '.' + CSS.escape(c)).join('');
      const peers = el.parentElement ? [...el.parentElement.children].filter(c => c.localName === el.localName) : [];
      if (peers.length > 1) p += `:nth-of-type(${peers.indexOf(el) + 1})`;
      parts.unshift(p); el = el.parentElement;
    }
    return parts.join(' > ');
  }
  function visible(el) {
    if (!el.isConnected || el.closest('.cherrie-sr-only, template, script, style, .pv-control, .pv-out, [hidden], details:not([open]) > :not(summary)')) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    for (let p = el; p; p = p.parentElement) { const s = style(p); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity <= .001) return false; }
    return true;
  }
  function skip(el, name) {
    for (let p = el; p && p !== document.documentElement; p = p.parentElement) {
      const v = p.getAttribute && p.getAttribute('data-audit-skip');
      if (v && v.split(/\s*;\s*/).some(part => part.split(':')[0].trim() === name && part.split(':').slice(1).join(':').trim())) return true;
    }
    return false;
  }
  const warn = (category, el, message, extra = {}) => { const r = el.getBoundingClientRect(); warnings.push({ category, selector: selector(el), rect: { x: round(r.left + scrollX), y: round(r.top + scrollY), width: round(r.width), height: round(r.height) }, message, ...extra }); };
  // 글자 하나하나의 상자(빈 상자는 뺀다). 줄은 윗변으로 가른다
  function chars(el) {
    const out = [], walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), range = document.createRange();
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (!n.parentElement || n.parentElement.closest('.cherrie-sr-only')) continue;
      const t = n.textContent;
      for (let i = 0; i < t.length; i++) {
        if (/[​­]/.test(t[i])) continue;
        range.setStart(n, i); range.setEnd(n, i + 1);
        const rs = [...range.getClientRects()].filter(r => r.width > 0 || /\s/.test(t[i]));
        if (rs.length) out.push({ ch: t[i], node: n, i, top: rs[0].top, bottom: rs[0].bottom, height: rs[0].height });
      }
    }
    return out;
  }
  const numeric = s => /^[\d:.,\-\/~%+()]+$/.test(s) && /\d/.test(s);
  // 1. 낱말 안 줄바꿈
  const words = 'code:not(pre code, .cherrie-code-block code, .cherrie-mermaid code), td, th, time';
  for (const el of document.querySelectorAll(words)) {
    if (!visible(el) || el.closest('pre') || skip(el, '낱말 안 줄바꿈')) continue;
    if (el.matches('td, th') && el.querySelector('td, th')) continue;
    // 줄 폭을 다 채운 코드(줄보다 긴 코드)는 안에서 꺾는 것이 규칙이다(prose·cherrie-code 의 inline-block, max-width: 100%)
    if (el.matches('code') && /inline-block/.test(style(el).display)) { const host = el.parentElement.closest(':not(a, strong, em, span, b, i, code)') || el.parentElement, hs = style(host); if (el.getBoundingClientRect().width >= host.getBoundingClientRect().width - parseFloat(hs.paddingLeft) - parseFloat(hs.paddingRight) - 2) continue; }
    const cs = chars(el);
    if (cs.length < 2) continue;
    checked.words++;
    for (let i = 1; i < cs.length; i++) {
      const a = cs[i - 1], b = cs[i];
      if (b.top - a.top < Math.min(a.height, b.height) / 2) continue;
      // 다른 글 마디 사이(이름과 그 아래 보조 줄처럼 블록이 갈린 자리, 요소 경계)는 줄바꿈 단위가 아니다. 한 글 마디 안에서 바뀐 줄만 본다
      if (a.node !== b.node && !/\s/.test(a.ch) && !/\s/.test(b.ch)) continue;
      // 줄이 바뀐 자리: a 는 앞 줄 끝, b 는 다음 줄 첫 글자. 앞 줄 끝 두 조각과 다음 줄 첫 조각을 본다(「12 /」 + 「24」)
      const before = cs.slice(0, i).map(c => c.ch).join('').trim().split(/\s+/), after = cs.slice(i).map(c => c.ch).join('').trim().split(/\s+/);
      const tail = before.at(-1) || '', head = after[0] || '';
      // 줄 끝 공백은 상자가 없어 빠질 수 있다: 같은 글 마디면 두 글자 사이 원문에 공백이 있는지 본다
      const spaced = /\s/.test(a.ch) || /\s/.test(b.ch) || a.node === b.node && /\s/.test(a.node.textContent.slice(a.i + 1, b.i));
      // 가운뎃점·빗금·대시·쉼표 뒤, 여는 괄호 앞은 글의 줄바꿈 자리다(「값· / 옵션이」)
      const punct = /[·\/—–,…]/.test(a.ch) || /[(（「『]/.test(b.ch);
      const left = /^[/~]$/.test(tail) ? before.at(-2) || '' : tail;
      let kind = '';
      // 낱말 가운데: 앞뒤가 같은 갈래의 글자(라틴·숫자 식별자끼리, 한글 음절끼리)다. 「)」 뒤 조사(「(row-h) / 를」), 「」」 뒤처럼 갈래가 바뀌는 자리는 글의 줄바꿈 자리다
      const latin = c => /[A-Za-z0-9_\-.:@#%]/.test(c), hangul = c => /[\uAC00-\uD7A3]/.test(c);
      const same = latin(a.ch) && latin(b.ch) || hangul(a.ch) && hangul(b.ch);
      if (!spaced && same && !(punct && !el.matches('code'))) kind = '낱말 가운데';
      else if (numeric(left.replace(/[/~]$/, '')) && numeric(head.replace(/^[/~]/, '') || head)) kind = '숫자 묶음 사이';
      if (!kind) continue;
      // 칸 안의 code·time 에서 꺾였으면 그 요소가 따로 알린다
      if (el.matches('td, th')) { const inner = el.querySelector('code, time'); if (inner && inner.textContent.includes(tail.slice(-3) + (spaced ? ' ' : '') + head.slice(0, 2))) continue; }
      warn('낱말 안 줄바꿈', el, `「${tail.slice(-16)} / ${head.slice(0, 16)}」 — ${kind}에서 줄이 바뀐다`, { tail, head, kind });
      break;
    }
  }
  // 1-2. 글 문단 안 번호·날짜: 붙임표로 이은 숫자 낱말(「12- / 05(토)」, 「JR- / 48452」)이 붙임표에서 갈렸다. 글 낱말의 붙임표는 보지 않는다
  const prose = 'p, li, dd, dt, figcaption, label, h1, h2, h3, h4, h5, h6, [class*="__desc"], [class*="__text"], [class*="__sub"], [class*="__meta"], [class*="__title"]';
  for (const el of document.querySelectorAll(prose)) {
    if (!visible(el) || el.closest('pre, code, svg, .cherrie-code-block, td, th, time') || skip(el, '낱말 안 줄바꿈')) continue;
    if ([...el.children].some(k => visible(k) && !/^inline|contents/.test(style(k).display))) continue;
    const cs = chars(el);
    for (let i = 1; i < cs.length; i++) {
      const a = cs[i - 1], b = cs[i];
      if (b.top - a.top < Math.min(a.height, b.height) / 2 || a.node !== b.node || a.ch !== '-' || !/\d/.test(b.ch)) continue;
      if (a.node.parentElement.closest(words)) continue; // 코드·시각은 1번이 본다
      const t = a.node.textContent, tail = (t.slice(0, a.i + 1).match(/\S+$/) || [''])[0], head = (t.slice(b.i).match(/^\S+/) || [''])[0];
      checked.words++;
      warn('낱말 안 줄바꿈', el, `「${tail.slice(-16)} / ${head.slice(0, 16)}」 — 번호·날짜 가운데에서 줄이 바뀐다`, { tail, head, kind: '번호·날짜 가운데' });
      break;
    }
  }
  // 1-3. 줄 안 상자 뒤 갈림: 줄 안 상자(인라인 코드 칩) 바로 뒤에 붙은 글자(쉼표·마침표·조사)가 칩과 갈려 다음 줄 첫머리로 떨어졌다(「surface / ,」, 「TopNav / 의」).
  //   브라우저는 줄 안 상자 앞뒤를 줄바꿈 자리로 본다. 칩과 붙은 글자를 한 덩어리(white-space: nowrap)로 묶는다.
  //   칩 없이 쉼표·마침표만 줄 첫머리로 떨어진 자리도 같이 본다. 칩이 「.」으로 시작하는 경우(「.cherrie-btn」)는 칩 글자라 넘긴다
  const punctBlocks = 'p, li, dd, dt, figcaption, td, th, [class*="__desc"], [class*="__text"], [class*="__note"], [class*="__sub"], [class*="__meta"]';
  // 칩은 인라인 코드(code)다. 키 표시(kbd)·배지 같은 다른 줄 안 상자는 이 판정에서 보지 않는다
  const boxOf = n => { for (let p = n.parentElement; p && p !== document.body; p = p.parentElement) { const d = style(p).display; if (/^inline-(block|flex|grid)$/.test(d)) return p.localName === 'code' ? p : null; if (!/^inline|contents/.test(d)) return null; } return null; };
  for (const el of document.querySelectorAll(punctBlocks)) {
    if (!visible(el) || el.closest('pre, code, svg, .cherrie-code-block') || skip(el, '낱말 안 줄바꿈')) continue;
    if ([...el.children].some(k => visible(k) && !/^inline|contents/.test(style(k).display))) continue;
    const cs = chars(el);
    for (let i = 1; i < cs.length; i++) {
      const a = cs[i - 1], b = cs[i];
      if (/\s/.test(a.ch) || /\s/.test(b.ch) || b.top - a.top < Math.min(a.height, b.height) / 2) continue;
      // 두 글자 사이 원문에 빈칸이 있으면(코드 안 빈칸 「.a .b」, 요소 사이 빈칸) 줄바꿈 자리다
      const gap = document.createRange(); gap.setStart(a.node, a.i + 1); gap.setEnd(b.node, b.i);
      if (/\s/.test(gap.toString())) continue;
      const boxA = boxOf(a.node), boxB = boxOf(b.node);
      if (boxB && boxB !== boxA) continue; // 다음 칩의 첫 글자(「.cherrie-btn」)
      const afterBox = boxA && boxA !== boxB; // 칩 끝 바로 뒤
      if (!afterBox && !(/[,.]/.test(b.ch) && a.node !== b.node)) continue;
      checked.words++;
      warn('낱말 안 줄바꿈', el, `「${a.ch} / ${b.ch}」 — ${afterBox ? '인라인 코드 칩 뒤에 붙은 글자가' : '쉼표·마침표가'} 줄 첫머리로 떨어진다`, { tail: a.ch, head: b.ch, kind: '칩 뒤 갈림' });
      break;
    }
  }
  // 2. 감긴 마지막 줄(글 문단)
  // 표 칸(td·th)은 열 폭이 정한다(「열 폭 불균형」이 본다). 여기서는 글 문단만 본다
  const blocks = 'p, li, dd, dt, figcaption, label, h1, h2, h3, h4, h5, h6, [class*="__desc"], [class*="__text"], [class*="__help"], [class*="__error"], [class*="__note"], [class*="__sub"], [class*="__meta"], [class*="__title"]';
  for (const el of document.querySelectorAll(blocks)) {
    if (!visible(el) || el.closest('pre, code, svg, .cherrie-code-block, td, th') || skip(el, '감긴 마지막 줄')) continue;
    const s = style(el);
    if (/^inline/.test(s.display) || s.whiteSpace === 'nowrap' || s.textOverflow === 'ellipsis' || +s.webkitLineClamp > 0) continue;
    // 줄 안 요소만 담은 글 덩어리
    if ([...el.children].some(k => visible(k) && !/^inline|contents/.test(style(k).display))) continue;
    if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
    if (el.querySelector('br')) continue; // 줄을 손으로 나눈 글(<br>)은 마지막 줄이 뜻대로다
    const lh = parseFloat(s.lineHeight) || parseFloat(s.fontSize) * 1.4;
    if (el.getBoundingClientRect().height < lh * 1.8) continue;
    checked.paragraphs++;
    const cs = chars(el).filter(c => !/\s/.test(c.ch));
    if (cs.length < 6) continue;
    const lastTop = cs.at(-1).top, h = cs.at(-1).height;
    const lines = new Set(cs.map(c => Math.round(c.top / (h / 2))));
    if (lines.size < 2) continue;
    let start = cs.length - 1;
    while (start > 0 && Math.abs(cs[start - 1].top - lastTop) < h / 2) start--;
    if (start === 0) continue;
    // 마지막 줄 글: 공백까지 넣어 다시 모은다
    const all = chars(el), firstLast = all.findIndex(c => !/\s/.test(c.ch) && Math.abs(c.top - lastTop) < h / 2);
    const lastLine = all.slice(firstLast).map(c => c.ch).join('').trim();
    if (/\s/.test(lastLine)) continue;
    // 바로 앞 줄도 한 어절이면(「이메일과 / 비밀번호」처럼 칸이 어절 하나 폭) 옮길 어절이 없다
    const prevLine = all.filter(c => Math.abs(c.top - all[firstLast - 1].top) < c.height / 2).map(c => c.ch).join('').trim();
    if (!/\s/.test(prevLine)) continue;
    const hangul = (lastLine.match(/[가-힣]/g) || []).length, latin = (lastLine.match(/[A-Za-z0-9]/g) || []).length;
    if (hangul > 4 || latin > 6 || hangul + latin === 0) continue;
    warn('감긴 마지막 줄', el, `마지막 줄에 「${lastLine}」 한 어절만 남는다(${lines.size}줄)`, { lastLine, lines: lines.size });
  }
  // 3. 줄 끝 가운뎃점(메타 줄)
  const blockOf = n => { let p = n.parentElement; while (p && p !== document.body && /^inline|contents/.test(style(p).display)) p = p.parentElement; return p; };
  const sentence = t => /[^\s\d.][.!?。](\s|$)/.test(t);
  const dotNodes = [], tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = tw.nextNode(); n; n = tw.nextNode()) if (/\s·\s/.test(n.textContent) && n.parentElement && !n.parentElement.closest('pre, .cherrie-code-block, svg')) dotNodes.push(n);
  const seenBlocks = new Set();
  for (const n of dotNodes) {
    const block = blockOf(n);
    if (!block || seenBlocks.has(block) || !visible(n.parentElement) || skip(n.parentElement, '줄 끝 가운뎃점')) continue;
    if (sentence(block.textContent.trim())) continue;
    seenBlocks.add(block);
    checked.dots++;
    const cs = chars(block).filter(c => !/\s/.test(c.ch));
    for (let i = 0; i < cs.length - 1; i++) {
      const a = cs[i], b = cs[i + 1], t = a.node.textContent;
      if (a.ch !== '·' || !/\s/.test(t[a.i - 1] || '') || !/\s/.test(t[a.i + 1] || '')) continue;
      if (b.top - a.top < Math.min(a.height, b.height) / 2 || blockOf(b.node) !== block) continue;
      const before = t.slice(0, a.i).trim().split(/\s·\s/).at(-1), after = b.node.textContent.slice(b.i).trim().split(/\s·\s/)[0];
      warn('줄 끝 가운뎃점', block, `「${before.slice(-16)} · / ${after.slice(0, 16)}」 — 줄 끝에 「·」가 매달린다. 항목을 span 으로 감싸 cherrie-text--meta 를 단다`, { before, after });
      break;
    }
  }
  // 4. 빈 들여쓰기 줄(코드 상자)
  for (const line of document.querySelectorAll('.cherrie-code-block__line')) {
    if (!visible(line) || skip(line, '빈 들여쓰기 줄')) continue;
    const cs = chars(line);
    const first = cs[0], firstInk = cs.find(c => !/\s/.test(c.ch));
    if (!first || !firstInk || first === firstInk) continue;
    checked.codeLines++;
    if (firstInk.top - first.top < Math.min(first.height, firstInk.height) / 2) continue;
    // 첫 낱말 하나가 줄 폭보다 길면(빈칸 없는 긴 주소) 들여쓰기 뒤에 둘 수 없다. 브라우저 줄바꿈의 한계라 넘긴다
    const t = firstInk.node.textContent, end = t.slice(firstInk.i).search(/\s/), r = document.createRange();
    r.setStart(firstInk.node, firstInk.i); r.setEnd(firstInk.node, end < 0 ? t.length : firstInk.i + end);
    const rects = [...r.getClientRects()], ls = style(line);
    if (rects.length > 1 || rects[0] && rects[0].width >= line.getBoundingClientRect().width - parseFloat(ls.paddingLeft) - parseFloat(ls.paddingRight) - 2) continue;
    warn('빈 들여쓰기 줄', line, `「${line.textContent.trim().slice(0, 24)}」 — 들여쓰기 빈칸만 든 줄이 생기고 글이 그 아래 줄 0열에서 시작한다`);
  }
  // 5. 링크 밑줄 빠짐
  for (const code of document.querySelectorAll('a code')) {
    const a = code.closest('a');
    if (!visible(code) || skip(code, '링크 밑줄 빠짐') || !/underline/.test(style(a).textDecorationLine)) continue;
    let inBox = false;
    for (let p = code; p && p !== a; p = p.parentElement) if (/^inline-(block|flex|grid)$|^(block|flex|grid)$/.test(style(p).display) && !/underline/.test(style(p).textDecorationLine)) { inBox = true; break; }
    checked.linkCode++;
    if (!inBox) continue;
    warn('링크 밑줄 빠짐', code, `링크 안 코드 「${code.textContent.slice(0, 24)}」에 밑줄이 없다 — 줄 안 상자는 링크 밑줄을 받지 못한다(text-decoration: inherit)`);
  }
  return { mode: 'wrap', width: innerWidth, checked, warnings };
}

// ─────────────────────────────────────────────────────────────────────────────
// 틀 검사(auditFrame). 쌓임 설계(docs/layout.md 「쌓임 설계」)의 캡처 판정 넷을 화면 안에서 잰다. 다섯째 「날 z-index」는 CSS 파일을 읽는 auditZIndex(Node)가 맡는다.
// 지금은 모두 경고다. 어느 옮기기 단계에서 관문으로 올리는지는 tools/capture/README.md 「틀 검사」 표에 적었다.
// - 영역 겹침: 한 틀의 보이는 영역 상자끼리 겹친다. 새 틀(cherrie-frame)과 옛 틀(AppShell 의 사이드·막대·본문·상세, 왼쪽 탐색 틀의 탐색 칸과 쪽)을 본다.
//   뜬 영역(over 로 겹친 옆 칸 · 열린 서랍)과, 창이 스크롤하는 틀에서 위에 붙는 머리는 뺀다. 새 틀은 영역 안 요소가 옆 영역 상자로 넘어 들어간 것도 잡는다
//   (옛 읽는 쪽의 「옆 칸 겹침」은 auditPage 가 따로 본다).
// - 접기 일치: 「메뉴 단추 보임」 = 「탐색 칸 숨음」. 새 틀은 탐색 칸이 틀 폭 768(data-fold-at="lg" 면 1024) 이상에서만 칸으로 보여야 한다.
//   옛 틀은 AppShell 메뉴 단추 ⇔ 사이드, TopNav 메뉴 단추 ⇔ 링크 줄, 왼쪽 탐색 틀의 탐색 칸이 숨으면 막대 메뉴 단추가 보이는지 본다.
// - 뜬 면이 맨 위: 열린 대화상자 · popover · 토스트 자리 · 말풍선의 가운데 점에서 맨 위 요소가 어떤 뜬 면 안에도 없다(흐름 안 견본 · 감춘 말풍선 · inert 안은 뺀다).
// - 선 맞춤: 새 틀의 머리와 본문이 같은 폭 선(cherrie-lines, 같은 data-max·--cherrie-lines-max)을 쓰고 가로 범위가 같으면(또는 머리가 data-track) 본문 줄의 왼쪽·오른쪽 끝이 1px 안에서 같다.
//   옛 틀은 TopNav(--full 아님) 안쪽 줄과 쪽 폭 Container(변형 없음) 안쪽 줄의 왼쪽 끝을 견준다.
export const FRAME_WARNINGS = ['영역 겹침', '접기 일치', '뜬 면이 맨 위', '선 맞춤'];
export function auditFrame(options = {}) {
  const FOLD = { md: 768, lg: 1024 };
  const warnings = [];
  const checked = { frames: 0, oldFrames: 0, floats: 0, lines: 0 };
  const name = el => {
    if (!el) return '';
    const cls = [...el.classList].slice(0, 2).join('.');
    return el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (cls ? '.' + cls : '') + (el.dataset.region ? `[data-region=${el.dataset.region}]` : '');
  };
  const warn = (category, el, message, detail) => warnings.push({ category, element: name(el), message, ...(detail ? { detail } : {}) });
  const visible = el => {
    if (!el || !el.isConnected) return false;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const box = el => { const r = el.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; };
  const cross = (a, b, slack = 1) => Math.min(a.r, b.r) - Math.max(a.l, b.l) > slack && Math.min(a.b, b.b) - Math.max(a.t, b.t) > slack;
  const round = b => [Math.round(b.l), Math.round(b.t), Math.round(b.r), Math.round(b.b)];
  const floating = el => el.matches(':popover-open, dialog[open]') || ['fixed'].includes(getComputedStyle(el).position) || (Number(getComputedStyle(el).zIndex) || 0) >= 30;
  const scrollers = [document.scrollingElement || document.documentElement, ...document.querySelectorAll('.cherrie-app-shell__main, .cherrie-frame[data-scroll="regions"] > [data-region]')].map(el => ({ el, top: el.scrollTop, left: el.scrollLeft }));
  for (const s of scrollers) { s.el.scrollTop = 0; s.el.scrollLeft = 0; }
  try {
    // ── 새 틀 ──
    for (const frame of document.querySelectorAll('.cherrie-frame')) {
      if (!visible(frame)) continue;
      checked.frames++;
      const regions = [...frame.children].filter(c => c.hasAttribute('data-region'));
      const shown = regions.filter(r => visible(r) && !floating(r));
      const pageScroll = frame.getAttribute('data-scroll') === 'page';
      // 창이 스크롤하는 틀의 머리는 위에 붙어(sticky) 본문 위로 지나간다. 아래 줄은 붙지 않으므로 견준다
      const stuck = r => pageScroll && r.dataset.region === 'head';
      // 영역 겹침: 영역 상자
      for (let i = 0; i < shown.length; i++) for (let j = i + 1; j < shown.length; j++) {
        const a = shown[i], b = shown[j];
        if (stuck(a) || stuck(b)) continue;
        if (cross(box(a), box(b))) warn('영역 겹침', frame, `「${a.dataset.region}」 영역과 「${b.dataset.region}」 영역 상자가 겹친다`, { a: round(box(a)), b: round(box(b)) });
      }
      // 영역 겹침: 영역 안 요소가 옆 영역으로 넘어감(넘침을 자르지 않는 영역만). 상자가 0 으로 접힌 영역(줄 높이 0)도 본다 —
      // WebKit 16.4 에서 내려온 목차 칸이 높이 0 이 되어 목차가 본문 위에 그려졌는데 영역 상자끼리는 겹치지 않았다
      const displayed = regions.filter(r => r.isConnected && getComputedStyle(r).display !== 'none' && !floating(r));
      for (const region of displayed) {
        const cs = getComputedStyle(region);
        if (cs.overflowX !== 'visible' && cs.overflowY !== 'visible') continue;
        const others = shown.filter(o => o !== region && !stuck(o)).map(o => ({ o, b: box(o) }));
        if (!others.length) continue;
        let seen = 0;
        for (const el of region.querySelectorAll('*')) {
          if (++seen > 4000) break;
          if (el.closest(':popover-open, dialog[open], [popover]:not(:popover-open), [hidden]')) continue;
          if (el.closest('.cherrie-frame') !== frame && el.closest('.cherrie-frame') !== null && !frame.contains(el.closest('.cherrie-frame'))) continue;
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height) continue;
          const b = { l: r.left, t: r.top, r: r.right, b: r.bottom };
          const hit = others.find(o => cross(b, o.b, 2));
          if (hit && getComputedStyle(el).visibility !== 'hidden') { warn('영역 겹침', el, `「${region.dataset.region}」 영역의 요소가 「${hit.o.dataset.region}」 영역으로 넘어 들어간다`, { element: round(b), region: round(hit.b) }); break; }
        }
      }
      // 접기 일치
      const nav = regions.find(r => r.dataset.region === 'nav');
      const openers = [...frame.querySelectorAll('[data-frame-open]')].filter(b => b.closest('.cherrie-frame') === frame);
      const openerShown = openers.some(visible);
      if (nav && nav.hasAttribute('popover')) {
        const navInline = visible(nav) && !nav.matches(':popover-open');
        const at = FOLD[nav.getAttribute('data-fold-at') === 'lg' ? 'lg' : 'md'];
        const width = frame.getBoundingClientRect().width;
        if (navInline === openerShown) warn('접기 일치', frame, navInline ? '탐색 칸과 메뉴 단추가 함께 보인다' : '탐색 칸이 숨었는데 여는 메뉴 단추가 없다', { width: Math.round(width) });
        else if (navInline !== (width >= at - 0.5)) warn('접기 일치', frame, `탐색 칸이 틀 폭 ${Math.round(width)}px 에서 ${navInline ? '보인다' : '숨었다'} — 접는 폭은 ${at}px 이다`, { width: Math.round(width), at });
      } else if (openerShown) warn('접기 일치', frame, '여닫을 탐색 서랍(popover 탐색 칸)이 없는데 메뉴 단추가 보인다');
    }
    // ── 옛 틀 ──
    const oldRegions = [
      ['.cherrie-app-shell__grid', ['.cherrie-app-shell__side', '.cherrie-app-shell__top', '.cherrie-app-shell__main', '.cherrie-app-shell__detail']],
      ['.cherrie-page-shell', ['.cherrie-page-shell__nav', '.cherrie-page']],
    ];
    for (const [rootSel, parts] of oldRegions) for (const rootEl of document.querySelectorAll(rootSel)) {
      if (!visible(rootEl)) continue;
      checked.oldFrames++;
      const shown = parts.flatMap(p => [...rootEl.children].filter(c => c.matches(p))).filter(el => visible(el) && !floating(el));
      for (let i = 0; i < shown.length; i++) for (let j = i + 1; j < shown.length; j++)
        if (cross(box(shown[i]), box(shown[j]))) warn('영역 겹침', rootEl, `「${name(shown[i])}」와 「${name(shown[j])}」 상자가 겹친다`, { a: round(box(shown[i])), b: round(box(shown[j])) });
    }
    for (const shell of document.querySelectorAll('.cherrie-app-shell')) {
      const menu = shell.querySelector('.cherrie-app-shell__menu'), side = shell.querySelector('.cherrie-app-shell__side');
      if (!menu || !side || !visible(shell)) continue;
      // 메뉴 단추 대신 아래 탭 막대(MobileNav)를 둔 틀은 탭 막대가 보이면 탐색 입구가 있다
      const tabs = [...document.querySelectorAll('.cherrie-mobile-nav')].some(visible);
      if (visible(side) && visible(menu)) warn('접기 일치', shell, 'AppShell 사이드와 메뉴 단추가 함께 보인다');
      else if (!visible(side) && !visible(menu) && !tabs) warn('접기 일치', shell, 'AppShell 사이드가 숨었는데 메뉴 단추도 아래 탭 막대도 없다');
    }
    for (const bar of document.querySelectorAll('.cherrie-top-nav')) {
      const toggle = bar.querySelector('.cherrie-top-nav__toggle'), links = bar.querySelector('.cherrie-top-nav__links');
      if (!toggle || !links || !links.children.length || !visible(bar)) continue;
      if (visible(toggle) === visible(links)) warn('접기 일치', bar, visible(links) ? 'TopNav 링크 줄과 메뉴 단추가 함께 보인다' : 'TopNav 링크 줄이 숨었는데 메뉴 단추가 없다');
    }
    for (const shell of document.querySelectorAll('.cherrie-page-shell')) {
      const nav = [...shell.children].find(c => c.matches('.cherrie-page-shell__nav'));
      if (!nav || !visible(shell) || visible(nav)) continue;
      const toggles = [...document.querySelectorAll('.cherrie-top-nav__toggle')];
      if (!toggles.some(visible) && ![...document.querySelectorAll('.cherrie-mobile-nav')].some(visible)) warn('접기 일치', shell, '왼쪽 탐색 칸이 숨었는데 막대 메뉴 단추가 없다', { width: innerWidth });
    }
    // ── 뜬 면이 맨 위 ──
    // 뜬 면: 최상위 층(열린 dialog · popover)과, 아직 최상위 층으로 옮기지 않은 토스트 자리(cherrie-toast-region) · 말풍선(cherrie-tooltip).
    // 미리보기처럼 흐름 안에 놓은 견본(position static)과 감춘 말풍선(opacity 0), inert 안(눌러지지 않는 견본)은 뺀다
    const floats = [...document.querySelectorAll('dialog[open], :popover-open, .cherrie-toast-region, .cherrie-tooltip')].filter(el => {
      if (!visible(el) || el.closest('[inert]')) return false;
      if (el.matches('dialog[open], :popover-open')) return true;
      const cs = getComputedStyle(el);
      return ['fixed', 'absolute'].includes(cs.position) && cs.opacity !== '0' && !el.matches('[data-state="closing"]');
    });
    if (floats.length) {
      const style = document.createElement('style');
      style.textContent = '*, *::before, *::after { pointer-events: auto !important; }';
      document.head.appendChild(style);
      try {
        const surfaces = 'dialog[open], :popover-open, .cherrie-toast-region, .cherrie-tooltip';
        for (const f of floats) {
          const r = f.getBoundingClientRect();
          const x = r.left + r.width / 2, y = r.top + r.height / 2;
          if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) continue;
          checked.floats++;
          const top = document.elementFromPoint(x, y);
          if (!top || !top.closest(surfaces)) warn('뜬 면이 맨 위', f, `열린 뜬 면 가운데 점의 맨 위 요소가 뜬 면 밖이다(${name(top)})`, { at: [Math.round(x), Math.round(y)] });
        }
      } finally { style.remove(); }
    }
    // ── 선 맞춤 ──
    const probe = lines => {
      const p = document.createElement('div');
      p.style.cssText = 'grid-column: content; block-size: 0; margin: 0; padding: 0; border: 0;';
      lines.appendChild(p);
      const b = box(p);
      p.remove();
      return b;
    };
    for (const frame of document.querySelectorAll('.cherrie-frame')) {
      if (!visible(frame)) continue;
      const regions = [...frame.children].filter(c => c.hasAttribute('data-region') && visible(c) && !floating(c));
      const head = regions.find(r => r.dataset.region === 'head'), main = regions.find(r => r.dataset.region === 'main');
      if (!head || !main) continue;
      const hl = [...head.children].find(c => c.matches('.cherrie-lines')), ml = [...main.children].find(c => c.matches('.cherrie-lines'));
      // 같은 최대 폭(data-max 든 style 의 --cherrie-lines-max 든 계산값)일 때만 견준다. 가입 폼처럼 본문 줄을 일부러 좁힌 틀은 뺀다
      const maxOf = el => (el.getAttribute('data-max') || '') + '|' + getComputedStyle(el).getPropertyValue('--cherrie-lines-max').trim();
      if (!hl || !ml || maxOf(hl) !== maxOf(ml)) continue;
      const hb = box(head), mb = box(main);
      const sameSpan = Math.abs(hb.l - mb.l) <= 1 && Math.abs(hb.r - mb.r) <= 1;
      if (!sameSpan && !head.hasAttribute('data-track')) continue;
      checked.lines++;
      const a = probe(hl), b = probe(ml);
      const dl = Math.round(a.l - b.l), dr = Math.round(a.r - b.r);
      if (Math.abs(a.l - b.l) > 1 || Math.abs(a.r - b.r) > 1) warn('선 맞춤', frame, `머리와 본문의 본문 줄 끝이 어긋난다(왼쪽 ${dl}px, 오른쪽 ${dr}px)`, { head: [Math.round(a.l), Math.round(a.r)], main: [Math.round(b.l), Math.round(b.r)] });
    }
    for (const bar of document.querySelectorAll('.cherrie-top-nav:not(.cherrie-top-nav--full)')) {
      const inner = bar.querySelector('.cherrie-top-nav__inner');
      if (!inner || !visible(bar)) continue;
      // 견줄 쪽 틀은 변형 없는 Container 다. 쪽(cherrie-page)은 띠 · 가운데 좁은 폼처럼 일부러 다른 줄을 쓰는 일이 많아 보지 않는다
      const page = [...document.querySelectorAll('.cherrie-container')].find(el => !/\bcherrie-container--/.test(el.className) && visible(el) && !bar.contains(el) && !el.closest('.cherrie-page-shell, .cherrie-app-shell, .cherrie-frame, dialog, [popover]') && Math.abs(el.getBoundingClientRect().width - bar.getBoundingClientRect().width) <= 1);
      if (!page) continue;
      checked.lines++;
      const pad = (el, side) => parseFloat(getComputedStyle(el)['padding' + side]) || 0;
      const barLeft = inner.getBoundingClientRect().left + pad(inner, 'Left');
      const pageLeft = page.getBoundingClientRect().left + pad(page, 'Left');
      if (Math.abs(barLeft - pageLeft) > 1) warn('선 맞춤', bar, `TopNav 안쪽 줄(${Math.round(barLeft)})과 쪽 본문 줄(${Math.round(pageLeft)})의 왼쪽 끝이 다르다`);
    }
  } finally {
    for (const s of scrollers) { s.el.scrollTop = s.top; s.el.scrollLeft = s.left; }
  }
  const byCategory = {};
  for (const w of warnings) byCategory[w.category] = (byCategory[w.category] || 0) + 1;
  return { mode: 'frame', width: innerWidth, checked, warnings, byCategory, gates: [] };
}
