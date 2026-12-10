// 7단계 DataTable 의 React 시범: 미리보기의 「클라이언트 모드」·「서버 모드」·「390px 틀」 절을 스타일 입힌 React 부품으로 옮겼다.
// 행을 놓는 일은 앱이 한다. 코어가 낸 cherrie-datatable:view(onView)의 keys 차례대로 행을 그리고, 쪽 넘김·범위 글자·빈 행·불러오는 중 행도 그 상태로 그린다.
// 바닐라 그리기(src/js/datatable-draw.js)가 다는 좁은 폭 자리(data-narrow·data-label·data-empty)·짧은 열 nowrap·쌓기 클래스는 앱 마크업에 처음부터 적고,
// 짧은 열 폭 잠금(th min-width)·쪽을 넘긴 뒤 초점 되살리기·감싸개 맨 위로는 그리기와 같은 규칙으로 앱이 한다.
// 배지 글자 감싸개(cherrie-badge__text)는 옛 00-core 가 수화 전에 다는 것과 같게 처음부터 적는다.
// 장면 시험이 같은 선택자로 누르고 Cherrie.datatable.* 를 부를 수 있게 id·data-* 와 전역 이름을 미리보기와 같게 둔다.
// ?example=<절 이름> 이면 그 절만 남긴다(미리보기의 ?example 과 같다). 서버 그리기와 맞추려고 처음에는 모두 그리고, 붙은 뒤 나머지를 뺀다.
import * as React from 'react';
import { DataTable, Menu, icon } from '../../../src/react/index.js';

const { useState, useRef, useMemo, useCallback, useEffect, useLayoutEffect } = React;
const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const PEOPLE = '김하늘 haneul.kim|박서준 seojun.park|이도윤 doyun.lee|최유진 yujin.choi|정민재 minjae.jung|강서연 seoyeon.kang|조현우 hyunwoo.cho|윤지아 jia.yoon|장예준 yejun.jang|임수빈 subin.lim|한지호 jiho.han|오채원 chaewon.oh|서민준 minjun.seo|신하은 haeun.shin|권태양 taeyang.kwon|황소율 soyul.hwang|안주원 juwon.ahn|송다인 dain.song|류시우 siwoo.ryu|전아린 arin.jeon|홍지훈 jihoon.hong|문서아 seoa.moon|양준혁 junhyeok.yang|배나윤 nayoon.bae|백도현 dohyun.baek|허은서 eunseo.heo|남건우 geonwoo.nam|심하린 harin.sim|노지안 jian.no|하준서 junseo.ha|곽수아 sua.kwak|성민석 minseok.seong|차예린 yerin.cha|주태오 taeo.joo|우서진 seojin.woo|구하윤 hayoon.koo|민재희 jaehee.min';
const ROLES = ['관리자', '편집자', '보기 전용'];
const BASE = Date.UTC(2026, 9, 17, 7, 46);
const BADGE = { '활성': 'success', '초대 대기': 'warning', '정지': 'danger' };
function build() {
  return PEOPLE.split('|').map((s, i) => {
    const p = s.split(' ');
    const status = i % 7 === 3 ? '초대 대기' : i % 11 === 5 ? '정지' : '활성';
    const ts = status === '초대 대기' ? 0 : BASE - ((i * i * 37 + i * 911) % 20000) * 60000;
    return { key: `u${i + 1}`, name: p[0], email: `${p[1]}@example.com`, role: ROLES[(i * 7 + 1) % 5 % 3], status, ts, projects: status === '초대 대기' ? 0 : (i * 5 + 3) % 19 };
  });
}
const two = n => (n < 10 ? `0${n}` : String(n));
function when(ts) {
  if (!ts) return '—';
  const d = new Date(ts + 9 * 3600000);
  return `${two(d.getUTCMonth() + 1)}-${two(d.getUTCDate())} ${two(d.getUTCHours())}:${two(d.getUTCMinutes())}`;
}
const fmt = n => n.toLocaleString('en-US');
const byKeyOf = list => Object.fromEntries(list.map(p => [p.key, p]));

/* 미리보기와 같은 전역 이름(Cherrie.datatable.*)을 표 id 로 그 표의 API 에 잇는다. 장면 시험이 부른다 */
const APIS = {};
function useGlobalApi(id, api) {
  if (typeof window === 'undefined') return;
  APIS[id] = api;
  const at = el => APIS[typeof el === 'string' ? el : el && el.id];
  window.Cherrie = window.Cherrie || {};
  window.Cherrie.datatable = {
    setCurrent: (el, key) => { const a = at(el); if (a && a.current) a.current.setCurrent(key); },
    getSelection: el => { const a = at(el); return a && a.current ? a.current.getSelection() : []; },
    clearSelection: el => { const a = at(el); if (a && a.current) a.current.clearSelection(); },
    refresh: el => { const a = at(el); if (a && a.current) a.current.refresh(); }
  };
}

