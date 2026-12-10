// test-react.mjs 를 CI 에서 여러 작업으로 나누는 규칙. 절(want 키)을 단위로 묶어 `--shard k/n` 이 단위를 돌려 나눠 갖는다.
//   단위: 미리보기와 견주는 판마다 하나(compare-19 · compare-18 · compare-strict · compare-ssr · compare-390), 나머지 절은 모두 misc 하나.
//   misc 는 "판 단위가 아닌 모든 절"이라 test-react.mjs 에 절이 늘어도 어느 조각에든 든다.
//   n 개 조각이 단위를 하나씩 겹치지 않게 나눠 가지고, 조각들의 합이 전체와 같다(test-shard.mjs 가 본다).
export const UNITS = ['compare-19', 'compare-18', 'compare-strict', 'compare-ssr', 'compare-390', 'misc'];

/** 묶음 이름 compare 에 드는 절(--only compare / --skip compare 가 이 절 모두에 걸린다) */
export const GROUP = { 'compare-19': 'compare', 'compare-18': 'compare', 'compare-strict': 'compare', 'compare-ssr': 'compare', 'compare-390': 'compare', 'ssr-tz': 'compare', audit: 'compare', 'strict-emit': 'compare', portal: 'compare', 'dt-late': 'compare' };

/** 절 키가 속한 단위 */
export const unitOf = key => UNITS.includes(key) && key !== 'misc' ? key : 'misc';

/** "k/n" 을 읽는다 */
export function parseShard(text) {
  const m = /^(\d+)\/(\d+)$/.exec(text || '');
  if (!m) throw new Error('--shard 는 1/3 꼴로 쓴다');
  const k = Number(m[1]), n = Number(m[2]);
  if (!(n >= 1 && k >= 1 && k <= n)) throw new Error(`--shard ${text}: 번호는 1 이상 ${n} 이하`);
  return { k, n };
}

/** k 번째 조각(1부터)이 맡는 단위. 단위 i 는 i % n 번째 조각이 맡는다 */
export const unitsOfShard = ({ k, n }) => new Set(UNITS.filter((_, i) => i % n === k - 1));
