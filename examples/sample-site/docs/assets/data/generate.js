/* 문서 사이트의 예시 데이터. 변경 기록의 버전·변경 내용은 손으로 적고,
   기여한 사람 이름과 PR 번호만 faker(고정 시드)로 흩뿌린다. 언제 열어도 같은 값이다.

   시나리오(주소의 ?scenario=)
     기본    2026-12-04(금) 14:00
     error   문서를 불러오지 못함(다시 시도해도 실패) */
(() => {
  const SCENARIOS = {
    "default": { now: "2026-12-04T14:00:00+09:00" },
    error: { now: "2026-12-04T14:00:00+09:00", fail: true }
  };

  /* 버전별 변경. kind: added 추가, changed 바뀜, fixed 고침, deprecated 쓰지 않음, removed 없앰 */
  const RELEASES = [
    { version: "3.3", date: null, next: true, title: "다음 버전(개발 중)", changes: [
      { kind: "added", text: "알림을 한꺼번에 미루는 snoozeAll 함수를 시험하고 있습니다." }
    ] },
    { version: "3.2", date: "2026-11-24T11:00:00+09:00", changes: [
      { kind: "added", text: "scheduleRecurringReminderWithTimezoneAwareness 를 더했습니다. 시간대가 바뀌는 날에도 정한 벽시계 시각에 보냅니다." },
      { kind: "fixed", text: "탭을 오래 닫아 두었다가 열면 지난 알림이 한꺼번에 뜨던 문제를 고쳤습니다. 이제 가장 최근 것 하나만 보냅니다." },
      { kind: "fixed", text: "channel 에 빈 배열을 넘기면 오류 없이 조용히 끝나던 것을 ItdaInvalidChannelError 로 알립니다." }
    ] },
    { version: "3.1", date: "2026-09-02T10:30:00+09:00", changes: [
      { kind: "added", text: "configure({ quietHours }) 로 조용한 시간을 정합니다." },
      { kind: "deprecated", text: "setQuietHours 는 더 이상 쓰지 않습니다. 4.0 에서 없앱니다." },
      { kind: "changed", text: "retry 의 기본값이 3회, 지수 간격으로 바뀌었습니다(이전: 1회)." }
    ] },
    { version: "3.0", date: "2026-05-18T09:00:00+09:00", breaking: true, changes: [
      { kind: "changed", text: "모든 함수가 Promise 를 돌려줍니다. 콜백 인자를 받던 2.x 방식은 없앴습니다." },
      { kind: "removed", text: "remind() 별칭을 없앴습니다. createReminder 를 씁니다." },
      { kind: "added", text: "onDelivered 로 보낸 뒤의 결과를 받습니다." }
    ] },
    { version: "2.4", date: "2025-12-09T15:00:00+09:00", changes: [
      { kind: "fixed", text: "Safari 에서 권한 요청 창이 두 번 뜨던 문제를 고쳤습니다." },
      { kind: "deprecated", text: "2.x 는 2026-06-30 에 지원을 마칩니다." }
    ] }
  ];

  function build(name) {
    const sc = SCENARIOS[name] || SCENARIOS["default"];
    const f = window.SampleFaker.faker;
    f.seed(20261204);
    let pr = 412;
    const releases = RELEASES.map(r => {
      const people = f.helpers.multiple(() => f.person.lastName() + f.person.firstName(), { count: { min: 2, max: 5 } });
      const changes = r.changes.map(c => {
        pr -= f.number.int({ min: 4, max: 23 });
        return { kind: c.kind, text: c.text, pr: r.next ? null : pr };
      });
      return {
        version: r.version, title: r.title || null, next: !!r.next, breaking: !!r.breaking,
        at: r.date ? new Date(r.date).getTime() : null, changes, people
      };
    });
    return { NOW: new Date(sc.now).getTime(), releases };
  }

  /* 화면은 이 함수 하나로 데이터를 받는다. 서버 응답처럼 조금 늦게 오고, error 시나리오는 실패한다. */
  function load(name) {
    const sc = SCENARIOS[name] || SCENARIOS["default"];
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (sc.fail) reject(new Error("문서 서버가 응답하지 않습니다(오류\u00a0503)."));
        else resolve(build(name));
      }, 350);
    });
  }

  window.DocsData = { load, build };
})();
