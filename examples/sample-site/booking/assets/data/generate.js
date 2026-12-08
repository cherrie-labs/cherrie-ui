/* 예시 데이터 생성기. 고정 시드 faker 로 진행자 이름과 시간대별 예약 수를 흩뿌리고,
   손으로 정한 어려운 경우(1자리 남은 시간대, 하루 전부 마감, 기간 전부 마감, 자정 넘는 대여)를 덮어쓴다.
   날짜는 시간대 없는 "YYYY-MM-DD", 시각은 "HH:MM" 문자열로만 다룬다. 브라우저 시간대와 상관없이 같은 값이다.

   시나리오(주소의 ?scenario=)
     기본    2026-12-04(금) 14:00
     empty   서비스를 막 열어 수업과 내 예약이 0건
     error   불러오기 실패 */
(() => {
  const C = window.BookingCatalog;
  const TODAY = "2026-12-04", NOW_TIME = "14:00", DAYS = 31;
  const SCENARIOS = {
    "default": {},
    empty: { empty: true },
    error: { fail: true }
  };
  const WEEK = ["일", "월", "화", "수", "목", "금", "토"];

  /* ── 날짜·시각 계산(문자열) ── */
  function parse(iso) { const p = iso.split("-"); return Date.UTC(+p[0], +p[1] - 1, +p[2]); }
  function iso(t) { return new Date(t).toISOString().slice(0, 10); }
  function addDays(d, n) { return iso(parse(d) + n * 86400000); }
  function diffDays(a, b) { return Math.round((parse(b) - parse(a)) / 86400000); }
  function dow(d) { return new Date(parse(d)).getUTCDay(); }
  function toMin(t) { const p = t.split(":"); return +p[0] * 60 + +p[1]; }
  function toTime(m) { m = ((m % 1440) + 1440) % 1440; return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; }

  /* 시간대 하나: 시작·끝(분, 자정 넘으면 1440 이상)과 남은 자리 */
  function makeSlot(l, date, time, minutes, booked) {
    const start = toMin(time), end = start + minutes;
    return {
      id: `${l.id}_${date}_${time.replace(":", "")}`, listing: l.id, date, time,
      end: toTime(end), nextDay: end > 1440, startMin: start, endMin: end, minutes,
      cap: l.cap, booked, left: Math.max(0, l.cap - booked)
    };
  }

  function build(name) {
    const sc = SCENARIOS[name] || SCENARIOS["default"];
    const f = window.SampleFaker.faker;
    f.seed(20261204);
    if (sc.empty) return { TODAY, NOW_TIME, LAST: addDays(TODAY, DAYS - 1), listings: [], mine: [], byId: {}, scenario: name };

    const people = 0;
    const hosts = {};
    const listings = C.LISTINGS.map((src, i) => {
      const l = Object.assign({}, src);
      l.step = src.step || 1;
      l.areaInfo = C.AREAS.filter(a => a.value === l.area)[0];
      if (src.host.same) l.host = hosts[src.host.same];
      else {
        l.host = {
          name: src.host.long ? C.EDGE.longHost : f.person.lastName() + f.person.firstName(),
          photo: src.host.photo, intro: C.EDGE.hostIntro[i % C.EDGE.hostIntro.length]
        };
      }
      hosts[l.id] = l.host;
      l.slots = [];
      for (let d = 0; d < DAYS; d++) {
        const date = addDays(TODAY, d), w = dow(date);
        if (l.closed.includes(w)) continue;
        const times = l.times.map(t => ({
          time: t,
          minutes: l.minutes
        }));
        if (l.night && (w === 5 || w === 6)) times.push({ time: l.night, minutes: 240 });
        times.forEach(t => {
          /* 오늘은 지금부터 한 시간 뒤에 시작하는 시간대만 연다 */
          if (d === 0 && toMin(t.time) < toMin(NOW_TIME) + 60) return;
          const weekend = w === 0 || w === 6 ? 0.15 : 0;
          const p = l.busy * (1 - d / 45) + weekend + f.number.float({ min: -0.35, max: 0.25 });
          let booked = Math.round(l.cap * Math.min(1, Math.max(0, p)));
          if (l.step === 2) booked -= booked % 2;
          if (l.soldOut) booked = l.cap;
          l.slots.push(makeSlot(l, date, t.time, t.minutes, booked));
        });
      }
      return l;
    });
    const byId = {};
    listings.forEach(l => { byId[l.id] = l; });

    /* 손으로 정한 어려운 경우 */
    function setLeft(id, date, time, left) {
      byId[id].slots.forEach(s => {
        if (s.date === date && (!time || s.time === time)) { s.booked = s.cap - left; s.left = left; }
      });
    }
    setLeft("R01", "2026-12-05", null, 0);           // 토요일: 먼저 다 막고
    setLeft("R01", "2026-12-05", "14:00", 1);         // 14:00 하나만 1자리
    setLeft("R01", "2026-12-05", "19:30", 3);
    setLeft("R01", "2026-12-06", null, 0);           // 일요일: 모든 시간 마감
    setLeft("R11", "2026-12-05", "11:00", 1);
    setLeft("R11", "2026-12-05", "14:00", 2);
    setLeft("R11", "2026-12-05", "17:00", 0);
    setLeft("R04", "2026-12-04", "22:00", 2);        // 오늘 밤 자정 넘는 대여
    setLeft("R04", "2026-12-05", "22:00", 1);
    setLeft("R05", "2026-12-06", "16:00", 1);

    /* 내 예약: 수업과 시간대를 붙이고 금액을 계산한다 */
    const mine = C.MINE.map(m => {
      const l = byId[m.listing];
      const minutes = l.night && m.time === l.night ? 240 : l.minutes;
      const slot = makeSlot(l, m.date, m.time, minutes, 0);
      const amount = price(l, m.people, slot);
      return Object.assign({}, m, { item: l, slot, amount });
    });
    /* 다가오는 예약끼리 시간이 겹치는지 표시한다 */
    mine.forEach(a => {
      a.overlaps = mine.filter(b => b !== a && a.state === "upcoming" && b.state === "upcoming" && overlap(a.slot, b.slot));
    });

    return { TODAY, NOW_TIME, LAST: addDays(TODAY, DAYS - 1), listings, mine, byId, scenario: name };
  }

  /* 두 시간대가 겹치는가(자정 넘김 포함) */
  function overlap(a, b) {
    const base = a.date < b.date ? a.date : b.date;
    const as = diffDays(base, a.date) * 1440 + a.startMin, ae = as + a.minutes;
    const bs = diffDays(base, b.date) * 1440 + b.startMin, be = bs + b.minutes;
    return as < be && bs < ae;
  }

  /* 금액: 수업은 1인 가격 × 인원(3명 이상 10% 할인), 작업실은 1인 1시간 가격 × 시간 × 인원 */
  function price(l, people, slot) {
    const hours = slot ? slot.minutes / 60 : l.minutes / 60;
    const unit = l.kind === "studio" ? l.price * hours : l.price;
    const base = unit * people;
    const g = C.GROUP_DISCOUNT;
    const discount = l.kind === "class" && people >= g.from ? Math.round(base * g.rate / 100) * 100 : 0;
    return { unit, hours, people, base, discount, total: base - discount };
  }

  /* 환불: 이용일까지 남은 날로 규정 한 줄을 고른다 */
  function refund(date, total) {
    const days = diffDays(TODAY, date);
    const rule = C.REFUND.filter(r => days >= r.minDays)[0] || C.REFUND[C.REFUND.length - 1];
    return { days, rule, amount: Math.round(total * rule.rate / 10) * 10 };
  }

  /* 화면은 이 함수 하나로 데이터를 받는다. 서버 응답처럼 조금 늦게 오고, error 시나리오는 실패한다. */
  function load(name) {
    const sc = SCENARIOS[name] || SCENARIOS["default"];
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (sc.fail) reject(new Error("예약 서버가 응답하지 않습니다\u2060(오류\u00a0503)."));
        else resolve(build(SCENARIOS[name] ? name : "default"));
      }, 350);
    });
  }

  window.BookingData = {
    load, build, SCENARIOS: Object.keys(SCENARIOS),
    helpers: { addDays, diffDays, dow, toMin, toTime, overlap, price, refund, WEEK, TODAY }
  };
})();
