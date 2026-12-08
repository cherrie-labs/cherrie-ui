/* 예시 데이터 생성기. 글과 댓글 문장은 catalog.js 의 손으로 쓴 목록에서 가져오고,
   faker(고정 시드)는 시각·조회 수·추천 수·댓글 수와 누가 댓글을 다는지 흩뿌리는 데만 쓴다.
   같은 시나리오는 언제 열어도 같은 데이터다.

   시나리오(주소의 ?scenario=)
     기본    2026-12-04(금) 14:00
     empty   게시판을 막 열어 글이 0개
     error   게시판을 불러오지 못함 */
(() => {
  const C = window.CommunityCatalog;
  const MIN = 60000, HOUR = 60 * MIN, DAY = 24 * HOUR, KST = 9 * HOUR;
  const SCENARIOS = {
    "default": { now: "2026-12-04T14:00:00+09:00" },
    empty: { now: "2026-12-04T14:00:00+09:00", empty: true },
    error: { now: "2026-12-04T14:00:00+09:00", fail: true }
  };

  function dayStart(t) { const d = new Date(t + KST); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - KST; }
  function hash(s) { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }

  /* 목록에서 차례로 꺼내되, 섞은 순서로 돌아 같은 문장이 붙어 나오지 않게 한다 */
  function cycler(f, list) {
    let order = f.helpers.shuffle(list.slice()), i = 0;
    return () => { const v = order[i % order.length]; i++; if (i % order.length === 0) order = f.helpers.shuffle(list.slice()); return v; };
  }

  function commentCount(f, p) {
    if (p.c != null) return p.c;
    return f.helpers.weightedArrayElement([
      { weight: 10, value: f.number.int({ min: 1, max: 3 }) },
      { weight: 45, value: f.number.int({ min: 4, max: 12 }) },
      { weight: 35, value: f.number.int({ min: 13, max: 26 }) },
      { weight: 10, value: f.number.int({ min: 27, max: 48 }) }
    ]);
  }

  /* 댓글 n개(답글 포함)를 만든다. 답글은 한 단계까지(깊이 2). */
  function makeComments(f, p, n, NOW, people) {
    const out = [];
    let total = 0;
    let k = 0;
    const pool = p.cm || (p.id === "p18" ? C.NANUM : (C.COMMENTS[p.b] || []).concat(C.COMMENTS.any));
    const text = cycler(f, pool), reply = cycler(f, p.id === "p18" ? C.NANUM_REPLIES : C.REPLIES), authorReply = cycler(f, C.AUTHOR_REPLIES);
    const others = people.filter(m => m.id !== p.by && m.id !== "admin");
    const span = Math.max(30 * MIN, Math.min(NOW - p.ts - 10 * MIN, 9 * DAY));
    const times = [];
    for (let i = 0; i < n; i++) times.push(p.ts + 5 * MIN + Math.round(f.number.float({ min: 0, max: 1 }) ** 1.6 * span));
    times.sort((a, b) => a - b);
    function who() { return f.number.float({ min: 0, max: 1 }) < 0.035 ? "gone" : f.helpers.arrayElement(others).id; }
    while (total < n) {
      const at = times[total];
      const c = { id: `${p.id}-c${++k}`, by: who(), at, text: text(), likes: f.helpers.weightedArrayElement([{ weight: 70, value: 0 }, { weight: 25, value: f.number.int({ min: 1, max: 5 }) }, { weight: 5, value: f.number.int({ min: 6, max: 30 }) }]), replies: [] };
      total++;
      const left = n - total;
      const r = Math.min(left, f.helpers.weightedArrayElement([{ weight: 58, value: 0 }, { weight: 26, value: 1 }, { weight: 11, value: 2 }, { weight: 5, value: f.number.int({ min: 3, max: 6 }) }]));
      for (let j = 0; j < r; j++) {
        const mine = f.number.float({ min: 0, max: 1 }) < 0.4;
        const rt = Math.max(times[total], c.at + 2 * MIN);
        c.replies.push({ id: `${c.id}-r${j + 1}`, by: mine ? p.by : who(), at: rt, text: mine ? authorReply() : reply(), likes: f.number.int({ min: 0, max: 3 }), parent: c.id });
        total++;
      }
      /* 답글이 달린 댓글 일부는 지워진 자리로 남는다 */
      if (c.replies.length && f.number.float({ min: 0, max: 1 }) < 0.12) c.deleted = true;
      out.push(c);
    }
    /* 첫 화면에서 보이도록 정해 둔 자리: 많은 댓글 글과 라이딩 후기의 두 번째 댓글은 지워진 댓글 */
    if ((p.id === "p18" || p.id === "p02") && out[1]) {
      out[1].deleted = true;
      if (!out[1].replies.length && out[2] && out[2].replies.length === 0) {
        const moved = out.splice(2, 1)[0];
        moved.parent = out[1].id; moved.id = `${out[1].id}-r1`; moved.text = reply();
        moved.at = Math.max(moved.at, out[1].at + 2 * MIN);
        out[1].replies.push(moved);
      }
    }
    return out;
  }

  function build(name) {
    const sc = SCENARIOS[name] || SCENARIOS["default"];
    const NOW = Date.parse(sc.now);
    const f = window.SampleFaker.faker;
    f.seed(20261204);

    const members = C.MEMBERS.map(m => Object.assign({}, m, { joinedAt: NOW - m.joinedDaysAgo * DAY - f.number.int({ min: 0, max: 600 }) * MIN, leftAt: m.withdrawn ? NOW - m.leftDaysAgo * DAY : null }));
    const byMember = {};
    members.forEach(m => { byMember[m.id] = m; });
    const people = members.filter(m => !m.withdrawn);

    const all = sc.empty ? [] : C.POSTS.map((src, i) => {
      f.seed(20261204 + hash(src.id));
      const ts = Math.round((NOW - src.ago * DAY - (src.ago >= 1 ? f.number.int({ min: 0, max: 300 }) * MIN : 0)) / MIN) * MIN;
      const p = Object.assign({}, src, { ts });
      const age = (NOW - ts) / DAY;
      p.views = p.id === "p18" ? 4812 : Math.round(f.number.int({ min: 30, max: 160 }) * (1 + Math.min(age, 20) / 5) + (p.pin ? 900 : 0));
      p.likes = p.id === "p18" ? 86 : p.id === "p15" ? 0 : f.helpers.weightedArrayElement([{ weight: 30, value: f.number.int({ min: 0, max: 3 }) }, { weight: 55, value: f.number.int({ min: 4, max: 18 }) }, { weight: 15, value: f.number.int({ min: 19, max: 64 }) }]);
      p.liked = p.by !== "me" && f.number.float({ min: 0, max: 1 }) < 0.2;
      p.comments = makeComments(f, p, commentCount(f, p), NOW, people);
      p.commentCount = p.comments.reduce((s, c) => s + 1 + c.replies.length, 0);
      if (p.ev) p.ev = Object.assign({}, p.ev, { start: dayStart(NOW) + p.ev.inDays * DAY + Number(p.ev.at.slice(0, 2)) * HOUR + Number(p.ev.at.slice(3)) * MIN });
      return p;
    });
    all.sort((a, b) => b.ts - a.ts);

    const byId = {};
    all.forEach(p => { byId[p.id] = p; });
    const notices = all.filter(p => p.pin);
    const posts = all.filter(p => !p.pin);

    /* 사람별 활동: 쓴 글, 쓴 댓글(어느 글에 달았나), 받은 추천 */
    const activity = {};
    members.forEach(m => { activity[m.id] = { posts: [], comments: [], likes: 0 }; });
    all.forEach(p => {
      activity[p.by].posts.push(p);
      activity[p.by].likes += p.likes;
      p.comments.forEach(c => {
        [c].concat(c.replies).forEach(x => {
          if (x.deleted) return;
          activity[x.by].comments.push({ c: x, post: p });
          activity[x.by].likes += x.likes;
        });
      });
    });
    Object.keys(activity).forEach(k => { activity[k].comments.sort((a, b) => b.c.at - a.c.at); });

    return {
      NOW, scenario: SCENARIOS[name] ? name : "default",
      boards: C.BOARDS, heads: C.HEADS, members, byMember, me: byMember.me,
      posts, notices, byId, activity,
      events: posts.filter(p => p.ev && p.ev.start > NOW).sort((a, b) => a.ev.start - b.ev.start)
    };
  }

  /* 화면은 이 함수 하나로 데이터를 받는다. 서버 응답처럼 조금 늦게 오고, error 시나리오는 실패한다. */
  function load(name) {
    const sc = SCENARIOS[name] || SCENARIOS["default"];
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (sc.fail) reject(new Error("게시판 서버가 응답하지 않습니다\u2060(오류\u00a0503)."));
        else resolve(build(name));
      }, 350);
    });
  }

  window.CommunityData = { load, build, SCENARIOS: Object.keys(SCENARIOS), helpers: { dayStart, DAY, HOUR, MIN } };
})();
