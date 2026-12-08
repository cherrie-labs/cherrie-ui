/* 예시 데이터 생성기. 글은 posts.js 에 손으로 쓴 것을 그대로 쓰고,
   faker(고정 시드)로는 댓글 쓴 사람 이름과 댓글 시각만 흩뿌린다. 같은 시나리오는 언제 열어도 같은 데이터다.

   시나리오(주소의 ?scenario=)
     기본    2026-12-04(금) 14:00, 글 26편
     empty   블로그를 막 열어 글이 0편
     error   글을 불러오지 못함 */
(() => {
  const C = window.BlogCatalog, K = window.BlogComments;
  const HOUR = 3600000, DAY = 24 * HOUR;
  const SCENARIOS = {
    "default": { now: "2026-12-04T14:00:00+09:00" },
    empty: { now: "2026-12-04T14:00:00+09:00", empty: true },
    error: { now: "2026-12-04T14:00:00+09:00", fail: true }
  };

  /* 본문 글자 수로 읽는 시간을 센다. 한국어 글은 1분에 500자쯤 읽는다고 본다. 코드는 절반 속도. */
  function textOf(block) {
    const t = block[0];
    if (t === "ul" || t === "ol") return block[1].join(" ");
    if (t === "code") return block[3];
    if (t === "table") return `${block[1].join(" ")} ${block[2].map(r => r.join(" ")).join(" ")}`;
    if (t === "img") return block[3] || "";
    if (t === "hr") return "";
    return block[1];
  }
  function chars(s) { return String(s).replace(/\s+/g, "").length; }
  function readMinutes(post) {
    let n = 0;
    post.body.forEach(b => { n += b[0] === "code" ? chars(textOf(b)) * 2 : chars(textOf(b)); });
    (post.notes || []).forEach(s => { n += chars(s); });
    return Math.max(1, Math.round(n / 500));
  }

  function makeComments(f, post, NOW) {
    const start = Date.parse(post.date) + HOUR;
    const end = Math.min(NOW, start + 75 * DAY);
    const times = [];
    for (let i = 0; i < post.comments; i++) times.push(f.number.int({ min: start, max: end }));
    times.sort((a, b) => a - b);
    const list = times.map((t, i) => {
      const c = {
        id: `${post.id}-c${i + 1}`,
        name: f.person.lastName() + f.person.firstName(),
        at: t,
        text: f.helpers.arrayElement(K.COMMENTS),
        replies: []
      };
      if (f.number.float({ min: 0, max: 1 }) < 0.35) {
        const n = f.number.int({ min: 1, max: 3 });
        let at = t;
        for (let j = 0; j < n; j++) {
          at = f.number.int({ min: at + 10 * 60000, max: Math.max(at + 10 * 60000, Math.min(NOW, at + 3 * DAY)) });
          const mine = j === 0 ? f.datatype.boolean() : f.number.float({ min: 0, max: 1 }) < 0.3;
          c.replies.push({
            id: `${c.id}-r${j + 1}`,
            name: mine ? C.AUTHOR.name : f.person.lastName() + f.person.firstName(),
            author: mine, at,
            text: f.helpers.arrayElement(K.REPLIES)
          });
        }
      }
      return c;
    });
    /* 댓글이 많은 글에 긴 이름·긴 댓글·끊을 곳 없는 주소를 넣는다 */
    if (post.id === "new-laptop" && list.length > 6) {
      list[1].name = K.EDGE.longName;
      list[3].text = K.EDGE.longComment;
      list[5].text = K.EDGE.longUrl;
    }
    return list;
  }

  function build(name) {
    const sc = SCENARIOS[name] || SCENARIOS["default"];
    const NOW = Date.parse(sc.now);
    const f = window.SampleFaker.faker;
    const posts = sc.empty ? [] : C.POSTS.map((p, i) => {
      f.seed(20261204 + i * 101);
      const comments = makeComments(f, p, NOW);
      return Object.assign({}, p, {
        ts: Date.parse(p.date),
        minutes: readMinutes(p),
        commentList: comments,
        commentCount: comments.reduce((s, c) => s + 1 + c.replies.length, 0)
      });
    }).sort((a, b) => b.ts - a.ts);

    const tagCount = {};
    posts.forEach(p => { p.tags.forEach(t => { tagCount[t] = (tagCount[t] || 0) + 1; }); });
    const tags = Object.keys(tagCount).map(t => ({
      name: t,
      count: tagCount[t]
    }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "ko"));

    return {
      NOW, scenario: SCENARIOS[name] ? name : "default",
      blog: C.BLOG, author: C.AUTHOR,
      posts, tags,
      byId: posts.reduce((m, p) => { m[p.id] = p; return m; }, {})
    };
  }

  /* 화면은 이 함수 하나로 데이터를 받는다. 서버 응답처럼 조금 늦게 오고, error 시나리오는 실패한다. */
  function load(name) {
    const sc = SCENARIOS[name] || SCENARIOS["default"];
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (sc.fail) reject(new Error("글 서버가 응답하지 않습니다\u2060(오류\u00a0503)."));
        else resolve(build(name));
      }, 300);
    });
  }

  window.BlogData = { load, build, SCENARIOS: Object.keys(SCENARIOS) };
})();
