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

// Layout is deliberately separate from the contrast gate: it is advisory unless
// the caller opts into --layout-strict. No DOM/style mutations are made here.
export function auditLayout(options = {}) {
  const heights = options.controlHeights || [32, 40, 48];
  const spacing = options.spacing || [0, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64];
  const heightOnly = options.heightOnly === true;
  const warnings = [], checked = { controls: 0, rows: 0, alignment: 0, spacingElements: 0, repeatedGroups: 0 };
  const skipped = { previewElements: 0, hiddenElements: 0, multilineRepeated: 0 };
  const round = n => +n.toFixed(3);
  const styleCache = new Map(), rectCache = new Map();
  const style = el => { if (!styleCache.has(el)) styleCache.set(el, getComputedStyle(el)); return styleCache.get(el); };
  const rect = el => { if (!rectCache.has(el)) rectCache.set(el, el.getBoundingClientRect()); return rectCache.get(el); };
  const ui = el => [...el.classList].some(c => c.startsWith('ui-') && c !== 'ui-root');
  const preview = el => [...el.classList].some(c => c.startsWith('pv-'));
  function inComponent(el) {
    // A ui-* component starts a fresh scope inside a pv-* demonstration wrapper.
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
  const controlsSelector = '.ui-btn,input.ui-input,select.ui-select,.ui-combobox__control,.ui-multi-select__control,.ui-tag-input__control,.ui-number-input,.ui-date-input__box,.ui-time-input__box,.ui-datetime-input__box,.ui-date-range-input__box,.ui-segmented,.ui-toggle-button,.ui-pagination__page';
  let controls = [...document.querySelectorAll(controlsSelector)].filter(visible);
  // Date/time wrappers and their ui-input have the same outer rectangle. Measure
  // the wrapper once, and do not mistake internal controls for peer fields.
  controls = controls.filter(el => !controls.some(p => p !== el && p.contains(el) && !p.matches('.ui-segmented')));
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
      if (!node.textContent.trim() || node.parentElement.closest('svg,script,style,.ui-sr-only')) continue;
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
  const atomic = 'svg,.ui-icon,.ui-avatar,.ui-badge,.ui-spinner,.ui-status-dot,.ui-badge__dot,.ui-check__box,.ui-radio__dot,.ui-switch__track,kbd,.ui-kbd';
  const firstLine = '.ui-alert,.ui-toast,.ui-check,.ui-radio,.ui-field__error,.ui-banner';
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
      if (el.querySelector(atomic) || el.matches('.ui-list__actions')) return { ...describe(el), center: round(r.top+r.height/2), method: 'element-group-box' };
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
    const inline = s.display === 'inline' && (parent.querySelector(atomic) || parent.matches('.ui-breadcrumb__item,.ui-status'));
    if (!first && !(row && s.alignItems === 'center') && !inline) continue;
    const parts = [];
    for (const node of parent.childNodes) {
      if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
        const range = document.createRange(); range.selectNodeContents(node);
        const r = [...range.getClientRects()].find(r => r.width > .5 && r.height > .5);
        if (r) parts.push({ selector: selector(parent) + '::text', classes: parent.className.baseVal ?? parent.className, text: node.textContent.trim().slice(0,60), rect: box(r), center: round(r.top+r.height/2), method: 'Range-first-line' });
      } else if (node.nodeType === Node.ELEMENT_NODE && visible(node) && !preview(node)) {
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
      if (![...el.classList].some(c=>c.startsWith('ui-') && repeatedPattern.test(c)) && !el.matches('tr')) continue;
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