/** 바닐라 그리기와 같은 쪽 번호 목록(7쪽 넘으면 … 로 줄인다) */
function pageItems(total, page) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const keep = {};
  [1, total, page - 1, page, page + 1].forEach(p => { if (p >= 1 && p <= total) keep[p] = true; });
  if (page <= 3) { keep[2] = keep[3] = keep[4] = true; }
  if (page >= total - 2) { keep[total - 1] = keep[total - 2] = keep[total - 3] = true; }
  const out = [];
  let last = 0;
  Object.keys(keep).map(Number).sort((a, b) => a - b).forEach(p => { if (p - last > 1) out.push(null); out.push(p); last = p; });
  return out;
}

const Pager = React.forwardRef(function Pager({ view }, ref) {
  const pages = Math.max(1, Math.ceil(view.total / view.size));
  return (
    <nav ref={ref} className="cherrie-pagination" data-dt="pagination" aria-label="쪽 넘김" hidden={pages <= 1}>
      <DataTable.Page className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-pg="prev" disabled={view.page <= 1}>{icon('caret-left')}이전</DataTable.Page>
      <ul className="cherrie-pagination__list">
        {pageItems(pages, view.page).map((p, i) => (p === null
          ? <li key={`g${i}`}><span className="cherrie-pagination__gap" aria-hidden="true">…</span></li>
          : <li key={p}><DataTable.Page className="cherrie-pagination__page" data-pg={String(p)} aria-label={`${p}쪽`} aria-current={p === view.page ? 'page' : undefined}>{p}</DataTable.Page></li>))}
      </ul>
      <span className="cherrie-pagination__summary cherrie-pagination__position"><span className="cherrie-sr-only">{`${pages}쪽 중 `}</span>{view.page}<span aria-hidden="true">{` / ${fmt(pages)}`}</span><span className="cherrie-sr-only">쪽</span></span>
      <DataTable.Page className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-pg="next" disabled={view.page >= pages}>다음{icon('caret-right')}</DataTable.Page>
    </nav>
  );
});

/**
 * 새 뷰를 그릴 상태로. 서버 모드의 쪽 넘김만 다시 그리는 뷰(part: "foot")는 행·불러오는 중을 그대로 두고 발(쪽·건수)만 바꾼다.
 * 펼치기 뷰가 아니면 쪽 넘김을 새로 만든다(바닐라 그리기는 innerHTML 로 갈아 끼우고, 쪽을 넘긴 때만 초점을 되살린다)
 */
const drawn = (prev, v) => {
  const pagerSeq = v.reason === 'expand' ? prev.pagerSeq || 0 : (prev.pagerSeq || 0) + 1;
  if (v.part === 'foot') return { ...prev, total: v.total, page: v.page, size: v.size, part: v.part, reason: v.reason, ready: true, pagerSeq };
  return { ...v, pagerSeq };
};

/**
 * 붙은 뒤에만 그린다. 행 높이 탭과 쪽당 개수 고르기는 아직 React 부품이 없어 옛 tabs.js·select.js 가 생 마크업에 붙는데,
 * SSR 쪽에서는 그 스크립트가 수화 전에 서버 HTML 을 고쳐 수화가 어긋난다
 */
function AfterMount({ children }) {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(true), []);
  return on ? children : null;
}

const rangeText = view => {
  if (!view.total) return '0건';
  const from = (view.page - 1) * view.size + 1, to = Math.min(view.page * view.size, view.total);
  return `${fmt(from)}–${fmt(to)} / ${fmt(view.total)}건`;
};

/**
 * 그리기가 하던 일 가운데 DOM 을 재는 것: 쪽을 넘긴 뒤 쪽 단추 초점 되살리기, 감싸개 맨 위로, 짧은 열 폭 잠금.
 * onView 앞에서 capture() 로 초점을 적어 두고, 그린 뒤(view 가 바뀐 뒤) 되살린다
 */
function useDrawEffects(view, { pager, wrap, table, lock }) {
  const focusPg = useRef(null);
  const locked = useRef({ at: 0, cols: {} });
  const capture = useCallback(() => {
    const a = typeof document !== 'undefined' ? document.activeElement : null;
    const pg = a && a.closest ? a.closest('[data-pg]') : null;
    focusPg.current = pg && pager.current && pager.current.contains(pg) ? pg.getAttribute('data-pg') : null;
  }, [pager]);
  const lockCols = useCallback(() => {
    const t = table.current;
    if (!t || !t.tHead || !t.tHead.querySelector('th.cherrie-table__primary') || getComputedStyle(t).display !== 'table') return;
    const ths = [...t.tHead.querySelectorAll('th')];
    const at = t.parentElement ? t.parentElement.clientWidth : 0;
    if (at !== locked.current.at) { locked.current = { at, cols: {} }; ths.forEach(th => { th.style.minWidth = ''; }); }
    ths.forEach(th => {
      const k = th.getAttribute('data-col');
      if (!k || th.hidden || th.classList.contains('cherrie-table__primary')) return;
      const w = th.getBoundingClientRect().width;
      if (w > (locked.current.cols[k] || 0) + 0.5) { locked.current.cols[k] = w; th.style.minWidth = `${w.toFixed(2)}px`; }
    });
  }, [table]);
  useIso(() => {
    if (!view.ready) return;
    const k = focusPg.current;
    focusPg.current = null;
    // 서버 모드의 쪽 넘김만 다시 그린 때는 쪽을 옮긴 때만 초점을 되살린다(정렬·쪽당 개수는 그리기도 되살리지 않는다)
    if (k && pager.current && (view.part !== 'foot' || view.reason === 'page')) {
      const n = pager.current;
      const t = n.querySelector(`[data-pg="${k}"]:not(:disabled)`) || n.querySelector('[aria-current="page"]') || n.querySelector('button:not(:disabled)');
      if (t && document.activeElement !== t) t.focus();
    }
    if (view.reason === 'page' && wrap.current) wrap.current.scrollTop = 0;
    if (lock && view.part !== 'foot' && view.reason !== 'expand' && !view.loading && view.keys.length) lockCols();
  }, [view]);
  // 글꼴이 늦게 오면 다시 잰다(그리기와 같다)
  useEffect(() => {
    if (!lock || !document.fonts || document.fonts.status !== 'loading') return;
    document.fonts.ready.then(() => { locked.current.at = -1; lockCols(); });
  }, []);
  return capture;
}

