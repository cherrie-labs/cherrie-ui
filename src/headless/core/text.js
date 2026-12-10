/* 글자 다루기 — 걸러 보기, 일치 구간 나누기, 한국어 조사. DOM 을 쓰지 않는다. */

/** @param {unknown} s */
function norm(s) { return String(s == null ? "" : s).toLowerCase(); }

/**
 * 포함 검색(대소문자 무시). 한글 초성 검색은 하지 않는다
 * @template T 항목(label 칸을 본다)
 * @param {T[]} options @param {unknown} q
 * @returns {T[]}
 */
export function filterOptions(options, q) {
  const k = norm(q).trim();
  if (!k) return options.slice();
  return options.filter(o => norm(/** @type {{ label?: unknown }} */ (o).label).includes(k));
}

/** 일치한 부분을 가른다: [{ text, hit }]. 일치가 없으면 조각 하나
 * @param {unknown} text @param {unknown} q @returns {Array<{ text: string, hit: boolean }>} */
export function splitHit(text, q) {
  const s = String(text == null ? "" : text);
  const k = norm(q).trim();
  const i = k ? norm(s).indexOf(k) : -1;
  if (i < 0) return [{ text: s, hit: false }];
  return [
    { text: s.slice(0, i), hit: false },
    { text: s.slice(i, i + k.length), hit: true },
    { text: s.slice(i + k.length), hit: false }
  ];
}

/** 받침에 맞는 조사만. pair 는 「은/는」처럼 받침 있는 쪽을 앞에 쓴다. 「으로/로」는 ㄹ 받침도 「로」다
 * @param {unknown} word @param {string} pair @returns {string} */
export function josa(word, pair) {
  const w = String(word == null ? "" : word), p = String(pair).split("/");
  const code = w.charCodeAt(w.length - 1) - 0xac00;
  if (!(code >= 0 && code < 11172)) return p[1];
  const jong = code % 28;
  const useFirst = p[0] === "으로" ? jong !== 0 && jong !== 8 : jong !== 0;
  return useFirst ? p[0] : p[1];
}

/** 낱말 뒤에 받침에 맞는 조사를 붙인다 @param {unknown} word @param {string} pair @returns {string} */
export function particle(word, pair) {
  return String(word == null ? "" : word) + josa(word, pair);
}
