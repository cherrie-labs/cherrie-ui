// 연결 층의 경계 장면(반대 검토에서 나온 결함의 재현). 시험(test-react.mjs --only edge)이 window.T 로 부모 상태를 바꾸고 결과를 읽는다.
// 장면마다 따로 createRoot 로 띄운다. 한 장면이 무너져도(무한 갱신) 다른 장면은 남는다.
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { dialog, drawer, combobox, menu, numberInput } from '../../../src/headless/core/index.js';
import { createComponent, CherrieRoot } from '../../../src/headless/react/index.js';
import { Menu as SMenu, Drawer as SDrawer, Select as SSelect, Dialog as SDialog, Toast as SToast, Sidebar, Tabs, Accordion, Pagination, Stepper } from '../../../src/react/index.js';

const Dialog = createComponent(dialog);
const Combobox = createComponent(combobox);
const HMenu = createComponent(menu);
const log = [];
/** 대화상자에 한 번이라도 보인 상태(open, data-closing). 번쩍임을 잡는다 */
const seen = {};
window.T = { log, seen };
const L = s => log.push(s);

/** 대화상자 요소의 open·data-closing 이 바뀔 때마다 적는다 */
function watch(id) {
  seen[id] = [];
  const mo = new MutationObserver(() => {
    const d = document.getElementById(id);
    if (!d) return;
    const now = `${d.open ? 'open' : '-'}${d.hasAttribute('data-closing') ? '+closing' : ''}`;
    const list = seen[id];
    if (list[list.length - 1] !== now) list.push(now);
  });
  mo.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open', 'data-closing'], childList: true });
}

/** 결함 1: 제어 value 에 null·숫자 */
function NullValue() {
  return (
    <Combobox value={null} onValueChange={v => L(`null:${v}`)}>
      <Combobox.Root><Combobox.Input id="null-in" aria-label="null" /><Combobox.Source><Combobox.SourceOption value="a">A</Combobox.SourceOption></Combobox.Source><Combobox.Listbox /></Combobox.Root>
    </Combobox>
  );
}
function NumValue() {
  return (
    <Combobox value={1} onValueChange={v => L(`num:${v}`)}>
      <Combobox.Root><Combobox.Input id="num-in" aria-label="num" /><Combobox.Source><Combobox.SourceOption value="1">One</Combobox.SourceOption><Combobox.SourceOption value="2">Two</Combobox.SourceOption></Combobox.Source><Combobox.Listbox /></Combobox.Root>
    </Combobox>
  );
}

/** 결함 2: 거부·되울림·요청 */
function RefuseClose() {
  const [show, setShow] = React.useState(true);
  window.T.hideRefuse = () => setShow(false);
  if (!show) return null;
  return (
    <Dialog open onOpenChange={v => L(`refuse:${v}`)} onOpen={() => L('refuse:onOpen')} onClose={() => L('refuse:onClose')}>
      <Dialog.Root id="refuse-dlg" aria-label="거부">
        <button id="refuse-in" type="button">안</button>
        <Dialog.Closer id="refuse-close">닫기</Dialog.Closer>
      </Dialog.Root>
    </Dialog>
  );
}
function RejectOpen() {
  return (
    <Dialog open={false} onOpenChange={v => L(`reject:${v}`)} onOpen={() => L('reject:onOpen')}>
      <Dialog.Opener id="reject-open">열기</Dialog.Opener>
      <Dialog.Root id="reject-dlg" aria-label="거부"><button type="button">안</button></Dialog.Root>
    </Dialog>
  );
}
function Echo() {
  const [open, setOpen] = React.useState(false);
  window.T.setEcho = setOpen;
  return (
    <Dialog open={open} onOpenChange={v => { L(`echo:${v}`); setOpen(v); }} onOpen={() => L('echo:onOpen')}>
      <Dialog.Opener id="echo-open">열기</Dialog.Opener>
      <Dialog.Root id="echo-dlg" aria-label="되울림"><Dialog.Closer id="echo-close">닫기</Dialog.Closer></Dialog.Root>
    </Dialog>
  );
}

