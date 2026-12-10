// 제어·비제어 값, 여러 루트, StrictMode 를 보는 시험 쪽. 헤드리스 React 부품(스타일 없음)만 쓴다.
// 시험(test-react.mjs --only controlled)이 window.T 로 부모 상태를 바꾸고 결과를 읽는다.
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { dialog, drawer, combobox, list, treeList } from '../../../src/headless/core/index.js';
import { createComponent, CherrieRoot } from '../../../src/headless/react/index.js';

const Dialog = createComponent(dialog);
const Drawer = createComponent(drawer);
const Combobox = createComponent(combobox);
const List = createComponent(list);
const TreeList = createComponent(treeList);
// Select·MultiSelect 는 만들어 넣는 부위(트리거·목록·태그·폼 값)가 많아 스타일 입힌 부품으로 본다(생성 부품이 그 부위를 그린다)
import { Select, MultiSelect, Dialog as StyledDialog } from '../../../src/react/index.js';
const log = [];
window.T = { log };

/** 부모가 받아들이는 제어 open */
function AcceptDialog() {
  const [open, setOpen] = React.useState(false);
  window.T.setAccept = setOpen;
  return (
    <Dialog open={open} onOpenChange={v => { log.push(`accept:${v}`); setOpen(v); }}>
      <Dialog.Opener id="acc-open">열기</Dialog.Opener>
      <Dialog.Root id="acc-dlg" aria-labelledby="acc-title">
        <Dialog.Title id="acc-title">받아들임</Dialog.Title>
        <Dialog.Closer id="acc-close">닫기</Dialog.Closer>
      </Dialog.Root>
      <output id="acc-state">{String(open)}</output>
    </Dialog>
  );
}

/** 부모가 거부하는 제어 open: 늘 닫힘 */
function RejectDialog() {
  return (
    <Dialog open={false} onOpenChange={v => log.push(`reject:${v}`)}>
      <Dialog.Opener id="rej-open">열기</Dialog.Opener>
      <Dialog.Root id="rej-dlg" aria-labelledby="rej-title"><Dialog.Title id="rej-title">거부</Dialog.Title></Dialog.Root>
    </Dialog>
  );
}

/** 비제어: defaultOpen 으로 처음부터 열림 */
function DefaultOpenDialog() {
  return (
    <Dialog defaultOpen onOpenChange={v => log.push(`default:${v}`)}>
      <Dialog.Root id="def-dlg" aria-labelledby="def-title">
        <Dialog.Title id="def-title">처음부터 열림</Dialog.Title>
        <Dialog.Closer id="def-close">닫기</Dialog.Closer>
      </Dialog.Root>
    </Dialog>
  );
}

const OPTIONS = [['kr', '대한민국'], ['jp', '일본'], ['us', '미국']];
function Options() {
  return <Combobox.Source>{OPTIONS.map(([v, l]) => <Combobox.SourceOption key={v} value={v}>{l}</Combobox.SourceOption>)}</Combobox.Source>;
}

/** 제어 value: 부모가 받아들이거나(accept) 거부한다(늘 kr) */
function ValueBox({ id, accept }) {
  const [value, setValue] = React.useState('kr');
  if (accept) window.T.setValue = setValue;
  return (
    <Combobox ids={{ input: id }} value={value} onValueChange={v => { log.push(`${id}:${v}`); if (accept) setValue(v); }}>
      <Combobox.Root><Combobox.Input id={id} aria-label="나라" /><Options /><Combobox.Listbox /></Combobox.Root>
      <output id={`${id}-state`}>{value}</output>
    </Combobox>
  );
}

/** 제어 List value: 부모가 받아들이거나(accept) 거부한다(늘 b) */
function ValueList({ id, accept }) {
  const [value, setValue] = React.useState('b');
  if (accept) window.T.setListValue = setValue;
  return (
    <List value={value} onValueChange={v => { log.push(`${id}:${v}`); if (accept) setValue(v); }}>
      <List.Root id={id} aria-label="목록">
        {['a', 'b', 'c'].map(k => <List.Option key={k} id={`${id}-${k}`} data-value={k}>{k}</List.Option>)}
      </List.Root>
      <output id={`${id}-state`}>{value}</output>
    </List>
  );
}

/** 제어 TreeList value·expanded: 부모가 받아들이거나(accept) 거부한다(늘 펼침 없음, 고름 r) */
function ValueTree({ id, accept }) {
  const [value, setValue] = React.useState('r');
  const [expanded, setExpanded] = React.useState([]);
  if (accept) Object.assign(window.T, { setTreeValue: setValue, setTreeExpanded: setExpanded });
  const leaf = (v, t) => <TreeList.Item key={v} id={`${id}-${v}`} data-value={v}><span data-cherrie-part="label">{t}</span></TreeList.Item>;
  return (
    <TreeList value={value} expanded={expanded}
      onValueChange={v => { log.push(`${id}:value:${v}`); if (accept) setValue(v); }}
      onExpandedChange={v => { log.push(`${id}:expanded:${v.join(',')}`); if (accept) setExpanded(v); }}>
      <TreeList.Root id={id} aria-label="나무">
        <TreeList.Item id={`${id}-p`} data-value="p" aria-expanded="false">
          <span id={`${id}-p-caret`} data-cherrie-part="caret">›</span><span data-cherrie-part="label">프로젝트</span>
          <TreeList.Group>{leaf('a', 'App')}</TreeList.Group>
        </TreeList.Item>
        {leaf('r', 'README')}
      </TreeList.Root>
      <output id={`${id}-state`}>{value}|{expanded.join(',')}</output>
    </TreeList>
  );
}

