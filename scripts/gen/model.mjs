// 부위 대응표(src/partmap/*.json) + 헤드리스 코어 명세 → 프레임워크와 무관한 부품 모형.
// 생성기 틀(react.mjs, vue.mjs …)은 이 모형만 보고 코드를 쓴다. 틀은 부품 이름으로 갈라지지 않는다.
// 대응표가 코어와 어긋나면(코어 부위가 대응표에 없음, 만들어 넣는 부위의 기준을 대응표 나무에서 못 찾음) 여기서 멈춘다.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const pascal = s => s.replace(/(^|[-_])([a-z])/g, (_, __, c) => c.toUpperCase());

/** @returns {Promise<Array<{ file: string, map: any }>>} */
export async function readPartmaps() {
  const dir = path.join(root, 'src/partmap');
  const files = (await fs.readdir(dir)).filter(f => f.endsWith('.json')).sort();
  return Promise.all(files.map(async f => ({ file: `src/partmap/${f}`, map: JSON.parse(await fs.readFile(path.join(dir, f), 'utf8')) })));
}

export async function coreSpecs() {
  const core = await import(pathToFileURL(path.join(root, 'src/headless/core/index.js')).href);
  return Object.fromEntries(core.specs.map(s => [s.name, s]));
}

/**
 * @typedef {{
 *   name: string, Name: string, kind: 'headless' | 'design' | 'vnode',
 *   tag: string, retag: boolean, classes: string[], props: Record<string, unknown>, icon: string | null,
 *   variants: Array<{ prop: string, boolean: boolean, map: Record<string, string> }>,
 *   many: boolean, generated: boolean, also: string[],
 *   prepend: string[], append: string[], before: string[], after: string[],
 *   states: string[], note: string,
 * }} PartModel
 * @typedef {{ component: string, headless: string, file: string, parts: PartModel[], options: string[], controls: string[], iconSlots: any[] }} ComponentModel
 */

/** @returns {Promise<ComponentModel[]>} */
export async function buildModels() {
  const specs = await coreSpecs();
  const out = [];
  for (const { file, map } of await readPartmaps()) {
    const spec = specs[map.headless];
    if (!spec) throw new Error(`${file}: 코어 명세 ${map.headless} 가 없다`);
    const fail = msg => { throw new Error(`${file}: ${msg}`); };
    for (const p of Object.keys(spec.parts)) if (!map.parts[p]) fail(`코어 부위 ${p} 가 대응표에 없다`);
    /** @type {Record<string, PartModel>} */
    const parts = {};
    for (const [name, p] of Object.entries(map.parts)) {
      const ps = spec.parts[name];
      const kind = p.vnode ? 'vnode' : p.design ? 'design' : ps ? 'headless' : fail(`부위 ${name} 는 코어에 없다. 디자인만의 부위면 "design": true, 코어가 그리는 VNode 면 "vnode": true 를 단다`);
      if (p.in && !map.parts[p.in]) fail(`부위 ${name} 의 in(${p.in}) 이 대응표에 없다`);
      parts[name] = {
        name, Name: pascal(name), kind,
        tag: p.tag || (ps && (ps.tag || (ps.generate && ps.generate.tag))) || 'div',
        // 대응표가 코어의 기본 태그와 다른 태그를 고르면(서랍 상자는 section) 생성 부품이 as 로 넘긴다
        retag: !!(p.tag && ps && p.tag !== (ps.tag || (ps.generate && ps.generate.tag) || 'div')),
        classes: (p.class || '').split(/\s+/).filter(Boolean),
        props: p.props || {},
        icon: p.icon || null,
        variants: Object.entries(p.variants || {}).map(([prop, vmap]) => ({ prop, boolean: Object.keys(vmap).join() === 'true', map: vmap })),
        many: !!(ps && ps.many),
        generated: !!(ps && ps.generate),
        also: (ps && ps.also) || [],
        prepend: [], append: [], before: [], after: [],
        states: p.states || [],
        note: p.note || ''
      };
    }
    // 만들어 넣는 부위의 자리: 코어의 generate(near·up·where)를 대응표 나무(in)에서 찾는다
    for (const [name, ps] of Object.entries(spec.parts)) {
      if (!ps.generate) continue;
      let base = ps.generate.near;
      for (let i = 0; i < (ps.generate.up || 0); i++) {
        const up = map.parts[base] && map.parts[base].in;
        if (!up) fail(`만들어 넣는 부위 ${name}: ${base} 의 in 이 없어 ${ps.generate.up} 단계 위를 못 찾는다`);
        base = up;
      }
      parts[base][ps.generate.where].push(name);
    }
    out.push({
      component: map.component, headless: map.headless, file,
      parts: Object.values(parts),
      options: Object.keys(spec.options || {}),
      controls: Object.keys(spec.controls || {}),
      iconSlots: map.iconSlots || []
    });
  }
  return out;
}

/** 대응표가 부르는 아이콘(부위의 icon, 아이콘 자리). "*" 는 앱이 등록한다 */
export function iconNames(models) {
  const set = new Set();
  models.forEach(m => {
    m.parts.forEach(p => { if (p.icon) set.add(p.icon); });
    m.iconSlots.forEach(s => { if (s.icon !== '*') set.add(s.icon); });
  });
  return [...set].sort();
}