/** 결함 3: 뿌리가 조건부로 그려진다(제어), Suspense 뒤에 있다(비제어) */
function CondRoot() {
  const [open, setOpen] = React.useState(false);
  return (
    <Dialog open={open} onOpenChange={v => { L(`cond:${v}`); setOpen(v); }}>
      <Dialog.Opener id="cond-open">열기</Dialog.Opener>
      {open && <Dialog.Root id="cond-dlg" aria-label="조건부"><Dialog.Closer id="cond-close">닫기</Dialog.Closer></Dialog.Root>}
    </Dialog>
  );
}
let resolveLazy;
const lazyReady = new Promise(r => { resolveLazy = r; });
window.T.resolveLazy = () => resolveLazy();
const LazyRoot = React.lazy(() => lazyReady.then(() => ({
  default: () => <Dialog.Root id="lazy-dlg" aria-label="늦게"><Dialog.Closer id="lazy-close">닫기</Dialog.Closer></Dialog.Root>
})));
function SuspenseRoot() {
  return (
    <Dialog onOpenChange={v => L(`lazy:${v}`)}>
      <Dialog.Opener id="lazy-open">열기</Dialog.Opener>
      <React.Suspense fallback={null}><LazyRoot /></React.Suspense>
    </Dialog>
  );
}

/** 결함 4·8: 앱이 aria-checked 를 쥔 체크 항목, 역할을 주지 않은 항목 */
function CheckMenu() {
  const [grid, setGrid] = React.useState(true);
  window.T.setGrid = setGrid;
  return (
    <SMenu onSelect={d => { L(`menu:${d.value}:${d.checked}`); if (d.value === 'grid') setGrid(d.checked); }}>
      <SMenu.Anchor>
        <SMenu.Trigger id="cm-root">보기</SMenu.Trigger>
        <SMenu.Content>
          <SMenu.Item id="cm-grid" role="menuitemcheckbox" aria-checked={grid ? 'true' : 'false'} data-value="grid">격자</SMenu.Item>
          <SMenu.Item id="cm-plain">역할 없음</SMenu.Item>
        </SMenu.Content>
      </SMenu.Anchor>
      <output id="cm-state">{String(grid)}</output>
    </SMenu>
  );
}
function PlainMenu() {
  return (
    <HMenu>
      <HMenu.Root id="pm-root">메뉴</HMenu.Root>
      <HMenu.Content><HMenu.Item id="pm-a">가</HMenu.Item></HMenu.Content>
    </HMenu>
  );
}

/** 결함 5: 작성자 onCancel 의 preventDefault */
function BlockEsc() {
  return (
    <Dialog apiRef={a => { window.T.blk = a; }} onOpenChange={v => L(`blk:${v}`)}>
      <Dialog.Root id="blk-dlg" aria-label="막음" onCancel={e => { e.preventDefault(); L('blk:prevented'); }}>
        <button id="blk-in" type="button">안</button>
      </Dialog.Root>
    </Dialog>
  );
}

/** 결함 9: Title 이 aria-labelledby 로 저절로 이어진다 */
function TitleLink() {
  return (
    <Dialog>
      <Dialog.Root id="tl-dlg"><Dialog.Title>저절로 이름</Dialog.Title></Dialog.Root>
    </Dialog>
  );
}