/** 원본 <select> 의 value 를 부모가 쥔다: 받아들이거나(accept) 거부한다(늘 a). 거부하면 트리거도 a 다 */
function SelectBox({ id, accept }) {
  const [value, setValue] = React.useState('a');
  return (
    <Select ids={{ source: id }}>
      <Select.Root>
        <Select.Source id={id} name={id} aria-label="고르기" value={value} onChange={e => { log.push(`${id}:${e.target.value}`); if (accept) setValue(e.target.value); }}>
          <Select.Option value="a">에이</Select.Option>
          <Select.Option value="b">비</Select.Option>
          <Select.Option value="c">씨</Select.Option>
        </Select.Source>
      </Select.Root>
      <output id={`${id}-state`}>{value}</output>
    </Select>
  );
}

/** 제어 MultiSelect value: 받아들이거나(accept) 거부한다(늘 [a]). 부모가 다른 차례·없는 값을 줘도 되울리지 않는다 */
function MultiBox({ id, accept }) {
  const [value, setValue] = React.useState(['a']);
  if (accept) window.T.setMulti = setValue;
  return (
    <MultiSelect ids={{ input: id }} name={id} value={value} onValueChange={v => { log.push(`${id}:${v.join(',')}`); if (accept) setValue(v); }}>
      <MultiSelect.Field>
        <MultiSelect.InputGroup><MultiSelect.Tags><MultiSelect.Input id={id} aria-label="여럿 고르기" /></MultiSelect.Tags></MultiSelect.InputGroup>
        <MultiSelect.Source>
          <MultiSelect.Option value="a">에이</MultiSelect.Option>
          <MultiSelect.Option value="b">비</MultiSelect.Option>
          <MultiSelect.Option value="c">씨</MultiSelect.Option>
        </MultiSelect.Source>
      </MultiSelect.Field>
      <output id={`${id}-state`}>{value.join(',')}</output>
    </MultiSelect>
  );
}

/** 서랍 둘. 같은 저장소 안이면 쌓이고(둘째 단), 다른 CherrieRoot 면 따로 첫 단이다 */
function Drawers({ prefix }) {
  return (
    <>
      <Drawer>
        <Drawer.Opener id={`${prefix}-a-open`}>서랍 A</Drawer.Opener>
        <Drawer.Root id={`${prefix}-a`} aria-labelledby={`${prefix}-a-t`}>
          <Drawer.Panel><Drawer.Head><Drawer.Title id={`${prefix}-a-t`}>서랍 A</Drawer.Title></Drawer.Head>
            <Drawer.Body><button id={`${prefix}-b-open`} type="button" onClick={() => window.T[`${prefix}B`].open()}>서랍 B</button></Drawer.Body>
          </Drawer.Panel>
        </Drawer.Root>
      </Drawer>
      <Drawer apiRef={api => { window.T[`${prefix}B`] = api; }}>
        <Drawer.Root id={`${prefix}-b`} aria-labelledby={`${prefix}-b-t`}>
          <Drawer.Panel><Drawer.Head><Drawer.Title id={`${prefix}-b-t`}>서랍 B</Drawer.Title></Drawer.Head><Drawer.Body>내용</Drawer.Body></Drawer.Panel>
        </Drawer.Root>
      </Drawer>
    </>
  );
}

const strict = new URLSearchParams(location.search).has('strict');
const wrap = el => (strict ? <React.StrictMode>{el}</React.StrictMode> : el);
createRoot(document.getElementById('a')).render(wrap(
  <CherrieRoot>
    <AcceptDialog /><RejectDialog /><DefaultOpenDialog />
    <ValueBox id="val-acc" accept /><ValueBox id="val-rej" />
    <ValueList id="ls-acc" accept /><ValueList id="ls-rej" />
    <ValueTree id="tr-acc" accept /><ValueTree id="tr-rej" />
    <SelectBox id="se-acc" accept /><SelectBox id="se-rej" />
    <StyledDialog sheet><StyledDialog.Overlay id="sheet-dlg" aria-label="시트"><StyledDialog.Content><StyledDialog.Body>시트</StyledDialog.Body></StyledDialog.Content></StyledDialog.Overlay></StyledDialog>
    <StyledDialog><StyledDialog.Overlay id="plain-dlg" aria-label="보통"><StyledDialog.Content><StyledDialog.Body>보통</StyledDialog.Body></StyledDialog.Content></StyledDialog.Overlay></StyledDialog>
    <MultiBox id="mu-acc" accept /><MultiBox id="mu-rej" />
    <Drawers prefix="r1" />
  </CherrieRoot>
));
// 둘째 루트: 저장소가 따로라 첫 루트의 서랍과 쌓이지 않는다
createRoot(document.getElementById('b')).render(wrap(<CherrieRoot><Drawers prefix="r2" /></CherrieRoot>));
setTimeout(() => document.documentElement.setAttribute('data-react-ready', ''), 50);