const checkBox = (
  <span className="cherrie-check__box">
    <svg className="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
    <svg className="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /></svg>
  </span>
);
const sortIcon = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline className="cherrie-table__sort-up" points="7 9 12 4 17 9" /><polyline className="cherrie-table__sort-down" points="7 15 12 20 17 15" /></svg>;
const SortHead = ({ col, type, className, children, hidden }) => (
  <DataTable.ColumnHeader scope="col" className={className} data-col={col} data-type={type} hidden={hidden}><DataTable.SortButton>{children} {sortIcon}</DataTable.SortButton></DataTable.ColumnHeader>
);
const Badge = ({ status }) => <span className={`cherrie-badge cherrie-badge--${BADGE[status]}`}><span className="cherrie-badge__dot" /><span className="cherrie-badge__text">{status}</span></span>;

function EmptyRow({ q, span }) {
  return (
    <tr className="cherrie-table__empty"><td colSpan={span}><div className="cherrie-empty cherrie-empty--compact">
      <span className="cherrie-empty__mark">{icon(q ? 'magnifying-glass' : 'tray')}</span>
      <p className="cherrie-empty__title">{q ? `‘${q}’와 맞는 항목이 없습니다` : '표시할 항목이 없습니다'}</p>
      <p className="cherrie-empty__text">{q ? '철자를 확인하거나 다른 낱말로 찾아 보세요.' : '조건을 바꾸거나 새 항목을 추가해 보세요.'}</p>
      {q ? <div className="cherrie-empty__actions"><DataTable.ClearSearch>검색 지우기</DataTable.ClearSearch></div> : null}
    </div></td></tr>
  );
}

/** 바닐라 그리기의 불러오는 중 행: 머리 칸마다 자리 하나(좁은 폭 자리는 머리의 것, 없으면 hide) */
function SkeletonRow({ heads }) {
  return (
    <tr className="cherrie-table__loading" aria-hidden="true">
      {heads.map((h, i) => <td key={i} data-narrow={h.narrow || 'hide'} className={h.num ? 'cherrie-table__num' : undefined}>{h.col ? <span className="cherrie-skeleton cherrie-skeleton--text" /> : null}</td>)}
    </tr>
  );
}

/* ── 1. 클라이언트 모드 ── */
/** 코어에 넘기는 행 자료: 칸의 보이는 글자(검색)와 정렬값(data-value) */
const clientCells = p => ({
  name: { text: `${p.name}${p.email}`, value: p.name }, role: { text: p.role, value: p.role }, status: { text: p.status, value: p.status },
  seen: { text: when(p.ts), value: String(p.ts) }, projects: { text: String(p.projects), value: String(p.projects) }
});