/** 결함 6: 머리 없이 제목만 둔 둘째 단 서랍에도 돌아가기 단추 */
function BackNoHead() {
  return (
    <>
      <SDrawer>
        <SDrawer.Trigger id="bn-a-open">서랍 A</SDrawer.Trigger>
        <SDrawer.Overlay id="bn-a" aria-labelledby="bn-a-t">
          <SDrawer.Content><SDrawer.Header><SDrawer.Title id="bn-a-t">첫 서랍</SDrawer.Title></SDrawer.Header>
            <SDrawer.Body><button id="bn-b-open" type="button" onClick={() => window.T.bnB.open()}>서랍 B</button></SDrawer.Body>
          </SDrawer.Content>
        </SDrawer.Overlay>
      </SDrawer>
      <SDrawer apiRef={api => { window.T.bnB = api; }}>
        <SDrawer.Overlay id="bn-b" aria-labelledby="bn-b-t">
          <SDrawer.Content><SDrawer.Title id="bn-b-t">둘째 서랍</SDrawer.Title><SDrawer.Body>내용</SDrawer.Body></SDrawer.Content>
        </SDrawer.Overlay>
      </SDrawer>
    </>
  );
}

/** 7단계 묶음 D 후속: 작성자가 준 aria-current 가 원천이다. 시연용 data-select 사이드바에서
    - authored: 작성자가 「가」에만 aria-current 를 주고 바꾸지 않는다 → 「나」를 눌러도 코어가 따로 표시를 더하지 않는다(지금 표시는 하나)
    - bare: 작성자가 하나도 주지 않았다 → 코어가 누른 항목을 지금으로 고른다(대조) */
function AuthoredCurrent() {
  const items = (pfx, authored) => ['가', '나', '다'].map((n, i) => (
    <li key={n}><Sidebar.Item id={`${pfx}-${i}`} href="#" aria-current={authored && i === 0 ? 'page' : undefined}><Sidebar.Label>{n}</Sidebar.Label></Sidebar.Item></li>
  ));
  return (
    <>
      <Sidebar><Sidebar.Root id="ac-auth" aria-label="작성자 표시" data-select=""><Sidebar.Group><Sidebar.List>{items('ac-a', true)}</Sidebar.List></Sidebar.Group></Sidebar.Root></Sidebar>
      <Sidebar><Sidebar.Root id="ac-bare" aria-label="표시 없음" data-select=""><Sidebar.Group><Sidebar.List>{items('ac-b', false)}</Sidebar.List></Sidebar.Group></Sidebar.Root></Sidebar>
    </>
  );
}

