// 제어·비제어 값, 여러 루트, StrictMode 를 보는 시험 쪽. 헤드리스 React 부품(스타일 없음)만 쓴다.
// 시험(test-react.mjs --only controlled)이 window.T 로 부모 상태를 바꾸고 결과를 읽는다.
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { dialog, drawer, combobox } from '../../../src/headless/core/index.js';
import { createComponent, CherrieRoot } from '../../../src/headless/react/index.js';

const Dialog = createComponent(dialog);
const Drawer = createComponent(drawer);
const Combobox = createComponent(combobox);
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
    <Drawers prefix="r1" />
  </CherrieRoot>
));
// 둘째 루트: 저장소가 따로라 첫 루트의 서랍과 쌓이지 않는다
createRoot(document.getElementById('b')).render(wrap(<CherrieRoot><Drawers prefix="r2" /></CherrieRoot>));
setTimeout(() => document.documentElement.setAttribute('data-react-ready', ''), 50);
