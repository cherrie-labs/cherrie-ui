// DateInput 의 React 쪽: 생성 부품으로 components/DateInput/preview.html 본문을 옮겼다. 입력 부품 묶음(0.2 7단계 input)
// 장면 시험(tools/headless/input/DateInput.mjs)이 미리보기와 같은 선택자로 누르도록 id 는 미리보기와 같다.
// data-cherrie 는 관찰(observe 의 inputs)이 뿌리를 미리보기와 같은 이름으로 적게 다는 표시다. React 에서 동작에 쓰이지 않는다.
import * as React from 'react';
import { DateInput } from '../../../../src/react/index.js';
import { today, toISO, addDays } from '../../../../src/headless/core/date.js';

const { useState, useRef, useEffect } = React;
/** 오늘(문서의 기준 시각을 따른다). 서버 그리기에서는 기기 시계 */
const todayDate = () => today({ now: typeof document !== 'undefined' ? document.documentElement.getAttribute('data-cherrie-now') : null });

export default function DateInputDemo() {
  const [out, setOut] = useState('폼 값: (비어 있음)');
  const err = useRef(null);
  // 잘못된 값(2026-13-45)이 든 칸에 validate() 를 부르면 오류 문구가 붙는다(미리보기의 예시 스크립트).
  // 칸의 글자는 코어가 맡으므로(제어 칸) 처음 글자는 공급자 옵션 inputValue 로 준다
  useEffect(() => { if (err.current) err.current.validate(); }, []);
  const t = todayDate();
  return (
    <form className="pv-stack" onSubmit={e => e.preventDefault()}>
      <div className="pv-set" data-example="예약일">
        <div className="pv-cap">눌러 보기 — 직접 입력(2026. 10. 24. 처럼 써도 됨)하거나 달력 단추로 고른다</div>
        {/* 고를 수 있는 날: 오늘부터 90일 뒤까지 */}
        <DateInput name="visit_date" quick="today,tomorrow" min={toISO(t)} max={toISO(addDays(t, 90))}
          onChange={d => setOut(`폼 값: visit_date=${d.value || '(비어 있음)'}`)}>
          <DateInput.Root id="di-book" data-cherrie="date-input">
            <DateInput.Label htmlFor="di-book-in">예약일</DateInput.Label>
            <DateInput.InputGroup><DateInput.Input id="di-book-in" placeholder="YYYY-MM-DD" required /></DateInput.InputGroup>
            <DateInput.Description id="di-book-help">오늘부터 90일 뒤까지 예약할 수 있습니다.</DateInput.Description>
          </DateInput.Root>
        </DateInput>
        <p className="pv-out" id="di-out" role="status">{out}</p>
      </div>

      <div className="pv-grid">
        <DateInput defaultValue="2026-10-17" format="long" weekStart="1">
          <DateInput.Root id="di-long" data-cherrie="date-input" data-example="긴 표시 꼴">
            <DateInput.Label htmlFor="di-long-in">긴 표시 꼴</DateInput.Label>
            <DateInput.InputGroup><DateInput.Input id="di-long-in" /></DateInput.InputGroup>
          </DateInput.Root>
        </DateInput>
        <div data-example="오류" data-example-note="잘못된 값(2026-13-45)이 든 칸에 api.validate() 를 부르면 오류 문구가 붙는다">
          <DateInput apiRef={err} inputValue="2026-13-45">
            <DateInput.Root id="di-err" data-cherrie="date-input">
              <DateInput.Label htmlFor="di-err-in">시작일</DateInput.Label>
              <DateInput.InputGroup><DateInput.Input id="di-err-in" placeholder="YYYY-MM-DD" /></DateInput.InputGroup>
            </DateInput.Root>
          </DateInput>
        </div>
        <DateInput defaultValue="2026-10-17">
          <DateInput.Root data-cherrie="date-input" data-example="꺼짐">
            <DateInput.Label htmlFor="di-dis-in">꺼짐</DateInput.Label>
            <DateInput.InputGroup><DateInput.Input id="di-dis-in" disabled /></DateInput.InputGroup>
            <DateInput.Description>계약이 확정되어 바꿀 수 없습니다.</DateInput.Description>
          </DateInput.Root>
        </DateInput>
        <DateInput defaultValue="2026-10-17">
          <DateInput.Root data-cherrie="date-input" data-example="읽기 전용">
            <DateInput.Label htmlFor="di-ro-in">읽기 전용</DateInput.Label>
            <DateInput.InputGroup><DateInput.Input id="di-ro-in" readOnly /></DateInput.InputGroup>
          </DateInput.Root>
        </DateInput>
      </div>
    </form>
  );
}
