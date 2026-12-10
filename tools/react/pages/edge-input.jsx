// 입력 부품 묶음(0.2 7단계 input)의 제어 값 경계 장면. test-react.mjs 의 edge 절이 돈다(tools/react/edge-input.html).
// 장면마다 부모가 받는 알림(onValueChange·onChange)을 window.T.log 에 적는다. 무한 갱신·되울림·정규화 알림을 본다.
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { TagInput, NumberInput, Slider, DateRangeInput } from '../../../src/react/index.js';

/** @type {string[]} */
const log = [];
/** @type {Record<string, (v: unknown) => void>} */
const set = {};
window.T = { log, set };
/** @param {string} s */
const L = s => { log.push(s); };
/** @param {unknown} v */
const j = v => JSON.stringify(v);

/** 태그 칸 하나. 칸 글자·태그를 시험이 id 로 읽는다 */
function Tags({ id, ...props }) {
  return (
    <TagInput ids={{ root: `${id}-root`, input: id }} {...props}>
      <TagInput.Field>
        <label htmlFor={id}>{id}</label>
        <TagInput.Root id={`${id}-root`}>
          <TagInput.Control><TagInput.Input id={id} /></TagInput.Control>
        </TagInput.Root>
      </TagInput.Field>
    </TagInput>
  );
}

/** 결함: 틀린 태그를 제어 값으로 주면 그릴 때마다 태그가 늘었다(부모는 값을 바꾸지 않는다) */
function TagBad() {
  return <Tags id="tb" validate="email" value={['nope']} onValueChange={v => L(`tb:value:${j(v)}`)} onChange={d => L(`tb:change:${j(d.values)}`)} />;
}

/** 결함: 같은 태그를 다른 차례로 주면 매번 새 상태와 change 가 나갔다. 부모가 차례를 바꾼다 */
function TagOrder() {
  const [v, setV] = React.useState(['a', 'b']);
  set.order = x => setV(/** @type {string[]} */ (x));
  return <Tags id="to" value={v} onValueChange={x => L(`to:value:${j(x)}`)} onChange={d => L(`to:change:${j(d.values)}`)} />;
}

/** 결함: 제어 모드에서 붙을 때 onChange 가 네 번, 태그 하나 더할 때 onValueChange 가 세 번(옛 값 포함) 불렸다. 받아들이는 부모 */
function TagAccept() {
  const [v, setV] = React.useState(['a']);
  return <Tags id="ta" value={v} onValueChange={x => { L(`ta:value:${j(x)}`); setV(/** @type {string[]} */ (x)); }} onChange={d => L(`ta:change:${j(d.values)}`)} />;
}

/** 결함: 거부하는 부모 아래 NumberInput 칸 글자가 승인 안 된 값을 보였다 */
function NumRefuse() {
  return (
    <NumberInput value={5} min={0} max={100} step={1} onValueChange={v => L(`nr:value:${j(v)}`)}>
      <NumberInput.Field>
        <label htmlFor="nr">nr</label>
        <NumberInput.Root><NumberInput.Input id="nr" type="text" /></NumberInput.Root>
      </NumberInput.Field>
    </NumberInput>
  );
}

/** 결함: 범위 밖·step 에 안 맞는 제어 값을 화면은 바로잡고 부모에게 알리지 않았다. 거부하는 부모(값을 그대로 둔다) */
function Bar({ id, ...props }) {
  return (
    <Slider {...props} onValueChange={v => L(`${id}:value:${j(v)}`)}>
      <Slider.Root>
        <Slider.Header><Slider.Label htmlFor={id}>{id}</Slider.Label><Slider.Value htmlFor={id} /></Slider.Header>
        <Slider.Input id={id} step={props.step} />
      </Slider.Root>
    </Slider>
  );
}
function SliderOut() {
  return (
    <>
      <Bar id="so" value={500} min={0} max={100} />
      <Bar id="ss" value={21500} min={1000} max={50000} step={1000} />
    </>
  );
}

/** 결함: 시작 > 끝 제어 값을 화면은 바꿔 그리고 부모에게 알리지 않았다. 거부하는 부모 */
function RangeSwap() {
  return (
    <DateRangeInput value="2026-10-20/2026-10-10" onValueChange={v => L(`rs:value:${j(v)}`)}>
      <DateRangeInput.Root id="rs" data-cherrie="date-range-input">
        <DateRangeInput.Label>rs</DateRangeInput.Label>
      </DateRangeInput.Root>
    </DateRangeInput>
  );
}

/** 결함: 한 번에 같은 이름의 알림이 둘 나가면 처리기가 알림마다 두 번 불렸다(듣개를 알림마다 달았다). 비제어, API 로 두 번 더한다 */
function TagTwice() {
  const api = React.useRef(null);
  set.twice = () => { api.current.add('p'); api.current.add('q'); };
  return <Tags id="tw" apiRef={api} onChange={d => L(`tw:change:${j(d.values)}`)} />;
}

const SCENES = { TagBad, TagOrder, TagAccept, NumRefuse, SliderOut, RangeSwap, TagTwice };
window.onerror = m => L(`ERR ${m}`);
const origErr = console.error;
console.error = (...a) => { L(`CE ${String(a[0]).slice(0, 160)}`); origErr(...a); };
for (const [name, Scene] of Object.entries(SCENES)) {
  const host = document.createElement('section');
  host.id = `scene-${name}`;
  document.body.append(host);
  createRoot(host, { onUncaughtError: e => L(`UNCAUGHT ${name}: ${String(e && /** @type {Error} */ (e).message).slice(0, 160)}`) }).render(<Scene />);
}
setTimeout(() => document.documentElement.setAttribute('data-react-ready', ''), 100);
