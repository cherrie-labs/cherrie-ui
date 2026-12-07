/* 살림 예시 데이터 생성기. faker(고정 씨앗값)로 하루하루 거래를 흩뿌리고,
   고정 지출과 일부러 넣는 어려운 거래(예산 0원 분류, 환불, 0원, 외화, 억 단위 이체, 나눈 거래)를 더한다.
   같은 시나리오는 언제 열어도 같은 데이터다.

   금액 부호(flow): 내 지갑 기준이다. 들어오면 +, 나가면 -.
     지출 -12,000 · 지출 환불 +59,000 · 수입 +3,412,000 · 저축 -500,000 · 이체 ±

   시나리오(주소의 ?scenario=)
     기본      2026-12-04(금) 14:00
     noincome  이번 달 수입이 아직 없다(가구원 한 사람 휴직, 다른 사람 급여는 25일)
     empty     오늘 가입해 거래 0건, 예산도 정하지 않음
     error     불러오지 못함
     huge      거래 2,000건 */
(() => {
  const C = window.FinanceCatalog;
  const HOUR = 3600000, DAY = 24 * HOUR, KST = 9 * HOUR;
  const SCENARIOS = {
    "default": { volume: 1 },
    noincome:  { volume: 1, noIncome: true },
    empty:     { volume: 0 },
    error:     { volume: 1, fail: true },
    huge:      { volume: 2.9, exact: 2000 }
  };
  const NOW = Date.parse("2026-12-04T14:00:00+09:00");

  /* KST 기준 날짜 계산. 브라우저 시간대와 상관없이 같은 값을 낸다. */
  function kst(t) { return new Date(t + KST); }
  function dayStart(t) { const d = kst(t); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - KST; }
  function ymd(t) { const d = kst(t); return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), w: d.getUTCDay() }; }
  function at(y, m, d, h, min) { return Date.UTC(y, m - 1, d, h || 0, min || 0) - KST; }
  function monthKey(t) { const p = ymd(t); return `${p.y}-${p.m < 10 ? "0" : ""}${p.m}`; }
  function isoDay(t) { return kst(t).toISOString().slice(0, 10); }
  function daysIn(y, m) { return new Date(Date.UTC(y, m, 0)).getUTCDate(); }

  const KIND = {};
  C.CATEGORIES.forEach(c => { KIND[c.name] = c.kind; });

  function build(name) {
    const sc = SCENARIOS[name] || SCENARIOS["default"];
    const f = window.SampleFaker.faker;
    f.seed(20261204);
    const members = [f.person.lastName() + f.person.firstName(), f.person.lastName() + f.person.firstName()];
    let list = [];

    function round(n, unit) { return Math.round(n / unit) * unit; }
    function push(t) { list.push(Object.assign({ memo: "", splits: null, fx: null, fixed: false, who: f.number.int({ min: 0, max: 1 }) }, t)); }

    if (sc.volume) {
      const start = at(2026, 1, 1);
      for (let day = start; day <= dayStart(NOW); day += DAY) {
        const p = ymd(day);
        /* 고정 지출·수입: 그달의 날짜가 모자라면 말일에 */
        C.FIXED.forEach(x => {
          const when = Math.min(x.day, daysIn(p.y, p.m));
          if (when !== p.d) return;
          const kind = x.kind || "expense";
          if (sc.noIncome && kind === "income" && p.y === 2026 && p.m === 12) return;
          const ts = day + (x.pay === "자동이체" ? 6 : 9) * HOUR + f.number.int({ min: 0, max: 50 }) * 60000;
          if (ts > NOW) return;
          const amount = x.amount + (x.vary ? round(f.number.int({ min: -x.vary, max: x.vary }), 10) : 0);
          push({ ts, cat: x.cat, kind, name: x.kind === "income" && x.who != null ? `${x.name}(${members[x.who]})` : x.name, pay: x.pay, flow: kind === "income" ? amount : -amount, fixed: true, who: x.who != null ? x.who : 0 });
        });
        /* 그날의 지출: 주말에 조금 더 */
        const weekend = p.w === 0 || p.w === 6;
        let n = f.helpers.weightedArrayElement([{ weight: 12, value: 0 }, { weight: 26, value: 1 }, { weight: 30, value: 2 }, { weight: 20, value: 3 }, { weight: weekend ? 16 : 8, value: 4 }]);
        n = Math.round(n * sc.volume);
        for (let i = 0; i < n; i++) {
          const v = f.helpers.weightedArrayElement(C.VARIABLE.map(x => ({
            weight: x.weight,
            value: x
          })));
          const ts2 = day + f.number.int({ min: 7, max: 22 }) * HOUR + f.number.int({ min: 0, max: 59 }) * 60000;
          if (ts2 > NOW) continue;
          const amt = round(f.number.int({ min: v.amount[0], max: v.amount[1] }), v.amount[2]);
          push({ ts: ts2, cat: v.cat, kind: "expense", name: v.name, pay: f.helpers.arrayElement(v.pay), flow: -amt,
            memo: f.number.float({ min: 0, max: 1 }) < 0.06 ? f.helpers.arrayElement(C.MEMOS) : "" });
        }
      }
      /* 드문 거래: 경조사(예산 0원 분류)는 몇 달에 한 번 */
      [[3, 14, "돌잔치 선물", 100000], [5, 23, "결혼 축의금", 100000], [9, 6, "부조금", 50000], [10, 18, "결혼 축의금", 50000]].forEach(x => {
        push({ ts: at(2026, x[0], x[1], 11, 20), cat: "경조사", kind: "expense", name: x[2], pay: "계좌이체", flow: -x[3] });
      });
      [[2, 9, "동네 치과", 64000], [7, 21, "동네 의원", 38000], [8, 30, "안경점", 148000]].forEach(x => {
        push({ ts: at(2026, x[0], x[1], 15, 5), cat: "의료", kind: "expense", name: x[2], pay: "신용카드", flow: -x[3] });
      });
      [[4, 11, 340000], [8, 2, 520000], [11, 8, 180000]].forEach(x => {
        push({ ts: at(2026, x[0], x[1], 20, 0), cat: "부수입", kind: "income", name: "번역 원고료", pay: "계좌이체", flow: x[2], who: 1 });
      });
      /* 억 단위: 예금 만기로 대출을 갚은 날. 내 통장 사이의 이동이라 수입·지출에 넣지 않는다 */
      push({ ts: at(2026, 6, 30, 10, 2), cat: "이체", kind: "transfer", name: "정기예금 만기 해지", pay: "계좌이체", flow: 105000000, memo: "3년 만기" });
      push({ ts: at(2026, 6, 30, 10, 40), cat: "이체", kind: "transfer", name: "주택 자금 대출 상환", pay: "계좌이체", flow: -100000000, memo: "남은 대출 4,200만 원" });
      /* 지출 환불(부호가 +인 지출), 외화 결제 */
      push({ ts: at(2026, 11, 14, 13, 12), cat: "의류", kind: "expense", name: "옷 가게 환불", pay: "신용카드", flow: 59000, memo: "치수가 맞지 않아 환불" });
      const usd = 23.99, rate = 1384.52;
      push({ ts: at(2026, 11, 22, 23, 48), cat: "여가", kind: "expense", name: "해외 온라인 서점", pay: "신용카드", flow: -Math.round(usd * rate), fx: { currency: "USD", amount: usd, rate }, memo: "전자책 두 권" });
      /* 이번 달: 예산 넘는 분류와 나눈 거래, 0원 거래, 긴 이름 */
      push({ ts: at(2026, 12, 1, 6, 30), cat: "주거", kind: "expense", name: C.EDGE.longName, pay: "자동이체", flow: -30000, memo: C.EDGE.longMemo, fixed: true });
      push({ ts: at(2026, 12, 2, 12, 10), cat: "경조사", kind: "expense", name: "결혼 축의금", pay: "계좌이체", flow: -50000, memo: "대학 동기" });
      push({ ts: at(2026, 12, 3, 10, 40), cat: "의료", kind: "expense", name: "동네 치과", pay: "신용카드", flow: -380000, memo: "신경 치료 1회차" });
      push({ ts: at(2026, 12, 3, 19, 25), cat: "식비", kind: "expense", name: "동네 마트", pay: "체크카드", flow: -87400,
        splits: [{ cat: "식비", amount: 62400 }, { cat: "생활용품", amount: 25000 }], memo: "세제와 휴지 같이 삼" });
      push({ ts: at(2026, 12, 4, 8, 5), cat: "외식", kind: "expense", name: "동네 빵집", pay: "신용카드", flow: 0, memo: "적립 포인트로 전액 결제" });
    }

    list.sort((a, b) => a.ts - b.ts);
    /* 많은 데이터: 이번 달 거래는 그대로 두고 그 전 일반 지출을 덜어 정확히 맞춘다 */
    if (sc.exact && list.length > sc.exact) {
      const monthStart = at(2026, 12, 1);
      const drop = list.length - sc.exact;
      const cand = list.map((t, i) => i).filter(i => !list[i].fixed && list[i].kind === "expense" && list[i].ts < monthStart && !list[i].fx && list[i].flow < 0 && list[i].cat !== "경조사" && list[i].cat !== "의료");
      const gone = {};
      f.helpers.shuffle(cand).slice(0, drop).forEach(i => { gone[i] = true; });
      list = list.filter((t, i) => !gone[i]);
    }
    list.forEach((t, i) => { t.id = `T${String(10001 + i)}`; });

    const budgets = {};
    C.CATEGORIES.forEach(c => { if (c.kind === "expense") budgets[c.name] = sc.volume ? c.budget : null; });

    return {
      NOW, scenario: SCENARIOS[name] ? name : "default",
      household: { name: "우리 집", members, fresh: !sc.volume },
      transactions: list.slice().reverse(),
      budgets
    };
  }

  /* 계산 도우미: 화면들이 같은 규칙으로 합계를 낸다 */
  /* 한 거래가 분류별로 쓴 돈(지출 분류만, 환불은 음수). 나눈 거래는 나눈 대로 */
  function spendParts(t) {
    if (t.kind !== "expense") return [];
    if (t.splits && t.splits.length) return t.splits.map(s => ({
      cat: s.cat,
      amount: s.amount * (t.flow < 0 ? 1 : -1)
    }));
    return [{ cat: t.cat, amount: -t.flow }];
  }
  function totals(list) {
    const out = { income: 0, expense: 0, saving: 0, byCat: {}, count: list.length };
    list.forEach(t => {
      if (t.kind === "income") out.income += t.flow;
      else if (t.kind === "saving") out.saving += -t.flow;
      else if (t.kind === "expense") {
        out.expense += -t.flow;
        spendParts(t).forEach(p => { out.byCat[p.cat] = (out.byCat[p.cat] || 0) + p.amount; });
      }
    });
    return out;
  }
  function between(list, from, to) { return list.filter(t => t.ts >= from && t.ts < to); }

  /* 앞으로 n 일 안에 나갈 고정 지출·저축 */
  function upcoming(now, days) {
    const out = [];
    for (let d = 1; d <= days; d++) {
      const t = dayStart(now) + d * DAY, p = ymd(t);
      C.FIXED.forEach(x => {
        if ((x.kind || "expense") === "income") return;
        if (Math.min(x.day, daysIn(p.y, p.m)) === p.d) out.push({ ts: t + 9 * HOUR, cat: x.cat, name: x.name, amount: x.amount, approx: !!x.vary, pay: x.pay, kind: x.kind || "expense" });
      });
    }
    return out;
  }

  /* 화면은 이 함수 하나로 데이터를 받는다. 서버 응답처럼 조금 늦게 오고, error 시나리오는 실패한다. */
  function load(name) {
    const sc = SCENARIOS[name] || SCENARIOS["default"];
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (sc.fail) reject(new Error("가계부 서버가 응답하지 않습니다(오류\u00a0503)."));
        else resolve(build(name));
      }, 350);
    });
  }

  window.FinanceData = {
    load, build, SCENARIOS: Object.keys(SCENARIOS),
    helpers: { DAY, HOUR, dayStart, ymd, at, monthKey, isoDay, daysIn,
      spendParts, totals, between, upcoming, KIND }
  };
})();
