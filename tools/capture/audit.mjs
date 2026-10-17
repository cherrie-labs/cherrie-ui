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
      if (!p.matches('[data-ui],[role="combobox"],[role="spinbutton"],[role="checkbox"],[role="switch"]')) continue;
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
  const width = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
  const height = document.body.getBoundingClientRect().height;
  return {
    overflow: width > innerWidth ? { scrollWidth: width, viewportWidth: innerWidth } : null,
    blank: height < 40 || visibleCharacters === 0 ? { bodyHeight: height, visibleCharacters } : null,
    icons: [...document.querySelectorAll('i[data-icon]')].map(el => ({ selector: selector(el), icon: el.dataset.icon })),
    contrast: failures, checkedText, visibleCharacters, bodyHeight: height, unsupported,
  };
}
