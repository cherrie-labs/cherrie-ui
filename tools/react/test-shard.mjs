// test-react.mjs 의 --shard 가 절을 빠짐없이·겹치지 않게 나누는지 본다(브라우저 없이 돈다).
//   - 어느 n 에서도 단위는 조각마다 하나씩만 가고, 조각들의 합이 전체 단위와 같다
//   - test-react.mjs 가 want('…') 로 거는 모든 절이 정확히 한 조각에서 돈다(새 절이 빠지거나 두 번 돌지 않는다)
//   - 묶음 이름 compare 를 want 로 직접 거는 곳이 없다(조각에서는 misc 로 잘못 간다)
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GROUP, UNITS, parseShard, unitOf, unitsOfShard } from './shard.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const src = await fs.readFile(path.join(here, 'test-react.mjs'), 'utf8');
const keys = [...new Set([...src.matchAll(/want\('([^']+)'\)/g)].map(m => m[1]))];
const variantKeys = [...src.matchAll(/key: '([^']+)'/g)].map(m => m[1]);

assert.ok(keys.length >= 8, `want 키를 못 읽었다: ${keys}`);
assert.ok(!keys.includes('compare'), "want('compare') 는 조각에서 misc 로 간다. 절 키(compare-19 …)로 건다");
for (const k of variantKeys) assert.ok(UNITS.includes(k) && k !== 'misc', `판 키 ${k} 가 단위에 없다`);
for (const k of Object.keys(GROUP)) assert.ok(keys.includes(k) || variantKeys.includes(k), `GROUP 의 ${k} 를 test-react.mjs 가 쓰지 않는다`);

for (let n = 1; n <= 8; n++) {
  const shards = Array.from({ length: n }, (_, i) => unitsOfShard(parseShard(`${i + 1}/${n}`)));
  const all = shards.flatMap(s => [...s]);
  assert.deepEqual([...all].sort(), [...UNITS].sort(), `n=${n}: 조각의 합이 전체 단위와 같다(겹침·빠짐 없음)`);
  for (const k of [...keys, ...variantKeys]) {
    const runs = shards.filter(s => s.has(unitOf(k))).length;
    assert.equal(runs, 1, `n=${n}: 절 ${k} 가 ${runs} 조각에서 돈다`);
  }
}
assert.throws(() => parseShard('0/3'));
assert.throws(() => parseShard('4/3'));
assert.throws(() => parseShard('abc'));
// 양성 대조: 판 단위 하나를 빼면 위 합 검사가 실패해야 한다
const missing = unitsOfShard({ k: 1, n: 2 }); missing.delete('compare-19');
assert.notDeepEqual([...missing, ...unitsOfShard({ k: 2, n: 2 })].sort(), [...UNITS].sort());
console.log(`PASS: --shard 가 절 ${keys.length}개·판 ${variantKeys.length}개를 n=1..8 조각에서 빠짐·겹침 없이 나눈다`);