function ClientRow({ p, onRowMenu, off }) {
  return (
    <DataTable.Row data-key={p.key} className="cherrie-table__row--interactive" tabIndex={-1}>
      <td className="cherrie-table__select"><label className="cherrie-check"><DataTable.RowSelect aria-label={`${p.name} 선택`} />{checkBox}</label></td>
      <td data-narrow="end"><DataTable.Expand aria-controls={`d-${p.key}`} aria-label={`${p.name} 자세히 보기`}>{icon('caret-right')}</DataTable.Expand></td>
      <td data-col="name" data-value={p.name} data-narrow="title"><span className="cherrie-table__primary">{p.name}</span><span className="cherrie-table__sub">{p.email}</span></td>
      <td className="cherrie-table__nowrap" data-col="role" data-value={p.role} data-narrow="meta" hidden={off.has('role')}><span className="cherrie-tag">{p.role}</span></td>
      <td data-col="status" data-value={p.status} data-narrow="meta" hidden={off.has('status')}><Badge status={p.status} /></td>
      <td data-col="seen" data-value={String(p.ts)} className="cherrie-table__nowrap" data-narrow="meta" data-empty={p.ts ? undefined : ''} hidden={off.has('seen')}>{p.ts ? <time dateTime={new Date(p.ts).toISOString()}>{when(p.ts)}</time> : when(p.ts)}</td>
      <td className="cherrie-table__num cherrie-table__nowrap" data-col="projects" data-value={String(p.projects)} data-narrow="meta" data-label="프로젝트" hidden={off.has('projects')}>{p.projects}</td>
      <td className="cherrie-table__actions" data-narrow="end">
        <Menu ids={{ content: `m-${p.key}` }} onSelect={d => onRowMenu(d.value, p.key)}>
          <Menu.Anchor>
            <Menu.Trigger className="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm" data-cherrie="menu" aria-controls={`m-${p.key}`} aria-label={`${p.name} 동작`}>{icon('dots-three-vertical')}</Menu.Trigger>
            <Menu.Content align="end">
              <Menu.Item role="menuitem" data-value="edit"><Menu.ItemText>역할 바꾸기</Menu.ItemText></Menu.Item>
              <Menu.Item role="menuitem" data-value="resend"><Menu.ItemText>초대 다시 보내기</Menu.ItemText></Menu.Item>
              <Menu.Separator />
              <Menu.Item role="menuitem" tone="danger" data-value="remove"><Menu.ItemText>팀에서 내보내기</Menu.ItemText></Menu.Item>
            </Menu.Content>
          </Menu.Anchor>
        </Menu>
      </td>
    </DataTable.Row>
  );
}

const COLS = [['role', '역할'], ['status', '상태'], ['seen', '마지막 접속'], ['projects', '프로젝트']];

