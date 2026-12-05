/* 손으로 정한 값: 요금제, 기능 비교 표의 줄, 업종 목록, 일부러 넣는 긴 값.
   요금은 「월간 결제의 한 달 요금」만 적고, 연간 요금·할인액은 app.js 가 계산한다. */
(() => {
  const PLANS = [
    { id: "free", name: "가볍게", monthly: 0, sms: 50, stores: 1, staff: 1,
      desc: "가게 한 곳에서 대기 명단과 호출 문자를 써 보는 요금제입니다.",
      points: ["호출 문자 월 50건", "대기 명단", "가게 1곳 · 직원 1명"] },
    { id: "shop", name: "가게", monthly: 19000, sms: 1000, stores: 1, staff: 3, recommended: true,
      desc: "예약 손님까지 문자로 챙기는 가게 한 곳을 위한 요금제입니다.",
      points: ["문자 월 1,000건", "예약 전날·1시간 전 알림", "오지 않은 손님 기록", "직원 3명"] },
    { id: "multi", name: "여러 가게", monthly: 49000, sms: 5000, stores: 5, staff: 0,
      desc: "지점이 여럿인 가게가 한 계정에서 함께 관리하는 요금제입니다.",
      points: ["문자 월 5,000건", "가게 5곳", "직원 수 제한 없음", "가게별 문자·방문 통계"] }
  ];

  /* ?scenario=long: 세 번째 요금제를 아주 긴 이름·큰 금액으로 바꾼다 */
  const LONG_PLAN = { id: "multi", name: "프랜차이즈 본사·가맹점 통합 운영 요금제(가맹점 50곳 이상 일괄 계약)", monthly: 1290000, sms: 120000, stores: 50, staff: 0,
    desc: "본사가 가맹점 50곳 이상을 한 계정으로 묶어 문자 문구·요금·통계를 한꺼번에 관리합니다. 가맹점이 늘면 다음 결제일부터 요금에 더합니다.",
    points: ["문자 월 120,000건(가맹점끼리 나눠 씀)", "가맹점 50곳", "직원 수 제한 없음", "본사용 가맹점별 비교 통계와 월간 보고서 내려받기"] };

  /* 기능 비교 표. 값이 true/false 면 포함 여부, 함수면 요금제에서 계산한 글자 */
  const COMPARE = [
    { group: "문자", rows: [
      { label: "한 달 문자", value(p) { return `${Armatura.format.number(p.sms)}건`; } },
      { label: "남은 문자 이월", value() { return false; } },
      { label: "추가 문자(건당)", value(p) { return p.monthly ? "13원" : false; } },
      { label: "문자 문구 바꾸기", value(p) { return p.monthly > 0; } }
    ] },
    { group: "손님", rows: [
      { label: "대기 명단과 호출", value() { return true; } },
      { label: "예약 전날·1시간 전 알림", value(p) { return p.monthly > 0; } },
      { label: "오지 않은 손님 기록", value(p) { return p.monthly > 0; } }
    ] },
    { group: "가게", rows: [
      { label: "가게 수", value(p) { return `${p.stores}곳`; } },
      { label: "직원 계정", value(p) { return p.staff ? `${p.staff}명` : "제한 없음"; } },
      { label: "가게별 통계", value(p) { return p.stores > 1; } }
    ] }
  ];

  const INDUSTRIES = ["식당", "카페·디저트", "미용실·네일", "병원·의원", "사진관·스튜디오", "기타"];

  window.SamplePlans = {
    plans(scenario) {
      return PLANS.map(p => p.id === "multi" && scenario === "long" ? LONG_PLAN : p);
    },
    compare: COMPARE,
    industries: INDUSTRIES,
    YEAR_FREE_MONTHS: 2,
    EXTRA_SMS: 13
  };
})();
