// data 묶음(7단계)의 React 시범: Timestamp·Stat·MetadataList·Timer. 지금 미리보기(components/<부품>/preview.html)의 본문을 스타일 입힌 React 부품으로 옮겼다.
// 장면 시험(tools/headless/scenarios.mjs)이 미리보기와 같은 선택자로 누르도록 id·data-* 속성도 미리보기와 같게 둔다.
// 뿌리의 data-cherrie 는 React 에서 동작에 쓰이지 않는다. 장면의 관찰(observe)이 미리보기와 같은 선택자로 찾게 하는 표시일 뿐이다.
import * as React from 'react';
import { Timestamp, Stat, MetadataList, Timer, icon } from '../../../src/react/index.js';
import { createFormat } from '../../../src/headless/core/index.js';

const { useState } = React;

/** 장면 시험의 고정 시각(tools/headless/scenarios.mjs 의 CLOCKS). 서버 그리기와 수화가 같은 datetime 을 쓰게 한다 */
const DEMO_NOW = Date.parse('2026-12-10T10:00:00+09:00');

/* ── Timestamp ── */
const ACTIVITY = [['새 주문이 들어왔습니다', 0], ['결제가 완료됐습니다', 180000], ['배송이 시작됐습니다', 7500000], ['리뷰가 등록됐습니다', 100000000], ['쿠폰이 만료됐습니다', 864000000]];
const TIME_RE = /(\d{4}-\d{2}-\d{2}(?: \d{2}:\d{2})?|\d{2}-\d{2} \d{2}:\d{2})/;

/** 장면이 요소로 명령형 API 를 찾게(CherrieHeadless.get(el)) 요소 → API 를 모은다 */
const byEl = new WeakMap();
/** demos.jsx 가 window.CherrieHeadless(id 로 찾기)를 둔 뒤에 부른다. import 가 먼저 평가되므로 모듈 맨 위에서 하지 않는다 */
function lookupByElement() {
  if (typeof window === 'undefined' || !window.CherrieHeadless) return;
  const byId = window.CherrieHeadless.get;
  window.CherrieHeadless = { get: x => (typeof x === 'string' ? byId(x) : (byEl.get(x) && byEl.get(x).current) || null) };
}

/** 글자는 코어가 붙은 뒤에 센다. 서버 그리기에서는 빈 <time datetime> 이다 */
function Stamp({ iso, format, body }) {
  const api = React.useRef(null);
  const own = React.useCallback(el => { if (el) byEl.set(el, api); }, []);
  return (
    <Timestamp datetime={iso} format={format} apiRef={api}>
      <Timestamp.Root ref={own} dateTime={iso} data-style={format} size={body ? "body" : undefined} data-cherrie="timestamp" />
    </Timestamp>
  );
}

/** 옛 스크립트(차트·배지)가 꾸미는 남의 부품은 브라우저에서만 그린다. 서버 HTML 을 수화 전에 옛 스크립트가 바꿔 수화가 어긋나지 않게 */
function ClientOnly({ children }) {
  const [on, setOn] = useState(false);
  React.useEffect(() => setOn(true), []);
  return on ? children : null;
}

