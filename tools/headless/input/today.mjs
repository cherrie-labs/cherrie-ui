// 날짜 부품 장면이 쓰는 「오늘에서 n 일 앞뒤」. Node 의 시계가 아니라 그 쪽(브라우저)의 시계·시간대로 센다.
// 시험이 브라우저 시계를 멈추거나(Playwright clock) 시간대를 바꿔도(test-react 의 한국 0시 30분) 쪽이 보는 오늘과 같은 날이 된다
/** @param {{ evaluate: Function }} p 쪽 @param {number} n 오늘에서 며칠 @returns {Promise<string>} YYYY-MM-DD */
export const fromToday = (p, n) => p.evaluate(n => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}, n);
