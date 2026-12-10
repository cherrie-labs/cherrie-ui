// 코어 없는 부품(대응표 "static": true)의 부위별 견주기에서, 미리보기 요소를 부품 식으로 거꾸로 푸는 분석(브라우저·렌더 없이 도는 부분).
// 대응표가 미리보기를 설명하지 못하면 여기서 문제로 센다(test-static.mjs 가 부르고, 양성 대조도 이 함수에 깨뜨린 대응표를 넣는다).
//   - 소유: 대응표 클래스의 줄기(cherrie-btn, cherrie-table …)가 그 부품의 것이다. 미리보기 요소의 클래스 가운데 줄기가 부품의 것인데
//     그 부품의 부위·변형·표시 클래스로 설명되지 않는 것이 있으면 문제다(className 으로 흘려보내지 않는다).
//   - 태그: 요소의 태그가 부위의 (변형이 정한) 태그와 다르면 as 로 따로 센다(asUse). 시험이 목록으로 고정한다.
//   - 기본 prop: 빼먹으면 렌더 견주기에서 다르게 나온다(지우지 않는다). 대부분의 요소가 같이 다는 속성이 대응표 기본 prop 에 없으면 문제다.
import { TAG_BOUND, VOID_TAGS } from '../../scripts/gen/attrs.mjs';

export const stemOf = c => c.split(/__|--/)[0];
const IGNORED_ATTRS = ['class', 'style', 'checked', 'value', 'data-example'];
/** 값이 요소마다 다른 속성(일관성 검사에서 뺀다) */
const VARYING_ATTRS = /^(id|href|target|rel|name|for|placeholder|src|alt|title|aria-label|aria-labelledby|aria-describedby|aria-controls|aria-valuenow|aria-owns|aria-current|aria-expanded|aria-pressed|aria-selected|aria-sort|aria-live|aria-busy|aria-disabled|aria-invalid|aria-checked|data-.*|disabled|readonly|required|hidden|rows|maxlength|autocomplete|inputmode|min|max|step|tabindex|lang)$/;

/** 부위의 클래스: 기본 + 변형 값 */
export function partClasses(part) {
  const base = (part.class || '').split(/\s+/).filter(Boolean);
  const variantMaps = Object.entries(part.variants || {});
  return { base, variantMaps, all: new Set([...base, ...variantMaps.flatMap(([, m]) => Object.values(m)), ...(part.markers || [])]) };
}

/** 줄기 → 부품 이름 */
export function stemOwners(maps) {
  const owners = new Map();
  for (const map of maps) for (const part of Object.values(map.parts)) for (const c of partClasses(part).all) owners.set(stemOf(c), map.component);
  return owners;
}

/** 변형 값에서 정해지는 태그와 속성(첫 규칙) */
function variantTag(part, props) {
  for (const [prop, vals] of Object.entries(part.variantTags || {})) {
    for (const [val, spec] of Object.entries(vals)) {
      if (val === 'true' ? props[prop] === true : props[prop] === val) return spec;
    }
  }
  return null;
}

/** 생성 부품이 이 요소에 붙이는 기본 prop(생성 규칙과 같다) */
export function appliedDefaults(part, tag, attrs, props, viaVariant) {
  const out = {};
  if (tag === 'button') out.type = 'button';
  for (const [k, v] of Object.entries(part.props || {})) if (!TAG_BOUND.includes(k) || tag === (part.tag || 'div')) out[k] = String(v);
  if (!props.as && viaVariant) Object.assign(out, viaVariant.props || {});
  for (const [k, ps] of Object.entries(part.propsWhen || {})) {
    const key = k.replace(/^!/, '');
    if (tag === (part.tag || 'div') && (k.startsWith('!') ? attrs[key] === undefined : attrs[key] !== undefined)) Object.assign(out, ps);
  }
  return out;
}

const BOOLEAN_ATTRS = new Set(['disabled', 'hidden', 'open', 'required', 'readonly', 'selected', 'multiple', 'autofocus', 'inert', 'novalidate', 'reversed']);

/**
 * 미리보기 요소 하나를 부위 하나로 거꾸로 푼다. 맞는 부위가 아니면 null.
 * @returns {null | { node: any, covered: Set<string>, asTag: string | null }}
 */
export function derive(map, key, part, el) {
  const { base, variantMaps, all } = partClasses(part);
  const variantClasses = new Set(variantMaps.flatMap(([, m]) => Object.values(m)));
  if (base.length) { if (!base.every(b => el.cls.includes(b))) return null; }
  else if (!variantClasses.size || !el.cls.some(k => variantClasses.has(k))) return null;
  const covered = new Set(base);
  const props = {};
  const left = el.cls.filter(k => !base.includes(k));
  for (const [prop, m] of variantMaps) {
    const hit = Object.entries(m).find(([, cls]) => left.includes(cls));
    if (hit) { props[prop] = hit[0] === 'true' ? true : hit[0]; covered.add(hit[1]); left.splice(left.indexOf(hit[1]), 1); }
  }
  for (const c of left) if (all.has(c)) covered.add(c); // 표시 클래스
  if (part.asIcon) return { node: null, covered, asTag: null }; // 부위 자신이 아이콘: 구조 견주기(DEEP)가 본다
  const vt = variantTag(part, props);
  const effTag = (vt && vt.tag) || part.tag || 'div';
  const asTag = el.tag !== effTag ? el.tag : null;
  if (asTag) props.as = asTag;
  // 남은 클래스는 다른 부품·도우미 클래스이므로 className 으로 넘긴다(같은 부품 줄기의 것은 호출한 쪽이 문제로 센다)
  const extra = left.filter(c => !all.has(c));
  if (extra.length) props.class = extra.join(' ');
  const defaults = appliedDefaults(part, el.tag, el.attrs, props, vt);
  for (const [k, v] of Object.entries(el.attrs)) {
    if (IGNORED_ATTRS.includes(k)) continue;
    if (defaults[k] === v) continue;
    props[k] = BOOLEAN_ATTRS.has(k) && v === '' ? true : v;
  }
  const path = part.main ? map.component : `${map.component}.${part.name}`;
  return { node: { path, props, children: VOID_TAGS.includes(el.tag) ? [] : ['x'] }, covered, asTag };
}

