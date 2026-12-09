/* 첫 화면 제품 모형의 배포 목록. faker(고정 시드)로 배포자 이름·커밋 번호·소요 시간·시각을 뽑는다.
   기준 시각은 2026-12-04(금) 14:00 KST 로 고정해, 언제 열어도 같은 화면이 나온다.

   시나리오(주소의 ?scenario=)
     기본   배포 8건. 운영·스테이징·미리보기 환경과 성공·실패·빌드 중·취소가 섞여 있다
     empty  아직 배포가 없다
     error  배포 목록을 불러오지 못했다
     long   서비스 이름과 커밋 메시지가 아주 길고 빌드가 한 시간을 넘는다 */
(() => {
  const NOW = Date.parse("2026-12-04T14:00:00+09:00");
  const MIN = 60000;
  const SERVICES = ["web", "api", "worker", "admin"];
  const MESSAGES = [
    "주문 목록에 쪽 넘김 더하기", "결제 웹훅 재시도 간격 늘리기", "상품 사진 크기 줄이기", "로그인 세션 만료 고치기",
    "배송 조회 캐시 30초로", "관리자 권한 검사 옮기기", "검색 색인 다시 만들기", "의존성 판 올리기"
  ];
  const LONG_SERVICE = "settlement-batch-worker-seoul-region-primary";
  const LONG_MESSAGE = "정산 배치가 월말 마감 때 같은 거래를 두 번 읽던 문제를 고치고, 실패한 묶음만 다시 돌리는 재시도 경로와 경고 알림 기준을 함께 바꿈";
  /* 차례마다 정해 둔 환경·상태: 첫 줄은 지금 빌드 중, 셋째는 실패, 여섯째는 취소 */
  const ENVS = ["미리보기", "운영", "스테이징", "운영", "미리보기", "스테이징", "운영", "미리보기"];
  const STATES = ["building", "ok", "failed", "ok", "ok", "canceled", "ok", "ok"];

  function rows(scenario) {
    if (scenario === "empty" || scenario === "error") return [];
    const f = window.SampleFaker.faker;
    f.seed(20261204);
    const list = [];
    let t = NOW - 6 * MIN;
    for (let i = 0; i < 8; i++) {
      const long = scenario === "long" && i === 1;
      list.push({
        service: long ? LONG_SERVICE : SERVICES[i % SERVICES.length],
        env: ENVS[i],
        commit: f.string.hexadecimal({ length: 7, casing: "lower", prefix: "" }),
        message: long ? LONG_MESSAGE : MESSAGES[i],
        state: STATES[i],
        seconds: STATES[i] === "building" ? null : long ? 3900 + f.number.int({ min: 0, max: 600 }) : f.number.int({ min: 28, max: 190 }),
        by: f.person.lastName() + f.person.firstName(),
        at: t,
        checked: i === 2
      });
      t -= f.number.int({ min: 12, max: 140 }) * MIN;
    }
    return list;
  }

  window.SampleDeploys = { rows, NOW };
})();