function ClientDemo({ hidden }) {
  const [all, setAll] = useState(build);
  const allRef = useRef(all);
  allRef.current = all;
  const byKey = useMemo(() => byKeyOf(all), [all]);
  const api = useRef(null);
  useGlobalApi('dt-client', api);
  const pager = useRef(null), wrap = useRef(null), table = useRef(null);
  const [view, setView] = useState({ ready: false, keys: all.slice(0, 10).map(p => p.key), expanded: [], total: all.length, page: 1, size: 10, q: '', loading: false });
  const capture = useDrawEffects(view, { pager, wrap, table, lock: true });
  const [out, setOut] = useState('이벤트가 여기에 찍힙니다.');
  // 숨긴 열(열 보이기 메뉴). 행·머리의 칸을 숨기고 코어에 알린다(숨긴 열은 찾지 않는다)
  const [off, setOff] = useState(() => new Set());
  const onColumns = d => {
    const col = d.value, show = d.checked;
    const name = (COLS.find(c => c[0] === col) || [col, col])[1];
    if (!show && COLS.every(([c]) => c === col || off.has(c))) {
      api.current.announce('열을 모두 숨길 수는 없습니다');
      setOff(new Set(off));
      return;
    }
    const next = new Set(off);
    if (show) next.delete(col); else next.add(col);
    setOff(next);
    api.current.setHidden([...next]);
    api.current.announce(`${name} 열 ${show ? '보임' : '숨김'}`);
  };
  const span = 8 - off.size;
  const log = (n, d) => setOut(`cherrie-datatable:${n} ${n === 'open' ? d.key : JSON.stringify(d.keys || d)}`);
  const onView = useCallback(v => {
    if (!v.ready) { queueMicrotask(() => api.current && api.current.sync({ rows: allRef.current.map(p => ({ key: p.key, cells: clientCells(p) })) })); return; }
    capture();
    setView(prev => drawn(prev, v));
  }, [capture]);
  const onBulk = useCallback(d => {
    log('bulk', d);
    if (d.action !== 'remove') return;
    const gone = new Set(d.keys);
    const left = allRef.current.filter(p => !gone.has(p.key));
    allRef.current = left;
    setAll(left);
    api.current.clearSelection();
    api.current.setRows(left.map(p => ({ key: p.key, cells: clientCells(p) })));
    setOut(`삭제한 뒤 ${left.length}명 남았습니다.`);
  }, []);
  const rows = view.keys.map(k => byKey[k]).filter(Boolean);
  const expanded = new Set(view.expanded);
  return (
    <section className="pv-set" aria-labelledby="pv-t1" data-example="클라이언트 모드" style={hidden ? { display: 'none' } : undefined}>
      <h2 className="pv-title" id="pv-t1" style={{ display: 'none' }}>클라이언트 모드 — 팀원 37명</h2>
      <div className="pv-cap" style={{ display: 'none' }}>머리를 눌러 정렬하고, 검색·필터·체크·열 보이기·행 높이·쪽 넘기기를 모두 눌러 볼 수 있다. 행을 누르면 아래 칸에 이벤트가 찍힌다.</div>
      <DataTable defaultPageSize={10} rowOpen apiRef={api} onView={onView} onSelect={d => log('select', d)} onBulk={onBulk} onOpen={d => log('open', d)}>
        <DataTable.Root id="dt-client" data-cherrie="datatable" data-size="10" data-row-open="">
          <DataTable.Header>
            <DataTable.Toolbar>
              <DataTable.SearchBox>{icon('magnifying-glass')}<DataTable.Search placeholder="이름·이메일로 찾기" aria-label="팀원 검색" /></DataTable.SearchBox>
              <DataTable.Filters aria-label="역할로 거르기">
                {ROLES.map(r => <DataTable.Filter key={r} data-dt-filter="" data-col="role" data-value={r}>{r}</DataTable.Filter>)}
              </DataTable.Filters>
              <DataTable.Tools>
                <Menu ids={{ content: 'dt-cols' }} onSelect={onColumns}>
                  <Menu.Anchor>
                    <Menu.Trigger className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-cherrie="menu" data-dt-columns="" aria-controls="dt-cols">{icon('columns')}열</Menu.Trigger>
                    <Menu.Content align="end">
                      <Menu.Label>보이는 열</Menu.Label>
                      {COLS.map(([v, t]) => <Menu.Item key={v} role="menuitemcheckbox" aria-checked={off.has(v) ? 'false' : 'true'} data-value={v}><Menu.ItemIndicator /><Menu.ItemText>{t}</Menu.ItemText></Menu.Item>)}
                    </Menu.Content>
                  </Menu.Anchor>
                </Menu>
                <AfterMount>
                  <div className="cherrie-tabs cherrie-tabs--segmented" data-cherrie="tabs">
                    <div className="cherrie-tabs__list" role="tablist" aria-label="행 높이">
                      <button type="button" className="cherrie-tabs__tab" role="tab" aria-selected="false" tabIndex={-1} data-rows="single">한 줄</button>
                      <button type="button" className="cherrie-tabs__tab" role="tab" aria-selected="true" data-rows="default">기본</button>
                      <button type="button" className="cherrie-tabs__tab" role="tab" aria-selected="false" tabIndex={-1} data-rows="comfortable">넉넉</button>
                    </div>
                  </div>
                </AfterMount>
                <button type="button" className="cherrie-btn cherrie-btn--primary cherrie-btn--sm" id="dt-invite" onClick={() => setOut('팀원 초대 단추를 눌렀습니다.')}>팀원 초대</button>
              </DataTable.Tools>
            </DataTable.Toolbar>
            <DataTable.Bulk aria-label="선택한 팀원 일괄 동작">
              <DataTable.CountBox><DataTable.Count>0</DataTable.Count>개 선택됨</DataTable.CountBox>
              <DataTable.BulkActions>
                <DataTable.Action data-action="export">내보내기</DataTable.Action>
                <DataTable.Action data-action="role">역할 바꾸기</DataTable.Action>
                <DataTable.Action data-action="remove">삭제</DataTable.Action>
              </DataTable.BulkActions>
              <DataTable.Clear>선택 해제</DataTable.Clear>
            </DataTable.Bulk>
          </DataTable.Header>
          <DataTable.Wrap ref={wrap} scroll stack style={{ '--_max': '520px' }}>
            <DataTable.Table ref={table} className="cherrie-table--stack">
              <caption className="cherrie-sr-only">팀원 목록</caption>
              <thead>
                <tr>
                  <th scope="col" className="cherrie-table__select"><label className="cherrie-check"><DataTable.SelectAll aria-label="이 쪽 전체 선택" />{checkBox}</label></th>
                  <th scope="col" style={{ width: '40px' }}><span className="cherrie-sr-only">자세히</span></th>
                  <SortHead col="name" type="text" className="cherrie-table__primary">이름</SortHead>
                  <SortHead col="role" type="text" hidden={off.has('role')}>역할</SortHead>
                  <SortHead col="status" type="text" hidden={off.has('status')}>상태</SortHead>
                  <SortHead col="seen" type="date" hidden={off.has('seen')}>마지막 접속</SortHead>
                  <SortHead col="projects" type="number" className="cherrie-table__num" hidden={off.has('projects')}>프로젝트</SortHead>
                  <th scope="col" className="cherrie-table__actions"><span className="cherrie-sr-only">동작</span></th>
                </tr>
              </thead>
              <DataTable.Body>
                {rows.length ? rows.map(p => (
                  <React.Fragment key={p.key}>
                    <ClientRow p={p} off={off} onRowMenu={(v, k) => setOut(`행 동작 ${v} — ${k}`)} />
                    {expanded.has(p.key) ? <tr className="cherrie-table__detail" data-detail-for={p.key} id={`d-${p.key}`}><td colSpan={span}>{`${p.name}님은 ${p.projects}개 프로젝트에 참여하고 있습니다. 초대 메일: ${p.email}`}</td></tr> : null}
                  </React.Fragment>
                )) : <EmptyRow q={view.q} span={span} />}
              </DataTable.Body>
            </DataTable.Table>
          </DataTable.Wrap>
          <DataTable.Foot>
            <DataTable.Range>{view.ready ? rangeText(view) : ''}</DataTable.Range>
            <DataTable.FootEnd>
              <DataTable.SizeLabel>쪽당
                <AfterMount>
                  <span className="cherrie-select-wrap">
                    <DataTable.PageSize aria-label="쪽당 개수"><option value="10">10개</option><option value="20">20개</option><option value="50">50개</option></DataTable.PageSize>
                    {icon('caret-down')}
                  </span>
                </AfterMount>
              </DataTable.SizeLabel>
              {view.ready ? <Pager key={view.pagerSeq} ref={pager} view={view} /> : <nav ref={pager} className="cherrie-pagination" data-dt="pagination" aria-label="쪽 넘김" />}
            </DataTable.FootEnd>
          </DataTable.Foot>
          <DataTable.Live aria-live="polite" />
        </DataTable.Root>
      </DataTable>
      <p className="pv-out" id="dt-out" role="log" aria-label="이벤트 기록">{out}</p>
    </section>
  );
}

