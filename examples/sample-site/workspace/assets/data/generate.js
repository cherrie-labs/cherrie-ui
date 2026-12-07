/* 예시 데이터 생성기. faker(고정 시드)로 팀원 이름·시각·난수를 뽑고, 이슈마다
   만든 날 → 배정 → 상태 변화 → 댓글 순서로 활동 기록을 만든다. 같은 팀·시나리오는 언제 열어도 같은 데이터다.

   시나리오(주소의 ?scenario=)
     기본   2026-12-04(금) 14:00 KST, 이슈 140건(모바일 앱팀)·90건(웹 플랫폼팀)
     empty  팀을 막 만든 상태. 팀원은 나 하나, 이슈 0건
     error  이슈를 불러오지 못함
     huge   이슈 약 600건
   팀(주소의 ?team=)  app(기본) · web */
(() => {
  const C = window.SampleCatalog;
  const HOUR = 3600000, DAY = 24 * HOUR, KST = 9 * HOUR;
  const NOW_ISO = "2026-12-04T14:00:00+09:00";
  const SCENARIOS = {
    "default": { volume: 1 },
    empty: { volume: 0 },
    error: { volume: 1, fail: true },
    huge: { volume: 600 }
  };

  /* KST 기준 날짜 계산. 브라우저 시간대와 상관없이 같은 값을 낸다. */
  function kst(t) { return new Date(t + KST); }
  function dayStart(t) { const d = kst(t); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - KST; }
  function isoDay(t) { return kst(t).toISOString().slice(0, 10); }
  function weekday(t) { return kst(t).getUTCDay(); }
  function dayOffset(NOW, n) { return isoDay(dayStart(NOW) + n * DAY + 12 * HOUR); }
  function isoToTime(iso) { return Date.parse(`${iso}T00:00:00+09:00`); }

  function weightedBy(f, list, key) {
    return f.helpers.weightedArrayElement(list.map(x => ({
      weight: x[key],
      value: x
    })));
  }

  function emailOf(f) {
    const local = f.string.alpha({ length: { min: 4, max: 8 }, casing: "lower" }) + (f.datatype.boolean() ? f.number.int({ min: 1, max: 99 }) : "");
    return `${local}@${C.EMAIL_DOMAIN}`;
  }

  function person(f) { return f.person.lastName() + f.person.firstName(); }

  /* 나: 두 팀에 같은 사람이다. 시드를 따로 잡는다. */
  function makeMe(f, NOW) {
    f.seed(7);
    return { id: "me", name: person(f), email: emailOf(f), role: "관리자", tz: "Asia/Seoul", place: "서울", joinedAt: NOW - 400 * DAY, lastActive: NOW - 2 * 60000, me: true };
  }

  function makeMembers(f, team, NOW, me, empty) {
    const list = [me];
    if (empty) return list;
    const n = team.id === "app" ? 9 : 7;
    for (let i = 1; i < n; i++) {
      list.push({
        id: `m${i}`, name: person(f), email: emailOf(f),
        role: i === 1 ? "관리자" : i === n - 1 ? "게스트" : "멤버",
        tz: "Asia/Seoul", place: "서울",
        joinedAt: NOW - f.number.int({ min: 20, max: 700 }) * DAY,
        lastActive: NOW - f.number.int({ min: 3, max: 60 * 30 }) * 60000
      });
    }
    /* 다른 시간대 팀원 둘, 긴 이름 하나 */
    list[3] = Object.assign({}, list[3], { tz: C.REMOTE[0].tz, place: C.REMOTE[0].place });
    list[5] = Object.assign({}, list[5], { tz: C.REMOTE[1].tz, place: C.REMOTE[1].place, lastActive: NOW - 9 * HOUR });
    if (team.id === "app") list[6] = Object.assign({}, list[6], { name: C.EDGE.longName });
    return list;
  }

  function makeInvites(f, NOW, empty) {
    if (empty) return [{ email: emailOf(f), role: "멤버", invitedAt: NOW - 20 * 60000 }];
    return [
      { email: emailOf(f), role: "멤버", invitedAt: NOW - 26 * HOUR },
      { email: emailOf(f), role: "게스트", invitedAt: NOW - 9 * DAY }
    ];
  }

  /* 이슈 하나: 만든 날·상태·담당·마감·하위 작업·댓글·활동 기록 */
  function makeIssue(f, team, members, NOW) {
    const people = members.filter(m => m.role !== "게스트");
    const tpl = f.helpers.arrayElement(C.TEMPLATES);
    const area = f.helpers.arrayElement(team.areas);
    const created = NOW - f.number.int({ min: 2, max: 120 * 24 }) * HOUR;
    const ageDays = (NOW - created) / DAY;
    const labels = tpl.labels.slice();
    if (f.number.float({ min: 0, max: 1 }) < 0.45) labels.push(f.helpers.arrayElement(team.platforms));
    const doneW = Math.min(60, ageDays * 0.9);
    const status = f.helpers.weightedArrayElement([
      { weight: 45, value: "할 일" }, { weight: 20, value: "진행 중" }, { weight: 10, value: "검토 중" }, { weight: 8 + doneW, value: "완료" }
    ]);
    const priority = f.helpers.weightedArrayElement([{ weight: 6, value: "긴급" }, { weight: 22, value: "높음" }, { weight: 52, value: "보통" }, { weight: 20, value: "낮음" }]);
    const reporter = f.helpers.arrayElement(members);
    const assignee = f.number.float({ min: 0, max: 1 }) < 0.12 ? null : f.helpers.arrayElement(people).id;
    let due = null;
    if (f.number.float({ min: 0, max: 1 }) < 0.72) {
      due = status === "완료"
        ? dayOffset(NOW, -f.number.int({ min: 0, max: Math.max(1, Math.floor(ageDays)) }))
        : dayOffset(NOW, f.number.int({ min: -10, max: 38 }));
    }
    const steps = f.number.float({ min: 0, max: 1 }) < 0.3 ? [] : C.SUBTASKS[tpl.kind];
    const doneSteps = { "할 일": f.number.int({ min: 0, max: 1 }), "진행 중": Math.max(1, steps.length - 2), "검토 중": steps.length - 1, "완료": steps.length }[status];
    const subtasks = steps.map((s, i) => ({
      title: s,
      done: i < doneSteps
    }));

    const iss = {
      team: team.id, project: weightedBy(f, team.projects, "weight").id, title: tpl.t.replace("{a}", area), area, kind: tpl.kind,
      status, priority, assignee, reporter: reporter.id, due, labels,
      created, subtasks, comments: [], events: []
    };

    /* 활동 기록: 만들기 → 배정 → 상태 변화. 댓글은 그 사이 아무 때나. */
    const span = NOW - created;
    ev(iss, created, reporter.id, "created", "이슈를 만들었습니다");
    if (assignee) ev(iss, created + Math.min(span * 0.05, 2 * HOUR), reporter.id, "assign", `담당자를 ${nameOf(members, assignee)} 님으로 정했습니다`);
    const path = C.STATUS_ORDER.slice(1, C.STATUS_ORDER.indexOf(status) + 1);
    path.forEach((s, i) => {
      /* 마지막 변화는 최근일 수도 있게, 앞 단계는 그 사이에 고르게 */
      const at = i === path.length - 1 ? created + span * f.number.float({ min: 0.55, max: 0.998 })
        : created + span * (0.2 + 0.35 * (i + 1) / path.length) * f.number.float({ min: 0.8, max: 1 });
      ev(iss, at, assignee || reporter.id, "status", `「${s}」 상태로 바꿨습니다`, s);
    });
    const nc = f.helpers.weightedArrayElement([{ weight: 35, value: 0 }, { weight: 30, value: 1 }, { weight: 20, value: 2 }, { weight: 15, value: 4 }]);
    for (let c = 0; c < nc; c++) {
      const at = created + span * f.number.float({ min: 0.1, max: 1 });
      const who = f.helpers.arrayElement(members).id;
      iss.comments.push({ who, at, text: f.helpers.arrayElement(C.COMMENTS) });
      ev(iss, at, who, "comment", "댓글을 남겼습니다");
    }
    iss.comments.sort((a, b) => a.at - b.at);
    return iss;
  }

  function ev(iss, at, who, type, text, status) {
    iss.events.push({ at: Math.round(at), who, type, text, status: status || null });
  }
  function nameOf(members, id) { for (let i = 0; i < members.length; i++) if (members[i].id === id) return members[i].name; return "알 수 없는 사람"; }

  function finish(iss) {
    iss.events.sort((a, b) => b.at - a.at);
    iss.updated = iss.events.length ? iss.events[0].at : iss.created;
    return iss;
  }

  /* 화면에서 늘 보여야 하는 경우를 조건이 맞는 이슈에 더한다 */
  function ensure(issues, NOW, members) {
    function open(i) { return i.status !== "완료"; }
    function take(n, pred, apply) {
      let have = 0;
      for (let i = 0; i < issues.length && have < n; i++) if (pred(issues[i])) { apply(issues[i]); have++; }
    }
    const mine = i => { i.assignee = "me"; };
    const used = {};
    function fresh(pred) { return i => !used[i.key] && pred(i); }
    function mark(fn) { return i => { used[i.key] = true; fn(i); }; }
    take(2, fresh(i => open(i) && i.status !== "검토 중"), mark(i => { mine(i); i.due = dayOffset(NOW, 0); }));
    take(4, fresh(open), mark(i => { mine(i); i.due = dayOffset(NOW, [1, 2, 2, 1][Object.keys(used).length % 4]); }));
    take(2, fresh(i => open(i) && i.status !== "검토 중"), mark(i => { mine(i); i.due = dayOffset(NOW, -3 - Object.keys(used).length % 4); i.priority = "높음"; }));
    take(3, fresh(open), mark(i => { mine(i); }));
    /* 긴 제목: 내 이슈, 진행 중 */
    take(1, fresh(i => i.status === "진행 중"), mark(i => { i.title = C.EDGE.longTitle; i.area = "결제"; i.kind = "bug"; mine(i); i.priority = "긴급"; i.due = dayOffset(NOW, 1); i.labels = ["버그", "Android"]; }));
    /* 라벨 많은 이슈 */
    take(1, fresh(open), mark(i => { i.labels = C.EDGE.manyLabels.slice(); i.priority = "높음"; }));
    /* 담당자 없고 마감 지난 긴급 이슈 */
    take(1, fresh(i => i.status === "할 일"), mark(i => { i.assignee = null; i.priority = "긴급"; i.due = dayOffset(NOW, -2); }));
    /* 담당자가 바뀐 이슈들은 배정 기록을 맞춘다 */
    issues.forEach(i => {
      const a = i.events.filter(e => e.type === "assign")[0];
      if (a && i.assignee) a.text = `담당자를 ${nameOf(members, i.assignee)} 님으로 정했습니다`;
      if (!i.assignee) i.events = i.events.filter(e => e.type !== "assign");
      if (!a && i.assignee) ev(i, i.created + HOUR, i.reporter, "assign", `담당자를 ${nameOf(members, i.assignee)} 님으로 정했습니다`);
    });
  }

  function build(name, teamId) {
    const sc = SCENARIOS[name] || SCENARIOS["default"];
    const team = C.TEAMS.filter(t => t.id === teamId)[0] || C.TEAMS[0];
    const NOW = new Date(NOW_ISO).getTime();
    const f = window.SampleFaker.faker;
    f.setDefaultRefDate(NOW);
    const me = makeMe(f, NOW);
    f.seed(team.seed);
    const empty = sc.volume === 0;
    const members = makeMembers(f, team, NOW, me, empty);
    const invites = makeInvites(f, NOW, empty);
    const count = empty ? 0 : sc.volume === 1 ? team.volume : sc.volume;
    let issues = [];
    for (let i = 0; i < count; i++) issues.push(makeIssue(f, team, members, NOW));
    issues.sort((a, b) => a.created - b.created);
    issues.forEach((x, i) => { x.key = `${team.prefix}-${i + 1}`; x.num = i + 1; });
    /* 최근 이슈부터 훑으며 어려운 경우를 채운다 */
    const recentFirst = issues.slice().reverse();
    if (issues.length) ensure(recentFirst, NOW, members);
    issues = issues.map(finish);

    return {
      NOW, today: isoDay(NOW), scenario: SCENARIOS[name] ? name : "default",
      team, teams: C.TEAMS, me, members, invites, issues,
      helpers: { isoDay, dayStart, dayOffset(n) { return dayOffset(NOW, n); }, weekday, isoToTime, DAY, HOUR }
    };
  }

  /* 화면은 이 함수 하나로 데이터를 받는다. 서버 응답처럼 조금 늦게 오고, error 시나리오는 실패한다. */
  function load(name, teamId) {
    const sc = SCENARIOS[name] || SCENARIOS["default"];
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (sc.fail) reject(new Error("이슈 서버가 응답하지 않습니다(오류\u00a0503)."));
        else resolve(build(name, teamId));
      }, 350);
    });
  }

  window.SampleData = { load, build, SCENARIOS: Object.keys(SCENARIOS) };
})();
