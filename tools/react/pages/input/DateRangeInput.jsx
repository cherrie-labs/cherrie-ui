// DateRangeInput 의 React 쪽: 생성 부품으로 components/DateRangeInput/preview.html 본문을 옮겼다. 입력 부품 묶음(0.2 7단계 input)
// 장면 시험(tools/headless/input/DateRangeInput.mjs)이 미리보기와 같은 선택자로 누르도록 id·data-example 은 미리보기와 같다.
// data-cherrie 는 관찰(observe 의 inputs)이 뿌리를 미리보기와 같은 이름으로 적게 다는 표시다. React 에서 동작에 쓰이지 않는다.
import * as React from 'react';
import { DateRangeInput } from '../../../../src/react/index.js';
import { today, toISO } from '../../../../src/headless/core/date.js';

const { useState, useRef, useEffect } = React;
/** 오늘(문서의 기준 시각을 따른다). 서버 그리기에서는 기기 시계 */
const todayISO = () => toISO(today({ now: typeof document !== 'undefined' ? document.documentElement.getAttribute('data-cherrie-now') : null }));

/** 사용자가 친 것처럼 칸에 글자를 넣는다(React 가 값을 기억하는 setter 를 건너 브라우저의 setter 로 넣고 input 사건을 보낸다) */
function typeInto(input, text) {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, text);
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

export default function DateRangeInputDemo() {
  const [out, setOut] = useState('폼 값: (비어 있음)');
  const err = useRef(null);
  // 종료일에 잘못된 값(2026-10-32)을 넣고 validate() 를 부르면 오류 문구가 붙는다(미리보기의 예시 스크립트).
  // 다음 작업으로 미룬다: StrictMode 는 붙였다 떼었다 다시 붙이며 기계를 새로 만드는데, 그 새 기계가 그리기 전에 치면
  // 칸에 남은 옛 글자와 같아 React 가 사건을 버린다. 뗄 때 미룬 일을 지워 마지막으로 붙은 기계에 한 번만 친다
  useEffect(() => {
    const t = setTimeout(() => {
      const end = document.querySelector('#dr-err input[data-which="end"]');
      if (end && err.current) { typeInto(end, '2026-10-32'); err.current.validate(); }
    }, 0);
    return () => clearTimeout(t);
  }, []);
  return (
    <form className="pv-stack" onSubmit={e => e.preventDefault()}>
      <div className="pv-set" data-example="기간 필터">
        <div className="pv-cap">눌러 보기 — 기간 필터. 빠른 범위를 누르거나, 달력에서 시작과 종료를 고른다(넓은 화면은 두 달)</div>
        <DateRangeInput nameStart="from" nameEnd="to" weekStart="1" max={todayISO()}
          onChange={d => setOut(`폼 값: from=${d.start || ''} to=${d.end || ''}`)}>
          <DateRangeInput.Root id="dr-filter" data-cherrie="date-range-input">
            <DateRangeInput.Label>조회 기간</DateRangeInput.Label>
            <DateRangeInput.Description>오늘까지의 기록만 볼 수 있습니다.</DateRangeInput.Description>
          </DateRangeInput.Root>
        </DateRangeInput>
        <p className="pv-out" id="dr-out" role="status">{out}</p>
      </div>

      <div className="pv-grid">
        <DateRangeInput start="2026-10-01" end="2026-10-17" presets="" apiRef={err}>
          <DateRangeInput.Root id="dr-err" data-cherrie="date-range-input" data-example="오류" data-example-note="종료일에 잘못된 값(2026-10-32)을 넣고 api.validate() 를 부르면 오류 문구가 붙는다">
            <DateRangeInput.Label>이용 기간</DateRangeInput.Label>
          </DateRangeInput.Root>
        </DateRangeInput>
        <DateRangeInput start="2026-10-01" end="2026-10-17" disabled>
          <DateRangeInput.Root data-cherrie="date-range-input" data-example="꺼짐">
            <DateRangeInput.Label>꺼짐</DateRangeInput.Label>
            <DateRangeInput.Description>정산이 끝난 기간은 바꿀 수 없습니다.</DateRangeInput.Description>
          </DateRangeInput.Root>
        </DateRangeInput>
        <DateRangeInput start="2026-10-01" end="2026-10-17" readOnly>
          <DateRangeInput.Root data-cherrie="date-range-input" data-example="읽기 전용">
            <DateRangeInput.Label>읽기 전용</DateRangeInput.Label>
          </DateRangeInput.Root>
        </DateRangeInput>
      </div>
    </form>
  );
}
