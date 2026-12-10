// 7단계 DataTable 의 React 시범: 미리보기의 「390px 틀」 절을 스타일 입힌 React 부품으로 옮겼다.
// 행을 놓는 일은 앱이 한다. 코어가 낸 cherrie-datatable:view(onView)의 keys 차례대로 행을 그리고, 쪽 넘김·범위 글자도 그 상태로 그린다.
// 배지 글자 감싸개(cherrie-badge__text)는 옛 00-core 가 수화 전에 다는 것과 같게 처음부터 적는다.
// 바닐라 그리기(src/js/datatable-draw.js)가 다는 좁은 폭 자리(data-narrow·data-empty)·숫자 열 nowrap·정렬 단추는 앱 마크업에 처음부터 적는다.
// 장면 시험이 같은 선택자로 누르고 Cherrie.datatable.setCurrent 를 부를 수 있게 id·data-* 와 전역 이름을 미리보기와 같게 둔다.
import * as React from 'react';
import { DataTable, icon } from '../../../src/react/index.js';

const { useState, useRef, useMemo, useCallback } = React;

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
/** 코어에 넘기는 행 자료: 칸의 보이는 글자(검색)와 정렬값(data-value) */
const rowData = p => ({ key: p.key, cells: {
  name: { text: `${p.name}${p.email}`, value: p.name }, role: { text: p.role, value: p.role }, status: { text: p.status, value: p.status },
  seen: { text: when(p.ts), value: String(p.ts) }, projects: { text: String(p.projects), value: String(p.projects) }
} });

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