/**
 * @param {any[]} maps static 대응표
 * @param {Record<string, { all: Array<{ tag: string, cls: string[], attrs: Record<string, string>, sig: any }> }>} descs 미리보기 이름 → 요소들
 */
export function analyze(maps, descs) {
  const owners = stemOwners(maps);
  const byName = Object.fromEntries(maps.map(m => [m.component, m]));
  const problems = new Set();
  /** @type {Array<{ id: string, comp: string, node: any, expected: any, from: string }>} */
  const cases = [];
  const seen = new Set();
  const asUse = new Map();
  const exercised = new Map();
  // 일관성: 부위별로 요소가 같이 다는 속성
  const attrStats = new Map();
  for (const map of maps) for (const key of Object.keys(map.parts)) exercised.set(`${map.component}/${key}`, 0);
  for (const [pv, d] of Object.entries(descs)) {
    for (const el of d.all) {
      // 이 요소의 클래스 중 줄기가 어느 부품의 것인지
      const owned = new Map();
      for (const c of el.cls) { const o = owners.get(stemOf(c)); if (o) { if (!owned.has(o)) owned.set(o, []); owned.get(o).push(c); } }
      for (const [comp, classes] of owned) {
        const map = byName[comp];
        const hits = [];
        for (const [key, part] of Object.entries(map.parts)) { const r = derive(map, key, part, el); if (r) hits.push({ key, part, r }); }
        // 태그가 맞는 부위가 있으면 as 가 필요한 부위는 버린다(<th class="cherrie-table__primary"> 는 Primary 가 아니라 HeaderCell)
        // 클래스를 가장 많이 설명하는 부위를 고르고, 같으면 태그가 맞는 쪽을 고른다
        const score = h => h.r.covered.size * 2 + (h.r.asTag ? 0 : 1);
        const best = Math.max(0, ...hits.map(score));
        const use = hits.filter(h => score(h) === best);
        const covered = new Set(use.flatMap(h => [...h.r.covered]));
        for (const c of classes) if (!covered.has(c)) problems.add(`${comp}: 미리보기(${pv})의 .${c} 를 설명하는 부위·변형이 대응표에 없다(<${el.tag} class="${el.cls.join(' ')}">)`);
        for (const h of use) {
          exercised.set(`${comp}/${h.key}`, exercised.get(`${comp}/${h.key}`) + 1);
          if (!h.r.node) continue;
          if (h.r.asTag) asUse.set(`${h.r.node.path} as ${h.r.asTag}`, (asUse.get(`${h.r.node.path} as ${h.r.asTag}`) || 0) + 1);
          const id = h.r.node.path;
          const k = id + JSON.stringify(el.sig);
          const sk = `${id}|${el.tag}|${el.cls.join('.')}`;
          // 일관성 통계: 요소의 모든 속성(기본 prop 으로 이미 설명되는 것 포함)
          const st = attrStats.get(id) || { n: 0, attrs: new Map() };
          st.n++;
          for (const [a, v] of Object.entries(el.attrs)) { if (IGNORED_ATTRS.includes(a)) continue; const m = st.attrs.get(a) || new Map(); m.set(v, (m.get(v) || 0) + 1); st.attrs.set(a, m); }
          attrStats.set(id, st);
          if (seen.has(k)) continue;
          seen.add(k);
          cases.push({ id, comp, node: h.r.node, expected: el.sig, from: pv, sk });
        }
      }
    }
  }
  // 대부분의 요소가 같은 값으로 다는 속성이 기본 prop 에 없으면 문제(Progress 의 role=progressbar 같은 것)
  for (const map of maps) {
    for (const part of Object.values(map.parts)) {
      const id = part.main ? map.component : `${map.component}.${part.name}`;
      const st = attrStats.get(id);
      if (!st || st.n < 5) continue;
      const defaults = new Set([...(part.tag === 'button' ? ['type'] : []), ...Object.keys(part.props || {}), ...Object.values(part.propsWhen || {}).flatMap(o => Object.keys(o)), ...Object.values(part.variantTags || {}).flatMap(v => Object.values(v)).flatMap(s => Object.keys(s.props || {}))]);
      for (const [a, vals] of st.attrs) {
        if (VARYING_ATTRS.test(a) || defaults.has(a)) continue;
        const [top, n] = [...vals].sort((x, y) => y[1] - x[1])[0];
        if (n / st.n >= 0.95) problems.add(`${id}: 미리보기 요소 ${st.n}개 가운데 ${n}개가 ${a}="${top}" 를 다는데 기본 prop 에 없다`);
      }
    }
  }
  return { cases, problems: [...problems].sort(), asUse, exercised };
}
