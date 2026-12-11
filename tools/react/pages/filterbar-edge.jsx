// FilterBar 경계 장면(PR #118 반대 검토 1·2·6). tools/react/filterbar-edge.mjs 가 돈다(tools/react/filterbar-edge.html).
//   ?react=18 이면 React 18, ?strict 이면 StrictMode 로 그린다.
// 1. 시트가 열린 채 앱이 묶음을 끄거나 옮겨 간 묶음 앞에 새 묶음을 넣는다(연결 층이 React 가 쥔 요소를 옮기면 NotFoundError 로 앱이 언마운트된다)
// 2. 제어 select·체크 칸·슬라이더: 바꾸면 「필터 3」, 초기화하면 앱 상태까지 돌아오고 onChange 가 칸마다 한 번
// 3. 꺼진 MultiSelect 도 초기화가 지운다
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { FilterBar, MultiSelect } from '../../../src/react/index.js';

/** @type {string[]} */
const log = [];
/** @type {Record<string, (v?: unknown) => void>} */
const set = {};
window.T = { log, set };
/** @param {string} s */
const L = s => { log.push(s); };

/** @param {{ items: string[] }} props */
function Chips({ items }) {
  const [on, setOn] = React.useState(0);
  return items.map((t, i) => (
    <button key={t} type="button" className="cherrie-tag cherrie-tag--filter" aria-pressed={String(i === on)} data-default={i === 0 ? '' : undefined} onClick={() => setOn(i)}>{t}</button>
  ));
}

const teams = () => [['t0', '디자인'], ['t1', '개발'], ['t2', '기획']].map(([v, l]) => <MultiSelect.Option key={v} value={v}>{l}</MultiSelect.Option>);

/** 1. 시트 연 채 묶음을 끄고 앞에 넣는다. 묶음 안 비제어 글자 칸·MultiSelect 의 상태가 남는지도 본다 */
function Toggle() {
  const [showB, setShowB] = React.useState(true);
  const [front, setFront] = React.useState(false);
  set.hideB = () => setShowB(false);
  set.showB = () => setShowB(true);
  set.front = () => setFront(true);
  return (
    <FilterBar>
      <FilterBar.Root aria-label="경계 1" id="fe1">
        <FilterBar.Search><input type="search" aria-label="찾기" /></FilterBar.Search>
        {front ? <FilterBar.Group aria-label="앞" data-narrow="sheet"><Chips items={['모두', '새것']} /></FilterBar.Group> : null}
        <FilterBar.Group aria-label="가" data-narrow="sheet">
          <Chips items={['전체', '진행 중', '막힘']} />
          <input type="text" aria-label="메모" id="fe1-memo" />
          <MultiSelect placeholder="팀" ids={{ input: 'fe1-ms' }}>
            <MultiSelect.Field id="fe1-ms-root" data-cherrie="multi-select">
              <MultiSelect.InputGroup><MultiSelect.Tags><MultiSelect.Input id="fe1-ms" aria-label="팀" /></MultiSelect.Tags></MultiSelect.InputGroup>
              <MultiSelect.Source>{teams()}</MultiSelect.Source>
            </MultiSelect.Field>
          </MultiSelect>
        </FilterBar.Group>
        {showB ? <FilterBar.Group aria-label="나" data-narrow="sheet"><Chips items={['전체', '카드']} /></FilterBar.Group> : null}
        <FilterBar.Actions><button type="button">내보내기</button></FilterBar.Actions>
      </FilterBar.Root>
    </FilterBar>
  );
}

/** 2·3. 제어 조작부 셋과 꺼진 MultiSelect */
function Controlled() {
  const [where, setWhere] = React.useState('전체');
  const [stock, setStock] = React.useState(false);
  const [min, setMin] = React.useState('50');
  return (
    <FilterBar>
      <FilterBar.Root aria-label="경계 2" id="fe2">
        <FilterBar.Search><input type="search" aria-label="찾기" /></FilterBar.Search>
        <FilterBar.Group aria-label="조건" data-narrow="sheet">
          <select id="fe2-sel" aria-label="창고" value={where} onChange={e => { L(`sel:${e.target.value}`); setWhere(e.target.value); }}>
            <option>전체</option><option>서울</option><option>부산</option>
          </select>
          <input id="fe2-chk" type="checkbox" aria-label="재고 있음만" checked={stock} onChange={e => { L(`chk:${e.target.checked}`); setStock(e.target.checked); }} />
          <input id="fe2-rng" type="range" min="0" max="100" aria-label="최소 금액" value={min} onChange={e => { L(`rng:${e.target.value}`); setMin(e.target.value); }} />
          <output id="fe2-state">{`${where}|${stock}|${min}`}</output>
        </FilterBar.Group>
        <FilterBar.Group aria-label="꺼진 상자" data-narrow="sheet">
          <MultiSelect placeholder="팀" ids={{ input: 'fe2-ms' }} defaultValue={['t0', 't2']}>
            <MultiSelect.Field id="fe2-ms-root" data-cherrie="multi-select">
              <MultiSelect.InputGroup><MultiSelect.Tags><MultiSelect.Input id="fe2-ms" aria-label="팀" disabled /></MultiSelect.Tags></MultiSelect.InputGroup>
              <MultiSelect.Source>{teams()}</MultiSelect.Source>
            </MultiSelect.Field>
          </MultiSelect>
        </FilterBar.Group>
      </FilterBar.Root>
    </FilterBar>
  );
}

window.onerror = m => L(`ERR ${m}`);
const origErr = console.error;
console.error = (...a) => { L(`CE ${String(a[0]).slice(0, 200)}`); origErr(...a); };
const strict = new URLSearchParams(location.search).has('strict');
for (const [name, Scene] of Object.entries({ Toggle, Controlled })) {
  const host = document.createElement('section');
  host.id = `scene-${name}`;
  document.body.append(host);
  const el = <Scene />;
  createRoot(host, { onUncaughtError: e => L(`UNCAUGHT ${name}: ${String(e && /** @type {Error} */ (e).message).slice(0, 200)}`) })
    .render(strict ? <React.StrictMode>{el}</React.StrictMode> : el);
}
setTimeout(() => document.documentElement.setAttribute('data-react-ready', ''), 150);