function Pager({ view }) {
  const pages = Math.max(1, Math.ceil(view.total / view.size));
  return (
    <nav className="cherrie-pagination" data-dt="pagination" aria-label="쪽 넘김" hidden={pages <= 1}>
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
}

function Row({ p }) {
  return (
    <DataTable.Row data-key={p.key} className="cherrie-table__row--interactive" tabIndex={-1}>
      <td data-col="name" data-value={p.name} data-narrow="title"><span className="cherrie-table__primary">{p.name}</span><span className="cherrie-table__sub">{p.email}</span></td>
      <td className="cherrie-table__nowrap" data-col="role" data-value={p.role} data-narrow="meta">{p.role}</td>
      <td data-col="status" data-value={p.status} data-narrow="end"><span className={`cherrie-badge cherrie-badge--${BADGE[p.status]}`}><span className="cherrie-badge__dot" /><span className="cherrie-badge__text">{p.status}</span></span></td>
      <td data-col="seen" data-value={String(p.ts)} className="cherrie-table__nowrap" data-narrow="meta" data-empty={p.ts ? undefined : ''}>{p.ts ? <time dateTime={new Date(p.ts).toISOString()}>{when(p.ts)}</time> : when(p.ts)}</td>
      <td className="cherrie-table__num cherrie-table__nowrap" data-col="projects" data-value={String(p.projects)} data-narrow="hide">{p.projects}</td>
    </DataTable.Row>
  );
}

function EmptyRow({ q }) {
  return (
    <tr className="cherrie-table__empty"><td colSpan={5}><div className="cherrie-empty cherrie-empty--compact">
      <span className="cherrie-empty__mark">{icon(q ? 'magnifying-glass' : 'tray')}</span>
      <p className="cherrie-empty__title">{q ? `‘${q}’와 맞는 항목이 없습니다` : '표시할 항목이 없습니다'}</p>
      <p className="cherrie-empty__text">{q ? '철자를 확인하거나 다른 낱말로 찾아 보세요.' : '조건을 바꾸거나 새 항목을 추가해 보세요.'}</p>
      {q ? <div className="cherrie-empty__actions"><DataTable.ClearSearch>검색 지우기</DataTable.ClearSearch></div> : null}
    </div></td></tr>
  );
}

const sortIcon = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline className="cherrie-table__sort-up" points="7 9 12 4 17 9" /><polyline className="cherrie-table__sort-down" points="7 15 12 20 17 15" /></svg>;

function NarrowDemo() {
  const people = useMemo(build, []);
  const byKey = useMemo(() => Object.fromEntries(people.map(p => [p.key, p])), [people]);
  const api = useRef(null);
  // 코어가 붙기 전(서버 그리기·첫 그리기)에는 자료 차례 그대로 첫 쪽을 그린다. 코어가 낸 첫 뷰도 같다
  const [view, setView] = useState({ keys: people.slice(0, 6).map(p => p.key), total: people.length, page: 1, size: 6, q: '', loading: false });
  const [out, setOut] = useState('연 행이 여기에 찍힙니다.');
  // 장면 시험이 미리보기와 같은 전역 이름(Cherrie.datatable.setCurrent)으로 부른다
  if (typeof window !== 'undefined') {
    window.Cherrie = window.Cherrie || {};
    window.Cherrie.datatable = { setCurrent: (_el, key) => api.current && api.current.setCurrent(key), getSelection: () => (api.current ? api.current.getSelection() : []) };
  }
  const onView = useCallback(v => {
    // 코어가 막 붙었다: 행 자료를 넘긴다(StrictMode 로 다시 붙어도 매번 묻는다)
    if (!v.ready) { queueMicrotask(() => api.current && api.current.sync({ rows: people.map(rowData) })); return; }
    setView(v);
  }, [people]);
  const onOpen = useCallback(d => { api.current.setCurrent(d.key); setOut(`연 행: ${d.key}`); }, []);
  const rows = view.keys.map(k => byKey[k]).filter(Boolean);
  const from = (view.page - 1) * view.size + 1, to = Math.min(view.page * view.size, view.total);
  return (
    <div className="pv-stack">
      <section className="pv-set" aria-labelledby="pv-t3" data-example="390px 틀">
        <h2 className="pv-title" id="pv-t3" style={{ display: 'none' }}>390px 틀 — 행을 목록 모양으로 쌓는다</h2>
        <div className="pv-cap" style={{ display: 'none' }}>1행은 이름(title)과 상태(end), 2행은 역할 · 마지막 접속(meta)다. 행에 초점을 두고 ↑↓ Home End로 옮기고, Enter로 연다. 한 번 열면 ↑↓이 연 행을 따라 바꾼다.</div>
        <div className="pv-narrow">
          <DataTable size={6} rowOpen apiRef={api} onView={onView} onOpen={onOpen}>
            <DataTable.Root id="dt-narrow" data-cherrie="datatable" data-size="6" data-row-open="">
              <DataTable.Header>
                <DataTable.Toolbar>
                  <DataTable.SearchBox>{icon('magnifying-glass')}<DataTable.Search placeholder="이름·이메일로 찾기" aria-label="팀원 검색(좁은 폭)" /></DataTable.SearchBox>
                  <DataTable.Tools><button type="button" className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">{icon('export')}내보내기</button></DataTable.Tools>
                </DataTable.Toolbar>
              </DataTable.Header>
              <DataTable.Wrap className="cherrie-table-wrap--stack">
                <DataTable.Table className="cherrie-table--stack">
                  <caption className="cherrie-sr-only">팀원 목록(좁은 폭)</caption>
                  <thead>
                    <tr>
                      <DataTable.ColumnHeader scope="col" className="cherrie-table__primary" data-col="name" data-type="text"><DataTable.SortButton>이름 {sortIcon}</DataTable.SortButton></DataTable.ColumnHeader>
                      <th scope="col" data-col="role" data-type="text">역할</th>
                      <th scope="col" data-col="status" data-type="text" data-narrow="end">상태</th>
                      <th scope="col" data-col="seen" data-type="date">마지막 접속</th>
                      <th scope="col" className="cherrie-table__num" data-col="projects" data-type="number" data-narrow="hide">프로젝트</th>
                    </tr>
                  </thead>
                  <DataTable.Body>
                    {rows.length ? rows.map(p => <Row key={p.key} p={p} />) : <EmptyRow q={view.q} />}
                  </DataTable.Body>
                </DataTable.Table>
              </DataTable.Wrap>
              <DataTable.Foot>
                <DataTable.Range>{view.total ? `${fmt(from)}–${fmt(to)} / ${fmt(view.total)}건` : '0건'}</DataTable.Range>
                <Pager view={view} />
              </DataTable.Foot>
              <DataTable.Live aria-live="polite" />
            </DataTable.Root>
          </DataTable>
          <p className="pv-out" id="dt-out-n" role="log" aria-label="좁은 폭 이벤트 기록">{out}</p>
        </div>
      </section>
    </div>
  );
}

export const tableDemos = { DataTable: NarrowDemo };