/* ── 2. 서버 모드 ── */
const SERVER_HEADS = [{ narrow: null }, { col: 'name', narrow: 'title' }, { col: 'role', narrow: 'meta' }, { col: 'projects', narrow: 'meta', num: true }];

function ServerDemo({ hidden }) {
  const all = useMemo(build, []);
  const api = useRef(null);
  useGlobalApi('dt-server', api);
  const pager = useRef(null), wrap = useRef(null), table = useRef(null);
  // 가짜 서버: 정렬·검색·쪽 상태를 들고 있다가 요청 때의 상태로 600ms(window.dtServerDelay) 뒤 결과를 돌려준다(미리보기 예시 스크립트와 같다).
  // 요청 사건의 id 를 setRows 에 돌려주고, 늦게 온 옛 응답(isLatest 거짓)은 앱의 행 자료에도 들이지 않는다
  const q = useRef({ key: '', dir: 'none', q: '', page: 1, size: 5 });
  // 코어가 (다시) 붙을 때 넘길 마지막 상태
  const last = useRef({ rows: [], total: 37, loading: true, page: 1 });
  const [byKey, setByKey] = useState({});
  const [view, setView] = useState({ ready: false, keys: [], expanded: [], total: 37, page: 1, size: 5, q: '', loading: true });
  const capture = useDrawEffects(view, { pager, wrap, table, lock: true });
  const [out, setOut] = useState('요청이 여기에 찍힙니다.');
  const rowOf = p => ({ key: p.key, cells: { name: { text: `${p.name}${p.email}` }, role: { text: p.role }, projects: { text: String(p.projects) } } });
  const fetchRows = useCallback(id => {
    const s = { ...q.current };
    last.current = { ...last.current, loading: true };
    if (api.current) api.current.setLoading(true);
    setOut(`요청 ${JSON.stringify(s)}`);
    setTimeout(() => {
      if (api.current && !api.current.isLatest(id)) return;
      let list = all.filter(p => !s.q || (p.name + p.email).includes(s.q));
      if (s.key && s.dir !== 'none') {
        const sign = s.dir === 'asc' ? 1 : -1;
        list = list.slice().sort((a, b) => (s.key === 'name' ? a.name.localeCompare(b.name, 'ko') : a.projects - b.projects) * sign);
      }
      const rows = list.slice((s.page - 1) * s.size, s.page * s.size);
      setByKey(byKeyOf(rows));
      last.current = { rows: rows.map(rowOf), total: list.length, loading: false, page: s.page };
      if (api.current) api.current.setRows(last.current.rows, { total: list.length, page: s.page, id });
      setOut(`응답 ${rows.length}행 / 전체 ${list.length}건`);
    }, window.dtServerDelay ?? 600);
  }, [all]);
  const started = useRef(false);
  useEffect(() => { if (!started.current) { started.current = true; fetchRows(); } }, [fetchRows]);
  const onView = useCallback(v => {
    if (!v.ready) {
      queueMicrotask(() => {
        if (!api.current) return;
        const l = last.current;
        api.current.sync({ rows: l.rows, total: l.total, loading: l.loading, page: l.page });
        if (l.loading) api.current.announce('불러오는 중입니다');
      });
      return;
    }
    capture();
    setView(prev => drawn(prev, v));
  }, [capture]);
  const rows = view.keys.map(k => byKey[k]).filter(Boolean);
  return (
    <section className="pv-set" aria-labelledby="pv-t2" data-example="서버 모드" style={hidden ? { display: 'none' } : undefined}>
      <h2 className="pv-title" id="pv-t2" style={{ display: 'none' }}>서버 모드 — 가짜 서버 응답 600ms</h2>
      <div className="pv-cap" style={{ display: 'none' }}>정렬·검색·쪽 이동을 표가 직접 하지 않고 이벤트만 낸다. 이 시연은 이벤트마다 600ms 스켈레톤을 보이고 결과를 넣는다.</div>
      <DataTable mode="server" defaultPageSize={5} total={37} apiRef={api} onView={onView}
        onSort={d => { Object.assign(q.current, { key: d.key, dir: d.dir, page: 1 }); fetchRows(d.id); }}
        onSearch={d => { Object.assign(q.current, { q: d.q, page: 1 }); fetchRows(d.id); }}
        onPage={d => { Object.assign(q.current, { page: d.page, size: d.size }); fetchRows(d.id); }}>
        <DataTable.Root id="dt-server" data-cherrie="datatable" data-mode="server" data-size="5" data-total="37">
          <DataTable.Header>
            <DataTable.Toolbar>
              <DataTable.SearchBox>{icon('magnifying-glass')}<DataTable.Search placeholder="이름·이메일로 찾기" aria-label="팀원 검색(서버)" /></DataTable.SearchBox>
            </DataTable.Toolbar>
            <DataTable.Bulk aria-label="선택한 팀원 일괄 동작">
              <DataTable.CountBox><DataTable.Count>0</DataTable.Count>개 선택됨</DataTable.CountBox>
              <DataTable.BulkActions><DataTable.Action data-action="export">내보내기</DataTable.Action></DataTable.BulkActions>
              <DataTable.Clear>선택 해제</DataTable.Clear>
            </DataTable.Bulk>
          </DataTable.Header>
          <DataTable.Wrap ref={wrap} scroll stack>
            <DataTable.Table ref={table} className="cherrie-table--stack">
              <caption className="cherrie-sr-only">팀원 목록(서버)</caption>
              <thead>
                <tr>
                  <th scope="col" className="cherrie-table__select"><label className="cherrie-check"><DataTable.SelectAll aria-label="이 쪽 전체 선택" />{checkBox}</label></th>
                  <SortHead col="name" className="cherrie-table__primary">이름</SortHead>
                  <th scope="col" data-col="role">역할</th>
                  <SortHead col="projects" className="cherrie-table__num">프로젝트</SortHead>
                </tr>
              </thead>
              <DataTable.Body aria-busy={view.loading ? 'true' : undefined}>
                {view.loading
                  ? Array.from({ length: Math.min(view.size, 10) }, (_, i) => <SkeletonRow key={`s${i}`} heads={SERVER_HEADS} />)
                  : rows.length ? rows.map(p => (
                    <DataTable.Row key={p.key} data-key={p.key}>
                      <td className="cherrie-table__select"><label className="cherrie-check"><DataTable.RowSelect aria-label={`${p.name} 선택`} />{checkBox}</label></td>
                      <td data-col="name" data-narrow="title"><span className="cherrie-table__primary">{p.name}</span><span className="cherrie-table__sub">{p.email}</span></td>
                      <td data-col="role" data-narrow="meta"><span className="cherrie-tag">{p.role}</span></td>
                      <td className="cherrie-table__num" data-col="projects" data-narrow="meta" data-label="프로젝트">{p.projects}</td>
                    </DataTable.Row>
                  )) : <EmptyRow q={view.q} span={4} />}
              </DataTable.Body>
            </DataTable.Table>
          </DataTable.Wrap>
          <DataTable.Foot>
            <DataTable.Range>{view.ready ? rangeText(view) : ''}</DataTable.Range>
            <DataTable.FootEnd>
              <DataTable.SizeLabel>쪽당
                <AfterMount>
                  <span className="cherrie-select-wrap">
                    <DataTable.PageSize aria-label="쪽당 개수"><option value="5">5개</option><option value="10">10개</option></DataTable.PageSize>
                    {icon('caret-down')}
                  </span>
                </AfterMount>
              </DataTable.SizeLabel>
              {view.ready ? <Pager key={view.pagerSeq} ref={pager} view={view} /> : <nav ref={pager} className="cherrie-pagination" data-dt="pagination" aria-label="쪽 넘김" />}
            </DataTable.FootEnd>
          </DataTable.Foot>
          <DataTable.Live aria-live="polite" />
        </DataTable.Root>
      </DataTable>
      <p className="pv-out" id="dt-out-s" role="log" aria-label="서버 요청 기록">{out}</p>
    </section>
  );
}

