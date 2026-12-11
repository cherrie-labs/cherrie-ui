// 문서의 React 예를 그리는 쪽의 몸. 예는 문서에서 뽑아 .build/doc/ 에 쓴 것이다(tools/react/doc-examples.mjs).
// 브라우저 쪽(doc-examples.jsx)과 서버 그리기(doc-examples-ssr.jsx)가 같은 나무를 그린다.
import * as React from 'react';
import { Tabs } from '@cherrie-labs/ui/react';
import { examples, missing } from '../.build/doc/index.js';

export { missing };
/** 그리는 예의 이름. 문서에서 뽑은 것 뒤에 쪽에 직접 적은 것을 둔다 */
export const names = [...Object.keys(examples), 'tabs-literal'];

/** 예 하나가 던져도 나머지는 그린다. 던진 것은 기록에 남긴다 */
class Boundary extends React.Component {
  constructor(props) { super(props); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(e) { this.props.onError(`ERR ${this.props.name}: ${e && e.message}`); }
  render() { return this.state.failed ? null : this.props.children; }
}

/** 부품 짝 문서 「React로 쓰기」의 뼈대 꼴: 탭과 패널에 id·aria-controls 를 주지 않는다. 받은 값은 <output> 에 적는다 */
function TabsLiteral() {
  const [value, setValue] = React.useState('없음');
  return (
    <>
      <Tabs onValueChange={setValue}>
        <Tabs.Root>
          <Tabs.List>
            <Tabs.Tab>개요</Tabs.Tab>
            <Tabs.Tab>작업</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel>개요 내용</Tabs.Panel>
          <Tabs.Panel>작업 내용</Tabs.Panel>
        </Tabs.Root>
      </Tabs>
      <output>{value}</output>
    </>
  );
}

const noop = () => {};

/** @param {{ onError?: (line: string) => void }} props */
export function App({ onError = noop }) {
  return (
    <main>
      {Object.entries(examples).map(([name, Example]) => (
        <section key={name} id={`ex-${name}`} aria-label={name}>
          {/* 모듈 꼴 예가 받는 처리기(USING.md 의 onDelete)는 빈 함수로 준다 */}
          <Boundary name={name} onError={onError}><Example onDelete={noop} /></Boundary>
        </section>
      ))}
      <section id="ex-tabs-literal" aria-label="tabs-literal">
        <Boundary name="tabs-literal" onError={onError}><TabsLiteral /></Boundary>
      </section>
    </main>
  );
}
