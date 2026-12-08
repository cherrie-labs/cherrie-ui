/* 자리(가상의 동네 공방·작업실 예약 서비스)의 고정 사전.
   faker 는 진행자 이름·남은 자리 같은 숫자만 흩뿌리고, 수업 이름·설명·지역은 여기에 손으로 적는다.
   실제 공방·사람이 아니다. */
(() => {
  /* 지역. group 은 Combobox 묶음 머리, ready:false 는 아직 열지 않은 지역(꺼진 항목). */
  const AREAS = [
    { value: "mangwon", label: "망원동", group: "서울", meta: "마포구" },
    { value: "yeonnam", label: "연남동", group: "서울", meta: "마포구" },
    { value: "seongsu", label: "성수동", group: "서울", meta: "성동구" },
    { value: "mullae", label: "문래동", group: "서울", meta: "영등포구" },
    { value: "ikseon", label: "익선동", group: "서울", meta: "종로구" },
    { value: "seochon", label: "서촌", group: "서울", meta: "종로구" },
    { value: "euljiro", label: "을지로", group: "서울", meta: "중구" },
    { value: "haebangchon", label: "해방촌", group: "서울", meta: "용산구" },
    { value: "heyri", label: "헤이리 예술마을", group: "경기", meta: "파주시" },
    { value: "haenggung", label: "행궁동", group: "경기", meta: "수원시 팔달구", ready: false },
    { value: "yeongdo", label: "영도", group: "부산", meta: "영도구" },
    { value: "jeonpo", label: "전포동", group: "부산", meta: "부산진구" },
    { value: "daeheung", label: "대흥동", group: "대전", meta: "중구" },
    { value: "aewol", label: "애월읍", group: "제주", meta: "제주시" }
  ];

  const CATEGORIES = ["도예", "목공", "향·초", "가죽", "꽃", "금속"];

  /* 환불 규정. days 는 이용일까지 남은 날(이용일 당일 0). 위에서부터 처음 맞는 줄을 쓴다. */
  const REFUND = [
    { minDays: 3, rate: 1, label: "이용 3일 전까지", text: "결제 금액 전부를 돌려드립니다." },
    { minDays: 1, rate: 0.5, label: "이용 1~2일 전", text: "결제 금액의 50%를 돌려드립니다." },
    { minDays: 0, rate: 0, label: "이용 당일", text: "돌려드리지 않습니다. 시간 변경은 한 번 할 수 있습니다." }
  ];

  /* 단체 할인: 3명 이상이면 10%. 수업에만 적용한다. */
  const GROUP_DISCOUNT = { from: 3, rate: 0.1 };

  /* 공방과 수업. kind: class(원데이 수업, 1인 가격) | studio(작업실 대여, 1인 1시간 가격)
     closed: 쉬는 요일(0 일요일). times: 시작 시각과 길이(분). night: 금·토에만 여는 자정 넘는 시간대.
     photo: SampleImages 의 places·products 자리. host.photo 가 없으면 글자 아바타다.
     busy: 예약이 차는 정도(0~1). 남은 자리 흩뿌리기에 쓴다. */
  const LISTINGS = [
    { id: "R01", kind: "class", cat: "도예", area: "mangwon", name: "물레로 컵 두 개 만들기", price: 55000, cap: 6, minutes: 120,
      closed: [1], times: ["10:30", "14:00", "19:30"], busy: 0.75, photo: { set: "products", key: "P01" }, host: { photo: 0 },
      place: "망원동 골목 1층 공방", bring: "앞치마는 공방에 있습니다. 손톱은 짧게 깎고 오면 좋습니다.",
      desc: "물레 앞에 앉아 흙을 가운데로 모으는 것부터 배웁니다. 두 시간 동안 컵 두 개를 빚고, 굽과 손잡이는 강사가 다듬어 줍니다. 유약을 고르면 3주 뒤 택배로 받습니다." },
    { id: "R02", kind: "class", cat: "도예", area: "seongsu", name: "처음 흙을 만지는 분을 위한 핸드빌딩 접시 수업, 접시 한 장과 젓가락 받침 두 개를 만들고 유약 색 고르기와 가마 굽기까지 포함", price: 68000, cap: 8, minutes: 150,
      closed: [1, 2], times: ["11:00", "15:00"], busy: 0.5, photo: { set: "products", key: "P02" }, host: { photo: 1, long: true },
      place: "성수동 2가 공장 건물 3층", bring: "흙이 튀어도 괜찮은 옷을 입고 옵니다.",
      desc: "물레 없이 손으로 흙판을 밀어 접시를 만듭니다. 판을 밀고, 틀에 얹고, 가장자리를 다듬는 세 단계입니다. 젓가락 받침은 남은 흙으로 만듭니다. 굽고 나면 4주 뒤 공방에서 찾거나 택배로 받습니다." },
    { id: "R03", kind: "class", cat: "목공", area: "mullae", name: "원목 도마 만들기", price: 72000, cap: 5, minutes: 180,
      closed: [0], times: ["10:00", "15:00"], busy: 0.6, photo: { set: "places", idx: 0 }, host: { photo: 2 },
      place: "문래동 철공소 골목 2층", bring: "운동화를 신고 옵니다. 보안경과 장갑은 빌려 드립니다.",
      desc: "호두나무와 단풍나무 가운데 하나를 골라 도마 하나를 만듭니다. 대패로 면을 고르고, 손잡이 모양을 그려 띠톱으로 자르고, 사포와 오일로 마감합니다. 그날 바로 가져갑니다." },
    { id: "R04", kind: "studio", cat: "목공", area: "mullae", name: "목공 작업실 시간 대여", price: 15000, cap: 3, minutes: 240,
      closed: [], times: ["10:00", "14:00", "18:00"], night: "22:00", busy: 0.45, photo: { set: "places", idx: 1 }, host: { photo: null },
      place: "문래동 철공소 골목 2층(원목 도마 수업과 같은 곳)", bring: "처음 오는 분은 첫 30분 동안 공구 안전 설명을 듣습니다.",
      desc: "작업대 세 대와 테이블쏘·띠톱·트리머를 4시간 단위로 빌립니다. 금요일과 토요일에는 밤 10시부터 새벽 2시까지 여는 늦은 시간대가 있습니다. 나무는 직접 가져오거나 공방에서 삽니다." },
    { id: "R05", kind: "class", cat: "향·초", area: "yeonnam", name: "나만의 향수 30mL 만들기", price: 49000, cap: 8, minutes: 90,
      closed: [1], times: ["11:00", "13:30", "16:00", "19:00"], busy: 0.55, photo: { set: "places", idx: 2 }, host: { photo: 3 },
      place: "연남동 기찻길 공원 옆 2층", bring: "향을 오래 맡으므로 진한 향수는 뿌리지 않고 옵니다.",
      desc: "향료 서른 가지를 맡아 보고 세 가지를 골라 섞습니다. 비율을 바꿔 두 번 시향한 뒤 30mL 병에 담습니다. 병에 붙일 이름표는 직접 씁니다." },
    { id: "R06", kind: "class", cat: "향·초", area: "ikseon", name: "두 사람이 함께 만드는 향수 두 병", price: 45000, cap: 6, minutes: 100,
      closed: [2], times: ["12:00", "15:00", "18:30"], step: 2, busy: 0.7, photo: { set: "places", idx: 3 }, host: { photo: null },
      place: "익선동 한옥 골목 안쪽", bring: "두 사람이 한 자리를 같이 씁니다. 인원은 두 명 단위로 고릅니다.",
      desc: "서로의 향을 하나씩 골라 주고 각자 한 병씩 만듭니다. 15mL 두 병과 시향지 묶음을 가져갑니다." },
    { id: "R07", kind: "class", cat: "향·초", area: "haebangchon", name: "소이 캔들과 디퓨저", price: 39000, cap: 10, minutes: 90,
      closed: [1, 2], times: ["14:00", "17:00"], busy: 0.35, photo: { set: "products", key: "P05" }, host: { photo: 4 },
      place: "해방촌 오거리 계단 위", bring: "준비물은 없습니다.",
      desc: "소이 왁스를 녹여 유리 용기에 붓고, 굳는 동안 디퓨저를 만듭니다. 캔들 하나와 디퓨저 하나를 가져갑니다." },
    { id: "R08", kind: "class", cat: "가죽", area: "seongsu", name: "가죽 카드 지갑", price: 58000, cap: 6, minutes: 150,
      closed: [1], times: ["11:00", "15:30"], busy: 0.5, photo: { set: "products", key: "P03" }, host: { photo: 5 },
      place: "성수동 수제화 거리 1층", bring: "준비물은 없습니다. 이니셜 각인은 영문 세 글자까지입니다.",
      desc: "재단한 가죽에 구멍을 뚫고 두 바늘로 손바느질합니다. 가장자리를 다듬고 이니셜을 찍어 마무리합니다." },
    { id: "R09", kind: "class", cat: "금속", area: "euljiro", name: "은반지 한 쌍", price: 120000, cap: 4, minutes: 180,
      closed: [0, 1], times: ["11:00", "16:00"], busy: 1, soldOut: true, photo: { set: "products", key: "P04" }, host: { photo: 6 },
      place: "을지로 3가 공구 골목 4층", bring: "반지 호수를 모르면 공방에서 잽니다.",
      desc: "은(銀) 막대를 두드려 펴고 둥글게 말아 땜질합니다. 두 사람이 한 쌍을 만들고, 안쪽에 날짜를 새깁니다. 이번 달 수업은 모두 찼습니다." },
    { id: "R10", kind: "studio", cat: "도예", area: "mangwon", name: "도예 작업실 자유 이용(물레 한 대)", price: 12000, cap: 4, minutes: 180,
      closed: [1], times: ["10:00", "13:00", "16:00", "19:00"], busy: 0.4, photo: { set: "places", idx: 4 }, host: { photo: 0, same: "R01" },
      place: "망원동 골목 1층 공방(물레 수업과 같은 곳)", bring: "물레 수업을 한 번 이상 들은 분만 예약합니다.",
      desc: "물레 한 대와 흙 2kg을 3시간 동안 씁니다. 굽기는 한 점에 5,000원이고 따로 냅니다." },
    { id: "R11", kind: "class", cat: "꽃", area: "seochon", name: "겨울 리스 만들기", price: 65000, cap: 8, minutes: 120,
      closed: [1], times: ["11:00", "14:00", "17:00"], busy: 0.9, photo: { set: "places", idx: 5 }, host: { photo: null },
      place: "서촌 통인시장 옆 골목", bring: "가지를 자르므로 장갑을 빌려 드립니다.",
      desc: "편백·유칼립투스·솔방울로 지름 30cm 리스를 엮습니다. 12월에만 여는 수업입니다." },
    { id: "R12", kind: "class", cat: "목공", area: "heyri", name: "원목 스툴 만들기", price: 150000, cap: 4, minutes: 300,
      closed: [1, 2, 3], times: ["10:00"], busy: 0.5, photo: { set: "places", idx: 6 }, host: { photo: 7 },
      place: "헤이리 예술마을 7번 게이트 안", bring: "점심은 공방에서 함께 먹습니다(가격 포함).",
      desc: "다리 네 개짜리 스툴 하나를 하루에 만듭니다. 장부 맞춤을 손톱으로 따고, 오일로 마감합니다." },
    { id: "R13", kind: "class", cat: "도예", area: "yeongdo", name: "바다 색 유약 머그", price: 60000, cap: 6, minutes: 120,
      closed: [1], times: ["13:00", "16:00"], busy: 0.45, photo: { set: "products", key: "P06" }, host: { photo: 8 },
      place: "영도 흰여울길 아래 공방", bring: "준비물은 없습니다.",
      desc: "미리 빚어 둔 머그에 바다 색 유약 세 가지를 겹쳐 바릅니다. 굽고 나면 2주 뒤 택배로 받습니다." },
    { id: "R14", kind: "class", cat: "향·초", area: "aewol", name: "귤껍질 향 비누와 향수", price: 52000, cap: 8, minutes: 90,
      closed: [3], times: ["10:30", "14:30"], busy: 0.3, photo: { set: "places", idx: 7 }, host: { photo: null },
      place: "애월읍 바닷가 돌담집", bring: "준비물은 없습니다.",
      desc: "말린 귤껍질로 비누 두 개와 10mL 향수 한 병을 만듭니다." },
    { id: "R15", kind: "class", cat: "향·초", area: "daeheung", name: "밀랍 초 만들기", price: 35000, cap: 10, minutes: 60,
      closed: [0, 1], times: ["14:00", "19:00"], busy: 0.25, photo: { set: "products", key: "P07" }, host: { photo: 9 },
      place: "대흥동 성당 건너편 2층", bring: "준비물은 없습니다.",
      desc: "밀랍 판을 말아 기둥 초 두 개를 만들고, 녹인 밀랍에 담가 작은 초 네 개를 만듭니다." },
    { id: "R16", kind: "studio", cat: "가죽", area: "jeonpo", name: "가죽 공방 작업대 대여", price: 10000, cap: 4, minutes: 180,
      closed: [1], times: ["11:00", "14:00", "17:00", "20:00"], busy: 0.3, photo: { set: "places", idx: 8 }, host: { photo: null },
      place: "전포동 카페 거리 뒤 3층", bring: "가죽은 직접 가져오거나 공방에서 삽니다.",
      desc: "작업대 한 자리와 공구 한 벌을 3시간 동안 씁니다. 재봉틀은 시간당 3,000원을 더 냅니다." }
  ];

  /* 일부러 넣는 긴 값 */
  const EDGE = {
    longHost: "마리아 호세 가르시아 로드리게스",
    hostIntro: [
      "십 년째 생활 그릇을 빚고 있습니다.", "가구 공방을 열기 전에 건축 목수로 일했습니다.", "조향을 가르친 지 6년째입니다.",
      "작은 초와 향을 만듭니다.", "구두 공장에서 일하다 공방을 열었습니다.", "주얼리 디자인을 공부했습니다.",
      "꽃집을 하며 계절마다 수업을 엽니다.", "나무 의자만 만듭니다.", "바다 가까이에서 그릇을 굽습니다.", "벌을 치는 친구에게 밀랍을 받습니다."
    ]
  };

  /* 내 예약. 기준 시각(2026-12-04 14:00)에 맞춰 손으로 정한다.
     state: upcoming | past | cancelled. 겹침과 자정 넘김을 일부러 넣는다. */
  const MINE = [
    { rid: "JR-48213", listing: "R05", date: "2026-12-06", time: "13:30", people: 1, paidAt: "2026-11-28", state: "upcoming" },
    { rid: "JR-48377", listing: "R07", date: "2026-12-06", time: "14:00", people: 2, paidAt: "2026-12-01", state: "upcoming" },
    { rid: "JR-48390", listing: "R04", date: "2026-12-12", time: "22:00", people: 1, paidAt: "2026-12-02", state: "upcoming" },
    { rid: "JR-48452", listing: "R11", date: "2026-12-05", time: "11:00", people: 3, paidAt: "2026-12-03", state: "upcoming" },
    { rid: "JR-47120", listing: "R01", date: "2026-11-22", time: "14:00", people: 2, paidAt: "2026-11-10", state: "past" },
    { rid: "JR-46981", listing: "R03", date: "2026-11-08", time: "10:00", people: 1, paidAt: "2026-10-30", state: "past" },
    { rid: "JR-46302", listing: "R13", date: "2026-10-18", time: "13:00", people: 2, paidAt: "2026-10-02", state: "past" },
    { rid: "JR-47755", listing: "R08", date: "2026-11-29", time: "11:00", people: 1, paidAt: "2026-11-15", state: "cancelled", cancelledAt: "2026-11-24", refundRate: 1 },
    { rid: "JR-47902", listing: "R12", date: "2026-12-02", time: "10:00", people: 2, paidAt: "2026-11-20", state: "cancelled", cancelledAt: "2026-12-01", refundRate: 0.5 }
  ];

  window.BookingCatalog = {
    AREAS, CATEGORIES, REFUND, GROUP_DISCOUNT,
    LISTINGS, EDGE, MINE
  };
})();