/* ── 3. 390px 틀 ── */
const narrowCells = p => ({
  name: { text: `${p.name}${p.email}`, value: p.name }, role: { text: p.role, value: p.role }, status: { text: p.status, value: p.status },
  seen: { text: when(p.ts), value: String(p.ts) }, projects: { text: String(p.projects), value: String(p.projects) }
});

function NarrowRow({ p }) {
  return (
    <DataTable.Row data-key={p.key} className="cherrie-table__row--interactive" tabIndex={-1}>
      <td data-col="name" data-value={p.name} data-narrow="title"><span className="cherrie-table__primary">{p.name}</span><span className="cherrie-table__sub">{p.email}</span></td>
      <td className="cherrie-table__nowrap" data-col="role" data-value={p.role} data-narrow="meta">{p.role}</td>
      <td data-col="status" data-value={p.status} data-narrow="end"><Badge status={p.status} /></td>
      <td data-col="seen" data-value={String(p.ts)} className="cherrie-table__nowrap" data-narrow="meta" data-empty={p.ts ? undefined : ''}>{p.ts ? <time dateTime={new Date(p.ts).toISOString()}>{when(p.ts)}</time> : when(p.ts)}</td>
      <td className="cherrie-table__num cherrie-table__nowrap" data-col="projects" data-value={String(p.projects)} data-narrow="hide">{p.projects}</td>
    </DataTable.Row>
  );
}