function TimestampDemo() {
  const [rows, setRows] = useState(() => ACTIVITY.map(([title, ago], i) => ({ id: i, title, at: DEMO_NOW - ago })));
  const styled = new Date(DEMO_NOW - 5400000).toISOString();
  const f = createFormat();
  const now = new Date(DEMO_NOW);
  const v = new Date(DEMO_NOW - 3 * 3600000 - 20 * 60000);
  const table = [
    ['date(v, "short")', f.date(v, 'short')], ['date(v, "datetime")', f.date(v, 'datetime')],
    ['date(v, "full")', f.date(v, 'full')], ['date(v, "long")', f.date(v, 'long')], ['date(v, "time")', f.date(v, 'time')],
    ['relative(v)', f.relative(v, now)], ['relative(v, now)', f.relative(v, new Date(v.getTime() - 120000))],
    ['relative(2일 전)', f.relative(DEMO_NOW - 2 * 86400000, now)], ['relative(400일 전)', f.relative(DEMO_NOW - 400 * 86400000, now)],
    ['number(1234567.891, {decimals: 1})', f.number(1234567.891, { decimals: 1 })],
    ['percent(0.256, {decimals: 1})', f.percent(0.256, { decimals: 1 })],
    ['currency(12000, "KRW")', f.currency(12000, 'KRW')], ['currency(12.5, "USD")', f.currency(12.5, 'USD')],
    ['bytes(1258291)', f.bytes(1258291)], ['duration(3900000)', f.duration(3900000)], ['duration(200000)', f.duration(200000)],
    ['date("잘못된 값")', f.date('잘못된 값')]
  ];
  return (
    <div className="pv-stack">
      <section data-example="상대 시각 목록">
        <div className="pv-cap">상대 시각 목록 — 하루 안은 방금 · 3분 전 · 2시간 전, 하루가 넘으면 날짜(12월 3일)</div>
        <ul className="cherrie-list cherrie-list--card cherrie-list--divided" id="activity">
          {rows.map(r => (
            <li key={r.id}><div className="cherrie-list__row"><span className="cherrie-list__body"><span className="cherrie-list__title">{r.title}</span></span><span className="cherrie-list__meta"><Stamp iso={new Date(r.at).toISOString()} /></span></div></li>
          ))}
        </ul>
        <div className="cherrie-cluster cherrie-cluster--12 pv-control" style={{ marginTop: 'var(--cherrie-space-12)' }}>
          <button type="button" className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" id="pv-new" onClick={() => setRows(rs => [{ id: rs.length, title: '새 알림이 도착했습니다', at: Date.now() }, ...rs])}>방금 일 추가</button>
          <button type="button" className="cherrie-btn cherrie-btn--text cherrie-btn--sm" id="pv-skip" onClick={() => setRows(rs => rs.map(r => ({ ...r, at: r.at - 60000 })))}>시간을 1분 앞으로</button>
        </div>
      </section>
      <section data-example="꼴 고르기">
        <div className="pv-cap">꼴 고르기 (data-style)</div>
        <div className="cherrie-cluster cherrie-cluster--12" id="styles">
          {['relative', 'short', 'datetime', 'full'].map(s => <Stamp key={s} iso={styled} format={s} body />)}
        </div>
      </section>
      <section data-example="형식 함수 결과표">
        <div className="pv-cap">형식 함수 결과표 (Cherrie.format)</div>
        <div className="cherrie-table-wrap">
          <table className="cherrie-table cherrie-table--compact">
            <caption className="cherrie-sr-only">형식 함수 결과표</caption>
            <thead><tr><th scope="col">호출</th><th scope="col">결과</th></tr></thead>
            <tbody id="format-rows">
              {table.map(([call, out]) => (
                <tr key={call}><td><code className="cherrie-code">{call}</code></td><td className="cherrie-text--tabular">{String(out).split(TIME_RE).map((s, i) => (i % 2 ? <time key={i}>{s}</time> : s))}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

/* ── Stat ── */
const WEEKS = ['11주 전', '10주 전', '9주 전', '8주 전', '7주 전', '6주 전', '5주 전', '4주 전', '3주 전', '2주 전', '지난주', '이번 주'];
const spark = (title, label, y, values) => JSON.stringify({ type: 'sparkline', title, locale: 'ko-KR', x: { key: 'w', type: 'category' }, series: [{ key: 'v', label }], y, data: values.map((v, i) => ({ w: WEEKS[i], v })) });

/** @param {{ useApiFor: (id: string) => any }} deps */
export function dataDemos({ useApiFor }) {
  lookupByElement();
  function StatNum({ id, text, format }) {
    const api = useApiFor(id || `stat-${text}`);
    return <Stat text={text} format={format} apiRef={api}><Stat.Number id={id} data-cherrie="stat" /></Stat>;
  }
  function StatTile({ label, id, text, unit, delta, tone, vs, chart }) {
    return (
      <Stat.Item>
        <Stat.Label>{label}</Stat.Label>
        <Stat.Value><StatNum id={id} text={text} /><Stat.Unit>{unit}</Stat.Unit></Stat.Value>
        <Stat.Delta tone={tone}>{tone ? icon(tone === 'success' ? 'arrow-up' : 'arrow-down') : null}<span>{delta}</span><Stat.Vs>{vs}</Stat.Vs></Stat.Delta>
        <ClientOnly><div className="cherrie-stat__spark" data-cherrie="chart"><script type="application/json" data-chart-spec dangerouslySetInnerHTML={{ __html: chart }} /></div></ClientOnly>
      </Stat.Item>
    );
  }
  function StatDemo() {
    return (
      <div className="pv-stack">
        <div className="pv-row pv-control"><button type="button" className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" id="pv-refresh">새로 고침</button></div>
        <section data-example="지표 묶음">
          <div className="pv-cap">지표 묶음 — 「새로 고침」을 누르면 숫자가 묶음의 꼴로 다시 그려진다</div>
          <Stat.Group>
            <StatTile label="방문자" id="pv-s1" text="1,284" unit="명" delta="12.4%" tone="success" vs="지난주보다" chart={spark('방문자 추이(최근 12주)', '방문자', { format: 'number', unit: '명' }, [980, 1010, 995, 1040, 1080, 1065, 1130, 1160, 1125, 1210, 1240, 1284])} />
            <StatTile label="결제 금액" id="pv-s2" text="3,920,500" unit="원" delta="3.1%" tone="danger" vs="지난주보다" chart={spark('결제 금액 추이(최근 12주)', '결제 금액', { format: 'currency' }, [3520000, 3610000, 3740000, 3690000, 3810000, 3970000, 4050000, 4120000, 4080000, 4030000, 4045000, 3920500])} />
            <StatTile label="처리 대기" id="pv-s3" text="42" unit="건" delta="변화 없음" vs="지난주보다" chart={spark('처리 대기 추이(최근 12주)', '처리 대기', { format: 'number', unit: '건' }, [38, 45, 41, 52, 47, 39, 44, 50, 46, 43, 42, 42])} />
          </Stat.Group>
        </section>
        <section data-example="한 면 묶음 · 줄인 숫자">
          <div className="pv-cap">한 면 묶음(--joined) · 줄인 숫자(data-format="compact")</div>
          <Stat.Group variant="joined" data-format="compact">
            <Stat.Item>
              <Stat.Label>매출</Stat.Label>
              <Stat.Value><StatNum id="pv-j1" text="3,012,345" format="compact" /><Stat.Unit>원</Stat.Unit></Stat.Value>
              <Stat.Delta tone="success">{icon('arrow-up')}<span>8.2%</span><Stat.Vs>지난달 같은 기간보다</Stat.Vs></Stat.Delta>
            </Stat.Item>
            <Stat.Item><Stat.Label>주문</Stat.Label><Stat.Value><StatNum text="42,118" format="compact" /><Stat.Unit>건</Stat.Unit></Stat.Value></Stat.Item>
            <Stat.Item><Stat.Label>객단가</Stat.Label><Stat.Value><StatNum text="71,500" format="compact" /><Stat.Unit>원</Stat.Unit></Stat.Value></Stat.Item>
          </Stat.Group>
        </section>
        <section data-example="600px 미만 끝까지 붙기"><div className="pv-cap">600px 미만 끝까지 붙기 — 한 면 묶음(--joined)은 좌우 테두리 없이 화면 끝까지 붙고 칸은 선으로만 나눈다</div>
          <Stat.Group variant="joined">{[['오늘 주문', 128], ['출고 대기', 18], ['반품 요청', 3]].map(([l, n]) => <Stat.Item key={l}><Stat.Label>{l}</Stat.Label><Stat.Value>{n}</Stat.Value></Stat.Item>)}</Stat.Group>
        </section>
      </div>
    );
  }
  return { Timestamp: TimestampDemo, Stat: StatDemo, MetadataList: MetadataListDemo, Timer: TimerDemo };
}

/* ── MetadataList ── */
const ROWS2 = [['상품명', '주간 기록 노트'], ['결제 금액', '24,000원'], ['주문 일시', '10-17 14:20'], ['연락처', 'orders@example.com']];
function MetadataListDemo() {
  const [receipt, setReceipt] = useState('주문 번호 옆 단추를 누르면 번호를 복사합니다.');
  const M = MetadataList;
  return (
    <div className="pv-stack">
      <section className="pv-section" data-example="가로 배치"><h2 className="pv-cap">주문 상세 · 키와 값을 가로로 배치</h2>
        <M>
          <M.Root orientation="horizontal" className="pv-box" id="order-meta" data-cherrie="metadata-list">
            <M.Item><M.Key>주문 번호</M.Key><M.Detail><M.Value><span>ORD-20261017-20481</span><M.Copy data-copy="ORD-20261017-20481" data-copy-label="주문 번호 복사" /></M.Value></M.Detail></M.Item>
            <M.Item><M.Key>결제 상태</M.Key><M.Detail><ClientOnly><span className="cherrie-badge cherrie-badge--success"><span className="cherrie-badge__dot"></span>결제 완료</span></ClientOnly></M.Detail></M.Item>
            <M.Item><M.Key>주문자</M.Key><M.Detail>김서연</M.Detail></M.Item>
            <M.Item><M.Key>배송지</M.Key><M.Detail>서울특별시 성동구 성수이로 100, 12층 공동 작업실 안내 데스크</M.Detail></M.Item>
            <M.Item><M.Key>요청 사항</M.Key><M.Detail><span className="cherrie-metadata__empty" aria-label="없음">—</span></M.Detail></M.Item>
            <M.Item><M.Key>결제 내역</M.Key><M.Detail><a className="cherrie-link" href="#receipt" id="receipt-link" onClick={() => setReceipt('주간 기록 노트 · 카드 결제 24,000원 · 승인 일시 10-17 14:20')}>영수증 보기</a></M.Detail></M.Item>
          </M.Root>
        </M>
        <p className="pv-result" id="receipt" role="status">{receipt}</p>
      </section>
      <section className="pv-section" data-example="두 열 격자"><h2 className="pv-cap">두 열 격자 · 좁은 화면에서는 한 열로 표시한다</h2>
        <dl className="cherrie-metadata cherrie-metadata--columns pv-box">{ROWS2.map(([k, d]) => <M.Item key={k}><M.Key>{k}</M.Key><M.Detail>{d}</M.Detail></M.Item>)}</dl>
      </section>
      <section className="pv-section" data-example="세로 배치"><h2 className="pv-cap">세로 배치</h2>
        <dl className="cherrie-metadata"><M.Item><M.Key>상품 설명</M.Key><M.Detail>일주일의 기록을 한눈에 정리하는 노트입니다.</M.Detail></M.Item></dl>
      </section>
    </div>
  );
}

/* ── Timer ── */
function TimerToggle() {
  return (
    <Timer.Action className="cherrie-btn cherrie-btn--primary cherrie-btn--sm" data-timer-action="toggle">
      <Timer.When data-timer-when="idle paused ended">{icon('play', 'fill')}</Timer.When>
      <Timer.When data-timer-when="running">{icon('pause', 'fill')}</Timer.When>
      <Timer.When data-timer-when="idle ended">시작</Timer.When>
      <Timer.When data-timer-when="running">멈춤</Timer.When>
      <Timer.When data-timer-when="paused">계속</Timer.When>
    </Timer.Action>
  );
}
const TimerReset = () => <Timer.Action className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-timer-action="reset">{icon('arrow-counter-clockwise')}재설정</Timer.Action>;

function TimerDemo() {
  const [log, setLog] = useState('이벤트가 오면 여기에 적힙니다');
  const [sent, setSent] = useState(1);
  const logOn = Object.fromEntries(['Start', 'Pause', 'Reset', 'End'].map(n => [`on${n}`, () => setLog(`cherrie-timer:${n.toLowerCase()}`)]));
  return (
    <div className="pv-stack">
      <section data-example="카운트다운">
        <div className="pv-cap">카운트다운 — 1분 남으면 주의색, 끝나면 위험색 (70초짜리, 눌러 보기)</div>
        <div className="cherrie-card cherrie-card--compact">
          <Timer mode="countdown" duration={70} {...logOn}>
            <Timer.Root id="pv-cd" data-cherrie="timer">
              <Timer.Display data-timer-display="" />
              <Timer.Actions><TimerToggle /><TimerReset /></Timer.Actions>
            </Timer.Root>
          </Timer>
          <span className="cherrie-text cherrie-text--sm cherrie-text--muted" id="pv-log">{log}</span>
        </div>
      </section>
      <section data-example="스톱워치 · 긴 카운트다운 · 작은 크기">
        <div className="pv-cap">스톱워치 · 한 시간 넘는 카운트다운(hh:mm:ss) · 작은 크기</div>
        <div className="pv-row">
          <div className="cherrie-card cherrie-card--compact">
            <Timer mode="stopwatch"><Timer.Root data-cherrie="timer"><Timer.Display data-timer-display="" /><Timer.Actions><TimerToggle /><TimerReset /></Timer.Actions></Timer.Root></Timer>
          </div>
          <div className="cherrie-card cherrie-card--compact">
            <Timer mode="countdown" duration={5400} autostart>
              <Timer.Root size="sm" data-cherrie="timer"><Timer.Display data-timer-display="" /><span className="cherrie-text cherrie-text--sm cherrie-text--muted">남은 시간</span></Timer.Root>
            </Timer>
          </div>
        </div>
      </section>
      <section data-example="N초 뒤 다시">
        <div className="pv-cap">N초 뒤 다시 — 인증번호 다시 보내기 (10초짜리)</div>
        <div className="cherrie-card cherrie-card--compact">
          <Timer mode="countdown" duration={10} autostart>
            <Timer.Headless.Root className="cherrie-timer-resend" data-cherrie="timer">
              <Timer.Action className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" id="pv-resend" data-timer-action="restart" onClick={() => setSent(n => n + 1)}>인증번호 다시 보내기</Timer.Action>
              <Timer.When className="cherrie-timer-resend__count" data-timer-when="running"><Timer.Headless.Display as="span" data-timer-display="" data-format="seconds" />초 뒤 다시 보낼 수 있습니다</Timer.When>
              <Timer.When className="cherrie-timer-resend__count" data-timer-when="idle ended">다시 보낼 수 있습니다</Timer.When>
              <Timer.Headless.Live className="cherrie-sr-only" />
            </Timer.Headless.Root>
          </Timer>
          <span className="cherrie-text cherrie-text--sm cherrie-text--muted" id="pv-sent">보낸 횟수 {sent}</span>
        </div>
      </section>
    </div>
  );
}