/* 반대 검토(PR #106) 1·2·5: 탐색 부품의 제어 값. 승인하는 부모·거부하는 부모·범위 밖 값·코드로 고르기·앱이 바꾼 마크업 */
/** 이 장면의 기록(붙을 때 낸 요청까지 본다. 공용 기록은 앞 확인이 비운다) */
const nav = [];
window.T.nav = nav;
const N = s => nav.push(s);
const TAB_IDS = p => [1, 2, 3].map(i => `${p}${i}`);
function TabSet({ p, ...props }) {
  return (
    <Tabs {...props}>
      <Tabs.Root id={`${p}root`}>
        <Tabs.List aria-label={p}>{TAB_IDS(p).map(id => <Tabs.Tab key={id} id={id} aria-controls={`${id}-p`}>{id}</Tabs.Tab>)}</Tabs.List>
        {TAB_IDS(p).map(id => <Tabs.Panel key={id} id={`${id}-p`}>{id}</Tabs.Panel>)}
      </Tabs.Root>
    </Tabs>
  );
}
function NavControlled() {
  const [tab, setTab] = React.useState('cta1');
  const [acc, setAcc] = React.useState('');
  const [page, setPage] = React.useState(3);
  const [cur, setCur] = React.useState(0);
  const [usel, setUsel] = React.useState('ctu1');
  const tabsApi = React.useRef(null);
  const accApi = React.useRef(null);
  Object.assign(window.T, { tabsApi, accApi, setTab, setCur, setUsel });
  return (
    <>
      <TabSet p="cta" value={tab} onValueChange={v => { N(`cta:${v}`); setTab(v); }} onChange={() => N('cta:change')} apiRef={tabsApi} />
      <TabSet p="ctr" value="ctr1" onValueChange={v => N(`ctr:${v}`)} />
      <TabSet p="cto" value="nope" onValueChange={v => N(`cto:${v}`)} />
      <TabSet p="ctd" defaultValue="ctd2" onChange={() => N('ctd:change')} />
      <Tabs>
        <Tabs.Root id="cturoot">
          <Tabs.List aria-label="ctu">{TAB_IDS('ctu').map(id => <Tabs.Tab key={id} id={id} aria-controls={`${id}-p`} aria-selected={id === usel ? 'true' : 'false'}>{id}</Tabs.Tab>)}</Tabs.List>
          {TAB_IDS('ctu').map(id => <Tabs.Panel key={id} id={`${id}-p`}>{id}</Tabs.Panel>)}
        </Tabs.Root>
      </Tabs>
      {[['cacc', acc, v => { N(`cacc:${v}`); setAcc(v); }, accApi], ['cacr', '', v => N(`cacr:${v}`), null]].map(([p, value, on, ref]) => (
        <Accordion key={p} value={value} onValueChange={on} apiRef={ref || undefined}>
          <Accordion.Root id={p}>
            {[0, 1].map(i => (
              <Accordion.Item key={i} data-value={`${p}-${i}`} id={`${p}-${i}`}>
                <Accordion.Trigger id={`${p}-${i}-t`}><Accordion.Title>{`${p} ${i}`}</Accordion.Title></Accordion.Trigger>
                <Accordion.Panel><Accordion.Content>{i}</Accordion.Content></Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </Accordion>
      ))}
      <Pagination total={12} page={page} onPageChange={v => { N(`pg:${v}`); setPage(v); }}><Pagination.Root id="cpg" /></Pagination>
      <Pagination total={5} page={99} onPageChange={v => N(`pgo:${v}`)}><Pagination.Root id="cpgo" /></Pagination>
      <Stepper step={10} onStepChange={v => N(`sto:${v}`)}>
        <Stepper.Root id="csto">{['a', 'b', 'c'].map(n => <Stepper.Step key={n}><Stepper.Title>{n}<Stepper.Status /></Stepper.Title></Stepper.Step>)}</Stepper.Root>
      </Stepper>
      <Stepper>
        <Stepper.Root id="cstc">{['a', 'b', 'c'].map((n, i) => <Stepper.Step key={n} aria-current={i === cur ? 'step' : undefined}><Stepper.Title>{n}<Stepper.Status /></Stepper.Title></Stepper.Step>)}</Stepper.Root>
      </Stepper>
    </>
  );
}

/** 폼 안의 비제어 Select: reset 이면 트리거 글자도 처음 값으로, 필수 칸을 비운 채 제출하면 트리거로 초점, optgroup 사이에 낀 항목은 그 자리에 */
function FormSelect() {
  return (
    <form id="fs-form" onSubmit={e => e.preventDefault()}>
      <SSelect ids={{ source: 'fs-sel' }}>
        <SSelect.Label htmlFor="fs-sel">담당 팀</SSelect.Label>
        <SSelect.Root>
          <SSelect.Source id="fs-sel" required defaultValue="">
            <SSelect.Option value="">선택해 주세요</SSelect.Option>
            <optgroup label="개발"><SSelect.Option>프론트엔드</SSelect.Option></optgroup>
            <SSelect.Option>디자인</SSelect.Option>
            <optgroup label="개발"><SSelect.Option>인프라</SSelect.Option></optgroup>
          </SSelect.Source>
        </SSelect.Root>
      </SSelect>
      <button type="submit" id="fs-submit">제출</button>
      <button type="reset" id="fs-reset">되돌리기</button>
    </form>
  );
}

/** 모달 위 토스트(React): 모달 안 토스트는 Dialog.Content 안에 <Toast.Region> 을 두고 그 Toast 공급자로 띄운다(바닐라처럼 영역을 옮기지 않는다) */
function ToastInModal() {
  return (
    <SDialog>
      <SDialog.Trigger id="tm-open">모달 열기</SDialog.Trigger>
      <SDialog.Overlay id="tm-dlg" aria-labelledby="tm-t">
        <SDialog.Content>
          <SDialog.Title id="tm-t">모달</SDialog.Title>
          <SToast>
            <SDialog.Body>
              <SToast.Trigger id="tm-show" data-cherrie-toast='{"tone":"danger","title":"모달 안 토스트"}'>띄우기</SToast.Trigger>
            </SDialog.Body>
            <SToast.Region id="tm-region" />
          </SToast>
        </SDialog.Content>
      </SDialog.Overlay>
    </SDialog>
  );
}

const SCENES = { ToastInModal, NullValue, NumValue, RefuseClose, RejectOpen, Echo, CondRoot, SuspenseRoot, CheckMenu, PlainMenu, BlockEsc, TitleLink, BackNoHead, AuthoredCurrent, NavControlled, FormSelect };
/** aria-invalid 합치기(dom/attr-merge.js): 작성자가 "true" 로 표시한 칸은 코어가 "false" 로 봐도 "true". 표시가 없으면 코어 값 */
const HNum = createComponent(numberInput);
function InvalidMerge() {
  return (
    <>
      <HNum><HNum.Input id="inv-author" aria-invalid="true" aria-label="작성자가 틀렸다고 표시" /></HNum>
      <HNum><HNum.Input id="inv-core" aria-label="표시 없음" /></HNum>
    </>
  );
}
Object.assign(SCENES, { InvalidMerge });
window.onerror = m => L(`ERR ${m}`);
const origErr = console.error;
console.error = (...a) => { L(`CE ${String(a[0]).slice(0, 160)}`); origErr(...a); };
for (const [name, Scene] of Object.entries(SCENES)) {
  const host = document.createElement('section');
  host.id = `scene-${name}`;
  document.body.append(host);
  createRoot(host, { onUncaughtError: e => L(`UNCAUGHT ${name}: ${String(e && e.message).slice(0, 160)}`) }).render(<CherrieRoot><Scene /></CherrieRoot>);
}
['refuse-dlg', 'reject-dlg', 'echo-dlg', 'cond-dlg', 'lazy-dlg', 'blk-dlg'].forEach(watch);
setTimeout(() => document.documentElement.setAttribute('data-react-ready', ''), 100);

// 7단계 묶음 E: 표 감싸개(Table.Wrap)의 넘침 표시. 생성 부품이 헤드리스 명세 overflow 를 붙인다(이 쪽에는 옛 스크립트가 없다).
// 양성 대조: 같은 클래스의 맨 div(동작 없음)에는 표시가 붙지 않는다
import { Table as STable, DataTable as SDataTable } from '../../../src/react/index.js';
function WrapOverflow() {
  const box = { width: 200, height: 120, overflow: 'auto' };
  const wide = { width: 600, height: 300 };
  // 자식 바꾸기: 표를 새 요소로 갈아 끼운 뒤(key) 그 표만 넓힌다. 글자·요소 더하기가 없어 자식 크기 감시만 잡는다
  const [k, setK] = React.useState(0);
  const [w2, setW2] = React.useState(150);
  window.T.wrapSwap = () => setK(1);
  window.T.wrapWiden = () => setW2(600);
  return (
    <>
      <STable.Wrap id="wo-wrap" style={box}><STable style={wide}><tbody><tr><td>넓은 표</td></tr></tbody></STable></STable.Wrap>
      <div id="wo-plain" className="cherrie-table-wrap" style={box}><table style={wide}><tbody><tr><td>맨 div</td></tr></tbody></table></div>
      <SDataTable><SDataTable.Root id="dw-root"><SDataTable.Wrap id="dw-wrap" scroll style={box}><SDataTable.Table style={wide}><tbody><tr><td>DataTable 넓은 표</td></tr></tbody></SDataTable.Table></SDataTable.Wrap></SDataTable.Root></SDataTable>
      <STable.Wrap id="ws-wrap" style={box}><STable key={k} style={{ width: w2, height: 60 }}><tbody><tr><td>{`표 ${k}`}</td></tr></tbody></STable></STable.Wrap>
    </>
  );
}
{
  const host = document.createElement('section');
  host.id = 'scene-WrapOverflow';
  document.body.append(host);
  createRoot(host, { onUncaughtError: e => L(`UNCAUGHT WrapOverflow: ${String(e && e.message).slice(0, 160)}`) }).render(<CherrieRoot><WrapOverflow /></CherrieRoot>);
}

// 7단계 묶음 E(as 규칙): 코어 있는 부품의 디자인만의 부위도 결과 태그가 button 이면 type="button", role 은 as 를 바꿔도 남는다
import { Chat as SChat, MetadataList as SMeta } from '../../../src/react/index.js';
{
  const host = document.createElement('section');
  host.id = 'scene-DesignAs';
  document.body.append(host);
  createRoot(host).render(<><SMeta.Item as="button" id="as-btn">항목</SMeta.Item><SChat.Typing as="div" id="as-role" /><SMeta.Item as="button" id="as-btn-sub" type="submit">제출</SMeta.Item></>);
}

// 7단계 검토 반영(Timer): Timer.Root 의 data-duration 을 따르고, duration prop 을 바꾸면 따르고, 같은 초 안에서는 다시 그리지 않는다
import { Timer as STimer } from '../../../src/react/index.js';
const renders = { tm: 0 };
window.T.renders = renders;
function TimerProp() {
  const [dur, setDur] = React.useState(10);
  window.T.setDur = setDur;
  return <STimer duration={dur}><STimer.Root data-cherrie="timer"><STimer.Display data-timer-display="" id="tm-prop-d" /></STimer.Root></STimer>;
}
{
  const host = document.createElement('section');
  host.id = 'scene-Timer';
  document.body.append(host);
  createRoot(host, { onUncaughtError: e => L(`UNCAUGHT Timer: ${String(e && e.message).slice(0, 160)}`) }).render(
    <CherrieRoot>
      <STimer><STimer.Root data-cherrie="timer" data-duration="5"><STimer.Display data-timer-display="" id="tm-attr-d" /></STimer.Root></STimer>
      <TimerProp />
      <React.Profiler id="tm-run" onRender={() => { renders.tm++; }}>
        <STimer mode="stopwatch" autostart><STimer.Root data-cherrie="timer" id="tm-run"><STimer.Display data-timer-display="" /></STimer.Root></STimer>
      </React.Profiler>
    </CherrieRoot>
  );
}

// 문서 예 그대로의 Tabs: 탭·패널에 id·aria-controls 를 주지 않는다. 순번으로 짝짓는 것, value 로 짝짓는 것, 서버 그리기 뒤 수화(StrictMode 포함)
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server.browser';
function BareTabs({ id }) {
  return (
    <Tabs onValueChange={v => N(`${id}:${v}`)}>
      <Tabs.Root id={id}>
        <Tabs.List>
          <Tabs.Tab>개요</Tabs.Tab>
          <Tabs.Tab>작업</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel>개요 내용</Tabs.Panel>
        <Tabs.Panel>작업 내용</Tabs.Panel>
      </Tabs.Root>
    </Tabs>
  );
}
function ValueTabs({ id, ...props }) {
  return (
    <Tabs onValueChange={v => N(`${id}:${v}`)} {...props}>
      <Tabs.Root id={id}>
        <Tabs.List>
          <Tabs.Tab value="overview">개요</Tabs.Tab>
          <Tabs.Tab value="tasks">작업</Tabs.Tab>
        </Tabs.List>
        {/* 패널 차례가 탭과 달라도 값으로 짝짓는다 */}
        <Tabs.Panel value="tasks">작업 내용</Tabs.Panel>
        <Tabs.Panel value="overview">개요 내용</Tabs.Panel>
      </Tabs.Root>
    </Tabs>
  );
}
function ValueTabsControlled() {
  const [v, setV] = React.useState('overview');
  window.T.setBareValue = setV;
  return <ValueTabs id="bt-ctl" value={v} onValueChange={x => { N(`bt-ctl:${x}`); setV(x); }} />;
}
{
  const host = document.createElement('section');
  host.id = 'scene-BareTabs';
  document.body.append(host);
  createRoot(host, { onUncaughtError: e => L(`UNCAUGHT BareTabs: ${String(e && e.message).slice(0, 160)}`) }).render(
    <CherrieRoot idPrefix="bt"><BareTabs id="bt-bare" /><ValueTabs id="bt-val" defaultValue="tasks" /><ValueTabsControlled /></CherrieRoot>
  );
  // 서버가 그린 HTML 을 수화한다. 수화 불일치는 onRecoverableError 와 콘솔 오류로 드러난다
  window.T.ssr = {};
  window.T.hydrateErrors = [];
  for (const [name, strict] of [['bt-ssr', false], ['bt-ssr-strict', true]]) {
    const inner = <CherrieRoot idPrefix={name}><BareTabs id={`${name}-bare`} /><ValueTabs id={`${name}-val`} defaultValue="tasks" /></CherrieRoot>;
    const tree = strict ? <React.StrictMode>{inner}</React.StrictMode> : inner;
    const h = document.createElement('section');
    h.id = `scene-${name}`;
    // 브라우저 안에서 서버 그리기를 하므로 연결 층이 레이아웃 효과를 고른다(window 가 있다). React 18 이 그것을 경고하는데 이 장면의 사정이라 거른다
    const orig = console.error;
    console.error = (...a) => { if (!/useLayoutEffect does nothing on the server/.test(String(a[0]))) orig(...a); };
    try { h.innerHTML = renderToString(tree); } finally { console.error = orig; }
    window.T.ssr[name] = h.innerHTML;
    document.body.append(h);
    hydrateRoot(h, tree, { onRecoverableError: e => window.T.hydrateErrors.push(`${name}: ${String(e && e.message).slice(0, 200)}`) });
  }
}

// 짝 문서 뼈대 그대로(손으로 준 role·id·aria-controls 없음): HoverCard 가 끝없이 다시 그리지 않고, Sidebar 의 단추가 제 하위 목록만 편다
import { HoverCard } from '../../../src/react/index.js';
{
  const host = document.createElement('section');
  host.id = 'scene-BareLinks';
  document.body.append(host);
  createRoot(host, { onUncaughtError: e => L(`UNCAUGHT BareLinks: ${String(e && e.message).slice(0, 160)}`) }).render(
    <CherrieRoot>
      <HoverCard><HoverCard.Anchor id="bl-hover"><HoverCard.Trigger href="#bl">사람</HoverCard.Trigger><HoverCard.Content><HoverCard.Body>카드</HoverCard.Body></HoverCard.Content></HoverCard.Anchor></HoverCard>
      <Sidebar>
        <Sidebar.Root id="bl-side" aria-label="하위 목록 둘">
          <Sidebar.Group><Sidebar.List>
            <li><Sidebar.Trigger>프로젝트</Sidebar.Trigger><Sidebar.Sub><li><Sidebar.SubItem href="#bl-1">하나</Sidebar.SubItem></li></Sidebar.Sub></li>
            <li><Sidebar.Trigger>설정</Sidebar.Trigger><Sidebar.Sub><li><Sidebar.SubItem href="#bl-2">둘</Sidebar.SubItem></li></Sidebar.Sub></li>
          </Sidebar.List></Sidebar.Group>
        </Sidebar.Root>
      </Sidebar>
    </CherrieRoot>
  );
}
