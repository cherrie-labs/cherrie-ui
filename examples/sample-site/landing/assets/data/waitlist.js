/* 첫 화면 제품 모형에 넣을 대기 명단. faker(고정 시드)로 이름·인원·전화 뒷자리·등록 시각을 뽑는다.
   기준 시각은 2026-12-04(금) 14:00 KST 로 고정해, 언제 열어도 같은 화면이 나온다.

   시나리오(주소의 ?scenario=)
     기본   대기 6팀, 맨 앞 팀에게 호출 문자를 보낸 상태
     empty  막 문을 열어 대기 손님이 없다
     busy   대기 42팀(목록은 앞 5팀만 보이고 나머지는 「외 37팀」)
     long   가게 이름과 손님 이름이 아주 길다 */
(() => {
  const NOW = Date.parse("2026-12-04T14:00:00+09:00");
  const MIN = 60000;
  const COUNTS = { "default": 6, empty: 0, busy: 42, long: 6, error: 6 };
  const STORE = { name: "소반 국수", smsName: "소반국수" };
  const LONG_STORE = { name: "을지로 골목 원조 할머니 손칼국수 본점 2층 단체석", smsName: "을지로원조손칼국수" };
  const LONG_NAME = "알렉산드라 크리스티나";

  function mask(full) {
    if (full.length <= 2) return `${full.charAt(0)}*`;
    return full.charAt(0) + "*".repeat(full.length - 2) + full.charAt(full.length - 1);
  }

  function build(scenario) {
    const f = window.SampleFaker.faker;
    f.seed(20261204);
    const n = COUNTS[scenario] != null ? COUNTS[scenario] : COUNTS["default"];
    let t = NOW - (n * 6 + 4) * MIN;
    const list = [];
    for (let i = 0; i < n; i++) {
      t += f.number.int({ min: 3, max: 8 }) * MIN;
      let full = f.person.lastName() + f.person.firstName();
      if (scenario === "long" && i === 1) full = LONG_NAME;
      list.push({
        no: 31 + i,
        name: mask(full.replace(/\s/g, "")),
        party: f.helpers.weightedArrayElement([{ weight: 20, value: 1 }, { weight: 45, value: 2 }, { weight: 20, value: 3 }, { weight: 15, value: 4 }]),
        phone: String(f.number.int({ min: 1000, max: 9999 })),
        at: Math.min(t, NOW - MIN),
        called: i === 0
      });
    }
    return {
      now: NOW,
      store: scenario === "long" ? LONG_STORE : STORE,
      waiting: list,
      /* 한 팀에 5분으로 어림한 기다리는 시간. 모형 화면의 값이다 */
      waitMinutes: n * 5
    };
  }

  /* 기능 소개의 「오지 않은 손님 기록」 표. 최근 30일 안의 날짜를 뽑는다 */
  function noShows(scenario) {
    const f = window.SampleFaker.faker;
    f.seed(1130);
    const DAY = 24 * 60 * MIN, rows = [];
    for (let i = 0; i < 4; i++) {
      let full = f.person.lastName() + f.person.firstName();
      if (scenario === "long" && i === 0) full = LONG_NAME;
      rows.push({
        name: mask(full.replace(/\s/g, "")),
        phone: String(f.number.int({ min: 1000, max: 9999 })),
        last: NOW - f.number.int({ min: 1, max: 29 }) * DAY - f.number.int({ min: 0, max: 8 }) * 60 * MIN,
        times: f.helpers.weightedArrayElement([{ weight: 50, value: 1 }, { weight: 30, value: 2 }, { weight: 20, value: 3 }])
      });
    }
    return rows.sort((a, b) => b.last - a.last);
  }

  window.SampleWaitlist = { build, noShows, NOW };
})();