function NarrowDemo({ hidden }) {
  const people = useMemo(build, []);
  const byKey = useMemo(() => byKeyOf(people), [people]);
  const api = useRef(null);
  useGlobalApi('dt-narrow', api);
  const pager = useRef(null), wrap = useRef(null), table = useRef(null);
  // 코어가 붙기 전(서버 그리기·첫 그리기)에는 자료 차례 그대로 첫 쪽을 그린다. 코어가 낸 첫 뷰도 같다
  const [view, setView] = useState({ ready: false, keys: people.slice(0, 6).map(p => p.key), total: people.length, page: 1, size: 6, q: '', loading: false });
  const capture = useDrawEffects(view, { pager, wrap, table, lock: true });
  const [out, setOut] = useState('연 행이 여기에 찍힙니다.');
  const onView = useCallback(v => {
    // 코어가 막 붙었다: 행 자료를 넘긴다(StrictMode 로 다시 붙어도 매번 묻는다)
    if (!v.ready) { queueMicrotask(() => api.current && api.current.sync({ rows: people.map(p => ({ key: p.key, cells: narrowCells(p) })) })); return; }
    capture();
    setView(prev => drawn(prev, v));
  }, [people, capture]);
  const onOpen = useCallback(d => { api.current.setCurrent(d.key); setOut(`연 행: ${d.key}`); }, []);
  const rows = view.keys.map(k => byKey[k]).filter(Boolean);
  return (
    <section className="pv-set" aria-labelledby="pv-t3" data-example="390px 틀" style={hidden ? { display: 'none' } : undefined}>
      <h2 className="pv-title" id="pv-t3" style={{ display: 'none' }}>390px 틀 — 행을 목록 모양으로 쌓는다</h2>
      <div className="pv-cap" style={{ display: 'none' }}>1행은 이름(title)과 상태(end), 2행은 역할 · 마지막 접속(meta)다. 행에 초점을 두고 ↑↓ Home End로 옮기고, Enter로 연다. 한 번 열면 ↑↓이 연 행을 따라 바꾼다.</div>
      <div className="pv-narrow">
        <DataTable defaultPageSize={6} rowOpen apiRef={api} onView={onView} onOpen={onOpen}>
          <DataTable.Root id="dt-narrow" data-cherrie="datatable" data-size="6" data-row-open="">
            <DataTable.Header>
              <DataTable.Toolbar>
                <DataTable.SearchBox>{icon('magnifying-glass')}<DataTable.Search placeholder="이름·이메일로 찾기" aria-label="팀원 검색(좁은 폭)" /></DataTable.SearchBox>
                <DataTable.Tools><button type="button" className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">{icon('export')}내보내기</button></DataTable.Tools>
              </DataTable.Toolbar>
            </DataTable.Header>
            <DataTable.Wrap ref={wrap} stack>
              <DataTable.Table ref={table} className="cherrie-table--stack">
                <caption className="cherrie-sr-only">팀원 목록(좁은 폭)</caption>
                <thead>
                  <tr>
                    <SortHead col="name" type="text" className="cherrie-table__primary">이름</SortHead>
                    <th scope="col" data-col="role" data-type="text">역할</th>
                    <th scope="col" data-col="status" data-type="text" data-narrow="end">상태</th>
                    <th scope="col" data-col="seen" data-type="date">마지막 접속</th>
                    <th scope="col" className="cherrie-table__num" data-col="projects" data-type="number" data-narrow="hide">프로젝트</th>
                  </tr>
                </thead>
                <DataTable.Body>
                  {rows.length ? rows.map(p => <NarrowRow key={p.key} p={p} />) : <EmptyRow q={view.q} span={5} />}
                </DataTable.Body>
              </DataTable.Table>
            </DataTable.Wrap>
            <DataTable.Foot>
              <DataTable.Range>{rangeText(view)}</DataTable.Range>
              <Pager key={view.pagerSeq || 0} ref={pager} view={view} />
            </DataTable.Foot>
            <DataTable.Live aria-live="polite" />
          </DataTable.Root>
        </DataTable>
        <p className="pv-out" id="dt-out-n" role="log" aria-label="좁은 폭 이벤트 기록">{out}</p>
      </div>
    </section>
  );
}

const SECTIONS = [['클라이언트 모드', ClientDemo], ['서버 모드', ServerDemo], ['390px 틀', NarrowDemo]];

function DataTableDemos() {
  // ?example=<절 이름>: 그 절만 보인다(미리보기처럼 나머지는 숨기기만 한다. 옛 select.js 가 다는 id 의 차례가 미리보기와 같다).
  // 서버 그리기는 쿼리를 모르므로 붙은 뒤에 고른다(수화가 어긋나지 않게)
  const [only, setOnly] = useState(null);
  useEffect(() => {
    const ex = new URLSearchParams(location.search).get('example');
    if (ex && SECTIONS.some(([n]) => n === ex)) setOnly(ex);
  }, []);
  return (
    <div className="pv-stack">
      {SECTIONS.map(([n, C]) => <C key={n} hidden={!!only && n !== only} />)}
    </div>
  );
}

export const tableDemos = { DataTable: DataTableDemos };
